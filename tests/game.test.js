import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { loadScript, createScriptableEnv } from './scriptable-mock.js';

const root = new URL('../', import.meta.url);
const readJson = (file) => JSON.parse(readFileSync(new URL(file, root), 'utf8'));

const SCRIPT = 'Undercover.js';
const GAMES = [
  { lang: 'en', roles: { civil: 'Civilian', undercover: 'Undercover', mrwhite: 'Mr. White' } },
  { lang: 'fr', roles: { civil: 'Civil', undercover: 'Infiltré', mrwhite: 'Mister White' } },
];

const makePlayers = (n) =>
  Array.from({ length: n }, (_, i) => ({
    name: `Player ${i + 1}`,
    phone: `+3360000000${i}`,
    score: 0,
    roles: {
      civil: { played: 0, won: 0, lost: 0 },
      undercover: { played: 0, won: 0, lost: 0 },
      mrwhite: { played: 0, won: 0, lost: 0 },
    },
  }));

// Loads the game as on an iPhone set to `language`, with `files` already in Scriptable/Undercover.
async function load(language = 'en', files = {}) {
  const env = createScriptableEnv({ language });
  for (const [file, content] of Object.entries(files)) {
    env.fm.writeString(
      `/scriptable/Undercover/${file}`,
      typeof content === 'string' ? content : JSON.stringify(content),
    );
  }
  const { script } = await loadScript(new URL(SCRIPT, root), env);
  script.ensureStorage();
  script.loadConfig();
  return { script, env };
}

const readFile = (env, file) => JSON.parse(env.fm.readString(`/scriptable/Undercover/${file}`));

it('has an X.Y.Z version', async () => {
  const { script } = await load();
  assert.match(script.APP_VERSION, /^\d+\.\d+\.\d+$/);
});

