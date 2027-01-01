/**
 * Previews every Full arms exterior on the current design and commits only the selected mounts.
 * Indexes supporters by full template appearance and offers one gallery, contextual insertion, reflection and independent mirrored copies.
 * Browses independent coronets, crests and cloth wreaths with counted subject filters.
 * A selected-style reveal clears hidden filters and scrolls the chosen tile into view.
 * Input is the live design, optional slot shared with Layers and shared undoable patch callback.
 * Preserves the working layout if hiding the frame would lose an outlying charge.
 * Emits undoable achievement updates; desktop adjustments live above Layers and mobile also
 * retains them beneath the style browser, including full-canvas position ranges, single-part removal and restoration. See src/README.md.
 */
import { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Crown,
  Eye,
  FlipHorizontal2,
  Link2,
  Link2Off,
  RotateCcw,
  Shield,
  Trash2,
} from 'lucide-react';
import {
  addOrnament,
  areas,
  areaFor,
  ornamentGroups,
  createAchievement,
  frameMode,
  removeOrnament,
  figureColors,
  isSupporter,
  maxScale,
  mountRanges,
  mirrorSupporter,
  clampMountOffset,
  ornaments,
  positions,
  slots,
  updatePiece,
  type Area,
  type Part,
  type Slot,
} from './achievement';
import {
  applyOuterSet,
  matchingOuterSet,
  outerSets,
  supporterTemplates,
  templateSupporters,
  type Design,
} from './model';
import { GalleryPreview } from './Artwork';
import { OrnamentIcon } from './Ornaments';

export { areas, areaFor, type Area } from './achievement';
import './FullArmsPanel.css';

type Props = { design: Design; patch: (change: Partial<Design>, key?: string) => void };
function ModeSwitch({ design, patch }: Props) {
  const full = !!design.achievement?.enabled;
  function choose(enabled: boolean) {
    if (full !== enabled) patch({ achievement: frameMode(design, enabled) });
  }
  return (
    <div className="cae-mode" aria-label="Composition" role="group">
      <button
        type="button"
        aria-pressed={!full}
        title="Hide the outer decorations without deleting them"
        onClick={() => choose(false)}
      >
        <Shield />
        Shield only
      </button>
      <button
        type="button"
        aria-pressed={full}
        title="Show the outer decorations"
        onClick={() => choose(true)}
      >
        <Crown />
        Full arms
      </button>
    </div>
  );
}

function emptyFrame() {
  const frame = createAchievement();
  frame.linked = false;
  for (const key of positions) frame.pieces[key].visible = false;
  return frame;
}

