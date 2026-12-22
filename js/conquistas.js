/* ================= 22/12: CONQUISTAS =================
   Cada uma: id (nunca troque: é ele que diz quem já ganhou), grupo, ícone, prêmio em moedas, meta, e tem(F) = quanto a pessoa já fez.
   Libera quando tem(F) chega na meta. F vem de fatos(), no js/v6-moedas-e-guarda-roupa.js:
   cavadas, fundo (recorde em m), total (m somados), camada, baus, seq (dias seguidos), gemas (respostas na coleção), tiers (quantas de cada raridade),
   comp (recorde do Competitivo em m), dia (respostas da Cavada do Dia que acabou agora), acadMax e acadMat (Desafio Acadêmico), bichos e itens (comprados). */
const CONQ_GRUPOS = [["fundo", "PROFUNDIDADE", "DEPTH"], ["dia", "TODO DIA", "EVERY DAY"], ["resp", "RESPOSTAS", "ANSWERS"], ["modo", "OUTROS MODOS", "OTHER MODES"], ["loja", "GUARDA-ROUPA", "WARDROBE"]];
const CONQ = [
  { id:"m1", grupo:"fundo", ic:"📏", premio:30, meta:1000, tem:F => F.fundo, pt:["1.000 m", "Cave 1.000 m de uma vez"], en:["1,000 m", "Dig 1,000 m in one go"] },
  { id:"m3", grupo:"fundo", ic:"🧊", premio:60, meta:3000, tem:F => F.fundo, pt:["3.000 m", "Cave 3.000 m de uma vez"], en:["3,000 m", "Dig 3,000 m in one go"] },
  { id:"m5", grupo:"fundo", ic:"🌋", premio:120, meta:5000, tem:F => F.fundo, pt:["5.000 m", "Cave 5.000 m de uma vez"], en:["5,000 m", "Dig 5,000 m in one go"] },
  { id:"m7", grupo:"fundo", ic:"💥", premio:250, meta:7500, tem:F => F.fundo, pt:["7.500 m", "Cave 7.500 m de uma vez"], en:["7,500 m", "Dig 7,500 m in one go"] },
  { id:"l7", grupo:"fundo", ic:"☄️", premio:150, meta:1, tem:F => F.camada >= LAYERS.findIndex(L => L.name === "CORE") ? 1 : 0, pt:["Até o núcleo", "Chegue no núcleo"], en:["To the core", "Reach the core"] },
  { id:"l10", grupo:"fundo", ic:"🌍", premio:400, meta:1, tem:F => F.camada >= LAYERS.findIndex(L => L.name === "OTHER SIDE") ? 1 : 0, pt:["Outro lado", "Atravesse o planeta e saia do outro lado"], en:["Other side", "Dig through the planet to the other side"] },
  { id:"k75", grupo:"fundo", ic:"🚇", premio:200, meta:75000, tem:F => F.total, pt:["Túnel comprido", "Some 75.000 m em todas as cavadas"], en:["Long tunnel", "Dig 75,000 m across all digs"] },
  { id:"k400", grupo:"fundo", ic:"🛰️", premio:600, meta:400000, tem:F => F.total, pt:["Mais que um satélite", "Some 400.000 m em todas as cavadas"], en:["Farther than a satellite", "Dig 400,000 m across all digs"] },
  { id:"b5", grupo:"fundo", ic:"💰", premio:60, meta:5, tem:F => F.baus, pt:["Caça-tesouros", "Abra 5 baús enterrados"], en:["Treasure hunter", "Open 5 buried chests"] },
  { id:"b50", grupo:"fundo", ic:"🏴‍☠️", premio:200, meta:50, tem:F => F.baus, pt:["Pirata da terra", "Abra 50 baús enterrados"], en:["Dirt pirate", "Open 50 buried chests"] },
  { id:"b200", grupo:"fundo", ic:"👑", premio:500, meta:200, tem:F => F.baus, pt:["Rei dos baús", "Abra 200 baús enterrados"], en:["Chest king", "Open 200 buried chests"] },

  { id:"c1", grupo:"dia", ic:"⛏️", premio:20, meta:1, tem:F => F.cavadas, pt:["Primeira cavada", "Termine uma cavada"], en:["First dig", "Finish one dig"] },
  { id:"n10", grupo:"dia", ic:"🔨", premio:80, meta:10, tem:F => F.cavadas, pt:["Pegou o jeito", "Termine 10 cavadas"], en:["Getting the hang of it", "Finish 10 digs"] },
  { id:"n50", grupo:"dia", ic:"🛠️", premio:250, meta:50, tem:F => F.cavadas, pt:["Mineiro de carteirinha", "Termine 50 cavadas"], en:["Card-carrying miner", "Finish 50 digs"] },
  { id:"n200", grupo:"dia", ic:"🚜", premio:700, meta:200, tem:F => F.cavadas, pt:["Não larga a pá", "Termine 200 cavadas"], en:["Won't drop the shovel", "Finish 200 digs"] },
  { id:"s3", grupo:"dia", ic:"🔥", premio:60, meta:3, tem:F => F.seq, pt:["3 seguidas", "3 dias seguidos"], en:["3 in a row", "3-day streak"] },
  { id:"s7", grupo:"dia", ic:"📅", premio:150, meta:7, tem:F => F.seq, pt:["Semana inteira", "7 dias seguidos"], en:["A whole week", "7-day streak"] },
  { id:"s14", grupo:"dia", ic:"🌗", premio:300, meta:14, tem:F => F.seq, pt:["Duas semanas", "14 dias seguidos"], en:["Two weeks", "14-day streak"] },
  { id:"s30", grupo:"dia", ic:"🌕", premio:800, meta:30, tem:F => F.seq, pt:["Mês inteiro", "30 dias seguidos"], en:["A whole month", "30-day streak"] },
  { id:"s100", grupo:"dia", ic:"🏆", premio:2500, meta:100, tem:F => F.seq, pt:["Lenda da toca", "100 dias seguidos"], en:["Burrow legend", "100-day streak"] },
  { id:"p7", grupo:"dia", ic:"✅", premio:100, meta:N_DIA, tem:F => F.dia.filter(Boolean).length, pt:["Cavada perfeita", "Acerte todas as perguntas da Cavada do Dia"], en:["Perfect dig", "Answer every prompt in the Daily Dig"] },
  { id:"r7", grupo:"dia", ic:"💫", premio:400, meta:N_DIA, tem:F => F.dia.filter(l => l && l.t >= 2).length, pt:["Só coisa rara", "Todas as respostas da Cavada do Dia ÉPICAS ou melhores"], en:["Only the rare stuff", "Every Daily Dig answer EPIC or better"] },

  { id:"t4", grupo:"resp", ic:"🟨", premio:50, meta:1, tem:F => F.tiers[4] || 0, pt:["Lendária", "Ache uma resposta LENDÁRIA"], en:["Legendary", "Find a LEGENDARY answer"] },
  { id:"l50", grupo:"resp", ic:"🌟", premio:300, meta:50, tem:F => F.tiers[4] || 0, pt:["Dedo de ouro", "Ache 50 respostas LENDÁRIAS"], en:["Golden touch", "Find 50 LEGENDARY answers"] },
  { id:"t5", grupo:"resp", ic:"🌈", premio:150, meta:1, tem:F => F.tiers[5] || 0, pt:["Ultra", "Ache uma resposta ULTRA"], en:["Ultra", "Find an ULTRA answer"] },
  { id:"u25", grupo:"resp", ic:"🦄", premio:500, meta:25, tem:F => F.tiers[5] || 0, pt:["Ninguém pensou nisso", "Ache 25 respostas ULTRA"], en:["Nobody thought of that", "Find 25 ULTRA answers"] },
  { id:"g50", grupo:"resp", ic:"💎", premio:80, meta:50, tem:F => F.gemas, pt:["Colecionador", "50 respostas na coleção"], en:["Collector", "50 answers in your collection"] },
  { id:"g200", grupo:"resp", ic:"🏛️", premio:200, meta:200, tem:F => F.gemas, pt:["Museu", "200 respostas na coleção"], en:["Museum", "200 answers in your collection"] },
  { id:"g500", grupo:"resp", ic:"📚", premio:450, meta:500, tem:F => F.gemas, pt:["Biblioteca", "500 respostas na coleção"], en:["Library", "500 answers in your collection"] },
  { id:"g1000", grupo:"resp", ic:"🧠", premio:1000, meta:1000, tem:F => F.gemas, pt:["Enciclopédia", "1.000 respostas na coleção"], en:["Encyclopedia", "1,000 answers in your collection"] },

  { id:"x3", grupo:"modo", ic:"❤️", premio:120, meta:3000, tem:F => F.comp, pt:["Coração forte", "3.000 m no Competitivo"], en:["Strong heart", "3,000 m in Competitive"] },
  { id:"x9", grupo:"modo", ic:"💪", premio:450, meta:9000, tem:F => F.comp, pt:["Três vidas e muita coragem", "9.000 m no Competitivo"], en:["Three lives, no fear", "9,000 m in Competitive"] },
  { id:"a10", grupo:"modo", ic:"🎓", premio:120, meta:10, tem:F => F.acadMax, pt:["Bom aluno", "10 acertos numa aula do Desafio Acadêmico"], en:["Good student", "10 right in one Academic Challenge class"] },
  { id:"a30", grupo:"modo", ic:"🥇", premio:450, meta:30, tem:F => F.acadMax, pt:["Orgulho da Naja", "30 acertos numa aula do Desafio Acadêmico"], en:["Naja's pride", "30 right in one Academic Challenge class"] },
  { id:"a5m", grupo:"modo", ic:"🎒", premio:200, meta:5, tem:F => F.acadMat, pt:["Mochila cheia", "Acerte alguma em 5 matérias do Desafio Acadêmico"], en:["Full backpack", "Get one right in 5 Academic Challenge subjects"] },

  { id:"i10", grupo:"loja", ic:"👕", premio:100, meta:10, tem:F => F.itens, pt:["Armário cheio", "Tenha 10 itens comprados"], en:["Full closet", "Own 10 bought items"] },
  { id:"h5", grupo:"loja", ic:"🐾", premio:250, meta:5, tem:F => F.bichos, pt:["Turma da toca", "Compre 5 bichos"], en:["Burrow crew", "Buy 5 animals"] },
  { id:"h12", grupo:"loja", ic:"🦁", premio:800, meta:12, tem:F => F.bichos, pt:["Zoológico", "Compre 12 bichos"], en:["Zoo", "Buy 12 animals"] }
];
