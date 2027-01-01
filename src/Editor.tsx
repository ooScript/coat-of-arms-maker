/**
 * Geometric bands have their own layer controls and never replace the underlying partition.
 * Anatomy-based editor with a searchable part diagram, field groups and shared canvas and Layers selection, contextual controls for every part and reversible image tints.
 * Blank and prearranged starters share one unfiltered library, explicit Add/Replace actions and reversible removals.
 * Shares lazy gallery previews with Outer sets and reveals the first row on a phone pose choice. Embeds used images for portable downloads.
 * Uses one captured pointer per gesture, with shield coordinates for charges and root SVG coordinates for exterior parts and motto ribbons.
 * The shared supporter gallery follows the active figure, with the first empty position available for additions.
 * The top toolbar scales and pans the whole canvas independently of drawing coordinates, history and exports.
 * Restores library positions and zoom focus across edits. Keeps effective edits in undo history, protects starter drafts and scopes replacement to one selection.
 * Hosts can supply a starter, repository URL and
 * opt-in PNG callback. The standalone build renders and exports without a server. See README.md for the document and artwork boundaries.
 */
'use client';

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  ArrowLeftRight,
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  Crosshair,
  Download,
  Eye,
  EyeOff,
  FlipHorizontal2,
  FolderOpen,
  Github,
  GripVertical,
  Hand,
  Maximize2,
  Minimize2,
  Scan,
  Upload,
  ChevronLeft,
  ChevronRight,
  Minus,
  Moon,
  Pencil,
  Plus,
  Redo2,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';
import { Artwork, Charge, GalleryPreview, labelFor, type DragKind } from './Artwork';
import { dragRibbon, ribbonPosition, Ribbon, ribbons } from './Ribbons';
import {
  divisions,
  shields,
  ShieldArt,
  partitions,
  lines,
  furs,
  furColors,
  type OrdinaryLayer,
} from './heraldry';
import { catalogById, illustrations, browseCharges, type Medium } from './catalog';
import { isUpload, maxProjectBytes, readUpload, addUpload } from './uploads';
import {
  baseId,
  addOrdinary,
  editOrdinary,
  ordinaryColor,
  maxOrdinaries,
  clamp,
  layerOrder,
  layerTitles,
  mottoId,
  nameLimit,
  renameLayer,
  sameDesign,
  recordEdit,
  moveHistory,
  type Timeline,
  initialDesign,
  placeCharge,
  palettes,
  pairedFigures,
  placePair,
  parseDesign,
  presets,
  type Design,
  type Layer,
} from './model';
import { downloadFile, pngFromSvg, prepareArtwork } from './download';
import { artworkLicense } from '#editor-art';
import {
  duplicateMembers,
  groupFrame,
  groupLayers,
  memberIds,
  renameGroup,
  reorderMembers,
  setImageTint,
  transformMembers,
  ungroupLayers,
} from './groups';
import { FullArmsPanel, OrnamentControls, areaFor, areas } from './FullArmsPanel';
import { dragOrnament, OrnamentIcon } from './Ornaments';
import {
  chargeBounds,
  positions,
  removeOrnament,
  slotId,
  toShieldPoint,
  updatePiece,
  type Slot,
} from './achievement';
import {
  LibraryRail,
  choices,
  descriptions,
  fieldGroups,
  tinctures,
  type Tab,
  type FieldTab,
  type Destination,
} from './PartsLibrary';
import type { Area } from './achievement';
import './editor.css';

const pageSize = 36;
const themeKey = 'coat-of-arms:workspace-theme';
const templateGroups = ['All', 'Full arms', 'Detailed', 'Simple', 'Blank'] as const;
// Keep the same ordering in All as in each group. Full designs come first.
function templateGroup(d: Design) {
  if (d.achievement?.enabled) return 'Full arms';
  if (d.layers.length >= 4) return 'Detailed';
  return d.layers.length ? 'Simple' : 'Blank';
}
const starterGroups = templateGroups.map((value) => ({
  value,
  items:
    value === 'All'
      ? [...presets].sort(
          (a, b) => Number(!!b.design.achievement?.enabled) - Number(!!a.design.achievement?.enabled),
        )
      : presets.filter((p) => templateGroup(p.design) === value),
}));
const ribbonPairs = [
  ['Gold', '#FFE39B', '#352313'],
  ['Ivory', '#FFF5DC', '#17304B'],
  ['Navy', '#153455', '#FFF5D9'],
  ['Crimson', '#91233F', '#FFF5DC'],
  ['Forest', '#164D43', '#F6DF9A'],
  ['Ink', '#282739', '#F8EFFA'],
] as const;

export type EditorProps = {
  onStyleWithAI?: (png: Blob) => Promise<void>;
  sourceUrl?: string;
  initialPreset?: string;
  initialMotto?: string;
  initialSymbol?: string;
  initialPalette?: string;
};
const draftKey = 'coat-of-arms:design:v1';
const isArea = (tab: Tab): tab is Area => Object.hasOwn(areas, tab);
type Asset = { kind: 'template' | 'shape' | 'division' | 'symbol' | 'ordinary' | 'fur' | 'line'; id: string };
type DragTarget = { kind: DragKind; layer: Layer } | { kind: 'ornament'; slot: Slot } | { kind: 'motto' };
type DragState = DragTarget & {
  start: Design;
  latest: Design;
  x: number;
  y: number;
  pointer: number;
  touchStart?: { x: number; y: number };
};
const zoomLevels = [50, 60, 75, 90, 100, 110, 125, 150, 175, 200, 250];
const swatches = [
  '#172e4a',
  '#31598c',
  '#007774',
  '#255240',
  '#862836',
  '#ba4430',
  '#562e61',
  '#20232a',
  '#d6aa57',
  '#f2e4c4',
  '#d4dae2',
  '#ffffff',
];
const isImage = (layer: Layer) => illustrations.has(layer.symbol) || isUpload(layer.symbol);
const narrowScreen = () => window.matchMedia('(max-width: 960px)').matches;
// Limit coalescing to consecutive changes of the same field during a gesture.
const eventTime = () => performance.now();

