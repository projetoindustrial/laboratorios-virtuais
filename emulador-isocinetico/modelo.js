// Modelo didático simplificado, não validado experimentalmente.
globalThis.Modelo = {
  novo: (semente = 1) => ({ t: 0, cmd: 0, q: 0, eAnt: 0, vEst: 0, semDados: 0, massa: 0, temp: 25, travado: 0, disjuntor: false, abortado: false, rng: semente | 0 }),
  passo(s, c) {
    const prot = Protecao.antes(s, c);
    const vMedia = Escoamento.velocidade(prot.ventoinha), pontos = c.ponto == null ? null : Varredura.pontos(),
      vs = pontos ? vMedia * Varredura.fator(pontos[c.ponto].mm) : vMedia, dp = Escoamento.pressao(vs, c.cpReal, c.angulo), A = Escoamento.areaBocal(c.bocal);
    let lido = 0;
    for (let i = 0; i < 2; i++) { s.t += v('dt') / 2; lido += Math.max(0, Sensores.ler(s, dp + (c.desvioZero || 0), c.sensor) - (c.zeroCorr || 0)) / 2; } // aquisição a 10 Hz
    const canPassos = [1, 0].map(i => ({ t: s.t - i * v('dt') / 2, estado: Controle.comunicar(s, c.falhaCan, v('dt') / 2) }));
    const can = canPassos[1].estado;
    if (!c.falhaCan) s.vEst += 0.5 * ((c.cpUsado || v('cp')) * Math.sqrt(2 * lido / v('rho')) - s.vEst);
    const aumento = c.filtro + s.massa * v('perdaPorMg'); // % sobre o HEPA limpo
    const qMax = Escoamento.vazaoMaxima(c.bomba, aumento);
    const alvo = s.vEst * A * 60000;
    const parada = prot.desligado || c.amostrar === false;
    if (parada) s.cmd = s.q = s.eAnt = s.eAnt2 = 0;
    const qBomba = parada ? 0 : Controle.bomba(s, alvo, prot.reduzir ? qMax / 2 : qMax, c);
    const energia = Protecao.depois(s, c, prot.ventoinha, s.cmd);
    const qBocal = Math.max(0, qBomba - (c.vazamento ? v('vazamento') : 0));
    s.massa += Torre.concentracao(c.talco || 0, vMedia) * qBocal * v('dt') / 60; // mg
    const indice = vs > 0 ? qBocal / (vs * A * 60000) * 100 : 0;
    const perda = Escoamento.perdaFiltro(qBomba, aumento);
    return { ...energia, reduzir: prot.reduzir, desligado: prot.desligado, parada, qBocal, vEst: s.vEst, vMedia, canPassos, ponto: c.ponto, vs, dp, lido, qBomba, qMax, indice, can, aumento, perda, massa: s.massa, cmd: s.cmd,
      trocar: aumento >= v('trocaHepa'), saturada: alvo > qMax, abortado: s.abortado };
  }
};
