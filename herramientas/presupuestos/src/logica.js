// Funciones puras: numeración, totales, formato. Importes siempre en céntimos (enteros).

export function trimestre(fecha) {
  return Math.floor(fecha.getMonth() / 3) + 1;
}

const pad = (n, l) => String(n).padStart(l, '0');

export function formatoNumero(anio, trim, contador) {
  return `P-${anio}-${pad(trim, 2)}${pad(contador, 3)}`;
}

// contador = { anio, siguiente }. Devuelve el número que toca para `fecha`
// y el contador actualizado. El contador solo se reinicia al cambiar de año.
export function siguienteNumero(contador, fecha) {
  const anio = fecha.getFullYear();
  let sig = contador && contador.anio === anio ? contador.siguiente : 1;
  if (!Number.isInteger(sig) || sig < 1) sig = 1;
  return {
    numero: formatoNumero(anio, trimestre(fecha), sig),
    contador: { anio, siguiente: sig + 1 },
  };
}

// Vista previa sin consumir.
export function proximoNumero(contador, fecha) {
  return siguienteNumero(contador, fecha).numero;
}

export function aCentimos(euros) {
  return Math.round((Number(euros) + Number.EPSILON) * 100);
}

// Acepta "1.234,56", "33,33", "33.33"
export function parseDecimal(texto) {
  if (typeof texto === 'number') return texto;
  let s = String(texto ?? '').trim().replace(/\s|€/g, '');
  if (!s) return 0;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
}

export function importeLinea(linea) {
  return Math.round((Number(linea.cantidad) || 0) * (Number(linea.precio) || 0));
}

// linea.precio en céntimos. descuento = { tipo: 'porcentaje'|'importe', valor } (valor: % o céntimos)
export function calcularTotales(lineas, descuento, ivaPct) {
  const base = lineas.reduce((a, l) => a + importeLinea(l), 0);
  let desc = 0;
  if (descuento && Number(descuento.valor) > 0) {
    desc = descuento.tipo === 'porcentaje'
      ? Math.round(base * Math.min(Number(descuento.valor), 100) / 100)
      : Math.round(Number(descuento.valor));
  }
  desc = Math.max(0, Math.min(desc, base));
  const baseImponible = base - desc;
  const iva = Math.round(baseImponible * (Number(ivaPct) || 0) / 100);
  return { subtotal: base, descuento: desc, baseImponible, iva, total: baseImponible + iva };
}

const fmtEur = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
const fmtNum = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Siempre con separador de miles (Intl omite el de miles en 4 cifras con es-ES).
export function formatoEuros(centimos) {
  const neg = centimos < 0;
  const abs = Math.abs(centimos);
  const ent = Math.floor(abs / 100);
  const dec = pad(abs % 100, 2);
  const miles = String(ent).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${neg ? '-' : ''}${miles},${dec}\u00a0€`;
}

export function formatoCantidad(n) {
  return Number.isInteger(n) ? String(n) : new Intl.NumberFormat('es-ES', { maximumFractionDigits: 3 }).format(n);
}

export function formatoFecha(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

export function fechaISO(fecha) {
  return `${fecha.getFullYear()}-${pad(fecha.getMonth() + 1, 2)}-${pad(fecha.getDate(), 2)}`;
}

export function sumarDias(iso, dias) {
  const [y, m, d] = iso.split('-').map(Number);
  return fechaISO(new Date(y, m - 1, d + dias));
}

export function nombreArchivo(numero, cliente) {
  const ap = String(cliente || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return `${numero}${ap ? '_' + ap : ''}.pdf`;
}

// Apellido para el nombre de archivo: último token del nombre (o nombre completo si es comunidad).
export function apellidoCliente(nombre, tipo) {
  const partes = String(nombre || '').trim().split(/\s+/).filter(Boolean);
  if (!partes.length) return '';
  return tipo === 'comunidad' ? partes.join(' ') : partes.slice(-1)[0];
}
