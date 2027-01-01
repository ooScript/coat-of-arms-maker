/**
 * Verifies independent coronet migration, original asset dispatch and gallery coverage.
 * Inputs: current catalog and legacy seven-slot achievements. Outputs: node assertions
 * for portable state and transparent vector rendering; see tests/README.md.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  createAchievement,
  parseAchievement,
  addOrnament,
  ornaments,
  ornamentGroups,
  sets,
  mountGeometry,
} from '../src/achievement';
import { RegalArt, regalKinds } from '../src/RegalArt';

test('legacy achievements preserve crest and mount positions with hidden coronet', () => {
  const original = createAchievement();
  const old = JSON.parse(JSON.stringify(original));
  delete old.pieces.coronet;
  const restored = parseAchievement(old)!;
  assert.ok(restored);
  assert.equal(restored.pieces.coronet.visible, false);
  assert.deepEqual(restored.pieces.crest, old.pieces.crest);
  assert.deepEqual(
    mountGeometry('crest', 'heater', restored.pieces.crest, restored),
    mountGeometry('crest', 'heater', original.pieces.crest, original),
  );
  old.pieces.coronet = { kind: 'ducal-coronet' };
  assert.equal(parseAchievement(old), null);
});

test('coronet and crest are independent editable portable parts', () => {
  const original = createAchievement();
  const withCrown = addOrnament(original, 'coronet', { kind: 'naval-coronet' });
  assert.deepEqual(withCrown.pieces.crest, original.pieces.crest);
  assert.equal(withCrown.pieces.coronet.visible, true);
  assert.deepEqual(parseAchievement(withCrown), withCrown);
  assert.equal(ornaments.filter((o) => o.category === 'Coronets').length, 8);
  assert.equal(ornaments.filter((o) => o.category === 'Torse').length, 5);
});

test('each template supporter is in the unfiltered catalog and one subject group', () => {
  for (const set of sets)
    for (const kind of [set.left, set.right]) {
      assert.ok(ornaments.some((o) => o.id === kind && o.category === 'Supporters'));
      assert.equal(
        Object.values(ornamentGroups.Supporters).filter((ids) => (ids as readonly string[]).includes(kind))
          .length,
        1,
      );
    }
});

test('new vector artwork has distinct geometry, editable tinctures and no external dependencies', () => {
  const rendered = regalKinds.map((kind) =>
    renderToStaticMarkup(createElement(RegalArt, { kind, primary: '#ab1234', secondary: '#12abcd' })),
  );
  for (const svg of rendered) {
    assert.match(svg, /#ab1234/);
    assert.match(svg, /#12abcd/);
    assert.doesNotMatch(svg, /<image|<filter|<linearGradient|<radialGradient|href=/);
  }
  assert.equal(new Set(rendered).size, regalKinds.length);
});
