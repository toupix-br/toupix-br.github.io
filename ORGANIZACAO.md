# Como os arquivos do TOUPIX estão organizados (14/12/2026)

O `index.html` agora tem só o HTML das telas. O CSS e o código que ficavam dentro dele foram para arquivos separados,
**sem mudar nenhuma linha de código**, só de lugar. O navegador carrega na mesma ordem de antes.

## Pastas
- `index.html`: as telas (HTML) e a lista de arquivos que o jogo carrega, em ordem.
- `img/toupix-link-2.jpg`: a foto que aparece quando alguém manda o link do jogo (23/12). Mudou a foto? Salve com outro nome, porque os aplicativos guardam a antiga pelo endereço (`toupix-link.jpg` é a de 22/12). Quem aponta pra ela são as linhas `og:` no começo do `index.html`.
- `acervo/`: a lista grande de respostas (26/12), em partes pequenas que só baixam na hora de conferir. Veja "6ª rodada" em "Como o jogo confere a resposta".
- `css/toupix.css`: todo o visual (cores, botões, painéis).
- `css/academico.css`: o visual do Desafio Acadêmico.
- `css/lado.css`: o visual da Cavada Lado a Lado (16/12).
- `academico/`: as perguntas do Desafio Acadêmico, um arquivo por matéria (`biologia.js`, `historia.js`…).
  Cada matéria lista em `ACAD_BANCO.<matéria>.superior` os tópicos de nível superior; os outros são de nível ENEM e vestibular (a tela de tópicos separa os dois).
  Cada arquivo só é baixado quando a pessoa escolhe a matéria. Para pôr pergunta nova: `["pergunta?", "resposta|outra forma aceita"]`
  dentro do tópico certo (a primeira resposta é a que aparece quando a pessoa erra; número tem que ser exato).
