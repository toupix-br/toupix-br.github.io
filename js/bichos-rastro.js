/* 18/12 (pedido do quito): efeito especial dos bichos mágicos quando cavam.
   Unicórnio: solta um rastro de arco-íris por trás. Dragão: solta fogo pela boca e fumaça por trás.
   Chamado pelo desenho do bicho cavando (js/v10-competitivo.js, logo depois dos efeitos normais).
   As partículas vão pra mesma lista das outras (parts). Com "menos movimento", não aparece. Pra desligar: BICHOS_RASTRO = false. */
var BICHOS_RASTRO = true;
window.RASTRO_BICHO = (function () {
  const ARCO = ["#ff6b8b", "#ffb347", "#ffe066", "#7ee08a", "#6ec6ff", "#b38cff"];
  const FOGO = ["#fff3c4", "#ffd257", "#ff9a3d", "#ff5a2a"], FUMA = ["#a39890", "#b8aea6", "#cfc6bf"];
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
      acc += dt; if (acc < .04) return; acc = 0;
      const hx = C.x + d[0] * SPX * 11, hy = C.y + d[1] * SPX * 11;                // boca
      for (let i = 0; i < 7; i++) { const a = (Math.random() - .5) * .8, v = PX * (50 + Math.random() * 60), cx = d[0] * Math.cos(a) - d[1] * Math.sin(a), cy = d[0] * Math.sin(a) + d[1] * Math.cos(a), col = FOGO[Math.random() * FOGO.length | 0];
        for (let q = 0; q < 4; q++) parts.push({ x: hx + (q & 1) * PX, y: hy + (q >> 1) * PX, vx: cx * v, vy: cy * v, g: 0, life: .3 + Math.random() * .25, col }); }   // cada chama = bloquinho 2x2
      if (Math.random() < .8) { const tx = C.x - d[0] * SPX * 9, ty = C.y - d[1] * SPX * 9;
        parts.push({ x: tx + nx * (Math.random() - .5) * SPX * 4, y: ty + ny * (Math.random() - .5) * SPX * 4, vx: -d[0] * PX * 12, vy: -d[1] * PX * 12 - PX * 8, g: 0, life: .7, col: FUMA[Math.random() * 3 | 0] }); }
    }
  };
})();
