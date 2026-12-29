// Pontos de medição em 2 diâmetros. Perfil 1/7 é premissa (turbulento, axissimétrico).
globalThis.Varredura = {
  posicoes() {
    const d = v('dutoDi'), min = v('afastamento');
    return [0.067, 0.25, 0.75, 0.933].map(f => Math.min(d - min, Math.max(min, f * d)));
  },
  pontos() { return ['A', 'B'].flatMap(diam => this.posicoes().map((mm, i) => ({ nome: diam + (i + 1), mm }))); },
  fator(mm) {
    const R = v('dutoDi') / 2, r = Math.abs(mm - R);
    return (1 - r / R) ** (1 / 7) / (98 / 120); // 98/120: média de área do perfil 1/7
  }
};
