/* ================= v5: escolha do modo online, fim da partida, CORRIDA e VELOCIDADE ================= */
const MODOS = ["naja","corrida","vel1","vel2"], TEMPOS = { naja:[15,25,40], corrida:[240,300,360,420,480,540], vel1:[5,8,10,15,20], vel2:[5,8,10,15,20] },
  TEMPO_PAD = { naja:25, corrida:240, vel1:10, vel2:10 };
const ehVel = m => m === "vel1" || m === "vel2";
// cada celular grava o seu placar em live/ID/c (corrida) ou live/ID/vl (velocidade), marcado com o id da partida (gid);
// o que sobrou de uma partida anterior é ignorado, então ninguém precisa apagar nada da pasta dos outros
const oViva = (lv, u, k, g) => { const x = ((lv || {})[u] || {})[k]; return x && x.g === g.gid ? x : null; };
function oCfg(){ return ON.cfg || (ON.cfg = { modo:"naja", tempo:25, rod:10, tipo:"contas" }); }
const fmtTempo = s => s >= 60 ? `${s/60} min` : `${s} s`;
// o líder escolhe; os outros veem o resumo (o líder grava a escolha em game/cfg enquanto a sala está esperando)
function oLobbyModo(r, lider){
  const c = lider ? oCfg() : ((r.game && r.game.cfg) || { modo:"naja", tempo:25, rod:10, tipo:"contas" }), vel = ehVel(c.modo), ms = $("oModoSel"), ts = $("oTempoSel");
  if (lider) {
    if (ms.dataset.lang !== CFG.lang) { ms.dataset.lang = CFG.lang; ms.innerHTML = MODOS.map(m => `<option value="${m}">${tr("m_" + m)}</option>`).join("");
      $("oTipoSel").innerHTML = ["contas","mix"].map(t => `<option value="${t}">${tr("t_" + t)}</option>`).join(""); ts.dataset.k = ""; }
    if (ts.dataset.k !== c.modo) { ts.dataset.k = c.modo; ts.innerHTML = TEMPOS[c.modo].map(s => `<option value="${s}">${fmtTempo(s)}</option>`).join(""); }
    ms.value = c.modo; ts.value = c.tempo; $("oRodSel").value = c.rod; $("oTipoSel").value = c.tipo;
  }
  const masm = c.modo === "corrida";   // 30/11: a Corrida virou MASMORRA (tempo por porta e 5 vidas fixas)
  const semT = masm && window.MASM_VERSAO === "chefes";   // 24/12 (pedido do quito): a Masmorra só de chefões não tem tempo de partida
  show("oModoL", lider); show("oTempoL", lider && !semT); show("oRodL", lider && vel); show("oTipoL", lider && vel); show("oLivesL", !vel); if (vel || masm) show("oTemaL", false);
  $("oTempoT").textContent = tr(c.modo === "naja" ? "oTempoN" : c.modo === "corrida" ? "oTempoC" : "oTempoV");
  // 30/11 (pedido dele): na Masmorra as vidas são 5, 6, 7, 8, 9 ou ∞ (na Naja Party continuam 1 a 5 ou ∞)
  const ls = $("oLivesSel"), lk = masm ? "m" : "n";
  if (ls.dataset.k !== lk) { ls.dataset.k = lk; ls.innerHTML = (masm ? [5,6,7,8,9] : [1,2,3,4,5]).map(n => `<option value="${n}">${n}</option>`).join("") + `<option value="0">∞</option>`; }
  const vid = masm ? (c.vidasM ?? MASM_VIDAS) : (+r.meta.lives || 0); ls.value = String(vid);
  $("oModoDesc").textContent = masm ? `${tr("m_" + c.modo)}${semT ? "" : ` · ${fmtTempo(c.tempo)}`} · ❤ ${vid || "∞"} — ${tr("d_" + c.modo)}` : `${tr("m_" + c.modo)} · ${fmtTempo(c.tempo)}${vel ? ` · ${tr("nQ", { n:c.rod })}` : ` · ❤ ${vid || "∞"}`} — ${tr("d_" + c.modo)}`;
}
function oCfgMuda(){ if (!ON || ON.host !== ON.uid) return; FB.update(oRef(ON.code + "/game"), { cfg:oCfg() }); oDesenha(ON.room); }
$("oModoSel").onchange = e => { const c = oCfg(); c.modo = e.target.value; c.tempo = TEMPO_PAD[c.modo]; if (c.modo === "corrida" && c.vidasM == null) c.vidasM = MASM_VIDAS; oCfgMuda(); };
$("oTempoSel").onchange = e => { oCfg().tempo = +e.target.value; oCfgMuda(); };
$("oRodSel").onchange = e => { oCfg().rod = +e.target.value; oCfgMuda(); };
$("oTipoSel").onchange = e => { oCfg().tipo = e.target.value; oCfgMuda(); };
// sai da cena da partida (toca, corrida, velocidade) e volta pro jeito de sala
function oLimpaCena(lobby = true){
  if (ON) { ON.jogo = false; ON.velR = null; ON.velResR = null; ON.fimR = null; ON.velFim = null; ON.velPrim = null; ON.fimMandado = null; }
  race = false; RACE = null; free = false; comp = false; VEL_TECLADO.sai();
  try { MASM_CENA.para(); } catch (e) {} document.body.classList.remove("masmorra", "masmLuta"); mesaFecha(); mesaSaiRoleta(); mesaSaiSala(); $("ans").placeholder = tr("ph"); if (ON) ON.masmFimT = 0;
  try { if (window.VEL_CENA) VEL_CENA.sai(); } catch (e) {} document.body.classList.remove("velcena"); if (ON) ON.velCena = false;   // 30/11b
  ["toca","qp","bar","den","pbar","oRank","vRes","cdown","card","hud","oQuit","oEncerra","oBoom","bSurface","oFim","end","bSkip","cena","masm"].forEach(id => show(id, false));
  document.body.classList.remove("party", "toca", "fim"); $("bar").classList.remove("pula");
  const qh = $("qp").querySelector(".qh"); if (qh) qh.textContent = tr("hint");
  tw = null; lines = null; chip = null; happy = false; score = 0; log = []; moleD = -SURF; mode = "title";
  try { V10B.zera(); } catch (e) {}   // 30/11b: o buraco da partida que acabou não fica pra próxima
  if (lobby) { show("oLobby", true); ["tools","title","titleBtns"].forEach(id => show(id, false)); }
}
// cena comum de corrida e velocidade: esconde o menu e o saguão
function oEntraCena(){
  ["oLobby","oSetup","tools","cfg","menu","title","titleBtns","pEnd","oFim","themes"].forEach(id => show(id, false)); escondePaineis();
  show("oQuit", true); SOM.init(); started = true; try { V10B.zera(); } catch (e) {}   // 30/11b: cena nova começa sem buraco
}
// fim da partida (todos os modos): ranking, vencedor e "jogar de novo" pro líder
function oFimTela(r){
  const g = r.game, pl = r.players || {}, lv = r.live || {}, eu = ON.uid, nm = u => (pl[u] || {}).name || "?";
  if (g.modo === "corrida" && ON.jogo) {   // 30/11: Masmorra — espera a cena acabar (as portas fecham ou a sala escurece; só na tela local, o banco não muda)
    if (!ON.masmFimT) { ON.masmFimT = performance.now(); try { if (RACE && !RACE.acabou && !RACE.fechando) corridaFimTempo(); } catch (e) {} }
    const resta = 1500 - (performance.now() - ON.masmFimT);
    if (resta > 0) { clearTimeout(ON.masmFimTO); ON.masmFimTO = setTimeout(() => { if (ON && ON.room && ON.room.game && ON.room.game.phase === "fim") oFimTela(ON.room); }, resta + 30); return; }
  }
  if (ON.jogo) oLimpaCena(false);
  if (ON.solo) return soFim();   // Masmorra sozinho: a tela final é outra (js/masmorra-so.js)
  let lista;
  if (g.modo === "corrida") lista = g.order.map(u => { const x = oViva(lv, u, "c", g) || {}, d = x.d || 0; return { u, v:d, txt:`${tr("rPts", { n:fmtL(d) })} · ${tr("mAndar", { n:x.n || 0 })}` }; });
  else if (g.modo === "lado") lista = g.order.map(u => { const m = (g.metros || {})[u] || 0; return { u, v:m, txt:`${fmtL(m)} m` }; });   // Corrida ao Núcleo: ganha quem cavou mais fundo
  else if (ehVel(g.modo)) lista = g.order.map(u => ({ u, v:(g.pts || {})[u] || 0, txt:tr("rPts", { n:(g.pts || {})[u] || 0 }) }));
  else { const vid = (g.cfg && g.cfg.vidas) || 0;
    lista = g.order.map(u => { const b = (g.bites || {})[u] || 0; return { u, v:u === g.vence ? 1e9 : -b, txt:u === g.vence ? "🏆" : (g.out || {})[u] ? tr("najaOut") : vid ? "❤".repeat(Math.max(0, vid - b)) : tr(b === 1 ? "bite1" : "biteN", { n:b }) }; }); }
  lista = lista.filter(x => pl[x.u] || x.v > 0).sort((a, b) => b.v - a.v);
  const top = lista[0], empate = !top || (lista.length > 1 && lista[1].v === top.v);
  $("oFimT").textContent = empate ? tr("oDraw") : tr("oWinner", { a:nm(top.u) });
  $("oFimList").innerHTML = lista.map((x, i) => `<li class="${x.u === eu ? "me" : ""}"><b>${i + 1}º</b><span>${esc(nm(x.u))}${x.u === eu ? ` · ${tr("you")}` : ""}</span><em>${x.txt}</em></li>`).join("");
  const lider = ON.host === eu; show("oFimDeNovo", true);   // 30/11 (pedido dele): todo mundo pode voltar pro lobby $("oFimMsg").textContent = lider ? "" : tr("oWaitLeader");
  ["oLobby","tools","title","titleBtns"].forEach(id => show(id, false)); show("oFim", true);
  const chave = g.modo + "|" + (g.t0 || g.round); if (ON.fimR !== chave) { ON.fimR = chave; SOM.pousa(top && top.u === eu ? 5 : 2); if (top && top.u === eu) burst("#ffd257", 40); }
}
// líder: leva a sala toda pro lobby. Amigo: só ele vai pro lobby (o banco só deixa o líder mudar a sala) e espera o líder começar outra.
$("oFimDeNovo").onclick = () => { if (!ON) return;
  if (ON.host === ON.uid) return FB.update(oRef(ON.code), { "meta/state":"lobby", game:{ cfg:oCfg() } });
  ON.fimSaiu = true; if (ON.room) oDesenha(ON.room); };
