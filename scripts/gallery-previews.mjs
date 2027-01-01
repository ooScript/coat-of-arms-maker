/**
 * Prepare the twenty linked category previews shared by every translated README.
 * Reads the public gallery index and its original files. Only the documentation
 * WebPs are written. See scripts/README.md for the optional rasterizer.
 */
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('sharp');

const picks = {
  animals: ['lion', 'heron', 'fox'],
  mythical: ['dragon-couchant', 'phoenix', 'unicorn'],
  people: ['human-bowman', 'human-michael', 'human-jester'],
  faith: ['faith-crossed-keys', 'faith-mitre', 'faith-monstrance'],
  plants: ['fleur', 'oak', 'rose'],
  armory: ['armory-claymore', 'armory-roman-helm', 'armory-crossbow'],
  objects: ['crown', 'craft-drum', 'harp'],
  tools: ['craft-anvil', 'craft-scissors', 'craft-plough'],
  crosses: ['device-moline', 'device-key-cross', 'device-flory'],
  shapes: ['device-fret', 'device-fountain', 'device-escarbuncle'],
  buildings: ['craft-windmill', 'castle', 'craft-church'],
  'sky-and-land': ['nature-rainbow', 'sun', 'mountain'],
  seafaring: ['compass', 'ship', 'anchor'],
  helm: ['exterior-barred', 'exterior-close', 'exterior-frog-mouth'],
  crest: ['exterior-ostrich-plume', 'exterior-demi-lion', 'exterior-phoenix-crest'],
  coronet: ['exterior-fleur-coronet', 'exterior-oak-coronet', 'exterior-naval-coronet'],
  torse: ['exterior-torse-broad', 'exterior-torse-arched', 'exterior-torse-ribboned'],
  mantling: ['exterior-slashed', 'exterior-leaf', 'exterior-feather'],
  supporters: ['exterior-griffin', 'exterior-knight', 'exterior-dragon'],
  compartment: ['exterior-grass', 'exterior-wall', 'exterior-reef'],
};

const gallery = new URL('../assets/', import.meta.url);
const dest = new URL('../docs/images/gallery/', import.meta.url);
const catalog = JSON.parse(await readFile(new URL('catalog.json', gallery), 'utf8'));
const byId = new Map(catalog.map(({ id, file }) => [id, file]));
const folders = new Set(catalog.map(({ file }) => file.split('/')[0]));
if (folders.size !== Object.keys(picks).length) throw Error('Review the category selection.');
await mkdir(dest, { recursive: true });

const width = 840;
const height = 248;
const background = '#fbf8f1';
const transparent = '#00000000';
const divider = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="12" height="154">
  <path d="M6 0V63M6 91V154" stroke="#dfd4bc" stroke-width="2"/>
  <path d="M6 69L11 77L6 85L1 77Z" fill="#bea06c"/>
</svg>`);

for (const [group, ids] of Object.entries(picks)) {
  if (new Set(ids).size !== 3) throw Error('Choose three distinct illustrations for ' + group);
  const layers = [];
  // The ground pieces are panoramas. Stack them to make their outlines legible.
  const stack = group === 'compartment';
  if (!stack) {
    for (const x of [280, 560]) layers.push({ input: divider, left: x - 6, top: 47 });
  }
  for (const [i, id] of ids.entries()) {
    const file = byId.get(id);
    if (!file?.startsWith(group + '/') || !/^[a-z0-9/-]+\.(svg|webp)$/.test(file)) {
      throw Error('Check the category or path for ' + id);
    }
    const bytes = await readFile(new URL(file, gallery));
    const original = sharp(bytes, file.endsWith('.svg') ? { density: 192 } : {});
    const art = await original.ensureAlpha().trim({ background: transparent, threshold: 2 }).png().toBuffer();
    const { data, info } = await sharp(art)
      .resize(stack ? 680 : 232, stack ? 62 : 198, { fit: 'inside' })
      .png()
      .toBuffer({ resolveWithObject: true });
    layers.push({
      input: data,
      left: Math.round((stack ? 420 : 140 + 280 * i) - info.width / 2),
      top: Math.round((stack ? 48 + 76 * i : 124) - info.height / 2),
    });
  }
  const image = await sharp({ create: { width, height, channels: 3, background } })
    .composite(layers)
    .webp({ quality: 92, smartSubsample: true })
    .toBuffer();
  await writeFile(new URL(group + '.webp', dest), image);
}
