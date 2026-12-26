/* ================= 26/12: EVENTO DE ANO NOVO =================
   1) a Cavada de Ano Novo (o funcionamento é o do js/cavada-evento.js; perguntas no dados-ano-novo.js);
   2) a contagem regressiva embaixo do nome do jogo: dias e horas, os 10 segundos finais em número grande e "FELIZ 2027!" na virada.
   Datas: js/ano-novo-datas.js. Visual: css/ano-novo.css. A praia e os fogos: js/v9-cenarios.js. O chapéu (fFesta): js/v6-moedas-e-guarda-roupa.js. */
(function () {
  if (!ANONOVO.on) return;
  cavadaDeEvento({ tema: "anonovo", guarda: "digAnoNovo", botao: "bAnoNovo", icones: ["🎆", "🥂"],
    perguntas: () => typeof ANONOVO_PERGUNTAS === "undefined" ? [] : ANONOVO_PERGUNTAS, doBanco: () => typeof ANONOVO_DO_BANCO === "undefined" ? [] : ANONOVO_DO_BANCO,
    pt: { b: "CAVADA DA VIRADA", s: "7 perguntas de Réveillon", th: "ANO NOVO", n: "ANO NOVO · {n} DE 7", fim: "CAVADA DA VIRADA" },
    en: { b: "NEW YEAR DIG", s: "7 New Year prompts", th: "NEW YEAR", n: "NEW YEAR · {n} OF 7", fim: "NEW YEAR DIG" } });

  Object.assign(STR.pt, { anFalta: "FALTAM PRA {a}", anD: "DIAS", anD1: "DIA", anH: "HORAS", anM: "MIN", anS: "SEG", anFeliz: "FELIZ {a}!", anFelizS: "que seu ano seja lendário" });
  Object.assign(STR.en, { anFalta: "UNTIL {a}", anD: "DAYS", anD1: "DAY", anH: "HOURS", anM: "MIN", anS: "SEC", anFeliz: "HAPPY {a}!", anFelizS: "may your year be legendary" });

  const cx = document.createElement("div"); cx.id = "anConta"; document.querySelector("#title .sub").after(cx);
  const grande = document.createElement("div"); grande.id = "anGrande"; grande.className = "hide"; grande.setAttribute("aria-live", "assertive"); document.body.appendChild(grande);
  const naTela = () => mode === "title" && !started, painelAberto = () => !!document.querySelector(".panel:not(.hide), #menu:not(.hide)");

  // estouro de foguete feito na hora (só toca se o som do jogo estiver ligado e a pessoa já tiver tocado na tela)
  function estouro(em, vol) { const m = SOM.motor(); if (!CFG.som || !m || m.ac.state !== "running") return;
    const t = m.ac.currentTime + em, s = m.ac.createBufferSource(), f = m.ac.createBiquadFilter(), g = m.ac.createGain();
    s.buffer = m.chiado; f.type = "lowpass"; f.frequency.setValueAtTime(1400, t); f.frequency.exponentialRampToValueAtTime(90, t + .5);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .7);
    s.connect(f); f.connect(g); g.connect(m.mestre); g.connect(m.eco); s.start(t); s.stop(t + .75); }

  // o número grande fica no lugar da contagem pequena, em cima do bicho
  function mostra(txt, classe) { grande.textContent = txt; grande.style.top = cx.getBoundingClientRect().top + "px"; grande.className = classe; void grande.offsetWidth; grande.classList.add("bate"); cx.style.visibility = "hidden"; }
  function esconde() { grande.className = "hide"; cx.style.visibility = ""; }
  let ultimo = "", virou = ANONOVO.falta() <= 0, some = 0;
  function passo() {
    const ms = ANONOVO.falta(), s = Math.ceil(ms / 1000), a = ANONOVO.ano;
    const chave = CFG.lang + (s > 0 ? s : "feliz"); if (chave === ultimo) return; ultimo = chave;
    if (s > 0) {
      const d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60;
      const q = [[h, "anH"], [m, "anM"], [s % 60, "anS"]]; if (d) q.unshift([d, d === 1 ? "anD1" : "anD"]);
      cx.innerHTML = `<small>${tr("anFalta", { a })}</small><div role="timer">${q.map(([n, r]) => `<span><b>${String(n).padStart(2, "0")}</b><i>${tr(r)}</i></span>`).join("")}</div>`;
    } else cx.innerHTML = `<strong>${tr("anFeliz", { a })}</strong><small>${tr("anFelizS")}</small>`;
    // os 10 segundos finais e a virada, no meio da tela (só na tela inicial, sem painel aberto)
    if (s > 0 && s <= 10 && naTela() && !painelAberto()) { mostra(s, "conta"); try { SOM.conta(false); } catch (e) {} }
    else if (s <= 0 && !virou) { virou = true;
      if (naTela() && !painelAberto()) { mostra(tr("anFeliz", { a }), "feliz"); some = setTimeout(esconde, 7000);
        for (let i = 0; i < 14; i++) estouro(i * .42 + Math.random() * .3, .1 + Math.random() * .16); } else esconde(); }
    else if (s > 0) esconde();
  }
  passo(); setInterval(passo, 200);
  document.addEventListener("pointerdown", () => { if (virou) { clearTimeout(some); esconde(); } }, { passive: true });
})();
