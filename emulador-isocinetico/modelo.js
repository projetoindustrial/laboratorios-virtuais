// Modelo didático simplificado, não validado experimentalmente.
(function (g) {
  const RHO = 1.17, CP = 0.84, DT = 0.2;
  const SENSORES = { map: 1150, dpf: 75, baixa: 1.25 }; // erro em Pa
  const novo = () => ({ t: 0, cmd: 0, vEst: 0, semDados: 0, abortado: false });
  function passo(s, c) {
    s.t += DT;
    const A = Math.PI * (c.bocal / 2000) ** 2;
    const vs = c.ventoinha / 100 * 18.5;
    const dp = 0.5 * RHO * (vs / CP) ** 2;
    const lido = Math.max(0, dp + SENSORES[c.sensor] * 0.5 * Math.sin(s.t * 0.7));
    s.semDados = c.falhaCan ? s.semDados + DT : 0;
    if (!c.falhaCan) s.vEst += 0.5 * (CP * Math.sqrt(2 * lido / RHO) - s.vEst);
    if (s.semDados >= 0.5) s.abortado = true; // trava até rearmar
    const qMax = c.bomba * (1 - 0.6 * c.filtro / 100);
    const alvo = s.vEst * A * 60000;
    s.cmd += 0.5 * (Math.min(1, alvo / qMax) - s.cmd);
    if (s.abortado) s.cmd = 0;
    const qBomba = s.cmd * qMax;
    const qBocal = Math.max(0, qBomba - (c.vazamento ? 6 : 0));
    const indice = vs > 0 ? qBocal / (vs * A * 60000) * 100 : 0;
    return { vs, dp, lido, qBomba, qMax, indice, saturada: alvo > qMax, abortado: s.abortado };
  }
  g.Modelo = { novo, passo, SENSORES };
})(globalThis);
