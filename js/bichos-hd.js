/* ================= BICHOS EM HD (01/01/2027, pedido do quito) — PROVA, DESLIGADA POR PADRÃO =================
   Redesenha os MESMOS bichos, chapéus e roupas com 3x mais pontos (156 x 150 em vez de 52 x 50), sem refazer desenho por desenho:
   o v6 anota cada forma que pinta (elipse, curva, triângulo, pontinho) em s.hd, e este arquivo pinta a lista de novo, maior, com
   7 tons em vez de 3, luz de verdade, sombra de uma peça na outra, textura de pelo/pena/escama, olho e capacete caprichados.
   Ligar: abrir o jogo com ?hd=1 (ou window.BICHOS_HD = true antes deste script). Desligado, nada muda. */
window.BICHOS_HD = window.BICHOS_HD || /[?&]hd=1/.test(location.search);
window.HD8 = (() => {
  "use strict";
  const N = 3, LW = 52, LH = 50, W = LW * N, H = LH * N, CONT = "#1a1412";
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const rgb = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  const ruido = (x, y) => { let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
  const suave = (x, y) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, s = t => t * t * (3 - 2 * t), m = (p, q, t) => p + (q - p) * t;
    return m(m(ruido(a, b), ruido(a + 1, b), s(u)), m(ruido(a, b + 1), ruido(a + 1, b + 1), s(u)), s(v)); };
  const rampas = new Map();
  function rampa(p) { const k = p.slice(0, 3).join(); let r = rampas.get(k);
    if (!r) { const [b, l, d] = p; r = b === l && b === d ? Array(7).fill(b) : [mix(d, "#1c1030", .42), d, mix(d, b, .55), b, mix(b, l, .55), l, mix(l, "#fff6dc", .1 + .4 * Math.min(1, rgb(l).reduce((n, v) => n + v, 0) / 520) ** 2)]; r.k = k; rampas.set(k, r); } return r; }
  const daCor = c => rampa([c, mix(c, "#ffffff", .2), mix(c, "#1c1030", .28)]);
  // textura de cada bicho (sem nada aqui = pelo)
  const TEX = { sapo: "liso", boto: "liso", axolote: "liso", jabuti: "escama", dino: "escama", dragao: "escama", pinguim: "pena", coruja: "pena", tucano: "pena", tatu: "liso" };

  function pinta(s, info) {
    const R = new Array(W * H).fill(null), V = new Float32Array(W * H), T = new Uint8Array(W * H), M = new Uint8Array(W * H), tex = TEX[info.bicho] || "pelo", pelos = new Set((info.pal || []).slice(0, 2).map(p => p.slice(0, 3).join()));
    let semente = 1, x0, y0, x1, y1;
    const abre = (a, b, c, d) => { x0 = Math.max(0, Math.floor(a)); y0 = Math.max(0, Math.floor(b)); x1 = Math.min(W - 1, Math.ceil(c)); y1 = Math.min(H - 1, Math.ceil(d)); for (let y = y0; y <= y1; y++) M.fill(0, y * W + x0, y * W + x1 + 1); };
    const textura = (x, y, r) => { if (!pelos.has(r.k)) return 0;
      if (tex === "pelo") { const on = Math.sin(y * .11 + semente) * 2, a = suave((x + on) * .5, y * .24 + semente * 7), e = suave(x * .9 + 40, y * .4 + semente * 3); return (a - .5) * .4 + (e - .5) * .22; }
      if (tex === "pena") { const l = Math.floor(y / 5), u = ((x + (l % 2) * 4) % 8 + 8) % 8 - 4, v = y % 5; return Math.abs(v - (4 - u * u * .22)) < .8 ? -.26 : .04; }
      if (tex === "escama") { const l = Math.floor(y / 4), u = ((x + (l % 2) * 3) % 6 + 6) % 6 - 3, v = y % 4; return Math.abs(v - (3 - u * u * .3)) < .7 ? -.24 : .05; }
      return 0; };
    // f(x, y) devolve a luz (-1 a 1) ou null (fora da forma)
    function forma(a, b, c, d, pal, tag, f, op = {}) { const r = rampa(pal); semente++; abre(a - 2, b - 2, c + 2, d + 2); const X0 = x0, Y0 = y0, X1 = x1, Y1 = y1, peq = Math.min(c - a, d - b);
      for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const v = f(x + .5, y + .5); if (v === null) continue; const i = y * W + x; M[i] = 1; R[i] = r; V[i] = v + (op.liso ? 0 : textura(x, y, r)); if (tag !== undefined) T[i] = tag; }
      const alc = peq > 30 ? 6 : peq > 14 ? 4 : 2, mesma = op.semSombra;
      for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const i = y * W + x; if (!M[i]) continue;
        const fora = (dx, dy) => { const X = x + dx, Y = y + dy; return X < X0 || Y < Y0 || X > X1 || Y > Y1 || !M[Y * W + X]; };
        if (peq > 9 && fora(0, 1)) V[i] -= .3; else if (peq > 18 && fora(0, 2)) V[i] -= .14;                       // borda de baixo mais escura
        if (peq > 18 && fora(-1, 0) && !fora(1, 0) && y < (b + d) / 2) V[i] += .12;
        if (!mesma && fora(0, 1)) for (let k = 1; k <= alc; k++) { const Y = y + k; if (Y >= H) break; const j = Y * W + x; if (Y <= Y1 && M[j]) break; if (R[j]) V[j] -= .5 * (1 - (k - 1) / alc); } } }   // sombra da peça no que está embaixo dela
    const luz = (dx, dy) => { const d = Math.min(1, dx * dx + dy * dy), z = Math.sqrt(1 - d); return Math.max(-1, Math.min(1, (-dx * .5 - dy * .72) * .95 + z * .42 - .2)); };
    const dente = (x, y, g) => tex === "pelo" && g ? 1 + (ruido(Math.floor(x / 2.2) + semente * 31, Math.floor(y / 3)) - .45) * g : 1;
    const E = (cx, cy, rx, ry, pal, tag, corta) => { cx *= N; cy *= N; rx *= N; ry *= N; const g = pelos.has(rampa(pal).k) && rx > 12 ? 3.2 / rx : 0;
      forma(cx - rx, cy - ry, cx + rx, cy + ry, pal, tag, (x, y) => { if (corta && !corta(Math.floor(x / N), Math.floor(y / N))) return null; const dx = (x - cx) / rx, dy = (y - cy) / ry, d = dx * dx + dy * dy, lim = dente(x, y, g); return d > lim ? null : luz(dx, dy); });
      if (rx <= 9.5 && ry <= 7.5 && Math.abs(cx - 77) < 6 && cy > 74 && cy < 84 && rx > 4) { const X = Math.round(cx - rx * .42), Y = Math.round(cy - ry * .5); [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]].forEach(([a, b]) => { const i = (Y + b) * W + X + a; if (R[i]) { R[i] = rampa([mix(pal[1], "#ffffff", .72), mix(pal[1], "#ffffff", .72), mix(pal[1], "#ffffff", .72)]); V[i] = 0; } }); } };   // brilho molhado do nariz
    const Ret = (a, b, c, d, r, pal, tag) => { a *= N; b *= N; c = (c + 1) * N; d = (d + 1) * N; r = Math.min(r * N + 1, (c - a) / 2, (d - b) / 2); const w = c - a, h = d - b;
      forma(a, b, c, d, pal, tag, (x, y) => { if (x < a || y < b || x > c || y > d) return null; const ax = Math.min(x - a, c - x), ay = Math.min(y - b, d - y); if (ax < r && ay < r && (r - ax) ** 2 + (r - ay) ** 2 > r * r) return null; return luz(((x - a) / w - .5) * 1.5, ((y - b) / h - .5) * 1.5); }); };
    const Tri = (A, B, C, pal, tag) => { const P = [A, B, C].map(([x, y]) => [(x + .5) * N, (y + .5) * N]), xs = P.map(p => p[0]), ys = P.map(p => p[1]), a = Math.min(...xs), c = Math.max(...xs), b = Math.min(...ys), d = Math.max(...ys);
      const seg = (p, q, x, y) => { const vx = q[0] - p[0], vy = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * vx + (y - p[1]) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(x - p[0] - vx * t, y - p[1] - vy * t); };
      const lado = (p, q, x, y) => (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]), o = Math.sign(lado(P[0], P[1], P[2][0], P[2][1])) || 1;
      forma(a - 2, b - 2, c + 2, d + 2, pal, tag, (x, y) => { const dentro = [0, 1, 2].every(i => lado(P[i], P[(i + 1) % 3], x, y) * o >= 0), m = Math.min(seg(P[0], P[1], x, y), seg(P[1], P[2], x, y), seg(P[2], P[0], x, y)); if (!dentro && m > 1.6) return null;   // pontas arredondadas
        return luz(((x - a) / (c - a || 1) - .5) * 1.4, ((y - b) / (d - b || 1) - .5) * 1.3) - (dentro && m > 2 ? 0 : .06); }); };
    const Cur = (P, r0, r1, pal, tag) => { const pts = []; for (let t = 0; t <= 1.0001; t += 1 / 60) { const [x, y] = bez(...P, t); pts.push([x * N, y * N, Math.max(1.1, (r0 + (r1 - r0) * t) * N)]); } const rm = Math.max(r0, r1) * N + 2, g = pelos.has(rampa(pal).k) && rm > 7 ? .34 : 0;
      forma(Math.min(...pts.map(p => p[0])) - rm, Math.min(...pts.map(p => p[1])) - rm, Math.max(...pts.map(p => p[0])) + rm, Math.max(...pts.map(p => p[1])) + rm, pal, tag, (x, y) => { let m = 9, q = null; for (const p of pts) { const d = ((x - p[0]) ** 2 + (y - p[1]) ** 2) / (p[2] * p[2]); if (d < m) { m = d; q = p; } } return m > dente(x, y, g) ? null : luz((x - q[0]) / q[2], (y - q[1]) / q[2]); }); };
    // pontinhos soltos: um grupo inteiro é aumentado com as quinas arredondadas (scale3x)
    function pontos(mapa, duro) { const g = (x, y) => x < 0 || y < 0 || x >= LW || y >= LH ? null : mapa.get(y * LW + x) || null;
      mapa.forEach((c0, i) => { const x = i % LW, y = i / LW | 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { let c = c0;
          if (a && b && !duro) { const h = g(x + a, y), v = g(x, y + b); if (!h && !v && (g(x - a, y) || g(x, y - b) || g(x + a, y - b) || g(x - a, y + b))) c = null; }
          if (c) ponto(x * N + 1 + a, y * N + 1 + b, c); } });
      if (!duro) mapa.forEach((c, i) => { const x = i % LW, y = i / LW | 0; [[1, 1], [-1, 1]].forEach(([a, b]) => { if (g(x + a, y + b) === c && !g(x + a, y) && !g(x, y + b)) { ponto((x + a) * N + 1 - a, y * N + 1 + b, c); ponto(x * N + 1 + a, (y + b) * N + 1 - b, c); } }); }); }   // emenda a diagonal
    const ponto = (X, Y, c) => { if (X < 0 || Y < 0 || X >= W || Y >= H) return; const i = Y * W + X; V[i] = R[i] ? V[i] * .55 : 0; R[i] = daCor(c); };
    const cru = (X, Y, c) => { X = Math.round(X); Y = Math.round(Y); if (X < 0 || Y < 0 || X >= W || Y >= H) return; const i = Y * W + X; R[i] = rampa([c, c, c]); V[i] = 0; };
    function olho(x, y, pose, cor, claro) { const cx = (x + 1.5) * N, cy = (y + 1) * N + .5;
      if (pose === "blink") { for (let t = -5; t <= 5; t++) { const yy = cy + 2 - Math.round((1 - t * t / 30) * 3); cru(cx + t, yy, claro ? "#d8d8e2" : cor); cru(cx + t, yy + 1, claro ? "#d8d8e2" : cor); } return; }
      const rx = 5.6, ry = 7.2, IR = claro === 2 ? ["#e0a92c", "#ffe680"] : claro ? ["#4a3a6a", "#8a78b8"] : ["#6b3a1c", "#b8703a"];
      for (let yy = -8; yy <= 8; yy++) for (let xx = -6; xx <= 6; xx++) { const d = xx * xx / (rx * rx) + yy * yy / (ry * ry); if (d > 1.02) { if (claro && d < 1.5) cru(cx + xx, cy + yy, "#4a4658"); continue; }
        let c = d > .74 ? "#120b0c" : "#21141a"; if (d < .74 && yy > 1) c = yy > 3 ? IR[1] : IR[0]; if (claro === 2 && d < .74) c = yy > 2 ? IR[1] : IR[0]; if (claro === 2 ? xx * xx / 3.4 + yy * yy / 22 < .9 : xx * xx / 8 + yy * yy / 14 < .9) c = "#0d0809"; cru(cx + xx, cy + yy, c); }
      [[-3, -5], [-2, -5], [-1, -5], [-4, -4], [-3, -4], [-2, -4], [-1, -4], [0, -4], [-4, -3], [-3, -3], [-2, -3], [-1, -3], [-3, -2], [-2, -2]].forEach(([a, b]) => cru(cx + a, cy + b, "#ffffff")); [[2, 3], [3, 3], [2, 4]].forEach(([a, b]) => cru(cx + a, cy + b, "#f4dcc8")); }
    function boca(y, cor) { const cy = (y + 1) * N + 1; for (let t = -7; t <= 8; t++) { const Y = cy + 1.6 - (t * t) / (t > 0 ? 12 : 26); cru(77 + t, Y, cor); if (t > -6 && t < 7) cru(77 + t, Y + 1, cor); } cru(86, cy - 4, cor); }   // sorriso de canto, em curva
    function capacete(p, hx, hy, meio) { const Y = [p.a, p.b, p.d], cx = (hx + (meio ? 15 : 14.5)) * N, cy = (hy + 10) * N, rx = (meio ? 11 : 10.5) * N, ry = 9.7 * N, MET = ["#6e6a72", "#b8b4bc", "#38343c"];
      forma(cx - rx, cy - ry, cx + rx, cy, Y, undefined, (x, y) => { const dx = (x - cx) / rx, dy = (y - cy) / ry; if (y > cy || dx * dx + dy * dy > 1) return null; let v = luz(dx, dy * .9 + .18) + .05;
        for (const q of [-.5, 0, .5]) { const e = dx - q * Math.sqrt(Math.max(0, 1 - dy * dy)); if (Math.abs(e) < .035) v += .3; else if (e > 0 && e < .1) v -= .3; } return v; });                       // os gomos do capacete
      for (let t = 0; t < 20; t++) { const a = Math.PI * (1.13 + t / 20 * .17), x = cx + Math.cos(a) * rx * .8, y = cy + Math.sin(a) * ry * .82; cru(x, y, "#fffdf0"); cru(x + 1, y, "#fffdf0"); }                        // reflexo
      const a = (hx + 1) * N, c = (hx + 29) * N; forma(a, cy - 2, c, cy + 6, Y, undefined, (x, y) => { const u = (x - (a + c) / 2) / ((c - a) / 2), t = y - (cy - 2) - (1 - u * u) * 1.5; return Math.abs(u) > 1 || t < 0 || t > 6 - u * u * 2 ? null : t < 1.3 ? .95 : t < 3 ? .25 : -.5; });
      const lx = (hx + (meio ? 15 : 26.3)) * N, ly = (hy + (meio ? 5.7 : 7)) * N;
      forma(lx - 9, ly - 9, lx + 9, ly + 9, MET, undefined, (x, y) => { const d = Math.hypot(x - lx, y - ly); return d > 9 ? null : luz((x - lx) / 9, (y - ly) / 9) * 1.3; });
      for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const d = Math.hypot(x, y); if (d < 6.3) cru(lx + x, ly + y, d > 5.3 ? "#2a1c12" : d > 3.9 ? "#f2b93c" : d > 2.3 ? "#ffe27a" : "#fffbd8"); } [[-3, -3], [-2, -3], [-3, -2], [-2, -4]].forEach(([x, y]) => cru(lx + x, ly + y, "#ffffff")); }
    function contorno() { const add = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (R[i]) continue; let q = null, d = 9; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const e = a * a + b * b, X = x + a, Y = y + b; if (e > 5 || e >= d || X < 0 || Y < 0 || X >= W || Y >= H) continue; if (R[Y * W + X]) { q = R[Y * W + X]; d = e; } } if (q) add.push([i, mix(q[0], CONT, d <= 1 ? .55 : .9)]); }
      add.forEach(([i, c]) => { R[i] = rampa([c, c, c]); V[i] = 0; }); }
    function roupa(f) { let a = W, b = H, c = 0, d = 0; for (let i = 0; i < T.length; i++) if (T[i]) { const x = i % W, y = i / W | 0; a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); d = Math.max(d, y); } const X0 = Math.floor(a / N), Y0 = Math.floor(b / N);
      for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) { const i = y * W + x; if (!T[i]) continue; const p = f((x - a) / (c - a || 1), (y - b) / (d - b || 1), Math.floor(x / N), Math.floor(y / N)); if (p) { R[i] = rampa(p); V[i] = V[i] * .8 + (suave(x * .1 + y * .05, y * .22) - .5) * .5; } } }

    let grupo = null, duro = false; const solta = () => { if (grupo) pontos(grupo, duro); grupo = null; };
    for (const o of s.hd) { if (o[0] === "S") { const x = Math.round(o[1]), y = Math.round(o[2]); if (x >= 0 && y >= 0 && x < LW && y < LH) (grupo = grupo || new Map()).set(y * LW + x, o[3]); continue; }
      solta(); const a = o.slice(1);
      if (o[0] === "E") E(...a); else if (o[0] === "R") Ret(...a); else if (o[0] === "T") Tri(...a); else if (o[0] === "C") Cur(...a); else if (o[0] === "O") olho(...a); else if (o[0] === "B") boca(...a); else if (o[0] === "K") capacete(...a); else if (o[0] === "L") contorno(); else if (o[0] === "V") roupa(...a);
      else if (o[0] === "X") { const [cx, cy, r] = a; for (let y = Math.floor((cy - r) * N); y <= (cy + r) * N; y++) for (let x = Math.floor((cx - r) * N); x <= (cx + r) * N; x++) { const i = y * W + x; if (x >= 0 && y >= 0 && x < W && y < H && !T[i] && Math.hypot(x + .5 - cx * N, y + .5 - cy * N) < r * N) R[i] = null; } }
      else if (o[0] === "P") pontos(a[0]); }
    solta();
    const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"), im = g.createImageData(W, H);
    for (let i = 0; i < R.length; i++) if (R[i]) { const x = i % W, y = i / W | 0, q = (Math.max(-1, Math.min(1, V[i])) + 1) * 3 + ((BAY[(y % 4) * 4 + x % 4] + .5) / 16 - .5) * .55, k = Math.max(0, Math.min(6, Math.round(q))), C = rgb(R[i][k]); im.data.set([C[0], C[1], C[2], 255], i * 4); }
    g.putImageData(im, 0, 0); return c;
  }
  // chefão como bicho: o mesmo retrato do js/gr-chefoes.js, encolhido 3x menos
  const CHEFES = new Map();
  function chefe(id, pose) { const q = id + "|" + (pose === "dig" ? 1 : 0); if (CHEFES.has(q)) return CHEFES.get(q);
    const o = MASM_CHEFE.retrato(id).c, D0 = o.getContext("2d").getImageData(0, 0, o.width, o.height).data; let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
    for (let y = 0; y < o.height; y++) for (let x = 0; x < o.width; x++) if (D0[(y * o.width + x) * 4 + 3] > 200) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1, e = Math.min(1, 150 / bw, 141 / bh), w = Math.round(bw * e), h = Math.round(bh * e), c = document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(o, x0, y0, bw, bh, Math.round((W - w) / 2), H - 6 - h - (pose === "dig" ? 3 : 0), w, h);
    const im = g.getImageData(0, 0, W, H), d = im.data, cheio = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) { cheio[i] = d[i * 4 + 3] > 115 ? 1 : 0; d[i * 4 + 3] = cheio[i] * 255; }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (!cheio[i] && ((x && cheio[i - 1]) || (x < W - 1 && cheio[i + 1]) || (y && cheio[i - W]) || (y < H - 1 && cheio[i + W]))) d.set([26, 20, 18, 255], i * 4); }
    g.putImageData(im, 0, 0); CHEFES.set(q, c); return c; }
  // desenho que mexe direto nos pontos (troféus, mascotes): compara antes e depois
  function difere(s, f) { if (!s.hd) return f(); const antes = s.p.slice(), q = s.hd; s.hd = null; f(); s.hd = q; const m = new Map(); s.p.forEach((c, i) => { if (c && c !== antes[i]) m.set(i, c); }); if (m.size) q.push(["P", m]); }
  const mudo = (s, op, f) => { const q = s.hd; if (!q) return f(); q.push(op); s.hd = null; try { return f(); } finally { s.hd = q; } };
  // na tela do jogo (#cv): onde cabe, desenha a versão grande no mesmo lugar e tamanho da pequena
  function tela(g) { const d0 = g.drawImage; g.drawImage = function (i, ...a) { if (!i || !i.hd || a.length > 4) return d0.call(this, i, ...a); const s = this.imageSmoothingEnabled; this.imageSmoothingEnabled = true; this.imageSmoothingQuality = "high"; d0.call(this, i.hd, a[0], a[1], a[2] || i.width, a[3] || i.height); this.imageSmoothingEnabled = s; }; }
  return { tela, pinta, chefe, difere, mudo, W, H, N };
})();
