/**
 * Purpose: index stable artwork records and organize heraldic subject families and everyday animal-pose search terms for the charge browser.
 * Inputs: original illustration/vector collections, legacy categories and user search/filter choices.
 * Outputs: catalog lookups, browser-only subject categories, populated filters and matching artwork.
 * Context: src/README.md; browsing categories never rewrite artwork IDs or saved project records.
 */
import { armory } from './charges-armory';
import { faith } from './charges-faith';
import { craft } from './charges-craft';
import { nature } from './charges-nature';
import { devices } from './charges-shapes';
import { engravings } from './engravings';
import { symbols } from './symbols';
import { fieldNotes } from './field-notes';

export type Entry = {
  id: string;
  name: string;
  category: string;
  note: string;
  source: string;
};
const drawings = [...nature, ...armory, ...craft, ...devices, ...faith];
export const illustrations = new Map<string, string>(engravings.map(({ id, src }) => [id, src]));
export const vectorArtwork = new Map(drawings.map(({ id, art }) => [id, art]));

export const catalog: Entry[] = [
  ...engravings.map(({ id, name, category, note, source }) => ({ id, name, category, note, source })),
  ...symbols.map((item) => ({ ...item, ...fieldNotes[item.id] })),
  ...drawings.map(({ id, name, category, note, source }) => ({ id, name, category, note, source })),
];
export const catalogById = new Map(catalog.map((entry) => [entry.id, entry]));
export const labelFor = (id: string) => catalogById.get(id)?.name ?? id;
export const categories = [...new Set(catalog.map((item) => item.category))].sort();

// Original catalog categories remain public metadata; browsing reconciles mixed legacy collections.
const browseCategoryOverrides: Record<string, string> = {
  hand: 'Body parts',
  skull: 'Body parts',
  bone: 'Body parts',
  eye: 'Body parts',
  'faith-blessing-hand': 'Body parts',
  'faith-arm-sword': 'Body parts',
  heart: 'Body parts',
  cross: 'Crosses',
  knot: 'Knots and interlace',
  flame: 'Landscape',
  torch: 'Household',
  chalice: 'Ecclesiastical',
  bell: 'Ecclesiastical',
  harp: 'Musical instruments',
  lyre: 'Musical instruments',
  quill: 'Writing',
  scroll: 'Writing',
  helmet: 'Armor',
  gauntlet: 'Armor',
  sword: 'Weapons',
  axe: 'Weapons',
  spear: 'Polearms',
  arrow: 'Missile arms',
  ship: 'Ships',
  'vector-ship': 'Ships',
  rose: 'Flowers',
  lily: 'Flowers',
  thistle: 'Flowers',
  tulip: 'Flowers',
  'vector-oak': 'Trees',
  laurel: 'Leaves',
  wheat: 'Plants',
  acorn: 'Fruit',
  grape: 'Fruit',
  feather: 'Animal parts',
  horseshoe: 'Equestrian',
  key: 'Household',
  'nature-estoile': 'Celestial',
  'nature-comet': 'Celestial',
  'nature-sunburst': 'Celestial',
  'nature-cloud': 'Weather',
  'nature-rainbow': 'Weather',
  bolt: 'Weather',
  'nature-rock': 'Landscape',
  'nature-trimount': 'Landscape',
  'nature-stream': 'Landscape',
};
export const browseCategoryFor = (entry: Entry): string =>
  browseCategoryOverrides[entry.id] ?? (entry.category === 'Details' ? 'Animal parts' : entry.category);

// Every browsing leaf has one home, regardless of artwork medium or historical source collection.
export const chargeFamilies = [
  {
    title: 'Animals',
    icon: 'lion',
    items: ['Beasts', 'Birds', 'Aquatic', 'Reptiles', 'Insects', 'Heads', 'Animal parts'],
  },
  {
    title: 'Mythical',
    icon: 'griffin',
    items: ['Mythical'],
  },
  {
    title: 'People',
    icon: 'human-saint-peter',
    items: ['Human figures', 'Body parts', 'Saints', 'Angels', 'Clergy & pilgrims'],
  },
  { title: 'Faith', icon: 'faith-mitre', items: ['Ecclesiastical'] },
  { title: 'Plants', icon: 'rose', items: ['Flowers', 'Trees', 'Leaves', 'Fruit', 'Plants'] },
  {
    title: 'Armory',
    icon: 'sword',
    items: ['Armor', 'Weapons', 'Polearms', 'Missile arms', 'Siege arms', 'Equestrian', 'Standards'],
  },
  {
    title: 'Objects',
    icon: 'crown',
    items: ['Regalia', 'Clothing', 'Household', 'Vessels', 'Wisdom', 'Writing', 'Musical instruments'],
  },
  { title: 'Tools', icon: 'craft-mallet', items: ['Craft tools', 'Agricultural tools', 'Textile tools'] },
  { title: 'Crosses', icon: 'device-moline', items: ['Crosses'] },
  {
    title: 'Shapes',
    icon: 'device-mascle',
    items: ['Geometric charges', 'Conventional charges', 'Knots and interlace'],
  },
  { title: 'Buildings', icon: 'castle', items: ['Architecture'] },
  { title: 'Sky & Land', icon: 'sun', items: ['Celestial', 'Weather', 'Landscape'] },
  { title: 'Seafaring', icon: 'ship', items: ['Ships', 'Maritime'] },
];

