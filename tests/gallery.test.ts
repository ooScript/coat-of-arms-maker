/**
 * Purpose: keep the published category galleries and transparent asset tree aligned with the editor.
 * Inputs: source catalogs, tracked assets/catalog.json, directory guides and six root READMEs.
 * Outputs: offline Node assertions for complete, unique artwork coverage and valid localized links.
 * Context: tests/README.md; no asset-pack export or network access is required.
 */
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { browseCategoryFor, catalog, chargeFamilies, illustrations } from '../src/catalog';
import { areaFor, ornamentGroups, ornaments, slots, type Slot } from '../src/achievement';

const root = fileURLToPath(new URL('../', import.meta.url));
const slug = (label: string) =>
  label
    .toLowerCase()
    .replaceAll('&', 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const read = (path: string) => readFileSync(resolve(root, path), 'utf8');
const languages = ['', '.zh-CN', '.es', '.fr', '.de', '.ja'];
const families = [
  ...chargeFamilies.map(({ title }) => title),
  ...new Set((Object.keys(slots) as Slot[]).map(areaFor)),
];
const expected = [
  ...catalog.map((entry) => {
    const subcategory = browseCategoryFor(entry);
    const family = chargeFamilies.find(({ items }) => items.includes(subcategory))?.title;
    assert.ok(family, entry.id);
    return { ...entry, family, subcategory };
  }),
  ...ornaments.map((entry) => {
    const slot = (Object.keys(slots) as Slot[]).find((key) => slots[key] === entry.category);
    assert.ok(slot, entry.id);
    const groups = ornamentGroups[entry.category as keyof typeof ornamentGroups];
    const subcategory = groups
      ? Object.entries(groups).find(([, ids]) => (ids as readonly string[]).includes(entry.id))?.[0]
      : '';
    assert.notEqual(subcategory, undefined, entry.id);
    return {
      ...entry,
      id: `exterior-${entry.id}`,
      category: `Full arms · ${entry.category}`,
      family: areaFor(slot),
      subcategory,
    };
  }),
];

function localFile(path: string) {
  assert.ok(path && !path.includes('\\') && !path.startsWith('/') && !path.split('/').includes('..'), path);
  const absolute = resolve(root, path);
  assert.ok(!relative(root, absolute).startsWith(`..${sep}`), path);
  assert.ok(statSync(absolute).isFile(), path);
  assert.ok(statSync(absolute).size > 0, path);
  return absolute;
}

function filesUnder(directory: string): string[] {
  return readdirSync(resolve(root, directory), { withFileTypes: true }).flatMap((entry) => {
    const path = `${directory}/${entry.name}`;
    assert.ok(!entry.isSymbolicLink(), path);
    return entry.isDirectory() ? filesUnder(path) : [path];
  });
}

test('published assets cover every source item once with original metadata and website categories', () => {
  const published = JSON.parse(read('assets/catalog.json')) as ((typeof expected)[number] & { file: string })[];
  assert.equal(expected.length, 655);
  assert.equal(families.length, 20);
  assert.equal(published.length, expected.length);
  assert.equal(new Set(published.map(({ id }) => id)).size, published.length);
  assert.equal(new Set(published.map(({ file }) => file)).size, published.length);
  const byId = new Map(expected.map((entry) => [entry.id, entry]));
  const directories = new Set(['assets']);
  for (const item of published) {
    const source = byId.get(item.id);
    assert.ok(source, item.id);
    for (const key of ['id', 'name', 'category', 'note', 'source', 'family', 'subcategory'] as const)
      assert.equal(item[key], source[key], `${item.id}: ${key}`);
    const extension = illustrations.has(item.id) ? '.webp' : '.svg';
    const subcategories = new Set(
      expected.filter(({ family }) => family === source.family).map(({ subcategory }) => subcategory),
    );
    const parts = [slug(source.family)];
    if (subcategories.size > 1) parts.push(slug(source.subcategory!));
    parts.push(item.id + extension);
    assert.equal(item.file, parts.join('/'), item.id);
    const path = `assets/${item.file}`;
    const absolute = localFile(path);
    if (extension === '.webp') {
      const original = illustrations.get(item.id)!;
      assert.deepEqual(readFileSync(absolute), Buffer.from(original.split(',')[1], 'base64'), item.id);
    } else {
      assert.match(readFileSync(absolute, 'utf8'), /<svg\b/, item.id);
    }
    for (let directory = dirname(path); directory !== '.'; directory = dirname(directory))
      directories.add(directory);
  }
  assert.deepEqual([...new Set(published.map(({ family }) => family))].sort(), [...families].sort());
  assert.deepEqual(
    filesUnder('assets')
      .filter((path) => /\.(svg|webp)$/i.test(path))
      .sort(),
    published.map(({ file }) => `assets/${file}`).sort(),
  );
  for (const directory of directories) {
    localFile(`${directory}/README.md`);
    const guide = read(`${directory}/README.md`);
    const links = [
      ...[...guide.matchAll(/\]\(([^)\s]+)\)/g)].map((match) => match[1]),
      ...[...guide.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)].map((match) => match[1]),
    ];
    for (const link of links.filter((link) => !/^(?:https?:|#)/.test(link))) {
      const path = relative(root, resolve(root, directory, link));
      const target = statSync(resolve(root, path)).isDirectory() ? `${path ? path + '/' : ''}README.md` : path;
      localFile(target);
    }
    for (const { file } of published.filter(({ file }) => dirname(`assets/${file}`) === directory))
      assert.ok(links.includes(file.split('/').at(-1)!), `${directory}: ${file}`);
  }
});

for (const language of languages) {
  const filename = `README${language}.md`;
  test(`${filename} exposes every category, local images and matching language guides`, () => {
    const markdown = read(filename);
    const galleries = [
      ...markdown.matchAll(/\[!\[[^\]]*\]\((docs\/images\/gallery\/[^)\s]+)\)\]\(([^)\s]+)\)/g),
    ];
    assert.deepEqual(
      galleries.map(([, image]) => image).sort(),
      families.map((family) => `docs/images/gallery/${slug(family)}.webp`).sort(),
    );
    for (const [, image, target] of galleries) {
      const family = image
        .split('/')
        .at(-1)!
        .replace(/\.webp$/, '');
      assert.equal(target.replace(/\/$/, ''), `assets/${family}`, image);
      localFile(`${target.replace(/\/$/, '')}/README.md`);
    }
    // Inspect both Markdown and HTML image sources without coupling checks to tables or headings.
    const images = [
      ...[...markdown.matchAll(/!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map((match) => match[1]),
      ...[...markdown.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/g)].map((match) => match[1]),
    ];
    for (const image of images) localFile(image);
    const links = [...markdown.matchAll(/\]\(([^)\s]+)\)/g)].map((match) => match[1]);
    assert.ok(
      links.includes(
        'https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets-by-category.zip',
      ),
    );
    assert.ok(links.includes(`docs/assets${language}.md`));
    for (const suffix of languages) assert.ok(links.includes(`README${suffix}.md`));
    for (const link of links.filter((link) => /^docs\/(assets|local)(?:\.[\w-]+)?\.md$/.test(link))) {
      assert.ok(link.endsWith(`${language}.md`), `${filename}: ${link}`);
      if (!language) assert.match(link, /^docs\/(assets|local)\.md$/);
      localFile(link);
    }
  });
}