- `js/`: o código que estava dentro do `index.html`, um arquivo por assunto.
- Na raiz continuam os arquivos que já eram separados: perguntas (`dados*.js`, `perguntas-masmorra.js`), bichos, cenas e Masmorra.
- `dados-wikidata.js` (14/12): ~25 mil respostas a mais puxadas do Wikidata (cães, jogadores, músicos, atores, filmes, séries, games, times, cidades, ilhas, montanhas, rios, bichos...). Gerado por script; a raridade vem de em quantas Wikipédias a coisa tem página. Só entra o que não existia, nunca como COMUM. Quem aplica é o `dados-varredura.js` (antes do texto dele).
- `dados-mais.js` (16/12): mais 103 perguntas novas escritas à mão (~8.300 respostas: bichos, comida, geografia, ciência, cultura, games, esporte, coisas e Brasil). Ids começam com `mx_`. Carrega logo depois do `dados-extra.js` e entra no BANCO3 (por isso também ganha as versões "com a letra X").
- `dados-mais2.js` a `dados-mais5.js` (16/12 e 20/12): mais lotes de perguntas novas no mesmo formato (o 5 tem séries, games, memes e Brasil atual).
- `dados-mais6.js` (20/12): lote 6, perguntas de conhecimento geral (arquitetos, escultores, movimentos artísticos, música clássica, Modernismo, literatura brasileira, tratados, sítios arqueológicos, história do Brasil, matemática, física, eras geológicas, economia, ciências humanas, UNESCO no Brasil, reis de Portugal, Guerra Fria, fundadores de empresas).
- `dados-mais7.js` (23/12): lote 7, perguntas amplas (Antigo Testamento, vôlei, natação, uvas e vinhos, rios do mundo, pintores brasileiros, generais, danças folclóricas, lendas urbanas, xadrez, compostos químicos, correntes filosóficas, jornais e revistas, prêmios).
- `dados-mais8.js` (23/12): lote 8 (personagens da Idade Média, ginastas, esportes radicais, circuitos e GPs de F1, cidades históricas do Brasil, ilhas brasileiras, parques nacionais, animais famosos).
- `dados-mais9.js` (23/12): lote 9 (mangás, soul/R&B/blues, personagens de novela, personagens de livros infantis e juvenis).
- `dados-mais10.js` (23/12): lote 10 (estilistas, comida mexicana, chefs de cozinha, balé).
- `dados-mais11.js` (23/12): lote 11 (raças de gado, musicais, brega e romântico, duplas famosas).
- `dados-mais12.js` (23/12): lote 12 (igrejas e templos, castelos e palácios, navios famosos).
- `dados-mais13.js` (23/12): lote 13 (Resident Evil, Final Fantasy, God of War, Roblox).
- `dados-mais14.js` (23/12): lote 14 (estátuas, torres e arranha-céus, maestros).
- `dados-mais15.js` (23/12): lote 15 (cientistas mulheres, lugares da Bíblia, rainhas e imperatrizes).
- `dados-mais16.js` (23/12): lote 16 (universidades e organizações internacionais).
- `dados-mais17.js` (23/12): lote 17 (boxe, pilotos de corrida fora da F1).
- `dados-mais18.js` (23/12): lote 18 (goleiros, jogadoras de futebol).
- `dados-mais19.js` (23/12): lote 19 (skatistas e surfistas, personagens de Shakespeare).
- `dados-mais20.js` (23/12): lote 20 (parque de diversões, piscina e clube, hotel, posto de gasolina, dentista, joias e acessórios).
- `dados-mais21.js` (23/12): lote 21 (sobrenomes, marcas brasileiras).
- `dados-mais22.js` (23/12): lote 22 (cores (rosa, laranja, roxo, marrom), cheiros, macio, pontudo).
- `dados-mais23.js` (23/12): lote 23 (shopping, restaurante, igreja, fazenda, estádio, oficina, Réveillon, ônibus e metrô).
- `dados-mais24.js` (23/12): lote 24 (coisas com tela, botão, dentes; que derrete, gira, abre e fecha).
- `dados-mais25.js` (23/12): lote 25 (floresta, caverna, condomínio, bombeiro/polícia, pet shop, trem).
- `dados-mais26.js` (23/12): lote 26 (medo, manhã, celular, banho, gírias regionais).
- `dados-mais27.js` (23/12): lote 27 (casa brasileira, vó, praia, tédio, almoço de domingo).
- `dados-mais28.js` (23/12): lote 28 (azedo, amargo, crocante, picante, pesado, transparente).
- `dados-mais29.js` (23/12): lote 29 (brilha, grudento, estica, frágil, parede).
- `dados-mais30.js` (23/12): lote 30 (casca, caroço, chifre, números, pernas).
- `dados-mais31.js` (23/12): lote 31 (céu, chuva, calor, piquenique, festa/balada, cruzeiro).
- `dados-mais32.js` (23/12): lote 32 (pescador, mágico, caubói, detetive, jardineiro, soldado).
- `dados-mais33.js` (23/12): lote 33 (professor, médico, cozinheiro, pintor/pedreiro, músico, astronauta).
- `dados-mais34.js` (23/12): lote 34 (bebê, rei/rainha, bailarina, gamer, turista, idoso).
- `dados-mais35.js` (23/12): lote 35 (supermercado, papelaria, banca, camelô/1,99, material de construção, sorveteria).
- `dados-mais36.js` (23/12): lote 36 (com as mãos, com os pés, na cama, no carro, no avião, no trabalho).
- `dados-mais37.js` (23/12): lote 37 (aniversário, cozinha, escola).
- `dados-mais38.js` (23/12): lote 38 (parentes, apelidos carinhosos, encontro, amigos, quarto de adolescente).
- `dados-mais39.js` (23/12): lote 39 (cachorro, gato, coisas que se perde, irrita, dá sono).
- `dados-mais40.js` (23/12): lote 40 (felicidade, esquecimentos, sons de bichos, onomatopeias).
- `dados-mais41.js` (23/12): lote 41 (show, loja de roupas, cemitério, teatro, área de serviço, quintal).
- `dados-mais42.js` (23/12): lote 42 (feito de papel, vidro, plástico, metal; reciclável; lixo).
- `dados-mais43.js` (23/12): lote 43 (boia na água, pega fogo, couro, borracha, tecido, precisa de água).
- `dados-mais44.js` (23/12): lote 44 (palavras em inglês, francês, japonês e espanhol).
- `dados-mais45.js` (23/12): lote 45 (siglas, abreviações de internet, latim, italiano).
- `dados-mais46.js` (23/12): lote 46 (lugares com fila, silêncio, férias, que cobram entrada).
- `dados-mais47.js` (23/12): lote 47 (pares, quadrado, triângulo, comprido, minúsculo, enorme).
- `dados-mais48.js` (23/12): lote 48 (dobra, infla, assopra, listrado).
- `dados-mais49.js` (23/12): lote 49 (algo que lembra Brasil, EUA, Japão, Itália, França, Argentina).
- `dados-mais50.js` (23/12): lote 50 (algo que lembra Portugal, México, China, Inglaterra, Alemanha, Egito).
- `dados-mais51.js` (23/12): lote 51 (algo que lembra Espanha, Índia, Grécia, Rússia, Bahia, Minas).
- `dados-mais52.js` (23/12): lote 52 (algo que lembra Rio, São Paulo, RS, Pernambuco, Amazônia).
- `dados-mais53.js` (23/12): lote 53 (anos 80, 90, 2000 e infância).
- `dados-mais54.js` (23/12): lote 54 (profissões: à noite, de uniforme, com crianças, com animais, com comida).
- `dados-mais55.js` (23/12): lote 55 (profissões: ar livre, hospital, computador, manual, faculdade).
- `dados-mais56.js` (23/12): lote 56 (bichos noturnos, que pulam, em bando, que hibernam, que comem insetos).
- `dados-mais57.js` (23/12): lote 57 (bichos que nadam, nascem de ovo, rápidos, lentos, perigosos).
- `dados-mais58.js` (23/12): lote 58 (comidas: com a mão, de colher, fritas, de forno, de quando está doente).
- `dados-mais59.js` (23/12): lote 59 (comidas com batata, ovo, carne moída, banana).
- `dados-mais60.js` (23/12): lote 60 (comidas com queijo, chocolate, leite condensado, coco, mandioca).
- `dados-mais61.js` (23/12): lote 61 (recheios, coberturas, bebidas quentes, sabores de bala).
- `dados-mais62.js` (23/12): lote 62 (sala de estar, caixa de ferramentas, primeiros socorros, nécessaire, dentro do carro).
- `dados-mais63.js` (23/12): lote 63 (esportes com bola, na água, em equipe, com raquete/taco, com veículo).
- `dados-mais64.js` (23/12): lote 64 (cantigas infantis, instrumentos de corda e de sopro, músicas de Natal).
- `dados-mais65.js` (23/12): lote 65 (falta de luz, chegar em casa, antes de dormir, tristeza, nervosismo).
- `dados-mais66.js` (23/12): lote 66 (salão, banco, parque, shopping).
- `dados-mais67.js` (23/12): lote 67 (interior, cidade grande, montanha, deserto, ilha deserta).
- `dados-mais68.js` (23/12): lote 68 (rio, Polo Norte, ilha tropical, zoológico).
- `dados-mais69.js` (23/12): lote 69 (usa na cabeça, no pescoço, roupa de festa, roupa de praia).
- `dados-mais70.js` (23/12): lote 70 (nomes de cachorro, de gato, apelidos e nomes de bicho de sítio).
- `dados-mais71.js` (23/12): lote 71 (azar, sorte, fim de semana, Dia das Mães).
- `dados-mais72.js` (23/12): lote 72 (cinza, dourado, prateado, colorido, peludo, escorregadio).
- `dados-mais73.js` (23/12): lote 73 (gaveta da bagunça, embaixo do sofá, duro, mole, avó, adolescente).
- `dados-mais74.js` (23/12): lote 74 (mãe fala, coisa de pai, gripado, desculpa de atraso, vizinho chato, grupo da família).
- `dados-mais75.js` (23/12): lote 75 (tem tampa, rabo, bico, espinho, dentes, alça).
- `dados-mais76.js` (23/12): lote 76 (buraco, fio, cresce, estoura, precisa de chave, usa corda).
- `dados-mais77.js` (23/12): lote 77 (corta, dá luz, limpa, mede, esquenta, afunda).
- `dados-mais78.js` (23/12): lote 78 (carteira, garagem, porta-malas, sótão, despensa, varanda).
- `dados-mais79.js` (23/12): lote 79 (pet shop, lanchonete, maternidade, formatura).
- `dados-mais80.js` (23/12): lote 80 (vergonha, mentira, promessa de Ano-Novo, sonho, saudade da infância, escondido).
- `dados-mais81.js` (23/12): lote 81 (coleciona, grita, torcedor, jogos de festa).
- `dados-mais82.js` (23/12): lote 82 (academia, fila, ônibus, show, loteria).
- `dados-mais83.js` (23/12): lote 83 (aluga, conta do mês, conserto, acende, horta, empresta).
- `dados-mais84.js` (23/12): lote 84 (lava, validade, troca de tempos em tempos, esconderijo em casa).
- `dados-mais85.js` (23/12): lote 85 (delegacia/tribunal, fábrica, estúdio de TV, loja de conveniência).
- `dados-mais86.js` (23/12): lote 86 (mago, cowboy, ninja/samurai, vampiro, espião, conto de fadas).
- `dados-mais87.js` (23/12): lote 87 (caminhoneiro, surfe, fotógrafo, enfermeiro, arqueólogo, youtuber).
- `dados-mais88.js` (23/12): lote 88 (coceira, fome, engorda, faz bem).
- `dados-mais89.js` (23/12): lote 89 (falta de educação, briga de casal, proibido em placa, elogio).
- `dados-mais90.js` (23/12): lote 90 (estrada, lembrancinha de viagem, parque aquático, museu).
- `dados-mais91.js` (23/12): lote 91 (livraria, floricultura, ótica/joalheria, brechó).
- `dados-mais92.js` (23/12): lote 92 (bichos de árvore, pequenos, enormes, carnívoros, herbívoros, de rio).
- `dados-mais93.js` (23/12): lote 93 (frango, arroz, feijão, peixe, porco, tomate).
- `dados-mais94.js` (23/12): lote 94 (morango, limão, maçã, carne de boi, leite, alho e cebola).
- `dados-mais95.js` (23/12): lote 95 (madrugada, bicicleta, tempestade, primavera).
- `dados-mais96.js` (23/12): lote 96 (computador, teclas, celular, banheiro público).
- `dados-mais97.js` (23/12): lote 97 (recreio, professor, cantina, desculpa da lição).
- `dados-mais98.js` (23/12): lote 98 (pedra, lã, barro, cesta de Natal, mesa posta).
- `dados-mais99.js` (23/12): lote 99 (fantasia, decoração de festa, Dia dos Namorados, Dia das Crianças).
- `dados-mais100.js` (23/12): lote 100 (Olimpíadas, Copa do Mundo, Fórmula 1, basquete, vôlei).
- `dados-mais101.js` (23/12): lote 101 (Bíblia, povos indígenas, Idade Média, dinossauros, tesouros).
- `dados-mais102.js` (23/12): lote 102 (rock, sertanejo, hip hop, orquestra, funk).
- `dados-mais103.js` (23/12): lote 103 (BBB, novela, cinema, teatro).
- `dados-mais104.js` (23/12): lote 104 (cachorro-quente, pão, hambúrguer, café, sabores).
- `dados-mais105.js` (23/12): lote 105 (onde dormir, lugar frio, lugar quente, lua de mel, lugar perigoso).
- `dados-mais106.js` (23/12): lote 106 (bolsa, onde sentar, cerveja, papel, relógio).
- `dados-mais107.js` (23/12): lote 107 (tipos de festa, loja, talher, conquistas).
- `dados-mais108.js` (23/12): lote 108 (sala de espera, elevador, reunião, condomínio).
- `dados-mais109.js` (23/12): lote 109 (rodoviária, estacionamento, cassino, feira de artesanato, praça de alimentação, quartel).
- `dados-mais110.js` (23/12): lote 110 (boliche/fliperama, karaokê, padaria, açougue).
- `dados-mais111.js` (23/12): lote 111 (aquário, ambulância, creche, chácara).
- `dados-mais112.js` (23/12): lote 112 (nojo, acalma, preguiça, arrepio, orgulho de ser brasileiro).
- `dados-mais113.js` (23/12): lote 113 (férias escolares, segunda-feira, sexta-feira, férias de adulto, feriado prolongado, inverno).
- `dados-mais114.js` (23/12): lote 114 (caro, de graça, economizar, gastar sem perceber).
- `dados-mais115.js` (23/12): lote 115 (lata, garrafa, caixa, pacote).
- `dados-mais116.js` (23/12): lote 116 (pisca, vibra, rola, balança, freezer).
- `dados-mais117.js` (23/12): lote 117 (estraga, mancha, queima, amassa, varal, suja).
- `dados-mais118.js` (23/12): lote 118 (gruda, flutua, espeta, gelado, encolhe).
- `dados-mais119.js` (23/12): lote 119 (mudança, gravidez, entrevista, aposentado, primeiro dia).
- `dados-mais120.js` (23/12): lote 120 (motor, chave, espelho, corda, lâmina, pedal).
- `dados-mais121.js` (23/12): lote 121 (bichos: peludo, frio, deserto, barulhento, dorminhoco).
- `dados-mais122.js` (23/12): lote 122 (tatuagem, gestos, manias, atraso, fim de semana).
- `dados-mais123.js` (23/12): lote 123 (xadrez, baralho, sinuca, jogo de tabuleiro, ciclismo).
- `dados-mais124.js` (23/12): lote 124 (invenções, eleição, Semana Santa, Finados, ciências).
- `dados-mais125.js` (23/12): lote 125 (Roma Antiga, 2ª Guerra, Renascimento, Revolução Industrial, vikings).
- `dados-mais126.js` (23/12): lote 126 (pré-história, navegações, Rev. Francesa, Brasil Colônia, astecas/maias/incas).
- `dados-mais127.js` (23/12): lote 127 (fruta brasileira, neve, mangue, planta de casa, fruta de verão).
- `dados-mais128.js` (23/12): lote 128 (autoescola, trânsito, carro com defeito, viagem de ônibus, motoboy).
- `dados-mais129.js` (23/12): lote 129 (jornal, rádio, propaganda, obra, feirante).
- `dados-mais130.js` (26/12): lote 130 (comédia, ação, guerra, faroeste, comédia romântica).
- `dados-mais131.js` (26/12): lote 131 (filmes de livro, Tom Hanks, anos 70, 2000 e 2010, suspense).
- `dados-mais132.js` (26/12): lote 132 (séries policiais, fantasia, reality, teen, dorama, novela mexicana).
- `dados-mais133.js` (26/12): lote 133 (Stephen King, fantasia, ficção científica, mistério, Jorge Amado e Machado).
- `dados-mais134.js` (26/12): lote 134 (jogadores de Flamengo, Corinthians, Palmeiras, São Paulo, Real Madrid, Barcelona).
- `dados-mais135.js` (26/12): lote 135 (argentinos, times sul-americanos, ingleses, italianos, espanhóis, Santos).
- `dados-mais136.js` (26/12): lote 136 (Michael Jackson, Queen, Roberto Carlos, Taylor Swift, MPB, hits dos anos 80).
- `dados-mais137.js` (26/12): lote 137 (jogos de PlayStation, luta, corrida, tiro, RPG e retrô).
- `dados-mais138.js` (26/12): lote 138 (Pokémon da 2ª à 5ª geração).
- `dados-mais139.js` (26/12): lote 139 (Pokémon da 6ª à 9ª geração, Nobel da Paz, Oscar de atuação).
- `dados-mais140.js` (26/12): lote 140 (Pixar, Attack on Titan, Death Note, HxH, FMA, Sailor Moon, Yu-Gi-Oh!, Digimon, DC).
- `dados-mais141.js` (26/12): lote 141 (Homem-Aranha, MCU, DreamWorks, Disney moderna, desenho adulto).
- `dados-mais142.js` (26/12): lote 142 (MPB, vocalistas de rock, boy bands, bateristas, pianistas, baixistas).
- `dados-mais143.js` (26/12): lote 143 (NFL, atletismo, ciclismo, golfe, esports, beisebol).
- `dados-mais144.js` (26/12): lote 144 (sitcoms, Percy Jackson/Jogos Vorazes/Crepúsculo, Disney Channel, séries médicas, personagens de Pokémon).
- `dados-mais145.js` (26/12): lote 145 (atrizes e atores brasileiros, jornalistas, políticos, autores infantis).
- `dados-mais146.js` (26/12): lote 146 (músicas de rock nacional, sertanejo, funk, pagode, axé, forró).
- `dados-mais147.js` (26/12): lote 147 (músicas da Disney, rock clássico, hits dos anos 90 e 2000).
- `dados-mais148.js` (26/12): lote 148 (Beyoncé, Rihanna, Lady Gaga, Eminem, Coldplay, Linkin Park).
- `dados-mais149.js` (26/12): lote 149 (Bruno Mars, Ed Sheeran, Ariana Grande, Justin Bieber, Metallica, Elvis).
- `dados-mais150.js` (26/12): lote 150 (palavras do árabe e de línguas africanas; marcas que viraram nome).
- `dados-mais151.js` (26/12): lote 151 (Antiguidade, Renascimento, astronautas, Nobel de Literatura, líderes religiosos, século 20).
- `dados-mais152.js` (26/12): lote 152 (jogadores de Vasco, Grêmio, Inter, Cruzeiro, Atlético-MG e Fluminense).
- `dados-mais153.js` (26/12): lote 153 (jogadores de Botafogo, Manchester United, Liverpool, Milan e Juventus).
- `dados-mais154.js` (26/12): lote 154 (jogadores de Bayern, PSG, Chelsea, Arsenal, Inter de Milão e Boca/River).
- `dados-mais155.js` (26/12): lote 155 (Bleach, JoJo, anime de esporte, Dota 2, Tekken e KOF).
- `dados-mais156.js` (26/12): lote 156 (campeões da Copa pelo Brasil, filmes de grandes diretores, filmes de astros e músicas de K-pop).
- `dados-mais157.js` (26/12): lote 157 (jogadores franceses, alemães, italianos, ingleses, espanhóis e portugueses).
- `dados-mais158.js` (26/12): lote 158 (jogadores uruguaios, holandeses, africanos e latino-americanos).
- `dados-mais159.js` (26/12): lote 159 (músicas latinas, rap internacional, hits dos anos 70 e 2010, aberturas de anime).
- `dados-mais160.js` (26/12): lote 160 (clássicos de Hollywood, animações de outros estúdios, poetas estrangeiros e livros juvenis).
- `dados-mais161.js` (26/12): lote 161 (luta livre, narradores esportivos, youtubers gringos e comediantes de fora).
- `dados-mais162.js` (26/12): lote 162 (Fairy Tail, animes novos, animes dos anos 90 e top models).
- `dados-mais163.js` (26/12): lote 163 (jogos da Nintendo, de PC e Xbox, de esporte, de plataforma e aventura).
- `dados-mais164.js` (26/12): lote 164 (líderes mundiais, Star Trek e Doctor Who, séries dos anos 2000).
- `dados-mais165.js` (26/12): lote 165 (músicas brasileiras dos anos 80 e 90).
- `dados-mais166.js` (26/12): lote 166 (músicas brasileiras dos anos 2000 e 2010, gospel, marchinhas e juninas).
- `dados-mais167.js` (26/12): lote 167 (heróis dos anos 80 e 90, quadrinhos e tirinhas, desenhos de meninas).
- `dados-mais168.js` (26/12): lote 168 (músicas da Legião Urbana, Titãs, Tim Maia, Rita Lee e Anitta).
- `dados-mais169.js` (26/12): lote 169 (sobrenomes italianos, alemães, japoneses, ingleses e espanhóis).
- `dados-mais170.js` (26/12): lote 170 (nomes em inglês, japoneses, russos e árabes, italianos e franceses).
- `dados-mais171.js` (26/12): lote 171 (atores e atrizes de Hollywood, sobrenomes franceses e russos).
- `dados-mais172.js` (26/12): lote 172 (jogadores do Manchester City, Tottenham, Atlético de Madrid, Dortmund e Ajax).
- `dados-mais173.js` (26/12): lote 173 (músicas do Raul Seixas, Caetano e Gil, Chico e Djavan, Skank, Paralamas e Charlie Brown Jr.).
- `dados-mais174.js` (26/12): lote 174 (nomes espanhóis e alemães ou nórdicos, sobrenomes asiáticos e holandeses ou nórdicos).
- `dados-mais175.js` (26/12): lote 175 (jogadores do Lakers, Bulls e Celtics, de Napoli, Roma e Lazio, de Benfica, Porto e Sporting e de Athletico, Bahia, Sport e Coritiba).
- `dados-mais176.js` (26/12): lote 176 (músicas de Madonna e Britney, Stones e Zeppelin, U2 e Bon Jovi, Guns, Nirvana e Pearl Jam).
- `dados-mais177.js` (26/12): lote 177 (seleção brasileira em Copas antigas e de 2006 a 2014, zagueiros e atacantes famosos).
- `dados-mais178.js` (26/12): lote 178 (meio-campistas famosos, jogadores de Valencia, Sevilla, Villarreal e Betis e jogadores da Ásia, América do Norte e Oceania).
- `dados-mais179.js` (26/12): lote 179 (times da Alemanha e França, de Portugal, Holanda, Escócia e Turquia, do Nordeste e Norte e times menores do Sul e Sudeste).
- `dados-mais180.js` (26/12): lote 180 (artistas internacionais dos anos 60 a 90 e artistas brasileiros de 2010 pra cá).
- `dados-mais181.js` (26/12): lote 181 (artistas brasileiros dos anos 80, 90 e 2000).
- `dados-mais182.js` (28/12): lote 182, 6 perguntas que entraram no lugar de outras fracas (barulho do vizinho, o que o torcedor leva, o que cortar pra economizar, filme do Tarantino, Nolan ou Scorsese, personagem de The Big Bang Theory ou How I Met Your Mother, personagem de Winx, Barbie ou My Little Pony).
- `dados-revisao.js` (28/12): revisão das perguntas fracas, pedida pelo quito. Carrega depois do `dados-varredura.js`. Marca com `sai` as perguntas fracas e as repetidas (`pool()` e a mesa da Masmorra pulam essas) e junta as respostas das repetidas na que fica. Nada é apagado do banco, então coleção e partida aberta continuam funcionando. Para trazer uma pergunta de volta, tire o código dela da lista `REVISAO`.
  Na mesma revisão: 40 perguntas difíceis entraram em `SORTEIO.menos` (`dados-novas.js`), e as 4 perguntas de frase (`FRASE`, em `js/perguntas.js`) aceitam a resposta quando ela tem todas as palavras importantes de uma da lista.
- Sorteio (20/12, pedido dele: menos "palavra de completar", mais conhecimento): os pesos de verdade ficam em `dados-novas.js`, no `STOP.peso` (curada 0.68, stop 0.09, geo 0.08, cidades 0.04; palavra fácil de completar, família "palavras", tipo "termina em -ção", só 0.015; palavra difícil, família "palavras2", poucas respostas possíveis, 0.05; "com a letra X" de lista específica 0.03; cidades2 0.01) e no `STOP.cota` da Cavada do Dia (5 escritas à mão, 1 "com a letra X", 1 de geografia, nenhuma de palavra).
- `dados-varredura.js` (14/12): respostas a mais e raridades corrigidas nas perguntas escritas à mão. É só texto fácil de editar
  (`+c Resposta|outro jeito` acrescenta; `>c Resposta` muda a raridade). Explicação no começo do arquivo.
  Em 23/12 entraram umas 13,5 mil respostas em mais ou menos 200 perguntas do dia a dia (no fim do texto), porque nelas a conferência online quase nunca ajuda:
  o que não está na lista acaba recusado. Sem resposta de sexo, droga ou ofensa, porque criança joga.

