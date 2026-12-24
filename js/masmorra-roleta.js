/* ================= MASMORRA · O CAÇA-NÍQUEIS (24/12/2026, pedido do quito: mais detalhado e com mais opções) =================
   A tela da roleta de itens da Masmorra só de chefões. A regra (quais itens existem, o que cada um faz, a votação) fica no masmorra-poker.js; quem chama daqui é o js/masmorra-mesa.js.
   - Os ícones: ROL_ICO, um desenho por item. Item novo: a regra no masmorra-poker.js, o desenho em ROL_ICO, o nome (mIt_) e o efeito (mItd_) nos textos, e em ROL_DURA se ele não durar até a próxima roleta.
   - A máquina: maquina() desenha a parte parada, do tamanho que a tela pedir; maqAnima() desenha o que se mexe (lâmpadas, olhos da caveira, velas, alavanca, faíscas). Os três rolos são botões de verdade, por cima do desenho. */
/* ----- os ícones dos itens, 20 x 20, desenhados por formas; o contorno escuro sai sozinho em volta ----- */
const ROL_N = 20, ROL_PNG = {};
const ROL_ICO = (() => {
  const OURO = ["#8a5a1c", "#c98a2a", "#ffc94a", "#fff0a8"], ACO = ["#5a6678", "#8fa0b4", "#cfdbe6", "#ffffff"], VIDRO = ["#6f8f9c", "#a9c9d2", "#e4f5f7"];
  const poli = (D, L, cor) => { for (let y = 0; y < ROL_N; y++) for (let x = 0; x < ROL_N; x++) { const X = x + .5, Y = y + .5; let d = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) { const [a, b] = L[i], [c, e] = L[j]; if ((b > Y) !== (e > Y) && X < (c - a) * (Y - b) / (e - b) + a) d = !d; } if (d) D(x, y, 1, 1, typeof cor === "function" ? cor(x, y) : cor); } };
  const disco = (D, cx, cy, r, cor) => { for (let y = 0; y < ROL_N; y++) for (let x = 0; x < ROL_N; x++) { const X = x + .5 - cx, Y = y + .5 - cy; if (X * X + Y * Y <= r * r) D(x, y, 1, 1, typeof cor === "function" ? cor(X / r, Y / r) : cor); } };
  const bola = P => (x, y) => { const l = -x * .6 - y * .8; return P[l > .62 ? 3 : l > .15 ? 2 : l > -.45 ? 1 : 0]; };
  return {
    escudo(D) { const F = k => [[10, 1 + k], [18 - k, 4 + k * .6], [17.6 - k, 11], [14 - k * .6, 16 - k * .4], [10, 19 - k * 1.3], [6 + k * .6, 16 - k * .4], [2.4 + k, 11], [2 + k, 4 + k * .6]];
      poli(D, F(0), (x, y) => ACO[x + y < 12 ? 3 : x < 10 ? 2 : 1]); poli(D, F(2), (x, y) => x < 10 ? (y < 9 ? "#5aa2ff" : "#3a7be0") : (y < 9 ? "#2f66c8" : "#234e9e")); D(9, 5, 2, 10, OURO[2]); D(6, 8, 8, 2, OURO[2]); D(9, 5, 1, 10, OURO[3]); D(6, 8, 8, 1, OURO[3]); },
    veneno(D) { D(8, 2, 4, 5, VIDRO[1]); D(8, 2, 1, 5, VIDRO[2]); D(7, 6, 6, 1, VIDRO[0]); D(8, 0, 4, 3, "#8a5a30"); D(8, 0, 1, 3, "#b9824a"); disco(D, 10, 12.6, 6.6, VIDRO[1]); disco(D, 10, 12.6, 5.6, (x, y) => y < -.2 ? "#24402c" : x + y * .4 > .55 ? "#3f8a2c" : x < -.4 ? "#a8f07a" : "#6fd04a"); D(5, 11, 10, 1, "#d6ffb0");
      D(8, 13, 4, 2, "#173a14"); D(8, 13, 1, 1, "#f4ffe0"); D(11, 13, 1, 1, "#f4ffe0"); D(9, 15, 2, 1, "#173a14"); D(7, 16, 1, 1, "#d6ffb0"); D(13, 14, 1, 1, "#d6ffb0"); D(5, 9, 1, 3, "#ffffff"); },
    forca(D) { for (let i = 0; i < 11; i++) { D(17 - i, 1 + i, 2, 1, ACO[3]); D(17 - i, 2 + i, 2, 1, ACO[1]); D(16 - i, 1 + i, 1, 1, ACO[2]); } D(17, 0, 2, 1, ACO[3]); poli(D, [[3, 8], [5, 7], [13, 15], [12, 17]], (x, y) => OURO[x < 8 ? 3 : 2]); for (let i = 0; i < 4; i++) D(5 - i, 13 + i, 2, 2, i % 2 ? "#6b3a20" : "#94552c"); D(0, 17, 3, 3, OURO[2]); D(0, 17, 1, 1, OURO[3]); D(7, 11, 2, 2, "#ff5a6e"); },
    carta(D) { poli(D, [[8, 1], [18, 3], [16, 16], [6, 14]], "#8e2c3a"); poli(D, [[9, 2.4], [16.6, 4], [15, 14.6], [7.4, 13]], (x, y) => (x + y) % 3 ? "#b23a4a" : "#ffd257"); D(12, 7, 2, 2, "#ffd257");
      poli(D, [[1, 5], [11, 4], [12, 18], [2, 19]], "#f7eed8"); poli(D, [[10, 4], [11, 4], [12, 18], [11, 18]], "#cdbf9f"); poli(D, [[6.4, 7.4], [9.4, 11.4], [6.8, 15.6], [3.8, 11.6]], (x, y) => x < 6 ? "#ff7a8c" : "#e0364f"); D(2, 6, 2, 2, "#e0364f"); D(9, 15, 2, 2, "#e0364f"); },
    vida(D) { const c = (x, y) => x + y < 9 ? "#ff9aac" : x + y < 20 ? "#ff4d6d" : "#c42a48"; [[6, 7], [14, 7]].forEach(([x, y]) => disco(D, x, y, 5, (a, b) => c(x + a * 5, y + b * 5))); poli(D, [[1.4, 8.6], [18.6, 8.6], [10, 19]], c); D(5, 5, 9, 4, "#ff4d6d"); D(3, 5, 2, 3, "#fff0f3"); D(5, 4, 2, 1, "#fff0f3"); D(8, 15, 5, 1, "#c42a48"); },
    tempo(D) { [[2, 1], [2, 16]].forEach(([x, y]) => { D(x, y, 16, 3, OURO[1]); D(x, y, 16, 1, OURO[3]); D(x, y + 2, 16, 1, OURO[0]); }); poli(D, [[4, 4], [16, 4], [11, 10], [16, 16], [4, 16], [9, 10]], VIDRO[2]); poli(D, [[6, 6], [14, 6], [10.6, 10], [9.4, 10]], "#f0b43c"); D(9, 9, 2, 5, "#ffd57a"); poli(D, [[5, 16], [15, 16], [10, 11.6]], "#f0b43c"); D(6, 6, 8, 1, "#ffe6a0"); D(3, 4, 1, 12, OURO[1]); D(16, 4, 1, 12, OURO[0]); D(6, 14, 2, 1, "#ffe6a0"); },
    trevo(D) { const V = ["#1f6a2a", "#35963a", "#63cc52", "#b4f590"]; for (let i = 0; i < 7; i++) D(10 + (i > 2 ? 1 : 0) + (i > 5 ? 1 : 0), 12 + i, 2, 1, V[1]); [[6.4, 6], [13.6, 6], [6.4, 11.4], [13.6, 11.4]].forEach(([x, y], i) => { disco(D, x, y, 3.9, bola(V)); }); D(9, 8, 2, 2, V[3]); [[7, 7], [12, 7], [7, 10], [12, 10]].forEach(([x, y]) => D(x, y, 1, 1, V[3])); [[2, 5], [16, 5]].forEach(([x, y]) => D(x, y, 1, 1, V[2])); },
    coroa(D) { poli(D, [[1, 5], [5.6, 10], [10, 2], [14.4, 10], [19, 5], [17, 16], [3, 16]], (x, y) => x + y < 12 ? OURO[3] : x < 12 ? OURO[2] : OURO[1]); D(3, 14, 14, 4, OURO[1]); D(3, 14, 14, 1, OURO[3]); D(3, 17, 14, 1, OURO[0]); D(9, 15, 2, 2, "#ff4d6d"); D(5, 15, 2, 2, "#5aa2ff"); D(13, 15, 2, 2, "#5aa2ff"); [[1, 4], [10, 2], [18, 4]].forEach(([x, y]) => disco(D, x + (x === 10 ? 0 : .5), y, 1.7, "#ff7a8c")); },
    bomba(D) { disco(D, 9, 12, 7.2, bola(["#15151c", "#262632", "#43435a", "#a8a8c8"])); D(5, 8, 2, 2, "#ffffff"); D(11, 3, 4, 4, "#5a5a70"); D(11, 3, 4, 1, "#8a8aa4"); [[14, 2], [15, 1], [16, 1], [17, 2]].forEach(([x, y]) => D(x, y, 1, 2, "#b9824a")); D(17, 3, 2, 2, "#ff7a2a"); D(18, 1, 1, 1, "#ffe07a"); D(19, 3, 1, 1, "#ffe07a"); D(17, 5, 1, 1, "#ffe07a"); D(18, 3, 1, 1, "#fff6c8"); },
    calice(D) { poli(D, [[2, 2], [18, 2], [17, 7], [13, 11], [7, 11], [3, 7]], (x, y) => x < 6 ? OURO[3] : x < 12 ? OURO[2] : OURO[1]); D(3, 1, 14, 3, OURO[0]); D(4, 2, 12, 2, "#c42a48"); D(5, 2, 5, 1, "#ff7a8c"); D(9, 11, 2, 4, OURO[2]); D(8, 12, 4, 1, OURO[3]); D(5, 15, 10, 3, OURO[1]); D(6, 14, 8, 1, OURO[2]); D(5, 15, 10, 1, OURO[3]); D(9, 6, 2, 3, "#ff4d6d"); D(8, 7, 4, 1, "#ff4d6d"); },
    gelo(D) { const G = ["#3f86c4", "#74bdf0", "#b4e4ff", "#ffffff"]; for (let i = 0; i < 9; i++) { D(9, 1 + i * 2, 2, 2, G[i % 2 ? 2 : 1]); } for (let i = -8; i <= 8; i++) { const y = 10 + Math.round(i * .55); D(10 + i - (i < 0 ? 0 : 1), y - 1, 1, 2, G[2]); D(10 + i - (i < 0 ? 0 : 1), 19 - y, 1, 2, G[1]); }
      [[7, 3], [12, 3], [7, 16], [12, 16], [2, 8], [17, 8], [2, 11], [17, 11], [4, 5], [15, 5], [4, 14], [15, 14]].forEach(([x, y]) => D(x, y, 1, 1, G[2])); disco(D, 10, 10, 3, bola(G)); D(9, 9, 2, 2, G[3]); },
    fenix(D) { const F = ["#a82a18", "#e8542a", "#ff9a3a", "#ffe07a"]; poli(D, [[18, 1], [18, 7], [13, 14], [7, 17], [4, 16], [4, 12], [8, 6], [13, 2]], (x, y) => { const d = Math.abs(x + y - 19.5) < 1 ? 3 : 0, e = Math.abs((x - 4) - (16 - y)); return e < 1 ? F[3] : e < 3 ? F[2] : (x + y) % 4 === 0 ? F[0] : F[1]; }); for (let i = 0; i < 6; i++) D(1 + i, 18 - i, 1, 2, "#ffe9b0"); disco(D, 13.4, 6.4, 2.9, "#ffe07a"); disco(D, 13.4, 6.4, 1.9, "#35c4b4"); D(13, 6, 1, 1, "#0d3a4a"); D(9, 4, 1, 1, F[3]); D(16, 11, 1, 1, F[3]); D(6, 9, 1, 1, F[2]); } };
})();
// desenho -> tela, com um contorno escuro de 1 ponto em volta; k = pontos da tela por ponto do desenho
function rolContorna(w, h, k, desenho){
  const L = [], c = document.createElement("canvas"), g = c.getContext("2d"), tem = (x, y) => (L[y] || [])[x]; c.width = (w + 2) * k; c.height = (h + 2) * k;
  desenho((x, y, a, b, cor) => { for (let j = y; j < y + b; j++) for (let i = x; i < x + a; i++) if (i >= 0 && j >= 0 && i < w && j < h) (L[j] = L[j] || [])[i] = cor; });
  for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) { const cor = tem(x, y) || (tem(x - 1, y) || tem(x + 1, y) || tem(x, y - 1) || tem(x, y + 1) ? "#120c08" : null); if (cor) { g.fillStyle = cor; g.fillRect((x + 1) * k, (y + 1) * k, k, k); } }
  return c;
}
const mesaIcone = k => ROL_PNG[k] = ROL_PNG[k] || rolContorna(ROL_N, ROL_N, 4, ROL_ICO[k]).toDataURL();
const ROL_DURA = { escudo:"uso", fenix:"uso", bomba:"prox", vida:"ja" };   // o resto vale até a próxima roleta

