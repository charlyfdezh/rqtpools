import * as L from './logica.js';
import * as S from './store.js';
import { generarPdf } from './pdf.js';

const app = document.getElementById('app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const euros = (c) => L.formatoEuros(c);
const eurosInput = (c) => (c / 100).toFixed(2).replace('.', ',');
const ESTADOS = ['borrador', 'enviado', 'aceptado', 'rechazado'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

let pres = null;       // presupuesto en edición
let busqueda = '';
let cat = null;        // copia de trabajo del catálogo en Ajustes

// ---------- utilidades de UI ----------
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 3000);
}

function modal(html) {
  const m = document.getElementById('modal');
  m.innerHTML = `<div class="box" role="dialog" aria-modal="true">${html}</div>`;
  m.hidden = false;
  return m;
}
const cerrarModal = () => { document.getElementById('modal').hidden = true; };

function confirmar(titulo, texto, ok = 'Aceptar', peligro = false) {
  return new Promise((res) => {
    const m = modal(`<h2>${esc(titulo)}</h2><p>${esc(texto)}</p>
      <div class="barra"><button id="m-no">Cancelar</button><button id="m-si" class="${peligro ? 'dan' : 'pri'}">${esc(ok)}</button></div>`);
    const fin = (v) => { cerrarModal(); res(v); };
    m.querySelector('#m-no').onclick = () => fin(false);
    m.querySelector('#m-si').onclick = () => fin(true);
  });
}

function descargar(blob, nombre) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function actualizarAviso() {
  const av = document.getElementById('aviso');
  av.hidden = !S.datosPendientes();
  av.textContent = 'Faltan datos fiscales de la empresa (nombre legal, NIF o domicilio). Complétalos en Ajustes antes de enviar presupuestos.';
}

function nav(vista) {
  document.querySelectorAll('[data-nav]').forEach((b) => b.classList.toggle('on', b.dataset.nav === vista));
  actualizarAviso();
}
document.querySelectorAll('[data-nav]').forEach((b) => (b.onclick = () => (b.dataset.nav === 'ajustes' ? vistaAjustes() : vistaHistorial())));

// ---------- Historial ----------
function vistaHistorial() {
  nav('historial'); pres = null;
  const a = S.getAjustes();
  app.innerHTML = `
    <h1>Presupuestos</h1>
    <div class="barra"><button id="nuevo" class="pri">+ Nuevo presupuesto</button></div>
    <input id="buscar" type="search" placeholder="Buscar por cliente o número" value="${esc(busqueda)}" aria-label="Buscar">
    <p class="mut">Siguiente número: <b>${L.proximoNumero(a.contador, new Date())}</b></p>
    <div id="lista"></div>`;
  document.getElementById('nuevo').onclick = () => { pres = S.presupuestoNuevo(); vistaEditor(); };
  document.getElementById('buscar').oninput = (e) => { busqueda = e.target.value; pintarLista(); };
  pintarLista();
}

function pintarLista() {
  const q = busqueda.trim().toLowerCase();
  const lista = S.getPresupuestos().filter((p) => !q || (p.numero || '').toLowerCase().includes(q) || (p.cliente.nombre || '').toLowerCase().includes(q));
  const el = document.getElementById('lista');
  if (!lista.length) { el.innerHTML = `<p class="mut">${q ? 'Sin resultados.' : 'Aún no hay presupuestos guardados.'}</p>`; return; }
  el.innerHTML = lista.map((p) => {
    const t = L.calcularTotales(p.lineas, p.descuento, p.iva);
    return `<div class="card" data-id="${p.id}">
      <div class="item"><span class="num">${esc(p.numero)}</span><span class="tot">${euros(t.total)}</span></div>
      <div>${esc(p.cliente.nombre) || '<i>Sin cliente</i>'} <span class="mut">· ${L.formatoFecha(p.fecha)}</span></div>
      <div class="barra">
        <select class="est" data-a="estado" aria-label="Estado">${ESTADOS.map((e) => `<option value="${e}" ${e === p.estado ? 'selected' : ''}>${cap(e)}</option>`).join('')}</select>
        <button class="sm" data-a="abrir">Abrir</button>
        <button class="sm" data-a="dup">Duplicar</button>
        <button class="sm dan" data-a="borrar">Borrar</button>
      </div></div>`;
  }).join('');
  el.onclick = async (e) => {
    const b = e.target.closest('[data-a]'); if (!b || b.tagName === 'SELECT') return;
    const id = b.closest('[data-id]').dataset.id;
    if (b.dataset.a === 'abrir') { pres = S.getPresupuesto(id); vistaEditor(); }
    if (b.dataset.a === 'dup') { const n = S.duplicarPresupuesto(id); toast('Duplicado como ' + n.numero); vistaHistorial(); }
    if (b.dataset.a === 'borrar') {
      const p = S.getPresupuesto(id);
      if (await confirmar('Borrar presupuesto', `Se borrará ${p.numero} (${p.cliente.nombre || 'sin cliente'}). No se puede deshacer.`, 'Borrar', true)) { S.borrarPresupuesto(id); pintarLista(); }
    }
  };
  el.onchange = (e) => { if (e.target.dataset.a === 'estado') S.cambiarEstado(e.target.closest('[data-id]').dataset.id, e.target.value); };
}

