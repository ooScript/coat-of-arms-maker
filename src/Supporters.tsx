/**
 * Draws the figures that flank the shield. Each figure faces right in a 165 × 310 box.
 * The figure ID and two tinctures produce a transparent SVG group for Ornaments.tsx.
 * The raised paws and hands share contact points so a new figure meets the same
 * shield edge. The renderer reflects the group for the opposite side.
 * See src/README.md for mounting details. The repository's noncommercial license applies.
 */
import type { ReactNode } from 'react';
import type { SupporterKind } from './achievement';

type SupporterProps = {
  kind: SupporterKind;
  primary: string;
  secondary: string;
};
const ink = '#191c2b';
const ivory = '#fff5d9';

/** Shared pen treatment keeps independently drawn anatomy coherent at export sizes. */
function Lines({ children }: { children: ReactNode }) {
  return (
    <g fill="none" strokeWidth="1.5">
      {children}
    </g>
  );
}

/** Digitigrade rear legs: separate haunches, backward hocks and compact weight-bearing paws. */
function FelineHindquarters() {
  return (
    <>
      <path d="M81 186C103 192 116 218 111 232C109 238 100 247 95 254Q87 264 89 271L99 289Q109 286 114 291Q123 289 126 300L125 305H94Q87 304 86 298Q80 281 70 271Q64 265 70 254L80 234Q63 218 69 200Z" />
      <path d="M65 184C41 180 29 202 38 222Q42 233 58 241Q51 249 36 256Q28 259 30 268L36 300Q37 305 43 305H77Q79 293 69 293Q66 288 56 291L50 272C61 268 76 258 84 246C89 237 82 226 75 215Q84 200 65 184Z" />
      <Lines>
        <path d="M49 203Q42 218 59 226Q67 229 70 239M93 213Q104 221 103 230M39 266Q45 266 52 260M79 265L86 276M58 294Q65 294 65 304M49 296Q55 296 55 304M110 292Q115 295 115 303M100 294Q105 295 105 303" />
      </Lines>
      <path
        d="M52 300Q57 299 58 305H53M63 300Q68 299 69 305H64M75 299Q80 299 81 305H76M103 300Q108 299 109 305H104M114 300Q119 299 120 305H115M124 299Q129 299 130 305H125"
        fill={ivory}
        strokeWidth="1"
      />
    </>
  );
}

