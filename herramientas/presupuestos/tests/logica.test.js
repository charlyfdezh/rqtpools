import { describe, it, expect } from 'vitest';
import * as L from '../src/logica.js';

describe('numeración', () => {
  it('trimestre de cada mes', () => {
    const t = Array.from({ length: 12 }, (_, m) => L.trimestre(new Date(2026, m, 15)));
    expect(t).toEqual([1,1,1,2,2,2,3,3,3,4,4,4]);
  });
  it('primer número de dic 2026', () => {
    expect(L.siguienteNumero(null, new Date(2026, 11, 6)).numero).toBe('P-2026-04001');
  });
  it('correlativo sin reiniciar por trimestre', () => {
    let c = { anio: 2026, siguiente: 1 };
    let r = L.siguienteNumero(c, new Date(2026, 8, 30)); expect(r.numero).toBe('P-2026-03001');
    r = L.siguienteNumero(r.contador, new Date(2026, 9, 1)); expect(r.numero).toBe('P-2026-04002');
  });
  it('cambio de año reinicia', () => {
    const r = L.siguienteNumero({ anio: 2026, siguiente: 57 }, new Date(2027, 0, 5));
    expect(r.numero).toBe('P-2027-01001');
    expect(r.contador).toEqual({ anio: 2027, siguiente: 2 });
  });
  it('contador manual', () => {
    const r = L.siguienteNumero({ anio: 2026, siguiente: 120 }, new Date(2026, 11, 6));
    expect(r.numero).toBe('P-2026-04120');
  });
});

describe('totales', () => {
  const l = (cantidad, precio) => ({ cantidad, precio });
  it('3 x 33,33', () => {
    const t = L.calcularTotales([l(3, 3333)], null, 21);
    expect(t.baseImponible).toBe(9999);
    expect(t.iva).toBe(2100); // 20,9979 -> 21,00
    expect(t.total).toBe(12099);
  });
  it('descuento porcentaje', () => {
    const t = L.calcularTotales([l(1, 10000), l(2, 5000)], { tipo: 'porcentaje', valor: 10 }, 21);
    expect(t).toEqual({ subtotal: 20000, descuento: 2000, baseImponible: 18000, iva: 3780, total: 21780 });
  });
  it('descuento importe y tope', () => {
    expect(L.calcularTotales([l(1, 10000)], { tipo: 'importe', valor: 2500 }, 21).baseImponible).toBe(7500);
    expect(L.calcularTotales([l(1, 1000)], { tipo: 'importe', valor: 5000 }, 21).total).toBe(0);
  });
  it('cantidades decimales', () => {
    expect(L.importeLinea(l(12.5, 1250))).toBe(15625);
    expect(L.importeLinea(l(0.333, 100))).toBe(33);
  });
  it('sin líneas', () => {
    expect(L.calcularTotales([], null, 21).total).toBe(0);
  });
});

describe('formato', () => {
  it('euros es-ES', () => {
    expect(L.formatoEuros(123456)).toBe('1.234,56\u00a0€');
    expect(L.formatoEuros(5)).toBe('0,05\u00a0€');
    expect(L.formatoEuros(100000000)).toBe('1.000.000,00\u00a0€');
  });
  it('parseDecimal', () => {
    expect(L.parseDecimal('1.234,56')).toBe(1234.56);
    expect(L.parseDecimal('33,33')).toBe(33.33);
    expect(L.parseDecimal('33.33')).toBe(33.33);
    expect(L.aCentimos(33.33)).toBe(3333);
    expect(L.aCentimos(1.005)).toBe(101);
  });
  it('fechas y archivo', () => {
    expect(L.formatoFecha('2026-12-06')).toBe('06/12/2026');
    expect(L.sumarDias('2026-12-06', 30)).toBe('2027-01-05');
    expect(L.nombreArchivo('P-2026-04001', 'Muñoz Peña')).toBe('P-2026-04001_Munoz-Pena.pdf');
    expect(L.apellidoCliente('Juan García López', 'particular')).toBe('López');
  });
});