// ---------- Editor ----------
const campo = (etq, ruta, valor, extra = '') => `<div><label>${etq}<input data-b="${ruta}" value="${esc(valor)}" ${extra}></label></div>`;

function vistaEditor() {
  nav('');
  const p = pres, a = S.getAjustes();
  const puedeCompartir = !!(navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.pdf', { type: 'application/pdf' })] }));
  app.innerHTML = `
    <h1>${p.numero ? esc(p.numero) : 'Nuevo presupuesto'}</h1>
    ${p.numero ? '' : `<p class="mut">El número (${L.proximoNumero(a.contador, new Date())}) se asigna al guardar.</p>`}
    <div class="card"><h2>Cliente</h2><div class="grid c2">
      ${campo('Nombre', 'cliente.nombre', p.cliente.nombre, 'autocomplete="off"')}
      <div><label>Tipo<select data-b="cliente.tipo"><option value="particular" ${p.cliente.tipo === 'particular' ? 'selected' : ''}>Particular</option><option value="comunidad" ${p.cliente.tipo === 'comunidad' ? 'selected' : ''}>Comunidad</option></select></label></div>
      ${campo('Teléfono', 'cliente.telefono', p.cliente.telefono, 'type="tel"')}
      ${campo('Email', 'cliente.email', p.cliente.email, 'type="email"')}
      ${campo('Dirección / municipio', 'cliente.direccion', p.cliente.direccion)}
    </div></div>
    <div class="card"><h2>Piscina</h2><div class="grid c2">
      ${campo('Medidas aproximadas', 'piscina.medidas', p.piscina.medidas, 'placeholder="8 x 4 m"')}
      ${campo('Volumen (m³)', 'piscina.volumen', p.piscina.volumen, 'inputmode="decimal"')}
      <div><label>Tratamiento<select data-b="piscina.tipo"><option value="cloro" ${p.piscina.tipo === 'cloro' ? 'selected' : ''}>Cloro</option><option value="sal" ${p.piscina.tipo === 'sal' ? 'selected' : ''}>Sal</option></select></label></div>
      ${campo('Notas', 'piscina.notas', p.piscina.notas)}
    </div></div>
    <div class="card"><div class="grid c3">
      <div><label>Fecha<input type="date" data-b="fecha" value="${p.fecha}"></label></div>
      ${campo('Validez (días)', 'validezDias', p.validezDias, 'inputmode="numeric"')}
      <div><label>Estado<select data-b="estado">${ESTADOS.map((e) => `<option value="${e}" ${e === p.estado ? 'selected' : ''}>${cap(e)}</option>`).join('')}</select></label></div>
    </div></div>
    <div class="card"><h2>Líneas</h2><div id="lineas"></div>
      <div class="barra"><button id="add-cat" class="pri">+ Del catálogo</button><button id="add-libre">+ Línea libre</button></div>
    </div>
    <div class="card"><div class="grid c3">
      <div><label>Descuento<select id="d-tipo"><option value="porcentaje" ${p.descuento.tipo === 'porcentaje' ? 'selected' : ''}>Porcentaje (%)</option><option value="importe" ${p.descuento.tipo === 'importe' ? 'selected' : ''}>Importe (€)</option></select></label></div>
      <div><label>Valor<input id="d-valor" inputmode="decimal" value="${p.descuento.valor ? (p.descuento.tipo === 'importe' ? eurosInput(p.descuento.valor) : String(p.descuento.valor).replace('.', ',')) : ''}" placeholder="0"></label></div>
      ${campo('IVA (%)', 'iva', p.iva, 'inputmode="decimal"')}
    </div><div id="totales" class="totales" style="margin-top:12px"></div></div>
    <div class="card"><label>Condiciones y observaciones<textarea data-b="condiciones" rows="6">${esc(p.condiciones)}</textarea></label></div>
    <div class="fija">
      <button id="guardar" class="pri">Guardar</button>
      <button id="pdf">Descargar PDF</button>
      ${puedeCompartir ? '<button id="compartir">Compartir</button>' : ''}
    </div>`;
  pintarLineas(); pintarTotales();

  app.oninput = (e) => {
    const t = e.target;
    if (t.dataset.b) { fijar(t.dataset.b, t.value); pintarTotales(); }
    else if (t.id === 'd-valor' || t.id === 'd-tipo') { leerDescuento(); pintarTotales(); }
    else if (t.dataset.l) {
      const l = pres.lineas[+t.closest('[data-i]').dataset.i], k = t.dataset.l;
      if (k === 'cantidad') l.cantidad = L.parseDecimal(t.value);
      else if (k === 'precio') l.precio = L.aCentimos(L.parseDecimal(t.value));
      else l[k] = t.value;
      pintarTotales(); actualizarImporte(t.closest('[data-i]'));
    }
  };
  app.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'add-cat') return elegirCatalogo();
    if (b.id === 'add-libre') { pres.lineas.push({ concepto: '', descripcion: '', unidad: 'ud', cantidad: 1, precio: 0 }); pintarLineas(); pintarTotales(); }
    if (b.id === 'guardar') guardar(true);
    if (b.id === 'pdf') hacerPdf(false);
    if (b.id === 'compartir') hacerPdf(true);
    if (b.dataset.m) {
      const i = +b.closest('[data-i]').dataset.i, ls = pres.lineas;
      if (b.dataset.m === 'del') ls.splice(i, 1);
      if (b.dataset.m === 'up' && i > 0) [ls[i - 1], ls[i]] = [ls[i], ls[i - 1]];
      if (b.dataset.m === 'down' && i < ls.length - 1) [ls[i + 1], ls[i]] = [ls[i], ls[i + 1]];
      pintarLineas(); pintarTotales();
    }
  };
  app.onchange = app.oninput;
}

