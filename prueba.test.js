// Ejecuta: node --test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const codigo = html.match(/<script id="motor">([\s\S]*?)<\/script>/)[1];
const caja = { exports: {} };
new Function('module', codigo)(caja);
const M = caja.exports;
const ver = (...b) => new DataView(Uint8Array.from(b).buffer);
const dias = n => new Date(Date.UTC(2026, 11, 22) - n * M.DIA).toISOString();

test('peso estándar en kilos: 14480 x 0,005 = 72,4', () => {
  assert.deepEqual(M.leerPeso(ver(0x00, 0x90, 0x38)), { kg: 72.4 });
});
test('peso estándar en libras: 160,00 lb = 72,575 kg', () => {
  assert.deepEqual(M.leerPeso(ver(0x01, 0x80, 0x3e)), { kg: 72.575 });
});
test('mensajes cortos o fallidos no inventan un peso', () => {
  assert.equal(M.leerPeso(ver(0x00, 0x90)), null);
  assert.equal(M.leerPeso(ver(0x00, 0xff, 0xff)), null);
  assert.equal(M.leerComposicion(ver(0x00, 0x04, 0xfa, 0x00)), null);
  // anuncian fecha o altura y no llega
  assert.equal(M.leerPeso(ver(0x02, 0x90, 0x38)), null);
  assert.equal(M.leerComposicion(ver(0x00, 0x0c, 0xfa, 0x00, 0x90, 0x38)), null);
});
test('composición: salta los campos opcionales antes del peso', () => {
  // bits 1 (fecha, 7 bytes), 9 (impedancia, 2) y 10 (peso); grasa 25,0 %
  const v = ver(0x02, 0x06, 0xfa, 0x00, 0xea, 0x07, 12, 22, 7, 30, 0, 0x10, 0x27, 0x90, 0x38);
  assert.deepEqual(M.leerComposicion(v), { grasa: 25, kg: 72.4 });
});
test('servicio adicional: acepta corto y completo, rechaza lo demás', () => {
  assert.equal(M.normalizarServicio('0xFFF0'), '0000fff0-0000-1000-8000-00805f9b34fb');
  assert.equal(M.normalizarServicio(''), null);
  assert.throws(() => M.normalizarServicio('hola'));
});
test('números con coma y límites', () => {
  assert.equal(M.numero('72,4'), 72.4);
  assert.ok(Number.isNaN(M.numero('72 kg')));
  assert.equal(M.pesoValido(1), false);
  assert.equal(M.pesoValido(300), true);
});
test('ritmo: bajar 0,1 kg al día son 0,7 kg por semana', () => {
  const rs = [20, 14, 7, 0].map(n => ({ fecha: dias(n), kg: 70 + n * 0.1 }));
  assert.ok(Math.abs(M.ritmo(rs, Date.UTC(2026, 11, 22)) + 0.7) < 1e-6);
  assert.equal(M.ritmo(rs.slice(2), Date.UTC(2026, 11, 22)), null);
});
test('promedio usa solo los 7 días anteriores', () => {
  const p = M.promedios([{ fecha: dias(10), kg: 80 }, { fecha: dias(2), kg: 70 }, { fecha: dias(0), kg: 72 }]);
  assert.equal(p.at(-1).kg, 71);
});
test('la planilla exportada se puede volver a cargar', () => {
  const rs = [{ fecha: dias(1), kg: 72.4, grasa: 25 }, { fecha: dias(0), kg: 72 }];
  assert.deepEqual(M.deCSV('\ufeff' + M.aCSV(rs)), { buenas: rs, malas: 0 });
  assert.equal(M.deCSV('fecha;peso_kg\nayer;72').malas, 1);
});