export function Supporter({ kind, primary, secondary }: SupporterProps) {
  const p = primary;
  const s = secondary;
  if (kind === 'dragon') return <DragonSupporter p={p} s={s} />;
  if (kind === 'wyvern') return <WyvernSupporter p={p} s={s} />;
  if (kind === 'sea-lion') return <SeaLionSupporter p={p} s={s} />;
  if (kind === 'pegasus') return <PegasusSupporter p={p} s={s} />;
  if (kind === 'bear') return <BearSupporter p={p} s={s} />;
  if (kind === 'wolf') return <WolfSupporter p={p} s={s} />;
  if (kind === 'bull') return <BullSupporter p={p} s={s} />;
  if (kind === 'greyhound') return <GreyhoundSupporter p={p} s={s} />;
  if (kind === 'eagle') return <EagleSupporter p={p} s={s} />;
  if (kind === 'swan') return <SwanSupporter p={p} s={s} />;
  if (kind === 'heron') return <HeronSupporter p={p} s={s} />;
  if (kind === 'raven') return <RavenSupporter p={p} s={s} />;
  if (kind === 'angel')
    return (
      <g fill={p} stroke={ink} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
        {/* A tall outside wing leaves the hands and face free beside the shield. */}
        <path
          d="M77 115C64 98 60 73 42 56C26 41 12 26 8 8C4 33 9 57 22 76C11 67 6 59 4 52C3 82 18 106 36 120C22 115 12 107 9 99C13 129 30 148 48 154C36 152 26 147 20 140C28 164 45 177 61 177C49 180 40 177 34 172C44 191 62 199 76 192L90 151Z"
          fill={s}
        />
        <path d="M8 8C15 37 30 51 46 67L56 86C32 72 11 48 8 8ZM5 51C16 77 33 91 54 103L60 119C30 108 9 85 5 51ZM9 99C25 118 42 126 61 131L66 146C38 142 17 124 9 99ZM20 140C36 155 51 158 69 157L73 172C48 175 30 162 20 140ZM34 172C51 183 64 181 77 176L80 188C62 200 43 188 34 172Z" />
        <path
          d="M77 156C57 148 46 128 43 110C39 93 47 94 55 106C46 88 51 81 59 94C54 77 61 72 67 86C66 73 72 73 77 86L91 119Z"
          fill={s}
        />
        <Lines>
          <path d="M20 39L43 68M19 75L44 98M25 119L48 133M41 158L58 164M55 184L68 185M50 109L66 134M58 101L71 126M67 94L77 117M48 118L58 132M54 137L65 147" />
        </Lines>
        {/* Bare feet ground the robe; the hems overlap their upper edges. */}
        <path d="M65 287L77 289L77 299Q71 305 52 305L45 302Q45 297 55 295Z" />
        <path d="M96 287L108 290L111 296Q127 297 129 303L125 306H96L91 301Z" />
        <Lines>
          <path d="M51 299L54 304M57 298L60 304M63 297L66 303M112 299L111 305M118 300L117 305M124 302L123 305" />
        </Lines>
        <path d="M79 77Q91 70 105 78L111 105L104 153C103 175 111 192 111 216C110 250 118 276 125 290Q117 298 108 294Q100 304 87 296Q74 303 62 295Q49 299 40 291C55 267 49 238 56 215L68 165L65 117Q62 94 79 77Z" />
        <path
          d="M77 80Q69 96 76 110L90 133L104 151L98 164L83 158L68 136Q63 119 66 105Q65 90 77 80Z"
          fill={s}
        />
        <path d="M103 91Q112 88 122 102L132 108L145 97L149 94L155 93Q160 91 162 94L162 100Q160 103 157 101L152 105Q149 107 145 104L133 119Q127 126 120 121L101 111Z" />
        <path d="M99 94Q111 91 122 105L130 111L121 123Q110 120 102 114L96 103Z" />
        <path d="M80 111Q89 109 97 120L110 143L139 151L146 147Q151 145 155 148L160 147Q164 148 162 152L158 154Q162 156 158 159L151 160L144 157L135 163L107 161Q97 160 93 151L78 130Z" />
        <path d="M79 108Q89 107 96 120L109 143L119 146L114 166Q99 165 92 154L77 130Z" />
        <path d="M67 156Q85 165 104 156L105 164Q84 174 65 165Z" fill={s} />
        <path d="M94 164L99 164L99 210L94 221L90 209Z" fill={s} />
        <path
          d="M65 172Q76 181 87 179C77 206 70 227 62 244C56 257 49 272 46 288Q54 293 62 289C69 270 84 256 92 233C102 209 101 191 103 173L101 167Q83 177 65 172Z"
          fill={s}
        />
        <Lines>
          <path d="M73 87Q75 97 84 102M81 82Q87 89 97 85M100 98L111 110M112 115L122 117M82 121L96 145M88 134L94 152M104 151L111 155M125 151L134 155M153 95L156 99M157 94L159 98M149 151L153 155M153 150L157 152M66 187L59 224M77 187L69 208M92 184Q88 211 73 235M99 233Q95 268 88 289M105 257Q108 281 113 288M70 256Q67 279 62 289M78 261L74 292" />
        </Lines>
        {/* Curled hair frames an inward-looking profile with a separate ear and jaw. */}
        <path
          d="M77 53Q69 47 73 38Q68 31 76 26Q76 17 85 19Q91 11 99 18Q109 15 115 24Q124 28 119 37L114 53L119 65Q120 74 112 76Q107 84 99 78Q89 84 83 76Q73 75 76 65Q70 61 77 53Z"
          fill={s}
        />
        <path d="M86 32Q95 24 106 31L111 39L112 45L120 49Q123 52 117 55L116 61Q116 67 109 69L102 68L101 80Q91 85 85 77L89 62L82 52L82 42Z" />
        <path d="M85 42Q78 38 78 45Q77 52 84 53L87 50Z" />
        <path
          d="M81 34Q87 31 88 25Q92 33 99 34Q105 34 108 29L112 36Q117 31 111 23Q99 17 89 22Q79 22 77 32Z"
          fill={s}
        />
        <Lines>
          <path d="M99 41Q105 38 109 42M101 45L107 45M105 45L105 47M110 47L112 51L109 53M109 59Q113 60 116 58M105 64Q109 66 112 64M82 44Q80 47 83 49M91 62Q94 68 101 69M78 31Q81 25 85 26M76 57Q83 55 84 61Q84 67 79 67M81 72Q87 69 88 73M107 72Q114 76 114 69" />
        </Lines>
      </g>
    );
  if (kind === 'knight')
    return (
      <g fill={p} stroke={ink} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
        {/* The cape sits behind every armored joint, with a sword hanging at the hip. */}
        <path
          d="M74 75Q57 84 50 110C43 136 28 151 22 171C15 192 18 205 9 219Q27 215 34 208C25 232 23 253 9 268Q31 280 53 267L78 245L94 191L106 92Z"
          fill={s}
        />
        <Lines>
          <path d="M67 94Q56 125 47 139M54 141Q34 170 29 197M59 166Q45 195 40 224Q37 243 26 258M44 250L56 236M20 267Q35 267 44 257" />
        </Lines>
        <path d="M43 169L49 172L22 282L17 288L16 280Z" fill={s} />
        <path d="M37 160L56 165L54 171L36 166Z" />
        <path d="M43 145L49 147L46 163L40 161Z" fill={s} />
        <circle cx="47" cy="144" r="4" />
        {/* The rear leg is straight; the near leg has a bent knee and a forward foot. */}
        <path d="M62 172L82 178L76 215L65 236L64 276L50 282L46 271L48 230L49 204Z" />
        <path d="M86 176L107 176L113 210L102 236L103 278L89 282L83 272L82 235L90 212L79 195Z" />
        <path d="M50 273L64 274L65 290L76 297Q80 299 79 305H44L41 301L44 287Z" />
        <path d="M89 275L104 274L109 290L124 297Q131 298 132 305H92L86 300L86 290Z" />
        <path d="M48 222L61 216L72 224L68 239L53 242L44 231Z" />
        <path d="M83 222L97 215L109 225L104 239L89 241L78 232Z" />
        <path d="M49 228L57 222L66 227L62 235L53 236Z" fill={s} />
        <path d="M84 228L94 221L103 227L99 235L89 236Z" fill={s} />
        <Lines>
          <path d="M58 245L55 269M94 245L95 269M47 290L64 290M45 295L69 295M44 300L75 300M89 290L108 290M90 295L116 295M91 300L125 300M60 190L57 211M97 191L101 209" />
        </Lines>
        {/* Breastplate, articulated fauld and separate tassets describe the torso. */}
        <path d="M76 75L95 73L111 84L110 115L102 146L62 146L60 113L62 90Z" fill={s} />
        <path d="M72 85Q87 93 104 85L111 99L105 128L96 143H71L62 127L61 101Z" />
        <path d="M86 94L91 98L91 131L85 142L80 131L80 98Z" fill={s} />
        <path d="M64 137Q84 146 102 136L105 149Q85 159 61 149Z" />
        <path d="M62 149Q85 157 104 148L108 158Q85 168 58 159Z" />
        <path d="M60 158L82 164L78 194L57 188L53 179Z" />
        <path d="M87 164L106 158L115 181L110 190L90 194Z" />
        <path d="M62 166L75 170L73 185L60 181ZM92 170L103 165L109 181L96 186Z" fill={s} />
        <Lines>
          <path d="M68 108L72 124L79 132M101 108L97 126M66 144L78 148M91 148L99 144M61 155L78 160M92 160L103 155M63 174L72 177M96 177L105 174" />
        </Lines>
        {/* Upper arm reaches the higher shield contact; segmented gauntlets close both hands. */}
        <path d="M104 85L118 91L127 110L144 98L151 100L151 111L132 129Q125 136 117 127L101 106Z" />
        <path d="M99 82Q109 76 119 87L126 102L111 111L99 101Z" />
        <path d="M102 89Q113 85 121 96L125 103L113 109L105 100Z" fill={s} />
        <path d="M119 114L128 108L137 115L133 127L124 130L117 123Z" />
        <path d="M136 104L145 99L153 110L143 120L136 115Z" />
        <path d="M145 96L150 92L160 92L163 96L161 103L156 105L151 111L145 106Z" />
        <path d="M64 93Q75 88 84 101L91 135L116 148L144 148L150 155L144 163L113 163L81 147L69 119Z" />
        <path d="M60 91Q71 83 82 94L88 111L72 119L62 109Z" />
        <path d="M62 100Q74 94 84 104L88 111L74 119L66 112Z" fill={s} />
        <path d="M76 128L87 126L97 137L92 149L82 151L73 140Z" />
        <path d="M96 142L116 150L135 148L139 160L114 164L96 155Z" />
        <path d="M137 147L146 146L150 151L156 147L162 149L162 154L158 160L151 161L146 157L140 163Z" />
        <Lines>
          <path d="M149 97L158 97M150 101L159 101M153 94V101M146 153L151 155M153 151L158 153M152 155L157 157M142 106L146 112M79 101L83 108M77 130L83 136L79 141M122 116L128 121M107 149L105 157M114 152V160M122 152V159M130 151L132 158" />
        </Lines>
        {/* A raised visor preserves a readable human profile within the helmet. */}
        <path d="M76 65L95 64L105 80L96 91L77 87L69 77Z" fill={s} />
        <path d="M79 70L94 72L102 80L95 86L78 82L73 76Z" />
        <path
          d="M73 51Q69 30 80 22Q96 13 108 26L112 39L112 47L120 52L115 56L115 63Q112 71 104 71L97 69L94 77L80 73L82 61Z"
          fill={ivory}
        />
        <path d="M73 50Q65 31 76 18Q88 6 103 15Q118 23 114 39L108 42L103 32L91 27L82 39L83 56L77 61Z" />
        <path d="M72 30L89 15L108 21L112 31L91 26L77 41Z" fill={s} />
        <path d="M73 24L87 10L105 15L113 25L108 32L88 23L75 34Z" />
        <path d="M78 23L87 16L102 20L106 24L88 20Z" fill={ink} strokeWidth="1" />
        <path d="M83 43Q76 40 77 47Q77 53 83 53L86 49Z" fill={ivory} />
        <circle cx="74" cy="39" r="3.3" fill={s} />
        <Lines>
          <path d="M97 42Q103 39 109 43M99 46L106 46M104 46V48M109 48L112 53L108 55M108 61L114 61M102 66Q108 68 111 65M81 45L81 49M89 60L96 67M79 73L94 80M76 78L91 84" />
        </Lines>
        <circle cx="69" cy="84" r="4" fill={s} />
      </g>
    );
  if (kind === 'lion')
    return (
      <g fill={p} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        {/* Tail sweeps away from the shield; its open loop stays transparent. */}
        <path d="M62 213C36 218 13 205 12 181C10 154 36 143 35 123C34 111 25 109 20 116C16 123 21 130 27 127C24 141 8 138 6 126C2 105 26 94 39 108C60 130 28 155 24 174C19 196 40 207 60 199Z" />
        <path d="M16 109C5 98 12 85 23 79C20 93 35 93 31 105C27 113 21 115 16 109Z" fill={s} />
        <FelineHindquarters />
        <path d="M72 76C55 97 64 125 54 150C44 176 48 199 68 213C82 223 104 216 108 197C111 184 100 173 101 160C103 142 117 121 111 104L102 80Z" />
        <path d="M54 173Q49 191 44 196L67 212L91 213Q95 207 100 204L94 184Z" stroke="none" />
        <Lines>
          <path d="M51 193Q64 184 77 196Q85 204 82 215M97 199Q100 193 94 180" />
        </Lines>
        {/* Bent forelegs end in overlapping curled toes at the shield contact. */}
        <path d="M100 109Q108 109 116 116Q129 113 138 101L143 96Q148 91 152 94Q159 90 162 95L162 102Q160 107 156 104Q152 111 147 108L140 113Q130 132 115 136Q104 137 99 130Z" />
        <path d="M96 145Q104 138 114 145L132 160Q136 163 141 157L146 150Q151 145 155 148Q161 145 163 150L162 157Q159 161 155 158Q151 163 147 160L144 171Q139 180 129 176L108 166Q99 162 96 155Z" />
        <Lines>
          <path d="M150 97Q155 98 152 104M157 96Q161 98 158 103M151 151Q156 151 153 157M158 151L157 157M113 121Q123 124 132 117M107 150Q113 150 120 158" />
        </Lines>
        {/* Rounded locks follow the skull and fall under the throat, rather than a starburst. */}
        <path
          d="M77 32C69 23 58 28 58 38Q47 38 49 50Q40 54 47 65Q38 74 46 83Q39 94 51 100Q47 112 62 112Q62 125 76 117Q84 129 91 115Q105 121 109 107Q123 109 120 96Q132 91 124 78L119 45Q119 29 105 28Q97 19 88 29Q82 23 77 32Z"
          fill={s}
        />
        <path d="M80 41C88 33 100 33 108 40Q114 47 115 53L127 55Q137 51 143 57Q149 63 143 69Q134 74 121 68Q120 76 125 79L136 81Q140 86 133 91Q121 98 108 86Q98 94 87 85L79 72Q72 66 77 56Q69 49 73 42Q76 38 80 41Z" />
        {/* The upper muzzle overlaps a dark mouth; separate teeth and tongue explain the open jaw. */}
        <path d="M119 68Q129 72 140 69L133 81L122 82Q117 77 119 68Z" fill={ink} />
        <path d="M130 72L136 72L131 79Z" fill={ivory} strokeWidth="1" />
        <path
          d="M122 80Q131 79 137 84Q142 87 147 84Q147 92 140 91Q134 91 130 86L123 86Z"
          fill={s}
          strokeWidth="1.5"
        />
        <path d="M135 55Q142 53 146 58L142 64L137 62Z" fill={ink} />
        <path d="M78 44Q85 42 86 50L81 54Q76 51 78 44Z" fill={s} strokeWidth="1.5" />
        <path d="M102 51Q108 48 114 53Q110 59 105 56Z" fill={ivory} strokeWidth="1.3" />
        <ellipse cx="109" cy="53" rx="1.7" ry="2.5" fill={ink} stroke="none" />
        <Lines>
          <path d="M96 46Q105 43 113 49M116 57Q120 54 126 57M121 63Q125 59 131 62Q137 65 133 69M127 64L128 64M129 68L130 68M123 67L124 67M135 85Q139 88 143 87M118 65Q115 72 108 74M106 82Q100 85 96 80M92 59Q86 66 91 74M63 39Q56 44 59 53Q64 45 69 47M53 57Q47 65 55 71Q55 62 61 60M52 77Q46 88 57 92Q54 82 63 76M60 94Q56 107 67 108Q64 99 72 91M74 101Q69 112 78 117M87 89Q91 99 84 108M98 90Q104 98 98 110M108 90Q115 94 113 101M70 56Q63 64 69 72M73 79Q66 86 70 94" />
        </Lines>
        <path d="M91 3L94 15L104 9L103 23L81 26L76 13L86 17Z" />
        <Lines>
          <path d="M70 120Q62 136 66 148M62 179Q62 184 65 187M74 132Q68 159 78 176M89 177Q94 182 93 186" />
        </Lines>
        <path
          d="M160 98Q165 98 162 104L159 105M159 153Q164 152 162 158L158 159"
          fill={ivory}
          strokeWidth="1.2"
        />
        <path d="M75 153Q67 171 78 190Q87 184 86 175Q77 180 75 153Z" fill={ivory} stroke="none" />
      </g>
    );

  if (kind === 'griffin')
    return (
      <g fill={p} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M61 212C32 231 8 211 10 192C11 178 26 173 32 182C37 189 29 198 23 192C20 205 38 214 58 201Z" />
        <path d="M18 181Q8 169 12 157Q27 160 31 174L28 184Z" fill={s} />
        <FelineHindquarters />
        <path d="M85 77Q65 89 62 126L53 164C42 187 52 213 72 217C93 221 104 204 100 190L96 172Q114 143 112 108L106 84Z" />
        <path d="M54 180L48 194L57 208L78 216L92 210L97 195L80 179Z" stroke="none" />
        <Lines>
          <path d="M48 195Q63 184 76 196Q82 200 81 210" />
        </Lines>
        {/* Broad coverts sit over individually tapered, curved flight feathers. */}
        <path
          d="M76 143C55 132 45 107 34 79Q13 43 7 7Q28 18 39 43Q27 17 27 11Q48 23 57 51Q51 28 54 23Q74 40 78 68Q79 49 83 47Q98 68 94 97Q95 124 76 143Z"
          fill={s}
        />
        <path d="M66 119Q44 96 30 61Q13 27 7 7Q20 15 30 40L52 90Q62 111 66 119Z" />
        <path d="M70 123Q53 99 45 72Q31 38 27 11Q41 24 48 50L60 88Q66 109 70 123Z" />
        <path d="M75 126Q65 105 63 83Q54 49 54 23Q69 39 72 65L77 98Z" />
        <path d="M80 128Q81 107 79 88Q77 60 83 47Q92 62 91 86Q91 109 80 128Z" />
        <path
          d="M76 137Q60 125 54 106Q51 96 57 95Q63 96 67 107Q63 91 69 89Q74 89 78 105Q76 91 82 90Q90 96 86 112Q86 129 76 137Z"
          fill={s}
        />
        <Lines>
          <path d="M22 31Q39 77 58 106M40 35Q54 75 65 102M63 47Q69 77 73 99M85 69L84 88M60 106L69 122M71 104L76 123M82 108L80 122M65 124Q72 125 75 132" />
        </Lines>
        <path d="M101 107Q109 108 116 117L137 106L144 96Q149 92 154 95L160 94Q164 95 162 99L156 100Q153 104 150 104L145 111Q130 130 115 132L102 124Z" />
        <path d="M98 138Q107 136 115 143L135 158L144 150Q149 145 155 148L161 147Q165 149 162 153L156 153Q153 158 150 157L143 171Q139 177 131 173L105 158Z" />
        <path
          d="M150 96Q156 95 158 100Q159 104 154 108Q156 102 151 102M143 101Q148 103 147 108Q146 112 141 114Q144 108 140 107M151 149Q157 148 159 153Q159 157 155 161Q156 155 151 155M144 155Q148 158 145 163L140 165Q143 160 140 159"
          fill={ivory}
          strokeWidth="1.4"
        />
        <Lines>
          <path d="M127 114L132 119M132 110L137 115M137 106L141 110M126 154L123 160M132 158L129 164M137 159L134 167" />
        </Lines>
        {/* Eagle skull, eyebrow, cere and recurved bill remain distinct from the feather ruff. */}
        <path
          d="M81 66Q73 62 75 52L84 55Q80 46 85 37L94 44Q97 31 105 23L108 43Q123 42 129 55L128 72Q123 81 117 84Q122 91 117 98L108 94Q111 105 102 113L96 101Q96 109 87 112L84 96Q80 101 73 98Q78 91 77 84Q70 87 68 83Q77 78 81 66Z"
          fill={ivory}
        />
        <path d="M124 55Q139 52 148 61Q156 70 147 83Q147 72 136 72L124 69Z" />
        <path d="M123 70Q134 75 143 73Q140 80 128 78L119 76Z" fill={s} />
        <path d="M107 56Q114 52 123 57Q119 64 112 63Z" fill={s} strokeWidth="1.5" />
        <ellipse cx="116" cy="58.5" rx="2" ry="2.7" fill={ink} stroke="none" />
        <path d="M104 50Q114 48 125 54M131 60L134 61" fill="none" strokeWidth="2" />
        <Lines>
          <path d="M100 40L102 32M86 44L91 52M91 62Q96 71 103 72M82 65L88 74L84 80M95 76L100 84L95 91M107 78L110 86L105 94M84 88L88 97M112 66Q116 68 121 66M129 65Q139 64 145 70" />
        </Lines>
        <Lines>
          <path d="M97 115Q103 122 102 129M62 164Q58 177 61 183M68 150Q62 169 72 181M88 184Q94 197 89 202" />
        </Lines>
      </g>
    );

  const stag = kind === 'stag';
  return (
    <g fill={p} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      {stag ? (
        <>
          {/* Unequal antler trees keep the profile legible at small scales. */}
          <path
            d="M101 59Q80 44 67 28L62 5L58 7L60 22L47 13L43 16L60 30L70 42L50 35L37 22L34 25L43 38L30 35L29 39L50 44L71 49L92 65Z"
            fill={ivory}
          />
          <path
            d="M104 61Q95 37 87 26L88 6L83 6L82 23L71 14L68 17L81 32L89 46L75 40L71 43L92 54L98 66Z"
            fill={ivory}
          />
          <Lines>
            <path d="M65 34L82 50M85 31L93 49" />
          </Lines>
        </>
      ) : (
        <>
          <path d="M63 209C25 214 13 194 21 171C25 158 21 143 11 135Q36 136 38 159L36 181Q34 196 62 192Z" />
          <path d="M13 136Q4 125 6 112Q27 116 28 137Q28 146 24 155Q22 143 13 136Z" fill={s} />
          <path d="M97 55L137 5L115 62Z" fill={ivory} />
          <Lines>
            <path d="M107 42L116 46M114 33L122 36M122 23L127 26" />
          </Lines>
          <path
            d="M86 53C60 61 49 88 49 116L40 143Q57 140 64 124L57 158Q78 148 79 126L72 165Q94 146 94 118L104 74Z"
            fill={s}
          />
          <Lines>
            <path d="M76 68Q58 86 58 112M76 89L66 126M84 112L80 142" />
          </Lines>
        </>
      )}
      {stag && <path d="M59 192Q37 189 35 174Q55 174 66 183Z" fill={ivory} />}
      <path d="M78 186Q102 184 114 211Q122 229 108 244L94 260Q90 264 94 272L104 293L95 298L80 275Q74 270 77 261L87 236Q65 220 62 205Z" />
      <path d="M66 185C43 183 28 202 38 223Q43 233 59 241L36 260Q31 263 34 273L44 297L55 294L48 271Q67 260 81 247Q90 237 77 221L67 211Z" />
      <Lines>
        <path d="M46 207Q43 223 61 228Q67 231 70 239M40 266L53 258M84 264L90 270M105 218Q112 227 103 238" />
      </Lines>
      <path d="M90 64C69 81 72 108 61 137C52 159 44 180 53 199C59 216 82 221 96 206C108 194 99 177 101 165L112 130Q121 113 116 96L111 76Z" />
      <path d="M54 176L46 193L53 209L73 217L92 207L96 195L84 176Z" stroke="none" />
      <Lines>
        <path d="M49 192Q63 183 75 191Q84 197 82 209" />
      </Lines>
      <path d="M105 113Q115 120 127 108L144 90L155 90L162 95L160 103L149 104L134 125Q121 143 107 135L100 126Z" />
      <path d="M98 143Q105 137 115 143L136 158L148 145L158 146L163 151L159 159L150 158L143 173Q138 181 129 176L101 161Z" />
      <path
        d={
          stag
            ? 'M88 64Q74 63 68 49Q84 46 97 55L105 55Q110 44 118 43Q121 53 117 60Q123 68 130 72L140 78Q148 79 145 87Q143 94 135 95L126 92Q119 87 113 82Q111 98 103 106L97 116L93 108L84 113L86 94L79 99Q80 78 88 64Z'
            : 'M88 64Q78 59 77 44Q89 47 96 56L104 55Q110 43 118 43L117 59Q124 67 128 72L141 80Q148 81 145 89Q141 97 132 95L120 89L110 80Q109 98 100 111L94 108L86 113Q86 91 82 87Q83 73 88 64Z'
        }
      />
      <path d={stag ? 'M74 52L89 62L91 57Z' : 'M81 50Q83 58 90 60L91 56Z'} fill={s} strokeWidth="1.5" />
      <path d="M106 68Q112 65 118 70Q114 76 109 73Z" fill={ivory} />
      <circle cx="113" cy="71" r="1.8" fill={ink} stroke="none" />
      <path d="M137 81L144 82L140 87L135 85Z" fill={ink} stroke="none" />
      {!stag && <path d="M124 94Q124 103 117 107L113 96Z" fill={s} />}
      <path d="M151 90L160 93L162 98L159 104L149 104Z" fill={s} />
      <path d="M151 146L160 148L163 152L158 160L149 157Z" fill={s} />
      <path d="M41 291L54 289Q67 295 67 305H42L39 301Z" fill={s} />
      <path d="M92 292L104 289Q117 294 118 305H94L90 300Z" fill={s} />
      <path d="M73 143Q63 166 67 187Q78 199 86 187Q76 183 78 170Z" fill={ivory} stroke="none" />
      <Lines>
        <path d="M117 81Q128 86 138 88M101 62Q108 60 114 65M110 53L113 48M128 77L132 80M99 77Q94 85 96 94M88 128Q82 146 85 157M68 181Q71 185 75 186M95 82Q90 91 90 101M103 120L109 126M108 149L128 165M55 305L54 297M106 305L104 297M155 94L155 104M155 151L153 158M86 183Q95 192 88 201" />
      </Lines>
      {stag && (
        <Lines>
          <path d="M63 150L66 145M60 162L63 157M59 174L62 169M68 133L71 128M84 118L88 122M82 126L86 129" />
        </Lines>
      )}
    </g>
  );
}

