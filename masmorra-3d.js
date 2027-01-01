/* ================= CHEFÕES EM 3D (01/01/2027, pedido do quito) — PROVA, DESLIGADA POR PADRÃO =================
   O chefão é modelado em 3D no Blender (ferramentas/chefes-3d) e vira uma folha com 12 quadros em img/3d/<id>.webp. O celular não calcula 3D nenhum:
   só troca de quadro. Este arquivo põe o quadro da vez no lugar do desenho de sempre; golpes, entrada, mira e derrota continuam iguais.
   A folha só baixa quando o chefão aparece; até chegar (ou se falhar), vale o desenho de antes. Ligar: abrir o jogo com ?c3d=1. */
window.CHEFES_3D = window.CHEFES_3D || /[?&]c3d=1/.test(location.search);
(() => {
  "use strict";
  if (!window.MASM_CHEFE) return;
  const N = 12, COL = 4, MS = 110, PASTA = window.CHEFES_3D_PASTA || "img/3d/", FICHA = /*FICHA*/{"zeus": {"olhos": [[0.3952, 0.2942, 5], [0.4401, 0.2942, 5]]}, "medusa": {"olhos": [[0.4003, 0.321, 6], [0.4812, 0.321, 6]], "porte": 1.3}}/*FIM*/, antes = MASM_CHEFE.imagens, M = new Map();
  const tinta = (c, cor) => { const k = document.createElement("canvas"); k.width = c.width; k.height = c.height; const g = k.getContext("2d"); g.drawImage(c, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = cor; g.fillRect(0, 0, k.width, k.height); return k; };
  const caixa = c => { const w = c.width, h = c.height, d = c.getContext("2d").getImageData(0, 0, w, h).data; let a = w, b = h, x = 0, y = 0; for (let j = 0; j < h; j += 2) for (let i = 0; i < w; i += 2) if (d[(j * w + i) * 4 + 3] > 90) { if (i < a) a = i; if (i > x) x = i; if (j < b) b = j; if (j > y) y = j; } return [a, b, x, y]; };
  function pega(id) { let m = M.get(id); if (!m) { m = { im: new Image(), ok: false, q: -1 }; m.im.onload = () => { (m.im.decode ? m.im.decode() : Promise.resolve()).then(() => { m.ok = true; }, () => { m.ok = true; }); }; m.im.src = PASTA + id + ".webp"; M.set(id, m); } return m; }
  function quadro(m, q) { const l = m.im.width / COL, a = m.im.height / (N / COL), g = m.c.getContext("2d"); g.clearRect(0, 0, m.c.width, m.c.height); g.imageSmoothingQuality = "high"; g.drawImage(m.im, (q % COL) * l, Math.floor(q / COL) * a, l, a, m.x, m.y, m.w, m.h); m.q = q; }
  MASM_CHEFE.imagens = (a, id) => { const b = antes(a, id), F = window.CHEFES_3D && FICHA[b.id]; if (!F) return b; const m = pega(b.id); if (!m.ok) return b;
    if (!m.c || b.img !== m.c) { const [x0, y0, x1, y1] = caixa(b.img), W = b.img.width, H = b.img.height, asp = (m.im.width / COL) / (m.im.height / (N / COL)), h = Math.min(y1 - y0, W / asp); m.c = document.createElement("canvas"); m.c.width = W; m.c.height = H;
      m.h = h; m.w = h * asp; m.x = Math.max(0, Math.min(W - m.w, (x0 + x1) / 2 - m.w / 2)); m.y = y1 - h; quadro(m, 0);
      b.img = b.img2 = b.aberta = m.c; b.branco = tinta(m.c, "rgba(255,250,235,.65)"); b.sombra = tinta(m.c, "#0a0c14"); b.fundo = b.diante = null; if (!b.porte3d) { b.porte3d = b.porte; } b.porte = b.porte3d * (F.porte || 1); if (b.vao) b.vao = [m.x / W, (m.x + m.w) / W];
      const z = b.zoom || 4; b.olhos = F.olhos.map(([u, v, r]) => [(m.x + u * m.w) / z - 1, (m.y + v * m.h) / z - 1, r]); }
    const q = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Math.floor(performance.now() / MS) % N; if (q !== m.q) quadro(m, q);
    return b; };
})();
