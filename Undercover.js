// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-purple; icon-glyph: user-secret;
// ============================================================
//  UNDERCOVER — Scriptable game (English and French)
//  Author: WolfGang-PRoxa
//  Manages Undercover games: role draw, words sent by SMS or shown on screen,
//  victory conditions, eliminations and player leaderboard.
//  Install and update with "Installer Undercover" (manifest.json).
// ============================================================

// ─────────────────────────────────────────────
//  GLOBAL CONSTANTS AND DATA
// ─────────────────────────────────────────────

let DEBUG_MODE = false;

const FOLDER_NAME = 'Undercover';
const LISTS_FOLDER = 'lists';
const FILE_PLAYERS = 'players.json';
const FILE_CONFIG = 'config.json';
const LOGS_FOLDER = 'logs';
const APP_VERSION = '2.0.0';
const LANGUAGES = ['en', 'fr'];
const REPO_RAW_URL = 'https://raw.githubusercontent.com/WolfGang-PRoxa/undercover-app/main';
const INSTALLER_NAME = 'Installer Undercover';

// Built-in lists: copies of lists/default_en.json and lists/default_fr.json, used offline or when the active list
// cannot be found.
const EMBEDDED_WORDS = {
  en: [
    ['Cat', 'Tiger', 'Lion', 'Panther'],
    ['Coca-Cola', 'Pepsi', 'Dr Pepper', 'Sprite'],
    ['Football', 'Rugby', 'Soccer', 'Basketball'],
    ['Chocolate', 'Cocoa', 'Coffee', 'Tea'],
    ['Beach', 'Pool', 'Lake', 'River'],
    ['Car', 'Motorcycle', 'Bicycle', 'Scooter'],
    ['New York', 'London', 'Paris', 'Tokyo'],
    ['Pizza', 'Quiche', 'Pie', 'Pancake'],
    ['Guitar', 'Violin', 'Cello', 'Bass'],
    ['Movie Theater', 'Theater', 'Concert', 'Opera'],
    ['Shark', 'Dolphin', 'Whale', 'Orca'],
    ['Apple', 'Pear', 'Peach', 'Apricot'],
    ['Skiing', 'Snowboarding', 'Sledding', 'Ice Skating'],
    ['Castle', 'Manor', 'Palace', 'Villa'],
    ['Sun', 'Moon', 'Star', 'Planet'],
    ['Red', 'Blue', 'Green', 'Yellow'],
    ['Airplane', 'Helicopter', 'Hot Air Balloon', 'Rocket'],
    ['Book', 'Magazine', 'Newspaper', 'Comic'],
    ['Gold', 'Silver', 'Bronze', 'Copper'],
    ['Dog', 'Wolf', 'Fox', 'Coyote'],
    ['Table', 'Chair', 'Stool', 'Bench'],
    ['Pen', 'Pencil', 'Marker', 'Highlighter'],
    ['Jacket', 'Coat', 'Sweater', 'Vest'],
    ['Boat', 'Ship', 'Sailboat', 'Submarine'],
    ['Computer', 'Tablet', 'Smartphone', 'Console'],
    ['Piano', 'Keyboard', 'Organ', 'Synthesizer'],
    ['Bakery', 'Pastry Shop', 'Butcher', 'Grocery Store'],
    ['Pine', 'Oak', 'Birch', 'Maple'],
    ['Cake', 'Cookie', 'Muffin', 'Brownie'],
    ['Mountain', 'Hill', 'Valley', 'Plateau'],
    ['Ice Cream', 'Sorbet', 'Gelato', 'Slushie'],
    ['Pants', 'Shorts', 'Jeans', 'Sweatpants'],
    ['Beer', 'Wine', 'Cider', 'Champagne'],
    ['Train', 'Subway', 'Tram', 'Bus'],
    ['Eagle', 'Falcon', 'Owl', 'Hawk'],
    ['Banana', 'Orange', 'Tangerine', 'Grapefruit'],
    ['Glasses', 'Contacts', 'Binoculars', 'Microscope'],
    ['Shower', 'Bath', 'Jacuzzi', 'Sauna'],
    ['Earth', 'Mars', 'Venus', 'Jupiter'],
    ['Sea', 'Ocean', 'Lagoon', 'Bay'],
    ['Strawberry', 'Raspberry', 'Blueberry', 'Blackberry'],
    ['Bedroom', 'Living Room', 'Kitchen', 'Bathroom'],
    ['Winter', 'Summer', 'Spring', 'Autumn'],
    ['Horse', 'Pony', 'Donkey', 'Mule'],
    ['Giraffe', 'Zebra', 'Elephant', 'Hippopotamus'],
    ['Knife', 'Fork', 'Spoon', 'Spatula'],
    ['Spider', 'Ant', 'Bee', 'Mosquito'],
    ['Sky', 'Cloud', 'Rain', 'Snow'],
    ['Diamond', 'Ruby', 'Emerald', 'Sapphire'],
    ['Firefighter', 'Police Officer', 'Doctor', 'Nurse'],
  ],
  fr: [
    ['Chat', 'Tigre', 'Lion', 'Panthère'],
    ['Coca-Cola', 'Pepsi', 'Oasis', 'Orangina'],
    ['Football', 'Rugby', 'Handball', 'Basketball'],
    ['Chocolat', 'Cacao', 'Café', 'Thé'],
    ['Plage', 'Piscine', 'Lac', 'Rivière'],
    ['Voiture', 'Moto', 'Vélo', 'Scooter'],
    ['Paris', 'Lyon', 'Marseille', 'Bordeaux'],
    ['Pizza', 'Quiche', 'Tarte', 'Crêpe'],
    ['Guitare', 'Violon', 'Violoncelle', 'Basse'],
    ['Cinéma', 'Théâtre', 'Concert', 'Opéra'],
    ['Requin', 'Dauphin', 'Baleine', 'Orque'],
    ['Pomme', 'Poire', 'Pêche', 'Abricot'],
    ['Ski', 'Snowboard', 'Luge', 'Patin à glace'],
    ['Château', 'Manoir', 'Palais', 'Villa'],
    ['Soleil', 'Lune', 'Étoile', 'Planète'],
    ['Rouge', 'Bleu', 'Vert', 'Jaune'],
    ['Avion', 'Hélicoptère', 'Montgolfière', 'Fusée'],
    ['Livre', 'Magazine', 'Journal', 'Bande dessinée'],
    ['Or', 'Argent', 'Bronze', 'Cuivre'],
    ['Chien', 'Loup', 'Renard', 'Coyote'],
    ['Table', 'Chaise', 'Tabouret', 'Banc'],
    ['Stylo', 'Crayon', 'Feutre', 'Surligneur'],
    ['Veste', 'Manteau', 'Pull', 'Gilet'],
    ['Bateau', 'Navire', 'Voilier', 'Sous-marin'],
    ['Ordinateur', 'Tablette', 'Smartphone', 'Console'],
    ['Piano', 'Clavier', 'Orgue', 'Synthétiseur'],
    ['Boulangerie', 'Pâtisserie', 'Boucherie', 'Épicerie'],
    ['Sapin', 'Chêne', 'Bouleau', 'Érable'],
    ['Gâteau', 'Biscuit', 'Cookie', 'Brownie'],
    ['Montagne', 'Colline', 'Vallée', 'Plateau'],
    ['Glace', 'Sorbet', 'Crème glacée', 'Granité'],
    ['Pantalon', 'Short', 'Jeans', 'Jogging'],
    ['Bière', 'Vin', 'Cidre', 'Champagne'],
    ['Train', 'Métro', 'Tramway', 'Bus'],
    ['Aigle', 'Faucon', 'Chouette', 'Hibou'],
    ['Banane', 'Orange', 'Clémentine', 'Pamplemousse'],
    ['Lunettes', 'Lentilles', 'Jumelles', 'Microscope'],
    ['Douche', 'Bain', 'Jacuzzi', 'Hammam'],
    ['Terre', 'Mars', 'Vénus', 'Jupiter'],
    ['Mer', 'Océan', 'Lagune', 'Baie'],
    ['Fraise', 'Framboise', 'Myrtille', 'Mûre'],
    ['Chambre', 'Salon', 'Cuisine', 'Salle de bain'],
    ['Hiver', 'Été', 'Printemps', 'Automne'],
    ['Cheval', 'Poney', 'Âne', 'Mule'],
    ['Girafe', 'Zèbre', 'Éléphant', 'Hippopotame'],
    ['Couteau', 'Fourchette', 'Cuillère', 'Spatule'],
    ['Araignée', 'Fourmi', 'Abeille', 'Moustique'],
    ['Ciel', 'Nuage', 'Pluie', 'Neige'],
    ['Diamant', 'Rubis', 'Émeraude', 'Saphir'],
    ['Pompier', 'Policier', 'Médecin', 'Infirmier'],
  ],
};

// ─────────────────────────────────────────────
//  TEXTS (English by default, French)
// ─────────────────────────────────────────────