/**
 * Keep both foreclaws on the shield edge. The dragon stands on two hind legs,
 * the wyvern coils its tail underneath, and the sea-lion curves its tail outward.
 * The wings of Pegasus follow the outside edge of the mounting box.
 * The editor's noncommercial license covers these drawings.
 */
function DragonSupporter({ p, s }: { p: string; s: string }) {
  return (
    <g fill={p} stroke={ink} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      {/* The outside tail and two separate hindlegs establish a four-legged dragon. */}
      <path d="M64 211C34 232 8 211 9 184C10 165 26 152 23 137L12 141L21 114L37 135L29 136C38 154 19 172 20 188C20 207 39 217 59 199Z" />
      <path d="M76 192Q103 188 111 213Q116 230 99 246L89 261L97 289Q110 286 115 293L124 296L128 304H96Q90 303 87 297L73 271Q69 261 76 250L87 228L70 214Z" />
      <path d="M62 185Q39 184 34 204Q29 222 50 237L57 242Q50 252 36 258Q29 261 31 269L38 300Q39 304 47 304H76Q78 296 70 293L57 292L51 273Q77 262 84 246Q89 235 76 219L79 199Z" />
      <path
        d="M44 300L48 293L54 300L55 305H44ZM59 301L64 294L70 300L71 305H59ZM104 300L109 293L115 300L115 305H104ZM119 300L123 294L130 305H119Z"
        fill={ivory}
        strokeWidth="1.4"
      />
      <Lines>
        <path d="M47 207Q43 220 59 228M95 211Q105 220 97 232M40 266L48 265M78 262L85 267M37 279L49 278M40 286L52 285M86 280L94 277M89 287L96 285" />
      </Lines>
      {/* A rising sternum, plated belly and long neck sit in front of the wing root. */}
      <path d="M80 70Q59 84 65 111Q67 135 55 163C42 191 51 215 73 219Q94 222 103 204Q111 187 99 174Q106 151 113 132Q124 102 105 79Z" />
      <path
        d="M101 79Q120 108 108 137L92 176Q105 193 97 204Q88 215 79 210Q88 189 79 177Q84 158 93 139Q103 115 94 92Z"
        fill={s}
      />
      <Lines>
        <path d="M97 100L111 102M99 111L112 113M97 123L110 126M93 136L106 140M88 149L101 153M83 163L96 166M81 176L94 179M86 188L101 190M84 201L97 203" />
      </Lines>
      {/* Three long wing fingers hold deeply scalloped membranes; no feather texture. */}
      <path
        d="M78 148C58 128 38 112 13 105Q27 85 6 62Q28 66 13 20Q44 32 62 68L72 34Q91 64 91 97Q91 126 78 148Z"
        fill={s}
      />
      <path d="M78 146L46 77L13 20Q39 35 52 68L78 132L72 34Q85 65 85 97L81 139L13 105Q42 114 78 146Z" />
      <Lines>
        <path d="M46 77Q27 79 6 62M46 77Q34 99 13 105M51 83Q67 77 72 34M51 83Q65 106 78 132M20 43Q31 48 38 58M24 98Q36 97 40 87M76 58L80 80" />
      </Lines>
      <path d="M72 35Q65 29 70 23Q71 29 77 30L77 39Z" fill={ivory} strokeWidth="1.5" />
      {/* Forelegs have angular elbows, tendon lines and individually hooked claws. */}
      <path d="M104 110Q113 106 120 119L138 108L146 97Q151 91 157 94L162 94L161 102L154 106L148 108Q133 130 120 136Q111 138 103 128Z" />
      <path d="M99 146Q107 139 117 149L135 164L144 153Q149 145 156 148L161 147L162 155L156 160L149 160L143 173Q138 182 129 177L106 163Z" />
      <path
        d="M154 95Q162 91 162 99L159 105Q158 99 153 100M147 101Q155 100 153 108L148 112Q151 106 146 106M156 149Q163 146 162 154L158 160Q159 154 153 154M148 155Q154 154 152 162L147 166Q150 160 145 160"
        fill={ivory}
        strokeWidth="1.3"
      />
      <Lines>
        <path d="M114 117L120 125L133 118M109 151L117 159M125 157L123 166M134 113L139 118M141 107L146 111M134 164L138 170" />
      </Lines>
      {/* Swept horns, armored cheek and a tooth-lined open jaw articulate the head. */}
      <path d="M79 47Q61 37 61 15Q72 30 88 30L95 43ZM97 35Q83 20 87 6Q96 23 108 27L112 40Z" fill={ivory} />
      <path d="M73 63L58 59L66 73L55 78L68 85L59 94L76 95L73 106L88 100L103 83Z" fill={s} />
      <path d="M78 36Q94 26 109 37Q118 46 116 53L130 53L139 48L148 55L147 64Q143 71 128 68L119 66Q117 75 125 79L138 77L144 83Q140 94 126 94Q112 94 105 85Q91 88 81 77Q71 65 77 55Q69 45 78 36Z" />
      <path d="M119 65Q130 72 146 65L137 80L125 82Q117 77 119 65Z" fill={ink} />
      <path d="M125 69L132 71L127 79ZM137 70L143 68L138 76Z" fill={ivory} strokeWidth="1" />
      <path d="M127 82Q143 84 149 77L155 78L150 82L156 85Q145 83 140 89L131 88Z" fill={s} strokeWidth="1.3" />
      <path d="M98 49Q105 44 113 50L108 55L101 54Z" fill={ivory} strokeWidth="1.4" />
      <path d="M106 48L106 54" strokeWidth="2.5" />
      <path d="M136 56L142 54L144 58L139 61Z" fill={ink} strokeWidth="1" />
      <Lines>
        <path d="M94 43Q104 38 113 45M86 54L82 62L91 70L99 65M91 73L101 79L108 76M116 57L123 60L128 57M131 62L133 62M119 87Q128 92 136 87M59 164L64 160L68 165M55 175L60 172L64 177M57 188L62 185L67 190M69 199L74 196L78 200" />
      </Lines>
    </g>
  );
}

