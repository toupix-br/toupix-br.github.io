/* ----- 3A: menu ☰ ----- */
function menu(on){ show("menu", on); $("bMenu").setAttribute("aria-expanded", String(on)); if (on) { escondePaineis(); $("menuX").focus(); } }
$("bMenu").onclick = () => menu($("menu").classList.contains("hide"));
$("menuX").onclick = () => menu(false);
// escolheu um modo ou painel = o menu fecha (o som e o idioma não fecham, pra dar pra ajustar com ele aberto)
$("menu").addEventListener("click", e => { const b = e.target.closest("button"); if (b && b.id !== "bSom" && b.id !== "menuX") menu(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && !$("menu").classList.contains("hide")) menu(false); });
function oTela(r){
  if (!r || !r.game) return;
  const g = r.game, pl = r.players || {}, lv = r.live || {}, eu = ON.uid, ord = g.order.filter(u => pl[u]), n = Math.max(1, ord.length);
  const minha = g.turn === eu && g.phase === "go", inp = $("pIn"), nm = u => (pl[u] || {}).name || "?";
  const Q = getQ(g.q); $("qLabel").textContent = tr("oRound", { n:g.round }); $("qTag").textContent = Q ? etiqueta(Q) : ""; $("qText").textContent = Q ? qTxt(Q) : "?"; if (Q) nota(Q);
  show("qp", true); show("den", true); show("pbar", g.phase === "go"); show("oBoom", false);   // bote sem texto: só a naja avançando, a tela piscando e o som
  if (ON.rodada !== g.round) { ON.rodada = g.round; $("pMsg").textContent = ""; }
  $("pTurn").innerHTML = minha ? tr("oYou") : tr("oTurn", { a:esc(nm(g.turn)) });
  const naCena = (ON.cenaAte || 0) > performance.now(); inp.disabled = naCena; $("bPass").disabled = !minha || naCena;   // dá pra ir escrevendo fora da vez; enviar, só na vez
  if (ON.qAt !== g.q) { if (ON.qAt) inp.value = ""; }   // categoria nova = campo limpo
  { const vd = (g.cfg && g.cfg.vidas) || 0; show("bVida", minha && vd > 0 && ((g.bites || {})[eu] || 0) < vd); $("bVida").disabled = !minha; }   // só com vidas e se ainda tiver ❤
  if (minha && ON.vezAnt !== eu) { vib([70, 40, 70]);   // a naja chegou em você: o celular avisa
    if (inp.value.trim()) FB.update(oRef(`${ON.code}/live/${eu}`), { t:inp.value.slice(0, 40) }); }   // o que você escreveu antes aparece agora no seu balão
  ON.vezAnt = g.phase === "go" ? g.turn : null;
  if (!minha) { if (lv[eu] && lv[eu].t) FB.update(oRef(`${ON.code}/live/${eu}`), { t:"" }); }   // fora da vez ninguém vê o que você escreve
  else if (document.activeElement !== inp) inp.focus();
  $("pChips").innerHTML = (g.used || []).slice().reverse().map(u => { const T = TIERS[u.t], rb = T.col === "rainbow";
    return `<span class="pchip" style="${rb ? "border-color:#ffd257" : `color:${T.col};border-color:${T.col}`}"><span class="${rb ? "rainbow" : ""}">${esc(u.n)} · ${L10("tiers")[u.t]}</span></span>`; }).join("");
  // resposta conferida pelo juiz: passou (todo mundo vê) ou recusada (o balão fica laranja)
  const fb = g.fb;
  if (fb && fb.n !== ON.fbN) { ON.fbN = fb.n; const m = $("pMsg");
    if (fb.k === "ok") { m.className = "ok"; m.textContent = tr("passed", { name:fb.v }); burst(TIERS[fb.t].col, 14); SOM.passou(); if (fb.u === eu) inp.value = ""; }
    else if (fb.k === "vida") { m.className = ""; m.textContent = tr("usedLife", { a:nm(fb.u) }); burst("#ff5a36", 14); SOM.passou(); }
    else { ON.bad = fb.u; ON.badT = performance.now() + 900; setTimeout(() => ON && ON.room && mode === "online" && oTela(ON.room), 950);
      m.className = ""; m.textContent = fb.u !== eu ? "" : fb.k === "rep" ? tr("rep2", { name:fb.v }) : tr("wrong2", { v:fb.v });
      if (fb.u === eu) { SOM.erro(); vib(40); const b = $("pbar"); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); inp.select(); } } }
  if (ON.qAt !== g.q && g.q) vistasAnota(g.q);   // 24/11: este celular viu esta pergunta
  if (ON.qAt && ON.qAt !== g.q && g.phase === "go") { ON.catN = (ON.catN || 1) + 1; oCena(ON.catN, Q); }   // 24/11: cena "CATEGORIA N"
  if (ON.qAt !== g.q) { if (ON.qAt && ON.rodQ === g.round) { const m = $("pMsg"); m.textContent += (m.textContent ? " · " : "") + tr("newCat"); } ON.qAt = g.q; ON.rodQ = g.round; }   // trocou a categoria no meio da rodada
  // a roda: cada jogador é uma toupeira no seu montinho; VOCÊ sempre embaixo, na frente
  // meia-lua: VOCÊ embaixo, na frente; os outros num arco por cima, seguindo o sentido horário
  const base = Math.max(0, ord.indexOf(eu)), den = $("den"), m = Math.max(1, n - 1),
    ang = i => { const k = (i - base + n) % n; return k === 0 ? Math.PI/2 : Math.PI*.92 + (k - .5)/m*Math.PI*1.16; };
  MOLEIMG = MOLEIMG || SP.idle.toDataURL();
  den.querySelectorAll(".seat").forEach(x => x.remove());
  const vid = (g.cfg && g.cfg.vidas) || 0;
  ord.forEach((u, i) => { const a = ang(i), x = 50 + 44*Math.cos(a), y = 50 + 40*Math.sin(a), b = (g.bites || {})[u] || 0, fora = !!(g.out || {})[u];
    const cls = [Math.sin(a) < -.1 ? "up" : "", u === g.turn ? (g.phase === "bite" ? "on bit" : "on") : "", u === eu ? "me" : "", ON.bad === u && performance.now() < ON.badT ? "bad" : "", fora ? "out" : ""].join(" ");
    const txt = u === g.turn && lv[u] && lv[u].t !== VIDA_T ? lv[u].t || "" : "";
    den.insertAdjacentHTML("beforeend", `<div class="seat ${cls}" style="left:${x}%;top:${y}%"><div class="mnd"><img src="${MOLEIMG}" alt=""></div>` +
      `<div>${esc(nm(u))}${u === eu ? ` <small>· ${tr("you")}</small>` : ""}</div><div class="bal">${esc(txt)}</div>` +
      `<div class="bt">${fora ? tr("najaOut") : vid ? (b >= vid ? tr("fio") : "❤".repeat(vid - b)) : b ? tr(b === 1 ? "bite1" : "biteN", { n:b }) : ""}</div></div>`); });
  // a naja olha pra quem está com ela e cresce/agita conforme o relógio secreto avança
  const a = ang(Math.max(0, ord.indexOf(g.turn))), nj = $("najaC"), heat = g.heat || 0;
  nj.style.scale = Math.cos(a) < -.1 ? "-1 1" : "1 1"; nj.style.width = `calc(var(--ds, 300px) * ${(30 + heat*5) / 100})`;
  nj.style.transform = `rotate(${(4 + 9*Math.abs(Math.cos(a)) + heat*2).toFixed(1)}deg)`;   // aponta: inclina pro lado pra onde está olhando (o espelho já vira o lado)
  nj.style.top = `calc(var(--dh, 300px) * .015 - var(--ds, 300px) * ${(30 + heat*5) / 200})`;   // a base da naja fica sempre no meio do buraco (no PC e no celular)
  nj.style.setProperty("--spd", [1.1, .7, .4, .18][heat] + "s"); nj.classList.toggle("shk", g.phase === "go");
  const bk = g.round + "|" + g.bit + "|" + ((g.bites || {})[g.bit] || 0);   // 30/11: várias picadas na mesma categoria, cada uma anima
  if (g.phase === "bite" && ON.bitR !== bk) { ON.bitR = bk; const s = DEN ? DEN.s : 300;   // o bote
    const bw = DEN && DEN.w || s, bh = DEN && DEN.h || s;
    nj.style.translate = `${Math.round(Math.cos(a)*bw*.27)}px ${Math.round(Math.sin(a)*bh*.27)}px`; setTimeout(() => nj.style.translate = "0px 0px", 280);
    const f = $("flash"); f.classList.remove("go"); void f.offsetWidth; f.classList.add("go"); burst("#ff5a36", 40); inp.blur();
    SOM.bote(); if (!REDUZ) tremor = PX*4; vib(g.bit === eu ? [120, 60, 220] : 40); }
  layoutDen();
}
// quem está com a naja: o que digita aparece ao vivo pra todo mundo; ao enviar, o juiz confere
function oEnvia(){ if (!ON || !ON.room || !ON.room.game || ON.room.game.turn !== ON.uid) return;
  const v = $("pIn").value.trim(); if (v) FB.set(oRef(`${ON.code}/live/${ON.uid}`), { t:v.slice(0, 40), s:Date.now() }); }
