/* ================= CHEFÃO DA MASMORRA (23/12/2026, pedido do quito) =================
   O desenho dos chefões, em pixel, feito por código (nenhuma imagem pra baixar). A regra está no masmorra-juntos.js, a luta na tela
   está no masmorra-cena.js (chefe...) e o que a pessoa digita está no js/online-modos.js (masmLuta).
   Monstros de lenda, imponentes mas sem clima de demônio (24/12, pedido dele). O chefão é sorteado no masmSorteiaChefe, sem repetir na partida.
   Chefão novo: faça uma função que desenha numa grade de lg x ag e ponha na LISTA. boca = 0 fechada, 1 aberta; fase = 0 ou 1 (as duas poses de quando ele está parado);
   "olhos" = [x, y, raio] de cada brilho. bola() e tubo() já fazem a luz e a sombra: você só dá a lista de cores, da mais escura pra mais clara. */
(function () {
  "use strict";
  let M = 64;   // o meio da grade do chefão que está sendo desenhado
  const sorte = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const TRAMA = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function tela(b, boca, fase) {
    const LG = b.lg, AG = b.ag, DY = 1 + (b.dy || 0); M = LG / 2;   // dy = folga em cima
    const c = document.createElement("canvas"); c.width = LG + 2; c.height = AG + 2; const g = c.getContext("2d");
    const px = (x, y, w, h, cor) => { g.fillStyle = cor; g.fillRect(Math.round(x) + 1, Math.round(y) + DY, Math.round(w), Math.round(h)); };
    const oval = (cx, cy, rx, ry, cor) => { for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) { const m = rx * Math.sqrt(Math.max(0, 1 - ((y - cy) / ry) ** 2)), a = Math.round(cx - m), z = Math.round(cx + m); if (z > a) px(a, y, z - a, 1, cor); } };
    // polígono cheio, linha por linha (sem borda borrada)
    const poli = (pts, cor) => { const ys = pts.map(p => p[1]); for (let y = Math.floor(Math.min(...ys)); y < Math.max(...ys); y++) { const xs = []; pts.forEach(([x1, y1], i) => { const [x2, y2] = pts[(i + 1) % pts.length], yy = y + .5; if ((y1 <= yy) !== (y2 <= yy)) xs.push(x1 + (yy - y1) / (y2 - y1) * (x2 - x1)); }); xs.sort((p, q) => p - q); for (let i = 0; i + 1 < xs.length; i += 2) { const a = Math.round(xs[i]), z = Math.round(xs[i + 1]); if (z > a) px(a, y, z - a, 1, cor); } } };
    // cor da lista pela luz (0 a 1), com a trama de pontinhos entre um tom e outro
    const tom = (R, l, x, y) => { const v = Math.max(0, Math.min(.999, l)) * R.length - .5 + (TRAMA[(y & 3) * 4 + (x & 3)] / 16 - .47) * .55; return R[Math.max(0, Math.min(R.length - 1, Math.round(v)))]; };
    const luz = (nx, ny) => .5 + .5 * (-.48 * nx - .62 * ny + .5 * Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)));
    const bola = (cx, cy, rx, ry, R) => { for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) for (let x = Math.ceil(cx - rx); x <= cx + rx; x++) { const nx = (x - cx) / rx, ny = (y - cy) / ry; if (nx * nx + ny * ny < 1) px(x, y, 1, 1, tom(R, luz(nx, ny), x, y)); } };
    // tubo que passa pelos pontos [x, y, raio]; marca(t, lado, l, x, y) pode devolver outra lista de cores (barriga, listra)
    const tubo = (pts, R, marca) => {
      const S = [], n = pts.length, at = i => pts[Math.max(0, Math.min(n - 1, i))];
      for (let i = 0; i < n - 1; i++) for (let k = 0; k < 14; k++) { const t = k / 14, [a, z, e, f] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; S.push([0, 1, 2].map(j => .5 * (2 * z[j] + (e[j] - a[j]) * t + (2 * a[j] - 5 * z[j] + 4 * e[j] - f[j]) * t * t + (3 * z[j] - a[j] - 3 * e[j] + f[j]) * t * t * t))); } S.push(pts[n - 1]);
      const x0 = Math.floor(Math.min(...S.map(p => p[0] - p[2]))), x1 = Math.ceil(Math.max(...S.map(p => p[0] + p[2]))), y0 = Math.floor(Math.min(...S.map(p => p[1] - p[2]))), y1 = Math.ceil(Math.max(...S.map(p => p[1] + p[2])));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { let m = 1, mi = -1; for (let i = 0; i < S.length; i++) { const d = ((x - S[i][0]) ** 2 + (y - S[i][1]) ** 2) / (S[i][2] ** 2); if (d < m) { m = d; mi = i; } } if (mi < 0) continue;
        const s = S[mi], p = S[Math.max(0, mi - 1)], q = S[Math.min(S.length - 1, mi + 1)], tx = q[0] - p[0], ty = q[1] - p[1], tl = Math.hypot(tx, ty) || 1, nx = (x - s[0]) / s[2], ny = (y - s[1]) / s[2], lado = (nx * -ty + ny * tx) / tl, l = luz(nx, ny);
        px(x, y, 1, 1, tom((marca && marca(mi / (S.length - 1), lado, l, x, y)) || R, l, x, y)); } };
    // os dois lados de uma vez: x conta a partir do meio
    const D = { px, oval, poli, bola, tubo, boca, fase, px2: (x, y, w, h, cor) => { px(M + x, y, w, h, cor); px(M - x - w, y, w, h, cor); }, oval2: (x, y, rx, ry, cor) => { oval(M + x, y, rx, ry, cor); oval(M - x, y, rx, ry, cor); }, bola2: (x, y, rx, ry, R) => { bola(M + x, y, rx, ry, R); bola(M - x, y, rx, ry, R); },
      poli2: (pts, cor) => { poli(pts.map(([x, y]) => [M + x, y]), cor); poli(pts.map(([x, y]) => [M - x, y]), cor); }, tubo2: (pts, R, f) => { tubo(pts.map(([x, y, r]) => [M + x, y, r]), R, f); tubo(pts.map(([x, y, r]) => [M - x, y, r]), R, f); } };
    b.des(D, boca);
    // contorno escuro em volta de tudo
    const d = g.getImageData(0, 0, c.width, c.height), o = new Uint8ClampedArray(d.data), W = c.width, cheio = (x, y) => x >= 0 && y >= 0 && x < W && y < c.height && o[(y * W + x) * 4 + 3] > 0;
    for (let y = 0; y < c.height; y++) for (let x = 0; x < W; x++) if (!cheio(x, y) && (cheio(x - 1, y) || cheio(x + 1, y) || cheio(x, y - 1) || cheio(x, y + 1))) { const i = (y * W + x) * 4; d.data[i] = 14; d.data[i + 1] = 12; d.data[i + 2] = 18; d.data[i + 3] = 255; }
    g.putImageData(d, 0, 0); return c;
  }

  const OURO = ["#6b4310", "#a8701c", "#dba032", "#ffd257", "#fff0a8"], MARFIM = ["#7a6a55", "#a8967a", "#d2c3a2", "#efe4c8", "#fffaea"];

  const medusa = ({ px, oval, poli, bola, tubo, px2, oval2, bola2, poli2, tubo2, fase }, boca) => {
    const COBRA = ["#12362c", "#1d5a3c", "#2f8349", "#58ad55", "#9ed66a"], BARR = ["#6d6a34", "#a39a4a", "#cfc56c", "#ece59a"], PELE = ["#4d7a63", "#6fa17c", "#98c49a", "#bfe0b4", "#def2cd"], PANO = ["#6f6a86", "#a29dba", "#cdc9dc", "#ebe8f2", "#ffffff"], MANTO = ["#0f3a4d", "#17607a", "#2489a3", "#4db9c9"], K = "#10201c";
    const escama = (t, lado, l, x, y) => Math.abs(lado) > .9 ? ["#0c241d", "#143a2b"] : lado > .5 ? BARR : ((x + (y >> 1) * 3) % 6 === 0 && y % 2 ? ["#0d2a22", "#174a32", "#266e3f", "#478f4a"] : null);
    // cobras do cabelo, de trás pra frente
    const cobra = (x1, y1, x2, y2, x3, y3, r, frente) => { const f = fase ? 1 : -1, w = f * 2.2; tubo([frente ? [M + x1 * 1.05, 18 + (y1 - 18) * .55, r + .4] : [M + x1 * .35, 30 + y1 * .1, r + .8], [M + x1, y1, r + .4], [M + x2 + w, y2 - w * .4, r], [M + x3 - w, y3, r - .3]], COBRA, (t, lado, l, x, y) => Math.floor(t * 13) % 3 === 0 ? ["#0f2d25", "#19492f", "#2a6b3d", "#3f8a46"] : null);
      const hx = M + x3 - w, hy = y3, s = x3 < 0 ? -1 : 1; bola(hx + s, hy, r + 1.8, r + .8, COBRA); px(hx + s * 2 - 1, hy - 1, 2, 2, "#ffd257"); px(hx + s * 2, hy - 1, 1, 2, K); if (fase === (Math.abs(x3) & 1)) { px(hx + s * (r + 2), hy + 1, s > 0 ? 4 : 1, 1, "#ff5a6e"); if (s < 0) px(hx - r - 6, hy + 1, 4, 1, "#ff5a6e"); } };
    [[-14, 18, -24, 10, -36, 14, 3], [14, 18, 24, 10, 36, 14, 3], [-8, 12, -14, 3, -24, 4, 3], [8, 12, 14, 3, 24, 4, 3], [-3, 10, -5, 2, -11, 5, 2.8], [4, 10, 3, 1, 9, 4, 2.8]].forEach(a => cobra(...a));
    // cauda enrolada
    tubo([[M + 14, 84, 11], [M + 40, 90, 10], [M + 54, 80, 7], [M + 55, 66, 4.5], [M + 47, 60, 3], [M + 44, 65, 1.6]], COBRA, escama);
    tubo([[M - 48, 95, 6], [M - 24, 87, 9], [M, 85, 10], [M + 28, 88, 9], [M + 46, 94, 7]], COBRA, escama); tubo([[M - 52, 97, 6], [M - 32, 100, 7.5], [M, 101, 7.5], [M + 36, 99, 7], [M + 52, 95, 5]], COBRA, escama);
    // corpo: túnica grega
    poli([[M - 13, 50], [M + 13, 50], [M + 15, 66], [M + 11, 74], [M + 21, 95], [M + 6, 100], [M - 8, 98], [M - 21, 95], [M - 11, 74], [M - 15, 66]], PANO[2]);
    for (let i = 0; i < 9; i++) { const x = -10 + i * 2.5; poli([[M + x, 76], [M + x + 1.3, 76], [M + x * 1.9 + 2, 97], [M + x * 1.9, 97]], PANO[i % 2 ? 1 : 4]); poli([[M + x, 53], [M + x + 1.1, 53], [M + x * .8 + 1, 71], [M + x * .8, 71]], PANO[i % 2 ? 1 : 3]); }
    poli([[M - 14, 50], [M - 6, 49], [M + 14, 68], [M + 12, 74]], MANTO[1]); poli([[M - 12, 50], [M - 7, 50], [M + 13, 69], [M + 12, 72]], MANTO[2]); poli([[M + 9, 72], [M + 15, 70], [M + 25, 92], [M + 17, 97]], MANTO[1]); poli([[M + 11, 73], [M + 14, 72], [M + 21, 92], [M + 18, 94]], MANTO[3]);
    px(M - 11, 72, 22, 4, OURO[1]); px(M - 11, 72, 22, 1, OURO[4]); for (let i = 0; i < 7; i++) px(M - 10 + i * 3, 74, 2, 1, OURO[3]); bola(M, 74, 3, 3, ["#7a1430", "#c22450", "#ff6a8a"]);
    // braços com braceletes
    tubo2([[13, 53, 5], [24, 60, 4.2], [30, 70, 3.6], [40, 62, 3], [44, 52, 2.8]], PELE); poli2([[33, 65], [38, 60], [41, 64], [36, 69]], OURO[2]); poli2([[34, 64], [38, 60], [39, 61], [35, 66]], OURO[4]); poli2([[18, 53], [22, 62], [25, 61], [21, 52]], OURO[2]); px2(20, 55, 1, 4, OURO[4]);
    [[41, 50, 38, 42], [44, 49, 43, 39], [47, 50, 49, 41], [48, 53, 53, 47]].forEach(([a, y, z, w]) => { tubo2([[a, y, 1.5], [(a + z) / 2, (y + w) / 2, 1.3], [z, w, 1]], PELE); px2(z - .5, w - 2, 1, 2, "#c2a13a"); });
    // pescoço, colar e ombros
    bola2(13, 53, 6, 5, PELE); tubo([[M, 38, 5], [M, 50, 6]], PELE); px(M - 5, 42, 10, 2, PELE[0]);
    for (let i = -5; i <= 5; i++) { const y = 52 - Math.abs(i) * .7; oval(M + i * 2.2, y + 1, 1.5, 2, OURO[i % 2 ? 2 : 3]); } bola(M, 55, 2.2, 2.6, ["#0f5f6d", "#23a7b5", "#a7f0ee"]);
    // rosto
    bola(M, 29, 12, 14.5, PELE); poli([[M - 9, 36], [M + 9, 36], [M + 3, 44], [M - 3, 44]], PELE[2]); poli([[M - 6, 37], [M + 3, 37], [M, 43], [M - 2, 43]], PELE[3]);
    poli2([[2, 26], [10, 23], [11, 27], [7, 30], [3, 29]], "#2c5748"); poli2([[2.6, 27], [9.5, 24.5], [9, 28], [6, 29.4]], "#fff6cf"); oval2(6, 27, 2, 2.2, "#e8a51e"); px2(5.4, 25, 1, 4, K); px2(4, 25.5, 1, 1, "#ffffff");
    poli2([[1.5, 24.5], [10, 19.5], [12, 21], [3, 26]], K); px2(10, 23, 3, 1, K); for (let i = 0; i < 5; i++) px2(8 + (i % 3), 31 + i, 1, 1, PELE[1]);   // sobrancelha, cílio e escamas no rosto
    px(M - 1, 27, 1, 6, PELE[4]); px(M + 1, 28, 1, 5, PELE[1]); px(M - 2, 33, 4, 1, PELE[0]);
    if (boca) { oval(M, 38.5, 5, 4, "#3a0d1c"); oval(M, 40.5, 3, 1.6, "#d2485c"); px(M - 5, 35, 10, 1, "#a13350"); px2(2, 36, 1, 3, "#fffaea"); px(M - 3, 42, 6, 1, "#a13350"); } else { poli([[M - 5, 37], [M - 1, 36], [M + 1, 36], [M + 5, 37], [M + 2, 40], [M - 2, 40]], "#a13350"); px(M - 5, 37.5, 10, 1, "#571528"); px(M - 2, 39, 3, 1, "#e07a8e"); px2(3, 38, 1, 2, "#fffaea"); }
    // cobras da frente e tiara
    [[-12, 24, -22, 24, -31, 30, 2.8], [12, 24, 22, 24, 31, 30, 2.8], [-11, 30, -19, 36, -27, 44, 2.6], [11, 30, 19, 36, 27, 44, 2.6], [-10, 32, -14, 42, -19, 52, 2.3], [10, 32, 14, 42, 19, 52, 2.3]].forEach(([a, ...r]) => cobra(a * 1.16, ...r, true));
    for (let i = -11; i <= 11; i++) { const y = 18.5 - (1 - (i / 12) ** 2) * 3.5; px(M + i, y - 2, 1, 5, COBRA[Math.abs(i) % 3 + 1]); px(M + i, y, 1, 3, OURO[i < -4 ? 4 : i < 4 ? 3 : 2]); px(M + i, y + 2, 1, 1, OURO[1]); } poli([[M - 4, 16], [M, 8], [M + 4, 16]], OURO[3]); px(M - 1, 10, 1, 5, OURO[4]); bola(M, 15, 2, 2.4, ["#7a1430", "#c22450", "#ff9ab0"]);
  };

  const minotauro = ({ px, oval, poli, bola, tubo, px2, oval2, bola2, poli2, tubo2, fase }, boca) => {
    const PELO = ["#2e1a12", "#4d2e1d", "#75482c", "#9c683f", "#c18d5b"], CRINA = ["#1c100c", "#33201a", "#523426", "#6f4a35"], COURO = ["#3a1f12", "#63371d", "#8d5429", "#b9773c"], ACO = ["#3c4654", "#66748a", "#98a7ba", "#cbd7e2", "#ffffff"], PANO = ["#5a1420", "#8d2130", "#bd3542", "#e2605f"], K = "#150c0a", r = fase ? .8 : 0;
    // machado de duas lâminas, na mão direita dele
    const ax = M - 47; px(ax - 2, 14, 5, 92, COURO[0]); px(ax - 1, 14, 3, 92, COURO[2]); px(ax - 1, 14, 1, 92, COURO[3]); for (let y = 44; y < 100; y += 7) { px(ax - 2, y, 5, 2, OURO[2]); px(ax - 2, y, 5, 1, OURO[4]); }
    [-1, 1].forEach(s => { poli([[ax + s * 2, 18], [ax + s * 9, 13], [ax + s * 15, 6], [ax + s * 18, 22], [ax + s * 15, 40], [ax + s * 9, 32], [ax + s * 2, 28]], ACO[1]); poli([[ax + s * 3, 20], [ax + s * 9, 16], [ax + s * 13, 12], [ax + s * 14.5, 22], [ax + s * 13, 34], [ax + s * 9, 29], [ax + s * 3, 26]], ACO[s < 0 ? 3 : 2]); poli([[ax + s * 15, 6], [ax + s * 18, 22], [ax + s * 15, 40], [ax + s * 15.8, 22]], ACO[4]); for (let i = 0; i < 4; i++) px(ax + s * 7 - 1, 19 + i * 2.4, 2, 1, ACO[0]); oval(ax + s * 10, 23, 1.6, 2.6, OURO[2]); });
    px(ax - 3, 17, 7, 13, OURO[1]); px(ax - 2, 18, 5, 11, OURO[3]); bola(ax + .5, 23, 2, 2.4, ["#0f5f6d", "#23a7b5", "#a7f0ee"]); poli([[ax - 2, 14], [ax + .5, 5], [ax + 3, 14]], ACO[3]);
    // pernas e saiote
    tubo2([[13, 84, 11], [18, 96, 9], [17, 107, 8]], PELO);
    poli([[M - 22, 78], [M + 22, 78], [M + 26, 98], [M - 26, 98]], PANO[1]); for (let i = -5; i <= 5; i++) { poli([[M + i * 4 - 1.6, 80], [M + i * 4 + 1.6, 80], [M + i * 4.8 + 1.6, 97 + (i & 1) * 2], [M + i * 4.8 - 1.8, 97 + (i & 1) * 2]], PANO[i & 1 ? 1 : 2]); px(M + i * 4.4 - 1.5, 82, 1, 14, PANO[3]); px(M + i * 4.8 - 2, 95 + (i & 1) * 2, 4, 2, OURO[2]); }
    // tronco
    bola(M, 66, 25, 22, PELO); bola2(20, 50, 15, 13, PELO); bola2(9.5, 57 - r, 12, 9.5, PELO); px(M - .5, 50, 1, 30, PELO[0]);
    [[70], [76]].forEach(([y]) => bola2(5.5, y, 5.5, 3.6, PELO)); poli2([[1, 65], [19, 61], [20, 62.5], [2, 67]], PELO[0]);
    for (let i = 0; i < 46; i++) { const x = (sorte(i, 11) - .5) * 24, y = 48 + sorte(i, 12) * 17 - Math.abs(x) * .3; px(M + x, y, 1, 2 + (i & 1), CRINA[i % 3]); }   // pelo do peito
    // correias de couro e medalhão
    for (let i = 0; i < 40; i++) { const t = i / 39, x = 22 - t * 40, y = 42 + t * 36; px(M + x, y, 5, 3, COURO[1]); px(M + x, y, 5, 1, COURO[3]); if (i % 6 === 3) px(M + x + 2, y + 1, 1, 1, OURO[4]); }
    bola(M + 2, 61, 5, 5, OURO); oval(M + 2, 61, 3, 3, OURO[1]); poli([[M - .5, 59], [M + 4.5, 59], [M + 2, 64]], OURO[4]);
    px(M - 23, 78, 46, 6, COURO[0]); px(M - 23, 78, 46, 4, COURO[2]); px(M - 23, 78, 46, 1, COURO[3]); for (let i = -5; i <= 5; i++) if (i) px(M + i * 4 - 1, 79.5, 2, 2, OURO[3]); bola(M, 81, 6, 5, OURO); oval2(2.4, 80, 1, 1.4, K); px(M - 2, 83, 4, 1, K);
    // braços: o da esquerda da tela segura o machado, o outro fecha o punho
    tubo([[M - 29, 50, 11], [M - 40, 62, 8.5], [M - 44, 72, 7]], PELO); tubo([[M + 29, 50, 11], [M + 42, 62, 8.8], [M + 40, 78, 7.6]], PELO);
    [[M - 44, 68], [M + 41, 71]].forEach(([x, y]) => { px(x - 8, y - 5, 16, 11, COURO[0]); px(x - 7, y - 4, 14, 9, COURO[2]); px(x - 7, y - 4, 5, 9, COURO[3]); px(x - 8, y - 5, 16, 2, OURO[2]); px(x - 8, y + 5, 16, 2, OURO[2]); px(x - 8, y - 5, 16, 1, OURO[4]); [-4, 0, 4].forEach(k => px(x + k - 1, y, 2, 2, ACO[4])); });
    bola(M - 46, 80, 8, 6.5, PELO); for (let i = 0; i < 4; i++) bola(M - 51 + i * 3.6, 82, 2.2, 4, PELO); bola(M + 41, 85, 8.5, 7.5, PELO); for (let i = 0; i < 4; i++) bola(M + 35.5 + i * 3.8, 88, 2.4, 4, PELO);
    bola2(27, 43, 10, 8, PELO); poli2([[18, 37], [35, 36], [39, 45], [30, 48], [20, 44]], COURO[1]); poli2([[19, 37], [34, 37], [36, 41], [21, 41]], COURO[3]); [[24, 39], [30, 39], [27, 44], [34, 43]].forEach(([x, y]) => { oval2(x, y, 1.8, 1.8, ACO[1]); px2(x - 1, y - 1, 1, 1, ACO[4]); });   // ombreiras
    // crina e chifres
    for (let i = 0; i < 26; i++) { const a = Math.PI * (1.02 + i / 25 * .96), x = Math.cos(a) * 17, y = 28 + Math.sin(a) * 15; poli([[M + x * .6 - 3, y + 7], [M + x * .6 + 3, y + 7], [M + x * 1.22 + (i & 1 ? 2 : -1), y - 5]], CRINA[i % 4]); } poli2([[10, 28], [20, 30], [24, 48], [17, 44], [14, 52], [8, 42]], CRINA[1]); poli2([[12, 30], [17, 32], [20, 44], [14, 40]], CRINA[2]);
    tubo2([[12, 17, 5.5], [23, 17, 5.2], [33, 11, 4], [35, 1, 2.2], [31, -4, .9]], MARFIM, t => t < .16 ? OURO : Math.floor(t * 26) % 5 === 0 && t < .62 ? ["#5d5040", "#8a7a60", "#b8a887", "#d8cbab"] : t > .82 ? ["#3a322b", "#5b5046", "#85786a"] : null);
    tubo2([[14, 24, 3], [22, 26, 4], [30, 30, 1.2]], PELO); poli2([[17, 25], [23, 26], [27, 29], [20, 28]], "#c98a7a");
    // cabeça de touro
    bola(M, 25, 15, 14, PELO); tubo([[M, 24, 10], [M, 34, 9.5], [M, 41, 10]], PELO); for (let i = 0; i < 9; i++) poli([[M - 8 + i * 2, 12], [M - 5 + i * 2, 12], [M - 8 + i * 2.1, 21 + (i % 3) * 2]], CRINA[i % 4]);   // franja
    poli([[M - 2.4, 21], [M + 2.4, 21], [M + 3, 32], [M - 3, 32]], PELO[4]);
    poli2([[4, 24], [13, 20.5], [13.5, 26], [9, 29], [5, 28]], K); oval2(8.8, 25.6, 3, 2.4, "#fff3d6"); oval2(8.2, 25.8, 1.7, 2, "#c25a1c"); px2(7.6, 25, 1, 2, K); px2(7, 24.4, 1, 1, "#ffffff"); poli2([[3, 23.5], [14, 17.5], [15, 20.5], [4, 26]], CRINA[0]);
    const q = boca ? 5 : 0; if (boca) { oval(M, 47, 8, 6, "#3a0d12"); oval(M, 50, 5, 2.6, "#c9566a"); for (let i = -2; i <= 2; i++) px(M + i * 3 - 1, 45, 2, 2, MARFIM[4]); }
    bola(M, 48 + q, 7, 3.4, ["#6b4038", "#8f5a4c", "#b97f6b"]); if (boca) for (let i = -1; i <= 1; i++) px(M + i * 3 - 1, 45 + q, 2, 2, MARFIM[3]);
    bola(M, 40, 11.5, 6.6, ["#6b4038", "#95604f", "#bd8670", "#dcae96"]); oval2(5.4, 39, 2.5, 2, K); px2(4, 37, 3, 1, "#e9c4ae"); if (!boca) px(M - 6, 45.5, 12, 1, K);
    for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; bola(M + Math.cos(a) * 4.6, 42 + Math.sin(a) * 6, 1.5, 1.5, OURO); }   // argola
    if (fase) [[14, 40], [18, 38], [21, 41], [17, 43]].forEach(([x, y], i) => oval2(x, y, 2.4 - i * .3, 1.8, i % 2 ? "#cfd8de" : "#eef3f5"));   // bufada
  };

  const ness = ({ px, oval, poli, bola, tubo, px2, oval2, fase }, boca) => {
    const PELE = ["#0f3440", "#17525c", "#23787a", "#3da394", "#7dd0ae"], BARR = ["#7d8a5a", "#aeb878", "#d8dca0", "#f3f2cb"], NAD = ["#1a3d5c", "#2a6288", "#4590b0", "#7cc3cf"], AGUA = ["#0e2c4a", "#174a6e", "#256d92", "#4a9db8", "#a5dce4"], K = "#0a1a20", s = fase ? 1.6 : -1.6;
    const pinta = (t, lado, l, x, y) => { const m = sorte(Math.floor(x / 5), Math.floor(y / 5)); return m > .8 && l > .3 ? ["#0c2a35", "#134650", "#1c6668", "#2f8a80"] : (x * 3 + y * 5) % 17 === 0 ? ["#17525c", "#23787a", "#3da394", "#7dd0ae", "#b5ead0"] : null; };
    // rabo e corcovas atrás
    tubo([[M + 34, 100, 8], [M + 47, 84, 6], [M + 53, 70, 4], [M + 49 - s, 60, 2.4]], PELE, pinta); poli([[M + 50 - s, 63], [M + 60 - s, 50], [M + 51 - s, 54], [M + 42 - s, 47], [M + 46 - s, 62]], NAD[1]); poli([[M + 50 - s, 61], [M + 57 - s, 53], [M + 51 - s, 56]], NAD[3]);
    [[M - 42, 98, 17, 17], [M + 25, 94, 19, 21]].forEach(([x, y, rx, ry]) => { for (let i = -3; i <= 3; i++) poli([[x + i * 4 - 3, y - ry * Math.sqrt(1 - (i / 4.6) ** 2) + 3], [x + i * 4 + 1, y - ry * Math.sqrt(1 - (i / 4.6) ** 2) - 6], [x + i * 4 + 4, y - ry * Math.sqrt(1 - (i / 4.6) ** 2) + 3]], NAD[i & 1 ? 1 : 2]); bola(x, y, rx, ry, PELE); for (let i = 0; i < 7; i++) oval(x - rx * .6 + sorte(i, x) * rx * 1.2, y - ry * .65 + sorte(i, 5) * ry * .7, 2.2, 1.5, i % 2 ? PELE[1] : PELE[4]); });
    // peito e pescoço em S
    const pesc = [[M - 8, 104, 20], [M - 10, 86, 17], [M - 2, 70, 12.5], [M + 9, 55, 10], [M + 10 + s * .5, 40, 8.6], [M + 2 + s, 28, 8]];
    for (let i = 3; i < 9; i++) { const t = i / 8, X = [30, 30, 27, 27, 28, 28, 27, 24, 17][i], Y = 92 - i * 8.6; poli([[M + X - 13 + (i < 2 ? -4 : 0), Y - 4], [M + X + 2 - t * 2, Y - 8], [M + X - 12 + (i < 2 ? -4 : 0), Y + 5]], NAD[i & 1 ? 1 : 2]); px(M + X - 9, Y - 4, 7, 1, NAD[3]); }   // crista
    tubo(pesc, PELE, (t, lado, l, x, y) => lado < -.35 ? (Math.floor(t * 46) % 3 === 0 ? ["#5d6a44", "#87925a", "#b0b878"] : BARR) : pinta(t, lado, l, x, y));
    // nadadeiras
    poli([[M - 24, 82], [M - 40, 78], [M - 57, 88], [M - 52, 92], [M - 58, 97], [M - 44, 97], [M - 26, 96]], NAD[0]); poli([[M - 24, 84], [M - 40, 80], [M - 54, 88], [M - 44, 92], [M - 26, 93]], NAD[2]); [[-52, 88], [-50, 93], [-42, 95]].forEach(([x, y]) => { for (let i = 0; i < 12; i++) px(M - 26 + (x + 26) * i / 11, 87 + (y - 87) * i / 11, 2, 1, NAD[3]); });
    // algas penduradas
    [[-2, 66, 17], [6, 57, 13], [-15, 82, 14], [14, 44, 10]].forEach(([x, y, h], k) => { for (let i = 0; i < h; i++) px(M + x + Math.sin(i * .55 + k + fase) * 1.4, y + i, 2, 1, i % 3 ? "#3f8f3a" : "#7cc04f"); });
    // cabeça
    const hx = M - 4 + s, hy = 23, q = boca ? 8 : 1.5;
    poli([[hx + 9, hy - 7], [hx + 24, hy - 17], [hx + 20, hy - 8], [hx + 27, hy - 4], [hx + 19, hy], [hx + 22, hy + 7], [hx + 10, hy + 6]], NAD[1]); poli([[hx + 10, hy - 5], [hx + 21, hy - 13], [hx + 17, hy - 6], [hx + 23, hy - 3], [hx + 11, hy + 2]], NAD[3]);   // orelha-nadadeira
    tubo([[hx + 5, hy + 5, 6], [hx - 8, hy + 7 + q, 4.6], [hx - 21, hy + 7 + q, 3.6]], PELE, (t, lado, l) => l < .42 ? BARR : null); if (boca) { poli([[hx - 24, hy + 4], [hx + 3, hy + 3], [hx + 2, hy + 9], [hx - 23, hy + 13]], "#4d1426"); poli([[hx - 19, hy + 11], [hx - 4, hy + 6], [hx, hy + 9], [hx - 6, hy + 12]], "#e0708a"); for (let i = 0; i < 5; i++) poli([[hx - 24 + i * 4.4, hy + 13 - i * .6], [hx - 21 + i * 4.4, hy + 13 - i * .6], [hx - 22.5 + i * 4.4, hy + 9.5 - i * .6]], "#fffaea"); }
    tubo([[hx + 5, hy, 10], [hx - 6, hy, 8.5], [hx - 18, hy + 1, 6.4], [hx - 23, hy + 1.5, 5]], PELE, pinta); for (let i = 0; i < 6; i++) poli([[hx - 26 + i * 4.4, hy + 5.5], [hx - 23 + i * 4.4, hy + 5.5], [hx - 24.5 + i * 4.4, hy + 9.5]], "#fffaea"); if (!boca) for (let i = 0; i < 26; i++) px(hx - 26 + i, hy + 6 - Math.max(0, i - 20) * .5, 1, 1, K);
    [[4, -9], [0, -10]].forEach(([x, y], i) => { tubo([[hx + x + 3, hy + y + 3, 2.4], [hx + x + 5, hy + y - 3, 1.8], [hx + x + 8, hy + y - 7, .9]], MARFIM); });   // chifrinhos
    oval(hx - 24, hy - 1, 1.6, 1.2, K); px(hx - 25, hy - 3, 3, 1, PELE[4]); oval(hx - 4, hy - 3.5, 5, 4.6, PELE[0]); oval(hx - 4.4, hy - 3.4, 4, 3.8, "#ffe07a"); oval(hx - 4.8, hy - 3.2, 2.7, 3, "#e59a24"); px(hx - 6, hy - 6, 2, 5, K); px(hx - 7, hy - 6, 1, 2, "#ffffff"); poli([[hx - 10, hy - 7], [hx + 2, hy - 10], [hx + 3, hy - 7], [hx - 9, hy - 4.6]], PELE[1]);
    // água do lago, com espuma
    for (let x = 1; x < 127; x++) { const y = 95 + Math.sin(x * .16 + fase * 2) * 1.8 + Math.sin(x * .07) * 1.6; for (let k = Math.round(y); k < 109; k++) { const v = (k - y) / 13; px(x, k, 1, 1, v < .1 ? AGUA[4] : AGUA[Math.max(0, 3 - Math.floor(v * 4 + (TRAMA[(k & 3) * 4 + (x & 3)] / 16) * .8))]); } }
    for (let i = 0; i < 15; i++) { const x = 4 + sorte(i, 21) * 116 + fase * 2, y = 98 + sorte(i, 22) * 8; px(x, y, 5 + sorte(i, 23) * 6, 1, AGUA[i % 3 ? 3 : 4]); } [[M - 30, 95], [M + 14, 95], [M - 58, 96], [M + 44, 95]].forEach(([x, y], i) => { oval(x, y, 5, 2, "#e8fbfb"); oval(x + 4, y - 1.5, 2.4, 1.6, "#ffffff"); px(x - 3 + fase * 2, y - 6 - i, 1, 2, AGUA[4]); });
  };

  // KRAMPUS (24/12, ideia do quito): o chefão do evento de Natal. Meio bode, de capuz vermelho, cinto de guizos e um saco de presentes. (24/12b, pedido dele: menos diabólico.)
  const krampus = ({ px, oval, poli, px2, oval2, poli2 }, boca) => {
    const F0 = "#2a1a14", F1 = "#3f2a20", F2 = "#5f4231", F3 = "#86624a", K = "#080305", C1 = "#6e4a2a", C2 = "#a67c48", C3 = "#dcb87c", V1 = "#4d0a12", V2 = "#8c1420", V3 = "#c22433", B = "#d9d2cb", B2 = "#a39a98";
    // saco de presentes nas costas
    poli([[M + 14, 40], [M + 22, 22], [M + 34, 16], [M + 46, 24], [M + 51, 44], [M + 48, 62], [M + 30, 66]], "#3b2818"); poli([[M + 20, 40], [M + 26, 25], [M + 35, 19], [M + 44, 27], [M + 47, 44], [M + 40, 58], [M + 28, 60]], "#5a3f25");
    for (let i = 0; i < 5; i++) px(M + 24 + i * 5, 22 + Math.abs(i - 2) * 3, 1, 26, "#46301b"); px(M + 25, 20, 19, 2, "#8a6a40");
    [[24, 12, 9, 11, "#2f8f4e", "#ffd257"], [33, 7, 10, 13, "#c22433", "#fff3d6"], [42, 14, 8, 10, "#3f6fd0", "#ffd257"]].forEach(([x, y, w, h, c, f]) => { px(M + x, y, w, h, c); px(M + x, y, w, 1, "#ffffff55"); px(M + x + (w >> 1) - 1, y, 2, h, f); px(M + x, y + (h >> 1) - 1, w, 2, f); px(M + x + (w >> 1) - 3, y - 2, 2, 2, f); px(M + x + (w >> 1) + 1, y - 2, 2, 2, f); });
    poli([[M + 20, 24], [M + 34, 19], [M + 50, 26], [M + 49, 34], [M + 22, 32]], "#6e4d2e"); px(M + 22, 26, 27, 2, "#a8804e");
    // corpo peludo e manto vermelho com pelo branco sujo
    for (let i = 0; i < 12; i++) poli2([[8 + i * 2.6, 40 + i * 2.6], [15 + i * 2.7, 41 + i * 2.1 + (i % 2) * 5], [6 + i * 2.4, 54 + i * 2.4]], i % 2 ? F1 : F0);
    poli2([[0, 38], [20, 38], [31, 50], [33, 70], [28, 86], [23, 78], [17, 87], [11, 79], [5, 87], [0, 80]], F1);
    for (let i = 0; i < 80; i++) { const x = (sorte(i, 3) - .5) * 54, y = 46 + sorte(i, 4) * 32; poli([[M + x - 1.5, y], [M + x + 1.5, y], [M + x + .5, y + 6]], [F2, F0, F3, F2][i % 4]); }
    poli2([[9, 36], [23, 36], [36, 50], [39, 74], [33, 69], [31, 80], [25, 66], [19, 54]], V1); poli2([[12, 37], [22, 37], [33, 50], [36, 68], [30, 62], [26, 56]], V2); poli2([[17, 38], [22, 38], [30, 47], [28, 49]], V3);
    // cinto de guizos
    for (let i = 0; i < 9; i++) { const x = -26 + i * 6.2, y = 62 + Math.sin(i / 8 * Math.PI) * 5; px(M + x - 2, y - 2, 7, 2, "#5c2a18"); oval(M + x + 1, y + 2, 2.8, 2.8, "#8a5a14"); oval(M + x + .6, y + 1.6, 2.1, 2.1, "#ffd257"); px(M + x, y + 3, 3, 1, "#5a3a10"); }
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
    poli2([[4, 25], [16, 22], [16, 28], [12, 31], [6, 30]], "#33221c"); oval2(10.5, 26.5, 4, 3, "#fff3d6"); oval2(10, 27, 2, 2.2, "#b06a1e"); px2(9, 26, 2, 2, K); px2(8, 25, 1, 1, "#ffffff");
    poli2([[3, 24], [16, 20.5], [17, 23], [4, 26.5]], F0); poli2([[1, 34], [4, 32], [5, 35], [2, 36]], K);
    // boca, presas e a língua
    const q = boca ? 9 : 1;
    poli2([[0, 38], [12, 35], [13, 39 + q], [7, 45 + q], [0, 46 + q]], K); if (boca) oval(M, 44, 8, 6, "#4d0712");
    [[M - 12, 57 + q], [M + 12, 57 + q]].forEach(([x, y], i) => poli([[x, 38 + q], [x + (i ? -5 : 5), 45 + q], [M + (i ? 3 : -3), y + 4], [M + (i ? 6 : -6), y - 3]], F2)); poli([[M - 6, 47 + q], [M + 6, 47 + q], [M + 2, 60 + q], [M - 1, 64 + q]], F3); poli([[M - 2, 48 + q], [M + 3, 48 + q], [M, 61 + q]], B2);   // barba
    const L = boca ? [[0, 42], [1, 47], [4, 53], [4, 58]] : [[0, 40], [1, 42]];
    for (let i = 0; i < L.length - 1; i++) for (let t = 0; t < 1; t += .12) { const x = L[i][0] + (L[i + 1][0] - L[i][0]) * t, y = L[i][1] + (L[i + 1][1] - L[i][1]) * t, r = 3.6 - (i + t) / L.length * 2.2; px(M + x - r, y, r * 2 + 1, 2, "#8c1024"); px(M + x - r + 1, y, Math.max(1, r), 2, "#e8435c"); }
    [[10, 6]].forEach(([x, h]) => poli2([[x - 1.6, 37], [x + 1.6, 36], [x, 37 + h]], "#fff3d6")); [[7, 4]].forEach(([x, h]) => poli2([[x - 1.4, 45 + q - x * .4], [x + 1.4, 44 + q - x * .4], [x, 45 + q - x * .4 - h]], "#e6d4ae"));
  };
  const LISTA = [{ id: "medusa", lg: 128, ag: 114, dy: 6, des: medusa, luz: "255,214,90", olhos: [[58, 33, 6], [70, 33, 6]] }, { id: "minotauro", lg: 128, ag: 114, dy: 6, des: minotauro, luz: "255,170,80", olhos: [[55, 32, 5], [73, 32, 5]] },
    { id: "ness", lg: 128, ag: 114, dy: 6, des: ness, luz: "150,255,230", olhos: [[55, 26, 6]] }];
  // só no evento de Natal: quem decide é o js/online-modos.js (masmSorteiaChefe), que grava o id em game.m.bx
  const ESPECIAIS = [{ id: "krampus", lg: 104, ag: 88, des: krampus, luz: "255,200,110", olhos: [[42, 27, 6], [62, 27, 6]] }];
  const doAndar = (a, id) => LISTA.concat(ESPECIAIS).find(x => x.id === id) || LISTA[(Math.max(1, Math.round(a / 5)) - 1) % LISTA.length];
  function pintado(c, cor) { const k = document.createElement("canvas"); k.width = c.width; k.height = c.height; const g = k.getContext("2d"); g.drawImage(c, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = cor; g.fillRect(0, 0, k.width, k.height); return k; }
  const imagens = (a, id) => { const b = doAndar(a, id); if (!b.img) { b.img = tela(b, 0, 0); b.img2 = tela(b, 0, 1); b.aberta = tela(b, 1, 0); b.branco = pintado(b.aberta, "rgba(255,250,235,.65)"); b.sombra = pintado(b.img, "#0a0c14"); } return b; };
  window.MASM_CHEFE = { LISTA, ESPECIAIS, doAndar, imagens };
})();