function WyvernSupporter({ p, s }: { p: string; s: string }) {
  return (
    <g fill={p} stroke={ink} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      {/* Tail carries the body: the only two legs rise to the shield, as in sejant erect. */}
      <path d="M87 73Q72 87 76 110Q80 145 54 181C42 206 53 226 74 239C95 252 110 265 103 279C97 292 73 293 58 283C43 273 42 259 51 254C59 251 64 258 60 264C76 260 74 242 60 239C43 234 27 250 30 268C34 295 69 311 98 301C126 292 132 268 117 247C107 233 87 223 84 208Q81 196 94 177Q118 145 112 115Q108 96 102 81Z" />
      <path d="M40 257Q24 259 19 242L12 221L31 229L33 215Q48 230 40 257Z" fill={s} />
      <path
        d="M99 88Q115 113 105 143Q101 158 88 181C74 203 73 216 94 234Q123 256 116 278Q109 297 87 299Q106 289 107 276C108 262 92 250 76 241Q48 225 55 204Q58 222 76 225Q62 207 73 187L91 150Q104 115 91 94Z"
        fill={s}
      />
      <Lines>
        <path d="M96 107L109 109M98 119L110 122M95 132L107 137M91 145L102 151M84 159L96 165M77 174L88 180M70 189L81 194M67 203L79 207M70 217L85 219M80 230L93 231M93 241L104 241M104 252L114 253M109 265L119 267M108 280L115 284M98 290L102 296M43 266Q46 278 56 284M26 236L36 249" />
      </Lines>
      {/* The swept, partly folded wing has long narrow fingers and trailing skin scallops. */}
      <path
        d="M78 154Q65 116 59 81Q42 43 10 7Q28 52 29 88Q31 118 18 145Q35 134 40 145L39 165Q54 152 59 164L62 179Q78 171 78 154Z"
        fill={s}
      />
      <path d="M78 155Q65 125 49 96Q37 72 10 7Q34 42 49 71L78 145Z" />
      <path d="M78 155L18 145Q36 142 49 144L29 88L35 96L58 143L39 165L61 151L62 179L70 155Z" />
      <Lines>
        <path d="M29 55Q37 81 45 96M37 109L48 132M49 103L63 133M30 145L46 147M47 158L59 150M64 164L67 154" />
      </Lines>
      {/* Both slender taloned legs emerge below the wing; there are no hidden hind feet. */}
      <path d="M103 129Q111 118 119 123L132 130L142 108L147 99Q151 93 157 95L162 94L161 101L155 106L150 108L140 139Q135 149 126 145L110 140Z" />
      <path d="M92 169Q94 156 108 154L129 168L139 162L146 151Q151 146 157 149L162 148L161 155L155 160L149 160L143 174Q136 184 126 181L104 173Z" />
      <path
        d="M154 95Q162 93 162 100L158 106Q159 100 153 100M147 101Q154 102 152 109L147 113Q150 107 145 106M155 149Q163 147 162 154L158 160Q159 155 154 154M147 154Q154 156 151 163L146 166Q149 161 144 160"
        fill={ivory}
        strokeWidth="1.3"
      />
      <Lines>
        <path d="M119 129L129 136M140 119L146 121M137 126L142 129M112 162L108 168M119 167L115 173M126 171L123 177M141 160L146 164" />
      </Lines>
      {/* A slender recurved neck carries a long hooked reptile muzzle and swept crest. */}
      <path d="M91 49L73 29L79 48L64 42L75 61L60 60L74 77L66 83L81 91L75 105L91 101L102 73Z" fill={s} />
      <path
        d="M91 45Q75 34 74 15Q86 31 102 35L105 45ZM107 40Q95 25 99 10Q105 25 118 33L120 44Z"
        fill={ivory}
      />
      <path d="M95 37Q110 31 120 44L126 53Q142 53 150 61Q155 69 148 78L145 67L126 65Q122 68 122 72Q124 77 137 76L143 73Q144 83 132 86Q118 88 111 77Q102 81 101 91Q102 100 107 111Q97 120 88 110Q93 95 88 82Q78 68 84 54Q83 43 95 37Z" />
      <path d="M123 65L145 67L143 74L135 78L125 76Q120 72 123 65Z" fill={ink} />
      <path d="M128 66L133 67L129 73ZM138 67L143 68L139 73Z" fill={ivory} strokeWidth="1" />
      <path d="M129 77Q141 81 148 76L154 72L152 78L157 81L149 81Q140 85 133 82Z" fill={s} strokeWidth="1.2" />
      <path d="M103 51Q110 45 118 52L113 57L106 56Z" fill={ivory} strokeWidth="1.2" />
      <path d="M112 50V55" strokeWidth="2.5" />
      <path d="M139 59L144 60L143 63L138 62Z" fill={ink} strokeWidth="1" />
      <Lines>
        <path d="M100 46Q109 41 117 47M91 55L88 64L96 72L103 66M97 76Q93 85 96 92M95 100L102 100M94 107L105 107M120 57L129 60M127 81L135 82M73 62L82 69M77 79L84 83M80 95L87 97M51 188L57 185L61 190M49 199L54 196L58 201M48 211L53 207L57 212M52 222L57 218L62 223" />
      </Lines>
    </g>
  );
}

