/**
 * Derives the Outer sets library from full templates and swaps only a project's exterior.
 * Upgrades one-piece shields into editable geometric layers and validates line and fur choices.
 * Defines portable editor projects, grouped layers, position-independent supporter labels and custom exterior names, complete stack ordering, bounded optional ribbon offsets and settings, twenty independently editable full arms and their supporter index, embedded raster uploads, optional non-destructive image tints, and bounded import validation.
 * Explicit drops and imports share the charge limits of the current drawing layout.
 * Initial clicks size the main figure to the empty field or to space beneath small top accents.
 * History remembers layer selection and compares document values without copying large images. Inputs are catalog IDs, initial host options, and untrusted JSON. Outputs are independent
 * version-one documents consumed by the editor and artwork renderer; see src/README.md.
 */
import {
  chargeBounds,
  createAchievement,
  isSupporter,
  ornaments,
  parseAchievement,
  positions,
  sets,
  slotId,
  type Achievement,
  type SupporterKind,
  type Slot,
} from './achievement';
import { shields, divisions, ordinaries, lines, furs, partitions, type OrdinaryLayer } from './heraldry';
import { catalogById, illustrations, labelFor } from './catalog';
import { compositions } from './compositions';
import { fullArms } from './full-arms';
import { ribbons, type RibbonStyle } from './Ribbons';
import { isUpload, maxProjectBytes, parseUploads, type Upload } from './uploads';

export type Layer = {
  id: string;
  symbol: string;
  name?: string;
  group?: string;
  // Stored separately so replacing a charge can keep a custom name but reset its automatic suffix.
  ordinal?: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  color: string;
  // Omitted for the original illustration; vector fills continue to use color.
  tint?: string;
  flip: boolean;
};
export type Design = {
  version: 1;
  shape: string;
  division: string;
  line?: string;
  tertiary?: string;
  fur?: string;
  furColor?: string;
  furBase?: string;
  ordinaries?: OrdinaryLayer[];
  field: string;
  secondary: string;
  trim: string;
  motto: string;
  ribbon?: RibbonStyle;
  ribbonColor?: string;
  ribbonText?: string;
  // Root-canvas offsets; omission preserves the original ribbon placement.
  ribbonX?: number;
  ribbonY?: number;
  achievement?: Achievement;
  ornamentNames?: Partial<Record<Slot, string>>;
  shieldName?: string;
  mottoName?: string;
  layers: Layer[];
  uploads?: Upload[];
};

// Validated projects are small, acyclic value trees. Shared subtrees (especially
// image libraries) can be skipped, and key order can change on a JSON round trip.
function sameValue(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a))
    return Array.isArray(b) && a.length === b.length && a.every((v, i) => sameValue(v, b[i]));
  if (Array.isArray(b)) return false;
  const left = a as Record<string, unknown>;
  const right = b as Record<string, unknown>;
  return (
    Object.keys(left).every((key) => sameValue(left[key], right[key])) &&
    Object.keys(right).every((key) => right[key] === undefined || Object.hasOwn(left, key))
  );
}

export function sameDesign(before: Design, after: Design, freshStarter = false): boolean {
  if (!freshStarter) return sameValue(before, after);
  // Starting a template regenerates layer IDs even when the artwork is unchanged.
  if (before.layers.length !== after.layers.length) return false;
  return sameValue(before, {
    ...after,
    layers: after.layers.map((layer, i) => ({ ...layer, id: before.layers[i].id })),
  });
}

type Snapshot = { design: Design; selected: string };
export type Timeline = { past: Snapshot[]; now: Design; future: Snapshot[] };

// Session-only history. A linked starter can be undone through to the prior
// draft, but resuming the draft directly should not insert it twice.
export function recordEdit(
  history: Timeline,
  next: Design,
  selected: string,
  priorDraft?: Design | null,
): Timeline {
  if (sameDesign(history.now, next)) return history;
  const past = priorDraft && priorDraft !== next ? [{ design: priorDraft, selected: '' }] : history.past;
  return { past: [...past.slice(-59), { design: history.now, selected }], now: next, future: [] };
}

export function moveHistory(history: Timeline, selected: string, undo: boolean) {
  const { past, now, future } = history;
  const target = undo ? past.at(-1) : future[0];
  if (!target) return null;
  const current = { design: now, selected };
  const stack = layerOrder(target.design);
  // Redoing a placement or duplication should select the restored copy, even
  // when the original also survived. Property edits keep the current focus.
  const restoringCopy =
    !undo && stack.includes(target.selected) && !layerOrder(now).includes(target.selected);
  const focus =
    !restoringCopy && stack.includes(selected)
      ? selected
      : stack.includes(target.selected)
        ? target.selected
        : '';
  return {
    selected: focus,
    history: {
      past: undo ? past.slice(0, -1) : [...past, current],
      now: target.design,
      future: undo ? [current, ...future] : future.slice(1),
    },
  };
}

