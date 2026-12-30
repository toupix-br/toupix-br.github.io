/* ================= CONFIGURAÇÕES + TRADUÇÃO ================= */
function traduz(){
  document.documentElement.lang = CFG.lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-t]").forEach(el => el.innerHTML = tr(el.dataset.t));
  $("pNames").placeholder = tr("namesPh"); $("pIn").placeholder = tr("passPh"); $("oName").placeholder = tr("oNamePh"); $("oCode").placeholder = tr("oCodePh");
  $("ans").placeholder = tr("ph"); $("vTempo").textContent = CFG.tempo + " " + tr("seconds");
  if (mode !== "party" && mode !== "bitten" && curQ && !$("qp").classList.contains("hide")) { labelQ(); $("qText").textContent = qTxt(curQ); }
  if ((mode === "party" || mode === "bitten") && PT && PT.q) { $("qText").textContent = qTxt(PT.q); nota(PT.q); vez(mode === "bitten"); }
  if (mode === "card" && cardState) mostraCard(cardState.a, cardState.nova, cardState.picks);
  if (mode === "end") endGame();
  atualizaTitulo(); $("bHow").setAttribute("aria-label", tr("howT")); if (!$("howP").classList.contains("hide")) abreComo(); $("bSom").setAttribute("aria-label", tr("sound")); $("bStats").setAttribute("aria-label", tr("statsBtn")); $("bCol").setAttribute("aria-label", tr("colBtn"));
  if (!$("stats").classList.contains("hide")) abreStats();
  if (!$("colP").classList.contains("hide")) abreCol();
  if (!$("themes").classList.contains("hide")) abreTemas();
  if (mode === "tour") $("hDig").textContent = tr("tourLbl");
  if (mode === "online" && ON && ON.room) oTela(ON.room);
}
function aplicaCfg(){
  const b = document.body; b.style.setProperty("--fs", CFG.fs + "px");
  const auto = CFG.ff === "auto"; b.classList.toggle("lerfacil", CFG.ff !== "pixel");
  if (auto) { b.style.removeProperty("--qf"); b.style.removeProperty("--af"); }
  else { b.style.setProperty("--qf", CFG.ff === "pixel" ? "var(--display)" : CFG.ff); b.style.setProperty("--af", CFG.ff === "pixel" ? "var(--ui)" : CFG.ff); }
  b.classList.toggle("contraste", CFG.contr);
  $("cAcess").checked = CFG.acess; $("cFs").value = CFG.fs; $("vFs").textContent = CFG.fs + " px"; $("cFf").value = CFG.ff;
  $("cTempo").value = CFG.tempo; $("vTempo").textContent = CFG.tempo + " " + tr("seconds"); $("cContr").checked = CFG.contr; $("cLang").value = CFG.lang;
  $("bSom").textContent = (CFG.som ? "🔊 " : "🔇 ") + tr("sound").toUpperCase(); $("bSom").setAttribute("aria-pressed", String(!CFG.som));
  try { localStorage.setItem("digCfg2", JSON.stringify(CFG)); } catch (e) {}
}
$("cAcess").onchange = e => { CFG = { ...CFG, ...(e.target.checked ? ACESSIVEL : PADRAO) }; aplicaCfg(); };
$("cFs").oninput = e => { CFG.fs = +e.target.value; aplicaCfg(); };
$("cFf").onchange = e => { CFG.ff = e.target.value; aplicaCfg(); };
$("cTempo").oninput = e => { CFG.tempo = +e.target.value; aplicaCfg(); };
$("cContr").onchange = e => { CFG.contr = e.target.checked; aplicaCfg(); };
$("cReset").onclick = () => { CFG = { ...CFG, ...PADRAO }; aplicaCfg(); };
$("cLang").onchange = e => { CFG.lang = e.target.value; CFG.langMan = true; aplicaCfg(); traduz(); };
$("bCfg").onclick = () => { const abrir = $("cfg").classList.contains("hide"); escondePaineis(); show("cfg", abrir); };
$("cClose").onclick = () => show("cfg", false);
aplicaCfg(); traduz();

// o navegador só deixa tocar som depois que a pessoa mexe na página
["pointerdown", "keydown"].forEach(ev => addEventListener(ev, () => SOM.init(), true));
addEventListener("keydown", e => {
  const digitando = /INPUT|SELECT|TEXTAREA/.test((document.activeElement || {}).tagName || "");
  if (e.key === "Escape") { if (!$("themes").classList.contains("hide")) $("thBack").click(); else escondePaineis(); }
  // 29/12: a tecla M só liga/desliga o som na tela inicial (js/som-painel.js); antes valia em qualquer tela e deixava o jogo mudo sem aviso
  if (!digitando && (e.key === "m" || e.key === "M") && (typeof SOM_ATALHO_OK !== "function" || SOM_ATALHO_OK())) $("bSom").click();
});
addEventListener("resize", resize);
resize(); camD = titleCam(); requestAnimationFrame(frame);
// link de convite (?sala=ABCD): já abre a festa com o código preenchido
{ const c = new URLSearchParams(location.search).get("sala"); if (c && /^[A-Za-z]{4}$/.test(c)) { $("oCode").value = c.toUpperCase(); onlineSetup(); } }
// primeira visita: quem explica o jogo é a cavada guiada (js/primeira-cavada.js)
setTimeout(pegaSample, 0);   // no claude.ai: já deixa o juiz (Claude) pronto pra conferir respostas fora da lista
