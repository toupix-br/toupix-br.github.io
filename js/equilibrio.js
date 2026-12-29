/* ================= 27/12: EQUILÍBRIO CELULAR × COMPUTADOR (pedido do Mateus: "tirar a diff que toma dos pc") =================
   Quem digita no celular perde pra quem tem teclado de verdade. O líder escolhe, na sala, como equilibrar:
     - TEMPO A MAIS pra quem está no celular (+2, +3, +5 s ou +25%). Vale na Naja Party (o relógio da naja), na Corrida ao Núcleo
       (o tempo de cada pergunta) e nos dois modos novos (Proibido Digitar e Acerta ou Explode). A Velocidade continua com o desconto
       dela (js/vel-celular.js) e a Masmorra é todo mundo junto contra o chefão, então não precisa.
     - SEM COLAR: ninguém cola texto no campo de resposta durante a partida.
     - SALA: misto, só celular ou só computador. Vale na hora de ENTRAR na sala (quem já está dentro não é expulso; o saguão avisa).
   Cada aparelho diz o que é (📱 ou 💻) e aparece assim ao lado do nome no saguão. Quem quiser troca no botão "ESTOU NO…" do saguão
   (um tablet com teclado, por exemplo).

   Onde fica no banco, SEM regra nova no Firebase:
     - o aparelho de cada um: rooms/<sala>/live/<id>/c = { g:0, d:0, cel:1 } enquanto a sala espera (as regras já aceitam "c" com g e d);
     - a escolha do líder: game/cfg/eq = { b, colar, plat }; no começo da partida o líder copia quem está no celular pra game/cfg/cel.
   Pra desligar tudo: EQ_LIGADO = false. */
