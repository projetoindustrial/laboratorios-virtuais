// Vista da torre (PMMA 100 × 1200 mm), escoamento ascendente e talco.
globalThis.Torre = {
  concentracao: (pwm, vel) => vel > 0 ? v('talcoMax') * pwm / 100 / (vel * Math.PI * (v('dutoDi') / 2000) ** 2 * 60) : 0, // g/m³
  criar(cv) {
    const x = cv.getContext('2d'), parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const y = mm => 380 - mm * 0.3;
    let pts = [];
    return (vel, pwm, ang) => {
      const cor = getComputedStyle(document.body).color;
      x.clearRect(0, 0, 300, 400); x.strokeStyle = x.fillStyle = cor; x.lineWidth = 2;
      x.strokeRect(100, y(1200), 80, 360);
      for (let i = 104; i < 176; i += 8) x.strokeRect(i, y(260), 8, 15); // colmeia
      x.font = '12px system-ui';
      [['P1 injeção', 100], ['P2 amostragem', 800], ['P3 exaustão', 1150]].forEach(([t, mm]) => { x.fillRect(92, y(mm) - 2, 8, 4); x.fillText(t, 2, y(mm) - 6); });
      x.save(); x.translate(140, y(800)); x.rotate(ang * Math.PI / 180); // sonda contra o fluxo
      x.beginPath(); x.moveTo(-40, 25); x.lineTo(0, 25); x.lineTo(0, 0); x.stroke(); x.restore();
      x.fillText('Pitot S + bocal', 186, y(800) + 30); x.fillText('Colmeia', 186, y(245));
      if (!parado) {
        for (let k = 0; k < pwm / 10; k++) pts.push([104 + Math.random() * 72, y(100) - Math.random() * vel * 1.5]);
        pts = pts.filter(p => (p[1] -= vel * 1.5) > y(1200));
        pts.forEach(p => x.fillRect(p[0], p[1], 3, 3));
      }
    };
  }
};
