// Tests of "Installer Undercover.js" outside the iPhone, with a fake repository and a temporary Scriptable folder.
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const SOURCE = fs.readFileSync(new URL('Installer%20Undercover.js', root), 'utf8');

// Sample contents: accents, emojis (4 UTF-8 bytes) and sizes around the SHA-256 block limits.
const GAME = '// Variables used by Scriptable.\n// nouvelle version : Infiltré 🕵️ « Mister White »\n' + 'x'.repeat(200);
const INSTALLER = '// Variables used by Scriptable.\n// installer 🎉\n';
const FILES = { 'Undercover.js': GAME, 'Installer Undercover.js': INSTALLER };

function entry(file, text) {
  const bytes = Buffer.from(text, 'utf8');
  return { path: file, size: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') };
}

function manifestOf(files, version = '2.0.0') {
  return JSON.stringify({ name: 'Undercover', version, files: Object.entries(files).map(([f, t]) => entry(f, t)) });
}

// Fake repository: { file: text } served as raw files of the main branch.
function repository(files, { override = {}, manifest = manifestOf(files) } = {}) {
  const served = { 'manifest.json': manifest, ...files, ...override };
  return (url) => {
    const file = decodeURI(new URL(url).pathname.split('/main/')[1]);
    return file in served ? [200, served[file]] : [404, '404: Not Found'];
  };
}

async function run({ responses, alerts = [], existing = {}, language = 'en' }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'undercover-installer-'));
  for (const [file, text] of Object.entries(existing)) {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), text);
  }
  const trace = { requested: [], titles: [], messages: [], opened: null };
  class Request {
    constructor(url) {
      this.url = url;
    }
    async loadString() {
      trace.requested.push(decodeURI(new URL(this.url).pathname.split('/main/')[1]));
      const [status, body] = responses(this.url);
      this.response = { statusCode: status };
      return body;
    }
  }
  class Alert {
    addAction() {}
    addCancelAction() {}
    async presentAlert() {
      trace.titles.push(this.title);
      trace.messages.push(this.message);
      return alerts.length ? alerts.shift() : -1;
    }
  }
  const files = {
    documentsDirectory: () => dir,
    joinPath: (a, b) => path.join(a, b),
    fileExists: (p) => fs.existsSync(p),
    readString: (p) => fs.readFileSync(p, 'utf8'),
    writeString: (p, s) => fs.writeFileSync(p, s),
    createDirectory: (p) => fs.mkdirSync(p, { recursive: true }),
    remove: (p) => fs.rmSync(p, { recursive: true, force: true }),
    isFileDownloaded: () => true,
    downloadFileFromiCloud: async () => {},
  };
  const context = vm.createContext({
    Request,
    Alert,
    FileManager: { iCloud: () => files, local: () => files },
    Device: { language: () => language },
    Safari: { open: (u) => (trace.opened = u) },
    encodeURI,
    encodeURIComponent,
  });
  await vm.runInContext(`(async () => {\n${SOURCE}\n})()`, context);
  const read = (file) => (fs.existsSync(path.join(dir, file)) ? fs.readFileSync(path.join(dir, file), 'utf8') : null);
  return { trace, read };
}

describe('Installer Undercover', () => {
  it('computes SHA-256 like Node on UTF-8 text', () => {
    const start = SOURCE.indexOf('function utf8Bytes');
    const end = SOURCE.indexOf('// ---', SOURCE.indexOf('function sha256'));
    const { utf8Bytes, sha256 } = new Function(`${SOURCE.slice(start, end)}; return { utf8Bytes, sha256 };`)();
    for (let n = 0; n < 140; n++) {
      const text = 'é🕵️'.repeat(n % 7) + 'a'.repeat(n);
      assert.equal(sha256(utf8Bytes(text)), crypto.createHash('sha256').update(text, 'utf8').digest('hex'), `n = ${n}`);
    }
  });

  it('installs every file of the manifest on a first install, then offers to launch the game', async () => {
    const r = await run({ responses: repository(FILES), alerts: [0] });
    assert.deepEqual(r.trace.requested, ['manifest.json', 'Undercover.js', 'Installer Undercover.js']);
    assert.equal(r.read('Undercover.js'), GAME);
    assert.equal(r.read('Installer Undercover.js'), INSTALLER);
    assert.equal(r.trace.titles[0], 'Installation successful 🎉');
    assert.equal(r.trace.messages[0], 'Undercover 2.0.0 is installed (Undercover.js, Installer Undercover.js).');
    assert.equal(r.read('Undercover/previous/Undercover.js'), null);
    assert.equal(r.trace.opened, 'scriptable:///run?scriptName=Undercover');
  });

  it('downloads only the files that changed and keeps their previous version', async () => {
    const r = await run({
      responses: repository(FILES),
      existing: { 'Undercover.js': '// Undercover 1.2.0', 'Installer Undercover.js': INSTALLER },
    });
    assert.deepEqual(r.trace.requested, ['manifest.json', 'Undercover.js']);
    assert.equal(r.read('Undercover.js'), GAME);
    assert.equal(r.read('Undercover/previous/Undercover.js'), '// Undercover 1.2.0');
    assert.match(r.trace.messages[0], /^Undercover 2\.0\.0 is installed \(Undercover\.js\)\.\n\nThe previous version/);
    assert.equal(r.trace.opened, null);
  });

  it('changes nothing when everything is up to date', async () => {
    const r = await run({ responses: repository(FILES), existing: FILES });
    assert.deepEqual(r.trace.requested, ['manifest.json']);
    assert.equal(r.trace.titles[0], 'Already up to date ✅');
    assert.equal(r.read('Undercover/previous/Undercover.js'), null);
  });

  it('writes nothing when a file does not match the manifest', async () => {
    const r = await run({
      responses: repository(FILES, { override: { 'Installer Undercover.js': INSTALLER + '// changed\n' } }),
      existing: { 'Undercover.js': '// Undercover 1.2.0' },
    });
    assert.match(r.trace.messages[0], /"Installer Undercover\.js" could not be downloaded, or does not match/);
    assert.equal(r.read('Undercover.js'), '// Undercover 1.2.0');
    assert.equal(r.read('Installer Undercover.js'), null);
    assert.equal(r.read('Undercover/previous/Undercover.js'), null);
  });

  it('writes nothing when the manifest cannot be read', async () => {
    for (const manifest of ['not json', JSON.stringify({ version: '2.0.0', files: [{ path: '../x.js' }] })]) {
      const r = await run({ responses: repository(FILES, { manifest }), existing: { 'Undercover.js': '// old' } });
      assert.equal(r.trace.titles[0], 'Error!');
      assert.deepEqual(r.trace.requested, ['manifest.json']);
      assert.equal(r.read('Undercover.js'), '// old');
    }
  });

  it('removes the English script of 1.x and keeps a copy', async () => {
    const r = await run({
      responses: repository(FILES),
      existing: { 'Undercover_en.js': '// Undercover EN 1.2.0', ...FILES },
    });
    assert.equal(r.read('Undercover_en.js'), null);
    assert.equal(r.read('Undercover/previous/Undercover_en.js'), '// Undercover EN 1.2.0');
    assert.equal(r.trace.titles[0], 'Old scripts removed');
    assert.match(r.trace.messages[0], /"Undercover_en" was removed/);
  });

  it('speaks French on an iPhone set to French', async () => {
    const r = await run({ responses: repository(FILES), language: 'fr-FR' });
    assert.equal(r.trace.titles[0], 'Installation réussie 🎉');
    assert.equal(r.trace.messages[0], 'Undercover 2.0.0 est installé (Undercover.js, Installer Undercover.js).');
  });
});
