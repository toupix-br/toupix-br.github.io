/* ================= MASMORRA SOZINHO (24/12/2026, pedido do quito) =================
   A mesma luta da Masmorra só de chefões (masmorra-poker.js, js/masmorra-mesa.js), pra uma pessoa: 5 vidas, sem tempo de partida, vale até onde a pessoa chegar.
   - Como funciona por dentro: a "sala" fica na memória deste aparelho. Enquanto ON.solo está ligado, FB (o banco) é o LOCAL daqui, então nada vai pro Firebase, não cria sala
     e funciona sem internet. O resto do jogo não sabe a diferença: quem está sozinho é o líder de uma sala de um.
   - O relógio para quando a pessoa troca de aba ou de aplicativo (LOCAL.now).
   - Não dá moeda. Guarda o recorde (chefões derrubados) e os pontos dele em localStorage.tpMasmSo.
   - Entrada: botão MASMORRA no "Mais modos" (js/menu-simples.js), com "jogar sozinho" e "com amigos" (que abre a sala já na Masmorra).
   - A vida do chefão pra uma pessoa: vidaChefe, no masmorra-poker.js. As vidas: SO_VIDAS. Só existe na versão só de chefões (MASM_VERSAO). */
const SO_VIDAS = 5, SO_CH = "tpMasmSo", SO_UID = "eu";
Object.assign(STR.pt, { mSoDesc:"tem coisa acordada lá embaixo", mSoTxt:"Cada andar esconde um monstro. Sua única arma é a resposta: quanto mais rara, mais dói.", mSoItens:"A cada 2 chefões, a roleta mostra 3 destes e você leva 1 até o fim. Repetiu, sobe de nível:", mSoItDica:"toque num item pra ver o que ele faz", mSoVai:"JOGAR SOZINHO ▼", mSoAmigos:"COM AMIGOS", mSoAmigosD:"Cada um no seu celular. A sala toda luta junto contra os chefões.",
  mSoRec:"🏆 Seu recorde: {n}", mSoSemRec:"5 ❤ · sem tempo de partida", mSoChefe1:"1 chefão", mSoChefeN:"{n} chefões", mSoFim:"FIM DA DESCIDA", mSoCaiu:"VOCÊ CAIU", mSoFechou:"AS CARTAS VÃO BATER…", mSoCalado:"VOCÊ NÃO JOGOU",
  mSoT0:"NÃO FOI DESTA VEZ", mSoT1:"1 CHEFÃO DERRUBADO", mSoTN:"{n} CHEFÕES DERRUBADOS", mSoParou:"Quem te parou: <b>{x}</b>", mSoNovo:"🏆 RECORDE NOVO!", mSoDeNovo:"↻ DE NOVO" });
Object.assign(STR.en, { mSoDesc:"something down there is awake", mSoTxt:"Every floor hides a monster. Your only weapon is your answer: the rarer it is, the more it hurts.", mSoItens:"Every 2 bosses, the slot machine shows 3 of these and you keep 1 until the end. Repeats level up:", mSoItDica:"tap an item to see what it does", mSoVai:"PLAY ALONE ▼", mSoAmigos:"WITH FRIENDS", mSoAmigosD:"Each player on their own phone. The whole room fights the bosses together.",
  mSoRec:"🏆 Your best: {n}", mSoSemRec:"5 ❤ · no match clock", mSoChefe1:"1 boss", mSoChefeN:"{n} bosses", mSoFim:"END OF THE LINE", mSoCaiu:"YOU FELL", mSoFechou:"THE CARDS ARE ABOUT TO HIT…", mSoCalado:"NO CARDS PLAYED",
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
    game:{ modo:"corrida", cfg:{ modo:"corrida", tempo:0, vidas:SO_VIDAS, vidasM:SO_VIDAS }, order:[SO_UID], round:1, phase:"go", t0, gid:t0, fim:t0 + 864e5 } });
  ON = { code:"SOLO", uid:SO_UID, host:SO_UID, seen:{}, solo:true, rapido:!!rapido, recAntes:soLe().r, caidos:[], chefe:null, pts:0 };
  ON.off = FB.onValue(oRef("SOLO"), s => { soOlha(s.val()); oDesenha(s.val()); }); oGarante();
}
// retrato pequeno do chefão que está na tela (o desenho grande dele já está pronto, na memória)
function soRetrato(id){ const c = document.createElement("canvas"); c.width = c.height = 96; try { const b = MASM_CHEFE.imagens(1, id), i = b.img, k = Math.min(96 / i.width, 96 / i.height), g = c.getContext("2d"); g.imageSmoothingQuality = "high"; [b.fundo, i, b.diante].forEach(m => m && g.drawImage(m, (96 - i.width * k) / 2, 96 - i.height * k, i.width * k, i.height * k)); } catch (e) {} return c; }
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
  if (ON.itens) e.querySelector(".msfPts").insertAdjacentHTML("beforeend", `<br>${tr("mItFim", { x:ON.itens.map(id => esc(V6.nomeItem(id))).join(", ") })}`);
  if (ON.novos) e.querySelector(".msfPts").insertAdjacentHTML("beforeend", `<br>${tr("mAlbNovos", { x:ON.novos.map(id => tr("mChefe_" + id)).join(", ") })}`);
  ["tools", "title", "titleBtns", "oFim"].forEach(id => show(id, false)); show("mSoFim", true); SOM.pousa(novo ? 5 : 2); if (novo) burst("#ffd257", 40); $("mSoDeNovo").focus({ preventScroll:true });
}

