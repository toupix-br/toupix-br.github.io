/* ================= BICHOS NOVOS DO GUARDA-ROUPA (28/12/2026, pedido do Mateus) =================
   Quatro bichos que o jogo ainda não tinha: LOBO, URSO POLAR, MORCEGO e AXOLOTE. Entram pela porta (js/gr-porta.js), sem editar o v6.
   Mesmo molde dos 15 chibis do bichos-chibi.js (cabeção, corpo pequeno, mesmas medidas e mesmos encaixes), então chapéu, roupa, rosto,
   extra e mascote da loja servem neles como servem nos outros. A função do molde lá não é exportada; a daqui (molde) repete a conta dela.
   Cada um tem: parado, piscando, o passo de andar/cavar, e o corpo de costas do mergulho (MERG, nas cores dele).
   Preços: js/gr-catalogo.js (GR_CATALOGO.bichos). Os ids ("lobo", "ursoPolar", "morcego", "axolote") não mudam nunca.
   Pra desligar: BICHOS_NOVOS_LIGADO = false (quem já comprou continua com o item no save; só não aparece). */
var BICHOS_NOVOS_LIGADO = true;
(() => {
  "use strict";
  if (typeof GR_PORTA === "undefined" || typeof GR_CATALOGO === "undefined") return;
  GR_PORTA.quando("bichos novos", K => {
    if (!BICHOS_NOVOS_LIGADO || !K.FINO || !K.BICHO || !K.GRUPOS || !K.PAL8 || !K.MERG) return;
    const { FINO, PAL8, MERG, BICHO, GRUPOS, fE, fR, fTri, fCurva, fP, sSet, sGet } = K, C = 26, PRECOS = GR_CATALOGO.bichos || {};
    const OLHO = "#1f1715", BRILHO = "#ffffff", BOCA = "#3a2018", ROSA = ["#f29aa6", "#ffc2c9", "#d97786"];
    const FORMA = [[0, -1], [1, -1], [2, -1], [0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]], ARCO = [[0, 1], [1, 1], [2, 1]];
    const pinta = (s, x, y, pts, cor) => fP(s, pts.map(([a, b]) => [x + a, y + b]), cor);
    const olho = (s, x, y, pose, cor = OLHO) => { if (s.hd) return HD8.mudo(s, ["O", x, y, pose, cor], () => olho(s, x, y, pose, cor)); if (pose === "blink") return pinta(s, x, y, ARCO, cor); pinta(s, x, y, FORMA, cor); sSet(s, x, y - 1, BRILHO); };
    const olhoAceso = (s, x, y, pose) => { if (s.hd) return HD8.mudo(s, ["O", x, y, pose, "#f6e27a", 2], () => olhoAceso(s, x, y, pose)); if (pose === "blink") return pinta(s, x, y, ARCO, "#f6e27a"); pinta(s, x, y, FORMA, "#f6e27a"); fP(s, [[x + 1, y], [x + 1, y + 1]], "#241a30"); sSet(s, x, y - 1, BRILHO); };   // olho amarelo que aparece no pelo escuro (morcego)
    const sorriso = (s, y = 29, cor = BOCA) => s.hd ? HD8.mudo(s, ["B", y, cor], () => sorriso(s, y, cor)) : fP(s, [[C - 2, y + 1], [C - 1, y + 1], [C, y + 1], [C + 1, y], [C + 2, y - 1]], cor);
    /* o molde (a mesma conta do chibi() do bichos-chibi.js): pés, corpo e barriga (a roupa pinta aqui), braços, cabeção, cara, olhos, boca */
    function molde(s, pose, o) {
      const F = o.F, N = o.N || F, cab = o.cab || {}, rx = cab.rx || 14, ry = cab.ry || 12, cy = cab.cy || 22.5, bw = o.bw || 9.5, and = pose === "dig";
      const ey = o.ey || 21, pe = o.pe || N, br = o.braco || F, ax = bw + 1.8;
      if (o.atras) o.atras(and);
      fE(s, C - 5.5, 47, 4.6, 2.2, pe); fE(s, C + 5.5, and ? 46.2 : 47, 4.6, 2.2, pe);
      fE(s, C, 39.6, bw + 1.3, 8.6, F, 1); if (o.B) fE(s, C, 41, bw - 2.6, 6.4, o.B, 1);
      if (o.corpo) o.corpo(and);
      const yE = and ? 35.4 : 38.4, yD = and ? 40 : 38.4;
      fE(s, C - ax, yE, 2.8, 3.7, br); fE(s, C + ax, yD, 2.8, 3.7, br);
      if (o.maos) o.maos(and, ax, yE, yD);
      fE(s, C, cy, rx, ry, F);
      if (o.cara) o.cara(pose);
      const olhos = o.olhos || [[C - 8, ey], [C + 5, ey]];
      olhos.forEach(([x, y]) => (o.olho || olho)(s, x, y, pose));
      if (o.boca !== false) (typeof o.boca === "function" ? o.boca(pose) : sorriso(s, o.boca || 29, o.corBoca || BOCA));
      return { frente: 1, chapeu: [C - 15, o.hy == null ? 1 : o.hy], olhos, nariz: o.nz || [C - 1, 26], boca: [C - 1, typeof o.boca === "number" ? o.boca : 29],
        pescoco: [33, C - 9, C + 9], peito: [C, 37], costas: [C - 16, 31], semMochila: o.semMochila, sobre: o.sobre, depois: o.depois };
    }
    const P = {
      lobo: [["#7f8a99", "#a3adba", "#56606d"], ["#eef0f2", "#ffffff", "#c3c9d1"], ["#2c313a", "#434a56", "#191c22"]],
      ursoPolar: [["#e9f0f6", "#ffffff", "#bccbd9"], ["#ffffff", "#ffffff", "#dbe6ef"], ["#2b3038", "#444b57", "#181b21"]],
      morcego: [["#54426b", "#705a8c", "#372a48"], ["#8d78a6", "#a995c0", "#6a577f"], ["#241a30", "#3a2c4c", "#130d1b"]],
      axolote: [["#f7a9c6", "#ffcfe0", "#d97fa3"], ["#ffdbe8", "#fff0f6", "#eab3c9"], ["#d5417e", "#f0699f", "#a52a5c"]] };
    const B = {
      lobo(s, pose) { const [F, W, Kk] = P.lobo;
        return molde(s, pose, { F, B: W, N: Kk, pe: Kk,
          atras() { fCurva(s, [[C + 7, 45], [C + 15, 48], [C + 21, 42], [C + 19, 33]], 3.4, 4.2, F); fE(s, C + 19, 32, 3.1, 3.1, Kk); },          // rabo peludo de ponta escura
          maos(and, ax, yE, yD) { fE(s, C - ax, yE + 2.4, 2.6, 2.2, W); fE(s, C + ax, yD + 2.4, 2.6, 2.2, W); },                                // patas claras
          cara() { [-1, 1].forEach(l => { fTri(s, [C + l * 16.5, 23], [C + l * 9, 25], [C + l * 12, 33], F); fTri(s, [C + l * 15, 28], [C + l * 9, 29], [C + l * 10, 35], F); });   // juba das bochechas
            fE(s, C, 30.2, 8.6, 5, W); fE(s, C - 4.4, 27.6, 4, 3.2, W); fE(s, C + 4.4, 27.6, 4, 3.2, W);                                         // focinho e bochechas claras
            fTri(s, [C - 4, 10.5], [C + 4, 10.5], [C, 18.5], [F[2], F[0], F[2]]);                                                               // a marca escura da testa
            fE(s, C, 26.6, 2.3, 1.7, Kk); },
          boca: 29,
          sobre() { [-1, 1].forEach(l => { fTri(s, [C + l * 4, 13.5], [C + l * 13, 15.5], [C + l * 11.5, 1], F); fTri(s, [C + l * 7.5, 12.5], [C + l * 11, 13.5], [C + l * 10.8, 5.5], ROSA); }); } }); },   // orelhas em pé
      ursoPolar(s, pose) { const [F, W, Kk] = P.ursoPolar;
        return molde(s, pose, { F, B: W, N: F, pe: [F[2], F[0], F[2]], bw: 10.4,
          atras() { fE(s, C + 11, 45, 2.6, 2.4, F); },                                                                                         // rabinho
          maos(and, ax, yE, yD) { [[C - ax, yE], [C + ax, yD]].forEach(([x, y]) => fP(s, [[Math.round(x) - 1, Math.round(y) + 3], [Math.round(x) + 1, Math.round(y) + 3]], Kk[1])); },   // garrinhas
          cara() { fE(s, C, 29.2, 6.6, 4.6, W); fE(s, C, 26.4, 2.8, 2, Kk); sSet(s, C - 1, 25, "#6f7785"); },                                   // focinho redondo e narigão preto
          boca: 30,
          sobre() { [-1, 1].forEach(l => { fE(s, C + l * 11.5, 12.4, 3.4, 3.2, F); fE(s, C + l * 11.5, 12.9, 1.6, 1.5, [F[2], F[2], F[2]]); }); } }); },   // orelhas redondas pequenas
      morcego(s, pose) { const [F, W, Kk] = P.morcego;
        return molde(s, pose, { F, B: W, N: Kk, pe: Kk, braco: Kk, bw: 9, olho: olhoAceso,
          atras(and) { [-1, 1].forEach(l => { const sobe = and && l < 0 ? -2 : 0;                                                              // as asas: três pontas, com os "dedos" mais claros
              fTri(s, [C + l * 8, 33 + sobe], [C + l * 25, 27 + sobe], [C + l * 23, 41 + sobe], Kk); fTri(s, [C + l * 8, 34 + sobe], [C + l * 23, 41 + sobe], [C + l * 17, 45 + sobe], Kk); fTri(s, [C + l * 8, 35 + sobe], [C + l * 17, 45 + sobe], [C + l * 10, 46 + sobe], Kk);
              fCurva(s, [[C + l * 9, 34 + sobe], [C + l * 15, 31 + sobe], [C + l * 20, 29 + sobe], [C + l * 25, 27 + sobe]], .9, .6, [F[1], F[1], F[0]]); fCurva(s, [[C + l * 9, 35 + sobe], [C + l * 14, 36 + sobe], [C + l * 19, 39 + sobe], [C + l * 23, 41 + sobe]], .8, .5, [F[0], F[0], F[2]]); }); },
          cara() { fE(s, C, 29.6, 6, 3.8, W); fE(s, C, 26.6, 1.9, 1.5, ROSA); },                                                               // focinho claro e nariz rosa
          boca(p) { sorriso(s, 29, BOCA); if (p !== "blink") { sSet(s, C - 2, 31, "#ffffff"); sSet(s, C + 1, 31, "#ffffff"); } },                // as presinhas
          sobre() { [-1, 1].forEach(l => { fTri(s, [C + l * 3.5, 13.5], [C + l * 14, 16], [C + l * 12.5, 0], F); fTri(s, [C + l * 7, 12.5], [C + l * 11.6, 14], [C + l * 11.5, 4.5], ROSA); }); } }); },   // orelhonas
      axolote(s, pose) { const [F, W, G] = P.axolote;
        return molde(s, pose, { F, B: W, N: F, pe: [F[2], F[0], F[2]], cab: { rx: 14.6, ry: 11.4, cy: 23 }, olhos: [[C - 10, 22], [C + 7, 22]],
          atras() { fCurva(s, [[C + 6, 45], [C + 14, 48], [C + 21, 45], [C + 23, 38]], 3.2, 1.6, F); fCurva(s, [[C + 9, 43], [C + 15, 44], [C + 20, 41], [C + 22, 36]], 1.2, .8, G); },   // rabo com a barbatana
          cara() { fP(s, [[C - 4, 17], [C + 3, 16], [C - 1, 14]], F[1]); },                                                                    // pintinhas claras na testa
          boca(p) { fP(s, [[C - 4, 28], [C - 3, 29], [C - 2, 29], [C - 1, 29], [C, 29], [C + 1, 29], [C + 2, 29], [C + 3, 28]], "#b8527c"); },      // sorrisão largo
          nz: [C - 1, 26],
          sobre() { [-1, 1].forEach(l => [[13, 15, 20, 9], [14.5, 20, 22.5, 18], [13.5, 25, 20.5, 27]].forEach(([x0, y0, x1, y1]) => {            // as três brânquias de cada lado
              fCurva(s, [[C + l * x0, y0], [C + l * (x0 + 2.5), (y0 + y1) / 2 - 1], [C + l * (x1 - 2), y1], [C + l * x1, y1]], 2, 1.1, G); sSet(s, C + l * x1, y1, G[1]); })); } }); }
    };
    const NOMES = { pt: { lobo: "Lobo", ursoPolar: "Urso-polar", morcego: "Morcego", axolote: "Axolote" }, en: { lobo: "Wolf", ursoPolar: "Polar bear", morcego: "Bat", axolote: "Axolotl" } };
    const COSTAS = { lobo: { f: 0, m: 2, bw: 10.5, hr: 8, cauda: "peluda", ore: "ponta", est: "crawl", garra: 1 }, ursoPolar: { f: 0, m: 1, bw: 13, hr: 9.5, cauda: "pom", ore: "redonda", est: "heavy" },
      morcego: { f: 0, m: 2, bw: 10, hr: 8, cauda: "", ore: "ponta", est: "flap" }, axolote: { f: 0, m: 2, bw: 11, hr: 8.5, cauda: "dino", ore: "", est: "crawl" } };
    const lista = GRUPOS.find(g => g[0] === "bicho")[1];
    Object.keys(B).forEach(id => { if (PRECOS[id] == null) return;                                         // sem preço no catálogo = não entra
      PAL8["gr_" + id] = P[id].concat([P[id][2]]);   /* o corpo de costas de quem bate asa pede uma 4ª cor */ FINO[id] = B[id]; BICHO[id] = { fino: id }; MERG[id] = { p: "gr_" + id, ...COSTAS[id] };
      if (!lista.some(x => x[0] === id)) lista.push([id, PRECOS[id]]);
      STR.pt.v6Itens[id] = NOMES.pt[id]; STR.en.v6Itens[id] = NOMES.en[id]; });
  });
})();
