// Modelo didático simplificado, não validado experimentalmente.
globalThis.Modelo = {
  novo: (semente = 1) => ({ t: 0, cmd: 0, vEst: 0, semDados: 0, abortado: false, rng: semente | 0 }),
  passo(s, c) {
    s.t += v('dt');
    const vs = Escoamento.velocidade(c.ventoinha), dp = Escoamento.pressao(vs, c.cpReal, c.angulo), A = Escoamento.areaBocal(c.bocal);
    const lido = Sensores.ler(s, dp, c.sensor);
    Controle.comunicar(s, c.falhaCan);
    if (!c.falhaCan) s.vEst += 0.5 * (v('cp') * Math.sqrt(2 * lido / v('rho')) - s.vEst);
    const qMax = c.bomba * (1 - v('perdaFiltro') * c.filtro / 100);
    const alvo = s.vEst * A * 60000;
    const qBomba = Controle.bomba(s, alvo, qMax);
    const qBocal = Math.max(0, qBomba - (c.vazamento ? v('vazamento') : 0));
    const indice = vs > 0 ? qBocal / (vs * A * 60000) * 100 : 0;
    return { vs, dp, lido, qBomba, qMax, indice, saturada: alvo > qMax, abortado: s.abortado };
  }
};
