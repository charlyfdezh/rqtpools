// Persistencia en localStorage (solo en este dispositivo).
import { siguienteNumero, fechaISO } from './logica.js';

const K = { ajustes: 'rqt.ajustes', catalogo: 'rqt.catalogo', presupuestos: 'rqt.presupuestos' };
const PEND = '[Pendiente]';

export const AJUSTES_DEFECTO = {
  nombreComercial: 'RQT Pools',
  nombreLegal: PEND,
  nif: PEND,
  domicilio: PEND,
  telefono: '+34 678 13 70 51',
  email: 'hola@rqtpools.com',
  web: 'rqtpools.com',
  iban: '',
  iva: 21,
  validezDias: 30,
  condiciones:
    'Forma de pago: 50 % a la aceptación del presupuesto y 50 % al finalizar el trabajo, por transferencia bancaria.\n' +
    'Presupuesto válido durante el plazo indicado desde su fecha de emisión.\n' +
    'Los productos químicos no están incluidos salvo indicación expresa.\n' +
    'Precios sin IVA; el IVA se desglosa en el total.',
  contador: { anio: new Date().getFullYear(), siguiente: 1 },
};

// Precios en céntimos, sin IVA. EJEMPLO: pendientes de revisar por Carlos.
const ej = (nombre, descripcion, unidad, euros) => ({
  id: 'c' + Math.random().toString(36).slice(2, 9), nombre, descripcion, unidad,
  precio: Math.round(euros * 100), ejemplo: true,
});
export const CATALOGO_DEFECTO = () => [
  ej('Mantenimiento de piscina de chalet (temporada)', 'Visita periódica: limpieza, control y ajuste de pH y desinfectante, revisión de equipos.', '€/mes', 150),
  ej('Mantenimiento de piscina de comunidad', 'Visitas periódicas, control de parámetros según normativa y registro de analíticas.', '€/mes', 320),
  ej('Tratamiento de choque (agua verde/turbia)', 'Recuperación del agua: limpieza a fondo, tratamiento de choque y floculación.', 'ud', 180),
  ej('Apertura de temporada', 'Puesta en marcha: limpieza, llenado/ajuste de nivel, arranque de equipos y tratamiento inicial.', 'ud', 220),
  ej('Cierre / invernaje', 'Limpieza, tratamiento de invernaje, vaciado de circuitos y protección de equipos.', 'ud', 180),
  ej('Cambio de arena del filtro', 'Sustitución de la carga filtrante, mano de obra y material de arena de sílice.', 'ud', 280),
  ej('Cambio a vidrio filtrante', 'Sustitución de la arena por vidrio filtrante activado, mano de obra incluida.', 'ud', 320),
  ej('Detección de fugas (visita y diagnóstico)', 'Visita técnica y diagnóstico de pérdidas de agua.', 'visita', 150),
  ej('Reparación (desplazamiento + hora)', 'Desplazamiento y primera hora de mano de obra. Material aparte.', 'ud', 70),
  ej('Lona de invierno', 'Suministro e instalación de lona de invierno.', '€/m²', 12),
  ej('Cubierta de piscina', 'Presupuesto a medida según tipo y dimensiones.', 'ud', 0),
];

function leer(clave, defecto) {
  try {
    const v = localStorage.getItem(clave);
    return v ? JSON.parse(v) : defecto;
  } catch { return defecto; }
}
const escribir = (clave, v) => localStorage.setItem(clave, JSON.stringify(v));

export function getAjustes() { return { ...AJUSTES_DEFECTO, ...leer(K.ajustes, {}) }; }
export function setAjustes(a) { escribir(K.ajustes, a); }

export function getCatalogo() {
  const c = leer(K.catalogo, null);
  if (c) return c;
  const d = CATALOGO_DEFECTO();
  escribir(K.catalogo, d);
  return d;
}
export function setCatalogo(c) { escribir(K.catalogo, c); }

export function getPresupuestos() { return leer(K.presupuestos, []); }
function setPresupuestos(p) { escribir(K.presupuestos, p); }

export function getPresupuesto(id) { return getPresupuestos().find((p) => p.id === id); }

export function uid() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

export function presupuestoNuevo() {
  const a = getAjustes();
  return {
    id: uid(), numero: null, estado: 'borrador', fecha: fechaISO(new Date()), validezDias: a.validezDias,
    cliente: { nombre: '', telefono: '', email: '', direccion: '', tipo: 'particular' },
    piscina: { medidas: '', volumen: '', tipo: 'cloro', notas: '' },
    lineas: [], descuento: { tipo: 'porcentaje', valor: 0 }, iva: a.iva, condiciones: a.condiciones,
  };
}

export function asignarNumero(fecha = new Date()) {
  const a = getAjustes();
  const r = siguienteNumero(a.contador, fecha);
  setAjustes({ ...a, contador: r.contador });
  return r.numero;
}

export function guardarPresupuesto(p) {
  if (!p.numero) p.numero = asignarNumero(new Date());
  p.actualizado = new Date().toISOString();
  const lista = getPresupuestos();
  const i = lista.findIndex((x) => x.id === p.id);
  if (i >= 0) lista[i] = p; else lista.unshift(p);
  setPresupuestos(lista);
  return p;
}

export function duplicarPresupuesto(id) {
  const o = getPresupuesto(id);
  if (!o) return null;
  const c = JSON.parse(JSON.stringify(o));
  c.id = uid(); c.numero = null; c.estado = 'borrador'; c.fecha = fechaISO(new Date());
  return guardarPresupuesto(c);
}

export function borrarPresupuesto(id) { setPresupuestos(getPresupuestos().filter((p) => p.id !== id)); }

export function cambiarEstado(id, estado) {
  const lista = getPresupuestos();
  const p = lista.find((x) => x.id === id);
  if (p) { p.estado = estado; setPresupuestos(lista); }
}

export function exportarCopia() {
  return JSON.stringify({ app: 'presupuestos-rqt', version: 1, exportado: new Date().toISOString(),
    ajustes: getAjustes(), catalogo: getCatalogo(), presupuestos: getPresupuestos() }, null, 2);
}

export function importarCopia(texto) {
  let d;
  try { d = JSON.parse(texto); } catch { throw new Error('El archivo no es una copia válida.'); }
  if (!d || d.app !== 'presupuestos-rqt' || !Array.isArray(d.presupuestos) || !Array.isArray(d.catalogo) || typeof d.ajustes !== 'object')
    throw new Error('El archivo no es una copia de Presupuestos RQT.');
  setAjustes(d.ajustes); setCatalogo(d.catalogo); setPresupuestos(d.presupuestos);
  return d.presupuestos.length;
}

export function datosPendientes() {
  const a = getAjustes();
  return [a.nombreLegal, a.nif, a.domicilio].some((v) => !v || v.includes(PEND));
}
