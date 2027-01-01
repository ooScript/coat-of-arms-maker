/**
 * Lists complete templates and their matching shield-preserving outer sets as distinct search destinations.
 * Routes independently layered bands, patterned fills, line styles and the crown above a helmet.
 * Maps a complete achievement to the editor's visible library destinations.
 * Receives the active panel and layer count. The rail, annotated example and
 * local search emit browsing requests only. The host owns selection and edits.
 * See src/README.md for grouping, field terminology and navigation boundaries.
 */
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, ChevronRight, Layers, LayoutGrid, Search, Shield, Upload, X } from 'lucide-react';
import { areas, ornaments, slots, type Area } from './achievement';
import { browseCharges } from './catalog';
import { Artwork } from './Artwork';
import { divisions, shields, furs, lines, partitions, patterns, ordinaries } from './heraldry';
import { outerSets, palettes, presets } from './model';
import { ribbons } from './Ribbons';

export type Tab = Area | 'Templates' | 'Shield' | 'Field' | 'Charges' | 'Motto' | 'Uploads' | 'Layers';
// Sample screen colors, with the traditional name and a plain-language equivalent.
export const tinctures = [
  ['Or', 'Gold', '#E7B541'],
  ['Argent', 'Silver', '#F7F7F2'],
  ['Gules', 'Red', '#B12C39'],
  ['Azure', 'Blue', '#215298'],
  ['Vert', 'Green', '#18714F'],
  ['Sable', 'Black', '#20232A'],
  ['Purpure', 'Purple', '#723D80'],
] as const;
export const fieldGroups = [
  { name: 'Divisions', hint: 'Split the shield into sections.', items: partitions },
  { name: 'Lines', hint: 'Shape the line between sections.', items: lines },
  {
    name: 'Ordinaries',
    hint: 'Add a separate layer above the field and below the symbols.',
    items: ordinaries,
  },
  { name: 'Furs', hint: 'Pattern the main field with a traditional pair of colors.', items: furs },
  { name: 'Patterns', hint: 'Repeat stripes or shapes across the shield.', items: patterns },
] as const;
export type FieldTab = (typeof fieldGroups)[number]['name'] | 'Tinctures';
export type Destination = { tab: Tab; group?: FieldTab; choice?: string; query?: string };
export const fieldGroup = (id: string) => fieldGroups.find((g) => g.items.some((value) => value.id === id));

export const descriptions: Record<Tab, string> = {
  Templates: 'Start from a complete design or a blank shield.',
  'Outer sets': 'Choose outer decorations for your own shield.',
  Uploads: 'Add your own images to this project.',
  Shield: 'Choose the outline of the shield.',
  Field: 'The background inside the shield.',
  Charges: 'Symbols placed on the shield.',
  Crest: 'The figure above the helm.',
  Coronet: 'An independent crown at the foot of the crest.',
  Torse: 'The twisted wreath under the crest.',
  Helm: 'The helmet above the shield.',
  Mantling: 'Cloth flowing from the helmet.',
  Supporters: 'Figures beside the shield.',
  Compartment: 'The ground beneath the supporters.',
  Motto: 'Words on a decorative ribbon.',
  Layers: 'Select and edit individual parts.',
};
const aliases: Partial<Record<Tab, string>> = {
  Field: 'field divisions partition ordinaries ordinary background patterns tincture colors colours',
  Shield: 'escutcheon shape silhouette outline',
  Charges: 'charges symbols devices emblem',
  Crest: 'crests crest crown top',
  Coronet: 'crown crowns coronets circlet diadem rank',
  Torse: 'wreath twist',
  Helm: 'helmets',
  Mantling: 'mantle drapery cloth cloak frame',
  Compartment: 'base ground pedestal landscape platform',
  Supporters: 'supporter flanking sides',
  Motto: 'scroll banner text ribbon lettering words',
  'Outer sets': 'full arms shield only frame composition achievement decorations',
  Uploads: 'import file image photo',
  Templates: 'starters presets blank',
};

