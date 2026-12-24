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
    ladoRank:"👥 LADO A LADO HOJE", ladoRankS:"⛏️ CORRIDA AO NÚCLEO", ladoAinda:"cavando…", ladoMais:"+{n} jogadores",
    ladoTopoS:"você {p}º de {n} · faltam {m} m pro núcleo", ladoTopoN:"você {p}º de {n} · ☀️ passou do núcleo", ladoPassei:"▲ você passou {a}!", ladoPasseiN:"▲ você passou {n} de uma vez!", ladoPassou:"▼ {a} passou você!", ladoPassouN:"▼ {n} passaram você!",
    ladoNuc1:"☀️ {a} chegou primeiro ao núcleo!", ladoNucEu1:"☀️ você chegou primeiro ao núcleo!", ladoNucEu:"☀️ você chegou ao núcleo!",
    ladoEspera:"Esperando {a} terminar…", ladoEsperaN:"Esperando {a} terminarem…", ladoJaVem:"Todo mundo chegou! O pódio já vem…", ladoE:" e ", ladoSegue:"▼ CONTINUAR ({s})",
    ladoMelhor:"Resposta mais rara", ladoPrim:"Primeiro no núcleo", ladoNinguemN:"Ninguém chegou ao núcleo (8.250 m) dessa vez" });
  Object.assign(STR.en, { ladoBtn:"SIDE BY SIDE DIG", ladoT:"👥 SIDE BY SIDE DIG",
    ladoDesc:"The same {q} prompts for everyone today, and you dig watching the others beside you. People who already played show up as <b>ghosts</b>, replaying their dig prompt by prompt along with you. People playing right now show up <b>live</b>. Each answer is only shown after you answer that same prompt.",
    ladoNomePh:"your name (others see it)", ladoGo:"DIG ▼", ladoCont:"RESUME ▼", ladoVer:"SEE THE RESULT", ladoErrNome:"TYPE YOUR NAME FIRST",
    ladoHoje:"{n} DUG TODAY", ladoNinguem:"Nobody dug yet today. You'll be the first!", ladoCarrega:"Checking who dug…",
    ladoOff:"Can't reach the others right now: you can still dig, just alone.", ladoVivo:"LIVE", ladoOffC:"👥 offline: digging alone", ladoVoce:"YOU",
    ladoTopo:"👥 {n} · {v} live · you're #{p}", ladoTopo1:"👥 just you so far", ladoCardT:"THE OTHERS ON THIS PROMPT", ladoNao:"missed",
    ladoRank:"👥 SIDE BY SIDE TODAY", ladoRankS:"⛏️ RACE TO THE CORE", ladoAinda:"digging…", ladoMais:"+{n} players",
    ladoTopoS:"you're #{p} of {n} · {m} m to the core", ladoTopoN:"you're #{p} of {n} · ☀️ past the core", ladoPassei:"▲ you passed {a}!", ladoPasseiN:"▲ you passed {n} at once!", ladoPassou:"▼ {a} passed you!", ladoPassouN:"▼ {n} passed you!",
    ladoNuc1:"☀️ {a} reached the core first!", ladoNucEu1:"☀️ you reached the core first!", ladoNucEu:"☀️ you reached the core!",
    ladoEspera:"Waiting for {a} to finish…", ladoEsperaN:"Waiting for {a} to finish…", ladoJaVem:"Everyone is done! Podium coming up…", ladoE:" and ", ladoSegue:"▼ CONTINUE ({s})",
    ladoMelhor:"Rarest answer", ladoPrim:"First to the core", ladoNinguemN:"Nobody reached the core (8,250 m) this time" });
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
  const NUCLEO = LAYERS.find(l => l.name === "CORE").from, CARTAO_S = 12, PODIO_MS = 6000;   // sala: quantos segundos o cartão espera antes de seguir sozinho e quanto a última cavada fica na tela antes do pódio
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
      const c = { g:L.sala.gid, d:E.score | 0, q:r, a, n:E.log.length, x:feito ? 1 : 0 }; if (!L.nu && fundoDoLog(E.log) >= NUCLEO) L.nu = FB.now(); if (L.nu) c.nu = L.nu; try { const ap = masmAp(); if (ap) c.ap = ap; } catch (e) {}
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
      if (L.sala) { $("eScore").textContent = `${fmtL(fundoDoLog(log))} m`; show("bAgain", false); show("bTour2", false); const es = $("eStats"); if (es) es.innerHTML = tr("cEnd"); } } catch (e) { console.error("[lado] fim", e); }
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
    if (L.sala && log.length === n) avisos(n);
    if (mode === "card" && L.sala) cardOutros();   // alguém respondeu essa pergunta enquanto você lia o cartão: já aparece
    if (L.avisoAte > agora || (L.sala && mode === "dig")) return;   // aviso na tela, ou caindo: a posição só muda quando chega
    const meus = fundoDoLog(log), pos = 1 + outros.filter(o => fundoDe(o, n) > meus).length;
    $("ladoTopo").innerHTML = outros.length ? tr("ladoTopo", { n:outros.length + 1, v:vivos, p:pos }) : tr("ladoTopo1");
    if (L.sala && outros.length) $("ladoTopo").textContent = tr(meus >= NUCLEO ? "ladoTopoN" : "ladoTopoS", { p:pos, n:outros.length + 1, m:fmtL(NUCLEO - meus) });
    if (L.off) $("ladoTopo").textContent = tr("ladoOffC");
    if (mode === "end") fimLista();
  }
  // 24/12: a corrida avisa quem passou quem e quem chegou primeiro ao núcleo. Compara sempre na mesma pergunta (a que você já respondeu).
  // Fica numa fila porque no celular a pista some enquanto o cartão está aberto: o aviso espera ela voltar.
  function avisos(n){
    const eu = fundoDoLog(log), passei = [], passou = [], poe = (txt, cls) => { L.avisos = L.avisos.concat({ txt, cls }).slice(-2); };
    Object.entries(L.outros).forEach(([id, o]) => { if (!o || o.r == null) return; const d = Math.sign(fundoDe(o, n) - eu), antes = L.rel[id];
      if (d) { if (n > 1 && antes === 1 && d < 0) passei.push(o); if (n > 1 && antes === -1 && d > 0) passou.push(o); L.rel[id] = d; } });
    if (passou.length) poe(passou.length > 1 ? tr("ladoPassouN", { n:passou.length }) : tr("ladoPassou", { a:nomeDe(passou[0]) }), "ruim");
    if (passei.length) poe(passei.length > 1 ? tr("ladoPasseiN", { n:passei.length }) : tr("ladoPassei", { a:nomeDe(passei[0]) }), "bom");
    const la = Object.values(L.outros).filter(o => o && o.nu).sort((a, b) => a.nu - b.nu)[0];
    if (eu >= NUCLEO && !L.nucEu) { L.nucEu = true; const prim = !la || (L.nu && L.nu <= la.nu); poe(tr(prim ? "ladoNucEu1" : "ladoNucEu"), "nuc"); if (prim) L.nucJa = true; }
    else if (la && !L.nucJa) { L.nucJa = true; poe(tr("ladoNuc1", { a:nomeDe(la) }), "nuc"); }
  }
  function mostraAviso(agora){   // chamado só com a pista na tela
    if (L.avisoAte > agora) return; const t = $("ladoTopo"), a = L.avisos.shift();
    if (a) { L.avisoAte = agora + 2800; t.textContent = a.txt; t.className = "aviso " + a.cls; try { a.cls === "ruim" ? SOM.tique(true) : SOM.passou(); } catch (e) {} }
    else if (L.avisoAte) { L.avisoAte = 0; t.className = ""; atualizaLista(); }
  }
  // na sala o cartão não fica parado pra sempre: segue sozinho depois de CARTAO_S segundos, pra ninguém segurar a turma
  function cartaoAnda(){
    if (!L.sala || mode !== "card") { L.cardT = 0; return; }
    const b = $("bNext"), agora = performance.now(); if (!L.cardT) { L.cardT = agora; L.cardTxt = b.textContent; }
    const resta = Math.ceil(CARTAO_S - (agora - L.cardT) / 1000); if (resta <= 0) { L.cardT = 0; b.click(); return; }
    b.textContent = qi < QS.length - 1 ? tr("ladoSegue", { s:resta }) : `${L.cardTxt} (${resta})`;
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
    if (L.sala) mostraAviso(performance.now());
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
    const fundoMax = Math.max(600, ...cols.map(x => x.d)) * 1.12; L.esc += (fundoMax - L.esc)*.06;
    const esc = Math.pow(1.02, Math.round(Math.log(Math.max(L.esc, fundoMax*.9)) / Math.log(1.02)));   // em degraus de 2%: o cenário só é redesenhado quando a escala muda
    const Y = d => chao + Math.min(1, d / esc) * altura;
    g.drawImage(cenario(Wc, Hc, chao, altura, rodape, esc, estreito), 0, 0);
    const cw = Wc / ord.length; { const mx = Math.max(...ord.map(x => x.d)); if (mx > 0) ord.find(x => x.d === mx).lider = true; }
    ord.forEach((col, i) => {
      const x = cw*i + cw/2, w = Math.max(10, Math.min(cw*.62, 30)), yb = Y(col.d);
      const tx = Math.round(x - w/2), tw2 = Math.round(w), th = Math.max(0, Math.round(yb - chao));   // o túnel: escuro, com borda clara e pedrinhas
      if (th > 0) { g.fillStyle = "rgba(10,6,4,.82)"; g.fillRect(tx, chao, tw2, th);
        g.fillStyle = "rgba(255,230,190,.13)"; g.fillRect(tx - 1, chao, 1, th); g.fillRect(tx + tw2, chao, 1, th);
        g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(tx, chao, 2, th);
        for (let k = 0; k < th; k += 7) if (h(i*31 + k, 9) < .35) { g.fillStyle = "rgba(255,240,210,.08)"; g.fillRect(tx + 2 + Math.floor(h(k, i + 3)*(tw2 - 4)), chao + k, 2, 2); } }
      { const ly = Math.max(chao, yb - 10), rg = g.createRadialGradient(x, ly, 2, x, ly, w*1.6);   // a lanterna do capacete ilumina em volta
        rg.addColorStop(0, col.eu ? "rgba(255,200,110,.38)" : "rgba(255,220,150,.24)"); rg.addColorStop(1, "rgba(255,220,150,0)"); g.fillStyle = rg; g.fillRect(x - w*1.6, ly - w*1.6, w*3.2, w*3.2); }
      if (col.mexe) { const L2 = LAYERS[layerAt(col.d)] || LAYERS[0];   // farelos de terra voando enquanto cava
        for (let k = 0; k < 5; k++) { const f = ((t / 260 + k / 5 + i*.13) % 1), sx = x + (k - 2) * w*.28 + Math.sin(t / 70 + k)*2, sy = yb + 2 - f*14;
          g.globalAlpha = 1 - f; g.fillStyle = L2.pal[1 + (k % 3)]; g.fillRect(Math.round(sx), Math.round(sy), 2, 2); } g.globalAlpha = 1; }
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
      if (col.lider) { const cy2 = Math.max(chao + 2, yb - Math.min(cw*.9, 34) - 6), cx2 = Math.round(x) - 5;   // coroa em quem está mais fundo
        g.fillStyle = "#ffd257"; g.fillRect(cx2, cy2 + 2, 10, 4); g.fillRect(cx2, cy2, 2, 2); g.fillRect(cx2 + 4, cy2 - 1, 2, 3); g.fillRect(cx2 + 8, cy2, 2, 2);
        g.fillStyle = "#ff4d6d"; g.fillRect(cx2 + 4, cy2 + 3, 2, 2); g.fillStyle = "#b8862a"; g.fillRect(cx2, cy2 + 5, 10, 1); }
      // nome em cima, profundidade embaixo
      g.font = `${estreito ? 8 : 9}px Silkscreen, monospace`; g.textAlign = "center"; g.textBaseline = "middle";
      let nm = col.nome.toUpperCase(); while (nm.length > 2 && g.measureText(nm).width > cw - (col.vivo ? 9 : 3)) nm = nm.slice(0, -1);
      g.fillStyle = col.eu ? "#f2a93b" : "#f3e9dc"; g.fillText(nm, x + (col.vivo ? 4 : 0), 8);
      if (col.vivo) { g.fillStyle = "#5fe36a"; const tw = g.measureText(nm).width; g.beginPath(); g.arc(x + 4 - tw/2 - 6, 8, 2.6, 0, 7); g.fill(); }
      let fd = `${fmtL(Math.floor(col.d))}m`; if (g.measureText(fd).width > cw - 3) fd = col.d >= 1000 ? `${(col.d / 1000).toFixed(1).replace(".", CFG.lang === "pt" ? "," : ".")}k` : String(Math.floor(col.d));
      g.fillStyle = col.eu ? "#f2a93b" : "#b9a892"; g.fillText(fd, x, Hc - 8);
    });
    if (L.cen && L.cen.r) { g.globalAlpha = .9; g.drawImage(L.cen.r, 0, 0); g.globalAlpha = 1; }
  }

  // o cenário da pista (céu, grama e as camadas de terra em pixel art). Fica guardado e só é refeito quando muda o tamanho ou a escala.
  const CEN_SPR = new Map();
  function cenario(Wc, Hc, chao, altura, rodape, esc, estreito){
    const k = [Wc, Hc, chao, altura, esc, CFG.lang, estreito].join("|"); if (L.cen && L.cen.k === k) return L.cen.c;
    const c = L.cen && L.cen.c || document.createElement("canvas"); c.width = Wc; c.height = Hc; const g = c.getContext("2d"); g.imageSmoothingEnabled = false;
    const Y = d => chao + Math.min(1, d / esc) * altura, P = 3, R = (x, y, w, hh, cor) => { g.fillStyle = cor; g.fillRect(x, y, w, hh); };
    // 20/12 (pedido do quito): pista caprichada. Céu com lua, morros, pinheiros e a cabana da base; terra em faixas onduladas
    // (como no jogo), divisa marcada entre as camadas e um enfeite com a cara de cada camada. Continua guardado: só refaz quando muda a escala.
    const u = estreito ? 1 : 2;
    const ceu = g.createLinearGradient(0, 0, 0, chao); ceu.addColorStop(0, "#0b0814"); ceu.addColorStop(.6, "#1c1230"); ceu.addColorStop(1, "#3a2240"); g.fillStyle = ceu; g.fillRect(0, 0, Wc, chao);
    for (let i = 0; i < Wc / 9; i++) R(Math.floor(h(i, 41)*Wc), Math.floor(h(i, 42)*(chao - 4)), 1, 1, h(i, 43) < .3 ? "#fff6dc" : "#8a7f9a");
    R(Wc - 14, 3, 6, 6, "#f5e9d6"); R(Wc - 12, 3, 4, 2, "#fffaf0"); R(Wc - 15, 4, 1, 4, "#d8c8b0"); R(Wc - 11, 6, 2, 1, "#d8c8b0");
    for (let x = 0; x < Wc; x += 2) { const hh = 4 + Math.round((Math.sin(x*.05) + Math.sin(x*.013 + 1))*2); R(x, chao - 2 - hh, 2, hh, "#241a34"); }        // morros lá longe
    for (let x = 0; x < Wc; x += 2) { const hh = 2 + Math.round((Math.sin(x*.09 + 2) + 1)*1.2); R(x, chao - 2 - hh, 2, hh, "#15101e"); }                  // morros de perto
    for (let i = 0; i < Wc / 26; i++) { const x = Math.floor(h(i, 44)*Wc), a = 4 + Math.floor(h(i, 45)*4);                                        // pinheirinhos
      for (let k = 0; k < a; k++) R(x - Math.floor((a - k) / 2.5), chao - 2 - a + k, 1 + 2*Math.floor((a - k) / 2.5), 1, "#0e1418"); }
    { const xc = Math.floor(Wc*.08); R(xc, chao - 6, 7, 4, "#2a1a12"); R(xc - 1, chao - 7, 9, 1, "#4a2e1c"); R(xc + 1, chao - 8, 5, 1, "#4a2e1c"); R(xc + 4, chao - 5, 2, 2, "#ffcf6b"); }   // cabana com janela acesa
    // camadas: faixas de tom onduladas + grão leve, divisa escura com borda clara
    const FX = [1, 0, 3, 0, 2], fs = estreito ? 14 : 9;
    const marcas = [];
    for (let x = 0; x < Wc; x += P) { let ant = -1, corRun = null, yRun = chao;
      for (let y = chao; y < Hc - rodape - 2; y += P) {
        const prof = (y - chao) / altura * esc + Math.sin(x*.09 + y*.01)*esc*.006, Li = layerAt(Math.max(0, prof)), Ly = LAYERS[Li] || LAYERS[0], v = h(x / P | 0, y / P | 0);
        const onda = Math.sin(x*.05 + Li)*2 + Math.sin(x*.17)*.8, f = Math.floor((y - chao + onda) / fs);
        let cor = Ly.pal[FX[((f % 5) + 5) % 5]]; if (v < .08) cor = Ly.pal[2]; else if (v > .95) cor = Ly.pal[3];
        if (ant !== -1 && ant !== Li) { cor = Ly.seam; marcas.push(x, y - P); }
        if (cor !== corRun) { if (corRun) R(x, yRun, P, y - yRun, corRun); corRun = cor; yRun = y; }   // pinta de uma vez os quadradinhos seguidos da mesma cor
        ant = Li; }
      if (corRun) R(x, yRun, P, Hc - rodape - 2 - yRun, corRun); }
    g.fillStyle = "rgba(0,0,0,.55)"; for (let i = 0; i < marcas.length; i += 2) g.fillRect(marcas[i], marcas[i + 1], P, 1);
    // enfeites com a cara de cada camada
    const SP = {
      "TOPSOIL":       [[["0110", "1221", "0110"], { 1: "#8a8478", 2: "#b0aa9c" }], [["10001", "01110", "10001"], { 1: "#e8dcc4" }], [["011110"], { 1: "#e07a93" }]],
      "STONE LAYER":   [[["01110", "12221", "11111", "01110"], { 1: "#3e3a36", 2: "#7a736a" }], [["0110", "1211", "0110"], { 1: "#4a4540", 2: "#8a8278" }]],
      "FOSSILS":       [[["01110", "12221", "12121", "12221", "01110"], { 1: "#cfb380", 2: "#6b5234" }], [["1010101", "1111111", "1010101"], { 1: "#e0d2b4" }], [["011", "121", "111", "010"], { 1: "#d9c39a", 2: "#6e5a40" }]],
      "DARK CAVES":    [[["0110", "1221", "0330"], { 1: "#36c8c8", 2: "#a8fff4", 3: "#e8f4f0" }, "#57e0e6"], [["10001", "11111", "02020"], { 1: "#1a1220", 2: "#ff4d6d" }]],
      "UNDERGROUND RIVER": [[["0011111111100", "1222222222221", "0111111111110"], { 1: "#2a7fa2", 2: "#a8ecff" }, "#57c8ec"], [["01110", "12221"], { 1: "#2a7fa2", 2: "#8fd8f0" }]],
      "ICE LAYER":     [[["00100", "01210", "01210", "12221"], { 1: "#7fb4d4", 2: "#f2fbff" }], [["0010", "0121", "1210"], { 1: "#a8d8f0", 2: "#ffffff" }]],
      "CRYSTAL GARDEN":[[["0100100", "1210121", "1210121", "1211121"], { 1: "#b8329a", 2: "#ffc2ef" }, "#ff7ad9"], [["01000", "12010", "12121"], { 1: "#2a8fb0", 2: "#c8f7ff" }, "#5ee6ff"], [["00100", "01210", "12121"], { 1: "#6a2cc0", 2: "#e0c4ff" }, "#a35cff"]],
      "MAGMA":         [[["01110", "12321", "01110"], { 1: "#3a1410", 2: "#ff5a36", 3: "#ffd257" }, "#ff8a2a"], [["1", "2", "1", "2"], { 1: "#ff5a36", 2: "#ffd257" }]],
      "BEDROCK":       [[["1", "1", "01", "01", "1"], { 1: "#e8e4f0" }], [["11", "21"], { 1: "#c0203a", 2: "#ff8aa0" }], [["020", "121", "010"], { 1: "#4fb8e0", 2: "#ffffff" }, "#9feaff"]],
      "CORE":          [[["0110", "1221", "0110"], { 1: "#ffb347", 2: "#ffffff" }, "#fff0b0"], [["11", "11"], { 1: "#ffd27a" }]],
      "OTHER SIDE":    [[["0011100", "0122210", "1222221"], { 1: "#cfe3f7", 2: "#ffffff" }], [["10001", "01010"], { 1: "#2c4a6e" }]]
    };
    for (let i = 0; i < Wc*altura / (estreito ? 560 : 520); i++) {
      const x = Math.floor(h(i, 61)*(Wc - 14*u)), y = Math.floor(chao + 6 + h(i, 62)*(altura - 12 - 6*u)), prof = (y - chao) / altura * esc, nm = (LAYERS[layerAt(prof)] || LAYERS[0]).name;
      if ((LAYERS[layerAt((y + 6*u - chao) / altura * esc)] || LAYERS[0]).name !== nm) continue;   // não fica metade numa camada e metade na outra
      const lista = SP[nm] || SP["OTHER SIDE"], s = lista[Math.floor(h(i, 63)*lista.length)];
      if (s[2]) { const cx = x + s[0][0].length*u/2, cy = y + s[0].length*u/2; g.globalAlpha = .14; g.fillStyle = s[2]; g.fillRect(cx - 5*u - 2, cy - 3*u - 2, 10*u + 4, 6*u + 4); g.fillRect(cx - 3*u - 2, cy - 5*u - 2, 6*u + 4, 10*u + 4); g.globalAlpha = 1; }   // brilho em degraus (mais barato que degradê)
      const ck = nm + "|" + lista.indexOf(s) + "|" + u; let sc = CEN_SPR.get(ck);   // cada desenho vira uma imagem pequena uma vez só (drawImage é mais barato que pintar pixel por pixel)
      if (!sc) { sc = document.createElement("canvas"); sc.width = s[0][0].length*u; sc.height = s[0].length*u; const g2 = sc.getContext("2d"); s[0].forEach((l, j) => { for (let i2 = 0; i2 < l.length; i2++) { const cor = s[1][l[i2]]; if (cor) { g2.fillStyle = cor; g2.fillRect(i2*u, j*u, u, u); } } }); CEN_SPR.set(ck, sc); }
      g.drawImage(sc, x, y);
    }
    // escurece quanto mais fundo (como no jogo) e marca o nome de cada camada que aparece
    const sombra = g.createLinearGradient(0, chao, 0, Hc - rodape); sombra.addColorStop(0, "rgba(6,4,3,0)"); sombra.addColorStop(1, "rgba(6,4,3,.35)"); g.fillStyle = sombra; g.fillRect(0, chao, Wc, Hc - rodape - chao);
    // os nomes das camadas ficam numa folha à parte, desenhada por cima dos túneis (senão o túnel esconde o nome)
    const rt = L.cen && L.cen.r || document.createElement("canvas"); rt.width = Wc; rt.height = Hc; const gr = rt.getContext("2d");
    gr.font = `${estreito ? 7 : 8}px Silkscreen, monospace`; gr.textAlign = "left"; gr.textBaseline = "top";
    LAYERS.forEach((Ly, i) => { if (!i) return; const y = Math.round(Y(Ly.from)); if (y > Hc - rodape - 14 || y - Y(LAYERS[i - 1].from) < 14) return;
      R(0, y, Wc, 1, "rgba(0,0,0,.4)"); const txt = `${L10("layers")[i]} · ${fmtL(Ly.from)}m`; gr.fillStyle = "rgba(0,0,0,.6)"; gr.fillRect(2, y + 2, gr.measureText(txt).width + 4, 9); gr.fillStyle = "rgba(243,233,220,.85)"; gr.fillText(txt, 4, y + 3); });
    // grama com tufinhos e a faixa escura de baixo
    R(0, chao - 2, Wc, 3, "#86c24f"); R(0, chao + 1, Wc, 1, "#456b26");
    for (let x = 0; x < Wc; x += 3) { const hh = Math.floor(h(x, 7)*3); if (hh) R(x, chao - 2 - hh, 1, hh, MOSS[x % 3]); }
    R(0, Hc - rodape - 2, Wc, rodape + 2, "#120c08"); R(0, Hc - rodape - 2, Wc, 1, "#3a2a20");
    L.cen = { k, c, r:rt }; return c;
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
    const eu = { nome:L.nome, p:score, m:fundoDoLog(L.E.log), r:L.E.log.map(l => l ? String(l.t) : "x").join(""), eu:true, f:true };
    const todos = [eu].concat(Object.values(L.outros).filter(o => o && o.r != null).map(o => ({ nome:nomeDe(o), p:ptsDe(o, nQ()), m:fundoDe(o, nQ()), r:o.r, vivo:aoVivo(o), f:o.f, k:o.r.length })))
      .sort((a, b) => b.m - a.m || b.p - a.p || (a.eu ? -1 : b.eu ? 1 : 0));
    const k = todos.findIndex(x => x.eu), mostra = todos.slice(0, 8); if (k >= 8) mostra.push(todos[k]);
    const quad = r => [...r].map(c => { const T = c === "x" ? null : TIERS[+c]; return `<i style="background:${!T ? "#120c08" : T.col === "rainbow" ? "linear-gradient(135deg,#ff4d6d,#ffd257,#86c24f,#4c8dff,#a35cff)" : T.col}"></i>`; }).join("");
    box.innerHTML = `<div class="ladoRT">${tr(L.sala ? "ladoRankS" : "ladoRank")}</div><ol>` + mostra.map(x => `<li class="${x.eu ? "eu" : ""}"><b>${todos.indexOf(x) + 1}º</b><span class="nm">${x.vivo ? '<i class="vivo">●</i> ' : ""}${esc2(x.eu ? `${x.nome} (${tr("ladoVoce").toLowerCase()})` : x.nome)}</span><span class="q">${quad(x.r)}</span><span class="m">${x.f ? fmtL(x.m) + " m" : L.sala ? `⛏️ ${x.k}/${nQ()}` : tr("ladoAinda")}</span></li>`).join("") + "</ol>";
    if (L.sala) { const p = document.createElement("p"), fal = todos.filter(x => !x.f).map(x => x.nome); p.className = "ladoEsp";   // quem terminou sabe por quem está esperando
      p.textContent = !fal.length ? tr("ladoJaVem") : fal.length === 1 ? tr("ladoEspera", { a:fal[0] }) : tr("ladoEsperaN", { a:fal.length > 3 ? fal.length : fal.slice(0, -1).join(", ") + tr("ladoE") + fal[fal.length - 1] }); box.appendChild(p); }
  }

  /* ---------- 16/12 (pedido do quito): o mesmo modo dentro do NAJA PARTY, numa sala, todo mundo ao mesmo tempo ----------
     O líder sorteia 7 perguntas e todo mundo começa junto. Cada um cava no seu ritmo (com o tempo por pergunta da sala)
     e vê os outros da sala na pista, ao vivo. Quando todos terminam, aparece o ranking da sala (quem cavou mais fundo ganha).
     O placar de cada um vai em rooms/<sala>/live/<id>/c, o mesmo lugar da Masmorra (as regras do Firebase já aceitam). */
  Object.assign(STR.pt, { m_lado:"⛏️ Corrida ao Núcleo", d_lado:"as mesmas perguntas pra todo mundo, sorteadas do banco inteiro, ao mesmo tempo. Cada um cava no seu ritmo e vê os outros cavando do lado. Resposta mais rara cava mais fundo; ganha quem chegar mais fundo." });
  Object.assign(STR.en, { m_lado:"⛏️ Race to the Core", d_lado:"the same prompts for everyone, drawn from the whole bank, at the same time. Each one digs at their own pace and sees the others digging beside them. Rarer answers dig deeper; the deepest digger wins." });
  const SALA_N = { pt:"CORRIDA AO NÚCLEO", en:"RACE TO THE CORE" }, SALA_QS = [7, 10, 15, 20, 30, 50];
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
      if ((todos && performance.now() - ON.ladoTodosT > PODIO_MS) || estourou) FB.update(oGame(), { phase:"fim" }); };   // um tempinho pra todo mundo ver a própria cavada antes do pódio
    const limpa0 = oLimpaCena;
    oLimpaCena = function(){ if (L.sala) salaSai(); return limpa0.apply(this, arguments); };
  } catch (e) { console.error("[lado] Naja Party", e); }
  function salaTela(r){
    const g = r.game, eu = ON.uid, pl = r.players || {}, lv = r.live || {};
    if (!ON.jogo || !L.sala || L.sala.gid !== g.gid) { ON.jogo = true; oEntraCena(); salaEntra(g); }
    const o = {}; g.order.forEach(u => { if (u === eu || !pl[u]) return; const c = oViva(lv, u, "c", g) || {};
      o[u] = { n:pl[u].name, r:String(c.q || ""), a:String(c.a || ""), p:c.d || 0, f:!!c.x, nu:c.nu || 0, t:FB.now(), ap:c.ap || null }; });
    L.outros = o; atualizaLista();
  }
  function salaEntra(g){
    L.sala = { code:ON.code, gid:g.gid }; L.on = true; L.nome = (((ON.room || {}).players || {})[ON.uid] || {}).name || tr("ladoVoce"); L.off = false; L.env = ""; L.envF = false; L.envT = 0; L.anim.clear(); L.cols = []; L.outros = {};
    L.nu = 0; L.nucEu = false; L.nucJa = false; L.avisos = []; L.avisoAte = 0; L.rel = {}; L.cardT = 0; $("ladoTopo").className = "";
    L.velho = { day:DAY, key:KEY.dia, tempo:CFG.tempo, s:{ pt:[STR.pt.dailyN, STR.pt.v6Img1], en:[STR.en.dailyN, STR.en.v6Img1] } };
    STR.pt.dailyN = STR.pt.v6Img1 = SALA_N.pt; STR.en.dailyN = STR.en.v6Img1 = SALA_N.en;
    KEY.dia = "digLadoSala"; L.E = { dia:hoje, ids:g.ids || [], log:[], score:0, done:false, pend:null, prazo:0, sala:true }; DAY = L.E; CFG.tempo = (g.cfg && g.cfg.tempo) || 25;
    document.body.classList.add("lado"); document.body.classList.toggle("ladoMuitas", L.E.ids.length > 10);
    clearInterval(L.tick); L.tick = setInterval(() => { publica(); if (mode !== "end") atualizaLista(); cartaoAnda(); }, 1000);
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
  // o ranking final da sala: a tela de fim de sempre, por metros (é o que a pista mostrou), com a resposta mais rara e quem chegou primeiro ao núcleo
  function salaFim(r){
    const g = r.game, lv = r.live || {}, pl = r.players || {}, metros = {}, meu = L.sala && L.E ? L.E : null; let raro = null, prim = null;
    g.order.forEach(u => { const c = oViva(lv, u, "c", g); if (!c) return;
      const q = u === ON.uid && meu ? meu.log.map(l => l ? String(l.t) : "x").join("") : String(c.q || ""), a = String(c.a || "").split("|"), nome = (pl[u] || {}).name || "?";
      metros[u] = fundoDe({ r:q }, q.length);
      [...q].forEach((t, i) => { if (t !== "x" && a[i] && (!raro || +t > raro.t)) raro = { t:+t, a:a[i], nome }; });
      if (c.nu && (!prim || c.nu < prim.t)) prim = { t:c.nu, nome }; });
    oFimTela({ ...r, game:{ ...g, metros } });
    let box = $("ladoResumo"); if (!box) { box = document.createElement("div"); box.id = "ladoResumo"; $("oFimList").after(box); }
    const T = raro && TIERS[raro.t], rb = T && T.col === "rainbow";
    box.innerHTML = (raro ? `<p>💎 ${tr("ladoMelhor")}: <b class="${rb ? "rainbow" : ""}"${rb ? "" : ` style="color:${T.col}"`}>${L10("tiers")[raro.t]}</b> “${esc2(raro.a)}” · ${esc2(raro.nome)}</p>` : "")
      + `<p>☀️ ${prim ? `${tr("ladoPrim")}: <b>${esc2(prim.nome)}</b>` : tr("ladoNinguemN")}</p>`;
  }
  const fimTela0 = oFimTela;
  oFimTela = function(r){ if (r.game.modo !== "lado") { const b = $("ladoResumo"); if (b) b.remove(); } return fimTela0.apply(this, arguments); };

  try { monta(); traduz(); } catch (e) { console.error("[lado]", e); }
  window.LADO = { abre, _L:L, perguntas };
})();