// Every text of the interface, of the SMS and of the game logs. {name} marks a value filled in by t().
const STRINGS = {
  en: {
    languageName: 'English',
    // Roles
    civilian: 'Civilian',
    undercover: 'Undercover',
    mrWhite: 'Mr. White',
    civilians: 'Civilians',
    undercovers: 'Undercovers',
    // Common
    back: 'Back',
    cancel: 'Cancel',
    save: 'Save',
    add: 'Add',
    reset: 'Reset',
    clear: 'Clear',
    confirm: 'Confirm',
    quit: 'Quit',
    skip: 'Skip',
    stop: 'Stop',
    filter: 'Filter',
    search: 'Search',
    install: 'Install',
    later: 'Later',
    on: '🟢 ON',
    off: '⚪ OFF',
    onTest: '🟢 ON (Test)',
    example: 'E.g., {value}',
    noneMale: 'none',
    noneFemale: 'none',
    noneWord: 'None',
    noWord: 'no word',
    clickToEdit: 'Click to edit',
    returnToMenu: 'Return to menu',
    backToMenu: 'Back to menu',
    // Main menu
    startGame: 'Start a game',
    startGameSub: 'Configure and start',
    managePlayers: 'Manage players',
    registeredCount: '{count} registered',
    leaderboardMenu: 'Leaderboard & Scores',
    leaderboardMenuSub: 'Player statistics',
    rules: 'Game Rules',
    rulesMenuSub: 'How to play and win',
    history: 'Game history',
    gamesRecorded: '{count} game(s) recorded',
    advancedSettings: 'Advanced settings',
    advancedSettingsSub: 'Words, display, language...',
    debugMode: 'Debug Mode',
    // Rules
    rulesSub: 'How to play and win',
    rulesObjective: 'Objective',
    rulesObjectiveText:
      'Each player receives a secret role. Civilians all receive the same word. Undercovers receive a similar but slightly different word. Mr. White receives no word.\nThe goal of the Civilians is to unmask the intruders. The goal of the imposters is to survive.',
    rulesTurn: 'Turn Sequence',
    rulesTurnText:
      '1. Each player takes turns saying a word related to their secret word.\n2. Once all players have spoken, a debate begins to identify the intruder.\n3. After the debate, the group votes and eliminates one participant. Their role is then revealed.',
    rulesRoles: 'Roles and Strategy',
    rulesRolesText:
      "Civilian: Find the intruders without using clues that are too obvious, which would help Mr. White.\nUndercover: Blend in with the crowd by deducing the general theme of the Civilians' word.\nMr. White: You have no word. Observe, bluff, and try to discover the Civilians' word.",
    rulesVictory: 'Victory Conditions',
    rulesVictoryText:
      'Civilians: They eliminate all Undercovers and Mr. White.\nUndercovers: They survive until only one Civilian remains.\nMr. White: He survives until the end, OR he is eliminated but manages to guess the exact word of the Civilians.',
    // History
    historyTitle: '📜 History',
    logsLocation: 'Logs location',
    filesApp: 'Files',
    onMyIphone: 'On My iPhone',
    gameNotFinished: 'Game not finished',
    dateAt: ' at ',
    clearHistory: 'Clear history',
    clearHistorySub: 'Deletes every log',
    clearHistoryTitle: 'Clear history?',
    clearHistoryMessage: '{count} log(s) will be deleted.',
    // Leaderboard and player statistics
    leaderboardTitle: '🏆 Leaderboard',
    leaderboardSub: 'Cumulative scores',
    noPlayers: 'No players',
    noPlayersSub: 'Add players to start.',
    nicknameLabel: 'Nickname: {nickname}',
    manageName: 'Manage {name}',
    globalScore: 'Global score : {score}',
    backToLeaderboard: 'Back to leaderboard',
    editScore: 'Edit global score',
    newScore: 'New score',
    roleStats: 'Role statistics',
    roleStatsLine: '{played} played | {won}W - {lost}L',
    statsTitle: 'Stats: {role}',
    played: 'Played',
    won: 'Won',
    lost: 'Lost',
    resetAll: 'Reset all',
    resetAllSub: 'Resets score and stats to 0',
    resetName: 'Reset {name}',
    resetPlayerMessage: 'Do you want to reset the score and role statistics?',
    // Players and contacts
    playersTitle: '👥 Players',
    playersReady: '{count} player(s) ready',
    importContacts: 'Import from Contacts',
    addManually: 'Add manually',
    newPlayer: 'New player',
    name: 'Name',
    phonePlaceholder: 'Phone number (+1...)',
    editNickname: 'Edit nickname',
    addNickname: 'Add nickname',
    deletePlayer: 'Delete player',
    nickname: 'Nickname',
    contactsTitle: '📇 Contacts',
    filterLabel: 'Filter: "{query}"',
    searchToFilter: 'Search to filter',
    backToPlayers: 'Back to players',
    loadingContacts: 'Loading address book...',
    pleaseWait: 'Please wait...',
    clearSearch: 'Clear search',
    searchContact: 'Search for a contact...',
    typeName: 'Type a name',
    namePlaceholder: 'Name...',
    noName: '(no name)',
    chooseNumber: 'Choose the number',
    // Game configuration
    needThreePlayers: 'Select at least 3 players',
    needUndercoverOrMrWhite: 'At least 1 Undercover or Mr. White is required',
    needTwoCivilians: 'At least 2 Civilians are required',
    newGame: 'New Game',
    newGameSub: '{count} selected | Civilians: {civilians} | Und: {undercovers} | MW: {mrWhites}',
    gameSettings: 'Game settings',
    gameSettingsSub: 'Edit words, nicknames...',
    startGameButton: 'START GAME',
    clickToStart: 'Click to start',
    undercoverCount: 'Number of Undercovers',
    forceValue: 'Force value',
    setAuto: 'Set to Auto',
    mrWhiteCount: 'Number of Mr. White',
    // Advanced settings and lists
    advancedTitle: '⚙️ Advanced',
    advancedSub: 'Game settings',
    builtInList: 'Built-in List',
    builtInListLabel: 'Built-in list',
    builtInShort: '⭐ Built-in',
    listNotFoundName: '{name} (not found → ⭐ Built-in)',
    changeList: 'Change word list',
    activeList: 'Active: {name} • {status}',
    groupsLeft: '{left}/{total} groups left',
    resetUsedWords: 'Reset used words',
    resetUsedWordsSub: 'Puts every group of the active list back in play',
    resetWhitelistTitle: 'Reset the whitelist?',
    resetWhitelistMessage: 'The {count} groups of "{list}" can be drawn again.',
    roleInSms: 'Include role in SMS',
    nicknameInSms: 'Include nickname in SMS',
    language: 'Language',
    checkUpdates: 'Check for updates',
    installedVersion: 'Installed version: {version}',
    upToDateTitle: '✅ Up to date',
    upToDateMessage: 'Undercover {version} is the latest version.',
    updateAvailableTitle: '⬆️ Update available',
    updateAvailableMessage:
      'Undercover {latest} is available (installed: {version}).\n\n"Installer Undercover" will download it; your players, scores and lists are kept.',
    listsTitle: '📚 Lists',
    listsSub: 'Choose the active word list',
    updateLists: 'Update official lists',
    updateListsSub: 'Downloads the lists from the repository',
    downloadFailed: '❌ Download failed',
    repositoryUnreachable: 'Unable to reach the repository. Check your internet connection.',
    listsUpToDate: '✅ Lists up to date',
    downloadedLists: 'Downloaded: {lists}',
    failedLists: 'Failed: {lists}',
    includedInScript: 'Included in the script • {status}',
    invalidFile: '⚠️ Invalid file',
    // Playing
    gameOverTitle: '🏁 Game Over',
    rolesRevealed: 'Roles are revealed',
    showSummary: 'Show end game summary',
    andReturnToMenu: 'And return to menu',
    playersHeader: 'Players:',
    roleAndWord: '{role} {emoji} - Word: {word}',
    roundTitle: '🎙️ Round {round}',
    aliveCount: 'Alive: {count} player(s)',
    inGameSettings: 'In-game settings',
    inGameSettingsSub: 'Modify options',
    quitGame: 'Quit game',
    quitGameTitle: 'Quit the game?',
    progressLost: 'Progress will be lost.',
    aliveHeader: 'Alive (click to eliminate):',
    alive: 'Alive',
    eliminateTitle: 'Eliminate {name}?',
    eliminate: 'Eliminate',
    eliminatedHeader: 'Eliminated:',
    isEliminated: 'is eliminated ({role} {emoji})',
    // Start of a game
    listNotFoundTitle: '⚠️ List not found',
    listNotFoundMessage:
      'The list "{name}" is missing or invalid: the built-in list will be used.\n\nTip: Advanced settings > Change word list > Update official lists.',
    allWordsUsedTitle: '📭 All words have been used',
    allWordsUsedMessage:
      'All {count} word groups of "{list}" have been played in previous games.\n\nReset the whitelist to put them back in play, or choose another list.',
    resetWhitelist: 'Reset the whitelist',
    debugTitle: '🐛 DEBUG (No sending)',
    startingTitle: '📤 Starting',
    viaSms: '📱 Via SMS',
    onThisScreen: '📋 On this screen',
    // Eliminations
    mrWhiteEliminatedTitle: '👻 Mr. White is eliminated!',
    mrWhiteGuessQuestion: "Did he guess the Civilians' word?",
    mrWhiteGuessYes: 'Yes (Mr. White Wins)',
    mrWhiteGuessNo: 'No (He dies)',
    eliminationTitle: '💀 Elimination',
    eliminationMessage: '{name} is eliminated!\nThey were a {role} {emoji}',
    victimSmsTitle: '📤 Victim SMS: {name}',
    openMessages: 'Open Messages',
    groupSmsTitle: '📤 Group SMS (Survivors)',
    sendToSurvivors: 'Send to survivors',
    // End of game
    resultCivilians: 'Civilians win',
    resultUndercovers: 'Undercovers / Mr. White win',
    resultMrWhite: 'Mr. White wins (word guessed)',
    gameOverAlertTitle: '🎉 GAME OVER',
    summaryCivilians: 'The Civilians won! All imposters are eliminated.\n(+2 pts per Civilian)',
    summaryUndercovers:
      'The Undercovers and Mr. White survived! Only one Civilian remains.\n(+10 pts Undercover / +6 pts Mr. White)',
    summaryMrWhite: 'Mr. White guessed the word and steals the victory!\n(+6 pts for him)',
    summaryWords: '🔑 Secret words:\nCivilian: {civil}\nUndercover: {undercover}',
    // SMS and words shown on screen
    smsPlayer: '👤 Player: {nickname}',
    smsMrWhite: "Mr. White\nYou don't have a word.\n\nBluff, stay discreet and find the secret word!",
    smsRole: '{emoji} Role: {role}',
    smsWord: '🔑 Your word: « {word} »\n\nDo not reveal it to anyone!',
    smsYouAreEliminated: '💀 You have been eliminated!\nYour role was: {role} {emoji}',
    smsPlayerEliminated: '💀 {name} has been eliminated!\nThey were a {role} {emoji}\nThe game continues.',
    initialSmsTitle: '📤 Initial SMS {index}/{total}',
    recipient: 'Recipient: {name}',
    playerTurnTitle: '📱 Player {index}/{total}',
    handPhoneTo: 'Hand the phone to:\n\n{name}\n\nOther players must not look at the screen.',
    showMyWord: 'I am {name}, show my word',
    readHide: 'I read it ✓ (hide)',
    distributionDoneTitle: '✅ Distribution complete',
    giveBackPhone: 'Give the phone back to the game master.\n\n{name} starts round 1.',
    startTheGame: 'Start the game',
    // Game log
    methodScreen: 'On this screen',
    methodDebug: 'Debug mode (nothing sent)',
    logTitle: 'UNDERCOVER — Game log',
    logDate: 'Date: {date}',
    logVersion: 'Version: {version}',
    logWordList: 'Word list: {list} ({left}/{total} groups left after this draw)',
    logDrawnGroup: 'Drawn group: {words}',
    logCivilianWord: "Civilians' word: {word}",
    logUndercoverWord: "Undercovers' word: {word}",
    logDistribution: 'Distribution: {method}',
    logPlayers: 'Players ({count}):',
    logTimeline: 'Timeline:',
    logRoundOrder: 'Round {round} — speaking order: {order}',
    logDistributionDone: 'Word distribution complete',
    logEliminated: 'Round {round}: {player} is eliminated — {role}',
    logMrWhiteGuessed: "Mr. White guessed the Civilians' word",
    logMrWhiteMissed: "Mr. White did not guess the Civilians' word",
    logAbandoned: 'Game abandoned during round {round}',
    logGameOver: 'Game over after {round} round(s)',
    logResult: 'RESULT: {result}',
    logSurvivors: 'Survivors: {players}',
    logPoints: 'Points: {points}',
    logSmsStopped: 'SMS sending stopped',
    logSmsSkipped: 'SMS not sent to {player}',
    logAppClosed: 'App closed during round {round}',
  },
  fr: {
    languageName: 'Français',
    // Rôles
    civilian: 'Civil',
    undercover: 'Infiltré',
    mrWhite: 'Mister White',
    civilians: 'Civils',
    undercovers: 'Infiltrés',
    // Commun
    back: 'Retour',
    cancel: 'Annuler',
    save: 'Enregistrer',
    add: 'Ajouter',
    reset: 'Réinitialiser',
    clear: 'Effacer',
    confirm: 'Valider',
    quit: 'Quitter',
    skip: 'Passer',
    stop: 'Arrêter',
    filter: 'Filtrer',
    search: 'Recherche',
    install: 'Installer',
    later: 'Plus tard',
    on: '🟢 ON',
    off: '⚪ OFF',
    onTest: '🟢 ON (Test)',
    example: 'Ex: {value}',
    noneMale: 'aucun',
    noneFemale: 'aucune',
    noneWord: 'Aucun',
    noWord: 'aucun mot',
    clickToEdit: 'Cliquez pour modifier',
    returnToMenu: 'Retour au menu',
    backToMenu: 'Retour au menu',
    // Menu principal
    startGame: 'Lancer une partie',
    startGameSub: 'Configurer et démarrer',
    managePlayers: 'Gérer les joueurs',
    registeredCount: '{count} enregistré(s)',
    leaderboardMenu: 'Classement & Scores',
    leaderboardMenuSub: 'Statistiques des joueurs',
    rules: 'Règles du jeu',
    rulesMenuSub: 'Fonctionnement de la partie',
    history: 'Historique des parties',
    gamesRecorded: '{count} partie(s) enregistrée(s)',
    advancedSettings: 'Configuration avancée',
    advancedSettingsSub: 'Mots, affichage, langue...',
    debugMode: 'Mode Debug',
    // Règles
    rulesSub: 'Fonctionnement et victoire',
    rulesObjective: 'But du jeu',
    rulesObjectiveText:
      'Chaque joueur reçoit un rôle secret. Les Civils reçoivent tous le même mot. Les Infiltrés reçoivent un mot similaire mais légèrement différent. Mister White ne reçoit aucun mot.\nLe but des Civils est de démasquer les intrus. Le but des imposteurs est de survivre.',
    rulesTurn: "Déroulement d'un tour",
    rulesTurnText:
      "1. À tour de rôle, chaque joueur énonce un mot en rapport avec son mot secret.\n2. Une fois que tous les joueurs ont parlé, un débat commence pour identifier l'intrus.\n3. À l'issue du débat, le groupe vote et élimine un participant. Son rôle est alors révélé.",
    rulesRoles: 'Rôles et Stratégie',
    rulesRolesText:
      "Civil : Trouvez les intrus sans utiliser des indices trop évidents qui aideraient Mister White.\nInfiltré : Fondez-vous dans la masse en déduisant le thème général du mot des Civils.\nMister White : Vous n'avez aucun mot. Observez, bluffez et tentez de découvrir le mot des Civils.",
    rulesVictory: 'Conditions de Victoire',
    rulesVictoryText:
      "Civils : Ils éliminent tous les Infiltrés et Mister White.\nInfiltrés : Ils survivent jusqu'à ce qu'il ne reste qu'un seul Civil.\nMister White : Il survit jusqu'à la fin, OU il est éliminé mais parvient à deviner le mot exact des Civils.",
    // Historique
    historyTitle: '📜 Historique',
    logsLocation: 'Emplacement des journaux',
    filesApp: 'Fichiers',
    onMyIphone: 'Sur mon iPhone',
    gameNotFinished: 'Partie non terminée',
    dateAt: ' à ',
    clearHistory: "Effacer l'historique",
    clearHistorySub: 'Supprime tous les journaux',
    clearHistoryTitle: "Effacer l'historique ?",
    clearHistoryMessage: '{count} journal(aux) seront supprimés.',
    // Classement et statistiques
    leaderboardTitle: '🏆 Classement',
    leaderboardSub: 'Scores cumulés',
    noPlayers: 'Aucun joueur',
    noPlayersSub: 'Ajoutez des joueurs pour commencer.',
    nicknameLabel: 'Pseudo : {nickname}',
    manageName: 'Gérer {name}',
    globalScore: 'Score global : {score}',
    backToLeaderboard: 'Retour au classement',
    editScore: 'Modifier le score global',
    newScore: 'Nouveau score',
    roleStats: 'Statistiques par rôle',
    roleStatsLine: '{played} jouée(s) | {won}V - {lost}D',
    statsTitle: 'Stats : {role}',
    played: 'Jouées',
    won: 'Gagnées',
    lost: 'Perdues',
    resetAll: 'Tout réinitialiser',
    resetAllSub: 'Remet à 0 le score et les stats',
    resetName: 'Réinitialiser {name}',
    resetPlayerMessage: 'Voulez-vous réinitialiser le score et les statistiques de rôles ?',
    // Joueurs et contacts
    playersTitle: '👥 Joueurs',
    playersReady: '{count} joueur(s) prêt(s)',
    importContacts: 'Importer depuis Contacts',
    addManually: 'Ajouter manuellement',
    newPlayer: 'Nouveau joueur',
    name: 'Nom',
    phonePlaceholder: 'Numéro (+33...)',
    editNickname: 'Modifier le pseudo',
    addNickname: 'Ajouter un pseudo',
    deletePlayer: 'Supprimer le joueur',
    nickname: 'Pseudo',
    contactsTitle: '📇 Contacts',
    filterLabel: 'Filtre : « {query} »',
    searchToFilter: 'Recherchez pour filtrer',
    backToPlayers: 'Retour aux joueurs',
    loadingContacts: "Chargement du carnet d'adresses...",
    pleaseWait: 'Patientez...',
    clearSearch: 'Effacer la recherche',
    searchContact: 'Rechercher un contact...',
    typeName: 'Taper un nom',
    namePlaceholder: 'Nom...',
    noName: '(sans nom)',
    chooseNumber: 'Choisir le numéro',
    // Configuration de la partie
    needThreePlayers: 'Sélectionnez 3 joueurs min.',
    needUndercoverOrMrWhite: 'Il faut au moins 1 Infiltré ou Mister White',
    needTwoCivilians: 'Il faut au moins 2 Civils',
    newGame: 'Nouvelle Partie',
    newGameSub: '{count} sélectionnés | Civils: {civilians} | Inf: {undercovers} | MW: {mrWhites}',
    gameSettings: 'Réglages de la partie',
    gameSettingsSub: 'Modifier mots, pseudos...',
    startGameButton: 'LANCER LA PARTIE',
    clickToStart: 'Cliquez pour démarrer',
    undercoverCount: "Nombre d'infiltrés",
    forceValue: 'Forcer la valeur',
    setAuto: 'Remettre en Auto',
    mrWhiteCount: 'Nombre de Mister White',
    // Réglages avancés et listes
    advancedTitle: '⚙️ Avancé',
    advancedSub: 'Réglages du jeu',
    builtInList: 'Liste Embarquée',
    builtInListLabel: 'Liste embarquée',
    builtInShort: '⭐ Embarquée',
    listNotFoundName: '{name} (introuvable → ⭐ Embarquée)',
    changeList: 'Changer de liste de mots',
    activeList: 'Active : {name} • {status}',
    groupsLeft: '{left}/{total} groupes restants',
    resetUsedWords: 'Réinitialiser les mots utilisés',
    resetUsedWordsSub: 'Remet tous les groupes de la liste active en jeu',
    resetWhitelistTitle: 'Réinitialiser la liste blanche ?',
    resetWhitelistMessage: 'Les {count} groupes de « {list} » pourront de nouveau être tirés.',
    roleInSms: 'Inclure rôle dans le SMS',
    nicknameInSms: 'Inclure pseudo dans le SMS',
    language: 'Langue',
    checkUpdates: 'Vérifier les mises à jour',
    installedVersion: 'Version installée : {version}',
    upToDateTitle: '✅ À jour',
    upToDateMessage: 'Undercover {version} est la dernière version.',
    updateAvailableTitle: '⬆️ Mise à jour disponible',
    updateAvailableMessage:
      'Undercover {latest} est disponible (installée : {version}).\n\n« Installer Undercover » va la télécharger ; vos joueurs, scores et listes sont conservés.',
    listsTitle: '📚 Listes',
    listsSub: 'Choisissez la liste de mots active',
    updateLists: 'Mettre à jour les listes officielles',
    updateListsSub: 'Télécharge les listes depuis le dépôt',
    downloadFailed: '❌ Échec du téléchargement',
    repositoryUnreachable: 'Impossible de joindre le dépôt. Vérifiez votre connexion internet.',
    listsUpToDate: '✅ Listes à jour',
    downloadedLists: 'Téléchargées : {lists}',
    failedLists: 'Échecs : {lists}',
    includedInScript: 'Incluse dans le script • {status}',
    invalidFile: '⚠️ Fichier invalide',
    // Partie en cours
    gameOverTitle: '🏁 Partie terminée',
    rolesRevealed: 'Les rôles sont révélés',
    showSummary: 'Afficher le résumé de fin de partie',
    andReturnToMenu: 'Et retourner au menu',
    playersHeader: 'Joueurs :',
    roleAndWord: '{role} {emoji} - Mot : {word}',
    roundTitle: '🎙️ Manche {round}',
    aliveCount: 'Vivants : {count} joueur(s)',
    inGameSettings: 'Réglages en jeu',
    inGameSettingsSub: 'Modifier les options',
    quitGame: 'Quitter la partie',
    quitGameTitle: 'Quitter la partie ?',
    progressLost: 'La progression sera perdue.',
    aliveHeader: 'Vivants (cliquez pour éliminer) :',
    alive: 'Vivant',
    eliminateTitle: 'Éliminer {name} ?',
    eliminate: 'Éliminer',
    eliminatedHeader: 'Éliminés :',
    isEliminated: 'est éliminé(e) ({role} {emoji})',
    // Début de partie
    listNotFoundTitle: '⚠️ Liste introuvable',
    listNotFoundMessage:
      'La liste « {name} » est absente ou invalide : la liste embarquée sera utilisée.\n\nAstuce : Configuration avancée > Changer de liste > Mettre à jour les listes officielles.',
    allWordsUsedTitle: '📭 Tous les mots ont été utilisés',
    allWordsUsedMessage:
      'Les {count} groupes de mots de « {list} » ont tous été joués au cours des parties précédentes.\n\nRéinitialisez la liste blanche pour les remettre en jeu, ou choisissez une autre liste.',
    resetWhitelist: 'Réinitialiser la liste blanche',
    debugTitle: "🐛 DEBUG (Pas d'envoi)",
    startingTitle: '📤 Démarrage',
    viaSms: '📱 Via SMS',
    onThisScreen: '📋 Sur cet écran',
    // Éliminations
    mrWhiteEliminatedTitle: '👻 Mister White est éliminé !',
    mrWhiteGuessQuestion: 'A-t-il deviné le mot des Civils ?',
    mrWhiteGuessYes: 'Oui (Victoire Mister White)',
    mrWhiteGuessNo: 'Non (Il meurt)',
    eliminationTitle: '💀 Élimination',
    eliminationMessage: "{name} est éliminé(e) !\nC'était un(e) {role} {emoji}",
    victimSmsTitle: '📤 SMS Victime : {name}',
    openMessages: 'Ouvrir Messages',
    groupSmsTitle: '📤 SMS de groupe (Survivants)',
    sendToSurvivors: 'Envoyer aux survivants',
    // Fin de partie
    resultCivilians: 'Victoire des Civils',
    resultUndercovers: 'Victoire des Infiltrés / Mister White',
    resultMrWhite: 'Victoire de Mister White (mot deviné)',
    gameOverAlertTitle: '🎉 FIN DE PARTIE',
    summaryCivilians: 'Les Civils ont gagné ! Tous les imposteurs sont éliminés.\n(+2 pts par Civil)',
    summaryUndercovers:
      "Les Infiltrés et Mister White ont survécu ! Il ne reste qu'un Civil.\n(+10 pts Infiltré / +6 pts Mister White)",
    summaryMrWhite: 'Mister White a trouvé le mot et vole la victoire !\n(+6 pts pour lui)',
    summaryWords: '🔑 Mots secrets :\nCivil : {civil}\nInfiltré : {undercover}',
    // SMS et mots affichés à l'écran
    smsPlayer: '👤 Joueur : {nickname}',
    smsMrWhite: "Mister White\nVous n'avez pas de mot.\n\nBluffez, restez discret(e) et trouvez le mot secret !",
    smsRole: '{emoji} Rôle : {role}',
    smsWord: '🔑 Votre mot : « {word} »\n\nNe le révélez à personne !',
    smsYouAreEliminated: '💀 Tu as été éliminé(e) !\nTon rôle était : {role} {emoji}',
    smsPlayerEliminated: "💀 {name} a été éliminé(e) !\nC'était un(e) {role} {emoji}\nLa partie continue.",
    initialSmsTitle: '📤 SMS initial {index}/{total}',
    recipient: 'Destinataire : {name}',
    playerTurnTitle: '📱 Joueur {index}/{total}',
    handPhoneTo: "Passez le téléphone à :\n\n{name}\n\nLes autres joueurs ne doivent pas regarder l'écran.",
    showMyWord: 'Je suis {name}, voir mon mot',
    readHide: "J'ai lu ✓ (masquer)",
    distributionDoneTitle: '✅ Distribution terminée',
    giveBackPhone: 'Rendez le téléphone au maître du jeu.\n\n{name} commence la manche 1.',
    startTheGame: 'Commencer la partie',
    // Journal de partie
    methodScreen: 'Sur cet écran',
    methodDebug: 'Mode Debug (aucun envoi)',
    logTitle: 'UNDERCOVER — Journal de partie',
    logDate: 'Date : {date}',
    logVersion: 'Version : {version}',
    logWordList: 'Liste de mots : {list} ({left}/{total} groupes restants après ce tirage)',
    logDrawnGroup: 'Groupe tiré : {words}',
    logCivilianWord: 'Mot des Civils : {word}',
    logUndercoverWord: 'Mot des Infiltrés : {word}',
    logDistribution: 'Distribution : {method}',
    logPlayers: 'Joueurs ({count}) :',
    logTimeline: 'Déroulement :',
    logRoundOrder: 'Manche {round} — ordre de parole : {order}',
    logDistributionDone: 'Distribution des mots terminée',
    logEliminated: 'Manche {round} : {player} est éliminé(e) — {role}',
    logMrWhiteGuessed: 'Mister White a deviné le mot des Civils',
    logMrWhiteMissed: "Mister White n'a pas deviné le mot des Civils",
    logAbandoned: 'Partie abandonnée pendant la manche {round}',
    logGameOver: 'Fin de partie après {round} manche(s)',
    logResult: 'RÉSULTAT : {result}',
    logSurvivors: 'Survivants : {players}',
    logPoints: 'Points : {points}',
    logSmsStopped: 'Envoi des SMS interrompu',
    logSmsSkipped: 'SMS non envoyé à {player}',
    logAppClosed: 'Application fermée pendant la manche {round}',
  },
};

