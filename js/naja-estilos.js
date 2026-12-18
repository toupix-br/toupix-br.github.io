/* ================= 18/12 (pedido do quito): ESTAMPAS e CHAPÉUS NOVOS da naja =================
   A naja é um desenho de 32 x 32 (js/naja-e-roda-da-toca.js). O guarda-roupa (js/v6-moedas-e-guarda-roupa.js, najaVestida)
   chama daqui: estampa.antes() pinta ANTES da troca de cor (usa as cores originais, então a estampa acompanha a cor escolhida),
   estampa.depois() pinta DEPOIS (cores fixas: fantasma, arco-íris, fogo). topo = chapéus novos (mesmo jeito dos de antes).
   Arco-íris e fogo também mexem na tela (css/naja-estilos.css). Pra desligar tudo: NAJA_EXTRA_ON = false. */
var NAJA_EXTRA_ON = true;
window.NAJA_EXTRA = (function () {
  const CORPO = ["#25262c", "#454852", "#101014"], BARR = ["#f2c230", "#ffe27a", "#b88a12"], CONT = "#050505";
  const ehCorpo = c => CORPO.includes(c), ehBarr = c => BARR.includes(c);
  const cada = (s, fn) => { for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) { const c = s.p[y * s.w + x]; if (c) fn(x, y, c); } };
  const ruido = (x, y, k) => { const v = Math.sin(x * 12.9898 + y * 78.233 + k * 37.7) * 43758.5453; return v - Math.floor(v); };
  const P = (s, pts, cor) => pts.forEach(([x, y]) => sSet(s, x, y, cor));
  const ARCO = ["#ff5a6e", "#ff9a3d", "#ffd84a", "#5fd47a", "#4fb0ff", "#9a70ff"];

  const est = {
    nLisa: null,
    // anéis da cor da barriga atravessando o corpo (tipo cobra-coral); acompanha a cor escolhida
    nListrada: { antes(s) { cada(s, (x, y, c) => { if (ehCorpo(c) && ((x + y * 2) % 7 === 0 || (x + y * 2) % 7 === 1)) sSet(s, x, y, c === CORPO[2] ? BARR[2] : BARR[0]); }); } },
    // manchas de onça: anel da cor da barriga com o miolo escuro (aparece em qualquer cor)
    nPintada: { antes(s) { for (let cy = 1; cy < s.h; cy += 4) for (let cx = 1 + (cy % 8 ? 2 : 0); cx < s.w; cx += 5) { if (ruido(cx, cy, 1) > .55) continue;
        const pts = [[cx, cy], [cx + 1, cy], [cx, cy + 1], [cx + 1, cy + 1]]; if (!pts.every(([x, y]) => ehCorpo(sGet(s, x, y)))) continue;
        pts.forEach(([x, y], i) => sSet(s, x, y, i === 3 ? CORPO[2] : BARR[2])); } } },
    // escamas: pontinhos claros espalhados pelo corpo
    nBrilho: { depois(s, cor) { const luz = (cor && cor.b[1]) || CORPO[1]; cada(s, (x, y, c) => { if (c === CONT) return; const r = ruido(x, y, 3);
        if (r < .07) sSet(s, x, y, "#ffffff"); else if (r < .2 && (x + y) % 2 === 0) sSet(s, x, y, luz); }); } },
    // meio transparente, contorno azulado
    nFantasma: { depois(s) { cada(s, (x, y, c) => { if (c === CONT) sSet(s, x, y, "#bfe0ffcc"); else if (c.length === 7) sSet(s, x, y, c + "8c"); }); } },
    // o corpo em faixas de arco-íris (a cor anda na tela: css)
    nArco: { depois(s) { cada(s, (x, y, c) => { if (c === CONT || c === "#ff3b30" || c === "#e0332a") return; const i = Math.floor((y + x * .35) / 3) % 6;
        sSet(s, x, y, ARCO[i]); }); } },
    // corpo de fogo (vermelho embaixo, amarelo em cima) e chaminhas na cabeça e no rabo (piscam na tela: css)
    nFogo: { depois(s) { const F = ["#ffe27a", "#ffb43a", "#ff7a2a", "#e0381c", "#9c1f10"];
        cada(s, (x, y, c) => { if (c === CONT || c === "#ff3b30") return; sSet(s, x, y, F[Math.min(4, Math.floor(y / 7))]); });
        P(s, [[19, 2], [20, 1], [21, 2], [22, 0], [23, 2], [24, 1]], "#ffb43a"); P(s, [[20, 2], [22, 1], [22, 2], [23, 3], [21, 3]], "#ffe27a");   // chamas no alto da cabeça
        P(s, [[1, 28], [2, 27], [1, 27], [2, 26]], "#ff7a2a"); P(s, [[2, 28]], "#ffe27a"); } }   // chama na ponta do rabo
  };

  const topo = {
    nGorro(s) { for (let x = 18; x <= 23; x++) for (let y = 1; y <= 2; y++) sSet(s, x, y, y === 1 && (x < 19 || x > 22) ? null : "#e0332a");
      P(s, [[20, 0], [21, 0], [22, 0], [23, 0]], "#e0332a"); P(s, [[24, 0], [25, 0], [24, 1], [25, 1]], "#ffffff"); for (let x = 17; x <= 24; x++) sSet(s, x, 3, "#f5f5f0"); },
    nPalha(s) { for (let x = 15; x <= 26; x++) sSet(s, x, 3, x % 2 ? "#e8c66a" : "#d9b04a"); for (let x = 18; x <= 23; x++) { sSet(s, x, 1, "#e8c66a"); sSet(s, x, 2, "#8a3a1a"); } P(s, [[19, 0], [20, 0], [21, 0], [22, 0]], "#d9b04a"); },
    nFone(s) { for (let x = 18; x <= 23; x++) sSet(s, x, 1, "#2a2a30"); P(s, [[17, 2], [24, 2]], "#2a2a30");
      [[15, 3], [16, 3], [15, 4], [16, 4], [15, 5], [16, 5], [25, 3], [26, 3], [25, 4], [26, 4], [25, 5], [26, 5]].forEach(([x, y]) => sSet(s, x, y, y === 3 ? "#ff8ac0" : "#ff5fa2")); },
    nFlores(s) { for (let x = 17; x <= 24; x++) sSet(s, x, 3, "#3fae5c");
      [[17, "#ff5fa2"], [20, "#ffd257"], [23, "#ffffff"]].forEach(([x, c]) => { P(s, [[x, 2], [x + 1, 2], [x, 1], [x + 1, 1]], c); sSet(s, x + 1, 2, c === "#ffd257" ? "#ff9a3d" : "#ffd257"); }); },
    nChifres(s) { P(s, [[18, 3], [18, 2], [17, 1], [17, 0], [23, 3], [23, 2], [24, 1], [24, 0]], "#e0332a"); P(s, [[19, 3], [22, 3]], "#9c1f1a"); },
    nAureola(s) { P(s, [[18, 0], [19, 0], [20, 0], [21, 0], [22, 0], [23, 0], [17, 1], [24, 1], [18, 2], [19, 2], [20, 2], [21, 2], [22, 2], [23, 2]], "#ffe27a"); P(s, [[19, 0], [22, 2]], "#fff6d0"); }
  };

  const nomes = {
    pt: { nLisa:"Lisa", nListrada:"Listrada", nPintada:"Pintada", nBrilho:"Escamas brilhantes", nFantasma:"Fantasma", nArco:"Arco-íris", nFogo:"Fogo",
          nGorro:"Gorro de Natal", nPalha:"Chapéu de palha", nFone:"Fone de ouvido", nFlores:"Coroa de flores", nChifres:"Chifrinhos", nAureola:"Auréola" },
    en: { nLisa:"Plain", nListrada:"Striped", nPintada:"Spotted", nBrilho:"Shiny scales", nFantasma:"Ghost", nArco:"Rainbow", nFogo:"Fire",
          nGorro:"Santa hat", nPalha:"Straw hat", nFone:"Headphones", nFlores:"Flower crown", nChifres:"Little horns", nAureola:"Halo" }
  };
  addEventListener("DOMContentLoaded", () => { try { Object.assign(STR.pt.v6Itens, nomes.pt); Object.assign(STR.en.v6Itens, nomes.en); } catch (e) {} });
  return { est, topo, nomes };
})();
