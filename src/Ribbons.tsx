/**
 * Original flat motto ribbons shared by the design canvas, style tiles and SVG/PNG exports.
 * Inputs: a stable ribbon style, motto and two user-selected colors; omitted settings
 * preserve the classic ribbon and its original palette. Output: self-contained SVG
 * children in the 600 × 660 artwork space, with unique local text-path IDs.
 * Shared contour bounds map optional project offsets into canvas movement and selection frames.
 * Context: src/README.md. All contours are original; no fonts, images or CSS are fetched.
 */
import { useId, type ReactNode } from 'react';
import type { Design } from './model';

export const ribbons = [
  { id: 'classic', name: 'Classic folds' },
  { id: 'scroll', name: 'Rolled parchment' },
  { id: 'pennant', name: 'Tournament pennant' },
  { id: 'laurel', name: 'Laurel garland' },
  { id: 'gothic', name: 'Gothic cartouche' },
  { id: 'seal', name: 'Charter & seal' },
  { id: 'split', name: 'Swallowtail ribbon' },
  { id: 'wave', name: 'Flowing wave' },
] as const;
export type RibbonStyle = (typeof ribbons)[number]['id'];

// Conservative contour envelopes include the 2.8-unit rounded outline. Curved
// segments stay within their control-point hulls; the classic lower arc reaches
// 630 rather than its 661 control point. These also contain all fitted lettering.
const ribbonBounds: Record<RibbonStyle, readonly [number, number, number, number]> = {
  classic: [13.6, 540.6, 586.4, 634.4],
  scroll: [50.6, 533.6, 549.4, 638.4],
  pennant: [20.6, 546.6, 579.4, 616.4],
  laurel: [45.6, 524.6, 554.4, 648.4],
  gothic: [58.6, 529.6, 541.4, 636.4],
  seal: [45.6, 543.6, 554.4, 648.4],
  split: [17.6, 542.6, 582.4, 651.4],
  wave: [17.6, 525.6, 584.4, 645.4],
};
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/** Shared root-coordinate offsets/ranges and local selection bounds for both layouts. */
export function ribbonPosition(design: Design) {
  const style = ribbons.find((item) => item.id === design.ribbon)?.id ?? 'classic';
  const [left, top, right, bottom] = ribbonBounds[style];
  const full = design.achievement?.enabled;
  const scale = full ? 0.91 : 1;
  const originX = full ? 27 : 0;
  const originY = full ? 47 : 0;
  // Round inward so integer nudges never crop a painted edge.
  const minX = Math.ceil(-originX - left * scale);
  const maxX = Math.floor(600 - originX - right * scale);
  const minY = Math.ceil(-originY - top * scale);
  const maxY = Math.floor(660 - originY - bottom * scale);
  const x = clamp(Number.isFinite(design.ribbonX) ? design.ribbonX! : 0, minX, maxX);
  const y = clamp(Number.isFinite(design.ribbonY) ? design.ribbonY! : 0, minY, maxY);
  return {
    x,
    y,
    minX,
    maxX,
    minY,
    maxY,
    left: originX + left * scale + x,
    top: originY + top * scale + y,
    width: (right - left) * scale,
    height: (bottom - top) * scale,
    local: { left, top, width: right - left, height: bottom - top },
  };
}

/** Move from the originally visible placement, preserving identity for no-op gestures. */
export function dragRibbon(start: Design, dx: number, dy: number): Design {
  if (!start.motto.trim() || !Number.isFinite(dx) || !Number.isFinite(dy)) return start;
  if (Math.round(dx) === 0 && Math.round(dy) === 0) return start;
  const position = ribbonPosition(start);
  const x = clamp(Math.round(position.x + dx), position.minX, position.maxX);
  const y = clamp(Math.round(position.y + dy), position.minY, position.maxY);
  if (x === position.x && y === position.y) return start;
  return { ...start, ribbonX: x, ribbonY: y };
}