function SeaLionSupporter({ p, s }: { p: string; s: string }) {
  return (
    <g fill={p} stroke={ink} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      {/* An S-curving scaled tail replaces both hindquarters and terminates in a split fin. */}
      <path d="M54 161Q39 180 45 204Q51 227 78 242C98 253 111 268 104 280Q97 292 79 287Q64 283 55 271L45 278Q58 300 83 303C109 307 130 291 128 271C127 247 98 234 96 214Q96 198 105 181L95 160Z" />
      <path
        d="M48 179L34 171L37 188L25 190L38 202L29 212L47 218L44 231L61 231L65 244L76 237L60 213Z"
        fill={s}
      />
      <path d="M53 271Q38 263 22 268L9 258Q10 277 25 287L10 302Q33 307 48 293Q55 285 57 276Z" fill={s} />
      <Lines>
        <path d="M16 268Q30 276 48 278M19 301Q31 285 48 281M25 287L44 281M34 295L48 284M36 273L48 277M41 185L47 190M34 193L45 199M37 213L49 212M51 225L60 222M58 237L65 230" />
      </Lines>
      <path
        d="M91 179Q84 207 91 225C98 244 125 253 120 275Q115 293 94 297Q111 287 111 274C111 258 89 247 77 238Q60 226 58 213Q77 228 81 218Q72 194 79 177Z"
        fill={s}
      />
      <Lines>
        <path d="M49 192Q54 199 60 192Q65 199 71 192M48 202Q54 209 61 202Q67 209 74 202M53 214Q59 221 66 214Q72 221 78 214M61 226Q67 233 74 226M72 237Q78 244 84 237M85 247Q91 254 98 247M99 258Q105 265 111 258M107 270Q113 277 120 270M105 282Q111 289 117 282M83 289Q86 296 93 292M64 281L61 286" />
      </Lines>
      <path d="M74 78Q55 92 62 117Q66 135 52 157Q43 177 53 191Q61 201 70 196L77 204L83 195L93 198L98 186Q112 170 104 153Q112 132 114 109L105 83Z" />
      <path d="M93 111Q102 105 114 115L128 121L142 101Q147 94 153 95L159 94L162 99Q162 105 157 105L152 110L146 108Q137 129 126 137Q118 141 108 135L96 128Z" />
      <path d="M88 148Q99 138 111 149L132 164L143 154Q148 147 153 149Q162 145 162 152L161 157Q158 161 154 159Q151 163 146 161L142 173Q138 181 129 177L103 165Z" />
      <path
        d="M157 97Q163 97 161 103L157 106M149 101Q155 101 153 107L149 110M157 151Q163 151 160 158L156 160M149 154Q155 154 153 160L148 162"
        fill={ivory}
        strokeWidth="1.2"
      />
      <Lines>
        <path d="M112 119Q119 128 128 125M107 153L119 162M71 124Q66 138 69 150M61 167Q56 182 64 188M83 178Q90 172 93 160" />
      </Lines>
      {/* Rounded, drooping mane locks mark the lion half independently of the fish scales. */}
      <path
        d="M75 35Q64 28 57 39Q46 39 48 52Q38 57 45 67Q37 79 46 88Q40 101 52 107Q49 122 63 122Q65 136 76 126Q87 139 95 124Q109 128 113 114Q126 113 122 100Q134 90 123 78L122 54Q122 36 108 33Q98 22 86 31Q80 27 75 35Z"
        fill={s}
      />
      <path d="M81 43Q94 35 106 43Q113 47 114 56L128 56Q137 52 144 58Q150 64 143 70L121 69Q119 77 125 82L137 82Q143 88 134 94Q122 101 109 88Q96 94 85 83Q78 78 79 68Q70 62 76 54Q69 43 77 40Z" />
      <path d="M121 69Q133 75 144 69L135 83L124 84Z" fill={ink} />
      <path d="M130 73L136 74L131 81Z" fill={ivory} strokeWidth="1" />
      <path d="M126 83Q135 82 141 88Q146 92 151 88Q149 98 142 95L132 88L126 88Z" fill={s} strokeWidth="1.3" />
      <path d="M135 58Q141 55 145 60L142 65L137 63Z" fill={ink} />
      <path d="M78 46Q86 43 87 52L81 57Q77 53 78 46Z" fill={s} strokeWidth="1.5" />
      <path d="M101 53Q108 49 114 55Q109 60 103 57Z" fill={ivory} strokeWidth="1.2" />
      <ellipse cx="109" cy="55" rx="1.7" ry="2.5" fill={ink} stroke="none" />
      <Lines>
        <path d="M97 48Q105 44 113 50M118 59Q123 57 128 60M122 65Q129 61 134 65M127 66L127 66M131 69L131 69M118 69Q115 77 108 77M103 84L97 82M91 62Q85 68 91 76M63 43Q55 47 58 56L65 51M52 61Q46 69 54 75Q55 67 61 65M51 83Q45 96 57 99Q53 87 63 82M59 104Q56 116 67 119Q65 108 72 101M74 111Q70 123 78 127M87 94Q94 108 85 119M99 97Q108 105 101 119M111 97Q119 103 113 109M68 62Q61 72 69 78M72 85Q64 96 71 101" />
      </Lines>
    </g>
  );
}

function PegasusSupporter({ p, s }: { p: string; s: string }) {
  return (
    <g fill={p} stroke={ink} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      {/* Long flowing tail and articulated hocks keep the silhouette equine. */}
      <path
        d="M56 183Q37 183 30 204C24 223 36 241 24 257L9 270Q30 273 42 258Q54 244 44 222Q38 205 57 200Z"
        fill={s}
      />
      <Lines>
        <path d="M49 193Q29 204 37 225Q48 251 19 267M41 201Q34 211 41 231M33 243Q32 256 24 260" />
      </Lines>
      <path d="M77 186Q101 186 108 209Q112 224 97 243L88 257L99 286L109 293L108 304H88L87 295L76 272Q70 262 75 250L83 228L65 212Z" />
      <path d="M57 182Q34 188 37 211Q38 228 58 241L53 250L36 262Q30 266 34 276L40 293L40 304H62L64 295L53 273Q72 264 82 248Q90 236 77 216L79 195Z" />
      <path d="M39 290L54 288L64 297L62 305H39ZM88 290L101 287L111 298L109 305H87Z" fill={s} />
      <Lines>
        <path d="M48 204Q44 218 60 227M95 210Q102 220 92 233M40 267L49 267M77 260L84 264M42 297L60 297M90 298H107" />
      </Lines>
      <path d="M82 67Q59 81 63 114L60 141L49 170Q41 191 54 207Q65 222 86 215Q105 210 105 190L101 174Q119 150 115 122L109 89L105 74Z" />
      <path d="M99 108Q111 106 120 118L129 117L144 99L151 99L156 109L140 129Q134 137 125 134L106 127Z" />
      <path d="M143 98L153 92L161 96L162 104L155 111L148 108Z" fill={s} />
      <path d="M97 146Q104 137 116 145L134 163L143 157L148 150L155 152L157 162L147 173Q139 182 130 177L106 164Z" />
      <path d="M146 151L154 146L162 149L162 157L156 165L149 162Z" fill={s} />
      <Lines>
        <path d="M148 98L155 105M151 151L158 158M109 115L117 124M111 150L123 164M98 179Q103 192 94 201M53 185Q66 179 79 195" />
      </Lines>
      {/* Layered flight feathers grow from rounded coverts at the shoulder. */}
      <path
        d="M78 154C53 135 39 111 28 79Q13 47 5 13Q27 26 40 56Q27 24 31 6Q54 22 64 56Q58 28 63 18Q83 39 83 72Q85 49 90 43Q105 74 94 111Q93 138 78 154Z"
        fill={s}
      />
      <path d="M70 133Q45 103 31 69Q13 35 5 13Q20 23 31 48L53 96Q64 117 70 133Z" />
      <path d="M74 137Q58 111 48 78Q32 38 31 6Q48 22 54 49L65 94Q69 118 74 137Z" />
      <path d="M79 139Q70 111 70 83Q61 42 63 18Q77 34 78 63L82 103Z" />
      <path d="M84 138Q88 114 85 90Q82 58 90 43Q101 69 94 94Q94 119 84 138Z" />
      <path
        d="M78 149Q56 131 53 113Q51 103 57 104Q62 104 67 118Q61 97 68 95Q75 96 77 115Q77 97 83 99Q91 103 86 123Q87 138 78 149Z"
        fill={s}
      />
      <Lines>
        <path d="M19 36Q39 84 61 116M42 34Q52 78 68 114M69 48L76 107M91 66L89 102M59 117L72 138M70 114L77 137M83 117L81 137M64 131L72 133" />
      </Lines>
      {/* Swept mane follows a long convex horse neck, clear of the small alert ears. */}
      <path
        d="M80 35Q61 42 58 57L62 60Q51 74 58 89L62 86Q57 106 67 119L70 112Q70 125 82 130L90 110L91 69L103 42Z"
        fill={s}
      />
      <path d="M79 36L76 15Q88 17 92 32L100 37L105 19Q116 26 111 44Q119 52 120 63L132 75L143 79Q151 83 149 92Q149 101 139 101L126 96L108 80Q104 93 109 108Q96 119 83 109Q83 94 88 79L84 61Q75 51 79 36Z" />
      <path
        d="M80 21L84 34L88 35Q86 25 80 21ZM108 26L104 39L108 42Q112 33 108 26Z"
        fill={s}
        strokeWidth="1.2"
      />
      <path d="M81 38Q86 27 99 32Q111 35 114 46Q104 44 100 40Q103 52 95 58Q94 47 88 46L84 54Z" fill={s} />
      <path d="M103 59Q109 54 115 60Q112 66 107 64Z" fill={ivory} strokeWidth="1.4" />
      <ellipse cx="111" cy="60" rx="1.6" ry="2.7" fill={ink} stroke="none" />
      <path d="M139 83Q145 81 145 87Q143 92 139 90Q136 87 139 83Z" fill={ink} strokeWidth="1" />
      <Lines>
        <path d="M102 54Q109 50 115 55M118 69L126 80M124 86Q133 95 145 95M106 72Q100 73 98 82M91 86Q89 99 95 106M68 52Q62 61 69 65M65 68Q59 79 66 85M66 89Q64 104 72 108M74 113L79 120M70 48L76 43" />
      </Lines>
    </g>
  );
}
/**
 * The bear, wolf, bull and greyhound share the same baseline. Paw shapes,
 * hooves and shoulder heights distinguish them at thumbnail size.
 * The editor's noncommercial license covers these drawings.
 */