## Como o jogo confere a resposta (14/12)
Fica em `js/perguntas.js` (função `acha`). Não liga pra maiúscula, acento, hífen, espaço, artigo e plural ("g shock" = "G-Shock").
Erro de digitação depende só do tamanho da resposta: até 4 letras tem que estar certo · 5 a 8: 1 erro · 9 a 13: 2 · 14+: 3
(nome difícil, com `~`, ganha 1 a mais). Trocar duas letras de lugar conta 1; escrever como se fala ("abacachi", "melansia") conta meio.
Não "corrige" uma palavra que já existe em outra ("cadeia" não vira "cadeira").
Outros jeitos de dizer a mesma coisa (23/12, função `achaOutroJeito`): singular = plural ("pássaro" = "Pássaros"); feminino = masculino nas
profissões e nos bichos ("professora", "leoa"); palavra parecida ("assistir televisão" = "Ver TV", lista `SINONIMO`); verbo leve sobrando ou
faltando ("ir ao cinema" = "Cinema", lista `APOIO`); e o nome da própria pergunta ("cebola" = "Sopa de cebola", lista `CABECA`).
Nas perguntas "feito com X" (24/12, lista `COM_X`) o X pode faltar: "torta" = "Torta de maçã".
Nas "Com a letra X" só vale singular/plural e feminino/masculino, pra ninguém trocar a letra com um sinônimo.

Pergunta sem nenhuma ULTRA (27/12, função `coroaRaras`): as mais raras dela viram ULTRA quando são MÍTICAS ou LENDÁRIAS e poucas (até 10 respostas e até 1/3 da lista; `COROA_MAX` e `COROA_FATIA`).
Por isso, ao pôr uma resposta famosa como MÍTICA, confira: ela pode virar ULTRA. No refino de 27/12 (fim do `VARREDURA_TXT`) umas 2.200 dessas desceram, e as perguntas que ficariam sem nada no topo ganharam respostas raras de verdade.
O "refino 2" (mesmo dia) fez o resto: respostas óbvias em mais 143 perguntas e ULTRA nas "Com a letra X" que tinham ficado sem. Para subir a raridade só numa letra, escreva o id dela (`eua_l_m`) e `>u Nome`: subir na pergunta-mãe não passa para as letras (baixar passa).
O "refino 3" (28/12, "revisa todas") passou por todas as 1.800 perguntas (as "Com a letra X" herdam delas): umas 60 mil respostas novas (83 mil contando as letras) e ULTRA em mais de 3 mil perguntas que não tinham.
No `coroaRaras`, quando há respostas demais no topo (MÍTICA/LENDÁRIA), só o fim da lista sobe; nas cidades sobem as menores. Nas amplas (`am_`) e nas que param na ÉPICA, a ULTRA é escrita no `VARREDURA_TXT` (`>u`). Fronteiras e listas curtas e fáceis seguem sem ULTRA.
As 8.275 perguntas de palavra ("termina em -ção") foram revistas pela regra (28/12): `dados-palavras.js` junta plurais, verbos conjugados e ULTRA à lista do `dados.js`, com a raridade do uso real (`PAL_MAIS`); `PAL_FORA` tira formas erradas ("acido") e `NAO_PALAVRA` barra nomes ("londres"). Quem junta tudo é `palavrasPad`. O script que gera o arquivo está nos arquivos do projeto (`revisao-respostas/palavras-28-12`).
Vale na hora de montar a pergunta, sem mexer nos arquivos de dados. Perguntas de palavra e perguntas fáceis (a mais rara é ÉPICA) ficam como estão.

Raridade de resposta que não está na lista (24/12, função `tetoObvio`): sai das visitas da página na Wikipédia, mas com teto. Nas perguntas do dia a dia,
palavra muito usada = COMUM, usada = RARA e o resto no máximo ÉPICA. Em qualquer pergunta, quem é o começo de uma resposta da lista não passa da raridade dela.
Vale também pras respostas já aprendidas no aparelho do jogador.

2ª rodada (24/12): mais 100 perguntas do dia a dia e raridade de nomes famosos (cidade, país, ator, música, time...). Uma linha `>r`/`>e` agora vale também
nas perguntas amplas (`am_*`) e nas "Com a letra X"; antes, depois da linha `@so-novas`, essas continuavam com a raridade antiga.

3ª rodada (24/12, pedido dele: "Renato Albani" e "Léo Lins" eram recusados): gente e coisas famosas nas perguntas de lista (humorista, youtuber, apresentador, ator,
músico e cada gênero, jogador, atleta, técnico, goleiro, filme, novela, série, programa de TV, marca, podcast, meme, pizza, comida de rua...). Os famosos foram
escritos à mão (RARA/ÉPICA, com apelido e sobrenome); o resto veio do Wikidata (ÉPICA/MÍTICA/LENDÁRIA conforme em quantas Wikipédias aparece), sem nada pornográfico.
As linhas `>` do fim baixam a raridade de famosos que estavam raros demais.

**4ª rodada (24/12, pedido do quito):** umas 4.500 respostas que o jogo recusava, em 96 perguntas (bichos, profissões, objetos, lugares, comidas, marcas, "algo que lembra…"), e umas 1.500 raridades altas demais que desceram. Fica no fim do `VARREDURA_TXT`, no bloco "4ª rodada".

**5ª rodada (24/12, print do quito):** personagens que o jogo recusava em "personagem de filme ou de série", "de desenho" e "de videogame", e nas mesmas perguntas "Com a letra X" ("Edgar Mãos de Tesoura" vale como Edward).

**6ª rodada, a lista grande (26/12, pedido do quito: "rumo a 1 milhão de novas"):** umas 1,8 milhão de nomes diferentes (pessoas, obras, lugares, times e marcas) que valem em 109 perguntas e nas "Com a letra X" delas.
- Fica na pasta `acervo/` (`p` = pessoas, `o` = obras, `l` = lugares, times e marcas, `c` = coisas), milhares de partes pequenas separadas pelo começo do nome, e um `indice.txt` em cada pasta. Nada disso carrega pra abrir o jogo: `viaAcervo` (`js/perguntas.js`) só baixa um pedaço quando a resposta não está na lista da pergunta, antes de perguntar pra Wikipédia.
- Linha: `Nome|outro nome<tab>fama + letras das perguntas`. Fama 1, 2, 3 = RARA, ÉPICA, MÍTICA (pelo número de Wikipédias que falam da pessoa ou coisa; cidade é pela população). Palavra comum do português não passa de RARA. O mapa `ACERVO` liga cada pergunta à pasta e à letra.
- Vem do Wikidata (domínio público) e do GeoNames (CC BY 4.0, créditos em `acervo/LICENCA.txt`). É gerada por script: não edite à mão. Resposta com raridade errada se corrige na lista da pergunta, que vale antes da lista grande.

**7ª rodada (26/12, pedido do quito: "pique 1 milhão também"):** a lista grande cresceu de 1,8 milhão pra 3,6 milhões de nomes, em 489 perguntas.
- Entraram as pessoas com página em 1 ou 2 Wikipédias, uma pasta nova `acervo/c` (coisas: bichos, plantas, comida, ciência, história, marcas, tecnologia), "uma cidade de cada país" e as perguntas novas de filme, série, livro, jogo, música e esporte.
- Nome feito só de nome e sobrenome muito comuns ("João Silva") não passa de RARA, porque dá pra acertar no chute.
- As perguntas ligadas nesta rodada ficam nas linhas `liga(...)` do `js/perguntas.js`; a letra delas é pela ordem, então a lista e o acervo têm que ser montados juntos (scripts em `rodada7`, nos arquivos do projeto).
- Umas 1.500 respostas à mão nas perguntas do dia a dia estão no fim do `VARREDURA_TXT`, no bloco "7ª rodada".

**8ª rodada (28/12, revisão da semana):** 135 perguntas dos lotes 146 a 181 (jogadores por país e por clube, atores, sobrenomes, nomes, músicas, personagens, jogos) ligadas à lista grande.
- As letras delas vêm depois das da 7ª rodada, nas três últimas linhas `liga(...)`, e as antigas não mudaram. O `monta8.py` (em `rodada8`, nos arquivos do projeto) SOMA no acervo que já existe, em vez de montar tudo de novo. Para a próxima rodada, copie esse jeito.
- Conferido pelo sentido (pedido do quito: "as respostas estão condizentes?"): as listas `SO`, `NAO` e `ANO` do `monta8.py` tiram quem não combina (ator em "modelo", música de outra década). "Famoso" pede página em 15 Wikipédias ou mais.
- Ficaram de fora os artistas por década e as músicas brasileiras dos anos 80, 90 e 2000 (a base aberta erra a data) e as perguntas em que quase nada novo apareceu.

## Os arquivos de `js/` (na ordem em que carregam)
| Arquivo | O que tem |
|---|---|
| `natal-datas.js` | evento de Natal: datas de início e fim (23/12) |
| `ano-novo-datas.js` | evento de Ano Novo: datas, e quem fica na tela inicial quando os dois eventos se cruzam (26/12) |
| `cavada-evento.js` | a cavada de 7 perguntas dos eventos, com o botão na tela inicial (Natal e Ano Novo usam) (26/12) |
| `ano-novo.js` | evento de Ano Novo: a Cavada da Virada e a contagem regressiva (26/12) |
| `idioma.js` | textos em inglês e português |
| `perguntas.js` | monta as perguntas, confere respostas (Wikipédia), utilidades de texto |
| `toupeira.js` | desenho da toupeira |
| `mundo.js` | o subsolo e as camadas |
| `estado-e-som.js` | estado do jogo e sons |
| `fluxo.js` | a cavada: pergunta, resposta, descida |
| `naja-e-roda-da-toca.js` | a Naja, a Roda da Toca e a Naja Party online |
| `menu.js` | menu ☰ |
| `vel-celular.js` | Velocidade no celular: teclado de números do jogo e desconto no tempo de resposta escrita (22/12) |
| `online-modos.js` | salas online, Masmorra e Velocidade |
| `botoes-e-paineis.js` | o que cada botão da tela inicial faz, temas da Livre, estatísticas e coleção |
| `laco.js` | partículas e o laço que desenha a tela |
| `config.js` | configurações e tradução da tela |
| `conquistas.js` | a lista de conquistas: o que pedir, quanto paga e o texto (22/12) |
| `v6-moedas-e-guarda-roupa.js` | moedas, loja, preços, guarda-roupa, a tela de conquistas |
| ~~`galera.js`~~, ~~`galera-retratos.js`~~ | os personagens do quito e dos amigos, tirados em 01/01/2027 a pedido do quito. Quem usava um volta pra toupeira sozinho. Os ganchos no `v6` e `v10` (`TOUPIX_GALERA`, `GALERA_RETRATO`, `cava`) ficaram: sem os arquivos não fazem nada, e o `gr-porta.js` usa a chamada do primeiro |
| `v7-arena-naja.js` … `v10-competitivo.js` | as melhorias das versões 7 a 10 |
| `nuvem.js` | código de jogador (progresso na nuvem) |
| `loja-confirma.js` | "Comprar X por N moedas?" |
| `missoes.js` | missões do dia: as três listas, os prêmios e o que cada uma conta (23/12) |
| `fim-da-cavada.js` | gráfico do fim da Cavada do Dia |
| `academico-confere.js` | Desafio Acadêmico: correção das respostas (aceita erro de digitação pequeno, recusa outro termo) |
| `academico-sala.js` | Desafio Acadêmico: a sala de aula em pixel art (Naja professora, bichos alunos) |
| `academico.js` | Desafio Acadêmico: o modo (matérias, tópicos, 5 vidas, ranking por matéria) e o botão na tela inicial |
| `cavada-lado.js` | Cavada Lado a Lado (16/12): a cavada diária vendo os outros cavarem do lado (fantasmas de quem já jogou + quem está jogando ao vivo), a pista, a lista no cartão e a classificação no fim |
| `fim-respostas.js` | fim da Cavada do Dia: a sua posição, as mais raras de hoje e o que os outros responderam em cada pergunta (22/12) |
| `musica.js` | música do menu, das camadas, da Velocidade e da Masmorra (22/12) |
| `instalar.js` | instalar o jogo na tela de início do celular: botão no menu ☰, passo a passo e faixa na tela inicial (22/12) |
| `banco-carrega.js` | baixa as perguntas com a tela inicial já aberta e segura os botões que precisam delas (23/12) |
| `firebase.js` | conexão com o Firebase |

## O jogo abre antes das perguntas (23/12)
A tela inicial abre primeiro, e o `js/banco-carrega.js` baixa e monta as perguntas enquanto a pessoa vê a abertura e o tutorial.
Se alguém aperta um botão que precisa de pergunta antes da hora, aparece um aviso com barrinha e o botão funciona sozinho quando dá.
- **Arquivo novo de pergunta**: entra na lista do `index.html` com `<script type="toupix/banco" src="dados-....js"></script>`.
  Sem esse `type`, as perguntas **não entram no jogo** (e aparece um erro `[banco]` no console).
- **Código de `js/` que usa pergunta logo ao carregar** (`DESC`, `DBY`, `BANCO`...): põe dentro de `BANCO_CARGA.quando(() => { ... })`.
  Dentro de botão não precisa: o clique já espera.
- **Arquivo de perguntas com trabalho pesado**: `BANCO_CARGA.etapa(function* nome(){ ... yield; ... })` e `data-etapa` na linha dele no `index.html`
  (hoje: `dados-ajustes.js`, `dados-novas.js` e `dados-varredura.js`). O `yield` deixa a tela respirar; os arquivos de baixo esperam a etapa acabar.
