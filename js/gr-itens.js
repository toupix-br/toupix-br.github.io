/* ================= ITENS NOVOS E AURAS DO GUARDA-ROUPA (28/12/2026, pedido do Mateus) =================
   16 itens de vestir e 5 auras, todos de COMPRAR (preço em js/gr-catalogo.js, GR_CATALOGO.itens). Entram pela porta (js/gr-porta.js),
   do mesmo jeito que os itens dos chefões entram (TROF + uma linha no GRUPOS), só que com preço e sem chefão: [id, preço].
   Não caem na Masmorra (o sorteio de lá procura o item pelo chefão, e estes não têm "de").
     chapéus (5): coroa de gelo, auréola, faixa ninja, headset, boina
     rosto   (4): óculos pixel, aviador, visor, curativo no focinho
     extra   (3): asas de morcego, escudo redondo, espadão nas costas
     roupa   (4): jaqueta de time, quimono, jaleco, moletom
     auras   (5): pó de ouro, bolhas, neve, chama roxa, estrelas
   AS AURAS FICAM NA ABA "MASCOTE" (a pessoa escolhe mascote OU aura). Motivo: o jogo já desenha o que está nesse espaço em todos os
   modos e já manda ele pras salas; um espaço novo só apareceria nas telas que eu fiz. No desenho do bicho a aura é parada e muda
   um pouco quando ele pisca ou dá o passo; ANIMADA de verdade ela é no palco do guarda-roupa novo e nos modos de palco (GR_AURA.pinta).
   As medidas são as do masmorra-itens.js: folha de 52 x 50, meio em x = 26, cabeça de y 10 a 34, olhos em y 21; a.nuca = de costas.
   Os ids não mudam nunca. Pra desligar: ITENS_NOVOS_LIGADO = false (quem comprou continua com o item no save; só não aparece). */