export const sections: { heading: string; items: Tab[] }[] = [
  { heading: '', items: ['Templates', 'Outer sets', 'Uploads', 'Layers'] },
  { heading: 'On the shield', items: ['Shield', 'Field', 'Charges'] },
  {
    heading: 'Around the shield',
    items: ['Crest', 'Coronet', 'Torse', 'Helm', 'Mantling', 'Supporters', 'Compartment', 'Motto'],
  },
];
export function choices(tab: Tab) {
  if (tab === 'Shield') return shields;
  if (tab === 'Field') return [...divisions, ...furs, ...lines];
  if (tab === 'Templates') return presets;
  if (tab === 'Motto') return ribbons;
  if (tab === 'Outer sets') return outerSets;
  if (tab in areas) {
    const slot = areas[tab as Area][0];
    return ornaments.filter((x) => slot && x.category === slots[slot]);
  }
  return [];
}

type Result = Destination & { detail: string };
const fold = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[- &]+/g, ' ');
export function findParts(input: string): Result[] {
  const q = fold(input);
  if (!q) return [];
  const words = q.split(/\s+/);
  const has = (s: string) =>
    words.every((word) => {
      const text = fold(s);
      return word.length < 3 ? text.split(' ').includes(word) : text.includes(word);
    });
  const results: Result[] = [];
  for (const { items } of sections)
    for (const tab of items) {
      if (tab === 'Layers') continue;
      if (tab === 'Charges') {
        // Or names gold. Substring matches such as sword would obscure that field shortcut.
        if (q === 'or') continue;
        const result = browseCharges(input, '', 'All', 'All');
        if (result.total) {
          const preview = result.matches
            .slice(0, 2)
            .map((x) => x.name)
            .join(', ');
          results.push({
            tab,
            query: input.trim(),
            detail: preview + (result.total > 2 ? ' +' + (result.total - 2) : ''),
          });
          continue;
        }
      }
      if (tab === 'Field') {
        // Route an exact name before expanding terms such as "palette" for the query "pale".
        const exact = choices('Field').find((item) => fold(item.name) === q);
        if (exact) {
          results.push({
            tab,
            choice: exact.id,
            group: fieldGroup(exact.id)?.name ?? 'Divisions',
            detail: exact.name,
          });
          continue;
        }
        const group = fieldGroups.find((g) =>
          has(
            g.name +
              {
                Lines: ' lines of division edge boundary zigzag battlements',
                Divisions: ' divisions of the field partition',
                Ordinaries: ' ordinary bands geometric charges',
                Furs: ' fur skins',
                Patterns: ' repeated field',
              }[g.name],
          ),
        );
        if (group) {
          results.push({ tab, group: group.name, detail: group.name });
          continue;
        }
        const tint = tinctures.find(([name, color]) => q === fold(name) || q === fold(color));
        if (tint || has('tinctures colours colors palette metals') || palettes.some((p) => has(p.name))) {
          results.push({
            tab,
            group: 'Tinctures',
            choice: tint?.[0],
            detail: tint ? tint[0] + ' · ' + tint[1] : 'Tinctures · Colors',
          });
          continue;
        }
      }
      // Fess and Per fess belong to different field groups. Prefer a precise name.
      const matches = choices(tab)
        .filter((x) => has(x.name))
        .sort((a, b) => Number(fold(b.name) === q) - Number(fold(a.name) === q));
      const first = matches[0];
      if (first) {
        results.push({
          tab,
          choice: first.id,
          group: tab === 'Field' ? (fieldGroup(first.id)?.name ?? 'Divisions') : undefined,
          detail:
            matches
              .slice(0, 2)
              .map((x) => x.name)
              .join(', ') + (matches.length > 2 ? ' +' + (matches.length - 2) : ''),
        });
      } else if (has(tab + ' ' + (aliases[tab] ?? ''))) {
        results.push({ tab, detail: descriptions[tab] });
      }
    }
  return results.sort((a, b) => Number(fold(b.tab) === q) - Number(fold(a.tab) === q));
}

