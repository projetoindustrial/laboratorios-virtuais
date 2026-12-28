// Estanqueidade (15 inHg por 60 s) e liberação da amostragem. Quedas em inHg.
globalThis.Procedimento = {
  queda: vazamento => vazamento ? v('quedaVazando') : v('quedaNormal'),
  aprovado: (queda, criterio) => queda <= criterio,
  podeIniciar: (itens, ensaioOk) => itens.every(Boolean) && ensaioOk === true
};
