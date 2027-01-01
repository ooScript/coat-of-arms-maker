/**
 * Defines formal part navigation and subject filters alongside original exterior ornaments, including 18 reusable supporters, and their eight mounting positions and four coordinated sets.
 * Inputs are chosen parts, optional supporter reflections, colors, layout adjustments and untrusted project data.
 * Outputs are stable exterior layer IDs, immutable single-part placement/removal, validated portable settings and shared full-canvas mounting geometry/ranges.
 * Full arms expose the complete canvas in the shield’s local coordinates and keep extended layouts visible when hiding the frame. See src/README.md.
 */
import type { Design } from './model';

const register = 'https://www.gg.ca/en/heraldry/public-register/project/';
const parts = 'https://www.gg.ca/en/heraldry/parts-coat-arms';
const helm = 'https://mistholme.com/dictionary/helm/';
export const dimensions = {
  Supporters: [165, 310],
  Mantling: [440, 300],
  Helmets: [105, 98],
  Torse: [110, 25],
  Coronets: [130, 48],
  Crests: [150, 95],
  Bases: [510, 64],
} as const;
function entry<T extends string, C extends keyof typeof dimensions>(
  id: T,
  name: string,
  category: C,
  note: string,
  source = parts,
) {
  return { id, name, category, note, source };
}
const crowns = 'https://www.heraldsnet.org/saitou/parker/Jpglossc.htm';
export const ornaments = [
  entry(
    'ducal-coronet',
    'Ducal crest coronet',
    'Coronets',
    'Three visible strawberry leaves rise from a jeweled circlet. This crest ornament is separate from the coronet of rank above a shield.',
    crowns,
  ),
  entry(
    'antique-coronet',
    'Antique crown',
    'Coronets',
    'Tall triangular rays alternate with shorter points on an open circlet; also called an eastern crown.',
    crowns,
  ),
  entry(
    'mural-coronet',
    'Mural coronet',
    'Coronets',
    'Battlements and staggered masonry joints turn a city wall into a circlet. This low drawing can support a separate crest.',
    crowns,
  ),
  entry(
    'naval-coronet',
    'Naval coronet',
    'Coronets',
    'Sails and ship sterns alternate around a circlet. Keep the separate crest above the central sail.',
    crowns,
  ),
  entry(
    'palisado-coronet',
    'Palisado crown',
    'Coronets',
    'Pointed wooden stakes rise from two binding bands; the palisade construction distinguishes it from a masonry crown.',
    crowns,
  ),
  entry(
    'oak-coronet',
    'Oak-leaf circlet',
    'Coronets',
    'Lobed oak leaves form a civic wreath. An open leaf circlet offers a softer base beneath an animal crest.',
    crowns,
  ),
  entry(
    'fleur-coronet',
    'Fleur-de-lis circlet',
    'Coronets',
    'An original decorative circlet of three fleurs-de-lis. The split side petals and central spear echo a familiar heraldic flower.',
    'https://www.heraldsnet.org/saitou/parker/Jpglossf.htm',
  ),
  entry(
    'maple-coronet',
    'Maple-leaf circlet',
    'Coronets',
    'Three maple leaves form an original crest circlet. Canadian heraldry uses leaf coronets in many compositions; this is not a Loyalist coronet.',
    'https://ca.heraldry.ca/resources/BLAZONRY_GUIDE_10.pdf#page=8',
  ),
  entry(
    'torse-broad',
    'Broad folds',
    'Torse',
    'Six alternating cloth folds with broad rounded shoulders. This is a drawing treatment of the wreath, not a separate heraldic rank.',
  ),
  entry(
    'torse-knotted',
    'Knotted ends',
    'Torse',
    'A six-fold two-color wreath with small bound ends. The knots distinguish the silhouette while keeping the center clear for a crest.',
  ),
  entry(
    'torse-arched',
    'Arched wreath',
    'Torse',
    'Six interlocking cloth folds follow a shallow arch that fits a rounded helmet. Two tinctures alternate across the band.',
  ),
  entry(
    'torse-ribboned',
    'Ribbon ends',
    'Torse',
    'A compact six-fold wreath with short forked cloth ends. The tails are a compositional variation on the traditional twisted fabric.',
  ),
  entry(
    'arm-sword',
    'Arm & sword',
    'Crests',
    'An armored bent arm holds a sword upright. The gauntlet, elbow pivot and plate overlaps describe its construction.',
    'https://www.gg.ca/en/heraldry/public-register/project/720',
  ),
  entry(
    'phoenix-crest',
    'Phoenix',
    'Crests',
    'A rising bird emerges from flames; layered feathers and a swept neck keep the bird distinct from the fire.',
    'https://www.gg.ca/en/heraldry/public-register/project/3042',
  ),
  entry(
    'oak-crest',
    'Oak tree',
    'Crests',
    'A rooted oak has lobed foliage, acorns and a branching trunk. Trees are recorded as crests in Canadian heraldry.',
    'https://www.gg.ca/en/heraldry/public-register/project/3291',
  ),
  entry(
    'tower-crest',
    'Battlemented tower',
    'Crests',
    'A single masonry tower has an arched entry and three battlements. Keep the foot level with the wreath or coronet.',
    'https://www.heraldsnet.org/saitou/parker/Jpglosst.htm',
  ),
  entry(
    'lion',
    'Lion',
    'Supporters',
    'The forepaws lean into the shield. Leave the outside clear for the sweeping tail.',
    'https://www.royal.uk/coats-arms',
  ),
  entry(
    'griffin',
    'Griffin',
    'Supporters',
    'The eagle forequarters and lion hindquarters meet under a raised wing. Keep the wing outside the shield.',
    'https://mistholme.com/dictionary/griffin-keythong/',
  ),
  entry(
    'stag',
    'Stag',
    'Supporters',
    'Branching antlers frame the upper edge while the hooves rest on the compartment.',
    register + '606',
  ),
  entry(
    'unicorn',
    'Unicorn',
    'Supporters',
    'A long single horn extends above the shoulder. Pair the unicorn with a stag or its reflection.',
    'https://www.royal.uk/coats-arms',
  ),
  entry(
    'angel',
    'Angel',
    'Supporters',
    'Angels occur as shield supporters in historical heraldry. This original robed figure extends both hands inward, with a tiered feather wing kept outside the shield.',
    'https://www.gutenberg.org/files/23186/23186-h/23186-h.htm',
  ),
  entry(
    'knight',
    'Knight',
    'Supporters',
    'Armored knights are recorded as supporters in the Baronage of Angus and Mearns. This independent figure has a raised visor, articulated plates and a sheathed sword.',
    'https://www.electricscotland.com/history/forfar/baronageofangus.pdf#page=164',
  ),
  entry(
    'dragon',
    'Dragon',
    'Supporters',
    'The four-legged dragon braces the shield with its foreclaws. Leave room for the bat-like wing and curling tail.',
    register + '2013',
  ),
  entry(
    'wyvern',
    'Wyvern',
    'Supporters',
    'The wyvern has two legs. Its folded tail and raised wings give it a different silhouette from a four-legged dragon.',
    'https://en.wikisource.org/wiki/A_Complete_Guide_to_Heraldry/Chapter_13',
  ),
  entry(
    'sea-lion',
    'Sea-lion',
    'Supporters',
    'A heraldic sea-lion joins a lion’s forequarters to a fish tail. Place the curling tail above waves or rocks.',
    'https://mistholme.com/dictionary/sea-lion/',
  ),
  entry(
    'pegasus',
    'Pegasus',
    'Supporters',
    'The winged horse is recorded in matched pairs of supporters. Contrast the wing and mane against the coat.',
    'https://www.gutenberg.org/files/47714/47714-h/47714-h.htm',
  ),
  entry(
    'bear',
    'Bear',
    'Supporters',
    'Bears support the arms of the City of Trail. Broad paws and a heavy stance help balance a wide shield.',
    register + '195',
  ),
  entry(
    'wolf',
    'Wolf',
    'Supporters',
    'A pair of wolves supports the arms of Algonquin College. The raised ears and shaggy tail distinguish this figure from a hound.',
    register + '2921',
  ),
  entry(
    'bull',
    'Bull',
    'Supporters',
    'Paired bulls occur in the arms of Kevin Stewart MacLeod. Keep the horns clear of the mantling and align the hooves with the base.',
    register + '1105',
  ),
  entry(
    'greyhound',
    'Greyhound',
    'Supporters',
    'Greyhounds flank the shield in the arms of Charles Tupper. The collar accents the long neck and the slim body leaves room for a border.',
    register + '2693',
  ),
  entry(
    'eagle',
    'Eagle',
    'Supporters',
    'Raised wings frame the shield in the arms of David Charles Onley. Here the hooked beak turns inward and the wing opens outward.',
    register + '1960',
  ),
  entry(
    'swan',
    'Swan',
    'Supporters',
    'The Naval Marine Archive uses swimming swans as supporters. Align the water ripples with the base of the shield.',
    register + '2451',
  ),
  entry(
    'heron',
    'Heron',
    'Supporters',
    'A great blue heron stands beside the shield of Jubilee Jewellers. Keep the long bill clear of the helmet and the feet level with the base.',
    register + '2369',
  ),
  entry(
    'raven',
    'Raven',
    'Supporters',
    'Ravens appear as paired supporters in the Canadian heraldic register. The wedge tail, heavy bill and contrasting feather edges read well against a light field.',
    register + '3687',
  ),
  entry(
    'slashed',
    'Cut cloth',
    'Mantling',
    'Cuts in the loose cloth recall a torn helmet covering. The folds show its lining.',
  ),
  entry(
    'leaf',
    'Leaf scrolls',
    'Mantling',
    'The curled cloth behind the helm opens like leaves. Use two colors to separate the curls.',
  ),
  entry(
    'feather',
    'Feather cuts',
    'Mantling',
    'Long tapered cuts in the mantling pick up the rhythm of a bird’s wing.',
  ),
  entry(
    'great',
    'Great helm',
    'Helmets',
    'A narrow sight slit breaks up the broad face of this enclosed helm.',
    helm,
  ),
  entry(
    'barred',
    'Barred helm',
    'Helmets',
    'The spaced bars of a tournament helm let a contrasting lining show through.',
    helm,
  ),
  entry(
    'frog-mouth',
    'Frog-mouth helm',
    'Helmets',
    'The broad projecting faceplate and high sight slit recall the rigid helm used for the German joust. Drawn front-on for a centered crest.',
    'https://www.metmuseum.org/art/collection/search/23216',
  ),
  entry(
    'close',
    'Close helm',
    'Helmets',
    'A separate visor and chin defense share side pivots. Layered neck plates distinguish this enclosed sixteenth-century form.',
    'https://www.metmuseum.org/art/collection/search/23234',
  ),
  entry(
    'sallet',
    'Sallet & bevor',
    'Helmets',
    'A rounded skull and flared neck guard frame a separate chin defense. The frontal drawing keeps the brow slit and flared sides clear.',
    'https://www.metmuseum.org/art/collection/search/23213',
  ),
  entry(
    'bascinet',
    'Bascinet & mail',
    'Helmets',
    'The pointed skull, open face and small attachment studs sit over a stylized mail aventail covering the neck and shoulders.',
    'https://www.metmuseum.org/art/collection/search/23238',
  ),
  entry(
    'ostrich-plume',
    'Ostrich plume',
    'Crests',
    'Three curled ostrich feathers fan from a small binding. The central shaft and loose barbs separate each feather at thumbnail size.',
    'https://www.gg.ca/en/heraldry/public-register/project/1318',
  ),
  entry(
    'paired-wings',
    'Paired wings',
    'Crests',
    'A conjoined pair of feathered wings is also called a vol. Long flight feathers surround a shorter inner tier.',
    'https://mistholme.com/dictionary/wing/',
  ),
  entry(
    'paired-horns',
    'Paired horns',
    'Crests',
    'Pairs of horns occur as late-medieval heraldic crests. These curved horns form one balanced crest with contrasting bands and base sockets.',
    'https://www.metmuseum.org/essays/arms-and-armor-common-misconceptions-and-frequently-asked-questions',
  ),
  entry(
    'stag-head',
    'Stag head',
    'Crests',
    'An affronty stag head gives the crest a symmetrical silhouette. Branched antlers, broad ears and a long muzzle remain distinct.',
    register + '1035',
  ),
  entry(
    'mural-crown',
    'Mural crown',
    'Crests',
    'A crown constructed as a battlemented wall, with visible masonry joints. Here it is an independent ornament without a claim to civic or military status.',
    'https://www.heraldsnet.org/saitou/parker/Jpglossc.htm',
  ),
  entry(
    'naval-crown',
    'Naval crown',
    'Crests',
    'Upright sails alternate with windowed ship sterns above a circlet. The nautical construction can echo a maritime shield design.',
    'https://www.heraldsnet.org/saitou/parker/Jpglossc.htm',
  ),
  entry(
    'torse',
    'Twisted wreath',
    'Torse',
    'This twist of two cloth colors sits on the helmet and supports the crest.',
  ),
  entry(
    'demi-lion',
    'Demi-lion',
    'Crests',
    'The upper body of a lion rises from the wreath. Keep the forepaws clear of nearby details.',
    register + '25',
  ),
  entry(
    'demi-eagle',
    'Demi-eagle',
    'Crests',
    'A half eagle spreads its wings above the helm, widening the top of the composition.',
    register + '1740',
  ),
  entry(
    'demi-heron',
    'Demi-heron',
    'Crests',
    'The heron’s long neck gives a narrow crest extra height above the wreath.',
    register + '1492',
  ),
  entry(
    'grass',
    'Grass bank',
    'Bases',
    'A grassy compartment gives both supporters a common ground line.',
    register + '41',
  ),
  entry(
    'wall',
    'Stone wall',
    'Bases',
    'The top course of masonry supports the feet on either side of the shield.',
    'https://www.theheraldrysociety.com/wp-content/uploads/2020/09/Holton-paper.pdf#page=17',
  ),
  entry(
    'reef',
    'Rock & wave',
    'Bases',
    'Two rocks emerging from waves make a footing for supporters in a maritime design.',
    register + '1467',
  ),
];
export type Ornament = (typeof ornaments)[number]['id'];
export const supporters = ornaments.filter((item) => item.category === 'Supporters');
export type SupporterKind = (typeof supporters)[number]['id'];
export const isSupporter = (kind: Ornament): kind is SupporterKind =>
  supporters.some((figure) => figure.id === kind);