- **Botão novo que não precisa de pergunta**: pode entrar na lista `LIVRES` do `js/banco-carrega.js`, pra funcionar antes de elas chegarem.

## Cuidado ao mexer
- **A ordem dos `<script>` no `index.html` importa.** Um arquivo só pode usar, logo ao carregar, o que veio antes dele.
  (Dentro de um botão ou de uma função que roda depois, pode usar qualquer coisa.)
- Se alguém tem uma cópia antiga do `index.html` (com tudo dentro), **não suba ela por cima**: pegue a versão nova do GitHub primeiro
  e faça a mudança no arquivo certo da pasta `js/`.

## Ranking do Desafio Acadêmico (Firebase)
Fica em `academico/<matéria>/<jogador>` = `{ n: nome, a: acertos, t: hora }`. As regras novas estão no `database.rules.json`
(cada um só escreve o próprio, acertos de 1 a 500, e nunca pode baixar o recorde). Elas só valem depois de coladas
no console do Firebase (Realtime Database → Regras → Publicar).

## Cavada Lado a Lado (16/12)
**16/12: o quito pediu pra deixar o modo só no Naja Party**, então os botões do modo diário (tela inicial e menu ☰) estão desligados (`LADO_DIARIO = false` no começo do `js/cavada-lado.js`). O resto desta parte explica o modo diário, que continua no código. Uma por dia, 7 perguntas iguais pra todo mundo
(diferentes das da Cavada do Dia). O jogo é a Cavada do Dia de sempre (`fluxo.js`); o `cavada-lado.js` só troca as perguntas,
guarda o progresso em outro lugar (`digLado1`, então não mexe na Cavada do Dia, na sequência 🔥 nem na curva do dia) e desenha a pista.
- **Fantasma**: quem já jogou hoje. Quando você responde a pergunta 1, ele desce a pergunta 1 dele, e assim por diante.
- **Ao vivo** (bolinha verde): quem está jogando agora. Desce quando responde de verdade (mas nunca passa da pergunta em que você está).
- A resposta de cada um só aparece no cartão depois que você responde a mesma pergunta.
- Firebase: `lado/<dia>-<idioma>-<código das perguntas>/<jogador>` = `{ n: nome, r: "35x2" (raridade de cada resposta, x = não valeu), a: respostas, p: pontos, f: terminou, t: hora, ap: bicho e roupa }`.
  **As regras novas (`lado`) estão no `database.rules.json` e só valem depois de coladas no console do Firebase** (Realtime Database → Regras → Publicar).
  Sem elas o modo funciona, mas cada um cava sozinho (aparece "sem conexão").

### Lado a Lado no Naja Party (16/12)
Também é um modo da sala do Naja Party, que agora se chama **"⛏️ Corrida ao Núcleo"** (nome escolhido pelo quito em 16/12; no código continua `lado`). O líder escolhe o tempo por pergunta e quantas perguntas (7, 10, 15, 20, 30 ou 50, sorteadas do banco inteiro) e começa; todo mundo recebe as
mesmas perguntas na hora, cava no seu ritmo e vê os outros da sala na pista, ao vivo. Quando todos terminam, aparece o pódio
(quem cavou mais fundo ganha). O placar vai em `rooms/<sala>/live/<jogador>/c` (o mesmo lugar da Masmorra), então **não precisa de regra nova**.
O código fica no fim do `js/cavada-lado.js` (ele acrescenta o modo na lista `MODOS` do `online-modos.js`).

## Salas com até 20 pessoas (16/12)
O limite de gente numa sala online fica em `SALA_MAX` (`js/naja-e-roda-da-toca.js`), agora 20 (antes 8). As regras do Firebase não limitam.
Com muita gente, o lobby mostra cartões menores (5 por linha) e a roda da Naja Party usa lugares menores (`css/lado.css`).
No celular, a Naja Party com mais de 12 pessoas fica apertada; Masmorra, Velocidade e Corrida ao Núcleo cabem bem.

**Cenário da pista (16/12):** a pista desenha as camadas de verdade do jogo (terra, pedra, fósseis, cavernas, rio, gelo, cristais, magma, rocha-mãe, núcleo, outro lado) em pixel art, com o nome e a profundidade de cada camada, céu de noite com grama, túneis escuros com a luz do capacete, farelinho de terra enquanto cava e uma coroa em quem está mais fundo. O fundo fica guardado (`cenario()`) e só é redesenhado quando a escala muda.

## Dicionário repartido (20/12, teste no celular)
- `dicionario/`: o mesmo `dicionario-pt.txt`, repartido em 290 arquivos pelo começo da palavra sem acento (`ca.txt`, `es.txt`...), igual à pasta `flexoes/`.
  O jogo só baixa o pedaço da palavra digitada (e o das flexões, junto). O `dicionario-pt.txt` fica como a lista completa:
  se mudar ele, reparta de novo (cada palavra vai pro arquivo das 2 primeiras letras dela sem acento).

## Camadas com cara própria (20/12)
`js/camadas-vivas.js` (carrega depois do `terra-a.js`) desenha por cima de cada pedaço do subsolo o que a camada promete:
fósseis de verdade (dinossauro, amonite, trilobita, peixe, samambaia), cogumelos que brilham, morcegos e teias nas cavernas,
correntezas de água com peixe cego no rio subterrâneo, cristais de gelo e mamute congelado no gelo, tufos de cristais coloridos,
bolsões de lava e obsidiana no magma, quartzo, granito, granadas e diamantes na rocha-mãe, ferro derretido no núcleo e nuvens no outro lado.
Desenha uma vez só, dentro do pedaço que já fica guardado (não pesa por quadro). O `js/laco.js` deixa o rio, o gelo e os cristais um pouco menos escuros.
Pra desligar: `CAMADAS_VIVAS = false` no começo do arquivo.

## Pista da Corrida ao Núcleo e salas da Masmorra caprichadas (20/12)
- **Pista** (`cenario()` no `js/cavada-lado.js`): terra em faixas de tom onduladas (como no jogo), divisa marcada entre camadas,
  um desenho com a cara de cada camada (fósseis, cogumelos que brilham, água, gelo, cristais, lava, diamantes, núcleo, nuvens) e céu com morros, pinheiros e a cabana.
  Cada desenho vira uma imagem pequena uma vez só (`CEN_SPR`) e a pista continua só sendo refeita quando a escala muda.
- **Masmorra** (`masmorra-capricho.js`, carrega logo depois do `masmorra-arte.js`): mais detalhe no chão de cada sala
  (escudo e espada; poças, rato e algema; tapete, folhas, livro e vela; velas e flores murchas; moedas, pedras preciosas e baú),
  limo no pé da parede e rachaduras. Desenhado uma vez por sala. Pra desligar: `MASM_CAPRICHO = false`.
- A Cavada Livre usa o mesmo subsolo da Cavada do Dia, então já tem as camadas novas do `js/camadas-vivas.js`.

## Moedas, preços e conquistas (22/12)
- **Óculos e luz do capacete** (23/12): nenhum bicho usa óculos por padrão; os redondos são um item de rosto de graça. A lista `LUZ_MEIO` (`js/v6-moedas-e-guarda-roupa.js`) diz quem tem a luz no meio do capacete; hoje são as duas toupeiras.
- **Preços**: ficam na lista `GRUPOS` (`js/v6-moedas-e-guarda-roupa.js`); os da onça, tucano, boto, preguiça, mico, tamanduá, unicórnio e dragão ficam no `bichos-chibi.js`.
  Toda compra guarda quanto custou em `S.pago`, então mudar um preço nunca mexe no saldo de quem já comprou.
  O que foi comprado antes de 22/12 não tem `S.pago` e vale o preço da época (`PRECO_ANTES`). Não apague essa lista.
- **Conquistas**: ficam em `js/conquistas.js`. Nunca troque o `id` de uma conquista que já saiu (é ele que diz quem já ganhou). As que contam coisas guardadas
  (cavadas, dias seguidos, coleção...) valem pra quem já tinha cumprido: a pessoa recebe quando abre o jogo.

## Masmorra: respostas extras e chefão (23/12)
- **Respostas extras**: abriu a porta e ainda tem gente respondendo? A pessoa continua respondendo a mesma pergunta até o andar fechar.
  Cada extra vale metade dos pontos dela, sem o multiplicador da porta (`masmPtsExtra`), e não custa vida.
- **Chefão a cada 5 andares** (`CHEFE_CADA`): uma pergunta só pra sala toda, 32 s. Cada resposta diferente tira vida dele (`GOLPE`, pela raridade) e vale os pontos dela.
  Quem está sem vidas também ataca. Venceram: +100 (`CHEFE_PREMIO`) pra quem acertou alguma, e quem morreu volta com 1 vida. Perderam: −1 vida.
  A vida dele cresce com o número de jogadores (`vidaChefe`). Com menos de 15 s de partida, o andar é normal.
- O chefão é sorteado, sem repetir na partida: Medusa, Minotauro e Leviatã (id `ness`; `LISTA`, no `masmorra-chefe.js`). Cada um tem duas poses parado e uma de boca aberta.
- Na tela: a sala escurece um pouco, aparece a sombra dele, ele urra e se mostra, e chega mais perto conforme o tempo acaba. Com "menos animação", ele só aparece.
- Onde fica: a regra e os números em `masmorra-juntos.js`; o desenho dos bichos em `masmorra-chefe.js`; a luta na tela em `masmorra-cena.js` (`chefe...`);
  o que a pessoa digita em `js/online-modos.js` (`masmLuta`, `masmExtra`). Usa os mesmos lugares do Firebase, **não precisa de regra nova**.

## Masmorra: só chefões, com combos de pôquer (24/12)
- **Duas versões no jogo.** `MASM_VERSAO` (`masmorra-poker.js`): "chefes" é a nova, "portas" é a de antes, inteira. `?masmorra=chefes` ou `?masmorra=portas` no link troca só pra quem abriu;
  quem manda é o celular do **líder** da sala (`game.m.pk`), os outros seguem.
- **Rodada**: uma pergunta pra sala toda, 25 s. Cada resposta certa vira uma carta da raridade dela. O melhor combo da mesa bate junto, multiplicado (`MAOS`), e as outras cartas batem sozinhas (`VALOR`).
- **Vidas** (pedido do quito depois do primeiro jogo com amigos): cada erro tira 1 ❤, em qualquer andar. Erra quem está na mira e não se defende e, em grupo, quem não joga nenhuma carta (e o carvão do Krampus). Quem se defendeu nunca perde vida. Da rodada 6 em diante (`FURIA`; no Cérbero, da 4) ele mira em todo mundo. A tela diz quem perdeu e por quê (`mesaNomes`, `mPq…`).
- **Cartas que chegam tarde**: o tempo de quem joga acaba antes do tempo do líder (`MARGEM_MS`, 3 s), e cada um avisa que acabou (`h.z`); quando todos avisam, a rodada fecha sem esperar. O que estava digitado no fim do tempo é enviado sozinho. Duas pessoas com a mesma resposta: a carta bate uma vez só, mas defende as duas (`m.g[k] = [raridade, dono, [outros]]`, `deu`).
- **Caça-níqueis** a cada 2 chefões (`ROLETA_CADA`): 3 itens, a sala vota, o mais votado vale pra todos; empate é sorteado entre os empatados. Não tem ligação nenhuma com moedas. A tela é o `js/masmorra-roleta.js`: a máquina é desenhada por código no tamanho da tela (`maquina`, parada; `maqAnima`, o que se mexe) e os três rolos são botões de verdade.
- **Os 42 itens** (24/12 e 28/12, `ITENS`): ACUMULAM: valem até o fim da partida, e tirar o mesmo de novo sobe o nível (`it[uid][item]` = nível, até o `MAXIMO`; no máximo, sai do sorteio). Os números são os do nível 1. escudo (segura o próximo golpe, até usar), veneno (`VENENO`, −8% da vida dele por rodada), força (cartas +50%), carta (+1 resposta), vida (+1 ❤ na hora), ampulheta (`TEMPO`, +8 s por rodada), trevo (COMUM vira RARA, menos na Cuca), coroa (`COROA`, combo multiplica +1), bomba (`BOMBA`, todo chefão chega sem 10% da vida), cálice (+1 ❤ a cada chefão), gelo (ele não ataca na 1ª rodada; os cristais são o `chefeGelo` do `masmorra-cena.js`) e fênix (quem ia cair fica com 1 ❤, até usar). Os 14 seguintes: raio (a 1ª rodada bate em dobro), dado (cada carta tem chance de subir uma raridade; sai da própria resposta, então é igual em todos os celulares), espelho (`ESPELHO`, golpe defendido devolve 6% da vida dele), armadura (cabe mais 1 ❤ e ele já vem, `m.vm`, até `VIDAS_TETO`), capa (`CAPA`, 40% de chance de ele errar), lupa (dica de uma resposta rara), martelo (cartas fora do combo batem em dobro), diamante (MÍTICA pra cima em dobro), pimenta (`PIMENTA`, cada carta +12), foice (`FOICE`, com 15% da vida ele cai), amuleto (`m.am`, o próximo chefão chega sem o poder), presas (TRINCA ou melhor devolve 1 ❤, uma vez por chefão), elmo (até COMUM defende) e bumerangue (`BUMERANGUE`, 25% do golpe volta na rodada seguinte).
  Os 8 seguintes (vieram com as salas surpresa): coringa (toda rodada já começa com uma carta na mesa, RARA, ÉPICA ou MÍTICA pelo nível; é a carta `kj`, de dono `"@"`), tambor (`TAMBOR`, o golpe cresce 15% por rodada), ímã (a carta solta mais forte entra no combo), dragãozinho (`dragaoDe`, bate junto e cresce a cada chefão), mapa (sempre tem sala surpresa) e, só em grupo (`SO_GRUPO`), corrente (ele mira em 1 a menos), trombeta (`TROMBETA`, todo mundo jogou = golpe 30% maior) e flauta (`FLAUTA`, a fúria demora 2 rodadas a mais).
  Os 8 de 28/12 (pedido do quito): bota (a 1ª carta da pessoa na rodada bate 50% a mais), dicionário (resposta com 8 letras ou mais bate 25% a mais), camaleão (a carta solta mais fraca muda de cor se isso melhorar o combo), prisma (3 raridades na mesa: +20%), sino (a cada 3 rodadas contra o mesmo chefão, golpe em dobro), cronômetro (todo mundo jogou antes da hora: cada segundo que sobrou tira vida dele), cofrinho (a loja cobra metade e aparece mais) e, só em grupo, guarda-chuva (quem joga ÉPICA cobre 1 pessoa que não se defendeu).
  Item novo: a regra no `masmorra-poker.js`; o desenho (`ROL_ICO`), o nome (`mIt_`), o efeito (`mItd_`) e quanto dura (`ROL_DURA`) no `js/masmorra-roleta.js`. A força de cada um foi acertada por simulação: todos ajudam um pouco, nenhum decide sozinho.
