/**
 * Draws ecclesiastical insignia and human emblems for the charge library.
 * The faith-* records carry a field note and a 100 × 100 SVG drawing.
 * Cream and gold details stay visible when SymbolArt changes the main tincture.
 * See src/README.md for catalog integration.
 */
import type { ReactNode } from 'react';

type FaithCharge = {
  id: string;
  name: string;
  category: string;
  note: string;
  source: string;
  art: ReactNode;
};
const parker = (letter: string) => `https://www.heraldsnet.org/saitou/parker/Jpgloss${letter}.htm`;
const cream = '#fff4d6';
const gold = '#edbd54';
const ink = '#202735';
const charge = (
  id: string,
  name: string,
  source: string,
  note: string,
  art: ReactNode,
  category = 'Ecclesiastical',
): FaithCharge => ({
  id: `faith-${id}`,
  name,
  category,
  source,
  note,
  art: (
    <g transform="translate(3 3) scale(.94)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      {art}
    </g>
  ),
});

export const faith: FaithCharge[] = [
  charge(
    'mitre',
    'Jewelled mitre',
    parker('m'),
    'The bishop’s pointed mitre has two hanging lappets; this frontal form follows the structure described by Parker from a 1515 roll.',
    <g>
      <path d="M28 61L22 90L34 84L43 92L46 62M54 62L58 92L67 84L79 90L72 61" fill={cream} />
      <path d="M31 67L29 78M65 67L69 78" fill="none" />
      <path d="M20 66Q17 36 50 8Q83 36 80 66L71 73H29Z" />
      <path d="M45 13H55V60H45Z" fill={gold} />
      <path d="M20 59Q50 65 80 59V67Q50 77 20 67Z" fill={gold} />
      <path d="M29 52Q29 34 40 25M71 52Q71 34 60 25" fill="none" />
      <path d="M50 27L55 34L50 41L45 34Z" fill={cream} />
      <circle cx="33" cy="65" r="2" fill={cream} />
      <circle cx="50" cy="68" r="2.5" fill={cream} />
      <circle cx="67" cy="65" r="2" fill={cream} />
    </g>,
  ),
  charge(
    'crosier',
    'Pastoral crosier',
    parker('c'),
    'The curled pastoral staff occurs in episcopal and abbatial heraldry; the crook is uppermost, with its opening toward the viewer’s left here.',
    <g>
      <path d="M56 91V32C56 17 42 12 35 22C30 30 38 38 44 31L42 26Q49 26 49 33C48 44 30 44 25 32C17 12 36 3 50 11Q65 17 64 34V91Z" />
      <path d="M59 35V82M29 22Q31 11 43 13" fill="none" />
      <path d="M52 43H68L65 51H55ZM54 82H66V89H54Z" fill={gold} />
      <path d="M59 53H62V77H59Z" fill={cream} stroke="none" />
      <path d="M56 91H64L60 96Z" />
      <path d="M42 25L35 21L35 30Z" fill={gold} />
    </g>,
  ),
  charge(
    'papal-tiara',
    'Papal triple tiara',
    'https://www.vatican.va/news_services/press/documentazione/documents/sp_ss_scv/insigne/sp_ss_scv_stemma-bandiera-sigillo_en.html',
    'The tiara in the Holy See’s insignia carries three crowns and two lappets, with a small cross above the cap.',
    <g>
      <path d="M30 63L20 91L32 85L42 93L46 67M54 67L59 93L69 85L81 91L71 63" fill={cream} />
      <path d="M50 5V18M44 10H56" fill="none" strokeWidth="3" />
      <path d="M25 75Q26 27 42 20Q50 15 58 20Q74 27 75 75Z" />
      <path d="M34 31L39 34L43 28L49 34L55 28L60 34L65 31V42Q50 48 34 42Z" fill={gold} />
      <path d="M29 48L35 51L40 45L47 51L53 45L60 51L65 45L71 49V60Q50 67 29 60Z" fill={gold} />
      <path d="M24 65L31 69L36 63L43 69L50 63L57 69L64 63L69 69L76 65V78Q50 87 24 78Z" fill={gold} />
      <path d="M39 39H61M34 57H66M29 75H71" fill="none" />
      <circle cx="50" cy="39" r="2" fill={cream} />
      <circle cx="50" cy="57" r="2" fill={cream} />
      <circle cx="50" cy="75" r="2.5" fill={cream} />
    </g>,
  ),
  charge(
    'crossed-keys',
    'Keys of Saint Peter',
    'https://www.vatican.va/news_services/press/documentazione/documents/sp_ss_scv/insigne/sp_ss_scv_stemma-bandiera-sigillo_en.html',
    'The papal keys cross with wards above and bows below. Traditionally silver and gold, this pair keeps one pale key while the other takes the selected tincture.',
    <g>
      <g transform="rotate(-40 50 50)" fill={cream}>
        <path d="M46 19H54V72H46Z" />
        <path d="M46 12H73V25H65V19H59V31H46Z" />
        <path d="M50 66C31 56 28 81 40 84C45 96 59 90 61 81C72 73 63 61 50 66Z" />
        <path d="M50 74C42 64 36 77 45 78C48 88 57 82 54 77C65 72 55 67 50 74Z" fill="none" />
      </g>
      <g transform="rotate(40 50 50)">
        <path d="M46 19H54V72H46Z" />
        <path d="M46 12H73V25H65V19H59V31H46Z" />
        <path d="M50 66C31 56 28 81 40 84C45 96 59 90 61 81C72 73 63 61 50 66Z" />
        <path d="M50 74C42 64 36 77 45 78C48 88 57 82 54 77C65 72 55 67 50 74Z" fill="none" />
      </g>
      <path d="M31 77C33 99 63 99 69 77M38 81Q50 93 62 81" fill="none" stroke="#a83632" strokeWidth="3" />
    </g>,
  ),
  charge(
    'pallium',
    'Archiepiscopal pallium',
    'https://rcdow.org.uk/news/diocese-of-westminster-launches-new-coat-of-arms/',
    'The pallium is a woollen vestment used in metropolitan archbishops’ insignia, notably Canterbury; its heraldic form carries dark crosses.',
    <g>
      <path d="M17 12H34L50 39L66 12H83L59 53V91H41V53Z" />
      <path d="M21 17H31L50 49L69 17H79L55 55V86H45V55Z" fill={cream} />
      <g fill={ink} stroke="none">
        <path d="M27 19L31 17L34 23L39 20L42 25L37 28L40 34L36 36L33 30L28 33L25 28L30 25Z" />
        <path d="M73 19L69 17L66 23L61 20L58 25L63 28L60 34L64 36L67 30L72 33L75 28L70 25Z" />
        <path d="M48 51H52V56H56V60H52V65H48V60H44V56H48ZM48 70H52V75H56V79H52V84H48V79H44V75H48Z" />
      </g>
      <path d="M44 91V95M50 91V95M56 91V95" fill="none" />
    </g>,
  ),
  charge(
    'galero',
    'Bishop’s galero',
    'https://scd.org/bishops-office/coat-arms-most-reverend-rey-bersabal-auxiliary-bishop-sacramento',
    'A bishop’s heraldic hat has six tassels on each side, arranged one, two and three. Traditionally green, its main tincture remains editable here.',
    <g>
      <path
        d="M24 33C8 29 9 47 23 44C34 42 32 29 24 33M76 33C92 29 91 47 77 44C66 42 68 29 76 33M20 43V53M80 43V53M20 59L12 69M20 59L28 69M80 59L72 69M80 59L88 69M12 75L6 86M12 75L20 86M28 75L34 86M72 75L66 86M88 75L80 86M88 75L94 86"
        fill="none"
      />
      <path d="M30 32L34 17Q50 10 66 17L70 32Z" />
      <ellipse cx="50" cy="34" rx="32" ry="8" />
      <path d="M31 29Q50 34 69 29M39 20Q50 16 61 20" fill="none" />
      {[
        [20, 53],
        [80, 53],
        [12, 69],
        [28, 69],
        [72, 69],
        [88, 69],
        [6, 85],
        [20, 85],
        [34, 85],
        [66, 85],
        [80, 85],
        [94, 85],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M${x - 2} ${y}H${x + 2}L${x + 4} ${y + 9}Q${x} ${y + 12} ${x - 4} ${y + 9}Z`} />
          <path d={`M${x} ${y + 4}V${y + 8}`} fill="none" strokeWidth="1" />
        </g>
      ))}
    </g>,
  ),
  charge(
    'chalice-host',
    'Chalice and Eucharistic Host',
    parker('c'),
    'A chalice is a historical ecclesiastical charge. This composite adds a round cross-marked Eucharistic wafer above its broad bowl.',
    <g>
      <circle cx="50" cy="23" r="17" fill={cream} />
      <circle cx="50" cy="23" r="13" fill="none" strokeWidth="1" />
      <path d="M50 13V32M43 20H57" fill="none" strokeWidth="2.5" />
      <path d="M23 43H77Q76 63 57 68V76L71 84V91H29V84L43 76V68Q24 63 23 43Z" />
      <path d="M21 40H79V46H21Z" fill={gold} />
      <path d="M30 48Q33 59 43 61M70 48Q67 59 57 61M34 85H66" fill="none" />
      <path d="M43 68H57L60 72L56 76H44L40 72Z" fill={gold} />
      <path d="M50 49L55 55L50 61L45 55Z" fill={cream} />
    </g>,
  ),
  charge(
    'monstrance',
    'Radiant monstrance',
    'https://www.metmuseum.org/art/collection/search/197090',
    'A monstrance displays the consecrated Host. This original sunburst form uses the circular glory and pedestal of early modern examples.',
    <g>
      <path d="M46 59H54V75L62 82H68L74 91H26L32 82H38L46 75Z" />
      <path d="M39 82H61M32 87H68" fill="none" />
      <path d="M50 4V15M46 8H54" fill="none" strokeWidth="2.5" />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 22.5} 50 40)`} d="M47 19L50 10L53 19L51 24H49Z" />
      ))}
      <circle cx="50" cy="40" r="20" fill={gold} />
      <circle cx="50" cy="40" r="14" fill={cream} />
      <path d="M44 45Q50 52 56 45M50 31V43M46 35H54" fill="none" />
      <path d="M44 68L50 64L56 68L50 73Z" fill={gold} />
      <circle cx="50" cy="40" r="17" fill="none" strokeWidth=".8" />
    </g>,
  ),
  charge(
    'censer',
    'Chain-hung censer',
    parker('c'),
    'Parker records a censer in the French arms of Lambert. Three chains suspend a pierced incense vessel beneath a ring.',
    <g>
      <circle cx="50" cy="12" r="6" fill="none" />
      <path d="M46 17L28 65M50 18V44M54 17L72 65" fill="none" strokeWidth="2" />
      <path d="M50 27Q42 22 46 17M59 40Q67 32 60 26M40 45Q33 38 38 31" fill="none" strokeWidth="1.4" />
      <path d="M46 43H54V49L63 55L68 65H32L37 55L46 49Z" />
      <path d="M25 65H75Q71 81 57 84V88H63V93H37V88H43V84Q29 81 25 65Z" />
      <path d="M24 64H76V69H24Z" fill={gold} />
      <path d="M39 58L42 54L45 58V62H39ZM48 53H52V61H48ZM55 58L58 54L61 58V62H55Z" fill={ink} stroke="none" />
      <path d="M34 72Q38 79 45 80M66 72Q62 79 55 80M43 88H57" fill="none" />
    </g>,
  ),
  charge(
    'reliquary-shrine',
    'Gabled reliquary shrine',
    parker('c'),
    'Shrines appear among ecclesiastical charges. This chest-shaped reliquary has a pitched roof, arched panels and a cross finial.',
    <g>
      <path d="M50 5V20M44 11H56" fill="none" strokeWidth="3" />
      <path d="M15 44L50 19L85 44V83H15Z" />
      <path d="M12 43L50 15L88 43L83 49L50 25L17 49Z" fill={gold} />
      <path d="M12 81H88V89H12ZM18 48H24V80H18ZM76 48H82V80H76Z" fill={gold} />
      <path d="M31 77V60Q31 49 39 46Q47 49 47 60V77ZM53 77V60Q53 49 61 46Q69 49 69 60V77Z" fill={cream} />
      <path d="M39 56V69M35 61H43M61 56V69M57 61H65" fill="none" />
      <path d="M50 30L55 37L50 44L45 37Z" fill={cream} />
      <path d="M19 89V93H28V89M72 89V93H81V89M18 85H82" fill="none" />
      <path d="M24 41L39 30M61 30L76 41" fill="none" strokeWidth="1" />
      <circle cx="21" cy="54" r="1.5" fill={cream} />
      <circle cx="79" cy="54" r="1.5" fill={cream} />
    </g>,
  ),
  charge(
    'sacred-heart',
    'Sacred Heart',
    'https://saginaw.org/bishop-gruss-personal-coat-arms',
    'The Sacred Heart occurs in Bishop Gruss’s personal arms. Its distinguishing details are flames, a cross and a surrounding crown of thorns.',
    <g>
      <path d="M50 5V25M44 11H56" fill="none" strokeWidth="3" />
      <path d="M34 39C27 28 40 27 37 17Q47 23 46 31Q53 22 60 20Q57 31 65 33Q69 38 64 43Z" fill={gold} />
      <path d="M50 48C32 26 13 40 19 59Q26 78 50 94Q74 78 81 59C87 40 68 26 50 48Z" />
      <path d="M29 48Q23 52 29 61M60 79L68 70" fill="none" />
      <path d="M18 60Q50 75 82 60M19 66Q50 80 81 66" fill="none" stroke={gold} strokeWidth="4" />
      <path
        d="M20 59L17 53M27 66L24 73M36 68L33 61M45 73L42 79M55 71L58 64M66 71L70 77M76 63L80 55"
        fill="none"
        strokeWidth="2"
      />
      <path d="M56 78L62 74" fill="none" stroke={cream} strokeWidth="2" />
    </g>,
  ),
  charge(
    'crown-thorns',
    'Crown of thorns',
    parker('t'),
    'This thorny chaplet appears in the arms of the See of Caithness and the Tauke family; its centre is left transparent.',
    <g>
      <path
        fillRule="evenodd"
        d="M11 52C11 33 29 21 50 21C72 21 89 34 89 52C89 71 71 83 50 83C28 83 11 71 11 52ZM21 52C21 65 34 73 50 73C67 73 79 64 79 52C79 39 66 31 50 31C34 31 21 39 21 52Z"
      />
      <path d="M20 37L14 23L28 31M39 26L43 14L47 26M62 27L73 16L70 33M82 45L95 40L86 53M80 65L88 78L75 71M61 77L58 90L53 78M34 75L24 87L27 72M16 58L5 63L14 49" />
      <path d="M27 39L36 40L31 33M46 31L51 40L53 31M70 38L64 47L75 44M76 61L64 59L68 67M51 73L47 63L43 72M27 64L35 55L23 57" />
      <path
        d="M16 48Q23 27 46 27M55 26Q80 31 84 51M83 58Q72 79 50 78M42 77Q19 72 16 56"
        fill="none"
        stroke={cream}
        strokeWidth="1.2"
      />
      <path
        d="M21 38L25 43M38 25L40 31M60 26L58 32M80 39L75 43M84 59L78 57M67 77L64 71M37 78L40 72M17 64L23 61"
        fill="none"
      />
    </g>,
  ),
  charge(
    'blessing-hand',
    'Hand of benediction',
    'https://commons.wikimedia.org/wiki/File:Hand_of_Benediction_apaumy_couped.svg',
    'The benediction hand is an ecclesiastical variant of the heraldic hand: two fingers extend upward while the remaining fingers fold into the palm.',
    <g>
      <path d="M36 91L38 73Q27 67 24 52L19 39Q18 33 23 32Q28 31 30 37L37 48V17Q37 9 43 10Q48 10 48 17V43L51 12Q52 5 58 7Q63 8 62 16L59 44Q62 38 66 40Q70 41 69 47Q76 44 79 49L78 63Q75 73 64 78L65 91Z" />
      <path
        d="M38 47Q49 51 48 64M42 68Q50 72 58 68M59 45L58 57Q58 62 64 60L68 49M69 48L68 59Q68 65 73 62M48 43L48 50M40 20H45M54 18H60"
        fill="none"
      />
      <path d="M33 83H68V95H33Z" fill={cream} />
      <path d="M37 87H64M41 91H61" fill="none" strokeWidth="1" />
    </g>,
    'Human figures',
  ),
  charge(
    'arm-sword',
    'Arm embowed with sword',
    parker('a'),
    'Heraldic arms may be naked, vested or armoured and carry a weapon. This arm bends at the elbow, raising an upright sword in its fist.',
    <g>
      <path d="M29 7L35 18L34 45H25L24 18Z" fill={cream} />
      <path d="M29 14V41" fill="none" strokeWidth="1" />
      <path d="M17 44Q29 40 42 44V50H17Z" fill={gold} />
      <path d="M26 50H33V67H26Z" fill={gold} />
      <circle cx="29" cy="69" r="4" fill={gold} />
      <path d="M20 57Q16 50 23 49L33 51Q39 53 36 60L35 65L49 76Q62 69 70 48L88 56Q83 78 62 91Q52 97 42 88L22 68Q17 64 20 57Z" />
      <path d="M22 56L32 58M21 61L30 63M34 65L29 69M47 80Q52 87 60 83M71 57L80 61M67 65L77 70" fill="none" />
      <path d="M69 43L91 51L87 61L65 53Z" fill={cream} />
      <path d="M75 48L85 52" fill="none" />
    </g>,
    'Human figures',
  ),
];
