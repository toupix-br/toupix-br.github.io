/* 23/12: EVENTO DE NATAL, as DATAS. Fica separado das perguntas (dados-natal.js) porque a tela inicial (neve, gorro e botão) abre antes de elas chegarem.
   - O evento liga e desliga sozinho, pela data do aparelho: do INICIO até o FIM (os dois dias contam).
   - Pra desligar antes da hora: NATAL_LIGADO = false. Pra ver fora da época: abra o jogo com ?natal=1 no fim do endereço (?natal=0 mostra sem). */
var NATAL_LIGADO = true;
window.NATAL = (function () {
  const INICIO = "2026-12-23", FIM = "2027-01-06";   // 6 de janeiro = Dia de Reis, quando se desmonta a árvore
  const d = new Date(), dia = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  let quer = null; try { quer = new URLSearchParams(location.search).get("natal"); } catch (e) {}
  return { on: NATAL_LIGADO && (quer === "1" || (quer !== "0" && dia >= INICIO && dia <= FIM)) };
})();