- Perguntas: do banco geral, só as que têm bastante resposta em todas as raridades (`mesaBanco`). A vida do chefão (`vidaChefe`) foi acertada por simulação: umas 3 a 8 rodadas no começo, conforme a sala joga. Desde 28/12 (pedido do quito) nenhum chefão tem menos de 500 (`VIDA_MIN`): sozinho começa em 500, em 2 pessoas em 890, em 3 em 1.520 e em 4 em 1.990 (`VIDA_INI`), e sobe uns 10% por andar (`VIDA_ANDAR`). Lá no fundo passa a valer a curva antiga (`FUNDO`), que multiplica por `VIDA_SOBE` a cada andar, porque os itens acumulam e a partida não tem tempo. Nas contas, um grupo de 2 a 4 que joga fraco derruba uns 7 chefões e o médio uns 18. Em 28/12 entrou a **fama** (`famaDe`, `m.br`): sala que derruba em 1, 2 ou 3 rodadas faz o próximo chegar com mais vida (`FAMA` por passo, até `FAMA_MAX` passos), e luta que passa de 6 rodadas baixa um passo. Também entrou o **cansaço** (`cansaco`): da rodada 4 em diante o golpe da turma ganha 50% por rodada, até o dobro, pra luta nenhuma ficar arrastada.
- **Celular deitado** (28/12): a pergunta fica na metade esquerda, com a resposta dentro da caixa (o teclado aberto cobre a metade de baixo da tela), e o chefão ocupa a direita com a altura toda. Quem decide é `deitada()`, no `masmorra-cena.js`; a sala é desenhada mais larga do que a tela pra o meio dela cair na direita (`largura`, `DEITA_MEIO`). O CSS é o `masmDeita`, no `js/masmorra-mesa.js`.
- Cada chefão luta no **lugar dele** (Tengu no templo, Cérbero no inferno, Hidra na floresta, Corpo-Seco no cemitério...): `masmorra-lugares.js`, um desenho por id em `LUGAR`, feito por código só quando ele aparece. Sem lugar pro id, volta a sala de pedra. No mar do Leviatã e do Kraken e no rio da Iara cada toupeira fica num barco (`MASM_LUGAR.barco`, balançado no `masmorra-cena.js`, `J.mar`). Na versão com portas nada muda.
- **Ataque próprio** (`masmorra-golpes.js`, `GOLPE` por id): os 48 têm o seu (Mula cospe fogo, Medusa petrifica, Minotauro gira o machado em meia volta, Esfinge tranca numa pirâmide...). O Minotauro tem imagens a mais só pro golpe (mãos na frente, só as mãos, sem o machado e o machado sozinho: `bracos` e `arma` na `LISTA` do `masmorra-chefe.js`), e a lâmina solta uma meia-lua pra cada alvo quando aponta pra ele (`quando`; o machado nunca estica), e quem não é alvo pula (`salta`). É só desenho, não muda o dano; chefão novo sem golpe dá o bote de sempre.
- **Entrada e derrota** (`masmorra-atos.js`, `ATO` por id): cada um chega (0,9 s) e cai (1,7 s) do seu jeito (Medusa vira pedra e quebra, Chupa-Cabra é levado por um disco voador...). Só desenho. Com "menos animação", ou sem ato, ele aparece e some do jeito simples.
- **Som de cada chefão** (`js/masmorra-sons.js`, `VOZ` por id): chegada, grito, ataque, impacto e queda, sintetizados na hora, sem arquivo. As vozes saem do `s.goela` (cordas vocais + boca, ponto por ponto) com os números de `TIMBRE`. `VOL` acerta o volume de cada um. Chefão sem som próprio usa o urro de sempre. A versão com portas continua com o urro.
- **Poder de cada chefão** (24/12): cada um muda UMA regra da luta (Medusa petrifica a carta mais forte, Tengu leva embora a carta mais fraca que a anterior, Mula queima a pergunta, Esfinge mostra a pergunta em símbolos que se revelam em 8 s...). A regra e a vida (`hp`) ficam em `PODER`, no `masmorra-poker.js` (a conta é a `bate`); o nome e a frase, em `PODER_TXT`, no `js/masmorra-mesa.js`. Vai em `game.m.po`; chefão sem entrada luta sem poder. A vida foi acertada por simulação, pra todas as lutas durarem parecido.
  28/12 (o quito achou vários parecidos): 9 trocaram de poder (Minotauro encara uma pessoa, Leviatã premia quem joga nos primeiros 8 s, Hidra perde no máximo um terço por golpe, Cérbero dorme numa rodada e morde todo mundo na outra, Tengu, Pé-Grande quer resposta comprida, Corpo-Seco seca uma letra, Golem tem uma letra mágica, Mantícora gruda na mira) e chegaram 6 chefões com poder próprio (Anúbis, Fafnir, Iara, Curupira, Quetzalcóatl, Baba Yaga). Sozinho, quem precisa de mais gente usa o `PODER_SO`.
  Poder que olha a resposta (rápida, comprida, letra...) usa a **marca**: o celular de quem jogou confere (`MASM_POKER.bitsDe`) e manda em `live/ID/c.h.m`; na mesa ela é o 4º campo da carta (`g[k] = [raridade, uid, outros, marca]`). A letra ou o tamanho da rodada é a **pista** (`m.pi`), que o líder tira da lista da própria pergunta (`mesaPista`), pra sempre ter resposta que serve. O que muda no desenho do chefão por causa do poder (Cérbero dormindo, letra na testa do Golem, sol, lua e noite, a casa de costas, os terços na barra da Hidra) é o `mesaSinal` no `js/masmorra-mesa.js` e o `chefeSinal` no `masmorra-cena.js`; `costas: true` na `LISTA` faz o chefão ter um segundo desenho (`D.braco === 9`).
- **Os deuses** (28/12, pedido do quito): a cada 5 andares (`DEUS_CADA`) o chefão é um deus, sorteado entre os da lista `DEUSES`, no `masmorra-poker.js`; nos outros andares nunca aparece um. Deus tem 1,5 vez a vida (`DEUS_VIDA`), barra dourada e uma faixa com o nome dele na chegada (`faixaDeus`, no `masmorra-cena.js`). O líder grava `m.de = 1`. Deus novo: entra na `DEUSES` e em todos os lugares de um chefão normal (desenho, lugar, golpe, ato, som, poder, item e álbum).
  Poderes que pedem algo a mais: **Zeus e Saci** marcam uma carta pela ordem em que ela cai (`ordem`; o líder põe o bit 8 em `g[k][3]`); **Hades** traz de volta a melhor carta da rodada passada (a carta `ka`, de dono `@`); **Thor** repete 30% do golpe anterior (`h.th`); **Loki** troca a pergunta na metade da rodada (`m.q` tem duas, e a carta da segunda é `q<posição>`; `mesaTroca`); **Basilisco** abre e fecha o olho no mesmo compasso em todo celular (`olhoAberto`, `mesaOlho`); **Oni** aposta uma meta de dano (`m.mt`); **Poseidon** encurta cada rodada (`mare`).
  Leva 2 (28/12): **Hermes** começa com pouco tempo e cada carta na mesa empurra o relógio de todo mundo (`corre` e `seg`; o líder soma no `m.t`, e cada celular já soma na hora, `mesaCorre`); **Apolo** mostra a pergunta da rodada seguinte (`profecia`, `m.q[1]`); **Ares** faz bater em dobro quem ele acertou na rodada passada (`vinga`, `m.vg`); **Gaia** põe na mesa uma carta que sobe uma raridade por rodada (`arvore`, a carta `kg`, de dono `@`); **Cronos** esconde o relógio e sorteia a duração da rodada (`tela: "hora"`, `m.sg`, CSS `masmHora`); **Atlas** guarda o golpe da rodada ímpar e soma no da par (`segura`, `m.gd`). O **Tifão** é monstro (andar normal, mas do tamanho de um deus): a cada rodada o `m.po` vira o poder de outro monstro da lista `IMITA` (`m.im = 1`).
  Leva 3 (28/12), nórdicos e egípcios: **Odin** tira 1 carta de cada um e as outras batem em dobro (`menos`, `forte`); **Hela** alterna, carta em posição ímpar na mesa bate em dobro e em posição par bate metade (`impar`; o líder marca a ímpar com o bit 8); **Tyr** só deixa o combo bater, 50% mais forte (`mao`); **Jormungandr** dá o triplo pra resposta que começa com a última letra da anterior da pessoa (marca `cauda`); **Rá** dá o dobro pra carta jogada com o sol no alto, no meio da rodada (marca `zenite`, `ZENITE`, o sol é o sinal `zenite` da cena e a caixa fica dourada, CSS `masmZen`); **Osíris** deixa cada pessoa 25% mais forte por ❤ que falta nela no começo da rodada (`falta`, `m.fa`); **Seth** sobe ou desce uma raridade de cada carta (`caos`, um sorteio tirado da resposta e da rodada, igual em todo celular); **Thoth** dá o dobro pra letra inicial que a pessoa ainda não usou na luta (marca `nova`, a lista fica em `RACE.mesa.ini`).
  Leva 4 (28/12), japoneses e indianos: **Amaterasu** põe na mesa uma cópia da carta mais forte (`espelha`, a carta `ke`, de dono `@`, feita na `comEspelho`; a tela e o líder usam a mesma); **Susanoo** perde uma cabeça da serpente por combo, duas se for TRINCA ou melhor, e cada uma deixa os golpes 10% mais fortes (`corta`, `m.cb`); **Tsukuyomi** faz cada carta bater 20% mais que a anterior, até a 6ª (`fases`; o líder grava o lugar dela do bit 16 pra cima em `g[k][3]`); **Raijin** dá o dobro pra carta que cai até 5 s depois da última da mesa (marca `batida`, `RACE.mesa.ba`, CSS `masmBate`); **Fujin** leva as letras de quem para de digitar (`tela: "vento"`, `mesaVento`); **Izanagi e Izanami** dão 1 carta a mais numa rodada e tiram 1 na outra (`casal`); **Brahma** faz duas perguntas juntas (`duas`, `m.q` tem duas, a carta da segunda é `q<posição>`; o `js/fluxo.js` chama a `mesaQual` pra saber de qual pergunta é a resposta); **Shiva** queima as COMUM, e cada uma deixa o golpe 25% mais forte (`queima`); **Ganesha** mostra uma letra de uma resposta boa a cada erro (`tela: "dica"`, `mesaCaminho`).
  Leva 5 (28/12), quatro monstros de lenda (andar normal, desenhados com o capricho dos deuses): **El Silbón** esconde em quem mirou (`tela: "silencio"`, na `mesaMira`), menos quando é todo mundo, e sozinho some com o relógio; **Loira do Banheiro** mostra a pergunta espelhada (`tela: "espelho"`, CSS `masmEspelho`); o **monstro do lago Ness** (id `lagoness`; o id `ness` é o Leviatã) mergulha depois de uma TRINCA ou melhor, e na rodada seguinte COMUM e RARA batem metade (`mergulha`, `m.mg`, sinal `mergulho` da cena); a **Banshee** grita na metade da rodada, e o líder põe na mira quem ainda não jogou carta (`grita`, `m.gt`, `mesaGrito`), e sozinho o grito embaralha as letras da pergunta (`tela: "grito"`, `gritoTxt`).
  **Fenrir** (28/12): a fita que prende ele tem 6 fios, um pra cada raridade. Raridade que cai na mesa pela primeira vez na luta amarra o fio dela, e cada fio deixa os próximos golpes 15% mais fortes (`nos`, `m.no` com um bit por raridade, `fiosDe`; o que amarrou na rodada vai em `h.fi`). A caixa diz quais raridades faltam (`mesaFalta`).
  Os nove deuses da leva 4 são de religiões vivas: no fim da luta eles não caem. Abençoam o grupo, sobem na luz, e o texto é o da `mesaVitoria` (lista `MESA_BENCAO`, no `js/masmorra-mesa.js`).