function fijar(ruta, valor) {
  const k = ruta.split('.'); let o = pres;
  while (k.length > 1) o = o[k.shift()];
  const f = k[0];
  if (ruta === 'iva') o[f] = L.parseDecimal(valor);
  else if (ruta === 'validezDias') o[f] = Math.max(0, Math.round(L.parseDecimal(valor)));
  else o[f] = valor;
}

function leerDescuento() {
  const tipo = document.getElementById('d-tipo').value;
  const v = L.parseDecimal(document.getElementById('d-valor').value);
  pres.descuento = { tipo, valor: tipo === 'importe' ? L.aCentimos(v) : v };
}

function pintarLineas() {
  const el = document.getElementById('lineas');
  if (!pres.lineas.length) { el.innerHTML = '<p class="mut">Sin líneas. Añade conceptos del catálogo o libres.</p>'; return; }
  el.innerHTML = pres.lineas.map((l, i) => `<div class="linea" data-i="${i}">
    <label>Concepto<input data-l="concepto" value="${esc(l.concepto)}"></label>
    <label>Descripción<textarea data-l="descripcion" rows="2" style="min-height:60px">${esc(l.descripcion)}</textarea></label>
    <div class="fila">
      <label>Cantidad<input data-l="cantidad" inputmode="decimal" value="${String(l.cantidad).replace('.', ',')}"></label>
      <label>Precio (€)<input data-l="precio" inputmode="decimal" value="${eurosInput(l.precio)}"></label>
      <label>Unidad<input data-l="unidad" value="${esc(l.unidad)}"></label>
    </div>
    <div class="acc"><b class="imp">${euros(L.importeLinea(l))}</b>
      <span><button class="sm" data-m="up" aria-label="Subir">↑</button> <button class="sm" data-m="down" aria-label="Bajar">↓</button> <button class="sm dan" data-m="del">Quitar</button></span></div>
  </div>`).join('');
}
function actualizarImporte(div) { div.querySelector('.imp').textContent = euros(L.importeLinea(pres.lineas[+div.dataset.i])); }

