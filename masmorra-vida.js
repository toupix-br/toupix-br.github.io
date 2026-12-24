/* ================= MASMORRA · VIDA NO CENÁRIO (07/12/2026) =================
   O que se mexe por cima da arte parada (masmorra-arte.js): luz das tochas tremendo (sala escura,
   poças de luz, cone do capacete de cada toupeira), névoa rasteira, poeira no ar e as coisas de cada sala
   que reagem a quem passa: estátuas que olham, correntes que balançam, papéis que voam, olhos nas celas,
   livros flutuando, cristais e runas brilhando, partículas douradas.
   Com "menos animação" (reduz): luz parada, sem partículas, sem névoa, nada se mexe.
   Desenho: docs/superpowers/specs/2026-12-07-masmorra-juntos-design.md */
(function () {
  "use strict";
  const MAX_PART = 40;
  const ESCURO = { armaduras: 0.5, prisao: 0.55, biblioteca: 0.48, cripta: 0.58, secreta: 0.45 };
  const sorte = (a, b) => { let n = (a * 374761393 + b * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  const tela = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); c.getContext("2d").imageSmoothingEnabled = false; return c; };

  // disco em degraus (linhas inteiras), em qualquer grade "p"
  function disco(g, cx, cy, r, p, esp) { esp = esp || 1; for (let y = -r; y <= r; y += p) { const m = esp * r * Math.sqrt(Math.max(0, 1 - (y / r) * (y / r))); if (m >= p / 2) g.fillRect(Math.round((cx - m) / p) * p, Math.round((cy + y) / p) * p, Math.max(p, Math.round(2 * m / p) * p), p); } }

  function cria(A, cen, sala, reduz) {
    const W = A.W, H = A.H, P = A.P, G = cen.geo;
    const V = { A, W, H, P, G, sala, reduz: !!reduz, t: 0, luzes: cen.luzes || [], vivos: cen.vivos || [], part: [], nevoa: [], olhar: 0,
      escuro: ESCURO[sala] || 0.62, cl: tela(W / 2, H / 2) };
    const vv = tipo => V.vivos.filter(v => v.tipo === tipo);
    V.estatuas = vv("estatua").map(e => ({ ...e, olhar: 0 }));
    V.correntes = vv("corrente").map((c, i) => ({ ...c, ang: 0, vel: 0, fase: i * 1.7 }));
    V.olhos = vv("olhos").map((o, i) => ({ ...o, fase: i * 1.3 }));
    V.livros = vv("livro").map((l, i) => ({ ...l, fase: i * 2.1 }));
    V.papeis = vv("papel").map((p, i) => ({ x: p.x, y: p.y, y0: p.y, vx: 0, vy: 0, ar: false, ang: 0, fase: i }));
    V.cristais = vv("cristal"); V.runas = vv("runa"); V.ouro = vv("ouro");
    const densa = V.vivos.some(v => v.tipo === "nevoa" && v.densa);
    if (!V.reduz && G) {
      // névoa: faixas de bolhas transparentes geradas 1 vez, que só deslizam
      const n = densa ? 4 : 3, alt = Math.max(8 * P, (G.baixo - G.chaoY) * (densa ? 0.7 : 0.5));
      for (let i = 0; i < n; i++) {
        const c = tela(W * 2, alt), g = c.getContext("2d"), a = densa ? 0.035 : 0.025;
        for (let k = 0; k < 40; k++) { const x = sorte(k, 300 + i) * W * 2, y = alt * (0.4 + sorte(k, 400 + i) * 0.4), r = alt * (0.12 + sorte(k, 500 + i) * 0.2);
          g.fillStyle = `rgba(175,185,205,${a})`; const e = 4, re = r * e; disco(g, x, y, r, P, e); if (x < re) disco(g, x + W * 2, y, r, P, e); if (x > W * 2 - re) disco(g, x - W * 2, y, r, P, e); }
        V.nevoa.push({ c, y: G.chaoY - alt * 0.45 + i * alt * 0.22, vel: (i % 2 ? -1 : 1) * W * (0.012 + i * 0.006) });
      }
    }
    return V;
  }

  function passo(V, dt, alvos) {
    if (V.reduz) return;
    dt = Math.min(0.05, Math.max(0, dt || 0)); V.t += dt; alvos = alvos || [];
    const W = V.W, H = V.H, t = V.t;
    // estátuas: o elmo vira pra toupeira mais perto
    V.estatuas.forEach(e => { let alvo = null, d = Infinity; alvos.forEach(a => { const dd = Math.abs(a.x - e.x); if (dd < d) { d = dd; alvo = a; } });
      const quer = alvo ? Math.max(-1, Math.min(1, (alvo.x - e.x) / (W * 0.3))) : Math.sin(t * 0.4) * 0.3; e.olhar += (quer - e.olhar) * Math.min(1, dt * 4); });
    V.olhar = V.estatuas.length ? V.estatuas.reduce((s, e) => s + e.olhar, 0) / V.estatuas.length : 0;
    // correntes: mola com um balanço leve; quem corre perto empurra
    V.correntes.forEach(c => { const perto = alvos.some(a => a.correndo && Math.abs(a.x - c.x) < W * 0.15);
      const amb = 0.4 * Math.sin(t * 1.3 + c.fase), emp = perto ? 5 * Math.sin(t * 3.4 + c.fase) : 0;
      c.vel += (-12 * c.ang - 1.2 * c.vel + amb + emp) * dt; c.ang = Math.max(-0.35, Math.min(0.35, c.ang + c.vel * dt)); });
    // papéis: levantam com o vento de quem corre perto e caem rodando
    V.papeis.forEach(p => {
      if (!p.ar) { const vento = alvos.find(a => a.correndo && Math.abs(a.x - p.x) < W * 0.12 && Math.abs(a.y - p.y) < H * 0.12);
        if (vento) { p.ar = true; p.vy = -H * (0.07 + sorte(p.fase, Math.round(t * 10)) * 0.04); p.vx = (p.x >= vento.x ? 1 : -1) * W * (0.08 + sorte(p.fase, 7) * 0.08); } }
      if (p.ar) { p.vy += H * 0.075 * dt; p.x += p.vx * dt + Math.sin(t * 9 + p.fase) * 0.4; p.y += p.vy * dt; p.vx *= 1 - dt * 0.8; p.ang += dt * 8;
        if (p.y >= p.y0 && p.vy > 0) { p.y = p.y0; p.ar = false; p.vx = p.vy = 0; } p.x = Math.max(4, Math.min(W - 4, p.x)); }
    });
    // poeira (e ouro na sala secreta), no máximo 40
    const nasce = V.ouro.length ? 18 : 10;
    if (V.part.length < MAX_PART && Math.random() < nasce * dt) {
      const ouro = V.ouro.length && Math.random() < 0.6, o = ouro ? V.ouro[Math.floor(Math.random() * V.ouro.length)] : null;
      V.part.push(ouro ? { x: o.x + (Math.random() - .5) * W * 0.12, y: o.y + (Math.random() - .5) * H * 0.05, vx: (Math.random() - .5) * 6, vy: -H * 0.02, vida: 0, max: 2.5 + Math.random() * 2, cor: "#ffd257" }
        : { x: Math.random() * W, y: H * (0.15 + Math.random() * 0.6), vx: (Math.random() - .5) * W * 0.02, vy: (Math.random() - .3) * H * 0.006, vida: 0, max: 5 + Math.random() * 6, cor: "#e8dcc0" });
    }
    V.part.forEach(p => { p.vida += dt; p.x += p.vx * dt + Math.sin(t * 0.7 + p.max) * 0.08; p.y += p.vy * dt; });
    V.part = V.part.filter(p => p.vida < p.max);
  }

  function desenha(g, V, agora) {
    const W = V.W, H = V.H, P = V.P, t = V.reduz ? 0 : (agora || 0) / 1000, q = v => Math.round(v / P) * P;
    g.save(); g.imageSmoothingEnabled = false;
    // névoa rasteira
    V.nevoa.forEach(n => { const x = -(((t * n.vel) % (W * 2)) + W * 2) % (W * 2); g.drawImage(n.c, Math.round(x), Math.round(n.y)); g.drawImage(n.c, Math.round(x + W * 2), Math.round(n.y)); });
    // olhos nas celas (piscam e somem de vez em quando)
    V.olhos.forEach(o => { const c = (t + o.fase) % 5; if (c > 3.6 || (c > 1.2 && c < 1.35)) return; const dx = Math.round(Math.sin(t * 0.5 + o.fase) * 2) * P;
      g.fillStyle = o.cor; g.fillRect(q(o.x - 2 * P + dx), q(o.y), P, P); g.fillRect(q(o.x + 2 * P + dx), q(o.y), P, P);
      g.globalAlpha = 0.25; g.fillRect(q(o.x - 3 * P + dx), q(o.y - P), 3 * P, 3 * P); g.fillRect(q(o.x + P + dx), q(o.y - P), 3 * P, 3 * P); g.globalAlpha = 1; });
    // correntes balançando, com algema
    V.correntes.forEach(c => { const L = c.y1 - c.y0, n = Math.max(4, Math.round(L / (3 * P)));
      for (let s = 0; s <= n; s++) { const f = s / n, x = c.x + Math.sin(c.ang) * L * f, y = c.y0 + Math.cos(c.ang) * L * f;
        g.fillStyle = "#121014"; g.fillRect(q(x) - P, q(y) - P, 3 * P, 3 * P); g.fillStyle = s % 2 ? "#8e97a1" : "#5c636c"; g.fillRect(q(x) - P / 2 | 0, q(y) - P / 2 | 0, 2 * P, 2 * P); }
      const ex = c.x + Math.sin(c.ang) * L, ey = c.y0 + Math.cos(c.ang) * L; g.fillStyle = "#5c636c"; g.fillRect(q(ex - 2 * P), q(ey), 5 * P, 3 * P); g.fillStyle = "#121014"; g.fillRect(q(ex - P), q(ey + P), 3 * P, P); });
    // estátuas: brilho nos olhos do elmo, virando pro lado
    V.estatuas.forEach(e => { const k = e.k || P, x = e.olho[0] + e.olhar * k * 1.5, y = e.olho[1]; g.fillStyle = "#ff5a36"; g.fillRect(Math.round(x - k), Math.round(y), k, k); g.fillRect(Math.round(x + k), Math.round(y), k, k);
      g.globalAlpha = 0.3; g.fillRect(Math.round(x - 2 * k), Math.round(y - k), 5 * k, 3 * k); g.globalAlpha = 1; });
    // livros flutuando (abrem e fecham)
    V.livros.forEach(l => { const y = l.y + Math.sin(t * 1.4 + l.fase) * 3 * P, x = l.x + Math.sin(t * 0.6 + l.fase) * 4 * P, ab = Math.sin(t * 5 + l.fase) > 0;
      g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(q(x - 4 * P), q(l.y + 14 * P), 8 * P, P);
      if (ab) { g.fillStyle = "#121014"; g.fillRect(q(x - 5 * P), q(y - P), 10 * P, 4 * P); g.fillStyle = "#e8dcc0"; g.fillRect(q(x - 4 * P), q(y - 2 * P), 4 * P, 4 * P); g.fillRect(q(x + P), q(y - 2 * P), 3 * P, 4 * P); g.fillStyle = l.cor; g.fillRect(q(x - P), q(y - P), 2 * P, 4 * P); }
      else { g.fillStyle = "#121014"; g.fillRect(q(x - 3 * P), q(y - 3 * P), 6 * P, 6 * P); g.fillStyle = l.cor; g.fillRect(q(x - 2 * P), q(y - 2 * P), 4 * P, 4 * P); g.fillStyle = "#d9a441"; g.fillRect(q(x + P), q(y - 2 * P), P, 4 * P); } });
    // papéis
    V.papeis.forEach(p => { const w = p.ar ? Math.max(P, Math.abs(Math.cos(p.ang)) * 4 * P) : 4 * P; g.fillStyle = "#e8dcc0"; g.fillRect(q(p.x - w / 2), q(p.y), Math.max(P, q(w)), 3 * P); g.fillStyle = "#b8ac90"; g.fillRect(q(p.x - w / 2), q(p.y + P), Math.max(P, q(w)), P); });
    // runas acendendo em sequência
    V.runas.forEach((r, i) => { const a = V.reduz ? 0.6 : 0.5 + 0.5 * Math.sin(t * 2 - i * 0.9); if (a < 0.05) return; g.globalAlpha = a; const k = r.k || P;
      r.forma.forEach((l, j) => { for (let x = 0; x < l.length; x++) if (l[x] === "k") { g.fillStyle = "#e0b8ff"; g.fillRect(Math.round(r.x - 1.5 * k + x * k), Math.round(r.y - 1.5 * k + j * k), k, k); } }); g.globalAlpha = 1; });
    // cristais: um brilho que pisca
    V.cristais.forEach((c, i) => { const s = (t * 1.7 + i * 0.73) % 3; if (s < 0.25) { g.fillStyle = "#ffffff"; g.fillRect(q(c.x + (i % 2 ? 2 : -2) * P), q(c.y - 3 * P), P, P); g.fillRect(q(c.x + (i % 2 ? 2 : -2) * P - P), q(c.y - 2 * P), 3 * P, P); } });
    // poeira e ouro
    V.part.forEach(p => { const f = p.vida / p.max, a = Math.sin(f * Math.PI) * (p.cor === "#ffd257" ? 0.9 : 0.45); g.globalAlpha = a; g.fillStyle = p.cor; g.fillRect(q(p.x), q(p.y), P, P); });
    g.globalAlpha = 1; g.restore();
  }

  // a luz: sala escura (camada em meia resolução) com buracos de luz nas tochas, velas, cristais e capacetes; depois um calorzinho somado
  function luz(g, V, agora, capacetes, tapa) {   // tapa = meia largura do chefão: a tocha que fica atrás dele não brilha por cima do desenho
    const W = V.W, H = V.H, P = V.P, c = V.cl, l = c.getContext("2d"), t = (agora || 0);
    const pisca = (i, k) => V.reduz ? 1 : 1 + 0.05 * Math.sin(t / 90 + i * 1.9) + 0.035 * Math.sin(t / 37 + i * 4.1) + (k || 0);
    l.globalCompositeOperation = "source-over"; l.clearRect(0, 0, c.width, c.height);
    l.fillStyle = `rgba(6,4,12,${V.escuro})`; l.fillRect(0, 0, c.width, c.height);
    // cantos mais escuros
    for (let i = 0; i < 5; i++) { const m = (i + 1) * Math.min(c.width, c.height) * 0.03; l.fillStyle = "rgba(0,0,0,.07)"; l.fillRect(0, 0, c.width, m); l.fillRect(0, c.height - m, c.width, m); l.fillRect(0, 0, m, c.height); l.fillRect(c.width - m, 0, m, c.height); }
    l.globalCompositeOperation = "destination-out";
    const anel = [[1, 0.22], [0.74, 0.28], [0.5, 0.38], [0.3, 0.6]];
    V.luzes.forEach((L, i) => { const r = L.r * (L.tipo === "cristal" ? 0.8 + 0.2 * Math.sin(t / 600 + i) : pisca(i)) / 2;
      anel.forEach(([f, a]) => { l.fillStyle = `rgba(0,0,0,${a})`; disco(l, L.x / 2, L.y / 2, r * f, 1); }); });
    if (V.G) { const G = V.G, cy = (G.chaoY + G.baixo) / 2 / 2, ry = (G.baixo - G.chaoY) / 2 * 0.7;
      [[1, 0.18], [0.7, 0.2]].forEach(([f, a]) => { l.fillStyle = `rgba(0,0,0,${a})`; disco(l, W / 4, cy, ry * f, 1, (W / 2 * 0.55) / ry); }); }
    (capacetes || []).forEach((C, i) => { const r = Math.min(W, H) * 0.11 * pisca(i + 20, 0) / 2;
      [[1, 0.2], [0.65, 0.3], [0.35, 0.45]].forEach(([f, a]) => { l.fillStyle = `rgba(0,0,0,${a})`; disco(l, C.x / 2, C.y / 2, r * f, 1); }); });
    l.globalCompositeOperation = "source-over";
    g.save(); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, W, H);
    // calor das chamas e brilho frio dos cristais (somado)
    g.globalCompositeOperation = "lighter";
    V.luzes.forEach((L, i) => { if (tapa && L.tipo !== "cristal" && Math.abs(L.x - W / 2) < tapa) return; const cor = L.tipo === "cristal" ? L.cor : "#ff9a40", r = L.r * 0.55 * pisca(i);
      g.fillStyle = hexA(cor, L.tipo === "cristal" ? 0.05 : 0.045); disco(g, L.x, L.y, r, P); g.fillStyle = hexA(cor, 0.05); disco(g, L.x, L.y, r * 0.45, P); });
    g.restore();
  }
  const hexA = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

  window.MASM_VIDA = { cria, passo, desenha, luz, MAX_PART };
})();
