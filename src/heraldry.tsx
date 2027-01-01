/**
 * Original shield silhouettes, independent ordinary layers, patterned furs and partition edges.
 * Inputs: portable field settings, optional ordinary selection and user-selected colors.
 * Output: self-contained SVG groups in the 600 × 660 canvas coordinate space,
 * with clipped layered fields, portable pattern definitions and editor-only selection outlines.
 * Context: see README.md; definitions are scoped per component for safe reuse.
 */
import { useId } from 'react';

export const shields: { id: string; name: string; path: string }[] = [
  {
    id: 'heater',
    name: 'Classic heater',
    path: 'M78 66 Q300 91 522 66 L508 293 Q496 445 300 543 Q104 445 92 293Z',
  },
  {
    id: 'french',
    name: 'French',
    path: 'M78 66 H522 V322 Q522 455 348 512 L300 544 L252 512 Q78 455 78 322Z',
  },
  {
    id: 'spanish',
    name: 'Spanish',
    path: 'M82 66 H518 V325 C518 459 426 541 300 541 C174 541 82 459 82 325Z',
  },
  {
    id: 'kite',
    name: 'Norman kite',
    path: 'M300 63 C421 63 513 115 513 228 C513 354 399 465 300 546 C201 465 87 354 87 228 C87 115 179 63 300 63Z',
  },
  { id: 'round', name: 'Round shield', path: 'M300 65 A235 235 0 1 1 299.99 65Z' },
  {
    id: 'renaissance',
    name: 'Renaissance',
    path: 'M88 70 Q194 101 300 64 Q406 101 512 70 L492 218 Q533 352 466 417 Q410 472 300 541 Q190 472 134 417 Q67 352 108 218Z',
  },
  {
    id: 'tournament',
    name: 'Tournament',
    path: 'M83 68 H517 V120 Q439 123 466 189 L517 204 V304 Q506 440 300 543 Q94 440 83 304Z',
  },
  {
    id: 'baroque',
    name: 'Baroque',
    path: 'M300 65 Q397 98 483 68 L516 116 Q459 137 486 202 Q532 321 484 404 Q416 472 300 543 Q184 472 116 404 Q68 321 114 202 Q141 137 84 116 L117 68 Q203 98 300 65Z',
  },
  { id: 'lozenge', name: 'Lozenge', path: 'M300 63 L530 302 L300 543 L70 302Z' },
  {
    id: 'pavise',
    name: 'Pavise',
    path: 'M104 87 Q300 48 496 87 L519 487 Q410 523 300 541 Q190 523 81 487Z',
  },
  {
    id: 'pointed',
    name: 'Gothic',
    path: 'M80 94 L144 65 L300 94 L456 65 L520 94 V286 Q507 432 300 544 Q93 432 80 286Z',
  },
  {
    id: 'cartouche',
    name: 'Oval cartouche',
    path: 'M300 65 C433 65 520 160 520 298 C520 433 417 534 300 544 C183 534 80 433 80 298 C80 160 167 65 300 65Z',
  },
];

export type FieldChoice = { id: string; name: string; note: string; source: string };
const guide = 'https://www.theheraldrysociety.com/wp-content/uploads/2018/03/Heraldry-For-Beginners.pdf';
const artGuide = 'https://www.gutenberg.org/files/69298/69298-h/69298-h.htm';
const choices = (rows: string[][], source = guide): FieldChoice[] =>
  rows.map(([id, name, note]) => ({ id, name, note, source }));
