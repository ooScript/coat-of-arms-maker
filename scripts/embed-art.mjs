// Package individual transparent WebPs, excluding finished shield previews, as inline data for self-contained SVG exports.
// Inputs are the illustrations and their LICENSE. The generated module in src/ is ignored by Git.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const assets = readdirSync(new URL('../art/', import.meta.url))
  .filter((name) => !name.endsWith('-preview.webp') && /^[a-z0-9-]+\.webp$/.test(name))
  .sort()
  .map((name) => name.slice(0, -5));
const data = assets.map((id) => {
  const bytes = readFileSync(new URL('../art/' + id + '.webp', import.meta.url));
  if (bytes.toString('ascii', 8, 12) !== 'WEBP') throw Error('Invalid WebP ' + id);
  return '  ' + JSON.stringify(id) + ": 'data:image/webp;base64," + bytes.toString('base64') + "',";
});
writeFileSync(
  new URL('../src/art-data.ts', import.meta.url),
  '// Generated from art/*.webp by scripts/embed-art.mjs for offline SVG exports.\nexport const art = {\n' +
    data.join('\n') +
    '\n};\nexport const artworkLicense = ' +
    JSON.stringify(readFileSync(new URL('../LICENSE', import.meta.url), 'utf8')) +
    ';\n',
);
