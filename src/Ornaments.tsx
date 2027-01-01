/**
 * Mounts two-tone ornaments from a single supporter library with independent facing and position,
 * around the shield in paint order; the same dispatch feeds catalog previews and exports.
 * Parts, adjacent headgear, shield outlines and root-SVG pointer deltas yield bounded, linked-aware
 * full-canvas positions and selectable SVG groups. Dragging uses a gesture snapshot; standalone
 * artwork uses the same Ornament component with no editor controls. See src/README.md.
 */
import {
  dimensions,
  isSupporter,
  mountGeometry,
  mountRanges,
  clampMountOffset,
  slots,
  slotLabels,
  slotId,
  updatePiece,
  type Slot,
  type Part,
  type Ornament as Kind,
} from './achievement';
import { Supporter } from './Supporters';
import { Regalia } from './Regalia';
import type { Design } from './model';

export function Ornament({ kind, primary, secondary }: Pick<Part, 'kind' | 'primary' | 'secondary'>) {
  return isSupporter(kind) ? (
    <Supporter kind={kind} primary={primary} secondary={secondary} />
  ) : (
    <Regalia kind={kind} primary={primary} secondary={secondary} />
  );
}

export function OrnamentIcon({
  kind,
  slot,
  flip,
  primary,
  secondary,
}: {
  kind: Kind;
  slot: Slot;
  flip?: boolean;
  primary: string;
  secondary: string;
}) {
  const [w, h] = dimensions[slots[slot]];
  return (
    <svg viewBox={`-4 -4 ${w + 8} ${h + 8}`} aria-hidden>
      <g transform={(slot === 'right') !== !!flip ? `translate(${w} 0) scale(-1 1)` : undefined}>
        <Ornament kind={kind} primary={primary} secondary={secondary} />
      </g>
    </svg>
  );
}

export function mountTransform(slot: Slot, shape: string, part: Part, frame?: Design['achievement']) {
  const { dx, dy, zoom, flip } = mountGeometry(slot, shape, part, frame);
  // Reflect within the already clamped box. The side still owns the inset and drag direction.
  const mirror = part.flip && slots[slot] === 'Supporters';
  const offset = mirror ? dimensions.Supporters[0] * zoom * flip : 0;
  return `translate(${dx + offset} ${dy}) scale(${zoom * (mirror ? -flip : flip)} ${zoom})`;
}

/** Apply total root-SVG pointer travel to the original visible mount, not accumulated frames. */
export function dragOrnament(start: Design, slot: Slot, dx: number, dy: number): Design {
  const frame = start.achievement;
  if (
    !frame?.enabled ||
    !Object.hasOwn(slots, slot) ||
    !frame.pieces[slot].visible ||
    !Number.isFinite(dx) ||
    !Number.isFinite(dy) ||
    (!dx && !dy)
  )
    return start;
  const part = frame.pieces[slot];
  const mount = mountGeometry(slot, start.shape, part, frame);
  // Begin at the rendered position: offsets already clamped by the canvas must
  // not create a dead zone when the user drags back into the canvas.
  // Match the integer steps of the position sliders, even on a scaled canvas.
  const ranges = mountRanges(slot, start.shape, part, frame);
  const x = dx ? clampMountOffset(part.x + (mount.dx + dx - mount.tx) * mount.flip, ranges.x) : part.x;
  const y = dy ? clampMountOffset(part.y + mount.dy + dy - mount.ty, ranges.y) : part.y;
  const next = mountGeometry(slot, start.shape, { ...part, x, y }, frame);
  const patch = { x: next.dx === mount.dx ? part.x : x, y: next.dy === mount.dy ? part.y : y };
  if (patch.x === part.x && patch.y === part.y) return start;
  return { ...start, achievement: updatePiece(frame, slot, patch) };
}

export function Mounted({
  slot,
  design,
  edit,
  grab,
}: {
  slot: Slot;
  design: Design;
  edit?: (slot: Slot) => void;
  grab?: (event: React.PointerEvent<SVGGElement>, slot: Slot) => void;
}) {
  const a = design.achievement;
  if (!a?.enabled || !a.pieces[slot].visible) return null;
  const piece = a.pieces[slot];
  return (
    <g
      transform={mountTransform(slot, design.shape, piece, a)}
      data-slot={edit || grab ? slot : undefined}
      data-layer={edit || grab ? slotId(slot) : undefined}
      className={grab ? 'cae-object' : undefined}
      style={edit && !grab ? { cursor: 'pointer' } : undefined}
      aria-label={edit || grab ? slotLabels[slot] : undefined}
      onPointerDown={grab ? (event) => grab(event, slot) : undefined}
      onClick={edit && !grab ? () => edit(slot) : undefined}
    >
      <Ornament {...piece} />
    </g>
  );
}