export const nameLimit = 64;
export const baseId = ':shield';
export const mottoId = ':motto';
export const titleOf = (layer: Layer) =>
  layer.name ??
  (isUpload(layer.symbol) ? 'Uploaded image' : labelFor(layer.symbol)) +
    (layer.ordinal ? ' ' + layer.ordinal : '');
export const nameKey = (name: string) => name.trim().normalize('NFC').toLowerCase();

// Keep ordinaries below movable symbols and reserve a separate ID namespace.
export const maxOrdinaries = 12;
export const ordinaryName = (kind: string) => ordinaries.find((o) => o.id === kind)!.name;
function nextOrdinaryName(design: Design, kind: string) {
  const used = new Set(
    [...layerTitles(design).values(), ...Object.values(design.ornamentNames ?? {})].map(nameKey),
  );
  const stem = ordinaryName(kind);
  let label = stem;
  for (let i = 2; used.has(nameKey(label)); ++i) label = stem + ' ' + i;
  return label;
}

export function ordinaryColor(design: Design) {
  const colors = [
    design.furBase ?? design.field,
    ...(design.furColor ? [design.furColor] : []),
    ...(design.division === 'plain' ? [] : [design.secondary]),
    ...(design.division.startsWith('per-pall') ? [design.tertiary ?? '#E7B541'] : []),
    ...(design.ordinaries ?? []).filter((o) => o.visible).map((o) => o.color),
  ];
  const rgb = (hex: string) =>
    (hex.length === 4
      ? hex
          .slice(1)
          .split('')
          .map((x) => x + x)
      : hex.slice(1).match(/../g)!
    ).map((x) => parseInt(x, 16));
  const contrast = (hex: string) =>
    Math.min(...colors.map((c) => Math.hypot(...rgb(c).map((x, i) => x - rgb(hex)[i]))));
  // A gold band on the gold half of a shield otherwise vanishes as it is added.
  const choices = [design.trim, '#B12C39', '#F7F7F2', '#142953', '#E7B541', '#18714F'];
  return contrast(design.trim) >= 130 ? design.trim : choices.sort((a, b) => contrast(b) - contrast(a))[0];
}

export function addOrdinary(design: Design, kind: string, color = ordinaryColor(design)): Design | null {
  const current = design.ordinaries ?? [];
  if (current.length >= maxOrdinaries || !ordinaries.some((o) => o.id === kind)) return null;
  let index = 1;
  while (current.some((o) => o.id === ':ordinary-' + index)) ++index;
  return {
    ...design,
    ordinaries: [
      ...current,
      {
        id: ':ordinary-' + index,
        kind,
        color,
        name: nextOrdinaryName(design, kind),
        visible: true,
        width: 100,
      },
    ],
  };
}

// Older files and starters used the secondary field color for a band. Lift it once,
// before editing, so selecting a new background never discards a historic band.
function unpackField(design: Design): Design {
  if (!ordinaries.some((o) => o.id === design.division)) return design;
  return addOrdinary({ ...design, division: 'plain' }, design.division, design.secondary)!;
}

export function editOrdinary(
  design: Design,
  id: string,
  action: 'remove' | 'raise' | 'lower' | Partial<Pick<OrdinaryLayer, 'width' | 'color' | 'visible'>>,
) {
  const stack = [...(design.ordinaries ?? [])];
  const index = stack.findIndex((o) => o.id === id);
  if (index < 0) return design;
  if (action === 'remove') stack.splice(index, 1);
  else if (typeof action === 'string') {
    const other = index + (action === 'raise' ? 1 : -1);
    if (!stack[other]) return design;
    [stack[other], stack[index]] = [stack[index], stack[other]];
  } else stack[index] = { ...stack[index], ...action };
  const next: Design = { ...design, ordinaries: stack };
  if (!stack.length) delete next.ordinaries;
  return next;
}

function ornamentTitles(design: Design) {
  const titles = new Map<string, string>();
  if (!design.achievement) return titles;
  const reserved = new Set(
    [
      design.shieldName ?? 'Shield',
      design.mottoName ?? 'Motto ribbon',
      ...design.layers.map(titleOf),
      ...(design.ordinaries ?? []).map((o) => o.name ?? ordinaryName(o.kind)),
      ...Object.values(design.ornamentNames ?? {}),
    ].map(nameKey),
  );
  for (const slot of positions) {
    const custom = design.ornamentNames?.[slot];
    const variant = ornaments.find((item) => item.id === design.achievement!.pieces[slot].kind)!.name;
    // A supporter can cross the shield. Its mounting slot need not describe its visible side.
    const stem = slot === 'left' || slot === 'right' ? 'Supporter · ' + variant : variant;
    let title = custom ?? stem;
    if (!custom) {
      // With independent mounts, a renamed first supporter keeps its original number.
      // Keep the other label stable while its matching partner has a custom name.
      const twin =
        slot === 'right' &&
        !design.achievement.linked &&
        design.achievement.pieces.left.kind === design.achievement.pieces.right.kind;
      let suffix = twin ? 3 : 2;
      if (twin) title = stem + ' 2';
      while (reserved.has(nameKey(title))) title = stem + ' ' + suffix++;
    }
    reserved.add(nameKey(title));
    titles.set(slotId(slot), title);
  }
  return titles;
}

