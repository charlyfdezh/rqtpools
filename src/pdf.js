// PDF A4 con la API de jsPDF (fuente Helvetica estándar: cubre tildes, ñ y €).
import { calcularTotales, importeLinea, formatoEuros, formatoCantidad, formatoFecha, sumarDias, nombreArchivo, apellidoCliente } from './logica.js';

const NAVY = [16, 42, 67];
const TEAL = [0, 163, 196];
const GRIS = [100, 112, 124];
const CLARO = [238, 244, 248];
const M = 15, W = 210, H = 297, ANCHO = W - 2 * M;

let logoCache = null;
async function cargarLogo() {
  if (logoCache) return logoCache;
  const blob = await (await fetch('assets/logo.png')).blob();
  const url = await new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(blob); });
  logoCache = url;
  return url;
}

const eur = (c) => formatoEuros(c).replace(/\u00a0/g, ' ');

export async function generarPdf(p, a) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  const logo = await cargarLogo();
  const t = calcularTotales(p.lineas, p.descuento, p.iva);
  const set = (c) => doc.setTextColor(...c);
  const txt = (s, x, y, o) => doc.text(String(s), x, y, o);
  const lineasDe = (s, w) => doc.splitTextToSize(String(s || ''), w);

  // Cabecera (página 1)
  doc.addImage(logo, 'PNG', M, 12, 38, 38 * 298 / 620);
  doc.setFont('helvetica', 'bold'); doc.setFontSize(10); set(NAVY);
  const emp = [a.nombreComercial];
  const filas = [a.nombreLegal, a.nif ? 'NIF: ' + a.nif : '', a.domicilio, a.telefono, a.email, a.web];
  txt(emp[0], W - M, 15, { align: 'right' });
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); set(GRIS);
  let y = 19.5;
  for (const f of filas) { if (f) { txt(f, W - M, y, { align: 'right' }); y += 4; } }

  y = 58;
  doc.setFillColor(...NAVY); doc.rect(M, y, ANCHO, 0.6, 'F');
  y += 10;
  doc.setFont('helvetica', 'bold'); doc.setFontSize(20); set(NAVY); txt('PRESUPUESTO', M, y);
  doc.setFontSize(11); set(TEAL); txt(p.numero, W - M, y - 5, { align: 'right' });
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9); set(GRIS);
  txt('Fecha: ' + formatoFecha(p.fecha), W - M, y, { align: 'right' });
  txt('Válido hasta: ' + formatoFecha(sumarDias(p.fecha, p.validezDias)) + ` (${p.validezDias} días)`, W - M, y + 4.5, { align: 'right' });

  // Cliente y piscina
  y += 12;
  const colW = (ANCHO - 6) / 2;
  const bloque = (x, titulo, filas) => {
    doc.setFont('helvetica', 'bold'); doc.setFontSize(8); set(TEAL); txt(titulo, x, y);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); set(NAVY);
    let yy = y + 5;
    for (const f of filas) { for (const l of lineasDe(f, colW)) { txt(l, x, yy); yy += 4.5; } }
    return yy;
  };
  const c = p.cliente, pi = p.piscina;
  const y1 = bloque(M, 'CLIENTE' + (c.tipo === 'comunidad' ? ' (COMUNIDAD)' : ''), [
    c.nombre, c.direccion, c.telefono && 'Tel.: ' + c.telefono, c.email].filter(Boolean));
  const medidas = [pi.medidas, pi.volumen && `${pi.volumen} m³`].filter(Boolean).join(' · ');
  const y2 = bloque(M + colW + 6, 'PISCINA', [
    medidas && 'Medidas: ' + medidas, 'Tratamiento: ' + (pi.tipo === 'sal' ? 'electrólisis salina' : 'cloro'), pi.notas].filter(Boolean));
  y = Math.max(y1, y2) + 4;

  // Tabla
  const cols = { c: M + 2, d: M + 48, q: M + 128, p: M + 154, i: M + ANCHO - 2 };
  const wC = 42, wD = 58;
  const cabeceraTabla = () => {
    doc.setFillColor(...NAVY); doc.rect(M, y, ANCHO, 7, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5); doc.setTextColor(255, 255, 255);
    txt('Concepto', cols.c, y + 4.8); txt('Descripción', cols.d, y + 4.8);
    txt('Cant.', cols.q, y + 4.8, { align: 'right' }); txt('Precio', cols.p, y + 4.8, { align: 'right' });
    txt('Importe', cols.i, y + 4.8, { align: 'right' });
    y += 7;
  };
  const LIMITE = H - 28;
  const nuevaPagina = () => {
    doc.addPage(); y = 18;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); set(GRIS);
    txt(`${a.nombreComercial} · Presupuesto ${p.numero} (continuación)`, M, y); y += 5;
  };
  cabeceraTabla();
  p.lineas.forEach((l, i) => {
    const lc = lineasDe(l.concepto, wC), ld = lineasDe(l.descripcion, wD);
    const n = Math.max(lc.length, ld.length, 1);
    const alto = n * 4.2 + 3.5;
    if (y + alto > LIMITE) { nuevaPagina(); cabeceraTabla(); }
    if (i % 2 === 1) { doc.setFillColor(...CLARO); doc.rect(M, y, ANCHO, alto, 'F'); }
    doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5); set(NAVY);
    lc.forEach((s, k) => txt(s, cols.c, y + 4.5 + k * 4.2));
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8); set(GRIS);
    ld.forEach((s, k) => txt(s, cols.d, y + 4.5 + k * 4.2));
    doc.setFontSize(8.5); set(NAVY);
    const unidad = l.unidad && l.unidad.startsWith('€/') ? l.unidad.slice(2) : (l.unidad === 'ud' ? '' : l.unidad || '');
    txt(formatoCantidad(l.cantidad) + (unidad ? ' ' + unidad : ''), cols.q, y + 4.5, { align: 'right' });
    txt(eur(l.precio), cols.p, y + 4.5, { align: 'right' });
    txt(eur(importeLinea(l)), cols.i, y + 4.5, { align: 'right' });
    y += alto;
  });
  doc.setDrawColor(...NAVY); doc.setLineWidth(0.3); doc.line(M, y, M + ANCHO, y);

  // Totales (bloque indivisible)
  const filasT = [['Subtotal', eur(t.subtotal)]];
  if (t.descuento > 0) {
    const d = p.descuento;
    filasT.push([`Descuento${d.tipo === 'porcentaje' ? ' (' + formatoCantidad(d.valor) + ' %)' : ''}`, '-' + eur(t.descuento)]);
    filasT.push(['Base imponible', eur(t.baseImponible)]);
  } else filasT[0][0] = 'Base imponible';
  filasT.push([`IVA (${formatoCantidad(p.iva)} %)`, eur(t.iva)]);
  if (y + filasT.length * 5.5 + 16 > LIMITE) nuevaPagina();
  y += 6;
  const xl = M + ANCHO - 80;
  doc.setFontSize(9.5);
  for (const [k, v] of filasT) {
    doc.setFont('helvetica', 'normal'); set(GRIS); txt(k, xl, y);
    set(NAVY); txt(v, M + ANCHO - 2, y, { align: 'right' }); y += 5.5;
  }
  y += 1;
  doc.setFillColor(...NAVY); doc.rect(xl - 4, y - 5, 84, 10, 'F');
  doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(255, 255, 255);
  txt('TOTAL', xl, y + 1.5); txt(eur(t.total), M + ANCHO - 2, y + 1.5, { align: 'right' });
  y += 14;

  // Condiciones
  if (p.condiciones && p.condiciones.trim()) {
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5);
    const cl = lineasDe(p.condiciones, ANCHO);
    if (y + 10 > LIMITE) nuevaPagina();
    doc.setFont('helvetica', 'bold'); doc.setFontSize(8); set(TEAL); txt('CONDICIONES Y OBSERVACIONES', M, y); y += 5;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); set(NAVY);
    for (const s of cl) { if (y > LIMITE) { nuevaPagina(); doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); set(NAVY); } txt(s, M, y); y += 4.2; }
  }
  if (a.iban) {
    y += 3; if (y > LIMITE) nuevaPagina();
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); set(NAVY); txt('IBAN: ' + a.iban, M, y);
  }

  // Pie en todas las páginas
  const n = doc.getNumberOfPages();
  for (let i = 1; i <= n; i++) {
    doc.setPage(i);
    doc.setDrawColor(...TEAL); doc.setLineWidth(0.4); doc.line(M, H - 17, W - M, H - 17);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8); set(GRIS);
    txt([a.nombreComercial, a.telefono, a.email, a.web].filter(Boolean).join('  ·  '), M, H - 12);
    txt(`Página ${i} de ${n}`, W - M, H - 12, { align: 'right' });
  }
  const nombre = nombreArchivo(p.numero, apellidoCliente(c.nombre, c.tipo));
  return { blob: doc.output('blob'), nombre };
}