export const partitions = choices([
  ['per-pale', 'Per pale', 'Two fields divided vertically.'],
  ['per-fess', 'Per fess', 'Two fields divided horizontally.'],
  ['per-bend', 'Per bend', 'A diagonal division from the bearer’s right.'],
  ['per-bend-sinister', 'Per bend sinister', 'The opposite diagonal division.'],
  ['quarterly', 'Quarterly', 'Four alternating quarters.'],
  ['per-saltire', 'Per saltire', 'Four triangular fields meeting centrally.'],
  ['per-chevron', 'Per chevron', 'A raised, angled partition.'],
  ['per-chevron-reversed', 'Per chevron reversed', 'An inverted, angled partition.'],
  ['per-pall', 'Per pall', 'Three fields meet in a Y.'],
  ['per-pall-reversed', 'Per pall reversed', 'Three fields meet in an inverted Y.'],
  ['gyronny', 'Gyronny', 'Eight alternating sectors.'],
]);
export const patterns = choices(
  [
    ['chequy', 'Chequy', 'Alternating square compartments.'],
    ['lozengy', 'Lozengy', 'Alternating diamond compartments.'],
    ['paly', 'Paly', 'Repeated vertical stripes.'],
    ['barry', 'Barry', 'Repeated horizontal stripes.'],
    ['bendy', 'Bendy', 'Repeated diagonal stripes.'],
  ],
  artGuide,
);
export const ordinaries = choices([
  ['chief', 'Chief', 'A broad upper band.'],
  ['base', 'Base', 'A broad lower band.'],
  ['pale', 'Pale', 'A central vertical band.'],
  ['fess', 'Fess', 'A central horizontal band.'],
  ['bend', 'Bend', 'A broad diagonal band.'],
  ['bend-sinister', 'Bend sinister', 'The opposite diagonal band.'],
  ['chevron', 'Chevron', 'A raised angular band.'],
  ['chevron-reversed', 'Chevron reversed', 'An inverted angular band.'],
  ['cross', 'Cross', 'Joined vertical and horizontal bands.'],
  ['saltire', 'Saltire', 'Joined diagonal bands.'],
  ['bordure', 'Bordure', 'A band following the shield edge.'],
  ['pall', 'Pall', 'Three joined arms in a Y.'],
  ['pile', 'Pile', 'A downward tapering wedge.'],
  ['canton', 'Canton', 'A square in the dexter chief.'],
]);
export const lines = choices(
  [
    ['straight', 'Straight', 'An unbroken straight boundary.'],
    ['wavy', 'Wavy', 'A smoothly undulating boundary.'],
    ['indented', 'Indented', 'Repeated pointed teeth.'],
    ['embattled', 'Embattled', 'Square battlements along the boundary.'],
    ['engrailed', 'Engrailed', 'Scallops meet at outward points.'],
    ['invected', 'Invected', 'The reverse of engrailed scallops.'],
  ],
  artGuide,
);
export const furs = choices(
  [
    ['ermine', 'Ermine', 'Dark ermine tails on silver.'],
    ['ermines', 'Ermines', 'Silver ermine tails on black.'],
    ['erminois', 'Erminois', 'Dark ermine tails on gold.'],
    ['pean', 'Pean', 'Gold ermine tails on black.'],
    ['vair', 'Vair', 'Alternating bell-shaped blue and silver skins.'],
    ['counter-vair', 'Counter-vair', 'Like-colored bells face one another.'],
    ['vair-in-pale', 'Vair in pale', 'Bell rows align in vertical columns.'],
    ['vair-en-pointe', 'Vair en pointe', 'Bell rows alternate their orientation and offset.'],
    ['potent', 'Potent', 'Interlocking crutch-head shapes replace bells.'],
    ['counter-potent', 'Counter-potent', 'Like-colored crutch heads oppose one another.'],
  ],
  artGuide,
);
export function furColors(id: string): [string, string] {
  if (id === 'ermines') return ['#20232A', '#F7F7F2'];
  if (id === 'erminois') return ['#E7B541', '#20232A'];
  if (id === 'pean') return ['#20232A', '#E7B541'];
  if (id === 'ermine') return ['#F7F7F2', '#20232A'];
  return ['#F7F7F2', '#215298'];
}
export type OrdinaryLayer = {
  id: string;
  kind: string;
  color: string;
  width: number;
  name?: string;
  visible: boolean;
};
// Legacy field identifiers remain valid; new ordinary additions use independent layers.
export const divisions: FieldChoice[] = [
  { id: 'plain', name: 'Plain', note: 'A single undivided field.', source: guide },
  ...partitions,
  ...patterns,
  ...ordinaries,
];