function BearSupporter({ p, s }: { p: string; s: string }) {
  return (
    <g fill={p} stroke={ink} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      {/* A tiny tail and broad, flat-soled hind feet distinguish the bear from felines. */}
      <path d="M45 193Q26 185 25 197Q27 207 43 208Z" />
      <path d="M82 188Q110 188 116 214Q122 237 104 254L98 266L104 287Q117 285 125 293Q134 293 135 304H94Q86 303 85 293L74 263Q72 254 82 243L88 230Q68 222 65 205Z" />
      <path d="M56 187Q31 188 28 212Q27 231 49 242L37 263Q32 273 37 284L38 295Q48 290 57 294Q66 289 73 297L76 305H35Q28 304 28 296L21 269Q20 260 27 250L34 237Q18 217 29 198Z" />
      <path d="M67 68C41 77 37 103 41 125L29 158Q20 190 42 211Q61 227 88 218Q109 211 111 191Q111 177 103 164Q115 140 119 114Q120 86 101 74Z" />
      <path
        d="M80 102Q100 103 105 123Q99 146 96 163Q108 181 102 195Q88 203 82 190Q75 167 81 151Q87 129 80 102Z"
        fill={s}
        stroke="none"
      />
      {/* Thick wrists carry the shield, with separately articulated curling claws. */}
      <path d="M105 98Q117 96 126 112L143 96Q148 89 154 92Q160 89 162 96L161 104Q160 108 154 106Q150 112 144 109L131 128Q121 142 106 134L98 120Z" />
      <path d="M78 123Q93 115 104 132L116 151L138 154L145 148Q151 141 156 146Q162 143 162 151L161 159Q158 163 153 159Q148 165 142 161L137 173Q131 179 119 176L96 165Q85 159 81 146Z" />
      <path
        d="M154 95Q159 92 162 97L159 104L155 104ZM147 99Q153 98 155 103L152 110L148 108ZM155 148Q160 147 162 151L159 159L155 157ZM148 152Q153 151 155 156L151 162L148 160Z"
        fill={ivory}
        strokeWidth="1.2"
      />
      <Lines>
        <path d="M110 110Q113 121 121 122M96 134Q99 150 112 158M119 161L135 163M145 96L149 100M143 153L148 156M48 102Q44 117 50 127M39 142L35 157M36 171Q32 189 45 198M47 194Q57 186 70 194Q82 202 78 216M91 202L95 211M43 214Q41 225 54 230M97 216Q106 230 95 242M29 268L39 267M87 266L95 270M39 298L40 304M49 298L51 304M60 298L63 304M101 295L103 304M112 295L115 304M122 298L125 304" />
      </Lines>
      {/* The lifted head leaves a clear gap above the upper wrist and claws. */}
      <g transform="translate(0 -10)">
        {/* Rounded ears, small eyes and a projecting blunt muzzle identify the bear. */}
        <path d="M60 49Q47 43 50 32Q55 21 66 29L72 34Q84 25 100 31Q111 21 119 29Q127 40 117 48Q124 56 126 64L141 65Q151 68 149 77Q148 85 139 85L125 81Q129 88 139 91Q139 101 125 101Q113 102 106 91Q91 104 71 94L64 101L61 91L51 91L55 80Q48 69 56 58Z" />
        <path
          d="M57 33Q65 30 66 40L61 44Q54 41 57 33ZM111 34Q118 29 119 37L115 43Z"
          fill={s}
          strokeWidth="1.5"
        />
        <path d="M114 66Q124 59 133 67L142 68Q148 72 145 79Q140 83 128 78L117 78Z" fill={s} />
        <path d="M122 80L140 85L133 93L123 89Z" fill={ink} />
        <path d="M127 82L133 84L128 89Z" fill={ivory} strokeWidth="1" />
        <path d="M128 92Q135 90 139 94L145 93Q144 99 137 98L130 96Z" fill={s} strokeWidth="1.3" />
        <path d="M139 66Q147 65 150 70L145 76L139 73Z" fill={ink} />
        <path d="M101 56Q108 52 114 57L111 62L104 61Z" fill={ivory} strokeWidth="1.4" />
        <circle cx="109" cy="58" r="2" fill={ink} stroke="none" />
        <Lines>
          <path d="M96 50Q105 47 113 53M118 64L121 59M127 73L130 74M116 77Q110 83 103 79M106 91L99 86M76 44Q69 48 69 57M62 60L59 67L64 66M70 77L66 84L73 83M83 88L80 94" />
        </Lines>
      </g>
      <Lines>
        <path d="M51 113L54 107M49 145L53 139M42 165L47 159M60 168L64 161M64 180L68 176M88 110L92 115" />
      </Lines>
    </g>
  );
}

function WolfSupporter({ p, s }: { p: string; s: string }) {
  return (
    <g fill={p} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      {/* Low bushy tail, pointed ears and a broken neck ruff give a canine silhouette. */}
      <path
        d="M44 181C25 183 13 198 12 217Q12 237 6 250Q19 245 25 233L23 242Q36 230 35 214Q31 200 48 196Z"
        fill={s}
      />
      <Lines>
        <path d="M35 190Q20 202 21 217Q22 229 15 240M26 208Q29 217 26 227" />
      </Lines>
      <path d="M76 183Q101 184 111 210Q119 227 105 243L87 262L93 288Q104 286 111 294Q120 291 124 304H87L81 297L74 267Q70 259 76 250L84 231Q65 219 64 203Z" />
      <path d="M56 186Q78 204 63 223L48 238L31 255Q25 261 29 273L38 294Q50 290 56 296Q67 293 72 305H37L31 299L19 268Q15 258 23 249L33 234Q19 212 31 195Z" />
      <path d="M76 72Q55 81 54 110L48 133L43 131L44 145L37 144L39 159Q31 187 48 207Q65 223 86 214Q102 208 101 192L93 168Q107 145 109 121L113 95Z" />
      <path
        d="M92 99Q103 120 94 142Q84 164 91 179L94 190L85 197Q69 184 77 163L84 143Q91 119 83 110Z"
        fill={s}
        stroke="none"
      />
      <path d="M102 107Q112 109 118 119L139 104L145 96Q149 91 155 94Q160 92 162 97L161 104Q157 108 152 105L145 113L129 131Q118 140 108 134L99 124Z" />
      <path d="M83 131Q94 123 104 136L119 157L139 158L146 149Q150 144 156 148Q161 146 162 151L160 157L153 159L146 164Q142 177 131 175L109 167Q96 163 92 153Z" />
      <path
        d="M156 96L162 97L159 104L155 103ZM149 100L155 102L151 108L148 106ZM156 149L162 151L158 158L154 156ZM149 153L155 155L150 162L147 159Z"
        fill={ivory}
        strokeWidth="1.1"
      />
      <Lines>
        <path d="M111 118L117 127L130 119M94 140L107 158M122 163L136 166M53 151L58 145M50 166L54 159M46 187Q60 178 72 191Q80 199 77 210M38 207Q35 222 52 226M98 215Q106 228 94 237M26 263L34 261M79 264L85 268M41 297L43 304M52 299L54 304M91 296L94 304M103 297L106 304M114 299L117 304" />
      </Lines>
      <path d="M75 54L64 33L66 12Q81 21 87 38L95 40L103 19Q113 31 111 47Q120 52 126 62L144 64Q150 67 149 74Q146 80 136 78L122 74L127 84L140 85Q142 90 135 95Q126 100 114 89L107 97L105 106L96 100L94 112L85 101L79 110L74 96L63 101L65 88L56 87L65 75L58 69Z" />
      <path d="M70 23L75 42L82 45Q80 32 70 23ZM104 29L101 44L107 47Z" fill={s} strokeWidth="1.5" />
      <path d="M91 66Q96 77 107 81L101 91L103 98L93 93L91 103L83 94L80 99L77 85Z" fill={s} stroke="none" />
      <path d="M121 75L139 79L134 85L126 87Z" fill={ink} />
      <path d="M126 77L132 79L128 84Z" fill={ivory} strokeWidth="1" />
      <path d="M130 89Q143 89 146 96L155 94Q154 102 145 101L134 95Z" fill={s} strokeWidth="1.3" />
      <path d="M141 64L149 66L149 71L143 73L139 69Z" fill={ink} />
      <path d="M105 55L116 58L112 63L106 62Z" fill={ivory} strokeWidth="1.4" />
      <circle cx="111" cy="59" r="1.9" fill={ink} stroke="none" />
      <Lines>
        <path d="M101 50L113 52L118 56M117 63L125 67M130 69L132 70M118 72Q110 77 105 72M81 54L77 60L82 59M71 69L68 77L74 74M88 79L92 84M66 104L64 116M59 123L62 119M59 138L63 132" />
      </Lines>
    </g>
  );
}

