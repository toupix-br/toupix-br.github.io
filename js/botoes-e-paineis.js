
function tour(){ document.body.classList.remove("fim"); show("end", false); show("qp", false); show("hud", true); lines = null; chip = null; happy = false; mode = "tour"; tourT = 0; show("bBack", true); }

$("bStart").onclick = cavaDoDia;
$("bFree").onclick = abreTemas;
$("bSurface").onclick = () => comp ? compFim() : endGame();
$("bComp").onclick = () => { free = true; comp = true; tema = "all"; saco = []; vidas = 3; pulos = 3; USADAS.clear(); VISTAS = []; VOLTOU = false; $("squares").innerHTML = ""; start(() => desce(0, nextQ)); };
$("bSkip").onclick = () => { if (mode !== "ask") return; if ((comp || race) && pulos <= 0) return; if (comp && !V10.pulaComp()) return; if (comp || race) pulos--;
  SOM.clique(); show("bar", false); if (race) { corridaPublica(); return corridaProx(); } nextQ(); };
$("bTour").onclick = () => { window.v10passeio = 1; $("squares").innerHTML = ""; $("hDig").textContent = tr("tourLbl"); start(() => desce(0, tour)); };
$("bTour2").onclick = () => { $("hDig").textContent = tr("tourLbl"); tour(); };
$("bAgain").onclick = $("bBack").onclick = () => (window.V6 && V6.voltar ? V6.voltar() : location.reload());
$("bar").addEventListener("submit", submit);
$("bNext").onclick = () => { show("card", false); nextQ(); };
$("bShare").onclick = () => {
  const t = textoShare(), b = $("bShare");
  const falhou = () => { const box = $("shareTxt"); box.value = t; box.hidden = false; box.focus(); box.select(); $("shareMsg").textContent = tr("copyFail"); };
  try { navigator.clipboard.writeText(t).then(() => { b.textContent = tr("copied"); setTimeout(() => { b.textContent = tr("share"); }, 1800); }, falhou); } catch (e) { falhou(); }
};
/* ---- temas da cavada livre ---- */
const TEMAS = ["all","geo","cidades","palavras","bichos","comida","ciencia","cultura","geek","esporte","coisas","brasil","geohard"];
const temaPool = t => t === "geohard" ? pool(true) : pool().filter(Q => t === "all" || Q.tags.includes(t));
function abreTemas(){
  escondePaineis(); show("title", false); show("titleBtns", false);
  $("themeList").innerHTML = TEMAS.map(t => { const n = temaPool(t).length;
    return n ? `<button class="btn" type="button" data-tema="${t}">${tr("th_" + t)}<small>${tr("nPrompts", { n })}</small></button>` : ""; }).join("");
  show("themes", true); const b = $("themeList").querySelector("button"); if (b) b.focus();
}
$("themeList").onclick = e => { const b = e.target.closest("[data-tema]"); if (!b) return;
  show("themes", false); free = true; comp = false; USADAS.clear(); VISTAS = []; VOLTOU = false; tema = b.dataset.tema; saco = []; $("squares").innerHTML = ""; start(() => desce(0, nextQ)); };
