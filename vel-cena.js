/* 30/11b (pedido do Mateus): CENA DO MODO VELOCIDADE — "a corrida dos bichos"
   Antes o modo rápido ficava na tela inicial parada. Agora é uma pista de corrida à noite:
   - cada jogador é um bicho na sua raia (o seu é o seu bicho vestido; os dos outros são sorteados pelo código do jogador,
     sempre o mesmo pra mesma pessoa, porque o bicho de cada um não é enviado pra sala);
   - a posição na pista é o placar: quem pontua dispara pra frente, com poeira e "+pontos · tempo";
   - quem acerta antes de a rodada fechar dá um pulinho e ganha um ✓;
   - o mais rápido da rodada ganha coroa, a torcida vibra e cai confete;
   - semáforo na largada, refletores, bandeirinhas, torcida, e a pista pisca vermelho nos 3 segundos finais.
   30/11c: prédios ao longe, flashes na torcida, fogos para o mais rápido, dirigível, número das raias, marcas de 25/50/75% e raia dourada para quem lidera.
   Não muda nada do que vai pro Firebase: a cena só LÊ o que o jogo já tem (pontos, quem respondeu, resultado da rodada).

   O jogo usa assim (procure "30/11b" no index.html):
     VEL_CENA.opcoes({ bicho, reduz, agora, lang, fmtSeg }) uma vez
     VEL_CENA.monta(document.body)                           uma vez
     VEL_CENA.entra()                                        ao começar a partida
     VEL_CENA.atualiza(estado)                               a cada novidade da sala
     VEL_CENA.sai()                                          ao sair/acabar
   Sem este arquivo o modo Velocidade fica como era. */