// Text of `key` in the current language (English if missing), with its {placeholders} filled from `params`.
function t(key, params = {}) {
  const text = (STRINGS[lang] && STRINGS[lang][key]) ?? STRINGS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
}

// Interface language ('en' or 'fr'), read from config.json by loadConfig().
let lang = 'en';

let sessionConfig = {
  showRoleInMessage: false,
  showNicknameInMessage: false,
  activeListName: 'default_en',
};

let appState = {
  view: 'main',
  prevView: 'main',
  players: [],
  contacts: null,
  contactQuery: '',
  selectedPlayerPhone: null,
  game: {
    selected: new Set(),
    nbUndercover: -1,
    nbMW: 0,
    pair: null,
    assignments: [],
    alive: [],
    turnOrder: [],
    round: 1,
    method: 'screen',
    status: 'playing',
    winnerType: null,
    mrWhiteAssign: null,
  },
};

// ─────────────────────────────────────────────
//  FILE MANAGEMENT & DATA
// ─────────────────────────────────────────────

function getFM() {
  try {
    return FileManager.iCloud();
  } catch (e) {
    return FileManager.local();
  }
}
function rootPath() {
  return getFM().joinPath(getFM().documentsDirectory(), FOLDER_NAME);
}
function listsPath() {
  return getFM().joinPath(rootPath(), LISTS_FOLDER);
}
function logsPath() {
  return getFM().joinPath(rootPath(), LOGS_FOLDER);
}
function listFilePath(listName) {
  return getFM().joinPath(listsPath(), listName + '.json');
}
function playersPath() {
  return getFM().joinPath(rootPath(), FILE_PLAYERS);
}
function configPath() {
  return getFM().joinPath(rootPath(), FILE_CONFIG);
}
function usedWordsPath(listName) {
  return getFM().joinPath(listsPath(), listName + '__used_words.json');
}

