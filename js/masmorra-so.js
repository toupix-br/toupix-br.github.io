/* ================= MASMORRA SOZINHO (24/12/2026, pedido do quito) =================
   A mesma luta da Masmorra só de chefões (masmorra-poker.js, js/masmorra-mesa.js), pra uma pessoa: 3 vidas, sem tempo de partida, vale até onde a pessoa chegar.
   - Como funciona por dentro: a "sala" fica na memória deste aparelho. Enquanto ON.solo está ligado, FB (o banco) é o LOCAL daqui, então nada vai pro Firebase, não cria sala
     e funciona sem internet. O resto do jogo não sabe a diferença: quem está sozinho é o líder de uma sala de um.
   - O relógio para quando a pessoa troca de aba ou de aplicativo (LOCAL.now).
   - Não dá moeda. Guarda o recorde (chefões derrubados) e os pontos dele em localStorage.tpMasmSo.
   - Entrada: botão MASMORRA no "Mais modos" (js/menu-simples.js), com "jogar sozinho" e "com amigos" (que abre a sala já na Masmorra).
   - A vida do chefão pra uma pessoa: vidaChefe, no masmorra-poker.js. As vidas: SO_VIDAS. Só existe na versão só de chefões (MASM_VERSAO). */
const SO_VIDAS = 3, SO_CH = "tpMasmSo", SO_UID = "eu";
Object.assign(STR.pt, { mSoDesc:"19 chefões, sozinho ou com amigos", mSoTxt:"Um chefão por andar. Suas respostas viram cartas e batem nele. Até onde você desce?", mSoVai:"JOGAR SOZINHO ▼", mSoAmigos:"COM AMIGOS", mSoAmigosD:"Cada um no seu celular. A sala toda luta junto contra os chefões.",
  mSoRec:"🏆 Seu recorde: {n}", mSoSemRec:"3 ❤ · sem tempo de partida", mSoChefe1:"1 chefão", mSoChefeN:"{n} chefões", mSoFim:"FIM DA DESCIDA", mSoCaiu:"VOCÊ CAIU", mSoFechou:"AS CARTAS VÃO BATER…", mSoCalado:"VOCÊ NÃO JOGOU",
  mSoT0:"NÃO FOI DESTA VEZ", mSoT1:"1 CHEFÃO DERRUBADO", mSoTN:"{n} CHEFÕES DERRUBADOS", mSoParou:"Quem te parou: <b>{x}</b>", mSoNovo:"🏆 RECORDE NOVO!", mSoDeNovo:"↻ DE NOVO" });
Object.assign(STR.en, { mSoDesc:"19 bosses, alone or with friends", mSoTxt:"One boss per floor. Your answers become cards and hit it. How deep can you go?", mSoVai:"PLAY ALONE ▼", mSoAmigos:"WITH FRIENDS", mSoAmigosD:"Each player on their own phone. The whole room fights the bosses together.",
  mSoRec:"🏆 Your best: {n}", mSoSemRec:"3 ❤ · no match clock", mSoChefe1:"1 boss", mSoChefeN:"{n} bosses", mSoFim:"END OF THE LINE", mSoCaiu:"YOU FELL", mSoFechou:"THE CARDS ARE ABOUT TO HIT…", mSoCalado:"NO CARDS PLAYED",
  mSoT0:"NOT THIS TIME", mSoT1:"1 BOSS DEFEATED", mSoTN:"{n} BOSSES DEFEATED", mSoParou:"Stopped by: <b>{x}</b>", mSoNovo:"🏆 NEW RECORD!", mSoDeNovo:"↻ AGAIN" });

