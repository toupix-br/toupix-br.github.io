/* ================= MASMORRA · ARTE EM CAMADAS (07/12/2026) =================
   O cenário parado de cada sala, desenhado pelo código (pixel art), em 3 camadas:
     fundo  = o salão lá longe (visto pelas aberturas da parede), 10% mais largo pro parallax
     meio   = parede com as 3 portas, chão em perspectiva, enfeites da sala com sombra
     frente = silhuetas escuras nas bordas (arco, correntes, teias, raízes), nunca em cima das portas nem embaixo
   Também devolve onde ficam as luzes e as coisas que se mexem (a camada viva usa isso).
   Desenho: docs/superpowers/specs/2026-12-07-masmorra-juntos-design.md
   Este arquivo não sabe nada das regras nem da partida. */
(function () {
  "use strict";
  let W = 390, H = 844, P = 2;
  const ctx = (w, h) => { const W2 = Math.max(200, Math.round(w)), H2 = Math.max(300, Math.round(h)); return { W: W2, H: H2, P: Math.max(2, Math.round(Math.min(W2, H2) / 160)) }; };
  const usa = A => { W = A.W; H = A.H; P = A.P; };
  const tela = (w, h) => { const c = document.createElement("canvas"); c.width = Math.round(w); c.height = Math.round(h); c.getContext("2d").imageSmoothingEnabled = false; return c; };

  /* ---------- ajudantes de pixel art ---------- */
  const q = v => Math.round(v / P) * P;
  function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(q(x), q(y), Math.max(P, q(w)), Math.max(P, q(h))); }
  const sorte = (a, b) => { let n = (a * 374761393 + b * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  function mapa(g, linhas, x, y, k, pal, espelha) {
    const L = espelha ? linhas.map(l => l + [...l].reverse().join("")) : linhas;
    L.forEach((l, j) => { for (let i = 0; i < l.length; i++) { const c = pal[l[i]]; if (c) { g.fillStyle = c; g.fillRect(Math.round(x + i * k), Math.round(y + j * k), k, k); } } });
    return { w: L[0].length * k, h: L.length * k };
  }
  const passo = alvo => Math.max(P, Math.round(alvo / P) * P);
  function tijolos(g, x, y, w, h, tons, arg, bw, bh, sem) {
    g.fillStyle = arg; g.fillRect(x, y, w, h);
    for (let j = 0, yy = y; yy < y + h; j++, yy += bh) {
      const desl = (j % 2) * Math.round(bw / 2);
      for (let i = -1, xx = x - desl; xx < x + w; i++, xx += bw) {
        const x0 = Math.max(x, xx), x1 = Math.min(x + w, xx + bw - P), y1 = Math.min(y + h, yy + bh - P); if (x1 <= x0 || y1 <= yy) continue;
        const r = sorte(i + (sem || 0), j), c = tons[r < .55 ? 0 : r < .85 ? 1 : 2];
        g.fillStyle = c; g.fillRect(x0, yy, x1 - x0, y1 - yy);
        g.fillStyle = "rgba(255,255,255,.07)"; g.fillRect(x0, yy, x1 - x0, P);
        g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(x0, y1 - P, x1 - x0, P);
        if (r > .93) { g.fillStyle = "rgba(0,0,0,.3)"; g.fillRect(x0 + P, yy + P, P, Math.max(P, y1 - yy - 2 * P)); }   // tijolo rachado
      }
    }
  }
  // disco em degraus de pixel (luz, sombra, poça)
  function disco(g, cx, cy, rx, ry, c) {
    g.fillStyle = c; ry = ry || rx;
    for (let y = -ry; y <= ry; y += P) { const m = rx * Math.sqrt(Math.max(0, 1 - (y / ry) * (y / ry))); if (m >= P / 2) g.fillRect(q(cx - m), q(cy + y), q(2 * m) || P, P); }
  }
  // poça de luz pintada na parede (degraus, sem degradê liso)
  const poçaLuz = (g, cx, cy, r, cor) => [1, .72, .48, .28].forEach(f => disco(g, cx, cy, r * f, r * f, cor));
  // sombra elíptica no chão; devolve um ponto da sombra que fica à mostra (a ponta direita), pros testes
  const sombra = (g, cx, y, w) => { disco(g, cx, y, w * 0.7, Math.max(P, w * 0.13), "rgba(0,0,0,.55)"); return [cx + w * 0.62, y]; };
  // faixa preenchida linha a linha (bordas em degrau): xa(y), xb(y)
  function faixa(g, y0, y1, xa, xb, c) { g.fillStyle = c; for (let y = q(y0); y < y1; y += P) { const a = xa(y), b = xb(y); if (b > a) g.fillRect(q(a), y, Math.max(P, q(b - a)), P); } }
  const FONTE = (px, negrito) => `${negrito ? "700 " : ""}${Math.round(px)}px Silkscreen, "Courier New", monospace`;
  function texto(g, t, x, y, px, cor, negrito, alinha) {
    g.font = FONTE(px, negrito); g.textAlign = alinha || "center"; g.textBaseline = "middle";
    g.fillStyle = "#000000aa"; g.fillText(t, x + Math.max(1, px / 10), y + Math.max(1, px / 10)); g.fillStyle = cor; g.fillText(t, x, y);
  }
  function arco(pw, ph, ins) {
    const fx = [], r = pw / 2, w = pw - 2 * ins;
    for (let y = ins; y < ph; y += P) { const dy = r - y; let meia = w / 2; if (dy > 0) meia = Math.sqrt(Math.max(0, (r - ins) * (r - ins) - dy * dy)); if (meia > 0) fx.push([y, Math.round(pw / 2 - meia), Math.round(pw / 2 + meia)]); }
    return fx;
  }
  function pintaArco(g, fx, c) { g.fillStyle = c; fx.forEach(([y, a, b]) => g.fillRect(a, y, b - a, P)); }
  function corrente(g, x0, y0, x1, y1) {
    const n = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / (3 * P)));
    for (let s = 0; s <= n; s++) { const x = x0 + (x1 - x0) * s / n, y = y0 + (y1 - y0) * s / n;
      g.fillStyle = "#121014"; g.fillRect(q(x) - P, q(y) - P, 3 * P, 3 * P); g.fillStyle = s % 2 ? "#8e97a1" : "#5c636c"; g.fillRect(q(x) - P / 2 | 0, q(y) - P / 2 | 0, 2 * P, 2 * P); }
  }

  /* ---------- desenhos em texto ---------- */
  const PAL_ACO = { k: "#121014", a: "#c9d1d9", b: "#8e97a1", c: "#59606a", w: "#1c1a1f", r: "#b3352b", y: "#d9a441" };
  const ARMADURA = ["......rr", ".....rrr", "......rr", "....kkkk", "...kaabb", "...kabbb", "...kwwww", "...kbbbb", "...kcbbb", "....kkkk",
    "..kkkcbb", ".kaabkbb", "kaabbkab", "kabbckab", "kbbcckab", ".kcck.kb", ".kbbk.kb", ".kbbk.ky", ".kcck.ky", ".kaak.kb",
    "..kk..kb", "......kc", "....kab.", "....kab.", "....kbc.", "....kbc.", "....kab.", "...kabb.", "...kkkk.", "........"];
  const ESCUDO = ["kkkkkk", "kyyyyy", "kyrrry", "kyrrry", "kyyyyy", "kyrrry", "kyrrry", ".kyrry", ".kyrry", "..kyry", "...kyy", "....kk"];
  const PAL_ESC = { k: "#121014", y: "#d9a441", r: "#8f2a2a" };
  const CAVEIRA = ["..kkk", ".kwww", "kwwww", "kwkkw", "kwkkw", "kwwwk", ".kwww", ".kwkw", "..kkk"];
  const PAL_OSSO = { k: "#121014", w: "#e8dcc0" };
  const CRANIO = ["..kk..", ".kwwk.", "kwkkwk", "kwwwwk", ".kwwk."];
  const TOCHA = [".kyyk.", ".kbbk.", "..kk..", "..mm..", "..mm..", "..mm..", "kkmmkk", "k....k"];
  const PAL_TOCHA = { k: "#121014", y: "#d9a441", b: "#5c636c", m: "#5a3a20" };
  const FOGO = [["..y...", ".yyo..", ".yowy.", "yoowoy", ".ooro.", "..rr.."], ["...y..", "..yyo.", ".yowy.", "yowooy", ".orro.", "..rr.."], ["..y...", "..yy..", ".yoyo.", "yowooy", ".oroo.", "..rr.."]];
  const PAL_FOGO = { y: "#ffd257", o: "#f2a93b", r: "#ff5a36", w: "#fff6d0" };
  const LIVRO = ["kkkkkkkk", "kaaaaayk", "kaaaaayk", "kaaaaayk", "kbbbbbyk", "kppppppk", "kkkkkkkk"];
  const PAL_LIVRO = { k: "#121014", a: "#7a1f24", b: "#5a161a", p: "#e8dcc0", y: "#d9a441" };
  const NAJA = ["....kkkk....", "...kggggk...", "..kgkggkgk..", "..kggggggk..", ".kggyyyyggk.", "kggyyyyyyggk", "kggyyyyyyggk", ".kggyyyyggk.",
    "..kggyyggk..", "...kggggk...", "..kkggggkk..", ".kgggkkgggk.", "kggggggggggk", ".kkkkkkkkkk."];
  const PAL_OURO = { k: "#3a2410", g: "#c9941c", y: "#ffd257" };
  const TOUP_VELHA = ["....kkkk....", "..kkmmmmkk..", ".kmmmmmmmmk.", ".kmkkmmkkmk.", ".kmmmppmmmk.", "kmmmllllmmmk", "kmmllllllmmk", "kmmllllllmmk", ".kmmmmmmmmk.", "..kkkkkkkk.."];
  const PAL_TOUPM = { k: "#1a1412", m: "#7a5634", l: "#a8784a", p: "#f2b9a0" };
  const CRISTAL = ["...k...", "..kck..", "..kck..", ".kccck.", ".kcwck.", "kcccwck", "kccccck", ".kkkkk."];
  const BAU = ["kkkkkkkkkk", "kyybbbbyyk", "kybbbbbbyk", "kkkkyykkkk", "kbbbyybbbk", "kbbbbbbbbk", "kyybbbbyyk", "kkkkkkkkkk"];
  const PAL_BAU = { k: "#1a120a", y: "#d9a441", b: "#7a4e28" };

  /* ---------- temas das salas: cores e o que cada uma tem ---------- */
  const TEMA = {
    armaduras: { parede: ["#4a3f48", "#3e343c", "#554a53"], arg: "#1c161b", piso: ["#3b3539", "#332e32", "#423b40"], seam: "#1a161a", fundo: "#140f15", fundoT: ["#2a2229", "#241d23", "#2f262e"], luz: "rgba(255,170,90,.075)", cabeca: "#2a2228" },
    prisao:    { parede: ["#3c463e", "#323b34", "#465248"], arg: "#161c18", piso: ["#2f3530", "#282d29", "#363d37"], seam: "#141815", fundo: "#0d120e", fundoT: ["#222a24", "#1c231e", "#283129"], luz: "rgba(255,170,90,.07)", cabeca: "#262d28" },
    biblioteca:{ parede: ["#4a3020", "#3f2819", "#553824"], arg: "#1f140c", piso: ["#3a2616", "#33210f", "#42301c"], seam: "#1c1209", fundo: "#140c07", fundoT: ["#2c1c10", "#25170d", "#332114"], luz: "rgba(255,190,110,.08)", cabeca: "#2a1a0e" },
    cripta:    { parede: ["#3a4152", "#323847", "#454d60"], arg: "#14171f", piso: ["#2c313c", "#262a34", "#333946"], seam: "#121419", fundo: "#0b0d14", fundoT: ["#1e2230", "#191c28", "#232838"], luz: "rgba(140,200,255,.06)", cabeca: "#20242f" },
    secreta:   { parede: ["#3e2a4a", "#352340", "#4a3356"], arg: "#1a1020", piso: ["#4a3422", "#3e2c1c", "#563d28"], seam: "#1c140f", fundo: "#140b18", fundoT: ["#2c1d34", "#25182c", "#33223c"], luz: "rgba(255,210,90,.085)", cabeca: "#2a1a30" }
  };

  /* ---------- geometria da sala a partir do layout das portas ---------- */
  function geo(lay) {
    const [d0, d1, d2] = lay.portas, chaoY = d0.y + d0.h, deitado = W > H;
    const lado = d0.x, xL = lado > 14 * P ? q(Math.max(0, d0.x - Math.max(10 * P, lado * 0.55))) : 0, xR = W - xL;
    const vp = { x: W / 2, y: d0.y + d0.h * 0.3 };
    const bandeira = { y: q(lay.bandeira.y), h: q(lay.bandeira.h), fs: lay.bandeira.fs };
    const faixaTopo = bandeira.y + bandeira.h + 4 * P, faixaBase = d0.y - 5 * P, faixa = faixaBase - faixaTopo;
    const baixo = H - 120;   // embaixo fica o campo de resposta
    return { d0, d1, d2, chaoY, deitado, lado, xL, xR, vp, bandeira, faixaTopo, faixaBase, faixa, baixo, portas: lay.portas, tw: Math.max(8 * P, d1.w * 0.5) };
  }
  // aberturas na parede (de onde se vê o fundo): em pé, uma em cima de cada porta; deitado, uma de cada lado das portas
  function aberturas(G) {
    if (G.faixa >= H * 0.15) {
      const h = q(Math.min(G.faixa * 0.78, G.d0.w * 1.9)), y = q(G.faixaBase - h);
      return G.portas.map(p => { const w = q(p.w * 0.74); return { x: q(p.x + (p.w - w) / 2), y, w, h, lado: false }; });
    }
    if (G.d0.x - G.xL >= 18 * P) {
      const w = q((G.d0.x - G.xL) * 0.62), h = q(Math.min((G.chaoY - G.faixaTopo) * 0.82, w * 2.4)), y = q(G.chaoY - h - 2 * P);
      const xe = q(G.xL + (G.d0.x - G.xL - w) / 2), xd = q(W - xe - w);
      return [{ x: xe, y, w, h, lado: true }, { x: xd, y, w, h, lado: true }];
    }
    return [];
  }

  /* ---------- FUNDO: o salão lá longe ---------- */
  function desenhaFundo(f, sala, T, G) {
    const g = f.getContext("2d"), WF = f.width, cx = WF / 2, hz = G.vp.y;
    g.fillStyle = T.fundo; g.fillRect(0, 0, WF, H);
    // parede do fundo, pequena e apagada
    const fy = q(hz - H * 0.18), fh = q(H * 0.3);
    tijolos(g, 0, fy, WF, fh, T.fundoT, T.fundo, 4 * P, 2 * P, 7);
    // chão lá longe, convergindo
    faixa(g, fy + fh, H, () => 0, () => WF, T.fundo);
    for (let j = 0, y = fy + fh; y < H; j++, y += P * (2 + j)) { g.fillStyle = j % 2 ? T.fundoT[1] : T.fundoT[0]; g.globalAlpha = .55; g.fillRect(0, q(y), WF, P); g.globalAlpha = 1; }
    // fileiras de pilares indo pra longe (quanto mais longe, menor e mais escuro)
    for (let k = 4; k >= 0; k--) {
      const s = Math.pow(0.78, k), off = WF * 0.36 * s, ph = H * 0.85 * s, pw = Math.max(2 * P, q(WF * 0.05 * s)), base = fy + fh + (H - fy - fh) * (1 - s) * 0.15 + fh * 0.2 * s;
      const esc = 0.35 + 0.65 * (1 - k / 5);
      [cx - off, cx + off].forEach(x => {
        R(g, x - pw / 2, base - ph, pw, ph, T.cabeca); R(g, x - pw / 2, base - ph, P, ph, `rgba(255,255,255,${0.05 * esc})`);
        R(g, x - pw * 0.8, base - 2 * P, pw * 1.6, 2 * P, T.fundoT[2]); R(g, x - pw * 0.8, base - ph, pw * 1.6, 2 * P, T.fundoT[2]);
        if (k % 2 === 0) { poçaLuz(g, x, base - ph * 0.55, pw * 2.2, T.luz); R(g, x - P, base - ph * 0.58, 2 * P, 2 * P, "#ffb85a"); }   // tocha lá longe
      });
      if (k < 4) { const aw = off * 2, ay = base - ph; g.fillStyle = T.cabeca; for (let x = cx - off; x < cx + off; x += P) { const t = (x - (cx - off)) / aw, y = ay - Math.sin(t * Math.PI) * ph * 0.12; g.fillRect(q(x), q(y), P, 2 * P); } }
    }
    // lá no fim do salão, uma passagem iluminada (dá a sensação de fundura)
    { const pw2 = q(WF * 0.07), ph2 = q(fh * 0.55), px2 = q(cx - pw2 / 2), py2 = q(fy + fh - ph2);
      poçaLuz(g, cx, py2 + ph2 * 0.5, pw2 * 2.4, T.luz); g.save(); g.translate(px2, py2); pintaArco(g, arco(pw2, ph2, 0), "#3a2a1c"); pintaArco(g, arco(pw2, ph2, P), "#c98a4a"); pintaArco(g, arco(pw2, ph2, 2 * P), "#ffcf80"); g.restore();
      for (let y = py2 + ph2; y < H; y += P) { const t = (y - py2 - ph2) / (H - py2 - ph2), w2 = pw2 * (1 + t * 6); g.fillStyle = `rgba(255,190,110,${(0.10 * (1 - t)).toFixed(3)})`; g.fillRect(q(cx - w2 / 2), y, q(w2), P); } }
    // o que cada sala tem lá longe
    const longe = { armaduras: () => { for (let i = 0; i < 4; i++) { const x = cx + (i - 1.5) * WF * 0.12, y = fy + 2 * P; R(g, x - 2 * P, y, 4 * P, 7 * P, "#5a1a1e"); R(g, x - 2 * P, y + 7 * P, 4 * P, P, "#7a5a20"); } },
      prisao: () => { for (let x = cx - WF * 0.2; x < cx + WF * 0.2; x += 3 * P) R(g, x, fy + fh * 0.15, P, fh * 0.75, "#3a3e44"); R(g, cx - WF * 0.2, fy + fh * 0.4, WF * 0.4, P, "#3a3e44"); },
      biblioteca: () => { for (let i = -2; i <= 2; i++) { const x = cx + i * WF * 0.09 - 3 * P; R(g, x, fy + P, 6 * P, fh * 0.8, "#2a170c");
          for (let y = fy + 3 * P; y < fy + fh * 0.75; y += 3 * P) for (let b = 0; b < 5; b++) R(g, x + P + b * P, y, P, 2 * P, ["#5a1a1e", "#1f3a5a", "#3a5a1f", "#5a4a1a"][(b + i + y) & 3]); } },
      cripta: () => { for (let i = -3; i <= 3; i++) { const x = cx + i * WF * 0.07, y = fy + fh - 6 * P; R(g, x - 2 * P, y, 4 * P, 6 * P, "#2a3040"); R(g, x - P, y - P, 2 * P, P, "#2a3040"); }
        for (let i = 0; i < 6; i++) R(g, cx + (sorte(i, 91) - .5) * WF * 0.6, fy + sorte(i, 92) * fh * 0.6, P, P, "#7fd8ff"); },
      secreta: () => { poçaLuz(g, cx, fy + fh * 0.6, WF * 0.18, "rgba(255,210,90,.12)"); for (let i = 0; i < 18; i++) R(g, cx + (sorte(i, 93) - .5) * WF * 0.3, fy + fh * (0.5 + sorte(i, 94) * 0.45), P, P, "#ffd257"); } };
    (longe[sala] || longe.armaduras)();
    // névoa parada lá embaixo e escuro em cima
    for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(160,170,190,${0.025 * (i + 1)})`; g.fillRect(0, q(H * (0.62 + i * 0.05)), WF, q(H * 0.05)); }
    for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(0,0,0,${0.12 * (6 - i)})`; g.fillRect(0, q(i * H * 0.04), WF, q(H * 0.04)); }
  }

  /* ---------- MEIO: paredes, chão, portas e enfeites ---------- */
  function paredeLado(g, G, T, dir) {   // parede lateral em perspectiva (só quando sobra espaço dos lados)
    if (G.xL <= 0) return;
    const X0 = dir < 0 ? 0 : G.xR, X1 = dir < 0 ? G.xL : W, vx = G.vp.x, vy = G.vp.y;
    const fundoY = x => { const t = dir < 0 ? (G.xL - x) / G.xL : (x - G.xR) / G.xL; return G.chaoY + t * (H - G.chaoY) * 1.25; };
    const linhas = []; for (let y0 = -H * 0.6; y0 < H * 1.6; y0 += 9 * P) linhas.push(y0);
    for (let x = X0; x < X1; x += P) {
      const borda = dir < 0 ? 0 : W, k = (vx - x) / (vx - borda), yb = Math.min(H, fundoY(x));
      const seam = Math.floor(-Math.log(Math.max(0.02, dir < 0 ? 1 - x / G.xL : 1 - (W - x) / G.xL)) / 0.22);
      for (let j = 0; j < linhas.length - 1; j++) {
        const ya = vy + (linhas[j] - vy) * k, yc = vy + (linhas[j + 1] - vy) * k; if (yc < 0 || ya > yb) continue;
        const r = sorte(seam + (j % 2) * 7, j), c = T.parede[r < .55 ? 0 : r < .85 ? 1 : 2];
        g.fillStyle = c; g.fillRect(x, q(Math.max(0, ya)), P, q(Math.min(yb, yc) - Math.max(0, ya)));
        g.fillStyle = T.arg; g.fillRect(x, q(ya), P, P);
      }
      g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(x, 0, P, q(yb));   // parede lateral é mais escura
    }
  }
  function chao(g, G, T, sombreia) {
    const D = G.chaoY - G.vp.y, ys = [G.chaoY];
    for (let j = 1; ys[ys.length - 1] < H; j++) { const den = 1 - j * 0.1; ys.push(den <= 0.12 ? H + 1 : G.vp.y + D / den); }
    for (let j = 0; j < ys.length - 1; j++) {
      const off = (j % 2) * 0.5;
      for (let y = q(ys[j]); y < Math.min(H, ys[j + 1]); y += P) {
        const s = (y - G.vp.y) / D, tws = G.tw * s, borda = y < ys[j] + P;
        const k0 = Math.floor((0 - G.vp.x) / tws + off) - 1, k1 = Math.ceil((W - G.vp.x) / tws + off) + 1;
        for (let k = k0; k <= k1; k++) {
          const xa = G.vp.x + (k - off) * tws, xb = xa + tws, r = sorte(k + 50, j);
          g.fillStyle = borda ? T.seam : T.piso[r < .5 ? 0 : r < .8 ? 1 : 2]; g.fillRect(q(xa), y, Math.max(P, q(xb - xa)), P);
          if (!borda) { g.fillStyle = T.seam; g.fillRect(q(xa), y, P, P); if (y < ys[j] + 2 * P) { g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect(q(xa) + P, y, Math.max(P, q(xb - xa) - P), P); } }
          if (!borda && r > .9 && y === q(ys[j]) + 2 * P) { g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(q(xa + tws * 0.3), y, P, q((ys[j + 1] - ys[j]) * 0.6)); }   // lajota rachada
        }
      }
    }
    // mais escuro perto de quem olha (a luz vem das portas)
    if (sombreia) for (let y = G.chaoY; y < H; y += P) { const t = (y - G.chaoY) / (H - G.chaoY); g.fillStyle = `rgba(0,0,0,${(t * 0.42).toFixed(3)})`; g.fillRect(0, y, W, P); }
    g.fillStyle = "rgba(0,0,0,.5)"; g.fillRect(0, G.chaoY, W, 2 * P);
  }
  // trapézio no chão em perspectiva: largura w0 no pé da parede, cresce até embaixo
  function tapete(g, G, cx, w0, cor, borda) {
    const D = G.chaoY - G.vp.y, xa = y => cx - w0 / 2 * ((y - G.vp.y) / D), xb = y => cx + w0 / 2 * ((y - G.vp.y) / D);
    faixa(g, G.chaoY + P, H, y => xa(y) - P * 1.5, y => xb(y) + P * 1.5, borda); faixa(g, G.chaoY + P, H, xa, xb, cor);
    faixa(g, G.chaoY + P, H, y => xa(y) + P * 2, y => xa(y) + P * 3, borda); faixa(g, G.chaoY + P, H, y => xb(y) - P * 3, y => xb(y) - P * 2, borda);
  }
  // degrau de pedra na frente de cada porta
  function degraus(g, G, T, soMeio) {
    G.portas.forEach((p, i) => { if (soMeio && i !== 1) return; const y = G.chaoY, w = p.w + 4 * P; R(g, p.x - 2 * P, y, w, 2 * P, T.parede[2]); R(g, p.x - 3 * P, y + 2 * P, w + 2 * P, 2 * P, T.parede[0]); R(g, p.x - 3 * P, y + 4 * P, w + 2 * P, P, "rgba(0,0,0,.45)"); });
  }
  // pilastras entre as portas, com suporte de tocha
  function pilastras(g, G, T, tochaCor) {
    const L = [], cols = [[G.d0.x + G.d0.w, G.d1.x], [G.d1.x + G.d1.w, G.d2.x]];
    if (G.lado > 10 * P) { cols.unshift([G.d0.x - Math.min(G.lado * 0.25, G.d1.x - G.d0.x - G.d0.w), G.d0.x]); cols.push([G.d2.x + G.d2.w, G.d2.x + G.d2.w + Math.min(G.lado * 0.25, G.d1.x - G.d0.x - G.d0.w)]); }
    cols.forEach(([a, b]) => {
      const w = Math.max(3 * P, q((b - a) * 0.78)), x = q((a + b) / 2 - w / 2), top = q(G.d0.y - 6 * P);
      R(g, x - P, top, w + 2 * P, 3 * P, T.parede[2]); R(g, x - P, top, w + 2 * P, P, "rgba(255,255,255,.12)");           // capitel
      R(g, x, top + 3 * P, w, G.chaoY - top - 3 * P, T.cabeca); R(g, x, top + 3 * P, P, G.chaoY - top - 3 * P, "rgba(255,255,255,.08)");
      R(g, x + w - P, top + 3 * P, P, G.chaoY - top - 3 * P, "rgba(0,0,0,.35)");
      for (let y = top + 6 * P; y < G.chaoY; y += 6 * P) R(g, x, y, w, P, "rgba(0,0,0,.25)");
      R(g, x - P, G.chaoY - 3 * P, w + 2 * P, 3 * P, T.parede[2]);                                                         // base
      const kt = passo(Math.min(w * 0.9, G.d0.h * 0.16) / 6), ty = q(G.d0.y + G.d0.h * 0.18), cx = x + w / 2;
      mapa(g, TOCHA, Math.round(cx - 3 * kt), ty, kt, { ...PAL_TOCHA, y: tochaCor || PAL_TOCHA.y });
      L.push({ x: cx, y: ty - 2 * kt, r: Math.max(W, H) * 0.16, cor: "#ffb060", tipo: "tocha", k: kt });
    });
    return L;
  }
  function moldura(g, a, T) {   // borda de pedra das aberturas
    const m = 2 * P; g.save(); g.translate(a.x - m, a.y - m); pintaArco(g, arco(a.w + 2 * m, a.h + m, 0), "#120d12"); pintaArco(g, arco(a.w + 2 * m, a.h + m, P), T.parede[2]); g.restore();
    R(g, a.x - 2 * P, a.y + a.h - P, a.w + 4 * P, 2 * P, T.parede[2]); R(g, a.x - 2 * P, a.y + a.h + P, a.w + 4 * P, P, "rgba(0,0,0,.4)");   // parapeito
    R(g, a.x + a.w / 2 - 2 * P, a.y - 2 * P, 4 * P, 3 * P, T.parede[2]);                                                                    // pedra-chave
  }
  function abre(g, a) { g.save(); g.globalCompositeOperation = "destination-out"; g.translate(a.x, a.y); pintaArco(g, arco(a.w, a.h, 0), "#000"); g.restore(); }

  // rachaduras finas e tufos de musgo na parede do fundo (fixos por sala)
  function rachaduras(g, G, sala) {
    const sem = sala.length * 13, musgo = { armaduras: "rgba(80,110,60,.55)", prisao: "rgba(90,140,70,.6)", biblioteca: "rgba(80,100,60,.35)", cripta: "rgba(70,120,130,.5)", secreta: "rgba(120,80,140,.4)" }[sala] || "rgba(80,110,60,.5)";
    for (let i = 0; i < 9; i++) {
      let x = G.xL + sorte(i, sem) * (G.xR - G.xL), y = G.faixaTopo + sorte(i, sem + 1) * (G.chaoY - G.faixaTopo) * 0.8; const n = 6 + Math.floor(sorte(i, sem + 2) * 10);
      for (let s = 0; s < n; s++) { R(g, x, y, P, P, "rgba(0,0,0,.45)"); R(g, x + P, y, P, P, "rgba(255,255,255,.05)"); x += (sorte(i * 31 + s, sem + 3) < .5 ? -P : P); y += P;
        if (sorte(i * 17 + s, sem + 4) > .85) R(g, x + 2 * P * (s % 2 ? 1 : -1), y + P, P, 2 * P, "rgba(0,0,0,.35)"); }
    }
    for (let i = 0; i < 16; i++) { const x = G.xL + sorte(i, sem + 5) * (G.xR - G.xL), h = (1 + Math.floor(sorte(i, sem + 6) * 4)) * P, w = (2 + Math.floor(sorte(i, sem + 7) * 4)) * P;
      for (let yy = 0; yy < h; yy += P) R(g, x + (yy / P % 2) * P, G.chaoY - 3 * P - h + yy, Math.max(P, w - yy), P, musgo);
      if (i % 3 === 0) R(g, x + P, G.faixaTopo + sorte(i, sem + 8) * (G.chaoY - G.faixaTopo) * 0.6, P, (2 + i % 4) * P, musgo); }
  }
  // brilho das tochas refletido no chão de pedra (faixa que desce e some, com falhas, como pedra molhada)
  function reflexos(g, G, luzes) {
    const alt = (H - G.chaoY) * 0.42;
    luzes.forEach((l, n) => { for (let y = G.chaoY + 3 * P; y < G.chaoY + alt; y += P) { const t = (y - G.chaoY) / alt; if (sorte(n, Math.round(y / P)) < 0.3 * t) continue;
      const w = Math.max(P, (3 + t * 5) * P), a = 0.16 * (1 - t); g.fillStyle = `rgba(255,170,90,${a.toFixed(3)})`; g.fillRect(q(l.x - w / 2), q(y), q(w), P); } });
  }

  // no lugar das portas dos lados (Masmorra só de chefões): tapeçaria vermelha com a garra da toupeira
  function tapecaria(g, G, p) {
    const w = q(p.w * 0.62), h = q(p.h * 0.72), x = q(p.x + (p.w - w) / 2), y = q(p.y + p.h * 0.02), m = x + w / 2, C = ["#2c0b12", "#4f1420", "#701e2c", "#8e2c3a"], O = ["#6b4a1c", "#a87a2c", "#d9a441"];
    R(g, x - 3 * P, y - 2 * P, w + 6 * P, 2 * P, O[1]); R(g, x - 3 * P, y - 2 * P, w + 6 * P, P, O[2]); R(g, x - 4 * P, y - 3 * P, 2 * P, 4 * P, O[2]); R(g, x + w + 2 * P, y - 3 * P, 2 * P, 4 * P, O[2]);
    for (let a = 0; a < w; a += P) { const t = a / w, d = q(Math.abs(t - 0.5) * 2 * h * 0.16), dobra = Math.sin(t * 19) , c = C[dobra > 0.45 ? 3 : dobra > -0.35 ? 2 : 1]; R(g, x + a, y, P, h - d, a < P || a >= w - P ? C[0] : c); if (a >= 2 * P && a < w - 2 * P) R(g, x + a, y + h - d - 3 * P, P, P, O[1]); R(g, x + a, y + h - d, P, (a / P) % 2 ? 2 * P : P, O[a / P % 2 ? 1 : 0]); }
    R(g, x + 2 * P, y + 2 * P, w - 4 * P, P, O[1]); R(g, x + 2 * P, y + 2 * P, P, h * 0.78, O[1]); R(g, x + w - 3 * P, y + 2 * P, P, h * 0.78, O[1]);
    const k = Math.max(P, q(w / 16)), cy = y + h * 0.42; R(g, m - 3 * k, cy, 6 * k, 4 * k, O[2]); R(g, m - 4 * k, cy + k, 8 * k, 2 * k, O[2]); R(g, m - 3 * k, cy + 3 * k, 6 * k, k, O[1]);
    [-3, -1, 1, 3].forEach(i => { const alto = Math.abs(i) === 1 ? 5 : 4; R(g, m + i * k - k / 2, cy - alto * k, k, alto * k, O[2]); R(g, m + i * k - k / 2, cy - (alto + 1) * k, k, k, "#f3e0a8"); });
  }

  /* ---------- as portas ---------- */
  const COR_PADRAO = { facil: "#86c24f", media: "#f2a93b", dificil: "#ff5a36" }, NIVEIS = ["facil", "media", "dificil"];
  const facil = f => 1 - Math.pow(1 - Math.max(0, Math.min(1, f)), 3);
  function porta(g, A, p, i, estado, f, cores) {
    usa(A); const tipo = NIVEIS[i] || "facil", cor = (cores || COR_PADRAO)[tipo];
    g.save(); g.imageSmoothingEnabled = false; g.translate(p.x, p.y);
    const m = 3 * P; g.save(); g.translate(-m, -m); pintaArco(g, arco(p.w + 2 * m, p.h + m, 0), "#2a2228"); pintaArco(g, arco(p.w + 2 * m, p.h + m, P), "#4a3f48"); g.restore();
    pintaArco(g, arco(p.w, p.h, 0), cor);
    const dentro = arco(p.w, p.h, P), w = p.w, h = p.h;
    g.save(); g.beginPath(); dentro.forEach(([y, a, b]) => g.rect(a, y, b - a, P)); g.clip();
    if (estado === "abrindo") {
      folha(g, tipo, w, h, false);
      const ab = facil(f); g.beginPath(); dentro.forEach(([y, a, b]) => { const mm = (a + b) / 2, meia = (b - a) / 2 * ab; g.rect(Math.round(mm - meia), y, Math.round(meia * 2), P); }); g.fillStyle = "#050307"; g.fill();
    } else {
      const fe = estado === "lotada" ? 1 : estado === "lotando" ? f : 0;
      folha(g, tipo, w, h, fe);
      if (estado === "lotando" || estado === "lotada") tranca(g, tipo, w, h, fe);
      if (estado === "lotada") { g.fillStyle = "rgba(0,0,0,.55)"; g.fillRect(0, 0, w, h); }
    }
    g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(w - 2 * P, 0, 2 * P, h);
    g.restore(); g.restore();
  }
  // a folha da porta: madeira (fácil), ferro (média), caveira (difícil). boca = quanto a mandíbula já fechou (caveira)
  function folha(g, tipo, w, h, boca) {
    if (tipo === "facil") {
      const tb = Math.max(P * 3, q(w / 5));
      for (let x = 0, n = 0; x < w; x += tb, n++) { g.fillStyle = ["#7a4e28", "#6b4423", "#8a5a30"][n % 3]; g.fillRect(x, 0, tb, h); g.fillStyle = "#3d2412"; g.fillRect(x, 0, P, h); g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect(x + P, 0, P, h); }
      [0.3, 0.72].forEach(f => { g.fillStyle = "#3a3e44"; g.fillRect(0, q(h * f), w, 2 * P); g.fillStyle = "#7a8088"; for (let x = 2 * P; x < w; x += 4 * P) g.fillRect(x, q(h * f), P, P); });
      g.fillStyle = "#d9a441"; g.fillRect(q(w * 0.78), q(h * 0.5), 2 * P, 3 * P); g.fillStyle = "#3d2412"; g.fillRect(q(w * 0.78) + P / 2 | 0, q(h * 0.5) + P, P, P);
    } else if (tipo === "media") {
      g.fillStyle = "#6a7079"; g.fillRect(0, 0, w, h);
      for (let y = q(h * 0.18); y < h; y += q(h * 0.2)) { g.fillStyle = "#3a3e44"; g.fillRect(0, y, w, P); g.fillStyle = "#8a929c"; g.fillRect(0, y + P, w, P); }
      g.fillStyle = "#a9b1ba"; for (let y = 3 * P; y < h; y += 5 * P) for (let x = 3 * P; x < w - 2 * P; x += 5 * P) g.fillRect(x, y, P, P);
      const jx = q(w * 0.3), jw = q(w * 0.4), jy = q(h * 0.12), jh = q(h * 0.14);
      g.fillStyle = "#0c0a0e"; g.fillRect(jx, jy, jw, jh); g.fillStyle = "#8a929c"; for (let x = jx + P; x < jx + jw; x += 3 * P) g.fillRect(x, jy, P, jh);
    } else {
      for (let x = 0, n = 0; x < w; x += 3 * P, n++) { g.fillStyle = ["#2e2233", "#3a2b40", "#261c2a"][n % 3]; g.fillRect(x, 0, 3 * P, h); }
      // caveira grande com mandíbula: a boca (escura) fecha quando a porta lota
      const k = passo(w / 18), cx = w / 2, cy = q(h * 0.12), cw = 14 * k;
      disco(g, cx, cy + 5 * k, 7 * k, 6 * k, "#121014"); disco(g, cx, cy + 5 * k, 6 * k, 5 * k, "#e8dcc0");
      R(g, cx - 4 * k, cy + 4 * k, 3 * k, 3 * k, "#121014"); R(g, cx + k, cy + 4 * k, 3 * k, 3 * k, "#121014"); R(g, cx - k / 2, cy + 7 * k, k, k, "#121014");
      const ab = 4 * k * (1 - facil(boca || 0)), dy = cy + 10 * k;   // abertura da boca
      R(g, cx - 5 * k, dy, 10 * k, ab + 2 * k, "#121014");
      for (let t = 0; t < 5; t++) { R(g, cx - 4.5 * k + t * 2 * k, dy, 1.5 * k, k * 1.2, "#e8dcc0"); R(g, cx - 4.5 * k + t * 2 * k, dy + ab + k * 0.8, 1.5 * k, k * 1.2, "#e8dcc0"); }
      R(g, cx - 5 * k, dy + ab + 2 * k, 10 * k, 2 * k, "#e8dcc0"); R(g, cx - 5 * k, dy + ab + 4 * k, 10 * k, k, "#121014");   // mandíbula
      void cw;
      corrente(g, P, q(h * 0.48), w - P, q(h * 0.95)); corrente(g, w - P, q(h * 0.48), P, q(h * 0.95));
      g.fillStyle = "#d9a441"; g.fillRect(q(w / 2 - 2 * P), q(h * 0.7), 4 * P, 3 * P); g.fillStyle = "#121014"; g.fillRect(q(w / 2), q(h * 0.7) + P, P, P);
    }
  }
  // porta lotando: madeira = tranca cai nos suportes; ferro = grade desce; caveira = a boca fecha (já na folha) + correntes esticam
  function tranca(g, tipo, w, h, f) {
    if (tipo === "facil") {
      const yAlvo = q(h * 0.5), e = facil(f), quica = f > 0.7 && f < 1 ? Math.sin((f - 0.7) / 0.3 * Math.PI) * P * 2 : 0, y = q(-h * 0.25 + (yAlvo + h * 0.25) * e - quica);
      [P * 2, w - 5 * P].forEach(x => { R(g, x, yAlvo - P, 3 * P, 5 * P, "#3a3e44"); R(g, x, yAlvo - P, 3 * P, P, "#7a8088"); });
      R(g, 0, y, w, 3 * P, "#4a2a12"); R(g, 0, y, w, P, "#8a5a30"); R(g, 0, y + 3 * P, w, P, "rgba(0,0,0,.5)");
    } else if (tipo === "media") {
      const lim = q(h * facil(f));
      g.fillStyle = "rgba(5,3,7,.45)"; g.fillRect(0, 0, w, lim);
      g.fillStyle = "#2a2e34"; for (let x = P; x < w; x += 4 * P) g.fillRect(x, 0, 2 * P, lim); for (let y = lim - 2 * P; y > 0; y -= 6 * P) g.fillRect(0, y, w, 2 * P);
      g.fillStyle = "#9aa2ac"; for (let x = P; x < w; x += 4 * P) g.fillRect(x, Math.max(0, lim - 2 * P), 2 * P, 2 * P);
    } else {
      if (f > 0.85) { g.fillStyle = `rgba(255,60,40,${(1 - f) * 2})`; g.fillRect(0, 0, w, h); }   // clarão quando a boca bate
    }
  }
  // bolinhas de vaga na parte de baixo da porta: acesa = vaga livre, apagada = ocupada
  function vagas(g, A, p, livres, total) {
    usa(A); total = Math.max(1, total | 0); livres = Math.max(0, Math.min(total, livres | 0));
    const d = Math.max(2 * P, q(Math.min(p.w / (total * 2.2), 4 * P))), esp = d, larg = total * d + (total - 1) * esp, x0 = q(p.x + p.w / 2 - larg / 2), y = q(p.y + p.h - d - 5 * P);   // embaixo, na própria porta (em cima ficam as aberturas)
    R(g, x0 - P * 2, y - P * 2, larg + 4 * P, d + 4 * P, "rgba(10,7,12,.75)");
    for (let k = 0; k < total; k++) { const x = x0 + k * (d + esp), livre = k < livres;
      R(g, x, y, d, d, livre ? "#ffd257" : "#2a2228"); if (livre) R(g, x, y, d, P, "#fff6d0"); else R(g, x + P, y + P, Math.max(P, d - 2 * P), Math.max(P, d - 2 * P), "#121014"); }
    return { x: x0 - 2 * P, y: y - 2 * P, w: larg + 4 * P, h: d + 4 * P };
  }
  function bandeira(g, G, andar, tr) {
    const t = tr ? String(tr("mAndar", { n: andar })) : "ANDAR " + andar, B = G.bandeira; if (!B.h) return;
    g.font = FONTE(B.fs, true); const bw = q(g.measureText(t).width + 8 * P), bx = q(W / 2 - bw / 2), by = B.y, bh = B.h;
    R(g, bx - P, by - P, bw + 2 * P, P, "#5a3a20");
    R(g, bx, by, bw, bh, "#7a1f24"); R(g, bx, by, bw, P, "#d9a441"); R(g, bx, by + bh - P, bw, P, "#d9a441");
    for (let x = bx; x < bx + bw; x += 2 * P) R(g, x, by + bh, P, P, "#7a1f24");
    texto(g, t, W / 2, by + bh / 2, B.fs, "#ffd257", true);
  }
  // fogo das tochas (a cena chama a cada quadro)
  function fogo(g, A, luz, agora, i) {
    if (luz.tipo !== "tocha" && luz.tipo !== "vela") return;   // cristal e runa não têm fogo
    usa(A); const k = luz.k || P, fr = FOGO[Math.floor(agora / 130 + (i || 0)) % 3];
    mapa(g, fr, Math.round(luz.x - 3 * k), Math.round(luz.y - 4 * k), k, luz.tipo === "vela" ? { ...PAL_FOGO, r: PAL_FOGO.o } : PAL_FOGO);
  }

  /* ---------- enfeites de cada sala ---------- */
  // lugares no chão perto dos cantos (longe do meio, onde ficam as toupeiras)
  function cantos(G) {
    const y = G.chaoY + (G.baixo - G.chaoY) * 0.3, m = Math.max(6 * P, W * (G.deitado ? 0.07 : 0.1));
    return { esq: { x: m, y }, dir: { x: W - m, y }, esqF: { x: m * 0.7, y: G.chaoY + (G.baixo - G.chaoY) * 0.55 }, dirF: { x: W - m * 0.7, y: G.chaoY + (G.baixo - G.chaoY) * 0.55 } };
  }
  const tamChao = G => Math.max(10 * P, Math.min(W * 0.14, (G.baixo - G.chaoY) * 0.45));

  function estandarte(g, x, y, w, h, cor, emb) {
    R(g, x - w / 2 - 2 * P, y - P, w + 4 * P, 2 * P, "#5a3a20"); R(g, x - w / 2 - 3 * P, y - 2 * P, 2 * P, 4 * P, "#d9a441"); R(g, x + w / 2 + P, y - 2 * P, 2 * P, 4 * P, "#d9a441");
    for (let yy = 0; yy < h; yy += P) { const corte = yy > h * 0.8 ? Math.abs(((yy - h * 0.8) / (h * 0.2)) * w / 2) : 0; R(g, x - w / 2 + 0, y + yy, w / 2 - corte, P, cor); R(g, x + corte, y + yy, w / 2 - corte, P, cor); }
    R(g, x - w / 2, y + P, P, h * 0.8, "rgba(0,0,0,.3)"); R(g, x - w / 2 + 2 * P, y + 2 * P, w - 4 * P, P, "#d9a441");
    if (emb) { const k = passo(w / 10); mapa(g, ESCUDO, Math.round(x - 6 * k / 2), Math.round(y + h * 0.25), Math.max(P, k / 2 | 0) || P, PAL_ESC, true); }
  }
  function armaduras(g, G, T, ab, S) {
    const L = [], V = [], O = [];
    // estandartes vermelhos
    const hs = Math.max(14 * P, G.faixa * 0.32), ws = Math.max(6 * P, q(W * 0.05));
    const xsB = ab.length && !ab[0].lado ? [(ab[0].x + ab[0].w + ab[1].x) / 2, (ab[1].x + ab[1].w + ab[2].x) / 2] : (G.xL > 0 ? [G.xL * 0.55, W - G.xL * 0.55] : [G.d0.x - G.lado * 0.15, G.d2.x + G.d2.w + G.lado * 0.15]);
    const yB = ab.length && !ab[0].lado ? G.faixaTopo + 2 * P : G.faixaTopo;
    xsB.forEach(x => { estandarte(g, x, yB, ws, Math.min(hs, ab.length && !ab[0].lado ? ab[0].y - yB + ab[0].h * 0.3 : G.d0.y - yB - 4 * P), "#8f1f24", true); V.push({ tipo: "estandarte", x, y: yB, w: ws, h: hs }); });
    O.push("estandarte");
    // escudo com espadas cruzadas no alto do meio
    const ke = passo(Math.min(W * 0.1, G.faixa * 0.25 + 10) / 12), xe = W / 2, ye = ab.length && !ab[0].lado ? Math.max(G.faixaTopo, ab[1].y - 14 * ke) : G.faixaTopo;
    for (let s = 0; s < 18; s++) { R(g, xe - 9 * ke + s * ke, ye + s * ke * 0.7, ke, ke, "#c9d1d9"); R(g, xe + 9 * ke - s * ke, ye + s * ke * 0.7, ke, ke, "#c9d1d9"); }
    R(g, xe - 10 * ke, ye + 13 * ke, 3 * ke, ke, "#d9a441"); R(g, xe + 7 * ke, ye + 13 * ke, 3 * ke, ke, "#d9a441");
    mapa(g, ESCUDO, Math.round(xe - 6 * ke), Math.round(ye + 2 * ke), ke, PAL_ESC, true); O.push("escudo-espadas");
    // as armaduras: dentro das aberturas dos lados (em pé) ou no chão na frente das aberturas (deitado)
    const altA = ab.length ? Math.min(ab[0].h * 0.8, ab[0].w * 1.7) : G.d0.h * 0.8, k = passo(altA / 30);
    const lugares = ab.length && !ab[0].lado ? [ab[0], ab[2]].map(a => [a.x + a.w / 2, a.y + a.h - 30 * k - P]) : ab.map(a => [a.x + a.w / 2, G.chaoY - 30 * k]);
    if (ab.length && !ab[0].lado) { ab[0].nicho = ab[2].nicho = true; }
    lugares.forEach(([cx, y]) => { R(g, cx - 9 * k, y + 28 * k, 18 * k, 3 * k, T.parede[2]); R(g, cx - 9 * k, y + 28 * k, 18 * k, P, "rgba(255,255,255,.12)");
      mapa(g, ARMADURA, Math.round(cx - 8 * k), Math.round(y), k, PAL_ACO, true); V.push({ tipo: "estatua", x: cx, y: y + 6 * k, k, olho: [cx - k, y + 5 * k] }); });
    O.push("armadura");
    // lustre de ferro pendurado com velas
    const lx = W / 2, ly = q(G.faixaTopo - 2 * P), lw = q(Math.min(W * 0.22, 26 * P));
    if (ab.length && ab[0].lado) {   // deitado: um lustre pendurado no alto de cada abertura
      ab.forEach(a => { const x = a.x + a.w / 2, yy = a.y + a.h * 0.22; R(g, x - P / 2, a.y, P, a.h * 0.22, "#2a2228"); R(g, x - a.w * 0.32, yy, a.w * 0.64, 2 * P, "#3a3036");
        [-0.28, 0, 0.28].forEach(t => { const xv = x + t * a.w; R(g, xv - P / 2, yy - 3 * P, P, 3 * P, "#efe6cf"); L.push({ x: xv, y: yy - 3 * P, r: W * 0.06, cor: "#ffcf80", tipo: "vela", k: Math.max(1, P / 2 | 0) }); }); });
    } else if (!(ab.length && !ab[0].lado)) {
      R(g, lx - P / 2, 0, P, ly, "#2a2228"); R(g, lx - lw / 2, ly, lw, 2 * P, "#3a3036"); R(g, lx - lw / 2, ly + 2 * P, 2 * P, 2 * P, "#3a3036"); R(g, lx + lw / 2 - 2 * P, ly + 2 * P, 2 * P, 2 * P, "#3a3036");
      [-0.5, -0.17, 0.17, 0.5].forEach(t => { const x = lx + t * (lw - 2 * P); R(g, x - P / 2, ly - 3 * P, P, 3 * P, "#efe6cf"); L.push({ x, y: ly - 3 * P, r: W * 0.08, cor: "#ffcf80", tipo: "vela", k: Math.max(1, P / 2 | 0) }); });
    } else {   // em pé: o lustre fica no arco do meio, pendurado na frente do fundo
      const a = ab[1], yy = a.y + a.h * 0.25; R(g, lx - P / 2, a.y, P, a.h * 0.25, "#2a2228"); R(g, lx - a.w * 0.3, yy, a.w * 0.6, 2 * P, "#3a3036");
      [-0.3, 0, 0.3].forEach(t => { const x = lx + t * a.w; R(g, x - P / 2, yy - 3 * P, P, 3 * P, "#efe6cf"); L.push({ x, y: yy - 3 * P, r: W * 0.1, cor: "#ffcf80", tipo: "vela", k: Math.max(1, P / 2 | 0) }); });
    }
    O.push("lustre");
    // tapete vermelho do meio
    tapete(g, G, W / 2, G.d1.w * 0.7, "#6e1a1e", "#c9941c"); O.push("tapete");
    // suporte de lanças e barril nos cantos
    const C = cantos(G), ts = tamChao(G), kl = passo(ts / 18);
    [C.esq].forEach(({ x, y }) => { S.push(sombra(g, x, y, 10 * kl)); R(g, x - 5 * kl, y - 2 * kl, 10 * kl, 2 * kl, "#5a3a20");
      for (let s = -2; s <= 2; s++) { R(g, x + s * 2 * kl - kl / 2, y - 16 * kl, kl, 15 * kl, "#6b4423"); R(g, x + s * 2 * kl - kl, y - 18 * kl, 2 * kl, 2 * kl, "#c9d1d9"); } });
    O.push("suporte-lancas");
    [C.dir].forEach(({ x, y }) => { S.push(sombra(g, x, y, 9 * kl)); for (let yy = 0; yy < 10 * kl; yy += P) { const ww = 8 * kl * (0.85 + 0.15 * Math.sin(yy / (10 * kl) * Math.PI)); R(g, x - ww / 2, y - 10 * kl + yy, ww, P, "#6b4423"); }
      [2, 7].forEach(t => R(g, x - 4 * kl, y - 10 * kl + t * kl, 8 * kl, kl, "#3a3e44")); });
    O.push("barril");
    return { L, V, O };
  }
  function prisao(g, G, T, ab, S) {
    const L = [], V = [], O = [];
    for (let i = 0; i < 40; i++) R(g, sorte(i, 31) * W, sorte(i, 32) * G.chaoY, P, 2 * P + sorte(i, 33) * 5 * P, "rgba(120,170,120,.16)");   // limo escorrendo
    O.push("limo");
    // grades nas aberturas (celas) e olhos lá dentro
    ab.forEach((a, n) => {
      const fx = arco(a.w, a.h, 0); g.save(); g.translate(a.x, a.y); g.beginPath(); fx.forEach(([y, x0, x1]) => g.rect(x0, y, x1 - x0, P)); g.clip();
      a.nicho = true;   // cela: o fundo aparece entre as barras
      g.fillStyle = "#4a4f55"; for (let x = 2 * P; x < a.w - P; x += 4 * P) g.fillRect(x, 0, 2 * P, a.h); g.fillStyle = "#6a7079"; g.fillRect(0, q(a.h * 0.35), a.w, 2 * P); g.fillRect(0, q(a.h * 0.78), a.w, 2 * P);
      g.restore(); V.push({ tipo: "olhos", x: a.x + a.w * (n % 2 ? 0.65 : 0.35), y: a.y + a.h * 0.55, cor: n === 1 ? "#ff5a36" : "#ffd257" });
    });
    O.push("grade");
    // correntes penduradas com algemas
    const xs = ab.length && !ab[0].lado ? [(ab[0].x + ab[0].w + ab[1].x) / 2, (ab[1].x + ab[1].w + ab[2].x) / 2] : [W * 0.3, W * 0.7];   // no meio fica a placa do andar
    xs.forEach((x, i) => { const comp = (ab.length && !ab[0].lado ? ab[0].y + ab[0].h * 0.5 : G.d0.y - 6 * P) * (0.6 + 0.3 * sorte(i, 34));
      R(g, x - 2 * P, 0, 5 * P, 2 * P, "#3a3e44"); V.push({ tipo: "corrente", x, y0: 0, y1: comp }); });
    O.push("corrente", "algema");
    // palha, balde, poça e catre
    for (let i = 0; i < 80; i++) R(g, sorte(i, 35) * W, G.chaoY + 3 * P + sorte(i, 36) * (G.baixo - G.chaoY) * 0.8, 3 * P, P, sorte(i, 37) < .5 ? "#a8893a" : "#7a6428");
    O.push("palha");
    const C = cantos(G), ts = tamChao(G), kb = passo(ts / 14);
    { const { x, y } = C.esq; S.push(sombra(g, x, y, 9 * kb)); for (let yy = 0; yy < 8 * kb; yy += P) { const ww = 7 * kb + yy * 0.25; R(g, x - ww / 2, y - 8 * kb + yy, ww, P, "#6b4423"); }
      R(g, x - 4 * kb, y - 8 * kb, 8 * kb, kb, "#3a3e44"); R(g, x - 4 * kb, y - 3 * kb, 8.5 * kb, kb, "#3a3e44"); R(g, x - 3 * kb, y - 11 * kb, 6 * kb, P, "#8e97a1"); }
    O.push("balde");
    { const { x, y } = C.dirF; disco(g, x, y, ts * 0.55, ts * 0.14, "#1c2a2e"); disco(g, x - ts * 0.1, y - P, ts * 0.3, ts * 0.06, "#3a5a66"); R(g, x - ts * 0.2, y - P, 2 * P, P, "#9fd0e0"); }
    O.push("poca");
    { const { x, y } = C.dir; S.push(sombra(g, x, y, 14 * kb)); R(g, x - 7 * kb, y - 5 * kb, 14 * kb, 2 * kb, "#5a3a20"); R(g, x - 7 * kb, y - 5 * kb, 14 * kb, P, "#7a5634"); R(g, x - 6 * kb, y - 3 * kb, kb, 3 * kb, "#3d2412"); R(g, x + 5 * kb, y - 3 * kb, kb, 3 * kb, "#3d2412");
      for (let i = 0; i < 10; i++) R(g, x - 6 * kb + sorte(i, 38) * 12 * kb, y - 6 * kb, 2 * P, P, "#a8893a"); }
    O.push("catre");
    return { L, V, O };
  }
  function estante(g, x, y, w, h, sem) {
    R(g, x - P, y - P, w + 2 * P, h + 2 * P, "#121014"); R(g, x, y, w, h, "#3d2412");
    const prat = Math.max(3, Math.round(h / (14 * P))), ph = h / prat;
    for (let s = 0; s < prat; s++) {
      const y0 = y + s * ph; R(g, x, y0 + ph - 2 * P, w, 2 * P, "#6b4423");
      let bx = x + P; while (bx < x + w - 2 * P) {
        const r = sorte(Math.round(bx) + (sem || 0), s + Math.round(y)), bw = (1 + Math.floor(r * 3)) * P, bh = ph - 2 * P - Math.floor(sorte(s, Math.round(bx)) * 3) * P;
        if (r < 0.1) { bx += bw + P; continue; }
        R(g, bx, y0 + ph - 2 * P - bh, Math.min(bw, x + w - P - bx), bh, ["#7a1f24", "#2f5a8a", "#4f7a2f", "#8a6a2a", "#5a2f6a", "#a8893a"][Math.floor(r * 6)]);
        R(g, bx, y0 + ph - 2 * P - bh + P, Math.min(bw, x + w - P - bx), P, "rgba(255,255,255,.2)"); bx += bw;
      }
    }
  }
  function biblioteca(g, G, T, ab, S) {
    const L = [], V = [], O = [];
    // estantes: nas aberturas dos lados (em pé) ou entre a parede lateral e as portas (deitado)
    const lados = ab.length && !ab[0].lado ? [ab[0], ab[2]] : ab; lados.forEach(a => { a.nicho = true; });
    lados.forEach((a, i) => { estante(g, a.x + P, a.y + a.h * 0.22, a.w - 2 * P, a.h * 0.78 - P, i * 17);
      // escada encostada na primeira
      if (i === 0) { const lx = a.x + a.w * 0.72, ly = a.y + a.h * 0.3, lh = (ab[0].lado ? G.chaoY : a.y + a.h) - ly;
        for (let s = 0; s < lh; s += P) { R(g, lx + s * 0.12, ly + s, P, P, "#8a5a30"); R(g, lx + s * 0.12 + 5 * P, ly + s, P, P, "#8a5a30"); }
        for (let s = 3 * P; s < lh; s += 5 * P) R(g, lx + s * 0.12, ly + s, 6 * P, P, "#a8784a"); } });
    O.push("estante", "escada");
    // estante no alto do meio (em pé) ou em cima das portas
    if (ab.length && !ab[0].lado) estante(g, W / 2 - W * 0.28, G.faixaTopo + P, W * 0.56, Math.max(8 * P, ab[1].y - G.faixaTopo - 6 * P), 33);
    // teias no alto
    const teia = (x, y, dx, dy, tam) => { g.fillStyle = "rgba(230,230,230,.35)";
      for (let a = 0; a <= 4; a++) { const ang = a / 4 * Math.PI / 2; for (let r = 0; r < tam; r += P) g.fillRect(q(x + dx * Math.cos(ang) * r), q(y + dy * Math.sin(ang) * r), P, P); }
      for (let r = tam * 0.3; r < tam; r += tam * 0.25) for (let a = 0; a <= 12; a++) { const ang = a / 12 * Math.PI / 2; g.fillRect(q(x + dx * Math.cos(ang) * r), q(y + dy * Math.sin(ang) * r), P, P); } };
    teia(G.xL, 0, 1, 1, Math.min(W, H) * 0.1); teia(G.xR, 0, -1, 1, Math.min(W, H) * 0.09); O.push("teia");
    const C = cantos(G), ts = tamChao(G), kk = passo(ts / 16);
    // púlpito com livro aberto e vela
    { const { x, y } = C.esq; S.push(sombra(g, x, y, 10 * kk)); R(g, x - kk, y - 10 * kk, 2 * kk, 10 * kk, "#5a3a20"); R(g, x - 4 * kk, y - kk, 8 * kk, kk, "#5a3a20");
      for (let s = 0; s < 3 * kk; s += P) R(g, x - 5 * kk + s, y - 13 * kk + s * 0.3, 10 * kk - 2 * s, P, "#6b4423");
      R(g, x - 4 * kk, y - 15 * kk, 4 * kk, 2 * kk, "#e8dcc0"); R(g, x, y - 15 * kk, 4 * kk, 2 * kk, "#d8ccb0"); R(g, x - P / 2, y - 15 * kk, P, 2 * kk, "#7a1f24");
      R(g, x + 4 * kk, y - 18 * kk, kk, 3 * kk, "#efe6cf"); L.push({ x: x + 4.5 * kk, y: y - 18 * kk, r: W * 0.08, cor: "#ffcf80", tipo: "vela", k: Math.max(1, kk / 2 | 0) }); }
    O.push("pulpito", "vela");
    // globo
    { const { x, y } = C.dir; S.push(sombra(g, x, y, 8 * kk)); R(g, x - kk / 2, y - 6 * kk, kk, 6 * kk, "#5a3a20"); R(g, x - 3 * kk, y - kk, 6 * kk, kk, "#5a3a20");
      disco(g, x, y - 10 * kk, 4.5 * kk, 4.5 * kk, "#121014"); disco(g, x, y - 10 * kk, 4 * kk, 4 * kk, "#2f5a8a"); R(g, x - 2 * kk, y - 12 * kk, 2 * kk, 2 * kk, "#4f7a2f"); R(g, x + kk, y - 9 * kk, 2 * kk, kk, "#4f7a2f");
      for (let a = 0; a < 12; a++) R(g, x + Math.cos(a / 12 * 6.283) * 5 * kk, y - 10 * kk + Math.sin(a / 12 * 6.283) * 5 * kk, P, P, "#d9a441"); }
    O.push("globo");
    // pilhas de livros e livros caídos
    const kl = passo(Math.min(W, H) / 150);
    [C.esqF, C.dirF].forEach(({ x, y }, i) => { S.push(sombra(g, x, y, 9 * kl)); for (let s = 0; s < 4 + i; s++) mapa(g, LIVRO, Math.round(x - 4 * kl + (sorte(s, i + 60) - .5) * 2 * kl), Math.round(y - (s + 1) * 6 * kl), kl, { ...PAL_LIVRO, a: ["#2f5a8a", "#4f7a2f", "#7a1f24", "#5a2f6a"][s % 4] }); });
    O.push("pilha-livros");
    for (let i = 0; i < 6; i++) { const x = W * (0.2 + sorte(i, 41) * 0.6), y = G.chaoY + 3 * P + sorte(i, 42) * (G.baixo - G.chaoY) * 0.15; mapa(g, LIVRO, Math.round(x), Math.round(y), kl, { ...PAL_LIVRO, a: ["#2f5a8a", "#4f7a2f", "#7a1f24"][i % 3] }); }
    O.push("livros-caidos");
    // coisas que se mexem: livros flutuando e papéis no chão
    [0.25, 0.75].forEach((t, i) => V.push({ tipo: "livro", x: W * t, y: G.faixaTopo + (G.d0.y - G.faixaTopo) * (0.4 + 0.2 * i), cor: ["#2f5a8a", "#7a1f24"][i] }));
    for (let i = 0; i < 6; i++) V.push({ tipo: "papel", x: W * (0.1 + sorte(i, 43) * 0.8), y: G.chaoY + (G.baixo - G.chaoY) * (0.2 + sorte(i, 44) * 0.6) });
    return { L, V, O };
  }
  function caixao(g, cx, y, w, h) {
    g.fillStyle = "#121014";
    for (let yy = 0; yy < h; yy += P) { const f = yy / h, ww = w * (f < 0.25 ? 0.7 + f * 1.2 : 1 - (f - 0.25) * 0.55); g.fillRect(q(cx - ww / 2) - P, q(y + yy), q(ww) + 2 * P, P); }
    for (let yy = P; yy < h - P; yy += P) { const f = yy / h, ww = w * (f < 0.25 ? 0.7 + f * 1.2 : 1 - (f - 0.25) * 0.55); g.fillStyle = yy % (4 * P) < P ? "#3a2418" : "#5a3a24"; g.fillRect(q(cx - ww / 2), q(y + yy), q(ww), P); }
    R(g, cx - P, y + h * 0.15, 2 * P, h * 0.4, "#c9b79c"); R(g, cx - w * 0.18, y + h * 0.27, w * 0.36, 2 * P, "#c9b79c");
  }
  function cripta(g, G, T, ab, S) {
    const L = [], V = [], O = [];
    const lados = ab.length && !ab[0].lado ? [ab[0], ab[2]] : ab;
    lados.forEach(a => { a.nicho = true; g.save(); g.translate(a.x, a.y); pintaArco(g, arco(a.w, a.h, 0), "#0a0b10"); g.restore(); caixao(g, a.x + a.w / 2, a.y + a.h * 0.12, a.w * 0.62, a.h * 0.84); });
    O.push("caixao");
    // ossuário: parede de crânios no alto (em pé) ou em cima das portas
    const ko = passo(Math.min(W, H) / 170), oy0 = G.faixaTopo + P, oy1 = ab.length && !ab[0].lado ? ab[1].y - 4 * P : G.d0.y - 6 * P;
    for (let y = oy0, j = 0; y < oy1 - 5 * ko; y += 6 * ko, j++) for (let x = W * 0.22 + (j % 2) * 4 * ko; x < W * 0.78 - 6 * ko; x += 8 * ko) mapa(g, CRANIO, Math.round(x), Math.round(y), ko, PAL_OSSO);
    O.push("ossuario");
    // cristais nas paredes (brilham na camada viva)
    const kc = passo(Math.min(W, H) / 110), emPe = ab.length && !ab[0].lado;
    const posC = emPe ? [[(ab[0].x + ab[0].w + ab[1].x) / 2, ab[0].y + ab[0].h * 0.45], [(ab[1].x + ab[1].w + ab[2].x) / 2, ab[0].y + ab[0].h * 0.7], [W * 0.14, G.faixaTopo + 8 * kc], [W * 0.86, G.faixaTopo + 10 * kc]]
      : [[G.xL * 0.6, G.chaoY - G.d0.h * 0.4], [W - G.xL * 0.6, G.chaoY - G.d0.h * 0.6], [G.xL * 0.8, G.faixaTopo + 10 * kc], [W - G.xL * 0.8, G.faixaTopo + 6 * kc]];
    posC.forEach(([x, y], i) => { const cor = i % 2 ? "#a35cff" : "#5ad8ff"; mapa(g, CRISTAL, Math.round(x - 3.5 * kc), Math.round(y - 8 * kc), kc, { k: "#121014", c: cor, w: "#ffffff" });
      if (i % 2 === 0) mapa(g, CRISTAL, Math.round(x + 2 * kc), Math.round(y - 5 * kc), Math.max(P, kc - P), { k: "#121014", c: cor, w: "#ffffff" });
      V.push({ tipo: "cristal", x, y: y - 4 * kc, cor }); L.push({ x, y: y - 4 * kc, r: W * 0.12, cor, tipo: "cristal" }); });
    O.push("cristal");
    const C = cantos(G), ts = tamChao(G), kk = passo(ts / 16);
    // lápides
    [C.esq, C.dir].forEach(({ x, y }, i) => { S.push(sombra(g, x, y, 9 * kk)); R(g, x - 4 * kk, y - 10 * kk, 8 * kk, 10 * kk, "#4a5266"); disco(g, x, y - 10 * kk, 4 * kk, 3 * kk, "#4a5266");
      R(g, x - 4 * kk, y - 10 * kk, P, 10 * kk, "rgba(255,255,255,.12)"); R(g, x - P, y - 9 * kk, 2 * P, 5 * kk, "#2a3040"); R(g, x - 2 * kk, y - 7.5 * kk, 4 * kk, P, "#2a3040"); if (i) R(g, x + kk, y - 12 * kk, kk, 4 * kk, "#4f7a2f"); });
    O.push("lapide");
    // candelabro de chão
    { const { x, y } = C.esqF; S.push(sombra(g, x, y, 8 * kk)); R(g, x - P / 2, y - 14 * kk, P, 14 * kk, "#3a3036"); R(g, x - 3 * kk, y - kk, 6 * kk, kk, "#3a3036"); R(g, x - 4 * kk, y - 14 * kk, 8 * kk, P, "#3a3036");
      [-4, 0, 4].forEach(t => { R(g, x + t * kk - P / 2, y - 17 * kk, P, 3 * kk, "#efe6cf"); L.push({ x: x + t * kk, y: y - 17 * kk, r: W * 0.07, cor: "#ffcf80", tipo: "vela", k: Math.max(1, kk / 2 | 0) }); }); }
    O.push("candelabro");
    // ossos pelo chão (nas beiradas)
    const kb = passo(Math.min(W, H) / 220);
    for (let i = 0; i < 12; i++) { const lado = i % 2, x = lado ? W * (0.82 + sorte(i, 51) * 0.14) : W * (0.04 + sorte(i, 51) * 0.14), y = G.chaoY + 3 * P + sorte(i, 52) * (G.baixo - G.chaoY) * 0.8;
      if (i % 4 === 0) mapa(g, CAVEIRA, Math.round(x), Math.round(y), kb, PAL_OSSO, true); else { R(g, x, y, 6 * kb, kb, "#e8dcc0"); R(g, x - kb, y - kb, kb, 3 * kb, "#e8dcc0"); R(g, x + 6 * kb, y - kb, kb, 3 * kb, "#e8dcc0"); } }
    O.push("ossos");
    V.push({ tipo: "nevoa", y: G.chaoY, h: (G.baixo - G.chaoY) * 0.5, densa: true });
    return { L, V, O };
  }
  function ouro(src) {
    const c = document.createElement("canvas"); c.width = src.width; c.height = src.height; const g = c.getContext("2d");
    g.drawImage(src, 0, 0); g.globalCompositeOperation = "saturation"; g.fillStyle = "#808080"; g.fillRect(0, 0, c.width, c.height);
    g.globalCompositeOperation = "multiply"; g.fillStyle = "#ffcf5c"; g.fillRect(0, 0, c.width, c.height);
    g.globalCompositeOperation = "destination-in"; g.drawImage(src, 0, 0); return c;
  }
  function extra(opts, nome) { try { const f = opts && opts.extras && opts.extras[nome], c = f ? f() : null; return c && c.width ? c : null; } catch (e) { return null; } }
  function secreta(g, G, T, ab, S, opts) {
    const L = [], V = [], O = [];
    [q(G.faixaTopo - 2 * P), q(G.chaoY - 5 * P)].forEach(y => { R(g, G.xL, y, G.xR - G.xL, P, "#c9941c"); R(g, G.xL, y + P, G.xR - G.xL, P, "#7a5a20"); });   // frisos dourados (fora das aberturas)
    O.push("friso");
    // as placas dos nomes: MOLYMPICS → DIGATHLON → TOUPIX
    const nomes = ["MOLYMPICS", "DIGATHLON", "TOUPIX"], fs = Math.max(9, Math.min(16, W * 0.03));
    g.font = FONTE(fs, true); const pw = q(Math.max(...nomes.map(n => g.measureText(n).width)) + 6 * P), ph = q(fs * 2.2);
    const emPe = ab.length && !ab[0].lado, yA = G.faixaTopo + ph / 2 + 2 * P;
    const pos = emPe ? nomes.map((_, i) => [W / 2, yA + i * (ph + 5 * P)]) : nomes.map((_, i) => [W / 2 + (i - 1) * (pw + 14 * P), yA]);
    if (emPe) { const fundoPl = pos[2][1] + ph / 2 + 2 * P; if (fundoPl > ab[1].y) { const a = ab[1]; a.nicho = true; g.save(); g.translate(a.x, a.y); pintaArco(g, arco(a.w, a.h, 0), T.parede[1]); g.restore(); } }
    pos.forEach(([cx, cy], i) => {
      R(g, cx - pw / 2 - P, cy - ph / 2 - P, pw + 2 * P, ph + 2 * P, "#3a2410"); R(g, cx - pw / 2, cy - ph / 2, pw, ph, i === 2 ? "#7a1f24" : "#2a1a0e");
      R(g, cx - pw / 2, cy - ph / 2, pw, P, "#ffd257"); texto(g, nomes[i], cx, cy, fs, i === 2 ? "#ffd257" : "#c9b79c", true);
      if (i < 2) { const [nx, ny] = pos[i + 1];
        if (!emPe) { const x0 = cx + pw / 2 + 2 * P, x1 = nx - pw / 2 - 2 * P; R(g, x0, cy - P / 2, x1 - x0 - 3 * P, P, "#ffd257"); for (let s = 0; s < 3; s++) R(g, x1 - (3 - s) * P, cy - (2 - s) * P - P / 2, P, (2 - s) * 2 * P + P, "#ffd257"); }
        else { const y0 = cy + ph / 2 + P, y1 = ny - ph / 2 - P; R(g, cx - P / 2, y0, P, y1 - y0 - 3 * P, "#ffd257"); for (let s = 0; s < 3; s++) R(g, cx - (2 - s) * P - P / 2, y1 - (3 - s) * P, (2 - s) * 2 * P + P, P, "#ffd257"); } }
    });
    O.push("placas-nomes");
    // estátua dourada da Naja e quadro da toupeira antiga nas aberturas dos lados
    const lados = emPe ? [ab[0], ab[2]] : ab; lados.forEach(a => { a.nicho = true; });
    if (lados.length === 2) {
      const [a, b] = lados, pedH = Math.max(3 * P, q(a.h * 0.1));
      R(g, a.x + a.w * 0.1, a.y + a.h - pedH, a.w * 0.8, pedH, "#4a3f48"); R(g, a.x + a.w * 0.1, a.y + a.h - pedH, a.w * 0.8, P, "#c9941c");
      const nj = extra(opts, "naja"), alt = Math.min(a.h * 0.6, a.w * 1.3);
      if (nj) { const k = alt / nj.height, w = nj.width * k; g.drawImage(ouro(nj), Math.round(a.x + a.w / 2 - w / 2), Math.round(a.y + a.h - pedH - alt), Math.round(w), Math.round(alt)); }
      else { const kn = passo(alt / 14); mapa(g, NAJA, Math.round(a.x + a.w / 2 - 6 * kn), Math.round(a.y + a.h - pedH - 14 * kn), kn, PAL_OURO); }
      V.push({ tipo: "ouro", x: a.x + a.w / 2, y: a.y + a.h - pedH - alt * 0.5 });
      const qw = Math.round(b.w * 0.8), qh = Math.round(Math.min(qw * 1.1, b.h * 0.6)), qx = b.x + (b.w - qw) / 2, qy = b.y + b.h * 0.3;
      R(g, qx - P, qy - P, qw + 2 * P, qh + 2 * P, "#3a2410"); R(g, qx, qy, qw, qh, "#c9941c"); R(g, qx + 2 * P, qy + 2 * P, qw - 4 * P, qh - 4 * P, "#2a1f30");
      const tv = extra(opts, "toupeiraAntiga");
      if (tv) { const lim = Math.min(qw, qh) - 8 * P, k = lim / Math.max(tv.width, tv.height); g.drawImage(tv, Math.round(qx + qw / 2 - tv.width * k / 2), Math.round(qy + qh / 2 - tv.height * k / 2), Math.round(tv.width * k), Math.round(tv.height * k)); }
      else { const kq = passo(Math.min(qw, qh) * 0.7 / 12); mapa(g, TOUP_VELHA, Math.round(qx + qw / 2 - 6 * kq), Math.round(qy + qh / 2 - 5 * kq), kq, PAL_TOUPM); }
    }
    O.push("estatua-naja", "quadro-toupeira");
    // runas gravadas (acendem na camada viva)
    const kr = passo(Math.min(W, H) / 120);
    const posR = [[W * 0.07, G.chaoY - G.d0.h * 0.5], [W * 0.93, G.chaoY - G.d0.h * 0.5], [W * 0.07, G.chaoY - G.d0.h * 0.85], [W * 0.93, G.chaoY - G.d0.h * 0.85]];
    posR.forEach(([x, y], i) => { const forma = ["k.k/.k./k.k", "kkk/k../kkk", ".k./kkk/.k.", "k../kk./kkk"][i].split("/"); mapa(g, forma, Math.round(x - 1.5 * kr), Math.round(y - 1.5 * kr), kr, { k: "#5a3a6a" }); V.push({ tipo: "runa", x, y, forma, k: kr }); });
    O.push("runa");
    // tapete roxo e dourado, baú de tesouro e pilha de moedas
    tapete(g, G, W / 2, G.d1.w * 0.7, "#4a1a5a", "#d9a441"); O.push("tapete");
    const C = cantos(G), ts = tamChao(G), kk = passo(ts / 12);
    { const { x, y } = C.esq; S.push(sombra(g, x, y, 11 * kk)); mapa(g, BAU, Math.round(x - 5 * kk), Math.round(y - 8 * kk), kk, PAL_BAU);
      for (let i = 0; i < 6; i++) R(g, x - 4 * kk + i * 1.5 * kk, y - 9 * kk - (i % 2) * kk, kk, kk, "#ffd257"); }
    O.push("bau");
    { const { x, y } = C.dir; S.push(sombra(g, x, y, 9 * kk)); for (let s = 0; s < 5; s++) { const w = (8 - s * 1.4) * kk; R(g, x - w / 2, y - (s + 1) * kk, w, kk, s % 2 ? "#c9941c" : "#ffd257"); } }
    O.push("moedas");
    V.push({ tipo: "ouro", x: W / 2, y: G.chaoY - G.d0.h * 0.2 });
    return { L, V, O };
  }
  const SALA = { armaduras, prisao, biblioteca, cripta, secreta };

  /* ---------- FRENTE: silhuetas escuras nas bordas ---------- */
  function desenhaFrente(f, sala, G) {
    const g = f.getContext("2d"), esc = "#07050a", borda = "#1a1418";
    // arco grande cortado pelas bordas (como olhar por um portal)
    const desce = G.deitado ? G.baixo - 2 * P : Math.min(G.d0.y - 8 * P, H * 0.42), lg = G.deitado ? Math.max(5 * P, Math.min(G.xL * 0.22, W * 0.035)) : Math.max(3 * P, W * 0.035);
    faixa(g, 0, H * 0.035 + 3 * P, () => 0, () => W, esc);
    for (let x = 0; x < W; x += P) { const t = Math.abs(x - W / 2) / (W / 2), y = H * 0.035 + Math.pow(t, 6) * H * 0.08; g.fillStyle = esc; g.fillRect(x, 0, P, q(y)); g.fillStyle = borda; g.fillRect(x, q(y), P, P); }
    R(g, 0, 0, lg, desce, esc); R(g, W - lg, 0, lg, desce, esc); R(g, lg, 0, P, desce, borda); R(g, W - lg - P, 0, P, desce, borda);
    for (let y = 6 * P; y < desce; y += 6 * P) { R(g, 0, y, lg, P, "#120d12"); R(g, W - lg, y, lg, P, "#120d12"); }   // juntas da pedra
    R(g, 0, desce, lg + 2 * P, 3 * P, esc); R(g, W - lg - 2 * P, desce, lg + 2 * P, 3 * P, esc);   // mísulas
    const pend = {
      armaduras: () => { [W * 0.12, W * 0.88].forEach(x => { for (let y = 0; y < H * 0.12; y += P) { const w = 5 * P * (1 - y / (H * 0.12) * 0.4); R(g, x - w / 2, y, w, P, esc); } }); },
      prisao: () => { [W * 0.06 + lg, W * 0.94 - lg].forEach((x, i) => { const comp = H * (0.16 + 0.05 * i); for (let y = 0; y < comp; y += 3 * P) { R(g, x - P, y, 3 * P, 2 * P, esc); } R(g, x - 3 * P, comp, 7 * P, 4 * P, esc); }); },
      biblioteca: () => { [[lg, 1], [W - lg, -1]].forEach(([x, d]) => { for (let a = 0; a <= 5; a++) { const ang = a / 5 * Math.PI / 2; for (let r = 0; r < W * 0.16; r += P) R(g, x + d * Math.cos(ang) * r, H * 0.035 + Math.sin(ang) * r, P, P, "rgba(200,200,210,.28)"); }
          for (let r = W * 0.05; r < W * 0.16; r += W * 0.035) for (let a = 0; a <= 14; a++) { const ang = a / 14 * Math.PI / 2; R(g, x + d * Math.cos(ang) * r, H * 0.035 + Math.sin(ang) * r, P, P, "rgba(200,200,210,.28)"); } }); },
      cripta: () => { for (let i = 0; i < 7; i++) { let x = W * (0.08 + i * 0.14) + sorte(i, 71) * 10, y = H * 0.03; const comp = H * (0.05 + sorte(i, 72) * 0.1);
          for (let s = 0; s < comp; s += P) { x += (sorte(i, s) - .5) * P * 1.5; R(g, x, y + s, Math.max(P, 3 * P * (1 - s / comp)), P, esc); } } },
      secreta: () => { [[lg, 1], [W - lg, -1]].forEach(([x, d]) => { for (let y = 0; y < H * 0.2; y += P) { const w = W * 0.07 * (1 - y / (H * 0.2)) + 2 * P; R(g, d > 0 ? x : x - w, y, w, P, "#2a0f30"); R(g, d > 0 ? x + w - P : x - w, y, P, P, "#c9941c"); } }); }
    };
    (pend[sala] || pend.armaduras)();
    // garantia: nada na frente das portas nem na faixa de baixo
    g.save(); g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000";
    G.portas.forEach(p => g.fillRect(p.x - 3 * P, p.y - 3 * P, p.w + 6 * P, p.h + 3 * P)); g.fillRect(0, G.baixo, W, H - G.baixo); g.restore();
  }

  /* ---------- ENTRADA (07/12): floresta de dia → portão na colina do castelo → elevador ---------- */
  function geoEntrada(A) {
    usa(A); const deitado = W > H, Gy = q(H * (deitado ? 0.66 : 0.64));
    const gw = q(Math.min(W * (deitado ? 0.16 : 0.3), H * 0.2)), gh = q(gw * 1.3), portao = { x: q(W / 2 - gw / 2), y: Gy - gh, w: gw, h: gh };
    const trilha = { y: q(Gy + (H - 120 - Gy) * 0.5), x0: -W * 0.1, x1: W / 2 };
    const ph = q(Math.max(4 * P, H * 0.028)), plataforma = { x: q(W * (deitado ? 0.2 : 0.06)), y: q(H * 0.62), w: q(W * (deitado ? 0.6 : 0.88)), h: ph };
    return { Gy, portao, trilha, plataforma, deitado };
  }
  const nuvem = (w) => { const h = Math.round(w * 0.42), c = tela(w, h), g = c.getContext("2d");
    [[0.3, 0.62, 0.22], [0.52, 0.45, 0.3], [0.74, 0.62, 0.2], [0.5, 0.72, 0.38]].forEach(([x, y, r]) => disco(g, w * x, h * y, w * r, h * r * 1.1, "#ffffff"));
    g.globalCompositeOperation = "source-atop"; g.fillStyle = "#d6ecf6"; g.fillRect(0, q(h * 0.7), w, h); return c; };
  function arvore(g, x, base, alt, tons, tronco) {   // árvore de copa redonda em 3 bolos, com luz de um lado
    const r = alt * 0.32; R(g, x - alt * 0.05, base - alt * 0.45, alt * 0.1, alt * 0.45, tronco); R(g, x - alt * 0.05, base - alt * 0.45, P, alt * 0.45, "rgba(255,255,255,.12)");
    [[0, -0.62, 1], [-0.55, -0.48, 0.8], [0.55, -0.5, 0.82], [0, -0.85, 0.75]].forEach(([dx, dy, k], i) => { disco(g, x + dx * r, base + dy * alt, r * k, r * k * 0.9, tons[0]);
      disco(g, x + dx * r - r * k * 0.25, base + dy * alt - r * k * 0.25, r * k * 0.55, r * k * 0.5, tons[1]); if (i === 3) disco(g, x - r * 0.3, base - alt * 0.95, r * 0.25, r * 0.2, tons[2]); });
  }
  function pinheiro(g, x, base, alt, cor) { for (let y = 0; y < alt; y += P) { const w = (y / alt) * alt * 0.42 * (1 - (Math.floor(y / (alt / 4)) % 2) * 0.12); g.fillStyle = cor; g.fillRect(q(x - w / 2), q(base - alt + y), Math.max(P, q(w)), P); } }
  function entrada(A) {
    const E = geoEntrada(A), { Gy, portao: pt, trilha } = E, cx = W / 2;
    // céu de dia, em faixas, com sol
    const ceu = tela(W, H), gc = ceu.getContext("2d"), tons = ["#3f97d8", "#4ea4df", "#5db1e5", "#6fbde9", "#84c9ee", "#9cd5f1", "#b6e1f4", "#cdebf6"];
    tons.forEach((c, i) => { gc.fillStyle = c; gc.fillRect(0, q(i * Gy / tons.length), W, q(Gy / tons.length) + P); }); gc.fillStyle = tons[7]; gc.fillRect(0, Gy, W, H - Gy);
    const sx = W * 0.8, sy = H * 0.1, sr = Math.min(W, H) * 0.06; [[2.6, "rgba(255,250,210,.12)"], [1.8, "rgba(255,250,210,.18)"], [1.25, "rgba(255,245,190,.35)"]].forEach(([k, c]) => disco(gc, sx, sy, sr * k, sr * k, c));
    disco(gc, sx, sy, sr, sr, "#fff3b0"); disco(gc, sx - sr * 0.2, sy - sr * 0.2, sr * 0.6, sr * 0.6, "#fffbe0");
    // longe: montanhas azuladas e pinheiros pequenos
    const longe = tela(W * 1.15, H), gl = longe.getContext("2d"), WL = longe.width;
    for (let x = 0; x < WL; x += P) { const y = Gy - H * 0.2 - (Math.sin(x / WL * 7.3) * 0.5 + Math.sin(x / WL * 17 + 1) * 0.25 + 0.6) * H * 0.07; gl.fillStyle = "#94c3d9"; gl.fillRect(x, q(y), P, Gy - q(y));
      if (Math.sin(x / WL * 7.3) > 0.7) { gl.fillStyle = "#eaf6fb"; gl.fillRect(x, q(y), P, 2 * P); } }
    for (let x = -P * 4; x < WL; x += q(W * 0.035)) { const a = H * (0.06 + 0.04 * sorte(x, 5)); pinheiro(gl, x, Gy - H * 0.06 + sorte(x, 6) * H * 0.02, a, "#5f9a86"); }
    gl.fillStyle = "#5f9a86"; gl.fillRect(0, q(Gy - H * 0.06), WL, H);
    // meio: colina com o castelo encravado, portão, árvores do meio, chão e trilha
    const meio = tela(W * 1.08, H), g = meio.getContext("2d"), WM = meio.width, mx = (WM - W) / 2, gx = pt.x + mx;
    const topo = pt.y - pt.h * (E.deitado ? 0.28 : 0.55), larg = Math.max(pt.w * 3.2, W * 0.62);
    // o castelo em cima da colina: muralha com ameias, 2 torres com telhado pontudo e a torre do meio, maior, com bandeira
    const pedra = ["#a9a9b6", "#9c9caa", "#90909e"], cxg = gx + pt.w / 2;
    const telhado = (x, y, w, h) => { for (let yy = 0; yy < h; yy += P) { const ww = w * (yy / h) + 2 * P; R(g, x + w / 2 - ww / 2, y + yy, ww, P, "#b5473a"); R(g, x + w / 2 + ww * 0.15, y + yy, ww * 0.35, P, "#8f2f28"); }
      R(g, x - P, y + h, w + 2 * P, P, "#6a2420"); };
    const torre = (x, w, h, base, sem, comTelhado, bandeira) => { const y = q(base - h);
      tijolos(g, x, y, w, h, pedra, "#727280", 4 * P, 2 * P, sem); R(g, x, y, P, h, "rgba(255,255,255,.18)"); R(g, x + w * 0.65, y, w * 0.35, h, "rgba(0,0,40,.16)");
      R(g, x + w / 2 - 2 * P, y + h * 0.3, 4 * P, 6 * P, "#2a2230"); R(g, x + w / 2 - P, y + h * 0.3 + 2 * P, 2 * P, 3 * P, "#ffcf80"); R(g, x + w / 2 - 2 * P, y + h * 0.3, 4 * P, P, "#727280");
      if (comTelhado) { const th = q(w * 0.95); telhado(x - 2 * P, y - th, w + 4 * P, th);
        if (bandeira) { R(g, x + w / 2, y - th - 10 * P, P, 10 * P, "#5a3a20"); R(g, x + w / 2 + P, y - th - 10 * P, 7 * P, 4 * P, "#c0392b"); R(g, x + w / 2 + P, y - th - 7 * P, 7 * P, P, "#8f2a2a"); } }
      else for (let a = 0; a < w; a += 3 * P) R(g, x + a, y - 2 * P, 2 * P, 2 * P, pedra[1]); };
    const baseC = q(topo + pt.h * (E.deitado ? 0.12 : 0.25)), kc = Math.min(1, (baseC - H * 0.05) / (pt.h * 1.25 + pt.w * 0.66 * 0.95 + 12 * P));   // o castelo encolhe pra caber em cima da colina
    const mw = q(Math.min(larg * 0.62, pt.w * 2.6)), mh = q(pt.h * 0.4 * kc), tw = q(pt.w * 0.42 * kc), kw = q(pt.w * 0.66 * kc);
    torre(cxg - kw / 2, kw, q(pt.h * 1.25 * kc), baseC, 7, true, true);                                                    // torre do meio
    tijolos(g, cxg - mw / 2, baseC - mh, mw, mh, pedra, "#727280", 4 * P, 2 * P, 5); R(g, cxg - mw / 2, baseC - mh, mw, P, "rgba(255,255,255,.15)");   // muralha
    for (let a = 0; a < mw; a += 4 * P) R(g, cxg - mw / 2 + a, baseC - mh - 2 * P, 2 * P, 2 * P, pedra[1]);
    torre(cxg - mw / 2 - tw / 2, tw, q(pt.h * 0.85 * kc), baseC, 3, true, false); torre(cxg + mw / 2 - tw / 2, tw, q(pt.h * 0.85 * kc), baseC, 4, true, false);
    // a colina
    for (let y = q(topo); y < Gy + P; y += P) { const t = (y - topo) / (Gy - topo), w = larg * (0.45 + 0.55 * Math.sqrt(Math.max(0, t)));
      g.fillStyle = t < 0.08 ? "#6fb04a" : "#4f8f3a"; g.fillRect(q(gx + pt.w / 2 - w / 2), y, q(w), P); }
    for (let i = 0; i < 70; i++) { const x = gx + pt.w / 2 + (sorte(i, 41) - .5) * larg * 0.9, y = topo + sorte(i, 42) * (Gy - topo); R(g, x, y, 2 * P, P, sorte(i, 43) < .5 ? "#3f7a30" : "#62a548"); }
    // rocha em volta do portão (arco de pedra encravado)
    const m = 5 * P; g.save(); g.translate(gx - m, pt.y - m); const fx = arco(pt.w + 2 * m, pt.h + m, 0); g.beginPath(); fx.forEach(([y, a, b]) => g.rect(a, y, b - a, P)); g.clip();
    tijolos(g, 0, 0, pt.w + 2 * m, pt.h + m, ["#8c8c99", "#7d7d8a", "#6e6e7b"], "#4a4a56", 5 * P, 3 * P, 9); g.restore();
    g.save(); g.translate(gx, pt.y); pintaArco(g, arco(pt.w, pt.h, 0), "#120d12"); g.restore();
    poçaLuz(g, gx + pt.w / 2, pt.y + pt.h * 0.56, pt.w * 0.22, "rgba(255,170,80,.07)"); R(g, gx + pt.w / 2 - P, pt.y + pt.h * 0.55, 2 * P, 2 * P, "#ffb85a");   // tocha lá dentro
    R(g, gx + pt.w / 2 - 2 * P, pt.y - m - P, 4 * P, 3 * P, "#9696a3");   // pedra-chave
    // árvores do meio
    [[0.04, 1], [0.17, 0.85], [0.86, 0.95], [0.97, 1.1], [0.3, 0.6], [0.72, 0.62]].forEach(([fx2, k], i) => arvore(g, mx + W * fx2, Gy + P * 2, H * 0.2 * k, i % 2 ? ["#3f7a34", "#4f8f3a", "#72b452"] : ["#356e2e", "#467f36", "#68a84a"], "#5a3a20"));
    // chão: grama em faixas e trilha de terra até o portão
    ["#5da040", "#559a3a", "#4e9036", "#478632", "#407c2e"].forEach((c, i, a) => { g.fillStyle = c; g.fillRect(0, q(Gy + i * (H - Gy) / a.length), WM, q((H - Gy) / a.length) + P); });
    const ty = trilha.y; for (let y = Gy; y < ty + 4 * P; y += P) { const t = (y - Gy) / (ty - Gy), w = pt.w * (0.7 + 0.5 * Math.min(1, t)); g.fillStyle = "#b08a5a"; g.fillRect(q(gx + pt.w / 2 - w / 2), y, q(w), P); }
    faixa(g, ty - 3 * P, ty + 4 * P, () => 0, () => gx + pt.w / 2, "#b08a5a"); faixa(g, ty + 4 * P, ty + 5 * P, () => 0, () => gx + pt.w / 2 + pt.w * 0.6, "#8a6a40");
    for (let i = 0; i < 40; i++) R(g, sorte(i, 51) * gx, ty - 3 * P + sorte(i, 52) * 6 * P, P, P, "#9a7646");
    for (let i = 0; i < 90; i++) { const x = sorte(i, 53) * WM, y = Gy + 2 * P + sorte(i, 54) * (H - Gy); if (Math.abs(y - ty) < 6 * P && x < gx + pt.w) continue;
      R(g, x, y, P, 2 * P, "#72b452"); if (i % 7 === 0) R(g, x, y - P, 2 * P, 2 * P, ["#ffd257", "#ff8fb0", "#ffffff"][i % 3]); }
    // perto: troncos e folhas nas bordas (passa mais rápido, dá profundidade)
    const perto = tela(W * 1.2, H), gp = perto.getContext("2d"), WP = perto.width;
    [[0, 1], [WP, -1]].forEach(([x0, d]) => { const tw2 = W * 0.09; R(gp, d > 0 ? x0 : x0 - tw2, 0, tw2, H, "#3d2412"); R(gp, d > 0 ? x0 + tw2 - 2 * P : x0 - tw2, 0, 2 * P, H, "#5a3a20");
      for (let i = 0; i < 9; i++) disco(gp, x0 + d * (tw2 * 0.5 + sorte(i, 61 + d) * W * 0.16), sorte(i, 62) * H * 0.2, W * 0.09, W * 0.07, i % 2 ? "#1f4a22" : "#2a5a2a");
      for (let i = 0; i < 5; i++) disco(gp, x0 + d * (sorte(i, 63) * W * 0.2), H - 120 + sorte(i, 64) * 40, W * 0.1, W * 0.06, i % 2 ? "#1f4a22" : "#2a5a2a"); });
    // o poço do elevador: pedra do castelo → terra com raízes → rocha → pedra escura com cristais
    const poco = tela(W, H * 3.2), gw2 = poco.getContext("2d"), PH = poco.height;
    tijolos(gw2, 0, 0, W, PH * 0.2, ["#5f5f6c", "#56566a", "#4d4d5c"], "#34343f", 8 * P, 4 * P, 21);
    gw2.fillStyle = "#5a3a20"; gw2.fillRect(0, PH * 0.2, W, PH * 0.3);
    for (let i = 0; i < 260; i++) R(gw2, sorte(i, 71) * W, PH * 0.2 + sorte(i, 72) * PH * 0.3, 2 * P, P, sorte(i, 73) < .5 ? "#6b4423" : "#4a2f18");
    for (let i = 0; i < 14; i++) { let x = sorte(i, 74) * W, y = PH * 0.2 + sorte(i, 75) * PH * 0.28; for (let s = 0; s < 30; s++) { R(gw2, x, y, P, P, "#3d2412"); x += (sorte(i * 9 + s, 76) - .5) * 3 * P; y += P; } }
    for (let i = 0; i < 40; i++) disco(gw2, sorte(i, 77) * W, PH * 0.22 + sorte(i, 78) * PH * 0.27, 2 * P + sorte(i, 79) * 3 * P, 2 * P, "#8a8090");
    gw2.fillStyle = "#4a4652"; gw2.fillRect(0, PH * 0.5, W, PH * 0.25);
    for (let i = 0; i < 70; i++) { const x = sorte(i, 81) * W, y = PH * 0.5 + sorte(i, 82) * PH * 0.25, w = 6 * P + sorte(i, 83) * 10 * P; R(gw2, x, y, w, 4 * P + sorte(i, 84) * 4 * P, sorte(i, 85) < .5 ? "#5a5562" : "#3e3a46"); R(gw2, x, y, w, P, "rgba(255,255,255,.08)"); }
    gw2.fillStyle = "#24212e"; gw2.fillRect(0, PH * 0.75, W, PH * 0.25);
    for (let i = 0; i < 50; i++) R(gw2, sorte(i, 86) * W, PH * 0.75 + sorte(i, 87) * PH * 0.25, 5 * P, 3 * P, "#2e2a3a");
    for (let i = 0; i < 16; i++) { const x = sorte(i, 88) * W, y = PH * 0.77 + sorte(i, 89) * PH * 0.22, c = i % 3 ? "#7fd8ff" : "#c08cff"; R(gw2, x, y, 2 * P, 4 * P, c); R(gw2, x + 2 * P, y + 2 * P, P, 2 * P, c); R(gw2, x, y, P, P, "#ffffff"); }
    for (let y = 0; y < PH; y += P) { gw2.fillStyle = "rgba(0,0,0,.35)"; gw2.fillRect(0, y, W * 0.05, P); gw2.fillRect(W * 0.95, y, W * 0.05, P); }
    const pl = E.plataforma; [pl.x + 2 * P, pl.x + pl.w - 5 * P].forEach(x => { R(gw2, x, 0, 3 * P, PH, "#3a3e44"); R(gw2, x, 0, P, PH, "#5c636c"); for (let y = 0; y < PH; y += 10 * P) R(gw2, x + P, y, P, P, "#8e97a1"); });   // trilhos
    return { ...E, ceu, longe, meio, perto, poco, nuvens: [nuvem(q(W * 0.3)), nuvem(q(W * 0.22)), nuvem(q(W * 0.36))] };
  }
  // grade do portão: f = 0 fechada, 1 lá em cima
  function grade(g, A, pt, f) {
    usa(A); g.save(); g.translate(pt.x, pt.y); const fx = arco(pt.w, pt.h, 0); g.beginPath(); fx.forEach(([y, a, b]) => g.rect(a, y, b - a, P)); g.clip();
    const dy = -pt.h * Math.max(0, Math.min(1, f)); g.fillStyle = "#3a3e44";
    for (let x = 2 * P; x < pt.w - P; x += 4 * P) g.fillRect(x, dy, 2 * P, pt.h); for (let y = 3 * P; y < pt.h; y += 6 * P) g.fillRect(0, y + dy, pt.w, 2 * P);
    g.fillStyle = "#6a7079"; for (let x = 2 * P; x < pt.w - P; x += 4 * P) g.fillRect(x, dy, P, pt.h); for (let x = 2 * P; x < pt.w; x += 4 * P) g.fillRect(x, pt.h + dy - 2 * P, 2 * P, 2 * P);
    g.restore();
  }
  // plataforma do elevador com engrenagens girando (ang em radianos) e cabos subindo
  function plataforma(g, A, pl, ang) {
    usa(A); [pl.x + 6 * P, pl.x + pl.w - 7 * P].forEach(x => R(g, x, 0, P, pl.y, "#2a2e34"));
    R(g, pl.x, pl.y, pl.w, pl.h, "#5a3a20"); for (let x = pl.x; x < pl.x + pl.w; x += 6 * P) R(g, x, pl.y, P, pl.h, "#3d2412"); R(g, pl.x, pl.y, pl.w, P, "#8a6a40");
    R(g, pl.x - P, pl.y + pl.h, pl.w + 2 * P, 2 * P, "#3a3e44"); R(g, pl.x - P, pl.y - P, pl.w + 2 * P, P, "#5c636c");
    const r = Math.max(4 * P, pl.h * 1.6); [[pl.x, 1], [pl.x + pl.w, -1]].forEach(([x, d]) => { const cy = pl.y + pl.h / 2, a = ang * d;
      disco(g, x, cy, r, r, "#5c636c"); disco(g, x, cy, r * 0.7, r * 0.7, "#3a3e44"); disco(g, x, cy, r * 0.25, r * 0.25, "#8e97a1");
      for (let k = 0; k < 10; k++) { const t = a + k * Math.PI / 5; R(g, x + Math.cos(t) * r - P, cy + Math.sin(t) * r - P, 2 * P, 2 * P, "#8e97a1"); }
      for (let k = 0; k < 4; k++) { const t = a + k * Math.PI / 2; R(g, x + Math.cos(t) * r * 0.45 - P / 2, cy + Math.sin(t) * r * 0.45 - P / 2, P, P, "#121014"); } });
    R(g, pl.x + pl.w / 2 - P, pl.y - 14 * P, P, 10 * P, "#2a2e34"); R(g, pl.x + pl.w / 2 - 2 * P, pl.y - 5 * P, 4 * P, 4 * P, "#d9a441"); R(g, pl.x + pl.w / 2 - P, pl.y - 4 * P, 2 * P, 2 * P, "#fff3b0");   // lampião
  }

  /* ---------- tudo junto ---------- */
  function cenario(A, lay, sala, andar, opts) {
    usa(A); opts = opts || {}; sala = SALA[sala] ? sala : "armaduras";
    const T = TEMA[sala], G = geo(lay), ab = aberturas(G);
    const fundo = tela(W * 1.1, H), meio = tela(W, H), frente = tela(W, H), g = meio.getContext("2d");
    desenhaFundo(fundo, sala, T, G);
    // parede do fundo, com luz pintada perto das tochas
    tijolos(g, G.xL, 0, G.xR - G.xL, G.chaoY, T.parede, T.arg, 10 * P, 5 * P, sala.length);
    rachaduras(g, G, sala); paredeLado(g, G, T, -1); paredeLado(g, G, T, 1);
    for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(0,0,0,${(0.05 * (6 - i)).toFixed(2)})`; g.fillRect(0, q(G.chaoY - 3 * P - (i + 1) * P), W, P); }   // canto escuro onde a parede encontra o chão
    R(g, G.xL, G.chaoY - 3 * P, G.xR - G.xL, 3 * P, T.parede[2]); R(g, G.xL, G.chaoY - 3 * P, G.xR - G.xL, P, "rgba(255,255,255,.1)");   // rodapé
    for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(0,0,0,${0.08 * (8 - i)})`; g.fillRect(0, q(i * H * 0.03), W, q(H * 0.03)); }               // teto escuro
    ab.forEach(a => moldura(g, a, T)); ab.forEach(a => abre(g, a));
    const luzes = pilastras(g, G, T, sala === "secreta" ? "#ffd257" : null);
    luzes.forEach(l => poçaLuz(g, l.x, l.y, Math.min(W, H) * 0.13, T.luz));
    chao(g, G, T, true); reflexos(g, G, luzes); for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(0,0,0,${(0.07 * (5 - i)).toFixed(2)})`; g.fillRect(0, q(G.chaoY + 2 * P + i * P), W, P); }
    degraus(g, G, T, opts.soMeio);
    const S = [], extra = SALA[sala](g, G, T, ab, S, opts);
    G.portas.forEach((p, i) => opts.soMeio && i !== 1 ? tapecaria(g, G, p) : porta(g, A, p, i, "fechada", 0, opts.cores));   // soMeio = Masmorra só de chefões: uma passagem, no meio
    bandeira(g, G, andar || 1, opts.tr);
    desenhaFrente(frente, sala, G);
    return { fundo, meio, frente, luzes: luzes.concat(extra.L), vivos: extra.V, objetos: ["tocha"].concat(extra.O.filter(o => o !== "tocha")), aberturas: ab, sombras: S, geo: G, tema: T };
  }

  window.MASM_ARTE = { ctx, cenario, porta, vagas, fogo, TEMA, geo: (A, lay) => { usa(A); return geo(lay); }, entrada, geoEntrada, grade, plataforma, bandeira: (g, A, lay, andar, tr) => { usa(A); bandeira(g, geo(lay), andar, tr); } };
})();
