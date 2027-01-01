/**
 * Imports local raster artwork into a bounded, portable image library without network requests.
 * Inputs are browser Files or untrusted project metadata; outputs are normalized embedded images
 * and immutable library additions with space reserved for later edits. Browser decoding follows container/dimension checks. See README.md.
 */
import type { Design } from './model';

export type Upload = { id: string; name: string; src: string };
export const maxProjectBytes = 1_800_000;
// Leave room for all 64 layers, their names, exterior parts and other editable metadata.
const maxLibraryBytes = maxProjectBytes - 128_000;
const maxImageChars = 750_000;
const maxUploads = 12;
const maxFileBytes = 8_000_000;
export const isUpload = (id: string) => /^upload-[a-zA-Z0-9_-]{1,64}$/.test(id);
type Raster = { mime: string; width: number; height: number };
const ascii = (b: Uint8Array, start: number, n: number) =>
  String.fromCharCode(...b.subarray(start, start + n));

/** Validate container structure and declared dimensions before any browser image decoder runs. */
function raster(bytes: Uint8Array): Raster | null {
  const b = bytes;
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  if (b.length < 20) return null;
  if (ascii(b, 0, 8) === '\x89PNG\r\n\x1a\n') {
    let width = 0,
      height = 0,
      data = false;
    for (let p = 8; p + 12 <= b.length; ) {
      const n = v.getUint32(p),
        tag = ascii(b, p + 4, 4);
      if (n > b.length - p - 12) return null;
      if (p === 8 && (tag !== 'IHDR' || n !== 13)) return null;
      if (tag === 'IHDR') {
        if (p !== 8 || n !== 13) return null;
        width = v.getUint32(p + 8);
        height = v.getUint32(p + 12);
        const depth = b[p + 16],
          color = b[p + 17];
        const depths: Record<number, number[]> = {
          0: [1, 2, 4, 8, 16],
          2: [8, 16],
          3: [1, 2, 4, 8],
          4: [8, 16],
          6: [8, 16],
        };
        if (!depths[color]?.includes(depth) || b[p + 18] || b[p + 19] || b[p + 20] > 1) return null;
      }
      if (tag === 'acTL') return null;
      if (tag === 'IDAT' && n) data = true;
      if (tag === 'IEND')
        return n === 0 && p + 12 === b.length && data ? { mime: 'image/png', width, height } : null;
      p += n + 12;
    }
    return null;
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let width = 0,
      height = 0;
    for (let p = 2; p < b.length; ) {
      if (b[p++] !== 0xff) return null;
      while (b[p] === 0xff) p++;
      const marker = b[p++];
      if (marker === 0xda)
        return p + 2 <= b.length &&
          v.getUint16(p) >= 6 &&
          p + v.getUint16(p) < b.length - 2 &&
          width &&
          height &&
          b[b.length - 2] === 0xff &&
          b[b.length - 1] === 0xd9
          ? { mime: 'image/jpeg', width, height }
          : null;
      if (marker === 0xd9 || marker === 0 || marker === 0xd8 || p + 2 > b.length) return null;
      const n = v.getUint16(p);
      if (n < 2 || p + n > b.length) return null;
      if ([0xc0, 0xc1, 0xc2].includes(marker)) {
        if (n < 8 || width || height) return null;
        height = v.getUint16(p + 3);
        width = v.getUint16(p + 5);
      }
      p += n;
    }
    return null;
  }
  if (ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 4) === 'WEBP' && v.getUint32(4, true) === b.length - 8) {
    let width = 0,
      height = 0,
      data = false;
    for (let p = 12; p + 8 <= b.length; ) {
      const tag = ascii(b, p, 4),
        n = v.getUint32(p + 4, true),
        q = p + 8;
      if (n > b.length - q || q + n + (n % 2) > b.length) return null;
      if (tag === 'ANIM' || tag === 'ANMF') return null;
      if (tag === 'VP8X') {
        if (p !== 12 || n !== 10 || b[q] & 2) return null;
        width = 1 + b[q + 4] + (b[q + 5] << 8) + (b[q + 6] << 16);
        height = 1 + b[q + 7] + (b[q + 8] << 8) + (b[q + 9] << 16);
      }
      if (tag === 'VP8 ') {
        if (data || n < 10 || b[q] & 1 || ascii(b, q + 3, 3) !== '\x9d\x01\x2a') return null;
        const w = v.getUint16(q + 6, true) & 0x3fff,
          h = v.getUint16(q + 8, true) & 0x3fff;
        if ((width && width !== w) || (height && height !== h)) return null;
        width = w;
        height = h;
        data = true;
      }
      if (tag === 'VP8L') {
        if (data || n < 5 || b[q] !== 0x2f || b[q + 4] >> 5) return null;
        const bits = v.getUint32(q + 1, true),
          w = (bits & 0x3fff) + 1,
          h = ((bits >>> 14) & 0x3fff) + 1;
        if ((width && width !== w) || (height && height !== h)) return null;
        width = w;
        height = h;
        data = true;
      }
      p = q + n + (n % 2);
      if (p === b.length) return data ? { mime: 'image/webp', width, height } : null;
    }
  }
  return null;
}
function bounded(info: Raster | null, edge: number, pixels: number): info is Raster {
  return (
    !!info &&
    info.width > 0 &&
    info.height > 0 &&
    info.width <= edge &&
    info.height <= edge &&
    info.width * info.height <= pixels
  );
}
function validSource(src: unknown): src is string {
  if (typeof src !== 'string' || src.length > maxImageChars) return false;
  const match = /^data:(image\/(?:png|webp));base64,([A-Za-z0-9+/]+={0,2})$/.exec(src);
  if (!match || match[2].length % 4) return false;
  try {
    const decoded = atob(match[2]);
    if (btoa(decoded) !== match[2]) return false;
    const info = raster(Uint8Array.from(decoded, (c) => c.charCodeAt(0)));
    return bounded(info, 1024, 1024 * 1024) && info.mime === match[1];
  } catch {
    return false;
  }
}
export function parseUploads(value: unknown): Upload[] | null {
  if (!Array.isArray(value) || value.length > maxUploads) return null;
  const ids = new Set<string>();
  const result: Upload[] = [];
  let libraryBytes = 2; // JSON array brackets.
  for (const entry of value) {
    if (
      !entry ||
      typeof entry !== 'object' ||
      typeof entry.id !== 'string' ||
      !isUpload(entry.id) ||
      ids.has(entry.id) ||
      typeof entry.name !== 'string' ||
      !entry.name.trim() ||
      entry.name.length > 64 ||
      /[\p{Cc}\p{Zl}\p{Zp}]/u.test(entry.name) ||
      !validSource(entry.src)
    )
      return null;
    ids.add(entry.id);
    const item = { id: entry.id, name: entry.name.trim(), src: entry.src };
    libraryBytes += new TextEncoder().encode(JSON.stringify(item)).length + (result.length ? 1 : 0);
    if (libraryBytes > maxLibraryBytes) return null;
    result.push(item);
  }
  return result;
}
export function addUpload(design: Design, item: Upload): Design {
  const uploads = parseUploads([...(design.uploads ?? []), item]);
  if (!uploads)
    throw new Error('This image cannot be added. Keep up to 12 valid images in a project and remove unused images to free space.');
  const next = { ...design, uploads };
  if (new TextEncoder().encode(JSON.stringify(next)).length > maxProjectBytes)
    throw new Error('This project is full. Remove unused uploaded images before adding another.');
  return next;
}
export async function readUpload(file: File): Promise<Upload> {
  if (!file.size || file.size > maxFileBytes)
    throw new Error('Choose a PNG, JPEG or WebP image smaller than 8 MB.');
  const info = raster(new Uint8Array(await file.arrayBuffer()));
  if (!bounded(info, 8192, 20_000_000) || (file.type && file.type !== info.mime))
    throw new Error('Choose a valid, still PNG, JPEG or WebP image up to 8192 pixels and 20 megapixels.');
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('This image could not be opened. Try saving it as a new PNG or JPEG.');
  }
  try {
    if (!bounded({ ...info, width: bitmap.width, height: bitmap.height }, 8192, 20_000_000))
      throw new Error('This image is too large to open.');
    const ratio = Math.min(1, 1024 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * ratio));
    canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Image processing is unavailable in this browser.');
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const src = canvas.toDataURL('image/webp', 0.9);
    if (!validSource(src)) throw new Error('This image is too detailed to store. Try a smaller image.');
    const name =
      file.name
        .replace(/\.[^.]+$/, '')
        .replace(/[\p{Cc}\p{Zl}\p{Zp}]/gu, '')
        .trim()
        .slice(0, 64) || 'Uploaded image';
    return { id: 'upload-' + crypto.randomUUID(), name, src };
  } finally {
    bitmap.close();
  }
}
