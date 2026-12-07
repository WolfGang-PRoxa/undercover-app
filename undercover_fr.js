// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-purple; icon-glyph: cloud-download-alt;

// Bridge from Undercover 1.x to 2.x. The installers of 1.x ("undercover_installer_fr.js" and "_en.js") download
// undercover_fr.js or undercover_en.js and save it as "Undercover" or "Undercover_en": both files now hold this
// script, which installs "Installer Undercover" (manifest-based) and runs it. That installer then installs
// Undercover 2 (English and French in one script) and removes "Undercover_en". Players, scores and lists are kept.
const INSTALLER_NAME = 'Installer Undercover';
const INSTALLER_URL =
  'https://raw.githubusercontent.com/WolfGang-PRoxa/undercover-app/main/' + encodeURI(INSTALLER_NAME) + '.js';
const BACKUP_FOLDER = 'Undercover/previous';

function deviceLanguage() {
  try {
    return String(Device.language()).toLowerCase().startsWith('fr') ? 'fr' : 'en';
  } catch (e) {
    return 'en';
  }
}

const TEXTS = {
  en: {
    title: 'Undercover 2 is available',
    message:
      'Undercover now has English and French in a single script, and a new installer that only downloads what changed. ' +
      'Install it now? Your players, scores and lists are kept.',
    install: 'Install',
    later: 'Later',
    error: 'Error!',
    errorMessage: 'Unable to download "Installer Undercover". Check your connection and try again.',
  },
  fr: {
    title: 'Undercover 2 est disponible',
    message:
      'Undercover réunit maintenant le français et l’anglais dans un seul script, avec un nouvel installeur qui ne ' +
      'télécharge que ce qui a changé. L’installer maintenant ? Vos joueurs, scores et listes sont conservés.',
    install: 'Installer',
    later: 'Plus tard',
    error: 'Erreur !',
    errorMessage: 'Impossible de télécharger « Installer Undercover ». Vérifiez votre connexion et réessayez.',
  },
};

async function bridge() {
  const text = TEXTS[deviceLanguage()];
  const ask = new Alert();
  ask.title = text.title;
  ask.message = text.message;
  ask.addAction(text.install);
  ask.addCancelAction(text.later);
  if ((await ask.presentAlert()) !== 0) return;

  let code;
  try {
    const req = new Request(INSTALLER_URL);
    code = await req.loadString();
    if (req.response.statusCode !== 200) code = null;
  } catch (e) {
    code = null;
  }
  if (!code) {
    const err = new Alert();
    err.title = text.error;
    err.message = text.errorMessage;
    err.addAction('OK');
    await err.presentAlert();
    return;
  }

  let fm = FileManager.iCloud();
  try {
    fm.documentsDirectory();
  } catch (e) {
    fm = FileManager.local();
  }
  const docs = fm.documentsDirectory();
  const path = fm.joinPath(docs, INSTALLER_NAME + '.js');
  // A 1.x installer saved under this name is kept in Undercover/previous.
  if (fm.fileExists(path)) {
    const backups = fm.joinPath(docs, BACKUP_FOLDER);
    if (!fm.fileExists(backups)) fm.createDirectory(backups, true);
    if (!fm.isFileDownloaded(path)) await fm.downloadFileFromiCloud(path);
    fm.writeString(fm.joinPath(backups, INSTALLER_NAME + ' 1.x.js'), fm.readString(path));
  }
  fm.writeString(path, code);
  Safari.open('scriptable:///run?scriptName=' + encodeURIComponent(INSTALLER_NAME));
}

await bridge();
