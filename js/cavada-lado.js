/* 16/12 (pedido do quito): CAVADA LADO A LADO.
   Uma cavada por dia, com 7 perguntas iguais pra todo mundo (diferentes das da Cavada do Dia), e você cava vendo os outros do lado.
   - Quem já jogou hoje aparece como FANTASMA: refaz a cavada dele pergunta a pergunta, junto com você (quando você responde a 1ª, ele desce a 1ª dele...).
   - Quem está jogando agora aparece AO VIVO (bolinha verde) e desce quando responde de verdade.
   - A resposta de cada um só aparece depois que você responde a mesma pergunta (ninguém cola).
   O jogo em si é a Cavada do Dia de sempre (fluxo.js): aqui só trocamos as perguntas e o lugar onde o progresso fica guardado,
   e desenhamos a "pista" com as colunas de todo mundo.
   Firebase: lado/<dia>-<idioma>-<código das perguntas>/<jogador> = { n:nome, r:"35x2" (raridade de cada resposta, x = não valeu),
   a:"resp1|resp2|...", p:pontos, f:terminou, t:hora, ap:aparência do bicho }. As regras estão no database.rules.json. */
(function(){
  const LADO_DIARIO = false;   // botões do modo diário na tela inicial e no menu (desligados: o modo fica só no Naja Party)
  const K_EST = "digLado1", K_ID = "digLadoId", K_NOME = "digLadoNome";
  Object.assign(STR.pt, { ladoBtn:"CAVADA LADO A LADO", ladoT:"👥 CAVADA LADO A LADO",
    ladoDesc:"As mesmas {q} perguntas pra todo mundo hoje, e você cava vendo os outros do seu lado. Quem já jogou aparece como <b>fantasma</b>, refazendo a cavada dele pergunta a pergunta junto com você. Quem está jogando agora aparece <b>ao vivo</b>. A resposta de cada um só aparece depois que você responde a mesma pergunta.",
    ladoNomePh:"seu nome (os outros veem)", ladoGo:"CAVAR ▼", ladoCont:"CONTINUAR ▼", ladoVer:"VER O RESULTADO", ladoErrNome:"ESCREVE SEU NOME PRIMEIRO",
    ladoHoje:"HOJE JÁ CAVARAM {n}", ladoNinguem:"Ninguém cavou ainda hoje. Você vai ser o primeiro!", ladoCarrega:"Vendo quem já cavou…",
    ladoOff:"Sem conexão com os outros agora: você cava do mesmo jeito, mas sozinho.", ladoVivo:"AO VIVO", ladoOffC:"👥 sem conexão: cavando sozinho", ladoVoce:"VOCÊ",
    ladoTopo:"👥 {n} · {v} ao vivo · você {p}º", ladoTopo1:"👥 só você por enquanto", ladoCardT:"OS OUTROS NESSA PERGUNTA", ladoNao:"não valeu",
    ladoRank:"👥 LADO A LADO HOJE", ladoAinda:"cavando…", ladoMais:"+{n} jogadores" });
  Object.assign(STR.en, { ladoBtn:"SIDE BY SIDE DIG", ladoT:"👥 SIDE BY SIDE DIG",
    ladoDesc:"The same {q} prompts for everyone today, and you dig watching the others beside you. People who already played show up as <b>ghosts</b>, replaying their dig prompt by prompt along with you. People playing right now show up <b>live</b>. Each answer is only shown after you answer that same prompt.",
    ladoNomePh:"your name (others see it)", ladoGo:"DIG ▼", ladoCont:"RESUME ▼", ladoVer:"SEE THE RESULT", ladoErrNome:"TYPE YOUR NAME FIRST",
    ladoHoje:"{n} DUG TODAY", ladoNinguem:"Nobody dug yet today. You'll be the first!", ladoCarrega:"Checking who dug…",
    ladoOff:"Can't reach the others right now: you can still dig, just alone.", ladoVivo:"LIVE", ladoOffC:"👥 offline: digging alone", ladoVoce:"YOU",
    ladoTopo:"👥 {n} · {v} live · you're #{p}", ladoTopo1:"👥 just you so far", ladoCardT:"THE OTHERS ON THIS PROMPT", ladoNao:"missed",
    ladoRank:"👥 SIDE BY SIDE TODAY", ladoAinda:"digging…", ladoMais:"+{n} players" });
  const LADO_N = { pt:"LADO A LADO #{n}", en:"SIDE BY SIDE #{n}" };

  const meuId = (() => { let v = ler(K_ID, ""); if (!/^[a-z0-9]{10}$/.test(v)) { const A = "abcdefghijkmnpqrstuvwxyz23456789"; v = Array.from({ length:10 }, () => A[Math.random()*A.length | 0]).join(""); grava(K_ID, v); } return v; })();
  const esc2 = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const esperaFB = () => new Promise(ok => { let n = 0; const t = () => window.FB ? ok(window.FB) : (++n > 50 ? ok(null) : setTimeout(t, 200)); t(); });

  // as 7 perguntas de hoje: a mesma mistura da Cavada do Dia, sorteio diferente e sem repetir nenhuma de lá
  function perguntas(){
    const doDiaHoje = new Set(cavadaDoDia()), P = pool().filter(doDia).filter(d => !doDiaHoje.has(d.id)), out = [];
    COTA.forEach(([f, q], j) => { const ids = embaralha(P.filter(d => d.fam === f).map(d => d.id).sort(), rng(4401557 + j*7919)), n = ids.length; if (!n) return;
      const ini = ((hoje*q*3 + 17) % n + n) % n; for (let k = 0; k < Math.min(q, n); k++) out.push(ids[(ini + k) % n]); });
    for (let i = 0; out.length < N_DIA && i < 50; i++) { const d = P[(hoje*17 + i*131) % P.length]; if (d && !out.includes(d.id)) out.push(d.id); }
    return embaralha(out, rng(hoje*43 + 5)).slice(0, N_DIA);
  }
  function estado(){
    let E = ler(K_EST, null);
    if (!E || E.dia !== hoje || !Array.isArray(E.ids) || !Array.isArray(E.log)) {
      const ids = perguntas(); E = { dia:hoje, ids, log:[], score:0, done:false, pend:null, prazo:0, lang:CFG.lang,
        chave:`${DIA_N}-${CFG.lang}-${fnv(ids.join(",")).toString(36).slice(0, 6)}` };
    }
    return E;
  }

  /* ---------- estado da partida ---------- */
  const L = { on:false, E:null, outros:{}, fb:null, off:false, nome:"", env:"", envT:0, anim:new Map(), spr:new Map(), raf:0, vis:0, esc:600 };
  const nQ = () => (L.E && L.E.ids && L.E.ids.length) || N_DIA;   // diário: 7; na sala do Naja Party: o que o líder escolheu
  const visto = () => !L.E ? 0 : L.E.done ? nQ() : L.E.log.length;   // quantas perguntas você já respondeu = quanto dos outros dá pra ver
  const ateAqui = (o, n) => (o.r || "").slice(0, n).split("");
  const fundoDe = (o, n) => ateAqui(o, n).reduce((s, c) => s + (c === "x" ? 0 : TIERS[+c].m), 0);
  const ptsDe = (o, n) => ateAqui(o, n).reduce((s, c) => s + (c === "x" ? 0 : TIERS[+c].pts), 0);
  const aoVivo = o => !o.f && window.FB && FB.now() - (o.t || 0) < 45000;
  const nomeDe = o => String(o.n || "?").slice(0, 15);
  const A = id => { let a = L.anim.get(id); if (!a) L.anim.set(id, a = {}); return a; };   // a animação de cada um (o Firebase troca os objetos a cada novidade)

  function ouve(chave, cb){
    if (L.fb && L.fb.chave === chave) { cb && cb(); return; }
    esperaFB().then(async FB => {
      if (!FB) { L.off = true; cb && cb(); return; }
      try { await FB.login(); } catch (e) { L.off = true; cb && cb(); return; }
      const ref = FB.ref("lado/" + chave); L.fb = { chave };
      FB.onValue(ref, s => { if (L.sala) return; const v = s.val() || {}; delete v[meuId]; L.outros = v; L.off = false; if (L.on) atualizaLista(); else painelLista(); cb && (cb(), cb = null); },
        () => { L.off = true; if (!L.on) painelLista(); cb && (cb(), cb = null); });
    });
  }
  // manda o seu progresso (a cada resposta e, enquanto joga, um "sinal de vida" a cada 15 s pra aparecer ao vivo)
  function publica(){
    if (!L.on || !L.E || !window.FB || (L.off && !L.sala)) return;
    const E = L.E, r = E.log.map(l => l ? String(l.t) : "x").join(""), agora = Date.now(), feito = !!E.done;
    if (r === L.env && feito === L.envF && agora - L.envT < 15000) return;
    if (feito && L.envF && r === L.env) return;
    L.env = r; L.envF = feito; L.envT = agora;
    const a = E.log.map(l => l ? String((CFG.lang === "en" && l.ne) || l.n || "").replace(/\|/g, "/").slice(0, 40) : "").join("|").slice(0, L.sala ? 3000 : 400);
    if (L.sala) {   // na sala do Naja Party: vai pra live/<eu>/c (o mesmo lugar que a Masmorra usa; não precisa de regra nova)
      const c = { g:L.sala.gid, d:E.score | 0, q:r, a, n:E.log.length, x:feito ? 1 : 0 }; try { const ap = masmAp(); if (ap) c.ap = ap; } catch (e) {}
      FB.update(oRef(`${L.sala.code}/live/${ON.uid}`), { c }).catch(() => {}); return; }
    const rec = { n:L.nome, r, a, p:E.score | 0, f:feito, t:FB.now() }; try { const ap = masmAp(); if (ap) rec.ap = ap; } catch (e) {}
    FB.login().then(() => FB.set(FB.ref(`lado/${E.chave}/${meuId}`), rec)).catch(e => { console.warn("[lado] não gravou", e && e.message); });
  }

  /* ---------- painel de entrada ---------- */
  function monta(){
    const p = document.createElement("div"); p.id = "ladoP"; p.className = "panel hide"; p.setAttribute("role", "dialog"); p.setAttribute("aria-labelledby", "ladoPT");
    p.innerHTML = `<h2 id="ladoPT" data-t="ladoT"></h2><p id="ladoDesc"></p>
      <input id="ladoNome" type="text" maxlength="15" spellcheck="false" autocomplete="off" aria-label="Nome">
      <div id="ladoLista" class="ladoLista" aria-live="polite"></div><div id="ladoMsg" class="pmsg" aria-live="polite"></div>
      <div class="row"><button class="btn ghost" id="ladoVolta" type="button" data-t="back2">◀ BACK</button><button class="btn lava" id="ladoVai" type="button"></button></div>`;
    document.body.appendChild(p);
    const pista = document.createElement("div"); pista.id = "ladoPista"; pista.className = "hide"; pista.setAttribute("aria-hidden", "true");
    pista.innerHTML = `<div id="ladoTopo"></div><canvas id="ladoC"></canvas>`; document.body.appendChild(pista);
    const cardL = document.createElement("div"); cardL.id = "ladoCard"; cardL.hidden = true; $("cMore").after(cardL);
    // 16/12 (pedido do quito): o modo fica só dentro do Naja Party. O botão verde da tela inicial e o do menu ☰ saíram;
    // pra voltar com eles, troque LADO_DIARIO pra true (o modo diário continua todo aqui embaixo).
    if (LADO_DIARIO) {
    const doca = $("v8dock"), b = document.createElement("button"); b.type = "button"; b.id = "ladoDock"; b.className = "v8d ladoDock";
    b.appendChild(icone()); const s = document.createElement("span"); s.dataset.t = "ladoBtn"; b.appendChild(s); b.onclick = () => { try { SOM.clique(); } catch (e) {} abre(); };
    if (doca) doca.insertBefore(b, $("acDock") || null); else { const t = $("titleBtns"); if (t) t.appendChild(b); }
    const m = document.createElement("button"); m.type = "button"; m.className = "btn"; m.id = "bLado"; m.dataset.t = "ladoBtn"; m.onclick = abre;
    const grade = document.querySelector("#menu .mgrid"), depois = $("bFree"); grade.insertBefore(m, depois ? depois.nextSibling : null);
    }
    $("ladoVolta").onclick = fechaPainel; $("ladoVai").onclick = comeca;
    $("ladoNome").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); comeca(); } });
  }
  function icone(){   // duas toupeirinhas lado a lado, cada uma no seu túnel
    const D = ["..aa......bb..", ".aaaa....bbbb.", ".akka....bkkb.", ".aaaa....bbbb.", "..tt......tt..", "..tt......tt..", "..tt......tt..", "..tt......tt..", "..tt......tt..", "..ttg.....tt..", ".....g....ttg.", "..............", ".............."];
    const COR = { a:"#ffd257", b:"#7fd0ff", k:"#1a1210", t:"#120c08", g:"#86c24f" };
    const c = document.createElement("canvas"); c.width = c.height = 14; const g = c.getContext("2d");
    g.fillStyle = "#5b3a22"; g.fillRect(0, 4, 14, 10); g.fillStyle = "#86c24f"; g.fillRect(0, 4, 14, 1);
    D.forEach((l, y) => [...l].forEach((ch, x) => { if (COR[ch]) { g.fillStyle = COR[ch]; g.fillRect(x, y, 1, 1); } })); c.setAttribute("aria-hidden", "true"); return c;
  }
  function abre(){
    L.E = estado(); escondePaineis(); show("title", false); show("titleBtns", false);
    $("ladoDesc").innerHTML = tr("ladoDesc", { q:N_DIA });
    const nm = $("ladoNome"); nm.placeholder = tr("ladoNomePh"); nm.value = ler(K_NOME, "") || ($("oName") && $("oName").value) || "";
    $("ladoVai").textContent = L.E.done ? tr("ladoVer") : (L.E.log.length || L.E.pend != null) ? tr("ladoCont") : tr("ladoGo");
    $("ladoMsg").textContent = ""; $("ladoLista").innerHTML = `<p class="help">${tr("ladoCarrega")}</p>`;
    show("ladoP", true); if (!nm.value) nm.focus({ preventScroll:true });
    ouve(L.E.chave, painelLista);
  }
  function fechaPainel(){ show("ladoP", false); show("title", true); show("titleBtns", true); }
  function painelLista(){
    const box = $("ladoLista"); if (!box || $("ladoP").classList.contains("hide")) return;
    if (L.off) { box.innerHTML = `<p class="help">${tr("ladoOff")}</p>`; return; }
    const lista = Object.values(L.outros).filter(o => o && o.r != null);
    if (!lista.length) { box.innerHTML = `<p class="help">${tr("ladoNinguem")}</p>`; return; }
    const vivos = lista.filter(aoVivo).length;
    box.innerHTML = `<div class="ladoH">${tr("ladoHoje", { n:lista.length })}${vivos ? ` · <i class="vivo">● ${vivos} ${tr("ladoVivo")}</i>` : ""}</div>`
      + `<div class="ladoNomes">${lista.sort((a, b) => aoVivo(b) - aoVivo(a) || (b.t || 0) - (a.t || 0)).slice(0, 12).map(o => `<span${aoVivo(o) ? ' class="vivo"' : ""}>${esc2(nomeDe(o))}</span>`).join("")}</div>`;
  }

  /* ---------- começar: é a Cavada do Dia de sempre, com as perguntas e o lugar de guardar trocados ---------- */
  function comeca(){
    const nome = $("ladoNome").value.trim().replace(/\s+/g, " ").slice(0, 15);
    if (!nome) { $("ladoMsg").textContent = tr("ladoErrNome"); $("ladoNome").focus(); return; }
    grava(K_NOME, nome); L.nome = nome; L.on = true; show("ladoP", false);
    STR.pt.dailyN = LADO_N.pt; STR.en.dailyN = LADO_N.en; STR.pt.v6Img1 = LADO_N.pt; STR.en.v6Img1 = LADO_N.en;
    KEY.dia = K_EST; DAY = L.E; if (!L.E.lang) L.E.lang = CFG.lang; grava(K_EST, L.E);
    document.body.classList.add("lado"); L.vis = visto();
    cavaDoDia();
    ouve(L.E.chave);
    clearInterval(L.tick); L.tick = setInterval(() => { publica(); if (mode !== "end") atualizaLista(); }, 1000);
    cancelAnimationFrame(L.raf); L.raf = requestAnimationFrame(pinta);
  }
  // fluxo.js chama estas funções; no Lado a Lado elas não mexem na sequência nem na curva da Cavada do Dia
  const fechaDia0 = fechaDia; fechaDia = function(){ if (L.on) return; return fechaDia0.apply(this, arguments); };
  const texto0 = textoShare; textoShare = function(){ const t = texto0.apply(this, arguments); return L.on ? t.replace(`TOUPIX #${DIA_N}`, `TOUPIX · ${tr("dailyN", { n:DIA_N })}`) : t; };
  const endGame0 = endGame;
  endGame = function(){
    if (!L.on) return endGame0.apply(this, arguments);
    const r0 = race; race = true;   // "race" só durante o fim: sem curva da Cavada do Dia e sem o bônus de moedas do dia (esse é da Cavada do Dia)
    try { endGame0.apply(this, arguments); } finally { race = r0; }
    try { publica(); atualizaLista(); fimLista();
      if (L.sala) { show("bAgain", false); show("bTour2", false); const es = $("eStats"); if (es) es.innerHTML = tr("cEnd"); } } catch (e) { console.error("[lado] fim", e); }
  };
  const card0 = mostraCard;
  mostraCard = function(){ card0.apply(this, arguments); try { cardOutros(); } catch (e) { console.error("[lado] cartão", e); } };
  const esconde0 = escondePaineis; escondePaineis = function(){ esconde0.apply(this, arguments); if ($("ladoP") && !L.on) show("ladoP", false); };

  /* ---------- os outros: quem aparece na pista e até onde ---------- */
  function atualizaLista(){
    if (!L.on) return;
    const n = visto(), novo = n !== L.vis; L.vis = n;
    const agora = performance.now();
    Object.entries(L.outros).forEach(([id, o]) => {
      if (!o || o.r == null) return;
      const alvo = fundoDe(o, n), k = Math.min(n, o.r.length), a = A(id);
      if (a.d == null) { a.d = alvo; a.de = alvo; a.para = alvo; a.t0 = 0; a.dur = 0; a.k = k; return; }
      if (alvo !== a.para || k !== a.k) { a.de = a.d; a.para = alvo; a.t0 = agora + (novo ? Math.random()*350 : 0); a.dur = (1.3 + Math.sqrt(Math.abs(alvo - a.de) / 100)*.85)*1000; a.k = k; a.chega = 1; }
    });
    const vivos = Object.values(L.outros).filter(aoVivo).length, outros = Object.values(L.outros).filter(o => o && o.r != null);
    const meus = score, pos = 1 + outros.filter(o => ptsDe(o, n) > meus).length;
    $("ladoTopo").innerHTML = outros.length ? tr("ladoTopo", { n:outros.length + 1, v:vivos, p:pos }) : tr("ladoTopo1");
    if (L.off) $("ladoTopo").textContent = tr("ladoOffC");
    if (mode === "end") fimLista();
  }
  function escolhidos(max){
    const lista = Object.entries(L.outros).filter(([, o]) => o && o.r != null).map(([id, o]) => ({ id, o }));
    lista.sort((a, b) => aoVivo(b.o) - aoVivo(a.o) || (A(b.id).d || 0) - (A(a.id).d || 0) || (b.o.t || 0) - (a.o.t || 0));
    // mantém quem já estava na pista no mesmo lugar (não fica pulando de coluna)
    const fic = (L.cols || []).filter(id => lista.some(x => x.id === id)).slice(0, max);
    lista.forEach(x => { if (fic.length < max && !fic.includes(x.id)) fic.push(x.id); });
    L.cols = fic; return fic;
  }
  function sprite(id, ap, pose){
    const k = `${id}|${pose || ""}|${JSON.stringify(ap || {})}`;
    if (!L.spr.has(k)) { let c = null; try { c = id === "eu" ? V6.bicho(pose, 3) : V6.bicho(pose, 3, ap || masmVisual(id)); } catch (e) { try { c = V6.bicho(pose, 3); } catch (e2) {} } L.spr.set(k, c); }
    return L.spr.get(k);
  }

  /* ---------- a pista: todo mundo lado a lado, na mesma escala ---------- */
  function pinta(t){
    if (!L.on) return; L.raf = requestAnimationFrame(pinta);
    const box = $("ladoPista"), estreito = innerWidth < 700;
    const mostra = started && mode !== "title" && mode !== "end" && mode !== "up" && !(estreito && (mode === "card" || mode === "land")) && !document.querySelector("#menu:not(.hide), #cfg:not(.hide), #v6loja:not(.hide)");
    box.classList.toggle("hide", !mostra); if (!mostra) return;
    const c = $("ladoC"), r = c.getBoundingClientRect(); if (r.width < 40 || r.height < 40) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), Wc = Math.round(r.width), Hc = Math.round(r.height);
    if (c.width !== Wc*dpr || c.height !== Hc*dpr) { c.width = Wc*dpr; c.height = Hc*dpr; }
    const g = c.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.imageSmoothingEnabled = false;
    // quem entra: você + quantos couberem (pelo menos 38 px por coluna)
    const max = Math.max(1, Math.min(19, Math.floor(Wc / (estreito ? 34 : 30)) - 1)), ids = escolhidos(max), agora = performance.now();
    ids.forEach(id => { const a = A(id); if (a.t0 && agora >= a.t0) { const p = Math.min(1, (agora - a.t0) / a.dur), e = p < .5 ? 4*p*p*p : 1 - Math.pow(-2*p + 2, 3)/2;
      a.d = a.de + (a.para - a.de)*e; a.mexe = p < 1;
      if (p >= 1 && a.chega) { a.chega = 0; a.pop = agora; } } else a.mexe = false; });
    const eu = Math.max(0, moleD), cols = [{ eu:true, d:eu, nome:tr("ladoVoce"), mexe:digging, r:log.map(l => l ? String(l.t) : "x").join(""), ap:null, id:meuId }]
      .concat(ids.map(id => { const o = L.outros[id], a = A(id); return { d:Math.max(0, a.d || 0), nome:nomeDe(o), vivo:aoVivo(o), mexe:a.mexe, r:(o.r || "").slice(0, a.mexe ? Math.max(0, (a.k || 0) - 1) : (a.k || 0)), ap:o.ap, id, pop:a.pop }; }));
    const ord = [cols[0]]; cols.slice(1).forEach((x, i) => i % 2 ? ord.push(x) : ord.unshift(x));   // você no meio
    const topo = 16, rodape = 14, chao = topo + 10, altura = Hc - chao - rodape - 4;
    const fundoMax = Math.max(600, ...cols.map(x => x.d)) * 1.12; L.esc += (fundoMax - L.esc)*.06; const esc = Math.max(L.esc, fundoMax*.9);
    const Y = d => chao + Math.min(1, d / esc) * altura;
    // terra em faixas de camada
    g.fillStyle = "#120c08"; g.fillRect(0, 0, Wc, Hc);
    g.fillStyle = "#1f1220"; g.fillRect(0, 0, Wc, chao);
    LAYERS.forEach((Ly, i) => { const y0 = Y(Ly.from), y1 = i + 1 < LAYERS.length ? Y(LAYERS[i + 1].from) : Hc; if (y0 >= Hc) return;
      g.fillStyle = Ly.pal[0]; g.fillRect(0, y0, Wc, y1 - y0); g.fillStyle = Ly.pal[2]; for (let x = (i*7) % 9; x < Wc; x += 9) g.fillRect(x, y0 + ((x*13) % Math.max(1, y1 - y0 - 3)), 3, 3); });
    g.fillStyle = "#86c24f"; g.fillRect(0, chao - 2, Wc, 3);
    g.fillStyle = "#120c08"; g.fillRect(0, Hc - rodape - 2, Wc, rodape + 2);   // faixa escura embaixo, pra ler a profundidade
    const cw = Wc / ord.length;
    ord.forEach((col, i) => {
      const x = cw*i + cw/2, w = Math.max(10, Math.min(cw*.62, 30)), yb = Y(col.d);
      g.fillStyle = "rgba(6,4,3,.72)"; g.fillRect(Math.round(x - w/2), chao, Math.round(w), Math.max(0, yb - chao));   // o túnel
      if (col.eu) { g.strokeStyle = "rgba(242,169,59,.55)"; g.lineWidth = 1; g.strokeRect(Math.round(cw*i) + .5, .5, Math.round(cw) - 1, Hc - 1); }
      // uma marquinha por resposta, na profundidade em que ela chegou
      let acc = 0; [...col.r].forEach(ch => { if (ch === "x") return; const T = TIERS[+ch]; acc += T.m; const yy = Y(acc);
        g.fillStyle = T.col === "rainbow" ? `hsl(${(t/6 + acc) % 360} 90% 62%)` : T.col; g.fillRect(Math.round(x + w/2 + 1), Math.round(yy) - 2, 4, 3); });
      // o bicho
      const spr = sprite(col.eu ? "eu" : col.id, col.eu ? null : col.ap, col.mexe && Math.floor(t / 90) % 2 ? "dig" : undefined);
      if (spr) { const hS = Math.min(cw*.9 * spr.height / spr.width, 34, altura*.35), wS = hS * spr.width / spr.height;
        g.save(); g.translate(x, Math.max(chao + hS/2 - 4, yb - hS/2)); if (col.mexe) g.rotate(Math.PI + Math.sin(t / 60)*.12);
        if (col.pop && t - col.pop < 400) { const s2 = 1 + .25*Math.sin((t - col.pop) / 400 * Math.PI); g.scale(s2, s2); }
        g.globalAlpha = col.eu || col.vivo ? 1 : .8; g.drawImage(spr, -wS/2, -hS/2, wS, hS); g.restore(); g.globalAlpha = 1; }
      // nome em cima, profundidade embaixo
      g.font = `${estreito ? 8 : 9}px Silkscreen, monospace`; g.textAlign = "center"; g.textBaseline = "middle";
      let nm = col.nome.toUpperCase(); while (nm.length > 2 && g.measureText(nm).width > cw - (col.vivo ? 9 : 3)) nm = nm.slice(0, -1);
      g.fillStyle = col.eu ? "#f2a93b" : "#f3e9dc"; g.fillText(nm, x + (col.vivo ? 4 : 0), 8);
      if (col.vivo) { g.fillStyle = "#5fe36a"; const tw = g.measureText(nm).width; g.beginPath(); g.arc(x + 4 - tw/2 - 6, 8, 2.6, 0, 7); g.fill(); }
      let fd = `${fmtL(Math.floor(col.d))}m`; if (g.measureText(fd).width > cw - 3) fd = col.d >= 1000 ? `${(col.d / 1000).toFixed(1).replace(".", CFG.lang === "pt" ? "," : ".")}k` : String(Math.floor(col.d));
      g.fillStyle = col.eu ? "#f2a93b" : "#b9a892"; g.fillText(fd, x, Hc - 8);
    });
  }

  /* ---------- no cartão: o que os outros responderam nessa pergunta ---------- */
  function cardOutros(){
    const box = $("ladoCard"); if (!box) return; if (!L.on || free || comp) { box.hidden = true; return; }
    const i = qi, lst = Object.values(L.outros).filter(o => o && o.r && o.r.length > i).map(o => ({ o, c:o.r[i], a:String(o.a || "").split("|")[i] || "" }));
    if (!lst.length) { box.hidden = true; return; }
    lst.sort((a, b) => (b.c === "x" ? -1 : +b.c) - (a.c === "x" ? -1 : +a.c));
    const mx = innerHeight < 760 ? 3 : 4;
    box.innerHTML = `<div class="mt">${tr("ladoCardT")}</div>` + lst.slice(0, mx).map(({ o, c, a }) => {
      if (c === "x") return `<div class="mr"><b style="color:#a8927a">${tr("ladoNao")}</b><span>${esc2(nomeDe(o))}</span></div>`;
      const T = TIERS[+c], rb = T.col === "rainbow";
      return `<div class="mr"><b class="${rb ? "rainbow" : ""}" style="${rb ? "" : `color:${T.col}`}">${L10("tiers")[+c]}</b><span>${esc2(nomeDe(o))}${a ? ` · “${esc2(a)}”` : ""}</span></div>`; }).join("")
      + (lst.length > mx ? `<p class="mn">${tr("ladoMais", { n:lst.length - mx })}</p>` : "");
    box.hidden = false;
  }

  /* ---------- no fim: a classificação de hoje ---------- */
  function fimLista(){
    if (!L.on) return; let box = $("ladoFim");
    if (!box) { box = document.createElement("div"); box.id = "ladoFim"; $("eRank").after(box); }
    const eu = { nome:L.nome, p:score, r:L.E.log.map(l => l ? String(l.t) : "x").join(""), eu:true, f:true };
    const todos = [eu].concat(Object.values(L.outros).filter(o => o && o.r != null).map(o => ({ nome:nomeDe(o), p:ptsDe(o, nQ()), r:o.r, vivo:aoVivo(o), f:o.f })))
      .sort((a, b) => b.p - a.p || (a.eu ? -1 : b.eu ? 1 : 0));
    const k = todos.findIndex(x => x.eu), mostra = todos.slice(0, 8); if (k >= 8) mostra.push(todos[k]);
    const quad = r => [...r].map(c => { const T = c === "x" ? null : TIERS[+c]; return `<i style="background:${!T ? "#120c08" : T.col === "rainbow" ? "linear-gradient(135deg,#ff4d6d,#ffd257,#86c24f,#4c8dff,#a35cff)" : T.col}"></i>`; }).join("");
    box.innerHTML = `<div class="ladoRT">${tr("ladoRank")}</div><ol>` + mostra.map(x => `<li class="${x.eu ? "eu" : ""}"><b>${todos.indexOf(x) + 1}º</b><span class="nm">${x.vivo ? '<i class="vivo">●</i> ' : ""}${esc2(x.eu ? `${x.nome} (${tr("ladoVoce").toLowerCase()})` : x.nome)}</span><span class="q">${quad(x.r)}</span><span class="m">${x.f ? fmtL(x.p*10) + " m" : tr("ladoAinda")}</span></li>`).join("") + "</ol>";
  }

  /* ---------- 16/12 (pedido do quito): o mesmo modo dentro do NAJA PARTY, numa sala, todo mundo ao mesmo tempo ----------
     O líder sorteia 7 perguntas e todo mundo começa junto. Cada um cava no seu ritmo (com o tempo por pergunta da sala)
     e vê os outros da sala na pista, ao vivo. Quando todos terminam, aparece o ranking da sala (quem cavou mais fundo ganha).
     O placar de cada um vai em rooms/<sala>/live/<id>/c, o mesmo lugar da Masmorra (as regras do Firebase já aceitam). */
  Object.assign(STR.pt, { m_lado:"👥 Cavada Lado a Lado", d_lado:"as mesmas perguntas pra todo mundo, sorteadas do banco inteiro, ao mesmo tempo. Cada um cava no seu ritmo e vê os outros cavando do lado. Resposta mais rara cava mais fundo; ganha quem chegar mais fundo." });
  Object.assign(STR.en, { m_lado:"👥 Side by Side Dig", d_lado:"the same prompts for everyone, drawn from the whole bank, at the same time. Each one digs at their own pace and sees the others digging beside them. Rarer answers dig deeper; the deepest digger wins." });
  const SALA_N = { pt:"LADO A LADO", en:"SIDE BY SIDE" }, SALA_QS = [7, 10, 15, 20, 30, 50];
  try {
    MODOS.push("lado"); TEMPOS.lado = [15, 25, 40]; TEMPO_PAD.lado = 25;
    const lobby0 = oLobbyModo;
    oLobbyModo = function(r, lider){ lobby0.apply(this, arguments);
      const c = lider ? oCfg() : ((r.game && r.game.cfg) || {}); if (c.modo !== "lado") return;
      ["oLivesL","oTemaL","oTipoL"].forEach(id => show(id, false));
      const rs = $("oRodSel"); if (rs.dataset.k !== "lado") { rs.dataset.k = "lado"; rs.innerHTML = SALA_QS.map(n => `<option>${n}</option>`).join(""); }   // 16/12 (pedido do quito): o líder escolhe quantas
      const n = SALA_QS.includes(+c.rod) ? +c.rod : 10; if (lider) { rs.value = String(n); if (c.rod !== n) c.rod = n; } show("oRodL", lider);
      $("oModoDesc").textContent = `${tr("m_lado")} · ${fmtTempo(c.tempo || 25)} · ${tr("nQ", { n })} — ${tr("d_lado")}`; };
    const lobbyVolta = oLobbyModo;   // nos outros modos o seletor de perguntas volta a ser 10, 15, 20 (Velocidade)
    oLobbyModo = function(r, lider){ const c = lider ? oCfg() : ((r.game && r.game.cfg) || {}), rs = $("oRodSel");
      if (c.modo !== "lado" && rs.dataset.k === "lado") { rs.dataset.k = ""; rs.innerHTML = [10, 15, 20].map(n => `<option>${n}</option>`).join(""); if (lider) rs.value = String([10, 15, 20].includes(+c.rod) ? c.rod : 10); }
      return lobbyVolta.apply(this, arguments); };
    $("oModoSel").addEventListener("change", e => { if (e.target.value !== "lado") oLobbyModo(ON && ON.room || {}, true); });   // trocou de modo: o seletor volta na hora
    const start0 = $("oStartB").onclick;
    $("oStartB").onclick = function(){
      if (!ON || oCfg().modo !== "lado") return start0.apply(this, arguments);
      const pl = ON.room.players || {}, ids = Object.keys(pl).sort((a, b) => pl[a].joined - pl[b].joined); if (ids.length < 2) return;
      const qs = misturaFamilias(pool().filter(doDia)).filter(id => getQ(id)).slice(0, SALA_QS.includes(+oCfg().rod) ? +oCfg().rod : 10), t0 = FB.now() + 1500;
      FB.update(oRef(ON.code), { "meta/state":"play", game:{ modo:"lado", cfg:{ ...oCfg() }, order:ids, ids:qs, round:1, phase:"go", t0, gid:t0 } });
      oGarante(); };
    const partida0 = oPartida;
    oPartida = function(r){ const g = r.game; if (!g || g.modo !== "lado") return partida0.apply(this, arguments);
      return g.phase === "fim" ? salaFim(r) : salaTela(r); };
    const tick0 = oTickGeral;
    oTickGeral = function(){ const g = ON && ON.room && ON.room.game; if (!g || g.modo !== "lado") return tick0.apply(this, arguments);
      if (ON.host !== ON.uid || ON.room.meta.state !== "play" || g.phase === "fim") return;
      if (!ON.hbT || performance.now() - ON.hbT > 3000) { ON.hbT = performance.now(); FB.update(oGame(), { hb:FB.now() }).catch(() => {}); }   // sinal de vida do líder
      const pl = ON.room.players || {}, lv = ON.room.live || {}, aqui = g.order.filter(u => pl[u]);
      const todos = aqui.length && aqui.every(u => (oViva(lv, u, "c", g) || {}).x), estourou = FB.now() > g.t0 + (g.ids || []).length*((g.cfg.tempo || 25) + 40)*1000;
      if (!todos) ON.ladoTodosT = 0; else if (!ON.ladoTodosT) ON.ladoTodosT = performance.now();
      if ((todos && performance.now() - ON.ladoTodosT > 3500) || estourou) FB.update(oGame(), { phase:"fim" }); };   // 3,5 s pra todo mundo ver a própria cavada antes do pódio
    const limpa0 = oLimpaCena;
    oLimpaCena = function(){ if (L.sala) salaSai(); return limpa0.apply(this, arguments); };
  } catch (e) { console.error("[lado] Naja Party", e); }
  function salaTela(r){
    const g = r.game, eu = ON.uid, pl = r.players || {}, lv = r.live || {};
    if (!ON.jogo || !L.sala || L.sala.gid !== g.gid) { ON.jogo = true; oEntraCena(); salaEntra(g); }
    const o = {}; g.order.forEach(u => { if (u === eu || !pl[u]) return; const c = oViva(lv, u, "c", g) || {};
      o[u] = { n:pl[u].name, r:String(c.q || ""), a:String(c.a || ""), p:c.d || 0, f:!!c.x, t:FB.now(), ap:c.ap || null }; });
    L.outros = o; atualizaLista();
  }
  function salaEntra(g){
    L.sala = { code:ON.code, gid:g.gid }; L.on = true; L.nome = (((ON.room || {}).players || {})[ON.uid] || {}).name || tr("ladoVoce"); L.off = false; L.env = ""; L.envF = false; L.envT = 0; L.anim.clear(); L.cols = []; L.outros = {};
    L.velho = { day:DAY, key:KEY.dia, tempo:CFG.tempo, s:{ pt:[STR.pt.dailyN, STR.pt.v6Img1], en:[STR.en.dailyN, STR.en.v6Img1] } };
    STR.pt.dailyN = STR.pt.v6Img1 = SALA_N.pt; STR.en.dailyN = STR.en.v6Img1 = SALA_N.en;
    KEY.dia = "digLadoSala"; L.E = { dia:hoje, ids:g.ids || [], log:[], score:0, done:false, pend:null, prazo:0 }; DAY = L.E; CFG.tempo = (g.cfg && g.cfg.tempo) || 25;
    document.body.classList.add("lado"); document.body.classList.toggle("ladoMuitas", L.E.ids.length > 10);
    clearInterval(L.tick); L.tick = setInterval(() => { publica(); if (mode !== "end") atualizaLista(); }, 1000);
    cancelAnimationFrame(L.raf); L.raf = requestAnimationFrame(pinta);
    if (!g.order.includes(ON.uid)) { mode = "velEsp"; $("cdown").innerHTML = tr("rSpect"); show("cdown", true); return; }
    free = false; comp = false; race = false; QS = L.E.ids.map(getQ).filter(Boolean); log = []; score = 0; qi = -1; buildSquares();
    $("hDig").textContent = tr("dailyN", { n:DIA_N }); moleD = -SURF; mode = "dive"; hopV = -320; SOM.init();
    const gid = g.gid; setTimeout(() => { if (L.sala && L.sala.gid === gid) desce(0, nextQ); }, Math.max(0, g.t0 - FB.now()));
  }
  function salaSai(){
    const v = L.velho; L.sala = null; L.on = false; clearInterval(L.tick); cancelAnimationFrame(L.raf); show("ladoPista", false);
    if (v) { DAY = v.day; KEY.dia = v.key; CFG.tempo = v.tempo; [STR.pt.dailyN, STR.pt.v6Img1] = v.s.pt; [STR.en.dailyN, STR.en.v6Img1] = v.s.en; }
    document.body.classList.remove("lado", "ladoMuitas"); const f = $("ladoFim"); if (f) f.remove(); show("bAgain", true); show("bTour2", true); L.outros = {};
  }
  function salaFim(r){   // o ranking final da sala: usa a tela de fim de sempre, com os pontos de cada um
    const g = r.game, lv = r.live || {}, pts = {}; g.order.forEach(u => { const c = u === ON.uid && L.sala ? { d:score } : oViva(lv, u, "c", g); if (c && c.d) pts[u] = c.d; });
    oFimTela({ ...r, game:{ ...g, modo:"vel1", pts } });
  }

  try { monta(); traduz(); } catch (e) { console.error("[lado]", e); }
  window.LADO = { abre, _L:L, perguntas };
})();