type RibbonProps = {
  style?: RibbonStyle;
  text: string;
  color?: string;
  textColor?: string;
};
const lettering: Record<RibbonStyle, { path: string; width: number; baseline: number }> = {
  classic: { path: 'M104 586 Q300 637 496 586', width: 366, baseline: 0 },
  scroll: { path: 'M131 588 Q300 602 469 588', width: 320, baseline: 8 },
  pennant: { path: 'M112 584H488', width: 350, baseline: 10 },
  laurel: { path: 'M141 581 Q300 607 459 581', width: 296, baseline: 8 },
  gothic: { path: 'M120 583H480', width: 332, baseline: 10 },
  seal: { path: 'M119 578 Q300 590 481 578', width: 338, baseline: 8 },
  split: { path: 'M116 578 Q300 594 484 578', width: 344, baseline: 9 },
  wave: { path: 'M100 587 C220 566 380 612 500 589', width: 370, baseline: 8 },
};

// Solid companion tinctures keep folds visible without gradients or lighting effects.
function companion(color: string, ratio: number): string {
  const hex = color.replace('#', '');
  const full = hex.length === 3 ? [...hex].map((digit) => digit + digit).join('') : hex;
  if (!/^[\da-f]{6}$/i.test(full)) return color;
  const values = [0, 2, 4].map((offset) =>
    Math.round(parseInt(full.slice(offset, offset + 2), 16) * ratio)
      .toString(16)
      .padStart(2, '0'),
  );
  return '#' + values.join('');
}