$("oFimSair").onclick = () => oSai(false);
function oRankDesenha(titulo, linhas){ $("oRank").innerHTML = `<div class="rt">${titulo}</div>` + linhas.map((x, i) =>
  `<div class="rl${x.me ? " me" : ""}${x.out ? " out" : ""}"><b>${i + 1}</b><span>${esc(x.nome)}</span><em>${x.txt}</em></div>`).join(""); show("oRank", true); }

/* ----- MASMORRA (30/11, pedido dele: substitui a CORRIDA; o id do modo continua "corrida" pra não mexer nas regras do Firebase) -----
   Cada um joga no seu ritmo. A cada andar: 3 portas. Fácil x1 (15 s, −3 ❤), média x3 (20 s, −2 ❤), difícil x5 (25 s, −1 ❤).
   Errar não custa nada; o tempo da porta acabar tira as vidas dela. Começa com 5 ❤; acabou = fora. Ganha quem fizer mais pontos.
   Perguntas: BANCO_MASMORRA (perguntas-masmorra.js), só daqui. Na versão 1 só vale o que está na lista (não confere na Wikipédia). */
const MASM_VIDAS = 5;
const PORTAS = [{ nv:"facil", mult:1, seg:15, vid:3, cor:"#86c24f" }, { nv:"media", mult:3, seg:20, vid:2, cor:"#f2a93b" }, { nv:"dificil", mult:5, seg:25, vid:1, cor:"#ff5a36" }];   // 30/11 (pedido dele): vidas invertidas, quem foge pra fácil arrisca mais
const MASM_Q = {};
// a cena recebe do jogo: o bicho vestido, os textos, "menos animação", as portas e os desenhos da sala secreta
if (window.MASM_CENA) {   // se masmorra-cena.js não carregar, os outros modos continuam funcionando
MASM_CENA.opcoes({ bicho:(pose, esc) => V6.bicho(pose, esc), tr:(k, v) => tr(k, v), reduz:REDUZ,
  cores:{ facil:PORTAS[0].cor, media:PORTAS[1].cor, dificil:PORTAS[2].cor }, portas:PORTAS.map(({ nv, mult, seg, vid }) => ({ nv, mult, seg, vid })),
  extras:{ naja:() => { const c = document.createElement("canvas"); sPaint(c, naja(), 4); return c; }, toupeiraAntiga:() => { window.TOUPIX_ANTIGA = 1; try { return V6.bicho(undefined, 4, { bicho:"toupmarrom" }); } finally { window.TOUPIX_ANTIGA = 0; } } } });   // 30/11b: a sala secreta continua mostrando o desenho de antes
window.TOUPIX_BICHO = (pose, esc, uso) => V6.bicho(pose, esc, uso);   // Masmorra 2 (07/12): a cena desenha o bicho de cada jogador (e a prévia usa)
MASM_CENA.monta(document.body);
}
/* 30/11b (pedido do Mateus): cena própria do modo VELOCIDADE (vel-cena.js): a corrida dos bichos. Sem o arquivo, o modo fica como era. */
if (window.VEL_CENA) { try { VEL_CENA.opcoes({ bicho:(pose, esc, uso) => V6.bicho(pose, esc, uso), reduz:REDUZ, agora:() => FB.now(), lang:() => CFG.lang, fmtSeg:ms => fmtSeg(ms) }); VEL_CENA.monta(document.body); } catch (e) { console.error("[vel-cena]", e); } }
function velCenaAtualiza(r){   // só LÊ a sala: pontos, quem já respondeu nesta rodada e o resultado
  if (!window.VEL_CENA) return;
  try { const g = r.game, pl = r.players || {}, lv = r.live || {};
    if (!ON.velCena) { ON.velCena = true; document.body.classList.add("velcena"); VEL_CENA.entra(); }
    VEL_CENA.atualiza({ modo:g.modo, rodada:g.round, total:g.cfg.rod, tempo:g.cfg.tempo, fase:g.phase, t0:g.t0, fim:g.fim, n:g.order.length, res:g.res || null,
      jog:g.order.filter(u => pl[u]).map(u => { const x = oViva(lv, u, "vl", g); return { u, nome:pl[u].name, eu:u === ON.uid, pts:(g.pts || {})[u] || 0, ok:!!(x && x.r === g.round) }; }) });
  } catch (e) { console.error("[vel-cena]", e); }
}
const masmLiga = () => { document.body.classList.add("masmorra"); MASM_CENA.mostra(true); MASM_CENA.redimensiona(innerWidth, innerHeight); masmPosRank(); };
// no celular o ranking fica na parede, logo acima das portas (embaixo fica a toupeira): guarda a altura do topo das portas
const masmPosRank = () => { try { const L = MASM_CENA.layout(innerWidth, innerHeight), y = L.portas[0].y, qp = L.bandeira.y + L.bandeira.h + 14, st = document.body.style; st.setProperty("--masmPortaY", y + "px"); st.setProperty("--masmQpY", qp + "px"); document.body.classList.toggle("masmBaixa", y - qp - 156 < 90); } catch (e) {} };
addEventListener("resize", () => { if (document.body.classList.contains("masmorra")) masmPosRank(); });
/* ----- MASMORRA 2 (07/12): todo mundo no MESMO andar. O celular do LÍDER roda a regra (masmorra-juntos.js) e grava em game.m;
   cada celular só segue game.m e grava o próprio live/ID/c = { g, d, n, x, p:{a,i,t} pedido de porta, r:{a,k,t} resultado, ap aparência }.
   As vidas oficiais são as do líder (game.m.v). Desenho: docs/superpowers/specs/2026-12-07-masmorra-juntos-design.md ----- */
// quem não mandou a própria aparência aparece com o bicho sorteado pelo código (mesma conta do modos-mais.js)
const masmVisual = u => { const B = ["toupeira","toupmarrom","tatu","coelho","raposa","texugo","pinguim","capivara","gato","caramelo","sapo","coruja","jabuti","panda","dino"], C = ["capacete","capAzul","capRosa","capVerde","capRoxo","capPreto"];
  let h = 2166136261; const s = String(u); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h >>>= 0;
  return { bicho:B[h % B.length], chapeu:C[(h >>> 8) % C.length], rosto:"semRosto" }; };
// a minha aparência (bicho + roupas da loja), com os padrões preenchidos (o banco apaga objeto vazio)
const masmAp = () => { try { return Object.fromEntries(V6.GRUPOS.map(([k]) => [k, V6.emUso(k)])); } catch (e) { return null; } };
if (window.MASM_CENA) MASM_CENA.opcoes({ bichoDe:(ap, u) => V6.bicho(undefined, 4, ap || masmVisual(u)) });
const masmCor = t => { const c = (TIERS[t] || TIERS[0]).col; return c === "rainbow" ? "#ffd257" : c; };
// líder: sorteia 1 pergunta do nível, sem repetir na partida (acabou = repete)
function masmSorteia(nv, usados){
  const B = typeof BANCO_MASMORRA === "undefined" ? [] : BANCO_MASMORRA, us = new Set(usados || []);
  const todas = B.filter(p => p.nv === nv && (CFG.lang === "pt" || p.en)), livres = todas.filter(p => !us.has(p.id)), L = livres.length ? livres : todas;
  return L.length ? L[Math.floor(Math.random() * L.length)].id : null;
}
const masmPergunta = id => { if (id == null) return null; if (MASM_Q[id]) return MASM_Q[id]; if (typeof id === "string" && id.startsWith("#")) return mesaPergunta(id);   // # = pergunta do banco geral (js/masmorra-mesa.js)
  const p = (typeof BANCO_MASMORRA === "undefined" ? [] : BANCO_MASMORRA).find(x => x.id === id) || masmPerguntasNatal().find(x => x.id === id); return p ? (MASM_Q[id] = prepara(p, { fechada:true })) : null; };
