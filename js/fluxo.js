/* ================= FLUXO ================= */
const show = (id, on) => $(id).classList.toggle("hide", !on);
function tween(to, dur, done, leve){ tw = { from:moleD, to, t:0, dur, done, leve }; }   // leve = acelera menos no meio (a queda da resposta)
function start(depois){
  if (started) return; started = true; SOM.init();
  show("title", false); show("titleBtns", false); show("tools", false); escondePaineis(); mode = "dive"; hopV = -320; depois();
}
// desce até a profundidade (0 m = começo; numa cavada retomada, até onde parou)
const desce = (fundo, fim) => tween(fundo, fundo > 0 ? 1.6 + Math.min(4.5, Math.sqrt(fundo / 100)*.45) : 1.6, () => { show("hud", true); fim(); });
function buildSquares(){ $("squares").innerHTML = QS.map(() => '<span class="sq"></span>').join(""); }
function pintaSq(i, l){ const s = $("squares").children[i]; if (!s) return; s.classList.remove("now");
  if (!l) { s.classList.add("miss"); return; } const T = TIERS[l.t];
  s.style.background = T.col === "rainbow" ? "linear-gradient(90deg,#ff4d6d,#ffd257,#86c24f,#4c8dff,#a35cff)" : T.col; s.style.borderColor = "#120c08"; }
function salvaDia(){ if (free || race || !DAY) return; DAY.log = log.slice(); DAY.score = score; DAY.pend = null; DAY.prazo = 0; grava(KEY.dia, DAY); }
// cavada do dia: uma tentativa por dia; se fechar a página no meio, continua de onde parou (e o relógio não recomeça)
function cavaDoDia(){
  free = false; if (!DAY) { DAY = { dia:hoje, ids:cavadaDoDia(), log:[], score:0, done:false, pend:null, prazo:0 }; grava(KEY.dia, DAY); }
  QS = DAY.ids.map(getQ).filter(Boolean);
  log = DAY.log.slice(0, QS.length); score = DAY.score; qi = log.length - 1; buildSquares(); log.forEach((l, i) => pintaSq(i, l));
  $("hDig").textContent = tr("dailyN", { n:DIA_N });
  start(() => desce(fundoDoLog(log), () => DAY.done ? endGame() : nextQ()));
}
function tiraDoSaco(){   // cavada livre: sorteia do saco do tema; a partir da 7ª, ~1 em 4 é uma que já saiu (resposta repetida não vale)
  const velhas = VISTAS.slice(-60, -4).filter(id => { const Q = getQ(id); return Q && Q.lista.filter(a => !usada(id, a)).length >= 3; });
  if (VISTAS.length >= 6 && velhas.length && Math.random() < .25) { const id = velhas[Math.random()*velhas.length | 0];
    VISTAS = VISTAS.filter(x => x !== id).concat(id); VOLTOU = true; return getQ(id); }
  VOLTOU = false;
  const Q = tiraNova(); if (Q) VISTAS = VISTAS.filter(x => x !== Q.id).concat(Q.id); return Q;
}
function tiraNova(){
  if (!saco.length) { saco = tema === "all" ? misturaFamilias(temaPool(tema)) : embaralha(temaPool(tema).map(d => d.id)); if (saco.length > 1 && curQ && saco[saco.length - 1] === curQ.id) saco.unshift(saco.pop()); }
  return getQ(saco.pop());
}
function nextQ(){
  qi++; lines = null; chip = null; happy = false;
  if (free) curQ = tiraDoSaco();
  else {
    if (qi >= QS.length) return endGame();
    curQ = QS[qi];
    const sq = $("squares").children; [...sq].forEach((s, i) => s.classList.toggle("now", i === qi));
  }
  labelQ(); $("qText").textContent = qTxt(curQ); show("qp", true);
  if (!free && DAY && DAY.pend === qi && DAY.prazo) { const resta = (DAY.prazo - Date.now()) / 1000; return resta > .5 ? ask(resta) : timeout(); }
  mode = "count"; cd = 3; lastCd = 4; show("bar", false); show("cdown", true);
}
const ICONE = { geo:"🗺️", cidades:"🏙️", palavras:"🔤", bichos:"🐾", comida:"🍲", ciencia:"🔬", cultura:"🎭", geek:"🎮", esporte:"⚽", coisas:"🧰", brasil:"🇧🇷" };
function etiqueta(Q){ const t = Q && (Q.tags || []).find(x => ICONE[x] && x !== "brasil") || (Q && (Q.tags || []).includes("brasil") ? "brasil" : null);
  return t ? `${ICONE[t]} ${tr("th_" + t)}` : ""; }
