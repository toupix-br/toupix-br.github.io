/* 24/12 (pedido do quito): A GALERA — ele e os amigos como personagens, em pixel, no estilo do jogo.
   Entram na aba BICHO do guarda-roupa, de graça. O js/v6-moedas-e-guarda-roupa.js chama TOUPIX_GALERA(...) logo depois dos bichos chibi.

   PRA ACRESCENTAR ALGUÉM: uma linha nova em GENTE (lá embaixo). O id nunca muda depois de publicado (é ele que fica salvo no jogo da pessoa).
     topo: a linha onde começa a cabeça (menor = mais alto)
     cava: a ferramenta (picareta, pa, marreta, britadeira, broca ou talhadeira)
     pele, cabelo, blusa, calca, tenis: cores [base, luz, sombra]
     manga: "longa", "dobrada" ou "curta" · bermuda: true mostra a perna
     penteado(q): o cabelo visto de frente · nuca(q): o cabelo visto de costas (cavando) · rosto(q), peito(q): o que é só dela
   O capacete padrão não aparece neles (senão escondia o cabelo); qualquer chapéu da loja veste normalmente.
   Pra desligar: window.TOUPIX_GALERA_OFF = true antes deste arquivo. */
window.TOUPIX_GALERA = function (K) {
  if (window.TOUPIX_GALERA_OFF) return;
  const { FINO, PAL8, MERG, BICHO, GRUPOS, S, fE, fR, fTri, fCurva, fP, sSet, sGet, FW } = K, C = 26, CHAO = 48;
  const OLHO = "#1f1715", BOCA = "#6e3028";
  const PRETO = ["#26232b", "#454152", "#17151b"], ESCURO = ["#36343f", "#4d4a58", "#24222b"], BRANCO = ["#eceae4", "#ffffff", "#bdbab4"];
  const so = (s, pts, cor) => pts.forEach(([x, y]) => { if (sGet(s, x, y)) sSet(s, x, y, cor); });

  /* mecha: um tufo de cabelo que termina em ponta, de (x0..x1, y) até (px, py) */
  const M = x => C + (x - C) * .86, mecha = (s, x0, x1, y, px, py, cor) => fTri(s, [Math.round(M(x0)), y], [Math.round(M(x1)), y], [Math.round(M(px)), py], cor);

  function pessoa(s, pose, G, uso) {
    const and = pose === "dig", P = G.pele, chapeu = uso && uso.ch && uso.ch !== "capacete", ocupado = uso && uso.fa && uso.fa !== "semRosto";
    const topo = uso && uso.trof ? 8 : G.topo,   // os chapéus dos chefões são feitos pra uma altura de cabeça só (olhos em y 21)
       cy = topo + 11, E = cy + 2, t0 = cy + 10, cintura = Math.round(t0 + (CHAO - t0) * .52), bw = 6;
    const q = { s, C, cy, E, t0, cintura, bw, pose, and, chapeu, so, mecha, fE, fR, fTri, fCurva, fP, sSet, sGet, cor:G.cabelo };
    // pernas e tênis (no passo, um pé levanta)
    [-1, 1].forEach(l => { const sobe = and && l > 0 ? 1 : 0, x0 = l < 0 ? C - 6 : C + 1, x1 = x0 + 4, yb = CHAO - 3 - sobe;
      fR(s, x0, cintura - 1, x1, yb, 0, G.calca);
      if (G.bermuda) fR(s, x0 + 1, yb - 1, x1 - 1, yb, 0, P);
      fR(s, x0 - (l < 0 ? 1 : 0), yb + 1, x1 + (l > 0 ? 1 : 0), CHAO - sobe, 1, G.tenis); });
    // tronco (a roupa da loja pinta aqui)
    fR(s, C - 3, t0 - 2, C + 2, t0, 0, G.pele); fR(s, C - bw - 1, t0 - 1, C + bw, cintura, 2, G.blusa, 1);
    if (G.peito) G.peito(q);
    // braços: no passo um sobe e o outro desce (cavando, os braços vão com a ferramenta: ver FERRAMENTA)
    const cava = /^cava/.test(pose || "") ? +pose.slice(4) : -1, ombro = (t0 + 5) * FW + C - 6, corBlusa = s.p[ombro];
    if (cava < 0) [-1, 1].forEach(l => { const comp = Math.min(11, cintura - t0), x = l < 0 ? C - bw - 1.8 : C + bw + 1.8, y0 = t0 + 2.5, sobe = and && l < 0, y1 = sobe ? y0 + comp * .45 : y0 + comp * .85, xm = x + l * (sobe ? 2.4 : .8);
      fCurva(s, [[x, y0], [x + l, y0 + 2], [xm, y1 - 2], [xm, y1]], 1.7, 1.5, P);
      const ate = G.manga === "longa" ? .92 : G.manga === "dobrada" ? .55 : .32;
      for (let t = 0; t <= ate; t += .05) fE(s, x + (xm - x) * t, y0 + (y1 - y0) * t, 2.1, 2.1, G.blusa, 1);
      fE(s, xm, y1 + 1, 1.8, 1.8, P); if (G.mao) G.mao(q, l, Math.round(xm), Math.round(y1), sobe); });
    // cabeça: formato do rosto, olho, sobrancelha, nariz e boca são de cada um (ver "cara" em GENTE)
    const antes = s.p.slice(), R = G.cara, larg = y => { const f = R.forma, d = y - E; for (let i = 0; i + 1 < f.length; i++) if (d >= f[i][0] && d <= f[i + 1][0]) return f[i][1] + (f[i + 1][1] - f[i][1]) * (d - f[i][0]) / (f[i + 1][0] - f[i][0]); return 0; };
    if (G.atras) G.atras(q);
    [-1, 1].forEach(l => { const w = larg(E + 1); fE(s, C + l * (w + .3), E + 1.5, 1.9, 2.5, P); so(s, [[Math.round(l < 0 ? C - w - 1 : C + w), E + 1]], P[2]); });
    const fim = E + R.forma[R.forma.length - 1][0];
    for (let y = E - 9; y <= fim; y++) { const w = larg(y) - (y < E - 5 ? (E - 5 - y) * .7 : 0); for (let x = Math.ceil(C - w - .5); x + .5 <= C + w; x++) { const u = (x + .5 - C) / w; sSet(s, x, y, u > .8 || y === fim ? P[2] : u < -.42 && u > -.85 && y > E + 2 && y < E + 6 ? P[1] : P[0]); } }
    const tinta = { K:OLHO, W:"#fbf4ec", I:R.iris, P:"#120b09", H:"#ffffff", L:P[2], B:G.sobr || G.cabelo[0], m:BOCA, b:R.labio };
    const letras = (x, y, linhas, espelho) => linhas.forEach((lin, j) => { const l = espelho ? [...lin].reverse().join("").replace("IPH", "HPI") : lin; [...l].forEach((ch, i) => { if (tinta[ch]) sSet(s, x + i, y + j, tinta[ch]); }); });   // espelhado, mas o brilho fica do mesmo lado
    const olho = pose === "blink" ? [".....", ".....", "KKKKK"] : R.olho;
    letras(C - 8, E - 2, olho); letras(C + 3, E - 2, olho, true);
    letras(C - 9, E - 5, R.sobr); letras(C + 3, E - 5, R.sobr, true);
    fP(s, R.nariz.map(([x, y]) => [C + x, E + y]), P[2]); letras(C - 4, E + 5, R.boca);
    if (R.pintas) fP(s, R.pintas.map(([x, y]) => [C + x, E + y]), "#8a5a44");
    if (G.rosto) G.rosto(q, ocupado);
    G.penteado(q);
    if (chapeu) for (let y = 0; y < E - 5; y++) for (let x = 0; x < FW; x++) s.p[y * FW + x] = antes[y * FW + x];   // o que passaria por cima do chapéu não aparece
    return { frente:1, chibi:1, semCapacete:1, chapeu:[C - 15, Math.max(0, E - 15)], olhos:[[C - 7, E], [C + 4, E]], nariz:[C - 1, E + 3], boca:[C - 1, E + 5],
      pescoco:[t0, C - 6, C + 5], peito:[C, t0 + 5], costas:[C - 16, t0 - 2], depois:G.depois && (() => G.depois(q)),
      sobre:cava < 0 ? undefined : () => { const loja = s.p[ombro] !== corBlusa && s.p[ombro]; FERRAMENTA[G.cava](q, cava, P, loja ? [loja, loja, loja] : G.blusa, G.manga); } };
  }

  /* ---------- 24/12 (pedido do quito): COMO CADA UM CAVA ----------
     De pé e de frente, com uma ferramenta própria (o js/v10-competitivo.js desenha esta pose no lugar do mergulho dos bichos).
     4 quadros: 0 = batida no chão, 1 = subindo, 2 = lá em cima, 3 = descendo. Pra trocar a ferramenta de alguém: "cava" em GENTE. */
  const PRETO1 = ["#1a1412", "#1a1412", "#1a1412"], ACO = ["#aab3c0", "#e6ebf2", "#6f7988"], PAU = ["#b0763e", "#d49a5c", "#7a4e26"], AMAR = ["#f2b52e", "#ffdc70", "#b87d14"], VERM = ["#d0402e", "#f0705a", "#8f2419"], TERRA = ["#8a5a34", "#ad7a4c", "#5e3a1e"];
  const reta = (s, a, b, ra, rb, pal) => fCurva(s, [a, [a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3], [a[0] + (b[0] - a[0]) * 2 / 3, a[1] + (b[1] - a[1]) * 2 / 3], b], ra, rb, pal);
  const traco = (s, a, b, r, pal) => { reta(s, a, b, r + 1, r + 1, PRETO1); reta(s, a, b, r, r, pal); };                    // com contorno, pra não sumir na roupa preta
  const caixa = (s, x0, y0, x1, y1, r, pal) => { fR(s, x0 - 1, y0 - 1, x1 + 1, y1 + 1, r + 1, PRETO1); fR(s, x0, y0, x1, y1, r, pal); };
  function braco(q, l, mao, P, blusa, manga) { const { s, t0, bw } = q, a = [l < 0 ? C - bw - 1 : C + bw + 1, t0 + 2.5], cot = [(a[0] + mao[0]) / 2 + l * 2.2, (a[1] + mao[1]) / 2 + 1.5], ate = manga === "longa" ? .9 : manga === "dobrada" ? .6 : .38;
    const P4 = [a, cot, cot, mao], em = t => { const u = 1 - t; return [0, 1].map(k => u * u * u * a[k] + 3 * u * t * cot[k] + t * t * t * mao[k]); };   // cotovelo dobrado
    fCurva(s, P4, 2.6, 2.4, PRETO1); fCurva(s, P4, 1.6, 1.5, P); for (let t = 0; t <= ate; t += .04) { const p = em(t); fE(s, p[0], p[1], 2, 2, blusa); }
    fE(s, mao[0], mao[1], 1.9, 1.9, P); }
  const cabo = (s, m, ang, tras, frente, pal) => { const d = [Math.cos(ang), Math.sin(ang)], ponta = [m[0] + d[0] * frente, m[1] + d[1] * frente]; traco(s, [m[0] - d[0] * tras, m[1] - d[1] * tras], ponta, .9, pal); return { ponta, d, n:[-d[1], d[0]] }; };
  const batida = (s, x) => fP(s, [[x - 4, 46], [x + 4, 45], [x - 6, 44], [x + 6, 47], [x - 3, 42], [x + 5, 42]], "#ffe7a0");         // faíscas
  const FERRAMENTA = {
    picareta(q, f, P, B, manga) { const { s, t0 } = q, m = [[C + 6, t0 + 10], [C + 8, t0 + 5], [C + 9, t0 - 1], [C + 9, t0 + 5]][f], ang = [.95, .1, -1.05, -.2][f], c = cabo(s, m, ang, 5, 11, PAU), [x, y] = c.ponta;
      const p = k => [x + c.n[0] * k - c.d[0] * Math.abs(k) * .35, y + c.n[1] * k - c.d[1] * Math.abs(k) * .35]; fCurva(s, [p(-8), p(-3), p(3), p(8)], 1.6, 1.6, PRETO1); fCurva(s, [p(-7.5), p(-3), p(3), p(7.5)], 1.2, 1.2, ACO); fE(s, x, y, 1.7, 1.7, ACO);
      if (!f) batida(s, C + 14); braco(q, -1, [m[0] - c.d[0] * 4, m[1] - c.d[1] * 4], P, B, manga); braco(q, 1, m, P, B, manga); },
    marreta(q, f, P, B, manga) { const { s, t0 } = q, m = [[C + 6, t0 + 10], [C + 8, t0 + 5], [C + 9, t0 - 1], [C + 9, t0 + 5]][f], ang = [.85, .1, -1.05, -.2][f], c = cabo(s, m, ang, 5, 10, PAU), [x, y] = c.ponta, n = c.n;
      traco(s, [x - n[0] * 4, y - n[1] * 4], [x + n[0] * 4, y + n[1] * 4], 2.6, ACO); reta(s, [x - n[0] * 1, y - n[1] * 1], [x + n[0] * 1, y + n[1] * 1], 2.6, 2.6, VERM);
      if (!f) batida(s, C + 14); braco(q, -1, [m[0] - c.d[0] * 4, m[1] - c.d[1] * 4], P, B, manga); braco(q, 1, m, P, B, manga); },
    pa(q, f, P, B, manga) { const { s, t0 } = q, m = [[C + 8, t0 + 9], [C + 8, t0 + 9], [C + 8, t0 + 8], [C + 8, t0 + 8]][f], ang = [1.4, .75, -.15, .95][f], c = cabo(s, m, ang, 6, [10, 7, 6, 8][f], PAU), [x, y] = c.ponta, d = c.d;
      traco(s, [m[0] - d[0] * 6 - c.n[0] * 2, m[1] - d[1] * 6 - c.n[1] * 2], [m[0] - d[0] * 6 + c.n[0] * 2, m[1] - d[1] * 6 + c.n[1] * 2], .8, VERM);   // punho
      reta(s, [x, y], [x + d[0] * 5, y + d[1] * 5], 3.8, 2.2, PRETO1); reta(s, [x, y], [x + d[0] * 5, y + d[1] * 5], 2.9, 1.2, ACO);
      if (f === 1 || f === 2) { fE(s, x + d[0] * 2, y + d[1] * 2 - 3, 4, 2.6, PRETO1); fE(s, x + d[0] * 2, y + d[1] * 2 - 3, 3.2, 1.9, TERRA); } if (f === 2) fP(s, [[x + 3, y - 9], [x + 6, y - 7], [x - 1, y - 8], [x + 7, y - 11]], TERRA[1]);   // terra voando
      braco(q, -1, [m[0] - d[0] * 4.5, m[1] - d[1] * 4.5], P, B, manga); braco(q, 1, [m[0] + d[0] * 2, m[1] + d[1] * 2], P, B, manga); },
    britadeira(q, f, P, B, manga) { const { s, t0 } = q, j = [1, -1, 0, -1][f], y = t0 + 4 + j;                                       // treme no lugar
      reta(s, [C, 40 + j], [C, 48 + j], 2, 1, PRETO1); reta(s, [C, 39 + j], [C, 48 + j], 1.4, .6, ACO); caixa(s, C - 3, y + 1, C + 2, 40 + j, 1, AMAR); for (let yy = y + 5; yy < 39 + j; yy += 3) fP(s, [[C - 2, yy], [C - 1, yy], [C, yy], [C + 1, yy]], AMAR[2]);
      traco(s, [C - 7, y], [C + 7, y], 1, ["#4a4752", "#6f6b7a", "#2c2a33"]); if (f % 2 === 0) batida(s, C);
      braco(q, -1, [C - 6.5, y], P, B, manga); braco(q, 1, [C + 6.5, y], P, B, manga); },
    broca(q, f, P, B, manga) { const { s, t0 } = q, j = f % 2, y = t0 + 6 + j, y1 = Math.min(y + 8, 38);                             // furadeira gigante: a rosca gira
      for (let yy = y1; yy <= 49; yy++) { const w = 5.4 * (1 - (yy - y1) / (50 - y1)); for (let x = Math.floor(C - w - 1); x <= Math.ceil(C + w); x++) { const u = x + .5 - C; if (Math.abs(u) > w + 1) continue; sSet(s, x, yy, Math.abs(u) > w ? PRETO1[0] : ((x + yy * 2 + f * 2) % 8 + 8) % 8 < 3 ? ACO[2] : u < -w * .3 ? ACO[1] : ACO[0]); } }
      caixa(s, C - 5, y, C + 4, y1, 2, ["#2f8f83", "#5cc0b2", "#1d5f57"]); fP(s, [[C - 1, y + 3], [C, y + 3], [C - 1, y + 4], [C, y + 4]], "#ffd257"); traco(s, [C - 8, y + 2], [C - 5, y + 2], .9, ["#4a4752", "#6f6b7a", "#2c2a33"]); traco(s, [C + 5, y + 2], [C + 8, y + 2], .9, ["#4a4752", "#6f6b7a", "#2c2a33"]);
      if (f % 2 === 0) batida(s, C); braco(q, -1, [C - 8, y + 2], P, B, manga); braco(q, 1, [C + 8, y + 2], P, B, manga); },
    talhadeira(q, f, P, B, manga) { const { s, t0 } = q, y = t0 + 9 + (f ? 0 : 1);                                                    // talhadeira na esquerda, martelo na direita
      traco(s, [C - 2, y - 2], [C - 2, y + 8], 1.2, ACO); reta(s, [C - 2, y + 7], [C - 2, y + 10], 1.4, .5, ACO);
      const m = [[C + 6, y - 2], [C + 10, y - 3], [C + 11, y - 8], [C + 10, y - 3]][f], ang = [-2.75, -1.75, -1.1, -1.75][f], c = cabo(s, m, ang, 2, 7, PAU), [x, yy] = c.ponta, n = c.n;
      traco(s, [x - n[0] * 3, yy - n[1] * 3], [x + n[0] * 3, yy + n[1] * 3], 1.7, ["#5a6272", "#8b95a6", "#3c4250"]); if (!f) { fP(s, [[C - 5, y - 5], [C + 1, y - 7], [C - 6, y - 2], [C - 3, y - 8]], "#ffe7a0"); batida(s, C - 2); }
      braco(q, -1, [C - 3, y + 2], P, B, manga); braco(q, 1, m, P, B, manga); }
  };

  /* colarinho aberto com o "V" de pele, igual pra camisa social */
  const gola = (q, P, fundo) => { const { s, t0 } = q; fTri(s, [C - 4, t0 - 1], [C + 3, t0 - 1], [C - .5, t0 + fundo], P); };
  const abas = (q, cor) => { const { s, t0 } = q; fP(s, [[C - 6, t0], [C - 5, t0], [C - 5, t0 + 1], [C - 4, t0 + 1], [C - 4, t0 + 2], [C - 3, t0 + 2], [C + 5, t0], [C + 4, t0], [C + 4, t0 + 1], [C + 3, t0 + 1], [C + 3, t0 + 2], [C + 2, t0 + 2]], cor); };
  const botoes = (q, y0, cor) => { for (let y = y0; y < q.cintura; y += 3) sSet(q.s, C, y, cor); };
  const calota = (q, corte, rx = 11.2, ry = 11.2, cor = q.cor) => fE(q.s, C, q.cy - .2, rx, ry, cor, undefined, corte);   // o cabelo colado na cabeça
  const nucaLisa = (o, ate, cor) => fE(o.s, C, o.cabY, o.hr + .3, o.hr * .85 + .3, cor, undefined, (x, y) => y <= o.cabY + ate - (((x * 7) % 5) >> 1));
  const fios = (o, cor) => [[-7, -3], [-4, -6], [0, -7], [4, -5], [7, -1], [-5, 1], [-1, 0], [3, 2]].forEach(([dx, dy]) => so(o.s, [[C + dx, o.cabY + dy], [C + dx + (dx < 0 ? -1 : 1), o.cabY + dy + 1], [C + dx + (dx < 0 ? -1 : 1), o.cabY + dy + 2]], cor));

  /* cara: forma = [linha a partir do olho, meia-largura] até o queixo; olho (5 colunas, de E-2 pra baixo), sobr (6 colunas, de E-5 pra baixo) e boca (8 colunas) por letras:
     K cílio · W branco · H brilho · P pupila · I íris · L pálpebra · B sobrancelha · m boca · b lábio de baixo. O lado direito é o espelho do esquerdo. */
  const PEL = { gChris:["#dda47c", "#edbd97", "#c08560"], gMMT:["#e2b08a", "#f2c8a6", "#c48a64"], gKim:["#ecc09c", "#f8d6b8", "#d09a76"], gDudu:["#efbd9c", "#fbd6bd", "#d69a7a"], gAssis:["#e0b08e", "#f0c8aa", "#c08b6a"], gMatheus:["#e8bb98", "#f6d2b4", "#cc9674"] };
  const GENTE = {
    gChris:{ nome:"Chris", cava:"picareta", topo:8, pele:PEL.gChris, cara:{ iris:"#3a241b", labio:"#cf7d72", forma:[[-10, 9.8], [0, 10.3], [5, 9.9], [7, 8.1], [9, 5.1]], olho:[".....", "KKKKK", "WHPIW", "WIIIW"], sobr:[".BBBBB", "BBBBBB"], nariz:[[1, -1], [1, 0], [1, 1], [-2, 2], [-1, 2], [0, 2], [1, 2]], boca:["........", ".mmmmmm.", "..bbbb.."] },
      cabelo:["#3a2c28", "#5a463e", "#251b18"], blusa:ESCURO, calca:PRETO, tenis:BRANCO, manga:"curta",
      peito(q) { const { s, t0 } = q; gola(q, PEL.gChris, 5); abas(q, ESCURO[1]); botoes(q, t0 + 6, "#d9d0bc");
        fP(s, [[C - 3, t0], [C - 2, t0 + 1], [C - 2, t0 + 2], [C - 1, t0 + 3], [C, t0 + 2], [C + 1, t0 + 1], [C + 1, t0]], "#1a1412"); },      // cordão preto
      rosto(q) { const { s, E } = q; fP(s, [[C - 5, E + 6], [C - 4, E + 5], [C - 3, E + 5], [C - 2, E + 5], [C + 1, E + 5], [C + 2, E + 5], [C + 3, E + 5], [C + 4, E + 6], [C - 3, E + 4], [C - 2, E + 4], [C + 1, E + 4], [C + 2, E + 4]], this.cabelo[0]); },   // bigode
      penteado(q) { const { s, cy, E } = q, B = ["#2b2932", "#4c4957", "#1b191f"];                                                      // boné preto pra trás
        calota(q, (x, y) => y <= E - 5 || (Math.abs(x + .5 - C) > 8.7 && y <= E - 2), 11.4, 11.4, B);
        fE(s, C, E - 6.4, 4.8, 3.4, [this.pele[2], this.pele[0], this.pele[2]], undefined, (x, y) => y <= E - 7);                                                        // a abertura do ajuste
        for (let x = C - 11; x <= C + 10; x++) so(s, [[x, E - 4]], B[2]);
        fP(s, [[C - 6, E - 7], [C - 5, E - 7], [C - 6, E - 6], [C - 5, E - 6], [C - 6, E - 5], [C - 5, E - 5]], "#cfd3da"); },                                         // fivela
      nuca(o) { const { s, cabY, hr } = o, B = ["#2b2932", "#4c4957", "#1b191f"]; nucaLisa(o, 5, B);
        fR(s, C - 7, cabY + 3, C + 6, cabY + 6, 2, B); for (let x = C - 6; x <= C + 5; x++) so(s, [[x, cabY + 3]], B[1]); sSet(s, C, Math.round(cabY - hr * .8), B[1]); } },   // a aba, pra trás

    gMMT:{ nome:"MMT", cava:"britadeira", topo:5, pele:PEL.gMMT, cara:{ iris:"#33211a", labio:"#c9807a", forma:[[-10, 9.2], [0, 9.9], [5, 9.5], [7, 8.1], [9, 5.5]], olho:[".....", "KKKKK", ".HPIK"], sobr:["......", "BBBBB.", ".BBBBB"], nariz:[[1, 0], [1, 1], [1, 2], [-2, 3], [1, 3]], boca:[".......m", "..mmmmm.", "...bbb.."] },
      cabelo:PRETO, blusa:["#5a3f46", "#775760", "#3f2b31"], calca:PRETO, tenis:["#4a3428", "#6a4d3c", "#30211a"], manga:"dobrada",
      peito(q) { gola(q, PEL.gMMT, 5); abas(q, "#8a6670"); botoes(q, q.t0 + 6, "#2c1d22"); },
      penteado(q) { const { s, cy, E } = q; calota(q, (x, y) => y <= E - 7 || (Math.abs(x + .5 - C) > 8.2 && y <= E));
        fE(s, C + 2.5, cy - 8.2, 7.3, 3.4, PRETO); fE(s, C + 8, cy - 5, 3, 4.4, PRETO);                                                 // volume jogado pro lado
        mecha(s, C - 9, C - 3, E - 7, C - 5, E - 4, PRETO); mecha(s, C - 4, C + 2, E - 7, C - 1, E - 3, PRETO); mecha(s, C + 1, C + 9, E - 7, C + 5, E - 5, PRETO);   // franja repicada
        so(s, [[C - 5, cy - 9], [C - 4, cy - 10], [C, cy - 10], [C + 1, cy - 11], [C + 5, cy - 9], [C + 6, cy - 10], [C - 3, E - 7], [C + 2, E - 8]], PRETO[1]); },
      nuca(o) { nucaLisa(o, 7, PRETO); fios(o, PRETO[1]); } },

    gKim:{ nome:"Kim", cava:"pa", topo:3, pele:PEL.gKim, cara:{ iris:"#33231d", labio:"#d9958a", pintas:[[7, 5]], forma:[[-10, 9.8], [0, 10.2], [4, 9.9], [7, 8], [9, 3.8]], olho:[".....", "KKKKK", "KHPIW", ".III."], sobr:["......"], nariz:[[-2, 3], [-1, 4], [0, 4], [1, 3]], boca:["........", "..mmmm..", "...bb..."] },
      cabelo:["#24242e", "#474a5c", "#15151b"], blusa:["#2f323c", "#454a58", "#1f2128"], calca:PRETO, tenis:PRETO, manga:"curta",
      peito(q) { const { s, t0 } = q; for (let x = C - 7; x <= C + 7; x += 2) for (let y = t0 + 2; y < q.cintura; y++) so(s, [[x, y]], "#262932");   // camiseta canelada
        fE(s, C - .5, t0 - 1, 3.6, 1.6, PEL.gKim); },
      atras(q) { fE(q.s, C, q.cy + 3.5, 10.8, 8, this.cabelo); },                                                                       // comprido na nuca
      penteado(q) { const { s, cy, E } = q, H = this.cabelo; calota(q, (x, y) => y <= E - 6 || (Math.abs(x + .5 - C) > 8.5 && y <= E + 1), 11.8, 11.6);
        [[-12, -7, -10, 1], [-9, -3, -6, -2], [-5, 1, -3, -1], [-1, 5, 1, -3], [3, 9, 7, -2], [7, 12, 10, 1]].forEach(([a, b, p, y]) => mecha(s, C + a, C + b, E - 7, C + p, E + y, H));   // franjão
        so(s, [[C - 6, cy - 9], [C - 5, cy - 10], [C - 7, cy - 7], [C - 2, cy - 9], [C + 3, cy - 9], [C + 6, cy - 7], [C - 3, E - 5], [C + 4, E - 6], [C - 8, E - 4]], H[1]); },
      depois(q) { fP(q.s, [[C + 9, q.E + 1], [C + 10, q.E + 1], [C + 9, q.E + 2], [C + 10, q.E + 2], [C + 9, q.E + 3], [C + 9, q.E + 4]], "#ffffff"); },   // fone branco
      nuca(o) { const H = this.cabelo; fE(o.s, C, o.cabY + 5, 11, 7.6, [H[2], H[0], H[2]]); nucaLisa(o, 14, H); fios(o, H[1]); } },

    gDudu:{ nome:"Dudu", cava:"broca", topo:4, pele:PEL.gDudu, cara:{ iris:"#7a5238", labio:"#e08f86", forma:[[-10, 8.8], [0, 9.3], [4, 8.8], [7, 6], [10, 2.5]], olho:[".....", ".KKKK", "WHPIW", ".III."], sobr:["......", ".BB...", "..BBBB"], nariz:[[1, 0], [1, 1], [1, 2], [-1, 3], [0, 3], [1, 3]], boca:["......m.", "..mmmm..", "...bb..."] },
      cabelo:["#33292a", "#574848", "#201919"], blusa:["#33333a", "#4a4a54", "#232329"], calca:["#2a2a30", "#41414a", "#1c1c21"], tenis:BRANCO, manga:"curta", bermuda:true,
      peito(q) { const { s, t0 } = q; gola(q, PEL.gDudu, 3); abas(q, "#5a5a66"); botoes(q, t0 + 4, "#17171b");
        fP(s, [[C - 2, t0 + 1], [C - 1, t0 + 2], [C, t0 + 2], [C + 1, t0 + 1]], "#d8dce4");                                             // corrente prata
        fP(s, [[C - 6, t0 + 5], [C - 5, t0 + 5], [C - 3, t0 + 5], [C - 6, t0 + 7], [C - 4, t0 + 7], [C - 3, t0 + 7]], "#c9c6be"); },   // bordado do bolso
      mao(q, l, x, y) { if (l > 0) q.so(q.s, [[x - 1, y - 1], [x, y - 1], [x + 1, y - 1]], "#d8dce4"); },                                 // pulseira
      penteado(q) { const { s, cy, E } = q, H = this.cabelo; calota(q, (x, y) => y <= E - 7 || (Math.abs(x + .5 - C) > 8.8 && y <= E - 2));
        fE(s, C, cy - 7.2, 9.6, 4.2, H);                                                                                               // topo cheio, lado baixo
        [[-11, -6, -10, -13], [-6, -1, -4, -14], [0, 5, 3, -14], [5, 11, 9, -13]].forEach(([a, b, p, y]) => mecha(s, C + a, C + b, cy - 8, C + p, cy + y + 2, H));   // arrepiado
        [[-8, -3, -6], [-3, 2, 0], [2, 8, 6]].forEach(([a, b, p]) => mecha(s, C + a, C + b, E - 7, C + p, E - 5, H));
        so(s, [[C - 8, cy - 8], [C - 7, cy - 9], [C - 2, cy - 9], [C - 1, cy - 10], [C + 4, cy - 9], [C + 5, cy - 10], [C + 1, cy - 7], [C + 8, cy - 7]], H[1]); },
      nuca(o) { nucaLisa(o, 6, this.cabelo); fios(o, this.cabelo[1]); } },

    gAssis:{ nome:"Assis", cava:"marreta", topo:1, pele:PEL.gAssis, cara:{ iris:"#2f1c14", labio:"#dc8c80", pintas:[[6, 4], [7, 6]], forma:[[-10, 9], [0, 9.6], [5, 9], [7, 6.8], [10, 3.4]], olho:["LLLLL", "KKKKK", "KHPIW", ".III."], sobr:["......", ".BBBBB", "BB...."], nariz:[[1, -1], [1, 0], [1, 1], [1, 2], [-2, 3], [-1, 3], [0, 3], [1, 3]], boca:["...bb...", ".mmmmmm.", "..bbbb.."] },
      cabelo:["#241d1c", "#453836", "#161110"], blusa:["#a9abaf", "#c6c8cc", "#85878c"], calca:["#9fa1a5", "#bcbec2", "#7c7e83"], tenis:BRANCO, manga:"longa",
      peito(q) { const { s, t0, cintura } = q; fE(s, C - .5, t0 + .5, 6, 2.8, ["#8f9196", "#b4b6ba", "#74767b"]); fE(s, C - .5, t0 - .5, 4, 2, PEL.gAssis);   // capuz
        fP(s, [[C - 3, t0 + 3], [C - 3, t0 + 4], [C - 3, t0 + 5], [C - 3, t0 + 6], [C + 2, t0 + 3], [C + 2, t0 + 4], [C + 2, t0 + 5]], "#eeeef0");   // cordões
        for (let x = C - 4; x <= C + 3; x++) so(s, [[x, cintura - 4]], "#85878c"); so(s, [[C - 5, cintura - 3], [C - 6, cintura - 2], [C + 4, cintura - 3], [C + 5, cintura - 2]], "#85878c"); },   // bolso canguru
      penteado(q) { const { s, cy, E } = q, H = this.cabelo; calota(q, (x, y) => y <= E - 7 || (Math.abs(x + .5 - C) > 8.7 && y <= E - 1), 10.7, 11);
        fE(s, C, cy - 6.5, 9.2, 4, H); [[-11, -5, -9], [-6, 0, -4], [-1, 5, 2], [4, 11, 8]].forEach(([a, b, p], i) => mecha(s, C + a, C + b, cy - 8, C + p, cy - 11 - (i === 1 || i === 2 ? 1 : 0), H));   // curtinho espetado
        [[-9, -5, -7], [-5, -1, -3], [0, 4, 1], [4, 8, 6]].forEach(([a, b, p], i) => mecha(s, C + a, C + b, E - 7, C + p, E - 5 - (i % 2), H));
        so(s, [[C - 7, cy - 8], [C - 3, cy - 9], [C + 1, cy - 9], [C + 5, cy - 8], [C - 5, cy - 6], [C + 3, cy - 6]], H[1]); },
      nuca(o) { nucaLisa(o, 6, this.cabelo); fios(o, this.cabelo[1]); } },

    gMatheus:{ nome:"Matheus", cava:"talhadeira", topo:2, pele:PEL.gMatheus, cara:{ iris:"#33221c", labio:"#d28e82", forma:[[-10, 10], [0, 10.9], [5, 11], [7, 9.3], [9, 6]], olho:[".....", "KKKK.", "WHPI.", ".II.."], sobr:["BBBBBB", "BBBBBB"], nariz:[[-2, 3], [-1, 4], [0, 4], [1, 3]], boca:["m......m", ".mmmmmm.", "...bb..."] },
      cabelo:["#26242c", "#46434f", "#17151b"], blusa:["#34353f", "#4b4d5a", "#23242b"], calca:["#4d6a8c", "#6d8cb0", "#364c67"], tenis:PRETO, manga:"longa",
      peito(q) { const { s, t0, cintura } = q; fTri(s, [C - 5, t0 - 1], [C + 4, t0 - 1], [C - .5, t0 + 9], ["#dfe6ee", "#f6f9fc", "#b9c4d0"]);      // camisa clara
        for (let y = t0; y <= t0 + 8; y++) { const w = y < t0 + 2 ? 1 : y < t0 + 7 ? 1.6 : .8; for (let x = Math.round(C - .5 - w); x <= C - .5 + w; x++) sSet(s, x, y, (x + y) % 5 < 2 ? "#d4d0cc" : (x + y) % 5 === 2 ? "#8d8790" : "#2a2830"); }   // gravata listrada
        for (let k = 0; k <= 8; k++) so(s, [[C - 6 + Math.round(k * .55), t0 + k], [C + 5 - Math.round(k * .55), t0 + k]], "#5d5f6e");              // lapela
        sSet(s, C, t0 + 10, "#15151a"); if (t0 + 13 < cintura) sSet(s, C, t0 + 13, "#15151a"); },
      mao(q, l, x, y) { q.so(q.s, [[x - 1, y], [x, y], [x + 1, y]], "#dfe6ee"); },                                                          // punho da camisa
      rosto(q, ocupado) { if (ocupado) return; const { s, E } = q, A = "#6b5a55";                                                        // óculos retangulares de aro fino
        [C - 9, C + 2].forEach(x => { for (let k = 1; k < 6; k++) fP(s, [[x + k, E - 2], [x + k, E + 3]], A); for (let y = E - 1; y <= E + 2; y++) fP(s, [[x, y], [x + 6, y]], A); });
        fP(s, [[C - 2, E - 1], [C - 1, E - 1], [C, E - 1], [C + 1, E - 1]], A); },
      penteado(q) { const { s, cy, E } = q, H = this.cabelo; calota(q, (x, y) => y <= E - 7 || (Math.abs(x + .5 - C) > 8.5 && y <= E));
        fE(s, C - 1, cy - 7.8, 9, 3.4, H); fE(s, C - 8, cy - 4.5, 3, 4.4, H); mecha(s, C - 10, C + 3, E - 7, C - 8, E - 4, H); mecha(s, C + 4, C + 10, E - 7, C + 9, E - 5, H);   // penteado de lado
        so(s, [[C - 6, cy - 8], [C - 5, cy - 9], [C - 4, cy - 9], [C - 1, cy - 9], [C + 4, cy - 10], [C + 4, cy - 9], [C + 5, cy - 8]], H[1]); },
      nuca(o) { nucaLisa(o, 7, this.cabelo); fios(o, this.cabelo[1]); } }
  };

  const lista = GRUPOS.find(g => g[0] === "bicho")[1];
  Object.keys(GENTE).forEach(id => { const G = GENTE[id], F = G.blusa;
    PAL8[id] = [F, G.pele, G.pele, G.pele];
    FINO[id] = (s, pose, _, uso) => pessoa(s, pose, G, uso);
    BICHO[id] = { fino:id, cava:G.cava };
    // de costas, cavando: tronco e braços na cor da blusa, mãos de pele; aqui entram a calça, o tênis, o antebraço e o cabelo
    MERG[id] = { p:id, f:0, m:1, bw:8, hr:7.6, cauda:"", ore:"", est:"crawl", semCapacete:1,
      atras8(s, o) { s.p.fill(null);   /* apaga os pés de bicho */ const vai = [1, 0, -1, 0, 0, 0][o.f]; [[C - 7, vai > 0 ? 2 : 0], [C + 2, vai < 0 ? 2 : 0]].forEach(([x, d]) => { fR(s, x, 38, x + 4, 44 + d, 1, G.calca); if (G.bermuda) fR(s, x + 1, 43 + d, x + 3, 44 + d, 0, G.pele); fR(s, x, 45 + d, x + 4, 47 + d, 1, G.tenis); }); },
      cab8(s, o) { const antes = s.p.slice(), hy = Math.round(o.cabY - o.hr * .85 - 7); [-1, 1].forEach(l => fE(s, C + l * (o.hr + .4), o.cabY + 1, 1.8, 2.4, G.pele)); fE(s, C, o.cabY, o.hr, o.hr * .85, G.pele); G.nuca(o = { ...o, s });
        if (o.ch && o.ch !== "capacete") for (let y = 0; y < hy + 8; y++) for (let x = 0; x < FW; x++) s.p[y * FW + x] = antes[y * FW + x]; } };
    if (!lista.some(x => x[0] === id)) lista.push([id, 0]);
    S.itens[id] = 1;                                                                                                                       // de graça pra todo mundo
    STR.pt.v6Itens[id] = STR.en.v6Itens[id] = G.nome; });
};