function ensureStorage() {
  const fm = getFM();
  if (!fm.fileExists(rootPath())) fm.createDirectory(rootPath(), true);
  if (!fm.fileExists(listsPath())) fm.createDirectory(listsPath(), true);
  if (!fm.fileExists(logsPath())) fm.createDirectory(logsPath(), true);
  if (!fm.fileExists(playersPath())) writeJSON(playersPath(), []);
}

// iCloud files may be evicted from the device: download them before any synchronous read.
async function prefetchStorage() {
  const fm = getFM();
  for (const dir of [rootPath(), listsPath(), logsPath()]) {
    let files = [];
    try {
      files = fm.listContents(dir);
    } catch (e) {}
    for (const f of files) {
      const path = fm.joinPath(dir, f);
      try {
        if (fm.isFileStoredIniCloud(path) && !fm.isFileDownloaded(path)) await fm.downloadFileFromiCloud(path);
      } catch (e) {}
    }
  }
}

function writeJSON(path, data) {
  getFM().writeString(path, JSON.stringify(data, null, 2));
}
function readJSON(path, fallback) {
  try {
    return JSON.parse(getFM().readString(path));
  } catch (e) {
    return fallback;
  }
}

function saveConfig() {
  writeJSON(configPath(), { language: lang, DEBUG_MODE, sessionConfig });
}

// Language of the iPhone: French if it is set to French, English otherwise.
function deviceLanguage() {
  try {
    return String(Device.language()).toLowerCase().startsWith('fr') ? 'fr' : 'en';
  } catch (e) {
    return 'en';
  }
}

// First launch of 2.0.0: the French and English scripts of 1.x shared config.json, and the active list
// (default_fr, culture_pop_fr, default_en...) tells which one was used. Otherwise, the iPhone's language.
function detectLanguage(data) {
  const activeList = (data.sessionConfig && data.sessionConfig.activeListName) || '';
  const match = /_(en|fr)$/.exec(activeList);
  return match ? match[1] : deviceLanguage();
}

function loadConfig() {
  const data = readJSON(configPath(), {});
  if (data.DEBUG_MODE !== undefined) DEBUG_MODE = data.DEBUG_MODE;
  if (data.sessionConfig) sessionConfig = { ...sessionConfig, ...data.sessionConfig };
  // 1.x: showPseudoInMessage, now showNicknameInMessage.
  let migrated = false;
  if ('showPseudoInMessage' in sessionConfig) {
    if (!('showNicknameInMessage' in data.sessionConfig))
      sessionConfig.showNicknameInMessage = sessionConfig.showPseudoInMessage;
    delete sessionConfig.showPseudoInMessage;
    migrated = true;
  }
  lang = LANGUAGES.includes(data.language) ? data.language : detectLanguage(data);
  if (!data.sessionConfig) sessionConfig.activeListName = `default_${lang}`;
  if (data.language !== lang || migrated) saveConfig();
}

// Switches the interface language. The default list follows the language; a list chosen by hand is kept.
async function setLanguage(language) {
  if (!LANGUAGES.includes(language) || language === lang) return;
  if (sessionConfig.activeListName === `default_${lang}`) sessionConfig.activeListName = `default_${language}`;
  lang = language;
  saveConfig();
  if (sessionConfig.activeListName && !getFM().fileExists(listFilePath(sessionConfig.activeListName))) {
    await syncRemoteLists();
  }
}

// Players of 1.x used French keys: `pseudo` (now `nickname`) and the `infiltre` role (now `undercover`).
function loadPlayers() {
  const data = readJSON(playersPath(), []);
  return Array.isArray(data)
    ? data.map((p) => {
        let r = p.roles || {};
        let nRole = (d) => {
          if (typeof d === 'number') return { played: d, won: 0, lost: 0 };
          if (typeof d === 'object' && d !== null) return { played: d.played || 0, won: d.won || 0, lost: d.lost || 0 };
          return { played: 0, won: 0, lost: 0 };
        };
        const { pseudo, ...player } = p;
        return {
          ...player,
          nickname: p.nickname ?? pseudo,
          score: p.score || 0,
          roles: { civil: nRole(r.civil), undercover: nRole(r.undercover ?? r.infiltre), mrwhite: nRole(r.mrwhite) },
        };
      })
    : [];
}

// Converts the data of 1.x once, without losing anything: French keys of players.json (see loadPlayers) and
// played groups of the built-in lists, which were stored as __embarquee (French) and __embedded (English).
function migrateLegacyData() {
  const raw = readJSON(playersPath(), []);
  if (Array.isArray(raw) && raw.some((p) => p && ('pseudo' in p || (p.roles && 'infiltre' in p.roles)))) savePlayers();

  const fm = getFM();
  for (const [oldKey, newKey] of [
    ['__embarquee', '__embedded_fr'],
    ['__embedded', '__embedded_en'],
  ]) {
    if (!fm.fileExists(usedWordsPath(oldKey))) continue;
    const merged = loadUsedWords(newKey);
    const ids = new Set(merged.map((u) => u.id));
    loadUsedWords(oldKey).forEach((u) => {
      if (!ids.has(u.id)) merged.push(u);
    });
    writeJSON(usedWordsPath(newKey), merged);
    fm.remove(usedWordsPath(oldKey));
  }
}

function savePlayers() {
  writeJSON(playersPath(), appState.players);
}

function addScore(phone, points) {
  let player = appState.players.find((p) => p.phone === phone);
  if (player) {
    player.score = (player.score || 0) + points;
    savePlayers();
  }
}

// ─────────────────────────────────────────────
//  WORD LISTS
// ─────────────────────────────────────────────

function getAvailableLists() {
  const fm = getFM(),
    lp = listsPath(),
    names = [];
  try {
    fm.listContents(lp).forEach((f) => {
      if (f.endsWith('.json') && !f.includes('__used_words')) names.push(f.replace('.json', ''));
    });
  } catch (e) {}
  return names.sort();
}

// Key of the built-in list of the current language, used to remember its played groups.
function embeddedKey() {
  return `__embedded_${lang}`;
}

// Normalizes a raw list into groups { id, words, fixed }.
// Accepted formats: [["Word A", "Word B", ...], ...] or [{ "civil": "...", "undercover": "..." }, ...]
function parseWordList(data) {
  if (!Array.isArray(data)) return [];
  const groups = [],
    seen = new Set();
  const add = (group) => {
    if (!seen.has(group.id)) {
      seen.add(group.id);
      groups.push(group);
    }
  };
  data.forEach((item) => {
    if (Array.isArray(item)) {
      const words = [
        ...new Set(
          item
            .filter((w) => typeof w === 'string')
            .map((w) => w.trim())
            .filter((w) => w),
        ),
      ];
      if (words.length >= 2) add({ id: [...words].sort().join('-'), words, fixed: false });
    } else if (item && typeof item.civil === 'string' && typeof item.undercover === 'string') {
      const civil = item.civil.trim(),
        undercover = item.undercover.trim();
      if (civil && undercover && civil !== undercover)
        add({ id: civil + '|' + undercover, words: [civil, undercover], fixed: true });
    }
  });
  return groups;
}

// Word pool of a list. If the list is missing or invalid, fall back to the embedded list.
function loadWordPool(listName) {
  if (listName) {
    const groups = parseWordList(readJSON(listFilePath(listName), null));
    if (groups.length > 0) return { key: listName, label: listName, groups, missing: false };
  }
  return {
    key: embeddedKey(),
    label: t('builtInListLabel'),
    groups: parseWordList(EMBEDDED_WORDS[lang]),
    missing: !!listName,
  };
}

function loadUsedWords(key) {
  const data = readJSON(usedWordsPath(key), []);
  return Array.isArray(data) ? data : [];
}

function resetUsedWords(key) {
  writeJSON(usedWordsPath(key), []);
}

// Whitelist: groups of the list that have not been played in any game yet.
function remainingGroups(pool) {
  const usedSet = new Set(loadUsedWords(pool.key).map((u) => u.id || u.civil + '|' + u.undercover));
  return pool.groups.filter((g) => !usedSet.has(g.id));
}

// Draws a group from the whitelist and removes it for the next games.
// Returns null when every group has already been played.
function pickPair(pool) {
  const remaining = remainingGroups(pool);
  if (remaining.length === 0) return null;

  const group = remaining[Math.floor(Math.random() * remaining.length)];
  const [civil, undercover] = group.fixed ? group.words : shuffle(group.words);

  const used = loadUsedWords(pool.key);
  used.push({ id: group.id, civil, undercover, date: new Date().toISOString() });
  writeJSON(usedWordsPath(pool.key), used);
  return {
    civil,
    undercover,
    words: group.words,
    listLabel: pool.label,
    remaining: remaining.length - 1,
    total: pool.groups.length,
  };
}

// Downloads the official lists referenced in lists/index.json on the repository.
// Returns { downloaded, failed } or null if the repository cannot be reached.
async function syncRemoteLists() {
  const fetchText = async (url) => {
    const req = new Request(url);
    req.timeoutInterval = 10;
    const text = await req.loadString();
    if (req.response.statusCode !== 200) throw new Error('HTTP ' + req.response.statusCode);
    return text;
  };

  let names;
  try {
    const index = JSON.parse(await fetchText(`${REPO_RAW_URL}/${LISTS_FOLDER}/index.json`));
    names = (index[lang] || []).filter((n) => /^[\w-]+$/.test(n));
  } catch (e) {
    return null;
  }

  const result = { downloaded: [], failed: [] };
  for (const name of names) {
    try {
      const text = await fetchText(`${REPO_RAW_URL}/${LISTS_FOLDER}/${name}.json`);
      if (parseWordList(JSON.parse(text)).length === 0) throw new Error('Empty list');
      getFM().writeString(listFilePath(name), text);
      result.downloaded.push(name);
    } catch (e) {
      result.failed.push(name);
    }
  }
  return result;
}

