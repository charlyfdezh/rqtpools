import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { calcularTotales, formatoEuros, proximoNumero, siguienteNumero } from '../src/logica.js';

const SCRATCH = process.env.RQT_SCRATCH; // si existe, guarda PDF de ejemplo y captura

async function textoPdf(ruta) {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(ruta)), useSystemFonts: true }).promise;
  let t = '';
  for (let i = 1; i <= doc.numPages; i++) {
    const c = await (await doc.getPage(i)).getTextContent();
    t += c.items.map((x) => x.str).join(' ') + '\n';
  }
  return { texto: t.replace(/\u00a0/g, ' '), paginas: doc.numPages };
}

test('flujo completo: crear, guardar, historial, duplicar, PDF, exportar/importar', async ({ page }, info) => {
  const movil = info.project.name === 'movil';
  const num1 = proximoNumero(null, new Date());
  const num2 = siguienteNumero(siguienteNumero(null, new Date()).contador, new Date()).numero;
  await page.goto('/');
  await expect(page.locator('#aviso')).toBeVisible(); // datos fiscales pendientes
  await expect(page.getByText('EJEMPLO')).toHaveCount(0);

  await page.getByRole('button', { name: '+ Nuevo presupuesto' }).click();
  await page.locator('[data-b="cliente.nombre"]').fill('Juan García Muñoz');
  await page.locator('[data-b="cliente.telefono"]').fill('600123123');
  await page.locator('[data-b="cliente.direccion"]').fill('Pozuelo de Alarcón');
  await page.locator('[data-b="piscina.volumen"]').fill('48');

  await page.locator('#add-cat').click();
  await expect(page.locator('.badge').first()).toContainText('EJEMPLO – revisar');
  await page.getByRole('button', { name: /Apertura de temporada/ }).click();
  await page.locator('#add-cat').click();
  await page.getByRole('button', { name: /Cambio de arena del filtro/ }).click();
  await page.locator('#add-libre').click();
  const libre = page.locator('.linea').nth(2);
  await libre.locator('[data-l="concepto"]').fill('Material: válvula de 1½"');
  await libre.locator('[data-l="cantidad"]').fill('3');
  await libre.locator('[data-l="precio"]').fill('33,33');
  await page.locator('#d-valor').fill('10');

  const t = calcularTotales([
    { cantidad: 1, precio: 22000 }, { cantidad: 1, precio: 28000 }, { cantidad: 3, precio: 3333 },
  ], { tipo: 'porcentaje', valor: 10 }, 21);
  const totalTxt = formatoEuros(t.total).replace(/\u00a0/g, ' ');
  await expect(page.locator('#total')).toHaveText(formatoEuros(t.total));

  await page.locator('#guardar').click();
  await expect(page.locator('h1')).toHaveText(num1);

  // PDF
  const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('#pdf').click()]);
  expect(dl.suggestedFilename()).toBe(`${num1}_Munoz.pdf`);
  const ruta = await dl.path();
  expect(fs.statSync(ruta).size).toBeGreaterThan(0);
  expect(fs.readFileSync(ruta).subarray(0, 5).toString()).toBe('%PDF-');
  const { texto } = await textoPdf(ruta);
  expect(texto).toContain(num1);
  expect(texto).toContain(totalTxt);
  expect(texto).toContain('€');
  expect(texto).toContain('PRESUPUESTO');
  expect(texto).toContain('Juan García Muñoz');
  expect(texto).toContain('Página 1 de 1');
  if (SCRATCH && !movil) fs.copyFileSync(ruta, `${SCRATCH}/presupuesto-ejemplo.pdf`);

  // Historial
  await page.getByRole('button', { name: 'Presupuestos', exact: true }).click();
  await expect(page.locator('#lista .card')).toHaveCount(1);
  await page.locator('#buscar').fill('garcía');
  await expect(page.locator('#lista .card')).toHaveCount(1);
  await page.locator('#buscar').fill('zzz');
  await expect(page.locator('#lista .card')).toHaveCount(0);
  await page.locator('#buscar').fill('');

  // Estado
  await page.locator('#lista select').selectOption('enviado');

  // Duplicar
  await page.getByRole('button', { name: 'Duplicar' }).click();
  await expect(page.locator('#lista .card')).toHaveCount(2);
  await expect(page.locator('#lista .card .num').first()).toHaveText(num2);

  // Borrar con confirmación propia: cancelar y luego confirmar
  await page.getByRole('button', { name: 'Borrar' }).first().click();
  await page.getByRole('button', { name: 'Cancelar' }).click();
  await expect(page.locator('#lista .card')).toHaveCount(2);

  if (SCRATCH && movil) await page.screenshot({ path: `${SCRATCH}/presupuestos-movil.png` });

  // Exportar -> borrar datos -> importar
  await page.getByRole('button', { name: 'Ajustes', exact: true }).click();
  const [exp] = await Promise.all([page.waitForEvent('download'), page.locator('#exp').click()]);
  const copia = await exp.path();
  expect(JSON.parse(fs.readFileSync(copia, 'utf8')).presupuestos).toHaveLength(2);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator('#lista .card')).toHaveCount(0);
  await page.getByRole('button', { name: 'Ajustes', exact: true }).click();
  await page.locator('#imp-file').setInputFiles(copia);
  await page.getByRole('button', { name: 'Importar', exact: true }).click();
  await page.getByRole('button', { name: 'Presupuestos', exact: true }).click();
  await expect(page.locator('#lista .card')).toHaveCount(2);

  // Borrar confirmado
  await page.getByRole('button', { name: 'Borrar' }).first().click();
  await page.getByRole('button', { name: 'Borrar', exact: true }).last().click();
  await expect(page.locator('#lista .card')).toHaveCount(1);
});

test('PDF con muchas líneas pagina y repite cabecera', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: '+ Nuevo presupuesto' }).click();
  await page.locator('[data-b="cliente.nombre"]').fill('Comunidad Los Pinos');
  await page.locator('[data-b="cliente.tipo"]').selectOption('comunidad');
  for (let i = 0; i < 30; i++) {
    await page.locator('#add-libre').click();
    const l = page.locator('.linea').nth(i);
    await l.locator('[data-l="concepto"]').fill(`Concepto ${i + 1}`);
    await l.locator('[data-l="descripcion"]').fill('Descripción larga de ejemplo para comprobar el ajuste de línea en la tabla del PDF.');
    await l.locator('[data-l="precio"]').fill('10');
  }
  const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('#pdf').click()]);
  const { texto, paginas } = await textoPdf(await dl.path());
  expect(paginas).toBeGreaterThan(1);
  expect(texto).toContain(`Página 2 de ${paginas}`);
  expect(texto.match(/Descripción/g).length).toBeGreaterThan(paginas); // cabecera repetida
  expect(dl.suggestedFilename()).toMatch(/_Comunidad-Los-Pinos\.pdf$/);
});

test('el número manual de Ajustes se respeta', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Ajustes', exact: true }).click();
  await page.locator('#s-contador').fill('57');
  await page.locator('#s-guardar').click();
  await page.getByRole('button', { name: 'Presupuestos', exact: true }).click();
  await expect(page.getByText(/-\d{2}057\b/)).toBeVisible();
});
