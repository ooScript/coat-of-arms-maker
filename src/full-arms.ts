/**
 * Hand-placed full achievements for the template shelf, led by Valour and Rest.
 * Inputs are original catalog IDs, colors and positions in the shield's local space.
 * Each recipe produces an editable version-one project. The renderer, layer list
 * and file exporter all consume that same project. See src/README.md.
 */
import {
  figureColors,
  type Achievement,
  type Ornament,
  type Part,
  type SupporterKind,
  type ornaments,
} from './achievement';
import { furColors, ordinaries } from './heraldry';
import type { Design, Layer } from './model';

type Entry = (typeof ornaments)[number];
type Kind<C extends Entry['category']> = Extract<Entry, { category: C }>['id'];
type Frame = {
  sides: [SupporterKind, SupporterKind];
  mantle: Kind<'Mantling'>;
  helm: Kind<'Helmets'>;
  torse: Kind<'Torse'>;
  crest: Kind<'Crests'>;
  coronet: Kind<'Coronets'>;
  base: Kind<'Bases'>;
  cloth: string;
  metal: string;
  crestColors?: [string, string];
};
type Recipe = {
  id: string;
  name: string;
  shield: [shape: string, division: string, field: string, second: string, trim: string];
  line?: string;
  third?: string;
  fur?: [name: string, mark?: string];
  bands: [kind: string, color: string, width: number][];
  charges: Omit<Layer, 'id'>[];
  frame: Frame;
  scroll: [text: string, style: NonNullable<Design['ribbon']>, background: string, ink: string];
};

const gold = '#F2C352',
  ivory = '#FFF5DC',
  silver = '#DFEBF1',
  navy = '#173459',
  red = '#97283D',
  pine = '#165744',
  night = '#202339',
  teal = '#126578';

function charge(
  name: string,
  symbol: string,
  x: number,
  y: number,
  size: number,
  color = '#F9C646',
  flip = false,
  rotation = 0,
) {
  return { symbol, name, x, y, size, color, flip, rotation };
}

function mount(f: Frame): Achievement {
  const { metal, cloth, crestColors = [metal, cloth] } = f;
  const part = (kind: Ornament, primary = metal, secondary = cloth): Part => ({
    kind,
    primary,
    secondary,
    visible: true,
    scale: 100,
    x: 0,
    y: 0,
  });
  const side = (kind: SupporterKind): Part => ({
    ...part(kind, kind === 'unicorn' ? ivory : metal),
    ...figureColors(kind),
  });
  return {
    enabled: true,
    linked: false,
    pieces: {
      left: side(f.sides[0]),
      right: side(f.sides[1]),
      mantle: part(f.mantle, cloth, metal),
      helm: part(f.helm, '#DAE2EE', cloth),
      torse: part(f.torse),
      coronet: part(f.coronet),
      crest: part(f.crest, ...crestColors),
      base: part(f.base, f.base === 'grass' ? '#558950' : f.base === 'reef' ? '#659FB8' : '#A7B4C8', cloth),
    },
  };
}

function compose(recipe: Recipe) {
  const {
    id,
    name,
    shield: [shape, division, field, secondary, trim],
    scroll: [motto, ribbon, ribbonColor, ribbonText],
    frame,
    fur,
    line,
    third,
  } = recipe;
  const design: Design = {
    version: 1,
    shape,
    division,
    field,
    secondary,
    trim,
    motto,
    ribbon,
    ribbonColor,
    ribbonText,
    ...(line ? { line } : {}),
    ...(third ? { tertiary: third } : {}),
    ...(fur ? { fur: fur[0], furBase: field, furColor: fur[1] ?? furColors(fur[0])[1] } : {}),
    ordinaries: recipe.bands.map(([kind, color, width], i) => ({
      id: ':ordinary-' + (i + 1),
      kind,
      name: ordinaries.find((o) => o.id === kind)!.name,
      color,
      width,
      visible: true,
    })),
    layers: recipe.charges.map((layer, i) => ({ ...layer, id: id + '-' + (i + 1) })),
    achievement: mount(frame),
  };
  return { id, name, design };
}

