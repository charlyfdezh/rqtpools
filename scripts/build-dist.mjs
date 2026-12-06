// Copia a dist/ solo los archivos públicos de la web (para Cloudflare Pages o Netlify).
// Así no se publican README, scripts, tests ni configuración interna.
// Uso: node scripts/build-dist.mjs   (directorio de salida: dist)
import { cp, rm, mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const DIST = join(ROOT, 'dist');

// Archivos de la raíz que se publican (además de todos los .html)
const ROOT_FILES = [
  '23ed17727f65f28b20d190a5128d63b5.txt', '_headers', 'robots.txt', 'sitemap.xml', 'llms.txt',
  'favicon.ico', 'favicon.svg', 'favicon-48.png', 'favicon-192.png', 'apple-touch-icon.png'
];
const DIRS = ['assets', 'servicios', 'zonas'];
// Archivos internos dentro de las carpetas públicas
const EXCLUDE = new Set([join('assets', 'tailwind-input.css')]);

await rm(DIST, { recursive: true, force: true });
await mkdir(DIST);

const htmls = (await readdir(ROOT)).filter((f) => f.endsWith('.html'));
for (const f of [...ROOT_FILES, ...htmls]) await cp(join(ROOT, f), join(DIST, f));

for (const d of DIRS) {
  await cp(join(ROOT, d), join(DIST, d), {
    recursive: true,
    filter: (src) => !EXCLUDE.has(src.slice(ROOT.length + 1))
  });
}

console.log('dist/ listo: ' + htmls.length + ' páginas raíz + ' + DIRS.join(', '));
