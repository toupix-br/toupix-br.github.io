/* ================= 18/12 (pedido do quito): tela inicial mais simples =================
   Na frente: CAVADA DO DIA (com "#31 · 7 perguntas" dentro) + NAJA PARTY + MAIS MODOS + 3 atalhos pequenos
   (Guarda-roupa, Coleção, Recompensas).
   - "Mais modos" abre um painel com Cavada Livre, Competitivo e Desafio Acadêmico (selo NOVO).
   - Roda da Toca virou o botão "JOGAR NO MESMO CELULAR" dentro do painel da Naja Party.
   - Camadas continua no menu ☰ ("TOUR THE LAYERS"). As etiquetas de raridade saem da tela inicial (continuam no "Como jogar").
   Nada foi apagado: os botões antigos continuam existindo (escondidos) e são eles que estes botões clicam.
   Pra voltar como era: troque MENU_SIMPLES pra false. Visual em css/menu-simples.css. */
var MENU_SIMPLES = true;
(function () {
  if (!MENU_SIMPLES) return;
  const $ = id => document.getElementById(id);
  const som = () => { try { SOM.init(); SOM.clique(); } catch (e) {} };
  const doca = $("v8dock"), area = $("titleBtns");
  if (!doca || !area) return;

  Object.assign(STR.pt, { msMais:"MAIS MODOS", msMaisT:"MAIS MODOS", msNovo:"NOVO",
    msFree:"cava sem limite, escolhe o tema", msComp:"com vidas e ranking", msAcad:"a Naja professora, 10 matérias",
    msRoda:"📱 JOGAR NO MESMO CELULAR", msAmigos:"com amigos" });
  Object.assign(STR.en, { msMais:"MORE MODES", msMaisT:"MORE MODES", msNovo:"NEW",
    msFree:"dig with no limit, pick the theme", msComp:"with lives and ranking", msAcad:"the Naja teacher, 10 subjects",
    msRoda:"📱 PLAY ON ONE PHONE", msAmigos:"with friends" });

  // copia o desenho de um ícone que já existe (canvas não copia o desenho com cloneNode)
  function copiaIcone(botao) {
    const c0 = botao && botao.querySelector("canvas"), c = document.createElement("canvas"); c.width = c.height = 12;
    if (c0) try { c.getContext("2d").drawImage(c0, 0, 0); } catch (e) {}
    c.setAttribute("aria-hidden", "true"); return c;
  }
  function texto(tag, chave, classe) { const s = document.createElement(tag); s.dataset.t = chave; if (classe) s.className = classe; return s; }

  document.body.classList.add("msimples");

  /* ---------- 1) linha do meio: NAJA PARTY + MAIS MODOS ---------- */
  const linha = document.createElement("div"); linha.id = "msLinha";
  const naja = $("v8d_bOnline");
  if (naja) { naja.classList.add("msGrande", "msNaja"); linha.appendChild(naja); }   // 18/12: sem o "com amigos" embaixo (pedido do quito)
  const mais = document.createElement("button"); mais.type = "button"; mais.id = "msMaisB"; mais.className = "v8d msGrande msMaisB";
  { const c = document.createElement("canvas"); c.width = c.height = 12; const g = c.getContext("2d");   // ícone "+" em pixel
    g.fillStyle = "#1a1210"; g.fillRect(4, 1, 4, 10); g.fillRect(1, 4, 10, 4); g.fillStyle = "#ffd257"; g.fillRect(5, 2, 2, 8); g.fillRect(2, 5, 8, 2);
    c.setAttribute("aria-hidden", "true"); mais.appendChild(c); }
  mais.appendChild(texto("span", "msMais"));
  mais.appendChild(texto("small", "msNovo", "msSelo"));
  linha.appendChild(mais);

  /* ---------- 2) atalhos pequenos ---------- */
  const atalhos = document.createElement("div"); atalhos.id = "msAtalhos";
  ["v8d_v6bLoja", "v8d_bCol", "v8d_v6bConq"].forEach(id => { const b = $(id); if (b) { b.classList.add("msMini"); atalhos.appendChild(b); } });

  area.appendChild(linha); area.appendChild(atalhos);
  doca.classList.add("msEscondida");   // ficam lá dentro (escondidos): Cavada Livre, Competitivo, Roda da Toca, Camadas, Desafio Acadêmico

  /* ---------- 3) painel "Mais modos" ---------- */
  const p = document.createElement("div"); p.id = "msMaisP"; p.className = "panel hide"; p.setAttribute("role", "dialog"); p.setAttribute("aria-labelledby", "msMaisT");
  const h = texto("h2", "msMaisT"); h.id = "msMaisT"; p.appendChild(h);
  // 18/12 (pedido do quito): Competitivo saiu do jogo (não aparece em lugar nenhum; o código fica). Pra voltar: a linha abaixo + #bComp no css/menu-simples.css Pra voltar: ["v8d_bComp", "v8Comp", "msComp"]
  const MODOS = [["v8d_bFree", "v8Free", "msFree"], ["acDock", null, "msAcad", true]];
  MODOS.forEach(([alvo, nome, desc, novo]) => {
    const orig = $(alvo); if (!orig) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "btn msModo"; b.id = "msM_" + alvo;
    b.appendChild(copiaIcone(orig));
    const col = document.createElement("span"); col.className = "msTxt";
    const t = nome ? texto("b", nome) : Object.assign(document.createElement("b"), { textContent: "DESAFIO ACADÊMICO" });
    col.appendChild(t); col.appendChild(texto("small", desc)); b.appendChild(col);
    if (novo) b.appendChild(texto("i", "msNovo", "msSelo"));
    b.onclick = () => { fecha(); orig.click(); };
    p.appendChild(b);
  });
  const linhaV = document.createElement("div"); linhaV.className = "row";
  const volta = document.createElement("button"); volta.type = "button"; volta.className = "btn ghost"; volta.id = "msMaisX"; volta.dataset.t = "back2";
  volta.onclick = () => { som(); fecha(); };
  linhaV.appendChild(volta); p.appendChild(linhaV);
  document.body.appendChild(p);
  function abre() { try { escondePaineis(); } catch (e) {} try { menu(false); } catch (e) {} show("msMaisP", true); try { p.querySelector(".msModo").focus({ preventScroll: true }); } catch (e) {} }
  function fecha() { show("msMaisP", false); }
  mais.onclick = () => { som(); abre(); };
  addEventListener("keydown", e => { if (e.key === "Escape" && !p.classList.contains("hide")) { e.stopPropagation(); fecha(); } }, true);

  /* ---------- 4) Roda da Toca dentro da Naja Party ---------- */
  const setup = $("oSetup"), cancela = $("oCancel");
  if (setup && cancela && $("bParty")) {
    const roda = document.createElement("button"); roda.type = "button"; roda.className = "btn msRoda"; roda.id = "msRodaB"; roda.dataset.t = "msRoda";
    roda.onclick = () => { som(); show("oSetup", false); $("bParty").click(); };
    setup.insertBefore(roda, cancela.closest(".row"));
  }

  /* ---------- 5) "#31 · 7 perguntas" dentro do botão da Cavada do Dia ---------- */
  const bStart = $("bStart"), dayline = $("dayline");
  function linhaDia() {
    try {
      if (DAY && DAY.done) return dayline.innerHTML;          // "✓ hoje: 120 m · próxima em 5h"
      const s = seqAtual();
      return `#${DIA_N} · ${tr("dayInfo", { q: N_DIA }).split(" · ")[0]}` + (s ? ` · 🔥 ${s}` : "");
    } catch (e) { return ""; }
  }
  let ocupado = false;
  function poeLinha() {
    if (ocupado || !bStart) return; ocupado = true;
    let s = bStart.querySelector("small.msDia");
    if (!s) { s = document.createElement("small"); s.className = "msDia"; bStart.appendChild(s); }
    const t = linhaDia(); if (s.innerHTML !== t) s.innerHTML = t;
    ocupado = false;
  }
  if (window.MutationObserver && bStart && dayline) {
    new MutationObserver(poeLinha).observe(bStart, { childList: true });
    new MutationObserver(poeLinha).observe(dayline, { childList: true, characterData: true, subtree: true });
  }
  poeLinha();

  try { traduz(); } catch (e) {}
  window.MSIMPLES = { abre, fecha };
})();