export const slots = {
  left: 'Supporters',
  right: 'Supporters',
  mantle: 'Mantling',
  helm: 'Helmets',
  torse: 'Torse',
  crest: 'Crests',
  coronet: 'Coronets',
  base: 'Bases',
} as const;
export type Slot = keyof typeof slots;
// Project symbol IDs cannot contain a colon. A slot keeps its identity across style changes.
export const slotId = (slot: Slot) => ':ornament:' + slot;
export const maxScale = (slot: Slot) => Math.min(125, Math.floor(59600 / dimensions[slots[slot]][0]));
export const positions = Object.keys(slots) as Slot[];
export const slotLabels: Record<Slot, string> = {
  left: 'Left',
  right: 'Right',
  mantle: 'Mantling',
  helm: 'Helm',
  torse: 'Torse',
  crest: 'Crest',
  coronet: 'Coronet',
  base: 'Base',
};
export type Part = {
  kind: Ornament;
  flip?: boolean;
  primary: string;
  secondary: string;
  visible: boolean;
  scale: number;
  x: number;
  y: number;
};
export type Achievement = {
  enabled: boolean;
  keepLayout?: true;
  linked: boolean;
  pieces: Record<Slot, Part>;
};
export const sets = [
  {
    name: 'Harbor',
    id: 'harbor-watch',
    left: 'griffin',
    right: 'griffin',
    mantle: 'feather',
    helm: 'great',
    crest: 'demi-heron',
    base: 'reef',
    primary: '#F6C34C',
    secondary: '#28588A',
  },
  {
    name: 'Forest',
    id: 'forest-pact',
    left: 'stag',
    right: 'unicorn',
    mantle: 'leaf',
    helm: 'great',
    crest: 'demi-lion',
    base: 'grass',
    primary: '#EDC877',
    secondary: '#257060',
  },
  {
    name: 'Citadel',
    id: 'citadel-oath',
    left: 'lion',
    right: 'lion',
    mantle: 'slashed',
    helm: 'barred',
    crest: 'demi-eagle',
    base: 'wall',
    primary: '#F6C751',
    secondary: '#A22C3C',
  },
  {
    name: 'Vigil',
    id: 'angel-vigil',
    left: 'angel',
    right: 'knight',
    mantle: 'leaf',
    helm: 'close',
    crest: 'ostrich-plume',
    base: 'wall',
    primary: '#F4C459',
    secondary: '#315881',
  },
] as const;

