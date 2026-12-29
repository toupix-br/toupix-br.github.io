/* ================= 28/12: SALA DE AULA EM GRUPO (pedido do Mateus) =================
   Modo de sala novo: a turma responde junta às perguntas da lousa, e a professora (a Naja) fica de costas, avisa que vai virar e vira.
   Enquanto ela está de costas dá pra fazer bagunça; se ela virar no meio, é giz na cabeça. No fim sai o boletim de cada um.
   NÃO mexe no Desafio Acadêmico (js/academico.js), que continua igual, com o ranking dele. Este é outro modo, só de sala.
   COMO É
     - Cada pergunta fica na lousa por alguns segundos. Todo mundo responde ao mesmo tempo; vale a primeira resposta certa de cada um.
       Resposta mais rara e mais rápida vale mais. De vez em quando a lousa traz uma REGRA MALUCA ("começa com C", "6 letras ou mais"...).
     - A PROFESSORA: de costas (seguro) → "!" amarelo por 1 s (alerta) → olhando (perigo). Os tempos mudam com o jeito dela
       (rígida, distraída ou apressada), sorteado ou escolhido no lobby.
     - BAGUNÇA (só rende se ela estiver de costas):
         📄 COLAR: depois de 2,5 s colando, aparecem as 2 primeiras letras de uma resposta. Se ela virar nesse meio tempo, flagra.
         ⚪ BOLINHA: voa 1,2 s até um colega; acertando, ele fica 2 s sem conseguir responder. Se ela estiver olhando quando a bolinha
            sai ou chega, pega quem jogou.
         ✋ MÃO: aposta na própria resposta desta pergunta: acertou, vale o dobro; não acertou, perde 5.
       Flagra = giz na cabeça: perde pontos e ganha uma advertência. Com 3 advertências, fica de castigo na pergunta seguinte.
     - BOLETIM: nota de 0 a 10, carimbo (APROVADO, RECUPERAÇÃO, REPROVADO, EXEMPLO DA SALA) e um título pra cada um.
   POR DENTRO: igual aos outros modos do palco. O aparelho do líder é o juiz e tudo que ele sabe fica em game/x (um líder novo continua
   do mesmo ponto). Cada jogador grava só o live dele. Não precisa de regra nova no Firebase.
   NÚMEROS pra ajustar: N e PROFS (logo abaixo). Pra desligar o modo: AULA_LIGADA = false. */
