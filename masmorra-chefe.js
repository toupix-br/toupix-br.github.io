/* ================= CHEFÃO DA MASMORRA (23/12/2026, pedido do quito) =================
   O desenho dos chefões, em pixel, feito por código (nenhuma imagem pra baixar). A regra está no masmorra-juntos.js, a luta na tela
   está no masmorra-cena.js (chefe...) e o que a pessoa digita está no js/online-modos.js (masmLuta).
   Eles se revezam: andar 5 = Rei Toupeira, andar 10 = Morcegão, andar 15 = Rei Toupeira de novo...
   Chefão novo: faça uma função que desenha numa grade de 64 x 56 e ponha na lista LISTA. */
(function () {
  "use strict";
  const LG = 64, AG = 56;
  function tela(desenha) {
    const c = document.createElement("canvas"); c.width = LG + 2; c.height = AG + 2; const g = c.getContext("2d");
    const px = (x, y, w, h, cor) => { g.fillStyle = cor; g.fillRect(x + 1, y + 1, w, h); };
    const oval = (cx, cy, rx, ry, cor) => { for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) { const m = rx * Math.sqrt(Math.max(0, 1 - ((y - cy) / ry) ** 2)), x0 = Math.round(cx - m), x1 = Math.round(cx + m); if (x1 > x0) px(x0, y, x1 - x0, 1, cor); } };
    const par = f => { f(x => x, 1); f(x => LG - x, -1); };   // desenha os dois lados espelhados
    desenha({ px, oval, par, esp: (e, x, y, w, h, cor) => px(e(0) === 0 ? x : LG - x - w, y, w, h, cor) });
    // contorno escuro em volta de tudo
    const d = g.getImageData(0, 0, c.width, c.height), o = new Uint8ClampedArray(d.data), W = c.width, cheio = (x, y) => x >= 0 && y >= 0 && x < W && y < c.height && o[(y * W + x) * 4 + 3] > 0;
    for (let y = 0; y < c.height; y++) for (let x = 0; x < W; x++) if (!cheio(x, y) && (cheio(x - 1, y) || cheio(x + 1, y) || cheio(x, y - 1) || cheio(x, y + 1))) { const i = (y * W + x) * 4; d.data[i] = 16; d.data[i + 1] = 9; d.data[i + 2] = 16; d.data[i + 3] = 255; }
    g.putImageData(d, 0, 0); return c;
  }

  const rei = ({ px, oval, par, esp }) => {
    oval(32, 40, 27, 17, "#6d1420"); oval(32, 39, 26, 15, "#a32331");                                  // capa
    par(e => { for (let k = 0; k < 5; k++) esp(e, 8 + k * 2, 30 + k * 5, 1, 5, "#c93a45"); });
    oval(32, 41, 20, 15, "#2e2436"); oval(31, 39, 18, 13, "#43354e"); oval(32, 45, 12, 9, "#7d6780"); oval(32, 44, 10, 7, "#947c95");   // corpo e barriga
    px(14, 29, 36, 4, "#e9e0cf"); for (let x = 15; x < 50; x += 5) px(x, 30, 2, 2, "#2a2030");          // gola de pelo
    oval(32, 21, 16, 13, "#2e2436"); oval(31, 20, 14.5, 11.5, "#4a3b56"); oval(29, 16, 9, 5, "#5d4b6a");   // cabeça
    par(e => { esp(e, 19, 15, 9, 2, "#1a1220"); esp(e, 21, 17, 8, 2, "#1a1220"); esp(e, 21, 19, 6, 4, "#ff3b30"); esp(e, 23, 20, 2, 2, "#ffe27a"); });   // olhos bravos
    oval(32, 26, 7, 4.5, "#c9788a"); oval(32, 25, 5, 3, "#f2a5b0"); px(29, 25, 2, 2, "#5a2434"); px(34, 25, 2, 2, "#5a2434");
    px(25, 30, 14, 3, "#1a0d14"); [26, 29, 33, 36].forEach(x => px(x, 30, 2, 2, "#fff6e0"));           // dentes
    px(20, 6, 24, 4, "#c9941c"); px(20, 5, 24, 2, "#ffd257"); [[20, 0], [30, -1], [40, 0]].forEach(([x, y]) => { px(x, y + 1, 4, 5, "#ffd257"); px(x + 1, y, 2, 2, "#fff0b0"); });
    [[25, 3], [36, 3]].forEach(([x, y]) => px(x, y, 3, 3, "#e8b03a")); px(30, 6, 4, 3, "#ff4d6d"); px(23, 7, 2, 2, "#4c8dff"); px(39, 7, 2, 2, "#4c8dff");   // coroa
    par(e => { const c = e(9); oval(c, 43, 8, 7, "#c9788a"); oval(c, 42, 6.5, 5, "#f2a5b0"); [2, 6, 10, 14].forEach((x, i) => { esp(e, x, 47, 3, 6 + (i % 3 ? 2 : 0), "#e9e0cf"); esp(e, x, 47, 1, 5, "#ffffff"); }); });   // garras
  };
  const morcego = ({ px, oval, par, esp }) => {
    par(e => { for (let x = 0; x < 25; x++) { const topo = Math.round(8 + Math.abs(x - 9) * .8), baixo = Math.round(44 - ((x % 8) - 4) ** 2 * .7 - (x < 8 ? 8 - x : 0)); esp(e, x, topo, 1, baixo - topo, x % 8 === 0 ? "#6d3f94" : "#43235f"); esp(e, x, topo, 1, 2, "#8d5bb8"); }
      esp(e, 9, 4, 2, 6, "#fff0b0"); });                                                                // asas
    oval(32, 34, 13, 17, "#2b1838"); oval(31, 33, 11.5, 15, "#523069"); oval(32, 40, 7, 9, "#8d6a9c");   // corpo
    par(e => { for (let k = 0; k < 9; k++) esp(e, 20 + (k >> 1), 11 - k, 8 - (k >> 1) * 2 > 0 ? 8 - (k >> 1) * 2 : 1, 1, "#523069"); esp(e, 22, 6, 3, 6, "#c9788a"); });   // orelhas
    oval(32, 19, 14, 11, "#2b1838"); oval(31, 18, 12.5, 9.5, "#66407f");
    par(e => { oval(e(26), 18, 4, 4, "#1a0d22"); oval(e(26), 18, 3, 3, "#ffd257"); esp(e, 26, 17, 2, 3, "#1a0d22"); esp(e, 21, 13, 8, 2, "#1a0d22"); });
    px(30, 21, 4, 2, "#c9788a"); px(24, 24, 16, 4, "#1a0d14"); px(26, 24, 3, 6, "#fff6e0"); px(35, 24, 3, 6, "#fff6e0"); px(30, 24, 4, 2, "#fff6e0");
    par(e => { esp(e, 24, 50, 2, 5, "#e9e0cf"); esp(e, 27, 50, 2, 5, "#e9e0cf"); });
  };
  const LISTA = [{ id: "rei", nome: ["REI TOUPEIRA", "MOLE KING"], des: rei }, { id: "morcego", nome: ["MORCEGÃO", "BIG BAT"], des: morcego }];
  const doAndar = a => LISTA[(Math.max(1, Math.round(a / 5)) - 1) % LISTA.length];
  function pintado(c, cor) { const k = document.createElement("canvas"); k.width = c.width; k.height = c.height; const g = k.getContext("2d"); g.drawImage(c, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = cor; g.fillRect(0, 0, k.width, k.height); return k; }
  const imagens = a => { const b = doAndar(a); if (!b.img) { b.img = tela(b.des); b.branco = pintado(b.img, "rgba(255,255,255,.75)"); } return b; };
  window.MASM_CHEFE = { LISTA, doAndar, imagens };
})();