function Division({ id }: { id: string }) {
  switch (id) {
    case 'per-pale':
      return <path d="M300 0H600V600H300Z" />;
    case 'per-fess':
      return <path d="M0 300H600V600H0Z" />;
    case 'quarterly':
      return <path d="M0 0H300V300H0ZM300 300H600V600H300Z" />;
    case 'chevron':
      return <path d="M0 376L300 177L600 376V467L300 268L0 467Z" />;
    case 'per-bend':
      return <path d="M0 0L600 600H0Z" />;
    case 'per-bend-sinister':
      return <path d="M600 0L0 600H600Z" />;
    case 'saltire':
      return <path d="M0 0H87L600 513V600H513L0 87ZM513 0H600V87L87 600H0V513Z" />;
    case 'cross':
      return <path d="M249 0H351V247H600V349H351V600H249V349H0V247H249Z" />;
    case 'chief':
      return <path d="M0 0H600V201H0Z" />;
    case 'base':
      return <path d="M0 421H600V600H0Z" />;
    case 'pale':
      return <path d="M235 0H365V600H235Z" />;
    case 'fess':
      return <path d="M0 238H600V362H0Z" />;
    case 'bend':
      return <path d="M-60 0H60L660 600H540Z" />;
    case 'chequy':
      return (
        <>
          {Array.from({ length: 64 }, (_, i) =>
            (Math.floor(i / 8) + (i % 8)) % 2 === 0 ? (
              <rect key={i} x={(i % 8) * 75} y={Math.floor(i / 8) * 75} width="75" height="75" />
            ) : null,
          )}
        </>
      );
    case 'lozengy':
      // Leave alternate diamonds as the underlying field; include the bottom and right edges.
      return (
        <>
          {Array.from({ length: 48 }, (_, i) => (
            <path
              key={i}
              d="M0 -60L45 0L0 60L-45 0Z"
              transform={`translate(${(i % 8) * 90} ${Math.floor(i / 8) * 120})`}
            />
          ))}
        </>
      );
    case 'gyronny':
      return <path d="M300 300L300 0H600ZM300 300L600 300V600ZM300 300L300 600H0ZM300 300L0 300V0Z" />;
    case 'paly':
      return (
        <>
          {[75, 225, 375, 525].map((x) => (
            <rect key={x} x={x} y="0" width="75" height="600" />
          ))}
        </>
      );
    default:
      return null;
  }
}