- **A presença dos deuses** (28/12, pedido do quito: "almighty", "majestoso e marcante"): deus não usa a entrada, a queda nem a trajetória de ataque dos monstros. `masmorra-divino.js` é o motor (chegada de 2,7 s, ataque e despedida de tela cheia, olhos acesos, o que roda em volta dos pés, o que levita, e o modo leve sozinho em aparelho lento) e tem o Zeus, o único com auréola. `masmorra-deuses.js` tem a **marca** dos outros, cada um com a sua: Poseidon, uma onda gigante atrás dele e outra menor ao longe; Hades, muralha de fogo azul e pilares de caveira; Atena, coruja de luz e lanças; Thor, furacão e o raio que cai no martelo; Loki, cópias falsas (só o corpo dele, sem a árvore: `so: true` na lista); Anúbis, pirâmide e obeliscos; Quetzalcóatl, leque de penas. `masmorra-deuses-gregos.js` tem a segunda leva: Hermes, duas serpentes de luz e cartas voando; Apolo, sol e lira do tamanho da sala; Ares, leque de espadas; Gaia, a árvore do mundo; Cronos, o relógio gigante; Atlas, os planetas em órbita; e o Tifão, mais seis pescoços saindo do vulcão. Ele usa as peças do `masmorra-deuses.js` (`PECAS`) e vem depois dele no `index.html`. `masmorra-deuses-nordicos.js`: Odin, círculo de runas, corvos e o olho; Hela, leque de cristais e almas; Tyr, o escudo gigante (que cai em cima da sala no ataque) e a parede de escudos; Fenrir, a lua mordida e as correntes arrebentadas; Jormungandr, as voltas da serpente e o mar. `masmorra-deuses-egito.js`: Rá, as asas do sol e a barca; Osíris, cajado, mangual e rio de estrelas; Seth, a cara e as mãos de areia; Thoth, o livro aberto, as luas e as letras. `masmorra-deuses-japao.js`: Amaterasu, o portal gigante e as fitas; Susanoo, duas ondas e as oito cabeças; Tsukuyomi, a lua que muda de fase; Raijin, a roda de tambores; Fujin, os redemoinhos; Izanagi e Izanami, a roda do dia e da noite e as ilhas. `masmorra-deuses-india.js`: Brahma, o lótus e os planetas; Shiva, a roda de fogo; Ganesha, a mandala de flores. Todos dividem `PECAS`, então a ordem no `index.html` importa (gregos, nórdicos, egito, japão, índia).
  **Seis deuses refeitos** (28/12, pedido do quito: "mto parecidos", com fotos de referência): cada um tem a própria silhueta, pra dar pra saber quem é de longe. Zeus no pico da montanha, com a águia no ombro; Poseidon surfando a onda, inclinado, com o tridente atravessado; Hades alto e pálido, de capa roxa e bidente (o Cérbero saiu, pedido do quito); Atena de vestido longo, com a coruja voando; Thor na carroça puxada pelos dois bodes; Loki encostado na árvore, com a serpente. As fotos serviram só de ideia de pose: o desenho é nosso, e nenhuma foto entra no jogo. **Regra pra deus novo: não repetir a mesma pose de frente com capa e cajado.** As peças deles (pano ao vento, água, espuma, cachos, asa, rochas, bode) ficam no `masmorra-chefe.js`, logo antes do Zeus. Na lista, `some: 24` apaga aos poucos as últimas linhas do desenho (nuvem, água e pedra não terminam numa linha reta); no `D.novo`, `olhar` é o tamanho do clarão dos olhos.

  **Mais catorze refeitos** (28/12, mais fotos do quito): Odin no trono, com os corvos e a lança; Hela de galhada enorme e capa preta; Tyr de elmo de chifre, escudo e lança; Hermes no meio do pulo; Apolo puxando o arco, com a serpente enrolada; Ares de capa rasgada, com a espada em brasa; Gaia feita de raiz, folha e flor; Cronos, um titã de pedra; Atlas de joelho, com a Terra nas costas; Tifão de asas e cauda de cobra; Amaterasu de quimono bordado; Susanoo no meio da serpente; Izanagi e Izanami juntos, com a lança. **Tyr e Fenrir viraram dois chefões separados** (pedido do quito): o Fenrir é monstro de andar normal, do tamanho de um deus e com o motor dos deuses, como o Tifão. As peças novas ficam no `masmorra-chefe.js`, antes do desenho que usa: `vesteJ` (pano pregueado e bordado), `florJ` e `fitaV` (fita que torce). No `D.novo`, `desce: true` faz ele afundar no fim em vez de subir.

  **Eles se movem** (28/12, pedido do quito: "que ele se movimente, não fique parado por aí" e mais fluidez nos ataques): `masmorra-corpo.js` diz como cada deus mexe o corpo. A imagem é desenhada em fatias (`desenha`), então ela estica, amassa, inclina e balança sem precisar de outro desenho. `ANDA` é o passeio dele durante a rodada (voa, surfa, anda, ronda, dança ou balança no lugar), `MOVE` é o corpo no ataque, `ameaca` é um pedaço do golpe de tempos em tempos, `apanha` é o tranco de quem levou carta, `chega` e `parte` são a entrada e a despedida, `camera` aproxima a sala na pancada (só CSS nos dois canvas). Quem junta tudo é a `passeia`, no `masmorra-cena.js`. Cada movimento é uma lista de `[ms, valor, jeito]`, lida pela `trilha`. O ataque inteiro é contínuo: prepara, solta aos 660 ms, acerta aos 820 (`CORTE`, no `masmorra-divino.js`); nada aparece do nada. Poseidon, Tyr, Fenrir, Loki, Gaia e Ares têm o ataque feito à parte (`ataque`, na ficha do deus), e Poseidon, Loki e Tyr também a despedida (`some`). A barra de vida some enquanto ele ataca. Com "menos animação" ele fica parado, como antes. O guardado das imagens (`pronto`) é um só pros arquivos todos: dois deuses não podem usar o mesmo nome.

  **O cenário fica parado** (28/12, pedido do quito: "o fundo deles se move junto, fica esquisito"): só o corpo anda. No desenho do deus, o que é lugar e não é dele (a árvore do Loki, o pico do Zeus, o trono do Odin, a nuvem, o sol, o lótus) vem depois de um `D.cena(1)` (atrás dele) ou `D.cena(2)` (na frente), e `D.cena(0)` volta pro corpo. O `imagens` devolve três imagens: `img` (o corpo), `fundo` e `diante`; o álbum (`retrato`) continua com tudo junto. No `masmorra-divino.js`, `cenario` desenha as duas camadas, e tudo que fica em volta (`marca`, `diante`, o anel dos pés, as pedras) usa a casa dele (`o.casa`, parada). Pra seguir o corpo, use `K.em(u, v)`. O terceiro número da `ANDA` (`masmorra-corpo.js`) é até onde ele anda: 0 pra quem está sentado, de joelho ou de raiz no chão.

  **A segunda fase** (28/12, pedido do quito: "na metade da vida, o deus fica furioso, muda o visual e troca de poder"): quando a vida de um deus passa da metade (`IRA_EM`), a rodada termina com a virada e o poder dele vira o `"<id>2"` até o fim da luta. Na rodada da virada ele não cai: segura em 40% (`IRA_SEGURA`), pra segunda fase sempre acontecer. A regra e os 31 poderes ficam na tabela `IRA`, no `masmorra-poker.js` (`m.f2` = rodada em que ela começou, `m.h.vr` = é a rodada da virada, `IRA_MS` a mais na tela); os textos, no `PODER_TXT` com o mesmo `"<id>2"` (pt e en), no `js/masmorra-mesa.js`. Loki imita o poder de um chefão diferente por rodada (`m.im`). Com o amuleto o poder continua desligado, só o visual muda. O desenho é o `masmorra-ira.js`: o corpo é o mesmo, pintado de novo ponto por ponto (`pele`), com veias de luz e contorno aceso; a sala muda de cor (`sala`), e cada um tem a aura, o sinal atrás e o tempo dele. A presença furiosa é uma irmã no `masmorra-divino.js`, também com o nome `"<id>2"`. O corpo novo fica pronto aos poucos nos momentos calmos da primeira fase (`prepara`), pra virada não engasgar. A cena é a `chefeVira`, no `masmorra-cena.js` (o estouro é aos 1750 ms, `TROCA`); quem entra na sala depois já vê ele furioso (`chefeIra`). O som é o momento `"vira"` do `js/masmorra-sons.js`. Os deuses de religiões vivas não ficam "com raiva": a faixa diz "O PODER TODO DE ..." (lista `MESA_BENCAO`) e eles só ganham mais luz.

  Deus novo: o desenho no `masmorra-chefe.js` com `lg: 400` e `zoom: 3` (é o tamanho de deus), e uma entrada `D.novo(id, {...})` no `masmorra-deuses.js` ou num arquivo novo da leva (o começo do arquivo explica cada peça). No `masmorra-golpes.js` ele só precisa do que acontece com a toupeira (`viaja` vazio), e não precisa de entrada no `masmorra-atos.js`. Pra segunda fase: uma linha na `IRA` do `masmorra-poker.js`, o texto `"<id>2"` nas duas línguas e uma linha na `IRA` do `masmorra-ira.js`.
- **Item de cada chefão** (24/12, pedido do quito): quem bateu no chefão que caiu tem 10% de chance (`PREMIO_CHANCE`; era 1% até 28/12, o quito pediu pra subir) de ganhar o item dele: 43 dão um item de vestir (machado do Minotauro, cabeça da Medusa, asas do Quetzalcóatl, escudo do Tyr...) e 27 dão um mascote (Leviatã, Kraken, Kitsune, Hidra, Cérbero, Chupa-cabra, Boitatá, Fênix, Quimera, Mantícora, Fafnir, o caititu do Curupira e a cabaninha da Baba Yaga, a corujinha de Atena, o Mini Lobisomem, o Mini Basilisco, o brotinho da Gaia, o planetinha do Atlas, o vulcãozinho do Tifão, o corvinho do Odin, o filhote de Fenrir, o coelho da lua do Tsukuyomi, a ilhinha de Izanagi e Izanami, o cisne do Brahma, o ratinho do Ganesha, a Mini Nessie e a Mini Banshee). O sorteio é de cada um, no aparelho de cada um; vale em grupo, sozinho e na versão com portas; quem já tem não sorteia de novo. Não vale moeda e não dá pra comprar. O sorteio, o cartão e o aviso pra sala (`live/<eu>/c.it`) ficam no `js/masmorra-premio.js`; os 70 desenhos e nomes, no `masmorra-itens.js` (um por id em `ITENS`; o topo do arquivo explica as peças). O mascote é um grupo do guarda-roupa como os outros (`mascote`, em `GRUPOS`), então combina com chapéu e roupa; ele é pintado dentro do desenho do bicho (`colaMascote`), por isso aparece em todo lugar onde o bicho aparece, e vai agarrado nas costas quando o bicho cava. No guarda-roupa eles ficam no fim de cada aba, com cadeado e o nome do chefão (`GRUPOS`: `[id, 0, chefão]`), e são guardados em `S.itens`, que já vai pra nuvem.
- **Álbum dos chefões** (24/12, pedido do quito; `js/masmorra-album.js`): todos os chefões (primeiro os deuses), quem a pessoa já venceu (colorido, no lugar dele, com história e poder), quem falta (só a sombra) e o item ou mascote de cada um. Abre pelo botão ÁLBUM do painel da Masmorra e da tela final de quem jogou sozinho. Conta a vitória de quem jogou carta na luta, sozinho e em grupo (`albumConta`, no `masmLutaRes`), em `V6.S.chefes`, que vai pra nuvem com o guarda-roupa. Não dá moeda. Chefão novo precisa entrar em `ALB_ORDEM` e ganhar uma história em `ALB_HIST` (pt e en); se o texto do poder fala da rodada, também uma frase geral em `ALB_PODER`.
- **A mira** (24/12): se o chefão continua de pé, ele ataca em toda rodada. No começo dela ele mira em metade da sala (`m.al`; quem foi mirado menos vezes vai primeiro, `m.mk`), e quem está na mira se defende com RARA ou melhor, em todos os andares (`defesa`; pedido do quito: ÉPICA pra cima ficava difícil demais). O que aperta do andar 6 em diante (`CALMA`) é o tempo da rodada, 1 s a menos por andar até 12 s (`segDe`), e a mira, que vai pegando mais gente (`alvosDe`). Sem isso a partida não acabava nunca. A regra é a `mira` no `masmorra-poker.js`; o aviso é a `mesaMira`, no `js/masmorra-mesa.js`; a marca em volta da toupeira é a `marcaMira`, no `masmorra-cena.js`.
- **Sem tempo de partida** (24/12, pedido do quito): na versão só de chefões `game.cfg.tempo` é 0, e a partida só acaba quando todo mundo cai ou o líder aperta ENCERRAR (`#oEncerra`, no `js/online-modos.js`; dois toques). `game.fim` continua no banco, 24 h à frente, só pra quem estiver com a página aberta de antes. No fim a sala escurece (`MASM_CENA.apaga`); as grades (`MASM_CENA.fecha`) e o relógio são só da versão com portas.
- **Sozinho** (24/12, `js/masmorra-so.js`): botão MASMORRA no "Mais modos", com "jogar sozinho" e "com amigos" (que abre a sala já na Masmorra). A luta é a mesma, com 5 vidas (`SO_VIDAS`; eram 3 até a vida dos chefões subir) e sem tempo de partida; vale quantos chefões a pessoa derruba. A sala mora na memória do aparelho (`rooms/SOLO`): enquanto `ON.solo` está ligado, `FB` é um banco de mentira, então não grava nada no Firebase e funciona sem internet. O relógio para quando a pessoa troca de aba. Recorde em `localStorage.tpMasmSo`; não dá moeda. A vida do chefão pra uma pessoa está no `vidaChefe` (n = 1), acertada por simulação: quem joga fraco derruba uns 2 e o médio uns 17. Na Raiva do Cérbero, sozinho (`m.so`), a rodada fica mais curta, porque não tem mais ninguém pra ele mirar.
- **Salas surpresa** (24/12, pedido do quito): nos andares sem caça-níqueis, 70% de chance (`SALA_CHANCE`) de ter uma sala antes do próximo chefão, nunca a mesma duas vezes seguidas. A regra é a `sorteiaSala` e a `apuraSala`, no `masmorra-poker.js` (fases `sala` e `saiu`, em `m.sl` e `m.sr`); a tela, os desenhos e os textos (`mSl_`), no `js/masmorra-salas.js`. Cada um escolhe a sua, pelo mesmo `live/ID/c.vt` do voto do caça-níqueis (`PASSA` = não quis).
  Baús: um tem ❤, um tem item e um é mímico (morde 1 ❤, mas nunca derruba). Loja do Sapo: paga com os pontos da partida, nunca com moeda; quem desconta é o celular de quem comprou (`precoDe` sobe com o andar). Fonte: +1 ❤ ou um escudo. Altar: a sala vota se leva um item agora e enfrenta o próximo chefão com 20% mais vida (`PACTO`, `m.pa` e `m.pc`). O que uma pessoa ganha sozinha só pode ser item que vale pra ela (`PESSOAIS`).