const AULA_LIGADA = true;
(() => {
  if (!AULA_LIGADA || !window.PALCO) return;
  const ID = "aula";
  const N = { base:10, porRaridade:4, rapidez:5, corrMs:3800, colarMs:2500, colarEspera:8000, bolaMs:1200, bolaTrava:2000, bolaEspera:10000, mao:5, alertaMs:1000, castigo:3, regraCada:3, primeiraMs:2500 };
  // costas/olha = quanto tempo ela fica em cada estado (de–até, ms) · giz = pontos perdidos · adv = advertências por flagra · tempo = multiplicador do tempo da pergunta
  const PROFS = { rigida:{ costas:[3000, 5000], olha:[3000, 4500], giz:7, adv:1, tempo:1 }, distraida:{ costas:[6000, 10000], olha:[2000, 3000], giz:5, adv:2, tempo:1 }, apressada:{ costas:[4000, 7000], olha:[2500, 3500], giz:5, adv:1, tempo:.7 } };
  const str = {
    pt:{ m_aula:"🏫 Sala de Aula", d_aula:"A turma responde junta às perguntas da lousa. Com a professora de costas dá pra colar, jogar bolinha e levantar a mão; se ela virar no meio, é giz na cabeça. No fim, o boletim.",
      auPerg:"Perguntas", auProf:"Professora", auP_sorteia:"sorteada", auP_rigida:"rígida", auP_distraida:"distraída", auP_apressada:"apressada", auBag:"Bagunça", auB_sim:"ligada", auB_nao:"desligada", auTempo:"Tempo por pergunta",
      auAula:"PERGUNTA {n} DE {t}", auRegra:"REGRA MALUCA: {r}", auR_ini:"começa com {v}", auR_min:"{v} letras ou mais", auR_tem:"tem a letra {v}",
      auCostas:"✍️ de costas", auAlerta:"❗ vai virar!", auOlha:"👀 OLHANDO", auJeito:"professora {p}",
      auDica:"responda a pergunta da lousa…", auJa:"você já respondeu: “{w}” (+{p})", auCastigo:"🪑 de castigo nesta pergunta", auTravado:"⚪ levou bolinha! espere…", auCorrige:"a professora está corrigindo…",
      auColar:"📄 COLAR", auBola:"⚪ BOLINHA", auMao:"✋ MÃO", auColando:"colando… não deixe ela ver", auCola:"📄 cola: começa com “{d}”", auMaoOn:"✋ mão levantada: vale o dobro (ou -{n})",
      auCerto:"✓ {a}: “{w}” · +{p}", auErrado:"“{w}” não vale", auRegraNao:"“{w}” não segue a regra maluca", auGiz:"💥 GIZ! {a} foi pego {m} (-{p})", auG_col:"colando", auG_bol:"jogando bolinha", auAdv:"advertência {n} de 3", auCast:"🪑 {a} levou 3 advertências: castigo na próxima pergunta",
      auBolaFoi:"⚪ {a} jogou uma bolinha em {b}", auBolaPegou:"⚪ a bolinha acertou {b}!", auMaoFalhou:"✋ {a} levantou a mão e não respondeu: -{n}", auEspera:"espere um pouco pra fazer de novo", auSoCostas:"agora não: ela está olhando!",
      auVisto:"✓", auXis:"✕", auBoletim:"BOLETIM DA TURMA", auNota:"nota", auS_ex:"EXEMPLO DA SALA", auS_ap:"APROVADO", auS_rec:"RECUPERAÇÃO", auS_rep:"REPROVADO",
      auT_giz:"ALVO DO GIZ", auT_bol:"SNIPER DE BOLINHA", auT_col:"COLADOR NATO", auT_nerd:"NERD SUPREMO", auT_rap:"MAIS RÁPIDO DA CHAMADA", auT_fundo:"REI DO FUNDÃO", auT_sobr:"SOBREVIVENTE DA AULA" },
    en:{ m_aula:"🏫 Classroom", d_aula:"The class answers the board together. While the teacher has her back turned you can cheat, throw paper balls and raise your hand; if she turns mid-way, it's chalk to the head. Report cards at the end.",
      auPerg:"Questions", auProf:"Teacher", auP_sorteia:"random", auP_rigida:"strict", auP_distraida:"distracted", auP_apressada:"hasty", auBag:"Mischief", auB_sim:"on", auB_nao:"off", auTempo:"Time per question",
      auAula:"QUESTION {n} OF {t}", auRegra:"CRAZY RULE: {r}", auR_ini:"starts with {v}", auR_min:"{v} letters or more", auR_tem:"has the letter {v}",
      auCostas:"✍️ back turned", auAlerta:"❗ about to turn!", auOlha:"👀 WATCHING", auJeito:"{p} teacher",
      auDica:"answer the question on the board…", auJa:"you already answered: “{w}” (+{p})", auCastigo:"🪑 in detention this question", auTravado:"⚪ hit by a paper ball! wait…", auCorrige:"the teacher is grading…",
      auColar:"📄 CHEAT", auBola:"⚪ PAPER BALL", auMao:"✋ HAND", auColando:"cheating… don't let her see", auCola:"📄 cheat sheet: starts with “{d}”", auMaoOn:"✋ hand raised: double points (or -{n})",
      auCerto:"✓ {a}: “{w}” · +{p}", auErrado:"“{w}” doesn't count", auRegraNao:"“{w}” breaks the crazy rule", auGiz:"💥 CHALK! {a} got caught {m} (-{p})", auG_col:"cheating", auG_bol:"throwing a paper ball", auAdv:"warning {n} of 3", auCast:"🪑 {a} got 3 warnings: detention next question",
      auBolaFoi:"⚪ {a} threw a paper ball at {b}", auBolaPegou:"⚪ the paper ball hit {b}!", auMaoFalhou:"✋ {a} raised a hand and didn't answer: -{n}", auEspera:"wait a bit before doing it again", auSoCostas:"not now: she is watching!",
      auVisto:"✓", auXis:"✕", auBoletim:"CLASS REPORT CARD", auNota:"grade", auS_ex:"TOP OF THE CLASS", auS_ap:"PASSED", auS_rec:"SUMMER SCHOOL", auS_rep:"FAILED",
      auT_giz:"CHALK TARGET", auT_bol:"PAPER-BALL SNIPER", auT_col:"BORN CHEATER", auT_nerd:"SUPREME NERD", auT_rap:"FASTEST HAND", auT_fundo:"KING OF THE BACK ROW", auT_sobr:"CLASS SURVIVOR" } };
  const M = { id:ID, arena:false, musica:"terra", tempos:[12, 15, 20], tempoPad:15, tempoRot:"auTempo", str,
    campos:[{ k:"ad", rot:"auPerg", ops:[5, 8, 12], pad:8 }, { k:"ap", rot:"auProf", ops:["sorteia", "rigida", "distraida", "apressada"], txt:"auP_", pad:"sorteia" }, { k:"ab", rot:"auBag", ops:["sim", "nao"], txt:"auB_", pad:"sim" }] };
  const V = (g, k) => PALCO.valor(M, g.cfg, k), nomeDe = (r, u) => ((r.players || {})[u] || {}).name || "?", letras = w => normKey(w).replace(/[^a-z]/g, "");
  const cabe = (w, rg) => { const k = letras(w); return !rg ? true : rg.k === "ini" ? k[0] === String(rg.v).toLowerCase() : rg.k === "min" ? k.length >= rg.v : k.includes(String(rg.v).toLowerCase()); };
  const entre = ([a, b]) => a + Math.random() * (b - a), regraTxt = rg => rg ? tr("auR_" + rg.k, { v:rg.v }) : "";

  /* ---------- o juiz ---------- */
  function perguntas(n) { const ids = pool().filter(d => (d.fam === "curada" || d.fam === "stop") && !/_\d?l_/.test(d.id)).filter(d => { const Q = getQ(d.id); return Q && !Q.exata && Q.lista.length >= 40; }).map(d => d.id); return embaralha(ids).slice(0, n); }
  function regraDe(Q) { const conta = rg => Q.lista.filter(a => cabe(a.nome, rg)).length, ops = []; "ABCDEFGILMPRST".split("").forEach(v => { if (conta({ k:"ini", v }) >= 6) ops.push({ k:"ini", v }); }); [6, 7].forEach(v => { if (conta({ k:"min", v }) >= 8) ops.push({ k:"min", v }); }); "AEORS".split("").forEach(v => { if (conta({ k:"tem", v }) >= 12) ops.push({ k:"tem", v }); });
    return ops.length ? ops[Math.random() * ops.length | 0] : null; }
  const tempoMs = (g, x) => Math.round((g.cfg.tempo || M.tempoPad) * 1000 * (PROFS[x.tp] || PROFS.rigida).tempo);
  function abre(x, g, agora) { x.n++; x.q = x.qs[x.n - 1]; const Q = getQ(x.q); x.rg = Q && x.n % N.regraCada === 0 ? regraDe(Q) : null; x.f = "aula"; x.t0 = agora; x.t = agora + tempoMs(g, x); x.ok = {}; x.mao = {}; x.col = {}; x.di = {}; x.bl = {}; x.bo = []; const cg = x.cgp || {}; x.cg = cg; x.cgp = {}; }
  M.novo = (g, r) => { const n = V(g, "ad"), qs = perguntas(n); if (qs.length < n) return null; let tp = V(g, "ap"); if (!PROFS[tp]) tp = Object.keys(PROFS)[Math.random() * 3 | 0];
    const pt = {}, lv = {}, es = {}; g.order.forEach(u => { pt[u] = 0; lv[u] = 1; es[u] = { ac:0, col:0, bol:0, giz:0, rap:0, bag:0 }; });
    return { f:"espera", t:g.t0 + N.primeiraMs, n:0, N:n, qs, tp, pr:{ e:"costas", t:g.t0 + N.primeiraMs + entre(PROFS[tp].costas) }, pt, lv, es, st:{}, cd:{} }; };
  M.tick = (g, r) => { const agora = FB.now(), pl = r.players || {}; if (agora < g.t0) return null;
    const x = JSON.parse(JSON.stringify(g.x)), evs = [], P = PROFS[x.tp] || PROFS.rigida, bag = V(g, "ab") === "sim"; let mudou = false;
    ["ok", "mao", "col", "di", "bl", "cg", "cgp", "st", "cd", "pt", "es"].forEach(k => { if (!x[k]) x[k] = {}; }); if (!x.bo) x.bo = [];
    const E = (k, o) => { evs.push({ k, ...o }); mudou = true; }, fecha = fim => { if (!mudou) return null; if (evs.length) x.ev = { id:agora, l:evs }; const up = { x:JSON.parse(JSON.stringify(x)) }; if (fim) up.phase = "fim"; return up; };
    const est = u => (x.es[u] = x.es[u] || { ac:0, col:0, bol:0, giz:0, rap:0, bag:0 }), vivos = g.order.filter(u => pl[u]);
    const giz = (u, m) => { x.pt[u] = (x.pt[u] || 0) - P.giz; est(u).giz++; x.st[u] = (x.st[u] || 0) + P.adv; delete x.col[u]; E("giz", { u, m, p:P.giz, n:Math.min(N.castigo, x.st[u]) }); if (x.st[u] >= N.castigo) { x.st[u] = 0; x.cgp[u] = 1; E("cast", { u }); } };
    if (x.f === "espera") { if (agora < x.t) return null; abre(x, g, agora); E("perg", {}); return fecha(); }
    if (x.f === "corr") { g.order.forEach(u => PALCO.novoEnvio(g, r, u)); if (agora < x.t) return null; if (x.n >= x.N || !vivos.length) { mudou = true; return fecha(true); } abre(x, g, agora); x.pr = { e:"costas", t:agora + entre(P.costas) }; E("perg", {}); return fecha(); }
    if (x.f !== "aula") return null;
    // a professora: de costas → alerta → olhando → de costas...
    if (agora >= x.pr.t) { if (x.pr.e === "costas") x.pr = { e:"alerta", t:agora + N.alertaMs }; else if (x.pr.e === "alerta") { x.pr = { e:"olha", t:agora + entre(P.olha) }; if (bag) { Object.keys(x.col).forEach(u => giz(u, "col")); x.bo.forEach(b => { if (!b.p) { b.p = 1; giz(b.de, "bol"); } }); } } else x.pr = { e:"costas", t:agora + entre(P.costas) }; E("prof", { e:x.pr.e }); }
    const olha = x.pr.e === "olha";
    // o que cada um mandou: resposta ou bagunça
    g.order.forEach(u => { if (!pl[u]) return; const c = PALCO.novoEnvio(g, r, u); if (!c) return;
      if (c.ac && bag && !x.cg[u]) { const k = u + "_" + c.ac; if ((x.cd[k] || 0) > agora) return E("nao", { u, m:"auEspera", w:"" });
        if (c.ac === "mao") { if (!x.ok[u] && !x.mao[u]) { x.mao[u] = 1; est(u).bag++; E("mao", { u }); } return; }
        if (c.ac === "colar") { if (x.ok[u]) return; x.cd[k] = agora + N.colarEspera; est(u).bag++; if (olha) return giz(u, "col"); x.col[u] = agora + N.colarMs; mudou = true; return; }
        if (c.ac === "bola") { const outros = vivos.filter(v => v !== u); if (!outros.length) return; const alvo = outros.includes(c.al) ? c.al : outros[Math.random() * outros.length | 0]; x.cd[k] = agora + N.bolaEspera; est(u).bag++;
          x.bo.push({ de:u, pa:alvo, t:agora + N.bolaMs, p:olha ? 1 : 0 }); E("bola", { de:u, pa:alvo }); if (olha) giz(u, "bol"); return; } return; }
      if (!c.w || x.ok[u] || x.cg[u]) return; if ((x.bl[u] || 0) > agora) return; const w = String(c.w).replace(/\s+/g, " ").trim().slice(0, 40), Q = getQ(x.q), a = Q && letras(w) ? acha(w, Q) : null;
      if (!a) return E("nao", { u, m:"auErrado", w }); if (x.rg && !cabe(w, x.rg)) return E("nao", { u, m:"auRegraNao", w });
      const resta = Math.max(0, (x.t - agora) / (x.t - x.t0)), p = (N.base + (a.tier || 0) * N.porRaridade + Math.round(N.rapidez * resta)) * (x.mao[u] ? 2 : 1);
      x.ok[u] = { w, p }; x.pt[u] = (x.pt[u] || 0) + p; est(u).ac++; if (resta > .6) est(u).rap++; delete x.col[u]; delete x.di[u]; E("certo", { u, w, p }); });
    // a cola ficou pronta (ela não virou nesses 2,5 s): aparecem as 2 primeiras letras de uma resposta
    Object.keys(x.col).forEach(u => { if (agora < x.col[u]) return; delete x.col[u]; const Q = getQ(x.q), ops = Q ? Q.lista.filter(a => a.tier <= 1 && cabe(a.nome, x.rg) && letras(a.nome).length >= 3) : []; if (ops.length) { x.di[u] = letras(ops[Math.random() * ops.length | 0].nome).slice(0, 2).toUpperCase(); est(u).col++; } mudou = true; });
    // bolinhas que chegaram
    x.bo = x.bo.filter(b => { if (agora < b.t) return true; mudou = true; if (b.p) return false; if (olha) { giz(b.de, "bol"); return false; } if (pl[b.pa] && !x.ok[b.pa]) x.bl[b.pa] = agora + N.bolaTrava; est(b.de).bol++; E("pegou", { de:b.de, pa:b.pa }); return false; });
    // acabou o tempo, ou todo mundo que podia já respondeu: correção
    const faltam = vivos.filter(u => !x.ok[u] && !x.cg[u]);
    if (agora >= x.t || !faltam.length) { Object.keys(x.mao).forEach(u => { if (!x.ok[u]) { x.pt[u] = (x.pt[u] || 0) - N.mao; E("maoF", { u }); } }); x.f = "corr"; x.t = agora + N.corrMs; x.col = {}; x.bo = []; x.pr = { e:"olha", t:agora + 9e5 }; E("corr", {}); }
    return fecha(); };
  M.juiz = (g, r) => { const x = JSON.parse(JSON.stringify(g.x)), agora = FB.now(); if (x.f === "aula") { const d = Math.max(0, agora - Math.min(agora, x.pr ? x.pr.t : agora)); x.t = Math.max(x.t, agora + 4000); x.pr = { e:"costas", t:agora + 3000 }; Object.keys(x.col || {}).forEach(u => { x.col[u] = agora + N.colarMs; }); (x.bo || []).forEach(b => { b.t = agora + N.bolaMs; }); }
    else x.t = Math.max(x.t || 0, agora + 2000); return { x }; };

  /* ---------- a tela de cada um ---------- */
  const E = id => PALCO.el(id), fala = (k, v, alerta, ms = 2200) => { ON.auMsgAte = performance.now() + ms; PALCO.aviso(tr(k, v), alerta); };
  function acoes() { let a = E("auAcoes"); if (!a) { a = document.createElement("div"); a.id = "auAcoes"; E("pcBarra").before(a); } return a; }
  M.envia = (t, r) => { const g = r.game, x = g.x, eu = ON.uid; if (x.f !== "aula" || (x.ok || {})[eu] || (x.cg || {})[eu]) return false; PALCO.manda(g, { w:t.slice(0, 40) }); return true; };
  M.tela = (r, g) => { const x = g.x, eu = ON.uid, agora = FB.now(), Q = x.q ? getQ(x.q) : null, G = E("pcGrade"), A = acoes(), pr = x.pr || { e:"costas" }, bag = V(g, "ab") === "sim";
    const ok = (x.ok || {})[eu], cast = (x.cg || {})[eu], travado = ((x.bl || {})[eu] || 0) > agora, colando = ((x.col || {})[eu] || 0) > agora, dica = (x.di || {})[eu];
    E("pcCat").textContent = x.n ? tr("auAula", { n:x.n, t:x.N }) : tr("m_aula");
    E("pcSub").innerHTML = Q ? `<span class="auLousa">${esc(CFG.lang === "en" && Q.en ? Q.en : Q.q)}${x.rg ? `<em>${esc(tr("auRegra", { r:regraTxt(x.rg) }))}</em>` : ""}</span>` : `<span class="auLousa">…</span>`;
    const estado = x.f === "corr" ? "olha" : pr.e, h = `<div class="auProf au_${estado}"><i>🐍</i><b>${tr(estado === "costas" ? "auCostas" : estado === "alerta" ? "auAlerta" : "auOlha")}</b><small>${tr("auJeito", { p:tr("auP_" + x.tp) })}</small></div>`;
    if (G.dataset.h !== h) { G.dataset.h = h; G.innerHTML = h; G.className = "auTopo"; G.onclick = null; }
    const todos = PALCO.jogadores(r, g).map(j => ({ ...j, vidas:0, max:0 }));
    PALCO.mostra({ jog:todos, vez:null, ini:x.f === "aula" ? x.t0 : 0, fim:x.f === "aula" ? x.t : 0, pausa:x.f !== "aula" });
    E("pcResta").innerHTML = x.f === "corr" ? g.order.filter(u => (r.players || {})[u]).map(u => { const o = (x.ok || {})[u]; return `<span class="auCorr ${o ? "v" : "x"}">${tr(o ? "auVisto" : "auXis")} ${esc(nomeDe(r, u))}${o ? ": " + esc(o.w) : ""}</span>`; }).join(" ")
      : cast ? tr("auCastigo") : ok ? tr("auJa", { w:esc(ok.w), p:ok.p }) : travado ? `<b class="auAlertaTxt">${tr("auTravado")}</b>` : colando ? tr("auColando") : dica ? `<b class="auCola">${tr("auCola", { d:dica })}</b>` : (x.mao || {})[eu] ? tr("auMaoOn", { n:N.mao }) : "";
    PALCO.campo(x.f === "aula" && !ok && !cast && !travado, tr(x.f === "corr" ? "auCorrige" : cast ? "auCastigo" : "auDica"));
    let ha = ""; if (x.f === "aula" && bag && !cast) { const cd = k => (((x.cd || {})[eu + "_" + k]) || 0) > agora, so = (r.players ? Object.keys(r.players).length : 1) < 2;
      ha = `<button type="button" class="btn auB" data-a="colar"${ok || colando || cd("colar") ? " disabled" : ""}>${tr("auColar")}</button><button type="button" class="btn auB" data-a="bola"${so || cd("bola") ? " disabled" : ""}>${tr("auBola")}</button><button type="button" class="btn auB" data-a="mao"${ok || (x.mao || {})[eu] ? " disabled" : ""}>${tr("auMao")}</button>`; }
    if (A.dataset.h !== ha) { A.dataset.h = ha; A.innerHTML = ha; A.onclick = e => { const b = e.target.closest(".auB"), G2 = ON && ON.room && ON.room.game; if (!b || b.disabled || !G2) return; PALCO.manda(G2, { ac:b.dataset.a }); try { SOM.clique(); } catch (e2) {} }; }
    if (!ON.auMsgAte || performance.now() > ON.auMsgAte) PALCO.aviso(x.f === "corr" ? tr("auCorrige") : "");
    // o que depende do relógio (bolinha que travou, cola no meio, botão esperando) precisa redesenhar quando o tempo dele acaba, mesmo sem novidade na sala
    clearTimeout(ON.auT); const fut = [(x.bl || {})[eu], (x.col || {})[eu], ...["colar", "bola", "mao"].map(k => (x.cd || {})[eu + "_" + k])].filter(t => t > agora); if (x.f === "aula" && fut.length) ON.auT = setTimeout(() => { try { const G2 = ON && ON.room && ON.room.game; if (G2 && G2.modo === ID && PALCO.on()) M.tela(ON.room, G2); } catch (e) {} }, Math.min(...fut) - agora + 80); };
  function voa(txt, cls) { const p = E("palco"); if (!p) return; const d = document.createElement("i"); d.className = "auVoa " + cls; d.textContent = txt; p.appendChild(d); setTimeout(() => d.remove(), 1300); }
  M.evento = (pac, r, g) => { (pac.l || []).forEach((e, i) => setTimeout(() => { try { if (!PALCO.on()) return; const a = e.u ? nomeDe(r, e.u) : "";
      if (e.k === "certo") { PALCO.fx("ok", { u:e.u }); try { SOM.pousa(2); } catch (z) {} if (e.u === ON.uid) fala("auCerto", { a, w:e.w, p:e.p }, false, 1800); }
      else if (e.k === "nao" && e.u === ON.uid) { try { SOM.erro(); } catch (z) {} fala(e.m, { w:e.w }, true, 1500); }
      else if (e.k === "prof") { try { if (e.e === "alerta") SOM.conta && SOM.conta(false); else if (e.e === "olha") (SOM.urro || SOM.erro)(); } catch (z) {} }
      else if (e.k === "giz") { voa("💥", "auGiz"); PALCO.fx("dano", { u:e.u }); try { SOM.pousa(5); } catch (z) {} fala("auGiz", { a, m:tr("auG_" + e.m), p:e.p }, true, 2600); }
      else if (e.k === "cast") fala("auCast", { a }, true, 2600);
      else if (e.k === "bola") { voa("⚪", "auBolaV"); if (e.de === ON.uid || e.pa === ON.uid) fala("auBolaFoi", { a:nomeDe(r, e.de), b:nomeDe(r, e.pa) }, false, 1400); }
      else if (e.k === "pegou") { PALCO.fx("dano", { u:e.pa }); try { SOM.erro(); } catch (z) {} fala("auBolaPegou", { b:nomeDe(r, e.pa) }, e.pa === ON.uid, 1800); }
      else if (e.k === "mao") PALCO.fx("ok", { u:e.u });
      else if (e.k === "maoF") { if (e.u === ON.uid) fala("auMaoFalhou", { a, n:N.mao }, true, 2200); }
      else if (e.k === "perg") { try { SOM.conta && SOM.conta(true); } catch (z) {} } } catch (err) { console.error("[aula] evento", err); } }, i * 220)); };
  M.sai = () => { if (ON) { ON.auMsgAte = 0; clearTimeout(ON.auT); } const a = PALCO.el("auAcoes"); if (a) { a.innerHTML = ""; a.dataset.h = ""; } const G = PALCO.el("pcGrade"); if (G) G.dataset.h = ""; };
  try { PALCO.modo(M); } catch (e) { console.error("[aula]", e); return; }

  /* ---------- o boletim (na tela final) ---------- */
  function boletim(r, g) { const x = g.x, pl = r.players || {}, ids = g.order.filter(u => x.pt && x.pt[u] != null), nota = u => Math.max(0, Math.min(10, Math.round((x.pt[u] || 0) / (x.N * 15) * 100) / 10));
    const es = u => (x.es || {})[u] || {}, usados = new Set(), titulos = {}, melhor = (k, min) => { let v = min, quem = null; ids.forEach(u => { if (!usados.has(u) && (es(u)[k] || 0) > v) { v = es(u)[k]; quem = u; } }); return quem; };
    [["giz", "auT_giz", 0], ["bol", "auT_bol", 0], ["col", "auT_col", 0], ["ac", "auT_nerd", 1], ["rap", "auT_rap", 0], ["bag", "auT_fundo", 0]].forEach(([k, t, m]) => { const u = melhor(k, m); if (u) { titulos[u] = t; usados.add(u); } });
    const top = ids.slice().sort((a, b) => nota(b) - nota(a))[0];
    return ids.slice().sort((a, b) => (x.pt[b] || 0) - (x.pt[a] || 0)).map(u => { const n = nota(u), s = u === top && n >= 6 && ids.length > 1 ? "ex" : n >= 6 ? "ap" : n >= 4 ? "rec" : "rep";
      return `<div class="auLinha${u === ON.uid ? " eu" : ""}"><b>${esc((pl[u] || {}).name || "?")}</b><span class="auNota">${n.toFixed(1).replace(".", CFG.lang === "en" ? "." : ",")}</span><span class="auSelo s_${s}">${tr("auS_" + s)}</span><small>${tr(titulos[u] || "auT_sobr")}</small></div>`; }).join(""); }
  const fim0 = oFimTela;
  oFimTela = function(r) { const ret = fim0.apply(this, arguments); try { const velho = document.getElementById("auBoletim"); if (velho) velho.remove(); const g = r.game; if (g && g.modo === ID && g.x) { $("oFimT").textContent = tr("auBoletim");
      const b = document.createElement("div"); b.id = "auBoletim"; b.innerHTML = boletim(r, g); $("oFimT").insertAdjacentElement("afterend", b); } } catch (e) { console.error("[aula] boletim", e); } return ret; };
})();
