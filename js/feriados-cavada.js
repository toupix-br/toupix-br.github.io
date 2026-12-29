/* ================= 27/12: CAVADA DOS FERIADOS (pedido do Mateus) =================
   Na semana de cada data comemorativa aparece um botão na tela inicial que abre uma cavada de 7 perguntas do tema, igual à Cavada de Natal
   e à da Virada. O funcionamento é o do js/cavada-evento.js (não conta pra Cavada do Dia nem pra sequência; quem já jogou recebe primeiro
   as perguntas que ainda não viu). O calendário e os cenários ficam no js/feriados.js.
   As perguntas são as que JÁ EXISTEM no banco do jogo e têm a ver com a data (a lista de cada uma está em LISTA, pelo id). Não tem pergunta nova aqui:
   pra pôr mais uma, é só acrescentar o id na lista. Id que não existir no banco é ignorado (não quebra).
   O botão do Natal e o do Ano Novo têm preferência: enquanto um deles está na tela, o do feriado não aparece (as datas não se cruzam; só acontece em teste).
   Pra ver fora da época: ?feriado=pascoa (entre 23/12 e 06/01, junte &natal=0&anonovo=0). Pra desligar só as cavadas: FERIADOS_CAVADA = false. */
const FERIADOS_CAVADA = true;
(function () {
  if (!FERIADOS_CAVADA || typeof FERIADOS === "undefined" || typeof cavadaDeEvento !== "function") return;
  const id = FERIADOS.hoje(); if (!id) return;
  if (!FERIADOS.forcado() && ((window.ANONOVO || {}).on || (window.NATAL || {}).tela)) return;
  const LISTA = {
    carnaval:  ["co_carnaval", "mx_escola_samba", "mx_fantasia", "mu_samba", "mu_axe", "mx_musica_axe", "mx_marchinha_junina", "mx_musica_pagode", "mx_festa_br", "mx_lembra_rio", "mx_lembra_bahia", "mx_balada"],
    pascoa:    ["mx_pascoa", "cm_chocolate", "cm_bombom", "mx_com_chocolate", "mx_bicho_ovo_ave", "mx_com_ovo", "ovo", "mx_com_peixe", "mx_biblia_algo", "hi_novo_test", "am_doce"],
    maes:      ["mx_presente_mae", "mx_mae_fala", "bi_flores", "mx_floricultura", "mx_almoco_domingo", "co_perfume", "mx_apelido_carinho", "mx_whatsapp_grupo", "mx_casa_br", "mx_planta_casa", "mx_faz_cozinha"],
    namorados: ["mx_dia_namorados", "mx_encontro", "mx_casal_briga", "mx_apelido_carinho", "mx_comedia_romantica", "mx_brega", "co_casamento", "mx_floricultura", "bi_flores", "cm_bombom"],
    junina:    ["co_festajunina", "cm_junina", "mx_comida_milho", "mx_marchinha_junina", "mu_forro", "mx_musica_forro", "mx_danca_folc", "mx_ligado_sertanejo", "cm_nordeste", "hi_santos", "mx_fazenda", "mx_festa_br"],
    pais:      ["mx_coisa_de_pai", "cm_churrasco", "ferramentas", "mx_caixa_ferramenta", "mx_garagem_tem", "mx_pescador", "mx_torcedor_faz", "co_pecascarro", "mx_almoco_domingo", "mx_carro_quebra", "mx_porta_malas"],
    brasil:    ["capitaisbr", "presidentes", "mx_historia_br", "pratosbr", "docesbr", "hi_folclore", "mx_festa_br", "mx_praia_br", "rios", "mx_povo_indigena", "mx_medalhista", "mx_revolucao"],
    criancas:  ["mx_dia_criancas", "co_brinquedos", "co_brincadeiras", "mx_infancia_br", "mx_cantiga", "cm_festainfantil", "co_aniversario", "co_parque", "monica", "pixar", "cartoonnet", "mx_disney_classico", "mx_ferias_escolares"],
    halloween: ["mx_halloween", "mx_fantasia", "terror", "mx_terror_vilao", "mx_da_medo", "mx_vampiro", "mx_lenda_urbana", "hi_folclore", "hi_monstros_gregos", "mx_cemiterio", "ci_fobias", "mx_aranha", "mx_jogo_terror"] };
  // botão: [ícone da esquerda, da direita], nome em pt, linha pequena em pt, nome em en, linha pequena em en, etiqueta curta pt/en
  const TXT = {
    carnaval:  [["🎭", "🎉"], "CAVADA DE CARNAVAL", "7 perguntas de folia", "CARNIVAL DIG", "7 Carnival prompts", "CARNAVAL", "CARNIVAL"],
    pascoa:    [["🐰", "🥚"], "CAVADA DE PÁSCOA", "7 perguntas de Páscoa", "EASTER DIG", "7 Easter prompts", "PÁSCOA", "EASTER"],
    maes:      [["💐", "💗"], "CAVADA DAS MÃES", "7 perguntas pro Dia das Mães", "MOTHER'S DAY DIG", "7 Mother's Day prompts", "DIA DAS MÃES", "MOTHER'S DAY"],
    namorados: [["💘", "🌹"], "CAVADA DOS NAMORADOS", "7 perguntas apaixonadas", "VALENTINE'S DIG", "7 romantic prompts", "NAMORADOS", "VALENTINE'S"],
    junina:    [["🔥", "🌽"], "CAVADA JUNINA", "7 perguntas de arraiá", "JUNE FESTIVAL DIG", "7 June Festival prompts", "FESTA JUNINA", "JUNE FESTIVAL"],
    pais:      [["👔", "⭐"], "CAVADA DOS PAIS", "7 perguntas pro Dia dos Pais", "FATHER'S DAY DIG", "7 Father's Day prompts", "DIA DOS PAIS", "FATHER'S DAY"],
    brasil:    [["🇧🇷", "💛"], "CAVADA DO BRASIL", "7 perguntas do Brasil", "BRAZIL DIG", "7 prompts about Brazil", "BRASIL", "BRAZIL"],
    criancas:  [["🎈", "🧸"], "CAVADA DAS CRIANÇAS", "7 perguntas de infância", "CHILDREN'S DAY DIG", "7 childhood prompts", "CRIANÇAS", "CHILDREN'S DAY"],
    halloween: [["🎃", "👻"], "CAVADA DE HALLOWEEN", "7 perguntas de arrepiar", "HALLOWEEN DIG", "7 spooky prompts", "HALLOWEEN", "HALLOWEEN"] };
  const t = TXT[id], lista = LISTA[id]; if (!t || !lista) return;
  cavadaDeEvento({ tema: id, guarda: "digFeriado_" + id, botao: "bFeriado", icones: t[0], perguntas: () => [], doBanco: () => lista,
    pt: { b: t[1], s: t[2], th: t[5], n: t[5] + " · {n} DE 7", fim: t[1] },
    en: { b: t[3], s: t[4], th: t[6], n: t[6] + " · {n} OF 7", fim: t[3] } });
  try { document.getElementById("bFeriado").classList.add("fer-" + id); } catch (e) {}
  window.FERIADOS_LISTA = LISTA;   // pra conferir no console: FERIADOS_LISTA.pascoa.filter(id => !DBY[id]) mostra id que não existe
})();
