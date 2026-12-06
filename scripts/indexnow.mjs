// Avisa a Bing (y al resto de buscadores de IndexNow: Yandex, Seznam, Naver...) de las URLs del sitemap.
// Ejecutar DESPUÉS de publicar (git push y que GitHub Pages haya desplegado): npm run indexnow
// La clave es el nombre del archivo <clave>.txt de la raíz, que tiene que estar publicado.
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const HOST = 'rqtpools.com';

const keyFile = (await readdir(ROOT)).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('No encuentro el archivo de clave <32 hex>.txt en la raíz');
const key = keyFile.replace('.txt', '');
const keyLocation = `https://${HOST}/${keyFile}`;

const publicada = await fetch(keyLocation).then((r) => (r.ok ? r.text() : null));
if (publicada?.trim() !== key) throw new Error(`La clave no está publicada aún en ${keyLocation}. Espera a que termine el despliegue.`);

const sitemap = await readFile(join(ROOT, 'sitemap.xml'), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation, urlList })
});
console.log(`IndexNow: ${res.status} ${res.statusText} (${urlList.length} URLs)`);
if (res.status >= 400) process.exit(1);
