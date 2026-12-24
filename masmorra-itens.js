/* 24/12 (pedido do quito): OS ITENS DOS CHEFÕES. Cada chefão da Masmorra tem um item de vestir que só cai dele (o machado do Minotauro,
   a cabeça da Medusa...). Aqui ficam o desenho, o nome e de quem é cada um; o sorteio e o aviso na luta estão no js/masmorra-premio.js.

   O guarda-roupa (js/v6-moedas-e-guarda-roupa.js) chama TOUPIX_TROFEUS(...) depois de montar os bichos, e este arquivo põe os itens no fim
   dos grupos chapéu, rosto, extra e roupa. O item não tem preço: só veste quem ganhou (S.itens[id]).
   Item novo: { id, de: chefão, g: grupo, pt, en } e as peças que ele usar:
     tras(s, a)   o que fica atrás do bicho (é desenhado antes do corpo)
     corpo(u, v, x, y)  a cor do tronco, como nas outras roupas
     frente(s, a) o que fica na frente (chapéu: em cima da cabeça; rosto: em cima da cara)
     luz: [x, y]  no chapéu, o ponto que brilha (a lanterna da cavada sai dali)
   A grade tem 52 x 50 e o meio do bicho é x = 26; a cabeça vai de y 10 a 34 e os olhos ficam em y 21. a.nuca = 1 quando ele aparece de
   costas, cavando. Um id tem no máximo 24 letras (regra do banco). */
