/* 26/12: EVENTO DE ANO NOVO, as DATAS. Vem logo depois do js/natal-datas.js, porque os dois eventos dividem a tela inicial.
   - Liga e desliga sozinho pela data do aparelho: do INICIO até o FIM (os dois dias contam).
   - Enquanto ele está ligado, a tela inicial, o chapéu e o botão são os do Ano Novo (NATAL.tela fica false). O Krampus e o gorro de graça
     continuam até o fim do Natal (NATAL.on).
   - Pra desligar antes da hora: ANONOVO_LIGADO = false (aí o Natal volta sozinho pra tela inicial, até 06/01).
   - Pra ver fora da época: ?anonovo=1 no fim do endereço (?anonovo=0 mostra sem). Pra ver a virada na hora: ?anonovo=1&virada=15 (faltando 15 segundos).
   - Pro ano que vem: troque o ANO, o INICIO e o FIM. */
var ANONOVO_LIGADO = true;
window.ANONOVO = (function () {
  const ANO = 2027, INICIO = "2026-12-28", FIM = "2027-01-06";
  const d = new Date(), dia = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  let quer = null, natal = null, virada = null;
  try { const q = new URLSearchParams(location.search); quer = q.get("anonovo"); natal = q.get("natal"); virada = q.get("virada"); } catch (e) {}
  const alvo = new Date(ANO, 0, 1).getTime();                                        // meia-noite no horário do aparelho
  const salto = quer === "1" && +virada > 0 ? alvo - virada * 1000 - Date.now() : 0;   // só pra teste: adianta o relógio do evento
  const on = ANONOVO_LIGADO && (quer === "1" || (quer !== "0" && natal !== "1" && dia >= INICIO && dia <= FIM));
  return { on, ano: ANO, falta: () => alvo - (Date.now() + salto) };                  // falta: milissegundos até a virada (negativo = já virou)
})();
NATAL.tela = NATAL.on && !ANONOVO.on;
