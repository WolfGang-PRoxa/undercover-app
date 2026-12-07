// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-purple; icon-glyph: cloud-download-alt;

// Installs and updates Undercover from the manifest published on the main branch.
// manifest.json gives the version and, for each file, its size and SHA-256 hash: only the files whose hash changed
// are downloaded, each one is checked before anything is written, and the previous version of every replaced file
// is kept in Scriptable / Undercover / previous. The installer updates itself the same way.
const SCRIPT_NAME = 'Undercover';
const REPO = 'WolfGang-PRoxa/undercover-app';
const BRANCH = 'main';
const MANIFEST = 'manifest.json';
const DATA_FOLDER = 'Undercover';
const BACKUP_FOLDER = 'previous';
// Scripts of 1.x, removed once Undercover 2 is installed (a copy is kept in `previous`). The French game was
// already called "Undercover"; the English one was "Undercover_en".
const LEGACY_SCRIPTS = ['Undercover_en.js'];

const TEXTS = {
  en: {
    error: 'Error!',
    manifestError: `Unable to read "{manifest}" on {repo}. Check your connection. Nothing was changed.`,
    fileError:
      '"{file}" could not be downloaded, or does not match the manifest of version {version}. Nothing was changed. ' +
      'Try again in a few minutes (GitHub may serve a cached version for a short while).',
    upToDateTitle: 'Already up to date ✅',
    upToDate: '{name} {version} is already installed.',
    installedTitle: 'Installation successful 🎉',
    installed: '{name} {version} is installed ({files}).',
    legacyTitle: 'Old scripts removed',
    alreadyInstalled: '{name} {version} was already installed.',
    backup: 'The previous version is kept in Scriptable / {folder} / {backup}.',
    legacy:
      'The English script "Undercover_en" was removed: Undercover now contains English and French ' +
      '(Advanced settings > Language). Your players, scores and lists are kept.',
    launch: 'Launch {name}',
    close: 'Close',
  },
  fr: {
    error: 'Erreur !',
    manifestError: `Impossible de lire « {manifest} » sur {repo}. Vérifiez votre connexion. Rien n'a été modifié.`,
    fileError:
      "« {file} » n'a pas pu être téléchargé, ou ne correspond pas au manifeste de la version {version}. Rien n'a été " +
      'modifié. Réessayez dans quelques minutes (GitHub peut servir un court moment une version en cache).',
    upToDateTitle: 'Déjà à jour ✅',
    upToDate: '{name} {version} est déjà installé.',
    installedTitle: 'Installation réussie 🎉',
    installed: '{name} {version} est installé ({files}).',
    legacyTitle: 'Anciens scripts retirés',
    alreadyInstalled: '{name} {version} était déjà installé.',
    backup: "L'ancienne version est gardée dans Scriptable / {folder} / {backup}.",
    legacy:
      'Le script anglais « Undercover_en » a été retiré : Undercover contient maintenant l’anglais et le français ' +
      '(Configuration avancée > Langue). Vos joueurs, scores et listes sont conservés.',
    launch: 'Lancer {name}',
    close: 'Fermer',
  },
};

// Language of the iPhone: French if it is set to French, English otherwise.
function deviceLanguage() {
  try {
    return String(Device.language()).toLowerCase().startsWith('fr') ? 'fr' : 'en';
  } catch (e) {
    return 'en';
  }
}
const LANG = deviceLanguage();

function t(key, params = {}) {
  return TEXTS[LANG][key].replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
}

// ---------------------------------------------------------------------------
// SHA-256 (Scriptable has none) of the text encoded in UTF-8, like the file served by GitHub.
// ---------------------------------------------------------------------------

function utf8Bytes(text) {
  const bytes = [];
  for (let i = 0; i < text.length; i++) {
    let c = text.charCodeAt(i);
    if (c >= 0xd800 && c < 0xdc00 && i + 1 < text.length) {
      const low = text.charCodeAt(i + 1);
      if (low >= 0xdc00 && low < 0xe000) {
        c = 0x10000 + ((c - 0xd800) << 10) + (low - 0xdc00);
        i++;
      }
    }
    if (c >= 0xd800 && c < 0xe000) c = 0xfffd; // lone surrogate, encoded as U+FFFD (like GitHub)
    if (c < 0x80) bytes.push(c);
    else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000) bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else bytes.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return bytes;
}

const K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98,
  0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
  0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8,
  0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
  0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819,
  0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
  0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7,
  0xc67178f2,
];

function sha256(bytes) {
  const length = bytes.length;
  const padded = bytes.concat([0x80]);
  while (padded.length % 64 !== 56) padded.push(0);
  const bits = length * 8;
  for (let i = 7; i >= 0; i--) padded.push(i >= 4 ? Math.floor(bits / 2 ** (8 * i)) & 255 : (bits >>> (8 * i)) & 255);
  const h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const w = new Array(64);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let offset = 0; offset < padded.length; offset += 64) {
    for (let i = 0; i < 16; i++) {
      const j = offset + i * 4;
      w[i] = (padded[j] << 24) | (padded[j + 1] << 16) | (padded[j + 2] << 8) | padded[j + 3] | 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, k] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (k + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      k = g;
      g = f;
      f = e;
      e = (d + t1) | 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) | 0;
    }
    [a, b, c, d, e, f, g, k].forEach((x, i) => (h[i] = (h[i] + x) | 0));
  }
  return h.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
}

