/**
 * Checks portable export snapshots, strict image bindings, bounded network reads and failures.
 * Inputs are minimal SVG DOM doubles and mocked WebP responses; outputs are Node assertions.
 * Real browser SVG/PNG rasterization remains a browser check. See README.md.
 */
import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { prepareArtwork, serializeArtwork } from '../src/download';

const path = '/editor-art/human-michael.0123456789abcdef.webp';
const catalog = new Map([['human-michael', path]]);
const data = 'data:image/webp;base64,UklGRg==';
// Minimal DOM surface used by export, without adding a DOM implementation dependency.
class ElementDouble {
  constructor(
    public name: string,
    public values: Record<string, string> = {},
    public children: ElementDouble[] = [],
  ) {}
  get attributes() {
    return Object.entries(this.values).map(([name, value]) => ({ name, value }));
  }
  cloneNode(): ElementDouble {
    return new ElementDouble(
      this.name,
      { ...this.values },
      this.children.map((child) => child.cloneNode()),
    );
  }
  querySelectorAll(selector: string): ElementDouble[] {
    const all = this.children.flatMap((child) => [child, ...child.querySelectorAll('*')]);
    if (selector === '*') return all;
    if (selector === 'image') return all.filter((child) => child.name === 'image');
    return [];
  }
  getAttribute(name: string) {
    return this.values[name] ?? null;
  }
  getAttributeNS(_ns: string, name: string) {
    return this.getAttribute(`xlink:${name}`);
  }
  setAttribute(name: string, value: string) {
    this.values[name] = value;
  }
  removeAttribute(name: string) {
    delete this.values[name];
  }
  removeAttributeNS(_ns: string, name: string) {
    this.removeAttribute(`xlink:${name}`);
  }
}
const svg = (...hrefs: string[]) =>
  new ElementDouble(
    'svg',
    { style: 'background:red', class: 'editor' },
    hrefs.map((href) => new ElementDouble('image', { href, filter: 'url(#tint)', opacity: '0.5' })),
  ) as unknown as SVGSVGElement;
function webp(size = 30): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(size);
  bytes.set(new TextEncoder().encode('RIFF'), 0);
  new DataView(bytes.buffer).setUint32(4, size - 8, true);
  bytes.set(new TextEncoder().encode('WEBPVP8 '), 8);
  return bytes;
}
function response(bytes = webp(), headers: Record<string, string> = {}) {
  return new Response(bytes, { headers: { 'content-type': 'image/webp', ...headers } });
}
function environment(t: TestContext, fetcher: typeof fetch) {
  t.mock.method(globalThis, 'fetch', fetcher);
  const previousLocation = Object.getOwnPropertyDescriptor(globalThis, 'location');
  const previousSerializer = Object.getOwnPropertyDescriptor(globalThis, 'XMLSerializer');
  Object.defineProperty(globalThis, 'location', {
    configurable: true,
    value: { origin: 'https://editor.example' },
  });
  Object.defineProperty(globalThis, 'XMLSerializer', {
    configurable: true,
    value: class {
      serializeToString(root: ElementDouble): string {
        const serialize = (node: ElementDouble): string =>
          `<${node.name} ${Object.entries(node.values)
            .map(([k, v]) => `${k}="${v}"`)
            .join(' ')}>${node.children.map(serialize).join('')}</${node.name}>`;
        return serialize(root);
      }
    },
  });
  t.after(() => {
    for (const [name, descriptor] of [
      ['location', previousLocation],
      ['XMLSerializer', previousSerializer],
    ] as const) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else Reflect.deleteProperty(globalThis, name);
    }
  });
}

test('data-only export is synchronous, strict, network-free and preserves artwork attributes', async (t) => {
  environment(t, async () => {
    throw new Error('Unexpected network');
  });
  const root = svg(data);
  const serialized = serializeArtwork(root);
  assert.equal(await prepareArtwork(root, catalog), serialized);
  assert.match(serialized, /filter="url\(#tint\)" opacity="0.5"/);
  assert.doesNotMatch(serialized, /style=|class=/);
  assert.match(serialized, /viewBox="0 0 600 660"/);
  assert.throws(() => serializeArtwork(svg(path)), /must be embedded/);
});

