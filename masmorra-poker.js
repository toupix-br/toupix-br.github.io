/* ================= MASMORRA · SÓ CHEFÕES, COM MÃO DE PÔQUER (24/12/2026, pedido do quito) =================
   A regra, sem tela e sem banco: só contas (irmã do masmorra-juntos.js, que é a versão com portas e continua no jogo; quem escolhe é MASM_VERSAO,
   no js/masmorra-mesa.js). O celular do LÍDER chama proxFase() e grava o resultado em game.m; um líder novo continua do mesmo ponto.
   Cada andar é um chefão. A luta tem rodadas: "luta" (uma pergunta pra sala toda; cada resposta certa vira uma CARTA da cor da raridade dela)
   → "mao" (o melhor combo da mesa bate junto, multiplicado; as cartas que sobram batem sozinhas) → outra rodada, ou "res" (venceram)
   → "rol" (caça-níqueis, a cada ROLETA_CADA chefões: 3 itens, a sala vota) → "sorte" (o mais votado vale pra todos) → "desce" → outro chefão.
   Nos andares sem caça-níqueis pode ter uma SALA SURPRESA: "sala" (baú, loja, fonte ou altar: cada um escolhe) → "saiu" (o que cada um ganhou) → "desce".
   Se o chefão continua de pé, ele ataca: em cada rodada ele MIRA em metade da sala, ou mais nos andares fundos (m.al, escolhido no começo da rodada), e quem está na mira precisa jogar uma carta
   RARA ou melhor pra não perder vida. Em grupo, quem não jogou nenhuma carta também perde; cada erro tira 1 vida, em qualquer andar (pedido do quito). Da rodada FURIA em diante ele mira em todo mundo. Quem se defendeu nunca perde vida. Cada chefão ainda tem um poder que muda uma dessas regras (PODER).
   Cada um grava as suas cartas em live/ID/c.h = { a, rd, l:{k<posição da resposta na lista>:raridade}, z:1 quando o tempo dele acabou }; o líder junta em game.m.g = { k:[raridade, uid, outros que deram a mesma resposta] }. */