type Point = [number, number];
/** Build a bounded ornamental edge with exact endpoints, avoiding cumulative drift. */
function edge(a: Point, b: Point, line: string) {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    length = Math.hypot(dx, dy);
  if (line === 'straight' || !length) return `L${b.join(' ')}`;
  const count = Math.max(1, Math.round(length / 38));
  const point = (t: number, n = 0) =>
    `${(a[0] + dx * t - (dy / length) * n).toFixed(3)} ${(a[1] + dy * t + (dx / length) * n).toFixed(3)}`;
  let result = '';
  for (let i = 0; i < count; i++) {
    const t = i / count,
      step = 1 / count;
    if (line === 'wavy')
      result += `Q${point(t + step / 4, 14)} ${point(t + step / 2)} Q${point(t + (3 * step) / 4, -14)} ${point(t + step)}`;
    else if (line === 'indented') result += `L${point(t + step / 2, 11)} L${point(t + step)}`;
    else if (line === 'embattled')
      result += `L${point(t + step / 4)} L${point(t + step / 4, 12)} L${point(t + (3 * step) / 4, 12)} L${point(t + (3 * step) / 4)} L${point(t + step)}`;
    else result += `Q${point(t + step / 2, line === 'engrailed' ? 16 : -16)} ${point(t + step)}`;
  }
  return result;
}
function polygon(points: Point[], line: string) {
  return (
    `M${points[0].join(' ')}` +
    points.map((a, i) => edge(a, points[(i + 1) % points.length], line)).join('') +
    'Z'
  );
}
function Partition({ id, line, tertiary }: { id: string; line: string; tertiary: string }) {
  if (id === 'per-pall' || id === 'per-pall-reversed') {
    const reversed = id === 'per-pall-reversed';
    const left: Point[] = reversed
      ? [
          [-60, 660],
          [300, 300],
          [660, 660],
          [660, -60],
          [-60, -60],
        ]
      : [
          [-60, -60],
          [300, 300],
          [660, -60],
          [660, 660],
          [-60, 660],
        ];
    const right: Point[] = reversed
      ? [
          [300, -60],
          [660, -60],
          [660, 660],
          [300, 300],
        ]
      : [
          [300, 300],
          [660, -60],
          [660, 660],
          [300, 660],
        ];
    return (
      <>
        <path d={polygon(left, line)} />
        <path d={polygon(right, line)} fill={tertiary} />
      </>
    );
  }
  // The repeated fields intentionally keep their own geometric edges.
  if (!partitions.some((item) => item.id === id)) {
    if (id === 'barry')
      return (
        <>
          {[75, 225, 375, 525].map((y) => (
            <rect key={y} x="0" y={y} width="600" height="75" />
          ))}
        </>
      );
    if (id === 'bendy')
      return (
        <>
          {[-600, -300, 0, 300, 600].map((x) => (
            <path key={x} d={`M${x} 0h150l600 600h-150Z`} />
          ))}
        </>
      );
    return <Division id={id} />;
  }
  if (
    line === 'straight' &&
    ['per-pale', 'per-fess', 'per-bend', 'per-bend-sinister', 'quarterly', 'gyronny'].includes(id)
  )
    return <Division id={id} />;
  const regions: Record<string, Point[][]> = {
    'per-pale': [
      [
        [300, -60],
        [660, -60],
        [660, 660],
        [300, 660],
      ],
    ],
    'per-fess': [
      [
        [-60, 300],
        [660, 300],
        [660, 660],
        [-60, 660],
      ],
    ],
    'per-bend': [
      [
        [-60, -60],
        [660, 660],
        [-60, 660],
      ],
    ],
    'per-bend-sinister': [
      [
        [660, -60],
        [-60, 660],
        [660, 660],
      ],
    ],
    quarterly: [
      [
        [-60, -60],
        [300, -60],
        [300, 300],
        [-60, 300],
      ],
      [
        [300, 300],
        [660, 300],
        [660, 660],
        [300, 660],
      ],
    ],
    'per-saltire': [
      [
        [-60, -60],
        [660, -60],
        [300, 300],
      ],
      [
        [-60, 660],
        [300, 300],
        [660, 660],
      ],
    ],
    'per-chevron': [
      [
        [-60, 450],
        [300, 210],
        [660, 450],
        [660, 660],
        [-60, 660],
      ],
    ],
    'per-chevron-reversed': [
      [
        [-60, 150],
        [300, 390],
        [660, 150],
        [660, 660],
        [-60, 660],
      ],
    ],
    gyronny: [
      [
        [300, 300],
        [300, -60],
        [660, -60],
      ],
      [
        [300, 300],
        [660, 300],
        [660, 660],
      ],
      [
        [300, 300],
        [300, 660],
        [-60, 660],
      ],
      [
        [300, 300],
        [-60, 300],
        [-60, -60],
      ],
    ],
  };
  return (
    <>
      {regions[id]?.map((points, i) => (
        <path key={i} d={polygon(points, line)} />
      ))}
    </>
  );
}
function Ordinary({
  kind,
  width,
  path,
  outline = false,
}: {
  kind: string;
  width: number;
  path: string;
  outline?: boolean;
}) {
  const factor = Math.max(0.5, Math.min(1.5, Number.isFinite(width) ? width / 100 : 1));
  const w = 60 * factor;
  if (kind === 'bordure')
    return (
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth={outline ? 3 : 70 * factor}
        transform={
          outline ? `translate(${21 * factor} ${21 * factor}) scale(${1 - 0.07 * factor})` : undefined
        }
      />
    );
  if (kind === 'chief') return <path d={`M0 0H600V${66 + 135 * factor}H0Z`} />;
  if (kind === 'base') return <path d={`M0 ${543 - 122 * factor}H600V600H0Z`} />;
  if (kind === 'pale') return <path d={`M${300 - 65 * factor} 0h${130 * factor}v600h${-130 * factor}Z`} />;
  if (kind === 'fess') return <path d={`M0 ${300 - 62 * factor}h600v${124 * factor}H0Z`} />;
  if (kind === 'bend' || kind === 'bend-sinister')
    return (
      <path
        d={`M${-w} 0H${w}L${600 + w} 600H${600 - w}Z`}
        transform={kind === 'bend-sinister' ? 'translate(600 0) scale(-1 1)' : undefined}
      />
    );
  if (kind === 'chevron' || kind === 'chevron-reversed')
    return (
      <path
        d={`M0 ${421.5 - 45.5 * factor}L300 ${222.5 - 45.5 * factor}L600 ${421.5 - 45.5 * factor}V${421.5 + 45.5 * factor}L300 ${222.5 + 45.5 * factor}L0 ${421.5 + 45.5 * factor}Z`}
        transform={kind === 'chevron-reversed' ? 'translate(0 600) scale(1 -1)' : undefined}
      />
    );
  if (kind === 'cross') {
    const h = 51 * factor;
    return (
      <path
        d={`M${300 - h} 0H${300 + h}V${298 - h}H600V${298 + h}H${300 + h}V600H${300 - h}V${298 + h}H0V${298 - h}H${300 - h}Z`}
      />
    );
  }
  if (kind === 'saltire') {
    const h = 87 * factor;
    return (
      <path
        d={`M0 0H${h}L600 ${600 - h}V600H${600 - h}L0 ${h}ZM${600 - h} 0H600V${h}L${h} 600H0V${600 - h}Z`}
      />
    );
  }
  if (kind === 'pile') return <path d={`M${300 - 150 * factor} 0H${300 + 150 * factor}L300 510Z`} />;
  if (kind === 'canton') return <rect x="0" y="0" width={78 + 160 * factor} height={66 + 160 * factor} />;
  if (kind === 'pall')
    return (
      <path
        d={`M-30 -30L300 300L630 -30M300 300V660`}
        fill="none"
        stroke="currentColor"
        strokeWidth={outline ? 3 : 90 * factor}
        strokeLinejoin="miter"
      />
    );
  return null;
}
function FurPattern({ id, patternId, color }: { id: string; patternId: string; color: string }) {
  const ermine = ['ermine', 'ermines', 'erminois', 'pean'].includes(id);
  if (ermine)
    return (
      <pattern id={patternId} width="80" height="100" patternUnits="userSpaceOnUse">
        <g fill={color}>
          {[
            [20, 18],
            [60, 68],
          ].map(([x, y]) => (
            <g key={y} transform={`translate(${x} ${y})`}>
              <circle cx="0" cy="-6" r="2.6" />
              <circle cx="-6" cy="-2" r="2.6" />
              <circle cx="6" cy="-2" r="2.6" />
              <path d="M0 0C-2 9-4 15-9 19L0 16L9 19C4 15 2 9 0 0Z" />
            </g>
          ))}
        </g>
      </pattern>
    );
  const potent = id.includes('potent');
  const shape = potent ? 'M0 0H60V12H40V30H20V12H0Z' : 'M0 0H60L48 12L40 30H20L12 12Z';
  const counter = id.startsWith('counter-');
  const pointed = id === 'vair-en-pointe';
  const shift = id === 'vair-in-pale' || counter ? 0 : 30;
  return (
    <pattern id={patternId} width="60" height="60" patternUnits="userSpaceOnUse">
      <g fill={color}>
        {[-60, 0, 60].map((x) => (
          <g key={x}>
            <path d={shape} transform={`translate(${x} 0)`} />
            <path
              d={shape}
              transform={
                counter || pointed
                  ? `translate(${x + shift + 60} 60) rotate(180)`
                  : `translate(${x + shift} 30)`
              }
            />
          </g>
        ))}
      </g>
    </pattern>
  );
}
export function ShieldArt({
  shape,
  division,
  field,
  secondary,
  trim,
  line = 'straight',
  fur,
  furColor,
  furBase,
  tertiary = '#E7B541',
  ordinaries: ordinaryLayers = [],
  selectedOrdinary,
  selectOrdinary,
}: {
  shape: string;
  division: string;
  field: string;
  secondary: string;
  trim: string;
  line?: string;
  fur?: string;
  furColor?: string;
  furBase?: string;
  tertiary?: string;
  ordinaries?: OrdinaryLayer[];
  selectedOrdinary?: string;
  selectOrdinary?: (id: string) => void;
}) {
  const unique = useId().replace(/:/g, '');
  const clip = `shield-clip-${unique}`,
    pattern = `shield-fur-${unique}`;
  const path = (shields.find((s) => s.id === shape) ?? shields[0]).path;
  const activeFur = furs.some((item) => item.id === fur);
  const boundary = lines.some((item) => item.id === line) ? line : 'straight';
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <path d={path} />
        </clipPath>
        {activeFur && <FurPattern id={fur!} patternId={pattern} color={furColor ?? furColors(fur!)[1]} />}
      </defs>
      <path d={path} fill={activeFur ? (furBase ?? field) : field} />
      <g clipPath={`url(#${clip})`}>
        {activeFur && <path d={path} fill={`url(#${pattern})`} />}
        <g fill={secondary} color={secondary}>
          {ordinaries.some((item) => item.id === division) ? (
            <Ordinary kind={division} width={100} path={path} />
          ) : (
            <Partition id={division} line={boundary} tertiary={tertiary} />
          )}
        </g>
        {ordinaryLayers
          .filter((item) => item.visible)
          .map((item) => (
            <g
              key={item.id}
              fill={item.color}
              color={item.color}
              data-layer={selectOrdinary ? item.id : undefined}
              onClick={
                selectOrdinary
                  ? (event) => {
                      event.stopPropagation();
                      selectOrdinary(item.id);
                    }
                  : undefined
              }
              style={selectOrdinary ? { cursor: 'pointer' } : undefined}
            >
              <Ordinary kind={item.kind} width={item.width} path={path} />
              {selectOrdinary && selectedOrdinary === item.id && (
                <g
                  data-editor-only="true"
                  fill="none"
                  color="#315efb"
                  stroke="#315efb"
                  strokeWidth="3"
                  strokeDasharray="7 5"
                  pointerEvents="none"
                >
                  <Ordinary kind={item.kind} width={item.width} path={path} outline />
                </g>
              )}
            </g>
          ))}
        <path d={path} fill="none" stroke="#141920" strokeWidth="25" />
        <path d={path} fill="none" stroke={trim} strokeWidth="18" />
      </g>
      <path d={path} fill="none" stroke="#141920" strokeWidth="5" />
    </g>
  );
}
