/* ================= 24/12 (pedido do quito): PRIMEIRA CAVADA =================
   Quem abre o Toupix pela primeira vez aprende jogando, em vez de ler o tutorial de 4 quadros. São 3 passos, com a toupeira falando num balão:
     1) uma pergunta sem relógio: vale a primeira resposta que vier na cabeça;
     2) a MESMA pergunta, atrás de uma resposta mais rara: a pessoa vê a toupeira descer mais e a comparação das duas (se não desceu mais, ganha outra chance);
     3) uma pergunta com o relógio de verdade.
   No fim ganha moedas (uma vez só) e emenda na Cavada do Dia, sem recarregar a página.
   - Na primeira visita a tela inicial mostra só este botão e "JÁ SEI JOGAR" (body.guiaNova). Pra rever: ☰ > TUTORIAL.
   - Por dentro é uma Cavada Livre (free) com perguntas fixas. Não conta pra Cavada do Dia, sequência, recordes nem missões.
   - Começa antes de as perguntas chegarem (js/banco-carrega.js): o texto da primeira está aqui, e o CAVAR espera se precisar.
   Pra desligar (volta o tutorial de quadros): GUIA_LIGADO = false. Visual: css/primeira-cavada.css. */
var GUIA_LIGADO = true;
var GUIA = (function () {
  const CH = "digViuComo", CH_PAGO = "digGuiaPago", MOEDAS = 20;
  const P1 = "frutas", P2 = "am_animal";   // as duas têm resposta de sobra, da mais comum até a bem rara
  const novato = () => !ler(CH, 0) && !EST.jogos && !DAY && !new URLSearchParams(location.search).get("sala");
  if (!GUIA_LIGADO) { if (novato()) setTimeout(() => V6.primeiraVez(), 2300); return null; }

  Object.assign(STR.pt, { gB:"▼ PRIMEIRA CAVADA ▼", gBs:"aprende jogando · 1 minuto", gPula:"JÁ SEI JOGAR", gLbl:"PASSO {n} DE 3",
    gQ1:"Cite uma fruta", gEx1:"Banana|Maçã|Uva",
    g1:"Toda pergunta tem <b>várias respostas certas</b>. Escreve a primeira fruta que vier na cabeça!",
    g2:"A <b>mesma pergunta</b>. Agora pensa numa fruta que <b>quase ninguém lembra</b>.",
    g2b:"Mais uma chance! Quanto <b>menos gente lembra</b>, mais fundo eu cavo.",
    g3:"Agora com <b>relógio</b>. Vale qualquer bicho, corre!",
    gIdeia1:"Pode ser bem simples:", gIdeia2:"Sem ideia? Usa uma destas:",
    gC1:"Boa! Só que <b>{a}</b> todo mundo fala, então cavei pouco: <b>{m} m</b>.", gC1r:"Boa! <b>{a}</b> não é tão comum, então já cavei <b>{m} m</b>.", gC1u:"Uau! <b>{a}</b> é a raridade máxima, logo de primeira!",
    gC2:"Viu? A pergunta era a mesma, e eu cavei <b>{x} vezes mais</b>!", gC2n:"Essa também é bem lembrada. Tenta mais uma?", gC2f:"Tudo bem! O segredo é esse: quanto mais rara a resposta, mais fundo eu cavo.",
    gC3:"Pegou o jeito! Na Cavada do Dia é assim, com <b>{q} perguntas</b>.", gC3t:"Acabou o tempo, e aí eu não cavo nada. Sem ideia boa? Manda uma comum, que <b>sempre vale</b>.",
    gN1:"▼ TENTAR MAIS FUNDO", gN2:"▼ AGORA COM RELÓGIO", gN2n:"▼ MAIS UMA CHANCE", gN3:"▼ TERMINAR",
    gFim:"VOCÊ JÁ SABE CAVAR!", gFimM:"{m} metros na primeira cavada", gF1:"Todo dia tem <b>{q} perguntas novas</b>, iguais pra todo mundo.", gF2:"Volte amanhã pra manter a <b>sequência</b>.", gF3:"<b>+{n} moedas</b> pra vestir a toupeira.", gF3b:"As <b>moedas</b> vestem a toupeira no guarda-roupa.",
    gVai:"▼ CAVADA DO DIA ▼", gCasa:"TELA INICIAL" });
  Object.assign(STR.en, { gB:"▼ FIRST DIG ▼", gBs:"learn by playing · 1 minute", gPula:"I KNOW HOW TO PLAY", gLbl:"STEP {n} OF 3",
    gQ1:"Name a fruit", gEx1:"Banana|Apple|Grape",
    g1:"Every prompt has <b>many right answers</b>. Type the first fruit that comes to mind!",
    g2:"The <b>same prompt</b>. Now think of a fruit <b>almost nobody remembers</b>.",
    g2b:"One more try! The <b>fewer people think of it</b>, the deeper I dig.",
    g3:"Now with the <b>clock</b>. Any animal counts, go!",
    gIdeia1:"It can be a simple one:", gIdeia2:"No ideas? Use one of these:",
    gC1:"Nice! But everybody says <b>{a}</b>, so I only dug <b>{m} m</b>.", gC1r:"Nice! <b>{a}</b> isn't that common, so I already dug <b>{m} m</b>.", gC1u:"Wow! <b>{a}</b> is the top rarity, on your first try!",
    gC2:"See? Same prompt, and I dug <b>{x} times deeper</b>!", gC2n:"Lots of people think of that one too. Try again?", gC2f:"That's fine! Here's the secret: the rarer the answer, the deeper I dig.",
    gC3:"You got it! The Daily Dig works like this, with <b>{q} prompts</b>.", gC3t:"Time ran out, so I didn't dig at all. No good idea? Send a common one, it <b>always counts</b>.",
    gN1:"▼ TRY TO GO DEEPER", gN2:"▼ NOW WITH THE CLOCK", gN2n:"▼ ONE MORE TRY", gN3:"▼ FINISH",
    gFim:"NOW YOU CAN DIG!", gFimM:"{m} meters on your first dig", gF1:"Every day brings <b>{q} new prompts</b>, the same for everyone.", gF2:"Come back tomorrow to keep your <b>streak</b>.", gF3:"<b>+{n} coins</b> to dress up your mole.", gF3b:"<b>Coins</b> dress up your mole in the wardrobe.",
    gVai:"▼ DAILY DIG ▼", gCasa:"HOME SCREEN" });

  let ativa = false, passo = 0, chance2 = false, prim = null, seg = null, ideias = [], tIdeia = 0, tFala = 0, velho = null, falaAgora = null;
  const corpo = document.body.classList, cria = (tag, id, cls) => { const e = document.createElement(tag); if (id) e.id = id; if (cls) e.className = cls; return e; };
  const botao = (id, cls, chave, fn) => { const b = cria("button", id, cls); b.type = "button"; b.dataset.t = chave; b.onclick = fn; return b; };
  const visto = () => grava(CH, 1);

  /* ---------- tela inicial da primeira visita ---------- */
  const bGuia = cria("button", "bGuia", "btn"); bGuia.type = "button"; bGuia.innerHTML = '<b data-t="gB"></b><small data-t="gBs"></small>'; bGuia.onclick = () => comeca();
  const bPula = botao("guiaPula", "btn ghost", "gPula", () => { SOM.init(); SOM.clique(); visto(); corpo.remove("guiaNova"); });
  $("titleBtns").prepend(bGuia, bPula);
  if (novato()) corpo.add("guiaNova");

  /* ---------- a fala: um balão embaixo da pergunta (a toupeira fica logo abaixo) e outro em cima do cartão ---------- */
  const balao = cria("div", "guiaB", "guiaFala"), balaoC = cria("div", "guiaC", "guiaFala"), duas = cria("div", "guiaDuas"), dicas = cria("div", "guiaD");
  balao.setAttribute("aria-live", "polite");
  $("qp").appendChild(balao); $("card").prepend(balaoC); $("cPts").after(duas); $("bar").prepend(dicas);
  function fala(chave) { falaAgora = chave; balao.innerHTML = tr(chave); balao.classList.remove("guiaChega"); void balao.offsetWidth; balao.classList.add("guiaChega"); hopV = -240; }
  function limpaDicas() { clearTimeout(tIdeia); dicas.innerHTML = ""; }
  // se a pessoa travar, aparecem respostas prontas em cima do campo: um toque escreve
  function mostraDicas() {
    clearTimeout(tIdeia); if (!ativa || passo === 3 || !ideias.length || dicas.childElementCount) return;
    dicas.appendChild(cria("span")).textContent = tr(passo === 1 ? "gIdeia1" : "gIdeia2");
    ideias.forEach(n => { const b = cria("button", "", "pchip"); b.type = "button"; b.textContent = n; b.onclick = () => { SOM.clique(); $("ans").value = n; }; dicas.appendChild(b); });
  }
  const erro0 = erroResp; erroResp = function () { erro0.apply(this, arguments); mostraDicas(); };

  /* ---------- os passos ---------- */
  const quadradinhos = () => [...$("squares").children].forEach((s, i) => s.classList.toggle("now", i === passo - 1));
  function pergunta(id) {
    qi = passo - 1; lines = null; chip = null; happy = false; VOLTOU = false; saco = [];
    curQ = BANCO_CARGA.pronto ? getQ(id) : { id, tags:["comida"], q:STR.pt.gQ1, en:STR.en.gQ1, lista:[] };
    labelQ(); $("qText").textContent = qTxt(curQ); show("qp", true); quadradinhos(); limpaDicas();
  }
  function abrePasso(n) {
    passo = n; corpo.toggle("guiaSemRelogio", n < 3);
    if (n === 3) { ideias = []; pergunta(P2); fala("g3"); mode = "count"; cd = 3; lastCd = 4; show("bar", false); show("cdown", true); return; }
    pergunta(P1); fala(n === 1 ? "g1" : chance2 ? "g2b" : "g2");
    if (n === 1) ideias = tr("gEx1").split("|");
    ask(); if (chance2) mostraDicas(); else tIdeia = setTimeout(mostraDicas, 9000);
  }
  BANCO_CARGA.quando(() => { if (ativa && passo === 1 && !curQ.lista.length) curQ = getQ(P1); });
  const nextQ0 = nextQ;
  nextQ = function () {
    if (!ativa) return nextQ0.apply(this, arguments);
    if (passo === 1) return abrePasso(2);
    if (passo === 2 && chance2 === "vai") { chance2 = true; return abrePasso(2); }
    if (passo === 2) return abrePasso(3);
    fim();
  };
  // sem relógio nos dois primeiros passos
  const update0 = update;
  update = function (dt) { if (ativa && passo < 3 && mode === "ask") { timeLeft = CFG.tempo + dt; lastTick = Math.ceil(CFG.tempo); } update0(dt); };

  /* ---------- o cartão de cada resposta ---------- */
  const card0 = mostraCard;
  mostraCard = function (a, nova, picks) {
    if (!ativa) return card0.apply(this, arguments);
    limpaDicas();
    if (!picks) {   // três respostas mais fundas pra mostrar (com "picks" pronto, a cavada não conta nas missões)
      picks = []; for (let k = 5; k > (a ? a.tier : -1) && picks.length < 3; k--) { const ops = curQ.lista.filter(x => x.tier === k && !usada(curQ.id, x) && aTxt(x).length <= 14); if (ops.length) picks.push(ops[Math.random()*ops.length | 0]); }
      if (passo === 1) { prim = a; ideias = picks.map(aTxt); }
      if (passo === 2) { seg = a; const fundo = a.tier > prim.tier; if (!fundo && !chance2 && prim.tier < 5) chance2 = "vai"; else if (chance2 === "vai") chance2 = true; }
    }
    card0.call(this, a, nova, picks);
    const T = a && TIERS[a.tier], txt = { a:a ? esc(aTxt(a)) : "", m:T ? fmtL(T.m) : 0, q:N_DIA };
    let k, bt;
    if (passo === 1) { k = a.tier === 0 ? "gC1" : a.tier < 5 ? "gC1r" : "gC1u"; bt = "gN1"; }
    else if (passo === 2) { const v = T.m / TIERS[prim.tier].m; txt.x = fmtL1(v); k = a.tier > prim.tier ? "gC2" : chance2 === "vai" ? "gC2n" : "gC2f"; bt = chance2 === "vai" ? "gN2n" : "gN2"; }
    else { k = a ? "gC3" : "gC3t"; bt = "gN3"; }
    balaoC.innerHTML = tr(k, txt); $("bNext").textContent = tr(bt); show("bSurface", false);
    duas.innerHTML = passo !== 2 ? "" : [prim, a].map(x => { const t = TIERS[x.tier], rb = t.col === "rainbow", mx = Math.max(T.m, TIERS[prim.tier].m);
      return `<div><span>${esc(aTxt(x))}</span><i><em style="width:${t.m / mx*100}%;background:${rb ? "linear-gradient(90deg,#ff4d6d,#ffd257,#86c24f,#4c8dff,#a35cff)" : t.col}"></em></i><b>${fmtL(t.m)} m</b></div>`; }).join("");
    $("card").scrollTop = 0;
  };
  const fmtL1 = v => { const r = Math.round(v*10) / 10; return Number.isInteger(r) ? String(r) : String(r).replace(".", CFG.lang === "pt" ? "," : "."); };

  /* ---------- começo e fim ---------- */
  function comeca() {
    if (started) return;
    ativa = true; passo = 1; chance2 = false; prim = seg = null; free = true; comp = false; race = false; tema = "all"; saco = []; log = []; score = 0; USADAS.clear(); VISTAS = [];
    velho = { pt:STR.pt.freeLbl, en:STR.en.freeLbl }; STR.pt.freeLbl = STR.pt.gLbl; STR.en.freeLbl = STR.en.gLbl;
    corpo.add("guia"); try { menu(false); } catch (e) {}
    $("squares").innerHTML = '<span class="sq"></span>'.repeat(3); $("hDig").textContent = tr("gLbl", { n:1 });
    start(() => desce(0, () => abrePasso(1)));
  }
  const pf = cria("div", "guiaFim", "panel hide"); pf.setAttribute("role", "dialog"); pf.setAttribute("aria-labelledby", "guiaFimT"); document.body.appendChild(pf);
  let pagou = false;
  function pintaFim() {
    pf.innerHTML = `<h2 id="guiaFimT">${tr("gFim")}</h2><p class="guiaM">${tr("gFimM", { m:fmtL(fundoDoLog(log)) })}</p>
      <ul><li><i>⛏️</i><span>${tr("gF1", { q:N_DIA })}</span></li><li><i>🔥</i><span>${tr("gF2")}</span></li><li><i>🪙</i><span>${tr(pagou ? "gF3" : "gF3b", { n:MOEDAS })}</span></li></ul>`;
    const vai = botao("guiaVai", "btn lava", "", emenda), casa = botao("guiaCasa", "btn ghost", "", () => { SOM.clique(); show("guiaFim", false); V6.voltar(); });
    vai.textContent = DAY && DAY.done ? tr("daySee") : tr("gVai"); casa.textContent = tr("gCasa"); pf.append(vai, casa);
  }
  function fim() {
    mode = "end"; visto(); ["qp", "bar", "cdown", "card"].forEach(id => show(id, false)); corpo.add("fim");
    pagou = !ler(CH_PAGO, 0); if (pagou) { grava(CH_PAGO, 1); V6.ganha(MOEDAS); }
    SOM.pousa(3); burst("#ffd257", 40); pintaFim(); show("guiaFim", true); $("guiaVai").focus({ preventScroll:true });
  }
  function desliga() { ativa = false; free = false; passo = 0; STR.pt.freeLbl = velho.pt; STR.en.freeLbl = velho.en; limpaDicas(); corpo.remove("guia", "guiaSemRelogio", "guiaNova", "fim"); balao.innerHTML = balaoC.innerHTML = duas.innerHTML = ""; }
  // sobe até a grama e já começa a Cavada do Dia, sem recarregar
  function emenda() {
    SOM.clique(); show("guiaFim", false); show("hud", false); desliga();
    lines = null; chip = null; happy = true; mode = "up"; V6.subindo = true; $("squares").innerHTML = "";
    tween(-SURF, Math.min(2, .7 + Math.sqrt(Math.max(0, moleD) / 100)*.2), () => {
      V6.subindo = false; hopV = -360; score = 0; log = []; qi = -1; curQ = null; USADAS.clear(); VISTAS = []; lastLayer = 0;
      started = false; mode = "title"; V6.novaCavada(); V10B.zera();               // um instante na superfície zera baús e relíquias da cavada (js/v10-competitivo.js)
      setTimeout(() => $("bStart").click(), 350);
    });
  }
  // saiu no meio (✕): não oferece de novo; dá pra rever no ☰
  const voltar0 = V6.voltar; V6.voltar = function () { if (ativa) visto(); return voltar0.apply(this, arguments); };
  // ☰ > TUTORIAL: na tela inicial começa a cavada guiada; no meio de uma partida continuam os quadros
  { const b = $("v6bTut"), quadros = b.onclick; b.onclick = () => mode === "title" && !started ? comeca() : quadros(); }

  const traduz0 = traduz;
  traduz = function () { traduz0.apply(this, arguments); if (!ativa) return; if (falaAgora && passo) balao.innerHTML = tr(falaAgora); if (!pf.classList.contains("hide")) pintaFim(); };
  traduz();
  return { comeca, get ativa() { return ativa; } };
})();
