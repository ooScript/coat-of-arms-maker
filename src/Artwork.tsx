/**
 * Shared gallery previews defer off-screen drawings for charges, templates and outer sets.
 * Paint independent clipped ordinaries above the field, with optional selection, and a separate coronet mount.
 * Flat, transparent full arms, grouped drawings and local or imported illustrations for the canvas, templates and exported files.
 * The shield and charge handles keep their shared transform when exterior artwork is hidden around outlying charges.
 * The interactive canvas routes charge handles and mounted ornaments to their own drag callbacks.
 * Canvas handles compensate for the rendered scale to keep small symbols usable by touch.
 * Tapping the field selects it after a completed click, leaving touch scrolling intact.
 * A versioned design, optional non-destructive image tints and pointer callbacks produce SVG groups.
 * Local luminance filters preserve image alpha, dark outlines and light highlights in exports.
 * Ribbons.tsx supplies exportable motto styles, colors and bounded placement; editor-only
 * motto hit targets and selection outlines share its geometry. Symbol handles and exterior selection
 * controls stay visible on light or dark fields and are removed by download.ts. See README.md.
 */
import {
  memo,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { illustrations, vectorArtwork } from './catalog';
import { SymbolArt } from './symbols';
import { ShieldArt } from './heraldry';
import { groupFrame } from './groups';
import { Mounted, mountTransform } from './Ornaments';
import {
  dimensions,
  framedShield,
  positions,
  shieldTransform,
  slotId,
  slots,
  type Slot,
} from './achievement';
import { Ribbon, ribbonPosition } from './Ribbons';
import { baseId, mottoId, type Design, type Layer } from './model';

export { catalog, labelFor } from './catalog';

// Mount filters only for tinted rasters so original illustrations keep their exact markup.
function TintedImage({ src, tint }: { src: string; tint: string }) {
  const key = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const filter = `charge-tint-${key}`;
  const hex = tint.slice(1);
  const full = hex.length === 3 ? [...hex].map((digit) => digit + digit).join('') : hex;
  const channels = [0, 2, 4].map((offset) => parseInt(full.slice(offset, offset + 2), 16) / 255);
  return (
    <>
      <defs>
        <filter id={filter} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0"
          />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={`0 ${channels[0]} 1`} />
            <feFuncG type="table" tableValues={`0 ${channels[1]} 1`} />
            <feFuncB type="table" tableValues={`0 ${channels[2]} 1`} />
            <feFuncA type="identity" />
          </feComponentTransfer>
        </filter>
      </defs>
      <image
        width="100"
        height="100"
        href={src}
        preserveAspectRatio="xMidYMid meet"
        filter={`url(#${filter})`}
      />
    </>
  );
}

export function Charge({
  id,
  color,
  uploads,
  tint,
}: {
  id: string;
  color: string;
  uploads?: Design['uploads'];
  tint?: string;
}) {
  const src = illustrations.get(id) ?? uploads?.find((image) => image.id === id)?.src;
  if (src && tint && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(tint))
    return <TintedImage src={src} tint={tint} />;
  if (src) return <image width="100" height="100" href={src} preserveAspectRatio="xMidYMid meet" />;
  const drawing = vectorArtwork.get(id);
  if (drawing)
    return (
      <g fill={color} stroke="#161924" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        {drawing}
      </g>
    );
  return <SymbolArt id={id} color={color} />;
}

// Keep every button, search result and label available to keyboards and screen
// readers, but limit the mounted SVG paths and illustration requests to nearby rows.
// The empty SVG reserves the same geometry before the preview enters the gallery.
export const GalleryPreview = memo(function GalleryPreview(
  props: { design: Design } | { symbol: string; eager: boolean },
) {
  const eager = 'symbol' in props && props.eager;
  const frame = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = frame.current;
    if (!node || eager) return;
    if (typeof IntersectionObserver === 'undefined') {
      queueMicrotask(() => setVisible(true));
      return;
    }
    // Observe the fixed HTML tile, whose bounds do not depend on SVG content.
    // A resize or fast scroll can deliver both enter and leave in one batch.
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[entries.length - 1].isIntersecting),
      {
        root: node.closest('.cae-library'),
        rootMargin: '80px 0px',
      },
    );
    observer.observe(node.closest('button') ?? node);
    return () => observer.disconnect();
  }, [eager]);
  const viewBox =
    'symbol' in props ? '-3 -3 106 106' : props.design.achievement?.enabled ? '0 0 600 660' : '0 25 600 635';
  return (
    <svg ref={frame} viewBox={viewBox} aria-hidden>
      {(eager || visible) &&
        ('symbol' in props ? (
          <Charge id={props.symbol} color="#f9c646" />
        ) : (
          <Artwork design={props.design} />
        ))}
    </svg>
  );
});