function BullSupporter({ p, s }: { p: string; s: string }) {
  return (
    <g fill={p} stroke={ink} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      {/* A corded tail terminates in a leaf-shaped tuft behind the heavy haunch. */}
      <path d="M50 200C20 201 18 178 26 157Q34 136 22 125L26 120Q43 132 34 158C25 185 34 191 55 190Z" />
      <path d="M24 125Q9 120 8 100Q23 104 30 117L28 128Z" fill={s} />
      <Lines>
        <path d="M13 107L24 120M20 110L26 119" />
      </Lines>
      <path d="M79 182Q104 183 116 207Q126 229 110 246L97 262L103 290L94 296L83 271Q78 261 84 251L89 233Q67 220 64 199Z" />
      <path d="M55 182Q31 184 29 207Q27 228 48 239L35 260Q31 267 35 278L43 294L54 291L49 269Q65 256 77 242Q84 230 73 216L65 207Z" />
      <path d="M70 67Q44 80 45 112L37 146Q23 181 43 207Q61 228 87 216Q105 208 105 191L100 169Q116 144 120 115Q126 89 107 77Z" />
      <path d="M108 87Q120 107 109 130L98 157L98 176L88 184Q80 170 87 148L96 126Z" fill={s} stroke="none" />
      <path d="M104 108Q116 113 123 120L143 96L153 93L161 98L159 106L150 107L135 132Q125 146 113 140L101 130Z" />
      <path d="M76 120Q90 111 102 127L116 150L138 155L147 147L157 148L161 154L158 162L149 161L143 174Q138 183 126 178L102 165Q91 160 86 146Z" />
      <path d="M151 93L159 96L162 100L159 107L148 107Z M150 147L158 150L162 155L158 162L147 160Z" fill={s} />
      <path d="M40 290L53 289Q66 294 68 305H40L37 301Z M92 290L104 289Q119 295 120 305H93L88 300Z" fill={s} />
      <Lines>
        <path d="M156 98L154 106M155 153L152 160M54 296L55 305M105 296L106 305M112 119L120 132M93 132Q97 147 107 155M120 160L133 167M45 105Q40 121 47 135M42 148Q36 161 39 176M39 192Q53 180 67 190Q81 199 79 211M40 208Q39 222 54 228M102 215Q111 228 100 240M40 265L47 261M87 264L94 269" />
      </Lines>
      {/* Horns rise outwards from a broad forehead; ears lie below their roots. */}
      <path d="M80 47Q56 39 59 12Q67 30 87 31L97 43Z" fill={ivory} />
      <path d="M104 40Q115 22 108 7Q128 18 122 38L115 49Z" fill={ivory} />
      <path d="M76 45Q61 36 49 44Q53 58 72 59L78 65L87 54Z" />
      <path d="M115 47Q130 36 138 44Q137 55 121 60Z" />
      <path d="M58 46L71 49L75 55Q65 55 58 46ZM123 48L132 45L128 52Z" fill={s} strokeWidth="1.4" />
      <path d="M82 34Q98 27 111 38L121 52L124 68L140 73Q150 77 149 88Q148 98 138 99L119 94Q115 106 105 114L95 112L90 120L85 107L76 110L79 94Q67 86 69 68L73 53Z" />
      <path
        d="M82 37L87 44L94 39L100 46L106 41L110 51L116 52L111 59L101 56L94 60L87 53L78 56L81 47L76 43Z"
        fill={s}
      />
      <path d="M121 72Q134 70 144 77Q152 83 147 91Q143 99 131 95L117 91Q114 83 121 72Z" fill={s} />
      <path
        d="M128 80Q132 77 135 81L133 85L129 84Z M140 82Q145 80 146 84L144 88L141 86Z"
        fill={ink}
        stroke="none"
      />
      <path d="M101 64Q109 59 116 65L111 71L104 70Z" fill={ivory} strokeWidth="1.4" />
      <ellipse cx="110" cy="65" rx="2" ry="2.5" fill={ink} stroke="none" />
      <path d="M117 95Q121 100 117 106Q111 112 107 105" fill="none" stroke={s} strokeWidth="4" />
      <Lines>
        <path d="M98 58Q108 55 116 61M122 90Q133 94 143 91M96 77Q89 87 95 95M82 61L78 68L81 75M85 86L88 94M100 99L99 106M61 23Q66 36 77 39M118 22L117 34M54 165Q52 175 58 181M75 149Q67 166 74 176" />
      </Lines>
    </g>
  );
}

function GreyhoundSupporter({ p, s }: { p: string; s: string }) {
  return (
    <g fill={p} stroke={ink} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      {/* Whip tail and tucked waist contrast with the deep chest and long lean legs. */}
      <path d="M50 186C25 194 8 183 8 167Q7 154 17 143C11 161 13 174 24 178Q33 183 51 174Z" />
      <path d="M76 189Q99 190 109 211Q119 231 104 246L89 262L98 291Q110 288 116 296Q125 296 126 305H96L90 298L78 269Q74 259 80 249L87 235Q66 223 63 204Z" />
      <path d="M59 184Q72 204 66 217L51 238L35 256Q30 261 32 270L41 294Q52 291 58 297Q68 297 70 305H38L33 299L22 269Q18 260 26 249L35 236Q20 214 33 197Z" />
      <path d="M86 66Q70 76 67 104Q65 132 55 155Q43 176 45 193Q47 213 66 217Q85 220 95 205Q101 196 95 184Q86 167 93 149Q109 135 111 114Q113 89 104 77Z" />
      <path
        d="M98 104Q106 126 91 142Q80 156 83 173L88 186Q76 181 72 168Q70 150 81 138Q95 126 98 104Z"
        fill={s}
        stroke="none"
      />
      <path d="M103 106Q110 109 115 122L138 107L145 97Q149 94 153 96Q158 93 161 97L160 103Q158 107 153 105L145 114L128 135Q116 146 108 137L100 124Z" />
      <path d="M77 111Q88 109 95 127L105 151L135 156L144 150Q149 145 154 149Q160 146 162 151L160 157Q156 160 151 157L142 166Q139 173 130 171L101 162Q95 161 92 153L78 132Z" />
      <Lines>
        <path d="M111 120L115 131L127 124M86 123L100 153M113 158L130 164M150 98L153 103M156 98L158 103M149 151L153 156M156 150L159 155M71 111Q72 132 64 149M58 172Q53 182 55 189M48 198Q59 185 73 195Q82 201 80 213M40 208Q37 221 53 229M99 215Q107 229 97 238M31 264L39 262M83 266L90 271M43 298L45 304M53 299L55 304M101 296L103 304M112 299L115 304" />
      </Lines>
      {/* A narrow skull, long tapering muzzle and folded rose ear read as a sighthound. */}
      <path d="M87 74Q78 66 80 53Q83 39 96 36Q109 33 116 44L123 56L142 65Q150 67 149 73Q147 78 141 77L122 71L114 68Q111 87 101 98L87 92L84 83Z" />
      <path d="M88 46Q78 36 70 42Q68 49 76 53L81 68Q89 69 92 58L98 52Z" fill={s} />
      <path d="M76 45Q82 44 86 50L82 60M78 49L81 52" fill="none" strokeWidth="1.5" />
      <path d="M120 71L140 78Q138 83 130 81L116 76Z" />
      <path d="M142 65L148 67L150 70L146 74L141 72Z" fill={ink} />
      <path d="M102 51Q108 48 114 53L109 57L104 56Z" fill={ivory} strokeWidth="1.2" />
      <circle cx="109" cy="53" r="1.8" fill={ink} stroke="none" />
      <Lines>
        <path d="M99 46Q107 43 113 48M119 61L130 66M115 66Q109 68 104 65M96 70Q91 77 93 83M120 74L134 78" />
      </Lines>
      <path d="M83 80Q94 88 108 85L104 99Q91 102 79 92Z" fill={s} />
      <path d="M83 84Q94 93 107 89M81 89Q93 98 105 94" fill="none" strokeWidth="1" />
      <path d="M96 91L102 91L101 98L95 97Z" fill={ivory} strokeWidth="1.2" />
      <circle cx="89" cy="91" r="1.6" fill={ivory} stroke="none" />
      <circle cx="99" cy="103" r="4.3" fill={s} strokeWidth="1.7" />
      <path d="M98 100L98 97" fill="none" strokeWidth="1.6" />
    </g>
  );
}

/** Bird supporters use varied postures and feet. All four face the shield on the right. */
type Plumage = { p: string; s: string };

