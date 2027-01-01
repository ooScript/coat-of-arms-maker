/**
 * Exercises local raster placement, project boundaries and rejection before browser decoding.
 * Inputs are a tiny transparent PNG, malformed metadata and oversized files; outputs
 * are Node assertions for portable upload budgets, render embedding and backward compatibility. See README.md.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { crc32 } from 'node:zlib';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Artwork } from '../src/Artwork';
import { createAchievement } from '../src/achievement';
import { addUpload, isUpload, maxProjectBytes, parseUploads, readUpload, type Upload } from '../src/uploads';
import { distinguishLayers, initialDesign, newLayer, parseDesign, placeCharge, titleOf } from '../src/model';
const src =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==';
const image = (id = 'upload-test'): Upload => ({ id, name: 'My image', src });
const restore = (value: unknown) => parseDesign(JSON.stringify(value));

test('uploaded assets and layers round-trip without changing original projects', () => {
  const old = initialDesign();
  assert.deepEqual(restore(old), old);
  const next = addUpload(old, image());
  assert.equal(old.uploads, undefined);
  assert.equal(next.layers.length, old.layers.length);
  next.layers = [{ ...newLayer('upload-test'), name: 'My image' }];
  assert.deepEqual(restore(next), next);
  assert.equal(titleOf(newLayer('upload-test')), 'Uploaded image');
  assert.equal(newLayer('upload-test').symbol, 'upload-test');
  assert.equal(newLayer('upload-<script>').symbol, 'lion');
  assert.equal(restore({ ...next, uploads: [] }), null);
});

test('portable sources reject remote URLs, SVG, MIME spoofing and malformed containers', () => {
  for (const bad of [
    'https://example.com/a.png',
    'data:image/svg+xml;base64,PHN2Zz4=',
    src.replace('image/png', 'image/webp'),
    src.slice(0, -4),
    'data:image/png;base64,aGVsbG8=',
  ]) {
    assert.equal(parseUploads([{ ...image(), src: bad }]), null);
  }
  const bytes = Buffer.from(src.split(',')[1], 'base64');
  bytes.writeUInt32BE(50_000, 16);
  assert.equal(
    parseUploads([{ ...image(), src: 'data:image/png;base64,' + bytes.toString('base64') }]),
    null,
  );
});

test('metadata is bounded, deduplicated and copied through an explicit allowlist', () => {
  assert.equal(isUpload('upload-'), false);
  assert.equal(isUpload('upload-' + 'a'.repeat(65)), false);
  for (const bad of [
    { ...image(), name: '\nhello' },
    { ...image(), name: 'line\u2028separator' },
    { ...image(), name: 'paragraph\u2029separator' },
    { ...image(), name: 'control\u0085character' },
    { ...image(), name: ' ' },
    { ...image(), name: 'a'.repeat(65) },
    { ...image(), id: 'lion' },
  ])
    assert.equal(parseUploads([bad]), null);
  assert.equal(parseUploads([image(), image()]), null);
  assert.equal(parseUploads(Array.from({ length: 13 }, (_, i) => image('upload-' + i))), null);
  assert.deepEqual(parseUploads([{ ...image(), remote: 'ignored' }]), [image()]);
  assert.throws(() => addUpload({ ...initialDesign(), uploads: [image()] }, image()), /12 valid/);
  assert.equal(restore({ ...initialDesign(), uploads: [{ ...image(), name: 5 }] }), null);
  assert.equal(parseDesign(' '.repeat(maxProjectBytes + 1)), null);
});

test('files are rejected before invoking browser decoding for unsupported or huge inputs', async () => {
  await assert.rejects(
    readUpload(new File(['<svg/>'], 'image.svg', { type: 'image/svg+xml' })),
    /valid, still/,
  );
  await assert.rejects(
    readUpload(new File([new Uint8Array(8_000_001)], 'huge.png', { type: 'image/png' })),
    /smaller than 8 MB/,
  );
  await assert.rejects(
    readUpload(new File([Buffer.from(src.split(',')[1], 'base64')], 'spoof.jpg', { type: 'image/jpeg' })),
    /valid, still/,
  );
  const bytes = Buffer.from(src.split(',')[1], 'base64');
  bytes.writeUInt32BE(50_000, 16);
  await assert.rejects(readUpload(new File([bytes], 'bomb.png', { type: 'image/png' })), /20 megapixels/);
});

test('browser conversion caps the longest edge, keeps aspect ratio and closes the bitmap', async () => {
  const oldBitmap = globalThis.createImageBitmap;
  const oldDocument = globalThis.document;
  let closed = false;
  const canvas = {
    width: 0,
    height: 0,
    getContext: () => ({
      drawImage: (...args: unknown[]) => assert.deepEqual(args.slice(1), [0, 0, 1024, 512]),
    }),
    toDataURL: (mime: string, quality: number) => {
      assert.equal(mime, 'image/webp');
      assert.equal(quality, 0.9);
      return src;
    },
  };
  Object.assign(globalThis, {
    createImageBitmap: async () => ({
      width: 2048,
      height: 1024,
      close: () => {
        closed = true;
      },
    }),
    document: { createElement: () => canvas },
  });
  try {
    const result = await readUpload(
      new File([Buffer.from(src.split(',')[1], 'base64')], 'My\u2028 shield\u2029.png', {
        type: 'image/png',
      }),
    );
    assert.equal(result.name, 'My shield');
    assert.equal(isUpload(result.id), true);
    assert.equal(result.src, src);
    assert.equal(closed, true);
    assert.throws(
      () => addUpload({ ...initialDesign(), motto: 'x'.repeat(maxProjectBytes) }, image()),
      /project is full/,
    );
  } finally {
    Object.assign(globalThis, { createImageBitmap: oldBitmap, document: oldDocument });
  }
});

test('unnamed upload duplicates receive stable distinct fallback labels', () => {
  const design = distinguishLayers({
    ...addUpload(initialDesign(), image()),
    layers: [newLayer('upload-test'), newLayer('upload-test'), newLayer('upload-test')],
  });
  assert.deepEqual(design.layers.map(titleOf), ['Uploaded image', 'Uploaded image 2', 'Uploaded image 3']);
  assert.deepEqual(restore(design), design);
});

/** Adds a valid ancillary text chunk to a tiny PNG to exercise realistic encoded byte budgets. */
function paddedImage(id: string, padding: number): Upload {
  const original = Buffer.from(src.split(',')[1], 'base64');
  const text = Buffer.from('Comment\0' + 'a'.repeat(padding));
  const chunk = Buffer.alloc(text.length + 12);
  chunk.writeUInt32BE(text.length, 0);
  chunk.write('tEXt', 4);
  text.copy(chunk, 8);
  chunk.writeUInt32BE(crc32(chunk.subarray(4, chunk.length - 4)), chunk.length - 4);
  return {
    ...image(id),
    src:
      'data:image/png;base64,' +
      Buffer.concat([original.subarray(0, -12), chunk, original.subarray(-12)]).toString('base64'),
  };
}

