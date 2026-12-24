/* ================= CHEFÃO DA MASMORRA (23/12/2026, pedido do quito) =================
   O desenho dos chefões, em pixel, feito por código (nenhuma imagem pra baixar). A regra está no masmorra-juntos.js, a luta na tela
   está no masmorra-cena.js (chefe...) e o que a pessoa digita está no js/online-modos.js (masmLuta).
   Monstros de lenda, imponentes mas sem clima de demônio (24/12, pedido dele). O chefão é sorteado no masmSorteiaChefe, sem repetir na partida.
   Chefão novo: faça uma função que desenha numa grade de lg x ag e ponha na LISTA. boca = 0 fechada, 1 aberta; fase = 0 ou 1 (as duas poses de quando ele está parado);
   Pra ficar no estilo dos outros: corpo com musc() (já faz o fio de sombra), bronze e pedra turquesa (medalhao, pulseira, ombreira), pano VINHO. O acabamento de luz e sombra da beirada é igual pra todos, no fim da tela().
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
    // acabamento igual pra todos os chefões: beirada clara em cima e à esquerda (a luz da tocha), sombra embaixo e à direita, pés mais escuros; depois o contorno
    const d = g.getImageData(0, 0, c.width, c.height), o = new Uint8ClampedArray(d.data), W = c.width, cheio = (x, y) => x >= 0 && y >= 0 && x < W && y < c.height && o[(y * W + x) * 4 + 3] > 0;
    for (let y = 0; y < c.height; y++) for (let x = 0; x < W; x++) if (cheio(x, y)) { const i = (y * W + x) * 4, h = Math.max(0, y / c.height - .55) / .45 + (TRAMA[(y & 3) * 4 + (x & 3)] / 16 - .5) * .22, borda = !cheio(x + 1, y) || !cheio(x, y + 1) ? .56 : !cheio(x + 2, y + 1) || !cheio(x + 1, y + 2) ? .76 : 1, claro = borda === 1 && (!cheio(x - 1, y) || !cheio(x, y - 1)); const f = borda * (1 - Math.max(0, Math.round(h * 4) / 4) * .26); for (let k = 0; k < 3; k++) { let v = o[i + k] * f; if (claro) v += ([255, 226, 176][k] - v) * .24; d.data[i + k] = v; } }
    for (let y = 0; y < c.height; y++) for (let x = 0; x < W; x++) if (!cheio(x, y) && (cheio(x - 1, y) || cheio(x + 1, y) || cheio(x, y - 1) || cheio(x, y + 1))) { const i = (y * W + x) * 4; d.data[i] = 14; d.data[i + 1] = 12; d.data[i + 2] = 18; d.data[i + 3] = 255; }
    g.putImageData(d, 0, 0); return c;
  }

  const OURO = ["#6b4310", "#a8701c", "#dba032", "#ffd257", "#fff0a8"], MARFIM = ["#7a6a55", "#a8967a", "#d2c3a2", "#efe4c8", "#fffaea"];

  const medusa = ({ px, oval, poli, bola, tubo, px2, oval2, bola2, poli2, tubo2, fase }, boca) => {
    const COBRA = ["#12362c", "#1d5a3c", "#2f8349", "#58ad55", "#9ed66a"], BARR = ["#6d6a34", "#a39a4a", "#cfc56c", "#ece59a"], PELE = ["#4d7a63", "#6fa17c", "#98c49a", "#bfe0b4", "#def2cd"], PANO = ["#6f6a86", "#a29dba", "#cdc9dc", "#ebe8f2", "#ffffff"], MANTO = ["#0f3a4d", "#17607a", "#2489a3", "#4db9c9"], K = "#10201c";
    const escama = (t, lado, l, x, y) => Math.abs(lado) > .9 ? ["#0c241d", "#143a2b"] : lado > .5 ? BARR : ((u, v) => (v === 3 && u > 1 && u < 5) || (v === 2 && (u === 1 || u === 5)) ? ["#0d2a22", "#174a32", "#266e3f", "#478f4a"] : v === 0 && u === 3 ? ["#1d5a3c", "#2f8349", "#58ad55", "#9ed66a", "#d6f29a"] : null)((x + (y >> 2 & 1) * 3) % 6, y & 3);
    // cobras do cabelo, de trás pra frente
    const cobra = (x1, y1, x2, y2, x3, y3, r, frente) => { const f = fase ? 1 : -1, w = f * 2.2, T = [frente ? [M + x1 * 1.05, 18 + (y1 - 18) * .55, r + .4] : [M + x1 * .35, 30 + y1 * .1, r + .8], [M + x1, y1, r + .4], [M + x2 + w, y2 - w * .4, r], [M + x3 - w, y3, r - .3]]; tubo(T.map(([x, y, q]) => [x, y, q + .8]), ["#0c241d"]); tubo(T, COBRA, (t, lado, l, x, y) => Math.floor(t * 13) % 3 === 0 ? ["#0f2d25", "#19492f", "#2a6b3d", "#3f8a46"] : null);
      const hx = M + x3 - w, hy = y3, s = x3 < 0 ? -1 : 1; oval(hx + s, hy, r + 2.5, r + 1.5, "#0c241d"); bola(hx + s, hy, r + 1.8, r + .8, COBRA); px(hx + s * 2 - 1, hy - 1, 2, 2, "#ffd257"); px(hx + s * 2, hy - 1, 1, 2, K); if (fase === (Math.abs(x3) & 1)) { px(hx + s * (r + 2), hy + 1, s > 0 ? 4 : 1, 1, "#ff5a6e"); if (s < 0) px(hx - r - 6, hy + 1, 4, 1, "#ff5a6e"); } };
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
    tubo2([[13, 53, 5.8], [24, 60, 5], [30, 70, 4.4], [40, 62, 3.8], [44, 52, 3.4]], ["#24443a"]);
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

  // peças que se repetem nos chefões, pra todos parecerem do mesmo mundo: medalhão, pulseira e ombreira de bronze com pedra turquesa
  const BRONZE = ["#5a3210", "#94591c", "#c98a30", "#efbd58", "#fff0b4"], TURQ = ["#0b4652", "#17808f", "#3bc3cd", "#c4fbf6"], VINHO = ["#430d18", "#6d1623", "#9c2432", "#c93c46", "#ec7470"];
  const medalhao = (D, x, y, r) => { D.musc(x, y, r, r, BRONZE); D.oval(x, y, r * .72, r * .72, BRONZE[0]); D.bola(x, y, r * .56, r * .56, TURQ); };
  const pulseira = (D, x, y, l, h, pedra) => { D.px(x - l / 2 - .8, y - h / 2 - .8, l + 1.6, h + 1.6, "#2e180e"); D.px(x - l / 2, y - h / 2, l, h, BRONZE[2]); D.px(x - l / 2, y - h / 2, l, 1.4, BRONZE[4]); D.px(x - l / 2, y + h / 2 - 1.4, l, 1.4, BRONZE[1]); D.px(x - l / 2, y - h / 2, l * .22, h, BRONZE[3]); if (pedra) { D.oval(x, y, h * .42, h * .42, BRONZE[0]); D.bola(x, y, h * .32, h * .32, TURQ); } };
  const ombreira = (D, x, y, a, b) => { D.musc(x, y + b * .5, a * 1.08, b * .9, BRONZE); D.musc(x, y, a, b, BRONZE); D.oval(x, y, a * .55, b * .5, BRONZE[1]); D.oval(x - .5, y - .5, a * .44, b * .38, BRONZE[3]); for (let i = -2; i <= 2; i++) D.oval(x + i * a * .36, y + b * 1.02 - i * i * .5, 1.2, 1.2, BRONZE[4]); };

  // casco fendido com pelo em volta: usado pelo Minotauro e pelo Krampus. x a partir do meio, dos dois lados
  function cascos(D, x, y, R) {
    [1, -1].forEach(s => { const c = M + s * x; D.poli([[c - 8, y], [c + 8, y], [c + 10.5, y + 10], [c - 10.5, y + 10]], "#17110f"); D.poli([[c - 7, y + 1], [c - 1, y + 1], [c - 1.2, y + 9], [c - 9, y + 9]], "#4a3b34"); D.poli([[c + 1, y + 1], [c + 7, y + 1], [c + 9, y + 9], [c + 1.2, y + 9]], "#382b26"); D.poli([[c - 6.4, y + 1], [c - 4, y + 1], [c - 5.4, y + 8], [c - 8, y + 8]], "#8b7768"); D.px(c + 3, y + 2, 1, 5, "#5f4e44"); D.px(c - 9.5, y + 9, 19, 1, "#6d5a4d");
      for (let i = 0; i < 9; i++) D.poli([[c - 9 + i * 2, y - 6], [c - 6 + i * 2, y - 6], [c - 9.5 + i * 2.3, y + 2 + (i % 3) * 1.4]], R[(i * 2 + 1) % 4]); });
  }

  const minotauro = D => { const { px, oval, poli, bola, tubo, px2, oval2, bola2, poli2, tubo2, musc, musc2, pelo, fase, boca } = D;
    const PELO = ["#2a1711", "#46291b", "#6b4129", "#8f5d39", "#b5814f", "#d3a56e"], CRINA = ["#160c0a", "#2a1914", "#472c20", "#694532", "#8a6046"], COURO = ["#2e180e", "#54301b", "#7d4a27", "#a86b37", "#cf9554"], ACO = ["#323c4a", "#5a687c", "#8c9cb0", "#bfcddb", "#f4f8fc"], PANO = ["#430d18", "#6d1623", "#9c2432", "#c93c46", "#ec7470"], K = "#120a08", r = fase ? .8 : 0;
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
  /* ----- 24/12 (pedido do quito): mais monstros de lenda. Gregos: Ciclope e Centímano. Do Japão (yokai): Kitsune e Kappa. ----- */
  const ciclope = D => { const { px, oval, poli, bola, tubo, px2, oval2, poli2, tubo2, musc, musc2, pelo, fase, boca } = D;
    const P = ["#3d2a2c", "#6a4440", "#966252", "#bd8468", "#dcab86", "#f2d0a8"], CAB = ["#1d1210", "#38221a", "#5a3826", "#7c5236"], PELE = ["#33231a", "#5c4029", "#8a633c", "#b48a58", "#d9b680"], PAU = ["#2b1a10", "#4c301b", "#74502c", "#9c7443", "#c39c63"], ACO = ["#3a4452", "#66758a", "#9fb0c2", "#e2ebf2"], K = "#150c0b", r = fase ? .8 : 0;
    // clava com pregos, erguida no ombro
    tubo([[M + 51, 112, 4.4], [M + 55, 92, 4], [M + 61, 68, 5.4], [M + 66, 44, 9], [M + 68, 20, 13], [M + 66, 6, 10]], PAU, (t, l) => Math.floor(t * 22) % 7 === 0 && l > -.2 ? ["#1f120b", "#38210f", "#55391d"] : null); [[57, 14], [74, 10], [62, 28], [78, 26], [66, 40], [70, 0]].forEach(([x, y], i) => { oval(M + x, y, 2.6, 2.6, ACO[0]); oval(M + x - .4, y - .4, 1.8, 1.8, ACO[2]); px(M + x - 1, y - 1, 1, 1, ACO[3]); }); for (let i = 0; i < 5; i++) px(M + 52 + i * 1.6, 88 - i * 4, 9, 1.6, PELE[i % 2 ? 1 : 3]);
    // pernas, pés descalços
    tubo2([[13, 108, 13.5], [18, 124, 12], [20, 138, 9.4], [21, 150, 8]], P); musc2(19, 134, 7, 5, P); [-1, 1].forEach(s => { musc(M + s * 24, 155, 13, 6.6, P); for (let i = 0; i < 5; i++) { musc(M + s * (15 + i * 4.6), 158 - (i > 3 ? 1 : 0), 2.8 - i * .1, 2.8, P); px(M + s * (15 + i * 4.6) - 1, 158, 2, 1.4, "#f6e2c0"); } for (let i = 0; i < 4; i++) { px(M + s * 20.5 - 8.4, 141 + i * 2.6, 17, 1.3, PELE[i & 1 ? 1 : 2]); } });
    // tronco e barriga
    musc(M, 88, 30, 27, P); musc(M, 66, 35, 19, P); musc2(15, 67 - r, 16, 12, P); musc(M, 91, 21, 17, P); oval(M, 96, 2, 2.6, P[1]); pelo(M, 70, 12, 9, CAB, 80, 4, 141); [[-9, 80], [9, 80]].forEach(([x, y]) => px(M + x - 5, y, 10, 1, P[1]));
    // pele de bicho: saia e alça num ombro só
    poli([[M - 33, 56], [M - 19, 49], [M + 22, 98], [M + 8, 102]], PELE[1]); poli([[M - 30, 56], [M - 20, 51], [M + 19, 97], [M + 9, 100]], PELE[3]); pelo(M - 6, 77, 15, 17, PELE, 120, 4, 142);
    poli([[M - 30, 99], [M + 30, 99], [M + 35, 128], [M + 25, 123], [M + 18, 132], [M + 8, 125], [M - 2, 134], [M - 12, 125], [M - 21, 132], [M - 27, 123], [M - 36, 127]], PELE[1]); poli([[M - 28, 101], [M + 28, 101], [M + 32, 123], [M + 24, 119], [M + 17, 128], [M + 8, 121], [M - 2, 130], [M - 12, 121], [M - 20, 128], [M - 26, 119], [M - 33, 122]], PELE[2]); pelo(M, 111, 27, 11, PELE, 260, 6, 143); [[-20, 110], [-6, 116], [10, 109], [22, 114], [2, 107], [-13, 121]].forEach(([x, y]) => { oval(M + x, y, 2.8, 2, PELE[0]); oval(M + x, y, 1.3, .9, PELE[2]); });
    poli([[M - 31, 97], [M + 31, 97], [M + 31, 104], [M - 31, 104]], PAU[0]); poli([[M - 30, 98], [M + 30, 98], [M + 30, 102.6], [M - 30, 102.6]], PAU[2]); px(M - 30, 98, 60, 1, PAU[4]); musc(M, 101, 7.4, 6.4, MARFIM); oval2(2.6, 100, 1.7, 1.9, K); px(M - .6, 103, 1.4, 1.6, K); for (let i = -2; i <= 2; i++) px(M + i * 1.8 - .5, 105.6, 1, 1.6, MARFIM[1]);   // caveirinha na fivela
    [-1, 1].forEach(s => { for (let i = 0; i < 6; i++) { const x = M + s * (4 + i * 5.4), y = 104 + (i % 2); poli([[x - 2.4, y], [x + 2.4, y], [x + s * 1.4 + 2.2, y + 14], [x + s * 1.4, y + 17], [x + s * 1.4 - 2.2, y + 14]], PAU[0]); poli([[x - 1.8, y], [x + 1.8, y], [x + s * 1.4 + 1.6, y + 13.4], [x + s * 1.4, y + 15.6], [x + s * 1.4 - 1.6, y + 13.4]], VINHO[2]); px(x - 1.6, y, 1, 13, VINHO[4]); oval(x + s * 1.2, y + 12, 1.2, 1.2, BRONZE[3]); } });
    // braços: um segura a clava, o outro de punho fechado
    tubo([[M - 34, 62, 13], [M - 48, 80, 11.6], [M - 50, 98, 9]], P); musc(M - 45, 76, 9.6, 11, P); tubo([[M + 34, 62, 13], [M + 50, 78, 11.4], [M + 53, 90, 8.6]], P); musc(M + 47, 75, 9.4, 11, P);
    pulseira(D, M - 50, 97, 19, 10, true); pulseira(D, M + 53, 86, 19, 10, true); ombreira(D, M - 36, 57, 15, 9.4); medalhao(D, M + 1, 78, 6.4);
    musc(M - 50, 111, 10.4, 9.4, P); for (let i = 0; i < 4; i++) musc(M - 57 + i * 4.6, 115.6, 2.7, 5, P); musc(M + 54, 99, 9.4, 8, P); for (let i = 0; i < 4; i++) musc(M + 48 + i * 4, 100 - i * .8, 2.4, 5, P);
    // pescoço, orelhas, cabeça
    musc(M, 50, 15, 9, P); musc2(21, 33, 6, 7.4, P); oval2(21.6, 33.4, 3, 4.4, P[1]); musc(M, 30, 22, 23, P); pelo(M, 9, 15, 4, CAB, 90, 6, 144); for (let i = 0; i < 13; i++) poli([[M - 19 + i * 3, 12 - (6 - Math.abs(i - 6)) * .8], [M - 15 + i * 3, 12 - (6 - Math.abs(i - 6)) * .8], [M - 19 + i * 3.3 + (i % 3), 2 - (i % 2) * 4 + Math.abs(i - 6) * .9]], CAB[1 + i % 3]); tubo([[M, 11, 4], [M, 2, 3.4]], MARFIM); tubo([[M, 2, 3.2], [M, -4, 1.4]], ["#4b4038", "#74675a", "#a08f78"]);   // chifrinho no meio
    // o olho
    oval(M, 25.8, 15, 11.6, P[0]); bola(M, 26, 13.6, 10.2, ["#b39a8c", "#dcc6ae", "#f6ead2", "#fffaf0"]); bola(M + (fase ? 1 : -1), 26, 8, 8.4, ["#0d4a5a", "#1b7d8c", "#3fb8b4", "#a6ecd2"]); oval(M + (fase ? 1 : -1), 26, 3.4, 3.8, K); oval(M - 3 + (fase ? 1 : -1), 23, 2, 1.8, "#ffffff"); [[-12, 25], [10, 29], [-10.4, 30]].forEach(([x, y]) => px(M + x, y, 2.4, .8, "#d98a7a"));
    poli([[M - 18, 22], [M - 9, 12], [M, 15.4], [M + 9, 12], [M + 18, 22], [M + 14, 23.4], [M + 6, 18], [M, 20], [M - 6, 18], [M - 14, 23.4]], CAB[0]); poli([[M - 15.6, 20.4], [M - 8.4, 13.4], [M, 16.6], [M + 8.4, 13.4], [M + 15.6, 20.4], [M + 6, 16.4], [M, 18.4], [M - 6, 16.4]], CAB[2]);
    // nariz, boca e barba
    const q = boca ? 6 : 0; pelo(M, 47, 17, 6, CAB, 80, 7, 145); for (let i = 0; i < 17; i++) poli([[M - 19 + i * 2.2, 41 + (8 - Math.abs(i - 8)) * .6 + q * .5], [M - 15 + i * 2.2, 41 + (8 - Math.abs(i - 8)) * .6 + q * .5], [M - 16 + i * 1.95, 52 + q + (8 - Math.abs(i - 8)) * 1.3]], CAB[1 + (i * 2) % 3]);
    oval(M, 44 + q * .5, 9.6, 2.6 + q * .75, K); if (boca) { oval(M, 49, 6.6, 3.4, "#c04a58"); oval(M - 1, 48.4, 4, 1.6, "#ea8b90"); } for (let i = -3; i <= 3; i++) if (i !== 1) px(M + i * 2.5 - 1, 42.4, 2, 2.4, MARFIM[4]); px2(5, 44 + q * 1.1, 2.2, 3, MARFIM[4]); musc(M, 37.6, 5.6, 4.2, P); oval2(2.6, 39, 1.5, 1.1, P[0]);
  };

  // CENTÍMANO (hecatônquiro): dezenas de braços saindo dos lados e um cacho de cabecinhas no lugar da cabeça (24/12: mais bizarro, pedido do quito)
  const centimano = D => { const { px, oval, poli, bola, tubo, px2, oval2, poli2, tubo2, musc, musc2, pelo, fase, boca } = D;
    const P = ["#4a1c24", "#86393c", "#bf5f56", "#e58673", "#f7ae96", "#ffd9c4"], F = [["#26101a", "#421b26", "#632c33", "#854142"], ["#34141e", "#5e2830", "#8a4341", "#b26053", "#cf7f6b"]], B = ["#4f2b10", "#87531c", "#c08530", "#ecb955", "#fff0b0"], PANO = VINHO, K = "#0b111c", w = fase ? 1 : -1;
    // punho fechado, de frente: os quatro dedos dobrados e o polegar por cima
    const punho = (x, y, e, R, s) => { musc(x, y, 6 * e, 5.6 * e, R); for (let i = 0; i < 4; i++) { oval(x + (-4.2 + i * 2.8) * e, y - 2.2 * e, 1.7 * e, 3 * e, R[0]); bola(x + (-4.2 + i * 2.8) * e, y - 2.6 * e, 1.4 * e, 2.7 * e, R); } tubo([[x + s * 4.6 * e, y + 2.6 * e, 1.7 * e], [x - s * 1.6 * e, y + 1.6 * e, 1.5 * e]], R); };
    const aberta = (x, y, a, e, R) => { bola(x, y, 4.8 * e, 4.6 * e, R); for (let i = -1; i <= 2; i++) { const b = a + (i - .5) * .42, c = Math.cos(b), t = Math.sin(b); tubo([[x + c * 3 * e, y + t * 3 * e, 1.7 * e], [x + c * 9 * e, y + t * 9 * e, 1.2 * e]], R); } tubo([[x + Math.cos(a - 1.5) * 2 * e, y + Math.sin(a - 1.5) * 2 * e, 1.6 * e], [x + Math.cos(a - 1.1) * 7 * e, y + Math.sin(a - 1.1) * 7 * e, 1.2 * e]], R); };
    // um braço dobrado: ombro, cotovelo, mão. O bíceps e o antebraço são gomos à parte, pra cada braço se separar do vizinho
    const braco = (s, x0, y0, x1, y1, x2, y2, e, R, tipo) => { const X = v => M + s * v; tubo([[X(x0), y0, 7.6 * e], [X((x0 + x1) / 2), (y0 + y1) / 2 - 1, 8.6 * e], [X(x1), y1, 6.4 * e]], [R[0]]); tubo([[X(x0), y0, 6.6 * e], [X((x0 + x1) / 2), (y0 + y1) / 2 - 1, 7.7 * e], [X(x1), y1, 5.4 * e]], R); tubo([[X(x1), y1, 6.8 * e], [X((x1 * 2 + x2) / 3), (y1 * 2 + y2) / 3, 7 * e], [X(x2), y2, 4.6 * e]], [R[0]]); tubo([[X(x1), y1, 5.8 * e], [X((x1 * 2 + x2) / 3), (y1 * 2 + y2) / 3, 6.1 * e], [X(x2), y2, 3.7 * e]], R);
      if (e > .9) { musc(X((x0 + x1 * 1.2) / 2.2), (y0 + y1) / 2 + .5, 8 * e, 7.4 * e, R); musc(X((x1 * 2.4 + x2) / 3.4), (y1 * 2.4 + y2) / 3.4 - 1, 8.4 * e, 6.6 * e, R); }
      const a = Math.atan2(y2 - y1, s * (x2 - x1)); if (tipo === 1) aberta(X(x2) + Math.cos(a) * 3 * e, y2 + Math.sin(a) * 3 * e, a, e, R); else punho(X(x2) + Math.cos(a) * 4 * e, y2 + Math.sin(a) * 4 * e, e * 1.05, R, s); };
    // três fileiras de braços de cada lado, de trás pra frente; cada um balança um tiquinho pra um lado
    [-1, 1].forEach((s, l) => {
      for (let i = 0; i < 9; i++) { const y = 24 + i * 12, v = w * (i % 2 ? 1 : -1); braco(s, 22, 58 + i * 5, 58 + (i % 3) * 4, y + 12, 82 + ((i * 5 + l * 2) % 4) * 4, y - 8 + v, .72, F[0], (i + l) % 3 === 0 ? 1 : 0); }
      for (let i = 0; i < 8; i++) { const y = 36 + i * 11.6, v = w * (i % 2 ? -1 : 1); braco(s, 24, 62 + i * 5, 54 + ((i + l) % 2) * 5, y + 16, 78 + ((i * 3 + l) % 4) * 4, y + 3 + v, .84, F[1], (i + l) % 4 === 1 ? 1 : 0); }
      for (let i = 0; i < 5; i++) { const y = 62 + i * 14.4, v = w * (i % 2 ? 1 : -1); braco(s, 24, 72 + i * 7, 47 + (i % 2) * 4, y + 19, 71 + ((i * 2 + l) % 3) * 4, y + 9 + v, .98, P, (i + l) % 4 === 2 ? 1 : 0); } });
    // pernas grossas, pés descalços
    tubo2([[15, 116, 16], [21, 133, 14.4], [23, 146, 10.6], [24, 158, 9]], P); musc2(22, 129, 9, 11, P); musc2(23, 143, 7, 5, P); [-1, 1].forEach(s => { musc(M + s * 27, 164, 14, 6.4, P); for (let i = 0; i < 5; i++) { musc(M + s * (17 + i * 5), 167 - (i > 3 ? 1 : 0), 3 - i * .1, 2.8, P); px(M + s * (17 + i * 5) - 1, 166.6, 2, 1.2, "#fff0e4"); } for (let i = 0; i < 2; i++) { px(M + s * 24 - 9.6, 153 + i * 4, 19, 2, B[0]); px(M + s * 24 - 9.6, 153 + i * 4, 19, 1, B[2 + i]); } });
    // tronco: peito, barriga em gomos, cicatrizes
    musc(M, 96, 30, 30, P); musc(M, 72, 39, 20, P); [90, 99, 108].forEach(y => musc2(7.4, y, 7.4, 4.8, P)); musc2(22, 97, 6, 10, P); musc2(17, 73 + (fase ? -.8 : 0), 18, 13, P); px(M - .7, 62, 1.4, 50, P[1]); oval2(23, 78, 2.2, 1.7, P[1]); oval(M, 114, 1.6, 2, P[0]);
    [[-24, 66, 9, 4], [12, 70, 8, -3], [-12, 95, 6, 3], [20, 92, 7, 5]].forEach(([x, y, c, d]) => { for (let i = 0; i <= c; i++) px(M + x + i, y + d * i / c, 1, 1, "#a63a44"); [.25, .55, .85].forEach(t => px(M + x + c * t, y + d * t - 1.4, 1, 3.4, "#7d2733")); });
    // tanga de pano rasgado, com cinto de bronze
    poli([[M - 32, 113], [M + 32, 113], [M + 37, 132], [M + 27, 129], [M + 21, 138], [M + 10, 133], [M + 3, 149], [M - 6, 143], [M - 12, 134], [M - 21, 139], [M - 27, 129], [M - 37, 133]], PANO[0]); poli([[M - 30, 115], [M + 30, 115], [M + 34, 129], [M + 26, 126], [M + 20, 134], [M + 9, 130], [M + 2, 145], [M - 5, 140], [M - 12, 131], [M - 20, 135], [M - 26, 126], [M - 34, 129]], PANO[2]); for (let i = -7; i <= 7; i++) poli([[M + i * 4, 116], [M + i * 4 + 1.6, 116], [M + i * 4.5 + 1.4, 127 + (i & 1) * 4], [M + i * 4.5, 129 + (i & 1) * 4]], PANO[i & 1 ? 1 : 4]);
    for (let i = -16; i <= 16; i++) { const y = 113 + (1 - (i / 16) ** 2) * 3; px(M + i * 2, y - 3, 2.2, 6.4, B[0]); px(M + i * 2, y - 2.2, 2.2, 4.6, i % 3 ? B[2] : B[3]); px(M + i * 2, y - 2.2, 2.2, 1, B[4]); } medalhao(D, M, 116, 7.4);
    // os dois braços gigantes, erguidos, com o muque estufado
    [-1, 1].forEach(s => { const X = v => M + s * v, v = w * s * .8; tubo([[X(33), 64, 15], [X(52), 56, 15], [X(69), 47, 11]], [P[0]]); tubo([[X(33), 64, 14], [X(52), 56, 14], [X(69), 47, 10]], P); musc(X(51), 49, 13, 11, P); musc(X(35), 62, 12, 12, P); tubo([[X(69), 48, 11.6], [X(67), 30, 12], [X(60), 11 + v, 7.6]], [P[0]]); tubo([[X(69), 48, 10.6], [X(67), 30, 11], [X(60), 11 + v, 6.6]], P); musc(X(71), 30, 6, 11, P); pulseira(D, X(60), 15 + v, 16.4, 7, true); punho(X(58), 1 + v, 1.8, P, s); [[44, 46], [47, 51], [58, 45]].forEach(([a, b]) => px(X(a) - 2, b, 5, .8, P[2])); });
    // pescoço largo e o cacho de cabeças: de trás pra frente, de cima pra baixo, cada uma com a sua cara
    musc(M, 56, 23, 11, P); const PELES = [P, P, ["#43181f", "#773136", "#ad534c", "#d67765", "#ec9c86", "#fbcab3"]], TUFO = [["#241318", "#573039"], ["#3a1d1a", "#7a4534"], ["#6b5a58", "#d2c2b8"]];
    const cab = (x, y, e, n) => { const R = PELES[n % 3], T = TUFO[(n * 7 + 1) % 3], jeito = (n * 5 + 2) % 6, ab = boca ? 1 : jeito === 1 ? .4 : 0, ol = ((n * 3) % 3 - 1) * .7 + (fase && n % 2 ? .7 : 0), t = (n % 2 ? 1 : -1) * (fase ? .5 : 0); y += t;
      oval(x, y + .4, 6.4 * e, 7.6 * e, K); oval(x - 5.8 * e, y + .6, 1.6 * e, 2 * e, R[1]); oval(x + 5.8 * e, y + .6, 1.6 * e, 2 * e, R[1]); bola(x, y, 5.6 * e, 6.8 * e, R);
      if (jeito === 0 || jeito === 3) { oval(x, y - 5 * e, 4.8 * e, 2.4 * e, T[0]); oval(x - 1 * e, y - 5.6 * e, 3 * e, 1.2 * e, T[1]); } if (jeito === 2) { tubo([[x, y - 6 * e, 1.4 * e], [x + 1.6 * e, y - 9.6 * e, .9 * e]], T); }
      if (jeito === 3 || jeito === 5) { for (let i = -2; i <= 2; i++) poli([[x + (i * 1.9 - 1.3) * e, y + 3.6 * e], [x + (i * 1.9 + 1.3) * e, y + 3.6 * e], [x + i * 1.5 * e, y + (10 - Math.abs(i)) * e]], T[i & 1]); }
      [-1, 1].forEach(s => { const gr = 1; oval(x + s * 2.3 * e, y - .8 * e, 1.95 * e * gr, 1.75 * e * gr, K); oval(x + s * 2.3 * e, y - .8 * e, 1.5 * e * gr, 1.35 * e * gr, "#fff3cf"); px(x + s * 2.3 * e - .6 + ol, y - 1.4 * e, 1.2, 1.5 * e, K); });
      if (jeito % 2) poli2 && [-1, 1].forEach(s => poli([[x + s * .5 * e, y - 1.9 * e], [x + s * 4.6 * e, y - 4 * e], [x + s * 4.6 * e, y - 2.7 * e], [x + s * .7 * e, y - .9 * e]], T[0])); px(x - .7 * e, y + .3 * e, 1.5 * e, 1.7 * e, R[4]); px(x - 1 * e, y + 1.9 * e, 2 * e, .8, R[1]);
      oval(x, y + (3.9 + ab * .7) * e, 2.7 * e, (.75 + ab * 1.6) * e, K); if (ab) { px(x - 1.8 * e, y + 3 * e, 3.6 * e, .9 * e, "#f6efd8"); } else if (jeito !== 5) px(x - 1.6 * e, y + 3.5 * e, 3.2 * e, .8, "#f6efd8"); };
    let n = 0; [[4, 3, 12.6], [17, 4, 13], [31, 5, 12.8], [45, 4, 13.4]].forEach(([y, q, dx]) => { for (let i = 0; i < q; i++) { const o = i - (q - 1) / 2; cab(M + o * dx, y + Math.abs(o) * 1.8, 1.26, n++); } }); [[-28, 22], [28, 23], [-20, 9], [20, 8]].forEach(([x, y]) => cab(M + x, y, 1, n++));
    cab(M - 6.4, 53, 1.14, 9); cab(M + 7, 54, 1.14, 12); cab(M, 33, 1.72, 7);
  };

  // KITSUNE: a raposa branca de nove caudas, guardiã de templo, com fogo azul (kitsune-bi), corda sagrada e joias de bronze
  const kitsune = D => { const { px, oval, poli, bola, tubo, px2, oval2, poli2, tubo2, musc, musc2, pelo, fase, boca } = D;
    const P = ["#4d5272", "#7f86a6", "#b0b6cc", "#d6d8e2", "#efece8", "#fffdf6"], S = ["#3b4060", "#5f6789", "#8b93b2", "#b3b9ce", "#d3d6e0"], AZ = ["#16306e", "#2456a6", "#3f8fd0", "#7fcbe8", "#c8f2f8"], V = VINHO, FOGO = ["#1d3fa8", "#2f7fe0", "#59c3f5", "#c5f4ff"], K = "#141222", w = fase ? 1.6 : -1.6;
    // nove caudas em leque, uma separada da outra, com a ponta azul em mechas
    [-4, 4, -3, 3, -2, 2, -1, 1, 0].forEach((i, n) => { const a = i * .37, x = Math.sin(a), y = -Math.cos(a), L = 86 - Math.abs(i) * 1.5, d = w * (i % 2 ? 1 : -1), R = Math.abs(i) % 2 ? S : P, cu = i * 2.4, T = [[M + x * 12, 116, 5], [M + x * L * .42 + cu, 116 + y * L * .42, 10], [M + x * L * .76 + cu + d, 114 + y * L * .82, 12.4], [M + x * L * .97 + i + d * 1.6, 110 + y * L * 1.08, 7], [M + x * L * 1.03 - i * .8 + d * 2.4, 106 + y * L * 1.23, 1]];
      tubo(T.map(([p, q, r]) => [p, q, r + 1.3]), ["#23263f"]); tubo(T, R, (t, lado) => t > .7 + Math.abs(Math.sin(lado * 7)) * .09 ? AZ : null); for (let k = 0; k < 4; k++) { const c = (k - 1.5) * 4.4, ux = M + x * L * .5 + cu - y * c, uy = 116 + y * L * .5 + x * c; for (let t = 0; t < 1; t += .05) px(ux + x * t * 24, uy + y * t * 24, 1, 1, R[k % 2 ? 1 : R.length - 1]); } });
    // fogos azuis flutuando
    [[-68, 134, 1], [68, 132, 1]].forEach(([x, y, e], i) => { const Y = y + w * (i ? 1 : -1); [[0, 9, 10], [1, 7, 7.6], [2, 5, 5.2], [3, 2.8, 3]].forEach(([c, a, b]) => { oval(M + x, Y + 2, a * e * .8, b * e * .72, FOGO[c]); poli([[M + x - a * e * .72, Y + 1], [M + x + a * e * .72, Y + 1], [M + x + w * .8, Y - b * e * 1.7]], FOGO[c]); }); });
    // corpo sentado: ancas, tronco e patas firmes
    musc2(24, 133, 17, 20, P); musc2(30, 152, 13, 6.4, P); [-1, 1].forEach(s => { pelo(M + s * 26, 130, 11, 12, P, 70, 5, 171 + s); for (let i = 0; i < 3; i++) px(M + s * (28 + i * 4.4), 152, 1, 5, P[0]); });
    musc(M, 116, 24, 34, P); tubo2([[13, 112, 11], [13, 134, 8.4], [12, 149, 7.4]], [P[0]]); tubo2([[13, 112, 10], [13, 134, 7.6], [12, 149, 6.6]], P); musc2(12.6, 153.4, 9.6, 6, P); [-1, 1].forEach(s => { for (let i = -1; i <= 1; i++) { px(M + s * 12.6 + i * 4.4 - .5, 153.4, 1, 4.8, P[0]); poli([[M + s * 12.6 + i * 4.4 - 1.4, 157], [M + s * 12.6 + i * 4.4 + 1.4, 157], [M + s * 12.6 + i * 4.4, 160.4]], K); } pulseira(D, M + s * 12.6, 141, 16, 6.4, true); });
    // juba do peito, em camadas de mechas
    [[121, 12, 4], [110, 17, 5], [99, 21, 6]].forEach(([y, l, n]) => { for (let k = 0; k < n; k++) { const t = k / (n - 1) * 2 - 1, X = M + t * l, h = 21 - t * t * 6, c = X - t * 3, L = t < -.3 ? 5 : t < .4 ? 4 : 3; poli([[X - 6, y - 6], [X + 6, y - 6], [X + 4.4, y + h * .45], [c, y + h], [X - 4.4, y + h * .45]], P[1]); poli([[X - 5.4, y - 6], [X + 5.2, y - 6], [X + 3.4, y + h * .42], [c, y + h - 2], [X - 3.8, y + h * .42]], P[L]); poli([[X + 1.4, y - 6], [X + 5.2, y - 6], [X + 3.4, y + h * .42], [c, y + h - 2]], P[L - 1]); } });
    // corda sagrada e o medalhão
    for (let i = 0; i <= 30; i++) { const a = Math.PI * i / 30, x = M + Math.cos(a) * 24, y = 88 + Math.sin(a) * 12; oval(x, y, 3.8, 3.6, V[0]); oval(x - .3, y - .4, 3, 2.8, V[1 + i % 3]); } medalhao(D, M, 102, 7.6);
    // orelhas altas com argola
    [-1, 1].forEach(s => { const m = s * w > 0 ? 1 : 0; poli([[M + s * 5, 50], [M + s * 27, 58], [M + s * 29, 16 + m]], P[0]); poli([[M + s * 6.4, 50], [M + s * 25.4, 56], [M + s * 28, 20 + m]], P[s < 0 ? 4 : 3]); poli([[M + s * 12, 50], [M + s * 22.6, 54], [M + s * 26, 29 + m]], V[1]); poli([[M + s * 15, 50], [M + s * 21, 53], [M + s * 24.8, 35 + m]], V[3]); poli([[M + s * 24.4, 34], [M + s * 28.4, 36], [M + s * 28.6, 17 + m]], AZ[2]); });
    // cabeça: testa, bochechas em mechas e focinho fino
    [-1, 1].forEach(s => { for (let i = 0; i < 5; i++) { poli([[M + s * 14, 60 + i * 3], [M + s * 20, 70 + i * 3.6], [M + s * (36 - i * 3.6), 72 + i * 5]], P[0]); poli([[M + s * 14, 61 + i * 3], [M + s * 19, 69 + i * 3.6], [M + s * (34 - i * 3.6), 71.4 + i * 5]], P[(s < 0 ? 4 : 2) - (i & 1)]); } }); musc(M, 63, 25, 19, P); pelo(M, 53, 12, 5, P, 40, 4, 174);
    const q = boca ? 6 : 0; if (boca) { musc(M, 89.6, 7.6, 4.6, P); oval(M, 85.4, 8.6, 6.6, K); oval(M, 88.6, 5.6, 3, "#c23c52"); oval(M - .8, 88, 3.4, 1.4, "#f0909a"); } else musc(M, 83.4, 7.6, 4, P);
    musc(M, 75.4, 12, 7.6, P); tubo([[M, 60, 7.6], [M, 70, 7], [M, 76, 6.4]], P); oval(M, 74.4, 4.2, 2.8, K); px(M - 2.4, 72.8, 2.2, 1, "#8f88a8"); if (boca) { poli2([[3.6, 80.6], [7.4, 79.8], [5.8, 87]], "#ffffff"); poli2([[3, 90.8], [5.4, 90.8], [4.4, 87]], "#ffffff"); } else { px(M - .5, 77, 1, 3.4, P[0]); poli2([[0, 80.4], [6, 81.6], [11.4, 78.4], [11.6, 80], [6, 83.4], [0, 82]], K); poli2([[5.4, 82], [8.2, 81.4], [7, 86]], "#ffffff"); }
    // olhos dourados, sérios, e as pinturas vermelhas de templo
    poli2([[4.6, 65.4], [9, 60], [21, 55.6], [18, 63.6], [10, 67.4]], K); poli2([[6.6, 65], [10, 61.6], [18, 58.4], [15.6, 63.2], [10, 66]], "#ffe58a"); oval2(11.6, 62.8, 2.8, 2.9, "#d9861c"); px2(11, 60, 1.4, 5.4, K); px2(9.2, 60.8, 1.4, 1.3, "#ffffff"); poli2([[4, 61.4], [9, 56.6], [21, 51.4], [22, 54], [9.6, 59.4]], P[0]); poli2([[5.4, 60.4], [9.4, 56.8], [20.4, 52.4], [20.8, 53.4], [9.6, 58.4]], P[4]);
    poli2([[17.6, 66], [25, 60], [25.6, 62], [19, 68.4]], V[2]); poli2([[18, 70.4], [25, 66.4], [25, 68.4], [19, 72.4]], V[2]); poli([[M, 43], [M + 3.8, 50], [M, 57.4], [M - 3.8, 50]], V[1]); poli([[M, 45], [M + 2.4, 50], [M, 55], [M - 2.4, 50]], V[3]); poli2([[5, 50], [8, 45.6], [9.6, 47], [7, 51.4]], V[2]);
  };

  // KAPPA: o yokai dos rios, com água no prato da cabeça, casco de tartaruga e pepinos (que ele adora)
  const kappa = D => { const { px, oval, poli, bola, tubo, px2, oval2, poli2, tubo2, musc, musc2, pelo, fase, boca } = D;
    const P = ["#123a34", "#1f5c48", "#35825a", "#59a866", "#8fcf7a", "#c9ee9c"], B = ["#8a7a42", "#b9a65c", "#dccd86", "#f3ebb8"], C = ["#2a1c14", "#4b3322", "#735233", "#9c7646", "#c7a266"], CAB = ["#0f1518", "#1e2a2e", "#33454a", "#4f666a"], AG = ["#1c5f8c", "#3696c2", "#73cde6", "#d6f7ff"], BICO = ["#7a4a14", "#b5781f", "#e3ac3c", "#ffdc80"], K = "#0c1614", w = fase ? 1 : -1;
    const esc = (t, l, z, x, y) => ((x + (y >> 1) * 3) % 7 === 0 && y % 2 ? ["#0e2f2b", "#184b3c", "#2a6b4b", "#478c56"] : null);
    // casco atrás
    musc(M, 86, 47, 48, C); [[0, 56, 15], [-27, 66, 14], [27, 66, 14], [-36, 92, 13], [36, 92, 13], [-26, 116, 13], [26, 116, 13]].forEach(([x, y, r]) => { poli([0, 1, 2, 3, 4, 5].map(i => [M + x + Math.cos(i * 1.047) * r, y + Math.sin(i * 1.047) * r]), C[0]); poli([0, 1, 2, 3, 4, 5].map(i => [M + x + Math.cos(i * 1.047) * (r - 1.6), y + Math.sin(i * 1.047) * (r - 1.6)]), C[2]); poli([0, 1, 2, 3, 4, 5].map(i => [M + x - 1 + Math.cos(i * 1.047) * (r - 5), y - 1 + Math.sin(i * 1.047) * (r - 5)]), C[3]); px(M + x - r * .45, y - r * .6, r * .7, 1.2, C[4]); });
    // pernas e pés de pato
    tubo2([[15, 122, 12], [20, 136, 9.6], [19, 150, 7]], P, esc); musc2(20, 136, 6.6, 5.4, P); [-1, 1].forEach(s => { const x = M + s * 24; poli([[x - 6, 150], [x + 6, 150], [x + 17, 161], [x + 6, 159], [x, 163], [x - 7, 159], [x - 16, 161]], P[1]); poli([[x - 5, 151], [x + 5, 151], [x + 13, 159], [x + 5, 157], [x, 161], [x - 6, 157], [x - 12, 159]], P[3]); [-13, 0, 14].forEach(k => { tubo([[x + k * .2, 151, 2], [x + k, 160, 1.5]], P); poli([[x + k - 1.6, 160], [x + k + 1.6, 160], [x + k * 1.1, 164]], MARFIM[3]); }); });
    // barriga em placas
    musc(M, 100, 29, 31, P); musc(M, 101, 21, 27, B); for (let i = 0; i < 5; i++) { const y = 82 + i * 9, l = 20 * Math.sqrt(Math.max(0, 1 - ((y - 101) / 27) ** 2)); px(M - l, y, l * 2, 1.2, B[0]); px(M - l + 1, y + 1.2, l * 1.3, 1, B[3]); } px(M - .6, 77, 1.2, 48, B[0]);
    // cinto de palha com cabaça e pepino
    for (let i = -14; i <= 14; i++) { const y = 116 + (1 - (i / 14) ** 2) * 5; px(M + i * 2.1, y - 2.4, 2.4, 5, C[0]); px(M + i * 2.1, y - 1.8, 2.4, 3.8, i % 2 ? "#c9a85a" : "#e6cb80"); } for (let i = -5; i <= 5; i++) poli([[M + i * 4.6 - 2, 122], [M + i * 4.6 + 2, 122], [M + i * 5.2 + (i % 2), 134 + (i & 1) * 3]], i & 1 ? "#a88a45" : "#dcc077"); tubo([[M + 25, 118, 2.4], [M + 27, 126, 5], [M + 28, 136, 7]], ["#6b3a14", "#a3601f", "#d5923a", "#f8ca78"]); px(M + 22.6, 115, 5, 3, "#8c2f2a");
    for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; musc(M + Math.cos(a) * 22, 72 + Math.sin(a) * 11, 3, 3, i % 3 ? VINHO : BRONZE); } medalhao(D, M, 86, 5.6);
    // braços: um levanta um pepino, o outro com a mão aberta
    tubo([[M - 27, 82, 9.6], [M - 46, 88, 8], [M - 56, 72 + w, 6.4]], P, esc); tubo([[M + 27, 82, 9.6], [M + 46, 94, 8], [M + 58, 84 - w, 6.4]], P, esc); musc(M - 42, 86, 7, 7, P); musc(M + 42, 91, 7, 7, P);
    tubo([[M - 72, 66 + w, 3.6], [M - 62, 60 + w, 5.4], [M - 50, 54 + w, 5.6], [M - 42, 46 + w, 3.4]], ["#143f1d", "#256b2c", "#44963b", "#80c653"], (t, l, z, x, y) => (x * 3 + y * 5) % 11 === 0 ? ["#80c653", "#a9de74", "#cdf09a", "#e8ffc0"] : null); musc(M - 57, 62 + w, 7.6, 7, P); for (let i = 0; i < 4; i++) tubo([[M - 63 + i * 4, 62 + w - i * 1.6, 2.2], [M - 62 + i * 4, 54 + w - i * 1.6, 1.9]], P);
    musc(M + 60, 77 - w, 7.6, 7, P); [[-.5, 11], [0, 13], [.5, 12], [1.1, 9]].forEach(([a, l]) => { const x = M + 60 + Math.sin(a) * l, y = 76 - w - Math.cos(a) * l; poli([[M + 57, 76 - w], [M + 63, 74 - w], [x, y]], P[2]); tubo([[M + 60 + Math.sin(a) * 5, 76 - w - Math.cos(a) * 5, 2], [x, y, 1.6]], P); poli([[x - 1.3, y], [x + 1.3, y], [x + Math.sin(a) * 3.4, y - 4]], MARFIM[4]); });
    pulseira(D, M - 54.6, 76 + w, 15, 6.4, true); pulseira(D, M + 56, 88 - w, 15, 6.4, true); [-1, 1].forEach(s => pulseira(D, M + s * 19, 146, 17, 5, false));
    // cabeça
    musc(M, 47, 28, 24, P); [[-18, 56], [18, 57], [-22, 50], [22, 49], [-15, 61], [15, 62]].forEach(([x, y]) => oval(M + x, y, 1.8, 1.3, P[1])); musc2(27, 44, 5, 6.4, P); oval2(28, 44.6, 2.6, 3.8, P[1]);
    // cabelo em volta do prato e a água
    for (let i = 0; i < 25; i++) { const t = i / 24 * 2 - 1, x = t * 27, y = 29 + t * t * 7; poli([[M + x - 3, y - 6], [M + x + 3, y - 6], [M + x * 1.14 + (i % 2 ? 1 : -1), y + 9 + (i * 7 % 5) * 1.3]], CAB[(i * 2) % 4]); } oval(M, 25, 25, 8.6, CAB[1]); oval(M, 23.4, 22, 7.4, C[1]); oval(M, 22.6, 20.6, 6.4, C[4]); oval(M, 23, 18.6, 5.2, AG[0]); oval(M - 1, 22.4, 16.6, 4, AG[1]); oval(M - 4 + w * 2, 21.4, 9, 1.8, AG[2]); px(M - 11 + w * 2, 20.4, 8, 1, AG[3]); [[-13, 12, 2], [6, 9, 2.4], [15, 14, 1.6]].forEach(([x, y, r]) => { const Y = y + w * (x > 0 ? 1.4 : -1.4); oval(M + x, Y, r, r, AG[1]); poli([[M + x - r * .8, Y], [M + x + r * .8, Y], [M + x, Y - r * 2.4]], AG[1]); px(M + x - 1, Y - .6, 1, 1, AG[3]); });
    // olhos grandes
    oval2(11.6, 45.6, 8.4, 8, P[0]); oval2(11.6, 45.8, 7.2, 6.9, "#fff7d2"); oval2(10.8, 46.6, 4.4, 4.8, "#d9a11e"); oval2(10.4, 46.8, 2.6, 3.4, K); oval2(8.8, 44.4, 1.6, 1.5, "#ffffff"); poli2([[2, 41.4], [20, 34.6], [21.4, 38.4], [3, 44.4]], P[1]); poli2([[3.4, 41], [19.6, 35.4], [20, 36.8], [4, 42.6]], P[3]);
    // bico
    const q = boca ? 8 : 1; if (boca) { oval(M, 64, 11, 8, K); oval(M, 67, 7, 4, "#c9485c"); oval(M - 1, 66.4, 4, 1.8, "#f0909a"); } poli([[M - 12, 60 + q], [M + 12, 60 + q], [M + 7, 66 + q], [M, 68.6 + q], [M - 7, 66 + q]], BICO[0]); poli([[M - 10, 61 + q], [M + 10, 61 + q], [M + 5.6, 64.8 + q], [M, 67 + q], [M - 5.6, 64.8 + q]], BICO[1]); musc(M, 57, 14, 5.6, BICO); poli([[M - 5, 57], [M + 5, 57], [M, 65]], BICO[2]); poli([[M - 4, 53], [M + 1, 53], [M, 63]], BICO[3]); oval2(4, 54.4, 1.2, .9, BICO[0]); if (!boca) poli2([[2, 60.8], [14, 58.4], [14, 59.8], [2, 62.2]], BICO[0]);
  };
  // os que só entram no sorteio da versão só de chefões (mas todo celular sabe desenhar: quem escolhe a versão é o líder)
  const NOVOS = [
    { id: "ciclope", lg: 176, ag: 172, dy: 10, des: ciclope, luz: "150,240,220", olhos: [[88, 36, 12]] }, { id: "centimano", lg: 214, ag: 186, dy: 14, des: centimano, luz: "255,205,120", olhos: [[103, 47, 5], [111, 47, 5]] },
    { id: "kitsune", lg: 190, ag: 170, dy: 8, des: kitsune, luz: "120,205,255", olhos: [[84, 71, 6], [106, 71, 6]] }, { id: "kappa", lg: 168, ag: 170, dy: 4, des: kappa, luz: "255,225,120", olhos: [[74, 50, 6], [95, 50, 6]] }];
  const LISTA = [{ id: "medusa", lg: 172, ag: 152, dy: 8, esc: 1.34, des: medusa, luz: "255,214,90", olhos: [[78, 44, 8], [94, 44, 8]] }, { id: "minotauro", lg: 160, ag: 168, dy: 7, des: minotauro, luz: "255,170,80", olhos: [[70, 42, 6], [90, 42, 6]] },
    { id: "ness", lg: 172, ag: 156, dy: 8, esc: 1.34, des: ness, luz: "150,255,230", olhos: [[74, 35, 8]] }].concat(window.MASM_VERSAO === "portas" ? [] : NOVOS);
  // só no evento de Natal: quem decide é o js/online-modos.js (masmSorteiaChefe), que grava o id em game.m.bx
  const ESPECIAIS = [{ id: "krampus", lg: 160, ag: 174, dy: 13, des: krampus, luz: "255,200,110", olhos: [[71, 52, 6], [89, 52, 6]] }];
  const doAndar = (a, id) => LISTA.concat(ESPECIAIS, NOVOS).find(x => x.id === id) || LISTA[(Math.max(1, Math.round(a / 5)) - 1) % LISTA.length];
  function pintado(c, cor) { const k = document.createElement("canvas"); k.width = c.width; k.height = c.height; const g = k.getContext("2d"); g.drawImage(c, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = cor; g.fillRect(0, 0, k.width, k.height); return k; }
  // amplia sem borrar: na tela o desenho é reduzido liso, e os pixels saem todos do mesmo tamanho
  const grande = c => { const k = document.createElement("canvas"); k.width = c.width * 4; k.height = c.height * 4; const g = k.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, k.width, k.height); return k; };
  const imagens = (a, id) => { const b = doAndar(a, id); if (!b.img) { b.img = grande(tela(b, 0, 0)); b.img2 = grande(tela(b, 0, 1)); b.aberta = grande(tela(b, 1, 0)); b.branco = pintado(b.aberta, "rgba(255,250,235,.65)"); b.sombra = pintado(b.img, "#0a0c14"); } return b; };
  window.MASM_CHEFE = { LISTA, ESPECIAIS, doAndar, imagens };
})();
