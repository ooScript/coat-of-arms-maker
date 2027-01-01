/**
 * Exercise the independent field, geometry and paired-charge workflows.
 * Inputs are old projects, curated templates, artwork records and malformed settings.
 * Outputs are round-trip, rendering, reference and undo assertions. See tests/README.md.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement as h } from 'react';
import { renderToStaticMarkup as render } from 'react-dom/server';
import {
  addOrdinary,
  editOrdinary,
  initialDesign,
  parseDesign,
  layerTitles,
  layerOrder,
  baseId,
  maxOrdinaries,
  renameLayer,
  recordEdit,
  moveHistory,
  pairedFigures,
  placePair,
  type Design,
} from '../src/model';
import { Artwork } from '../src/Artwork';
import { browseCharges } from '../src/catalog';
import {
  ShieldArt,
  shields,
  partitions,
  patterns,
  lines,
  furs,
  furColors,
  ordinaries,
} from '../src/heraldry';
import { findParts } from '../src/PartsLibrary';

const blank = initialDesign({ initialPreset: 'plain' });
const roundTrip = (d: unknown) => parseDesign(JSON.stringify(d));
const divided: Design = {
  ...blank,
  division: 'per-saltire',
  line: 'embattled',
  fur: 'ermine',
  furBase: '#FFFFFF',
  furColor: '#19191A',
};
const layered = addOrdinary(addOrdinary(divided, 'fess')!, 'bordure')!;

test('old projects lift geometric fields into one layer, preserving color and placement across edits', () => {
  for (const kind of ['fess', 'pale', 'base', 'chief', 'cross', 'saltire', 'bend', 'chevron']) {
    const old = { ...blank, division: kind, secondary: '#B234CA' };
    const opened = roundTrip(old)!;
    assert.equal(opened.division, 'plain');
    assert.equal(opened.ordinaries?.length, 1);
    const band = opened.ordinaries![0];
    assert.equal(band.kind, kind);
    assert.equal(band.color, old.secondary);
    assert.equal(band.width, 100);
    assert.deepEqual(roundTrip(opened), opened);
    const change = { ...opened, division: 'per-pale', line: 'indented' };
    assert.deepEqual(roundTrip(change)?.ordinaries, opened.ordinaries);
    assert.deepEqual(editOrdinary(change, band.id, 'remove'), {
      ...blank,
      secondary: old.secondary,
      division: 'per-pale',
      line: 'indented',
    });
  }
});

test('band edits preserve divided field and fur through naming, width, ordering, hiding and undo', () => {
  const [band, border] = layered.ordinaries!;
  assert.deepEqual(layerOrder(layered), [border.id, band.id, baseId]);
  const raised = editOrdinary(layered, band.id, 'raise');
  assert.deepEqual(layerOrder(raised), [band.id, border.id, baseId]);
  assert.deepEqual(editOrdinary(raised, band.id, 'lower'), layered);
  const hidden = editOrdinary(raised, band.id, { width: 83, visible: false, color: '#B12C39' });
  const renamed = renameLayer(hidden, band.id, 'Watch band')!;
  assert.equal(layerTitles(renamed).get(band.id), 'Watch band');
  assert.equal(renameLayer(renamed, band.id, 'Shield'), null);
  assert.deepEqual(roundTrip(renamed), renamed);
  const removed = editOrdinary(renamed, band.id, 'remove');
  const history = recordEdit({ past: [], future: [], now: renamed }, removed, band.id);
  const undo = moveHistory(history, '', true)!;
  assert.deepEqual(undo.history.now, renamed);
  assert.equal(undo.selected, band.id);
  assert.deepEqual(moveHistory(undo.history, undo.selected, false)?.history.now, removed);
  assert.deepEqual(editOrdinary(removed, border.id, 'remove'), divided);
  assert.equal(layered.ordinaries![0].width, 100);
});

test('untrusted custom fills and layer metadata cannot survive project validation', () => {
  for (const edit of [
    { line: 'bogus' },
    { division: 'plain' },
    { fur: 'unknown' },
    { furColor: undefined },
    { furBase: 'url(#bad)' },
    { tertiary: 12 },
    { ordinaries: null },
    { ordinaries: [...layered.ordinaries!, ...layered.ordinaries!] },
    { division: 'chief', line: undefined },
  ]) {
    assert.equal(roundTrip({ ...layered, ...edit }), null, JSON.stringify(edit));
  }
  for (const change of [
    { visible: 2 },
    { width: 151 },
    { width: 49 },
    { name: 'Shield' },
    { id: 'layer-1' },
    { color: 'url(https://invalid)' },
    { kind: 'per-pall' },
  ]) {
    assert.equal(roundTrip({ ...divided, ordinaries: [{ ...layered.ordinaries![0], ...change }] }), null);
  }
  let d = blank;
  for (let i = 0; i < maxOrdinaries; i++) d = addOrdinary(d, 'pale')!;
  assert.equal(addOrdinary(d, 'pale'), null);
  assert.equal(new Set(layerTitles(d).values()).size, maxOrdinaries + 2);
  assert.deepEqual(roundTrip(d), d);
});

test('every division, line and fur fits each outline and has a documented, searchable name', () => {
  for (const item of [...partitions, ...patterns, ...lines, ...furs, ...ordinaries]) {
    assert.match(item.source, /^https:\/\//);
    assert.ok(item.note.trim());
    assert.ok(
      findParts(item.name).some((hit) => hit.choice === item.id && hit.tab === 'Field'),
      item.name,
    );
  }
  for (const { id: shape } of shields) {
    for (const { id: division } of partitions)
      for (const { id: line } of lines) {
        const d = { ...layered, shape, division, line, tertiary: '#FFAB18' };
        const svg = render(h('svg', null, h(ShieldArt, d)));
        assert.match(svg, /clip-path=/);
        assert.doesNotMatch(svg, /undefined|NaN|Infinity|data-editor-only/);
        if (division.startsWith('per-pall')) assert.match(svg, /#FFAB18/);
        assert.deepEqual(roundTrip(d), d);
      }
    for (const { id: fur } of furs) {
      const [furBase, furColor] = furColors(fur);
      const svg = render(h('svg', null, h(ShieldArt, { ...layered, shape, fur, furBase, furColor })));
      assert.match(svg, /<pattern/);
      assert.ok(svg.includes(furColor));
    }
  }
});

test('standalone renders omit selection strokes and scope multiple pattern and clipping references', () => {
  const selected = layered.ordinaries![1].id;
  const ui = render(h('svg', null, h(Artwork, { design: layered, selected, selectOrdinary: () => {} })));
  assert.ok(ui.includes('data-editor-only="true"') && ui.includes(selected));
  const svg = render(h('svg', null, h(Artwork, { design: layered }), h(Artwork, { design: layered })));
  assert.doesNotMatch(svg, /data-editor-only|data-layer|cursor:|stroke-dasharray/);
  const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const ref of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(ref[1]));
});

test('paired shield figures preserve both drawings and leave the current exterior untouched', () => {
  const original = initialDesign({ initialPreset: 'forest-pact' });
  assert.equal(pairedFigures.length, 9);
  for (const preset of pairedFigures) {
    const next = placePair(original, preset.id)!;
    assert.deepEqual(next.achievement, original.achievement);
    assert.equal(next.layers.length, original.layers.length + 2);
    for (const [i, layer] of next.layers.slice(-2).entries()) {
      assert.equal(layer.symbol, preset.pair[i].symbol);
      assert.equal(layer.flip, preset.pair[i].flip);
      assert.notEqual(layer.id, preset.pair[i].id);
    }
    assert.deepEqual(roundTrip(next), next);
  }
  assert.equal(
    placePair({ ...blank, layers: Array(63).fill(original.layers[0]) }, pairedFigures[0].id),
    null,
  );
});

test('pose shortcuts return full figures with everyday and formal posture search', () => {
  const lookup = (s: string) => browseCharges(s, '', 'All', 'All').matches.map((i) => i.id);
  assert.equal(lookup('lion poses').length, 8);
  for (const term of ['lion', 'eagle', 'horse', 'stag', 'wolf', 'bear', 'dragon', 'griffin']) {
    assert.ok(lookup(term + ' poses').length >= 2, term);
    assert.ok(!lookup(term + ' poses').some((id) => id.includes('head')));
  }
  assert.deepEqual(lookup('sleeping lion'), ['lion-dormant']);
  assert.deepEqual(lookup('lion sejant'), lookup('sitting lion'));
  assert.ok(lookup('walking wolf').includes('wolf-passant'));
});
