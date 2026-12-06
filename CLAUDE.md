# Presupuestos RQT

Generador de presupuestos INTERNO de RQT Pools (mantenimiento de piscinas, Madrid). Solo lo usa Carlos, en móvil y ordenador. Español de España.

## Arranque
- Web estática sin build: `index.html` + `app.css` + `src/*.js` (módulos ES).
- `npx serve .` y abrir la URL (los módulos ES no cargan con doble clic en `file://` en Chrome).
- Dependencias de runtime vendorizadas en `vendor/` (jsPDF UMD). Nada de CDN. `node_modules` solo sirve para tests y para copiar jsPDF.

## Pruebas
- `npm test` (Vitest, `src/logica.js`) y `npm run test:e2e` (Playwright chromium, móvil y escritorio; levanta `npx serve` solo).
- `RQT_SCRATCH=<carpeta>` en e2e deja PDF de ejemplo y captura móvil.

## Estructura
`src/logica.js` funciones puras (numeración, totales en céntimos, formato es-ES) · `store.js` localStorage · `pdf.js` jsPDF (API directa, Helvetica) · `ui.js` vistas.

## Decisiones tomadas (no cambiar)
- Datos solo en localStorage; Exportar/Importar copia JSON entre dispositivos.
- Numeración `P-AAAA-TNNN`: T = trimestre (2 dígitos), NNN contador que solo se reinicia cada año. Se asigna al guardar; editable en Ajustes.
- IVA 21 % editable; precios del catálogo SIN IVA; cálculo en céntimos.
- PDF en el navegador con jsPDF (sin html2canvas). Móvil: Compartir con `navigator.share`; si no, descarga. Archivo `P-2026-04001_Apellido.pdf`.
- Sin `alert/confirm` del navegador: modales propios.

## Pendientes
- Datos fiscales reales (nombre legal, NIF, domicilio): hoy `[Pendiente]` con aviso en la app.
- Precios reales del catálogo (los actuales son EJEMPLO – revisar).
- Alojamiento futuro: Cloudflare Pages + Cloudflare Access. No hacerlo aún.
