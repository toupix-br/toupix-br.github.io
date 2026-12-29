/* ================= 27/12: ACERTA OU EXPLODE — modo de sala novo (pedido do Mateus) =================
   Uma categoria e um teclado de letras. A pessoa da vez fica no meio da arena, com dois bichos da masmorra nas pontas, e tem
   poucos segundos pra digitar algo da categoria que comece com uma letra que ainda está no teclado. Valeu: o bloco da letra cai
   do céu, some em fumaça e a letra SAI do teclado (ninguém mais começa com ela). Conforme o tempo acaba, os bichos chegam perto;
   estourou o tempo, eles atacam e a pessoa perde 1 vida.
   Quem decide se a palavra vale:
     - o jogo, quando conhece a resposta (a mesma conferência de sempre, `acha`, na lista da pergunta): vale na hora;
     - a GALERA, quando o jogo não conhece: abre a votação (5 s), "✓ VALE" ou "✕ NÃO VALE". Só os OUTROS jogadores vivos votam
       (quem mandou a palavra não vota nela). Maioria dizendo NÃO VALE = recusada, e os bichos atacam. Sem maioria contra até o
       tempo acabar = vale. Cada voto leva o número da vez (vn), então voto de uma vez antiga não conta.
   Letras (o líder escolhe): "só a inicial" (clássico) ou "letra por letra" (caos: saem a inicial e mais duas letras da palavra).
   Alfabeto: sem K, W e Y (padrão) ou A–Z completo. A rodada acaba quando sobram poucas letras; aí vem outra categoria com o teclado
   cheio. Ganha quem sobrar, ou quem tiver mais pontos no fim das rodadas.
   Cena e base da sala: js/palco.js. Pra tirar o modo: EXPLODE_LIGADO = false. */
