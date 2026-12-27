const test = require('node:test'), assert = require('node:assert');
require('../emulador-isocinetico/modelo.js');
const base = { ventoinha: 50, sensor: 'baixa', bomba: 40, filtro: 0, vazamento: false, falhaCan: false };
const rodar = (c, s = Modelo.novo(), n = 100) => { let r; for (let i = 0; i < n; i++) r = Modelo.passo(s, { ...base, ...c }); return r; };
test('nominal fica na faixa', () => { const r = rodar({}); assert(r.indice > 95 && r.indice < 105, r.indice); });
test('bomba de 40 L/min satura a 18,5 m/s', () => { const r = rodar({ ventoinha: 100 }); assert(r.saturada && r.indice < 90); });
test('vazamento invalida a amostra', () => assert(rodar({ vazamento: true }).indice < 90));
test('MAP não serve em baixa velocidade', () => { const r = rodar({ sensor: 'map', ventoinha: 30 }); assert(Math.abs(r.indice - 100) > 10, r.indice); });
test('ECU muda aborta e trava', () => { const s = Modelo.novo(); rodar({}, s); assert(!rodar({ falhaCan: true }, s, 1).abortado); assert(rodar({ falhaCan: true }, s, 3).abortado); const r = rodar({}, s); assert(r.abortado && r.qBomba === 0); });
