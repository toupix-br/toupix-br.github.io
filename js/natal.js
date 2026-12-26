/* 23/12: CAVADA DE NATAL. O funcionamento é o do js/cavada-evento.js. Datas: js/natal-datas.js. Perguntas: dados-natal.js.
   26/12: enquanto o evento de Ano Novo está ligado, o botão é o dele (NATAL.tela, no js/ano-novo-datas.js). */
if (NATAL.tela) cavadaDeEvento({ tema: "natal", guarda: "digNatal", botao: "bNatal", icones: ["🎄", "🎁"],
  perguntas: () => typeof NATAL_PERGUNTAS === "undefined" ? [] : NATAL_PERGUNTAS, doBanco: () => NATAL_DO_BANCO,
  pt: { b: "CAVADA DE NATAL", s: "7 perguntas natalinas", th: "NATAL", n: "NATAL · {n} DE 7", fim: "CAVADA DE NATAL" },
  en: { b: "CHRISTMAS DIG", s: "7 Christmas prompts", th: "CHRISTMAS", n: "CHRISTMAS · {n} OF 7", fim: "CHRISTMAS DIG" } });
