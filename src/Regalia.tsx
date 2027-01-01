/**
 * Renders helmets, mantling, crests and bases for the complete achievement.
 * The ornament ID and two tinctures select a transparent group in the part's view box.
 * RegalArt supplies the coronets, cloth wreaths and additional crest figures.
 * The broad ledges on each base support both figures at the default scale.
 * See src/README.md for the catalog and mounting geometry.
 */
import type { ReactNode } from 'react';
import { RegalArt, isRegalArt, type RegalKind } from './RegalArt';

type RegaliaKind =
  | RegalKind
  | 'slashed'
  | 'leaf'
  | 'feather'
  | 'great'
  | 'barred'
  | 'frog-mouth'
  | 'close'
  | 'sallet'
  | 'bascinet'
  | 'ostrich-plume'
  | 'paired-wings'
  | 'paired-horns'
  | 'stag-head'
  | 'mural-crown'
  | 'naval-crown'
  | 'torse'
  | 'demi-lion'
  | 'demi-eagle'
  | 'demi-heron'
  | 'grass'
  | 'wall'
  | 'reef';
const ink = '#191c2b';
const ivory = '#fff2d4';
const steel = '#c9d3db';

/** Reflects the two halves of one ornament, not two separately counted assets. */
function MantlingPair({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <g transform="translate(440 0) scale(-1 1)">{children}</g>
    </>
  );
}

