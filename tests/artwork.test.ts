/**
 * Exercise the shared renderer with every design and art asset. Inputs are the
 * public catalogs. Assertions cover two-color field coverage, standalone markup, inline WebP transparency
 * flags, clean SVG control markup independently of embedded binary data, unique designs, research links, round trips, portable ribbon text paths and
 * bounded ribbon movement, matching selection frames and legacy import/export appearance;
 * removal of editor-only naming metadata, optional raster tint safety, and portable filters. See tests/README.md.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Artwork, catalog, Charge } from '../src/Artwork';
import { art } from '../src/art-data';
import { engravings } from '../src/engravings';
import { shields, divisions, ShieldArt } from '../src/heraldry';
import {
  initialDesign,
  presets,
  parseDesign,
  placeCharge,
  mottoId,
  recordEdit,
  moveHistory,
  type Design,
} from '../src/model';
import { Ribbon, ribbons, ribbonPosition, dragRibbon } from '../src/Ribbons';
import { createAchievement } from '../src/achievement';
import { compositions } from '../src/compositions';

function renderSvg(content: ReactElement) {
  return renderToStaticMarkup(createElement('svg', null, content));
}

test('the illustration files include alpha and a stable ID', () => {
  assert.equal(new Set(catalog.map((item) => item.id)).size, catalog.length);
  assert.deepEqual(Object.keys(art).sort(), engravings.map((item) => item.id).sort());
  for (const image of engravings) {
    const data = Buffer.from(image.src.split(',')[1], 'base64');
    assert.equal(data.toString('ascii', 8, 16), 'WEBPVP8L');
    assert.equal(data[20], 0x2f, image.id);
    // The VP8L signature is followed by 14 bits each of width and height, then alpha.
    assert.ok(data[24] & 16, image.id);
    assert.equal(data[24] & 0xe0, 0, image.id);
  }
});
test('each charge, shield and pattern renders without a service', () => {
  assert.ok(catalog.length >= 500);
  const rendered = new Set<string>();
  for (const asset of catalog) {
    assert.match(asset.id, /^[a-z0-9-]+$/);
    assert.ok(asset.note?.length >= 20, asset.id);
    assert.equal(new URL(asset.source).protocol, 'https:', asset.id);
    const design = initialDesign({ initialSymbol: asset.id });
    assert.equal(design.layers[0].symbol, asset.id);
    assert.deepEqual(parseDesign(JSON.stringify(design)), design);
    const svg = renderSvg(createElement(Charge, { id: asset.id, color: '#aa2299' }));
    assert.match(svg, /<(?:image|path|circle|polygon|ellipse|rect|line|polyline)\b/, asset.id);
    assert.doesNotMatch(
      svg.replace(/data:image\/webp;base64,[a-z0-9+/=]+/gi, ''),
      /gradient|filter=|https?:|<script|foreignObject|NaN|undefined/i,
      asset.id,
    );
    assert.ok(!rendered.has(svg), asset.id);
    rendered.add(svg);
  }
  for (const shape of shields)
    for (const division of divisions) {
      const output = renderSvg(
        createElement(ShieldArt, { ...presets[0].design, shape: shape.id, division: division.id }),
      );
      assert.ok(output.includes(shape.path));
      assert.doesNotMatch(output, /NaN|undefined|https?:/);
    }
});
test('lozengy alternates tinctures through the entire shield field', () => {
  const output = renderSvg(
    createElement(ShieldArt, {
      ...presets[0].design,
      shape: 'french',
      division: 'lozengy',
      field: '#ffffff',
      secondary: '#aa1234',
    }),
  );
  // Sample the actual rendered polygons rather than the number of generated cells.
  const diamonds = [
    ...output.matchAll(/<path d="([^"]+)" transform="translate\(([-\d.]+) ([-\d.]+)\)"/g),
  ].map((match) => {
    const numbers = match[1].match(/-?\d+(?:\.\d+)?/g)!.map(Number);
    return Array.from({ length: numbers.length / 2 }, (_, i) => [
      numbers[i * 2] + Number(match[2]),
      numbers[i * 2 + 1] + Number(match[3]),
    ]);
  });
  const painted = (x: number, y: number) =>
    diamonds.some((points) => {
      let inside = false;
      for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
        const [xi, yi] = points[i];
        const [xj, yj] = points[j];
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    });
  for (const y of [120, 240, 360, 480, 600]) {
    assert.equal(painted(181, y + 1), true, `secondary diamond at ${y}`);
    assert.equal(painted(225, y + 20), false, `primary diamond at ${y}`);
  }
  assert.equal(painted(270, 500), true, 'pattern reaches the lower French shield');
  assert.equal(painted(315, 500), false, 'lower field retains alternating primary tincture');
});

test('every preset uses internal assets and escapes motto text', () => {
  for (const preset of presets) {
    const design = initialDesign({ initialPreset: preset.id, initialMotto: '<script> & home' });
    const output = renderSvg(createElement(Artwork, { design }));
    assert.match(output, /&lt;script&gt; &amp; home/);
    assert.doesNotMatch(withoutNamespaces(output), /<script|data-editor-only|https?:|gradient/i);
  }
});

// Namespace declarations identify XML vocabularies; they never fetch external assets.
function withoutNamespaces(svg: string): string {
  return svg.replace(/ xmlns(?::\w+)?="http:\/\/www\.w3\.org\/(?:2000\/svg|1999\/xlink)"/g, '');
}

test('all 20 detailed themes render every editable layer and their chosen ribbon', () => {
  for (const preset of compositions) {
    const output = renderSvg(createElement(Artwork, { design: preset.design }));
    assert.match(output, new RegExp(`data-ribbon="${preset.design.ribbon}"`), preset.id);
    assert.ok(output.includes(preset.design.motto), preset.id);
    for (const layer of preset.design.layers) {
      assert.ok(
        output.includes(
          `translate(${layer.x} ${layer.y}) rotate(${layer.rotation}) scale(${layer.flip ? -1 : 1} 1)`,
        ),
        `${preset.id}: ${layer.name}`,
      );
    }
    assert.doesNotMatch(
      withoutNamespaces(output).replace(/data:image\/webp;base64,[a-z0-9+/=]+/gi, ''),
      /<script|foreignObject|<filter|<linearGradient|<radialGradient|\bNaN\b|undefined|https?:/i,
      preset.id,
    );
  }
});

test('all eight ribbons have genuinely distinct vector contours and portable safe lettering', () => {
  assert.deepEqual(
    ribbons.map((ribbon) => ribbon.id),
    ['classic', 'scroll', 'pennant', 'laurel', 'gothic', 'seal', 'split', 'wave'],
  );
  const contours = new Set<string>();
  for (const ribbon of ribbons) {
    const output = renderSvg(
      createElement(Ribbon, {
        style: ribbon.id,
        text: '<script> & "Honor"',
        color: '#123abc',
        textColor: '#fedcba',
      }),
    );
    assert.match(output, /&lt;script&gt; &amp; &quot;Honor&quot;/, ribbon.id);
    assert.match(output, /fill="#123abc"/, ribbon.id);
    assert.match(output, /<text[^>]*fill="#fedcba"/, ribbon.id);
    assert.doesNotMatch(
      withoutNamespaces(output),
      /<script|foreignObject|<image|<filter|<linearGradient|<radialGradient|https?:|\bNaN\b|undefined|\son\w+=/i,
      ribbon.id,
    );
    const ids = [...output.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(ids.length, 1, ribbon.id);
    const references = [...output.matchAll(/(?:href|xlink:href)="#([^"]+)"/g)].map((match) => match[1]);
    assert.ok(references.length >= 1, ribbon.id);
    assert.ok(
      references.every((reference) => ids.includes(reference)),
      ribbon.id,
    );
    const visible = output.replace(/<defs>[\s\S]*?<\/defs>/g, '');
    contours.add([...visible.matchAll(/<path[^>]*\bd="([^"]+)"/g)].map((match) => match[1]).join('|'));
  }
  assert.equal(contours.size, 8);
});

test('multiple ribbon thumbnails do not reuse local text-path IDs', () => {
  const output = renderSvg(
    createElement(
      'g',
      null,
      ...ribbons.map((ribbon) => createElement(Ribbon, { key: ribbon.id, style: ribbon.id, text: 'HONOR' })),
    ),
  );
  const ids = [...output.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, 8);
  assert.equal(new Set(ids).size, 8);
  for (const reference of output.matchAll(/(?:href|xlink:href)="#([^"]+)"/g))
    assert.ok(ids.includes(reference[1]));
});

test('legacy projects render the original classic ribbon geometry and colors', () => {
  const legacy = initialDesign({ initialPreset: 'royal-lion' });
  assert.equal(legacy.ribbon, undefined);
  const output = renderSvg(createElement(Artwork, { design: legacy }));
  assert.match(output, /data-ribbon="classic"/);
  assert.ok(output.includes('M87 542 Q300 604 513 542 L513 599 Q300 661 87 599Z'));
  assert.match(output, /fill="#ffe39b"/);
  assert.match(output, /<text[^>]*fill="#352313"/);
});

test('empty mottos hide the entire ribbon for every style', () => {
  for (const ribbon of ribbons) {
    for (const text of ['', '  \t  ']) {
      const design: Design = {
        ...initialDesign({ initialPreset: 'plain' }),
        ribbon: ribbon.id,
        motto: text,
      };
      const output = renderSvg(createElement(Artwork, { design }));
      assert.doesNotMatch(output, /data-ribbon|textPath|motto-line/, ribbon.id);
      assert.equal(renderSvg(createElement(Ribbon, { style: ribbon.id, text })), '<svg></svg>');
    }
  }
});

test('long and multilingual mottos retain finite text sizing and escaped content', () => {
  for (const ribbon of ribbons) {
    for (const text of ['A'.repeat(80), '勇气、智慧与荣耀', 'ÉTOILE & FIDÉLITÉ', '守護🌟'.repeat(15)]) {
      const output = renderSvg(createElement(Ribbon, { style: ribbon.id, text }));
      const size = Number(output.match(/font-size="([^"]+)"/)?.[1]);
      assert.ok(Number.isFinite(size) && size > 0 && size <= 29, `${ribbon.id}: ${text}`);
      assert.doesNotMatch(output, /NaN|undefined|Infinity/);
      assert.match(output, /<textPath[^>]*startOffset="50%"/);
    }
  }
});

test('saved layer labels and stable numbering never become exported visual content', () => {
  const design: Design = {
    ...initialDesign({ initialPreset: 'royal-lion' }),
    shieldName: 'PRIVATE_SHIELD_LABEL',
    mottoName: 'PRIVATE_MOTTO_LABEL',
    motto: 'VISIBLE MOTTO',
    ribbon: 'gothic',
    ribbonColor: '#2468ac',
    ribbonText: '#fedcba',
  };
  design.layers = [
    { ...design.layers[0], name: 'PRIVATE_CHARGE_LABEL' },
    { ...design.layers[0], id: 'PRIVATE_STABLE_ID', x: 160, ordinal: 314 },
  ];
  const output = renderSvg(createElement(Artwork, { design, selected: design.layers[0].id }));
  assert.match(output, /VISIBLE MOTTO/);
  assert.match(output, /fill="#2468ac"/);
  assert.match(output, /<text[^>]*fill="#fedcba"/);
  assert.doesNotMatch(output, /PRIVATE_|ordinal=|shieldName=|mottoName=|data-editor-only/);
});

test('selection aids use dual-tone contrast and remain explicitly editor-only', () => {
  const design = initialDesign({ initialPreset: 'royal-lion' });
  const output = renderSvg(createElement(Artwork, { design, selected: design.layers[0].id, grab: () => {} }));
  assert.match(output, /data-editor-only="true"/);
  assert.match(output, /stroke="#ffffff"/);
  assert.match(output, /stroke="#253d60"/);
  assert.match(output, /stroke-dasharray="6 4"/);
  const exported = renderSvg(createElement(Artwork, { design }));
  assert.doesNotMatch(exported, /data-editor-only|stroke-dasharray="6 4"/);
});

test('optional image tints round-trip, preserve originals and reject malformed values', () => {
  const original = initialDesign({ initialSymbol: engravings[0].id });
  assert.deepEqual(parseDesign(JSON.stringify(original)), original);
  assert.equal(Object.hasOwn(original.layers[0], 'tint'), false);
  for (const tint of ['#123abc', '#AbC', '#000000', '#ffffff']) {
    const design = { ...original, layers: [{ ...original.layers[0], tint }] };
    assert.deepEqual(parseDesign(JSON.stringify(design)), design);
  }
  for (const tint of [
    null,
    3,
    {},
    '',
    'red',
    '#1234',
    '#12345678',
    'url(https://example.com)',
    '#fff;opacity:0',
  ]) {
    const design = { ...original, layers: [{ ...original.layers[0], tint }] };
    assert.equal(parseDesign(JSON.stringify(design)), null, JSON.stringify(tint));
  }
  const design = { ...original, layers: [{ ...original.layers[0], tint: '#123abc' }] };
  const replaced = placeCharge(design, engravings[1].id, undefined, design.layers[0].id)!;
  assert.equal(Object.hasOwn(replaced.design.layers[0], 'tint'), false);
  assert.equal(design.layers[0].tint, '#123abc');
  assert.equal(placeCharge(design, design.layers[0].symbol, undefined, design.layers[0].id)!.design, design);
});

test('original image renders and vector colors remain unchanged without an image tint', () => {
  const asset = engravings[0];
  const output = renderSvg(createElement(Charge, { id: asset.id, color: '#123abc' }));
  assert.equal(
    output,
    `<svg><image width="100" height="100" href="${asset.src}" preserveAspectRatio="xMidYMid meet"></image></svg>`,
  );
  const vector = catalog.find((item) => !engravings.some((image) => image.id === item.id))!;
  assert.equal(
    renderSvg(createElement(Charge, { id: vector.id, color: '#123abc', tint: '#ff0000' })),
    renderSvg(createElement(Charge, { id: vector.id, color: '#123abc' })),
  );
  assert.equal(
    renderSvg(createElement(Charge, { id: asset.id, color: '#123abc', tint: 'url(https://example.com)' })),
    output,
  );
});

test('raster tints embed portable local filters and preserve alpha, shadows and highlights', () => {
  const src =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==';
  const original = initialDesign({ initialSymbol: engravings[0].id, initialMotto: '' });
  const design: Design = {
    ...original,
    uploads: [{ id: 'upload-tint', name: 'Tint example', src }],
    layers: [
      { ...original.layers[0], tint: '#00ff80' },
      { ...original.layers[0], id: 'second-image', symbol: 'upload-tint', tint: '#f00' },
    ],
  };
  assert.deepEqual(parseDesign(JSON.stringify(design)), design);
  const output = renderSvg(createElement(Artwork, { design }));
  assert.ok(output.includes(engravings[0].src));
  assert.ok(output.includes(src));
  assert.equal((output.match(/<filter /g) ?? []).length, 2);
  assert.equal((output.match(/color-interpolation-filters="sRGB"/g) ?? []).length, 2);
  assert.equal((output.match(/<feFuncA type="identity"/g) ?? []).length, 2);
  assert.match(
    output,
    /values="0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0"/,
  );
  assert.match(output, /<feFuncR type="table" tableValues="0 0 1"/);
  assert.match(output, /<feFuncG type="table" tableValues="0 1 1"/);
  assert.match(output, /<feFuncB type="table" tableValues="0 0.5019607843137255 1"/);
  assert.match(output, /<feFuncR type="table" tableValues="0 1 1"/);
  const ids = [...output.matchAll(/<filter id="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, 2);
  const refs = [...output.matchAll(/filter="url\(#([^)]+)\)"/g)].map((match) => match[1]);
  assert.deepEqual(refs, ids);
  // An opaque base64 string may contain the letters NaN. Check the exact images
  // above and scan the surrounding markup independently for invalid SVG values.
  const markup = withoutNamespaces(output).replace(engravings[0].src, '').replace(src, '');
  assert.doesNotMatch(markup, /https?:|<script|foreignObject|NaN|undefined/);
  assert.equal(design.uploads![0].src, src);
  const restored: Design = { ...design, layers: design.layers.map(({ tint: _tint, ...layer }) => layer) };
  assert.doesNotMatch(renderSvg(createElement(Artwork, { design: restored })), /<filter|filter=/);
});

test('ribbon offsets round-trip independently and preserve omitted legacy fields', () => {
  const original = initialDesign({ initialMotto: 'HONOR' });
  const legacy = parseDesign(JSON.stringify(original))!;
  assert.equal(Object.hasOwn(legacy, 'ribbonX'), false);
  assert.equal(Object.hasOwn(legacy, 'ribbonY'), false);
  for (const offsets of [{ ribbonX: 0 }, { ribbonY: -660 }, { ribbonX: 660, ribbonY: -1.25 }]) {
    const design = { ...original, ...offsets };
    assert.deepEqual(parseDesign(JSON.stringify(design)), design);
  }
  for (const key of ['ribbonX', 'ribbonY']) {
    for (const value of [661, -661, null, '12', true, {}, Infinity, NaN]) {
      assert.equal(parseDesign(JSON.stringify({ ...original, [key]: value })), null);
    }
    assert.equal(parseDesign(JSON.stringify(original).replace(/}$/, `,"${key}":1e999}`)), null);
  }
});

test('all ribbon styles preserve zero-offset appearance and stay in the true canvas in both modes', () => {
  for (const full of [false, true]) {
    for (const { id } of ribbons) {
      const design: Design = {
        ...initialDesign({ initialMotto: 'HONOR' }),
        ribbon: id,
        ...(full ? { achievement: createAchievement() } : {}),
      };
      const original = renderSvg(createElement(Artwork, { design }));
      assert.equal(
        renderSvg(createElement(Artwork, { design: { ...design, ribbonX: 0, ribbonY: 0 } })),
        original,
      );
      if (full) assert.match(original, /transform="translate\(27 47\) scale\(0.91\)"/);
      assert.equal(ribbonPosition(design).x, 0);
      assert.equal(ribbonPosition(design).y, 0);
      for (const dx of [-10000, 0, 10000]) {
        for (const dy of [-10000, 0, 10000]) {
          const moved = dragRibbon(design, dx, dy);
          const p = ribbonPosition(moved);
          assert.ok(p.left >= 0 && p.top >= 0, `${id}: top/left ${full}`);
          assert.ok(p.left + p.width <= 600 && p.top + p.height <= 660, `${id}: bottom/right ${full}`);
          assert.ok(Number.isInteger(p.x) && Number.isInteger(p.y));
          assert.equal(dragRibbon(moved, dx, dy), moved, 'further outward motion is a no-op');
        }
      }
      const moved = dragRibbon(design, 5, -100);
      assert.equal(moved.ribbonX, 5);
      assert.equal(moved.ribbonY, -100);
      assert.match(renderSvg(createElement(Artwork, { design: moved })), /transform="translate\(5 -100\)/);
    }
  }
});

test('ribbon movement starts from the clamped visible placement and ignores empty or invalid gestures', () => {
  const original = initialDesign({ initialMotto: 'HONOR' });
  assert.equal(dragRibbon(original, 0, 0), original);
  assert.equal(dragRibbon(original, 0.2, -0.2), original);
  assert.equal(dragRibbon(original, NaN, 5), original);
  assert.equal(dragRibbon(original, 5, Infinity), original);
  const blank = { ...original, motto: '   ' };
  assert.equal(dragRibbon(blank, 40, -80), blank);
  const outside = { ...original, ribbonX: 660, ribbonY: -660 };
  const visible = ribbonPosition(outside);
  const moved = dragRibbon(outside, -5, 5);
  assert.equal(moved.ribbonX, visible.x - 5);
  assert.equal(moved.ribbonY, visible.y + 5);
  assert.equal(dragRibbon(outside, 100, -100), outside);
});

test('selected mottos have matching editor-only hit regions and frames while exports remain clean', () => {
  const design = dragRibbon(initialDesign({ initialMotto: 'HONOR' }), 5, -90);
  const selected = renderSvg(createElement(Artwork, { design, selected: mottoId, grabMotto: () => {} }));
  assert.match(selected, /data-layer=":motto" class="cae-object"/);
  assert.match(selected, /data-editor-only="true"[^>]*fill="transparent" pointer-events="all"/);
  assert.match(selected, /data-editor-only="true" pointer-events="none"/);
  assert.match(selected, /stroke-dasharray="5 3"/);
  const unselected = renderSvg(createElement(Artwork, { design, grabMotto: () => {} }));
  assert.doesNotMatch(unselected, /stroke-dasharray="5 3"/);
  const exported = renderSvg(createElement(Artwork, { design, selected: mottoId }));
  assert.doesNotMatch(exported, /data-editor-only|cae-object|data-layer|stroke-dasharray/);
  assert.match(exported, /translate\(5 -90\)/);
  const clickOnly = renderSvg(createElement(Artwork, { design, selected: mottoId, editMotto: () => {} }));
  assert.match(clickOnly, /cursor:text/);
  assert.match(clickOnly, /stroke-dasharray="5 3"/);
});

test('ribbon movement participates in project undo and redo with motto selection', () => {
  const original = initialDesign({ initialMotto: 'HONOR' });
  const moved = dragRibbon(original, 5, -30);
  const history = recordEdit({ past: [], now: original, future: [] }, moved, mottoId);
  assert.equal(history.past.length, 1);
  const undone = moveHistory(history, mottoId, true)!;
  assert.deepEqual(undone.history.now, original);
  assert.equal(undone.selected, mottoId);
  const redone = moveHistory(undone.history, mottoId, false)!;
  assert.deepEqual(redone.history.now, moved);
  assert.equal(redone.selected, mottoId);
});