/* ----- a máquina ----- */
const CAVEIRA = ["h.......................h", "hh.....................hh", "hHh...................hHh", "hHHh.....bbbbbbb.....hHHh", ".hHHh..bbwwwwwwwbb..hHHh.", "..hHHhbwwwwwwwwwwwbhHHh..", "...hhbwwwwwwwwwwwwwbhh...", ".....bwwwwwwwwwwwwwb.....", ".....bwkkkwwwwwkkkwb.....",
  ".....bwkkkkwwwkkkkwb.....", ".....bwwkkkwkwkkkwwb.....", ".....bbwwwwkkkwwwwbb.....", "......bsswwkwkwwssb......", ".......bswwwwwwwsb.......", ".......bwkwkwkwkwb.......", ".......bwkwkwkwkwb.......", "........bbbbbbbbb........"];
const CAV_COR = { h:"#6b4a34", H:"#b08a5c", b:"#b5a487", w:"#f0e4c8", s:"#cbb996", k:"#1a0a0c" };
const ROL = { topo:17, arco:25, pe:17, alav:13, borda:5 };   // medidas da máquina, em pontos do desenho (cada ponto = --u pixels): o que sobra em volta dos botões. O CSS usa as mesmas
let MAQ = null;   // { u, W, H, fundo, luz:[[x, y]], t0, ... } da roleta aberta
const rolAcaso = n => { const x = Math.sin(n * 91.7) * 43758.5453; return x - Math.floor(x); };
function maquina(e){   // desenha a parte parada, medindo onde ficaram o letreiro, o visor e os botões
  const M = e.querySelector(".mrM"), u = parseFloat(getComputedStyle(M).getPropertyValue("--u")) || 3, r0 = M.getBoundingClientRect(), W = Math.round(r0.width / u), H = Math.round(r0.height / u);
  const cx = q => { const r = (typeof q === "string" ? M.querySelector(q) : q).getBoundingClientRect(); return [Math.round((r.left - r0.left) / u), Math.round((r.top - r0.top) / u), Math.round(r.width / u), Math.round(r.height / u)]; };
  M.querySelectorAll("canvas").forEach(c => { c.width = W; c.height = H; });
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"), R = (x, y, w, h, cor) => { g.fillStyle = cor; g.fillRect(x, y, w, h); };
  const OU = ["#6e4414", "#b07a26", "#e8b23c", "#ffe48a"], VE = ["#3f0f1a", "#6b1c2a", "#96303c", "#c24c50", "#e88078"], K = "#120c08", luz = [];
  const caixa = (x, y, w, h, C) => { R(x, y, w, h, K); R(x + 1, y + 1, w - 2, h - 2, C[1]); R(x + 1, y + 1, w - 2, 1, C[3]); R(x + 1, y + 1, 1, h - 2, C[2]); R(x + 1, y + h - 2, w - 2, 1, C[0]); R(x + w - 2, y + 1, 1, h - 2, C[0]); };
  const [fx, fy, fw, fh] = cx(".mrF"), yf = fy - 7, yff = fy + fh + 5, x0 = ROL.alav - 6, x1 = W - ROL.alav, bw = x1 - x0, meio = Math.round((x0 + x1) / 2), yb = ROL.topo + ROL.arco - 4, ye = H - ROL.pe + 3;
  // sombra no chão
  for (let i = 0; i < 4; i++) R(x0 - 3 + i * 2, H - 4 + i, bw + 6 - i * 4, 1, "#0009");
  // pés de garra
  [[x0 + 2, 1], [x1 - 18, -1]].forEach(([x]) => { R(x, ye + 4, 16, 6, K); R(x + 1, ye + 4, 14, 5, OU[1]); R(x + 1, ye + 4, 14, 1, OU[0]); for (let k = 0; k < 4; k++) { const X = x - 1 + k * 4 + (k > 1 ? 1 : 0); R(X, ye + 7, 5, 6, K); R(X + 1, ye + 7, 3, 4, OU[2]); R(X + 1, ye + 7, 1, 3, OU[3]); R(X + 3, ye + 8, 1, 3, OU[0]); R(X + 1, ye + 11, 3, 1, "#f0e4c8"); } });
  // corpo de esmalte vermelho: claro na esquerda, escuro na direita
  R(x0, yb, bw, ye - yb + 6, K);
  for (let x = 1; x < bw - 1; x++) { const t = x / bw; R(x0 + x, yb + 1, 1, ye - yb + 4, VE[t < .02 ? 1 : t < .05 ? 3 : t < .075 ? 4 : t < .14 ? 3 : t < .8 ? 2 : t < .94 ? 1 : 0]); }
  // moldura dourada em volta e rebites
  const trilho = (x, y, w, h) => { R(x, y, w, h, OU[1]); if (w > h) { R(x, y, w, 1, OU[3]); R(x, y + h - 1, w, 1, OU[0]); } else { R(x, y, 1, h, OU[3]); R(x + w - 1, y, 1, h, OU[0]); } };
  trilho(x0 + 1, yb + 1, bw - 2, 3); trilho(x0 + 1, yb + 1, 3, ye - yb); trilho(x1 - 4, yb + 1, 3, ye - yb);
  const rebite = (x, y) => { R(x, y, 2, 2, OU[0]); R(x, y, 1, 1, OU[3]); };
  for (let y = yb + 8; y < ye - 6; y += 9) if (y < yf || y > yff) { rebite(x0 + 5, y); rebite(x1 - 7, y); }
  // rodapé: degrau largo e a bandeja com brasa
  R(x0 - 3, ye - 1, bw + 6, 7, K); trilho(x0 - 2, ye, bw + 4, 3); R(x0 - 2, ye + 3, bw + 4, 2, VE[1]); R(x0 - 2, ye + 3, bw + 4, 1, VE[3]);
  // o visor
  const [vx, vy, vw, vh] = cx(".mrS"); caixa(vx - 2, vy - 2, vw + 4, vh + 4, OU); R(vx, vy, vw, vh, "#1a0a08"); for (let y = 1; y < vh; y += 2) R(vx, vy + y, vw, 1, "#240e0a"); R(vx, vy, vw, 1, "#0a0403");
  // a moldura dos rolos: dourada, com divisória, joia e setas na linha do prêmio
  caixa(fx - 4, fy - 4, fw + 8, fh + 8, OU); R(fx - 1, fy - 1, fw + 2, fh + 2, K); R(fx - 3, fy + 4, 1, fh - 8, OU[3]);
  const bots = [...M.querySelectorAll(".mrO")].map(cx), jan = cx(".mrJ"), yj = jan[1] + Math.round(jan[3] / 2);
  bots.forEach(([x, y, w, h], i) => { R(x, y, w, h, "#20130d"); R(x, y, w, 1, "#4a3020"); R(x, y, 1, h, "#38241a"); R(x, y + h - 1, w, 1, "#0f0806"); if (i) { const X = Math.round((bots[i - 1][0] + bots[i - 1][2] + x) / 2) - 1; R(X - 1, fy - 1, 4, fh + 2, OU[1]); R(X - 1, fy - 1, 1, fh + 2, OU[3]); R(X + 2, fy - 1, 1, fh + 2, OU[0]);
    [[yj, "#e0364f", "#ff9aac"], [fy + 5, "#2f6fd8", "#9fd0ff"], [fy + fh - 6, "#2f9a4a", "#a8f0b0"]].forEach(([y, a, b]) => { R(X - 2, y - 3, 6, 6, K); R(X - 1, y - 2, 4, 4, a); R(X - 1, y - 2, 2, 1, b); R(X - 1, y - 1, 1, 1, b); }); } });
  [[fx - 5, 1], [fx + fw + 4, -1]].forEach(([x, s]) => { for (let k = 0; k < 5; k++) R(s > 0 ? x + k - 2 : x - k + 2, yj - 4 + k, 1, 9 - k * 2, k === 0 ? K : k < 3 ? "#ff5a4a" : "#ffb0a0"); });
  // a bandeja, embaixo do relógio
  const ty = ye - 1, tw = Math.min(46, bw - 40); R(meio - tw / 2 | 0, ty - 1, tw, 6, K); for (let i = 0; i < tw - 4; i++) R((meio - tw / 2 | 0) + 2 + i, ty + 1, 1, 3, i % 4 === 3 ? "#3a1410" : rolAcaso(i) > .5 ? "#a83a18" : "#5a1c10"); R((meio - tw / 2 | 0) + 1, ty, tw - 2, 1, OU[2]);
  // o letreiro em arco, com o vão escuro e a fileira de lâmpadas
  const ax = Math.min(Math.round(bw * .43), 62), ay = ROL.arco, y0 = ROL.topo, dentro = (x, y, d) => { const a = ax - d, b = ay - 5 - d; return y > y0 + ay ? false : y >= y0 + ay - 5 ? Math.abs(x) <= a : (x * x) / (a * a) + ((y - (y0 + ay - 5)) ** 2) / (b * b) <= 1; };
  for (let y = y0; y <= y0 + ay; y++) for (let x = -ax; x <= ax; x++) if (dentro(x, y, 0)) R(meio + x, y, 1, 1, !dentro(x, y, 1) ? K : !dentro(x, y, 2) ? OU[3] : !dentro(x, y, 5) ? VE[y < y0 + 8 ? 2 : 1] : !dentro(x, y, 6) ? OU[1] : (x * x) / (ax * ax) + ((y - y0 - ay) ** 2) / (ay * ay) < .32 ? "#3a1030" : "#240a20");
  R(meio - ax, y0 + ay, ax * 2 + 1, 2, OU[1]); R(meio - ax, y0 + ay, ax * 2 + 1, 1, OU[3]);
  for (let k = 0, n = Math.round(ax / 3.4); k <= n; k++) { const t = Math.PI * (1 - k / n), x = Math.round(meio + Math.cos(t) * (ax - 3.5)), y = Math.round(y0 + ay - 5 - Math.sin(t) * (ay - 8.5)); if (Math.abs(x - meio) > 9 || y > y0 + 9) luz.push([x, y]); }
  // lâmpadas também descendo pelos dois lados dos rolos
  for (let y = fy + 3; y < fy + fh - 2; y += 7) if (Math.abs(y - yj) > 6 && fx - x0 > 14) { luz.push([x0 + 8, y]); luz.unshift([x1 - 9, y]); }
  // velas nos ombros
  const vela = [x0 + 9, x1 - 13]; vela.forEach((x, k) => { const h = 8 + k * 2; R(x - 2, yb - 2, 8, 3, K); R(x - 1, yb - 2, 6, 2, OU[1]); R(x - 1, yb - 2, 6, 1, OU[3]); R(x - 1, yb - 2 - h, 6, h, K); R(x, yb - 1 - h, 4, h - 1, "#e6d8bd"); R(x, yb - 1 - h, 1, h - 1, "#fff6e0"); R(x + 3, yb - 1 - h, 1, h - 1, "#b5a487"); R(x + (k ? 0 : 3), yb - h + 1, 1, 4, "#fff6e0"); });
  // a caveira de chifre em cima do letreiro
  const cav = rolContorna(25, 17, 1, D => CAVEIRA.forEach((l, y) => [...l].forEach((ch, x) => { if (CAV_COR[ch]) D(x, y, 1, 1, CAV_COR[ch]); }))); g.drawImage(cav, meio - 13, 1);
  // a base da alavanca
  const ya = yj - 6; caixa(x1 - 1, ya, 6, 13, OU); rebite(x1 + 1, ya + 2); rebite(x1 + 1, ya + 9);
  return { u, W, H, fundo:c, luz, olho:[[meio - 5, 11], [meio + 4, 11]], vela:vela.map((x, k) => [x + 1, yb - 3 - (8 + k * 2)]), alav:[x1 + 4, yj], bots };
}
function maqAnima(){   // um quadro: lâmpadas correndo, olhos, velas, alavanca e, no fim, as faíscas em volta do item que ganhou
  const e = $("mRol"), Q = MAQ; if (!Q || e.classList.contains("hide")) return maqPara();
  const t = performance.now() - Q.t0, [a, b] = e.querySelectorAll(".mrM canvas"), g = a.getContext("2d"), x2 = b.getContext("2d"), R = (x, y, w, h, cor, G) => { (G || g).fillStyle = cor; (G || g).fillRect(x, y, w, h); }, f = Math.floor(t / 90), gira = t < Q.para && !REDUZ, fim = Q.fim ? performance.now() - Q.fim : 0;
  g.clearRect(0, 0, Q.W, Q.H); g.drawImage(Q.fundo, 0, 0);
  const passo = Math.floor(t / (gira ? 70 : 260));
  Q.luz.forEach(([x, y], i) => { const on = REDUZ ? i % 2 === 0 : fim ? Math.floor(fim / 170) % 2 === 0 || fim > 2400 : gira ? (i + passo) % 4 === 0 : (i + passo) % 2 === 0; if (on) { g.globalCompositeOperation = "lighter"; R(x - 2, y - 1, 5, 3, "#ffb03c30"); R(x - 1, y - 2, 3, 5, "#ffb03c30"); g.globalCompositeOperation = "source-over"; } R(x - 1, y - 1, 3, 3, on ? "#ffc94a" : "#5a3218"); R(x - 1, y - 1, 2, 2, on ? "#fff6c8" : "#7a4a26"); });
  const pisca = !fim && !gira && t % 3400 < 120; Q.olho.forEach(([x, y]) => { if (pisca) return; const forte = gira || fim; g.globalCompositeOperation = "lighter"; R(x - 2, y - 2, 5, 4, forte ? "#ff5a2a55" : "#ff5a2a26"); g.globalCompositeOperation = "source-over"; R(x - 1, y - 1, 3, 2, forte ? "#ff7a2a" : "#c8401c"); R(x, y - 1, 1, 1, forte ? "#fff0a8" : "#ffb03c"); if (forte && !REDUZ) R(x + (f % 3) - 1, y - 3 - f % 2, 1, 1, "#ff9a3a"); });
  Q.vela.forEach(([x, y], k) => { const s = REDUZ ? 0 : (f + k * 2) % 3; g.globalCompositeOperation = "lighter"; R(x - 4, y - 5, 10, 8, "#ff8c321c"); R(x - 2, y - 7, 6, 11, "#ff8c321c"); g.globalCompositeOperation = "source-over"; R(x, y - 3, 2, 4, "#ff9a3a"); R(x + (s === 1 ? 1 : 0), y - 5 + (s === 2 ? 1 : 0), 1, 3, "#ff9a3a"); R(x, y - 1, 1, 2, "#fff0a8"); });
  // a alavanca desce no começo e volta
  const p = REDUZ ? 0 : t < 240 ? t / 240 : t < 760 ? 1 - (t - 240) / 520 : 0, ang = p * p * (3 - 2 * p) * 2.3, [ax, ay] = Q.alav, L = 21, bx = ax + 2, by = Math.round(ay - Math.cos(ang) * L), n = Math.abs(by - ay);
  for (let i = 0; i <= n; i++) { const y = ay + Math.sign(by - ay) * i; R(bx - 1, y, 4, 1, "#120c08"); R(bx, y, 1, 1, "#ffffff"); R(bx + 1, y, 1, 1, "#8fa0b4"); } R(bx - 2, ay - 2, 6, 5, "#120c08"); R(bx - 1, ay - 1, 4, 3, "#b07a26"); R(bx - 1, ay - 1, 4, 1, "#ffe48a");
  for (let y = -5; y <= 5; y++) { const w = Math.round(Math.sqrt(27 - y * y)); R(bx + 1 - w, by + y, w * 2, 1, "#120c08"); } for (let y = -4; y <= 4; y++) { const w = Math.round(Math.sqrt(17.5 - y * y)); R(bx + 1 - w, by + y, w * 2, 1, y < 1 ? "#e0364f" : "#a82438"); } R(bx - 2, by - 3, 2, 2, "#ffd0d8"); R(bx - 2, by - 1, 1, 1, "#ff8a9c");
  // quem ganhou: brilho atrás e faíscas por cima
  x2.clearRect(0, 0, Q.W, Q.H); const B = fim && Q.bots[Q.ven]; if (B && !REDUZ && fim < 2600) for (let i = 0; i < 34; i++) { const q = (fim - i * 22) / 1000; if (q < 0 || q > 1.1) continue; const an = rolAcaso(i) * 6.28, v = 20 + rolAcaso(i + 50) * 34, x = Math.round(B[0] + B[2] / 2 + Math.cos(an) * v * q * 1.5), y = Math.round(B[1] + B[3] * .3 + Math.sin(an) * v * q + 30 * q * q), cor = ["#fff6c8", "#ffd257", "#ff9a3a", "#8ad4ff"][i % 4]; if (q < .8) { R(x - 1, y, 3, 1, cor, x2); R(x, y - 1, 1, 3, cor, x2); } else R(x, y, 1, 1, cor, x2); }
}
const maqPara = () => { if (MAQ) clearInterval(MAQ.bate); MAQ = null; };
function maqLiga(op){   // monta (ou remonta, quando a tela muda de tamanho) sem recomeçar os rolos
  const v = MAQ || {}; clearInterval(v.bate); MAQ = { ...maquina($("mRol")), t0:v.t0 || performance.now(), para:1000 + (op - 1) * 350, fim:v.fim, ven:v.ven }; maqAnima(); if (MAQ && !REDUZ) MAQ.bate = setInterval(maqAnima, 60);
}
addEventListener("resize", () => { if (MAQ) maqLiga($("mRol").querySelectorAll(".mrO").length); });