- Onde fica: regra em `masmorra-poker.js`; tela e digitação em `js/masmorra-mesa.js`; caça-níqueis em `js/masmorra-roleta.js`; salas surpresa em `js/masmorra-salas.js`; bichos em `masmorra-chefe.js` (`NOVOS`: Ciclope, Centímano, Kitsune, Kappa, Hidra, Cérbero, Tengu, Mapinguari, Pé-Grande, Chupa-Cabra, Mula sem Cabeça, Boitatá, Cuca, Corpo-Seco, Esfinge, Quimera, Kraken, Fênix, Golem de Pedra, Wendigo, Mantícora, Anúbis, Fafnir, Iara, Curupira, Quetzalcóatl, Baba Yaga, Zeus, Poseidon, Hades, Atena, Thor, Loki, Saci, Lobisomem, Basilisco, Oni). Usa os mesmos lugares do Firebase, **não precisa de regra nova**.

## Missões do dia (23/12)
- `js/missoes.js` + `css/missoes.css`. Três por dia, iguais pra todo mundo, uma de cada lista (`MISSOES_FACIL`, `MISSOES_MEDIA`, `MISSOES_OUTRA`): 15, 25 e 35 moedas, mais 25 por fazer as três.
  Ficam no botão MISSÕES da tela inicial, em cima das conquistas (é o mesmo painel). Pra desligar: `MISSOES_LIGADAS = false`.
- O andamento fica em `digMissao` e vai pra nuvem. Dois celulares no mesmo dia: vale o maior de cada missão.
- **O presente de 2.000 moedas acabou** (23/12): jogador novo começa com 0. Quem já tinha recebido fica com tudo, porque as moedas já estão somadas em `S.ganhou`.

## Ajustes pro celular (22/12)
- `css/celular.css` (carrega por último): no celular, textos longos em letra comum (Rubik); títulos, números e botões continuam em pixel.
  Quem preferir tudo em pixel escolhe "Pixel" em Configurações > Fonte. No computador nada muda.
- **Profundidade**: cada raridade tem os seus metros (`m`, na lista `TIERS` do `js/perguntas.js`), separados dos pontos: veja "A queda de cada resposta".
  A profundidade de uma cavada é sempre `fundoDoLog(log)`. Nunca escreva `score` vezes alguma coisa.
  Os recordes antigos (contados a 10) são convertidos uma vez por `converteMetros`, também quando juntam com a nuvem.
- **Compartilhar**: COMPARTILHAR e VOLTAR (`#eAcoes`) ficam presos embaixo do painel do fim. No celular o toque abre direto o
  compartilhar do aparelho, com a imagem e o link do jogo; no computador abre o painel de antes.
- **Tela inicial**: no celular saíram o botão do cenário e o atalho da Coleção (os dois estão no ☰). O aviso do modo silencioso
  do iPhone só aparece na tela inicial, embaixo do título.

## Tela de resultado da Cavada do Dia (22/12)
- `js/fim-respostas.js` + `css/fim-respostas.css`. A **posição** sai dos pontos que já iam pra `dia/<n>` (o `fim-da-cavada.js` busca e avisa).
- **Respostas dos outros**: cada aparelho manda as suas uma vez por dia pra `lado/<dia>-<idioma>-<código das perguntas>/<aparelho>`, o mesmo lugar e as
  mesmas regras da Cavada Lado a Lado, sempre com o nome "Toupeira" (ninguém sabe quem respondeu o quê).
  **Só funciona com o `database.rules.json` publicado no console do Firebase.** Sem isso, cada pergunta mostra respostas mais fundas que existiam.
- Só aparece resposta que o jogo reconhece (o texto e a raridade saem da nossa lista). Assim ninguém consegue escrever besteira na tela dos outros.
- **Masmorra**: a bandeira "ANDAR N" fica logo embaixo dos corações (`layout().bandeira`, no `masmorra-cena.js`) e a caixa da pergunta começa embaixo dela (`--masmQpY`).
## Música e sons (22/12)
Tudo é tocado na hora pelo navegador, nota por nota: não tem arquivo de áudio pra baixar.
- **Música** (`js/musica.js`): um tema por parte do jogo, que troca sozinho conforme a toupeira desce. A melodia, os acordes e a bateria
  de cada tema são texto simples no `TEMAS`, com a explicação no começo do arquivo. Naja Party e Roda da Toca ficam sem música de propósito (o chocalho é o aviso).
  Pra desligar: `MUSICA_LIGADA = false`. Volume: `MUSICA_VOL`.
- **Sons** (`SOM`, no `js/estado-e-som.js`): a pá soa diferente em cada camada (`PA_DA_CAMADA`). Quando criar uma camada nova, acrescente ela ali e no `TEMA_DA_CAMADA` do `musica.js`.
- O jogador desliga só a música no menu ☰ (botão MÚSICA); o botão SOM desliga os dois.

## Instalar no celular (22/12)
- `manifest.webmanifest` diz o nome, o ícone e que o jogo abre sem a barra do navegador. Os ícones ficam em `img/icone/`:
  `toupix-*` é o quadrado comum, `toupix-android-*` tem folga em volta (o Android recorta em círculo) e `toupix-iphone-180` é o do iPhone.
- `js/instalar.js` + `css/instalar.css`: o botão no menu ☰, o passo a passo e a faixa na tela inicial (só no celular, depois da primeira cavada, some pra sempre ao fechar).
  Pra desligar: `INSTALAR_LIGADO = false`.
- **Não tem service worker de propósito**: assim as atualizações do site chegam sozinhas em quem instalou. Em troca, o jogo precisa de internet pra abrir.
- **iPhone**: o app instalado não enxerga o que foi salvo no Safari. Por isso o passo a passo mostra o código do jogador e o app oferece trazer o progresso na primeira vez.
## Velocidade e Roda da Toca caprichadas (23/12)
- **Velocidade** (`vel-cena.js`, função `capricho()` no fim do `pintaFundo`): nuvens finas, fachos de luz dos refletores, grama aparada em faixas com florzinhas,
  pegadas no meio das raias e, embaixo da pista, cerca branca com arbustos, flores e cones. Tudo no fundo parado (não pesa por quadro).
- **Roda da Toca / Naja Party** (`js/toca-capricho.js`, carrega logo depois do `js/naja-e-roda-da-toca.js`): musgo e samambaias na beira da arena,
  pele de cobra trocada no chão, pedrinhas, tufos de cogumelos com brilho e teias nos cantos. Pinta uma vez por cima do fundo parado. Pra desligar: `TOCA_CAPRICHO = false`.

## Evento de Ano Novo (26/12)
- **Datas**: `js/ano-novo-datas.js` (28/12/2026 a 06/01/2027). Liga e desliga sozinho. Pra desligar antes: `ANONOVO_LIGADO = false` (o Natal volta pra tela inicial até 06/01).
  Pra ver fora da época: `?anonovo=1` (`?anonovo=0` mostra sem). Pra ver a virada na hora: `?anonovo=1&virada=15`, faltando 15 segundos.
- **Junto com o Natal**: de 28/12 em diante a tela inicial, o chapéu e o botão são os do Ano Novo (`NATAL.tela`). O Krampus e o gorro de graça seguem até 06/01 (`NATAL.on`).
- **Contagem** (`js/ano-novo.js` + `css/ano-novo.css`): segue a meia-noite do aparelho; os 10 segundos finais aparecem grandes e depois vira "FELIZ 2027!".
- **Cavada da Virada**: 7 perguntas sorteadas de 27 (25 no `dados-ano-novo.js` e 2 que já existiam no banco). Não conta pra Cavada do Dia.
- **Cenário** "anonovo" e os **fogos** (`js/v9-cenarios.js`): a praia aparece no cenário automático; os fogos aparecem em todos.
- **Chapéu da virada** (`fFesta`, em `js/v6-moedas-e-guarda-roupa.js`): de graça durante o evento, 130 moedas depois.

## Evento de Natal (23/12)
- **Datas**: `js/natal-datas.js`. **Perguntas**: `dados-natal.js`. O evento liga e desliga sozinho pela data do aparelho (23/12/2026 a 06/01/2027). Pra desligar antes: `NATAL_LIGADO = false`.
  Pra ver fora da época: abra o jogo com `?natal=1` no fim do endereço (`?natal=0` mostra sem o evento).
- **Cavada de Natal** (`js/natal.js` + `css/natal.css`): botão vermelho na tela inicial, 7 perguntas sorteadas de 43 (quase 5 mil respostas). É uma Cavada Livre com fim:
  dá moedas e entra na coleção, mas não mexe na Cavada do Dia nem na sequência 🔥. As perguntas novas não entram no sorteio dos outros modos.
- **Cenário** "natal" (`js/v9-cenarios.js`): aparece pra quem usa o cenário automático. Quem escolheu outro cenário fica com ele, com neve caindo por cima.
- **Krampus** na Masmorra: durante o evento ele entra no sorteio dos chefões, com mais chance que os outros (`KRAMPUS_CHANCE`, em `js/online-modos.js`) e uma pergunta de Natal.
  Acabou o evento, ele sai. Quem decide é a data do aparelho do líder. O desenho está no `masmorra-chefe.js` (`ESPECIAIS`).
- **Gorro** (`fGorro`, no `js/v6-moedas-e-guarda-roupa.js`): de graça durante o evento. Quem está com o capacete padrão já abre o jogo de gorro e pode trocar no guarda-roupa.
  Quando o evento acaba, quem não comprou o gorro volta pro capacete.

## Primeira cavada guiada (24/12)
- `js/primeira-cavada.js` + `css/primeira-cavada.css`. Quem abre o jogo pela primeira vez vê só o botão PRIMEIRA CAVADA e "JÁ SEI JOGAR" (`body.guiaNova`).
  São 3 passos: uma pergunta sem relógio, a mesma pergunta atrás de uma resposta mais rara (com a comparação das duas) e uma com relógio. No fim emenda na Cavada do Dia.
- Os textos e as falas da toupeira ficam no começo do arquivo (`STR.pt`, `STR.en`); as perguntas são `P1` e `P2`. O texto da primeira também está ali (`gQ1`), porque ela aparece antes de as perguntas chegarem.
- Não conta pra Cavada do Dia, sequência, recordes nem missões. Dá 20 moedas (`MOEDAS`), uma vez só. As respostas entram na coleção.
- O tutorial antigo de 4 quadros só abre pelo ☰ no meio de uma partida. Pra voltar com ele na primeira visita: `GUIA_LIGADO = false`.
- Pra testar como jogador novo: abra o jogo numa janela anônima.

## A queda de cada resposta (24/12, pedido do quito)
- Metros por raridade: COMUM 150, RARA 450, ÉPICA 900, MÍTICA 1.650, LENDÁRIA 2.700, ULTRA 4.200 (`m`, no `TIERS`). Antes era 15 m por ponto.
  Os **pontos não mudaram** (10, 20, 35, 55, 80, 120), então a posição do dia, a Masmorra e as moedas do fim continuam na mesma conta.
- `js/queda.js`: o nome da raridade trocando a cada linha que ela passa, riscos e tranco ao furar uma camada, e "atravessou N camadas" no cartão.
  Pra desligar só os efeitos: `QUEDA_VIVA = false`. Com "reduzir movimento" fica só o nome da raridade.
- A Cavada Lado a Lado e a Corrida ao Núcleo colocam na frente quem está **mais fundo** (metros), que é o que elas mostram.
- Recordes antigos ficaram como estavam. A missão de metros foi de 5.000 pra 8.000 m, pra dar o mesmo trabalho.

## Corrida ao Núcleo e Desafio Acadêmico (24/12)
- **Corrida** (`js/cavada-lado.js`): o pódio agora é por **metros**, igual à pista (antes era por pontos e podia dar outro vencedor). Embaixo do pódio (`salaFim`)
  aparecem a resposta mais rara da partida e quem chegou primeiro ao núcleo (8.250 m).
  - A linha em cima da pista avisa quem passou quem e quem chegou ao núcleo (`avisos`), e mostra quanto falta pro núcleo.
  - O cartão da resposta segue sozinho depois de 12 s (`CARTAO_S`), pra ninguém segurar a sala. O último a terminar tem 6 s antes do pódio (`PODIO_MS`).
  - Cada celular grava também `nu` (hora em que chegou ao núcleo) em `live/<jogador>/c`. Não precisa de regra nova no Firebase.
  - Terminar a Corrida não paga mais a missão "Termine a Cavada do Dia" (`DAY.sala`).
- **Desafio** (`js/academico.js`): a aula começa por ENEM e vestibular e vai subindo (`montaBaralho`); pergunta nova vem antes de repetida, e até 3 que a pessoa errou voltam.
  A cada 5 acertos seguidos, +5 moedas (`SEQ`, `BONUS_SEQ`). No fim, a lista "PRA REVISAR". No celular, a barra de resposta sobe quando o teclado abre (`teclado`).
  - O que já viu e o que errou ficam só no aparelho, no `digAcad1` (`vistas`, `errei`).
  - A primeira resposta de cada pergunta é a que aparece na tela: escreva com maiúscula certa ("Eric Hobsbawm", "DNA ligase"). A correção não liga pra isso.
    Mudou pergunta? Aumente o `VERSAO_BANCO`, senão o navegador pode usar o arquivo antigo.