it('has every text in English and in French', async () => {
  const { script } = await load();
  const source = readFileSync(new URL(SCRIPT, root), 'utf8');
  const used = new Set([...source.matchAll(/\bt\('(\w+)'/g)].map((m) => m[1]));
  for (const language of script.LANGUAGES) {
    assert.deepEqual(Object.keys(script.STRINGS[language]).sort(), Object.keys(script.STRINGS.en).sort(), language);
    for (const key of used) assert.ok(key in script.STRINGS[language], `${language}: missing "${key}"`);
  }
});

it('fills the placeholders of a text', async () => {
  const { script } = await load('fr');
  assert.equal(script.t('eliminateTitle', { name: 'Léa' }), 'Éliminer Léa ?');
  assert.equal(script.t('groupsLeft', { left: 0, total: 3 }), '0/3 groupes restants');
});

describe('language', () => {
  it('follows the iPhone on a first launch: French if set to French, English otherwise', async () => {
    for (const [device, expected] of [
      ['fr', 'fr'],
      ['fr-CA', 'fr'],
      ['en', 'en'],
      ['de', 'en'],
    ]) {
      const { script, env } = await load(device);
      assert.equal(script.lang, expected, device);
      assert.equal(script.sessionConfig.activeListName, `default_${expected}`);
      assert.equal(readFile(env, 'config.json').language, expected);
    }
  });

  it('keeps the language of the 1.x script that was used (shared config.json)', async () => {
    const legacy = (list) => ({ DEBUG_MODE: false, sessionConfig: { activeListName: list } });
    assert.equal((await load('en', { 'config.json': legacy('culture_pop_fr') })).script.lang, 'fr');
    assert.equal((await load('fr', { 'config.json': legacy('default_en') })).script.lang, 'en');
    assert.equal((await load('fr', { 'config.json': legacy(null) })).script.lang, 'fr');
  });

  it('keeps the chosen language', async () => {
    const { script } = await load('fr', { 'config.json': { language: 'en', sessionConfig: { activeListName: null } } });
    assert.equal(script.lang, 'en');
    assert.equal(script.sessionConfig.activeListName, null);
  });

  it('switches the default list with the language, but keeps a list chosen by hand', async () => {
    const { script, env } = await load('en');
    env.fm.writeString(script.listFilePath('default_fr'), JSON.stringify([['A', 'B']]));
    await script.setLanguage('fr');
    assert.equal(script.lang, 'fr');
    assert.equal(script.sessionConfig.activeListName, 'default_fr');
    assert.equal(readFile(env, 'config.json').language, 'fr');

    script.sessionConfig.activeListName = 'culture_pop_fr';
    await script.setLanguage('en');
    assert.equal(script.sessionConfig.activeListName, 'culture_pop_fr');
  });
});

describe('data of 1.x', () => {
  it('converts the French keys of players.json and config.json', async () => {
    const { script, env } = await load('fr', {
      'players.json': [
        {
          name: 'Léa',
          phone: '+33600000001',
          pseudo: 'Lele',
          score: 12,
          roles: { civil: 3, infiltre: { played: 2, won: 1, lost: 1 } },
        },
        { name: 'Tom', phone: '+33600000002', score: 0 },
      ],
      'config.json': { DEBUG_MODE: false, sessionConfig: { showPseudoInMessage: true, activeListName: 'default_fr' } },
    });
    script.appState.players = script.loadPlayers();
    script.migrateLegacyData();

    const [lea, tom] = readFile(env, 'players.json');
    assert.equal(lea.nickname, 'Lele');
    assert.equal('pseudo' in lea, false);
    assert.equal(lea.score, 12);
    assert.deepEqual(lea.roles, {
      civil: { played: 3, won: 0, lost: 0 },
      undercover: { played: 2, won: 1, lost: 1 },
      mrwhite: { played: 0, won: 0, lost: 0 },
    });
    assert.equal('nickname' in tom, false);

    const config = readFile(env, 'config.json');
    assert.equal(config.sessionConfig.showNicknameInMessage, true);
    assert.equal('showPseudoInMessage' in config.sessionConfig, false);
  });

  it('keeps the played groups of both built-in lists', async () => {
    const played = (id) => ({ id, civil: 'a', undercover: 'b', date: '2026-11-01T00:00:00.000Z' });
    const { script, env } = await load('fr', {
      'lists/__embarquee__used_words.json': [played('fr-1'), played('fr-2')],
      'lists/__embedded__used_words.json': [played('en-1')],
      'lists/__embedded_en__used_words.json': [played('en-1'), played('en-2')],
    });
    script.migrateLegacyData();

    assert.deepEqual(
      readFile(env, 'lists/__embedded_fr__used_words.json').map((u) => u.id),
      ['fr-1', 'fr-2'],
    );
    assert.deepEqual(
      readFile(env, 'lists/__embedded_en__used_words.json').map((u) => u.id),
      ['en-1', 'en-2'],
    );
    assert.equal(env.fm.fileExists('/scriptable/Undercover/lists/__embarquee__used_words.json'), false);
    assert.equal(env.fm.fileExists('/scriptable/Undercover/lists/__embedded__used_words.json'), false);
    assert.equal(script.embeddedKey(), '__embedded_fr');
    assert.equal(script.loadWordPool(null).key, '__embedded_fr');
  });
});

it('compares X.Y.Z versions', async () => {
  const { script } = await load();
  assert.ok(script.compareVersions('2.0.1', '2.0.0') > 0);
  assert.ok(script.compareVersions('2.10.0', '2.9.9') > 0);
  assert.equal(script.compareVersions('2.0.0', '2.0.0'), 0);
  assert.ok(script.compareVersions('1.2.0', '2.0.0') < 0);
});

it('every official list in lists/index.json exists and is valid', async () => {
  const { script } = await load();
  const index = readJson('lists/index.json');
  for (const [lang, names] of Object.entries(index)) {
    assert.ok(names.length > 0, `no list for ${lang}`);
    for (const name of names) {
      assert.ok(existsSync(new URL(`lists/${name}.json`, root)), `lists/${name}.json is missing`);
      const groups = script.parseWordList(readJson(`lists/${name}.json`));
      assert.ok(groups.length > 0, `lists/${name}.json has no valid group`);
      assert.ok(
        groups.every((g) => g.words.length >= 2),
        `lists/${name}.json has a group with fewer than 2 words`,
      );
    }
  }
});

for (const game of GAMES) {
  describe(`in ${game.lang === 'en' ? 'English' : 'French'}`, () => {
    it('embeds the full default list', async () => {
      const { script } = await load(game.lang);
      assert.equal(script.lang, game.lang);
      assert.deepEqual(script.EMBEDDED_WORDS[game.lang], readJson(`lists/default_${game.lang}.json`));
    });

    describe('parseWordList', () => {
      it('reads groups, trims words and drops duplicates', async () => {
        const { script } = await load(game.lang);
        const groups = script.parseWordList([
          [' Dog ', 'Cat', 'Wolf', 'Cat'],
          ['Wolf', 'Dog', 'Cat'],
          ['Alone'],
          'not a group',
          ['Sun', 'Moon', 42],
        ]);
        assert.deepEqual(
          groups.map((g) => g.words),
          [
            ['Dog', 'Cat', 'Wolf'],
            ['Sun', 'Moon'],
          ],
        );
        assert.ok(groups.every((g) => g.fixed === false));
      });

      it('supports the legacy pair format', async () => {
        const { script } = await load(game.lang);
        const groups = script.parseWordList([
          { civil: 'Tea', undercover: 'Coffee' },
          { civil: 'Same', undercover: 'Same' },
          { civil: 'Missing' },
        ]);
        assert.deepEqual(groups, [{ id: 'Tea|Coffee', words: ['Tea', 'Coffee'], fixed: true }]);
      });

      it('returns an empty list for invalid data', async () => {
        const { script } = await load(game.lang);
        assert.deepEqual(script.parseWordList(null), []);
        assert.deepEqual(script.parseWordList({ words: [] }), []);
      });
    });

    describe('word draw', () => {
      it('falls back to the embedded list when the active list is missing', async () => {
        const { script } = await load(game.lang);
        const pool = script.loadWordPool('does_not_exist');
        assert.equal(pool.missing, true);
        assert.equal(pool.groups.length, script.EMBEDDED_WORDS[game.lang].length);
      });

      it('loads a list from the lists folder', async () => {
        const { script, env } = await load(game.lang);
        env.fm.writeString(script.listFilePath('custom'), JSON.stringify([['A', 'B', 'C']]));
        const pool = script.loadWordPool('custom');
        assert.equal(pool.missing, false);
        assert.equal(pool.key, 'custom');
        assert.equal(pool.groups.length, 1);
      });

      it('draws two different words of the same group', async () => {
        const { script } = await load(game.lang);
        const pool = script.loadWordPool(null);
        for (let i = 0; i < 20; i++) {
          const pair = script.pickPair(pool);
          assert.notEqual(pair.civil, pair.undercover);
          assert.ok(pair.words.includes(pair.civil) && pair.words.includes(pair.undercover));
        }
      });

      it('never draws the same group twice until the list is exhausted, then can be reset', async () => {
        const { script } = await load(game.lang);
        const groups = [
          ['A1', 'A2', 'A3'],
          ['B1', 'B2', 'B3'],
          ['C1', 'C2', 'C3'],
        ];
        const pool = { key: 'test', label: 'test', groups: script.parseWordList(groups), missing: false };

        const drawn = [];
        for (let i = 0; i < groups.length; i++) {
          const pair = script.pickPair(pool);
          assert.equal(pair.remaining, groups.length - i - 1);
          assert.equal(pair.total, groups.length);
          drawn.push(pair.civil[0]);
        }
        assert.deepEqual([...drawn].sort(), ['A', 'B', 'C']);
        assert.equal(script.pickPair(pool), null);
        assert.equal(script.remainingGroups(pool).length, 0);

        script.resetUsedWords(pool.key);
        assert.equal(script.remainingGroups(pool).length, groups.length);
        assert.ok(script.pickPair(pool));
      });

      it('keeps the civil / undercover order of a legacy pair', async () => {
        const { script } = await load(game.lang);
        const groups = script.parseWordList([{ civil: 'Tea', undercover: 'Coffee' }]);
        const pair = script.pickPair({ key: 'pairs', label: 'pairs', groups, missing: false });
        assert.equal(pair.civil, 'Tea');
        assert.equal(pair.undercover, 'Coffee');
      });
    });

    describe('roles', () => {
      const pair = { civil: 'Cat', undercover: 'Tiger' };

      it('assigns the requested number of each role with the right word', async () => {
        const { script } = await load(game.lang);
        const players = makePlayers(8);
        const assignments = script.assignRoles(players, 2, 1, pair);
        const count = (role) => assignments.filter((a) => a.role === role).length;

        assert.equal(assignments.length, players.length);
        assert.deepEqual(new Set(assignments.map((a) => a.player.phone)), new Set(players.map((p) => p.phone)));
        assert.equal(count('mrwhite'), 1);
        assert.equal(count('undercover'), 2);
        assert.equal(count('civil'), 5);
        for (const a of assignments) {
          const expected = { civil: 'Cat', undercover: 'Tiger', mrwhite: null };
          assert.equal(a.word, expected[a.role]);
        }
      });

      it('names the roles in the language of the game', async () => {
        const { script } = await load(game.lang);
        for (const [role, name] of Object.entries(game.roles)) assert.equal(script.roleName(role), name);
      });

      it('draws the roles at random', async () => {
        const { script } = await load(game.lang);
        const players = makePlayers(5);
        const undercovers = new Set();
        for (let i = 0; i < 200; i++) {
          const a = script.assignRoles(players, 1, 0, pair).find((x) => x.role === 'undercover');
          undercovers.add(a.player.phone);
        }
        assert.equal(undercovers.size, players.length);
      });

      it('never lets Mr. White speak first', async () => {
        const { script } = await load(game.lang);
        const players = makePlayers(4);
        for (let i = 0; i < 200; i++) {
          script.appState.game.assignments = script.assignRoles(players, 1, 2, pair);
          const phones = players.map((p) => p.phone);
          const order = script.buildTurnOrder(phones);
          assert.deepEqual([...order].sort(), [...phones].sort());
          const first = script.appState.game.assignments.find((a) => a.player.phone === order[0]);
          assert.notEqual(first.role, 'mrwhite');
        }
      });
    });

    describe('end of game', () => {
      it('gives 2 points to each Civilian when the Civilians win', async () => {
        const { script } = await load(game.lang);
        const players = makePlayers(5);
        script.appState.players = players;
        script.appState.game.assignments = script.assignRoles(players, 1, 1, { civil: 'Cat', undercover: 'Tiger' });
        script.computeEndGameStats('civilians');

        for (const a of script.appState.game.assignments) {
          const player = players.find((p) => p.phone === a.player.phone);
          const civilian = a.role === 'civil';
          assert.equal(player.score, civilian ? 2 : 0);
          assert.deepEqual(player.roles[a.role], { played: 1, won: civilian ? 1 : 0, lost: civilian ? 0 : 1 });
        }
      });

      it('gives 10 points to Undercovers and 6 to Mr. White when they win', async () => {
        const { script } = await load(game.lang);
        const players = makePlayers(5);
        script.appState.players = players;
        script.appState.game.assignments = script.assignRoles(players, 1, 1, { civil: 'Cat', undercover: 'Tiger' });
        script.computeEndGameStats('undercovers');

        const points = { civil: 0, undercover: 10, mrwhite: 6 };
        for (const a of script.appState.game.assignments) {
          assert.equal(players.find((p) => p.phone === a.player.phone).score, points[a.role]);
        }
      });
    });

    it('normalizes French phone numbers', async () => {
      const { script } = await load(game.lang);
      assert.equal(script.normalizePhone('06 12-34.56 (78)'), '+33612345678');
      assert.equal(script.isValidPhone('+33612345678'), true);
      assert.equal(script.isValidPhone('0612'), false);
    });
  });
}

it('publishes a manifest that matches the installed files', async () => {
  const { buildManifest } = await import('../scripts/manifest.js');
  assert.equal(readFileSync(new URL('manifest.json', root), 'utf8'), buildManifest());
  const { script } = await load();
  assert.equal(readJson('manifest.json').version, script.APP_VERSION);
});