export function Regalia({
  kind,
  primary,
  secondary,
}: {
  kind: RegaliaKind;
  primary: string;
  secondary: string;
}) {
  if (isRegalArt(kind)) return <RegalArt kind={kind} primary={primary} secondary={secondary} />;
  if (kind === 'slashed')
    return (
      <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <MantlingPair>
          <path
            fill={secondary}
            d="M220 7C195 8 170 14 146 31C125 13 87 12 67 28C47 44 58 67 76 65C88 64 94 51 85 45C100 44 108 57 102 70C94 87 67 84 55 72C39 56 24 62 14 77C35 73 37 91 50 99L25 103L41 120L18 131C45 146 70 132 80 113C87 130 81 149 65 160C46 172 22 155 10 170C27 173 29 188 46 191L21 202L45 215L20 234C42 247 71 232 78 214C83 241 64 261 43 261C26 261 16 249 20 239C4 257 17 281 42 278C64 276 78 269 90 253L86 281L109 265L111 294C145 276 146 247 131 222C118 199 114 179 128 160C150 133 171 119 180 96C187 76 181 58 174 48C187 33 202 25 220 24Z"
          />
          <path
            fill={primary}
            d="M220 7C196 5 172 5 151 15C132 25 117 43 119 64C121 85 139 89 147 78C153 69 147 58 139 62C139 49 151 40 165 43C181 46 182 66 174 85C165 108 135 114 122 136C112 154 114 169 117 185C102 179 94 166 96 151C75 166 78 193 96 206C114 219 130 231 125 249C122 262 109 269 100 265C111 252 107 239 95 232C99 255 78 279 57 288C87 292 107 280 117 273L111 294C140 281 153 257 142 231C129 202 128 184 144 164C166 138 193 116 197 89C201 64 191 48 185 38C196 30 210 26 220 25Z"
          />
          <path
            fill={primary}
            d="M112 44C94 23 74 27 68 39C63 49 68 58 77 57C67 46 85 36 96 47C103 55 101 67 95 74C117 72 123 57 112 44ZM77 101C64 120 43 123 31 113L41 120L18 131C48 146 72 129 77 101ZM74 198C59 220 40 225 28 218L20 234C44 245 65 228 74 198Z"
          />
          <path
            fill="none"
            strokeWidth="1.5"
            d="M214 16C187 18 170 25 156 37M159 96C142 104 130 115 123 129M132 173C121 192 128 213 136 233M58 89L69 94M52 183L66 179M37 270C59 272 76 257 82 240M107 195C96 190 90 182 90 173"
          />
        </MantlingPair>
      </g>
    );
  if (kind === 'leaf')
    return (
      <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <MantlingPair>
          <path
            fill={secondary}
            d="M220 8C184 3 155 12 132 35C108 17 80 18 65 33C48 50 54 69 69 73C86 79 96 68 91 57C98 66 96 83 82 89C64 96 48 85 48 73C21 73 10 90 13 108C16 124 37 127 41 115C45 102 34 100 31 106C32 91 50 92 58 102C73 123 56 144 38 147C63 157 83 143 92 124C96 150 79 170 57 177C38 182 23 171 20 158C7 182 22 205 45 203C61 202 73 195 82 186C82 209 68 222 49 227C25 234 13 250 23 267C30 281 53 279 57 265C61 253 50 246 42 251C45 236 65 238 72 251C80 266 72 284 54 293C86 296 110 272 109 251C108 225 94 212 102 190C118 163 145 144 162 121C188 87 179 67 169 50C184 32 201 26 220 27Z"
          />
          <path
            fill={primary}
            d="M220 8C182 4 150 10 134 35C119 58 123 79 138 82C153 85 162 71 155 61C153 73 141 75 137 65C132 52 150 42 161 47C180 55 172 78 158 94C134 120 100 125 93 153C89 168 94 186 108 193C108 176 116 159 130 151C123 174 131 190 143 205C154 219 153 240 138 250C122 262 113 251 117 240C98 254 102 273 121 277C142 280 157 265 158 249C164 269 151 288 134 295C164 293 182 277 178 253C174 226 155 211 153 192C151 170 171 152 187 132C207 107 211 79 200 57L185 37C195 30 209 27 220 27Z"
          />
          <path
            fill={primary}
            d="M66 35C80 20 106 28 112 46C117 61 111 78 100 82C103 69 100 51 90 45C80 39 68 43 68 52C62 50 62 42 66 35ZM40 147C68 151 86 132 87 113C98 133 87 153 71 160C58 167 49 157 40 147ZM31 204C54 217 74 210 80 196C89 217 70 231 51 227C44 218 37 212 31 204Z"
          />
          <path
            fill="none"
            strokeWidth="1.5"
            d="M215 17C184 17 160 26 148 44M166 91C140 115 109 129 104 154M180 126C166 151 139 165 142 190M148 213C170 248 164 267 151 277M28 259C29 270 42 273 49 264M22 110C22 119 33 120 36 115M45 187C58 190 69 182 77 174M118 264C132 270 144 259 148 251"
          />
        </MantlingPair>
      </g>
    );
  if (kind === 'feather')
    return (
      <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <MantlingPair>
          <path
            fill={secondary}
            d="M220 8C187 7 153 21 138 46C114 37 100 19 96 6C83 22 82 40 90 54C69 46 53 29 49 15C37 42 50 72 71 85C45 80 25 64 17 48C8 80 25 103 53 117L12 105C17 131 42 150 72 151L20 151C26 177 48 191 79 184L36 204C55 221 80 217 100 201C95 231 73 249 47 254C69 269 93 259 107 243C106 264 94 284 81 293C116 293 139 272 141 245C145 209 123 189 129 166C136 144 164 120 179 96C192 73 185 57 177 47C189 35 206 28 220 27Z"
          />
          <path
            fill={primary}
            d="M220 8C185 9 153 20 140 46C127 68 135 90 149 88C162 86 166 73 159 65C155 77 145 77 145 67C145 56 158 51 166 58C177 70 166 90 148 104C121 126 90 140 91 164C91 177 97 185 107 188C107 170 116 160 129 154C116 179 126 193 140 214C153 235 151 252 141 263C125 282 112 277 113 264C97 277 111 295 128 291C156 286 169 265 169 241C167 212 146 193 148 174C152 151 185 127 198 100C208 76 202 53 185 38C196 31 209 28 220 27Z"
          />
          <path
            fill={primary}
            d="M138 46C116 42 103 28 96 6C91 36 99 51 118 61L138 46ZM111 81C82 74 61 49 49 15C44 52 65 84 91 96ZM88 117C57 109 28 78 17 48C14 86 44 118 73 131ZM87 151C59 165 37 163 20 151C36 178 64 182 87 163ZM102 188C84 208 60 215 36 204C57 229 90 215 102 188ZM129 232C114 259 98 281 81 293C110 287 130 264 129 232Z"
          />
          <path
            fill="none"
            strokeWidth="1.5"
            d="M212 18C188 21 168 31 159 44M172 96C147 122 110 136 104 160M190 112C177 142 137 160 137 181M153 215C163 245 151 266 135 276M55 59L81 82M32 95L59 116M102 40L116 52"
          />
        </MantlingPair>
      </g>
    );
  if (kind === 'great')
    return (
      <g stroke={ink} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path fill={secondary} d="M30 73L75 73L85 95H19Z" />
        <path fill={steel} d="M20 16Q21 7 48 5Q72 3 83 15L87 73Q79 86 57 91Q34 89 19 78Z" />
        <path fill={ivory} d="M20 16Q21 7 48 5Q72 3 83 15Q71 23 52 24Q33 23 20 16Z" />
        <path fill={primary} d="M55 24Q73 22 83 15L87 73Q77 85 57 91Z" />
        <path fill={steel} d="M21 38L55 40L57 88Q34 86 20 76Z" />
        <path fill={steel} d="M56 41L84 34L86 72Q76 81 58 85Z" />
        <path fill={ink} strokeWidth="1" d="M23 28L51 31L51 36L23 33ZM60 30L81 24L81 29L60 36Z" />
        <path fill={primary} strokeWidth="1.4" d="M51 23L57 23L59 87L54 89Z" />
        <path fill={primary} strokeWidth="1.4" d="M20 37L52 40L53 45L20 42ZM58 39L84 32L84 37L58 44Z" />
        <path
          fill={primary}
          strokeWidth="1.5"
          d="M19 75Q35 85 56 86Q76 81 87 71L87 78Q75 88 57 93Q33 91 19 81Z"
        />
        <path
          fill="none"
          strokeWidth="1.2"
          d="M25 17Q37 21 47 21M61 18L73 14M26 47L27 69M63 48L64 73M25 78Q36 84 48 85M65 85L80 78"
        />
        {[0, 1, 2].map((row) => (
          <g key={row} fill={ink} stroke="none">
            {[0, 1, 2].map((col) => (
              <ellipse key={col} cx={32 + col * 7} cy={51 + row * 9 + col * 0.7} rx="1.3" ry="2" />
            ))}
            {[0, 1].map((col) => (
              <ellipse key={col} cx={69 + col * 7} cy={49 + row * 9 - col * 2} rx="1.4" ry="1.8" />
            ))}
          </g>
        ))}
        {[
          [25, 24],
          [44, 27],
          [66, 25],
          [78, 21],
          [25, 40],
          [45, 42],
          [66, 39],
          [79, 35],
          [55, 29],
          [56, 51],
          [57, 76],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.25" fill={ivory} strokeWidth="0.7" />
        ))}
        <path fill={primary} d="M22 91L55 96L82 90L86 96H19Z" />
      </g>
    );
  if (kind === 'barred')
    return (
      <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path fill={secondary} d="M26 61H79L88 93H17Z" />
        <path fill={steel} d="M32 5H73C91 14 95 34 89 54L77 75L53 89L28 76L16 54C10 34 14 14 32 5Z" />
        <path fill={ivory} d="M32 5H73L83 18L53 12L23 18Z" />
        <path fill={ink} d="M23 29Q53 17 82 29L78 53Q65 67 53 72Q39 67 27 53Z" />
        <path
          fill={primary}
          strokeWidth="1.8"
          d="M28 28L34 26L38 59L32 55ZM42 24L48 23L49 68L43 64ZM58 23L64 24L63 64L57 68ZM72 26L78 28L74 55L68 59Z"
        />
        <path fill={primary} d="M20 24Q53 10 85 24L82 31Q53 19 23 31Z" />
        <path
          fill="none"
          strokeWidth="1.5"
          d="M20 59L30 68M85 59L75 68M28 76Q53 69 77 75M53 75V88M28 84L53 94L78 83"
        />
        <circle cx="19" cy="43" r="3" fill={primary} strokeWidth="1.5" />
        <circle cx="86" cy="43" r="3" fill={primary} strokeWidth="1.5" />
        <path fill={primary} d="M19 88L53 95L86 88L89 95H16Z" />
      </g>
    );
  if (kind === 'frog-mouth')
    return (
      <g stroke={ink} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path fill={secondary} d="M31 68H74L86 95H19Z" />
        <path fill={primary} d="M20 29C20 12 31 5 51 4C73 4 85 15 85 29L92 47L82 80L75 94H29L20 79L13 47Z" />
        <path fill={secondary} d="M21 29Q52 18 84 29L91 43L53 53L14 43Z" />
        <path fill={primary} d="M14 45L53 57L91 45L82 81L75 94H29L21 80Z" />
        <path fill={ink} strokeWidth="1" d="M19 31Q52 23 86 31L88 36L53 43L17 36Z" />
        <path fill={primary} d="M20 29Q51 19 85 29L86 32Q53 28 19 33Z" />
        <path
          fill="none"
          strokeWidth="1.3"
          d="M53 57V87M26 48L32 79L40 87M78 48L73 79L65 87M31 15Q40 10 47 10M63 10Q73 12 77 18"
        />
        <path fill={secondary} d="M28 85Q53 91 77 85L75 94H29Z" />
        <path fill={primary} strokeWidth="1.3" d="M46 80H59V95H46Z" />
        {[34, 70].map((x) => (
          <g key={x}>
            <circle cx={x} cy="23" r="1.5" fill={secondary} strokeWidth="1" />
            <circle cx={x} cy="89" r="1.4" fill={primary} strokeWidth="1" />
          </g>
        ))}
        <path fill="none" strokeWidth="1.3" d="M49 85H56M49 90H56M26 37L44 41M61 41L80 37" />
      </g>
    );
  if (kind === 'close')
    return (
      <g stroke={ink} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path fill={secondary} d="M31 65H75L88 94H17Z" />
        <path fill={primary} d="M19 39C16 19 31 6 51 5C74 3 88 18 87 39L80 66L69 81H36L25 66Z" />
        <path fill={secondary} d="M47 6L53 3L58 6L57 31H48Z" />
        <path fill={primary} d="M22 35L52 26L84 35L78 61L53 77L28 61Z" />
        <path fill={ink} strokeWidth="1" d="M27 37L48 33V39L28 43ZM57 33L79 37L78 43L57 39Z" />
        <path fill={secondary} d="M27 48L53 41L79 48L74 62L53 72L31 62Z" />
        <path fill={primary} d="M53 41L55 71L74 62L79 48Z" />
        <path fill={primary} d="M28 64L53 77L78 64L73 80L53 88L33 80Z" />
        <path fill={primary} d="M29 80L53 88L76 80L83 87L53 95L22 87Z" />
        <path
          fill="none"
          strokeWidth="1.2"
          d="M35 19Q39 14 43 13M63 13Q70 15 74 21M32 84L52 91L73 84M37 68L47 74M59 74L70 68M26 26L40 21M65 21L79 26"
        />
        {[19, 86].map((x) => (
          <g key={x}>
            <circle cx={x} cy="39" r="4" fill={secondary} />
            <circle cx={x} cy="39" r="1.2" fill={primary} strokeWidth="0.8" />
          </g>
        ))}
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            fill="none"
            strokeWidth="1.7"
            d={`M${33 + i * 6} ${51 - i}v6M${61 + i * 6} ${49 + i}v6`}
          />
        ))}
      </g>
    );
  if (kind === 'sallet')
    return (
      <g stroke={ink} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path fill={secondary} d="M32 54H72L86 94H18Z" />
        <path fill={primary} d="M20 40C20 17 31 6 51 5C72 5 84 17 84 40L97 64L77 69H27L7 64Z" />
        <path fill={secondary} d="M22 41L13 61L28 62L36 47H69L77 62L91 61L83 41Z" />
        <path fill={primary} d="M23 34Q53 20 82 34L84 49L74 60L52 63L30 60L21 49Z" />
        <path fill={ink} strokeWidth="1" d="M27 38Q52 32 78 38L77 43Q52 39 28 43Z" />
        <path fill={secondary} d="M52 6L56 10L57 27L51 25L48 27L49 10Z" />
        <path fill={primary} d="M31 56L52 65L74 56L76 74L66 85H38L29 74Z" />
        <path fill={primary} d="M31 77Q52 90 74 77L83 91Q53 98 21 91Z" />
        <path
          fill="none"
          strokeWidth="1.3"
          d="M52 65V81M34 65L42 72M70 65L62 72M28 87Q53 93 77 87M33 20Q37 15 43 14M63 14Q70 17 74 24M28 47Q52 43 76 47M15 62L26 64M79 64L90 62"
        />
        {[23, 82].map((x) => (
          <circle key={x} cx={x} cy="37" r="2.4" fill={secondary} strokeWidth="1.3" />
        ))}
      </g>
    );
  if (kind === 'bascinet')
    return (
      <g stroke={ink} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path fill={secondary} d="M26 43L79 43L81 69L94 91Q54 99 11 91L24 69Z" />
        {[0, 1, 2, 3].map((row) => (
          <path
            key={row}
            fill="none"
            strokeWidth="1.1"
            d={Array.from(
              { length: 7 + row },
              (_, col) => `M${27 - row * 3 + col * 7} ${66 + row * 7}q3.5 6 7 0`,
            ).join('')}
          />
        ))}
        <path
          fill={primary}
          d="M19 43C18 28 31 12 52 4C74 12 86 28 86 43L81 65L72 74L71 65V39Q52 28 33 39V65L32 74L23 65Z"
        />
        <path fill={secondary} d="M50 7L54 7L57 34L52 32L47 34Z" />
        <path fill={ink} d="M34 40Q52 30 70 40L70 63Q65 72 52 73Q39 72 34 63Z" />
        <path fill={primary} d="M34 66Q52 79 70 66L72 75L53 84L32 75Z" />
        <path
          fill="none"
          strokeWidth="1.3"
          d="M27 34Q32 23 41 18M64 18Q75 24 78 35M26 44V55M79 44V55M37 76L52 81L68 76"
        />
        {[27, 35, 70, 78].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy={i === 0 || i === 3 ? 64 : 69}
            r="1.4"
            fill={secondary}
            strokeWidth="0.8"
          />
        ))}
        <path fill={primary} d="M12 88Q53 96 93 88L94 93Q53 100 11 93Z" />
      </g>
    );
  if (kind === 'ostrich-plume')
    return (
      <g stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {(
          [
            [-30, secondary],
            [30, secondary],
            [0, primary],
          ] as const
        ).map(([angle, fill]) => (
          <g key={angle} transform={`rotate(${angle} 75 88)`}>
            <path
              fill={fill}
              d="M72 85C68 70 53 57 51 39C47 24 50 9 63 5C76 1 89 8 90 19C92 29 83 35 78 30C88 28 85 17 78 17C72 17 71 24 75 31L82 42L77 41L85 54L80 53L87 64L81 62L85 73L78 70L79 84Z"
            />
            <path
              fill="none"
              strokeWidth="1.2"
              d="M75 88C77 71 61 51 61 32C60 20 67 12 74 12M61 31L54 25M62 43L55 38M66 54L58 49M71 65L64 62M68 43L74 38M73 54L78 50M77 66L81 63"
            />
          </g>
        ))}
        <path fill={primary} d="M64 81Q75 77 86 81L84 92H66Z" />
        <path fill={secondary} d="M66 84H84V89H66Z" />
      </g>
    );
  if (kind === 'paired-wings')
    return (
      <g stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {[false, true].map((reflect) => (
          <g key={String(reflect)} transform={reflect ? 'translate(150 0) scale(-1 1)' : undefined}>
            <path
              fill={secondary}
              d="M75 91C59 92 41 83 28 68C15 52 8 28 11 6C17 21 26 36 36 45C25 29 25 16 29 7C33 28 44 40 52 47C43 32 44 21 48 15C52 37 62 49 69 59L75 76Z"
            />
            <path
              fill={primary}
              d="M75 89C57 82 44 70 37 57C34 51 36 47 40 49L51 59C48 50 51 46 55 51L64 64C62 55 67 53 70 60L75 74Z"
            />
            <path
              fill="none"
              strokeWidth="1.3"
              d="M15 20C19 42 31 62 47 72M31 21C35 42 44 53 55 63M49 29L61 52M27 51L32 49M35 63L39 60M44 74L48 69M54 82L58 77M44 59L61 75M56 61L67 78"
            />
          </g>
        ))}
        <path fill={primary} d="M66 83Q75 87 84 83L88 92H62Z" />
      </g>
    );
  if (kind === 'paired-horns')
    return (
      <g stroke={ink} strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
        {[false, true].map((reflect) => (
          <g key={String(reflect)} transform={reflect ? 'translate(150 0) scale(-1 1)' : undefined}>
            <path
              fill={primary}
              d="M62 91C65 76 59 63 47 52C33 39 29 23 39 5C17 16 17 38 26 55C31 65 45 78 40 91Z"
            />
            <path fill={secondary} d="M26 54Q34 50 43 49L51 56Q41 59 33 66Z" />
            <path fill={secondary} d="M23 28Q28 28 32 30L36 41L24 40Z" />
            <path fill="none" strokeWidth="1.3" d="M31 17C25 29 28 40 34 47M43 66Q52 77 51 84" />
            <path fill={secondary} d="M39 85L62 85L63 92H38Z" />
          </g>
        ))}
      </g>
    );
  if (kind === 'stag-head')
    return (
      <g stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {[false, true].map((reflect) => (
          <g key={String(reflect)} transform={reflect ? 'translate(150 0) scale(-1 1)' : undefined}>
            <path
              fill={secondary}
              d="M67 49C56 39 48 30 47 14L49 3L43 10L41 23L33 18L29 8L27 17L30 25L42 31L47 40L29 35L20 27L23 38L32 43L52 46L62 55Z"
            />
            <path fill={primary} d="M63 50C51 41 40 43 35 46C39 58 51 64 63 59Z" />
            <path fill={secondary} strokeWidth="1.2" d="M58 54L43 49Q48 57 58 57Z" />
          </g>
        ))}
        <path fill={primary} d="M62 44Q75 40 88 44L91 58L85 72L91 91H59L65 72L59 58Z" />
        <path fill={secondary} d="M65 62L70 67L71 79H79L80 67L85 62L82 82L75 88L68 82Z" />
        <path fill={primary} d="M68 78Q75 74 82 78L81 85L75 89L69 85Z" />
        <path fill={ink} strokeWidth="1" d="M70 79Q75 77 80 79L77 83H73Z" />
        <path
          fill="none"
          strokeWidth="1.2"
          d="M63 55L69 57M81 57L87 55M75 45V65M64 88L67 80M86 88L83 80M63 65L66 69M87 65L84 69M72 85L75 86L78 85"
        />
        <path fill={ink} stroke="none" d="M63 57L69 59L67 62L64 60ZM81 59L87 57L86 60L83 62Z" />
      </g>
    );
  if (kind === 'mural-crown')
    return (
      <g stroke={ink} strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
        <path fill={secondary} d="M21 37L37 31H113L129 37V80H21Z" />
        <path
          fill={primary}
          d="M18 35H32V46H44V30H59V43H68V25H82V43H91V30H106V46H118V35H132L126 79Q75 96 24 79Z"
        />
        <path fill={secondary} d="M23 67Q75 80 127 67L126 79Q75 96 24 79Z" />
        <path fill={primary} d="M24 79Q75 94 126 79L124 89Q75 99 26 89Z" />
        <path
          fill="none"
          strokeWidth="1.3"
          d="M22 54Q75 66 130 54M24 67Q75 80 126 67M37 57V70M62 61V75M88 61V75M113 57V70M49 48V60M75 45V62M100 48V60M42 84V91M64 88V93M86 88V93M108 84V91"
        />
        <path fill={ink} d="M69 73V64Q75 56 81 64V73Z" />
      </g>
    );
  if (kind === 'naval-crown')
    return (
      <g stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path fill={secondary} d="M24 65Q75 53 126 65L123 86H27Z" />
        {[34, 75, 116].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path fill={primary} d="M-2 22H2V70H-2Z" />
            <path fill={primary} d="M-15 29Q0 34 15 29L12 53Q0 48 -12 53Z" />
            <path fill="none" strokeWidth="1.1" d="M-8 35L-6 46M8 35L6 46M0 34V47" />
            <path fill={primary} d="M-13 57Q0 63 13 57L8 69H-8Z" />
          </g>
        ))}
        {[54, 96].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path fill={primary} d="M-12 39Q0 31 12 39L10 54L6 66H-6L-10 54Z" />
            <path fill={primary} d="M-13 37Q0 28 13 37L12 41Q0 34-12 41Z" />
            <path fill={secondary} strokeWidth="1.1" d="M-8 44L-4 43V49H-8ZM-2 43H2V49H-2ZM4 43L8 44V49H4Z" />
            <path fill="none" strokeWidth="1.4" d="M-10 53H10M-8 57H8M0 57V64" />
          </g>
        ))}
        <path fill={primary} d="M23 65Q75 75 127 65L124 87Q75 98 26 87Z" />
        <path fill={secondary} d="M25 73Q75 82 125 73L124 81Q75 91 26 81Z" />
        {[38, 56, 75, 94, 112].map((x) => (
          <path key={x} fill={primary} strokeWidth="1" d={`M${x} ${x === 75 ? 79 : 77}l4 3 -4 3 -4 -3Z`} />
        ))}
      </g>
    );
  if (kind === 'torse')
    return (
      <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path fill={primary} d="M3 15C7 6 25 3 54 3C84 3 101 6 107 15L104 22H6Z" />
        <path
          fill={secondary}
          strokeWidth="1.8"
          d="M11 7L23 5C26 10 28 16 35 22H20C14 16 12 12 11 7ZM39 3L53 3C55 10 60 17 67 22H51C44 16 41 10 39 3ZM70 4L84 5C86 12 92 18 99 22H83C77 17 72 10 70 4Z"
        />
        <path fill="none" strokeWidth="1.2" d="M7 15L9 12M31 8L36 16M61 8L66 16M91 10L97 16" />
      </g>
    );
  if (kind === 'demi-lion')
    return (
      <g stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path
          fill={primary}
          d="M65 56C57 57 50 55 43 49L31 39L29 31C31 26 28 22 24 23L19 23C14 24 12 28 14 32C8 32 7 37 11 40C9 43 13 47 18 47L27 46C37 60 46 72 60 73L55 91H101L93 69L95 52Z"
        />
        <path
          fill={secondary}
          d="M68 91C58 85 54 77 55 66L48 70C46 64 48 58 50 54L43 57C42 49 46 43 49 39L43 42C43 33 49 27 53 24L52 18L56 17C54 8 62 4 69 10Q80 4 87 12Q95 19 94 32Q97 40 103 43L97 48L102 59L94 59L99 71L91 69L93 82L83 78L82 91Z"
        />
        <path
          fill={primary}
          d="M80 57C89 49 97 46 106 44L118 32C117 27 119 23 123 22L132 23C138 24 139 29 135 32C141 35 138 40 133 40C135 45 129 47 125 44L121 42C114 56 105 65 94 67L97 91H70L76 72Z"
        />
        <path
          fill={primary}
          d="M65 17C70 12 80 13 86 18L90 26L100 28L107 32L105 38L97 40L91 48C85 54 75 50 72 44L66 39L67 29L61 25Z"
        />
        <path fill={primary} d="M63 23C56 21 56 12 61 12C67 12 70 18 67 23Z" />
        <path fill={secondary} strokeWidth="1" d="M61 16Q65 16 64 21L61 20Z" />
        <path fill={ivory} strokeWidth="1.2" d="M83 25L91 28L85 31L80 29Z" />
        <path fill={ink} stroke="none" d="M86 26L89 28L85 30L84 28Z" />
        <path fill={ink} d="M101 29L107 31L105 35L100 35L98 32Z" />
        <path fill={ivory} strokeWidth="1.1" d="M89 36L101 37L98 44L91 44L85 40Z" />
        <path fill={ink} strokeWidth="1" d="M89 37L101 37L98 42L91 42Z" />
        <path fill={ivory} strokeWidth="0.8" d="M92 37L95 37L93 41ZM98 39L99 42L96 42Z" />
        <path
          fill={secondary}
          strokeWidth="1.1"
          d="M98 41C103 41 105 44 110 41C111 45 107 47 104 46L96 44Z"
        />
        <path
          fill="none"
          strokeWidth="1.2"
          d="M75 25Q80 22 87 25M77 34Q79 40 85 42M92 33L95 34M65 32L59 39L60 46M59 27L53 32M55 48L52 56M65 47L62 57L57 61M72 52L68 62L64 68M73 67L69 77L74 84M84 54L88 60M94 48L98 52M98 57Q111 51 118 42M39 53Q43 61 52 64M14 32Q21 30 25 33M12 39Q19 36 24 40M123 29Q128 27 135 32M125 36Q130 34 133 40M80 79L82 88"
        />
        <path
          fill={ivory}
          strokeWidth="1"
          d="M25 31Q30 32 28 37L24 34ZM23 38Q29 40 25 44L22 41ZM125 29Q119 30 121 35L125 32ZM127 36Q121 37 124 42L128 39Z"
        />
      </g>
    );
  if (kind === 'demi-eagle')
    return (
      <g stroke={ink} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        {[false, true].map((reflected) => (
          <g key={String(reflected)} transform={reflected ? 'translate(150 0) scale(-1 1)' : undefined}>
            <path
              fill={secondary}
              d="M66 71C50 59 44 36 31 9C28 5 26 8 27 14C30 33 36 48 45 59C31 47 23 31 21 18C19 13 16 15 17 21C18 39 26 54 37 65C22 55 14 41 11 30C9 25 6 28 8 35C12 54 22 68 36 74C23 72 14 64 10 59C6 56 6 61 10 66C18 78 31 84 45 83C40 87 34 88 29 86C26 85 26 88 30 90C43 96 57 89 68 82Z"
            />
            <path fill={secondary} d="M31 9C37 23 43 34 49 43L44 51C33 37 28 21 27 14C26 8 28 5 31 9Z" />
            <path fill={secondary} d="M21 18C25 33 33 45 43 55L38 63C26 52 18 34 17 21C16 15 19 13 21 18Z" />
            <path fill={secondary} d="M11 30C17 44 25 55 38 63L34 72C20 63 11 47 8 35C6 28 9 25 11 30Z" />
            <path fill={secondary} d="M10 59C21 69 30 72 43 74L44 82C29 83 16 76 10 66C6 61 6 56 10 59Z" />
            <path fill={secondary} d="M30 86C39 88 47 84 51 81L58 84C51 94 39 95 30 90C26 88 26 85 30 86Z" />
            <path
              fill={primary}
              d="M66 69C60 56 53 46 43 39C40 37 40 40 42 45L48 57C43 53 40 52 40 55C42 61 46 65 50 68C44 65 41 65 42 68C45 73 50 76 55 77C49 76 48 78 51 81L66 85Z"
            />
            <path
              fill="none"
              strokeWidth="1.1"
              d="M46 46L56 57M48 58L59 68M48 68L61 76M32 21L42 42M22 32L34 53M14 43L29 62M17 67L33 76M37 89L48 85"
            />
          </g>
        ))}
        <path
          fill={primary}
          d="M48 91C58 84 59 73 60 62C61 51 65 45 67 37L83 35C87 45 90 52 91 64C92 76 92 84 102 91Z"
        />
        <path
          fill={ivory}
          d="M59 23C59 14 70 9 79 12C89 14 91 23 86 31C84 36 88 40 91 44L85 43L88 49L80 45L78 51L73 45L68 49L68 42L62 43C65 36 64 30 59 28Z"
        />
        <path fill={primary} d="M61 22C53 21 47 25 47 31C47 37 51 40 55 39L53 33L54 30L63 29L67 24Z" />
        <path fill={ivory} strokeWidth="1.2" d="M62 22L74 21L70 27L64 27Z" />
        <circle fill={ink} stroke="none" cx="67" cy="24" r="1.7" />
        <path
          fill="none"
          strokeWidth="1.3"
          d="M60 21L74 21M52 27L58 26M76 29L81 27M69 33L72 37M77 35L79 39M65 56Q69 61 73 56M78 56Q82 61 86 56M64 67Q69 72 74 66M78 68Q82 73 87 67M61 80Q67 85 73 79M77 81Q83 87 90 80"
        />
      </g>
    );
  if (kind === 'demi-heron')
    return (
      <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path
          fill={primary}
          d="M39 91C40 78 48 69 64 64C80 59 89 55 88 46C88 38 75 39 66 36C52 32 50 21 57 13C64 5 76 6 83 11L86 16L106 20L88 25C85 34 93 35 101 42C115 55 110 69 98 78L109 91Z"
        />
        <path fill={secondary} d="M86 16L127 21L88 25Z" />
        <path fill={secondary} d="M43 91C47 76 62 66 82 66C94 67 101 76 105 91Z" />
        <path fill={ivory} strokeWidth="1.4" d="M51 88C54 79 67 71 84 71C78 78 65 87 51 88Z" />
        <path fill={primary} strokeWidth="1.4" d="M63 88C70 78 82 74 94 76C88 83 77 89 63 88Z" />
        <path fill={ivory} strokeWidth="1.2" d="M75 89Q86 80 99 83L102 90Z" />
        <path fill={secondary} d="M58 13C48 14 42 9 39 5C41 15 46 20 53 22L44 24L55 28C52 22 53 16 58 13Z" />
        <path
          fill="none"
          strokeWidth="1.5"
          d="M64 16Q71 11 77 16M61 26C62 33 80 30 89 36M91 46C98 56 89 63 76 66M59 83L73 76M72 84L84 79"
        />
        <circle cx="77" cy="19" r="2.5" fill={ink} stroke="none" />
      </g>
    );
  if (kind === 'grass')
    return (
      <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path
          fill={secondary}
          d="M7 47L24 30L11 25L3 8H143L152 20L190 25L217 40L255 44L293 40L320 25L358 20L367 8H507L499 25L486 30L503 47L481 57H29Z"
        />
        <path
          fill={primary}
          d="M7 47C47 44 69 49 104 44C126 41 151 38 173 42C200 46 220 54 255 52C290 54 310 46 337 42C359 38 384 41 406 44C441 49 463 44 503 47L481 57H29Z"
        />
        <path
          fill={primary}
          d="M24 30L18 19L35 25L36 12L47 28ZM157 33L161 19L171 30L184 19L181 36ZM328 36L325 19L338 30L348 19L352 33ZM463 28L474 12L475 25L492 19L486 30Z"
        />
        <path
          fill="none"
          strokeWidth="1.5"
          d="M57 18L62 26L68 20M103 29L112 24L125 29M77 39L85 34L95 37M385 29L398 24L407 29M442 20L448 26L453 18M415 37L425 34L433 39M207 49L211 40L220 46M290 46L299 40L303 49"
        />
      </g>
    );
  if (kind === 'wall')
    return (
      <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path fill={steel} d="M15 18H495V54H15Z" />
        <path fill={primary} d="M6 8H504V19H6Z" />
        <path fill={secondary} d="M9 54H501V61H9Z" />
        <path
          fill="none"
          strokeWidth="1.5"
          d="M15 36H495M62 19V36M139 19V36M216 19V36M293 19V36M370 19V36M447 19V36M101 36V54M178 36V54M255 36V54M332 36V54M409 36V54M32 26H48M153 27H167M310 27H325M465 27H480M28 45H48M116 46H132M192 46H208M346 46H362M424 46H440"
        />
      </g>
    );
  return (
    <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path
        fill={steel}
        d="M15 42L5 23L3 8H142L155 20L174 26L188 44ZM322 44L336 26L355 20L368 8H507L505 23L495 42Z"
      />
      <path
        fill={primary}
        d="M3 8H86L70 22L81 39L46 42L22 24L5 23ZM142 8L124 25L133 43L174 42L155 20ZM507 8H424L440 22L429 39L464 42L488 24L505 23ZM368 8L386 25L377 43L336 42L355 20Z"
      />
      <path
        fill={secondary}
        d="M6 43C29 29 45 31 60 40C75 49 91 49 107 39C124 29 141 31 157 40C173 50 189 49 205 40C223 30 239 32 255 41C271 32 287 30 305 40C321 49 337 50 353 40C369 31 386 29 403 39C419 49 435 49 450 40C465 31 481 29 504 43L492 57H18Z"
      />
      <path
        fill={ivory}
        strokeWidth="1.8"
        d="M14 48C31 40 45 40 60 48C76 56 94 56 110 47C125 39 141 40 156 48C173 56 191 55 207 47C223 39 239 40 255 49C271 40 287 39 303 47C319 55 337 56 354 48C369 40 385 39 400 47C416 56 434 56 450 48C465 40 479 40 496 48L492 57H18Z"
      />
      <path
        fill="none"
        strokeWidth="1.5"
        d="M88 16L109 16L101 26L109 34M422 16L401 16L409 26L401 34M44 27L54 31M466 27L456 31M20 14H31L39 21M490 14H479L471 21"
      />
    </g>
  );
}
