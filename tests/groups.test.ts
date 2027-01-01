/**
 * Verifies immutable group edits, raster tints, rigid transforms within mode-aware drawing bounds, mirroring, Unicode-safe labels and project round-trips.
 * Inputs are small portable symbol documents; outputs are Node assertions consumed
 * by the public editor test command. See tests/README.md.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { illustrations, vectorArtwork } from '../src/catalog';
import { chargeBounds, createAchievement } from '../src/achievement';
import {
  initialDesign,
  layerTitles,
  newLayer,
  parseDesign,
  renameLayer,
  titleOf,
  type Design,
} from '../src/model';
import {
  duplicateMembers,
  groupLayers,
  memberIds,
  renameGroup,
  reorderMembers,
  setImageTint,
  transformMembers,
  ungroupLayers,
} from '../src/groups';
const fixture = (): Design => ({
  ...initialDesign(),
  layers: ['a', 'b', 'c', 'd'].map((id, i) => ({
    ...newLayer('rose'),
    id,
    name: 'Rose ' + id,
    x: 180 + i * 60,
    y: 250,
    size: 80,
  })),
});
test('grouping coalesces members, expands existing groups and retains custom names', () => {
  const original = fixture();
  const grouped = groupLayers(original, ['a', 'c']);
  assert.deepEqual(
    grouped.layers.map((l) => l.id),
    ['b', 'a', 'c', 'd'],
  );
  assert.deepEqual(memberIds(grouped, 'a'), ['a', 'c']);
  assert.equal(grouped.layers.find((l) => l.id === 'a')?.name, 'Rose a');
  assert.ok(original.layers.every((l) => !l.group));
  const regrouped = groupLayers(grouped, ['a', 'd']);
  assert.deepEqual(memberIds(regrouped, 'a'), ['a', 'c', 'd']);
  assert.ok(ungroupLayers(regrouped, regrouped.layers[1].group!).layers.every((l) => !l.group));
});
test('names trim and reject case-insensitive collisions without merging groups', () => {
  const one = groupLayers(fixture(), ['a', 'b']);
  const two = groupLayers(one, ['c', 'd']);
  assert.equal(renameGroup(two, 'Group 2', ' GROUP '), null);
  const renamed = renameGroup(two, 'Group', '  Supporters  ')!;
  assert.equal(renamed.layers[0].group, 'Supporters');
  assert.equal(renamed.layers[1].group, 'Supporters');
  assert.equal(renameGroup(two, 'Group', 'x'.repeat(65)), null);
});
test('move clamps the whole group at the edge without changing spacing', () => {
  const grouped = groupLayers(fixture(), ['a', 'b']);
  const moved = transformMembers(grouped, 'a', { x: -100 });
  assert.equal(moved.layers[0].x, 0);
  assert.equal(moved.layers[1].x, 60);
  assert.strictEqual(moved.layers[2], grouped.layers[2]);
});
test('scale and rotation preserve the common centroid and relative geometry', () => {
  const grouped = groupLayers(fixture(), ['a', 'b']);
  const scaled = transformMembers(grouped, 'a', { size: 160 });
  assert.deepEqual(
    scaled.layers.slice(0, 2).map((l) => l.x),
    [150, 270],
  );
  assert.deepEqual(
    scaled.layers.slice(0, 2).map((l) => l.size),
    [160, 160],
  );
  const rotated = transformMembers(grouped, 'a', { rotation: 90 });
  assert.ok(rotated.layers.slice(0, 2).every((l) => Math.abs(l.x - 210) < 0.001));
  assert.deepEqual(
    rotated.layers.slice(0, 2).map((l) => l.y),
    [220, 280],
  );
});
test('stack operations cross adjacent groups as complete units', () => {
  const grouped = groupLayers(groupLayers(fixture(), ['a', 'b']), ['c', 'd']);
  const reordered = reorderMembers(grouped, 'a', 1);
  assert.deepEqual(
    reordered.layers.map((l) => l.id),
    ['c', 'd', 'a', 'b'],
  );
  assert.strictEqual(reorderMembers(reordered, 'a', 1), reordered);
});
test('duplication makes an independent named group and enforces the layer cap', () => {
  const grouped = groupLayers(fixture(), ['a', 'b']);
  const copy = duplicateMembers(grouped, 'a')!;
  assert.equal(copy.design.layers.length, 6);
  assert.deepEqual(
    memberIds(copy.design, copy.selected),
    copy.design.layers.slice(4).map((l) => l.id),
  );
  assert.equal(copy.design.layers[4].group, 'Group 2');
  assert.equal(copy.design.layers[4].name, 'Rose a 2');
  const full = {
    ...grouped,
    layers: [...grouped.layers, ...Array.from({ length: 59 }, () => newLayer('rose'))],
  };
  assert.equal(duplicateMembers(full, 'a'), null);
});

test('duplicating long Unicode group names preserves valid characters and independent groups', () => {
  const grouped = groupLayers(fixture(), ['a', 'b']);
  const name = 'a'.repeat(61) + '🌹b';
  const renamed = renameGroup(grouped, 'Group', name)!;
  const first = duplicateMembers(renamed, 'a')!;
  const second = duplicateMembers(first.design, 'a')!;
  assert.equal(first.design.layers[4].group, 'a'.repeat(61) + ' 2');
  assert.equal(second.design.layers[6].group, 'a'.repeat(61) + ' 3');
  assert.equal(second.design.layers[0].group, name);
  assert.deepEqual(
    memberIds(second.design, first.selected),
    first.design.layers.slice(4).map((l) => l.id),
  );
  assert.deepEqual(
    memberIds(second.design, second.selected),
    second.design.layers.slice(6).map((l) => l.id),
  );
  assert.deepEqual(parseDesign(JSON.stringify(second.design)), second.design);
});

test('group mirroring reflects positions and rotations while preserving member identities', () => {
  const original = fixture();
  original.layers[0] = { ...original.layers[0], x: 140, y: 180, rotation: 35, flip: false };
  original.layers[1] = { ...original.layers[1], x: 300, y: 310, rotation: -70, flip: true };
  const grouped = groupLayers(original, ['a', 'b']);
  const mirrored = transformMembers(grouped, 'a', { flip: true });
  assert.deepEqual(
    mirrored.layers.slice(0, 2).map(({ id, x, y, rotation, flip }) => ({ id, x, y, rotation, flip })),
    [
      { id: 'a', x: 300, y: 180, rotation: -35, flip: true },
      { id: 'b', x: 140, y: 310, rotation: 70, flip: false },
    ],
  );
  assert.deepEqual(
    mirrored.layers.slice(0, 2).map((l) => [l.name, l.size, l.group]),
    grouped.layers.slice(0, 2).map((l) => [l.name, l.size, l.group]),
  );
  assert.strictEqual(mirrored.layers[2], grouped.layers[2]);
  assert.deepEqual(transformMembers(mirrored, 'a', { flip: false }), grouped);
  assert.deepEqual(transformMembers(mirrored, 'a', { flip: true }), mirrored);
});

test('renaming a group and an individual member preserves separate visible labels through parsing', () => {
  const grouped = groupLayers(fixture(), ['a', 'b']);
  const renamed = renameGroup(grouped, 'Group', '  Heraldic roses  ')!;
  assert.deepEqual([...layerTitles(renamed)], [...layerTitles(grouped)]);
  const memberRenamed = renameLayer(renamed, 'a', 'Northern rose')!;
  assert.equal(memberRenamed.layers[0].group, 'Heraldic roses');
  assert.equal(memberRenamed.layers[1].group, 'Heraldic roses');
  assert.equal(titleOf(memberRenamed.layers[0]), 'Northern rose');
  assert.equal(titleOf(memberRenamed.layers[1]), 'Rose b');
  const restored = parseDesign(JSON.stringify(memberRenamed));
  assert.ok(restored);
  assert.deepEqual([...layerTitles(restored)], [...layerTitles(memberRenamed)]);
  assert.deepEqual(memberIds(restored, 'a'), ['a', 'b']);
  assert.deepEqual(
    restored.layers.slice(0, 2).map((l) => l.group),
    ['Heraldic roses', 'Heraldic roses'],
  );
  assert.deepEqual([...layerTitles(ungroupLayers(restored, 'Heraldic roses'))], [...layerTitles(restored)]);
});

test('import strips orphan group membership without discarding the member or its custom label', () => {
  const original = groupLayers(fixture(), ['a', 'b']);
  original.layers[2] = { ...original.layers[2], group: 'Unpaired' };
  const restored = parseDesign(JSON.stringify(original));
  assert.ok(restored);
  assert.equal(restored.layers.length, original.layers.length);
  assert.deepEqual(memberIds(restored, 'a'), ['a', 'b']);
  assert.deepEqual(restored.layers[2], fixture().layers[2]);
  assert.equal(Object.hasOwn(restored.layers[2], 'group'), false);
  const missingPartner = { ...original, layers: original.layers.filter((l) => l.id !== 'b') };
  const repaired = parseDesign(JSON.stringify(missingPartner));
  assert.ok(repaired);
  assert.ok(repaired.layers.every((l) => !Object.hasOwn(l, 'group')));
  assert.equal(titleOf(repaired.layers[0]), 'Rose a');
});

test('saved groups retain membership, stack order, transforms and independent copied names', () => {
  let design = groupLayers(fixture(), ['a', 'b']);
  design = renameGroup(design, 'Group', 'Rose pair')!;
  design = transformMembers(design, 'a', { size: 120 });
  design = transformMembers(design, 'a', { rotation: 30 });
  design = transformMembers(design, 'a', { flip: true });
  design = reorderMembers(design, 'a', 1);
  const copied = duplicateMembers(design, 'a')!;
  const restored = parseDesign(JSON.stringify(copied.design));
  assert.ok(restored);
  assert.deepEqual(restored, copied.design);
  assert.deepEqual(memberIds(restored, 'a'), ['a', 'b']);
  assert.equal(memberIds(restored, copied.selected).length, 2);
  assert.equal(restored.layers.find((l) => l.id === copied.selected)?.group, 'Rose pair 2');
  assert.deepEqual(parseDesign(JSON.stringify(restored)), restored);
});

test('group rename and import reject embedded control and line-separator characters', () => {
  const grouped = groupLayers(fixture(), ['a', 'b']);
  for (const control of [
    '\u0000',
    '\u0009',
    '\u000a',
    '\u000d',
    '\u001f',
    '\u007f',
    '\u0085',
    '\u2028',
    '\u2029',
  ]) {
    const name = `Rose${control}pair`;
    assert.equal(renameGroup(grouped, 'Group', name), null, JSON.stringify(name));
    const invalid = { ...grouped, layers: grouped.layers.map((l) => (l.group ? { ...l, group: name } : l)) };
    assert.equal(parseDesign(JSON.stringify(invalid)), null, JSON.stringify(name));
  }
  assert.equal(renameGroup(grouped, 'Group', ' \t\n '), null);
  assert.equal(
    renameGroup(grouped, 'Group', 'Roses & lilies — 北方')?.layers[0].group,
    'Roses & lilies — 北方',
  );
});

const rasterFixture = (): Design => {
  const design = fixture();
  const image = illustrations.keys().next().value!;
  const vector = vectorArtwork.keys().next().value!;
  return {
    ...design,
    uploads: [
      {
        id: 'upload-color',
        name: 'Personal image',
        src: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==',
      },
    ],
    layers: design.layers.map((layer, index) => ({
      ...layer,
      symbol: [image, 'upload-color', vector, image][index],
    })),
  };
};

test('single image tint edits preserve geometry and return the original snapshot for no-ops', () => {
  const original = rasterFixture();
  const edited = setImageTint(original, 'a', '#369');
  assert.deepEqual(edited.layers[0], { ...original.layers[0], tint: '#369' });
  assert.equal(Object.hasOwn(original.layers[0], 'tint'), false);
  for (let i = 1; i < original.layers.length; i++) assert.strictEqual(edited.layers[i], original.layers[i]);
  assert.strictEqual(edited.uploads, original.uploads);
  assert.strictEqual(setImageTint(edited, 'a', '#369'), edited);
  assert.strictEqual(setImageTint(original, 'missing', '#369'), original);
  assert.strictEqual(setImageTint(original, 'c', '#369'), original);
  assert.strictEqual(setImageTint(original, 'a'), original);
  assert.strictEqual(setImageTint(original, 'a', 'url(https://example.com)'), original);
  const reset = setImageTint(edited, 'a');
  assert.deepEqual(reset, original);
  assert.equal(Object.hasOwn(reset.layers[0], 'tint'), false);
  assert.deepEqual(parseDesign(JSON.stringify(edited)), edited);
});

test('mixed groups tint only raster members and duplicated groups retain independent color edits', () => {
  const original = groupLayers(rasterFixture(), ['a', 'b', 'c']);
  const edited = setImageTint(original, 'c', '#12abef');
  for (const layer of original.layers) {
    const actual = edited.layers.find((item) => item.id === layer.id)!;
    if (layer.id === 'a' || layer.id === 'b') assert.deepEqual(actual, { ...layer, tint: '#12abef' });
    else assert.strictEqual(actual, layer);
  }
  assert.deepEqual(setImageTint(edited, 'b'), original);
  assert.strictEqual(setImageTint(edited, 'a', '#12abef'), edited);
  const duplicated = duplicateMembers(edited, 'a')!;
  const copies = duplicated.design.layers.slice(original.layers.length);
  assert.deepEqual(
    copies.map((layer) => layer.tint),
    ['#12abef', '#12abef', undefined],
  );
  assert.equal(Object.hasOwn(copies[2], 'tint'), false);
  const reset = setImageTint(duplicated.design, duplicated.selected);
  assert.ok(reset.layers.slice(original.layers.length).every((layer) => !Object.hasOwn(layer, 'tint')));
  for (let i = 0; i < original.layers.length; i++)
    assert.strictEqual(reset.layers[i], duplicated.design.layers[i]);
  assert.deepEqual(parseDesign(JSON.stringify(reset)), reset);
  assert.ok(original.layers.every((layer) => !Object.hasOwn(layer, 'tint')));
});

const fullFixture = (): Design => ({ ...fixture(), achievement: createAchievement() });

test('single charges reach every drawing edge in shield and full-arms modes', () => {
  for (const original of [fixture(), fullFixture()]) {
    const { minX, minY, maxX, maxY } = chargeBounds(original);
    const left = transformMembers(original, 'a', { x: minX - 100, y: minY - 100 });
    assert.deepEqual([left.layers[0].x, left.layers[0].y], [minX, minY]);
    const right = transformMembers(left, 'a', { x: maxX + 100, y: maxY + 100 });
    assert.deepEqual([right.layers[0].x, right.layers[0].y], [maxX, maxY]);
    assert.strictEqual(right.layers[1], original.layers[1]);
    assert.deepEqual(parseDesign(JSON.stringify(left)), left);
    assert.deepEqual(parseDesign(JSON.stringify(right)), right);
  }
});

test('full-arms groups move to all drawing edges while preserving spacing', () => {
  const grouped = groupLayers(fullFixture(), ['a', 'b']);
  const { minX, minY, maxX, maxY } = chargeBounds(grouped);
  const upper = transformMembers(grouped, 'a', { x: minX - 100, y: minY - 100 });
  assert.deepEqual(
    upper.layers.slice(0, 2).map((l) => [l.x, l.y]),
    [[minX, minY], [minX + 60, minY]],
  );
  const lower = transformMembers(upper, 'a', { x: maxX + 100, y: maxY + 100 });
  assert.deepEqual(
    lower.layers.slice(0, 2).map((l) => [l.x, l.y]),
    [[maxX - 60, maxY], [maxX, maxY]],
  );
  assert.strictEqual(lower.layers[2], grouped.layers[2]);
  assert.deepEqual(parseDesign(JSON.stringify(lower)), lower);
});

test('full-arms groups rotate and scale outside the shield and reject rotation beyond the drawing', () => {
  const original = fullFixture();
  const { minX, minY } = chargeBounds(original);
  original.layers[0] = { ...original.layers[0], x: minX + 60, y: minY + 100 };
  original.layers[1] = { ...original.layers[1], x: minX + 120, y: minY + 100 };
  const grouped = groupLayers(original, ['a', 'b']);
  const scaled = transformMembers(grouped, 'a', { size: 320 });
  assert.deepEqual(scaled.layers.slice(0, 2).map((l) => l.x), [minX, minX + 180]);
  assert.deepEqual(scaled.layers.slice(0, 2).map((l) => l.size), [240, 240]);
  const rotated = transformMembers(grouped, 'a', { rotation: 90 });
  assert.ok(rotated.layers.slice(0, 2).every((l) => Math.abs(l.x - (minX + 90)) < 0.00001));
  assert.deepEqual(rotated.layers.slice(0, 2).map((l) => l.y), [minY + 70, minY + 130]);
  assert.deepEqual(parseDesign(JSON.stringify(rotated)), rotated);
  const edge = transformMembers(grouped, 'a', { y: minY });
  assert.strictEqual(transformMembers(edge, 'a', { rotation: 90 }), edge);
});

test('full-arms duplication preserves group geometry at drawing boundaries', () => {
  const grouped = groupLayers(fullFixture(), ['a', 'b']);
  const { minX, minY, maxX, maxY } = chargeBounds(grouped);
  for (const input of [{ x: minX, y: minY }, { x: maxX, y: maxY }]) {
    const moved = transformMembers(grouped, 'a', input);
    const copied = duplicateMembers(moved, 'a')!;
    const copies = copied.design.layers.slice(4);
    assert.equal(copies[1].x - copies[0].x, 60);
    assert.ok(copies.every((l) => l.x >= minX && l.x <= maxX && l.y >= minY && l.y <= maxY));
    assert.equal(copies[0].x - moved.layers[0].x, input.x === minX ? 22 : 0);
    assert.deepEqual(parseDesign(JSON.stringify(copied.design)), copied.design);
  }
  const single = transformMembers(fullFixture(), 'a', { x: maxX, y: maxY });
  const copied = duplicateMembers(single, 'a')!;
  assert.deepEqual([copied.design.layers[4].x, copied.design.layers[4].y], [maxX, maxY]);
});

test('non-finite transform inputs leave single charges and groups unchanged', () => {
  for (const original of [fixture(), fullFixture(), groupLayers(fullFixture(), ['a', 'b'])]) {
    for (const key of ['x', 'y', 'size', 'rotation']) {
      for (const value of [NaN, Infinity, -Infinity]) {
        assert.strictEqual(transformMembers(original, 'a', { [key]: value }), original);
      }
    }
    assert.strictEqual(transformMembers(original, 'missing', { x: 0 }), original);
  }
});
