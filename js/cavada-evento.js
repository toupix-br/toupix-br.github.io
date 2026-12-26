/* ================= CAVADA DE EVENTO (23/12 no Natal; 26/12 virou peça comum, com o Ano Novo) =================
   Um botão na tela inicial (só durante o evento) abre uma cavada de 7 perguntas do tema, sorteadas da lista do evento.
   Pode jogar quantas vezes quiser, e quem já jogou recebe primeiro as perguntas que ainda não viu.
   Por dentro é uma Cavada Livre com fim: usa a mesma pergunta, resposta, descida, moedas e tela de resultado (js/fluxo.js),
   e não conta pra Cavada do Dia nem pra sequência. Quem usa: js/natal.js e js/ano-novo.js. Visual do botão: css/natal.css (.bEvento).
     tema = nome curto · guarda = onde ficam as já vistas (localStorage) · botao = id do botão · icones = [esquerda, direita]
     perguntas() e doBanco() = as listas (funções, porque as perguntas chegam depois da tela inicial)
     pt / en = { b: botão, s: linha pequena, th: etiqueta da pergunta, n: "NATAL · {n} DE 7", fim: título do resultado } */
function cavadaDeEvento({ tema: TEMA, guarda: CH, botao, icones, perguntas, doBanco, pt, en }) {
  const N = 7;
  let ativa = false, fila = [];

  [[STR.pt, pt], [STR.en, en]].forEach(([S, x]) => Object.assign(S, { [TEMA + "B"]: x.b, [TEMA + "S"]: x.s, ["th_" + TEMA]: x.th }));
  ICONE[TEMA] = icones[0];

  // as perguntas ficam só no DBY (é onde getQ e a coleção procuram). Fora do DESC, não entram em nenhum outro sorteio.
  BANCO_CARGA.quando(() => perguntas().forEach(p => { DBY[p.id] = { id: p.id, tags: p.tags, q: p.q, en: p.en, fam: TEMA, fonte: p }; }));
  const ids = () => perguntas().map(p => p.id).concat(doBanco()).filter(id => DBY[id] && (CFG.lang === "pt" || DBY[id].en));

  function enche() {   // embaralha, com as já vistas no fim
    const todas = ids(); let vistas = ler(CH, []); if (!Array.isArray(vistas)) vistas = [];
    const novas = todas.filter(id => !vistas.includes(id)); if (novas.length < N) { vistas = vistas.slice(-N).filter(id => !novas.includes(id)); grava(CH, vistas); }
    fila = embaralha(todas.filter(id => !vistas.includes(id))).concat(embaralha(todas.filter(id => vistas.includes(id))));
  }
  const tira0 = tiraDoSaco;
  tiraDoSaco = function () {
    if (!ativa) return tira0.apply(this, arguments);
    VOLTOU = false; if (!fila.length) enche();
    const id = fila.shift(), v = ler(CH, []); grava(CH, (Array.isArray(v) ? v : []).filter(x => x !== id).concat(id)); return getQ(id);
  };
  const nextQ0 = nextQ;
  nextQ = function () {
    if (!ativa) return nextQ0.apply(this, arguments);
    if (log.length >= N) return endGame();
    qi = log.length - 1;                                   // pular uma pergunta não gasta uma das 7
    nextQ0.apply(this, arguments);
    [...$("squares").children].forEach((s, i) => s.classList.toggle("now", i === qi));
  };
  const card0 = mostraCard;
  mostraCard = function () { card0.apply(this, arguments); if (ativa && log.length >= N) { $("bNext").textContent = tr("see"); show("bSurface", false); } };

  function comeca() {
    ativa = true; free = true; comp = false; tema = TEMA; saco = []; USADAS.clear(); VISTAS = []; enche();
    // os textos da Cavada Livre viram os do evento (a página recarrega no fim, então voltam sozinhos)
    [[STR.pt, pt], [STR.en, en]].forEach(([S, x]) => Object.assign(S, { freeLbl: x.n, freeEnd: x.fim, v6ImgFree: x.fim }));
    $("squares").innerHTML = '<span class="sq"></span>'.repeat(N);
    start(() => desce(0, nextQ));
  }

  const b = document.createElement("button"); b.type = "button"; b.id = botao; b.className = "btn bEvento";
  b.innerHTML = `<i aria-hidden="true">${icones[0]}</i><span><b data-t="${TEMA}B"></b><small data-t="${TEMA}S"></small></span><i aria-hidden="true">${icones[1]}</i>`;
  b.onclick = comeca; $("bStart").after(b);
  traduz();
}
