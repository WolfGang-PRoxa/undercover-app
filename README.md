# Undercover

[Français](README.fr.md)

Undercover is a party game for the iOS **[Scriptable](https://scriptable.app)** app. Everyone gets a secret word: the Civilians share the same word, the Undercovers get a close but different one, and Mr. White gets no word at all. Players describe their word in turn, then vote to eliminate whoever they suspect. The script handles the whole game for you:

- drawing a group of related words and assigning the roles (Civilian, Undercover, Mr. White);
- handing out the words on screen (pass the phone around) or by SMS;
- speaking order, eliminations, Mr. White's last guess and victory conditions;
- a player leaderboard with points and per-role statistics;
- downloadable word lists, plus your own lists;
- a text log of every game.

The game is in English and in French: on first launch it follows the language of the iPhone (French if it is set to French, English otherwise), and the language can be changed in _Advanced settings > Language_.

## Installation

1. Install [Scriptable](https://apps.apple.com/app/scriptable/id1405459188) on your iPhone or iPad.
2. In Scriptable, create a new script, name it `Installer Undercover` and paste the content of [`Installer Undercover.js`](Installer%20Undercover.js).
3. Run it: it installs the `Undercover` script from the `main` branch of this repository and offers to launch it.

On first launch, the game creates its data folder and downloads the official word lists.

## Updating

- **Game**: run `Installer Undercover` again, or use _Advanced settings > Check for updates_ in the game. The installer reads [`manifest.json`](manifest.json) (version, then size and SHA-256 hash of each file): it downloads only the files that changed, checks all of them before writing anything, keeps the previous version of each replaced file in `Scriptable/Undercover/previous/`, does nothing when everything is up to date, and updates itself.
- **Word lists**: in the game, _Advanced settings > Change word list > Update official lists_.

### Coming from 1.x

Version 1.x had two scripts, `Undercover` (French) and `Undercover_en` (English). Running an old installer now installs `Installer Undercover`, which replaces them with the single `Undercover` script and removes `Undercover_en` (a copy of each is kept in `previous/`). Players, scores, lists and logs are kept: on first launch, the game converts the data of 1.x and keeps the language that was used.

## Data location

Data is stored in `Scriptable/Undercover/`, on **iCloud Drive** when available (synchronized between your devices), otherwise _On My iPhone_. You can open it from the Files app.

| Path                       | Content                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------- |
| `players.json`             | Player profiles, cumulative scores and per-role statistics (`played`, `won`, `lost`)  |
| `config.json`              | Language, debug mode and session settings (role or nickname in SMS, active word list) |
| `lists/`                   | Official lists downloaded from the repository and your own lists                      |
| `lists/*__used_words.json` | Word groups already played with each list                                             |
| `logs/`                    | One text log per game, also available in the _Game history_ screen                    |
| `previous/`                | Previous version of the scripts replaced by the installer                             |

### Word lists

Word lists are JSON files made of groups of 4 to 5 related words:

```json
[
  ["Word A", "Word B", "Word C", "Word D"],
  ["Dog", "Cat", "Wolf", "Fox"]
]
```

The legacy pair format (`[{ "civil": "...", "undercover": "..." }]`) is still supported.

At each game, a group that has **never been played** with the active list is drawn at random: two of its words become the Civilians' and the Undercovers' words, and the whole group is marked as used. When every group has been played, the game offers to reset the list (also available in _Advanced settings > Reset used words_).

Official lists live in the [`lists/`](lists) folder and are referenced in [`lists/index.json`](lists/index.json):

| File                                          | Content                                                         |
| --------------------------------------------- | --------------------------------------------------------------- |
| `default_en.json` / `default_fr.json`         | Default list (50 groups), also embedded in the script           |
| `pop_culture_en.json` / `culture_pop_fr.json` | Pop culture: movies, series, video games, brands... (64 groups) |

To use your own list, drop a `.json` file in `Scriptable/Undercover/lists/` and select it in _Advanced settings > Change word list_. To publish a new official list, add the file to `lists/` and its name to `lists/index.json`.

## How it works

`Undercover.js` is a single-page application inside one Scriptable `UITable`:

- Every text of the interface, of the SMS and of the logs is in the `STRINGS` dictionary (`en` and `fr`), read with `t('key', { placeholders })`. Roles use the ids `civil`, `undercover` and `mrwhite`, shown with `roleName()`.

- `main()` runs an endless loop around `startApp()`, which shows the interface and resolves a `Promise` when the user launches a game or quits.
- `render()` clears the table and rebuilds the current view (`appState.view`: main menu, leaderboard, game in progress, rules...).
- `sessionConfig` holds the persistent preferences; `appState` holds the players (saved in `players.json`) and the current game.
- `launchGame()` computes the number of Undercovers (25% of the players rounded up, or a manual value) and Mr. White, draws a group with `pickPair()`, assigns the roles with `assignRoles()` and builds the speaking order with `buildTurnOrder()` (Mr. White never speaks first).
- `executeElimination()` removes a player, lets Mr. White guess the Civilians' word and checks the victory conditions: no Undercover or Mr. White left means the Civilians win; only one Civilian left means the Undercovers and Mr. White win.
- `computeEndGameStats()` updates the statistics and awards points to the winners: `+2` per Civilian, `+10` per Undercover, `+6` for Mr. White.

## Development

The scripts run in Scriptable; Node.js (version 22) is only used for development tools.

```sh
npm install      # install the development tools
npm test         # run the tests (fake Scriptable environment in tests/)
npm run format   # format the code with Prettier
npm run lint     # check the code with ESLint
npm run manifest # rewrite manifest.json after changing Undercover.js or Installer Undercover.js
npm run check    # Prettier check + ESLint + manifest up to date, as in CI
```

Work happens on the `dev` branch. The installer reads `main`, so only tested versions are merged into it. To try a version of `dev` on an iPhone, run a copy of `Installer Undercover` with `BRANCH = 'dev'`. The version is the `APP_VERSION` constant at the top of `Undercover.js` (`X.Y.Z` format) and changes are listed in [CHANGELOG.md](CHANGELOG.md).

`undercover_fr.js` and `undercover_en.js` are only a bridge for the installers of 1.x, which download them: they install `Installer Undercover` and run it.

## License

[MIT](LICENSE) © 2026 WolfGang-PRoxa
