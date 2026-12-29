globalThis.Controle = {
  // ECU → CAN → ESP32: mantém o último valor sem dados e aborta aos 500 ms
  comunicar(s, falha, dt = v('dt')) {
    s.semDados = falha ? s.semDados + dt : 0;
    if (s.semDados >= v('abortoCan') - 1e-9) s.abortado = true; // trava até rearmar
    return s.abortado ? 'abortado' : !falha ? 'ok' : s.semDados <= v('retencaoCan') + 1e-9 ? 'retido' : 'sem dados';
  },
  // PI incremental no Zynq; a bomba responde com atraso de primeira ordem
  bomba(s, alvo, qMax, c) {
    if (s.abortado) return (s.cmd = s.q = 0);
    if (c.manual != null) s.cmd = c.manual / 100;
    else if (!c.falhaCan) {
      const e = (alvo - s.q) / qMax;
      s.cmd = Math.min(1, Math.max(0, s.cmd + v('kp') * (e - s.eAnt) + v('ki') * e * v('dt') + (c.kd || 0) * (e - 2 * s.eAnt + (s.eAnt2 || 0)) / v('dt')));
      s.eAnt2 = s.eAnt; s.eAnt = e;
    }
    s.q += v('dt') / (v('tauBomba') + v('dt')) * (s.cmd * qMax - s.q);
    return s.q;
  }
};