function pintarTotales() {
  const t = L.calcularTotales(pres.lineas, pres.descuento, pres.iva);
  document.getElementById('totales').innerHTML = `
    <div><span>Subtotal</span><span>${euros(t.subtotal)}</span></div>
    ${t.descuento ? `<div><span>Descuento</span><span>-${euros(t.descuento)}</span></div><div><span>Base imponible</span><span>${euros(t.baseImponible)}</span></div>` : ''}
    <div><span>IVA (${L.formatoCantidad(pres.iva)} %)</span><span>${euros(t.iva)}</span></div>
    <div class="total"><span>Total</span><span id="total">${euros(t.total)}</span></div>`;
}

function elegirCatalogo() {
  const items = S.getCatalogo();
  const m = modal(`<h2>Catálogo</h2>${items.map((c, i) => `<button class="cat-op" data-c="${i}"><b>${esc(c.nombre)}</b><br><span class="mut">${euros(c.precio)} ${esc(c.unidad)}</span> ${c.ejemplo ? '<span class="badge">EJEMPLO – revisar</span>' : ''}</button>`).join('')}
    <div class="barra"><button id="m-no">Cerrar</button></div>`);
  m.querySelector('#m-no').onclick = cerrarModal;
  m.onclick = (e) => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    const c = items[+b.dataset.c];
    pres.lineas.push({ concepto: c.nombre, descripcion: c.descripcion, unidad: c.unidad, cantidad: 1, precio: c.precio });
    cerrarModal(); pintarLineas(); pintarTotales();
  };
}

function guardar(aviso) {
  const nuevo = !pres.numero;
  S.guardarPresupuesto(pres);
  if (nuevo) { app.querySelector('h1').textContent = pres.numero; const n = app.querySelector('h1 + p.mut'); if (n) n.remove(); }
  if (aviso) toast('Guardado ' + pres.numero);
}

