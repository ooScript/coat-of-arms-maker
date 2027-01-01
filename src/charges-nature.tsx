/**
 * Builds botanical charges from stems, leaves, roots and radial petal groups.
 * The renderer supplies the main fill and outline. Each nature-* entry includes
 * a field note and a 100 × 100 SVG drawing with room for the outer stroke.
 * See src/README.md for the charge library.
 */
import type { ReactNode } from 'react';

const M = 'https://mistholme.com/dictionary/';
const P = 'https://www.heraldsnet.org/saitou/parker/';
const line = (d: string) => <path d={d} fill="none" />;
const path = (d: string) => <path d={d} />;
const dots = (points: number[][], r = 3, fill = '#f5c34a') =>
  points.map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={fill} />);
const radial = (n: number, d: string, cx = 50, cy = 50, offset = 0) =>
  Array.from({ length: n }, (_, i) => (
    <path key={i} d={d} transform={`rotate(${offset + (i * 360) / n} ${cx} ${cy})`} />
  ));
const stalk = (
  <>
    {path('M47 48H53V92H47Z')}
    {path('M47 78Q23 80 18 61Q39 59 47 78ZM53 70Q76 71 83 52Q61 51 53 70Z')}
    {line('M24 66L44 77M59 67L76 57')}
  </>
);
const root = (
  <>
    {path('M45 58H55V78L72 91L56 86L50 93L43 85L28 92L44 77Z')}
    {line('M50 67V83')}
  </>
);
const veins = (d = 'M50 22V90M50 43L34 32M50 57L29 45M50 71L34 61M50 43L66 32M50 57L71 45M50 71L66 61') =>
  line(d);
const e = (id: string, name: string, category: string, note: string, source: string, art: ReactNode) => ({
  id: `nature-${id}`,
  name,
  category,
  note,
  source,
  art: <g transform="translate(3 3) scale(.94)">{art}</g>,
});

