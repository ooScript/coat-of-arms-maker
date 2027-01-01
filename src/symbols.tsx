/**
 * Renders a charge ID and its selected tincture as a transparent 100 × 100 SVG group.
 * Distinct leaf edges, branching and ray patterns keep silhouettes readable at icon size.
 * The same paths appear on the shield and in exports. Field notes live in field-notes.ts.
 * See src/README.md for the catalog structure.
 */
import type { ReactNode } from 'react';

export const symbols: { id: string; name: string; category: string }[] = [
  ['crown', 'Royal crown', 'Regalia'],
  ['sword', 'Longsword', 'Arms'],
  ['anchor', 'Admiral anchor', 'Maritime'],
  ['star', 'Eight-point star', 'Celestial'],
  ['rose', 'Heraldic rose', 'Botanical'],
  ['cross', 'Cross pattée', 'Sacred'],
  ['book', 'Open manuscript', 'Wisdom'],
  ['moon', 'Crescent moon', 'Celestial'],
  ['key', 'Ward key', 'Regalia'],
  ['mountain', 'Three summits', 'Landscape'],
  ['heart', 'Noble heart', 'Sacred'],
  ['compass', 'Compass rose', 'Maritime'],
  ['tower', 'Watchtower', 'Architecture'],
  ['flame', 'Living flame', 'Sacred'],
  ['lily', 'Fleur-de-lis', 'Botanical'],
  ['vector-sun', 'Sun in splendor', 'Celestial'],
  ['vector-oak', 'Ancient oak', 'Botanical'],
  ['laurel', 'Laurel wreath', 'Botanical'],
  ['wheat', 'Wheat sheaf', 'Botanical'],
  ['acorn', 'Acorn', 'Botanical'],
  ['grape', 'Grape cluster', 'Botanical'],
  ['thistle', 'Scots thistle', 'Botanical'],
  ['tulip', 'Wild tulip', 'Botanical'],
  ['arrow', 'Flight arrow', 'Arms'],
  ['axe', 'Battle axe', 'Arms'],
  ['spear', 'Spear', 'Arms'],
  ['helmet', 'Knight helm', 'Arms'],
  ['gauntlet', 'Gauntlet', 'Arms'],
  ['chalice', 'Ceremonial chalice', 'Sacred'],
  ['harp', 'Royal harp', 'Wisdom'],
  ['lyre', 'Lyre', 'Wisdom'],
  ['bell', 'Abbey bell', 'Sacred'],
  ['scales', 'Scales of justice', 'Wisdom'],
  ['hourglass', 'Hourglass', 'Wisdom'],
  ['vector-ship', 'Sailing ship', 'Maritime'],
  ['wheel', 'Ship wheel', 'Maritime'],
  ['shell', 'Scallop shell', 'Maritime'],
  ['trident', 'Trident', 'Maritime'],
  ['feather', 'Plume', 'Botanical'],
  ['quill', 'Scholar quill', 'Wisdom'],
  ['bolt', 'Thunderbolt', 'Celestial'],
  ['diamond', 'Faceted jewel', 'Regalia'],
  ['orb', 'Sovereign orb', 'Regalia'],
  ['knot', 'Endless knot', 'Sacred'],
  ['horseshoe', 'Lucky horseshoe', 'Regalia'],
  ['torch', 'Beacon torch', 'Sacred'],
  ['scroll', 'Parchment scroll', 'Wisdom'],
  ['vector-castle', 'Three-tower castle', 'Architecture'],
  ['path', 'Ascending road', 'Landscape'],
].map(([id, name, category]) => ({ id, name, category }));

const lineStyle = {
  fill: 'none',
  stroke: '#151923',
  strokeOpacity: 0.88,
  strokeWidth: 1.45,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};
function Lines({ d }: { d: string }) {
  return <path d={d} {...lineStyle} />;
}
function Petals({ count, children }: { count: number; children: ReactNode }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`rotate(${(i * 360) / count} 50 50)`}>
          {children}
        </g>
      ))}
    </>
  );
}