## Pacote do Mateus (27–28/12): som, modos de sala novos, celular × PC e feriados
Tudo em arquivo novo, cada um com um interruptor no topo. Nenhuma regra nova no Firebase (as salas usam só `game`, `players` e `live`, como os outros modos).

| Arquivo | O que faz | Pra desligar |
|---|---|---|
| `js/musica.js` (mexido) | **Som que some e volta:** a Velocidade ficava trocando de tema a cada pergunta (núcleo → terra → núcleo) e recomeçava a música; agora o tema fica fixo a partida toda. As notas passam a ser agendadas 4 s à frente (`FOLGA_S`), pra aguentar a tela travada sem buraco. `?somdebug=1` escreve no console as trocas de tema, o estado do áudio e o volume. | — |
| `js/lado-tela.js` | **Corrida ao Núcleo:** os outros jogadores cavando na tela principal, do lado do seu bicho (a janela pequena da esquerda some; a linha de cima fica). | `LADO_NA_TELA = false` |
| `js/equilibrio.js` | **Celular × PC nas salas:** cada um aparece com 📱 ou 💻; o líder escolhe tempo a mais pro celular (0, 2, 3, 5 s ou 25%), "sem colar" (Ctrl+V) e sala mista / só celular / só PC. Vale na Naja e na Corrida ao Núcleo e nos dois modos novos (a Velocidade já tinha o desconto dela no `vel-celular.js`). | `EQ_LIGADO = false` |
| `js/palco.js` + `css/palco.css` | A cena e a base dos modos de sala novos: bichos grandes no meio da tela, vidas, seta de quem joga, balão do que está digitando. Segue o feriado do dia. `PALCO.modo(M)` registra um modo (lobby, início, juiz, troca de líder e tela final). | `PALCO_LIGADO = false` |
| `js/proibido.js` | Modo **PROIBIDO DIGITAR**: categoria com casas `?`; uma (ou duas) é proibida e só o aparelho do líder sabe qual. | `PROIBIDO_LIGADO = false` |
| `js/explode.js` | Modo **ACERTA OU EXPLODE**: teclado de letras que vão sumindo; palavra que o jogo não conhece vai pra votação (VALE / NÃO VALE). | `EXPLODE_LIGADO = false` |
| `js/feriados.js` | **Datas comemorativas:** calendário (horário de Brasília; Carnaval, Páscoa, Mães e Pais calculados todo ano), 9 cenários com enfeites e partículas, cores da cena dos modos novos. Tem que carregar **antes** do `v9-cenarios.js`. | `FERIADOS_LIGADO = false` |
| `js/v9-cenarios.js` (mexido, 8 linhas) | Ganchos pro `feriados.js`: o cenário da data entra no automático (depois do Natal/Ano Novo), os enfeites e partículas são chamados, e a lista do ☰ ganhou Natal, Ano Novo e os 9 feriados pra escolher à mão. | — |
| `js/feriados-cavada.js` + `css/feriados.css` | **Cavada de cada feriado:** botão na tela inicial na semana da data, 7 perguntas do tema. Usa o `cavada-evento.js` e só perguntas que **já existem** no banco (lista por id dentro do arquivo). | `FERIADOS_CAVADA = false` |

**Ordem no `index.html`:** `feriados.js` logo antes do `v9-cenarios.js`; `lado-tela.js`, `equilibrio.js`, `palco.js`, `proibido.js`, `explode.js` logo depois do `cavada-lado.js`; `feriados-cavada.js` logo depois do `ano-novo.js`.

**Como ver um feriado fora da época:** `?feriado=halloween` (ou `carnaval`, `pascoa`, `maes`, `namorados`, `junina`, `pais`, `brasil`, `criancas`). Entre 23/12 e 06/01 junte `&natal=0&anonovo=0`, senão a neve e o botão do Natal/Ano Novo aparecem junto.

**O que é de propósito:** Naja Party sem música; música a 70% enquanto a pessoa pensa e a 30% no pouso; no Proibido Digitar o aparelho do líder conhece o item proibido; quando o líder some, a sala espera até uns 20 s antes de trocar de juiz (regra antiga da "sala firme") e o relógio de quem está na vez recomeça.

## Entrada nova da Masmorra e Ragnarok (Mateus, 28/12)
| Arquivo | O que faz | Pra desligar |
|---|---|---|
| `masmorra-queda.js` | **A entrada nova da Masmorra:** campo calmo → o chão abre → a turma cai por três camadas → pousa → o título se monta em teclas. Preenche a mesma contagem de antes (o tempo vem da partida). O `masmorra-cena.js` chama em `entrada()`; se der erro, entra o castelo de sempre. `?queda=4` mostra sem abrir sala. | `QUEDA_LIGADA = false` |
| `js/ragnarok.js` + `css/ragnarok.css` | **Modo de sala RAGNAROK (Deuses × Humanos), parte 1:** duelo de palavras em rounds, com choque, aparar, fúria/suprema, despertar, torcida e Máquina pra jogar sozinho. Usa o `PALCO.modo`. Tudo que o juiz sabe fica em `game/x` (um líder novo continua do mesmo ponto). Números em `N`, campeões em `ELENCO`. | `RAGNAROK_LIGADO = false` |

**Ordem no `index.html`:** `masmorra-queda.js` logo antes do `masmorra-cena.js`; `ragnarok.js` logo depois do `explode.js`.
| `js/abertura-teclas.js` + `css/abertura-teclas.css` | **Abertura nova do site:** as teclas TOUPIX caem, o X racha o chão e um pulso mostra a tela inicial. Completa na primeira vez da sessão (2,4 s), curta ao recarregar (0,8 s); qualquer toque pula. Não roda voltando de cavada, com "menos animação" nem em link de sala. `?replaySplash=1` mostra de novo. | `ABERTURA_TECLAS_LIGADA = false` |

## 28/12 (segunda leva do Mateus)
| Arquivo | O que é |
|---|---|
| `js/aula.js`, `css/aula.css` | Modo de sala **Sala de Aula** em grupo (professora que vira, colar, bolinha, mão, boletim). Não mexe no Desafio Acadêmico. Interruptor: `AULA_LIGADA`. |
| `js/ragnarok.js`, `css/ragnarok.css` | Ragnarok parte 2 (relíquias, perigos da arena, arauto, palavra fatal, cartaz em PNG, treino) e a ligação com a arena. |
| `js/ragnarok-arena.js` | O visual de jogo de luta do Ragnarok: arena de cada deus, bicho vestido de campeão, golpes, corte de cena, fim de round, pódio. Teste: `?ragnarokDemo=1`. Interruptor: `RAGNA_ARENA_LIGADA` (ou `?arena=0`). |
| `js/ragnarok-som.js` | Música de batalha ("ragna", "ragna2") e efeitos do Ragnarok, no motor de som do jogo. Interruptor: `RAGNA_SOM_LIGADO`. |
| `js/palco-cenarios.js` | Cenário próprio do Proibido Digitar ("show") e do Acerta ou Explode ("covil"), e os bichos novos do Explode. Interruptor: `CENARIOS_LIGADOS` (ou `?cenarios=0`). |
| `js/palco.js`, `css/palco.css` | Ganharam: `PALCO.cena(fn)` (o modo desenha a cena dele), `cenario:` na ficha do modo, a tira de jogadores no celular com sala cheia e as placas atrás dos títulos. |
| `js/cavada-golpe.js` | Enfeite da Cavada (força do golpe, broca, blocos). Não mexe em pontos nem metros. Interruptor: `GOLPE_LIGADO` (ou `?golpe=0`). |

## 28/12 (terceira leva do Mateus: guarda-roupa, celular e acabamentos)
| Arquivo | O que é |
|---|---|
| `js/gr-catalogo.js` | **Todos os preços** do que é novo no guarda-roupa (chefões, bichos novos) e a escada de raridade. É aqui que se mexe em preço. |
| `js/gr-porta.js` | A porta por onde os `js/gr-*.js` acrescentam bichos e itens sem editar o `v6` (fica na frente do `TOUPIX_CHIBI`, `TOUPIX_GALERA` e `TOUPIX_TROFEUS`). Vem antes do `v6`. Interruptor: `GR_PORTA_LIGADA`. |
| `js/gr-orelhas.js` | O chapéu de ponta do coelho passa na frente das orelhas. Interruptor: `ORELHAS_LIGADO`. |
| `js/celular-rede.js` | Celular: selo "Reconectando…" na tela de quem caiu (só aviso; a volta pra sala continua sendo do `modos-mais.js`) e o som retoma ao voltar pra aba. Não grava nada no banco. Interruptor: `CELULAR_REDE`. |
| `js/gr-itens.js` | 16 itens novos de comprar (chapéu, rosto, extra, roupa) e 5 auras (no lugar do mascote), no molde dos troféus. Só entra quem tem preço em `GR_CATALOGO.itens`. `GR_AURA.pinta` desenha a aura animada (guarda-roupa novo e modos de palco). Interruptor: `ITENS_NOVOS_LIGADO`. |
| `js/gr-bichos.js` | Quatro bichos novos (lobo, urso-polar, morcego, axolote), no molde dos chibis. Interruptor: `BICHOS_NOVOS_LIGADO`. |
| `js/gr-chefoes.js` | Os chefões da Masmorra como bicho jogável (o retrato do `masmorra-chefe.js` encolhido). Guarda o desenho encolhido em `localStorage` `tpGrChefoes`. Interruptor: `CHEFOES_LIGADO`. |
| `js/gr-tela.js`, `css/gr-tela.css` | A tela nova do guarda-roupa (palco + catálogo). Compra e veste pelo `V6.abreLoja` + `V6.clicaItem`; não escreve em `V6.S`. Teste: `?wardrobeDebug=1`. Interruptor: `GR_TELA_LIGADA` (ou `?guardaroupa=0`). Vem depois do `loja-confirma.js`. |
| `css/inicio-ajustes.css`, `js/inicio-vivo.js` | Acabamento da tela inicial (quase tudo CSS) e o tique da contagem da virada. Interruptor do JS: `INICIO_VIVO`. |
| `css/celular-geral.css`, `js/celular-geral.js` | Celular no site inteiro: alvos de toque, listas com 16 px, gestos do navegador, tecla "enviar". O CSS carrega **por último**. Interruptor do JS: `CELULAR_GERAL`. |
| `js/ragnarok-arena.js`, `js/ragnarok.js` | Ganharam a finalização de cada campeão no fim do round. Interruptor: `RAGNA_FINAIS_LIGADO`. |
| `masmorra-queda.js` | Ganhou a escolha por pessoa nas Configurações (Épica / Parada / Castelo), guardada em `localStorage` `tpEntradaMasm`. |

Mudou na noite do dia 28 (arquivos meus que já estavam na lista): `js/ragnarok.js` (double KO: `RAGNA_DKO_LIGADO`), `js/ragnarok-arena.js` (cena do double KO, bicho de perfil: `RAGNA_PERFIL_LIGADO`, `RAGNA_PERFIL_DE`, 8 bichos), `js/ragnarok-som.js` (som do double KO), `js/gr-porta.js` (guarda os desenhos de antes do chibi), `js/inicio-vivo.js` (bicho pula ao toque: `INICIO_PULO`; título com o mouse: `INICIO_MOUSE`), `js/celular-geral.js` (caixinha "Gráficos leves": `GRAFICOS_LEVES`, liga `window.TOUPIX_LEVE`), `js/cavada-golpe.js` (guardião da camada: `GUARDIAO_LIGADO`), `js/palco.js` e `js/gr-tela.js` (aura animada).

Ao juntar no jogo (29/12): ícone próprio pros quatro modos no saguão (`ICO`, no `modos-mais.js`); os ajustes dos modos novos e o "Celular × PC" ficam junto dos outros ajustes (fim do `css/palco.css`); o nome do jogo desceu um pouco no celular em pé (fim do `css/celular-geral.css`); e o `js/palco.js` tira `< > "` do que vem do aparelho do líder antes de desenhar (`semTag`).

## 29/12 (pacote do Mateus em cima do #282)
| Arquivo | O que é |
|---|---|
| `js/ragnarok-lutadores.js` | Os 12 lutadores desenhados do Ragnarok, no lugar do bicho vestido. Interruptor: `RAGNA_LUTADORES` (ou `?lutadores=0`). Vem antes do `ragnarok-arena.js`. |
| `js/som-painel.js` + `css/som-painel.css` | Selo de som desligado, volumes e TESTAR SOM nas Configurações; a tecla M só vale na tela inicial. Interruptores: `SOM_PAINEL`, `ATALHO_M_SO_NA_TELA_INICIAL`. |
| `js/sala-lugares.js` + `css/sala-lugares.css` | Tela da sala: vagas, contador, MÁX. (`game/cfg/max`) e SORTEAR modo. Interruptores: `SALA_LUGARES`, `SALA_ROLETA`. |
| `js/janelas.js` + `css/janelas.css` | Janelas do menu uma por vez. Vem **antes** do `v8-tela-inicial.js`. Interruptor: `JANELAS_LIGADO`. |
| `js/placar-noite.js` + `css/placar-noite.css` | Placar da noite da sala (`game/cfg/noite`, só o líder escreve). Interruptor: `PLACAR_NOITE`. |
| `js/fim-extras.js` + `css/fim-extras.css` | Tela final das salas: cartaz em PNG e XP só no aparelho (`localStorage` `tpXP`). Interruptores: `CARTAZ_GERAL`, `XP_LIGADO`. |
| `js/dev-menu.js` + `css/dev-menu.css` | Central de teste, só com `?devMenu=1`. Interruptor: `DEV_MENU_LIGADO`. |
| `css/queda-regras.css` | Tira o cartão COMO FUNCIONA de cima da queda da Masmorra. |
