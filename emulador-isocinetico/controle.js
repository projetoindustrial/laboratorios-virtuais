globalThis.Controle = {
  comunicar(s, falha) {
    s.semDados = falha ? s.semDados + v('dt') : 0;
    if (s.semDados >= v('abortoCan')) s.abortado = true; // trava até rearmar
  },
  bomba(s, alvo, qMax) {
    s.cmd += 0.5 * (Math.min(1, alvo / qMax) - s.cmd);
    if (s.abortado) s.cmd = 0;
    return s.cmd * qMax;
  }
};
