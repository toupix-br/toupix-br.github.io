/* ================= 18/12 (pedido do quito): o nome TOUPIX não "aparece duas vezes" na abertura =================
   Antes: as letras grandes da abertura sumiam no meio da tela e o nome do topo aparecia em outro lugar (parecia repetir).
   Agora: quando a cortina abre, as letras da abertura voam e encolhem até o lugar do nome do topo e só então somem,
   enquanto o nome do topo fica escondido até elas chegarem. Fica um nome só, que vai pro lugar dele.
   Pra voltar como era: troque ABERTURA_VOO pra false. */
var ABERTURA_VOO = true;
(function () {
  if (!ABERTURA_VOO) return;
  const cort = document.getElementById("v6cort"), lg = document.getElementById("v6logo"), alvo = document.querySelector("#title .logo");
  if (!cort || !lg || !alvo || !window.MutationObserver) return;
  const DUR = 500;
  let estava = false, ult = null, vigiando = true;

  function caixaLetras() {
    const l = lg.querySelectorAll("b"); if (!l.length) return null;
    const a = l[0].getBoundingClientRect(), z = l[l.length - 1].getBoundingClientRect(); if (!a.width) return null;
    return { x: (a.left + z.right) / 2, y: (a.top + a.bottom) / 2, w: z.right - a.left };
  }
  // enquanto a abertura roda, guarda onde as letras estão (quando a cortina abre, elas dão um pulinho; o voo sai do lugar de antes)
  (function vigia() { if (!vigiando) return; if (cort.classList.contains("intro")) { const c = caixaLetras(); if (c) ult = c; } requestAnimationFrame(vigia); })();
  setTimeout(() => { if (!cort.classList.contains("intro")) vigiando = false; }, 15000);

  new MutationObserver(() => {
    if (cort.classList.contains("intro")) { estava = true; return; }
    if (!estava) return; estava = false; vigiando = false;
    try { voa(); } catch (e) { limpa(); }
  }).observe(cort, { attributes: true, attributeFilter: ["class"] });

  function caixaTexto(el) { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); }
  function limpa() {
    lg.style.transition = "none"; lg.style.opacity = "0"; lg.style.transform = ""; lg.style.transformOrigin = ""; lg.style.translate = "";
    alvo.style.visibility = "";
    setTimeout(() => { lg.style.transition = ""; lg.style.opacity = ""; [...lg.children].forEach(c => { c.style.visibility = ""; c.style.display = ""; c.style.opacity = ""; }); }, 400);   // só devolve a frase e o bicho depois que tudo sumiu
  }
  function voa() {
    // a frase e o bicho da abertura não voam junto (o bicho sai do layout, senão o bloco cresce e as letras pulam)
    [...lg.children].forEach(c => { if (c.tagName === "CANVAS") c.style.display = "none"; else if (c.tagName !== "B") c.style.visibility = "hidden"; else c.style.opacity = "1"; });   // as letras ficam invisíveis quando a abertura acaba: seguram visíveis no voo
    lg.style.translate = getComputedStyle(lg).translate;   // congela: a cortina tira a classe "cine" no meio do voo
    const agora = caixaLetras(), para = caixaTexto(alvo); if (!agora || !para.width) return limpa();
    const de = ult || agora, caixa = lg.getBoundingClientRect(), alvoX = (para.left + para.right) / 2, alvoY = (para.top + para.bottom) / 2;
    lg.style.transformOrigin = `${agora.x - caixa.left}px ${agora.y - caixa.top}px`;
    lg.style.transition = "none"; lg.style.opacity = "1";
    lg.style.transform = `translate(${de.x - agora.x}px, ${de.y - agora.y}px) scale(${de.w / agora.w})`;   // começa onde estava
    alvo.style.visibility = "hidden";   // (opacity não serve: a animação de entrada do nome segura a opacidade)
    void lg.offsetWidth;
    lg.style.transition = `transform ${DUR}ms cubic-bezier(.5,0,.25,1)`;
    lg.style.transform = `translate(${alvoX - agora.x}px, ${alvoY - agora.y}px) scale(${para.width / agora.w})`;
    setTimeout(limpa, DUR);
  }
})();
