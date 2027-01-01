/**
 * Inline the local Vite build and notices in one browser-ready offline file.
 * Inputs are the reviewed demo's HTML, CSS, JS and license files, all local.
 * Output is dist/coat-of-arms-editor-offline.html. Fail closed on split bundles.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const read = (name) => readFileSync(name, 'utf8');
let html = read('dist/index.html');
const files = [
  'LICENSE',
  ...['react', 'react-dom', 'scheduler', 'lucide-react'].map((name) => 'node_modules/' + name + '/LICENSE'),
];
const notices = files
  .map((file) => file + '\n' + read(file))
  .join('\n')
  .replaceAll('--', '—');
html = html
  .replace(/<script type="module" crossorigin src="(\/assets\/[^"]+\.js)"><\/script>/, (_, file) => {
    const code = read(join('dist', file));
    if (/(?:import|from)\s*\(?["']\.\/[^"']+\.js/.test(code))
      throw Error('An external chunk needs to be inlined.');
    return '<script type="module">' + code.replace(/<\/script/gi, '<\\/script') + '\n</script>';
  })
  .replace(
    /<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)"\s*\/?>/,
    (_, file) => '<style>' + read(join('dist', file)) + '</style>',
  );
if (!html.includes('data:image/webp;base64,') || /<(?:link|script)\b[^>]*(?:src|href)="\/assets\//.test(html))
  throw Error('Expected a self-contained Vite build');
writeFileSync('dist/coat-of-arms-editor-offline.html', html + '\n<!--\n' + notices + '\n-->\n');
console.log('Open dist/coat-of-arms-editor-offline.html in a browser.');
