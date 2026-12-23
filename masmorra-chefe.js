/* ================= CHEFÃO DA MASMORRA (23/12/2026, pedido do quito) =================
   O desenho dos chefões, em pixel, feito por código (nenhuma imagem pra baixar). A regra está no masmorra-juntos.js, a luta na tela
   está no masmorra-cena.js (chefe...) e o que a pessoa digita está no js/online-modos.js (masmLuta).
   Eles se revezam: andar 5 = Rei Toupeira, andar 10 = Morcegão, andar 15 = Rei Toupeira de novo...
   Mais assustadores (23/12, pedido dele): o Rei virou um esqueleto de toupeira com brasas nos olhos e o Morcegão tem quatro olhos e a boca cheia de presas.
   Chefão novo: faça uma função que desenha numa grade de LG x AG (boca = 0 fechada, 1 aberta) e ponha na LISTA; "olhos" = [x, y, raio] de cada luz. */
(function () {
  "use strict";
  const LG = 104, AG = 88, M = LG / 2;
  const sorte = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  function tela(desenha, boca) {
    const c = document.createElement("canvas"); c.width = LG + 2; c.height = AG + 2; const g = c.getContext("2d");
    const px = (x, y, w, h, cor) => { g.fillStyle = cor; g.fillRect(Math.round(x) + 1, Math.round(y) + 1, Math.round(w), Math.round(h)); };
    const oval = (cx, cy, rx, ry, cor) => { for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) { const m = rx * Math.sqrt(Math.max(0, 1 - ((y - cy) / ry) ** 2)), a = Math.round(cx - m), b = Math.round(cx + m); if (b > a) px(a, y, b - a, 1, cor); } };
    // polígono cheio, linha por linha (sem borda borrada)
    const poli = (pts, cor) => { const ys = pts.map(p => p[1]); for (let y = Math.floor(Math.min(...ys)); y < Math.max(...ys); y++) { const xs = []; pts.forEach(([x1, y1], i) => { const [x2, y2] = pts[(i + 1) % pts.length], yy = y + .5; if ((y1 <= yy) !== (y2 <= yy)) xs.push(x1 + (yy - y1) / (y2 - y1) * (x2 - x1)); }); xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) { const a = Math.round(xs[i]), b = Math.round(xs[i + 1]); if (b > a) px(a, y, b - a, 1, cor); } } };
    // os dois lados de uma vez: x conta a partir do meio
    const D = { px, oval, poli, px2: (x, y, w, h, cor) => { px(M + x, y, w, h, cor); px(M - x - w, y, w, h, cor); }, oval2: (x, y, rx, ry, cor) => { oval(M + x, y, rx, ry, cor); oval(M - x, y, rx, ry, cor); },
      poli2: (pts, cor) => { poli(pts.map(([x, y]) => [M + x, y]), cor); poli(pts.map(([x, y]) => [M - x, y]), cor); },
      fura2: pts => { g.globalCompositeOperation = "destination-out"; D.poli2(pts, "#000"); g.globalCompositeOperation = "source-over"; } };
    desenha(D, boca);
    // contorno escuro em volta de tudo
    const d = g.getImageData(0, 0, c.width, c.height), o = new Uint8ClampedArray(d.data), W = c.width, cheio = (x, y) => x >= 0 && y >= 0 && x < W && y < c.height && o[(y * W + x) * 4 + 3] > 0;
    for (let y = 0; y < c.height; y++) for (let x = 0; x < W; x++) if (!cheio(x, y) && (cheio(x - 1, y) || cheio(x + 1, y) || cheio(x, y - 1) || cheio(x, y + 1))) { const i = (y * W + x) * 4; d.data[i] = 8; d.data[i + 1] = 4; d.data[i + 2] = 8; d.data[i + 3] = 255; }
    g.putImageData(d, 0, 0); return c;
  }

  const rei = ({ px, oval, poli, px2, oval2, poli2 }, boca) => {
    const O = "#d8cba6", O2 = "#a8976f", O3 = "#6d5c45", K = "#0b0509";
    // manto rasgado e pelo espetado
    poli2([[0, 30], [24, 32], [40, 46], [46, 70], [44, 86], [39, 76], [34, 87], [28, 77], [22, 87], [15, 78], [8, 87], [0, 80]], "#3a0a14");
    poli2([[6, 34], [22, 34], [36, 47], [41, 66], [39, 76], [33, 64], [28, 76], [20, 60], [6, 70]], "#5c121f");
    for (let i = 0; i < 9; i++) { const x = 12 + i * 3.6, y = 33 + i * i * .28; poli2([[x - 3, y + 7], [x + 2 + i * .7, y - 7 - (i % 3) * 3], [x + 4, y + 8]], i % 2 ? "#1d1422" : "#2b1e33"); }
    // peito aberto: costelas com brasa dentro
    oval(M, 60, 19, 23, "#1a1120"); oval(M, 58, 12, 17, "#3d0d0c"); oval(M, 58, 7, 11, "#a32a12"); oval(M, 58, 3.5, 6, "#ff8a2b");
    for (let i = 0; i < 5; i++) { const y = 47 + i * 6, w = 14 - Math.abs(i - 1) * 1.6; poli2([[1, y], [w, y - 2], [w + 2, y + 2], [w - 1, y + 2], [1, y + 3]], O2); px2(2, y, w - 4, 1, O); }
    px(M - 1, 44, 3, 32, O3); for (let y = 45; y < 75; y += 4) px(M - 2, y, 5, 2, O);
    // braços de osso e garras compridas
    poli2([[24, 40], [32, 42], [42, 58], [39, 62], [30, 52], [23, 47]], O3); poli2([[25, 41], [31, 43], [40, 57], [38, 59], [29, 49]], O2);
    oval2(40, 61, 6, 5, O3); oval2(40, 60, 5, 4, O);
    [[33, 30, 82], [38, 36, 87], [43, 43, 86], [47, 50, 80]].forEach(([a, b, y]) => { poli2([[a - 2, 62], [a + 2, 62], [b + 1, y - 8], [b, y]], O3); poli2([[a - 1, 62], [a + 1, 62], [b, y - 7], [b, y - 2]], O); });
    // cabeça: caveira de toupeira
    oval(M, 25, 21, 15, O3); oval(M, 23, 20, 14, O2); oval(M - 2, 20, 16, 10, O);
    poli2([[0, 24], [16, 26], [13, 36], [7, 41], [0, 42]], O2); poli2([[0, 23], [6, 26], [6, 38], [0, 40]], O);
    poli2([[4, 21], [18, 16], [20, 23], [16, 29], [7, 29]], K); oval2(12, 24, 6, 5, "#3a0505");   // órbitas
    oval2(11.5, 24, 3, 2.6, "#ff2a12"); oval2(11, 24, 1.4, 1.4, "#ffe9a0");
    poli2([[2, 19], [20, 12], [21, 16], [4, 23]], O3); poli2([[2, 18], [20, 11], [20, 14], [4, 21]], O);   // testa franzida
    poli2([[0, 31], [4, 36], [1, 37], [0, 35]], K);                                                       // nariz
    [[M - 9, 9, 3, 7], [M - 7, 15, 4, 3], [M + 12, 13, 2, 6], [M + 10, 18, 3, 2]].forEach(([x, y, w, h]) => px(x, y, Math.min(w, 1.4), h, O3));   // rachaduras
    // boca
    const q = boca ? 11 : 2;
    poli2([[0, 40], [13, 36], [14, 38 + q], [8, 45 + q], [0, 47 + q]], K); if (boca) { oval(M, 47, 8, 5, "#4a0a0a"); oval(M, 49, 5, 3, "#c23a14"); }
    poli2([[0, 44 + q], [12, 39 + q], [15, 36 + q], [15, 42 + q], [9, 49 + q], [0, 51 + q]], O2); poli2([[0, 46 + q], [12, 41 + q], [12, 43 + q], [8, 47 + q], [0, 49 + q]], O);
    [[1, 6], [5, 9], [9, 6], [12, 5]].forEach(([x, h]) => poli2([[x - 1, 38], [x + 2, 38], [x + .5, 38 + h]], "#fff3d6"));
    [[3, 6], [7, 7], [11, 5]].forEach(([x, h]) => poli2([[x - 1, 46 + q], [x + 2, 45 + q], [x + .5, 45 + q - h]], "#efe0ba"));
    // coroa enferrujada, uma ponta quebrada
    poli([[M - 18, 15], [M - 20, 1], [M - 13, 8], [M - 9, -1], [M - 4, 7], [M, 0], [M + 4, 7], [M + 8, 4], [M + 11, 8], [M + 14, 7], [M + 18, 15]], "#7a4a16");
    poli([[M - 16, 11], [M - 18, 4], [M - 12, 10], [M - 8, 2], [M - 4, 9], [M, 2], [M + 4, 9], [M + 11, 10], [M + 16, 11]], "#c98a23"); px(M - 17, 11, 34, 3, "#a86c1c"); px(M - 17, 11, 34, 1, "#f0b840");
    oval(M, 10, 2.6, 3, "#5c0612"); oval(M, 9.5, 1.6, 2, "#ff2a3c"); px2(9, 11, 2, 2, "#3a0a14");
  };

  const morcego = ({ px, oval, poli, px2, oval2, poli2, fura2 }, boca) => {
    const P0 = "#0f0716", P1 = "#1f1030", P2 = "#38204f", P3 = "#5a3676", K = "#080309";
    // asas rasgadas
    poli2([[8, 38], [18, 20], [30, 6], [36, 0], [41, 10], [51, 24], [51, 60], [47, 50], [43, 72], [37, 56], [32, 80], [26, 60], [20, 78], [15, 60], [8, 66]], P2);
    poli2([[10, 40], [20, 24], [31, 11], [38, 16], [48, 30], [47, 44], [42, 60], [37, 48], [31, 68], [26, 52], [20, 66], [12, 54]], "#4a1430");
    [[36, 2, 50, 46], [35, 4, 42, 68], [34, 5, 31, 76], [32, 7, 19, 74]].forEach(([a, b, x, y]) => { poli2([[a - 1, b], [a + 2, b], [x + 1, y], [x, y]], P1); });   // ossos da asa
    poli2([[8, 36], [18, 18], [34, 0], [38, 2], [21, 21], [12, 40]], P3); poli2([[34, 4], [36, -1], [40, -1], [38, 6]], "#e9dcc0");
    [[[36, 30], [40, 26], [41, 36], [37, 38]], [[25, 34], [28, 30], [28, 44]], [[44, 38], [47, 40], [45, 47]], [[16, 48], [19, 45], [18, 56]]].forEach(fura2);
    // corpo peludo e pés
    oval(M, 58, 16, 24, P0); oval(M, 56, 14, 22, P1); for (let i = 0; i < 34; i++) { const x = (sorte(i, 1) - .5) * 24, y = 44 + sorte(i, 2) * 32; if ((x / 14) ** 2 + ((y - 56) / 22) ** 2 < .85) poli([[M + x - 1, y], [M + x + 2, y], [M + x, y + 5]], i % 3 ? P2 : P3); }
    [[5, 0], [9, 1], [13, 0]].forEach(([x, d]) => poli2([[x - 2, 76], [x + 1, 76], [x + 1, 82], [x - 1, 87 - d]], "#e9dcc0"));
    // orelhas e cabeça
    poli2([[6, 20], [12, -1], [18, 4], [21, 22]], P0); poli2([[9, 18], [13, 3], [17, 8], [18, 20]], "#6b1f3a"); poli2([[16, 4], [21, 6], [18, 11]], P0);
    oval(M, 29, 21, 17, P0); oval(M, 27, 20, 15, P2); oval(M - 2, 22, 15, 8, P3);
    for (let i = 0; i < 8; i++) poli2([[14 + i, 30 + i * 1.6], [24 - i * .4, 27 + i * 3], [13 + i * .4, 36 + i * 1.4]], i % 2 ? P1 : P2);
    // quatro olhos
    poli2([[3, 21], [17, 14], [18, 22], [12, 27], [5, 26]], K); oval2(10.5, 21.5, 5, 3.6, "#7a0a0a"); oval2(10.5, 21.5, 3.6, 2.8, "#ff3014"); px2(10, 19, 1, 6, K); px2(8, 20, 1, 1, "#fff0b0");
    oval2(6, 13, 3, 2.4, K); oval2(6, 13, 1.8, 1.5, "#ff3014");
    poli2([[0, 24], [3, 27], [5, 31], [2, 30], [0, 32]], "#8a3a52"); px2(1, 28, 2, 2, K);
    // boca enorme
    const q = boca ? 13 : 3;
    poli2([[0, 33], [15, 30], [18, 33], [16, 37 + q], [9, 42 + q], [0, 44 + q]], K); if (boca) { oval(M, 45, 11, 8, "#4d0816"); oval(M, 50, 7, 5, "#9c1c34"); oval(M, 51, 4, 3, "#d2485c"); }
    [[1, 5], [4.5, 6], [8, 13], [12, 7], [15, 5]].forEach(([x, h]) => poli2([[x - 1.6, 32], [x + 1.8, 32], [x, 32 + h]], "#fff6e0"));
    [[2.5, 6], [6, 7], [10, 6], [13.5, 5]].forEach(([x, h]) => poli2([[x - 1.6, 43 + q - x * .35], [x + 1.6, 42 + q - x * .35], [x, 43 + q - x * .35 - h]], "#e9dcc0"));
    if (boca) { px(M - 8, 45, 1, 9, "#c9e0b8"); px(M + 7, 45, 1, 5, "#c9e0b8"); px(M - 8, 55, 1, 2, "#c9e0b8"); }   // baba
  };
  // KRAMPUS (24/12, ideia do quito): o chefão do evento de Natal. Chifres, língua comprida, capuz vermelho rasgado, correntes e um saco com olhos dentro.
  const krampus = ({ px, oval, poli, px2, oval2, poli2 }, boca) => {
    const F0 = "#0d0a0c", F1 = "#1f181b", F2 = "#35292c", F3 = "#55413f", K = "#080305", C1 = "#6e4a2a", C2 = "#a67c48", C3 = "#dcb87c", V1 = "#4d0a12", V2 = "#8c1420", V3 = "#c22433", B = "#d9d2cb", B2 = "#a39a98";
    // saco nas costas, com coisa viva dentro
    poli([[M + 14, 40], [M + 22, 22], [M + 34, 16], [M + 46, 24], [M + 51, 44], [M + 48, 62], [M + 30, 66]], "#3b2818"); poli([[M + 20, 40], [M + 26, 25], [M + 35, 19], [M + 44, 27], [M + 47, 44], [M + 40, 58], [M + 28, 60]], "#5a3f25");
    for (let i = 0; i < 5; i++) px(M + 24 + i * 5, 22 + Math.abs(i - 2) * 3, 1, 26, "#46301b"); px(M + 25, 20, 19, 2, "#8a6a40");
    [[33, 33], [39, 33], [41, 45], [45, 45]].forEach(([x, y]) => { px(M + x - 1, y - 1, 4, 4, K); px(M + x, y, 2, 2, "#ffcf4a"); });
    // corpo peludo e manto vermelho com pelo branco sujo
    for (let i = 0; i < 12; i++) poli2([[8 + i * 2.6, 40 + i * 2.6], [15 + i * 2.7, 41 + i * 2.1 + (i % 2) * 5], [6 + i * 2.4, 54 + i * 2.4]], i % 2 ? F1 : F0);
    poli2([[0, 38], [20, 38], [31, 50], [33, 70], [28, 86], [23, 78], [17, 87], [11, 79], [5, 87], [0, 80]], F1);
    for (let i = 0; i < 80; i++) { const x = (sorte(i, 3) - .5) * 54, y = 46 + sorte(i, 4) * 32; poli([[M + x - 1.5, y], [M + x + 1.5, y], [M + x + .5, y + 6]], [F2, F0, F3, F2][i % 4]); }
    poli2([[9, 36], [23, 36], [36, 50], [39, 74], [33, 69], [31, 80], [25, 66], [19, 54]], V1); poli2([[12, 37], [22, 37], [33, 50], [36, 68], [30, 62], [26, 56]], V2); poli2([[17, 38], [22, 38], [30, 47], [28, 49]], V3);
    // correntes cruzadas
    for (let i = 0; i < 11; i++) { const x = -18 + i * 3.6, y = 50 + i * 2.2; px(M + x, y, 4, 3, "#2a2a30"); px(M + x + 1, y, 3, 1, i % 2 ? "#c9ced6" : "#7d838e"); px(M - x - 4, y + 1, 4, 3, "#2a2a30"); px(M - x - 3, y + 1, 3, 1, i % 2 ? "#7d838e" : "#c9ced6"); }
    // braços, garras e o feixe de varas
    [[-49, 40], [-46, 34], [-42, 38], [-38, 33], [-51, 47]].forEach(([x, y], i) => poli([[M - 40, 82], [M - 38, 82], [M + x + 2, y], [M + x, y - 1]], i % 2 ? C1 : "#8a6238")); px(M - 43, 62, 6, 3, V3);
    poli2([[27, 46], [34, 48], [43, 62], [39, 68], [30, 58]], F1); for (let i = 0; i < 6; i++) poli2([[30 + i * 1.8, 49 + i * 2.4], [35 + i * 1.6, 50 + i * 2.2], [31 + i * 2, 57 + i * 2.2]], i % 2 ? F3 : F2);
    oval2(40, 66, 5.5, 4.5, F2); [[36, 34, 80], [40, 39, 84], [44, 45, 81]].forEach(([a, b, y]) => { poli2([[a - 2, 66], [a + 2, 66], [b + 1, y - 5], [b, y]], C1); poli2([[a - 1, 67], [a + 1, 67], [b, y - 3]], C3); });
    // chifres: grandes, curvos, com anéis
    const ch = [[10, 17, 6], [15, 12, 5.8], [21, 9, 5.4], [27, 8, 5], [32, 5, 4.4], [34, 0, 3.6], [32, -4, 2.6], [29, -6, 1.6]];
    const tronco = f => { for (let i = 0; i < ch.length - 1; i++) { const [x1, y1, r1] = ch[i], [x2, y2, r2] = ch[i + 1]; for (let t = 0; t < 1; t += .2) f(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + 7, r1 + (r2 - r1) * t, i * 5 + Math.round(t * 5)); } };
    tronco((x, y, r) => oval2(x, y, r, r, C1)); tronco((x, y, r) => oval2(x - .4, y - r * .25, r * .6, r * .6, C2)); tronco((x, y, r) => oval2(x - .6, y - r * .5, r * .28, r * .28, C3));
    tronco((x, y, r, n) => { if (n % 4 === 2 && n < 30) oval2(x, y, Math.max(1, r * .3), r * .85, "#4a2f1a"); });   // anéis
    // orelhas e capuz com borda de pelo
    poli2([[15, 25], [32, 21], [27, 29], [15, 33]], F1); poli2([[17, 27], [28, 23], [24, 28], [17, 30]], "#6e3238");
    poli([[M - 19, 24], [M - 13, 11], [M - 2, 5], [M + 10, 8], [M + 18, 24]], V1); poli([[M - 16, 22], [M - 11, 12], [M - 2, 7], [M + 7, 10], [M + 12, 22]], V2); poli([[M - 11, 14], [M - 3, 8], [M + 2, 10], [M - 6, 15]], V3);
    // cara de bode
    poli2([[0, 17], [17, 20], [19, 28], [15, 38], [9, 45], [0, 47]], F1); poli2([[0, 19], [14, 21], [15, 29], [10, 38], [0, 41]], "#5b4340"); poli2([[0, 20], [6, 22], [6, 36], [0, 38]], "#7c5e57");
    for (let i = 0; i < 9; i++) { oval2(i * 2.3, 18 + i * .55 - (i % 2), 2.4, 2.8, B2); oval2(i * 2.3 - .4, 17.2 + i * .55 - (i % 2), 1.8, 1.8, B); }   // pelo branco do capuz
    poli2([[3, 26], [17, 20], [18, 27], [13, 31], [5, 31]], K); oval2(10.5, 27, 4, 2.6, "#7a2a00"); oval2(10.5, 27, 3, 2.1, "#ffb01e"); px2(9, 26, 4, 1, K); px2(8, 25, 1, 1, "#fff6c8");
    poli2([[2, 26], [17, 18.5], [18, 21.5], [3, 28.5]], F0); poli2([[1, 34], [4, 32], [5, 35], [2, 36]], K);
    // boca, presas e a língua
    const q = boca ? 9 : 1;
    poli2([[0, 38], [12, 35], [13, 39 + q], [7, 45 + q], [0, 46 + q]], K); if (boca) oval(M, 44, 8, 6, "#4d0712");
    [[M - 12, 57 + q], [M + 12, 57 + q]].forEach(([x, y], i) => poli([[x, 38 + q], [x + (i ? -5 : 5), 45 + q], [M + (i ? 3 : -3), y + 4], [M + (i ? 6 : -6), y - 3]], F2)); poli([[M - 6, 47 + q], [M + 6, 47 + q], [M + 2, 60 + q], [M - 1, 64 + q]], F3); poli([[M - 2, 48 + q], [M + 3, 48 + q], [M, 61 + q]], B2);   // barba
    const L = boca ? [[0, 42], [2, 49], [7, 56], [6, 64], [1, 70], [4, 76], [10, 78]] : [[0, 41], [1, 46], [4, 51], [3, 57], [0, 61]];
    for (let i = 0; i < L.length - 1; i++) for (let t = 0; t < 1; t += .12) { const x = L[i][0] + (L[i + 1][0] - L[i][0]) * t, y = L[i][1] + (L[i + 1][1] - L[i][1]) * t, r = 3.6 - (i + t) / L.length * 2.2; px(M + x - r, y, r * 2 + 1, 2, "#8c1024"); px(M + x - r + 1, y, Math.max(1, r), 2, "#e8435c"); }
    [[2.5, 4], [6, 5], [10, 10]].forEach(([x, h]) => poli2([[x - 1.6, 37], [x + 1.6, 36], [x, 37 + h]], "#fff3d6")); [[5, 5], [9, 6]].forEach(([x, h]) => poli2([[x - 1.4, 45 + q - x * .4], [x + 1.4, 44 + q - x * .4], [x, 45 + q - x * .4 - h]], "#e6d4ae"));
  };
  const LISTA = [{ id: "rei", des: rei, luz: "255,60,20", olhos: [[M - 11, 24, 10], [M + 11, 24, 10], [M, 58, 17]] },
    { id: "morcego", des: morcego, luz: "255,40,30", olhos: [[M - 10, 21, 10], [M + 10, 21, 10], [M - 6, 13, 5], [M + 6, 13, 5]] }];
  // só no evento de Natal: quem decide é o js/online-modos.js (masmSorteiaChefe), que grava o id em game.m.bx
  const ESPECIAIS = [{ id: "krampus", des: krampus, luz: "255,150,20", olhos: [[M - 10.5, 27, 10], [M + 10.5, 27, 10], [M + 37, 34, 7], [M + 44, 46, 6]] }];
  const doAndar = (a, id) => LISTA.concat(ESPECIAIS).find(x => x.id === id) || LISTA[(Math.max(1, Math.round(a / 5)) - 1) % LISTA.length];
  function pintado(c, cor) { const k = document.createElement("canvas"); k.width = c.width; k.height = c.height; const g = k.getContext("2d"); g.drawImage(c, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = cor; g.fillRect(0, 0, k.width, k.height); return k; }
  const imagens = (a, id) => { const b = doAndar(a, id); if (!b.img) { b.img = tela(b.des, 0); b.aberta = tela(b.des, 1); b.branco = pintado(b.aberta, "rgba(255,235,225,.7)"); b.sombra = pintado(b.img, "#050205"); } return b; };
  window.MASM_CHEFE = { LISTA, ESPECIAIS, doAndar, imagens, LG, AG };
})();
