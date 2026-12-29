// Roteiros: uma ação por linha, "tempo_s controle valor".
globalThis.Cenarios = {
  controles: ['ventoinha', 'talco', 'filtro', 'vazamento', 'falhaCan', 'angulo', 'cpReal', 'desvioZero', 'sobrecarga', 'obstruido', 'travou'],
  lista: {
    'Vazamento oculto aos 20 s': '20 vazamento 1',
    'Filtro carregando': '10 filtro 500\n20 filtro 1200\n30 filtro 2000\n30 ventoinha 100',
    'Sonda desalinhada': '15 angulo 30',
    'ECU para de responder': '20 falhaCan 1',
    'Zero do transdutor desviado': '0 desvioZero 20',
    'Gabinete sem ventilação': '0 ventoinha 100\n5 obstruido 1'
  },
  ler(texto) {
    return texto.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
      const [t, id, valor, ...resto] = l.split(/\s+/);
      if (resto.length || !(Number(t) >= 0) || !this.controles.includes(id) || !Number.isFinite(Number(valor))) throw new Error('Linha inválida: ' + l);
      return { t: Number(t), id, valor: Number(valor) };
    }).sort((a, b) => a.t - b.t);
  }
};
