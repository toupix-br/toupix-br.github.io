/* ================= 29/12 (pedido do Mateus): RAGNAROK — OS LUTADORES =================
   Na arena, cada campeão passa a ser uma pessoa ou um deus desenhado aqui, no lugar do bicho do jogador vestido de campeão.
   São desenhos próprios do Toupix, feitos a partir da mitologia e da história, com as cores que cada campeão já tinha no jogo.
   O bicho do jogador continua aparecendo, pequeno, ao lado do nome dele no placar.

   Como é feito: um boneco de juntas (quadril, joelhos, ombros, cotovelos) montado por código, em pontos. Cada pose só diz onde
   ficam os pés e as mãos; joelho e cotovelo saem por conta. A cabeça de cada um é desenhada ponto a ponto, à mão.
   O js/ragnarok-arena.js pede o desenho por RAGNA_LUT.faz(campeão, { pose, desp }) e usa igual usava o bicho vestido.

   Pra desligar e voltar o bicho vestido: RAGNA_LUTADORES = false (ou abrir o site com ?lutadores=0). */
var RAGNA_LUTADORES = !/[?&]lutadores=0/.test(location.search);
var RAGNA_LUT = (function () {
  const CW = 100, CH = 82, CHAO = 79, CX = 50, CONT = "#1a1412", AW = 48, AH = 64, AX = 24, AY = 44;   // mesma telinha e mesmo punho de arma da arena
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const cor = c => "#" + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return cor(A.map((v, i) => v + (B[i] - v) * t)); };
  const tela = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; return [c, g]; };
  const R = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  function disco(g, cx, cy, d, c) { g.fillStyle = c; const r = d / 2; for (let j = Math.floor(cy - r); j <= Math.ceil(cy + r); j++) { const dy = j + .5 - cy; if (Math.abs(dy) > r) continue; const h = Math.sqrt(r * r - dy * dy), xa = Math.round(cx - h), xb = Math.round(cx + h); if (xb > xa) g.fillRect(xa, j, xb - xa, 1); } }
  function seg(g, a, b, da, db, c) { const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) * 1.5)); for (let i = 0; i <= n; i++) { const t = i / n; disco(g, a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, da + (db - da) * t, c); } }
  function poli(g, pts, c) { g.fillStyle = c; let y0 = 1e9, y1 = -1e9; pts.forEach(p => { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
    for (let j = Math.floor(y0); j <= Math.ceil(y1); j++) { const yc = j + .5, xs = []; for (let i = 0; i < pts.length; i++) { const A = pts[i], B = pts[(i + 1) % pts.length]; if ((A[1] <= yc && B[1] > yc) || (B[1] <= yc && A[1] > yc)) xs.push(A[0] + (yc - A[1]) / (B[1] - A[1]) * (B[0] - A[0])); }
      xs.sort((p, q) => p - q); for (let i = 0; i + 1 < xs.length; i += 2) { const xa = Math.round(xs[i]), xb = Math.round(xs[i + 1]); if (xb > xa) g.fillRect(xa, j, xb - xa, 1); } } }
  function linha(g, x0, y0, x1, y1, c) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); g.fillStyle = c; const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let er = dx - dy;
    for (let n = 0; n < 400; n++) { g.fillRect(x0, y0, 1, 1); if (x0 === x1 && y0 === y1) break; const e2 = 2 * er; if (e2 > -dy) { er -= dy; x0 += sx; } if (e2 < dx) { er += dx; y0 += sy; } } }
  function mapa(g, x, y, linhas, pal) { linhas.forEach((l, j) => { for (let i = 0; i < l.length; i++) { const c = pal[l[i]]; if (c) { g.fillStyle = c; g.fillRect(x + i, y + j, 1, 1); } } }); }

  /* ---------- os tecidos: cada um tem claro, médio e escuro. Pinta-se só com o médio; a sombra entra depois, sozinha ---------- */
  const MATS = new Map();
  function T3(t) { const c = hex(t[1]); for (let n = 0; n < 40; n++) { const k = (c[0] << 16) | (c[1] << 8) | c[2], v = MATS.get(k); if (!v) { MATS.set(k, { L:hex(t[0]), D:hex(t[2]), l:t[0], d:t[2] }); break; } if (v.l === t[0] && v.d === t[2]) break; c[2] += c[2] < 255 ? 1 : -1; } return cor(c); }
  // luz de frente e de cima: em cada linha da peça, o lado de trás escurece e a frente clareia; a borda de cima pega luz, a de baixo fica na sombra
  function sombreia(cv, o = {}) { const g = cv.getContext("2d"), im = g.getImageData(0, 0, CW, CH), d = im.data, out = new Uint8ClampedArray(d), A = (x, y) => x >= 0 && y >= 0 && x < CW && y < CH && d[(y * CW + x) * 4 + 3] > 0;
    for (let y = 0; y < CH; y++) { let x = 0; while (x < CW) { if (!A(x, y)) { x++; continue; } let xb = x; while (A(xb + 1, y)) xb++; const w = xb - x + 1;
        for (let i = x; i <= xb; i++) { const p = (y * CW + i) * 4, m = MATS.get((d[p] << 16) | (d[p + 1] << 8) | d[p + 2]); if (!m) continue; const pos = w > 1 ? (i - x) / (w - 1) : .5; let tom = 1;
          if (w >= 3 && pos < (o.esc == null ? .27 : o.esc)) tom = 2; else if (w >= 4 && pos > (o.cla == null ? .8 : o.cla)) tom = 0;
          if (tom === 1 && !A(i, y - 1) && !o.semTopo) tom = 0; if (tom === 1 && !A(i, y + 1)) tom = 2;
          const c = tom === 0 ? m.L : tom === 2 ? m.D : null; if (c) { out[p] = c[0]; out[p + 1] = c[1]; out[p + 2] = c[2]; } }
        x = xb + 1; } }
    im.data.set(out); g.putImageData(im, 0, 0); }
  // junta a peça no desenho, com o contorno dela em volta (é o que separa o braço do tronco, a perna da outra perna)
  function junta(G, cv, cont) { const d = cv.getContext("2d").getImageData(0, 0, CW, CH).data, A = (x, y) => x >= 0 && y >= 0 && x < CW && y < CH && d[(y * CW + x) * 4 + 3] > 0;
    if (cont !== false) { G.fillStyle = cont || CONT; for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) if (!A(x, y) && (A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1))) G.fillRect(x, y, 1, 1); }
    G.drawImage(cv, 0, 0); }
  function peca(G, pinta, det, o = {}) { const [cv, g] = tela(CW, CH); pinta(g); if (!o.liso) sombreia(cv, o); if (det) { g.globalCompositeOperation = "source-atop"; det(g); g.globalCompositeOperation = "source-over"; } junta(G, cv, o.cont); return cv; }

  /* ---------- o boneco: quadril, pés e mãos vêm da pose; joelho e cotovelo saem da conta ---------- */
  function dobra(a, t, l1, l2, s) { let dx = t.x - a.x, dy = t.y - a.y, d = Math.hypot(dx, dy) || .001; const dm = Math.min(l1 + l2 - .05, Math.max(Math.abs(l1 - l2) + .05, d)); if (dm !== d) { t = { x:a.x + dx / d * dm, y:a.y + dy / d * dm }; dx = t.x - a.x; dy = t.y - a.y; d = dm; }
    const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)); return { j:{ x:a.x + dx / d * k - dy / d * h * s, y:a.y + dy / d * k + dx / d * h * s }, t }; }
  /* M (medidas): perna [coxa, canela] · tronco · omb · cint · braco [braço, antebraço] · gP e gB (grossura de perna e braço: em cima, no meio, na ponta)
     P (pose): ag (agacha) · hx (quadril pra frente) · inc (tronco inclinado) · pn/pl (pé de cá / de lá, em relação ao quadril) · pnY/plY (pé no ar)
               mn/ml (mão de cá / de lá, em relação ao ombro) · cn/cl (pra onde dobra o cotovelo) · cab (cabeça fora do lugar) */
  function ossos(M, P) { const alt = M.perna[0] + M.perna[1], hip = { x:CX + (P.hx || 0), y:CHAO - 3 - alt + 1 + (P.ag || 0) }, inc = P.inc || 0;
    const q = { n:{ x:hip.x - 1.5, y:hip.y }, l:{ x:hip.x + 1.5, y:hip.y } }, t = { n:{ x:hip.x + P.pn, y:CHAO - 3 - (P.pnY || 0) }, l:{ x:hip.x + P.pl, y:CHAO - 3 - (P.plY || 0) } }, j = {};
    ["n", "l"].forEach(k => { const r = dobra(q[k], t[k], M.perna[0], M.perna[1], -1); j[k] = r.j; t[k] = r.t; });
    const pesc = { x:hip.x + Math.sin(inc) * M.tronco, y:hip.y - Math.cos(inc) * M.tronco }, o = { n:{ x:pesc.x - M.omb * .3, y:pesc.y + 2.5 }, l:{ x:pesc.x + M.omb * .3, y:pesc.y + 2.5 } }, m = {}, c = {};
    [["n", P.mn, P.cn], ["l", P.ml, P.cl]].forEach(([k, d, s]) => { const r = dobra(o[k], { x:o[k].x + d[0], y:o[k].y + d[1] }, M.braco[0], M.braco[1], s == null ? 1 : s); c[k] = r.j; m[k] = r.t; });
    const cb = P.cab || [0, 0], cab = { x:pesc.x + 1 + cb[0] + Math.sin(inc) * 4, y:pesc.y - 8 + cb[1] };
    return { M, P, hip, q, j, t, pesc, o, c, m, cab, inc }; }

  /* ---------- as peças que todo mundo usa ---------- */
  function pe(g, t, c, o = {}) { const x = Math.round(t.x), y = Math.round(t.y); R(g, x - 2, y, 5, 1, c); R(g, x - 3, y + 1, 8, 1, c); R(g, x - 3, y + 2, 9, 1, o.sola || c); }
  function pernaJusta(g, sk, l, c, c2) { const P = sk.M.gP; seg(g, sk.q[l], sk.j[l], P[0], P[1], c); seg(g, sk.j[l], sk.t[l], P[1], P[2], c2 || c); }
  function pernaLarga(g, sk, l, c, la, lb, sobe = 0) { const q = sk.q[l], j = sk.j[l], t = sk.t[l], b = { x:t.x + .5, y:t.y + 1 - sobe }, m = { x:(q.x + b.x) / 4 + j.x / 2, y:(q.y + b.y) / 2 }, lm = (la + lb) / 2 + 1;
    poli(g, [[q.x - la / 2, q.y - 3], [q.x + la / 2, q.y - 3], [m.x + lm / 2, m.y], [b.x + lb / 2, b.y], [b.x - lb / 2, b.y], [m.x - lm / 2, m.y]], c); }
  function tronco(g, sk, c, o = {}) { const { o:om, hip, M } = sk, k = M.cint / 2, p = o.peito == null ? 1 : o.peito, a = om.n, b = om.l;
    poli(g, [[a.x - 2.5, a.y - 1.5], [b.x + 2.5, b.y - 1.5], [b.x + 3 + p, b.y + 4], [hip.x + k + .5, hip.y - 4], [hip.x + k + 1, hip.y + 1.5], [hip.x - k - 1, hip.y + 1.5], [hip.x - k - .5, hip.y - 4], [a.x - 3, a.y + 4]], c);
    disco(g, a.x, a.y + 1, 6, c); disco(g, b.x, b.y + 1, 6, c); }
  function xPerna(sk, l, y) { const q = sk.q[l], j = sk.j[l], t = sk.t[l]; return y <= j.y ? q.x + (j.x - q.x) * Math.max(0, (y - q.y) / Math.max(.01, j.y - q.y)) : j.x + (t.x - j.x) * Math.min(1, (y - j.y) / Math.max(.01, t.y - j.y)); }
  function saia(g, sk, c, o = {}) { const q = sk.hip, k = sk.M.cint / 2, f = o.folga == null ? 3 : o.folga, yb = CHAO - (o.barra == null ? 2 : o.barra), xn = xPerna(sk, "n", yb), xl = xPerna(sk, "l", yb), xa = Math.min(xn, xl) - f - 2 - (o.atras || 0), xb = Math.max(xn, xl) + f + 3, yt = q.y - (o.sobe == null ? 4 : o.sobe);
    poli(g, [[q.x - k - 1, yt], [q.x + k + 1, yt], [xb, yb], [xa, yb]], c); return { xa, xb, yb, yt }; }
  function braco(g, sk, l, cs, o = {}) { const B = sk.M.gB, a = sk.o[l], c = sk.c[l], m = sk.m[l]; seg(g, a, c, B[0] + (o.manga || 0), B[1] + (o.manga || 0), cs[0]); if (o.so !== "cima") { seg(g, c, m, B[1], B[2], cs[1]); disco(g, m.x, m.y, o.mao || 4.4, cs[2]); } }
  function bota(g, sk, l, c, alt = 6, o = {}) { const j = sk.j[l], t = sk.t[l], k = Math.min(1, alt / Math.hypot(t.x - j.x, t.y - j.y)), a = { x:t.x + (j.x - t.x) * k, y:t.y + (j.y - t.y) * k }; pe(g, t, c, o); seg(g, a, t, sk.M.gP[2] + 2, sk.M.gP[2] + 1.4, c); }
  // a capa (vai atrás; a arena faz ela balançar): tons = [claro, médio, escuro]
  function capa(c, tons, o = {}) { const sk = c.sk, a = sk.o.n, b = sk.o.l, h = sk.hip, lg = o.larg == null ? 16 : o.larg, yb = CHAO - (o.barra == null ? 4 : o.barra), m = T3(tons);
    c.atras(g => poli(g, [[a.x - 4, a.y - 2], [b.x + 1, b.y - 2], [b.x - 2, a.y + 18], [h.x - 3, yb - 2], [h.x - lg - 3, yb + 1], [a.x - lg + 3, a.y + 22], [a.x - 8, a.y + 6]], m), g => { for (let i = 0; i < 4; i++) linha(g, a.x - 5 - i * 2, a.y + 6 + i, h.x - lg + i * 3, yb - 1, tons[2]); }); }
  function pescoco(g, sk, c) { R(g, sk.pesc.x - 1.5, sk.pesc.y - 2, 4, 5, c); }

  /* ---------- as armas que mudam de mão: mesma telinha da arena (punho em AX, AY), só que uma lâmina por mão ---------- */
  const ARMAS = {}, ACO = ["#f4f8fc", "#b4bfcc", "#7b8694"];
  function contorna(c) { const w = c.width, h = c.height, g = c.getContext("2d"), d = g.getImageData(0, 0, w, h).data, pts = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (d[i + 3]) continue; if ((x > 0 && d[i - 1]) || (x < w - 1 && d[i + 7]) || (y > 0 && d[i - w * 4 + 3]) || (y < h - 1 && d[i + w * 4 + 3])) pts.push(x, y); } g.fillStyle = CONT; for (let i = 0; i < pts.length; i += 2) g.fillRect(pts[i], pts[i + 1], 1, 1); }
  function arma(id) { if (ARMAS[id]) return ARMAS[id]; const [c, g] = tela(AW, AH), o = { c, ang:0, tipo:id };
    const lamina = (al, punho, guarda, fio) => { R(g, AX - 1, AY - al, 1, al, ACO[0]); R(g, AX, AY - al + 1, 1, al - 1, ACO[1]); R(g, AX - 2, AY, 4, 1, guarda); R(g, AX - 1, AY + 1, 2, punho, "#241d2a"); for (let i = 0; i * 2 < punho - 1; i++) R(g, AX - 1, AY + 2 + i * 2, 2, 1, fio); };
    if (id === "katana") { lamina(34, 8, "#c9a23a", "#d0342e"); o.ang = .62; } else if (id === "wakizashi") { lamina(21, 6, "#c9a23a", "#d0342e"); o.ang = 1.25; }
    else if (id === "adaga") { lamina(13, 5, "#e3b93c", "#2a5434"); R(g, AX - 1, AY + 6, 2, 1, "#7af07a"); o.ang = .7; } else if (id === "adaga2") { lamina(13, 5, "#e3b93c", "#2a5434"); R(g, AX - 1, AY + 6, 2, 1, "#7af07a"); o.ang = -.5; }
    else if (id === "arco") { for (let i = -14; i <= 14; i++) { const x = AX - 6 + Math.round((1 - (i * i) / 196) * 6); R(g, x, AY + i, 2, 1, Math.abs(i) > 11 ? "#fff6c0" : "#e8b03a"); } R(g, AX - 6, AY - 14, 1, 29, "#fffbe6"); R(g, AX - 8, AY, 17, 1, "#fffbe6"); mapa(g, AX + 8, AY - 1, ["w.", "ww", "w."], { w:"#ffe07a" }); R(g, AX - 9, AY - 1, 2, 3, "#ffd257"); }   // o arco seguro pelo meio, flecha armada
    else if (id === "pincel") { R(g, AX - 1, AY - 20, 2, 34, "#8a5a2b"); R(g, AX, AY - 20, 1, 34, "#b07a3c"); R(g, AX - 2, AY - 24, 4, 4, "#e3b93c"); R(g, AX - 2, AY - 24, 4, 1, "#fff0a0"); mapa(g, AX - 3, AY - 34, ["..rr..", ".rRRr.", ".rRRr.", "crrrrc", "cccccc", "cCcccc", "cCcccc", ".cccc.", ".cccc.", ".cccc."], { r:"#d0342e", R:"#ff8a7a", c:"#e8d9b0", C:"#fbf3dc" }); o.ang = .3; }
    contorna(c); return (ARMAS[id] = o); }

  /* ---------- as poses: onde ficam pés e mãos (o resto o boneco resolve) ---------- */
  const POSES = {
    base:    { ag:0, inc:.05, pn:6, pl:-6, mn:[11, 7], ml:[9, 5], cn:1, cl:1 },
    carga:   { ag:3, inc:-.1, pn:7, pl:-8, mn:[-1, 10], ml:[11, 2], cab:[0, 0] },
    ataque:  { ag:2, hx:4, inc:.26, pn:11, pl:-9, mn:[15, 1], ml:[-3, 8], cab:[1, 0] },
    apara:   { ag:1, inc:-.04, pn:5, pl:-7, mn:[10, -2], ml:[10, 4] },
    dor:     { ag:1, hx:-3, inc:-.3, pn:4, pl:-7, mn:[6, 10], ml:[2, 10], cab:[-1, 1] },
    vitoria: { ag:0, inc:-.03, pn:4, pl:-4, mn:[-3, -16], ml:[5, 9], cn:-1 } };

  /* ---------- as cabeças, ponto a ponto (viradas pra direita). Letras: S s d pele · H h x cabelo · W I i K olho · B sobrancelha · m boca · o resto é de cada um ---------- */
  const FICHAS = {};
  const OLHO = { W:"#ffffff", K:"#1a1412" };

  FICHAS.musashi = { nome:"Musashi", m:{ perna:[13, 13], tronco:17, omb:13, cint:10, braco:[8, 8], gP:[6.4, 5.4, 4.4], gB:[5, 4.4, 4] },
    pele:["#f2cba2", "#dba97c", "#a8744e"], iris:["#7a5236", "#a87a54"], cabelo:["#56506a", "#2e2a3c", "#17141f"], pose:{ mn:[9, 4], ml:[13, 10] },
    cabeca:{ ox:9, oy:12, l:[
      ".......hh.......",
      "......hHHh......",
      "......hhhx......",
      ".......rr.......",
      ".....hhhhhhh....",
      "...hhHHHHhhhhh..",
      "..hhHHHhhhhhhhh.",
      "..hhhhhhxhhhxhh.",
      ".rrrrrrrrrrrrrrr",
      "rRxhhxsssssssSSs",
      "R.xhhssBBBBsBBBs",
      "R..hhdsKKKsssKKs",
      "...xhdsWIKsssIKS",
      "....hdsssssssssd",
      "....xdssssssssss",
      ".....ddsssssmms.",
      "......dssssssss.",
      ".......ddssss..."], pal:{ r:"#d0342e", R:"#9c241f" } },
    des(c) { const { sk } = c, pele = T3(this.pele), ki = T3(["#4c4c66", "#2f2f45", "#1b1b29"]), hak = T3(["#3a3a4e", "#262636", "#141420"]), meia = T3(["#ffffff", "#e4dfd0", "#a9a394"]), ouro = "#c9a23a", ourE = "#8e6f22";
      c.peca(g => braco(g, sk, "l", [ki, pele, pele], { manga:1.4 }));
      c.peca(g => { pe(g, sk.t.l, meia, { sola:"#3a2f28" }); pernaLarga(g, sk, "l", hak, 7, 9); });
      c.peca(g => { pe(g, sk.t.n, meia, { sola:"#3a2f28" }); pernaLarga(g, sk, "n", hak, 7.5, 10); }, g => { const q = sk.q.n, t = sk.t.n; linha(g, q.x - 1, q.y + 3, t.x - 2, t.y, "#141420"); linha(g, q.x + 2, q.y + 3, t.x + 3, t.y - 1, "#141420"); });
      c.peca(g => tronco(g, sk, ki), g => { const p = sk.pesc, h = sk.hip; poli(g, [[p.x - 2, p.y + 1], [p.x + 4, p.y + 1], [p.x + 2, p.y + 7]], this.pele[1]); linha(g, p.x - 3, p.y + 1, h.x + 3, h.y - 6, ouro); linha(g, p.x + 5, p.y + 1, p.x + 2, p.y + 8, ouro);
        R(g, h.x - 9, h.y - 6, 20, 3, ouro); R(g, h.x - 9, h.y - 4, 20, 1, ourE); R(g, h.x - 9, h.y - 3, 20, 1, "#141420"); });
      c.cabeca();
      c.peca(g => braco(g, sk, "n", [ki, pele, pele], { manga:1.6 }), g => { const m = sk.m.n, cc = sk.c.n; R(g, m.x - 3, m.y - 1, 2, 3, "#e4dfd0"); });
      return { arma:arma("katana"), arma2:arma("wakizashi") }; } };

  FICHAS.zeus = { nome:"Zeus", deus:true, m:{ perna:[14, 14], tronco:20, omb:18, cint:13, braco:[9.5, 9.5], gP:[7.6, 6.2, 4.8], gB:[6.6, 5.6, 4.6] },
    pele:["#f6d6b6", "#deb08a", "#a87a58"], iris:["#5fb8f0", "#bfe8ff"], cabelo:["#ffffff", "#d9dde4", "#a3aab6"], aura:"#9fd8ff", pose:{ mn:[15, 7], ml:[8, 3] }, armaAng:.42,
    cabeca:{ ox:10, oy:11, l:[
      "......HHHHHH......",
      "....HHHHHHHHHH....",
      "...HHHHHHHHHHHHh..",
      "..HHHhHHHHHg.g.g..",
      "..HHhHHHgGgGgGgGg.",
      ".HHHhHHHssssssSSs.",
      ".HHhHHhsHHHHssHHH.",
      "HHHhHHdsKKKsssKKs.",
      "HHhHHhdsWIKsssIKS.",
      ".HHhHHdssssssssss.",
      ".HHHhHHsssssssdd..",
      "..HHhHHHHHssHHHH..",
      "..HHHhHHHHmmHHHh..",
      "...HHhHHHHHHHHH...",
      "...HHHhHHHhHHH....",
      "....HHhHHHHHH.....",
      "....HHHhHHhH......",
      ".....HHhHHH.......",
      "......HHhH........",
      ".......HH........."], pal:{ g:"#e3b93c", G:"#fff0a0" } },
    des(c) { const { sk } = c, pele = T3(this.pele), toga = T3(["#fffdf6", "#e4ddcc", "#b3ab98"]), capa = T3(["#b83a44", "#9a2c36", "#641a24"]), ouro = T3(["#fff0a0", "#e3b93c", "#a8842a"]), couro = T3(["#b08050", "#8a5a2b", "#5c3a1a"]);
      c.atras(g => { const a = sk.o.n, b = sk.o.l; poli(g, [[a.x - 4, a.y - 2], [b.x + 1, b.y - 2], [b.x - 2, a.y + 18], [sk.hip.x - 3, CHAO - 6], [sk.hip.x - 19, CHAO - 3], [a.x - 13, a.y + 22], [a.x - 8, a.y + 6]], capa); },
        g => { for (let i = 0; i < 4; i++) linha(g, sk.o.n.x - 5 - i * 2, sk.o.n.y + 6 + i, sk.hip.x - 16 + i * 3, CHAO - 5, "#641a24"); });
      c.peca(g => braco(g, sk, "l", [pele, pele, pele]), g => { const m = sk.m.l, cc = sk.c.l; R(g, (m.x + cc.x) / 2 - 2, (m.y + cc.y) / 2 - 2, 5, 4, "#e3b93c"); });
      c.peca(g => { pe(g, sk.t.l, couro); pernaJusta(g, sk, "l", pele); });
      c.peca(g => { pe(g, sk.t.n, couro); pernaJusta(g, sk, "n", pele); }, g => { const t = sk.t.n; R(g, t.x - 3, t.y - 4, 7, 1, "#8a5a2b"); R(g, t.x - 3, t.y - 7, 7, 1, "#8a5a2b"); });
      c.peca(g => saia(g, sk, toga, { barra:13, folga:1, sobe:5 }), g => { const h = sk.hip; [-5, -1, 4, 8].forEach((dx, i) => linha(g, h.x + dx * .6, h.y, h.x + dx * 1.3, CHAO - 13, i % 2 ? "#b3ab98" : "#cfc7b4")); R(g, h.x - 14, CHAO - 15, 30, 1, "#e3b93c"); });
      c.peca(g => tronco(g, sk, pele, { peito:2 }), g => { const a = sk.o.n, b = sk.o.l, h = sk.hip; poli(g, [[a.x - 5, a.y - 3], [a.x + 3, a.y - 3], [b.x + 7, h.y - 8], [b.x + 7, h.y + 3], [a.x - 8, h.y + 3], [a.x - 6, a.y + 6]], "#e4ddcc");
        linha(g, a.x + 3, a.y - 2, b.x + 6, h.y - 9, "#b3ab98"); linha(g, a.x, a.y + 3, b.x + 2, h.y - 6, "#cfc7b4"); linha(g, a.x - 3, a.y + 7, a.x + 4, h.y - 5, "#cfc7b4");
        R(g, h.x - 10, h.y - 5, 22, 2, "#e3b93c"); R(g, h.x - 10, h.y - 3, 22, 1, "#a8842a"); R(g, a.x - 1, a.y - 3, 3, 3, "#e3b93c"); R(g, a.x, a.y - 2, 1, 1, "#fff0a0"); });
      c.cabeca();
      c.peca(g => braco(g, sk, "n", [pele, pele, pele]), g => { const m = sk.m.n, cc = sk.c.n, x = (m.x * 2 + cc.x) / 3, y = (m.y * 2 + cc.y) / 3; R(g, x - 3, y - 3, 6, 5, "#e3b93c"); R(g, x - 3, y - 3, 6, 1, "#fff0a0"); R(g, x - 3, y + 1, 6, 1, "#a8842a"); });
      return {}; } };


  FICHAS.joana = { nome:"Joana", m:{ perna:[13, 13], tronco:16, omb:12, cint:9, braco:[8, 8], gP:[6, 5, 4.2], gB:[4.8, 4.2, 3.8] },
    pele:["#fde3cc", "#f0c2a2", "#c08a6c"], iris:["#3b62b0", "#7fa0e0"], cabelo:["#dca462", "#a8703a", "#6e4420"], pose:{ mn:[15, 6], ml:[6, 8] }, armaAng:.14,
    cabeca:{ ox:9, oy:8, l:[
      ".....hhhhhhh....",
      "...hhHHHHHhhhh..",
      "..hHHHHhhhhhhhh.",
      "..hHHhhhhhhhhhhh",
      ".hcccccccccccgch",
      ".hHhhhhshhhshsSs",
      ".hHhhssBBBssBBss",
      ".hhhhdsKKKsssKKs",
      ".hHhhdsWIKsssIKS",
      ".hhhhdsWiissiisd",
      "..hhhxdsssssssss",
      "..hhh.ddssssmms.",
      "...h...dsssssss.",
      "........ddsss..."], pal:{ c:"#c9d0da", g:"#e3b93c" } },
    des(c) { const { sk } = c, aco = T3(["#f4f8fc", "#b4bfcc", "#7b8694"]), azul = T3(["#3b62b0", "#2b4a8c", "#1a2f5c"]), E = "#7b8694", O = "#e3b93c";
      capa(c, ["#3b62b0", "#2b4a8c", "#1a2f5c"], { larg:13 });
      c.peca(g => braco(g, sk, "l", [aco, aco, aco]));
      c.peca(g => { pernaJusta(g, sk, "l", aco); pe(g, sk.t.l, aco); });
      c.peca(g => { pernaJusta(g, sk, "n", aco); pe(g, sk.t.n, aco); }, g => { const j = sk.j.n, t = sk.t.n; R(g, j.x - 3, j.y - 2, 6, 1, E); R(g, j.x - 3, j.y + 2, 6, 1, E); R(g, t.x - 3, t.y - 1, 7, 1, E); });
      c.peca(g => saia(g, sk, azul, { barra:16, folga:1.5, sobe:4 }), g => { const h = sk.hip; R(g, 0, CHAO - 18, CW, 1, O); mapa(g, Math.round(h.x), Math.round(h.y) + 2, [".o.", "ooo", "o.o", ".o.", "ooo"], { o:O }); });
      c.peca(g => tronco(g, sk, aco, { peito:1.5 }), g => { const p = sk.pesc, h = sk.hip; R(g, p.x - 3, p.y + 1, 8, 2, O); linha(g, p.x + 1, p.y + 4, p.x + 2, h.y - 7, E); R(g, h.x - 9, h.y - 6, 20, 2, "#4a3222"); R(g, h.x + 1, h.y - 6, 2, 2, O); linha(g, p.x - 4, p.y + 9, p.x + 6, p.y + 9, E); });
      c.cabeca();
      c.peca(g => { braco(g, sk, "n", [aco, aco, aco]); disco(g, sk.o.n.x, sk.o.n.y + 1, 8, aco); }, g => { const a = sk.o.n, m = sk.m.n, k = sk.c.n; R(g, a.x - 4, a.y + 4, 8, 1, E); R(g, a.x - 1, a.y - 1, 2, 1, "#ffffff"); R(g, (m.x + k.x) / 2 - 2, (m.y + k.y) / 2 - 2, 1, 5, E); });
      return {}; } };

  FICHAS.davinci = { nome:"Da Vinci", m:{ perna:[13, 13], tronco:17, omb:13, cint:11, braco:[8, 8], gP:[6.2, 5.2, 4.2], gB:[5, 4.4, 4] },
    pele:["#f6d4b4", "#e2b48e", "#b07e5c"], iris:["#5a7a4a", "#8aa870"], cabelo:["#ded2bc", "#a89880", "#746450"], sobr:"#746450", pose:{ mn:[12, 6], ml:[7, 8] },
    cabeca:{ ox:9, oy:9, l:[
      "...........w....",
      "....bbbbbb.ww...",
      "..bbRRRRRRbbw...",
      ".bbRRRbbbbbbbb..",
      ".bbbbbbbbbbbbbb.",
      "..hhxxxxxxxxxxx.",
      ".hHhhhsssssssSSs",
      ".hHhhssBBBssBBBs",
      "hHhhhdsKKKsssKKs",
      "hHhHhdsWIKsssIKS",
      "hhHhhdsssssssssd",
      ".hHhhhhsssssshh.",
      ".hhHhhhhhhmmhhh.",
      "..hhHhhhhhhhhh..",
      "...hhhHhhhhhh...",
      ".....hhhhhh....."], pal:{ b:"#8e2c36", R:"#c24a52", x:"#5c1a22", w:"#f4ecd8" } },
    des(c) { const { sk } = c, pele = T3(this.pele), vinho = T3(["#c24a52", "#8e2c36", "#5c1a22"]), meia = T3(["#8a6a4c", "#6a4e36", "#463222"]), couro = T3(["#5a3c28", "#3e2a1c", "#261a10"]), lona = T3(["#fbf3dc", "#e8d9b0", "#b3a37c"]), M = "#8a5a2b";
      { const O = { x:sk.o.n.x - 1, y:sk.o.n.y + 3 }, pts = [[O.x - 21, O.y - 16], [O.x - 27, O.y - 5], [O.x - 24, O.y + 6], [O.x - 15, O.y + 11]];   // a asa da máquina de voar: lona e ripas
        c.atras(g => { poli(g, [[O.x, O.y], ...pts], lona); poli(g, [[O.x + 3, O.y - 2], [O.x - 6, O.y - 22], [O.x - 17, O.y - 19]], lona); }, g => { pts.forEach(p => linha(g, O.x, O.y, p[0], p[1], M)); linha(g, O.x + 3, O.y - 2, O.x - 6, O.y - 22, M); linha(g, O.x + 2, O.y - 2, O.x - 16, O.y - 18, M); }); }
      c.peca(g => braco(g, sk, "l", [vinho, vinho, pele]));
      c.peca(g => { pernaJusta(g, sk, "l", meia); bota(g, sk, "l", couro, 7); });
      c.peca(g => { pernaJusta(g, sk, "n", meia); bota(g, sk, "n", couro, 7); });
      c.peca(g => saia(g, sk, vinho, { barra:19, folga:1, sobe:4 }), g => R(g, 0, CHAO - 21, CW, 1, "#e8d9b0"));
      c.peca(g => tronco(g, sk, vinho), g => { const p = sk.pesc, h = sk.hip; poli(g, [[p.x - 3, p.y + 1], [p.x + 5, p.y + 1], [p.x + 2, p.y + 6]], "#e8d9b0"); linha(g, p.x + 2, p.y + 6, p.x + 3, h.y - 7, "#e8d9b0"); R(g, h.x - 9, h.y - 6, 20, 2, "#3e2a1c"); R(g, h.x + 2, h.y - 6, 2, 2, "#e3b93c"); R(g, h.x - 5, h.y - 4, 4, 4, "#5a3c28"); });
      c.cabeca();
      c.peca(g => braco(g, sk, "n", [vinho, vinho, pele], { manga:.8 }), g => { const m = sk.m.n; R(g, m.x - 4, m.y - 2, 2, 5, "#e8d9b0"); });
      return { arma:arma("pincel") }; } };

  FICHAS.dumont = { nome:"Dumont", m:{ perna:[12, 12], tronco:16, omb:12, cint:10, braco:[7.5, 7.5], gP:[5.8, 5, 4.2], gB:[4.8, 4.2, 3.8] },
    pele:["#eec6a0", "#d6a47a", "#a47450"], iris:["#a07850", "#c8a070"], cabelo:["#5a4a40", "#3a2f28", "#1e1814"], pose:{ mn:[14.5, 6], ml:[6, 8] }, armaAng:.2,
    cabeca:{ ox:9, oy:9, l:[
      "....pppppppp.....",
      "...pPPPPPPPpp....",
      "...pPPPPPpppp....",
      "...kkkkkkkkkk....",
      "pppPPPPPPPPPppppp",
      ".qqqqqqqqqqqqqqq.",
      "....hhsssssssSs..",
      "....hssBBBssBBs..",
      "....hdsKKKssKKs..",
      ".....dsWIKssIKS..",
      ".....dssssssssd..",
      ".....ddsMMMMMMM..",
      "......dssssmss...",
      ".......ddsss....."], pal:{ p:"#e0d2ae", P:"#fbf3dc", q:"#b3a37c", k:"#3a2f28", M:"#3a2f28" } },
    des(c) { const { sk } = c, pele = T3(this.pele), terno = T3(["#6a7690", "#4a5468", "#2e3644"]), calca = T3(["#566178", "#3c4558", "#272e3c"]), sap = T3(["#7a5234", "#5a3a24", "#38220f"]), cach = T3(["#ffffff", "#f4efe2", "#c8c0ae"]);
      c.atras(g => { const p = sk.pesc; poli(g, [[p.x - 1, p.y - 1], [p.x - 15, p.y + 2], [p.x - 21, p.y + 9], [p.x - 15, p.y + 9], [p.x - 2, p.y + 4]], cach); }, g => { const p = sk.pesc; R(g, p.x - 20, p.y + 6, 3, 1, "#b8322e"); R(g, p.x - 20, p.y + 8, 5, 1, "#b8322e"); });
      c.peca(g => braco(g, sk, "l", [terno, terno, pele]));
      c.peca(g => { pernaJusta(g, sk, "l", calca); pe(g, sk.t.l, sap); });
      c.peca(g => { pernaJusta(g, sk, "n", calca); pe(g, sk.t.n, sap); });
      c.peca(g => { tronco(g, sk, terno); const h = sk.hip; poli(g, [[h.x - 6.5, h.y], [h.x + 7, h.y], [h.x + 7.5, h.y + 4], [h.x - 6.5, h.y + 4]], terno); }, g => { const p = sk.pesc, h = sk.hip; poli(g, [[p.x - 1, p.y + 2], [p.x + 5, p.y + 2], [p.x + 3, p.y + 9]], "#f4efe2"); R(g, p.x + 2, p.y + 3, 2, 6, "#b8322e"); linha(g, p.x - 2, p.y + 2, p.x + 3, p.y + 10, "#2e3644"); linha(g, p.x + 6, p.y + 2, p.x + 3, p.y + 10, "#2e3644"); R(g, p.x + 3, p.y + 12, 1, 1, "#e3b93c"); R(g, p.x + 3, p.y + 15, 1, 1, "#e3b93c"); R(g, p.x - 4, p.y, 9, 3, "#f4efe2"); R(g, p.x - 4, p.y + 2, 9, 1, "#c8c0ae"); });
      c.cabeca();
      c.peca(g => braco(g, sk, "n", [terno, terno, pele]), g => { const m = sk.m.n; R(g, m.x - 4, m.y - 2, 1, 5, "#f4efe2"); });
      return {}; } };

  FICHAS.cleopatra = { nome:"Cleópatra", m:{ perna:[13, 13], tronco:16, omb:11.5, cint:8.5, braco:[7.5, 7.5], gP:[5.6, 4.8, 4], gB:[4.4, 3.8, 3.6] },
    pele:["#e8ba8a", "#c99262", "#96643e"], iris:["#1f9a7a", "#6fe0b8"], cabelo:["#463e58", "#221e2c", "#100e16"], pose:{ mn:[14.5, 6], ml:[6, 8] }, armaAng:.14,
    cabeca:{ ox:9, oy:9, l:[
      "............g...",
      ".....hhhhhhhgG..",
      "...hhHHHHHhhgr..",
      "..hHHHhhhhhhhhh.",
      "..ggggggggggggg.",
      ".hhHhhhhhhhhhhhh",
      ".hHhhhhhhhhhhhhs",
      ".hHhhssBBBssBBss",
      ".hhhhdKKKKssKKKs",
      ".hHhhdsWIKsssIKS",
      ".hhhhdsWiissiisd",
      ".hHhhddsssssssss",
      ".tgtgt.dsssmms..",
      ".hhhhh..dsssss..",
      ".tgtgt...ddss..."], pal:{ g:"#e3b93c", G:"#fff0a0", r:"#d0342e", t:"#2fa8b8" } },
    des(c) { const { sk } = c, pele = T3(this.pele), linho = T3(["#ffffff", "#f0e8d4", "#bcae8c"]), ouro = T3(["#fff0a0", "#e3b93c", "#a8842a"]), O = "#e3b93c", Tq = "#2fa8b8";
      c.peca(g => braco(g, sk, "l", [pele, pele, pele]), g => { const m = sk.m.l; R(g, m.x - 4, m.y - 2, 2, 4, O); });
      c.peca(g => { pernaJusta(g, sk, "l", pele); pe(g, sk.t.l, ouro); });
      c.peca(g => { pernaJusta(g, sk, "n", pele); pe(g, sk.t.n, ouro); });
      c.peca(g => saia(g, sk, linho, { barra:4, folga:.5, sobe:4 }), g => { const h = sk.hip; [-4, 0, 5].forEach(dx => linha(g, h.x + dx * .7, h.y + 2, h.x + dx * 1.5, CHAO - 5, "#d4cab0")); R(g, 0, CHAO - 6, CW, 1, O); R(g, h.x, h.y - 2, 4, 19, Tq); for (let i = 0; i < 5; i++) R(g, h.x, h.y + 1 + i * 4, 4, 1, O); });
      c.peca(g => tronco(g, sk, linho, { peito:1 }), g => { const a = sk.o.n, b = sk.o.l, p = sk.pesc, h = sk.hip; poli(g, [[a.x - 4, a.y - 2], [b.x + 4, b.y - 2], [b.x + 3, b.y + 3], [p.x + 2, p.y + 8], [a.x - 3, a.y + 3]], Tq); poli(g, [[a.x - 1, a.y - 2], [b.x + 1, b.y - 2], [b.x, b.y + 1], [p.x + 2, p.y + 5], [a.x, a.y + 1]], O); poli(g, [[p.x - 2, p.y], [p.x + 5, p.y], [p.x + 2, p.y + 3]], this.pele[1]);
        R(g, h.x - 8, h.y - 6, 18, 2, O); R(g, h.x - 8, h.y - 4, 18, 1, "#a8842a"); });
      c.cabeca();
      c.peca(g => braco(g, sk, "n", [pele, pele, pele]), g => { const a = sk.o.n, k = sk.c.n, m = sk.m.n; R(g, (a.x + k.x) / 2 - 3, (a.y + k.y) / 2, 6, 2, O); R(g, m.x - 4, m.y - 2, 2, 4, O); });
      return {}; } };

  FICHAS.zumbi = { nome:"Zumbi", m:{ perna:[13.5, 13.5], tronco:18, omb:15, cint:11, braco:[8.5, 8.5], gP:[7, 5.8, 4.6], gB:[6, 5.2, 4.4] },
    pele:["#9c6c4a", "#774c32", "#4a2c1a"], iris:["#2a1a10", "#5a3a24"], cabelo:["#463a34", "#241d1a", "#120e0c"], sobr:"#120e0c", pose:{ mn:[16, 5], ml:[12, 8] }, armaAng:.16,
    cabeca:{ ox:9, oy:8, l:[
      ".....hhhhhhhh...",
      "...hhHhhHhhHhhh.",
      "..hhhhHhhhHhhhhh",
      "..hHhhhhHhhhhHhh",
      "..rrrrrrrrrrrrrr",
      ".Rrhhsssssssssss",
      ".R.hhssBBBBsBBBs",
      ".R..hdsKKKsssKKs",
      "....hdsWIKsssIKS",
      ".....dsssssssssd",
      ".....dssssssssss",
      ".....ddsssssmms.",
      "......dssssssss.",
      ".......ddssss..."], pal:{ r:"#d0342e", R:"#9c241f" } },
    des(c) { const { sk } = c, pele = T3(this.pele), pano = T3(["#c8733c", "#a65a32", "#6e3a1e"]), cru = T3(["#f6ecd4", "#d8caa8", "#a8987a"]), couro = T3(["#c98a3a", "#8a5a2b", "#5a3a1a"]), O = "#e0a83a";
      c.peca(g => braco(g, sk, "l", [pele, pele, pele]));
      c.peca(g => { pernaJusta(g, sk, "l", cru, pele); pe(g, sk.t.l, pele); });
      c.peca(g => { pernaJusta(g, sk, "n", cru, pele); pe(g, sk.t.n, pele); });
      c.peca(g => saia(g, sk, pano, { barra:20, folga:1, sobe:4 }), g => { R(g, 0, CHAO - 22, CW, 1, O); const h = sk.hip; R(g, h.x - 4, h.y, 3, 9, "#d0342e"); });
      c.peca(g => tronco(g, sk, pele, { peito:2 }), g => { const a = sk.o.n, b = sk.o.l, p = sk.pesc, h = sk.hip; poli(g, [[a.x - 4, a.y - 2], [a.x + 2, a.y - 2], [b.x + 7, h.y - 6], [b.x + 7, h.y + 3], [a.x - 8, h.y + 3], [a.x - 6, a.y + 8]], "#a65a32"); linha(g, a.x + 2, a.y - 1, b.x + 6, h.y - 7, O); linha(g, a.x - 2, a.y + 5, a.x + 5, h.y - 6, "#6e3a1e");
        R(g, h.x - 10, h.y - 6, 22, 2, "#d0342e"); R(g, h.x - 10, h.y - 4, 22, 1, "#9c241f"); [[-2, 3, "#ffffff"], [0, 4, "#d0342e"], [2, 5, O], [4, 4, "#ffffff"], [6, 3, "#d0342e"]].forEach(([dx, dy, k]) => R(g, p.x + dx, p.y + dy, 1, 1, k)); });
      c.peca(g => { const m = sk.m.l; disco(g, m.x + 1, m.y + 1, 15, couro); }, g => { const m = sk.m.l, x = m.x + 1, y = m.y + 1; disco(g, x, y, 9, "#c98a3a"); disco(g, x, y, 4, O); R(g, x - 1, y - 1, 1, 1, "#fff0c0"); [[-5, -3], [4, -4], [-4, 4], [5, 3]].forEach(([dx, dy]) => R(g, x + dx, y + dy, 1, 1, "#d0342e")); });   // o escudo, no braço de lá
      c.cabeca();
      c.peca(g => braco(g, sk, "n", [pele, pele, pele]), g => { const a = sk.o.n, k = sk.c.n; R(g, (a.x + k.x) / 2 - 4, (a.y + k.y) / 2, 8, 2, O); });
      return {}; } };

  FICHAS.thor = { nome:"Thor", deus:true, m:{ perna:[14, 14], tronco:20, omb:19, cint:14, braco:[9.5, 9.5], gP:[8, 6.4, 5], gB:[7, 6, 4.8] },
    pele:["#f8d4b8", "#e0b090", "#ae7c5e"], iris:["#4aa0e0", "#a8dcff"], cabelo:["#f8b060", "#d8802c", "#9a5418"], sobr:"#9a5418", aura:"#8fd0ff", pose:{ mn:[13, 8], ml:[8, 4] },
    cabeca:{ ox:10, oy:10, l:[
      "..ww..............",
      "..www.............",
      "...www..eeeeee....",
      "...wwwweeEEEEeee..",
      "....wwweEEEeeeeee.",
      ".....wweEeeeeeeee.",
      "....ggggggggggggg.",
      "...hhhhsssssssSSs.",
      "..hHhhssBBBBsBBBs.",
      "..hhHhdsKKKsssKKs.",
      "..hHhhdsWIKsssIKS.",
      "...hhHhssssssssd..",
      "...hHhhhhsssshhh..",
      "....hhHhhhmmhhHh..",
      "....hhhHhhhhhhh...",
      ".....hhHhhhHhh....",
      "......hhhhhhh.....",
      ".......hhhh......."], pal:{ w:"#ffffff", e:"#8d96a4", E:"#c9d0da", g:"#e3b93c" } },
    des(c) { const { sk } = c, pele = T3(this.pele), aco = T3(["#7c889c", "#56627a", "#343c4c"]), prata = T3(["#eef2f6", "#c9d0da", "#8d96a4"]), calca = T3(["#4a4458", "#322e3e", "#1e1b26"]), couro = T3(["#8a6a4c", "#6a4a30", "#42301e"]);
      capa(c, ["#d0443e", "#b8322e", "#7a1e1c"], { larg:18 });
      c.peca(g => braco(g, sk, "l", [pele, pele, pele]), g => { const m = sk.m.l, k = sk.c.l; R(g, (m.x + k.x) / 2 - 3, (m.y + k.y) / 2 - 2, 6, 5, "#c9d0da"); });
      c.peca(g => { pernaJusta(g, sk, "l", calca); bota(g, sk, "l", couro, 8); });
      c.peca(g => { pernaJusta(g, sk, "n", calca); bota(g, sk, "n", couro, 8); }, g => { const t = sk.t.n; R(g, t.x - 4, t.y - 8, 9, 2, "#f4ecd8"); });
      c.peca(g => saia(g, sk, aco, { barra:21, folga:1.5, sobe:4 }), g => { [-6, -2, 2, 6].forEach(dx => R(g, sk.hip.x + dx, sk.hip.y + 1, 1, 8, "#343c4c")); R(g, 0, CHAO - 23, CW, 1, "#c9d0da"); });
      c.peca(g => tronco(g, sk, aco, { peito:2 }), g => { const p = sk.pesc, h = sk.hip, a = sk.o.n, b = sk.o.l; [5, 9, 13].forEach(dy => linha(g, a.x - 4, p.y + dy, b.x + 6, p.y + dy, "#343c4c")); linha(g, p.x + 1, p.y + 3, p.x + 2, h.y - 7, "#7c889c");   /* couraça de placas: riscos de emenda e o friso do meio */
        R(g, h.x - 11, h.y - 6, 24, 3, "#6a4a30"); R(g, h.x, h.y - 7, 4, 5, "#e3b93c"); R(g, h.x + 1, h.y - 6, 1, 1, "#fff0a0"); R(g, p.x - 5, p.y, 12, 2, "#b8322e"); });
      c.cabeca();
      c.peca(g => { braco(g, sk, "n", [pele, pele, pele]); disco(g, sk.o.n.x - .5, sk.o.n.y + 1, 9, prata); }, g => { const m = sk.m.n, k = sk.c.n, a = sk.o.n, x = (m.x * 2 + k.x) / 3, y = (m.y * 2 + k.y) / 3; R(g, x - 3, y - 3, 7, 6, "#c9d0da"); R(g, x - 3, y - 3, 7, 1, "#ffffff"); R(g, x - 3, y + 2, 7, 1, "#8d96a4"); R(g, a.x - 4, a.y + 4, 8, 1, "#8d96a4"); });
      return {}; } };

  FICHAS.poseidon = { nome:"Poseidon", deus:true, m:{ perna:[14, 14], tronco:20, omb:17, cint:12, braco:[9.5, 9.5], gP:[7.4, 6, 4.8], gB:[6.4, 5.4, 4.6] },
    pele:["#f0d2b0", "#d6aa84", "#a07654"], iris:["#18b0b8", "#a8f4f0"], cabelo:["#6ad0c4", "#2c9088", "#175852"], sobr:"#175852", aura:"#5fd0e8", pose:{ mn:[17, 6], ml:[8, 4] }, armaAng:.14,
    cabeca:{ ox:10, oy:9, l:[
      "....c...c...c.....",
      "....c..cCc..c.....",
      "...cCc.cCc.cCc....",
      "...ccccccccccc....",
      "..hhHHHHHHHhhhh...",
      ".hHHhhhhhhhhhhhh..",
      ".hHhhhsssssssSSs..",
      "hHhhhssBBBBsBBBs..",
      "hHhHhdsKKKsssKKs..",
      "hhHhhdsWIKsssIKS..",
      "hHhhHhdssssssssd..",
      ".hHhhHbbbsssbbb...",
      ".hhHhhbLbbmmbLb...",
      "..hHhhhbbLbbbb....",
      "..hhHhh.bbLbb.....",
      "...hhHh..bbb......",
      "...hhh............"], pal:{ c:"#e3c95a", C:"#fff6c0", b:"#8fe0d4", L:"#d8fff6" } },
    des(c) { const { sk } = c, pele = T3(this.pele), azul = T3(["#3ca0c0", "#1c6480", "#104458"]), ouro = T3(["#fff6c0", "#e3c95a", "#a88a2a"]), cab = T3(this.cabelo), O = "#e3c95a";
      c.atras(g => { const k = sk.cab; poli(g, [[k.x - 9, k.y - 3], [k.x - 1, k.y - 3], [k.x - 2, k.y + 20], [k.x - 6, k.y + 26], [k.x - 13, k.y + 21], [k.x - 12, k.y + 8]], cab); }, g => { const k = sk.cab; linha(g, k.x - 6, k.y + 4, k.x - 8, k.y + 22, "#175852"); linha(g, k.x - 9, k.y + 6, k.x - 11, k.y + 19, "#6ad0c4"); });
      c.peca(g => braco(g, sk, "l", [pele, pele, pele]), g => { const m = sk.m.l; R(g, m.x - 5, m.y - 2, 2, 5, O); });
      c.peca(g => { pernaJusta(g, sk, "l", pele); pe(g, sk.t.l, pele); });
      c.peca(g => { pernaJusta(g, sk, "n", pele); pe(g, sk.t.n, pele); });
      c.peca(g => saia(g, sk, azul, { barra:6, folga:1.5, sobe:5 }), g => { const h = sk.hip; [-5, 0, 6].forEach(dx => linha(g, h.x + dx * .7, h.y + 2, h.x + dx * 1.4, CHAO - 8, "#104458")); for (let x = 0; x < CW; x++) R(g, x, CHAO - 9 - (Math.floor(x / 2) % 2), 1, 1, "#aef0e6"); R(g, h.x - 11, h.y - 5, 24, 2, O); R(g, h.x - 11, h.y - 3, 24, 1, "#a88a2a"); });
      c.peca(g => tronco(g, sk, pele, { peito:2 }), g => { const a = sk.o.n, b = sk.o.l, h = sk.hip; poli(g, [[a.x - 2, a.y - 3], [a.x + 3, a.y - 3], [b.x + 7, h.y - 7], [b.x + 7, h.y - 2], [b.x + 2, h.y - 2]], "#1c6480"); linha(g, a.x + 3, a.y - 2, b.x + 6, h.y - 7, "#3ca0c0"); R(g, h.x - 11, h.y - 5, 24, 2, O); });
      c.cabeca();
      c.peca(g => { braco(g, sk, "n", [pele, pele, pele]); disco(g, sk.o.n.x - .5, sk.o.n.y + 1, 8, ouro); }, g => { const a = sk.o.n, m = sk.m.n; R(g, a.x - 4, a.y + 1, 7, 1, "#a88a2a"); R(g, a.x - 3, a.y + 3, 6, 1, "#a88a2a"); R(g, m.x - 5, m.y - 2, 2, 5, O); });
      return {}; } };

  FICHAS.hades = { nome:"Hades", deus:true, m:{ perna:[14, 14], tronco:20, omb:15, cint:11, braco:[9.5, 9.5], gP:[6.6, 5.6, 4.6], gB:[5.4, 4.8, 4.2] },
    pele:["#ece4f4", "#bdb2cc", "#8a7e9c"], iris:["#c8a0ff", "#e8d8ff"], cabelo:["#6a5488", "#44325e", "#241a36"], sobr:"#5a4e6c", aura:"#a070ff", pose:{ mn:[16.5, 6], ml:[7, 7] }, armaAng:.14,
    cabeca:{ ox:9, oy:8, l:[
      "......ccccc.....",
      "....ccCCCCCcc...",
      "...cCCCCccccccc.",
      "..cCCcccccccccc.",
      "..cCccccxxxxxxcc",
      ".cCcccxdddddddxc",
      ".cCccxdsBBBsBBsc",
      ".cCccxdsKKKssKKs",
      ".cCccxdsIIKssIKS",
      ".cCcccxdsssssssd",
      ".cCcccxdssssssss",
      "..cCccxddsssmms.",
      "..cCcccxdssssss.",
      "..ccCcccxddsss..",
      "...ccCccccx.....",
      "...cccCcccc....."], pal:{ c:"#44325e", C:"#6a5488", x:"#241a36" } },
    des(c) { const { sk } = c, pele = T3(this.pele), manto = T3(["#4e3e68", "#2e2240", "#181024"]), bota = T3(["#3a2e4a", "#221a2e", "#120c1a"]), Rx = "#a070ff";
      capa(c, ["#34264a", "#1c1428", "#0c0812"], { larg:17, barra:2 });
      c.peca(g => braco(g, sk, "l", [manto, manto, pele], { manga:1 }));
      c.peca(g => pe(g, sk.t.l, bota)); c.peca(g => pe(g, sk.t.n, bota));
      c.peca(g => saia(g, sk, manto, { barra:2, folga:2, sobe:5 }), g => { const h = sk.hip; [-6, -2, 7].forEach(dx => linha(g, h.x + dx * .7, h.y + 2, h.x + dx * 1.6, CHAO - 3, "#181024")); R(g, 0, CHAO - 4, CW, 1, Rx); R(g, h.x + 1, h.y - 2, 4, 24, "#181024"); [2, 8, 14, 20].forEach(dy => R(g, h.x + 2, h.y + dy, 2, 2, Rx)); });
      c.peca(g => tronco(g, sk, manto), g => { const p = sk.pesc, h = sk.hip; linha(g, p.x - 3, p.y + 1, p.x + 2, p.y + 8, Rx); linha(g, p.x + 6, p.y + 1, p.x + 2, p.y + 8, Rx); R(g, h.x - 9, h.y - 6, 20, 2, "#8a7e9c"); mapa(g, Math.round(h.x), Math.round(h.y) - 8, ["www", "wkw", "www", ".w."], { w:"#ece4f4", k:"#181024" }); });
      c.cabeca();
      c.peca(g => braco(g, sk, "n", [manto, manto, pele], { manga:1.6 }), g => { const m = sk.m.n; R(g, m.x - 5, m.y - 3, 1, 6, Rx); });
      return {}; } };

  FICHAS.apolo = { nome:"Apolo", deus:true, m:{ perna:[14, 14], tronco:18, omb:14, cint:10, braco:[9, 9], gP:[6.6, 5.4, 4.4], gB:[5.2, 4.6, 4] },
    pele:["#fde2ba", "#ecc090", "#bc8c5e"], iris:["#e89a18", "#ffe07a"], cabelo:["#fff0a0", "#eeb83a", "#a8741e"], sobr:"#a8741e", aura:"#ffd257", pose:{ mn:[15, 9], ml:[7, 8] },
    cabeca:{ ox:9, oy:11, l:[
      "......y...y.....",
      "...y..y..y..y...",
      "....y.yy.y.y....",
      "....hhhhhhhhy...",
      "...hHHHHHHHhhh..",
      "..hHHHhHHhhhhhh.",
      "..yyyyyyyyyyyyy.",
      ".hHHhhhHhhhhhhhs",
      ".hHhhhhshhsssSSs",
      ".hHhhssBBBssBBss",
      ".hhHhdsKKKsssKKs",
      ".hHhhdsWIKsssIKS",
      "..hHhdsWiissiisd",
      "..hhHhdsssssssss",
      "...hh.ddssssmms.",
      "...h...dsssssss.",
      "........ddsss..."], pal:{ y:"#ffd257" } },
    des(c) { const { sk } = c, pele = T3(this.pele), branco = T3(["#ffffff", "#f0e6cc", "#bcae8c"]), ouro = T3(["#fff0a0", "#f2c84a", "#b08a2a"]), couro = T3(["#b08050", "#8a5a2b", "#5c3a1a"]), O = "#f2c84a";
      c.atras(g => { const a = sk.o.n; poli(g, [[a.x - 7, a.y - 3], [a.x - 3, a.y - 5], [a.x + 2, a.y + 13], [a.x - 2, a.y + 15]], couro); }, g => { const a = sk.o.n; R(g, a.x - 6, a.y - 2, 4, 1, O); });
      c.atras(g => { const a = sk.o.n; [[-8, -9], [-6, -10], [-4, -9]].forEach(([dx, dy]) => { R(g, a.x + dx, a.y + dy, 1, 6, "#fff0a0"); R(g, a.x + dx - 1, a.y + dy, 3, 2, O); }); }, null, { liso:true });   // a aljava e as flechas, nas costas
      c.peca(g => braco(g, sk, "l", [pele, pele, pele]), g => { const m = sk.m.l; R(g, m.x - 5, m.y - 2, 2, 5, O); });
      c.peca(g => { pernaJusta(g, sk, "l", pele); pe(g, sk.t.l, ouro); }, g => { const t = sk.t.l; R(g, t.x - 3, t.y - 4, 7, 1, O); });
      c.peca(g => { pernaJusta(g, sk, "n", pele); pe(g, sk.t.n, ouro); }, g => { const t = sk.t.n; R(g, t.x - 3, t.y - 4, 7, 1, O); R(g, t.x - 3, t.y - 8, 7, 1, O); });
      c.peca(g => saia(g, sk, branco, { barra:18, folga:1.5, sobe:5 }), g => { const h = sk.hip; [-4, 0, 5].forEach(dx => linha(g, h.x + dx * .7, h.y + 1, h.x + dx * 1.3, CHAO - 19, "#d8ccb0")); R(g, 0, CHAO - 20, CW, 1, O); });
      c.peca(g => tronco(g, sk, pele, { peito:1.5 }), g => { const a = sk.o.n, b = sk.o.l, h = sk.hip; poli(g, [[b.x - 3, b.y - 3], [b.x + 5, b.y - 3], [b.x + 7, h.y + 3], [a.x - 8, h.y + 3], [a.x - 7, h.y - 8]], "#f0e6cc"); linha(g, b.x - 3, b.y - 2, a.x - 6, h.y - 8, "#bcae8c"); linha(g, b.x + 1, b.y + 2, a.x - 2, h.y - 6, "#d8ccb0");
        R(g, h.x - 9, h.y - 5, 20, 2, O); R(g, h.x - 9, h.y - 3, 20, 1, "#b08a2a"); R(g, b.x - 1, b.y - 3, 3, 3, O); });
      c.cabeca();
      c.peca(g => braco(g, sk, "n", [pele, pele, pele]), g => { const m = sk.m.n, k = sk.c.n, x = (m.x * 2 + k.x) / 3, y = (m.y * 2 + k.y) / 3; R(g, x - 3, y - 2, 6, 4, O); R(g, x - 3, y - 2, 6, 1, "#fff0a0"); });
      return { arma:arma("arco") }; } };

  FICHAS.loki = { nome:"Loki", deus:true, m:{ perna:[14, 14], tronco:18, omb:13, cint:9.5, braco:[9, 9], gP:[6, 5, 4.2], gB:[4.8, 4.2, 3.8] },
    pele:["#f6e2ce", "#dcc0a6", "#a88c78"], iris:["#2fb040", "#a8f0a0"], cabelo:["#e8843a", "#b85a20", "#7a3810"], sobr:"#7a3810", aura:"#7af07a", pose:{ mn:[12, 5], ml:[11, 9] },
    cabeca:{ ox:8, oy:11, l:[
      "g.................",
      "vv.............g..",
      ".vvv.........ppp..",
      "..vvvv.....pppp...",
      "...vvvVVvpPPpp....",
      "...vVVVvpPPPppp...",
      "..vVVvvvppPpppp...",
      "..vvvvvvppppppp...",
      "..vvvsssssssssSs..",
      "..vvssBBBsssBBs...",
      "..vvdsKKKsssKKs...",
      "..vvdsWIKsssIKS...",
      "..vvdsWiisssiid...",
      "..vvvdsssssssss...",
      "...vvddssmmmms....",
      "...vvvdssssss.....",
      "....vvvddss......."], pal:{ v:"#3c7448", V:"#58b064", p:"#4a2e7a", P:"#7a52b8", g:"#e3b93c" } },
    des(c) { const { sk } = c, pele = T3(this.pele), verde = T3(["#58b064", "#3c7448", "#183420"]), roxo = T3(["#7a52b8", "#4a2e7a", "#241a3a"]), bota = T3(["#3a5a3e", "#24402a", "#12241a"]), O = "#e3b93c";
      capa(c, ["#7a52b8", "#4a2e7a", "#241a3a"], { larg:12, barra:14 });
      c.peca(g => braco(g, sk, "l", [verde, verde, pele]));
      c.peca(g => { pernaJusta(g, sk, "l", roxo); bota && pe(g, sk.t.l, bota); R(g, sk.t.l.x + 5, sk.t.l.y, 1, 2, bota); });
      c.peca(g => { pernaJusta(g, sk, "n", roxo); pe(g, sk.t.n, bota); R(g, sk.t.n.x + 5, sk.t.n.y, 1, 2, bota); });
      c.peca(g => saia(g, sk, verde, { barra:19, folga:1.5, sobe:4 }), g => { const yb = CHAO - 19; g.globalCompositeOperation = "destination-out"; for (let x = 0; x < CW; x += 4) { R(g, x, yb - 1, 2, 1, "#000"); R(g, x, yb - 2, 1, 1, "#000"); } g.globalCompositeOperation = "source-atop"; });
      c.peca(g => tronco(g, sk, verde), g => { const p = sk.pesc, h = sk.hip; [[-3, 6], [2, 9], [-2, 12], [4, 5]].forEach(([dx, dy]) => mapa(g, Math.round(p.x) + dx, Math.round(p.y) + dy, [".p.", "pPp", ".p."], { p:"#4a2e7a", P:"#7a52b8" })); for (let i = -4; i <= 6; i++) R(g, p.x + i, p.y + 1 + (Math.abs(i) % 2), 1, 2, O); R(g, h.x - 8, h.y - 6, 18, 2, O); R(g, h.x - 8, h.y - 4, 18, 1, "#a8842a"); });
      c.cabeca();
      c.peca(g => braco(g, sk, "n", [verde, verde, pele]), g => { const m = sk.m.n; R(g, m.x - 4, m.y - 2, 1, 5, O); });
      return { arma:arma("adaga"), arma2:arma("adaga2") }; } };

  /* ---------- o deus desperto: a mesma mudança pros seis, cada um na cor dele. Olhos acesos e cabelo puxado pra cor (na cabeça),
     e aqui a energia: um contorno claro em volta do corpo todo e labaredas subindo da cabeça e dos ombros (ficam atrás, na capa, e balançam com ela) ---------- */
  function energia(corpo, tras, au) { const [cv, g] = tela(CW, CH); g.drawImage(tras, 0, 0); g.drawImage(corpo, 0, 0); const d = g.getImageData(0, 0, CW, CH).data, A = (x, y) => x >= 0 && y >= 0 && x < CW && y < CH && d[(y * CW + x) * 4 + 3] > 0, gt = tras.getContext("2d"), cl = mix(au, "#ffffff", .6);
    gt.globalCompositeOperation = "destination-over";
    for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) { if (A(x, y)) continue; const p1 = A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1); if (p1) { gt.fillStyle = cl; gt.fillRect(x, y, 1, 1); continue; }
      const p2 = A(x - 2, y) || A(x + 2, y) || A(x, y - 2) || A(x, y + 2) || A(x - 1, y - 1) || A(x + 1, y - 1) || A(x - 1, y + 1) || A(x + 1, y + 1); if (p2 && ((x + y) & 1)) { gt.fillStyle = au; gt.fillRect(x, y, 1, 1); } }
    for (let x = 0; x < CW; x++) { let top = -1; for (let y = 0; y < CH; y++) if (A(x, y)) { top = y; break; } if (top < 0 || top > 44) continue; const h = 3 + ((x * 7919 + 13) % 6); for (let k = 0; k < h; k++) { const yy = top - 3 - k; if (yy < 0) break; if (k > 1 && ((x + k) & 1)) continue; gt.fillStyle = k > h - 3 ? "#ffffff" : k > 1 ? cl : au; gt.fillRect(x, yy, 1, 1); } }
    gt.globalCompositeOperation = "source-over"; }

  /* ---------- monta um lutador numa pose ---------- */
  const CACHE = new Map();
  function faz(ch, o = {}) { const F = FICHAS[ch]; if (!F) return null; const pose = POSES[o.pose] ? o.pose : "base", desp = !!(o.desp && F.deus), chave = ch + "|" + pose + (desp ? "|d" : ""); let V = CACHE.get(chave); if (V) return V;
    const P = { ...POSES.base, ...(F.pose || {}), ...(pose === "base" ? {} : POSES[pose]), ...((F.poses || {})[pose] || {}) }, sk = ossos(F.m, P), [corpo, G] = tela(CW, CH), [tras, GT] = tela(CW, CH);
    const c = { sk, F, pose, desp, peca:(pinta, det, op) => peca(G, pinta, det, op), atras:(pinta, det, op) => peca(GT, pinta, det, op),
      cabeca:() => { const H = F.cabeca, x = Math.round(sk.cab.x) - H.ox, y = Math.round(sk.cab.y) - H.oy, au = F.aura || "#ffffff", ir = desp ? ["#ffffff", "#ffffff"] : F.iris, cb = desp ? F.cabelo.map((k, i) => mix(k, au, i ? .2 : .1)) : F.cabelo;
        peca(G, g => pescoco(g, sk, F.pele[1]), null, { liso:true, cont:false });
        peca(G, g => mapa(g, x, y, H.l, { S:F.pele[0], s:F.pele[1], d:F.pele[2], H:cb[0], h:cb[1], x:cb[2], W:OLHO.W, K:desp ? mix(au, "#000000", .25) : OLHO.K, I:ir[0], i:ir[1], B:F.sobr || F.cabelo[2], m:mix(F.pele[2], "#5a1a1a", .45), ...(H.pal || {}) }), null, { liso:true }); } };
    const ex = F.des(c) || {};
    { const [pu, gp] = tela(CW, CH), m = sk.m.n; peca(gp, g => disco(g, m.x, m.y, 4.4, T3(F.pele))); c.punho = pu; }   // a mão de cá, de novo, por cima do cabo da arma
    if (desp) energia(corpo, tras, F.aura || "#ffffff");
    let topo = CH; { const d = G.getImageData(0, 0, CW, CH).data; busca: for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) if (d[(y * CW + x) * 4 + 3]) { topo = y; break busca; } }
    V = { lut:true, corpo, tras, ch, pose, desp, cx:CX, pe:CHAO - 1, topo, pesc:Math.round(sk.hip.y) - 4, ombro:Math.round(sk.o.n.y), mao:{ x:Math.round(sk.m.n.x), y:Math.round(sk.m.n.y) }, mao2:{ x:Math.round(sk.m.l.x), y:Math.round(sk.m.l.y) }, larg:F.m.omb + 8, perfil:true,
      cara:{ x:Math.round(sk.cab.x) - 8, y:Math.round(sk.cab.y) - 9 }, alt:CHAO - topo, arma:ex.arma || null, arma2:ex.arma2 || null, armaAng:F.armaAng == null ? null : F.armaAng, punho:c.punho, nome:F.nome };
    CACHE.set(chave, V); return V; }

  /* ---------- folha de conferência (teste): todos os pedidos lado a lado, ampliados ---------- */
  function folha(lista, esc = 5, armaDe) { const n = lista.length, col = Math.min(n, 6), lin = Math.ceil(n / col), [cv, g] = tela(col * CW * esc, lin * CH * esc), [b, gb] = tela(col * CW, lin * CH);
    gb.fillStyle = "#7f8aa0"; gb.fillRect(0, 0, b.width, b.height);
    lista.forEach((it, i) => { const V = faz(it.ch, it); if (!V) return; const x = (i % col) * CW, y = Math.floor(i / col) * CH; gb.fillStyle = i % 2 ? "#8a94a8" : "#77829a"; gb.fillRect(x, y, CW, CH); gb.fillStyle = "#5c6680"; gb.fillRect(x, y + CHAO, CW, CH - CHAO);
      const A = V.arma || (armaDe && armaDe(it.ch)), des = (W, m) => { if (!W) return; gb.save(); gb.translate(x + m.x, y + m.y); gb.rotate(W.ang + (it.gira || 0)); gb.drawImage(W.c, -AX, -AY); gb.restore(); };
      gb.drawImage(V.tras, x, y); des(V.arma2, V.mao2); gb.drawImage(V.corpo, x, y); des(A, V.mao); });
    g.drawImage(b, 0, 0, cv.width, cv.height); return cv; }

  return { faz, folha, FICHAS, POSES, CW, CH, tem:ch => !!FICHAS[ch] };
})();