(function () {
  "use strict";
  window.MASM_VERSAO = (/[?&]masmorra=(portas|chefes)\b/.exec(location.search) || [])[1] || "chefes";   // "portas" = a versão de antes
  const ENTRA_MS = 1500, LUTA_MS = 25000, MAO_MS = 6000, FIM_MS = 3200, ROL_MS = 12000, SORTE_MS = 4000, DESCE_MS = 1500, FURIA = 6,
    MARGEM_MS = 3000;   // o tempo da pessoa acaba antes do tempo do líder: dá pra carta de quem está com internet lenta chegar. Se todo mundo já avisou que acabou (h.z), não espera
  const VALOR = [10, 20, 35, 55, 80, 120];   // COMUM, RARA, ÉPICA, MÍTICA, LENDÁRIA, ULTRA (o mesmo que a resposta vale em pontos): é o dano da carta sozinha
  // os combos, do mais fraco pro mais forte: as cartas dele batem juntas, multiplicadas por x. pts = bônus de quem tem carta no combo
  const MAOS = [{ id: "alta", x: 1, pts: 0 }, { id: "par", x: 1.5, pts: 10 }, { id: "doisPares", x: 2, pts: 20 }, { id: "trinca", x: 2.5, pts: 30 }, { id: "sequencia", x: 3, pts: 60 },
    { id: "fullHouse", x: 3.5, pts: 70 }, { id: "quadra", x: 4, pts: 80 }, { id: "flush", x: 5, pts: 100 }, { id: "royal", x: 7, pts: 200 }];
  const cota = n => n <= 1 ? 5 : n === 2 ? 4 : n === 3 ? 3 : 2;   // quantas cartas cada um pode jogar por rodada: sala pequena joga mais, pra dar combo também
  // vida do chefão pelo número de gente (n) e pelo andar (a). 24/12: depois do primeiro jogo com amigos o quito achou o chefão apelão, então ele chega com bem menos vida e a luta fica umas 2 a 4 rodadas no começo.
  // Até o andar VIDA_CALMA sobe devagar; daí em diante cada andar MULTIPLICA (VIDA_SOBE), porque os itens da roleta acumulam e a partida não tem tempo: sem isso ninguém cairia nunca. Números acertados por simulação
  // 28/12 (o quito achou que eles tinham ficado com vida de menos): 30% a mais em todos, porque agora o jogo aceita muito mais respostas e cada um enche a mão mais fácil. E a FAMA (m.br): sala que derruba em 1 ou 2 rodadas faz o próximo chegar 2 passos mais forte,
  // em 3 rodadas, 1 passo; se a luta passou de 6 rodadas, ele volta 1 passo. Cada passo é FAMA de vida a mais, até FAMA_MAX. Assim quem joga muito bem tem luta de verdade e quem está começando não sente
  const FAMA = 0.15, FAMA_MAX = 8, famaDe = m => m ? Math.max(0, Math.min(FAMA_MAX, (m.br | 0) + (m.rd < 3 ? 2 : m.rd < 4 ? 1 : m.rd > 6 ? -1 : 0))) : 0;
  // 28/12, de novo (pedido do quito: sozinho ele aparecia com 150 e era pra ter "pelo menos uns 500" e ir subindo): VIDA_INI é a vida no andar 1, e cada andar multiplica por VIDA_ANDAR. Lá no fundo quem manda é a curva antiga, que sobe mais rápido
  const VIDA_CALMA = 6, VIDA_SOBE = 1.28, VIDA_INI = [500, 890, 1520, 1990], VIDA_MAIS = 560, VIDA_ANDAR = n => n <= 1 ? 1.12 : 1.1, VIDA_MIN = 500, FUNDO = [145, 495, 845, 1105],
    porGente = (L, mais, n) => n <= 4 ? L[Math.max(1, n) - 1] : L[3] + mais * (n - 4), fundo = (n, a) => porGente(FUNDO, 310, n) * (1 + (n <= 1 ? 0.15 : 0.1) * (Math.min(a, VIDA_CALMA) - 1)) * VIDA_SOBE ** Math.max(0, a - VIDA_CALMA),
    vidaChefe = (n, a) => Math.round(Math.max(fundo(n, a), porGente(VIDA_INI, VIDA_MAIS, n) * VIDA_ANDAR(n) ** (a - 1)) / 10) * 10;
  // CANSAÇO: com mais vida, a luta de quem está começando ia se arrastar. Da rodada CANSA em diante o golpe da turma bate CANSOU a mais por rodada, até o dobro. Quem joga bem derruba antes e nem vê
  const CANSA = 4, CANSOU = 0.5, cansaco = m => Math.min(2, 1 + CANSOU * Math.max(0, m.rd - CANSA + 1));
  /* A MIRA (24/12, pro chefão atacar em toda rodada): alvosDe = em quantos ele mira: metade da sala no começo, e mais gente a cada andar depois do CALMA. Quem foi mirado menos vezes na partida (m.mk) vai primeiro, pra não cair sempre na mesma pessoa.
     defesa = a raridade que segura o golpe: RARA ou melhor, em qualquer andar (pedido do quito: pedir ÉPICA ou MÍTICA ficava difícil demais). O que aperta com os andares é o relógio (segDe) e a quantidade de gente na mira. */
  const CALMA = 5, alvosDe = (n, a) => Math.min(n, Math.max(1, Math.round(n * (0.5 + 0.05 * Math.max(0, (a || 1) - CALMA))))), defesa = m => alguem(m, "elmo") ? 0 : 1;
  const deu = (x, u) => x[1] === u || (x[2] || []).includes(u);   // a resposta repetida bate uma vez só, mas vale como carta (e como defesa) pra todos que deram
  const segurou = (m, g, u) => Object.values(g || {}).some(x => deu(x, u) && x[0] >= defesa(m));
  function mira(mk, vivos, rnd, a, todos, menos) {   // todos = ele está enfurecido
    const n = { ...(mk || {}) }, L = vivos.map(u => [n[u] | 0, rnd(), u]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, Math.max(1, (todos ? vivos.length : alvosDe(vivos.length, a)) - (menos || 0))).map(x => x[2]);
    L.forEach(u => { n[u] = (n[u] | 0) + 1; }); return { al: L, mk: n };
  }
  /* CAÇA-NÍQUEIS: a cada ROLETA_CADA chefões vencidos. A roleta mostra 3 itens, a sala vota e o mais votado vale pra todo mundo. Só vale dentro da partida (não tem nada a ver com moedas).
     24/12 (pedido do quito, depois de jogar com os amigos): o que saiu ACUMULA. O item vale até o fim da partida, e tirar o mesmo de novo sobe o nível dele (it[uid][item] = nível, até MAXIMO); no máximo, ele sai do sorteio. Os números abaixo são os do nível 1.
     gastam: escudo = segura a próxima perda de vidas · fenix = quem ia cair fica com 1 ❤ · amuleto = o próximo chefão chega sem o poder dele (m.am) · vida = +1 ❤ na hora
     até o fim: bomba = todo chefão chega sem BOMBA da vida dele · tempo = TEMPO segundos a mais por rodada · trevo = as COMUNS da pessoa viram RARAS · coroa = o combo multiplica COROA a mais · calice = +1 ❤ a cada chefão vencido
     gelo = o chefão não ataca na 1ª rodada · veneno = tira VENENO da vida do chefão por rodada,
     forca = as cartas da pessoa batem 50% mais, carta = 1 carta a mais por rodada
     24/12, mais 14 (pedido dele): raio = o golpe da 1ª rodada bate em dobro · dado = 1 em cada 3 cartas sobe uma raridade · espelho = cada golpe defendido devolve ESPELHO da vida dele · armadura = cabe mais 1 ❤ (m.vm), e ele já vem
     capa = ele erra CAPA dos golpes da mira · lupa = uma dica por rodada (só na tela, js/masmorra-mesa.js) · martelo = as cartas fora do combo batem em dobro · diamante = MÍTICA ou melhor bate em dobro · pimenta = cada carta bate PIMENTA a mais
     foice = com FOICE da vida ou menos, ele cai na hora · presas = quem tem carta numa TRINCA ou melhor ganha 1 ❤, uma vez por chefão (m.ar = quem já ganhou neste) · elmo = até a COMUM defende · bumerangue = BUMERANGUE do golpe bate de novo
     24/12, mais 8, junto com as salas: coringa = toda rodada já começa com uma carta na mesa (RARA; ÉPICA no nível 2, MÍTICA no 3) · tambor = o golpe cresce TAMBOR a cada rodada contra o mesmo chefão · ima = a carta solta mais forte entra no combo
     dragao = um filhote bate DRAGAO por rodada, e DRAGAO_MAIS a mais a cada chefão, vezes o número de pessoas na luta (m.dr = o andar em que ele nasceu) · mapa = sempre tem sala surpresa
     só em grupo (SO_GRUPO): corrente = ele mira em 1 pessoa a menos · trombeta = se todo mundo jogou carta, o golpe bate TROMBETA a mais (m.eq = quem está na luta) · flauta = a fúria demora FLAUTA rodadas a mais
     28/12, mais 8 (pedido dele): bota = a 1ª carta da pessoa na rodada bate BOTA a mais · dicionario = resposta com LONGA letras ou mais bate DICIO a mais · camaleao = a carta solta mais fraca imita a raridade de outra, se melhorar o combo
     prisma = 3 raridades diferentes na mesa: golpe PRISMA a mais · sino = a cada SINO rodadas contra o mesmo chefão, golpe em dobro · cronometro = todo mundo jogou antes da hora: cada segundo que sobrou tira CRONO da vida dele
     cofrinho = a loja cobra metade e aparece mais · guardachuva (em grupo) = cada pessoa que joga ÉPICA ou melhor cobre 1 que não se defendeu (e que jogou alguma carta) */
  const ROLETA_CADA = 2, ITENS = ["escudo", "veneno", "forca", "carta", "vida", "tempo", "trevo", "coroa", "bomba", "calice", "gelo", "fenix",
    "raio", "dado", "espelho", "armadura", "capa", "lupa", "martelo", "diamante", "pimenta", "foice", "amuleto", "presas", "elmo", "bumerangue",
    "coringa", "tambor", "ima", "dragao", "mapa", "corrente", "trombeta", "flauta",
    "bota", "dicionario", "camaleao", "prisma", "sino", "cronometro", "cofrinho", "guardachuva"], SO_GRUPO = ["corrente", "trombeta", "flauta", "guardachuva"];
  const OPCOES = 3, VENENO = 0.08, FORCA = 1.5, TEMPO = 8, COROA = 1, BOMBA = 0.1, ESPELHO = 0.06, CAPA = 0.4, PIMENTA = 12, FOICE = 0.15, FOICE_MAIS = 0.05, BUMERANGUE = 0.25,
    TAMBOR = 0.15, DRAGAO = 12, DRAGAO_MAIS = 4, TROMBETA = 0.3, FLAUTA = 2, BOTA = 0.5, DICIO = 0.25, PRISMA = 0.2, SINO = 3, CRONO = 0.008;
  const VIDAS_TETO = 9, MAXIMO = { escudo: 3, veneno: 2, forca: 3, carta: 2, tempo: 2, trevo: 1, coroa: 3, bomba: 3, calice: 1, gelo: 2, fenix: 2, raio: 2, dado: 2, espelho: 2, armadura: 3, capa: 2, lupa: 1, martelo: 2, diamante: 2, pimenta: 3, foice: 2, amuleto: 2, presas: 1, elmo: 1, bumerangue: 3, coringa: 3, tambor: 3, ima: 1, dragao: 1, mapa: 1, corrente: 2, trombeta: 2, flauta: 2, bota: 2, dicionario: 2, camaleao: 1, prisma: 2, sino: 1, cronometro: 2, cofrinho: 1, guardachuva: 2 };
  const SO_VIDAS = ["escudo", "vida", "calice", "gelo", "fenix", "armadura", "capa", "presas", "elmo"];   // não servem pra nada com vidas infinitas
  const item = (m, u, k) => ((m.it || {})[u] || {})[k] | 0, nivel = (m, k) => Math.max(0, ...Object.keys(m.it || {}).map(u => item(m, u, k))), alguem = nivel;   // nivel = o item que vale pra mesa toda (todo mundo da sala ganha junto): o maior nível que alguém tem

  /* SALA SURPRESA (24/12, pedido do quito): entre um chefão e outro, nos andares que não têm caça-níqueis, com SALA_CHANCE de aparecer (o MAPA garante). Nunca a mesma duas vezes seguidas (m.sa = a última).
     m.sl = { k: qual sala, op: as escolhas, pr: preços }. Cada um escolhe a sua (live/ID/c.vt, igual ao voto do caça-níqueis; PASSA = não quis). O líder resolve na apuraSala: m.sr = { vt, r: { uid: o que ganhou }, co: o que tinha em cada baú, ok: o altar foi aceito }
     bau = 3 baús fechados: ❤, item ou mímico (morde 1 ❤, mas nunca derruba) · loja = paga com os PONTOS da partida (quem desconta é o celular de quem comprou) · fonte = +1 ❤ ou um escudo
     altar = votação: a sala leva o item agora, e o próximo chefão chega com PACTO a mais de vida (m.pa = combinado, m.pc = é este que está na luta)
     O que uma pessoa ganha sozinha só pode ser item que vale pra ela (PESSOAIS). ❤ pra quem está com a vida cheia vira escudo */
  const SALA_MS = 15000, SAIU_MS = 5000, SALA_CHANCE = 0.7, PACTO = 0.2, PASSA = 9, SALAS = ["bau", "loja", "fonte", "altar"], PESSOAIS = ["escudo", "fenix", "forca", "carta", "trevo", "dado", "diamante", "pimenta", "martelo", "presas", "calice", "bota", "dicionario"];

  /* PODER DE CADA CHEFÃO (24/12, pedido do quito): uma regra só dele, que vale a luta inteira. Vai em game.m.po (o id do chefão). Os textos ficam no js/masmorra-mesa.js (PODER_TXT).
     28/12 (o quito achou vários parecidos): 9 trocaram de poder, e os 6 chefões novos já vieram cada um com o seu.
     hp = multiplica a vida dele, pra luta durar o mesmo que as outras (acertado por simulação); quem tira uma carta por pessoa tem menos vida em sala grande, onde cada um joga só 2. O resto é o que muda:
     pedra = a carta mais forte da mesa não bate · casca = COMUM não bate · pede = sorteia uma raridade por rodada (px): ela dobra o golpe
     bebe = a carta mais fraca de cada um (com 2 ou mais) não bate e vira vida pra ele · solo = quanto valem as cartas fora do combo · olho = a carta mais forte bate em dobro
     poucas = com menos cartas que m.mi, o golpe cai pela metade · troca = COMUM é a mais forte e ULTRA a mais fraca · carvao = quem só jogar COMUM perde 1 vida
     tres = 3 raridades diferentes na mesa fazem o golpe bater TRES a mais, e uma só corta pela metade · agarra = quem apanhar da mira joga 2 cartas a menos na rodada seguinte (m.ag) · renasce = volta com essa parte da vida, até 2 vezes, se o golpe final for menor que uma trinca
     fome = repetir o combo da rodada anterior (m.ul) corta o golpe pela metade · ferrao = quanto da vida dele volta por pessoa que ele acerta (conta até 2)
     teto = o golpe da rodada tira no máximo essa parte da vida dele · ritmo = dorme nas rodadas ímpares (não ataca) e nas pares ataca todo mundo · duelo = encara uma pessoa por rodada (m.du), e as cartas dela batem em dobro
     gruda = quem ele acerta continua na mira na rodada seguinte · par = número par de cartas na mesa bate mais, ímpar bate metade · tesouro = quem derruba em até essas rodadas leva um item, cada um o seu (m.te)
     coro = resposta repetida por outra pessoa bate CORO vezes · astros = rodada ímpar (sol): o combo vale SOL vezes; rodada par (lua): as cartas de fora valem LUA vezes · vira = de costas o golpe cai pela metade; uma ÉPICA ou melhor faz ele virar (m.vi), e daí em diante bate mais
     marca = o que a resposta precisa ter pra ganhar a MARCA (o celular de quem jogou confere, bitsDe), e x = [quanto bate com a marca, quanto bate sem]. m.pi = a pista da rodada: a letra ou o tamanho, que o líder tira da lista da pergunta
       rapido = jogada nos primeiros RAPIDO segundos · longa = tem m.pi letras ou mais · inicial = começa com a letra m.pi · semletra = tem a letra m.pi · desce = mais fraca que a anterior da mesma pessoa · eco = começa com a mesma letra que a anterior da pessoa
     28/12, os deuses e mais 4 monstros (pedido do quito):
     ordem = a carta que cai na mesa nessa posição é marcada pelo líder (bit 8). Com vale, ela bate essas vezes (Zeus: a 3ª); com gorro, todas as cartas de quem jogou ela batem isso (Saci: a 1ª)
     mare = cada rodada tem esses segundos a menos que a anterior · alma = a melhor carta da rodada passada volta pra mesa (m.az, carta "ka") · volta = essa parte do golpe anterior (m.ud) bate de novo · engana = no meio da rodada a pergunta vira outra (m.q[1], cartas "q<posição>")
     fecha = essa parte do golpe volta como vida, a não ser que alguém jogue ÉPICA ou melhor · aposta = a meta de dano da rodada, em parte da vida dele (m.mt): bateu, golpe em dobro; não bateu, metade
       alterna = mesma raridade que a carta anterior da pessoa · encara = mandada com o olho dele aberto (olhoAberto)
     28/12, os 6 gregos e o Tifão: corre + seg = a rodada começa com só seg segundos, e cada carta que cai na mesa dá corre segundos pra sala toda (quem soma no m.t é o líder) · profecia = a pergunta da rodada seguinte já aparece (m.q[1])
     vinga = as cartas de quem ele acertou na rodada passada (m.vg) batem isso · arvore = uma carta a mais na mesa ("kg"), que sobe uma raridade a cada rodada · sg = a rodada dura um tempo sorteado entre os dois (m.sg), e ninguém vê o relógio
     segura = o golpe da rodada ímpar fica guardado (m.gd) e cai junto com o da par, multiplicado por isso · imita = a cada rodada o m.po vira o de outro monstro da IMITA (m.im = 1: é o Tifão)
     28/12, os 8 da 3ª leva (nórdicos e egípcios): menos = cada um joga essas cartas a menos, e forte = toda carta bate essas vezes (Odin) · impar = [quanto bate a carta que cai na mesa em posição ímpar, quanto bate a par] (Hela; o líder marca a ímpar com o bit 8)
     mao = só o combo bate, e vezes isso; sem combo, só a carta mais forte (Tyr) · falta = cada ❤ que faltava pra pessoa quando a rodada começou (m.fa) deixa as cartas dela essa parte mais fortes (Osíris) · caos = toda carta sobe ou desce uma raridade (Seth; sai da resposta e da rodada, igual em todo celular)
       cauda = começa com a última letra da resposta anterior da pessoa (Jormungandr) · zenite = jogada com o sol no alto, no meio da rodada (Rá) · nova = começa com uma letra que a pessoa ainda não usou nesta luta (Thoth)
     28/12, os 9 da 4ª leva (japoneses e indianos): espelha = a carta mais forte ganha uma cópia na mesa ("ke", na cheia) (Amaterasu) · corta = cada combo corta uma cabeça da serpente, e TRINCA ou melhor corta duas (m.cb, até CABECAS); cada uma cortada deixa os golpes essa parte mais fortes (Susanoo)
     fases = cada carta que cai na mesa bate essa parte mais que a anterior, até FASES passos; quem marca o lugar é o líder, na junta, do bit 16 pra cima (Tsukuyomi) · casal = rodada ímpar: 1 carta a mais pra cada um; rodada par: 1 a menos (Izanagi e Izanami)
     duas = duas perguntas ao mesmo tempo, m.q[0] e m.q[1] (Brahma) · queima = COMUM não bate, mas cada uma na mesa deixa o golpe essa parte mais forte (Shiva)
       batida = jogada até BATIDA segundos depois da última carta que caiu na mesa, de qualquer pessoa (Raijin; c.mesa = quando ela caiu)
     28/12, os 4 monstros da 5ª leva: mergulha = TRINCA ou melhor faz ele mergulhar (m.mg), e na rodada seguinte COMUM e RARA batem só essa parte (monstro do lago Ness)
     grita = nessa altura da rodada ele grita, e quem ainda não jogou carta entra na mira também (m.gt = já gritou; quem faz é o líder, GRITO_FOLGA ms depois, pra dar tempo de chegar a carta de quem jogou em cima da hora) (Banshee, em grupo)
     28/12, o Fenrir sozinho: nos = a fita que prende ele tem 6 fios, um por raridade: cada raridade que cai na mesa pela 1ª vez na luta amarra um (m.no, um bit pra cada; o líder junta no fim da rodada), e cada fio amarrado deixa os golpes seguintes essa parte mais fortes
     tela = só muda o que se vê (some a raridade, a pergunta ou o que a pessoa digita; enigma = a pergunta chega em símbolos e vai se revelando; erro = cada resposta errada tira ASSOBIO segundos de quem errou; hora = some o relógio; vento = quem para de digitar perde as letras; dica = cada resposta errada mostra uma letra de uma resposta boa; silencio = não se sabe em quem ele mirou; espelho = a pergunta ao contrário; grito = a pergunta com as letras embaralhadas, que vão voltando pro lugar) */
  const PODER = {
    medusa: { hp: 0.68, pedra: 1 }, minotauro: { hp: 1.1, duelo: 1 }, ness: { hp: 1.15, marca: "rapido", x: [2, 1] }, krampus: { hp: 1, carvao: 1 }, ciclope: { hp: 1.2, olho: 1 }, centimano: { hp: 1, poucas: 1 },
    kitsune: { hp: 1, tela: "raridade" }, kappa: { hp: 1.65, pede: 1 }, hidra: { hp: 0.65, teto: 1 / 3 }, cerbero: { hp: 1, ritmo: 1 }, tengu: { hp: 0.85, marca: "desce", x: [0, 1] }, mapinguari: { hp: 0.82, casca: 1 },
    pegrande: { hp: 1.3, marca: "longa", x: [2, 0.5] }, chupacabra: { hp: 0.93, bebe: 1 }, mula: { hp: 0.93, tela: "pergunta" }, boitata: { hp: 0.8, tela: "digita" }, cuca: { hp: 1.4, troca: 1 }, corposeco: { hp: 0.68, marca: "semletra", x: [0, 1] }, esfinge: { hp: 0.9, tela: "enigma" },
    quimera: { hp: 1.35, tres: 1 }, kraken: { hp: 0.92, agarra: 2 }, fenix: { hp: 0.75, renasce: 0.25 }, golem: { hp: 1.25, marca: "inicial", x: [3, 1] }, wendigo: { hp: 0.92, fome: 1 }, manticora: { hp: 0.98, gruda: 1 },
    anubis: { hp: 1.1, par: 1 }, fafnir: { hp: 1, tesouro: 3 }, iara: { hp: 1.15, coro: 1 }, curupira: { hp: 0.85, tela: "erro" }, quetzal: { hp: 1.4, astros: 1 }, babayaga: { hp: 1.35, vira: 1 },
    zeus: { hp: 1.25, ordem: 3, vale: 3 }, poseidon: { hp: 0.9, mare: 2 }, hades: { hp: 1.3, alma: 1 }, atena: { hp: 0.85, marca: "alterna", x: [0, 1] }, thor: { hp: 1.2, volta: 0.3 }, loki: { hp: 0.95, engana: 1 },
    saci: { hp: 1.2, ordem: 1, gorro: 1.5 }, lobisomem: { hp: 1, fecha: 0.4 }, basilisco: { hp: 0.85, marca: "encara", x: [0, 1] }, oni: { hp: 1.35, aposta: 0.2 },
    hermes: { hp: 1, corre: 2, seg: 12 }, apolo: { hp: 1.1, profecia: 1 }, ares: { hp: 1.15, vinga: 2 }, gaia: { hp: 1.3, arvore: 1 }, cronos: { hp: 0.9, tela: "hora", sg: [11, 30] }, atlas: { hp: 0.85, segura: 1.3 }, tifao: { hp: 1, imita: 1 },
    odin: { hp: 0.95, menos: 1, forte: 2 }, hela: { hp: 1, impar: [2, 0.5] }, tyr: { hp: 0.82, mao: 1.5 }, jorm: { hp: 1.05, marca: "cauda", x: [3, 1] }, ra: { hp: 1, marca: "zenite", x: [2, 1] }, osiris: { hp: 0.82, falta: 0.25 }, seth: { hp: 0.78, caos: 1 }, thoth: { hp: 1.1, marca: "nova", x: [2, 1] },
    amaterasu: { hp: 1.25, espelha: 1 }, susanoo: { hp: 1.02, corta: 0.1 }, tsukuyomi: { hp: 1.2, fases: 0.2 }, raijin: { hp: 1.3, marca: "batida", x: [2, 1] }, fujin: { hp: 0.76, tela: "vento" }, izanagi: { hp: 0.8, casal: 1 }, brahma: { hp: 0.96, duas: 1 }, shiva: { hp: 0.95, queima: 0.25 }, ganesha: { hp: 0.9, tela: "dica" },
    silbon: { hp: 1, tela: "silencio" }, loira: { hp: 0.9, tela: "espelho" }, lagoness: { hp: 0.96, mergulha: 0.5 }, banshee: { hp: 1, grita: 0.5 }, fenrir: { hp: 1.28, nos: 0.15 } };
  /* A SEGUNDA FASE DOS DEUSES (28/12, pedido do quito: "na metade da vida, o deus fica furioso, muda o visual e troca de poder"). Quando a vida passa da metade (IRA_EM), a rodada termina com a virada (m.h.vr, IRA_MS a mais na tela)
     e daí em diante m.f2 = a rodada em que ela começou, e m.po vira "<id>2", que é o poder daqui. Na primeira fase ele não cai: o golpe que passaria do ponto deixa ele com IRA_SEGURA da vida, senão quem bate forte nem via a segunda.
     O amuleto da roleta segura os dois poderes: aí ele só muda o visual. O visual de cada um: masmorra-ira.js. O que é novo aqui:
     par -1 = agora é o ímpar que bate mais (Anúbis) · astros 2 = sol e lua ao mesmo tempo: combo SOL vezes e carta solta ECLIPSE vezes · todos = mira em todo mundo em toda rodada · fim = a última carta da mesa bate essas vezes (Zeus)
     leva = as primeiras cartas da mesa, essa quantidade, a onda leva e não batem (Poseidon) · alma 3 = voltam as 3 melhores da rodada passada (Hades) · digno = [quanto bate o golpe com TRINCA ou melhor, quanto bate o resto] (Thor)
     veta = a raridade sorteada (px) não bate (Gaia) · iguais = toda carta vale isso, seja qual for a raridade (Hela) · uma = só a mais forte de cada raridade bate, essas vezes (Tyr) · fome com mais de 1 = combo diferente do da rodada anterior bate isso (Susanoo)
     mingua = a 1ª carta da mesa bate mais, e cada uma depois bate essa parte menos, até FASES (Tsukuyomi) · devolve = cada golpe defendido tira essa parte da vida dele (Raijin) · mata = a carta mais fraca da mesa não bate (Izanagi e Izanami)
     cria = ele põe essas cartas na mesa, de raridade sorteada, quando a rodada começa (Brahma) · imita = vira outro monstro a cada rodada, que nem o Tifão (Loki) · vezes = quantas vezes ele renasce (Osíris)
       rima = termina com a mesma letra da resposta anterior da pessoa · sobe = mais forte que a anterior da pessoa · tarde = nos últimos TARDE segundos da rodada · unica = sem nenhuma letra repetida · embalo = até EMBALO segundos depois da anterior da própria pessoa */
  const IRA_EM = 0.5, IRA_SEGURA = 0.4, IRA_MS = 4200, ECLIPSE = 2, TARDE = 8, EMBALO = 6;
  const IRA = {
    anubis: { par: -1 }, quetzal: { astros: 2, todos: 1 }, zeus: { fim: 4 }, poseidon: { leva: 2, forte: 1.3 }, hades: { alma: 3, casca: 1 }, atena: { pedra: 1, forte: 1.3 }, thor: { digno: [2, 0.8] }, loki: { imita: 1 },
    hermes: { seg: 16, forte: 1.6 }, apolo: { marca: "rima", x: [2.5, 1] }, ares: { marca: "sobe", x: [2, 1] }, gaia: { veta: 1, forte: 1.5 }, cronos: { marca: "tarde", x: [2.5, 1] }, atlas: { aposta: 0.15 },
    odin: { olho: 3, casca: 1 }, hela: { iguais: 40 }, tyr: { uma: 2.5 }, jorm: { mare: 2, forte: 1.5 }, ra: { marca: "encara", x: [2, 1] }, osiris: { renasce: 0.15, vezes: 1 }, seth: { tela: "raridade" }, thoth: { marca: "unica", x: [2, 1] },
    amaterasu: { tela: "pergunta", espelha: 1 }, susanoo: { fome: 1.5 }, tsukuyomi: { mingua: 0.2 }, raijin: { todos: 1, devolve: 0.06 }, fujin: { tela: "grito" }, izanagi: { mata: 1, espelha: 1 }, brahma: { cria: 2, todos: 1 }, shiva: { tres: 2 }, ganesha: { marca: "embalo", x: [2, 1] } };
  Object.keys(IRA).forEach(id => { PODER[id + "2"] = { hp: 1, ...IRA[id] }; });
  // de quem o Tifão pode copiar o poder: só os que cabem inteiros numa rodada
  const IMITA = ["medusa", "ciclope", "centimano", "mapinguari", "pegrande", "golem", "corposeco", "quimera", "kappa", "ness", "tengu", "kitsune", "mula", "boitata", "curupira"];
  // OS DEUSES (28/12, pedido do quito): a cada DEUS_CADA andares o chefão é sempre um deles, com DEUS_VIDA vezes a vida de um chefão normal; nos outros andares, nunca (quem escolhe é a mesaSorteiaChefe, no js/masmorra-mesa.js). m.de = é um deus que está na luta
  const DEUSES = ["anubis", "quetzal", "zeus", "poseidon", "hades", "atena", "thor", "loki", "hermes", "apolo", "ares", "gaia", "cronos", "atlas", "odin", "hela", "tyr", "jorm", "ra", "osiris", "seth", "thoth", "amaterasu", "susanoo", "tsukuyomi", "raijin", "fujin", "izanagi", "brahma", "shiva", "ganesha"], DEUS_CADA = 5, DEUS_VIDA = 1.5;
  // sozinho não tem com quem duelar, cantar junto nem disputar o gorro, no Hermes ninguém te dá tempo, e a mira do Silbón e a da Banshee são sempre em você: estes têm outro poder (m.so)
  const PODER_SO = { silbon: { hp: 0.95, tela: "hora" }, banshee: { hp: 0.9, tela: "grito" }, hermes: { hp: 0.95, corre: 3, seg: 15 }, minotauro: { hp: 0.95, solo: 0.5 }, manticora: { hp: 0.9, ferrao: 0.08 }, iara: { hp: 1, marca: "eco", x: [2, 1] }, saci: { hp: 1.35, ordem: 1, vale: 3 },
    poseidon2: { hp: 1, leva: 1, forte: 1.3 }, raijin2: { hp: 1, devolve: 0.1 } };
  const RAPIDO = 8, CORO = 3, SOL = 1.5, LUA = 3, PAR = 1.5, VIRA = 1.5, ASSOBIO = 3, LONGA = 8, OLHO = 7, OLHO_ABRE = 4.6, olhoAberto = seg => seg > 0 && seg % OLHO >= OLHO_ABRE, ZENITE = [0.4, 0.65], BATIDA = 5, FASES = 5, CABECAS = 8, GRITO_FOLGA = 700;   // ZENITE = de que parte da rodada até que parte o sol do Rá fica no alto · o olho do Basilisco: a cada OLHO segundos ele abre no segundo OLHO_ABRE e fecha no fim da volta · LONGA = quantas letras tem uma palavra comprida, pro item dicionário
  const TROCADO = [40, 32, 25, 20, 15, 10], TRES = 1.5, NADA = {}, nada = () => 0;   // na Cuca: o dano de COMUM a ULTRA
  const fiosDe = m => { let n = 0; for (let b = m.no | 0; b; b >>= 1) n += b & 1; return n; };   // quantos fios da fita do Fenrir já estão amarrados
  const poder = m => (m && ((m.so && PODER_SO[m.po]) || PODER[m.po])) || NADA;
  const furiaDe = m => FURIA + FLAUTA * nivel(m, "flauta"), dorme = m => !!poder(m).ritmo && m.rd % 2 === 1,
    // segundos da rodada: do andar CALMA em diante, 1 a menos por andar, até SEG_MIN
    SEG_MIN = 12, SEG_MARE = 11, segDe = m => poder(m).sg && m.sg ? m.sg : poder(m).seg || Math.max(poder(m).mare ? SEG_MARE : SEG_MIN, LUTA_MS / 1000 - Math.max(0, (m.a || 1) - CALMA) - (poder(m).mare | 0) * ((m.rd || 1) - (m.f2 || 1))), lutaMs = m => (segDe(m) + TEMPO * nivel(m, "tempo")) * 1000;
  const tarde = (m, seg) => seg >= lutaMs(m) / 1000 - TARDE, zenite = (m, seg) => { const f = seg * 1000 / lutaMs(m); return f >= ZENITE[0] && f < ZENITE[1]; }, faltas = (P, v, vm) => P.falta ? Object.fromEntries(Object.keys(v || {}).map(u => [u, Math.max(0, (vm | 0) - (v[u] | 0))])) : null;
  const sorteiaPx = (P, rnd) => P.pede ? 1 + Math.floor(rnd() * 3) : P.veta ? Math.floor(rnd() * 3) : null;   // nunca uma rara demais
  const pistaDe = (P, id, ctx) => (P.marca && ctx.pista && ctx.pista(id, P.marca)) || 0;
  const sorteiaSg = (P, rnd) => P.sg ? P.sg[0] + Math.floor(rnd() * (P.sg[1] - P.sg[0] + 1)) : 0;   // quanto dura a rodada do Cronos
  const imitado = (ja, rnd) => { const L = IMITA.filter(x => x !== ja); return L[Math.floor(rnd() * L.length)]; };
  const encara = (m, vivos, rnd) => { const L = vivos.filter(u => u !== m.du), X = L.length ? L : vivos; return poder(m).duelo && X.length ? X[Math.floor(rnd() * X.length)] : ""; };   // nunca a mesma pessoa duas rodadas seguidas
  const minimo = n => Math.ceil(n * cota(n) / 2);
  const cotaDe = (m, u) => Math.max(1, (m.n || 2) - (poder(m).menos | 0) + (poder(m).casal ? (m.rd % 2 ? 1 : -1) : 0) - ((m.ag || {})[u] === m.rd ? poder(m).agarra | 0 : 0)) + item(m, u, "carta");

  // o TREVO e o DADO; na Cuca não valem, porque lá a COMUM é a mais forte. O dado sai da resposta (k) e da rodada, então dá o mesmo em todo celular
  const dado = (m, k) => { let h = m.a * 7919 + m.rd * 104729; for (const c of String(k)) h = Math.imul(h ^ c.charCodeAt(0), 2654435761) >>> 0; return h; }, cai = (m, k) => (dado(m, k) >>> 7) % 3;
  const sobe = (m, u, t, k) => { if (poder(m).troca) return t; if (t === 0 && item(m, u, "trevo")) t = 1; if (t < 5 && cai(m, k) < item(m, u, "dado")) t++; return poder(m).caos ? Math.max(0, Math.min(5, t + ((dado(m, k) >>> 13) & 1 ? 1 : -1))) : t; };
  const frio = m => m.rd <= nivel(m, "gelo");
  /* A MARCA da carta: o celular de quem jogou confere e manda junto (live/ID/c.h.m = { k<posição>: bits }), e ela vira o 4º campo da carta na mesa. 1 = cumpriu o que o poder pede, 2 = a primeira da pessoa na rodada (BOTA), 4 = palavra comprida (DICIONÁRIO). O 8 é do líder, na junta: a carta caiu na posição que o poder marca (ordem)
     c = { s: a resposta só com letras, sem acento; t: a raridade; seg: segundos desde o começo da rodada; ult: { s, t } da carta anterior da pessoa, se teve; ini: as primeiras letras que ela já usou nesta luta } */
  const MARCAS = { rapido: (m, c) => c.seg <= RAPIDO, longa: (m, c) => m.pi > 0 && c.s.length >= m.pi, inicial: (m, c) => !!m.pi && c.s[0] === m.pi, semletra: (m, c) => !!m.pi && c.s.includes(m.pi), desce: (m, c) => !!c.ult && c.t < c.ult.t, eco: (m, c) => !!c.ult && c.s[0] === c.ult.s[0], alterna: (m, c) => !!c.ult && c.t === c.ult.t, encara: (m, c) => olhoAberto(c.seg), cauda: (m, c) => !!c.ult && !!c.ult.s && c.s[0] === c.ult.s.slice(-1), zenite: (m, c) => zenite(m, c.seg), nova: (m, c) => !(c.ini || "").includes(c.s[0]), batida: (m, c) => c.mesa != null && c.seg - c.mesa <= BATIDA,
    rima: (m, c) => !!c.ult && !!c.ult.s && c.s.slice(-1) === c.ult.s.slice(-1), sobe: (m, c) => !!c.ult && c.t > c.ult.t, tarde: (m, c) => tarde(m, c.seg), unica: (m, c) => { const L = c.s.replace(/[^a-z0-9]/g, ""); return L.length > 0 && new Set(L).size === L.length; }, embalo: (m, c) => !!c.ult && c.ult.seg != null && c.seg - c.ult.seg <= EMBALO };
  const bitsDe = (m, c) => ((MARCAS[poder(m).marca] || nada)(m, c) ? 1 : 0) + (c.ult ? 0 : 2) + (c.s.length >= LONGA ? 4 : 0), tem = (x, b) => ((x && x[3]) & b) > 0;

  // o combo que mais tira vida, e o resto bate sozinho. val(k) = dano da carta k. Devolve { i, c: cartas do combo, s: as que sobram, b: soma do combo, dc, di, d }
  function melhorMao(g, val, soMao) {   // soMao = as que sobram não batem (Tyr): aí vale o combo que soma mais sozinho
    const ks = Object.keys(g || {}); if (!ks.length) return null; val = val || (k => VALOR[g[k][0]]);
    const por = [[], [], [], [], [], []]; ks.forEach(k => { if (por[g[k][0]]) por[g[k][0]].push(k); }); por.forEach(L => L.sort((a, b) => val(b) - val(a)));
    let m = { i: 0, c: [], b: 0, g: 0 }; const tenta = (i, c) => { const b = c.reduce((s, k) => s + val(k), 0), ganho = b * (MAOS[i].x - (soMao ? 0 : 1)); if (ganho > m.g || (ganho === m.g && i > m.i)) m = { i, c, b, g: ganho }; };
    const T = [0, 1, 2, 3, 4, 5], p = (t, n) => por[t].slice(0, n);
    T.forEach(t => { const n = por[t].length; if (n >= 2) tenta(1, p(t, 2)); if (n >= 3) tenta(3, p(t, 3)); if (n >= 4) tenta(6, p(t, 4)); if (n >= 5) tenta(7, p(t, 5));
      T.forEach(u => { if (u === t || por[u].length < 2) return; if (n >= 2 && t > u) tenta(2, p(t, 2).concat(p(u, 2))); if (n >= 3) tenta(5, p(t, 3).concat(p(u, 2))); });
      const seq = T.filter(u => u !== t); if (seq.every(u => por[u].length)) tenta(4, seq.reverse().map(u => por[u][0])); });   // sequência: 5 raridades diferentes
    const alto = por[4].concat(por[5]).sort((a, b) => val(b) - val(a)); if (alto.length >= 5) tenta(8, alto.slice(0, 5));   // royal: só lendária e ultra
    const s = ks.filter(k => !m.c.includes(k)).sort((a, b) => val(b) - val(a)), dc = Math.round(m.b * MAOS[m.i].x), di = s.reduce((x, k) => x + val(k), 0);
    return { i: m.i, c: m.c, s, b: m.b, dc, di, d: dc + di };
  }
  // cartas = [{ u, a, rd, l, z }]. Resposta repetida bate uma vez só, com quem o líder viu primeiro, e os outros entram na lista da carta; ninguém passa da cota
  function junta(g, cartas, m) {
    const r = { ...(g || {}) }, n = {}, od = poder(m).ordem | 0, im = poder(m).impar, fa = poder(m).fases || poder(m).mingua, fi = poder(m).fim, le = poder(m).leva | 0, naMesa = () => Object.values(r).filter(x => x[1] !== "@").length; Object.values(r).forEach(x => [x[1], ...(x[2] || [])].forEach(u => { n[u] = (n[u] || 0) + 1; }));
    (cartas || []).forEach(h => { if (!h || h.a !== m.a || h.rd !== m.rd) return; Object.entries(h.l || {}).forEach(([k, t]) => { if (!VALOR[t] || (r[k] && deu(r[k], h.u)) || (n[h.u] || 0) >= cotaDe(m, h.u)) return;
      r[k] = r[k] ? [r[k][0], r[k][1], [...(r[k][2] || []), h.u], r[k][3] | 0] : [sobe(m, h.u, t, k), h.u, 0, (((h.m || {})[k] | 0) & 7) | ((od || im || le) && (n0 => im ? n0 % 2 === 0 : le ? n0 < le : n0 === od - 1)(naMesa()) ? 8 : 0) | (fi ? naMesa() << 4 : fa ? Math.min(FASES, naMesa()) << 4 : 0)]; n[h.u] = (n[h.u] || 0) + 1; }); });
    return r;
  }
  const valorDe = (m, g) => k => Math.round(((poder(m).iguais || (poder(m).troca ? TROCADO : VALOR)[g[k][0]]) * (g[k][0] > 2 ? 1 + item(m, g[k][1], "diamante") : 1) + PIMENTA * item(m, g[k][1], "pimenta")) * (1 + (FORCA - 1) * item(m, g[k][1], "forca")) * (tem(g[k], 2) ? 1 + BOTA * item(m, g[k][1], "bota") : 1) * (tem(g[k], 4) ? 1 + DICIO * item(m, g[k][1], "dicionario") : 1));
  // o ESPELHO da Amaterasu: a mesa com a cópia da carta mais forte. Nos outros chefões, é a mesa de sempre
  const comEspelho = (m, g) => { const t = poder(m).espelha ? Math.max(-1, ...Object.keys(g || {}).filter(k => k !== "ke").map(k => g[k][0])) : -1; return t < 0 ? g : { ...g, ke: [t, "@"] }; };
  // a mão da mesa já com o poder do chefão. A mais: fo = cartas que não batem, dn = { carta: dano dela sozinha }, mu = quanto multiplica o golpe todo, cu = vida que ele recupera
  function bate(m, g) {
    g = comEspelho(m, g); const ks = Object.keys(g || {}); if (!ks.length) return null;
    const P = poder(m), base = valorDe(m, g), ord = ks.slice().sort((a, b) => base(b) - base(a) || (a < b ? -1 : 1)), fo = [];   // desempate pelo nome: todo celular chega no mesmo
    if (P.pedra && ks.length > 2) fo.push(ord[0]);
    if (P.casca || P.queima) ks.forEach(k => { if (g[k][0] === 0) fo.push(k); });
    if (P.veta) ks.forEach(k => { if (g[k][0] === m.px) fo.push(k); });
    if (P.leva) ks.forEach(k => { if (tem(g[k], 8)) fo.push(k); });
    if (P.uma) ord.forEach((k, i) => { if (ord.findIndex(z => g[z][0] === g[k][0]) !== i) fo.push(k); });
    if (P.mata && ks.length > 2) fo.push(ord.filter(k => k !== "ke").pop());
    if (P.marca && !P.x[0]) ks.forEach(k => { if (tem(g[k], 1)) fo.push(k); });
    if (P.bebe) { const de = {}; ord.forEach(k => (de[g[k][1]] = de[g[k][1]] || []).push(k)); Object.values(de).forEach(L => { if (L.length > 1) fo.push(L[L.length - 1]); }); }
    const dono = P.gorro ? (Object.values(g).find(x => tem(x, 8)) || [])[1] : 0;   // quem pegou o gorro do Saci
    const lugar = k => (g[k][3] | 0) >> 4, ultima = P.fim ? ks.filter(k => g[k][1] !== "@").sort((a, b) => lugar(b) - lugar(a) || (a < b ? -1 : 1))[0] : "";   // a última carta que caiu na mesa (Zeus furioso)
    const vez = k => (k === ultima ? P.fim : 1) * (P.mingua && g[k][1] !== "@" ? 1 + P.mingua * (FASES - lugar(k)) : 1) * (P.uma || 1) * (P.mergulha && m.mg && g[k][0] < 2 ? P.mergulha : 1) * (P.fases ? 1 + P.fases * ((g[k][3] | 0) >> 4) : 1) * (P.vale && tem(g[k], 8) ? P.vale : 1) * (P.forte || 1) * (P.impar && g[k][1] !== "@" ? P.impar[tem(g[k], 8) ? 0 : 1] : 1) * (P.falta ? 1 + P.falta * ((m.fa || {})[g[k][1]] | 0) : 1) * (dono && deu(g[k], dono) ? P.gorro : 1) * (P.olho && k === ord[0] ? Math.max(2, P.olho) : 1) * (P.marca && P.x[0] ? P.x[tem(g[k], 1) ? 0 : 1] : 1) * (P.duelo && m.du && deu(g[k], m.du) ? 2 : 1) * (P.vinga && (m.vg || []).some(u => deu(g[k], u)) ? P.vinga : 1) * (P.coro && (g[k][2] || []).length ? CORO : 1), val = k => Math.round(base(k) * vez(k)), b = Object.fromEntries(ks.filter(k => !fo.includes(k)).map(k => [k, g[k]]));
    let h = melhorMao(b, val, P.mao) || { i: 0, c: [], s: [], b: 0, dc: 0, di: 0, d: 0 }, cm = "";
    // o CAMALEÃO: a carta solta mais fraca imita a raridade de outra da mesa, se isso fizer um golpe melhor
    if (h.s.length && Object.keys(b).length > 1 && nivel(m, "camaleao")) { const k = h.s[h.s.length - 1]; new Set(Object.values(b).map(x => x[0])).forEach(t => { const y = t !== b[k][0] && melhorMao({ ...b, [k]: [t, b[k][1]] }, val, P.mao); if (y && y.d > h.d) { h = y; cm = k; } }); }
    const junto = P.astros === 2, lua = P.astros === 1 && m.rd % 2 === 0, x = (MAOS[h.i].x + (h.i > 0 ? COROA * Math.max(...ks.map(k => item(m, g[k][1], "coroa"))) : 0)) * (P.astros && !lua && h.i > 0 ? SOL : 1) * (P.mao && h.i > 0 ? P.mao : 1), solo = k => Math.round(val(k) * (h.i > 0 && P.solo ? P.solo : 1) * (lua ? LUA : junto ? ECLIPSE : 1) * (1 + item(m, g[k][1], "martelo")));
    // o ÍMÃ puxa a carta solta mais forte pra dentro do combo
    if (h.i > 0 && h.s.length && nivel(m, "ima")) { h.c = h.c.concat(h.s[0]); h.b += val(h.s[0]); h.s = h.s.slice(1); }
    if (P.mao) { const f = h.i > 0 ? h.s : h.s.slice(1); fo.push(...f); h.s = h.s.filter(k => !f.includes(k)); }   // TYR: carta solta não bate
    const cores = new Set(ks.map(k => g[k][0])).size, ra = ks.some(k => item(m, g[k][1], "raio") >= m.rd) ? 2 : 1, ta = 1 + TAMBOR * nivel(m, "tambor") * (m.rd - 1), eq = m.eq || [], tb = eq.length > 1 && eq.every(u => quantas(g, u)) ? 1 + TROMBETA * nivel(m, "trombeta") : 1, pz = cores > 2 ? 1 + PRISMA * nivel(m, "prisma") : 1, si = nivel(m, "sino") && m.rd % SINO === 0 ? 2 : 1, vi = P.vira && (m.vi || ks.some(k => g[k][0] > 1)) ? 1 : 0, ca = cansaco(m); let mu = ca * ra * ta * tb * pz * si * (P.corta ? 1 + P.corta * (m.cb | 0) : P.nos ? 1 + P.nos * fiosDe(m) : P.queima ? 1 + P.queima * fo.length : P.pede && ks.some(k => g[k][0] === m.px) ? 2 : P.poucas && ks.length < (m.mi || 0) ? 0.5 : P.tres ? (cores > 2 ? Math.max(TRES, P.tres) : cores < 2 ? 0.5 : 1) : P.digno ? P.digno[h.i > 2 ? 0 : 1] : P.par ? ((ks.length % 2 > 0) === P.par > 0 ? 0.5 : PAR) : P.vira ? (vi ? VIRA : 0.5) : P.fome && h.i > 0 && h.i === m.ul ? 0.5 : P.fome > 1 && h.i > 0 ? P.fome : 1); const dc = Math.round(h.b * x), di = h.s.reduce((x, k) => x + solo(k), 0), ap = P.aposta && m.mt ? ((dc + di) * mu >= m.mt ? 1 : -1) : 0; if (ap) mu *= ap > 0 ? 2 : 0.5;   // a APOSTA do Oni
    return { ...h, uk: ultima || "", x, dc, di, d: Math.round((dc + di) * mu), fo, mu, ca, ra, ta, tb, pz, si, cm, vi, ap, dn: Object.fromEntries(h.c.map(k => [k, val(k)]).concat(h.s.map(k => [k, solo(k)]))), cu: P.bebe ? fo.reduce((x, k) => x + base(k), 0) : 0 };
  }
  const venenoDe = (m, naSala) => Math.round(m.hp * VENENO * Math.max(0, ...naSala.map(u => item(m, u, "veneno"))));
  const dragaoDe = m => nivel(m, "dragao") ? (DRAGAO + DRAGAO_MAIS * Math.max(0, m.a - (m.dr || 0) - 1)) * Math.max(1, (m.eq || []).length) : 0;
  const mesa0 = m => { const n = nivel(m, "coringa"); return n ? { kj: [n, "@"] } : {}; };   // o CORINGA: a carta que já está na mesa quando a rodada começa. "@" = não é de ninguém
  const deNinguem = L => Object.fromEntries(L.map((t, i) => ["k" + "abc"[i], [t, "@"]]));   // cartas que aparecem na mesa sem dono: "ka", "kb" e "kc"
  const almaDe = m => poder(m).alma ? deNinguem((Array.isArray(m.az) ? m.az : m.az >= 0 ? [m.az] : []).slice(0, poder(m).alma)) : {};   // a ALMA do Hades: a melhor carta da rodada passada (furioso, as 3 melhores)
  const criaDe = (m, rnd) => poder(m).cria ? deNinguem(Array.from({ length: poder(m).cria }, () => 1 + Math.floor(rnd() * 3))) : {};   // o que o BRAHMA cria: RARA, ÉPICA ou MÍTICA
  const arvoreDe = m => poder(m).arvore ? { kg: [Math.min(5, m.rd - 1), "@"] } : {};   // a ÁRVORE da Gaia: nasce COMUM e sobe uma raridade por rodada
  const quantas = (g, u) => Object.values(g || {}).filter(x => deu(x, u)).length;
  const vivo = (m, u) => !!m.inf || ((m.v || {})[u] || 0) > 0;

  // as perguntas da rodada: uma, ou duas no Brahma (as duas valem juntas), no Loki (a segunda entra no meio) e no Apolo (a segunda é a da rodada que vem)
  const perguntas = (P, id, us, ctx, m) => { if (!P.engana && !P.profecia && !P.duas) return [id]; const b = ctx.sorteiaPergunta(us, m); us.push(b); return [id, b]; };
  // ctx = { vivos (uids na sala), jogadores, vidas, inf, sorteiaPergunta(usados) → id, sorteiaChefe(usados, andar) → { bx, id? }, salaDoAndar }
  function novoAndar(m, agora, ctx) {
    const a = m ? m.a + 1 : 1, inf = m ? !!m.inf : !!ctx.inf, us = m ? [...(m.us || [])] : [], n = (ctx.vivos || []).length;
    const v = m ? { ...(m.v || {}) } : (inf ? {} : Object.fromEntries((ctx.jogadores || ctx.vivos || []).map(u => [u, ctx.vidas])));
    let sec = m ? (m.sec | 0) : 0; const s = ctx.salaDoAndar(a, !!sec); if (s.secreta) sec = 1;
    const br = famaDe(m), ch = ctx.sorteiaChefe(us, a) || {}, de = a % DEUS_CADA === 0 && DEUSES.includes(ch.bx) ? 1 : 0, rnd = ctx.rnd || Math.random, am = alguem(m || NADA, "amuleto") ? 1 : 0, so = n <= 1 ? 1 : 0, im = !am && (PODER[ch.bx] || NADA).imita ? 1 : 0, po = im ? imitado("", rnd) : !am && PODER[ch.bx] ? ch.bx : "", P = poder({ po, so }), id = ch.id != null ? ch.id : ctx.sorteiaPergunta(us, { bx: ch.bx, po }), sg = sorteiaSg(P, rnd), hp = Math.max(VIDA_MIN, Math.round(vidaChefe(n, a) * (am ? Math.min(1, poder({ po: ch.bx, so }).hp || 1) : poder({ po: ch.bx, so }).hp || 1) * (de ? DEUS_VIDA : 1) * (P.bebe ? 1 - 1 / cota(n) : 1) * (m && m.pa ? 1 + PACTO : 1) * (1 + FAMA * br) / 10) * 10), eq = (ctx.vivos || []).filter(u => inf || v[u] > 0); us.push("@" + ch.bx, id); const q = perguntas(P, id, us, ctx, { bx: ch.bx });
    let it = m ? m.it || {} : {}; const bo = Math.round(hp * BOMBA * nivel({ it }, "bomba")); if (am) it = Object.fromEntries(Object.entries(it).map(([u, x]) => [u, { ...x, amuleto: Math.max(0, (x.amuleto | 0) - 1) }]));   // o amuleto gasta 1 por chefão
    const alvo = P.ritmo || frio({ rd: 1, it }) ? { al: [], mk: (m && m.mk) || {} } : mira(m && m.mk, eq, rnd, a, false, nivel({ it }, "corrente"));
    return { pk: 1, a, rd: 1, br, so, ar: {}, ...alvo, s: s.sala, f: "luta", t0: agora, t: agora + ENTRA_MS + lutaMs({ a, rd: 1, it, po, so, sg }) + MARGEM_MS, q, de, im, sg, vg: [], gd: 0, cb: 0, mg: 0, gt: 0, no: 0, f2: 0, mt: P.aposta ? Math.round(hp * P.aposta / 10) * 10 : 0, az: -1, ud: 0, n: cota(n), hp, hv: hp - bo, bo, am, bx: ch.bx || "", po, px: sorteiaPx(P, rnd), pi: pistaDe(P, id, ctx), du: encara({ po, so }, eq, rnd), fa: faltas(P, v, m ? m.vm || 0 : ctx.vidas || 0), vi: 0, te: null, mi: minimo(n), re: 0, g: { ...mesa0({ it }), ...arvoreDe({ po, so, rd: 1 }) }, eq, pa: 0, pc: m && m.pa ? 1 : 0, sa: (m && m.sa) || "", dr: m ? m.dr | 0 : 0, v, us, sec, inf, vm: m ? m.vm || 0 : ctx.vidas || 0, it };
  }
  // ATLAS furioso: a meta é o golpe da rodada em que ele virou (sem o que estava guardado), sem passar da parte da vida que o poder marca
  const meta = (m, P) => Math.max(5, Math.round(Math.min(m.hp * P.aposta, ((m.h.dc | 0) + (m.h.di | 0)) * (m.h.mu || 1) || m.hp * 0.05) / 10)) * 10;
  // a roleta sorteia OPCOES itens diferentes (só os que servem pra alguém); a sala vota e o mais votado vale pra todo mundo
  function opcoes(m, naSala, rnd) {
    const L = ITENS.filter(k => !(m.inf && SO_VIDAS.includes(k)) && !(k === "vida" && naSala.every(u => ((m.v || {})[u] || 0) >= m.vm)) && !(k === "armadura" && m.vm >= VIDAS_TETO) && !(k === "elmo" && naSala.every(u => item(m, u, "trevo"))) && !(naSala.length < 2 && SO_GRUPO.includes(k)) && !(k === "corrente" && naSala.length < 3) && !(MAXIMO[k] && naSala.every(u => item(m, u, k) >= MAXIMO[k])));   // com o trevo a COMUM já vira RARA: o elmo não serviria pra nada
    for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L.slice(0, OPCOES);
  }
  // guarda = cópia do que pode mudar quando alguém ganha um item; ganha(E, u, k) põe nela. ganhaUm = pra quem ganhou sozinho: o que não cabe mais vira ❤, escudo, ou nada
  const guarda = m => ({ it: Object.fromEntries(Object.entries(m.it || {}).map(([u, x]) => [u, { ...x }])), v: { ...(m.v || {}) }, vm: m.vm || 0 });
  function ganha(E, u, k) { const x = E.it[u] = E.it[u] || {}; if (k === "vida") E.v[u] = Math.min(E.vm, (E.v[u] || 0) + 1); else if (k === "armadura") { E.v[u] = Math.min(VIDAS_TETO, E.vm + 1, (E.v[u] || 0) + 1); x[k] = (x[k] | 0) + 1; } else x[k] = Math.min(MAXIMO[k] || 1, (x[k] | 0) + 1); }
  function ganhaUm(m, E, u, k) { const cabe = x => x === "vida" ? !m.inf && (E.v[u] || 0) < E.vm : !(m.inf && SO_VIDAS.includes(x)) && ((E.it[u] || {})[x] | 0) < MAXIMO[x], x = [k, "vida", "escudo", "pimenta", "forca"].find(cabe); if (!x) return "nada"; ganha(E, u, x); return x; }
  // votos = { uid: 0, 1 ou 2 }. Empate (ou ninguém votou) = a roleta decide entre os empatados
  function apura(m, votos, naSala, rnd) {
    const n = m.op.map((_, i) => Object.values(votos).filter(x => x === i).length), max = Math.max(...n), E = n.map((x, i) => i).filter(i => n[i] === max), i = E[Math.floor(rnd() * E.length)], k = m.op[i], E2 = guarda(m);
    naSala.forEach(u => ganha(E2, u, k)); if (k === "armadura") E2.vm = Math.min(VIDAS_TETO, m.vm + 1);
    return { ven: i, emp: E.length > 1 ? 1 : 0, vt: votos, ...E2, ...(k === "dragao" ? { dr: m.a } : {}) };
  }
  // SALA SURPRESA: qual aparece e o que ela oferece. null = nenhuma serve agora
  const cheia = (m, u) => ((m.v || {})[u] || 0) >= (m.vm || 0), embaralha = (L, rnd) => { L = L.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
  const pessoais = (m, us) => PESSOAIS.filter(k => !(m.inf && SO_VIDAS.includes(k)) && us.some(u => item(m, u, k) < MAXIMO[k]));
  function sorteiaSala(m, naSala, rnd) {
    const P = embaralha(pessoais(m, naSala), rnd);
    const ordem = embaralha(SALAS.filter(k => k !== m.sa), rnd), cofre = nivel(m, "cofrinho"); if (cofre && ordem.includes("loja") && rnd() < 0.5) ordem.unshift("loja");   // o COFRINHO chama a loja
    for (const k of ordem) {
      if (k === "bau" && P.length > 1) return { k, op: ["bau", "bau", "bau"] };
      if (k === "loja" && P.length > 1) { const op = (m.inf ? [] : ["vida"]).concat(P).slice(0, 3); return { k, op, pr: op.map(x => precoDe(x, m.a) / (cofre ? 2 : 1)) }; }
      if (k === "fonte" && !m.inf && naSala.some(u => !cheia(m, u) || item(m, u, "escudo") < MAXIMO.escudo)) return { k, op: ["vida", "escudo"] };
      if (k === "altar") { const o = opcoes(m, naSala, rnd).filter(x => x !== "vida" && x !== "amuleto"); if (o.length) return { k, op: [o[0], "nao"] }; }
    }
    return null;
  }
  const precoDe = (k, a) => (k === "vida" || k === "escudo" ? 40 : 60) * (a + 1);   // sobe com o andar, junto com os pontos que cada um já fez
  function apuraSala(m, votos, naSala, rnd) {
    const S = m.sl, E = guarda(m), r = {}, sr = { vt: votos, r };
    if (S.k === "altar") { const sim = naSala.filter(u => votos[u] === 0).length, nao = naSala.filter(u => votos[u] === 1).length; if (sim <= nao) return { sr: { ...sr, ok: 0 } }; const k = S.op[0]; naSala.forEach(u => { ganha(E, u, k); r[u] = k; }); if (k === "armadura") E.vm = Math.min(VIDAS_TETO, m.vm + 1); return { sr: { ...sr, ok: 1 }, ...E, pa: 1, ...(k === "dragao" ? { dr: m.a } : {}) }; }
    if (S.k === "bau") { const quem = i => naSala.filter(u => votos[u] === i), P = embaralha(pessoais(m, naSala), rnd), co = embaralha([m.inf ? P[1] : "vida", P[0], "mimico"], rnd); sr.co = co;
      co.forEach((k, i) => quem(i).forEach(u => { if (k === "mimico") { r[u] = k; if (!m.inf) E.v[u] = Math.max(1, (E.v[u] || 0) - 1); } else r[u] = ganhaUm(m, E, u, k); })); return { sr, ...E }; }
    naSala.forEach(u => { const k = S.op[votos[u]]; if (k && !(k === "vida" && S.k === "loja" && cheia(m, u))) r[u] = ganhaUm(m, E, u, k); }); return { sr, ...E };
  }
  // devolve o que muda em game.m, {novo:true}, {fim:true} ou null. c = { vivos, cartas, fimPartida, sorteiaPergunta }
  function proxFase(m, agora, c) {
    if (!m) return null; if (agora >= c.fimPartida) return { fim: true };
    const naSala = c.vivos || [], vivos = naSala.filter(u => vivo(m, u));
    if (m.f === "luta") {
      let g = junta(m.g, c.cartas, m);
      const acabou = u => quantas(g, u) >= cotaDe(m, u) || (c.cartas || []).some(h => h && h.u === u && h.z && h.a === m.a && h.rd === m.rd);   // jogou tudo, ou o tempo dele acabou e o celular dele já avisou
      if (agora < m.t && !(vivos.length && vivos.every(acabou))) { const gr = poder(m).grita; if (gr && !m.gt && !frio(m) && agora >= m.t - MARGEM_MS - lutaMs(m) * (1 - gr) + GRITO_FOLGA) return { g, gt: 1, al: [...(m.al || []), ...vivos.filter(u => !quantas(g, u) && !(m.al || []).includes(u))] };   // a BANSHEE
        const co = poder(m).corre, mais = co ? Object.keys(g).length - Object.keys(m.g || {}).length : 0; return JSON.stringify(g) !== JSON.stringify(m.g || {}) ? (mais > 0 ? { g, t: m.t + mais * co * 1000 } : { g }) : null; }   // no HERMES, cada carta nova empurra o relógio de todo mundo
      g = comEspelho(m, g);
      const P = poder(m), h = bate(m, g) || { i: -1, c: [], s: [], b: 0, dc: 0, di: 0, d: 0 }, ve = venenoDe(m, naSala), dg = dragaoDe(m), bu = Math.round(h.d * BUMERANGUE * nivel(m, "bumerangue")), fo = nivel(m, "foice"), foge = 1 - (1 - CAPA) ** nivel(m, "capa"),
        // o CRONÔMETRO: a sala inteira jogou antes da hora, e cada segundo que sobrou também bate
        cr = Object.keys(g).length ? Math.round(m.hp * CRONO * nivel(m, "cronometro") * Math.max(0, (m.t - MARGEM_MS - agora) / 1000)) : 0, guarda1 = P.segura && m.rd % 2 ? 1 : 0, th = Math.round((m.ud | 0) * (P.volta || 0) + (P.segura ? (m.gd | 0) * P.segura : 0)), bruto = h.d + ve + bu + dg + cr + th, tira = guarda1 ? 0 : Math.min(bruto, P.teto ? Math.ceil(m.hp * P.teto) : bruto); let hv = Math.max(0, m.hv - tira), cu = 0, re = m.re | 0;
      const calmo = m.de && !m.f2; const piso = Math.min(m.hv, Math.round(m.hp * IRA_SEGURA)), firme = calmo && hv < piso ? 1 : 0; if (firme) hv = piso;   // na primeira fase um deus não cai
      const ex = fo && hv > 0 && hv <= m.hp * (FOICE + FOICE_MAIS * (fo - 1)) ? 1 : 0; if (ex) hv = 0;   // a foice
      if (hv > 0) { cu = Math.min(m.hp - hv, (h.cu || 0) + (P.fecha && !Object.values(g).some(x => x[0] > 1) ? Math.round(tira * P.fecha) : 0)); hv += cu; } else if (P.renasce && re < (P.vezes || 2) && h.i < 3) { re++; hv = Math.round(m.hp * P.renasce); }
      const levanta = re !== (m.re | 0) ? 1 : 0, v = { ...(m.v || {}) }, it = { ...(m.it || {}) }, ar = { ...(m.ar || {}) }, def = [], at = [], bl = [], fe = [], er = [], pr = [], gu = [];   // gu = o guarda-chuva de outra pessoa cobriu, at = levou o golpe da mira, bl = segurou com a carta, def = o escudo segurou, fe = ia cair e a pena segurou, er = ele errou (capa), pr = ganhou vida (presas)
      if (h.i > 2 && !m.inf) [...new Set(h.c.map(k => g[k][1]))].forEach(u => { if (item(m, u, "presas") && !ar[u] && v[u] > 0 && v[u] < m.vm) { v[u]++; ar[u] = 1; pr.push(u); } });
      let cobre = nivel(m, "guardachuva") * vivos.filter(u => Object.values(g).some(x => deu(x, u) && x[0] > 1)).length;   // o GUARDA-CHUVA: cada um que jogou ÉPICA ou melhor cobre quem não se defendeu
      if (hv > 0 && !frio(m)) vivos.forEach(u => { const meu = Object.values(g).filter(x => deu(x, u)), calado = naSala.length > 1 && !meu.length, naMira = (m.al || []).includes(u), seg = naMira && segurou(m, g, u), errou = naMira && !seg && foge && (c.rnd || Math.random)() < foge, coberto = naMira && !seg && !errou && meu.length && cobre > 0, levou = naMira && !seg && !errou && !coberto; if (errou) er.push(u); if (coberto) { cobre--; gu.push(u); }
        const p = calado || levou || (P.carvao && meu.length && meu.every(x => x[0] === 0)) ? 1 : 0;
        if (p && !m.inf && item(m, u, "escudo")) { it[u] = { ...it[u], escudo: item(m, u, "escudo") - 1 }; def.push(u); return; }
        if (p && !m.inf) { v[u] = Math.max(0, (v[u] || 0) - p); if (!v[u] && item(m, u, "fenix")) { v[u] = 1; it[u] = { ...it[u], fenix: 0 }; fe.push(u); } } if (levou) at.push(u); else if (seg && !p) bl.push(u); });
      const es = hv > 1 && bl.length + def.length && alguem(m, "espelho") ? Math.min(hv - 1, Math.round(m.hp * ESPELHO * nivel(m, "espelho") * Math.min(2, bl.length + def.length))) : 0; hv -= es;   // o espelho nunca derruba sozinho: deixa 1
      const raio = P.devolve && hv > 1 ? Math.min(hv - 1, Math.round(m.hp * P.devolve * Math.min(3, bl.length + def.length))) : 0; hv -= raio;   // RAIJIN furioso: o golpe defendido volta nele
      if (hv > 0 && P.ferrao) { const su = Math.min(m.hp - hv, Math.round(m.hp * P.ferrao * Math.min(2, at.length))); hv += su; cu += su; }
      const vira = calmo && hv > 0 && hv <= m.hp * IRA_EM ? 1 : 0;   // a segunda fase começa no fim desta rodada
      const corte = P.corta && hv > 0 ? Math.min(CABECAS - (m.cb | 0), h.i > 2 ? 2 : h.i > 0 ? 1 : 0) : 0;   // SUSANOO
      const no = P.nos ? Object.values(g).reduce((s, x) => s | 1 << x[0], m.no | 0) : 0;   // FENRIR
      return { f: "mao", ul: h.i, ...(P.agarra ? { ag: Object.fromEntries(at.map(u => [u, m.rd + 1])) } : {}), ...(P.gruda ? { gr: at } : {}), ...(P.vira ? { vi: h.vi | 0 } : {}), ...(P.volta ? { ud: h.d } : {}), ...(P.vinga ? { vg: at } : {}), ...(P.corta ? { cb: Math.min(CABECAS, (m.cb | 0) + corte) } : {}), ...(P.nos ? { no } : {}), ...(P.mergulha ? { mg: !m.mg && h.i > 2 ? 1 : 0 } : {}), ...(P.segura ? { gd: guarda1 ? bruto : 0 } : {}), ...(P.alma ? { az: Object.values(g).filter(x => x[1] !== "@").map(x => x[0]).sort((a, b) => b - a).slice(0, 3) } : {}), g, h: { ...h, dn: null, co: corte, fi: P.nos && hv > 0 ? fiosDe({ no }) - fiosDe(m) : 0, ve, bu, dg, cr, th, ex, es: es + raio, vr: vira, ag: firme, te: !guarda1 && tira < bruto ? 1 : 0, sg: guarda1, d: guarda1 ? bruto : tira, def, at, bl, fe, er, pr, gu, cu, re: levanta }, hv, re, v, it, ar, t0: agora, t: agora + MAO_MS + (vira ? IRA_MS : 0) };
    }
    if (m.f === "rol") {   // c.votos = { uid: { a, i } }
      const vt = {}; naSala.forEach(u => { const x = (c.votos || {})[u]; if (x && x.a === m.a && x.i >= 0 && x.i < m.op.length) vt[u] = x.i; });
      if (agora >= m.t || naSala.every(u => u in vt)) return { f: "sorte", ...apura(m, vt, naSala, c.rnd || Math.random), t0: agora, t: agora + SORTE_MS };
      return JSON.stringify(vt) !== JSON.stringify(m.vt || {}) ? { vt } : null;
    }
    if (m.f === "sala") {
      const vt = {}; naSala.forEach(u => { const x = (c.votos || {})[u]; if (x && x.a === m.a && ((x.i >= 0 && x.i < m.sl.op.length) || x.i === PASSA)) vt[u] = x.i; });
      if (agora >= m.t || naSala.every(u => u in vt)) return { f: "saiu", ...apuraSala(m, vt, naSala, c.rnd || Math.random), t0: agora, t: agora + SAIU_MS };
      return JSON.stringify(vt) !== JSON.stringify(m.vt || {}) ? { vt } : null;
    }
    if (agora < m.t) return null;
    if (m.f === "mao") {
      if (m.hv <= 0) { const v = { ...(m.v || {}) }; if (!m.inf) naSala.forEach(u => { if (!vivo(m, u)) v[u] = 1; else if (item(m, u, "calice")) v[u] = Math.min(m.vm || 9, v[u] + 1); });
        if (!poder(m).tesouro || m.rd > poder(m).tesouro) return { f: "res", win: 1, v, t: agora + FIM_MS };
        const E = guarda({ ...m, v }), te = {}, rnd = c.rnd || Math.random, L = pessoais(m, naSala); naSala.forEach(u => { if (L.length) te[u] = ganhaUm(m, E, u, L[Math.floor(rnd() * L.length)]); }); return { f: "res", win: 1, ...E, te, t: agora + FIM_MS + 1800 }; }
      if (!vivos.length) return { fim: true };
      const rnd = c.rnd || Math.random, us = [...(m.us || [])], M = { ...m, rd: m.rd + 1 }; if (m.im) M.po = imitado(m.po, rnd);
      const vira = m.de && !m.f2 && m.h && m.h.vr ? 1 : 0; if (vira) { M.f2 = M.rd; if (m.po && IRA[m.bx]) { if (IRA[m.bx].imita) { M.im = 1; M.po = imitado("", rnd); } else M.po = m.bx + "2"; } }   // furioso: outro poder
      const P = poder(M), sabia = P.profecia && (m.q || [])[1], id = sabia || c.sorteiaPergunta(us, M); M.sg = sorteiaSg(P, rnd); if (!sabia) us.push(id); const q = perguntas(P, id, us, c, M);
      // em quem ele mira agora: ninguém no gelo ou dormindo, todo mundo quando acorda ou enfurece, e na Mantícora quem ela acertou por último continua marcado
      const alvo = frio(M) || dorme(M) ? { al: [] } : mira(m.mk, vivos, rnd, m.a, !!P.ritmo || !!P.todos || M.rd >= furiaDe(m), nivel(m, "corrente")); if (P.gruda) alvo.al = [...new Set(alvo.al.concat((m.gr || []).filter(u => vivos.includes(u))))];
      return { f: "luta", rd: m.rd + 1, gt: 0, ...(vira ? { f2: M.f2, im: M.im, mt: P.aposta ? meta(m, P) : 0 } : {}), ...alvo, q, us, po: M.po, sg: M.sg, g: { ...mesa0(m), ...almaDe(M), ...arvoreDe(M), ...criaDe(M, rnd) }, eq: vivos, h: null, n: cota(naSala.length), px: sorteiaPx(P, rnd), pi: pistaDe(P, id, c), du: encara(M, vivos, rnd), fa: faltas(P, m.v, m.vm), mi: minimo(naSala.length), t0: agora, t: agora + lutaMs(M) + MARGEM_MS };
    }
    if (m.f === "res" && m.a % ROLETA_CADA === 0) { const op = opcoes(m, naSala, c.rnd || Math.random); if (op.length) return { f: "rol", op, vt: {}, t0: agora, t: agora + ROL_MS }; }
    if (m.f === "res" && m.a % ROLETA_CADA && (nivel(m, "mapa") || (c.rnd || Math.random)() < SALA_CHANCE)) { const sl = sorteiaSala(m, naSala, c.rnd || Math.random); if (sl) return { f: "sala", sl, sa: sl.k, sr: null, vt: {}, t0: agora, t: agora + SALA_MS }; }
    if (m.f === "res" || m.f === "sorte" || m.f === "saiu") return { f: "desce", t: agora + DESCE_MS };
    return m.f === "desce" ? { novo: true } : null;
  }
  window.MASM_POKER = { ENTRA_MS, LUTA_MS, MAO_MS, FIM_MS, ROL_MS, SORTE_MS, DESCE_MS, MARGEM_MS, FURIA, VALOR, MAOS, ROLETA_CADA, ITENS, MAXIMO, OPCOES, VENENO, FORCA, TEMPO, COROA, BOMBA, ESPELHO, CAPA, PIMENTA, FOICE, FOICE_MAIS, BUMERANGUE, BOTA, DICIO, PRISMA, SINO, CRONO, LONGA, RAPIDO, CORO, SOL, LUA, PAR, VIRA, ASSOBIO, TAMBOR, DRAGAO, DRAGAO_MAIS, TROMBETA, FLAUTA, SO_GRUPO, SALA_MS, SAIU_MS, SALA_CHANCE, PACTO, FAMA, PASSA, SALAS, PESSOAIS, sorteiaSala, apuraSala, dragaoDe, deu, nivel, alguem, sobe, frio, dorme, bitsDe, tem, PODER, PODER_SO, IMITA, DEUSES, DEUS_CADA, DEUS_VIDA, olhoAberto, OLHO, OLHO_ABRE, zenite, ZENITE, tarde, TARDE, EMBALO, IRA, IRA_MS, IRA_EM, IRA_SEGURA, BATIDA, CABECAS, fiosDe, comEspelho, poder, furiaDe, cansaco, lutaMs, bate, cota, cotaDe, item, valorDe, venenoDe, alvosDe, defesa, segDe, segurou, mira, vidaChefe, melhorMao, junta, quantas, vivo, opcoes, apura, novoAndar, proxFase };
})();
