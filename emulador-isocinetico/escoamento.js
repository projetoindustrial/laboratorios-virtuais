globalThis.Escoamento = {
  velocidade: pct => pct / 100 * v('vMax'),
  // desalinhamento: só a componente axial (simplificação)
  pressao: (vel, cp = v('cp'), ang = 0) => 0.5 * v('rho') * (vel * Math.cos(ang * Math.PI / 180) / cp) ** 2,
  perdaFiltro: (q, aumento) => v('perdaHepa') * q / 30 * (1 + aumento / 100), // kPa
  // curva linear da bomba contra a perda do filtro
  vazaoMaxima: (livre, aumento) => livre / (1 + livre * Escoamento.perdaFiltro(1, aumento) / v('pressaoMax')),
  areaBocal: mm => Math.PI * (mm / 2000) ** 2
};