$("thBack").onclick = () => { show("themes", false); show("title", true); show("titleBtns", true); };
/* ---- painéis: estatísticas e coleção ---- */
function escondePaineis(){ ["cfg","stats","colP","howP","nuvemP"].forEach(id => show(id, false)); }
function abreComo(){ escondePaineis(); legenda(); $("legend2").innerHTML = $("legend").innerHTML; show("howP", true); $("howP").scrollTop = 0; $("howClose").focus({ preventScroll:true }); grava("digViuComo", 1); }
$("bHow").onclick = () => $("howP").classList.contains("hide") ? abreComo() : show("howP", false);
$("howClose").onclick = () => show("howP", false);
const corTier = T => T.col === "rainbow" ? "#ffd257" : T.col;
function abreStats(){
  escondePaineis();
  const media = EST.jogos ? EST.soma / EST.jogos : 0, mx = Math.max(1, ...EST.tiers.map(v => v || 0));
  const caixas = [[EST.jogos, "sPlayed"], [`🔥 ${seqAtual()}`, "sStreak"], [EST.maxSeq, "sMax"], [`${fmtL(EST.melhor)} m`, "sBest"], [`${fmtL(media)} m`, "sAvg"]];
  $("stBody").innerHTML = `<div class="sgrid">${caixas.map(([v, k]) => `<div><b>${v}</b><small>${tr(k)}</small></div>`).join("")}</div>`
    + (EST.jogos ? "" : `<p class="help">${tr("sNone")}</p>`)
    + `<h3>${tr("sGems")}</h3>` + TIERS.map((T, k) => { const v = EST.tiers[k] || 0, rb = T.col === "rainbow";
      return `<div class="sbar"><span class="${rb ? "rainbow" : ""}" style="${rb ? "" : `color:${T.col}`}">${L10("tiers")[k]}</span><i><em style="width:${v / mx*100}%;background:${rb ? "linear-gradient(90deg,#ff4d6d,#ffd257,#86c24f,#4c8dff,#a35cff)" : T.col}"></em></i><b>${v}</b></div>`; }).join("");
  show("stats", true); $("stats").scrollTop = 0; $("stClose").focus({ preventScroll:true });
}
function abreCol(){
  escondePaineis();
  let achadas = 0, perg = 0;
  const ids = Object.keys(COL).filter(id => DBY[id] && Array.isArray(COL[id]) && COL[id].length);
  const linhas = ids.map(id => {
    const Q = getQ(id), meus = new Set(COL[id]), lista = Q.lista, minhas = lista.filter(a => a.chaves.some(k => meus.has(k)));
    const extra = [...meus].filter(k => !lista.some(a => a.chaves.includes(k)));   // palavras raras aceitas fora da lista
    const n = minhas.length + extra.length; achadas += n; perg++;
    const chips = minhas.sort((a, b) => b.tier - a.tier).map(a => { const T = TIERS[a.tier], rb = T.col === "rainbow";
      return `<span class="pchip" style="${rb ? "border-color:#ffd257" : `color:${T.col};border-color:${T.col}`}"><span class="${rb ? "rainbow" : ""}">${esc(aTxt(a))}</span></span>`; }).join("")
      + extra.map(k => `<span class="pchip" style="border-color:#ffd257"><span class="rainbow">${esc(k)}</span></span>`).join("");
    const faltam = TIERS.map((T, k) => { const f = lista.filter(a => a.tier === k && !a.chaves.some(c => meus.has(c))).length;
      return f ? `<span class="lk" style="color:${corTier(T)}" title="${L10("tiers")[k]}">? × ${fmtL(f)}</span>` : ""; }).join("");
    return { n, html:`<details class="crow"><summary><span>${esc(qTxt(Q))}</span><b>${n}/${fmtL(lista.length)}</b><i><em style="width:${Math.min(100, Math.round(n / Math.max(1, lista.length)*100))}%"></em></i></summary><div class="cchips">${chips}${faltam}</div></details>` };
  }).sort((a, b) => b.n - a.n).map(x => x.html).join("");
  $("colBody").innerHTML = `<p class="help">${tr("colHelp")}</p><div class="ctot">${perg ? tr("colTot2", { a:fmtL(achadas), b:fmtL(perg) }) : ""}</div>${linhas || `<p class="help">${tr("colNone")}</p>`}<p class="help">${tr("nBank", { n:fmtL(DESC.length) })}</p>`;
  show("colP", true); $("colP").scrollTop = 0; $("colClose").focus({ preventScroll:true });
}
$("bStats").onclick = () => $("stats").classList.contains("hide") ? abreStats() : show("stats", false);
$("bCol").onclick = () => $("colP").classList.contains("hide") ? abreCol() : show("colP", false);
$("stClose").onclick = () => show("stats", false);
$("colClose").onclick = () => show("colP", false);
$("bSom").onclick = () => { CFG.som = !CFG.som; aplicaCfg(); if (CFG.som) { SOM.init(); setTimeout(SOM.clique, 60); } };
function legenda(){ $("legend").innerHTML = TIERS.map((T, k) => T.col === "rainbow" ? `<span class="lu"><b class="rainbow">${L10("tiers")[k]} +${T.pts}</b></span>` : `<span style="color:${T.col}">${L10("tiers")[k]} +${T.pts}</span>`).join("");
  $("bankline").textContent = BANCO_CARGA.pronto ? tr("nBank", { n:fmtL(pool().length) }) : tr("bancoVem"); }
function atualizaTitulo(){ if (mode === "title") legenda();
  const feito = DAY && DAY.done, meio = DAY && !DAY.done && (DAY.log.length > 0 || DAY.pend != null), s = seqAtual();
  $("bStart").textContent = feito ? tr("daySee") : meio ? tr("dayResume") : tr("daily");
  $("dayline").innerHTML = (feito ? tr("dayDone", { m:fmtL(DAY.score*M_PONTO), t:falta() }) : `${tr("dailyN", { n:DIA_N })} · ${tr("dayInfo", { q:N_DIA })}`) + (s ? ` · 🔥 ${s}` : "");
}