export function layerTitles(design: Design) {
  const titles = new Map(design.layers.map((layer) => [layer.id, titleOf(layer)]));
  for (const o of design.ordinaries ?? []) titles.set(o.id, o.name ?? ordinaryName(o.kind));
  titles.set(baseId, design.shieldName ?? 'Shield');
  titles.set(mottoId, design.mottoName ?? 'Motto ribbon');
  if (design.achievement?.enabled) for (const [id, title] of ornamentTitles(design)) titles.set(id, title);
  return titles;
}

/** Top-first component rows; hidden mounted parts remain reachable in full-arm mode. */
export function layerOrder(design: Design): string[] {
  const full = design.achievement?.enabled;
  return [
    ...(design.motto.trim() ? [mottoId] : []),
    ...(full ? (['coronet', 'crest', 'torse', 'helm', 'right', 'left'] as Slot[]).map(slotId) : []),
    ...design.layers.map((layer) => layer.id).reverse(),
    ...(design.ordinaries ?? []).map((o) => o.id).reverse(),
    baseId,
    ...(full ? (['base', 'mantle'] as Slot[]).map(slotId) : []),
  ];
}

// Assign numbers once when figures enter the document, never when they change stack order.
// Explicit names and previously issued numbers take priority over legacy unnamed figures.
// When adding or replacing, only the incoming figure should need a new number.
export function distinguishLayers(design: Design, incomingId?: string): Design {
  const reserved = new Set([
    nameKey(design.shieldName ?? 'Shield'),
    nameKey(design.mottoName ?? 'Motto ribbon'),
    ...Object.values(design.ornamentNames ?? {}).map(nameKey),
    ...(design.ordinaries ?? []).map((o) => nameKey(o.name ?? ordinaryName(o.kind))),
  ]);
  const layers = [...design.layers];
  const allocate = (layer: Layer, index: number) => {
    let title = titleOf(layer);
    if (reserved.has(nameKey(title))) {
      const stem = layer.name ?? (isUpload(layer.symbol) ? 'Uploaded image' : labelFor(layer.symbol));
      let n = 2;
      do {
        const suffix = ' ' + n++;
        title =
          stem
            .slice(0, nameLimit - suffix.length)
            .replace(/[\uD800-\uDBFF]$/u, '')
            .trimEnd() + suffix;
      } while (reserved.has(nameKey(title)));
      layers[index] = layer.name ? { ...layer, name: title } : { ...layer, ordinal: n - 1 };
    }
    reserved.add(nameKey(title));
  };
  layers.forEach((layer, i) => {
    if (layer.id !== incomingId && (layer.name || layer.ordinal)) allocate(layer, i);
  });
  layers.forEach((layer, i) => {
    if (layer.id !== incomingId && !layer.name && !layer.ordinal) allocate(layer, i);
  });
  if (incomingId) {
    const index = layers.findIndex((layer) => layer.id === incomingId);
    if (index >= 0) allocate(layers[index], index);
  }
  return { ...design, layers };
}

export function renameLayer(design: Design, id: string, value: string): Design | null {
  const name = value.trim();
  if (!name || !validName(name)) return null;
  const names = layerTitles(design);
  for (const [key, title] of ornamentTitles(design)) names.set(key, title);
  if (!names.has(id)) return null;
  if (names.get(id) === name) return design;
  names.delete(id);
  if ([...names.values()].some((current) => nameKey(current) === nameKey(name))) return null;
  if (
    Object.entries(design.ornamentNames ?? {}).some(
      ([slot, current]) => slotId(slot as Slot) !== id && nameKey(current) === nameKey(name),
    )
  )
    return null;
  if (design.ordinaries?.some((o) => o.id === id))
    return { ...design, ordinaries: design.ordinaries.map((o) => (o.id === id ? { ...o, name } : o)) };
  if (id === baseId) return { ...design, shieldName: name };
  if (id === mottoId) return { ...design, mottoName: name };
  const slot = positions.find((key) => slotId(key) === id);
  if (slot) return { ...design, ornamentNames: { ...design.ornamentNames, [slot]: name } };
  return {
    ...design,
    layers: design.layers.map((layer) => {
      if (layer.id !== id) return layer;
      const renamed = { ...layer, name };
      delete renamed.ordinal;
      return renamed;
    }),
  };
}

