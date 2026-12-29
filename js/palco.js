/* ================= 27/12: PALCO — a cena dos dois modos de sala novos (pedido do Mateus) =================
   Proibido Digitar e Acerta ou Explode usam a mesma cena: os bichos de todo mundo GRANDES no meio da tela (cada um com o
   bicho e a roupa dele), o nome em cima, as vidas embaixo do nome, e a pessoa da vez com seta, luz e balão do que está digitando.
   Em volta fica só o necessário: em cima a categoria e as casas (ou o teclado de letras), embaixo o campo de resposta e o relógio.
     - PALCO.entra({ arena })   arena = false: todos lado a lado em plataformas (Proibido Digitar)
                                arena = true:  a pessoa da vez no meio e dois bichos da masmorra nas pontas (Acerta ou Explode)
     - PALCO.mostra({ jog, vez, fala, ini, fim })   o que desenhar agora (os modos chamam a cada mudança da sala)
     - PALCO.fx(nome, { u, letra })   "ok" (pulinho), "dano" (treme e pisca vermelho), "ataque" (os bichos avançam e explodem), "bloco" (a letra cai e some em fumaça)
   O cenário tem camadas (céu, nuvens, morros, árvores, grama, terra e caverna com minérios) e segue o feriado do dia (js/feriados.js, se existir).
   Tudo é desenhado por código, em pixel art, com os bichos do próprio Toupix. Com "menos animação" as nuvens e as partículas param.
   No celular a cena encolhe pra caber em cima do teclado (visualViewport) e, com muita gente, os bichos ficam em duas fileiras.
   Pra desligar os dois modos de uma vez: PALCO_LIGADO = false. */