function PartControls({
  design,
  patch,
  slot,
  setSlot,
}: Props & { slot: Slot; setSlot: (slot: Slot) => void }) {
  // A first style adds only the chosen part. The complete sets stay a separate choice.
  const current = design.achievement ?? emptyFrame();
  const showing = !!design.achievement?.enabled;

  const piece = current.pieces[slot];
  const side = slot === 'left' || slot === 'right';
  const other = slot === 'left' ? 'right' : 'left';
  const editing = showing && piece.visible;
  const paired = showing && current.pieces[other].visible;
  const linked = showing && current.linked;
  // The single gallery always faces the same way and uses the original palettes.
  const sample = (kind: Part['kind']) => ({
    kind,
    primary: side ? '#F6C34C' : piece.primary,
    secondary: side ? '#28588A' : piece.secondary,
    ...figureColors(kind),
  });
  const gallery = useRef<HTMLDivElement>(null);
  function revealSelected() {
    setFilter({ kind: piece.kind, group: 'All' });
    requestAnimationFrame(() =>
      gallery.current
        ?.querySelector(`[data-ornament="${piece.kind}"]`)
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' }),
    );
  }
  const [filter, setFilter] = useState({ kind: piece.kind, group: 'All' });
  const group = filter.kind === piece.kind ? filter.group : 'All';
  const groups = side
    ? { Templates: templateSupporters, ...ornamentGroups.Supporters }
    : slot === 'crest'
      ? ornamentGroups.Crests
      : undefined;
  function choose(kind: Part['kind']) {
    setFilter({ kind, group });
    const style = piece.kind === kind && showing ? { kind } : sample(kind);
    patch({ achievement: addOrnament(design.achievement, slot, style) });
  }
  const options = ornaments.filter((item) => item.category === slots[slot]);
  const visibleOptions =
    group === 'All' || !groups
      ? options
      : group === 'Templates' && side
        ? templateSupporters.map((kind) => options.find((item) => item.id === kind)!)
        : options.filter((item) => (groups as Record<string, Part['kind'][]>)[group]?.includes(item.id));
  const sourceNames = (kind: Part['kind']) =>
    group === 'Templates' && isSupporter(kind) ? supporterTemplates.get(kind) : undefined;
  const active = options.find((item) => item.id === piece.kind)!;
  return (
    <>
      {side && (editing || paired) ? (
        <div className="cae-support-target">
          <div className="cae-part-title">
            <strong>
              {editing ? (linked ? 'Replace pair' : 'Replace ' + active.name) : 'Add supporter'}
            </strong>
            {linked ? (
              <button type="button" onClick={() => patch({ achievement: { ...current, linked: false } })}>
                <Link2Off /> Unlink
              </button>
            ) : (
              (paired || editing) && (
                <button type="button" onClick={() => setSlot(other)}>
                  {paired ? 'Select other' : 'Add another'}
                </button>
              )
            )}
          </div>
          {editing && (
            <div className="cae-quick-facing">
              <Facing design={design} patch={patch} slot={slot} />
            </div>
          )}
        </div>
      ) : null}
      {!showing && design.achievement && <p>Pick one part or restore the whole design in Outer sets.</p>}
      <div className="cae-gallery-summary">
        <span>{options.length} styles</span>
        {editing && (
          <button type="button" onClick={revealSelected} aria-label={'Show ' + active.name + ' in gallery'}>
            Selected: {active.name} · Show
          </button>
        )}
      </div>
      {groups && (
        <div className="cae-ornament-filters" role="group" aria-label={slots[slot] + ' subjects'}>
          {Object.entries({ All: options.map((item) => item.id), ...groups }).map(([name, ids]) => (
            <button
              key={name}
              type="button"
              aria-pressed={group === name}
              aria-label={`${name}, ${ids.length} styles`}
              onClick={() => setFilter({ kind: piece.kind, group: name })}
            >
              {name}
              <span aria-hidden="true">{ids.length}</span>
            </button>
          ))}
        </div>
      )}
      <div ref={gallery} className="cae-ornament-choices" role="group" aria-label={slots[slot]}>
        {visibleOptions.map((item) => (
          <button
            type="button"
            key={item.id}
            data-ornament={item.id}
            title={sourceNames(item.id)?.join(' · ') ?? item.note}
            aria-pressed={editing && piece.kind === item.id}
            onClick={() => choose(item.id)}
          >
            <OrnamentIcon {...sample(item.id)} slot={side ? 'left' : slot} />
            {item.name}
            {sourceNames(item.id) && (
              <small className="cae-template-credit">{sourceNames(item.id)?.[0]}</small>
            )}
          </button>
        ))}
      </div>
      {showing && (
        <div className="cae-library-adjustments">
          <OrnamentControls design={design} patch={patch} slot={slot} />
        </div>
      )}
      {!showing ? null : !piece.visible ? (
        <p className="cae-restore-tip">Choose a style or select Restore in Layers.</p>
      ) : (
        <>
          <p>
            {active.note}{' '}
            <a href={active.source} target="_blank" rel="noopener noreferrer">
              Reference ↗
            </a>
          </p>
        </>
      )}
    </>
  );
}

function Facing({ design, patch, slot }: Props & { slot: Slot }) {
  const current = design.achievement;
  if (!current?.enabled || (slot !== 'left' && slot !== 'right')) return null;
  const piece = current.pieces[slot];
  const other = slot === 'left' ? 'right' : 'left';
  if (!piece.visible) return null;
  return (
    <div className="cae-facing">
      <button
        type="button"
        aria-pressed={!!piece.flip}
        aria-label="Flip horizontally"
        onClick={() => patch({ achievement: updatePiece(current, slot, { flip: !piece.flip }) })}
      >
        <FlipHorizontal2 /> Flip
      </button>
      {!current.pieces[other].visible && (
        <button type="button" onClick={() => patch({ achievement: mirrorSupporter(current, slot) })}>
          <Copy /> Mirror copy
        </button>
      )}
    </div>
  );
}