/* ----- a tela: três rolos giram e param em 3 itens; cada um vota num (dá pra trocar de ideia) e o mais votado vale pra sala toda ----- */
function mesaRoleta(g, r){
  const m = g.m, e = $("mRol"), pl = r.players || {}, lv = r.live || {}, eu = ON.uid, op = m.op || [], naSala = g.order.filter(u => pl[u]), so = naSala.length < 2, chave = m.a + m.f;
  if (RACE.rol !== m.a) {   // rolos girando: param um de cada vez
    RACE.rol = m.a; RACE.vt = null; maqPara(); show("cdown", false); mode = "raceMsg"; const I = MASM_POKER.ITENS, n = I.length * 2, foto = k => `<img src="${mesaIcone(k)}" alt="">`, tira = (k, i) => I.concat(I).map((x, j) => foto(I[(j * 5 + i * 3) % I.length])).join("") + foto(k) + foto(I[(I.indexOf(k) + 4) % I.length]);
    e.innerHTML = `<div class="mrM"><canvas aria-hidden="true"></canvas><div class="mrT">${tr("mRolTit")}</div><div class="mrS" role="status"></div><div class="mrF" style="--n:${n}">${op.map((k, i) => `<button type="button" class="mrO" data-i="${i}" style="--i:${i}"><span class="mrJ"><span class="mrR">${tira(k, i)}</span></span><b>${tr("mIt_" + k)}</b><small>${tr("mItd_" + k)}</small><i class="mrD">${tr("mDur_" + (ROL_DURA[k] || "2"), { n:MASM_POKER.ROLETA_CADA })}</i><em></em></button>`).join("")}</div><div class="mrB"><i style="animation-duration:${Math.max(.1, (m.t - FB.now()) / 1000)}s"></i></div><canvas aria-hidden="true"></canvas></div>`;
    e.classList.toggle("so", so); e.classList.remove("hide", "fim"); document.body.classList.add("masmRol"); if (!REDUZ) for (let i = 0; i < 14; i++) setTimeout(() => { if (RACE && RACE.rol === m.a) SOM.tique(false); }, i * 120); op.forEach((k, i) => setTimeout(() => { if (RACE && RACE.rol === m.a) SOM.passou(); }, REDUZ ? 0 : 1000 + i * 350));
  }
  const votos = m.f === "sorte" ? { ...(m.vt || {}) } : Object.fromEntries(naSala.map(u => { const c = u === eu ? { vt:RACE.vt } : oViva(lv, u, "c", g), v = c && c.vt; return v && v.a === m.a ? [u, v.i] : null; }).filter(Boolean));
  e.querySelectorAll(".mrO").forEach((b, i) => { const q = Object.keys(votos).filter(u => votos[u] === i); b.classList.toggle("meu", votos[eu] === i); b.querySelector("em").textContent = so ? "" : q.map(u => u === eu ? tr("mVc") : (pl[u] || {}).name || "?").join(", "); b.dataset.n = so || !q.length ? "" : q.length; b.classList.toggle("ganhou", m.f === "sorte" && m.ven === i); });
  e.querySelector(".mrS").textContent = m.f === "sorte" ? tr(m.emp && !so ? "mRolEmpate" : so ? "mRolSeu" : "mRolGanhou", { n:tr("mIt_" + op[m.ven]) }) : tr(so ? "mRolEscolha" : "mRolVote");
  if (!MAQ) maqLiga(op.length);
  if (m.f === "sorte" && RACE.rolF !== chave) { RACE.rolF = chave; e.classList.add("fim"); MAQ.fim = performance.now(); MAQ.ven = m.ven; if (REDUZ) maqAnima(); SOM.pousa(4); vib([40, 50, 120]); if (!m.inf) { vidas = (m.v || {})[eu] ?? vidas; } }
}
function mesaVota(i){ const m = RACE && RACE.m; if (!m || m.f !== "rol" || !(i >= 0 && i < (m.op || []).length) || RACE.acabou) return; RACE.vt = { a:m.a, i }; SOM.clique(); corridaPublica(); mesaRoleta(ON.room.game, ON.room); }
function mesaSaiRoleta(){ const e = $("mRol"); if (e && !e.classList.contains("hide")) { e.classList.add("hide"); maqPara(); document.body.classList.remove("masmRol"); } }
(function(){
  const rol = document.createElement("div"); rol.id = "mRol"; rol.className = "hide"; rol.setAttribute("role", "dialog"); document.body.appendChild(rol);
  rol.addEventListener("click", e => { const b = e.target.closest(".mrO"); if (b) mesaVota(+b.dataset.i); });
  document.addEventListener("keydown", e => { if (rol.classList.contains("hide")) return; const n = "123".indexOf(e.key); if (n >= 0) { e.preventDefault(); mesaVota(n); } });
  // parede e chão de pedra, em ladrilho que se repete
  const ladrilho = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); f((x, y, a, b, cor) => { g.fillStyle = cor; g.fillRect(x, y, a, b); }); return `url(${c.toDataURL()})`; };
  const parede = ladrilho(48, 32, R => { R(0, 0, 48, 32, "#130b12"); for (let l = 0; l < 4; l++) for (let k = -1; k < 4; k++) { const x = k * 16 + (l % 2) * 8, t = rolAcaso(l * 7 + (k + 3) % 3); R(x, l * 8, 15, 7, t > .6 ? "#2c2029" : t > .3 ? "#261b24" : "#20161e"); R(x, l * 8, 15, 1, "#3a2b35"); R(x + 14, l * 8, 1, 7, "#1a1118"); if (t > .75) { R(x + 4, l * 8 + 3, 3, 1, "#160d14"); R(x + 6, l * 8 + 4, 1, 2, "#160d14"); } } });
  const chao = ladrilho(40, 24, R => { R(0, 0, 40, 24, "#0f080c"); for (let l = 0; l < 3; l++) for (let k = -1; k < 3; k++) { const x = k * 20 + (l % 2) * 10; R(x, l * 8, 19, 7, l === 0 ? "#3a2a2c" : l === 1 ? "#302224" : "#261a1c"); R(x, l * 8, 19, 1, l === 0 ? "#54403f" : "#3f2e30"); } });
  const st = document.createElement("style"); st.textContent = `
  #mRol { position:fixed; inset:0; z-index:5; overflow:hidden; display:flex; align-items:center; justify-content:center; padding:0 6px; box-sizing:border-box; background:radial-gradient(ellipse at 50% 42%, #ff8a3a26, transparent 46%), radial-gradient(ellipse at 50% 45%, transparent 30%, #060305e6 82%), ${parede} 50% 0 / 192px 128px; image-rendering:pixelated; font-family:var(--display); color:var(--cream); text-align:center; } #mRol.hide { display:none; }
  #mRol .mrM { --u:3px; --j:clamp(66px, 20vw, 88px); position:relative; z-index:0; width:min(440px, 100%); box-sizing:border-box; padding:calc(var(--u) * ${ROL.topo}) calc(var(--u) * ${ROL.alav + ROL.borda + 5}) calc(var(--u) * ${ROL.pe + 4}) calc(var(--u) * ${ROL.alav + ROL.borda - 1}); }
  @media (max-width:479px) { #mRol .mrM { padding-left:calc(var(--u) * ${ROL.alav - 6 + 10}); padding-right:calc(var(--u) * ${ROL.alav + 10}); } }
  @media (min-width:760px) and (min-height:640px) { #mRol .mrM { --u:4px; --j:118px; width:744px; padding-left:calc(var(--u) * ${ROL.alav + ROL.borda + 5}); padding-right:calc(var(--u) * ${ROL.alav + ROL.borda + 11}); } }
  #mRol .mrM::before { content:""; position:absolute; z-index:-1; left:-100vw; right:-100vw; top:calc(100% - var(--u) * 9); height:100vh; background:linear-gradient(#0000 0, #060305 170px), ${chao} 50% 0 / 160px 96px; border-top:var(--u) solid #120c08; image-rendering:pixelated; }
  #mRol canvas { position:absolute; left:0; top:0; width:100%; height:100%; image-rendering:pixelated; pointer-events:none; z-index:-1; } #mRol canvas:last-child { z-index:3; }
  #mRol .mrT { height:calc(var(--u) * ${ROL.arco}); box-sizing:border-box; padding-top:calc(var(--u) * 9); display:flex; align-items:center; justify-content:center; font-size:calc(var(--u) * 7); font-weight:700; letter-spacing:1px; color:#ffd257; text-shadow:2px 2px 0 #120c08, 0 0 12px #ff8a3a; white-space:nowrap; }
  #mRol .mrS { display:flex; align-items:center; justify-content:center; margin:calc(var(--u) * 5) auto calc(var(--u) * 7); width:86%; min-height:calc(var(--u) * 11); padding:2px 6px; box-sizing:border-box; font-size:clamp(11px, 3.1vw, 15px); line-height:1.25; color:#ffb84a; text-shadow:0 0 6px #ff7a2a; }
  #mRol .mrF { display:flex; gap:calc(var(--u) * 5); }
  #mRol .mrO { position:relative; flex:1 1 0; min-width:0; display:flex; flex-direction:column; align-items:center; gap:5px; padding:calc(var(--u) * 2) 3px 8px; background:none; border:0; color:var(--cream); font-family:var(--display); cursor:pointer; -webkit-tap-highlight-color:transparent; } #mRol .mrO:focus-visible { outline:3px solid #ffd257; } #mRol .mrO:hover { background:#ffd25714; } #mRol .mrO.meu { background:#ffd25726; box-shadow:inset 0 0 0 3px #ffd257; }
  #mRol .mrJ { position:relative; display:block; width:100%; max-width:var(--j); height:calc(var(--j) * 1.14); overflow:hidden; background:#f3e8cf; border:var(--u) solid #120c08; box-sizing:border-box; } #mRol .mrJ::after { content:""; position:absolute; inset:0; background:linear-gradient(90deg, transparent 76%, #ffffff40 76% 86%, transparent 86%), linear-gradient(#2a1a14e6, #2a1a1400 24% 74%, #2a1a14e6); }
  #mRol .mrR { display:block; transform:translateY(calc(var(--j) * (.12 - var(--n) * .84))); animation:mGira calc(1s + var(--i) * .35s) cubic-bezier(.2, .55, .35, 1) both; } #mRol .mrR img { display:block; box-sizing:content-box; height:calc(var(--j) * .8); width:auto; margin:0 auto; padding:calc(var(--j) * .02) 0; image-rendering:pixelated; }
  #mRol .mrO b { font-size:clamp(10px, 2.9vw, 15px); line-height:1.15; min-height:2.3em; display:flex; align-items:center; color:#ffd257; } #mRol .mrO small { font-family:var(--ui); font-size:clamp(11px, 2.9vw, 14px); line-height:1.25; color:#f0e4cc; flex:1; } #mRol .mrD { font-family:var(--ui); font-style:normal; font-size:clamp(10px, 2.7vw, 12px); line-height:1; padding:4px 5px; white-space:nowrap; background:#120c08; color:#ffb84a; border:1px solid #6e4414; } #mRol .mrO em { font-family:var(--ui); font-style:normal; font-size:11px; min-height:14px; color:#8ad4ff; overflow-wrap:anywhere; } #mRol.so .mrO em { display:none; }
  #mRol .mrO:not([data-n=""])::after { content:attr(data-n); position:absolute; top:-9px; right:-6px; min-width:24px; line-height:24px; background:#ffd257; color:#120c08; border:2px solid #120c08; font-size:14px; font-weight:700; }
  #mRol .mrB { height:calc(var(--u) * 3); margin:calc(var(--u) * 7) 8% 0; background:#120c08; box-shadow:0 0 0 var(--u) #120c08; } #mRol .mrB i { display:block; position:relative; height:100%; background:linear-gradient(#fff0a8 34%, #ffb03c 34% 67%, #c8621c 67%); animation:mEsvai linear both; } #mRol .mrB i::after { content:""; position:absolute; right:calc(var(--u) * -1); top:calc(var(--u) * -1); width:calc(var(--u) * 2); height:calc(var(--u) * 5); background:#fff6c8; box-shadow:0 0 10px 3px #ff8a3a; }
  #mRol.fim .mrB { visibility:hidden; } #mRol.fim .mrO { pointer-events:none; } #mRol.fim .mrO:not(.ganhou) { opacity:.28; } #mRol .mrO.ganhou { background:#ffd25733; box-shadow:inset 0 0 0 3px #ffd257, 0 0 30px #ffd25788; } #mRol .mrO.ganhou .mrJ { animation:mBate .4s cubic-bezier(.2, 1.6, .5, 1) both; }
  #mRol .mrO b, #mRol .mrO small, #mRol .mrD { animation:mSurge .2s calc(1s + var(--i) * .35s) both; }   /* o nome só aparece quando o rolo dele para */
  @keyframes mSurge { from { opacity:0; } } @keyframes mGira { from { transform:translateY(0); } 90% { transform:translateY(calc(var(--j) * (.2 - var(--n) * .84))); } } @keyframes mEsvai { from { width:100%; } to { width:0; } }
  @media (max-height:560px) { #mRol .mrM { --u:2px; --j:62px; width:min(560px, 100%); } #mRol .mrO b { min-height:0; } #mRol .mrT { font-size:15px; } }
  @media (prefers-reduced-motion: reduce) { #mRol .mrR, #mRol .mrO, #mRol .mrO * { animation:none !important; } }`;
  document.head.appendChild(st);
  Object.assign(STR.pt, { mRolTit:"CAÇA-NÍQUEIS", mRolVote:"vote num item: o mais votado vale pra todo mundo", mRolEscolha:"escolha um item", mRolGanhou:"{n} venceu! vale pra todo mundo", mRolSeu:"{n} é seu!", mRolEmpate:"empate! a máquina decidiu: {n}", mDur_2:"{n} chefões", mDur_uso:"até usar", mDur_prox:"no próximo", mDur_ja:"na hora",
    mIt_escudo:"ESCUDO", mIt_veneno:"VENENO", mIt_forca:"FORÇA", mIt_carta:"CARTA EXTRA", mIt_vida:"VIDA", mIt_tempo:"AMPULHETA", mIt_trevo:"TREVO", mIt_coroa:"COROA", mIt_bomba:"BOMBA", mIt_calice:"CÁLICE", mIt_gelo:"GELO", mIt_fenix:"FÊNIX",
    mItd_escudo:"segura o próximo golpe", mItd_veneno:"tira 10% da vida dele por rodada", mItd_forca:"suas cartas batem 50% mais", mItd_carta:"+1 resposta por rodada", mItd_vida:"+1 ❤ pra quem perdeu", mItd_tempo:"+8 segundos por rodada", mItd_trevo:"sua COMUM vira RARA", mItd_coroa:"o combo multiplica +1", mItd_bomba:"ele já chega sem 30% da vida", mItd_calice:"+1 ❤ a cada chefão que cair", mItd_gelo:"ele não ataca na 1ª rodada", mItd_fenix:"ia cair? volta com 1 ❤",
    mGelado:"CONGELADO!", mGelado2:"ele não ataca nesta rodada", mBum:"BUM!", mBomba:"a bomba explodiu nele: 30% da vida já foi", mFenix:"fênix!", mFenixSegurou:"A FÊNIX TE SEGUROU COM 1 ❤" });
  Object.assign(STR.en, { mRolTit:"SLOT MACHINE", mRolVote:"vote for an item: the most voted goes to everyone", mRolEscolha:"pick an item", mRolGanhou:"{n} wins! everyone gets it", mRolSeu:"{n} is yours!", mRolEmpate:"tie! the machine picked: {n}", mDur_2:"{n} bosses", mDur_uso:"until used", mDur_prox:"next boss", mDur_ja:"right away",
    mIt_escudo:"SHIELD", mIt_veneno:"POISON", mIt_forca:"POWER", mIt_carta:"EXTRA CARD", mIt_vida:"LIFE", mIt_tempo:"HOURGLASS", mIt_trevo:"CLOVER", mIt_coroa:"CROWN", mIt_bomba:"BOMB", mIt_calice:"CHALICE", mIt_gelo:"ICE", mIt_fenix:"PHOENIX",
    mItd_escudo:"blocks the next hit", mItd_veneno:"10% of its health per round", mItd_forca:"your cards hit 50% harder", mItd_carta:"+1 answer per round", mItd_vida:"+1 ❤ if you lost any", mItd_tempo:"+8 seconds per round", mItd_trevo:"your COMMON turns RARE", mItd_coroa:"combos multiply +1", mItd_bomba:"it arrives missing 30% health", mItd_calice:"+1 ❤ for every boss you beat", mItd_gelo:"it can't attack on round 1", mItd_fenix:"about to fall? stay at 1 ❤",
    mGelado:"FROZEN!", mGelado2:"it won't attack this round", mBum:"BOOM!", mBomba:"your bomb went off: 30% of its health is gone", mFenix:"phoenix!", mFenixSegurou:"THE PHOENIX SAVED YOU WITH 1 ❤" });
})();
