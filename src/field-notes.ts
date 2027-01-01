/**
 * Maps the vector IDs in symbols.tsx to short descriptions and further reading.
 * The charge library displays these notes alongside the selected figure.
 * See src/README.md for the catalog structure.
 */
const parker = 'https://www.heraldsnet.org/saitou/parker/';
const mistholme = 'https://mistholme.com/dictionary/';

export const fieldNotes: Record<string, { note: string; source: string }> = {
  crown: {
    note: 'A pointed open crown; heraldic crown forms vary, so specify the intended type.',
    source: parker + 'Jpglossc.htm',
  },
  sword: {
    note: 'An upright sword, with its blade, guard, grip and pommel clearly distinguished.',
    source: parker + 'Jpglosss.htm',
  },
  anchor: {
    note: 'The anchor is shown upright with its ring above and two flukes below.',
    source: mistholme + 'anchor/',
  },
  star: {
    note: 'Eight straight points identify this as an eight-pointed mullet rather than a wavy-rayed estoile.',
    source: mistholme + 'mullet/',
  },
  rose: {
    note: 'The heraldic rose is shown face-on, with five petals, barbs and a seeded centre.',
    source: parker + 'Jpglossr.htm',
  },
  cross: {
    note: 'A cross pattée widens toward the ends of all four arms.',
    source: parker + 'Jpglossc.htm',
  },
  book: {
    note: 'An open book displays both pages; distinguish it from a closed book when describing the charge.',
    source: parker + 'Jpglossb.htm',
  },
  moon: {
    note: 'This lunar crescent opens to the viewer’s right; the direction of its horns distinguishes its heraldic posture.',
    source: mistholme + 'crescent/',
  },
  key: {
    note: 'A key is recognized by its bow and wards; specify its diagonal placement and ward direction.',
    source: mistholme + 'key/',
  },
  mountain: {
    note: 'Rocky peaks distinguish a mountain from the rounded hillock of a heraldic mount.',
    source: mistholme + 'mount-mountain/',
  },
  heart: {
    note: 'The conventional heart is an armorial charge; flames or a crown are separate additions when present.',
    source: parker + 'Jpglossh.htm',
  },
  compass: {
    note: 'A modern compass-rose interpretation uses four long and four short points within a ring.',
    source: mistholme + 'mullet/',
  },
  tower: {
    note: 'A single battlemented tower faces the viewer, with visible doorway and masonry.',
    source: mistholme + 'tower/',
  },
  flame: {
    note: 'A heraldic flame has a compact body and several tongues rising upward.',
    source: mistholme + 'flame/',
  },
  lily: {
    note: 'The fleur-de-lis is a conventional three-petaled charge, distinct from a natural lily.',
    source: parker + 'Jpglossf.htm',
  },
  'vector-sun': {
    note: 'A face fills the disc of this sun in splendor. Straight and wavy rays alternate around it.',
    source: mistholme + 'sun/',
  },
  'vector-oak': {
    note: 'Lobed leaves and acorns identify this spreading oak. Visible roots are described as eradicated.',
    source: mistholme + 'tree/',
  },
  laurel: {
    note: 'Two leafy laurel branches form a wreath, with their stems meeting below.',
    source: parker + 'Jpglossl.htm',
  },
  wheat: {
    note: 'A garb is a sheaf tied around its middle; wheat is assumed unless another grain is named.',
    source: mistholme + 'garb/',
  },
  acorn: {
    note: 'An acorn combines a rounded nut and textured cup, with its short stalk above here.',
    source: 'https://mistholme.com/page/2/?type=fruit',
  },
  grape: {
    note: 'Grapes are depicted as a cluster, normally with their stem toward the top.',
    source: 'https://mistholme.com/?type=fruit',
  },
  thistle: {
    note: 'The thistle is shown in profile, with a prickly head and leaves on its stem.',
    source: mistholme + 'thistle/',
  },
  tulip: {
    note: 'The tulip is a Society charge shown in profile with its cup open rather than in bud.',
    source: 'https://mistholme.com/?type=flowers',
  },
  arrow: {
    note: 'The arrow’s head and feathered tail make its direction clear; this example points upward.',
    source: parker + 'Jpglossa.htm',
  },
  axe: {
    note: 'A battle axe is identified by its cutting head and long haft; blade orientation should remain clear.',
    source: parker + 'Jpglossa.htm',
  },
  spear: {
    note: 'The spear pairs a pointed head with a long shaft, shown upright here.',
    source: parker + 'Jpglosss.htm',
  },
  helmet: {
    note: 'A helmet can be a charge within the shield as well as part of an achievement above it.',
    source: mistholme + 'helm/',
  },
  gauntlet: {
    note: 'A gauntlet is an armored hand covering; this open example presents the palm to the viewer.',
    source: 'https://mistholme.com/?type=armor',
  },
  chalice: {
    note: 'The chalice is a stemmed cup with a broad bowl and foot, shown upright.',
    source: parker + 'Jpglossc.htm',
  },
  harp: {
    note: 'The harp’s triangular frame and visible strings distinguish it from the classical lyre.',
    source: mistholme + 'harp/',
  },
  lyre: {
    note: 'A classical lyre has two curved arms joined by a crossbar carrying the strings.',
    source: parker + 'Jpglossl.htm',
  },
  bell: {
    note: 'The church bell has a suspension loop, flared rim and clapper visible beneath it.',
    source: parker + 'Jpglossb.htm',
  },
  scales: {
    note: 'A pair of balances displays two suspended pans on opposite ends of a horizontal beam.',
    source: parker + 'Jpglossb.htm',
  },
  hourglass: {
    note: 'The hourglass is shown upright, with two bulbs joined at a narrow waist.',
    source: parker + 'Jpglossh.htm',
  },
  'vector-ship': {
    note: 'A sailing ship is shown broadside; its sails, mast and hull distinguish it from an oared galley.',
    source: mistholme + 'ship/',
  },
  wheel: {
    note: 'This modern nautical wheel has handles beyond its rim; historical wheel charges also include cart and mill wheels.',
    source: parker + 'Jpglossw.htm',
  },
  shell: {
    note: 'The escallop is a fan-shaped shell with radiating ribs and two small ears at its hinge.',
    source: parker + 'Jpglosss.htm',
  },
  trident: {
    note: 'Neptune’s trident has three prongs on a single shaft, pointing upward here.',
    source: parker + 'Jpglosst.htm',
  },
  feather: {
    note: 'A feather is recognized by its central quill and barbs; this example is placed diagonally.',
    source: parker + 'Jpglossf.htm',
  },
  quill: {
    note: 'This writing motif combines a feather pen with an inkwell; describe both elements when composing a blazon.',
    source: parker + 'Jpsynop.htm',
  },
  bolt: {
    note: 'A modern zigzag lightning symbol; the classical heraldic thunderbolt is a different, often winged device.',
    source: parker + 'Jpglosst.htm',
  },
  diamond: {
    note: 'This faceted gemstone represents a jewel rather than the plain diamond-shaped heraldic lozenge.',
    source: parker + 'Jpglossd.htm',
  },
  orb: {
    note: 'The sovereign orb is a globe surmounted by a cross, also called a mound.',
    source: parker + 'Jpglosso.htm',
  },
  knot: {
    note: 'A modern interlaced square-and-diamond motif, related visually to heraldic fretwork rather than a named historical knot.',
    source: parker + 'Jpglossf.htm',
  },
  horseshoe: {
    note: 'The horseshoe is identified by its open curve and nail holes; its open end points upward here.',
    source: parker + 'Jpglossh.htm',
  },
  torch: {
    note: 'A torch is a handheld shaft topped by flame; keep it distinct from a tower-mounted beacon.',
    source: parker + 'Jpglosst.htm',
  },
  scroll: {
    note: 'A parchment roll is opened to display its surface, with curled ends indicating the rolled material.',
    source: parker + 'Jpglossr.htm',
  },
  'vector-castle': {
    note: 'Three towers and a connecting wall form this castle, with a central gate facing the viewer.',
    source: parker + 'Jpglossc.htm',
  },
  path: {
    note: 'A modern road motif narrowing toward the distance; compare wavy ordinaries, without treating this as a historical road charge.',
    source: parker + 'Jpglossw.htm',
  },
};