export type DragKind = 'move' | 'size' | 'rotate';
type ArtProps = {
  design: Design;
  selected?: string;
  grab?: (event: ReactPointerEvent<SVGElement>, layer: Layer, kind: DragKind) => void;
  selectField?: () => void;
  selectOrdinary?: (id: string) => void;
  editMotto?: () => void;
  grabMotto?: (event: ReactPointerEvent<SVGGElement>) => void;
  editSlot?: (slot: Slot) => void;
  grabSlot?: (event: ReactPointerEvent<SVGGElement>, slot: Slot) => void;
  selectionIds?: string[];
};

// Work in screen pixels for touch handles, including the reduced scale of full arms.
// These controls are mounted only for the live selection, never for thumbnails.
function CanvasHandles({
  frame,
  active,
  grab,
  transform,
}: {
  frame: ReturnType<typeof groupFrame>;
  active: Layer;
  grab: NonNullable<ArtProps['grab']>;
  transform?: string;
}) {
  const root = useRef<SVGGElement>(null);
  const [pixel, setPixel] = useState(0);
  useLayoutEffect(() => {
    const group = root.current;
    const canvas = group?.ownerSVGElement;
    if (!group || !canvas) return;
    const phone = window.matchMedia('(max-width: 740px), (pointer: coarse)');
    function measure() {
      const scale = group?.getScreenCTM()?.a;
      setPixel(phone.matches && scale && scale > 0 ? 1 / scale : 0);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(canvas);
    phone.addEventListener('change', measure);
    return () => {
      observer.disconnect();
      phone.removeEventListener('change', measure);
    };
  }, [transform]);
  // Give a tiny charge enough room in the middle to drag the symbol itself.
  const width = Math.max(frame.width, pixel * 42);
  const height = Math.max(frame.height, pixel * 42);
  const factor = pixel ? pixel * 0.65 : 1;
  const rotationY = -height / 2 - 28 * factor;
  return (
    <g ref={root} data-editor-only="true" transform={transform}>
      <g transform={`translate(${frame.x} ${frame.y}) rotate(${frame.rotation})`}>
        {['#ffffff', '#253d60'].map((stroke, i) => (
          <g key={stroke} fill="none" stroke={stroke} strokeWidth={i ? 2 : 4} pointerEvents="none">
            <rect
              x={-width / 2}
              y={-height / 2}
              width={width}
              height={height}
              rx="3"
              strokeDasharray={i ? '6 4' : undefined}
            />
            <path d={`M0 ${-height / 2}V${rotationY}`} />
          </g>
        ))}
        <g transform={`translate(0 ${rotationY}) scale(${factor})`}>
          <circle
            r={pixel ? 28 : 11}
            fill="transparent"
            className="cae-object"
            onPointerDown={(event) => grab(event, active, 'rotate')}
          />
          <g pointerEvents="none">
            <circle r="12" fill="none" stroke="#ffffff" strokeWidth="4" />
            <circle r="11" fill="#ffffff" stroke="#253d60" strokeWidth="2" />
            <circle r="3" fill="#253d60" />
          </g>
        </g>
        <g transform={`translate(${width / 2} ${height / 2}) scale(${factor})`}>
          <rect
            x={pixel ? -28 : -11}
            y={pixel ? -28 : -11}
            width={pixel ? 56 : 22}
            height={pixel ? 56 : 22}
            fill="transparent"
            className="cae-size"
            onPointerDown={(event) => grab(event, active, 'size')}
          />
          <g pointerEvents="none">
            <rect
              x="-12"
              y="-12"
              width="24"
              height="24"
              rx="4"
              fill="none"
              stroke="#ffffff"
              strokeWidth="4"
            />
            <rect
              x="-11"
              y="-11"
              width="22"
              height="22"
              rx="3"
              fill="#ffffff"
              stroke="#253d60"
              strokeWidth="2"
            />
            <path
              d="M-5 5l10-10m-10 0h10v10"
              fill="none"
              stroke="#253d60"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>
    </g>
  );
}

export function Artwork({
  design,
  selected,
  grab,
  selectField,
  selectOrdinary,
  editMotto,
  grabMotto,
  editSlot,
  grabSlot,
  selectionIds,
}: ArtProps) {
  const full = design.achievement?.enabled;
  const ribbon = ribbonPosition(design);
  const ribbonBase = full ? 'translate(27 47) scale(0.91)' : undefined;
  const ribbonTransform =
    ribbon.x || ribbon.y
      ? `translate(${ribbon.x} ${ribbon.y})${ribbonBase ? ` ${ribbonBase}` : ''}`
      : ribbonBase;
  const transform = framedShield(design) ? shieldTransform : undefined;
  const mount = (slot: Slot) => (
    <Mounted key={slot} slot={slot} design={design} edit={editSlot} grab={grabSlot} />
  );
  const active = design.layers.find((layer) => layer.id === selected);
  const current = active && groupFrame(design, active);
  const focus = (editSlot || grabSlot) && full && positions.find((key) => slotId(key) === selected);
  const part = focus && design.achievement?.pieces[focus];
  return (
    <>
      {full && mount('mantle')}
      {full && mount('base')}
      <g transform={transform}>
        <g data-layer={grab ? baseId : undefined} onClick={selectField}>
          <ShieldArt
            {...design}
            selectOrdinary={selectOrdinary}
            selectedOrdinary={selectOrdinary ? selected : undefined}
          />
        </g>
        {design.layers.map((layer) => (
          <g
            key={layer.id}
            data-layer={grab ? layer.id : undefined}
            transform={`translate(${layer.x} ${layer.y}) rotate(${layer.rotation}) scale(${layer.flip ? -1 : 1} 1)`}
            className={grab ? 'cae-object' : undefined}
            onPointerDown={(event) => grab?.(event, layer, 'move')}
          >
            <g transform={`scale(${layer.size / 100}) translate(-50 -50)`}>
              <Charge id={layer.symbol} color={layer.color} uploads={design.uploads} tint={layer.tint} />
            </g>
          </g>
        ))}
      </g>
      {full && (['left', 'right', 'helm', 'torse', 'crest', 'coronet'] as const).map(mount)}
      {design.motto.trim() && (
        <g
          transform={ribbonTransform}
          data-layer={grab || grabMotto || editMotto ? mottoId : undefined}
          className={grabMotto ? 'cae-object' : undefined}
          onPointerDown={grabMotto}
          onClick={grabMotto ? undefined : editMotto}
          style={!grabMotto && editMotto ? { cursor: 'text' } : undefined}
        >
          {(grabMotto || editMotto) && (
            <rect
              data-editor-only="true"
              x={ribbon.local.left}
              y={ribbon.local.top}
              width={ribbon.local.width}
              height={ribbon.local.height}
              fill="transparent"
              pointerEvents="all"
            />
          )}
          <Ribbon
            style={design.ribbon}
            text={design.motto}
            color={design.ribbonColor}
            textColor={design.ribbonText}
          />
          {selected === mottoId && (grabMotto || editMotto || grab) && (
            <g data-editor-only="true" pointerEvents="none">
              {['#fff', '#3856cc'].map((stroke, i) => (
                <rect
                  key={stroke}
                  x={ribbon.local.left}
                  y={ribbon.local.top}
                  width={ribbon.local.width}
                  height={ribbon.local.height}
                  rx="7"
                  fill="none"
                  stroke={stroke}
                  strokeWidth={i ? 1.6 : 3}
                  strokeDasharray={i ? '5 3' : undefined}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          )}
        </g>
      )}
      {focus && part && part.visible && (
        <g
          data-editor-only="true"
          pointerEvents="none"
          transform={mountTransform(focus, design.shape, part, design.achievement)}
        >
          {['#fff', '#3856cc'].map((stroke, i) => (
            <rect
              key={stroke}
              width={dimensions[slots[focus]][0]}
              height={dimensions[slots[focus]][1]}
              rx={7}
              fill="none"
              stroke={stroke}
              strokeWidth={i ? 1.6 : 3}
              strokeDasharray={i ? '5 3' : undefined}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
      )}
      {grab && (
        <g data-editor-only="true" transform={transform}>
          {design.layers
            .filter(
              (item) =>
                item !== active &&
                (selectionIds?.includes(item.id) || (current?.group && item.group === current.group)),
            )
            .map((item) => (
              <g
                key={item.id}
                transform={`translate(${item.x} ${item.y}) rotate(${item.rotation})`}
                pointerEvents="none"
                fill="none"
              >
                <rect
                  x={-item.size / 2}
                  y={-item.size / 2}
                  width={item.size}
                  height={item.size}
                  rx="3"
                  stroke="#fff"
                  strokeWidth="4"
                />
                <rect
                  x={-item.size / 2}
                  y={-item.size / 2}
                  width={item.size}
                  height={item.size}
                  rx="3"
                  stroke="#253d60"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
              </g>
            ))}
        </g>
      )}
      {active && current && grab && (
        <CanvasHandles frame={current} active={active} grab={grab} transform={transform} />
      )}
    </>
  );
}
