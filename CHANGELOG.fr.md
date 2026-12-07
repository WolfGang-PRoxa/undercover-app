# Changelog

[English](CHANGELOG.md)

Toutes les évolutions notables du projet sont consignées ici. Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et les versions suivent le format `X.Y.Z`.

## [Unreleased]

## [2.0.0] - 2026-12-07

### Ajouts

- Un seul script `Undercover` en anglais et en français : tous les textes sont dans un dictionnaire, la langue suit celle de l'iPhone au premier lancement et se change dans _Configuration avancée > Langue_.
- `Installer Undercover` installe et met à jour à partir de `manifest.json` (version, taille et SHA-256 de chaque fichier) : seuls les fichiers modifiés sont téléchargés, tout est vérifié avant d'écrire, l'ancienne version est gardée dans `Undercover/previous/`, rien ne se passe si tout est à jour, et l'installeur se met lui-même à jour.
- _Configuration avancée > Vérifier les mises à jour_ dans le jeu.
- Licence MIT.
- README en anglais avec sa traduction française (`README.fr.md`), et changelog français (`CHANGELOG.fr.md`).
- Prettier et ESLint (`npm run check`), tests automatisés avec un faux environnement Scriptable (`npm test`), `npm run manifest`, et un workflow de CI à chaque push.

### Améliorations

- Les données de la 1.x sont converties au premier lancement sans perte (clés en anglais : `nickname`, rôle `undercover`, `showNicknameInMessage` ; groupes déjà joués des listes embarquées) et la langue utilisée est gardée.
- `undercover_fr.js` et `undercover_en.js`, téléchargés par les installeurs de la 1.x, installent maintenant `Installer Undercover`, qui retire le script `Undercover_en`.
- Version au format `X.Y.Z`.
- Code mis en forme avec Prettier.

### Suppressions

- `undercover_installer_fr.js` et `undercover_installer_en.js`, remplacés par `Installer Undercover.js`.

## [1.2.0] - 2026-11-21

### Corrections

- URL du dépôt mise à jour (ancien nom undercover-scriptable).

## [1.1.0] - 2026-10-24

### Ajouts

- Journal de chaque partie dans `Scriptable/Undercover/logs/` et écran « Historique des parties ».
- Liste de mots « Culture pop » (`culture_pop_fr.json`, `pop_culture_en.json`).
- `lists/index.json` et bouton « Mettre à jour les listes officielles ».
- « Réinitialiser les mots utilisés » et nombre de groupes restants par liste.

### Corrections

- **Tirage des mots** : la liste active n'était jamais présente sur l'appareil (non téléchargée en FR, URL erronée en EN), le jeu retombait donc sur une liste de secours de 2 groupes (Chat/Chien/Loup/Renard et Soleil/Lune/Étoile/Planète). La liste embarquée contient désormais la liste par défaut complète et les listes officielles sont téléchargées automatiquement.
- Mélange des mots non biaisé (Fisher-Yates au lieu d'un tri aléatoire).
- Un groupe de mots déjà joué ne peut plus ressortir ; quand la liste blanche est épuisée, le jeu le signale et propose de la réinitialiser au lieu de la vider silencieusement.
- Mots en double entre deux groupes des listes par défaut.
- Distribution à l'écran : le mot s'affichait directement. Le jeu annonce maintenant à qui passer le téléphone et attend sa confirmation avant d'afficher le mot.
- Le titre de la fenêtre du mot affichait l'emoji du rôle, révélant à chaque joueur s'il était Civil ou Infiltré.
- Mister White pouvait parler en premier.
- Une partie pouvait démarrer avec moins de 2 Civils, ou avec un nombre négatif d'Infiltrés / Mister White.
- Les fichiers iCloud non téléchargés n'étaient pas attendus avant lecture.
- URL de téléchargement des installeurs.

## [1.0.0]

### Ajouts

- Version initiale.
