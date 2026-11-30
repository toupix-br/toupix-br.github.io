/* 30/11b (pedido do Mateus): ANIMAÇÕES DAS ABAS E DOS PAINÉIS
   "quando troco de aba (animal, chapéu...) só aparece e desaparece; tem que ter uma animação sólida, isso pra tudo".

   O que este arquivo faz (sem mexer na lógica do jogo):
   1. GUARDA-ROUPA, troca de aba: os itens antigos saem deslizando para o lado da aba antiga, um marcador dourado desliza
      de uma aba para a outra e os itens novos entram em cascata (um depois do outro, com um quique). A altura da lista não pula.
   2. GUARDA-ROUPA, escolher item: o cartão escolhido dá um pulso.
   3. PAINÉIS DE MENU (menu, ajustes, temas, como jogar, estatísticas, coleção, conquistas, tutorial, compartilhar, salas):
      entram com mola e o conteúdo vem em cascata; e agora também SAEM com animação (antes sumiam de uma vez).
      Para a saída, o painel ganha a classe "tpSai" por 150 ms antes de receber "hide". Para o jogo ele já conta como fechado
      na hora (classList.contains("hide") responde true), então nenhuma regra muda. Só painéis de menu entram nisso:
      pergunta, resposta, resultado e fim de partida continuam fechando na hora.
   Com "menos animação" (acessibilidade ou o sistema pedindo movimento reduzido) nada disso roda: fica como era.
   Sem este arquivo o jogo funciona igual a antes. */
