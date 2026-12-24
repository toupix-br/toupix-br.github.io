/* ================= v7 (20/11): arena da Naja Party, câmera presa no bicho, descida mais lenta, ← MENU, sons de botão e painel ================= */
var V7 = (function () {
  const el = id => document.getElementById(id), som = (n, ...a) => { try { SOM.init(); SOM[n](...a); } catch (e) {} };

  /* ---------- 1) véu atrás dos painéis e botão "← MENU" dentro das sub-telas ---------- */
  const veu = document.createElement("div"); veu.id = "v7veu"; document.body.appendChild(veu);
  const SUB = ["cfg", "stats", "colP", "howP", "themes", "v6loja", "v6conqP"];
  SUB.forEach(id => { const p = el(id); if (!p) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "btn ghost v7menu"; b.textContent = "← MENU";
    b.onclick = ev => { ev.preventDefault(); ev.stopPropagation(); try { show(id, false); } catch (e) {} try { menu(true); } catch (e) {} };
    p.insertBefore(b, p.firstChild); });

  /* ---------- 2) sons: clique de botão e painel abrindo (comprar/vestir já tinha som próprio no guarda-roupa) ---------- */
  const JA_TEM = { bSom:1, bDig:1, v6tutProx:1, bStart:1 };
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("button, .btn"); if (!b || b.disabled || JA_TEM[b.id] || b.type === "submit") return;
    if (b.closest("#v6loja") && !b.classList.contains("v7menu")) return;
    som("clique"); }, true);
  if (window.MutationObserver) { const aberto = {};
    const mo = new MutationObserver(ms => ms.forEach(m => { const p = m.target, a = !p.classList.contains("hide");
      if (a && !aberto[p.id]) { som("cava"); setTimeout(() => som("cava"), 50);
        requestAnimationFrame(() => { p.scrollTop = 0; }); setTimeout(() => { if (!p.classList.contains("hide")) p.scrollTop = 0; }, 60); }   // abre sempre no começo (o foco no botão OK descia a lista até o fim)
      aberto[p.id] = a; }));
    SUB.concat("menu").forEach(id => { const p = el(id); if (p) mo.observe(p, { attributes: true, attributeFilter: ["class"] }); }); }

  /* ---------- 3) câmera presa no bicho na subida e na descida; descida 45% mais lenta ---------- */
  let folga0 = 0, folgaT = 0, arenaOn = false, modoAnt = "";
  const tween0 = tween;
  tween = function (to, dur, done, leve) {
    try {
      if (leve) { /* 24/12: a queda da resposta já vem com o tempo certo (js/fluxo.js) */ }
      else if (mode === "up") dur = Math.min(dur * 1.6, dur + 1);                        // subida mais calma (cabe na trava de segurança do "voltar")
      else if (to > moleD + 1 && !race) dur = Math.min(5.5, dur / 0.55);              // descida 45% mais lenta (menos na corrida, que é contra o relógio)
    } catch (e) {}
    const r = tween0(to, dur, done, leve);
    try { folga0 = Math.abs(camTarget() - camD); folgaT = 0; } catch (e) {}
    return r;
  };
  const update0 = update;
  update = function (dt) {
    update0(dt);
    try {
      if (mode !== modoAnt) { if (mode === "tour") { folga0 = Math.abs(camTarget() - camD); folgaT = 0; } modoAnt = mode; }
      if ((tw || mode === "tour") && mode !== "title") {                              // o bicho nunca sai do quadro: a câmera pode atrasar no máximo 6% da tela
        folgaT += dt; const t = camTarget(), lim = H * .06 / MPX + folga0 * Math.max(0, 1 - folgaT / .5) ** 2, err = t - camD;
        if (Math.abs(err) > lim) camD = t - Math.sign(err) * lim;
      }
      if (arenaOn && (mode !== "online" || !document.body.classList.contains("toca"))) arenaSai();
      termo();
    } catch (e) {}
  };

  /* ---------- 4) Naja Party: a naja fica ao lado de quem está com a vez e vai em arco até o próximo ---------- */
  const olho = document.createElement("i"); olho.id = "v7olho";
  let ultTurn = null, ultPos = null, seguraAte = 0, bannerAnt = "", bannerNovo = "", relBanner = 0, denAss = "";
  function arenaZera() { ultTurn = null; ultPos = null; seguraAte = 0; bannerAnt = ""; bannerNovo = ""; clearTimeout(relBanner); olho.style.opacity = "0"; }
  function arenaSai() { arenaOn = false; document.body.classList.remove("v7arena"); arenaZera();
    try { const nj = el("najaC"); ["left", "top", "width", "opacity", "scale", "translate"].forEach(k => nj.style.removeProperty(k)); nj.getAnimations().forEach(a => { if (!a.animationName) a.cancel(); });
      olho.remove(); el("den").querySelectorAll(".v7fa").forEach(x => x.remove()); } catch (e) {} }
  function arena(r) {
    const den = el("den"), nj = el("najaC"), g = r && r.game;
    if (!g || mode !== "online" || !document.body.classList.contains("toca")) return;
    if (!arenaOn) { arenaOn = true; document.body.classList.add("v7arena"); }
    return;   // 24/11: a naja fica NO MEIO, crescendo, se agitando e apontando pra quem está com a vez (pedido do Christopher); o resto daqui não roda
    if (olho.parentNode !== den) den.appendChild(olho);
    const dr = den.getBoundingClientRect(), seats = [...den.querySelectorAll(".seat")];
    // roda mais larga (até 35%), sem deixar ninguém sair da tela
    const folga = Math.max(0, (innerWidth - dr.width) / 2 - 70), k = Math.min(1.35, 1 + folga / Math.max(1, dr.width * .44));
    seats.forEach(se => { const x = parseFloat(se.style.left); if (!isNaN(x)) se.style.left = (50 + (x - 50) * k).toFixed(2) + "%"; });
    const bn = el("pTurn"), on = den.querySelector(".seat.on");
    if (!on) { nj.style.opacity = "0"; olho.style.opacity = "0"; ultTurn = g.turn || null; bannerAnt = bn.innerHTML; return; }
    nj.style.opacity = "1";
    const heat = g.heat || 0, ds = parseFloat(getComputedStyle(den).getPropertyValue("--ds")) || 300;
    const cheio = seats.length >= 6 && dr.width < 420;                                                      // roda cheia em tela estreita: naja menor, para não cobrir os vizinhos
    const w = Math.round(Math.max(cheio ? 56 : 72, Math.min(150, ds * .24 * 1.25 * (1 + heat * .08) * (cheio ? .78 : 1))));   // 1,25x e cresce com o relógio
    const mr = (on.querySelector(".mnd") || on).getBoundingClientRect(), cxS = mr.left + mr.width / 2 - dr.left, pe = mr.bottom - dr.top;
    const lado = (mr.left + mr.width + 10 + w > innerWidth - 6) ? -1 : 1;                                 // à direita do jogador; sem espaço, à esquerda
    const left = Math.round(cxS + lado * (mr.width / 2 + 10 + w / 2) - w / 2), top = Math.round(pe - w + 3);
    nj.style.width = w + "px"; nj.style.left = left + "px"; nj.style.top = top + "px"; nj.style.scale = lado > 0 ? "-1 1" : "1 1";   // olha para o jogador
    if (nj.style.translate && nj.style.translate !== "0px 0px") nj.style.translate = (-lado * 24) + "px 0px";   // o bote: um avanço curto em cima de quem está com ela
    // olhos acendem conforme o tempo do turno acaba
    const ex = lado > 0 ? 1 - 22.5 / 32 : 22.5 / 32;
    olho.style.left = (left + w * ex) + "px"; olho.style.top = (top + w * 5.5 / 32) + "px"; olho.style.scale = String(1 + heat * .3);
    olho.style.opacity = performance.now() < seguraAte ? "0" : String([0, .5, .8, 1][heat] || 0);
    const pos = { x: left, y: top, w };
    if (ultTurn !== null && g.turn !== ultTurn && ultPos && g.phase === "go") {                           // passou a vez: arco + fagulhas + chocalho
      const a = ultPos, dx = a.x - pos.x, dy = a.y - pos.y, alto = Math.min(70, 30 + Math.hypot(dx, dy) * .12);
      try { nj.animate([{ translate: dx + "px " + dy + "px" }, { translate: (dx / 2) + "px " + (dy / 2 - alto) + "px", offset: .5 }, { translate: "0px 0px" }], { duration: 480, easing: "cubic-bezier(.3,0,.3,1)" }); } catch (e) {}
      for (let i = 1; i <= 9; i++) setTimeout(() => { const t = i / 10, f = document.createElement("i"); f.className = "v7fa";
        f.style.left = (a.x + (pos.x - a.x) * t + w / 2) + "px"; f.style.top = (a.y + (pos.y - a.y) * t - Math.sin(Math.PI * t) * alto + w * .55) + "px";
        den.appendChild(f); setTimeout(() => f.remove(), 700); }, i * 46);
      som("chocalho"); setTimeout(() => som("chocalho"), 90); setTimeout(() => som("chocalho"), 180);
      seguraAte = performance.now() + 480; olho.style.opacity = "0";
      clearTimeout(relBanner); relBanner = setTimeout(() => { seguraAte = 0; if (bannerNovo) bn.innerHTML = bannerNovo; bannerAnt = bn.innerHTML; olho.style.opacity = String([0, .5, .8, 1][heat] || 0); }, 490);
    }
    if (performance.now() < seguraAte) { bannerNovo = bn.innerHTML; if (bannerAnt) bn.innerHTML = bannerAnt; }   // o aviso de quem está com a naja só troca quando ela chega
    else bannerAnt = bn.innerHTML;
    ultTurn = g.turn; ultPos = pos;
  }
  const oTela0 = oTela;
  oTela = function (r) { oTela0(r); try { if (!r || !r.game) arenaZera(); else arena(r); } catch (e) { console.error("v7 arena", e); } };
  addEventListener("resize", () => { try { if (mode === "online" && ON && ON.room) setTimeout(() => oTela(ON.room), 60); } catch (e) {} });
  const layoutDen0 = layoutDen;                                                        // o chão, as runas e as rachaduras acompanham o tamanho da roda
  layoutDen = function () { layoutDen0();
    try { const k = DEN ? [DEN.s, DEN.w, DEN.h, DEN.cy, innerWidth, innerHeight].join() : "";
      if (k && k !== denAss && !el("toca").classList.contains("hide")) { denAss = k;
        if (mode === "online" && ON && ON.room && ON.room.game) requestAnimationFrame(() => { try { if (mode === "online" && ON && ON.room) oTela(ON.room); } catch (e) {} }); } } catch (e) {} };

  /* ---------- 5) a caverna: arcos de rocha em camadas, estalactites, cristais, runas em volta do poço, ossos, moedas, rachaduras ---------- */
  function caverna() {
    const toca = el("toca"), c = el("tocaC"), w = innerWidth, h = innerHeight, b = Math.max(3, Math.round(Math.min(w, h) / 170)), cw = Math.ceil(w / b), ch = Math.ceil(h / b);
    c.width = cw; c.height = ch; const g = c.getContext("2d"), img = g.createImageData(cw, ch), d = img.data;
    const R = (x, y, s) => { const v = Math.sin(x * 12.9898 + y * 78.233 + s * 37.719) * 43758.5453; return v - Math.floor(v); };
    const N = (a, s) => { const i = Math.floor(a), f = a - i, u = f * f * (3 - 2 * f); return R(i, s, 9) * (1 - u) + R(i + 1, s, 9) * u; };   // ruído suave
    const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), P = a => a.map(hex);
    const FUNDO = P(["#120b08", "#1a110c", "#0d0806"]), PAREDE = P(["#2a1b12", "#352216", "#21150d"]), ARCO = P(["#0c0705", "#130b08", "#080403"]), BORDA = hex("#4a2f1c"),
      CHAO = P(["#4a2f1a", "#5a3a20", "#3f2816"]), CHAO2 = P(["#5c3c22", "#6a4628", "#4d321c"]);
    const dr = el("den").getBoundingClientRect(), temDen = dr.width > 50;
    const cx = cw / 2, cy = ch * .5, fx = temDen ? (dr.left + dr.width / 2) / b : cx, fy = temDen ? (dr.top + dr.height * .53) / b : ch * .62,
      frx = temDen ? Math.min(cw * .49, dr.width * .72 / b + 14) : cw * .44, fry = temDen ? dr.height * .6 / b : ch * .2;
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      const ang = Math.atan2((y - cy) / ch, (x - cx) / cw), k1 = 1 + (N(ang * 5 + 20, 1) - .5) * .14, k2 = 1 + (N(ang * 8 + 50, 2) - .5) * .2;
      const e1 = ((x - cx) / (cw * .5 * k1)) ** 2 + ((y - cy) / (ch * .49 * k1)) ** 2;                        // câmara do fundo
      const e2 = ((x - cx) / (cw * .63 * k2)) ** 2 + ((y - ch * .47) / (ch * .62 * k2)) ** 2;                 // arco de rocha da frente (os cantos da tela)
      const f = ((x - fx) / frx) ** 2 + ((y - fy) / fry) ** 2, r = R(x, y, 1), k = r < .1 ? 1 : r < .18 ? 2 : 0;
      const col = e2 > 1.05 ? ARCO[k] : e2 > 1 ? BORDA : f < .45 ? CHAO2[k] : f < 1 ? CHAO[k] : e1 < 1 ? PAREDE[k] : FUNDO[k], i = (y * cw + x) * 4;
      d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const px = (x, y, cor, lw = 1, lh = 1) => { g.fillStyle = cor; g.fillRect(Math.round(x), Math.round(y), lw, lh); };
    const teto = x => cy - ch * .49 * Math.sqrt(Math.max(0, 1 - ((x - cx) / (cw * .5)) ** 2));
    const gotas = [];
    for (let k = 0; k < 15; k++) {                                                  // estalactites do teto (luz de um lado, sombra do outro)
      const x = cx - cw * .4 + k * (cw * .8 / 14) + (R(k, 3, 2) - .5) * 5, y0 = Math.max(0, teto(x)) - 2, len = Math.round(ch * (.05 + R(k, 9, 3) * .13)), wid = 2 + Math.round(R(k, 5, 4) * 3);
      for (let s = 0; s < len; s++) { const lw = Math.max(1, Math.round(wid * (1 - s / len))), xx = Math.round(x - lw / 2);
        px(xx, y0 + s, "#3b2718", lw); px(xx, y0 + s, "#5a3d27"); if (lw > 2) px(xx + lw - 1, y0 + s, "#1f140c"); }
      px(Math.round(x), y0 + len, "#9fd4ff"); if (Math.abs(x - fx) < frx * .22) gotas.push([x, y0 + len]);
    }
    [[.13, .2, 7], [.34, .11, 5], [.7, .13, 6], [.9, .22, 8]].forEach(([fx0, fl, wd], k) => {     // estalactites grandes e escuras em primeiro plano (profundidade)
      const x = cw * fx0, len = Math.round(ch * fl);
      for (let s = 0; s < len; s++) { const lw = Math.max(1, Math.round(wd * (1 - s / len) + (R(k, s, 6) - .5))); px(x - lw / 2, s, "#0a0604", lw); px(x - lw / 2, s, "#1c120c"); } });
    const bordaX = Math.min(.46, frx * 1.03 / cw);                                                           // os dois de baixo ficam na parede, na beira do chão (não em cima dos jogadores)
    const cristais = [[fx / cw - bordaX, fy / ch - .02], [fx / cw + bordaX, fy / ch - .06], [.29, .3], [.73, .31]];
    cristais.forEach(([qx, qy], k) => { const bx = cw * qx, by = ch * qy;                                    // cristais azuis e violeta incrustados
      for (let j = 0; j < 5; j++) { const a = -Math.PI / 2 + (j - 2) * .42 + (R(k, j, 7) - .5) * .2, L = 4 + Math.round(R(k, j, 8) * 7);
        for (let s = 0; s < L; s++) { const x = bx + Math.cos(a) * s + (j - 2) * 1.5, y = by + Math.sin(a) * s; px(x, y, s > L - 2 ? "#e6f2ff" : j % 2 ? "#7ab8ff" : "#8a6cff", s < L * .6 ? 2 : 1); px(x + 1, y, "#4a3fb8"); } }
      px(bx - 4, by, "#2a1b12", 9, 2); });
    // chão: pedras rúnicas em volta do poço, ossos antigos e moedas
    const pcx = temDen ? (dr.left + dr.width / 2) / b : cx, pcy = temDen ? (dr.top + dr.height * .51) / b : fy, prx = temDen ? dr.width * .2 / b : cw * .12, pry = temDen ? dr.height * .13 / b : ch * .06;
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + .2, x = pcx + Math.cos(a) * prx, y = pcy + Math.sin(a) * pry;
      px(x - 1, y - 1, "#6e6058", 3, 2); px(x - 1, y - 1, "#8d7f76", 3, 1); px(x, y, k % 2 ? "#7ad8ff" : "#b79bff"); }
    for (let k = 0; k < 16; k++) { const a = R(k, 1, 11) * Math.PI * 2, q = .42 + R(k, 2, 12) * .5, x = fx + Math.cos(a) * frx * q, y = fy + Math.sin(a) * fry * q;
      if (k % 3 === 0) { px(x, y, "#e8dcc8", 4, 1); px(x - 1, y - 1, "#e8dcc8"); px(x + 4, y + 1, "#e8dcc8"); }      // osso
      else if (k % 3 === 1) { px(x, y, "#ffd257", 2, 1); px(x, y + 1, "#b88a12", 2, 1); }                           // moeda
      else px(x, y, "#6e6058", 2, 2); }
    // rachaduras luminosas saindo do poço (numa tela por cima, para pulsar)
    let rc = el("v7rachas"); if (!rc) { rc = document.createElement("canvas"); rc.id = "v7rachas"; toca.appendChild(rc); }
    rc.width = cw; rc.height = ch; const gr = rc.getContext("2d");
    for (let k = 0; k < 7; k++) { let a = k / 7 * Math.PI * 2 + .5, x = pcx + Math.cos(a) * prx * 1.15, y = pcy + Math.sin(a) * pry * 1.15; const L = 8 + Math.round(R(k, 4, 13) * 12);
      for (let s = 0; s < L; s++) { gr.fillStyle = s < L * .6 ? "#ff8a3dcc" : "#ff8a3d66"; gr.fillRect(Math.round(x), Math.round(y), 1, 1); a += (R(k, s, 14) - .5) * .7; x += Math.cos(a) * 1.1; y += Math.sin(a) * .7; } }
    // por cima do desenho: brilho frio dos cristais, gotas caindo das estalactites e fagulhas das tochas
    toca.querySelectorAll(".v7cri, .v7gota, .v7fag").forEach(x => x.remove());
    cristais.forEach(([qx, qy], k) => { const i = document.createElement("i"); i.className = "v7cri"; i.style.left = (qx * 100) + "%"; i.style.top = (qy * 100 - 3) + "%"; i.style.animationDelay = (k * .6) + "s"; toca.appendChild(i); });
    gotas.slice(0, 3).forEach(([x, y], k) => { const i = document.createElement("i"); i.className = "v7gota"; i.style.left = (x * b) + "px"; i.style.setProperty("--y0", (y * b) + "px"); i.style.setProperty("--y1", (pcy * b) + "px"); i.style.animationDelay = (k * 1.3 + .4) + "s"; toca.appendChild(i); });
    [13, 87].forEach(lx => { for (let k = 0; k < 3; k++) { const i = document.createElement("i"); i.className = "v7fag"; i.style.left = lx + "%"; i.style.setProperty("--dx", ((k - 1) * 12) + "px"); i.style.animationDelay = (k * .63) + "s"; toca.appendChild(i); } });
  }
  const drawToca0 = drawToca;
  // 24/11: o Christopher escolheu a NOSSA toca (arena de pedra, tochas, cachoeira); a caverna() fica guardada
  void drawToca0;

  /* ---------- 6) régua lateral: termômetro das camadas com o SEU bicho deslizando e os metros ao lado ---------- */
  const term = document.createElement("div"); term.id = "v7term"; term.setAttribute("aria-hidden", "true");
  term.innerHTML = '<i class="v7tb"></i><span class="v7tm"><b></b><canvas></canvas></span>'; document.body.appendChild(term);
  const tMarca = term.querySelector(".v7tm"), tTxt = term.querySelector("b"), tCv = term.querySelector("canvas");
  let termOn = false, termM = -1, termBicho = "";
  try { const fim = TOUR_END, pe = [];
    LAYERS.forEach((L, i) => { const a = (L.from / fim * 100).toFixed(2), b = ((i + 1 < LAYERS.length ? LAYERS[i + 1].from : fim) / fim * 100).toFixed(2); pe.push(L.pal[3] + " " + a + "%", L.pal[1] + " " + b + "%"); });
    term.querySelector(".v7tb").style.background = "linear-gradient(" + pe.join(", ") + ")"; } catch (e) {}
  function termo() {
    const on = started && !race && (mode === "dive" || mode === "count" || mode === "ask" || mode === "dig" || mode === "card" || mode === "up") && !document.body.classList.contains("toca");
    if (on !== termOn) { termOn = on; window.V7termOn = on; term.classList.toggle("on", on); }
    if (!on) return;
    const quem = (window.V6 && V6.S && V6.S.uso ? JSON.stringify(V6.S.uso) : "x");
    if (quem !== termBicho) { termBicho = quem; try { const src = V6.bicho(undefined, 1); tCv.width = src.width; tCv.height = src.height; tCv.getContext("2d").drawImage(src, 0, 0); } catch (e) {} }
    const m = Math.max(0, Math.min(TOUR_END, moleD)); tMarca.style.top = (m / TOUR_END * 100).toFixed(2) + "%";
    const mi = Math.floor(m); if (mi !== termM) { termM = mi; tTxt.textContent = fmtL(mi) + " m"; }
    tMarca.classList.toggle("cava", !!tw);
  }

  return { arena, caverna, termo, arenaSai };
})();