/* ----- o banco de mentira: a sala rooms/SOLO mora aqui; qualquer outro caminho vai pro Firebase de verdade, quando ele existir ----- */
const SO = (function(){
  let real = window.FB, chegou, sala = null, ouve = null, avisando = false, folga = 0, parou = 0;
  const espera = new Promise(ok => { chegou = ok; }), copia = v => JSON.parse(JSON.stringify(v)); if (real) chegou(real);
  const avisa = () => { if (avisando) return; avisando = true; setTimeout(() => { avisando = false; if (ouve && sala) ouve({ val:() => copia(sala) }); }, 0); };
  function poe(caminho, v){ const k = caminho.split("/").filter(Boolean), u = k.pop(); let o = sala; if (!o || !u) return; k.forEach(x => { o = o[x] = o[x] && typeof o[x] === "object" ? o[x] : {}; }); if (v == null) delete o[u]; else o[u] = copia(v); }
  const daqui = r => typeof r.so === "string", fora = (f, r, ...a) => espera.then(F => F[f](F.ref(r.fora), ...a));
  const LOCAL = {
    ref:p => /^rooms\/SOLO(\/|$)/.test(p) ? { so:p.slice(11) } : { fora:p },
    update:async (r, v) => { if (!daqui(r)) return fora("update", r, v); Object.keys(v).forEach(k => poe(r.so + "/" + k, v[k])); avisa(); },
    set:async (r, v) => { if (!daqui(r)) return fora("set", r, v); poe(r.so, v); avisa(); },
    remove:async r => { if (!daqui(r)) return fora("remove", r); poe(r.so, null); avisa(); },
    get:r => fora("get", r), push:(r, v) => fora("push", r, v), login:() => espera.then(F => F.login()),
    onValue:(r, f) => { if (daqui(r)) { ouve = f; avisa(); return () => { ouve = null; }; } let sai = null, saiu = false; espera.then(F => { if (!saiu) sai = F.onValue(F.ref(r.fora), f); }); return () => { saiu = true; if (sai) sai(); }; },
    onDisconnect:() => ({ remove:async () => {} }),
    now:() => (parou || Date.now()) - folga };
  Object.defineProperty(window, "FB", { configurable:true, get:() => ON && ON.solo ? LOCAL : real, set:v => { real = v; if (v) chegou(v); } });
  document.addEventListener("visibilitychange", () => { if (!sala) return; if (document.hidden) parou = parou || Date.now(); else if (parou) { folga += Date.now() - parou; parou = 0; } });
  return { LOCAL, abre:s => { sala = s; folga = parou = 0; }, fecha:() => { sala = ouve = null; }, sala:() => sala };
})();