var ITENS_NOVOS_LIGADO = true;
var GR_AURA = null;
(() => {
  "use strict";
  if (typeof GR_PORTA === "undefined" || typeof GR_CATALOGO === "undefined") return;
  const AURAS = ["poOuro", "bolhas", "neve", "chamaRoxa", "estrelas"];
  const sorte = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  GR_PORTA.quando("itens novos", K => {
    if (!ITENS_NOVOS_LIGADO || !K.TROF || !K.GRUPOS || !K.fNovo) return;
    const { fE, fR, fTri, fCurva, fP, sSet, sGet, sOutline, fNovo, GRUPOS, TROF } = K, C = 26, ESC = "#1a1412", LADOS = [-1, 1], PRECOS = GR_CATALOGO.itens || {};
    const tom = (a, b, c) => [a, b, c];
    const OURO = tom("#e0a83a", "#ffe08a", "#96661a"), GELO = tom("#8fd8ff", "#e6f9ff", "#4a9fd8"), PRETO = tom("#2a2630", "#4a4456", "#15121a"), BRANCO = tom("#eceff4", "#ffffff", "#b4bccb"),
      VINHO = tom("#9c2f3c", "#c4505a", "#661a26"), FERRO = tom("#aebac8", "#eef4fa", "#6c7a8c"), COURO = tom("#6b4424", "#93643a", "#432813"), ROXO = tom("#5a3a86", "#8462b4", "#38225a"), CIANO = tom("#35d0e0", "#b4f6fa", "#178a9c");
    // desenha a peça numa folha à parte, contorna e cola por cima (é o que separa uma peça da outra)
    const peca = (s, f, cor) => { const t = fNovo(); f(t); sOutline(t, cor || ESC); t.p.forEach((c, i) => { if (c) { s.p[i] = c; if (s.t) s.t[i] = 0; } }); };
    const vazio = (s, x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < 52 && y < 50 && !sGet(s, x, y)) sSet(s, x, y, c); };   // só pinta onde não tem bicho
    const olhos = a => (a.olhos && a.olhos.length ? a.olhos : [[C - 8, 21], [C + 5, 21]]);
    const quadro = a => a.pose === "blink" ? 1 : a.pose === "dig" || (a.passo | 0) % 2 ? 2 : 0;

    const ITENS = [
      /* ---------- chapéus ---------- */
      { id: "coroaGelo", g: "chapeu", pt: "Coroa de gelo", en: "Ice crown", luz: [14.5, 6], frente(s) { peca(s, t => { fR(t, 15, 8, 36, 11, 1, GELO);
          [[16, 4, 2], [21, 1, 2.4], [25.5, -1, 2.8], [30, 1, 2.4], [35, 4, 2]].forEach(([x, y, r]) => fTri(t, [x - r, 9], [x + r, 9], [x, y], GELO)); fP(t, [[20, 9], [25, 9], [26, 9], [31, 9]], "#ffffff"); fP(t, [[25, 3], [26, 4]], "#ffffff"); }, "#1c4a78"); } },
      { id: "aureola", g: "chapeu", pt: "Auréola", en: "Halo", luz: [14.5, 3], frente(s) { peca(s, t => { for (let k = 0; k < 44; k++) { const g = k / 44 * Math.PI * 2, x = 25.5 + Math.cos(g) * 9.4, y = 4.2 + Math.sin(g) * 2.6; sSet(t, x, y, y < 4 ? OURO[1] : OURO[0]); sSet(t, x, y + 1, y < 4 ? OURO[0] : OURO[2]); } }, "#7a5210"); } },
      { id: "ninja", g: "chapeu", pt: "Faixa ninja", en: "Ninja headband", luz: [14.5, 13], frente(s, a) { const V = tom("#c8323c", "#ee5a5a", "#86161c");
          for (let x = 11; x <= 40; x++) for (let y = 13; y <= 16; y++) if (sGet(s, x, y)) sSet(s, x, y, V[y === 13 ? 1 : y === 16 ? 2 : 0]);                                   // a faixa só pinta em cima da cabeça
          if (!a.nuca) fR(s, 22, 13, 29, 16, 1, FERRO); if (!a.nuca) fP(s, [[24, 14], [25, 15], [26, 14], [27, 15]], "#5a6676");                                                   // a plaquinha de metal
          peca(s, t => { const x0 = a.nuca ? 25 : 39, sob = a.pose === "dig" ? -2 : 0; fE(t, x0 + 1, 15, 2, 2, V); fCurva(t, [[x0 + 2, 15], [x0 + 6, 16 + sob], [x0 + 8, 20 + sob], [x0 + 10, 25 + sob]], 1.6, .9, V); fCurva(t, [[x0 + 2, 16], [x0 + 4, 19 + sob], [x0 + 5, 23 + sob], [x0 + 5, 28 + sob]], 1.5, .8, V); }, "#4a0c12"); } },
      { id: "headset", g: "chapeu", pt: "Headset", en: "Headset", luz: [14.5, 6], frente(s, a) { peca(s, t => { for (let k = 0; k <= 40; k++) { const g = Math.PI * (1 + k / 40), x = 25.5 + Math.cos(g) * 14.5, y = 20 + Math.sin(g) * 13; fE(t, x, y, 1.3, 1.3, PRETO); }
          LADOS.forEach(l => { fR(t, 25.5 + l * 14.5 - 2, 17, 25.5 + l * 14.5 + 2, 25, 2, PRETO); fP(t, [[Math.round(25.5 + l * 14.5), 20], [Math.round(25.5 + l * 14.5), 21], [Math.round(25.5 + l * 14.5), 22]], CIANO[0]); });
          if (!a.nuca) { fCurva(t, [[11, 24], [11, 28], [14, 31], [18, 31]], .8, .8, PRETO); fE(t, 19, 31, 1.5, 1.3, CIANO); } }); } },
      { id: "boina", g: "chapeu", pt: "Boina", en: "Beret", luz: [14.5, 7], frente(s) { peca(s, t => { fE(t, 23.5, 9, 12.5, 5.2, VINHO); fE(t, 20, 7.4, 6, 2.2, [VINHO[1], VINHO[1], VINHO[0]]); fR(t, 14, 11, 37, 12, 1, [VINHO[2], VINHO[0], VINHO[2]]); fR(t, 25, 2, 26, 4, 0, VINHO); }, "#3a0c14"); } },
      /* ---------- rosto ---------- */
      { id: "pixel", g: "rosto", pt: "Óculos pixel", en: "Pixel shades", frente(s, a) { if (a.nuca) return; const O = olhos(a), y = O[0][1];
          O.forEach(([x]) => { for (let yy = y - 1; yy <= y + 2; yy++) for (let xx = x - 2; xx <= x + 4; xx++) if (yy < y + 2 || (xx > x - 2 && xx < x + 4)) sSet(s, xx, yy, "#0c0b10"); fP(s, [[x - 1, y - 1], [x + 1, y - 1], [x, y]], "#ffffff"); });
          if (O.length > 1) for (let x = O[0][0] + 5; x < O[1][0] - 2; x++) sSet(s, x, y - 1, "#0c0b10"); for (let x = O[0][0] - 3; x >= O[0][0] - 6; x--) if (sGet(s, x, y - 1)) sSet(s, x, y - 1, "#0c0b10"); const u = O[O.length - 1][0]; for (let x = u + 5; x <= u + 8; x++) if (sGet(s, x, y - 1)) sSet(s, x, y - 1, "#0c0b10"); } },
      { id: "aviador", g: "rosto", pt: "Óculos aviador", en: "Aviators", frente(s, a) { if (a.nuca) return; const O = olhos(a), y = O[0][1], L = tom("#2f5a4a", "#6fa890", "#1c3a30");
          O.forEach(([x]) => { fE(s, x + 1, y + .8, 3.6, 3, OURO); fE(s, x + 1, y + .8, 2.7, 2.2, L); sSet(s, x, y, "#bfe8d6"); });
          if (O.length > 1) for (let x = O[0][0] + 5; x < O[1][0] - 2; x++) sSet(s, x, y - 1, OURO[0]); } },
      { id: "visor", g: "rosto", pt: "Visor futurista", en: "Future visor", frente(s, a) { if (a.nuca) return; const O = olhos(a), y = O[0][1], x0 = O[0][0] - 4, x1 = O[O.length - 1][0] + 6;
          fR(s, x0, y - 2, x1, y + 2, 2, PRETO); fR(s, x0 + 1, y - 1, x1 - 1, y + 1, 1, CIANO); for (let x = x0 + 2; x < x1 - 1; x += 3) sSet(s, x, y - 1, "#ffffff"); fP(s, [[x0 + 2, y + 1], [x1 - 2, y + 1]], CIANO[2]); } },
      { id: "curativo", g: "rosto", pt: "Curativo no focinho", en: "Snout bandage", frente(s, a) { if (a.nuca) return; const [nx, ny] = a.nariz || [C - 1, 26], B = tom("#e8c49a", "#fbe6c8", "#b98a5e"), y0 = ny - 3;
          for (let dx = -4; dx <= 5; dx++) { const cai = Math.round(dx * .3); for (let dy = -1; dy <= 1; dy++) if (sGet(s, nx + dx, y0 + dy + cai)) sSet(s, nx + dx, y0 + dy + cai, dy === 1 ? B[2] : Math.abs(dx - .5) < 2 ? B[1] : B[0]); }
          [[-3, 0], [4, 0]].forEach(([dx, dy]) => { const cai = Math.round(dx * .3); if (sGet(s, nx + dx, y0 + dy + cai)) sSet(s, nx + dx, y0 + dy + cai, B[2]); }); } },
      /* ---------- extra (costas) ---------- */
      { id: "asasMorcego", g: "extra", pt: "Asas de morcego", en: "Bat wings", tras(s, a) { const M = tom("#3a2a4e", "#5a4670", "#22172e"), sob = a.pose === "dig" ? -2 : 0; peca(s, t => LADOS.forEach(l => { const X = x => 25.5 + l * x;
          fTri(t, [X(7), 28 + sob], [X(25), 16 + sob], [X(23), 31 + sob], M); fTri(t, [X(7), 30 + sob], [X(23), 31 + sob], [X(19), 39 + sob], M); fTri(t, [X(7), 32 + sob], [X(19), 39 + sob], [X(11), 42 + sob], M);
          fCurva(t, [[X(8), 29 + sob], [X(14), 24 + sob], [X(20), 19 + sob], [X(25), 16 + sob]], .9, .6, [M[1], M[1], M[0]]); }), "#120a1a"); } },
      { id: "escudo", g: "extra", pt: "Escudo redondo", en: "Round shield", tras(s, a) { if (a.nuca) return; peca(s, t => { fE(t, 10.5, 34, 8.4, 8.4, FERRO); fE(t, 10.5, 34, 6.2, 6.2, tom("#3a6ac8", "#6a9aee", "#234a94")); fE(t, 10.5, 34, 2.2, 2.2, OURO); }); },
        frente(s, a) { if (!a.nuca) return; peca(s, t => { fE(t, 25.5, 36, 9, 9, FERRO); fE(t, 25.5, 36, 6.8, 6.8, tom("#3a6ac8", "#6a9aee", "#234a94")); fE(t, 25.5, 36, 2.4, 2.4, OURO); }); } },
      { id: "espadaCostas", g: "extra", pt: "Espadão nas costas", en: "Greatsword on the back", tras(s, a) { if (a.nuca) return; peca(s, t => { fCurva(t, [[40, 12], [32, 22], [20, 36], [9, 47]], 2.3, 1.2, FERRO); fCurva(t, [[40, 12], [32, 22], [20, 36], [9, 47]], .7, .5, [FERRO[1], FERRO[1], FERRO[1]]);
          fCurva(t, [[36, 9], [39, 11], [42, 14], [45, 16]], 1.6, 1.6, OURO); fCurva(t, [[41, 11], [43, 9], [45, 7], [47, 5]], 1.3, 1.3, COURO); fE(t, 47.5, 4.5, 1.8, 1.8, OURO); }); },
        frente(s, a) { if (!a.nuca) return; peca(s, t => { fCurva(t, [[38, 14], [32, 22], [22, 34], [14, 44]], 2.3, 1.2, FERRO); fCurva(t, [[34, 11], [37, 13], [40, 16], [43, 18]], 1.6, 1.6, OURO); fCurva(t, [[39, 13], [41, 11], [43, 9], [45, 7]], 1.3, 1.3, COURO); }); } },
      /* ---------- roupa: (u, v) vão de 0 a 1 dentro do tronco ---------- */
      { id: "varsity", g: "roupa", pt: "Jaqueta de time", en: "Varsity jacket", corpo: (u, v) => v > .86 || v < .1 ? BRANCO : u < .16 || u > .84 ? BRANCO : Math.abs(u - .5) < .035 ? tom("#16233f", "#16233f", "#0c1426") : u > .2 && u < .4 && v > .28 && v < .56 && (v < .36 || Math.abs(u - .3) < .04) ? OURO : tom("#27407a", "#4264ac", "#16264c") },
      { id: "kimono", g: "roupa", pt: "Quimono", en: "Kimono", corpo: (u, v) => v > .56 && v < .72 ? tom("#e8e2d4", "#ffffff", "#b9b2a0") : Math.abs((u - .5) - (v - .5) * .5) < .06 && v < .56 ? tom("#d8c8a8", "#f4e8cc", "#a8966e") : (Math.floor(u * 9) + Math.floor(v * 9)) % 4 === 0 ? tom("#3a4a9c", "#5a6cc4", "#232e66") : tom("#2c3884", "#4856ac", "#1a2256") },
      { id: "jaleco", g: "roupa", pt: "Jaleco de cientista", en: "Lab coat", corpo: (u, v) => Math.abs(u - .5) < .1 && v < .7 ? tom("#6fb4e8", "#a4d4f6", "#3f84bc") : u > .62 && u < .82 && v > .3 && v < .5 ? (v < .36 ? tom("#2a6ae0", "#2a6ae0", "#2a6ae0") : tom("#dfe6ee", "#f4f8fc", "#b4c0cc")) : Math.abs(u - .5) < .13 ? tom("#c4ccd6", "#e4eaf0", "#98a4b2") : BRANCO },
      { id: "moletom", g: "roupa", pt: "Moletom", en: "Hoodie", corpo: (u, v) => v < .12 ? tom("#4a4266", "#665c88", "#2e2844") : (Math.abs(u - .42) < .025 || Math.abs(u - .58) < .025) && v < .4 ? BRANCO : v > .58 && v < .86 && Math.abs(u - .5) < .3 ? (v < .63 || Math.abs(Math.abs(u - .5) - .29) < .02 ? tom("#4a4266", "#665c88", "#2e2844") : tom("#75699c", "#9488bc", "#4e456e")) : tom("#6a5e94", "#8a7eb4", "#463e68") },
      /* ---------- auras (ficam no espaço do mascote; no desenho do bicho só pintam onde não tem bicho) ---------- */
      { id: "poOuro", g: "mascote", aura: 1, pt: "Aura: pó de ouro", en: "Aura: gold dust", frente(s, a) { const q = quadro(a); for (let i = 0; i < 26; i++) { const g = sorte(i, 1 + q) * Math.PI * 2, r = 13 + sorte(i, 5) * 10, x = Math.max(1, Math.min(50, 25.5 + Math.cos(g) * r * 1.1)), y = Math.max(1, Math.min(48, 26 + Math.sin(g) * r)), c = i % 3 ? "#ffd257" : "#fff6c8";
          vazio(s, x, y, c); if (i % 4 === q) { vazio(s, x - 1, y, c); vazio(s, x + 1, y, c); vazio(s, x, y - 1, c); vazio(s, x, y + 1, c); } } } },
      { id: "bolhas", g: "mascote", aura: 1, pt: "Aura: bolhas", en: "Aura: bubbles", frente(s, a) { const q = quadro(a); for (let i = 0; i < 7; i++) { const x = i % 2 ? 44 + sorte(i, 2) * 5 : 3 + sorte(i, 2) * 5, y = 6 + ((sorte(i, 3) * 40 + q * 5) % 40), r = 1.4 + sorte(i, 4) * 1.6;
          for (let k = 0; k < 14; k++) { const g = k / 14 * Math.PI * 2; vazio(s, x + Math.cos(g) * r, y + Math.sin(g) * r, k < 4 ? "#ffffff" : "#8fd8ff"); } } } },
      { id: "neve", g: "mascote", aura: 1, pt: "Aura: neve", en: "Aura: snow", frente(s, a) { const q = quadro(a); for (let i = 0; i < 22; i++) { const x = sorte(i, 6) * 51, y = (sorte(i, 7) * 48 + q * 4) % 48; vazio(s, x, y, i % 3 ? "#ffffff" : "#cfe6ff"); if (i % 5 === 0) { vazio(s, x + 1, y, "#ffffff"); vazio(s, x, y + 1, "#ffffff"); } } } },
      { id: "chamaRoxa", g: "mascote", aura: 1, pt: "Aura: chama roxa", en: "Aura: purple flame", frente(s, a) { const q = quadro(a), F = ["#5a2a9c", "#8a4ae0", "#c79bff", "#f0e0ff"]; LADOS.forEach(l => [0, 1, 2].forEach(n => { const x0 = 25.5 + l * (19 + n * 2.6), h = 9 + sorte(n, 8 + q + (l > 0 ? 3 : 0)) * 9;
          for (let y = 0; y < h; y++) { const t = y / h, w = (1 - t) * 2.2 + .4, bal = Math.sin(y * .6 + n + q) * 1.2 * t; for (let dx = -w; dx <= w; dx++) vazio(s, x0 + dx + bal, 47 - y - n * 2, F[Math.min(3, Math.floor(t * 2.2 + (Math.abs(dx) < w * .4 ? 1 : 0)))]); } })); } },
      { id: "estrelas", g: "mascote", aura: 1, pt: "Aura: estrelas", en: "Aura: stars", frente(s, a) { const q = quadro(a); for (let i = 0; i < 4; i++) { const g = i / 4 * Math.PI * 2 + q * .45, x = Math.round(25.5 + Math.cos(g) * 22.5), y = Math.round(26 + Math.sin(g) * 19), c = i % 2 ? "#ffd257" : "#9fe8ff";
          [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1], [-2, 0], [2, 0], [0, -2], [0, 2]].forEach(([dx, dy]) => vazio(s, x + dx, y + dy, Math.abs(dx) + Math.abs(dy) < 2 ? "#ffffff" : c)); } } }
    ];
    ITENS.forEach(it => { if (PRECOS[it.id] == null) return;                                          // sem preço no catálogo = não entra
      const L = (GRUPOS.find(g => g[0] === it.g) || [])[1]; if (!L) return; TROF[it.id] = it; if (!L.some(x => x[0] === it.id)) L.push([it.id, PRECOS[it.id]]);
      STR.pt.v6Itens[it.id] = it.pt; STR.en.v6Itens[it.id] = it.en; });
  });

  /* ---------- a aura animada, pros desenhos que eu controlo (palco do guarda-roupa, modos de palco) ----------
     pinta(g, id, cx, pe, w, h, t, u): cx = meio do bicho, pe = y dos pés, w e h = tamanho do bicho na tela, t = tempo em ms, u = tamanho do ponto */
  const R = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); };
  GR_AURA = { ids: AURAS, de: uso => { const m = uso && uso.mascote; return AURAS.includes(m) ? m : null; },
    pinta(g, id, cx, pe, w, h, t, u) { if (!AURAS.includes(id)) return; const a0 = g.globalAlpha;
      if (id === "poOuro") for (let i = 0; i < 18; i++) { const f = (t / 2600 + sorte(i, 1)) % 1, ang = sorte(i, 2) * 6.283 + f * 1.2, r = (.42 + sorte(i, 3) * .3) * w, x = cx + Math.cos(ang) * r, y = pe - h * .5 + Math.sin(ang) * r * .8 - f * h * .15; g.globalAlpha = a0 * Math.sin(f * Math.PI); R(g, x, y, u, u, i % 3 ? "#ffd257" : "#fff6c8"); if (i % 4 === 0) { R(g, x - u, y, u * 3, u, "#ffd257"); R(g, x, y - u, u, u * 3, "#ffd257"); } }
      else if (id === "bolhas") for (let i = 0; i < 9; i++) { const f = (t / 3400 + sorte(i, 4)) % 1, x = cx + (sorte(i, 5) - .5) * w * 1.2 + Math.sin(f * 6 + i) * u * 3, y = pe - f * h * 1.15, s = u * (2 + (i % 3)); g.globalAlpha = a0 * (1 - f * f); R(g, x, y, s, u, "#8fd8ff"); R(g, x, y + s, s, u, "#8fd8ff"); R(g, x - u, y + u, u, s - u, "#8fd8ff"); R(g, x + s, y + u, u, s - u, "#8fd8ff"); R(g, x, y + u, u, u, "#ffffff"); }
      else if (id === "neve") for (let i = 0; i < 26; i++) { const f = (t / 3000 + sorte(i, 6)) % 1, x = cx + (sorte(i, 7) - .5) * w * 1.4 + Math.sin(f * 5 + i) * u * 2, y = pe - h * 1.1 + f * h * 1.1; g.globalAlpha = a0 * (f < .1 ? f * 10 : f > .85 ? (1 - f) / .15 : 1); R(g, x, y, u * (i % 4 ? 1 : 2), u * (i % 4 ? 1 : 2), i % 3 ? "#ffffff" : "#cfe6ff"); }
      else if (id === "chamaRoxa") for (let i = 0; i < 22; i++) { const f = (t / 900 + sorte(i, 8)) % 1, l = i % 2 ? 1 : -1, x = cx + l * w * (.34 + sorte(i, 9) * .14) + Math.sin(f * 7 + i) * u * 2 * f, y = pe - f * h * (.35 + sorte(i, 10) * .3), s = u * Math.max(1, Math.round(3 * (1 - f))); g.globalAlpha = a0 * (1 - f); R(g, x, y, s, s, ["#f0e0ff", "#c79bff", "#8a4ae0", "#5a2a9c"][Math.min(3, Math.floor(f * 4))]); }
      else if (id === "estrelas") for (let i = 0; i < 5; i++) { const ang = t / 1300 + i / 5 * 6.283, x = cx + Math.cos(ang) * w * .6, y = pe - h * .5 + Math.sin(ang) * h * .18, atras = Math.sin(ang) < 0, c = i % 2 ? "#ffd257" : "#9fe8ff", s = u * (atras ? 1 : 2); g.globalAlpha = a0 * (atras ? .55 : 1); R(g, x - s, y, s * 3, s, c); R(g, x, y - s, s, s * 3, c); R(g, x, y, s, s, "#ffffff"); }
      g.globalAlpha = a0; } };
})();
