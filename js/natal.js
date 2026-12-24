/* ================= 23/12: CAVADA DE NATAL =================
   Um botão na tela inicial (só durante o evento) abre uma cavada de 7 perguntas de Natal, sorteadas de NATAL_PERGUNTAS.
   Pode jogar quantas vezes quiser, e quem já jogou recebe primeiro as perguntas que ainda não viu.
   Por dentro é uma Cavada Livre com fim: usa a mesma pergunta, resposta, descida, moedas e tela de resultado (js/fluxo.js),
   e não conta pra Cavada do Dia nem pra sequência. Datas: js/natal-datas.js. Perguntas: dados-natal.js. Visual do botão: css/natal.css. */
(function () {
  if (!window.NATAL || !NATAL.on) return;
  const CH = "digNatal", N = 7;
  let ativa = false, fila = [];

  Object.assign(STR.pt, { natalB: "CAVADA DE NATAL", natalS: "7 perguntas natalinas", th_natal: "NATAL" });
  Object.assign(STR.en, { natalB: "CHRISTMAS DIG", natalS: "7 Christmas prompts", th_natal: "CHRISTMAS" });
  ICONE.natal = "🎄";

  // as perguntas ficam só no DBY (é onde getQ e a coleção procuram). Fora do DESC, não entram em nenhum outro sorteio.
  BANCO_CARGA.quando(() => { if (typeof NATAL_PERGUNTAS !== "undefined") NATAL_PERGUNTAS.forEach(p => { DBY[p.id] = { id: p.id, tags: p.tags, q: p.q, en: p.en, fam: "natal", fonte: p }; }); });
  const ids = () => NATAL_PERGUNTAS.map(p => p.id).concat(NATAL_DO_BANCO).filter(id => DBY[id] && (CFG.lang === "pt" || DBY[id].en));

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
    ativa = true; free = true; comp = false; tema = "natal"; saco = []; USADAS.clear(); VISTAS = []; enche();
    // os textos da Cavada Livre viram os do Natal (a página recarrega no fim, então voltam sozinhos)
    Object.assign(STR.pt, { freeLbl: `NATAL · {n} DE ${N}`, freeEnd: "CAVADA DE NATAL", v6ImgFree: "CAVADA DE NATAL" });
    Object.assign(STR.en, { freeLbl: `CHRISTMAS · {n} OF ${N}`, freeEnd: "CHRISTMAS DIG", v6ImgFree: "CHRISTMAS DIG" });
    $("squares").innerHTML = '<span class="sq"></span>'.repeat(N);
    start(() => desce(0, nextQ));
  }

  const b = document.createElement("button"); b.type = "button"; b.id = "bNatal"; b.className = "btn";
  b.innerHTML = '<i aria-hidden="true">🎄</i><span><b data-t="natalB"></b><small data-t="natalS"></small></span><i aria-hidden="true">🎁</i>';
  b.onclick = comeca; $("bStart").after(b);
  traduz();
})();
