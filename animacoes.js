/* 30/11b e 30/11c (pedidos do Mateus): ANIMAÇÕES
   30/11b: "quando troco de aba só aparece e desaparece; tem que ter uma animação sólida, isso pra tudo".
   30/11c: "a animação ainda tá muito torta de troca de qualquer aba", "a animação dela na tela inicial tá bem meh",
           "a troca de fundo também melhore", "aprimore mais os cenários".

   Uma régua só para tudo (30/11c): nenhum quadro vazio, cerca de 0,26 s, um eixo de movimento só, nada quica e nada entra em cascata.
   0. GUARDA-ROUPA NO CELULAR: a tela inteira piscava e dava zoom a cada troca de aba ou clique em item (ver lojaFirme, abaixo). Não pisca mais.
   1. GUARDA-ROUPA, troca de aba: a lista antiga sai deslizando para um lado ENQUANTO a nova entra pelo outro (as duas aparecem ao mesmo tempo),
      e um marcador dourado desliza reto de uma aba à outra, no mesmo tempo.
   2. PAINÉIS DE MENU: sobem 14 px e aparecem, num bloco só; ao fechar, descem e somem em 0,14 s (antes sumiam de uma vez).
      Para a saída, o painel ganha a classe "tpSai" por 140 ms antes de receber "hide". Para o jogo ele já conta como fechado na hora
      (classList.contains("hide") responde true), então nenhuma regra muda. Se outro painel abrir nesse meio-tempo, o que estava saindo some na hora.
   3. TROCA DE CENÁRIO (fundo): o cenário novo abre num círculo que cresce a partir do botão, em 0,55 s.
   4. BICHO DA TELA INICIAL: além de andar e olhar, agora dá cambalhota, dança (com notinhas), cochila se ninguém mexe (e acorda no susto),
      vira para o ponteiro, vai até onde você clica e dá cambalhota se clicar nele.
   5. CENÁRIO VIVO na tela inicial: outros bichos passam ao fundo e cumprimentam o seu; cada cenário tem um detalhe a mais
      (balão no amanhecer, bola de feno no deserto, pedras de lava no vulcão, fila de pinguins no ártico, neblina baixa na floresta).
   Com "menos animação" (ou o sistema pedindo movimento reduzido) nada disso roda. Sem este arquivo o jogo funciona igual a antes.
   Não muda regra, pontuação nem nada que vai para o Firebase. */
