// Barramento de 12,2 V, disjuntor, temperatura e watchdog.
globalThis.Protecao = {
  antes(s, c) {
    s.travado = c.travou ? s.travado + v('dt') : 0;
    const desligado = s.disjuntor || s.travado > v('watchdog');
    const reduzir = s.temp >= v('tempReduz');
    return { desligado, reduzir, ventoinha: desligado ? 0 : Math.min(c.ventoinha, reduzir ? 50 : 100) };
  },
  depois(s, c, vent, cmd) {
    const corrente = s.disjuntor ? 0 : (v('wLogica') + v('wVent') * (vent / 100) ** 3 + v('wBomba') * cmd) / 12.2 + (c.sobrecarga || 0);
    if (corrente > v('disjuntor')) s.disjuntor = true; // trava até rearmar
    const alvo = 25 + corrente * v('kTermico') * (c.obstruido ? 2 : 1);
    s.temp += v('dt') / (v('tauTermico') + v('dt')) * (alvo - s.temp);
    return { corrente, temp: s.temp, alerta: s.temp >= v('tempAlerta'), disjuntor: s.disjuntor };
  }
};