$("pIn").addEventListener("input", () => { if (mode !== "online" || !ON || !ON.room || !ON.room.game || ON.room.game.turn !== ON.uid) return;
  clearTimeout(ON.ty); ON.ty = setTimeout(() => ON && FB.update(oRef(`${ON.code}/live/${ON.uid}`), { t:$("pIn").value.slice(0, 40) }), 90); });
$("oQuit").onclick = () => oSai(false);
$("bVida").onclick = () => { if (!ON || !ON.room || !ON.room.game || ON.room.game.turn !== ON.uid) return;
  $("pIn").value = ""; FB.set(oRef(`${ON.code}/live/${ON.uid}`), { t:VIDA_T, s:Date.now() }); };
$("oCreate").onclick = () => { const n = oNome(); if (n) oEntra(null, n, true); };
$("oJoinB").onclick = () => { const n = oNome(); if (!n) return; const c = $("oCode").value.trim().toUpperCase();
  if (!/^[A-Z]{4}$/.test(c)) return oSay("oSetupMsg", "oErrCode"); oEntra(c, n, false); };
["oName","oCode"].forEach(id => $(id).addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("oJoinB").click(); } }));
$("oLivesSel").onchange = e => { if (ON && oCfg().modo === "corrida") { oCfg().vidasM = +e.target.value; return oCfgMuda(); }   // Masmorra: vidas na config da partida (o meta só aceita 1 a 5)
  FB.update(oRef(ON.code + "/meta"), { lives:+e.target.value }); };
