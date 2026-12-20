/* ================= 20/12 (pedido do quito): camadas com cara própria =================
   Antes, várias camadas usavam o desenho de outra (Fósseis = Pedra, Rio subterrâneo = Gelo,
   Jardim de cristais = Cavernas) e a Rocha-mãe ficava quase vazia. Agora cada uma ganha o que o nome promete:
   - Fósseis: esqueleto de dinossauro, amonites, trilobites, peixe fóssil e folha de samambaia;
   - Cavernas escuras: cogumelos que brilham, morcegos pendurados e teia de aranha;
   - Rio subterrâneo: correntezas de água com brilho e espuma, poças e o peixe cego;
   - Gelo: cristais de gelo, bolhas congeladas, pingentes e (às vezes) um mamute congelado;
   - Jardim de cristais: tufos de cristais coloridos e brilhantes;
   - Magma: bolsões de lava com crosta e lascas de obsidiana;
   - Rocha-mãe: veios de quartzo, granito pintadinho, granadas e diamantes;
   - Núcleo: gotas de ferro derretido; Outro lado: nuvens fofas e passarinhos.
   Tudo é desenhado UMA vez, no pedaço do subsolo que já fica guardado (cache do mundo.js),
   então não pesa nada a mais por quadro, nem no celular.
   Pra voltar como era: troque CAMADAS_VIVAS pra false. */