export const palettes: { id: string; name: string; field: string; secondary: string; trim: string }[] = [
  { id: 'royal', name: 'Royal navy', field: '#103B78', secondary: '#F1DFB0', trim: '#F7BF32' },
  { id: 'crimson', name: 'Crimson & gold', field: '#AC172F', secondary: '#F3E4BF', trim: '#D7AE54' },
  { id: 'forest', name: 'Forest & ivory', field: '#15563E', secondary: '#F0E9D5', trim: '#C7AE72' },
  { id: 'azure', name: 'Azure & silver', field: '#285F86', secondary: '#E9EFF1', trim: '#D4DDE1' },
  { id: 'sable', name: 'Sable & gold', field: '#272B31', secondary: '#BDA064', trim: '#E2C581' },
  { id: 'ivory', name: 'Ivory & ink', field: '#F2EBDD', secondary: '#344E64', trim: '#A7864F' },
  { id: 'plum', name: 'Plum & copper', field: '#543C58', secondary: '#E9D7BE', trim: '#D2A26D' },
  { id: 'sea', name: 'Sea & sand', field: '#237378', secondary: '#F2DEB2', trim: '#E0BA6C' },
];

export function clamp(value: number, min: number, max: number): number {
  return Number.isNaN(value) ? min : Math.min(max, Math.max(min, value));
}

let sequence = 0;
export function newLayer(symbol: string, x = 300, y = 274): Layer {
  const known = catalogById.has(symbol) || isUpload(symbol);
  const resolved = known ? symbol : 'lion';
  return {
    id: `layer-${Date.now().toString(36)}-${(++sequence).toString(36)}`,
    symbol: resolved,
    x: clamp(x, 0, 600),
    y: clamp(y, 0, 660),
    size: illustrations.has(resolved) || isUpload(resolved) ? 335 : 145,
    rotation: 0,
    color: '#F9C646',
    flip: false,
  };
}

// A dropped image keeps its exact position. A clicked image uses a free
// quarter or an unoccupied part of the shield before reusing a previous spot.
export function placeCharge(
  design: Design,
  symbol: string,
  pos?: { x: number; y: number },
  replaceId?: string,
) {
  const upload = design.uploads?.find((item) => item.id === symbol);
  if (!upload && !catalogById.has(symbol)) return null;
  const active = design.layers.find((layer) => layer.id === replaceId && !layer.group);
  if (active) {
    if (active.symbol === symbol) return { design, id: active.id };
    const layer = { ...active, symbol };
    delete layer.ordinal;
    delete layer.tint;
    const oldImage = design.uploads?.find((item) => item.id === active.symbol);
    if (!active.name || active.name === oldImage?.name) {
      if (upload) layer.name = upload.name;
      else delete layer.name;
    }
    const layers = design.layers.map((item) => (item.id === active.id ? layer : item));
    return { design: distinguishLayers({ ...design, layers }, layer.id), id: layer.id };
  }
  if (design.layers.length >= 64) return null;
  const layer = newLayer(symbol);
  if (pos) {
    const bounds = chargeBounds(design);
    layer.x = clamp(pos.x, bounds.minX, bounds.maxX);
    layer.y = clamp(pos.y, bounds.minY, bounds.maxY);
  }
  if (upload) layer.name = upload.name;
  const quarter = design.division === 'quarterly' && design.layers.length < 4;
  if (!pos && !quarter && !design.layers.length) {
    // A vector is as likely as an illustration to be the main charge.
    layer.size = 335;
  } else if (
    !pos &&
    !quarter &&
    design.layers.length > 0 &&
    design.layers.every((item) => item.size <= 96 && item.y + item.size / 2 <= 184)
  ) {
    // Removing a central figure from a starter can leave just a row of small
    // stars. Keep the next figure clear of that row and the point of the shield.
    layer.y = 308;
    layer.size = 236;
  } else if (quarter || design.layers.length) {
    layer.size = quarter ? 138 : Math.min(layer.size, 145);
    if (!pos) {
      const spots = quarter
        ? [
            [194, 160],
            [406, 160],
            [212, 352],
            [388, 352],
          ]
        : [
            [190, 155],
            [410, 155],
            [300, 155],
            [205, 324],
            [395, 324],
            [300, 409],
            [300, 274],
          ];
      const free = spots.find(([x, y]) => design.layers.every((l) => Math.hypot(l.x - x, l.y - y) > 90));
      [layer.x, layer.y] = free ?? spots[design.layers.length % spots.length];
    }
  }
  const layers = [...design.layers, layer];
  return { design: distinguishLayers({ ...design, layers }, layer.id), id: layer.id };
}

function charge(symbol: string, x = 300, y = 274, size = 335, color = '#F9C646', rotation = 0): Layer {
  return { id: `preset-${symbol}-${x}-${y}`, symbol, x, y, size, color, rotation, flip: false };
}
function design(
  palette: number,
  layers: Layer[],
  motto: string,
  division = 'plain',
  shape = 'heater',
): Design {
  const { field, secondary, trim } = palettes[palette]!;
  return { version: 1, shape, division, field, secondary, trim, motto, layers };
}