export const nature: {
  id: string;
  name: string;
  category: string;
  note: string;
  source: string;
  art: ReactNode;
}[] = [
  e(
    'daisy',
    'Daisy',
    'Flowers',
    'The daisy is borne face-on, with a distinct seeded eye.',
    M + 'daisy/',
    <>
      {radial(12, 'M46 40Q39 13 50 8Q61 13 54 40Z')}
      {dots([[50, 50]], 13)}
    </>,
  ),
  e(
    'sunflower',
    'Sunflower',
    'Flowers',
    'A sunflower has a conspicuously large seeded centre in heraldic drawing.',
    M + 'daisy/',
    <>
      {radial(16, 'M44 32Q41 19 50 8Q59 19 56 32Z')}
      {dots([[50, 50]], 25)}
      {dots(
        [
          [40, 38],
          [53, 35],
          [64, 42],
          [37, 52],
          [50, 49],
          [62, 56],
          [44, 64],
          [56, 67],
        ],
        2,
        '#161924',
      )}
    </>,
  ),
  e(
    'gillyflower',
    'Gillyflower',
    'Flowers',
    'The gillyflower is a stylized carnation found in the arms of Bishop Pace.',
    M + 'gillyflower/',
    <>
      {stalk}
      {path(
        'M50 55L21 41L15 27L25 29L21 17L32 23L35 9L44 21L50 8L56 21L65 9L68 23L79 17L75 29L85 27L79 41Z',
      )}
      {line('M26 32L50 51L74 32M36 26L50 48L64 26')}
    </>,
  ),
  e(
    'iris',
    'Iris',
    'Flowers',
    'Society irises use drooping petals and sword-shaped foliage.',
    M + 'iris/',
    <>
      {path('M47 49H53V92H47ZM46 91Q24 69 27 43Q41 62 46 91ZM54 91Q75 67 73 40Q58 60 54 91Z')}
      {path(
        'M50 46Q26 33 35 17Q42 5 50 10Q58 5 65 17Q74 33 50 46ZM50 40Q20 25 13 48Q18 63 31 56L43 43ZM50 40Q80 25 87 48Q82 63 69 56L57 43ZM43 39Q35 71 50 66Q65 71 57 39Z',
      )}
      {line('M50 18V36M23 46L40 40M77 46L60 40')}
    </>,
  ),
  e(
    'natural-lily',
    'Natural lily',
    'Flowers',
    'The lily and fleur-de-lis are separate charges in Eton College’s grant.',
    M + 'lily/',
    <>
      {stalk}
      {path('M50 54Q20 51 15 24Q34 25 44 43Q34 19 50 7Q66 19 56 43Q66 25 85 24Q80 51 50 54Z')}
      {line('M50 48V27M44 47L34 30M56 47L66 30')}
      {dots(
        [
          [50, 25],
          [33, 28],
          [67, 28],
        ],
        3,
      )}
    </>,
  ),
  e(
    'arum-lily',
    'Arum lily',
    'Flowers',
    'Arum lilies are naturalistic Society charges distinguished by their breed.',
    M + 'lily/',
    <>
      {path('M48 55H53V92H48ZM47 85Q17 81 19 52Q38 54 47 85ZM54 80Q76 73 81 48Q60 53 54 80Z')}
      {path('M49 62Q19 42 35 14Q49 5 75 13Q58 26 66 42Q66 58 49 62Z')}
      {path('M47 48L45 25Q50 18 54 25L53 49Z')}
      {line('M38 20Q28 40 47 54')}
    </>,
  ),
  e(
    'columbine',
    'Columbine',
    'Flowers',
    'Columbine flowers are normally pendant in heraldry.',
    M + 'columbine/',
    <>
      {path('M49 92V25Q49 9 64 9Q76 9 76 22H71Q71 14 64 14Q54 14 54 26V92Z')}
      {path('M49 80Q28 85 24 70Q18 66 24 60Q33 55 38 65Q46 64 49 80ZM54 72Q75 77 80 62Q87 57 80 51Q71 47 67 57Q59 56 54 72Z')}
      {path('M50 30Q35 10 22 18Q19 25 29 26L37 36L23 42Q19 54 32 61L44 39L47 60Q50 69 57 61L59 40L69 61Q84 57 81 44L65 35Q82 29 80 20Q72 10 58 30Z')}
      {path('M35 36Q42 29 50 34Q58 29 67 36L61 45L55 41L50 48L45 41L39 46Z')}
      {line('M29 22Q39 22 43 31M73 22Q63 22 59 31M28 48L36 40M72 48L64 40M50 47V58M29 66L43 76M75 57L59 68')}
    </>,
  ),
  e(
    'lotus',
    'Lotus blossom',
    'Flowers',
    'The lotus is depicted in profile with an open layered blossom.',
    M + 'lotus/',
    <>
      {path('M50 76Q14 75 9 42Q35 43 50 65Q65 43 91 42Q86 75 50 76Z')}
      {path('M50 68Q20 55 26 23Q44 30 50 53Q56 30 74 23Q80 55 50 68Z')}
      {path('M50 64Q30 37 50 8Q70 37 50 64Z')}
      {path('M20 82Q50 70 80 82Q50 95 20 82Z')}
      {line('M50 22V52M25 52L43 67M75 52L57 67')}
    </>,
  ),
  e(
    'trillium',
    'Trillium',
    'Flowers',
    'The trillium is face-on with one of its three broad petals downward.',
    M + 'trillium/',
    <>
      {radial(3, 'M50 49Q36 31 50 8Q64 31 50 49Z')}
      {radial(3, 'M50 49C33 51 24 67 27 78Q35 92 50 94Q65 92 73 78C76 67 67 51 50 49Z')}
      {radial(3, 'M50 58V83M46 63Q39 72 39 79M54 63Q61 72 61 79')}
      {dots([[50, 50]], 5)}
      {dots([[45, 44], [55, 44], [43, 52], [57, 52], [47, 58], [53, 58]], 2)}
    </>,
  ),
  e(
    'edelweiss',
    'Edelweiss',
    'Flowers',
    'The edelweiss is accepted in Society armory and shown face-on.',
    'https://mistholme.com/page/2/?type=flowers',
    <>
      {radial(7, 'M46 48Q32 25 48 8Q63 24 54 48Z')}
      {radial(5, 'M46 52Q29 41 37 31Q52 34 54 47Z')}
      {dots(
        [
          [45, 43],
          [55, 43],
          [40, 53],
          [50, 55],
          [60, 53],
        ],
        5,
      )}
    </>,
  ),
  e(
    'pansy',
    'Pansy',
    'Flowers',
    'Pansies occur in English and French arms, sometimes stalked and leaved.',
    P + 'Jpglossp.htm',
    <>
      {path('M50 43Q13 42 20 17Q34 4 50 27Q66 4 80 17Q87 42 50 43Z')}
      {path('M49 45Q19 27 9 49Q13 70 38 61Q26 87 50 92Q74 87 62 61Q87 70 91 49Q81 27 51 45Z')}
      {path('M50 48L30 43L41 56L41 70L50 59L59 70L59 56L70 43Z')}
      {dots([[50, 49]], 5)}
    </>,
  ),
  e(
    'primrose',
    'Primrose',
    'Flowers',
    'Parker lists the primrose among flowers used as armorial charges.',
    P + 'Jpglossf.htm',
    <>
      {radial(5, 'M50 47Q29 37 30 22Q35 8 45 16L50 22L55 16Q65 8 70 22Q71 37 50 47Z')}
      {path('M50 39L55 45L63 45L58 52L60 60L50 56L40 60L42 52L37 45L45 45Z')}
      {dots([[50, 50]], 4)}
    </>,
  ),
  e(
    'violet',
    'Violet',
    'Flowers',
    'The violet appears among the wild flowers borne in arms.',
    P + 'Jpglossf.htm',
    <>
      {path(
        'M50 45Q26 33 34 14Q46 5 50 31Q54 5 66 14Q74 33 50 45ZM47 48Q25 25 11 44Q10 65 40 58Q26 81 50 92Q74 81 60 58Q90 65 89 44Q75 25 53 48Z',
      )}
      {line('M50 50L27 45M50 50L73 45M50 50L43 71M50 50L57 71')}
      {dots([[50, 49]], 5)}
    </>,
  ),
  e(
    'poppy',
    'Poppy flower',
    'Flowers',
    'Parker records the poppy among wild flowers used in heraldry.',
    P + 'Jpglossf.htm',
    <>
      {path(
        'M50 50Q18 54 12 30Q12 11 32 12Q47 8 50 36Q53 8 68 12Q88 11 88 30Q82 54 50 50ZM50 50Q84 45 87 70Q87 89 67 88Q50 92 50 65Q50 92 33 88Q13 89 13 70Q16 45 50 50Z',
      )}
      {dots([[50, 50]], 13)}
      {radial(10, 'M49 39V32M51 39V32')}
      {dots(
        [
          [46, 46],
          [55, 47],
          [50, 55],
        ],
        2,
        '#161924',
      )}
    </>,
  ),
  e(
    'marigold',
    'Marigold',
    'Flowers',
    'The marigold is one of the marsh flowers recorded in armory.',
    P + 'Jpglossf.htm',
    <>
      {radial(10, 'M44 45L34 24Q33 13 41 11L49 19L52 10Q64 12 62 26L55 45Z')}
      {radial(8, 'M47 48Q32 32 45 25Q58 30 53 48Z', 50, 50, 20)}
      {dots([[50, 50]], 10)}
    </>,
  ),
  e(
    'bluebottle',
    'Bluebottle flower',
    'Flowers',
    'Parker includes the bluebottle among field flowers found in arms.',
    P + 'Jpglossf.htm',
    <>
      {stalk}
      {path('M30 48L19 32L27 34L22 19L34 26L33 11L45 23L50 8L55 23L67 11L66 26L78 19L73 34L81 32L70 48Z')}
      {path('M31 47Q50 39 69 47L59 61H41Z')}
      {line('M35 50L50 58L65 50M32 30L44 43M68 30L56 43')}
    </>,
  ),
  e(
    'daffodil',
    'Daffodil, bell to chief',
    'Flowers',
    'Trumpet-shaped daffodils require the direction of the bell to be blazoned.',
    M + 'flower/',
    <>
      {stalk}
      {radial(6, 'M50 34Q34 24 50 8Q66 24 50 34Z', 50, 34)}
      {path('M37 29L42 48Q50 56 58 48L63 29Z')}
      {path('M33 27L39 20L45 24L50 19L55 24L61 20L67 27L61 34H39Z')}
      {line('M45 35V44M55 35V44')}
    </>,
  ),
  e(
    'lily-valley',
    'Lily of the valley',
    'Flowers',
    'Society armory includes lilies of the valley with contrasting bells.',
    M + 'flower/',
    <>
      {path('M47 92Q17 85 17 44Q43 53 47 92ZM53 92Q82 68 77 27Q52 46 53 92Z')}
      {line('M49 89V22Q49 9 64 11M49 28L34 24M49 43L65 37M49 57L33 51')}
      {path(
        'M26 24Q34 14 42 24L44 36L37 32L34 37L31 32L24 36ZM57 37Q65 27 73 37L75 49L68 45L65 50L62 45L55 49ZM25 51Q33 41 41 51L43 63L36 59L33 64L30 59L23 63ZM57 12Q65 2 73 12L75 24L68 20L65 25L62 20L55 24Z',
      )}
    </>,
  ),
  e(
    'hyacinth',
    'Hyacinth',
    'Flowers',
    'Hyacinths slipped and leaved are recorded in Society armory.',
    M + 'flower/',
    <>
      {path('M47 48H53V93H47ZM46 91Q24 74 29 49Q43 65 46 91ZM54 91Q75 75 73 48Q58 65 54 91Z')}
      {[13, 25, 37, 49].map((y, i) => (
        <g key={i} transform={`translate(0 ${y})`}>
          {path('M49 4Q35 -6 29 3L34 9L27 15L39 17L49 9ZM51 4Q65 -6 71 3L66 9L73 15L61 17L51 9Z')}
        </g>
      ))}
    </>,
  ),
  e(
    'hibiscus',
    'Hibiscus',
    'Flowers',
    'Hibiscus blossoms appear as face-on flowers in Society arms.',
    M + 'flower/',
    <>
      {radial(5, 'M50 46Q24 36 29 17Q38 7 49 16Q61 7 71 17Q76 36 50 46Z')}
      {path('M47 54L52 33L57 35L53 56Z')}
      {dots(
        [
          [53, 30],
          [59, 32],
          [49, 33],
        ],
        3,
      )}
      {line('M42 50L29 39M59 49L73 37M48 59L39 76M56 58L65 73')}
    </>,
  ),
  e(
    'cherry-blossom',
    'Cherry blossom',
    'Flowers',
    'Cherry blossoms belong to the face-on few-petaled heraldic flowers.',
    M + 'flower/',
    <>
      {radial(5, 'M50 47Q31 35 32 20Q34 9 45 11L50 19L55 11Q66 9 68 20Q69 35 50 47Z')}
      {radial(5, 'M50 48L50 29')}
      {dots([[50, 50]], 6)}
    </>,
  ),
  e(
    'dandelion',
    'Dandelion',
    'Flowers',
    'A dandelion slipped and leaved is recorded in Society armory.',
    M + 'flower/',
    <>
      {path(
        'M48 48H52V92H48ZM47 87L26 82L33 75L19 68L28 65L17 50L35 59L32 65L43 72ZM53 87L74 82L67 75L81 68L72 65L83 50L65 59L68 65L57 72Z',
      )}
      {radial(16, 'M48 34L44 12L50 7L56 12L52 34Z', 50, 34)}
      {dots([[50, 34]], 13)}
      {radial(10, 'M49 32L46 21L50 18L54 21L51 32Z', 50, 34)}
    </>,
  ),
  e(
    'honeysuckle',
    'Honeysuckle',
    'Flowers',
    'Parker records honeysuckles in the arms of Master of Wiltshire.',
    P + 'Jpglossh.htm',
    <>
      {stalk}
      {path('M47 56L32 28L16 19L15 9Q27 8 35 24L50 46L65 24Q73 8 85 9L84 19L68 28L53 56Z')}
      {path('M45 46Q35 20 45 10L50 18L55 10Q65 20 55 46Z')}
      {line('M31 22L19 13M69 22L81 13M50 44V24')}
      {dots(
        [
          [19, 13],
          [81, 13],
        ],
        3,
      )}
    </>,
  ),
  e(
    'teasel',
    'Fuller’s teasel',
    'Flowers',
    'Teasels occur in the Fullers’ arms and are shown in profile.',
    M + 'teazel/',
    <>
      {stalk}
      {path('M29 53L19 32L33 42Q24 14 50 8Q76 14 67 42L81 32L71 53Q50 65 29 53Z')}
      {line('M33 22L67 45M30 34L59 55M41 14L70 34M67 22L33 45M70 34L41 55M59 14L30 34')}
    </>,
  ),
  e(
    'sengreen',
    'Sengreen',
    'Flowers',
    'A sengreen appears in the arms granted to John Caius.',
    P + 'Jpglosss.htm',
    <>
      {radial(9, 'M47 52Q26 36 34 12Q55 22 53 48Z')}
      {radial(7, 'M47 51Q31 39 41 25Q57 33 53 49Z', 50, 50, 17)}
      {radial(5, 'M48 50Q42 37 50 34Q58 37 52 50Z')}
      {dots([[50, 50]], 4)}
    </>,
  ),
  e(
    'balm',
    'Balm sprig',
    'Flowers',
    'Flowering balm sprigs are canting charges for the name Balm.',
    P + 'Jpglossb.htm',
    <>
      {line('M50 91V19M50 47L30 33M50 66L71 49')}
      {path(
        'M49 79Q21 86 18 65Q36 58 49 79ZM51 65Q72 76 83 57Q66 44 51 65ZM48 47Q25 53 22 32Q37 23 48 47ZM52 35Q72 43 77 23Q62 14 52 35Z',
      )}
      {dots(
        [
          [49, 15],
          [42, 20],
          [57, 20],
          [49, 25],
        ],
        5,
        '#fff5d9',
      )}
      {veins('M26 69L43 77M59 63L75 58M29 35L43 44')}
    </>,
  ),
  e(
    'broom',
    'Broom sprig',
    'Plants',
    'Broom, or planta genista, was used as a Plantagenet badge.',
    P + 'Jpglossf.htm',
    <>
      {line('M50 92V17M50 75L23 34M50 68L78 26M50 45L37 19')}
      {[
        [25, 36],
        [36, 53],
        [64, 48],
        [77, 26],
        [49, 21],
        [37, 19],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x - 50} ${y - 35})`}>
          {path('M50 43Q34 38 39 28Q46 23 50 32Q54 23 61 28Q66 38 50 43Z')}
          {line('M43 34H57')}
        </g>
      ))}
      {path('M46 84Q25 86 20 69Q37 66 46 84ZM54 78Q72 78 81 62Q63 59 54 78Z')}
    </>,
  ),
  e(
    'oak-leaf',
    'Oak leaf',
    'Leaves',
    'Oak leaves are medieval charges, normally with their stalks downward.',
    M + 'leaf/',
    <>
      {path(
        'M50 8Q64 12 59 25Q75 18 78 30Q80 39 66 43Q85 43 80 56Q77 64 64 63Q74 76 61 80L53 78V92H47V78Q29 85 31 70L36 63Q18 67 19 54Q18 44 34 43Q18 38 23 27Q28 20 41 25Q36 12 50 8Z',
      )}
      {veins()}
    </>,
  ),
  e(
    'maple-leaf',
    'Maple leaf',
    'Leaves',
    'The maple leaf is an accepted Society charge with its stalk to base.',
    M + 'leaf/',
    <>
      {path(
        'M50 7L59 29L70 23L66 45L86 34L83 46L93 49L71 69L74 80L54 76V93H46V76L26 80L29 69L7 49L17 46L14 34L34 45L30 23L41 29Z',
      )}
      {veins('M50 20V88M50 63L22 49M50 63L78 49M50 63L39 36M50 63L61 36')}
    </>,
  ),
  e(
    'holly-leaf',
    'Holly leaf',
    'Leaves',
    'Holly leaves are recorded in fifteenth-century Scottish armory.',
    M + 'leaf/',
    <>
      {path(
        'M50 8Q51 22 67 20Q60 33 77 38Q65 47 80 57Q64 57 67 73Q53 69 53 84V93H47V84Q47 69 33 73Q36 57 20 57Q35 47 23 38Q40 33 33 20Q49 22 50 8Z',
      )}
      {veins('M50 22V87M50 38L37 29M50 52L34 42M50 66L34 58M50 38L63 29M50 52L66 42M50 66L66 58')}
    </>,
  ),
  e(
    'ivy-leaf',
    'Ivy leaf',
    'Leaves',
    'Ivy leaves occur in late-medieval armory and are drawn with distinct lobes.',
    M + 'leaf/',
    <>
      {path(
        'M50 8L64 33L86 24L78 47L92 64L66 63Q58 80 53 77V92H47V77Q42 80 34 63L8 64L22 47L14 24L36 33Z',
      )}
      {veins('M50 20V88M50 61L25 36M50 61L75 36M50 61L22 60M50 61L78 60')}
    </>,
  ),
  e(
    'linden-leaf',
    'Linden leaf',
    'Leaves',
    'The heart-shaped linden leaf is found in medieval German canting arms.',
    M + 'leaf/',
    <>
      {path('M50 9Q62 29 78 37Q92 53 80 70Q65 85 51 71Q40 89 22 75Q7 62 18 43Q36 31 50 9Z')}
      {veins('M50 23V92M50 49L29 45M50 60L22 58M50 70L32 72M50 49L70 42M50 60L79 57M50 69L68 71')}
    </>,
  ),
  e(
    'elm-leaf',
    'Elm leaf',
    'Leaves',
    'Elm leaves are recorded as canting charges for Elmridge.',
    M + 'leaf/',
    <>
      {path(
        'M52 8L61 20L61 25L70 26L69 34L78 37L74 45L83 51L77 58L81 66L71 70L69 78L57 80L50 75L39 82L29 77L29 70L20 67L24 59L17 53L23 45L21 37L30 33L30 26L39 23Z',
      )}
      {veins(
        'M52 20L48 92M51 39L38 29M50 50L30 39M49 61L28 52M49 72L32 65M51 39L62 30M50 50L70 42M49 61L73 56M49 72L66 69',
      )}
    </>,
  ),
  e(
    'nettle-leaf',
    'Nettle leaf',
    'Leaves',
    'Nettle leaves occur in canting arms associated with Malherbe.',
    M + 'leaf/',
    <>
      {path(
        'M50 8L58 23L65 19L65 33L74 29L72 43L83 41L77 54L87 55L77 66L82 72L66 79L53 75V92H47V75L34 79L18 72L23 66L13 55L23 54L17 41L28 43L26 29L35 33L35 19L42 23Z',
      )}
      {veins()}
    </>,
  ),
  e(
    'birch-leaf',
    'Birch leaf',
    'Leaves',
    'Birch leaves are shown as pointed, toothed leaves with a downward stalk.',
    M + 'leaf/',
    <>
      {path(
        'M50 9L57 25L64 25L64 34L73 36L72 44L81 48L77 56L83 63L74 69L71 78L60 82L50 77L40 82L29 78L26 69L17 63L23 56L19 48L28 44L27 36L36 34L36 25L43 25Z',
      )}
      {veins()}
    </>,
  ),
  e(
    'aspen-leaf',
    'Aspen leaf',
    'Leaves',
    'Parker lists the aspen leaf among armorial tree foliage.',
    P + 'Jpsynop.htm',
    <>
      {path(
        'M50 10Q58 25 70 30L75 36L80 41L78 47L84 54L79 60L80 67L71 71L67 78L58 77L50 82L42 77L33 78L29 71L20 67L21 60L16 54L22 47L20 41L25 36L30 30Q42 25 50 10Z',
      )}
      {veins('M50 24V93M50 46L33 35M50 58L25 48M50 71L27 64M50 46L67 35M50 58L75 48M50 71L73 64')}
    </>,
  ),
  e(
    'hawthorn-leaf',
    'Hawthorn leaf',
    'Leaves',
    'Hawthorn foliage is listed among heraldic leaves.',
    P + 'Jpsynop.htm',
    <>
      {path(
        'M50 9L61 22L55 34L75 26L80 40L64 49L85 48L81 65L60 67L62 79L53 81V93H47V81L38 79L40 67L19 65L15 48L36 49L20 40L25 26L45 34L39 22Z',
      )}
      {veins('M50 22V88M50 49L29 37M50 65L26 58M50 49L71 37M50 65L74 58')}
    </>,
  ),
  e(
    'vine-leaf',
    'Vine leaf',
    'Leaves',
    'Vine leaves can be borne separately from their fruiting branches.',
    P + 'Jpsynop.htm',
    <>
      {path(
        'M50 8L64 22L60 33L80 29L91 43L80 53L86 67L68 73L59 67L53 80V93H47V80L41 67L32 73L14 67L20 53L9 43L20 29L40 33L36 22Z',
      )}
      {veins('M50 21V87M50 61L24 40M50 61L76 40M50 61L26 62M50 61L74 62')}
    </>,
  ),
  e(
    'fig-leaf',
    'Fig leaf',
    'Leaves',
    'Fig foliage has broad finger-like lobes, here shown as a single leaf.',
    P + 'Jpglossf.htm',
    <>
      {path(
        'M50 8Q62 8 59 35Q73 14 81 22Q87 33 70 48Q91 38 92 51Q93 65 67 66Q79 77 69 82Q60 84 53 73V93H47V73Q40 84 31 82Q21 77 33 66Q7 65 8 51Q9 38 30 48Q13 33 19 22Q27 14 41 35Q38 8 50 8Z',
      )}
      {veins('M50 21V87M50 62L25 29M50 62L75 29M50 62L20 55M50 62L80 55')}
    </>,
  ),
  e(
    'hazel-leaf',
    'Hazel leaf',
    'Leaves',
    'Hazel leaves are among the foliage catalogued by Parker.',
    P + 'Jpsynop.htm',
    <>
      {path(
        'M50 9L58 22L68 24L73 31L81 35L78 43L85 49L80 57L83 65L74 69L72 77L60 79L50 73L40 79L28 77L26 69L17 65L20 57L15 49L22 43L19 35L27 31L32 24L42 22Z',
      )}
      {veins('M50 23V93M50 43L34 29M50 54L25 41M50 65L26 56M50 43L66 29M50 54L75 41M50 65L74 56')}
    </>,
  ),
  e(
    'bay-leaf',
    'Bay leaf',
    'Leaves',
    'Bay leaves occur independently as charges in heraldry.',
    P + 'Jpsynop.htm',
    <>
      {path('M50 8Q81 37 67 64Q62 77 53 81L53 93H47L47 81Q38 77 33 64Q19 37 50 8Z')}
      {veins('M50 19V88M50 40L40 31M50 53L35 43M50 66L39 56M50 40L60 31M50 53L65 43M50 66L61 56')}
    </>,
  ),
  e(
    'betony-leaf',
    'Betony leaf',
    'Leaves',
    'Parker records a betony leaf for the name Betty.',
    P + 'Jpglossb.htm',
    <>
      {path(
        'M50 9Q67 10 68 23L73 25L70 33L77 37L73 45L79 50L73 57L76 64L68 68L64 77L54 79L53 93H47L46 79L36 77L32 68L24 64L27 57L21 50L27 45L23 37L30 33L27 25L32 23Q33 10 50 9Z',
      )}
      {veins()}
    </>,
  ),
  e(
    'dock-leaf',
    'Dock leaf',
    'Leaves',
    'Parker includes dock leaves in his plant-charge catalogue.',
    P + 'Jpsynop.htm',
    <>
      {path(
        'M50 8Q68 10 63 23Q79 27 68 40Q84 49 70 61Q79 73 64 81L53 77V93H47V77L36 81Q21 73 30 61Q16 49 32 40Q21 27 37 23Q32 10 50 8Z',
      )}
      {veins('M50 20V89M50 39L38 31M50 54L32 46M50 70L35 63M50 39L62 31M50 54L68 46M50 70L65 63')}
    </>,
  ),
  e(
    'rose-leaf',
    'Rose leaf',
    'Leaves',
    'Rose leaves are borne separately, as in the arms of Rose.',
    P + 'Jpglossr.htm',
    <>
      {path(
        'M50 8L60 22L58 28L68 29L66 38L77 42L72 50L80 57L72 64L74 72L62 77L53 79V93H47V79L38 77L26 72L28 64L20 57L28 50L23 42L34 38L32 29L42 28L40 22Z',
      )}
      {veins()}
    </>,
  ),
  e(
    'strawberry-leaf',
    'Strawberry leaf',
    'Leaves',
    'Parker catalogues strawberry foliage as well as fruiting sprigs.',
    P + 'Jpsynop.htm',
    <>
      {path(
        'M49 67Q23 52 39 19L50 8L61 19Q77 52 51 67ZM47 68Q18 77 9 51L13 35L29 37Q49 44 47 68ZM53 68Q82 77 91 51L87 35L71 37Q51 44 53 68Z',
      )}
      {veins('M50 22V93M50 71L20 46M50 71L80 46M50 49L40 34M50 49L60 34')}
    </>,
  ),
  e(
    'elder-leaf',
    'Elder leaf',
    'Leaves',
    'Elder leaves are included in Parker’s catalogue of foliage.',
    P + 'Jpsynop.htm',
    <>
      {line('M50 93V21')}
      {path(
        'M50 35Q33 25 50 7Q67 25 50 35ZM47 51Q21 47 17 25Q44 25 47 51ZM53 51Q79 47 83 25Q56 25 53 51ZM47 77Q17 77 12 52Q40 51 47 77ZM53 77Q83 77 88 52Q60 51 53 77Z',
      )}
      {line('M23 32L50 55L77 32M21 59L50 81L79 59')}
    </>,
  ),
  e(
    'fern-frond',
    'Fern frond',
    'Leaves',
    'Fern leaves occur among the plant charges recorded by Parker.',
    P + 'Jpglossf.htm',
    <>
      {line('M50 92V10')}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          {path(
            `M49 ${25 + i * 10}Q${36 - i * 3} ${25 + i * 10} ${36 - i * 4} ${14 + i * 9}Q47 ${14 + i * 9} 49 ${25 + i * 10}ZM51 ${25 + i * 10}Q${64 + i * 3} ${25 + i * 10} ${64 + i * 4} ${14 + i * 9}Q53 ${14 + i * 9} 51 ${25 + i * 10}Z`,
          )}
        </g>
      ))}
      {path('M50 24Q40 16 50 7Q60 16 50 24Z')}
    </>,
  ),
  e(
    'parsley-leaf',
    'Parsley leaf',
    'Leaves',
    'Parsley leaves are catalogued as heraldic plant charges.',
    P + 'Jpsynop.htm',
    <>
      {path(
        'M50 12L61 23L56 37L66 32L76 38L71 48L84 44L92 57L81 69L65 64L60 77L53 76V92H47V76L40 77L35 64L19 69L8 57L16 44L29 48L24 38L34 32L44 37L39 23Z',
      )}
      {line('M50 25V87M50 64L21 56M50 64L79 56M50 64L36 42M50 64L64 42')}
    </>,
  ),
  e(
    'watercress',
    'Watercress',
    'Leaves',
    'Watercress foliage is included in Parker’s armorial plant list.',
    P + 'Jpsynop.htm',
    <>
      {line('M49 92V17')}
      {path(
        'M50 37Q28 30 37 14Q50 2 63 14Q72 30 50 37ZM47 55Q22 60 16 43Q14 29 29 29Q43 28 47 55ZM53 55Q78 60 84 43Q86 29 71 29Q57 28 53 55ZM47 79Q18 86 11 66Q10 51 28 54Q45 56 47 79ZM53 79Q82 86 89 66Q90 51 72 54Q55 56 53 79Z',
      )}
      {line('M25 40L49 59L75 40M22 65L49 83L78 65')}
    </>,
  ),
  e(
    'pine-tree',
    'Pine tree',
    'Trees',
    'Heraldic pine trees have a characteristic pointed, coniferous canopy.',
    M + 'tree/',
    <>
      {root}
      {path('M50 7L67 27H59L77 46H65L89 69H11L35 46H23L41 27H33Z')}
      {line('M50 17V70M50 33L39 30M50 44L63 40M50 57L29 53M50 64L75 60')}
    </>,
  ),
  e(
    'fir-tree',
    'Fir tree',
    'Trees',
    'Fir trees belong to the coniferous category of heraldic trees.',
    M + 'tree/',
    <>
      {root}
      {path(
        'M50 7L59 22L56 24L69 37L63 40L80 54L73 57L92 73L70 70L71 76L50 70L29 76L30 70L8 73L27 57L20 54L37 40L31 37L44 24L41 22Z',
      )}
      {line('M50 18V73M38 35L50 40L62 35M28 52L50 59L72 52M22 68L50 73L78 68')}
    </>,
  ),
  e(
    'palm-tree',
    'Palm tree',
    'Trees',
    'The palm is shown with its distinctive spreading fronds.',
    M + 'tree/',
    <>
      {path('M46 37H54Q48 64 61 91H42Q49 65 46 37Z')}
      {path('M50 37Q27 11 10 28L20 27L18 33L29 30L29 36L39 34ZM50 37Q73 11 90 28L80 27L82 33L71 30L71 36L61 34ZM48 37Q15 29 8 62L17 53L19 58L24 47L28 51L32 41L38 44ZM52 37Q85 29 92 62L83 53L81 58L76 47L72 51L68 41L62 44ZM49 34Q30 13 40 7L43 15L47 12L48 23L52 20L53 32ZM52 35Q60 9 75 11L69 17L73 20L63 23L65 28L57 30Z')}
      {path('M46 35Q39 36 40 43Q44 49 49 42Q53 49 58 43Q61 36 54 35Z')}
      {line('M46 51L52 53M46 61L52 63M46 71L54 73M45 81L57 84')}
    </>,
  ),
  e(
    'willow-tree',
    'Weeping willow',
    'Trees',
    'Weeping willow must be specified rather than assumed in blazon.',
    M + 'tree/',
    <>
      {path('M46 30H54V74L60 84L74 92L56 87L50 94L44 87L27 92L40 81L46 71Z')}
      {line('M50 35Q27 18 17 42M50 34Q73 18 83 42M50 24Q34 28 31 51M50 24Q66 28 69 51')}
      {[false, true].map((mirror) => (
        <g key={String(mirror)} transform={mirror ? 'translate(100 0) scale(-1 1)' : undefined}>
          {path('M51 17Q25 5 15 28Q8 43 9 69L16 59L16 75L23 58L22 41Q22 22 45 23Z')}
          {path('M49 18Q31 17 27 38L25 65L30 60L31 79L37 64L38 42Q38 29 50 25Z')}
          {path('M49 20Q39 31 40 47L38 64L44 59L46 72L51 56L50 29Z')}
          {line('M43 19Q15 19 15 55M45 24Q31 30 32 58M48 31L45 54')}
        </g>
      ))}
      {line('M49 72V83')}
    </>,
  ),
  e(
    'poplar-tree',
    'Poplar tree',
    'Trees',
    'The narrow Lombardy form is the Society default poplar.',
    M + 'tree/',
    <>
      {root}
      {path(
        'M50 7Q58 14 57 22Q68 23 63 34Q75 37 68 48Q79 57 68 65Q70 79 50 80Q30 79 32 65Q21 57 32 48Q25 37 37 34Q32 23 43 22Q42 14 50 7Z',
      )}
      {line('M50 18V79M50 38L41 29M50 52L38 43M50 66L37 59M50 38L59 29M50 52L62 43M50 66L63 59')}
    </>,
  ),
  e(
    'cedar-tree',
    'Cedar tree',
    'Trees',
    'Parker records cedar trees among armorial tree species.',
    P + 'Jpglosst.htm',
    <>
      {root}
      {path(
        'M37 17L50 8L67 17L76 28H55V35L77 34L89 46H55V56L83 53L93 67L55 71H45L7 67L17 53L45 56V46H11L23 34L45 35V28H24Z',
      )}
      {line('M50 18V72M27 40H73M22 61L50 65L78 61')}
    </>,
  ),
  e(
    'cypress-tree',
    'Cypress tree',
    'Trees',
    'Cypress is named among tree charges in Parker’s glossary.',
    P + 'Jpglosst.htm',
    <>
      {root}
      {path('M50 7C36 25 28 52 31 66Q33 80 50 79Q67 80 69 66C72 52 64 25 50 7Z')}
      {line('M50 22V77M50 47L42 37M50 59L38 47M50 71L37 60M50 47L58 37M50 59L62 47M50 71L63 60')}
    </>,
  ),
  e(
    'yew-tree',
    'Yew tree',
    'Trees',
    'Yew trees are found in Society armory.',
    M + 'tree/',
    <>
      {root}
      {path(
        'M50 8Q61 7 64 20Q81 16 81 32Q95 35 88 49Q96 63 81 69Q77 82 61 72Q50 82 39 72Q23 82 19 69Q4 63 12 49Q5 35 19 32Q19 16 36 20Q39 7 50 8Z',
      )}
      {line('M50 24V75M50 48L25 31M50 64L23 54M50 48L75 31M50 64L77 54')}
      {dots(
        [
          [27, 42],
          [70, 49],
          [40, 25],
          [63, 28],
          [36, 64],
          [68, 65],
        ],
        3,
        '#c83b37',
      )}
    </>,
  ),
  e(
    'olive-tree',
    'Olive tree',
    'Trees',
    'Olive trees occur in the canting arms of Oliveira.',
    M + 'tree/',
    <g transform="translate(5 5.5) scale(.9)">
      {path('M46 45L55 44L51 68L61 81L74 91L54 85L47 93L42 83L27 90L43 74Z')}
      {line('M49 64L24 38M50 52L76 28M52 72L80 52M49 48L39 18')}
      {[
        [23, 33, -40],
        [35, 44, -45],
        [37, 19, -15],
        [54, 30, 35],
        [72, 27, 40],
        [77, 49, 35],
        [64, 60, 25],
        [22, 56, -60],
      ].map(([x, y, a], i) => (
        <g key={i} transform={`rotate(${a} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx="8" ry="16" />
        </g>
      ))}
      {dots(
        [
          [32, 59],
          [61, 44],
          [75, 65],
        ],
        4,
        '#161924',
      )}
    </g>,
  ),
  e(
    'orange-tree',
    'Orange tree',
    'Trees',
    'Orange trees may be blazoned fructed when bearing fruit.',
    M + 'tree/',
    <>
      {root}
      {path(
        'M50 9Q66 7 72 22Q91 23 88 40Q98 54 83 65Q77 79 60 72Q50 81 40 72Q23 79 17 65Q2 54 12 40Q9 23 28 22Q34 7 50 9Z',
      )}
      {line('M50 27V72M50 49L29 36M50 61L72 45')}
      {dots(
        [
          [33, 28],
          [65, 30],
          [25, 51],
          [50, 49],
          [75, 58],
          [42, 68],
        ],
        6,
        '#f5c34a',
      )}
    </>,
  ),
  e(
    'pear-tree',
    'Pear tree',
    'Trees',
    'Pear trees are medieval canting charges, including Piriton’s arms.',
    M + 'tree/',
    <>
      {root}
      {path(
        'M50 8Q66 12 64 25Q83 23 84 40Q95 54 82 65Q75 78 58 71Q50 77 42 71Q25 78 18 65Q5 54 16 40Q17 23 36 25Q34 12 50 8Z',
      )}
      {line('M50 22V70M50 47L28 36M50 57L73 44')}
      {[
        [28, 46],
        [65, 28],
        [63, 58],
      ].map(([x, y], i) => (
        <path key={i} fill="#f5c34a" d={`M${x} ${y - 7}q-4 0 -4 6q-9 9 0 13q12 2 9 -8q-4 -5 -5 -11Z`} />
      ))}
    </>,
  ),
  e(
    'beech-tree',
    'Beech tree',
    'Trees',
    'Beech trees are documented in the canting arms of Bucher.',
    M + 'tree/',
    <>
      {root}
      {path(
        'M50 9Q38 4 31 18Q14 13 15 31Q3 40 15 52Q10 71 31 70Q39 81 50 69Q61 81 69 70Q90 71 85 52Q97 40 85 31Q86 13 69 18Q62 4 50 9Z',
      )}
      {line('M50 21V73M50 43L27 25M50 59L19 47M50 43L73 25M50 59L81 47')}
      {path(
        'M26 30Q16 22 24 17Q35 21 26 30ZM73 58Q62 49 71 43Q84 47 73 58ZM45 28Q35 19 43 14Q56 19 45 28Z',
      )}
    </>,
  ),
  e(
    'rowan-tree',
    'Rowan tree',
    'Trees',
    'Rowan trees occur in the sixteenth-century arms of Sorballi.',
    M + 'tree/',
    <>
      {root}
      {line('M50 77V19M50 47L26 28M50 63L20 53M50 47L74 28M50 63L80 53')}
      {path(
        'M50 34Q35 24 50 8Q65 24 50 34ZM32 35Q13 33 11 16Q30 16 32 35ZM68 35Q87 33 89 16Q70 16 68 35ZM28 57Q9 55 8 37Q27 39 28 57ZM72 57Q91 55 92 37Q73 39 72 57ZM40 53Q24 42 32 29Q47 36 40 53ZM60 53Q76 42 68 29Q53 36 60 53Z',
      )}
      {dots(
        [
          [22, 65],
          [30, 66],
          [26, 73],
          [70, 66],
          [78, 65],
          [74, 73],
        ],
        4,
        '#c83b37',
      )}
    </>,
  ),
  e(
    'blasted-tree',
    'Blasted tree',
    'Trees',
    'A blasted tree has bare branches instead of foliage.',
    M + 'tree/',
    <>
      {path(
        'M45 58L27 47L15 48L10 42L23 41L16 25L22 22L31 40L44 48L44 30L31 23L29 9L35 8L37 19L44 23L47 7H53L56 30L67 24L73 10L79 12L73 29L56 42V54L70 44L75 29L81 31L78 42L90 39L92 45L76 50L56 65L57 80L75 91L56 86L50 94L43 85L25 92L44 78Z',
      )}
      {line('M50 22V80M30 44L47 57M53 61L74 47')}
    </>,
  ),
  e(
    'tree-stump',
    'Tree stump eradicated',
    'Trees',
    'An uprooted stump displays the roots beneath a cut trunk.',
    M + 'tree/',
    <>
      {path(
        'M32 18L40 24L49 17L59 24L69 17L66 48L81 40L86 47L66 59L64 74L89 89L62 83L56 93L48 82L32 92L37 80L12 89L34 70Z',
      )}
      {path('M32 18Q49 8 69 17L60 25L49 20L40 27Z')}
      {line('M43 33L41 71M55 33L53 74M60 42L58 68M39 19L49 17L60 19')}
    </>,
  ),
  e(
    'crequier',
    'Créquier',
    'Trees',
    'The créquier is a conventionalized wild-cherry tree with a fixed stylization.',
    'https://mistholme.com/?type=vegetation',
    <g transform="translate(5 5.5) scale(.9)">
      {path(
        'M47 29H53V76L67 89H33L47 76V62H29Q18 62 18 47V35H24V47Q24 56 33 56H47V44H37Q30 44 30 34V22H36V32Q36 38 47 38ZM53 62H71Q82 62 82 47V35H76V47Q76 56 67 56H53V44H63Q70 44 70 34V22H64V32Q64 38 53 38Z',
      )}
      {[
        [50, 20],
        [33, 15],
        [67, 15],
        [21, 28],
        [79, 28],
        [33, 49],
        [67, 49],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y + 8}q-15 -7 -11 -17q6 -7 11 0q5 -7 11 0q4 10 -11 17Z`} />
      ))}
    </g>,
  ),
  e(
    'apple',
    'Apple slipped and leaved',
    'Fruit',
    'Heraldic apples use a rounded fruit, with the stem upward in Society practice.',
    'https://mistholme.com/page/2/?type=fruit',
    <>
      {path('M48 32Q45 17 55 8L61 12Q51 21 54 34ZM53 23Q72 6 87 21Q73 37 53 23Z')}
      {path('M50 35C22 14 8 43 15 65Q23 94 44 89Q50 85 56 89Q77 94 85 65C92 43 78 14 50 35Z')}
      {line('M50 35L41 39M28 43Q19 57 29 72M61 82Q75 78 79 64')}
    </>,
  ),
  e(
    'pear',
    'Pear',
    'Fruit',
    'Pears occur in medieval arms and normally have the stem upward.',
    'https://mistholme.com/page/2/?type=fruit',
    <>
      {path('M48 22Q48 12 61 7L65 12Q55 14 54 23Z')}
      {path('M50 21Q63 20 65 40Q66 48 78 59Q94 82 70 90Q50 97 30 90Q6 82 22 59Q34 48 35 40Q37 20 50 21Z')}
      {line('M40 40Q40 53 29 65M26 72Q22 83 38 85M47 90H53')}
    </>,
  ),
  e(
    'peach',
    'Peach',
    'Fruit',
    'A peach appears in the badge of Pechey, who died in 1522.',
    'https://mistholme.com/page/2/?type=fruit',
    <>
      {path('M49 30V14L55 8L59 13L54 31ZM54 24Q71 4 87 16Q74 34 54 24Z')}
      {path('M50 34Q23 18 14 44Q6 73 50 93Q94 73 86 44Q77 18 50 34Z')}
      {line('M51 36Q67 61 50 88M31 38Q18 47 24 64')}
    </>,
  ),
  e(
    'cherries',
    'Cherries conjoined',
    'Fruit',
    'Cherries occur in the fifteenth-century canting arms of Cheriton.',
    'https://mistholme.com/page/2/?type=fruit',
    <>
      {path('M48 10H54Q50 43 33 64L28 60Q46 37 48 10ZM52 11Q59 39 76 57L71 62Q52 40 48 13Z')}
      {path('M51 18Q67 5 86 13Q73 32 51 18Z')}
      {path(
        'M31 58Q10 49 9 71Q8 92 29 93Q51 93 51 72Q49 52 31 58ZM73 55Q52 46 51 68Q50 89 71 90Q93 90 93 69Q91 49 73 55Z',
      )}
      {line('M20 66Q15 73 19 79M63 64Q57 72 62 78')}
    </>,
  ),
  e(
    'plum',
    'Plum',
    'Fruit',
    'Parker records plums in the arms of Butterworth.',
    P + 'Jpglossp.htm',
    <>
      {path('M48 27Q39 15 49 8L55 11Q46 17 54 26ZM53 20Q70 7 81 19Q70 32 53 20Z')}
      {path('M50 27Q78 19 83 50Q88 79 57 92Q40 98 24 77Q9 55 20 36Q30 20 50 27Z')}
      {line('M52 29Q65 53 54 87M33 34Q19 47 26 63')}
    </>,
  ),
  e(
    'quince',
    'Quince',
    'Fruit',
    'Quinces are pear-like charges recorded for Bonefeld by Parker.',
    P + 'Jpglossq.htm',
    <>
      {path('M46 26L51 9H57L53 29ZM53 22Q73 11 84 27Q67 36 53 22Z')}
      {path(
        'M50 27Q67 19 70 42Q88 43 86 63Q92 79 72 85Q62 96 49 88Q32 96 24 82Q8 76 17 60Q13 45 31 42Q33 22 50 27Z',
      )}
      {line('M37 45Q25 59 30 77M65 47Q77 65 66 79M45 86L50 82L56 85')}
    </>,
  ),
  e(
    'pomegranate',
    'Pomegranate seeded',
    'Fruit',
    'Heraldic pomegranates are split open to expose the seeds.',
    'https://mistholme.com/?type=fruit',
    <>
      {path('M47 29V15H53V29ZM49 19Q27 1 13 18Q26 33 49 19ZM53 21Q75 4 89 22Q73 35 53 21Z')}
      {path(
        'M42 34L35 25L45 28L50 21L55 28L65 25L58 34Q84 41 82 65Q79 91 50 93Q21 91 18 65Q16 41 42 34Z',
      )}
      {path('M50 42Q70 49 66 69Q61 82 50 87Q39 82 34 69Q30 49 50 42Z')}
      {dots(
        [
          [46, 51],
          [55, 52],
          [41, 61],
          [51, 62],
          [60, 62],
          [45, 72],
          [55, 73],
          [50, 81],
        ],
        3,
        '#c83b37',
      )}
    </>,
  ),
  e(
    'strawberry',
    'Strawberry',
    'Fruit',
    'Society strawberries have seeds and their leafy cap to chief.',
    'https://mistholme.com/page/2/?type=fruit',
    <>
      {path('M50 30Q19 19 15 44Q16 67 50 93Q84 67 85 44Q81 19 50 30Z')}
      {path('M49 25L47 9H54L53 25L69 15L66 28L84 28L65 40L50 34L35 40L16 28L34 28L31 15Z')}
      {dots(
        [
          [31, 46],
          [49, 44],
          [68, 46],
          [28, 59],
          [43, 57],
          [58, 57],
          [72, 59],
          [38, 70],
          [53, 70],
          [63, 71],
          [50, 82],
        ],
        2,
      )}
    </>,
  ),
  e(
    'hazelnut',
    'Hazelnut',
    'Fruit',
    'Hazelnuts are medieval charges with the stalk downward.',
    'https://mistholme.com/page/2/?type=fruit',
    <>
      {path('M50 9Q83 22 78 58Q73 80 50 84Q27 80 22 58Q17 22 50 9Z')}
      {path('M20 57L31 64L31 53L44 65L50 56L56 65L69 53L69 64L80 57L75 77L54 85V93H46V85L25 77Z')}
      {line('M50 18V65M35 24Q26 40 33 55M65 24Q74 40 67 55')}
    </>,
  ),
  e(
    'ash-keys',
    'Ash keys',
    'Fruit',
    'Ash keys are winged fruits shown hanging from a branch in Society armory.',
    'https://mistholme.com/page/2/?type=fruit',
    <>
      {path('M47 8H53V27L77 42L74 47L50 32L26 47L23 42L47 27Z')}
      {line('M50 31V51M26 43L20 56M74 43L80 56')}
      {path(
        'M18 52Q7 66 12 89Q30 83 32 62Q30 50 18 52ZM46 47Q34 65 42 93Q61 83 61 60Q58 44 46 47ZM75 51Q64 64 73 91Q92 78 89 59Q85 48 75 51Z',
      )}
      {line('M23 57L17 80M51 53L47 83M80 56L78 80')}
      {dots(
        [
          [23, 59],
          [51, 56],
          [80, 58],
        ],
        3,
      )}
    </>,
  ),
  e(
    'pine-cone',
    'Pine cone, stem to base',
    'Fruit',
    'A pine cone’s stem direction should be specified in blazon.',
    'https://mistholme.com/?type=fruit',
    <>
      {path('M47 78H53V93H47Z')}
      {path('M50 8Q72 14 78 40Q90 60 70 76Q60 87 50 83Q40 87 30 76Q10 60 22 40Q28 14 50 8Z')}
      {line(
        'M37 18L50 30L63 18M27 31L39 43L50 30L61 43L73 31M22 48L35 59L39 43M39 43L50 55L61 43L65 59L78 48M27 65L39 75L50 63L61 75L73 65M35 59L50 63L65 59M50 55V63',
      )}
    </>,
  ),
  e(
    'pineapple',
    'New World pineapple',
    'Fruit',
    'Society blazon distinguishes this New World fruit from a pine cone.',
    'https://mistholme.com/?type=fruit',
    <>
      {path('M35 39L23 18L40 25L35 8L49 25L56 7L60 27L78 16L66 40Z')}
      {path('M50 34Q76 32 78 61Q82 90 50 93Q18 90 22 61Q24 32 50 34Z')}
      {line('M26 48L66 88M36 37L77 73M23 64L49 91M74 48L34 88M64 37L23 73M77 64L51 91')}
    </>,
  ),
  e(
    'poppy-boll',
    'Poppy boll',
    'Fruit',
    'The poppy seed capsule is a medieval charge with its stalk downward.',
    'https://mistholme.com/?type=fruit',
    <>
      {path('M47 68H53V93H47Z')}
      {path('M29 27H71Q86 48 68 65Q59 75 50 75Q41 75 32 65Q14 48 29 27Z')}
      {path('M25 24L32 17L40 20L43 10L50 16L57 10L60 20L68 17L75 24L67 31H33Z')}
      {line('M35 35Q27 51 41 65M50 34V67M65 35Q73 51 59 65M33 24H67')}
    </>,
  ),
  e(
    'hop-cone',
    'Hop cone',
    'Fruit',
    'Hop cones appear in Elizabeth Hopton’s fifteenth-century rebus badge.',
    'https://mistholme.com/?type=fruit',
    <>
      {path('M48 25V9H54V25ZM52 19Q69 5 85 18L74 29L64 25Z')}
      {path('M50 22Q71 26 76 45Q84 68 50 92Q16 68 24 45Q29 26 50 22Z')}
      {path('M27 40L50 57L73 40L69 60L50 73L31 60ZM33 64L50 81L67 64L61 82L50 91L39 82Z')}
      {line('M50 25V51M31 30L50 43L69 30')}
    </>,
  ),
  e(
    'garlic',
    'Garlic bulb',
    'Fruit',
    'Garlic bulbs occur in canting arms and point upward in Society practice.',
    'https://mistholme.com/?type=fruit',
    <>
      {path('M44 10H56L58 34Q83 43 85 65Q86 84 62 89H38Q14 84 15 65Q17 43 42 34Z')}
      {line(
        'M47 20L45 39Q31 62 41 86M53 20L55 39Q69 62 59 86M35 44Q20 64 31 79M65 44Q80 64 69 79M43 89L38 94M50 89V94M57 89L62 94',
      )}
    </>,
  ),
  e(
    'turnip',
    'Turnip',
    'Fruit',
    'The medieval heraldic turnip has its leaves upward.',
    'https://mistholme.com/?type=fruit',
    <>
      {path('M48 39Q23 29 20 10L39 17L42 29L46 8H55L58 30L68 16L82 11Q79 32 52 41Z')}
      {path('M50 36Q83 34 84 55Q81 78 58 83L50 94L46 83Q19 78 16 55Q17 34 50 36Z')}
      {line('M23 50Q50 59 77 50M30 64Q34 74 45 76M50 17V38')}
    </>,
  ),
  e(
    'radish',
    'Radish',
    'Fruit',
    'Society armory records radishes with their foliage explicitly blazoned.',
    'https://mistholme.com/page/2/?type=fruit',
    <>
      {path('M46 35L26 27L20 12L33 17L43 28L45 7L55 8L56 27L68 13L82 10L75 26L54 38Z')}
      {path('M50 34Q76 35 74 55Q72 73 53 84L49 94L46 83Q27 71 26 55Q24 35 50 34Z')}
      {line('M35 48Q31 59 40 69M48 82L54 77M50 18V33')}
    </>,
  ),
  e(
    'artichoke',
    'Artichoke',
    'Fruit',
    'Artichokes in Society heraldry have their stem toward base.',
    'https://mistholme.com/page/2/?type=fruit',
    <>
      {path('M46 68H54V93H46Z')}
      {path('M50 8Q72 22 75 40L86 33Q88 62 69 76Q50 87 31 76Q12 62 14 33L25 40Q28 22 50 8Z')}
      {path('M23 37L43 50L50 27L57 50L77 37L68 65L50 77L32 65Z')}
      {path('M31 58L50 69L69 58L62 77L50 82L38 77Z')}
      {line('M50 13V26M33 25L42 42M67 25L58 42')}
    </>,
  ),
  e(
    'pea-pod',
    'Peapod',
    'Fruit',
    'Peapods are recorded as independent charges in Society armory.',
    'https://mistholme.com/page/2/?type=fruit',
    <>
      {path('M27 88Q10 55 38 22Q56 7 79 10Q83 43 61 67Q46 83 27 88Z')}
      {path('M29 81Q25 49 71 18Q68 55 29 81Z')}
      {dots(
        [
          [61, 31],
          [50, 44],
          [40, 57],
          [33, 70],
        ],
        7,
      )}
      {path('M77 13L86 7L90 12L81 20Z')}
      {line('M24 78Q17 49 43 26')}
    </>,
  ),
  e(
    'clove',
    'Clove',
    'Fruit',
    'Cloves occur in the sixteenth-century arms of the Grocers’ Company.',
    'https://mistholme.com/page/2/?type=fruit',
    <>
      {path('M41 37H59L55 57L54 89Q50 96 46 89L45 57Z')}
      {path('M31 35L22 23L39 27Q29 9 44 8Q50 6 56 8Q71 9 61 27L78 23L69 35L59 42H41Z')}
      {line('M50 45V84M36 31H64M45 16Q50 13 55 16')}
    </>,
  ),
  e(
    'mushroom',
    'Mushroom',
    'Fruit',
    'Mushrooms are medieval heraldic charges, normally cut off at the stalk.',
    'https://mistholme.com/?type=fruit',
    <>
      {path('M41 49H59L58 68L67 91H33L42 68Z')}
      {path('M9 48Q15 12 50 9Q85 12 91 48Q72 63 50 58Q28 63 9 48Z')}
      {line('M13 48Q50 38 87 48M23 48L41 56M35 46L46 57M50 44V58M65 46L54 57M77 48L59 56M49 66L46 83')}
    </>,
  ),
  e(
    'morel',
    'Morel mushroom',
    'Fruit',
    'A mushroom’s type may be specified in blazon, including a morel.',
    'https://mistholme.com/?type=fruit',
    <>
      {path('M42 64H58L61 91H39Z')}
      {path('M50 8Q65 10 68 29Q85 48 74 63Q67 74 50 71Q33 74 26 63Q15 48 32 29Q35 10 50 8Z')}
      {line(
        'M48 16L41 27L48 36L58 26ZM35 32L29 43L38 51L45 40ZM60 34L53 43L63 52L72 43ZM48 47L41 57L50 65L58 56ZM31 53L29 61L38 66M68 55L70 62L62 67M48 77V86',
      )}
    </>,
  ),
  e(
    'leek',
    'Leek',
    'Plants',
    'The heraldic leek is upright with its bulb downward.',
    'https://mistholme.com/?type=fruit',
    <>
      {path(
        'M39 62Q31 38 15 19Q36 19 44 49L41 8H50L53 48Q60 19 79 10L72 30Q61 49 61 64L60 80Q50 93 40 80Z',
      )}
      {line('M44 60L46 80M53 59L53 81M42 86L34 94M49 87V94M56 86L65 93M39 67H61')}
    </>,
  ),
  e(
    'reeds',
    'Reed tuft',
    'Plants',
    'Reeds are recorded in bundles, sheaves and tufts in heraldry.',
    P + 'Jpglossr.htm',
    <>
      {path('M46 92L43 45H49L52 92ZM31 92L25 57H30L38 92ZM60 92L68 43H73L67 92Z')}
      {path(
        'M46 49Q24 37 28 14Q42 18 46 49ZM46 40Q58 26 54 8Q43 15 46 40ZM71 46Q82 33 83 17Q66 22 71 46ZM28 59Q9 47 12 32Q27 36 28 59ZM34 91Q13 77 11 60Q30 70 34 91ZM65 91Q86 75 89 57Q71 65 65 91Z',
      )}
    </>,
  ),
  e(
    'bulrush',
    'Bulrush',
    'Plants',
    'Bulrushes are among the marsh plants used as heraldic charges.',
    P + 'Jpsynop.htm',
    <>
      {path('M47 34H53V92H47Z')}
      {path('M42 14Q50 6 58 14V47Q50 57 42 47Z')}
      {path('M47 92Q21 69 17 37Q40 50 47 92ZM53 92Q80 71 83 43Q60 54 53 92Z')}
      {line('M50 17V44M26 51L43 83M74 57L57 84M50 8V14')}
    </>,
  ),
  e(
    'grass-tuft',
    'Grass tuft',
    'Plants',
    'Tufts and spires of grass appear in Parker’s armorial catalogue.',
    P + 'Jpglossg.htm',
    <>
      {path(
        'M26 91Q25 63 8 40Q33 48 37 77Q35 37 21 16Q45 33 46 74L48 8Q62 39 54 76Q65 32 82 17Q71 49 66 79Q78 55 92 54Q79 75 77 91Z',
      )}
      {line('M36 85L25 54M49 83L50 31M62 85L73 49')}
    </>,
  ),
  e(
    'barley',
    'Ear of barley',
    'Plants',
    'Barley ears appear in medieval canting arms of Orgemont.',
    M + 'grain/',
    <>
      {line('M50 9V92M35 18L43 39M65 18L57 39M29 28L42 49M71 28L58 49M25 39L41 60M75 39L59 60')}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(0 ${i * 10})`}>
          {path('M49 30Q32 30 34 20Q45 17 49 30ZM51 30Q68 30 66 20Q55 17 51 30Z')}
        </g>
      ))}
      {path('M50 25Q39 18 50 8Q61 18 50 25Z')}
    </>,
  ),
  e(
    'oats',
    'Oat stalk',
    'Plants',
    'Oats are included among the grains borne in armory.',
    P + 'Jpsynop.htm',
    <>
      {line('M50 92V9M50 23L26 39M50 36L75 49M50 49L23 67M50 59L69 76')}
      {path(
        'M25 34Q8 47 22 61Q37 48 25 34ZM75 44Q59 58 73 72Q89 58 75 44ZM22 61Q7 75 22 88Q36 75 22 61ZM69 70Q54 82 68 93Q83 82 69 70ZM50 8Q36 21 50 32Q64 21 50 8Z',
      )}
      {line('M24 44V53M74 54V63M21 70V80M68 79V85')}
    </>,
  ),
  e(
    'rye',
    'Ear of rye',
    'Plants',
    'Rye ears occur in the sixteenth-century arms of Riddell.',
    M + 'grain/',
    <>
      {line('M50 8V93M41 9L43 32M59 9L57 32M35 15L42 45M65 15L58 45M32 27L41 58M68 27L59 58')}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(0 ${i * 8})`}>
          {path('M49 31Q38 29 39 19Q49 20 49 31ZM51 31Q62 29 61 19Q51 20 51 31Z')}
        </g>
      ))}
      {path('M47 79Q25 69 23 53Q44 62 47 79ZM53 86Q72 73 77 56Q57 64 53 86Z')}
    </>,
  ),
  e(
    'seaweed',
    'Seaweed',
    'Plants',
    'Seaweed and laver are recorded as charges in Parker’s glossary.',
    P + 'Jpglosss.htm',
    <>
      {path(
        'M46 93Q54 65 44 43Q36 23 50 8Q56 12 51 23Q45 34 53 46Q63 68 54 93ZM46 79Q20 67 24 48Q26 33 13 27L18 20Q38 30 31 48Q25 60 47 68ZM55 69Q80 56 73 42Q66 31 84 13L90 18Q76 31 83 40Q94 62 57 80ZM42 88Q22 90 12 75L16 67Q29 80 44 78Z',
      )}
      {line('M49 80Q55 60 48 43M29 44Q24 35 20 32M79 40L81 29')}
    </>,
  ),
  e(
    'olive-branch',
    'Olive branch',
    'Plants',
    'Olive branches occur in armory independently of the whole tree.',
    P + 'Jpglosso.htm',
    <>
      {path('M45 93Q53 54 48 9H54Q60 53 51 93Z')}
      {path(
        'M48 29Q22 28 17 10Q44 9 48 29ZM55 42Q79 37 85 17Q59 20 55 42ZM49 55Q20 53 12 34Q42 33 49 55ZM54 68Q79 64 90 43Q60 45 54 68ZM46 81Q21 80 14 61Q41 60 46 81Z',
      )}
      {dots(
        [
          [36, 40],
          [68, 51],
          [34, 69],
          [66, 79],
        ],
        5,
        '#161924',
      )}
      {line('M24 16L45 27M78 24L58 39M20 40L45 52M82 50L58 64')}
    </>,
  ),
  e(
    'mistletoe',
    'Mistletoe sprig',
    'Plants',
    'Parker notes mistletoe among plants observed in French arms.',
    P + 'Jpglosst.htm',
    <>
      {path('M47 92V56L27 34L32 29L50 49L68 29L73 34L53 56V92Z')}
      {path(
        'M28 36Q8 26 13 12Q33 9 35 31ZM31 32Q29 11 44 8Q54 25 36 37ZM72 36Q92 26 87 12Q67 9 65 31ZM69 32Q71 11 56 8Q46 25 64 37ZM47 74Q24 77 22 59Q37 48 47 74ZM53 74Q76 77 78 59Q63 48 53 74Z',
      )}
      {dots(
        [
          [45, 49],
          [55, 49],
          [50, 58],
          [37, 79],
          [63, 79],
        ],
        5,
        '#fff5d9',
      )}
    </>,
  ),
  e(
    'estoile',
    'Estoile',
    'Sky & Landscape',
    'An estoile has six wavy rays by default, with one upward.',
    M + 'estoile/',
    <>
      {radial(6, 'M45 44C37 31 57 25 50 8C67 24 48 34 55 44L50 53Z')}
      {path('M43 42L57 42L61 50L57 58H43L39 50Z')}
      {line('M50 45V55M45 50H55')}
    </>,
  ),
  e(
    'comet',
    'Comet',
    'Sky & Landscape',
    'A heraldic comet has a star-like head and a trailing fiery beard.',
    M + 'comet/',
    <>
      {path('M40 37Q23 62 39 91Q39 68 49 62Q46 83 58 94Q54 68 66 52L58 38Z')}
      {radial(6, 'M47 28Q37 18 50 7Q48 19 54 28L50 37Z', 50, 32)}
      {path('M40 28L50 23L60 28L62 38L50 44L38 38Z')}
      {line('M46 49Q35 66 40 79M56 48Q48 60 51 70')}
    </>,
  ),
  e(
    'cloud',
    'Cloud',
    'Sky & Landscape',
    'Clouds can be independent charges as well as companions to other sky motifs.',
    M + 'cloud/',
    <>
      {path(
        'M18 71Q5 70 8 56Q9 46 23 47Q16 28 34 25Q43 10 58 23Q79 17 82 38Q96 42 92 56Q96 72 79 75H24Z',
      )}
      {line(
        'M23 47Q31 47 35 55M34 25Q42 24 46 31M58 23Q67 28 64 39M82 38Q74 36 71 44M13 59Q21 65 28 59M43 66Q55 55 64 65M71 70Q82 62 87 66',
      )}
    </>,
  ),
  e(
    'rainbow',
    'Rainbow clouded',
    'Sky & Landscape',
    'A heraldic rainbow arches upward and terminates in clouds.',
    M + 'rainbow/',
    <>
      {path('M12 68A38 38 0 0 1 88 68H78A28 28 0 0 0 22 68Z')}
      {path('M22 68A28 28 0 0 1 78 68H68A18 18 0 0 0 32 68Z')}
      {line('M17 67A33 33 0 0 1 83 67M27 67A23 23 0 0 1 73 67')}
      {path(
        'M12 62Q8 49 21 49Q30 48 30 60Q43 60 41 73Q39 82 27 79Q17 86 11 76Q5 71 12 62ZM88 62Q92 49 79 49Q70 48 70 60Q57 60 59 73Q61 82 73 79Q83 86 89 76Q95 71 88 62Z',
      )}
    </>,
  ),
  e(
    'sunburst',
    'Sunburst',
    'Sky & Landscape',
    'A sunburst consists of rays emerging upward from a cloud.',
    M + 'sunburst/',
    <>
      {path('M37 64L15 22L43 52L43 9L52 52L71 13L62 56L88 30L72 67Z')}
      {path(
        'M18 78Q7 76 10 64Q15 54 26 61Q27 48 42 52Q52 42 63 54Q79 47 81 62Q94 63 90 77Q86 87 75 83Q65 94 53 84Q40 94 29 83Q20 86 18 78Z',
      )}
      {line('M28 62Q35 59 40 66M63 58Q72 60 73 67M39 80Q49 73 57 80')}
    </>,
  ),
  e(
    'rock',
    'Rock',
    'Sky & Landscape',
    'Heraldic rocks are irregular masses, clearly distinct from roundels.',
    M + 'rock-stone/',
    <>
      {path('M8 77L17 48L33 40L40 13L66 10L75 32L89 45L93 80L76 91L23 88Z')}
      {line(
        'M17 48L39 57L40 13M39 57L61 44L66 10M61 44L75 32M39 57L28 87M61 44L74 72L93 80M74 72L63 90M17 67L31 73',
      )}
    </>,
  ),
  e(
    'trimount',
    'Trimount couped',
    'Sky & Landscape',
    'A trimount comprises three rounded hillocks, here cut off below.',
    M + 'mount-mountain/',
    <>
      {path('M11 89V63Q11 44 31 42Q29 12 50 10Q71 12 69 42Q89 44 89 63V89Z')}
      {line(
        'M31 42Q49 43 50 63Q51 43 69 42M50 63V89M20 61Q22 51 31 51M43 29Q45 20 51 20M61 61Q64 52 72 52',
      )}
    </>,
  ),
  e(
    'stream',
    'Stream',
    'Sky & Landscape',
    'Streams occur as charges; their placement and extent should be specified.',
    M + 'stream/',
    <>
      {path('M9 28Q23 15 37 28T65 28T93 28V73Q79 86 65 73T37 73T9 73Z')}
      {line('M10 39Q23 27 37 39T65 39T92 39M10 51Q23 39 37 51T65 51T92 51M10 63Q23 51 37 63T65 63T92 63')}
    </>,
  ),
];