const lineIcons: Partial<Record<Tab, string>> = {
  Coronet: 'M4 17h16l2-10-6 5-4-8-4 8-6-5ZM5 20h14',
  'Outer sets': 'M6 4 3 7l2 5-2 7 5-2m10-13 3 3-2 5 2 7-5-2M8 7h8v4q0 4-4 6-4-2-4-6ZM7 21h10',
  Field: 'M4 4h16v7q0 6-8 10-8-4-8-10ZM4 11h16M12 4v17',
  Charges: 'm12 2 2.8 6.6 7.1.6-5.4 4.7L18 21l-6-3.7L6 21l1.5-7.1-5.4-4.7 7.1-.6Z',
  Crest: 'M10 18C9 14 4 15 3 6l6 4 3 6 3-6 6-4c-1 9-6 8-7 12M8 21h8M10 8l2-6 2 6',
  Torse:
    'M3 9Q1 12 3 15q2 2 5 0 2 2 4 0 2 2 4 0 3 2 5 0 2-3 0-6-2-2-5 0-2-2-4 0-2-2-4 0-3-2-5 0ZM8 9l-3 6m7-6-3 6m7-6-3 6m7-6-3 6',
  Helm: 'M5 14V9a7 7 0 0 1 14 0v1l-2 2v7l-6 2-6-4ZM5 9h14M5 13l12-1m-8 1v3m4-3v3',
  Mantling:
    'M10 4C6 5 8 12 3 11c-1 4 4 5 5 2 0 3-2 6-5 6 8 4 8-7 7-15ZM14 4c4 1 2 8 7 7 1 4-4 5-5 2 0 3 2 6 5 6-8 4-8-7-7-15Z',
  Supporters: 'M9 7 6 4 3 8l2 4-2 7h4l1-6 2 1m5-7 3-3 3 4-2 4 2 7h-4l-1-6-2 1M8 10h8l-1 6-3 2-3-2Z',
  Compartment: 'M3 19h18M2 15l5-6 3 3 4-7 8 10H2Zm9-5 3 2 2-2',
  Motto: 'M6 7q6 2 12 0v9q-6 2-12 0ZM6 10H2l2 4-2 4h4m12-8h4l-2 4 2 4h-4M9 12h6',
};

export function PartIcon({ tab }: { tab: Tab }) {
  const path = lineIcons[tab];
  if (path)
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d={path} />
      </svg>
    );
  const Icon =
    tab === 'Templates' ? LayoutGrid : tab === 'Layers' ? Layers : tab === 'Uploads' ? Upload : Shield;
  return <Icon aria-hidden />;
}

// Labels connect to the fixed Citadel Oath example, never to the user's rearranged work.
const example = presets.find((p) => p.id === 'citadel-oath')!;
const points: [Tab, string, number, number][] = [
  ['Crest', 'Top ornament', 291, 53],
  ['Torse', 'Wreath', 318, 105],
  ['Helm', 'Helmet', 273, 157],
  ['Mantling', 'Draped cloth', 409, 164],
  ['Supporters', 'Side figures', 111, 328],
  ['Field', 'Background', 378, 303],
  ['Shield', 'Outline', 194, 416],
  ['Charges', 'Symbols', 300, 365],
  ['Compartment', 'Ground', 197, 541],
  ['Motto', 'Ribbon', 362, 604],
];

const shortcuts: Tab[] = [
  'Templates',
  'Shield',
  'Field',
  'Charges',
  'Supporters',
  'Motto',
  'Uploads',
  'Layers',
];
type Browse = (request: Destination) => void;

