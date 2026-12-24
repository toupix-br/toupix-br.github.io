/* ================= 23/12: O JOGO ABRE ANTES DAS PERGUNTAS =================
   Antes: a tela só abria depois de baixar e montar o banco inteiro (2 MB). Agora a tela inicial abre primeiro
   e este arquivo baixa as perguntas enquanto a pessoa vê a abertura e o tutorial.
   - A lista (e a ordem) dos arquivos fica no index.html: são os <script type="toupix/banco" src="...">.
   - Quando tudo chega, roda o que ficou guardado em BANCO_CARGA.quando(...) (ver o começo do js/perguntas.js).
   - Quem aperta um botão que precisa de pergunta antes da hora vê um aviso com barrinha, e o botão é apertado sozinho quando dá.
     Os botões que não precisam de pergunta estão em LIVRES; botão novo que não estiver lá só espera (não quebra). */
(function () {
  const LIVRES = "#v6tut, #cfg, #howP, #instP, #instFaixa, #v6loja, #v6conqP, #menuX, #bMenu, #bSom, #bCfg, #bHow, #bOnline, #oCancel, #v8d_bOnline, #msMaisB, #msMaisX, #v6bLoja, #v6bConq, #v8d_v6bLoja, #v8d_v6bConq, #v6moedas, #bGuia, #guiaPula, #guiaD, #v6bTut, #v10cancela, #bancoAviso";
  const BOTAO = "button, a[href], [role=button], input[type=submit]";
  Object.assign(STR.pt, { bancoEspera: "Trazendo as perguntas pra toca…", bancoErro: "As perguntas não chegaram. Confira a internet.", bancoDeNovo: "TENTAR DE NOVO" });
  Object.assign(STR.en, { bancoEspera: "Bringing the prompts to the burrow…", bancoErro: "The prompts didn't arrive. Check your connection.", bancoDeNovo: "TRY AGAIN" });

  const tags = [...document.querySelectorAll('script[type="toupix/banco"]')];
  const solta = [...document.scripts].find(s => /^(dados|perguntas-)/.test(s.getAttribute("src") || "") && s.type !== "toupix/banco");
  if (solta) console.error('[banco] falta type="toupix/banco" no index.html em', solta.getAttribute("src"));
  let aviso = null, guardado = null, falhou = false;
  BANCO_CARGA.total = tags.length;

  function pinta() {
    if (!aviso) return;
    aviso.querySelector("span").textContent = tr(falhou ? "bancoErro" : "bancoEspera");
    aviso.querySelector("i").style.transform = `scaleX(${BANCO_CARGA.feitos / BANCO_CARGA.total})`;
    if (falhou && !aviso.querySelector("button")) { const b = document.createElement("button"); b.type = "button"; b.className = "btn"; b.textContent = tr("bancoDeNovo"); b.onclick = () => location.reload(); aviso.appendChild(b); }
  }
  function mostraAviso() {
    if (!aviso) { aviso = document.createElement("div"); aviso.id = "bancoAviso"; aviso.setAttribute("role", "status"); aviso.innerHTML = '<span></span><div class="barra"><i></i></div>'; document.body.appendChild(aviso); }
    pinta();
  }
  function larga() { if (guardado) guardado.classList.remove("bancoEspera"); guardado = null; }
  function segura(e) {
    const b = e.target.closest && e.target.closest(BOTAO); if (!b || b.closest(LIVRES)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    larga(); guardado = b; b.classList.add("bancoEspera"); mostraAviso();
  }
  addEventListener("click", segura, true);

  function acaba() {
    if (typeof BANCO === "undefined" || typeof BANCO3 === "undefined") { falhou = true; larga(); mostraAviso(); return; }   // sem os arquivos principais não dá pra jogar
    BANCO_CARGA.pronto = true;
    BANCO_CARGA.fila.splice(0).forEach(fn => { try { fn(); } catch (e) { console.error("[banco]", e); } });
    removeEventListener("click", segura, true);
    if (aviso) aviso.remove();
    try { atualizaTitulo(); } catch (e) { console.error("[banco] título", e); }
    const b = guardado; larga();
    if (b && b.isConnected && b.getClientRects().length) b.click();   // ainda está na tela: faz o que a pessoa pediu
  }
  // Todos baixam juntos (preload) e rodam na ordem da lista (async = false). Depois de um arquivo com data-etapa, os seguintes esperam a etapa pesada dele acabar.
  tags.forEach(t => { const l = document.createElement("link"); l.rel = "preload"; l.as = "script"; l.href = t.getAttribute("src"); document.head.appendChild(l); });
  // a etapa roda em fatias curtas pra animação não engasgar; se a pessoa já está esperando no aviso, as fatias são maiores
  function etapas(depois) {
    const fn = BANCO_CARGA.etapas.shift(); if (!fn) return depois();
    const it = fn(); let parou = performance.now();
    (function fatia() {
      // em celular lento o desenho da tela come quase todo o tempo: a fatia cresce junto com a espera, pra montagem não ficar pra trás
      const agora = performance.now(), fim = agora + (guardado ? Math.min(900, Math.max(250, (agora - parou) * 5)) : Math.min(200, Math.max(45, (agora - parou) * 2)));
      try { while (performance.now() < fim) if (it.next().done) return etapas(depois); }
      catch (e) { console.error("[banco]", e); return etapas(depois); }
      parou = performance.now(); setTimeout(fatia, 0);
    })();
  }
  (function grupo(i) {
    if (i >= tags.length) return acaba();
    let fim = i; while (fim < tags.length - 1 && !("etapa" in tags[fim].dataset)) fim++;
    let faltam = fim - i + 1;
    for (; i <= fim; i++) {
      const s = document.createElement("script"), src = tags[i].getAttribute("src"); s.async = false; s.src = src;
      s.onload = s.onerror = e => { if (e.type === "error") console.error("[banco] não baixou", src); BANCO_CARGA.feitos++; pinta(); if (!--faltam) etapas(() => grupo(fim + 1)); };
      document.body.appendChild(s);
    }
  })(0);
})();
