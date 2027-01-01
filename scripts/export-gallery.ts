/**
 * Purpose: publish the editor's original assets in a browsable, classified GitHub gallery and offline pack.
 * Inputs: asset-pack originals and catalog, editor charge families and exterior part groups, and LICENSE.
 * Outputs: assets/ with linked README galleries, and asset-pack/by-category/ with a standalone HTML index.
 * Context: scripts/README.md; byte-preserving, deterministic, local-only generation rejects stale files without deleting them.
 */
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { browseCategoryFor, catalog, chargeFamilies, type Entry } from '../src/catalog';
import { areas, ornaments, ornamentGroups, slots } from '../src/achievement';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'asset-pack');
const gallery = join(root, 'assets');
const offline = join(source, 'by-category');
const zip =
  'https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets-by-category.zip';
const fixedFamilies =
  'animals mythical people faith plants armory objects tools crosses shapes buildings sky-and-land seafaring helm crest coronet torse mantling supporters compartment'.split(
    ' ',
  );
const fail = (message: string): never => {
  throw new Error(message);
};
const slug = (text: string) =>
  text
    .toLowerCase()
    .replaceAll('&', ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const html = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );
const md = (text: string) => text.replace(/[\\`*_[\]<>|]/g, '\\$&');
const safePath = (path: string) => {
  if (
    !/^[a-z0-9][a-z0-9.-]*(\/[a-z0-9][a-z0-9.-]*)*$/.test(path) ||
    path.split('/').some((p) => p === '.' || p === '..')
  )
    fail(`Illegal path: ${path}`);
  return path;
};
const regularFile = (path: string) => {
  if (!existsSync(path) || !lstatSync(path).isFile() || lstatSync(path).isSymbolicLink())
    fail(`Missing or nonregular file: ${relative(root, path)}`);
  return readFileSync(path);
};
type Original = Entry & { file: string; [key: string]: unknown };
type Classified = Original & { family: string; subcategory: string };
const raw: unknown = JSON.parse(regularFile(join(source, 'catalog.json')).toString());
if (!Array.isArray(raw)) fail('Source catalog must be an array.');
const originals = raw as Original[];
const expected = new Map<string, Entry>(catalog.map((entry) => [entry.id, entry]));
for (const entry of ornaments) {
  const id = `exterior-${entry.id}`;
  if (expected.has(id)) fail(`Duplicate built-in ID: ${id}`);
  expected.set(id, { ...entry, id, category: `Full arms · ${entry.category}` });
}
if (expected.size !== catalog.length + ornaments.length || expected.size !== 655)
  fail('Expected exactly 655 unique built-in assets.');
const seenIds = new Set<string>();
const seenFiles = new Set<string>();
const bytes = new Map<string, Buffer>();
const classified: Classified[] = originals.map((entry) => {
  if (!entry || typeof entry !== 'object') fail('Invalid source record.');
  for (const key of ['id', 'name', 'category', 'note', 'source', 'file'])
    if (typeof entry[key] !== 'string' || !entry[key]) fail(`Missing ${key} in source record.`);
  if (seenIds.has(entry.id) || seenFiles.has(entry.file)) fail(`Duplicate ID or file: ${entry.id}`);
  seenIds.add(entry.id);
  seenFiles.add(entry.file);
  const known = expected.get(entry.id) ?? fail(`Unknown ID: ${entry.id}`);
  for (const key of ['id', 'name', 'category', 'note', 'source'] as const)
    if (entry[key] !== known[key]) fail(`Stale source metadata: ${entry.id}.${key}; regenerate asset-pack.`);
  if (!/^https?:\/\//.test(entry.source)) fail(`Invalid reference URL: ${entry.id}`);
  safePath(entry.file);
  if (entry.file.includes('/') || !['.svg', '.webp'].some((ext) => entry.file === entry.id + ext))
    fail(`Unexpected original filename: ${entry.file}`);
  bytes.set(entry.file, regularFile(join(source, entry.file)));
  let family: string;
  let subcategory: string;
  if (entry.id.startsWith('exterior-')) {
    const ornament =
      ornaments.find((item) => `exterior-${item.id}` === entry.id) ?? fail(`Unknown ornament: ${entry.id}`);
    const matchingAreas = Object.entries(areas).filter(([, positions]) =>
      positions.some((slot) => slots[slot] === ornament.category),
    );
    if (matchingAreas.length !== 1) fail(`Ambiguous exterior area: ${entry.id}`);
    family = matchingAreas[0][0];
    const groups = (ornamentGroups as Partial<Record<string, Record<string, readonly string[]>>>)[
      ornament.category
    ];
    const matches = groups ? Object.entries(groups).filter(([, ids]) => ids.includes(ornament.id)) : [];
    if (groups && matches.length !== 1) fail(`Unclassified or duplicate exterior group: ${entry.id}`);
    subcategory = matches[0]?.[0] ?? '';
  } else {
    subcategory = browseCategoryFor(known);
    const families = chargeFamilies.filter((item) => item.items.includes(subcategory));
    if (families.length !== 1) fail(`Unclassified or duplicate charge family: ${entry.id}`);
    family = families[0].title;
  }
  return { ...known, file: entry.file, family, subcategory };
});
for (const id of expected.keys()) if (!seenIds.has(id)) fail(`Missing source ID: ${id}`);
for (const name of readdirSync(source)) {
  if (!seenFiles.has(name) && !['catalog.json', 'LICENSE', 'index.html', 'by-category'].includes(name))
    fail(`Unknown or stale source file: asset-pack/${name}`);
}
const familyNames = [
  ...chargeFamilies.map((item) => item.title),
  ...Object.entries(areas)
    .filter(([, positions]) => positions.length)
    .map(([name]) => name),
];
if (familyNames.map(slug).join(' ') !== fixedFamilies.join(' '))
  fail('Editor family layout changed; review the gallery layout.');
const groups = familyNames.map((name) => {
  const entries = classified.filter((entry) => entry.family === name);
  if (!entries.length) fail(`Empty family: ${name}`);
  const subcategories = [...new Set(entries.map((entry) => entry.subcategory))];
  if (new Set(subcategories.map(slug)).size !== subcategories.length)
    fail(`Subcategory path collision: ${name}`);
  const split = subcategories.length > 1;
  for (const entry of entries)
    entry.file = safePath([slug(name), ...(split ? [slug(entry.subcategory)] : []), entry.file].join('/'));
  return { name, path: slug(name), entries, subcategories, split };
});
const galleryFiles = new Map<string, Buffer>();
const offlineFiles = new Map<string, Buffer>();
const put = (files: Map<string, Buffer>, path: string, content: string | Buffer) => {
  if (files.has(path)) fail(`Duplicate output path: ${path}`);
  files.set(path, typeof content === 'string' ? Buffer.from(content) : content);
};
for (const entry of classified) {
  const original = entry.file.split('/').at(-1)!;
  put(galleryFiles, entry.file, bytes.get(original)!);
  put(offlineFiles, entry.file, bytes.get(original)!);
}
const license = regularFile(join(root, 'LICENSE'));
if (!license.equals(regularFile(join(source, 'LICENSE'))))
  fail('Stale asset-pack/LICENSE; regenerate asset-pack.');
for (const files of [galleryFiles, offlineFiles]) {
  put(files, 'catalog.json', JSON.stringify(classified, null, 2) + '\n');
  put(files, 'LICENSE', license);
}
const navigation = (depth: number) => {
  const up = '../'.repeat(depth);
  return `[All categories](${depth ? up : './'}) · [Repository](${up}../) · [Guide](${up}../docs/assets.md) · [Noncommercial license](${up}LICENSE) · [Download ZIP](${zip})`;
};
// Specify one dimension only so GitHub preserves the original aspect ratio without CSS.
const imageLink = (entry: Classified, path: string) => {
  const size = ['Compartment', 'Torse'].includes(entry.family) ? 'width="220"' : 'height="120"';
  return `<a href="${html(path)}"><img src="${html(path)}" ${size} alt="${html(entry.name)}"></a>`;
};
const leaf = (title: string, entries: Classified[], directory: string) => {
  const depth = directory.split('/').length;
  return (
    `# ${title}\n\n${navigation(depth)}${depth > 1 ? ' · [Parent category](../)' : ''}\n\n${entries.length} original transparent assets. Select an image or name to open its file.\n\n| Original | Name and reference |\n| --- | --- |\n` +
    entries
      .map((entry) => {
        const path = entry.file.slice(directory.length + 1);
        return `| ${imageLink(entry, path)} | [**${md(entry.name)}**](${path})<br>${md(entry.note)} [Reference](${entry.source}) |`;
      })
      .join('\n') +
    `\n\n${navigation(depth)}${depth > 1 ? ' · [Parent category](../)' : ''}\n`
  );
};
put(
  galleryFiles,
  'README.md',
  `# Original heraldic assets\n\n655 transparent originals in 20 categories. Choose a category, then click an image to open its transparent SVG or WebP. Use **Download raw file** to save a single original.\n\n${navigation(0)} · [Catalog data](catalog.json)\n\n| Preview | Category | Assets |\n| --- | --- | ---: |\n` +
    groups
      .map(
        (group) =>
          `| <a href="${group.path}/"><img src="../docs/images/gallery/${group.path}.webp" width="265" alt="${html(group.name)}"></a> | [${group.name}](${group.path}/) | ${group.entries.length} |`,
      )
      .join('\n') +
    '\n\nCode and artwork are for noncommercial use under the linked license. Historical notes and references accompany each original.\n',
);
for (const group of groups) {
  if (!group.split) {
    put(galleryFiles, `${group.path}/README.md`, leaf(group.name, group.entries, group.path));
    continue;
  }
  let index = `# ${group.name}\n\n${navigation(1)}\n\n${group.entries.length} original transparent assets. Choose a subject below.\n\n`;
  for (const subcategory of group.subcategories) {
    const directory = `${group.path}/${slug(subcategory)}`;
    const entries = group.entries.filter((entry) => entry.subcategory === subcategory);
    const selection = entries.slice(0, 3);
    const examples = selection.map((entry) => {
      const path = entry.file.slice(group.path.length + 1);
      return imageLink(entry, path);
    });
    index += `## [${subcategory}](${slug(subcategory)}/) · ${entries.length}\n\n| ${selection.map((entry) => `[${md(entry.name)}](${entry.file.slice(group.path.length + 1)})`).join(' | ')} |\n| ${examples.map(() => ':---:').join(' | ')} |\n| ${examples.join(' | ')} |\n\n`;
    put(galleryFiles, `${directory}/README.md`, leaf(`${group.name} / ${subcategory}`, entries, directory));
  }
  put(galleryFiles, `${group.path}/README.md`, index + navigation(1) + '\n');
}
// The ZIP has its own index and needs no network access to render the artwork.
const cards = (entries: Classified[]) => {
  const items = entries.map(
    (entry) => `<article>
    ${imageLink(entry, entry.file)}
    <strong><a href="${entry.file}">${html(entry.name)}</a></strong>
    <p>${html(entry.note)}</p>
    <a href="${html(entry.source)}">Reference</a>
  </article>`,
  );
  return `<div class="grid">${items.join('\n')}</div>`;
};
const jumpLinks = groups.map(
  (group) => `<a href="#${group.path}">${html(group.name)} · ${group.entries.length}</a>`,
);
const sections = groups.map((group) => {
  const body = group.split
    ? group.subcategories
        .map(
          (subject) =>
            `<h3>${html(subject)}</h3>\n${cards(group.entries.filter((entry) => entry.subcategory === subject))}`,
        )
        .join('\n')
    : cards(group.entries);
  return `<section id="${group.path}">
    <header><h2>${html(group.name)} · ${group.entries.length}</h2><a href="#top">Categories ↑</a></header>
    ${body}
  </section>`;
});
put(
  offlineFiles,
  'index.html',
  `<!doctype html>
<!-- Local index of the classified originals. Only the optional references open external sites. -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Coat of Arms Maker · Asset library</title>
<style>
  body{font:16px/1.5 system-ui,sans-serif;max-width:1200px;margin:auto;padding:clamp(14px,3vw,40px);background:#faf8f0;color:#172535}
  h1,h2{font:normal clamp(28px,4vw,44px)/1.15 Georgia,serif;margin:12px 0}
  h2{font-size:28px}a{color:#164e80;text-underline-offset:3px}
  nav,header{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  nav a{padding:6px 12px;text-decoration:none;border:1px solid #d8cbae;border-radius:24px}
  nav a:hover,nav a:focus-visible{background:#f1e7cf}
  header{justify-content:space-between;margin:36px 0 14px;border-bottom:1px solid #d8cbae}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(226px,100%),1fr));gap:14px}
  article{background:white;border:1px solid #dedacf;border-radius:12px;padding:16px;display:flex;flex-direction:column;min-width:0}
  article>a:first-child{display:grid;place-items:center;height:144px;margin-bottom:12px}
  img{max-width:100%;max-height:100%;object-fit:contain}
  article p{font-size:14px;color:#3d495b;margin:8px 0 16px}
  article>a:last-child{margin-top:auto;font-size:14px}
  @media print{article{break-inside:avoid}nav,header a{display:none}}
</style></head>
<body id="top"><h1>Coat of Arms Maker</h1>
<p>${classified.length} transparent designs in ${groups.length} categories. Select an image to open its SVG or WebP file.</p>
<p><a href="LICENSE">Noncommercial license</a> · <a href="catalog.json">Catalog data</a></p>
<nav aria-label="Categories">${jumpLinks.join('\n')}</nav>
${sections.join('\n')}
</body></html>\n`,
);
// Preflight both complete trees before any writes. Unknown files/directories are never removed.
const preflight = (directory: string, files: Map<string, Buffer>) => {
  const directories = new Set<string>(['']);
  for (const path of files.keys()) {
    let parent = posix.dirname(path);
    while (parent !== '.') {
      directories.add(parent);
      parent = posix.dirname(parent);
    }
  }
  const walk = (path: string) => {
    const full = join(directory, path);
    const stat = lstatSync(full);
    if (stat.isSymbolicLink()) fail(`Symlink in output: ${relative(root, full)}`);
    if (stat.isDirectory()) {
      if (!directories.has(path)) fail(`Unknown or stale output directory: ${relative(root, full)}`);
      for (const name of readdirSync(full)) walk(path ? `${path}/${name}` : name);
    } else if (!stat.isFile() || !files.has(path))
      fail(`Unknown or stale output file: ${relative(root, full)}`);
  };
  if (existsSync(directory)) walk('');
};
preflight(gallery, galleryFiles);
preflight(offline, offlineFiles);
for (const [directory, files] of [
  [gallery, galleryFiles],
  [offline, offlineFiles],
] as const) {
  for (const [path, content] of files) {
    const target = join(directory, path);
    if (existsSync(target) && readFileSync(target).equals(content)) continue;
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  }
}
console.log(
  `Exported ${classified.length} originals in ${groups.length} families to assets/ and asset-pack/by-category/.`,
);