const EQ_LIGADO = true;
var EQ = (() => {
  const CH = "tpAparelho", BONUS = ["0", "2", "3", "5", "25%"], PLATS = ["misto", "cel", "pc"];
  Object.assign(STR.pt, { eqT:"⚖️ Celular × PC", eqBonus:"Tempo a mais no celular", eqB_0:"sem bônus", eqB_2:"+2 s", eqB_3:"+3 s", eqB_5:"+5 s", "eqB_25%":"+25%",
    eqColar:"Sem colar (Ctrl+V)", eqPlat:"Sala", eqP_misto:"mista", eqP_cel:"só celular", eqP_pc:"só computador", eqEstou:"ESTOU NO", eqCel:"📱 CELULAR", eqPc:"💻 COMPUTADOR",
    eqSoCel:"essa sala é só pra quem está no celular", eqSoPc:"essa sala é só pra quem está no computador", eqFora:"fora do tipo da sala: {a}", eqSemColar:"colar está desligado nesta sala",
    eqSelo:"{b} no celular", eqSeloColar:"sem colar", eqSeloPlat:"sala {a}" });
  Object.assign(STR.en, { eqT:"⚖️ Phone × PC", eqBonus:"Extra time on phones", eqB_0:"no bonus", eqB_2:"+2 s", eqB_3:"+3 s", eqB_5:"+5 s", "eqB_25%":"+25%",
    eqColar:"No pasting (Ctrl+V)", eqPlat:"Room", eqP_misto:"mixed", eqP_cel:"phones only", eqP_pc:"computers only", eqEstou:"I'M ON", eqCel:"📱 PHONE", eqPc:"💻 COMPUTER",
    eqSoCel:"this room is for phone players only", eqSoPc:"this room is for computer players only", eqFora:"outside the room type: {a}", eqSemColar:"pasting is off in this room",
    eqSelo:"{b} on phones", eqSeloColar:"no pasting", eqSeloPlat:"{a} room" });
  if (!EQ_LIGADO) return { cel:() => false, bonusMs:() => 0, cfg:() => ({ b:"0", colar:0, plat:"misto" }), celDe:() => false, mapa:() => ({}) };

  // o aparelho: o que a pessoa escolheu, senão o que o navegador diz (tela de toque sem mouse)
  const palpite = () => { try { const ua = navigator.userAgent || ""; if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return true;
    return navigator.maxTouchPoints > 0 && matchMedia("(pointer: coarse)").matches && !matchMedia("(any-pointer: fine)").matches; } catch (e) { return false; } };
  const cel = () => { let v = null; try { v = localStorage.getItem(CH); } catch (e) {} return v === "cel" ? true : v === "pc" ? false : palpite(); };
  const padrao = () => ({ b:"3", colar:0, plat:"misto" });
  // a escolha do líder (fica no cfg da sala, que o líder já grava em game/cfg enquanto a sala espera)
  function cfg(r) { const c = (r && r.game && r.game.cfg && r.game.cfg.eq) || (typeof ON !== "undefined" && ON && ON.room && ON.room.game && ON.room.game.cfg && ON.room.game.cfg.eq) || null, p = padrao();
    return c ? { b:BONUS.includes(String(c.b)) ? String(c.b) : p.b, colar:c.colar ? 1 : 0, plat:PLATS.includes(c.plat) ? c.plat : p.plat } : p; }
  const meu = () => { const c = oCfg(); if (!c.eq) c.eq = padrao(); return c.eq; };
  // quem está no celular: durante a partida vale a lista que o líder copiou (game/cfg/cel); no saguão, o que cada um publicou
  function celDe(u, r) { r = r || (ON && ON.room) || {}; const g = r.game || {}, m = g.cfg && g.cfg.cel; if (r.meta && r.meta.state === "play" && m) return !!m[u];
    const c = ((r.live || {})[u] || {}).c; return c && c.cel != null ? !!c.cel : (ON && u === ON.uid ? cel() : false); }
  function mapa(r) { const m = {}; Object.keys((r && r.players) || {}).forEach(u => { if (celDe(u, { ...r, meta:{ state:"lobby" } })) m[u] = 1; }); return m; }
  // o tempo a mais de um jogador, em ms, sobre um tempo base em segundos
  function bonusMs(u, baseS, r) { if (!celDe(u, r)) return 0; const b = cfg(r).b; return b === "25%" ? Math.round((baseS || 0) * 250) : (+b || 0) * 1000; }
  const selo = r => { const e = cfg(r), s = []; if (e.b !== "0") s.push(tr("eqSelo", { b:tr("eqB_" + e.b) })); if (e.colar) s.push(tr("eqSeloColar")); if (e.plat !== "misto") s.push(tr("eqSeloPlat", { a:tr("eqP_" + e.plat) })); return s.join(" · "); };

  /* ---------- o saguão: as escolhas do líder, o selo pros outros e o ícone de cada um ---------- */
  let caixa = null;
  function monta() {
    if (caixa) return; caixa = document.createElement("div"); caixa.id = "eqCaixa";
    caixa.innerHTML = `<div id="eqLider"><b id="eqTit"></b>
        <label class="olives"><span id="eqBonusT"></span> <select id="eqBonusSel"></select></label>
        <label class="olives"><span id="eqPlatT"></span> <select id="eqPlatSel"></select></label>
        <label class="olives eqChk"><input type="checkbox" id="eqColarChk"> <span id="eqColarT"></span></label></div>
      <p class="help" id="eqSelo"></p><p class="help" id="eqAviso"></p>
      <button class="btn ghost" id="eqEstou" type="button"></button>`;
    $("oMsg").before(caixa);
    $("eqBonusSel").onchange = e => { meu().b = e.target.value; oCfgMuda(); };
    $("eqPlatSel").onchange = e => { meu().plat = e.target.value; oCfgMuda(); };
    $("eqColarChk").onchange = e => { meu().colar = e.target.checked ? 1 : 0; oCfgMuda(); };
    $("eqEstou").onclick = () => { try { localStorage.setItem(CH, cel() ? "pc" : "cel"); } catch (e) {} publica(true); if (ON && ON.room) oDesenha(ON.room); };
    const st = document.createElement("style"); st.textContent = "#eqCaixa{margin:6px 0 2px}#eqLider{border:2px solid #4a3524;padding:6px 8px;margin-bottom:4px}#eqLider>b{display:block;color:#f2a93b;font-size:12px;letter-spacing:.08em;margin-bottom:2px}" +
      ".eqChk{display:flex;align-items:center;gap:6px}#eqEstou{font-size:11px;padding:4px 8px;margin:2px 0}#eqSelo:empty,#eqAviso:empty{display:none}#eqAviso{color:#ffb38a}.eqAp{margin-left:5px;font-style:normal}"; document.head.appendChild(st);
  }
  function publica(forca) {   // o meu aparelho, pra sala ver (só enquanto a sala espera: na partida o "c" é do modo que está rodando)
    try { if (!ON || ON.solo || !ON.room || !ON.room.meta || ON.room.meta.state !== "lobby") return; const c = ((ON.room.live || {})[ON.uid] || {}).c, v = cel() ? 1 : 0;
      if (!forca && c && c.g === 0 && c.cel === v) return; if (!forca && ON.eqPubT && performance.now() - ON.eqPubT < 4000) return; ON.eqPubT = performance.now();
      if (!(ON.room.live || {})[ON.uid]) return;   // o nó ainda não chegou
      FB.update(oRef(`${ON.code}/live/${ON.uid}`), { c:{ g:0, d:0, cel:v } }).catch(() => {}); } catch (e) {} }
  const desenha0 = oDesenha;
  oDesenha = function(r) { const ret = desenha0.apply(this, arguments);
    try { if (!ON || !r || !r.meta || ON.solo) return ret; monta(); publica(false);
      if (r.meta.state !== "lobby") return ret;
      const lider = ON.host === ON.uid, e = lider ? meu() : cfg(r), pl = r.players || {}, ids = Object.keys(pl).sort((a, b) => pl[a].joined - pl[b].joined);
      if (caixa.dataset.lang !== CFG.lang) { caixa.dataset.lang = CFG.lang; $("eqTit").textContent = tr("eqT"); $("eqBonusT").textContent = tr("eqBonus"); $("eqPlatT").textContent = tr("eqPlat"); $("eqColarT").textContent = tr("eqColar");
        $("eqBonusSel").innerHTML = BONUS.map(b => `<option value="${b}">${tr("eqB_" + b)}</option>`).join(""); $("eqPlatSel").innerHTML = PLATS.map(p => `<option value="${p}">${tr("eqP_" + p)}</option>`).join(""); }
      $("eqLider").classList.toggle("hide", !lider); if (lider) { $("eqBonusSel").value = e.b; $("eqPlatSel").value = e.plat; $("eqColarChk").checked = !!e.colar; }
      $("eqSelo").textContent = lider ? "" : (selo(r) ? "⚖️ " + selo(r) : "");
      $("eqEstou").textContent = `${tr("eqEstou")}: ${tr(cel() ? "eqCel" : "eqPc")}`;
      // o ícone de cada um na lista, e quem está fora do tipo da sala
      const lis = $("oList").children, fora = [];
      ids.forEach((u, i) => { const li = lis[i]; if (!li) return; const c = celDe(u, r); if (!li.querySelector(".eqAp")) { const s = document.createElement("i"); s.className = "eqAp"; s.textContent = c ? "📱" : "💻"; li.appendChild(s); }
        if ((e.plat === "cel" && !c) || (e.plat === "pc" && c)) fora.push(pl[u].name); });
      $("eqAviso").textContent = fora.length ? tr("eqFora", { a:fora.join(", ") }) : "";
    } catch (x) { console.error("[equilibrio] saguão", x); }
    return ret; };

  /* ---------- começo da partida: o líder copia quem está no celular pra dentro do cfg (todo modo grava cfg:{...oCfg()}) ---------- */
  $("oStartB").addEventListener("click", () => { try { if (ON && ON.host === ON.uid && ON.room) { const c = oCfg(); c.cel = mapa(ON.room); if (!c.eq) c.eq = padrao(); } } catch (e) {} }, true);   // na captura: roda antes do começo de qualquer modo

  /* ---------- entrar: sala só celular / só computador ---------- */
  const entra0 = oEntra;
  oEntra = async function(code, name, criar) {
    try { if (!criar && window.FB && code) { const s = await FB.get(oRef(code + "/game/cfg/eq")), e = s.exists() ? s.val() : null, c = cel();
      if (e && ((e.plat === "cel" && !c) || (e.plat === "pc" && c))) return oSay("oSetupMsg", e.plat === "cel" ? "eqSoCel" : "eqSoPc"); } } catch (x) {}
    return entra0.apply(this, arguments); };

  /* ---------- sem colar ---------- */
  const semColar = () => { try { return !!(ON && !ON.solo && ON.room && ON.room.meta && ON.room.meta.state === "play" && cfg(ON.room).colar); } catch (e) { return false; } };
  ["paste", "drop"].forEach(ev => document.addEventListener(ev, e => { const t = e.target; if (!semColar() || !t || !/^(INPUT|TEXTAREA)$/.test(t.tagName)) return; e.preventDefault();
    try { const m = $("msg"); if (m && m.offsetParent) m.textContent = tr("eqSemColar"); if (window.PALCO && PALCO.aviso) PALCO.aviso(tr("eqSemColar")); } catch (x) {} }, true));

  /* ---------- tempo a mais: Naja Party (relógio da naja, no celular do líder) e Corrida ao Núcleo (tempo de cada pergunta, em cada celular) ---------- */
  const tick0 = oTickGeral;
  oTickGeral = function() { try { const g = ON && ON.room && ON.room.game;
      // Naja: o relógio recomeça cheio a cada passada (oRelogio). 0,4 s depois (pro banco já dizer com quem a naja está), soma o bônus uma vez por relógio.
      if (g && g.modo === "naja" && g.phase === "go" && ON.host === ON.uid && ON.t0 && ON.eqT0 !== ON.t0 && performance.now() - ON.t0 > 400 && !ON.biting) { ON.eqT0 = ON.t0; ON.dur += bonusMs(g.turn, ON.dur / 1000, ON.room); }
    } catch (e) {} return tick0.apply(this, arguments); };
  const partida0 = oPartida;
  oPartida = function(r) { const ret = partida0.apply(this, arguments);
    try { const g = r.game; if (g && g.modo === "lado" && g.phase !== "fim" && document.body.classList.contains("lado") && ON.eqLado !== g.gid) { ON.eqLado = g.gid;   // uma vez por partida, depois que a Corrida entrou
      const b = bonusMs(ON.uid, (g.cfg && g.cfg.tempo) || 25, r); if (b) CFG.tempo += Math.round(b / 1000); } } catch (e) {} return ret; };   // a Corrida devolve o tempo de antes sozinha quando acaba (salaSai)

  return { cel, cfg, celDe, mapa, bonusMs, selo, publica };
})();
