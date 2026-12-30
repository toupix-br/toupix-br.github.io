/* ================= SALA: LUGARES À VISTA, CONTADOR, MÁXIMO E LINK LEGÍVEL (29/12/2026, pedido do Mateus) =================
   A sala já aceitava 20 pessoas (SALA_MAX, js/naja-e-roda-da-toca.js). O "4" que aparecia era só o desenho: o saguão
   (modos-mais.js) completava os cartões até 4 e sobrava um buraco embaixo. Aqui:
     1. Lugares: a fileira de cartões é completada com vagas e vem mais uma fileira de vagas pequenas, até o máximo da sala.
        Com muita gente os cartões ficam em 5 ou 6 colunas, pra sala cheia não virar uma tela comprida.
     2. Contador de verdade no cabeçalho: "3 / 20 na sala".
     3. MÁX.: o líder escolhe quantos cabem (4, 6, 8, 10, 12 ou 20). Fica em game/cfg.max, que só o líder escreve; as regras do banco
        não mudam. Quem tenta entrar numa sala cheia recebe "sala cheia" (o js/naja-e-roda-da-toca.js pergunta SALA_LIMITE()).
        SALA_MAX_POR_MODO deixa travar um teto por modo, se algum dia precisar (vazio = todos seguem o SALA_MAX).
     4. O resto é o css/sala-lugares.css: link numa linha só dele, modos em 3 colunas (2 no celular, sem cartão órfão).
     5. 🎲 SORTEAR (só o líder vê, ao lado de MODO): a luz corre pelos modos e para num diferente do atual. No fim ele só aperta o botão
        do modo sorteado, então a troca passa pelo mesmo caminho de sempre. Pra tirar só isso: SALA_ROLETA = false.
   Não mexe em como o saguão é desenhado: só arruma as vagas depois que ele desenha. Pra desligar: SALA_LUGARES = false. */