const EXPLODE_LIGADO = true;
(() => {
  if (!EXPLODE_LIGADO || !window.PALCO) return;
  const ID = "explode", PTS = 10, VOTO_MS = 5000, REVELA_MS = 4200, MIN_LETRAS = 5, ALFA = { pt:"ABCDEFGHIJLMNOPQRSTUVXZ", az:"ABCDEFGHIJKLMNOPQRSTUVWXYZ" };
  const str = {
    pt:{ m_explode:"💥 Acerta ou Explode", d_explode:"uma categoria e um teclado de letras. Na sua vez, digite algo que comece com uma letra que ainda está lá: valeu, a letra cai e some. Demorou? Os bichos atacam. Palavra que o jogo não conhece vai pra votação da galera.",
      exVidas:"Vidas", exLetras:"Letras que somem", exL_inicial:"só a inicial", exL_todas:"letra por letra (caos)", exAlfa:"Alfabeto", exA_pt:"sem K, W e Y", exA_az:"A a Z completo", exJuiz:"Quem julga", exJ_galera:"o jogo e a galera (votação)", exJ_livre:"vale tudo (sem votação)", exRod:"Rodadas",
      exOkJogo:"✓ {a}: “{w}” · caiu {l}", exOkGalera:"✓ a galera aprovou “{w}” · caiu {l}", exJulga:"🗳 “{w}” vale? A galera decide!", exJulgaMeu:"🗳 a galera está julgando “{w}”…", exNao:"✕ A galera não aprovou “{w}”! {a} perdeu 1 vida",
      exLetra:"a letra {l} já caiu · comece com outra", exRep:"“{w}” já foi usada · tenta outra", exNova:"categoria nova · teclado cheio!", exAcabou:"acabaram as letras!", exDica:"digite e aperte Enter…", exSobram:"sobram {n} letras", exVotoNao:"✕ NÃO VALE {a}/{b}", exVotoSim:"✓ VALE {a}", exSeuVoto:"voto enviado" },
    en:{ m_explode:"💥 Hit or Explode", d_explode:"one category and a keyboard of letters. On your turn, type something that starts with a letter still on it: if it counts, the letter falls and is gone. Too slow? The beasts attack. Words the game doesn't know go to a vote.",
      exVidas:"Lives", exLetras:"Letters that vanish", exL_inicial:"first letter only", exL_todas:"letter by letter (chaos)", exAlfa:"Alphabet", exA_pt:"no K, W, Y", exA_az:"full A to Z", exJuiz:"Who judges", exJ_galera:"the game and the room (vote)", exJ_livre:"anything goes (no vote)", exRod:"Rounds",
      exOkJogo:"✓ {a}: “{w}” · {l} fell", exOkGalera:"✓ the room approved “{w}” · {l} fell", exJulga:"🗳 does “{w}” count? The room decides!", exJulgaMeu:"🗳 the room is judging “{w}”…", exNao:"✕ The room said no to “{w}”! {a} lost 1 life",
      exLetra:"letter {l} is gone · start with another", exRep:"“{w}” was already used · try another", exNova:"new category · full keyboard!", exAcabou:"out of letters!", exDica:"type and press Enter…", exSobram:"{n} letters left", exVotoNao:"✕ NO WAY {a}/{b}", exVotoSim:"✓ COUNTS {a}", exSeuVoto:"vote sent" } };
  const M = { id:ID, arena:true, cenario:"covil", musica:"masmorra", tempos:[8, 10, 12, 15, 20], tempoPad:10, str,
    campos:[{ k:"ev", rot:"exVidas", ops:[1, 2, 3], pad:2 }, { k:"el", rot:"exLetras", ops:["inicial", "todas"], txt:"exL_", pad:"inicial" }, { k:"ea", rot:"exAlfa", ops:["pt", "az"], txt:"exA_", pad:"pt" },
      { k:"ej", rot:"exJuiz", ops:["galera", "livre"], txt:"exJ_", pad:"galera" }, { k:"er", rot:"exRod", ops:[1, 2, 3, 5], pad:3 }] };
  const V = (g, k) => PALCO.valor(M, g.cfg, k), nomeDe = (r, u) => ((r.players || {})[u] || {}).name || "?", letrasDe = g => ALFA[V(g, "ea")] || ALFA.pt;

  let CAT = null;
  function categorias() { if (CAT && CAT.lang === CFG.lang) return CAT.ids;
    const ids = pool().filter(d => (d.fam === "curada" || d.fam === "stop") && !/_\d?l_/.test(d.id)).filter(d => { const Q = getQ(d.id); return Q && !Q.exata && Q.lista.length >= 60; }).map(d => d.id);
    CAT = { lang:CFG.lang, ids }; return ids; }

  /* ---------- o juiz (celular do líder) ---------- */
  const tempoMs = (g, r, u) => (g.cfg.tempo || M.tempoPad) * 1000 + EQ.bonusMs(u, g.cfg.tempo || M.tempoPad, r);
  function proxCom(g, r, de, lv) { const o = g.order, i = o.indexOf(de); for (let k = 1; k <= o.length; k++) { const u = o[(i + k + o.length) % o.length]; if ((r.players || {})[u] && (lv[u] | 0) > 0) return u; } return null; }
  const acabou = (g, r, lv) => { const v = g.order.filter(u => (r.players || {})[u] && (lv[u] | 0) > 0).length; return v === 0 || (g.order.length > 1 && v <= 1); };
  M.novo = (g, r) => { const cs = categorias(); if (!cs.length) return null; const lv = {}, pt = {}; g.order.forEach(u => { lv[u] = V(g, "ev"); pt[u] = 0; });
    const q = PALCO.sorteia(cs, []), ini = Math.max(FB.now(), g.t0) + 2800, quem = g.order[0];
    return { f:"vez", q, L:letrasDe(g), v:quem, n:1, i:ini, t:ini + tempoMs(g, r, quem), lv, pt, rd:1, R:V(g, "er"), us:[], qs:[q], pri:quem }; };
  function passa(g, r, up, lv, espera) { const x = g.x, nx = proxCom(g, r, x.v, lv), ini = FB.now() + espera; if (!nx) return revela(g, r, up, lv);
    Object.assign(up, { "x/f":"vez", "x/w":null, "x/v":nx, "x/n":x.n + 1, "x/i":ini, "x/t":ini + tempoMs(g, r, nx) }); return up; }
  function revela(g, r, up, lv) { const x = g.x; Object.assign(up, { "x/f":"rev", "x/w":null, "x/v":null, "x/n":x.n + 1, "x/t":FB.now() + REVELA_MS, "x/ult":acabou(g, r, lv) || x.rd >= x.R ? 1 : 0 }); return up; }
  function ataque(g, r, lv, ev) { const x = g.x; lv[x.v]--; const up = { ["x/lv/" + x.v]:lv[x.v], "x/ev":ev }; return acabou(g, r, lv) ? revela(g, r, up, lv) : passa(g, r, up, lv, 2000); }
  function aceita(g, r, lv, w, chaves, peloJogo) { const x = g.x, k = chaves[0], ini = k[0].toUpperCase(), sai = [ini];
    if (V(g, "el") === "todas") for (const ch of k.slice(1).toUpperCase()) { if (sai.length >= 3) break; if (x.L.includes(ch) && !sai.includes(ch)) sai.push(ch); }
    const L = [...x.L].filter(c => !sai.includes(c)).join(""), up = { "x/L":L, "x/us":(x.us || []).concat(chaves).slice(-220), ["x/pt/" + x.v]:((x.pt || {})[x.v] || 0) + PTS, "x/ev":{ id:FB.now(), k:"ok", u:x.v, n:x.n, w, l:sai.join(""), j:peloJogo ? 1 : 0 } };
    return L.length <= MIN_LETRAS ? revela(g, r, up, lv) : passa(g, r, up, lv, 1500 + sai.length * 250); }
  M.tick = (g, r) => { const x = g.x, agora = FB.now(), pl = r.players || {}, lv = { ...(x.lv || {}) }, ev = k => ({ id:agora, k, u:x.v, n:x.n });
    if (x.f === "rev") { if (agora < x.t) return null; if (x.ult) return { phase:"fim" };
      const quem = proxCom(g, r, x.pri || g.order[0], lv) || g.order[0], q = PALCO.sorteia(categorias(), x.qs || []), ini = agora + 1500;
      return { "x/f":"vez", "x/q":q, "x/qs":(x.qs || []).concat(q).slice(-40), "x/L":letrasDe(g), "x/us":null, "x/rd":x.rd + 1, "x/v":quem, "x/pri":quem, "x/n":x.n + 1, "x/i":ini, "x/t":ini + tempoMs(g, r, quem), "x/ev":{ id:agora, k:"nova" } }; }
    if (acabou(g, r, lv)) return revela(g, r, {}, lv);
    if (!pl[x.v] || !(lv[x.v] > 0)) return passa(g, r, {}, lv, 300);
    if (x.f === "julga") {   // a votação: só os outros jogadores vivos e presentes; voto de outra vez (vn diferente) não conta
      const vot = g.order.filter(u => u !== x.v && pl[u] && lv[u] > 0), need = Math.floor(vot.length / 2) + 1; let sim = 0, nao = 0;
      vot.forEach(u => { const c = oViva(r.live || {}, u, "c", g); if (c && c.vn === x.n) (c.vv ? sim++ : nao++); });
      if (nao >= need) return ataque(g, r, lv, { ...ev("nao"), w:x.w });
      if (sim >= need || agora > x.t || !vot.length) return aceita(g, r, lv, x.w, [normKey(x.w)], false);
      return null; }
    if (agora > x.t) return ataque(g, r, lv, ev("tempo"));
    const c = PALCO.novoEnvio(g, r, x.v); if (!c || c.n !== x.n || !c.w || agora < x.i - 500) return null;
    const w = String(c.w).replace(/\s+/g, " ").trim().slice(0, 40), k = normKey(w); if (!k || !/^[a-z]/.test(k)) return null;
    const ini = k[0].toUpperCase(); if (!x.L.includes(ini)) return { "x/ev":{ ...ev("letra"), l:ini } };
    const Q = getQ(x.q), a = Q ? acha(w, Q) : null, ka = a ? normKey(a.nome) : null, us = x.us || [];
    if (us.includes(k) || (ka && us.includes(ka))) return { "x/ev":{ ...ev("rep"), w } };
    if (a) return aceita(g, r, lv, w, ka && ka !== k ? [k, ka] : [k], true);
    const vot = g.order.filter(u => u !== x.v && pl[u] && lv[u] > 0);
    if (V(g, "ej") === "livre" || !vot.length) return aceita(g, r, lv, w, [k], false);
    return { "x/f":"julga", "x/w":w, "x/i":agora, "x/t":agora + VOTO_MS, "x/ev":{ ...ev("julga"), w } }; };

  /* ---------- a tela de cada um ---------- */
  M.envia = (t, r) => { const g = r.game, x = g.x; if (x.f !== "vez" || x.v !== ON.uid) return false; PALCO.manda(g, { n:x.n, w:t.slice(0, 40) }); PALCO.aviso(tr("pcEnviado")); return true; };
  function vota(v) { const g = ON && ON.room && ON.room.game, x = g && g.x; if (!x || x.f !== "julga" || x.v === ON.uid || !((x.lv || {})[ON.uid] > 0) || !g.order.includes(ON.uid)) return;
    ON.exVoto = x.n; PALCO.manda(g, { vn:x.n, vv:v ? 1 : 0 }); try { SOM.clique(); } catch (e) {} M.tela(ON.room, g); }
  M.tela = (r, g) => { const x = g.x, Q = getQ(x.q), E = PALCO.el, eu = ON.uid, rev = x.f === "rev", julga = x.f === "julga", pl = r.players || {}, lvs = x.lv || {};
    E("pcCat").textContent = Q ? (CFG.lang === "en" && Q.en ? Q.en : Q.q) : "…"; E("pcSub").textContent = `${tr("pcRodada", { n:x.rd, t:x.R })} · ${tr("exSobram", { n:(x.L || "").length })}`;
    const todas = letrasDe(g), minha = x.f === "vez" && x.v === eu, filas = innerWidth < 560 ? 3 : 2, porFila = Math.ceil([...todas].length / filas), h = [...todas].map((l, i) => (i && i % porFila === 0 ? `<i class="pcQuebra"></i>` : "") + `<button type="button" class="pcTecla${x.L.includes(l) ? "" : " fora"}" data-l="${l}"${x.L.includes(l) && minha ? "" : " disabled"}>${l}</button>`).join("");   // 28/12: fileiras iguais (8+8+7 no celular, 12+11 no PC), a última centralizada
    const G = E("pcGrade"); if (G.dataset.h !== h) { G.dataset.h = h; G.innerHTML = h; G.className = "pcTeclas"; G.onclick = e => { const b = e.target.closest(".pcTecla"); if (!b || b.disabled) return; const i = E("pcIn"); if (!i.disabled) { if (!i.value) i.value = b.dataset.l.toLowerCase(); i.focus(); } }; }   // tocar na letra já começa a palavra (ajuda no celular)
    E("pcResta").textContent = "";
    const max = V(g, "ev"), fora = {}; g.order.forEach(u => { if (!(lvs[u] > 0)) fora[u] = 1; });
    PALCO.mostra({ jog:PALCO.jogadores(r, g, lvs, max, fora), vez:rev ? null : x.v, fala:rev ? "" : julga ? x.w : minha ? "" : ((r.live || {})[x.v] || {}).t || "", ini:x.i, fim:rev ? 0 : x.t, pausa:rev, calma:julga });
    const viva = lvs[eu] > 0, naRoda = g.order.includes(eu); PALCO.campo(minha, minha ? tr("exDica") : tr(!naRoda ? "pcAssiste" : viva ? "pcEspere" : "pcFora"));
    // a votação
    const V0 = E("pcVoto"); V0.classList.toggle("hide", !julga);
    if (julga) { const vot = g.order.filter(u => u !== x.v && pl[u] && lvs[u] > 0), need = Math.floor(vot.length / 2) + 1; let sim = 0, nao = 0; vot.forEach(u => { const c = oViva(r.live || {}, u, "c", g); if (c && c.vn === x.n) (c.vv ? sim++ : nao++); });
      const posso = vot.includes(eu), votei = ON.exVoto === x.n; E("pcVotoW").textContent = `“${x.w}”`; E("pcVale").textContent = tr("exVotoSim", { a:sim }); E("pcNao").textContent = tr("exVotoNao", { a:nao, b:need });
      E("pcVale").disabled = E("pcNao").disabled = !posso || votei; E("pcVale").onclick = () => vota(true); E("pcNao").onclick = () => vota(false);
      PALCO.aviso(tr(x.v === eu ? "exJulgaMeu" : votei ? "exSeuVoto" : "exJulga", { w:x.w })); }
    else if (rev) PALCO.aviso(tr("exAcabou"));
    else if (!ON.exMsgAte || performance.now() > ON.exMsgAte) PALCO.aviso(minha ? tr("pcSua") : tr("pcVez", { a:nomeDe(r, x.v) })); };
  M.evento = (ev, r, g) => { const a = nomeDe(r, ev.u), meu = ev.u === ON.uid, fala = (k, v, alerta, ms = 2200) => { ON.exMsgAte = performance.now() + ms; PALCO.aviso(tr(k, v), alerta); };
    try { if (ev.k === "ok") { [...String(ev.l || "")].forEach((l, i) => PALCO.fx("bloco", { u:ev.u, letra:l, atraso:i * 260 })); PALCO.fx("ok", { u:ev.u }); SOM.pousa(2); fala(ev.j ? "exOkJogo" : "exOkGalera", { a, w:ev.w, l:[...String(ev.l || "")].join(", ") }, false, 2400); }
      else if (ev.k === "julga") { SOM.conta && SOM.conta(false); }
      else if (ev.k === "nao") { PALCO.fx("ataque", { u:ev.u }); SOM.urro ? SOM.urro() : SOM.erro(); fala("exNao", { a, w:ev.w }, true, 3000); }
      else if (ev.k === "tempo") { PALCO.fx("ataque", { u:ev.u }); SOM.urro ? SOM.urro() : SOM.erro(); fala("pcTempo", { a }, true, 2600); }
      else if (ev.k === "letra" && meu) { SOM.erro(); fala("exLetra", { l:ev.l }, true); }
      else if (ev.k === "rep" && meu) { SOM.erro(); fala("exRep", { w:ev.w }, true); }
      else if (ev.k === "nova") { SOM.conta && SOM.conta(false); fala("exNova", {}, false, 1600); } } catch (e) {} };
  M.juiz = (g, r) => { const x = g.x, ini = FB.now() + 800; return x.f === "vez" && x.v ? { "x/i":ini, "x/t":ini + tempoMs(g, r, x.v) } : x.f === "julga" ? { "x/t":FB.now() + VOTO_MS } : null; };
  M.sai = () => { if (ON) { ON.exMsgAte = 0; ON.exVoto = 0; } const v = PALCO.el("pcVoto"); if (v) v.classList.add("hide"); };
  try { PALCO.modo(M); } catch (e) { console.error("[explode]", e); }
})();