(function () {
  const ENTRA = ["menu", "cfg", "nuvemP", "themes", "howP", "stats", "colP", "pSetup", "oSetup", "oLobby", "oFim", "pEnd", "v6conqP", "v6tut", "v6share"];
  const SAI = ["menu", "cfg", "nuvemP", "themes", "howP", "stats", "colP", "pSetup", "oSetup", "v6conqP", "v6tut", "v6share"];
  const T_SAI = 140, DUR = 260, CURVA = "cubic-bezier(.2,.7,.2,1)";
  const el = id => document.getElementById(id);
  const calmo = () => { try { return !!(window.V6 && V6.calmo()); } catch (e) { return matchMedia("(prefers-reduced-motion: reduce)").matches; } };
  const som = () => { try { SOM.clique(); } catch (e) {} };
  const lim = (v, a, z) => Math.max(a, Math.min(z, v));

  function estilo() {
    const sel = ids => ids.map(i => `body:not(.contraste):not(.tpCalmo) #${i}:not(.hide)`).join(", ");
    const st = document.createElement("style"); st.id = "tpAnim";
    st.textContent = `
      @media (prefers-reduced-motion: no-preference) {
        ${sel(ENTRA)} { animation:tpEntra ${DUR}ms ${CURVA} backwards; }
        body:not(.contraste):not(.tpCalmo) .tpSai { animation:tpSai ${T_SAI}ms ease-in both !important; pointer-events:none !important; }
      }
      @keyframes tpEntra { from { opacity:0; translate:0 14px; } to { opacity:1; translate:0 0; } }
      @keyframes tpSai { from { opacity:1; translate:0 0; } to { opacity:0; translate:0 10px; } }
      .v6abas { position:relative; }
      .v6abas .tpMarca { position:absolute; box-sizing:border-box; border:2px solid var(--amber, #f2a93b); background:#f2a93b22; box-shadow:0 0 12px #f2a93b88, inset 0 0 8px #f2a93b44; pointer-events:none; z-index:2; }
      .v6abas button.tpIndo { border-color:var(--line, #5a4636) !important; animation:none !important; }
      .tpFantasma { position:fixed !important; margin:0 !important; overflow:hidden !important; pointer-events:none !important; z-index:40; box-sizing:border-box !important; }
      .tpFantasma * { animation:none !important; transition:none !important; }`;
    document.head.appendChild(st);
  }

  /* ---------- 2. painéis: saída animada (o "hide" de verdade entra 140 ms depois; para o jogo já está fechado) ---------- */
  const VIGIADOS = [];
  function vigia(p) {
    const cl = p.classList, add0 = cl.add.bind(cl), rem0 = cl.remove.bind(cl), tog0 = cl.toggle.bind(cl), tem0 = cl.contains.bind(cl);
    let pend = 0;
    const some = () => { if (!pend) return; clearTimeout(pend); pend = 0; add0("hide"); rem0("tpSai"); };          // termina a saída agora
    const outroAberto = () => { try { return [...document.querySelectorAll(".panel")].some(q => q !== p && !q.classList.contains("hide") && q.getClientRects().length); } catch (e) { return false; } };
    const fecha = () => { if (tem0("hide") || pend) return; if (calmo() || document.hidden || !p.getClientRects().length || outroAberto()) { add0("hide"); return; }   // se outro painel já abriu, este some na hora
      add0("tpSai"); pend = setTimeout(() => { pend = 0; add0("hide"); rem0("tpSai"); }, T_SAI); };
    const abre = () => { VIGIADOS.forEach(v => { if (v.p !== p) v.some(); });                                       // dois painéis nunca ficam um por cima do outro
      if (pend) { clearTimeout(pend); pend = 0; rem0("tpSai"); return; } rem0("hide"); };
    VIGIADOS.push({ p, cl, some });
    cl.add = (...a) => { const resto = a.filter(x => x !== "hide"); if (resto.length) add0(...resto); if (a.includes("hide")) fecha(); };
    cl.remove = (...a) => { const resto = a.filter(x => x !== "hide"); if (resto.length) rem0(...resto); if (a.includes("hide")) abre(); };
    cl.toggle = (n, f) => { if (n !== "hide") return f === undefined ? tog0(n) : tog0(n, f); const vai = f === undefined ? !cl.contains("hide") : !!f; vai ? fecha() : abre(); return vai; };
    cl.contains = n => n === "hide" ? (tem0("hide") || !!pend) : tem0(n);
  }

  /* ---------- 1a. guarda-roupa no celular: a tela inteira não pisca mais a cada troca ----------
     Causa do "torto" (já vinha de antes das minhas levas): em aparelho de toque (medido no celular simulado; com mouse não acontece),
     cada troca de aba e cada clique num item fazia o guarda-roupa INTEIRO repetir a animação de entrada (some, volta com zoom de 1,14,
     em 0,4 s), porque abreLoja() põe e tira o "hide" do #v6loja mesmo com ele aberto. Agora a animação de entrada toca só ao entrar:
     0,46 s depois de aberto ela é desligada (animation:none direto no painel) e volta a valer quando o guarda-roupa fecha. */
  function lojaFirme() {
    const loja = el("v6loja"); if (!loja || !window.MutationObserver) return; let t = 0;
    const olha = () => { const aberta = !loja.classList.contains("hide"), saindo = loja.classList.contains("v8sai");
      if (!aberta || saindo) { clearTimeout(t); t = 0; if (loja.style.animation) loja.style.animation = ""; return; }
      if (!t && loja.style.animation !== "none") t = setTimeout(() => { t = 0; if (!loja.classList.contains("hide") && !loja.classList.contains("v8sai")) loja.style.animation = "none"; }, 460); };
    new MutationObserver(olha).observe(loja, { attributes: true, attributeFilter: ["class"] }); olha();
  }

  /* ---------- 1. guarda-roupa: as duas listas ao mesmo tempo, um eixo só ---------- */
  function guardaRoupa() {
    const abas = el("v6abas"), box = el("v6itens"); if (!abas || !box || !window.V6 || !V6.abreLoja) return;
    let vez = 0, fant = null, marca = null;
    const rel = b => { const a = abas.getBoundingClientRect(), r = b.getBoundingClientRect(); return { left: (r.left - a.left + abas.scrollLeft - abas.clientLeft) + "px", top: (r.top - a.top + abas.scrollTop - abas.clientTop) + "px", width: r.width + "px", height: r.height + "px" }; };
    const limpa = () => { if (fant) { fant.remove(); fant = null; } if (marca) { marca.remove(); marca = null; } abas.querySelectorAll(".tpIndo").forEach(b => b.classList.remove("tpIndo")); try { box.getAnimations().forEach(a => a.cancel()); } catch (e) {} };
    abas.onclick = e => {
      const b = e.target.closest("[data-aba]"); if (!b) return; const novo = +b.dataset.aba, on = abas.querySelector(".on"), velho = on ? +on.dataset.aba : -1;
      if (novo === velho) return; som();
      if (calmo() || !box.animate) { limpa(); return V6.abreLoja(novo); }
      limpa(); const eu = ++vez, dir = novo > velho ? 1 : -1, r0 = on ? rel(on) : null, R = box.getBoundingClientRect(), rolagem = box.scrollTop;
      try {                                                                   // a lista antiga vira um "fantasma" parado no mesmo lugar (com os desenhos copiados)
        const f = box.cloneNode(true), c0 = box.querySelectorAll("canvas"), c1 = f.querySelectorAll("canvas");
        c1.forEach((c, i) => { try { c.getContext("2d").drawImage(c0[i], 0, 0); } catch (e2) {} });
        f.classList.add("tpFantasma"); f.setAttribute("aria-hidden", "true"); f.style.left = R.left + "px"; f.style.top = R.top + "px"; f.style.width = R.width + "px"; f.style.height = R.height + "px";
        box.insertAdjacentElement("afterend", f); f.scrollTop = rolagem; fant = f;
        const rf = f.getBoundingClientRect(); if (Math.abs(rf.left - R.left) > 2 || Math.abs(rf.top - R.top) > 2) { f.remove(); fant = null; }   // algum pai com transformação: fica sem fantasma
      } catch (e2) { fant = null; }
      V6.abreLoja(novo);                                                      // o jogo redesenha as abas e os itens
      const nb = abas.querySelector(".on"), d = 26 * dir, tudo = { duration: DUR, easing: CURVA };
      if (fant) { const f = fant; f.animate([{ opacity: 1, transform: "translateX(0)" }, { opacity: 0, transform: `translateX(${-d}px)` }], { duration: DUR * .7, easing: "ease-out", fill: "forwards" }); setTimeout(() => { f.remove(); if (fant === f) fant = null; }, DUR + 40); }
      box.animate([{ opacity: fant ? 0 : .3, transform: `translateX(${d}px)` }, { opacity: 1, transform: "none" }], tudo);
      if (r0 && nb) {                                                         // o marcador dourado desliza reto da aba antiga para a nova
        const m = document.createElement("i"); m.className = "tpMarca"; abas.appendChild(m); nb.classList.add("tpIndo"); marca = m;
        m.animate([r0, rel(nb)], { ...tudo, fill: "forwards" });
        setTimeout(() => { if (eu !== vez) return; m.remove(); if (marca === m) marca = null; nb.classList.remove("tpIndo"); }, DUR + 20);
      }
    };
    // escolher um item: o cartão escolhido dá um pulso curto
    const clica0 = V6.clicaItem;
    V6.clicaItem = function (id) {
      const antes = JSON.stringify(V6.S.uso); clica0.apply(this, arguments);
      if (calmo() || JSON.stringify(V6.S.uso) === antes) return;
      try { const c = box.querySelector(`[data-item="${id}"]`); if (c && c.animate) c.animate([{ transform: "scale(.94)" }, { transform: "none" }], { duration: 200, easing: "ease-out" }); } catch (e) {}
    };
  }

  /* ---------- 3. troca de cenário (fundo): a tela antiga fica por cima, congelada, e o cenário novo abre num círculo ---------- */
  function trocaDeFundo() {
    const cv = el("cv"); if (!cv) return;
    const antes = origem => { if (calmo() || !cv.width) return null;
      try { const f = document.createElement("canvas"); f.width = cv.width; f.height = cv.height; f.getContext("2d").drawImage(cv, 0, 0);
        const r = cv.getBoundingClientRect(); f.id = "tpFundo"; f.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:1;pointer-events:none;image-rendering:pixelated`;
        const velho = el("tpFundo"); if (velho) velho.remove(); cv.insertAdjacentElement("afterend", f);
        const o = origem && origem.getClientRects().length ? origem.getBoundingClientRect() : null, x = o ? o.left + o.width / 2 - r.left : r.width / 2, y = o ? o.top + o.height / 2 - r.top : r.height * .4, R = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) + 20;
        return () => {
          f.style.webkitMaskImage = f.style.maskImage = `radial-gradient(circle at ${x}px ${y}px, transparent var(--tpR, 0px), #000 calc(var(--tpR, 0px) + 2px))`;
          const t0 = performance.now(), dur = 550;
          const passo = t => { const p = Math.min(1, (t - t0) / dur), e2 = 1 - Math.pow(1 - p, 3); f.style.setProperty("--tpR", (e2 * R) + "px"); if (p < 1) requestAnimationFrame(passo); else f.remove(); };
          requestAnimationFrame(passo); setTimeout(() => f.remove(), dur + 400); };
      } catch (e) { return null; } };
    const liga1 = (alvo, ev) => { if (!alvo) return; alvo.addEventListener(ev, () => { const vai = antes(alvo); if (vai) requestAnimationFrame(() => requestAnimationFrame(vai)); }, true); };
    liga1(el("v9bCen"), "click"); liga1(el("v9Bioma"), "change");
  }

  /* ---------- 4. o bicho da tela inicial ----------
     O jogo continua mandando no bicho (andar, olhar, farejar). Aqui entram números a mais, sem brigar com ele:
     o desenho do bicho passa por uma transformação (girar, achatar) e só mexemos nos campos que o jogo lê (para onde ir, pulo, poeira). */
  const PALCO = { ato: "", oi: 0 };   // "oi" = hora em que um visitante cumprimentou (o cenário vivo avisa)
  function bichoVivo() {
    if (!window.V10B || typeof V10B.desenha !== "function" || !V10B.I || typeof ctx === "undefined") return;
    const I = V10B.I, d0 = V10B.desenha, B = document.body.classList, cv = el("cv");
    const A = { ato: "", t: 0, fase: 0, ult: "", prox: 3.5 + Math.random() * 2.5, parado: 0, acorda: false, ultT: 0, scr: null, enf: [], ar: .57 };
    const livre = () => { try { return mode === "title" && !started && !calmo() && !window.V10PARADO && !B.contains("v8indo") && !B.contains("v8vest") && !document.hidden; } catch (e) { return false; } };
    const comeca = n => { A.ato = n; A.t = 0; A.fase = 0; PALCO.ato = n; }, fim = () => { A.ult = A.ato; A.ato = ""; PALCO.ato = ""; A.prox = 5 + Math.random() * 5; I.t = Math.max(I.t, .5); };
    const chao = C => C.y - hopY + MH * SPX / 2;
    const poeira = (C, n) => { for (let i = 0; i < n; i++) { const l = i % 2 ? 1 : -1; parts.push({ x: C.x + l * SPX * (2 + Math.random() * 4), y: chao(C) - PX, vx: l * PX * (14 + Math.random() * 30), vy: -PX * (6 + Math.random() * 16), g: PX * 70, life: .3 + Math.random() * .25, col: DIRT[Math.random() * 3 | 0] }); } };
    const brilho = (C, n) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = PX * (26 + Math.random() * 40); parts.push({ x: C.x + Math.cos(a) * SPX * 3, y: C.y + Math.sin(a) * SPX * 3, vx: Math.cos(a) * v, vy: Math.sin(a) * v - PX * 20, g: PX * 60, life: .35 + Math.random() * .3, col: i % 2 ? "#ffd257" : "#fff3c4" }); } };
    const poe = (tipo, C, o = {}) => A.enf.push({ tipo, x: C.x + (o.dx || 0), y: C.y - MH * SPX * .5 + (o.dy || 0), vx: o.vx || 0, vy: o.vy == null ? -PX * 14 : o.vy, t: 0, dur: o.dur || 1.2, s: o.s || 1 });
    function passo(dt, C) {
      A.parado += dt; const resp = Math.sin(clock * 2.2) * .012; let rot = 0, sx = 1 - resp, sy = 1 + resp;
      if (I.est === "anda") rot = (I.dir < 0 ? -1 : 1) * .07;                                            // inclina para a frente ao andar
      if (PALCO.oi && clock - PALCO.oi < .3 && !A.ato && hopY === 0 && I.est !== "anda") { PALCO.oi = 0; comeca("oi"); }
      if (A.ato) { A.t += dt; I.t = Math.max(I.t, .6); }                                                 // enquanto dura o número, o jogo não começa outro passeio
      if (A.ato === "mortal") {
        if (A.fase === 0) { const p = Math.min(1, A.t / .16); sy = 1 - .16 * p; sx = 1 + .12 * p; if (p >= 1) { A.fase = 1; A.t = 0; hopV = -430; } }                // agacha e salta
        else if (A.fase === 1) { const p = Math.min(1, A.t / A.ar); rot = -(I.dir < 0 ? -1 : 1) * p * Math.PI * 2; sy = 1.07; sx = .95;
          if (A.t > .12 && hopY === 0) { A.fase = 2; A.t = 0; poeira(C, 10); brilho(C, 6); } }                                                                       // caiu: poeira e brilho
        else if (A.t > .28) fim();
      } else if (A.ato === "danca") { const bt = .36, n = Math.floor(A.t / bt);
        if (n !== A.fase - 1 && n < 6) { A.fase = n + 1; if (hopY === 0) hopV = -185; if (n % 2 === 0) I.dir = I.dir < 0 ? 1 : -1; poe("nota", C, { dx: (n % 2 ? 1 : -1) * SPX * 7, vx: (n % 2 ? 1 : -1) * PX * 5, s: 1 + (n % 3 === 0) }); }
        rot = Math.sin(A.t / bt * Math.PI) * .13 * (n % 2 ? 1 : -1); if (A.t > bt * 6.5 && hopY === 0) fim();
      } else if (A.ato === "cochilo") { const p = Math.min(1, A.t / .7); rot = (I.dir < 0 ? -1 : 1) * .15 * p; sy = 1 - .07 * p + Math.sin(clock * 1.3) * .02; sx = 1 + .05 * p;
        if (Math.floor(A.t / 1.1) !== A.fase) { A.fase = Math.floor(A.t / 1.1); poe("z", C, { dx: SPX * 6, vx: PX * 3, vy: -PX * 9, dur: 1.9, s: 1 + (A.fase % 3) }); }
        if (A.acorda || A.t > 16) { A.acorda = false; comeca("susto"); hopV = -270; poe("ex", C, { dy: -SPX * 3, vy: -PX * 4, dur: .8, s: 2 }); A.parado = 0; }
      } else if (A.ato === "susto") { if (A.t > .5 && hopY === 0) fim();
      } else if (A.ato === "oi") { if (A.fase === 0) { hopV = -210; A.fase = 1; } else if (A.fase === 1 && A.t > .25 && hopY === 0) { hopV = -170; A.fase = 2; } else if (A.fase === 2 && A.t > .5 && hopY === 0) fim();
      } else { A.prox -= dt;
        if (A.prox <= 0 && I.est === "espera" && hopY === 0 && hopV === 0) { const op = A.parado > 28 ? ["cochilo"] : ["mortal", "danca", "mortal", "danca"].filter(x => x !== A.ult); comeca(op[Math.random() * op.length | 0]); } }
      return { rot, sx, sy };
    }
    const bloco = (x, y, w, h, cor) => { ctx.fillStyle = cor; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    function enfeites(dt) {
      A.enf = A.enf.filter(e => (e.t += dt) < e.dur);
      A.enf.forEach(e => { e.x += e.vx * dt; e.y += e.vy * dt; const u = PX * e.s, x = e.x + Math.sin(e.t * 5) * PX * 1.5, y = e.y; ctx.globalAlpha = lim((e.dur - e.t) / .35, 0, 1) * lim(e.t / .12, 0, 1);
        if (e.tipo === "nota") { bloco(x, y + u * 3, u * 2, u * 2, "#120c08"); bloco(x + u * 2, y - u, u, u * 5, "#120c08"); bloco(x + u * 3, y - u, u * 2, u, "#120c08"); bloco(x, y + u * 3, u * 2, u, "#ffd257"); bloco(x + u * 2, y - u, u, u * 4, "#ffd257"); bloco(x + u * 3, y - u, u, u, "#ffd257"); }
        else if (e.tipo === "z") { const c = "#e9f2ff"; bloco(x, y, u * 3, u, c); bloco(x + u * 2, y + u, u, u, c); bloco(x + u, y + u * 2, u, u, c); bloco(x, y + u * 3, u * 3, u, c); }
        else if (e.tipo === "ex") { bloco(x - u, y - u, u * 3, u * 6, "#120c08"); bloco(x, y, u, u * 3, "#ffc533"); bloco(x, y + u * 4, u, u, "#ffc533"); } });
      ctx.globalAlpha = 1;
    }
    V10B.desenha = function (C) {
      let ok = false; try { ok = livre(); } catch (e) {}
      if (!ok || !C) { if (A.ato) { A.ato = ""; PALCO.ato = ""; } A.enf.length = 0; A.ultT = 0; return d0.apply(this, arguments); }
      const dt = A.ultT ? lim(clock - A.ultT, 0, .05) : 0; A.ultT = clock; let T = null;
      try { T = passo(dt, C); const m = ctx.getTransform(); A.scr = { x: m.a * C.x + m.c * C.y + m.e, y: m.b * C.x + m.d * C.y + m.f, k: m.a || 1 }; } catch (e) { T = null; }
      if (!T) return d0.apply(this, arguments);
      const py = chao(C); ctx.save();
      ctx.translate(C.x, py); ctx.scale(T.sx, T.sy); ctx.translate(-C.x, -py);                           // achata e estica a partir dos pés
      if (T.rot) { ctx.translate(C.x, C.y); ctx.rotate(T.rot); ctx.translate(-C.x, -C.y); }              // gira em volta do meio do corpo
      let r; try { r = d0.apply(this, arguments); } finally { ctx.restore(); }
      try { enfeites(dt); } catch (e) { ctx.globalAlpha = 1; }
      return r;
    };
    // ponteiro: o bicho olha para ele, acorda com ele, vai até onde você clica e dá cambalhota se clicar nele
    const naTela = e => { const r = cv.getBoundingClientRect(); return r.width ? { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height } : null; };
    addEventListener("pointermove", e => { A.parado = 0; if (A.ato === "cochilo") A.acorda = true; if (!A.scr || A.ato || I.est !== "espera" || !livre()) return;
      const p = naTela(e); if (p && Math.abs(p.x - A.scr.x) > SPX * 6 * A.scr.k && Math.abs(p.y - A.scr.y) < cv.height * .3) I.dir = p.x < A.scr.x ? -1 : 1; }, { passive: true });
    addEventListener("keydown", () => { A.parado = 0; if (A.ato === "cochilo") A.acorda = true; });
    addEventListener("pointerdown", e => { A.parado = 0; if (A.ato === "cochilo") { A.acorda = true; return; } if (!A.scr || !livre()) return;
      const t = e.target; if (!t || !t.closest || t.closest("button, a, input, select, textarea, label, summary, .panel, #tools, #titleBtns, #menu, [role=dialog]")) return;
      if ([...document.querySelectorAll(".panel:not(.hide)")].some(p => p.getClientRects().length)) return;                                          // com painel aberto, não
      const p = naTela(e); if (!p) return; const dx = (p.x - A.scr.x) / A.scr.k, dy = (p.y - A.scr.y) / A.scr.k;
      if (Math.abs(dx) < SPX * 9 && Math.abs(dy) < SPX * 11) { if (!A.ato && hopY === 0) comeca("mortal"); return; }                                 // clicou no bicho
      if (A.ato || Math.abs(dy) > H * .45) return;
      const teto = Math.min(SPX * 17, W * .26); I.alvo = lim(I.x + dx, -teto, teto); if (Math.abs(I.alvo - I.x) > SPX * 2) { I.est = "anda"; I.t = 1; }      // vai até lá
    }, { passive: true });
    window.TP_PALCO = { A, comeca };
  }

  /* ---------- 5. cenário vivo: visitantes ao fundo e um detalhe por cenário (desenhado logo depois do cenário do jogo, atrás do seu bicho) ---------- */
  function cenarioVivo() {
    if (!window.V9 || typeof V9.ceu !== "function" || !window.V6 || !V6.bicho || typeof ctx === "undefined") return;
    const c0 = V9.ceu, ELENCO = { floresta: ["coelho", "raposa", "texugo", "coruja", "sapo", "gato"], amanhecer: ["capivara", "caramelo", "coelho", "gato", "jabuti", "panda"], deserto: ["tatu", "jabuti", "dino", "raposa"], artico: ["pinguim"], natal: ["pinguim", "coelho", "raposa", "coruja", "caramelo"], vulcao: ["dino", "tatu", "texugo", "sapo"] };
    const CAPAS = ["capAzul", "capRosa", "capVerde", "capRoxo", "capPreto"], cache = new Map();
    const S = { v: null, prox: 4 + Math.random() * 4, ev: null, evProx: 7 + Math.random() * 6, brasas: [], ultT: 0, bio: "" };
    const spr = (bicho, chapeu, pose, esc) => { const k = [bicho, chapeu, pose || "", esc].join("|"); if (!cache.has(k)) { let c = null; try { c = V6.bicho(pose, esc, { bicho, chapeu, rosto: "semRosto" }); } catch (e) {} cache.set(k, c); } return cache.get(k); };
    const P = (x, y, w, h, cor) => { ctx.fillStyle = cor; ctx.fillRect(Math.round(x / PX) * PX, Math.round(y / PX) * PX, Math.round(w / PX) * PX || PX, Math.round(h / PX) * PX || PX); };
    const moleX = () => { try { return tunnelXs(moleWY()) + V10B.dx(); } catch (e) { return W / 2; } };
    function visitante(dt, bio) {
      if (!S.v) { S.prox -= dt; if (S.prox > 0) return; const el2 = ELENCO[bio] || ELENCO.floresta, dir = Math.random() < .5 ? 1 : -1, n = bio === "artico" ? 3 : 1;
        S.v = { b: el2[Math.random() * el2.length | 0], caps: [0, 1, 2].map(() => bio === "natal" ? "noel" : CAPAS[Math.random() * CAPAS.length | 0]), dir, x: dir > 0 ? -60 : W + 60, vel: W / (11 + Math.random() * 4), n, parou: false, pausa: 0, t: Math.random() * 9 }; }
      const v = S.v, esc = Math.max(2, Math.round(SPX * .5)), mx = moleX(); v.t += dt;
      if (v.pausa > 0) { v.pausa -= dt; } else { v.x += v.dir * v.vel * dt; if (!v.parou && Math.abs(v.x - (mx - v.dir * SPX * 16)) < v.vel * dt * 1.5 + 2) { v.parou = true; v.pausa = 1.5; PALCO.oi = clock; } }
      for (let i = v.n - 1; i >= 0; i--) { const x = v.x - v.dir * i * esc * 17, anda = v.pausa <= 0, pulo = anda ? 0 : -Math.abs(Math.sin((1.5 - v.pausa) * 8.4)) * PX * 3 * (i === 0 ? 1 : .5);
        const q = spr(v.b, v.caps[i], anda ? (Math.floor((v.t + i * .13) * 8) % 2 ? "dig" : undefined) : ((v.t + i) % 2.6 < .12 ? "blink" : undefined), esc); if (!q) continue;
        ctx.globalAlpha = .22; ctx.fillStyle = "#000"; ctx.fillRect(Math.round(x - q.width * .3), -PX * 2, Math.round(q.width * .6), PX); ctx.globalAlpha = 1;
        ctx.drawImage(q, Math.round(x - q.width / 2), Math.round(-q.height + esc - PX + pulo)); }
      if (v.x < -90 - v.n * 60 || v.x > W + 90 + v.n * 60) { S.v = null; S.prox = 7 + Math.random() * 9; }
    }
    function evento(dt, bio, camY) {
      const topo = camY, t = clock;
      if (bio === "floresta") { ctx.fillStyle = "#b8c4ff";                                                                         // neblina baixa, bem de leve
        for (let i = 0; i < 7; i++) { const w = W * (.16 + (i % 3) * .07), x = ((i * W * .19 + t * (6 + i * 2.2)) % (W + w)) - w, y = -PX * (5 + (i % 4) * 4); ctx.globalAlpha = .045 + (i % 2) * .02; ctx.fillRect(Math.round(x / PX) * PX, y, Math.round(w / PX) * PX, PX * 3); ctx.fillRect(Math.round((x + w * .2) / PX) * PX, y - PX, Math.round(w * .6 / PX) * PX, PX * 5); }
        ctx.globalAlpha = 1; return; }
      if (bio === "vulcao") {                                                                                                       // pedras de lava saindo da cratera
        const k = V9.K, cr = k && k.cratera; if (!cr) return; const cx = cr.x, cy = -k.HL + (camY + H * .62) * .82 + cr.y;
        S.evProx -= dt; if (S.evProx <= 0) { S.evProx = 4 + Math.random() * 5; const n = 6 + (Math.random() * 5 | 0); for (let i = 0; i < n; i++) S.brasas.push({ x: cx, y: cy, vx: (Math.random() - .5) * W * .16, vy: -H * (.16 + Math.random() * .2), t: 0, dur: 1.6 + Math.random() * .8 }); S.clarao = .5; }
        if (S.clarao > 0) { S.clarao -= dt; ctx.save(); ctx.globalCompositeOperation = "lighter"; const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, PX * 34); g.addColorStop(0, `rgba(255,150,60,${.5 * Math.max(0, S.clarao) / .5})`); g.addColorStop(1, "rgba(255,150,60,0)"); ctx.fillStyle = g; ctx.fillRect(cx - PX * 34, cy - PX * 34, PX * 68, PX * 68); ctx.restore(); }
        S.brasas = S.brasas.filter(b => (b.t += dt) < b.dur);
        S.brasas.forEach(b => { b.vy += H * .34 * dt; b.x += b.vx * dt; b.y += b.vy * dt; ctx.globalAlpha = lim((b.dur - b.t) / .5, 0, 1); P(b.x - b.vx * .03, b.y - b.vy * .03, PX, PX, "#c2251c"); P(b.x, b.y, PX * 2, PX * 2, "#ff7a2a"); P(b.x, b.y, PX, PX, "#ffd257"); });
        ctx.globalAlpha = 1; return; }
      if (!S.ev) { S.evProx -= dt; if (S.evProx > 0) return; const dir = Math.random() < .5 ? 1 : -1;
        if (bio === "amanhecer") S.ev = { tipo: "balao", dir, x: dir > 0 ? -80 : W + 80, y: H * (.2 + Math.random() * .14), cor: ["#ff5fa2", "#4aa3ff", "#ffc533", "#86c24f"][Math.random() * 4 | 0] };
        else if (bio === "deserto") S.ev = { tipo: "feno", dir, x: dir > 0 ? -40 : W + 40 };
        else { S.evProx = 20; return; } }
      const e = S.ev;
      if (e.tipo === "balao") { e.x += e.dir * W / 70 * dt; const x = e.x, y = topo + e.y + Math.sin(t * .8) * PX * 2, u = PX;                    // balão passando devagar
        const linhas = [3, 5, 7, 7, 7, 7, 5, 5, 3]; linhas.forEach((w, i) => { P(x - w * u / 2, y + i * u, w * u, u, i % 3 === 1 ? "#f5e9d6" : e.cor); });
        P(x - u * 1.5, y + 9 * u, u, u * 2, "#3a2a22"); P(x + u * .5, y + 9 * u, u, u * 2, "#3a2a22"); P(x - u * 1.5, y + 11 * u, u * 3, u * 2, "#7b4a25"); P(x - u * .5, y + 9 * u, u, u, Math.sin(t * 9) > 0 ? "#ffd257" : "#ff7a2a");
        if (x < -120 || x > W + 120) { S.ev = null; S.evProx = 18 + Math.random() * 16; } }
      else if (e.tipo === "feno") { e.x += e.dir * W / 7.5 * dt; const r = PX * 4, x = e.x, y = -r - Math.abs(Math.sin(t * 4.2)) * r * 1.4, a = t * 7 * e.dir;                // bola de feno rolando
        for (let i = 0; i < 12; i++) { const an = a + i * .5236, rr = r * (i % 2 ? 1 : .55); P(x + Math.cos(an) * rr, y + Math.sin(an) * rr, PX, PX, i % 3 ? "#b98152" : "#7d5330"); }
        if (Math.abs(Math.sin(t * 4.2)) < .12) P(x - e.dir * r, -PX, PX * 2, PX, "#e0b98a");
        if (x < -60 || x > W + 60) { S.ev = null; S.evProx = 9 + Math.random() * 10; } }
    }
    V9.ceu = function (camY) {
      const ok = c0.apply(this, arguments); if (!ok) return ok;
      try { if (mode !== "title" || started || calmo() || window.V10PARADO) { S.ultT = 0; return ok; }
        const dt = S.ultT ? lim(clock - S.ultT, 0, .05) : 0; S.ultT = clock; const bio = V9.atual();
        if (bio !== S.bio) { S.bio = bio; S.v = null; S.ev = null; S.brasas = []; S.prox = 2.5 + Math.random() * 3; S.evProx = 4 + Math.random() * 4; }
        evento(dt, bio, camY); visitante(dt, bio);
      } catch (e) { ctx.globalAlpha = 1; }
      return ok;
    };
    window.TP_CEN = S;
  }

  /* ================= 07/12a: abertura com mais impacto + ambiente vivo =================
     ABERTURA: a cinemática do jogo (o bicho cava, fura a grama e as letras estouram) continua igual. Por cima dela entram
     brasas e feixes de luz saindo do centro; quando as letras estouram, uma onda de choque e um tremor curto; a abertura
     passa de 2,1 s para ~2,65 s; aparece um botão discreto de pular; quando a cortina abre, os botões da tela inicial
     chegam em sequência. Não roda em movimento reduzido, alto contraste, link de sala ou volta de partida (nesses casos o
     próprio jogo não faz abertura). Qualquer erro: some sem deixar rastro e fica a abertura de sempre. */
  function aberturaMais() {
    const cort = el("v6cort"), abre = window.v10abre;
    if (!cort || typeof abre !== "function" || !cort.classList.contains("intro") || calmo() || document.body.classList.contains("contraste")) return false;
    const K = 3, cv = document.createElement("canvas"), g = cv.getContext("2d"), bt = document.createElement("button");
    const W = cv.width = Math.ceil(innerWidth / K), H = cv.height = Math.ceil(innerHeight / K), cx = W / 2, cy = Math.round(H * .5 + 40);
    cv.id = "tpAbre"; cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;z-index:0;pointer-events:none;transition:opacity .25s linear";
    bt.id = "tpPular"; bt.type = "button"; bt.textContent = ((() => { try { return CFG.lang === "en"; } catch (e) { return false; } })() ? "SKIP" : "PULAR") + " ▸";
    bt.style.cssText = "position:absolute;right:max(14px,env(safe-area-inset-right,0px));bottom:max(14px,env(safe-area-inset-bottom,0px));z-index:2;pointer-events:auto;" +
      "font:inherit;font-size:11px;letter-spacing:.08em;color:#f5e9d6;background:#0006;border:1px solid #f5e9d655;padding:6px 10px;cursor:pointer;opacity:.75";
    const COR = ["#ffd98a", "#ffb347", "#ff7a2f", "#ff4d2e"], pt = [], t0 = performance.now();
    let fim = false, bateu = 0, quadros = 0, obs = null, tFalha = 0;
    const limpa = () => { if (fim) return; fim = true; clearTimeout(tFalha); try { obs && obs.disconnect(); } catch (e) {}
      cv.style.opacity = "0"; bt.remove(); cort.classList.remove("tpTreme"); setTimeout(() => cv.remove(), 280); };
    const impacto = () => { if (fim || bateu) return; bateu = performance.now();
      for (let i = 0; i < 46; i++) { const a = Math.random() * Math.PI * 2, v = 40 + Math.random() * 130; pt.push({ x: cx, y: cy - 30, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, l: .5 + Math.random() * .7, c: COR[i & 3] }); }
      cort.classList.add("tpTreme"); setTimeout(() => cort.classList.remove("tpTreme"), 300);
      if (bateu - t0 < 1700 && vigiaCine()) { clearTimeout(window.v10abreT); window.v10abreT = setTimeout(abre, 1650); } };   // segura a tela mais um pouco depois do impacto
    /* O desenho da cinemática do jogo para sozinho 2,5 s depois de começar, e é ele que apaga a própria tela quando a cortina
       abre. Como aqui a cortina abre mais tarde (~2,65 s), ele já parou e a tela dele ficaria por cima do jogo para sempre.
       Então, quando a cortina abrir, este vigia apaga a tela da cinemática do mesmo jeito que o jogo apagaria. Ele não depende
       do resto deste arquivo (continua de pé mesmo se a camada de brasas der erro) e só segura a abertura se conseguiu ligar. */
    let vigiando = false;
    const aposentaCine = () => { try { if (cort.classList.contains("intro")) return; const c = cort.querySelector("#v10cine"); if (!c || c.tpIndo) return; c.tpIndo = 1;
        c.style.transition = "opacity .25s linear"; c.style.opacity = "0"; setTimeout(() => { try { c.remove(); cort.classList.remove("cine"); } catch (e) {} }, 280); } catch (e) {} };
    const vigiaCine = () => { if (vigiando) return true;
      try { const o = new MutationObserver(() => { if (!cort.classList.contains("intro")) { try { o.disconnect(); } catch (e) {} aposentaCine(); } });
        o.observe(cort, { attributes: true, attributeFilter: ["class"] }); vigiando = true; setTimeout(aposentaCine, 2400); setTimeout(aposentaCine, 5000); return true; } catch (e) { return false; } };
    try {
      if (!el("tpAbreCss")) { const st = document.createElement("style"); st.id = "tpAbreCss";
        st.textContent = "@keyframes tpTreme{0%,100%{translate:0 0;scale:1}20%{translate:-3px 2px;scale:1.02}40%{translate:3px -2px;scale:1.02}60%{translate:-2px -1px;scale:1.02}80%{translate:2px 1px;scale:1.02}}" +
          "#v6cort.tpTreme{animation:tpTreme .3s linear;box-shadow:0 0 0 6px #0b0814}"   /* o tremor aumenta a cortina 2% junto: sem isso, o deslocamento deixava uma tira da tela de trás aparecer nas bordas */; document.head.appendChild(st); }
      cort.insertBefore(cv, el("v6logo")); cort.appendChild(bt);
      bt.addEventListener("click", () => { try { abre(); } catch (e) {} });
      // o impacto acompanha as LETRAS do jogo (elas estouram 1 s depois que a abertura dele começa). Se este arquivo chegou
      // tarde (internet lenta) e as letras já saíram, não há impacto nem tempo extra: a abertura segue como era.
      const letra = cort.querySelector("#v6logo b"); let passou = NaN;
      try { const an = letra && letra.getAnimations ? letra.getAnimations()[0] : null; if (an && an.currentTime != null) passou = +an.currentTime; } catch (e) {}
      // (só com a cinemática do jogo de pé: sem ela — o jogo cai na abertura antiga, com as letras saindo já no começo — entram só as brasas e a luz)
      if (letra && passou < 1000 && cort.classList.contains("cine")) { letra.addEventListener("animationstart", impacto, { once: true }); tFalha = setTimeout(impacto, 1000 - passou + 80); }
      obs = new MutationObserver(() => { if (!cort.classList.contains("intro")) { limpa(); chegada(); } }); obs.observe(cort, { attributes: true, attributeFilter: ["class"] });
      (function quadro() {
        if (fim) return;
        try {
          const t = performance.now() - t0, sobe = lim(t / 800, 0, 1), dt = 1 / 60; quadros++;
          g.clearRect(0, 0, W, H);
          // feixes de luz saindo do centro (giram devagar; ficam mais fortes no impacto)
          const forca = sobe * .09 + (bateu ? .16 * Math.max(0, 1 - (performance.now() - bateu) / 500) : 0);
          g.save(); g.globalCompositeOperation = "lighter"; g.translate(cx, cy - 30);
          for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9 + t / 5200, la = .1 + .05 * Math.sin(t / 700 + i), R = Math.max(W, H);
            g.fillStyle = "rgba(255,196,110," + (forca * (i % 2 ? .6 : 1)).toFixed(3) + ")"; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a - la) * R, Math.sin(a - la) * R); g.lineTo(Math.cos(a + la) * R, Math.sin(a + la) * R); g.closePath(); g.fill(); }
          g.restore();
          // onda de choque: anel de blocos que abre e some
          if (bateu) { const v = (performance.now() - bateu) / 450; if (v < 1) { const R = 8 + v * Math.max(W, H) * .55, n = Math.round(R * 1.4); g.fillStyle = "rgba(255,236,190," + (.85 * (1 - v)).toFixed(2) + ")";
            for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n; g.fillRect((cx + Math.cos(a) * R) | 0, (cy - 30 + Math.sin(a) * R * .8) | 0, 2, 2); } } }
          // brasas subindo
          if (pt.length < 150 && Math.random() < .55 + sobe * .4) pt.push({ x: Math.random() * W, y: H + 2, vx: (Math.random() - .5) * 14, vy: -(18 + Math.random() * 46), l: 1.2 + Math.random() * 1.6, c: COR[(Math.random() * 4) | 0] });
          for (let i = pt.length - 1; i >= 0; i--) { const p = pt[i]; p.l -= dt; if (p.l <= 0 || p.y < -4) { pt.splice(i, 1); continue; }
            p.x += (p.vx + Math.sin((t + i * 97) / 380) * 8) * dt; p.y += p.vy * dt; g.globalAlpha = Math.min(1, p.l); g.fillStyle = p.c; g.fillRect(p.x | 0, p.y | 0, 1 + (i & 1), 1 + (i & 1)); }
          g.globalAlpha = 1;
        } catch (e) { return limpa(); }
        requestAnimationFrame(quadro);
      })();
      window.TP_ABRE = { quadros: () => quadros, bateu: () => !!bateu, pula: () => abre(), passou: () => passou };
      return true;
    } catch (e) { console.error("[animacoes] abertura", e); fim = false; limpa(); return false; }
  }
  // a tela inicial chega em sequência quando a cortina abre (só anima; nada fica escondido se algo falhar)
  function chegada() {
    try {
      if (calmo()) return;
      ["dayline", "legend", "bankline", "bStart", "tools"].map(el).filter(x => x && x.getClientRects().length).forEach((x, i) => {
        try { x.animate([{ opacity: 0, translate: "0 14px" }, { opacity: 1, translate: "0 0" }], { duration: 420, delay: 160 + i * 70, easing: CURVA, fill: "backwards" }); } catch (e) {} });
    } catch (e) {}
  }

  /* AMBIENTE VIVO (em todas as telas, por baixo dos painéis e dos botões): poeira e brasas flutuando, bordas escurecidas e uma
     cor de luz que muda com o momento (sala online, respondendo, por um fio, fim de partida). No computador, o fundo acompanha
     o mouse de leve. Desligado em movimento reduzido e em alto contraste. É só uma camada por cima do céu: não mexe no V9.ceu. */
  function ambiente() {
    const base = el("cv"); if (!base || el("tpAmb")) return;
    const K = 4, cv = document.createElement("canvas"), g = cv.getContext("2d");
    cv.id = "tpAmb"; cv.setAttribute("aria-hidden", "true"); cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none";
    base.insertAdjacentElement("afterend", cv);
    let W = 0, H = 0, ox = 0, oy = 0, ax = 0, ay = 0, n = 0, vez = 0, off = false;
    const mede = () => { W = cv.width = Math.max(40, Math.ceil(innerWidth / K)); H = cv.height = Math.max(40, Math.ceil(innerHeight / K)); n = innerWidth < 700 ? 16 : 30; };
    const LUZ = { casa: [255, 190, 110, .05, .34], sala: [150, 130, 255, .07, .38], pergunta: [255, 150, 80, .06, .44], perigo: [255, 60, 40, .12, .52], fim: [255, 220, 120, .1, .3] };
    const atual = LUZ.casa.slice(), pt = [];
    const visto = id => { const x = el(id); return !!(x && !x.classList.contains("hide")); };
    const momento = () => { try {
        if (visto("oFim")) return "fim";
        if (visto("oLobby")) return "sala";
        const m = typeof mode === "string" ? mode : "";
        if (m === "ask" || m === "porta") { if (typeof vidas === "number" && vidas === 1 && typeof RACE !== "undefined" && RACE && RACE.vid) return "perigo";
          if (m === "ask" && typeof RACE !== "undefined" && RACE && isFinite(RACE.fim) && typeof FB !== "undefined" && RACE.fim - FB.now() < 5000) return "perigo"; return "pergunta"; }
      } catch (e) {} return "casa"; };
    let qual = "casa";
    addEventListener("resize", mede); mede();
    addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; ax = (e.clientX / innerWidth - .5) * -7; ay = (e.clientY / innerHeight - .5) * -4; }, { passive: true });
    (function quadro() {
      requestAnimationFrame(quadro);
      try {
        if (++vez & 1) return;                                                       // ~30 quadros por segundo bastam
        const para = calmo() || document.hidden || document.body.classList.contains("contraste");
        if (para) { if (!off) { off = true; g.clearRect(0, 0, W, H); cv.style.display = "none"; } return; }
        if (off) { off = false; cv.style.display = ""; }
        if (!(vez % 20)) qual = momento();
        const alvo = LUZ[qual] || LUZ.casa; for (let i = 0; i < 5; i++) atual[i] += (alvo[i] - atual[i]) * .06;
        ox += (ax - ox) * .08; oy += (ay - oy) * .08;
        g.clearRect(0, 0, W, H);
        const cor = `${atual[0] | 0},${atual[1] | 0},${atual[2] | 0}`;
        g.fillStyle = `rgba(${cor},${atual[3].toFixed(3)})`; g.fillRect(0, 0, W, H);            // luz do momento
        const vg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.hypot(W, H) * .56);
        vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, `rgba(8,4,10,${atual[4].toFixed(3)})`); g.fillStyle = vg; g.fillRect(0, 0, W, H);   // bordas escuras
        while (pt.length < n) pt.push({ x: Math.random() * W, y: Math.random() * H, v: 2 + Math.random() * 7, f: Math.random() * 6, z: .4 + Math.random() * .6 });
        const t = performance.now() / 1000;
        for (const p of pt) { p.y -= p.v / 30; if (p.y < -2) { p.y = H + 2; p.x = Math.random() * W; }
          const x = p.x + Math.sin(t * .6 + p.f) * 3 + ox * p.z, y = p.y + oy * p.z, br = .25 + .45 * Math.abs(Math.sin(t * 1.3 + p.f));
          g.fillStyle = `rgba(${cor},${(br * p.z).toFixed(2)})`; g.fillRect(x | 0, y | 0, p.z > .8 ? 2 : 1, p.z > .8 ? 2 : 1); }
      } catch (e) { /* um quadro ruim não derruba nada */ }
    })();
    window.TP_AMB = { momento: () => qual, calcula: momento, graos: () => pt.length, parado: () => off, luz: () => atual.slice() };
  }

  function liga() {
    try { estilo(); } catch (e) { console.error("[animacoes] estilo", e); }
    try { SAI.forEach(id => { const p = el(id); if (p) vigia(p); }); } catch (e) { console.error("[animacoes] painéis", e); }
    try { lojaFirme(); } catch (e) { console.error("[animacoes] guarda-roupa (painel)", e); }
    try { guardaRoupa(); } catch (e) { console.error("[animacoes] guarda-roupa", e); }
    try { trocaDeFundo(); } catch (e) { console.error("[animacoes] fundo", e); }
    try { bichoVivo(); } catch (e) { console.error("[animacoes] bicho", e); }
    try { cenarioVivo(); } catch (e) { console.error("[animacoes] cenário", e); }
    try { ambiente(); } catch (e) { console.error("[animacoes] ambiente", e); }
    const marca = () => { try { document.body.classList.toggle("tpCalmo", calmo()); } catch (e) {} }; marca(); setInterval(marca, 1500);
  }
  // roda depois que o jogo montou tudo (o guarda-roupa e os painéis já existem)
  // a abertura do jogo começa antes do load: tenta já, quando a página termina de montar e, por último, no load
  let abriuMais = false; const tentaAbertura = () => { if (abriuMais) return; try { abriuMais = !!aberturaMais(); } catch (e) { console.error("[animacoes] abertura", e); } };
  tentaAbertura(); if (!abriuMais) { addEventListener("DOMContentLoaded", tentaAbertura); addEventListener("load", tentaAbertura); }
  if (document.readyState === "complete") liga(); else addEventListener("DOMContentLoaded", liga);   // 23/12: era no "load", que agora espera as perguntas
})();