export const presets: { id: string; name: string; design: Design }[] = [
  ...compositions,
  { id: 'royal-lion', name: 'The Royal Lion', design: design(0, [charge('lion')], 'FORTIS ET FIDELIS') },
  {
    id: 'golden-eagle',
    name: 'The Golden Eagle',
    design: design(1, [charge('eagle', 300, 270, 345)], 'AD ALTA', 'plain', 'french'),
  },
  {
    id: 'dragon-keeper',
    name: 'Dragon Keeper',
    design: design(4, [charge('dragon', 300, 280, 340)], 'COURAGE ABOVE ALL', 'per-bend', 'spanish'),
  },
  {
    id: 'woodland',
    name: 'Woodland House',
    design: design(2, [charge('stag', 300, 278, 330)], 'ROOTED IN HONOR', 'plain', 'renaissance'),
  },
  {
    id: 'wolf-pack',
    name: 'The Northern Wolf',
    design: design(3, [charge('wolf', 300, 280, 325)], 'TOGETHER WE ENDURE', 'chief', 'kite'),
  },
  {
    id: 'free-horse',
    name: 'The Free Horse',
    design: design(5, [charge('horse', 300, 280, 335)], 'SPIRIT UNBOUND', 'per-fess', 'french'),
  },
  {
    id: 'phoenix',
    name: 'Phoenix Rising',
    design: design(6, [charge('phoenix', 300, 280, 345)], 'FROM LIGHT TO LIGHT', 'plain', 'heater'),
  },
  {
    id: 'seafarer',
    name: 'The Seafarer',
    design: design(7, [charge('ship', 300, 285, 335)], 'BEYOND THE HORIZON', 'per-fess', 'spanish'),
  },
  {
    id: 'griffin-guard',
    name: 'Griffin Guard',
    design: design(0, [charge('griffin', 300, 285, 340)], 'VIGILANCE AND VALOR', 'per-pale', 'tournament'),
  },
  {
    id: 'serpent',
    name: 'Serpent & Wisdom',
    design: design(2, [charge('serpent', 300, 280, 330)], 'WISDOM PREVAILS', 'plain', 'baroque'),
  },
  {
    id: 'night-scholar',
    name: 'The Night Scholar',
    design: design(
      6,
      [charge('owl', 300, 285, 320), charge('star', 300, 116, 48)],
      'SEEK THE LIGHT',
      'plain',
      'heater',
    ),
  },
  {
    id: 'sea-guardian',
    name: 'Sea Guardian',
    design: design(3, [charge('dolphin', 300, 280, 330)], 'STEADFAST IN THE TIDE', 'per-bend', 'round'),
  },
  {
    id: 'fleur',
    name: 'Fleur Royale',
    design: design(0, [charge('fleur', 300, 280, 330)], 'GRACE AND STRENGTH', 'plain', 'french'),
  },
  {
    id: 'citadel',
    name: 'The Citadel',
    design: design(1, [charge('castle', 300, 285, 330)], 'A HOME WORTH KEEPING', 'chief', 'pavise'),
  },
  {
    id: 'old-oak',
    name: 'The Old Oak',
    design: design(5, [charge('oak', 300, 275, 330)], 'GROW IN WISDOM', 'plain', 'renaissance'),
  },
  {
    id: 'sunward',
    name: 'Sunward',
    design: design(7, [charge('sun', 300, 260, 315)], 'EVER TOWARD THE DAWN', 'chevron', 'heater'),
  },
  {
    id: 'northwatch',
    name: 'Northwatch',
    design: design(
      0,
      [charge('path', 300, 371, 244, '#FFFDF8'), charge('star', 300, 165, 113, '#DFB452')],
      'FIND THE WAY TOGETHER',
      'plain',
      'heater',
    ),
  },
  {
    id: 'rose-court',
    name: 'The Rose Court',
    design: design(
      5,
      [
        charge('rose', 240, 205, 105, '#8C293A'),
        charge('rose', 360, 205, 105, '#8C293A'),
        charge('rose', 300, 350, 105, '#8C293A'),
      ],
      'BEAUTY WITH RESOLVE',
      'plain',
      'spanish',
    ),
  },
  {
    id: 'crossed-swords',
    name: 'The Oathkeepers',
    design: design(
      4,
      [
        charge('sword', 300, 275, 275, '#F9C646', -35),
        charge('sword', 301, 275, 275, '#F9C646', 35),
        charge('crown', 300, 135, 95),
      ],
      'BY OUR WORD',
      'plain',
      'heater',
    ),
  },
  {
    id: 'anchor',
    name: 'Safe Harbor',
    design: design(
      3,
      [
        charge('anchor', 300, 290, 245, '#F2EBDD'),
        charge('star', 190, 155, 58),
        charge('star', 410, 155, 58),
      ],
      'HOPE HOLDS FAST',
      'plain',
      'round',
    ),
  },
  ...(['plain', 'per-pale', 'per-fess', 'quarterly', 'chevron', 'banner'] as const).map((id) => ({
    id,
    name: {
      plain: 'Blank shield',
      'per-pale': 'Divided vertically',
      'per-fess': 'Divided horizontally',
      quarterly: 'Quartered shield',
      chevron: 'Chevron shield',
      banner: 'Motto ribbon',
    }[id],
    design: design(
      5,
      [],
      id === 'banner' ? 'YOUR MOTTO' : '',
      id === 'banner' ? 'plain' : id,
      id === 'banner' ? 'pavise' : 'heater',
    ),
  })),
  ...fullArms,
  ...sets.map((set, i) => {
    const sample = [
      design(0, [charge('ship', 300, 279, 345)], 'BEYOND THE TIDE', 'plain', 'french'),
      design(
        2,
        [charge('oak', 300, 303, 290), charge('acorn', 191, 157, 76), charge('acorn', 409, 157, 76)],
        'ROOTS RUN DEEP',
        'plain',
        'renaissance',
      ),
      design(
        1,
        [
          charge('vector-castle', 300, 310, 310, '#FFE096'),
          charge('star', 193, 148, 66),
          charge('star', 407, 148, 66),
        ],
        'COURAGE & HONOR',
      ),
      design(
        0,
        [charge('human-michael', 300, 306, 343), charge('star', 176, 134, 55), charge('star', 424, 134, 55)],
        'LUX ET VERITAS',
        'plain',
        'french',
      ),
    ][i];
    const ink = ['#153758', '#164D43', '#902132', '#183F69'][i];
    return {
      id: set.id,
      name: ['Harbor Watch', 'Forest Pact', 'Citadel Oath', 'Angel Vigil'][i],
      design: {
        ...sample,
        field: ink,
        trim: set.primary,
        ribbon: (['wave', 'laurel', 'gothic', 'classic'] as const)[i],
        ribbonColor: ink,
        ribbonText: '#FFF1CB',
        achievement: { ...createAchievement(set), linked: false },
      },
    };
  }),
].map((preset) => ({ ...preset, design: unpackField(distinguishLayers(preset.design)) }));

