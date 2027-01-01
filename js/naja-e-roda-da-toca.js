/* ================= A NAJA (preto e amarelo, de lado, olhando pra direita) ================= */
function Spr(w, hh){ return { w, h:hh, p:new Array(w*hh).fill(null) }; }
function sSet(s, x, y, c){ if (s.hd) s.hd.push(["S", x, y, c]); x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < s.w && y < s.h) s.p[y*s.w + x] = c; }
function sGet(s, x, y){ return (x < 0 || y < 0 || x >= s.w || y >= s.h) ? null : s.p[y*s.w + x]; }
function sEll(s, cx, cy, rx, ry, pal){ for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) { const dx = (x + .5 - cx)/rx, dy = (y + .5 - cy)/ry;
  if (dx*dx + dy*dy > 1) continue; const t = dx*.6 + dy*.8; sSet(s, x, y, t < -.42 ? pal[1] : t > .42 ? pal[2] : pal[0]); } }
function sOutline(s, c){ const add = []; for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++)
  if (!sGet(s, x, y) && (sGet(s, x-1, y) || sGet(s, x+1, y) || sGet(s, x, y-1) || sGet(s, x, y+1))) add.push([x, y]); add.forEach(([x, y]) => sSet(s, x, y, c)); }
function sPaint(c, s, k){ c.width = s.w*k; c.height = s.h*k; const g = c.getContext("2d"); g.clearRect(0, 0, c.width, c.height);
  s.p.forEach((col, i) => { if (col) { g.fillStyle = col; g.fillRect((i % s.w)*k, Math.floor(i / s.w)*k, k, k); } }); }