var CAMADAS_VIVAS = true;
(function () {
  if (!CAMADAS_VIVAS || typeof chunk !== "function") return;

  /* ---------- pincéis (em "pixels" do mundo: PX) ---------- */
  const mapa = (linhas, cores) => { const m = new Map(); linhas.forEach((l, j) => [...l].forEach((ch, i) => { if (cores[ch]) m.set(i + "," + j, cores[ch]); })); return m; };
  function pinta(g, x0, y0, px, contorno) {
    x0 = snap(x0); y0 = snap(y0);
    if (contorno) { g.fillStyle = contorno; for (const k of px.keys()) { const c = k.indexOf(","), i = +k.slice(0, c), j = +k.slice(c + 1);
      if (!px.has((i + 1) + "," + j)) g.fillRect(x0 + (i + 1) * PX, y0 + j * PX, PX, PX); if (!px.has((i - 1) + "," + j)) g.fillRect(x0 + (i - 1) * PX, y0 + j * PX, PX, PX);
      if (!px.has(i + "," + (j + 1))) g.fillRect(x0 + i * PX, y0 + (j + 1) * PX, PX, PX); if (!px.has(i + "," + (j - 1))) g.fillRect(x0 + i * PX, y0 + (j - 1) * PX, PX, PX); } }
    for (const [k, cor] of px) { const c = k.indexOf(","); g.fillStyle = cor; g.fillRect(x0 + (+k.slice(0, c)) * PX, y0 + (+k.slice(c + 1)) * PX, PX, PX); }
  }
  function brilho(g, x, y, r, cor, a) {               // halo em degraus (cara de pixel art), já "assado" no pedaço
    const a0 = g.globalAlpha; g.fillStyle = cor;
    for (let k = 3; k >= 1; k--) { const rr = snap(r * k / 3); g.globalAlpha = a * (4 - k) / 4; g.fillRect(snap(x) - rr, snap(y) - snap(rr * .6), rr * 2, snap(rr * 1.2)); g.fillRect(snap(x) - snap(rr * .6), snap(y) - rr, snap(rr * 1.2), rr * 2); }
    g.globalAlpha = a0;
  }
  const P = (g, i, j, x0, y0, cor) => { g.fillStyle = cor; g.fillRect(snap(x0) + i * PX, snap(y0) + j * PX, PX, PX); };

  /* ---------- desenhos prontos ---------- */
  const OSSO = { b: "#efe3c4", s: "#c4b08a", d: "#5a4630", e: "#2a1d14" };
  const TRILOBITE = mapa(["..bbb..", ".bsbsb.", "bbsbsbb", ".dbdbd.", "bsbsbsb", ".dbdbd.", "bsbsbsb", ".dbdbd.", "..bsb..", "...b..."], { b: "#d9c39a", s: "#a8906a", d: "#6e5a40" });
  const PEIXE_F = mapa([".bb..b.b.b.b..b.", "bbbb.b.b.b.b.bb.", "bebbbbbbbbbbbbbb", "bbbb.b.b.b.b.bb.", ".bb..b.b.b.b..b."], OSSO);
  const CRANIO = mapa(["..bbbb...", ".bbbbbbb.", "bbebbbbbb", "bbbbbbbbs", ".bsbsbsb.", "..s.s.s.."], OSSO);
  const SAMAMBAIA = mapa(["...s...", "..sss..", ".s.s.s.", "..sss..", "s.sss.s", ".sssss.", "s..s..s", ".s.s.s.", "...s...", "...s..."], { s: "#3d3528" });
  const MORCEGO = mapa(["d...d", "ddddd", ".dvd.", "dd.dd"], { d: "#1a1220", v: "#ff5a5a" });
  const PEIXE_CEGO = mapa(["..pp...", ".pppp.p", "pppppppp", ".pppp.p", "..pp..."], { p: "#f4c6d0" });
  const MAMUTE = mapa([
    "......hhhhhh.......",
    "....hhHHHHHHhh.....",
    "...hHHHHHHHHHHh....",
    "..hhehhhhhhhhhhhh..",
    "..hhhhhhhhhhhhhhh..",
    ".thhhhhhhhhhhhhhhh.",
    "t.hhhhhhhhhhhhhhhh.",
    "t.hh.hhhhhhhhhhhhh.",
    "t..h.hhshhs.hhshhs.",
    ".tt..hh.hh..hh.hh..",
    ".....dd.dd..dd.dd.."], { h: "#7a4a2a", H: "#9a643a", s: "#5a341c", e: "#1a0e08", t: "#f2ead6", d: "#3a2214" });
  const DIAMANTE = mapa([".wcw.", "wcccl", ".clc.", "..c.."], { w: "#ffffff", c: "#9feaff", l: "#4fb8e0" });
  const PASSARO = mapa(["d...d", ".d.d.", "..d.."], { d: "#2c4a6e" });

  function amonite(g, x, y, r) {                      // concha enrolada: disco de osso + sulco em espiral
    const m = new Map(), R = 5 + (r() * 2 | 0);
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) if (i * i + j * j <= R * R + 1) m.set(i + "," + j, (i + j) < -R * .5 ? "#e7d3a6" : (i + j) > R * .6 ? "#a8875a" : "#cfb380");
    for (let a = 0; a < Math.PI * 4.2; a += .18) { const rr = .7 + a * (R - .6) / (Math.PI * 4.2), i = Math.round(Math.cos(a) * rr), j = Math.round(Math.sin(a) * rr); if (m.has(i + "," + j)) m.set(i + "," + j, "#6b5234"); }
    pinta(g, x, y, m, "#2a1d14");
  }
  function dino(g, x, y) {                            // esqueleto de dinossauro deitado: crânio, pescoço, espinha, costelas, pernas e cauda
    const m = new Map(), b = (i, j, c) => m.set(i + "," + j, c || OSSO.b), esp = [];
    for (let i = 8; i <= 34; i++) { const t = (i - 8) / 26, j = Math.round(4 - Math.sin(Math.min(1, t * 1.6) * Math.PI) * 2 + Math.max(0, t - .6) * 9); esp.push([i, j]); b(i, j); if (i % 2 === 0 && i < 30) b(i, j - 1, OSSO.s); }
    [[6, 3], [7, 3], [5, 4], [6, 4]].forEach(([i, j]) => b(i, j));                                       // pescoço
    esp.forEach(([i, j]) => { if (i >= 12 && i <= 22 && i % 2 === 0) { const n = 3 + (i > 14 && i < 20 ? 1 : 0); for (let k = 1; k <= n; k++) b(i + (k > 2 ? 1 : 0), j + k, k === n ? OSSO.s : OSSO.b); } });   // costelas
    const pe = (i0, j0) => { for (let k = 1; k <= 6; k++) b(i0 + (k < 4 ? 0 : 1), j0 + k); b(i0 + 2, j0 + 7, OSSO.s); b(i0 + 1, j0 + 7); b(i0 + 3, j0 + 7, OSSO.s); };
    pe(12, 5); pe(24, 4);
    for (const [k, c] of CRANIO) { const cc = k.indexOf(","); m.set((+k.slice(0, cc) - 3) + "," + (+k.slice(cc + 1)), c); }
    pinta(g, x, y, m, "#2a1d14");
  }
  function cristais(g, x, y, r, paleta, luz) {             // tufo de prismas: face clara à esquerda, escura à direita, ponta e reflexo
    const n = 3 + (r() * 3 | 0), m = new Map(), cor = paleta[(r() * paleta.length) | 0];
    brilho(g, x + PX * 2, y - PX * 7, PX * 14, cor[0], luz == null ? .18 : luz);
    for (let q = 0; q < n; q++) { const meioQ = Math.abs(q - (n - 1) / 2), alt = Math.round((12 - meioQ * 3) * (.7 + r() * .5)) + 3, base = (q - (n - 1) / 2) * 3, inc = (q - (n - 1) / 2) * .12;
      for (let k = 0; k < alt + 2; k++) { const i0 = Math.round(base + inc * k), larg = k >= alt ? (k === alt ? 2 : 1) : 3;
        for (let w = 0; w < larg; w++) { const i = i0 + w + (k >= alt ? (k === alt ? 0 : 1) : 0), c = w === 0 ? cor[1] : w === larg - 1 && larg > 1 ? cor[2] : cor[0]; m.set(i + "," + (-k), c); } }
      m.set(Math.round(base) + "," + (-(1 + (r() * (alt - 2) | 0))), "#ffffff"); }
    pinta(g, x, y, m, "#120a1c");
  }
  function corrente(g, x0, y0, comp, r) {             // rio subterrâneo: faixa d'água ondulada com espuma, reflexo e pedras molhadas na beira
    const m = new Map(), alt = 5 + (r() * 4 | 0), fase = r() * 9, borda = [];
    for (let i = 0; i < comp; i++) { const fim = Math.min(i, comp - 1 - i), a = Math.min(alt, 1 + fim), topo = Math.round(Math.sin(i * .21 + fase) * 1.3);
      for (let j = 0; j < a; j++) m.set(i + "," + (topo + j), j === 0 ? (i % 7 === 3 ? "#ffffff" : "#a8ecff") : j === 1 ? ((i + 2) % 5 === 0 ? "#e6fbff" : "#57c8ec") : j === a - 1 ? "#1d5f80" : (i * 3 + j * 7) % 13 === 0 ? "#8fe0f8" : "#3a9cc8");
      borda.push([i, topo + a]); }
    brilho(g, x0 + comp * PX / 2, y0 + PX * 3, comp * PX * .45, "#57c8ec", .1); pinta(g, x0, y0, m, "#0b1e28");
    borda.forEach(([i, j]) => { if ((i * 7 + fase * 10 | 0) % 5 === 0) P(g, i, j + 1, x0, y0, "#4a6878"); });
    if (comp > 24 && r() < .55) pinta(g, x0 + PX * (6 + (r() * (comp - 14) | 0)), y0 + PX * Math.max(0, Math.round(alt / 2) - 2), PEIXE_CEGO, null);
    for (let q = 0; q < 3; q++) { const i = (r() * comp) | 0; for (let k = 2; k < 2 + (r() * 4 | 0); k++) P(g, i, -k - 1, x0, y0, k === 2 ? "#5ab8d8" : "#2a6078"); }   // pingos caindo do teto
  }
  function lava(g, x, y, r) {
    const R = 3 + (r() * 3 | 0), Ry = Math.max(2, R - 1), m = new Map();
    brilho(g, x, y, PX * (R + 8), "#ff8a2a", .22);
    for (let j = -Ry; j <= Ry; j++) for (let i = -R; i <= R; i++) { const d = (i * i) / (R * R) + (j * j) / (Ry * Ry); if (d > 1) continue; m.set(i + "," + j, d > .7 ? "#3a1410" : d > .45 ? "#ff5a36" : (h(i, j + R) < .3 ? "#fff0b0" : "#ffd257")); }
    pinta(g, x, y, m, "#1a0806");
  }
  function cogumelos(g, x, y, r) {
    const n = 2 + (r() * 3 | 0);
    brilho(g, x + PX * 3, y - PX * 3, PX * 12, "#57e0e6", .2);
    for (let q = 0; q < n; q++) { const i0 = q * 3 + (r() * 2 | 0), a = 2 + (r() * 3 | 0), m = new Map();
      for (let k = 0; k < a; k++) m.set("1," + (-k), "#e8f4f0");
      for (let i = -1; i <= 3; i++) m.set(i + "," + (-a), i === 0 || i === 1 ? "#a8fff4" : "#36c8c8"); m.set("0," + (-a - 1), "#36c8c8"); m.set("1," + (-a - 1), "#57e0e6"); m.set("2," + (-a - 1), "#2a9a9a");
      m.set((r() < .5 ? 0 : 2) + "," + (-a), "#ffffff");
      pinta(g, x + i0 * PX, y, m, "#0a1416"); }
  }
  function teia(g, x, y) {
    g.fillStyle = "rgba(220,220,235,.45)";
    for (let k = 0; k < 9; k++) { g.fillRect(snap(x) + k * PX, snap(y), PX, PX); g.fillRect(snap(x), snap(y) + k * PX, PX, PX); g.fillRect(snap(x) + k * PX, snap(y) + k * PX, PX, PX); }
    [3, 6].forEach(a => { for (let k = 0; k <= a; k++) g.fillRect(snap(x) + k * PX, snap(y) + (a - k) * PX + PX, PX, PX); });
  }
  function bolhas(g, x, y, r) { for (let q = 0; q < 5; q++) { const bx = x + (r() - .5) * PX * 14, by = y + (r() - .5) * PX * 10; g.fillStyle = "#cfe9f6"; g.fillRect(snap(bx), snap(by), PX, PX); g.fillStyle = "#8fbcd6"; g.fillRect(snap(bx) + PX, snap(by) + PX, PX, PX); } }
  function pingentes(g, x, y, r) { for (let q = 0; q < 6; q++) { const a = 2 + (r() * 5 | 0); for (let k = 0; k < a; k++) { g.fillStyle = k === a - 1 ? "#ffffff" : k === 0 ? "#7fb4d4" : "#c4e6f6"; g.fillRect(snap(x) + q * 2 * PX, snap(y) + k * PX, PX, PX); } } }
  function mamute(g, x, y) {
    const m = new Map(); for (let j = -2; j < 13; j++) for (let i = -2; i < 21; i++) { const borda = (i < -1 || i > 19 || j < -1 || j > 11); if (borda && ((i + j) & 1)) continue; m.set(i + "," + j, j < 1 ? "#e4f4fc" : (i + j) % 9 === 0 ? "#d6eefa" : "#a8d4ec"); }
    pinta(g, x, y, m, "#2a4a66");
    const a0 = g.globalAlpha; g.globalAlpha = .78; pinta(g, x, y, MAMUTE, null); g.globalAlpha = a0;
    g.fillStyle = "rgba(255,255,255,.55)"; for (let k = 0; k < 5; k++) g.fillRect(snap(x) + (14 + k) * PX, snap(y) + (k - 1) * PX, PX, PX);   // reflexo no bloco
  }
  function quartzo(g, x, y, r) { let i = 0, j = 0; const n = 18 + (r() * 16 | 0), d = r() < .5 ? -1 : 1;
    for (let s = 0; s < n; s++) { P(g, i - 1, j, x, y, "#0a080c"); P(g, i, j, x, y, "#f4f0fa"); P(g, i + 1, j, x, y, "#c8c0d8"); P(g, i + 2, j, x, y, "#7a7088"); if (s % 5 === 2) P(g, i - 1, j, x, y, "#ffffff"); j++; if (r() < .45) i += d; } }
  function granito(g, x, y, r) { const cores = ["#c8a0a8", "#e8e4f0", "#0a080c", "#8a6a74"]; for (let q = 0; q < 46; q++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * PX * 10; g.fillStyle = cores[(r() * 4) | 0]; g.fillRect(snap(x + Math.cos(a) * d * 1.4), snap(y + Math.sin(a) * d * .8), PX, PX); } }
  function granada(g, x, y) { brilho(g, x + PX * 2, y + PX * 2, PX * 5, "#ff3a5a", .16); pinta(g, x, y, mapa([".rr.", "rlrr", "rrrd", ".rd."], { r: "#c0203a", l: "#ff8aa0", d: "#7a1020" }), "#0a0608"); }
  function diamante(g, x, y) { brilho(g, x + PX * 2, y + PX, PX * 6, "#9feaff", .22); pinta(g, x, y, DIAMANTE, "#0a1418"); P(g, 2, -2, x, y, "#ffffff"); P(g, 2, 5, x, y, "#ffffff"); P(g, -2, 1, x, y, "#ffffff"); P(g, 6, 1, x, y, "#ffffff"); }
  function ferro(g, x, y, r) { const R = 2 + (r() * 3 | 0), m = new Map(); brilho(g, x, y, PX * (R + 6), "#fff0b0", .2);
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const d = (i * i + j * j) / (R * R); if (d > 1) continue; m.set(i + "," + j, d < .3 ? "#ffffff" : d < .65 ? "#fff0b0" : "#ffb347"); }
    pinta(g, x, y, m, "#d9661c"); }
  function nuvem(g, x, y, r) { const m = new Map(), w = 10 + (r() * 10 | 0);
    for (let i = 0; i < w; i++) { const topo = Math.round(-Math.sin(i / (w - 1) * Math.PI) * (2 + (i % 4 === 1 ? 1 : 0))); for (let j = topo; j <= 2; j++) m.set(i + "," + j, j === topo ? "#ffffff" : j === 2 ? "#cfe3f7" : "#eef6ff"); }
    pinta(g, x, y, m, "#7aa6d6"); }
  function folhaFossil(g, x, y) { pinta(g, x, y, SAMAMBAIA, null); }

  /* ---------- o que entra em cada camada (índice do LAYERS) ---------- */
  const GELO_C = [["#c4e6f6", "#ffffff", "#6fa4c8"], ["#a8d8f0", "#e8f8ff", "#4f88b0"]];
  const CRIST = [["#ff7ad9", "#ffc2ef", "#b8329a"], ["#5ee6ff", "#c8f7ff", "#2a8fb0"], ["#a35cff", "#e0c4ff", "#6a2cc0"], ["#7dffb0", "#d4ffe6", "#2aa868"], ["#ffd257", "#fff3c0", "#c48a1c"]];
  const COISAS = {
    2: [[.12, 40, 14, (g, x, y) => dino(g, x, y), "raro"], [.3, 12, 12, (g, x, y, r) => amonite(g, x + PX * 6, y + PX * 6, r)], [.24, 8, 11, (g, x, y) => pinta(g, x, y, TRILOBITE, "#2a1d14")], [.18, 17, 6, (g, x, y) => pinta(g, x, y, PEIXE_F, "#2a1d14")], [.16, 8, 11, (g, x, y) => folhaFossil(g, x, y)]],
    3: [[.45, 16, 8, (g, x, y, r) => cogumelos(g, x, y + PX * 7, r)], [.3, 6, 5, (g, x, y) => pinta(g, x, y, MORCEGO, null)], [.25, 10, 10, (g, x, y) => teia(g, x, y)]],
    4: [[.62, 0, 8, null, "rio"], [.38, 4, 4, (g, x, y, r) => { for (let q = 0; q < 4; q++) { g.fillStyle = q % 2 ? "#57e0e6" : "#2a9ab8"; g.fillRect(snap(x + r() * PX * 10), snap(y + r() * PX * 8), PX, PX); } }]],
    5: [[.42, 18, 16, (g, x, y, r) => cristais(g, x + PX * 8, y + PX * 15, r, GELO_C, .1)], [.24, 14, 10, (g, x, y, r) => bolhas(g, x + PX * 7, y + PX * 5, r)], [.24, 12, 7, (g, x, y, r) => pingentes(g, x, y, r)], [.1, 24, 16, (g, x, y) => mamute(g, x + PX * 2, y + PX * 2), "raro"]],
    6: [[.7, 18, 16, (g, x, y, r) => cristais(g, x + PX * 8, y + PX * 15, r, CRIST)], [.3, 6, 6, (g, x, y, r) => { g.fillStyle = CRIST[(r() * 5) | 0][1]; g.fillRect(snap(x), snap(y), PX, PX); g.fillRect(snap(x) - PX, snap(y) + PX, PX * 3, PX); g.fillRect(snap(x), snap(y) + PX * 2, PX, PX); }]],
    7: [[.55, 14, 10, (g, x, y, r) => lava(g, x + PX * 6, y + PX * 5, r)], [.45, 8, 8, (g, x, y, r) => { const m = new Map(), a = 3 + (r() * 4 | 0); for (let k = 0; k < a; k++) for (let i = -(a - k) / 2 | 0; i <= (a - k) / 2; i++) m.set(i + "," + (-k), i < 0 ? "#3a2a40" : "#141018"); m.set("0," + (-a + 1), "#7a5a8a"); pinta(g, x + PX * 4, y + PX * 7, m, "#050306"); }]],
    8: [[.34, 6, 30, (g, x, y, r) => quartzo(g, x + PX * 3, y, r)], [.3, 22, 14, (g, x, y, r) => granito(g, x + PX * 11, y + PX * 7, r)], [.18, 5, 5, (g, x, y) => granada(g, x, y)], [.18, 8, 8, (g, x, y) => diamante(g, x + PX * 2, y + PX * 2)]],
    9: [[1, 12, 12, (g, x, y, r) => ferro(g, x + PX * 6, y + PX * 6, r)]],
    10: [[.7, 22, 6, (g, x, y, r) => nuvem(g, x, y + PX * 3, r)], [.3, 6, 4, (g, x, y) => pinta(g, x, y, PASSARO, null)]]
  };
  const QUANTO = { 2: 8, 3: 9, 4: 3, 5: 6, 6: 7, 7: 4, 8: 10, 9: 3, 10: 3 };   // tentativas por pedaço (cerca de metade acaba entrando)

  function enfeita(g, ci) {
    const r = rng(ci * 104729 + 31), meio = W / 2, folga = SPX * 15, escala = W / 1280 * 0.5 + 0.5;
    for (const Ls in QUANTO) { const L = +Ls, n = Math.round(QUANTO[L] * escala * 1.6);
      for (let t = 0; t < n; t++) {
        let p = r(), item = null; for (const it of COISAS[L]) { if ((p -= it[0]) <= 0) { item = it; break; } } if (!item) item = COISAS[L][0];
        const [, lw, lh, fn, tipo] = item;
        if (tipo === "raro" && r() < .55) continue;
        if (tipo === "rio") { const comp = 30 + (r() * 50 | 0), x = r() * (W - comp * PX * .5) - comp * PX * .25, y = PX * 6 + r() * (CH - PX * 16), wy = ci * CH + y;
          if (layerIdx(wy / MPX - SURF, x) !== L || layerIdx(wy / MPX - SURF, x + comp * PX) !== L) continue;
          corrente(g, x, y, comp, r); continue; }
        const ww = lw * PX, hh = lh * PX, x = PX * 2 + r() * (W - ww - PX * 4), y = PX * 4 + r() * (CH - hh - PX * 8), wy = ci * CH + y;
        if (x + ww > meio - folga && x < meio + folga) continue;                                        // longe do túnel da toupeira
        if (layerIdx(wy / MPX - SURF, x) !== L || layerIdx((wy + hh) / MPX - SURF, x + ww) !== L) continue;   // inteiro dentro da camada
        try { fn(g, x, y, r); } catch (e) {}
      } }
  }

  const velho = chunk;
  chunk = function (ci) {
    if (cache.has(ci)) return cache.get(ci);
    const c = velho(ci);
    try { enfeita(c.getContext("2d"), ci); } catch (e) {}
    return c;
  };
  try { cache.clear(); } catch (e) {}
})();
