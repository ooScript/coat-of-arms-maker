/**
 * Draws crosses and geometric devices in the charge library.
 * Each device-* entry supplies a stable ID, field note and SVG geometry.
 * The paths inherit the selected tincture and dark outline. Open edges meet
 * at the arm junctions to keep small crosses legible. See src/README.md.
 */
import type { ReactNode } from 'react';

type Charge = {
  id: string;
  name: string;
  category: string;
  note: string;
  source: string;
  art: ReactNode;
};
const refs = {
  early: 'https://mistholme.com/page/8/?type=religious',
  fork: 'https://mistholme.com/page/6/?type=religious',
  middle: 'https://mistholme.com/page/4/?type=religious',
  orders: 'https://mistholme.com/page/5/?type=religious',
  late: 'https://mistholme.com/page/3/?type=religious',
  figures: 'https://mistholme.com/page/2/?type=conventional',
  circles: 'https://mistholme.com/?type=conventional',
  ordinaries: 'https://mistholme.com/?type=ordinaries',
  grammar: 'https://en.wikisource.org/wiki/Page:The_Grammar_of_Heraldry,_Cussans,_1866.djvu/36',
  guide: 'https://www.gutenberg.org/files/41617/41617-h/41617-h',
  ermine: 'https://heraldica.org/topics/ermine.htm',
};
function item(
  id: string,
  name: string,
  category: string,
  note: string,
  source: string,
  art: ReactNode,
): Charge {
  return { id: `device-${id}`, name, category, note, source, art };
}
// Four repeated arms construct one named form; rotations are never separate assets.
function arms(edge: number, path: string, extra?: ReactNode): ReactNode {
  // Each start and end sits at the inside corner of the next arm. An underlap
  // beneath the fill closes antialiasing seams without covering the ink.
  const span = 100 - edge * 2;
  return (
    <>
      <rect x={edge - 0.5} y={edge - 0.5} width={span + 1} height={span + 1} stroke="none" />
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a} 50 50)`}>
          <path d={path} />
          {extra}
        </g>
      ))}
    </>
  );
}
const plain = 'M42 42V8H58V42H92V58H58V92H42V58H8V42Z';
const potent = 'M42 42V24H30V10H70V24H58V42';
const fleur =
  'M43 43V31C29 35 25 21 32 17C38 15 42 23 44 25C39 15 47 10 50 7C53 10 61 15 56 25C58 23 62 15 68 17C75 21 71 35 57 31V43';
export const devices: Charge[] = [
  item(
    'moline',
    'Cross moline',
    'Crosses',
    'Each arm divides into outward curls, a form related to the millrind.',
    refs.middle,
    arms(42, 'M42 42V31C25 35 20 13 35 8C27 23 40 22 50 31C60 22 73 23 65 8C80 13 75 35 58 31V42'),
  ),
  item(
    'crosslet',
    'Cross crosslet',
    'Crosses',
    'A smaller transverse bar crosses each of the four main arms.',
    refs.fork,
    arms(
      43,
      'M43 43V29H31V19H43V8H57V19H69V29H57V43',
      <path d="M50 13V36M36 24H64" fill="none" strokeWidth="0.9" />,
    ),
  ),
  item(
    'bottony',
    'Cross bottony',
    'Crosses',
    'Rounded trefoil ends distinguish this common medieval cross treatment.',
    refs.early,
    arms(43, 'M43 43V31C26 33 28 15 41 20C34 4 66 4 59 20C72 15 74 33 57 31V43'),
  ),
  item(
    'potent',
    'Cross potent',
    'Crosses',
    'The transverse head at every extremity gives this cross four T-shaped ends.',
    refs.late,
    arms(42, potent),
  ),
  item(
    'fourchy',
    'Cross fourchy',
    'Crosses',
    'Each extremity forks into two angular branches.',
    refs.fork,
    arms(43, 'M43 43V30L28 14L38 8L50 23L62 8L72 14L57 30V43'),
  ),
  item(
    'fourchetty',
    'Cross fourchetty',
    'Crosses',
    'Wishbone-shaped ends appear in the medieval arms of van Damme.',
    refs.fork,
    arms(44, 'M44 44V34C32 30 27 19 28 8L39 8C39 21 45 23 50 25C55 23 61 21 61 8L72 8C73 19 68 30 56 34V44'),
  ),
  item(
    'flory',
    'Cross flory',
    'Crosses',
    'The limbs broaden directly into lily-like tips.',
    refs.fork,
    arms(43, fleur),
  ),
  item(
    'floretty',
    'Cross floretty',
    'Crosses',
    'Small fleurs-de-lis issue from the square ends of a straight cross.',
    refs.fork,
    arms(41, 'M41 41V28H45V23C30 25 34 12 42 18C40 12 47 9 50 7C53 9 60 12 58 18C66 12 70 25 55 23V28H59V41'),
  ),
  item(
    'formy-fitchy',
    'Cross formy fitchy',
    'Crosses',
    'The spreading upper arms accompany a pointed lower limb suitable for a planted cross.',
    refs.fork,
    <path d="M38 8H62L56 36L64 42L90 34V66L63 58L56 64L50 93L44 64L37 58L10 66V34L36 42L44 36Z" />,
  ),
  item(
    'pointed',
    'Cross pointed',
    'Crosses',
    'All four extremities terminate in points, rather than only the lower limb.',
    refs.middle,
    arms(42, 'M42 42V23H32L50 7L68 23H58V42'),
  ),
  item(
    'patriarchal',
    'Patriarchal cross',
    'Crosses',
    'Two unequal horizontal bars distinguish the patriarchal or Lorraine form.',
    refs.middle,
    <path d="M43 8H57V23H72V35H57V48H86V62H57V92H43V62H14V48H43V35H28V23H43Z" />,
  ),
  item(
    'patonce',
    'Cross patonce',
    'Crosses',
    'Broadening limbs finish in three pointed lobes.',
    refs.middle,
    arms(43, 'M43 43L40 29L25 17L40 20L50 7L60 20L75 17L60 29L57 43'),
  ),
  item(
    'parted-fretted',
    'Cross parted and fretted',
    'Crosses',
    'Pairs of narrow bands interlace to form the cross.',
    refs.middle,
    <>
      <path d="M33 8H43V92H33ZM57 8H67V92H57Z" />
      <path d="M8 33H92V43H8ZM8 57H92V67H8Z" />
      <path d="M33 29V47M43 29V47M57 53V71M67 53V71" fill="none" />
      <path d="M34.2 30H41.8V46H34.2ZM58.2 54H65.8V70H58.2Z" stroke="none" />
    </>,
  ),
  item(
    'nowy',
    'Cross nowy',
    'Crosses',
    'A circular swelling interrupts the center of this Society-accepted form.',
    refs.middle,
    <path d="M42 8H58V31A21 21 0 0 1 69 42H92V58H69A21 21 0 0 1 58 69V92H42V69A21 21 0 0 1 31 58H8V42H31A21 21 0 0 1 42 31Z" />,
  ),
  item(
    'maltese',
    'Maltese cross',
    'Crosses',
    'Deep notches separate the eight points of the spreading arms.',
    refs.orders,
    <path d="M24 8L50 26L76 8L64 36L92 24L74 50L92 76L64 64L76 92L50 74L24 92L36 64L8 76L26 50L8 24L36 36Z" />,
  ),
  item(
    'latin',
    'Latin cross',
    'Crosses',
    'The lower limb extends well below the transverse bar.',
    refs.orders,
    <path d="M42 8H58V32H86V48H58V92H42V48H14V32H42Z" />,
  ),
  item(
    'key-cross',
    'Key cross',
    'Crosses',
    'Lozenge-shaped terminals with small pommels characterize the Pisan key cross.',
    refs.orders,
    arms(
      44,
      'M44 44V31L32 22L50 10L68 22L56 31V44',
      <>
        <circle cx="50" cy="9" r="3" />
        <circle cx="31" cy="22" r="3" />
        <circle cx="69" cy="22" r="3" />
      </>,
    ),
  ),
  item(
    'jerusalem',
    'Jerusalem cross',
    'Crosses',
    'A central potent cross is accompanied by four small crosses in its quarters.',
    refs.orders,
    <>
      <g transform="translate(19 19) scale(.62)">{arms(42, potent)}</g>
      {[
        [17, 17],
        [72, 17],
        [17, 72],
        [72, 72],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} transform={`translate(${x} ${y})`} d="M4 0H9V4H13V9H9V13H4V9H0V4H4Z" />
      ))}
    </>,
  ),
  item(
    'santiago',
    'Cross of Santiago',
    'Crosses',
    'The sword-like lower limb and floriated upper arms identify the Santiago form.',
    refs.late,
    <>
      <path d="M45 32V21C34 26 30 15 40 14C42 16 45 18 46 19C42 12 48 9 50 7C52 9 58 12 54 19C55 18 58 16 60 14C70 15 66 26 55 21V32H66C61 20 76 19 76 28C82 23 87 29 92 32C87 35 82 41 76 36C76 45 61 44 66 36H55L59 57L50 93L41 57L45 36H34C39 44 24 45 24 36C18 41 13 35 8 32C13 29 18 23 24 28C24 19 39 20 34 32Z" />
      <path d="M50 43V78" fill="none" />
    </>,
  ),
  item(
    'brigid',
    'Saint Brigid cross',
    'Crosses',
    'Woven rushes produce the offset arms of this Society-adapted cross.',
    refs.late,
    <>
      <path d="M38 8H62V38H92V62H62V92H38V62H8V38H38Z" />
      {[42, 48, 54, 60].map((n) => (
        <path key={n} d={`M${n} 9V37M63 ${n}H91M${n} 63V91M9 ${n}H37`} fill="none" strokeWidth="1.5" />
      ))}
      <path d="M38 38H62V62H38ZM38 44H56V62M44 38V56H62M50 44V50H56" fill="none" />
    </>,
  ),
  item(
    'orthodox',
    'Orthodox cross',
    'Crosses',
    'A short upper bar and sloping footrest accompany the main crossbar in this later heraldic adaptation.',
    refs.late,
    <path d="M44 8H56V19H69V29H56V39H86V51H56V68L73 74V85L56 79V92H44V75L27 69V58L44 64V51H14V39H44V29H31V19H44Z" />,
  ),
  item(
    'rayonnant',
    'Cross rayonnant',
    'Crosses',
    'Flame-like rays emerge diagonally between the principal limbs.',
    refs.late,
    <>
      <path d="M40 39C25 38 34 18 15 12C22 28 9 31 39 45M61 40C62 25 82 34 88 15C72 22 69 9 55 39M60 61C75 62 66 82 85 88C78 72 91 69 61 55M39 60C38 75 18 66 12 85C28 78 31 91 45 61" />
      <path d={plain} />
    </>,
  ),
  item(
    'quarter-pierced',
    'Cross quarter-pierced',
    'Crosses',
    'A square opening at the crossing reveals the field beneath.',
    refs.late,
    <path fillRule="evenodd" d={`${plain} M43 43H57V57H43Z`} />,
  ),
  item(
    'quadrate',
    'Cross quadrate',
    'Crosses',
    'An enlarged square marks the junction of the four limbs.',
    refs.late,
    <path d="M43 8H57V33H67V43H92V57H67V67H57V92H43V67H33V57H8V43H33V33H43Z" />,
  ),
  item(
    'pomelly',
    'Cross pomelly',
    'Crosses',
    'Each limb ends in a round knob.',
    refs.late,
    arms(43, 'M43 43V27A10 10 0 1 1 57 27V43'),
  ),
  item(
    'annulety',
    'Cross annulety',
    'Crosses',
    'Open rings terminate the arms of this documented medieval form.',
    refs.early,
    <>
      {arms(44, 'M44 44V28H56V44')}{' '}
      {[0, 90, 180, 270].map((a) => (
        <path
          key={a}
          transform={`rotate(${a} 50 50)`}
          fillRule="evenodd"
          d="M50 8A12 12 0 1 1 50 32A12 12 0 1 1 50 8M50 15A5 5 0 1 0 50 25A5 5 0 1 0 50 15"
        />
      ))}
    </>,
  ),
  item(
    'ankh',
    'Ankh',
    'Crosses',
    'The loop replaces the upper limb in this Egyptian form used as a Society adaptation.',
    refs.early,
    <path
      fillRule="evenodd"
      d="M43 48C15 30 31 8 50 8S85 30 57 48V51H82V64H57V92H43V64H18V51H43ZM50 19C39 19 33 31 50 42C67 31 61 19 50 19Z"
    />,
  ),
  item(
    'avellane',
    'Cross avellane',
    'Crosses',
    'Filbert-shaped limbs identify this early-modern treatise form, without known period armorial examples.',
    refs.early,
    <>
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a} 50 50)`}>
          <path d="M50 49C29 36 31 18 50 8C69 18 71 36 50 49Z" />
          <path d="M50 16V40M39 32Q50 24 61 32" fill="none" />
        </g>
      ))}
    </>,
  ),
  item(
    'mascle',
    'Mascle',
    'Geometric charges',
    'A diamond-shaped opening passes through this hollow lozenge.',
    refs.figures,
    <path fillRule="evenodd" d="M50 8L91 50L50 92L9 50ZM50 28L29 50L50 72L71 50Z" />,
  ),
  item(
    'rustre',
    'Rustre',
    'Geometric charges',
    'A circular opening, rather than a diamond opening, pierces the lozenge.',
    refs.figures,
    <path fillRule="evenodd" d="M50 8L91 50L50 92L9 50ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33" />,
  ),
  item(
    'masculyn',
    'Masculyn',
    'Geometric charges',
    'Floriated points extend from the four corners of this elaborate mascle.',
    refs.figures,
    <>
      <path fillRule="evenodd" d="M50 21L79 50L50 79L21 50ZM50 37L37 50L50 63L63 50Z" />
      {[0, 90, 180, 270].map((a) => (
        <path
          key={a}
          transform={`rotate(${a} 50 50)`}
          d="M46 25L35 18L41 13L47 18L44 12L50 7L56 12L53 18L59 13L65 18L54 25Z"
        />
      ))}
    </>,
  ),
  item(
    'lozenge-pometty',
    'Lozenge pometty',
    'Geometric charges',
    'A small round pommel caps each point of the lozenge.',
    refs.figures,
    <>
      <path d="M50 15L85 50L50 85L15 50Z" />
      {[
        [50, 14],
        [86, 50],
        [50, 86],
        [14, 50],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" />
      ))}
    </>,
  ),
  item(
    'lozenge-ploye',
    'Lozenge ployé',
    'Geometric charges',
    'Inward-curving sides give this lozenge its pinched outline.',
    refs.figures,
    <path d="M50 8Q51 49 92 50Q51 51 50 92Q49 51 8 50Q49 49 50 8Z" />,
  ),
  item(
    'label',
    'Label',
    'Geometric charges',
    'Three pendants hang from a narrow bar normally placed near the chief.',
    refs.figures,
    <path d="M9 25H91V39H80L87 75H65L67 39H55L61 75H39L45 39H33L35 75H13L20 39H9Z" />,
  ),
  item(
    'billet',
    'Billet',
    'Geometric charges',
    'An upright rectangular charge can stand alone or repeat across the field.',
    refs.grammar,
    <>
      <rect x="29" y="8" width="42" height="84" />
      <rect x="34" y="13" width="32" height="74" fill="none" strokeWidth="0.9" />
    </>,
  ),
  item(
    'fret',
    'Fret',
    'Knots and interlace',
    'A hollow lozenge interweaves with two narrow diagonal bands.',
    refs.grammar,
    <>
      <path d="M14 8L92 86L86 92L8 14ZM86 8L92 14L14 92L8 86Z" />
      <path fillRule="evenodd" d="M50 14L86 50L50 86L14 50ZM50 28L28 50L50 72L72 50Z" />
      <path d="M25 19L39 33L33 39L19 25ZM61 67L67 61L81 75L75 81Z" stroke="none" />
      <path d="M25 19L39 33M33 39L19 25M61 67L75 81M67 61L81 75" fill="none" />
    </>,
  ),
  item(
    'roundel',
    'Roundel',
    'Geometric charges',
    'A plain circular charge takes different traditional names according to tincture.',
    refs.circles,
    <>
      <circle cx="50" cy="50" r="41" />
      <circle cx="50" cy="50" r="35.5" fill="none" strokeWidth="0.9" />
    </>,
  ),
  item(
    'fountain',
    'Heraldic fountain',
    'Geometric charges',
    'Alternating white and blue waves fill a roundel representing water.',
    refs.circles,
    <>
      <circle cx="50" cy="50" r="41" fill="#fff5d9" />
      <path
        d="M17.5 25C29 14 38 36 50 25S71 14 82.5 25A41 41 0 0 1 89.2 38C75 27 64 49 50 38S25 27 10.8 38A41 41 0 0 1 17.5 25ZM9 49C23 38 36 60 50 49S77 38 91 49A41 41 0 0 1 89.2 62C75 51 64 73 50 62S25 51 10.8 62A41 41 0 0 1 9 49ZM16.1 73C28 62 38 84 50 73S72 62 83.9 73A41 41 0 0 1 69.6 86C62 80 57 91 50 86S38 80 30.4 86A41 41 0 0 1 16.1 73Z"
        fill="#205498"
        stroke="none"
      />
      <circle cx="50" cy="50" r="41" fill="none" />
    </>,
  ),
  item(
    'schnecke',
    'Schnecke',
    'Geometric charges',
    'A tapering spiral issues from an edge in this German heraldic figure.',
    refs.circles,
    <path d="M8 8H50C80 8 92 27 92 51C92 78 74 92 50 92C27 92 12 77 12 58C12 39 25 27 43 27C60 27 71 38 71 53C71 66 62 73 51 73C40 73 34 66 36 57C38 48 45 46 51 50C43 47 40 57 45 62C52 68 64 63 64 53C64 41 55 35 43 36C29 37 23 47 25 59C28 75 45 82 61 75C81 67 82 41 68 29C56 18 34 19 8 8Z" />,
  ),
  item(
    'saltorel',
    'Saltorel',
    'Geometric charges',
    'A short saltire ends within the field rather than meeting its edges.',
    refs.ordinaries,
    <path d="M22 8L50 36L78 8L92 22L64 50L92 78L78 92L50 64L22 92L8 78L36 50L8 22Z" />,
  ),
  item(
    'shakefork',
    'Shakefork',
    'Geometric charges',
    'A shortened Y-shaped pall has pointed extremities, as in Cunningham heraldry.',
    refs.ordinaries,
    <path d="M10 8L40 24L50 37L60 24L90 8L76 40L60 54V78L50 93L40 78V54L24 40Z" />,
  ),
  item(
    'orle',
    'Orle',
    'Geometric charges',
    'An inset band follows the shield outline without touching its outer edge.',
    refs.ordinaries,
    <path
      fillRule="evenodd"
      d="M14 10H86V49Q83 77 50 92Q17 77 14 49ZM27 23V48Q29 67 50 78Q71 67 73 48V23Z"
    />,
  ),
  item(
    'annulet',
    'Annulet',
    'Geometric charges',
    'A simple circular ring leaves the underlying field visible at its center.',
    refs.guide,
    <>
      <path
        fillRule="evenodd"
        d="M50 8A42 42 0 1 1 50 92A42 42 0 1 1 50 8M50 25A25 25 0 1 0 50 75A25 25 0 1 0 50 25Z"
      />
      <circle cx="50" cy="50" r="36.5" fill="none" strokeWidth="0.9" />
    </>,
  ),
  item(
    'ermine-spot',
    'Ermine spot',
    'Conventional charges',
    'Three small marks above a flaring tail form a single charge as well as a fur-pattern element.',
    refs.ermine,
    <>
      <circle cx="50" cy="14" r="6" />
      <circle cx="35" cy="28" r="6" />
      <circle cx="65" cy="28" r="6" />
      <path d="M46 29H54C53 52 62 69 84 86L62 80L50 92L38 80L16 86C38 69 47 52 46 29Z" />
    </>,
  ),
  item(
    'gurges',
    'Gurges',
    'Geometric charges',
    'A continuous spiral depicts the heraldic whirlpool, historically extending across a field.',
    refs.guide,
    <path d="M50.75 51.76L50.75 51.77L50.76 51.82L50.78 51.89L50.78 51.98L50.77 52.11L50.75 52.25L50.69 52.42L50.61 52.61L50.49 52.80L50.34 53.00L50.14 53.20L49.91 53.39L49.63 53.57L49.32 53.72L48.96 53.85L48.57 53.94L48.15 53.99L47.70 53.99L47.23 53.94L46.74 53.83L46.24 53.66L45.75 53.43L45.26 53.13L44.79 52.76L44.35 52.33L43.94 51.83L43.58 51.27L43.26 50.66L43.01 49.99L42.83 49.27L42.72 48.52L42.69 47.73L42.75 46.92L42.90 46.10L43.15 45.28L43.49 44.47L43.93 43.68L44.47 42.92L45.09 42.20L45.82 41.54L46.62 40.95L47.51 40.44L48.46 40.01L49.48 39.68L50.56 39.46L51.67 39.35L52.81 39.36L53.97 39.50L55.13 39.76L56.28 40.15L57.40 40.68L58.48 41.33L59.51 42.11L60.46 43.01L61.32 44.02L62.09 45.14L62.75 46.35L63.28 47.65L63.67 49.02L63.93 50.45L64.03 51.92L63.97 53.42L63.76 54.93L63.37 56.43L62.83 57.90L62.12 59.32L61.25 60.69L60.22 61.97L59.05 63.15L57.75 64.22L56.31 65.16L54.77 65.95L53.13 66.58L51.41 67.04L49.62 67.32L47.79 67.41L45.94 67.31L44.09 67.00L42.26 66.50L40.46 65.80L38.73 64.90L37.09 63.81L35.55 62.54L34.14 61.10L32.87 59.49L31.77 57.75L30.84 55.87L30.11 53.89L29.59 51.81L29.29 49.67L29.21 47.49L29.36 45.29L29.75 43.09L30.38 40.92L31.24 38.81L32.32 36.78L33.63 34.85L35.15 33.06L36.87 31.42L38.77 29.95L40.83 28.68L43.04 27.62L45.37 26.80L47.79 26.22L50.29 25.89L52.83 25.83L55.38 26.03L57.93 26.51L60.43 27.26L62.86 28.28L65.19 29.56L67.40 31.09L69.45 32.85L71.31 34.85L72.98 37.04L74.41 39.42L75.60 41.96L76.52 44.63L77.16 47.40L77.51 50.26L77.56 53.15L77.30 56.06L76.73 58.95L75.86 61.78L74.68 64.53L73.21 67.17L71.46 69.65L69.44 71.95L67.17 74.05L64.68 75.90L61.99 77.50L59.12 78.82L56.10 79.84L52.98 80.54L49.77 80.91L46.52 80.94L43.26 80.63L40.02 79.97L36.85 78.97L33.79 77.64L30.85 75.97L28.09 74.00L25.54 71.73L23.22 69.19L21.16 66.40L19.40 63.39L17.95 60.19L16.84 56.83L16.09 53.35L15.69 49.79L8.31 50.21L8.78 54.55L9.70 58.78L11.06 62.88L12.83 66.79L14.98 70.47L17.50 73.88L20.34 77.00L23.48 79.78L26.87 82.21L30.48 84.26L34.26 85.90L38.17 87.14L42.17 87.95L46.20 88.33L50.23 88.29L54.21 87.83L58.10 86.96L61.85 85.70L65.42 84.06L68.79 82.06L71.90 79.74L74.74 77.12L77.27 74.23L79.47 71.11L81.32 67.80L82.80 64.33L83.91 60.75L84.62 57.10L84.95 53.42L84.89 49.74L84.45 46.12L83.63 42.59L82.46 39.18L80.94 35.94L79.10 32.89L76.97 30.07L74.57 27.52L71.93 25.24L69.09 23.26L66.07 21.61L62.92 20.29L59.67 19.32L56.36 18.70L53.03 18.43L49.71 18.51L46.44 18.94L43.26 19.70L40.20 20.79L37.29 22.18L34.56 23.86L32.05 25.80L29.77 27.98L27.74 30.37L25.99 32.94L24.54 35.66L23.39 38.50L22.54 41.41L22.02 44.38L21.81 47.36L21.91 50.33L22.33 53.24L23.04 56.07L24.04 58.79L25.31 61.36L26.83 63.77L28.58 65.99L30.54 67.99L32.68 69.76L34.98 71.28L37.40 72.54L39.92 73.52L42.51 74.23L45.14 74.66L47.77 74.81L50.38 74.68L52.94 74.28L55.42 73.62L57.79 72.70L60.03 71.56L62.12 70.19L64.03 68.63L65.76 66.89L67.27 64.99L68.56 62.97L69.62 60.84L70.44 58.63L71.01 56.37L71.34 54.09L71.43 51.80L71.27 49.55L70.88 47.35L70.27 45.22L69.44 43.19L68.41 41.28L67.20 39.51L65.82 37.90L64.29 36.46L62.64 35.21L60.89 34.15L59.05 33.29L57.15 32.64L55.22 32.20L53.28 31.97L51.34 31.96L49.44 32.14L47.59 32.53L45.82 33.10L44.14 33.85L42.56 34.76L41.12 35.83L39.81 37.02L38.65 38.34L37.66 39.75L36.83 41.24L36.18 42.78L35.71 44.37L35.41 45.98L35.29 47.59L35.35 49.18L35.57 50.73L35.96 52.22L36.49 53.65L37.17 54.98L37.98 56.22L38.91 57.34L39.93 58.34L41.04 59.20L42.22 59.93L43.46 60.51L44.73 60.95L46.02 61.24L47.31 61.38L48.59 61.38L49.84 61.23L51.04 60.95L52.18 60.55L53.26 60.02L54.24 59.39L55.14 58.66L55.93 57.85L56.61 56.97L57.17 56.03L57.61 55.05L57.93 54.05L58.12 53.03L58.18 52.01L58.12 51.01L57.95 50.04L57.66 49.11L57.25 48.24Z" />,
  ),
  item(
    'escarbuncle',
    'Escarbuncle',
    'Conventional charges',
    'Radiating bands recall the metal reinforcement of an early shield.',
    refs.guide,
    <>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <path
          key={a}
          transform={`rotate(${a} 50 50)`}
          d="M47 50V24L39 18L43 13L48 17L46 10L50 7L54 10L52 17L57 13L61 18L53 24V50Z"
        />
      ))}
      <circle cx="50" cy="50" r="10" />
      <circle cx="50" cy="50" r="4" fill="#c83b37" />
    </>,
  ),
];
