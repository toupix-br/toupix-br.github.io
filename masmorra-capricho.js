/* ================= MASMORRA · CAPRICHO NO CHÃO E NOS CANTOS (20/12/2026, pedido do quito) =================
   Desenha por cima da arte parada de cada sala (masmorra-arte.js), no mesmo quadro "meio", UMA vez por sala:
   - todas as salas: limo e matinho no pé da parede, pedrinhas e rachaduras no chão;
   - Armaduras: escudo e espada caídos no chão;
   - Prisão: poças d'água refletindo as tochas, um ratinho e uma algema quebrada;
   - Biblioteca: tapete redondo bordado, folhas soltas, livro aberto e uma vela;
   - Cripta: velas no chão com luz e flores murchas;
   - Sala secreta: moedas, pedras preciosas e um baú pequeno.
   Nada roda a mais por quadro (a sala já fica guardada pela masmorra-cena.js).
   Pra voltar como era: troque MASM_CAPRICHO pra false. */
var MASM_CAPRICHO = true;
(function () {
  "use strict";
  if (!MASM_CAPRICHO || !window.MASM_ARTE) return;
  const original = window.MASM_ARTE.cenario;
  const sorte = (a, b) => { let n = (a * 374761393 + b * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };

  function enfeita(C, A, sala) {
    const G = C.geo, g = C.meio.getContext("2d"), W = A.W, H = A.H, P = A.P;
    const q = v => Math.round(v / P) * P, k = Math.max(P, Math.round(Math.min(W, H) / 90 / P) * P);
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(q(x), q(y), Math.max(P, q(w)), Math.max(P, q(h))); };
    const M = (linhas, x, y, pal, kk) => { kk = kk || k; linhas.forEach((l, j) => { for (let i = 0; i < l.length; i++) { const c = pal[l[i]]; if (c) { g.fillStyle = c; g.fillRect(q(x) + i * kk, q(y) + j * kk, kk, kk); } } }); };
    const luz = (x, y, r, cor, a) => { const rg = g.createRadialGradient(x, y, 1, x, y, r); rg.addColorStop(0, cor.replace("A", a)); rg.addColorStop(1, cor.replace("A", 0)); g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2); };
    const naPorta = x => G.portas.some(p => x > p.x - 4 * P && x < p.x + p.w + 4 * P);
    const fundo = G.baixo - G.chaoY, yF = t => G.chaoY + fundo * t;
    const sem = sala.length * 13;

    // limo e matinho no pé da parede (fora dos degraus das portas)
    for (let i = 0; i < 40; i++) { const x = sorte(i, sem + 1) * W; if (naPorta(x)) continue; const a = 1 + (sorte(i, sem + 2) * 3 | 0);
      R(x, G.chaoY - 3 * P - a * P, P, a * P, sala === "cripta" ? "#4a5a4a" : "#4f6a34"); if (a > 1) R(x + P, G.chaoY - 3 * P - P, P, P, "#3a5228"); }
    // pedrinhas e rachaduras no chão (nas beiradas, pra não ficar embaixo de todo mundo)
    for (let i = 0; i < 26; i++) { const lado = i % 2, x = lado ? W * (0.72 + sorte(i, sem + 3) * 0.26) : W * (0.02 + sorte(i, sem + 3) * 0.26), y = yF(0.12 + sorte(i, sem + 4) * 0.8);
      if (i % 3) { R(x, y, 2 * P, P, "rgba(0,0,0,.35)"); R(x, y - P, 2 * P, P, "rgba(255,255,255,.12)"); }
      else { let xx = x, yy = y; g.fillStyle = "rgba(0,0,0,.32)"; for (let s = 0; s < 6; s++) { g.fillRect(q(xx), q(yy), P, P); xx += P * (sorte(i, s) < .5 ? 1 : -1); yy += P; } } }

    const xe = W * 0.2, xd = W * 0.8, yb = yF(0.8);
    if (sala === "armaduras") {
      M(["..ssss..", ".sRRRRs.", "sRRyyRRs", "sRyRRyRs", "sRRyyRRs", ".sRRRRs.", "..ssss.."], xe - 4 * k, yb - 3 * k, { s: "#6a6a72", R: "#8a2020", y: "#ffd257" });                    // escudo
      M(["h..........", "hbbbbbbbbbw", "h.........."], xd - 6 * k, yb, { h: "#6b4424", b: "#c8ccd4", w: "#ffffff" });                                                                                // espada
      R(xd - 6 * k, yb + 3 * k, 12 * k, P, "rgba(0,0,0,.35)");
    } else if (sala === "prisao") {
      [[W * 0.3, yF(0.55), 7], [W * 0.66, yF(0.86), 5]].forEach(([x, y, r]) => { for (let j = -2; j <= 2; j++) { const w = r * k * Math.sqrt(1 - (j * j) / 6.25); R(x - w, y + j * k, 2 * w, k, j < 0 ? "#3a5a66" : "#2a4650"); }
        R(x - r * k * 0.5, y - k, r * k * 0.5, P, "rgba(255,190,110,.55)"); R(x + r * k * 0.2, y, r * k * 0.3, P, "rgba(160,220,240,.4)"); });                                                       // poças com reflexo
      M(["...ee.", "rrrrre", "rrrrr.", ".p.p.."], xe, yb, { r: "#6a6268", e: "#8a8288", p: "#e8a0a8" }); R(xe - 3 * k, yb + k, 3 * k, P, "#e8a0a8");                                                  // ratinho
      M([".mmm.", "m...m", "m...m", ".mmm.", "..m..", "..m..", ".m..."], xd, yb - 3 * k, { m: "#7a7f88" });                                                                                           // algema
    } else if (sala === "biblioteca") {
      const cx = W / 2, cy = yF(0.6), rx = Math.min(W * 0.24, 46 * k), ry = Math.min(fundo * 0.22, rx * 0.3);
      for (let j = -ry; j <= ry; j += P) { const w = rx * Math.sqrt(Math.max(0, 1 - (j * j) / (ry * ry))), t = Math.abs(j) / ry;
        R(cx - w, cy + j, 2 * w, P, "#d8a040"); if (w > 2 * k) R(cx - w + k, cy + j, 2 * w - 2 * k, P, t > .7 ? "#7a2a2a" : "#5a1e24");
        if (t < .62) for (let x = -w + 3 * k; x < w - 3 * k; x += 4 * k) if (((x / k | 0) + (j / P | 0)) % 3 === 0) R(cx + x, cy + j, P, P, "#d8a040"); }   // tapete bordado
      for (let i = 0; i < 6; i++) { const x = (i % 2 ? W * 0.7 : W * 0.1) + sorte(i, 91) * W * 0.2, y = yF(0.2 + sorte(i, 92) * 0.7); R(x, y, 4 * k, 3 * k, "#efe4c8"); R(x + k, y + k, 2 * k, P, "#a8987a"); R(x, y + 3 * k, 4 * k, P, "rgba(0,0,0,.3)"); }   // folhas soltas
      M(["bbbb.bbbb", "bpppbpppb", "bp-pbp-pb", "bpppbpppb", ".bbbbbbb."], xe - 4 * k, yb, { b: "#5a2a18", p: "#f4ead0", "-": "#8a7a60" });                                                         // livro aberto
      luz(xd, yb - 3 * k, 24 * k, "rgba(255,200,110,A)", .3); R(xd - k, yb - 2 * k, 2 * k, 4 * k, "#efe6cf"); R(xd - P / 2, yb - 4 * k, P, 2 * k, "#ffd257"); R(xd - 2 * k, yb + 2 * k, 4 * k, k, "#8a7a60");   // vela
    } else if (sala === "cripta") {
      [[xe, yb], [xd, yb], [W * 0.5, yF(0.9)]].forEach(([x, y], n) => { luz(x, y - 3 * k, 22 * k, "rgba(255,200,120,A)", .26);
        [-3, 0, 3].forEach((dx, i) => { const a = 3 + ((i + n) % 3); R(x + dx * k, y - a * k, 2 * k, a * k, "#e8e0cc"); R(x + dx * k + P / 2, y - a * k - 2 * k, P, 2 * k, "#ffcf6b"); }); R(x - 4 * k, y, 10 * k, P, "rgba(0,0,0,.35)"); });   // velas
      M(["r...r", ".g.g.", "..g..", ".g..."], W * 0.38, yF(0.7), { r: "#6a2a3a", g: "#4a5a3a" }); M(["..r", ".g.", "g.."], W * 0.6, yF(0.76), { r: "#6a2a3a", g: "#4a5a3a" });               // flores murchas
    } else if (sala === "secreta") {
      for (let i = 0; i < 18; i++) { const lado = i % 2, x = lado ? W * (0.7 + sorte(i, 71) * 0.26) : W * (0.04 + sorte(i, 71) * 0.26), y = yF(0.25 + sorte(i, 72) * 0.68); R(x, y, 2 * k, k, "#ffd257"); R(x, y + k, 2 * k, P, "#b8862a"); }   // moedas
      [["#ff4d6d", "#ffb0c0"], ["#5ee6ff", "#d8faff"], ["#7dffb0", "#e0ffe8"]].forEach(([c, l], i) => { const x = W * (0.32 + i * 0.16), y = yF(0.88); luz(x + k, y + k, 10 * k, "rgba(255,240,180,A)", .18); M([".cc.", "clcc", ".cc."], x, y, { c, l }); });   // pedras preciosas
      M(["wwwwwwww", "wgggggggw".slice(0, 8), "wyyyyyyw", "wwwkkwww", "wwwwwwww"], xd - 4 * k, yb - 2 * k, { w: "#6b4424", g: "#ffd257", y: "#8a5a2a", k: "#ffd257" });                         // baú pequeno
    }
  }

  window.MASM_ARTE.cenario = function (A, lay, sala, andar, opts) {
    const C = original(A, lay, sala, andar, opts);
    try { enfeita(C, A, C.tema === window.MASM_ARTE.TEMA[sala] ? sala : "armaduras"); } catch (e) {}
    return C;
  };
})();