export function Ribbon({ style = 'classic', text, color = '#ffe39b', textColor = '#352313' }: RibbonProps) {
  const key = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const line = `motto-line-${key}`;
  const chosen = ribbons.some((ribbon) => ribbon.id === style) ? style : 'classic';
  const settings = lettering[chosen];
  const classicPalette = color.toLowerCase() === '#ffe39b';
  const back = classicPalette ? '#c2914a' : companion(color, 0.79);
  const fold = classicPalette ? '#81522a' : companion(color, 0.56);
  const edge = classicPalette ? '#6c4319' : textColor;
  const count = [...text].length;
  // Wide Unicode glyphs receive more room than Latin letters; short mottos stay compact.
  const weight = [...text].reduce(
    (sum, char) => sum + (/\s/u.test(char) ? 0.35 : /[^\u0000-\u024f]/u.test(char) ? 1 : 0.69),
    0,
  );
  const fontSize =
    chosen === 'classic'
      ? Math.min(29, 580 / Math.max(1, count))
      : Math.min(28, settings.width / Math.max(1, weight + count * 0.052));
  const fittedLength =
    chosen === 'classic'
      ? text.length > 13
        ? 366
        : undefined
      : weight * fontSize > settings.width * 0.88
        ? settings.width * 0.94
        : undefined;
  let art: ReactNode;
  switch (chosen) {
    case 'scroll':
      art = (
        <>
          <path
            d="M112 551Q85 535 69 550Q52 566 69 584L86 590L74 618Q103 635 126 618ZM488 551Q515 535 531 550Q548 566 531 584L514 590L526 618Q497 635 474 618Z"
            fill={back}
          />
          <path d="M109 551Q300 535 491 551V617Q300 637 109 617Z" fill={color} />
          <path
            d="M109 551Q94 540 84 554Q75 568 89 578Q103 588 109 574ZM491 551Q506 540 516 554Q525 568 511 578Q497 588 491 574Z"
            fill={color}
          />
          <path
            d="M92 556Q84 562 91 568Q98 574 102 567M508 556Q516 562 509 568Q502 574 498 567M119 559Q300 545 481 559M119 609Q300 628 481 609"
            fill="none"
            stroke={edge}
            strokeWidth="1.4"
          />
          <path d="M89 587L109 579V617L96 620ZM511 587L491 579V617L504 620Z" fill={fold} />
        </>
      );
      break;
    case 'pennant':
      art = (
        <>
          <path
            d="M100 558L24 548L43 580L22 610L100 606ZM500 558L576 548L557 580L578 610L500 606Z"
            fill={back}
          />
          <path d="M101 551H499L527 583L499 615H101L73 583Z" fill={color} />
          <path d="M106 559H494L514 583L494 607H106L86 583Z" fill="none" stroke={edge} strokeWidth="1.4" />
          <path
            d="M49 560L61 579L47 601M551 560L539 579L553 601"
            fill="none"
            stroke={edge}
            strokeWidth="1.6"
          />
          <path
            d="M95 577L101 583L95 589L89 583ZM505 577L511 583L505 589L499 583Z"
            fill={textColor}
            stroke="none"
          />
        </>
      );
      break;
    case 'laurel':
      art = (
        <>
          <g fill={back} strokeWidth="2">
            <path d="M153 623Q87 611 64 543M447 623Q513 611 536 543" fill="none" strokeWidth="3" />
            <path d="M76 569Q51 566 47 547Q71 548 76 569ZM86 585Q62 588 54 569Q79 567 86 585ZM102 601Q77 611 67 592Q92 583 102 601ZM120 612Q99 629 85 615Q103 601 120 612ZM71 556Q65 536 77 526Q89 547 71 556ZM84 579Q79 554 96 547Q102 568 84 579ZM101 597Q101 573 119 571Q121 591 101 597ZM123 611Q126 590 145 592Q142 612 123 611Z" />
            <path d="M524 569Q549 566 553 547Q529 548 524 569ZM514 585Q538 588 546 569Q521 567 514 585ZM498 601Q523 611 533 592Q508 583 498 601ZM480 612Q501 629 515 615Q497 601 480 612ZM529 556Q535 536 523 526Q511 547 529 556ZM516 579Q521 554 504 547Q498 568 516 579ZM499 597Q499 573 481 571Q479 591 499 597ZM477 611Q474 590 455 592Q458 612 477 611Z" />
          </g>
          <path d="M123 548Q300 582 477 548L466 612Q300 647 134 612Z" fill={color} />
          <path
            d="M135 558Q300 589 465 558M143 605Q300 638 457 605"
            fill="none"
            stroke={edge}
            strokeWidth="1.4"
          />
          <path d="M290 631L300 624L310 631L300 640Z" fill={back} />
        </>
      );
      break;
    case 'gothic':
      art = (
        <>
          <path
            d="M104 547H264L280 539L300 548L320 539L336 547H496L512 565L540 583L512 601L496 619H336L320 627L300 619L280 627L264 619H104L88 601L60 583L88 565Z"
            fill={color}
          />
          <path
            d="M110 555H265L280 548L300 556L320 548L335 555H490L501 571L518 583L501 595L490 611H335L320 618L300 611L280 618L265 611H110L99 595L82 583L99 571Z"
            fill="none"
            stroke={edge}
            strokeWidth="1.3"
          />
          <path d="M98 575L106 583L98 591L90 583ZM502 575L510 583L502 591L494 583Z" fill={back} />
          <path d="M290 541L300 531L310 541L300 549ZM290 625L300 635L310 625L300 617Z" fill={back} />
        </>
      );
      break;
    case 'seal':
      art = (
        <>
          <path
            d="M99 556L49 549L58 583L47 615L112 608ZM501 556L551 549L542 583L553 615L488 608Z"
            fill={back}
          />
          <path d="M101 545Q300 558 499 545L506 610Q300 626 94 610Z" fill={color} />
          <path
            d="M111 554Q300 567 489 554M105 602Q300 617 495 602"
            fill="none"
            stroke={edge}
            strokeWidth="1.4"
          />
          <path
            d="M283 612L278 642L290 636L298 647L301 615ZM303 615L309 647L316 636L328 642L317 612Z"
            fill={back}
          />
          <path
            d="M300 608L306 611L313 610L316 616L322 619L320 626L322 633L316 637L313 644L306 643L300 647L294 643L287 644L284 637L278 633L280 626L278 619L284 616L287 610L294 611Z"
            fill={fold}
          />
          <circle cx="300" cy="627" r="12" fill={color} stroke={edge} strokeWidth="1.4" />
          <path
            d="M300 618L303 624L310 627L303 630L300 636L297 630L290 627L297 624Z"
            fill={textColor}
            stroke="none"
          />
          <path
            d="M64 562L75 584L64 605M536 562L525 584L536 605"
            fill="none"
            stroke={edge}
            strokeWidth="1.4"
          />
        </>
      );
      break;
    case 'split':
      art = (
        <>
          <path
            d="M119 570Q76 592 27 570L43 602L19 629Q76 650 135 612ZM481 570Q524 592 573 570L557 602L581 629Q524 650 465 612Z"
            fill={back}
          />
          <path d="M113 574L135 612L106 627L96 599ZM487 574L465 612L494 627L504 599Z" fill={fold} />
          <path d="M93 544Q300 574 507 544L499 604Q300 635 101 604Z" fill={color} />
          <path
            d="M105 554Q300 583 495 554M111 596Q300 624 489 596M39 585L55 602L35 622M561 585L545 602L565 622"
            fill="none"
            stroke={edge}
            strokeWidth="1.4"
          />
          <path d="M109 568L115 574L109 580L103 574ZM491 568L497 574L491 580L485 574Z" fill={back} />
        </>
      );
      break;
    case 'wave':
      art = (
        <>
          <path
            d="M88 555Q55 541 23 553L40 581L19 610Q52 597 92 618ZM512 567Q549 583 580 566L562 599L583 625Q545 644 504 623Z"
            fill={back}
          />
          <path d="M80 551C220 527 380 577 520 553V616C380 640 220 590 80 614Z" fill={color} />
          <path
            d="M90 559C222 537 378 585 510 561M90 606C222 584 378 632 510 608"
            fill="none"
            stroke={edge}
            strokeWidth="1.4"
          />
          <path d="M80 581L64 599L80 614ZM520 583L539 613L520 616Z" fill={fold} />
          <path d="M39 560L52 580M560 618L548 600" fill="none" stroke={edge} strokeWidth="1.4" />
        </>
      );
      break;
    default:
      art = (
        <>
          <path
            d="M95 574L20 548L42 587L15 612L117 633L98 582 M505 574L580 548L558 587L585 612L483 633L502 582"
            fill={back}
          />
          <path d="M87 599L117 633L124 598 M513 599L483 633L476 598" fill={fold} />
          <path d="M87 542 Q300 604 513 542 L513 599 Q300 661 87 599Z" fill={color} />
          <path
            d="M91 548 Q300 609 509 548 M91 594 Q300 654 509 594"
            stroke={edge}
            strokeWidth="1.25"
            fill="none"
          />
        </>
      );
  }
  if (!text.trim()) return null;
  return (
    <g
      stroke="#271e1a"
      strokeWidth="2.8"
      strokeLinejoin="round"
      strokeLinecap="round"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      data-ribbon={chosen}
    >
      <defs>
        <path id={line} d={settings.path} />
      </defs>
      {art}
      <text
        fill={textColor}
        stroke="none"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="bold"
        fontSize={fontSize}
        letterSpacing={fontSize * 0.052}
        textAnchor="middle"
        dy={chosen === 'classic' ? fontSize * 0.32 - 9 : settings.baseline}
      >
        <textPath
          href={`#${line}`}
          xlinkHref={`#${line}`}
          startOffset="50%"
          textLength={fittedLength}
          lengthAdjust="spacingAndGlyphs"
        >
          {text}
        </textPath>
      </text>
    </g>
  );
}