export function SymbolArt({ id, color }: { id: string; color: string }) {
  let art: ReactNode;
  switch (id) {
    case 'crown':
      art = (
        <>
          <path d="M14 33L28 44L31 24L45 42L50 14L55 42L69 24L72 44L86 33L78 72H22Z" />
          <path d="M22 77H78V86H22Z" />
          <Petals count={1}>
            <circle cx="50" cy="12" r="4" />
          </Petals>
          <circle cx="13" cy="30" r="4" />
          <circle cx="87" cy="30" r="4" />
          <Lines d="M23 66H77M28 81H72M32 51L36 61M68 51L64 61M50 46V61" />
          <path d="M50 50L55 57L50 64L45 57Z" fill="#151923" opacity=".3" />
        </>
      );
      break;
    case 'sword':
      art = (
        <>
          <path d="M50 5L58 22L55 65H45L42 22ZM27 63Q50 72 73 63L76 72L56 75V86L60 92H40L44 86V75L24 72Z" />
          <Lines d="M50 14V64M46 79H54M46 83H54M33 69H67" />
        </>
      );
      break;
    case 'anchor':
      art = (
        <>
          <path d="M45 27H55V70Q69 66 77 55L70 54L86 43L91 65L84 61Q74 82 50 92Q26 82 16 61L9 65L14 43L30 54L23 55Q31 66 45 70Z" />
          <path d="M24 31H76V40H24Z" />
          <path d="M50 5A12 12 0 1 1 50 29A12 12 0 1 1 50 5ZM50 11A6 6 0 1 0 50 23A6 6 0 1 0 50 11Z" fillRule="evenodd" />
          <Lines d="M50 44V81M30 35H70M23 61Q33 77 44 81M77 61Q67 77 56 81" />
        </>
      );
      break;
    case 'star':
      art = (
        <>
          <path d="M50 5L59 33L82 18L67 41L95 50L67 59L82 82L59 67L50 95L41 67L18 82L33 59L5 50L33 41L18 18L41 33Z" />
          <path
            d="M50 5V50L82 18L50 50H95L50 50L82 82L50 50V95L50 50L18 82L50 50H5L50 50L18 18L50 50Z"
            {...lineStyle}
          />
        </>
      );
      break;
    case 'rose':
      art = (
        <>
          <Petals count={5}>
            <path d="M50 49C24 43 27 15 43 14Q50 5 57 14C73 15 76 43 50 49Z" />
            <path d="M48 39Q34 31 40 22M53 37Q63 29 58 22" {...lineStyle} />
            <path d="M48 14L50 6L54 13Z" />
          </Petals>
          <Petals count={5}>
            <path
              d="M50 50Q34 43 42 32Q50 28 58 32Q66 43 50 50Z"
              stroke="#151923"
              strokeOpacity=".25"
              strokeWidth="1"
            />
          </Petals>
          <circle cx="50" cy="50" r="9" />
          <circle cx="50" cy="50" r="5" {...lineStyle} />
        </>
      );
      break;
    case 'cross':
      art = (
        <>
          <path d="M34 7H66L59 37L63 41L93 34V66L63 59L59 63L66 93H34L41 63L37 59L7 66V34L37 41L41 37Z" />
          <Lines d="M41 14H59M50 17V83M17 50H83M41 86H59" />
        </>
      );
      break;
    case 'book':
      art = (
        <>
          <path d="M50 28Q29 14 10 23V78Q30 70 50 84Q70 70 90 78V23Q71 14 50 28Z" />
          <Lines d="M50 29V77M16 28Q32 23 44 32M16 38Q32 33 44 42M16 48Q32 43 44 52M16 58Q32 53 44 62M56 32Q70 23 84 28M56 42Q70 33 84 38M56 52Q70 43 84 48M56 62Q70 53 84 58M12 72Q32 66 46 77M54 77Q68 66 88 72" />
          <path d="M63 25V56L68 51L73 55V21Z" opacity=".3" fill="#151923" />
        </>
      );
      break;
    case 'moon':
      art = (
        <>
          <path d="M73 7C39 10 29 59 62 79Q73 86 86 82C49 112 7 78 13 45Q18 16 48 9Q60 5 73 7Z" />
          <Lines d="M38 18Q12 45 28 71Q35 83 47 87M31 31L28 36M25 45V49" />
        </>
      );
      break;
    case 'key':
      art = (
        <>
          <path d="M45 47L77 79L85 71L93 79L85 87L79 81L73 87L38 52Z" />
          <path
            d="M48 43C60 30 48 9 32 9C15 9 7 23 11 37C15 51 35 57 48 43ZM38 23Q46 31 36 39Q23 43 21 31Q21 19 33 20Z"
            fillRule="evenodd"
          />
          <Lines d="M44 48L76 80M25 15Q11 23 17 36" />
        </>
      );
      break;
    case 'mountain':
      art = (
        <>
          <path d="M5 85L30 31L43 54L61 12L95 85Z" />
          <path
            d="M22 49L30 31L40 49L31 45ZM48 42L61 12L76 43L64 33L59 41L55 35Z"
            fill="#fff"
            opacity=".55"
          />
          <Lines d="M61 39L53 78M30 48L20 79M68 50L81 78M10 89H91" />
        </>
      );
      break;
    case 'heart':
      art = (
        <>
          <path d="M50 91C40 76 9 57 8 35C7 10 36 5 50 27C64 5 93 10 92 35C91 57 60 76 50 91Z" />
          <Lines d="M17 34Q16 20 29 19M50 79Q75 55 82 39" />
        </>
      );
      break;
    case 'compass':
      art = (
        <>
          <circle cx="50" cy="50" r="32" fill="none" stroke={color} strokeWidth="3" />
          <Petals count={4}>
            <path d="M50 5L58 42L50 50L42 42Z" />
            <path d="M50 5V50L58 42Z" fill="#151923" opacity=".3" />
            <path d="M73 27L63 47L54 46L53 37Z" />
          </Petals>
          <circle cx="50" cy="50" r="5" />
        </>
      );
      break;
    case 'tower':
      art = (
        <>
          <path d="M22 7H34V20H44V7H56V20H66V7H78V34H72L77 84H84V93H16V84H23L28 34H22Z" />
          <path d="M41 91V70Q50 55 59 70V91M44 37V49H56V37Z" fill="#151923" opacity=".4" />
          <Lines d="M28 29H72M27 54H73M25 64H39M61 64H75M24 79H37M63 79H76M36 30V39M64 30V39M31 55V63M69 55V63" />
        </>
      );
      break;
    case 'flame':
      art = (
        <>
          <path d="M51 5C66 31 35 40 59 54C70 41 69 32 66 25C91 46 94 71 77 85C56 104 19 91 15 67C12 48 28 34 30 21C38 30 38 40 36 48C53 33 38 23 51 5Z" />
          <path d="M49 88C31 77 38 62 48 51C47 63 60 65 61 74Q63 84 49 88Z" fill="#fff" opacity=".38" />
          <Lines d="M25 59Q20 74 31 81M77 54Q83 69 71 80" />
        </>
      );
      break;
    case 'lily':
      art = (
        <>
          <path d="M50 5C69 24 61 37 55 54C65 31 87 25 91 43C95 59 79 67 69 62C80 57 80 49 73 49C65 49 62 60 59 65H69V73H56C56 82 63 85 66 85Q58 94 50 88Q42 94 34 85C37 85 44 82 44 73H31V65H41C38 60 35 49 27 49C20 49 20 57 31 62C21 67 5 59 9 43C13 25 35 31 45 54C39 37 31 24 50 5Z" />
          <Lines d="M50 16V64M35 69H65M47 76L50 83L53 76" />
        </>
      );
      break;
    case 'vector-sun':
      art = (
        <>
          <Petals count={8}>
            <path d="M46 28L50 5L54 28Z" />
            <path d="M55 27C55 18 66 20 65 8C73 20 61 22 63 31Z" />
          </Petals>
          <circle cx="50" cy="50" r="25" />
          <Lines d="M32 40Q38 35 44 39M56 39Q62 35 68 40M34 44Q39 41 44 44Q39 48 34 44ZM56 44Q61 41 66 44Q61 48 56 44ZM49 43L46 54Q49 57 53 54M41 62Q50 58 59 62Q50 68 41 62ZM46 70Q50 72 54 70" />
          <circle cx="39" cy="44" r="1.2" fill="#151923" stroke="none" />
          <circle cx="61" cy="44" r="1.2" fill="#151923" stroke="none" />
        </>
      );
      break;
    case 'vector-oak':
      art = (
        <g transform="translate(5 6) scale(.9)">
          <path d="M44 60L29 45L25 32L30 31L35 43L46 50L46 24H53L54 44L67 33L71 21L76 23L72 38L55 55L56 72L61 83L75 92L57 88L51 94L43 87L27 92L40 81Z" />
          {[[26, 29, -45], [39, 20, -18], [55, 17, 12], [73, 29, 45], [17, 48, -70], [34, 51, -40], [65, 51, 40], [83, 48, 65]].map(([x, y, angle], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`}>
              <path d="M0 15C-4 10 -11 11 -10 6Q-17 2 -10 -3Q-15 -9 -6 -10Q-8 -17 0 -20Q8 -17 6 -10Q15 -9 10 -3Q17 2 10 6C11 11 4 10 0 15Z" />
              <Lines d="M0 -13V14M0 -3L-6 -6M0 5L6 1" />
            </g>
          ))}
          <path d="M24 60Q23 72 30 75Q37 71 36 60ZM64 61Q63 73 70 76Q77 72 76 61Z" />
          <path d="M23 61Q30 54 37 61ZM63 62Q70 55 77 62Z" />
          <Lines d="M49 65L47 81M53 78L55 86" />
        </g>
      );
      break;
    case 'laurel':
      art = (
        <>
          <g fill="none" stroke={color} strokeWidth="3">
            <path d="M48 91C10 78 9 39 34 11M52 91C90 78 91 39 66 11" />
          </g>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${i * 3} ${i * 14})`}>
              <path
                d="M26 18Q8 16 13 35Q25 34 26 18ZM27 24Q45 14 40 36Q29 39 27 24Z"
                transform={`rotate(${-i * 10} 26 24)`}
              />
              <path
                d="M74 18Q92 16 87 35Q75 34 74 18ZM73 24Q55 14 60 36Q71 39 73 24Z"
                transform={`translate(${-i * 6} 0) rotate(${i * 10} 74 24)`}
              />
            </g>
          ))}
        </>
      );
      break;
    case 'wheat':
      art = (
        <>
          <path d="M31 45L46 72L34 91L43 93L50 77L57 93L66 91L54 72L69 45L64 43L51 65V35H47V65L36 43Z" />
          {[-24, 0, 24].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 50 72)`}>
              <path d="M48 54V21H52V54Z" />
              {[0, 1, 2, 3].map((i) => (
                <g key={i} transform={`translate(0 ${i * 9})`}>
                  <path d="M49 26Q35 26 38 14Q48 15 49 26ZM51 26Q65 26 62 14Q52 15 51 26Z" />
                  <Lines d="M39 17L47 24M61 17L53 24" />
                </g>
              ))}
              <path d="M50 18Q42 12 50 5Q58 12 50 18Z" />
            </g>
          ))}
          <path d="M39 65L60 67L59 75L40 73Z" />
          <Lines d="M43 69L56 71M45 80L40 89M55 80L60 89" />
        </>
      );
      break;
    case 'acorn':
      art = (
        <>
          <path d="M49 21Q47 10 60 6L65 12Q53 14 55 23Z" />
          <path d="M24 49Q22 84 50 94Q78 84 76 49Z" />
          <path d="M17 47Q18 22 50 22Q82 22 83 47L76 53H24Z" />
          <Lines d="M25 40L36 29L52 46L66 29L77 40M27 31L43 47L59 29L75 44M35 59Q33 77 47 85M23 48H77" />
        </>
      );
      break;
    case 'grape':
      art = (
        <g transform="translate(4 0) scale(.92)">
          <path d="M48 31Q42 15 62 8L66 13Q52 18 53 29M50 23Q26 2 12 19Q22 40 47 30Z" />
          {[
            [35, 40],
            [55, 40],
            [73, 44],
            [26, 57],
            [47, 58],
            [66, 61],
            [38, 75],
            [57, 78],
            [49, 91],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="10" />
              <path d={`M${x - 5} ${y - 3}q2 -4 6 -3`} {...lineStyle} />
            </g>
          ))}
        </g>
      );
      break;
    case 'thistle':
      art = (
        <>
          <path d="M48 59H53V93H48ZM49 79L35 75L21 77L25 69L13 63L24 61L19 51L32 57L32 51L41 64ZM52 87L66 83L79 84L75 76L88 69L77 67L82 57L68 63L68 57L59 71Z" />
          <path d="M29 38L25 26L32 29L32 17L39 23L42 10L48 20L52 7L57 21L64 11L65 25L74 19L71 31L78 29L72 40Z" />
          <path d="M27 38Q50 32 75 38L70 54Q64 65 51 65Q36 64 31 53Z" />
          <Lines d="M34 40L64 57M44 38L70 49M57 38L34 55M68 40L43 61M40 27L43 34M51 22V32M63 27L60 34M27 63L44 74M74 70L58 81" />
        </>
      );
      break;
    case 'tulip':
      art = (
        <>
          <path d="M47 52H53V93H47ZM47 88Q15 81 13 56Q37 57 47 88ZM53 80Q62 53 87 48Q84 72 53 80ZM25 15L42 28L50 7L58 28L75 15V37Q74 61 50 62Q26 61 25 37Z" />
          <Lines d="M50 52V28M33 32Q33 49 43 53M67 32Q67 49 57 53" />
        </>
      );
      break;
    case 'arrow':
      art = (
        <>
          <path d="M48 30L34 40L50 5L66 40L52 30V72L64 63V83L50 94L36 83V63L48 72Z" />
          <Lines d="M50 16V86M40 74L47 80M60 74L53 80" />
        </>
      );
      break;
    case 'axe':
      art = (
        <>
          <path d="M46 7H54V93H46ZM54 15Q70 25 86 14Q97 35 83 58Q72 44 54 44ZM46 17L28 20L18 45L46 40Z" />
          <Lines d="M50 51V88M81 23Q87 37 81 47M58 24Q67 31 77 29M24 40L32 25" />
        </>
      );
      break;
    case 'spear':
      art = (
        <>
          <path d="M50 5L66 33L54 47V92H46V47L34 33Z" />
          <Lines d="M50 12V87M38 33L50 42L62 33M44 52H56M44 58H56" />
        </>
      );
      break;
    case 'helmet':
      art = (
        <>
          <path d="M28 71L31 58L26 45V32Q27 10 51 8Q76 8 79 31L77 61L67 73L69 83L80 92H22L32 82Z" />
          <path d="M27 34L51 29L79 34L85 47L78 62L52 73L27 60Z" />
          <path d="M30 37L50 34V41L31 43ZM55 34L77 38L79 43L55 41Z" fill="#151923" />
          <Lines d="M51 12V27M52 46V68M30 48L48 45M57 45L79 49M34 52V58M40 50V60M63 50V60M69 52V57M37 74L51 80L64 75M35 85H65M29 89H72" />
          <circle cx="28" cy="45" r="2.5" />
          <circle cx="79" cy="46" r="2.5" />
        </>
      );
      break;
    case 'gauntlet':
      art = (
        <>
          <path d="M31 69L22 55L13 42Q10 36 16 32Q21 29 25 35L33 44L31 23Q30 15 36 15Q42 14 43 22L45 39V14Q45 7 51 7Q57 7 57 15V39L59 19Q60 12 66 14Q71 15 70 23L68 43L73 29Q75 23 81 26Q86 29 83 36L77 58L67 70L73 92H26Z" />
          <path d="M31 68Q49 73 67 68L73 92H26Z" />
          <Lines d="M34 47L43 53L40 61M44 43L46 59M56 43L56 60M67 47L65 61M31 77Q49 81 69 77M30 85Q50 89 71 85M34 25L42 24M34 33L43 32M47 20H55M47 29H55M60 25L68 26M59 34L67 35M73 37L80 40M20 39L26 35M24 46L30 41" />
        </>
      );
      break;
    case 'chalice':
      art = (
        <>
          <path d="M22 10H78L74 36Q72 55 55 60V78L72 87V93H28V87L45 78V60Q28 55 26 36Z" />
          <Lines d="M28 17H72M31 25H69M34 36Q36 48 45 51M33 88H67M50 64V77" />
          <path d="M50 27L58 36L50 46L42 36Z" fill="#151923" opacity=".3" />
        </>
      );
      break;
    case 'harp':
      art = (
        <>
          <g fill="none" stroke="#161924" strokeWidth="1.4">
            <path d="M31 27V63M39 29V72M47 28V79M55 25V83M63 21V85M71 18V84" />
          </g>
          <path d="M19 13Q40 28 64 13Q76 4 85 12L87 20L78 25L74 85Q59 98 38 87Q28 81 25 64L14 23Q10 15 19 13ZM24 24L33 63Q36 78 44 81Q55 87 66 82L74 22Q49 37 24 24Z" fillRule="evenodd" />
          <path d="M14 15Q12 8 19 7Q27 8 28 15L24 23L16 22Z" />
          <Lines d="M20 28L29 63Q33 83 46 87M80 26L73 81M34 23Q47 27 61 20" />
        </>
      );
      break;
    case 'lyre':
      art = (
        <>
          <path d="M19 9Q35 8 34 23Q21 18 25 40Q28 62 45 65V20H55V65Q72 62 75 40Q79 18 66 23Q65 8 81 9Q94 59 64 76V84H75V92H25V84H36V76Q6 59 19 9Z" />
          <path d="M31 27H69V32H31Z" />
          <g stroke={color} strokeWidth="2">
            <path d="M38 31V64M62 31V64" />
          </g>
          <Lines d="M43 86H57M20 27Q17 55 34 68M80 27Q83 55 66 68" />
        </>
      );
      break;
    case 'bell':
      art = (
        <>
          <path d="M43 15Q40 4 50 4Q60 4 57 15Q77 22 76 45Q74 66 89 76V83H11V76Q26 66 24 45Q23 22 43 15ZM39 86H61Q59 97 50 97Q41 97 39 86Z" />
          <Lines d="M19 77H81M34 45Q32 26 45 23M31 65H69" />
        </>
      );
      break;
    case 'scales':
      art = (
        <>
          <path d="M47 17H53V80L69 89V94H31V89L47 80ZM17 26H83V32H17Z" />
          <circle cx="50" cy="13" r="7" />
          <path d="M5 58H37Q34 75 21 75Q8 75 5 58ZM63 58H95Q92 75 79 75Q66 75 63 58Z" />
          <g stroke={color} fill="none" strokeWidth="2">
            <path d="M8 58L21 29L34 58M66 58L79 29L92 58" />
          </g>
          <Lines d="M12 63H30M70 63H88M40 89H60" />
        </>
      );
      break;
    case 'hourglass':
      art = (
        <>
          <path
            d="M22 7H78V15H22ZM22 85H78V93H22ZM28 18H72Q71 39 57 50Q71 61 72 82H28Q29 61 43 50Q29 39 28 18Z"
            fillRule="evenodd"
          />
          <path
            d="M36 23Q37 38 50 45Q63 38 64 23ZM36 77Q37 63 50 56Q63 63 64 77Z"
            fill="#151923"
            opacity=".3"
          />
          <Lines d="M26 11H74M26 89H74M50 44V58" />
        </>
      );
      break;
    case 'vector-ship':
      art = (
        <>
          <path d="M47 10H51V71H47ZM72 24H75V70H72Z" />
          <path d="M51 10L69 12L61 17L51 16ZM75 24L88 26L81 31L75 30Z" />
          <Lines d="M48 20L12 69M49 21L80 69M74 34L89 68M26 26H66M59 39H89" />
          <path d="M27 27Q46 32 65 27Q59 43 66 58Q46 64 26 58Q33 42 27 27ZM62 40Q75 43 87 40Q82 50 86 61Q75 64 62 61Q66 51 62 40Z" />
          <Lines d="M37 33Q41 45 36 56M54 34Q51 45 55 57M72 45V59" />
          <path d="M7 60L22 68H75L82 63H92L85 79Q79 87 65 87H32Q18 82 13 71Z" />
          <path d="M73 62H89V70H73Z" />
          <Lines d="M22 74H81M30 81H75M33 70V73M46 70V73M59 70V73M10 92Q20 86 30 92T50 92T70 92T90 92" />
        </>
      );
      break;
    case 'wheel':
      art = (
        <>
          <circle cx="50" cy="50" r="29" fill="none" stroke={color} strokeWidth="7" />
          <Petals count={8}>
            <path d="M47 7Q50 3 53 7L52 46H48Z" />
            <circle cx="50" cy="10" r="4" />
          </Petals>
          <circle cx="50" cy="50" r="10" />
          <circle cx="50" cy="50" r="5" {...lineStyle} />
        </>
      );
      break;
    case 'shell':
      art = (
        <>
          <path d="M36 83L12 54Q1 35 16 30Q14 13 32 17Q40 2 50 15Q60 2 68 17Q86 13 84 30Q99 35 88 54L64 83L69 92H31Z" />
          <Lines d="M50 80V23M45 80L34 24M40 78L20 35M55 80L66 24M60 78L80 35M37 86H63" />
        </>
      );
      break;
    case 'trident':
      art = (
        <>
          <path d="M47 24L39 31L50 5L61 31L53 24V51Q67 49 71 36H65L79 12L90 39L80 34Q76 59 53 61V94H47V61Q24 59 20 34L10 39L21 12L35 36H29Q33 49 47 51Z" />
          <Lines d="M50 34V87M26 40Q31 53 41 55M74 40Q69 53 59 55" />
        </>
      );
      break;
    case 'feather':
    case 'quill':
      art = (
        <>
          <path d="M17 94L25 65Q11 39 41 18Q62 4 88 7Q91 37 71 58L54 62L63 66Q48 82 31 73L21 95Z" />
          <Lines d="M25 78L77 17M30 66L30 48M38 58L39 34M47 49L51 25M56 40L66 17M37 64L52 66M47 54L65 55M57 44L76 42M66 34L82 30" />
          {id === 'quill' && (
            <>
              <path d="M55 80H81L86 94H50ZM60 73H76V81H60Z" />
              <Lines d="M59 86H77" />
            </>
          )}
        </>
      );
      break;
    case 'bolt':
      art = (
        <>
          <path d="M53 5L22 48H44L31 78L50 70L42 95L81 52H58L78 20H57L70 5Z" />
          <Lines d="M56 13L35 42H54L44 65L62 60" />
        </>
      );
      break;
    case 'diamond':
      art = (
        <>
          <path d="M24 15H76L94 39L50 92L6 39Z" />
          <Lines d="M7 39H93M24 15L33 39L50 92L67 39L76 15M33 39L50 15L67 39M24 15L50 15H76" />
        </>
      );
      break;
    case 'orb':
      art = (
        <>
          <path d="M46 5H54V13H63V21H54V32H46V21H37V13H46Z" />
          <circle cx="50" cy="63" r="31" />
          <Lines d="M22 53Q50 67 78 53M20 63Q50 76 80 63M50 33V93M45 34V91M55 34V91M29 43Q37 36 42 37" />
        </>
      );
      break;
    case 'knot':
      art = (
        <>
          <path d="M50 10L88 50L50 90L12 50ZM50 26L73 50L50 74L27 50Z" fillRule="evenodd" />
          <path d="M16 16H84V84H16ZM28 28V72H72V28Z" fillRule="evenodd" />
          <Lines d="M22 23H77V77H23V23M50 18L81 50L50 82L19 50Z" />
        </>
      );
      break;
    case 'horseshoe':
      art = (
        <>
          <path d="M18 8H37L33 46Q29 75 50 77Q71 75 67 46L63 8H82L88 50Q90 96 50 96Q10 96 12 50Z" />
          <Lines d="M27 15L23 48Q20 85 50 86Q80 85 77 48L73 15" />
          {[
            [25, 25],
            [23, 42],
            [24, 60],
            [31, 76],
            [75, 25],
            [77, 42],
            [76, 60],
            [69, 76],
          ].map(([x, y], i) => (
            <rect key={i} x={x - 2} y={y - 2} width="4" height="5" fill="#151923" opacity=".4" />
          ))}
        </>
      );
      break;
    case 'torch':
      art = (
        <>
          <path d="M38 57H62L57 68L54 94H46L43 68ZM48 52C22 44 33 24 42 18Q39 33 48 33Q60 24 53 6C79 24 74 44 59 52Z" />
          <path d="M49 48Q39 41 47 30Q48 37 56 39Q59 46 49 48Z" fill="#fff" opacity=".4" />
          <Lines d="M42 62H58M47 72L53 72M48 80H52M49 87H51" />
        </>
      );
      break;
    case 'scroll':
      art = (
        <>
          <path d="M24 13H81Q94 13 91 29H76V72H22V29H9Q6 13 24 13ZM22 72H76Q89 71 89 85Q89 94 77 94H20Q7 94 9 80Q10 72 22 72Z" />
          <Lines d="M24 13Q34 18 27 29H15M76 15Q69 18 75 28M28 29V71M37 35H65M37 44H64M37 53H65M37 62H58M22 73Q34 76 29 86Q26 91 20 87M77 74Q68 78 75 87H82" />
        </>
      );
      break;
    case 'vector-castle':
      art = (
        <>
          <path d="M6 30H13V39H21V30H28V59H38V13H45V23H55V13H62V59H72V30H79V39H87V30H94V52H90V90H10V52H6Z" />
          <path
            d="M42 90V70Q50 57 58 70V90M17 55H23V68H17ZM77 55H83V68H77ZM46 34H54V47H46Z"
            fill="#151923"
            opacity=".4"
          />
          <Lines d="M12 48H26M74 48H88M40 28H60M13 77H35M65 77H87M29 60V88M71 60V88M15 85H34M66 85H85" />
        </>
      );
      break;
    case 'path':
      art = (
        <>
          <path d="M48 5H52Q42 30 54 43Q73 63 88 95H12Q44 64 44 49Q35 29 48 5Z" />
          <Lines d="M49 13Q41 32 50 45Q67 67 78 88" />
        </>
      );
      break;
    default:
      art = <path d="M50 8L61 36L91 38L68 58L75 89L50 72L25 89L32 58L9 38L39 36Z" />;
  }
  return (
    <g fill={color} stroke="#161924" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
      {art}
    </g>
  );
}
