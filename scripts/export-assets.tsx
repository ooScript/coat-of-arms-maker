/**
 * Create a local, portable catalog of shield charges and original exterior ornaments with subject-specific default palettes.
 * Inputs are original embedded WebP bytes, vector components and the license.
 * Outputs go to asset-pack/ with a visual index, machine-readable notes and terms.
 */
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { Charge, catalog } from '../src/Artwork';
import { illustrations } from '../src/catalog';
import { dimensions, figureColors, ornaments } from '../src/achievement';
import { Ornament } from '../src/Ornaments';

const out = new URL('../asset-pack/', import.meta.url);
mkdirSync(out, { recursive: true });
const files = catalog.map((item) => {
  const src = illustrations.get(item.id);
  const file = item.id + (src ? '.webp' : '.svg');
  const output = src
    ? Buffer.from(src.split(',')[1], 'base64')
    : renderToStaticMarkup(
        <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 100 100">
          <title>{item.name}</title>
          <Charge id={item.id} color="#f9c646" />
        </svg>,
      );
  writeFileSync(new URL(file, out), output);
  return { ...item, file };
});
for (const item of ornaments) {
  const [width, height] = dimensions[item.category];
  const id = 'exterior-' + item.id;
  const palette =
    item.category === 'Helmets'
      ? { primary: '#CCD6E2', secondary: '#315881' }
      : { primary: '#F6C34C', secondary: '#28588A', ...figureColors(item.id) };
  const file = id + '.svg';
  const svg = renderToStaticMarkup(
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width * 2}
      height={height * 2}
      viewBox={`0 0 ${width} ${height}`}
    >
      <title>{item.name}</title>
      <Ornament kind={item.id} {...palette} />
    </svg>,
  );
  writeFileSync(new URL(file, out), svg);
  files.push({ ...item, id, category: 'Full arms · ' + item.category, file });
}
writeFileSync(new URL('catalog.json', out), JSON.stringify(files, null, 2) + '\n');
copyFileSync(new URL('../LICENSE', import.meta.url), new URL('LICENSE', out));
// A static, script-free contact sheet also works when opened directly from disk.
const categories = [...new Set(files.map((item) => item.category))].sort();
const grouped = categories.map((category) => files.filter((item) => item.category === category));
const index = renderToStaticMarkup(
  <html lang="en">
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <title>Coat of Arms Editor · Illustrated catalog</title>
      <style>{`
        body{margin:auto;padding:22px;max-width:1260px;color:#162339;background:#f8f6ee;font:15px/1.5 system-ui,sans-serif}
        h1,h2{font:normal 2.25rem/1.1 Georgia,serif}h1{margin:24px 0 12px}h2{font-size:1.85rem;margin:0}
        a{color:#174978;text-underline-offset:3px}nav{display:flex;flex-wrap:wrap;gap:8px;margin:22px auto}
        nav a{border:1px solid #d4c497;padding:5px 10px;border-radius:24px;text-decoration:none}
        nav a:hover{background:#efe6ca}header{display:flex;align-items:center;justify-content:space-between;margin:38px auto 18px}
        section{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(215px,100%),1fr));gap:14px}
        article{background:#fff;border:1px solid #dedacf;border-radius:10px;padding:12px;display:flex;flex-direction:column}
        img{display:block;margin:0 auto 14px;max-width:100%;object-fit:contain}
        article a:first-child{font-weight:600}article p{font-size:14px;margin:7px auto 14px;color:#3d495b;width:100%}
        article a:last-child{font-size:13px;margin-top:auto}small{display:block;margin:4px 0;color:#5a6372}
        @media print{article{break-inside:avoid}nav,header a{display:none}}
      `}</style>
    </head>
    <body id="top">
      <h1>Coat of Arms Editor</h1>
      <p>
        {catalog.length} charges + {ornaments.length} exterior ornaments · {files.length - illustrations.size}{' '}
        SVG drawings · {illustrations.size} WebP illustrations
      </p>
      <p>
        Choose an image to open its transparent file. Use Ctrl+F or ⌘F to find a name.{' '}
        <a href="LICENSE">Noncommercial license</a> · <a href="catalog.json">Catalog data</a>
      </p>
      <nav aria-label="Categories">
        {categories.map((name, i) => (
          <a key={name} href={'#group-' + i}>
            {name} · {grouped[i].length}
          </a>
        ))}
      </nav>
      {grouped.map((entries, i) => (
        <div key={categories[i]} id={'group-' + i}>
          <header>
            <h2>{categories[i]}</h2>
            <a href="#top">Categories ↑</a>
          </header>
          <section>
            {entries.map((item) => (
              <article key={item.id}>
                <a href={item.file}>
                  <img loading="lazy" width="140" height="140" alt="" src={item.file} />
                  {item.name}
                </a>
                <small>{item.file}</small>
                <p>{item.note}</p>
                <a href={item.source} target="_blank" rel="noopener noreferrer">
                  Heraldry reference ↗
                </a>
              </article>
            ))}
          </section>
        </div>
      ))}
    </body>
  </html>,
);
writeFileSync(
  new URL('index.html', out),
  '<!doctype html>\n<!-- A local visual index of this pack. Only optional reading links require the internet. -->\n' +
    index,
);
console.log(
  `Wrote ${files.length} illustrations and vectors with notes, references and LICENSE to asset-pack/.`,
);
