// Calibração contra referência virtual e orçamento de incerteza (GUM, tipo B).
globalThis.Metrologia = {
  zero(sensor, desvio, semente = 1) {
    const s = { t: 0, rng: semente };
    let soma = 0;
    for (let i = 0; i < 200; i++, s.t += 0.1) soma += Sensores.bruto(s, desvio, sensor);
    return soma / 200;
  },
  cp(sensor, cpReal, desvio, zeroCorr, semente = 2) {
    const s = { t: 0, rng: semente }, pontos = [8, 13, 18.5].map(ref => {
      let soma = 0;
      for (let i = 0; i < 200; i++, s.t += 0.1) soma += Sensores.bruto(s, Escoamento.pressao(ref, cpReal) + desvio, sensor) - zeroCorr;
      return ref * Math.sqrt(v('rho') / (2 * Math.max(soma / 200, 1e-6)));
    });
    return pontos.reduce((a, b) => a + b) / pontos.length;
  },
  volume(tempC, kPa) {
    const r3 = Math.sqrt(3);
    return 2 * Math.hypot(v('uVazao') / r3, v('erroTemp') / r3 / (tempC + 273.15) * 100, v('erroPres') / r3 / kPa * 100);
  },
  incerteza(vel, sensor, bocal) {
    const r3 = Math.sqrt(3), dp = Escoamento.pressao(vel);
    const itens = [ // [fonte, incerteza-padrão relativa do índice, em %]
      ['Transdutor de pressão', 0.5 * Sensores.erro(sensor, dp) / r3 / dp * 100],
      ['Cp', v('uCp') / v('cp') * 100],
      ['Densidade do ar', 0.5 * v('uRho')],
      ['Medição de vazão', v('uVazao') / r3],
      ['Diâmetro do bocal', 2 * v('uBocal') / r3 / bocal * 100]
    ];
    return { itens, expandida: 2 * Math.hypot(...itens.map(i => i[1])) };
  }
};
