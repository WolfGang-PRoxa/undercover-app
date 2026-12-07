// The installers of 1.x download undercover_fr.js or undercover_en.js: both are now a bridge to "Installer Undercover".
import { it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const BRIDGE = fs.readFileSync(new URL('undercover_fr.js', root), 'utf8');
const INSTALLER_URL = 'https://raw.githubusercontent.com/WolfGang-PRoxa/undercover-app/main/Installer%20Undercover.js';

async function run({ answer = 0, served = { [INSTALLER_URL]: '// new installer' }, existing = {} } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'undercover-bridge-'));
  for (const [file, text] of Object.entries(existing)) fs.writeFileSync(path.join(dir, file), text);
  const trace = { titles: [], opened: null };
  const files = {
    documentsDirectory: () => dir,
    joinPath: (a, b) => path.join(a, b),
    fileExists: (p) => fs.existsSync(p),
    readString: (p) => fs.readFileSync(p, 'utf8'),
    writeString: (p, s) => fs.writeFileSync(p, s),
    createDirectory: (p) => fs.mkdirSync(p, { recursive: true }),
    isFileDownloaded: () => true,
    downloadFileFromiCloud: async () => {},
  };
  const context = vm.createContext({
    Alert: class {
      addAction() {}
      addCancelAction() {}
      async presentAlert() {
        trace.titles.push(this.title);
        return answer;
      }
    },
    Request: class {
      constructor(url) {
        this.url = url;
      }
      async loadString() {
        this.response = { statusCode: this.url in served ? 200 : 404 };
        return served[this.url] ?? '404: Not Found';
      }
    },
    FileManager: { iCloud: () => files, local: () => files },
    Device: { language: () => 'fr' },
    Safari: { open: (u) => (trace.opened = u) },
    encodeURI,
    encodeURIComponent,
  });
  await vm.runInContext(`(async () => {\n${BRIDGE}\n})()`, context);
  const read = (file) => (fs.existsSync(path.join(dir, file)) ? fs.readFileSync(path.join(dir, file), 'utf8') : null);
  return { trace, read };
}

it('serves the same bridge for the French and the English installers of 1.x', () => {
  assert.equal(fs.readFileSync(new URL('undercover_en.js', root), 'utf8'), BRIDGE);
});

it('installs "Installer Undercover" and runs it, keeping a 1.x installer of the same name', async () => {
  const r = await run({ existing: { 'Installer Undercover.js': '// installer 1.x' } });
  assert.equal(r.trace.titles[0], 'Undercover 2 est disponible');
  assert.equal(r.read('Installer Undercover.js'), '// new installer');
  assert.equal(r.read('Undercover/previous/Installer Undercover 1.x.js'), '// installer 1.x');
  assert.equal(r.trace.opened, 'scriptable:///run?scriptName=Installer%20Undercover');
});

it('changes nothing when the player chooses later or the download fails', async () => {
  const later = await run({ answer: -1, existing: { 'Installer Undercover.js': '// installer 1.x' } });
  assert.equal(later.read('Installer Undercover.js'), '// installer 1.x');
  assert.equal(later.trace.opened, null);

  const failed = await run({ served: {} });
  assert.equal(failed.trace.titles[1], 'Erreur !');
  assert.equal(failed.read('Installer Undercover.js'), null);
  assert.equal(failed.trace.opened, null);
});