(function () {
  let O = { bicho: null, reduz: false, agora: () => Date.now(), lang: () => "pt", fmtSeg: ms => (ms / 1000).toFixed(2) };
  let cv = null, g = null, buf = null, b = null, fundo = null, fg = null, raf = 0, vivo = false, E = null;
  let W = 0, H = 0, U = 3, LW = 0, LH = 0, chave = "", GEO = null, relogio = 0, ult = 0, medeT = 0;
  const J = new Map();            // estado de animação de cada jogador (por id)
  let parts = [], textos = [], vibra = 0, luzVerde = 0, ultRes = "", torcida = [], fogos = [], dirig = { x: -60, espera: 6 };   // 30/11c: fogos e dirigível
  const BICHOS = ["toupeira", "toupmarrom", "tatu", "coelho", "raposa", "texugo", "pinguim", "capivara", "gato", "caramelo", "sapo", "coruja", "jabuti", "panda", "dino"];
  const CAPAS = ["capacete", "capAzul", "capRosa", "capVerde", "capRoxo", "capPreto"];
  const CORES = ["#ffc533", "#4aa3ff", "#ff5fa2", "#86c24f", "#a35cff", "#ff8a3d", "#57e0e6", "#f5e9d6"];
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  const clamp = (v, a, z) => Math.max(a, Math.min(z, v));
  const P = (c, x, y, w, h, cor) => { c.fillStyle = cor; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };

  /* ---------- estilo: esconde o chão do jogo, tira o placar de texto (a pista é o placar) e encolhe o painel do resultado ---------- */
  function estilo() {
    if (document.getElementById("velCenaCss")) return;
    const st = document.createElement("style"); st.id = "velCenaCss";
    st.textContent = `
      #velCena { position:fixed; inset:0; width:100%; height:100%; z-index:3; display:none; image-rendering:pixelated; pointer-events:none; }
      body.velcena #velCena { display:block; }
      body.velcena #cv, body.velcena #hud, body.velcena #banner, body.velcena #oRank { visibility:hidden; }
      body.velcena #qp { box-shadow:inset 0 0 0 2px #00000055, 0 6px 0 #0009, 0 0 0 3px #ffc53333; }
      body.velcena #vRes { top:auto; bottom:max(18px, env(safe-area-inset-bottom)); transform:translateX(-50%); padding:12px 16px 10px; animation:velSobe .28s cubic-bezier(.2,1.2,.4,1) both; }
      body.velcena #vRes li:not(:first-child) { display:none; }           /* só o mais rápido: os outros aparecem na pista */
      body.velcena #vRes li { border-bottom:0; }
      body.velcena #vRes li b::before { content:"⚡ "; }
      body.velcena #cdown { text-shadow:0 2px 0 #000, 0 0 12px #000; }
      @keyframes velSobe { from { opacity:0; transform:translate(-50%, 24px) scale(.96); } to { opacity:1; transform:translate(-50%, 0) scale(1); } }
      @media (prefers-reduced-motion:reduce) { body.velcena #vRes { animation:none; } }`;
    document.head.appendChild(st);
  }

  /* ---------- medidas: a pista fica entre a caixa da pergunta e a barra de resposta ---------- */
  function mede() {
    W = innerWidth; H = innerHeight; U = clamp(Math.round(Math.min(W, H * 1.6) / 420), 2, 4); LW = Math.ceil(W / U); LH = Math.ceil(H / U);
    const ret = id => { const e = document.getElementById(id); if (!e || e.classList.contains("hide")) return null; const r = e.getBoundingClientRect(); return r.width ? r : null; };
    const q = ret("qp"), ba = ret("bar") || ret("vRes");
    GEO = GEO || {}; if (q) GEO.qB = q.bottom; if (ba) GEO.bT = ba.top;
    const topo = ((GEO.qB || Math.min(200, H * .28)) + 10) / U, base = ((GEO.bT || H - Math.min(110, H * .16)) - 8) / U;
    const n = Math.max(1, E ? E.jog.length : 2), alt = Math.max(40, base - topo), altS = alt * U;
    // tamanho do bicho em pixels de tela por pixel do desenho: o maior que cabe com as raias sem amontoar (no máximo 40% de um bicho por cima do outro)
    const teto = (altS - 26 * U) / (50 + 30 * (n - 1)), kS = [3, 2.5, 2, 1.5, 1].find(v => v <= teto) || 1, k = kS / U, sh = Math.round(50 * k), sw = Math.round(52 * k);
    const sp = n > 1 ? clamp((alt - sh - 26) / (n - 1), sh * .3, sh * 1.25) : 0, usado = sh + 26 + sp * (n - 1), y0 = topo + Math.max(0, (alt - usado) / 2);
    const nomeW = clamp(Math.round(LW * .2), 44, 92);
    Object.assign(GEO, { topo, base, alt, k, kS, sh, sw, sp, n, hor: Math.round(y0 + sh * .46), pista0: Math.round(y0 + sh + 2), pistaF: Math.round(y0 + sh + 14 + sp * (n - 1)),
      xL: nomeW + Math.round(sw * .5) + 2, xC: LW - Math.round(sw * .5) - 10, nomeW });
    GEO.raia = i => GEO.pista0 + 6 + i * sp;                                    // linha do chão de cada raia
    const nova = [W, H, U, n, Math.round(topo), Math.round(base)].join("|");
    if (nova !== chave) { chave = nova; cv.width = W; cv.height = H; buf.width = LW; buf.height = LH; fundo.width = LW; fundo.height = LH; g.imageSmoothingEnabled = false; pintaFundo(); semeiaTorcida(); J.forEach(j => { j.spr = null; }); }
  }

  /* ---------- fundo parado: céu, morros, arquibancada, pista ---------- */
  function pintaFundo() {
    const c = fg, G = GEO, hor = G.hor;
    const ceu = c.createLinearGradient(0, 0, 0, hor); ceu.addColorStop(0, "#150f2b"); ceu.addColorStop(.55, "#2b1a4a"); ceu.addColorStop(.85, "#5a2a5c"); ceu.addColorStop(1, "#b0503f");
    c.fillStyle = ceu; c.fillRect(0, 0, LW, hor + 1);
    for (let i = 0; i < 70; i++) { const x = rnd(i, 1) * LW | 0, y = rnd(i, 2) * hor * .8 | 0; P(c, x, y, 1, 1, rnd(i, 3) < .2 ? "#fff3c4" : "#9a8fc9"); }        // estrelas
    P(c, LW * .78, Math.max(4, hor * .22), 9, 9, "#f5e9d6"); P(c, LW * .78 + 2, Math.max(4, hor * .22) - 1, 5, 11, "#f5e9d6"); P(c, LW * .78 - 1, Math.max(4, hor * .22) + 2, 11, 5, "#f5e9d6"); P(c, LW * .78 + 5, Math.max(4, hor * .22) + 2, 2, 2, "#d9c9b0");   // lua
    for (let x = 0; x < LW; x++) { const h1 = 10 + Math.sin(x * .045) * 5 + Math.sin(x * .013 + 2) * 8 + (rnd(x >> 4, 9) > .7 ? 5 : 0); P(c, x, hor - 18 - h1, 1, h1 + 18, "#2a1a3d"); }   // morros longe
    for (let i = 0, x = 3; x < LW; i++) { const w = 6 + (rnd(i, 71) * 9 | 0), h2 = 7 + (rnd(i, 72) * 19 | 0), y = hor - 20 - h2; if (rnd(i, 73) < .6) { P(c, x, y, w, h2 + 20, "#1c1230"); P(c, x, y, w, 1, "#2c1d47");
        for (let wy = y + 2; wy < hor - 22; wy += 3) for (let wx = x + 1; wx < x + w - 1; wx += 2) if (rnd(wx * 7 + wy, 74) < .32) P(c, wx, wy, 1, 1, rnd(wx + wy, 75) < .6 ? "#ffd98a" : "#7fb6ff"); } x += w + 1 + (rnd(i, 76) * 6 | 0); }   // 30/11c: prédios ao longe, janelas acesas
    // arquibancada (degraus) e mureta
    const arq = Math.min(24, Math.max(10, hor * .34)), ya = hor - arq;
    for (let r = 0; r < arq; r += 4) P(c, 0, ya + r, LW, 4, r % 8 ? "#3a2638" : "#44303f");
    P(c, 0, hor - 3, LW, 3, "#6b4a3a"); P(c, 0, hor - 3, LW, 1, "#8a6248");
    for (let x = 6; x < LW; x += 22) P(c, x, hor - 3, 2, 3, "#4a3228");
    for (let x = 14, i = 0; x < LW - 30; x += 46, i++) { P(c, x, hor + 4, 30, 7, "#1a1412"); P(c, x + 1, hor + 5, 28, 5, ["#ffc533", "#4aa3ff", "#ff5fa2", "#86c24f"][i % 4]); for (let k = 0; k < 5; k++) P(c, x + 4 + k * 5, hor + 6, 3, 3, "#1a1412"); }   // placas na beira do gramado
    // postes de luz
    [.08, .5, .92].forEach(fx => { const x = Math.round(LW * fx); P(c, x, ya - 16, 2, arq + 13, "#2a2030"); P(c, x - 4, ya - 20, 10, 5, "#3a3044"); P(c, x - 3, ya - 19, 8, 3, "#fff6c4"); });
    // grama e pista
    P(c, 0, hor, LW, 3, "#5e8f35"); P(c, 0, hor, LW, 1, "#86c24f");
    const p0 = G.pista0 - 4, pF = G.pistaF + 4;
    P(c, 0, hor + 3, LW, p0 - hor - 3, "#4a7a2c");
    for (let x = 0; x < LW; x += 3) if (rnd(x, 4) < .3) P(c, x, hor + 3 + (rnd(x, 5) * Math.max(1, p0 - hor - 5) | 0), 1, 1, "#86c24f");
    for (let i = 0; i < G.n; i++) { const y = G.raia(i), a = i === 0 ? p0 : y - G.sp / 2, z = i === G.n - 1 ? pF : y + G.sp / 2; P(c, 0, a, LW, z - a + 1, i % 2 ? "#a06b3c" : "#93603a"); }
    for (let k = 0; k < LW * 3; k++) { const x = rnd(k, 6) * LW | 0, y = p0 + (rnd(k, 7) * (pF - p0) | 0); P(c, x, y, 1, 1, rnd(k, 8) < .5 ? "#7d5330" : "#b98152"); }                // grãos de terra
    for (let i = 1; i < G.n; i++) { const y = Math.round(G.raia(i) - G.sp / 2); for (let x = G.xL - 14; x < G.xC + 14; x += 8) P(c, x, y, 5, 1, "#e9d9bd"); }                      // divisas das raias
    P(c, 0, p0, LW, 1, "#f5e9d6"); P(c, 0, pF, LW, 1, "#f5e9d6");
    [.25, .5, .75].forEach(f => { const x = Math.round(G.xL + (G.xC - G.xL) * f); for (let y = p0 + 2; y < pF - 1; y += 4) P(c, x, y, 1, 2, "#e9d9bd"); });   // 30/11c: marcas de 25, 50 e 75% do caminho
    P(c, G.xL - 15, p0, 2, pF - p0, "#f5e9d6");                                                                                                                                  // largada
    for (let y = p0; y < pF; y += 2) for (let cx = 0; cx < 3; cx++) P(c, G.xC + 12 + cx * 2, y, 2, 2, ((y - p0) / 2 + cx) % 2 ? "#1a1412" : "#f5e9d6");                        // chegada quadriculada
    P(c, G.xC + 11, p0 - 30, 2, 30, "#3a2a22"); P(c, G.xC + 19, p0 - 30, 2, 30, "#3a2a22");                                                                                      // mastro da bandeira de chegada
    for (let y = 0; y < 8; y += 2) for (let x = 0; x < 8; x += 2) P(c, G.xC + 21 + x, p0 - 30 + y, 2, 2, (x + y) / 2 % 2 ? "#1a1412" : "#f5e9d6");
    // chão abaixo da pista
    P(c, 0, pF + 1, LW, 3, "#5e8f35"); P(c, 0, pF + 4, LW, LH - pF, "#4a2f1b");
    for (let k = 0; k < LW * 2; k++) { const x = rnd(k, 16) * LW | 0, y = pF + 5 + (rnd(k, 17) * Math.max(1, LH - pF - 5) | 0); P(c, x, y, 2, 1, rnd(k, 18) < .5 ? "#5b3a22" : "#3d2616"); }
    capricho(c, G, hor, p0, pF);   // 23/12: mais detalhe no fundo parado
  }
  /* 23/12 (pedido do quito): cenário da Velocidade caprichado. Tudo no fundo parado (pintado uma vez), então não pesa por quadro:
     nuvens finas iluminadas pela lua, fachos de luz dos refletores, grama aparada em faixas com florzinhas, marcas de pegada no meio
     de cada raia, e embaixo da pista uma cerca branca com arbustos, flores e cones. */
  function capricho(c, G, hor, p0, pF) {
    const arq = Math.min(24, Math.max(10, hor * .34)), ya = hor - arq;
    for (let i = 0; i < 5; i++) { const cx = rnd(i, 81) * LW, cy = Math.max(3, hor * (.08 + rnd(i, 82) * .32)), w = 18 + (rnd(i, 83) * 30 | 0);    // nuvens finas
      for (let k = 0; k < w; k++) { const t = k / (w - 1), hh = Math.round(Math.sin(t * Math.PI) * 2.4); if (hh > 0) P(c, cx + k, cy - hh, 1, hh, "#3a2a5c"); P(c, cx + k, cy, 1, 1, "#2e2050"); if (hh > 1) P(c, cx + k, cy - hh, 1, 1, "#6a5a8e"); } }
    c.save(); c.globalAlpha = .07; c.fillStyle = "#fff6c4";                                                                                    // fachos de luz dos refletores
    [.08, .5, .92].forEach(fx => { const x = Math.round(LW * fx) + 1, y = ya - 18; c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x + 3, y); c.lineTo(x + LW * .12, hor + 2); c.lineTo(x - LW * .12, hor + 2); c.closePath(); c.fill(); });
    c.restore();
    for (let x = 0; x < LW; x += 16) P(c, x, hor + 3, 8, Math.max(0, p0 - hor - 3), "#528532");                                             // grama aparada em faixas
    for (let k = 0; k < LW / 6; k++) { const x = rnd(k, 84) * LW | 0, y = hor + 4 + (rnd(k, 85) * Math.max(1, p0 - hor - 7) | 0); P(c, x, y, 1, 1, ["#ffd257", "#ff8fb1", "#fff3d6"][k % 3]); }   // florzinhas
    for (let i = 0; i < G.n; i++) { const y = Math.round(G.raia(i) - 2); for (let x = G.xL - 10; x < G.xC + 10; x += 5) if (rnd(x, i + 90) < .55) P(c, x, y + (x / 5 & 1), 2, 1, "rgba(60,36,18,.35)"); }   // pegadas no meio da raia
    const yc = pF + 6;                                                                                                                              // cerca branca
    if (LH - yc > 12) {
      P(c, 0, yc + 2, LW, 1, "#f5e9d6"); P(c, 0, yc + 6, LW, 1, "#f5e9d6"); P(c, 0, yc + 3, LW, 1, "rgba(0,0,0,.25)"); P(c, 0, yc + 7, LW, 1, "rgba(0,0,0,.25)");
      for (let x = 2; x < LW; x += 10) { P(c, x, yc, 2, 10, "#f5e9d6"); P(c, x + 1, yc, 1, 10, "#c9bba4"); P(c, x, yc + 10, 2, 1, "rgba(0,0,0,.3)"); }
      for (let x = -4, i = 0; x < LW; i++) { const r = 4 + (rnd(i, 91) * 4 | 0), cy = yc + 12 + r;                                               // arbustos
        for (let dy = -r; dy <= r; dy++) { const w = Math.round(Math.sqrt(r * r - dy * dy) * 1.3); P(c, x + r - w, cy + dy, w * 2, 1, dy < -r * .3 ? "#4f8a2e" : dy > r * .4 ? "#24401a" : "#36602a"); }
        if (rnd(i, 92) < .4) { P(c, x + r - 1, cy - r + 2, 1, 1, "#ff8fb1"); P(c, x + r + 2, cy - 1, 1, 1, "#ffd257"); }
        x += r * 2 + (rnd(i, 93) * 10 | 0); }
      [.18, .62, .86].forEach((fx, i) => { const x = Math.round(LW * fx), y = yc + 13 + i % 2; P(c, x, y + 5, 7, 1, "#c84a1c"); P(c, x + 1, y + 2, 5, 3, "#ff7a2a"); P(c, x + 2, y, 3, 2, "#ff7a2a"); P(c, x + 1, y + 2, 5, 1, "#f5e9d6"); P(c, x + 3, y - 1, 1, 1, "#ff7a2a"); });   // cones
    }
  }
  function semeiaTorcida() {
    torcida = []; const G = GEO, arq = Math.min(24, Math.max(10, G.hor * .34)), ya = G.hor - arq;
    for (let r = 0; r + 5 < arq; r += 4) for (let x = 3 + (r % 8 ? 2 : 0); x < LW - 3; x += 5) if (rnd(x, r + 21) < .86) torcida.push({ x, y: ya + r + 1, c: CORES[(rnd(x, r + 31) * CORES.length) | 0], f: rnd(x, r + 41) * 6.28, p: ["#f2c9a0", "#c98a5a", "#8a5a3c", "#f7dcc0"][(rnd(x, r + 51) * 4) | 0] });
  }

  /* ---------- bichos ---------- */
  function visual(u, eu) { if (eu) return undefined; const h = hash(String(u)); return { bicho: BICHOS[h % BICHOS.length], chapeu: CAPAS[(h >>> 8) % CAPAS.length], rosto: "semRosto" }; }
  function sprites(j) {
    if (j.spr || !O.bicho) return j.spr; const esc = GEO.kS * 2, uso = visual(j.u, j.eu);   // desenhado direto no tamanho da tela (nítido)
    try { j.spr = { idle: O.bicho(undefined, esc, uso), dig: O.bicho("dig", esc, uso), blink: O.bicho("blink", esc, uso) }; }
    catch (e) { try { j.spr = { idle: O.bicho(undefined, esc), dig: O.bicho("dig", esc), blink: O.bicho("blink", esc) }; } catch (e2) { j.spr = null; } }
    return j.spr;
  }
  const maxPts = e => Math.max(1, e.modo === "vel1" ? e.total : e.total * Math.max(1, e.n));

  /* ---------- novidades da sala ---------- */
  function atualiza(e) {
    const antes = E; E = e; if (!vivo) return;
    const mx = maxPts(e), vistos = new Set();
    e.jog.forEach((p, i) => { vistos.add(p.u); let j = J.get(p.u);
      if (!j) { j = { u: p.u, eu: p.eu, x: p.pts / mx, alvo: p.pts / mx, pulo: 0, vy: 0, ok: false, okT: 0, coroa: 0, corre: 0, pisca: rnd(i, 61) * 3, seed: hash(String(p.u)) % 1000 }; J.set(p.u, j); }
      j.nome = p.nome; j.pts = p.pts; j.raia = i; j.eu = p.eu;
      if (p.ok && !j.ok && e.fase === "go") { j.okT = relogio; j.vy = -62; textos.push({ u: p.u, txt: "✓", cor: "#86c24f", t: 0, dur: 1.1, dy: -4 }); for (let k = 0; k < 6; k++) parts.push(estrela(j, "#ffd257")); }
      j.ok = p.ok; if (e.fase !== "res") j.alvo = p.pts / mx; });
    J.forEach((j, u) => { if (!vistos.has(u)) J.delete(u); });
    if (antes && antes.rodada !== e.rodada) { J.forEach(j => { j.ok = false; j.coroa = 0; }); luzVerde = 0; }
    const kr = e.fase === "res" ? e.rodada + "|" + (e.res ? e.res.length : 0) : "";
    if (kr && kr !== ultRes) { ultRes = kr; resultado(e); } else if (!kr) ultRes = "";
    if (!antes || antes.n !== e.n || antes.jog.length !== e.jog.length) chave = "";
  }
  function resultado(e) {
    const mx = maxPts(e), res = e.res || [];
    res.forEach((r, i) => { const j = J.get(r.u); if (!j) return; j.alvo = j.pts / mx; j.corre = .25 + i * .18;                              // sai um de cada vez, na ordem de chegada
      textos.push({ u: r.u, txt: "+" + r.p + " · " + O.fmtSeg(r.ms) + " s", cor: i === 0 ? "#ffd257" : "#f5e9d6", t: -(.25 + i * .18), dur: 2.6, dy: 0 });
      if (i === 0) { j.coroa = 3.4; vibra = 2.2; for (let k = 0; k < 26; k++) parts.push(confete());
        if (!O.reduz) for (let k = 0; k < 3; k++) fogos.push({ x: LW * (.18 + Math.random() * .64), y: Math.max(6, GEO.hor * (.12 + Math.random() * .3)), r: 9 + Math.random() * 8, t: -.15 - k * .28, cor: CORES[(Math.random() * CORES.length) | 0] }); } });
    if (!res.length) vibra = 0;
  }
  const xDe = j => GEO.xL + (GEO.xC - GEO.xL) * clamp(j.x, 0, 1);
  const estrela = (j, cor) => ({ x: xDe(j), y: GEO.raia(j.raia) - GEO.sh * .7, vx: (Math.random() - .5) * 60, vy: -30 - Math.random() * 50, g: 120, t: 0, dur: .5 + Math.random() * .3, cor, s: 1 });
  const confete = () => ({ x: Math.random() * LW, y: GEO.hor - 30 - Math.random() * 20, vx: (Math.random() - .5) * 30, vy: 10 + Math.random() * 30, g: 30, t: 0, dur: 2 + Math.random() * 1.2, cor: CORES[(Math.random() * CORES.length) | 0], s: Math.random() < .5 ? 1 : 2, gira: 1 });
  const poeira = j => ({ x: xDe(j) - GEO.sw * .32, y: GEO.raia(j.raia) - 1, vx: -18 - Math.random() * 26, vy: -8 - Math.random() * 16, g: 26, t: 0, dur: .32 + Math.random() * .25, cor: Math.random() < .5 ? "#c99a6a" : "#e0b98a", s: Math.random() < .4 ? 2 : 1 });

  /* ---------- um quadro ---------- */
  function quadro(agoraMs) {
    if (!vivo) return; raf = requestAnimationFrame(quadro);
    const dt = Math.min(.05, Math.max(0, (agoraMs - ult) / 1000)); ult = agoraMs; relogio += dt;
    if ((medeT -= dt) <= 0) { medeT = .5; mede(); }
    if (!E || !GEO) return;
    const G = GEO, c = b, parado = O.reduz, agora = O.agora(), falta = (E.fim - agora) / 1000, largada = (E.t0 - agora) / 1000, emJogo = E.fase === "go" && largada <= 0 && falta > 0;
    c.drawImage(fundo, 0, 0);
    // refletores varrendo o céu
    if (!parado) { c.save(); c.globalCompositeOperation = "lighter";
      [[.08, .9], [.5, 1.4], [.92, 1.1]].forEach(([fx, v], i) => { const x = LW * fx, a = Math.sin(relogio * v + i * 2) * .5 - Math.PI / 2, L = G.hor * 1.1;
        c.fillStyle = "rgba(255,240,180,.07)"; c.beginPath(); c.moveTo(x, G.hor - 24); c.lineTo(x + Math.cos(a - .13) * L, G.hor - 24 + Math.sin(a - .13) * L); c.lineTo(x + Math.cos(a + .13) * L, G.hor - 24 + Math.sin(a + .13) * L); c.closePath(); c.fill(); });
      c.restore(); }
    // bandeirinhas
    { const y = Math.max(2, G.hor - Math.min(24, Math.max(10, G.hor * .34)) - 9); for (let x = 2, i = 0; x < LW; x += 9, i++) { const d = parado ? 0 : Math.round(Math.sin(relogio * 3 + i * .9) * 1); P(c, x, y + Math.round(Math.sin(x * .06) * 2), 9, 1, "#1a1412"); P(c, x + 2, y + 1 + Math.round(Math.sin(x * .06) * 2), 5, 2 + d, CORES[i % CORES.length]); P(c, x + 3, y + 3 + d + Math.round(Math.sin(x * .06) * 2), 3, 1, CORES[i % CORES.length]); } }
    // torcida: balança; vibra quando alguém marca
    vibra = Math.max(0, vibra - dt);
    torcida.forEach(t => { const pul = parado ? 0 : (vibra > 0 ? Math.abs(Math.sin(relogio * 11 + t.f)) * 3 : (Math.sin(relogio * 2.2 + t.f) > .6 ? 1 : 0)); P(c, t.x, t.y - pul, 3, 2, t.p); P(c, t.x - (vibra > 0 && !parado ? 1 : 0), t.y + 2 - pul, 3 + (vibra > 0 && !parado ? 2 : 0), 2, t.c); });
    // 30/11c: flashes das câmeras na torcida (mais quando alguém marca)
    if (!parado && torcida.length) { const nf = vibra > 0 ? 8 : 2; for (let i = 0; i < nf; i++) { const k = Math.floor(relogio * 8) * 31 + i * 17, tt = torcida[(rnd(k, 81) * torcida.length) | 0]; if (tt && rnd(k, 82) < (vibra > 0 ? .9 : .4)) { P(c, tt.x, tt.y - 1, 3, 3, "#ffffff"); P(c, tt.x - 1, tt.y, 5, 1, "#fff6c4"); P(c, tt.x + 1, tt.y - 2, 1, 5, "#fff6c4"); } } }
    // 30/11c: dirigível passando devagar (o nome vai escrito por cima, mais abaixo)
    if (!parado) { if (dirig.espera > 0) { dirig.espera -= dt; if (dirig.espera <= 0) dirig.x = -40; } else { dirig.x += dt * 7; if (dirig.x > LW + 40) dirig.espera = 14 + rnd(Math.floor(relogio), 83) * 12; }
      if (dirig.espera <= 0) { const x = Math.round(dirig.x), y = Math.round(Math.max(3, G.hor * .12) + Math.sin(relogio * .7) * 1.5); dirig.y = y;
        P(c, x - 13, y + 2, 26, 6, "#b8b0cc"); P(c, x - 16, y + 3, 32, 4, "#b8b0cc"); P(c, x - 13, y + 1, 26, 1, "#d8d2e6"); P(c, x - 11, y, 22, 1, "#d8d2e6"); P(c, x - 13, y + 8, 26, 1, "#8f86b8"); P(c, x - 10, y + 9, 20, 1, "#8f86b8");
        P(c, x - 19, y + 1, 4, 3, "#ff5a36"); P(c, x - 19, y + 6, 4, 3, "#ff5a36"); P(c, x - 4, y + 10, 8, 3, "#3a3044"); P(c, x - 3, y + 11, 2, 1, "#fff6c4"); P(c, x + 1, y + 11, 2, 1, "#fff6c4"); } }
    // 30/11c: fogos quando alguém é o mais rápido da rodada
    fogos = fogos.filter(f => (f.t += dt) < 1.25);
    fogos.forEach(f => { if (f.t < 0) return; const p = f.t / 1.25, r = (1 - Math.pow(1 - Math.min(1, p * 1.6), 3)) * f.r; c.globalAlpha = clamp(1.5 - p * 1.5, 0, 1);
      for (let i = 0; i < 16; i++) { const a = i * .3927 + f.x, cs = Math.cos(a), sn = Math.sin(a); P(c, f.x + cs * r, f.y + sn * r + p * p * 9, 1, 1, i % 2 ? f.cor : "#fff6c4"); if (p > .12) P(c, f.x + cs * r * .6, f.y + sn * r * .6 + p * p * 7, 1, 1, f.cor); }
      if (p < .12) P(c, f.x - 1, f.y - 1, 3, 3, "#ffffff"); });
    c.globalAlpha = 1;
    // 30/11c: a raia de quem está na frente fica dourada
    { const lid = [...J.values()].filter(j => j.pts > 0).sort((a, z) => z.pts - a.pts || a.raia - z.raia)[0]; if (lid && G.n > 1) { const y = G.raia(lid.raia), a = lid.raia === 0 ? G.pista0 - 3 : y - G.sp / 2, z = lid.raia === G.n - 1 ? G.pistaF + 3 : y + G.sp / 2; c.fillStyle = `rgba(255,197,51,${parado ? .1 : .08 + .04 * Math.sin(relogio * 3)})`; c.fillRect(G.xL - 13, Math.round(a) + 1, G.xC - G.xL + 25, Math.round(z - a) - 1); } }
    // últimos 3 segundos: as bordas da pista piscam
    if (emJogo && falta <= 3 && (parado || Math.floor(relogio * 5) % 2 === 0)) { P(c, 0, G.pista0, LW, 1, "#ff5a36"); P(c, 0, G.pistaF, LW, 1, "#ff5a36"); }
    // semáforo da largada
    if (E.fase === "go" && largada > -1.2) { const x = G.xL - 22, y = G.pista0 - 26, n = largada > 0 ? Math.ceil(largada) : 0;
      P(c, x + 2, y + 16, 2, 10, "#2a2030"); P(c, x, y, 6, 17, "#1a1412");
      P(c, x + 1, y + 1, 4, 4, n >= 2 ? "#ff3b30" : "#4a1a16"); P(c, x + 1, y + 6, 4, 4, n === 1 ? "#ffc533" : "#4a3a12"); P(c, x + 1, y + 11, 4, 4, n === 0 ? "#5fe05a" : "#143a14");
      if (n === 0 && luzVerde === 0) luzVerde = relogio; }
    // bichos: aqui só o movimento e a sombra (no grão do fundo); o desenho vai direto na tela, mais abaixo
    const lista = [...J.values()].sort((a, z) => a.raia - z.raia);
    lista.forEach(j => {
      const yb = G.raia(j.raia);
      if (j.corre > 0) j.corre -= dt;
      const indo = j.corre <= 0 && j.alvo - j.x > .0015; j.indo = indo;
      if (indo) { const v = Math.max(.16, (j.alvo - j.x) * 2.4); j.x = Math.min(j.alvo, j.x + v * dt); if (!parado && Math.random() < dt * 34) parts.push(poeira(j)); if (j.pulo === 0 && j.vy === 0) j.vy = -30; }
      else if (j.x > j.alvo) j.x = j.alvo;
      if (parado) j.x = j.alvo;
      if (j.vy !== 0 || j.pulo < 0) { j.vy += 420 * dt; j.pulo += j.vy * dt; if (j.pulo >= 0) { j.pulo = 0; j.vy = indo ? -30 : 0; } }
      if (j.coroa > 0) j.coroa -= dt;
      const x = xDe(j), sw = G.sw * (.56 + j.pulo * .004);
      c.fillStyle = "rgba(0,0,0,.28)"; c.fillRect(Math.round(x - sw / 2), yb - 1, Math.round(sw), 2); c.fillRect(Math.round(x - sw / 2) + 2, yb + 1, Math.max(1, Math.round(sw) - 4), 1);
      if (j.eu) P(c, x - G.sw * .34, yb + 2, G.sw * .68, 1, "#ffc533");                                                                 // a sua raia
    });
    // partículas
    parts = parts.filter(p => (p.t += dt) < p.dur);
    parts.forEach(p => { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; c.globalAlpha = clamp(1.4 - p.t / p.dur * 1.4, 0, 1); P(c, p.x, p.y, p.gira && Math.floor(p.t * 12) % 2 ? 1 : p.s, p.s, p.cor); });
    c.globalAlpha = 1;
    if (luzVerde && relogio - luzVerde < .35 && !parado) { c.fillStyle = `rgba(255,255,255,${(.35 - (relogio - luzVerde)) * .5})`; c.fillRect(0, 0, LW, LH); }
    // passa pra tela e escreve os textos em resolução cheia (letra nítida)
    g.clearRect(0, 0, W, H); g.drawImage(buf, 0, 0, LW * U, LH * U);
    { const f0 = px => `${px}px Silkscreen, "Courier New", monospace`; g.textBaseline = "middle"; g.textAlign = "center";                                   // 30/11c
      g.font = f0(Math.max(9, Math.round(U * 3.6))); g.fillStyle = "#f5e9d655"; [...J.values()].forEach(j => g.fillText(String(j.raia + 1), (G.xL - 8) * U, (G.raia(j.raia) - Math.min(G.sp, G.sh) * .32) * U));   // número da raia
      g.font = f0(Math.max(8, Math.round(U * 3))); g.fillStyle = "#f5e9d680"; [25, 50, 75].forEach(n => g.fillText(n + "%", (G.xL + (G.xC - G.xL) * n / 100) * U, (G.pistaF + 5) * U));
      if (!O.reduz && dirig.espera <= 0 && dirig.y != null) { g.font = f0(Math.max(7, Math.round(U * 2.6))); g.fillStyle = "#3a2a55"; g.fillText("TOUPIX", Math.round(dirig.x) * U, (dirig.y + 5) * U); } }
    // os bichos, do fundo pra frente (direto na tela), com coroa e "já respondeu"
    const agacha = E.fase === "go" && largada > 0 && largada < 1 && !parado ? U : 0, R = (x, y, w, h, cor) => { g.fillStyle = cor; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    lista.forEach(j => { const spr = sprites(j), xs = xDe(j) * U, ys = G.raia(j.raia) * U, pul = j.pulo * U, bal = parado || j.indo ? 0 : Math.round(Math.sin(relogio * 2.4 + j.seed) * .6) * U, shS = 50 * G.kS;
      if (spr) { const q = j.indo ? (Math.floor(relogio * 12) % 2 ? spr.dig : spr.idle) : ((relogio + j.pisca) % 3.3 < .13 ? spr.blink : (j.ok && E.fase === "go" && Math.floor(relogio * 3 + j.seed) % 4 === 0 ? spr.dig : spr.idle));
        g.drawImage(q, Math.round(xs - q.width / 2), Math.round(ys - q.height + 2 * U + pul + bal + agacha)); }
      else R(xs - 8 * U, ys - 22 * U + pul, 16 * U, 22 * U, CORES[j.raia % CORES.length]);
      if (j.coroa > 0) { const cy = ys - shS - 7 * U + pul + Math.round(Math.sin(relogio * 6) * 1.5) * U; R(xs - 5 * U, cy + 3 * U, 10 * U, 3 * U, "#ffc533"); [-5, -1, 3].forEach(d => R(xs + d * U, cy, 2 * U, 3 * U, "#ffc533")); R(xs - U, cy + 4 * U, 2 * U, U, "#e0332a"); R(xs - 5 * U, cy + 6 * U, 10 * U, U, "#c98a16"); }
      if (j.ok && E.fase === "go") { const bx = xs + 26 * G.kS * .62, by = ys - shS + 4 * U + pul; R(bx, by, 7 * U, 7 * U, "#1a1412"); R(bx + U, by + U, 5 * U, 5 * U, "#5fe05a"); R(bx + 2 * U, by + 4 * U, U, U, "#0e3a12"); R(bx + 3 * U, by + 5 * U, U, U, "#0e3a12"); R(bx + 4 * U, by + 4 * U, U, U, "#0e3a12"); R(bx + 5 * U, by + 3 * U, U, U, "#0e3a12"); }   // já respondeu
    });
    const fonte = px => `${px}px Silkscreen, "Courier New", monospace`, fs = Math.max(11, Math.round(U * 4.4));
    g.textBaseline = "middle"; g.font = fonte(fs);
    const ordem = [...lista].sort((a, z) => z.pts - a.pts || a.raia - z.raia);
    lista.forEach(j => { const yb = G.raia(j.raia) * U, col = ordem.indexOf(j) + 1, alt = Math.min(fs + 6, Math.max(fs + 2, G.sp * U - 2)), y = yb - alt / 2 - U * 2, w = G.nomeW * U - 6;
      g.fillStyle = j.eu ? "#3a2a08ee" : "#120c08d9"; g.fillRect(3, y - alt / 2, w, alt); g.fillStyle = j.eu ? "#ffc533" : "#5a4636"; g.fillRect(3, y - alt / 2, U, alt);
      g.textAlign = "left"; g.fillStyle = j.eu ? "#ffd257" : "#f5e9d6"; let nome = j.nome || "?"; const pts = String(j.pts), wp = g.measureText(pts).width + 4, wn = w - wp - U * 3 - g.measureText(col + "º ").width;
      while (nome.length > 1 && g.measureText(nome).width > wn) nome = nome.slice(0, -2) + "…";
      g.fillStyle = "#a89684"; g.fillText(col + "º", 3 + U * 2, y + 1); g.fillStyle = j.eu ? "#ffd257" : "#f5e9d6"; g.fillText(nome, 3 + U * 2 + g.measureText(col + "º ").width, y + 1);
      g.textAlign = "right"; g.fillStyle = "#ffc533"; g.fillText(pts, w, y + 1); });
    // "+pontos · tempo" e ✓ subindo
    textos = textos.filter(t => (t.t += dt) < t.dur);
    g.font = fonte(Math.round(fs * 1.15));
    textos.forEach(t => { if (t.t < 0) return; const j = J.get(t.u); if (!j) return; const larg = g.measureText(t.txt).width, xs = xDe(j) * U, dir = xs + 26 * G.kS * .8 + larg + 8 < W;   // ao lado do bicho (do outro lado, se não couber)
      g.textAlign = dir ? "left" : "right"; const x = xs + (dir ? 1 : -1) * 26 * G.kS * .8, y = (G.raia(j.raia) - G.sh * (t.txt === "✓" ? .95 : .5) + t.dy) * U - (parado ? 0 : Math.min(1, t.t / .5) * 4 * U);
      g.globalAlpha = clamp((t.dur - t.t) / .4, 0, 1); g.lineWidth = Math.max(3, U); g.strokeStyle = "#120c08"; g.strokeText(t.txt, x, y); g.fillStyle = t.cor; g.fillText(t.txt, x, y); });
    g.globalAlpha = 1;
    // placas "LARGADA" e "CHEGADA"
    g.font = fonte(Math.max(8, Math.round(U * 3.2))); g.fillStyle = "#f5e9d6b3"; g.textAlign = "left"; const pt = O.lang() !== "en"; g.fillText(pt ? "LARGADA" : "START", (G.xL - 13) * U, (G.pistaF + 5) * U); g.textAlign = "right"; g.fillText(pt ? "CHEGADA" : "FINISH", (G.xC + 18) * U, (G.pistaF + 5) * U);
  }

  /* ---------- o que o jogo chama ---------- */
  const VEL = {
    opcoes(o) { O = { ...O, ...o }; },
    monta(pai) { if (cv) return; estilo(); cv = document.createElement("canvas"); cv.id = "velCena"; cv.setAttribute("aria-hidden", "true"); pai.appendChild(cv); g = cv.getContext("2d");
      buf = document.createElement("canvas"); b = buf.getContext("2d"); fundo = document.createElement("canvas"); fg = fundo.getContext("2d");
      addEventListener("resize", () => { if (vivo) { chave = ""; mede(); } }); },
    entra() { if (!cv || vivo) return; vivo = true; J.clear(); parts = []; textos = []; fogos = []; dirig = { x: -60, espera: 5 }; vibra = 0; luzVerde = 0; ultRes = ""; chave = ""; E = null; GEO = null; ult = performance.now(); medeT = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(quadro); },
    atualiza(e) { if (!cv) return; if (!vivo) VEL.entra(); if (!GEO) { E = e; mede(); E = null; } atualiza(e); },
    sai() { vivo = false; cancelAnimationFrame(raf); raf = 0; J.clear(); parts = []; textos = []; fogos = []; E = null; if (g) g.clearRect(0, 0, W, H); },
    vivo: () => vivo, _estado: () => ({ E, GEO, n: J.size, parts: parts.length })
  };
  window.VEL_CENA = VEL;
})();
