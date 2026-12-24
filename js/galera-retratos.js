/* 24/12 (pedido do quito): RETRATOS DA GALERA — o rosto de cada um, maior, no cartão do guarda-roupa.
   No boneco cabem poucos pixels; aqui (52 x 50) dá pra desenhar formato do rosto, sobrancelha, olho, nariz e boca de cada pessoa.
   Os desenhos foram feitos à mão olhando a foto; nenhuma foto entra no jogo.
   Uma entrada por pessoa em R, com o mesmo id de js/galera.js. Quem não tiver retrato aparece com o boneco normal.
     rosto: [linha, meia-largura]... de cima até o queixo · olho, sobr, boca: desenho por letras (o lado direito é o espelho do esquerdo)
     K cílio · W branco · I íris · P pupila · L dobra da pálpebra · n sombra · B sobrancelha · m risco da boca · a, b lábio de cima e de baixo · l brilho do lábio */
window.GALERA_RETRATO = (function () {
  const W = 52, H = 50, C = 26;
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mist = (a, b, t) => { const A = hex(a), B = hex(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  function tela() { const p = new Array(W * H).fill(null);
    let ex = 1;   // quanto estreita na horizontal, agora
    const T = { p, estreita(v) { ex = v; }, set(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) p[y * W + x] = c; }, get: (x, y) => x >= 0 && y >= 0 && x < W && y < H ? p[y * W + x] : null,
      // polígono: pts em [x a partir do centro, y]; cor pode ser função (x, y)
      pol(pts, cor) { for (let y = 0; y < H; y++) { const xs = []; for (let i = 0; i < pts.length; i++) { const [a1, y1] = pts[i], [a2, y2] = pts[(i + 1) % pts.length], x1 = a1 * ex, x2 = a2 * ex, v = y + .5; if ((y1 <= v) !== (y2 <= v)) xs.push(C + x1 + (v - y1) / (y2 - y1) * (x2 - x1)); }
          xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.ceil(xs[i] - .5); x + .5 <= xs[i + 1]; x++) T.set(x, y, typeof cor === "function" ? cor(x, y) : cor); } },
      fio(x0, y0, x1, y1, cor) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) T.set(C + (x0 + (x1 - x0) * i / n) * ex, y0 + (y1 - y0) * i / n, cor); },
      pts(l, cor) { l.forEach(([x, y]) => T.set(C + x, y, cor)); },
      letras(x, y, linhas, pal, espelha) { linhas.forEach((lin, j) => [...lin].forEach((ch, i) => { if (pal[ch]) T.set(espelha ? W - 1 - (x + i) : x + i, y + j, pal[ch]); })); } };
    return T; }
  const FINO = .9;   // 24/12 (pedido do quito): rosto, pescoço e cabelo mais finos
  const larg = (f, y) => { for (let i = 0; i + 1 < f.length; i++) if (y >= f[i][0] && y <= f[i + 1][0]) return FINO * (f[i][1] + (f[i + 1][1] - f[i][1]) * (y - f[i][0]) / (f[i + 1][0] - f[i][0])); return 0; };

  /* cabelo em mechas: cada mecha = polígono com um fio de luz do lado esquerdo e um de sombra do lado direito */
  const mechas = (T, lista, H3) => lista.forEach(pts => { T.pol(pts, H3[0]); const ponta = pts.reduce((a, b) => b[1] > a[1] ? b : a); T.fio(pts[0][0] + 1, pts[0][1] + 1, ponta[0] - .3, ponta[1] - 2, H3[1]); T.fio(pts[pts.length - 1][0] - 1, pts[pts.length - 1][1] + 1, ponta[0] + .3, ponta[1] - 2, H3[2]); });

  const R = {
    gChris:{ fundo:"#6f8f9c", pele:["#dda47c", "#edbd97", "#c08560", "#9a6244"], labio:["#b5605a", "#cf7d72"], cab:["#352825", "#54423b", "#231a18"], iris:"#3a241b",
      rosto:[[10, 14], [20, 15], [31, 15], [35, 14], [38, 12], [41, 9], [43, 5.5]], orelha:[23, 31], olhoY:22, olhoX:12, sobrY:17, narizY:32, bocaY:36,
      olho:["..LLLLL.", ".KKKKKK.", "KWWIPIWK", ".WWIIIW.", "..nnnn.."], sobr:["..BBBBBB.", "BBBBBBBBB", "BBB......"],
      nariz(T, P) { T.fio(2, 23, 2, 29, P[2]); T.fio(-1, 24, -1, 30, P[1]); T.pts([[-4, 31], [-4, 32], [3, 31], [3, 32], [-1, 33], [0, 33]], P[2]); T.pts([[-3, 33], [-2, 33], [1, 33], [2, 33]], P[3]); },
      boca:["..mmmmmm..", ".mbbbbbbm.", "..bblllb..", "...bbbb..."],
      depois(T, P, H3) { T.pts([[-6, 36], [-6, 35], [-5, 35], [-5, 34], [-4, 34], [-3, 34], [-2, 34], [-3, 35], [-4, 35], [1, 34], [2, 34], [3, 34], [4, 34], [4, 35], [2, 35], [3, 35], [5, 35], [5, 36]], H3[0]); T.pts([[-1, 41], [0, 41]], P[2]); },   // bigode falhado no meio
      frente(T) { const B = ["#2b2932", "#47444f", "#1a181e"];
        T.pol([[-16, 20], [-16.5, 13], [-14, 6], [-8, 2], [0, 1], [8, 2], [14, 6], [16.5, 13], [16, 20], [14, 20], [14, 15], [9, 13.5], [-9, 13.5], [-14, 15], [-14, 20]], (x, y) => x - C < -8 && y < 11 && (x + y) % 7 ? B[1] : x - C > 9 ? B[2] : B[0]);
        T.pol([[-7, 10], [-5, 6.5], [0, 5], [5, 6.5], [7, 10]], "#c08d6c"); T.fio(-6, 9, 6, 9, "#a87556"); T.fio(-7, 10, 6, 10, B[1]); T.fio(-14, 14, 13, 14, B[2]);
        T.pol([[-10, 9], [-7, 9], [-7, 14], [-10, 14]], "#c9cdd4"); T.pol([[-9, 10], [-8, 10], [-8, 13], [-9, 13]], "#55525e"); },   // boné pra trás e a fivela
      roupa(T, P) { const B = ["#302e37", "#474450", "#1f1d24"]; ombros(T, B); T.pol([[-6, 42], [6, 42], [1, 50], [-1, 50]], P[0]); T.pol([[-9, 41], [-6, 42], [-1, 50], [-7, 48]], B[1]); T.pol([[9, 41], [6, 42], [1, 50], [7, 48]], B[1]); T.fio(-5, 43, -1, 49, "#1a1412"); T.fio(4, 43, 0, 49, "#1a1412"); } },

    gMMT:{ fundo:"#a08458", pele:["#e2b08a", "#f2c8a6", "#c48a64", "#8e5a40"], labio:["#b0645a", "#c9807a"], cab:["#211e24", "#48424c", "#131116"], iris:"#33211a",
      rosto:[[10, 12.5], [20, 13.5], [30, 13.2], [35, 12], [38, 10.5], [41, 8], [43, 5.5]], orelha:[22, 30], olhoY:23, olhoX:12, sobrY:19, narizY:32, bocaY:36,
      olho:[".LLLLLL.", "KKKKKKK.", ".KWIPIWK", "...IIIn.", "..nnnn.."], sobr:["BBBBB....", "BBBBBBBBB", "...BBBBBB"],
      nariz(T, P) { T.fio(2, 22, 2, 30, P[2]); T.fio(0, 23, 0, 30, P[1]); T.pts([[-3, 31], [-3, 32], [2, 31], [3, 32], [-1, 32], [0, 32]], P[2]); T.pts([[-2, 33], [1, 33]], P[3]); },
      boca:["..aaaaaam.", ".mmmmmmm..", "..bblllb..", "...nnnn..."],
      depois(T, P) { [31, 32, 33, 34, 35, 36, 37].forEach((y, i) => T.fio(8 - (i >> 1) * .6, y, 12.4 - i * .45, y, P[2])); },   // maxilar marcado
      frente(T, P, H3) { T.pol([[-13.5, 23], [-14.5, 16], [-14, 9], [-9, 4], [-2, 2], [6, 1.5], [12, 4], [15.5, 9], [15.5, 16], [14, 23], [13, 23], [12.5, 15], [-11.5, 13], [-12.5, 23]], H3[0]);
        mechas(T, [[[-12, 10], [-9, 19], [-6, 10]], [[-8, 10], [-4, 18], [-1, 10]], [[-4, 10], [0, 20], [4, 10]], [[1, 10], [4, 17], [8, 10]], [[6, 10], [10, 16], [13, 10]]], H3);
        [[-10, 8, -4, 4], [-5, 8, 2, 3], [0, 8, 7, 3], [5, 8, 11, 5], [10, 10, 13, 7]].forEach(l => T.fio(...l, H3[1])); T.pts([[-3, 1], [2, 1], [8, 1]], H3[0]); },
      roupa(T, P) { const B = ["#5e434a", "#7a5962", "#422e34"]; ombros(T, B); T.pol([[-6, 42], [6, 42], [1, 50], [-1, 50]], P[0]); T.pol([[-9, 40], [-6, 42], [-1, 50], [-7, 48]], B[1]); T.pol([[9, 40], [6, 42], [1, 50], [7, 48]], B[1]); } },

    gKim:{ fundo:"#9aa7b0", pele:["#ecc09c", "#f8d6b8", "#d09a76", "#a87356"], labio:["#c07468", "#d9958a"], cab:["#23232c", "#4d5164", "#14141a"], iris:"#33231d",
      rosto:[[10, 13], [22, 14], [30, 13.7], [34, 12.5], [37, 10.5], [40, 7.5], [42, 4.5]], orelha:[24, 31], olhoY:23, olhoX:12, sobrY:19, narizY:31, bocaY:35,
      olho:["........", ".KKKKKK.", "KWWIPIW.", ".WWIIIW.", "..nnnn.."], sobr:[".BBBBBBB."],
      nariz(T, P) { T.fio(1, 25, 1, 28, P[2]); T.fio(-1, 26, -1, 29, P[1]); T.pts([[-4, 30], [-4, 31], [3, 30], [3, 31], [-2, 29], [-1, 32], [0, 32]], P[2]); T.pts([[-3, 32], [-2, 32], [1, 32], [2, 32]], P[3]); },
      boca:["..........", "..m....m..", "...mmmm...", "...bllb..."],
      depois(T) { T.pts([[7, 32], [9, 28]], "#7d523f"); },                                                                                         // pintinhas
      tras(T, H3) { T.pol([[-16, 12], [16, 12], [16, 28], [13.5, 36], [10, 41], [-10, 41], [-13.5, 36], [-16, 28]], H3[2]); },
      frente(T, P, H3) { T.pol([[-15, 25], [-16.5, 21], [-16.5, 12], [-12, 5], [-4, 1], [5, 1], [12, 4], [16.5, 11], [16.5, 21], [15, 25], [13.5, 22], [13, 14], [-13, 14], [-13, 22]], H3[0]);
        mechas(T, [[[-16, 10], [-13, 26], [-9, 10]], [[-12, 10], [-10, 23], [-5, 10]], [[-8, 10], [-6, 22], [-2, 10]], [[-5, 10], [-2, 19], [2, 10]], [[-1, 10], [3, 20], [6, 10]], [[4, 10], [8, 22], [11, 10]], [[8, 10], [13, 25], [16, 10]]], H3);
        [[-14, 11, -5, 3], [-9, 10, -1, 3], [-3, 9, 2, 3], [3, 9, 6, 3], [8, 10, 10, 5]].forEach(l => T.fio(...l, H3[1])); T.pol([[13.6, 26], [16.4, 26], [16.4, 29], [15, 32], [13.6, 32]], "#ffffff"); T.pts([[13, 29]], "#c9ced6"); },   // franja comprida e o fone
      roupa(T, P) { const B = ["#2c2f38", "#434855", "#1d1f26"]; ombros(T, B); T.pol([[-7, 41], [7, 41], [4, 45], [-4, 45]], P[0]); for (let x = -20; x <= 20; x += 3) T.fio(x, 47, x, 50, B[1]); T.fio(-6, 44, -3, 46, B[1]); T.fio(-3, 46, 3, 46, B[1]); T.fio(3, 46, 6, 44, B[1]); } },

    gDudu:{ fundo:"#7f8a72", pele:["#efbd9c", "#fbd6bd", "#d69a7a", "#ad6f56"], labio:["#c4695f", "#e08f86"], cab:["#3b2f2e", "#665453", "#261d1d"], iris:"#6b4530",
      rosto:[[10, 11.8], [20, 12.6], [28, 12.2], [33, 10.8], [37, 8.6], [41, 5.8], [44, 3]], orelha:[23, 31], olhoY:23, olhoX:12, sobrY:19, narizY:32, bocaY:37,
      olho:["..LLLL..", ".KKKKKK.", ".WWIPIWK", "..WIIIW.", "...nnn.."], sobr:["BBB......", ".BBBBBB..", "....BBBB."],
      nariz(T, P) { T.fio(1, 22, 1, 29, P[2]); T.fio(-1, 23, -1, 30, P[1]); T.pts([[-3, 31], [-3, 32], [2, 31], [2, 32], [0, 31]], P[2]); T.pts([[-2, 33], [1, 33]], P[3]); },
      boca:["...aaaa.m.", "..mmmmmm..", "...bllb...", "....bb...."],
      depois(T, P) { T.pts([[-9, 31], [-8, 31], [-7, 31], [-9, 32], [-8, 32], [7, 31], [8, 31], [6, 31], [7, 32], [8, 32]], mist(P[0], "#e07a6a", .35)); T.fio(9, 33, 6, 38, P[2]); T.fio(-10, 33, -7, 38, P[2]); },   // maçã do rosto corada
      frente(T, P, H3) { const lado = mist(H3[0], P[0], .28); T.pol([[-13, 24], [-13.5, 14], [-10.5, 14], [-11, 20]], lado); T.pol([[13, 24], [13.5, 14], [10.5, 14], [11, 20]], lado);   // lateral raspada
        T.pol([[-14.5, 15], [-15, 9], [-11, 5], [-4, 3], [5, 3], [11, 4], [15.5, 9], [14.5, 15], [10, 13], [-10, 13]], H3[0]);
        mechas(T, [[[-14, 8], [-12, 17], [-8, 8]], [[-10, 8], [-6, 16], [-3, 8]], [[-5, 8], [-2, 18], [2, 8]], [[0, 8], [4, 16], [7, 8]], [[5, 8], [9, 18], [13, 8]]], H3);
        [[[-14, 9], [-15, 5], [-7, 4]], [[-11, 5], [-6, 1], [0, 4]], [[-4, 4], [3, 0], [6, 4]], [[2, 4], [10, 2], [11, 6]], [[9, 6], [15.5, 5], [14, 10]]].forEach(m => T.pol(m, H3[0]));
        [[-11, 8, -8, 2], [-6, 8, -4, 4], [-1, 8, 1, 2], [4, 8, 7, 3], [9, 9, 12, 5]].forEach(l => T.fio(...l, H3[1])); },
      roupa(T, P) { const B = ["#34343b", "#4d4d58", "#232329"]; ombros(T, B); T.pol([[-5, 42], [5, 42], [2, 48], [-2, 48]], P[0]); T.pol([[-9, 41], [-5, 42], [-1, 49], [-8, 49]], B[1]); T.pol([[9, 41], [5, 42], [1, 49], [8, 49]], B[1]); T.pts([[-4, 44], [-3, 45], [-2, 46], [-1, 46], [0, 46], [1, 46], [2, 45], [3, 44]], "#dfe3ea"); } },

    gAssis:{ fundo:"#5d7388", pele:["#e0b08e", "#f0c8aa", "#c08b6a", "#8c5a42"], labio:["#c0675c", "#dc8c80"], cab:["#1f1a1b", "#443a3a", "#121011"], iris:"#2f1c14",
      rosto:[[9, 12], [18, 13], [28, 12.8], [33, 11.8], [37, 10], [40, 7.5], [43, 4.8]], orelha:[23, 32], olhoY:22, olhoX:12, sobrY:17, narizY:32, bocaY:36,
      olho:[".LLLLLL.", ".LKKKKK.", "KKWIPIWK", ".WWIIIWn", "..nnnnn."], sobr:[".....BBB.", "..BBBBBBB", "BBBBB...."],
      nariz(T, P) { T.fio(2, 21, 2, 29, P[2]); T.fio(3, 21, 2, 25, P[2]); T.fio(0, 22, 0, 30, P[1]); T.fio(-1, 22, -1, 30, P[1]); T.pts([[-3, 31], [-4, 32], [3, 31], [3, 32], [-1, 33], [0, 33]], P[2]); T.pts([[-3, 33], [-2, 33], [1, 33], [2, 33]], P[3]); },
      boca:["...aaaa...", "..mmmmmm..", "..bbllbb..", "...bbbb..."],
      depois(T, P) { T.pts([[7, 32], [9, 34], [5, 35]], "#7a4a38"); T.pts([[-6, 25], [5, 25]], P[2]); T.fio(10, 33, 7, 38, P[2]); },                    // pintinhas na bochecha
      frente(T, P, H3) { const lado = mist(H3[0], P[0], .2); T.pol([[-13.5, 23], [-14, 13], [-11, 12], [-12, 22]], lado); T.pol([[13.5, 23], [14, 13], [11, 12], [12, 22]], lado);
        T.pol([[-14, 15], [-14.5, 8], [-11, 4], [-4, 2], [4, 2], [11, 4], [14.5, 8], [14, 15], [11, 11], [-11, 11]], H3[0]);
        mechas(T, [[[-13, 7], [-11, 14], [-8, 7]], [[-10, 7], [-8, 13], [-5, 7]], [[-7, 7], [-4, 14], [-2, 7]], [[-3, 7], [-1, 13], [2, 7]], [[1, 7], [3, 14], [5, 7]], [[4, 7], [7, 13], [9, 7]], [[8, 7], [10, 14], [13, 7]]], H3);
        [[-13, 5, -14, 2], [-9, 4, -9, 0], [-4, 3, -3, 0], [1, 3, 2, 0], [6, 3, 7, 0], [11, 5, 13, 2]].forEach(l => { T.fio(...l, H3[0]); T.fio(l[0] + 1, l[1], l[2], l[3] + 1, H3[0]); });
        [[-10, 8, -8, 4], [-5, 7, -4, 3], [0, 7, 1, 3], [5, 7, 6, 3], [9, 8, 10, 5]].forEach(l => T.fio(...l, H3[1])); },
      roupa(T, P) { const B = ["#a5a7ac", "#c4c6ca", "#808288"]; ombros(T, B); T.pol([[-14, 44], [-11, 38], [-6, 42], [0, 46], [6, 42], [11, 38], [14, 44], [6, 49], [-6, 49]], B[2]); T.pol([[-13, 44], [-10, 40], [-5, 44], [0, 47], [-5, 49]], B[1]); T.pol([[-5, 42], [5, 42], [2, 46], [-2, 46]], P[2]); T.fio(-4, 47, -4, 50, "#efeff1"); T.fio(4, 47, 4, 50, "#efeff1"); } },

    gMatheus:{ fundo:"#8fae9d", pele:["#e8bb98", "#f6d2b4", "#cc9674", "#a26e54"], labio:["#b66c62", "#d28e82"], cab:["#23232b", "#454653", "#15151b"], iris:"#33221c",
      rosto:[[10, 13.5], [20, 14.5], [28, 14.6], [34, 14], [37, 12.4], [40, 9.8], [42, 8], [43, 6]], orelha:[23, 31], olhoY:23, olhoX:12, sobrY:18, narizY:31, bocaY:35,
      olho:["........", ".KKKKKK.", "KWWIPIW.", "...IIIn.", "..nnnn.."], sobr:["..BBBBBB.", ".BBBBBBBB", "BBB......"],
      nariz(T, P) { T.fio(1, 27, 1, 29, P[2]); T.fio(-1, 26, -1, 30, P[1]); T.pts([[-4, 31], [3, 31], [-4, 30], [3, 30], [-1, 32], [0, 32]], P[2]); T.pts([[-3, 32], [-2, 32], [1, 32], [2, 32]], P[3]); },
      boca:["m........m", ".mmmmmmmm.", "..bbllbb.."],
      depois(T, P) { T.pts([[-3, 40], [-2, 41], [-1, 41], [0, 41], [1, 41], [2, 40]], P[2]); const A = "#7a564c";                                    // óculos retangulares de aro fino
        [[-14, -4], [3, 13]].forEach(([a, b]) => { T.fio(a + 1, 21, b - 1, 21, A); T.fio(a + 1, 29, b - 1, 29, A); T.fio(a, 22, a, 28, A); T.fio(b, 22, b, 28, A); T.pts([[a + 2, 23], [a + 3, 22]], "#ffffff"); }); T.pts([[-3, 23], [-2, 22], [-1, 22], [0, 22], [1, 22], [2, 23]], A); },
      frente(T, P, H3) { T.pol([[-14.5, 26], [-17, 19], [-16, 10], [-10, 4], [-2, 1.5], [6, 2], [13, 6], [16.5, 13], [16.5, 21], [14.5, 26], [14, 17], [9, 11], [-4, 12], [-13, 18]], H3[0]);
        mechas(T, [[[-16, 12], [-14, 21], [-9, 11]], [[-13, 9], [-10, 17], [-4, 9]], [[-8, 9], [-4, 15], [1, 9]], [[-2, 8], [3, 14], [7, 8]], [[4, 8], [9, 14], [12, 9]], [[9, 9], [14, 19], [16, 12]]], H3);
        [[-13, 11, -5, 4], [-8, 10, 0, 3], [-2, 9, 4, 3], [5, 9, 9, 5], [11, 12, 13, 8]].forEach(l => T.fio(...l, H3[1])); },
      roupa(T, P) { const B = ["#34353f", "#4d4f5c", "#22232a"]; ombros(T, B); T.pol([[-10, 40], [10, 40], [3, 50], [-3, 50]], "#dce4ec"); T.pol([[-10, 40], [-7, 41], [-1, 45], [-6, 48]], "#f4f8fb"); T.pol([[10, 40], [7, 41], [1, 45], [6, 48]], "#f4f8fb");
        T.pol([[-3, 44], [3, 44], [2, 47], [3, 50], [-3, 50], [-2, 47]], (x, y) => (x + y) % 6 < 3 ? "#2a2830" : (x + y) % 6 === 3 ? "#ffffff" : "#a59fa0"); T.fio(-12, 41, -4, 50, B[1]); T.fio(-13, 41, -5, 50, B[1]); T.fio(11, 41, 3, 50, B[1]); T.fio(12, 41, 4, 50, B[1]); } }
  };
  function ombros(T, B) { T.pol([[-20, 50], [-19, 46], [-14, 43.5], [-7, 41], [7, 41], [14, 43.5], [19, 46], [20, 50]], (x, y) => x - C < -12 && y < 48 ? B[1] : x - C > 13 ? B[2] : B[0]); }

  const pronto = {};
  function desenha(id) { const G = R[id]; if (!G) return null; if (pronto[id]) return pronto[id];
    const T = tela(), P = G.pele, H3 = G.cab, f = G.rosto, y0 = f[0][0], yF = f[f.length - 1][0];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const d = (x - 14) ** 2 + (y - 10) ** 2; if (!((x < 2 || x > 49) && (y < 2 || y > 47) && (x === 0 || x === 51 || y === 0 || y === 49))) T.set(x, y, mist(G.fundo, d < 420 ? "#ffffff" : "#000000", d < 420 ? .16 : d > 1300 ? .16 : 0)); }
    const fundo = T.p.slice();
    if (G.tras) { T.estreita(FINO); G.tras(T, H3); T.estreita(1); }
    T.pol([[-6, 36], [6, 36], [6.5, 46], [-6.5, 46]], P[2]);                                                   // pescoço, na sombra do queixo
    G.roupa(T, P);
    for (let y = 36; y <= yF + 2; y++) T.fio(-Math.min(5, larg(f, Math.min(y, yF))), y, Math.min(5, larg(f, Math.min(y, yF))), y, P[2]);
    [-1, 1].forEach(l => { const [a, b] = G.orelha, w = larg(f, a + 3); T.pol([[l * (w - 1), a], [l * (w + 1.5), a], [l * (w + 2.5), a + 2], [l * (w + 2), b - 2], [l * (w - 1), b]], l < 0 ? P[0] : P[2]); T.fio(l < 0 ? -w - 1.5 : w + .5, a + 2, l < 0 ? -w - 1 : w, b - 3, P[l < 0 ? 2 : 3]); });
    for (let y = y0; y <= yF; y++) { const w = larg(f, y); for (let x = Math.ceil(C - w - .5); x + .5 <= C + w; x++) { const u = (x + .5 - C) / w, baixo = (y - yF + 5) / 5; T.set(x, y, u > .8 - Math.max(0, baixo) * .25 || y >= yF - .5 ? P[2] : ((x - C + larg(f, 30) * .58) / 3.4) ** 2 + ((y - G.olhoY - 7.5) / 2.4) ** 2 < 1 ? P[1] : P[0]); } }
    // olhos, sobrancelhas, nariz, boca
    const cor = { K:"#2a1916", W:"#f8f1ea", I:G.iris, P:"#140c0a", L:P[2], n:P[2], B:mist(H3[0], P[3], .12), m:"#6f342f", a:G.labio[0], b:G.labio[1], l:mist(G.labio[1], "#ffffff", .3) };
    const ox = C - G.olhoX; [0, 1].forEach(e => { T.letras(ox, G.olhoY, G.olho, cor, e); T.letras(ox - 1, G.sobrY, G.sobr, cor, e);
      const j = G.olho.findIndex(l => l.includes("P")), i = G.olho[j].indexOf("P"); T.set((e ? W - 1 - (ox + i) : ox + i) - 1, G.olhoY + j, "#ffffff"); });   // o brilho fica do mesmo lado nos dois olhos
    G.nariz(T, P); T.letras(C - 5, G.bocaY, G.boca, cor);
    if (G.depois) G.depois(T, P, H3);
    T.estreita(FINO); G.frente(T, P, H3); T.estreita(1);
    // contorno em volta da pessoa
    const dentro = T.p.map((c, i) => c !== fundo[i]), n = T.p.slice();
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (!dentro[i] && ((x && dentro[i - 1]) || (x < W - 1 && dentro[i + 1]) || (y && dentro[i - W]) || (y < H - 1 && dentro[i + W]))) n[i] = "#1a1412"; }
    return pronto[id] = n; }

  return { tem:id => !!R[id], pinta(id, k) { const p = desenha(id); if (!p) return null; const c = document.createElement("canvas"); c.width = Math.round(W * k); c.height = Math.round(H * k); const g = c.getContext("2d");
    p.forEach((cor, i) => { if (!cor) return; const x = i % W, y = (i / W) | 0, a = Math.round(x * k), b = Math.round(y * k); g.fillStyle = cor; g.fillRect(a, b, Math.round((x + 1) * k) - a, Math.round((y + 1) * k) - b); }); return c; } };
})();