/* ----- a partida ----- */
const soLe = () => { try { const x = JSON.parse(localStorage.getItem(SO_CH) || "{}"); return { r:Math.max(0, x.r | 0), p:Math.max(0, x.p | 0) }; } catch (e) { return { r:0, p:0 }; } };
const soQtd = n => tr(n === 1 ? "mSoChefe1" : "mSoChefeN", { n }), soTopo = () => { const r = Math.max(ON.recAntes, ON.caidos.length); return r ? `🏆 ${r}` : `☠ ${ON.caidos.length}`; };
function soComeca(rapido){   // rapido = "de novo": sem a chegada pela floresta
  if (ON || !mesaLigada()) return;
  soPainel(false); show("mSoFim", false); if (window.MSIMPLES) MSIMPLES.fecha();
  const agora = Date.now(), t0 = agora + (rapido ? 1400 : 9000); let nome = ""; try { nome = localStorage.getItem("tpNome") || ""; } catch (e) {}
  SO.abre({ meta:{ host:SO_UID, state:"play", lives:SO_VIDAS, created:agora }, players:{ [SO_UID]:{ name:nome.slice(0, 15) || tr("you").toUpperCase(), joined:agora } }, live:{ [SO_UID]:{ t:"", s:0 } },
    game:{ modo:"corrida", cfg:{ modo:"corrida", tempo:7200, vidas:SO_VIDAS, vidasM:SO_VIDAS }, order:[SO_UID], round:1, phase:"go", t0, gid:t0, fim:t0 + 7200e3 } });
  ON = { code:"SOLO", uid:SO_UID, host:SO_UID, seen:{}, solo:true, rapido:!!rapido, recAntes:soLe().r, caidos:[], chefe:null, pts:0 };
  ON.off = FB.onValue(oRef("SOLO"), s => { soOlha(s.val()); oDesenha(s.val()); }); oGarante();
}
// retrato pequeno do chefão que está na tela (o desenho grande dele já está pronto, na memória)
function soRetrato(id){ const c = document.createElement("canvas"); c.width = c.height = 96; try { const i = MASM_CHEFE.imagens(1, id).img, k = Math.min(96 / i.width, 96 / i.height), g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(i, (96 - i.width * k) / 2, 96 - i.height * k, i.width * k, i.height * k); } catch (e) {} return c; }
// anota quem está na luta e quem caiu; o recorde é gravado na hora, então sair no meio não perde nada
function soOlha(r){
  const m = r && r.game && r.game.m; if (!ON || !ON.solo || !m || !m.bx) return;
  ON.pts = Math.max(ON.pts, score);   // a tela final aparece depois que a cena já zerou o placar
  if (!ON.chefe || ON.chefe.a !== m.a) ON.chefe = { a:m.a, id:m.bx, foto:null };
  if (!ON.chefe.foto && m.f !== "luta") ON.chefe.foto = soRetrato(m.bx);
  if (m.f === "res" && m.win && ON.caidos.length < m.a) { ON.caidos.push(ON.chefe); soGrava(); }
}
function soGrava(){ const n = ON.caidos.length, x = soLe(); if (n > x.r || (n === x.r && ON.pts > x.p)) try { localStorage.setItem(SO_CH, JSON.stringify({ r:n, p:ON.pts })); } catch (e) {} }
function soLarga(){ const o = ON; ON = null; SO.fecha(); if (o) { if (o.off) o.off(); clearInterval(o.tick); clearTimeout(o.masmFimTO); } started = false; }
function soSai(){   // SAIR: volta pra tela inicial
  if (ON.jogo) oLimpaCena(false); soLarga(); show("mSoFim", false); mode = "title"; ["tools", "title", "titleBtns"].forEach(id => show(id, true));
}
function soFim(){   // a tela final (o oFimTela chama a cada mudança da sala; desenha uma vez só)
  if (ON.acabou) return; ON.acabou = true; soGrava(); const n = ON.caidos.length, novo = n > ON.recAntes, ch = ON.chefe, e = $("mSoFim");
  $("mSoFimT").textContent = n ? tr(n === 1 ? "mSoT1" : "mSoTN", { n }) : tr("mSoT0");
  const p = e.querySelector(".msfParou"), f = e.querySelector(".msfCaidos"); p.textContent = ""; f.textContent = "";
  if (ch) { p.appendChild(ch.foto || soRetrato(ch.id)); p.insertAdjacentHTML("beforeend", `<p>${tr("mSoParou", { x:tr("mChefe_" + ch.id) })}</p>`); }
  ON.caidos.forEach(c => { const d = document.createElement("div"); if (c.foto) d.appendChild(c.foto); d.insertAdjacentHTML("beforeend", `<small>${tr("mChefe_" + c.id)}</small>`); f.appendChild(d); });
  e.querySelector(".msfPts").innerHTML = `${tr("rPts", { n:fmtL(ON.pts) })}${novo ? ` · <b>${tr("mSoNovo")}</b>` : ON.recAntes ? ` · ${tr("mSoRec", { n:soQtd(ON.recAntes) })}` : ""}`;
  ["tools", "title", "titleBtns", "oFim"].forEach(id => show(id, false)); show("mSoFim", true); SOM.pousa(novo ? 5 : 2); if (novo) burst("#ffd257", 40); $("mSoDeNovo").focus({ preventScroll:true });
}

