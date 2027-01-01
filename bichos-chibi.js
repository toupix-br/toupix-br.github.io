/* 30/11b (pedido do Mateus): OS 15 BICHOS NO ESTILO CHIBI
   "cute cartoon mole, adorable chibi style, soft rounded shapes, cute expressive eyes, friendly smiling face,
    small friendly round glasses and a tiny yellow construction hat" — isso para todos os bichos.

   Como funciona: o index.html chama TOUPIX_CHIBI(...) logo depois de montar os desenhos antigos (procure por "30/11b" no V6).
   Aqui os 15 desenhos de pé (parado, piscando e o passo de andar/cavar) são trocados por versões de frente, com cabeção,
   olhos grandes com brilho, bochecha rosada e sorriso. Todos saem do mesmo molde (função chibi), então ficam com a mesma cara de família;
   cada espécie só diz o que é dela: orelha, focinho, rabo, manchas e cores.
   Os encaixes (chapéu, olhos, nariz, boca, pescoço, peito, costas) continuam os mesmos nomes: chapéu, roupa e acessório da loja seguem servindo.
   O desenho de cavar visto de costas (MERG) não muda.
   Sem este arquivo o jogo usa os desenhos de antes. Para desligar sem apagar: window.TOUPIX_CHIBI_OFF = true antes deste script. */