// The gold of the two flanking lions and the wall trim follow the original
// double-lion drawing, independently of the navy mantle and phoenix.
function valourAndRest() {
  const recipe = compose({
    id: 'valour-and-rest',
    name: 'Valour and Rest',
    shield: ['heater', 'per-fess', '#FFF8E5', '#16355D', '#172C44'],
    line: 'wavy',
    fur: ['ermine', '#1B324B'],
    bands: [['bordure', '#E9B546', 73]],
    charges: [
      charge('Lion in motion', 'lion-passant-profile', 300, 193, 216),
      charge('Lion at rest', 'lion-couchant', 300, 384, 226),
    ],
    frame: {
      sides: ['lion', 'lion'],
      mantle: 'slashed',
      helm: 'barred',
      torse: 'torse-broad',
      coronet: 'fleur-coronet',
      crest: 'phoenix-crest',
      base: 'wall',
      metal: '#E9B546',
      cloth: '#16355D',
      crestColors: ['#E9B546', '#A52937'],
    },
    scroll: ['VALOUR AND REST', 'gothic', '#16355D', '#FFF8E5'],
  });
  const { left, right, base } = recipe.design.achievement!.pieces;
  for (const lion of [left, right]) {
    lion.primary = '#F6C751';
    lion.secondary = '#A22C3C';
  }
  base.secondary = '#A22C3C';
  return recipe;
}