var SALA_LUGARES = true, SALA_ROLETA = true, SALA_MAX_OPCOES = [4, 6, 8, 10, 12, 20], SALA_MAX_POR_MODO = {};
/* quantos cabem nesta sala. Aceita a sala inteira (objeto) ou a foto que o FB.get devolve. */
function SALA_LIMITE(sala) {
  const teto = typeof SALA_MAX === "number" ? SALA_MAX : 20; if (!SALA_LUGARES) return teto;
  try { const g = sala && typeof sala.child === "function" ? sala.child("game").val() : sala && sala.game, c = (g && g.cfg) || {}, m = Math.floor(+c.max), pm = +SALA_MAX_POR_MODO[c.modo];
    return Math.max(2, Math.min(teto, m >= 2 ? m : teto, pm >= 2 ? pm : teto)); } catch (e) { return teto; }
}
(() => {
  "use strict";
  if (!SALA_LUGARES || typeof STR === "undefined" || !window.MutationObserver) return;
  Object.assign(STR.pt, { slConta:"{n} / {m} na sala", slMax:"MÁX.", slVaga:"vaga", oErrFull:"sala cheia", slRoleta:"🎲 SORTEAR" });
  Object.assign(STR.en, { slConta:"{n} / {m} in the room", slMax:"MAX", slVaga:"open", oErrFull:"room is full", slRoleta:"🎲 RANDOM" });
  const el = id => document.getElementById(id); let pend = false, mo = null;
  /* ---------- a roleta de modo ---------- */
  let girando = false;
  /* a roleta só mexe com a sala no saguão e com o saguão na tela: se o líder apertar COMEÇAR (ou sair) no meio do giro, ela para sem trocar nada */
  const noSaguao = () => { try { const P = el("oLobby"); return !!P && !P.classList.contains("hide") && P.getClientRects().length > 0 && !!ON && !!ON.room && !!ON.room.meta && ON.room.meta.state === "lobby"; } catch (e) { return false; } };
  const modos = () => [...document.querySelectorAll("#lbModosG .lbModo")], calmoJa = () => { try { return (typeof V6 !== "undefined" && V6.calmo && V6.calmo()) || matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  function roleta() { const bs = modos(), n = bs.length; if (girando || !lider() || !noSaguao() || n < 3) return;
    const de = Math.max(0, bs.findIndex(b => b.classList.contains("on"))); let alvo = Math.floor(Math.random() * (n - 1)); if (alvo >= de) alvo++;   // nunca cai no modo que já está
    const escolhe = () => { girando = false; const b = modos(); b.forEach(x => x.classList.remove("slGira")); if (b.length === n && b[alvo] && lider() && noSaguao()) b[alvo].click(); agenda(); };
    if (calmoJa()) return escolhe();
    girando = true; agenda(); const passos = n * 2 + ((alvo - de + n) % n); let i = 0;
    const passo = () => { const b = modos(); if (b.length !== n || !lider() || !noSaguao()) { girando = false; b.forEach(x => x.classList.remove("slGira")); return agenda(); }
      i++; const onde = (de + i) % n; b.forEach((x, k) => x.classList.toggle("slGira", k === onde)); if (mo) mo.takeRecords();
      if (i >= passos) return setTimeout(escolhe, 420); setTimeout(passo, 55 + Math.pow(i / passos, 3) * 260); };   // começa rápida e vai freando
    passo(); }
  const lider = () => typeof ON !== "undefined" && ON && ON.host === ON.uid;
  const maximo = () => { try { return SALA_LIMITE(lider() ? { game:{ cfg:oCfg() } } : ON.room); } catch (e) { return 20; } };
  const colunas = n => { const estreito = innerWidth <= 900; return n > 15 ? (estreito ? 5 : 6) : n > 8 ? 5 : 4; };
  function arruma() { pend = false; const cont = el("lbCartas"), gente = el("lbGente"), P = el("oLobby"); if (!cont || !gente || !P || !P.classList.contains("lb") || typeof ON === "undefined" || !ON || !ON.room) return;
    try {
      const n = Object.keys(ON.room.players || {}).length, max = Math.max(n, maximo()), cols = colunas(n), livres = max - n;
      cont.style.gridTemplateColumns = "repeat(" + cols + ", minmax(0, 1fr))"; cont.classList.toggle("slCheia", n > 8);
      cont.querySelectorAll(".slMinha").forEach(v => v.remove());
      const dele = [...cont.querySelectorAll(".vaga")], grandes = Math.min(livres, n % cols ? cols - n % cols : 0), pequenas = Math.min(livres - grandes, cols);
      dele.forEach((v, i) => { v.style.display = i < grandes ? "" : "none"; });                                   // as vagas que o saguão pôs: só as que cabem no máximo
      const vaga = mini => { const v = document.createElement("div"); v.className = "lbCarta vaga slMinha" + (mini ? " slMini" : ""); const s = document.createElement("span"); s.textContent = "+"; v.appendChild(s); if (!mini) v.appendChild(document.createTextNode(dele[0] ? dele[0].lastChild.textContent : tr("slVaga"))); return v; };
      for (let i = dele.length; i < grandes; i++) cont.appendChild(vaga(false));
      for (let i = 0; i < pequenas; i++) cont.appendChild(vaga(true));
      const cab = gente.querySelector(".lbT small"), txt = tr("slConta", { n, m:max }); if (cab && cab.textContent !== txt) cab.textContent = txt;
      /* o máximo: só o líder mexe */
      let cx = el("slMax"); if (!cx) { cx = document.createElement("div"); cx.id = "slMax"; cx.className = "lbGrupo"; const r = document.createElement("span"), d = document.createElement("div"); d.className = "lbChips"; cx.appendChild(r); cx.appendChild(d); gente.appendChild(cx);
        SALA_MAX_OPCOES.forEach(v => { const b = document.createElement("button"); b.type = "button"; b.className = "lbChip"; b.textContent = String(v); b.dataset.v = String(v); b.onclick = () => { if (!lider() || +b.dataset.v < Object.keys(ON.room.players || {}).length) return; try { SOM.clique(); } catch (e) {} oCfg().max = +b.dataset.v; oCfgMuda(); agenda(); }; d.appendChild(b); }); }
      if (cx.parentElement !== gente || cx !== gente.lastElementChild) gente.appendChild(cx);
      cx.style.display = lider() ? "" : "none"; cx.firstChild.textContent = tr("slMax");
      cx.querySelectorAll(".lbChip").forEach(b => { const v = +b.dataset.v; b.classList.toggle("on", v === max); b.disabled = v < n; b.setAttribute("aria-pressed", String(v === max)); });
      /* a roleta: um botão ao lado do título MODO, só pro líder e só se tiver pelo menos 3 modos */
      const gm = el("lbModosG"), cabM = gm && gm.previousElementSibling; let br = el("slRoleta");
      if (SALA_ROLETA && gm && cabM && lider() && gm.querySelectorAll(".lbModo").length > 2) { if (!br) { br = document.createElement("button"); br.id = "slRoleta"; br.type = "button"; br.className = "lbChip"; br.onclick = roleta; }
        if (br.parentElement !== cabM) cabM.appendChild(br); if (br.textContent !== tr("slRoleta")) br.textContent = tr("slRoleta"); br.disabled = girando; }
      else if (br) br.remove();
    } catch (e) { console.error("[sala-lugares]", e); }
    if (mo) mo.takeRecords(); }   /* o que EU acabei de mudar não conta como novidade (senão o vigia me chamaria de novo, sem parar) */
  const agenda = () => { if (pend) return; pend = true; Promise.resolve().then(arruma); };
  const liga = () => { const P = el("oLobby"); if (!P) return; document.body.classList.add("salaLug"); mo = new MutationObserver(agenda); mo.observe(P, { childList:true, subtree:true, attributes:true, attributeFilter:["class"] });
    try { const l0 = oLobbyModo; oLobbyModo = function() { const r = l0.apply(this, arguments); agenda(); return r; }; } catch (e) {} addEventListener("resize", agenda); agenda(); };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", liga); else liga();
})();