// ---------------------------------------------------------------------------
// Download and manifest
// ---------------------------------------------------------------------------

async function alert(title, message, actions = ['OK'], cancel = null) {
  const a = new Alert();
  a.title = title;
  a.message = message;
  actions.forEach((x) => a.addAction(x));
  if (cancel) a.addCancelAction(cancel);
  return a.presentAlert();
}

// Raw file of the public repository, or null.
async function download(file) {
  try {
    const req = new Request(`https://raw.githubusercontent.com/${REPO}/${BRANCH}/${encodeURI(file)}`);
    const text = await req.loadString();
    return req.response.statusCode === 200 ? text : null;
  } catch (e) {
    return null;
  }
}

// A manifest only names scripts placed at the root of the Scriptable folder.
function parseManifest(text) {
  let manifest;
  try {
    manifest = JSON.parse(text);
  } catch (e) {
    return null;
  }
  const valid =
    manifest &&
    /^\d+\.\d+\.\d+$/.test(manifest.version) &&
    Array.isArray(manifest.files) &&
    manifest.files.length > 0 &&
    manifest.files.every(
      (f) =>
        f &&
        typeof f.path === 'string' &&
        /^[^/\\]+\.js$/.test(f.path) &&
        Number.isInteger(f.size) &&
        /^[0-9a-f]{64}$/.test(f.sha256),
    );
  return valid ? manifest : null;
}

// ---------------------------------------------------------------------------
// Installation
// ---------------------------------------------------------------------------

async function install() {
  let fm = FileManager.iCloud();
  try {
    fm.documentsDirectory();
  } catch (e) {
    fm = FileManager.local();
  }
  const docs = fm.documentsDirectory();

  const readLocal = async (file) => {
    const p = fm.joinPath(docs, file);
    if (!fm.fileExists(p)) return null;
    if (!fm.isFileDownloaded(p)) await fm.downloadFileFromiCloud(p);
    return fm.readString(p);
  };
  const launch = () => Safari.open('scriptable:///run?scriptName=' + encodeURIComponent(SCRIPT_NAME));

  const manifestText = await download(MANIFEST);
  const manifest = manifestText && parseManifest(manifestText);
  if (!manifest) {
    await alert(t('error'), t('manifestError', { manifest: MANIFEST, repo: REPO }));
    return;
  }

  // Files whose local hash differs from the manifest.
  const changed = [];
  for (const file of manifest.files) {
    const current = await readLocal(file.path);
    if (current === null || sha256(utf8Bytes(current)) !== file.sha256) changed.push({ ...file, current });
  }

  // Everything is downloaded and checked before anything is written.
  for (const file of changed) {
    const text = await download(file.path);
    const bytes = text === null ? null : utf8Bytes(text);
    if (!bytes || bytes.length !== file.size || sha256(bytes) !== file.sha256) {
      await alert(t('error'), t('fileError', { file: file.path, version: manifest.version }));
      return;
    }
    file.text = text;
  }

  const legacy = [];
  for (const file of LEGACY_SCRIPTS) {
    const text = await readLocal(file);
    if (text !== null) legacy.push({ path: file, current: text });
  }

  const launchAction = t('launch', { name: SCRIPT_NAME });
  if (!changed.length && !legacy.length) {
    const r = await alert(
      t('upToDateTitle'),
      t('upToDate', { name: SCRIPT_NAME, version: manifest.version }),
      [launchAction],
      t('close'),
    );
    if (r === 0) launch();
    return;
  }

  // Previous version of every replaced or removed file, kept in Undercover/previous.
  const backups = changed.filter((f) => f.current !== null).concat(legacy);
  const backupFolder = fm.joinPath(fm.joinPath(docs, DATA_FOLDER), BACKUP_FOLDER);
  if (backups.length && !fm.fileExists(backupFolder)) fm.createDirectory(backupFolder, true);
  for (const file of backups) fm.writeString(fm.joinPath(backupFolder, file.path), file.current);

  for (const file of changed) fm.writeString(fm.joinPath(docs, file.path), file.text);
  for (const file of legacy) fm.remove(fm.joinPath(docs, file.path));

  let message = changed.length
    ? t('installed', { name: SCRIPT_NAME, version: manifest.version, files: changed.map((f) => f.path).join(', ') })
    : t('alreadyInstalled', { name: SCRIPT_NAME, version: manifest.version });
  if (backups.length) message += '\n\n' + t('backup', { folder: DATA_FOLDER, backup: BACKUP_FOLDER });
  if (legacy.length) message += '\n\n' + t('legacy');

  const response = await alert(
    changed.length ? t('installedTitle') : t('legacyTitle'),
    message,
    [launchAction],
    t('close'),
  );
  if (response === 0) launch();
}

await install();
