/* ================= 23/12 (pedido do quito): Roda da Toca / Naja Party caprichada =================
   Pinta por cima do fundo parado da toca (drawToca, no js/naja-e-roda-da-toca.js), uma vez por desenho:
   - musgo e samambaias na beira da arena;
   - uma pele de cobra trocada largada no chão (a naja mora aqui);
   - tufos de cogumelos com brilho nos cantos de baixo;
   - teias nos cantos de cima e pedrinhas soltas no chão.
   Nada roda a mais por quadro.
   Pra voltar como era: troque TOCA_CAPRICHO pra false. */
var TOCA_CAPRICHO = true;
(function () {
  if (!TOCA_CAPRICHO || typeof drawToca !== "function") return;
  const original = drawToca;
  const R = (x, y, s) => { let q = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1274126177); q = Math.imul(q ^ (q >>> 13), 1274126177); return ((q ^ (q >>> 16)) >>> 0) / 4294967296; };

  function enfeita() {
    const T = window.TOCA || (typeof TOCA !== "undefined" ? TOCA : null), c = document.getElementById("tocaC"); if (!T || !c || !T.A) return;
    const g = c.getContext("2d"), A = T.A, cw = T.cw, ch = T.ch;
    const px = (x, y, cor) => { g.fillStyle = cor; g.fillRect(Math.round(x), Math.round(y), 1, 1); };
    const spr = (linhas, x, y, pal) => linhas.forEach((l, j) => { for (let i = 0; i < l.length; i++) { const cor = pal[l[i]]; if (cor) px(x + i, y + j, cor); } });
    const naArena = (fi, e) => [A.x + Math.cos(fi) * A.rx * e, A.y + Math.sin(fi) * A.ry * e];
    const longeDoBuraco = (x, y) => !T.P || ((x - T.P.x) / (T.P.rx + 4)) ** 2 + ((y - T.P.y) / (T.P.ry + 4)) ** 2 > 1;

    // musgo e samambaias na beira da arena (só na metade de baixo e nos lados, onde não tem gente sentada na frente)
    const n = Math.round((A.rx + A.ry) * 0.9);
    for (let k = 0; k < n; k++) { const fi = k / n * Math.PI * 2 + R(k, 1, 7) * .05, [x, y] = naArena(fi, 1.02 + R(k, 2, 7) * .05);
      if (R(k, 3, 7) < .45) continue; px(x, y, R(k, 4, 7) < .5 ? "#3f6a2a" : "#2c4a1f"); if (R(k, 5, 7) < .4) px(x, y - 1, "#5e8f35"); }
    for (let k = 0; k < 9; k++) { const fi = Math.PI * (.08 + k * .105), [x0, y0] = naArena(fi, 1.06), x = Math.round(x0), y = Math.round(y0);   // samambaias
      if (y < A.y) continue; spr(["g.g.g", ".ggg.", "g.g.g", "..g.."], x - 2, y - 4, { g: k % 2 ? "#4f7a2f" : "#3a5f24" }); }

    // pele de cobra trocada no chão da arena
    { const [x0, y0] = naArena(Math.PI * .15, .62); if (longeDoBuraco(x0, y0)) { const comp = Math.max(14, Math.round(A.rx * .22));
      for (let i = 0; i < comp; i++) { const x = Math.round(x0 - comp / 2 + i), y = Math.round(y0 + Math.sin(i * .45) * 2), w = i < 2 || i > comp - 3 ? 1 : i < 5 || i > comp - 6 ? 2 : 3;
        for (let j = 0; j < w; j++) px(x, y + j, (i + j) % 2 ? "#d8c89a" : "#b8a474"); if (i % 3 === 0 && w > 1) px(x, y, "#f0e4c0"); }
      px(x0 - comp / 2 - 1, y0 - 1, "#d8c89a"); px(x0 - comp / 2 - 2, y0, "#d8c89a"); } }

    // pedrinhas soltas no chão
    for (let k = 0; k < 26; k++) { const [x, y] = naArena(R(k, 6, 9) * Math.PI * 2, .25 + R(k, 7, 9) * .65); if (!longeDoBuraco(x, y)) continue;
      px(x, y, "#5a4434"); px(x + 1, y, "#3a2a20"); if (R(k, 8, 9) < .5) px(x, y - 1, "#7a5e48"); }

    // tufos de cogumelos nos cantos de baixo (brilho pintado uma vez, sem custo por quadro)
    [[cw * .2, ch * .9], [cw * .8, ch * .88], [cw * .06, ch * .72], [cw * .94, ch * .7]].forEach(([x0, y0], m) => {
      for (let q = 0; q < 3; q++) { const x = Math.round(x0 + (q - 1) * 3 + R(q, m, 11) * 2), y = Math.round(y0 + (q % 2)), a = 1 + (R(q, m, 12) * 2 | 0);
        for (let k = 0; k < a; k++) px(x, y - k, "#d8e8e0"); px(x - 1, y - a, "#36c8c8"); px(x, y - a, "#a8fff4"); px(x + 1, y - a, "#2a9a9a"); px(x, y - a - 1, "#57e0e6");
        const gr = g.createRadialGradient(x, y - a, 0, x, y - a, 5); gr.addColorStop(0, "rgba(120,230,240,.28)"); gr.addColorStop(1, "rgba(120,230,240,0)"); g.fillStyle = gr; g.fillRect(x - 5, y - a - 5, 10, 10); } });   // brilho fixo, pintado uma vez

    // teias nos cantos de cima
    g.globalAlpha = .35; g.fillStyle = "#d8d8e8";
    [[0, 1], [cw - 1, -1]].forEach(([x0, d]) => { const s = Math.max(8, Math.round(Math.min(cw, ch) * .09));
      for (let k = 0; k < s; k++) { g.fillRect(x0 + d * k, 0, 1, 1); g.fillRect(x0, k, 1, 1); g.fillRect(x0 + d * k, k, 1, 1); }
      [.4, .75].forEach(f => { const a = Math.round(s * f); for (let k = 0; k <= a; k++) g.fillRect(x0 + d * k, a - k, 1, 1); }); });
    g.globalAlpha = 1;
  }

  drawToca = function () { const r = original.apply(this, arguments); try { enfeita(); } catch (e) {} return r; };
})();
