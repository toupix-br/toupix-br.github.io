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
  const FAIXA_RESPOSTA = 120, MARGEM = 12, VAO_MIN = 10, DEITA_MEIO = 0.73;   // DEITA_MEIO = onde fica o meio do chefão com o celular deitado (0 = esquerda, 1 = direita)
  // deita (28/12) = luta de chefão com o celular deitado: a pergunta e a resposta ficam na esquerda (js/masmorra-mesa.js), então a sala usa a altura toda e não tem a bandeira do andar
  function layout(w, h, n, deita) {
    const util = h - (deita ? 16 : FAIXA_RESPOSTA), topo = deita ? 34 : Math.max(70, Math.round(h * 0.12)), area = Math.max(120, util - topo);
    const ph = Math.round(Math.min(area * 0.55, w * 0.42));
    const pw = Math.round(Math.min(ph * 0.62, (w - 2 * MARGEM - 2 * VAO_MIN) / 3));
    const vao = Math.round(Math.max(4, Math.min(pw * 0.35, (w - 2 * MARGEM - 3 * pw) / 2)));
    const x0 = Math.round((w - (3 * pw + 2 * vao)) / 2), py = Math.round(topo + area * 0.72 - ph);
    const portas = [0, 1, 2].map(i => ({ x: x0 + i * (pw + vao), y: py, w: pw, h: ph }));
    const chao = util - 10, alt = Math.round(Math.max(50, Math.min(170, util * 0.2)));
    const L = { portas, toupeira: { x: Math.round(w / 2), y: chao, escala: alt }, coracoes: { x: Math.round(w / 2), y: Math.round(topo * 0.34), tam: 16 }, chao };
    // a bandeira "ANDAR N" fica logo embaixo dos corações; a caixa da pergunta começa embaixo dela (--masmQpY, em js/online-modos.js)
    const fsB = Math.max(10, Math.min(20, w * 0.035)); L.bandeira = { y: L.coracoes.y + 16, h: Math.round(fsB * 2.2), fs: fsB };
    if (deita) { L.coracoes.y = 13; L.bandeira = { y: 20, h: 0, fs: fsB }; L.deita = Math.round(w / 2 - (1 - DEITA_MEIO) * w / DEITA_MEIO / 2); }   // L.deita = onde começa o lado do chefão
    if (n) L.fila = fila(w, h, L, n);   // Masmorra 2: todo mundo lado a lado
    return L;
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
    portas: [{ nv: "facil", mult: 1, seg: 15, vid: 3 }, { nv: "media", mult: 3, seg: 20, vid: 2 }, { nv: "dificil", mult: 5, seg: 25, vid: 1 }]
  };
  function opcoes(o) { OP = { ...OP, ...o, cores: { ...OP.cores, ...((o && o.cores) || {}) } }; if (o && "bicho" in o) esqueceBichos(); }

  /* ---------- a camada da cena: um fundo (desenhado 1 vez por sala) e uma camada de animação ---------- */
  let RAIZ = null, CF = null, CA = null, W = 0, H = 0, P = 2, LAY = null;
  // WT = a largura de verdade da tela. Na luta com o celular deitado a sala é desenhada mais larga (W) e sobra pra fora na direita, e assim o meio dela cai do lado direito da tela
  let WT = 0, DEITA = false;
  const deitada = () => H < 480 && WT >= 560 && WT >= H * 1.4;
  function largura(deita) { DEITA = deita; W = deita ? Math.round(WT * DEITA_MEIO * 2) : WT; LAY = layout(W, H, 0, deita); }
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
    WT = W = Math.max(200, Math.round(w)); H = Math.max(300, Math.round(h));
    [CF, CA].forEach(c => { c.width = W; c.height = H; c.style.height = H > h ? H + "px" : "100%"; c.getContext("2d").imageSmoothingEnabled = false; });
    P = Math.max(2, Math.round(Math.min(W, H) / 160)); largura(false);
    if (CENA.tipo) redesenha();
  }
  function redesenha() { if (CENA.tipo === "castelo") desenhaCastelo(); else if (CENA.tipo === "sala") desenhaSala(CENA.sala, CENA.andar); else if (CENA.tipo === "juntos" && J) montaJ(); }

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
    const baixoBandeira = q(LAY.bandeira.y) + q(LAY.bandeira.h) + 3 * P;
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
    const t = String(OP.tr("mAndar", { n: andar })), fs = LAY.bandeira.fs;
    g.font = FONTE(fs, true); const bw = q(g.measureText(t).width + 8 * P), bx = q(W / 2 - bw / 2), by = q(LAY.bandeira.y), bh = q(LAY.bandeira.h);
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
    CENA.tipo = null; J = null; mostra(false);
  }
  function novaPartida() { SECRETA_USADA = false; esqueceBichos(); }

  // a sala parada: fogo das tochas, toupeira (pisca de vez em quando), corações; e um "abrir" do escuro quando a sala é nova
  function quadroParado(g, agora) {
    if (CENA.tipo === "juntos") { quadroJuntos(g, agora); enquadra(agora); return; } if (camera) enquadra(agora);
    if (CENA.tipo === "floresta") { floresta(g, agora, null, null); if (FADE_IN) { const f = (agora - FADE_IN) / DUR(300); if (f >= 1) FADE_IN = 0; else { g.fillStyle = `rgba(0,0,0,${1 - f})`; g.fillRect(0, 0, W, H); } } return; }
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
      if (CENA.tipo === "juntos" && J) quadroJuntos(g, performance.now());   // Masmorra 2: as grades descem por cima da sala de todos
      else { g.clearRect(0, 0, W, H); const T = LAY.toupeira; toupeira(g, T.x, T.y, T.escala, "blink"); coracoes(g, null); }
      grades(g, Math.min(1, f / 0.75), f > 0.75 && f < 1 ? Math.round(Math.sin((f - 0.75) / 0.25 * 3.14) * P * 2) : 0);
      if (f >= 1) FECHADO = true;
    }).then(() => { FECHADO = true; quadroParado(CA.getContext("2d"), performance.now()); });
  }

  // FIM na versão só de chefões: não tem porta na sala, então ela só escurece (dura mais que a espera do oFimTela, que tira a cena)
  const apaga = () => { ESCOLHA = null; return OP.reduz ? Promise.resolve() : anima(1700, (g, f) => { quadroParado(g, performance.now()); g.fillStyle = `rgba(0,0,0,${Math.min(1, f * 1.15) * 0.8})`; g.fillRect(0, 0, W, H); }); };

  // ENTRADA: a toupeira sobe do monte de terra, olha o castelo e entra pelo portão
  /* ---------- ENTRADA (07/12): floresta de dia → portão → elevador descendo; e a descida curta entre andares ---------- */
  let ENT = null;
  function arteEntrada() { if (!ENT || ENT.W !== W || ENT.H !== H) { const A = window.MASM_ARTE.ctx(W, H); ENT = { A, W, H, ...window.MASM_ARTE.entrada(A) }; } return ENT; }
  function lugaresElevador(w, h, n) {   // todos lado a lado em cima da plataforma (eu no meio)
    const pl = window.MASM_ARTE.geoEntrada(window.MASM_ARTE.ctx(w, h)).plataforma;
    n = Math.max(1, n); const slot = pl.w / n, escala = Math.floor(Math.min(slot * 0.85, h * 0.1, 120));
    const ordem = Array.from({ length: n }, (_, s) => s).sort((a, b) => Math.abs(a + 0.5 - n / 2) - Math.abs(b + 0.5 - n / 2) || a - b);
    return ordem.map(s => ({ x: Math.round(pl.x + slot * (s + 0.5)), y: pl.y, escala }));
  }
  const suave = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  function desenhaToupE(g, j, x, pe, alt, alfa, pula) {
    const s = bichoJ(j); if (!s) return; const k = alt / s.height, w = Math.round(s.width * k);
    g.globalAlpha = alfa; g.fillStyle = "rgba(0,0,0,.3)"; g.fillRect(Math.round(x - w * 0.35), Math.round(pe - P), Math.round(w * 0.7), 2 * P);
    g.drawImage(s, Math.round(x - w / 2), Math.round(pe - alt - (pula || 0)), w, Math.round(alt)); g.globalAlpha = 1;
  }
  // floresta: f = progresso da entrada (null = parada, pra quem assiste)
  function floresta(g, agora, f, jog) {
    const E = arteEntrada(), pt = E.portao, tr = E.trilha, t = OP.reduz ? 0 : agora / 1000, cam = f == null ? 0 : Math.min(1, f / 0.45);
    g.imageSmoothingEnabled = false; g.drawImage(E.ceu, 0, 0);
    E.nuvens.forEach((c, i) => { const vel = W * (0.012 + i * 0.006), x = ((t * vel + i * W * 0.45) % (W + c.width)) - c.width; g.drawImage(c, Math.round(x), Math.round(H * (0.06 + i * 0.07))); });
    g.drawImage(E.longe, -Math.round((E.longe.width - W) * (0.5 + cam * 0.2)), 0);
    g.drawImage(E.meio, -Math.round((E.meio.width - W) / 2), 0);
    const sobe = f == null ? 0 : Math.max(0, Math.min(1, (f - 0.3) / 0.15));
    window.MASM_ARTE.grade(g, E.A, pt, sobe);
    if (jog && jog.length && f != null) {
      const n = jog.length, alt = Math.round(Math.min(H * 0.075, pt.h * 0.45, (W * 0.8 / n) / 0.95)), esp = alt * 0.95, gx = pt.x + pt.w / 2;
      const ordem = Array.from({ length: n }, (_, k) => k).sort((a, b) => Math.abs(a + 0.5 - n / 2) - Math.abs(b + 0.5 - n / 2) || a - b);   // eu no meio
      jog.forEach((j, i) => { const alvoX = gx + (ordem[i] - (n - 1) / 2) * esp;
        const ord = n - 1 - ordem[i], chega = Math.max(0, Math.min(1, (f - ord * 0.012) / 0.3)), x0 = -alt - ord * esp * 1.3;
        let x = x0 + (alvoX - x0) * suave(chega), pe = tr.y, a = alt, alfa = 1, pula = chega < 1 ? Math.abs(Math.sin(t * 9 + i)) * alt * 0.18 : 0;
        const entra = Math.max(0, Math.min(1, (f - 0.45 - i * 0.008) / 0.1));
        if (entra > 0) { x = alvoX + (gx - alvoX) * entra; pe = tr.y + (pt.y + pt.h - tr.y) * entra; a = alt * (1 - 0.4 * entra); alfa = entra > 0.7 ? (1 - entra) / 0.3 : 1; pula = Math.abs(Math.sin(t * 9 + i)) * alt * 0.1; }
        desenhaToupE(g, j, x, pe, a, alfa, pula); });
    }
    g.drawImage(E.perto, -Math.round((E.perto.width - W) * (0.5 - cam * 0.3)), 0);
    // folhas caindo
    if (!OP.reduz) for (let i = 0; i < 8; i++) { const x = ((sorte(i, 91) * W + t * W * 0.03 * (1 + i % 3)) % W), y = ((sorte(i, 92) * H + t * H * 0.05 * (1 + i % 2)) % (H * 0.8)); R(g, x + Math.sin(t * 2 + i) * 6 * P, y, 2 * P, P, i % 2 ? "#e0a040" : "#8cc060"); }
  }
  let ESC_E = null;
  // elevador: desc = 0..1 (quanto já desceu), esc = escuridão 0..1
  function elevador(g, agora, desc, esc, jog) {
    const E = arteEntrada(), pl = E.plataforma, oy = Math.round(desc * (E.poco.height - H)), t = OP.reduz ? 0 : agora / 1000;
    g.imageSmoothingEnabled = false; g.drawImage(E.poco, 0, -oy);
    window.MASM_ARTE.plataforma(g, E.A, pl, desc * 40);
    const L = lugaresElevador(W, H, jog.length);
    jog.forEach((j, i) => desenhaToupE(g, j, L[i].x, L[i].y + Math.round(Math.sin(t * 20 + i) * P * 0.5), L[i].escala, 1, 0));
    // escuro com a luz do lampião
    if (!ESC_E || ESC_E.width !== Math.round(W / 2)) ESC_E = (() => { const c = document.createElement("canvas"); c.width = Math.round(W / 2); c.height = Math.round(H / 2); return c; })();
    const l = ESC_E.getContext("2d"); l.globalCompositeOperation = "source-over"; l.clearRect(0, 0, ESC_E.width, ESC_E.height); l.fillStyle = `rgba(4,3,8,${Math.min(0.92, esc)})`; l.fillRect(0, 0, ESC_E.width, ESC_E.height);
    l.globalCompositeOperation = "destination-out"; const lx = (pl.x + pl.w / 2) / 2, ly = (pl.y - 3 * P) / 2, r = Math.max(W, H) * 0.32 / 2 * (OP.reduz ? 1 : 1 + 0.04 * Math.sin(agora / 90));
    [[1, 0.25], [0.7, 0.3], [0.45, 0.4]].forEach(([k, a]) => { l.fillStyle = `rgba(0,0,0,${a})`; for (let y = -r * k; y <= r * k; y++) { const m = r * k * 1.3 * Math.sqrt(Math.max(0, 1 - (y / (r * k)) ** 2)); l.fillRect(Math.round(lx - m), Math.round(ly + y), Math.round(2 * m), 1); } });
    g.drawImage(ESC_E, 0, 0, W, H);
  }
  const ENTRA_JOG = lista => (lista || []).filter(j => j && j.vivo !== false).map(j => ({ u: j.u, eu: !!j.eu, bicho: j.bicho, ap: j.ap }));
  function entrada(a, b) {
    const temLista = Array.isArray(a), ms = temLista ? b : a;
    const jog = temLista ? ENTRA_JOG(a) : J ? ENTRA_JOG(J.jog) : [{ u: "eu", eu: true }];
    ESCOLHA = null; FECHADO = false; CENA.tipo = "entrada"; J = null; largura(false);
    if (CF) { const g = CF.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, W, H); }
    // 28/12 (pedido do Mateus): a entrada nova é a QUEDA (masmorra-queda.js). O tempo é o mesmo; se ela não existir ou der erro, entra o castelo de sempre.
    let QUEDA = null; try { const Q = window.MASM_QUEDA; if (Q && Q.on) QUEDA = Q.comeca({ W, H, P, ms: DUR(ms || 5000), reduz: OP.reduz, tr: OP.tr, jog: jog.map(j => ({ s: bichoJ(j), eu: j.eu })) }); } catch (e) { console.error("[masmorra] queda", e); QUEDA = null; }
    const quadro = (g, f) => {
      const agora = performance.now();
      if (QUEDA) { try { QUEDA.quadro(g, f, agora); return; } catch (e) { console.error("[masmorra] queda", e); try { QUEDA.fim(); } catch (e2) {} QUEDA = null; } }
      if (f < 0.58) { floresta(g, agora, f, jog); if (f > 0.52) { g.fillStyle = `rgba(0,0,0,${Math.min(1, (f - 0.52) / 0.06)})`; g.fillRect(0, 0, W, H); } return; }
      const fe = (f - 0.58) / 0.42; elevador(g, agora, suave(fe), 0.2 + 0.6 * fe, jog);
      const pr = fe < 0.1 ? 1 - fe / 0.1 : fe > 0.86 ? (fe - 0.86) / 0.14 : 0; if (pr > 0) { g.fillStyle = `rgba(0,0,0,${Math.min(1, pr)})`; g.fillRect(0, 0, W, H); }
    };
    const prom = anima(ms || 5000, quadro); if (CA) try { quadro(CA.getContext("2d"), 0); } catch (e) { console.error("[masmorra]", e); }   // 1º quadro já, sem piscar
    prom.then(() => { try { if (QUEDA) QUEDA.fim(); } catch (e) {} });
    return prom;
  }
  function desce(ms, lista) {   // lista = quem desce, quando ainda não tem andar nenhum montado
    const jog = lista ? ENTRA_JOG(lista) : J ? ENTRA_JOG(J.jog) : [{ u: "eu", eu: true }]; ESCOLHA = null; CENA.tipo = "desce"; largura(false);
    return anima(ms || 1500, (g, f) => { elevador(g, performance.now(), 0.35 + 0.5 * suave(f), 0.75, jog);
      const pr = f < 0.15 ? 1 - f / 0.15 : f > 0.85 ? (f - 0.85) / 0.15 : 0; if (pr > 0) { g.fillStyle = `rgba(0,0,0,${Math.min(1, pr)})`; g.fillRect(0, 0, W, H); } });
  }

  // QUEM SÓ ASSISTE: o castelo por fora, parado
  function assistir() { ESCOLHA = null; FECHADO = false; J = null; if (ANIM) terminaAnim(); CENA.tipo = "floresta"; largura(false);   // 07/12: a floresta com o portão, parada
    if (CF) { const g = CF.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, W, H); } FADE_IN = performance.now();
    if (CA) try { floresta(CA.getContext("2d"), performance.now(), null, null); } catch (e) { console.error("[masmorra]", e); } liga(); }

  // o monta liga clique/teclas uma vez só
  /* =============== MASMORRA 2: TODO MUNDO NO MESMO ANDAR (07/12) ===============
     A sala vem do masmorra-arte.js (fundo, meio, frente) e ganha vida com o masmorra-vida.js (luz, névoa, reações).
     As toupeiras ficam lado a lado, mesmo tamanho; a minha fica no meio, com nome dourado e setinha em cima.
     andar() monta a sala; estado() leva cada toupeira pra porta que pegou; evento() mostra balão (acerto, dano, -2 s);
     passa() abre as portas e cada uma entra na sua. */
  // fila: posição de cada jogador (0 = eu, no meio). Plaquinha do nome embaixo; com muita gente, as plaquinhas alternam em 2 linhas.
  function fila(w, h, L, n) {
    const ini = L.deita ? L.deita + 4 : MARGEM, slot = (w - 2 * ini) / n, base = L.portas[0].y + L.portas[0].h + 6, fundo = L.deita ? h - 6 : h - FAIXA_RESPOSTA - 2;
    const ph = Math.max(13, Math.round(Math.min(w, h) * 0.022)), umaLinha = slot - 4 >= 56, linhas = umaLinha ? 1 : 2;
    const pw = Math.floor(Math.min(90, umaLinha ? slot - 4 : 2 * slot - 4, 2 * (MARGEM + slot / 2) - 4));
    const livre = fundo - (linhas * ph + (linhas - 1) * 2 + 2) - base;
    const escala = Math.floor(Math.max(16, Math.min(slot * 0.9, livre / 1.25, h * 0.16, 150)));
    const y = Math.round(base + escala * 1.25 + Math.max(0, livre - escala * 1.25) * 0.5);
    const ordem = Array.from({ length: n }, (_, s) => s).sort((a, b) => Math.abs(a + 0.5 - n / 2) - Math.abs(b + 0.5 - n / 2) || a - b);
    return ordem.map(s => { const x = Math.round(ini + slot * (s + 0.5)), lin = umaLinha ? 0 : s % 2;
      return { x, y, escala, placa: { x: Math.round(Math.max(L.deita || 2, Math.min(w - (L.deita || 2) - pw, x - pw / 2))), y: y + 2 + lin * (ph + 2), w: pw, h: ph } }; });
  }

  let J = null;   // o andar de agora
  const BALAO_MS = 1500, LOTA_MS = 600;
  let RESERVA = {};
  // bicho de cada jogador: o canvas que veio, ou o do jogo (bichoDe), ou uma toupeira simples colorida (sem o jogo)
  function bichoJ(j) {
    if (j.sprite !== undefined) return j.sprite;
    let s = null;
    try { s = (j.bicho && j.bicho.width) ? j.bicho : OP.bichoDe ? OP.bichoDe(j.ap || null, j.u) : (j.eu ? desenhoBicho() : null); } catch (e) { s = null; }
    if (!s || !s.width) { const h = Math.floor(sorte(String(j.u).length * 7 + String(j.u).charCodeAt(0), 3) * 6), cor = ["#7a5634", "#6b4a8a", "#3a6a8a", "#8a3a3a", "#4f7a2f", "#8a7a2a"][h];
      s = RESERVA[cor] || (RESERVA[cor] = (() => { const c = document.createElement("canvas"); c.width = 48; c.height = 40; mapa(c.getContext("2d"), TOUP_VELHA, 0, 0, 4, { ...PAL_TOUPM, m: cor }); return c; })()); }
    return (j.sprite = s);
  }
  function pintada(s, cor, a) {   // a toupeira na cor do golpe do chefão (pedra, molhada, chamuscada...)
    const c = pintada.c || (pintada.c = document.createElement("canvas")); c.width = s.width; c.height = s.height; const g = c.getContext("2d"); g.drawImage(s, 0, 0); g.globalCompositeOperation = "source-atop"; if (a > 0.9) { g.globalCompositeOperation = "saturation"; g.fillStyle = "#808080"; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = "destination-in"; g.drawImage(s, 0, 0); g.globalCompositeOperation = "source-atop"; a = 0.34; }
    g.globalAlpha = a; g.fillStyle = cor; g.fillRect(0, 0, c.width, c.height); return c;
  }
  function tingido(s) {   // a mesma toupeira, vermelha (dano)
    if (s._verm) return s._verm; const c = document.createElement("canvas"); c.width = s.width; c.height = s.height; const g = c.getContext("2d");
    g.drawImage(s, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(255,40,40,.65)"; g.fillRect(0, 0, c.width, c.height); return (s._verm = c);
  }
  function montaJ() {   // (re)desenha a sala na tela de agora e põe cada um no seu lugar
    largura(!!(J.chefe && J.chefe.mesa) && deitada());
    const A = window.MASM_ARTE.ctx(W, H), lay = layout(W, H, J.jog.length, DEITA);
    const lugar = J.chefe && J.chefe.mesa && window.MASM_LUGAR ? window.MASM_LUGAR.cenario(A, lay, window.MASM_CHEFE.doAndar(J.andar, J.chefe.tipo).id) : null;   // 24/12 (pedido dele): cada chefão luta no lugar dele
    J.mar = !!lugar && ["ness", "kraken", "iara"].includes(window.MASM_CHEFE.doAndar(J.andar, J.chefe.tipo).id);   // no mar do Leviatã e do Kraken e no rio da Iara a turma luta de barco
    J.A = A; J.lay = lay; J.C = lugar || window.MASM_ARTE.cenario(A, lay, J.sala, J.andar, { cores: OP.cores, tr: OP.tr, extras: OP.extras, soMeio: !!(J.chefe && J.chefe.mesa) });
    J.V = window.MASM_VIDA && !lugar ? window.MASM_VIDA.cria(A, J.C, J.sala, OP.reduz) : null;
    if (J.chefe && J.chefe.mesa) { lay.desce = Math.round(lay.fila[0].escala * 0.2); lay.fila.forEach(f => { f.escala = Math.min(f.escala, Math.max(56, Math.round(f.escala * 0.78))); }); }   // a turma um pouco menor, pro tamanho dos chefões aparecer
    if (DEITA) lay.roda = Math.round(lay.fila[0].y - lay.fila[0].escala * 0.95); else if (J.chefe && J.chefe.mesa && W > H) abreRoda(lay);
    J.jog.forEach((j, i) => { const f = lay.fila[i]; j.casa = f; j.escala = j.vivo ? f.escala : Math.round(f.escala * 0.55); j.y = j.vivo ? f.y : Math.round(f.y - f.escala * 0.35); if (j.x == null) j.x = f.x; });
    if (J.mar) { const X = lay.fila.map(f => f.x).sort((a, b) => a - b), vao = Math.min(W, ...X.slice(1).map((x, i) => x - X[i])); J.jog.forEach(j => { j.barco = Math.round(Math.min(j.escala * 0.8, vao * 0.49)); }); lay.fila.forEach(f => { f.placa.y += Math.round(f.escala * 0.12) + P; }); }
    if (CF) { const g = CF.getContext("2d"); g.fillStyle = "#07050a"; g.fillRect(0, 0, W, H); }
    arruma(); if (J.larg && J.larg !== W) J.jog.forEach(j => { j.x = j.alvo; }); J.larg = W;   // virou o celular no meio da luta: cada um já aparece no lugar novo
  }
  // Masmorra só de chefões, tela deitada: metade da turma de cada lado e o chefão no meio, bem maior (eu fico do lado esquerdo, o mais perto dele)
  function abreRoda(lay) {
    const F = lay.fila, n = F.length, vao = ladoLivre() ? Math.min(W * 0.42, H * 0.72) : Math.min(W * 0.34, H * 0.62), lado = (W - vao) / 2 - MARGEM, porLado = Math.ceil(n / 2), slot = Math.min(lado / porLado, 190);
    lay.roda = F[0].y + (ladoLivre() ? Math.round(H * 0.015) : 0); F.forEach((f, i) => { const esq = i % 2 === 0, k = i >> 1, x = Math.round(W / 2 + (esq ? -1 : 1) * (vao / 2 + slot * (k + 0.5)));
      f.escala = Math.round(Math.min(f.escala, slot * 0.9)); f.placa = { ...f.placa, w: Math.round(Math.min(90, slot - 4)) }; f.placa.x = Math.round(x - f.placa.w / 2); f.placa.y = f.y + 2; f.x = x; });
  }
  // quem pegou a mesma porta fica agrupado na frente dela; quem não pegou fica no seu lugar
  function arruma() {
    J.jog.forEach(j => { j.alvo = j.casa.x; });
    [0, 1, 2].forEach(i => { const p = J.lay.portas[i], m = J.jog.filter(j => j.vivo && (j.porta === i || (j.porta == null && j.pedido === i)));
      const esp = Math.min(m.length ? m[0].casa.escala * 0.92 : 0, p.w * 1.3 / Math.max(1, m.length - 1 || 1));
      m.forEach((j, k) => { j.alvo = Math.round(p.x + p.w / 2 + (k - (m.length - 1) / 2) * esp); }); });
  }
  function andar(o) {
    if (ANIM) terminaAnim();
    const lista = (o.jogadores || []).slice().sort((a, b) => (b.eu ? 1 : 0) - (a.eu ? 1 : 0));
    J = { sala: o.sala || "armaduras", andar: o.andar || 1, vagas: o.vagas || 1, fim: o.fimEscolha || 0, ini: performance.now(),
      jog: lista.map(j => ({ u: j.u, nome: String(j.nome || "").slice(0, 8), eu: !!j.eu, vivo: j.vivo !== false, bicho: j.bicho, ap: j.ap, porta: null, pedido: null, balao: null })),
      portas: ["fechada", "fechada", "fechada"], portaT: [0, 0, 0], livres: [o.vagas || 1, o.vagas || 1, o.vagas || 1], cam: 0, antes: 0, passa: null };
    if ("vidas" in o) { VIDAS.n = o.vidas; VIDAS.max = Math.max(o.vidasMax || 0, o.vidas); VIDAS.inf = !!o.inf; } VIDAS.cortando = null;
    SALA_ATUAL = J.sala; FECHADO = false; CENA.tipo = "juntos"; CENA.sala = J.sala; CENA.andar = J.andar;
    if (o.chefe) { J.chefe = { ...o.chefe, hp: o.chefe.hp ?? o.chefe.max, visto: o.chefe.hp ?? o.chefe.max, topo: 0, alvo: 0, perto: 0, tiros: [], golpe: 0, fim: 0, win: false, t0: performance.now() }; J.portas = o.chefe.mesa ? ["", "lotada", ""] : ["lotada", "lotada", "lotada"]; J.fim = 0; }   // CHEFÃO: portas trancadas até a luta acabar
    montaJ();
    const eu = J.jog.find(j => j.eu);
    if (J.chefe) { ESCOLHA = null; FADE_IN = performance.now(); liga(); return J.sala; }
    ESCOLHA = { cb: i => { if (!J || performance.now() > J.fim) return false; let r = true; try { r = o.aoEscolher ? o.aoEscolher(i) : true; } catch (e) { console.error("[masmorra]", e); r = false; }
      if (r !== false && eu) { eu.pedido = i; arruma(); } return r; }, usada: false };
    FADE_IN = performance.now(); liga(); return J.sala;
  }
  function estado(e) {
    if (!J || !e) return; const o = e.o || {}, cheias = e.cheias || [], agora = performance.now();
    J.jog.forEach(j => {
      if (o[j.u] != null) { j.porta = o[j.u]; j.pedido = null; return; }
      j.porta = null;
      if (j.eu && j.pedido != null && cheias[j.pedido]) { j.pedido = null; balao(j, textoLotou(), "#ff5a36"); if (ESCOLHA && agora <= J.fim) ESCOLHA.usada = false; }
    });
    [0, 1, 2].forEach(i => { if (cheias[i] && J.portas[i] === "fechada") { J.portas[i] = "lotando"; J.portaT[i] = agora; } else if (!cheias[i]) J.portas[i] = "fechada"; });
    if (e.livres) J.livres = e.livres.slice(0, 3);
    arruma();
  }
  const textoLotou = () => { try { const t = OP.tr && OP.tr("mLotou"); return t && t !== "mLotou" ? t : "LOTOU!"; } catch (e) { return "LOTOU!"; } };   // PT/EN pelo jogo
  function balao(j, txt, cor) { j.balao = txt; j.balaoCor = cor; j.balaoT = performance.now(); }
  function evento(u, tipo, d) {
    if (!J) return; const j = J.jog.find(x => x.u === u); if (!j) return; d = d || {};
    if (tipo === "acerto") balao(j, String(d.txt || "✓"), d.cor || "#86c24f");
    else if (tipo === "penal") ;   // -2 s: sem balão na cabeça (pedido dele, 07/12); o tempo menor aparece só na pergunta
    else if (tipo === "dano") { const n = Math.max(1, (d.antes || 0) - (d.depois || 0)); balao(j, "-" + n, "#ff4d6d"); j.dano = true; j.golpe = performance.now();
      if (j.eu && !VIDAS.inf && d.depois != null) { VIDAS.cortando = { de: Math.min(d.antes, VIDAS.max), ate: Math.max(0, d.depois), t0: performance.now() }; VIDAS.n = d.depois; } }
  }
  // ACERTARAM / passaram: as portas de quem foi abrem (com o brilho da raridade), cada um entra na sua, e escurece
  function passa(m) {
    if (!J) return Promise.resolve(); ESCOLHA = null; m = m || {};
    const abrem = [null, null, null]; J.jog.forEach(j => { const r = m[j.u]; if (!r || r.k == null) return; j.entra = r.k; if (abrem[r.k] == null || (r.cor && !abrem[r.k])) abrem[r.k] = r.cor || ""; });
    J.passa = { abrem };
    return anima(1500, (g, f) => quadroJuntos(g, performance.now(), f));
  }

  /* ----- CHEFÃO (23/12): o desenho vem do masmorra-chefe.js. Ele fica na frente das portas; cada golpe é uma pedra que voa de quem respondeu. ----- */
  const chefeTopo = y => { if (J && J.chefe) { if (!J.chefe.topo) J.chefe.topo = y; J.chefe.alvo = y; } };   // onde a pergunta termina: a barra de vida começa ali embaixo
  const chefeVida = hp => { if (J && J.chefe) J.chefe.hp = Math.max(0, hp); };
  // a marca da mira em volta da toupeira: quatro cantos vermelhos que fecham nela; defendida = azul, com um escudinho
  const ESCUDINHO = ["kkkkkkk", "kabbbck", "kabbbck", "kabbbck", ".kbbck.", "..kkk.."], COR_ESC = { k: "#0c1a28", a: "#d4f2ff", b: "#6fd0ff", c: "#2f7fc4" };
  function marcaMira(g, j, ok, t) {
    const e = Math.min(1, t / 380), r = j.escala * (0.6 + (OP.reduz ? 0 : (1 - e) * 0.9 + (ok ? 0 : Math.sin(t / 170) * 0.035))), l = Math.max(3 * P, r * 0.42), x = j.x, y = j.y - j.escala * 0.48, cor = ok ? "#6fd0ff" : "#ff4a3a", q = v => Math.round(v / P) * P;
    g.save(); g.globalAlpha = Math.min(1, t / 160);
    [["#14060a", P], [cor, 0]].forEach(([c, b]) => { g.fillStyle = c; [-1, 1].forEach(a => [-1, 1].forEach(d => { const cx = q(x + a * r), cy = q(y + d * r); g.fillRect((a > 0 ? cx - q(l) : cx) - b, cy - P - b, q(l) + 2 * b, 2 * P + 2 * b); g.fillRect(cx - P - b, (d > 0 ? cy - q(l) : cy) - b, 2 * P + 2 * b, q(l) + 2 * b); })); });
    if (ok) { const s = Math.max(P, Math.round(j.escala / 26 / P) * P), ex = q(x + r - 4 * s), ey = q(y - r - 3 * s); ESCUDINHO.forEach((L, v) => [...L].forEach((ch, u) => { if (COR_ESC[ch]) { g.fillStyle = COR_ESC[ch]; g.fillRect(ex + u * s, ey + v * s, s, s); } })); }
    g.restore();
  }
  const chefeRodada = dur => { if (J && J.chefe) { J.chefe.r0 = performance.now(); J.chefe.dur = dur; } };   // rodada nova: ele recua e volta a chegar perto
  // alvos = [{ u, def }] de quem apanha (def = o escudo segurou). Devolve em quantos ms o golpe chega neles (0 = o bote de sempre)
  const chefeAtaca = alvos => { if (!J || !J.chefe) return 0; const c = J.chefe, id = window.MASM_CHEFE.doAndar(J.andar, c.tipo).id, K = window.MASM_GOLPE;
    if (!K || !c.mesa || !alvos || !K.tem(id)) { c.ataque = performance.now(); return 0; } const pula = OP.reduz ? K.IMPACTO : 0;
    c.gp = { id, t0: performance.now() - pula, alvos: alvos.map(a => ({ j: J.jog.find(x => x.u === a.u), def: !!a.def })).filter(a => a.j) }; return K.IMPACTO - pula; };
  /* A SEGUNDA FASE DOS DEUSES (28/12, masmorra-ira.js). c.ira = { t0, de, nome }: quando começou a virada, e os dois textos da faixa. chefeVira = a cena da virada; chefeIra = já está furioso (quem entrou agora na sala, ou com "menos animação") */
  const idChefe = () => window.MASM_CHEFE.doAndar(J.andar, J.chefe.tipo).id, temIra = () => !!(J && J.chefe && window.MASM_IRA && divino() && window.MASM_IRA.tem(idChefe()));
  const chefeIra = () => { if (temIra() && !J.chefe.ira) J.chefe.ira = { t0: -1e9 }; };
  const chefeVira = (de, nome) => { if (temIra() && !J.chefe.ira) { J.chefe.ira = { t0: performance.now() - (OP.reduz ? window.MASM_IRA.TROCA : 0), de, nome }; J.chefe.sinal = null; } };
  const irado = (c, agora) => !!c.ira && agora - c.ira.t0 >= window.MASM_IRA.TROCA, virando = (c, agora) => { const f = c.ira ? agora - c.ira.t0 : -1; return f >= 0 && f < window.MASM_IRA.VIRA ? f : -1; };
  const golpeAgora = agora => { const p = J && J.chefe && J.chefe.gp; return p && agora - p.t0 < window.MASM_GOLPE.DUR ? p : null; };
  // em quem o chefão mira nesta rodada: L = [{ u, ok }] (ok = já tem a carta que segura o golpe), ou null pra tirar a marca
  const chefeMira = L => { if (!J || !J.chefe) return; const c = J.chefe, k = (L || []).map(x => x.u).join(), velho = c.mira; c.mira = k ? { k, L, t0: velho && velho.k === k ? velho.t0 : performance.now() } : null; };
  const chefeDiz = (u, txt, cor) => { const j = J && J.jog.find(x => x.u === u); if (j) balao(j, String(txt).length > 14 ? String(txt).slice(0, 13) + "…" : String(txt), cor); };
  function chefeGolpe(u, dano, txt, cor) {
    if (!J || !J.chefe) return; const j = J.jog.find(x => x.u === u); if (!j) return;
    if (txt) chefeDiz(u, txt, cor); J.chefe.tiros.push({ j, dano, cor, t0: performance.now() });
  }
  const chefeCai = () => { if (J && J.chefe && !J.chefe.fim) { J.chefe.fim = performance.now(); J.chefe.win = true; J.chefe.hp = 0; } };   // cai logo depois do golpe final; o resto (quem volta à vida) espera o chefeFim
  function chefeFim(win) { if (J && J.chefe && !J.chefe.acabou) { J.chefe.acabou = true; if (!J.chefe.fim) { J.chefe.fim = performance.now(); J.chefe.win = !!win; } if (win) { J.chefe.hp = 0; J.jog.forEach(j => { if (!j.vivo) { j.vivo = true; j.escala = j.casa.escala; j.y = j.casa.y; balao(j, "+1", "#86c24f"); } }); } } }
  const ladoLivre = () => W >= 1060 && H >= 580 && W >= H * 1.5;   // computador: cabe a pergunta de um lado e o chefão no meio (js/masmorra-mesa.js)
  // 28/12: os deuses com presença própria (masmorra-divino.js) são muito maiores que os monstros, pairam e têm chegada, ataque e despedida de tela cheia
  const divino = id => { const D = window.MASM_DIVINO; return D && J && J.chefe && J.chefe.mesa && D.tem(id || window.MASM_CHEFE.doAndar(J.andar, J.chefe.tipo).id) ? D : null; };
  function chefeCaixa() {
    const p = J.lay.portas, base = J.lay.roda || p[0].y + p[0].h + 3 * P + (J.lay.desce || 0), topo = Math.max(J.lay.bandeira.y + J.lay.bandeira.h, J.chefe.topo) + 6, fs = DEITA ? 14 : Math.max(13, Math.min(17, Math.round(W * 0.026)));
    const barra = { x: 0, y: topo + fs + 5, w: Math.round(DEITA ? Math.min(420, 2 * (WT * (1 - DEITA_MEIO) - 62)) : Math.min(W * 0.72, 420)), h: Math.max(10, fs - 2) }; barra.x = Math.round((W - barra.w) / 2);
    const vao = Math.max(60, Math.min(base - (barra.y + barra.h + 8), W * (J.chefe.mesa ? 0.8 : 0.74), H * (J.lay.roda ? (ladoLivre() || DEITA ? 0.68 : 0.5) : 0.44)));   // o espaço todo é do chefão mais alto; os outros ficam na mesma escala (24/12, pedido dele). Na versão com portas o espaço é pouco, e cada um ocupa tudo
    if (divino()) { barra.y = topo + 6; barra.h = fs + 5; const i = window.MASM_CHEFE.imagens(J.andar, J.chefe.tipo).img, chao = base + (DEITA ? 6 : ladoLivre() ? H * 0.02 : H * 0.018), alt = Math.min(chao - (barra.y + barra.h) + (ladoLivre() ? 4 : 10), W * (ladoLivre() ? 0.62 : 0.98) * i.height / i.width); return { base: chao, topo, fs, barra, vao: alt, alt, x: W / 2 }; }
    return { base, topo, fs, barra, vao, alt: vao * (J.chefe.mesa ? window.MASM_CHEFE.imagens(J.andar, J.chefe.tipo).porte : 1), x: W / 2 };
  }
  // 24/12 (pedido dele: monstro de lenda, sem clima de demônio): a sala fica só um pouco mais escura, aparece a sombra dele, e aí ele urra e se mostra.
  // Durante a luta ele chega mais perto conforme o tempo acaba, e urra de vez em quando. Com "menos animação" ele só aparece, sem tremer nem avançar.
  const URRO = 750;
  // 24/12 (pedido dele): cada chefão chega e cai do seu jeito (masmorra-atos.js). null = agora ele está lutando, ou é o jeito simples
  const atoAgora = (c, id, agora) => { const K = divino(id) || window.MASM_ATO; if (!K || !c.mesa || OP.reduz || !K.tem(id)) return null; if (c.fim) return c.win ? { ato: "cai", f: agora - c.fim } : null; const f = agora - (c.volta || c.t0); return f < K.ENTRA ? { ato: "entra", f } : null; };
  const chefeVolta = () => { if (J && J.chefe && !J.chefe.fim) J.chefe.volta = performance.now(); };   // quem levanta de novo (Corpo-seco, Fênix) repete a entrada dele
  // o GELO do caça-níqueis: cristais prendendo os pés do chefão na 1ª rodada; crescem depois que ele chega e se desmancham quando ela acaba
  let cristais = null;
  function chefeGelo(sim) { const c = J && J.chefe; if (!c) return; if (sim) c.gelo = c.gelo || { t0: performance.now() + (window.MASM_ATO && !OP.reduz ? Math.max(0, (divino() || window.MASM_ATO).ENTRA - (performance.now() - c.t0)) : 0) }; else if (c.gelo && !c.gelo.fim) c.gelo.fim = performance.now(); }
  function desenhaGelo(g, c, x, y, w, agora) {
    if (!cristais) { cristais = document.createElement("canvas"); cristais.width = 96; cristais.height = 34; const k = cristais.getContext("2d");
      [[12, 15, 5, -3], [84, 17, 5, 4], [27, 27, 7, -4], [70, 30, 7, 5], [41, 18, 6, -1], [57, 20, 6, 2], [4, 8, 4, -2], [92, 9, 4, 2], [19, 11, 5, 1], [49, 11, 6, 0], [78, 12, 5, -1], [34, 10, 5, 1], [64, 10, 5, -1]].forEach(([cx, h, m, torto]) => { for (let i = 0; i <= h; i++) { const q = i / h, l = q < 0.35 ? m * (q / 0.35) : m * (1 - (q - 0.35) * 0.2), X = Math.round(cx + torto * (1 - q)), Y = 34 - h + i - 1, L = Math.max(1, Math.round(l));
        k.fillStyle = "#123a5e"; k.fillRect(X - L - 1, Y, L * 2 + 2, 1); k.fillStyle = "#d9f4ff"; k.fillRect(X - L, Y, L, 1); k.fillStyle = "#7cc4f2"; k.fillRect(X, Y, L, 1); k.fillStyle = "#ffffff"; k.fillRect(X - L, Y, 1, 1); k.fillStyle = "#4c93cc"; k.fillRect(X + L - 1, Y, 1, 1); if (i % 7 === 4) { k.fillStyle = "#b4e4ff"; k.fillRect(X, Y, Math.max(1, L - 2), 1); } } }); }
    const e = c.gelo, f = Math.max(0, Math.min(1, (agora - e.t0) / 260)) * (e.fim ? Math.max(0, 1 - (agora - e.fim) / 300) : 1); if (!f) return; const lw = Math.round(Math.max(w * 0.9, 24 * P)), lh = Math.round(lw * 34 / 96 * f), y0 = Math.round(y + 2 * P), suave = g.imageSmoothingEnabled;
    g.imageSmoothingEnabled = false; g.globalAlpha = 0.92; g.drawImage(cristais, Math.round(x - lw / 2), y0 - lh, lw, lh); g.imageSmoothingEnabled = suave;
    if (!OP.reduz) for (let i = 0; i < 7; i++) { const q = (agora / 1500 + i * 0.37) % 1; g.globalAlpha = (1 - q) * f; g.fillStyle = "#e6f7ff"; g.fillRect(Math.round(x + (sorte(i, 91) - 0.5) * lw), Math.round(y0 - lh * (0.3 + q)), P, P); } g.globalAlpha = 1;
  }
  // 28/12: o que aparece no chefão por causa do poder dele (js/masmorra-mesa.js, mesaSinal): sono (Cérbero), letra (Golem), sol e lua (Quetzalcóatl), costas (a casa da Baba Yaga) e tercos (os cortes na barra de vida da Hidra)
  const chefeSinal = x => { if (!J || !J.chefe) return; const c = J.chefe; if (c.sinal && c.sinal.k === "costas" && !x) c.virou = performance.now(); if (x && x.k === "lua" && !(c.sinal && c.sinal.k === "lua")) c.noite = performance.now(); if (!!(x && x.k === "mergulho") !== !!(c.sinal && c.sinal.k === "mergulho")) c.mergulhou = performance.now(); c.sinal = x; };
  const chefeUrra = () => { if (J && J.chefe) J.chefe.grito = performance.now(); };   // a Banshee, no meio da rodada
  function desenhaAstro(g, lua, x, y, r) {   // o disco do sol ou a lua, atrás do chefão, em pixel
    const p = Math.max(2, Math.round(r / 26)); for (let v = -44; v <= 44; v++) for (let u = -44; u <= 44; u++) { const d = Math.hypot(u, v), a = Math.atan2(v, u); let cor = null;
      if (lua) { if (d < 26) { const s = Math.hypot(u - 10, v + 5) < 22, m = Math.hypot(u + 12, v - 8) < 4 || Math.hypot(u + 18, v + 6) < 3 || Math.hypot(u + 5, v - 18) < 3; cor = s ? "#2a3560" : d > 24 ? "#8fa4d8" : m ? "#b8c6ea" : u + v < -12 ? "#ffffff" : "#dfe8ff"; } else if (d < 30 && (u + v) % 3 === 0) cor = "#6f86c8"; }
      else { const k = ((a / Math.PI * 8) % 2 + 2) % 2 - 1; if (d < 26) cor = d > 23 ? "#a8501c" : d > 20 ? "#ffd257" : d > 17 ? "#c8701c" : Math.hypot(u, v) < 7 ? "#ffe9a0" : ((a / Math.PI * 4) % 2 + 2) % 2 < 1 ? "#ffb03a" : "#f0902a"; else if (d < 42 && Math.abs(k) < (42 - d) / 20) cor = d < 32 ? "#ffd257" : "#ff9a3a"; }
      if (cor) { g.fillStyle = cor; g.fillRect(Math.round(x + u * p), Math.round(y + v * p), p, p); } }
  }
  const astros = {};   // o sol e a lua ficam guardados prontos (redesenhar 7 mil quadradinhos por quadro pesa no celular)
  function poeAstro(g, lua, x, y, r) { const k = (lua ? "l" : "s") + r; if (!astros[k]) { for (const i in astros) if (i[0] === k[0]) delete astros[i]; const c = astros[k] = document.createElement("canvas"); c.width = c.height = r * 4; desenhaAstro(c.getContext("2d"), lua, r * 2, r * 2, r); } g.drawImage(astros[k], Math.round(x - r * 2), Math.round(y - r * 2)); }
  // RÁ: o sol da rodada nasce de um lado, para no disco da cabeça dele no meio do tempo (é a hora de jogar) e se põe do outro
  function solDoRa(g, S, cx, by, bw, bh, agora) {
    const f = (agora - S.t0) / S.T, meio = (S.de + S.ate) / 2, alto = f >= S.de && f < S.ate, d = f - meio, L = (S.ate - S.de) / 2, lado = Math.min(bw * .5, W * .43), fora = Math.min(1, Math.max(0, (Math.abs(d) - L) / (d < 0 ? S.de : 1 - S.ate))), a = fora * 1.571;
    if (f <= 0 || f >= 1) return; const x = cx + Math.sign(d) * Math.sin(a) * lado, y = by + bh * (.128 + .5 * (1 - Math.cos(a))), r = bh * (alto ? .078 : .056), roda = (R, cor) => { g.fillStyle = cor; g.beginPath(); g.arc(x, y, R, 0, Math.PI * 2); g.fill(); };
    g.save(); g.globalAlpha = Math.min(1, f * 14, (1 - f) * 14); g.globalCompositeOperation = "lighter"; const R = r * (alto ? 5 : 2.6), h = g.createRadialGradient(x, y, 0, x, y, R); h.addColorStop(0, "rgba(255,200,90,.9)"); h.addColorStop(.4, `rgba(255,140,40,${alto ? .4 : .3})`); h.addColorStop(1, "rgba(255,120,20,0)"); g.fillStyle = h; g.fillRect(x - R, y - R, R * 2, R * 2); g.globalCompositeOperation = "source-over";
    if (alto) for (const [k, cor] of [[1, "#7a2404"], [.86, "#ffe27a"]]) for (let i = 0; i < 16; i++) { const q = i / 16 * Math.PI * 2 + (OP.reduz ? 0 : agora / 2600), l = r * (i % 2 ? 1.75 : 2.5) * (OP.reduz ? 1 : 1 + .08 * Math.sin(agora / 120 + i * 2)) * (.5 + k * .5), w = .13 * k; g.fillStyle = cor; g.beginPath(); g.moveTo(x + Math.cos(q - w) * r, y + Math.sin(q - w) * r); g.lineTo(x + Math.cos(q) * l, y + Math.sin(q) * l); g.lineTo(x + Math.cos(q + w) * r, y + Math.sin(q + w) * r); g.fill(); }
    roda(r * 1.16, "#7a2404"); roda(r, alto ? "#ffb42c" : "#ff7a1c"); roda(r * .8, alto ? "#ffec9c" : "#ffb43c"); roda(r * .5, alto ? "#ffffff" : "#ffe49a"); g.restore();
  }
  // a água onde o monstro mergulhou: rodelas de espuma que se abrem e bolhas subindo
  function espumaMergulho(g, x, y, w, f, agora) {
    const q = v => Math.round(v / P) * P; g.save(); g.globalCompositeOperation = "source-over";
    for (let i = 0; i < 4; i++) { const a = OP.reduz ? i / 4 : (agora / 2400 + i / 4) % 1, rx = w * (.16 + .42 * a), n = Math.max(20, Math.round(rx / P / .7)); g.globalAlpha = f * (1 - a) * .85; g.fillStyle = i % 2 ? "#cfe6e4" : "#f4ffff"; for (let j = 0; j < n; j++) { if ((j * 7 + i) % 5 === 0) continue; const t = j / n * Math.PI * 2; g.fillRect(q(x + Math.cos(t) * rx), q(y + Math.sin(t) * rx * .2), P * 2, P); } }
    [[-.24, .1], [.21, .05], [.49, .07]].forEach(([o, l], k) => { const m = Math.round(w * l / P); for (let j = -m; j <= m; j++) { const c = Math.sqrt(1 - (j / (m + 1)) ** 2), b = OP.reduz ? 0 : Math.sin(agora / 260 + j * .9 + k); g.globalAlpha = f; g.fillStyle = j % 3 ? "#eafcff" : "#9cc8cc"; g.fillRect(q(x + w * o + j * P), q(y + c * w * l * .28 + b * P * .6) - P, P * 1.2, P * 2); } });   // o colarinho de espuma no pescoço, no arpão e no rabo
    for (let i = 0; i < 12; i++) { const a = OP.reduz ? sorte(i, 5) : (agora / 1500 + sorte(i, 5)) % 1; g.globalAlpha = f * (1 - a) * .9; g.fillStyle = "#e8fbff"; const l = P * (1 + i % 3 * .5); g.fillRect(q(x + (sorte(i, 6) - .5) * w * .5), q(y - a * w * .08), l, l); }
    g.restore();
  }
  // o grito da Banshee: argolas que saem da boca e varrem a sala
  function ondasDoGrito(g, x, y, R, f) {
    g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 5; i++) { const a = f * 1.5 - i * .12; if (a <= 0 || a >= 1) continue; g.globalAlpha = (1 - a) * .6; g.strokeStyle = i % 2 ? "#7cffdc" : "#dffff6"; g.lineWidth = P * (1 + 3 * (1 - a)); g.beginPath(); g.ellipse(x, y, R * a, R * a * .72, 0, 0, Math.PI * 2); g.stroke(); } g.restore();
  }
  function desenhaSinal(g, S, bx, by, bw, bh, kk, agora) {
    if (S.k === "sono") for (let i = 0; i < 3; i++) { const f = OP.reduz ? .25 + i * .25 : (agora / 2600 + i / 3) % 1; g.globalAlpha = Math.min(1, f * 5) * (1 - f * f); texto(g, "Z", bx + bw * (.66 + f * .2) + Math.sin(f * 9 + i) * 5 * P, by + bh * (.2 - f * .24), Math.round(bh * (.07 + f * .07)), "#bfe0ff", true); }
    if (S.k === "zenite") solDoRa(g, S, bx + bw / 2, by, bw, bh, agora);
    if (S.k === "letra") { const x = bx + 107 * kk, y = by + 25 * kk, l = 8.4 * kk, v = OP.reduz ? 1 : .8 + .2 * Math.sin(agora / 260); g.globalAlpha = 1; g.fillStyle = "#2a1a08"; g.fillRect(Math.round(x - l), Math.round(y - l), Math.round(l * 2), Math.round(l * 2)); g.fillStyle = `rgba(255,${Math.round(190 * v + 20)},87,1)`; g.fillRect(Math.round(x - l + kk), Math.round(y - l + kk), Math.round(l * 2 - 2 * kk), Math.round(l * 2 - 2 * kk)); texto(g, S.v, x, y + kk * .4, Math.round(l * 1.7), "#2a1008", false); }
    g.globalAlpha = 1;
  }
  // 28/12 (pedido dele: "que ele se movimente, não fique parado por aí"): o passeio dos deuses. w = o quanto ele está solto pra andar (0 a 1): some antes do ataque, na chegada, na despedida e no gelo
  const PARADO = { x: 0, y: 0, e: 1, w: 0, pose: null };
  function passeia(c, id, agora, solto, B, b) {
    const CP = window.MASM_CORPO, s = c.pas || (c.pas = { w: 0, t: 0, ag: agora }), dt = Math.max(0, Math.min(60, agora - s.ag)), larg = B.alt * b.img.width / b.img.height; s.ag = agora; s.w += ((solto ? 1 : 0) - s.w) * (1 - Math.exp(-dt / (solto ? 650 : 170))); s.t += dt * s.w;
    const p = CP.passeio(id, s.t), gp = golpeAgora(agora), vaga = CP.vaga(id, larg, W, b.vao);
    let q = CP.respira(CP.NADA, id, agora, 1); q = CP.soma(q, { c: p.c, g: p.g, a: p.a, r: p.r }, s.w); q = CP.soma(q, CP.ameaca(id, s.t), 0.4 * s.w); if (gp) q = CP.soma(q, CP.ataque(id, agora - gp.t0)); q = CP.soma(q, CP.apanha(agora - c.golpe));
    return { x: p.x * vaga, y: p.y, e: p.e - 0.05, w: s.w, pose: q };   // um pouco menor andando, pra cabeça não entrar atrás da barra de vida
  }
  // a câmera: na pancada dos deuses a sala chega perto e treme (só o CSS dos dois canvas)
  let camera = "";
  function enquadra(agora) {
    const c = CENA.tipo === "juntos" && J && J.chefe, id = c && window.MASM_CHEFE && window.MASM_CHEFE.doAndar(J.andar, c.tipo).id, dv = c && !OP.reduz && divino(id), gp = dv && golpeAgora(agora), ato = dv && atoAgora(c, id, agora), vf = dv ? virando(c, agora) : -1, v = ato ? window.MASM_CORPO.camera(ato.ato, ato.f, dv.pousa(id)) : vf >= 0 ? window.MASM_CORPO.camera("ataque", vf - window.MASM_IRA.TROCA + 820) : gp ? window.MASM_CORPO.camera("ataque", agora - gp.t0) : null, css = v && v[0] > 1.0005 ? `translate(${(v[1] * 100).toFixed(3)}%,${(v[2] * 100).toFixed(3)}%) scale(${v[0].toFixed(4)})` : "";
    if (css === camera) return; const suave = !!css !== !!camera && (window.devicePixelRatio || 1) < 2; camera = css; [CF, CA].forEach(k => { if (!k) return; k.style.transform = css; if (suave) k.style.imageRendering = css ? "auto" : "pixelated"; });
  }
  const gelaTela = (c, agora) => !!golpeAgora(agora) || c.tiros.length > 0 || !!c.fim;   // hora de muita coisa se mexendo: não é hora de preparar desenho
  function desenhaChefe(g, agora) {
    const c = J.chefe; if (!c || !window.MASM_CHEFE) return; const b0 = window.MASM_CHEFE.imagens(J.andar, c.tipo), bravo = irado(c, agora), vf = virando(c, agora), b = bravo ? window.MASM_IRA.corpo(b0, idChefe()) : b0, B = chefeCaixa(), preso = c.gelo && !c.gelo.fim && !c.fim, reduz = OP.reduz, t = agora - c.t0, idC = window.MASM_CHEFE.doAndar(J.andar, c.tipo).id, idP = bravo ? idC + "2" : idC, ato = atoAgora(c, idC, agora), dv = divino(idC);   // idP = a presença dele: na segunda fase é a irmã furiosa (masmorra-ira.js)
    if (dv && !c.ira && temIra() && t > 6000 && !gelaTela(c, agora)) window.MASM_IRA.prepara(b0, idC);   // o corpo furioso vai ficando pronto antes, um pedaço por quadro, nos momentos calmos
    const vindo = reduz || (c.mesa && window.MASM_ATO && (divino(idC) || window.MASM_ATO).tem(idC)) ? 1 : Math.max(0, Math.min(1, (t - URRO) / 250)), sai = c.fim ? Math.min(1, (agora - c.fim) / 1100) : 0, bote = c.fim && !c.win;
    const alvoP = Math.max(0, Math.min(1, ((c.fim || agora) - (c.r0 || c.t0)) / (c.dur || 32000))); c.perto += (alvoP - c.perto) * 0.12; c.topo += Math.abs(c.alvo - c.topo) < 1 ? c.alvo - c.topo : (c.alvo - c.topo) * 0.18;
    const perto = reduz ? 0 : c.perto, ciclo = (t - URRO) % 6500, ataca = !c.fim && c.ataque && agora - c.ataque < 620 ? (agora - c.ataque) / 620 : 0, gp = golpeAgora(agora), gf = gp ? agora - gp.t0 : 0, solta = gp && gf > window.MASM_GOLPE.PREPARA * 0.8 && gf < window.MASM_GOLPE.IMPACTO + 350, urra = !c.fim && t > URRO && (gp ? !!solta : ciclo < 900 || ataca > 0 || agora - c.grito < 1300);
    const morde = bote ? Math.sin(Math.min(1, sai / 0.75) * Math.PI / 2) : ataca ? Math.sin(ataca * Math.PI) * 0.8 : 0, some = c.fim ? (c.win ? 1 - sai : sai < 0.75 ? 1 : (1 - sai) / 0.25) : 1;
    const andar = dv && !reduz ? passeia(c, idP, agora, !ato && !preso && vf < 0 && !(gp && gf < 1450), B, b) : PARADO, pose = vf >= 0 && andar.pose ? window.MASM_CORPO.soma(andar.pose, window.MASM_IRA.pose(vf)) : andar.pose || (dv && window.MASM_CORPO.NADA);   // os deuses não ficam parados (masmorra-corpo.js)
    const deita = W > H, esc = 1 + perto * (dv ? 0.03 : deita ? 0.06 : 0.13) + (reduz ? 0 : morde * 0.4) + (urra && !gp && !reduz ? 0.05 * Math.sin(ciclo / 900 * Math.PI) : 0) + (gp && !reduz ? (dv ? 0 : solta ? 0.07 : -0.05 * Math.sin(Math.min(1, gf / window.MASM_GOLPE.PREPARA) * Math.PI)) : 0) + (andar.e - 1) * andar.w, alt = B.alt * esc, k = alt / b.img.height, w = b.img.width * k, kk = k * (b.zoom || 4);   // kk = 1 pixel do desenho na tela (a imagem vem 4 vezes maior; a dos deuses, 3)
    const gol = (agora - c.golpe) / 260, dor = gol < 1; let x = B.x + andar.x * andar.w, y = B.base + perto * H * (deita ? 0.008 : 0.012) + morde * H * 0.05;   // avança pouco: os pés não podem sumir atrás da toupeira
    if (!reduz) { if (dor) x += Math.sin(gol * 22) * P * (dv ? 1 : 2); if (urra && !dv) x += Math.sin(agora / 18) * P; if (!c.fim && !preso) y += dv ? Math.sin(agora / 900) * B.alt * 0.012 - B.alt * 0.008 - andar.y * B.alt * andar.w : Math.sin(agora / 420) * P; if (c.win && c.fim && !ato) { y += sai * B.alt * 0.35; x += Math.sin(agora / 20) * P * 2 * (1 - sai); } }
    if (!dv) { g.fillStyle = `rgba(4,0,6,${((reduz ? 0.25 : 0.55 - vindo * 0.3) + perto * 0.05) * some})`; g.fillRect(0, 0, W, H); }   // a sala no escuro
    if (c.sinal && c.sinal.k === "lua" && !c.fim) {   // na rodada de lua do Quetzalcóatl vira noite
      const f = reduz ? 1 : Math.min(1, (agora - (c.noite || 0)) / 900); g.fillStyle = `rgba(6,10,52,${.62 * f})`; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 40; i++) { g.globalAlpha = f * (.35 + .5 * sorte(i, 83)) * (reduz ? 1 : .7 + .3 * Math.sin(agora / 500 + i)); g.fillStyle = i % 5 ? "#dfe8ff" : "#9fc0ff"; const l = i % 7 ? P : 2 * P; g.fillRect(q(sorte(i, 81) * W), q(sorte(i, 82) * H * .4), l, l); } g.globalAlpha = 1; if (J.C.lugar) window.MASM_ARTE.bandeira(g, J.A, J.lay, J.andar, OP.tr); }
    const R = dv ? v => v : Math.round, bx = R(x - w / 2), by = R(y - alt), bw = R(w), bh = R(alt); c.caixa = { x: bx, y: by, w: bw, h: bh }; if (dv) { const w0 = b.img.width * B.alt / b.img.height; c.casa = { x: B.x - w0 / 2, y: B.base - B.alt, w: w0, h: B.alt }; c.pose = pose; }   // casa = o lugar dele, sempre parado: é onde fica o cenário
    if (ato && dv) { dv.desenha(g, ato.ato, idP, ato.f, b, c.caixa, P, W, H, agora, pose, c.casa); if (J.C.lugar && (c.fim || ato.f > 1500)) window.MASM_ARTE.bandeira(g, J.A, J.lay, J.andar, OP.tr); return; }
    if (ato) { window.MASM_ATO.desenha(g, ato.ato, idC, ato.f, b, c.caixa, P, W, H); return; }
    if (some > 0) {
      const pres = dv && { agora, caixa: c.caixa, casa: c.casa, pose, P, W, H, b, some, reduz, forca: perto, carga: gp && !reduz ? Math.min(1, gf / window.MASM_GOLPE.IMPACTO) * Math.max(0, 1 - Math.max(0, gf - window.MASM_GOLPE.IMPACTO) / 700) : 0 };
      if (c.sinal && c.sinal.k === "olhoRa") window.MASM_IRA.olha(window.MASM_POKER.olhoAberto((agora - c.sinal.t0) / 1000), agora);
      if (dv) { dv.tras(g, idP, pres); if (vf >= 0 && !bravo) window.MASM_IRA.apaga(g, W, H, vf); if (J.C.lugar) window.MASM_ARTE.bandeira(g, J.A, J.lay, J.andar, OP.tr); }
      g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.globalAlpha = 0.5 * some * vindo; g.fillStyle = "#000"; if (!dv && idC !== "lagoness") g.fillRect(Math.round(B.x - w * 0.4), Math.round(y - P), Math.round(w * 0.8), 3 * P);
      if (c.sinal && c.sinal.k === "zenite" && !c.fim) { const f = (agora - c.sinal.t0) / c.sinal.T, a = Math.min(1, Math.max(0, Math.min(f - c.sinal.de + .012, c.sinal.ate - f) * 60)); if (a > 0) { g.save(); g.globalAlpha = .5 * a; g.fillStyle = "#3c0c00"; g.fillRect(0, 0, W, H); g.restore(); } }   // com o sol no alto, tudo em volta escurece
      if (c.sinal && (c.sinal.k === "sol" || c.sinal.k === "lua") && !c.fim) { g.globalAlpha = .9 * vindo; poeAstro(g, c.sinal.k === "lua", bx + bw / 2, by + bh * .3, Math.round(bh * .2)); }
      if (vindo < 1) { g.globalAlpha = Math.min(1, t / 160); g.drawImage(b.sombra, bx, by, bw, bh); }
      const torce = gp && !reduz ? window.MASM_GOLPE.corpo(gp.id, gf) : 0; if (torce) { g.save(); g.translate(x, y); g.transform(1, 0, torce, 1, 0, 0); g.translate(-x, -y); }
      const fechou = c.sinal && c.sinal.k === "olho" && !c.fim && !window.MASM_POKER.olhoAberto((agora - c.sinal.t0) / 1000);   // o Basilisco de olho fechado
      // o monstro do lago Ness mergulhado: só o pescoço fica pra fora, e na hora de atacar ele sobe de novo
      if (gp && c.sinal && c.sinal.k === "mergulho") chefeSinal(null);
      const mT = reduz || !c.mergulhou ? 1 : Math.min(1, (agora - c.mergulhou) / 850), mS = mT * mT * (3 - 2 * mT), funda = c.fim || !c.mergulhou ? 0 : c.sinal && c.sinal.k === "mergulho" ? mS : 1 - mS, agua = Math.round(y - alt * 0.03); if (funda > 0) { g.save(); g.beginPath(); g.rect(0, 0, W, agua); g.clip(); g.translate(0, Math.round(alt * 0.47 * funda)); }
      const vira = !c.fim && b.tras ? (reduz || !c.virou ? 1 : Math.min(1, (agora - c.virou) / 460)) : 1, atras = !c.fim && b.tras && (fechou || (c.sinal && (c.sinal.k === "costas" || c.sinal.k === "sono")) || (c.virou && vira < .5)), fino = vira < 1 ? Math.max(.04, Math.abs(Math.cos(vira * Math.PI))) : 1; if (fino < 1) { g.save(); g.translate(x, 0); g.scale(fino, 1); g.translate(-x, 0); }   // a casa da Baba Yaga virando de frente (e o Cérbero dormindo)
      if (dv) { const CP = window.MASM_CORPO, n = dv.leve ? 12 : 22, vis = pose.al == null ? 1 : pose.al, treme = vf >= 0 && !bravo && vf > 500, im = (dor && gol < 0.4) || (treme && Math.floor(vf / Math.max(40, 190 - vf * .085)) % 3 === 0) ? b.branco : urra || bote || dor || treme || (vf >= 0 && bravo) ? b.aberta : b.img, q = im === b.img && !reduz && !preso && !dv.leve ? Math.min(1, Math.max(0, .5 + 1.4 * Math.sin(agora / 330))) : 0;   // os dois quadros dele se misturam aos poucos, em vez de trocar de repente
        if (gp && !reduz && !dv.leve && gf > 700 && gf < 960) [90, 45].forEach((d, i) => { g.globalAlpha = some * vis * (.12 + i * .1) * (1 - Math.max(0, gf - 860) / 100); CP.desenha(g, b.aberta, c.caixa, CP.soma(pose, CP.dif(CP.ataque(idC, gf - d), CP.ataque(idC, gf))), 12); });   // o rastro do corpo na hora do bote
        g.globalAlpha = some * vindo * vis; if (vis > 0.01) CP.desenha(g, im, c.caixa, pose, n); if (q > 0 && vis > 0.01) { g.globalAlpha = some * vindo * q * vis; CP.desenha(g, b.img2, c.caixa, pose, n); } g.globalAlpha = some * vindo; }
      else { g.globalAlpha = some * vindo; g.drawImage(atras ? (Math.floor(agora / 520) % 2 && !reduz ? b.tras2 : b.tras) : (dor && gol < 0.5) || (c.win && c.fim && Math.floor(sai * 12) % 2) ? b.branco : (gp && !reduz && b[window.MASM_GOLPE.braco(gp.id, gf)]) || (urra || bote || dor || (c.win && c.fim) ? b.aberta : !reduz && !preso && Math.floor(agora / 520) % 2 ? b.img2 : b.img), bx, by, bw, bh); } if (fino < 1) g.restore(); if (torce) g.restore();
      if (c.gelo) { desenhaGelo(g, c, B.x, y, w, agora); g.globalAlpha = 1; }
      // o brilho dos olhos: pulsa, e no começo é a única luz da sala
      g.globalCompositeOperation = "lighter"; const pulsa = (0.75 + 0.25 * Math.sin(agora / 240)) * (dv && pose.al != null ? pose.al : 1) * some * Math.min(1, t / 300);
      if (!fechou && !(c.sinal && (c.sinal.k === "sono" || c.sinal.k === "costas") && !c.fim)) b.olhos.forEach(([ox, oy, r]) => { const [ex, ey] = dv ? window.MASM_CORPO.em(c.caixa, pose, (ox + 1) * kk / bw, (oy + 1) * kk / bh) : [bx + (ox + 1) * kk, by + (oy + 1) * kk], rr = r * kk * (vindo < 1 ? 1.5 : 1.15), h = g.createRadialGradient(ex, ey, 0, ex, ey, rr); h.addColorStop(0, `rgba(${b.luz},${0.32 * pulsa})`); h.addColorStop(0.35, `rgba(${b.luz},${0.12 * pulsa})`); h.addColorStop(1, `rgba(${b.luz},0)`);
        g.globalAlpha = 1; g.fillStyle = h; g.fillRect(ex - rr, ey - rr, 2 * rr, 2 * rr); });
      if (funda > 0) { g.restore(); espumaMergulho(g, x, agua, w, funda, agora); }
      if (!reduz && c.grito && agora - c.grito < 1300 && !c.fim) ondasDoGrito(g, x, by + bh * 0.24, Math.max(W, H) * 0.7, (agora - c.grito) / 1300);
      g.globalCompositeOperation = "source-over"; if (dv) { g.globalAlpha = 1; dv.frente(g, idP, pres); if (vf >= 0 && !reduz) window.MASM_IRA.vira(g, idC, vf, dv.quadro(idP, pres)); } if (c.sinal && !c.fim) desenhaSinal(g, c.sinal, bx, by, bw, bh, kk, agora);
      g.restore();
    }
    if (c.win && c.fim) for (let i = 0; i < 26; i++) { const a = sorte(i, 71) * Math.PI * 2, r = sai * B.alt * (0.3 + sorte(i, 72) * 0.7); g.globalAlpha = 1 - sai; g.fillStyle = ["#ffd257", "#ff5a36", "#fff6e0"][i % 3]; g.fillRect(q(B.x + Math.cos(a) * r), q(B.base - B.alt * 0.5 + Math.sin(a) * r), 2 * P, 2 * P); } g.globalAlpha = 1;
  }
  // chegou um DEUS (28/12): uma faixa com o nome dele no lugar da barra de vida, sem tapar a entrada. A barra aparece quando a faixa fecha
  const DEUS_MS = 2600;
  function faixaDeus(g, B, t, so) {   // so = uma linha só (o aviso ou o nome), pra não cobrir a cabeça de quem é grande
    const fs = B.fs, w = Math.max(B.barra.w * 1.25, fs * 20), h = fs * (so ? 2.3 : 3.7), x = W / 2 - w / 2, y = B.topo - 2, v = OP.reduz ? 1 : Math.min(1, t / 220, (DEUS_MS - t) / 260), nome = String(OP.tr("mChefe_" + window.MASM_CHEFE.doAndar(J.andar, J.chefe.tipo).id)); if (v <= 0) return;
    g.save(); g.translate(W / 2, y + h / 2); g.scale(1, v); g.translate(-W / 2, -y - h / 2); const L = g.createLinearGradient(x, 0, x + w, 0); [[0, 0], [0.22, 0.9], [0.78, 0.9], [1, 0]].forEach(([p, a]) => L.addColorStop(p, `rgba(26,14,4,${a})`)); g.fillStyle = L; g.fillRect(x, y, w, h);
    const O = g.createLinearGradient(x, 0, x + w, 0); [[0, 0], [0.25, 1], [0.75, 1], [1, 0]].forEach(([p, a]) => O.addColorStop(p, `rgba(217,164,65,${a})`)); g.fillStyle = O; g.fillRect(x, y, w, 2); g.fillRect(x, y + h - 2, w, 2);
    if (so) texto(g, so === "nome" ? nome : OP.tr("mDeus"), W / 2, y + h * 0.55, Math.round(fs * (so !== "nome" ? 1.15 : nome.length > 11 ? 1.6 : 1.95)), so === "nome" ? "#ffd257" : "#f3e8cf", true); else { texto(g, OP.tr("mDeus"), W / 2, y + fs * 0.95, Math.round(fs * 0.86), "#f3e8cf", true); texto(g, nome, W / 2, y + fs * 2.45, Math.round(fs * (nome.length > 11 ? 1.6 : 1.95)), "#ffd257", true); } g.restore();
  }
  // A VIRADA: a mesma faixa, primeiro com "A FÚRIA DE ZEUS" e depois do estouro com o nome do poder novo
  function faixaIra(g, B, f) {
    const I = window.MASM_IRA, c = J.chefe, C = I.cores(idChefe()), dep = f >= I.TROCA, t = dep ? f - I.TROCA : f, dur = dep ? I.VIRA - I.TROCA : I.TROCA, txt = String(dep ? c.ira.nome : c.ira.de).toUpperCase(), fs = B.fs, w = Math.min(W, Math.max(B.barra.w * 1.3, fs * 22)), h = fs * 2.7, x = W / 2 - w / 2, y = B.topo - 4, v = OP.reduz ? 1 : Math.min(1, t / (dep ? 130 : 220), (dur - t) / 200); if (v <= 0 || !txt) return;
    g.save(); g.translate(W / 2, y + h / 2); g.scale(1, v); g.translate(-W / 2, -y - h / 2); const L = g.createLinearGradient(x, 0, x + w, 0); [[0, 0], [.18, .94], [.82, .94], [1, 0]].forEach(([p, a]) => L.addColorStop(p, `rgba(12,6,14,${a})`)); g.fillStyle = L; g.fillRect(x, y, w, h);
    const n = [1, 3, 5].map(i => parseInt(C[dep ? 2 : 1].slice(i, i + 2), 16)).join(), O = g.createLinearGradient(x, 0, x + w, 0); [[0, 0], [.2, 1], [.8, 1], [1, 0]].forEach(([p, a]) => O.addColorStop(p, `rgba(${n},${a})`)); g.fillStyle = O; g.fillRect(x, y, w, 3); g.fillRect(x, y + h - 3, w, 3);
    let tam = Math.round(fs * (dep ? 1.75 : 1.45)); g.font = FONTE(tam, true); const larg = g.measureText(txt).width, cabe = w * .8; if (larg > cabe) tam = Math.max(11, Math.floor(tam * cabe / larg)); const tr = OP.reduz ? 0 : dep ? Math.max(0, 1 - t / 420) * 5 : 1.4 * Math.min(1, t / 900);
    texto(g, txt, W / 2 + Math.sin(f / 16) * tr, y + h * .54 + Math.cos(f / 13) * tr * .6, tam, dep ? C[3] : "#fff0d8", true); g.restore();
  }
  // a vida que falta ferve na cor da fúria
  function vidaBrava(g, b, f, agora) {
    const C = window.MASM_IRA.cores(idChefe()), l = Math.round(b.w * f), p = Math.max(2, Math.round(b.h / 6)); if (l < 1) return; g.save(); g.beginPath(); g.rect(b.x, b.y, l, b.h); g.clip(); g.fillStyle = C[1]; g.fillRect(b.x, b.y, l, b.h);
    for (let x = 0; x < l; x += p) { const a = OP.reduz ? .5 : .5 + .28 * Math.sin(x / 9 + agora / 170) + .22 * Math.sin(x / 4 - agora / 110), h = Math.round(b.h * a / p) * p; g.fillStyle = C[2]; g.fillRect(b.x + x, b.y + b.h - h, p, h); g.fillStyle = C[3]; g.fillRect(b.x + x, b.y + b.h - Math.round(h * .45 / p) * p, p, h); } g.restore();
  }
  // a barra de vida dos deuses: moldura de ouro com uma pedra em cada ponta, na cor da força dele
  function molduraDeus(g, b, luz) {
    const e = 4; [[e + 2, "#120c08"], [e, "#7a4310"], [e - 1, "#dba032"], [1, "#3c1f08"]].forEach(([k, cor]) => { g.fillStyle = cor; g.fillRect(b.x - k, b.y - k, b.w + 2 * k, b.h + 2 * k); }); g.fillStyle = "#fff0a8"; g.fillRect(b.x - e + 1, b.y - e + 1, b.w + 2 * e - 2, 1);
    [b.x - e, b.x + b.w + e].forEach(x => { const y = b.y + b.h / 2, r = b.h * 0.5 + 8; [[r + 2, "#120c08"], [r, "#7a4310"], [r - 1.5, "#ffd257"], [r * 0.6, "#3c1f08"], [r * 0.48, `rgb(${luz})`], [r * 0.2, "#ffffff"]].forEach(([k, cor]) => { g.fillStyle = cor; g.beginPath(); g.moveTo(x, y - k); g.lineTo(x + k, y); g.lineTo(x, y + k); g.lineTo(x - k, y); g.fill(); }); });
  }
  function desenhaLuta(g, agora) {   // por cima de tudo: pedras voando, o número do dano e a barra de vida
    const c = J.chefe; if (!c || !window.MASM_CHEFE) return; const B = chefeCaixa(), alvoY = B.base - B.alt * 0.55, VOO = OP.reduz ? 1 : 380;
    c.tiros = c.tiros.filter(t => agora - t.t0 < VOO + 900);
    c.tiros.forEach(t => { const f = (agora - t.t0) / VOO, x0 = t.j.x, y0 = t.j.y - t.j.escala * 0.6;
      if (f < 1) { const x = x0 + (B.x - x0) * f, y = y0 + (alvoY - y0) * f - Math.sin(f * Math.PI) * B.alt * 0.35, s = Math.max(4, 3 * P); g.fillStyle = "#121014"; g.fillRect(q(x) - s - 1, q(y) - s - 1, 2 * s + 2, 2 * s + 2); g.fillStyle = t.cor; g.fillRect(q(x) - s, q(y) - s, 2 * s, 2 * s); g.fillStyle = "rgba(255,255,255,.6)"; g.fillRect(q(x) - s, q(y) - s, s, s); return; }
      if (!t.bateu) { t.bateu = true; c.golpe = agora; }
      const d = (agora - t.t0 - VOO) / 900; g.globalAlpha = 1 - d * d; texto(g, "-" + t.dano, B.x + (x0 - B.x) * 0.35, alvoY - d * B.alt * 0.4, Math.round(B.fs * 1.9), t.cor, true); g.globalAlpha = 1; });
    if (c.fim && agora - c.fim > 900) return; const gpB = !OP.reduz && divino() ? golpeAgora(agora) : null, gB = gpB ? agora - gpB.t0 : 0;
    c.visto += (c.hp - c.visto) * 0.15; const b = B.barra, f = Math.max(0, c.hp / c.max), fv = Math.max(f, c.visto / c.max);
    const vir = virando(c, agora); if (vir >= 0 && c.ira.de) return faixaIra(g, B, vir);
    const bravo = irado(c, agora), dv = divino(), espera = dv && !OP.reduz ? 1500 : 0, chega = agora - c.t0;   // quem tem chegada grande: primeiro o aviso, e o nome só quando ele aparece
    if (c.deus && chega < DEUS_MS + espera) return chega < espera ? faixaDeus(g, B, DEUS_MS - Math.max(espera - chega, chega < 220 ? DEUS_MS - chega : 0), "aviso") : faixaDeus(g, B, chega - espera, dv && "nome");
    const nome = `${String(OP.tr("mChefe_" + window.MASM_CHEFE.doAndar(J.andar, c.tipo).id))} · ${Math.round(c.hp)}/${c.max}`, yNome = dv ? b.y + b.h / 2 + 1 : B.topo + B.fs / 2 + 2;   // nos deuses o nome vai dentro da barra, pra sobrar mais altura pra eles
    g.save(); if (gpB) g.globalAlpha = 1 - 0.88 * Math.min(1, Math.max(0, (gB - 180) / 240)) * (1 - Math.min(1, Math.max(0, (gB - 1420) / 300)));   // no ataque do deus a barra sai da frente dele
    const escreve = () => { g.font = FONTE(B.fs, true); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 4; g.strokeStyle = "#120c08cc"; g.strokeText(nome, W / 2, yNome); texto(g, nome, W / 2, yNome, B.fs, dv ? "#fff6d8" : "#ffd257", true); }; if (!dv) escreve();   // com contorno, pra ler até em cima da lua cheia
    if (dv) molduraDeus(g, b, dv.luz(idChefe() + (bravo ? "2" : ""))); else { g.fillStyle = "#121014"; g.fillRect(b.x - 2, b.y - 2, b.w + 4, b.h + 4); } g.fillStyle = "#3a1a1c"; g.fillRect(b.x, b.y, b.w, b.h); g.fillStyle = "#fff0b0"; g.fillRect(b.x, b.y, Math.round(b.w * fv), b.h);
    g.fillStyle = c.deus ? "#f2a01e" : "#ff3b3b"; g.fillRect(b.x, b.y, Math.round(b.w * f), b.h); if (bravo) vidaBrava(g, b, f, agora); else if (c.deus && temIra()) { g.fillStyle = "#120c08"; g.fillRect(Math.round(b.x + b.w / 2) - 1, b.y, 3, b.h); g.fillStyle = "#fff0a8"; g.fillRect(Math.round(b.x + b.w / 2), b.y, 1, b.h); }   // o risco no meio: ali ele vira outro g.fillStyle = "rgba(255,255,255,.28)"; g.fillRect(b.x, b.y, Math.round(b.w * f), Math.max(2, b.h >> 2));
    if (c.sinal && c.sinal.k === "tercos") { g.fillStyle = "#121014"; [1, 2].forEach(i => g.fillRect(Math.round(b.x + b.w * i / 3) - 1, b.y, 3, b.h)); }
    if (dv) escreve(); g.restore();
  }

  function quadroJuntos(g, agora, fp) {
    if (!J) return; g = g || (CA && CA.getContext("2d")); if (!g) return; agora = agora || performance.now();
    const dt = Math.min(0.05, J.antes ? (agora - J.antes) / 1000 : 0), A = J.A, C = J.C, Lp = J.lay.portas, reduz = OP.reduz; J.antes = agora;
    g.imageSmoothingEnabled = false;
    // movimento: corre pro alvo; depois do passa, entra na porta
    J.jog.forEach(j => { const d = j.alvo - j.x, v = (j.eu || j.porta != null ? 0.55 : 0.4) * W * dt; j.correndo = Math.abs(d) > 3;
      j.x = reduz ? j.alvo : j.x + (Math.abs(d) <= v ? d : Math.sign(d) * v); });
    if (J.V) window.MASM_VIDA.passo(J.V, dt, J.jog.filter(j => j.vivo).map(j => ({ x: j.x, y: j.y, correndo: j.correndo })));
    const eu = J.jog.find(j => j.eu); J.cam += ((eu ? (eu.x - W / 2) / W : 0) - J.cam) * Math.min(1, dt * 2);
    g.clearRect(0, 0, W, H);
    if (C.fundo) g.drawImage(C.fundo, -Math.round(W * (0.05 + J.cam * 0.08)), 0); g.drawImage(C.meio, 0, 0); if (C.lugar) { C.lugar(g, agora, reduz); window.MASM_ARTE.bandeira(g, A, J.lay, J.andar, OP.tr); }
    // portas: lotando → lotada; no passa, as de quem foi abrem
    const P2 = J.passa;
    if (!C.lugar) Lp.forEach((p, i) => {
      if (P2 && P2.abrem[i] != null && fp != null) { const fa = Math.min(1, fp / 0.35); window.MASM_ARTE.porta(g, A, p, i, "abrindo", fa, OP.cores);
        return; }
      if (J.portas[i] === "lotando") { const f = (agora - J.portaT[i]) / LOTA_MS; if (f >= 1) J.portas[i] = "lotada"; else { window.MASM_ARTE.porta(g, A, p, i, "lotando", f, OP.cores); return; } }
      if (J.portas[i] === "lotada") window.MASM_ARTE.porta(g, A, p, i, "lotada", 1, OP.cores);
    });
    if (!P2 && !J.chefe) Lp.forEach((p, i) => window.MASM_ARTE.vagas(g, A, p, Math.max(0, J.livres[i] || 0), J.vagas));
    if (J.V) window.MASM_VIDA.desenha(g, J.V, agora);
    if (J.chefe) desenhaChefe(g, agora);
    // toupeiras: fantasmas atrás, depois os outros, eu por último
    const ordem = J.jog.slice().sort((a, b) => (a.vivo - b.vivo) || (a.eu - b.eu));
    const gp = golpeAgora(agora), noGolpe = (j, def) => ({ x: j.x, y: j.y, alt: j.escala, def }), alvosGp = gp ? gp.alvos.map(a => noGolpe(a.j, a.def)) : null;
    ordem.forEach(j => {
      const s = bichoJ(j); if (!s) return;
      let x = j.x, pe = j.y, alt = j.escala, alfa = j.vivo ? 1 : 0.35;
      if (P2 && j.entra != null && fp != null) { const p = Lp[j.entra], fe = Math.max(0, Math.min(1, (fp - 0.25) / 0.5));
        x = j.x + (p.x + p.w / 2 - j.x) * fe; pe = j.y + (p.y + p.h - j.y) * fe; alt = j.escala * (1 - 0.35 * fe); alfa *= fe > 0.85 ? (1 - fe) / 0.15 : 1; }
      const anda = j.correndo && !reduz, pulo = anda ? Math.abs(Math.sin(agora / 70)) * P * 2 : (j.vivo ? Math.round(Math.sin(agora / 380 + x) * P * 0.5) : Math.sin(agora / 500 + x) * P * 2);
      const gol = j.golpe ? (agora - j.golpe) / 700 : 9, treme = gol < 0.6 ? Math.round(Math.sin(gol * 60) * P * 1.5) : 0, verm = gol < 0.7 && Math.floor(gol * 14) % 2 === 0;
      const alvo = gp && gp.alvos.find(a => a.j === j && !a.def), ef = alvo ? window.MASM_GOLPE.toupeira(gp.id, agora - gp.t0, reduz, J.chefe.caixa, alvosGp, noGolpe(j)) : null, desvia = gp && !reduz && j.vivo && !gp.alvos.some(a => a.j === j) ? window.MASM_GOLPE.salta(gp.id, agora - gp.t0, J.chefe.caixa, alvosGp, noGolpe(j)) * j.escala : 0;
      if (ef && ef.tam) alt *= ef.tam;
      const k = alt / s.height, w = Math.round(s.width * k);
      const bote = J.mar && j.vivo && j.barco ? window.MASM_LUGAR.barco(Math.round(j.escala), j.barco, P > 2 ? Math.round(P / 2) : P) : null, by = Math.round(j.y + j.escala * 0.1 - (bote ? bote.agua : 0)), bx = bote ? Math.round(x - bote.w / 2) : 0;
      if (bote) { g.save(); if (!reduz) { const t = agora / 620 + j.casa.x, a = (Math.sin(t) * 0.045 + (alvo ? Math.sin((agora - gp.t0) / 90) * 0.13 * Math.max(0, 1 - Math.abs(agora - gp.t0 - 1250) / 700) : 0)); g.translate(x, j.y + Math.round(Math.sin(t * 1.3) * P * 1.4)); g.rotate(a); g.translate(-x, -j.y); } g.drawImage(bote.tras, bx, by); }
      g.globalAlpha = alfa;
      if (j.vivo && !bote) { g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(Math.round(x - w * 0.35), Math.round(pe - P), Math.round(w * 0.7), 2 * P); }
      if (ef) { const img = ef.a > 0.02 ? pintada(s, ef.cor, ef.a) : s, y = pe - alt - (ef.dura ? 0 : pulo) - (ef.sobe || 0) * j.escala; x += (ef.lado || 0) * j.escala; g.save(); if (ef.afunda) { g.beginPath(); g.rect(0, 0, W, pe + P); g.clip(); g.translate(0, ef.afunda * alt * 1.05); } if (ef.achata) { g.translate(x, pe); g.scale(1 + (1 - ef.achata) * 0.35, ef.achata); g.translate(-x, -pe); } if (ef.gira) { g.translate(x, y + alt / 2); g.rotate(ef.gira); g.translate(-x, -y - alt / 2); } g.drawImage(img, Math.round(x - w / 2), Math.round(y), w, Math.round(alt)); g.restore(); }
      else g.drawImage(verm && !alvo ? tingido(s) : s, Math.round(x - w / 2 + (alvo ? 0 : treme)), Math.round(pe - alt - pulo - desvia), w, Math.round(alt));
      g.globalAlpha = 1;
      if (bote) { g.drawImage(bote.frente, bx, by); g.restore(); espuma(g, x, j.y + j.escala * 0.1, j.barco, reduz ? 0 : agora, j.correndo); }
      if (gol < 0.45 && j.eu && !alvo) golpeVoando(g, x, pe - alt * 0.55, alt, gol / 0.45);
    });
    if (J.chefe && J.chefe.mira && !J.chefe.fim) J.chefe.mira.L.forEach(a => { const j = J.jog.find(x => x.u === a.u); if (j && j.vivo) marcaMira(g, j, a.ok, agora - J.chefe.mira.t0); });
    if (gp && J.chefe.caixa) window.MASM_GOLPE.desenha(g, gp.id, agora - gp.t0, J.chefe.caixa, alvosGp, P, reduz, window.MASM_CHEFE.imagens(J.andar, J.chefe.tipo));
    if (gp && !J.chefe.fim && J.chefe.caixa && divino(gp.id)) divino(gp.id).golpe(g, irado(J.chefe, agora) ? gp.id + "2" : gp.id, agora - gp.t0, { caixa: J.chefe.caixa, pose: J.chefe.pose, W, H, agora, b: window.MASM_CHEFE.imagens(J.andar, J.chefe.tipo), alvos: alvosGp, reduz });
    if (J.V) window.MASM_VIDA.luz(g, J.V, agora, J.jog.filter(j => j.vivo && !(P2 && j.entra != null)).map(j => ({ x: j.x, y: j.y - j.escala * 0.7 })), J.chefe ? chefeCaixa().vao * 0.75 : 0);
    if (P2 && fp != null && !C.lugar) Lp.forEach((p, i) => { const cor = P2.abrem[i]; if (!cor) return; const fa = Math.min(1, fp / 0.35);   // luz da raridade saindo da porta aberta
      g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = cor; const fx = arco(p.w, p.h, 3 * P);
      fx.forEach(([y, x0, x1]) => { const t = y / p.h, cx = (x0 + x1) / 2, mw = (x1 - x0) * (0.45 + 0.55 * t); g.globalAlpha = fa * (0.04 + 0.2 * t * t); g.fillRect(Math.round(p.x + cx - mw / 2), p.y + y, Math.round(mw), P); });
      for (let k = 0; k < 10; k++) { const sx = p.x + p.w * (0.15 + 0.7 * sorte(k, i + 9)), sy = p.y + p.h * (1 - ((fp * 1.6 + sorte(k, i + 19)) % 1) * 0.85); g.globalAlpha = fa * 0.8; g.fillRect(q(sx), q(sy), P, P); }
      g.globalAlpha = 0.12 * fa; for (let y = p.y + p.h; y < Math.min(H, p.y + p.h + p.h * 0.5); y += P) { const t = (y - p.y - p.h) / (p.h * 0.5), w = p.w * (1 + t * 0.8); g.globalAlpha = 0.14 * fa * (1 - t); g.fillRect(Math.round(p.x + p.w / 2 - w / 2), y, Math.round(w), P); }
      g.restore(); });
    C.luzes.forEach((l, i) => (J.chefe && Math.abs(l.x - W / 2) < chefeCaixa().vao * 0.75) || window.MASM_ARTE.fogo(g, A, l, reduz ? 0 : agora, i));
    if (C.frente) g.drawImage(C.frente, Math.round(-J.cam * W * 0.02), 0);
    // nomes (só de quem está no seu lugar), setinha dourada no eu, balões
    if (!P2) J.jog.forEach(j => {
      if (j.vivo && Math.abs(j.x - j.casa.x) < 3 && j.nome) placa(g, j);
      if (j.eu) { const t = Math.max(3, Math.round(j.escala * 0.07)), yy = Math.round(j.y - j.escala - t * 3 - Math.abs(Math.sin(agora / 300)) * t); g.fillStyle = "#121014"; [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([a, b]) => seta(g, j.x + a * 2, yy + b * 2, t)); g.fillStyle = "#ffd257"; seta(g, j.x, yy, t); }
    });
    J.jog.forEach(j => { if (j.balao && agora - j.balaoT < BALAO_MS) balaoDe(g, j, (agora - j.balaoT) / BALAO_MS); });
    if (J.chefe) desenhaLuta(g, agora);
    // corações (os perdidos são cortados) e o tempo de escolher
    const ct = VIDAS.cortando; let corte = null; if (ct) { const f = (agora - ct.t0) / 700; if (f >= 1) VIDAS.cortando = null; else corte = { de: ct.de, ate: ct.ate, f }; }
    coracoes(g, corte);
    if (!P2 && J.fim > agora && ESCOLHA) { const tot = Math.max(1, J.fim - J.ini), f = (J.fim - agora) / tot; g.fillStyle = "rgba(0,0,0,.5)"; g.fillRect(0, 0, W, 2 * P); g.fillStyle = J.fim - agora < 1500 ? "#ff5a36" : "#ffd257"; g.fillRect(Math.round(W * (1 - f) / 2), 0, Math.round(W * f), 2 * P); }
    if (P2 && fp != null && fp > 0.7) { g.fillStyle = `rgba(0,0,0,${Math.min(1, (fp - 0.7) / 0.3)})`; g.fillRect(0, 0, W, H); }
    if (FADE_IN) { const f = (agora - FADE_IN) / DUR(300); if (f >= 1) FADE_IN = 0; else { g.fillStyle = `rgba(0,0,0,${1 - f})`; g.fillRect(0, 0, W, H); } }
  }
  // a água batendo no casco: risquinhos claros que correm na linha d'água
  function espuma(g, x, y, larg, agora, anda) {
    const n = Math.round(larg / P); for (let i = -n - 2; i <= n + 2; i++) { const o = Math.sin(i * 0.9 + agora / 260) + Math.sin(i * 2.3 - agora / 340) * 0.6; if (o < (anda ? -0.6 : -0.1)) continue; g.fillStyle = o > 0.8 ? "#e4f6f4" : "#8fc4c8"; g.fillRect(Math.round(x + i * P), Math.round(y - P + Math.round(o) * P * 0.5), P, P); }
    g.fillStyle = "rgba(8,24,34,.45)"; g.fillRect(Math.round(x - larg * 0.8), Math.round(y + P), Math.round(larg * 1.6), P);
  }
  function seta(g, cx, y, t) { for (let r = 0; r < 3; r++) g.fillRect(Math.round(cx - (2 - r) * t - t / 2), y + r * t, Math.round((2 * (2 - r) + 1) * t), t); }
  function placa(g, j) {
    const b = j.casa.placa; g.fillStyle = "rgba(10,7,12,.82)"; g.fillRect(b.x, b.y, b.w, b.h); g.fillStyle = j.eu ? "#ffd257" : "#4a3f48"; g.fillRect(b.x, b.y, b.w, 1); g.fillRect(b.x, b.y + b.h - 1, b.w, 1);
    let fs = Math.max(9, b.h - 4), t = j.nome; g.font = FONTE(fs); while (fs > 9 && g.measureText(t).width > b.w - 4) { fs--; g.font = FONTE(fs); }
    while (t.length > 1 && g.measureText(t).width > b.w - 4) t = t.slice(0, -1);
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = j.eu ? "#ffd257" : "#f5e9d6"; g.fillText(t, b.x + b.w / 2, b.y + b.h / 2 + 1);
  }
  function balaoDe(g, j, f) {
    const fs = Math.max(10, Math.round(j.escala * 0.22)), sobe = f * j.escala * 0.25; g.font = FONTE(fs, true);
    const w = Math.round(g.measureText(j.balao).width + fs * 0.8 + (j.dano ? fs : 0)), h = fs + 8, x = Math.round(Math.max(2, Math.min(WT - w - 2, j.x - w / 2))), y = Math.round(j.y - j.escala * 1.25 - h - sobe);
    g.globalAlpha = f > 0.8 ? (1 - f) / 0.2 : 1; g.fillStyle = "#121014"; g.fillRect(x - 1, y - 1, w + 2, h + 2); g.fillStyle = "#2a2228"; g.fillRect(x, y, w, h); g.fillStyle = j.balaoCor; g.fillRect(x, y + h - 2, w, 2);
    g.fillRect(Math.round(j.x - 2), y + h + 1, 4, 3);
    let tx = x + w / 2; if (j.dano && j.balao.startsWith("-")) { const k = Math.max(1, Math.round(fs / 8)); mapa(g, CORACAO, x + 4, y + h / 2 - 3 * k, k, PAL_COR); tx += fs / 2; }
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = j.balaoCor; g.fillText(j.balao, tx, y + h / 2 + 1); g.globalAlpha = 1;
  }
  function golpeVoando(g, x, y, alt, f) {   // o golpe da sala de hoje voando até a minha toupeira
    const golpe = danoDaSala(J.sala), kk = passo(alt / 16);
    if (golpe === "besta" || golpe === "flecha") { const xx = x - alt * 0.3 - (1 - f) * W * 0.5; R(g, xx - 10 * kk, y, 10 * kk, kk, "#8a5a30"); R(g, xx, y - kk, 2 * kk, 3 * kk, "#c9d1d9"); R(g, xx - 12 * kk, y - kk, 2 * kk, kk, "#e8dcc0"); }
    else mapa(g, golpe === "livro" ? LIVRO : PEDRA, Math.round(x - 4 * kk), Math.round(y - alt * 0.6 - (1 - f) * (1 - f) * H * 0.4), kk, golpe === "livro" ? PAL_LIVRO : PAL_PEDRA);
  }
  // pra testes e pro jogo saber o que está na tela
  function juntos() {
    if (!J) return null; const agora = performance.now(), toup = {};
    J.jog.forEach(j => { toup[j.u] = { x: j.x, y: j.y, alvo: j.alvo, porta: j.porta, escala: j.escala, fantasma: !j.vivo, balao: j.balao && agora - j.balaoT < BALAO_MS ? j.balao : null }; });
    return { sala: J.sala, portas: J.portas.slice(), vidas: VIDAS.n, toup };
  }

  const monta0 = monta;
  function montaComEntrada(pai) { const novo = !RAIZ || !RAIZ.isConnected; monta0(pai); if (novo) ligaEntrada(); }

  window.MASM_CENA = { SALAS, salaDoAndar, danoDaSala, layout, portaNoPonto, fileiraCoracoes,
    opcoes, monta: montaComEntrada, mostra: on => { mostra(on); if (on) liga(); }, ativa, redimensiona, desenhaSala, desenhaCastelo,
    novaPartida, portas, abre, dano, fecha, apaga, entrada, assistir, para, sala: () => SALA_ATUAL,
    ladoLivre, deitada, chefeTopo, chefeVida, chefeGolpe, chefeCai, chefeFim, chefeVolta, chefeRodada, chefeIra, chefeVira, chefeAtaca, chefeMira, chefeGelo, chefeSinal, chefeUrra, chefeDiz, andar, estado, evento, passa, juntos, quadroJuntos: () => { quadroJuntos(); enquadra(performance.now()); }, desce, lugaresElevador, tipo: () => CENA.tipo };
})();