// Full arms and Outer sets share names, order and artwork. A set exposes no
// starter shield or ribbon, so choosing it cannot replace a user's work.
export const outerSets = presets.flatMap(({ id, name, design }) =>
  design.achievement?.enabled ? [{ id, name, achievement: design.achievement }] : [],
);

export function applyOuterSet(design: Design, id: string): Design {
  const set = outerSets.find((entry) => entry.id === id);
  if (!set || sameValue(design.achievement, set.achievement)) return design;
  return { ...design, achievement: structuredClone(set.achievement) };
}

// Derive the checkmark from the actual frame. Shield edits leave it in place,
// while editing a mounted part or undoing a change updates it automatically.
export function matchingOuterSet(design: Design): string | undefined {
  if (!design.achievement?.enabled) return undefined;
  return outerSets.find((set) => sameValue(design.achievement, set.achievement))?.id;
}

// Index mounted artwork in shelf order without maintaining a second registry.
export const supporterTemplates = new Map<SupporterKind, string[]>();
for (const { name, achievement: frame } of outerSets) {
  for (const piece of [frame.pieces.left, frame.pieces.right]) {
    if (!piece.visible || !isSupporter(piece.kind)) continue;
    const sources = supporterTemplates.get(piece.kind) ?? [];
    if (!sources.includes(name)) sources.push(name);
    supporterTemplates.set(piece.kind, sources);
  }
}
export const templateSupporters = [...supporterTemplates.keys()];

// Several shield-only designs have flanking animals. Reuse their exact drawings,
// sizes and facing for the pair shelf without misidentifying them as exterior mounts.
export const pairedFigures = presets.flatMap(({ id, name, design }) => {
  if (design.achievement?.enabled) return [];
  const pair = design.layers.filter((layer) =>
    ['griffin', 'lion', 'dragon', 'stag', 'dolphin', 'swan', 'bee', 'hound', 'dove'].includes(layer.symbol),
  );
  return pair.length === 2 && pair[0].symbol === pair[1].symbol ? [{ id, name, pair }] : [];
});

export function placePair(design: Design, preset: string) {
  const source = pairedFigures.find((item) => item.id === preset);
  if (!source || design.layers.length > 62) return null;
  let next = design;
  for (const item of source.pair) {
    const layer = { ...item, id: newLayer(item.symbol).id };
    next = distinguishLayers({ ...next, layers: [...next.layers, layer] }, layer.id);
  }
  return next;
}