// 24/12 (pedido do quito): sem tempo de partida (cfg.tempo 0), a Masmorra só acaba quando todo mundo cai ou o líder encerra.
// game.fim continua no banco, bem longe, pra quem estiver com a página aberta de antes
const MASM_SEM_TEMPO = 86400, masmFimDe = g => g.cfg.tempo ? g.fim : Infinity;
function corridaComeca(ids, c){   // só o líder. 9 s de contagem: cabe a entrada (floresta → portão → elevador)
  const t0 = FB.now() + 9000; c.tempo = mesaLigada() ? 0 : Math.max(240, c.tempo || 240); c.vidas = c.vidasM ?? MASM_VIDAS;   // tempo 0 = sem tempo de partida (só chefões)
  FB.update(oRef(ON.code), { "meta/state":"play", game:{ modo:"corrida", cfg:c, order:ids, round:1, phase:"go", t0, gid:t0, fim:t0 + (c.tempo || MASM_SEM_TEMPO)*1000 } });
  oGarante();
}
// ENCERRAR (só o líder vê; precisa de dois toques): com vidas infinitas é o único jeito de chegar no placar final
{ const b = document.createElement("button"); b.id = "oEncerra"; b.type = "button"; b.className = "btn ghost hide"; $("oQuit").after(b); }
$("oEncerra").onclick = () => { const g = ON && ON.room && ON.room.game, b = $("oEncerra"); if (!g || ON.host !== ON.uid || g.phase !== "go") return; try { SOM.clique(); } catch (e) {}
  const pinta = s => { ON && (ON.certeza = s); b.classList.toggle("lava", s); b.classList.toggle("ghost", !s); b.textContent = tr(s ? "oEncerraM" : "oEncerra"); };
  if (!ON.certeza) { pinta(true); clearTimeout(b.volta); b.volta = setTimeout(() => pinta(false), 3000); return; }
  clearTimeout(b.volta); pinta(false); show("oEncerra", false); ON.fimMandado = g.t0; FB.update(oGame(), { phase:"fim" }); };