function listStatus(pool) {
  return t('groupsLeft', { left: remainingGroups(pool).length, total: pool.groups.length });
}

// ─────────────────────────────────────────────
//  GAME LOGS
// ─────────────────────────────────────────────

// Each game produces a readable text file in Undercover/logs/,
// reachable from the Files app (see logsLocation()).

function pad2(n) {
  return String(n).padStart(2, '0');
}
function formatDate(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}
function storageLabel() {
  try {
    FileManager.iCloud();
    return 'iCloud Drive';
  } catch (e) {
    return t('onMyIphone');
  }
}
function logsLocation() {
  return `${t('filesApp')} > ${storageLabel()} > Scriptable > ${FOLDER_NAME} > ${LOGS_FOLDER}`;
}
function playerLabel(p) {
  return p.nickname ? `${p.name} (${p.nickname})` : p.name;
}
function turnOrderLabel() {
  return appState.game.turnOrder
    .map((phone) => playerLabel(appState.game.assignments.find((a) => a.player.phone === phone).player))
    .join(', ');
}

function writeGameLog() {
  const log = appState.game.log;
  if (log)
    try {
      getFM().writeString(log.path, log.lines.join('\n') + '\n');
    } catch (e) {}
}

function logEvent(text) {
  const log = appState.game.log;
  if (!log) return;
  log.lines.push(`[${formatDate(new Date()).slice(11)}] ${text}`);
  writeGameLog();
}

function startGameLog() {
  const g = appState.game,
    pair = g.pair,
    now = new Date();
  const methods = { sms: 'SMS', screen: t('methodScreen'), debug: t('methodDebug') };
  const lines = [
    t('logTitle'),
    t('logDate', { date: formatDate(now) }),
    t('logVersion', { version: APP_VERSION }),
    t('logWordList', { list: pair.listLabel, left: pair.remaining, total: pair.total }),
    t('logDrawnGroup', { words: pair.words.join(', ') }),
    t('logCivilianWord', { word: pair.civil }),
    t('logUndercoverWord', { word: pair.undercover }),
    t('logDistribution', { method: methods[g.method] }),
    '',
    t('logPlayers', { count: g.assignments.length }),
    ...g.assignments.map((a) => `  - ${playerLabel(a.player)} → ${roleName(a.role)} [${a.word || t('noWord')}]`),
    '',
    t('logTimeline'),
  ];
  const stamp = formatDate(now).replace(' ', '_').replace(/:/g, '-');
  g.log = { path: getFM().joinPath(logsPath(), `game_${stamp}.txt`), lines };
  logEvent(t('logRoundOrder', { round: 1, order: turnOrderLabel() }));
}

function endGameLog(text, summary = []) {
  const log = appState.game.log;
  if (!log) return;
  logEvent(text);
  log.lines.push(...summary);
  writeGameLog();
  appState.game.log = null;
}

function getGameLogs() {
  const fm = getFM();
  try {
    return fm
      .listContents(logsPath())
      .filter((f) => f.endsWith('.txt'))
      .sort()
      .reverse();
  } catch (e) {
    return [];
  }
}

// ─────────────────────────────────────────────
//  UPDATES (manifest.json, read by "Installer Undercover")
// ─────────────────────────────────────────────

// Compares two X.Y.Z versions: > 0 when a is newer than b.
function compareVersions(a, b) {
  const pa = String(a).split('.').map(Number),
    pb = String(b).split('.').map(Number);
  for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
  return 0;
}

// Reads the published version. Returns 'install' when the player chose to run the installer.
async function checkForUpdate() {
  let latest = null;
  try {
    const req = new Request(`${REPO_RAW_URL}/manifest.json`);
    req.timeoutInterval = 10;
    const manifest = JSON.parse(await req.loadString());
    if (req.response.statusCode === 200 && /^\d+\.\d+\.\d+$/.test(manifest.version)) latest = manifest.version;
  } catch (e) {}

  const a = new Alert();
  if (!latest) {
    a.title = t('downloadFailed');
    a.message = t('repositoryUnreachable');
    a.addAction('OK');
    await a.presentAlert();
    return 'none';
  }
  if (compareVersions(latest, APP_VERSION) <= 0) {
    a.title = t('upToDateTitle');
    a.message = t('upToDateMessage', { version: APP_VERSION });
    a.addAction('OK');
    await a.presentAlert();
    return 'none';
  }
  a.title = t('updateAvailableTitle');
  a.message = t('updateAvailableMessage', { latest, version: APP_VERSION });
  a.addAction(t('install'));
  a.addCancelAction(t('later'));
  if ((await a.presentAlert()) !== 0) return 'none';

  // The installer may be missing (first installed with a 1.x installer under another name): fetch it first.
  const fm = getFM();
  const installerPath = fm.joinPath(fm.documentsDirectory(), INSTALLER_NAME + '.js');
  if (!fm.fileExists(installerPath)) {
    try {
      const req = new Request(`${REPO_RAW_URL}/${encodeURI(INSTALLER_NAME)}.js`);
      const code = await req.loadString();
      if (req.response.statusCode !== 200) throw new Error('HTTP ' + req.response.statusCode);
      fm.writeString(installerPath, code);
    } catch (e) {
      const err = new Alert();
      err.title = t('downloadFailed');
      err.message = t('repositoryUnreachable');
      err.addAction('OK');
      await err.presentAlert();
      return 'none';
    }
  }
  return 'install';
}

// ─────────────────────────────────────────────
//  UTILITIES
// ─────────────────────────────────────────────

function normalizePhone(phone) {
  let p = String(phone).replace(/[\s\-.()]/g, '');
  if (p.startsWith('0') && p.length === 10) p = '+33' + p.slice(1);
  return p;
}
function isValidPhone(p) {
  return /^\+\d{8,15}$/.test(p);
}
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function pause(ms) {
  return new Promise((r) => Timer.schedule(ms, false, r));
}

async function loadAllContactsWithPhone() {
  const allContainers = await ContactsContainer.all();
  let allContacts = [];
  for (const container of allContainers) {
    try {
      allContacts = allContacts.concat(await Contact.all([container]));
    } catch (e) {}
  }
  const seen = new Set();
  const contacts = allContacts.filter((c) => {
    if (seen.has(c.identifier)) return false;
    seen.add(c.identifier);
    return true;
  });
  contacts.sort((a, b) =>
    ((a.givenName || '') + ' ' + (a.familyName || '')).localeCompare((b.givenName || '') + ' ' + (b.familyName || '')),
  );
  return contacts.filter((c) => c.phoneNumbers && c.phoneNumbers.length > 0);
}

// ─────────────────────────────────────────────
//  SPA UI ENGINE
// ─────────────────────────────────────────────

