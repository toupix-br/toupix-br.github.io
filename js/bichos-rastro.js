/* 18/12 (pedido do quito): efeito especial dos bichos mágicos quando cavam.
   Unicórnio: solta um rastro de arco-íris por trás. Dragão: solta fogo pela boca e fumaça por trás.
   Chamado pelo desenho do bicho cavando (js/v10-competitivo.js, logo depois dos efeitos normais).
   As partículas vão pra mesma lista das outras (parts). Com "menos movimento", não aparece. Pra desligar: BICHOS_RASTRO = false. */
var BICHOS_RASTRO = true;
window.RASTRO_BICHO = (function () {
  const ARCO = ["#ff6b8b", "#ffb347", "#ffe066", "#7ee08a", "#6ec6ff", "#b38cff"];
  const CHAMA = ["#fffbe0", "#ffe066", "#ffc23d", "#ff9a3d", "#ff7a2a", "#ff5a1e", "#e83a1a"], FAISCA = ["#ffffff", "#fff3a0", "#ffd257", "#ff9a3d"], FUMA = ["#cfc6bf", "#b8aea6", "#a39890", "#8a807a"];
  let bafo = 0;
  let acc = 0;
  return function (C, d, dt) {
    if (!BICHOS_RASTRO || !window.V6) return;
    try { if (V6.calmo()) return; } catch (e) {}
    const b = V6.emUso("bicho"); if (b !== "unicornio" && b !== "dragao") return;
    const nx = -d[1], ny = d[0];                                                   // de lado (perpendicular à direção da cabeça)
    if (b === "unicornio") {
      acc += dt; if (acc < .03) return; acc = 0;                                   // uma "fatia" do arco-íris a cada 30 ms
      const tx = C.x - d[0] * SPX * 10, ty = C.y - d[1] * SPX * 10;                // atrás do bicho
      ARCO.forEach((col, i) => [0, 1].forEach(m => { const o = (i * 2 + m - 6) * PX;              // cada cor = faixa de 2 pixels, sem buraco entre elas
        parts.push({ x: tx + nx * o, y: ty + ny * o, vx: -d[0] * PX * 6, vy: -d[1] * PX * 6, g: 0, life: 1.1, col }); }));
      if (Math.random() < .35) parts.push({ x: tx + (Math.random() - .5) * SPX * 6, y: ty + (Math.random() - .5) * SPX * 6, vx: 0, vy: -PX * 10, g: 0, life: .5, col: "#ffffff" });   // brilhinho
    } else {
      // 20/12 (pedido do quito: "fogo mais expressivo"): labareda contínua que nasce branca e vai ficando amarela, laranja e vermelha,
      // a cada ~0,9 s um BAFO grande (mais largo e mais forte), faíscas voando e fumaça saindo das narinas e por trás.
      acc += dt; bafo -= dt; if (acc < .03) return; acc = 0;
      const hx = C.x + d[0] * SPX * 11, hy = C.y + d[1] * SPX * 11;                // boca
      const jato = (n, abre, v0, v1, sz0, sz1, vida) => { for (let i = 0; i < n; i++) { const a = (Math.random() - .5) * abre, v = PX * (v0 + Math.random() * (v1 - v0)), cx = d[0] * Math.cos(a) - d[1] * Math.sin(a), cy = d[0] * Math.sin(a) + d[1] * Math.cos(a), l0 = vida * (.7 + Math.random() * .6);
        parts.push({ x: hx + (Math.random() - .5) * PX * 2, y: hy + (Math.random() - .5) * PX * 2, vx: cx * v, vy: cy * v, g: 0, life: l0, l0, sz: sz0 + Math.random() * (sz1 - sz0), cols: CHAMA }); } };
      jato(6, .55, 70, 130, 2, 3.5, .5);                                          // labareda de sempre
      if (bafo <= 0) { bafo = .8 + Math.random() * .4; jato(28, 1.1, 100, 200, 3, 5, .6);   // BAFO
        for (let i = 0; i < 10; i++) { const a = Math.random() * Math.PI * 2, v = PX * (40 + Math.random() * 90);
          parts.push({ x: hx, y: hy, vx: Math.cos(a) * v + d[0] * PX * 60, vy: Math.sin(a) * v + d[1] * PX * 60, g: 0, life: .9, l0: .9, sz: 1, cols: FAISCA }); } }   // faíscas
      if (Math.random() < .25) { const a = (Math.random() - .5) * 2, v = PX * (70 + Math.random() * 60);
        parts.push({ x: hx, y: hy, vx: (d[0] * Math.cos(a) - d[1] * Math.sin(a)) * v, vy: (d[0] * Math.sin(a) + d[1] * Math.cos(a)) * v, g: 0, life: .7, l0: .7, sz: 1, cols: FAISCA }); }
      if (Math.random() < .5) [-1, 1].forEach(l => { const nx2 = C.x + d[0] * SPX * 8 + nx * l * SPX * 1.5, ny2 = C.y + d[1] * SPX * 8 + ny * l * SPX * 1.5;   // fumacinha das narinas
        parts.push({ x: nx2, y: ny2, vx: nx * l * PX * 14 - d[0] * PX * 6, vy: ny * l * PX * 14 - d[1] * PX * 6, g: 0, life: .6, l0: .6, sz: 1.5, enc: 0, cols: FUMA }); });
      if (Math.random() < .7) { const tx = C.x - d[0] * SPX * 9, ty = C.y - d[1] * SPX * 9;
        parts.push({ x: tx + nx * (Math.random() - .5) * SPX * 4, y: ty + ny * (Math.random() - .5) * SPX * 4, vx: -d[0] * PX * 12, vy: -d[1] * PX * 12 - PX * 8, g: 0, life: .8, l0: .8, sz: 2, cols: FUMA }); }
    }
  };
})();
