globalThis.Escoamento = {
  velocidade: pct => pct / 100 * v('vMax'),
  pressao: vel => 0.5 * v('rho') * (vel / v('cp')) ** 2,
  areaBocal: mm => Math.PI * (mm / 2000) ** 2
};
