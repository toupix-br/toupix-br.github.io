/* ================= CHEFÃO DA MASMORRA (23/12/2026, pedido do quito) =================
   O desenho dos chefões, em pixel, feito por código (nenhuma imagem pra baixar). A regra está no masmorra-juntos.js, a luta na tela
   está no masmorra-cena.js (chefe...) e o que a pessoa digita está no js/online-modos.js (masmLuta).
   Monstros de lenda, imponentes mas sem clima de demônio (24/12, pedido dele). O chefão é sorteado no masmSorteiaChefe, sem repetir na partida.
   Chefão novo: faça uma função que desenha numa grade de lg x ag e ponha na LISTA. boca = 0 fechada, 1 aberta; fase = 0 ou 1 (as duas poses de quando ele está parado);
   "olhos" = [x, y, raio] de cada brilho. bola() e tubo() já fazem a luz e a sombra: você só dá a lista de cores, da mais escura pra mais clara. */
(function () {
  "use strict";
  let M = 64, E = 1;   // o meio da grade do chefão que está sendo desenhado
  const sorte = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const TRAMA = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function tela(b, boca, fase) {
    const LG = b.lg, AG = b.ag, DY = 1 + (b.dy || 0); E = b.esc || 1; M = LG / 2 / E;   // dy = folga em cima; esc = quantos pixels vale cada passo do desenho (mais = traço mais fino)
    const c = document.createElement("canvas"); c.width = LG + 2; c.height = AG + 2; const g = c.getContext("2d");
    const cru = (x, y, w, h, cor) => { g.fillStyle = cor; g.fillRect(x + 1, y + DY, w, h); };
    const px = (x, y, w, h, cor) => { const a = Math.round(x * E), b = Math.round(y * E); cru(a, b, Math.max(1, Math.round((x + w) * E) - a), Math.max(1, Math.round((y + h) * E) - b), cor); };
    const oval = (cx, cy, rx, ry, cor) => { cx *= E; cy *= E; rx *= E; ry *= E; for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) { const m = rx * Math.sqrt(Math.max(0, 1 - ((y - cy) / ry) ** 2)), a = Math.round(cx - m), z = Math.round(cx + m); if (z > a) cru(a, y, z - a, 1, cor); } };
    // polígono cheio, linha por linha (sem borda borrada)
    const poli = (pts, cor) => { pts = pts.map(([x, y]) => [x * E, y * E]); const ys = pts.map(p => p[1]); for (let y = Math.floor(Math.min(...ys)); y < Math.max(...ys); y++) { const xs = []; pts.forEach(([x1, y1], i) => { const [x2, y2] = pts[(i + 1) % pts.length], yy = y + .5; if ((y1 <= yy) !== (y2 <= yy)) xs.push(x1 + (yy - y1) / (y2 - y1) * (x2 - x1)); }); xs.sort((p, q) => p - q); for (let i = 0; i + 1 < xs.length; i += 2) { const a = Math.round(xs[i]), z = Math.round(xs[i + 1]); if (z > a) cru(a, y, z - a, 1, cor); } } };
    // cor da lista pela luz (0 a 1), com a trama de pontinhos entre um tom e outro
    const tom = (R, l, x, y) => { const v = Math.max(0, Math.min(.999, l)) * R.length - .5 + (TRAMA[(y & 3) * 4 + (x & 3)] / 16 - .47) * .55; return R[Math.max(0, Math.min(R.length - 1, Math.round(v)))]; };
    const luz = (nx, ny) => .5 + .5 * (-.48 * nx - .62 * ny + .5 * Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)));
    const bola = (cx, cy, rx, ry, R, marca) => { cx *= E; cy *= E; rx *= E; ry *= E; for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) for (let x = Math.ceil(cx - rx); x <= cx + rx; x++) { const nx = (x - cx) / rx, ny = (y - cy) / ry; if (nx * nx + ny * ny < 1) { const l = luz(nx, ny); cru(x, y, 1, 1, tom((marca && marca(0, 0, l, x, y)) || R, l, x, y)); } } };
    // tubo que passa pelos pontos [x, y, raio]; marca(t, lado, l, x, y) pode devolver outra lista de cores (barriga, listra)
    const tubo = (pts, R, marca) => {
      pts = pts.map(p => p.map(v => v * E));
      const S = [], n = pts.length, at = i => pts[Math.max(0, Math.min(n - 1, i))];
      for (let i = 0; i < n - 1; i++) for (let k = 0; k < 14; k++) { const t = k / 14, [a, z, e, f] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; S.push([0, 1, 2].map(j => .5 * (2 * z[j] + (e[j] - a[j]) * t + (2 * a[j] - 5 * z[j] + 4 * e[j] - f[j]) * t * t + (3 * z[j] - a[j] - 3 * e[j] + f[j]) * t * t * t))); } S.push(pts[n - 1]);
      const x0 = Math.floor(Math.min(...S.map(p => p[0] - p[2]))), x1 = Math.ceil(Math.max(...S.map(p => p[0] + p[2]))), y0 = Math.floor(Math.min(...S.map(p => p[1] - p[2]))), y1 = Math.ceil(Math.max(...S.map(p => p[1] + p[2])));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { let m = 1, mi = -1; for (let i = 0; i < S.length; i++) { const d = ((x - S[i][0]) ** 2 + (y - S[i][1]) ** 2) / (S[i][2] ** 2); if (d < m) { m = d; mi = i; } } if (mi < 0) continue;
        const s = S[mi], p = S[Math.max(0, mi - 1)], q = S[Math.min(S.length - 1, mi + 1)], tx = q[0] - p[0], ty = q[1] - p[1], tl = Math.hypot(tx, ty) || 1, nx = (x - s[0]) / s[2], ny = (y - s[1]) / s[2], lado = (nx * -ty + ny * tx) / tl, l = luz(nx, ny);
        cru(x, y, 1, 1, tom((marca && marca(mi / (S.length - 1), lado, l, x, y)) || R, l, x, y)); } };
    // músculo: a bola com um fio de sombra em volta, pra separar do que está atrás. pelo: riscos de pelo caindo, claros em cima e escuros embaixo
    const musc = (cx, cy, rx, ry, R) => { oval(cx + .5, cy + .7, rx + .7, ry + .7, R[0]); bola(cx, cy, rx, ry, R); };
    const pelo = (cx, cy, rx, ry, R, n, comp, sem) => { for (let i = 0; i < n; i++) { const a = sorte(i, sem) * 6.283, m = Math.sqrt(sorte(i, sem + 1)), x = cx + Math.cos(a) * m * rx, y = cy + Math.sin(a) * m * ry, l = luz((x - cx) / rx * .9, (y - cy) / ry * .9) + (sorte(i, sem + 2) - .5) * .5, k = comp * (.6 + sorte(i, sem + 3) * .8), v = (x - cx) / rx * k * .5, cor = R[Math.max(0, Math.min(R.length - 1, Math.floor(l * R.length)))]; for (let t = 0; t < k; t += .7) cru(Math.round((x + v * t / k) * E), Math.round((y + t) * E), 1, 1, cor); } };
    // os dois lados de uma vez: x conta a partir do meio
    const D = { limpa: (x, y) => { const a = Math.round(x * E), z = Math.round((x + 1) * E); g.clearRect(a + 1, Math.round(y * E) + DY, z - a, AG); }, px, oval, poli, bola, tubo, musc, pelo, musc2: (x, y, rx, ry, R) => { musc(M + x, y, rx, ry, R); musc(M - x, y, rx, ry, R); }, boca, fase, px2: (x, y, w, h, cor) => { px(M + x, y, w, h, cor); px(M - x - w, y, w, h, cor); }, oval2: (x, y, rx, ry, cor) => { oval(M + x, y, rx, ry, cor); oval(M - x, y, rx, ry, cor); }, bola2: (x, y, rx, ry, R) => { bola(M + x, y, rx, ry, R); bola(M - x, y, rx, ry, R); },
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
    const escama = (t, lado, l, x, y) => Math.abs(lado) > .9 ? ["#0c241d", "#143a2b"] : lado > .5 ? BARR : ((u, v) => (v === 3 && u > 1 && u < 5) || (v === 2 && (u === 1 || u === 5)) ? ["#0d2a22", "#174a32", "#266e3f", "#478f4a"] : v === 0 && u === 3 ? ["#1d5a3c", "#2f8349", "#58ad55", "#9ed66a", "#d6f29a"] : null)((x + (y >> 2 & 1) * 3) % 6, y & 3);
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
    tubo([[M, 25, 12], [M, 31, 11], [M, 37, 7.6], [M, 40.5, 4.2]], PELE); poli2([[7, 33], [10, 31], [7.6, 37], [5.4, 39]], PELE[2]); px(M - 2, 43, 4, .8, PELE[4]);   // maçã do rosto e queixo
    poli2([[2, 26], [10, 23], [11, 27], [7, 30], [3, 29]], "#2c5748"); poli2([[2.6, 27], [9.5, 24.5], [9, 28], [6, 29.4]], "#fff6cf"); oval2(6, 27, 2, 2.2, "#e8a51e"); px2(5.4, 25, 1, 4, K); px2(4, 25.5, 1, 1, "#ffffff");
    poli2([[1.5, 24.5], [10, 19.5], [12, 21], [3, 26]], K); px2(10, 23, 3, 1, K); for (let i = 0; i < 5; i++) px2(8 + (i % 3), 31 + i, 1, 1, PELE[1]);   // sobrancelha, cílio e escamas no rosto
    px(M - 1, 27, 1, 6, PELE[4]); px(M + 1, 28, 1, 5, PELE[1]); px(M - 2, 33, 4, 1, PELE[0]);
    if (boca) { oval(M, 38.5, 5, 4, "#3a0d1c"); oval(M, 40.5, 3, 1.6, "#d2485c"); px(M - 5, 35, 10, 1, "#a13350"); px2(2, 36, 1, 3, "#fffaea"); px(M - 3, 42, 6, 1, "#a13350"); } else { poli([[M - 5, 37], [M - 1, 36], [M + 1, 36], [M + 5, 37], [M + 2, 40], [M - 2, 40]], "#a13350"); px(M - 5, 37.5, 10, 1, "#571528"); px(M - 2, 39, 3, 1, "#e07a8e"); px2(3, 38, 1, 2, "#fffaea"); }
    // cobras da frente e tiara
    [[-12, 24, -22, 24, -31, 30, 2.8], [12, 24, 22, 24, 31, 30, 2.8], [-11, 30, -19, 36, -27, 44, 2.6], [11, 30, 19, 36, 27, 44, 2.6], [-10, 32, -14, 42, -19, 52, 2.3], [10, 32, 14, 42, 19, 52, 2.3]].forEach(([a, ...r]) => cobra(a * 1.16, ...r, true));
    for (let i = -11; i <= 11; i++) { const y = 18.5 - (1 - (i / 12) ** 2) * 3.5; px(M + i, y - 2, 1, 5, COBRA[Math.abs(i) % 3 + 1]); px(M + i, y, 1, 3, OURO[i < -4 ? 4 : i < 4 ? 3 : 2]); px(M + i, y + 2, 1, 1, OURO[1]); } poli([[M - 4, 16], [M, 8], [M + 4, 16]], OURO[3]); px(M - 1, 10, 1, 5, OURO[4]); bola(M, 15, 2, 2.4, ["#7a1430", "#c22450", "#ff9ab0"]);
  };

  // casco fendido com pelo em volta: usado pelo Minotauro e pelo Krampus. x a partir do meio, dos dois lados
  function cascos(D, x, y, R) {
    [1, -1].forEach(s => { const c = M + s * x; D.poli([[c - 8, y], [c + 8, y], [c + 10.5, y + 10], [c - 10.5, y + 10]], "#17110f"); D.poli([[c - 7, y + 1], [c - 1, y + 1], [c - 1.2, y + 9], [c - 9, y + 9]], "#4a3b34"); D.poli([[c + 1, y + 1], [c + 7, y + 1], [c + 9, y + 9], [c + 1.2, y + 9]], "#382b26"); D.poli([[c - 6.4, y + 1], [c - 4, y + 1], [c - 5.4, y + 8], [c - 8, y + 8]], "#8b7768"); D.px(c + 3, y + 2, 1, 5, "#5f4e44"); D.px(c - 9.5, y + 9, 19, 1, "#6d5a4d");
      for (let i = 0; i < 9; i++) D.poli([[c - 9 + i * 2, y - 6], [c - 6 + i * 2, y - 6], [c - 9.5 + i * 2.3, y + 2 + (i % 3) * 1.4]], R[(i * 2 + 1) % 4]); });
  }

  const minotauro = D => { const { px, oval, poli, bola, tubo, px2, oval2, bola2, poli2, tubo2, musc, musc2, pelo, fase, boca } = D;
    const PELO = ["#2a1711", "#46291b", "#6b4129", "#8f5d39", "#b5814f", "#d3a56e"], CRINA = ["#160c0a", "#2a1914", "#472c20", "#694532", "#8a6046"], COURO = ["#2e180e", "#54301b", "#7d4a27", "#a86b37", "#cf9554"], ACO = ["#323c4a", "#5a687c", "#8c9cb0", "#bfcddb", "#f4f8fc"], BRONZE = ["#5a3210", "#94591c", "#c98a30", "#efbd58", "#fff0b4"], PANO = ["#430d18", "#6d1623", "#9c2432", "#c93c46", "#ec7470"], K = "#120a08", r = fase ? .8 : 0;
    // capa rasgada, atrás de tudo
    poli2([[0, 58], [28, 56], [44, 78], [50, 132], [43, 128], [38, 142], [31, 133], [24, 145], [14, 136], [0, 142]], PANO[0]); for (let i = 0; i < 6; i++) poli2([[6 + i * 5, 62 + i], [9 + i * 5.4, 62 + i], [14 + i * 6.6, 130 + (i % 3) * 4], [8 + i * 6.4, 132]], PANO[i % 2 ? 1 : 2]);
    // rabo com tufo
    tubo([[M + 16, 104, 4], [M + 36, 116, 3], [M + 42, 130 + r, 2.6], [M + 37, 140 + r, 2]], PELO); for (let i = 0; i < 7; i++) poli([[M + 33 + i, 138 + r], [M + 37 + i, 138 + r], [M + 30 + i * 2.1, 151 + (i % 3) * 2]], CRINA[i % 4 + 1]);
    // pernas de touro: coxa grossa, joelho, canela com caneleira de bronze e casco
    tubo2([[13, 106, 14], [21, 118, 13.5], [24, 129, 9.5]], PELO); pelo(M - 20, 120, 12, 11, PELO, 130, 4, 41); pelo(M + 20, 120, 12, 11, PELO, 130, 4, 42); tubo2([[24, 128, 8.5], [21, 139, 7], [24, 149, 7]], PELO);
    poli2([[16, 127], [31, 127], [30, 134], [29, 146], [18, 146], [15, 134]], BRONZE[0]); poli2([[17, 128], [30, 128], [29, 134], [28, 145], [19, 145], [16, 134]], BRONZE[2]); poli([[M - 30, 128], [M - 25, 128], [M - 25, 145], [M - 28, 145]], BRONZE[4]); poli([[M + 17, 128], [M + 21, 128], [M + 22, 145], [M + 19, 145]], BRONZE[4]); px2(16, 127, 15, 2, BRONZE[4]); px2(18, 144, 12, 2, BRONZE[1]); oval2(23.5, 134, 3, 3.6, BRONZE[1]); oval2(23, 133.6, 2, 2.6, "#23a7b5"); px2(23, 139, 1, 5, BRONZE[0]);
    cascos(D, 24, 149, PELO);
    // tronco
    musc(M, 90, 23, 21, PELO); musc2(17, 84, 11, 16, PELO); musc(M, 72, 34, 18, PELO); [[86], [93], [100]].forEach(([y]) => musc2(6, y, 6, 3.9, PELO)); musc2(14, 72 - r, 15.5, 11.5, PELO); px(M - .7, 62, 1.4, 42, PELO[0]);
    pelo(M, 72, 13, 13, CRINA, 170, 5, 51); pelo(M, 92, 3, 10, CRINA, 34, 3, 52);
    // cicatrizes
    [[-22, 68, -12, 78], [-19, 66, -9, 76]].forEach(([a, y, b, z]) => { for (let i = 0; i <= 10; i++) px(M + a + (b - a) * i / 10, y + (z - y) * i / 10, 1, 1, i % 4 ? "#e0a58a" : PELO[1]); });
    // saiote: pano por baixo, tiras de couro com tachas por cima
    poli([[M - 24, 104], [M + 24, 104], [M + 30, 128], [M - 30, 128]], PANO[1]); for (let i = -6; i <= 6; i++) poli([[M + i * 4 - 1, 106], [M + i * 4 + .6, 106], [M + i * 4.9 + .4, 128 + (i & 1) * 2], [M + i * 4.9 - 1.4, 128 + (i & 1) * 2]], PANO[i & 1 ? 4 : 3]);
    for (let i = -4; i <= 4; i++) { const a = M + i * 5.6, b = M + i * 6.5; poli([[a - 2.7, 105], [a + 2.7, 105], [b + 2.8, 122], [b, 125.5], [b - 2.8, 122]], COURO[0]); poli([[a - 2.1, 105], [a + 2.1, 105], [b + 2.1, 121.5], [b, 124], [b - 2.1, 121.5]], COURO[2]); poli([[a - 2.1, 105], [a - .9, 105], [b - 1, 121.5], [b - 2.1, 121.5]], COURO[4]); [110, 115, 120].forEach((y, k) => { const x = a + (b - a) * (y - 105) / 17; oval(x + .3, y, 1.2, 1.2, BRONZE[k === 2 ? 4 : 3]); }); }
    // cinturão e fivela com cabeça de touro
    poli([[M - 25, 99], [M + 25, 99], [M + 26, 108], [M - 26, 108]], COURO[0]); poli([[M - 24, 100], [M + 24, 100], [M + 25, 106.5], [M - 25, 106.5]], COURO[2]); px(M - 24, 100, 48, 1, COURO[4]); for (let i = -3; i <= 3; i++) if (i) { px(M + i * 6.6 - 2, 102, 4, 3.4, BRONZE[1]); px(M + i * 6.6 - 1.4, 102.4, 2.6, 2, BRONZE[4]); }
    musc(M, 103.5, 8, 7, BRONZE); oval(M, 103.5, 6, 5.2, BRONZE[1]); poli2([[0, 101], [2.4, 101], [5, 98.6], [5, 101.6], [2.6, 103.4], [1.6, 107], [0, 107.6]], BRONZE[4]);
    // correia do peito com medalhão
    for (let i = 0; i < 90; i++) { const t = i / 89, x = 27 - t * 48, y = 60 + t * 40; px(M + x, y, 5, 3, COURO[1]); px(M + x, y, 4, 1, COURO[4]); px(M + x + 1, y + 1.6, 1, 1, COURO[i % 5 ? 2 : 4]); }
    musc(M + 4, 79.5, 6.5, 6.5, BRONZE); oval(M + 4, 79.5, 4.6, 4.6, BRONZE[0]); bola(M + 4, 79.5, 3.6, 3.6, ["#0b4652", "#17808f", "#3bc3cd", "#c4fbf6"]);
    // machado de duas lâminas
    const ax = M - 56; px(ax - 2.5, 20, 6, 138, COURO[0]); px(ax - 1.7, 20, 4.2, 138, COURO[2]); px(ax - 1.7, 20, 1.4, 138, COURO[4]); for (let y = 62; y < 150; y += 5) px(ax - 2.5, y, 6, 1.4, y > 92 && y < 122 ? BRONZE[2] : COURO[0]); poli([[ax - 3, 152], [ax + 4, 152], [ax + .5, 160]], ACO[1]); px(ax - 3, 150, 7, 3, BRONZE[3]);
    [-1, 1].forEach(s => { const X = v => ax + .5 + s * v; poli([[X(2), 30], [X(9), 25], [X(17), 13], [X(22), 26], [X(22.5), 36], [X(21), 47], [X(16), 58], [X(9), 47], [X(2), 42]], ACO[0]); poli([[X(3), 32], [X(9), 28], [X(16), 18], [X(19.5), 28], [X(20), 36], [X(19), 45], [X(15.5), 53], [X(9), 44], [X(3), 40]], ACO[s < 0 ? 3 : 2]); poli([[X(3), 32], [X(9), 28], [X(16), 18], [X(17), 22], [X(10), 32], [X(3), 35]], ACO[s < 0 ? 4 : 3]); poli([[X(16.5), 14], [X(22), 26], [X(22.5), 36], [X(21), 47], [X(16), 57], [X(19), 46], [X(19.8), 36], [X(19), 27]], ACO[4]);
      for (let k = 0; k < 14; k++) { const a = k / 13 * 4.4 + .9; px(X(11 + Math.cos(a) * 3.4), 36 + Math.sin(a) * 5, 1, 1, BRONZE[2]); } px(X(11) - .5, 34, 1.4, 4, BRONZE[3]); [[19, 22], [20.6, 41]].forEach(([x, y]) => px(X(x), y, 1, 2, ACO[1])); });
    musc(ax + .5, 36, 5, 8, BRONZE); bola(ax + .5, 36, 2.8, 4, ["#0b4652", "#17808f", "#3bc3cd", "#c4fbf6"]); poli([[ax - 2, 20], [ax + .5, 7], [ax + 3, 20]], ACO[2]); poli([[ax - 1, 20], [ax + .5, 9], [ax + .7, 20]], ACO[4]);
    // braços
    tubo([[M - 38, 66, 12], [M - 50, 82, 10], [M - 54, 97, 7.5]], PELO); tubo([[M + 38, 66, 12], [M + 53, 84, 10.4], [M + 51, 100, 8]], PELO); musc(M - 43, 74, 9.5, 11, PELO); musc(M + 46, 75, 9.5, 11, PELO); pelo(M - 48, 84, 7, 8, PELO, 60, 3, 61); pelo(M + 52, 86, 7, 8, PELO, 60, 3, 62);
    [[M - 54, 94], [M + 51, 97]].forEach(([x, y]) => { poli([[x - 10, y - 7], [x + 10, y - 7], [x + 8.6, y + 7], [x - 8.6, y + 7]], COURO[0]); poli([[x - 9, y - 6], [x + 9, y - 6], [x + 7.8, y + 6], [x - 7.8, y + 6]], COURO[2]); poli([[x - 9, y - 6], [x - 4, y - 6], [x - 4, y + 6], [x - 7.8, y + 6]], COURO[3]); px(x - 10, y - 7, 20, 2, BRONZE[3]); px(x - 10, y - 7, 9, 1, BRONZE[4]); px(x - 8.6, y + 5, 17.4, 2, BRONZE[2]); for (let k = -2; k <= 2; k++) { poli([[x + k * 3.4 - 1.6, y + 2], [x + k * 3.4, y - 3], [x + k * 3.4 + 1.6, y + 2]], ACO[k < 0 ? 4 : 3]); } });
    musc(ax + 1, 107, 9, 7.5, PELO); for (let i = 0; i < 4; i++) musc(ax - 5 + i * 4.2, 109.5, 2.3, 4.6, PELO); musc(M + 51, 110, 9.4, 8.6, PELO); for (let i = 0; i < 4; i++) { musc(M + 44.4 + i * 4.3, 114, 2.4, 4.8, PELO); px(M + 43.6 + i * 4.3, 117, 2, 1, CRINA[1]); }
    // ombreiras em três placas, com rebites e espinhos
    [[42, 74, 11, 7], [38, 67, 13.5, 8.5], [33, 60, 14, 9]].forEach(([x, y, a, b], k) => { musc2(x, y, a, b, k === 2 ? BRONZE : COURO); if (k < 2) { for (let i = 0; i < 4; i++) oval2(x + 9 - i * 3.4, y + b - 3 - Math.abs(i - 1.2) * .2, 1.2, 1.2, BRONZE[4]); } }); oval2(34, 60, 7, 4.6, BRONZE[1]); oval2(33.6, 59.6, 5.6, 3.4, BRONZE[3]); poli2([[31, 53], [37, 53], [35.5, 43]], ACO[1]); poli2([[32, 53], [34.6, 53], [35.2, 45]], ACO[4]);
    // juba
    musc(M, 50, 25, 21, CRINA); for (let i = 0; i < 46; i++) { const a = Math.PI * (i / 45 * 1.24 - .12), x = Math.cos(a), y = Math.sin(a), k = 1 + sorte(i, 71) * .32; poli([[M + x * 17 - 3, 44 + y * 13], [M + x * 17 + 3, 44 + y * 13], [M + x * 27 * k, 47 + y * 25 * k]], CRINA[1 + Math.floor(sorte(i, 72) * 4)]); }
    // chifres com base de bronze, anéis e ponta escura; orelhas com brinco
    tubo2([[13, 26, 7], [28, 27, 7], [41, 20, 5.6], [46, 8, 3.6], [41, -3, 1.2]], MARFIM, t => t < .17 ? BRONZE : t > .84 ? ["#2c2521", "#4b4038", "#74675a"] : Math.floor(t * 38) % 5 === 0 && t < .66 ? ["#5d5040", "#8a7a60", "#b8a887", "#d8cbab"] : null);
    tubo2([[15, 35, 4], [26, 38, 5.4], [37, 43, 1.4]], PELO); poli2([[19, 36], [27, 36.5], [34, 42], [25, 41]], "#7d463c"); poli2([[20, 37], [27, 37.6], [31, 40.6], [25, 39.6]], "#cf9384"); for (let i = 0; i <= 10; i++) { const a = i / 10 * 6.283; px(M + 31 + Math.cos(a) * 2.4, 46 + Math.sin(a) * 2.6, 1, 1, BRONZE[a > 3 ? 4 : 2]); }
    // cabeça
    musc(M, 35, 18, 16.5, PELO); tubo([[M, 34, 12.5], [M, 45, 11], [M, 52, 11.6]], PELO); pelo(M - 9, 40, 6, 9, PELO, 50, 3, 81); pelo(M + 9, 40, 6, 9, PELO, 50, 3, 82); poli([[M - 3.4, 30], [M + 2.4, 30], [M + 3.4, 45], [M - 3.6, 45]], PELO[4]); poli([[M - 2.4, 31], [M, 31], [M + .4, 44], [M - 2.6, 44]], PELO[5]);
    for (let i = 0; i < 19; i++) poli([[M - 12 + i * 1.3, 16 + Math.abs(i - 9) * .3], [M - 8 + i * 1.3, 16 + Math.abs(i - 9) * .3], [M - 11 + i * 1.35, 28 + (i % 4) * 1.8]], CRINA[1 + (i * 3) % 4]);   // topete
    poli2([[4, 33], [15.5, 29], [16.5, 35], [11, 39], [6, 38]], K); oval2(10.4, 35, 3.9, 3, "#fff0d0"); oval2(9.8, 35.2, 2.5, 2.7, "#a8481a"); oval2(9.5, 35.4, 1.7, 1.9, "#e8842c"); px2(9, 34, 1.2, 3, K); px2(7.8, 33.6, 1.2, 1.2, "#ffffff"); poli2([[3.4, 33.6], [17, 26], [18.6, 29.6], [5, 36]], CRINA[0]); poli2([[5, 32.6], [16.6, 26.6], [17, 28], [6, 33.8]], CRINA[2]); for (let i = 0; i < 3; i++) px2(7 + i * 2, 39.5 + i * .5, 2.4, .8, PELO[1]);
    // focinho
    const F = ["#4f2b25", "#7a4639", "#a56a56", "#c98f77", "#e9bda3"], q = boca ? 6.5 : 0; if (boca) { oval(M, 60, 10, 8, "#360a10"); oval(M, 64, 6.5, 4, "#b8475a"); oval(M - 1, 63.4, 4, 2, "#e07a88"); for (let i = -3; i <= 3; i++) px(M + i * 2.8 - 1, 57, 2.2, 2.6, MARFIM[4]); }
    musc(M, 60.5 + q, 9, 4.6, F); for (let i = 0; i < 9; i++) poli([[M - 6 + i * 1.4, 63 + q], [M - 4 + i * 1.4, 63 + q], [M - 4 + i, 70 + q + (4 - Math.abs(i - 4)) * 1.6]], CRINA[1 + i % 4]); if (boca) for (let i = -2; i <= 2; i++) px(M + i * 2.8 - 1, 57.4 + q, 2.2, 2.4, MARFIM[3]);
    musc(M, 51.5, 14, 8, F); oval2(6.8, 50, 3.6, 2.9, F[0]); oval2(6.6, 50.6, 2.6, 2.1, K); px2(4.6, 46.6, 4.4, 1, F[4]); px(M - .5, 49, 1, 8, F[1]); [[-10, 55], [-7, 57], [9, 55], [6, 57]].forEach(([x, y]) => px(M + x, y, 1, 1, F[0])); if (!boca) { px(M - 8, 58.6, 16, 1, K); px2(8, 57.6, 2, 1, K); }
    for (let i = 0; i <= 26; i++) { const a = Math.PI * i / 26, x = M + Math.cos(a) * 5.6, y = 53 + Math.sin(a) * 8; px(x - 1.2, y - .6, 2.8, 2.6, BRONZE[1]); px(x - .8, y - .6, 1.6, 1.4, i > 13 ? BRONZE[4] : BRONZE[3]); }
    if (fase) [[19, 53, 3.2], [24, 50, 2.8], [28, 54, 2.2], [23, 56, 2.4], [32, 50, 1.4]].forEach(([x, y, v], i) => oval2(x, y, v, v * .75, i % 2 ? "#c9d4dc" : "#f1f6f8"));
  };

  const ness = ({ px, oval, poli, bola, tubo, px2, oval2, fase, limpa }, boca) => {
    const PELE = ["#0f3440", "#17525c", "#23787a", "#3da394", "#7dd0ae"], BARR = ["#7d8a5a", "#aeb878", "#d8dca0", "#f3f2cb"], NAD = ["#1a3d5c", "#2a6288", "#4590b0", "#7cc3cf"], AGUA = ["#0e2c4a", "#174a6e", "#256d92", "#4a9db8", "#a5dce4"], K = "#0a1a20", s = fase ? 1.6 : -1.6;
    const pinta = (t, lado, l, x, y) => { const u = (x + (y >> 2 & 1) * 3) % 6, v = y & 3, m = sorte(Math.floor((x + (y >> 2 & 1) * 3) / 6), y >> 2); return (v === 3 && u > 1 && u < 5) || (v === 2 && (u === 1 || u === 5)) ? ["#0c2a35", "#134650", "#1c6668", "#2f8a80"] : m > .82 && l > .35 ? ["#0f3d4c", "#1a5f6e", "#2a8593", "#4fb0b4"] : v === 0 && u === 3 ? ["#17525c", "#23787a", "#3da394", "#7dd0ae", "#c8f3dc"] : null; };
    // rabo e corcovas atrás
    tubo([[M + 34, 100, 8], [M + 47, 84, 6], [M + 53, 70, 4], [M + 49 - s, 60, 2.4]], PELE, pinta); poli([[M + 50 - s, 63], [M + 60 - s, 50], [M + 51 - s, 54], [M + 42 - s, 47], [M + 46 - s, 62]], NAD[1]); poli([[M + 50 - s, 61], [M + 57 - s, 53], [M + 51 - s, 56]], NAD[3]);
    [[M - 42, 98, 17, 17], [M + 25, 94, 19, 21]].forEach(([x, y, rx, ry]) => { for (let i = -3; i <= 3; i++) poli([[x + i * 4 - 3, y - ry * Math.sqrt(1 - (i / 4.6) ** 2) + 3], [x + i * 4 + 1, y - ry * Math.sqrt(1 - (i / 4.6) ** 2) - 6], [x + i * 4 + 4, y - ry * Math.sqrt(1 - (i / 4.6) ** 2) + 3]], NAD[i & 1 ? 1 : 2]); bola(x, y, rx, ry, PELE, pinta); });
    // peito e pescoço em S
    const pesc = [[M - 8, 104, 20], [M - 10, 86, 17], [M - 2, 70, 12.5], [M + 9, 55, 10], [M + 10 + s * .5, 40, 8.6], [M + 2 + s, 28, 8]];
    for (let i = 3; i < 9; i++) { const t = i / 8, X = [30, 30, 27, 27, 28, 28, 27, 24, 17][i], Y = 92 - i * 8.6; poli([[M + X - 13 + (i < 2 ? -4 : 0), Y - 4], [M + X + 2 - t * 2, Y - 8], [M + X - 12 + (i < 2 ? -4 : 0), Y + 5]], NAD[i & 1 ? 1 : 2]); px(M + X - 9, Y - 4, 7, 1, NAD[3]); }   // crista
    tubo(pesc, PELE, (t, lado, l, x, y) => lado < -.35 ? (Math.floor(t * 46) % 3 === 0 ? ["#5d6a44", "#87925a", "#b0b878"] : BARR) : pinta(t, lado, l, x, y));
    // nadadeiras
    const DEDO = [[-46, 72], [-57, 79], [-61, 87], [-58, 95], [-46, 99]]; DEDO.forEach(([x, y], i) => { const p = DEDO[i + 1]; if (!p) return; const m = [(x + p[0]) / 2 + 4, (y + p[1]) / 2 + 1]; poli([[M - 22, 80 + i * 3], [M + x, y], [M + m[0], m[1]], [M + p[0], p[1]], [M - 22, 86 + i * 3]], NAD[i % 2 ? 1 : 2]); });
    DEDO.forEach(([x, y], i) => { tubo([[M - 21, 84 + i * 2.4, 2.4], [M + (x - 21) / 2, (y + 84 + i * 2.4) / 2 - 1.5, 1.6], [M + x, y, .8]], ["#17525c", "#23787a", "#3da394", "#7dd0ae"]); }); bola(M - 21, 89, 6, 8, PELE, pinta);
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
    for (let x = 1; x < 127; x++) { const y = 95 + Math.sin(x * .16 + fase * 2) * 1.8 + Math.sin(x * .07) * 1.6; const fim = 97 + 13 * Math.sqrt(1 - ((x - 64) / 64.5) ** 2); for (let k = Math.round(y); k < fim; k++) { const v = (k - y) / 13; px(x, k, 1, 1, v < .1 ? AGUA[4] : AGUA[Math.max(0, 3 - Math.floor(v * 4 + (TRAMA[(k & 3) * 4 + (x & 3)] / 16) * .8))]); } limpa(x, fim); } limpa(0, 90); limpa(127, 90); limpa(128, 90);
    for (let i = 0; i < 15; i++) { const x = 16 + sorte(i, 21) * 90 + fase * 2, y = 98 + sorte(i, 22) * 7; px(x, y, 5 + sorte(i, 23) * 6, 1, AGUA[i % 3 ? 3 : 4]); } [[M - 30, 95], [M + 14, 95], [M - 58, 96], [M + 44, 95]].forEach(([x, y], i) => { oval(x, y, 5, 2, "#e8fbfb"); oval(x + 4, y - 1.5, 2.4, 1.6, "#ffffff"); px(x - 3 + fase * 2, y - 6 - i, 1, 2, AGUA[4]); });
  };

  // KRAMPUS (24/12, ideia do quito): o chefão do evento de Natal. Meio bode, de gorro e casaco vermelho, cinto de guizos, varas e um saco de presentes.
  const krampus = D => { const { px, oval, poli, bola, tubo, px2, oval2, bola2, poli2, tubo2, musc, musc2, pelo, fase, boca } = D;
    const P = ["#21130e", "#3a231a", "#593829", "#7b5139", "#a0724e", "#c29a70"], V = ["#3f0811", "#6b0f1b", "#9c1a28", "#c92f3a", "#ee6a64"], N = ["#8d8a94", "#b5b2ba", "#d8d6dc", "#f0eff3", "#ffffff"], SACO = ["#33210f", "#543a1f", "#7a5830", "#a37c48", "#c9a469"], CARA = ["#38211c", "#5b3a31", "#81574a", "#a67866", "#c99d86"], K = "#120a09", b = fase ? 1 : 0;
    // saco cheio de presentes
    [[26, 26, 13, 17, "#2f8f4e", "#ffd257"], [38, 17, 14, 22, "#c22f3c", "#fff3d6"], [51, 25, 13, 17, "#3a6bc9", "#ffe07a"]].forEach(([x, y, w, h, c, f]) => { px(M + x - .8, y - .8, w + 1.6, h + 1.6, K); px(M + x, y, w, h, c); px(M + x, y, w, 1.2, "#ffffff66"); px(M + x + w - 2.4, y, 2.4, h, "#00000033"); px(M + x + w / 2 - 1.2, y, 2.6, h, f); px(M + x, y + h * .42, w, 2.6, f); [-1, 1].forEach(s => { oval(M + x + w / 2 + s * 3, y - 2, 3, 2.2, f); oval(M + x + w / 2 + s * 3, y - 2, 1.4, .9, c); }); });
    tubo([[M + 61, 46, 2], [M + 63, 28, 2], [M + 68, 22, 2], [M + 72, 28, 2]], N, t => Math.floor(t * 13) % 2 ? V : null);   // bengala doce
    musc(M + 47, 78, 27, 37, SACO); pelo(M + 47, 78, 25, 34, SACO, 330, 3, 11); for (let i = 0; i < 5; i++) poli([[M + 31 + i * 7, 46], [M + 33 + i * 7, 46], [M + 27 + i * 9.6, 74], [M + 26 + i * 9.6, 74]], SACO[1]); musc(M + 47, 44, 21, 5.4, SACO); for (let x = 27; x < 68; x += 3) px(M + x, 45 + Math.sin(x) * .8, 2, 1.6, V[3]); poli([[M + 50, 72], [M + 60, 70], [M + 62, 82], [M + 52, 84]], "#8d2f3a"); for (let i = 0; i < 5; i++) { px(M + 50 + i * 2.2, 71.4 - i * .4, 1, 1, N[3]); px(M + 52 + i * 2.2, 83.4 - i * .4, 1, 1, N[3]); }   // remendo
    // feixe de varas com laço
    [[-70, 58], [-66, 48], [-61, 54], [-56, 44], [-51, 52], [-47, 60], [-73, 68]].forEach(([x, y], i) => { tubo([[M - 55, 128, 1.5], [M - 56 + i * .8, 100, 1.5], [M + (x - 56) / 2, (y + 96) / 2, 1.2], [M + x, y, .8]], i % 2 ? SACO : P); poli([[M + (x - 56) / 2, (y + 84) / 2], [M + (x - 56) / 2 + 1.4, (y + 84) / 2], [M + x + (i % 2 ? 6 : -5), y + 9]], SACO[2]); }); px(M - 61, 91, 12, 4, V[1]); px(M - 61, 91, 12, 2, V[3]); poli([[M - 55, 93], [M - 65, 88], [M - 64, 98]], V[3]); poli([[M - 55, 93], [M - 46, 88], [M - 46, 98]], V[2]);
    // rabo, pernas de bode e cascos
    tubo([[M - 14, 112, 5], [M - 32, 120, 4], [M - 38, 130 + b, 3], [M - 34, 138 + b, 1.6]], P); tubo2([[12, 108, 14], [20, 120, 13], [23, 131, 9]], P); tubo2([[23, 130, 8], [19, 140, 6.6], [22, 150, 6.6]], P); [-1, 1].forEach(s => { pelo(M + s * 19, 118, 14, 14, P, 230, 7, 21 + s); pelo(M + s * 21, 138, 8, 12, P, 120, 6, 25 + s); for (let i = 0; i < 9; i++) poli([[M + s * 22 - 12 + i * 2.6, 126], [M + s * 22 - 8 + i * 2.6, 126], [M + s * 22 - 11 + i * 2.7, 137 + (i % 3) * 2.4]], P[1 + (i * 2) % 4]); }); cascos(D, 22, 150, P);
    // corpo peludo
    musc(M, 86, 30, 32, P); pelo(M, 86, 28, 30, P, 620, 7, 31); pelo(M, 80, 12, 20, ["#7b5139", "#a0724e", "#c29a70", "#dcbd96"], 150, 6, 33); for (let i = 0; i < 17; i++) poli([[M - 28 + i * 3.3, 108], [M - 23 + i * 3.3, 108], [M - 27 + i * 3.35, 121 + (i % 4) * 2.6]], P[1 + (i * 3) % 4]);
    // casaco vermelho aberto, com barra de pelo branco
    poli2([[14, 56], [30, 54], [43, 70], [45, 96], [47, 128], [38, 133], [27, 128], [24, 98], [19, 76]], V[0]); poli2([[16, 57], [29, 55], [41, 71], [43, 96], [45, 126], [38, 130], [29, 125], [26, 98], [21, 76]], V[2]); [[22, 60, 30, 124], [29, 60, 35, 127], [35, 68, 41, 126]].forEach(([a, y, c, z], i) => { poli2([[a, y], [a + 2.4, y], [c + 2.4, z], [c, z]], V[i === 1 ? 3 : 1]); poli2([[a + 3.4, y + 6], [a + 4.6, y + 6], [c + 4.6, z - 4], [c + 3.6, z]], V[3]); });
    for (let i = 0; i < 17; i++) { const t = i / 16; bola2(15 + t * 11 + Math.sin(t * 3) * 2, 58 + t * 67, 3.4, 3.4, N); } for (let i = 0; i < 8; i++) bola2(27 + i * 2.9, 128 + Math.sin(i / 7 * 3.14) * 3.4, 3.6, 3.4, N);
    // cinto de couro e guizos
    for (let i = -14; i <= 14; i++) { const y = 102 + (1 - (i / 14) ** 2) * 5; px(M + i * 2, y - 3, 2.2, 6, "#1c0f0a"); px(M + i * 2, y - 2.2, 2.2, 4, "#5c3520"); px(M + i * 2, y - 2.2, 2.2, 1, "#93603a"); } for (let i = -3; i <= 3; i++) if (i) { const x = M + i * 7.4, y = 110 + (1 - (i / 4) ** 2) * 4 + (i + b & 1); musc(x, y, 3.8, 3.8, OURO); px(x - 2, y + .8, 4.4, 1, "#5a3a10"); px(x - .3, y + 1, 1, 2.6, "#5a3a10"); } px(M - 6, 102, 12, 10, OURO[0]); px(M - 5, 103, 10, 8, OURO[3]); px(M - 5, 103, 10, 1.4, OURO[4]); px(M - 2.6, 105, 5.4, 4, "#5c3520");
    // braços com manga vermelha, punho branco e garras
    tubo2([[34, 63, 11], [48, 80, 10.4], [52, 97, 9]], V); poli2([[36, 58], [44, 66], [54, 86], [50, 84], [40, 70]], V[3]); [-1, 1].forEach(s => { for (let i = 0; i < 5; i++) bola(M + s * 53 - 8 + i * 4, 101 + (i & 1), 4, 4.2, N); musc(M + s * 54, 111, 8.4, 7.4, P); pelo(M + s * 54, 109, 7, 5, P, 46, 4, 91 + s); [-6, -2, 2, 6].forEach((k, i) => { const x = M + s * 54 + k; tubo([[x, 113, 2.5], [x + k * .2, 120, 2.2]], P); poli([[x + k * .2 - 1.5, 121], [x + k * .2 + 1.5, 121], [x + k * .25 + s * -.6, 128 - (i % 3)]], "#2c211c"); px(x + k * .2 - .8, 121, 1, 3.4, "#8b7768"); }); });
    // chifres em curva, com anéis
    tubo2([[12, 27, 7], [28, 24, 7.6], [42, 16, 6.4], [49, 3, 4.6], [43, -8, 2.8], [35, -7, 1]], ["#3d2816", "#63441f", "#8f6a37", "#b9935a", "#e2c48c"], t => t > .86 ? ["#1f1712", "#3a2c22", "#5d4a3a"] : Math.floor(t * 40) % 4 === 0 ? ["#2b1b0e", "#472f17", "#694b26", "#8c6b3c"] : null);
    // orelhas e cabeça
    tubo2([[15, 38, 4], [28, 38 + b, 5.2], [40, 43 + b, 1.2]], P); poli2([[20, 37 + b], [29, 36.6 + b], [37, 42 + b], [27, 41.4 + b]], "#8e4d4a"); poli2([[21, 38 + b], [29, 37.6 + b], [33, 40.6 + b], [27, 40.2 + b]], "#c98078");
    musc(M, 41, 19, 18, P); pelo(M - 12, 47, 8, 10, P, 80, 5, 101); pelo(M + 12, 47, 8, 10, P, 80, 5, 102); musc(M, 42, 14, 14, CARA); for (let i = 0; i < 9; i++) poli2([[13 + i * .5, 38 + i * 2.2], [17 + i * .4, 36 + i * 2.2], [21 - i * .6, 45 + i * 2.2]], P[1 + (i * 2) % 4]);
    // olhos espertos
    poli2([[4, 37], [14, 34], [15, 41], [10, 43.6], [5, 42]], CARA[0]); oval2(9.6, 39, 4.2, 3.7, "#fff6dd"); oval2(9, 39.4, 2.8, 3, "#8f5212"); oval2(8.8, 39.8, 2, 2.2, "#e8a52e"); px2(8, 38, 1.4, 3.2, K); px2(7, 37.4, 1.2, 1.2, "#ffffff"); poli2([[3, 36], [15, 30.6], [17.4, 34], [5, 38]], P[0]); poli2([[4.4, 35.4], [15, 31.4], [15.8, 32.8], [5.4, 36.6]], P[3]); for (let i = 0; i < 3; i++) px2(6 + i * 2, 44 + i * .4, 2.2, .8, CARA[0]);
    // focinho, bochechas e boca
    const q = boca ? 6 : 1; oval(M, 57 + q * .4, 11, 6 + q * .7, K); if (boca) { oval(M, 60, 8.4, 6, "#5c0f1a"); oval(M + 1, 64, 5.4, 4, "#d2485c"); oval(M, 63, 3, 1.6, "#f08a96"); } else oval(M, 59, 5, 2, "#a13347");
    musc(M, 60 + q, 8.6, 3.6, CARA); musc(M, 50.5, 11.6, 6.6, CARA); bola2(11, 50, 4.6, 3.8, ["#6b3a33", "#99574b", "#c07a69"]); oval2(4.2, 49.6, 2.4, 1.9, K); px2(2.6, 47, 3, 1, CARA[4]); px(M - .5, 51, 1, 5, CARA[0]);
    for (let i = -3; i <= 3; i++) px(M + i * 2.7 - 1, 56, 2, 2.2, MARFIM[4]); poli2([[8, 60 + q], [12, 60 + q], [11.4, 51 + q * .3]], MARFIM[1]); poli2([[8.8, 60 + q], [11, 60 + q], [11.2, 52.4 + q * .3]], MARFIM[4]);
    // barba comprida trançada
    for (let i = 0; i < 15; i++) poli([[M - 10 + i * 1.3, 61 + q], [M - 6 + i * 1.3, 61 + q], [M - 3 + i * .5, 78 + q + (7 - Math.abs(i - 7)) * 1.6]], ["#4a382f", "#776257", "#a5948a", "#cfc4bc"][(i * 3) % 4]); px(M - 3.4, 78 + q, 7, 3, V[1]); px(M - 3.4, 78 + q, 7, 1.4, V[3]);
    // gorro com pompom
    musc(M, 18, 18.5, 13, V); tubo([[M + 2, 10, 11], [M + 17, 3, 8], [M + 26, 8 + b, 5], [M + 30, 18 + b, 3.4]], V); poli([[M - 12, 10], [M - 4, 4], [M + 8, 1], [M - 2, 7], [M - 9, 15]], V[4]); poli([[M + 12, 8], [M + 20, 5], [M + 24, 10], [M + 17, 10]], V[1]); musc(M + 31, 23 + b, 5.4, 5.4, N); pelo(M + 31, 22 + b, 4, 4, N, 30, 2, 111); for (let i = -7; i <= 7; i++) bola(M + i * 2.8, 24.6 + Math.abs(i) * .45 + (i & 1) * .8, 4, 4.2, N); pelo(M, 24, 19, 3, N, 110, 3, 113);
    tubo2([[2, 26, 1.4], [6, 23, 1.6], [9, 25, .8]], ["#174f2c", "#2f8f4e", "#6cc47a"]); [[-2, 26], [1.6, 27], [.2, 24]].forEach(([x, y]) => musc(M + x, y, 1.6, 1.6, ["#6d0f1c", "#d32f3f", "#ff9a9a"]));   // azevinho
  };
  const LISTA = [{ id: "medusa", lg: 172, ag: 152, dy: 8, esc: 1.34, des: medusa, luz: "255,214,90", olhos: [[78, 44, 8], [94, 44, 8]] }, { id: "minotauro", lg: 160, ag: 168, dy: 7, des: minotauro, luz: "255,170,80", olhos: [[70, 42, 6], [90, 42, 6]] },
    { id: "ness", lg: 172, ag: 156, dy: 8, esc: 1.34, des: ness, luz: "150,255,230", olhos: [[74, 35, 8]] }];
  // só no evento de Natal: quem decide é o js/online-modos.js (masmSorteiaChefe), que grava o id em game.m.bx
  const ESPECIAIS = [{ id: "krampus", lg: 160, ag: 174, dy: 13, des: krampus, luz: "255,200,110", olhos: [[71, 52, 6], [89, 52, 6]] }];
  const doAndar = (a, id) => LISTA.concat(ESPECIAIS).find(x => x.id === id) || LISTA[(Math.max(1, Math.round(a / 5)) - 1) % LISTA.length];
  function pintado(c, cor) { const k = document.createElement("canvas"); k.width = c.width; k.height = c.height; const g = k.getContext("2d"); g.drawImage(c, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = cor; g.fillRect(0, 0, k.width, k.height); return k; }
  // amplia sem borrar: na tela o desenho é reduzido liso, e os pixels saem todos do mesmo tamanho
  const grande = c => { const k = document.createElement("canvas"); k.width = c.width * 4; k.height = c.height * 4; const g = k.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, k.width, k.height); return k; };
  const imagens = (a, id) => { const b = doAndar(a, id); if (!b.img) { b.img = grande(tela(b, 0, 0)); b.img2 = grande(tela(b, 0, 1)); b.aberta = grande(tela(b, 1, 0)); b.branco = pintado(b.aberta, "rgba(255,250,235,.65)"); b.sombra = pintado(b.img, "#0a0c14"); } return b; };
  window.MASM_CHEFE = { LISTA, ESPECIAIS, doAndar, imagens };
})();