function Tool({
  label,
  children,
  action,
  disabled,
}: {
  label: string;
  children: ReactNode;
  action: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className="cae-tool"
      title={label}
      aria-label={label}
      onClick={action}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

function LayerRow({
  id,
  label,
  children,
  select,
  editName,
  pressed,
  checked,
  toggle,
  visibility,
  group,
}: {
  id: string;
  label: string;
  children: ReactNode;
  select: (event: MouseEvent<HTMLButtonElement>) => void;
  editName: (id: string) => void;
  pressed: boolean;
  checked?: boolean;
  toggle?: () => void;
  visibility?: { visible: boolean; toggle: () => void; linked: boolean };
  group?: string;
}) {
  return (
    <div
      className="cae-layer-row"
      data-active={pressed}
      data-hidden={visibility && !visibility.visible}
      data-row={id}
      onContextMenu={(event) => {
        event.preventDefault();
        editName(id);
      }}
    >
      <button
        type="button"
        title={label}
        aria-pressed={pressed}
        onClick={select}
        onDoubleClick={() => editName(id)}
        onKeyDown={(e) => {
          if (e.key === 'F2') {
            e.preventDefault();
            e.stopPropagation();
            editName(id);
          }
        }}
      >
        {children}
        <span className="cae-layer-label">
          {label}
          {group && <small className="cae-group-label">{group}</small>}
        </span>
      </button>
      {toggle && (
        <label className="cae-layer-check">
          <input
            type="checkbox"
            aria-label={'Select ' + label + ' for grouping'}
            checked={checked}
            onChange={toggle}
          />
        </label>
      )}
      {visibility && (
        <Tool
          label={
            (visibility.visible ? 'Hide ' : 'Show ') + label + (visibility.linked ? ' (both sides)' : '')
          }
          action={visibility.toggle}
        >
          {visibility.visible ? <Eye /> : <EyeOff />}
        </Tool>
      )}
      <Tool label={'Rename ' + label} action={() => editName(id)}>
        <Pencil />
      </Tool>
    </div>
  );
}

// Native color inputs require six digits, including for legacy shorthand swatches.
const pickerColor = (value: string) => value.replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3');

function Tint({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (color: string) => void;
}) {
  const color = pickerColor(value);
  return (
    <label className="cae-tint">
      <span>{label}</span>
      <input
        type="color"
        aria-label={label}
        value={color}
        onChange={(event) => onChange(event.target.value)}
      />
      {color.toUpperCase()}
    </label>
  );
}

function Range({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="cae-range">
      <span>{label}</span>
      <input
        type="range"
        aria-label={label}
        value={value}
        min={min}
        max={max}
        onChange={(event) => onChange(+event.target.value)}
      />
      <output>
        {Math.round(value)}
        {label === 'Rotate' ? '°' : label === 'Width' ? '%' : ''}
      </output>
    </label>
  );
}

export default function CoatOfArmsEditor(props: EditorProps) {
  const { onStyleWithAI, sourceUrl } = props;
  const [track, setTrack] = useState<Timeline>(() => {
    // Initial layer IDs are local to this editor and must match server markup.
    // User edits, imported projects and later placements retain their normal IDs.
    const now = initialDesign(props);
    now.layers.forEach((layer, i) => {
      layer.id = 'starter-' + (i + 1);
    });
    return { past: [], now, future: [] };
  });
  const [selected, updateSelected] = useState(props.initialPreset === 'banner' ? mottoId : '');
  const [selection, setSelection] = useState<string[]>([]);
  const [renamingGroup, setRenamingGroup] = useState(false);
  const [tab, setTab] = useState<Tab>(props.initialPreset === 'banner' ? 'Motto' : 'Templates');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [family, setFamily] = useState('');
  const [showPairs, setShowPairs] = useState(false);
  const [fieldTab, setFieldTab] = useState<FieldTab>('Divisions');
  const [locate, setLocate] = useState<{ tab: Tab; choice: string; serial: number }>();
  const [uploadBusy, setUploadBusy] = useState(false);
  const uploadInput = useRef<HTMLInputElement>(null);
  const [shown, setShown] = useState(pageSize);
  const [medium, setMedium] = useState<Medium>('All');
  const [zoom, setZoom] = useState(100);
  const [expanded, setExpanded] = useState(false);
  const [panMode, setPanMode] = useState(false);
  const zoomIndex = zoomLevels.indexOf(zoom);
  const pan = useRef<{ id: number; x: number; y: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [draft, setDraft] = useState('Local draft');
  const [previous, setPrevious] = useState<Design | null>(null);
  const [over, setOver] = useState(false);
  const [replace, setReplace] = useState(false);
  const [category, setCategory] = useState<(typeof templateGroups)[number]>('All');
  const [dark, setDark] = useState(false);
  const [renameTarget, setRenameTarget] = useState('');
  const [nameError, setNameError] = useState('');
  const renameDialog = useRef<HTMLDialogElement>(null);
  const renameInput = useRef<HTMLInputElement>(null);
  const [ghost, setGhost] = useState<{ x: number; y: number; asset: Asset; name: string } | null>(null);
  const picking = useRef<{ x: number; y: number; id: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [ready, setReady] = useState(false);
  const art = useRef<SVGSVGElement>(null);
  const library = useRef<HTMLDivElement>(null);
  const offsets = useRef<Partial<Record<Tab, number>>>({});
  const viewport = useRef<HTMLDivElement>(null);
  const focusPoint = useRef({ x: 0.5, y: 0.5 });
  const inspector = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const drag = useRef<DragState | null>(null);
  const merge = useRef({ key: '', time: 0 });
  const startWithPreset = !!(
    props.initialPreset ||
    props.initialMotto ||
    props.initialPalette ||
    props.initialSymbol
  );
  function setSelected(id: string) {
    if (id !== selected) setReplace(false);
    updateSelected(id);
  }
  const design = track.now;
  const currentDocument = useRef(design);
  useEffect(() => {
    currentDocument.current = design;
  }, [design]);
  // Some mobile browsers pan even when an SVG group's touch-action is none.
  // Claim only touches that start on a charge, an ornament, the ribbon or a handle.
  useEffect(() => {
    const canvas = art.current;
    if (!canvas) return;
    function keepDrag(event: TouchEvent) {
      if (
        event.cancelable &&
        event.touches.length === 1 &&
        event.target instanceof Element &&
        event.target.closest('.cae-object, .cae-size')
      )
        event.preventDefault();
    }
    canvas.addEventListener('touchstart', keepDrag, { passive: false });
    return () => canvas.removeEventListener('touchstart', keepDrag);
  }, []);

  const names = layerTitles(design);
  const rows = layerOrder(design);
  const full = design.achievement?.enabled;
  const bounds = chargeBounds(design);
  const browsed = positions.find((key) => slotId(key) === selected);
  const slot = full ? browsed : undefined;
  const templates = starterGroups.find((g) => g.value === category)!.items;
  // Layer IDs are regenerated when applying a starter. Compare the design
  // itself so a highlight disappears after customization and returns on Undo.
  const activePreset = useMemo(
    () =>
      tab === 'Templates'
        ? presets.find(
            ({ design: candidate }) =>
              candidate.motto === design.motto &&
              candidate.shape === design.shape &&
              candidate.division === design.division &&
              sameDesign(design, { ...candidate, uploads: design.uploads }, true),
          )?.id
        : undefined,
    [design, tab],
  );
  const stack = design.ordinaries ?? [];
  const ordinary = stack.find((item) => item.id === selected);
  const previewBandColor = useMemo(
    () => (tab === 'Field' && fieldTab === 'Ordinaries' ? ordinaryColor(design) : design.trim),
    [tab, fieldTab, design],
  );
  const ordinaryIndex = stack.findIndex((item) => item.id === selected);
  const lineAvailable = partitions.some((p) => p.id === design.division);
  const fieldGroupInfo = fieldGroups.find((g) => g.name === fieldTab);
  const currentFieldItem = fieldGroupInfo?.items.find(
    (o) =>
      o.id ===
      (fieldTab === 'Lines'
        ? (design.line ?? 'straight')
        : fieldTab === 'Furs'
          ? design.fur
          : fieldTab === 'Ordinaries'
            ? ordinary?.kind
            : design.division),
  );
  const active = design.layers.find((item) => item.id === selected);
  const selectedMembers = memberIds(design, selected);
  const firstSelected = design.layers.findIndex((layer) => selectedMembers.includes(layer.id));
  const lastSelected = Math.max(
    -1,
    ...design.layers.map((layer, index) => (selectedMembers.includes(layer.id) ? index : -1)),
  );
  const entry = active && catalogById.get(active.symbol);
  const isPrint = active && isImage(active);
  const hasPrint = design.layers.some(isImage);
  const editing = design.layers.filter((layer) => selectedMembers.includes(layer.id));
  const vector = editing.find((layer) => !isImage(layer));
  const images = editing.filter(isImage);
  const tinted = images.find((layer) => layer.tint);
  const selectedTitle = active?.group ?? names.get(selected);

  useEffect(() => {
    let alive = true;
    queueMicrotask(() => {
      if (!alive) return;
      try {
        setDark(localStorage.getItem(themeKey) === 'dark');
        const stored = localStorage.getItem(draftKey);
        const restored = stored && parseDesign(stored);
        if (restored && startWithPreset && !sameDesign(restored, currentDocument.current, true))
          setPrevious(restored);
        else if (restored) setTrack({ past: [], now: restored, future: [] });
      } catch {
        setDraft('Local save unavailable');
      }
      setReady(true);
    });
    return () => {
      alive = false;
    };
  }, [startWithPreset]);

  useEffect(() => {
    if (!ready || previous || drag.current) return;
    try {
      localStorage.setItem(draftKey, JSON.stringify(design));
      queueMicrotask(() => setDraft('Saved locally'));
    } catch {
      queueMicrotask(() => setDraft('Save project to keep edits'));
    }
  }, [design, ready, previous]);

  function commit(next: Design, key = '', freshStarter = false) {
    if (freshStarter && sameDesign(design, next, true)) return;
    const updated = recordEdit(track, next, selected, previous);
    if (updated === track) return;
    const time = eventTime();
    const combine = !!key && merge.current.key === key && time - merge.current.time < 550;
    merge.current = { key, time };
    setTrack(combine ? { ...track, now: next, future: [] } : updated);
    setStatus('');
    setPrevious(null);
  }
  function patch(input: Partial<Design>, key = '') {
    commit({ ...design, ...input }, key);
  }
  function change(input: Partial<Layer>, key = '') {
    if (!active) return;
    commit(transformMembers(design, active.id, input), key && active.id + key);
  }
  function imageColor(tint?: string, continuous = false) {
    if (!active) return;
    const next = setImageTint(design, active.id, tint);
    if (next !== design) commit(next, continuous ? active.id + '-tint' : '');
  }
  function editName(id: string, asGroup = false) {
    const previousName = asGroup ? active?.group : names.get(id);
    const input = renameInput.current;
    if (!previousName || !input || drag.current) return;
    setRenameTarget(id);
    setRenamingGroup(asGroup);
    setNameError('');
    input.value = previousName;
    renameDialog.current?.showModal();
    input.focus();
    input.select();
  }
  function toggleTheme() {
    setDark(!dark);
    try {
      localStorage.setItem(themeKey, dark ? 'light' : 'dark');
    } catch {
      /* This appearance still works for the current session. */
    }
  }
  function travel(undo: boolean) {
    if (drag.current) return;
    merge.current.key = '';
    const destination = moveHistory(track, selected, undo);
    if (!destination) return;
    setReplace(false);
    setSelected(destination.selected);
    setSelection(memberIds(destination.history.now, destination.selected));
    setStatus('');
    setTrack(destination.history);
  }
  // Keep the current viewing center as the user steps through zoom levels.
  function rememberCenter() {
    const pane = viewport.current;
    if (pane) {
      focusPoint.current = {
        x: (pane.scrollLeft + pane.clientWidth / 2) / Math.max(1, pane.scrollWidth),
        y: (pane.scrollTop + pane.clientHeight / 2) / Math.max(1, pane.scrollHeight),
      };
    }
  }
  function zoomTo(value: number) {
    if (drag.current || pan.current || !zoomLevels.includes(value)) return;
    rememberCenter();
    if (value <= 100) setPanMode(false);
    setZoom(value);
  }
  function toggleWorkspace() {
    if (drag.current || pan.current) return;
    rememberCenter();
    setExpanded(!expanded);
    requestAnimationFrame(() => {
      const stage = viewport.current?.parentElement;
      if (stage && stage.getBoundingClientRect().bottom > window.innerHeight)
        stage.scrollIntoView({ block: 'nearest' });
    });
  }
  useLayoutEffect(() => {
    const pane = viewport.current;
    if (!pane) return;
    pane.scrollLeft = focusPoint.current.x * pane.scrollWidth - pane.clientWidth / 2;
    pane.scrollTop = focusPoint.current.y * pane.scrollHeight - pane.clientHeight / 2;
  }, [zoom, expanded]);

  // Remount controls at the top, but keep the user's place in long galleries.
  useLayoutEffect(() => {
    if (library.current) library.current.scrollTop = offsets.current[tab] ?? 0;
  }, [tab]);

  function canvasPoint(x: number, y: number) {
    const matrix = art.current?.getScreenCTM();
    return matrix ? new DOMPoint(x, y).matrixTransform(matrix.inverse()) : { x: 300, y: 274 };
  }
  function point(x: number, y: number) {
    const p = canvasPoint(x, y);
    return toShieldPoint(design, p.x, p.y);
  }
  function dropPoint(clientX: number, clientY: number) {
    const view = viewport.current?.getBoundingClientRect();
    if (!view || clientX < view.left || clientX > view.right || clientY < view.top || clientY > view.bottom)
      return;
    const p = canvasPoint(clientX, clientY);
    if (p.x >= 0 && p.x <= 600 && p.y >= 0 && p.y <= 660) return toShieldPoint(design, p.x, p.y);
  }
  function grab(event: PointerEvent<SVGElement>, target: DragTarget) {
    if (event.button !== 0 || drag.current || !art.current) return;
    event.stopPropagation();
    if (event.shiftKey && target.kind === 'move') {
      toggleSelection(target.layer.id);
      return;
    }
    art.current.focus({ preventScroll: true });
    art.current.setPointerCapture(event.pointerId);
    const project = 'layer' in target ? point : canvasPoint;
    const { x, y } = project(event.clientX, event.clientY);
    drag.current = {
      ...target,
      start: design,
      latest: design,
      x,
      y,
      pointer: event.pointerId,
      touchStart: event.pointerType === 'touch' ? { x: event.clientX, y: event.clientY } : undefined,
    };
    // A tap may reveal the inspector on release. Never scroll the page during capture.
    if (target.kind === 'motto') {
      selectPart(mottoId, narrowScreen() ? 'Layers' : 'Motto');
    } else if (target.kind === 'ornament') {
      selectPart(slotId(target.slot), narrowScreen() ? 'Layers' : areaFor(target.slot));
    } else {
      choose(target.layer.id);
    }
    setStatus('');
  }
  function move(event: PointerEvent<SVGSVGElement>) {
    const d = drag.current;
    if (!d || event.pointerId !== d.pointer) return;
    // A tap often contains a few pixels of finger motion. Do not create an
    // accidental position, size or rotation change while selecting a layer.
    if (d.touchStart) {
      if (Math.hypot(event.clientX - d.touchStart.x, event.clientY - d.touchStart.y) < 5) return;
      d.touchStart = undefined;
    }
    const next = dragPreview(d, event.clientX, event.clientY);
    d.latest = next;
    setTrack((old) => ({ ...old, now: next }));
  }
  function dragPreview(d: DragState, clientX: number, clientY: number) {
    if (!('layer' in d)) {
      const p = canvasPoint(clientX, clientY);
      return d.kind === 'motto'
        ? dragRibbon(d.start, p.x - d.x, p.y - d.y)
        : dragOrnament(d.start, d.slot, p.x - d.x, p.y - d.y);
    }
    const p = point(clientX, clientY);
    const { layer } = d;
    const pivot = groupFrame(d.start, layer);
    const angle = Math.atan2(p.y - pivot.y, p.x - pivot.x) - Math.atan2(d.y - pivot.y, d.x - pivot.x);
    const ratio =
      Math.hypot(p.x - pivot.x, p.y - pivot.y) / Math.max(1, Math.hypot(d.x - pivot.x, d.y - pivot.y));
    const values =
      d.kind === 'move'
        ? {
            x: Math.round(layer.x + p.x - d.x),
            y: Math.round(layer.y + p.y - d.y),
          }
        : d.kind === 'size'
          ? { size: clamp(Math.round(layer.size * ratio), 20, 480) }
          : { rotation: Math.round(layer.rotation + (angle * 180) / Math.PI) % 360 };
    // Returning to the grab point also restores subpixel group positions.
    return Math.hypot(p.x - d.x, p.y - d.y) < 0.5 ? d.start : transformMembers(d.start, layer.id, values);
  }
  function release(event: PointerEvent<SVGSVGElement>, cancel = false) {
    const d = drag.current;
    if (!d || event.pointerId !== d.pointer) return;
    drag.current = null;
    const id = d.kind === 'motto' ? mottoId : d.kind === 'ornament' ? slotId(d.slot) : d.layer.id;
    const changed = !cancel && !sameDesign(d.start, d.latest);
    if (changed) setPrevious(null);
    if (!cancel && event.pointerType === 'touch' && d.touchStart) showPhoneWorkspace();
    // Publish a fresh snapshot after pointer capture ends so autosave runs even
    // when the last pointer move already rendered the final coordinates.
    setTrack((old) =>
      changed
        ? recordEdit({ ...old, now: d.start }, { ...d.latest }, id, previous)
        : { ...old, now: d.start },
    );
    merge.current.key = '';
  }
  // The narrow Layers tab shares the desktop list. Restore a useful library on resize.
  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 960px)');
    function resize() {
      if (!narrow.matches && tab === 'Layers') {
        setTab(
          slot
            ? areaFor(slot)
            : ordinary
              ? 'Field'
              : active?.id
                ? 'Charges'
                : selected === mottoId
                  ? 'Motto'
                  : selected === baseId
                    ? 'Shield'
                    : 'Templates',
        );
      }
    }
    narrow.addEventListener('change', resize);
    return () => narrow.removeEventListener('change', resize);
  }, [tab, slot, active?.id, selected, ordinary]);

  // Keep the selected row in view without scrolling the page or the canvas.
  useEffect(() => {
    if (tab === 'Layers' && narrowScreen()) {
      if (selected) library.current?.scrollTo({ top: 0 });
      return;
    }
    const list = inspector.current?.querySelector('.cae-layer-list');
    const row = list?.querySelector('.cae-layer-row[data-active="true"]');
    if (!list) return;
    if (!row) {
      list.scrollTop = 0;
      return;
    }
    const bounds = list.getBoundingClientRect();
    const target = row.getBoundingClientRect();
    if (target.top < bounds.top) list.scrollTop += target.top - bounds.top;
    if (target.bottom > bounds.bottom) list.scrollTop += target.bottom - bounds.bottom;
  }, [selected, full, tab, firstSelected, rows.length, active?.id]);

  function showPhoneWorkspace() {
    if (expanded || !window.matchMedia('(max-width: 740px)').matches) return;
    // Only follow a deliberate tab/part choice, never an initial page load or a swipe.
    requestAnimationFrame(() => {
      const panel = library.current;
      const root = panel?.closest('.cae');
      if (!panel || !root || drag.current) return;
      const rect = root.getBoundingClientRect();
      if (rect.top < 0 || panel.getBoundingClientRect().bottom > window.innerHeight) {
        root.scrollIntoView({
          block: 'start',
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
      }
    });
  }
  function selectPart(id: string, target: Tab) {
    setSelected(id);
    setSelection([]);
    if (target === 'Supporters') setShowPairs(false);
    setTab(target);
    setReplace(false);
    if (target === tab) library.current?.scrollTo({ top: 0 });
  }
  // On small screens the Layers tab holds the same inspector above the list.
  function inspectPart(id: string, browser: Tab) {
    selectPart(id, narrowScreen() ? 'Layers' : browser);
    showPhoneWorkspace();
  }
  function inspectOrdinary(id: string) {
    setFieldTab('Ordinaries');
    inspectPart(id, 'Field');
  }
  function changeOrdinary(action: Parameters<typeof editOrdinary>[2], key = '') {
    if (!ordinary) return;
    commit(editOrdinary(design, ordinary.id, action), key && ordinary.id + key);
    if (action === 'remove') {
      setSelected('');
      setSelection([]);
    }
  }
  function inspectSlot(value: Slot) {
    setShowPairs(false);
    inspectPart(slotId(value), areaFor(value));
  }
  function editSlot(value?: Slot) {
    selectPart(value ? slotId(value) : '', value ? areaFor(value) : 'Outer sets');
  }
  function choose(layerId: string) {
    setSelected(layerId);
    setSelection(
      design.layers.some((layer) => layer.id === layerId) ? memberIds(design, layerId) : [layerId],
    );
    if (tab === 'Motto' || tab === 'Shield' || tab === 'Field' || isArea(tab))
      setTab(isUpload(design.layers.find((l) => l.id === layerId)?.symbol ?? '') ? 'Uploads' : 'Charges');
    if (narrowScreen()) {
      setTab('Layers');
      if (tab === 'Layers') library.current?.scrollTo({ top: 0 });
      if (!drag.current) showPhoneWorkspace();
    }
  }
  function insertCharge(project: Design, symbol: string, pos?: { x: number; y: number }) {
    const result = placeCharge(project, symbol, pos, replace ? active?.id : undefined);
    if (!result) {
      setStatus('Cannot add this image. Check your library and the 64-layer limit.');
      return;
    }
    if (result.design !== design) commit(result.design);
    setPanMode(false);
    setReplace(false);
    choose(result.id);
  }
  function add(asset: Asset, pos?: { x: number; y: number }) {
    if (asset.kind === 'template') {
      if (!presets.some((p) => p.id === asset.id)) return;
      const starter = initialDesign({ initialPreset: asset.id });
      commit(design.uploads?.length ? { ...starter, uploads: design.uploads } : starter, '', true);
      setSelected(asset.id === 'banner' ? mottoId : '');
      setSelection([]);
      zoomTo(100);
      resetLibrary();
      setTab(asset.id === 'banner' ? 'Motto' : starter.layers.length ? 'Templates' : 'Charges');
      showPhoneWorkspace();
    } else if (asset.kind === 'shape' && shields.some((s) => s.id === asset.id)) {
      patch({ shape: asset.id });
      setSelected(baseId);
      setSelection([]);
    } else if (asset.kind === 'division' && divisions.some((s) => s.id === asset.id)) {
      const next = { ...design, division: asset.id };
      if (!partitions.some((item) => item.id === asset.id)) delete next.line;
      commit(next);
      setSelected(baseId);
      setSelection([]);
    } else if (asset.kind === 'line' && lines.some((l) => l.id === asset.id)) {
      if (!lineAvailable && asset.id === 'straight') return;
      const next: Design = {
        ...design,
        division: lineAvailable ? design.division : 'per-fess',
        line: asset.id,
      };
      if (asset.id === 'straight') delete next.line;
      commit(next);
      setSelected(baseId);
      setSelection([]);
    } else if (asset.kind === 'fur') {
      const next = { ...design };
      if (asset.id === 'none') {
        delete next.fur;
        delete next.furColor;
        delete next.furBase;
      } else if (furs.some((f) => f.id === asset.id)) {
        next.fur = asset.id;
        [next.furBase, next.furColor] = furColors(asset.id);
      } else return;
      commit(next);
      setSelected(baseId);
      setSelection([]);
    } else if (asset.kind === 'ordinary') {
      const next = addOrdinary(design, asset.id);
      if (!next) {
        setStatus(
          'Up to ' + maxOrdinaries + ' geometric layers fit in a project. Remove one before adding another.',
        );
        return;
      }
      commit(next);
      const id = next.ordinaries!.at(-1)!.id;
      if (narrowScreen()) inspectOrdinary(id);
      else {
        setSelected(id);
        setSelection([]);
      }
    } else if (asset.kind === 'symbol') {
      insertCharge(design, asset.id, pos);
    }
  }
  function libraryMove(e: PointerEvent<HTMLButtonElement>, asset: Asset, name: string) {
    const entry = picking.current;
    if (!entry || entry.id !== e.pointerId) return;
    if (!entry.moved && Math.hypot(e.clientX - entry.x, e.clientY - entry.y) < 6) return;
    entry.moved = true;
    setOver(!!dropPoint(e.clientX, e.clientY));
    setGhost({ x: e.clientX, y: e.clientY, asset, name });
  }
  function libraryRelease(e: PointerEvent<HTMLButtonElement>, asset: Asset, cancel = false) {
    const entry = picking.current;
    if (!entry || entry.id !== e.pointerId) return;
    picking.current = null;
    setGhost(null);
    setOver(false);
    suppressClick.current = entry.moved;
    if (!entry.moved || cancel) return;
    const p = dropPoint(e.clientX, e.clientY);
    if (p) add(asset, p);
  }
  function toggleSelection(id: string) {
    const members = memberIds(design, id);
    setSelection((old) =>
      members.every((item) => old.includes(item))
        ? old.filter((item) => !members.includes(item))
        : [...new Set([...old, ...members])],
    );
  }
  const canGroup =
    new Set(
      design.layers.filter((l) => selection.includes(l.id)).map((l) => (l.group ? 'group:' + l.group : l.id)),
    ).size > 1;
  function makeGroup() {
    if (!canGroup) return;
    const next = groupLayers(design, selection);
    if (next === design) return;
    commit(next);
    setReplace(false);
    setSelected(selection[0]);
    setSelection(memberIds(next, selection[0]));
  }
  function breakGroup() {
    if (!active?.group) return;
    commit(ungroupLayers(design, active.group));
    setSelection([active.id]);
  }
  function removePart() {
    if (slot && design.achievement?.pieces[slot].visible) {
      patch({ achievement: removeOrnament(design.achievement, slot) });
    } else if (selected === mottoId && design.motto.trim()) {
      patch({ motto: '' });
    }
  }
  function remove() {
    if (!active) return;
    patch({ layers: design.layers.filter((item) => !selectedMembers.includes(item.id)) });
    setSelected('');
    setSelection([]);
  }
  function reorder(offset: number) {
    if (!active) return;
    const next = reorderMembers(design, active.id, offset);
    if (next !== design) commit(next);
  }
  function duplicate() {
    if (!active) return;
    const result = duplicateMembers(design, active.id);
    if (!result) {
      setStatus('Limit of 64 layers reached. Remove layers before duplicating.');
      return;
    }
    commit(result.design);
    setSelected(result.selected);
    setSelection(memberIds(result.design, result.selected));
  }
  async function exportArt(kind: 'png' | 'svg' | 'project' | 'style') {
    if (!art.current || busy) return;
    setBusy(true);
    setStatus('');
    dialog.current?.close();
    try {
      if (kind === 'project')
        downloadFile(new Blob([JSON.stringify(design)], { type: 'application/json' }), 'coat-of-arms.json');
      else {
        const svg = await prepareArtwork(art.current, illustrations);
        if (kind === 'svg') downloadFile(new Blob([svg], { type: 'image/svg+xml' }), 'coat-of-arms.svg');
        else {
          const blob = await pngFromSvg(svg);
          if (kind === 'style') await onStyleWithAI?.(blob);
          else downloadFile(blob, 'coat-of-arms.png');
        }
      }
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Export failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  async function importFile(input: HTMLInputElement) {
    const upload = input.files?.[0];
    input.value = '';
    if (!upload) return;
    try {
      const next = upload.size <= maxProjectBytes ? parseDesign(await upload.text()) : null;
      if (!next) throw Error();
      if (currentDocument.current !== design || drag.current) {
        setStatus('Your design changed. Open the project again to replace it.');
        return;
      }
      setStatus('');
      commit(next);
      resetLibrary();
      setSelected('');
      setSelection([]);
      zoomTo(100);
    } catch {
      setStatus('Could not open this project. Choose a JSON file saved by the editor.');
    }
  }
  async function insertImage(file?: File, pos?: { x: number; y: number }) {
    if (!file || uploadBusy) return;
    setUploadBusy(true);
    setStatus('');
    try {
      const image = await readUpload(file);
      if (currentDocument.current !== design || drag.current)
        throw new Error('Your design changed. Choose the image again to add it here.');
      insertCharge(addUpload(design, image), image.id, pos);
      setTab('Uploads');
      library.current?.scrollTo({ top: 0 });
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Could not open the image. Try a different file.');
    } finally {
      setUploadBusy(false);
    }
  }
  function tile(asset: Asset, name: string, body: ReactNode, checked = false) {
    return (
      <button
        key={asset.id}
        type="button"
        className="cae-tile"
        data-choice={asset.id}
        title={name}
        aria-label={name}
        aria-pressed={checked}
        draggable={false}
        onPointerDown={(e) => {
          suppressClick.current = false;
          if (e.button !== 0 || !e.isPrimary) return;
          if (e.pointerType === 'touch' && !(e.target as Element).closest('.cae-grip')) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          picking.current = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
        }}
        onPointerMove={(e) => libraryMove(e, asset, name)}
        onPointerUp={(e) => libraryRelease(e, asset)}
        onPointerCancel={(e) => libraryRelease(e, asset, true)}
        onLostPointerCapture={(e) => libraryRelease(e, asset, true)}
        onClick={(e) => {
          if (!suppressClick.current || !e.detail) add(asset);
          suppressClick.current = false;
        }}
      >
        {body}
        {asset.kind === 'symbol' && (
          <i aria-hidden className="cae-grip">
            <GripVertical size={15} />
          </i>
        )}
        {checked && asset.kind === 'template' && (
          <i aria-hidden className="cae-preset-check">
            <Check size={14} />
          </i>
        )}
        <span>{name}</span>
      </button>
    );
  }
  const { families, group, leaves, current, mixed, matches, colors, vectors, total } = useMemo(
    () => browseCharges(search, family, filter, medium),
    [search, family, filter, medium],
  );
  // On short phones a wrapped pose picker can fill the gallery. Move only
  // this panel, after a deliberate choice, keeping the species buttons in reach.
  const revealPose = useRef(false);
  useLayoutEffect(() => {
    if (!revealPose.current) return;
    revealPose.current = false;
    const panel = library.current;
    const first = panel?.querySelector('.cae-symbols .cae-tile');
    if (!panel || !first || !narrowScreen()) return;
    const overflow = first.getBoundingClientRect().bottom + 10 - panel.getBoundingClientRect().bottom;
    if (overflow > 0) panel.scrollTop += overflow;
  }, [search]);
  function viewFamily(value: string, subcategory = 'All') {
    setFamily(value);
    setFilter(subcategory);
    setMedium('All');
    setShown(pageSize);
    library.current?.scrollTo({ top: 0 });
  }
  // A new design must never inherit a previous search, media filter or scroll depth.
  // Switching tabs within a design still restores the last browsing position.
  function resetCharges() {
    setSearch('');
    setFamily('');
    setFilter('All');
    setMedium('All');
    setShown(pageSize);
    offsets.current.Charges = 0;
    if (tab === 'Charges') library.current?.scrollTo({ top: 0 });
  }
  function resetLibrary() {
    resetCharges();
    setReplace(false);
    setFieldTab('Divisions');
    setShowPairs(false);
    offsets.current.Uploads = 0;
    if (tab === 'Uploads') library.current?.scrollTo({ top: 0 });
  }
  // Browsing selects the matching mount but never installs an asset or alters undo history.
  function browse({ tab: title, choice, group: field, query }: Destination) {
    if (title === 'Layers') {
      setTab(title);
      setReplace(false);
      const panel = library.current;
      if (panel && tab === 'Layers') {
        const list = panel.querySelector('.cae-layers');
        if (list) panel.scrollTop += list.getBoundingClientRect().top - panel.getBoundingClientRect().top;
      }
    } else if (isArea(title)) {
      if (title === 'Supporters') {
        setShowPairs(false);
        const pieces = design.achievement?.pieces;
        const empty = full && pieces?.left.visible && !pieces.right.visible ? 'right' : 'left';
        editSlot(browsed === 'left' || browsed === 'right' ? browsed : empty);
      } else editSlot(areas[title][0]);
    } else if (title === 'Charges' || title === 'Uploads') {
      if (!active) setSelected('');
      setTab(title);
      setReplace(false);
      if (title === 'Charges' && (tab === title || query)) {
        resetCharges();
        if (query) setSearch(query);
      }
    } else {
      if (title === 'Field' && field) setFieldTab(field);
      if (title === 'Templates' && choice) {
        setCategory('All');
        offsets.current.Templates = 0;
      }
      selectPart(title === 'Motto' ? mottoId : title === 'Shield' || title === 'Field' ? baseId : '', title);
    }
    if (choice) setLocate((old) => ({ tab: title, choice, serial: (old?.serial ?? 0) + 1 }));
    showPhoneWorkspace();
  }

  // Remount a filtered ornament gallery before focusing a result outside the previous filter.
  useLayoutEffect(() => {
    const panel = library.current;
    if (!locate || !panel) return;
    const hit = Array.from(panel.querySelectorAll<HTMLElement>('[data-ornament],[data-choice]')).find(
      (item) => (item.dataset.ornament ?? item.dataset.choice) === locate.choice,
    );
    if (!hit) return;
    hit.focus({ preventScroll: true });
    panel.scrollTop +=
      hit.getBoundingClientRect().top -
      panel.getBoundingClientRect().top -
      (panel.clientHeight - hit.offsetHeight) / 2;
  }, [locate]);
  function openCharges(substitute: boolean) {
    resetCharges();
    setReplace(substitute);
    if (!active) setSelected('');
    setTab('Charges');
    showPhoneWorkspace();
  }
  const hiddenCount = full ? positions.filter((s) => !design.achievement!.pieces[s].visible).length : 0;
  const insertMode = active && !active.group && (
    <div className="cae-pair cae-placement" data-replacing={replace} role="group" aria-label="Place charge">
      <button aria-pressed={!replace} onClick={() => setReplace(false)}>
        Add new
      </button>
      <button aria-pressed={replace} onClick={() => setReplace(true)} title={'Replace ' + selectedTitle}>
        Replace
      </button>
    </div>
  );
  const ribbonPreview = (style = design.ribbon, text = 'MOTTO') => (
    <svg aria-hidden viewBox="0 520 600 140">
      <Ribbon style={style} color={design.ribbonColor} textColor={design.ribbonText} text={text} />
    </svg>
  );
  const layers = (
    <div className="cae-layers">
      <div className="cae-section">
        Layers{' '}
        <span className="cae-tally">
          {rows.length}
          {hiddenCount > 0 && <small>{hiddenCount} hidden</small>}
        </span>
        {(!active || active.group) && (
          <button type="button" className="cae-add-charge" onClick={() => openCharges(false)}>
            <Plus /> Add charge
          </button>
        )}
      </div>
      {(selection.length > 0 || active?.group) && (
        <div className="cae-group-actions">
          <button type="button" disabled={!canGroup} onClick={makeGroup}>
            Group{canGroup ? ' (' + selection.length + ')' : ''}
          </button>
          {active?.group && (
            <button type="button" onClick={breakGroup}>
              Ungroup
            </button>
          )}
          {selection.length > 0 && (
            <button type="button" onClick={() => setSelection([])}>
              Clear checks
            </button>
          )}
        </div>
      )}
      <div className="cae-layer-list">
        {rows.map((id) => {
          const common = { id, label: names.get(id)!, editName };
          if (id === mottoId)
            return (
              <LayerRow
                key={id}
                {...common}
                pressed={selected === id}
                select={() => inspectPart(mottoId, 'Motto')}
              >
                {ribbonPreview()}
              </LayerRow>
            );
          if (id === baseId)
            return (
              <LayerRow
                key={id}
                {...common}
                pressed={selected === id}
                select={() => inspectPart(baseId, 'Shield')}
              >
                <svg viewBox="0 0 600 600" aria-hidden>
                  <ShieldArt {...design} ordinaries={undefined} />
                </svg>
              </LayerRow>
            );
          const band = stack.find((item) => item.id === id);
          if (band)
            return (
              <LayerRow
                key={id}
                {...common}
                pressed={selected === id}
                select={() => inspectOrdinary(id)}
                visibility={{
                  visible: band.visible,
                  linked: false,
                  toggle: () => commit(editOrdinary(design, id, { visible: !band.visible })),
                }}
              >
                <svg viewBox="0 0 600 600" aria-hidden>
                  <ShieldArt
                    {...design}
                    division="plain"
                    line={undefined}
                    fur={undefined}
                    ordinaries={[{ ...band, visible: true }]}
                  />
                </svg>
              </LayerRow>
            );
          const mount = positions.find((key) => slotId(key) === id);
          const achievement = design.achievement;
          if (mount && achievement) {
            const piece = achievement.pieces[mount];
            const linked = achievement.linked && (mount === 'left' || mount === 'right');
            return (
              <LayerRow
                key={id}
                {...common}
                pressed={slot === mount}
                select={() => inspectSlot(mount)}
                visibility={{
                  visible: piece.visible,
                  linked,
                  toggle: () =>
                    patch({ achievement: updatePiece(achievement, mount, { visible: !piece.visible }) }),
                }}
              >
                <OrnamentIcon {...piece} slot={mount} />
              </LayerRow>
            );
          }
          const layer = design.layers.find((item) => item.id === id)!;
          return (
            <LayerRow
              key={id}
              {...common}
              select={(event) => (event.shiftKey ? toggleSelection(id) : choose(id))}
              pressed={selectedMembers.includes(id)}
              checked={selection.includes(id)}
              toggle={() => toggleSelection(id)}
              group={layer.group}
            >
              <svg viewBox="0 0 100 100" aria-hidden>
                <Charge id={layer.symbol} color={layer.color} tint={layer.tint} uploads={design.uploads} />
              </svg>
            </LayerRow>
          );
        })}
      </div>
      {design.layers.length > 1 && (
        <p className="cae-group-help">
          {active?.group ? 'Ungroup to edit a member.' : 'Check symbols or Shift-click to group.'}
        </p>
      )}
    </div>
  );
  const currentColor = design.furBase ?? design.field;
  const setFieldColor = (color: string, key = '') =>
    patch(design.fur ? { furBase: color } : { field: color }, key);
  const shieldControls = (
    <>
      <Tint label="Field" value={currentColor} onChange={(field) => setFieldColor(field, 'field')} />
      {design.fur && design.furColor && (
        <Tint label="Fur" value={design.furColor} onChange={(furColor) => patch({ furColor }, 'furColor')} />
      )}
      {design.division !== 'plain' && (
        <Tint
          label="Pattern"
          value={design.secondary}
          onChange={(secondary) => patch({ secondary }, 'secondary')}
        />
      )}
      {design.division.startsWith('per-pall') && (
        <Tint
          label="Third"
          value={design.tertiary ?? '#E7B541'}
          onChange={(tertiary) => patch({ tertiary }, 'third')}
        />
      )}
      <Tint label="Border" value={design.trim} onChange={(trim) => patch({ trim }, 'trim')} />
      <div className="cae-swatches">
        {swatches.map((color) => (
          <button
            style={{ background: color }}
            key={color}
            aria-label={'Set field to ' + color}
            aria-pressed={color.toLowerCase() === currentColor.toLowerCase()}
            onClick={() => setFieldColor(color)}
          />
        ))}
      </div>
    </>
  );
  // Choosing a style after clearing the canvas selection should highlight the ribbon again.
  function chooseRibbon(input: Partial<Design>) {
    setPanMode(false);
    setSelected(mottoId);
    setSelection([]);
    patch(input);
  }
  const banner = ribbonPosition(design);
  const ribbonControls = design.motto.trim() && (
    <>
      <Range
        label="Across"
        min={banner.minX}
        max={banner.maxX}
        value={banner.x}
        onChange={(x) => commit(dragRibbon(design, x - banner.x, 0), 'ribbon-x')}
      />
      <Range
        label="Height"
        min={banner.minY}
        max={banner.maxY}
        value={banner.y}
        onChange={(y) => commit(dragRibbon(design, 0, y - banner.y), 'ribbon-y')}
      />
      <button
        type="button"
        className="cae-reset-part"
        disabled={!design.ribbonX && !design.ribbonY}
        onClick={() => {
          const next = { ...design };
          delete next.ribbonX;
          delete next.ribbonY;
          commit(next);
        }}
      >
        <RotateCcw /> Reset position
      </button>
    </>
  );
  const mottoControl = (
    <label className="cae-motto">
      <span>{selected === mottoId ? 'Motto text' : names.get(mottoId)}</span>
      <input
        aria-label="Motto ribbon"
        maxLength={80}
        value={design.motto}
        onChange={(e) => patch({ motto: e.target.value }, 'text')}
        placeholder="Type your motto"
      />
      <small>Clear the text to hide the ribbon.</small>
    </label>
  );
  const ribbonColors = (
    <>
      <Tint
        label="Ribbon"
        value={design.ribbonColor ?? '#ffe39b'}
        onChange={(ribbonColor) => patch({ ribbonColor }, 'ribbonColor')}
      />
      <Tint
        label="Lettering"
        value={design.ribbonText ?? '#352313'}
        onChange={(ribbonText) => patch({ ribbonText }, 'ribbonText')}
      />
    </>
  );
  const ribbonPicker = (
    <>
      <div className="cae-section">
        Ribbon style <span>{ribbons.length}</span>
      </div>
      <div className="cae-ribbons">
        {ribbons.map(({ id, name }) => (
          <button
            type="button"
            key={id}
            data-choice={id}
            aria-pressed={(design.ribbon ?? 'classic') === id}
            onClick={() => chooseRibbon({ ribbon: id })}
          >
            {ribbonPreview(id)}
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div className="cae-section">Ribbon colors</div>
      <div className="cae-swatches cae-ribbon-colors">
        {ribbonPairs.map(([name, bg, ink]) => (
          <button
            type="button"
            key={name}
            title={name}
            aria-label={name + ' ribbon palette'}
            aria-pressed={
              (design.ribbonColor ?? '#FFE39B').toUpperCase() === bg &&
              (design.ribbonText ?? '#352313').toUpperCase() === ink
            }
            style={{ background: bg, color: ink }}
            onClick={() => chooseRibbon({ ribbonColor: bg, ribbonText: ink })}
          >
            A
          </button>
        ))}
      </div>
      <div className={selected === mottoId ? 'cae-small' : undefined}>
        {ribbonColors}
        {ribbonControls}
      </div>
    </>
  );
  const inspectorTitle = (
    <div className="cae-section">
      <button
        type="button"
        title={selectedTitle}
        aria-label={active?.group ? 'Rename selected group' : 'Rename selected layer'}
        className="cae-rename-active"
        onClick={() => editName(selected, !!active?.group)}
        onContextMenu={(event) => {
          event.preventDefault();
          editName(selected, !!active?.group);
        }}
      >
        <span className="cae-layer-label">{selectedTitle}</span>
        <Pencil />
      </button>
      <Tool
        label="Deselect"
        action={() => {
          setSelected('');
          setSelection([]);
        }}
      >
        <X />
      </Tool>
    </div>
  );
  const chargeControls = active && (
    <>
      <div className="cae-tools">
        <Tool
          label="Center"
          action={() => {
            const cx = editing.reduce((s, l) => s + l.x, 0) / editing.length;
            const cy = editing.reduce((s, l) => s + l.y, 0) / editing.length;
            change({ x: active.x + 300 - cx, y: active.y + 274 - cy });
          }}
        >
          <Crosshair />
        </Tool>
        <Tool label="Flip" action={() => change({ flip: !active.flip })}>
          <FlipHorizontal2 />
        </Tool>
        <Tool label="Duplicate" action={duplicate}>
          <Copy />
        </Tool>
        <Tool
          label="Bring forward"
          action={() => reorder(1)}
          disabled={lastSelected === design.layers.length - 1}
        >
          <ArrowUp />
        </Tool>
        <Tool label="Send backward" action={() => reorder(-1)} disabled={firstSelected <= 0}>
          <ArrowDown />
        </Tool>
        <Tool label={active.group ? 'Delete group' : 'Delete layer'} action={remove}>
          <Trash2 />
        </Tool>
      </div>
      {!active.group && (
        <div className="cae-charge-actions">
          <button type="button" onClick={() => openCharges(false)}>
            <Plus /> Add charge
          </button>
          <button type="button" onClick={() => openCharges(true)}>
            <ArrowLeftRight /> Replace charge
          </button>
        </div>
      )}
      {active.group && <p className="cae-group-help">Editing {selectedMembers.length} symbols together.</p>}
      {vector && (
        <Tint
          label={images.length ? 'Vector color' : 'Color'}
          value={vector.color}
          onChange={(color) => change({ color }, 'color')}
        />
      )}
      {images.length > 0 && (
        <div className="cae-image-color" role="group" aria-label="Image color">
          <span title="Tint the image or restore its original colors">Color</span>
          {['#31598c', '#91233f', '#007774', '#d6aa57'].map((color) => (
            <button
              key={color}
              type="button"
              style={{ background: color }}
              title={'Tint ' + color}
              aria-label={'Tint ' + color}
              aria-pressed={images.every((l) => l.tint?.toLowerCase() === color)}
              onClick={() => imageColor(color)}
            />
          ))}
          <label className="cae-custom-tint" title="Custom tint">
            <input
              type="color"
              aria-label="Custom tint"
              value={pickerColor(tinted?.tint ?? '#31598c')}
              onChange={(event) => imageColor(event.target.value, true)}
            />
          </label>
          <Tool label="Restore original colors" disabled={!tinted} action={() => imageColor()}>
            <RotateCcw />
          </Tool>
        </div>
      )}
      <Range
        label="Size"
        min={20}
        max={480}
        value={active.size}
        onChange={(size) => change({ size }, 'size')}
      />
      <Range
        label="Rotate"
        min={-360}
        max={360}
        value={active.rotation}
        onChange={(rotation) => change({ rotation }, 'rotation')}
      />
      <Range
        label="X"
        min={bounds.minX}
        max={bounds.maxX}
        value={active.x}
        onChange={(x) => change({ x }, 'x')}
      />
      <Range
        label="Y"
        min={bounds.minY}
        max={bounds.maxY}
        value={active.y}
        onChange={(y) => change({ y }, 'y')}
      />
      {isUpload(active.symbol) && <p className="cae-group-help">Uploaded image</p>}
      {entry && (
        <details className="cae-note">
          <summary>
            {labelFor(active.symbol)} · {isPrint ? 'Illustration' : 'Vector'}
          </summary>
          <p>{entry.note}</p>
          <a target="_blank" rel="noopener noreferrer" href={entry.source}>
            Heraldry reference ↗
          </a>
        </details>
      )}
    </>
  );
  const properties = selectedTitle && (
    <div
      className="cae-properties"
      key={selected}
      tabIndex={0}
      role="region"
      aria-label={selectedTitle + ' controls'}
    >
      {inspectorTitle}
      {active ? (
        chargeControls
      ) : ordinary ? (
        <>
          <div className="cae-tools">
            <Tool
              label={ordinary.visible ? 'Hide ordinary' : 'Show ordinary'}
              action={() => changeOrdinary({ visible: !ordinary.visible })}
            >
              {ordinary.visible ? <Eye /> : <EyeOff />}
            </Tool>
            <Tool
              label="Bring forward"
              disabled={ordinaryIndex === stack.length - 1}
              action={() => changeOrdinary('raise')}
            >
              <ArrowUp />
            </Tool>
            <Tool label="Send backward" disabled={ordinaryIndex === 0} action={() => changeOrdinary('lower')}>
              <ArrowDown />
            </Tool>
            <Tool label="Delete layer" action={() => changeOrdinary('remove')}>
              <Trash2 />
            </Tool>
          </div>
          <Tint
            label="Color"
            value={ordinary.color}
            onChange={(color) => changeOrdinary({ color }, 'color')}
          />
          <Range
            label="Width"
            value={ordinary.width}
            min={50}
            max={150}
            onChange={(width) => changeOrdinary({ width }, 'width')}
          />
          <div className="cae-swatches">
            {swatches.map((color) => (
              <button
                key={color}
                type="button"
                aria-label={'Set ordinary to ' + color}
                aria-pressed={ordinary.color === color}
                style={{ background: color }}
                onClick={() => changeOrdinary({ color })}
              />
            ))}
          </div>
          {tab === 'Layers' && (
            <button
              type="button"
              className="cae-replace"
              onClick={() => browse({ tab: 'Field', group: 'Ordinaries' })}
            >
              Add another ordinary
            </button>
          )}
          <p className="cae-group-help">Geometric layers fit the shield. They sit below the charges.</p>
        </>
      ) : slot ? (
        <>
          <OrnamentControls design={design} slot={slot} patch={patch} />
          {tab === 'Layers' && (
            <button className="cae-replace" onClick={() => editSlot(slot)}>
              Browse {areaFor(slot)}
            </button>
          )}
        </>
      ) : selected === baseId ? (
        <>
          {shieldControls}
          {tab === 'Layers' && (
            <>
              <button type="button" className="cae-replace" onClick={() => selectPart(baseId, 'Shield')}>
                Browse shield shapes
              </button>
              <button type="button" className="cae-replace" onClick={() => browse({ tab: 'Field' })}>
                Browse field designs
              </button>
            </>
          )}
        </>
      ) : selected === mottoId ? (
        <>
          {mottoControl}
          {!!design.motto.trim() && (
            <button type="button" className="cae-replace" onClick={removePart}>
              <Trash2 /> Remove ribbon
            </button>
          )}
          {ribbonColors}
          {ribbonControls}
          {tab === 'Layers' && (
            <button type="button" className="cae-style-ribbon" onClick={() => selectPart(mottoId, 'Motto')}>
              {ribbonPreview()} Style ribbon
            </button>
          )}
        </>
      ) : null}
    </div>
  );

  return (
    <section
      className="cae"
      data-theme={dark ? 'dark' : 'light'}
      aria-label="Coat of arms designer"
      onKeyDown={(event) => {
        const target = event.target as Element;
        if (
          drag.current ||
          event.nativeEvent.isComposing ||
          target.closest('textarea,select,dialog,[contenteditable]')
        )
          return;
        const input = target.closest('input');
        // Native text fields own their undo stack. Range and color controls don't.
        if (input && !['range', 'color', 'checkbox'].includes(input.type)) return;
        const key = event.key;
        const modified = event.ctrlKey || event.metaKey;
        const step = event.shiftKey ? 10 : 1;
        if (modified && key.toLowerCase() === 'z') travel(!event.shiftKey);
        else if (event.ctrlKey && key.toLowerCase() === 'y') travel(false);
        else if (input) return;
        else if (modified && key.toLowerCase() === 'g') {
          if (event.shiftKey) breakGroup();
          else makeGroup();
        } else if ((event.ctrlKey || event.metaKey) && key.toLowerCase() === 'd' && active) duplicate();
        else if (key === 'F2' && selectedTitle) editName(selected, !!active?.group);
        else if (key === 'Escape' && panMode) setPanMode(false);
        else if (key === 'Escape' && expanded) toggleWorkspace();
        else if (key === 'Escape') {
          setSelected('');
          setSelection([]);
        } else if (active && ['Delete', 'Backspace'].includes(key)) remove();
        else if (ordinary && ['Delete', 'Backspace'].includes(key)) changeOrdinary('remove');
        else if ((slot || selected === mottoId) && ['Delete', 'Backspace'].includes(key)) removePart();
        else if (
          selected === mottoId &&
          design.motto.trim() &&
          ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)
        ) {
          const x = key === 'ArrowLeft' ? -step : key === 'ArrowRight' ? step : 0;
          const y = key === 'ArrowUp' ? -step : key === 'ArrowDown' ? step : 0;
          commit(dragRibbon(design, x, y), 'ribbon-nudge');
        } else if (active && key === 'ArrowLeft') change({ x: active.x - step }, 'x');
        else if (active && key === 'ArrowRight') change({ x: active.x + step }, 'x');
        else if (active && key === 'ArrowUp') change({ y: active.y - step }, 'y');
        else if (active && key === 'ArrowDown') change({ y: active.y + step }, 'y');
        else return;
        event.preventDefault();
      }}
    >
      {ghost && (
        <div className="cae-ghost" aria-hidden style={{ left: ghost.x, top: ghost.y }}>
          {ghost.asset.kind === 'symbol' ? (
            <svg viewBox="0 0 100 100">
              <Charge id={ghost.asset.id} color="#efd29a" uploads={design.uploads} />
            </svg>
          ) : (
            ghost.name
          )}
        </div>
      )}
      <div className="cae-bar">
        <div className="cae-tools">
          <Tool label="Undo" disabled={!track.past.length} action={() => travel(true)}>
            <Undo2 />
          </Tool>
          <Tool label="Redo" disabled={!track.future.length} action={() => travel(false)}>
            <Redo2 />
          </Tool>
          <span className="cae-divider" />
          <Tool label="Open project" action={() => file.current?.click()}>
            <FolderOpen />
          </Tool>
          <input
            hidden
            ref={file}
            type="file"
            accept=".json,application/json"
            onChange={(e) => void importFile(e.currentTarget)}
          />
          <button
            className="cae-plain"
            aria-label="Start with a blank shield"
            onClick={() => {
              setCategory('All');
              offsets.current.Templates = 0;
              add({ kind: 'template', id: 'plain' });
            }}
          >
            <Plus /> Blank
          </button>
        </div>
        <span className="cae-saved">
          {!previous && draft === 'Saved locally' && <Check />}
          {previous ? 'Previewing a starter' : draft}
        </span>
        <Tool label={dark ? 'Switch to light workspace' : 'Switch to dark workspace'} action={toggleTheme}>
          {dark ? <Sun /> : <Moon />}
        </Tool>
        {onStyleWithAI && (
          <button
            className="cae-style"
            aria-label="Style with AI"
            title="Use a PNG copy in the AI generator. Generation may use credits."
            disabled={busy}
            onClick={() => void exportArt('style')}
          >
            <Sparkles /> <span>Style with AI</span>
          </button>
        )}
        <button className="cae-primary" disabled={busy} onClick={() => dialog.current?.showModal()}>
          <Download />
          {busy ? 'Preparing…' : 'Download'}
          <ChevronDown />
        </button>
      </div>
      {previous && (
        <div className="cae-message">
          Editing this starter replaces your draft.{' '}
          <button
            onClick={() => {
              commit(previous);
              setSelected('');
              setSelection([]);
            }}
          >
            Resume draft
          </button>
        </div>
      )}
      {status && (
        <div className="cae-message" role="alert">
          {status}
          <Tool label="Dismiss" action={() => setStatus('')}>
            <X />
          </Tool>
        </div>
      )}
      <div className={expanded ? 'cae-grid cae-expanded' : 'cae-grid'}>
        <LibraryRail tab={tab} count={rows.length} browse={browse} />
        <div
          ref={library}
          className="cae-library"
          key={tab}
          onScroll={(event) => {
            if (tab === 'Charges' || tab === 'Templates' || tab === 'Uploads')
              offsets.current[tab] = event.currentTarget.scrollTop;
            const panel = event.currentTarget;
            // Scrolling reaches the whole catalogue. Keep the explicit button for keyboard users.
            if (
              tab === 'Charges' &&
              shown < matches.length &&
              panel.scrollTop > 0 &&
              panel.scrollHeight - panel.scrollTop - panel.clientHeight < 100
            )
              setShown(Math.min(matches.length, shown + pageSize));
          }}
        >
          {tab !== 'Layers' && (
            <div
              className={
                'cae-library-heading' + (tab === 'Templates' || tab === 'Uploads' ? ' cae-brief' : '')
              }
            >
              <div>
                {tab}
                <span>
                  {tab === 'Templates'
                    ? templates.length
                    : tab === 'Charges'
                      ? matches.length
                      : tab === 'Uploads'
                        ? (design.uploads?.length ?? 0) + ' / 12'
                        : tab === 'Supporters' && showPairs
                          ? pairedFigures.length
                          : tab === 'Field'
                            ? (fieldGroupInfo?.items.length ?? tinctures.length)
                            : choices(tab).length}
                </span>
              </div>
              {tab !== 'Templates' && tab !== 'Uploads' && tab !== 'Outer sets' && (
                <p>
                  {tab === 'Supporters' && showPairs
                    ? 'Matching animals inside the shield.'
                    : descriptions[tab]}
                </p>
              )}
            </div>
          )}
          {tab === 'Supporters' && (
            <div className="cae-pair cae-side-mode" role="group" aria-label="Figure placement">
              <button type="button" aria-pressed={!showPairs} onClick={() => setShowPairs(false)}>
                Outside shield
              </button>
              <button type="button" aria-pressed={showPairs} onClick={() => setShowPairs(true)}>
                Shield pairs
              </button>
            </div>
          )}
          {tab === 'Supporters' && showPairs && (
            <>
              <p className="cae-field-note">
                Add both animals from a template to the shield. Each gets its own editable layer.
              </p>
              <div className="cae-tiles cae-presets cae-figure-pairs">
                {pairedFigures.map(({ id, name, pair }) => (
                  <button
                    className="cae-tile"
                    type="button"
                    key={id}
                    aria-label={'Add pair from ' + name}
                    onClick={() => {
                      const next = placePair(design, id);
                      if (!next) {
                        setStatus(
                          'A pair needs two free layers. Remove figures to stay within the limit of 64.',
                        );
                        return;
                      }
                      commit(next);
                      const last = next.layers.at(-1)!;
                      setSelected(last.id);
                      setSelection([]);
                      setPanMode(false);
                      if (narrowScreen()) setTab('Layers');
                    }}
                  >
                    <svg viewBox="0 0 210 105" aria-hidden>
                      {pair.map((figure, index) => (
                        <g
                          key={figure.id}
                          transform={
                            'translate(' +
                            (index * 106 + (figure.flip ? 102 : 2)) +
                            ' 3) scale(' +
                            (figure.flip ? -1 : 1) +
                            ' 1)'
                          }
                        >
                          <Charge id={figure.symbol} color={figure.color} />
                        </g>
                      ))}
                    </svg>
                    <span>{name}</span>
                  </button>
                ))}
              </div>
            </>
          )}
          {isArea(tab) && !(tab === 'Supporters' && showPairs) && (
            <FullArmsPanel
              key={locate?.tab === tab ? locate.serial : 0}
              design={design}
              patch={(change, key) => {
                setPanMode(false);
                if (
                  (!browsed || areaFor(browsed) !== tab) &&
                  tab !== 'Outer sets' &&
                  change.achievement?.enabled
                )
                  setSelected(slotId(areas[tab][0]));
                patch(change, key);
              }}
              area={tab}
              slot={browsed}
              setSlot={editSlot}
            />
          )}
          {tab === 'Templates' && (
            <>
              <div className="cae-pair cae-template-groups" role="group" aria-label="Filter templates">
                {starterGroups.map(({ value, items }) => (
                  <button
                    key={value}
                    aria-pressed={category === value}
                    onClick={() => {
                      setCategory(value);
                      library.current?.scrollTo({ top: 0 });
                    }}
                  >
                    {value} <small>{items.length}</small>
                  </button>
                ))}
              </div>
              <div className="cae-tiles cae-presets">
                {templates.map((p) =>
                  tile(
                    { kind: 'template', id: p.id },
                    p.name,
                    <GalleryPreview design={p.design} />,
                    p.id === activePreset,
                  ),
                )}
              </div>
            </>
          )}
          {tab === 'Uploads' && (
            <>
              {insertMode}
              <input
                ref={uploadInput}
                type="file"
                hidden
                accept="image/png,image/jpeg,image/webp"
                aria-label="Choose an image"
                onChange={(event) => {
                  const image = event.target.files?.[0];
                  event.target.value = '';
                  void insertImage(image);
                }}
              />
              <button
                type="button"
                className="cae-import-image"
                disabled={uploadBusy}
                onClick={() => uploadInput.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  void insertImage(e.dataTransfer.files[0]);
                }}
              >
                <Upload />
                <strong>{uploadBusy ? 'Preparing…' : 'Add your image'}</strong>
                <span>Drop or choose PNG, JPEG or WebP</span>
                <span>Up to 8 MB · transparency supported</span>
              </button>
              <p className="cae-caption">
                Images stay in your browser. Project downloads include all images below, even unused ones.
              </p>
              {!!design.uploads?.length && (
                <>
                  <div className="cae-section">
                    Project images <span>{design.uploads.length} / 12</span>
                  </div>
                  <div className="cae-tiles cae-symbols cae-my-images">
                    {design.uploads.map((item) => {
                      const uses = design.layers.filter((l) => l.symbol === item.id).length;
                      return (
                        <div key={item.id}>
                          {tile(
                            { kind: 'symbol', id: item.id },
                            item.name,
                            <svg viewBox="0 0 100 100" aria-hidden>
                              <Charge id={item.id} color="" uploads={design.uploads} />
                            </svg>,
                            active?.symbol === item.id,
                          )}
                          {uses ? (
                            <small>
                              {uses} {uses === 1 ? 'layer' : 'layers'}
                            </small>
                          ) : (
                            <button
                              type="button"
                              className="cae-remove-upload"
                              aria-label={'Remove ' + item.name + ' from project'}
                              onClick={() =>
                                patch({ uploads: design.uploads?.filter((u) => u.id !== item.id) })
                              }
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <p className="cae-caption">Delete an image’s layers to remove it from the project.</p>
                </>
              )}
            </>
          )}
          {tab === 'Charges' && (
            <>
              {insertMode}
              <div className="cae-find">
                <label className="cae-search">
                  <Search />
                  <input
                    type="search"
                    aria-label="Search charges"
                    value={search}
                    placeholder="Search charges"
                    onChange={(e) => {
                      setSearch(e.target.value);
                      viewFamily('');
                    }}
                  />
                </label>
                <button
                  type="button"
                  className="cae-all-charges"
                  title="Clear filters and return to all categories"
                  onClick={resetCharges}
                >
                  <ArrowUp /> All {catalogById.size}
                </button>
              </div>
              {!group && !search.trim() && (
                <div className="cae-families" role="group" aria-label="Charge categories">
                  {families.map((g) => (
                    <button key={g.title} type="button" onClick={() => viewFamily(g.title)}>
                      <svg viewBox="-3 -3 106 106" aria-hidden>
                        <Charge id={g.icon} color="#f5c458" />
                      </svg>
                      <span>{g.title}</span>
                      <small>{g.count}</small>
                    </button>
                  ))}
                </div>
              )}
              {group && (
                <>
                  <div className="cae-category-heading">
                    <button type="button" onClick={resetCharges}>
                      <ChevronLeft />
                      All categories
                    </button>
                    <strong>{group.title}</strong>
                  </div>
                  {leaves.length > 1 && (
                    <div role="group" aria-label={group.title + ' categories'} className="cae-subcategories">
                      {[{ name: 'All', count: total }, ...leaves].map((g) => (
                        <button
                          key={g.name}
                          type="button"
                          aria-pressed={current === g.name}
                          onClick={() => viewFamily(group.title, g.name)}
                        >
                          {g.name}
                          <small>{g.count}</small>
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
              {group &&
                (group.title === 'Animals' || group.title === 'Mythical') &&
                (!search.trim() || search.endsWith(' poses')) && (
                  <div className="cae-subcategories cae-poses" role="group" aria-label="Animal poses">
                    {(group.title === 'Mythical'
                      ? ['Griffin', 'Dragon']
                      : ['Lion', 'Eagle', 'Stag', 'Horse', 'Wolf', 'Bear']
                    ).map((animal) => (
                      <button
                        type="button"
                        key={animal}
                        aria-pressed={search === animal.toLowerCase() + ' poses'}
                        onClick={() => {
                          const query = animal.toLowerCase() + ' poses';
                          revealPose.current = search !== query;
                          setSearch(search === query ? '' : query);
                          viewFamily(group.title);
                        }}
                      >
                        {animal} poses
                      </button>
                    ))}
                  </div>
                )}
              {mixed && (
                <div className="cae-pair cae-medium" role="group" aria-label="Artwork type">
                  {(['All', 'Color', 'Vector'] as const).map((m) => (
                    <button
                      type="button"
                      key={m}
                      aria-pressed={medium === m}
                      onClick={() => {
                        setMedium(m);
                        setShown(pageSize);
                      }}
                    >
                      {m === 'All' ? 'All' : m === 'Color' ? 'Color ' + colors : 'Vector ' + vectors}
                    </button>
                  ))}
                </div>
              )}
              <div className="cae-count" role="status">
                {matches.length} {matches.length === 1 ? 'charge' : 'charges'} ·{' '}
                {mixed && medium === 'All'
                  ? 'all styles'
                  : !matches.length
                    ? 'try another name'
                    : medium === 'Vector' || !colors
                      ? 'recolorable'
                      : 'full color'}
              </div>
              {!matches.length && (
                <button
                  type="button"
                  className="cae-replace"
                  onClick={() => {
                    setSearch('');
                    viewFamily('');
                  }}
                >
                  Clear search and filters
                </button>
              )}
              <div className="cae-tiles cae-symbols">
                {matches
                  .slice(0, shown)
                  .map((s) =>
                    tile(
                      { kind: 'symbol', id: s.id },
                      s.name,
                      <GalleryPreview symbol={s.id} eager={matches.length <= 8} />,
                      s.id === active?.symbol,
                    ),
                  )}
              </div>
              {shown < matches.length && (
                <button className="cae-replace" onClick={() => setShown((count) => count + pageSize)}>
                  Show {Math.min(pageSize, matches.length - shown)} more
                </button>
              )}
            </>
          )}
          {tab === 'Field' && (
            <>
              <div className="cae-field-nav" role="group" aria-label="Field options">
                {([...fieldGroups.map((g) => g.name), 'Tinctures'] as const).map((value) => (
                  <button
                    type="button"
                    key={value}
                    aria-pressed={fieldTab === value}
                    onClick={() => {
                      setFieldTab(value);
                      if (value !== 'Ordinaries') setSelected(baseId);
                    }}
                  >
                    {value === 'Lines' ? 'Lines of division' : value}
                  </button>
                ))}
              </div>
              {fieldTab !== 'Tinctures' && (
                <>
                  <p className="cae-field-note">
                    {fieldTab === 'Lines' && !lineAvailable
                      ? 'A shaped line starts a Per fess division. Choose a division first to use a different layout.'
                      : fieldGroupInfo?.hint}
                  </p>
                  <div className="cae-current-field">
                    {fieldTab === 'Ordinaries' ? (
                      <span>
                        {stack.length} of {maxOrdinaries} layers · Tap to add
                      </span>
                    ) : fieldTab === 'Furs' ? (
                      <>
                        <span>{currentFieldItem?.name ?? 'No fur'}</span>
                        <button
                          type="button"
                          disabled={!design.fur}
                          onClick={() => add({ kind: 'fur', id: 'none' })}
                        >
                          Remove fur
                        </button>
                      </>
                    ) : (
                      <>
                        <span>
                          {divisions.find((item) => item.id === design.division)?.name}
                          {design.line ? ' · ' + lines.find((item) => item.id === design.line)?.name : ''}
                        </span>
                        {fieldTab === 'Lines' ? (
                          <button type="button" onClick={() => setFieldTab('Divisions')}>
                            Change layout
                          </button>
                        ) : (
                          <button
                            type="button"
                            data-choice="plain"
                            disabled={design.division === 'plain'}
                            onClick={() => add({ kind: 'division', id: 'plain' })}
                          >
                            Use plain
                          </button>
                        )}
                      </>
                    )}
                  </div>
                  {currentFieldItem && (
                    <details className="cae-note cae-field-about" key={currentFieldItem.id}>
                      <summary>About {currentFieldItem.name}</summary>
                      <p>{currentFieldItem.note}</p>
                      <a href={currentFieldItem.source} target="_blank" rel="noopener noreferrer">
                        Heraldry reference ↗
                      </a>
                    </details>
                  )}
                </>
              )}
            </>
          )}
          {(tab === 'Shield' || (tab === 'Field' && fieldGroupInfo)) && (
            <div className="cae-tiles cae-field-tiles">
              {(tab === 'Shield' ? shields : fieldGroupInfo!.items).map((item) => {
                const kind: Asset['kind'] =
                  tab === 'Shield'
                    ? 'shape'
                    : fieldTab === 'Lines'
                      ? 'line'
                      : fieldTab === 'Ordinaries'
                        ? 'ordinary'
                        : fieldTab === 'Furs'
                          ? 'fur'
                          : 'division';
                const sample: Design = { ...design, ordinaries: undefined };
                let checked = item.id === currentFieldItem?.id;
                if (kind === 'shape') {
                  sample.shape = item.id;
                  sample.ordinaries = design.ordinaries;
                  checked = item.id === design.shape;
                } else if (kind === 'ordinary') {
                  const band: OrdinaryLayer = {
                    id: 'sample',
                    kind: item.id,
                    color: previewBandColor,
                    visible: true,
                    width: 100,
                  };
                  sample.ordinaries = [band];
                  checked = stack.some((o) => o.kind === item.id && o.visible);
                } else if (kind === 'fur') {
                  sample.fur = item.id;
                  [sample.furBase, sample.furColor] = furColors(item.id);
                  sample.division = 'plain';
                } else if (kind === 'line') {
                  sample.division = lineAvailable ? design.division : 'per-fess';
                  sample.line = item.id;
                } else sample.division = item.id;
                return tile(
                  { kind, id: item.id },
                  item.name,
                  <svg viewBox="20 20 560 560" aria-hidden>
                    <ShieldArt {...sample} />
                  </svg>,
                  checked,
                );
              })}
            </div>
          )}
          {tab === 'Shield' && (
            <button className="cae-field-link" type="button" onClick={() => browse({ tab: 'Field' })}>
              Field designs & colors <ChevronRight />
            </button>
          )}
          {tab === 'Field' && fieldTab === 'Tinctures' && (
            <>
              <div className={selected === baseId || (!full && !selected) ? 'cae-small' : undefined}>
                {shieldControls}
              </div>
              <div className="cae-section">Field color</div>
              <div className="cae-tinctures" role="group" aria-label="Heraldic field colors">
                {tinctures.map(([name, color, hex]) => (
                  <button
                    key={name}
                    type="button"
                    data-choice={name}
                    aria-pressed={currentColor.toLowerCase() === hex.toLowerCase()}
                    onClick={() => {
                      setFieldColor(hex);
                      setSelected(baseId);
                      setSelection([]);
                    }}
                  >
                    <i style={{ background: hex }} />
                    <span>
                      {name}
                      <small>{color}</small>
                    </span>
                  </button>
                ))}
              </div>
              <div className="cae-section">Color palettes</div>
              <div className="cae-palettes">
                {palettes.map(({ id, name, field, secondary, trim }) => (
                  <button
                    key={id}
                    aria-pressed={
                      field === currentColor && secondary === design.secondary && trim === design.trim
                    }
                    onClick={() => {
                      patch(design.fur ? { furBase: field, secondary, trim } : { field, secondary, trim });
                      setSelected(baseId);
                      setSelection([]);
                    }}
                  >
                    <span>{name}</span>
                    {[field, secondary, trim].map((c, i) => (
                      <i key={i} style={{ background: c }} />
                    ))}
                  </button>
                ))}
              </div>
            </>
          )}
          {tab === 'Motto' && (
            <>
              <div className={selected === mottoId ? 'cae-small' : undefined}>{mottoControl}</div>
              {ribbonPicker}
              <div className="cae-section">Try a motto</div>
              {[
                'FORTIS ET FIDELIS',
                'IN UNITY, STRENGTH',
                'SEEK THE LIGHT',
                'PER ASPERA AD ASTRA',
                'ONE HEART, ONE HOME',
              ].map((text) => (
                <button className="cae-suggestion" key={text} onClick={() => chooseRibbon({ motto: text })}>
                  {text}
                </button>
              ))}
            </>
          )}
          {tab === 'Layers' && (
            <>
              {properties}
              {layers}
            </>
          )}
        </div>
        <div
          className={'cae-stage' + (over ? ' cae-over' : '')}
          onDragOver={(e) => {
            if (e.dataTransfer.types.includes('Files')) {
              e.preventDefault();
              setOver(true);
            }
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false);
          }}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            const p = point(e.clientX, e.clientY);
            void insertImage(e.dataTransfer.files[0], p);
          }}
        >
          <div className="cae-zoom" role="group" aria-label="Canvas view">
            <Tool
              label="Zoom out"
              disabled={zoomIndex === 0}
              action={() => zoomTo(zoomLevels[zoomIndex - 1])}
            >
              <Minus />
            </Tool>
            <label className="cae-zoom-level">
              <select aria-label="Canvas zoom" value={zoom} onChange={(e) => zoomTo(Number(e.target.value))}>
                {zoomLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}%
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden />
            </label>
            <Tool
              label="Zoom in"
              disabled={zoomIndex === zoomLevels.length - 1}
              action={() => zoomTo(zoomLevels[zoomIndex + 1])}
            >
              <Plus />
            </Tool>
            <span className="cae-divider" />
            <button type="button" aria-label="Fit design" title="Fit design" onClick={() => zoomTo(100)}>
              <Scan /> Fit
            </button>
            <button
              type="button"
              className="cae-tool"
              aria-label="Pan canvas"
              title={panMode ? 'Return to editing' : zoom > 100 ? 'Pan canvas' : 'Zoom in to pan'}
              aria-pressed={panMode}
              disabled={zoom <= 100}
              onClick={() => setPanMode(!panMode)}
            >
              <Hand />
            </button>
            <Tool label={expanded ? 'Exit expanded view' : 'Expand canvas'} action={toggleWorkspace}>
              {expanded ? <Minimize2 /> : <Maximize2 />}
            </Tool>
          </div>
          <div
            className={panMode ? 'cae-viewport cae-pan' : 'cae-viewport'}
            ref={viewport}
            onPointerDown={(event) => {
              if (!panMode || event.button !== 0 || pan.current) return;
              const pane = event.currentTarget;
              pane.setPointerCapture(event.pointerId);
              pan.current = {
                id: event.pointerId,
                x: pane.scrollLeft + event.clientX,
                y: pane.scrollTop + event.clientY,
              };
            }}
            onPointerMove={(event) => {
              const start = pan.current;
              if (!start || start.id !== event.pointerId) return;
              event.currentTarget.scrollLeft = start.x - event.clientX;
              event.currentTarget.scrollTop = start.y - event.clientY;
            }}
            onLostPointerCapture={(event) => {
              if (pan.current?.id === event.pointerId) pan.current = null;
            }}
          >
            <svg
              className="cae-art"
              viewBox="0 0 600 660"
              tabIndex={0}
              ref={art}
              style={{ width: `calc(min(100cqw, 100cqh * 10 / 11) * ${zoom / 100})` }}
              aria-label="Editable coat of arms"
              role="group"
              onContextMenu={(e) => {
                const id = (e.target as SVGElement).closest('[data-layer]')?.getAttribute('data-layer');
                if (id) {
                  e.preventDefault();
                  editName(id);
                }
              }}
              onPointerMove={move}
              onPointerUp={(e) => release(e)}
              onPointerCancel={(e) => release(e, true)}
              onLostPointerCapture={(e) => {
                if (drag.current) release(e, true);
              }}
              onPointerDown={(e) => {
                if (e.target === e.currentTarget) {
                  setSelected('');
                  setSelection([]);
                }
              }}
            >
              <Artwork
                design={design}
                selected={selected}
                selectionIds={selection}
                grabSlot={(event, slot) => grab(event, { kind: 'ornament', slot })}
                grab={(event, layer, kind) => grab(event, { layer, kind })}
                selectField={() => inspectPart(baseId, 'Shield')}
                selectOrdinary={inspectOrdinary}
                grabMotto={(event) => grab(event, { kind: 'motto' })}
              />
            </svg>
          </div>
        </div>
        <aside className="cae-inspector" ref={inspector} aria-label="Design layers">
          {properties}
          {layers}
          {!properties && !full && (
            <div className="cae-properties">
              <div className="cae-section">{names.get(baseId)} colors</div>
              {shieldControls}
              {tab !== 'Motto' && (
                <>
                  {mottoControl}
                  <button
                    type="button"
                    className="cae-style-ribbon"
                    onClick={() => selectPart(mottoId, 'Motto')}
                  >
                    {ribbonPreview()} Style ribbon
                  </button>
                </>
              )}
            </div>
          )}
        </aside>
      </div>
      <div className="cae-foot">
        <span>
          {zoom > 100
            ? panMode
              ? 'Drag to pan · Tap the hand again to edit'
              : 'Use the hand to pan · Fit shows the whole design'
            : active
              ? 'Drag to move · Square to resize · Circle to rotate'
              : full
                ? 'Select a part on the canvas or in Layers to edit it.'
                : 'Choose a template or drag a charge onto your shield.'}
        </span>
        {sourceUrl && (
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
            <Github /> View on GitHub
          </a>
        )}
      </div>
      <dialog
        className="cae-dialog"
        ref={renameDialog}
        aria-label={renamingGroup ? 'Rename group' : 'Rename layer'}
      >
        <form
          className="cae-rename-form"
          onSubmit={(event) => {
            event.preventDefault();
            const value = renameInput.current?.value ?? '';
            const next =
              renamingGroup && active?.group
                ? renameGroup(design, active.group, value)
                : renameLayer(design, renameTarget, value);
            if (!next) {
              setNameError(
                renamingGroup
                  ? 'Enter a unique group name.'
                  : value.trim()
                    ? 'Choose a different name for this layer.'
                    : 'Enter a layer name.',
              );
              renameInput.current?.focus();
              return;
            }
            if (next !== design) commit(next);
            renameDialog.current?.close();
          }}
        >
          <label>
            {renamingGroup ? 'Rename group' : 'Rename layer'}
            <input
              ref={renameInput}
              aria-label={renamingGroup ? 'Group name' : 'Layer name'}
              maxLength={nameLimit}
              aria-invalid={!!nameError}
              aria-describedby={nameError ? 'cae-name-error' : undefined}
              onChange={() => setNameError('')}
            />
          </label>
          {nameError && (
            <p id="cae-name-error" role="alert">
              {nameError}
            </p>
          )}
          <div>
            <button type="button" onClick={() => renameDialog.current?.close()}>
              Cancel
            </button>
            <button type="submit" className="cae-primary">
              Save name
            </button>
          </div>
        </form>
      </dialog>
      <dialog className="cae-dialog" ref={dialog} aria-label="Download design">
        <div className="cae-section">
          Download design
          <Tool label="Close" action={() => dialog.current?.close()}>
            <X />
          </Tool>
        </div>
        <button onClick={() => void exportArt('png')}>
          <strong>PNG</strong>
          <span>Transparent image · 2048 px</span>
          <Download />
        </button>
        <button onClick={() => void exportArt('svg')}>
          <strong>SVG</strong>
          <span>{hasPrint ? 'Vector shield with embedded illustrations' : 'Scalable vector artwork'}</span>
          <Download />
        </button>
        <button onClick={() => void exportArt('project')}>
          <strong>Project</strong>
          <span>Editable JSON · reopen with the folder button</span>
          <Download />
        </button>
        <details className="cae-license">
          <summary>Included artwork is for noncommercial use only. Read license</summary>
          <pre>{artworkLicense}</pre>
        </details>
      </dialog>
    </section>
  );
}