test('near-full image libraries reserve edit space and remain portable with 64 named layers', () => {
  let design = initialDesign();
  for (let i = 0; i < 3; i++) design = addUpload(design, paddedImage('upload-large-' + i, 417_750));
  const libraryBytes = Buffer.byteLength(JSON.stringify(design.uploads));
  assert.ok(libraryBytes > maxProjectBytes - 129_000);
  assert.ok(libraryBytes <= maxProjectBytes - 128_000);
  design = {
    ...design,
    motto: '界'.repeat(80),
    shieldName: '盾'.repeat(64),
    mottoName: '銘'.repeat(64),
    layers: Array.from({ length: 64 }, (_, i) => ({
      ...newLayer('upload-large-' + (i % 3)),
      name: '紋'.repeat(60) + i,
    })),
  };
  assert.ok(Buffer.byteLength(JSON.stringify(design)) < maxProjectBytes);
  assert.deepEqual(restore(design), design);
  const overflow = paddedImage('upload-over-budget', 500);
  assert.equal(parseUploads([...design.uploads!, overflow]), null);
  assert.throws(() => addUpload(design, overflow), /remove unused images/);
  assert.equal(restore({ ...initialDesign(), uploads: [...design.uploads!, overflow] }), null);
});

test('server rendering embeds upload bytes in both shield-only and full arms artwork', () => {
  const base = addUpload(initialDesign(), image());
  for (const enabled of [false, true]) {
    const design = {
      ...base,
      layers: [newLayer('upload-test')],
      achievement: { ...(base.achievement ?? createAchievement()), enabled },
    };
    const svg = renderToStaticMarkup(createElement('svg', null, createElement(Artwork, { design })));
    assert.ok(svg.includes('href="' + src + '"'));
    assert.ok(svg.includes('preserveAspectRatio="xMidYMid meet"'));
    assert.ok(!svg.includes('href="http'));
  }
});

test('imports share quarter positioning, drag placement and in-place replacement with charges', () => {
  const start = addUpload(initialDesign({ initialPreset: 'quarterly' }), image());
  const one = placeCharge(start, 'upload-test')!;
  const two = placeCharge(one.design, 'upload-test')!;
  const three = placeCharge(two.design, 'lion', { x: 230, y: 335 })!;
  assert.deepEqual(
    three.design.layers.map(({ x, y }) => [x, y]),
    [
      [194, 160],
      [406, 160],
      [230, 335],
    ],
  );
  const replaced = placeCharge(three.design, 'eagle', undefined, one.id)!;
  assert.equal(replaced.design.layers.length, 3);
  assert.equal(replaced.design.layers[0].name, undefined);
  assert.equal(replaced.design.layers[0].id, one.id);
  assert.deepEqual(restore(replaced.design), replaced.design);
  const plain = initialDesign({ initialPreset: 'plain' });
  const first = placeCharge(addUpload(plain, image()), 'upload-test')!;
  const second = placeCharge(first.design, 'upload-test')!;
  assert.notEqual(second.design.layers[0].x, second.design.layers[1].x);
  assert.deepEqual(restore(second.design), second.design);
});