export function figureColors(kind: Ornament) {
  if (kind === 'dragon') return { primary: '#28826B', secondary: '#F6BD52' };
  if (kind === 'wyvern') return { primary: '#BD4651', secondary: '#F5C767' };
  if (kind === 'sea-lion') return { primary: '#F1B748', secondary: '#26778E' };
  if (kind === 'pegasus') return { primary: '#FBF4DC', secondary: '#6085B7' };
  if (kind === 'bear') return { primary: '#AB6847', secondary: '#F6CC86' };
  if (kind === 'wolf') return { primary: '#788999', secondary: '#F4E5C5' };
  if (kind === 'bull') return { primary: '#974354', secondary: '#EDBD60' };
  if (kind === 'greyhound') return { primary: '#F4E9CE', secondary: '#B43845' };
  if (kind === 'eagle') return { primary: '#765039', secondary: '#F3B642' };
  if (kind === 'swan') return { primary: '#FFF9E9', secondary: '#38879B' };
  if (kind === 'heron') return { primary: '#8BB6CC', secondary: '#F2B049' };
  if (kind === 'raven') return { primary: '#38496A', secondary: '#7996B2' };
  if (kind === 'angel') return { primary: '#FFF2D9', secondary: '#2F5A84' };
  if (kind === 'knight') return { primary: '#C8D4E1', secondary: '#9B2A3C' };
  return {};
}

