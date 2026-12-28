globalThis.Escoamento = {
  velocidade: pct => pct / 100 * v('vMax'),
  // desalinhamento: só a componente axial (simplificação)
  pressao: (vel, cp = v('cp'), ang = 0) => 0.5 * v('rho') * (vel * Math.cos(ang * Math.PI / 180) / cp) ** 2,
  areaBocal: mm => Math.PI * (mm / 2000) ** 2
};
