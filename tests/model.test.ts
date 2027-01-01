/**
 * Covers the layered chevron worksheet, shield-only and twenty full-arm starters in portable designs.
 * Tests portable projects, curated starters, stable layer names and import boundaries.
 * Inputs are public presets, deep-link options and malformed JSON; outputs are Node
 * assertions for history comparisons, save/restore and rename behavior without a browser. See tests/README.md.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  baseId,
  clamp,
  distinguishLayers,
  initialDesign,
  layerTitles,
  mottoId,
  nameKey,
  nameLimit,
  newLayer,
  palettes,
  parseDesign,
  presets,
  renameLayer,
  sameDesign,
  recordEdit,
  moveHistory,
  type Timeline,
  titleOf,
  type Design,
} from '../src/model';
import { compositions } from '../src/compositions';
import { ribbons } from '../src/Ribbons';
import { catalogById, labelFor } from '../src/catalog';

const restore = (value: unknown) => parseDesign(JSON.stringify(value));
const simple = () => initialDesign({ initialPreset: 'royal-lion' });
const repeated = (): Design => ({
  ...simple(),
  layers: ['first', 'second', 'third'].map((id) => ({ ...newLayer('rose'), id })),
});

test('all 66 presets are independent portable designs with unique identities and titles', () => {
  assert.equal(presets.length, 66);
  assert.equal(new Set(presets.map((preset) => preset.id)).size, 66);
  for (const preset of presets) {
    assert.deepEqual(restore(preset.design), preset.design, preset.id);
    assert.equal(
      new Set(preset.design.layers.map((layer) => layer.id)).size,
      preset.design.layers.length,
      preset.id,
    );
    const titles = [...layerTitles(preset.design).values()].map(nameKey);
    assert.equal(new Set(titles).size, titles.length, preset.id);
    const document = initialDesign({ initialPreset: preset.id });
    assert.deepEqual(restore(document), document, preset.id);
    assert.notStrictEqual(document, preset.design);
    assert.notStrictEqual(document.layers, preset.design.layers);
    for (const [index, layer] of document.layers.entries()) {
      assert.notStrictEqual(layer, preset.design.layers[index]);
      assert.notEqual(layer.id, preset.design.layers[index].id);
    }
  }
});

test('twenty new detailed themes are named editable compositions, not flattened illustrations', () => {
  assert.equal(compositions.length, 20);
  assert.deepEqual(
    presets.slice(0, 20).map((preset) => preset.id),
    compositions.map((preset) => preset.id),
  );
  const arrangements = new Set<string>();
  for (const preset of compositions) {
    assert.ok(preset.design.layers.length >= 4, preset.id);
    assert.ok(new Set(preset.design.layers.map((layer) => layer.symbol)).size >= 3, preset.id);
    assert.ok(preset.design.motto.trim(), preset.id);
    assert.ok(
      ribbons.some((ribbon) => ribbon.id === preset.design.ribbon),
      preset.id,
    );
    assert.match(preset.design.ribbonColor!, /^#[a-f\d]{6}$/i, preset.id);
    assert.match(preset.design.ribbonText!, /^#[a-f\d]{6}$/i, preset.id);
    for (const layer of preset.design.layers) {
      assert.ok(layer.name?.trim(), preset.id);
      assert.ok(catalogById.has(layer.symbol), `${preset.id}: ${layer.symbol}`);
    }
    arrangements.add(
      JSON.stringify(
        preset.design.layers.map(({ symbol, x, y, size, rotation, flip }) => ({
          symbol,
          x,
          y,
          size,
          rotation,
          flip,
        })),
      ),
    );
  }
  assert.equal(arrangements.size, 20);
});

test('Twin Griffin Watch is the new default while Royal Lion stays explicitly selectable', () => {
  assert.equal(presets[0].id, 'twin-griffin-watch');
  const first = initialDesign();
  assert.equal(first.motto, 'WATCH WITH COURAGE');
  assert.equal(first.layers.filter((layer) => layer.symbol === 'griffin').length, 2);
  assert.ok(first.layers.some((layer) => layer.flip));
  const before = initialDesign();
  first.layers[0].x = 1;
  first.layers[0].name = 'Changed locally';
  first.motto = 'CHANGED';
  assert.equal(initialDesign().layers[0].x, before.layers[0].x);
  assert.equal(initialDesign().layers[0].name, before.layers[0].name);
  assert.equal(initialDesign().motto, before.motto);
  assert.notEqual(first.layers[0].id, before.layers[0].id);
  const royal = simple();
  assert.equal(royal.motto, 'FORTIS ET FIDELIS');
  assert.equal(royal.layers.length, 1);
  assert.equal(royal.layers[0].symbol, 'lion');
  assert.equal(royal.layers[0].size, 335);
});

test('direct symbol, motto and palette links keep the simple starter and honor explicit overrides', () => {
  for (const options of [
    { initialSymbol: 'star' },
    { initialMotto: 'OUR WAY' },
    { initialPalette: 'forest' },
  ]) {
    const document = initialDesign(options);
    assert.equal(document.layers.length, 1);
    assert.equal(document.layers[0].symbol, 'initialSymbol' in options ? 'star' : 'lion');
    assert.equal(document.shape, simple().shape);
  }
  const custom = initialDesign({
    initialPreset: 'plain',
    initialPalette: 'forest',
    initialSymbol: 'star',
    initialMotto: 'OUR WAY',
  });
  assert.equal(custom.field, palettes.find((palette) => palette.id === 'forest')?.field);
  assert.equal(custom.layers[0].symbol, 'star');
  assert.equal(custom.motto, 'OUR WAY');
  assert.equal(initialDesign({ initialMotto: 'a'.repeat(200) }).motto.length, 80);
  assert.equal(initialDesign({ initialMotto: '' }).motto, '');
  const detailed = initialDesign({ initialPreset: 'twin-griffin-watch', initialMotto: 'NEW WORDS' });
  assert.equal(detailed.layers.length, presets[0].design.layers.length);
  assert.equal(detailed.motto, 'NEW WORDS');
});

test('worksheet presets stay blank and preserve their requested division', () => {
  for (const division of ['plain', 'per-pale', 'per-fess', 'quarterly', 'chevron', 'banner']) {
    const value = initialDesign({ initialPreset: division });
    assert.deepEqual(value.layers, []);
    assert.equal(value.motto, division === 'banner' ? 'YOUR MOTTO' : '');
    assert.equal(value.division, ['banner', 'chevron'].includes(division) ? 'plain' : division);
    if (division === 'chevron') assert.equal(value.ordinaries?.[0].kind, 'chevron');
  }
});

test('automatic duplicate names survive reordering, deletion, addition and save/restore', () => {
  const source = repeated();
  const before = JSON.stringify(source);
  const named = distinguishLayers(source);
  const label = labelFor('rose');
  assert.deepEqual(named.layers.map(titleOf), [label, `${label} 2`, `${label} 3`]);
  assert.equal(JSON.stringify(source), before, 'allocation must not mutate its input');
  const originalTitles = layerTitles(named);
  const reordered = distinguishLayers({ ...named, layers: [...named.layers].reverse() });
  for (const layer of reordered.layers) assert.equal(titleOf(layer), originalTitles.get(layer.id));
  const removed = distinguishLayers({ ...named, layers: named.layers.slice(1) });
  assert.deepEqual(removed.layers.map(titleOf), [`${label} 2`, `${label} 3`]);
  const added = distinguishLayers({
    ...removed,
    layers: [...removed.layers, { ...newLayer('rose'), id: 'fourth' }],
  });
  assert.equal(titleOf(added.layers[0]), `${label} 2`);
  assert.equal(titleOf(added.layers[1]), `${label} 3`);
  assert.equal(new Set(added.layers.map(titleOf)).size, 3);
  assert.deepEqual(restore(added), added);
  assert.deepEqual(distinguishLayers(added), added);
});

test('explicit names and stored ordinals take priority over new automatic labels', () => {
  const label = labelFor('rose');
  const source = repeated();
  source.layers[1].name = label;
  source.layers[2].ordinal = 2;
  const named = distinguishLayers(source);
  assert.deepEqual(named.layers.map(titleOf), [`${label} 3`, label, `${label} 2`]);
  assert.equal(named.layers[0].name, undefined);
  assert.equal(named.layers[0].ordinal, 3);
  assert.equal(named.layers[1].name, label);
  assert.deepEqual(restore(named), named);
  const collision = distinguishLayers({
    ...repeated(),
    layers: repeated().layers.map((layer) => ({ ...layer, name: 'Guardian' })),
  });
  assert.deepEqual(collision.layers.map(titleOf), ['Guardian', 'Guardian 2', 'Guardian 3']);
  const reserved = distinguishLayers({ ...repeated(), shieldName: label, mottoName: `${label} 2` });
  assert.deepEqual(reserved.layers.map(titleOf), [`${label} 3`, `${label} 4`, `${label} 5`]);
});

test('long custom duplicate labels remain bounded and Unicode-normalized collisions are resolved', () => {
  const source = repeated();
  source.layers[0].name = 'x'.repeat(nameLimit);
  source.layers[1].name = 'x'.repeat(nameLimit);
  source.layers[2].name = 'Étoile';
  source.layers.push({ ...newLayer('star'), id: 'unicode', name: 'E\u0301TOILE' });
  const named = distinguishLayers(source);
  assert.equal(named.layers[1].name!.length, nameLimit);
  assert.match(named.layers[1].name!, / 2$/);
  assert.equal(new Set(named.layers.map((layer) => nameKey(titleOf(layer)))).size, 4);
  assert.deepEqual(restore(named), named);
});

test('rename handles charges, shield and motto without changing artwork or other titles', () => {
  const original = distinguishLayers(repeated());
  const id = original.layers[1].id;
  const renamed = renameLayer(original, id, '  Northern guardian  ');
  assert.ok(renamed);
  assert.equal(renamed.layers[1].name, 'Northern guardian');
  assert.equal(renamed.layers[1].ordinal, undefined);
  assert.equal(original.layers[1].name, undefined);
  const { name: _name, ordinal: _ordinal, ...actual } = renamed.layers[1];
  const { name: _oldName, ordinal: _oldOrdinal, ...expected } = original.layers[1];
  assert.deepEqual(actual, expected);
  const shield = renameLayer(renamed, baseId, 'Family shield');
  assert.ok(shield);
  const motto = renameLayer(shield, mottoId, 'Family words');
  assert.ok(motto);
  assert.equal(layerTitles(motto).get(baseId), 'Family shield');
  assert.equal(layerTitles(motto).get(mottoId), 'Family words');
  assert.equal(motto.motto, original.motto);
  assert.deepEqual(restore(motto), motto);
  assert.strictEqual(renameLayer(motto, id, 'Northern guardian'), motto);
  assert.equal(renameLayer(motto, id, 'family SHIELD'), null);
  assert.equal(renameLayer(motto, baseId, ' FAMILY WORDS '), null);
  assert.equal(renameLayer(motto, mottoId, 'northern guardian'), null);
  assert.equal(renameLayer(motto, 'missing-layer', 'Missing'), null);
  for (const invalid of [
    '',
    '  ',
    'x'.repeat(nameLimit + 1),
    'bad\u0000name',
    'bad\nname',
    'bad\u2028name',
  ]) {
    assert.equal(renameLayer(motto, id, invalid), null, JSON.stringify(invalid));
  }
  const unicode = renameLayer(motto, id, 'Étoile');
  assert.ok(unicode);
  assert.equal(renameLayer(unicode, baseId, 'E\u0301TOILE'), null);
});

test('legacy v1 documents keep classic defaults and gain stable names when duplicates need them', () => {
  const legacy = repeated();
  assert.equal(legacy.ribbon, undefined);
  const restored = restore(legacy);
  assert.ok(restored);
  assert.equal(restored.version, 1);
  assert.equal(restored.ribbon, undefined);
  assert.equal(restored.ribbonColor, undefined);
  assert.equal(restored.ribbonText, undefined);
  assert.deepEqual(restored.layers.map(titleOf), [
    labelFor('rose'),
    `${labelFor('rose')} 2`,
    `${labelFor('rose')} 3`,
  ]);
  assert.deepEqual(restore(restored), restored);
});

test('all ribbon settings and user labels survive a project save/restore', () => {
  for (const ribbon of ribbons) {
    const document: Design = {
      ...simple(),
      ribbon: ribbon.id,
      ribbonColor: '#abc',
      ribbonText: '#123456',
      shieldName: '家族盾',
      mottoName: 'Our words',
    };
    document.layers[0].name = 'Family guardian';
    assert.deepEqual(restore(document), document, ribbon.id);
  }
});

test('new layers have unique IDs and bounded placement', () => {
  const a = newLayer('lion', -100, 1000);
  assert.equal(a.x, 0);
  assert.equal(a.y, 660);
  assert.notEqual(a.id, newLayer('lion').id);
  assert.equal(newLayer('not-a-symbol').symbol, 'lion');
  assert.equal(clamp(Number.NaN, 20, 100), 20);
});

test('project imports reject malformed identities, names, ribbons, colors and resource limits', () => {
  const valid = simple();
  for (const raw of ['', '{', 'null', '[]', ' '.repeat(100001)]) assert.equal(parseDesign(raw), null);
  for (const patch of [
    { version: 2 },
    { shape: 'unknown' },
    { division: 'unknown' },
    { field: 'url(https://example.com)' },
    { secondary: 'red' },
    { trim: '#12345' },
    { motto: 'x'.repeat(81) },
    { layers: null },
    { layers: Array.from({ length: 65 }, (_, index) => ({ ...valid.layers[0], id: `layer-${index}` })) },
    { layers: [valid.layers[0], valid.layers[0]] },
    { ribbon: 'unknown' },
    { ribbon: null },
    { ribbon: {} },
    { ribbon: 1 },
    { shieldName: 'Motto ribbon' },
    { mottoName: 'shield' },
    { shieldName: 'Étoile', mottoName: 'E\u0301TOILE' },
  ])
    assert.equal(restore({ ...valid, ...patch }), null, JSON.stringify(patch));
  for (const key of ['ribbonColor', 'ribbonText']) {
    for (const value of ['red', '#12', '#12345', '#1234567', 'url(#field)', null, 123]) {
      assert.equal(restore({ ...valid, [key]: value }), null, `${key}: ${value}`);
    }
  }
  for (const key of ['shieldName', 'mottoName']) {
    for (const value of ['', ' ', 'x'.repeat(65), null, 123, 'bad\u0000name', 'bad\nname', 'bad\u2029name']) {
      assert.equal(restore({ ...valid, [key]: value }), null, `${key}: ${JSON.stringify(value)}`);
    }
  }
  for (const patch of [
    { symbol: 'unknown' },
    { x: -1 },
    { y: 661 },
    { size: 481 },
    { size: null },
    { rotation: 361 },
    { flip: 'false' },
    { id: '<bad>' },
    { id: baseId },
    { id: mottoId },
    { color: 'red' },
    { name: '' },
    { name: ' ' },
    { name: 'x'.repeat(65) },
    { name: null },
    { name: 2 },
    { name: 'bad\nname' },
    { name: 'bad\u0000name' },
    { name: 'bad\u2028name' },
    { ordinal: 1 },
    { ordinal: 2.5 },
    { ordinal: 10000 },
    { ordinal: '2' },
    { ordinal: null },
    { name: 'Custom', ordinal: 2 },
  ])
    assert.equal(
      restore({ ...valid, layers: [{ ...valid.layers[0], ...patch }] }),
      null,
      JSON.stringify(patch),
    );
});

test('import trims valid labels, drops unknown metadata and preserves inert text', () => {
  const valid = initialDesign({ initialMotto: '<script>literal text</script>' });
  const imported = restore({
    ...valid,
    shieldName: '  Family shield  ',
    mottoName: ' Our motto ',
    unexpected: { data: 'discard' },
    layers: valid.layers.map((layer) => ({
      ...layer,
      name: '  <script>literal label</script>  ',
      onclick: 'discard',
    })),
  });
  assert.ok(imported);
  assert.equal(imported.shieldName, 'Family shield');
  assert.equal(imported.mottoName, 'Our motto');
  assert.equal(imported.layers[0].name, '<script>literal label</script>');
  assert.equal(imported.motto, valid.motto);
  assert.equal(Object.hasOwn(imported, 'unexpected'), false);
  assert.equal(Object.hasOwn(imported.layers[0], 'onclick'), false);
  assert.deepEqual(restore(imported), imported);
});
test('replacing a back layer leaves the existing front layer’s original label intact', () => {
  const layers = [
    { ...newLayer('rose'), id: 'new-back' },
    { ...newLayer('rose'), id: 'original-front' },
  ];
  const updated = distinguishLayers({ ...simple(), layers }, 'new-back');
  assert.deepEqual(updated.layers.map(titleOf), [labelFor('rose') + ' 2', labelFor('rose')]);
  assert.deepEqual(restore(updated), updated);
});

test('history distinguishes edits from reselecting an unchanged starter or reloading a project', () => {
  for (const preset of presets) {
    const doc = initialDesign({ initialPreset: preset.id });
    const copy = initialDesign({ initialPreset: preset.id });
    assert.ok(sameDesign(doc, copy, true), preset.id);
    if (doc.layers.length) assert.ok(!sameDesign(doc, copy));
    assert.ok(sameDesign(doc, parseDesign(JSON.stringify(doc))!), preset.id);
    assert.ok(!sameDesign(doc, { ...copy, motto: 'edited' }, true));
  }
  const doc = initialDesign({ initialPreset: 'angel-vigil' });
  const copy = structuredClone(doc);
  copy.achievement!.pieces.helm.x += 1;
  assert.equal(sameDesign(doc, copy), false);
  const shifted = structuredClone(doc);
  shifted.layers[1].x += 1;
  assert.equal(sameDesign(doc, shifted), false);
  assert.ok(!sameDesign(doc, { ...doc, layers: doc.layers.slice().reverse() }));
});

test('undo restores a deleted selection and unchanged actions preserve redo', () => {
  const now = initialDesign({ initialPreset: 'angel-vigil' });
  const original: Timeline = { past: [], now, future: [] };
  const selected = now.layers[0].id;
  const deleted = { ...now, layers: now.layers.slice(1) };
  const removed = recordEdit(original, deleted, selected);
  const restored = moveHistory(removed, '', true)!;
  assert.equal(restored.selected, selected);
  assert.equal(restored.history.now, now);
  assert.equal(recordEdit(restored.history, structuredClone(now), selected), restored.history);
  const redone = moveHistory(restored.history, selected, false)!;
  assert.equal(redone.selected, '');
  assert.equal(redone.history.now, deleted);
  assert.equal(moveHistory(redone.history, '', false), null);
  assert.equal(moveHistory(removed, now.layers[1].id, true)?.selected, now.layers[1].id);
  assert.equal(recordEdit(restored.history, { ...now, motto: 'New' }, selected).future.length, 0);
});

test('a first starter edit protects the prior draft in bounded session history', () => {
  const prior = initialDesign({ initialPreset: 'angel-vigil' });
  const now = initialDesign({ initialPreset: 'plain' });
  const original: Timeline = { past: [], now, future: [] };
  assert.equal(recordEdit(original, { ...now }, baseId, prior), original);
  let track = recordEdit(original, { ...now, motto: 'New' }, mottoId, prior);
  assert.equal(track.past.length, 2);
  const back = moveHistory(track, '', true)!;
  assert.equal(back.history.now, now);
  assert.equal(moveHistory(back.history, '', true)?.history.now, prior);
  assert.equal(recordEdit(original, prior, '', prior).past.length, 1);
  for (let i = 0; i < 75; i++) track = recordEdit(track, { ...now, motto: String(i) }, mottoId);
  assert.equal(track.past.length, 60);
  assert.equal(track.past[0].design.motto, '14');
});

test('redo selects a restored copy without moving the inspector during property edits', () => {
  const now = initialDesign({ initialPreset: 'angel-vigil' });
  const original = now.layers[0];
  const copy = newLayer(original.symbol);
  const added = recordEdit(
    { past: [], now, future: [] },
    { ...now, layers: [...now.layers, copy] },
    original.id,
  );
  const back = moveHistory(added, copy.id, true)!;
  assert.equal(back.selected, original.id);
  const forward = moveHistory(back.history, back.selected, false)!;
  assert.equal(forward.selected, copy.id);
  const colored = recordEdit(forward.history, { ...forward.history.now, field: '#abcdef' }, copy.id);
  const beforeColor = moveHistory(colored, copy.id, true)!;
  assert.equal(moveHistory(beforeColor.history, original.id, false)?.selected, original.id);
});
