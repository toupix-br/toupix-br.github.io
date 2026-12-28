/* 24/12 (pedido do quito): OS ITENS DOS CHEFÕES. Cada chefão da Masmorra tem um item de vestir que só cai dele (o machado do Minotauro,
   a cabeça da Medusa...) ou um mascote (um mini Leviatã que anda junto). Aqui ficam o desenho, o nome e de quem é cada um; o sorteio e o aviso na luta estão no js/masmorra-premio.js.

   O guarda-roupa (js/v6-moedas-e-guarda-roupa.js) chama TOUPIX_TROFEUS(...) depois de montar os bichos, e este arquivo põe os itens no fim
   dos grupos chapéu, rosto, extra, roupa e mascote. O item não tem preço: só veste quem ganhou (S.itens[id]).
   Item novo: { id, de: chefão, g: grupo, pt, en } e as peças que ele usar:
     tras(s, a)   o que fica atrás do bicho (é desenhado antes do corpo)
     corpo(u, v, x, y)  a cor do tronco, como nas outras roupas
     frente(s, a) o que fica na frente (chapéu: em cima da cabeça; rosto: em cima da cara)
     mini(s, p)   o mascote: desenhado com o meio em x = 9 e os pés em y = 47; p.fecha = olhos fechados, p.mexe = mexendo (0 ou 1)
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
    CARNE = tom("#cf9c78", "#eec4a0", "#99694a"), ROXO = tom("#6f4a9c", "#a07fd0", "#432a68"), AREIA = tom("#d8b05a", "#f4dc96", "#9c7830"), PELO = tom("#8a5a30", "#b4824a", "#573419"),
    PEDRA = tom("#8d9094", "#b9bdbf", "#5a5d66"), CRIS = tom("#2fc4c0", "#a8f6ee", "#15787e"), ROSA = tom("#dc6a72", "#f7a0a0", "#97384a"), JUBA = tom("#b4541c", "#dc8234", "#742e10"), JUBA2 = tom("#7c3412", "#a04c1c", "#4e1e0a"),
    FERRO = tom("#aebac8", "#eef4fa", "#6c7a8c"), PAU = tom("#7d522c", "#a8764a", "#4c2e16"), CINZA = tom("#6e6058", "#94857a", "#443a36"), VERDE = tom("#7fa088", "#aeccb0", "#4e6c5c"), AZUL = tom("#2f58b4", "#5f8ae0", "#1c3676");

  // cobra da Medusa: corpo fino e a cabecinha com olho e língua
  function cobrinha(s, P, vira) { peca(s, t => { fCurva(t, P, 1.9, 1.5, COBRA); const [x, y] = P[3].map(Math.round); fE(t, x + vira * .6, y, 2.7, 2.1, COBRA); fP(t, [[x + vira, y - 1]], "#ffe14a"); sSet(t, x + vira * 3, y + 1, "#ffb0a0"); }); }
  const olhosDe = (a, f) => (a.olhos || []).forEach(([x, y]) => f(x + 1, y));   // o meio do olho

  // mascotes: olhinho com brilho (fechado quando o bicho pisca); com cor, o olho brilha e ganha pupila. n = largura do olho
  const olhinhos = (t, p, y, xs, cor, n) => xs.forEach(x => { n = n || 2; for (let i = 0; i < n; i++) { if (p.fecha) sSet(t, x + i, y + 1, "#16110f"); else for (let j = 0; j < 3; j++) sSet(t, x + i, y + j, cor || "#16110f"); }
    if (!p.fecha) { if (cor) fP(t, [[x + (n > 2 || x < 9 ? 1 : 0), y + 1], [x + (n > 2 || x < 9 ? 1 : 0), y + 2]], "#16110f"); sSet(t, x, y, "#ffffff"); } });
  const juba = (s, x, y, r, pal, cor, pelo) => peca(s, t => { fE(t, x, y, r + 1, r, pal); for (let k = 0; k < 12; k++) { const g = (k + .5) / 12 * Math.PI * 2; folha(t, x + Math.sin(g) * r, y - Math.cos(g) * (r - .6), g, pelo || 3.4, 1.5, pal); } }, cor);
  // o mascote fica numa folha só dele e é colado na frente, do lado esquerdo. De costas (cavando), vai agarrado nas costas do bicho
  function colaMascote(s, a, it) { const t = fNovo(), mexe = a.pose === "dig" || a.passo % 2 ? 1 : 0, dx = a.nuca ? 17 : 0, dy = a.nuca ? -5 : a.pose === "dig" ? -2 : 0;
    it.mini(t, { fecha: a.pose === "blink", mexe }); for (let y = 0; y < t.h; y++) for (let x = 0; x < t.w; x++) { const c = sGet(t, x, y); if (c) sSet(s, x + dx, y + dy, c); } }

  // asas de pena colorida do Quetzalcóatl; costas = 1 quando ele está cavando
  const PLUMAS = [tom("#1f8a4c", "#5cd07a", "#0f5230"), tom("#c8303a", "#ff7a6a", "#7a1626"), tom("#2470c4", "#7cc4ff", "#143f86"), tom("#f0b02a", "#ffe58a", "#a86c12")];
  function asasPluma(s, costas) { LADOS.forEach(l => { const X = x => 25.5 + l * x, x0 = costas ? 4 : 8, y = costas ? 33 : 34;
    [[2.35, 11], [1.98, 14], [1.6, 17], [1.22, 19], [.84, 19], [.5, 17]].forEach(([g, h]) => peca(s, t => folha(t, X(x0), y, l * g, h, 3.1, PLUMAS[0], [PLUMAS[1], .72], l * -.12), "#0a1c18"));
    [[2.2, 8], [1.75, 10.4], [1.3, 12], [.86, 12]].forEach(([g, h]) => peca(s, t => folha(t, X(x0), y, l * g, h, 2.6, PLUMAS[2], [PLUMAS[3], .66], l * -.12), "#0a1428")); }); }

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

    { id: "chKappa", de: "kappa", g: "chapeu", pt: "Prato d'água do Kappa", en: "Kappa's water dish", luz: [14.5, 6.5], frente(s, a) { const H = PRETO, AG = tom("#3a9ad8", "#a4e2fa", "#2470b0");
      peca(s, t => { fE(t, 25.5, 14, 14.4, 7.4, H, undefined, (x, y) => y <= 14); for (let k = 0; k < 8; k++) { const x = 12.8 + k * 3.65; fTri(t, [x - 2.2, 13], [x + 2.2, 13], [x + (k < 4 ? -.8 : .8), a.nuca ? 24 : 17 + (k % 3) + (k === 0 || k === 7 ? 5 : 0)], H); } for (let x = 13; x < 39; x += 3) dentro(t, [[x, 11], [x, 12], [x - 1, 13]], H[1]); });
      peca(s, t => { fE(t, 25.5, 9.6, 12.4, 4.4, tom("#7fb23e", "#c0e070", "#4c7424")); fE(t, 25.5, 8.2, 12, 3.8, tom("#f0ead0", "#ffffff", "#c4bc94")); fE(t, 25.5, 8.3, 10, 2.8, AG); fP(t, [[18, 8], [19, 7], [20, 7], [21, 7], [22, 7], [29, 10], [30, 10], [31, 10], [24, 9], [25, 9]], "#dff8ff"); }); } },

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

    { id: "chMula", de: "mula", g: "chapeu", pt: "Labareda da Mula sem Cabeça", en: "Headless Mule's blaze", luz: [14.5, 5], frente(s, a) {
      [[13, 18, 12, -.5], [38, 18, 12, .5], [16, 15, 13, -.25], [35, 15, 13, .25], [21, 14, 12.6, -.12], [30, 14, 11.6, .12], [25.5, 15, 14, .02]].forEach(([x, y, h, i]) => peca(s, t => chama(t, x, y, h, 4.4, i), "#5c140c"));
      peca(s, t => { for (let x = 12; x <= 39; x++) { const y = Math.round((a.nuca ? 13.5 : 12.4) + ((x - 25.5) / 13) ** 2 * 4); fP(t, [[x, y]], OURO[1]); fP(t, [[x, y + 1]], OURO[0]); sSet(t, x, y + 2, OURO[2]); } gema(t, 25.5, 13.5, 1.5); }); fP(s, [[18, 14], [33, 14], [15, 16], [36, 16]], "#fff4c0"); } },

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

    { id: "rpGolem", de: "golem", g: "roupa", pt: "Armadura do Golem", en: "Golem's armor", corpo: (u, v, x, y) => (y - 31) % 6 === 0 || (x + ((y - 31) / 6 | 0) * 4) % 8 === 0 ? tom("#4a4c56", "#5a5d66", "#383a44") : (x * 5 + y * 7) % 23 === 0 ? tom("#5f8a3e", "#86b050", "#3f6428") : PEDRA, frente(s, a) { const y = a.nuca ? 27 : 35;
      LADOS.forEach(l => { peca(s, t => { fTri(t, [esp(l, 11), y - 1], [esp(l, 14), y - 1], [esp(l, 15), y - 8], CRIS); fTri(t, [esp(l, 14), y], [esp(l, 17), y], [esp(l, 20), y - 5], CRIS); }, "#0e4a52"); peca(s, t => { fR(t, Math.min(esp(l, 8), esp(l, 17)), y - 2, Math.max(esp(l, 8), esp(l, 17)), y + 5, 2, PEDRA); dentro(t, [[esp(l, 11), y + 1], [esp(l, 12), y + 2], [esp(l, 12), y + 3], [esp(l, 15), y], [esp(l, 15), y + 1]], PEDRA[2]); for (let d = 9; d <= 16; d++) if (d % 5) dentro(t, [[esp(l, d), y - 2]], "#7aa84a"); }); });
      if (!a.nuca) peca(s, t => { fE(t, 25.5, 40, 4.4, 4.4, tom("#5a5d66", "#8d9094", "#383a44")); fE(t, 25.5, 40, 2.9, 2.9, CRIS); fP(t, [[24, 38], [24, 39], [25, 38]], "#ffffff"); }); } },

    { id: "chWendigo", de: "wendigo", g: "chapeu", pt: "Crânio do Wendigo", en: "Wendigo's skull", luz: [14.5, 10], frente(s, a) { const CH = tom("#a88a5e", "#d6bc8a", "#6c5432");
      LADOS.forEach(l => { const X = x => l < 0 ? x : 51 - x; peca(s, t => { fCurva(t, [[X(19), 10], [X(11), 14], [X(4), 11], [X(5), 3]], 1.8, .8, CH); reta(t, [X(13), 11], [X(11), 3], 1.2, .7, CH); reta(t, [X(8), 10], [X(8), 5], 1.1, .6, CH); reta(t, [X(7), 10], [X(3), 14], 1.1, .6, CH); }); });
      peca(s, t => { capuz(t, a, PELO, 14.8, 12.6, 18.4); for (let y = 8; y < 32; y += 2) for (let x = 11 + y % 3; x < 41; x += 3) dentro(t, [[x, y], [x, y + 1]], PELO[2]); });
      peca(s, t => { fE(t, 25.5, 9, 9.4, 6, OSSO); fR(t, 20, 10, 31, 17, 2, OSSO); if (a.nuca) return; fE(t, 20.8, 9.6, 2.7, 2.4, PRETO); fE(t, 30.2, 9.6, 2.7, 2.4, PRETO); fP(t, [[21, 10], [30, 10]], "#7fe8ff"); fP(t, [[20, 9], [31, 9]], "#c8f8ff"); fP(t, [[24, 13], [24, 14], [27, 13], [27, 14]], "#4a3a26"); fP(t, [[25, 5], [26, 6], [25, 7]], OSSO[2]); for (let x = 21; x <= 30; x += 2) sSet(t, x, 17, OSSO[2]); }); } },

    { id: "chAnubis", de: "anubis", g: "chapeu", pt: "Capuz de Anúbis", en: "Anubis' hood", luz: [14.5, 6], frente(s, a) { const CH = tom("#39405a", "#646e92", "#1c2136"); const lis = (t, f) => { for (let i = 0; i < t.p.length; i++) if (t.p[i]) { const x = i % 52, y = (i / 52) | 0, k = t.sh[i]; t.p[i] = (f(x, y) ? AZUL : OURO)[k] || OURO[0]; } };
      if (!a.nuca) LADOS.forEach(l => peca(s, t => { fR(t, l < 0 ? 8 : 38, 22, l < 0 ? 13 : 43, 38, 2, OURO); lis(t, (x, y) => y % 4 < 2); }));
      LADOS.forEach(l => { const X = x => 25.5 + l * x; peca(s, t => { fTri(t, [X(3.4), 13], [X(12.6), 14], [X(9.4), 1], CH); fTri(t, [X(5.4), 12], [X(10.6), 12.4], [X(9), 4.4], a.nuca ? CH : VERMN); if (!a.nuca) fTri(t, [X(6.6), 12], [X(9.6), 12], [X(8.7), 6.4], tom("#7a1626", "#8e2030", "#560c18")); fP(t, [[Math.round(X(9.4)), 2], [Math.round(X(9.2)), 3]], OURO[1]); }); });
      peca(s, t => { capuz(t, a, CH, 14.4, 11.6, 18.4); for (let y = 11; y < 27; y += 3) LADOS.forEach(l => dentro(t, [[esp(l, 13), y]], CH[1])); });
      if (a.nuca) return; peca(s, t => { for (let x = 13; x <= 38; x++) { const y = Math.round(13 + ((x - 25.5) / 12.5) ** 2 * 4); fP(t, [[x, y]], OURO[1]); fP(t, [[x, y + 1]], x % 4 < 2 ? AZUL[0] : OURO[0]); fP(t, [[x, y + 2]], OURO[2]); } });
      peca(s, t => { fE(t, 25.5, 9.4, 4.6, 3.2, CH); fE(t, 25.5, 12, 3, 3.4, CH); fP(t, [[25, 14], [26, 14], [25, 15], [26, 15]], "#0e1018"); fP(t, [[24, 9], [25, 8], [26, 8]], CH[1]); LADOS.forEach(l => { const x = l < 0 ? 22 : 28; fP(t, [[x, 9], [x + 1, 9]], "#ffd84a"); fP(t, [[l < 0 ? 21 : 30, 10], [l < 0 ? 23 : 28, 10]], OURO[0]); }); }); } },

    { id: "chIara", de: "iara", g: "chapeu", pt: "Cocar da Iara", en: "Iara's crown", luz: [14.5, 9], frente(s, a) { const AZP = tom("#2f74d8", "#8ac4ff", "#1a448f"), VEP = tom("#349248", "#8ce070", "#1d6230"), RO = tom("#e060b0", "#ffb8e0", "#96306e"), FOL = tom("#4aa050", "#8cd860", "#24602c");
      LADOS.forEach(l => { const X = x => 25.5 + l * x; peca(s, t => { fCurva(t, [[X(12), 17], [X(16.4), 24], [X(13.6), 31], [X(16.6), 38]], 2.4, 1, MAR); dentro(t, [[Math.round(X(14)), 22], [Math.round(X(15)), 27], [Math.round(X(14)), 32], [Math.round(X(15)), 36]], MAR[1]); }, "#123654"); });
      [[-1.12, 9, VEP], [1.12, 9, VEP], [-.8, 11, AZP], [.8, 11, AZP], [-.48, 11, VEP], [.48, 11, VEP], [-.2, 11.4, AZP], [.2, 11.4, AZP], [0, 11.8, RO]].forEach(([g, h, P]) => peca(s, t => { folha(t, 25.5 + Math.sin(g) * 10, 15 - Math.cos(g) * 3, g, h, 2.5, P); }));
      peca(s, t => { for (let x = 12; x <= 39; x++) { const y = Math.round((a.nuca ? 14 : 12.8) + ((x - 25.5) / 13) ** 2 * 4); fP(t, [[x, y]], x % 3 ? "#fff6dc" : GEMA[1]); fP(t, [[x, y + 1]], x % 3 ? OURO[0] : GEMA[0]); fP(t, [[x, y + 2]], OURO[2]); } });
      const flor = (x, y, r) => { peca(s, t => { fE(t, x - r * 1.1, y + r * .7, r, r * .6, FOL); fE(t, x + r * 1.1, y + r * .7, r, r * .6, FOL); }, "#143818"); peca(s, t => { for (let k = 0; k < 8; k++) { const g = k / 8 * 6.283; fE(t, x + Math.sin(g) * r * .75, y - Math.cos(g) * r * .7, r * .55, r * .55, RO); } fE(t, x, y, r * .6, r * .6, RO); fE(t, x, y, r * .42, r * .42, AMAR); }, "#5c1644"); }; flor(14.6, 14.6, 4); flor(36.6, 14.8, 3.6); if (!a.nuca) peca(s, t => { fE(t, 25.5, 13.6, 2.2, 2.2, OURO); fE(t, 25.5, 13.6, 1.3, 1.3, GEMA); fP(t, [[25, 13]], "#ffffff"); }); } },

    { id: "exQuetzal", de: "quetzal", g: "extra", pt: "Asas do Quetzalcóatl", en: "Quetzalcoatl's wings", tras(s, a) { if (!a.nuca) asasPluma(s, 0); }, frente(s, a) { if (a.nuca) asasPluma(s, 1); else peca(s, t => { for (let k = -5; k <= 5; k++) { const x = 25.5 + k * 1.9, y = 36.6 - Math.abs(k) ** 1.7 * .34; fE(t, x, y, 1.2, 1.4, k % 2 ? OURO : GEMA); } fE(t, 25.5, 39.4, 2.6, 2.6, OURO); fE(t, 25.5, 39.4, 1.5, 1.5, GEMA); fP(t, [[25, 38]], "#ffffff"); }); } },

    /* ---------- os mascotes: miniatura do próprio chefão, do lado esquerdo do bicho (meio em x = 9, pés em y = 47) ---------- */
    { id: "maLeviata", de: "ness", g: "mascote", pt: "Mini Leviatã", en: "Mini Leviathan", mini(s, p) { const AGUA = tom("#2f7fb0", "#7cc8e4", "#1b4d78"), d = p.mexe;
      peca(s, t => { fTri(t, [16, 41 - d], [12.6, 36 - d], [16.4, 38 - d], MAR2); fTri(t, [16, 41 - d], [19.4, 36 - d], [16, 38 - d], MAR2); fR(t, 15, 40 - d, 16, 45, 0, MAR); });
      peca(s, t => { fCurva(t, [[8.5, 44], [11, 42], [10.6, 38], [8.5, 35]], 3.4, 2.8, MAR); for (let y = 37; y < 46; y++) for (let x = 6; x < 10; x++) dentro(t, [[x, y]], y % 2 ? AREIA[0] : AREIA[1]); });
      LADOS.forEach(l => { const X = x => 8.5 + l * x; peca(s, t => { fTri(t, [X(4), 30], [X(7.6), 26], [X(7.6), 34], MAR2); fTri(t, [X(4), 30], [X(7.6), 34], [X(4), 35], MAR2); fP(t, [[X(6.5), 29], [X(6.5), 31], [X(5.5), 32], [X(6.5), 33]].map(([x, y]) => [Math.round(x), y]), MAR2[2]); }); });
      peca(s, t => { [[5, 24], [8.5, 22.4], [12, 24]].forEach(([x, y]) => fTri(t, [x - 2, 29], [x + 2, 29], [x, y], MAR2)); });
      peca(s, t => { fE(t, 8.5, 31, 5.2, 4.2, MAR); fE(t, 8.5, 34, 4.2, 2.2, MAR); fP(t, [[8, 28], [9, 28], [7, 29], [10, 29]], MAR[2]); fP(t, [[7, 34], [10, 34]], MAR[2]); fP(t, [[6, 36], [11, 36]], "#ffffff"); olhinhos(t, p, 30, [5, 11], "#ffc23a"); });
      peca(s, t => { fE(t, 9.5, 46, 8.4, 1.5, AGUA); fP(t, [[3, 45], [4, 45], [12, 45], [13, 45], [14, 45], [7, 46], [8, 46], [17, 46]], "#dff6ff"); }, "#123654"); } },

    { id: "maKraken", de: "kraken", g: "mascote", pt: "Mini Kraken", en: "Mini Kraken", mini(s, p) { const T = ROSA, d = p.mexe;
      LADOS.forEach(l => { const X = x => 8.5 + l * x; peca(s, t => { fCurva(t, [[X(3), 42], [X(8), 44], [X(8.4), 39 - d], [X(6.4), 36.6 - d]], 1.7, .9, T); dentro(t, [[Math.round(X(7)), 41]], "#ffd8d0"); }); });
      LADOS.forEach(l => { const X = x => 8.5 + l * x; peca(s, t => { fCurva(t, [[X(2.4), 42], [X(5), 45], [X(6), 47], [X(7.4), 45 + d]], 1.8, 1, T); }); });
      [5.4, 8.5, 11.6].forEach((x, k) => peca(s, t => { reta(t, [x, 42], [x + (k - 1), 46.4 - (k === 1 ? 0 : d)], 1.7, 1.2, T); dentro(t, [[Math.round(x + k - 1), 45]], "#ffd8d0"); }));
      peca(s, t => LADOS.forEach(l => fTri(t, [8.5 + l * 2, 28], [8.5 + l * 7.4, 27.6], [8.5 + l * 5, 34], tom("#a83a58", "#cc5a70", "#76223c"))));
      peca(s, t => { fE(t, 8.5, 34, 5.4, 7, T); fE(t, 8.5, 39, 6.4, 3.2, T); fP(t, [[5, 30], [6, 29], [11, 30], [12, 32], [9, 28]], T[2]); fP(t, [[6, 31], [5, 32]], "#ffe0dc"); olhinhos(t, p, 36, [4, 10], "#ffd84a", 3); fP(t, [[8, 40], [9, 40]], "#6a2030"); fP(t, [[3, 39], [14, 39]], "#ff9aa8"); }); } },

    { id: "maKitsune", de: "kitsune", g: "mascote", pt: "Mini Kitsune", en: "Mini Kitsune", mini(s, p) { const PONTA = [tom("#5fb4ee", "#a8dcff", "#2f7cc0"), .7], d = p.mexe * .1;
      [[-1.3, 8], [1.3, 8], [-.62, 14], [.62, 14], [-.2, 18.4], [.2, 18.4]].forEach(([g, h]) => peca(s, t => folha(t, 8.5, 44, g + Math.sign(g) * d, h, 2.7, BRANCO, PONTA, -g * .12), "#22304e"));
      peca(s, t => { fE(t, 8.5, 43.6, 3.6, 3.4, BRANCO); fR(t, 5, 44, 7, 47, 1, BRANCO); fR(t, 10, 44, 12, 47, 1, BRANCO); fP(t, [[8, 46], [9, 46], [8, 47], [9, 47]], ESC); });
      peca(s, t => { LADOS.forEach(l => { const X = x => 8.5 + l * x; fTri(t, [X(1.4), 35], [X(5), 36], [X(4.5), 30.4], BRANCO); fP(t, [[Math.round(X(3.5)), 33], [Math.round(X(3.5)), 34]], "#d8434e"); }); fE(t, 8.5, 37.4, 4.8, 3.6, BRANCO); fE(t, 8.5, 39.4, 2.8, 1.7, BRANCO); fP(t, [[8, 35], [9, 35]], "#d8434e"); fP(t, [[4, 39], [13, 39]], "#f08a90"); olhinhos(t, p, 36, [5, 11]); fP(t, [[8, 39], [9, 39]], "#16110f"); });
      peca(s, t => { fR(t, 6, 41, 11, 41, 0, VERMN); fP(t, [[8, 42], [9, 42]], OURO[1]); }); } },

    { id: "maHidra", de: "hidra", g: "mascote", pt: "Mini Hidra", en: "Mini Hydra", mini(s, p) { const d = p.mexe;
      LADOS.forEach(l => { const X = x => 8.5 + l * x; peca(s, t => { fCurva(t, [[X(2), 44], [X(8), 43], [X(5), 37], [X(5), 33 - d]], 1.8, 1.4, ROXO); [[7, 42], [7, 40], [6, 38], [6, 36]].forEach(([x, y]) => dentro(t, [[Math.round(X(x)), y]], AREIA[0])); });
        peca(s, t => { reta(t, [X(3.5), 29 - d], [X(2.5), 26 - d], .8, .5, OSSO); reta(t, [X(5.5), 29 - d], [X(5.5), 26 - d], .8, .5, OSSO); fE(t, X(5), 31 - d, 2.6, 2.1, ROXO); fE(t, X(7), 32 - d, 1.6, 1.4, ROXO); const x = Math.round(X(5)); if (!p.fecha) { sSet(t, x, 31 - d, "#ffc23a"); sSet(t, x, 30 - d, "#ffffff"); } fP(t, [[Math.round(X(7)), 33 - d]], "#ffffff"); }); });
      peca(s, t => { fE(t, 8.5, 43.6, 4.6, 3.6, ROXO); LADOS.forEach(l => fR(t, Math.round(8.5 + l * 4 - 1.5), 45, Math.round(8.5 + l * 4 + .5), 47, 1, ROXO)); for (let y = 42; y < 47; y++) for (let x = 7; x < 11; x++) dentro(t, [[x, y]], y % 2 ? AREIA[0] : AREIA[2]); });
      peca(s, t => { LADOS.forEach(l => reta(t, [8.5 + l * 2, 34], [8.5 + l * 2.6, 32], .9, .5, OSSO)); fE(t, 8.5, 37, 4.4, 3.4, ROXO); fE(t, 8.5, 39, 3.4, 1.8, ROXO); fP(t, [[8, 34], [9, 34], [8, 35], [9, 35]], "#d8506a"); fP(t, [[7, 39], [10, 39]], ROXO[2]); fP(t, [[6, 41], [11, 41]], "#ffffff"); olhinhos(t, p, 36, [5, 11], "#ffc23a"); }); } },

    { id: "maCerbero", de: "cerbero", g: "mascote", pt: "Mini Cérbero", en: "Mini Cerberus", mini(s, p) { const Q = tom("#5a6480", "#8690ac", "#394056"), ESQ = tom("#6e7894", "#a0aac4", "#4c5570"), d = p.mexe;
      const cabeca = (x, y, r, l) => peca(s, t => { LADOS.forEach(k => { fTri(t, [x + k * .6, y - r + 1], [x + k * (r + .4), y - r * .3], [x + k * (r - .2), y - r - 3], Q); }); fE(t, x, y, r, r * .9, Q); fE(t, x + l, y + r * .55, r * .62, r * .44, ESQ); const n = Math.round(x + l - .5), b = Math.round(y + r * .2); fP(t, l ? [[n, b]] : [[n, b], [n + 1, b]], "#16110f");
        fP(t, l ? [[n, b + 2]] : [[n - 1, b + 3], [n + 2, b + 3]], "#ffffff"); LADOS.forEach(k => { const o = Math.round(x + k * r * .62); if (p.fecha) fP(t, [[o, y]], "#16110f"); else { sSet(t, o, Math.round(y - 1), "#ffd84a"); sSet(t, o, Math.round(y), "#e0661a"); } }); });
      peca(s, t => { fE(t, 8.5, 44, 5, 3.4, Q); LADOS.forEach(l => fR(t, Math.round(8.5 + l * 3.5 - 1.5), 44, Math.round(8.5 + l * 3.5 + .5), 47, 1, Q)); });
      cabeca(3.5, 38 + d, 2.9, -1); cabeca(13.5, 38 + d, 2.9, 1); cabeca(8.5, 33, 4.2, 0);
      peca(s, t => { fR(t, 5, 41, 12, 41, 0, OURO); fP(t, [[8, 41], [9, 41], [8, 42], [9, 42]], GEMA[1]); }); } },

    { id: "maChupacabra", de: "chupacabra", g: "mascote", pt: "Mini Chupa-cabra", en: "Mini Chupacabra", mini(s, p) { const d = p.mexe;
      peca(s, t => { [-1.35, -.95, -.55, .55, .95, 1.35].forEach(g => reta(t, [8.5 + Math.sin(g) * 4, 35 - Math.cos(g) * 4], [8.5 + Math.sin(g) * 8, 35 - Math.cos(g) * 8.4 - d], 1.3, .5, OSSO)); });
      peca(s, t => { fE(t, 8.5, 43, 3.4, 3.4, VERDE); LADOS.forEach(l => { const X = x => 8.5 + l * x; fCurva(t, [[X(2), 44], [X(6.6), 41], [X(6), 45], [X(5), 46.6]], 1.6, 1.3, VERDE); fP(t, [[Math.round(X(4)), 47], [Math.round(X(6)), 47]], OSSO[1]); }); fP(t, [[7, 43], [8, 43], [9, 43], [10, 43], [8, 45], [9, 45]], VERDE[2]); });
      LADOS.forEach(l => { const X = x => 8.5 + l * x; peca(s, t => { reta(t, [X(2.4), 41], [X(3), 44.6 - d], 1.1, 1, VERDE); sSet(t, Math.round(X(3)), 46 - d, OSSO[1]); }); });
      peca(s, t => { fE(t, 8.5, 35, 5.6, 4.8, VERDE); fE(t, 8.5, 38, 3.6, 2.4, VERDE); fP(t, [[8, 31], [9, 31], [8, 32]], VERDE[2]); LADOS.forEach(l => { const x = Math.round(8.5 + l * 2.9); if (p.fecha) fP(t, [[x - 1, 36], [x, 36], [x + 1, 36]], "#16110f"); else { fE(t, 8.5 + l * 3, 35, 2, 1.8, VERMN); fP(t, [[Math.round(8.5 + l * 2.6), 35], [Math.round(8.5 + l * 2.6), 36]], "#2a0608"); sSet(t, Math.round(8.5 + l * 3.4), 34, "#ffb0a0"); } }); fP(t, [[8, 37], [9, 37]], VERDE[2]); fR(t, 6, 39, 11, 39, 0, [ESC, ESC, ESC]); fP(t, [[6, 39], [8, 39], [10, 39]], "#ffffff"); }); } },

    { id: "maBoitata", de: "boitata", g: "mascote", pt: "Mini Boitatá", en: "Mini Boitatá", mini(s, p) { const B = tom("#8c7a3a", "#b8a45c", "#574a1e"), d = p.mexe, brasa = (t, L) => L.forEach(([x, y]) => { dentro(t, [[x, y], [x + 1, y]], "#ff9a2a"); dentro(t, [[x, y + 1], [x + 1, y + 1]], "#4a3a14"); });
      peca(s, t => { chama(t, 15.4, 42, 7 + d, 2.2, .1); }, "#6c1a0c"); peca(s, t => reta(t, [12, 45], [15.4, 42], 1.6, 1, B));
      peca(s, t => { fE(t, 8.5, 45, 7.2, 2.7, B); brasa(t, [[3, 45], [7, 46], [11, 45]]); }); peca(s, t => { fE(t, 8.5, 42, 5.6, 2.4, B); brasa(t, [[5, 42], [9, 43]]); });
      peca(s, t => { chama(t, 5.6, 32, 7 + d, 2, -.25); chama(t, 11.4, 32, 7 + d, 2, .25); chama(t, 8.5, 32, 9 - d, 2.4, 0); }, "#6c1a0c");
      peca(s, t => { fCurva(t, [[8.5, 42], [11, 40], [10, 37], [8.5, 35]], 2.4, 2.4, B); fE(t, 8.5, 34.4, 5.4, 3.7, B); fE(t, 8.5, 36.6, 4, 2.3, B); fP(t, [[7, 31], [8, 32], [10, 31], [9, 33]], B[2]); fP(t, [[7, 36], [10, 36]], B[2]); fP(t, [[6, 38], [11, 38]], "#ffffff"); olhinhos(t, p, 33, [4, 10], "#ff8a1e", 3); }); fP(s, [[8, 39], [9, 39], [8, 40]], "#ff7a8c"); } },

    { id: "maFenix", de: "fenix", g: "mascote", pt: "Mini Fênix", en: "Mini Phoenix", mini(s, p) { const P = [AMAR, .6], up = p.mexe ? .45 : 0, BR = "#6c1a0c";
      [[2.75, 7], [3.14, 9], [3.53, 7]].forEach(([g, h]) => peca(s, t => folha(t, 8.5, 38, g, h, 1.8, VERM, [GEMA, .72]), BR));
      LADOS.forEach(l => [[1.8, 5.6], [1.2, 7], [.72, 9.4]].forEach(([g, h]) => peca(s, t => folha(t, 8.5 + l * 2, 37, l * Math.max(.3, g - up), h, 2.3, LARA, P, l * -.35), BR)));
      peca(s, t => { [[-.55, 5], [.55, 5], [0, 7]].forEach(([g, h]) => folha(t, 8.5, 29, g, h, 1.6, LARA, P)); }, BR);
      peca(s, t => { fE(t, 8.5, 36.6, 4, 4.4, VERM); fE(t, 8.5, 31, 4.6, 3.9, LARA); fE(t, 8.5, 37.4, 2.6, 3, AMAR); olhinhos(t, p, 30, [5, 11]); fP(t, [[8, 32], [9, 32], [8, 33], [9, 33]], "#fff2a0"); fP(t, [[9, 33], [8, 34], [9, 34]], "#c97a1c"); fP(t, [[8, 36]], GEMA[0]); sSet(t, 9, 36, GEMA[1]); }, BR); } },

    { id: "maQuimera", de: "quimera", g: "mascote", pt: "Mini Quimera", en: "Mini Chimera", mini(s, p) { const d = p.mexe, CABRA = tom("#dfe2ea", "#ffffff", "#a4aabc"), JU = tom("#d9621e", "#f79a3e", "#8e3410");
      peca(s, t => { fCurva(t, [[12, 45], [19, 47], [15, 38], [17, 31 - d]], 1.4, 1.1, COBRA); }); peca(s, t => { fE(t, 16, 30 - d, 2.4, 1.9, COBRA); fP(t, [[15, 29 - d], [17, 29 - d]], p.fecha ? COBRA[2] : "#ffe14a"); sSet(t, 16, 32 - d, "#ff7a8c"); });
      peca(s, t => { fCurva(t, [[3.4, 25], [3, 21], [.6, 21.6], [1, 25]], .9, .5, AREIA); fCurva(t, [[6.6, 25], [7, 21], [9.4, 21.6], [9, 25]], .9, .5, AREIA); });
      peca(s, t => { fE(t, 5, 27.4, 2.9, 2.4, CABRA); fE(t, 5, 30.4, 2, 2.8, CABRA); fP(t, [[3, 27], [7, 27]], p.fecha ? CABRA[2] : ESC); fP(t, [[4, 31], [6, 31]], CABRA[2]); });
      peca(s, t => { fE(t, 9, 44, 4.2, 3.4, AREIA); LADOS.forEach(l => fR(t, Math.round(9 + l * 3 - 1.5), 45, Math.round(9 + l * 3 + .5), 47, 1, AREIA)); });
      juba(s, 9.5, 38.4, 3.6, JU, "#4e1e0a", 2.8);
      peca(s, t => { fE(t, 9.5, 38.2, 4, 3.4, AREIA); fE(t, 9.5, 40, 2.4, 1.5, OSSO); fP(t, [[9, 39], [10, 39]], "#5a2010"); fP(t, [[8, 41], [11, 41]], "#ffffff"); olhinhos(t, p, 36, [6, 12]); }, "#4e1e0a"); } },

    { id: "maManticora", de: "manticora", g: "mascote", pt: "Mini Mantícora", en: "Mini Manticore", mini(s, p) { const Q = tom("#c9652a", "#f09a4a", "#83381a"), ASA = tom("#6d3a78", "#a465ac", "#43204e"), d = p.mexe;
      LADOS.forEach(l => { const X = x => 8.5 + l * x; peca(s, t => { fTri(t, [X(1), 38], [X(6.8), 25 - d], [X(7.6), 35 - d], ASA); fTri(t, [X(1), 38], [X(2), 30], [X(6.8), 25 - d], ASA); fP(t, [[6.4, 27], [5.4, 29], [4.4, 31], [6.4, 31], [6.4, 33]].map(([x, y]) => [Math.round(X(x)), y - d]), ASA[2]); }, "#1f0c26"); });
      [[14, 46], [17, 45], [18.6, 42], [18.6, 38.6], [17.6, 35.4]].forEach(([x, y]) => peca(s, t => { fE(t, x, y, 1.8, 1.7, tom("#e08a3a", "#ffc070", "#9c4e1c")); }, "#3a160a")); peca(s, t => { fE(t, 16, 32.6, 1.8, 1.7, VERMN); sSet(t, 15, 32, "#ffb098"); reta(t, [14.4, 31], [12.6, 30.4], .8, .5, OSSO); }, "#3a0a0c");
      peca(s, t => { fE(t, 8.5, 44, 4.2, 3.4, Q); LADOS.forEach(l => fR(t, Math.round(8.5 + l * 3 - 1.5), 45, Math.round(8.5 + l * 3 + .5), 47, 1, Q)); });
      juba(s, 8.5, 37.6, 3.6, JUBA2, "#260e04", 2.8);
      peca(s, t => { fE(t, 8.5, 37.4, 4, 3.4, CARNE); fR(t, 6, 40, 11, 41, 1, JUBA2); fP(t, [[8, 42], [9, 42], [8, 43]], JUBA2[0]); fP(t, [[7, 40], [10, 40]], "#ffffff"); fP(t, [[8, 38], [9, 38]], CARNE[2]); olhinhos(t, p, 36, [5, 11]); fR(t, 5, 34, 12, 34, 0, OURO); fP(t, [[8, 33], [9, 33], [8, 34], [9, 34]], GEMA[1]); }, "#260e04"); } },

    { id: "maFafnir", de: "fafnir", g: "mascote", pt: "Mini Fafnir", en: "Mini Fafnir", mini(s, p) { const Q = tom("#35985a", "#7fd884", "#1b5c3c"), BA = tom("#f0cc78", "#fff0b4", "#b48a3a"), AS = tom("#d8562a", "#ff9a4a", "#8e2a16"), d = p.mexe, B = "#0e2a1c";
      LADOS.forEach(l => { const X = x => 8.5 + l * x; peca(s, t => { fTri(t, [X(1), 38], [X(8), 27 - d], [X(8.4), 36 - d], AS); fTri(t, [X(1), 38], [X(3), 30 - d], [X(8), 27 - d], AS); reta(t, [X(1.4), 38], [X(8), 27 - d], .9, .5, Q); reta(t, [X(2), 38], [X(8), 32 - d], .5, .4, Q); }, "#3a0f08"); });
      peca(s, t => { fCurva(t, [[11, 45], [18, 47], [19, 42], [16.6, 40 - d]], 1.8, .8, Q); fTri(t, [15, 41 - d], [18.4, 41 - d], [16.6, 37 - d], AS); }, B);
      peca(s, t => { fE(t, 8.5, 42.6, 4.8, 4.4, Q); for (let y = 39; y < 46; y++) for (let x = 6; x < 11; x++) dentro(t, [[x, y]], y % 2 ? BA[0] : BA[1]); LADOS.forEach(l => fR(t, Math.round(8.5 + l * 4 - 1.5), 45, Math.round(8.5 + l * 4 + .5), 47, 1, Q)); }, B);
      peca(s, t => { LADOS.forEach(l => { const X = x => 8.5 + l * x; fCurva(t, [[X(2.6), 31], [X(3.6), 28], [X(5.4), 27], [X(6.6), 25]], 1.2, .6, OSSO); fTri(t, [X(4), 34], [X(8), 32.4], [X(4.4), 36.6], AS); }); }, B);
      peca(s, t => { fE(t, 8.5, 34, 5, 4, Q); fE(t, 8.5, 36.6, 3.8, 2.4, Q); fP(t, [[8, 30], [9, 30], [8, 31], [9, 31]], AS[1]); fP(t, [[7, 36], [10, 36]], Q[2]); fP(t, [[6, 38], [11, 38]], "#ffffff"); olhinhos(t, p, 33, [4, 10], "#ffc23a", 3); }, B);
      peca(s, t => { fE(t, 8.5, 46.6, 7.6, 1.4, OURO); fP(t, [[3, 46], [6, 46], [9, 46], [12, 46], [15, 46]], "#fff6b8"); fP(t, [[5, 47], [11, 47]], VERMN[1]); fP(t, [[14, 47]], GEMA[1]); }, "#5a3608"); } },

    { id: "maCaititu", de: "curupira", g: "mascote", pt: "Caititu do Curupira", en: "Curupira's boar", mini(s, p) { const Q = tom("#7a5440", "#aa8064", "#4a2e22"), FO = tom("#e0a094", "#ffd0c4", "#a0605a"), d = p.mexe, B = "#1e100a";
      peca(s, t => { [[-.5, 5], [-.2, 6.4], [.1, 6.8], [.4, 6]].forEach(([g, h]) => folha(t, 8.5, 32, g, h + d, 1.4, tom("#4a2e22", "#5e3c2c", "#2c1a12"))); }, B);
      peca(s, t => { fE(t, 8.5, 41, 6.8, 5.2, Q); LADOS.forEach(l => { fR(t, Math.round(8.5 + l * 4.4 - 1.5), 43, Math.round(8.5 + l * 4.4 + .5), 47, 0, Q); fP(t, [[Math.round(8.5 + l * 4.4 - 1.5), 47], [Math.round(8.5 + l * 4.4 - .5), 47], [Math.round(8.5 + l * 4.4 + .5), 47]], "#2a1812"); }); for (let x = 2; x < 16; x++) dentro(t, [[x, 42 + ((x - 8) ** 2 > 20 ? -1 : 0)]], "#efe2c8"); }, B);
      LADOS.forEach(l => { const X = x => 8.5 + l * x; peca(s, t => { fTri(t, [X(2.4), 33], [X(6.4), 34.6], [X(6.6), 29 - d], Q); fTri(t, [X(3.6), 33], [X(5.8), 34], [X(6), 30.6 - d], FO); }, B); });
      peca(s, t => { fE(t, 8.5, 37, 5.4, 4.6, Q); fP(t, [[8, 33], [9, 33], [7, 34], [10, 34]], Q[2]); olhinhos(t, p, 35, [4, 11]); }, B);
      peca(s, t => { fE(t, 8.5, 39.6, 3.2, 2.4, FO); fP(t, [[7, 39], [7, 40], [10, 39], [10, 40]], "#4a201c"); fP(t, [[8, 38], [9, 38]], FO[1]); }, B); LADOS.forEach(l => { const X = x => Math.round(8.5 + l * x - .1); fP(s, [[X(4), 41], [X(5), 40], [X(5), 39]], "#fff8e2"); fP(s, [[X(4), 42], [X(6), 40], [X(6), 39], [X(5), 38]], B); });
      peca(s, t => { folha(t, 8.5, 33, -.9, 4.4, 1.3, COBRA); folha(t, 8.5, 33, .9, 4.4, 1.3, COBRA); fE(t, 8.5, 33, 1.3, 1.2, VERMN); }, "#123814"); } },

    { id: "maCabana", de: "babayaga", g: "mascote", pt: "Cabaninha da Baba Yaga", en: "Baba Yaga's little hut", mini(s, p) { const PA = tom("#c89c42", "#f0d27c", "#8a6424"), PE = tom("#e09a28", "#ffce62", "#96600f"), d = p.mexe, B = "#1e100a", y0 = d ? -1 : 0;
      LADOS.forEach(l => { const X = x => 8.5 + l * x, ad = l > 0 ? d : 0; peca(s, t => { reta(t, [X(3), 42 + y0], [X(4), 46 - ad], 1, .9, PE); reta(t, [X(4), 46 - ad], [X(6.4), 47 - ad], .8, .6, PE); reta(t, [X(4), 46 - ad], [X(2.4), 47 - ad], .8, .6, PE); }, "#4a2a06"); });
      peca(s, t => { fR(t, 11, 24 + y0, 13, 31 + y0, 0, tom("#7c7f8e", "#a8abb8", "#50535f")); fP(t, [[11, 27 + y0], [13, 29 + y0]], "#50535f"); }, B); peca(s, t => { fE(t, 13 + d, 20 + y0, 1.8, 1.5, BRANCO); fE(t, 14.4 + d, 17 + y0, 1.2, 1, BRANCO); }, "#8c93a4");
      peca(s, t => { fR(t, 3, 34 + y0, 14, 42 + y0, 0, PAU); for (let y = 36; y < 43; y += 3) for (let x = 3; x < 15; x++) dentro(t, [[x, y + y0]], PAU[2]); }, B);
      peca(s, t => { fTri(t, [-.4, 36 + y0], [17.4, 36 + y0], [8.5, 22 + y0], PA); for (let y = 25; y < 36; y += 3) for (let x = y % 2; x < 18; x += 3) dentro(t, [[x, y + y0], [x, y + 1 + y0]], PA[2]); }, B); peca(s, t => { reta(t, [8, 24 + y0], [5.4, 21 + y0], .8, .6, PAU); reta(t, [9, 24 + y0], [11.6, 21 + y0], .8, .6, PAU); }, B);
      peca(s, t => { fR(t, 7, 38 + y0, 10, 42 + y0, 1, tom("#5a3820", "#7a4e2e", "#3a2212")); sSet(t, 9, 40 + y0, OURO[1]); }, B); [3, 11].forEach(x => { peca(s, t => { fR(t, x, 36 + y0, x + 2, 39 + y0, 0, p.fecha ? PAU : AMAR); if (!p.fecha) fP(t, [[x + 1, 37 + y0], [x + 1, 38 + y0]], "#6a2c08"); }, B); }); peca(s, t => { fE(t, 3.4, 31 + y0, 1.8, 1.4, VERMN); fP(t, [[3, 30 + y0]], "#ffffff"); }, B); } },

    // ---- 28/12: os prêmios dos deuses e dos monstros novos ----
    { id: "chZeus", de: "zeus", g: "chapeu", pt: "Coroa de raios de Zeus", en: "Zeus' lightning crown", luz: [14.5, 8], frente(s, a) { const RA = tom("#5cc4ff", "#f0fcff", "#2a7ad8"), LO = tom("#e8b83c", "#fff0a4", "#9a6a18");
      const RAIO = ["....##", "...##.", "..##..", ".#####", "...##.", "..##..", ".##...", ".#....", "#....."], raio = (x, y, l) => peca(s, t => RAIO.forEach((r, j) => [...r].forEach((c, i) => { if (c === "#") { const q = Math.round(x + l * i), claro = r[i + 1] === "#" || r[i - 1] !== "#"; sSet(t, q, y + j, claro ? RA[1] : RA[0]); if (j < 7) sSet(t, q - l, y + j, RA[0]); } })), "#123a74");
      LADOS.forEach(l => [[13.4, 21, 1.5], [13.2, 17, 1.15], [11.2, 13.6, .8], [8, 11.2, .45], [4.4, 9.8, .15]].forEach(([x, y, g]) => { peca(s, t => folha(t, 25.5 + l * x, y + 1, l * (g - .9), 6, 1.9, LO), "#5a3a0a"); peca(s, t => folha(t, 25.5 + l * x, y + 1, l * (g + .5), 5.4, 1.8, LO), "#5a3a0a"); }));
      LADOS.forEach(l => raio(25.5 + l * 6.6, 0, l));
      if (!a.nuca) peca(s, t => { fE(t, 25.5, 10, 3.2, 3.2, OURO); fE(t, 25.5, 10, 2, 2, tom("#4ab8ff", "#e4f8ff", "#1f6cc0")); sSet(t, 25, 9, "#ffffff"); }, "#5a3a0a"); } },

    { id: "exPoseidon", de: "poseidon", g: "extra", pt: "Tridente de Poseidon", en: "Poseidon's trident", tras(s, a) { const n = a.nuca, A = n ? [38, 22] : [41, 49], B = n ? [14, 43] : [42.6, 15], vx = B[0] - A[0], vy = B[1] - A[1], d = Math.hypot(vx, vy), ux = vx / d, uy = vy / d, em = (k, w) => [B[0] + ux * k - uy * w, B[1] + uy * k + ux * w], TU = tom("#22b0b8", "#9cf4ec", "#0e6674");
      peca(s, t => { reta(t, A, B, 1.2, 1.2, TU); for (let k = 3; k < d - 3; k += 4) { const [x, y] = [A[0] + ux * k, A[1] + uy * k].map(Math.round); fP(t, [[x, y], [x + 1, y], [x - 1, y]], OURO[1]); } }, "#0a2e38");
      peca(s, t => { const b = (P, r0, r1) => fCurva(t, P, r0, r1, OURO), l = n ? .72 : 1; b([em(0, 0), em(3 * l, 0), em(6 * l, 0), em(10 * l, 0)], 1, .6); LADOS.forEach(e => b([em(0, 0), em(.4 * l, e * 6.6 * l), em(2 * l, e * 7 * l), em(8 * l, e * 6.4 * l)], 1.1, .6)); LADOS.concat(0).forEach(e => { const q = e ? 7 : 9, w = e * 6.4, p1 = em(q * l, (w + 1.9) * l), p2 = em(q * l, (w - 1.9) * l), p3 = em((q + 4.4) * l, w * l); fTri(t, p1, p2, p3, OURO); }); }, "#4a2e08");
      peca(s, t => { const [x, y] = em(0, 0); fE(t, x, y, 2.3, 2.3, OURO); fE(t, x, y, 1.3, 1.3, TU); sSet(t, Math.round(x - .6), Math.round(y - .8), "#ffffff"); }, "#4a2e08"); } },

    { id: "chHades", de: "hades", g: "chapeu", pt: "Elmo de Hades", en: "Hades' helm", luz: [14.5, 9], frente(s, a) { const FA = tom("#2a5ae0", "#6ab0ff", "#1a2f9c"), FB = tom("#4ab4ff", "#a4e8ff", "#2a78e0"), FC = tom("#d8faff", "#ffffff", "#8ae0ff"), EL = tom("#3c4258", "#737d9c", "#1d2132");
      const fogo = (x, y, h, w, g) => { folha(s, x, y, g, h, w, FA); folha(s, x, y, g, h * .72, w * .7, FB); folha(s, x, y, g, h * .4, w * .44, FC); };
      [[16, 13, 10, 3, -.5], [35, 13, 10, 3, .5], [20.6, 10, 11, 3.4, -.22], [30.4, 10, 11, 3.4, .22], [25.5, 9.6, 10.6, 3.8, 0]].forEach(([x, y, h, w, g], i) => fogo(x, y, h + (a.passo % 2 ? (i % 2 ? 1.4 : -1) : 0), w, g));
      LADOS.forEach(l => { const X = x => 25.5 + l * x; peca(s, t => fTri(t, [X(13), 12], [X(11), 18.6], [X(18.4), 6.6], EL), "#0a0c16"); });
      peca(s, t => { capuz(t, a, EL, 14.8, 12.4, 18.6); LADOS.forEach(l => { for (let y = 12; y < 30; y += 4) dentro(t, [[esp(l, 12), y], [esp(l, 13), y]], EL[1]); }); }, "#0a0c16");
      if (a.nuca) { peca(s, t => fR(t, 24, 8, 27, 28, 0, EL), "#0a0c16"); return; }
      peca(s, t => { for (let x = 12; x <= 39; x++) { const y = Math.round(14.4 + ((x - 25.5) / 13) ** 2 * 3.4); fP(t, [[x, y]], FERRO[0]); fP(t, [[x, y + 1]], FERRO[2]); } fTri(t, [22.6, 15], [28.4, 15], [25.5, 20.4], EL); }, "#0a0c16");
      peca(s, t => { fE(t, 25.5, 12, 3.2, 2.8, OSSO); fP(t, [[24, 12], [27, 12]], "#1a6ae0"); fP(t, [[24, 11], [27, 11]], "#10142a"); fP(t, [[25, 14], [26, 14]], "#10142a"); }, "#0a0c16"); } },

    { id: "maCoruja", de: "atena", g: "mascote", pt: "Corujinha de Atena", en: "Athena's little owl", mini(s, p) { const Q = tom("#a87c4c", "#d8b07c", "#6e4a28"), CL = tom("#f0dcb4", "#fff6de", "#c4a474"), d = p.mexe, B = "#241408";
      LADOS.forEach(l => { const X = x => 8.5 + l * x; peca(s, t => folha(t, X(4.6), 36, l * (d ? 1.5 : 2.75), d ? 7 : 8.6, 2.6, Q, [tom("#7c5630", "#9c7044", "#4e3018"), .5]), B); });
      peca(s, t => { fE(t, 8.5, 40, 5.4, 6, Q); fE(t, 8.5, 41.4, 3.6, 4.2, CL); [[7, 39], [10, 39], [6, 41], [8, 41], [11, 41], [7, 43], [10, 43]].forEach(([x, y]) => dentro(t, [[x, y]], Q[0])); }, B);
      peca(s, t => { [5, 10].forEach(x => { fP(t, [[x, 46], [x + 1, 46], [x + 2, 46], [x, 47], [x + 2, 47]], AMAR[2]); }); }, B);
      peca(s, t => { fE(t, 8.5, 31, 6.2, 5.2, Q); LADOS.forEach(l => fE(t, 8.5 + l * 2.7, 31.4, 3, 3.2, CL)); }, B); [[4, 30], [10, 30]].forEach(([x, y]) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (!((i === 0 || i === 3) && (j === 0 || j === 3))) sSet(s, x + i, y + j, p.fecha ? (j === 2 ? "#3a2410" : CL[0]) : i > 0 && i < 3 && j > 0 && j < 3 ? "#16110f" : "#ffc422"); if (!p.fecha) sSet(s, x + 1, y + 1, "#ffffff"); }); fP(s, [[8, 33], [9, 33], [8, 34], [9, 34]], "#e07a1c"); sSet(s, 9, 35, "#a04c0c"); sSet(s, 8, 35, "#a04c0c");
      peca(s, t => { fE(t, 8.5, 27.4, 5.8, 3, OURO); fR(t, 3, 27, 14, 28, 0, OURO); fP(t, [[3, 29], [14, 29], [8, 29], [9, 29], [8, 30], [9, 30]], OURO[0]); }, "#4a2e08"); peca(s, t => { for (let k = 0; k < 6; k++) folha(t, 4.6 + k * 1.6, 25.6 - Math.sin((k + .5) / 6 * Math.PI) * 1.6, -.5 + k * .2, 4.6, 1, VERMN); }, "#4a0c0c"); } },

    { id: "exThor", de: "thor", g: "extra", pt: "Martelo do Thor", en: "Thor's hammer", tras(s, a) { const n = a.nuca, A = n ? [36, 22] : [41, 46], B = n ? [17, 40] : [43, 17], vx = B[0] - A[0], vy = B[1] - A[1], d = Math.hypot(vx, vy), ux = vx / d, uy = vy / d, em = (k, w) => [B[0] + ux * k - uy * w, B[1] + uy * k + ux * w], AC = tom("#8c9cb4", "#d8e6f6", "#4e5c74"), R = "#5ad0ff";
      peca(s, t => { reta(t, A, B, 1.4, 1.4, COURO); for (let k = 1; k < d - 4; k += 3) { const [x, y] = [A[0] + ux * k, A[1] + uy * k].map(Math.round); dentro(t, [[x, y], [x + 1, y - 1], [x - 1, y + 1]], OURO[0]); } const [x, y] = A; fE(t, x, y, 2, 2, OURO); }, "#1c1008");
      peca(s, t => { for (let k = -1; k <= 9; k += .3) for (let w = -7; w <= 7; w += .3) { const c = Math.abs(w) > 6 ? 1.2 : 0; if (k < -1 + c || k > 9 - c) continue; const [x, y] = em(k, w).map(Math.round); sSet(t, x, y, Math.abs(w) > 4.6 && Math.abs(w) < 5.7 ? OURO[0] : k > 7.2 ? AC[1] : k < .8 ? AC[2] : AC[0]); } }, "#141a26");
      const runa = (k, w) => { const [x, y] = em(k, w).map(Math.round); if (sGet(s, x, y)) sSet(s, x, y, a.passo % 2 ? "#e4f8ff" : R); }; for (let q = 0; q <= 1; q += .1) { runa(7 - q * 3, 1.6 - q * 2.6); runa(4, -1 + q * 2.4); runa(4 - q * 3, 1.4 - q * 2.6); } } },

    { id: "chLoki", de: "loki", g: "chapeu", pt: "Elmo do Loki", en: "Loki's helmet", luz: [14.5, 10], frente(s, a) { const VL = tom("#1f7a48", "#54c480", "#0e4426");
      LADOS.forEach(l => { const X = x => 25.5 + l * x; peca(s, t => { fCurva(t, [[X(7), 12], [X(15), 10], [X(17.4), 3], [X(9.6), 1.4]], 3, .7, OURO); }, "#3c2606"); [[10.6, 9.4], [13, 7.2], [13.8, 4.6]].forEach(([x, y]) => dentro(s, [[Math.round(X(x)), y | 0], [Math.round(X(x + 1)), (y | 0) + 1]], OURO[2])); });
      peca(s, t => { capuz(t, a, VL, 14.6, 12, 18.4); }, "#06200f");
      peca(s, t => { for (let y = 7; y <= 17; y++) for (let x = 11; x <= 40; x++) { const dx = (x + .5 - 26) / 14.8, dy = (y + .5 - 18.4) / 12.6; if (dx * dx + dy * dy > 1) continue; const b = 12.6 + Math.abs(x - 25.5) * .22; if (y > b) continue; sSet(t, x, y, y > b - 1.2 ? OURO[2] : dx < -.35 ? OURO[1] : dx > .5 ? OURO[2] : OURO[0]); } if (!a.nuca) fTri(t, [22, 12], [29, 12], [25.5, 19], OURO); }, "#3c2606");
      if (!a.nuca) { LADOS.forEach(l => { const X = x => 25.5 + l * x; peca(s, t => fTri(t, [X(13.6), 16], [X(9.6), 17], [X(12), 29], OURO), "#3c2606"); }); peca(s, t => { fE(t, 25.5, 11, 2, 2.2, tom("#2fce70", "#d4ffe4", "#148044")); sSet(t, 25, 10, "#ffffff"); }, "#3c2606"); } } },

    { id: "chSaci", de: "saci", g: "chapeu", pt: "Gorro do Saci", en: "Saci's cap", luz: [14.5, 9], frente(s, a) { const V = tom("#d42a24", "#ff6a50", "#8c1218"), FO = [tom("#6a9a3a", "#a4d060", "#3e6420"), tom("#c88a2c", "#f0c060", "#865614")];
      peca(s, t => { fCurva(t, [[25.5, 12], [28, 2], [36, 0], [41, 9]], 8.6, 2.4, V); fE(t, 25.5, 12, 13, 6.4, V); }, "#3c0608"); peca(s, t => { fE(t, 41.6, 12, 2.6, 3, V); }, "#3c0608"); [[19, 9], [20, 8], [21, 6], [22, 5], [24, 4]].forEach(([x, y]) => dentro(s, [[x, y], [x, y + 1]], "#ff8a70")); [[33, 6], [34, 7], [35, 9]].forEach(([x, y]) => dentro(s, [[x, y], [x, y + 1]], V[2]));
      peca(s, t => { for (let x = 11; x <= 40; x++) { const y = Math.round((a.nuca ? 15 : 13.4) + ((x - 25.5) / 14) ** 2 * 3.6); for (let k = 0; k < 4; k++) fP(t, [[x, y + k]], k === 0 ? V[1] : k === 3 ? V[2] : x % 3 ? V[0] : V[2]); } }, "#3c0608");
      [[9, 8, -1, 0], [44, 19, .8, 1], [7, 17, -2, 1], [13, 3, .3, 1], [46, 4, 1.4, 0]].forEach(([x, y, g, c], i) => { const o = a.passo % 2 ? 1 : 0; peca(s, t => folha(t, x + (i % 2 ? o : -o), y + o, g + o * .5, 4.6, 1.4, FO[c]), "#241c08"); }); } },

    { id: "maLobinho", de: "lobisomem", g: "mascote", pt: "Mini Lobisomem", en: "Mini Werewolf", mini(s, p) { const Q = tom("#5e6474", "#949cb0", "#383c4a"), CL = tom("#b8bccc", "#e4e8f4", "#7c8094"), RP = tom("#3a5a9c", "#6a8cd0", "#22366a"), d = p.mexe, B = "#12141c";
      peca(s, t => fCurva(t, [[13, 43], [17, 43], [17.4 + d, 38], [15.6 + d, 34]], 2, 1.2, Q), B);
      peca(s, t => { LADOS.forEach(l => { fR(t, Math.round(8.5 + l * 3 - 1.5), 42, Math.round(8.5 + l * 3 + .5), 47, 0, RP); fP(t, [[Math.round(8.5 + l * 3 - 1.5), 47], [Math.round(8.5 + l * 3 - .5), 47], [Math.round(8.5 + l * 3 + .5), 47]], Q[0]); }); }, B);
      peca(s, t => { fE(t, 8.5, 40, 4.6, 4.2, Q); fE(t, 8.5, 40, 2.6, 3.2, CL); }, B); LADOS.forEach(l => { const X = x => 8.5 + l * x; peca(s, t => { reta(t, [X(4.4), 38], [X(6.2), 42 - (l > 0 ? d * 4 : 0)], 1.4, 1.5, Q); }, B); });
      LADOS.forEach(l => { const X = x => 8.5 + l * x; peca(s, t => { fTri(t, [X(1.6), 28], [X(6.6), 30], [X(6), 21.4 + (l > 0 ? d : 0)], Q); fTri(t, [X(3.2), 28], [X(5.6), 29], [X(5.5), 24 + (l > 0 ? d : 0)], tom("#a4606c", "#c8848c", "#743c48")); }, B); });
      peca(s, t => { fE(t, 8.5, 31.4, 6.6, 5, Q); LADOS.forEach(l => { folha(t, 8.5 + l * 5.6, 32, l * 2.1, 4, 1.3, Q); folha(t, 8.5 + l * 5, 34, l * 2.5, 3.6, 1.2, Q); }); fP(t, [[8, 27], [9, 27], [7, 28], [10, 28]], Q[1]); olhinhos(t, p, 30, [4, 11], "#ffd23c"); }, B);
      peca(s, t => { fE(t, 8.5, 34.4, 3.2, 2.3, CL); fP(t, [[8, 33], [9, 33], [8, 32], [9, 32]], "#16181f"); fP(t, [[6, 35], [7, 36], [8, 36], [9, 36], [10, 36], [11, 35]], "#3a2430"); fP(t, [[7, 37], [10, 37]], "#ffffff"); }, B); } },

    { id: "maBasilisco", de: "basilisco", g: "mascote", pt: "Mini Basilisco", en: "Mini Basilisk", mini(s, p) { const Q = tom("#4c7c30", "#8cbc50", "#2a4c1c"), BA = tom("#d8c878", "#f8f0b4", "#9c8c44"), CR = tom("#d83424", "#ff7a54", "#8c1a14"), d = p.mexe, B = "#101c0a";
      peca(s, t => fCurva(t, [[3, 45], [-1, 41], [4, 38.6], [6, 41]], 1.5, .8, Q), B);
      peca(s, t => { fE(t, 8.5, 45, 7.6, 2.7, Q); for (let x = 2; x < 16; x += 3) dentro(t, [[x, 46], [x + 1, 46]], BA[0]); }, B); peca(s, t => { fE(t, 9, 42.4, 5.4, 2.5, Q); for (let x = 5; x < 14; x += 3) dentro(t, [[x, 43], [x + 1, 43]], BA[0]); }, B);
      peca(s, t => { fCurva(t, [[9, 42], [6.6, 38], [8, 35], [8.5, 31]], 3, 2.6, Q); for (let y = 33; y < 42; y += 2) dentro(t, [[7, y], [8, y], [9, y]], BA[0]); }, B);
      peca(s, t => { fE(t, 8.5, 32, 7.6, 5, Q); fE(t, 8.5, 33.4, 3.4, 4, BA); LADOS.forEach(l => fP(t, [[Math.round(8.4 + l * 5.4), 31], [Math.round(8.4 + l * 6.4), 32], [Math.round(8.4 + l * 5.4), 33]], CR[0])); }, B);
      peca(s, t => { [[-.6, 4.6, 5.6], [-.25, 6.4, 7.2], [.1, 7.4, 8.6], [.45, 6.4, 10.2], [.8, 4.6, 11.6]].forEach(([g, h, x]) => folha(t, x, 26, g, h + (d ? 1 : 0), 1.5, CR)); }, "#3c0808");
      peca(s, t => { fE(t, 8.5, 28.4, 5.6, 4, Q); fP(t, [[8, 25], [9, 25]], Q[1]); }, B); [[4, 27], [10, 27]].forEach(([x, y]) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) sSet(s, x + i, y + j, p.fecha ? (j === 1 ? Q[2] : Q[0]) : (i === 1 || i === 2) && 1 ? (i === 1 ? "#1c0c04" : "#ffe04a") : "#ffb422"); }); if (!p.fecha) { fP(s, [[4, 26], [5, 26], [6, 27], [13, 26], [12, 26], [11, 27]], B); }
      fP(s, [[7, 31], [10, 31]], Q[2]); fP(s, [[6, 32], [11, 32]], "#ffffff"); if (d) fP(s, [[8, 32], [8, 33], [8, 34], [7, 35], [9, 35]], "#ff5a6a"); } },

    { id: "roOni", de: "oni", g: "rosto", pt: "Máscara de Oni", en: "Oni mask", frente(s, a) { const V = tom("#c42824", "#f2644c", "#7c1218"), CH = tom("#f0dca4", "#fffbe4", "#b0884c"), AZ = tom("#241e2c", "#4c445c", "#100c16");
      LADOS.forEach(l => { const X = x => 25.5 + l * x; peca(s, t => { fCurva(t, [[X(7), 15], [X(10.4), 12], [X(12.6), 8], [X(11.4), 2]], 2.4, .5, CH); [[8.6, 13], [10.6, 10.4], [11.8, 7.4]].forEach(([x, y]) => dentro(t, [[Math.round(X(x)), Math.round(y)], [Math.round(X(x + 1)), Math.round(y)]], CH[2])); }, "#3a2408"); });
      peca(s, t => { fE(t, 25.5, 22.6, 13.8, 9.8, V); LADOS.forEach(l => { fP(t, [[esp(l, 11), 27], [esp(l, 12), 26], [esp(l, 10), 28]], V[2]); fP(t, [[esp(l, 3), 25], [esp(l, 4), 26], [esp(l, 4), 27]], V[2]); }); }, "#2c0608");
      olhosDe(a, (x, y) => { peca(s, t => { fE(t, x, y + .8, 3.2, 2.2, AMAR); }, "#2c0608"); fP(s, [[x, y], [x, y + 1]], "#16110f"); });
      LADOS.forEach(l => peca(s, t => { fCurva(t, [[esp(l, 2.4), 18.6], [esp(l, 5), 17.4], [esp(l, 9), 15.4], [esp(l, 13), 13.6]], 1.8, 1, AZ); }, "#0a0810"));
      peca(s, t => { fE(t, 25.5, 24.4, 2.8, 1.9, V); fP(t, [[24, 25], [27, 25]], "#2c0608"); }, "#5c0c10");
      peca(s, t => { for (let x = 17; x <= 34; x++) { const y = Math.round(28.6 - ((x - 25.5) / 9) ** 2 * 1.4); for (let k = 0; k < 4; k++) fP(t, [[x, y + k]], k === 0 || k === 3 ? "#4a0a10" : x % 3 === 0 ? "#b8a884" : "#fff8e0"); } }, "#2c0608"); LADOS.forEach(l => peca(s, t => { const x = esp(l, 6.4); fTri(t, [x - 1.6, 31], [x + 1.6, 31], [x + l * .8, 24.4], CH); }, "#3a2408"));
      peca(s, t => { LADOS.forEach(l => fTri(t, [esp(l, .6), 33], [esp(l, 5), 32.4], [esp(l, 1.6), 38], AZ)); }, "#0a0810"); } }
  ];

  ITENS.forEach(it => { if (it.mini) it.frente = (s, a) => colaMascote(s, a, it); TROF[it.id] = it; const L = GRUPOS.find(g => g[0] === it.g)[1]; if (!L.some(x => x[0] === it.id)) L.push([it.id, 0, it.de]); STR.pt.v6Itens[it.id] = it.pt; STR.en.v6Itens[it.id] = it.en; });
};
