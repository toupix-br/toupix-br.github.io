/* ================= 18/12 (pedido do quito): terra caprichada (estilo "A" da proposta-terra-18-12) =================
   Mesmo estilo pixelado de antes, com mais detalhe:
   - faixas de tom onduladas em cada camada (em vez de quadradinhos misturados ao acaso);
   - grama (ou areia, neve, cinza, conforme o cenário) escorrendo pra dentro da terra;
   - raízes finas e uma minhoca de vez em quando na terra de cima.
   Pedras, ossos, cavernas, veios e raízes grandes continuam vindo do mundo.js e do v9-cenarios.js.
   Pra voltar como era: troque TERRA_A pra false (a função chunk antiga do mundo.js volta a valer). */
var TERRA_A = true;
(function () {
  if (!TERRA_A || typeof chunk !== "function") return;
  const FAIXAS = [1, 0, 3, 0, 2];   // ordem dos tons da paleta de cada camada, de cima pra baixo
  const GRAMA0 = ["#5e8f35", "#86c24f", "#456b26"];
  function corGrama() { try { const k = V9 && V9.on && V9.K; if (k && k.b && k.b.chao) return k.b.chao; } catch (e) {} return GRAMA0; }

  chunk = function (ci) {
    if (cache.has(ci)) return cache.get(ci);
    const c = document.createElement("canvas"); c.width = W; c.height = CH; const g = c.getContext("2d");
    const cols = Math.ceil(W / B), rows = CH / B, prev = new Array(cols).fill(-1), FX = PX * 10;

    /* 1) fundo: faixas de tom onduladas + um leve grão em cada bloquinho */
    for (let r = 0; r < rows; r++) { const wy = ci * CH + r * B, gr = ci * rows + r; if (wy < 0) continue;
      for (let col = 0; col < cols; col++) { const wx = col * B, L = layerIdx(wy / MPX - SURF, wx); let cor;
        if (prev[col] !== -1 && prev[col] !== L) cor = LAYERS[L].seam;
        else { const onda = Math.sin(wx * .012 + L) * PX * 3 + Math.sin(wx * .037) * PX, f = Math.floor((wy + onda) / FX),
            base = LAYERS[L].pal[FAIXAS[((f % 5) + 5) % 5]], t = h(col, gr);
          cor = t < .1 ? LAYERS[L].pal[2] : shade(base, .95 + t * .1); }
        prev[col] = L; g.fillStyle = cor; g.fillRect(wx, r * B, B, B); } }

    /* 2) enfeites de sempre (pedras, ossos, cavernas...) */
    const r = rng(ci * 7919 + 13), n = Math.round(W * CH / (PX * PX * 700));
    for (let i = 0; i < n; i++) { const x = r() * W, y = 30 + r() * (CH - 60), wy = ci * CH + y; if (wy < PX * 10) continue;
      feature(g, layerIdx(wy / MPX - SURF, x), x, y, r); }

    if (ci === 0) {
      const meio = W / 2, folga = SPX * 15, longe = x => Math.abs(x - meio) > folga, gr = corGrama(), r2 = rng(4242);
      /* 3) grama escorrendo: cada coluna desce de 2 a 7 pixels */
      for (let x = 0; x < W; x += PX) { const cx = x / PX | 0, d = 3 + (h(cx, 1) * 3 | 0) + (h(cx >> 2, 2) < .22 ? 3 : 0);
        for (let k = 0; k < d; k++) { g.fillStyle = k === 0 ? gr[1] : k === d - 1 ? gr[2] : gr[0]; g.fillRect(x, k * PX, PX, PX); } }
      /* 4) raízes finas logo abaixo da grama */
      for (let i = 0; i < 9; i++) { let x = snap(r2() * W), y = PX * 6; const m = 5 + (r2() * 9 | 0); if (!longe(x)) continue;
        for (let s = 0; s < m; s++) { g.fillStyle = "#9a7448"; g.fillRect(x, y, PX, PX); g.fillStyle = "#3a2412"; g.fillRect(x + PX, y, PX, PX);
          y += PX; x += r2() < .3 ? -PX : r2() < .6 ? PX : 0; } }
      /* 5) uma minhoca na terra de cima */
      { let x = snap(r2() * W * .8 + W * .1); if (!longe(x)) x = snap(meio + folga + PX * 20); const y = snap(PX * 22 + r2() * PX * 14);
        g.fillStyle = "#2a160c"; g.fillRect(x - PX, y - PX, PX * 12, PX * 4);
        [0, 1, 1, 0, 0, 1, 1, 0, 0, 1].forEach((o, i) => { g.fillStyle = i === 9 ? "#f4a3b5" : "#e07a93"; g.fillRect(x + i * PX, y + o * PX, PX, PX); }); }
    }

    try { if (typeof V9 !== "undefined" && V9.on) V9.subsolo(g, ci); } catch (e) {}
    cache.set(ci, c); return c;
  };
  try { cache.clear(); } catch (e) {}
})();