const coracoes = () => vidas > 0 ? "❤".repeat(vidas) : "";
function labelQ(){ $("qTag").textContent = etiqueta(curQ);
  const t = race ? tr("cRound") + (RACE && RACE.vid ? " · " + coracoes() : "") : comp ? tr("compLbl", { n:qi + 1 }) + " · " + coracoes()
    : free ? tr("freeLbl", { n:qi + 1 }) : tr("of", { a:qi + 1, b:QS.length });
  const v = free && !race && VOLTOU, qh = $("qp").querySelector(".qh"); if (qh) qh.textContent = tr(v ? "voltouHint" : "hint");
  $("qLabel").textContent = v ? t + " · " + tr("voltou") : t; $("hDig").textContent = t; nota(curQ); }
// botão pular: livre = à vontade; competitivo e corrida = 3 por partida
function pulaBotao(){ const pode = free && !race, b = $("bSkip"), lim = comp || race; show("bSkip", pode); $("bar").classList.toggle("pula", pode);
  b.textContent = lim ? `⏭ ${pulos}` + (comp ? " · −1❤" : "") : "⏭"; b.disabled = lim && pulos <= 0; b.title = tr("skip"); b.setAttribute("aria-label", tr("skip")); }
// respostas já usadas (livre, competitivo e corrida): a pergunta pode voltar, a resposta não
const usada = (id, a) => { const s = USADAS.get(id); return !!s && a.chaves.some(k => s.has(k)); };
function marcaUsada(id, a){ if (!USADAS.has(id)) USADAS.set(id, new Set()); a.chaves.forEach(k => USADAS.get(id).add(k)); }
// errou: no competitivo (e na corrida com vidas) custa uma vida
function errou(txt){
  if (comp && vidas > 0) { vidas--; labelQ(); txt += " · −1 ❤"; vib([60, 40, 60]);   // 30/11: na Masmorra (race) errar não tira vida
    if (race) corridaPublica();
    if (vidas <= 0) { erroResp(txt); return comp ? compFim(tr("noLives")) : corridaSemVida(); } }
  if (race && RACE && RACE.mesa) txt += mesaErrou();   // no Curupira, errar custa tempo
  erroResp(txt);
}
function compFim(motivo){
  const fundo = fundoDoLog(log), rec = fundo > (EST.compMelhor || 0); if (rec) { EST.compMelhor = fundo; grava(KEY.est, EST); }
  COMPMSG = (motivo ? motivo + " · " : "") + (rec && fundo > 0 ? tr("newRec") : tr("compBest", { m:fmtL(EST.compMelhor || 0) }));
  endGame();
}
function nota(Q){ const n = $("qNote"), so = CFG.lang === "en" && !!Q && !Q.en; n.textContent = so ? tr("qNote") : ""; n.hidden = !so; }
function ask(resta){
  mode = "ask"; timeLeft = resta ?? CFG.tempo; lastTick = Math.ceil(timeLeft); show("cdown", false); show("bar", true); $("ans").value = ""; $("msg").textContent = ""; $("ans").focus();
  pulaBotao();
  if (!free && !race && DAY) { DAY.pend = qi; DAY.prazo = Date.now() + timeLeft*1000; grava(KEY.dia, DAY); }
}
function timeout(){
  if (race) return corridaAcabou();
  if (comp) return V10.tempoComp();   // v10: no competitivo, tempo esgotado custa 1 coração; o jogo só acaba quando os corações zeram
  mode = "card"; show("bar", false); show("cdown", false); SOM.sem(); vib(60);
  pintaSq(qi, null); log.push(null); salvaDia(); mostraCard(null, false);
}
// 29/11: resposta recusada vai pro Firebase em recusadas/<pergunta> (só o texto, sem nome nem código) pra ver o que os amigos tentam
const RECUSAS = new Set();
function anotaRecusa(Q, v){
  try { if (!Q || Q.pad || !window.FB || !FB.push) return; const t = String(v).trim().slice(0, 40), k = Q.id + "|" + normKey(t);
    if (!normKey(t) || RECUSAS.has(k) || RECUSAS.size > 300) return; RECUSAS.add(k);   // mesma resposta na mesma pergunta: anota 1 vez
    const id = String(Q.id).replace(/[.#$\[\]\/]/g, "_").slice(0, 60);
    FB.login().then(() => FB.push(FB.ref("recusadas/" + id), { v:t, t:FB.now() })).catch(() => {});
  } catch (e) {} }
function erroResp(txt){ $("msg").textContent = txt; SOM.erro(); vib(30); const b = $("bar"); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); $("ans").select(); }
async function submit(e){
  e.preventDefault(); if (mode === "vel") return velEnvia(); if (mode !== "ask") return;
  const v = $("ans").value; if (!normKey(v)) return;
  if (race && RACE && RACE.mesa) mesaQual(v);   // no Brahma são duas perguntas
  let a = acha(v, curQ) || raraOk(v, curQ);
  if (!a && podeConferir(curQ)) {   // não está na lista: confere online (o relógio para enquanto isso)
    const Q = curQ; mode = "check"; $("msg").textContent = tr("checking"); $("ans").readOnly = true; $("bar").classList.add("checando");
    const r = await confereOnline(Q, v);
    $("ans").readOnly = false; $("bar").classList.remove("checando");
    if (mode !== "check" || curQ !== Q) return;
    mode = "ask"; if (!free && !race && DAY) { DAY.prazo = Date.now() + timeLeft*1000; grava(KEY.dia, DAY); }
    if (!r.ok) { anotaRecusa(Q, v); return r.motivo === "off" ? erroResp(tr("chkOff")) : errou(tr("chkNo")); }
    a = r.a;
  }
  if (!a) { anotaRecusa(curQ, v); return errou(curQ.pad ? tr("wrongWord") : tr("wrong")); }
  if ((free || race) && usada(curQ.id, a)) return erroResp(tr("usedAns", { name:aTxt(a) }));
  if (free || race) marcaUsada(curQ.id, a);
  if (race) return corridaAcertou(a);
  mode = "dig"; show("bar", false); $("ans").blur();
  const T = TIERS[a.tier], entrada = { id:curQ.id, k:a.chaves[0], n:a.nome, ne:a.en || null, t:a.tier, v:a.via || null };
  if (!free && !race && DAY) { DAY.log = [...log, entrada]; DAY.score = score + T.pts; DAY.pend = null; DAY.prazo = 0; grava(KEY.dia, DAY); }   // já vale, mesmo se a página fechar na descida
  lines = { from:moleD, lit:TIERS.map(() => false), alpha:1 };
  chip = { text:`“${aTxt(a).toUpperCase()}”`, col:null };
  tween(moleD + T.m, 2.6 + Math.sqrt(T.m / 100)*.66, () => land(a, entrada), true);   // mais rara = queda mais longa (COMUM 3,4 s, ULTRA 6,9 s); os efeitos da queda estão no js/queda.js
}
function land(a, entrada){
  mode = "land"; happy = true; const T = TIERS[a.tier]; chip.col = T.col;
  score += T.pts; log.push(entrada); placarPop(T); burst(T.col, 26); hopV = -240; SOM.pousa(a.tier); vib(a.tier >= 4 ? [40, 50, 120] : 25);
  if (a.tier >= 3 && !REDUZ) tremor = PX*(a.tier - 1.5);
  const nova = guardaCol(curQ.id, a); EST.tiers[a.tier] = (EST.tiers[a.tier] || 0) + 1; grava(KEY.est, EST);
  setTimeout(() => { mode = "card"; pintaSq(qi, entrada); mostraCard(a, nova); }, 650);
}
// cartão: a raridade + até 3 respostas mais fundas que existiam (pra aprender pra próxima)
function placarPop(T){ const box = document.querySelector("#hud .hp.r"); if (!box) return;
  const s = document.createElement("span"); s.className = "pop" + (T.col === "rainbow" ? " rainbow" : ""); s.textContent = "+" + T.pts; if (T.col !== "rainbow") s.style.color = T.col;
  box.appendChild(s); setTimeout(() => s.remove(), 1400); const b = $("hScore"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
function mostraCard(a, nova, picks){
  if (!picks) { picks = []; for (let k = 5; k > (a ? a.tier : -1) && picks.length < 3; k--) { const ops = curQ.lista.filter(x => x.tier === k); if (ops.length) picks.push(ops[Math.floor(Math.random()*ops.length)]); } }
  cardState = { a, nova, picks };
  const tn = $("cTier");
  if (a) { const T = TIERS[a.tier]; gemDraw(T.col); tn.textContent = L10("tiers")[a.tier]; tn.className = T.col === "rainbow" ? "rainbow" : ""; tn.style.color = T.col === "rainbow" ? "" : T.col;
    $("cAns").textContent = `“${aTxt(a)}”`; $("cVia").hidden = !a.via; $("cVia").textContent = a.via === "ia" ? "✓ " + tr("viaAi") : a.via === "wiki" ? "✓ " + tr("viaWiki") : a.via === "acervo" ? "✓ " + tr("viaAcervo") : a.via ? "✦ " + tr("rare") : ""; $("cPts").innerHTML = `<span style="color:#ff5a36">+${T.pts} ${tr("pts")}</span> · ${tr("digM", { m:fmtL(T.m) })}`; $("cSay").textContent = L10("says")[a.tier]; }
  else { $("cVia").hidden = true; gemDraw("#4a3a30"); tn.textContent = tr("missed"); tn.className = ""; tn.style.color = "#a8927a"; $("cAns").textContent = "—"; $("cPts").innerHTML = `+0 ${tr("pts")}`; $("cSay").textContent = ""; }
  $("cNew").hidden = !nova;
  $("cMore").innerHTML = picks.length
    ? `<div class="mt">${tr(a ? "deeper" : "couldDig")}</div>` + picks.map(x => { const T = TIERS[x.tier], rb = T.col === "rainbow";
        return `<div class="mr"><b class="${rb ? "rainbow" : ""}" style="${rb ? "" : `color:${T.col}`}">${L10("tiers")[x.tier]}</b><span>${esc(aTxt(x))}</span></div>`; }).join("")
      + `<p class="mn">${tr("validN", { n:curQ.lista.length })}</p>`
    : a ? `<p class="mz">${tr(a.tier === 5 ? "topFound" : "topEmpate")}</p>` : "";
  $("bNext").textContent = !free && qi === QS.length - 1 ? tr("see") : tr("keep"); show("bSurface", free);
  show("qp", false); show("card", true); $("bNext").focus();
}
function rankDe(p){ let k = 0; [0, 150, 300, 450, 600, 750].forEach((v, i) => { if (p >= v) k = i; }); return L10("ranks")[k]; }
function endGame(){
  mode = "end"; ["qp","bar","cdown","card","bSurface"].forEach(id => show(id, false));
  const fundo = fundoDoLog(log);
  if (!free && DAY && !DAY.done) { DAY.done = true; DAY.fundo = fundo; grava(KEY.dia, DAY); fechaDia(fundo); }
  $("eTitle").textContent = comp ? tr("compEnd") : free ? tr("freeEnd", { n:log.length }) : tr("dailyN", { n:DIA_N });
  $("eScore").textContent = `${score} ${tr("pts")}`;
  $("eRank").textContent = rankDe(score); document.body.classList.add("fim");
  $("eGrid").innerHTML = log.map(l => { const T = l && TIERS[l.t]; return `<i style="background:${!T ? "#120c08" : T.col === "rainbow" ? "linear-gradient(135deg,#ff4d6d,#ffd257,#86c24f,#4c8dff,#a35cff)" : T.col}"></i>`; }).join("");
  $("eLayer").textContent = tr("dugTo", { m:fmtL(fundo), layer:L10("layers")[layerAt(fundo)].toLowerCase() });
  $("eLog").innerHTML = log.map((l, i) => { const Q = l && (DBY[l.id] || null), a = l && l.n ? { nome:l.n, en:l.ne, tier:l.t } : null;
    if (!a || !Q) { const q = free ? null : QS[i]; return `<li><span>${i + 1}. —${q ? `<small>${esc(qTxt(q))}</small>` : ""}</span><b style="color:#a8927a">${tr("missed")}</b></li>`; }
    const T = TIERS[a.tier] || TIERS[0];
    return `<li><span>${i + 1}. ${esc(aTxt(a))}<small>${esc(qTxt(Q))}</small></span><b class="${T.col === "rainbow" ? "rainbow" : ""}" style="color:${T.col}">${L10("tiers")[a.tier]} +${T.pts}</b></li>`; }).join("");
  $("eStats").innerHTML = comp ? esc(COMPMSG) : free ? "" : `🔥 ${tr("streakTxt", { n:seqAtual() })} · ${tr("bestTxt", { m:fmtL(EST.melhor) })}<br><span id="eNext"></span>`;
  $("bAgain").textContent = free ? tr("again") : tr("back");
  $("shareTxt").hidden = true; $("shareMsg").textContent = ""; $("bShare").textContent = tr("share");
  show("end", true); show("tools", true); relogioFim();
}
function relogioFim(){ const e = $("eNext"); if (e) e.textContent = tr("nextIn", { t:falta() }); }
function falta(){ const ag = new Date(), am = new Date(ag); am.setHours(24, 0, 0, 0); const s = Math.max(0, Math.floor((am - ag) / 1000));
  return [s / 3600 | 0, (s % 3600) / 60 | 0, s % 60].map(v => String(v).padStart(2, "0")).join(":"); }
const EMO = ["⬜","🟦","🟪","🟥","🟨","🌈"];
const linkJogo = () => /^https?:$/.test(location.protocol) ? location.origin + location.pathname.replace(/index\.html$/, "") : "https://toupix-br.github.io/";
function textoShare(){
  const cab = comp ? `TOUPIX · ${tr("compShare")}` : free ? `TOUPIX · ${tr("freeEnd", { n:log.length })}` : `TOUPIX #${DIA_N}`, s = seqAtual();
  return `${cab} · ${fmtL(fundoDoLog(log))} m${!free && s > 1 ? ` · 🔥${s}` : ""}\n${log.map(l => l ? EMO[l.t] : "⬛").join("")}\n${linkJogo()}`;
}
