/* ================= VELOCIDADE NO CELULAR (22/12, pedido do quito: diminuir a diferença pro computador) =================
   No computador o teclado já está na mão. No celular a pessoa tinha que abrir o teclado, trocar pros números e ainda tocar em CAVAR.
   1) Resposta em número (contas): aparece um teclado de números grande dentro do jogo, já aberto. Digitou o número certo, vale na hora, sem tocar em CAVAR.
   2) Resposta escrita (capitais, símbolos): é o teclado normal do aparelho. O iPhone (e alguns Android) só abre o teclado depois de um toque,
      então nessas perguntas um toque em QUALQUER lugar da tela abre, e aparece o aviso. O tempo de quem está no celular ganha um desconto:
      VEL_DESC.base + VEL_DESC.letra por letra da resposta, até VEL_DESC.max (em milissegundos).
   Pra mudar o desconto, mexa só no VEL_DESC. Pra tirar, ponha tudo 0. No computador nada muda. */
const VEL_DESC = { base:500, letra:100, max:1500 };
const velNoDedo = () => { try { return matchMedia("(pointer: coarse)").matches; } catch (e) { return false; } };
const velEhNumero = q => /^\d+$/.test(String(q.r[0]));
// maior desconto que esta pergunta pode dar (o líder também usa, pra esperar o celular antes de fechar o "só o primeiro pontua")
const velDescMax = q => velEhNumero(q) ? 0 : Math.min(VEL_DESC.max, VEL_DESC.base + VEL_DESC.letra * String(q.r[0]).length);
const velDesconto = q => velNoDedo() ? velDescMax(q) : 0;

const VEL_TECLADO = (() => {
  const cx = document.createElement("div"), ans = $("ans"); cx.id = "velTec"; cx.className = "hide";
  cx.innerHTML = ["1","2","3","4","5","6","7","8","9","C","0","⌫"].map(t => `<button type="button" class="btn ghost" data-k="${t}">${t}</button>`).join("");
  $("bar").appendChild(cx);
  let ligado = false, errou = false, avisoT = 0;
  const cheia = () => window.visualViewport ? visualViewport.height : innerHeight;   // com o teclado do aparelho aberto, fica menor
  const escrevendo = () => mode === "vel" && !ligado && velNoDedo();
  const confere = () => { const g = ON && ON.room && ON.room.game; if (mode === "vel" && g && g.q.r.some(x => String(x) === ans.value.trim())) velEnvia(); };
  function tecla(k){
    if (mode !== "vel") return;
    if (k === "C" || errou) ans.value = ""; errou = false; $("msg").textContent = "";
    if (k === "⌫") ans.value = ans.value.slice(0, -1); else if (k !== "C" && ans.value.length < 9) ans.value += k;
    confere();
  }
  // vale ao encostar o dedo (não espera soltar); o click fica só pra leitor de tela e teclado
  cx.addEventListener("pointerdown", e => { const b = e.target.closest("button"); if (!b) return; e.preventDefault(); vib(8); tecla(b.dataset.k); });
  cx.addEventListener("click", e => { const b = e.target.closest("button"); if (b && e.detail === 0) tecla(b.dataset.k); });
  ans.addEventListener("input", () => { if (ligado) { errou = false; confere(); } });   // teclado de verdade ligado no tablet
  // toque fora dos botões e da caixa = abre o teclado do aparelho (tem que ser dentro do toque; tirar e pôr o foco é o que faz o iPhone abrir)
  document.addEventListener("touchend", e => { if (!escrevendo() || e.target.closest("button, input, a")) return; e.preventDefault(); ans.blur(); ans.focus(); $("msg").textContent = ""; }, { passive:false });
  ans.addEventListener("focus", () => { if (escrevendo() && $("msg").textContent === tr("vToque")) $("msg").textContent = ""; });
  return {
    // começo de cada pergunta: true = o teclado do jogo está na tela (não precisa abrir o do aparelho)
    prepara(q){ ligado = velNoDedo() && velEhNumero(q); errou = false; show("velTec", ligado);
      if (ligado) { ans.setAttribute("inputmode", "none"); ans.blur(); } else ans.removeAttribute("inputmode");
      clearTimeout(avisoT); if (!ligado && velNoDedo()) { const h = innerHeight; avisoT = setTimeout(() => { if (escrevendo() && !ans.value && cheia() > h * .8 && !$("msg").textContent) $("msg").textContent = tr("vToque"); }, 350); }
      return ligado; },
    errou(){ errou = ligado; },   // a próxima tecla começa um número novo
    sai(){ ligado = false; clearTimeout(avisoT); show("velTec", false); ans.removeAttribute("inputmode"); }
  };
})();
