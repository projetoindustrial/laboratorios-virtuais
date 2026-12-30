(function (g) {
  const erro = (s, dp = 0) => v({ baixa: 'erroBaixa', dpf: 'erroDpf', map: 'erroMap' }[s]) + (s === 'baixa' ? v('spanBaixa') / 100 * Math.abs(dp) : 0);
  // gerador com semente (mulberry32): o estado fica em s.rng
  function aleatorio(s) {
    s.rng = (s.rng + 0x6D2B79F5) | 0;
    let t = Math.imul(s.rng ^ (s.rng >>> 15), 1 | s.rng);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const bruto = (s, dp, tipo) => dp + erro(tipo, dp) * (0.5 * Math.sin(s.t * 0.7) + 0.2 * (2 * aleatorio(s) - 1));
  const ler = (s, dp, tipo) => Math.max(0, bruto(s, dp, tipo));
  g.Sensores = { erro, aleatorio, ler, bruto };
})(globalThis);