const PALCO_LIGADO = true;
var PALCO = (() => {
  if (!PALCO_LIGADO) return null;
  const S = { on:false, arena:false, W:0, H:0, u:3, fundo:null, fundoK:"", jog:[], vez:null, fala:"", ini:0, fim:0, fx:[], part:[], anim:{}, spr:new Map(), raf:0, cv:null, g:null, envia:null, digita:null, avisoAte:0, flash:0, seg:-1, bichoP:0, ataque:0, vez0:null, vezT:0 };
  const calmo = () => { try { return V6.calmo(); } catch (e) { return false; } };
  const agora = () => { try { return FB.now(); } catch (e) { return Date.now(); } };
  const el = id => document.getElementById(id);

  /* ---------- as peças da tela (HTML) ---------- */
  function monta() {
    if (el("palco")) return;
    const d = document.createElement("div"); d.id = "palco"; d.className = "hide";
    d.innerHTML = `<canvas id="palcoC" aria-hidden="true"></canvas>
      <div id="pcTopo"><div id="pcCat"></div><div id="pcSub"></div><div id="pcGrade"></div><div id="pcResta"></div></div>
      <div id="pcBaixo"><div id="pcMsg" role="status" aria-live="polite"></div>
        <div id="pcVoto" class="hide"><span id="pcVotoW"></span><button class="btn" id="pcVale" type="button"></button><button class="btn lava" id="pcNao" type="button"></button></div>
        <form id="pcBarra" autocomplete="off"><span id="pcTempo">0</span><input id="pcIn" type="text" maxlength="40" enterkeyhint="send" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Resposta"><button class="btn lava" id="pcVai" type="submit">▶</button></form>
        <div id="pcFita"><i></i></div><div id="pcSelo"></div></div>`;
    document.body.appendChild(d);
    S.cv = el("palcoC"); S.g = S.cv.getContext("2d");
    el("pcBarra").onsubmit = e => { e.preventDefault(); const i = el("pcIn"), t = i.value.replace(/\s+/g, " ").trim(); if (!t || i.disabled) return; if (S.envia && S.envia(t) !== false) i.value = ""; };   // o celular põe espaço no fim depois de completar a palavra: sai aqui
    el("pcIn").addEventListener("input", () => { if (S.digita) S.digita(el("pcIn").value); });
    addEventListener("resize", mede); if (window.visualViewport) { visualViewport.addEventListener("resize", mede); visualViewport.addEventListener("scroll", mede); }
  }
  // o tamanho: no celular, com o teclado aberto, vale só a parte da tela que sobra em cima dele
  function mede() {
    if (!S.on) return; const vv = window.visualViewport, W = Math.round(vv ? vv.width : innerWidth), H = Math.round(vv ? vv.height : innerHeight), p = el("palco");
    p.style.height = H + "px"; p.style.top = (vv ? Math.round(vv.offsetTop) : 0) + "px";
    if (W === S.W && H === S.H) return; S.W = W; S.H = H; S.u = W < 560 ? 2 : W < 1100 ? 3 : 4; S.cv.width = W; S.cv.height = H; S.g.imageSmoothingEnabled = false; S.fundo = null; p.classList.toggle("pcBaixa", H < 520);
  }

  /* ---------- o cenário parado: céu, morros, árvores, grama, terra e caverna (desenhado uma vez por tamanho, tema e modo) ---------- */
  const rng = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const TEMAS = {   // cores do cenário; o feriado do dia pode trocar (FERIADOS.palco)
    dia:{ ceu:["#3f8fd8", "#62aee8", "#8fcaf2", "#c4e6fa"], sol:"#fff1a8", morro:["#5f9a6a", "#4d8558"], arvore:["#2f6b3a", "#3f8448", "#5a3d26"], grama:["#58b04a", "#7fd05f", "#3d8a37"], terra:["#8a5a34", "#74492a", "#9c6a3e"], pedra:["#55525e", "#444150", "#6a6676"], noite:0 },
    noite:{ ceu:["#0b1030", "#141a44", "#232a60", "#3a3a7a"], sol:"#f3f0dc", morro:["#28345e", "#1e2848"], arvore:["#15263a", "#1e3448", "#2a2030"], grama:["#2f6a48", "#3f8458", "#1f4a34"], terra:["#5a3d2c", "#4a3024", "#6a4a34"], pedra:["#3a3846", "#2c2a38", "#4c4a5a"], noite:1 } };
  const temaAgora = () => { try { const f = window.FERIADOS && FERIADOS.palco && FERIADOS.palco(); if (f) return f; } catch (e) {} return S.arena ? { ...TEMAS.noite, id:"noite" } : { ...TEMAS.dia, id:"dia" }; };
  function chaoY() { return Math.round(S.H * (S.arena ? .7 : .66) / S.u) * S.u; }
  const CEN = () => (S.cenario && typeof PALCO_CENARIOS !== "undefined" && PALCO_CENARIOS) || null;   // 28/12: o modo pode pedir um cenário próprio (cenario:"show" na ficha dele)
  function pintaFundo() {
    if (CEN()) { const k = [S.W, S.H, S.cenario].join("|"); if (S.fundo && S.fundoK === k) return; try { S.fundo = CEN().fundo(S.cenario, S.W, S.H, S.u, chaoY()); S.fundoK = k; S.tema = { noite:1, id:S.cenario }; return; } catch (e) { console.error("[palco] cenário", e); S.cenario = null; } }
    const T = temaAgora(), k = [S.W, S.H, S.arena, T.id].join("|"); if (S.fundo && S.fundoK === k) return; S.fundoK = k; S.tema = T;
    const c = S.fundo = document.createElement("canvas"), W = S.W, H = S.H, u = S.u, g = c.getContext("2d"), r = rng(77), y0 = chaoY(); c.width = W; c.height = H;
    const R = (x, y, w, h, cor) => { g.fillStyle = cor; g.fillRect(Math.round(x / u) * u, Math.round(y / u) * u, Math.max(u, Math.round(w / u) * u), Math.max(u, Math.round(h / u) * u)); };
    // céu em faixas (pixel art: degrau, não degradê liso)
    const fa = 14; for (let i = 0; i < fa; i++) { const t = i / (fa - 1), a = T.ceu[Math.min(T.ceu.length - 1, Math.floor(t * (T.ceu.length - 1)))], b = T.ceu[Math.min(T.ceu.length - 1, Math.ceil(t * (T.ceu.length - 1)))], m = t * (T.ceu.length - 1) % 1;
      g.fillStyle = mistura(a, b, m); g.fillRect(0, Math.floor(y0 * i / fa), W, Math.ceil(y0 / fa) + 1); }
    if (T.noite) for (let i = 0; i < 90; i++) { g.fillStyle = r() < .2 ? "#fff" : "#b8c4f0"; g.globalAlpha = .35 + r() * .6; g.fillRect(Math.floor(r() * W / u) * u, Math.floor(r() * y0 * .7 / u) * u, u, u); } g.globalAlpha = 1;
    { const cx = W * .82, cy = y0 * .2, rr = (W < 560 ? 9 : 12) * u; for (let y = -rr; y <= rr; y += u) for (let x = -rr; x <= rr; x += u) if (x * x + y * y <= rr * rr) R(cx + x, cy + y, u, u, x * x + y * y > rr * rr * .72 ? mistura(T.sol, T.ceu[1], .35) : T.sol);
      if (T.noite) [[-4, -3, 3], [3, 2, 2], [-1, 5, 2]].forEach(([x, y, t]) => R(cx + x * u, cy + y * u, t * u, t * u, mistura(T.sol, "#8890b0", .55))); }
    // morros ao longe (duas fileiras) e árvores do meio
    [[.5, 0, .30], [.38, 1, .19]].forEach(([amp, i, base]) => { for (let x = 0; x < W; x += u) { const h = (Math.sin(x / (W * .19) + i * 2.1) * .5 + Math.sin(x / (W * .07) + i) * .22 + .9) * y0 * base * amp + y0 * base * .5; R(x, y0 - h, u, h, T.morro[i]); } });
    const na = Math.max(5, Math.round(W / 150)); for (let i = 0; i < na; i++) { const x = (i + .2 + r() * .6) * W / na, th = (9 + r() * 7) * u, cw = (7 + r() * 5) * u; if (Math.abs(x - W / 2) < W * .06 && S.arena) continue;
      R(x - u, y0 - th * .45, 2 * u, th * .45, T.arvore[2]); for (let k = 0; k < 4; k++) { const w = cw * (1 - k * .2); R(x - w / 2, y0 - th * .4 - (k + 1) * th * .16, w, th * .2, T.arvore[k % 2]); } }
    // grama, terra em camadas, pedra e caverna com minérios
    R(0, y0, W, 3 * u, T.grama[1]); R(0, y0 + 3 * u, W, 2 * u, T.grama[0]); for (let x = 0; x < W; x += u) if (r() < .3) R(x, y0 - u, u, u, T.grama[r() < .5 ? 0 : 2]);
    const yt = y0 + 5 * u, hT = Math.max(6 * u, (H - yt) * .45), yp = yt + hT; R(0, yt, W, hT, T.terra[0]);
    for (let i = 0; i < W * hT / (u * u) / 26; i++) R(r() * W, yt + r() * hT, (1 + (r() * 3 | 0)) * u, u, T.terra[1 + (r() * 2 | 0)]);
    R(0, yp, W, H - yp, T.pedra[0]); for (let i = 0; i < W * (H - yp) / (u * u) / 30; i++) R(r() * W, yp + r() * (H - yp), (1 + (r() * 4 | 0)) * u, (1 + (r() * 2 | 0)) * u, T.pedra[1 + (r() * 2 | 0)]);
    for (let x = 0; x < W; x += u) R(x, yp + Math.round(Math.sin(x / 37) * 1.5) * u - u, u, 2 * u, T.terra[1]);   // a divisa terra/pedra
    const MIN = [["#f2c84b", "#fff1a8"], ["#5ad1e6", "#c8f6ff"], ["#e0694a", "#ffc2a8"], ["#b58cff", "#e6d6ff"], ["#3a3a44", "#55555f"]];
    for (let i = 0; i < Math.round(W / 70); i++) { const x = r() * W, y = yp + 3 * u + r() * Math.max(u, H - yp - 8 * u), m = MIN[r() * MIN.length | 0]; [[0, 0], [1, 0], [0, 1], [2, 1], [1, 2]].forEach(([a, b], j) => R(x + a * u, y + b * u, u, u, m[j === 1 ? 1 : 0])); }
    if (S.arena) { const cx = W / 2, rw = Math.min(W * .34, 90 * u); for (let y = 0; y < 3; y++) R(cx - rw / 2 + y * 2 * u, y0 - (2 - y) * u, rw - y * 4 * u, u, ["#8c8798", "#77728a", "#625d76"][y]);   // o tablado de pedra da pessoa da vez
      for (let x = cx - rw / 2 + 2 * u; x < cx + rw / 2 - 2 * u; x += 6 * u) R(x, y0 - 2 * u, u, 2 * u, "#55506a"); }
  }
  function mistura(a, b, t) { const n = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = n(a), B = n(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); }

  /* ---------- os bichos de cada um (o mesmo desenho do guarda-roupa) e os dois bichos da masmorra ---------- */
  function sprite(j, s, pose) { const k = j.u + "|" + s + "|" + (pose || "") + "|" + JSON.stringify(j.ap || 0); let c = S.spr.get(k);
    if (c === undefined) { c = null; try { c = j.eu && !j.ap ? V6.bicho(pose, s) : V6.bicho(pose, s, j.ap || masmVisual(j.u)); } catch (e) { try { c = V6.bicho(pose, s); } catch (e2) {} } S.spr.set(k, c); if (S.spr.size > 400) S.spr.clear(); } return c; }
  const TINTA = new WeakMap();
  function vermelho(sp) { let c = TINTA.get(sp); if (!c) { c = document.createElement("canvas"); c.width = sp.width; c.height = sp.height; const x = c.getContext("2d"); x.drawImage(sp, 0, 0); x.globalCompositeOperation = "source-atop"; x.fillStyle = "#ff3b30"; x.fillRect(0, 0, c.width, c.height); TINTA.set(sp, c); } return c; }
  const FERA = [".h..........h.", ".hh........hh.", "..hbbbbbbbbh..", "..bbbbbbbbbb..", ".bbbbbbbbbbbb.", ".bbeebbbbeebb.", ".bbeEbbbbEebb.", ".bbbbbbbbbbbb.", ".bbddddddddbb.", ".bbdwdwdwdwdb.", ".bbddddddddbb.", ".bbbbbbbbbbbb.", "..bbbbbbbbbb..", "..bb.bbbb.bb..", ".ccc.cccc.ccc."],
    FERA_COR = { b:"#3b2a55", h:"#d8c9a3", e:"#ff3b30", E:"#ffd9c9", d:"#190e22", w:"#f3efe0", c:"#241a36" };
  function fera(g, cx, pe, s, vira, t, bravo) { const w = FERA[0].length, h = FERA.length, bal = calmo() ? 0 : Math.round(Math.sin(t / 420 + (vira ? 1.7 : 0)) * 1);   // respira
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = FERA[y][vira ? w - 1 - x : x]; if (ch === ".") continue; let cor = FERA_COR[ch];
      if (ch === "e" && (bravo || Math.floor(t / 300) % 2)) cor = "#ff7a5c"; g.fillStyle = cor; g.fillRect(Math.round(cx - w * s / 2 + x * s), Math.round(pe - (h - y) * s + (y < 8 ? bal * s : 0)), s, s); }
    if (bravo) { g.globalAlpha = .25; g.fillStyle = "#ff3b30"; g.fillRect(Math.round(cx - w * s / 2), Math.round(pe - h * s), w * s, 2 * s); g.globalAlpha = 1; } }

  /* ---------- onde cada um fica ---------- */
  function lugares() {
    const W = S.W, u = S.u, y0 = chaoY(), J = S.jog, n = J.length, out = {}; if (!n) return out;
    if (W < 560 && n > 4 && !S.cena) { const topo = (() => { try { return el("pcTopo").getBoundingClientRect().bottom - el("palco").getBoundingClientRect().top; } catch (e) { return 0; } })(), v = J.find(j => j.u === S.vez) || J.find(j => j.eu), baixa = S.H < 520, outros = baixa ? [] : J.filter(j => j !== v), q = Math.max(1, outros.length);   // sem ninguém "da vez" (todos respondem juntos, ou entre rodadas), quem fica grande no meio é você; com o teclado aberto, só o do meio
      const s = q <= 14 ? 2 : 1, porFila = q <= 7 ? q : q <= 14 ? Math.ceil(q / 2) : Math.min(13, Math.ceil(q / 2)), vao = W / porFila, alt = 25 * s + 15, sV = Math.max(2, Math.min(6, Math.floor(Math.min(W * .5, (y0 - topo - (baixa ? 0 : Math.ceil(q / porFila) * alt) - 16) * .9) / 26)));
      outros.forEach((j, i) => { const f = Math.floor(i / porFila), c = i % porFila, naFila = Math.min(porFila, q - f * porFila); out[j.u] = { x:W / 2 + (c - (naFila - 1) / 2) * vao, pe:Math.round(topo + 6 + 25 * s + f * alt), s, tira:true, vao }; });
      if (v) out[v.u] = { x:W / 2, pe:y0 - 2 * u, s:sV, vez:true, plat:!S.arena }; return out; }
    if (S.arena) {   // a pessoa da vez no meio, os outros em degraus atrás, metade de cada lado
      const sV = Math.max(3, Math.min(8, Math.floor(Math.min(W * .16, S.H * .26) / 16))), outros = J.filter(j => j.u !== S.vez), sO = Math.max(2, Math.min(5, Math.floor(Math.min(W * .42 / Math.max(1, Math.ceil(outros.length / 2)), W * .11) / 20)));
      const v = J.find(j => j.u === S.vez); if (v) out[v.u] = { x:W / 2, pe:y0 - 2 * u, s:sV, vez:true };
      // os outros ficam entre a pessoa da vez e o bicho de cada lado; se não cabem numa fileira (celular, sala cheia), sobem pra outra
      const feraS = Math.max(3, Math.min(9, Math.floor(Math.min(W * .15, S.H * .24) / 14))), base = 8 * sV + 12 * sO, maxOff = Math.max(base, W / 2 - 14 * feraS - 2 * u - 11 * sO), passo = 24 * sO, cabem = Math.max(1, Math.floor((maxOff - base) / passo) + 1);
      // sala cheia no celular: as fileiras de cima se apertam (como arquibancada) pra não subir em cima do teclado de letras
      const filas = Math.ceil(Math.ceil(outros.length / 2) / cabem), topo = (() => { try { return el("pcTopo").getBoundingClientRect().bottom - el("palco").getBoundingClientRect().top; } catch (e) { return 0; } })();
      const passoY = filas > 1 ? Math.max(16 * sO, Math.min(34 * sO + 6 * u, (y0 - 14 * u - topo - 34 * sO) / (filas - 1))) : 0;
      outros.forEach((j, i) => { const lado = i % 2 ? 1 : -1, k = Math.floor(i / 2), fila = Math.floor(k / cabem), col = k % cabem;
        out[j.u] = { x:W / 2 + lado * (base + col * passo), pe:y0 - (10 + (col % 2) * 4) * u - Math.round(fila * passoY), s:sO, plat:true, fila }; });
      return out; }
    // lado a lado; com muita gente (ou tela estreita), duas fileiras: a de trás mais alta e um pouco menor
    const porFila = n <= (W < 560 ? 4 : 8) ? n : Math.ceil(n / 2), filas = Math.ceil(n / porFila), vao = Math.min(W * .94 / porFila, 190), s = Math.max(2, Math.min(S.H < 520 ? 4 : 7, Math.floor(vao * .62 / 16)));
    J.forEach((j, i) => { const f = filas > 1 && i < n - porFila ? 1 : 0, k = f ? i : i - (filas > 1 ? n - porFila : 0), q = f ? n - porFila : porFila, sj = f ? Math.max(2, s - 1) : s;
      out[j.u] = { x:W / 2 + (k - (q - 1) / 2) * vao, pe:y0 - (f ? 30 * s + 10 * u : 9 * u + (k % 2) * 2 * u), s:sj, plat:true, fila:f }; });
    return out;
  }

  /* ---------- um quadro ---------- */
  function quadro(t) {
    S.raf = requestAnimationFrame(quadro); if (!S.on || document.hidden) return; mede(); if (!S.W) return; pintaFundo();
    const g = S.g, W = S.W, H = S.H, u = S.u, y0 = chaoY(), T = S.tema, mov = !calmo(), L = lugares(), tn = agora();
    // 28/12: um modo pode desenhar a cena dele (o Ragnarok tem arena própria); se a cena der erro, volta o palco de sempre
    let propria = false; if (S.cena) { try { propria = S.cena(g, { W, H, u, t, y0 }) === true; } catch (e) { console.error("[palco] cena", e); S.cena = null; } }
    if (!propria) {
    g.drawImage(S.fundo, 0, 0);
    // nuvens em três distâncias (parallax); com cenário próprio, entra o que se mexe nele (holofotes, tochas...)
    const cen = CEN(), lVez = L[S.vez]; if (cen) { try { cen.vivo(S.cenario, g, { W, H, u, y0, t, mov, falta:S.fim && !S.pausa ? S.fim - tn : 0, xVez:lVez ? lVez.x : null }); } catch (e) {} } else
    [[.12, 9, .5], [.26, 16, .8], [.4, 30, 1]].forEach(([fy, vel, a], i) => { g.globalAlpha = (T.noite ? .22 : .85) * a; g.fillStyle = T.noite ? "#9aa3d8" : "#ffffff";
      for (let k = 0; k < 4; k++) { const larg = (22 + ((k * 7 + i * 5) % 13)) * u, x = ((k * W / 3.2 + i * 97 + (mov ? t / 1000 * vel : 0)) % (W + larg * 2)) - larg, y = Math.round(y0 * fy / u) * u + ((k * 5) % 4) * 2 * u;
        g.fillRect(Math.round(x / u) * u, y, larg, 3 * u); g.fillRect(Math.round((x + 4 * u) / u) * u, y - 2 * u, larg - 9 * u, 2 * u); g.fillRect(Math.round((x + 3 * u) / u) * u, y + 3 * u, larg - 7 * u, u); } }); g.globalAlpha = 1;
    try { if (window.FERIADOS && FERIADOS.enfeita) FERIADOS.enfeita(g, W, y0, t, u, mov); } catch (e) {}
    // os bichos da masmorra (só na arena): parados nas pontas; da metade do tempo em diante dão passos pra perto da pessoa da vez
    const dur = Math.max(1, S.fim - S.ini), p = S.fim && tn >= S.ini ? Math.max(0, Math.min(1, (tn - S.ini) / dur)) : 0, alvo = S.arena && S.vez && !S.pausa && !S.calma ? Math.max(0, Math.floor((p - .45) / .55 * 5)) / 5 : 0;
    S.bichoP += (alvo - S.bichoP) * (mov ? .12 : 1); const atq = S.ataque && t - S.ataque < 700 ? Math.sin((t - S.ataque) / 700 * Math.PI) : 0;
    const feraS = Math.max(3, Math.min(9, Math.floor(Math.min(W * .15, H * .24) / 14)));
    // plataformas e bichos (a fileira de trás primeiro)
    const ordem = S.jog.slice().sort((a, b) => ((L[b.u] || {}).fila || 0) - ((L[a.u] || {}).fila || 0) || ((L[a.u] || {}).vez ? 1 : 0) - ((L[b.u] || {}).vez ? 1 : 0));
    for (const j of ordem) { const l = L[j.u]; if (!l) continue; const s = l.s, A = S.anim[j.u] || (S.anim[j.u] = {}), vez = j.u === S.vez, sw = 16 * s;
      let x = l.x, pe = l.pe, alfa = 1;
      if (l.plat && cen) { try { cen.plataforma(S.cenario, g, { x, pe, pw:sw + 6 * s, u, y0, t, vez }); } catch (e) {} }
      else if (l.plat) { const pw = sw + 6 * s, ph = Math.max(3 * u, y0 - pe + (S.arena ? 0 : 0)); for (let yy = 0; yy < ph; yy += 3 * u) for (let xx = 0, k = 0; xx < pw; xx += 5 * u, k++) {   // tijolos
          g.fillStyle = (k + yy / (3 * u)) % 2 ? "#a8623a" : "#93522f"; g.fillRect(Math.round((x - pw / 2 + xx) / u) * u, Math.round(pe / u) * u + yy, Math.min(5 * u, pw - xx) - u, 3 * u - u); }
        g.fillStyle = "#c9c4d2"; g.fillRect(Math.round((x - pw / 2 - u) / u) * u, Math.round(pe / u) * u - u, pw + 2 * u, 2 * u); g.fillStyle = "#8c8798"; g.fillRect(Math.round((x - pw / 2 - u) / u) * u, Math.round(pe / u) * u + u, pw + 2 * u, u); }
      if (A.dano && t >= A.dano && t - A.dano < 650) { x += mov ? Math.round(Math.sin(t / 28) * 2) * u : 0; }
      if (A.pulo && t - A.pulo < 420 && mov) pe -= Math.round(Math.sin((t - A.pulo) / 420 * Math.PI) * 5) * u;
      if (vez && atq && S.arena) pe -= Math.round(atq * 6) * u;
      if (j.fora) { alfa = .38; if (A.caiu == null) A.caiu = t; pe += Math.min(1, (t - A.caiu) / 500) * 3 * u; } else A.caiu = null;
      if (vez && !j.fora) { g.globalAlpha = .13 + (mov ? Math.sin(t / 300) * .03 : 0); g.fillStyle = "#ffe9a3"; g.beginPath(); g.moveTo(x - sw * .25, 0); g.lineTo(x + sw * .25, 0); g.lineTo(x + sw * .95, pe); g.lineTo(x - sw * .95, pe); g.fill(); g.globalAlpha = 1; }   // a luz na pessoa da vez
      const sp = sprite(j, s);
      if (sp) { g.globalAlpha = alfa; g.drawImage(sp, Math.round(x - sp.width / 2), Math.round(pe - sp.height)); g.globalAlpha = 1;
        if (A.dano && t >= A.dano && t - A.dano < 450 && Math.floor((t - A.dano) / 90) % 2 === 0) { g.globalAlpha = .6; g.drawImage(vermelho(sp), Math.round(x - sp.width / 2), Math.round(pe - sp.height)); g.globalAlpha = 1; }
        if (mov && !j.fora && window.GR_AURA && !window.TOUPIX_LEVE) { try { const au = GR_AURA.de(j.ap || (j.eu ? { mascote:V6.emUso("mascote") } : null)); if (au) GR_AURA.pinta(g, au, x, pe, sp.width, sp.height, t, u); } catch (e) {} } }   /* 28/12: a aura (js/gr-itens.js) animada em volta de quem usa */
      if (l.tira) { const fz = 9, max = Math.max(3, Math.floor(l.vao / 6)), nome = (j.nome.length > max ? j.nome.slice(0, max - 1) + "…" : j.nome); g.font = `${fz}px "Pixelify Sans", "Press Start 2P", monospace`; g.textAlign = "center"; g.textBaseline = "top"; const lw = g.measureText(nome).width + 4;   // na tira: nome curto embaixo e as vidas ao lado
        g.fillStyle = "rgba(20,14,10,.8)"; g.fillRect(Math.round(x - lw / 2), Math.round(pe + 2), Math.round(lw), fz + 3); g.fillStyle = j.fora ? "#8a8a8a" : j.eu ? "#ffd257" : "#f5e9d6"; g.fillText(nome, Math.round(x), Math.round(pe + 3));
        if (j.max) for (let i = 0; i < j.max; i++) { g.fillStyle = "#1a120c"; g.fillRect(Math.round(x - j.max * 3 + i * 6) - 1, Math.round(pe - 25 * l.s - 6), 6, 6); g.fillStyle = i < j.vidas ? "#ff9d2e" : "#4a3a30"; g.fillRect(Math.round(x - j.max * 3 + i * 6), Math.round(pe - 25 * l.s - 5), 4, 4); } continue; }
      // nome, vidas e pontos (em cima da cabeça: nome; logo abaixo do nome: as vidas, como quadradinhos)
      const topo = pe - (sp ? sp.height : 30 * s) - 3 * u, fz = Math.max(10, Math.min(18, s * 3 + 3)); g.font = `${vez ? "bold " : ""}${fz}px "Pixelify Sans", "Press Start 2P", monospace`; g.textAlign = "center"; g.textBaseline = "bottom";
      const nome = (j.cel ? "📱 " : "") + j.nome + (j.eu ? " ◂" : ""), lw = g.measureText(nome).width + 8; g.fillStyle = "rgba(20,14,10,.78)"; g.fillRect(Math.round(x - lw / 2), Math.round(topo - fz - 9 - (j.max ? 0 : -6)), Math.round(lw), fz + 5);
      g.fillStyle = j.fora ? "#8a8a8a" : vez ? "#ffd257" : "#f5e9d6"; g.fillText(nome, Math.round(x), Math.round(topo - 6 + (j.max ? 0 : 6)));
      if (j.max) { const q = Math.max(4, Math.round(s * 1.6)), tot = j.max * (q + 2) - 2; for (let i = 0; i < j.max; i++) { g.fillStyle = "#1a120c"; g.fillRect(Math.round(x - tot / 2 + i * (q + 2)) - 1, Math.round(topo - 4) - 1, q + 2, q + 2); g.fillStyle = i < j.vidas ? "#ff9d2e" : "#4a3a30"; g.fillRect(Math.round(x - tot / 2 + i * (q + 2)), Math.round(topo - 4), q, q); } }
      if (vez && !j.fora) { const sy = topo - fz - 16 - (mov ? Math.abs(Math.sin(t / 240)) * 2 * u : 0); g.fillStyle = "#ffd257"; for (let i = 0; i < 3; i++) g.fillRect(Math.round(x - (3 - i) * u), Math.round(sy - 9 + i * u), (3 - i) * 2 * u, u);   // a seta
        const fala = (S.fala || "").slice(0, 40); if (fala) { g.font = `${Math.max(11, fz)}px "Pixelify Sans", monospace`; const bw = Math.min(W * .8, g.measureText(fala).width + 14), by = sy - 14 - fz;
          g.fillStyle = "#fffaf0"; g.fillRect(Math.round(x - bw / 2), Math.round(by - fz - 6), Math.round(bw), fz + 9); g.fillRect(Math.round(x - u), Math.round(by + 3), 2 * u, u); g.fillStyle = "#1a120c"; g.fillText(fala, Math.round(x), Math.round(by)); } }
    }
    if (S.arena) { const v = L[S.vez], cx = v ? v.x : W / 2, longe = W / 2 - feraS * 7 - 2 * u, perto = (v ? 16 * v.s / 2 : 40) + feraS * 5, d = longe - (longe - perto) * Math.min(1, S.bichoP + atq * .9), bravo = S.bichoP > .55 || atq > 0;
      if (cen && cen.fera) { const cor = ((S.jog[0] || {}).u || "").length + S.jog.length, fs = Math.max(2, Math.round(feraS * .62)), dd = Math.max(d, (v ? 8 * v.s : 40) + 15 * fs); cen.fera(g, cx - dd, y0, fs, false, t, bravo, { xVez:cx, cor, calmo:!mov }); cen.fera(g, cx + dd, y0, fs, true, t, bravo, { xVez:cx, cor, calmo:!mov }); }
      else { fera(g, cx - d, y0, feraS, false, t, bravo); fera(g, cx + d, y0, feraS, true, t, bravo); } }
    }
    // efeitos: bloco da letra caindo, fumaça e faíscas
    for (const f of S.fx) { const k = (t - f.t0) / 1000; if (f.k === "bloco") { const l = L[f.u] || { x:W / 2, pe:y0, s:4 }, b = Math.max(18, l.s * 7), fimY = l.pe - b * .5, y = Math.min(fimY, -b + 900 * k * k * (S.H / 600)), x = l.x + Math.sin(k * 5) * 6;
        if (y >= fimY && !f.bateu) { f.bateu = t; poeira(x, fimY + b / 2, "#d9d4c8", 18); poeira(x, fimY + b / 2, "#8c8798", 10); try { SOM.cava(); } catch (e) {} }
        if (!f.bateu || t - f.bateu < 260) { g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(f.bateu ? 0 : k * 3.2); g.fillStyle = "#1a120c"; g.fillRect(-b / 2 - 2, -b / 2 - 2, b + 4, b + 4); g.fillStyle = "#e9e5da"; g.fillRect(-b / 2, -b / 2, b, b); g.fillStyle = "#bdb7a8"; g.fillRect(-b / 2, b / 2 - b * .16, b, b * .16);
          g.fillStyle = "#1a120c"; g.font = `bold ${Math.round(b * .7)}px "Pixelify Sans", monospace`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(f.letra, 0, 1); g.restore(); }
        if (f.bateu && t - f.bateu >= 260) f.fim = true; } }
    S.fx = S.fx.filter(f => !f.fim && t - f.t0 < 4000);
    for (const q of S.part) { q.x += q.vx; q.y += q.vy; q.vy += q.g; q.v -= 1; g.globalAlpha = Math.max(0, Math.min(1, q.v / 18)); g.fillStyle = q.cor; g.fillRect(Math.round(q.x / u) * u, Math.round(q.y / u) * u, q.t * u, q.t * u); } g.globalAlpha = 1; S.part = S.part.filter(q => q.v > 0);
    if (S.flash && t - S.flash < 380) { g.globalAlpha = .34 * (1 - (t - S.flash) / 380); g.fillStyle = "#ff2a1f"; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    // o relógio e a fita do tempo (só mexe no HTML quando o número muda)
    const falta = S.fim ? Math.max(0, S.fim - Math.max(tn, S.ini)) : 0, seg = S.fim && !S.pausa ? Math.ceil(falta / 1000) : -1;
    if (seg !== S.seg) { S.seg = seg; const e = el("pcTempo"); e.textContent = seg < 0 ? "–" : seg; e.classList.toggle("urgente", seg >= 0 && seg <= 3); if (seg >= 0 && seg <= 3 && seg > 0 && S.vez) { try { SOM.tique(); } catch (x) {} } }
    el("pcFita").firstChild.style.width = (S.fim && !S.pausa ? Math.max(0, Math.min(100, falta / Math.max(1, S.fim - S.ini) * 100)) : 0) + "%";
    if (S.avisoAte && t > S.avisoAte) { S.avisoAte = 0; el("pcMsg").classList.remove("alerta"); }
  }
  function poeira(x, y, cor, n) { if (calmo()) n = Math.ceil(n / 4); for (let i = 0; i < n; i++) S.part.push({ x, y, vx:(Math.random() - .5) * 5, vy:-Math.random() * 3.2, g:.12, v:16 + Math.random() * 16, cor, t:Math.random() < .3 ? 2 : 1 }); }

  /* ---------- o que os modos chamam ---------- */
  function entra(o = {}) { monta(); S.on = true; S.cena = null; S.cenario = o.cenario || null; S.arena = !!o.arena; S.fundo = null; S.W = 0; S.fx = []; S.part = []; S.anim = {}; S.jog = []; S.vez = null; S.fala = ""; S.fim = 0; S.seg = -2; S.bichoP = 0; S.ataque = 0;
    document.body.classList.add("palco"); document.body.classList.toggle("palcoArena", S.arena); el("palco").classList.remove("hide"); el("pcIn").value = ""; mede(); cancelAnimationFrame(S.raf); S.raf = requestAnimationFrame(quadro); }
  function sai() { if (!S.on) return; S.on = false; cancelAnimationFrame(S.raf); S.envia = S.digita = null; document.body.classList.remove("palco", "palcoArena"); const p = el("palco"); if (p) p.classList.add("hide"); try { el("pcIn").blur(); } catch (e) {} }
  function mostra(o) { Object.assign(S, { jog:o.jog || [], vez:o.vez || null, fala:o.fala || "", ini:o.ini || 0, fim:o.fim || 0, pausa:!!o.pausa, calma:!!o.calma }); if (S.vez !== S.vez0) { S.vez0 = S.vez; S.bichoP = 0; } }
  function fx(nome, o = {}) { const t = performance.now(), A = S.anim[o.u] || (S.anim[o.u] = {}), L = lugares(), l = L[o.u];
    if (nome === "ok") { A.pulo = t; if (l) poeira(l.x, l.pe - 20 * l.s, "#ffd257", 14); }
    else if (nome === "dano") { A.dano = t; S.flash = t; if (l) poeira(l.x, l.pe - 12 * l.s, "#ff5a3c", 26); }
    else if (nome === "ataque") { A.dano = t + 330; S.ataque = t; setTimeout(() => { S.flash = performance.now(); const m = lugares()[o.u]; if (m) { poeira(m.x, m.pe - 12 * m.s, "#ff5a3c", 40); poeira(m.x, m.pe - 12 * m.s, "#ffd257", 24); poeira(m.x, m.pe - 6 * m.s, "#5a5560", 26); } }, 330); }
    else if (nome === "bloco") S.fx.push({ k:"bloco", letra:String(o.letra || "?").slice(0, 1), u:o.u, t0:t + (o.atraso || 0) }); }
  function aviso(txt, alerta) { const m = el("pcMsg"); if (!m) return; m.textContent = txt || ""; m.classList.toggle("alerta", !!alerta); S.avisoAte = alerta ? performance.now() + 2600 : 0; }
  // o campo de resposta: ligado só pra quem pode digitar agora
  function campo(on, dica) { const i = el("pcIn"); if (!i) return; const era = i.disabled; i.disabled = !on; el("pcVai").disabled = !on; if (dica != null) i.placeholder = dica; el("pcBarra").classList.toggle("minhaVez", !!on);
    if (on && era && !("ontouchstart" in window)) { try { i.focus({ preventScroll:true }); } catch (e) {} } if (!on && !era) i.value = ""; }
  // jogadores no formato da cena, a partir da sala
  function jogadores(r, g, vidas, max, fora) { const pl = r.players || {}, lv = r.live || {}; return g.order.filter(u => pl[u] || (vidas && vidas[u] != null)).map(u => { const c = oViva(lv, u, "c", g) || {};
    return { u, nome:(pl[u] || {}).name || "?", ap:c.ap || null, eu:u === ON.uid, cel:EQ.celDe(u, r), vidas:vidas ? Math.max(0, vidas[u] | 0) : 0, max:max || 0, fora:!pl[u] || !!(fora && fora[u]) }; }); }

  /* ---------- a base de um modo de sala que usa o palco ----------
     O celular do LÍDER é o juiz (como nos outros modos): só ele grava rooms/<sala>/game. Cada jogador grava só o seu
     rooms/<sala>/live/<id>: "t" (o que está digitando, até 40 letras) e "c" = { g: id da partida, d: número do envio, ... }.
     As regras do Firebase já aceitam isso: NÃO precisa de regra nova. O estado do modo fica em game/x. */
  const MEUS = {};
  const meu = g => g && MEUS[g.modo];
  function manda(g, extra) { if (!ON || !g) return; ON.pcSeq = (ON.pcGidSeq === g.gid ? ON.pcSeq || 0 : 0) + 1; ON.pcGidSeq = g.gid; const c = { g:g.gid, d:ON.pcSeq, ...extra }; try { const ap = masmAp(); if (ap) c.ap = ap; } catch (e) {}
    return FB.update(oRef(`${ON.code}/live/${ON.uid}`), { c }).catch(e => console.error("[palco] envio", e)); }
  let digT = 0, digUlt = null;
  function digitando(txt) { txt = String(txt || "").slice(0, 40); if (txt === digUlt) return; const t = performance.now(); clearTimeout(digitando.to); if (t - digT < 280) { digitando.to = setTimeout(() => digitando(el("pcIn").value), 300); return; } digT = t; digUlt = txt;
    try { FB.update(oRef(`${ON.code}/live/${ON.uid}`), { t:txt }).catch(() => {}); } catch (e) {} }
  // quem está na sala e ainda tem vida, na ordem da roda; o próximo depois de alguém
  const vivos = (g, r) => g.order.filter(u => (r.players || {})[u] && ((g.x.lv || {})[u] | 0) > 0);
  function prox(g, r, de) { const o = g.order, i = o.indexOf(de); for (let k = 1; k <= o.length; k++) { const u = o[(i + k + o.length) % o.length]; if ((r.players || {})[u] && ((g.x.lv || {})[u] | 0) > 0) return u; } return null; }
  // o envio novo de um jogador (cada envio é julgado uma vez só; o que sobrou de antes de eu virar juiz não conta)
  function novoEnvio(g, r, u) { const v = ON.pcVisto && ON.pcVisto.gid === g.gid ? ON.pcVisto : (ON.pcVisto = { gid:g.gid, d:{} }), c = oViva(r.live || {}, u, "c", g); if (!c || !(c.d > (v.d[u] || 0))) return null; v.d[u] = c.d; return c; }
  const sorteia = (lista, usados) => { const l = lista.filter(id => !usados.includes(id)); const f = l.length ? l : lista; return f[Math.random() * f.length | 0]; };
  function campos(M, c, lider) {   // as escolhas do modo no saguão (só o líder mexe)
    let box = el("pcLobby"); if (!box) { box = document.createElement("div"); box.id = "pcLobby"; $("oTemaL").after(box); }
    const k = M ? M.id + "|" + CFG.lang + "|" + (lider ? 1 : 0) : ""; if (box.dataset.k !== k) { box.dataset.k = k; box.innerHTML = !M || !lider ? "" : M.campos.map(f => `<label class="olives"><span>${tr(f.rot)}</span> <select data-k="${f.k}">${f.ops.map(o => `<option value="${o}">${f.txt ? tr(f.txt + o) : o}</option>`).join("")}</select></label>`).join("");
      box.querySelectorAll("select").forEach(s => { s.onchange = () => { const f = M.campos.find(x => x.k === s.dataset.k); oCfg()[f.k] = typeof f.pad === "number" ? +s.value : s.value; oCfgMuda(); }; }); }
    if (M && lider) box.querySelectorAll("select").forEach(s => { const f = M.campos.find(x => x.k === s.dataset.k); if (c[f.k] == null || !f.ops.map(String).includes(String(c[f.k]))) c[f.k] = f.pad; s.value = String(c[f.k]); });
  }
  const valor = (M, c, k) => { const f = M.campos.find(x => x.k === k), v = c && c[k]; return v != null && f.ops.map(String).includes(String(v)) ? (typeof f.pad === "number" ? +v : v) : f.pad; };
  // o game/x vem pronto do aparelho do líder e parte dele entra na tela como HTML: tira < > " de tudo antes de desenhar, pra ninguém mandar código pros outros da sala
  const semTag = v => typeof v === "string" ? v.replace(/[<>"]/g, "") : Array.isArray(v) ? v.map(semTag) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, w]) => [semTag(k), semTag(w)])) : v;
  function modo(M) {
    MEUS[M.id] = M; Object.assign(STR.pt, M.str.pt); Object.assign(STR.en, M.str.en); MODOS.push(M.id); TEMPOS[M.id] = M.tempos; TEMPO_PAD[M.id] = M.tempoPad;
    const lobby0 = oLobbyModo;
    oLobbyModo = function(r, lider) { lobby0.apply(this, arguments); const c = lider ? oCfg() : ((r.game && r.game.cfg) || {}), aqui = c.modo === M.id;
      if (!MEUS[c.modo]) { campos(null); return; } if (!aqui) return;
      ["oLivesL", "oTemaL", "oTipoL", "oRodL"].forEach(id => show(id, false)); show("oTempoL", lider); campos(M, c, lider);
      $("oTempoT").textContent = tr(M.tempoRot || "pcTempoVez"); $("oModoDesc").textContent = `${tr("m_" + M.id)} · ${fmtTempo(c.tempo || M.tempoPad)} — ${tr("d_" + M.id)}`;
      if (lider) { $("oStartB").disabled = false; if (Object.keys(r.players || {}).length < 2) $("oMsg").textContent = tr("pcSozinho"); } };
    const start0 = $("oStartB").onclick;
    $("oStartB").onclick = function() { if (!ON || oCfg().modo !== M.id) return start0.apply(this, arguments);
      const pl = ON.room.players || {}, ids = Object.keys(pl).sort((a, b) => pl[a].joined - pl[b].joined); if (!ids.length) return;
      const cfg = JSON.parse(JSON.stringify(oCfg())), t0 = FB.now() + 1200, g = { modo:M.id, cfg, order:embaralha(ids.slice()), round:1, phase:"go", t0, gid:t0 };
      ON.pcSeg = null; ON.pcVisto = null; g.x = M.novo(g, ON.room); if (!g.x) return; FB.update(oRef(ON.code), { "meta/state":"play", game:g }).catch(e => console.error("[palco] começo", e)); oGarante(); };
    const partida0 = oPartida;
    oPartida = function(r) { const g = r.game; if (!g || g.modo !== M.id) return partida0.apply(this, arguments); g.x = semTag(g.x); g.order = semTag(g.order); if (g.phase === "fim") return oFimTela(r);
      if (!ON.jogo || ON.pcGid !== g.gid || !S.on) { ON.jogo = true; ON.pcGid = g.gid; ON.pcEv = 0; oEntraCena(); entra({ arena:!!M.arena, cenario:M.cenario }); S.envia = t => M.envia(t, ON.room); S.digita = digitando; digUlt = null;
        window.TP_TEMA = () => (S.on ? M.musica : undefined); el("palco").dataset.modo = M.id; el("pcVale").textContent = tr("pcVale"); el("pcNao").textContent = tr("pcNao"); manda(g, {}); }
      show("oEncerra", ON.host === ON.uid); if (!ON.certeza) $("oEncerra").textContent = tr("oEncerra");
      el("pcSelo").textContent = EQ.selo(r) ? "⚖️ " + EQ.selo(r) : "";
      try { M.tela(r, g); const ev = g.x && g.x.ev; if (ev && ev.id !== ON.pcEv) { const antes = ON.pcEv; ON.pcEv = ev.id; if (antes !== 0 || FB.now() - ev.id < 4000) M.evento(ev, r, g); } } catch (e) { console.error("[" + M.id + "] tela", e); } };
    const tick0 = oTickGeral;
    oTickGeral = function() { const g = ON && ON.room && ON.room.game; if (!g || g.modo !== M.id) return tick0.apply(this, arguments);
      if (ON.host !== ON.uid || ON.room.meta.state !== "play" || g.phase === "fim" || !g.x) return;
      if (!ON.hbT || performance.now() - ON.hbT > 3000) { ON.hbT = performance.now(); FB.update(oGame(), { hb:FB.now() }).catch(() => {}); }   // sinal de vida do líder
      if (ON.pcGrav) return;   // a última gravação ainda não voltou: espera, pra não julgar duas vezes em cima do estado velho
      try { const up = M.tick(g, ON.room); if (up) { ON.pcGrav = true; const solta = () => { if (ON) ON.pcGrav = false; }; FB.update(oGame(), up).then(() => setTimeout(solta, 60), e => { console.error("[" + M.id + "] juiz", e); solta(); }); } } catch (e) { console.error("[" + M.id + "] juiz", e); } };
    const limpa0 = oLimpaCena;
    oLimpaCena = function() { if (S.on && el("palco").dataset.modo === M.id) { sai(); window.TP_TEMA = null; try { M.sai && M.sai(); } catch (e) {} } return limpa0.apply(this, arguments); };
    const juiz0 = oViraJuiz;
    oViraJuiz = function(g) { if (!g || g.modo !== M.id) return juiz0.apply(this, arguments); ON.pcSeg = null; ON.pcGrav = false; ON.pcVisto = { gid:g.gid, d:{} };   // virei juiz no meio: o que só o juiz antigo sabia (o proibido) é sorteado de novo; envio antigo não conta
      Object.entries(ON.room.live || {}).forEach(([u, v]) => { if (v && v.c && v.c.g === g.gid) ON.pcVisto.d[u] = v.c.d; });
      // a sala ficou sem juiz por alguns segundos (o jogo espera até 20 s antes de trocar de líder): o relógio de quem está na vez recomeça, pra ninguém perder vida por isso
      try { const up = M.juiz && g.x ? M.juiz(g, ON.room) : null; if (up) FB.update(oGame(), up).catch(() => {}); } catch (e) { console.error("[" + M.id + "] novo juiz", e); } oGarante(); };
    const fim0 = oFimTela;
    oFimTela = function(r) { const g = r.game; if (!g || g.modo !== M.id) return fim0.apply(this, arguments);
      const ret = fim0.call(this, { ...r, game:{ ...g, modo:"vel2", pts:(g.x && g.x.pt) || {} } });   // a tela final de sempre, por pontos
      try { const pl = r.players || {}, x = g.x || {}, lista = g.order.map(u => ({ u, v:((x.lv || {})[u] > 0 ? 1e6 : 0) + ((x.pt || {})[u] || 0), vid:(x.lv || {})[u] | 0, p:(x.pt || {})[u] || 0 })).filter(a => pl[a.u] || a.p > 0).sort((a, b) => b.v - a.v);
        const top = lista[0], empate = !top || (lista.length > 1 && lista[1].v === top.v), nm = u => (pl[u] || {}).name || "?";
        $("oFimT").textContent = lista.length === 1 ? tr("pcFimSo", { n:top.p }) : empate ? tr("oDraw") : tr("oWinner", { a:nm(top.u) });
        $("oFimList").innerHTML = lista.map((a, i) => `<li class="${a.u === ON.uid ? "me" : ""}"><b>${i + 1}º</b><span>${esc(nm(a.u))}${a.u === ON.uid ? ` · ${tr("you")}` : ""}</span><em>${tr("rPts", { n:a.p })} · ${a.vid > 0 ? "❤".repeat(Math.min(9, a.vid)) : "✖"}</em></li>`).join(""); } catch (e) { console.error("[" + M.id + "] fim", e); }
      return ret; };
  }
  Object.assign(STR.pt, { pcTempoVez:"Tempo por vez", pcSozinho:"sozinho dá pra treinar; chame a galera pelo link pra valer", pcVale:"✓ VALE", pcNao:"✕ NÃO VALE", pcFimSo:"FIM · {n} pontos", pcVez:"vez de {a}", pcSua:"SUA VEZ!", pcFora:"você está fora · assista", pcAssiste:"assistindo",
    pcTempo:"⏰ {a} estourou o tempo", pcDigite:"digite e aperte Enter…", pcEspere:"espere a sua vez…", pcEnviado:"enviado…", pcRodada:"RODADA {n} DE {t}" });
  Object.assign(STR.en, { pcTempoVez:"Time per turn", pcSozinho:"you can practise alone; share the link to play for real", pcVale:"✓ COUNTS", pcNao:"✕ NO WAY", pcFimSo:"THE END · {n} points", pcVez:"{a}'s turn", pcSua:"YOUR TURN!", pcFora:"you are out · watch", pcAssiste:"watching",
    pcTempo:"⏰ {a} ran out of time", pcDigite:"type and press Enter…", pcEspere:"wait for your turn…", pcEnviado:"sent…", pcRodada:"ROUND {n} OF {t}" });
  return { entra, sai, mostra, fx, aviso, campo, jogadores, el, agora, on:() => S.on, modo, manda, vivos, prox, novoEnvio, sorteia, valor, cena:fn => { S.cena = fn || null; } };
})();
