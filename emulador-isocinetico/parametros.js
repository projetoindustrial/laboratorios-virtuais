// Fonte única dos parâmetros. Origem: projeto, decisão ou premissa.
globalThis.P = {
  vMax: [18.5, 'm/s', 'projeto', 'Velocidade máxima no duto'],
  vMin: [8, 'm/s', 'decisão', 'Velocidade mínima da faixa'],
  bocal: [6, 'mm', 'decisão', 'Diâmetro interno do bocal'],
  bomba: [40, 'L/min', 'projeto', 'Vazão livre da bomba'],
  rho: [1.17, 'kg/m³', 'premissa', 'Densidade do ar'],
  cp: [0.84, '', 'premissa', 'Coeficiente do Pitot'],
  erroBaixa: [1.25, 'Pa', 'premissa', 'Erro do transdutor de 0–500 Pa'],
  erroDpf: [75, 'Pa', 'projeto', 'Erro do sensor DPF'],
  erroMap: [1150, 'Pa', 'projeto', 'Erro do sensor MAP'],
  perdaHepa: [2, 'kPa', 'premissa', 'Perda do HEPA limpo a 30 L/min'],
  pressaoMax: [50, 'kPa', 'premissa', 'Pressão da bomba com vazão nula'],
  perdaPorMg: [1, '%/mg', 'premissa', 'Aumento da perda do HEPA por mg coletado'],
  trocaHepa: [20, '%', 'projeto', 'Aumento que pede a troca do HEPA'],
  kp: [0.4, '', 'premissa', 'Ganho proporcional'],
  ki: [1.5, '1/s', 'premissa', 'Ganho integral'],
  tauBomba: [0.6, 's', 'premissa', 'Constante de tempo da bomba'],
  vazamento: [6, 'L/min', 'premissa', 'Vazão do vazamento simulado'],
  abortoCan: [0.5, 's', 'projeto', 'Silêncio da ECU que aborta'],
  dutoDi: [94, 'mm', 'projeto', 'Diâmetro interno do duto'],
  talcoMax: [2, 'g/min', 'premissa', 'Alimentação de talco a 100%'],
  dt: [0.2, 's', 'projeto', 'Ciclo de controle']
};
globalThis.v = k => P[k][0];