const categoryAliases: Record<string, string> = {
  Weapons: 'weapons weapon arms armory',
  'Missile arms': 'weapons weapon bow arrow',
  Polearms: 'weapons weapon',
  Beasts: 'beast beasts mammal mammals animal animals',
  Mythical: 'mythical mythological fantasy monster monsters beast beasts creature creatures',
  'Animal parts': 'animal detail details',
  Heads: 'animal head heads',
  'Human figures': 'human person people',
  'Body parts': 'human person anatomy body',
  Saints: 'human person people christian religion religious faith church saint saints',
  Angels: 'human person people christian religion religious faith church angel angels',
  'Clergy & pilgrims':
    'human person people christian religion religious faith church clergy pilgrim pilgrims',
  Ecclesiastical: 'religious symbols christian religion religious faith church sacred ecclesiastical',
  Armor: 'armor armour',
  Crosses: 'cross crosses religious symbols',
  Ships: 'ship ships boat boats vessel vessels nautical sailing',
  Maritime: 'maritime nautical seafaring',
  Celestial: 'celestial bodies sky celestial astronomy astronomical',
  Weather: 'sky weather atmosphere',
  Landscape: 'land landscape natural nature terrain',
  Architecture: 'building buildings architecture',
  'Geometric charges': 'geometric geometry shape shapes',
  'Conventional charges': 'traditional conventional heraldic shape shapes',
  'Knots and interlace': 'knot knots interlace traditional',
};
// These common aliases match whole words, so "armor" does not select every armory-prefixed ID,
// and "cross" does not return crossbows. Other queries retain the existing partial-name search.
const exactSearchWords = new Set([
  'lion',
  'horse',
  'wolf',
  'stag',
  'eagle',
  'dragon',
  'griffin',
  'bear',
  'armor',
  'armour',
  'cross',
  'crosses',
  'ship',
  'ships',
  'sky',
  'celestial',
  'person',
  'people',
  'mythical',
  'beast',
  'beasts',
]);
const postureWords: Record<string, string> = {
  rampant: 'rearing upright',
  statant: 'standing',
  sejant: 'sitting seated',
  couchant: 'lying resting awake',
  dormant: 'sleeping',
  salient: 'leaping jumping',
  springing: 'leaping jumping salient',
  passant: 'walking',
  guardant: 'facing forward',
  displayed: 'spread wings',
  rising: 'taking flight',
  close: 'folded wings',
  trippant: 'walking',
  lodged: 'resting lying',
  courant: 'running galloping',
};
const searchIndex = catalog.map((entry) => {
  const category = browseCategoryFor(entry);
  const family = chargeFamilies.find((g) => g.items.includes(category))?.title;
  const text = [
    entry.id.replaceAll('-', ' '),
    entry.name,
    entry.category,
    category,
    family,
    categoryAliases[category] ?? '',
    ...entry.name
      .toLowerCase()
      .split(/[^a-z]+/)
      .map((word) => (Object.hasOwn(postureWords, word) ? postureWords[word] : '')),
    ['Beasts', 'Birds', 'Mythical'].includes(category) &&
    /^(lion|eagle|stag|horse|wolf|bear|griffin|dragon)(-|$)/.test(entry.id)
      ? 'attitudes poses postures'
      : '',
    entry.id === 'anchor' ? 'objects chain' : '',
    entry.id === 'book' ? 'book books objects' : '',
    entry.id === 'chalice' ? 'grail holy' : '',
    ['griffin-head', 'unicorn-head', 'dragon-head'].includes(entry.id) ? 'mythical beast beasts' : '',
  ]
    .join(' ')
    .toLowerCase();
  return { entry, family, text, words: new Set(text.match(/[\p{L}\p{N}]+/gu)) };
});
// Mix subjects on the opening shelf without disturbing the order within each category.
const featured = [
  'lion',
  'human-saint-peter',
  'eagle',
  'rose',
  'dragon',
  'ship',
  'human-michael',
  'castle',
  'faith-mitre',
  'crown',
  'sword',
  'human-bowman',
  'craft-chess-rook',
  'wheat',
  'armory-lymphad',
  'craft-horn-lantern',
];
const openingShelf = [
  ...featured.map((id) => catalogById.get(id)!),
  ...catalog.filter((entry) => !featured.includes(entry.id)),
];
export type Medium = 'All' | 'Color' | 'Vector';

// Search takes place across the library. Category and medium controls derive from actual results.
export function browseCharges(search: string, family: string, category: string, medium: Medium) {
  const words = search.trim().toLowerCase().split(/\s+/);
  const found = searchIndex.filter(({ text, words: tokens }) =>
    words.every((word) => (exactSearchWords.has(word) ? tokens.has(word) : text.includes(word))),
  );
  const families = chargeFamilies
    .map((g) => ({ ...g, count: found.filter((row) => row.family === g.title).length }))
    .filter((g) => g.count);
  const group = families.find((g) => g.title === family);
  const entries =
    !group && !search.trim()
      ? openingShelf
      : found.filter((row) => !group || row.family === group.title).map((row) => row.entry);
  const leaves = (group?.items ?? [])
    .map((name) => ({ name, count: entries.filter((a) => browseCategoryFor(a) === name).length }))
    .filter((c) => c.count);
  const current = leaves.find((c) => c.name === category)?.name ?? 'All';
  const filtered = entries.filter((e) => current === 'All' || browseCategoryFor(e) === current);
  const colors = filtered.filter((e) => illustrations.has(e.id));
  const vectors = filtered.filter((e) => !illustrations.has(e.id));
  const mixed = !!colors.length && !!vectors.length;
  const matches = !mixed || medium === 'All' ? filtered : medium === 'Color' ? colors : vectors;
  return {
    families,
    group,
    leaves,
    current,
    mixed,
    matches,
    colors: colors.length,
    vectors: vectors.length,
    total: entries.length,
  };
}
