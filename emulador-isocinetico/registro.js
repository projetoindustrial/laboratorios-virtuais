// Campanha de amostragem: acumula, calcula e exporta. Tudo é simulado.
(function (g) {
  const br = (x, d = 2) => Number(x).toFixed(d).replace('.', ',');
  const novo = () => ({ tempo: 0, medido: 0, ideal: 0, bocal: 0, idealReal: 0, massa: 0, anterior: null, abortou: false, pontos: {}, serie: [], eventos: [] });
  function acumular(g, r, bocal) {
    g.abortou = g.abortou || r.abortado || r.disjuntor || r.desligado;
    const massaNova = g.anterior === null ? 0 : r.massa - g.anterior;
    g.anterior = r.massa;
    if (r.parada || r.abortado) return;
    const dt = v('dt'), k = Escoamento.areaBocal(bocal) * 60000 * dt / 60; // L por (m/s) no passo
    g.tempo += dt; g.massa += massaNova;
    g.medido += r.qBomba * dt / 60; g.ideal += r.vEst * k;
    g.bocal += r.qBocal * dt / 60; g.idealReal += r.vs * k;
    if (r.ponto != null) {
      const p = (g.pontos[r.ponto] ||= { medido: 0, ideal: 0 });
      p.medido += r.qBomba * dt / 60; p.ideal += r.vEst * k;
    }
    if (g.serie.length < 3000) g.serie.push([g.tempo, r.vs, r.lido, r.qBomba, r.indice, r.temp, r.corrente]);
  }
  const evento = (g, texto) => { if (g.eventos.at(-1)?.texto !== texto) g.eventos.push({ t: g.tempo, texto }); };
  function resultado(g, tempC, kPa, estanque) {
    const normal = g.medido * (kPa / 101.325) * (298.15 / (tempC + 273.15)); // L a 25 °C e 101,325 kPa
    const indice = g.ideal > 0 ? g.medido / g.ideal * 100 : 0;
    const motivos = [], visitados = Object.keys(g.pontos).length;
    if (visitados && visitados < 8) motivos.push('varredura incompleta');
    if (g.tempo < v('duracaoMin') - 0.01) motivos.push('duração abaixo do mínimo');
    if (indice < 90 || indice > 110) motivos.push('índice fora de 90 a 110%');
    if (g.abortou) motivos.push('houve aborto ou desligamento');
    if (estanque === false) motivos.push('estanqueidade reprovada');
    if (estanque === null) motivos.push('estanqueidade não ensaiada');
    return { pontos: Object.entries(g.pontos).map(([i, p]) => ({ i: +i, indice: p.ideal > 0 ? p.medido / p.ideal * 100 : 0 })), tempo: g.tempo, medido: g.medido, normal, indice, massa: g.massa,
      conc: normal > 0 ? g.massa / normal : 0, // mg/L = g/m³
      indiceReal: g.idealReal > 0 ? g.bocal / g.idealReal * 100 : 0, motivos, valida: !motivos.length };
  }
  const csv = g => ['# SIMULADO - sem valor para laudo', 't_s;vel_m_s;dP_Pa;vazao_L_min;indice_pct;temp_C;corrente_A', ...g.serie.map(l => l.map(x => br(x)).join(';'))].join('\n');
  const relatorio = (g, res) => ['RELATÓRIO DE AMOSTRAGEM - SIMULADO (sem valor para laudo)', '',
    `Duração: ${br(res.tempo, 1)} s`, `Volume medido: ${br(res.medido)} L`, `Volume a 25 °C e 101,325 kPa: ${br(res.normal)} L`,
    `Massa coletada: ${br(res.massa, 3)} mg`, `Concentração: ${br(res.conc, 3)} g/m³`,
    `Índice isocinético (instrumentos): ${br(res.indice, 1)}%`,
    `Amostra: ${res.valida ? 'válida' : 'inválida (' + res.motivos.join('; ') + ')'}`, '',
    ...(res.u ? [`Incerteza expandida do índice (k = 2): ±${br(res.u.expandida, 1)}%`, ...res.u.itens.map(([f, x]) => `  ${f}: u = ${br(x)}%`), ''] : []),
    ...(res.pontos.length ? ['Varredura (didática: duto de 94 mm, abaixo do mínimo do EPA Method 1A):', ...res.pontos.map(p => `  ${Varredura.pontos()[p.i].nome} a ${br(Varredura.pontos()[p.i].mm, 1)} mm: ${br(p.indice, 1)}%`), ''] : []),
    ...(res.uVolume ? [`Sensores: ${br(res.tempLida, 1)} °C e ${br(res.presLida, 1)} kPa`, `Incerteza expandida do volume normalizado (k = 2): ±${br(res.uVolume, 1)}%`, ''] : []),
    'Só o emulador conhece este valor:', `Índice isocinético verdadeiro no bocal: ${br(res.indiceReal, 1)}%`, '',
    'Eventos:', ...g.eventos.map(e => `${br(e.t, 1)} s  ${e.texto}`)].join('\n');
  g.Registro = { novo, acumular, evento, resultado, csv, relatorio };
})(globalThis);
