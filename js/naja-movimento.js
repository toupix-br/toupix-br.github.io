/* ================= 18/12 (pedido do quito): toupeiras da Naja Party com movimento =================
   A roda é apagada e redesenhada a cada atualização (cada letra digitada), então toda animação aqui segue o relógio:
   o "animation-delay" negativo faz a toupeira nova continuar exatamente do ponto em que a antiga estava.
   Movimentos: 1 respirando (todos) · 2 sua vez (pula com brilho) · 3 digitando (treme enquanto escreve)
               4 passou (pulinho de alívio) · 5 mordido (chacoalha, fica vermelho e afunda) · 6 de olho (vira pro lado da naja)
   Visual em css/naja-movimento.css. Com "menos movimento" ligado, nada mexe. Pra voltar como era: NAJA_MOVE = false. */
var NAJA_MOVE = true;
(function () {
  if (!NAJA_MOVE || typeof oTela !== "function") return;
  const calmo = () => { try { return V6.calmo(); } catch (e) { return false; } };
  const fase = u => { let s = 0; for (const ch of String(u)) s = Math.imul(s ^ ch.charCodeAt(0), 2654435761); return (s >>> 0) % 2400; };   // cada um num ritmo
  const texto = {}, digitaAte = {}, alivio = {}, mordida = {};
  let fbN = null, mordK = null, viu = false;   // viu: a 1ª olhada só anota o que já tinha acontecido (quem entra no meio não vê pulo velho)
  const ALIVIO = 900, MORDE = 1800;

  const oTela0 = oTela;
  oTela = function (r) {
    oTela0(r);
    try { mexe(r); } catch (e) { console.error("[naja-movimento]", e); }
  };

  function mexe(r) {
    const den = document.getElementById("den"); if (!den || !r || !r.game) return;
    den.classList.toggle("nmOn", !calmo());
    if (calmo()) return;
    const g = r.game, pl = r.players || {}, lv = r.live || {}, ord = (g.order || []).filter(u => pl[u]), agora = performance.now();
    // eventos: passou a naja (resposta aceita) e mordida
    const fbAgora = g.fb ? g.fb.n : null, mkAgora = g.phase === "bite" && g.bit ? g.round + "|" + g.bit + "|" + ((g.bites || {})[g.bit] || 0) : mordK;
    if (viu && g.fb && fbAgora !== fbN && g.fb.k === "ok" && g.fb.u) alivio[g.fb.u] = agora;
    if (viu && mkAgora !== mordK) mordida[g.bit] = agora;
    fbN = fbAgora; mordK = mkAgora; viu = true;
    const seats = [...den.querySelectorAll(".seat")]; if (seats.length !== ord.length) return;
    const on = ord.indexOf(g.turn), xOn = on >= 0 ? parseFloat(seats[on].style.left) : 50;
    seats.forEach((se, i) => {
      const u = ord[i], img = se.querySelector(".mnd img"); if (!img) return;
      const t = (u === g.turn && lv[u] && typeof lv[u].t === "string") ? lv[u].t : "";
      if (t !== (texto[u] || "")) { if (t.length > (texto[u] || "").length) digitaAte[u] = agora + 450; texto[u] = t; }
      let cls = "nmRespira", ini = agora + fase(u);
      if (se.classList.contains("out")) cls = "";
      else if (mordida[u] && agora - mordida[u] < MORDE) { cls = "nmMordido"; ini = agora - mordida[u]; }
      else if (alivio[u] && agora - alivio[u] < ALIVIO) { cls = "nmPassou"; ini = agora - alivio[u]; }
      else if (u === g.turn && g.phase === "go") cls = (digitaAte[u] || 0) > agora ? "nmDigita" : "nmVez";
      else if (on >= 0) { const x = parseFloat(se.style.left); cls = x < xOn - 3 ? "nmOlhaD" : x > xOn + 3 ? "nmOlhaE" : "nmRespira"; }
      if (cls) { img.classList.add(cls); img.style.animationDelay = (-ini).toFixed(0) + "ms"; }
      // eventos que acabam sozinhos: redesenha quando terminam, pra voltar ao movimento normal
      if (cls === "nmMordido" || cls === "nmPassou") { const fim = (cls === "nmMordido" ? MORDE : ALIVIO) - ini; agenda(fim, r); }
      if (cls === "nmDigita") agenda(digitaAte[u] - agora + 20, r);
    });
  }
  let tAg = 0;
  function agenda(ms, r) { clearTimeout(tAg); tAg = setTimeout(() => { try { if (mode === "online" && ON && ON.room) oTela(ON.room); } catch (e) {} }, Math.max(30, ms)); }
})();