test('only used assets are fetched once, without credentials or redirects, and snapshot is stable', async (t) => {
  const calls: RequestInit[] = [];
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  environment(t, async (url, options) => {
    assert.equal(url, `https://editor.example${path}`);
    calls.push(options!);
    await gate;
    return response();
  });
  const root = svg(path, path);
  const result = prepareArtwork(
    root,
    new Map([...catalog, ['unused', '/editor-art/unused.0123456789abcdef.webp']]),
  );
  (root as unknown as ElementDouble).children[0].setAttribute('href', 'bad');
  release();
  const output = await result;
  assert.equal(calls.length, 1);
  assert.equal(calls[0].credentials, 'omit');
  assert.equal(calls[0].redirect, 'error');
  assert.equal(calls[0].mode, 'same-origin');
  assert.equal(output.split(`data:image/webp;base64,${Buffer.from(webp()).toString('base64')}`).length, 3);
  assert.doesNotMatch(output, /editor-art|bad/);
});

test('untrusted, cross-origin and malformed paths fail before any fetch', async (t) => {
  environment(t, async () => {
    throw new Error('Unexpected network');
  });
  for (const href of [
    'https://other.example/a.webp',
    '//other.example/a.webp',
    'blob:abc',
    'data:image/svg+xml;base64,AAAA',
    `${path}?x=1`,
    '/editor-art/../a.webp',
    path.replace('abcdef', 'ABCDEF'),
    '/editor-art/other.0123456789abcdef.webp',
  ])
    await assert.rejects(
      prepareArtwork(svg(href), new Map([['human-michael', href]])),
      /must be embedded or use/,
    );
  await assert.rejects(prepareArtwork(svg(path), new Map()), /current local catalog/);
});

test('xlink images become portable hrefs and conflicting legacy references are removed', async (t) => {
  environment(t, async () => response());
  const root = svg(path);
  const image = (root as unknown as ElementDouble).children[0];
  image.values = { 'xlink:href': path };
  assert.doesNotMatch(await prepareArtwork(root, catalog), /xlink:href=/);
  image.values = { href: data, 'xlink:href': 'https://other.example/a.webp' };
  assert.doesNotMatch(serializeArtwork(root), /other.example|xlink:href=/);
});

test('network errors provide retry guidance', async (t) => {
  environment(t, async () => {
    throw new TypeError('Failed to fetch');
  });
  await assert.rejects(prepareArtwork(svg(path), catalog), /connection and retry export/);
});

test('wrong MIME, redirects, HTTP failure and invalid WebP containers are rejected', async (t) => {
  let current: Response;
  environment(t, async () => current);
  for (const bad of [
    response(webp(), { 'content-type': 'image/png' }),
    new Response('', { status: 404 }),
    response(new Uint8Array(30)),
    response(webp(), { 'content-length': '2097153' }),
  ]) {
    current = bad;
    await assert.rejects(prepareArtwork(svg(path), catalog));
  }
  current = response();
  Object.defineProperty(current, 'redirected', { value: true });
  await assert.rejects(prepareArtwork(svg(path), catalog), /could not be loaded/);
});

test('streamed bodies are bounded even without Content-Length', async (t) => {
  let cancelled = false;
  environment(
    t,
    async () =>
      new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(new Uint8Array(2 * 1024 * 1024 + 1));
          },
          cancel() {
            cancelled = true;
          },
        }),
        { headers: { 'content-type': 'image/webp' } },
      ),
  );
  await assert.rejects(prepareArtwork(svg(path), catalog), /too large/);
  assert.equal(cancelled, true);
});

test('repeated large assets respect total embedded output budget', async (t) => {
  environment(t, async () => response(webp(1024 * 1024)));
  await assert.rejects(prepareArtwork(svg(...Array(24).fill(path)), catalog), /too large/);
});

test('stalled requests time out, abort and allow retry', async (t) => {
  let signal: AbortSignal | undefined;
  environment(t, async (_url, options) => {
    signal = options?.signal ?? undefined;
    return new Promise<Response>(() => {});
  });
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const result = prepareArtwork(svg(path), catalog);
  const rejected = assert.rejects(result, /timed out.*retry export/);
  t.mock.timers.tick(15_000);
  await rejected;
  assert.equal(signal?.aborted, true);
  t.mock.method(globalThis, 'fetch', async () => response());
  assert.match(await prepareArtwork(svg(path), catalog), /data:image\/webp;base64,/);
});

test('resource count and offline origin are checked before network access', async (t) => {
  environment(t, async () => {
    throw new Error('Unexpected network');
  });
  const bindings = new Map(
    Array.from({ length: 65 }, (_, i) => [`charge-${i}`, `/editor-art/charge-${i}.0123456789abcdef.webp`]),
  );
  await assert.rejects(prepareArtwork(svg(...bindings.values()), bindings), /Too many/);
  Object.defineProperty(globalThis, 'location', { configurable: true, value: { origin: 'null' } });
  await assert.rejects(prepareArtwork(svg(path), catalog), /HTTP or HTTPS/);
  assert.match(await prepareArtwork(svg(data), catalog), /data:image/);
});
