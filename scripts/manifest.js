// Writes manifest.json, read by "Installer Undercover": the version (APP_VERSION constant of Undercover.js) and,
// for each installed file, its size and SHA-256 hash.
//   npm run manifest            → rewrites manifest.json
//   npm run manifest -- --check → fails if manifest.json is not up to date (run by npm run check and the CI)
import crypto from 'node:crypto';
import fs from 'node:fs';

const ROOT = new URL('../', import.meta.url);
const FILES = ['Undercover.js', 'Installer Undercover.js'];
const OUTPUT = new URL('manifest.json', ROOT);

export function buildManifest() {
  const main = fs.readFileSync(new URL(FILES[0], ROOT), 'utf8');
  const version = (main.match(/^const APP_VERSION = '(\d+\.\d+\.\d+)';$/m) || [])[1];
  if (!version) throw new Error(`APP_VERSION not found in ${FILES[0]}`);
  const files = FILES.map((file) => {
    const bytes = fs.readFileSync(new URL(encodeURI(file), ROOT));
    return { path: file, size: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') };
  });
  return JSON.stringify({ name: 'Undercover', version, files }, null, 2) + '\n';
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const expected = buildManifest();
  if (process.argv.includes('--check')) {
    const current = fs.existsSync(OUTPUT) ? fs.readFileSync(OUTPUT, 'utf8') : '';
    if (current !== expected) {
      console.error('manifest.json is not up to date: run "npm run manifest".');
      process.exit(1);
    }
    console.log('manifest.json is up to date.');
  } else {
    fs.writeFileSync(OUTPUT, expected);
    console.log(`manifest.json written (version ${JSON.parse(expected).version}).`);
  }
}