/* ----- as telas: o painel da Masmorra e o fim ----- */
function soPainel(abre){ if (abre) { const r = soLe().r; $("mSoRec").textContent = r ? tr("mSoRec", { n:soQtd(r) }) : tr("mSoSemRec"); } show("mSoP", !!abre); if (abre) $("mSoVai").focus({ preventScroll:true }); }
(function(){
  if (MASM_VERSAO !== "chefes" || !window.MSIMPLES) return;
  const cria = (id, html) => { const d = document.createElement("div"); d.id = id; d.className = "panel hide mSo"; d.setAttribute("role", "dialog"); d.setAttribute("aria-labelledby", id + "T"); d.innerHTML = html; document.body.appendChild(d); return d; };
  // a carinha do botão, 12 x 12
  const ROSTO = ["k..........k", "kk........kk", "kwk.kkkk.kwk", ".kwkrrrrkwk.", "..krrrrrrk..", ".krrrrrrrrk.", ".krykrrkyrk.", ".krrrrrrrdk.", ".krkwkkwkdk.", "..krrrrrdk..", "...krrddk...", "....kkkk...."], COR = { k:"#1a1210", w:"#f3e8cf", r:"#c8432f", d:"#8f2a20", y:"#ffd257" };
  const rosto = () => { const c = document.createElement("canvas"); c.width = c.height = 12; const g = c.getContext("2d"); ROSTO.forEach((l, y) => [...l].forEach((x, i) => { if (COR[x]) { g.fillStyle = COR[x]; g.fillRect(i, y, 1, 1); } })); c.setAttribute("aria-hidden", "true"); return c; };
  const P = cria("mSoP", `<h2 id="mSoPT" data-t="cRound"></h2><p data-t="mSoTxt"></p><p id="mSoRec"></p><button type="button" class="btn lava" id="mSoVai" data-t="mSoVai"></button><button type="button" class="btn" id="mSoAmigos" data-t="mSoAmigos"></button><div class="row"><button type="button" class="btn ghost" id="mSoX" data-t="back2"></button></div>`);
  P.prepend(rosto());
  cria("mSoFim", `<h2 id="mSoFimT"></h2><div class="msfParou"></div><div class="msfCaidos"></div><p class="msfPts"></p><div class="row"><button type="button" class="btn ghost" id="mSoSair" data-t="oQuit"></button><button type="button" class="btn lava" id="mSoDeNovo" data-t="mSoDeNovo"></button></div>`);
  const b = document.createElement("button"); b.type = "button"; b.className = "btn msModo"; b.id = "msM_masm"; b.appendChild(rosto());
  b.insertAdjacentHTML("beforeend", `<span class="msTxt"><b data-t="cRound"></b><small data-t="mSoDesc"></small></span><i class="msSelo" data-t="msNovo"></i>`);
  const som = () => { try { SOM.init(); SOM.clique(); } catch (e) {} };
  b.onclick = () => { som(); MSIMPLES.fecha(); soPainel(true); }; $("msMaisP").querySelector(".msModo").before(b);
  $("mSoX").onclick = () => { som(); soPainel(false); }; $("mSoVai").onclick = () => { som(); soComeca(false); };
  $("mSoSair").onclick = () => { som(); soSai(); }; $("mSoDeNovo").onclick = () => { som(); soLarga(); soComeca(true); };
  addEventListener("keydown", e => { if (e.key === "Escape" && !P.classList.contains("hide")) { e.stopPropagation(); soPainel(false); } }, true);
  // COM AMIGOS: a tela da sala de sempre, com o texto da Masmorra; quem cria a sala já começa com a Masmorra escolhida
  let amigos = false; const setup = $("oSetup"), txt = setup.querySelector('[data-t="onlineDesc"]');
  const veste = a => { amigos = a; $("oSetupT").dataset.t = a ? "cRound" : "onlineT"; txt.dataset.t = a ? "mSoAmigosD" : "onlineDesc"; [$("oSetupT"), txt].forEach(e => { e.innerHTML = tr(e.dataset.t); }); const r = $("msRodaB"); if (r) r.classList.toggle("hide", a); };
  $("mSoAmigos").onclick = () => { som(); soPainel(false); oSay("oSetupMsg"); veste(true); onlineSetup(); };
  $("bOnline").addEventListener("click", () => veste(false));
  const lobby0 = oLobbyModo; oLobbyModo = function(r, lider){ if (amigos && lider && !ON.cfg) { veste(false); ON.cfg = { modo:"corrida", tempo:TEMPO_PAD.corrida, rod:10, tipo:"contas", vidasM:MASM_VIDAS }; setTimeout(oCfgMuda, 0); } return lobby0.apply(this, arguments); };
  const st = document.createElement("style"); st.textContent = `
  .panel.mSo { position:fixed; inset:0; margin:auto; width:min(440px, calc(100vw - 32px)); height:fit-content; max-height:calc(100dvh - 32px); overflow:auto; z-index:20; text-align:center; box-sizing:border-box; }
  .mSo h2 { font-family:var(--display); letter-spacing:3px; font-size:16px; line-height:1.5; color:var(--amber); margin:0 0 8px; }
  .mSo p { margin:0 0 12px; line-height:1.45; } #mSoRec { color:var(--gold); }
  #mSoP > canvas { width:72px; height:72px; image-rendering:pixelated; display:block; margin:0 auto 10px; } #mSoP > .btn { display:block; width:100%; margin:8px 0 0; } .mSo .row { margin-top:14px; }
  .msfParou canvas { width:120px; height:120px; display:block; margin:0 auto 6px; } .msfParou b { color:#ff8a6a; }
  .msfCaidos { display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin:0 0 12px; } .msfCaidos:empty { display:none; } .msfCaidos div { width:64px; } .msfCaidos canvas { width:52px; height:52px; display:block; margin:0 auto; background:#120c08; border:2px solid var(--gold); }
  .msfCaidos small { display:block; margin-top:3px; font-size:9px; line-height:1.2; color:var(--muted); } .msfPts b { color:var(--gold); }`;
  document.head.appendChild(st); traduz();
})();