(function () {
  const ENTRA = ["menu", "cfg", "nuvemP", "themes", "howP", "stats", "colP", "pSetup", "oSetup", "oLobby", "oFim", "pEnd", "v6conqP", "v6tut", "v6share"];   // entram com mola
  const SAI = ["menu", "cfg", "nuvemP", "themes", "howP", "stats", "colP", "pSetup", "oSetup", "v6conqP", "v6tut", "v6share"];                              // também saem animados
  const T_SAI = 150;
  const el = id => document.getElementById(id);
  const calmo = () => { try { return !!(window.V6 && V6.calmo()); } catch (e) { return matchMedia("(prefers-reduced-motion: reduce)").matches; } };
  const som = () => { try { SOM.clique(); } catch (e) {} };

  function estilo() {
    const sel = (ids, resto) => ids.map(i => `body:not(.contraste):not(.tpCalmo) #${i}:not(.hide)${resto}`).join(", ");
    const st = document.createElement("style"); st.id = "tpAnim";
    st.textContent = `
      @media (prefers-reduced-motion: no-preference) {
        ${sel(ENTRA, "")} { animation:tpEntra .32s cubic-bezier(.2,.9,.25,1) backwards; }
        ${sel(ENTRA, " > *")} { animation:tpItem .36s cubic-bezier(.2,.9,.3,1) backwards; }
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `${sel(ENTRA, ` > *:nth-child(${n})`)} { animation-delay:${(.03 + n * .035).toFixed(3)}s; }`).join("\n        ")}
        ${sel(ENTRA, " > *:nth-child(n+11)")} { animation-delay:.42s; }
        body:not(.contraste):not(.tpCalmo) .tpSai { animation:tpSai ${T_SAI}ms ease-in both !important; pointer-events:none !important; }
        body:not(.contraste):not(.tpCalmo) .tpSai > * { animation:none !important; }
      }
      @keyframes tpEntra { 0% { opacity:0; translate:0 22px; scale:.94; } 62% { opacity:1; translate:0 -4px; scale:1.012; } 100% { opacity:1; translate:0 0; scale:1; } }
      @keyframes tpItem { 0% { opacity:0; translate:0 12px; } 100% { opacity:1; translate:0 0; } }
      @keyframes tpSai { 0% { opacity:1; } 100% { opacity:0; translate:0 12px; scale:.96; } }
      .v6abas { position:relative; }
      .v6abas .tpMarca { position:absolute; box-sizing:border-box; border:2px solid var(--amber, #f2a93b); background:#f2a93b22; box-shadow:0 0 12px #f2a93b88, inset 0 0 8px #f2a93b44; pointer-events:none; z-index:2; }
      .v6abas button.tpIndo { border-color:var(--line, #5a4636) !important; animation:none !important; }
      #v6itens.tpTroca { overflow:hidden; }`;
    document.head.appendChild(st);
  }

  /* ---------- 3. painéis: saída animada (o "hide" de verdade entra 150 ms depois; para o jogo já está fechado) ---------- */
  const VIGIADOS = [];   // guarda as listas de classe vigiadas (garante que o navegador não troca o objeto)
  function vigia(p) {
    const cl = p.classList; VIGIADOS.push(cl); const add0 = cl.add.bind(cl), rem0 = cl.remove.bind(cl), tog0 = cl.toggle.bind(cl), tem0 = cl.contains.bind(cl);
    let pend = 0;
    const fecha = () => { if (tem0("hide") || pend) return; if (calmo() || document.hidden || !p.getClientRects().length) { add0("hide"); return; }
      add0("tpSai"); pend = setTimeout(() => { pend = 0; add0("hide"); rem0("tpSai"); }, T_SAI); };
    const abre = () => { if (pend) { clearTimeout(pend); pend = 0; rem0("tpSai"); return; } const estava = tem0("hide"); rem0("hide"); if (estava) aoAbrir(p); };
    cl.add = (...a) => { const resto = a.filter(x => x !== "hide"); if (resto.length) add0(...resto); if (a.includes("hide")) fecha(); };
    cl.remove = (...a) => { const resto = a.filter(x => x !== "hide"); if (resto.length) rem0(...resto); if (a.includes("hide")) abre(); };
    cl.toggle = (n, f) => { if (n !== "hide") return f === undefined ? tog0(n) : tog0(n, f); const vai = f === undefined ? !cl.contains("hide") : !!f; vai ? fecha() : abre(); return vai; };
    cl.contains = n => n === "hide" ? (tem0("hide") || !!pend) : tem0(n);
  }
  // ao abrir: as listas de dentro (botões do menu, temas, conquistas, coleção) entram em cascata
  function aoAbrir(p) {
    if (calmo() || !p.animate) return;
    requestAnimationFrame(() => { try {
      const itens = [...p.querySelectorAll(".mgrid > *, #themeList > *, #v6conqL > *, #colGrid > *, #eLog > li, #oList > li, #statsB > *")].filter(e => e.getClientRects().length).slice(0, 28);
      itens.forEach((e, i) => e.animate([{ opacity: 0, transform: "translateY(10px) scale(.94)" }, { opacity: 1, transform: "translateY(-2px) scale(1.02)", offset: .7 }, { opacity: 1, transform: "none" }], { duration: 300, delay: 90 + i * 22, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" }));
    } catch (e) {} });
  }

  /* ---------- 1 e 2. guarda-roupa ---------- */
  function guardaRoupa() {
    const abas = el("v6abas"), box = el("v6itens"); if (!abas || !box || !window.V6 || !V6.abreLoja) return;
    let vez = 0, solta = 0;
    const rel = b => { const a = abas.getBoundingClientRect(), r = b.getBoundingClientRect(); return { left: (r.left - a.left) + "px", top: (r.top - a.top) + "px", width: r.width + "px", height: r.height + "px" }; };
    abas.onclick = e => {
      const b = e.target.closest("[data-aba]"); if (!b) return; const novo = +b.dataset.aba, on = abas.querySelector(".on"), velho = on ? +on.dataset.aba : -1;
      if (novo === velho) return; som();
      if (calmo() || !box.animate) return V6.abreLoja(novo);
      const dir = novo > velho ? 1 : -1, eu = ++vez, r0 = on ? rel(on) : null;
      clearTimeout(solta); box.style.minHeight = box.offsetHeight + "px"; box.classList.add("tpTroca");
      // os itens de agora saem para o lado da aba antiga
      [...box.children].slice(0, 40).forEach((c, i) => c.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-dir * 30}px) scale(.92)` }], { duration: 130, delay: Math.min(i, 9) * 9, easing: "ease-in", fill: "forwards" }));
      setTimeout(() => {
        if (eu !== vez) return;
        V6.abreLoja(novo);                                                    // o jogo redesenha as abas e os itens
        const nb = abas.querySelector(".on");
        if (r0 && nb) {                                                       // o marcador dourado desliza da aba antiga para a nova
          const r1 = rel(nb), m = document.createElement("i"); m.className = "tpMarca"; abas.appendChild(m); nb.classList.add("tpIndo");
          const an = m.animate([r0, r1], { duration: 300, easing: "cubic-bezier(.3,1.25,.5,1)", fill: "forwards" });
          const fim = () => { m.remove(); nb.classList.remove("tpIndo"); try { nb.animate([{ transform: "scale(1.1)" }, { transform: "none" }], { duration: 200, easing: "ease-out" }); } catch (e2) {} };
          an.onfinish = fim; an.oncancel = fim; setTimeout(fim, 420);
        }
        // os itens novos entram em cascata, vindos do lado da aba nova
        const filhos = [...box.children];
        filhos.forEach((c, i) => c.animate([{ opacity: 0, transform: `translate(${dir * 36}px, 12px) scale(.84)` }, { opacity: 1, transform: "translate(0, -4px) scale(1.04)", offset: .68 }, { opacity: 1, transform: "none" }],
          { duration: 360, delay: 40 + Math.min(i, 15) * 26, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" }));
        solta = setTimeout(() => { box.style.minHeight = ""; box.classList.remove("tpTroca"); }, 420 + Math.min(filhos.length, 15) * 26);
      }, 170);
    };
    // escolher um item: o cartão escolhido dá um pulso
    const clica0 = V6.clicaItem;
    V6.clicaItem = function (id) {
      const antes = JSON.stringify(V6.S.uso); clica0.apply(this, arguments);
      if (calmo() || JSON.stringify(V6.S.uso) === antes) return;
      try { const c = box.querySelector(`[data-item="${id}"]`); if (c && c.animate) c.animate([{ transform: "scale(.88)" }, { transform: "scale(1.09)", offset: .55 }, { transform: "none" }], { duration: 320, easing: "cubic-bezier(.2,.9,.3,1)" }); } catch (e) {}
    };
  }

  function liga() {
    try { estilo(); } catch (e) { console.error("[animacoes] estilo", e); }
    try { SAI.forEach(id => { const p = el(id); if (p) vigia(p); }); } catch (e) { console.error("[animacoes] painéis", e); }
    try { guardaRoupa(); } catch (e) { console.error("[animacoes] guarda-roupa", e); }
    const marca = () => { try { document.body.classList.toggle("tpCalmo", calmo()); } catch (e) {} }; marca(); setInterval(marca, 1500);
  }
  // roda depois que o jogo montou tudo (o guarda-roupa e os painéis já existem)
  if (document.readyState === "complete") liga(); else addEventListener("load", liga);
})();