export function initialDesign(
  options: {
    initialPreset?: string;
    initialMotto?: string;
    initialSymbol?: string;
    initialPalette?: string;
  } = {},
): Design {
  // A direct symbol or motto link should keep the original, simple starting palette.
  const starter =
    options.initialPreset ??
    (options.initialSymbol || options.initialMotto !== undefined || options.initialPalette
      ? 'royal-lion'
      : undefined);
  const source = presets.find((item) => item.id === starter)?.design ?? presets[0]!.design;
  const result: Design = {
    ...source,
    ...(source.ordinaries ? { ordinaries: source.ordinaries.map((o) => ({ ...o })) } : {}),
    ...(source.achievement ? { achievement: structuredClone(source.achievement) } : {}),
    layers: source.layers.map((layer) => ({ ...layer, id: newLayer(layer.symbol).id })),
  };
  if (typeof options.initialMotto === 'string') result.motto = options.initialMotto.slice(0, 80);
  const palette = palettes.find((item) => item.id === options.initialPalette);
  if (palette) {
    result.field = palette.field;
    result.secondary = palette.secondary;
    result.trim = palette.trim;
    if (result.ordinaries)
      result.ordinaries = result.ordinaries.map((o) => ({ ...o, color: palette.secondary }));
  }
  if (options.initialSymbol && catalogById.has(options.initialSymbol))
    result.layers = [newLayer(options.initialSymbol)];
  return result;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const validName = (value: unknown): value is string =>
  typeof value === 'string' &&
  value.length <= nameLimit &&
  value.trim().length > 0 &&
  !/[\p{Cc}\u2028\u2029]/u.test(value);
const isColor = (value: unknown): value is string =>
  typeof value === 'string' && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value);