window.TOUPIX_CHIBI = function (K) {
  if (window.TOUPIX_CHIBI_OFF) return;
  const { FINO, PAL8, ROSTO8, GRUPOS, S, fE, fR, fTri, fCurva, fP, sSet, sGet, FW } = K, C = 26;
  const OLHO = "#1f1715", BRILHO = "#ffffff", BOCA = "#3a2018";
  const ROSA = ["#f29aa6", "#ffc2c9", "#d97786"], CREME = ["#f2e2cc", "#fff4e4", "#d4bf9f"], GARRA = "#fff6ee";
  const so = (s, pts, cor) => pts.forEach(([x, y]) => { if (sGet(s, x, y)) sSet(s, x, y, cor); });

  /* ---------- peças do rosto (iguais para todos) ----------
     O olho é grande (5 x 6, com as quinas arredondadas) e tem brilho. O encaixe "olhos" é [x, y]: o olho ocupa as colunas x-1..x+3 e as linhas y-2..y+3. */
  // 30/11c (ele achou fofinho demais): olho menor (3 x 4), um brilho só, sem bochecha rosa, sorriso de canto, corpo mais largo
  const FORMA = [[0, -1], [1, -1], [2, -1], [0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]];
  const ARCO = [[0, 1], [1, 1], [2, 1]];                                                            // olho fechado e feliz
  const pinta = (s, x, y, pts, cor) => fP(s, pts.map(([a, b]) => [x + a, y + b]), cor);
  function olho(s, x, y, pose, cor = OLHO) { if (s.hd) return HD8.mudo(s, ["O", x, y, pose, cor], () => olho(s, x, y, pose, cor));
    if (pose === "blink") return pinta(s, x, y, ARCO, cor);
    pinta(s, x, y, FORMA, cor); sSet(s, x, y - 1, BRILHO);   // brilho grande em cima, reflexo pequeno embaixo
  }
  // olho de quem tem máscara escura em volta (texugo, panda): o que aparece é o brilho; piscando, um arco claro
  function olhoClaro(s, x, y, pose) { if (s.hd) return HD8.mudo(s, ["O", x, y, pose, OLHO, 1], () => olhoClaro(s, x, y, pose));
    if (pose === "blink") return pinta(s, x, y, ARCO, "#d8d8e2");
    pinta(s, x, y, FORMA, "#0c0b10"); sSet(s, x, y - 1, BRILHO); sSet(s, x + 1, y - 1, "#b9b6cc");
  }
  const bochechas = (s, y, cor, dx) => so(s, [[C - dx - 1, y], [C - dx, y], [C - dx - 1, y + 1], [C - dx, y + 1], [C + dx - 1, y], [C + dx, y], [C + dx - 1, y + 1], [C + dx, y + 1]], cor);
  const sorriso = (s, y = 29, cor = BOCA) => s.hd ? HD8.mudo(s, ["B", y, cor], () => sorriso(s, y, cor)) : fP(s, [[C - 2, y + 1], [C - 1, y + 1], [C, y + 1], [C + 1, y], [C + 2, y - 1]], cor);   // sorriso de canto

  /* ---------- o molde: corpo pequeno, cabeção, braços e pés curtos ----------
     o = { F: pelo, B: barriga, N: patas, cab:{rx, ry, cy}, bw: meia-largura do corpo,
           atras(): rabo e o que fica atrás; corpo(): manchas do corpo; maos(andando, ax, yE, yD): mãos e garras;
           cara(pose): focinho e marcas; olho: função do olho; ex/ey: onde ficam os olhos; boca: y do sorriso (ou função);
           bochecha: cor (ou false); sobre(): o que passa na frente do chapéu; depois(): o que vai por cima do contorno }
     "dig" é o passo: um braço sobe, o outro desce e um pé levanta (o jogo alterna com o parado pra andar e pra cavar). */
  function chibi(s, pose, o) {
    const F = o.F, N = o.N || F, cab = o.cab || {}, rx = cab.rx || 14, ry = cab.ry || 12, cy = cab.cy || 22.5, bw = o.bw || 9.5, and = pose === "dig";
    const ey = o.ey || 21, pe = o.pe || N, br = o.braco || F, ax = bw + 1.8;
    if (o.atras) o.atras(and);
    fE(s, C - 5.5, 47, 4.6, 2.2, pe); fE(s, C + 5.5, and ? 46.2 : 47, 4.6, 2.2, pe);                                          // pés
    fE(s, C, 39.6, bw + 1.3, 8.6, F, 1); if (o.B) fE(s, C, 41, bw - 2.6, 6.4, o.B, 1);                                    // corpo e barriga (a roupa pinta aqui)
    if (o.corpo) o.corpo(and);
    const yE = and ? 35.4 : 38.4, yD = and ? 40 : 38.4;                                                             // braços
    fE(s, C - ax, yE, 2.8, 3.7, br); fE(s, C + ax, yD, 2.8, 3.7, br);
    if (o.maos) o.maos(and, ax, yE, yD);
    fE(s, C, cy, rx, ry, F);                                                                                       // cabeção
    if (o.cara) o.cara(pose);
    const olhos = o.olhos || [[C - 8, ey], [C + 5, ey]];
    if (!o.semOlhos) olhos.forEach(([x, y]) => (o.olho || olho)(s, x, y, pose));
    if (window.TOUPIX_BOCHECHA && o.bochecha !== false) bochechas(s, o.by || ey + 5, o.bochecha || ROSA[0], o.bx || 11);
    if (o.boca !== false) (typeof o.boca === "function" ? o.boca(pose) : sorriso(s, o.boca || 29, o.corBoca || BOCA));
    return { frente: 1, chapeu: [C - 15, o.hy == null ? 1 : o.hy], olhos, nariz: o.nz || [C - 1, 26], boca: [C - 1, (typeof o.boca === "number" ? o.boca : 29)],
      pescoco: [33, C - 9, C + 9], peito: [C, 37], costas: [C - 16, 31], semMochila: o.semMochila, sobre: o.sobre, depois: o.depois };
  }

  const antiga = FINO.toupeira, PAL_ANTIGA = PAL8.toupm;   // o desenho e o marrom de antes (para a "toupeira antiga" da sala secreta)
  /* ---------- cores novas ---------- */
  // toupeira marrom: marrom quente de terra (era o marrom escuro da toupeira antiga)
  PAL8.toupm = [["#7a4f3a", "#99694f", "#573525"], ["#8c6049", "#a87a61", "#6b4534"], ["#f0a898", "#ffc9bb", "#c97f70"]];
  // capacete padrão mais amarelo (era laranja): "tiny yellow construction hat"
  try { MCOL.a = "#ffc533"; MCOL.b = "#ffe27a"; MCOL.d = "#c98a16"; } catch (e) {}

  /* ---------- as 15 espécies ---------- */
  const mao = (s, x, y, pal, garras) => { fE(s, x, y + 2.6, 3, 2.5, pal); if (garras) fP(s, [[x - 2, y + 5], [x, y + 5], [x + 2, y + 5]].map(([a, b]) => [Math.round(a), Math.round(b)]), GARRA); };
  const PRETO = ["#1a1210", "#3a302c", "#0d0b0a"];

  function toupeira(s, pose, pal) { const [F, B, N] = pal;
    return chibi(s, pose, { F, B, N, pe: N,
      atras() { fE(s, C + 10.5, 45, 2.2, 1.6, F); },                                                              // rabinho
      maos(and, ax, yE, yD) { mao(s, C - ax - .4, yE, N, 1); mao(s, C + ax + .4, yD, N, 1); },                     // mãozonas rosa de cavar, com garras
      cara() { fE(s, C, 29.4, 6.6, 4.3, CREME); fE(s, C, 26.6, 2.7, 2, N); fP(s, [[C - 2, 26], [C - 1, 25]], N[1]); },   // focinho creme e o nariz rosa na ponta
      boca: 30, depois() { fP(s, [[C - 10, 30], [C - 11, 31], [C + 9, 30], [C + 10, 31]], "#efe4d4"); } }); }       // bigodinhos

  const NOVOS = {
    toupeira(s, pose, pal = PAL8.toup) { return toupeira(s, pose, pal); },
    toupmarrom(s, pose) { return window.TOUPIX_ANTIGA && antiga ? antiga.call(FINO, s, pose, PAL_ANTIGA) : toupeira(s, pose, PAL8.toupm); },   // a sala secreta da Masmorra mostra a toupeira de antes

    tatu(s, pose) { const [Cc, H, D, N] = PAL8.tatu;
      return chibi(s, pose, { F: Cc, B: H, N, pe: N, braco: H,
        atras() { fCurva(s, [[C + 8, 44], [C + 13, 46], [C + 17, 46], [C + 20, 43]], 2.2, .9, D); for (let x = C + 12; x <= C + 19; x += 2) so(s, [[x, 46], [x, 47]], D[2]);   // rabo fino, com anéis
          fE(s, C, 40.5, 14.6, 9.8, D); for (let y = 33; y <= 49; y += 3) for (let x = C - 15; x <= C + 15; x++) so(s, [[x, y]], D[2]);   // 20/12: a carapaça em faixas aparece dos lados do corpo
          for (let y = 34; y <= 48; y += 3) for (let x = C - 14 + (y % 2); x <= C + 14; x += 3) so(s, [[x, y]], Cc[0]); },
        corpo() { for (let y = 31; y <= 49; y++) for (let x = C - 12; x <= C + 12; x++) if (s.t[y * FW + x] === 1 && Math.abs(x + .5 - C) > 5.5) sSet(s, x, y, y % 3 === 0 ? D[2] : (x + y) % 4 ? D[0] : D[1]); },   // 20/12: a carapaça cobre os lados do corpo, em faixas   // cintas do casco
        maos(and, ax, yE, yD) { mao(s, C - ax, yE, N, 1); mao(s, C + ax, yD, N, 1); },
        cara() { fE(s, C, 22.5, 14, 12, H);                                                                        // rosto claro
          fE(s, C, 15.5, 13, 6.5, Cc, undefined, (x, y) => y <= 17); for (let x = C - 10; x <= C + 9; x += 3) so(s, [[x, 14], [x + 1, 16]], D[0]);   // placa do casco na testa
          fE(s, C, 28.6, 5, 4.4, [H[1], H[1], H[0]]); fE(s, C, 26.6, 2.2, 1.6, N); },                                // focinho comprido e o nariz
        boca: 30,
        sobre() { [-1, 1].forEach(l => { fE(s, C + l * 11.5, 11, 2.3, 4.8, N); fE(s, C + l * 11.5, 11.6, 1, 3, [N[2], N[2], N[2]]); }); } }); },   // orelhas em pé

    coelho(s, pose) { const [F, W, N] = PAL8.coel;
      return chibi(s, pose, { F, B: W, N: F, pe: W,
        atras() { fE(s, C + 10.5, 44.5, 3, 3, W); },                                                              // pompom
        cara() { fE(s, C - 3.6, 29.4, 4.2, 3.4, W); fE(s, C + 3.6, 29.4, 4.2, 3.4, W); fE(s, C, 26.6, 1.9, 1.4, N); },   // bochechas fofas e nariz rosa
        boca(p) { fP(s, [[C - 1, 28], [C, 28]], BOCA); if (p !== "blink") fP(s, [[C - 1, 29], [C, 29], [C - 1, 30], [C, 30]], "#ffffff"); },   // dentões
        bochecha: ROSA[1],
        sobre() { [-1, 1].forEach(l => { fR(s, C + l * 9 - 2, 0, C + l * 9 + 2, 14, 2, F); fR(s, C + l * 9 - 1, 2, C + l * 9 + 1, 12, 1, N); }); } }); },   // orelhonas (passam na frente do chapéu)

    raposa(s, pose) { const [F, W, Kk] = PAL8.rapo;
      return chibi(s, pose, { F, B: W, N: Kk, pe: Kk,
        atras() { fCurva(s, [[C + 7, 45], [C + 16, 47], [C + 21, 40], [C + 18, 32]], 3.6, 4.4, F); fE(s, C + 18, 31, 3.6, 3.6, W); },   // rabão com a ponta branca
        maos(and, ax, yE, yD) { fE(s, C - ax, yE + 2.4, 2.6, 2.2, Kk); fE(s, C + ax, yD + 2.4, 2.6, 2.2, Kk); },     // luvas pretas
        cara() { fE(s, C, 30.4, 9.5, 4.6, W); fTri(s, [C - 15, 26], [C - 8, 27], [C - 9, 33], W); fTri(s, [C + 14, 26], [C + 8, 27], [C + 9, 33], W);   // máscara branca e os tufos da bochecha
          fE(s, C, 26.8, 2, 1.5, Kk); },
        boca: 29,
        sobre() { [-1, 1].forEach(l => { fTri(s, [C + l * 5, 13], [C + l * 13, 15], [C + l * 12, 2], F); fTri(s, [C + l * 8, 12], [C + l * 11, 13], [C + l * 11, 6], W); fP(s, [[C + l * 12 - (l > 0 ? 0 : 1), 2], [C + l * 12 - (l > 0 ? 0 : 1), 3]], Kk[0]); }); } }); },   // orelhas pontudas com a ponta escura

    texugo(s, pose) { const [G, W, Kk] = PAL8.texu;
      return chibi(s, pose, { F: G, B: Kk, N: Kk, pe: Kk, braco: Kk, olho: olhoClaro,
        atras() { fE(s, C + 10.5, 45, 3, 2.2, G); },
        cara() { fE(s, C, 22.5, 14, 12, W);                                                                        // cabeça branca
          [-1, 1].forEach(l => fCurva(s, [[C + l * 5, 12], [C + l * 6.5, 18], [C + l * 6.5, 24], [C + l * 10, 32]], 3.2, 3.4, Kk));   // as duas listras pretas que passam pelos olhos
          fE(s, C, 27, 2.3, 1.7, Kk); },
        boca: 29, bochecha: false,
        sobre() { [-1, 1].forEach(l => { fE(s, C + l * 12, 13, 2.8, 2.8, Kk); fE(s, C + l * 12, 13.4, 1.2, 1.2, W); }); } }); },

    pinguim(s, pose) { const [Kk, W, O] = PAL8.ping;
      return chibi(s, pose, { F: Kk, N: O, pe: O, bw: 9.8,
        corpo() { fE(s, C, 40.6, 7.4, 7, W, 1); },                                                                // barrigão branco
        maos(and, ax, yE, yD) { fE(s, C - ax - .6, yE + 1.6, 2.4, 4.6, [Kk[1], Kk[1], Kk[0]]); fE(s, C + ax + .6, yD + 1.6, 2.4, 4.6, [Kk[1], Kk[1], Kk[0]]); },   // nadadeiras
        cara() { fE(s, C - 6, 22.6, 6.4, 6.8, W); fE(s, C + 6, 22.6, 6.4, 6.8, W); fE(s, C, 29, 8, 4.6, W);           // rosto branco em formato de coração
          fE(s, C, 27.6, 3, 2, O); fP(s, [[C - 2, 27], [C - 1, 26]], O[1]); },                                        // bico
        boca: false, by: 28, bx: 11 }); },

    capivara(s, pose) { const [F, B, D] = PAL8.capi;
      return chibi(s, pose, { F, B, N: D, pe: D, ey: 19, olhos: [[C - 9, 19], [C + 6, 19]],
        cara() { fR(s, C - 13, 17, C + 12, 34, 7, F);                                                                // cabeça mais quadrada (a marca da capivara)
          fR(s, C - 9, 24, C + 8, 34, 4, B); fR(s, C - 4, 24, C + 3, 27, 1, D); fP(s, [[C - 3, 26], [C + 2, 26]], D[2]); },   // focinhão claro e largo, narigão em cima
        boca(p) { fP(s, [[C - 3, 30], [C - 2, 31], [C - 1, 31], [C, 31], [C + 1, 31], [C + 2, 30]], BOCA); fP(s, [[C - 1, 28], [C - 1, 29]], D[0]); }, by: 23, bx: 13,
        sobre() { [-1, 1].forEach(l => { fE(s, C + l * 11, 12.5, 2.2, 2.2, D); fE(s, C + l * 11, 12.8, .9, .9, F); }); } }); },   // orelhinhas

    gato(s, pose) { const [F, W, Kk] = PAL8.gato;
      return chibi(s, pose, { F, B: W, N: W, pe: W,
        atras() { fCurva(s, [[C + 7, 45], [C + 17, 48], [C + 20, 38], [C + 16, 30]], 2.4, 1.7, F); fE(s, C + 16, 29.5, 1.8, 1.8, W); },   // rabo levantado, ponta clara
        cara() { so(s, [[C - 1, 14], [C, 14], [C - 1, 15], [C, 15], [C - 5, 14], [C - 5, 15], [C + 4, 14], [C + 4, 15], [C - 1, 16], [C, 16]], F[2]);   // listras na testa
          so(s, [[C - 14, 22], [C - 13, 22], [C - 14, 25], [C - 13, 25], [C + 12, 22], [C + 13, 22], [C + 12, 25], [C + 13, 25]], F[2]);   // listras do lado
          fE(s, C, 29.4, 5.6, 3.6, W); fP(s, [[C - 1, 27], [C, 27]], Kk[0]); fP(s, [[C - 2, 26], [C - 1, 26], [C, 26], [C + 1, 26]], Kk[0]); sSet(s, C - 1, 26, Kk[1]); },   // focinho claro e nariz rosa
        boca(p) { fP(s, [[C - 3, 29], [C - 2, 30], [C - 1, 29], [C, 29], [C + 1, 30], [C + 2, 29]], BOCA); },       // boquinha de gato ("w")
        sobre() { [-1, 1].forEach(l => { fTri(s, [C + l * 5, 13], [C + l * 13, 16], [C + l * 12, 4], F); fTri(s, [C + l * 8, 12], [C + l * 11, 14], [C + l * 11, 8], Kk); }); },
        depois() { fP(s, [[C - 16, 27], [C - 15, 27], [C - 14, 28], [C - 16, 30], [C - 15, 29], [C + 13, 28], [C + 14, 27], [C + 15, 27], [C + 14, 29], [C + 15, 30]], "#fff6e6"); } }); },   // bigodes

    caramelo(s, pose) { const [F, B, E, V] = PAL8.cara;
      return chibi(s, pose, { F, B, N: B, pe: B,
        atras() { fCurva(s, [[C + 8, 43], [C + 15, 43], [C + 19, 37], [C + 17, 31]], 2.2, 1.4, F); },               // rabo abanando pra cima
        cara(p) { fE(s, C, 29.4, 6.6, 4.3, B); fR(s, C - 2, 25, C + 1, 27, 1, PRETO); sSet(s, C - 1, 25, "#8a807a");   // focinho claro e narigão preto
          [-1, 1].forEach(l => fE(s, C + l * 13.5, 21.5, 3.2, 7.6, E)); },                                           // orelhas caídas
        boca(p) { fP(s, [[C - 3, 29], [C - 2, 30], [C - 1, 30], [C, 30], [C + 1, 30], [C + 2, 29]], BOCA); if (p !== "blink") fP(s, [[C - 1, 31], [C, 31], [C - 1, 32], [C, 32]], "#f0647a"); },   // língua de fora
        corpo() { for (let x = C - 7; x <= C + 7; x++) so(s, [[x, 34], [x, 35]], V[0]); so(s, [[C - 1, 36], [C, 36], [C - 1, 37], [C, 37]], "#ffd257"); } }); },   // coleira vermelha com medalha

    sapo(s, pose) { const [F, B, O] = PAL8.sapo, VERDE = "#1a3d12";
      return chibi(s, pose, { F, B, N: [F[1], F[1], F[0]], pe: [F[1], F[1], F[0]], cab: { rx: 14.5, ry: 10.5, cy: 24.5 }, semOlhos: 1, olhos: [[C - 9, 15], [C + 6, 15]], hy: 3,
        atras() { fE(s, C - 11, 44, 5.4, 4.6, F); fE(s, C + 11, 44, 5.4, 4.6, F); },                                // coxas dobradas
        cara() { so(s, [[C - 2, 24], [C + 1, 24]], F[2]); },                                                         // narinas
        boca(p) { for (let x = C - 9; x <= C + 8; x++) sSet(s, x, 30, VERDE); fP(s, [[C - 10, 29], [C + 9, 29], [C - 11, 28], [C + 10, 28]], VERDE); },   // bocão sorrindo
        by: 26, bx: 12,
        sobre() { [-1, 1].forEach(l => { const cx = C + l * 7.5; fE(s, cx, 15.5, 5.6, 5.6, F); fE(s, cx, 15.5, 4.2, 4.4, O); olho(s, Math.round(cx - 1.5), 15, pose); }); } }); },   // olhões em cima da cabeça

    coruja(s, pose) { const [F, B, G, D, L] = PAL8.coru, DISCO = [F[1], "#c2a57c", F[0]];
      return chibi(s, pose, { F, B, N: L, pe: L, braco: D, semOlhos: 1, bochecha: false, ey: 22,
        corpo() { for (let y = 37; y <= 45; y += 3) for (let x = C - 5 + ((y / 3 | 0) % 2) * 2; x <= C + 4; x += 4) so(s, [[x, y], [x + 1, y + 1], [x + 2, y]], "#b89a6a"); },   // penas em "V"
        maos(and, ax, yE, yD) { fE(s, C - ax - .6, yE + 1.4, 2.8, 5, D); fE(s, C + ax + .6, yD + 1.4, 2.8, 5, D); },   // asas
        cara(p) { [[C - 8, -1], [C + 5, 1]].forEach(([x, l]) => { fE(s, x + 1.5, 22.5, 7, 7.4, DISCO); fE(s, x + 1.5, 22.5, 4.6, 5, G);          // disco do rosto, olhão amarelo
            olho(s, x, 22, p); });
          fTri(s, [C - 2, 27], [C + 1, 27], [C, 31], L); },                                                          // bico
        boca: false,
        sobre() { [-1, 1].forEach(l => fTri(s, [C + l * 6, 13], [C + l * 14, 16], [C + l * 13, 5], D)); } }); },     // tufos

    jabuti(s, pose) { const [C0, P, Y, M] = PAL8.jabu;
      return chibi(s, pose, { F: P, N: P, pe: P, braco: P, semMochila: 1,
        atras() { fE(s, C, 39.6, 13.6, 10, C0); for (let y = 30; y <= 49; y++) for (let x = C - 14; x <= C + 14; x++) { const dx = (x + .5 - C) / 13.6, dy = (y + .5 - 39.6) / 10, d = dx * dx + dy * dy; if (d <= 1 && d > .74 && sGet(s, x, y)) sSet(s, x, y, M[0]); }   // casco aparecendo dos lados, com a aba mais clara
          [[-12, 36], [-11, 41], [-12, 45], [11, 36], [10, 41], [11, 45]].forEach(([dx, y]) => so(s, [[C + dx, y]], C0[2])); },
        corpo() { fE(s, C, 40.4, 7.6, 7, Y, 1); for (let x = C - 6; x <= C + 5; x++) so(s, [[x, 39], [x, 43]], Y[2]); for (let y = 34; y <= 46; y++) so(s, [[C - 1, y]], Y[2]); },   // barriga em placas
        cara() { so(s, [[C - 2, 26], [C + 1, 26]], P[2]); },
        boca: 29 }); },

    panda(s, pose) { const [W, Kk] = PAL8.pand;
      return chibi(s, pose, { F: W, N: Kk, pe: Kk, braco: Kk, olho: olhoClaro, bw: 10,
        corpo() { for (let y = 31; y <= 35; y++) for (let x = C - 10; x <= C + 10; x++) if (s.t[y * FW + x] === 1) sSet(s, x, y, Kk[0]); },   // faixa preta dos ombros
        cara() { [-1, 1].forEach(l => { fE(s, C + l * 6.5, 21.6, 4.6, 5.6, Kk); fE(s, C + l * 8, 24.6, 3, 3, Kk); });   // manchas dos olhos (inclinadas)
          fE(s, C, 27, 2.2, 1.5, Kk); },
        boca: 29, bx: 12, by: 28,
        sobre() { [-1, 1].forEach(l => fE(s, C + l * 12, 11.6, 3.8, 3.8, Kk)); } }); },

    dino(s, pose) { const [F, B, O, D] = PAL8.dino;
      return chibi(s, pose, { F, B, N: F, pe: D,
        atras() { fCurva(s, [[C + 6, 44], [C + 13, 47], [C + 19, 45], [C + 23, 40]], 4.2, 1.2, F);                  // cauda grossa
          [[C + 12, 41], [C + 16, 40], [C + 20, 38]].forEach(([x, y]) => fTri(s, [x - 2, y + 3], [x, y], [x + 2, y + 3], O)); },   // espinhos na cauda
        maos(and, ax, yE, yD) { fP(s, [[C - ax - 2, yE + 4], [C - ax, yE + 4], [C + ax, yD + 4], [C + ax + 2, yD + 4]].map(([a, b]) => [Math.round(a), Math.round(b)]), GARRA); },
        cara() { fE(s, C, 29.6, 9, 4.6, [F[1], F[1], F[0]]); so(s, [[C - 3, 27], [C + 2, 27]], D[2]); },               // focinho e narinas
        boca(p) { fP(s, [[C - 5, 30], [C - 4, 31], [C - 3, 31], [C - 2, 31], [C - 1, 31], [C, 31], [C + 1, 31], [C + 2, 31], [C + 3, 31], [C + 4, 30]], "#123d22"); fP(s, [[C - 4, 32], [C + 3, 32]], "#ffffff"); },   // sorrisão com dois dentinhos
        depois() { fP(s, [[C - 12, 16], [C - 13, 19], [C + 11, 16], [C + 12, 19]], D[2]); } }); }                      // pintinhas escuras do lado da cabeça
  };
  Object.keys(NOVOS).forEach(k => { if (FINO[k]) FINO[k] = NOVOS[k]; });

  /* ---------- 18/12 (pedido do quito): BICHOS MÁGICOS — unicórnio e dragão ----------
     Mesmo molde chibi dos outros. O efeito especial ao cavar (arco-íris / fogo) fica em js/bichos-rastro.js. */
  try {
    const RB = [["#ff6b8b", "#ff9ab0", "#d94a6a"], ["#ffb347", "#ffd08a", "#d98a1c"], ["#ffe066", "#fff2a8", "#d9b42a"], ["#7ee08a", "#b0f2b8", "#4fb85e"], ["#6ec6ff", "#a8dcff", "#3f94d9"], ["#b38cff", "#d2b8ff", "#8660d9"]];
    PAL8.unic = [["#f7f4fb", "#ffffff", "#d6cce6"], ["#fbe3ec", "#fff2f7", "#e0b8c8"], ["#c9b2ff", "#e0d2ff", "#9a80d9"], ["#ffc2e2", "#fff0f8", "#e58ab8"]];   // o chifre é pérola rosada (dourado sumia no capacete)
    PAL8.drag = [["#d9452a", "#ff7a52", "#9c2a18"], ["#ffd98a", "#fff0c0", "#d9a850"], ["#ff9a3d", "#ffc070", "#c96a1c"], ["#7a1f12", "#a8321e", "#4a120a"], ["#f2e6cc", "#fffaf0", "#c9b894"]];
    /* 20/12 (pedido do quito: "melhorar o dragão e o unicórnio"): os dois redesenhados.
       Unicórnio: cabelo cheio em cachos coloridos por cima do capacete, focinho de cavalo,
       cascos lilás, chifre em espiral e brilhinhos. Dragão: asas de morcego com dedos, chifres curvos,
       escamas no corpo e rabo com espinhos. De costas (cavando) também ganham crina, asas e chifres. */
    const linha = (a, b, r0, r1, pal) => fCurva(s0, [a, [a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3], [a[0] + (b[0] - a[0]) * 2 / 3, a[1] + (b[1] - a[1]) * 2 / 3], b], r0, r1, pal);
    let s0 = null;                                                                                                   // o desenho em que a "linha" pinta
    const faixas = (s, P, r0, r1, dx, dy, cores = RB) => cores.map((c, i) => [c, i]).reverse().forEach(([c, i]) => fCurva(s, P.map(([x, y]) => [x + dx * i, y + dy * i]), r0, r1, c));   // de fora pra dentro: cada cor fica com a sua faixa   // arco-íris em faixas que seguem a curva
    const brilho = (s, x, y, grande) => { sSet(s, x, y, "#ffffff"); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => sSet(s, x + a, y + b, "#fff2a8")); if (grande) [[2, 0], [-2, 0], [0, 2], [0, -2]].forEach(([a, b]) => sSet(s, x + a, y + b, "#ffe066")); };
    const CASCO = ["#b9a2e6", "#d6c8f5", "#8a72c4"], ROSADO = ["#ffc2d6", "#ffc2d6", "#ffc2d6"];
    function asas(s, l, ab, cor1, cor2, osso, unha, base = [C + l * 7, 33]) {                                         // asa de morcego: braço, 3 dedos e a pele entre eles
      s0 = s; const S = base, W = [C + l * 21, 17 - ab], F1 = [C + l * 25, 29 - ab * .6], F2 = [C + l * 21, 37 - ab * .3], F3 = [C + l * 14, 40];
      fTri(s, S, W, F1, cor1); fTri(s, S, F1, F2, cor2); fTri(s, S, F2, F3, cor1);
      [[F1, F2], [F2, F3]].forEach(([a, b]) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; if (s.hd) s.hd.push(["X", mx + l * .4, my + 1.6, 2.6]);                 // a borda "recortada" entre os dedos
        for (let y = Math.round(my - 3); y <= my + 3; y++) for (let x = Math.round(mx - 3); x <= mx + 3; x++) { const dx = (x + .5 - (mx + l * .4)) / 2.6, dy = (y + .5 - (my + 1.6)) / 2.6; if (dx * dx + dy * dy < 1 && s.p[y * FW + x] && s.t[y * FW + x] !== 1) s.p[y * FW + x] = null; } });
      linha(S, W, 1.3, 1, osso); [F1, F2, F3].forEach(F => linha(W, F, .8, .55, osso));
      fTri(s, [W[0] - 1, W[1] + 1], [W[0] + 1, W[1] + 1], [W[0] + l * 1, W[1] - 3], unha); }
    const MAGICOS = {
      unicornio(s, pose) { const [F, M, H, O] = PAL8.unic, and = pose === "dig";
        return chibi(s, pose, { F, B: M, N: F, pe: CASCO,
          atras() { faixas(s, [[C + 7, 43], [C + 15, 49], [C + 23, 44], [C + 20, 31]], 1.5, 1, -.25, -1.1); },                  // rabão de arco-íris
          maos(and2, ax, yE, yD) { fE(s, C - ax, yE + 3.3, 2.6, 1.3, CASCO); fE(s, C + ax, yD + 3.3, 2.6, 1.3, CASCO); },   // cascos nas mãos
          cara() { fE(s, C, 29.6, 7.8, 5.2, M);                                                                            // focinho de cavalo
            fP(s, [[C - 4, 29], [C - 3, 29], [C - 4, 30], [C + 2, 29], [C + 3, 29], [C + 3, 30]], "#b87a96");   // narinas
            fE(s, C - 11.5, 26.6, 2.2, 1.2, ROSADO); fE(s, C + 10.5, 26.6, 2.2, 1.2, ROSADO); },                          // bochechas
          boca(p) { fP(s, [[C - 2, 32], [C - 1, 33], [C, 33], [C + 1, 32]], BOCA); },
          sobre() {
            [-1, 1].forEach(l => { fTri(s, [C + l * 7, 13], [C + l * 14, 15], [C + l * 13, 4], F); fTri(s, [C + l * 9, 12], [C + l * 12, 13], [C + l * 12, 7], H); });   // orelhas de cavalo
            [[C - 14, 18, 0], [C + 13, 18, 5], [C - 13, 14, 1], [C + 12, 14, 4], [C - 9, 12, 2], [C + 8, 12, 3], [C - 5, 13, 4], [C + 4, 13, 1], [C - 1, 12, 5], [C - 9, 16, 5], [C - 5, 16.5, 0]]
              .forEach(([x, y, i]) => fE(s, x, y, 3.5, 3.1, [RB[i][1], RB[i][1], RB[i][0]]));                                // 20/12: cabelo cheio, em cachos, por cima do capacete
            fTri(s, [C - 4, 14], [C + 4, 14], [C, -3], ["#1a1412", "#1a1412", "#1a1412"]); fTri(s, [C - 3, 13], [C + 3, 13], [C, -1], O);   // contorno pra não sumir no capacete                                                                // chifre
            for (let y = 1; y <= 12; y += 3) fP(s, [[C - 2, y + 2], [C - 1, y + 1], [C, y + 1], [C + 1, y]].filter(([x, yy]) => sGet(s, x, yy)), "#d06aa0");   // espiral
            fP(s, [[C - 1, 3], [C - 1, 6], [C - 2, 9]], "#ffffff"); },
          depois() { brilho(s, and ? 46 : 45, and ? 9 : 7, !and); brilho(s, 4, and ? 44 : 42, and); brilho(s, 48, 21, 0); } }); },   // brilhinhos (piscam ao andar)

      dragao(s, pose) { const [F, B, O, D, H] = PAL8.drag, MB = ["#ff9a3d", "#ffc070", "#c96a1c"], MB2 = ["#f08030", "#ffad66", "#b85a18"], OSSO = [D[0], D[0], D[2]];
        return chibi(s, pose, { F, B, N: F, pe: D, bochecha: false,
          atras(and) { [-1, 1].forEach(l => asas(s, l, and ? 3 : 0, MB, MB2, OSSO, H));
            fCurva(s, [[C + 6, 44], [C + 14, 48], [C + 21, 46], [C + 23, 37]], 4.2, 1.4, F);                              // rabo grosso
            fTri(s, [C + 19, 37], [C + 27, 36], [C + 23, 29], MB); fTri(s, [C + 21, 36], [C + 25, 35], [C + 23, 32], O); },   // ponta de flecha
          corpo() { for (let y = 32; y <= 47; y += 2) for (let x = C - 12; x <= C + 12; x++) if (s.t[y * FW + x] === 1 && Math.abs(x + .5 - C) > 6.5 && (x + y) % 4 === 0) sSet(s, x, y, F[2]);   // escamas
            for (let y = 36; y <= 46; y += 3) for (let x = C - 7; x <= C + 7; x++) so(s, [[x, y]], B[2]); },             // placas da barriga
          maos(and, ax, yE, yD) { fP(s, [[C - ax - 2, yE + 4], [C - ax, yE + 4], [C + ax, yD + 4], [C + ax + 2, yD + 4]].map(([a, b]) => [Math.round(a), Math.round(b)]), GARRA); },
          cara() {
            fE(s, C, 29.4, 8.4, 4.8, [F[1], F[1], F[0]]); fP(s, [[C - 4, 27], [C - 3, 27], [C + 2, 27], [C + 3, 27]], D[2]); },   // focinho e narinas
          boca(p) { fP(s, [[C - 4, 30], [C - 3, 31], [C - 2, 31], [C - 1, 31], [C, 31], [C + 1, 31], [C + 2, 31], [C + 3, 30]], "#3a0e08"); fP(s, [[C - 3, 32], [C + 2, 32]], "#ffffff"); },   // sorriso com presas
          sobre() { [-1, 1].forEach(l => { s0 = s; fCurva(s, [[C + l * 8, 13], [C + l * 13, 12], [C + l * 17, 9], [C + l * 17, 1]], 2.4, .7, H);   // chifres curvos
              so(s, [[C + l * 12, 11], [C + l * 15, 9], [C + l * 16, 6]], H[2]); }); },
          depois() { fP(s, [[C - 11, 15], [C - 12, 18], [C + 10, 15], [C + 11, 18]], D[0]); } }); }                        // escamas do lado da cabeça
    };
    Object.assign(FINO, MAGICOS);
    if (K.MERG) { K.MERG.unicornio = { p:"unic", f:0, m:2, bw:11, hr:8.5, cauda:"", ore:"ponta", est:"crawl",
                    atras8(s, o) { faixas(s, [[o.C, 42], [o.C + o.par * 6, 47], [o.C + o.par * 12, 44], [o.C + o.par * 12, 36]], 1.8, 1.3, -.9 * o.par, -.5); },   // rabo de arco-íris
                    cab8(s, o) { const PAS = [["#e48aa3", "#f2a7bb", "#b8607c"], ["#f2e27a", "#faf0a8", "#c9b44a"], ["#a9cdef", "#c8e2f8", "#7aa6d4"], ["#b48ccc", "#cbaadc", "#8a64a8"], ["#6fc0cc", "#97d6de", "#4a98a6"]];
                      // 20/12 (pedido do quito, com a imagem que ele mandou): crina de mechas onduladas em tons pastel, caindo pela nuca e pelas costas, com as pontas viradas
                      const mecha = (P, r0, r1, cor) => { fCurva(s, P, r0 + .7, r1 + .6, [cor[2], cor[2], cor[2]]); fCurva(s, P, r0, r1, cor); };   // cada mecha com a borda mais escura, pra se separar das outras
                      [[-7, -10, 3, 1], [7, 10, 0, 2], [-3, -5, 1, 2], [3, 5, 4, 0], [0, 0, 2, 1]].forEach(([a, b, c, k], n) => {
                        const w = (n % 2 ? 2.2 : -2.2), sw = o.par * (1 + (n % 3) * .5), y0 = o.cabY - 7, y3 = o.cabY + 13 + k, cor = PAS[c], l = Math.sign(b) || 1;
                        mecha([[o.C + a * .5, y0], [o.C + a + w, o.cabY + 3], [o.C + b - w + sw, o.cabY + 11], [o.C + b + sw, y3]], 1.8, 1.1, cor);
                        mecha([[o.C + b + sw, y3], [o.C + b + sw + l * 1.2, y3 + 2], [o.C + b + sw + l * 2.8, y3 + 1.6], [o.C + b + sw + l * 2.8, y3 - .3]], 1, .5, cor); }); } };   // pontinha enrolada
                  K.MERG.dragao = { p:"drag", f:0, m:3, bw:11, hr:8, cauda:"dino", ore:"", est:"bite", garra:1, pad:"espinhos",
                    atras8(s, o) { const [F, B, O, D, H] = PAL8.drag; [-1, 1].forEach(l => asas(s, l, o.par > 0 ? 0 : 3, ["#ff9a3d", "#ffc070", "#c96a1c"], ["#f08030", "#ffad66", "#b85a18"], [D[0], D[0], D[2]], H, [o.C + l * 5, 28])); },
                    cab8(s, o) { const H = PAL8.drag[4]; [-1, 1].forEach(l => { s0 = s; fCurva(s, [[o.C + l * 5, o.cabY - 4], [o.C + l * 9, o.cabY - 6], [o.C + l * 12, o.cabY - 9], [o.C + l * 12, o.cabY - 15]], 2.2, .7, H); }); } }; }
    if (K.BICHO) { K.BICHO.unicornio = { fino:"unicornio" }; K.BICHO.dragao = { fino:"dragao" }; }
    const bichos = GRUPOS.find(g => g[0] === "bicho")[1];
    [["unicornio", 4000], ["dragao", 5000]].forEach(it => { if (!bichos.some(x => x[0] === it[0])) bichos.push(it); });
    Object.assign(STR.pt.v6Itens, { unicornio:"Unicórnio", dragao:"Dragão" }); Object.assign(STR.en.v6Itens, { unicornio:"Unicorn", dragao:"Dragon" });
  } catch (e) { console.error("[chibi] mágicos", e); }

  /* ---------- 18/12 (pedido do quito): BICHOS DO BRASIL — onça, tucano, boto, preguiça, mico-leão-dourado, tamanduá ---------- */
  try {
    PAL8.onca = [["#e8a838", "#f7c868", "#b87a1c"], ["#f5e6c8", "#fffaf0", "#d4c09a"], ["#3a2410", "#5a3a1c", "#24160a"]];
    PAL8.tuca = [["#1f1d24", "#3a3742", "#0d0c10"], ["#fff4d6", "#ffffff", "#d9cba8"], ["#ff9b3d", "#ffc46a", "#d9661c"], ["#2a2830", "#46434e", "#141218"]];
    PAL8.boto = [["#f29ab8", "#ffc2d6", "#c86a8c"], ["#ffe0ea", "#fff4f8", "#e8b8c8"], ["#c86a8c", "#e08aa8", "#9a4a68"], ["#d97a9c", "#f29ab8", "#a8506c"]];
    PAL8.preg = [["#a08a70", "#bfa98c", "#7a664e"], ["#e8dcc4", "#fff4e0", "#c4b498"], ["#f2e6cc", "#fffaf0", "#c9b894"]];
    PAL8.mico = [["#f29a2a", "#ffc25a", "#c26a10"], ["#8a5a40", "#a8765a", "#5f3a26"], ["#c26a10", "#e08a2a", "#8a4a08"]];
    PAL8.tama = [["#8a7a66", "#a89880", "#5f5242"], ["#1f1a16", "#3a322a", "#0d0a08"], ["#f0e8dc", "#ffffff", "#c9bfb0"]];
    const BRASIL = {
      onca(s, pose) { const [F, B, Kk] = PAL8.onca;
        const rosetas = pts => pts.forEach(([x, y]) => so(s, [[x, y], [x + 1, y], [x - 1, y + 1], [x + 2, y + 1], [x, y + 2], [x + 1, y + 2]], Kk[0]));
        return chibi(s, pose, { F, B, N: F, pe: F,
          atras() { fCurva(s, [[C + 7, 45], [C + 16, 47], [C + 20, 39], [C + 17, 31]], 2.2, 1.8, F); [[C + 13, 46], [C + 19, 41], [C + 19, 35]].forEach(([x, y]) => fP(s, [[x, y], [x + 1, y]], Kk[0])); fE(s, C + 17, 31, 1.8, 1.8, Kk); },   // rabo com anéis e ponta preta
          corpo() { rosetas([[C - 8, 34], [C + 6, 35], [C - 9, 42], [C + 7, 43]]); },
          cara() { rosetas([[C - 13, 17], [C + 11, 17], [C - 3, 13], [C - 13, 26], [C + 11, 26]]);
            fE(s, C, 29.4, 6.4, 4, B); fP(s, [[C - 2, 26], [C - 1, 26], [C, 26], [C + 1, 26], [C - 1, 27], [C, 27]], "#a8506c"); },   // focinho claro e nariz
          boca(p) { fP(s, [[C - 3, 29], [C - 2, 30], [C - 1, 29], [C, 29], [C + 1, 30], [C + 2, 29]], BOCA); },
          depois() { fP(s, [[C - 16, 28], [C - 15, 28], [C + 14, 28], [C + 15, 28]], "#fff6e6"); },                        // bigodes
          sobre() { [-1, 1].forEach(l => { fE(s, C + l * 11, 12.5, 3.2, 3.2, F); fE(s, C + l * 11, 12.8, 1.6, 1.6, Kk); }); } }); },
      tucano(s, pose) { const [Kk, W, Bk, K2] = PAL8.tuca, AZ = ["#5fd0ff", "#a8e8ff", "#2a9ad9"], AM = ["#ffd257", "#fff0a0", "#c99a1c"];
        return chibi(s, pose, { F: Kk, N: K2, pe: AZ, bw: 9.8, bochecha: false, boca: false,
          atras() { fTri(s, [C + 4, 42], [C + 10, 42], [C + 9, 50], K2); },                                                // rabo
          corpo() { fE(s, C, 40.6, 6.4, 6.4, W, 1); },                                                                   // peito branco
          maos(and, ax, yE, yD) { fE(s, C - ax - .6, yE + 1.6, 2.4, 4.6, K2); fE(s, C + ax + .6, yD + 1.6, 2.4, 4.6, K2); },   // asas
          cara() { fE(s, C, 30, 8, 4.4, AM); [[C - 8, 21], [C + 5, 21]].forEach(([x, y]) => fE(s, x + 1.5, y + .5, 3.8, 4, AZ)); },   // papo amarelo e o azul em volta do olho
          depois() { fE(s, C + 6, 26.5, 10, 3.4, Bk); fR(s, C + 13, 24, C + 17, 29, 1, PRETO); for (let x = C - 3; x <= C + 15; x++) if (sGet(s, x, 24)) sSet(s, x, 24, "#e0332a"); } }); },   // bicão laranja de ponta preta
      boto(s, pose) { const [Pk, Bl, Dk, Fl] = PAL8.boto;
        return chibi(s, pose, { F: Pk, B: Bl, N: Fl, pe: Fl, cab: { rx: 14, ry: 12.5, cy: 22 },
          atras() { [-1, 1].forEach(l => fTri(s, [C + 12, 44], [C + 12 + l * 0 + 9, 40 + l * 5], [C + 20, 44], Fl)); },   // cauda de golfinho
          maos(and, ax, yE, yD) { fE(s, C - ax - .6, yE + 1.6, 2.6, 4.8, Fl); fE(s, C + ax + .6, yD + 1.6, 2.6, 4.8, Fl); },   // nadadeiras no lugar dos braços
          cara() { fE(s, C, 15.5, 9, 4.5, [Pk[1], Pk[1], Pk[0]]);                                                         // 20/12: testa redonda (o "melão" do boto)
            for (let y = 25; y <= 37; y++) { const w = 4.2 - (y - 25) * .2; fR(s, Math.round(C - .5 - w), y, Math.round(C - .5 + w), y, 0, Bl); }   // bico comprido e fino
            fE(s, C, 37, 2.2, 1.4, Bl); fP(s, [[C - 1, 26], [C, 26]], Dk[0]); fP(s, [[C - 2, 38], [C - 1, 38], [C, 38], [C + 1, 38]], Bl[2]);   // narinha em cima e a sombra da ponta do bico
            fE(s, C - 10.5, 26.6, 2.2, 1.2, [ROSA[0], ROSA[0], ROSA[0]]); fE(s, C + 9.5, 26.6, 2.2, 1.2, [ROSA[0], ROSA[0], ROSA[0]]); },
          boca(p) { fP(s, [[C - 4, 32], [C - 3, 33], [C - 2, 34], [C - 1, 34], [C, 34], [C + 1, 33], [C + 2, 32]], BOCA); }, bochecha: false }); },   // sorriso no bico
      preguica(s, pose) { const [F, Fc, Cl] = PAL8.preg, MS = ["#4a3424", "#6a4a34", "#2a1a10"];
        return chibi(s, pose, { F, B: Fc, N: F, pe: F,
          maos(and, ax, yE, yD) { [[C - ax, yE], [C + ax, yD]].forEach(([x, y]) => fP(s, [[x - 2, y + 4], [x - 2, y + 5], [x, y + 4], [x, y + 5], [x, y + 6], [x + 2, y + 4], [x + 2, y + 5]].map(([a, b]) => [Math.round(a), Math.round(b)]), Cl[0])); },   // garras compridas
          cara() { fE(s, C, 24, 10.5, 9.5, Fc); [-1, 1].forEach(l => fCurva(s, [[C + l * 4, 19], [C + l * 7, 20], [C + l * 10, 23], [C + l * 11, 27]], 2.2, 1.2, MS));   // rosto claro e a "máscara" escura
            fE(s, C, 27, 2.6, 1.8, MS); },
          boca(p) { fP(s, [[C - 3, 30], [C - 2, 31], [C - 1, 31], [C, 31], [C + 1, 31], [C + 2, 30]], BOCA); }, bochecha: false,
          depois() { [[C - 12, 13], [C - 8, 11], [C + 7, 11], [C + 11, 13]].forEach(([x, y]) => so(s, [[x, y], [x + 1, y + 1]], F[2])); } }); },   // pelo bagunçado
      mico(s, pose) { const [F, Fc, Dk] = PAL8.mico;
        return chibi(s, pose, { F, N: Fc, pe: Fc,
          atras() { fCurva(s, [[C + 7, 45], [C + 17, 48], [C + 22, 40], [C + 19, 30]], 1.8, 1.6, F); fE(s, C + 19, 29, 2.6, 2.6, F); },   // rabo comprido
          maos(and, ax, yE, yD) { fE(s, C - ax, yE + 2.4, 2.4, 2.2, Fc); fE(s, C + ax, yD + 2.4, 2.4, 2.2, Fc); },
          cara() { const FUN = [F[2], F[0], F[2]];                                                                          // 20/12: juba mais cheia, em duas camadas, com fios soltos
            for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, x = C + Math.cos(a) * 15.5, y = 22.5 + Math.sin(a) * 13.2; fE(s, x, y, 3.4, 3.4, FUN); }
            for (let k = 0; k < 14; k++) { const a = (k + .5) / 14 * Math.PI * 2, x = C + Math.cos(a) * 13, y = 22.5 + Math.sin(a) * 11; fE(s, x, y, 3.4, 3.4, F); }
            [[-1, 9], [1, 9], [-1, 30], [1, 30]].forEach(([l, y]) => so(s, [[C + l * 16, y], [C + l * 17, y + 1], [C + l * 15, y + 2]], F[1]));
            fE(s, C, 24.5, 8.6, 8.4, ["#b9825e", "#cf9a74", "#8a5a40"]);                                                    // carinha mais clara (o olho e os óculos aparecem)
            fE(s, C, 28.4, 4.6, 3, ["#d9a882", "#e8bc98", "#b9825e"]); so(s, [[C - 2, 27], [C + 1, 27]], Dk[2]); },          // focinho e narinas
          olhos: [[C - 6, 22], [C + 4, 22]], boca: 30, bochecha: false }); },
      tamandua(s, pose) { const [F, Kk, W] = PAL8.tama;
        return chibi(s, pose, { F, B: [F[1], F[1], F[0]], N: F, pe: Kk, boca: false, bochecha: false,
          atras() { fCurva(s, [[C + 6, 44], [C + 15, 48], [C + 22, 41], [C + 20, 29]], 3.6, 5.2, F); for (let y = 27; y <= 47; y += 2) so(s, [[C + 18 + (y % 4 ? 1 : 4), y], [C + 19 + (y % 4 ? 1 : 4), y + 1]], F[2]); fP(s, [[C + 25, 30], [C + 26, 33], [C + 26, 37]], F[2]); },   // rabão peludo, com mechas
          corpo() { for (let y = 30; y <= 42; y++) for (let x = C - 13; x <= C + 13; x++) { if (s.t[y * FW + x] !== 1) continue; const d = Math.abs(Math.abs(x + .5 - C) - (42 - y) * 1.15);   // 20/12: a faixa preta com borda branca em "V", do peito pros ombros (a marca do tamanduá)
              if (d < 1.5) sSet(s, x, y, Kk[0]); else if (d < 2.7 && x + .5 - C !== 0) sSet(s, x, y, W[0]); } },
          maos(and, ax, yE, yD) { [[C - ax, yE], [C + ax, yD]].forEach(([x, y]) => { fE(s, x, y + 2.8, 2.9, 2.3, W); fE(s, x, y + 1, 2.9, .9, Kk); fP(s, [[x - 1, y + 4], [x, y + 5], [x + 1, y + 4]].map(([a, b]) => [Math.round(a), Math.round(b)]), GARRA); }); },   // braço claro com a "pulseira" preta e as garras
          cara() { fE(s, C, 21.5, 13.5, 11, ["#c4b6a2", "#d8ccba", "#a89a86"]);                                                             // cabeça mais clara que o corpo
            for (let y = 24; y <= 38; y++) { const w = 3.4 - (y - 24) * .17; fR(s, Math.round(C - .5 - w), y, Math.round(C - .5 + w), y, 0, F); }   // focinho comprido e afinando
            for (let y = 26; y <= 37; y++) so(s, [[C + 1 - (y > 32 ? 1 : 0), y]], F[2]);                                                // sombra do lado do focinho
            fP(s, [[C - 2, 38], [C - 1, 38], [C, 38], [C - 1, 39], [C, 39]], Kk[0]); sSet(s, C - 1, 40, "#e87a8a"); },                // pontinha preta e a linguinha
          sobre() { [-1, 1].forEach(l => fE(s, C + l * 11, 13, 2.4, 2.4, F)); } }); }
    };
    Object.assign(FINO, BRASIL);
    if (K.MERG) Object.assign(K.MERG, {
      onca:{ p:"onca", f:0, m:0, bw:11, hr:8, cauda:"longa", ore:"redonda", est:"crawl", garra:1,
        cab8(s, o) { const K = PAL8.onca[2][0], ros = (x, y) => [[0, 0], [1, 0], [-1, 1], [2, 1], [0, 2], [1, 2]].forEach(([a, b]) => { if (sGet(s, x + a, y + b)) sSet(s, x + a, y + b, K); });   // 20/12: rosetas pretas nas costas e na nuca
          [[-6, 30], [4, 29], [-1, 35], [-8, 38], [6, 38], [-3, 42], [3, 44], [-6, 12], [4, 11], [-1, 15]].forEach(([dx, y]) => ros(o.C + dx, y + (y < 20 ? o.cabY - 18 : 0))); } },
      tucano:{ p:"tuca", f:0, m:3, bw:10.5, hr:8, cauda:"penas", ore:"", est:"flap",
        cab8(s, o) { fE(s, o.C, 45, 3.6, 1.8, ["#e0332a", "#ff6a5c", "#9c1f1a"]);                                       // 20/12: o vermelho embaixo do rabo
           [-1, 1].forEach(l => fE(s, o.C + l * (o.hr - 1.5), o.cabY + 1, 1.8, 2.4, ["#5fd0ff", "#a8e8ff", "#2a9ad9"]));   // o azul em volta do olho, aparecendo dos lados
          fTri(s, [o.C + o.hr - 3, o.cabY - 2], [o.C + o.hr - 3, o.cabY + 3], [o.C + o.hr + 5, o.cabY - 1], ["#ff9b3d", "#ffc46a", "#d9661c"]); sSet(s, o.C + o.hr + 4, o.cabY - 1, "#1a1210"); } },   // a ponta do bicão aparecendo
      boto:{ p:"boto", f:0, m:3, bw:12, hr:9, cauda:"", ore:"", est:"flap", cab8(s, o) { fTri(s, [o.C - 3, 37], [o.C + 3, 37], [o.C + o.par, 29], PAL8.boto[2]); } },   // 20/12: a barbatana nas costas
      preguica:{ p:"preg", f:0, m:0, bw:12, hr:8.5, cauda:"toco", ore:"", est:"heavy", garra:1 },
      mico:{ p:"mico", f:0, m:0, bw:10, hr:9.5, cauda:"longa", ore:"", est:"crawl",
        cab8(s, o) { const F = PAL8.mico[0], r = o.hr, ry = o.hr * .85;                                                 // 20/12: juba fofa em volta da cabeça
          for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; fE(s, o.C + Math.cos(a) * (r + .5), o.cabY + Math.sin(a) * (ry + .5), 3, 3, [F[2], F[0], F[2]]); }
          fE(s, o.C, o.cabY, r - 1, ry - 1, F); for (let k = 0; k < 6; k++) so(s, [[o.C - 6 + k * 2 + (k % 2), o.cabY - 3 + (k % 3) * 3]], F[2]); } },
      tamandua:{ p:"tama", f:0, m:0, bw:11, hr:7, cauda:"peluda", ore:"redonda", est:"crawl", garra:1, pad:"faixa" } });
    if (K.BICHO) Object.keys(BRASIL).forEach(k => { K.BICHO[k] = { fino: k }; });
    const lista = GRUPOS.find(g => g[0] === "bicho")[1];
    [["preguica", 1200], ["tucano", 1500], ["tamandua", 1500], ["mico", 1800], ["onca", 2200], ["boto", 2200]].forEach(it => { if (!lista.some(x => x[0] === it[0])) lista.splice(lista.length - 2, 0, it); });   // antes do unicórnio e do dragão
    Object.assign(STR.pt.v6Itens, { onca:"Onça-pintada", tucano:"Tucano", boto:"Boto-cor-de-rosa", preguica:"Preguiça", mico:"Mico-leão-dourado", tamandua:"Tamanduá" });
    Object.assign(STR.en.v6Itens, { onca:"Jaguar", tucano:"Toucan", boto:"Pink river dolphin", preguica:"Sloth", mico:"Golden lion tamarin", tamandua:"Anteater" });
  } catch (e) { console.error("[chibi] brasil", e); }

  /* ---------- óculos: os redondos (novos, de graça) e os da loja, refeitos para o olho grande ----------
     a caixa do olho é: colunas x-1..x+3, linhas y-2..y+3; a armação fica um pixel pra fora (x-2..x+4, y-3..y+4) */
  const aro = (s, x, y, cor, redondo) => { for (let yy = y - 3; yy <= y + 4; yy++) for (let xx = x - 2; xx <= x + 4; xx++) { const bx = xx === x - 2 || xx === x + 4, by = yy === y - 3 || yy === y + 4; if (redondo && bx && by) continue;
      if (redondo && ((bx && (yy === y - 2 || yy === y + 3)) || (by && (xx === x - 1 || xx === x + 3)))) { /* a quina arredondada pula pra dentro */ }
      if (bx || by) sSet(s, xx, yy, cor); } };
  const ponte = (s, a, cor) => { if (a.olhos.length > 1) { const [x0, y0] = a.olhos[0], x1 = a.olhos[1][0]; for (let x = x0 + 5; x < x1 - 2; x++) sSet(s, x, y0, cor); } else { const [x0, y0] = a.olhos[0]; so(s, [[x0 - 3, y0], [x0 - 4, y0], [x0 - 5, y0]], cor); } };
  const velhos = { ...ROSTO8 };
  const ehChibi = a => a && a.frente === 1 && a.olhos && a.pescoco && (a.pescoco[0] === 33 || a.chibi);                            // só mexe nos bichos deste arquivo
  ROSTO8.redondos = function (s, a) { const OURO = "#d9a441", OURO2 = "#9c6f1c";
    a.olhos.forEach(([x, y]) => { aro(s, x, y, OURO, true); so(s, [[x - 2, y + 2], [x - 2, y + 3], [x + 4, y + 2], [x + 4, y + 3], [x, y + 4], [x + 1, y + 4], [x + 2, y + 4]], OURO2); }); ponte(s, a, OURO); };
  ROSTO8.grau = function (s, a) { if (!ehChibi(a)) return velhos.grau(s, a); a.olhos.forEach(([x, y]) => { aro(s, x, y, "#16110f", false); sSet(s, x + 3, y - 2, "#bfe4ff"); }); ponte(s, a, "#16110f"); };
  ROSTO8.oculos = function (s, a) { if (!ehChibi(a)) return velhos.oculos(s, a);
    a.olhos.forEach(([x, y]) => { for (let yy = y - 2; yy <= y + 3; yy++) for (let xx = x - 2; xx <= x + 4; xx++) if (!((xx === x - 2 || xx === x + 4) && yy === y + 3)) sSet(s, xx, yy, "#16110f"); fP(s, [[x - 1, y - 1], [x, y - 1], [x - 1, y]], "#5a6a80"); sSet(s, x + 2, y + 1, "#3a4658"); }); ponte(s, a, "#16110f"); };
  ROSTO8.monoculo = function (s, a) { if (!ehChibi(a)) return velhos.monoculo(s, a); const [x, y] = a.olhos[a.olhos.length - 1]; aro(s, x, y, "#ffd257", true); so(s, [[x + 4, y + 5], [x + 4, y + 6], [x + 5, y + 7], [x + 5, y + 8], [x + 5, y + 9]], "#ffd257"); };
  ROSTO8.tapaOlho = function (s, a) { if (!ehChibi(a)) return velhos.tapaOlho(s, a); const [x, y] = a.olhos[0];
    for (let yy = y - 3; yy <= y + 4; yy++) for (let xx = x - 2; xx <= x + 4; xx++) if (!((xx === x - 2 || xx === x + 4) && (yy === y - 3 || yy === y + 4))) sSet(s, xx, yy, "#16110f"); sSet(s, x, y - 1, "#3a3a44");
    for (let d = 1; d <= 26; d++) so(s, [[x + 4 + d, y - 3 - (d >> 2)], [x - 2 - d, y - 3 - (d >> 2)]], "#16110f"); };
  ROSTO8.mascara = function (s, a) { if (!ehChibi(a)) return velhos.mascara(s, a); const xs = a.olhos.map(o => o[0]), y = a.olhos[0][1];
    for (let yy = y - 4; yy <= y + 5; yy++) for (let xx = Math.min(...xs) - 6; xx <= Math.max(...xs) + 8; xx++) if (sGet(s, xx, yy)) sSet(s, xx, yy, yy === y - 4 ? "#7fb0ff" : yy === y + 5 ? "#234a8a" : "#3d7bd9");
    a.olhos.forEach(([x, yy]) => olhoClaro(s, x, yy, "")); };
  try {
    const rosto = GRUPOS.find(g => g[0] === "rosto")[1];
    if (!rosto.some(it => it[0] === "redondos")) rosto.splice(1, 0, ["redondos", 0]);                                // de graça, logo depois do "Nada" (o primeiro da lista é o padrão)
    STR.pt.v6Itens.redondos = "Óculos redondos"; STR.en.v6Itens.redondos = "Round glasses";
    // 23/12 (pedido do quito): os bichos nascem SEM óculos; os redondos viraram um item de rosto, de graça.
    // Quem já escolheu um item de rosto continua com ele. Os redondos não são o primeiro da lista, então são marcados como "já tenho".
    S.itens.redondos = 1; S.itens.semRosto = 1;
  } catch (e) { console.error("[chibi] óculos", e); }
};