async function startApp() {
  return new Promise((resolve) => {
    let table = new UITable();
    table.showSeparators = true;

    function render() {
      table.removeAllRows();

      const addHeader = (title, subtitle) => {
        let row = new UITableRow();
        row.isHeader = true;
        row.height = 80;
        let cell = row.addText(title, subtitle || '');
        cell.titleFont = Font.boldSystemFont(30);
        if (subtitle) cell.subtitleFont = Font.systemFont(14);
        table.addRow(row);
      };

      const addRow = (icon, title, subtitle, color, onClick, dismiss = false, rightText = null) => {
        let row = new UITableRow();
        row.height = 55;
        row.dismissOnSelect = dismiss;
        let cell = row.addText(icon + ' ' + title, subtitle || '');
        cell.titleFont = Font.systemFont(18);
        if (subtitle) cell.subtitleFont = Font.systemFont(13);
        if (color) {
          cell.titleColor = color;
          cell.subtitleColor = color;
        }
        if (rightText) {
          let rCell = row.addText(rightText);
          rCell.rightAligned();
          rCell.titleColor = Color.orange();
          rCell.titleFont = Font.boldSystemFont(18);
        }
        if (onClick) row.onSelect = onClick;
        table.addRow(row);
        return row;
      };

      // ─────────────────────────────────────────────
      // VIEW : MAIN MENU
      if (appState.view === 'main') {
        addHeader('🕵️ UNDERCOVER', `Scriptable Edition - v${APP_VERSION}`);
        addRow('🎮', t('startGame'), t('startGameSub'), Color.blue(), () => {
          appState.view = 'config';
          render();
        });
        addRow('👥', t('managePlayers'), t('registeredCount', { count: appState.players.length }), null, () => {
          appState.view = 'players';
          render();
        });
        addRow('🏆', t('leaderboardMenu'), t('leaderboardMenuSub'), Color.orange(), () => {
          appState.view = 'stats';
          render();
        });
        addRow('📖', t('rules'), t('rulesMenuSub'), null, () => {
          appState.view = 'rules';
          render();
        });
        addRow('📜', t('history'), t('gamesRecorded', { count: getGameLogs().length }), null, () => {
          appState.view = 'logs';
          render();
        });
        addRow('⚙️', t('advancedSettings'), t('advancedSettingsSub'), null, () => {
          appState.prevView = 'main';
          appState.view = 'advanced';
          render();
        });

        addRow(
          '🐛',
          t('debugMode'),
          DEBUG_MODE ? t('onTest') : t('off'),
          DEBUG_MODE ? Color.orange() : Color.gray(),
          () => {
            DEBUG_MODE = !DEBUG_MODE;
            saveConfig();
            render();
          },
        );
        addRow('❌', t('quit'), '', Color.red(), () => resolve('quit'), true);
      }

      // ─────────────────────────────────────────────
      // VIEW : GAME RULES
      else if (appState.view === 'rules') {
        addHeader(t('rules'), t('rulesSub'));
        addRow('◀', t('back'), '', Color.blue(), () => {
          appState.view = 'main';
          render();
        });

        const addSection = (title, text) => {
          let rTitle = new UITableRow();
          rTitle.isHeader = true;
          let tCell = rTitle.addText(title);
          tCell.titleFont = Font.boldSystemFont(18);
          table.addRow(rTitle);

          const wrapText = (str, maxChars) => {
            const words = str.split(' ');
            let lines = [];
            let currentLine = '';
            words.forEach((word) => {
              if ((currentLine + word).length > maxChars) {
                if (currentLine.length > 0) lines.push(currentLine.trim());
                currentLine = word + ' ';
              } else {
                currentLine += word + ' ';
              }
            });
            if (currentLine.trim().length > 0) lines.push(currentLine.trim());
            return lines;
          };

          let allLines = [];
          text.split('\n').forEach((p) => {
            allLines = allLines.concat(wrapText(p, 42));
          });

          let rText = new UITableRow();
          let cText = rText.addText(allLines.join('\n'));
          cText.titleFont = Font.systemFont(15);
          cText.titleColor = Color.dynamic(Color.darkGray(), Color.lightGray());
          rText.height = Math.max(44, allLines.length * 20 + 10);
          table.addRow(rText);
        };

        addSection(t('rulesObjective'), t('rulesObjectiveText'));
        addSection(t('rulesTurn'), t('rulesTurnText'));
        addSection(t('rulesRoles'), t('rulesRolesText'));
        addSection(t('rulesVictory'), t('rulesVictoryText'));
      }

      // ─────────────────────────────────────────────
      // VIEW : GAME HISTORY
      else if (appState.view === 'logs') {
        let logs = getGameLogs();
        addHeader(t('historyTitle'), t('gamesRecorded', { count: logs.length }));
        addRow('◀', t('back'), '', Color.blue(), () => {
          appState.view = 'main';
          render();
        });
        addRow('📂', t('logsLocation'), logsLocation(), Color.gray());

        logs.slice(0, 50).forEach((f) => {
          let content = '';
          try {
            content = getFM().readString(getFM().joinPath(logsPath(), f));
          } catch (e) {}
          // Logs of 1.x: partie_… and « RÉSULTAT : » for the French script.
          let result = (content.match(/^(?:RESULT|RÉSULTAT) ?: (.*)$/m) || [])[1] || t('gameNotFinished');
          let date = f
            .replace(/^(game|partie)_/, '')
            .replace('.txt', '')
            .replace('_', t('dateAt'))
            .replace(/-(\d\d)-(\d\d)$/, ':$1:$2');
          addRow('🗒️', date, result, null, async () => {
            await QuickLook.present(content, true);
          });
        });

        if (logs.length > 0) {
          addRow('🗑️', t('clearHistory'), t('clearHistorySub'), Color.red(), async () => {
            let a = new Alert();
            a.title = t('clearHistoryTitle');
            a.message = t('clearHistoryMessage', { count: logs.length });
            a.addDestructiveAction(t('clear'));
            a.addCancelAction(t('cancel'));
            if ((await a.presentAlert()) === 0) {
              logs.forEach((f) => getFM().remove(getFM().joinPath(logsPath(), f)));
              render();
            }
          });
        }
      }

      // ─────────────────────────────────────────────
      // VIEW : LEADERBOARD
      else if (appState.view === 'stats') {
        addHeader(t('leaderboardTitle'), t('leaderboardSub'));
        addRow('◀', t('back'), '', Color.blue(), () => {
          appState.view = 'main';
          render();
        });

        let sorted = [...appState.players].sort((a, b) => (b.score || 0) - (a.score || 0));
        if (sorted.length === 0) addRow('ℹ️', t('noPlayers'), t('noPlayersSub'), Color.gray());

        sorted.forEach((p, idx) => {
          let med = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '🔹';
          let pRoles = p.roles || {
            civil: { played: 0, won: 0, lost: 0 },
            undercover: { played: 0, won: 0, lost: 0 },
            mrwhite: { played: 0, won: 0, lost: 0 },
          };
          let rolesStr = ` 🤠 ${pRoles.civil.played} | 🕵️ ${pRoles.undercover.played} | 👻 ${pRoles.mrwhite.played}`;
          let sub = (p.nickname ? t('nicknameLabel', { nickname: p.nickname }) : p.phone) + rolesStr;

          addRow(
            med,
            p.name,
            sub,
            null,
            () => {
              appState.selectedPlayerPhone = p.phone;
              appState.view = 'player_stats';
              render();
            },
            false,
            (p.score || 0) + ' pts',
          );
        });
      }

      // ─────────────────────────────────────────────
      // VIEW : PLAYER STATS
      else if (appState.view === 'player_stats') {
        let p = appState.players.find((x) => x.phone === appState.selectedPlayerPhone);
        if (!p) {
          appState.view = 'stats';
          render();
          return;
        }

        let pRoles = p.roles || {
          civil: { played: 0, won: 0, lost: 0 },
          undercover: { played: 0, won: 0, lost: 0 },
          mrwhite: { played: 0, won: 0, lost: 0 },
        };

        addHeader(t('manageName', { name: p.name }), t('globalScore', { score: p.score || 0 }));
        addRow('◀', t('backToLeaderboard'), '', Color.blue(), () => {
          appState.view = 'stats';
          render();
        });

        addRow('✏️', t('editScore'), '', null, async () => {
          let aScore = new Alert();
          aScore.title = t('newScore');
          aScore.addTextField(t('example', { value: 10 }), String(p.score || 0));
          aScore.addAction(t('save'));
          aScore.addCancelAction(t('cancel'));
          if ((await aScore.presentAlert()) === 0) {
            let val = parseInt(aScore.textFieldValue(0));
            if (!isNaN(val)) {
              p.score = val;
              savePlayers();
              render();
            }
          }
        });

        let statsHeader = new UITableRow();
        statsHeader.isHeader = true;
        statsHeader.height = 40;
        let shCell = statsHeader.addText(t('roleStats'));
        shCell.titleFont = Font.boldSystemFont(20);
        table.addRow(statsHeader);

        const addRoleStatRow = (icon, roleLabel, roleKey) => {
          let rStats = pRoles[roleKey];
          let subtitle = t('roleStatsLine', { played: rStats.played, won: rStats.won, lost: rStats.lost });
          addRow(icon, roleLabel, subtitle, null, async () => {
            let aEdit = new Alert();
            aEdit.title = t('statsTitle', { role: roleLabel });
            aEdit.addTextField(t('played'), String(rStats.played));
            aEdit.addTextField(t('won'), String(rStats.won));
            aEdit.addTextField(t('lost'), String(rStats.lost));
            aEdit.addAction(t('save'));
            aEdit.addCancelAction(t('cancel'));
            if ((await aEdit.presentAlert()) === 0) {
              rStats.played = parseInt(aEdit.textFieldValue(0)) || 0;
              rStats.won = parseInt(aEdit.textFieldValue(1)) || 0;
              rStats.lost = parseInt(aEdit.textFieldValue(2)) || 0;
              savePlayers();
              render();
            }
          });
        };

        addRoleStatRow('🤠', t('civilians'), 'civil');
        addRoleStatRow('🕵️', t('undercovers'), 'undercover');
        addRoleStatRow('👻', t('mrWhite'), 'mrwhite');

        addRow('🗑️', t('resetAll'), t('resetAllSub'), Color.red(), async () => {
          let a = new Alert();
          a.title = t('resetName', { name: p.name });
          a.message = t('resetPlayerMessage');
          a.addDestructiveAction(t('reset'));
          a.addCancelAction(t('cancel'));
          if ((await a.presentAlert()) === 0) {
            p.score = 0;
            p.roles = {
              civil: { played: 0, won: 0, lost: 0 },
              undercover: { played: 0, won: 0, lost: 0 },
              mrwhite: { played: 0, won: 0, lost: 0 },
            };
            savePlayers();
            render();
          }
        });
      }

      // ─────────────────────────────────────────────
      // VIEW : MANAGE PLAYERS
      else if (appState.view === 'players') {
        addHeader(t('playersTitle'), t('playersReady', { count: appState.players.length }));
        addRow('◀', t('back'), '', Color.blue(), () => {
          appState.view = 'main';
          render();
        });
        addRow('📇', t('importContacts'), '', null, () => {
          appState.view = 'contacts';
          render();
        });
        addRow('✏️', t('addManually'), '', null, async () => {
          let a = new Alert();
          a.title = t('newPlayer');
          a.addTextField(t('name'), '');
          a.addTextField(t('phonePlaceholder'), '');
          a.addAction(t('add'));
          a.addCancelAction(t('cancel'));
          if ((await a.presentAlert()) === 0) {
            let n = a.textFieldValue(0).trim();
            let p = normalizePhone(a.textFieldValue(1).trim());
            if (n && isValidPhone(p)) {
              if (!appState.players.some((x) => x.phone === p)) {
                appState.players.push({
                  name: n,
                  phone: p,
                  score: 0,
                  roles: {
                    civil: { played: 0, won: 0, lost: 0 },
                    undercover: { played: 0, won: 0, lost: 0 },
                    mrwhite: { played: 0, won: 0, lost: 0 },
                  },
                });
                savePlayers();
                render();
              }
            }
          }
        });

        appState.players.forEach((p, idx) => {
          let sub = p.phone + (p.nickname ? `  •  ${t('nicknameLabel', { nickname: p.nickname })}` : '');
          addRow('👤', p.name, sub, null, async () => {
            let a = new Alert();
            a.title = t('manageName', { name: p.name });
            a.addAction(p.nickname ? t('editNickname') : t('addNickname'));
            a.addDestructiveAction(t('deletePlayer'));
            a.addCancelAction(t('cancel'));
            let res = await a.presentAlert();
            if (res === 0) {
              let pAlert = new Alert();
              pAlert.title = t('nickname');
              pAlert.addTextField(t('nickname'), p.nickname || '');
              pAlert.addAction(t('save'));
              pAlert.addCancelAction(t('cancel'));
              if ((await pAlert.presentAlert()) === 0) {
                let val = pAlert.textFieldValue(0).trim();
                appState.players[idx].nickname = val !== '' ? val : undefined;
                savePlayers();
                render();
              }
            } else if (res === 1) {
              appState.players.splice(idx, 1);
              savePlayers();
              render();
            }
          });
        });
      }

      // ─────────────────────────────────────────────
      // VIEW : IMPORT FROM CONTACTS
      else if (appState.view === 'contacts') {
        addHeader(
          t('contactsTitle'),
          appState.contactQuery ? t('filterLabel', { query: appState.contactQuery }) : t('searchToFilter'),
        );
        addRow('◀', t('backToPlayers'), '', Color.blue(), () => {
          appState.view = 'players';
          appState.contactQuery = '';
          render();
        });

        if (!appState.contacts) {
          addRow('⏳', t('loadingContacts'), t('pleaseWait'), Color.gray());
          loadAllContactsWithPhone().then((c) => {
            appState.contacts = c;
            render();
          });
          table.reload();
          return;
        }

        if (appState.contactQuery) {
          addRow('✖️', t('clearSearch'), '', Color.orange(), () => {
            appState.contactQuery = '';
            render();
          });
        } else {
          addRow('🔍', t('searchContact'), t('typeName'), Color.blue(), async () => {
            let a = new Alert();
            a.title = t('search');
            a.addTextField(t('namePlaceholder'), '');
            a.addAction(t('filter'));
            a.addCancelAction(t('cancel'));
            if ((await a.presentAlert()) === 0) {
              appState.contactQuery = a.textFieldValue(0).trim();
              render();
            }
          });
        }

        let q = appState.contactQuery.toLowerCase();
        let filtered = appState.contacts.filter((c) =>
          ((c.givenName || '') + ' ' + (c.familyName || '')).toLowerCase().includes(q),
        );

        filtered.forEach((c) => {
          let cName = ((c.givenName || '') + ' ' + (c.familyName || '')).trim() || t('noName');
          let phones = c.phoneNumbers.map((pn) => normalizePhone(pn.value));
          let existingIdx = appState.players.findIndex((p) => phones.includes(p.phone));

          if (existingIdx >= 0) {
            addRow('✅', cName, appState.players[existingIdx].phone, Color.green(), () => {
              appState.players.splice(existingIdx, 1);
              savePlayers();
              render();
            });
          } else {
            addRow('➕', cName, c.phoneNumbers[0].value, null, async () => {
              let chosenPhone = phones[0];
              if (phones.length > 1) {
                let a = new Alert();
                a.title = t('chooseNumber');
                c.phoneNumbers.forEach((pn) => a.addAction(`${pn.label || '?'} : ${pn.value}`));
                a.addCancelAction(t('cancel'));
                let res = await a.presentAlert();
                if (res === -1) return;
                chosenPhone = phones[res];
              }
              appState.players.push({
                name: cName,
                phone: chosenPhone,
                score: 0,
                roles: {
                  civil: { played: 0, won: 0, lost: 0 },
                  undercover: { played: 0, won: 0, lost: 0 },
                  mrwhite: { played: 0, won: 0, lost: 0 },
                },
              });
              savePlayers();
              render();
            });
          }
        });
      }

      // ─────────────────────────────────────────────
      // VIEW : GAME CONFIGURATION
      else if (appState.view === 'config') {
        let validPlayers = appState.players.filter((p) => appState.game.selected.has(p.phone));
        let n = validPlayers.length;
        let effUndercover = appState.game.nbUndercover === -1 ? Math.ceil(n * 0.25) : appState.game.nbUndercover;
        let effMW = appState.game.nbMW;
        let nbCivilians = n - effUndercover - effMW;
        let invalidReason =
          n < 3
            ? t('needThreePlayers')
            : effUndercover + effMW === 0
              ? t('needUndercoverOrMrWhite')
              : nbCivilians < 2
                ? t('needTwoCivilians')
                : null;
        let isValid = invalidReason === null;

        addHeader(
          t('newGame'),
          t('newGameSub', {
            count: n,
            civilians: Math.max(0, n - effUndercover - effMW),
            undercovers: effUndercover,
            mrWhites: effMW,
          }),
        );
        addRow('◀', t('backToMenu'), '', Color.orange(), () => {
          appState.view = 'main';
          render();
        });

        addRow('⚙️', t('gameSettings'), t('gameSettingsSub'), null, () => {
          appState.prevView = 'config';
          appState.view = 'advanced';
          render();
        });

        addRow(
          '🚀',
          t('startGameButton'),
          isValid ? t('clickToStart') : invalidReason,
          isValid ? Color.blue() : Color.gray(),
          () => {
            if (isValid) resolve('launch');
          },
          isValid,
        );

        addRow(
          '🕵️',
          `${t('undercovers')} : ${appState.game.nbUndercover === -1 ? effUndercover + ' (Auto)' : effUndercover}`,
          t('clickToEdit'),
          null,
          async () => {
            let a = new Alert();
            a.title = t('undercoverCount');
            a.addTextField(t('example', { value: 1 }), String(effUndercover));
            a.addAction(t('forceValue'));
            a.addAction(t('setAuto'));
            a.addCancelAction(t('cancel'));
            let r = await a.presentAlert();
            if (r === 0) appState.game.nbUndercover = Math.max(0, parseInt(a.textFieldValue(0)) || 0);
            else if (r === 1) appState.game.nbUndercover = -1;
            render();
          },
        );

        addRow('👻', `${t('mrWhite')} : ${effMW}`, t('clickToEdit'), null, async () => {
          let a = new Alert();
          a.title = t('mrWhiteCount');
          a.addTextField(t('example', { value: 0 }), String(effMW));
          a.addAction(t('confirm'));
          a.addCancelAction(t('cancel'));
          if ((await a.presentAlert()) === 0) appState.game.nbMW = Math.max(0, parseInt(a.textFieldValue(0)) || 0);
          render();
        });

        appState.players.forEach((p) => {
          let isSel = appState.game.selected.has(p.phone);
          let sub = p.nickname ? `${p.phone} (${p.nickname})` : p.phone;
          addRow(isSel ? '✅' : '⭕️', p.name, sub, isSel ? Color.green() : null, () => {
            isSel ? appState.game.selected.delete(p.phone) : appState.game.selected.add(p.phone);
            render();
          });
        });
      }

      // ─────────────────────────────────────────────
      // VIEW : ADVANCED SETTINGS
      else if (appState.view === 'advanced') {
        addHeader(t('advancedTitle'), t('advancedSub'));
        addRow('◀', t('back'), '', Color.blue(), () => {
          appState.view = appState.prevView;
          render();
        });

        let pool = loadWordPool(sessionConfig.activeListName);
        let poolName = pool.missing
          ? t('listNotFoundName', { name: sessionConfig.activeListName })
          : sessionConfig.activeListName || t('builtInShort');
        addRow('📚', t('changeList'), t('activeList', { name: poolName, status: listStatus(pool) }), null, async () => {
          appState.view = 'lists';
          render();
        });
        addRow('♻️', t('resetUsedWords'), t('resetUsedWordsSub'), null, async () => {
          let a = new Alert();
          a.title = t('resetWhitelistTitle');
          a.message = t('resetWhitelistMessage', { count: pool.groups.length, list: pool.label });
          a.addDestructiveAction(t('reset'));
          a.addCancelAction(t('cancel'));
          if ((await a.presentAlert()) === 0) {
            resetUsedWords(pool.key);
            render();
          }
        });
        addRow('🏷️', t('roleInSms'), sessionConfig.showRoleInMessage ? t('on') : t('off'), null, () => {
          sessionConfig.showRoleInMessage = !sessionConfig.showRoleInMessage;
          saveConfig();
          render();
        });
        addRow('👤', t('nicknameInSms'), sessionConfig.showNicknameInMessage ? t('on') : t('off'), null, () => {
          sessionConfig.showNicknameInMessage = !sessionConfig.showNicknameInMessage;
          saveConfig();
          render();
        });
        addRow('🌐', t('language'), t('languageName'), null, async () => {
          let a = new Alert();
          a.title = t('language');
          LANGUAGES.forEach((code) => a.addAction(STRINGS[code].languageName));
          a.addCancelAction(t('cancel'));
          let r = await a.presentAlert();
          if (r >= 0) await setLanguage(LANGUAGES[r]);
          render();
        });
        addRow('⬆️', t('checkUpdates'), t('installedVersion', { version: APP_VERSION }), null, async () => {
          if ((await checkForUpdate()) === 'install') resolve('update');
          else render();
        });
      }

      // ─────────────────────────────────────────────
      // VIEW : LIST SELECTION
      else if (appState.view === 'lists') {
        addHeader(t('listsTitle'), t('listsSub'));
        addRow('◀', t('back'), '', Color.blue(), () => {
          appState.view = 'advanced';
          render();
        });

        addRow('🔄', t('updateLists'), t('updateListsSub'), Color.blue(), async () => {
          let res = await syncRemoteLists();
          let a = new Alert();
          if (!res) {
            a.title = t('downloadFailed');
            a.message = t('repositoryUnreachable');
          } else {
            a.title = t('listsUpToDate');
            a.message =
              t('downloadedLists', { lists: res.downloaded.join(', ') || t('noneFemale') }) +
              (res.failed.length ? '\n' + t('failedLists', { lists: res.failed.join(', ') }) : '');
          }
          a.addAction('OK');
          await a.presentAlert();
          render();
        });

        addRow(
          '⭐',
          t('builtInList'),
          t('includedInScript', { status: listStatus(loadWordPool(null)) }),
          sessionConfig.activeListName === null ? Color.green() : null,
          () => {
            sessionConfig.activeListName = null;
            saveConfig();
            appState.view = 'advanced';
            render();
          },
        );

        getAvailableLists().forEach((list) => {
          let pool = loadWordPool(list);
          let sub = pool.missing ? t('invalidFile') : listStatus(pool);
          addRow('📄', list, sub, sessionConfig.activeListName === list ? Color.green() : null, () => {
            sessionConfig.activeListName = list;
            saveConfig();
            appState.view = 'advanced';
            render();
          });
        });
      }

      // ─────────────────────────────────────────────
      // VIEW : PLAYING (Rounds, Order, Eliminations)
      else if (appState.view === 'playing') {
        if (appState.game.status === 'ended') {
          addHeader(t('gameOverTitle'), t('rolesRevealed'));
          addRow('🏆', t('showSummary'), t('andReturnToMenu'), Color.orange(), async () => {
            await showEndGameSummary();
            appState.view = 'main';
            render();
          });

          let cell = new UITableRow();
          cell.isHeader = true;
          cell.addText(t('playersHeader')).titleFont = Font.boldSystemFont(18);
          table.addRow(cell);

          appState.game.assignments.forEach((assign) => {
            let name = assign.player.nickname || assign.player.name;
            let isAlive = appState.game.alive.includes(assign.player.phone);
            let roleColor =
              assign.role === 'undercover'
                ? Color.red()
                : assign.role === 'civil'
                  ? Color.blue()
                  : Color.dynamic(Color.darkGray(), Color.white());
            let icon = isAlive ? '🙂' : '💀';
            let row = new UITableRow();
            row.height = 55;
            let c = row.addText(
              `${icon} ${name}`,
              t('roleAndWord', {
                role: roleName(assign.role),
                emoji: assign.emoji,
                word: assign.word || t('noneWord'),
              }),
            );
            if (!isAlive) {
              c.titleColor = Color.gray();
              c.subtitleColor = Color.gray();
            } else {
              c.subtitleColor = roleColor;
            }
            table.addRow(row);
          });
        } else {
          let aliveCount = appState.game.alive.length;
          addHeader(t('roundTitle', { round: appState.game.round }), t('aliveCount', { count: aliveCount }));

          addRow('⚙️', t('inGameSettings'), t('inGameSettingsSub'), null, () => {
            appState.prevView = 'playing';
            appState.view = 'advanced';
            render();
          });

          addRow('🛑', t('quitGame'), t('returnToMenu'), Color.red(), async () => {
            let a = new Alert();
            a.title = t('quitGameTitle');
            a.message = t('progressLost');
            a.addAction(t('quit'));
            a.addCancelAction(t('cancel'));
            if ((await a.presentAlert()) === 0) {
              endGameLog(t('logAbandoned', { round: appState.game.round }));
              appState.view = 'main';
              render();
            }
          });

          let orderCell = new UITableRow();
          orderCell.isHeader = true;
          orderCell.addText(t('aliveHeader')).titleFont = Font.boldSystemFont(18);
          table.addRow(orderCell);

          let aliveSet = new Set(appState.game.alive);

          appState.game.turnOrder.forEach((phone, idx) => {
            let assign = appState.game.assignments.find((a) => a.player.phone === phone);
            let name = assign.player.nickname || assign.player.name;
            addRow(
              `${idx + 1}.`,
              name,
              t('alive'),
              null,
              async () => {
                let a = new Alert();
                a.title = t('eliminateTitle', { name });
                a.addAction(t('eliminate'));
                a.addCancelAction(t('cancel'));
                if ((await a.presentAlert()) === 0) {
                  await executeElimination(phone);
                  render();
                }
              },
              false,
            );
          });

          let deadPlayers = appState.game.assignments.filter((a) => !aliveSet.has(a.player.phone));
          if (deadPlayers.length > 0) {
            let deadCell = new UITableRow();
            deadCell.isHeader = true;
            deadCell.addText(t('eliminatedHeader')).titleFont = Font.boldSystemFont(18);
            table.addRow(deadCell);

            deadPlayers.forEach((assign) => {
              let name = assign.player.nickname || assign.player.name;
              let roleColor =
                assign.role === 'undercover'
                  ? Color.red()
                  : assign.role === 'civil'
                    ? Color.blue()
                    : Color.dynamic(Color.darkGray(), Color.white());
              let row = new UITableRow();
              row.height = 55;
              let cell = row.addText(
                '💀 ' + name,
                t('isEliminated', { role: roleName(assign.role), emoji: assign.emoji }),
              );
              cell.titleColor = Color.gray();
              cell.subtitleColor = roleColor;
              table.addRow(row);
            });
          }
        }
      }

      table.reload();
    }

    render();
    table.present(false).then(() => resolve('quit'));
  });
}