function IllustratedMenu({ pick }: { pick: Browse }) {
  const [highlight, setHighlight] = useState<Tab>();
  const sample = useRef<SVGSVGElement>(null);
  const [labelScale, setLabelScale] = useState(1);
  // Phone labels keep their tap height as the drawing shrinks independently.
  useLayoutEffect(() => {
    const drawing = sample.current,
      container = drawing?.parentElement;
    if (!drawing || !container) return;
    const measure = () => {
      const height = drawing.getBoundingClientRect().height;
      if (height > 0) setLabelScale(container.clientHeight / height);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(drawing);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <div className="cae-map" onMouseLeave={() => setHighlight(undefined)}>
        <svg ref={sample} className="cae-example" viewBox="0 0 600 660" aria-hidden>
          <Artwork design={example.design} />
          {points.map(([tab, , x, y], i) => {
            const left = i % 2 === 0;
            const edge = left ? -21 : 621;
            const row = 330 + (Math.floor(i / 2) - 2) * 132 * labelScale;
            return (
              <g key={tab} className={highlight === tab ? 'is-hot' : ''}>
                <path className="cae-leader" d={`M${edge} ${row} H${left ? 0 : 600} L${x} ${y}`} />
                <circle
                  className="cae-marker"
                  cx={x}
                  cy={y}
                  r={(highlight === tab ? 13 : 9) * Math.min(1.6, labelScale)}
                />
              </g>
            );
          })}
        </svg>
        {points.map(([tab, plain], i) => (
          <button
            key={tab}
            type="button"
            style={{ '--row': Math.floor(i / 2) } as CSSProperties}
            className={i % 2 ? 'cae-right-label' : 'cae-left-label'}
            onMouseEnter={() => setHighlight(tab)}
            onFocus={() => setHighlight(tab)}
            onClick={() => pick({ tab })}
            aria-label={tab}
            title={descriptions[tab]}
          >
            <strong>{tab}</strong>
            <small>{plain}</small>
          </button>
        ))}
      </div>
      <div className="cae-map-extras">
        {(['Coronet', 'Templates', 'Outer sets', 'Uploads'] as const).map((tab) => (
          <button key={tab} type="button" onClick={() => pick({ tab })}>
            <PartIcon tab={tab} />
            {tab}
          </button>
        ))}
      </div>
    </>
  );
}

function Finder({ pick, close }: { pick: Browse; close: () => void }) {
  const [query, setQuery] = useState('');
  const results = findParts(query);
  return (
    <>
      <div className="cae-finder-top">
        <strong>Find a part</strong>
        <button type="button" aria-label="Close parts guide" onClick={close}>
          <X />
        </button>
      </div>
      <label className="cae-finder-search">
        <Search />
        <input
          type="search"
          aria-label="Search parts and artwork"
          placeholder="Try helmet, lion or per pale"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      {query.trim() ? (
        <div className="cae-finder-results">
          <p role="status">
            {results.length
              ? 'Choose a library to browse matching designs.'
              : 'No matches. Try a shorter name or browse the diagram.'}
          </p>
          {results.map((result) => (
            <button type="button" key={result.tab} onClick={() => pick(result)}>
              <PartIcon tab={result.tab} />
              <span>
                <strong>{result.tab}</strong>
                <small>{result.detail}</small>
              </span>
              <ChevronRight />
            </button>
          ))}
          <button type="button" className="cae-back-map" onClick={() => setQuery('')}>
            Show all parts <ArrowRight />
          </button>
        </div>
      ) : (
        <>
          <p>Choose a label to browse that part of the coat of arms.</p>
          <IllustratedMenu pick={pick} />
        </>
      )}
    </>
  );
}

export function LibraryRail({ tab, count, browse }: { tab: Tab; count: number; browse: Browse }) {
  const guide = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useLayoutEffect(() => {
    const modal = guide.current;
    if (!open || !modal) return;
    modal.showModal();
    if (window.matchMedia('(pointer:fine)').matches) modal.querySelector('input')?.focus();
  }, [open]);
  function close() {
    guide.current?.close();
    setOpen(false);
  }
  function pick(request: Destination) {
    close();
    browse(request);
  }
  return (
    <>
      <div role="group" aria-label="Library" className="cae-rail">
        <button
          type="button"
          className={'cae-all-parts' + (!shortcuts.includes(tab) ? ' cae-on-map' : '')}
          aria-haspopup="dialog"
          title="Search artwork or explore the parts of a coat of arms"
          onClick={() => setOpen(true)}
        >
          <Search aria-hidden />
          All parts
        </button>
        {sections.map(({ heading, items }) => (
          <div key={heading} className="cae-rail-group">
            {heading && <div className="cae-rail-heading">{heading}</div>}
            {items.map((title) => (
              <button
                key={title}
                className={
                  title === 'Layers'
                    ? 'cae-layers-tab'
                    : !shortcuts.includes(title)
                      ? 'cae-wide-part'
                      : undefined
                }
                style={{ order: shortcuts.indexOf(title) + 1 }}
                title={descriptions[title]}
                type="button"
                aria-pressed={title === tab}
                onClick={() => browse({ tab: title })}
              >
                <PartIcon tab={title} />
                {title}
                {title === 'Layers' && <span className="cae-layer-count">{count}</span>}
              </button>
            ))}
          </div>
        ))}
      </div>
      <dialog
        ref={guide}
        aria-label="Parts of a coat of arms"
        className="cae-finder"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            const b = e.currentTarget.getBoundingClientRect();
            if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
              close();
          }
        }}
      >
        {open && <Finder close={close} pick={pick} />}
      </dialog>
    </>
  );
}
