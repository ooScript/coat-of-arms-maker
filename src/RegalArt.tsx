/**
 * Draws the coronets, torse folds and four crest figures used by Regalia.
 * Each catalog ID and pair of colors produces an outlined SVG group. Coronet,
 * torse and crest mounts use 130 × 48, 110 × 25 and 150 × 95 units respectively.
 * The canvas, thumbnails and exports use these same shapes. See src/README.md.
 */
import type { ReactNode } from 'react';

export const regalKinds = [
  'ducal-coronet',
  'antique-coronet',
  'mural-coronet',
  'naval-coronet',
  'palisado-coronet',
  'oak-coronet',
  'fleur-coronet',
  'maple-coronet',
  'torse-broad',
  'torse-knotted',
  'torse-arched',
  'torse-ribboned',
  'arm-sword',
  'phoenix-crest',
  'oak-crest',
  'tower-crest',
] as const;
export type RegalKind = (typeof regalKinds)[number];
export const isRegalArt = (kind: string): kind is RegalKind =>
  (regalKinds as readonly string[]).includes(kind);
const ink = '#191c2b';
function Outline({ children }: { children: ReactNode }) {
  return (
    <g stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      {children}
    </g>
  );
}

export function RegalArt({
  kind,
  primary: p,
  secondary: s,
}: {
  kind: RegalKind;
  primary: string;
  secondary: string;
}) {
  if (kind.startsWith('torse-')) {
    const arched = kind === 'torse-arched';
    const start = kind === 'torse-ribboned' || kind === 'torse-knotted' ? 15 : 3;
    const end = 110 - start;
    const step = (end - start) / 6;
    const top = (x: number) => (arched ? 3 + (x - 55) ** 2 * 0.0018 : 5);
    return (
      <Outline>
        {kind === 'torse-ribboned' && (
          <>
            <path fill={p} d="M18 9L2 4L5 14L2 22L22 18Z" />
            <path fill={s} d="M92 9L108 4L105 14L108 22L88 18Z" />
          </>
        )}
        {kind === 'torse-knotted' && (
          <>
            <path fill={s} d="M17 5C2 1 0 21 14 22L23 17Z" />
            <path fill={p} d="M93 5C108 1 110 21 96 22L87 17Z" />
          </>
        )}
        {/* One continuous cloth body keeps the diagonal wraps physically joined. */}
        <path
          fill={p}
          d={`M${start + 5} ${top(start + 5)}Q55 ${arched ? -1 : 4} ${end - 5} ${top(end - 5)}C${end + 2} ${top(end) + 1} ${end + 2} ${top(end) + 13} ${end - 5} ${top(end - 5) + 14}Q55 ${arched ? 13 : 20} ${start + 5} ${top(start + 5) + 14}C${start - 2} ${top(start) + 13} ${start - 2} ${top(start) + 1} ${start + 5} ${top(start + 5)}Z`}
        />
        {[1, 3, 5].map((i) => {
          const x = start + i * step - 3;
          const right = Math.min(x + step * 0.76, end - 4);
          const bottom = Math.min(right + 7, end - 4);
          return (
            <path
              key={i}
              fill={s}
              strokeWidth="1.5"
              d={`M${x} ${top(x)}Q${x + 2} ${top(x) + 8} ${Math.min(x + 8, end - 9)} ${top(x + 8) + 14}L${bottom} ${top(bottom) + 14}Q${right + 1} ${top(right) + 8} ${right} ${top(right)}Q${(x + right) / 2} ${top((x + right) / 2)} ${x} ${top(x)}Z`}
            />
          );
        })}
      </Outline>
    );
  }
  if (kind.endsWith('coronet')) {
    return (
      <Outline>
        <path fill={s} d="M10 32Q65 24 120 32L116 42Q65 48 14 42Z" />
        {kind === 'ducal-coronet' &&
          [22, 65, 108].map((x, i) => (
            <path
              key={x}
              fill={p}
              transform={`translate(${x} ${i === 1 ? 1 : 7})`}
              d="M-5 30L-6 21C-19 22-21 11-12 10C-14 3-5 1 0 7C5 1 14 3 12 10C21 11 19 22 6 21L5 30ZM0 10V25"
            />
          ))}
        {kind === 'antique-coronet' && (
          <path fill={p} d="M11 34L5 8L28 26L35 8L48 26L65 2L82 26L95 8L102 26L125 8L119 34Z" />
        )}
        {kind === 'mural-coronet' && (
          <>
            <path fill={p} d="M12 35V11H27V20H42V7H57V18H73V7H88V20H103V11H118V35Z" />
            <path
              fill="none"
              d="M12 27H118M28 20V27M50 18V27M80 18V27M103 20V27M38 27V35M65 27V35M92 27V35"
            />
          </>
        )}
        {kind === 'naval-coronet' && (
          <>
            {[17, 65, 113].map((x) => (
              <g key={x}>
                <path fill="none" d={`M${x} 4V33`} />
                <path
                  fill={p}
                  d={`M${x - 10} 7Q${x - 5} 17 ${x - 10} 25H${x + 10}Q${x + 5} 17 ${x + 10} 7Z`}
                />
                <path fill="none" strokeWidth="1" d={`M${x} 8V24`} />
              </g>
            ))}
            {[41, 89].map((x) => (
              <g key={x}>
                <path fill={p} d={`M${x - 10} 17H${x + 10}L${x + 7} 34H${x - 7}Z`} />
                <path fill={s} d={`M${x - 5} 21H${x + 5}V26H${x - 5}Z`} />
              </g>
            ))}
          </>
        )}
        {kind === 'palisado-coronet' && (
          <>
            {[15, 35, 55, 75, 95, 115].map((x, i) => (
              <path
                key={x}
                fill={p}
                d={`M${x - 6} 35V${i === 0 || i === 5 ? 12 : 8}L${x} ${i === 0 || i === 5 ? 5 : 1}L${x + 6} ${i === 0 || i === 5 ? 12 : 8}V35Z`}
              />
            ))}
            <path fill={s} d="M9 24H121V29H9Z" />
          </>
        )}
        {kind === 'oak-coronet' &&
          [23, 44, 65, 86, 107].map((x, i) => (
            <g key={x} transform={`translate(${x} ${i === 2 ? 1 : 5}) rotate(${(i - 2) * 13})`}>
              <path fill={p} d="M-2 23H2V40H-2Z" />
              <path
                fill={p}
                d="M0 29C-4 23-12 24-10 18C-18 13-11 9-7 10C-12 3-5 1 0 3C5 1 12 3 7 10C11 9 18 13 10 18C12 24 4 23 0 29Z"
              />
              <path fill="none" strokeWidth="1" d="M0 7V29M-6 14L0 19L6 14" />
            </g>
          ))}
        {kind === 'fleur-coronet' &&
          [23, 65, 107].map((x, i) => (
            <path
              key={x}
              fill={p}
              transform={`translate(${x} ${i === 1 ? 1 : 7}) scale(.8)`}
              d={`M-4 ${i === 1 ? 46 : 40}L-2 26C-21 26-24 13-15 12C-8 11-6 20-5 23C-11 11-5 3 0 0C5 3 11 11 5 23C6 20 8 11 15 12C24 13 21 26 2 26L4 ${i === 1 ? 46 : 40}ZM-8 27H8V31H-8Z`}
            />
          ))}
        {kind === 'maple-coronet' &&
          [23, 65, 107].map((x, i) => (
            <path
              key={x}
              fill={p}
              transform={`translate(${x} ${i === 1 ? 0 : 6}) scale(.85)`}
              d={`M-2 ${i === 1 ? 45 : 39}L-1 28L-14 30L-12 24L-22 16L-14 14L-15 7L-6 13L-4 2L0 7L4 2L6 13L15 7L14 14L22 16L12 24L14 30L1 28L2 ${i === 1 ? 45 : 39}Z`}
            />
          ))}
        <path fill={p} d="M10 32Q65 38 120 32L118 42Q65 49 12 42Z" />
        <path fill="none" strokeWidth="1" d="M14 37Q65 43 116 37" />
        {[28, 65, 102].map((x) => (
          <path key={x} fill={s} d={`M${x} 36L${x + 4} 39L${x} 43L${x - 4} 39Z`} />
        ))}
      </Outline>
    );
  }
  if (kind === 'arm-sword')
    return (
      <Outline>
        <path fill={p} d="M50 89L38 75L48 59L76 66L91 44L103 49L99 75L75 91Z" />
        <path fill={s} d="M41 72L52 59L64 64L55 81ZM80 63L92 43L103 49L96 69Z" />
        <circle fill={p} cx="78" cy="77" r="10" />
        <circle fill={s} cx="78" cy="77" r="3" />
        <path fill={p} d="M92 42L88 34L89 27L96 24L105 28L107 37L103 49Z" />
        <path fill={p} d="M96 30V10L101 2L106 10V30Z" />
        <path fill="none" strokeWidth="1" d="M101 8V29M93 32L103 34M94 38L104 40M49 70L57 74" />
        <path fill={s} d="M87 28H114V33H87ZM98 33H104V44H98Z" />
        <path fill={s} d="M44 87Q61 80 77 87L74 93H45Z" />
      </Outline>
    );
  if (kind === 'tower-crest')
    return (
      <Outline>
        <path fill={s} d="M38 89L44 32H106L112 89Z" />
        <path fill={p} d="M40 30V9H54V20H67V7H83V20H96V9H110V30L105 38H45Z" />
        <path fill={p} d="M42 39H108V47H42ZM36 86H114V93H36Z" />
        <path
          fill="none"
          strokeWidth="1.5"
          d="M44 59H106M42 73H108M55 47V59M91 47V59M51 73V86M99 73V86M75 47V53"
        />
        <path fill={p} d="M64 86V70C64 55 86 55 86 70V86Z" />
        <path fill={s} d="M70 86V71C70 63 80 63 80 71V86Z" />
        <path fill={s} d="M69 25V16H81V25Z" />
      </Outline>
    );
  if (kind === 'oak-crest')
    return (
      <Outline>
        <path
          fill={s}
          d="M69 90L59 93L63 81L65 60L42 41L48 34L68 52L70 20H79L80 50L102 31L108 38L82 61L85 82L95 93L80 89L75 94Z"
        />
        {[
          [46, 29, -35],
          [65, 17, -10],
          [87, 18, 20],
          [107, 34, 40],
          [39, 49, -65],
          [58, 46, -25],
          [87, 43, 25],
          [105, 54, 65],
        ].map(([x, y, r]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path
              fill={p}
              d="M0 19C-4 14-13 15-10 9C-19 5-13-3-8-1C-13-8-5-13 0-9C5-13 13-8 8-1C13-3 19 5 10 9C13 15 4 14 0 19Z"
            />
            <path fill="none" strokeWidth="1" d="M0-5V17M-6 4L0 10L6 4" />
          </g>
        ))}
        {[
          [50, 62],
          [96, 65],
          [75, 38],
        ].map(([x, y]) => (
          <g key={x}>
            <path
              fill={s}
              d={`M${x - 4} ${y}Q${x - 5} ${y + 10} ${x} ${y + 12}Q${x + 5} ${y + 10} ${x + 4} ${y}Z`}
            />
            <path fill={p} d={`M${x - 5} ${y}Q${x} ${y - 5} ${x + 5} ${y}V${y + 3}H${x - 5}Z`} />
          </g>
        ))}
      </Outline>
    );
  return (
    <Outline>
      {/* Curved flight feathers open away from the breast; short coverts overlap their roots. */}
      <path
        fill={s}
        d="M70 77C45 72 20 59 9 28Q5 16 9 12L29 35L19 15Q15 5 20 3L42 29L34 12Q30 3 36 2L56 30C62 41 64 45 75 49C89 43 94 34 100 22L112 3Q118 5 113 17L106 31L128 8Q134 10 128 24L120 38L139 20Q144 23 139 36C128 64 107 74 81 79Z"
      />
      <path
        fill="none"
        strokeWidth="1.4"
        d="M17 26Q28 47 53 61M27 20Q37 42 59 55M42 23Q49 40 65 49M133 32Q121 51 100 62M123 22Q113 43 95 55M107 24Q101 40 88 48"
      />
      <path
        fill={p}
        d="M62 76C56 63 59 48 70 40C77 34 78 29 77 24C76 15 84 10 92 13C97 14 101 19 99 25L90 28C86 32 87 39 92 45C103 59 96 75 84 81Z"
      />
      <path fill={s} d="M97 19Q108 18 110 25L106 31L103 26L96 25Z" />
      <path
        fill="none"
        strokeWidth="1.2"
        d="M86 17L94 19M89 28Q82 37 86 44M69 48Q62 59 71 68M83 49Q93 58 85 68"
      />
      <circle fill={ink} stroke="none" cx="91" cy="21" r="2" />
      <path fill={p} d="M57 72Q43 66 40 54Q51 55 62 65M91 67Q104 55 111 53Q109 68 96 75" />
      {/* Separate curling tongues and inner flames frame the bird instead of reading as feathers. */}
      <path
        fill={s}
        d="M43 92C31 86 30 75 34 65C36 74 43 73 46 81C41 63 49 59 48 49C61 61 54 73 63 81C66 73 62 66 67 59C70 72 81 75 78 85C91 76 87 66 94 59C94 71 103 73 102 81C111 76 116 70 115 63C126 78 118 89 107 93Z"
      />
      <path
        fill={p}
        d="M49 92C41 86 43 81 40 77C48 79 50 87 56 88C53 77 58 74 57 68C67 74 61 85 70 89C78 84 76 78 79 73C87 81 80 87 86 90C96 88 98 81 106 78C105 85 108 87 101 93Z"
      />
    </Outline>
  );
}