export function createAchievement(set: (typeof sets)[number] = sets[2]): Achievement {
  function make(kind: Ornament, primary: string = set.primary, secondary: string = set.secondary): Part {
    return { kind, primary, secondary, visible: true, scale: 100, x: 0, y: 0 };
  }
  return {
    enabled: true,
    linked: set.left === set.right,
    pieces: {
      left: { ...make(set.left), ...figureColors(set.left) },
      right: {
        ...make(set.right, set.right === 'unicorn' ? '#FFF5D9' : set.primary),
        ...figureColors(set.right),
      },
      mantle: make(set.mantle, set.secondary, set.primary),
      helm: make(set.helm, '#DAE2EE', set.secondary),
      torse: make('torse'),
      coronet: { ...make('ducal-coronet'), visible: false },
      crest: make(set.crest, set.crest === 'demi-heron' ? '#F8F3DB' : set.primary),
      base: make(set.base, set.base === 'grass' ? '#578451' : '#A7B4C8', set.secondary),
    },
  };
}
export function updatePiece(a: Achievement, slot: Slot, patch: Partial<Part>): Achievement {
  const edited = { ...a.pieces[slot], ...patch };
  if (!edited.flip || slots[slot] !== 'Supporters') delete edited.flip;
  const pieces = { ...a.pieces, [slot]: edited };
  if (a.linked && (slot === 'left' || slot === 'right')) {
    pieces.left = { ...edited };
    pieces.right = { ...edited };
  }
  return { ...a, pieces };
}