const masmVidaDe = (g, u) => { const vid = g.cfg.vidas || 0, m = g.m; return m && !m.inf ? ((m.v || {})[u] ?? vid) : vid; };
function corridaTela(r){
  const g = r.game, eu = ON.uid, joga = g.order.includes(eu), pl = r.players || {}, lv = r.live || {}, vid = g.cfg.vidas || 0;
  if (!ON.jogo) { ON.jogo = true; oEntraCena();
    if (joga) corridaEntra(g); else { masmLiga(); MASM_CENA.assistir(); $("cdown").innerHTML = tr("rSpect"); show("cdown", true); } }
  if (!ON.solo) oRankDesenha(`🏰 ${tr("cRound")}`, g.order.filter(u => pl[u]).map(u => { const x = oViva(lv, u, "c", g) || {}, v = masmVidaDe(g, u);
    return { nome:pl[u].name, me:u === eu, out:!!(vid && v <= 0), d:x.d || 0, txt:`${tr("rPts", { n:fmtL(x.d || 0) })}${vid ? " " + "❤".repeat(Math.max(0, v)) : ""}` }; }).sort((a, b) => b.d - a.d));
  show("oEncerra", !ON.solo && ON.host === eu && !g.cfg.tempo); if (!ON.certeza) $("oEncerra").textContent = tr("oEncerra");
  if (joga && RACE && g.m) { try { masmSegue(g, r); } catch (e) { console.error("[masmorra]", e); } }
  if (ON.host === eu) corridaTick(g);
}
function corridaEntra(g){
  race = true; free = false; comp = false;
  RACE = { g, i:-1, t0:g.t0, fimTotal:masmFimDe(g), fim:Infinity, tot:15, vid:(g.cfg.vidas || 0) > 0, acabou:false, andar:0, fase:"", porta:null, portaI:null,
    p:null, r:null, ap:masmAp(), m:null, vAntes:{}, vistos:new Set(), fantasma:false };
  vidas = g.cfg.vidas || 0; pulos = 0; score = 0; log = []; qi = -1; USADAS.clear(); tw = null; lines = null; chip = null; lastCd = 0;
  $("squares").innerHTML = ""; $("hDig").textContent = tr("cRound"); moleD = -SURF; hopV = 0;
  masmLiga(); MASM_CENA.novaPartida(); RACE.vidasMax = vidas;
  const pl = (ON.room && ON.room.players) || {}, jog = g.order.filter(u => pl[u]).map(u => ({ u, nome:pl[u].name, eu:u === ON.uid, ap:u === ON.uid ? RACE.ap : null }));
  const falta = RACE.t0 - FB.now(); if (falta > 1500) MASM_CENA.entrada(jog, Math.min(8700, falta - 300)); else if (ON.solo) MASM_CENA.desce(Math.max(300, falta), jog);   // todos chegam pela floresta e descem no elevador (dentro da contagem)
  mode = "raceWait"; corridaPublica();
}
function corridaEspera(){   // contagem até a largada (o relógio é o do servidor, igual pra todo mundo)
  const s = (RACE.t0 - FB.now()) / 1000;
  if (s > 0) { const n = Math.ceil(s); $("cdown").innerHTML = tr("count", { n }); show("cdown", true); if (n !== lastCd) { lastCd = n; if (n <= 3) SOM.conta(false); } return; }
  show("cdown", false); SOM.conta(true); mode = "masmEspera";   // o líder abre o andar 1 (game.m) logo depois
  const g = ON && ON.room && ON.room.game; if (g && g.m && g.gid === RACE.g.gid) masmSegue(g, ON.room);
}
const masmRelogio = () => { if (!isFinite(RACE.fimTotal)) return ""; const s = Math.max(0, Math.ceil((RACE.fimTotal - FB.now()) / 1000)); return `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const masmTopo = () => `${tr("mAndar", { n:RACE.andar })} · ${RACE.vid ? "❤".repeat(Math.max(0, vidas)) : "❤ ∞"}${(x => x && ` · ${x}`)(ON && ON.solo ? soTopo() : masmRelogio())}${RACE.penal && (mode === "ask" || mode === "check") ? ` · ${tr("mPenal")}` : ""}`;
// embaixo, enquanto escolhe: "ESCOLHA UMA PORTA · VAGAS POR PORTA: 2 · ⏱ 3:12 · 1.240 pts" (escolheu = "ESPERANDO OS OUTROS…")
function masmRodape(){ if (!RACE || mode !== "porta") return; const m = RACE.m, tenho = !!m && ((m.o || {})[ON.uid] != null || !!(RACE.p && RACE.p.a === m.a));
  $("cdown").innerHTML = `${tenho ? tr("mEsperando") : tr("mEscolha") + (m ? " · " + tr("mVagas", { n:m.vg }) : "")} · ${masmRelogio()} · ${tr("rPts", { n:fmtL(score) })}`; show("cdown", true); }
const masmTem = nv => typeof BANCO_MASMORRA !== "undefined" && BANCO_MASMORRA.some(p => p.nv === nv && (CFG.lang === "pt" || p.en));
// o celular segue o andar que o líder gravou em game.m (cada fase acontece 1 vez por andar, na ordem)
function masmSegue(g, r){
  const m = g.m; if (!RACE || RACE.acabou || !m || g.gid !== RACE.g.gid) return;
  if (mode === "raceWait") { show("cdown", false); mode = "masmEspera"; }
  premioOlha(g, r);
  if (m.pk) return mesaSegue(g, r);   // 24/12: só chefões, com mão de pôquer (js/masmorra-mesa.js)
  RACE.m = m; if (m.hp && !(m.f === "luta" || RACE.andar === m.a)) return;   // cheguei no fim da luta: espero o próximo andar
  if (m.a !== RACE.andar) masmAndar(g, r);
  if (m.hp) { if (RACE.fase === "luta") masmGolpes(g, r); if (m.f === "luta") return; if (RACE.fase === "luta") masmLutaRes(g, r); if (m.f === "desce" && RACE.fase === "res") masmDesce(); return; }   // CHEFÃO
  masmEstado(m);
  if (m.f === "esc") return;
  if (RACE.fase === "esc") masmPerg(m);
  masmAcertos(g, r);
  if (m.f === "perg") return;
  if (RACE.fase === "perg") masmRes(g, r);
  if (m.f === "desce" && RACE.fase === "res") masmDesce();
}
function masmAndar(g, r){   // andar novo: a sala do líder, todos lado a lado, 5 s pra escolher a porta
  const m = g.m, eu = ON.uid, pl = r.players || {}, lv = r.live || {}, vivo = u => MASM_JUNTOS.vivo(m, u);
  Object.assign(RACE, { andar:m.a, fase:"esc", p:null, r:null, porta:null, portaI:null, penal:false, fim:Infinity, vAntes:{ ...(m.v || {}) }, vistos:new Set(), passando:false, desceu:false });
  if (!m.inf) vidas = (m.v || {})[eu] ?? 0;
  Object.assign(RACE, { extra:null, luta:null, h:null, vExtra:{} }); document.body.classList.remove("masmLuta");
  if (!vivo(eu) && !RACE.fantasma) masmFantasma();
  if (vivo(eu) && RACE.fantasma) RACE.fantasma = false;   // a sala venceu o chefão: voltei
  mode = RACE.fantasma ? "raceFantasma" : "porta"; RACE.portaT = performance.now();
  ["qp","bar","bSkip","masm"].forEach(id => show(id, false)); $("hDig").textContent = masmTopo();
  const jog = g.order.filter(u => pl[u]).map(u => { const c = oViva(lv, u, "c", g) || {}; return { u, nome:pl[u].name, eu:u === eu, vivo:vivo(u), ap:u === eu ? RACE.ap : (c.ap || null) }; });
  MASM_CENA.andar({ andar:m.a, sala:m.s, vagas:m.vg, jogadores:jog, fimEscolha:performance.now() + Math.max(0, m.t - FB.now()), vidas, vidasMax:m.vm || RACE.vidasMax || vidas, inf:!RACE.vid, chefe:m.hp ? { max:m.hp, hp:m.hv, dur:m.t - m.t0, tipo:m.bx, mesa:!!m.pk, deus:!!m.de } : null, aoEscolher:i => masmEscolhe(i) });
  try { document.activeElement.blur(); } catch (e) {}   // sem foco automático: um Enter atrasado não abre porta sozinho
  if (m.pk) return;
  if (m.hp) return masmLuta(m);
  if (RACE.fantasma) { $("cdown").innerHTML = `${tr("cOut")} · ${tr("rPts", { n:fmtL(score) })}`; show("cdown", true); } else masmRodape();
}
/* ----- CHEFÃO (23/12, pedido do quito): a cada 5 andares a sala toda responde a MESMA pergunta. Cada resposta diferente tira vida dele (a rara tira mais)
   e vale os pontos dela; resposta que alguém já deu não conta. Quem está sem vidas também ataca. Venceram = +CHEFE_PREMIO pra quem acertou
   pelo menos uma e quem morreu volta com 1 vida. O tempo acabou = −1 vida pra todo mundo. A regra e os números: masmorra-juntos.js. ----- */
const CHEFE_PREMIO = 100;
// sorteia o chefão sem repetir na partida (os que já vieram ficam em usados, com @ na frente). No evento de Natal (dados-natal.js) o KRAMPUS
// entra no sorteio, com mais chance que os outros (KRAMPUS_CHANCE) e pergunta de Natal.
const KRAMPUS_CHANCE = .4;
const masmPerguntasNatal = () => typeof NATAL_PERGUNTAS === "undefined" ? [] : NATAL_PERGUNTAS;
function masmSorteiaChefe(usados){   // pergunta com bastante resposta, pra não faltar pra ninguém
  const sobra = L => { const x = L.filter(c => !(usados || []).includes("@" + c.id)); return x.length ? x : L; }, sorteio = L => L[Math.floor(Math.random() * L.length)];
  if (window.NATAL && NATAL.on && !(usados || []).includes("@krampus") && Math.random() < KRAMPUS_CHANCE) { const N = masmPerguntasNatal().filter(p => (CFG.lang === "pt" || p.en) && (p.c || []).length + (p.r || []).length >= 22); if (N.length) return { id:sorteio(N).id, bx:"krampus" }; }
  const bx = sorteio(sobra(MASM_CHEFE.LISTA)).id;
  const us = new Set(usados || []), B = (typeof BANCO_MASMORRA === "undefined" ? [] : BANCO_MASMORRA).filter(p => p.nv === "media" && (CFG.lang === "pt" || p.en) && NIV.reduce((s, k) => s + (p[k] || []).length, 0) >= 42), L = B.filter(p => !us.has(p.id)), X = L.length ? L : B;
  return X.length ? { id:X[Math.floor(Math.random() * X.length)].id, bx } : null;
}
const masmDiz = html => { $("msg").innerHTML = `<span class="mBom">${html}</span>`; };   // aviso bom (dourado) no lugar do aviso de erro
const masmLimpaResp = () => { $("ans").value = ""; $("ans").focus(); };
const masmTopoChefe = () => { if (RACE && RACE.luta) MASM_CENA.chefeTopo($("qp").getBoundingClientRect().bottom); };
addEventListener("resize", masmTopoChefe);
function masmLuta(m){
  const Q = masmPergunta((m.q || [])[0]); RACE.fase = "luta"; if (!Q) return;
  RACE.luta = { g:{ ...(m.g || {}) }, n:{} }; RACE.h = { a:m.a, l:{} }; RACE.i++; qi = RACE.i; curQ = Q; lines = null; chip = null;
  document.body.classList.add("masmLuta"); $("qTag").textContent = etiqueta(Q); $("qText").textContent = qTxt(Q); nota(Q);
  RACE.tot = (m.t - m.t0) / 1000; RACE.fim = Math.min(m.t, RACE.fimTotal);
  ask((RACE.fim - FB.now()) / 1000); $("ans").placeholder = tr("mAtaque"); $("qLabel").textContent = masmTopo(); show("qp", true); show("bSkip", false); $("bar").classList.remove("pula");
  masmDiz(tr("mChefeDica")); masmTopoChefe(); SOM.urro(REDUZ ? 0 : .75); if (m.bx === "krampus") SOM.guizos(); vib([60, 690, 260]);
}
function masmGolpes(g, r){   // junta os golpes de todo mundo: barra de vida do chefão e a resposta de cada um no balão
  const m = g.m, lv = r.live || {}, L = RACE.luta; if (!L) return;
  Object.assign(L.g, m.g || {}, RACE.h.l);
  g.order.forEach(u => { if (u === ON.uid) return; const c = oViva(lv, u, "c", g), h = c && c.h; if (!h || h.a !== m.a) return;
    Object.entries(h.l || {}).forEach(([k, t]) => { if (L.n[u + k]) return; L.n[u + k] = 1; const a = curQ.lista[+k.slice(1)]; if (!(k in L.g) || (m.g || {})[k] != null) L.g[k] = t; if (a) MASM_CENA.chefeGolpe(u, MASM_JUNTOS.GOLPE[t] || 1, aTxt(a), masmCor(t)); }); });
  MASM_CENA.chefeVida(m.hp - MASM_JUNTOS.danoTotal(L.g));
}
function corridaGolpe(a){
  const k = "k" + a.i, L = RACE.luta, T = TIERS[a.tier], d = MASM_JUNTOS.GOLPE[a.tier];
  if (k in L.g) return erroResp(tr("mJaDisse", { name:aTxt(a) }));   // outra pessoa já usou essa
  L.g[k] = a.tier; RACE.h.l[k] = a.tier; score += T.pts; log.push({ id:curQ.id, k:a.chaves[0], n:a.nome, ne:a.en || null, t:a.tier, x:1 });
  EST.tiers[a.tier] = (EST.tiers[a.tier] || 0) + 1; grava(KEY.est, EST); SOM.pousa(a.tier); vib(25); corridaPublica();
  masmDiz(`${esc(aTxt(a))} · −${d} · +${T.pts} ${tr("pts")}`); masmLimpaResp();
  MASM_CENA.chefeGolpe(ON.uid, d, aTxt(a), masmCor(a.tier)); MASM_CENA.chefeVida(RACE.m.hp - MASM_JUNTOS.danoTotal(L.g));
}
function masmLutaRes(g, r){   // a luta acabou: prêmio ou dano, e todo mundo passa pela porta do meio
  const m = g.m, eu = ON.uid, andar = m.a, win = !!m.win, bati = RACE.mesa ? RACE.mesa.bati : Object.keys(RACE.h.l).length > 0, antes = vidas, eraFantasma = RACE.fantasma;
  RACE.fase = "res"; RACE.fim = Infinity; RACE.luta = null; RACE.mesa = null; mode = "raceMsg"; ["bar","qp"].forEach(id => show(id, false)); $("ans").blur();
  if (!m.inf) { vidas = (m.v || {})[eu] ?? 0; if (!win) Object.keys(m.v || {}).forEach(u => { const a = RACE.vAntes[u] ?? 0, d = m.v[u]; if (d < a) MASM_CENA.evento(u, "dano", { antes:a, depois:d }); });
    else Object.keys(m.v || {}).forEach(u => { if (m.v[u] > (RACE.vAntes[u] ?? 0)) MASM_CENA.chefeDiz(u, "+1 ❤", "#ff9aac"); }); }   // o cálice da roleta, ou quem voltou do além
  let caiu = ""; if (win) { if (bati) { score += CHEFE_PREMIO; const nova = albumConta(m.bx); caiu = premioSorteia(m); if (caiu) caiu = "🎁 " + caiu; if (nova && !(RACE.it && RACE.it.a === m.a)) caiu = `📖 <b>${tr("mAlbNovo")}</b>`; } const te = (m.te || {})[eu]; if (te && te !== "nada") caiu = `💰 <b>${tr("mTesouro")}</b>: ${te === "vida" ? "+1 ❤" : tr("mIt_" + te)}${caiu ? ` · ${caiu}` : ""}`; if (eraFantasma && vidas > 0) RACE.fantasma = false; SOM.pousa(5); vib([40, 50, 120]); } else { SOM.urro(); SOM.bote(); vib([60, 40, 200]); }
  MASM_CENA.chefeFim(win);
  $("cdown").innerHTML = win ? `<b>${m.pk ? mesaVitoria(m) : tr("mVenceu")}</b>${bati ? ` · +${CHEFE_PREMIO}` : ""}${caiu ? ` · <span style="display:inline-block">${caiu}</span>` : ""}${eraFantasma && vidas > 0 ? ` · ${tr("mVoltou")}` : ""}` : `${tr("mPerdeu")}${!m.inf && vidas < antes ? " · −1 ❤" : ""}`; show("cdown", true); corridaPublica();
  RACE.passando = true; const mapa = Object.fromEntries(g.order.map(u => [u, { k:1, cor:win ? "#ffd257" : null }]));
  setTimeout(() => { if (!RACE || RACE.andar !== andar || RACE.acabou || RACE.fechando) return;
    MASM_CENA.passa(mapa).then(() => { if (!RACE || RACE.andar !== andar) return; RACE.passando = false; if (RACE.fase === "desce") masmDesce(); }); }, 1300);
  if (!m.inf && vidas <= 0 && !RACE.fantasma) masmFantasma();
  $("hDig").textContent = masmTopo();
}
/* ----- RESPOSTAS EXTRAS (23/12, pedido do quito): abriu a porta e ainda tem gente respondendo? Continua dando respostas da mesma pergunta
   até o andar fechar. Cada uma vale metade dos pontos dela, sem o multiplicador da porta. Não custa vida. ----- */
const masmPtsExtra = t => Math.ceil(TIERS[t].pts / 2);
function masmExtra(msg){   // true = entrei nas extras; false = ninguém mais está respondendo
  const g = ON && ON.room && ON.room.game, m = RACE.m, lv = (ON.room || {}).live || {}, pl = (ON.room || {}).players || {}; if (!g || !m || m.f !== "perg") return false;
  const falta = Object.keys(m.o || {}).some(u => { if (u === ON.uid || !pl[u]) return false; const c = oViva(lv, u, "c", g); return !(c && c.r && c.r.a === m.a); });
  const fim = Math.min(m.t - MASM_JUNTOS.MARGEM_MS, RACE.fimTotal), resta = (fim - FB.now()) / 1000; if (!falta || resta < 1.5) return false;
  RACE.extra = { n:0, p:0 }; RACE.penal = false; RACE.fim = fim; RACE.tot = resta; ask(resta); show("bSkip", false); $("bar").classList.remove("pula"); $("ans").placeholder = tr("mMais"); masmDiz(msg); return true;
}
function corridaExtra(a){
  const pts = masmPtsExtra(a.tier), X = RACE.extra; X.n++; X.p += pts; score += pts; log.push({ id:curQ.id, k:a.chaves[0], n:a.nome, ne:a.en || null, t:a.tier, x:1 });
  EST.tiers[a.tier] = (EST.tiers[a.tier] || 0) + 1; grava(KEY.est, EST); SOM.pousa(a.tier); vib(25);
  RACE.r = { ...RACE.r, x:X.n, y:a.tier }; corridaPublica(); masmDiz(`${esc(aTxt(a))} · +${pts} ${tr("pts")}`); masmLimpaResp();
  MASM_CENA.evento(ON.uid, "acerto", { txt:"+" + pts, cor:masmCor(a.tier) });
}
function masmEstado(m){   // quem está em qual porta, vagas que sobram; minha porta lotou = escolho outra
  const o = m.o || {}, livres = [0, 1, 2].map(i => m.vg - Object.values(o).filter(k => k === i).length);
  RACE.livres = livres; MASM_CENA.estado({ o, cheias:livres.map(l => l <= 0), livres });
  if (RACE.p && RACE.p.a === m.a && o[ON.uid] == null && livres[RACE.p.i] <= 0) RACE.p = null;   // LOTOU! (a cena mostra o balão)
}
function masmEscolhe(i){   // toquei numa porta: pede a vaga pro líder (a toupeira já corre na hora)
  const m = RACE && RACE.m;
  if (!m || RACE.acabou || RACE.fantasma || mode !== "porta" || RACE.fase !== "esc" || m.f !== "esc" || m.a !== RACE.andar || FB.now() > m.t) return false;   // false = a cena deixa tocar de novo
  if ((m.o || {})[ON.uid] != null || (RACE.p && RACE.p.a === m.a) || !(i >= 0 && i <= 2) || (RACE.livres || [1, 1, 1])[i] <= 0) return false;
  RACE.p = { a:m.a, i, t:FB.now() }; SOM.clique(); corridaPublica(); masmRodape(); return true;
}
function masmPerg(m){   // começou a PERGUNTA: cada um responde a da sua porta, todos ao mesmo tempo
  const eu = ON.uid, i = (m.o || {})[eu]; RACE.fase = "perg";
  if (RACE.fantasma || i == null) return;
  const Q = masmPergunta((m.q || [])[i]); if (!Q) return;
  const P = PORTAS[i], prazo = MASM_JUNTOS.prazoDoJogador(m, eu, PORTAS);
  RACE.porta = P; RACE.portaI = i; RACE.penal = !!(m.pz || {})[eu]; RACE.i++; qi = RACE.i; curQ = Q; lines = null; chip = null; show("masm", false); show("cdown", false);
  if (RACE.penal) MASM_CENA.evento(eu, "penal");
  $("qTag").textContent = etiqueta(curQ); $("qText").textContent = qTxt(curQ); nota(curQ);
  RACE.tot = prazo / 1000; RACE.fim = Math.min((m.t0 || FB.now()) + prazo, RACE.fimTotal);
  $("ans").placeholder = tr("ph"); ask((RACE.fim - FB.now()) / 1000); $("qLabel").textContent = masmTopo(); $("hDig").textContent = masmTopo(); show("qp", true);
  show("bSkip", false); $("bar").classList.remove("pula");
}
function masmAcertos(g, r){   // balão em cima de quem acertou (só o acerto e a raridade, nunca o que a pessoa digitou)
  const m = g.m, lv = r.live || {};
  Object.keys(m.o || {}).forEach(u => { const c = oViva(lv, u, "c", g);
    if (RACE.vistos.has(u)) { const x = c && c.r && c.r.a === m.a && c.r.x; if (u !== ON.uid && x && x !== RACE.vExtra[u]) { RACE.vExtra[u] = x; MASM_CENA.evento(u, "acerto", { txt:"+" + masmPtsExtra(c.r.y), cor:masmCor(c.r.y) }); } return; }
    if (c && c.r && c.r.a === m.a && c.r.k === 1) { RACE.vistos.add(u); MASM_CENA.evento(u, "acerto", { txt:L10("tiers")[c.r.t] || "✓", cor:masmCor(c.r.t) }); } });
}
function masmRes(g, r){   // RESULTADO: o líder tirou as vidas de quem não acertou; cada um passa pela sua porta
  const m = g.m, eu = ON.uid, lv = r.live || {}, andar = m.a; RACE.fase = "res"; RACE.fim = Infinity;
  if (mode === "ask" || mode === "check") { mode = "raceMsg"; show("bar", false); show("qp", false); $("ans").blur(); }
  if (RACE.extra) { const X = RACE.extra; $("cdown").innerHTML = X.n ? tr(X.n === 1 ? "mExtra1" : "mExtraN", { n:X.n, p:X.p }) : tr("mFechou"); show("cdown", true); }
  if (!m.inf) {
    Object.keys(m.o || {}).forEach(u => { const a = RACE.vAntes[u] ?? 0, d = (m.v || {})[u] ?? 0; if (d < a) MASM_CENA.evento(u, "dano", { antes:a, depois:d }); });
    const antes = vidas; vidas = (m.v || {})[eu] ?? 0; if (vidas < antes) vib([60, 40, 60]);
  }
  const mapa = {}; Object.entries(m.o || {}).forEach(([u, i]) => { const c = oViva(lv, u, "c", g), ok = !!(c && c.r && c.r.a === andar && c.r.k === 1); mapa[u] = { k:i, cor:ok ? masmCor(c.r.t) : null }; });
  RACE.passando = true;
  MASM_CENA.passa(mapa).then(() => { if (!RACE || RACE.andar !== andar) return; RACE.passando = false; if (RACE.fase === "desce") masmDesce(); });
  if (!m.inf && vidas <= 0 && !RACE.fantasma) masmFantasma();
  $("hDig").textContent = masmTopo();
}
function masmDesce(){ RACE.fase = "desce"; if (RACE.passando || RACE.desceu || RACE.acabou) return; RACE.desceu = true; MASM_CENA.desce(MASM_JUNTOS.DESCE_MS); }
function masmFantasma(){   // sem vidas: vira fantasma e continua vendo a masmorra
  RACE.fantasma = true; RACE.fim = Infinity; SOM.sem(); ["bar","qp","bSkip"].forEach(id => show(id, false));
  if (mode === "ask" || mode === "check" || mode === "porta") mode = "raceFantasma";
  $("cdown").innerHTML = `${tr(ON.solo ? "mSoCaiu" : "cOut")} · ${tr("rPts", { n:fmtL(score) })} · ${tr("mAndar", { n:RACE.andar })}`; show("cdown", true); corridaPublica();
}
function corridaAcertou(a){
  if (RACE.mesa) return mesaJoga(a);
  if (RACE.luta) return corridaGolpe(a);
  if (RACE.extra) return corridaExtra(a);
    // pontos da raridade × multiplicador da porta; espera os outros (o líder abre as portas)
  const T = TIERS[a.tier], P = RACE.porta || PORTAS[0], pts = T.pts*P.mult, entrada = { id:curQ.id, k:a.chaves[0], n:a.nome, ne:a.en || null, t:a.tier };
  score += pts; log.push(entrada); SOM.pousa(a.tier); vib(25); happy = true;
  EST.tiers[a.tier] = (EST.tiers[a.tier] || 0) + 1; grava(KEY.est, EST);
  RACE.r = { a:RACE.andar, k:1, t:a.tier }; RACE.vistos.add(ON.uid); corridaPublica();
  MASM_CENA.evento(ON.uid, "acerto", { txt:L10("tiers")[a.tier], cor:masmCor(a.tier) });
  if (masmExtra(tr("mAbriu", { p:pts }))) return;
  RACE.fim = Infinity; mode = "raceMsg"; show("bar", false); show("qp", false); $("ans").blur();
  $("cdown").innerHTML = `“${esc(aTxt(a))}” · <b>${L10("tiers")[a.tier]}</b> · ${T.pts} × ${P.mult} = +${pts} · ${tr("mEsperando")}`; show("cdown", true);
}
function corridaPublica(){ if (!ON || !RACE) return; const c = { g:RACE.g.gid, d:score, n:RACE.andar || 0, x:RACE.acabou || RACE.fantasma ? 1 : 0 };
  if (RACE.p) c.p = RACE.p; if (RACE.r) c.r = RACE.r; if (RACE.h) c.h = RACE.h; if (RACE.vt) c.vt = RACE.vt; if (RACE.ap) c.ap = RACE.ap; if (RACE.it) c.it = RACE.it;
  FB.update(oRef(`${ON.code}/live/${ON.uid}`), { c }); }
function corridaParou(txt){ RACE.acabou = true; RACE.fim = Infinity; RACE.fimTotal = Infinity; mode = "raceFim"; ["bar","qp","bSkip","masm"].forEach(id => show(id, false)); $("cdown").innerHTML = txt; show("cdown", true); corridaPublica(); }
function corridaSemVida(){ if (!RACE || RACE.acabou) return; if (!RACE.fantasma) masmFantasma(); }
// a partida acabou (o líder manda a tela final): com portas, as grades fecham; só com chefões não tem porta nenhuma na sala, então ela escurece
function corridaFimTempo(){ if (!RACE || RACE.acabou || RACE.fechando) return; RACE.fechando = true; SOM.sem(); vib(60);
  mode = "raceMsg"; RACE.fim = Infinity; ["bar","qp","bSkip","oEncerra"].forEach(id => show(id, false)); $("ans").blur(); const portas = RACE.m ? !RACE.m.pk : !mesaLigada();
  const txt = `${tr(portas ? "cEnd" : "mSoFim")} · ${tr("rPts", { n:fmtL(score) })} · ${tr("mAndar", { n:RACE.andar })}`;
  (portas ? MASM_CENA.fecha() : MASM_CENA.apaga()).then(() => { if (RACE && !RACE.acabou) corridaParou(txt); }); }
function corridaAcabou(){   // o MEU tempo da porta acabou: aviso o líder (quem tira a vida é ele, no fim da pergunta)
  if (!RACE || RACE.acabou) return;
  if (FB.now() >= RACE.fimTotal) return corridaFimTempo();
  if (mode !== "ask") { RACE.fim = Infinity; return; }
  if (RACE.mesa) return mesaTempo();
  if (RACE.extra || RACE.luta) { RACE.fim = Infinity; mode = "raceMsg"; show("bar", false); show("qp", false); $("ans").blur(); $("cdown").innerHTML = tr("mFechou"); show("cdown", true); return; }   // extras e chefão: aqui o tempo não tira vida
  RACE.fim = Infinity; mode = "raceMsg"; show("bar", false); $("ans").blur(); log.push(null); SOM.sem(); vib([60, 40, 60]); show("qp", false);
  $("cdown").innerHTML = `${tr("mTempo")}${RACE.vid ? ` · −${(RACE.porta || PORTAS[0]).vid} ❤` : ""} · ${tr("mEsperando")}`; show("cdown", true);
  RACE.r = { a:RACE.andar, k:2, t:0 }; corridaPublica();
}
// LÍDER: roda a regra do andar e grava em game.m. Um líder novo (oAssume) continua do mesmo ponto: tudo vem de game.m + live + hora do servidor.
const masmCtx = (g, vivos) => ({ portas:PORTAS, vivos, sorteia:masmSorteia, sorteiaChefe:window.MASM_CHEFE ? masmSorteiaChefe : null, fimPartida:g.fim, salaDoAndar:(a, usada) => MASM_CENA.salaDoAndar(a, usada), vidas:g.cfg.vidas || 0, inf:!((g.cfg.vidas || 0) > 0), jogadores:g.order });
function corridaTick(g){
  if (g.phase !== "go" || ON.fimMandado === g.t0 || !window.MASM_JUNTOS || !window.MASM_CENA) return;
  const agora = FB.now(); if (agora < g.t0) return;
  if (!g.m && window.MASM_VERSAO === "chefes" && !BANCO_CARGA.pronto) return;   // as perguntas ainda não chegaram: espera, em vez de abrir um andar com portas
  if (g.m ? g.m.pk : mesaLigada()) return mesaTick(g);
  const base = JSON.stringify(g.m || null);
  if (ON.masmBase === base && performance.now() - ON.masmBaseT < 2000) return;   // já mandei a mudança deste estado: espera o banco devolver (sem gravar 2×)
  const pl = ON.room.players || {}, lv = ON.room.live || {}, vivos = g.order.filter(u => pl[u]);
  let novo;
  if (!g.m) novo = MASM_JUNTOS.novoAndar(null, agora, masmCtx(g, vivos));
  else {
    const pedidos = [], resultados = {}, golpes = [];
    vivos.forEach(u => { const c = oViva(lv, u, "c", g); if (!c) return; if (c.p) pedidos.push({ u, a:c.p.a, i:c.p.i, t:c.p.t }); if (c.r) resultados[u] = c.r; if (c.h) golpes.push(c.h); });
    const p = MASM_JUNTOS.proxFase(g.m, agora, { vivos, pedidos, resultados, golpes, portas:PORTAS, fimPartida:g.fim });
    if (!p) return;
    if (p.fim) { ON.fimMandado = g.t0; FB.update(oGame(), { phase:"fim" }); return; }
    novo = p.novo ? MASM_JUNTOS.novoAndar(g.m, agora, masmCtx(g, vivos)) : { ...g.m, ...p };
  }
  ON.masmBase = base; ON.masmBaseT = performance.now(); FB.update(oGame(), { m:novo });
}
// as 3 portas (tela simples de pedra; o desenho caprichado vem depois)
(function(){
  const d = document.createElement("div"); d.id = "masm"; d.className = "hide"; d.setAttribute("role", "dialog");
  d.innerHTML = `<div class="mTopo"></div><div class="mTit"></div><div class="mPortas">` + PORTAS.map((P, i) =>
    `<button type="button" class="mPorta" data-i="${i}" style="--pc:${P.cor}"><span class="mArco"></span><b class="mNome"></b><em>x${P.mult}</em><small>${P.seg} s · −${P.vid} ❤</small><i class="mTecla">${i + 1}</i></button>`).join("") + `</div>`;
  document.body.appendChild(d);
  d.addEventListener("click", e => { const b = e.target.closest(".mPorta"); if (b && !b.disabled) masmEscolhe(+b.dataset.i); });
  document.addEventListener("keydown", e => { if (mode !== "porta" || d.classList.contains("hide")) return; const n = "123".indexOf(e.key); if (n >= 0) { e.preventDefault(); masmEscolhe(n); } });
  const st = document.createElement("style"); st.textContent = `
  #masm { position:fixed; top:84px; left:50%; transform:translateX(-50%); width:min(600px, calc(100vw - 32px)); z-index:4; text-align:center;
    background:#16100bd9; border:2px solid var(--line); box-shadow:4px 4px 0 #0008; padding:14px 16px 18px; backdrop-filter:blur(2px); }
  #masm .mTopo { font-family:var(--display); font-size:11px; letter-spacing:3px; color:var(--lava); }
  #masm .mTit { font-family:var(--display); font-size:clamp(15px, 3vw, 20px); letter-spacing:2px; margin:8px 0 14px; }
  #masm .mPortas { display:grid; grid-template-columns:repeat(3, 1fr); gap:clamp(8px, 2vw, 16px); }
  #masm .mPorta { position:relative; display:flex; flex-direction:column; align-items:center; gap:4px; padding:0 4px 12px; cursor:pointer; color:var(--cream);
    background:linear-gradient(#2a1d14, #1a120c); border:3px solid var(--pc); border-radius:60px 60px 4px 4px; box-shadow:0 6px 0 #000a, inset 0 0 0 3px #0006;
    font-family:var(--display); transition:transform .12s, box-shadow .12s; min-height:150px; }
  #masm .mArco { display:block; width:62%; height:44px; margin:14px auto 2px; border-radius:40px 40px 0 0; background:#0b0705; border:2px solid #3a2a1e; box-shadow:inset 0 -10px 18px var(--pc); opacity:.9; }
  #masm .mNome { font-size:clamp(11px, 2.4vw, 15px); letter-spacing:2px; color:var(--pc); }
  #masm .mPorta em { font-style:normal; font-size:clamp(20px, 4.6vw, 30px); color:var(--gold); }
  #masm .mPorta small { font-family:var(--ui); font-size:12px; color:var(--muted); }
  #masm .mTecla { position:absolute; left:8px; bottom:6px; font-style:normal; font-size:10px; color:#ffffff55; }
  #masm .mPorta:hover:not(:disabled), #masm .mPorta:focus-visible { transform:translateY(-4px); box-shadow:0 10px 0 #000a, 0 0 18px var(--pc); outline:none; }
  #masm .mPorta:disabled { opacity:.35; cursor:not-allowed; }
  #msg .mBom { color:var(--gold); }
  @media (max-width:720px) { body.masmLuta #oRank { visibility:hidden; } }   /* no celular o chefão ocupa o lugar do ranking */
  @media (max-width:520px) { #masm .mPorta { min-height:128px; } #masm .mArco { height:34px; } #masm .mTecla { display:none; } }`;
  document.head.appendChild(st);
  const T = { pt:{ mAndar:"ANDAR {n}", mTempo:"O TEMPO ACABOU", mEscolha:"ESCOLHA UMA PORTA", mPorta_facil:"FÁCIL", mPorta_media:"MÉDIA", mPorta_dificil:"DIFÍCIL", mLotou:"LOTOU!", mPenal:"−2 s (demorou pra escolher)", mEsperando:"ESPERANDO OS OUTROS…", mVagas:"VAGAS POR PORTA: {n}",
                    mAbriu:"PORTA ABERTA! +{p} · manda mais: vale metade", mMais:"mais uma…", mExtra1:"1 resposta extra · +{p}", mExtraN:"{n} respostas extras · +{p}", mFechou:"FECHANDO O ANDAR…",
                    mAtaque:"ataque!", mChefeDica:"TODOS CONTRA ELE! resposta rara bate mais", mJaDisse:"“{name}” já foi, tenta outra", mVenceu:"CHEFÃO DERROTADO!", mVoltou:"VOCÊ VOLTOU COM 1 ❤", mPerdeu:"O CHEFÃO VENCEU ESSA", mChefe_medusa:"MEDUSA", mChefe_minotauro:"MINOTAURO", mChefe_ness:"LEVIATÃ", mChefe_krampus:"KRAMPUS", mChefe_ciclope:"CICLOPE", mChefe_centimano:"CENTÍMANO", mChefe_kitsune:"KITSUNE", mChefe_kappa:"KAPPA", mChefe_pegrande: "PÉ-GRANDE", mChefe_chupacabra: "CHUPA-CABRA", mChefe_mula: "MULA SEM CABEÇA", mChefe_boitata: "BOITATÁ", mChefe_cuca: "CUCA", mChefe_corposeco: "CORPO-SECO", mChefe_esfinge: "ESFINGE", mChefe_zeus:"ZEUS", mChefe_poseidon:"POSEIDON", mChefe_hades:"HADES", mChefe_atena:"ATENA", mChefe_thor:"THOR", mChefe_loki:"LOKI", mChefe_hermes:"HERMES", mChefe_apolo:"APOLO", mChefe_ares:"ARES", mChefe_gaia:"GAIA", mChefe_cronos:"CRONOS", mChefe_atlas:"ATLAS", mChefe_tifao:"TIFÃO", mChefe_odin:"ODIN", mChefe_hela:"HELA", mChefe_tyr:"TYR", mChefe_fenrir:"FENRIR", mChefe_jorm:"JORMUNGANDR", mChefe_ra:"RÁ", mChefe_osiris:"OSÍRIS", mChefe_seth:"SETH", mChefe_thoth:"THOTH", mChefe_amaterasu:"AMATERASU", mChefe_susanoo:"SUSANOO", mChefe_tsukuyomi:"TSUKUYOMI", mChefe_raijin:"RAIJIN", mChefe_fujin:"FUJIN", mChefe_izanagi:"IZANAGI E IZANAMI", mChefe_brahma:"BRAHMA", mChefe_shiva:"SHIVA", mChefe_ganesha:"GANESHA", mChefe_silbon:"EL SILBÓN", mChefe_loira:"LOIRA DO BANHEIRO", mChefe_lagoness:"MONSTRO DO LAGO NESS", mChefe_banshee:"BANSHEE", mChefe_saci:"SACI", mChefe_lobisomem:"LOBISOMEM", mChefe_basilisco:"BASILISCO", mChefe_oni:"ONI", mChefe_quimera:"QUIMERA", mChefe_kraken:"KRAKEN", mChefe_fenix:"FÊNIX", mChefe_golem:"GOLEM DE PEDRA", mChefe_wendigo:"WENDIGO", mChefe_manticora:"MANTÍCORA", mChefe_hidra:"HIDRA", mChefe_cerbero:"CÉRBERO", mChefe_tengu:"TENGU", mChefe_mapinguari:"MAPINGUARI", mChefe_anubis:"ANÚBIS", mChefe_fafnir:"FAFNIR", mChefe_iara:"IARA", mChefe_curupira:"CURUPIRA", mChefe_quetzal:"QUETZALCÓATL", mChefe_babayaga:"BABA YAGA" },
              en:{ mAndar:"FLOOR {n}", mTempo:"TIME'S UP", mEscolha:"CHOOSE A DOOR", mPorta_facil:"EASY", mPorta_media:"MEDIUM", mPorta_dificil:"HARD", mLotou:"FULL!", mPenal:"−2 s (slow to choose)", mEsperando:"WAITING FOR THE OTHERS…", mVagas:"SPOTS PER DOOR: {n}",
                    mAbriu:"DOOR OPEN! +{p} · keep going: half points", mMais:"one more…", mExtra1:"1 extra answer · +{p}", mExtraN:"{n} extra answers · +{p}", mFechou:"CLOSING THE FLOOR…",
                    mAtaque:"attack!", mChefeDica:"ALL AGAINST IT! rare answers hit harder", mJaDisse:"“{name}” is taken, try another", mVenceu:"BOSS DEFEATED!", mVoltou:"YOU'RE BACK WITH 1 ❤", mPerdeu:"THE BOSS WON THIS ONE", mChefe_medusa:"MEDUSA", mChefe_minotauro:"MINOTAUR", mChefe_ness:"LEVIATHAN", mChefe_krampus:"KRAMPUS", mChefe_ciclope:"CYCLOPS", mChefe_centimano:"HECATONCHEIRE", mChefe_kitsune:"KITSUNE", mChefe_kappa:"KAPPA", mChefe_pegrande: "BIGFOOT", mChefe_chupacabra: "CHUPACABRA", mChefe_mula: "HEADLESS MULE", mChefe_boitata: "BOITATÁ", mChefe_cuca: "CUCA", mChefe_corposeco: "DRY CORPSE", mChefe_esfinge: "SPHINX", mChefe_zeus:"ZEUS", mChefe_poseidon:"POSEIDON", mChefe_hades:"HADES", mChefe_atena:"ATHENA", mChefe_thor:"THOR", mChefe_loki:"LOKI", mChefe_hermes:"HERMES", mChefe_apolo:"APOLLO", mChefe_ares:"ARES", mChefe_gaia:"GAIA", mChefe_cronos:"CRONUS", mChefe_atlas:"ATLAS", mChefe_tifao:"TYPHON", mChefe_odin:"ODIN", mChefe_hela:"HEL", mChefe_tyr:"TYR", mChefe_fenrir:"FENRIR", mChefe_jorm:"JORMUNGANDR", mChefe_ra:"RA", mChefe_osiris:"OSIRIS", mChefe_seth:"SET", mChefe_thoth:"THOTH", mChefe_amaterasu:"AMATERASU", mChefe_susanoo:"SUSANOO", mChefe_tsukuyomi:"TSUKUYOMI", mChefe_raijin:"RAIJIN", mChefe_fujin:"FUJIN", mChefe_izanagi:"IZANAGI AND IZANAMI", mChefe_brahma:"BRAHMA", mChefe_shiva:"SHIVA", mChefe_ganesha:"GANESHA", mChefe_silbon:"EL SILBÓN", mChefe_loira:"BATHROOM BLONDE", mChefe_lagoness:"LOCH NESS MONSTER", mChefe_banshee:"BANSHEE", mChefe_saci:"SACI", mChefe_lobisomem:"WEREWOLF", mChefe_basilisco:"BASILISK", mChefe_oni:"ONI", mChefe_quimera:"CHIMERA", mChefe_kraken:"KRAKEN", mChefe_fenix:"PHOENIX", mChefe_golem:"STONE GOLEM", mChefe_wendigo:"WENDIGO", mChefe_manticora:"MANTICORE", mChefe_hidra:"HYDRA", mChefe_cerbero:"CERBERUS", mChefe_tengu:"TENGU", mChefe_mapinguari:"MAPINGUARI", mChefe_anubis:"ANUBIS", mChefe_fafnir:"FAFNIR", mChefe_iara:"IARA", mChefe_curupira:"CURUPIRA", mChefe_quetzal:"QUETZALCOATL", mChefe_babayaga:"BABA YAGA" } };
  Object.assign(STR.pt, T.pt); Object.assign(STR.en, T.en);
  setInterval(() => { try { if (!race || !RACE || RACE.acabou || (mode !== "ask" && mode !== "porta")) return; const t = masmTopo(); $("hDig").textContent = t;   // o relógio da partida corre na tela
    if (mode === "ask") $("qLabel").textContent = t; else masmRodape(); } catch (e) {} }, 500);
  const rot = () => { d.querySelector(".mTit").textContent = tr("mEscolha"); d.querySelectorAll(".mPorta").forEach((b, i) => b.querySelector(".mNome").textContent = tr("mPorta_" + PORTAS[i].nv)); };
  rot(); const mo = new MutationObserver(rot); mo.observe(document.documentElement, { attributes:true, attributeFilter:["lang"] });
})();

/* ----- VELOCIDADE: pergunta de uma resposta só; só o primeiro pontua (vel1) ou ranking por velocidade (vel2) ----- */
function contaGera(){
  const R = (a, b) => a + Math.floor(Math.random()*(b - a + 1)), k = Math.random(); let pt, en, res;
  if (k < .25) { const a = R(12, 99), b = R(12, 99); pt = en = `${a} + ${b}`; res = a + b; }
  else if (k < .45) { const a = R(30, 150), b = R(5, a - 5); pt = en = `${a} − ${b}`; res = a - b; }
  else if (k < .7) { const a = R(3, 12), b = R(3, 12); pt = en = `${a} × ${b}`; res = a*b; }
  else if (k < .82) { const b = R(2, 12), q = R(2, 12); pt = en = `${b*q} ÷ ${b}`; res = q; }
  else if (k < .9) { const a = R(11, 25); pt = en = `${a}²`; res = a*a; }
  else if (k < .96) { const p = [10, 20, 25, 50][R(0, 3)], base = R(2, 20)*(p === 25 ? 4 : p === 20 ? 5 : p === 50 ? 2 : 10); pt = `${p}% de ${base}`; en = `${p}% of ${base}`; res = base*p/100; }
  else { const a = R(2, 9), b = R(2, 9), c = R(2, 9); pt = en = `${a} + ${b} × ${c}`; res = a + b*c; }
  return { p:`Quanto é ${pt}?`, e:`What is ${en}?`, r:[String(res)] };
}
function velPergunta(tipo){   // não repete pergunta na mesma partida
  ON.velUsou = ON.velUsou || new Set();
  for (let k = 0; k < 40; k++) {
    let q;
    if (tipo === "contas" || typeof UNICAS === "undefined" || Math.random() < .45) q = contaGera();
    else { const U = UNICAS.filter(x => CFG.lang === "pt" || x.e), x = U[Math.random()*U.length | 0]; q = { p:x.p, e:x.e || x.p, r:x.r }; }
    if (!ON.velUsou.has(q.p)) { ON.velUsou.add(q.p); return q; } }
  return contaGera();
}
function velComeca(ids, c){   // só o líder
  ON.velUsou = new Set(); const t0 = FB.now() + 4000;
  FB.update(oRef(ON.code), { "meta/state":"play", game:{ modo:c.modo, cfg:c, order:ids, round:1, phase:"go", q:velPergunta(c.tipo), t0, gid:t0, fim:t0 + c.tempo*1000 } });
  oGarante();
}
function velTela(r){
  const g = r.game, eu = ON.uid, pl = r.players || {};
  if (!ON.jogo) { ON.jogo = true; oEntraCena(); race = false; free = false; comp = false; show("hud", false); show("bSkip", false); $("bar").classList.remove("pula"); }
  const pts = g.pts || {};
  oRankDesenha(`⚡ ${tr("vRound", { a:g.round, b:g.cfg.rod })}`, g.order.filter(u => pl[u]).map(u => ({ nome:pl[u].name, me:u === eu, p:pts[u] || 0, txt:tr("rPts", { n:pts[u] || 0 }) })).sort((a, b) => b.p - a.p));
  if (ON.velR !== g.round) {   // pergunta nova
    ON.velR = g.round; show("vRes", false); show("bar", false); $("ans").value = ""; $("msg").textContent = ""; lastCd = 0;
    $("qLabel").textContent = tr("vRound", { a:g.round, b:g.cfg.rod }); $("qTag").textContent = ""; $("qText").textContent = CFG.lang === "en" ? g.q.e : g.q.p;
    $("qNote").hidden = true; const qh = $("qp").querySelector(".qh"); if (qh) qh.textContent = tr("vHint"); show("qp", true);
    mode = "velWait";
  }
  if (g.phase === "res") velResultado(r);
  velCenaAtualiza(r);   // 30/11b
  if (ON.host === eu) velTick(g);
}
function velUpdate(){
  const g = ON && ON.room && ON.room.game; if (!g || !g.t0 || !ehVel(g.modo) || g.phase !== "go") return; const agora = FB.now();
  if (mode === "velWait") { const s = (g.t0 - agora) / 1000;
    if (s > 0) { const n = Math.ceil(s); $("cdown").innerHTML = tr("count", { n }); show("cdown", true); if (n !== lastCd) { lastCd = n; SOM.conta(false); } return; }
    show("cdown", false); SOM.conta(true);
    if (!g.order.includes(ON.uid)) { mode = "velEsp"; $("cdown").innerHTML = tr("rSpect"); show("cdown", true); return; }
    mode = "vel"; show("bar", true); $("ans").value = ""; $("msg").textContent = ""; if (!VEL_TECLADO.prepara(g.q)) $("ans").focus(); lastTick = 99; }   // 22/12: no celular, conta abre o teclado de números do jogo
  if (mode === "vel") { timeLeft = (g.fim - agora) / 1000; const f = clamp(timeLeft / g.cfg.tempo, 0, 1);
    $("ringN").textContent = Math.max(0, Math.ceil(timeLeft)); $("ringFg").style.strokeDashoffset = 150.8*(1 - f);
    $("ringFg").style.stroke = f < .3 ? "#ff5a36" : "#f2a93b"; $("tFill").style.width = (f*100) + "%"; $("tFill").style.background = f < .3 ? "#ff5a36" : "#f2a93b";
    const nt = Math.ceil(timeLeft); if (nt !== lastTick) { lastTick = nt; if (nt > 0 && nt <= 3) SOM.tique(true); }
    if (timeLeft <= 0) { mode = "velEsp"; show("bar", false); $("cdown").innerHTML = tr("timeUp"); show("cdown", true); } }
}
// respondeu: o próprio celular já sabe se acertou (a resposta é uma só); só a hora do acerto vai pro juiz
function velEnvia(){
  const g = ON && ON.room && ON.room.game; if (!g || mode !== "vel") return; const v = $("ans").value, b = normKey(v); if (!b) return;
  const ok = g.q.r.some(x => { const a = normKey(String(x)); return a === b || (!/^\d+$/.test(a) && a.length >= 4 && dist(a, b) <= tolera(a.length, false)); });
  if (!ok) { erroResp(tr("vWrong")); return VEL_TECLADO.errou(); }
  const agora = FB.now(), t = Math.max(g.t0, agora - velDesconto(g.q)), desc = agora - t;   // 22/12: desconto de quem escreve no celular (js/vel-celular.js)
  mode = "velEsp"; show("bar", false); SOM.pousa(3); burst("#ffd257", 16); vib(25);
  $("cdown").innerHTML = tr("vYou", { s:fmtSeg(t - g.t0) }) + (desc ? `<br>${tr("vDesc", { s:fmtSeg(desc) })}` : ""); show("cdown", true);
  FB.update(oRef(`${ON.code}/live/${ON.uid}`), { vl:{ g:g.gid, r:g.round, s:t } });
}
const fmtSeg = ms => (Math.max(0, ms) / 1000).toFixed(2).replace(".", CFG.lang === "pt" ? "," : ".");
function velTick(g){   // líder: fecha a pergunta e dá os pontos
  if (g.phase !== "go" || ON.velFim === g.round) return;
  const pl = ON.room.players || {}, lv = ON.room.live || {}, ativos = g.order.filter(u => pl[u]), agora = FB.now();
  const certos = ativos.map(u => ({ u, x:oViva(lv, u, "vl", g) })).filter(o => o.x && o.x.r === g.round).map(o => ({ u:o.u, ms:Math.max(0, o.x.s - g.t0) })).sort((a, b) => a.ms - b.ms);
  // 22/12: em pergunta escrita, espera também o desconto do celular: quem ainda pode passar na frente do primeiro tem essa chance
  const espera = 400 + (certos.length ? Math.max(0, g.t0 + certos[0].ms + velDescMax(g.q) - (ON.velPrim || agora)) : 0);
  if (g.modo === "vel1" && certos.length && !ON.velPrim) ON.velPrim = agora;   // espera um tiquinho: dois acertos quase juntos, ganha o que chegou antes de verdade
  const fecha = agora >= g.fim + 500 || (g.modo === "vel1" ? ON.velPrim && agora >= ON.velPrim + espera : certos.length >= ativos.length);
  if (!fecha) return;
  ON.velFim = g.round; ON.velPrim = null;
  const n = g.order.length, pts = { ...(g.pts || {}) }, res = (g.modo === "vel1" ? certos.slice(0, 1) : certos).map((x, i) => ({ ...x, p:g.modo === "vel1" ? 1 : Math.max(1, n - i) }));
  res.forEach(x => pts[x.u] = (pts[x.u] || 0) + x.p);
  FB.update(oGame(), { phase:"res", res:res.length ? res : null, pts:Object.keys(pts).length ? pts : null });
  setTimeout(() => { if (!ON || !ON.room || !ON.room.game || ON.room.game.round !== g.round || ON.room.game.phase === "fim") return;
    if (g.round >= g.cfg.rod) return FB.update(oGame(), { phase:"fim" });
    const t0 = FB.now() + 2500; FB.update(oGame(), { phase:"go", round:g.round + 1, q:velPergunta(g.cfg.tipo), t0, fim:t0 + g.cfg.tempo*1000, res:null }); }, 3800);
}
function velResultado(r){
  const g = r.game, pl = r.players || {}, eu = ON.uid, nm = u => (pl[u] || {}).name || "?";
  if (ON.velResR === g.round) return; ON.velResR = g.round;
  mode = "velEsp"; show("bar", false); show("cdown", false);
  const res = g.res || [];
  $("vResT").textContent = tr("vAns", { a:g.q.r[0] });
  $("vResList").innerHTML = res.length ? res.map((x, i) => `<li class="${x.u === eu ? "me" : ""}"><b>${i + 1}º</b><span>${esc(nm(x.u))}</span><em>${fmtSeg(x.ms)} s · +${x.p}</em></li>`).join("")
    : `<li><b>—</b><span>${tr("vNoOne")}</span><em></em></li>`;
  show("vRes", true); if (res.some(x => x.u === eu)) SOM.passou(); else SOM.sem();
}
