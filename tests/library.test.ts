/**
 * Purpose: verify separate full-template and outer-set search destinations, part-finder routing, crown, fur and edge discovery, field subgroups, subject navigation, targeted search aliases and complete catalog placement across all 66 starters.
 * Inputs: local catalog records, vector registries, templates and pure editing operations.
 * Outputs: Node assertions for main-figure placement, counts, reachable artwork, preserved compositions and edit round trips.
 * Context: tests/README.md; renderer and source-format validation remain in artwork.test.ts.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  browseCharges,
  browseCategoryFor,
  catalog,
  catalogById,
  chargeFamilies,
  illustrations,
  vectorArtwork,
} from '../src/catalog';
import { initialDesign, parseDesign, placeCharge, presets, type Design } from '../src/model';
import { symbols } from '../src/symbols';
import { choices, descriptions, fieldGroups, findParts, sections, tinctures } from '../src/PartsLibrary';
import { areas, ornaments } from '../src/achievement';
import { divisions, shields, lines, furs } from '../src/heraldry';

test('every named part has a single destination and all 655 items are searchable by name', () => {
  const tabs = sections.flatMap((section) => section.items);
  assert.deepEqual([...tabs].sort(), Object.keys(descriptions).sort());
  const outside = tabs
    .filter((tab) => tab in areas && tab !== 'Outer sets')
    .flatMap((tab) => choices(tab).map((item) => item.id));
  assert.deepEqual(outside.sort(), ornaments.map((part) => part.id).sort());
  assert.equal(catalog.length + outside.length, 655);
  for (const entry of catalog) {
    assert.ok(
      findParts(entry.name).some((hit) => hit.tab === 'Charges'),
      entry.name,
    );
  }
  for (const item of ornaments) {
    assert.ok(
      findParts(item.name).some((hit) => hit.choice === item.id),
      item.name,
    );
  }
  assert.equal(choices('Torse').length, 5);
  assert.equal(choices('Supporters').length, 18);
  assert.equal(choices('Coronet').length, 8);
  assert.equal(choices('Crest').length, 13);
  assert.equal(choices('Outer sets').length, 20);
});

test('all full-arm names offer separate complete-template and exterior-only destinations', () => {
  const full = presets.filter(({ design }) => design.achievement?.enabled);
  const expected = full.map(({ id, name }) => ({ id, name }));
  assert.equal(expected.length, 20);
  assert.deepEqual(
    choices('Outer sets').map(({ id, name }) => ({ id, name })),
    expected,
  );
  for (const { id, name } of full) {
    const hits = findParts(name);
    for (const tab of ['Templates', 'Outer sets']) {
      const destinations = hits.filter((hit) => hit.tab === tab && hit.choice === id);
      assert.equal(destinations.length, 1, `${name}: ${tab}`);
    }
  }
});

test('field menu separates applied shapes from partitions and preserves plain as a reset', () => {
  const grouped = fieldGroups.flatMap((group) => group.items.map((item) => item.id));
  assert.deepEqual(
    ['plain', ...grouped].sort(),
    [...divisions, ...lines, ...furs].map((item) => item.id).sort(),
  );
  for (const item of [...divisions, ...lines, ...furs]) {
    const match = findParts(item.name).find((hit) => hit.tab === 'Field');
    assert.equal(match?.choice, item.id, item.name);
    assert.ok(match?.group);
  }
  for (const item of shields)
    assert.ok(findParts(item.name).some((hit) => hit.tab === 'Shield' && hit.choice === item.id));
  for (const [term, group] of [
    ['fess', 'Ordinaries'],
    ['quarterly', 'Divisions'],
    ['per fess', 'Divisions'],
    ['chequy', 'Patterns'],
    ['plain', 'Divisions'],
    ['bend', 'Ordinaries'],
    ['per bend', 'Divisions'],
  ]) {
    assert.equal(findParts(term).find((hit) => hit.tab === 'Field')?.group, group, term);
  }
  for (const [name, color] of tinctures)
    for (const term of [name, color]) {
      const hit = findParts(term).find((x) => x.tab === 'Field');
      assert.equal(hit?.group, 'Tinctures', term);
      assert.equal(hit?.choice, name, term);
    }
});

test('plain names, formal terms and shared subjects route to the right libraries', () => {
  for (const [name, tab] of [
    ['escutcheon', 'Shield'],
    ['wreath', 'Torse'],
    ['helmet', 'Helm'],
    ['ground', 'Compartment'],
    ['crown', 'Crest'],
    ['mantle', 'Mantling'],
    ['ribbon', 'Motto'],
    ['full arms', 'Outer sets'],
  ]) {
    assert.ok(
      findParts(name).some((hit) => hit.tab === tab),
      name,
    );
  }
  const lion = findParts('lion');
  assert.ok(lion.some((hit) => hit.tab === 'Supporters' && hit.choice === 'lion'));
  assert.ok(lion.some((hit) => hit.tab === 'Crest' && hit.choice === 'demi-lion'));
  assert.ok(lion.some((hit) => hit.tab === 'Charges' && hit.query === 'lion'));
  assert.deepEqual(findParts(''), []);
  assert.deepEqual(findParts('zzNoSubject'), []);
});

test('each charge has one home and every visible category has artwork', () => {
  const home = browseCharges('', '', 'All', 'All');
  assert.equal(home.families.length, 13);
  assert.equal(home.total, 599);
  assert.equal(home.colors, 177);
  assert.equal(home.vectors, 422);
  const seen: string[] = [];
  for (const family of home.families) {
    assert.ok(catalogById.has(family.icon));
    const group = browseCharges('', family.title, 'All', 'All');
    assert.equal(group.total, family.count);
    assert.equal(group.leaves.length, family.items.length);
    for (const leaf of group.leaves) {
      const all = browseCharges('', family.title, leaf.name, 'All');
      assert.ok(leaf.count > 0);
      assert.equal(all.matches.length, leaf.count);
      assert.equal(all.mixed, !!all.colors && !!all.vectors);
      seen.push(...all.matches.map((e) => e.id));
      for (const medium of ['Color', 'Vector'] as const) {
        const result = browseCharges('', family.title, leaf.name, medium);
        assert.ok(result.matches.length > 0, leaf.name);
        if (result.mixed)
          assert.ok(result.matches.every((e) => illustrations.has(e.id) === (medium === 'Color')));
        else assert.deepEqual(result.matches, all.matches);
      }
    }
  }
  assert.equal(home.families.length, chargeFamilies.length);
  assert.deepEqual(seen.sort(), catalog.map((x) => x.id).sort());
  assert.deepEqual(home.matches.map((x) => x.id).sort(), seen);
});

test('search narrows live counts and stale filters cannot hide a matching figure', () => {
  const result = browseCharges('  PETER human ', 'Animals', 'Birds', 'Vector');
  assert.deepEqual(
    result.families.map((x) => x.title),
    ['People'],
  );
  assert.equal(result.matches[0]?.id, 'human-saint-peter');
  assert.equal(result.mixed, false);
  const christian = browseCharges('christian', 'People', 'All', 'All');
  assert.ok(christian.matches.length > 3);
  assert.ok(christian.leaves.every((leaf) => leaf.count > 0));
  assert.equal(
    christian.leaves.reduce((acc, c) => acc + c.count, 0),
    christian.total,
  );
  assert.deepEqual(browseCharges('zzzzzzzz', 'People', 'Saints', 'All').families, []);
});

test('subject browsing reconciles legacy categories without changing public records', () => {
  const homes: Record<string, [string, string]> = {
    hand: ['People', 'Body parts'],
    eye: ['People', 'Body parts'],
    'faith-blessing-hand': ['People', 'Body parts'],
    'human-saint-peter': ['People', 'Saints'],
    'human-michael': ['People', 'Angels'],
    cross: ['Crosses', 'Crosses'],
    'device-ankh': ['Crosses', 'Crosses'],
    knot: ['Shapes', 'Knots and interlace'],
    'device-fountain': ['Shapes', 'Geometric charges'],
    harp: ['Objects', 'Musical instruments'],
    quill: ['Objects', 'Writing'],
    helmet: ['Armory', 'Armor'],
    arrow: ['Armory', 'Missile arms'],
    ship: ['Seafaring', 'Ships'],
    'vector-ship': ['Seafaring', 'Ships'],
    feather: ['Animals', 'Animal parts'],
    rose: ['Plants', 'Flowers'],
    'craft-church': ['Buildings', 'Architecture'],
    'nature-comet': ['Sky & Land', 'Celestial'],
    'nature-cloud': ['Sky & Land', 'Weather'],
    'nature-rock': ['Sky & Land', 'Landscape'],
    'craft-mallet': ['Tools', 'Craft tools'],
    'faith-mitre': ['Faith', 'Ecclesiastical'],
  };
  for (const [id, [family, category]] of Object.entries(homes)) {
    assert.equal(browseCategoryFor(catalogById.get(id)!), category, id);
    assert.ok(
      browseCharges('', family, category, 'All').matches.some((entry) => entry.id === id),
      id,
    );
  }
  assert.equal(catalogById.get('hand')?.category, 'Details');
  assert.equal(catalogById.get('cross')?.category, 'Sacred');
  assert.equal(catalogById.get('rose')?.category, 'Botanical');
  assert.equal(catalogById.get('helmet')?.category, 'Arms');
  assert.ok(browseCharges('botanical', '', 'All', 'All').matches.some((entry) => entry.id === 'rose'));
});

test('common search aliases find intended subjects without prefix collisions', () => {
  const ids = (search: string) => browseCharges(search, '', 'All', 'All').matches.map((entry) => entry.id);
  assert.deepEqual(
    ids('lion').sort(),
    [
      'lion',
      'lion-statant',
      'lion-sejant',
      'lion-couchant',
      'lion-dormant',
      'lion-salient',
      'lion-passant-profile',
      'lion-head',
      'lion-passant',
      'sea-lion',
    ].sort(),
  );
  assert.deepEqual(ids('armour'), ids('armor'));
  assert.ok(ids('armour').includes('helmet'));
  assert.ok(!ids('armor').includes('armory-lymphad'));
  assert.deepEqual(ids('cross'), ids('crosses'));
  assert.ok(ids('cross').includes('cross'));
  assert.ok(ids('cross').includes('device-ankh'));
  assert.ok(!ids('cross').includes('armory-crossbow'));
  assert.ok(ids('mythical beasts').includes('griffin'));
  assert.ok(ids('mythical').includes('griffin-head'));
  assert.ok(!ids('mythical').includes('lion'));
  assert.ok(ids('beasts').includes('lion'));
  assert.ok(ids('sky').includes('nature-cloud'));
  assert.ok(ids('celestial').includes('nature-comet'));
  assert.ok(!ids('celestial').includes('nature-rock'));
  assert.ok(ids('person').includes('human-miner'));
  assert.ok(ids('person').includes('human-saint-peter'));
  assert.ok(!ids('person').includes('faith-mitre'));
  assert.ok(ids('ship').includes('armory-lymphad'));
  assert.ok(!ids('ship').includes('craft-bowl'));
  assert.ok(!ids('ship').includes('human-bishop'));
  assert.ok(ids('buildings').includes('castle'));
});

// Keep the cross-product pure and cheap: full SVG rendering belongs to artwork.test.ts.
const surroundings = ({ layers: _layers, ...rest }: Design) => rest;

test('every library entry has exactly one local artwork provider and a specific research note', () => {
  const basic = new Set(symbols.map((entry) => entry.id));
  const notes = new Set<string>();
  for (const entry of catalog) {
    assert.equal(
      Number(illustrations.has(entry.id)) + Number(vectorArtwork.has(entry.id)) + Number(basic.has(entry.id)),
      1,
      entry.id,
    );
    assert.ok(!notes.has(entry.note), `repeated research note: ${entry.id}`);
    notes.add(entry.note);
    const source = new URL(entry.source);
    assert.ok(source.pathname.length > 1 || source.search, `non-specific source: ${entry.id}`);
    assert.equal(source.username + source.password, '', entry.id);
  }
  assert.equal(vectorArtwork.size + basic.size, 422);
});

test('all 599 charges add and replace independently in every template, including Blank', () => {
  assert.equal(presets.length, 66);
  assert.ok(presets.some((preset) => preset.id === 'plain' && preset.design.layers.length === 0));
  for (const preset of presets) {
    const base = initialDesign({ initialPreset: preset.id });
    const saved = structuredClone(base);
    const outside = surroundings(base);
    for (const [index, entry] of catalog.entries()) {
      const context = `${preset.id}: ${entry.id}`;
      const added = placeCharge(base, entry.id);
      assert.ok(added, context);
      assert.equal(added.design.layers.length, base.layers.length + 1, context);
      assert.deepEqual(added.design.layers.slice(0, -1), saved.layers, context);
      const layer = added.design.layers.at(-1)!;
      assert.equal(layer.id, added.id, context);
      assert.equal(layer.symbol, entry.id, context);
      assert.ok(!base.layers.some((existing) => existing.id === added.id), context);
      assert.deepEqual(surroundings(added.design), outside, context);
      // A moved, resized and named charge must keep its frame when its artwork changes.
      const positioned = {
        ...layer,
        name: 'Retained charge',
        x: 173,
        y: 289,
        size: 97,
        rotation: 31,
        flip: true,
      };
      delete positioned.ordinal;
      const edited = { ...added.design, layers: [...base.layers, positioned] };
      const target = catalog[(index + 1) % catalog.length].id;
      const replaced = placeCharge(edited, target, undefined, added.id);
      assert.ok(replaced, context);
      assert.equal(replaced.id, added.id, context);
      assert.deepEqual(replaced.design.layers, [...base.layers, { ...positioned, symbol: target }], context);
      assert.deepEqual(surroundings(replaced.design), outside, context);
    }
    assert.deepEqual(base, saved, `${preset.id}: original template mutated`);
  }
});

test('representative media can be deleted, re-added and saved in every template', () => {
  for (const preset of presets) {
    const base = initialDesign({ initialPreset: preset.id });
    for (const symbol of ['lion', 'rose', 'craft-horn-lantern']) {
      const added = placeCharge(base, symbol)!;
      // The editor deletes selected charge layers by identity, preserving the other parts.
      const deleted = {
        ...added.design,
        layers: added.design.layers.filter((layer) => layer.id !== added.id),
      };
      assert.deepEqual(deleted, base, `${preset.id}: delete ${symbol}`);
      const again = placeCharge(deleted, symbol, { x: 231, y: 347 });
      assert.ok(again);
      assert.notEqual(again.id, added.id);
      assert.equal(again.design.layers.at(-1)!.x, 231);
      assert.equal(again.design.layers.at(-1)!.y, 347);
      assert.deepEqual(
        parseDesign(JSON.stringify(again.design)),
        again.design,
        `${preset.id}: save ${symbol}`,
      );
    }
  }
});

test('click placement uses empty space for both media without moving an explicit drop', () => {
  const blank = initialDesign({ initialPreset: 'plain' });
  const angel = initialDesign({ initialPreset: 'angel-vigil' });
  const stars = { ...angel, layers: angel.layers.filter((item) => item.symbol === 'star') };
  assert.equal(stars.layers.length, 2);
  for (const id of ['craft-chess-rook', 'griffin']) {
    const first = placeCharge(blank, id)!.design.layers[0];
    assert.deepEqual([first.x, first.y, first.size], [300, 274, 335]);
    const main = placeCharge(stars, id)!.design.layers.at(-1)!;
    assert.ok(main.y - main.size / 2 > Math.max(...stars.layers.map((s) => s.y + s.size / 2)));
    const drop = placeCharge(stars, id, { x: 212, y: 360 })!.design.layers.at(-1)!;
    assert.deepEqual([drop.x, drop.y], [212, 360]);
  }
});