export const fullArms = [
  valourAndRest(),
  compose({
    id: 'hart-of-the-glen',
    name: 'Hart of the Glen',
    shield: ['renaissance', 'per-chevron', pine, ivory, gold],
    line: 'engrailed',
    bands: [['bordure', gold, 52]],
    charges: [
      charge('Western acorn', 'acorn', 180, 166, 82, gold),
      charge('Eastern acorn', 'acorn', 420, 166, 82, gold, true),
      charge('Woodland star', 'star', 300, 149, 56, ivory),
      charge('Springing hart', 'stag-springing', 300, 363, 213),
    ],
    frame: {
      sides: ['stag', 'stag'],
      mantle: 'leaf',
      helm: 'sallet',
      torse: 'torse-knotted',
      coronet: 'oak-coronet',
      crest: 'oak-crest',
      base: 'grass',
      metal: '#E5B361',
      cloth: pine,
      crestColors: ['#399561', '#EDBD53'],
    },
    scroll: ['FREE AMONG THE PINES', 'laurel', pine, ivory],
  }),
  compose({
    id: 'wings-and-crowns',
    name: 'Wings and Crowns',
    shield: ['french', 'quarterly', red, ivory, night],
    bands: [
      ['cross', gold, 51],
      ['bordure', navy, 51],
    ],
    charges: [
      charge('Folded wings', 'eagle-close', 193, 183, 145),
      charge('Standing lion', 'lion-statant', 408, 186, 147),
      charge('Seated lion', 'lion-sejant', 211, 386, 132),
      charge('Rising wings', 'eagle-rising', 390, 380, 135, '#F9C646', true),
    ],
    frame: {
      sides: ['eagle', 'lion'],
      mantle: 'feather',
      helm: 'barred',
      torse: 'torse-arched',
      coronet: 'ducal-coronet',
      crest: 'demi-eagle',
      base: 'wall',
      metal: gold,
      cloth: red,
    },
    scroll: ['IN ONE ACCORD', 'pennant', red, ivory],
  }),
  compose({
    id: 'jade-estuary',
    name: 'Jade Estuary',
    shield: ['spanish', 'per-fess', '#FFEDC3', teal, '#163D4C'],
    line: 'wavy',
    bands: [['bordure', '#E3A946', 58]],
    charges: [
      charge('Jade guardian', 'dragon-couchant', 300, 193, 245),
      charge('West pearl', 'device-roundel', 151, 196, 38, '#C44536'),
      charge('East pearl', 'device-roundel', 449, 196, 38, '#C44536'),
      charge('Mariner’s trident', 'trident', 300, 396, 145, ivory),
      charge('Left star', 'star', 199, 371, 55, gold),
      charge('Right star', 'star', 401, 371, 55, gold),
    ],
    frame: {
      sides: ['dragon', 'sea-lion'],
      mantle: 'feather',
      helm: 'frog-mouth',
      torse: 'torse-ribboned',
      coronet: 'naval-coronet',
      crest: 'demi-heron',
      base: 'reef',
      metal: '#FFD784',
      cloth: '#087269',
      crestColors: [ivory, '#007C80'],
    },
    scroll: ['WHERE RIVERS MEET', 'wave', '#095B5A', ivory],
  }),
  compose({
    id: 'moonlit-pass',
    name: 'Moonlit Pass',
    shield: ['pointed', 'per-pale', silver, '#342855', '#182036'],
    line: 'indented',
    bands: [['bordure', silver, 54]],
    charges: [
      charge('Mountain wolf', 'wolf-rampant', 208, 263, 187, '#F9C646', true),
      charge('Winter moon', 'moon', 400, 201, 138, ivory),
      charge('Guiding star', 'star', 384, 352, 67, gold),
      charge('North star', 'star', 452, 298, 40, ivory),
    ],
    frame: {
      sides: ['wolf', 'raven'],
      mantle: 'slashed',
      helm: 'bascinet',
      torse: 'torse-arched',
      coronet: 'antique-coronet',
      crest: 'paired-wings',
      base: 'wall',
      metal: silver,
      cloth: '#42336B',
    },
    scroll: ['THROUGH THE NIGHT', 'gothic', '#35274F', ivory],
  }),
  compose({
    id: 'flight-of-dawn',
    name: 'Flight of Dawn',
    shield: ['heater', 'per-bend', ivory, '#2C5784', navy],
    bands: [['bend', red, 78]],
    charges: [
      charge('Eagle taking flight', 'eagle-rising', 388, 181, 166, '#F9C646', true),
      charge('Sun in splendour', 'vector-sun', 205, 351, 146, gold),
      charge('Upper lozenge', 'diamond', 178, 178, 47, ivory),
      charge('Centre lozenge', 'diamond', 280, 280, 47, ivory),
      charge('Lower lozenge', 'diamond', 385, 385, 47, ivory),
    ],
    frame: {
      sides: ['pegasus', 'pegasus'],
      mantle: 'feather',
      helm: 'close',
      torse: 'torse',
      coronet: 'antique-coronet',
      crest: 'phoenix-crest',
      base: 'reef',
      metal: '#F2B546',
      cloth: '#2F5F94',
      crestColors: ['#F4B339', '#B0402B'],
    },
    scroll: ['INTO THE LIGHT', 'split', navy, gold],
  }),
  compose({
    id: 'rose-of-the-vale',
    name: 'Rose of the Vale',
    shield: ['baroque', 'per-saltire', '#721C3B', '#FFF3D6', '#651C32'],
    bands: [['saltire', '#D89E45', 53]],
    charges: [
      charge('Upper rose', 'rose', 300, 167, 101, '#BF2D4C'),
      charge('Lower rose', 'rose', 300, 430, 100, '#BF2D4C'),
      charge('West lily', 'fleur', 166, 293, 106, ivory),
      charge('East lily', 'fleur', 434, 293, 106, ivory),
      charge('Knot at the crossing', 'device-annulet', 300, 300, 76, '#8A153D'),
    ],
    frame: {
      sides: ['swan', 'swan'],
      mantle: 'leaf',
      helm: 'close',
      torse: 'torse-ribboned',
      coronet: 'fleur-coronet',
      crest: 'ostrich-plume',
      base: 'reef',
      metal: '#FDD687',
      cloth: '#922946',
      crestColors: ['#FFF1DF', '#922946'],
    },
    scroll: ['GRACE IN BLOOM', 'laurel', '#84223D', ivory],
  }),
  compose({
    id: 'windward-rider',
    name: 'Windward Rider',
    shield: ['round', 'per-chevron-reversed', '#266AA2', ivory, navy],
    line: 'invected',
    bands: [['bordure', gold, 63]],
    charges: [
      charge('Galloping horse', 'horse-courant', 300, 231, 271),
      charge('Sky star', 'star', 300, 142, 45, gold),
      charge('Wind rose', 'compass', 300, 436, 90, navy),
    ],
    frame: {
      sides: ['greyhound', 'greyhound'],
      mantle: 'feather',
      helm: 'sallet',
      torse: 'torse-knotted',
      coronet: 'naval-coronet',
      crest: 'paired-wings',
      base: 'reef',
      metal: ivory,
      cloth: '#29678D',
    },
    scroll: ['RIDE THE WIND', 'wave', '#163C5D', ivory],
  }),
  compose({
    id: 'warden-of-the-gate',
    name: 'Warden of the Gate',
    shield: ['pavise', 'per-fess', '#87263B', '#154D66', night],
    line: 'embattled',
    bands: [['bordure', '#E5BF78', 58]],
    charges: [
      charge('Gatehouse', 'vector-castle', 300, 187, 164, ivory),
      charge('West key', 'key', 171, 201, 89, gold, false, -30),
      charge('East key', 'key', 429, 201, 89, gold, true, 30),
      charge('Griffin on patrol', 'griffin-passant', 300, 401, 215),
    ],
    frame: {
      sides: ['knight', 'wyvern'],
      mantle: 'slashed',
      helm: 'great',
      torse: 'torse-broad',
      coronet: 'mural-coronet',
      crest: 'tower-crest',
      base: 'wall',
      metal: '#F0CA71',
      cloth: '#86243B',
      crestColors: [silver, red],
    },
    scroll: ['GUARD THE GATE', 'seal', '#811C32', ivory],
  }),
  compose({
    id: 'oaks-of-autumn',
    name: 'Oaks of Autumn',
    shield: ['french', 'per-pall-reversed', '#F7DE99', ivory, '#623B27'],
    third: '#1F5845',
    bands: [['bordure', '#A06030', 55]],
    charges: [
      charge('Stag on the move', 'stag-trippant', 197, 174, 161, '#F9C646', true),
      charge('Resting stag', 'stag-lodged', 407, 178, 168),
      charge('Golden oak', 'vector-oak', 300, 412, 143, pine),
      charge('West oak leaf', 'nature-oak-leaf', 184, 323, 80, pine, false, -32),
      charge('East oak leaf', 'nature-oak-leaf', 416, 323, 80, gold, true, 32),
    ],
    frame: {
      sides: ['bear', 'stag'],
      mantle: 'leaf',
      helm: 'bascinet',
      torse: 'torse-knotted',
      coronet: 'maple-coronet',
      crest: 'stag-head',
      base: 'grass',
      metal: '#DDA460',
      cloth: '#6C2E23',
    },
    scroll: ['IN SEASON AND IN TIME', 'scroll', '#FBDE94', '#54281A'],
  }),
  compose({
    id: 'honeywood',
    name: 'Honeywood',
    shield: ['spanish', 'plain', '#FFF0C9', '#DEA637', '#213E39'],
    bands: [
      ['chief', pine, 79],
      ['base', pine, 70],
      ['bordure', '#DEA637', 57],
    ],
    charges: [
      charge('Left worker', 'bee', 182, 129, 71, gold),
      charge('Centre worker', 'bee', 300, 129, 71, gold),
      charge('Right worker', 'bee', 418, 129, 71, gold),
      charge('Walking bear', 'bear-passant', 300, 313, 290),
      charge('Meadow flower', 'nature-daisy', 300, 483, 49, ivory),
    ],
    frame: {
      sides: ['bear', 'bear'],
      mantle: 'leaf',
      helm: 'barred',
      torse: 'torse-arched',
      coronet: 'oak-coronet',
      crest: 'oak-crest',
      base: 'grass',
      metal: '#E7AE34',
      cloth: pine,
      crestColors: ['#277545', '#F0BE56'],
    },
    scroll: ['TOGETHER WE THRIVE', 'classic', pine, ivory],
  }),
  compose({
    id: 'golden-ascent',
    name: 'Golden Ascent',
    shield: ['heater', 'per-bend-sinister', '#761C32', navy, '#F2C352'],
    line: 'indented',
    bands: [['base', '#E3B344', 60]],
    charges: [
      charge('Leaping lion', 'lion-salient', 213, 198, 193, '#F9C646', true),
      charge('Sword of resolve', 'sword', 380, 349, 176, ivory, false, 34),
      charge('Summit star', 'star', 390, 138, 61, gold),
      charge('Hilt star', 'star', 211, 402, 59, gold),
    ],
    frame: {
      sides: ['bull', 'lion'],
      mantle: 'slashed',
      helm: 'frog-mouth',
      torse: 'torse-ribboned',
      coronet: 'palisado-coronet',
      crest: 'arm-sword',
      base: 'wall',
      metal: gold,
      cloth: navy,
    },
    scroll: ['DARE THE HEIGHTS', 'pennant', red, ivory],
  }),
  compose({
    id: 'house-of-letters',
    name: 'House of Letters',
    shield: ['renaissance', 'per-pall', '#25204B', '#923448', night],
    third: '#ABCEE0',
    bands: [['pall', gold, 59]],
    charges: [
      charge('Open volume', 'book', 300, 175, 126, ivory),
      charge('Arts', 'lyre', 190, 290, 119, gold),
      charge('Discovery', 'armory-mariners-astrolabe', 410, 290, 123, ivory),
      charge('Seal of the house', 'rose', 300, 307, 73, '#B92D40'),
      charge('Guiding light', 'star', 300, 435, 48, navy),
    ],
    frame: {
      sides: ['angel', 'unicorn'],
      mantle: 'leaf',
      helm: 'barred',
      torse: 'torse',
      coronet: 'fleur-coronet',
      crest: 'ostrich-plume',
      base: 'wall',
      metal: gold,
      cloth: '#37345F',
      crestColors: [ivory, '#882B43'],
    },
    scroll: ['LEARN AND SHARE', 'seal', '#332C58', ivory],
  }),
  compose({
    id: 'border-riders',
    name: 'Border Riders',
    shield: ['pavise', 'per-fess', '#832D2C', '#F5DAB0', '#252E39'],
    bands: [
      ['fess', night, 67],
      ['bordure', '#DEA44D', 62],
    ],
    charges: [
      charge('Patrol horse', 'horse-passant', 300, 174, 175),
      charge('West spur', 'star', 188, 300, 56, gold),
      charge('Middle spur', 'star', 300, 300, 56, gold),
      charge('East spur', 'star', 412, 300, 56, gold),
      charge('Tracking wolf', 'wolf-passant', 300, 418, 202, '#F9C646', true),
    ],
    frame: {
      sides: ['bull', 'wolf'],
      mantle: 'slashed',
      helm: 'sallet',
      torse: 'torse-broad',
      coronet: 'palisado-coronet',
      crest: 'paired-horns',
      base: 'grass',
      metal: '#E5BA73',
      cloth: '#7D3030',
    },
    scroll: ['EVER ON THE ROAD', 'split', night, gold],
  }),
  compose({
    id: 'keeper-of-dreams',
    name: 'Keeper of Dreams',
    shield: ['cartouche', 'plain', '#242143', '#60508C', '#171D38'],
    fur: ['pean', '#D9B064'],
    bands: [
      ['fess', '#116D70', 140],
      ['bordure', '#CCA059', 55],
    ],
    charges: [
      charge('Sleeping lion', 'lion-dormant', 300, 301, 245),
      charge('Evening crescent', 'moon', 300, 154, 92, ivory),
      charge('Morning star', 'star', 300, 442, 76, ivory),
    ],
    frame: {
      sides: ['unicorn', 'unicorn'],
      mantle: 'feather',
      helm: 'bascinet',
      torse: 'torse-arched',
      coronet: 'ducal-coronet',
      crest: 'paired-horns',
      base: 'grass',
      metal: '#E8BF6B',
      cloth: '#514278',
      crestColors: [ivory, '#805299'],
    },
    scroll: ['IN QUIET STRENGTH', 'scroll', '#4A376C', ivory],
  }),
  compose({
    id: 'north-by-star',
    name: 'North by Star',
    shield: ['round', 'gyronny', '#143C61', '#3D7694', night],
    bands: [['bordure', '#E6AC45', 72]],
    charges: [
      charge('Ivory dial', 'device-roundel', 300, 300, 307, ivory),
      charge('Compass rose', 'compass', 300, 300, 239, '#18476A'),
      charge('North', 'star', 300, 139, 44, gold),
      charge('East', 'star', 475, 300, 52, gold),
      charge('South', 'star', 300, 475, 52, gold),
      charge('West', 'star', 125, 300, 52, gold),
    ],
    frame: {
      sides: ['heron', 'heron'],
      mantle: 'feather',
      helm: 'close',
      torse: 'torse-ribboned',
      coronet: 'naval-coronet',
      crest: 'demi-heron',
      base: 'reef',
      metal: gold,
      cloth: teal,
      crestColors: [silver, '#23798D'],
    },
    scroll: ['OUR STAR HOLDS TRUE', 'wave', navy, ivory],
  }),
];
