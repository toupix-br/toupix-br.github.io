/* ================= v9 (21/11): cenários em camadas (5 biomas), vida ambiente e subsolo com profundidade ================= */
var V9 = (function () {
  const U = 2;                                   // "pixel" do cenário: metade do pixel antigo do jogo (resolução dobrada)
  const CH9 = "digV9", NOMES = ["floresta", "amanhecer", "deserto", "artico", "vulcao"];
  const FER = (() => { try { return FERIADOS; } catch (e) { return null; } })() || { ids: [], hoje: () => null, forcado: () => null, bio: {}, decor: {}, vida() {} };   // 27/12: datas comemorativas (js/feriados.js)
  const DATA = ["natal", "anonovo"].concat(FER.ids), VALE = n => NOMES.includes(n) || DATA.includes(n);   // dá pra escolher à mão no ☰, mas não entram no rodízio do dia
  const S9 = Object.assign({ bioma: "auto" }, ler(CH9, {}));
  const calmo = () => { try { return V6.calmo(); } catch (e) { return false; } };
  Object.assign(STR.en, { v9Cen: "🌄 SCENERY", v9auto: "Auto (changes daily)", v9floresta: "Mystic forest night", v9amanhecer: "Dawn valley", v9deserto: "Desert canyon", v9artico: "Arctic peak · aurora", v9vulcao: "Ash volcano",
    v9natal: "Christmas night", v9c_natal: "CHRISTMAS", v9anonovo: "New Year's Eve at the beach", v9c_anonovo: "NEW YEAR", v9c_floresta: "FOREST", v9c_amanhecer: "DAWN", v9c_deserto: "DESERT", v9c_artico: "ARCTIC", v9c_vulcao: "VOLCANO" });
  Object.assign(STR.pt, { v9Cen: "🌄 CENÁRIO", v9auto: "Automático (muda todo dia)", v9floresta: "Noite mística na floresta", v9amanhecer: "Vale do amanhecer", v9deserto: "Cânion do deserto", v9artico: "Pico ártico · aurora", v9vulcao: "Vulcão cinzento",
    v9natal: "Noite de Natal", v9c_natal: "NATAL", v9anonovo: "Réveillon na praia", v9c_anonovo: "ANO NOVO", v9c_floresta: "FLORESTA", v9c_amanhecer: "AMANHECER", v9c_deserto: "DESERTO", v9c_artico: "ÁRTICO", v9c_vulcao: "VULCÃO" });
  const atual = () => VALE(S9.bioma) ? S9.bioma : FER.forcado() || ((window.ANONOVO || {}).on ? "anonovo" : (window.NATAL || {}).tela ? "natal" : FER.hoje() || NOMES[((hoje % NOMES.length) + NOMES.length) % NOMES.length]);   // automático: vira junto com a cavada do dia (o mesmo "hoje" do jogo)

  /* ---------- biomas: cores e o que cada um tem ---------- */
  const BIO = {
    floresta: { ceu: [[0, "#070612"], [.35, "#120c26"], [.62, "#241538"], [.82, "#3a2040"], [1, "#55304a"]], estrelas: 1, astro: "lua", consts: 1,
      longe: [["#1d1a3a", "#2b2752", "#141230"], ["#272247", "#3a3364", "#1b1838"]], neve: ["#cfd6f2", "#8e97c8"], medio: ["#141d2c", "#1f2c3e", "#0e1522"], nuvem: "#8f86b8", nuvemA: .2,
      chao: ["#5e8f35", "#86c24f", "#456b26"], flores: ["#ffd257", "#ff8fb1", "#c79bff", "#fff3d6"], vida: { vaga: 14, morcego: 1, folha: 0, cadente: 1 } },
    amanhecer: { ceu: [[0, "#1a1436"], [.3, "#3a2458"], [.52, "#8a3f6a"], [.7, "#e0704a"], [.84, "#f7a94a"], [1, "#ffd98a"]], estrelas: .25, astro: "sol",
      longe: [["#5a3f78", "#7a5690", "#46305f"], ["#754a80", "#98629a", "#5a3866"]], neve: ["#ffe6c4", "#e8a890"], medio: ["#3b4a35", "#52683f", "#2a3828"], nuvem: "#ffc79a", nuvemA: .5,
      chao: ["#6fa23c", "#9ad05a", "#4f7a2a"], flores: ["#fff3d6", "#ff8fb1", "#ffd257", "#ff6a5c"], vida: { vaga: 0, passaro: 1, folha: 10, cadente: 0 }, neblina: 1 },
    deserto: { ceu: [[0, "#150c2a"], [.3, "#3a1a4e"], [.55, "#8a2f52"], [.74, "#d8603a"], [.9, "#f2a04a"], [1, "#f6c878"]], estrelas: .6, astro: "lua",
      longe: [["#6a2f3c", "#8a4048", "#52232e"], ["#8a3a30", "#b05238", "#6a2a26"]], medio: ["#a8482a", "#cf6a36", "#7e3220"], nuvem: "#f2a070", nuvemA: .28,
      chao: ["#c8743a", "#e39a52", "#9a5226"], flores: ["#ffd257", "#ff6a5c"], vida: { vaga: 0, passaro: 1, folha: 0, cadente: 1, poeira: 12 } },
    artico: { ceu: [[0, "#040a18"], [.4, "#08182c"], [.7, "#103048"], [1, "#1f5060"]], estrelas: 1, astro: "lua", aurora: 1, consts: 1,
      longe: [["#274a66", "#3c6a8a", "#1a3650"], ["#356080", "#5288a8", "#244660"]], neve: ["#f2fbff", "#a8cfe6"], medio: ["#1a3448", "#2a4e68", "#122636"], nuvem: "#9fc4d8", nuvemA: .18,
      chao: ["#e8f4fa", "#ffffff", "#b8d4e4"], flores: [], vida: { vaga: 0, neve: 70, cadente: 1 } },
    natal: { ceu: [[0, "#060a1e"], [.4, "#0e1838"], [.68, "#1e2c58"], [.86, "#3c4078"], [1, "#6a5488"]], estrelas: 1, astro: "lua",   // 23/12: evento de Natal (datas no dados-natal.js)
      longe: [["#28345e", "#3a4a7c", "#1c2648"], ["#34447a", "#4a5e98", "#26325c"]], neve: ["#f2f6ff", "#aebde0"], medio: ["#1c3040", "#2c4858", "#12222e"], nuvem: "#a8b4d8", nuvemA: .16,
      chao: ["#e8f0fa", "#ffffff", "#bccce4"], flores: [], vida: { vaga: 0, neve: 80, cadente: 1 } },
    anonovo: { ceu: [[0, "#070720"], [.4, "#10103a"], [.68, "#221a58"], [.86, "#46296e"], [1, "#7a4280"]], estrelas: .7, astro: "lua",   // 26/12: evento de Ano Novo (datas no js/ano-novo-datas.js)
      longe: [["#1a1a44", "#27275c", "#111132"], ["#16163a", "#22224e", "#0e0e2a"]], medio: ["#14285a", "#2a4c8c", "#0d1c44"], nuvem: "#8f86c8", nuvemA: .14,
      chao: ["#dcc48e", "#f0dcaa", "#b89a64"], flores: [], vida: { vaga: 0, cadente: 0 } },
    vulcao: { ceu: [[0, "#140606"], [.35, "#2c0c0a"], [.6, "#5a160e"], [.8, "#96301a"], [1, "#c8521e"]], estrelas: .15, astro: "",
      longe: [["#2a1414", "#3e1c18", "#1c0c0e"], ["#1e1012", "#32181a", "#140a0c"]], medio: ["#181014", "#2a1a1c", "#0e0a0c"], nuvem: "#4a3838", nuvemA: .5,
      chao: ["#3a3238", "#544a50", "#262026"], flores: [], vida: { vaga: 0, cinza: 46, cadente: 0, brasa: 10 } }
  };
  Object.assign(BIO, FER.bio);   // 27/12: os cenários das datas comemorativas (js/feriados.js)

  /* ---------- pincéis ---------- */
  const P = (g, x, y, w, hh, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, hh); };
  function brilho(g, x, y, r, cor, a) { x = Math.round(x / U) * U; y = Math.round(y / U) * U; const a0 = g.globalAlpha; g.fillStyle = cor;
    for (let k = 3; k >= 1; k--) { const rr = Math.round(r * k / 3 / U) * U; g.globalAlpha = a * (4 - k) / 3; g.fillRect(x - rr, y - rr * .5, rr * 2, rr); g.fillRect(x - rr * .6, y - rr * .9, rr * 1.2, rr * 1.8); } g.globalAlpha = a0; }
  const tela = (w, hh) => { const c = document.createElement("canvas"); c.width = Math.max(2, w); c.height = Math.max(2, hh); return c; };
  const hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  const mistura = (a, b, t) => { const A = hex(a), B2 = hex(b); return "rgb(" + A.map((v, i) => Math.round(v + (B2[i] - v) * t)).join(",") + ")"; };
  function crista(seed, n, ondas, serra) {                           // linha de montanhas: soma de ondas triangulares + grão
    const r = rng(seed), o = ondas.map(([a, f]) => [a, f, r() * 100]), v = new Float32Array(n); let mx = 0;
    for (let i = 0; i < n; i++) { let s = 0; for (const [a, f, p] of o) { const t = (i * f + p) % 1; s += a * (serra ? Math.pow(1 - Math.abs(t * 2 - 1), 1.5) : (1 - Math.abs(t * 2 - 1))); } s += (h(i, seed) - .5) * .05; v[i] = s; if (s > mx) mx = s; }
    for (let i = 0; i < n; i++) v[i] = Math.max(0, v[i] / mx); return v;
  }
  function morro(g, v, base, amp, cor, o = {}) {                     // silhueta cheia com 3 tons (corpo, luz na subida, sombra na descida) e neve no alto
    for (let i = 0; i < v.length; i++) { const x = i * U, top = Math.round((base - v[i] * amp) / U) * U, sub = i > 0 ? v[i] - v[i - 1] : 0;
      P(g, x, top, U, g.canvas.height - top, cor[0]);
      if (sub > .0015) P(g, x, top, U, U * 2, cor[1]); else if (sub < -.0015) P(g, x, top, U, U * 3, cor[2]);
      if (o.neve != null && v[i] > o.neve) { const hn = Math.max(U, Math.round(((v[i] - o.neve) * amp * (.5 + .4 * h(i, 77))) / U) * U); P(g, x, top, U, hn, sub < -.0015 ? o.neveCor[1] : o.neveCor[0]); }
      if (o.grao && h(i, 5 + (o.seed | 0)) < .42) P(g, x, top + (2 + (h(i, 6) * 9 | 0)) * U * 2, U, U, h(i, 8) < .5 ? cor[2] : cor[1]); }
  }
  function pinheiro(g, x, base, alt, cor, neve) { const n = Math.max(3, Math.round(alt / (U * 5))), passo = alt / n; P(g, x - U / 2, base - U * 3, U, U * 3, cor[2]);
    for (let k = 0; k < n; k++) { const w = (k + 1) * U * 1.4 + U, y = base - alt + k * passo - U; P(g, x - w, y, w * 2, passo + U, cor[0]); P(g, x - w, y, w, U, cor[1]); P(g, x + w - U, y + U, U, passo, cor[2]); if (neve) P(g, x - w + U, y, w * 1.2, U, neve); } }
  function copa(g, x, base, r, cor) { P(g, x - U / 2, base - r, U * 2, r, "#3a2415"); for (let dy = -r; dy <= r; dy += U) for (let dx = -r; dx <= r; dx += U) { const d = dx * dx + dy * dy * 1.3; if (d > r * r) continue; P(g, x + dx, base - r * 1.6 + dy, U, U, (dx + dy) < -r * .5 ? cor[1] : (dx + dy) > r * .6 ? cor[2] : cor[0]); } }
  function cacto(g, x, base, alt, cor) { P(g, x - U, base - alt, U * 3, alt, cor[0]); P(g, x - U, base - alt, U, alt, cor[1]); P(g, x + U, base - alt + U, U, alt - U, cor[2]);
    P(g, x - U * 4, base - alt * .6, U * 3, U * 2, cor[0]); P(g, x - U * 4, base - alt * .85, U * 2, alt * .25, cor[0]); P(g, x + U * 2, base - alt * .45, U * 3, U * 2, cor[0]); P(g, x + U * 4, base - alt * .7, U * 2, alt * .25, cor[2]); }
  function seca(g, x, base, alt, cor) { P(g, x, base - alt, U, alt, cor); P(g, x - U * 3, base - alt * .75, U * 3, U, cor); P(g, x - U * 3, base - alt * .95, U, alt * .2, cor); P(g, x + U, base - alt * .55, U * 3, U, cor); P(g, x + U * 3, base - alt * .8, U, alt * .25, cor); }
  function piramide(g, x, base, lado, cor) { for (let k = 0; k < lado; k += U) { const w = lado - k; P(g, x - w, base - k - U, w, U, cor[1]); P(g, x, base - k - U, w, U, cor[2]); } }
  function torre(g, x, base, alt, cor) { P(g, x - U * 3, base - alt, U, alt, cor); P(g, x + U * 2, base - alt, U, alt, cor); for (let k = U * 4; k < alt - U * 6; k += U * 6) { P(g, x - U * 3, base - k, U * 6, U, cor); }
    P(g, x - U * 5, base - alt - U * 5, U * 10, U * 5, cor); P(g, x - U * 6, base - alt - U * 7, U * 12, U * 2, cor); P(g, x - U * 2, base - alt - U * 4, U * 2, U * 2, "#ffcf6b"); }

  /* 23/12: o que é só do cenário de Natal: árvore enfeitada com presentes, boneco de neve e luzinhas na cabana. As luzes ficam em k.pisca (piscam por quadro). */
  const LUZ_NATAL = ["#ff5a4a", "#ffd257", "#5fe08a", "#6ec6ff", "#ff8fd0"];
  function natal(g, k, chao, estreito, livre, xb, cw, chh) {
    const em = f => Math.round(W * f / U) * U, luz = (x, y, i) => k.pisca.push({ x, y: y - chao, cor: LUZ_NATAL[i % 5], ph: i * 1.7 });
    const xa = em(estreito ? .86 : .74); if (!livre(xa - U * 14)) return;
    P(g, xa - U * 2, chao - U * 6, U * 4, U * 6, "#4a2e18"); P(g, xa - U * 2, chao - U * 6, U, U * 6, "#6b4424");
    [[13, 16], [10, 25], [7, 33]].forEach(([larg, topo], a) => { for (let j = 0; j < 12; j++) { const w = Math.max(1, Math.round(larg * (j + 1) / 12)) * U, y = chao - U * (topo - j);   // três andares de galhos com neve na ponta
        P(g, xa - w, y, w * 2, U, "#1f6a3a"); P(g, xa - w, y, Math.round(w * .6 / U) * U, U, "#2f8a4c"); P(g, xa + Math.round(w * .5 / U) * U, y, w - Math.round(w * .5 / U) * U, U, "#154a2a");
        if (j === 11) for (let x = -w; x < w; x += U) if (h(x, a + 3) < .7) P(g, xa + x, y, U, U, "#f2f6ff"); }
      for (let i = 0; i < larg / 2; i++) { const t = (i + .5) / (larg / 2); luz(xa + Math.round((t * 2 - 1) * larg * .72) * U, chao - U * (topo - 9 - (i % 2)), i + a * 3); } });
    [[0, 0], [-1, 1], [0, 1], [1, 1], [-3, 2], [-2, 2], [-1, 2], [0, 2], [1, 2], [2, 2], [3, 2], [-1, 3], [0, 3], [1, 3], [-2, 4], [2, 4]].forEach(([x, y]) => P(g, xa + x * U, chao - U * (37 - y), U, U, "#ffd257"));
    k.luzes.push({ x: xa, y: -U * 34, r: U * 14, a: .3 });
    [[-12, 6, 5, "#e0332a", "#ffd257"], [7, 5, 7, "#3d7bd9", "#ffffff"], [-5, 5, 4, "#8a4fc4", "#ffd257"]].forEach(([dx, w, a, cor, fita]) => { const x = xa + dx * U; P(g, x, chao - a * U, w * U, a * U, cor); P(g, x + (w >> 1) * U, chao - a * U, U, a * U, fita); P(g, x + (w >> 1) * U - U, chao - a * U - U, U * 3, U, fita); });
    if (!estreito) { const xn = em(.83), bola = (cy, r) => { for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= r * r + 1) P(g, xn + dx * U, chao - (cy - dy) * U, U, U, dx + dy > r * .6 ? "#b4c4e0" : "#f7faff"); };   // boneco de neve
      bola(5, 6); bola(14, 4); P(g, xn - U * 4, chao - U * 19, U * 9, U, "#221d26"); P(g, xn - U * 2, chao - U * 23, U * 5, U * 4, "#221d26"); P(g, xn - U * 2, chao - U * 20, U * 5, U, "#e0332a");
      P(g, xn - U * 2, chao - U * 15, U, U, "#16110f"); P(g, xn + U * 2, chao - U * 15, U, U, "#16110f"); P(g, xn, chao - U * 14, U * 4, U, "#ff9b3d"); P(g, xn - U * 4, chao - U * 11, U * 9, U * 2, "#e0332a"); P(g, xn + U * 2, chao - U * 9, U * 2, U * 4, "#a8211b");
      P(g, xn, chao - U * 7, U, U, "#16110f"); P(g, xn, chao - U * 4, U, U, "#16110f"); for (let i = 0; i < 5; i++) { P(g, xn - U * (6 + i), chao - U * (8 + i), U, U, "#5a381e"); P(g, xn + U * (6 + i), chao - U * (8 + i), U, U, "#5a381e"); } }
    if (xb + cw < W / 2 - SPX * 17) for (let i = 0, x = xb; x <= xb + cw; x += U * 4, i++) luz(x, chao - chh + U * (i % 2), i);   // fio de luzes na beira do telhado
  }

  /* 26/12: ANO NOVO. A praia: cidade acesa e Pão de Açúcar ao fundo, mar com balsas de fogos, quiosque, coqueiro, balde de champanhe e flores com velas na areia. */
  function cidadeEmar(k, longe, gl, HL, estreito) {
    const nivel = HL - Math.round(HL * .13 / U) * U, b = k.b;                             // linha da água
    const domo = (cx, larg, alt, cor) => { for (let x = -larg; x <= larg; x += U) { const t = Math.abs(x) / larg, a = Math.round(alt * Math.pow(1 - t * t, .62) / U) * U; if (a <= 0) continue;
      P(gl, cx + x, nivel - a, U, a, cor[0]); P(gl, cx + x, nivel - a, U, U * 2, x < larg * .15 ? cor[1] : cor[2]); if (h(x, 12) < .3) P(gl, cx + x, nivel - a + U * (3 + (h(x, 13) * 12 | 0)), U, U * 2, h(x, 14) < .5 ? cor[1] : cor[2]); } };
    const xp = Math.round(W * (estreito ? .74 : .76) / U) * U, e = estreito ? .62 : 1; domo(xp + U * Math.round(44 * e), U * Math.round(52 * e), HL * .085, b.longe[1]); domo(xp - U * Math.round(92 * e), U * Math.round(40 * e), HL * .07, b.longe[1]);
    paoDeAcucar(k, gl, nivel, xp, HL, e);
    const janela = ["#ffd98a", "#ffc46a", "#fff1c8", "#9fd0ff"];
    for (let x = 0, i = 0; x < W * (estreito ? .56 : .62); i++) { const w = U * (6 + (h(i, 201) * 7 | 0)), a = U * (9 + (h(i, 202) * (estreito ? 20 : 27) | 0)), y = nivel - a, cor = ["#1b1838", "#231d46", "#151230"][i % 3];   // prédios da orla
      P(gl, x, y, w, a, cor); P(gl, x, y, U, a, "#322a5c"); if (h(i, 203) < .3) { P(gl, x + (w >> 1), y - U * 4, U, U * 4, cor); k.pisca.push({ longe: 1, x: x + (w >> 1), y: y - U * 4 - HL, cor: "#ff5a4a", ph: i }); }
      for (let yy = y + U * 2; yy < nivel - U * 2; yy += U * 3) for (let xx = x + U * 2; xx < x + w - U; xx += U * 2) if (h(xx / U, yy / U) < .5) P(gl, xx, yy, U, U, janela[(h(yy, xx) * 4) | 0]);
      x += w + (h(i, 204) < .25 ? U * 2 : 0); }
    P(gl, 0, nivel - U, W, longe.height - nivel + U, b.medio[2]);
    // o mar fica no plano médio: faixas de azul, ondinhas e o reflexo das luzes
    const medio = tela(W, HL), g = medio.getContext("2d"), fundo = HL - nivel;
    for (let y = 0; y < fundo; y += U) P(g, 0, nivel + y, W, U, mistura(b.medio[2], b.medio[1], Math.pow(y / fundo, 1.6) * .75));
    for (let i = 0; i < W * fundo / (U * U) / 26; i++) { const y = Math.floor(h(i, 211) * fundo / U) * U, x = Math.round(h(i, 212) * W / U) * U; P(g, x, nivel + y, U * (2 + (h(i, 213) * 5 | 0)), U, h(i, 214) < .55 ? b.medio[1] : "#4a74b8"); }
    for (let i = 0; i < W / U / 7; i++) { const x = Math.round(h(i, 215) * W * (estreito ? .56 : .62) / U) * U; for (let y = U; y < fundo * .55; y += U * 2) if (h(i, y) < .6) P(g, x + (h(y, i) < .5 ? U : 0), nivel + y, U, U, i % 4 ? "#c99a5c" : "#7fa8d8"); }
    const lx = Math.round(W * (estreito ? .8 : .84)); for (let y = 0; y < fundo; y += U * 2) { const w = U * (3 + (h(y, 216) * 8 | 0)); P(g, Math.round((lx - w / 2 + (h(y, 217) - .5) * U * 6) / U) * U, nivel + y, w, U, "#d8d0ec"); }
    for (let x = 0; x < W; x += U) { const y = Math.round(Math.sin(x * .021) * 1.6 + Math.sin(x * .05) * 1.1); P(g, x, HL - U * (5 + y), U, U * (2 + (h(x, 218) < .4 ? 1 : 0)), "#e8f2ff"); P(g, x, HL - U * (3 + y), U, U * (8), "#b89a64"); }   // espuma na beira
    k.balsas = (estreito ? [.2, .58] : [.2, .44, .66]).map((f, i) => { const x = Math.round(W * f / U) * U, y = nivel + U * (2 + i % 2); P(g, x - U * 7, y, U * 14, U * 2, "#0b0a1e"); P(g, x - U * 5, y + U * 2, U * 10, U, "#0b0a1e"); P(g, x - U * 5, y - U * 2, U * 3, U * 2, "#1c1838"); for (let q = 0; q < 3; q++) P(g, x + U * q * 2, y - U * 2, U, U * 2, "#2a2450"); P(g, x - U * 4, y - U, U, U, "#ffd98a"); return x; });
    k.nivel = nivel - HL; return medio;
  }
  /* 26/12 (pedido do quito): o Pão de Açúcar detalhado. Pedra com a luz da lua vindo da direita, fendas, mata no pé e no alto, o Morro da Urca do lado,
     as estações acesas e o bondinho indo e voltando no cabo (o carrinho é desenhado por quadro, em bondinho()). */
  function paoDeAcucar(k, g, nivel, xp, HL, e) {
    const PEDRA = ["#1c1a42", "#282657", "#37356e", "#4a4888", "#625fa6"], MATA = ["#122c38", "#1b3f48", "#28575a"], n = v => Math.max(1, Math.round(v * e));
    const morroDe = (cx, esq, dir, alt, pe, pd, verde, sem) => { const topos = {};
      for (let i = -esq; i <= dir; i++) { const t = i < 0 ? -i / esq : i / dir, a = Math.round(alt * Math.pow(1 - Math.pow(t, i < 0 ? pe : pd), .8) + (h(i, sem) < .3 ? 1 : 0)); if (a < 1) continue; topos[i] = a;
        for (let y = 0; y < a; y++) { const f = y / alt, desvio = Math.sin(y * .13 + sem) * 1.6 + Math.sin(y * .05) * 2, u = i + desvio, larg = (u < 0 ? esq : dir);   // y = altura a partir da água
          let tom = 1.7 + u / larg * 2.1 + (h(i, y + sem) - .5) * .9 + Math.sin(u * .55 + sem) * .55;                                         // luz da direita, com as canaletas que a chuva cava na pedra
          const veio = ((Math.round(u) % 7) + 7) % 7; if (veio === 0 && h(Math.floor(u / 7), Math.floor(y / 9) + sem) < .72) tom -= 1.5; if (veio === 1 && h(Math.floor(u / 7), Math.floor(y / 9) + sem) < .4) tom += .8;
          if (a - y <= 1) tom += i > -esq * .3 ? 1.6 : .4;                                                                                  // fio de luar no contorno
          let cor = PEDRA[Math.max(0, Math.min(4, Math.round(tom)))];
          const borda = verde + Math.sin(i * .35 + sem) * .035 + Math.sin(i * .9) * .02, tufo = h(i >> 1, (y >> 1) + sem);                  // mata no pé, tufos nas fendas e no alto
          if (f < borda || (f < borda + .12 && tufo < .38) || (a - y <= n(3) && f > .8 && h(i, sem + 3) < .75) || tufo < .025) cor = MATA[Math.max(0, Math.min(2, Math.round(.6 + u / larg + h(i, y) * 1.1)))];
          P(g, cx + i * U, nivel - (y + 1) * U, U, U, cor); } }
      return topos; };
    const altP = Math.round(HL * (e < 1 ? .27 : .34) / U), altU = Math.round(altP * .43), xu = xp - n(58) * U;
    const urca = morroDe(xu, n(30), n(36), altU, 2.4, 2.2, .5, 7), pao = morroDe(xp, n(23), n(30), altP, 3.4, 2.3, .13, 23);
    // estações: um predinho aceso no alto de cada morro e a luz vermelha de avião
    const estacao = (x, a, larg) => { const y = nivel - a * U; P(g, x - larg * U, y - U * 3, larg * 2 * U, U * 4, "#1a1838"); P(g, x - (larg + 1) * U, y - U * 4, (larg * 2 + 2) * U, U, "#6a68a8"); for (let i = -larg + 1; i < larg; i += 2) P(g, x + i * U, y - U * 2, U, U, "#ffd98a"); return y; };
    const yP = estacao(xp - U * 2, pao[-2], n(5)), yU = estacao(xu + U * 2, urca[2], n(6));
    P(g, xp + U * 2, yP - U * 8, U, U * 5, "#6a68a8"); k.pisca.push({ longe: 1, x: xp + U * 2, y: yP - U * 9 - HL, cor: "#ff5a4a", ph: 2 });
    // cabos: da praia pra Urca e da Urca pro Pão de Açúcar, com a barriga do peso
    const cabo = (x0, y0, x1, y1, barriga) => { const c = { x0, y0: y0 - HL, x1, y1: y1 - HL, barriga }; for (let x = x0; x <= x1; x += U) { const t = (x - x0) / (x1 - x0); P(g, x, Math.round((y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * barriga) / U) * U, U, U, "#8583bd"); } return c; };
    k.cabos = [cabo(xu - n(62) * U, nivel - U * 5, xu - n(5) * U, yU - U * 3, U * n(4)), cabo(xu + n(9) * U, yU - U * 3, xp - n(8) * U, yP - U * 3, U * n(6))];
  }
  function bondinho(k, yL, t, quieto) {
    k.cabos.forEach((c, i) => { const v = quieto ? .5 : (t * .045 + i * .37) % 1, q = v < .5 ? v * 2 : 2 - v * 2, p = Math.max(0, Math.min(1, q * 1.16 - .08));       // para um pouquinho em cada ponta
      const x = Math.round((c.x0 + (c.x1 - c.x0) * p) / U) * U, y = Math.round((yL + k.HL + c.y0 + (c.y1 - c.y0) * p + Math.sin(p * Math.PI) * c.barriga) / U) * U;
      P(ctx, x, y, U, U * 2, "#8583bd"); P(ctx, x - U * 3, y + U * 2, U * 7, U * 4, "#c8c6e8"); P(ctx, x - U * 2, y + U * 3, U * 5, U * 2, "#ffd98a"); P(ctx, x, y + U * 3, U, U * 2, "#c8c6e8"); P(ctx, x - U * 2, y + U * 6, U * 5, U, "#8583bd"); });
  }
  function praia(g, k, chao, estreito, livre) {
    const em = f => Math.round(W * f / U) * U, luz = (x, y, i) => k.pisca.push({ x, y: y - chao, cor: ["#ffd257", "#fff6ea", "#ff9b3d"][i % 3], ph: i * 1.7 });
    // quiosque de palha com fio de luzes
    const xb = em(estreito ? .03 : .09), cw = U * (estreito ? 24 : 34), alt = U * 17;
    if (xb + cw < W / 2 - SPX * 17) {
      P(g, xb + U * 2, chao - alt, U * 2, alt, "#6b4424"); P(g, xb + cw - U * 4, chao - alt, U * 2, alt, "#5a381e"); P(g, xb + U * 4, chao - alt + U * 2, cw - U * 8, alt - U * 10, "#3a2418");
      for (let i = 0; i < (estreito ? 4 : 7); i++) { const x = xb + U * (6 + i * 3.5 | 0); P(g, x, chao - U * 13, U * 2, U * 4, ["#5fd08a", "#ffd257", "#ff7a6a", "#8fd0ff"][i % 4]); P(g, x, chao - U * 14, U, U, "#fff6ea"); }   // garrafas
      P(g, xb, chao - U * 9, cw, U * 2, "#a87240"); P(g, xb, chao - U * 9, cw, U, "#c98f54"); P(g, xb + U, chao - U * 7, cw - U * 2, U * 7, "#7a4a26"); for (let x = xb + U * 3; x < xb + cw - U * 2; x += U * 4) P(g, x, chao - U * 7, U, U * 7, "#5a381e");   // balcão
      for (let i = 0; i < 9; i++) { const w = cw / 2 + U * (4 - i * (estreito ? 1.5 : 2)); for (let x = -w; x < w; x += U) P(g, xb + cw / 2 + x, chao - alt - U * i, U, U, h(x, i + 30) < .3 ? "#8a6a34" : i % 3 ? "#c9a558" : "#e0c078"); }
      for (let x = xb - U * 3; x < xb + cw + U * 3; x += U) if (h(x, 44) < .6) P(g, x, chao - alt + U, U, U * (1 + (h(x, 45) * 2 | 0)), "#a8863e");   // franja de palha
      for (let i = 0, x = xb - U * 2; x < xb + cw + U * 2; x += U * 4, i++) luz(x, chao - alt + U * (3 + i % 2), i);
      k.luzes.push({ x: xb + cw / 2, y: -U * 12, r: U * 18, a: .28 }); }
    // coqueiro com luzinhas enroladas no tronco
    const xc = em(estreito ? .9 : .87); if (livre(xc - U * 12)) { const A = U * (estreito ? 30 : 38); let tx = xc;
      for (let y = 0; y < A; y += U) { const t = y / A; tx = xc - Math.round(Math.sin(t * 1.5) * 7) * U; P(g, tx, chao - y - U, U * (t < .12 ? 4 : 3), U, (y / U) % 4 === 0 ? "#5a3f24" : "#8a6538"); P(g, tx, chao - y - U, U, U, "#a88150"); if (y && (y / U) % 5 === 0) luz(tx + U * ((y / U) % 2 ? 0 : 2), chao - y, y / U); }
      [[-1, .1], [-1, .75], [-1, 1.5], [1, .1], [1, .75], [1, 1.5]].forEach(([s, q], f) => { for (let i = 0; i < 15; i++) { const t = i / 15, x = tx + U + s * i * U * (1.1 - q * .22), y = chao - A - U * 2 + Math.round((-Math.sin(t * 2.4) * 5 * (1.6 - q) + t * t * 11 * q)) * U; P(g, x, y, U, U * 2, "#2f7a44"); P(g, x, y, U, U, f % 2 ? "#4fa85c" : "#3f9450"); if (i > 2) P(g, x, y + U * 2, U, U * (1 + (i % 3)), "#1f5a34"); } });
      [[-1, 1], [2, 1], [1, 3]].forEach(([dx, dy]) => { P(g, tx + dx * U, chao - A + dy * U - U * 2, U * 3, U * 3, "#6b4424"); P(g, tx + dx * U, chao - A + dy * U - U * 2, U, U, "#a87240"); }); }
    // balde de gelo com champanhe e duas taças
    const xg = em(estreito ? .76 : .7); if (livre(xg - U * 6)) { P(g, xg + U, chao - U * 16, U * 2, U * 5, "#ffd257"); P(g, xg, chao - U * 12, U * 4, U * 5, "#2f7a44"); P(g, xg, chao - U * 12, U, U * 5, "#5fd08a");
      for (let y = 0; y < 8; y++) { const m = y >> 2; P(g, xg - U * 4 + m * U, chao - U * (8 - y), U * (11 - m * 2), U, "#9aa8c0"); P(g, xg - U * 4 + m * U, chao - U * (8 - y), U * 3, U, "#dfe8f6"); } [[-3, 9], [4, 9], [5, 8]].forEach(([x, y]) => P(g, xg + x * U, chao - y * U, U * 2, U, "#ffffff"));
      [9, 14].forEach((dx, i) => { const x = xg + dx * U; P(g, x, chao - U * 9, U * 3, U * 5, "#ffe27a"); P(g, x, chao - U * 9, U * 3, U, "#fff6d8"); P(g, x + U, chao - U * 4, U, U * 3, "#dfe8f6"); P(g, x, chao - U, U * 3, U, "#dfe8f6"); luz(x + U, chao - U * (7 - i), i); }); }
    // flores brancas e velas na areia, pra Iemanjá
    (estreito ? [.6] : [.33, .62, .8]).forEach((f, i) => { const x = em(f); if (!livre(x - U * 2) || !livre(x + U * 10)) return; [[0, 4], [3, 6], [6, 3]].forEach(([dx, a], j) => { P(g, x + dx * U, chao - a * U, U, a * U, "#3f7a44"); P(g, x + dx * U - U, chao - a * U - U, U * 3, U, "#ffffff"); P(g, x + dx * U, chao - a * U - U * 2, U, U * 3, "#ffffff"); P(g, x + dx * U, chao - a * U - U, U, U, "#ffd257"); });
      P(g, x + U * 10, chao - U * 5, U * 2, U * 5, "#f7f3ec"); P(g, x + U * 11, chao - U * 5, U, U * 5, "#cfc4d8"); luz(x + U * 10, chao - U * 7, i * 3); k.luzes.push({ x: x + U * 11, y: -U * 7, r: U * 8, a: .3 }); });
  }
  /* 26/12: FOGOS. Aparecem em qualquer cenário durante o evento. Não guardam nada: cada foguete é calculado pelo relógio (a vez dele define lugar, cor e tipo).
     Na virada (o primeiro minuto depois da meia-noite) sobe o triplo. No modo calmo ficam só dois, parados e bem fracos. */
  const FOGO = [["#ffd257", "#fff3c0"], ["#ff5fa2", "#ffc2dc"], ["#5fd0ff", "#d8f4ff"], ["#6fe08a", "#dcffd8"], ["#c79bff", "#f0e2ff"], ["#ff7a4a", "#ffd98a"], ["#ffffff", "#ffe9b0"]];
  function fogos(topo, t, quieto, agua) {
    const falta = ANONOVO.falta(), festa = falta <= 0 && falta > -60000, estreito = W < 700, n = quieto ? 2 : (estreito ? 3 : 5) * (festa ? 3 : 1);
    for (let i = 0; i < n; i++) { const dur = 3.4 + h(i, 301) * 1.6, vez = Math.floor(t / dur + h(i, 302)), f = quieto ? .5 : (t / dur + h(i, 302)) % 1, s = i * 97 + vez * 13;
      const x0 = W * (estreito ? .08 + h(s, 303) * .84 : h(s, 303) < .5 ? .05 + h(s, 304) * .3 : .65 + h(s, 304) * .3), y0 = H * (estreito ? .3 + h(s, 305) * .13 : .09 + h(s, 305) * .24), cor = FOGO[(h(s, 306) * FOGO.length) | 0], tipo = (h(s, 307) * 3) | 0, R = U * (estreito ? 22 : 34) * (.75 + h(s, 308) * .5);
      if (agua != null) { if (f < .22) continue; const some = quieto ? .3 : Math.min(1, (1 - f) * 2.2);                       // segunda passada: só o reflexo no mar
        for (let j = 0; j < 7; j++) { const w = U * (4 + (h(j, s) * 12 | 0)); ctx.globalAlpha = some * .5 * (1 - j / 8); P(ctx, Math.round((x0 - w / 2 + (h(s, j) - .5) * R * .7) / U) * U, agua + U * (2 + j * 3), w, U, cor[0]); } continue; }
      if (f < .22) { const q = f / .22, base = H * .54; for (let j = 0; j < 7; j++) { const p = q - j * .035; if (p < 0) continue; ctx.globalAlpha = (1 - j / 7) * .9; P(ctx, Math.round((x0 + Math.sin(p * 9) * U) / U) * U, topo + Math.round((base + (y0 - base) * (1 - (1 - p) * (1 - p))) / U) * U, U, U * 2, j ? cor[0] : "#ffffff"); } continue; }
      const p = (f - .22) / .78, some = quieto ? .3 : Math.min(1, (1 - p) * 1.7), abre = 1 - Math.pow(1 - p, 3), cai = p * p * H * (tipo === 1 ? .1 : .045);
      if (p < .12 && !quieto) brilho(ctx, x0, topo + y0, R * .9, cor[0], .07 * (1 - p / .12));
      const raios = tipo === 1 ? 18 : 24;
      for (let a = 0; a < raios; a++) { const an = a / raios * 6.283 + h(s, 309), r = R * (tipo === 2 && a % 2 ? .52 : 1) * (.9 + h(a, s) * .2), c = tipo === 2 && a % 2 ? cor[1] : cor[0];
        for (let j = 0; j < (tipo === 1 ? 6 : 4); j++) { const q = Math.max(0, abre - j * (tipo === 1 ? .1 : .07)); if (!q && j) break; const px = x0 + Math.cos(an) * r * q, py = y0 + Math.sin(an) * r * q + cai * (1 - j * .12);
          ctx.globalAlpha = some * (1 - j * .16) * (p > .55 && h(a + vez, Math.floor(t * 12)) < .4 ? .25 : 1); P(ctx, Math.round(px / U) * U, topo + Math.round(py / U) * U, j ? U : U * 2, j ? U : U * 2, j ? c : cor[1]); } } }
    ctx.globalAlpha = 1;
  }

  /* ---------- construção das camadas (uma vez por bioma e por tamanho de tela) ---------- */
  let K = null;                                                   // o que foi construído: telas prontas + listas do que se mexe
  function constroi() {
    const nome = atual(), b = BIO[nome], HL = Math.ceil(H * .72), cols = Math.ceil(W / U) + 1, r = rng(9001 + (FER.ids.includes(nome) ? 5 + FER.ids.indexOf(nome) : NOMES.indexOf(nome)) * 77), estreito = W < 700, gelado = nome === "artico" || nome === "natal";
    const k = { nome, b, W, H, PX, HL, estrelas: [], nuvens: [], flores: [], cogus: [], fumaca: [], luzes: [], pisca: [], veios: new Map() };
    // 1) céu (preso à tela): faixas de cor com emenda pontilhada, astro com halo, constelações
    const ceu = tela(W, H), g = ceu.getContext("2d"), faixa = U * 3, hz = H * .62;
    const corEm = t => { for (let i = 1; i < b.ceu.length; i++) if (t <= b.ceu[i][0]) return mistura(b.ceu[i - 1][1], b.ceu[i][1], (t - b.ceu[i - 1][0]) / (b.ceu[i][0] - b.ceu[i - 1][0])); return b.ceu[b.ceu.length - 1][1]; };
    const NB = 26;                                                    // poucos degraus de cor (cara de pixel art), com pontilhado na emenda
    for (let y = 0; y < H; y += faixa) { const t = Math.min(1, y / hz), q = Math.floor(t * NB) / NB, prox = Math.min(1, q + 1 / NB), fr = t * NB - Math.floor(t * NB); P(g, 0, y, W, faixa, corEm(q));
      if (fr > .55) { g.fillStyle = corEm(prox); for (let x = ((y / faixa) & 1) * U * 2; x < W; x += U * 4) g.fillRect(x, y, U * 2, faixa); } }
    if (b.astro === "lua") { const cx = Math.round(W * (estreito ? .8 : .84)), cy = Math.round(H * (estreito ? (nome === "anonovo" ? .34 : .3) : .2)), R = (estreito ? 9 : 13) * U;
      for (let dy = -R - 9 * U; dy <= R + 9 * U; dy += U) for (let dx = -R - 9 * U; dx <= R + 9 * U; dx += U) { const d = Math.hypot(dx, dy), d2 = Math.hypot(dx - R * .55, dy + R * .25);
        if (d <= R) { if (nome === "floresta" && d2 < R * .92) continue; P(g, cx + dx, cy + dy, U, U, h(dx / U + 50, dy / U + 50) < .12 ? "#cdbfa6" : (dx + dy < -R * .5 ? "#fffaf0" : "#f0e4cc")); }
        else if (d <= R + 9 * U && ((dx / U + dy / U) & 1) === 0) { g.globalAlpha = .2 * (1 - (d - R) / (9 * U)); P(g, cx + dx, cy + dy, U, U, "#fff3d6"); g.globalAlpha = 1; } } }
    if (b.astro === "sol") { const cx = Math.round(W * (estreito ? .62 : .58)), cy = Math.round(H * (estreito ? .43 : .4)), R = (estreito ? 15 : 22) * U;
      for (let dy = -R - 16 * U; dy <= R + 16 * U; dy += U) for (let dx = -R - 16 * U; dx <= R + 16 * U; dx += U) { const d = Math.hypot(dx, dy);
        if (d <= R) P(g, cx + dx, cy + dy, U, U, d < R * .7 ? "#fff6c8" : "#ffe08a");
        else if (d <= R + 16 * U && ((dx / U + dy / U) & 1) === 0) { g.globalAlpha = .34 * (1 - (d - R) / (16 * U)); P(g, cx + dx, cy + dy, U, U, "#ffe9a8"); g.globalAlpha = 1; } } }
    const nEst = Math.round(Math.min(150, W * H / 8500) * b.estrelas);
    for (let i = 0; i < nEst; i++) { const t = h(i, 31); k.estrelas.push({ x: Math.round(h(i, 21) * W / U) * U, y: Math.round(h(i, 22) * hz * .92 / U) * U, s: t < .62 ? 1 : t < .92 ? 2 : 3, ph: h(i, 23) * 6.3, sp: .5 + h(i, 24) * 2.6 }); }
    if (b.consts) [[.16, .2, [[0, 0], [5, -3], [11, -2], [16, 3], [22, 2]]], [.5, .34, [[0, 0], [4, 5], [10, 4], [9, -3], [3, -4], [0, 0]]], [.3, .46, [[0, 0], [6, 2], [9, 8], [15, 9]]]].forEach(([fx, fy, pts], ci) => {
      if (estreito && ci === 1) return; const ox = W * fx, oy = hz * fy, e = U * 3; g.fillStyle = "rgba(245,233,214,.13)";
      for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 1.5; for (let s = 1; s < n; s++) g.fillRect(Math.round((ox + (x0 + (x1 - x0) * s / n) * e) / U) * U, Math.round((oy + (y0 + (y1 - y0) * s / n) * e) / U) * U, U, U); }
      pts.forEach(([x, y], j) => k.estrelas.push({ x: Math.round((ox + x * e) / U) * U, y: Math.round((oy + y * e) / U) * U, s: 2, ph: j * 1.7 + ci, sp: .7 })); });
    k.ceu = ceu;
    // 2) horizonte distante
    const longe = tela(W, HL), gl = longe.getContext("2d"), base = HL;
    if (nome === "anonovo") k.medio = cidadeEmar(k, longe, gl, HL, estreito);
    else if (nome === "deserto") { const v = crista(41, cols, [[1, 1 / 240], [.4, 1 / 90]]).map(x => Math.round(x * 4) / 4 * .9 + x * .1);            // chapadas
      morro(gl, v, base, HL * .30, b.longe[0], { grao: 1, seed: 1 }); piramide(gl, W * .26, base - HL * .02, U * (estreito ? 22 : 40), ["", "#b8623e", "#7a3a2c"]); piramide(gl, W * .26 + U * (estreito ? 30 : 56), base - HL * .02, U * (estreito ? 15 : 27), ["", "#a85638", "#6e3428"]);
      morro(gl, crista(42, cols, [[1, 1 / 300], [.3, 1 / 120]]), base, HL * .11, b.longe[1], { grao: 1, seed: 2 }); }
    else if (nome === "vulcao") { morro(gl, crista(43, cols, [[1, 1 / 130], [.5, 1 / 47], [.2, 1 / 17]], 1), base, HL * .24, b.longe[1], { grao: 1 });
      const cx = Math.round(W * (estreito ? .72 : .7) / U) * U, alt = HL * .5, larg = W * (estreito ? .42 : .26);                                       // o vulcão
      for (let y = 0; y < alt; y += U) { const t = y / alt, w = larg * (.12 + .88 * Math.pow(t, 1.25)), xx = cx - w + (h(y, 3) - .5) * U * 2; P(gl, xx, base - alt + y, w * 2, U, b.longe[0][0]); P(gl, xx, base - alt + y, w * .45, U, b.longe[0][1]); P(gl, cx + w * .35, base - alt + y, w * .65, U, b.longe[0][2]); }
      for (let i = 0; i < 5; i++) { let x = cx + (i - 2) * U * 3, y = base - alt + U * 2; for (let s = 0; s < 14 + i * 5; s++) { P(gl, x, y, U, U * 2, s < 8 ? "#ffd257" : "#ff5a36"); y += U * 2; x += (h(s, i + 9) - .5 + (i - 2) * .25) * U * 3; } }
      k.cratera = { x: cx, y: base - alt }; }
    else { morro(gl, crista(44, cols, [[1, 1 / 170], [.55, 1 / 61], [.25, 1 / 23]], 1), base, HL * .42, b.longe[0], { neve: nome === "amanhecer" ? .8 : gelado ? .45 : .68, neveCor: b.neve, grao: 1, seed: 3 });
      morro(gl, crista(45, cols, [[1, 1 / 120], [.5, 1 / 43], [.2, 1 / 15]], 1), base, HL * .27, b.longe[1], { neve: gelado ? .5 : .9, neveCor: b.neve, grao: 1, seed: 4 }); }
    k.longe = longe;
    // 3) plano médio: colinas com mata, torre e acampamento
    if (!k.medio) { const medio = tela(W, HL), gm = medio.getContext("2d"), vm = crista(46, cols, [[1, 1 / 210], [.45, 1 / 80], [.12, 1 / 29]]), ampM = HL * .13;
    morro(gm, vm, base, ampM, b.medio, { grao: 1, seed: 5 });
    const topoM = x => base - vm[Math.max(0, Math.min(cols - 1, Math.round(x / U)))] * ampM;
    const passoArv = nome === "deserto" ? U * 46 : nome === "vulcao" ? U * 30 : U * (estreito ? 9 : 8);
    for (let x = U * 4; x < W; x += passoArv * (.6 + r() * .9)) { const y = topoM(x) + U * 2, alt = U * (9 + r() * 12);
      if (nome === "deserto") cacto(gm, x, y, alt * 1.1, [b.medio[2], b.medio[1], "#5e2618"]); else if (nome === "vulcao") seca(gm, x, y, alt * 1.2, "#0a0708");
      else if (nome === "amanhecer" && r() < .55) copa(gm, x, y, U * (4 + r() * 4 | 0), [b.medio[2], b.medio[1], "#1c2a1e"]);
      else pinheiro(gm, x, y, alt * 1.25, [b.medio[2], b.medio[0], "#0a0f18"], gelado ? "#dff1fa" : null); }
    if (nome === "vulcao") for (let i = 0; i < 3; i++) { let x = W * (.15 + i * .3), y = topoM(x) + U * 3; for (let s = 0; s < 26; s++) { P(gm, x, y, U * 2, U, s % 5 === 0 ? "#ffd257" : "#ff5a36"); y += U; x += (h(s, i + 40) - .35) * U * 3; if (y > base) break; } }
    const xt = Math.round(W * (estreito ? .9 : .78)); if (nome !== "vulcao") torre(gm, xt, topoM(xt) + U, U * (estreito ? 14 : 20), nome === "deserto" ? "#4a1e16" : "#0a0f18");
    const xc = Math.round(W * (estreito ? .58 : .36)), yc = topoM(xc);                                                                                       // acampamento ao longe: barraca + chaminé
    P(gm, xc - U * 4, yc - U * 4, U * 8, U * 5, "#0a0f18"); P(gm, xc - U * 5, yc - U * 5, U * 10, U, "#0a0f18"); P(gm, xc + U * 2, yc - U * 8, U * 2, U * 4, "#0a0f18"); P(gm, xc - U * 2, yc - U * 2, U * 2, U * 2, "#ffcf6b");
    k.chamine = { x: xc + U * 3, y: yc - U * 8 - HL };
    if (b.neblina) { gm.globalAlpha = .13; for (let i = 0; i < 9; i++) { const x = h(i, 111) * W, w = W * (.12 + h(i, 112) * .2); P(gm, Math.round(x / U) * U, base - HL * (.015 + (i % 3) * .02), Math.round(w / U) * U, U * 2, "#fff1d8"); P(gm, Math.round((x + w * .2) / U) * U, base - HL * (.015 + (i % 3) * .02) - U * 2, Math.round(w * .5 / U) * U, U * 2, "#fff1d8"); } gm.globalAlpha = 1; }
    k.medio = medio; }
    // nuvens (formas prontas; deslizam devagar)
    k.nuvemSpr = [0, 1, 2].map(i => { const w = U * (34 + i * 14), c = tela(w, U * 14), gc = c.getContext("2d"), rr = rng(70 + i);
      for (let n = 0; n < 6 + i * 2; n++) { const bx = rr() * w * .7, bw = w * (.18 + rr() * .3), by = U * (3 + (rr() * 6 | 0)), bh = U * (2 + (rr() * 3 | 0)); P(gc, Math.round(bx / U) * U, by, Math.round(bw / U) * U, bh, b.nuvem); P(gc, Math.round(bx / U) * U, by, Math.round(bw / U) * U, U, mistura(b.nuvem, "#ffffff", .35)); }
      P(gc, U * 2, U * 9, w - U * 4, U * 3, b.nuvem); P(gc, U * 4, U * 12, w - U * 8, U, mistura(b.nuvem, "#000000", .3)); return c; });
    for (let i = 0; i < (estreito ? 4 : 7); i++) k.nuvens.push({ x: h(i, 61) * (W + 300), y: H * (.08 + h(i, 62) * .34), v: 4 + h(i, 63) * 9, s: i % 3 });
    // 4) primeiro plano: capim, flores, cogumelos, pedras, cerca, placa e a base de escavação com lanterna
    const HF = U * 44, frente = tela(W, HF), gf = frente.getContext("2d"), chao = HF, longeBuraco = SPX * 17, livre = x => Math.abs(x - W / 2) > longeBuraco;
    for (let x = 0; x < W; x += U) { if (!livre(x) && typeof started !== "undefined" && false) continue; const t = h(x / U, 91), alt = t < .5 ? 1 : t < .8 || nome === "anonovo" ? 2 : t < .95 ? 3 : 5; P(gf, x, chao - alt * U, U, alt * U, b.chao[(h(x / U, 92) * 3) | 0]); }
    const coisa = (fx, f) => { const x = Math.round(W * fx / U) * U; if (livre(x) && x > U * 8 && x < W - U * 8) f(x); };
    const pedra = x => { const w = U * (4 + (h(x, 93) * 4 | 0)); P(gf, x - w, chao - U * 3, w * 2, U * 3, "#6a665e"); P(gf, x - w + U, chao - U * 5, w * 2 - U * 3, U * 2, "#7d786e"); P(gf, x - w + U, chao - U * 5, w, U, gelado ? "#f2fbff" : nome === "vulcao" ? "#1a1418" : "#86c24f"); P(gf, x + w - U * 2, chao - U * 3, U * 2, U * 3, "#4a4640"); };
    [.05, .22, .61, .93, .7].forEach((fx, i) => { if (nome !== "anonovo" && (!estreito || i < 3)) coisa(fx, pedra); });
    if (nome === "deserto") { coisa(.17, x => { cacto(gf, x, chao, U * 16, ["#3f7a3a", "#5fa04c", "#2a5a2c"]); }); coisa(.8, x => { cacto(gf, x, chao, U * 12, ["#3f7a3a", "#5fa04c", "#2a5a2c"]); });
      coisa(.66, x => { P(gf, x - U * 3, chao - U * 4, U * 6, U * 3, "#efe4c8"); P(gf, x - U * 6, chao - U * 6, U * 3, U * 2, "#efe4c8"); P(gf, x + U * 3, chao - U * 6, U * 3, U * 2, "#efe4c8"); P(gf, x - U * 2, chao - U * 3, U, U, "#2a1d14"); P(gf, x + U, chao - U * 3, U, U, "#2a1d14"); P(gf, x - U, chao - U, U * 2, U * 2, "#d8caa8"); }); }   // crânio de boi
    if (nome === "vulcao") [.1, .3, .72, .9].forEach((fx, i) => coisa(fx, x => { const a = U * (6 + i * 2); for (let k2 = 0; k2 < a; k2 += U) P(gf, x - (a - k2) * .5, chao - k2 - U, a - k2, U, k2 > a * .6 ? "#3a2a40" : "#141018"); P(gf, x - U, chao - a, U, U, "#7a5a8a"); }));   // obsidiana
    if (nome !== "deserto" && nome !== "vulcao" && nome !== "anonovo") { const x0 = Math.round(W * (estreito ? .7 : .6) / U) * U;                                             // cerca rústica
      for (let i = 0; i < (estreito ? 4 : 7); i++) { const x = x0 + i * U * 9; if (!livre(x) || x > W - U * 6) continue; P(gf, x, chao - U * 9, U * 2, U * 9, "#6b4424"); P(gf, x, chao - U * 9, U, U * 9, "#8a5a30"); if (i) { P(gf, x - U * 7, chao - U * 7, U * 7, U, "#6b4424"); P(gf, x - U * 7, chao - U * 4, U * 7, U, "#5a381e"); } if (gelado) P(gf, x, chao - U * 10, U * 2, U, "#f2fbff"); } }
    coisa(estreito ? .2 : .29, x => { P(gf, x, chao - U * 11, U * 2, U * 11, "#6b4424"); P(gf, x - U * 6, chao - U * 15, U * 14, U * 6, "#8a5a30"); P(gf, x - U * 6, chao - U * 15, U * 14, U, "#a87240"); P(gf, x - U * 6, chao - U * 10, U * 14, U, "#5a381e");   // placa de profundidade "0 m"
      gf.fillStyle = "#2a1d14"; [[0, 0, 3, 1], [0, 0, 1, 4], [2, 0, 1, 4], [0, 3, 3, 1], [5, 1, 1, 3], [5, 1, 3, 1], [6, 1, 1, 3], [7, 1, 1, 3]].forEach(([a, c2, w, hh]) => gf.fillRect(x - U * 4 + a * U, chao - U * 14 + c2 * U, w * U, hh * U)); });
    // base de escavação: cabana de toras com janela acesa, chaminé e lanterna pendurada
    const xb = Math.round(W * (estreito ? .04 : .1) / U) * U, cw = U * (estreito ? 22 : 32), chh = U * (estreito ? 13 : 16);
    if (nome !== "anonovo" && xb + cw < W / 2 - longeBuraco) { const tor = nome === "artico" ? ["#5a4634", "#73593f", "#3e3024"] : nome === "vulcao" ? ["#3a2a2a", "#4e3838", "#241a1a"] : ["#6b4424", "#8a5a30", "#4a2e18"];
      for (let y = 0; y < chh; y += U * 2) { P(gf, xb, chao - chh + y, cw, U * 2, y % (U * 4) ? tor[0] : tor[1]); P(gf, xb, chao - chh + y + U, cw, U, tor[2]); }
      for (let i = 0; i < cw / 2 + U * 3; i += U) { P(gf, xb - U * 3 + i, chao - chh - i * .62, U, U * 3, i % (U * 4) ? "#3a2418" : "#4a2e1c"); P(gf, xb + cw + U * 2 - i, chao - chh - i * .62, U, U * 3, "#2a1a12"); }
      if (gelado) for (let i = 0; i < cw / 2 + U * 3; i += U) { P(gf, xb - U * 3 + i, chao - chh - i * .62 - U, U, U * 2, "#f2fbff"); P(gf, xb + cw + U * 2 - i, chao - chh - i * .62 - U, U, U * 2, "#dff1fa"); }
      P(gf, xb + U * 3, chao - U * 8, U * 5, U * 8, "#2a1a12"); P(gf, xb + U * 4, chao - U * 7, U * 3, U * 7, "#3a2418"); P(gf, xb + U * 6, chao - U * 4, U, U, "#ffd257");                       // porta
      P(gf, xb + cw - U * 9, chao - U * 9, U * 6, U * 5, "#2a1a12"); P(gf, xb + cw - U * 8, chao - U * 8, U * 4, U * 3, "#ffcf6b"); P(gf, xb + cw - U * 6, chao - U * 8, U, U * 3, "#2a1a12");   // janela acesa
      P(gf, xb + cw - U * 7, chao - chh - U * 13, U * 3, U * 8, "#4a4640"); P(gf, xb + cw - U * 8, chao - chh - U * 14, U * 5, U, "#6a665e");                                                    // chaminé
      k.fumaca.push({ x: xb + cw - U * 5.5, y: -chh - U * 14 }); k.luzes.push({ x: xb + cw - U * 6, y: -U * 6.5, r: U * 14, a: .22 });
      const xp = xb + cw + U * 6; P(gf, xp, chao - U * 17, U * 2, U * 17, "#4a2e18"); P(gf, xp, chao - U * 17, U * 7, U, "#4a2e18"); k.lanterna = { x: xp + U * 6, y: -U * 16 }; }                 // poste da lanterna
    if (nome === "anonovo") praia(gf, k, chao, estreito, livre);
    if (nome === "natal") natal(gf, k, chao, estreito, livre, xb, cw, chh);
    if (FER.decor[nome]) try { FER.decor[nome](gf, k, chao, estreito, x => livre(x) && (x + U * 20 < xb || x > xb + cw + U * 16), { P, U, W, H }); } catch (e) {}   // 27/12: enfeites da data (não desenha em cima da cabana)
    for (let i = 0; i < (estreito ? 9 : 22); i++) { const x = Math.round((.03 + h(i, 95) * .94) * W / U) * U; if (!livre(x) || !b.flores.length) continue; if (k.lanterna && Math.abs(x - k.lanterna.x) < U * 8) continue; k.flores.push({ x, cor: b.flores[i % b.flores.length], alt: 3 + (h(i, 96) * 4 | 0), ph: h(i, 97) * 6 }); }
    if (nome === "floresta" || nome === "amanhecer") for (let i = 0; i < (estreito ? 3 : 6); i++) { const x = Math.round((.06 + h(i, 98) * .88) * W / U) * U; if (livre(x)) { P(gf, x, chao - U * 3, U, U * 3, "#e8dcc4"); P(gf, x - U * 2, chao - U * 5, U * 5, U * 2, nome === "floresta" ? "#57e0e6" : "#d94a3a"); P(gf, x - U, chao - U * 6, U * 3, U, nome === "floresta" ? "#a8f4f6" : "#ff8a7a"); if (nome === "floresta") k.cogus.push({ x, y: -U * 5, ph: i * 1.3 }); } }
    k.frente = frente; k.HF = HF;
    // vida ambiente: listas fixas, movimento calculado pelo relógio
    k.cadente = { t: 4 + r() * 6 }; k.bando = { t: 6 + r() * 8 };
    K = k; try { cache.clear(); } catch (e) {}                    // a faixa de cima do chão e o subsolo dependem do bioma
    return k;
  }
  const pronto = () => (K && K.W === W && K.H === H && K.PX === PX && K.nome === atual()) ? K : constroi();

  /* ---------- desenho do céu e das camadas (dentro do draw do jogo, antes da terra) ---------- */
  let falhas = 0;
  function ceu(camY) { if (!API.on) return false; try { return ceuDe(camY); } catch (e) { ctx.globalAlpha = 1; if (++falhas >= 3) { API.on = false; try { cache.clear(); } catch (e2) {} } return false; } }
  function ceuDe(camY) {
    const k = pronto(), b = k.b, camT = -H * .62, d = camY - camT, t = clock, quieto = calmo();
    ctx.drawImage(k.ceu, 0, camY);                                                                                       // céu: preso à tela
    const topo = camY;
    if (b.aurora) { const passo = U * 4; for (let f = 0; f < 3; f++) for (let x = 0; x < W; x += passo) { const y = topo + H * (.12 + f * .09) + Math.sin(x * .006 + t * (quieto ? 0 : .35) + f * 2) * H * .035 + Math.sin(x * .017 - t * (quieto ? 0 : .22) + f) * H * .018, alt = H * (.07 + .05 * Math.sin(x * .011 + t * (quieto ? 0 : .5) + f * 1.7));
      ctx.globalAlpha = .1; P(ctx, x, y, passo, alt, f === 1 ? "#a35cff" : "#4de0a0"); ctx.globalAlpha = .2; P(ctx, x, y, passo, U * 2, f === 1 ? "#c79bff" : "#9af7c8"); } ctx.globalAlpha = 1; }
    for (const s of k.estrelas) { ctx.globalAlpha = quieto ? .8 : .3 + .7 * Math.abs(Math.sin(t * s.sp + s.ph)); ctx.fillStyle = "#f5e9d6"; ctx.fillRect(s.x, topo + s.y, U, U); if (s.s > 1) { ctx.fillRect(s.x - U, topo + s.y, U * 3, U); if (s.s > 2) ctx.fillRect(s.x, topo + s.y - U, U, U * 3); } }
    ctx.globalAlpha = 1;
    if (b.vida.cadente && !quieto) { const c = k.cadente, p = (t - c.t) / .7; if (p > 1) { c.t = t + 7 + h(Math.floor(t), 7) * 12; c.x = W * (.1 + h(Math.floor(t), 8) * .6); c.y = H * (.05 + h(Math.floor(t), 9) * .22); c.dir = h(Math.floor(t), 10) < .5 ? 1 : -1; }
      else if (p >= 0 && c.x != null) for (let i = 0; i < 9; i++) { const q = p * 1.1 - i * .03; if (q < 0 || q > 1) continue; ctx.globalAlpha = (1 - i / 9) * (1 - q); P(ctx, Math.round((c.x + c.dir * q * W * .2) / U) * U, topo + Math.round((c.y + q * H * .09) / U) * U, U * (i ? 1 : 2), U, "#fff3d6"); } ctx.globalAlpha = 1; }
    if ((b.vida.passaro || b.vida.morcego) && !quieto) { const bd = k.bando, p = (t - bd.t) / 16; if (p > 1) { bd.t = t + 9 + h(Math.floor(t), 12) * 16; bd.y = H * (.14 + h(Math.floor(t), 13) * .2); bd.dir = h(Math.floor(t), 14) < .5 ? 1 : -1; }
      else if (p >= 0 && bd.y != null) for (let i = 0; i < 7; i++) { const x = (bd.dir > 0 ? -40 : W + 40) + bd.dir * p * (W + 160) - bd.dir * Math.abs(i - 3) * U * 5, y = topo + bd.y + (i - 3) * U * 3 + Math.sin(t * 2 + i) * U * 2, bate = Math.sin(t * (b.vida.morcego ? 14 : 9) + i) > 0;
        ctx.fillStyle = b.vida.morcego ? "#0a0812" : "#2a1a2e"; ctx.fillRect(Math.round(x / U) * U, Math.round(y / U) * U, U, U); ctx.fillRect(Math.round(x / U) * U - U * 2, Math.round(y / U) * U + (bate ? -U : U), U * 2, U); ctx.fillRect(Math.round(x / U) * U + U, Math.round(y / U) * U + (bate ? -U : U), U * 2, U); } }
    const yL = -k.HL + d * .82, vesperas = (window.ANONOVO || {}).on; if (vesperas) fogos(topo, t, quieto);
    ctx.drawImage(k.longe, 0, Math.round(yL)); if (k.cabos) bondinho(k, Math.round(yL), t, quieto);                                                // horizonte: quase parado
    if (k.cratera && !quieto) { const cx = k.cratera.x, cy = yL + k.cratera.y; brilho(ctx, cx, cy - U * 2, U * 16, "#ff7a2a", .16 + .08 * Math.sin(t * 1.7));
      for (let i = 0; i < 9; i++) { const f = ((t * .09 + i / 9) % 1), x = cx + Math.sin(f * 5 + i) * U * (6 + f * 30) + f * W * .05, y = cy - f * H * .34, s = U * (3 + f * 9 | 0); ctx.globalAlpha = .34 * (1 - f); P(ctx, Math.round(x / U) * U - s, Math.round(y / U) * U, s * 2, s, "#3a2c2c"); } ctx.globalAlpha = 1; }
    for (const n of k.nuvens) { const spr = k.nuvemSpr[n.s], x = ((n.x + (quieto ? 0 : t * n.v)) % (W + spr.width + 60)) - spr.width - 30; ctx.globalAlpha = b.nuvemA; ctx.drawImage(spr, Math.round(x / U) * U, Math.round((topo + n.y + d * .0) / U) * U); } ctx.globalAlpha = 1;
    const yM = -k.HL + d * .55; ctx.drawImage(k.medio, 0, Math.round(yM)); if (k.balsas) { fogos(topo, t, quieto, Math.round(yM) + k.HL + k.nivel);
      for (const p of k.pisca) if (p.longe) { ctx.globalAlpha = quieto ? .8 : .3 + .7 * (Math.sin(t * 2 + p.ph) > 0); P(ctx, p.x, Math.round(yL) + k.HL + p.y, U, U, p.cor); } ctx.globalAlpha = 1; }                                                 // plano médio: anda mais
    if (!quieto && k.chamine) for (let i = 0; i < 6; i++) { const f = ((t * .11 + i / 6) % 1), x = k.chamine.x + Math.sin(f * 4 + i) * U * 3 + f * U * 12, y = yM + k.HL + k.chamine.y - f * U * 30; ctx.globalAlpha = .3 * (1 - f); P(ctx, Math.round(x / U) * U, Math.round(y / U) * U, U * (2 + f * 3 | 0), U * (1 + f * 2 | 0), "#d8d0d8"); } ctx.globalAlpha = 1;
    ctx.drawImage(k.frente, 0, -k.HF);                                                                                    // primeiro plano: preso ao chão
    for (const f of k.flores) { const bal = quieto ? 0 : Math.round(Math.sin(t * 1.6 + f.ph) * 1.2) * U; P(ctx, f.x, -f.alt * U, U, f.alt * U, b.chao[2]); P(ctx, f.x + bal - U, -f.alt * U - U * 2, U * 3, U * 2, f.cor); P(ctx, f.x + bal, -f.alt * U - U, U, U, "#fff3d6"); }
    for (const c of k.cogus) brilho(ctx, c.x + U, c.y + U, U * 7, "#57e0e6", quieto ? .12 : .09 + .08 * Math.sin(t * 2 + c.ph));
    for (const f of k.fumaca) if (!quieto) for (let i = 0; i < 5; i++) { const p = ((t * .16 + i / 5) % 1), x = f.x + Math.sin(p * 5 + i * 2) * U * 3 + p * U * 9, y = f.y - p * U * 26; ctx.globalAlpha = .34 * (1 - p); P(ctx, Math.round(x / U) * U, Math.round(y / U) * U, U * (2 + p * 4 | 0), U * (2 + p * 3 | 0), "#cfc6cf"); }
    ctx.globalAlpha = 1;
    if (k.lanterna) { const a = quieto ? 0 : Math.sin(t * 1.3) * .22, lx = k.lanterna.x + Math.sin(a) * U * 7, ly = k.lanterna.y + Math.cos(a) * U * 7 - U * 7;       // lanterna balançando
      for (let i = 1; i <= 3; i++) P(ctx, Math.round((k.lanterna.x + Math.sin(a) * U * 2 * i) / U) * U, Math.round((k.lanterna.y + U * 2 * i) / U) * U - U * 1, U, U * 2, "#2a1a12");
      brilho(ctx, lx + U, ly + U * 2, U * 15, "#ffcf6b", .1 + (quieto ? 0 : .025 * Math.sin(t * 7)));
      P(ctx, Math.round(lx / U) * U - U, Math.round(ly / U) * U, U * 4, U * 5, "#2a1a12"); P(ctx, Math.round(lx / U) * U, Math.round(ly / U) * U + U, U * 2, U * 3, "#ffe27a"); }
    for (const p of k.pisca) { if (p.longe) continue; const a = quieto ? 1 : .5 + .5 * Math.sin(t * 2.2 + p.ph); ctx.globalAlpha = .45 + .55 * a; P(ctx, p.x, p.y, U, U, p.cor); ctx.globalAlpha = .22 * a; P(ctx, p.x - U, p.y - U, U * 3, U * 3, p.cor); } ctx.globalAlpha = 1;
    for (const l of k.luzes) brilho(ctx, l.x, l.y, l.r * .7, "#ffcf6b", l.a * .4);
    return true;
  }

  /* ---------- por cima de tudo: vaga-lumes, folhas, neve, cinzas, e o brilho dos veios perto da lanterna do capacete ---------- */
  let ultTit = null, ultLang = null;
  function vida() {
    const tit = mode === "title"; if (tit !== ultTit) { ultTit = tit; document.body.classList.toggle("v9t", tit); }
    if (CFG.lang !== ultLang) { ultLang = CFG.lang; ui(); }
    if (!K) return; const k = K, v = k.b.vida, camY = Math.round((camD + SURF) * MPX), t = clock, quieto = calmo();
    ctx.save(); ctx.translate(0, -camY);
    if (camY < U * 30 && !quieto) {
      const zona = H * .62;
      for (let i = 0; i < (v.vaga || 0); i++) { const x = h(i, 51) * W + Math.sin(t * .7 + i * 2.1) * U * 18, y = -U * (5 + h(i, 52) * 46) + Math.cos(t * .9 + i) * U * 6; ctx.globalAlpha = .2 + .8 * Math.abs(Math.sin(t * 1.6 + i * 1.3)); P(ctx, Math.round(x / U) * U, Math.round(y / U) * U, U, U, i % 3 ? "#ffe27a" : "#b6ff7a"); ctx.globalAlpha *= .25; P(ctx, Math.round(x / U) * U - U, Math.round(y / U) * U - U, U * 3, U * 3, "#ffe27a"); }
      for (let i = 0; i < (v.folha || 0); i++) { const p = ((t * (.05 + h(i, 53) * .05) + h(i, 54)) % 1), x = p * (W + 80) - 40, y = -zona * (.1 + h(i, 55) * .7) + Math.sin(p * 18 + i) * U * 9 + p * zona * .25; ctx.globalAlpha = .8; P(ctx, Math.round(x / U) * U, Math.round(y / U) * U, U * 2, U, i % 2 ? "#ff8fb1" : "#ffd98a"); }
      for (let i = 0; i < (v.neve || ((window.NATAL || {}).tela ? 50 : 0)); i++) { const longe = i % 2, p = ((t * (longe ? .045 : .09) + h(i, 56)) % 1), x = (h(i, 57) * W + Math.sin(t * .8 + i) * U * 8 + p * W * .06) % W, y = -zona + p * zona * 1.02; ctx.globalAlpha = longe ? .45 : .9; P(ctx, Math.round(x / U) * U, Math.round(y / U) * U, longe ? U : U * 2, longe ? U : U * 2, "#ffffff"); }
      for (let i = 0; i < (v.cinza || 0); i++) { const p = ((t * (.035 + h(i, 58) * .05) + h(i, 59)) % 1), x = (h(i, 60) * W + Math.sin(t * .6 + i) * U * 12) % W, y = -p * zona; ctx.globalAlpha = .55 * (1 - p * .6); P(ctx, Math.round(x / U) * U, Math.round(y / U) * U, U, U, i % 4 ? "#8a7f86" : "#c8bec4"); }
      for (let i = 0; i < (v.brasa || 0); i++) { const p = ((t * (.07 + h(i, 64) * .06) + h(i, 65)) % 1), x = (h(i, 66) * W + Math.sin(t * 1.4 + i) * U * 10) % W, y = -p * zona * .8; ctx.globalAlpha = 1 - p; P(ctx, Math.round(x / U) * U, Math.round(y / U) * U, U, U, i % 2 ? "#ffd257" : "#ff7a2a"); }
      for (let i = 0; i < (v.poeira || 0); i++) { const p = ((t * (.06 + h(i, 67) * .05) + h(i, 68)) % 1), x = p * (W + 60) - 30, y = -U * (2 + h(i, 69) * 16) + Math.sin(p * 20 + i) * U * 2; ctx.globalAlpha = .4; P(ctx, Math.round(x / U) * U, Math.round(y / U) * U, U * 2, U, "#f2c890"); }
      ctx.globalAlpha = 1;
      try { FER.vida(ctx, k.nome, { P, U, W, zona, t, h }); } catch (e) {}   // 27/12: confete, corações, pétalas e balões das datas comemorativas
    }
    if (started && !moleGone && !quieto && k.veios.size) {                         // veios cintilam quando a luz do capacete passa perto
      const C = moleCenter(), raio = SPX * 17, c0 = Math.floor((C.y - raio) / CH), c1 = Math.floor((C.y + raio) / CH);
      for (let ci = c0; ci <= c1; ci++) { const lista = k.veios.get(ci); if (!lista) continue;
        for (const p of lista) { const dx = p.x - C.x, dy = p.y - C.y, d2 = dx * dx + dy * dy; if (d2 > raio * raio) continue; const perto = 1 - Math.sqrt(d2) / raio, pisca = .5 + .5 * Math.sin(t * 9 + p.x * .7 + p.y * .3);
          ctx.globalAlpha = Math.min(1, perto * 1.4) * (.35 + .65 * pisca); P(ctx, p.x, p.y, PX, PX, "#ffffff"); if (pisca > .8 && perto > .35) { ctx.globalAlpha *= .7; P(ctx, p.x - PX, p.y, PX * 3, PX, p.cor); P(ctx, p.x, p.y - PX, PX, PX * 3, p.cor); } } }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  /* ---------- subsolo: faixa de cima no tom do bioma, raízes gigantes, fendas com caverna ao fundo, veios e divisas marcadas ---------- */
  const VEIO = { "STONE LAYER": ["#c8763a", "#e9a15e"], "DARK CAVES": ["#57e0e6", "#c79bff"], "ICE LAYER": ["#bfe9ff", "#ffffff"], "MAGMA": ["#ffd257", "#ff9b3d"], "BEDROCK": ["#7fd6ff", "#ffd257"], "CORE": ["#fff6d0", "#ffd27a"] };
  function subsolo(g, ci) {
    const k = pronto(), r = rng(ci * 4513 + 77), meio = W / 2, folga = SPX * 15, cols = Math.ceil(W / B), rows = CH / B;
    if (ci === 0 && (k.nome === "deserto" || k.nome === "artico" || k.nome === "natal" || k.nome === "anonovo" || k.nome === "vulcao")) for (let col = 0; col < cols; col++) for (let rr = 0; rr * B < PX * 3; rr++) { g.fillStyle = k.b.chao[(h(col, rr) * 3) | 0]; g.fillRect(col * B, rr * B, B, B); }
    // divisas entre camadas: uma faixa pontilhada escura embaixo, pedrinhas claras em cima e pingos da camada de cima
    let ant = null;
    for (let rr = 0; rr < rows; rr++) { const wy = ci * CH + rr * B; if (wy < PX * 6) continue; const linha = new Array(cols);
      for (let col = 0; col < cols; col++) linha[col] = layerIdx(wy / MPX - SURF, col * B);
      if (ant) for (let col = 0; col < cols; col++) if (ant[col] !== linha[col]) { const L = LAYERS[linha[col]], La = LAYERS[ant[col]], x = col * B, y = rr * B;
        g.fillStyle = L.pal[2]; g.fillRect(x, y + B, B, PX); if ((col + rr) & 1) g.fillRect(x, y + B + PX, PX, PX); g.fillStyle = La.pal[3]; g.fillRect(x + ((col & 1) ? PX : 0), y - PX, PX, PX);
        if (h(col, ci * 64 + rr) < .16) { const n = 2 + (h(col, rr + 5) * 4 | 0); g.fillStyle = La.pal[1]; for (let q = 0; q < n; q++) g.fillRect(x + PX * (q & 1), y + B + q * PX, PX, PX); } }
      ant = linha; }
    // raízes gigantes na terra de cima (atravessam os blocos)
    for (let i = 0; i < 3; i++) { const y0 = r() * CH * .8, wy0 = ci * CH + y0, m = wy0 / MPX - SURF; if (m < 4 || m > 430) continue; let x = r() * W, y = y0, dir = r() < .5 ? -1 : 1; const n = 40 + (r() * 50 | 0);
      for (let s = 0; s < n && y < CH - PX; s++) { if (Math.abs(x - meio) > folga) { g.fillStyle = "#8a6238"; g.fillRect(snap(x), snap(y), PX * 4, PX * 3); g.fillStyle = "#b08a54"; g.fillRect(snap(x), snap(y), PX * 3, PX); g.fillStyle = "#33200f"; g.fillRect(snap(x) + PX, snap(y) + PX * 3, PX * 4, PX);
          if (s % 9 === 4) { let bx = x, by = y; for (let q = 0; q < 7; q++) { bx -= dir * PX * (1 + (r() < .5)); by += PX * 2; g.fillStyle = "#8a6238"; g.fillRect(snap(bx), snap(by), PX * 2, PX * 2); g.fillStyle = "#33200f"; g.fillRect(snap(bx) + PX * 2, snap(by) + PX, PX, PX); } } }
        x += dir * PX * (1.5 + r() * 2); y += PX * (r() < .7 ? 1 : 2); if (r() < .06) dir = -dir; } }
    // fendas: rasgo escuro com uma caverna distante lá dentro
    const lista = [];
    for (let i = 0; i < 2; i++) { const cx = r() * W, y0 = 40 + r() * (CH - 220), alt = 90 + r() * 110, wy0 = ci * CH + y0; if (Math.abs(cx - meio) < folga + PX * 10 || wy0 / MPX - SURF < 60) continue;
      const L = LAYERS[layerIdx((wy0 + alt / 2) / MPX - SURF, cx)], fundo = shade(L.pal[2], .22), meioTom = shade(L.pal[2], .42);
      for (let y = 0; y < alt; y += PX) { const t = y / alt, w = PX * Math.max(1, Math.round((Math.sin(t * Math.PI) * (5 + 3 * Math.sin(t * 9 + i))) + (h(y, ci + i) - .5) * 2)), x = snap(cx + Math.sin(t * 5 + i) * PX * 3);
        g.fillStyle = fundo; g.fillRect(x - w, y0 + y, w * 2, PX); g.fillStyle = L.pal[3]; g.fillRect(x - w - PX, y0 + y, PX, PX); g.fillStyle = shade(L.pal[2], .7); g.fillRect(x + w, y0 + y, PX, PX);
        if (t > .55 && w > PX * 3) { g.fillStyle = meioTom; const hh = PX * Math.round((t - .55) * 9 * (.5 + .5 * Math.sin(x * .3 + y * .05))); g.fillRect(x - w + PX, y0 + y, Math.max(PX, w - PX), PX); if (hh > 0 && (y / PX) % 3 === 0) g.fillRect(x + PX, y0 + y - hh, PX, hh); }      // chão e estalagmites ao fundo
        if (t < .3 && w > PX * 3 && (y / PX) % 4 === 0) { g.fillStyle = meioTom; g.fillRect(x - PX * 2, y0 + y, PX, PX * 2); } } }                                                              // estalactites
    // veios de minério (as posições ficam guardadas: a luz do capacete faz brilhar)
    for (let i = 0; i < 4; i++) { let x = r() * W, y = 20 + r() * (CH - 60); const nomeL = LAYERS[layerIdx((ci * CH + y) / MPX - SURF, x)].name, cor = VEIO[nomeL]; if (!cor || Math.abs(x - meio) < folga) continue; const n = 7 + (r() * 10 | 0), dir = r() < .5 ? -1 : 1;
      for (let s = 0; s < n; s++) { const c = r() < .35 ? cor[1] : cor[0]; g.fillStyle = c; g.fillRect(snap(x), snap(y), PX, PX); if (r() < .4) g.fillRect(snap(x) + PX, snap(y), PX, PX); if (s % 3 === 1) lista.push({ x: snap(x), y: ci * CH + snap(y), cor: c }); x += dir * PX * (1 + (r() < .5)); y += PX * (r() < .6 ? 1 : 0); if (y > CH - PX * 2) break; } }
    k.veios.set(ci, lista);
  }

  /* ---------- escolha do cenário: seletor no ☰ e botão na tela inicial ---------- */
  function troca(nome, avisa) { S9.bioma = nome === "auto" || VALE(nome) ? nome : "auto"; grava(CH9, S9); K = null; try { cache.clear(); } catch (e) {} ui();
    if (avisa) try { V6.toast("🌄 " + tr("v9" + atual()) + (S9.bioma === "auto" ? " · auto" : "")); } catch (e) {} }
  function ui() { const s = document.getElementById("v9Bioma"); if (s) { [...s.options].forEach(o => { o.textContent = "🌄 " + tr("v9" + o.value); }); s.value = S9.bioma; s.setAttribute("aria-label", tr("v9Cen")); }
    const b = document.getElementById("v9bCen"); if (b) { b.innerHTML = "🌄<span> " + tr("v9c_" + atual()) + (S9.bioma === "auto" ? " · AUTO" : "") + "</span>"; b.title = tr("v9Cen") + ": " + tr("v9" + atual()); b.setAttribute("aria-label", b.title); } }
  function monta() {
    const grade = document.querySelector("#menu .mgrid"), lang = document.getElementById("cLang");
    if (grade && !document.getElementById("v9Bioma")) { const s = document.createElement("select"); s.id = "v9Bioma"; ["auto"].concat(NOMES, DATA).forEach(n => { const o = document.createElement("option"); o.value = n; s.appendChild(o); }); s.onchange = () => { troca(s.value, true); try { SOM.init(); SOM.clique(); } catch (e) {} }; grade.insertBefore(s, lang || null); }
    const tools = document.getElementById("tools");
    if (tools && !document.getElementById("v9bCen")) { const b = document.createElement("button"); b.id = "v9bCen"; b.type = "button"; b.onclick = () => { const ord = ["auto"].concat(NOMES), i = ord.indexOf(S9.bioma); troca(ord[(i + 1) % ord.length], true); try { SOM.init(); SOM.clique(); } catch (e) {} }; tools.appendChild(b); }
    ui();
  }
  const API = { on: true, ceu, vida, subsolo, troca, atual, NOMES, ui, get K() { return K; } };
  try { monta(); } catch (e) {}
  try { const draw9 = draw; draw = function () { draw9(); try { vida(); } catch (e) {} }; } catch (e) {}
  try { cache.clear(); } catch (e) {}
  return API;
})();