function bez(p0, p1, p2, p3, t){ const u = 1 - t; return [u*u*u*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t*t*t*p3[0], u*u*u*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t*t*t*p3[1]]; }
function naja(){
  const BODY = ["#25262c","#454852","#101014"], BELLY = ["#f2c230","#ffe27a","#b88a12"], s = Spr(32, 32);
  sEll(s,14,28.6,12.5,3.4,BODY); sEll(s,13,25.8,8.5,2.6,BODY); for (let x = 4; x <= 25; x += 3) sSet(s,x,27,BELLY[2]);
  sEll(s,14.5,12,4.6,7.6,BODY); [[11,8],[11,11],[11,14],[12,17]].forEach(([x, y]) => sSet(s,x,y,BELLY[0]));
  const P0 = [[18,25],[3,21],[25,15],[18,8]], pts = []; for (let t = 0; t <= 1; t += .01) pts.push([...bez(...P0, t), t]);
  pts.forEach(([x, y, t]) => { const r = 3.2 - t*.9; sEll(s,x,y,r,r,BODY); });
  pts.forEach(([x, y, t], i) => { const r = 3.2 - t*.9, a = pts[Math.max(0, i-1)], b = pts[Math.min(pts.length-1, i+1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const L = Math.hypot(nx, ny) || 1; nx /= L; ny /= L; if (nx < 0) { nx = -nx; ny = -ny; }
    const cx = x + nx*r*.5, cy = y + ny*r*.5, rr = r*.55;
    for (let yy = Math.floor(cy - rr); yy <= Math.ceil(cy + rr); yy++) for (let xx = Math.floor(cx - rr); xx <= Math.ceil(cx + rr); xx++)
      if ((xx + .5 - cx)**2 + (yy + .5 - cy)**2 <= rr*rr) sSet(s, xx, yy, yy % 2 ? BELLY[0] : BELLY[2]); });
  sEll(s,20.5,6.4,4.8,2.7,BODY); sEll(s,21,8,3.6,1.1,BELLY);
  sSet(s,22,5,"#ff3b30"); sSet(s,21,4,BODY[2]); sSet(s,22,4,BODY[2]); sSet(s,24,6,BODY[2]);
  [[26,7],[27,7],[28,6],[28,8]].forEach(([x, y]) => sSet(s,x,y,"#e0332a"));
  sOutline(s, "#050505"); return s;
}
sPaint($("najaC"), naja(), 4);

/* ================= RODA DA TOCA (offline, um aparelho só) ================= */
const PARTY_D = 2400;   // a toca da naja fica nas cavernas escuras
let PT = null, deep = false, moleGone = false, DEN = null, lastSpd = "";
const esc = s => s.replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
// igual às regras do solo, mas também diz se a resposta já foi dita nesta rodada
function confere(input, q, usadas){
  if (!normKey(input)) return { tipo:"vazio" };
  const r = acha(input, q) || raraOk(input, q); if (!r) return { tipo:"erro" };
  return usadas.has(r) ? { tipo:"rep", r } : { tipo:"ok", r };
}
function partySetup(){
  ["title","titleBtns","pEnd","pbar","qp","den","oSetup"].forEach(id => show(id, false));
  $("pSetupMsg").textContent = ""; show("pSetup", true); $("pNames").focus();
}
$("bParty").onclick = partySetup;
$("pCancel").onclick = () => { show("pSetup", false);
  if (deep) { show("qp", true); show("den", true); show("pEnd", true); } else { show("title", true); show("titleBtns", true); } };
$("pSetup").onsubmit = e => {
  e.preventDefault();
  const nomes = $("pNames").value.split(",").map(s => s.trim().slice(0, 15)).filter(Boolean);
  if (nomes.length < 2 || nomes.length > 8) { $("pSetupMsg").textContent = tr("namesErr"); return; }
  // quem inicia = 1º nome; a naja começa com o próximo no sentido horário
  PT = { nomes, botes:nomes.map(() => 0), primeiro:1 % nomes.length, rodadas:0, saco:[], ativo:false };
  show("pSetup", false); show("tools", false); show("cfg", false); document.body.classList.add("party");
  if (deep) return rodada();
  started = true; mode = "dive"; hopV = -320;
  tween(PARTY_D, 2.8, () => { deep = true; moleGone = true; burst("#a06b3c", 30); rodada(); });   // a toupeira chega na toca e se esconde
};
function rodada(){
  if (!PT.saco.length) PT.saco = misturaFamilias(pool().filter(d => d.fam !== "palavras" || d.pad.lang === CFG.lang)); PT.q = getQ(PT.saco.pop()); PT.ch = 0; PT.usadas = new Set(); PT.ativo = true; PT.t = 0; PT.dur = 20 + Math.random()*25;   // 20 a 45 s, ninguém vê
  PT.vez = PT.prox != null ? PT.prox : PT.primeiro; PT.prox = null; PT.marca = null; PT.rodadas++; mode = "party";   // depois do bote, começa no vizinho de quem foi picado
  $("qLabel").textContent = tr("round", { n:PT.rodadas }); $("qTag").textContent = etiqueta(PT.q); $("qText").textContent = qTxt(PT.q); nota(PT.q);
  show("qp", true); show("pEnd", false); show("pbar", true); show("den", true);
  $("pChips").innerHTML = ""; $("pMsg").textContent = ""; $("pIn").value = ""; $("pIn").disabled = false;
  $("najaC").classList.add("shk"); vez(); layoutDen(); $("pIn").focus();
  if (PT.rodadas > 1) { PT.ativo = false; cenaLocal(PT.rodadas, PT.q, () => { PT.ativo = true; $("pIn").focus(); }); }   // 30/11: categoria nova = a mesma cena do online (o pavio só corre depois)
}
// 30/11 (pedido dele): na Naja Party do mesmo celular, a troca de categoria também ganha a cena "CATEGORIA N" com a pergunta se escrevendo
function cenaLocal(n, Q, fim){
  const c = $("cena"), qe = c.querySelector(".cenaQ"), txt = Q ? qTxt(Q) : "", id = (cenaLocal.id || 0) + 1; cenaLocal.id = id;
  const vivo = () => cenaLocal.id === id && mode === "party";
  c.querySelector(".cenaN").textContent = tr("catN", { n }); qe.textContent = ""; c.classList.remove("vai", "sai"); show("cena", true); void c.offsetWidth; c.classList.add("vai");
  try { SOM.conta(false); } catch (e) {}
  if (REDUZ) qe.textContent = txt;
  else { const passo = Math.max(16, Math.min(55, 1150 / Math.max(1, txt.length))); let i = 0;
    const escreve = () => { if (!vivo()) return; i++; qe.textContent = txt.slice(0, i); if (i < txt.length) setTimeout(escreve, passo); };
    setTimeout(escreve, 480); }
  setTimeout(() => { if (vivo()) c.classList.add("sai"); }, CENA_MS - 300);
  setTimeout(() => { show("cena", false); c.classList.remove("vai", "sai"); if (!vivo()) return; try { SOM.conta(true); } catch (e) {} fim(); }, CENA_MS);
}
function vez(bit){
  const n = PT.nomes.length, den = $("den");
  $("pTurn").innerHTML = PT.ativo ? tr("turn", { a:esc(PT.nomes[PT.vez]), b:esc(PT.nomes[(PT.vez + 1) % n]) }) : "";
  den.querySelectorAll(".seat").forEach(x => x.remove());
  PT.nomes.forEach((nm, i) => { const a = -Math.PI/2 + i*2*Math.PI/n, x = 50 + 41*Math.cos(a), y = 50 + 41*Math.sin(a);
    const cls = i === PT.vez ? (bit ? "on bit" : "on") : (PT.ativo && i === (PT.vez + 1) % n ? "next" : "");
    const b = PT.botes[i] ? tr(PT.botes[i] === 1 ? "bite1" : "biteN", { n:PT.botes[i] }) : "";
    den.insertAdjacentHTML("beforeend", `<div class="seat ${cls}" style="left:${x}%;top:${y}%"><div class="av">${esc([...nm][0].toUpperCase())}</div><div>${esc(nm)}</div><div class="bt">${b}</div></div>`); });
  const a = -Math.PI/2 + PT.vez*2*Math.PI/n; $("najaC").style.scale = Math.cos(a) < -.1 ? "-1 1" : "1 1";   // a naja olha pra quem está com a vez
}
// a toca fica entre a pergunta e o campo de resposta; a câmera centraliza a luz da lanterna nela
function layoutDen(){
  const den = $("den"); if (den.classList.contains("hide")) return;
  const top = ($("qp").classList.contains("hide") ? 80 : $("qp").getBoundingClientRect().bottom) + 24;
  const bot = ($("pbar").classList.contains("hide") ? H - 170 : $("pbar").getBoundingClientRect().top) - 24;
  if (mode === "online") {   // Naja Party: roda OVAL que aproveita a largura; as toupeiras de cima e de baixo não encostam na pergunta nem no campo
    const se = den.querySelector(".seat"), meia = se ? se.offsetHeight/2 : 58, T = top - 14, Bt = bot + 14;
    const h = Math.round(Math.max(140, (Bt - T - 2*meia) / .8)), w = Math.round(Math.max(Math.min(W - 40, 260), Math.min(W - 120, h*1.8, 820))), cy = Math.round((T + Bt)/2);
    if (DEN && DEN.w === w && DEN.h === h && DEN.cy === cy) return;
    DEN = { s:Math.min(w, h), w, h, cy }; den.style.width = w + "px"; den.style.height = h + "px"; den.style.left = Math.round((W - w)/2) + "px"; den.style.top = (cy - h/2) + "px";
    den.style.setProperty("--ds", Math.round(Math.min(w, h*.8)) + "px"); den.style.setProperty("--dh", h + "px");
    if (!$("toca").classList.contains("hide")) { clearTimeout(tocaTO); tocaTO = setTimeout(drawToca, 60); }   // a arena da toca acompanha a roda
    return; }   // naja um pouco menor que a roda, pra não cobrir a toupeira de baixo
  const s = Math.round(Math.max(200, Math.min(W - 80, bot - top, 460))), cy = Math.round((top + bot)/2);
  if (DEN && DEN.s === s && DEN.cy === cy && !DEN.w) return;
  DEN = { s, cy }; den.style.width = den.style.height = s + "px"; den.style.left = Math.round((W - s)/2) + "px"; den.style.top = (cy - s/2) + "px";
}
$("pbar").addEventListener("submit", e => {
  e.preventDefault(); if (mode === "online") return oEnvia();
  if (mode !== "party" || !PT.ativo) return;
  const v = $("pIn").value, r = confere(v, PT.q, PT.usadas), m = $("pMsg");
  if (r.tipo === "vazio") return;
  if (r.tipo === "ok") {
    PT.usadas.add(r.r); guardaCol(PT.q.id, r.r); SOM.passou(); vib(15); const T = TIERS[r.r.tier], rb = T.col === "rainbow";
    $("pChips").insertAdjacentHTML("afterbegin", `<span class="pchip" style="${rb ? "border-color:#ffd257" : `color:${T.col};border-color:${T.col}`}"><span class="${rb ? "rainbow" : ""}">${esc(aTxt(r.r))} · ${L10("tiers")[r.r.tier]}</span></span>`);
    m.className = "ok"; m.textContent = tr("passed", { name:aTxt(r.r) }); burst(T.col, 14);
    PT.vez = (PT.vez + 1) % PT.nomes.length; $("pIn").value = "";
    if (PT.marca != null && PT.vez === PT.marca) { PT.prox = PT.vez; PT.ativo = false; setTimeout(rodada, 700); return; }   // 30/11: ia voltar em quem perdeu vida primeiro = categoria nova
    vez();
  } else {
    if (r.tipo !== "rep") anotaRecusa(PT.q, v);
    m.className = ""; m.textContent = r.tipo === "rep" ? tr("rep2", { name:aTxt(r.r) }) : tr("wrong2", { v }); SOM.erro(); vib(40);
    const b = $("pbar"); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); $("pIn").select();
  }
  $("pIn").focus();
});
function bite(){
  PT.ativo = false; mode = "bitten"; PT.botes[PT.vez]++; PT.prox = (PT.vez + 1) % PT.nomes.length;
  const nj = $("najaC"), n = PT.nomes.length, a = -Math.PI/2 + PT.vez*2*Math.PI/n, s = DEN ? DEN.s : 300;
  nj.classList.remove("shk"); nj.style.translate = `${Math.round(Math.cos(a)*s*.27)}px ${Math.round(Math.sin(a)*s*.27)}px`;   // o bote: avança em quem está com a vez
  setTimeout(() => nj.style.translate = "0px 0px", 280);
  const f = $("flash"); f.classList.remove("go"); void f.offsetWidth; f.classList.add("go");
  burst("#ff5a36", 40); SOM.bote(); vib([120, 60, 220]); if (!REDUZ) tremor = PX*4; vez(true); $("pIn").blur(); show("pbar", false);
  $("pBoom").textContent = tr("bite", { a:PT.nomes[PT.vez].toUpperCase() }); show("pEnd", true); $("pAgain").focus();
}
// 30/11 (pedido dele): depois da picada a MESMA pergunta segue com o próximo; muda a categoria só antes de voltar em quem foi picado primeiro
function continuaBote(){
  if (PT.marca == null) PT.marca = PT.vez;
  if (PT.prox === PT.marca) return rodada();
  PT.vez = PT.prox; PT.prox = null; PT.ativo = true; PT.t = 0; PT.dur = 20 + Math.random()*25; mode = "party";
  show("pEnd", false); show("pbar", true); $("pMsg").textContent = ""; $("pIn").value = ""; $("pIn").disabled = false;
  $("najaC").classList.add("shk"); vez(); layoutDen(); $("pIn").focus();
}
$("pAgain").onclick = continuaBote;
$("pReset").onclick = () => { $("pNames").value = PT.nomes.join(", "); partySetup(); };
$("pUp").onclick = () => location.reload();

/* ================= NAJA PARTY (online, cada um no seu celular) ================= */
// o Firebase só leva os recados entre os celulares: rooms/CÓDIGO/meta (líder, estado, vidas), players/ID (nome),
// live/ID (o que a pessoa está digitando) e game (a partida; só o líder escreve).
// o celular do LÍDER é o juiz: guarda o relógio secreto do bote e confere as respostas.
let ON = null, MOLEIMG = null;
function onlineSetup(){
  ["title","titleBtns","pSetup","pEnd","pbar","qp","den","oBoom","oQuit","toca","menu"].forEach(id => show(id, false));
  document.body.classList.remove("party", "toca"); show("oSetup", true); $("oName").focus();
}
$("bOnline").onclick = () => { oSay("oSetupMsg"); onlineSetup(); };
$("oCancel").onclick = () => { if (deep) return location.reload(); show("oSetup", false); show("title", true); show("titleBtns", true); };
const LETRAS = "ABCDEFGHJKLMNPQRSTUVWXYZ";   // sem I e O pra não confundir com 1 e 0
const oSay = (id, k, v) => { $(id).textContent = k ? tr(k, v) : ""; };
const oRef = p => FB.ref(`rooms/${p}`);
function oNome(){ const n = $("oName").value.trim().slice(0, 15); if (!n) { oSay("oSetupMsg", "oErrName"); return null; } return n; }
const SALA_MAX = 20;   // 16/12 (pedido do quito): até 20 pessoas por sala (antes 8)
async function oEntra(code, name, criar){
  if (!window.FB) return oSay("oSetupMsg", "oErrNet");
  oSay("oSetupMsg", "oConnecting");
  try {
    const uid = await FB.login();
    if (criar) {
      for (let i = 0; i < 6; i++) { code = Array.from({ length:4 }, () => LETRAS[Math.random()*LETRAS.length | 0]).join(""); if (!(await FB.get(oRef(code + "/meta"))).exists()) break; }
      await FB.set(oRef(code + "/meta"), { host:uid, state:"lobby", lives:3, created:Date.now() });
      // o líder fechou a aba: a sala NÃO fecha; o jogador mais antigo vira líder (oAssume)
    } else {
      const s = await FB.get(oRef(code)); if (!s.exists() || !s.child("meta").exists()) return oSay("oSetupMsg", "oErrCode");
      const pl = s.child("players").val() || {}; if (!pl[uid] && Object.keys(pl).length >= (typeof SALA_LIMITE === "function" ? SALA_LIMITE(s) : SALA_MAX)) return oSay("oSetupMsg", "oErrFull");   // 29/12: o líder pode fechar a sala em menos de 20 (js/sala-lugares.js)
    }
    const eu = oRef(`${code}/players/${uid}`);
    await FB.set(eu, { name, joined:Date.now() }); FB.onDisconnect(eu).remove();   // fechou a aba = sai da sala
    const lv = oRef(`${code}/live/${uid}`); await FB.set(lv, { t:"", s:0 }); FB.onDisconnect(lv).remove();
    { const vs = vistasLe().slice(-VISTAS_SOBE).join(","); if (vs) FB.update(eu, { vistas:vs }).catch(() => {}); }   // 24/11: as perguntas que este celular já viu vão pra sala
    ON = { code, uid, host:null, seen:{} };
    ON.vigia = setInterval(oVigia, 2000);   // confere se o líder ainda está vivo (sumiu = outro assume)
    history.replaceState(null, "", "?sala=" + code);
    oSay("oSetupMsg"); ["oSetup","tools","title","titleBtns"].forEach(id => show(id, false)); show("oLobby", true);
    $("oCodeBig").textContent = code; $("oLink").value = location.origin + location.pathname + "?sala=" + code;
    ON.off = FB.onValue(oRef(code), snap => oDesenha(snap.val()));
  } catch (e) { console.error("[online]", e); oSay("oSetupMsg", "oErrNet"); }
}
function oDesenha(r){
  if (!ON) return;
  if (!r || !r.meta) return oSai(true);
  const antes = ON.host;
  ON.room = r; ON.host = r.meta.host; const pl = r.players || {}, lider = ON.host === ON.uid;
  // 24/12: o "!lider" é importante. Quem acabou de assumir ainda vê o sinal velho do líder que sumiu; sem ele, caía aqui, não virava juiz e a partida congelava pra todo mundo
  if (!lider && ON.host && pl[ON.uid] && (!pl[ON.host] || oLiderParado(r))) oAssume(pl, ON.host);   // o líder saiu ou parou de dar sinal: o mais antigo assume
  else if (lider && antes !== ON.uid && r.meta.state === "play" && r.game) oViraJuiz(r.game);   // acabei de virar líder no meio da partida (ou sou o líder e recarreguei a página)
  const fim = r.meta.state === "play" && r.game && r.game.phase === "fim";
  if (!fim) ON.fimSaiu = false;   // partida nova (ou sala no lobby): a próxima tela final volta a aparecer
  if (r.meta.state === "play" && r.game && r.game.order && !(fim && ON.fimSaiu)) return oPartida(r);
  if (ON.jogo) oLimpaCena();
  show("oFim", false); show("oLobby", true);
  const ids = Object.keys(pl).sort((a, b) => pl[a].joined - pl[b].joined);
  $("oList").innerHTML = ids.map(id => `<li>${esc(pl[id].name)}${id === ON.host ? ` <b>★ ${tr("oLeader")}</b>` : ""}${id === ON.uid ? " ←" : ""}</li>`).join("");
  $("oLivesSel").value = r.meta.lives; $("oLivesSel").disabled = !lider; show("oStartB", lider);
  show("oTemaL", lider);   // o tema fica só no celular do líder (é ele quem sorteia as perguntas)
  const ts = $("oTemaSel"); if (lider && ts.dataset.lang !== CFG.lang) { ts.dataset.lang = CFG.lang;
    ts.innerHTML = O_TEMAS.map(t => `<option value="${t}">${t === "all" ? tr("th_all") : (ICONE[t] || "") + " " + tr("th_" + t)}</option>`).join(""); ts.value = ON.tema || "all"; }
  $("oStartB").disabled = ids.length < 2;
  $("oMsg").textContent = lider ? (ids.length < 2 ? tr("oNeed2") : "") : tr("oWait", { a:pl[ON.host] ? pl[ON.host].name : "?" });
  oLobbyModo(r, lider);
}
// troca de líder: quem entrou primeiro entre os que ficaram se coloca como líder (as regras do Firebase só deixam se o líder antigo saiu)
// o líder grava game/hb (sinal de vida) a cada 3 s durante a partida; 12 s sem sinal = sumiu (recarregou a página, celular trancou, caiu a internet)
const oLiderParado = r => !!(r && r.meta && r.meta.state === "play" && r.game && r.game.hb && r.game.phase !== "fim" && FB.now() - r.game.hb > 12000);
function oVigia(){ if (!ON || !ON.room || !ON.room.meta || ON.host === ON.uid) return; const pl = ON.room.players || {}; if (pl[ON.uid] && (!pl[ON.host] || oLiderParado(ON.room))) oAssume(pl, ON.host); }
function oAssume(pl, velho){
  const ids = Object.keys(pl).filter(u => u !== velho).sort((a, b) => pl[a].joined - pl[b].joined);
  if (ids[0] !== ON.uid || ON.assumindo || (ON.tentouT && performance.now() - ON.tentouT < 8000)) return; ON.assumindo = true; ON.tentouT = performance.now();
  FB.set(oRef(ON.code + "/meta/host"), ON.uid).then(() => { ON && (ON.tentouT = 0); }).catch(() => {}).finally(() => { if (ON) ON.assumindo = false; });   // recusado = o Firebase ainda vê o líder (tenta de novo em 8 s)
}
// o novo líder vira o juiz: liga o relógio do bote; se o líder caiu no meio de um bote, começa a rodada nova
function oViraJuiz(g){ oMarca(ON.room.live); if (g.phase === "bite") { ON.biting = true; setTimeout(() => oDepoisBote(g.bit), 2500); } else oRelogio(); }
async function oSai(fechou){
  if (ON && ON.solo) return soSai();   // Masmorra sozinho (js/masmorra-so.js)
  if (!ON) return; if (ON.jogo) oLimpaCena(false); show("bVida", false); show("oFim", false); show("vRes", false);   // o ranking final fica na tela depois da partida (ON.jogo já é false): fecha sempre
  // started = false: a partida online marcou "começou"; sem desmarcar, a Cavada não começa depois de sair
  const o = ON; ON = null; started = false; if (o.off) o.off(); if (o.tick) clearInterval(o.tick); if (o.vigia) clearInterval(o.vigia);
  try { await FB.remove(oRef(`${o.code}/players/${o.uid}`)); await FB.remove(oRef(`${o.code}/live/${o.uid}`));
    const sobra = Object.keys(((o.room || {}).players) || {}).filter(u => u !== o.uid).length;
    if (!fechou && o.host === o.uid && !sobra) await FB.update(oRef(o.code), { meta:null, game:null }); } catch (e) {}   // líder sozinho saiu = apaga a sala
  history.replaceState(null, "", location.pathname);
  if (mode === "online") mode = deep ? "wait" : "title";
  show("oLobby", false); onlineSetup(); show("tools", true); oSay("oSetupMsg", fechou ? "oClosed" : null);
}

/* ----- a partida ----- */
const oGame = () => oRef(ON.code + "/game");
// guarda o último envio de cada um, pra não julgar resposta velha
function oMarca(live){ ON.seen = {}; Object.entries(live || {}).forEach(([u, v]) => ON.seen[u] = v.s || 0); }
// relógio do bote (fica no celular do líder): cada VEZ tem VEZ_S segundos; passou a naja = o relógio volta cheio pro próximo.
// resposta errada tira ERRO_S segundos a mais (castigo pra quem chuta)
const VEZ_S = 25, ERRO_S = 3;
// a pergunta viaja pelo banco como CÓDIGO (ex.: fronteira_afg), então todo celular vê a mesma
// só o líder sorteia: tira de um "saco" (não repete pergunta na partida) e pula pergunta com menos de MIN_RESP respostas,
// senão as respostas acabam com 6-8 jogadores
// perguntas que ESTE celular já viu na Naja Party (de um dia pro outro), da mais antiga pra mais nova
const VISTAS_K = "digNajaVistas", VISTAS_MAX = 900, VISTAS_SOBE = 400;
function vistasLe(){ try { const v = JSON.parse(localStorage.getItem(VISTAS_K) || localStorage.getItem("digNajaUsou") || "[]"); return Array.isArray(v) ? v.filter(x => typeof x === "string" && /^[\w-]{1,40}$/.test(x)) : []; } catch (e) { return []; } }
function vistasAnota(id){ if (!id) return; const v = vistasLe().filter(x => x !== id); v.push(id); try { localStorage.setItem(VISTAS_K, JSON.stringify(v.slice(-VISTAS_MAX))); } catch (e) {} }
const MIN_RESP = 20, O_TEMAS = ["all","geek","cultura","bichos","geo","ciencia","comida","coisas","esporte","brasil"];   // 30/11b: esporte voltou (o lote novo tem 12 perguntas de esporte)   // 25/11: + coisas. "esporte" volta quando o lote de esporte entrar (hoje só 7 perguntas)
function oSorteia(){
  const tema = ON.tema || "all", fonte0 = () => pool().filter(d => (d.fam !== "palavras" || d.pad.lang === CFG.lang) && (tema === "all" || d.tags.includes(tema))),
    fonte = () => { const f = fonte0(), sem = f.filter(d => !/_\dl_/.test(d.id)); return sem.length >= 30 ? sem : f; };
  // 24/11: cada celular lembra as perguntas que viu (vistasLe) e manda pra sala ao entrar (players/ID/vistas).
  // O líder junta tudo: primeiro as que NINGUÉM da sala viu; acabaram = volta pela que saiu HÁ MAIS TEMPO pra todo mundo.
  ON.usou = ON.usou || new Set();   // nesta partida nunca repete
  const idade = new Map(), listas = [vistasLe()];   // idade = quantas perguntas atrás a pessoa viu (0 = a última); vale a mais recente entre todos
  Object.values((ON.room && ON.room.players) || {}).forEach(pl => { if (pl && typeof pl.vistas === "string") listas.push(pl.vistas.split(",")); });
  listas.forEach(l => l.forEach((id, i) => { const a = l.length - 1 - i; if (!idade.has(id) || a < idade.get(id)) idade.set(id, a); }));
  const serve = d => !ON.usou.has(d.id) && (getQ(d.id) || { lista:[] }).lista.length >= MIN_RESP;
  for (let k = 0; k < 3000; k++) {
    if (!ON.saco || !ON.saco.length) { const f = fonte().filter(serve), novas = f.filter(d => !idade.has(d.id));
      if (novas.length >= 8) ON.saco = misturaFamilias(novas);
      else { const velhas = f.filter(d => idade.has(d.id)).sort((x, y) => idade.get(y.id) - idade.get(x.id));   // a mais antiga primeiro
        ON.saco = [...velhas.slice(0, Math.max(8, Math.ceil(velhas.length * .3))).map(d => d.id).reverse(), ...embaralha(novas.map(d => d.id))]; if (!ON.saco.length) ON.saco = misturaFamilias(fonte()); } }   // tira do fim: primeiro as novas, depois a mais antiga
    const id = ON.saco.pop(), Q = getQ(id); if (Q && Q.lista.length >= MIN_RESP && !ON.usou.has(id)) { ON.usou.add(id); return id; } }
  const p = fonte(); return p[Math.random()*p.length | 0].id; }
function oRelogio(seg){ const g = ON.room && ON.room.game; ON.t0 = performance.now(); ON.dur = (seg || (g && g.cfg && g.cfg.tempo) || VEZ_S)*1000; ON.biting = false; oGarante(); }
// o juiz (celular do líder) confere tudo a cada 250 ms, em qualquer modo
function oGarante(){ if (!ON.tick) ON.tick = setInterval(oTickGeral, 250); }
function oTickGeral(){ const g = ON && ON.room && ON.room.game; if (!g || ON.host !== ON.uid || ON.room.meta.state !== "play" || g.phase === "fim") return;
  if (!ON.hbT || performance.now() - ON.hbT > 3000) { ON.hbT = performance.now(); FB.update(oGame(), { hb:FB.now() }).catch(() => {}); }   // sinal de vida do líder
  if (g.modo === "corrida") return corridaTick(g); if (g.modo === "vel1" || g.modo === "vel2") return velTick(g); oTick(); }
const najaVivos = g => g.order.filter(u => (ON.room.players || {})[u] && !(g.out || {})[u]);
// próximo da roda no sentido horário que ainda está na sala
function oProx(g, from){ const o = g.order, pl = ON.room.players || {}, i = o.indexOf(from);
  for (let k = 1; k <= o.length; k++) { const u = o[(i + k) % o.length]; if (pl[u] && !(g.out || {})[u]) return u; } return from; }
function oTick(){
  if (!ON || ON.host !== ON.uid || !ON.room || !ON.room.game || ON.biting || ON.julgando) return;   // conferindo na Wikipédia: o relógio espera
  const g = ON.room.game, pl = ON.room.players || {};
  if (g.phase !== "go") return;
  if (g.order.length > 1 && najaVivos(g).length <= 1) return FB.update(oGame(), { phase:"fim", vence:najaVivos(g)[0] || null });   // sobrou um: venceu
  if (!pl[g.turn]) { oRelogio(); return FB.update(oGame(), { turn:oProx(g, g.turn), heat:0 }); }   // quem estava com a naja saiu
  const f = (performance.now() - ON.t0) / ON.dur;
  if (f >= 1) { ON.biting = true; const quem = g.turn, nb = ((g.bites || {})[quem] || 0) + 1, vid = (g.cfg && g.cfg.vidas) || 0;   // BOTE
    const sai = vid > 0 && nb >= vid;   // levou todos os botes que valiam = está fora
    FB.update(oGame(), { phase:"bite", bit:quem, ["bites/" + quem]:nb, ...(sai ? { ["out/" + quem]:true } : {}) });
    return setTimeout(() => oDepoisBote(quem), 4200); }
  const heat = Math.max(0, Math.min(3, f*4 | 0)); if (heat !== (g.heat || 0)) FB.update(oGame(), { heat });   // a naja fica mais agitada
}
// rodada nova: categoria nova e a naja começa com o VIZINHO de quem tomou o bote (pra não punir a mesma pessoa de cara)
// 24/11: cena de CATEGORIA NOVA (todo celular mostra; o relógio do líder espera CENA_MS)
const CENA_MS = 2600;
function oCena(n, Q){
  const c = $("cena"), qe = c.querySelector(".cenaQ"), txt = Q ? qTxt(Q) : "", id = (ON.cenaId || 0) + 1; ON.cenaId = id; ON.cenaAte = performance.now() + CENA_MS;
  c.querySelector(".cenaN").textContent = tr("catN", { n }); qe.textContent = ""; c.classList.remove("vai", "sai"); show("cena", true); void c.offsetWidth; c.classList.add("vai");
  try { SOM.conta(false); } catch (e) {}
  if (REDUZ) qe.textContent = txt;
  else { const passo = Math.max(16, Math.min(55, 1150 / Math.max(1, txt.length))); let i = 0;   // a pergunta se escreve letra por letra
    const escreve = () => { if (!ON || ON.cenaId !== id) return; i++; qe.textContent = txt.slice(0, i); if (i < txt.length) setTimeout(escreve, passo); };
    setTimeout(escreve, 480); }
  setTimeout(() => { if (ON && ON.cenaId === id) c.classList.add("sai"); }, CENA_MS - 300);
  setTimeout(() => { if (!ON || ON.cenaId !== id) return; show("cena", false); c.classList.remove("vai", "sai"); ON.cenaAte = 0;
    try { SOM.conta(true); } catch (e) {} if (ON.room && mode === "online") oTela(ON.room); }, CENA_MS);
}
function oRodada(quem){
  if (!ON || ON.host !== ON.uid || !ON.room || !ON.room.game) return;
  const g = ON.room.game, vivos = najaVivos(g);
  if (g.order.length > 1 && vivos.length <= 1) return FB.update(oGame(), { phase:"fim", vence:vivos[0] || null });
  quem = oProx(g, quem);
  oMarca(ON.room.live); oRelogio(); ON.t0 += CENA_MS;   // o relógio só começa depois da cena de categoria nova
  FB.update(oGame(), { turn:quem, q:oSorteia(), round:g.round + 1, phase:"go", heat:0, used:null, fb:null, bit:null, fio:null, qStart:quem, voltas:0, gastou:null, marca:null });
}
// a naja vai pra "prox": vê se é hora de trocar a categoria (sem bote e sem tirar vida)
// - a naja ia voltar (ou passar) em quem perdeu vida PRIMEIRO nesta categoria (g.marca) = categoria nova (30/11 noite)
// - ninguém gastou: depois de 2 voltas completas (contadas a partir de quem começou a categoria, g.qStart) = categoria nova
// 30/11 (noite, pedido dele): o PRIMEIRO que perde vida na categoria (picada ou USAR VIDA) vira a "marca" (g.marca).
// A pergunta segue pros próximos (acertando ou não) e, quando a naja ia voltar (ou passar) na marca, a categoria muda antes.
function oPassaMarca(g, de, para, marca){
  const o = g.order, n = o.length, i = o.indexOf(de), j = o.indexOf(para); if (!marca || i < 0 || j < 0) return false;
  for (let k = 1; k <= n; k++) { const x = (i + k) % n; if (o[x] === marca) return true; if (x === j) return false; } return false;
}
function oPassa(g, prox, upd, gastouAgora){
  const pl = ON.room.players || {}, marca = g.marca || gastouAgora || null;
  let qs = g.qStart, voltas = g.voltas || 0;
  if (!qs || !pl[qs] || (g.out || {})[qs]) { qs = prox; voltas = 0; upd.qStart = prox; }   // quem começou saiu: conta a partir de agora
  else if (prox === qs) voltas++;
  if (oPassaMarca(g, g.turn, prox, marca) || voltas >= 2) { Object.assign(upd, { q:oSorteia(), used:null, marca:null, gastou:null, voltas:0, qStart:prox }); ON.t0 = performance.now() + CENA_MS; }   // categoria nova: relógio depois da cena
  else { upd.voltas = voltas; if (marca && !g.marca) upd.marca = marca; }
  return upd;
}
// depois da picada: a mesma pergunta vai pro próximo, a não ser que ele seja (ou passe) a marca = categoria nova
function oDepoisBote(quem){
  if (!ON || ON.host !== ON.uid || !ON.room || !ON.room.game) return;
  const g = ON.room.game, vivos = najaVivos(g);
  if (g.order.length > 1 && vivos.length <= 1) return FB.update(oGame(), { phase:"fim", vence:vivos[0] || null });
  const prox = oProx(g, quem), marca = g.marca || quem;
  if (oPassaMarca(g, quem, prox, marca)) return oRodada(quem);
  oMarca(ON.room.live); oRelogio();
  FB.update(oGame(), { turn:prox, phase:"go", heat:0, fb:null, bit:null, fio:null, marca, voltas:0, qStart:prox });
}
// USAR VIDA: quem está com a naja gasta 1 ❤ e ela passa pro próximo, com o relógio cheio.
// Gastou a última = "por um fio" (g.fio): quando o próximo acertar, a naja VOLTA pra ele, que tem que acertar (senão o bote tira ele).
// O pedido chega pelo live/ID com um texto que não dá pra digitar (VIDA_T), assim as regras do Firebase não precisam mudar.
const VIDA_T = "\u0001vida";
function oUsaVida(g){
  const u = g.turn, vid = (g.cfg && g.cfg.vidas) || 0, b = (g.bites || {})[u] || 0;
  if (!vid || b >= vid) return;
  const prox = oProx(g, u), nb = b + 1, n = ((g.fb || {}).n || 0) + 1; oRelogio();
  FB.update(oGame(), oPassa(g, prox, { turn:prox, heat:0, ["bites/" + u]:nb, fb:{ u, k:"vida", n }, ...(nb >= vid ? { fio:{ u, de:prox } } : {}) }, u));
}
// o juiz confere a resposta de quem está com a naja
async function oJulga(g, v){
  if (v === VIDA_T) return oUsaVida(g);
  if (ON.julgando) { ON.pend = v; return; }   // ainda conferindo a anterior na Wikipédia: confere esta depois
  let used = g.used || []; const Q = getQ(g.q); let r = Q ? confere(v, Q, new Set()) : { tipo:"erro" };
  if (r.tipo === "erro" && Q && podeConferir(Q)) {   // 24/11: não está na lista: confere online (igual à cavada); o relógio do bote para enquanto isso
    const t0 = performance.now(), turno = g.turn; ON.julgando = true; let c = null;
    try { c = await confereOnline(Q, v); } catch (e) {}
    if (!ON) return; ON.julgando = false; ON.t0 += performance.now() - t0;
    const g2 = ON.room && ON.room.game; if (!g2 || g2.turn !== turno || g2.phase !== "go" || g2.q !== g.q) return;   // a vez mudou enquanto conferia
    g = g2; if (c && c.ok) r = { tipo:"ok", r:c.a };
    if (ON.pend !== undefined && !(c && c.ok)) { const p = ON.pend; ON.pend = undefined; return oJulga(g, p); } ON.pend = undefined;
  }
  used = g.used || []; const n = ((g.fb || {}).n || 0) + 1;
  if (r.tipo === "ok" && used.some(u => normKey(u.n) === normKey(r.r.nome))) r = { tipo:"rep", r:r.r };   // já foi dita nesta rodada
  if (r.tipo === "vazio") return;
  if (r.tipo === "ok") { oRelogio();   // passou: relógio cheio pro próximo
    let prox = oProx(g, g.turn), extra = {};
    const f = g.fio, pl = ON.room.players || {};
    if (f && f.u === g.turn) extra.fio = null;   // quem estava por um fio acertou: segue o jogo
    else if (f && f.de === g.turn && pl[f.u] && !(g.out || {})[f.u]) prox = f.u;   // o próximo acertou: a naja volta pra quem está por um fio
    FB.update(oGame(), oPassa(g, prox, { turn:prox, heat:0, used:[...used, { n:r.r.nome, t:r.r.tier }], fb:{ u:g.turn, k:"ok", v:r.r.nome, t:r.r.tier, n }, ...extra })); }
  else { ON.t0 -= ERRO_S*1000;   // errou: perde tempo
    if (r.tipo === "erro") anotaRecusa(Q, v);
    FB.update(oGame(), { fb:{ u:g.turn, k:r.tipo, v:r.tipo === "rep" ? r.r.nome : v.slice(0, 40), n } }); }
}
function oPartida(r){
  const g = r.game;
  if (g.phase === "fim") return oFimTela(r);
  if (g.modo === "corrida") return corridaTela(r);
  if (g.modo === "vel1" || g.modo === "vel2") return velTela(r);
  if (!ON.jogo) { ON.jogo = true; oEntraNaToca(); }
  if (ON.host === ON.uid) {
    if (!ON.tick) { oMarca(r.live); oRelogio(); }
    const lv = (r.live || {})[g.turn];
    if (g.phase === "go" && lv && lv.s > (ON.seen[g.turn] || 0)) { ON.seen[g.turn] = lv.s; oJulga(g, lv.t || ""); }
  }
  if (mode === "online" && ON.room === r) oTela(r);   // se o juiz já gravou algo novo, a tela nova já foi desenhada: não redesenha a velha
}
// a tela troca direto pro cenário próprio da festa (sem cavar até lá)
function oEntraNaToca(){
  ["oLobby","oSetup","tools","cfg","menu","title","titleBtns","pEnd"].forEach(id => show(id, false));
  document.body.classList.add("party", "toca"); show("oQuit", true);
  ON.catN = 1; ON.qAt = null; ON.cenaAte = 0; ON.cenaId = (ON.cenaId || 0) + 1;   // partida nova: começa na categoria 1
  drawToca(); show("toca", true); mode = "online"; oTela(ON.room);
}
/* ----- 3A: a toca da naja: arena de pedra no fundo da caverna, com luz de tocha em degraus (pixel art) ----- */
// tocaC = cenário parado (só é redesenhado quando a tela ou a roda mudam); tocaFx = o que se mexe, por cima.
// A arena fica exatamente onde está a roda de toupeiras (#den); o buraco da naja bate com o lugar do desenho dela.
let TOCA = null, tocaRaf = 0, tocaTO = 0;
const TOCA_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];   // pontilhado 4x4 (dither) entre um degrau de luz e outro
const tocaHex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
const TOCA_RAMPA = {   // do escuro (sombra fria) pro claro (luz de tocha)
  rocha:["#07050a","#110b14","#1c1319","#2a1c1d","#3d2921","#553826","#714b2e","#946338"],
  chao: ["#0a0709","#161012","#241a17","#36271d","#4c3624","#66482c","#845e35","#a8783f"],
  runa: ["#0b0708","#181012","#28201c","#3a2f27","#4f4134","#695642","#866e52","#a68a66"],
  coluna:["#08070a","#121116","#1c1a20","#29262b","#3a3534","#4f4740","#6a5e52","#8a7a68"],
  molh: ["#06070c","#0c1018","#141a24","#1d2632","#283444","#344458","#41566e","#506a86"],
};
for (const k in TOCA_RAMPA) TOCA_RAMPA[k] = TOCA_RAMPA[k].map(tocaHex);
const TOCA_GLIFOS = [["x.x",".x.","x.x"], [".x.","xxx",".x."], ["xx.",".x.",".xx"], ["x..","xxx","..x"], [".x.","x.x",".x."], ["xxx","..x","xxx"], ["x.x","xxx","x.x"]];
const TOCA_CRIS = ["..w.....", ".lm.....", ".lmd..w.", "llmd.lm.", "lmmd.lmd", "lmmdllmd", "lmmdlmmd", "dddddddd"];
function drawToca(){
  const c = $("tocaC"), w = innerWidth, h = innerHeight, b = Math.max(4, Math.round(Math.min(w, h) / 140)), cw = Math.ceil(w / b), ch = Math.ceil(h / b);
  c.width = cw; c.height = ch; const g = c.getContext("2d"), img = g.createImageData(cw, ch), d = img.data, sx = cw / w, sy = ch / h;
  const R = (x, y, s) => { let q = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1274126177); q = Math.imul(q ^ (q >>> 13), 1274126177); return ((q ^ (q >>> 16)) >>> 0) / 4294967296; };   // sorteio rápido (sem seno)
  // distância aproximada (em pixels) até a borda de uma elipse: negativa = dentro
  const elD = (x, y, E) => { const dx = x - E.x, dy = y - E.y, f = (dx/E.rx)**2 + (dy/E.ry)**2 - 1; return f / Math.max(1e-6, Math.hypot(2*dx/(E.rx*E.rx), 2*dy/(E.ry*E.ry))); };
  // pedras irregulares (células): e = distância até a junta, t = tom da pedra, v = altura dentro da pedra (-: parte de cima)
  const pedra = (x, y, S, s) => { const gx = Math.floor(x / S), gy = Math.floor(y / S); let d1 = 1e9, d2 = 1e9, t = 0, cy0 = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const qx = (gx + i + .15 + R(gx + i, gy + j, s)*.7)*S, qy = (gy + j + .15 + R(gx + i, gy + j, s + 1)*.7)*S, dd = (x - qx)**2 + (y - qy)**2;
      if (dd < d1) { d2 = d1; d1 = dd; t = R(gx + i, gy + j, s + 2); cy0 = qy; } else if (dd < d2) d2 = dd; }
    return { e:Math.sqrt(d2) - Math.sqrt(d1), t, v:(y - cy0) / S }; };
  // geometria
  const D = DEN && DEN.w ? DEN : null, dw = D ? D.w : w*.7, dh = D ? D.h : h*.5, dcy = D ? D.cy : h*.55;
  const A = { x:cw/2, y:dcy*sy, rx:(dw*.54 + 12)*sx, ry:(dh*.52 + 12)*sy }, lip = Math.max(3, Math.round(A.ry*.09));
  const P = { x:cw/2, y:(dcy - dh*.005)*sy, rx:Math.max(4, dw*.2*sx), ry:Math.max(2.5, dh*.075*sy) }, banda = Math.max(3, Math.round(Math.min(cw, ch)*.028));
  const teto = x => ch*(.07 + .13*((x - A.x)/(cw/2))**2) + (R(x >> 2, 1, 40) - .5)*4;
  const pw = Math.max(7, Math.round(cw*.055)), colX = [A.x - A.rx - pw*.8, A.x + A.rx + pw*.8];
  const tochas = colX.map(x => [Math.round(Math.min(cw - 4, Math.max(3, x))), Math.round(A.y - A.ry*.4)]);
  const fresta = Math.round(A.x + A.rx*.42), mancha = [A.x + A.rx*.16, A.y + A.ry*.08], wf = Math.round(A.x - A.rx*.62);
  const luzes = [...tochas.map(([x, y]) => [x, y - 4, Math.max(cw*.32, ch*.42) + 8, 1.1]), [mancha[0], mancha[1], Math.min(cw, ch)*.24, .42], [A.x, A.y, Math.max(A.rx, A.ry)*1.2, .38]];
  const luz = (x, y) => { let L = .05; for (const [lx, ly, r, i] of luzes) { const q = 1 - Math.hypot(x - lx, y - ly)/r; if (q > 0) L += i*q**1.6; } return Math.min(1, L); };
  const S = Math.max(6, Math.round(Math.min(cw, ch)*.065)), k = Math.min(2.4, Math.max(1, A.rx / A.ry))*.85, RP = TOCA_RAMPA;
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
    const fD = elD(x, y, A), pD = elD(x, y, P), i = (y*cw + x)*4; let ramp = RP.rocha, off = 0, L = luz(x, y);
    if (pD < 0) {   // o buraco da naja: escuro no fundo, a parede de trás do buraco aparece um pouco
      const q = -pD / Math.max(1, P.ry), col = y < P.y && q < .45 ? [34, 20, 14] : q < .35 ? [20, 11, 9] : q < .7 ? [10, 5, 5] : [4, 2, 3];
      d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255; continue; }
    const ci = Math.abs(x - colX[0]) < Math.abs(x - colX[1]) ? 0 : 1, ext = y < teto(colX[ci]) + 5 || y > A.y + A.ry*.75 ? 2 : 0, colQ = Math.abs(x - colX[ci]) - pw/2 - ext - (R(0, y >> 1, 41) - .5)*1.2;   // < 0 = dentro de uma coluna
    if (fD < 0) {   // em cima da arena
      if (pD < 2) { const p = pedra(x*1.3, y*2, 3, 60); ramp = RP.runa; L = Math.max(L, .3); off = p.e < .8 ? -2 : (p.t - .5)*1.4 + (p.v < -.2 ? 1 : 0); }   // borda do buraco
      else if (pD < 2 + banda) { const m = pD - 2; ramp = RP.runa; off = (m < .9 || m > banda - .9) ? -2 : .5 + (R(x, y, 61) - .5)*.6; }   // faixa das runas
      else if (fD > -2.4) { const fi = Math.atan2((y - A.y)/A.ry, (x - A.x)/A.rx)/(Math.PI*2)*44 + 44, fr = fi - Math.floor(fi); ramp = RP.runa;   // meio-fio
        off = fr < .1 ? -2 : (R(Math.floor(fi), 0, 62) - .5)*1.2 + (fD < -1.2 ? 1 : -.5); }
      else { const p = pedra(x, (y - A.y)*k + A.y, S*.8, 70); ramp = RP.chao; off = p.e < .9 ? -2 : (p.t - .5)*1.6 + (p.v < -.3 ? .8 : p.v > .3 ? -.6 : 0) + (R(x, y, 71) < .04 ? -1 : 0); }   // lajotas
    }
    else if (y > A.y && elD(x, y - lip, A) < 0) { const p = pedra(x*.8, y*1.8, 4, 80); off = -1.3 + (p.e < .8 ? -1.5 : (p.t - .5)) + (elD(x, y - 1, A) < 0 ? -1 : 0); }   // parede da frente da arena
    else if (colQ < 0) { const lx = x - colX[ci] + pw/2 + ext, row = Math.floor(y / 4), bl = pw*.5, q = lx + (row % 2)*bl*.5, bx = ((q % bl) + bl) % bl; ramp = RP.coluna;   // colunas de blocos empilhados
      off = (y % 4 === 0 || bx < 1) ? -1.4 : (R(row, Math.floor(q / bl), 91) - .5)*1.2 + (y % 4 === 1 ? .6 : 0) - .5; off += colQ > -1.3 ? -1.6 : 0; if (ext && y % 4 === 1) off += .5;
      const cobra = x - colX[ci] - Math.sin(y*.21 + ci*2)*pw*.28; if (!ext && Math.abs(cobra) < 1.4) off = 1.4 + ((y + (ci ? 1 : 0)) % 3 === 0 ? -.8 : 0); else if (!ext && cobra >= 1.4 && cobra < 2.4) off -= 1.2; }   // cobra esculpida subindo a coluna
    else if (y < teto(x)) { const p = pedra(x, y, S*1.4, 100); off = -1.6 + (p.e < .9 ? -1.2 : (p.t - .5)); }   // teto
    else if (y > A.y) { const p = pedra(x, y*1.3, Math.max(3, S*.5), 110); off = -1.2 + (p.e < .7 ? -1.2 : (p.t - .5)*1.4); }   // cascalho fora da arena
    else {   // parede do fundo, com camadas de rocha
      const p = pedra(x, y, S*1.5, 120), cam = Math.sin(y*.42 + Math.sin(x*.07)*2) > .93 ? -1 : 0, racha = p.e < .75 && R(x >> 1, y >> 1, 122) > .3;
      off = (racha ? -1.6 : (p.t - .5)*1.1 + (p.v < -.32 ? .8 : p.v > .38 ? -.6 : 0)) + cam - .6 - Math.max(0, 1 - y/Math.max(1, A.y - A.ry))*1.1;
      if (Math.abs(x - wf) < 3 + R(0, y, 121)*1.5) ramp = RP.molh;   // pedra molhada atrás da cachoeira
    }
    const n = Math.max(0, Math.min(7, Math.floor(L*7 + off + TOCA_B4[(y & 3)*4 + (x & 3)]/16))), col = ramp[n];
    d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  // enfeites (pintados com a luz do lugar onde estão)
  const sombra = (hx, x, y) => { const [r, gg, bb] = tocaHex(hx), f = Math.min(1.15, .3 + .85*luz(x, y)); return `rgb(${r*f | 0},${gg*f | 0},${bb*f | 0})`; };
  const pinta = (x, y, hx, proprio) => { g.fillStyle = proprio ? hx : sombra(hx, x, y); g.fillRect(Math.round(x), Math.round(y), 1, 1); };
  const spr = (m, x, y, pal, proprio) => m.forEach((row, j) => [...row].forEach((c2, i2) => { if (pal[c2]) pinta(x + i2, y + j, pal[c2], proprio); }));
  const naArena = (fi, e) => [A.x + Math.cos(fi)*A.rx*e, A.y + Math.sin(fi)*A.ry*e];
  // musgo nas colunas
  colX.forEach((cx2, ci) => { for (let y = Math.floor(teto(cx2)) + 6; y < ch; y++) for (const lado of [-1, 1]) if (R(y, ci*2 + lado, 175) < .09) { const x = Math.round(cx2 + lado*(pw/2 - .5)); pinta(x, y, "#3d6034"); if (R(y, ci, 176) < .5) pinta(x, y + 1, "#2c4628"); } });
  // estalactites (as compridas pingam)
  const tips = [];
  for (let x = 1 + (R(1, 2, 3)*3 | 0); x < cw; x += 2 + (R(x, 3, 130)*5 | 0)) { const y0 = Math.floor(teto(x)) - 1, n = 3 + (R(x, 4, 131)*(x % 3 ? 6 : 13) | 0), lg0 = n > 9 ? 4 : 3;
    for (let s = 0; s < n; s++) { const lg = Math.max(1, Math.ceil((n - s)/n*lg0)); g.fillStyle = sombra(s % 4 ? "#4a362c" : "#5a4434", x, y0 + s); g.fillRect(x - (lg >> 1), y0 + s, lg, 1);
      if (lg > 1) { pinta(x - (lg >> 1), y0 + s, "#8a6a50"); pinta(x - (lg >> 1) + lg - 1, y0 + s, "#2a1c18"); } }
    if (n > 6 && x > 3 && x < cw - 3) tips.push([x, y0 + n]); }
  // cipós com frutinhas que brilham
  const bagas = [];
  for (let k2 = 0; k2 < 6; k2++) { let x = Math.round(cw*(.1 + k2*.16 + (R(k2, 5, 140) - .5)*.05)); const y0 = Math.floor(teto(x)), len = Math.round(ch*(.07 + R(k2, 6, 141)*.15));
    for (let s = 0; s < len; s++) { pinta(x, y0 + s, s % 3 ? "#2c4628" : "#3d6034"); if (R(k2, s, 142) < .2) pinta(x + (R(k2, s, 143) < .5 ? -1 : 1), y0 + s, "#4f7a3e");
      if (R(k2, s, 144) < .08 && s > 2) bagas.push([x + (R(k2, s, 145) < .5 ? -1 : 1), y0 + s]); if (R(k2, s, 146) < .15) x += R(k2, s, 147) < .5 ? -1 : 1; } }
  bagas.forEach(([x, y]) => pinta(x, y, "#7dffb0", true));
  // fresta no teto (de onde vem o raio de luz) e buraco de onde sai a cachoeira
  const frestaY = Math.floor(teto(fresta)) - 1;
  g.fillStyle = "#0a0a12"; g.fillRect(fresta - 2, frestaY - 1, 6, 2); pinta(fresta - 1, frestaY - 1, "#cfe6ff", true); pinta(fresta, frestaY - 1, "#ffffff", true); pinta(fresta + 1, frestaY - 1, "#cfe6ff", true);
  const wfY0 = Math.floor(teto(wf)) + 1, wfY1 = A.y - A.ry*Math.sqrt(Math.max(0, 1 - ((wf - A.x)/A.rx)**2));
  g.fillStyle = "#05060a"; g.fillRect(wf - 1, wfY0 - 1, 4, 2);
  // morcegos dormindo de cabeça pra baixo
  [[.24, 0], [.57, 1], [.8, 2]].forEach(([fx, k2]) => { const x = Math.round(cw*fx), y = Math.floor(teto(x)) + 1; spr(["b.b", "bbb", "bbb", ".b."], x - 1, y, { b:"#0c080e" }, true); pinta(x - 1, y + 1, "#5a2020", true); pinta(x + 1, y + 1, "#5a2020", true); });
  // suporte das tochas nas colunas
  tochas.forEach(([x, y]) => { g.fillStyle = sombra("#5a5a66", x, y); g.fillRect(x - 2, y + 3, 5, 1); g.fillRect(x - 2, y + 2, 1, 1); g.fillRect(x + 2, y + 2, 1, 1); pinta(x, y, "#7a5230"); g.fillStyle = sombra("#5a3a22", x, y); g.fillRect(x, y + 1, 1, 5); });
  // cristais (na parede e no chão, dos dois lados)
  const cris = [];
  [[A.x - A.rx*.92, A.y - A.ry*1.02, 0], [A.x + A.rx*.84, A.y - A.ry*.98, 1], [A.x - A.rx*1.04, A.y + A.ry*.8, 1], [A.x + A.rx*1.02, A.y + A.ry*.86, 0]].forEach(([x, y, tipo]) => {
    x = Math.round(x) - 4; y = Math.round(y) - 7; if (x < -2 || x > cw - 4) return;
    spr(TOCA_CRIS, x, y, tipo ? { d:"#0f4f52", m:"#1fb5a8", l:"#7ff0e0", w:"#ffffff" } : { d:"#3b1f6b", m:"#7a3fd0", l:"#b98cff", w:"#ffffff" }, true);
    cris.push([x + 4, y + 4, tipo ? "77,224,208" : "163,92,255"]); });
  // cogumelos que brilham, na frente da arena e no pé das colunas
  const cogs = [];
  for (let k2 = 0; k2 < 10; k2++) { const u = -1.08 + k2*.24 + (R(k2, 1, 160) - .5)*.08; if (Math.abs(u) < .38) continue;
    const x = Math.round(A.x + u*A.rx), y = Math.round(Math.abs(u) < 1 ? A.y + A.ry*Math.sqrt(1 - u*u) + lip + 2 + R(k2, 2, 161)*2 : A.y + A.ry*(.2 + R(k2, 3, 162)*.5));
    if (y >= ch - 1) continue; const cor = k2 % 2 ? "#4de0d0" : "#8fd8ff";
    pinta(x, y, "#e8dcc8"); pinta(x, y - 1, "#e8dcc8"); pinta(x - 1, y - 2, cor, true); pinta(x, y - 2, cor, true); pinta(x + 1, y - 2, cor, true); pinta(x, y - 3, cor, true); pinta(x, y - 2, "#ffffff", true); cogs.push([x, y - 2]); }
  // no chão da arena: ossos e caveira, moedas, ninho com ovos de cobra
  { const [x, y] = naArena(Math.PI*.74, .6); spr([".www.", "wkwkw", "wwwww", ".w.w."], Math.round(x) - 2, Math.round(y) - 3, { w:"#e8dcc8", k:"#1a1010" }); spr(["w...w", ".www.", "w...w"], Math.round(x) + 4, Math.round(y) - 1, { w:"#d8ccb4" }); }
  const moedas = [];
  { const [x0, y0] = naArena(Math.PI*.27, .62), x = Math.round(x0) - 3, y = Math.round(y0) - 3; spr(["...y...", "..yYy..", ".yYyYy.", "yYyYyYy"], x, y, { y:"#a8792a", Y:"#ffd257" }); moedas.push([x + 3, y], [x + 1, y + 2], [x + 5, y + 3]); }
  { const [x0, y0] = naArena(Math.PI*1.27, .95), x = Math.round(x0) - 3, y = Math.round(y0) - 3;
    spr([".o.o.o.", "osoOsoo", "ooooooo", "nnnnnnn", ".nNnNn."], x, y, { o:"#f2ead8", O:"#ffffff", s:"#9a8a6a", n:"#8a6a3a", N:"#6b4e28" }); }
  // anel de runas em volta do buraco (o brilho delas fica na tocaFx e muda com a naja)
  const glifos = [], ra = P.rx + 2 + banda/2, rb = P.ry + 2 + banda/2, per = Math.PI*(3*(ra + rb) - Math.sqrt((3*ra + rb)*(ra + 3*rb))), ng = Math.max(10, Math.round(per / 6));
  for (let k2 = 0; k2 < ng; k2++) { const fi = k2/ng*Math.PI*2, gx = Math.round(P.x + Math.cos(fi)*ra) - 1, gy = Math.round(P.y + Math.sin(fi)*rb) - 1, m = TOCA_GLIFOS[(R(k2, 7, 170)*TOCA_GLIFOS.length) | 0];
    m.forEach((row, j) => [...row].forEach((c2, i2) => { if (c2 !== "x") return; const x = gx + i2, y = gy + j, q = elD(x, y, P); if (q < 2 || q >= 2 + banda) return; pinta(x, y, "#20170f", true); glifos.push([x, y]); })); }
  // pedras grandes na frente, nos cantos de baixo (dão profundidade)
  const pedrao = (cx3, cy3, rx3, ry3) => { for (let y = Math.max(0, Math.floor(cy3 - ry3)); y < Math.min(ch, cy3 + ry3); y++) for (let x = Math.max(0, Math.floor(cx3 - rx3)); x < Math.min(cw, cx3 + rx3); x++) {
    const q = ((x - cx3)/rx3)**2 + ((y - cy3)/ry3)**2 + (R(x >> 1, y >> 1, 150) - .5)*.12; if (q > 1) continue;
    g.fillStyle = q > .8 && y < cy3 - ry3*.25 ? "#33231f" : R(x, y, 151) < .1 ? "#0e0a10" : "#070509"; g.fillRect(x, y, 1, 1); } };
  pedrao(cw*.02, ch*1.05, Math.max(10, cw*.13), Math.max(8, ch*.16)); pedrao(cw*.985, ch*1.06, Math.max(9, cw*.11), Math.max(7, ch*.14));
  TOCA = { cw, ch, A, P, tochas, tips, bagas, cris, cogs, moedas, glifos, fresta, frestaY, mancha, wf, wfY:[wfY0, wfY1], po:[], acc:0, tAnt:0, boteR:null, boteT:null };
  tocaFx();
}
// o que se mexe: tochas, cachoeira, gotas, raio de luz com poeira, brilho dos cristais, vaga-lumes, morcego voando,
// e as runas: âmbar com a naja calma, vermelho quando ela está pra dar o bote; no bote, clarão e poeira caindo do teto.
// Com "reduzir movimento" ou modo acessível: um quadro parado só.
function tocaFx(){
  cancelAnimationFrame(tocaRaf); const c = $("tocaFx"); if (!c || !TOCA) return;
  c.width = TOCA.cw; c.height = TOCA.ch; const g = c.getContext("2d"), parado = matchMedia("(prefers-reduced-motion: reduce)").matches || !!CFG.acess;
  const passo = ms => { if ($("toca").classList.contains("hide")) return; try { tocaQuadro(g, parado ? 2 : ms/1000, !parado); } catch (e) { console.error("[toca]", e); } if (!parado) tocaRaf = requestAnimationFrame(passo); };
  tocaRaf = requestAnimationFrame(passo);
}
const TOCA_FOGO = [["..y..", ".yoy.", ".ywy.", "oywyo", "oyyyo", ".ror."], ["...y.", "..yo.", ".yww.", "oywyo", "ooyoo", ".ror."], [".y...", ".oy..", ".wwy.", "oywyo", "oyyoo", ".ror."]];
const TOCA_FOGO_COR = { w:"#fff6c0", y:"#ffd257", o:"#ff8a1f", r:"#e0401f" };
const TOCA_MORCEGO = [["b...b", "bb.bb", ".bbb.", "..b.."], ["..b..", ".bbb.", "bb.bb", "b...b"]];
function tocaPo(T, forte){ const x = Math.random()*T.cw; return { x, y:T.ch*(.045 + .1*((x - T.cw/2)/(T.cw/2))**2), vx:(Math.random() - .5)*(forte ? 16 : 4), vy:forte ? Math.random()*24 : 0, v:1.2 + Math.random()*1.4, cor:Math.random() < .3 ? "#6a4e3c" : "#a08060", g:Math.random() < .25 }; }
function tocaQuadro(g, t, anima){
  const T = TOCA, R = (a, b2) => { const v = Math.sin(a*12.9898 + b2*78.233)*43758.5453; return v - Math.floor(v); }, dt = Math.min(.1, Math.max(0, t - (T.tAnt || t))); T.tAnt = t;
  const G = ON && ON.room && ON.room.game, fase = G && G.phase, heat = fase === "go" ? Math.max(0, Math.min(3, G.heat || 0)) : 0;
  if (fase === "bite" && T.boteR !== G.round) { T.boteR = G.round; T.boteT = t; if (anima) for (let i = 0; i < 46; i++) T.po.push(tocaPo(T, true)); }
  const bote = T.boteT != null && t - T.boteT < 1.6 ? 1 - (t - T.boteT)/1.6 : 0;
  g.clearRect(0, 0, T.cw, T.ch);
  const brilho = (x, y, r, rgb, a) => { if (a <= 0 || r <= 0) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${rgb},${Math.min(1, a)})`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, r*2, r*2); };
  const px = (x, y, cor) => { g.fillStyle = cor; g.fillRect(Math.round(x), Math.round(y), 1, 1); };
  // raio de luz pela fresta do teto, com poeira flutuando dentro
  { const x0 = T.fresta, y0 = T.frestaY, [x1, y1] = T.mancha, a = .07 + .025*Math.sin(t*.7), gr = g.createLinearGradient(0, y0, 0, y1);
    gr.addColorStop(0, `rgba(200,225,255,${a*1.4})`); gr.addColorStop(1, `rgba(200,225,255,${a*.35})`);
    g.globalCompositeOperation = "lighter"; g.fillStyle = gr; g.beginPath(); g.moveTo(x0 - 1, y0); g.lineTo(x0 + 2, y0); g.lineTo(x1 + 10, y1); g.lineTo(x1 - 10, y1); g.closePath(); g.fill();
    g.save(); g.translate(x1, y1); g.scale(1, .45); brilho(0, 0, 15, "190,220,255", .14 + .03*Math.sin(t*.7)); g.restore(); g.globalCompositeOperation = "source-over";
    if (anima) { for (let i = 0; i < 12; i++) { const u = (R(i, 1) + t*.03*(1 + R(i, 2))) % 1, x = x0 + (x1 - x0)*u + (R(i, 3) - .5)*(3 + 16*u) + Math.sin(t + i)*1.5, y = y0 + (y1 - y0)*u;
      g.globalAlpha = .3 + .45*Math.abs(Math.sin(t*1.3 + i)); px(x, y, "#e8f4ff"); } g.globalAlpha = 1; } }
  // cachoeira caindo atrás da arena
  { const x = T.wf, [y0, y1] = T.wfY; if (y1 > y0 + 4) { const cores = ["#a8d4ee", "#6f9fc4", "#4a7ba3", "#6f9fc4", "#3a6286"], mov = anima ? t*30 : 0; g.globalAlpha = .82;
    for (let y = Math.ceil(y0); y < y1; y++) for (let j = 0; j < 2; j++) px(x + j, y, cores[(R(Math.floor(y - mov), j)*5) | 0]); g.globalAlpha = 1;
    g.globalCompositeOperation = "lighter"; brilho(x + 1, y1, 7, "160,210,255", .12); g.globalCompositeOperation = "source-over";
    if (anima) for (let i = 0; i < 5; i++) { const u = (t*1.8 + i/5) % 1; px(x + .5 + (i - 2)*u*2.2, y1 - Math.sin(u*Math.PI)*3.5, "#cfefff"); } } }
  // gotas pingando das estalactites compridas
  if (anima) T.tips.forEach(([x, y], j) => { if (R(j, 1) > .55) return; const per = 2.6 + R(j, 2)*3.4, u = (t + R(j, 3)*per) % per, chao = T.A.y + T.A.ry*(R(j, 4)*.7 - .2), yd = y + u*u*55;
    if (yd < chao) { px(x, yd, "#8fd8ff"); px(x, yd + 1, "#5fb0e0"); }
    else if (yd < chao + 9) { g.globalAlpha = .7; px(x - 2, chao - 1, "#8fd8ff"); px(x + 2, chao - 1, "#8fd8ff"); px(x, chao - 2, "#cfefff"); g.globalAlpha = 1; } });
  // tochas: chama em pixel, luz que treme e faíscas; com a naja nervosa o fogo cresce
  T.tochas.forEach(([x, y], j) => { const fl = anima ? Math.floor(t*9 + j*5) % 3 : 0, tr2 = anima ? Math.sin(t*11 + j*2)*.5 + Math.sin(t*23 + j)*.3 : 0;
    g.globalCompositeOperation = "lighter"; brilho(x, y - 3, 26 + tr2*3 + heat*2, heat >= 3 ? "255,120,60" : "255,170,70", .2 + .05*tr2 + heat*.03 + bote*.3); brilho(x, y - 3, 7, "255,230,150", .35); g.globalCompositeOperation = "source-over";
    TOCA_FOGO[fl].forEach((row, r2) => [...row].forEach((c2, i2) => { const cor = TOCA_FOGO_COR[c2]; if (cor) px(x - 2 + i2, y - 6 + r2 - (heat >= 3 && r2 < 2 ? 1 : 0), cor); }));
    if (anima) { const n = 3 + heat; for (let k = 0; k < n; k++) { const u = (t*.9 + k/n + j*.37) % 1; g.globalAlpha = 1 - u; px(x + Math.sin(u*8 + k*2 + j)*2, y - 7 - u*20, u < .4 ? "#ffe27a" : "#ff8a1f"); } g.globalAlpha = 1; } });
  // cristais, cogumelos e frutinhas brilhando
  g.globalCompositeOperation = "lighter";
  T.cris.forEach(([x, y, rgb], j) => brilho(x, y, 16, rgb, .17 + .1*Math.sin(t*1.4 + j*1.9) + bote*.15));
  T.cogs.forEach(([x, y], j) => brilho(x, y, 5, "120,230,240", .2 + .12*Math.sin(t*2.1 + j*1.3)));
  T.bagas.forEach(([x, y], j) => brilho(x, y, 3.5, "125,255,176", .25 + .2*Math.sin(t*1.8 + j)));
  g.globalCompositeOperation = "source-over";
  if (anima) { T.cris.forEach(([x, y], j) => { const u = (t*.35 + R(j, 9)) % 1; if (u > .06) return; const tx = x + (R(j, Math.floor(t*.35)) - .5)*5, ty = y - 3;
      px(tx, ty, "#ffffff"); g.globalAlpha = .6; px(tx - 1, ty, "#ffffff"); px(tx + 1, ty, "#ffffff"); px(tx, ty - 1, "#ffffff"); px(tx, ty + 1, "#ffffff"); g.globalAlpha = 1; });
    T.moedas.forEach(([x, y], j) => { const s = Math.sin(t*2.2 + j*2.1); if (s < .85) return; px(x, y, "#fff6c0"); g.globalAlpha = .55; px(x - 1, y, "#ffd257"); px(x + 1, y, "#ffd257"); px(x, y - 1, "#ffd257"); g.globalAlpha = 1; }); }
  // runas e brilho do buraco: acompanham a naja
  { const cores = ["255,190,90", "255,150,60", "255,90,40", "255,40,30"], cor = bote > 0 ? "255,220,180" : cores[heat];
    const a = Math.max(0, Math.min(1, .3 + .14*heat + (heat ? .18 : .1)*Math.sin(t*(1.5 + heat*2.2)) + bote));
    g.fillStyle = `rgba(${cor},${a})`; T.glifos.forEach(([x, y]) => g.fillRect(x, y, 1, 1));
    g.globalCompositeOperation = "lighter"; g.save(); g.translate(T.P.x, T.P.y); g.scale(1, Math.min(1, T.P.ry/T.P.rx*2));
    brilho(0, 0, T.P.rx*1.25, heat >= 2 || bote ? "255,60,30" : "255,140,60", .06 + .06*heat + .45*bote); g.restore(); g.globalCompositeOperation = "source-over"; }
  // vaga-lumes
  if (anima) { for (let i = 0; i < 6; i++) { const x = T.cw*(.12 + .76*R(i, 7)) + Math.sin(t*.5 + i*2.3)*T.cw*.06, y = T.ch*(.22 + .3*R(i, 8)) + Math.cos(t*.7 + i)*T.ch*.05;
    g.globalAlpha = .25 + .75*Math.abs(Math.sin(t*1.7 + i*1.1)); px(x, y, "#ffe27a"); } g.globalAlpha = 1; }
  // morcego atravessando a caverna de vez em quando
  if (anima) { const ciclo = Math.floor((t + 5)/16), u = ((t + 5) % 16)/2.8; if (u < 1) { const ida = ciclo % 2 === 0, x = ida ? -5 + u*(T.cw + 10) : T.cw + 5 - u*(T.cw + 10), y = T.ch*(.12 + .05*R(ciclo, 3)) + Math.sin(u*10)*3;
    TOCA_MORCEGO[Math.floor(t*9) % 2].forEach((row, j) => [...row].forEach((c2, i2) => { if (c2 === "b") px(x - 2 + i2, y - 2 + j, "#0c080e"); })); } }
  // naja nervosa: poeira caindo do teto; no bote, chuva de terra
  if (anima) { const taxa = heat >= 3 ? 12 : heat === 2 ? 4 : 0; T.acc += taxa*dt; while (T.acc >= 1) { T.acc--; T.po.push(tocaPo(T, false)); }
    for (let i = T.po.length - 1; i >= 0; i--) { const p = T.po[i]; p.vy += 90*dt; p.x += p.vx*dt; p.y += p.vy*dt; p.v -= dt; if (p.v <= 0 || p.y > T.ch) { T.po.splice(i, 1); continue; }
      g.globalAlpha = Math.min(1, p.v*2); px(p.x, p.y, p.cor); if (p.g) px(p.x + 1, p.y, p.cor); } g.globalAlpha = 1; }
  // tela avermelhada quando o bote está perto, e no bote
  const verm = (heat >= 3 && anima ? .05 + .03*Math.sin(t*7) : 0) + bote*.18; if (verm > 0) { g.fillStyle = `rgba(255,40,20,${verm})`; g.fillRect(0, 0, T.cw, T.ch); }
}
addEventListener("resize", () => { if (!$("toca").classList.contains("hide")) drawToca(); });
addEventListener("pagehide", () => { if (!ON || !window.FB) return; try { FB.remove(oRef(`${ON.code}/players/${ON.uid}`)); FB.remove(oRef(`${ON.code}/live/${ON.uid}`)); } catch (e) {} });
