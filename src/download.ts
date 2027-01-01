/**
 * Produces standalone artwork files from the editor SVG, without selection controls.
 * Inputs are a rendered SVG, trusted catalog image bindings, or serialized artwork. Outputs
 * are portable SVG text, transparent 2048-pixel PNG blobs, and local downloads. Async export
 * snapshots once and embeds bounded same-origin WebP assets; sync export remains data-only.
 * Browser APIs are used only inside functions. See README.md for the rendering boundary.
 */
const SVG_NS = 'http://www.w3.org/2000/svg';
const XLINK_NS = 'http://www.w3.org/1999/xlink';

function snapshotArtwork(svg: SVGSVGElement): SVGSVGElement {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone
    .querySelectorAll('[data-editor-only], script, foreignObject, style')
    .forEach((element) => element.remove());
  for (const element of [clone, ...Array.from(clone.querySelectorAll('*'))]) {
    for (const attribute of Array.from(element.attributes)) {
      if (
        /^on/i.test(attribute.name) ||
        /^(?:data-|aria-)/.test(attribute.name) ||
        ['tabindex', 'focusable', 'role', 'class', 'style'].includes(attribute.name)
      )
        element.removeAttribute(attribute.name);
    }
  }
  return clone;
}

const embeddedImage = /^data:image\/(?:webp|png|jpeg);base64,[a-z0-9+/=\s]+$/i;
const imageHref = (image: Element) =>
  image.getAttribute('href') ?? image.getAttributeNS(XLINK_NS, 'href') ?? '';

function serializeSnapshot(clone: SVGSVGElement): string {
  for (const image of Array.from(clone.querySelectorAll('image'))) {
    const href = imageHref(image);
    if (!embeddedImage.test(href)) throw new Error('Artwork images must be embedded before export.');
    image.removeAttributeNS(XLINK_NS, 'href');
    image.setAttribute('href', href);
  }
  clone.setAttribute('xmlns', SVG_NS);
  clone.setAttribute('xmlns:xlink', XLINK_NS);
  clone.setAttribute('width', '600');
  clone.setAttribute('height', '660');
  clone.setAttribute('viewBox', '0 0 600 660');
  return `<?xml version="1.0" encoding="UTF-8"?>\n${new XMLSerializer().serializeToString(clone)}`;
}

/** Synchronous callers may export embedded images only; this never performs I/O. */
export function serializeArtwork(svg: SVGSVGElement): string {
  return serializeSnapshot(snapshotArtwork(svg));
}

const maxAssetBytes = 2 * 1024 * 1024;
const maxEmbeddedBytes = 24 * 1024 * 1024;
const assetPath = /^\/editor-art\/([a-z0-9]+(?:-[a-z0-9]+)*)\.[a-f0-9]{16}\.webp$/;

async function embeddedWebp(url: URL, signal: AbortSignal): Promise<string> {
  const response = await fetch(url.href, {
    credentials: 'omit',
    redirect: 'error',
    mode: 'same-origin',
    signal,
  });
  if (
    !response.ok ||
    response.redirected ||
    (response.url && response.url !== url.href) ||
    response.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'image/webp' ||
    Number(response.headers.get('content-length')) > maxAssetBytes ||
    !response.body
  ) {
    void response.body?.cancel().catch(() => {});
    throw new Error('An artwork image could not be loaded. Check your connection and retry export.');
  }
  const reader = response.body.getReader();
  // One bounded buffer avoids collecting and then duplicating arbitrarily large responses.
  const bytes = new Uint8Array(maxAssetBytes);
  let length = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      signal.throwIfAborted();
      if (done) break;
      if (length + value.length > maxAssetBytes) throw new Error('An artwork image is too large to export.');
      bytes.set(value, length);
      length += value.length;
    }
  } catch (error) {
    void reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
  const tag = (offset: number) => String.fromCharCode(...bytes.subarray(offset, offset + 4));
  if (
    length < 20 ||
    tag(0) !== 'RIFF' ||
    tag(8) !== 'WEBP' ||
    new DataView(bytes.buffer).getUint32(4, true) !== length - 8
  )
    throw new Error('An artwork image is invalid. Reload the editor and retry export.');
  // Multiples of three preserve base64 boundaries without building a large binary string.
  const parts: string[] = [];
  for (let offset = 0; offset < length; offset += 24_576)
    parts.push(btoa(String.fromCharCode(...bytes.subarray(offset, Math.min(length, offset + 24_576)))));
  return `data:image/webp;base64,${parts.join('')}`;
}

/** Snapshot before the first await so later edits cannot change an in-progress export. */
export async function prepareArtwork(
  svg: SVGSVGElement,
  illustrations: ReadonlyMap<string, string>,
): Promise<string> {
  const clone = snapshotArtwork(svg);
  const pending = new Map<string, Element[]>();
  for (const image of Array.from(clone.querySelectorAll('image'))) {
    const href = imageHref(image);
    if (embeddedImage.test(href)) continue;
    const match = assetPath.exec(href);
    if (!match || illustrations.get(match[1]) !== href)
      throw new Error('Artwork images must be embedded or use the current local catalog before export.');
    const images = pending.get(href) ?? [];
    images.push(image);
    pending.set(href, images);
  }
  if (!pending.size) return serializeSnapshot(clone);
  if (pending.size > 64) throw new Error('Too many artwork images to export. Remove some images and retry.');
  // location.origin deliberately ignores document <base> and any host-controlled base URL.
  const origin = globalThis.location?.origin;
  if (!origin || !/^https?:\/\//.test(origin))
    throw new Error(
      'Local catalog images need an HTTP or HTTPS editor. Use embedded artwork for offline export.',
    );
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error('Loading artwork timed out. Check your connection and retry export.'));
    }, 15_000);
  });
  try {
    return await Promise.race([
      timeout,
      (async () => {
        let embeddedBytes = 0;
        for (const [href, images] of pending) {
          const data = await embeddedWebp(new URL(href, origin), controller.signal);
          embeddedBytes += data.length * images.length;
          if (embeddedBytes > maxEmbeddedBytes)
            throw new Error('This artwork is too large to export. Remove some image layers and retry.');
          for (const image of images) {
            image.removeAttributeNS(XLINK_NS, 'href');
            image.setAttribute('href', data);
          }
        }
        return serializeSnapshot(clone);
      })(),
    ]);
  } catch (error) {
    controller.abort();
    if (error instanceof TypeError)
      throw new Error('Artwork images could not be loaded. Check your connection and retry export.');
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

export async function pngFromSvg(svg: string): Promise<Blob> {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error('The artwork could not be rendered as PNG.'));
      image.src = url;
    });
    const ratio = 2048 / Math.max(image.naturalWidth || 600, image.naturalHeight || 660);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round((image.naturalWidth || 600) * ratio);
    canvas.height = Math.round((image.naturalHeight || 660) * ratio);
    const context = canvas.getContext('2d');
    if (!context) throw new Error('PNG export is unavailable in this browser.');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('The PNG file could not be created.'))),
        'image/png',
      ),
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function downloadFile(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  // Give the browser time to begin reading the resource before releasing it.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