// ─────────────────────────────────────────────
//  GAME LOGIC: DISTRIBUTION & ELIMINATION
// ─────────────────────────────────────────────

async function launchGame() {
  let selectedPlayers = appState.players.filter((p) => appState.game.selected.has(p.phone));
  let effUndercover =
    appState.game.nbUndercover === -1 ? Math.ceil(selectedPlayers.length * 0.25) : appState.game.nbUndercover;
  let effMW = appState.game.nbMW;

  const pool = loadWordPool(sessionConfig.activeListName);
  if (pool.missing) {
    let w = new Alert();
    w.title = t('listNotFoundTitle');
    w.message = t('listNotFoundMessage', { name: sessionConfig.activeListName });
    w.addAction('OK');
    await w.presentAlert();
  }

  let pair = pickPair(pool);
  if (!pair) {
    let a = new Alert();
    a.title = t('allWordsUsedTitle');
    a.message = t('allWordsUsedMessage', { count: pool.groups.length, list: pool.label });
    a.addDestructiveAction(t('resetWhitelist'));
    a.addCancelAction(t('cancel'));
    if ((await a.presentAlert()) !== 0) return;
    resetUsedWords(pool.key);
    pair = pickPair(pool);
  }

  appState.game.pair = pair;
  appState.game.assignments = assignRoles(selectedPlayers, effUndercover, effMW, pair);
  appState.game.alive = selectedPlayers.map((p) => p.phone);
  appState.game.round = 1;
  appState.game.turnOrder = buildTurnOrder(appState.game.alive);
  appState.game.status = 'playing';
  appState.game.winnerType = null;
  appState.game.mrWhiteAssign = null;

  if (DEBUG_MODE) {
    appState.game.method = 'debug';
    startGameLog();
    let lines = appState.game.assignments.map(
      (a) => `${a.emoji} ${a.player.name} → ${roleName(a.role)} [${a.word || '—'}]`,
    );
    let a = new Alert();
    a.title = t('debugTitle');
    a.message = lines.join('\n');
    a.addAction('OK');
    await a.presentAlert();
    appState.view = 'playing';
    return;
  }

  let a = new Alert();
  a.title = t('startingTitle');
  a.addAction(t('viaSms'));
  a.addAction(t('onThisScreen'));
  let c = await a.presentAlert();
  appState.game.method = c === 0 ? 'sms' : 'screen';
  startGameLog();

  if (c === 0) await sendInitialSMS();
  else await showOnScreen();
  logEvent(t('logDistributionDone'));

  appState.view = 'playing';
}

