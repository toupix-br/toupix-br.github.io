/* ================= O CHAPÉU DO COELHO (28/12/2026, pedido do Mateus) =================
   O que estava errado: as orelhonas do coelho são desenhadas DEPOIS do chapéu, de propósito (bichos-chibi.js: "passam na frente do chapéu").
   Com capacete, cartola e coroa fica bom. Com chapéu de PONTA não: o cone do chapéu da virada tomba 6 pontos pro lado e a ponta cai bem
   atrás da orelha direita (que fica a 9 pontos do meio), e as duas orelhas cortam a barra branca. Sobra só um miolo de listras, fitas e a
   lanterna entre as orelhas, que parece desenho quebrado. O chapéu de festa e o de mago têm o mesmo problema.
   O conserto: nesses chapéus (lista NA_FRENTE) as orelhas do coelho são desenhadas ANTES, e o chapéu passa na frente delas. Nos outros nada muda.
   Não mexe no bichos-chibi.js nem no v6: troca só o FINO.coelho por um que escolhe a ordem. Pra desligar: ORELHAS_LIGADO = false.
   29/12: no chapéu da VIRADA esse conserto deixava o chapéu tapando a orelha direita inteira (o print do Mateus: coelho de uma orelha só).
   Agora o da virada fica EM PÉ no coelho, entre as duas orelhas, que voltam a passar na frente (js/v6-moedas-e-guarda-roupa.js, fFesta com "reto").
   Festa e mago continuam como estavam. */
var ORELHAS_LIGADO = true;
(() => {
  "use strict";
  if (typeof GR_PORTA === "undefined") return;
  const NA_FRENTE = ["festa", "mago"];   // chapéus de ponta: passam na frente das orelhas. 29/12: o da virada saiu daqui (ver acima)
  GR_PORTA.quando("orelhas do coelho", K => {
    if (!ORELHAS_LIGADO || !K.FINO || !K.FINO.coelho) return;
    const antes = K.FINO.coelho;
    K.FINO.coelho = function (s, pose, x, vest) {
      const a = antes.apply(this, arguments);
      if (a && a.sobre && vest && (NA_FRENTE.includes(vest.ch) || window.GR_ORELHAS_TESTE)) { a.sobre(); a.sobre = undefined; }   // orelhas agora, chapéu depois
      return a;
    };
  });
})();
