/**
 * Regression checks for independent coronets, one supporter library, facing, mirroring, original exterior art and portable full-arm settings.
 * Covers twenty full-arm starters and shield-preserving outer sets, independent edits and cloning, the double-lion composition and clean render round trips.
 * Also verifies formal part routes, nonempty subject partitions, placement outside the shield and reversible frame changes.
 * Inputs: public ornament catalog, all shields, project parser and SVG renderer.
 * Outputs: Node assertions covering safe vectors, independent headgear, mounting bounds, editing and
 * complete named layer ordering, full-canvas integer snapshot dragging, single-part add/remove and shield-mode continuity; see tests/README.md for the broader export suite.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  addOrnament,
  areas,
  areaFor,
  ornamentGroups,
  chargeBounds,
  frameMode,
  createAchievement,
  removeOrnament,
  dimensions,
  maxScale,
  mountRanges,
  mirrorSupporter,
  supporters,
  clampMountOffset,
  ornaments,
  parseAchievement,
  positions,
  sets,
  shieldTransform,
  slots,
  slotId,
  toShieldPoint,
  updatePiece,
} from '../src/achievement';
import { dragOrnament, Mounted, mountTransform, Ornament } from '../src/Ornaments';
import { Artwork } from '../src/Artwork';
import {
  applyOuterSet,
  outerSets,
  matchingOuterSet,
  baseId,
  distinguishLayers,
  editOrdinary,
  initialDesign,
  layerOrder,
  layerTitles,
  mottoId,
  moveHistory,
  recordEdit,
  nameKey,
  newLayer,
  parseDesign,
  placeCharge,
  presets,
  templateSupporters,
  sameDesign,
  renameLayer,
} from '../src/model';
import { shields } from '../src/heraldry';

const render = (design: ReturnType<typeof initialDesign>) =>
  renderToStaticMarkup(createElement('svg', null, createElement(Artwork, { design })));

test('all documented originals render distinct self-contained transparent vectors', () => {
  assert.equal(ornaments.length, 56);
  assert.equal(new Set(ornaments.map((o) => o.id)).size, 56);
  const contours = new Set<string>();
  for (const o of ornaments) {
    assert.ok(o.note.length >= 30, o.id);
    assert.equal(new URL(o.source).protocol, 'https:');
    const svg = renderToStaticMarkup(
      createElement(Ornament, { kind: o.id, primary: '#ab1234', secondary: '#12abcd' }),
    );
    assert.match(svg, /^<g\b/);
    assert.match(svg, /<path\b/);
    assert.match(svg, /#ab1234/);
    assert.match(svg, /#12abcd/);
    assert.doesNotMatch(
      svg,
      /<image|href=|url\(|https?:|<script|foreignObject|filter=|gradient|NaN|Infinity|undefined/i,
      o.id,
    );
    contours.add([...svg.matchAll(/\bd="([^"]+)"/g)].map((m) => m[1]).join('|'));
  }
  assert.equal(contours.size, 56);
});

test('the shared gallery provides 18 unique subjects, each usable on either side', () => {
  assert.equal(supporters.length, 18);
  for (const item of supporters) {
    const frame = addOrnament(undefined, 'left', { kind: item.id });
    assert.equal(frame.pieces.right.visible, false);
    const pair = mirrorSupporter(frame, 'left');
    assert.equal(pair.linked, false);
    assert.deepEqual(pair.pieces.right, pair.pieces.left);
    assert.notEqual(pair.pieces.right, pair.pieces.left);
    const titles = layerTitles({ ...initialDesign(), achievement: pair });
    assert.equal(titles.get(slotId('left')), 'Supporter · ' + item.name);
    assert.equal(titles.get(slotId('right')), 'Supporter · ' + item.name + ' 2');
    assert.equal(mirrorSupporter(pair, 'right'), pair);
    assert.deepEqual(parseAchievement(pair), pair);
    assert.deepEqual(mirrorSupporter(removeOrnament(pair, 'left'), 'right'), pair);
    const turned = updatePiece(pair, 'right', { flip: true });
    assert.equal(turned.pieces.left.flip, undefined);
    assert.equal(turned.pieces.right.flip, true);
    assert.deepEqual(parseAchievement(turned), turned);
    assert.deepEqual(updatePiece(turned, 'right', { flip: false }), pair);
  }
});

test('reflecting a supporter keeps its box and does not reverse dragging or linked symmetry', () => {
  const frame = createAchievement();
  const turned = updatePiece(frame, 'left', { flip: true, scale: 85 });
  assert.ok(turned.pieces.left.flip && turned.pieces.right.flip);
  const center = (a: typeof turned, slot: 'left' | 'right') => {
    const raw = mountTransform(slot, 'heater', a.pieces[slot], a);
    const [, x, y, sx] = raw.match(/translate\(([-.\d]+) ([-.\d]+)\) scale\(([-.\d]+)/)!.map(Number);
    return [x + (dimensions.Supporters[0] / 2) * sx, y];
  };
  for (const side of ['left', 'right'] as const) {
    const plain = updatePiece(turned, side, { flip: false });
    const [x, y] = center(turned, side);
    assert.ok(Math.abs(x - center(plain, side)[0]) < 0.0001);
    const start = { ...initialDesign(), shape: 'heater', achievement: turned };
    const next = dragOrnament(start, side, 9, -7);
    const after = center(next.achievement!, side);
    assert.ok(Math.abs(after[0] - x - 9) < 0.0001);
    assert.equal(after[1], y - 7);
    assert.deepEqual(parseDesign(JSON.stringify(next)), next);
  }
  assert.equal(
    parseAchievement({
      ...frame,
      pieces: {
        ...frame.pieces,
        helm: { ...frame.pieces.helm, flip: true },
      },
    }),
    null,
  );
});

test('wreath and crest follow the remaining headgear when a part is removed', () => {
  const a = createAchievement();
  const y = (slot: 'torse' | 'crest') =>
    Number(mountTransform(slot, 'heater', a.pieces[slot], a).split(/[ )]/)[1]);
  const full = y('crest');
  a.pieces.torse.visible = false;
  assert.equal(y('crest'), full + 19);
  a.pieces.helm.visible = false;
  assert.equal(y('crest'), full + 114);
  a.pieces.torse.visible = true;
  assert.equal(y('crest'), full + 95);
  assert.equal(y('torse'), 187);
  a.pieces.crest.y = 5;
  assert.equal(y('crest'), full + 100);
});

test('all eight mounts honor visibility and disabled full-arm mode', () => {
  assert.equal(positions.length, 8);
  const design = { ...initialDesign(), achievement: createAchievement() };
  design.achievement.pieces.coronet.visible = true;
  for (const slot of positions) {
    const output = () => renderToStaticMarkup(createElement(Mounted, { slot, design, edit: () => {} }));
    assert.match(output(), new RegExp(`data-slot="${slot}"`));
    design.achievement.pieces[slot].visible = false;
    assert.equal(output(), '');
    design.achievement.pieces[slot].visible = true;
    design.achievement.enabled = false;
    assert.equal(output(), '');
    design.achievement.enabled = true;
  }
});

test('every shield keeps all mounts within canvas at scale and position extremes', () => {
  const a = createAchievement();
  for (const shape of shields)
    for (const slot of positions)
      for (const scale of [65, 100, maxScale(slot)])
        for (const x of [-50, 0, 50])
          for (const y of [-50, 0, 50]) {
            const value = mountTransform(slot, shape.id, { ...a.pieces[slot], scale, x, y });
            const match = value.match(/^translate\(([-\d.e]+) ([-\d.e]+)\) scale\(([-\d.e]+) ([-\d.e]+)\)$/);
            assert.ok(match, value);
            const [tx, ty, sx, sy] = match.slice(1).map(Number);
            const [w, h] = dimensions[slots[slot]];
            const left = Math.min(tx, tx + w * sx),
              right = Math.max(tx, tx + w * sx);
            const label = `${shape.id}/${slot}/${scale}/${x}/${y}`;
            assert.ok(left >= 2 - 1e-8 && right <= 598 + 1e-8, label);
            assert.ok(ty >= 2 - 1e-8 && ty + h * sy <= 658 + 1e-8, label);
            assert.equal(Math.sign(sx), slot === 'right' ? -1 : 1);
            assert.equal(sy, scale / 100);
          }
});

test('linked supporter edits are paired and immutable; independent edits stay local', () => {
  const a = createAchievement();
  const before = structuredClone(a);
  const paired = updatePiece(a, 'right', { kind: 'griffin', primary: '#123456', x: 23, scale: 85 });
  assert.deepEqual(paired.pieces.left, paired.pieces.right);
  assert.deepEqual(a, before);
  const independent = updatePiece({ ...paired, linked: false }, 'left', { kind: 'stag', visible: false });
  assert.equal(independent.pieces.left.kind, 'stag');
  assert.deepEqual(independent.pieces.right, paired.pieces.right);
  const crest = updatePiece(paired, 'crest', { kind: 'demi-heron' });
  assert.deepEqual(crest.pieces.left, paired.pieces.left);
});

test('untrusted invalid full-arm settings reject the whole imported project', () => {
  const invalid: unknown[] = [null, [], {}, { ...createAchievement(), enabled: 'true' }];
  for (const patch of [
    { kind: 'demi-lion' },
    { flip: 'true' },
    { primary: 'url(https://example.com)' },
    { secondary: '#fff' },
    { visible: 1 },
    { scale: 64 },
    { scale: 126 },
    { x: -661 },
    { y: 661 },
    { y: -Infinity },
    { x: NaN },
    { scale: Infinity },
  ]) {
    const a = createAchievement();
    a.linked = false;
    Object.assign(a.pieces.left, patch);
    invalid.push(a);
  }
  const missing = createAchievement() as unknown as { pieces: Record<string, unknown> };
  delete missing.pieces.crest;
  invalid.push(missing);
  const mismatched = createAchievement();
  mismatched.pieces.right.kind = 'stag';
  invalid.push(mismatched);
  const oversizedBase = createAchievement();
  oversizedBase.pieces.base.scale = maxScale('base') + 1;
  invalid.push(oversizedBase);
  for (const achievement of invalid) {
    assert.equal(parseAchievement(achievement), null);
    assert.equal(parseDesign(JSON.stringify({ ...initialDesign(), achievement })), null);
  }
});

test('sets round-trip including disabled pieces, while shield mode preserves original artwork', () => {
  const original = initialDesign({ initialPreset: 'royal-lion' });
  const originalSvg = render(original);
  for (const set of sets) {
    const achievement = createAchievement(set);
    achievement.pieces.crest.visible = false;
    const design = { ...original, achievement };
    assert.deepEqual(parseDesign(JSON.stringify(design)), design);
    assert.ok(render(design).includes(shieldTransform));
    assert.deepEqual(design.layers, original.layers);
    achievement.enabled = false;
    const loaded = parseDesign(JSON.stringify(design));
    assert.deepEqual(loaded, design);
    assert.equal(loaded?.achievement?.pieces.crest.visible, false);
    assert.equal(render(design), originalSvg);
  }
});

test('outside drops stay reachable through frame changes, save, restore and undo', () => {
  const full = { ...initialDesign(), achievement: createAchievement() };
  const point = toShieldPoint(full, 62, 66);
  const added = placeCharge(full, 'rose', point)!;
  const design = added.design;
  const charge = design.layers.find((item) => item.id === added.id)!;
  assert.ok(charge.x < 0 && charge.y < 0);
  assert.equal(charge.x, point.x);
  assert.equal(charge.y, point.y);
  const hidden = { ...design, achievement: frameMode(design, false) };
  assert.equal(hidden.achievement.keepLayout, true);
  assert.deepEqual(toShieldPoint(hidden, 62, 66), point);
  assert.ok(render(hidden).includes(shieldTransform));
  assert.deepEqual(parseDesign(JSON.stringify(hidden)), hidden);
  const reopened = { ...hidden, achievement: frameMode(hidden, true) };
  assert.deepEqual(reopened, design);
  assert.equal(render(reopened), render(design));
  const history = recordEdit({ past: [], now: hidden, future: [] }, reopened, added.id);
  assert.deepEqual(moveHistory(history, added.id, true)!.history.now, hidden);
  assert.equal(frameMode(full, false).keepLayout, undefined);
});

test('the visible canvas bounds are also enforced when loading outlying charges', () => {
  const full = { ...initialDesign(), achievement: createAchievement() };
  const { minX, maxX, minY, maxY } = chargeBounds(full);
  for (const x of [minX, maxX])
    for (const y of [minY, maxY]) {
      const placed = placeCharge(full, 'rose', { x, y })!.design;
      assert.deepEqual(parseDesign(JSON.stringify(placed)), placed);
    }
  for (const [x, y] of [
    [minX - 1, 100],
    [maxX + 1, 0],
    [0, minY - 1],
    [0, maxY + 1],
  ]) {
    const invalid = { ...full, layers: [{ ...newLayer('rose'), x, y }] };
    assert.equal(parseDesign(JSON.stringify(invalid)), null);
  }
  assert.equal(parseAchievement({ ...full.achievement, keepLayout: 'true' }), null);
});

test('pointer conversion reverses the shield transform and stays identity in shield mode', () => {
  const plain = initialDesign();
  const full = { ...plain, achievement: createAchievement() };
  for (const x of [0, 78, 300, 600])
    for (const y of [0, 100, 330, 660]) {
      const mapped = toShieldPoint(full, 111 + x * 0.63, 163 + y * 0.63);
      assert.ok(Math.abs(mapped.x - x) < 1e-9 && Math.abs(mapped.y - y) < 1e-9);
      assert.deepEqual(toShieldPoint(plain, x, y), { x, y });
      assert.deepEqual(
        toShieldPoint({ ...full, achievement: { ...full.achievement, enabled: false } }, x, y),
        { x, y },
      );
    }
});

test('each editable exterior links to its row and marks its focus frame as editor-only', () => {
  const design = { ...initialDesign(), achievement: createAchievement() };
  design.achievement.pieces.coronet.visible = true;
  for (const slot of positions) {
    const selected = slotId(slot);
    const svg = renderToStaticMarkup(createElement(Artwork, { design, selected, editSlot: () => {} }));
    assert.ok(svg.includes('data-layer="' + selected + '"'));
    assert.equal(svg.match(/data-editor-only="true"/g)?.length, 1);
    assert.match(svg, /pointer-events="none"/);
    const hidden = { ...design, achievement: updatePiece(design.achievement, slot, { visible: false }) };
    assert.doesNotMatch(
      renderToStaticMarkup(createElement(Artwork, { design: hidden, selected, editSlot: () => {} })),
      /data-editor-only/,
    );
  }
  assert.doesNotMatch(render(design), /data-editor-only|data-layer|data-slot/);
});

test('all twenty full-arm presets expose every component in top-first paint order', () => {
  const full = presets.filter((preset) => preset.design.achievement?.enabled);
  assert.equal(full.length, 20);
  for (const { design } of full) {
    const titles = layerTitles(design);
    assert.deepEqual(layerOrder(design), [
      ...(design.motto.trim() ? [mottoId] : []),
      ...(['coronet', 'crest', 'torse', 'helm', 'right', 'left'] as const).map(slotId),
      ...design.layers.map((layer) => layer.id).reverse(),
      ...(design.ordinaries ?? []).map((layer) => layer.id).reverse(),
      baseId,
      slotId('base'),
      slotId('mantle'),
    ]);
    for (const slot of positions) assert.ok(titles.has(slotId(slot)));
    assert.match(titles.get(slotId('left'))!, /^Supporter · /);
    assert.match(titles.get(slotId('right'))!, /^Supporter · /);
    assert.equal(new Set([...titles.values()].map(nameKey)).size, titles.size);
    const hidden = { ...design, achievement: updatePiece(design.achievement!, 'crest', { visible: false }) };
    assert.deepEqual(layerOrder(hidden), layerOrder(design));
    assert.deepEqual(layerTitles(hidden), titles);
  }
});

test('mounted layer names stay independent through linked edits, hidden mode and project round-trip', () => {
  const original = { ...initialDesign(), achievement: createAchievement(sets[2]) };
  const named = renameLayer(original, slotId('left'), 'Guardian of the west')!;
  assert.ok(named);
  assert.equal(named.ornamentNames?.right, undefined);
  const paired = {
    ...named,
    achievement: updatePiece(named.achievement!, 'left', { kind: 'griffin', visible: false }),
  };
  assert.equal(layerTitles(paired).get(slotId('left')), 'Guardian of the west');
  assert.equal(layerTitles(paired).get(slotId('right')), 'Supporter · Griffin');
  assert.deepEqual(parseDesign(JSON.stringify(paired)), paired);
  const shield = { ...paired, achievement: { ...paired.achievement, enabled: false } };
  assert.ok(!layerOrder(shield).some((id) => id.startsWith(':ornament:')));
  assert.ok(!layerTitles(shield).has(slotId('left')));
  assert.deepEqual(parseDesign(JSON.stringify(shield)), shield);
  assert.equal(renameLayer(shield, baseId, 'Guardian of the west'), null);
  const restored = { ...shield, achievement: { ...shield.achievement, enabled: true } };
  assert.equal(layerTitles(restored).get(slotId('left')), 'Guardian of the west');
  assert.equal('ornamentNames' in original, false);
});

test('ornament names reject unsafe imports and resolve collisions with symbol names', () => {
  const original = { ...initialDesign(), achievement: createAchievement() };
  for (const ornamentNames of [
    null,
    [],
    { unknown: 'Name' },
    { left: '' },
    { left: 'x'.repeat(65) },
    { left: 'Shield' },
    { left: 'One', right: ' one ' },
    { left: 42 },
  ]) {
    assert.equal(parseDesign(JSON.stringify({ ...original, ornamentNames })), null);
  }
  const named = renameLayer(original, slotId('helm'), 'My helm')!;
  assert.equal(renameLayer(named, slotId('crest'), 'my helm'), null);
  const symbol = { ...newLayer('lion'), name: 'My helm' };
  const unique = distinguishLayers({ ...named, layers: [symbol] });
  assert.notEqual(layerTitles(unique).get(symbol.id), 'My helm');
  const automatic = { ...original, layers: [{ ...symbol, name: 'Great helm' }] };
  const titles = layerTitles(automatic);
  assert.equal(new Set([...titles.values()].map(nameKey)).size, titles.size);
  assert.deepEqual(parseDesign(JSON.stringify(unique)), unique);
  assert.equal(layerOrder({ ...original, motto: '   ' }).includes(mottoId), false);
});

test('adding to blank or disabled arms shows only the chosen mount and preserves hidden settings', () => {
  for (const slot of positions) {
    const original = { ...createAchievement(), enabled: false };
    original.pieces.base.x = 17;
    const before = structuredClone(original);
    for (const source of [undefined, original]) {
      const added = addOrnament(source, slot, { primary: '#123456' });
      assert.equal(added.enabled, true);
      assert.equal(added.linked, false);
      assert.equal(added.pieces[slot].primary, '#123456');
      for (const other of positions) {
        assert.equal(added.pieces[other].visible, other === slot);
        if (source && other !== slot)
          assert.deepEqual(added.pieces[other], { ...source.pieces[other], visible: false });
      }
      assert.deepEqual(parseAchievement(added), added);
    }
    assert.deepEqual(original, before);
    const restored = { ...original, enabled: true };
    assert.deepEqual(restored.pieces, before.pieces);
  }
});

test('removing each ornament preserves its settings, other mounts and portable hidden rows', () => {
  for (const slot of positions) {
    const original = createAchievement();
    original.pieces[slot].visible = true;
    const before = structuredClone(original);
    const removed = removeOrnament(original, slot);
    assert.equal(removed.enabled, original.enabled);
    assert.equal(removed.linked, slot === 'left' || slot === 'right' ? false : original.linked);
    for (const other of positions)
      assert.deepEqual(
        removed.pieces[other],
        other === slot ? { ...before.pieces[other], visible: false } : before.pieces[other],
      );
    assert.deepEqual(original, before);
    assert.deepEqual(parseAchievement(removed), removed);
    const project = { ...initialDesign(), achievement: removed };
    assert.ok(layerOrder(project).includes(slotId(slot)));
    const restored = addOrnament(removed, slot, {});
    assert.deepEqual(restored.pieces, before.pieces);
  }
});

test('choosing a style in active full arms preserves the existing linked editing behavior', () => {
  const original = createAchievement();
  const added = addOrnament(original, 'left', { kind: 'griffin' });
  assert.equal(added.linked, true);
  assert.deepEqual(added.pieces.left, added.pieces.right);
  assert.equal(added.pieces.left.kind, 'griffin');
  assert.deepEqual(added.pieces.helm, original.pieces.helm);
});

test('all eight exterior parts opt into drag handling only on the interactive canvas', () => {
  const design = { ...initialDesign(), achievement: createAchievement() };
  design.achievement.pieces.coronet.visible = true;
  const svg = renderToStaticMarkup(createElement(Artwork, { design, grabSlot: () => {} }));
  const mounts = [...svg.matchAll(/<g [^>]*data-slot="([^"]+)"[^>]*>/g)];
  assert.equal(mounts.length, positions.length);
  for (const slot of positions) {
    const group = mounts.find(([, name]) => name === slot)?.[0] ?? '';
    assert.match(group, /class="cae-object"/);
    assert.ok(group.includes(`data-layer="${slotId(slot)}"`));
  }
  assert.doesNotMatch(render(design), /cae-object|data-slot/);
});

test('dragging uses root-canvas directions, linked inset semantics and immutable gesture snapshots', () => {
  const start = { ...initialDesign(), achievement: createAchievement() };
  start.achievement.pieces.coronet.visible = true;
  const before = structuredClone(start);
  for (const slot of positions) {
    const next = dragOrnament(start, slot, 8, 7);
    assert.equal(next.achievement!.pieces[slot].x, slot === 'right' ? -8 : 8);
    assert.equal(next.achievement!.pieces[slot].y, 7);
    assert.equal(next.layers, start.layers);
    assert.deepEqual({ ...next, achievement: start.achievement }, start);
    if (slot === 'left' || slot === 'right')
      assert.deepEqual(next.achievement!.pieces.left, next.achievement!.pieces.right);
    for (const other of positions) {
      if (other === slot || (['left', 'right'].includes(slot) && ['left', 'right'].includes(other))) continue;
      assert.equal(next.achievement!.pieces[other], start.achievement.pieces[other]);
    }
    const final = dragOrnament(start, slot, 12, 11);
    assert.equal(final.achievement!.pieces[slot].x, slot === 'right' ? -12 : 12);
    assert.equal(final.achievement!.pieces[slot].y, 11);
  }
  const fractional = dragOrnament(start, 'helm', 3.5823, -11.2727).achievement!.pieces.helm;
  assert.equal(fractional.x, 4);
  assert.equal(fractional.y, -11);
  assert.deepEqual(start, before);
});

test('each independently added mount drags without revealing or changing other pieces', () => {
  for (const slot of positions) {
    const start = { ...initialDesign(), achievement: addOrnament(undefined, slot, {}) };
    const next = dragOrnament(start, slot, -6, 9);
    assert.notEqual(next, start);
    for (const other of positions) {
      if (other !== slot) assert.equal(next.achievement!.pieces[other], start.achievement.pieces[other]);
    }
    assert.deepEqual(parseDesign(JSON.stringify(next)), next);
  }
});

test('drag bounds cover the canvas and move immediately inward from legacy clamped mounts', () => {
  const start = { ...initialDesign(), achievement: createAchievement() };
  start.achievement.pieces.coronet.visible = true;
  start.achievement.linked = false;
  start.achievement.pieces.left.x = -50;
  start.achievement.pieces.right.x = -50;
  start.achievement.pieces.crest.y = -50;
  const coordinates = (design: typeof start, slot: (typeof positions)[number]) =>
    mountTransform(slot, design.shape, design.achievement.pieces[slot], design.achievement)
      .match(/^translate\(([-\d.e]+) ([-\d.e]+)\)/)!
      .slice(1)
      .map(Number);
  for (const [slot, dx, dy] of [
    ['left', 1, 0],
    ['right', -1, 0],
    ['crest', 0, 1],
  ] as const) {
    const before = coordinates(start, slot);
    const next = dragOrnament(start, slot, dx, dy) as typeof start;
    assert.deepEqual(coordinates(next, slot), [before[0] + dx, before[1] + dy]);
    assert.equal(dragOrnament(start, slot, -dx, -dy), start);
  }
  for (const shape of shields)
    for (const slot of positions)
      for (const sign of [-1, 1]) {
        const source = { ...start, shape: shape.id };
        const next = dragOrnament(source, slot, sign * 10000, sign * 10000);
        const part = next.achievement!.pieces[slot];
        const bounds = mountRanges(slot, source.shape, part, source.achievement);
        assert.equal(
          clampMountOffset(part.x, bounds.x),
          bounds.x[sign * (slot === 'right' ? -1 : 1) < 0 ? 'min' : 'max'],
        );
        assert.equal(clampMountOffset(part.y, bounds.y), bounds.y[sign < 0 ? 'min' : 'max']);
        const [tx, ty] = coordinates(next as typeof start, slot);
        const [w, h] = dimensions[slots[slot]];
        assert.ok((slot === 'right' ? tx - w : tx) >= 2);
        assert.ok((slot === 'right' ? tx : tx + w) <= 598);
        assert.ok(ty >= 2 && ty + h <= 658);
      }
});

test('disabled, hidden, invalid and unchanged drags preserve design identity', () => {
  const blank = initialDesign();
  assert.equal(dragOrnament(blank, 'left', 10, 10), blank);
  const start = { ...blank, achievement: createAchievement() };
  for (const [dx, dy] of [
    [0, 0],
    [NaN, 5],
    [5, Infinity],
  ])
    assert.equal(dragOrnament(start, 'left', dx, dy), start);
  assert.equal(dragOrnament(start, 'unknown' as (typeof positions)[number], 10, 10), start);
  start.achievement.pieces.left.visible = false;
  assert.equal(dragOrnament(start, 'left', 10, 10), start);
  start.achievement.enabled = false;
  assert.equal(dragOrnament(start, 'crest', 10, 10), start);
});

test('dragged ornaments round-trip, export cleanly and undo and redo as one snapshot', () => {
  const start = { ...initialDesign(), achievement: createAchievement() };
  const next = dragOrnament(start, 'helm', 17, 23);
  const selected = slotId('helm');
  const history = recordEdit({ past: [], now: start, future: [] }, next, selected);
  assert.equal(history.past.length, 1);
  const undone = moveHistory(history, selected, true)!;
  assert.equal(undone.history.now, start);
  assert.equal(moveHistory(undone.history, selected, false)!.history.now, next);
  assert.deepEqual(parseDesign(JSON.stringify(next)), next);
  assert.notEqual(render(start), render(next));
  assert.doesNotMatch(render(next), /cae-object|data-editor-only|data-layer|data-slot|cursor=/);
  const interactive = renderToStaticMarkup(
    createElement(Mounted, {
      slot: 'helm',
      design: next,
      grab: () => {},
    }),
  );
  assert.match(interactive, /class="cae-object"/);
  assert.match(interactive, /data-layer=":ornament:helm"/);
  const mount = Mounted({ slot: 'helm', design: next, edit: () => {}, grab: () => {} })!;
  assert.equal(mount.props.onClick, undefined);
  assert.equal(typeof mount.props.onPointerDown, 'function');
  assert.equal(typeof Mounted({ slot: 'helm', design: next, edit: () => {} })!.props.onClick, 'function');
});

test('every mount reaches all safe canvas edges at each size, shape and headgear arrangement', () => {
  for (const shape of shields)
    for (const slot of positions)
      for (const scale of [65, 100, maxScale(slot)])
        for (const headgear of [true, false]) {
          const achievement = createAchievement();
          achievement.linked = false;
          achievement.pieces.helm.visible = headgear;
          achievement.pieces.torse.visible = headgear;
          const piece = { ...achievement.pieces[slot], scale };
          achievement.pieces[slot] = piece;
          // The selected helm/torse must remain visible to exercise pointer movement.
          piece.visible = true;
          const start = { ...initialDesign(), shape: shape.id, achievement };
          const ranges = mountRanges(slot, shape.id, piece, achievement);
          for (const sign of [-1, 1]) {
            const next = dragOrnament(start, slot, sign * 10000, sign * 10000);
            const moved = next.achievement!.pieces[slot];
            const horizontalEnd = sign * (slot === 'right' ? -1 : 1) < 0 ? 'min' : 'max';
            assert.equal(clampMountOffset(moved.x, ranges.x), ranges.x[horizontalEnd]);
            assert.equal(clampMountOffset(moved.y, ranges.y), ranges.y[sign < 0 ? 'min' : 'max']);
            assert.ok(Number.isInteger(moved.x) && Number.isInteger(moved.y));
            const [tx, ty, sx, sy] = mountTransform(slot, shape.id, moved, achievement)
              .match(/^translate\(([-\d.e]+) ([-\d.e]+)\) scale\(([-\d.e]+) ([-\d.e]+)\)$/)!
              .slice(1)
              .map(Number);
            const [w, h] = dimensions[slots[slot]];
            const edge = sign < 0 ? Math.min(tx, tx + w * sx) : Math.max(tx, tx + w * sx);
            assert.ok(Math.abs(edge - (sign < 0 ? 2 : 598)) < 1e-8);
            assert.ok(Math.abs((sign < 0 ? ty : ty + h * sy) - (sign < 0 ? 2 : 658)) < 1e-8);
            assert.deepEqual(parseDesign(JSON.stringify(next)), next);
            const inward = dragOrnament(next, slot, -sign * 2, -sign * 2);
            assert.notEqual(
              mountTransform(slot, shape.id, inward.achievement!.pieces[slot], achievement),
              mountTransform(slot, shape.id, moved, achievement),
            );
          }
        }
});

test('linked full-canvas motion reflects both sides and retains old offsets on import', () => {
  for (const shape of shields)
    for (const slot of ['left', 'right'] as const) {
      const start = { ...initialDesign(), shape: shape.id, achievement: createAchievement() };
      for (const sign of [-1, 1]) {
        const next = dragOrnament(start, slot, sign * 10000, sign * 10000);
        assert.deepEqual(next.achievement!.pieces.left, next.achievement!.pieces.right);
        assert.deepEqual(
          mountRanges('left', shape.id, next.achievement!.pieces.left, next.achievement),
          mountRanges('right', shape.id, next.achievement!.pieces.right, next.achievement),
        );
        assert.deepEqual(parseDesign(JSON.stringify(next)), next);
      }
    }
  const legacy = createAchievement();
  for (const slot of positions) Object.assign(legacy.pieces[slot], { x: -50, y: 50 });
  assert.deepEqual(parseAchievement(legacy), legacy);
  const ranges = mountRanges('base', 'heater', { ...legacy.pieces.base, scale: maxScale('base') }, legacy);
  assert.equal(clampMountOffset(-50, ranges.x), ranges.x.min);
});

test('formal part navigation routes every mounting position exactly once', () => {
  assert.deepEqual(Object.keys(areas), [
    'Helm',
    'Crest',
    'Coronet',
    'Torse',
    'Mantling',
    'Supporters',
    'Compartment',
    'Outer sets',
  ]);
  assert.deepEqual(areas['Outer sets'], []);
  const routed = Object.values(areas).flat();
  assert.deepEqual([...routed].sort(), [...positions].sort());
  assert.equal(new Set(routed).size, positions.length);
  for (const slot of positions) {
    assert.ok((areas[areaFor(slot)] as readonly string[]).includes(slot));
    assert.ok(ornaments.some((item) => item.category === slots[slot]));
  }
  assert.equal(areaFor('left'), 'Supporters');
  assert.equal(areaFor('right'), 'Supporters');
  assert.equal(sets.length, 4);
});

test('subject filters partition all supporter and crest originals without empty or duplicate entries', () => {
  for (const [category, groups] of Object.entries(ornamentGroups)) {
    const expected = ornaments.filter((item) => item.category === category).map((item) => item.id);
    const members = Object.values(groups).flat();
    assert.deepEqual([...members].sort(), [...expected].sort(), category);
    assert.equal(new Set(members).size, members.length, category);
    for (const [name, ids] of Object.entries(groups)) {
      assert.ok(ids.length > 0, category + ': ' + name);
      assert.equal(new Set(ids).size, ids.length, name);
    }
  }
  assert.equal(Object.values(ornamentGroups.Supporters).flat().length, 18);
  assert.equal(Object.values(ornamentGroups.Crests).flat().length, 13);
  assert.deepEqual(Object.keys(ornamentGroups), ['Supporters', 'Crests']);
});

// Keep the old four identities stable without coupling the expanded collection to its labels.
const legacyFullArms = ['harbor-watch', 'forest-pact', 'citadel-oath', 'angel-vigil'];
const fullArmStarters = () => presets.filter(({ design }) => design.achievement?.enabled);

test('full-arm expansion keeps four legacy recipes and exposes every used supporter in Templates', () => {
  assert.deepEqual(
    sets.map(({ id }) => id),
    legacyFullArms,
  );
  const full = fullArmStarters();
  assert.equal(full.length, 20);
  assert.equal(full.filter(({ id }) => !legacyFullArms.includes(id)).length, 16);
  for (const id of legacyFullArms)
    assert.ok(
      full.some((preset) => preset.id === id),
      id,
    );
  const used = new Set(
    full.flatMap(({ design }) =>
      (['left', 'right'] as const)
        .filter((side) => design.achievement!.pieces[side].visible)
        .map((side) => design.achievement!.pieces[side].kind),
    ),
  );
  assert.equal(used.size, 18);
  assert.equal(new Set(templateSupporters).size, templateSupporters.length);
  assert.deepEqual([...templateSupporters].sort(), [...used].sort());
  assert.deepEqual([...used].sort(), supporters.map(({ id }) => id).sort());
});

test('all twenty outer sets exactly match their full-arm exterior, including the four legacy themes', () => {
  const full = fullArmStarters();
  assert.equal(outerSets.length, 20);
  assert.equal(new Set(outerSets.map(({ id }) => id)).size, 20);
  assert.deepEqual(
    outerSets.map(({ id, name }) => ({ id, name })),
    full.map(({ id, name }) => ({ id, name })),
  );
  for (const preset of full) {
    const set = outerSets.find(({ id }) => id === preset.id)!;
    assert.deepEqual(set.achievement, preset.design.achievement, preset.id);
    assert.equal(matchingOuterSet(initialDesign({ initialPreset: preset.id })), preset.id);
  }
});

const customizedShield = () => {
  const design = initialDesign({ initialPreset: 'valour-and-rest' });
  return {
    ...design,
    shape: 'heater',
    division: 'quarterly',
    field: '#123ABC',
    secondary: '#ABC123',
    trim: '#543210',
    motto: 'MY OWN MOTTO',
    shieldName: 'Personal shield',
    mottoName: 'Personal motto',
    ribbonX: 7,
    ribbonY: -8,
    uploads: [
      {
        id: 'upload-outer-test',
        name: 'Personal image',
        src: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==',
      },
    ],
    layers: [
      {
        ...newLayer('rose'),
        id: 'my-rose',
        name: 'Custom rose',
        group: 'Personal group',
        x: 250,
        y: 240,
        size: 73,
        rotation: 23,
        flip: true,
      },
      {
        ...newLayer('upload-outer-test'),
        id: 'my-upload',
        name: 'Custom image',
        group: 'Personal group',
        x: 340,
        y: 310,
        size: 82,
        rotation: -17,
      },
    ],
  };
};

const shieldContents = ({ achievement: _achievement, ...shield }: ReturnType<typeof initialDesign>) => shield;

test('applying every outer set preserves custom shield content and remains portable across switches', () => {
  const original = customizedShield();
  assert.ok(original.ordinaries?.length, 'fixture includes editable geometry');
  assert.deepEqual(parseDesign(JSON.stringify(original)), original);
  const saved = JSON.stringify(original);
  for (const set of outerSets) {
    const applied = applyOuterSet(original, set.id);
    assert.deepEqual(shieldContents(applied), shieldContents(original), set.id);
    assert.deepEqual(applied.achievement, set.achievement, set.id);
    assert.equal(matchingOuterSet(applied), set.id);
    assert.deepEqual(parseDesign(JSON.stringify(applied)), applied, set.id);
    const other = outerSets.find(({ id }) => id !== set.id)!;
    const switched = applyOuterSet(applied, other.id);
    assert.deepEqual(shieldContents(switched), shieldContents(original), set.id);
    assert.equal(matchingOuterSet(switched), other.id);
  }
  assert.equal(JSON.stringify(original), saved);
  assert.strictEqual(applyOuterSet(original, 'missing-outer-set'), original);
});

test('outer-set applications isolate every mount from other instances and template data', () => {
  const catalogSnapshot = JSON.stringify({ outerSets, presets });
  for (const { id } of outerSets) {
    const first = applyOuterSet(customizedShield(), id);
    const second = applyOuterSet(customizedShield(), id);
    const snapshot = JSON.stringify(second);
    assert.notStrictEqual(first.achievement, second.achievement);
    assert.notStrictEqual(first.achievement!.pieces, second.achievement!.pieces);
    for (const slot of positions) {
      assert.notStrictEqual(first.achievement!.pieces[slot], second.achievement!.pieces[slot]);
      first.achievement!.pieces[slot].primary = '#654321';
      first.achievement!.pieces[slot].visible = !first.achievement!.pieces[slot].visible;
    }
    assert.equal(matchingOuterSet(first), undefined);
    assert.equal(JSON.stringify(second), snapshot, id);
    assert.equal(JSON.stringify({ outerSets, presets }), catalogSnapshot, id);
  }
});

test('outer sets apply to legacy and hidden projects and support undo and redo', () => {
  const { achievement: _achievement, ...legacy } = customizedShield();
  const hidden = { ...legacy, achievement: { ...createAchievement(), enabled: false } };
  assert.equal(matchingOuterSet(legacy), undefined);
  assert.equal(matchingOuterSet(hidden), undefined);
  for (const original of [legacy, hidden]) {
    for (const { id } of outerSets) {
      const applied = applyOuterSet(original, id);
      assert.equal(applied.achievement!.enabled, true);
      assert.deepEqual(shieldContents(applied), shieldContents(original));
      assert.deepEqual(parseDesign(JSON.stringify(applied)), applied);
      const history = recordEdit({ past: [], now: original, future: [] }, applied, 'my-rose');
      const undone = moveHistory(history, 'my-rose', true)!;
      assert.deepEqual(undone.history.now, original);
      assert.equal(undone.selected, 'my-rose');
      const redone = moveHistory(undone.history, undone.selected, false)!;
      assert.deepEqual(redone.history.now, applied);
      assert.equal(redone.selected, 'my-rose');
    }
  }
});

test('every full-arm starter exposes separately editable shield, figures, geometry, mounts and motto', () => {
  for (const preset of fullArmStarters()) {
    const design = initialDesign({ initialPreset: preset.id });
    const saved = JSON.stringify(design);
    assert.equal(design.achievement!.linked, false, preset.id);
    assert.ok(design.layers.length, preset.id);
    assert.ok(design.motto.trim(), preset.id);
    if (!legacyFullArms.includes(preset.id)) assert.ok(design.ordinaries?.length, preset.id);
    for (const slot of positions) {
      const before = design.achievement!.pieces[slot];
      const changed = updatePiece(design.achievement!, slot, {
        primary: '#123ABC',
        visible: !before.visible,
      });
      assert.equal(changed.pieces[slot].primary, '#123ABC');
      assert.equal(changed.pieces[slot].visible, !before.visible);
      for (const other of positions.filter((value) => value !== slot))
        assert.deepEqual(
          changed.pieces[other],
          design.achievement!.pieces[other],
          `${preset.id}: ${slot}/${other}`,
        );
      assert.deepEqual(parseDesign(JSON.stringify({ ...design, achievement: changed })), {
        ...design,
        achievement: changed,
      });
    }
    for (const ordinary of design.ordinaries ?? []) {
      const changed = editOrdinary(design, ordinary.id, { color: '#123ABC', visible: false });
      assert.deepEqual(changed.layers, design.layers);
      assert.deepEqual(changed.achievement, design.achievement);
      assert.equal(changed.motto, design.motto);
      assert.equal(changed.field, design.field);
      assert.deepEqual(
        changed.ordinaries!.filter((item) => item.id !== ordinary.id),
        design.ordinaries!.filter((item) => item.id !== ordinary.id),
      );
      assert.deepEqual(parseDesign(JSON.stringify(changed)), changed);
      assert.equal(layerTitles(changed).get(ordinary.id), layerTitles(design).get(ordinary.id));
    }
    for (const layer of design.layers) {
      const changed = {
        ...design,
        layers: design.layers.map((item) =>
          item.id === layer.id ? { ...item, color: '#123ABC', flip: !item.flip, size: item.size - 1 } : item,
        ),
      };
      assert.deepEqual(
        changed.layers.filter((item) => item.id !== layer.id),
        design.layers.filter((item) => item.id !== layer.id),
      );
      assert.deepEqual(parseDesign(JSON.stringify(changed)), changed);
    }
    for (const id of layerOrder(design)) {
      assert.ok(layerTitles(design).has(id), `${preset.id}: missing row ${id}`);
      const renamed = renameLayer(design, id, 'Independently editable')!;
      assert.ok(renamed, `${preset.id}: rename ${id}`);
      assert.equal(layerTitles(renamed).get(id), 'Independently editable');
      for (const [other, title] of layerTitles(design))
        if (other !== id) assert.equal(layerTitles(renamed).get(other), title);
      assert.deepEqual(parseDesign(JSON.stringify(renamed)), renamed);
    }
    const changedField = { ...design, field: '#123ABC' };
    assert.deepEqual(parseDesign(JSON.stringify(changedField)), changedField);
    const changedMotto = { ...design, motto: 'A SEPARATE MOTTO' };
    assert.deepEqual(parseDesign(JSON.stringify(changedMotto)), changedMotto);
    assert.equal(JSON.stringify(design), saved, `${preset.id}: edits mutated the source`);
  }
});

test('opening and editing each full-arm template cannot mutate another instance or starter', () => {
  const catalogSnapshot = JSON.stringify(presets);
  for (const preset of fullArmStarters()) {
    const first = initialDesign({ initialPreset: preset.id });
    const second = initialDesign({ initialPreset: preset.id });
    const secondSnapshot = JSON.stringify(second);
    assert.notStrictEqual(first.achievement, second.achievement);
    for (const slot of positions) {
      assert.notStrictEqual(first.achievement!.pieces[slot], second.achievement!.pieces[slot]);
      first.achievement!.pieces[slot].primary = '#123ABC';
      first.achievement!.pieces[slot].visible = false;
    }
    for (const layer of first.layers) {
      layer.color = '#123ABC';
      layer.name = 'Edited locally';
    }
    for (const ordinary of first.ordinaries ?? []) {
      ordinary.color = '#123ABC';
      ordinary.visible = false;
    }
    first.field = '#123ABC';
    first.motto = 'EDITED LOCALLY';
    assert.equal(JSON.stringify(second), secondSnapshot, preset.id);
    assert.equal(JSON.stringify(presets), catalogSnapshot, preset.id);
    assert.ok(sameDesign(initialDesign({ initialPreset: preset.id }), second, true), preset.id);
  }
});

test('every full-arm starter renders clean portable artwork with all editable parts', () => {
  for (const preset of fullArmStarters()) {
    const design = initialDesign({ initialPreset: preset.id });
    const restored = parseDesign(JSON.stringify(design))!;
    assert.deepEqual(restored, design, preset.id);
    const svg = render(design);
    assert.equal(render(restored), svg, preset.id);
    assert.match(svg, /<path\b/);
    assert.match(svg, /<textPath\b/);
    // Valid encoded WebP bytes can include the letters "NaN". Check numeric
    // output in the SVG itself, keeping the markup and all attributes in scope.
    assert.doesNotMatch(
      svg.replace(/data:image\/webp;base64,[A-Za-z0-9+\/=]+/g, 'embedded'),
      /data-editor-only|data-layer|data-slot|<script|<foreignObject|NaN|Infinity|undefined/,
    );
    for (const layer of design.layers) {
      assert.notEqual(
        render({ ...design, layers: design.layers.filter((item) => item.id !== layer.id) }),
        svg,
        `${preset.id}: invisible figure ${layer.id}`,
      );
    }
    for (const ordinary of design.ordinaries ?? []) {
      if (ordinary.visible)
        assert.notEqual(
          render(editOrdinary(design, ordinary.id, { visible: false })),
          svg,
          `${preset.id}: invisible geometry ${ordinary.id}`,
        );
    }
    for (const slot of positions) {
      if (design.achievement!.pieces[slot].visible)
        assert.notEqual(
          render({ ...design, achievement: updatePiece(design.achievement!, slot, { visible: false }) }),
          svg,
          `${preset.id}: invisible mount ${slot}`,
        );
    }
    assert.notEqual(render({ ...design, motto: '' }), svg);
  }
});

test('Valour and Rest preserves the two lion poses, dimensions and layered composition', () => {
  const preset = presets.find(({ id }) => id === 'valour-and-rest');
  assert.ok(preset);
  const design = initialDesign({ initialPreset: preset.id });
  assert.equal(design.shape, 'heater');
  assert.equal(design.division, 'per-fess');
  assert.equal(design.line, 'wavy');
  assert.equal(design.field, '#FFF8E5');
  assert.equal(design.secondary, '#16355D');
  assert.equal(design.trim, '#172C44');
  assert.equal(design.fur, 'ermine');
  assert.equal(design.furColor, '#1B324B');
  assert.equal(design.furBase, '#FFF8E5');
  assert.deepEqual(
    design.layers.map(({ symbol, x, y, size, rotation, color, flip, name }) => ({
      symbol,
      x,
      y,
      size,
      rotation,
      color,
      flip,
      name,
    })),
    [
      {
        symbol: 'lion-passant-profile',
        x: 300,
        y: 193,
        size: 216,
        rotation: 0,
        color: '#F9C646',
        flip: false,
        name: 'Lion in motion',
      },
      {
        symbol: 'lion-couchant',
        x: 300,
        y: 384,
        size: 226,
        rotation: 0,
        color: '#F9C646',
        flip: false,
        name: 'Lion at rest',
      },
    ],
  );
  assert.equal(design.motto, 'VALOUR AND REST');
  assert.equal(design.ribbon, 'gothic');
  assert.equal(design.ribbonColor, '#16355D');
  assert.equal(design.ribbonText, '#FFF8E5');
  assert.equal(design.ordinaries?.length, 1);
  assert.deepEqual(
    design.ordinaries!.map(({ kind, color, visible, width }) => ({ kind, color, visible, width })),
    [{ kind: 'bordure', color: '#E9B546', visible: true, width: 73 }],
  );
  const expected = {
    left: 'lion',
    right: 'lion',
    mantle: 'slashed',
    helm: 'barred',
    torse: 'torse-broad',
    coronet: 'fleur-coronet',
    crest: 'phoenix-crest',
    base: 'wall',
  };
  for (const slot of positions) {
    const piece = design.achievement!.pieces[slot];
    assert.equal(piece.kind, expected[slot], slot);
    assert.equal(piece.visible, true, slot);
    assert.equal(piece.scale, 100, slot);
    assert.equal(piece.x, 0, slot);
    assert.equal(piece.y, 0, slot);
  }
  assert.equal(design.achievement!.linked, false);
});