/** Shared adjustment surface; the owning inspector supplies the selected part heading. */
export function OrnamentControls({ design, patch, slot }: Props & { slot: Slot }) {
  const current = design.achievement;
  if (!current?.enabled) return null;
  const piece = current.pieces[slot];
  const side = slot === 'left' || slot === 'right';
  const edit = (data: Partial<Part>, key?: string) =>
    patch({ achievement: updatePiece(current, slot, data) }, key ? 'part-' + slot + '-' + key : undefined);
  const bounds = mountRanges(slot, design.shape, piece, current);
  const value = (key: 'scale' | 'x' | 'y') =>
    key === 'scale' ? piece.scale : clampMountOffset(piece[key], bounds[key]);
  const range = (key: 'scale' | 'x' | 'y', label: string, min: number, max: number) => (
    <label className="cae-adjust">
      {label}
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={value(key)}
        aria-label={label}
        onChange={(e) => edit({ [key]: Number(e.target.value) }, key)}
      />
      <span>
        {value(key)}
        {key === 'scale' ? '%' : ''}
      </span>
    </label>
  );
  return (
    <div className="cae-ornament-controls">
      {side && <Facing design={design} patch={patch} slot={slot} />}
      {side && (
        <div className="cae-supporter-link-row">
          <button
            type="button"
            className="cae-link-supporters"
            aria-label="Link supporters"
            aria-pressed={current.linked}
            title={current.linked ? 'Unlink to edit each side' : 'Match both sides to this one'}
            onClick={() =>
              patch({ achievement: updatePiece({ ...current, linked: !current.linked }, slot, {}) })
            }
          >
            {current.linked ? <Link2 /> : <Link2Off />}
            {current.linked ? 'Linked' : 'Separate'}
          </button>
          {current.linked && <span className="cae-linked-help">Unlink to edit one side.</span>}
        </div>
      )}
      {!piece.visible ? (
        <>
          <p>This ornament is hidden. Its style and adjustments are saved.</p>
          <button
            type="button"
            className="cae-show-part"
            onClick={() =>
              patch({
                achievement: updatePiece(side ? { ...current, linked: false } : current, slot, {
                  visible: true,
                }),
              })
            }
          >
            <Eye /> Restore
          </button>
        </>
      ) : (
        <>
          <button
            type="button"
            className="cae-remove-part"
            onClick={() => patch({ achievement: removeOrnament(current, slot) })}
          >
            <Trash2 /> Remove from design
          </button>
          <div className="cae-part-colors">
            {(['primary', 'secondary'] as const).map((key, i) => (
              <label key={key}>
                <input
                  aria-label={'Ornament ' + key + ' color'}
                  type="color"
                  value={piece[key]}
                  onChange={(event) => edit({ [key]: event.target.value }, key)}
                />
                {i ? 'Accent' : 'Main'}
              </label>
            ))}
          </div>
          {range('scale', 'Size', 65, maxScale(slot))}
          {range('x', side ? 'Inset' : 'Across', bounds.x.min, bounds.x.max)}
          {range('y', 'Height', bounds.y.min, bounds.y.max)}
          <button type="button" className="cae-reset-part" onClick={() => edit({ scale: 100, x: 0, y: 0 })}>
            <RotateCcw />
            Reset position & size
          </button>
        </>
      )}
    </div>
  );
}

function OuterSetGallery({ design, patch }: Props) {
  const active = matchingOuterSet(design);
  return (
    <>
      <p>Choose a set to change the outer decorations. Your shield, symbols and motto stay the same.</p>
      <div role="group" aria-label="Apply ornament set" className="cae-tiles cae-presets cae-sets">
        {outerSets.map(({ id, name, achievement }) => (
          <button
            key={id}
            className="cae-tile"
            type="button"
            data-choice={id}
            title={'Apply ' + name + ' ornaments'}
            aria-pressed={active === id}
            onClick={() => patch({ achievement: applyOuterSet(design, id).achievement })}
          >
            <GalleryPreview design={{ ...design, achievement }} />
            {active === id && (
              <i aria-hidden className="cae-preset-check">
                <Check size={14} />
              </i>
            )}
            <span>{name}</span>
          </button>
        ))}
      </div>
    </>
  );
}

export function FullArmsPanel({
  design,
  patch,
  area,
  slot,
  setSlot,
}: Props & { area: Area; slot?: Slot; setSlot: (value?: Slot) => void }) {
  const active = slot && areaFor(slot) === area ? slot : areas[area][0];
  return (
    <div className="cae-exterior">
      {active ? (
        <PartControls key={active} design={design} patch={patch} slot={active} setSlot={setSlot} />
      ) : (
        <>
          <ModeSwitch design={design} patch={patch} />
          <OuterSetGallery design={design} patch={patch} />
        </>
      )}
    </div>
  );
}