$("oTemaSel").onchange = e => { ON.tema = e.target.value; ON.saco = null; };   // tema novo = saco novo
$("oStartB").onclick = () => { const pl = ON.room.players || {}, ids = Object.keys(pl).sort((a, b) => pl[a].joined - pl[b].joined);
  if (ids.length < 2) return;
  const c = { ...oCfg(), vidas:+ON.room.meta.lives || 0, tema:ON.tema || "all" };
  if (c.modo === "corrida") return corridaComeca(ids, c);
  if (c.modo === "vel1" || c.modo === "vel2") return velComeca(ids, c);
  oMarca(ON.room.live); oRelogio(c.tempo);   // a naja começa com quem está do lado do líder, no sentido horário
  FB.update(oRef(ON.code), { "meta/state":"play", game:{ modo:"naja", cfg:c, order:ids, turn:ids[1], q:oSorteia(), round:1, phase:"go", heat:0, qStart:ids[1], voltas:0 } }); };
$("oLeaveB").onclick = () => oSai(false);
$("oCopyB").onclick = async () => { try { await navigator.clipboard.writeText($("oLink").value); } catch (e) { $("oLink").select(); }
  $("oCopyB").textContent = tr("oCopied"); setTimeout(() => $("oCopyB").textContent = tr("oCopy"), 1500); };