// Role ids, also the keys of the per-role statistics in players.json.
const ROLE_NAME_KEYS = { civil: 'civilian', undercover: 'undercover', mrwhite: 'mrWhite' };
function roleName(role) {
  return t(ROLE_NAME_KEYS[role]);
}

// Roles are drawn uniformly, then the distribution order is shuffled independently of the roles.
function assignRoles(players, nbUndercover, nbMW, pair) {
  const assignments = shuffle(players).map((player, i) => {
    let role = i < nbMW ? 'mrwhite' : i < nbMW + nbUndercover ? 'undercover' : 'civil';
    let word = role === 'mrwhite' ? null : role === 'undercover' ? pair.undercover : pair.civil;
    let emoji = role === 'mrwhite' ? '👻' : role === 'undercover' ? '🕵️' : '🙂';
    return { player, role, word, emoji };
  });
  return shuffle(assignments);
}

// Random speaking order; Mr. White never speaks first (official rule).
function buildTurnOrder(phones) {
  const order = shuffle(phones);
  const isMW = (phone) => appState.game.assignments.find((a) => a.player.phone === phone).role === 'mrwhite';
  const k = order.findIndex((phone) => !isMW(phone));
  if (k > 0) [order[0], order[k]] = [order[k], order[0]];
  return order;
}

// ─────────────────────────────────────────────
// ELIMINATION MANAGEMENT
// ─────────────────────────────────────────────

async function executeElimination(killedPhone) {
  let killed = appState.game.assignments.find((x) => x.player.phone === killedPhone);
  if (!killed) return;

  appState.game.alive = appState.game.alive.filter((phone) => phone !== killed.player.phone);
  logEvent(
    t('logEliminated', { round: appState.game.round, player: playerLabel(killed.player), role: roleName(killed.role) }),
  );

  if (killed.role === 'mrwhite') {
    let mwAlert = new Alert();
    mwAlert.title = t('mrWhiteEliminatedTitle');
    mwAlert.message = t('mrWhiteGuessQuestion');
    mwAlert.addAction(t('mrWhiteGuessYes'));
    mwAlert.addAction(t('mrWhiteGuessNo'));
    let guessed = (await mwAlert.presentAlert()) === 0;
    logEvent(guessed ? t('logMrWhiteGuessed') : t('logMrWhiteMissed'));
    if (guessed) {
      computeEndGameStats('mrwhite', killed);
      return;
    }
  }

  let cCount = 0,
    iCount = 0,
    mwCount = 0;
  appState.game.alive.forEach((phone) => {
    let r = appState.game.assignments.find((x) => x.player.phone === phone).role;
    if (r === 'civil') cCount++;
    else if (r === 'undercover') iCount++;
    else if (r === 'mrwhite') mwCount++;
  });

  if (iCount === 0 && mwCount === 0) {
    computeEndGameStats('civilians');
    return;
  } else if (cCount <= 1 && (iCount > 0 || mwCount > 0)) {
    computeEndGameStats('undercovers');
    return;
  }

  appState.game.round++;
  appState.game.turnOrder = buildTurnOrder(appState.game.alive);
  logEvent(t('logRoundOrder', { round: appState.game.round, order: turnOrderLabel() }));

  if (!DEBUG_MODE) await notifyElimination(killed);
}

async function notifyElimination(killed) {
  let pName = killed.player.nickname || killed.player.name;

  if (appState.game.method === 'screen') {
    let a = new Alert();
    a.title = t('eliminationTitle');
    a.message = t('eliminationMessage', { name: pName, role: roleName(killed.role), emoji: killed.emoji });
    a.addAction('OK');
    await a.presentAlert();
  } else {
    let msgKilled = t('smsYouAreEliminated', { role: roleName(killed.role), emoji: killed.emoji });
    let alert1 = new Alert();
    alert1.title = t('victimSmsTitle', { name: pName });
    alert1.addAction(t('openMessages'));
    alert1.addCancelAction(t('skip'));
    if ((await alert1.presentAlert()) === 0) {
      Safari.openInApp(`sms:${killed.player.phone}&body=${encodeURIComponent(msgKilled)}`, false);
      await pause(1500);
    }

    let msgGroup = t('smsPlayerEliminated', { name: pName, role: roleName(killed.role), emoji: killed.emoji });
    let phones = appState.game.alive.join(',');
    let alert2 = new Alert();
    alert2.title = t('groupSmsTitle');
    alert2.addAction(t('sendToSurvivors'));
    alert2.addCancelAction(t('skip'));
    if ((await alert2.presentAlert()) === 0) {
      Safari.openInApp(`sms:${phones}&body=${encodeURIComponent(msgGroup)}`, false);
      await pause(1500);
    }
  }
}

function computeEndGameStats(winnerType, mrWhiteAssign = null) {
  appState.game.status = 'ended';
  appState.game.winnerType = winnerType;
  appState.game.mrWhiteAssign = mrWhiteAssign;

  const updateStats = (phone, roleKey, isWin) => {
    let pObj = appState.players.find((p) => p.phone === phone);
    if (pObj && pObj.roles) {
      if (!pObj.roles[roleKey]) pObj.roles[roleKey] = { played: 0, won: 0, lost: 0 };
      pObj.roles[roleKey].played++;
      if (isWin) pObj.roles[roleKey].won++;
      else pObj.roles[roleKey].lost++;
    }
  };

  appState.game.assignments.forEach((a) => {
    let isWin = false;
    if (winnerType === 'civilians' && a.role === 'civil') isWin = true;
    else if (winnerType === 'undercovers' && (a.role === 'undercover' || a.role === 'mrwhite')) isWin = true;
    else if (
      winnerType === 'mrwhite' &&
      a.role === 'mrwhite' &&
      a.player.phone === (mrWhiteAssign ? mrWhiteAssign.player.phone : null)
    )
      isWin = true;

    updateStats(a.player.phone, a.role, isWin);
  });

  if (winnerType === 'civilians') {
    appState.game.assignments.forEach((a) => {
      if (a.role === 'civil') {
        addScore(a.player.phone, 2);
      }
    });
  } else if (winnerType === 'undercovers') {
    appState.game.assignments.forEach((a) => {
      if (a.role === 'undercover') {
        addScore(a.player.phone, 10);
      }
      if (a.role === 'mrwhite') {
        addScore(a.player.phone, 6);
      }
    });
  } else if (winnerType === 'mrwhite') {
    addScore(mrWhiteAssign ? mrWhiteAssign.player.phone : null, 6);
  }

  savePlayers();

  const results = {
    civilians: t('resultCivilians'),
    undercovers: t('resultUndercovers'),
    mrwhite: t('resultMrWhite'),
  };
  const points = { civilians: { civil: 2 }, undercovers: { undercover: 10, mrwhite: 6 }, mrwhite: {} }[winnerType];
  const scored = appState.game.assignments
    .map((a) => ({ a, pts: winnerType === 'mrwhite' ? (a === mrWhiteAssign ? 6 : 0) : points[a.role] || 0 }))
    .filter((x) => x.pts > 0)
    .map((x) => `${playerLabel(x.a.player)} +${x.pts}`);
  const survivors = appState.game.assignments
    .filter((a) => appState.game.alive.includes(a.player.phone))
    .map((a) => playerLabel(a.player));
  endGameLog(t('logGameOver', { round: appState.game.round }), [
    '',
    t('logResult', { result: results[winnerType] }),
    t('logSurvivors', { players: survivors.join(', ') || t('noneMale') }),
    t('logPoints', { points: scored.join(', ') || t('noneMale') }),
  ]);
}

async function showEndGameSummary() {
  let title = t('gameOverAlertTitle');
  let msg = '';
  let winnerType = appState.game.winnerType;

  if (winnerType === 'civilians') {
    msg = t('summaryCivilians');
  } else if (winnerType === 'undercovers') {
    msg = t('summaryUndercovers');
  } else if (winnerType === 'mrwhite') {
    msg = t('summaryMrWhite');
  }

  let pair = appState.game.pair;
  msg += '\n\n' + t('summaryWords', { civil: pair.civil, undercover: pair.undercover });

  let a = new Alert();
  a.title = title;
  a.message = msg;
  a.addAction(t('returnToMenu'));
  await a.presentAlert();
}

// ─────────────────────────────────────────────
// INITIAL COMMUNICATION FUNCTIONS
// ─────────────────────────────────────────────

function buildMessage(assign) {
  let nicknamePart =
    sessionConfig.showNicknameInMessage && assign.player.nickname
      ? t('smsPlayer', { nickname: assign.player.nickname }) + '\n\n'
      : '';
  if (assign.role === 'mrwhite') return `🕵️ UNDERCOVER 🕵️\n\n${nicknamePart}${t('smsMrWhite')}`;
  let rolePart = sessionConfig.showRoleInMessage
    ? t('smsRole', { emoji: assign.emoji, role: roleName(assign.role) }) + '\n\n'
    : '';
  return `🕵️ UNDERCOVER 🕵️\n\n${nicknamePart}${rolePart}${t('smsWord', { word: assign.word })}`;
}

async function sendInitialSMS() {
  let as = appState.game.assignments;
  for (let i = 0; i < as.length; i++) {
    let a = new Alert();
    a.title = t('initialSmsTitle', { index: i + 1, total: as.length });
    a.message = t('recipient', { name: as[i].player.name });
    a.addAction(t('openMessages'));
    a.addAction(t('skip'));
    a.addCancelAction(t('stop'));
    let c = await a.presentAlert();
    if (c === -1) {
      logEvent(t('logSmsStopped'));
      break;
    }
    if (c === 0) {
      Safari.openInApp(`sms:${as[i].player.phone}&body=${encodeURIComponent(buildMessage(as[i]))}`, false);
      await pause(1500);
    } else logEvent(t('logSmsSkipped', { player: playerLabel(as[i].player) }));
  }
}

// For each player: first announce who to hand the phone to, and only reveal
// the word once that player has confirmed they are holding the device.
async function showOnScreen() {
  let as = appState.game.assignments;
  for (let i = 0; i < as.length; i++) {
    let name = as[i].player.name + (as[i].player.nickname ? ` (${as[i].player.nickname})` : '');

    let handOver = new Alert();
    handOver.title = t('playerTurnTitle', { index: i + 1, total: as.length });
    handOver.message = t('handPhoneTo', { name });
    handOver.addAction(t('showMyWord', { name: as[i].player.name }));
    await handOver.presentAlert();

    let a = new Alert();
    a.title = `🤫 ${as[i].player.name}`;
    a.message = buildMessage(as[i]);
    a.addAction(t('readHide'));
    await a.presentAlert();
  }

  let first = appState.game.assignments.find((x) => x.player.phone === appState.game.turnOrder[0]);
  let end = new Alert();
  end.title = t('distributionDoneTitle');
  end.message = t('giveBackPhone', { name: first.player.nickname || first.player.name });
  end.addAction(t('startTheGame'));
  await end.presentAlert();
}

// ─────────────────────────────────────────────
//  MAIN LOOP
// ─────────────────────────────────────────────

async function main() {
  ensureStorage();
  await prefetchStorage();
  loadConfig();
  appState.players = loadPlayers();
  migrateLegacyData();

  // First install or update: the active list is not on the device yet.
  if (sessionConfig.activeListName && !getFM().fileExists(listFilePath(sessionConfig.activeListName))) {
    await syncRemoteLists();
  }

  while (true) {
    let action = await startApp();
    if (action === 'quit') {
      if (appState.view === 'playing' && appState.game.status === 'playing')
        endGameLog(t('logAppClosed', { round: appState.game.round }));
      break;
    }
    if (action === 'launch') await launchGame();
    if (action === 'update') {
      Safari.open('scriptable:///run?scriptName=' + encodeURIComponent(INSTALLER_NAME));
      break;
    }
  }
}

await main();