function EagleSupporter({ p, s }: Plumage) {
  return (
    <g fill={p} stroke={ink} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      {/* Raised pinions and splayed tail. One foot grips the shield, one rests on the base. */}
      <path d="M90 142Q46 101 55 20Q63 55 80 61L75 35Q91 63 99 97Z" />
      <path
        fill={ivory}
        d="M70 180Q51 203 11 247L25 254L18 265L35 268L32 280L52 277L53 286Q72 265 100 209Z"
      />
      <Lines>
        <path d="M25 254L73 199M35 268L81 208M52 277L88 216" />
      </Lines>
      <path d="M95 89Q120 80 125 115Q144 169 119 196L122 206L111 203L109 213L97 210L91 215L82 209Q54 208 54 169Q55 126 95 89Z" />
      <path d="M61 180Q50 207 68 226L65 239L78 234L84 245L91 233L101 236L96 219Q99 200 85 189" />
      <path
        fill={s}
        d="M76 237L83 279L61 289L59 298L77 293L73 302L93 295L110 302L112 294L106 287L92 282L88 236L84 244Z"
      />
      <path
        fill={ink}
        d="M62 290Q55 293 56 303L64 296M76 295L70 305L82 298M108 291Q117 293 113 305L107 298"
      />
      <path
        fill={s}
        d="M97 184Q106 178 121 180L139 146L146 135L152 137Q154 149 145 159L133 191Q124 200 106 201"
      />
      <path
        fill={s}
        d="M141 145Q144 127 154 123L161 127L157 133L155 147L161 150L162 157L156 165L150 160L139 159L135 152Z"
      />
      <path
        d="M153 125Q163 120 162 136L155 131M155 154Q165 153 161 167L156 160"
        fill={ink}
        strokeWidth="1.5"
      />
      {/* Raised primary pinions, layered coverts and a pale, sharply cut neck. */}
      <path d="M95 121Q85 93 54 70Q25 46 10 5Q5 34 24 71L5 47Q6 83 31 107L6 89Q9 119 38 140L11 128Q21 157 48 169L26 164Q44 191 72 181Q102 163 95 121Z" />
      <path
        d="M11 8Q25 65 72 103M24 71Q37 91 63 108M31 107L61 126M38 140L61 148M48 169L62 166"
        fill="none"
        stroke={ivory}
        strokeWidth="2"
      />
      <path d="M95 141Q85 98 47 86Q49 100 61 109L38 99Q41 116 58 126L37 119Q41 138 61 143L44 142Q52 159 69 161L56 166Q75 177 89 162Z" />
      <path
        d="M86 135Q68 126 67 112L79 119L76 105L93 117L99 131L95 149L89 142L78 154L78 142L66 141L72 133Z"
        fill={s}
      />
      <path
        fill={ivory}
        d="M71 116Q75 92 91 72L81 74L91 64L82 63Q95 49 113 50Q133 51 142 67L135 85L122 90L127 112L113 103L108 123L98 110L86 128L86 112Z"
      />
      <path fill={s} d="M134 65Q160 63 162 75Q163 82 156 88Q155 79 148 79L129 85L115 78L131 76Z" />
      <path d="M109 62L132 68L119 73L112 70Z" fill={s} />
      <circle cx="120" cy="68" r="3.1" fill={ink} stroke="none" />
      <Lines>
        <path d="M99 56L113 56M98 71L107 68M144 70L140 72M113 78L121 82M103 88L99 100M109 94L108 101M107 154L113 159L119 154M100 176L107 182L114 176M112 182L116 198M123 178L135 182M80 250L89 248M82 258L90 256M83 267L91 265M87 286L97 291" />
      </Lines>
    </g>
  );
}

function SwanSupporter({ p, s }: Plumage) {
  return (
    <g fill={p} stroke={ink} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M96 189Q52 154 28 74Q30 120 48 155L30 131Q36 177 69 204Z" fill={s} />
      <path d="M22 212Q15 264 89 268Q139 270 151 233C169 182 101 146 93 111C87 88 109 71 123 66Q139 62 145 46Q149 30 132 21C110 10 86 28 71 50C40 97 70 131 95 165Q109 185 88 207L49 219L13 184Z" />
      <path
        fill={s}
        stroke="none"
        d="M114 32Q84 46 78 82C67 130 136 168 127 211Q125 225 108 234Q134 203 99 161Q41 99 79 49Q96 29 114 32Z"
      />
      <path d="M92 64C109 42 131 46 137 53Q130 62 121 64" fill="none" strokeWidth="1.6" />
      <path fill={ink} d="M133 33Q148 30 146 46L140 55L125 45L118 38L130 41Z" />
      <path fill="#E69237" d="M143 40L161 58L159 65L136 55L134 48Z" />
      <path d="M137 51L158 61M113 33Q121 30 127 34" fill="none" strokeWidth="1.6" />
      <circle cx="123" cy="39" r="3.6" fill={ink} />
      <circle cx="124" cy="38" r="1.25" fill={ivory} stroke="none" />
      <path fill={s} d="M71 116Q82 124 97 112L102 122Q89 136 75 128Z" />
      <path fill="#F5C654" d="M97 125L106 133L102 145L92 136Z" />
      <path d="M100 210C105 175 38 152 8 69Q3 107 28 149L5 117Q4 150 30 180L9 166Q13 193 34 211L20 206Q39 249 83 240Q99 237 108 220Z" />
      <Lines>
        <path d="M10 84Q22 133 69 173M28 149L57 178M30 180L54 192M34 211L52 214M139 209Q152 229 131 243M65 252Q105 258 120 247" />
      </Lines>
      <path
        d="M96 221Q83 172 34 150Q39 167 59 182L29 169Q34 188 59 199L31 191Q39 211 62 216L42 212Q63 240 96 221Z"
        fill={s}
      />
      <path d="M109 222Q101 193 62 177L78 198L57 192Q65 211 84 214L68 213Q92 236 109 222Z" />
      <path d="M6 258Q23 246 43 257T81 257T119 257T159 257Q145 277 121 271T81 273T40 273T6 258Z" fill={s} />
      <path d="M19 282Q36 274 52 283T86 283T118 283T149 282Q131 299 109 294T70 296T19 282Z" />
      <path d="M40 302Q61 294 82 301T131 299" fill="none" stroke={s} strokeWidth="4" />
    </g>
  );
}

function HeronSupporter({ p, s }: Plumage) {
  return (
    <g fill={p} stroke={ink} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
      <path fill={s} d="M66 184L138 216L135 224L103 266L118 276L95 271L82 278L89 268L126 222L62 204Z" />
      <path
        fill={s}
        d="M73 192L81 237L79 244L88 286L115 294L138 304L92 297L70 305L77 296L53 298L75 289L68 245Q63 237 68 231L59 197Z"
      />
      <path d="M55 168C102 138 121 120 95 103Q37 75 58 46Q67 32 90 29L99 17Q112 10 122 24L112 39C62 48 73 64 114 84Q161 105 125 148L96 196Q79 225 53 200L24 217L28 202L7 208Z" />
      <path
        fill={ivory}
        d="M77 158Q126 122 102 103C73 83 54 81 63 57Q67 46 83 42Q62 62 107 83C166 114 113 142 100 172L108 169L89 193L93 170L77 180Z"
      />
      <path d="M84 44C68 40 42 52 18 66Q33 48 69 34Q39 39 12 56Q37 21 84 22L111 20L113 32Z" fill={ink} />
      <path d="M65 32Q92 8 114 17Q123 21 124 30L111 38L88 40L100 32Z" fill={ivory} />
      <path d="M115 27L162 46L112 40L106 35Z" fill={s} />
      <path d="M113 34L157 45" fill="none" strokeWidth="1.4" />
      <circle cx="105" cy="26" r="5" fill={s} />
      <circle cx="106" cy="26" r="2.4" fill={ink} stroke="none" />
      <path
        d="M97 131Q80 117 64 128C39 139 25 177 6 195L33 191L22 205L47 198L41 211Q82 204 97 131Z"
        fill={ink}
      />
      <path d="M98 126Q81 111 52 139C37 154 25 174 9 186L39 176L27 193L49 182L42 197L63 182L61 192Q93 180 98 126Z" />
      <path d="M89 131Q67 122 43 157L54 153L43 171L64 161L57 175Q75 170 89 131Z" fill={ivory} />
      <path
        d="M67 141L76 136L69 151L84 140M38 175L46 167M57 150L64 146M84 87L72 83M124 112Q129 124 116 137M77 236L70 239M85 292L109 298M93 265L101 264M130 218L135 220"
        strokeWidth="1.6"
        fill="none"
      />
    </g>
  );
}

function RavenSupporter({ p, s }: Plumage) {
  return (
    <g fill={p} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M49 150L4 272L19 267L23 280L39 268L48 276L72 180Z" />
      <path d="M19 267L55 174M39 268L62 187" stroke={s} strokeWidth="2" fill="none" />
      <path fill={s} d="M87 187L106 229L85 268L89 283L77 278L76 267L95 230L69 196Z" />
      <path fill={s} d="M96 194L120 229L111 271L140 286L104 281L102 268L110 233L83 210Z" />
      <path
        d="M19 278L67 274L83 280L125 277L152 270L141 283L158 287L152 294L98 293L65 305L55 298L24 301Z"
        fill="#A46B44"
      />
      <path
        d="M44 282L77 285L104 282M32 293L62 290M80 299L96 288L138 288"
        stroke={ivory}
        fill="none"
        strokeWidth="1.6"
      />
      <path
        fill={s}
        d="M83 266Q110 270 102 292L93 281L87 289L80 276L70 284L66 294Q55 274 83 266ZM111 267Q144 264 145 289L136 278L134 288L124 277L119 293L111 277L98 281Q101 270 111 267Z"
      />
      <path d="M32 173Q39 130 64 92Q73 77 68 54Q64 19 93 14Q119 9 134 37L120 58L115 77L123 90L117 91Q142 132 122 177L109 209L108 221L93 213L88 222L73 206L61 211Z" />
      <path d="M105 37Q131 23 151 39L162 55L143 51L117 63L110 56L102 59L110 48Z" fill={ink} />
      <path d="M116 40Q137 32 154 48Q133 43 119 46" fill={s} stroke="none" />
      <path d="M76 39Q84 17 107 22L96 26L113 28L92 32L79 49Z" fill={s} stroke="none" />
      <path d="M87 42L98 35L108 39L99 46Z" fill={ivory} />
      <circle cx="99" cy="40" r="3.4" fill={ink} stroke="none" />
      <circle cx="100" cy="39" r="1" fill="white" stroke="none" />
      <path
        d="M76 62L85 82L89 72L98 90L100 77L110 86L110 66L104 70L106 58L93 65L94 55L85 62Z"
        fill={s}
        strokeWidth="1.7"
      />
      <path fill="#EAB54D" d="M69 80Q98 103 119 85L123 97Q104 114 65 91Z" />
      <path fill="#F5D982" d="M112 100L124 111L114 124L102 112Z" />
      <path fill={s} d="M112 107L117 112L114 117L109 112Z" stroke="none" />
      <path d="M77 91Q41 98 35 152L11 229L26 222L19 243L40 232L37 245Q86 203 95 150Q101 110 77 91Z" />
      <path d="M76 103Q55 99 43 151L56 139L42 166L65 147L58 170L78 151L76 161Q99 121 76 103Z" fill={s} />
      <path
        d="M46 162L26 222M59 164L39 224M74 165L53 215M105 144L112 153L118 143M99 167L104 177L111 170M85 190L92 203L96 194M56 129L68 113L64 133L78 120L76 140"
        fill="none"
        stroke={ink}
        strokeWidth="2"
      />
    </g>
  );
}