/* ----- as telas: o painel da Masmorra e o fim ----- */
function soPainel(abre){ if (abre) { const r = soLe().r; $("mSoRec").textContent = r ? tr("mSoRec", { n:soQtd(r) }) : tr("mSoSemRec"); $("mSoAlb").innerHTML = `<b>${tr("mAlbB")}</b> <span>${albumResumo()}</span>`; } show("mSoP", !!abre); if (abre) $("mSoVai").focus({ preventScroll:true }); }
(function(){
  if (MASM_VERSAO !== "chefes" || !window.MSIMPLES) return;
  const cria = (id, html) => { const d = document.createElement("div"); d.id = id; d.className = "panel hide mSo"; d.setAttribute("role", "dialog"); d.setAttribute("aria-labelledby", id + "T"); d.innerHTML = html; document.body.appendChild(d); return d; };
  /* O DESENHO DO MODO (24/12, no lugar da carinha): o portão da Masmorra, com os olhos dos chefões no escuro. PORTAO = o ícone do botão (16 x 16); portal = a cena do painel (88 x 46), com tocha e olhos piscando */
  const PORTAO = ["....GggGGggG....", "..GgkkkkkkkkgG..", ".Gkkikkiikkikkg.", ".gkkikkiikkikkg.", "GgkkwkkwwkkwkkgG", "Ggkkkkkkkkkkkkgg", "gGkkkkkkkkkkkkGg", "Ggkyykkkkkkyykgg", "Ggkkyyykkyyykkgg", "gGkkkyykkyykkkGg", "Ggkkkkkkkkkkkkgg", "Ggkkkkkkkkkkkkgg", "gGkkkkkkkkkkkkGg", "GgkkkkkkkkkkkkgG", "SSSSSSSSSSSSSSSS", "ssssssssssssssss"];
  const P_COR = { k:"#0d0708", g:"#6f5c4c", G:"#a48d74", i:"#5c626c", w:"#e6e0d0", y:"#ffc533", S:"#8a7460", s:"#54443a" };
  const icone = () => { const c = document.createElement("canvas"); c.width = c.height = 16; const g = c.getContext("2d"); PORTAO.forEach((l, y) => [...l].forEach((x, i) => { if (P_COR[x]) { g.fillStyle = P_COR[x]; g.fillRect(i, y, 1, 1); } })); c.setAttribute("aria-hidden", "true"); return c; };
  const LP = 88, AP = 46, PM = LP / 2;
  // olhos no escuro: [x a partir do meio, y, tamanho, cor, de quanto em quanto tempo pisca, em que hora]
  const OLHOS = [[0, 24, 3, "#ffc533", 4100, 0], [-11, 33, 1, "#7dff9a", 3300, 900], [11, 35, 1, "#ff5a4a", 2900, 1700], [-10, 17, 1, "#8ad4ff", 3700, 2400], [11, 18, 1, "#d79aff", 4500, 3100]];
  const acaso = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  let parede = null;
  function muro(){   // o que não se mexe: parede de pedra, arco, grade levantada e degraus
    const c = document.createElement("canvas"); c.width = LP; c.height = AP; const g = c.getContext("2d"), R = (x, y, w, h, cor) => { g.fillStyle = cor; g.fillRect(x, y, w, h); };
    R(0, 0, LP, AP, "#1b1318");
    for (let l = 0; l < 7; l++) for (let k = -1; k < 9; k++) { const x = k * 11 + (l % 2) * 5, t = acaso(l * 13 + k * 7); R(x, l * 6, 10, 5, t > .66 ? "#3a2c30" : t > .33 ? "#33262b" : "#2c2126"); R(x, l * 6, 10, 1, "#48373a"); if (t > .8) R(x + 3, l * 6 + 2, 2, 1, "#241a1f"); }
    const dentro = (x, y, r, topo) => y >= topo + r ? Math.abs(x) <= r : Math.hypot(x, y - topo - r) <= r;
    for (let y = 0; y < 42; y++) for (let x = -22; x < 22; x++) { const X = x + .5, fora = dentro(X, y, 21, 1), vao = dentro(X, y, 16, 6); if (!fora) continue;
      if (vao) { R(PM + x, y, 1, 1, y > 34 && (x + y) % 2 ? "#1d0b10" : "#0a0508"); continue; }
      const a = y < 22 ? Math.floor((Math.atan2(22 - y, X) + .12) / .345) : 20 + Math.floor((y - 22) / 6) + (x > 0 ? 9 : 0), borda = !dentro(X, y, 20, 2), quina = !borda && dentro(X, y, 17, 5), t = acaso(a * 3 + 1);
      const junta = y < 22 ? ((Math.atan2(22 - y, X) + .12) / .345) % 1 < .1 : (y - 22) % 6 === 0; R(PM + x, y, 1, 1, junta ? "#3b2f2b" : borda ? "#b8a184" : quina ? "#5a4a40" : t > .5 ? "#8f7a66" : "#7d6957"); }
    // a grade levantada, com as pontas pra baixo
    for (let x = -12; x <= 12; x += 4) { const y0 = Math.ceil(22 - Math.sqrt(Math.max(0, 256 - x * x))), y1 = 13; if (y0 < y1) { R(PM + x - 1, y0, 2, y1 - y0, "#4d535e"); R(PM + x - 1, y0, 1, y1 - y0, "#7d8593"); } R(PM + x - 1, y1, 2, 1, "#aeb6c4"); R(PM + x - 1, y1 + 1, 1, 1, "#aeb6c4"); }
    R(PM - 13, 10, 26, 1, "#6a717e");
    [[24, 42, "#8f7a66", "#b8a184"], [29, 44, "#6f5c4c", "#8f7a66"]].forEach(([m, y, a, b]) => { R(PM - m, y, m * 2, 2, a); R(PM - m, y, m * 2, 1, b); });
    [10, LP - 11].forEach(x => { R(x - 1, 21, 3, 9, "#5a3a20"); R(x - 1, 21, 1, 9, "#8a5a30"); R(x - 2, 20, 5, 2, "#7d8593"); R(x - 2, 26, 5, 1, "#4d535e"); });
    return c;
  }
  function portal(c, t){
    const g = c.getContext("2d"), R = (x, y, w, h, cor) => { g.fillStyle = cor; g.fillRect(x, y, w, h); }; parede = parede || muro(); g.drawImage(parede, 0, 0);
    [10, LP - 11].forEach((x, k) => { const f = Math.floor(t / 130 + k * 2), a = f % 3; g.globalCompositeOperation = "lighter"; [[17, .05], [12, .07], [7, .1]].forEach(([r, o]) => { g.fillStyle = `rgba(255,140,50,${o})`; const q = r + a % 2; for (let y = -q; y <= q; y++) { const m = Math.round(Math.sqrt(q * q - y * y)); g.fillRect(x - m, 16 + y, m * 2 + 1, 1); } }); g.globalCompositeOperation = "source-over";
      R(x - 2, 15, 5, 5, "#e0532a"); R(x - 1 + (a === 1 ? 1 : 0), 12, 2, 4, "#e0532a"); R(x - 1, 14 + (a === 2 ? 1 : 0), 3, 5, "#ff9a3a"); R(x, 16, 1, 3, "#ffe07a"); R(x + (a === 0 ? -1 : 1), 10 - a, 1, 1, "#ff9a3a"); });
    OLHOS.forEach(([dx, y, n, cor, cada, hora]) => { const p = (t + hora) % cada, fecha = p < 130, meio = !fecha && p < 220; if (n === 1 && p > cada * .72) return;   // os pequenos somem de vez em quando
      [-1, 1].forEach(s => { const x = PM + dx; if (n === 1) { if (!fecha) R(x + (s < 0 ? -2 : 1), y, 1, 1, cor); return; }
        if (fecha) return R(s < 0 ? x - 7 : x + 3, y + 2, 4, 1, "#7a4a12"); for (let k = 0; k < 6; k++) { const X = s < 0 ? x - 8 + k : x + 7 - k, alto = meio ? 1 : k === 0 ? 1 : k < 4 ? 3 : 2; R(X, y + Math.floor(k * .6), 1, alto, k > 1 && k < 4 ? "#fff0a8" : cor); } R(s < 0 ? x - 5 : x + 4, y + 2, 1, meio ? 1 : 2, "#5a1a08"); }); });
    const s = (t % 4100) / 4100; if (s > .3 && s < .62) for (let k = 0; k < 7; k++) { const x = PM - 7 + k * 2, y = 31 + [0, 1, 2, 2, 2, 1, 0][k]; R(x, y, 1, 2, "#e6e0d0"); if (k < 6) R(x + 1, y + 1, 1, 1, "#3a1410"); }   // o sorriso aparece e some
  }
  const P = cria("mSoP", `<h2 id="mSoPT" data-t="cRound"></h2><p data-t="mSoTxt"></p><div class="msoItens"><p data-t="mSoItens"></p><div>${MASM_POKER.ITENS.filter(k => !MASM_POKER.SO_GRUPO.includes(k)).map(k => `<button type="button" data-it="${k}"><img src="${mesaIcone(k)}" alt=""></button>`).join("")}</div><p id="mSoItD" aria-live="polite"></p></div><p id="mSoRec"></p><button type="button" id="mSoAlb"></button><button type="button" class="btn lava" id="mSoVai" data-t="mSoVai"></button><button type="button" class="btn" id="mSoAmigos" data-t="mSoAmigos"></button><div class="row"><button type="button" class="btn ghost" id="mSoX" data-t="back2"></button></div>`);
  // toque num item: o nome e o que ele faz
  const itemDiz = k => { $("mSoItD").innerHTML = k ? `<b>${tr("mIt_" + k)}</b>: ${mesaEfeito(k, 1)}` : tr("mSoItDica"); P.querySelectorAll(".msoItens button").forEach(b => { b.classList.toggle("on", b.dataset.it === k); b.setAttribute("aria-label", tr("mIt_" + b.dataset.it)); }); };
  P.querySelector(".msoItens div").onclick = e => { const b = e.target.closest("button"); if (b) { itemDiz(b.dataset.it); try { SOM.clique(); } catch (x) {} } }; itemDiz("");
  const cena = document.createElement("canvas"); cena.width = LP; cena.height = AP; cena.setAttribute("aria-hidden", "true"); P.prepend(cena);
  let bate = 0; new MutationObserver(() => { clearInterval(bate); if (P.classList.contains("hide")) return; itemDiz(""); const t0 = performance.now() - 600, pinta = () => portal(cena, REDUZ ? 600 : performance.now() - t0); pinta(); if (!REDUZ) bate = setInterval(pinta, 110); }).observe(P, { attributes:true, attributeFilter:["class"] });
  cria("mSoFim", `<h2 id="mSoFimT"></h2><div class="msfParou"></div><div class="msfCaidos"></div><p class="msfPts"></p><div class="row"><button type="button" class="btn ghost" id="mSoSair" data-t="oQuit"></button><button type="button" class="btn ghost" id="mSoAlb2" data-t="mAlbB"></button><button type="button" class="btn lava" id="mSoDeNovo" data-t="mSoDeNovo"></button></div>`);
  const b = document.createElement("button"); b.type = "button"; b.className = "btn msModo"; b.id = "msM_masm"; b.appendChild(icone());
  b.insertAdjacentHTML("beforeend", `<span class="msTxt"><b data-t="cRound"></b><small data-t="mSoDesc"></small></span><i class="msSelo" data-t="msNovo"></i>`);
  const som = () => { try { SOM.init(); SOM.clique(); } catch (e) {} };
  b.onclick = () => { som(); MSIMPLES.fecha(); soPainel(true); }; $("msMaisP").querySelector(".msModo").before(b);
  $("mSoX").onclick = () => { som(); soPainel(false); }; $("mSoAlb").onclick = $("mSoAlb2").onclick = () => { som(); ALBUM.abre(); }; $("mSoVai").onclick = () => { som(); soComeca(false); };
  $("mSoSair").onclick = () => { som(); soSai(); }; $("mSoDeNovo").onclick = () => { som(); soLarga(); soComeca(true); };
  addEventListener("keydown", e => { if (e.key === "Escape" && !P.classList.contains("hide") && !ALBUM.aberto()) { e.stopPropagation(); soPainel(false); } }, true);
  // COM AMIGOS: a tela da sala de sempre, com o texto da Masmorra; quem cria a sala já começa com a Masmorra escolhida
  let amigos = false; const setup = $("oSetup"), txt = setup.querySelector('[data-t="onlineDesc"]');
  const veste = a => { amigos = a; $("oSetupT").dataset.t = a ? "cRound" : "onlineT"; txt.dataset.t = a ? "mSoAmigosD" : "onlineDesc"; [$("oSetupT"), txt].forEach(e => { e.innerHTML = tr(e.dataset.t); }); const r = $("msRodaB"); if (r) r.classList.toggle("hide", a); };
  $("mSoAmigos").onclick = () => { som(); soPainel(false); oSay("oSetupMsg"); veste(true); onlineSetup(); };
  $("bOnline").addEventListener("click", () => veste(false));
  const lobby0 = oLobbyModo; oLobbyModo = function(r, lider){ if (amigos && lider && !ON.cfg) { veste(false); ON.cfg = { modo:"corrida", tempo:TEMPO_PAD.corrida, rod:10, tipo:"contas", vidasM:MASM_VIDAS }; setTimeout(oCfgMuda, 0); } return lobby0.apply(this, arguments); };
  const st = document.createElement("style"); st.textContent = `
  .panel.mSo { position:fixed; inset:0; margin:auto; width:min(440px, calc(100vw - 32px)); height:fit-content; max-height:calc(100dvh - 32px); overflow:auto; z-index:20; text-align:center; box-sizing:border-box; }
  .mSo h2 { font-family:var(--display); letter-spacing:3px; font-size:16px; line-height:1.5; color:var(--amber); margin:0 0 8px; }
  .mSo p { margin:0 0 12px; line-height:1.45; } #mSoRec { color:var(--gold); } #mSoAlb { display:block; width:100%; margin:-4px 0 10px; padding:8px; background:#120c08aa; border:2px solid #a9803a; color:var(--cream); font-family:var(--ui); font-size:14px; line-height:1.3; cursor:pointer; } #mSoAlb:hover { border-color:var(--gold); } #mSoAlb b { font-family:var(--display); font-size:13px; letter-spacing:1px; color:var(--gold); margin-right:4px; } #mSoAlb span { display:inline-block; }
  #mSoP > canvas { width:264px; height:138px; max-width:100%; image-rendering:pixelated; display:block; margin:0 auto 12px; border:2px solid #120c08; box-sizing:content-box; } @media (min-width:480px) and (min-height:780px) { #mSoP > canvas { width:352px; height:184px; } } @media (max-height:740px) { #mSoP > canvas { width:176px; height:92px; } } @media (max-height:660px) { #mSoP > canvas { display:none; } .panel.mSo { padding:12px 16px; } }
  .msoItens { margin:0 0 12px; padding:9px 6px 8px; background:#120c08aa; border:2px dashed var(--line); } .mSo .msoItens p { margin:0 0 7px; font-size:.86em; } .msoItens div { display:grid; grid-template-columns:repeat(13, 1fr); gap:1px; } .msoItens button { min-width:0; height:32px; padding:0; border:0; background:none; cursor:pointer; } .msoItens button.on { background:#ffd25733; box-shadow:inset 0 0 0 2px #ffd257; } .msoItens img { width:28px; height:28px; max-width:100%; object-fit:contain; image-rendering:pixelated; display:block; margin:0 auto; } .mSo .msoItens #mSoItD { min-height:2.7em; margin:7px 0 0; font-size:.86em; line-height:1.35; } #mSoItD b { color:var(--gold); } @media (min-width:480px) { .msoItens div { grid-template-columns:repeat(19, 1fr); } } #mSoP > .btn { display:block; width:100%; margin:8px 0 0; } .mSo .row { margin-top:14px; } @media (max-height:760px) { #mSoP p, #mSoP .msoItens { margin-bottom:7px; } #mSoP .row { margin-top:8px; } #mSoP > canvas { margin-bottom:9px; } }
  .msfParou canvas { width:120px; height:120px; display:block; margin:0 auto 6px; } .msfParou b { color:#ff8a6a; }
  .msfCaidos { display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin:0 0 12px; } .msfCaidos:empty { display:none; } .msfCaidos div { width:64px; } .msfCaidos canvas { width:52px; height:52px; display:block; margin:0 auto; background:#120c08; border:2px solid var(--gold); }
  .msfCaidos small { display:block; margin-top:3px; font-size:9px; line-height:1.2; color:var(--muted); } .msfPts b { color:var(--gold); } #mSoFim .row { display:grid; grid-template-columns:1fr 1fr; gap:10px; } #mSoDeNovo { grid-column:1 / -1; order:-1; }`;
  document.head.appendChild(st); traduz();
})();
