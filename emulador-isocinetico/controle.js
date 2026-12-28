globalThis.Controle = {
  // ECU → CAN → ESP32: mantém o último valor sem dados e aborta aos 500 ms
  comunicar(s, falha) {
    s.semDados = falha ? s.semDados + v('dt') : 0;
    if (s.semDados >= v('abortoCan')) s.abortado = true; // trava até rearmar
    return s.abortado ? 'abortado' : !falha ? 'ok' : 'sem dados';
  },
  // PI incremental no Zynq; a bomba responde com atraso de primeira ordem
  bomba(s, alvo, qMax, c) {
    if (s.abortado) return (s.cmd = s.q = 0);
    if (c.manual != null) s.cmd = c.manual / 100;
    else if (!c.falhaCan) {
      const e = (alvo - s.q) / qMax;
      s.cmd = Math.min(1, Math.max(0, s.cmd + v('kp') * (e - s.eAnt) + v('ki') * e * v('dt')));
      s.eAnt = e;
    }
    s.q += v('dt') / (v('tauBomba') + v('dt')) * (s.cmd * qMax - s.q);
    return s.q;
  }
};
