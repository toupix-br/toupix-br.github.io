/* ================= GUARDA-ROUPA: O CATÁLOGO NOVO, NUM LUGAR SÓ (28/12/2026, pedido do Mateus) =================
   CHRISTOPHER: quem decide preço é você. Tudo que tem número de moeda está AQUI e só aqui. Mexeu, salvou, está valendo.
   Os chefões jogáveis ficam em js/gr-chefoes.js, os quatro bichos novos em js/gr-bichos.js e os 16 itens e 5 auras em js/gr-itens.js. A tela nova do guarda-roupa é o js/gr-tela.js (ela só mostra; quem cobra e salva continua sendo o v6).

   COMO EU CHEGUEI NOS PREÇOS (medido no código de 28/12, não inventado):
     - Uma Cavada paga pontos ÷ 10. Na bancada, uma Cavada do Dia mediana deu 270 pontos = 27 moedas.
     - A primeira Cavada do Dia paga +25. Recorde novo +15. Baú 3 a 8 moedas. Camada nova (uma vez) +15.
     - Missões do dia: 15 + 25 + 35 = 75. Relíquias: no máximo 60 por dia. Desafio Acadêmico: 2 por acerto.
     - Então: quem só faz a Cavada do Dia tira umas 60 a 80 moedas por dia; quem faz as 3 missões, umas 150 a 200.
     - CONQUISTAS pagam uma vez só e somam 13.150 moedas (as 38 do js/conquistas.js; a maior, 2.500). Entram por cima do ritmo do dia a dia e adiantam o primeiro chefão.
     - Seus preços de hoje: bichos de 300 (toupeira marrom) a 2.500 (dinossauro); a coroa custa 1.200.
   A ESCADA que eu usei em cima disso:
     comum até 150 · raro até 500 · épico até 1.500 · lendário até 3.000 · CHEFÃO de 4.000 a 9.000.
     Um chefão monstro (4.000) é uns 25 dias de quem faz tudo; um deus (7.000) passa de um mês, SEM contar as moedas de conquista. É de propósito: é o prêmio de prestígio.
     Achou fácil por causa das conquistas? É só subir "monstro" e "deus" aqui embaixo.
     Quem JÁ VENCEU aquele chefão na Masmorra (está no álbum) paga 20% a menos nele. Continua caro, mas premia quem joga a Masmorra.

   O QUE NUNCA MUDA: o id. É ele que fica salvo no jogo da pessoa. Pode mudar preço, nome e raridade; o id não.
   Preço mudou depois que alguém comprou? Não tem problema: o v6 guarda em S.pago quanto a pessoa pagou no dia. */
var GR_CATALOGO = {
  /* ----- chefões da Masmorra como bicho jogável (js/gr-chefoes.js) ----- */
  chefoes: {
    ligado: true,              // false = nenhum chefão aparece no guarda-roupa (quem já comprou continua com ele guardado no save; só não aparece)
    monstro: 4000,             // os monstros de lenda (Medusa, Minotauro, Kraken, Curupira...)
    deus: 7000,                // os deuses e titãs (Zeus, Odin, Rá, Amaterasu, Shiva...). "Deus" = desenho com 300 pontos ou mais de largura: isso também pega a Loira, o Silbón, a Banshee e o Monstro do Lago Ness
    precos: { krampus: 5000, zeus: 9000, odin: 9000, ra: 9000, amaterasu: 9000, shiva: 9000, cronos: 9000 },   // preço próprio de um chefão (passa na frente dos dois de cima)
    descontoDerrotado: 0.20,   // quem já venceu o chefão paga 20% a menos nele (0 = sem desconto)
    fora: []                   // ids de chefão que NÃO devem virar bicho (ex.: ["loira"])
  },
  /* ----- bichos novos (js/gr-bichos.js): id → preço. Tirar um daqui = ele não entra no guarda-roupa ----- */
  bichos: { morcego: 1200, axolote: 1300, lobo: 1400, ursoPolar: 1700 },
  /* ----- itens novos e auras (js/gr-itens.js): id → preço. A aba de cada um está no próprio arquivo; as auras ficam na aba MASCOTE. Tirar daqui = não entra ----- */
  itens: { boina: 110, ninja: 220, headset: 260, aureola: 700, coroaGelo: 900,                 // chapéus
           curativo: 60, aviador: 130, pixel: 150, visor: 320,                                // rosto
           escudo: 380, espadaCostas: 520, asasMorcego: 900,                                  // extra (costas)
           moletom: 140, jaleco: 180, varsity: 200, kimono: 320,                              // roupa
           bolhas: 600, neve: 600, estrelas: 1000, poOuro: 1200, chamaRoxa: 1500 },           // auras
  /* ----- raridade: é só o selo e a cor da moldura no guarda-roupa novo. Quem não está aqui é calculado pelo preço (a escada lá de cima) ----- */
  raridade: { /* id: "comum" | "raro" | "epico" | "lendario" | "chefao" */ },
  escada: [[150, "comum"], [500, "raro"], [1500, "epico"], [3000, "lendario"]]   // até quanto custa cada degrau; acima do último = lendário (chefão é sempre "chefao")
};