/** Copy into a vacant opposite mount, keeping each figure independently editable. */
export function mirrorSupporter(frame: Achievement, from: 'left' | 'right'): Achievement {
  const to = from === 'left' ? 'right' : 'left';
  const source = frame.pieces[from];
  if (!frame.enabled || !source.visible || frame.pieces[to].visible) return frame;
  return updatePiece({ ...frame, linked: false }, to, { ...source, flip: !!source.flip });
}

/** Add a chosen part; disabled compositions start with only this mount visible. */
export function addOrnament(a: Achievement | undefined, slot: Slot, patch: Partial<Part>): Achievement {
  const current = a ?? createAchievement();
  if (a?.enabled) return updatePiece(a, slot, { ...patch, visible: true });
  const pieces = { ...current.pieces };
  for (const key of positions) pieces[key] = { ...pieces[key], visible: false };
  return updatePiece({ ...current, enabled: true, linked: false, pieces }, slot, { ...patch, visible: true });
}

/** Remove one mount without discarding its settings or changing the opposite supporter. */
export function removeOrnament(a: Achievement, slot: Slot): Achievement {
  return updatePiece(slot === 'left' || slot === 'right' ? { ...a, linked: false } : a, slot, {
    visible: false,
  });
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function mountGeometry(slot: Slot, shape: string, part: Part, frame?: Design['achievement']) {
  // The hoof line is fixed to the base. In linked mode a horizontal nudge moves
  // each supporter inward or outward by the same amount, even on narrow shields.
  const inset: Record<string, number> = {
    kite: 26,
    spanish: 4,
    lozenge: 26,
    baroque: 6,
    tournament: 8,
    pavise: 16,
    renaissance: 6,
    cartouche: 12,
    pointed: 5,
    round: 0,
    heater: 5,
    french: 4,
  };
  const offset = inset[shape] ?? 0;
  // Close gaps as the helm and wreath are removed. Retain manual adjustments
  // relative to the new mount and use the same transform for the selection ring.
  const lower = frame && !frame.pieces.helm.visible ? 95 : 0;
  const restOnHelm = frame && !frame.pieces.torse.visible ? 19 : 0;
  const crownLift = frame?.pieces.coronet?.visible ? 20 : 0;
  const anchors: Record<Slot, [number, number]> = {
    left: [10 + offset, 205],
    right: [425 - offset, 205],
    mantle: [80, 102],
    helm: [247.5, 112 + crownLift],
    torse: [245, 92 + lower + crownLift],
    crest: [225, 4 + lower + restOnHelm],
    coronet: [235, 71 + lower + restOnHelm],
    base: [45, 502],
  };
  const [x, y] = anchors[slot];
  const [width, height] = dimensions[slots[slot]];
  const zoom = Math.min(maxScale(slot), part.scale) / 100,
    flip = slot === 'right' ? -1 : 1;
  const foot = slot === 'left' || slot === 'right';
  const originX = x + width / 2 + part.x * flip;
  const originY = y + (foot ? 305 : height / 2) + part.y;
  const tx = originX - (width / 2) * zoom * flip;
  const ty = originY - (foot ? 305 : height / 2) * zoom;
  // Preserve the entire ornament inside the canvas even after manual adjustment.
  const dx = clamp(tx, flip < 0 ? width * zoom + 2 : 2, flip < 0 ? 598 : 598 - width * zoom);
  const dy = clamp(ty, 2, 658 - height * zoom);
  return { tx, ty, dx, dy, zoom, flip };
}

/** Integer offsets include the fractional edge endpoints; rendering clamps the final subpixel. */
export function mountRanges(slot: Slot, shape: string, part: Part, frame?: Achievement) {
  const origin = mountGeometry(slot, shape, { ...part, x: 0, y: 0 }, frame);
  const [width, height] = dimensions[slots[slot]];
  const left = origin.flip < 0 ? width * origin.zoom + 2 : 2;
  const right = origin.flip < 0 ? 598 : 598 - width * origin.zoom;
  const xs = [(left - origin.tx) * origin.flip, (right - origin.tx) * origin.flip];
  return {
    x: { min: Math.floor(Math.min(...xs)), max: Math.ceil(Math.max(...xs)) },
    y: { min: Math.floor(2 - origin.ty), max: Math.ceil(658 - height * origin.zoom - origin.ty) },
  };
}

/** Normalize legacy/clamped values for position controls without rewriting saved offsets. */
export function clampMountOffset(value: number, range: { min: number; max: number }) {
  return clamp(Math.round(value), range.min, range.max);
}

const record = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === 'object' && !Array.isArray(v);
const color = (v: unknown): v is string => typeof v === 'string' && /^#[a-f0-9]{6}$/i.test(v);
const bounded = (v: unknown, min: number, max: number): v is number =>
  typeof v === 'number' && v >= min && v <= max;
// Portable offsets use a finite canvas-sized envelope so shape/scale changes and legacy offsets survive.
// Actual placement is always clamped by mountGeometry. Rebuild each slot from an allowlist. No external image URLs or markup enter a project.
export function parseAchievement(v: unknown): Achievement | null {
  if (!record(v) || typeof v.enabled !== 'boolean' || typeof v.linked !== 'boolean' || !record(v.pieces))
    return null;
  const result = createAchievement();
  for (const key of positions) {
    const part = v.pieces[key];
    // Older projects have seven mounts; their existing crowns remain valid crests.
    if (key === 'coronet' && part === undefined) continue;
    if (!record(part)) return null;
    const entry = ornaments.find((o) => o.category === slots[key] && o.id === part.kind);
    if (
      !entry ||
      !color(part.primary) ||
      !color(part.secondary) ||
      typeof part.visible !== 'boolean' ||
      (part.flip !== undefined && (slots[key] !== 'Supporters' || typeof part.flip !== 'boolean')) ||
      !bounded(part.scale, 65, maxScale(key)) ||
      !bounded(part.x, -660, 660) ||
      !bounded(part.y, -660, 660)
    )
      return null;
    result.pieces[key] = {
      kind: entry.id,
      ...(part.flip ? { flip: true } : {}),
      primary: part.primary,
      secondary: part.secondary,
      visible: part.visible,
      scale: part.scale,
      x: part.x,
      y: part.y,
    };
  }
  if (v.linked && JSON.stringify(result.pieces.left) !== JSON.stringify(result.pieces.right)) return null;
  if (v.keepLayout !== undefined && v.keepLayout !== true) return null;
  return { ...result, enabled: v.enabled, linked: v.linked, ...(v.keepLayout ? { keepLayout: true } : {}) };
}

// The full mode adds space around the original 600 × 660 shield without touching its layers.
const scale = 0.63,
  x = 300 * (1 - scale),
  y = 163;
export const shieldTransform = `translate(${x} ${y}) scale(${scale})`;
type Layout = Pick<Design, 'achievement'>;
export const framedShield = ({ achievement }: Layout) => !!(achievement?.enabled || achievement?.keepLayout);
const shieldBounds = { minX: 0, minY: 0, maxX: 600, maxY: 660 };
const framedBounds = {
  minX: Math.ceil(-x / scale),
  minY: Math.ceil(-y / scale),
  maxX: Math.floor((600 - x) / scale),
  maxY: Math.floor((660 - y) / scale),
};
export const chargeBounds = (design: Layout) => (framedShield(design) ? framedBounds : shieldBounds);

// If hiding the frame would strand a charge outside the larger shield-only view,
// keep the composition at its existing scale. Do not remap layers or move groups.
export function frameMode(design: Design, enabled: boolean): Achievement {
  const frame = { ...(design.achievement ?? createAchievement()), enabled };
  delete frame.keepLayout;
  if (
    !enabled &&
    design.layers.some(
      ({ x, y }) =>
        x < shieldBounds.minX || x > shieldBounds.maxX || y < shieldBounds.minY || y > shieldBounds.maxY,
    )
  )
    frame.keepLayout = true;
  return frame;
}
export function toShieldPoint(design: Design, px: number, py: number) {
  return framedShield(design) ? { x: (px - x) / scale, y: (py - y) / scale } : { x: px, y: py };
}

export const areas = {
  Helm: ['helm'],
  Crest: ['crest'],
  Coronet: ['coronet'],
  Torse: ['torse'],
  Mantling: ['mantle'],
  Supporters: ['left', 'right'],
  Compartment: ['base'],
  'Outer sets': [],
} satisfies Record<string, Slot[]>;
export type Area = keyof typeof areas;
export const areaFor = (slot: Slot): Area =>
  (Object.keys(areas) as Area[]).find((area) => (areas[area] as Slot[]).includes(slot))!;

/** Subject filters partition originals; reflections and colors never add catalog entries. */
export const ornamentGroups = {
  Supporters: {
    Beasts: ['lion', 'stag', 'bear', 'wolf', 'bull', 'greyhound'],
    Birds: ['eagle', 'swan', 'heron', 'raven'],
    Mythical: ['griffin', 'unicorn', 'dragon', 'wyvern', 'sea-lion', 'pegasus'],
    People: ['angel', 'knight'],
  },
  Crests: {
    'Birds & beasts': ['stag-head', 'demi-lion', 'demi-eagle', 'demi-heron', 'phoenix-crest'],
    'Feathers & horns': ['ostrich-plume', 'paired-wings', 'paired-horns'],
    'Trees & objects': ['arm-sword', 'oak-crest', 'tower-crest'],
    'Legacy crowns': ['mural-crown', 'naval-crown'],
  },
} satisfies Partial<Record<(typeof slots)[Slot], Record<string, Part['kind'][]>>>;