async function hacerPdf(compartir) {
  if (!pres.lineas.length) return toast('Añade al menos una línea.');
  guardar(false);
  try {
    const { blob, nombre } = await generarPdf(pres, S.getAjustes());
    if (compartir) {
      const f = new File([blob], nombre, { type: 'application/pdf' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) {
        try { await navigator.share({ files: [f], title: pres.numero }); return; }
        catch (e) { if (e.name === 'AbortError') return; }
      }
    }
    descargar(blob, nombre);
    toast('PDF ' + nombre);
  } catch (e) { console.error(e); toast('No se pudo generar el PDF.'); }
}

// ---------- Ajustes ----------
function vistaAjustes() {
  nav('ajustes'); pres = null;
  const a = S.getAjustes();
  cat = JSON.parse(JSON.stringify(S.getCatalogo()));
  const f = (etq, k, extra = '') => `<div><label>${etq}<input data-s="${k}" value="${esc(a[k])}" ${extra}></label></div>`;
  const sig = a.contador.anio === new Date().getFullYear() ? a.contador.siguiente : 1;
  app.innerHTML = `
    <h1>Ajustes</h1>
    <div class="card"><h2>Empresa</h2><div class="grid c2">
      ${f('Nombre comercial', 'nombreComercial')}${f('Nombre legal', 'nombreLegal')}${f('NIF', 'nif')}${f('Domicilio', 'domicilio')}
      ${f('Teléfono', 'telefono')}${f('Email', 'email')}${f('Web', 'web')}${f('IBAN (opcional)', 'iban')}
    </div></div>
    <div class="card"><h2>Presupuestos</h2><div class="grid c3">
      ${f('IVA por defecto (%)', 'iva', 'inputmode="decimal"')}${f('Validez por defecto (días)', 'validezDias', 'inputmode="numeric"')}
      <div><label>Siguiente número del año (${new Date().getFullYear()})<input id="s-contador" inputmode="numeric" value="${sig}"></label></div>
    </div>
    <p class="mut" id="s-prev"></p>
    <label>Condiciones por defecto<textarea data-s="condiciones" rows="6">${esc(a.condiciones)}</textarea></label></div>
    <div class="card"><h2>Catálogo (precios sin IVA)</h2><div id="cat"></div>
      <div class="barra"><button id="cat-add">+ Añadir concepto</button></div></div>
    <div class="card"><h2>Copia de seguridad</h2>
      <p class="mut">Los datos solo están en este dispositivo. Exporta la copia para pasarla entre móvil y ordenador.</p>
      <div class="barra"><button id="exp">Exportar copia</button><button id="imp">Importar copia</button></div>
      <input type="file" id="imp-file" accept="application/json,.json" hidden></div>
    <div class="fija"><button id="s-guardar" class="pri">Guardar ajustes</button></div>`;
  pintarCat(); prevContador();

  app.oninput = (e) => {
    if (e.target.id === 's-contador') prevContador();
    if (e.target.dataset.k) {
      const c = cat[+e.target.closest('[data-i]').dataset.i], k = e.target.dataset.k;
      if (k === 'precio') { c.precio = L.aCentimos(L.parseDecimal(e.target.value)); c.ejemplo = false; e.target.closest('[data-i]').querySelector('.badge')?.remove(); }
      else c[k] = e.target.value;
    }
  };
  app.onchange = null;
  app.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'cat-add') { cat.push({ id: 'c' + Date.now().toString(36), nombre: '', descripcion: '', unidad: 'ud', precio: 0 }); pintarCat(); }
    if (b.dataset.del) {
      const i = +b.closest('[data-i]').dataset.i;
      if (await confirmar('Quitar del catálogo', `Se quitará «${cat[i].nombre || 'concepto sin nombre'}» al guardar los ajustes.`, 'Quitar', true)) { cat.splice(i, 1); pintarCat(); }
    }
    if (b.id === 's-guardar') guardarAjustes();
    if (b.id === 'exp') {
      descargar(new Blob([S.exportarCopia()], { type: 'application/json' }), `copia-presupuestos-rqt_${L.fechaISO(new Date())}.json`);
      toast('Copia exportada');
    }
    if (b.id === 'imp') document.getElementById('imp-file').click();
  };
  document.getElementById('imp-file').onchange = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    const texto = await file.text();
    e.target.value = '';
    if (!(await confirmar('Importar copia', 'Se reemplazarán los ajustes, el catálogo y el historial de este dispositivo por los de la copia.', 'Importar', true))) return;
    try { const n = S.importarCopia(texto); toast(`Copia importada (${n} presupuestos)`); vistaAjustes(); }
    catch (err) { toast(err.message); }
  };
}

function prevContador() {
  const n = Math.max(1, Math.round(L.parseDecimal(document.getElementById('s-contador').value)) || 1);
  document.getElementById('s-prev').textContent = 'El próximo presupuesto será ' + L.formatoNumero(new Date().getFullYear(), L.trimestre(new Date()), n) + '.';
}

function pintarCat() {
  document.getElementById('cat').innerHTML = cat.map((c, i) => `<div class="linea" data-i="${i}">
    ${c.ejemplo ? '<span class="badge">EJEMPLO – revisar</span>' : ''}
    <label>Concepto<input data-k="nombre" value="${esc(c.nombre)}"></label>
    <label>Descripción<textarea data-k="descripcion" rows="2" style="min-height:60px">${esc(c.descripcion)}</textarea></label>
    <div class="fila" style="grid-template-columns:1fr 1fr">
      <label>Precio sin IVA (€)<input data-k="precio" inputmode="decimal" value="${eurosInput(c.precio)}"></label>
      <label>Unidad<input data-k="unidad" value="${esc(c.unidad)}"></label></div>
    <div class="acc"><span></span><button class="sm dan" data-del="1">Quitar</button></div></div>`).join('');
}

function guardarAjustes() {
  const a = S.getAjustes();
  app.querySelectorAll('[data-s]').forEach((el) => {
    const k = el.dataset.s;
    a[k] = (k === 'iva' || k === 'validezDias') ? L.parseDecimal(el.value) : el.value;
  });
  const n = Math.max(1, Math.round(L.parseDecimal(document.getElementById('s-contador').value)) || 1);
  a.contador = { anio: new Date().getFullYear(), siguiente: n };
  S.setAjustes(a); S.setCatalogo(cat.filter((c) => c.nombre.trim()));
  actualizarAviso(); toast('Ajustes guardados');
  vistaAjustes();
}

vistaHistorial();