const inRange = (value: unknown, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;

function optional<T>(value: unknown, check: (input: unknown) => input is T): value is T | undefined {
  return value === undefined || check(value);
}
const validOrdinal = (value: unknown): value is number => inRange(value, 2, 9999) && Number.isInteger(value);

/** Rejects malformed projects; copies only recognized fields to avoid retaining imported payloads. */
export function parseDesign(raw: string): Design | null {
  if (
    typeof raw !== 'string' ||
    raw.length > maxProjectBytes ||
    new TextEncoder().encode(raw).length > maxProjectBytes
  )
    return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (
      !isRecord(value) ||
      value.version !== 1 ||
      !shields.some((item) => item.id === value.shape) ||
      !divisions.some((item) => item.id === value.division)
    )
      return null;
    if (
      !isColor(value.field) ||
      !isColor(value.secondary) ||
      !isColor(value.trim) ||
      typeof value.motto !== 'string' ||
      value.motto.length > 80 ||
      !Array.isArray(value.layers) ||
      value.layers.length > 64
    )
      return null;

    const uploads = value.uploads === undefined ? undefined : parseUploads(value.uploads);
    if (uploads === null) return null;
    const uploadIds = new Set(uploads?.map((item) => item.id));
    const achievement = parseAchievement(value.achievement);
    if (value.achievement !== undefined && !achievement) return null;
    const bounds = chargeBounds({ achievement: achievement ?? undefined });
    const ribbon = ribbons.find((item) => item.id === value.ribbon);
    if (value.ribbon !== undefined && !ribbon) return null;
    if (!optional(value.ribbonColor, isColor)) return null;
    if (!optional(value.ribbonText, isColor)) return null;
    const ribbonOffset = (input: unknown): input is number => inRange(input, -660, 660);
    if (!optional(value.ribbonX, ribbonOffset) || !optional(value.ribbonY, ribbonOffset)) return null;
    if (!optional(value.shieldName, validName)) return null;
    if (!optional(value.mottoName, validName)) return null;
    if (nameKey(value.shieldName ?? 'Shield') === nameKey(value.mottoName ?? 'Motto ribbon')) return null;
    const ornamentNames: Partial<Record<Slot, string>> = {};
    if (value.ornamentNames !== undefined) {
      if (!isRecord(value.ornamentNames)) return null;
      const reserved = new Set([
        nameKey(value.shieldName ?? 'Shield'),
        nameKey(value.mottoName ?? 'Motto ribbon'),
      ]);
      for (const [key, name] of Object.entries(value.ornamentNames)) {
        if (!positions.includes(key as Slot) || !validName(name) || reserved.has(nameKey(name))) return null;
        reserved.add(nameKey(name));
        ornamentNames[key as Slot] = name.trim();
      }
    }
    const extras: Pick<Design, 'tertiary' | 'line' | 'fur' | 'furColor' | 'furBase' | 'ordinaries'> = {};
    if (value.tertiary !== undefined) {
      if (!isColor(value.tertiary)) return null;
      extras.tertiary = value.tertiary;
    }
    if (value.line !== undefined) {
      const line = lines.find((l) => l.id === value.line);
      if (!line || !partitions.some((p) => p.id === value.division)) return null;
      extras.line = line.id;
    }
    if (value.fur !== undefined) {
      const fur = furs.find((f) => f.id === value.fur);
      if (!fur || !isColor(value.furColor) || !isColor(value.furBase)) return null;
      extras.fur = fur.id;
      extras.furBase = value.furBase;
      extras.furColor = value.furColor;
    } else if (value.furColor !== undefined || value.furBase !== undefined) return null;
    if (value.ordinaries !== undefined) {
      if (
        !Array.isArray(value.ordinaries) ||
        value.ordinaries.length > maxOrdinaries ||
        ordinaries.some((o) => o.id === value.division)
      )
        return null;
      const reserved = new Set(
        [
          value.shieldName ?? 'Shield',
          value.mottoName ?? 'Motto ribbon',
          ...Object.values(ornamentNames),
        ].map(nameKey),
      );
      const stack: OrdinaryLayer[] = [];
      for (const o of value.ordinaries) {
        if (
          !isRecord(o) ||
          typeof o.id !== 'string' ||
          !/^:ordinary-[1-9][0-9]{0,5}$/.test(o.id) ||
          stack.some((layer) => layer.id === o.id) ||
          typeof o.kind !== 'string' ||
          !ordinaries.some((shape) => shape.id === o.kind) ||
          !isColor(o.color) ||
          !inRange(o.width, 50, 150) ||
          typeof o.visible !== 'boolean' ||
          !optional(o.name, validName)
        )
          return null;
        const name = o.name?.trim() ?? ordinaryName(o.kind);
        if (reserved.has(nameKey(name))) return null;
        reserved.add(nameKey(name));
        stack.push({ id: o.id, kind: o.kind, width: o.width, visible: o.visible, color: o.color, name });
      }
      extras.ordinaries = stack;
    }
    const ids = new Set<string>();
    const layers: Layer[] = [];
    for (const item of value.layers) {
      if (
        !isRecord(item) ||
        typeof item.id !== 'string' ||
        !/^[a-zA-Z0-9_-]{1,96}$/.test(item.id) ||
        ids.has(item.id) ||
        typeof item.symbol !== 'string' ||
        (!catalogById.has(item.symbol) && !uploadIds.has(item.symbol))
      )
        return null;
      if (
        !inRange(item.x, bounds.minX, bounds.maxX) ||
        !inRange(item.y, bounds.minY, bounds.maxY) ||
        !inRange(item.size, 20, 480) ||
        !inRange(item.rotation, -360, 360) ||
        !isColor(item.color) ||
        !optional(item.tint, isColor) ||
        typeof item.flip !== 'boolean'
      )
        return null;
      if (!optional(item.name, validName) || !optional(item.group, validName)) return null;
      if (!optional(item.ordinal, validOrdinal) || (item.ordinal !== undefined && item.name !== undefined))
        return null;
      ids.add(item.id);
      layers.push({
        id: item.id,
        symbol: item.symbol,
        ...(item.name !== undefined ? { name: item.name.trim() } : {}),
        ...(item.group !== undefined ? { group: item.group.trim() } : {}),
        ...(item.ordinal !== undefined ? { ordinal: item.ordinal } : {}),
        x: item.x,
        y: item.y,
        size: item.size,
        rotation: item.rotation,
        color: item.color,
        ...(item.tint !== undefined ? { tint: item.tint } : {}),
        flip: item.flip,
      });
    }
    // Reject ambiguous aliases and release orphaned members in older or hand-edited files.
    const groups = new Map<string, string>();
    for (const layer of layers) {
      if (!layer.group) continue;
      const key = nameKey(layer.group);
      if (groups.has(key) && groups.get(key) !== layer.group) return null;
      groups.set(key, layer.group);
      if (!layers.some((other) => other !== layer && other.group === layer.group)) delete layer.group;
    }
    return unpackField(
      distinguishLayers({
        ...extras,
        version: 1,
        ...(uploads !== undefined ? { uploads } : {}),
        ...(achievement ? { achievement } : {}),
        ...(value.ornamentNames !== undefined ? { ornamentNames } : {}),
        shape: value.shape as string,
        division: value.division as string,
        field: value.field,
        secondary: value.secondary,
        trim: value.trim,
        motto: value.motto,
        ...(ribbon ? { ribbon: ribbon.id } : {}),
        ...(value.ribbonColor ? { ribbonColor: value.ribbonColor } : {}),
        ...(value.ribbonText ? { ribbonText: value.ribbonText } : {}),
        ...(value.ribbonX !== undefined ? { ribbonX: value.ribbonX } : {}),
        ...(value.ribbonY !== undefined ? { ribbonY: value.ribbonY } : {}),
        ...(value.shieldName ? { shieldName: value.shieldName.trim() } : {}),
        ...(value.mottoName ? { mottoName: value.mottoName.trim() } : {}),
        layers,
      }),
    );
  } catch {
    return null;
  }
}
