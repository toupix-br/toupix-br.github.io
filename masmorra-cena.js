/* ================= MASMORRA · CENA (30/11/2026) =================
   A cena própria da Masmorra (modo online que substituiu a Corrida): castelo, salas por andar,
   portas que abrem, dano e portas fechando. Tudo desenhado pelo código (pixel art), sem imagem.
   Desenho: docs/superpowers/specs/2026-11-30-masmorra-layout-design.md
   Este arquivo não sabe nada das regras: o jogo (rascunho-v2.html) chama MASM_CENA.* nos momentos certos. */
(function () {
  "use strict";

  // as salas se revezam por andar; a secreta aparece de vez em quando (no máximo 1 vez por partida)
  const SALAS = ["armaduras", "prisao", "biblioteca", "cripta", "secreta"];
  const CHANCE_SECRETA = 0.10, SECRETA_DESDE = 3;
  function salaDoAndar(andar, secretaUsada, rnd) {
    if (andar >= SECRETA_DESDE && !secretaUsada && (rnd || Math.random)() < CHANCE_SECRETA) return { sala: "secreta", secreta: true };
    return { sala: SALAS[((Math.max(1, andar | 0) - 1) % 4)], secreta: false };
  }

  // o golpe que a toupeira leva quando perde vida combina com a sala
  const GOLPE = { armaduras: "besta", prisao: "flecha", biblioteca: "livro", cripta: "pedra", secreta: "flecha" };
  const danoDaSala = sala => GOLPE[sala] || "flecha";

  // onde fica cada coisa na tela (pixels de tela). Embaixo ficam 120 px livres pro campo de resposta.
  // toupeira.escala = altura da toupeira em pixels de tela.
  const FAIXA_RESPOSTA = 120, MARGEM = 12, VAO_MIN = 10;
  function layout(w, h) {
    const util = h - FAIXA_RESPOSTA, topo = Math.max(70, Math.round(h * 0.12)), area = Math.max(120, util - topo);
    const ph = Math.round(Math.min(area * 0.55, w * 0.42));
    const pw = Math.round(Math.min(ph * 0.62, (w - 2 * MARGEM - 2 * VAO_MIN) / 3));
    const vao = Math.round(Math.max(4, Math.min(pw * 0.35, (w - 2 * MARGEM - 3 * pw) / 2)));
    const x0 = Math.round((w - (3 * pw + 2 * vao)) / 2), py = Math.round(topo + area * 0.72 - ph);
    const portas = [0, 1, 2].map(i => ({ x: x0 + i * (pw + vao), y: py, w: pw, h: ph }));
    const chao = util - 10, alt = Math.round(Math.max(50, Math.min(170, util * 0.2)));
    return { portas, toupeira: { x: Math.round(w / 2), y: chao, escala: alt }, coracoes: { x: Math.round(w / 2), y: Math.round(topo * 0.34), tam: 16 }, chao };
  }
  function portaNoPonto(lay, x, y) {
    return lay.portas.findIndex(p => x >= p.x && x < p.x + p.w && y >= p.y && y < p.y + p.h);
  }

  // fileira de corações: 0 = vidas infinitas. Se não couber nem com coração de 8 px, vira "❤ ×N".
  const TAM_MIN = 8, TAM_MAX = 24, ESPACO = 2;
  function fileiraCoracoes(n, larguraMax) {
    if (!n) return { tam: 16, compacto: true };
    const compacto = n * TAM_MIN + (n - 1) * ESPACO > larguraMax;
    const tam = compacto ? 16 : Math.max(TAM_MIN, Math.min(TAM_MAX, Math.floor((larguraMax - (n - 1) * ESPACO) / n)));
    return { tam, compacto };
  }

  /* ---------- opções que o jogo injeta (o arquivo funciona sozinho com os padrões) ---------- */
  let OP = {
    bicho: null, tr: (k) => k, reduz: false,
    cores: { facil: "#86c24f", media: "#f2a93b", dificil: "#ff5a36" },
    portas: [{ nv: "facil", mult: 1, seg: 15, vid: 1 }, { nv: "media", mult: 3, seg: 20, vid: 2 }, { nv: "dificil", mult: 5, seg: 25, vid: 3 }]
  };
  function opcoes(o) { OP = { ...OP, ...o, cores: { ...OP.cores, ...((o && o.cores) || {}) } }; if (o && "bicho" in o) esqueceBichos(); }

  /* ---------- a camada da cena: um fundo (desenhado 1 vez por sala) e uma camada de animação ---------- */
  let RAIZ = null, CF = null, CA = null, W = 0, H = 0, P = 2, LAY = null;
  const CENA = { tipo: null, sala: null, andar: 1 };   // o que está desenhado agora (pra redesenhar se a tela mudar)
  function monta(pai) {
    if (RAIZ && RAIZ.isConnected) return;
    RAIZ = document.getElementById("masmCena");
    if (!RAIZ) {
      RAIZ = document.createElement("div"); RAIZ.id = "masmCena"; RAIZ.className = "hide"; RAIZ.setAttribute("aria-hidden", "true");
      RAIZ.style.cssText = "position:fixed;inset:0;z-index:1;background:#0b0705;overflow:hidden";
      ["mcFundo", "mcAnim"].forEach(c => { const cv = document.createElement("canvas"); cv.className = c;
        cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated"; RAIZ.appendChild(cv); });
      (pai || document.body).appendChild(RAIZ);
    }
    CF = RAIZ.querySelector("canvas.mcFundo"); CA = RAIZ.querySelector("canvas.mcAnim");
    window.addEventListener("resize", () => { if (ativa()) redimensiona(innerWidth, innerHeight); });
    try { document.fonts.ready.then(() => { if (ativa() && CENA.tipo) redesenha(); }); } catch (e) {}
    redimensiona(innerWidth || 390, innerHeight || 844);
  }
  function mostra(on) { if (!RAIZ) return; RAIZ.classList.toggle("hide", !on); RAIZ.style.display = on ? "" : "none"; }
  const ativa = () => !!RAIZ && RAIZ.isConnected && !RAIZ.classList.contains("hide");
  function redimensiona(w, h) {
    W = Math.max(200, Math.round(w)); H = Math.max(300, Math.round(h));
    [CF, CA].forEach(c => { c.width = W; c.height = H; c.getContext("2d").imageSmoothingEnabled = false; });
    P = Math.max(2, Math.round(Math.min(W, H) / 160)); LAY = layout(W, H);
    if (CENA.tipo) redesenha();
  }
  function redesenha() { if (CENA.tipo === "castelo") desenhaCastelo(); else if (CENA.tipo === "sala") desenhaSala(CENA.sala, CENA.andar); }

  /* ---------- ajudantes de pixel art ---------- */
  const q = v => Math.round(v / P) * P;                                  // encaixa na grade de pixels grandes
  function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(q(x), q(y), Math.max(P, q(w)), Math.max(P, q(h))); }
  const sorte = (a, b) => { let n = (a * 374761393 + b * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  // desenho em texto: cada letra é uma cor da paleta ('.' = vazio). espelha = a linha é a metade esquerda.
  function mapa(g, linhas, x, y, k, pal, espelha) {
    const L = espelha ? linhas.map(l => l + [...l].reverse().join("")) : linhas;
    L.forEach((l, j) => { for (let i = 0; i < l.length; i++) { const c = pal[l[i]]; if (c) { g.fillStyle = c; g.fillRect(Math.round(x + i * k), Math.round(y + j * k), k, k); } } });
    return { w: L[0].length * k, h: L.length * k };
  }
  const passo = alvo => Math.max(P, Math.round(alvo / P) * P);           // tamanho do pixel de um desenho em texto
  // parede de tijolos (argamassa por baixo, tijolos em 3 tons, brilho em cima)
  function tijolos(g, x, y, w, h, tons, arg, bw, bh, sem) {
    g.fillStyle = arg; g.fillRect(x, y, w, h);
    for (let j = 0, yy = y; yy < y + h; j++, yy += bh) {
      const desl = (j % 2) * Math.round(bw / 2);
      for (let i = -1, xx = x - desl; xx < x + w; i++, xx += bw) {
        const x0 = Math.max(x, xx), x1 = Math.min(x + w, xx + bw - P), y1 = Math.min(y + h, yy + bh - P); if (x1 <= x0 || y1 <= yy) continue;
        const r = sorte(i + (sem || 0), j), c = tons[r < .55 ? 0 : r < .85 ? 1 : 2];
        g.fillStyle = c; g.fillRect(x0, yy, x1 - x0, y1 - yy);
        g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect(x0, yy, x1 - x0, P);
      }
    }
  }
  // escurece as bordas da tela em degraus (luz de tocha no meio)
  function vinheta(g, forca) {
    for (let k = 0; k < 6; k++) { const m = (k + 1) * Math.min(W, H) * 0.035; g.fillStyle = `rgba(0,0,0,${forca / 6})`;
      g.fillRect(0, 0, W, q(m) * 0 + Math.round(m)); g.fillRect(0, H - Math.round(m), W, Math.round(m)); g.fillRect(0, 0, Math.round(m), H); g.fillRect(W - Math.round(m), 0, Math.round(m), H); }
  }
  const FONTE = (px, negrito) => `${negrito ? "700 " : ""}${Math.round(px)}px Silkscreen, "Courier New", monospace`;
  function texto(g, t, x, y, px, cor, negrito, alinha) {
    g.font = FONTE(px, negrito); g.textAlign = alinha || "center"; g.textBaseline = "middle";
    g.fillStyle = "#000000aa"; g.fillText(t, x + Math.max(1, px / 10), y + Math.max(1, px / 10)); g.fillStyle = cor; g.fillText(t, x, y);
  }

  /* ---------- desenhos em texto ---------- */
  const PAL_ACO = { k: "#121014", a: "#c9d1d9", b: "#8e97a1", c: "#59606a", w: "#1c1a1f", r: "#b3352b", y: "#d9a441" };
  const ARMADURA = [   // metade esquerda (espelhada = 16 x 30)
    "......rr", ".....rrr", "......rr", "....kkkk", "...kaabb", "...kabbb", "...kwwww", "...kbbbb", "...kcbbb", "....kkkk",
    "..kkkcbb", ".kaabkbb", "kaabbkab", "kabbckab", "kbbcckab", ".kcck.kb", ".kbbk.kb", ".kbbk.ky", ".kcck.ky", ".kaak.kb",
    "..kk..kb", "......kc", "....kab.", "....kab.", "....kbc.", "....kbc.", "....kab.", "...kabb.", "...kkkk.", "........"];
  const ESCUDO = ["kkkkkk", "kyyyyy", "kyrrry", "kyrrry", "kyyyyy", "kyrrry", "kyrrry", ".kyrry", ".kyrry", "..kyry", "...kyy", "....kk"];
  const PAL_ESC = { k: "#121014", y: "#d9a441", r: "#8f2a2a" };
  const CAVEIRA = ["..kkk", ".kwww", "kwwww", "kwkkw", "kwkkw", "kwwwk", ".kwww", ".kwkw", "..kkk"];   // metade (espelhada = 10 x 9)
  const PAL_OSSO = { k: "#121014", w: "#e8dcc0" };
  const TOCHA = [".kyyk.", ".kbbk.", "..kk..", "..mm..", "..mm..", "..mm..", "kkmmkk", "k....k"];
  const PAL_TOCHA = { k: "#121014", y: "#d9a441", b: "#5c636c", m: "#5a3a20" };
  const FOGO = [["..y...", ".yyo..", ".yowy.", "yoowoy", ".ooro.", "..rr.."], ["...y..", "..yyo.", ".yowy.", "yowooy", ".orro.", "..rr.."], ["..y...", "..yy..", ".yoyo.", "yowooy", ".oroo.", "..rr.."]];
  const PAL_FOGO = { y: "#ffd257", o: "#f2a93b", r: "#ff5a36", w: "#fff6d0" };

  /* ---------- as portas (madeira, ferro, caveira) ---------- */
  // formato de porta com topo em arco, em degraus de pixel: devolve faixas [y, x0, x1] em coordenadas locais
  function arco(pw, ph, ins) {
    const fx = [], r = pw / 2, w = pw - 2 * ins;
    for (let y = ins; y < ph; y += P) {
      const dy = r - y; let meia = w / 2;
      if (dy > 0) meia = Math.sqrt(Math.max(0, (r - ins) * (r - ins) - dy * dy));
      if (meia > 0) fx.push([y, Math.round(pw / 2 - meia), Math.round(pw / 2 + meia)]);
    }
    return fx;
  }
  function pintaArco(g, fx, c) { g.fillStyle = c; fx.forEach(([y, a, b]) => g.fillRect(a, y, b - a, P)); }
  function porta(g, p, i) {
    const tipo = OP.portas[i].nv, cor = OP.cores[tipo];
    g.save(); g.translate(p.x, p.y);
    // moldura de pedra em volta
    const m = 3 * P; g.save(); g.translate(-m, -m); pintaArco(g, arco(p.w + 2 * m, p.h + m, 0), "#2a2228"); pintaArco(g, arco(p.w + 2 * m, p.h + m, P), "#4a3f48"); g.restore();
    pintaArco(g, arco(p.w, p.h, 0), cor);                                       // borda na cor da porta
    const dentro = arco(p.w, p.h, P);
    g.save(); g.beginPath(); dentro.forEach(([y, a, b]) => g.rect(a, y, b - a, P)); g.clip();
    const w = p.w, h = p.h;
    if (tipo === "facil") {          // madeira: tábuas, 2 faixas de ferro, argola
      const tb = Math.max(P * 3, q(w / 5));
      for (let x = 0, n = 0; x < w; x += tb, n++) { g.fillStyle = ["#7a4e28", "#6b4423", "#8a5a30"][n % 3]; g.fillRect(x, 0, tb, h); g.fillStyle = "#3d2412"; g.fillRect(x, 0, P, h); }
      [0.3, 0.72].forEach(f => { g.fillStyle = "#3a3e44"; g.fillRect(0, q(h * f), w, 2 * P); g.fillStyle = "#7a8088";
        for (let x = 2 * P; x < w; x += 4 * P) g.fillRect(x, q(h * f), P, P); });
      g.fillStyle = "#d9a441"; g.fillRect(q(w * 0.78), q(h * 0.5), 2 * P, 3 * P); g.fillStyle = "#3d2412"; g.fillRect(q(w * 0.78) + P / 2 | 0, q(h * 0.5) + P, P, P);
    } else if (tipo === "media") {   // ferro: chapa, emendas, rebites, janelinha com grade
      g.fillStyle = "#6a7079"; g.fillRect(0, 0, w, h);
      for (let y = q(h * 0.18); y < h; y += q(h * 0.2)) { g.fillStyle = "#3a3e44"; g.fillRect(0, y, w, P); g.fillStyle = "#8a929c"; g.fillRect(0, y + P, w, P); }
      g.fillStyle = "#a9b1ba"; for (let y = 3 * P; y < h; y += 5 * P) for (let x = 3 * P; x < w - 2 * P; x += 5 * P) g.fillRect(x, y, P, P);
      const jx = q(w * 0.3), jw = q(w * 0.4), jy = q(h * 0.12), jh = q(h * 0.14);
      g.fillStyle = "#0c0a0e"; g.fillRect(jx, jy, jw, jh); g.fillStyle = "#8a929c"; for (let x = jx + P; x < jx + jw; x += 3 * P) g.fillRect(x, jy, P, jh);
    } else {                          // caveira: madeira escura, caveira no topo, correntes em X, cadeado
      for (let x = 0, n = 0; x < w; x += 3 * P, n++) { g.fillStyle = ["#2e2233", "#3a2b40", "#261c2a"][n % 3]; g.fillRect(x, 0, 3 * P, h); }
      const k = passo(w / 20); mapa(g, CAVEIRA, Math.round(w / 2 - 5 * k), q(h * 0.14), k, PAL_OSSO, true);
      corrente(g, P, q(h * 0.42), w - P, q(h * 0.95)); corrente(g, w - P, q(h * 0.42), P, q(h * 0.95));
      g.fillStyle = "#d9a441"; g.fillRect(q(w / 2 - 2 * P), q(h * 0.66), 4 * P, 3 * P); g.fillStyle = "#121014"; g.fillRect(q(w / 2), q(h * 0.66) + P, P, P);
    }
    g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(w - 2 * P, 0, 2 * P, h);   // sombra do lado direito
    g.restore();
    g.restore();
  }
  function corrente(g, x0, y0, x1, y1) {
    const n = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / (3 * P)));
    for (let s = 0; s <= n; s++) { const x = x0 + (x1 - x0) * s / n, y = y0 + (y1 - y0) * s / n;
      g.fillStyle = "#121014"; g.fillRect(q(x) - P, q(y) - P, 3 * P, 3 * P); g.fillStyle = s % 2 ? "#8e97a1" : "#5c636c"; g.fillRect(q(x) - P / 2 | 0, q(y) - P / 2 | 0, 2 * P, 2 * P); }
  }
  // porta sem placa nenhuma (pedido dele, 30/11): a cara da porta já diz a dificuldade

  /* ---------- as salas ---------- */
  function paredeEChao(g, tons, arg, piso) {
    const chaoY = LAY.portas[0].y + LAY.portas[0].h;
    tijolos(g, 0, 0, W, chaoY, tons, arg, 10 * P, 5 * P, 0);
    g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, 0, W, q(H * 0.06)); g.fillStyle = "rgba(0,0,0,.2)"; g.fillRect(0, q(H * 0.06), W, q(H * 0.04));
    paredeEChao.piso(g, chaoY, piso);
    return chaoY;
  }
  // piso: fileiras que ficam mais altas perto de quem olha
  paredeEChao.piso = function (g, chaoY, piso) {
    g.fillStyle = piso[3]; g.fillRect(0, chaoY, W, H - chaoY);
    for (let y = chaoY, j = 0, hh = 3 * P; y < H; y += hh, j++, hh = Math.min(hh + P, 12 * P)) {
      const lw = q(W / (6 + (j % 2))) || P;
      for (let x = -(j % 2) * lw / 2, i = 0; x < W; x += lw, i++) { g.fillStyle = piso[(i + j) % 3]; g.fillRect(Math.round(x) + P, y + P, lw - P, hh - P); }
    }
    g.fillStyle = "rgba(0,0,0,.45)"; g.fillRect(0, chaoY, W, P * 2);
  };
  function armaduras(g) {
    paredeEChao(g, ["#4a3f48", "#3e343c", "#554a53"], "#1c161b", ["#3b3539", "#332e32", "#423b40", "#1e1a1d"]);
    const P0 = LAY.portas[0], P2 = LAY.portas[2], lado = P0.x - 12, chaoY = P0.y + P0.h, faixa = P0.y - q(H * 0.1);
    // armaduras: no chão dos lados (tela larga) ou em nichos na parede de cima (tela em pé)
    const noChao = lado >= P0.h * 0.45;
    const altA = noChao ? P0.h * 0.95 : Math.min(faixa * 0.75, W * 0.3);
    const k = passo(altA / 30), aw = 16 * k, ah = 30 * k;
    const lugares = noChao ? [[lado / 2 + 6, chaoY - ah], [W - lado / 2 - 6, chaoY - ah]] : [[W * 0.2, q(H * 0.1) + (faixa - ah) / 2], [W * 0.8, q(H * 0.1) + (faixa - ah) / 2]];
    lugares.forEach(([cx, y]) => {
      if (!noChao) { R(g, cx - aw * 0.75, y - 2 * P, aw * 1.5, ah + 4 * P, "#120d10"); R(g, cx - aw * 0.75, y - 2 * P, aw * 1.5, P, "#2a2228"); }   // nicho escuro
      R(g, cx - aw * 0.6, y + ah - k, aw * 1.2, 2 * k, "#2a2228"); mapa(g, ARMADURA, Math.round(cx - aw / 2), Math.round(y), k, PAL_ACO, true);
    });
    // escudos e tochas
    const ke = passo(Math.min(faixa, W * 0.2) / 16), ew = 12 * ke;
    // escudos: em cima das armaduras (tela larga) ou 1 no meio, embaixo da bandeira (tela em pé)
    const keP = passo(W * 0.14 / 12), yEsc = q(H * 0.1) + faixa * 0.42;
    const esc = noChao ? lugares.map(([cx]) => [cx, Math.max(q(H * 0.1), chaoY - ah - 12 * ke - 4 * P), ke]) : [[W / 2, yEsc, keP]];
    esc.forEach(([cx, y, kk]) => mapa(g, ESCUDO, Math.round(cx - 6 * kk), Math.round(y), kk, PAL_ESC, true));
    // tochas: do lado de fora das portas das pontas (tela larga) ou uma de cada lado do escudo (tela em pé)
    const kt = noChao ? passo(Math.min(P0.h, H * 0.3) / 14) : passo(faixa * 0.32 / 8);
    TOCHAS = noChao ? [[P0.x - lado * 0.15, P0.y + P0.h * 0.15], [P2.x + P2.w + lado * 0.15, P0.y + P0.h * 0.15]] : [];   // tela em pé: sem espaço, sem tocha
    TOCHA_K = kt;
    TOCHAS.forEach(([cx, y]) => mapa(g, TOCHA, Math.round(cx - 3 * kt), Math.round(y), kt, PAL_TOCHA));
  }
  let TOCHAS = [], TOCHA_K = 2, VELAS = [], VELA_K = 2;

  // onde cabem 2 enfeites grandes: no chão dos lados (tela larga) ou em nichos na parede de cima (tela em pé)
  function lados(proporcao) {   // proporcao = altura / largura do enfeite
    const P0 = LAY.portas[0], lado = P0.x - 12, chaoY = P0.y + P0.h, topoF = q(H * 0.1), faixa = P0.y - topoF, noChao = lado >= P0.h * 0.45;
    const alt = noChao ? Math.min(P0.h * 0.95, (lado - 8) * proporcao) : Math.min(faixa * 0.75, W * 0.28 * proporcao), lar = alt / proporcao;
    const pos = noChao ? [[lado / 2 + 6, chaoY - alt], [W - lado / 2 - 6, chaoY - alt]] : [[W * 0.2, topoF + (faixa - alt) / 2], [W * 0.8, topoF + (faixa - alt) / 2]];
    return { noChao, alt, lar, pos, chaoY, topoF, faixa, lado, P0, P2: LAY.portas[2] };
  }
  const tochasDosLados = Z => { if (!Z.noChao) return []; TOCHA_K = passo(Math.min(Z.P0.h, H * 0.3) / 14);
    return [[Z.P0.x - Z.lado * 0.15, Z.P0.y + Z.P0.h * 0.15], [Z.P2.x + Z.P2.w + Z.lado * 0.15, Z.P0.y + Z.P0.h * 0.15]]; };
  const nicho = (g, cx, y, w, h) => { R(g, cx - w / 2, y - 2 * P, w, h + 4 * P, "#100b0e"); R(g, cx - w / 2, y - 2 * P, w, P, "#2a2228"); };

  /* ----- 2 PRISÃO: pedra esverdeada e úmida, celas com grade, correntes penduradas, palha no chão ----- */
  function prisao(g) {
    const chaoY = paredeEChao(g, ["#3c463e", "#323b34", "#465248"], "#161c18", ["#2f3530", "#282d29", "#363d37", "#181c19"]);
    for (let i = 0; i < 30; i++) R(g, sorte(i, 31) * W, sorte(i, 32) * chaoY, P, 2 * P + sorte(i, 33) * 4 * P, "rgba(120,160,120,.18)");   // limo escorrendo
    const Z = lados(1.15);
    Z.pos.forEach(([cx, y]) => {   // cela: buraco escuro + grade
      const w = Z.lar, h = Z.alt; R(g, cx - w / 2 - P, y - P, w + 2 * P, h + 2 * P, "#2a302b"); R(g, cx - w / 2, y, w, h, "#07090a");
      const kk = passo(h / 26); mapa(g, ["..kk..", ".kwwk.", "kwkkwk", "kwwwwk", ".kwwk."], Math.round(cx - w * 0.25), Math.round(y + h - 6 * kk), kk, PAL_OSSO);   // um crânio lá dentro
      g.fillStyle = "#4a4f55"; for (let x = cx - w / 2 + 2 * P; x < cx + w / 2 - P; x += 4 * P) g.fillRect(q(x), q(y), 2 * P, q(h));
      g.fillStyle = "#6a7079"; g.fillRect(q(cx - w / 2), q(y + h * 0.3), q(w), 2 * P); g.fillRect(q(cx - w / 2), q(y + h * 0.75), q(w), 2 * P);
    });
    // correntes penduradas do teto, com algema na ponta
    [0.33, 0.5, 0.67].forEach((fx, i) => { const x = W * fx + (i - 1) * P * 3, comp = (Z.noChao ? Z.P0.y : Z.topoF + Z.faixa * 0.2) * (0.5 + 0.3 * sorte(i, 34));
      corrente(g, x, 0, x, comp); R(g, x - 2 * P, comp, 5 * P, 3 * P, "#5c636c"); R(g, x - P, comp + P, 3 * P, P, "#121014"); });
    for (let i = 0; i < 60; i++) R(g, sorte(i, 35) * W, chaoY + 2 * P + sorte(i, 36) * (H - chaoY) * 0.5, 3 * P, P, sorte(i, 37) < .5 ? "#a8893a" : "#7a6428");   // palha
    TOCHAS = tochasDosLados(Z);
    TOCHAS.forEach(([cx, y]) => mapa(g, TOCHA, Math.round(cx - 3 * TOCHA_K), Math.round(y), TOCHA_K, PAL_TOCHA));
  }

  /* ----- 3 BIBLIOTECA ABANDONADA: parede de madeira, estantes cheias, teias nos cantos, livros caídos ----- */
  function estante(g, x, y, w, h) {
    R(g, x - P, y - P, w + 2 * P, h + 2 * P, "#121014"); R(g, x, y, w, h, "#3d2412");
    const prat = Math.max(3, Math.round(h / (14 * P))), ph = h / prat;
    for (let s = 0; s < prat; s++) {
      const y0 = y + s * ph; R(g, x, y0 + ph - 2 * P, w, 2 * P, "#6b4423");
      let bx = x + P; while (bx < x + w - 2 * P) {
        const r = sorte(Math.round(bx), s + Math.round(y)), bw = (1 + Math.floor(r * 3)) * P, bh = ph - 2 * P - Math.floor(sorte(s, Math.round(bx)) * 3) * P;
        if (r < 0.12) { bx += bw + P; continue; }   // buraco: livro que caiu
        R(g, bx, y0 + ph - 2 * P - bh, bw, bh, ["#7a1f24", "#2f5a8a", "#4f7a2f", "#8a6a2a", "#5a2f6a", "#a8893a"][Math.floor(r * 6)]);
        R(g, bx, y0 + ph - 2 * P - bh + P, bw, P, "rgba(255,255,255,.2)"); bx += bw;
      }
    }
  }
  function teia(g, x, y, dx, dy, tam) {
    g.fillStyle = "rgba(230,230,230,.35)";
    for (let a = 0; a <= 4; a++) { const ang = a / 4 * Math.PI / 2; for (let r = 0; r < tam; r += P) g.fillRect(q(x + dx * Math.cos(ang) * r), q(y + dy * Math.sin(ang) * r), P, P); }
    for (let r = tam * 0.3; r < tam; r += tam * 0.25) for (let a = 0; a <= 12; a++) { const ang = a / 12 * Math.PI / 2; g.fillRect(q(x + dx * Math.cos(ang) * r), q(y + dy * Math.sin(ang) * r), P, P); }
  }
  function biblioteca(g) {
    const chaoY = LAY.portas[0].y + LAY.portas[0].h;
    tijolos(g, 0, 0, W, chaoY, ["#4a3020", "#3f2819", "#553824"], "#1f140c", 6 * P, chaoY + P, 5);   // tábuas em pé
    R(g, 0, q(chaoY * 0.55), W, 2 * P, "#2a1a0e");                                                    // rodapé no meio da parede
    paredeEChao.piso(g, chaoY, ["#3a2616", "#33210f", "#42301c", "#1c1209"]);
    const Z = lados(1.6);
    Z.pos.forEach(([cx, y]) => estante(g, cx - Z.lar / 2, y, Z.lar, Z.alt));
    if (!Z.noChao) estante(g, W / 2 - Z.lar * 0.45, Z.topoF + Z.faixa * 0.35, Z.lar * 0.9, Z.faixa * 0.5);   // tela em pé: mais uma no meio
    teia(g, 0, 0, 1, 1, Math.min(W, H) * 0.14); teia(g, W, 0, -1, 1, Math.min(W, H) * 0.12);
    for (let i = 0; i < 7; i++) { const x = sorte(i, 41) * W, y = chaoY + 3 * P + sorte(i, 42) * (H - chaoY) * 0.45, kk = passo(Math.min(W, H) / 140);   // livros caídos
      mapa(g, LIVRO, Math.round(x), Math.round(y), kk, { ...PAL_LIVRO, a: ["#2f5a8a", "#4f7a2f", "#7a1f24"][i % 3] }); }
    VELA_K = passo(Math.min(W, H) / 150);
    VELAS = Z.noChao ? [[Z.P0.x - Z.lado * 0.12, Z.chaoY - 6 * VELA_K], [Z.P2.x + Z.P2.w + Z.lado * 0.12, Z.chaoY - 6 * VELA_K]] : [[W * 0.5, Z.topoF + Z.faixa * 0.3]];
  }

  /* ----- 4 CRIPTA: pedra azulada, caixões em pé, ossos, velas ----- */
  function caixao(g, cx, y, w, h) {
    g.fillStyle = "#121014";
    for (let yy = 0; yy < h; yy += P) { const f = yy / h, ww = w * (f < 0.25 ? 0.7 + f * 1.2 : 1 - (f - 0.25) * 0.55); g.fillRect(q(cx - ww / 2) - P, q(y + yy), q(ww) + 2 * P, P); }
    for (let yy = P; yy < h - P; yy += P) { const f = yy / h, ww = w * (f < 0.25 ? 0.7 + f * 1.2 : 1 - (f - 0.25) * 0.55);
      g.fillStyle = yy % (4 * P) < P ? "#3a2418" : "#5a3a24"; g.fillRect(q(cx - ww / 2), q(y + yy), q(ww), P); }
    R(g, cx - P, y + h * 0.15, 2 * P, h * 0.4, "#c9b79c"); R(g, cx - w * 0.18, y + h * 0.27, w * 0.36, 2 * P, "#c9b79c");   // enfeite claro na tampa
  }
  function cripta(g) {
    const chaoY = paredeEChao(g, ["#3a4152", "#323847", "#454d60"], "#14171f", ["#2c313c", "#262a34", "#333946", "#15181e"]);
    const Z = lados(2.1);
    Z.pos.forEach(([cx, y]) => { if (!Z.noChao) nicho(g, cx, y, Z.lar * 1.5, Z.alt); caixao(g, cx, y, Z.lar, Z.alt); });
    const kk = passo(Math.min(W, H) / 220), meio = LAY.toupeira.escala * 0.7;
    for (let i = 0; i < 10; i++) { let x = sorte(i, 51) * W; const y = chaoY + 3 * P + sorte(i, 52) * (H - chaoY) * 0.4;   // ossos e crânios pelo chão (longe da toupeira)
      if (Math.abs(x - W / 2) < meio) x = x < W / 2 ? W / 2 - meio - 10 * kk : W / 2 + meio;
      if (i % 3 === 0) mapa(g, CAVEIRA, Math.round(x), Math.round(y), kk, PAL_OSSO, true);
      else { R(g, x, y, 6 * kk, kk, "#e8dcc0"); R(g, x - kk, y - kk, kk, 3 * kk, "#e8dcc0"); R(g, x + 6 * kk, y - kk, kk, 3 * kk, "#e8dcc0"); } }
    VELA_K = passo(Math.min(W, H) / 150);
    VELAS = (Z.noChao ? [Z.P0.x - Z.lado * 0.12, Z.P2.x + Z.P2.w + Z.lado * 0.12] : [W * 0.4, W * 0.5, W * 0.6]).map(x => [x, Z.noChao ? Z.chaoY - 6 * VELA_K : Z.topoF + Z.faixa * 0.55]);
  }

  /* ----- 5 SALA SECRETA: ouro e roxo, a árvore dos nomes do jogo, estátua da Naja e o quadro da toupeira antiga ----- */
  const NAJA = ["....kkkk....", "...kggggk...", "..kgkggkgk..", "..kggggggk..", ".kggyyyyggk.", "kggyyyyyyggk", "kggyyyyyyggk", ".kggyyyyggk.",
                "..kggyyggk..", "...kggggk...", "..kkggggkk..", ".kgggkkgggk.", "kggggggggggk", ".kkkkkkkkkk."];
  const PAL_OURO = { k: "#3a2410", g: "#c9941c", y: "#ffd257" };
  const TOUP_VELHA = ["....kkkk....", "..kkmmmmkk..", ".kmmmmmmmmk.", ".kmkkmmkkmk.", ".kmmmppmmmk.", "kmmmllllmmmk", "kmmllllllmmk", "kmmllllllmmk", ".kmmmmmmmmk.", "..kkkkkkkk.."];
  const PAL_TOUPM = { k: "#1a1412", m: "#7a5634", l: "#a8784a", p: "#f2b9a0" };
  function secreta(g) {
    const chaoY = paredeEChao(g, ["#3e2a4a", "#352340", "#4a3356"], "#1a1020", ["#3a2a20", "#33251c", "#422f24", "#1c140f"]);
    for (let y = q(chaoY * 0.12); y < chaoY; y += q(chaoY * 0.22)) R(g, 0, y, W, P, "#c9941c");   // frisos dourados
    // a árvore dos nomes: Molympics → Digathlon → TOUPIX
    const nomes = ["MOLYMPICS", "DIGATHLON", "TOUPIX"], Z = lados(1.4), fs = Math.max(9, Math.min(16, W * 0.03));
    g.font = FONTE(fs, true); const pw = q(Math.max(...nomes.map(n => g.measureText(n).width)) + 6 * P), ph = q(fs * 2.2);
    // as placas ficam entre a bandeira do andar e o topo das portas
    const fsB = Math.max(10, Math.min(20, W * 0.035)), baixoBandeira = q(H * 0.1) + q(fsB * 2.2) + 3 * P;
    const deitado = W > H, yA = baixoBandeira + ph / 2 + (deitado ? Math.max(P, (Z.P0.y - baixoBandeira - ph) / 2) : 3 * P);
    const pos = deitado ? nomes.map((_, i) => [W / 2 + (i - 1) * (pw + 14 * P), yA]) : nomes.map((_, i) => [W / 2, yA + i * (ph + 5 * P)]);
    pos.forEach(([cx, cy], i) => {
      R(g, cx - pw / 2 - P, cy - ph / 2 - P, pw + 2 * P, ph + 2 * P, "#3a2410"); R(g, cx - pw / 2, cy - ph / 2, pw, ph, i === 2 ? "#7a1f24" : "#2a1a0e");
      R(g, cx - pw / 2, cy - ph / 2, pw, P, "#ffd257"); texto(g, nomes[i], cx, cy, fs, i === 2 ? "#ffd257" : "#c9b79c", true);
      if (i < 2) { const [nx, ny] = pos[i + 1];   // seta pro próximo nome
        // seta: haste + ponta em triângulo
        if (deitado) { const x0 = cx + pw / 2 + 2 * P, x1 = nx - pw / 2 - 2 * P; R(g, x0, cy - P / 2, x1 - x0 - 3 * P, P, "#ffd257");
          for (let s = 0; s < 3; s++) R(g, x1 - (3 - s) * P, cy - (2 - s) * P - P / 2, P, (2 - s) * 2 * P + P, "#ffd257"); }
        else { const y0 = cy + ph / 2 + P, y1 = ny - ph / 2 - P; R(g, cx - P / 2, y0, P, y1 - y0 - 3 * P, "#ffd257");
          for (let s = 0; s < 3; s++) R(g, cx - (2 - s) * P - P / 2, y1 - (3 - s) * P, (2 - s) * 2 * P + P, P, "#ffd257"); } }
    });
    // estátua dourada da Naja num pedestal e o quadro da toupeira antiga (a marrom)
    const [[lx, ly], [rx, ry]] = Z.pos, kn = passo(Z.alt * 0.75 / 14), kq = passo(Math.min(Z.lar * 0.8, Z.alt * 0.7) / 12);
    // estátua: o desenho da Naja do jogo pintado de ouro (fora do jogo, um desenho simples)
    const pedH = Math.max(3 * P, q(Z.alt * 0.12)); R(g, lx - Z.lar * 0.45, ly + Z.alt - pedH, Z.lar * 0.9, pedH, "#4a3f48"); R(g, lx - Z.lar * 0.45, ly + Z.alt - pedH, Z.lar * 0.9, P, "#655b6b");
    const nj = desenhoExtra("naja");
    if (nj) { const alt = Z.alt - pedH - P, k = alt / nj.height, w = nj.width * k; g.drawImage(ouro(nj), Math.round(lx - w / 2), Math.round(ly + Z.alt - pedH - alt), Math.round(w), Math.round(alt)); }
    else mapa(g, NAJA, Math.round(lx - 6 * kn), Math.round(ly + Z.alt - pedH - 14 * kn), kn, PAL_OURO);
    // quadro: a toupeira marrom antiga (a da loja); fora do jogo, um desenho simples
    const qw = Math.round(Z.lar * 0.85), qh = Math.round(qw * 0.95), qx = rx - qw / 2, qy = ry + (Z.alt - qh) / 2;
    R(g, qx - P, qy - P, qw + 2 * P, qh + 2 * P, "#3a2410"); R(g, qx, qy, qw, qh, "#c9941c"); R(g, qx + 2 * P, qy + 2 * P, qw - 4 * P, qh - 4 * P, "#2a1f30");
    const tv = desenhoExtra("toupeiraAntiga");
    if (tv) { const lim = Math.min(qw, qh) - 8 * P, k = lim / Math.max(tv.width, tv.height); g.drawImage(tv, Math.round(rx - tv.width * k / 2), Math.round(qy + qh / 2 - tv.height * k / 2), Math.round(tv.width * k), Math.round(tv.height * k)); }
    else mapa(g, TOUP_VELHA, Math.round(rx - 6 * kq), Math.round(qy + qh / 2 - 5 * kq), kq, PAL_TOUPM);
    TOCHAS = tochasDosLados(Z);
    TOCHAS.forEach(([cx, y]) => mapa(g, TOCHA, Math.round(cx - 3 * TOCHA_K), Math.round(y), TOCHA_K, { ...PAL_TOCHA, y: "#ffd257" }));
  }
  // desenhos que o jogo empresta (opcoes.extras = { naja: () => canvas, toupeiraAntiga: () => canvas }); null fora do jogo
  function desenhoExtra(nome) { try { const f = OP.extras && OP.extras[nome], c = f ? f() : null; return c && c.width ? c : null; } catch (e) { return null; } }
  function ouro(src) {   // pinta um desenho de dourado, mantendo as sombras
    const c = document.createElement("canvas"); c.width = src.width; c.height = src.height; const g = c.getContext("2d");
    g.drawImage(src, 0, 0); g.globalCompositeOperation = "saturation"; g.fillStyle = "#808080"; g.fillRect(0, 0, c.width, c.height);
    g.globalCompositeOperation = "multiply"; g.fillStyle = "#ffcf5c"; g.fillRect(0, 0, c.width, c.height);
    g.globalCompositeOperation = "destination-in"; g.drawImage(src, 0, 0); return c;
  }
  const SALA_DESENHO = { armaduras, prisao, biblioteca, cripta, secreta };
  function bandeira(g, andar) {
    const t = String(OP.tr("mAndar", { n: andar })), fs = Math.max(10, Math.min(20, W * 0.035));
    g.font = FONTE(fs, true); const bw = q(g.measureText(t).width + 8 * P), bx = q(W / 2 - bw / 2), by = q(H * 0.1), bh = q(fs * 2.2);
    R(g, bx - P, by - P, bw + 2 * P, P, "#5a3a20");
    R(g, bx, by, bw, bh, "#7a1f24"); R(g, bx, by, bw, P, "#d9a441"); R(g, bx, by + bh - P, bw, P, "#d9a441");
    for (let x = bx; x < bx + bw; x += 2 * P) R(g, x, by + bh, P, P, "#7a1f24");
    texto(g, t, W / 2, by + bh / 2, fs, "#ffd257", true);
  }
  function desenhaSala(sala, andar) {
    if (!CF) return; CENA.tipo = "sala"; CENA.sala = sala; CENA.andar = andar || 1;
    const g = CF.getContext("2d"); g.imageSmoothingEnabled = false; g.clearRect(0, 0, W, H);
    TOCHAS = []; VELAS = [];
    (SALA_DESENHO[sala] || armaduras)(g);
    VELAS.forEach(([cx, y]) => { R(g, cx - VELA_K, y, 2 * VELA_K, 5 * VELA_K, "#efe6cf"); R(g, cx - 2 * VELA_K, y + 5 * VELA_K, 4 * VELA_K, VELA_K, "#5c636c"); });   // corpo das velas (o fogo mexe na camada de cima)
    vinheta(g, 0.55);                                  // escurece os cantos ANTES das portas (as portas ficam com a cor certa)
    LAY.portas.forEach((p, i) => porta(g, p, i));
    bandeira(g, CENA.andar);
    const a = CA.getContext("2d"); a.clearRect(0, 0, W, H); toupeira(a, LAY.toupeira.x, LAY.toupeira.y, LAY.toupeira.escala);
  }

  /* ---------- a toupeira (o bicho do jogador, com as roupas da loja) ---------- */
  // o desenho do bicho sai do jogo (V6.bicho monta do zero, é pesado): guarda 1 por pose e reaproveita em todo quadro
  let BICHOS = {};
  const esqueceBichos = () => { BICHOS = {}; };
  function desenhoBicho(pose) {
    const k = pose || "parado"; if (k in BICHOS) return BICHOS[k];
    let s = null; try { s = OP.bicho ? OP.bicho(pose, 4) : null; } catch (e) { s = null; }
    return (BICHOS[k] = s);
  }
  function toupeira(g, cx, pe, alt, pose) {
    const s = desenhoBicho(pose);
    if (!s || !s.width) return;
    const k = alt / s.height, w = Math.round(s.width * k), h = Math.round(s.height * k);
    g.save(); g.imageSmoothingEnabled = false; g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(Math.round(cx - w * 0.35), Math.round(pe - P), Math.round(w * 0.7), 2 * P);
    g.drawImage(s, Math.round(cx - w / 2), Math.round(pe - h), w, h); g.restore();
  }

  /* ---------- a entrada: castelo enorme visto de fora ---------- */
  function desenhaCastelo() {
    if (!CF) return; CENA.tipo = "castelo";
    const g = CF.getContext("2d"); g.imageSmoothingEnabled = false; g.clearRect(0, 0, W, H);
    // céu em faixas, estrelas e lua
    const ceu = ["#0b0a1f", "#100d27", "#16112f", "#1d1538", "#241a3a"], chao = q(H * 0.7);
    ceu.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, Math.round(chao * i / ceu.length), W, Math.ceil(chao / ceu.length) + 1); });
    for (let i = 0; i < 90; i++) { const x = q(sorte(i, 1) * W), y = q(sorte(i, 2) * chao * 0.8); g.fillStyle = sorte(i, 3) < .2 ? "#fff6d0" : "#8f86b8"; g.fillRect(x, y, P, P); }
    const lr = q(Math.min(W, H) * 0.06); g.fillStyle = "#f5ecd0"; g.beginPath(); g.arc(q(W * 0.82), q(H * 0.12), lr, 0, 7); g.fill(); g.fillStyle = "#d8cfae"; g.fillRect(q(W * 0.82) - P * 2, q(H * 0.12), 2 * P, 2 * P);
    // morros lá no fundo
    g.fillStyle = "#140f22"; for (let x = 0; x < W; x += P) { const y = chao - q(H * 0.08 * (0.6 + 0.4 * Math.sin(x / W * 7) * Math.sin(x / W * 3 + 1))); g.fillRect(x, y, P, chao - y); }
    // o castelo
    const cw = q(Math.min(W * 0.94, chao * 1.05)), cx = q(W / 2), base = chao, mh = q(cw * 0.32), tw = q(cw * 0.17), th = q(cw * 0.62), kw = q(cw * 0.34), kh = q(cw * 0.78);
    const PED = ["#5a5060", "#4c4352", "#655b6b"], ARG = "#231c28";
    const bloco = (x, y, w, h) => { tijolos(g, x, y, w, h, PED, ARG, 6 * P, 3 * P, x); g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(x + w - 2 * P, y, 2 * P, h);
      for (let mx = x; mx < x + w; mx += 4 * P) { g.fillStyle = PED[1]; g.fillRect(mx, y - 3 * P, 2 * P, 3 * P); } };   // ameias
    bloco(cx - cw / 2 + tw, base - mh, cw - 2 * tw, mh);                    // muralha
    bloco(cx - kw / 2, base - kh, kw, kh - mh + P);                         // torre do meio
    bloco(cx - cw / 2, base - th, tw, th); bloco(cx + cw / 2 - tw, base - th, tw, th);   // torres dos lados
    [[cx - cw / 2 + tw / 2, base - th], [cx + cw / 2 - tw / 2, base - th], [cx, base - kh]].forEach(([fx, fy]) => {   // bandeiras
      R(g, fx, fy - 10 * P, P, 7 * P, "#2a2228"); R(g, fx + P, fy - 10 * P, 5 * P, 3 * P, "#b3352b"); R(g, fx + P, fy - 10 * P, 5 * P, P, "#d9483c"); });
    for (let i = 0; i < 14; i++) {                                         // janelas (umas acesas)
      const wx = q(cx - cw / 2 + sorte(i, 7) * (cw - 4 * P)), wy = q(base - mh * 0.3 - sorte(i, 8) * (Math.min(th, kh) - mh * 0.5));
      const dentroTorre = Math.abs(wx - cx) < kw / 2 - 2 * P || wx < cx - cw / 2 + tw - 2 * P || wx > cx + cw / 2 - tw + P; if (!dentroTorre && wy < base - mh) continue;
      R(g, wx, wy, 2 * P, 3 * P, sorte(i, 9) < .6 ? "#ffd257" : "#0c0a0e"); }
    const gw = q(cw * 0.16), gh = q(mh * 0.75);                            // portão
    g.save(); g.translate(cx - gw / 2, base - gh); pintaArco(g, arco(gw, gh, 0), "#050307");
    g.fillStyle = "#3a3036"; for (let x = P; x < gw; x += 3 * P) g.fillRect(x, q(gh * 0.25), P, gh); g.fillRect(0, q(gh * 0.55), gw, P); g.restore();
    // chão, grama, caminho e o monte de terra de onde a toupeira sai
    g.fillStyle = "#3d2a1c"; g.fillRect(0, chao, W, H - chao); g.fillStyle = "#4f7a2f"; g.fillRect(0, chao, W, 2 * P); g.fillStyle = "#3b5e23"; g.fillRect(0, chao + 2 * P, W, P);
    for (let i = 0; i < 40; i++) R(g, sorte(i, 11) * W, chao + 4 * P + sorte(i, 12) * (H - chao), P, P, "#5a4030");
    g.fillStyle = "#5a4a3a"; for (let y = chao; y < H; y += P) { const f = (y - chao) / (H - chao), mw = gw * (0.8 + f * 1.6); g.fillRect(q(cx - mw / 2), y, q(mw), P); }
    const my = q(H * 0.86), mw = q(Math.min(W * 0.4, 220));
    for (let y = 0; y < mw * 0.28; y += P) { const f = y / (mw * 0.28), ww = mw * Math.sqrt(1 - (1 - f) * (1 - f)); g.fillStyle = f < .25 ? "#7a5634" : "#6b4a2e"; g.fillRect(q(cx - ww / 2), my - q(mw * 0.28) + y, q(ww), P); }
    R(g, cx - mw * 0.18, my - mw * 0.28, mw * 0.36, 2 * P, "#1a120c");
    MONTE = { x: cx, y: my - q(mw * 0.28), w: mw };
    vinheta(g, 0.45);
    if (CA) CA.getContext("2d").clearRect(0, 0, W, H);
  }
  let MONTE = { x: 0, y: 0, w: 0 };

  /* =============== ANIMAÇÕES ===============
     Um laço só (requestAnimationFrame) desenha a camada de cima: ou a animação da vez, ou a sala parada
     (fogo das tochas, toupeira piscando, corações). Cada animação também tem um relógio de segurança
     (setTimeout), então ela SEMPRE termina, mesmo com a aba parada. */
  const PAL_COR = { r: "#ff4d6d", w: "#ffc0ca", k: "#121014" }, CORACAO = [".rr.rr.", "rwrrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."];
  const PAL_LIVRO = { k: "#121014", a: "#7a1f24", b: "#5a161a", p: "#e8dcc0", y: "#d9a441" }, LIVRO = ["kkkkkkkk", "kaaaaayk", "kaaaaayk", "kaaaaayk", "kbbbbbyk", "kppppppk", "kkkkkkkk"];
  const PAL_PEDRA = { k: "#121014", a: "#8a8090", b: "#6a6070", c: "#4a4250" }, PEDRA = ["..kkkk..", ".kaaabk.", "kaabbbck", "kabbbcck", ".kbbcck.", "..kcck..", "...kk..."];
  let ANIM = null, LACO = 0, ESCOLHA = null, SECRETA_USADA = false, FADE_IN = 0, SALA_ATUAL = "armaduras";
  const VIDAS = { n: 5, max: 5, inf: false, cortando: null };
  const DUR = ms => OP.reduz ? Math.min(ms, 250) : ms;
  function laco() {
    LACO = 0; if (!ativa() || !CA) return;
    const agora = performance.now(), g = CA.getContext("2d"); g.imageSmoothingEnabled = false;
    if (ANIM) { const f = Math.min(1, (agora - ANIM.t0) / ANIM.ms); try { ANIM.quadro(g, f); } catch (e) { console.error("[masmorra]", e); } if (f >= 1) terminaAnim(); }
    else quadroParado(g, agora);
    LACO = requestAnimationFrame(laco);
  }
  const liga = () => { if (!LACO && ativa()) LACO = requestAnimationFrame(laco); };
  function anima(ms, quadro) {
    if (ANIM) terminaAnim();
    return new Promise(res => {
      const d = DUR(ms); ANIM = { t0: performance.now(), ms: d, quadro, res, seg: setTimeout(() => { if (ANIM && ANIM.res === res) { try { ANIM.quadro(CA.getContext("2d"), 1); } catch (e) {} terminaAnim(); } }, d) };   // termina no tempo certo mesmo sem quadros
      liga();
    });
  }
  function terminaAnim() { const a = ANIM; if (!a) return; ANIM = null; clearTimeout(a.seg); a.res(); }
  function para() {
    if (ANIM) terminaAnim(); ESCOLHA = null; VIDAS.cortando = null; FECHADO = false;
    if (LACO) { cancelAnimationFrame(LACO); LACO = 0; }
    if (CA) CA.getContext("2d").clearRect(0, 0, W, H);
    CENA.tipo = null; mostra(false);
  }
  function novaPartida() { SECRETA_USADA = false; esqueceBichos(); }

  // a sala parada: fogo das tochas, toupeira (pisca de vez em quando), corações; e um "abrir" do escuro quando a sala é nova
  function quadroParado(g, agora) {
    g.clearRect(0, 0, W, H);
    if (CENA.tipo === "sala") {
      TOCHAS.forEach(([cx, y], i) => mapa(g, FOGO[Math.floor(agora / 130 + i) % 3], Math.round(cx - 3 * TOCHA_K), Math.round(y - 6 * TOCHA_K), TOCHA_K, PAL_FOGO));
      const kv = Math.max(1, Math.round(VELA_K * 0.6));
      VELAS.forEach(([cx, y], i) => mapa(g, FOGO[Math.floor(agora / 160 + i) % 3], Math.round(cx - 3 * kv), Math.round(y - 6 * kv), kv, PAL_FOGO));
      const pisca = (agora % 3200) < 140;
      toupeira(g, LAY.toupeira.x, LAY.toupeira.y + Math.round(Math.sin(agora / 380) * P * 0.5), LAY.toupeira.escala, pisca ? "blink" : undefined);
      coracoes(g, null);
      if (FECHADO) grades(g, 1, 0);
    }
    if (FADE_IN) { const f = (agora - FADE_IN) / DUR(300); if (f >= 1) FADE_IN = 0; else { g.fillStyle = `rgba(0,0,0,${1 - f})`; g.fillRect(0, 0, W, H); } }
  }
  function coracoes(g, corte) {   // corte = { de, ate, f } enquanto corta
    const C = LAY.coracoes, n = VIDAS.inf ? 0 : VIDAS.max, fil = fileiraCoracoes(n, W * 0.6), k = Math.max(2, Math.round(Math.min(fil.tam, 16) / 7)), cw = 7 * k, esp = 2 * k;
    if (fil.compacto) { mapa(g, CORACAO, Math.round(C.x - cw - esp), Math.round(C.y - 3 * k), k, PAL_COR); texto(g, VIDAS.inf ? "∞" : "×" + VIDAS.n, C.x + cw * 0.2, C.y, Math.max(12, 4 * k), "#ffd257", true, "left"); return; }
    const total = n * cw + (n - 1) * esp, x0 = C.x - total / 2;
    for (let i = 0; i < n; i++) {
      const x = Math.round(x0 + i * (cw + esp)), y = Math.round(C.y - 3 * k), viva = i < VIDAS.n;
      const cortando = corte && i >= corte.ate && i < corte.de;
      if (cortando) {   // o coração parte no meio e as metades caem
        const cai = Math.max(0, corte.f - 0.15) * 3 * cw;
        g.save(); g.beginPath(); g.rect(x, y - cw, cw / 2, cw * 3); g.clip(); mapa(g, CORACAO, x - corte.f * k, y + cai, k, PAL_COR); g.restore();
        g.save(); g.beginPath(); g.rect(x + cw / 2, y - cw, cw / 2, cw * 3); g.clip(); mapa(g, CORACAO, x + corte.f * k, y + cai * 1.2, k, PAL_COR); g.restore();
        if (corte.f < 0.5) { g.fillStyle = "#fff6d0"; for (let s = 0; s < 6; s++) g.fillRect(Math.round(x + cw - s * cw / 5), Math.round(y - k + s * cw / 5), k, k); }   // o risco do corte
      } else mapa(g, CORACAO, x, y, k, viva ? PAL_COR : { r: "#3a2a30", w: "#4a3a40" });
    }
  }

  // portas do andar: desenha a sala certa e espera o primeiro clique/toque/tecla
  function portas(andar, vidas, vidasMax, infinito, aoEscolher) {
    const s = salaDoAndar(andar, SECRETA_USADA, Math.random); if (s.secreta) SECRETA_USADA = true; SALA_ATUAL = s.sala; FECHADO = false;
    VIDAS.n = vidas; VIDAS.max = Math.max(vidasMax || 0, vidas); VIDAS.inf = !!infinito;
    desenhaSala(s.sala, andar); FADE_IN = performance.now();
    ESCOLHA = { cb: aoEscolher, usada: false }; liga();
    return s.sala;
  }
  function escolhe(i) {
    if (!ESCOLHA || ESCOLHA.usada || ANIM || i < 0 || i > 2) return;
    const esta = ESCOLHA; esta.usada = true; let ok;
    try { ok = esta.cb && esta.cb(i); } catch (e) { console.error("[masmorra]", e); }
    if (ok === false && ESCOLHA === esta) esta.usada = false;   // o jogo recusou (ex.: toque cedo demais): a porta continua valendo
  }
  function ligaEntrada() {
    RAIZ.addEventListener("pointerdown", e => {
      if (!ESCOLHA || ESCOLHA.usada || ANIM) return; const r = RAIZ.getBoundingClientRect();
      const i = portaNoPonto(LAY, (e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height); if (i >= 0) { e.preventDefault(); escolhe(i); } });
    document.addEventListener("keydown", e => { if (!ativa() || !ESCOLHA || ESCOLHA.usada) return; const n = "123".indexOf(e.key); if (n >= 0) { e.preventDefault(); escolhe(n); } });
  }

  // ACERTOU / passou: a porta abre (brilho na cor da raridade; null = sem brilho), a toupeira entra e tudo escurece
  function abre(i, cor, ms) {
    ESCOLHA = null; const p = LAY.portas[i] || LAY.portas[0], T = LAY.toupeira, alvoX = p.x + p.w / 2, alvoY = p.y + p.h;
    return anima(ms || 1400, (g, f) => {
      g.clearRect(0, 0, W, H);
      const ab = Math.min(1, f / 0.3), fx = arco(p.w, p.h, P);
      g.save(); g.translate(p.x, p.y);   // o vão escuro cresce do meio pros lados (a porta abrindo pra dentro)
      g.beginPath(); fx.forEach(([y, a, b]) => { const m = (a + b) / 2, meia = (b - a) / 2 * ab; g.rect(Math.round(m - meia), y, Math.round(meia * 2), P); }); g.fillStyle = "#050307"; g.fill();
      if (cor) { const arc = cor === "rainbow", pal = ["#ff4d6d", "#ffd257", "#86c24f", "#4c8dff", "#a35cff"];
        for (let s = 0; s < 18; s++) { const ang = s / 18 * 6.283 + f * 3, r = p.w * (0.2 + 0.5 * ab) * (0.6 + 0.4 * sorte(s, 5));
          g.fillStyle = arc ? pal[s % 5] : cor; g.globalAlpha = Math.max(0, 1 - f * 1.1); g.fillRect(q(p.w / 2 + Math.cos(ang) * r), q(p.h * 0.45 + Math.sin(ang) * r * 1.3), P * 2, P * 2); }
        g.globalAlpha = 0.25 * ab * (1 - f); g.fillStyle = arc ? "#ffd257" : cor; g.fill(); g.globalAlpha = 1; }
      g.restore();
      const an = Math.max(0, Math.min(1, (f - 0.25) / 0.6)), e = 1 - an * 0.65;   // a toupeira anda até a porta e some lá dentro
      if (an < 0.98) toupeira(g, T.x + (alvoX - T.x) * an, T.y + (alvoY - T.y) * an + Math.round(Math.abs(Math.sin(an * 9)) * -P * 2), T.escala * e, an > 0 && Math.floor(an * 8) % 2 ? "dig" : undefined);
      coracoes(g, null);
      if (f > 0.8) { g.fillStyle = `rgba(0,0,0,${(f - 0.8) / 0.2})`; g.fillRect(0, 0, W, H); }
    });
  }

  // PERDEU VIDA: o golpe da sala acerta a toupeira, ela pisca vermelho e treme, e os corações perdidos são cortados
  let TINTA = null;
  function toupeiraVermelha(alt) {
    const s = desenhoBicho(); if (!s) return null;
    const c = TINTA && TINTA.src === s ? TINTA.c : document.createElement("canvas"); c.width = s.width; c.height = s.height;
    const g = c.getContext("2d"); g.clearRect(0, 0, c.width, c.height); g.drawImage(s, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(255,40,40,.65)"; g.fillRect(0, 0, c.width, c.height);
    TINTA = { src: s, c }; return c;
  }
  function dano(sala, vAntes, vDepois, ms) {
    ESCOLHA = null; const golpe = danoDaSala(sala || SALA_ATUAL), T = LAY.toupeira, alvoY = T.y - T.escala * 0.55, red = toupeiraVermelha(T.escala);
    const corte = VIDAS.inf ? null : { de: Math.min(vAntes, VIDAS.max), ate: Math.max(0, vDepois), f: 0 };
    return anima(ms || 900, (g, f) => {
      g.clearRect(0, 0, W, H);
      const bate = 0.38, fb = Math.min(1, f / bate), treme = f > bate && f < 0.8 ? Math.round(Math.sin(f * 90) * P * 1.5) : 0;
      // a toupeira (vermelha piscando depois da batida)
      const pisca = f > bate && Math.floor((f - bate) * 14) % 2 === 0;
      if (pisca && red) { const k = T.escala / red.height, w = red.width * k; g.drawImage(red, Math.round(T.x - w / 2 + treme), Math.round(T.y - T.escala), Math.round(w), Math.round(T.escala)); }
      else toupeira(g, T.x + treme, T.y, T.escala, f > bate ? "blink" : undefined);
      // o golpe
      const kk = passo(T.escala / 16);
      if (golpe === "besta" || golpe === "flecha") {   // flecha voando da esquerda até a toupeira (depois fica espetada)
        const x0 = golpe === "besta" && LAY.portas[0] ? Math.min(LAY.portas[0].x, W * 0.1) : 0, x = x0 + (T.x - T.escala * 0.3 - x0) * fb, y = alvoY + treme * 0;
        R(g, x - 10 * kk, y, 10 * kk, kk, "#8a5a30"); R(g, x, y - kk, 2 * kk, 3 * kk, "#c9d1d9"); R(g, x - 12 * kk, y - kk, 2 * kk, kk, "#e8dcc0"); R(g, x - 12 * kk, y + kk, 2 * kk, kk, "#e8dcc0");
      } else {                                          // livro ou pedra caindo do teto
        const y = -10 * kk + (alvoY - T.escala * 0.4 + 10 * kk) * (fb * fb);
        if (f < bate + 0.25) mapa(g, golpe === "livro" ? LIVRO : PEDRA, Math.round(T.x - 4 * kk + (f > bate ? (f - bate) * 40 * kk : 0)), Math.round(f > bate ? y + (f - bate) * 30 * kk : y), kk, golpe === "livro" ? PAL_LIVRO : PAL_PEDRA);
      }
      if (f > bate && f < bate + 0.12) { g.fillStyle = "rgba(255,90,54,.35)"; g.fillRect(0, 0, W, H); }   // clarão vermelho na batida
      if (corte) { corte.f = Math.max(0, (f - bate) / (1 - bate)); if (f > bate) VIDAS.n = vDepois; }
      coracoes(g, f > bate ? corte : null);
      if (f >= 1) VIDAS.n = vDepois;
    }).then(() => { VIDAS.n = vDepois; });
  }

  // FIM: as grades das 3 portas descem e fecham
  let FECHADO = false;   // depois do fim, as grades ficam na frente das portas
  function grades(g, desce, quica) {
    LAY.portas.forEach(p => {
      const fx = arco(p.w, p.h, P), lim = p.h * desce - quica;
      g.save(); g.translate(p.x, p.y); g.beginPath(); fx.forEach(([y, a, b]) => { if (y < lim) g.rect(a, y, b - a, P); }); g.clip();
      g.fillStyle = "rgba(5,3,7,.55)"; g.fillRect(0, 0, p.w, lim);
      g.fillStyle = "#3a3e44"; for (let x = P; x < p.w; x += 4 * P) g.fillRect(x, 0, 2 * P, lim); for (let y = lim - 2 * P; y > 0; y -= 6 * P) g.fillRect(0, y, p.w, 2 * P);
      g.fillStyle = "#8a929c"; for (let x = P; x < p.w; x += 4 * P) g.fillRect(x, Math.max(0, lim - 2 * P), 2 * P, 2 * P);   // pontas da grade
      g.restore(); });
  }
  function fecha(ms) {
    ESCOLHA = null;
    return anima(ms || 1200, (g, f) => {
      g.clearRect(0, 0, W, H);
      const T = LAY.toupeira; toupeira(g, T.x, T.y, T.escala, "blink"); coracoes(g, null);
      grades(g, Math.min(1, f / 0.75), f > 0.75 && f < 1 ? Math.round(Math.sin((f - 0.75) / 0.25 * 3.14) * P * 2) : 0);
      if (f >= 1) FECHADO = true;
    }).then(() => { FECHADO = true; quadroParado(CA.getContext("2d"), performance.now()); });
  }

  // ENTRADA: a toupeira sobe do monte de terra, olha o castelo e entra pelo portão
  function entrada(ms) {
    ESCOLHA = null; FECHADO = false; desenhaCastelo();
    return anima(ms || 5000, (g, f) => {
      g.clearRect(0, 0, W, H);
      const alt = Math.min(H * 0.16, 150), M = MONTE, portaoY = q(H * 0.7);
      if (f < 0.6) {   // sobe (cortada pela boca do buraco) e fica olhando
        const sobe = Math.min(1, f / 0.28), y = M.y + alt * (1 - sobe);
        g.save(); g.beginPath(); g.rect(0, 0, W, M.y + P); g.clip(); toupeira(g, M.x, y + 2 * P, alt, f > 0.4 && f < 0.44 ? "blink" : undefined); g.restore();
        if (f < 0.3) for (let s = 0; s < 8; s++) R(g, M.x + (sorte(s, 21) - 0.5) * M.w * 0.6 * sobe, M.y - sobe * alt * 0.4 * sorte(s, 22), P, P, "#7a5634");   // terra voando
      } else {          // anda até o portão, ficando pequena
        const an = (f - 0.6) / 0.35, e = 1 - Math.min(1, an) * 0.75;
        toupeira(g, M.x, M.y + 2 * P - (M.y - portaoY) * Math.min(1, an), alt * e, Math.floor(an * 8) % 2 ? "dig" : undefined);
      }
      if (f > 0.88) { g.fillStyle = `rgba(0,0,0,${(f - 0.88) / 0.12})`; g.fillRect(0, 0, W, H); }
    });
  }

  // QUEM SÓ ASSISTE: o castelo por fora, parado
  function assistir() { ESCOLHA = null; FECHADO = false; if (ANIM) terminaAnim(); desenhaCastelo(); liga(); }

  // o monta liga clique/teclas uma vez só
  const monta0 = monta;
  function montaComEntrada(pai) { const novo = !RAIZ || !RAIZ.isConnected; monta0(pai); if (novo) ligaEntrada(); }

  window.MASM_CENA = { SALAS, salaDoAndar, danoDaSala, layout, portaNoPonto, fileiraCoracoes,
    opcoes, monta: montaComEntrada, mostra: on => { mostra(on); if (on) liga(); }, ativa, redimensiona, desenhaSala, desenhaCastelo,
    novaPartida, portas, abre, dano, fecha, entrada, assistir, para, sala: () => SALA_ATUAL };
})();