window.TOUPIX_TROFEUS = function (K) {
  const { fE, fR, fTri, fCurva, fP, sSet, sGet, sOutline, fNovo, GRUPOS, TROF } = K, C = 26, ESC = "#1a1412", LADOS = [-1, 1];
  const tom = (a, b, c) => [a, b, c];
  const OURO = tom("#e0a83a", "#ffe08a", "#96661a"), GEMA = tom("#2fb8c4", "#b4f6f4", "#17707e"), OSSO = tom("#e6dabb", "#fff8e2", "#a8966e"), PRETO = tom("#2a2630", "#4a4456", "#15121a"), BRANCO = tom("#eceff4", "#ffffff", "#b4bccb"), COURO = tom("#6b4424", "#93643a", "#432813");

  /* ---------- peças ---------- */
  // desenha numa folha à parte, contorna e cola por cima: é o que separa uma peça da outra
  function peca(s, f, cor) { const t = fNovo(); f(t); sOutline(t, cor || ESC); t.p.forEach((c, i) => { if (c) { s.p[i] = c; s.t[i] = 0; } }); }
  const dentro = (s, pts, cor) => pts.forEach(([x, y]) => { if (sGet(s, x, y)) sSet(s, x, y, cor); });
  const esp = (l, x) => l < 0 ? C - x : C - 1 + x;   // a coluna do lado de lá: o bicho é simétrico em volta de 25,5
  const reta = (s, a, b, r0, r1, pal) => fCurva(s, [a, [a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3], [a[0] + (b[0] - a[0]) * 2 / 3, a[1] + (b[1] - a[1]) * 2 / 3], b], r0, r1, pal);
  // pena, cauda ou chama: sai de (x, y) no ângulo ang (0 = pra cima), engorda no meio e termina em ponta; ponta = [cores, onde começa]
  function folha(s, x, y, ang, comp, larg, pal, ponta, curva) { const n = Math.ceil(comp * 1.6);
    for (let k = 0; k <= n; k++) { const t = k / n, a = ang + (curva || 0) * t * t, r = Math.max(.5, larg * Math.sin(Math.PI * (.18 + t * .82)) * (1 - t * .18));
      x += Math.sin(a) * comp / n; y -= Math.cos(a) * comp / n; fE(s, x, y, r, r, ponta && t > ponta[1] ? ponta[0] : pal); } }
  const VERM = tom("#d8431c", "#f2701f", "#9c2412"), LARA = tom("#f78a1e", "#ffb03a", "#e0601a"), AMAR = tom("#ffd84a", "#fff2a0", "#ffb02e");
  function chama(s, x, y, h, w, inc) { folha(s, x, y, inc || 0, h, w, VERM); folha(s, x, y, inc || 0, h * .72, w * .72, LARA); folha(s, x, y, inc || 0, h * .42, w * .46, AMAR); }
  function gema(s, x, y, r) { fE(s, x, y, r + 1.1, r + 1.1, OURO); fE(s, x, y, r, r, GEMA); sSet(s, Math.round(x - r * .5), Math.round(y - r * .6), "#ffffff"); }
  // capuz: cobre a cabeça e deixa o rosto aberto (de costas cobre tudo)
  const capuz = (s, a, pal, rx, ry, cy) => { fE(s, C - .5, cy || 18, rx, ry, pal, undefined, (x, y) => a.nuca || y < 17 || ((x + .5 - 25.5) / 11.8) ** 2 + ((y + .5 - 26) / 10.4) ** 2 > 1); };

  const COBRA = tom("#3f9a3a", "#7ed05a", "#226026"), PELE = tom("#8fd08a", "#c4eebb", "#57985a"), MAR = tom("#2b8f96", "#58c4bc", "#175a68"), MAR2 = tom("#4aa6c8", "#93dcea", "#25698e"), VERMN = tom("#c92a2a", "#ee5a4a", "#86161c"),
    BARRO = tom("#8a6a52", "#b08e72", "#584030"), CARNE = tom("#cf9c78", "#eec4a0", "#99694a"), ROXO = tom("#6f4a9c", "#a07fd0", "#432a68"), AREIA = tom("#d8b05a", "#f4dc96", "#9c7830"), PELO = tom("#8a5a30", "#b4824a", "#573419"),
    PEDRA = tom("#8d9094", "#b9bdbf", "#5a5d66"), CRIS = tom("#2fc4c0", "#a8f6ee", "#15787e"), ROSA = tom("#dc6a72", "#f7a0a0", "#97384a"), JUBA = tom("#b4541c", "#dc8234", "#742e10"), JUBA2 = tom("#7c3412", "#a04c1c", "#4e1e0a"),
    FERRO = tom("#aebac8", "#eef4fa", "#6c7a8c"), PAU = tom("#7d522c", "#a8764a", "#4c2e16"), CINZA = tom("#6e6058", "#94857a", "#443a36"), VERDE = tom("#7fa088", "#aeccb0", "#4e6c5c"), AZUL = tom("#2f58b4", "#5f8ae0", "#1c3676");

  // cobra da Medusa: corpo fino e a cabecinha com olho e língua
  function cobrinha(s, P, vira) { peca(s, t => { fCurva(t, P, 1.9, 1.5, COBRA); const [x, y] = P[3].map(Math.round); fE(t, x + vira * .6, y, 2.7, 2.1, COBRA); fP(t, [[x + vira, y - 1]], "#ffe14a"); sSet(t, x + vira * 3, y + 1, "#ffb0a0"); }); }
  // cabeça da Hidra, de perfil, olhando pra fora
  function hidra(s, l, dy) { const X = x => l < 0 ? x : 51 - x;
    peca(s, t => { fCurva(t, [[X(17), 41 + dy], [X(4), 45 + dy], [X(1), 30 + dy], [X(8), 19 + dy]], 3.4, 2.7, ROXO); fCurva(t, [[X(15.5), 43 + dy], [X(6.5), 44 + dy], [X(3.8), 31 + dy], [X(10), 21 + dy]], 1.1, .9, AREIA); });
    peca(s, t => { reta(t, [X(9), 13 + dy], [X(13), 8 + dy], 1.4, .6, OSSO); reta(t, [X(6), 13 + dy], [X(8), 8 + dy], 1.2, .6, OSSO); fE(t, X(7), 16 + dy, 4.6, 3.6, ROXO); fE(t, X(3), 17.5 + dy, 3.2, 2.4, ROXO); fE(t, X(3.4), 19.6 + dy, 2.8, 1.2, tom("#4a2a50", "#4a2a50", "#4a2a50"));
      fP(t, [[X(2), 19 + dy], [X(4), 19 + dy], [X(6), 19 + dy]], "#ffffff"); fP(t, [[X(6), 15 + dy], [X(7), 15 + dy], [X(6), 14 + dy]], "#ffa028"); sSet(t, X(6), 15 + dy, "#20101a"); sSet(t, X(1), 16 + dy, "#2a1838"); }); }
  const olhosDe = (a, f) => (a.olhos || []).forEach(([x, y]) => f(x + 1, y));   // o meio do olho

  const ITENS = [
    { id: "chMedusa", de: "medusa", g: "chapeu", pt: "Cabeça da Medusa", en: "Medusa's head", luz: [14.5, 8], frente(s, a) {
      LADOS.forEach(l => { const X = x => l < 0 ? x : 51 - x;
        cobrinha(s, [[X(15), 18], [X(9), 17], [X(6), 22], [X(7), 27]], l); cobrinha(s, [[X(15), 14], [X(10), 15], [X(8), 11], [X(5), 16]], l); cobrinha(s, [[X(17), 11], [X(12), 12], [X(11), 6], [X(7), 8]], l); cobrinha(s, [[X(20), 9], [X(18), 3], [X(17), 9], [X(13), 4]], l); });
      cobrinha(s, [[24, 9], [21, 6], [24, 4], [21, 4]], -1); cobrinha(s, [[28, 9], [31, 6], [28, 4], [31, 4]], 1);
      peca(s, t => { capuz(t, a, PELE, 14.6, 12.4, 18.2); if (a.nuca) { for (let y = 10; y < 28; y += 3) for (let x = 14 + y % 2 * 2; x < 38; x += 4) dentro(t, [[x, y], [x + 1, y + 1]], COBRA[0]); return; }
        [[18, 1], [30, 0]].forEach(([x, e]) => { fR(t, x, 13, x + 3, 14, 0, AMAR); fP(t, [[x + 1 + (1 - e), 13], [x + 1 + (1 - e), 14]], "#2a2010"); fP(t, e ? [[x - 1, 11], [x, 11], [x + 1, 12], [x + 2, 12], [x + 3, 12]] : [[x + 4, 11], [x + 3, 11], [x + 2, 12], [x + 1, 12], [x, 12]], "#2f5a34"); }); });
      if (!a.nuca) peca(s, t => { for (let x = 14; x <= 37; x++) { const y = Math.round(7.4 + ((x - 25.5) / 11) ** 2 * 4); fP(t, [[x, y]], OURO[1]); sSet(t, x, y + 1, OURO[0]); } fTri(t, [22, 7], [29, 7], [25.5, 3], OURO); gema(t, 25.5, 7, 1.2); }); } },

    { id: "exMinotauro", de: "minotauro", g: "extra", pt: "Machado do Minotauro", en: "Minotaur's axe", tras(s, a) {
      const n = a.nuca, A = n ? [38, 20] : [40, 49], B = n ? [15, 42] : [42.5, 2], vx = B[0] - A[0], vy = B[1] - A[1], d = Math.hypot(vx, vy), ux = vx / d, uy = vy / d, M = [B[0] - ux * 9, B[1] - uy * 9], em = (k, w) => [M[0] + ux * k - uy * w, M[1] + uy * k + ux * w];
      peca(s, t => { reta(t, A, B, 1.3, 1.3, PAU); for (let k = 0; k < 4; k++) { const [x, y] = [A[0] + ux * (5 + k * 3), A[1] + uy * (5 + k * 3)].map(Math.round); dentro(t, [[x, y], [x + 1, y], [x - 1, y]], VERMN[k % 2 ? 2 : 0]); } });
      LADOS.forEach(l => peca(s, t => { for (let k = -8; k <= 8; k += .5) for (let w = 1; w <= 8; w += .5) { const alt = 2.8 + (w / 8) ** 1.5 * 6.4, fio = 7.6 - (k / 8) ** 2 * 1.8; if (Math.abs(k) > alt || w > fio) continue; const [x, y] = em(k, w * l).map(Math.round); sSet(t, x, y, w > fio - 1.2 ? FERRO[1] : w > fio - 2.2 ? "#d4deea" : Math.abs(k) > alt - 1.2 ? FERRO[2] : FERRO[0]); } }));
      peca(s, t => { gema(t, M[0], M[1], 1.3); }); } },

    { id: "chLeviata", de: "ness", g: "chapeu", pt: "Crista do Leviatã", en: "Leviathan's crest", luz: [14.5, 8], tras(s, a) {
      LADOS.forEach(l => { const X = x => l < 0 ? x : 51 - x; peca(s, t => { [[3, 10], [2, 17], [5, 24]].forEach(([x, y], k, L) => { const q = L[k + 1]; if (q) fTri(t, [X(15), 18], [X(x), y], [X(q[0]), q[1]], MAR2); }); [[3, 10], [2, 17], [5, 24]].forEach(([x, y]) => reta(t, [X(15), 18], [X(x), y], 1.2, .7, MAR)); }); }); },
      frente(s, a) { LADOS.forEach(l => { const X = x => l < 0 ? x : 51 - x; peca(s, t => fCurva(t, [[X(18), 9], [X(16), 6], [X(13), 6], [X(12), 3]], 1.8, .7, OSSO)); });
        peca(s, t => { capuz(t, a, MAR, 14.6, 12.2, 18.4); for (let y = 8; y < 32; y += 2) for (let x = 12 + (y % 4 ? 2 : 0); x < 41; x += 4) dentro(t, [[x, y], [x + 1, y]], MAR[2]);
          if (!a.nuca) { fP(t, [[17, 11], [18, 11], [19, 12], [20, 12], [34, 11], [33, 11], [32, 12], [31, 12]], "#0e3c48"); fR(t, 18, 13, 21, 15, 0, AMAR); fR(t, 30, 13, 33, 15, 0, AMAR); fP(t, [[20, 13], [20, 14], [20, 15], [31, 13], [31, 14], [31, 15]], "#16110f"); } });
        peca(s, t => { [[25.5, 1.4, 9], [25.5, 8, 13], [25.5, 14, 19], [25.5, 20, 25]].slice(0, a.nuca ? 4 : 1).forEach(([x, y, y1]) => { fTri(t, [x - 4, y1], [x + 4, y1], [x, y], MAR2); reta(t, [x, y1], [x, y], .8, .5, MAR); }); if (!a.nuca) LADOS.forEach(l => { fTri(t, [25.5 + l * 2, 9], [25.5 + l * 7, 9], [25.5 + l * 6, 3], MAR2); reta(t, [25.5 + l * 4, 9], [25.5 + l * 6, 3], .7, .5, MAR); }); }); } },

    { id: "chKrampus", de: "krampus", g: "chapeu", pt: "Gorro com chifres do Krampus", en: "Krampus's horned hat", luz: [14.5, 9.5], tras(s) {
      LADOS.forEach(l => { const X = x => l < 0 ? x : 51 - x; peca(s, t => { fCurva(t, [[X(17), 14], [X(4), 16], [X(0), 6], [X(9), 2]], 3.2, 1, AREIA); fCurva(t, [[X(9), 2], [X(11), 1.4], [X(12), 2], [X(12), 4]], 1, .6, AREIA);
        [[14, 12, 17], [11, 11, 17], [8, 10, 16], [5, 8, 13]].forEach(([x, y0, y1]) => { for (let y = y0; y <= y1; y++) dentro(t, [[X(x), y]], AREIA[2]); }); dentro(t, [[X(3), 7], [X(4), 7], [X(5), 5], [X(6), 5]], AREIA[2]); }); }); },
      frente(s) { peca(s, t => { fE(t, 25, 12, 10.6, 8.4, VERMN, undefined, (x, y) => y <= 13); fCurva(t, [[27, 6], [34, 1], [39, 5], [38, 12]], 4, 1.8, VERMN); fP(t, [[28, 8], [29, 7], [30, 6], [31, 6], [32, 5], [33, 5]], VERMN[2]); });
        peca(s, t => { for (let x = 13; x <= 38; x += 3) fE(t, x, 13.6 - ((x - 25.5) / 14) ** 2 * -1.4, 2.4, 2.3, BRANCO); }); peca(s, t => fE(t, 38.5, 14, 2.9, 2.9, BRANCO)); peca(s, t => { fE(t, 25.5, 13.5, 2, 2, OURO); fP(t, [[25, 14], [26, 14]], OURO[2]); sSet(t, 25, 12, "#ffffff"); }); } },

    { id: "roCiclope", de: "ciclope", g: "rosto", pt: "Olho do Ciclope", en: "Cyclops's eye", frente(s, a) { const o = a.olhos || [], x = o.length ? (o[0][0] + o[o.length - 1][0]) / 2 + 1 : C, y = o.length ? o[0][1] + .5 : 21;
      peca(s, t => fE(t, x, y - .5, 11.4, 7.6, CARNE)); peca(s, t => { fE(t, x, y, 7.2, 5.6, BRANCO); }); fE(s, x, y, 4.2, 4.4, GEMA); fE(s, x, y, 2, 2.3, tom("#10181c", "#10181c", "#10181c")); fP(s, [[Math.round(x - 2), Math.round(y - 3)], [Math.round(x - 3), Math.round(y - 2)], [Math.round(x - 2), Math.round(y - 2)]], "#ffffff"); sSet(s, Math.round(x + 2), Math.round(y + 2), "#d8ffff");
      [[-6, 1], [-6, 2], [6, -1], [5, 2]].forEach(([dx, dy]) => sSet(s, Math.round(x + dx), Math.round(y + dy), "#e08078")); peca(s, t => { reta(t, [x - 8, y - 6], [x, y - 7.6], 1.2, 1.5, PELO); reta(t, [x, y - 7.6], [x + 8, y - 6], 1.5, 1.2, PELO); }); } },

    { id: "exCentimano", de: "centimano", g: "extra", pt: "Braços do Centímano", en: "Hecatoncheire's arms", tras(s, a) {
      const BR = tom("#a58468", "#cdaa88", "#6e5140"); LADOS.forEach((l, i) => [[[17, 44], [10, 48], [6, 46], [6, 41], -.4], [[16, 36], [9, 36], [6, 32], [6, 27], -.3], [[17, 30], [11, 24], [8, 20], [9, 12], -.2]].forEach(([p, q, r, f, g], k) => { const X = x => l < 0 ? x : 51 - x, dy = (i + k) % 2;
        peca(s, t => { fCurva(t, [[X(p[0]), p[1]], [X(q[0]), q[1]], [X(r[0]), r[1] + dy], [X(f[0]), f[1] + dy]], 2.4, 1.6, BR); fE(t, X(f[0]), f[1] - 1 + dy, 2.7, 2.2, BR);
          [-3, -1, 1, 3].forEach((d, n) => reta(t, [X(f[0]) + d * .7, f[1] - 2 + dy], [X(f[0]) + d * 1.3 + g * l, f[1] - (n === 0 || n === 3 ? 4.6 : 6) + dy], .7, .55, BR)); reta(t, [X(f[0]) - l * 2, f[1] - 1 + dy], [X(f[0]) - l * 4.4, f[1] - 2.4 + dy], .8, .6, BR); }, "#2a1c14"); })); } },

    { id: "exKitsune", de: "kitsune", g: "extra", pt: "Caudas da Kitsune", en: "Kitsune's tails", tras(s, a) { const PONTA = [tom("#5fb4ee", "#c8ecff", "#2f7cc0"), .72], by = a.nuca ? 40 : 45;
      [[1.55, 20.5], [1.18, 24], [.82, 31], [.42, 43], [0, 42]].forEach(([ang, comp]) => (ang ? LADOS : [1]).forEach(l => peca(s, t => folha(t, 25.5 + l * Math.min(ang, .8) * 2, by, l * ang, comp, 4.5, BRANCO, PONTA, l * (ang > 1 ? -.35 : .06)), "#3a4660"))); } },

    { id: "chKappa", de: "kappa", g: "chapeu", pt: "Prato d'água do Kappa", en: "Kappa's water dish", luz: [14.5, 6.5], frente(s, a) { const H = PRETO, AG = tom("#3a9ad8", "#a4e2fa", "#2470b0");
      peca(s, t => { fE(t, 25.5, 14, 14.4, 7.4, H, undefined, (x, y) => y <= 14); for (let k = 0; k < 8; k++) { const x = 12.8 + k * 3.65; fTri(t, [x - 2.2, 13], [x + 2.2, 13], [x + (k < 4 ? -.8 : .8), a.nuca ? 24 : 17 + (k % 3) + (k === 0 || k === 7 ? 5 : 0)], H); } for (let x = 13; x < 39; x += 3) dentro(t, [[x, 11], [x, 12], [x - 1, 13]], H[1]); });
      peca(s, t => { fE(t, 25.5, 9.6, 12.4, 4.4, tom("#7fb23e", "#c0e070", "#4c7424")); fE(t, 25.5, 8.2, 12, 3.8, tom("#f0ead0", "#ffffff", "#c4bc94")); fE(t, 25.5, 8.3, 10, 2.8, AG); fP(t, [[18, 8], [19, 7], [20, 7], [21, 7], [22, 7], [29, 10], [30, 10], [31, 10], [24, 9], [25, 9]], "#dff8ff"); }); } },

    { id: "exHidra", de: "hidra", g: "extra", pt: "Cabeças da Hidra", en: "Hydra's heads", tras(s, a) { hidra(s, -1, a.nuca ? 0 : 0); hidra(s, 1, a.nuca ? 0 : -3); } },

    { id: "exCerbero", de: "cerbero", g: "extra", pt: "Coleira do Cérbero", en: "Cerberus's collar", frente(s, a) { const y0 = a.nuca ? 25 : 32, f = x => Math.round(y0 + (a.nuca ? 1 : 3) * (1 - ((x - 25.5) / 12) ** 2));
      peca(s, t => { for (let x = 14; x <= 37; x++) { const y = f(x); sSet(t, x, y, VERMN[1]); sSet(t, x, y + 1, VERMN[0]); sSet(t, x, y + 2, VERMN[0]); sSet(t, x, y + 3, VERMN[2]); } });
      [14, 19, 32, 37].forEach(x => { const y = f(x); peca(s, t => { fTri(t, [x - 1.5, y + 1], [x + 1.5, y + 1], [x + (x - 25.5) * .16, y + 7], FERRO); fR(t, x - 1, y, x + 1, y + 2, 0, OURO); }); });
      if (!a.nuca) peca(s, t => { fE(t, 25.5, 40, 3.9, 3.9, OURO); fE(t, 25.5, 40, 2.4, 2.4, GEMA); fP(t, [[24, 38], [24, 39], [25, 38]], "#ffffff"); }); } },

    { id: "roTengu", de: "tengu", g: "rosto", pt: "Máscara de Tengu", en: "Tengu mask", frente(s, a) {
      peca(s, t => { fE(t, 25.5, 22.4, 13.6, 9.4, VERMN); fP(t, [[14, 27], [15, 28], [36, 28], [37, 27], [16, 28], [35, 28]], VERMN[2]); });
      olhosDe(a, (x, y) => { peca(s, t => { fE(t, x, y + .6, 3, 2.3, AMAR); }); fP(s, [[x, y], [x, y + 1]], "#16110f"); });
      LADOS.forEach(l => peca(s, t => { fCurva(t, [[esp(l, 3), 18], [esp(l, 6), 17], [esp(l, 9), 15], [esp(l, 13), 13]], 1.7, 1.2, BRANCO); }));
      LADOS.forEach(l => peca(s, t => { fCurva(t, [[esp(l, 1), 29.6], [esp(l, 5), 29], [esp(l, 8), 31], [esp(l, 10), 35]], 1.6, .8, BRANCO); }));
      peca(s, t => { fCurva(t, [[26, 24.5], [31, 26], [38, 25], [45, 21.5]], 2.9, 1.9, VERMN); fP(t, [[28, 23], [29, 23], [30, 24], [31, 24], [32, 24], [33, 24], [34, 23]], "#ff9a80"); }); } },

    { id: "rpMapinguari", de: "mapinguari", g: "roupa", pt: "Bocão do Mapinguari", en: "Mapinguari's belly mouth", corpo: (u, v, x, y) => (x * 3 + y * 5) % 11 < 2 ? JUBA2 : (x * 5 + y * 2) % 13 === 0 ? tom("#c88a4c", "#e0a866", "#8a5a2c") : PELO, frente(s, a) { if (a.nuca) return;
      peca(s, t => { fE(t, 25.5, 41, 8, 5, tom("#4a1016", "#5c161c", "#360a10")); fE(t, 25.5, 43.6, 5, 2.1, ROSA); }); const D = OSSO[1];
      [[19, 38], [22, 37], [25, 36], [28, 37], [31, 38]].forEach(([x, y]) => fP(s, [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1], [x, y + 2]], D)); [[21, 44], [24, 45], [27, 45], [30, 44]].forEach(([x, y]) => fP(s, [[x, y], [x + 1, y], [x, y - 1]], D)); } },

    { id: "exPeGrande", de: "pegrande", g: "extra", pt: "Pezões do Pé-Grande", en: "Bigfoot's feet", frente(s, a) { if (a.nuca) return LADOS.forEach(l => peca(s, t => { fE(t, 25.5 + l * 7.5, 45, 4.4, 4, CINZA); }));
      LADOS.forEach(l => { const x = 25.5 + l * 9.2; peca(s, t => { fE(t, x, 44.6, 8, 4.8, CINZA); for (let k = -6; k <= 6; k += 3) dentro(t, [[Math.round(x + k), 41 + (k & 1)], [Math.round(x + k), 42 + (k & 1)], [Math.round(x + k + 1), 44]], CINZA[2]); }); [-5.4, -1.9, 1.6, 5].forEach((d, k) => peca(s, t => { fE(t, x + d * (l < 0 ? -1 : 1), 46.6, k ? 1.7 : 2.2, 1.7, tom("#c49a80", "#e4bfa4", "#8e6650")); })); }); } },

    { id: "roChupacabra", de: "chupacabra", g: "rosto", pt: "Cara do Chupa-cabra", en: "Chupacabra's face", frente(s, a) {
      LADOS.forEach(l => [[17, 21, 7, 13], [15, 25, 5, 21], [17, 29, 8, 30]].forEach(([x, y, x1, y1]) => { const X = v => l < 0 ? v : 51 - v; peca(s, t => fTri(t, [X(x), y - 3], [X(x), y + 2], [X(x1), y1], OSSO)); }));
      peca(s, t => { fE(t, 25.5, 22.5, 13.8, 10.4, VERDE); fE(t, 25.5, 29.6, 8.6, 4.6, VERDE); [[15, 28], [17, 30], [35, 28], [34, 30], [25, 16], [27, 17], [23, 17], [13, 24], [38, 24]].forEach(p => dentro(t, [p], VERDE[2])); fP(t, [[24, 26], [27, 26]], "#2c4238"); });
      LADOS.forEach(l => peca(s, t => { for (let y = 16; y <= 26; y++) for (let x = 0; x <= 9; x++) { const u = (x - 4.6) / 4.9, v = (y - 21 + (x - 4.6) * .42) / 3.8; if (u * u + v * v > 1) continue; sSet(t, esp(l, 2 + x), y, u * u + v * v > .62 ? "#9c1018" : v < -.2 ? "#ff6a4a" : "#f0261c"); } }));
      LADOS.forEach(l => { fP(s, [[esp(l, 6), 19], [esp(l, 6), 20], [esp(l, 6), 21], [esp(l, 6), 22]], "#200608"); sSet(s, esp(l, 4), 20, "#ffd8c8"); });
      peca(s, t => { for (let x = 19; x <= 32; x++) { sSet(t, x, 29, OSSO[1]); if (x % 3) sSet(t, x, 30, OSSO[1]); sSet(t, x, 31, "#3a0c10"); if ((x + 1) % 3) sSet(t, x, 32, OSSO[0]); } fP(t, [[20, 31], [31, 31], [20, 32], [31, 32]], "#ffffff"); }); } },

    { id: "chMula", de: "mula", g: "chapeu", pt: "Labareda da Mula sem Cabeça", en: "Headless Mule's blaze", luz: [14.5, 5], frente(s, a) {
      [[13, 18, 12, -.5], [38, 18, 12, .5], [16, 15, 13, -.25], [35, 15, 13, .25], [21, 14, 12.6, -.12], [30, 14, 11.6, .12], [25.5, 15, 14, .02]].forEach(([x, y, h, i]) => peca(s, t => chama(t, x, y, h, 4.4, i), "#5c140c"));
      peca(s, t => { for (let x = 12; x <= 39; x++) { const y = Math.round((a.nuca ? 13.5 : 12.4) + ((x - 25.5) / 13) ** 2 * 4); fP(t, [[x, y]], OURO[1]); fP(t, [[x, y + 1]], OURO[0]); sSet(t, x, y + 2, OURO[2]); } gema(t, 25.5, 13.5, 1.5); }); fP(s, [[18, 14], [33, 14], [15, 16], [36, 16]], "#fff4c0"); } },

    { id: "exBoitata", de: "boitata", g: "extra", pt: "Boitatá de cachecol", en: "Boitatá scarf", frente(s, a) { const B = tom("#8c7a3a", "#b8a45c", "#574a1e"), dy = a.nuca ? -8 : 0, man = (t, L) => L.forEach(([x, y]) => { dentro(t, [[x, y + dy], [x + 1, y + dy], [x, y + 1 + dy]], "#2e2612"); });
      peca(s, t => { fCurva(t, [[16, 37 + dy], [9, 38 + dy], [7, 43 + dy], [9, 48 + dy]], 2.8, .8, B); man(t, [[11, 38], [8, 41], [8, 45]]); });
      peca(s, t => { fCurva(t, [[13, 34 + dy], [19, 40 + dy], [33, 40 + dy], [39, 34 + dy]], 3.1, 3.1, B); man(t, [[15, 36], [22, 38], [29, 38], [36, 36]]); [[18, 38], [25, 39], [32, 38]].forEach(([x, y]) => { fP(t, [[x, y + dy], [x + 1, y + dy], [x - 1, y + dy]], "#ff9420"); sSet(t, x, y + dy, "#1c0e04"); }); });
      peca(s, t => chama(t, 45.5, 25 + dy, 12, 3.8, .1), "#5c140c");
      peca(s, t => { fCurva(t, [[38, 35 + dy], [44, 37 + dy], [48, 33 + dy], [46, 28 + dy]], 3, 2.6, B); fE(t, 45, 26 + dy, 4.8, 3.4, B); fE(t, 42, 27.4 + dy, 3, 2, B); man(t, [[46, 32], [48, 25]]); fP(t, [[44, 25 + dy], [45, 25 + dy], [44, 24 + dy], [45, 24 + dy]], "#ffb02e"); sSet(t, 44, 25 + dy, "#1c0e04"); fP(t, [[40, 29 + dy], [42, 29 + dy]], "#ffffff"); }); } },

    { id: "chCuca", de: "cuca", g: "chapeu", pt: "Chapéu da Cuca", en: "Cuca's hat", luz: [14.5, 10], frente(s, a) {
      peca(s, t => { fE(t, 25.5, 13.6, 18.4, 4.2, ROXO); fE(t, 25.5, 12.6, 14, 2.6, tom("#432a68", "#432a68", "#331e52")); });
      peca(s, t => { fTri(t, [15, 13], [36, 13], [27, 1], ROXO); fCurva(t, [[27, 6], [29, 2], [33, 0], [38, 3]], 3.6, .9, ROXO); fE(t, 25.5, 12.4, 10.4, 2, ROXO); fP(t, [[21, 7], [22, 6], [24, 5], [30, 6], [31, 7]], ROXO[2]); });
      peca(s, t => { for (let x = 16; x <= 35; x++) fP(t, [[x, 11], [x, 12]], x % 4 ? "#3f8a3a" : "#2a6428"); }); if (!a.nuca) { peca(s, t => { fR(t, 22, 9, 29, 13, 1, OURO); fR(t, 24, 11, 27, 11, 0, PRETO); }); peca(s, t => { fE(t, 18.5, 9.4, 2.2, 2.2, COBRA); fE(t, 32.5, 9.4, 2.2, 2.2, COBRA); fP(t, [[18, 9], [19, 9], [32, 9], [33, 9]], "#ffe14a"); }); } } },

    { id: "rpCorpoSeco", de: "corposeco", g: "roupa", pt: "Couro do Corpo-seco", en: "Dry Corpse's hide", corpo: (u, v, x, y) => (x * 7 + y * 3) % 17 === 0 ? tom("#4a3c28", "#4a3c28", "#322818") : tom("#8f7f5e", "#b3a37e", "#5f5238"), frente(s, a) { if (a.nuca) return;
      const osso = "#d8cba4", fundo = "#3a2f1e"; for (let y = 34; y <= 45; y++) dentro(s, [[25, y], [26, y]], y % 2 ? osso : "#a8996e");
      [35, 38, 41, 44].forEach((y, k) => LADOS.forEach(l => { for (let d = 2; d <= 8 - (k === 3 ? 2 : 0); d++) { const yy = y + Math.round((d / 8) ** 2 * 2.4); if (s.t[yy * 52 + esp(l, d)]) { sSet(s, esp(l, d), yy, d > 6 ? "#a8996e" : osso); if (s.t[(yy + 1) * 52 + esp(l, d)]) sSet(s, esp(l, d), yy + 1, fundo); } } }));
      LADOS.forEach(l => peca(s, t => { reta(t, [esp(l, 9), 36], [esp(l, 17), 30], .9, .6, PAU); reta(t, [esp(l, 13), 33], [esp(l, 14), 28], .7, .5, PAU); reta(t, [esp(l, 14), 32], [esp(l, 19), 34], .7, .5, PAU); })); } },

    { id: "chEsfinge", de: "esfinge", g: "chapeu", pt: "Toucado da Esfinge", en: "Sphinx's headdress", luz: [14.5, 4], frente(s, a) { const lis = (t, f) => { for (let i = 0; i < t.p.length; i++) if (t.p[i]) { const x = i % 52, y = (i / 52) | 0, k = t.sh[i]; t.p[i] = (f(x, y) ? AZUL : OURO)[k] || OURO[0]; } };
      if (!a.nuca) LADOS.forEach(l => peca(s, t => { fR(t, l < 0 ? 7 : 38, 20, l < 0 ? 13 : 44, 41, 2, OURO); lis(t, (x, y) => y % 4 < 2); }));
      peca(s, t => { fE(t, 25.5, 19, 18.6, 15, OURO, undefined, (x, y) => y <= 27 && (a.nuca || y < 15 || ((x + .5 - 25.5) / 11.9) ** 2 + ((y + .5 - 26) / 11.6) ** 2 > 1)); if (a.nuca) fTri(t, [16, 26], [35, 26], [25.5, 40], OURO); lis(t, (x, y) => a.nuca ? y % 4 < 2 : Math.floor((Math.atan2(y - 34, x - 25.5) + 7) * 8.4) % 2 === 0); });
      if (!a.nuca) { peca(s, t => { for (let x = 13; x <= 38; x++) { const y = Math.round(12.6 + ((x - 25.5) / 12.5) ** 2 * 4); fP(t, [[x, y]], OURO[1]); fP(t, [[x, y + 1]], OURO[0]); } });
        peca(s, t => { fCurva(t, [[25.5, 13], [22, 9], [30, 7], [26, 3]], 1.8, 2.2, OURO); fE(t, 25.5, 6, 3.3, 3.4, OURO); fE(t, 25.5, 6.6, 1.6, 2.2, AZUL); fE(t, 25.5, 3, 2, 1.7, OURO); fP(t, [[24, 3], [27, 3]], "#d8202c"); }); } } },

    { id: "chQuimera", de: "quimera", g: "chapeu", pt: "Juba da Quimera", en: "Chimera's mane", luz: [14.5, 5], tras(s, a) {
      peca(s, t => { for (let k = 0; k < 22; k++) { const g = k / 22 * Math.PI * 2; folha(t, 25.5 + Math.sin(g) * 13, 22 - Math.cos(g) * 11.4, g, 8.4, 3.2, JUBA2); } fE(t, 25.5, 22, 17.6, 15.4, JUBA2); }); peca(s, t => { fE(t, 25.5, 22, 16, 14, JUBA); for (let k = 0; k < 18; k++) { const g = (k + .5) / 18 * Math.PI * 2; folha(t, 25.5 + Math.sin(g) * 11.6, 22 - Math.cos(g) * 10.4, g, 6.6, 2.8, JUBA); } }, "#4e1e0a"); },
      frente(s, a) { if (a.nuca) this.tras(s, a);
        LADOS.forEach(l => { const X = x => l < 0 ? x : 51 - x; peca(s, t => { fCurva(t, [[X(20), 10], [X(12), 0], [X(2), 4], [X(5), 13]], 2.7, 1.8, PEDRA); fCurva(t, [[X(5), 13], [X(6), 16], [X(10), 16], [X(10), 12]], 1.8, .8, PEDRA); [[17, 5, 9], [14, 2, 7], [11, 2, 6], [8, 3, 7]].forEach(([x, y0, y1]) => { for (let y = y0; y <= y1; y++) dentro(t, [[X(x), y]], PEDRA[2]); }); dentro(t, [[X(3), 9], [X(4), 9], [X(5), 9], [X(5), 12], [X(4), 12], [X(6), 12]], PEDRA[2]); }); });
        peca(s, t => { [[21, 13, -.5, 8], [30, 13, .5, 8], [23.5, 13, -.2, 10], [27.5, 13, .2, 10], [25.5, 14, 0, 11]].forEach(([x, y, g, h]) => folha(t, x, y, g, h, 2.7, JUBA)); dentro(t, [[23, 8], [23, 9], [28, 8], [28, 9], [25, 6], [25, 7], [25, 8]], JUBA[2]); }, "#4e1e0a"); } },

    { id: "chKraken", de: "kraken", g: "chapeu", pt: "Filhote de Kraken", en: "Baby Kraken", luz: [14.5, 7], frente(s, a) { const T = ROSA;
      LADOS.forEach(l => { const X = x => l < 0 ? x : 51 - x; [[[18, 12], [9, 9], [6, 17], [9, 22], 6, 21, 12, 22], [[20, 13], [12, 13], [11, 18], [15, 20], 14, 21, 17, 18]].forEach(([p, q, r, f, x1, y1, x2, y2], k) => peca(s, t => { fCurva(t, [p, q, r, f].map(([x, y]) => [X(x), y]), 2.3, 1.4, T); fCurva(t, [[X(f[0]), f[1]], [X(x1 + 4), y1 + 2], [X(x2 + 1), y2 + 1], [X(x2), y2 - 2]], 1.3, .7, T); (k ? [[14, 14], [13, 17]] : [[11, 12], [8, 15], [8, 19]]).forEach(([x, y]) => dentro(t, [[X(x), y], [X(x) + l, y]], "#ffd8d0")); })); });
      peca(s, t => { fE(t, 25.5, 7.6, 7.6, 7, T); fE(t, 25.5, 11.6, 9, 3, T); fP(t, [[21, 3], [22, 2], [28, 2], [30, 4], [25, 3]], T[2]); if (!a.nuca) { fE(t, 21.6, 9, 2.4, 2.4, AMAR); fE(t, 29.4, 9, 2.4, 2.4, AMAR); fP(t, [[21, 9], [22, 9], [29, 9], [30, 9]], "#16110f"); fP(t, [[21, 8], [29, 8]], "#ffffff"); fP(t, [[24, 12], [25, 13], [26, 13], [27, 12]], "#6a2030"); } }); } },

    { id: "exFenix", de: "fenix", g: "extra", pt: "Asas da Fênix", en: "Phoenix wings", tras(s, a) { const dy = a.nuca ? -3 : 0, P = [AMAR, .62];
      LADOS.forEach(l => { [[2.35, 12], [2, 15], [1.62, 17], [1.25, 20], [.9, 25], [.58, 32]].forEach(([g, h]) => peca(s, t => folha(t, 25.5 + l * 7, 37 + dy, l * g, h, 3.5, LARA, P, l * -.35), "#6c1a0c"));
        [[1.9, 11], [1.45, 14], [1, 17], [.65, 20]].forEach(([g, h]) => peca(s, t => folha(t, 25.5 + l * 7, 37 + dy, l * g, h, 3, VERM, [LARA, .6], l * -.3), "#6c1a0c")); }); } },

    { id: "rpGolem", de: "golem", g: "roupa", pt: "Armadura do Golem", en: "Golem's armor", corpo: (u, v, x, y) => (y - 31) % 6 === 0 || (x + ((y - 31) / 6 | 0) * 4) % 8 === 0 ? tom("#4a4c56", "#5a5d66", "#383a44") : (x * 5 + y * 7) % 23 === 0 ? tom("#5f8a3e", "#86b050", "#3f6428") : PEDRA, frente(s, a) { const y = a.nuca ? 27 : 35;
      LADOS.forEach(l => { peca(s, t => { fTri(t, [esp(l, 11), y - 1], [esp(l, 14), y - 1], [esp(l, 15), y - 8], CRIS); fTri(t, [esp(l, 14), y], [esp(l, 17), y], [esp(l, 20), y - 5], CRIS); }, "#0e4a52"); peca(s, t => { fR(t, Math.min(esp(l, 8), esp(l, 17)), y - 2, Math.max(esp(l, 8), esp(l, 17)), y + 5, 2, PEDRA); dentro(t, [[esp(l, 11), y + 1], [esp(l, 12), y + 2], [esp(l, 12), y + 3], [esp(l, 15), y], [esp(l, 15), y + 1]], PEDRA[2]); for (let d = 9; d <= 16; d++) if (d % 5) dentro(t, [[esp(l, d), y - 2]], "#7aa84a"); }); });
      if (!a.nuca) peca(s, t => { fE(t, 25.5, 40, 4.4, 4.4, tom("#5a5d66", "#8d9094", "#383a44")); fE(t, 25.5, 40, 2.9, 2.9, CRIS); fP(t, [[24, 38], [24, 39], [25, 38]], "#ffffff"); }); } },

    { id: "chWendigo", de: "wendigo", g: "chapeu", pt: "Crânio do Wendigo", en: "Wendigo's skull", luz: [14.5, 10], frente(s, a) { const CH = tom("#a88a5e", "#d6bc8a", "#6c5432");
      LADOS.forEach(l => { const X = x => l < 0 ? x : 51 - x; peca(s, t => { fCurva(t, [[X(19), 10], [X(11), 14], [X(4), 11], [X(5), 3]], 1.8, .8, CH); reta(t, [X(13), 11], [X(11), 3], 1.2, .7, CH); reta(t, [X(8), 10], [X(8), 5], 1.1, .6, CH); reta(t, [X(7), 10], [X(3), 14], 1.1, .6, CH); }); });
      peca(s, t => { capuz(t, a, PELO, 14.8, 12.6, 18.4); for (let y = 8; y < 32; y += 2) for (let x = 11 + y % 3; x < 41; x += 3) dentro(t, [[x, y], [x, y + 1]], PELO[2]); });
      peca(s, t => { fE(t, 25.5, 9, 9.4, 6, OSSO); fR(t, 20, 10, 31, 17, 2, OSSO); if (a.nuca) return; fE(t, 20.8, 9.6, 2.7, 2.4, PRETO); fE(t, 30.2, 9.6, 2.7, 2.4, PRETO); fP(t, [[21, 10], [30, 10]], "#7fe8ff"); fP(t, [[20, 9], [31, 9]], "#c8f8ff"); fP(t, [[24, 13], [24, 14], [27, 13], [27, 14]], "#4a3a26"); fP(t, [[25, 5], [26, 6], [25, 7]], OSSO[2]); for (let x = 21; x <= 30; x += 2) sSet(t, x, 17, OSSO[2]); }); } },

    { id: "exManticora", de: "manticora", g: "extra", pt: "Cauda da Mantícora", en: "Manticore's tail", tras(s, a) { const Q = tom("#c9652a", "#f09a4a", "#83381a"), pts = a.nuca ? [[26, 41], [33, 44], [40, 43], [45, 38], [47, 32], [47, 26], [45.6, 21]] : [[33, 46], [38.6, 46.4], [43, 44.4], [46, 40], [46.8, 34.6], [46.6, 29.2], [45.8, 24]];
      pts.forEach(([x, y], k) => peca(s, t => { fE(t, x, y, 4 - k * .16, 4 - k * .16, Q); dentro(t, [[Math.round(x + 2), Math.round(y + 1)], [Math.round(x + 1), Math.round(y + 2)]], Q[2]); }, "#3a160a"));
      const [x, y] = pts[pts.length - 1]; peca(s, t => { fCurva(t, [[x, y - 8], [x + 1.6, y - 12], [x + 1, y - 17], [x - 4, y - 18]], 2.1, .6, OSSO); }); peca(s, t => { fE(t, x - .4, y - 6, 4, 4.4, VERMN); fP(t, [[Math.round(x - 2), Math.round(y - 8)], [Math.round(x - 2), Math.round(y - 7)]], "#ffb098"); }); sSet(s, Math.round(x - 5), Math.round(y - 16), "#9cff5a"); sSet(s, Math.round(x - 5), Math.round(y - 15), "#5cc82e"); } }
  ];

  ITENS.forEach(it => { TROF[it.id] = it; const L = GRUPOS.find(g => g[0] === it.g)[1]; if (!L.some(x => x[0] === it.id)) L.push([it.id, 0, it.de]); STR.pt.v6Itens[it.id] = it.pt; STR.en.v6Itens[it.id] = it.en; });
};
