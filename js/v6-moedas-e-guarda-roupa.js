/* ================= v6 (parte 1): moedas, guarda-roupa (toupeira, outros bichos e a naja), conquistas ================= */
var V6 = (() => {
  const CH6 = "digV6";
  const S = Object.assign({ moedas:0, itens:{}, uso:{}, conq:{}, camadas:0, rec:0, soma:0, n:0, baus:0, tut:0, diaBonus:0 }, ler(CH6, {})); converteMetros(CH6, S);
  if (!S.itens || typeof S.itens !== "object") S.itens = {}; if (!S.uso || typeof S.uso !== "object") S.uso = {}; if (!S.conq || typeof S.conq !== "object") S.conq = {};
  /* 14/12: SELO DAS MOEDAS. Junto com "ganhou" o jogo grava um selo (uma conta feita em cima do número).
     Quem muda "ganhou" à mão no navegador não sabe refazer o selo: ao abrir, o jogo volta pro último valor que ele mesmo gravou
     (cópia em digV6s). Não é cofre (o código é aberto), mas acaba com o "editar o número e pronto". */
  const SELO = "digV6s";
  const selo = g => { const t = "toupix·" + g + "·cava"; let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  const salva = () => { if (typeof S.ganhou === "number") { S.sg = selo(S.ganhou); try { localStorage.setItem(SELO, JSON.stringify({ g:S.ganhou, s:S.sg })); } catch (e) {} } grava(CH6, S); };
  const calmo = () => REDUZ || !!CFG.acess;

  /* ---------- textos (en + pt) ---------- */
  Object.assign(STR.en, {
    v6Loja:"🧥 WARDROBE", v6Conq:"🏆 ACHIEVEMENTS", v6Tut:"🎓 TUTORIAL", v6Skip:"SKIP", v6Next:"NEXT ▸", v6Go:"▼ START DIGGING",
    v6ConqHelp:"Each achievement pays coins once. Coins buy clothes, hats and other animals in the wardrobe.", v6ConqN:"{a} of {b} done",
    v6ShareT:"SHARE YOUR DIG", v6ShSend:"SHARE", v6ShSave:"SAVE IMAGE", v6ShCopy:"COPY IMAGE", v6ShText:"COPY TEXT",
    v6Saved:"Image saved.", v6Copied:"Copied.", v6NoCopy:"This browser can't copy images. Use SAVE IMAGE.", v6Making:"drawing your dig…",
    v6Use:"WEARING", v6Have:"TAP TO WEAR", v6Poor:"You need {n} more coins.", v6Bought:"Bought: {x}.",
    v6Tabs:["ANIMAL","HAT","FACE","EXTRA","CLOTHES","PET","NAJA","NAJA HAT","NAJA PATTERN"],
    v6Earn:"+{n} coins", v6EarnDig:"this dig", v6EarnDay:"first dig of the day", v6EarnRec:"new record", v6Chest:"buried chest", v6Layer:"new layer: {x}", v6LayerN:"{n} new layers, down to {x}",
    v6RecNew:"NEW RECORD!", v6Rec:"record", v6Avg:"average", v6You:"you",
    v6R1:"You dug <b>{m} m</b>, down to the <b>{layer}</b>.", v6R2:" Only <b>{f} m</b> to reach {next}.", v6R3:" That is <b>{p}%</b> of the way to the core.", v6R4:" You went past the core!",
    v6Ach:"ACHIEVEMENT UNLOCKED · {x}", v6Img1:"DAILY DIG #{n}", v6ImgFree:"FREE DIG · {n} prompts", v6ImgComp:"COMPETITIVE", v6ImgStreak:"{n}-day streak", v6ImgBest:"best answer",
    v6T1:"ONE PROMPT, MANY ANSWERS", v6P1:"Every prompt has lots of right answers. You type just one.",
    v6T2:"OBVIOUS DIGS LITTLE", v6P2:"The answer everybody thinks of is COMMON: it digs only a few metres.",
    v6T3:"WEIRD DIGS DEEP", v6P3:"The answer almost nobody remembers is worth much more. The rarer, the deeper.",
    v6T4:"{n} PROMPTS A DAY", v6P4:"Each day has a new dig. Keep your streak, fill your collection, earn coins and dress your mole.",
    v6Itens:{ toupeira:"Mole", toupmarrom:"Brown mole", tatu:"Armadillo", coelho:"Rabbit", raposa:"Fox", texugo:"Badger", pinguim:"Penguin",
      capacete:"Mining helmet", capAzul:"Blue helmet", capRosa:"Pink helmet", capVerde:"Green helmet", festa:"Party hat", gorro:"Beanie", cowboy:"Cowboy hat", cartola:"Top hat", coroa:"Crown",
      semRosto:"Nothing", semMascote:"Nothing", oculos:"Sunglasses", bigode:"Moustache", semExtra:"Nothing", cachecol:"Scarf", gravata:"Bow tie", mochila:"Backpack", capa:"Cape",
      semRoupa:"Nothing", camisa:"Red shirt", listrada:"Striped shirt", macacao:"Overalls", smoking:"Tuxedo",
      nClassica:"Classic", nCoral:"Coral", nEsmeralda:"Emerald", nGelo:"Ice", nAlbina:"Albino", nReal:"Royal", nSem:"Nothing", nOculos:"Sunglasses", nCartola:"Top hat", nCoroa:"Crown" }
  });
  Object.assign(STR.pt, {
    v6Loja:"🧥 GUARDA-ROUPA", v6Conq:"🏆 CONQUISTAS", v6Tut:"🎓 TUTORIAL", v6Skip:"PULAR", v6Next:"PRÓXIMO ▸", v6Go:"▼ COMEÇAR A CAVAR",
    v6ConqHelp:"Cada conquista paga moedas uma vez. As moedas compram roupas, chapéus e outros bichos no guarda-roupa.", v6ConqN:"{a} de {b} feitas",
    v6ShareT:"COMPARTILHE SUA CAVADA", v6ShSend:"COMPARTILHAR", v6ShSave:"SALVAR IMAGEM", v6ShCopy:"COPIAR IMAGEM", v6ShText:"COPIAR TEXTO",
    v6Saved:"Imagem salva.", v6Copied:"Copiado.", v6NoCopy:"Este navegador não copia imagem. Use SALVAR IMAGEM.", v6Making:"desenhando sua cavada…",
    v6Use:"EM USO", v6Have:"TOQUE PARA USAR", v6Poor:"Faltam {n} moedas.", v6Bought:"Comprado: {x}.",
    v6Tabs:["BICHO","CHAPÉU","ROSTO","EXTRA","ROUPA","MASCOTE","NAJA","CHAPÉU DA NAJA","ESTAMPA DA NAJA"],
    v6Earn:"+{n} moedas", v6EarnDig:"desta cavada", v6EarnDay:"primeira cavada do dia", v6EarnRec:"recorde novo", v6Chest:"baú enterrado", v6Layer:"camada nova: {x}", v6LayerN:"{n} camadas novas, até {x}",
    v6RecNew:"RECORDE NOVO!", v6Rec:"recorde", v6Avg:"média", v6You:"você",
    v6R1:"Você cavou <b>{m} m</b> e chegou em: <b>{layer}</b>.", v6R2:" Faltaram só <b>{f} m</b> para {next}.", v6R3:" Isso é <b>{p}%</b> do caminho até o núcleo.", v6R4:" Você passou do núcleo!",
    v6Ach:"CONQUISTA LIBERADA · {x}", v6Img1:"CAVADA DO DIA #{n}", v6ImgFree:"CAVADA LIVRE · {n} perguntas", v6ImgComp:"COMPETITIVO", v6ImgStreak:"{n} dias seguidos", v6ImgBest:"melhor resposta",
    v6T1:"UMA PERGUNTA, MUITAS RESPOSTAS", v6P1:"Toda pergunta tem várias respostas certas. Você digita só uma.",
    v6T2:"O ÓBVIO CAVA POUCO", v6P2:"A resposta que todo mundo pensa é COMUM: cava só alguns metros.",
    v6T3:"O ESTRANHO CAVA FUNDO", v6P3:"A resposta que quase ninguém lembra vale muito mais. Quanto mais rara, mais fundo.",
    v6T4:"{n} PERGUNTAS POR DIA", v6P4:"Todo dia tem uma cavada nova. Mantenha a sequência, encha a coleção, ganhe moedas e vista a sua toupeira.",
    v6Itens:{ toupeira:"Toupeira", toupmarrom:"Toupeira marrom", tatu:"Tatu", coelho:"Coelho", raposa:"Raposa", texugo:"Texugo", pinguim:"Pinguim",
      capacete:"Capacete de mina", capAzul:"Capacete azul", capRosa:"Capacete rosa", capVerde:"Capacete verde", festa:"Chapéu de festa", gorro:"Gorro", cowboy:"Chapéu de cowboy", cartola:"Cartola", coroa:"Coroa",
      semRosto:"Nada", semMascote:"Nada", oculos:"Óculos escuros", bigode:"Bigode", semExtra:"Nada", cachecol:"Cachecol", gravata:"Gravata borboleta", mochila:"Mochila", capa:"Capa",
      semRoupa:"Nada", camisa:"Camisa vermelha", listrada:"Camisa listrada", macacao:"Macacão", smoking:"Smoking",
      nClassica:"Clássica", nCoral:"Coral", nEsmeralda:"Esmeralda", nGelo:"Gelo", nAlbina:"Albina", nReal:"Real", nSem:"Nada", nOculos:"Óculos escuros", nCartola:"Cartola", nCoroa:"Coroa" }
  });

  /* ---------- itens ---------- */
  // cores a mais usadas pelas roupas (cada letra = uma cor)
  const COR = { g:"#ffd257", G:"#b88a12", r:"#e0332a", R:"#8f1d17", h:"#9a6a3a", H:"#6b4424", k:"#1a1210", t:"#221d26", T:"#3a3340", p:"#f5e9d6", w:"#3d7bd9", s:"#234a8a", y:"#ff5fa2", z:"#ffd257",
    c:"#e0332a", m:"#4c8dff", M:"#2f5fb8", W:"#ffffff", n:"#0d0b0a", B:"#7a664e", C:"#e0332a", J:"#3d6fc4", e:"#86c24f" };
  const CHAPEU = {   // 6 linhas (as de cima do desenho); a lanterna L fica sempre no mesmo lugar
    festa:  [".......00.......", "......0yy0......", ".....0yzzy0.....", "....0yzyyzy000..", "...0yzyzyzy00L0.", "...0zzzzzzzz0..."],
    gorro:  [".......00.......", "......0pp0......", "....00wwww00....", "...0wwwwwwww00..", "..0wwwwwwwww0L0.", "..0sssssssss0..."],
    cowboy: ["................", ".....000000.....", "....0hhhhhh0....", "....0hhhhhh000..", "....0HHHHHH00L0.", "0hhhhhhhhhhhhhh0"],
    cartola:["....00000000....", "....0tttttt0....", "....0tTtttt0....", "....0tttttt000..", "....0rrrrrr00L0.", "..0tttttttttt0.."],
    coroa:  ["................", "..0g0.0g0.0g0...", "..0gg0ggg0gg0...", "..0ggggggggg00..", "..0ggrgggrgg0L0.", "..0GGGGGGGGG0..."]
  };
  const CASCO = { capAzul:{ a:"#3d7bd9", b:"#8fc0ff", d:"#234a8a" }, capRosa:{ a:"#ff5fa2", b:"#ffb3d1", d:"#b8326c" }, capVerde:{ a:"#5e8f35", b:"#a6e06a", d:"#3a5c1f" } };
  const BICHO = {
    toupeira:{ pal:{} },
    tatu:    { pal:{ 1:"#9a8468", 5:"#d9c7a6", 0:"#2e2318", 3:"#e2b99c", 4:"#b98a6e", 6:"#cfa487" }, fx(g){ for (let y = 12; y <= 22; y += 2) for (let x = 0; x < MW; x++) if (g[y][x] === "1") g[y][x] = "B"; } },
    coelho:  { pal:{ 1:"#e9e2d8", 5:"#ffffff", 0:"#5a4a44", 3:"#f4a6b5", 4:"#d9788c", 6:"#f4a6b5" }, fx(g){ [[1,6,"0"],[0,7,"0"],[0,8,"0"],[0,9,"0"],[0,10,"0"],[1,11,"0"],[1,7,"1"],[1,8,"3"],[1,9,"3"],[1,10,"1"],[0,20,"W"],[0,21,"W"]].forEach(([x,y,c]) => g[y][x] = c); } },
    raposa:  { pal:{ 1:"#d9661c", 5:"#f5e9d6", 0:"#3a1608", 3:"#2d1411", 4:"#1a0d0a", 6:"#3a1f14" }, fx(g){ [[0,18,"1"],[0,19,"1"],[0,20,"1"],[0,21,"W"],[8,11,"5"],[9,11,"5"]].forEach(([x,y,c]) => g[y][x] = c); } },
    texugo:  { pal:{ 1:"#4a4a52", 5:"#26262b", 0:"#111114", 2:"#f5f5f5", 3:"#e8e8e8", 4:"#bdbdbd", 6:"#d0d0d0" }, fx(g){ [[5,6],[6,6],[7,7],[8,7],[8,8],[9,8]].forEach(([x,y]) => g[y][x] = "W"); } },
    pinguim: { pal:{ 1:"#1d2430", 5:"#f5f5f5", 0:"#0a0d12", 2:"#f5f5f5", 3:"#ff9b3d", 4:"#d9781c", 6:"#ff9b3d" }, fx(g){ [[6,10],[7,10],[6,11],[7,11],[8,11],[5,11]].forEach(([x,y]) => { if (g[y][x] === "1") g[y][x] = "5"; }); } }
  };
  /* ---------- v8 (21/11): 8 bichos novos (desenhados em resolução dobrada, mais abaixo), 7 chapéus e 2 capacetes novos ---------- */
  Object.assign(BICHO, { capivara:{ fino:"capivara" }, gato:{ fino:"gato" }, caramelo:{ fino:"caramelo" }, sapo:{ fino:"sapo" }, coruja:{ fino:"coruja" }, jabuti:{ fino:"jabuti" }, panda:{ fino:"panda" }, dino:{ fino:"dino" } });
  Object.assign(COR, { I:"#b8c0cc", K:"#7a8494", P:"#8a4fc4", Q:"#35164f", O:"#ff9b3d", V:"#1f7a3a", S:"#f4a6b5", A:"#5fd0ff" });
  Object.assign(CHAPEU, {
    bone:   ["................", ".....000000.....", "....0rrrrrr0....", "...0rrrrrrrr00..", "..0rrrrWrrrr0L0.", "..0RRRRRRRRRRRR0"],
    palha:  ["................", ".....000000.....", "....0gggggg0....", "....0gGgGgg000..", "....0rrrrrr00L0.", "0gGgGgGgGgGgGgG0"],
    chef:   ["...000000000....", "..0WWWWWWWWW0...", "..0WWpWWWpWW0...", "...0WWWWWWW000..", "...0WWWWWWW00L0.", "...0pppppppp0..."],
    pirata: ["................", "....00000000....", "...0tttWWttt0...", "..0tttWnnWtt000.", ".0tttttttttt0L0.", "0tTtTtTtTtTtTtT0"],
    mago:   ["......00........", ".....0ww0.......", "....0wzww0......", "...0wwwwzw000...", "..0wzwwwwzww0L0.", ".0sssssssssss0.."],
    viking: [".W0........0W...", ".0W0.0000.0W0...", "..0W0IIII0W0....", "...0IIIIIII000..", "..0IKIIIIIII0L0.", "..0KKKKKKKKK0..."],
    anonovo:[".......0yy0.....", "......0gg0......", ".....0gPPg0.....", "....0PPggPP000..", "...0ggPPggPg0L0.", "..0WWWWWWWWWW0.."],
    noel:   ["..........0W0...", ".....00000WW0...", "....0rrrrrr0....", "...0rrrrrrrr00..", "..0rrrrrrrrr0L0.", "..0WWWWWWWWW0..."]
  });
  Object.assign(CASCO, { capRoxo:{ a:"#8a4fc4", b:"#c79bf0", d:"#4f2a7a" }, capPreto:{ a:"#2a2a30", b:"#5a5a66", d:"#101014" } });
  const barriga = (g, f) => { for (let y = 13; y <= 22; y++) for (let x = 0; x < MW; x++) if (g[y][x] === "5") { const c = f(x, y); if (c) g[y][x] = c; } };
  const ROUPA = {
    camisa(g){ barriga(g, (x, y) => y <= 19 ? "C" : ""); },
    listrada(g){ barriga(g, (x, y) => y <= 19 ? (y % 2 ? "W" : "w") : ""); },
    macacao(g){ barriga(g, (x, y) => y >= 15 ? "J" : (x === 6 || x === 9 ? "J" : "")); if (g[16][7] === "J") g[16][7] = "z"; },
    smoking(g){ barriga(g, (x, y) => x === 7 && y <= 18 ? "W" : "n"); }
  };
  const ROSTO = { oculos(g){ [[3,8],[4,8],[5,8],[6,8],[7,8]].forEach(([x,y]) => g[y][x] = "n"); }, bigode(g){ [[8,11],[9,11]].forEach(([x,y]) => g[y][x] = "n"); } };
  const EXTRA = {
    cachecol(g){ for (let x = 0; x < MW; x++) if (g[12][x] === "1" || g[12][x] === "B") g[12][x] = "c"; [[3,13],[3,14]].forEach(([x,y]) => g[y][x] = "c"); },
    gravata(g){ g[13][6] = "r"; g[13][7] = "n"; g[13][8] = "r"; },
    mochila(g){ for (let y = 14; y <= 17; y++) { g[y][0] = "M"; g[y][1] = "m"; } g[13][1] = "M"; g[18][0] = "M"; },
    capa(g){ for (let y = 13; y <= 21; y++) { g[y][0] = y % 3 ? "r" : "R"; } for (let y = 13; y <= 15; y++) if (g[y][1] === "." || g[y][1] === "0") g[y][1] = "R"; }
  };
  /* ---------- v8: roupas, rostos e extras novos. Nos bichos novos os acessórios usam os pontos de encaixe do bicho. ---------- */
  const cheio = (g, x, y) => x >= 0 && x < MW && g[y] && g[y][x] !== "." && g[y][x] !== "0";
  const borda = (g, y) => { for (let x = 0; x < MW; x++) if (g[y][x] !== ".") return x; return -1; };       // onde começam as costas nessa linha
  const olhos = b => b.olhos || [[6, 8]], boca = b => b.boca || [8, 11], nariz = b => b.nariz || [11, 9], pesc = b => b.pescoco || [12, 2, 9], grav = b => b.gravata || [7, 13];
  const velho = { oculos:ROSTO.oculos, bigode:ROSTO.bigode, cachecol:EXTRA.cachecol, gravata:EXTRA.gravata, mochila:EXTRA.mochila, capa:EXTRA.capa };
  Object.assign(ROUPA, {
    brasil(g){ barriga(g, (x, y) => y <= 19 ? (y === 13 ? "e" : y === 16 && (x === 7 || x === 8) ? "e" : "z") : ""); },
    heroi(g){ barriga(g, (x, y) => y === 19 ? "z" : y <= 18 ? (y === 15 && (x === 7 || x === 8) ? "z" : "w") : "r"); },
    pijama(g){ barriga(g, x => x % 2 ? "W" : "m"); },
    armadura(g){ barriga(g, (x, y) => y % 3 === 0 ? "K" : "I"); },
    havaiana(g){ barriga(g, (x, y) => y <= 19 ? ((x * 7 + y * 3) % 5 === 0 ? "W" : (x * 3 + y * 5) % 7 === 0 ? "z" : "c") : ""); },
    couro(g){ barriga(g, (x, y) => y <= 19 ? (x === 7 || x === 8 ? "W" : y === 13 ? "T" : "t") : ""); }
  });
  Object.assign(ROSTO, {
    oculos(g, b){ if (!b || !b.corpo) return velho.oculos(g); const os = olhos(b); os.forEach(([x, y]) => { for (let d = -1; d <= 1; d++) if (cheio(g, x + d, y) || d === 0) g[y][x + d] = "n"; });
      if (os.length > 1) for (let x = os[0][0] + 2; x < os[1][0] - 1; x++) g[os[0][1]][x] = "n"; else for (let x = os[0][0] - 2; cheio(g, x, os[0][1]); x--) g[os[0][1]][x] = "n"; },
    bigode(g, b){ if (!b || !b.corpo) return velho.bigode(g); const [x, y] = boca(b); [[x, y], [x + 1, y], [x - 1, y]].forEach(([a, c]) => { if (cheio(g, a, c)) g[c][a] = "n"; }); },
    monoculo(g, b){ const [x, y] = olhos(b)[olhos(b).length - 1]; [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].forEach(([a, c]) => { if (cheio(g, a, c)) g[c][a] = "g"; }); if (cheio(g, x + 1, y + 2)) g[y + 2][x + 1] = "G"; },
    tapaOlho(g, b){ const [x, y] = olhos(b)[0]; g[y][x] = "n"; [[x - 1, y], [x + 1, y - 1], [x - 1, y - 1], [x - 2, y - 1], [x + 2, y - 2]].forEach(([a, c]) => { if (cheio(g, a, c)) g[c][a] = "n"; }); },
    palhaco(g, b){ const [x, y] = nariz(b); [[x, y], [x + 1, y], [x, y + 1]].forEach(([a, c]) => { if (cheio(g, a, c) || (a === x && c === y)) g[c][a] = "r"; }); },
    mascara(g, b){ olhos(b).forEach(([x, y]) => { for (let d = -3; d <= 2; d++) if (d && cheio(g, x + d, y)) g[y][x + d] = "w"; [[x - 1, y - 1], [x, y - 1], [x + 1, y - 1]].forEach(([a, c]) => { if (cheio(g, a, c)) g[c][a] = "w"; }); }); },
    grau(g, b){ olhos(b).forEach(([x, y]) => { [[x - 1, y], [x + 1, y]].forEach(([a, c]) => { if (cheio(g, a, c)) g[c][a] = "A"; }); [[x, y - 1], [x, y + 1]].forEach(([a, c]) => { if (cheio(g, a, c)) g[c][a] = "n"; }); if (cheio(g, x - 2, y)) g[y][x - 2] = "n"; }); }
  });
  Object.assign(EXTRA, {
    cachecol(g, b){ if (!b || !b.corpo) return velho.cachecol(g); const [y, x0, x1] = pesc(b); for (let x = x0; x <= x1; x++) if (cheio(g, x, y)) g[y][x] = "c"; [[x0, y + 1], [x0, y + 2]].forEach(([a, c]) => { if (g[c][a] !== ".") g[c][a] = "c"; }); },
    gravata(g, b){ if (!b || !b.corpo) return velho.gravata(g); const [x, y] = grav(b); g[y][x - 1] = "r"; g[y][x] = "n"; g[y][x + 1] = "r"; },
    mochila(g, b){ if (!b || !b.corpo) return velho.mochila(g); for (let y = 13; y <= 17; y++) { const x = Math.max(1, borda(g, y)); g[y][x] = "m"; g[y][x - 1] = "M"; } },
    capa(g, b){ if (!b || !b.corpo) return velho.capa(g); for (let y = 13; y <= 21; y++) { const x = Math.max(0, borda(g, y)); g[y][x] = y % 3 ? "r" : "R"; if (x > 0 && y >= 15) g[y][x - 1] = "R"; } },
    colar(g, b){ const [y, x0, x1] = pesc(b); for (let x = x0; x <= x1; x++) if (cheio(g, x, y) && (x + y) % 2) g[y][x] = "g"; const [gx, gy] = grav(b); g[gy][gx] = "g"; if (cheio(g, gx, gy + 1)) g[gy + 1][gx] = "G"; },
    medalha(g, b){ const [gx, gy] = grav(b); [[gx, gy, "r"], [gx, gy + 1, "g"], [gx, gy + 2, "g"], [gx + 1, gy + 1, "G"]].forEach(([a, c, k]) => { if (cheio(g, a, c)) g[c][a] = k; }); },
    asas(g){ for (let y = 13; y <= 17; y++) { const x = Math.max(2, borda(g, y)); g[y][x - 1] = "W"; if (y <= 15) g[y][x - 2] = y === 13 ? "W" : "p"; } const x = Math.max(2, borda(g, 12)); if (g[12][x - 1] === ".") g[12][x - 1] = "W"; },
    jetpack(g){ for (let y = 13; y <= 17; y++) { const x = Math.max(1, borda(g, y)); g[y][x] = "I"; g[y][x - 1] = y === 13 || y === 17 ? "K" : "I"; } const x = Math.max(1, borda(g, 18)); g[18][x - 1] = "O"; g[19][x - 1] = "r"; }
  });
  const NAJA_COR = {
    nCoral:{ b:["#c62b2b","#e85a4a","#7a1414"], v:["#f5e9d6","#ffffff","#bfae96"] }, nEsmeralda:{ b:["#1f7a3a","#3fae5c","#0f4a21"], v:["#d9f27a","#f0ffb0","#9ab83a"] },
    nGelo:{ b:["#3d7bd9","#8fc0ff","#234a8a"], v:["#e8f4fa","#ffffff","#9fb9c9"] }, nAlbina:{ b:["#f0e9e0","#ffffff","#c9bfb2"], v:["#f4a6b5","#ffd0da","#d9788c"] },
    nReal:{ b:["#5b2a8a","#8a4fc4","#35164f"], v:["#ffd257","#fff0b0","#b88a12"] }
  };
  const NAJA_TOPO = {
    nOculos(s){ [[20,5],[21,5],[22,5],[23,5],[19,5]].forEach(([x,y]) => sSet(s, x, y, "#0d0b0a")); },
    nCartola(s){ for (let x = 18; x <= 23; x++) for (let y = 0; y <= 2; y++) sSet(s, x, y, y === 2 ? "#e0332a" : "#221d26"); for (let x = 17; x <= 24; x++) sSet(s, x, 3, "#221d26"); },
    nCoroa(s){ [[18,1],[21,0],[24,1],[18,2],[19,2],[20,2],[21,1],[21,2],[22,2],[23,2],[24,2]].forEach(([x,y]) => sSet(s, x, y, "#ffd257")); for (let x = 18; x <= 24; x++) sSet(s, x, 3, "#b88a12"); sSet(s, 21, 2, "#e0332a"); }
  };
  Object.assign(NAJA_COR, {
    nLava:{ b:["#2a1410","#4a241a","#120806"], v:["#ff7a2a","#ffc457","#c9441c"] }, nNoite:{ b:["#1d2a52","#34488a","#0e1630"], v:["#cfd8e8","#ffffff","#8c9ab8"] },
    nRosa:{ b:["#e85a9a","#ff9cc4","#a8326c"], v:["#fff0f5","#ffffff","#f4b8d0"] }, nOuro:{ b:["#c9a23a","#ffe27a","#8a6a12"], v:["#fff6d0","#ffffff","#e3c56a"] }
  });
  Object.assign(NAJA_TOPO, {
    nBone(s){ for (let x = 18; x <= 23; x++) for (let y = 1; y <= 2; y++) sSet(s, x, y, "#e0332a"); for (let x = 19; x <= 22; x++) sSet(s, x, 0, "#e0332a"); for (let x = 18; x <= 26; x++) sSet(s, x, 3, "#8f1d17"); sSet(s, 20, 1, "#ffffff"); },
    nLaco(s){ [[19,1],[19,2],[19,3],[20,2],[21,2],[22,1],[22,2],[22,3]].forEach(([x, y]) => sSet(s, x, y, "#ff5fa2")); sSet(s, 20, 2, "#b8326c"); sSet(s, 21, 2, "#b8326c"); },
    nFesta(s){ [[21,-1],[20,0],[21,0],[22,0],[20,1],[21,1],[22,1],[19,2],[20,2],[21,2],[22,2],[23,2],[19,3],[20,3],[21,3],[22,3],[23,3]].forEach(([x, y], i) => sSet(s, x, y, i % 3 ? "#ff5fa2" : "#ffd257")); }
  });
  // grupos do guarda-roupa: [chave em S.uso, [[id, preço], ...]] — o primeiro de cada grupo é de graça e é o padrão
  const GRUPOS = [
    ["bicho",   [["toupeira",0],["toupmarrom",300],["tatu",400],["coelho",500],["raposa",600],["texugo",600],["pinguim",900]]],
    ["chapeu",  [["capacete",0],["capAzul",40],["capRosa",40],["capVerde",40],["festa",80],["gorro",100],["cowboy",120],["cartola",160],["coroa",1200]]],
    ["rosto",   [["semRosto",0],["bigode",60],["oculos",90]]],
    ["extra",   [["semExtra",0],["gravata",60],["cachecol",70],["mochila",110],["capa",150]]],
    ["roupa",   [["semRoupa",0],["camisa",50],["listrada",80],["macacao",120],["smoking",300]]],
    ["mascote", [["semMascote",0]]],   // 24/12: só cai dos chefões da Masmorra (desenhos em masmorra-itens.js)
    ["najaCor", [["nClassica",0],["nCoral",120],["nEsmeralda",120],["nGelo",160],["nAlbina",400],["nReal",700]]],
    ["najaTopo",[["nSem",0],["nOculos",100],["nCartola",150],["nCoroa",700]]],
    ["najaEst", [["nLisa",0],["nListrada",120],["nPintada",150],["nBrilho",400],["nFantasma",600],["nArco",1200],["nFogo",1500]]]   // 18/12: estampa da naja (desenhos em js/naja-estilos.js)
  ];
  { const mais = { bicho:[["capivara",1000],["gato",600],["caramelo",600],["sapo",900],["coruja",1100],["jabuti",1100],["panda",1500],["dino",2500]],
      chapeu:[["capRoxo",40],["capPreto",60],["bone",70],["palha",90],["chef",110],["noel",130],["pirata",300],["viking",400],["mago",500],["pescador",90],["anonovo",130]],   // 18/12: chapéu de pescador · 26/12: chapéu da virada
      rosto:[["grau",50],["tapaOlho",70],["monoculo",110],["palhaco",80],["mascara",120],["coracao",90],["snorkel",100]],   // 18/12: 2 novos
      extra:[["colar",90],["medalha",100],["asas",600],["jetpack",800],["pochete",80],["picareta",120],["boia",130],["violao",160]],   // 18/12: 4 novos
      roupa:[["brasil",100],["pijama",90],["havaiana",110],["couro",150],["heroi",300],["armadura",500],["abada",110]],   // 18/12: abadá
      najaCor:[["nRosa",140],["nNoite",180],["nLava",500],["nOuro",1000]], najaTopo:[["nLaco",80],["nBone",100],["nFesta",120],["nGorro",90],["nPalha",90],["nFone",110],["nFlores",110],["nChifres",130],["nAureola",160]] };   // 18/12: 6 chapéus novos (js/naja-estilos.js)
    GRUPOS.forEach(([k, lista]) => (mais[k] || []).forEach(it => lista.push(it))); }
  const TROF = {};   // 24/12: os itens que caem dos chefões da Masmorra (desenhos em masmorra-itens.js). Nos GRUPOS eles vêm com o chefão no 3º lugar: [id, 0, chefão]
  const LUZ_MEIO = ["toupeira", "toupmarrom"];   // 23/12 (pedido do quito): bichos com a lanterna no MEIO do capacete; os outros têm ela do lado
  const padrao = k => GRUPOS.find(g => g[0] === k)[1][0][0];
  const emUso = (k, uso = S.uso) => { const id = uso[k], g = GRUPOS.find(x => x[0] === k)[1]; return g.some(x => x[0] === id) && (tem(id) || id === padrao(k) || uso !== S.uso) ? id : padrao(k); };
  const TUDO_LIBERADO = false;  // 09/12 (pedido dele): skins TRANCADAS de novo (o presente de 2.000 moedas saiu em 23/12). Quem estava usando uma skin fica com ela de graça. (07/12 era true.)
  const tem = id => TUDO_LIBERADO || !!S.itens[id] || (id === "noel" && (window.NATAL || {}).on) || (id === "anonovo" && (window.ANONOVO || {}).on) || GRUPOS.some(g => g[1][0][0] === id);
  const nomeItem = id => L10("v6Itens")[id] || id;

  /* 09/12: CARTEIRA. moedas = ganhou − preço dos itens comprados (os de graça, em S.gratis, não contam).
     Por quê: a nuvem junta números pelo MAIOR, então "moedas" sozinho devolvia a moeda gasta ao juntar 2 celulares.
     Agora ganhou (só cresce) e os itens (soma dos dois celulares) se juntam certo, e o saldo é recalculado. */
  if (!S.gratis || typeof S.gratis !== "object") S.gratis = {};
  const precoDe = id => { for (const g of GRUPOS) { const it = g[1].find(x => x[0] === id); if (it) return it[1]; } return 0; };
  /* 22/12: PREÇOS NOVOS (os bichos ficaram mais caros, pra ter o que conquistar). Quem já tinha comprado não paga a diferença:
     cada compra guarda em S.pago quanto custou no dia, e o que foi comprado antes disso vale o preço antigo (PRECO_ANTES).
     Mudou um preço de novo? O que já foi comprado está em S.pago e não muda. Item fora desta lista e sem S.pago conta o preço de hoje.
     Os 8 bichos do bichos-chibi.js contam 0: até 22/12 o jogo esquecia de descontar eles ao abrir, então o saldo que a pessoa via já era sem eles. */
  const PRECO_ANTES = { toupmarrom:100, tatu:150, coelho:200, raposa:250, texugo:250, gato:250, caramelo:250, pinguim:300, sapo:300, capivara:300, coruja:350, jabuti:350, panda:450, dino:600, coroa:400, viking:220, mago:260, pirata:180, asas:220, jetpack:280, armadura:240, heroi:180, smoking:200, nAlbina:200, nReal:300, nLava:220, nOuro:350, nCoroa:250, nBrilho:200, nFantasma:250, nArco:400, nFogo:450,
    preguica:0, tucano:0, tamandua:0, mico:0, onca:0, boto:0, unicornio:0, dragao:0 };
  if (!S.pago || typeof S.pago !== "object") S.pago = {};
  const pagou = id => typeof S.pago[id] === "number" ? S.pago[id] : id in PRECO_ANTES ? PRECO_ANTES[id] : precoDe(id);
  const gasto = () => Object.keys(S.itens).reduce((n, id) => n + (S.itens[id] && !S.gratis[id] ? pagou(id) : 0), 0);
  const acerta = () => { S.moedas = Math.max(0, Math.round(S.ganhou - gasto())); };
  if (typeof S.ganhou !== "number") S.ganhou = (+S.moedas || 0) + gasto();           // quem já tinha: o saldo de hoje continua igual
  { const copia = ler(SELO, null), boa = c => !!c && typeof c.g === "number" && c.s === selo(c.g);   // 14/12: confere o selo (ver SELO, lá em cima)
    if ((typeof S.sg === "string" || copia) && S.sg !== selo(S.ganhou)) {                // sem selo nenhum = jogo de antes do selo: aceita e passa a selar
      console.warn("[moedas] selo não bate: volta pro último valor gravado pelo jogo");
      S.ganhou = boa(copia) ? copia.g : gasto(); } }                                      // sem cópia boa: saldo 0 (fica com os itens)
  if (!S.v2000) {
    GRUPOS.forEach(([k, lista]) => { const id = S.uso[k], it = lista.find(x => x[0] === id);
      if (it && it[1] > 0 && !S.itens[id]) { S.itens[id] = 1; S.gratis[id] = 1; } });   // vestido hoje = fica com ele de graça
    S.v2000 = Date.now();   // 23/12 (pedido do quito): ninguém mais ganha 2.000 moedas ao começar. Quem ganhou antes já tem elas somadas em "ganhou" e não muda nada. A marca fica: é ela que faz isto rodar uma vez só
  }
  /* 23/12: EVENTO DE NATAL (datas no js/natal-datas.js). Durante o evento o gorro é de graça pra todo mundo (ver "tem", acima) e quem está com o capacete
     padrão já abre o jogo de gorro, uma vez só: se trocar de chapéu, a escolha fica. Quem usa outro chapéu não muda. Acabou o evento: quem não comprou volta pro capacete. */
  if ((window.NATAL || {}).tela && !S.natal26) { S.natal26 = 1; if (emUso("chapeu") === "capacete") S.uso.chapeu = "noel"; }
  if (!(window.NATAL || {}).on && S.uso.chapeu === "noel" && !tem("noel")) S.uso.chapeu = "capacete";
  /* 26/12: ANO NOVO (datas no js/ano-novo-datas.js): a mesma ideia, com o chapéu da virada. Também troca o gorro que veio de graça no Natal; o gorro comprado fica. */
  if ((window.ANONOVO || {}).on && !S.ano27) { S.ano27 = 1; const c = emUso("chapeu"); if (c === "capacete" || (c === "noel" && !S.itens.noel)) S.uso.chapeu = "anonovo"; }
  if (!(window.ANONOVO || {}).on && S.uso.chapeu === "anonovo" && !tem("anonovo")) S.uso.chapeu = "capacete";
  acerta(); salva();

  /* ---------- v8: BICHOS EM RESOLUÇÃO DOBRADA (52 x 50 pixels finos), cada um com silhueta própria ----------
     Cada bicho é desenhado com formas (elipses, retângulos de canto redondo, curvas) em 3 tons: base, luz (de cima e da esquerda) e sombra.
     Cada bicho devolve os ENCAIXES: onde vão chapéu, olhos, nariz, boca, pescoço, peito e costas. Roupa pinta só as células marcadas como tronco. */
  const FW = 52, FH = 50, FCONT = "#1a1412";
  const fNovo = () => { const s = Spr(FW, FH); s.t = new Uint8Array(FW * FH); s.sh = new Uint8Array(FW * FH); return s; };
  const comHD = (s, op, f) => s.hd ? HD8.mudo(s, op, f) : f();   // 01/01: anota a forma pro desenho em HD (js/bichos-hd.js); sem ele, só pinta
  const fPoe = (s, x, y, pal, k, tag) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= FW || y >= FH) return; const i = y * FW + x; s.p[i] = pal[k]; s.sh[i] = k; if (tag !== undefined) s.t[i] = tag; };
  const fTom = (dx, dy) => { const t = dx * .6 + dy * .8; return t < -.4 ? 1 : t > .42 ? 2 : 0; };
  function fE(s, cx, cy, rx, ry, pal, tag, corta){ if (s.hd) s.hd.push(["E", cx, cy, rx, ry, pal, tag, corta]); for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
    const dx = (x + .5 - cx) / rx, dy = (y + .5 - cy) / ry; if (dx * dx + dy * dy > 1 || (corta && !corta(x, y))) continue; fPoe(s, x, y, pal, fTom(dx, dy), tag); } }
  function fR(s, x0, y0, x1, y1, r, pal, tag){ if (s.hd) s.hd.push(["R", x0, y0, x1, y1, r, pal, tag]); const w = x1 - x0 || 1, h = y1 - y0 || 1; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const ax = Math.min(x - x0, x1 - x), ay = Math.min(y - y0, y1 - y); if (ax < r && ay < r && (r - ax - .5) ** 2 + (r - ay - .5) ** 2 > r * r) continue;
    fPoe(s, x, y, pal, fTom(((x - x0) / w - .5) * 1.7, ((y - y0) / h - .5) * 1.7), tag); } }
  const fP = (s, pts, cor) => pts.forEach(([x, y]) => sSet(s, x, y, cor));
  function fTri(s, a, b, c, pal, tag){ if (s.hd) s.hd.push(["T", a, b, c, pal, tag]); const mnx = Math.min(a[0], b[0], c[0]), mxx = Math.max(a[0], b[0], c[0]), mny = Math.min(a[1], b[1], c[1]), mxy = Math.max(a[1], b[1], c[1]);
    const ar = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), A = ar(a, b, c) || 1;
    for (let y = mny; y <= mxy; y++) for (let x = mnx; x <= mxx; x++) { const p = [x, y], w0 = ar(b, c, p) / A, w1 = ar(c, a, p) / A, w2 = ar(a, b, p) / A; if (w0 < -.02 || w1 < -.02 || w2 < -.02) continue;
      fPoe(s, x, y, pal, fTom(((x - mnx) / (mxx - mnx || 1) - .5) * 1.6, ((y - mny) / (mxy - mny || 1) - .5) * 1.6), tag); } }
  function fCurva(s, P, r0, r1, pal, tag){ comHD(s, ["C", P, r0, r1, pal, tag], () => { for (let t = 0; t <= 1.001; t += .02) { const [x, y] = bez(...P, t), r = r0 + (r1 - r0) * t; fE(s, x, y, r, r, pal, tag); } }); }
  // olho com pupila e brilho; fechado vira um risquinho
  function fOlho(s, x, y, pose, pupila = "#16110f"){ if (pose === "blink") return fP(s, [[x - 1, y + 1], [x, y + 1], [x + 1, y + 1], [x + 2, y + 1]], pupila);
    fP(s, [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1], [x, y + 2], [x + 1, y + 2]], pupila); sSet(s, x, y, "#ffffff"); }
  const PAL8 = {
    capi:[["#a8743c","#c8935a","#7d5326"], ["#c9a06a","#dfbd8a","#a67c48"], ["#5b3a1f","#7a5230","#3d2510"]],
    gato:[["#e8912e","#f7b565","#b8651a"], ["#fff1dc","#ffffff","#d9c4a3"], ["#ff9aa8","#ffc0ca","#d9788c"], ["#7ed957","#b5f28f","#4f9a35"]],
    cara:[["#d99a4a","#eebb72","#a86a26"], ["#f2d3a0","#fbe6c3","#c9a56c"], ["#a86a26","#c98a3e","#7d4a16"], ["#e0332a","#ff6a5c","#9c1f1a"]],
    sapo:[["#4fae3a","#86d95a","#2f7a2a"], ["#e9f2a0","#f8ffd0","#b8c96a"], ["#fff6d0","#ffffff","#d9cf9a"]],
    coru:[["#8a6a4a","#a8875f","#5f4630"], ["#f0e2c0","#fff6e0","#cdb88a"], ["#ffd257","#fff0b0","#c9941c"], ["#6a4f36","#8a6a4a","#463220"], ["#f2a93b","#ffcf6b","#c97a1c"]],
    jabu:[["#6b7a3a","#8f9e52","#4a5626"], ["#b8c46a","#d3dd8c","#8a9648"], ["#e9dc9a","#f8f0c0","#bfb06a"], ["#8a6a3a","#a8875a","#5f4626"]],
    pand:[["#f5f5f0","#ffffff","#cfcfc8"], ["#2a2a30","#4a4a54","#121216"]],
    dino:[["#3fae6a","#6fd494","#2a7a48"], ["#f0e6a0","#fff8c8","#c2b46e"], ["#f2a93b","#ffd257","#c97a1c"], ["#2f8a52","#4fae6a","#1f6238"]]
  };
  // cada desenho devolve { chapeu:[x,y], olhos:[[x,y]...], nariz, boca, pescoco:[y,x0,x1], peito, costas, sobre(s), depois(s), semMochila }
  const FINO = {
    capivara(s, pose){ const [F, B, D] = PAL8.capi;
      fE(s, 12, 38, 9.5, 9.5, F); fR(s, 5, 45, 15, 48, 1, D);                              // quadril e pata de trás
      fE(s, 21, 35, 15, 11.5, F, 1); fE(s, 30, 37, 6, 8, B, 1);                             // corpo gordo e peito claro
      if (pose === "dig") { fR(s, 30, 36, 37, 39, 1, F); fR(s, 36, 35, 39, 40, 1, D); } else { fR(s, 27, 41, 31, 47, 1, [F[2], F[0], F[2]]); fR(s, 26, 46, 33, 48, 1, D); }
      fR(s, 20, 12, 44, 26, 4, F); fR(s, 35, 18, 44, 26, 3, [F[1], F[1], F[0]]);           // cabeção quadrado, chato em cima, focinho largo
      fR(s, 41, 14, 44, 18, 1, D); sSet(s, 43, 16, "#8a6240"); fP(s, [[36, 23], [37, 23], [38, 23], [39, 23], [40, 23], [41, 23], [42, 23], [43, 22]], D[2]);
      fP(s, [[31, 16], [32, 16], [33, 16], [34, 16]], F[2]); fOlho(s, 32, 17, pose === "blink" ? "blink" : "", "#16110f"); if (pose !== "blink") fP(s, [[32, 19], [33, 19]], F[0]);   // olho meio fechado (zen)
      return { chapeu:[17, 1], olhos:[[32, 17]], nariz:[41, 15], boca:[38, 22], pescoco:[26, 21, 33], peito:[30, 30], costas:[7, 27], sobre(){ fE(s, 22.5, 12.5, 2.6, 2.6, D); } }; },
    gato(s, pose){ const [F, W, K, I] = PAL8.gato, C = 26;
      fCurva(s, [[C + 7, 45], [C + 17, 47], [C + 18, 34], [C + 14, 26]], 2.3, 1.6, F); fE(s, C + 12.5, 25, 1.8, 1.8, W);     // cauda levantada, ponta clara
      fE(s, C, 37, 9.5, 10.5, F, 1); fE(s, C, 39, 5, 7.5, W, 1);
      if (pose === "dig") { fR(s, C - 6, 40, C - 2, 44, 1, W); fR(s, C + 2, 44, C + 6, 48, 1, W); } else { fR(s, C - 6, 44, C - 2, 48, 1, W); fR(s, C + 2, 44, C + 6, 48, 1, W); }
      fE(s, C, 22, 12.5, 7.5, F); fE(s, C, 20, 11.5, 9.5, F); fE(s, C, 25, 5.5, 3.5, W);                                  // cabeça larga e focinho claro
      fP(s, [[C - 1, 12], [C, 12], [C - 4, 13], [C + 3, 13], [C - 1, 14], [C, 14]], F[2]);                                 // listras na testa
      [[C - 7, 19], [C + 5, 19]].forEach(([x, y]) => { if (pose === "blink") fOlho(s, x, y, "blink"); else { fR(s, x - 1, y - 1, x + 2, y + 2, 1, I); fP(s, [[x, y - 1], [x, y], [x, y + 1], [x, y + 2], [x + 1, y], [x + 1, y + 1]], "#16110f"); sSet(s, x - 1, y - 1, "#ffffff"); } });
      fP(s, [[C - 1, 23], [C, 23]], K[0]); fP(s, [[C - 2, 25], [C - 1, 24], [C, 24], [C + 1, 25]], "#7a3d10");
      return { frente:1, chapeu:[C - 15, 1], olhos:[[C - 7, 19], [C + 5, 19]], nariz:[C - 1, 23], boca:[C - 1, 25], pescoco:[28, C - 8, C + 8], peito:[C, 31], costas:[C - 13, 30],
        sobre(){ fTri(s, [C - 12, 6], [C - 13, 15], [C - 5, 13], F); fTri(s, [C + 11, 6], [C + 4, 13], [C + 12, 15], F); fTri(s, [C - 11, 9], [C - 11, 14], [C - 7, 13], K); fTri(s, [C + 10, 9], [C + 6, 13], [C + 10, 14], K); },
        depois(){ fP(s, [[C - 16, 22], [C - 15, 22], [C - 14, 22], [C - 16, 25], [C - 15, 24], [C - 14, 24], [C + 13, 22], [C + 14, 22], [C + 15, 22], [C + 13, 24], [C + 14, 24], [C + 15, 25]], "#fff6e6"); } }; },
    caramelo(s, pose){ const [F, B, E, V] = PAL8.cara;
      fCurva(s, [[9, 31], [4, 30], [2, 24], [5, 18]], 2.2, 1.3, F); fE(s, 5, 18, 1.5, 1.5, B);                             // rabo pra cima
      fR(s, 12, 40, 15, 47, 1, [F[2], F[0], F[2]]); fR(s, 27, 40, 30, 47, 1, [F[2], F[0], F[2]]);                          // patas do lado de lá
      fE(s, 19, 34, 12.5, 8, F, 1); fE(s, 20, 38, 9, 4, B, 1);
      fR(s, 8, 39, 11, 47, 1, F); fR(s, 7, 46, 12, 48, 1, B);
      if (pose === "dig") { fR(s, 30, 36, 36, 39, 1, F); fR(s, 35, 36, 38, 40, 1, B); } else { fR(s, 23, 40, 26, 47, 1, F); fR(s, 22, 46, 27, 48, 1, B); }
      fE(s, 28, 27, 5, 7, F); fR(s, 24, 23, 33, 25, 1, V); sSet(s, 30, 26, "#ffd257");                                    // pescoço e coleira
      fE(s, 31, 18, 8, 7, F); fR(s, 35, 17, 43, 23, 2, F); fE(s, 39, 22, 4, 2, B);                                        // cabeça e focinho comprido
      fR(s, 42, 16, 45, 19, 1, ["#1a1210", "#3a302c", "#0d0b0a"]); sSet(s, 43, 16, "#8a807a");
      fP(s, [[37, 23], [38, 23], [39, 23], [40, 23], [41, 23], [42, 22]], "#5b3410"); if (pose !== "blink") fP(s, [[40, 24], [41, 24]], "#e85a6a");
      fOlho(s, 34, 15, pose === "blink" ? "blink" : "");
      fE(s, 27, 19, 3, 6, E);                                                                                              // orelha caída
      return { chapeu:[16, 0], olhos:[[34, 15]], nariz:[42, 16], boca:[38, 22], pescoco:[23, 24, 33], peito:[27, 30], costas:[5, 27] }; },
    sapo(s, pose){ const [F, B, O] = PAL8.sapo, C = 26;
      fE(s, C - 15, 40, 7, 6.5, F); fE(s, C + 15, 40, 7, 6.5, F); fR(s, C - 22, 45, C - 12, 48, 1, [F[1], F[1], F[0]]); fR(s, C + 12, 45, C + 22, 48, 1, [F[1], F[1], F[0]]);   // pernas dobradas
      fE(s, C, 36, 14.5, 11, F, 1); fE(s, C, 39, 10, 8, B, 1);
      if (pose === "dig") { fR(s, C - 10, 34, C - 7, 41, 1, F); fR(s, C + 7, 38, C + 10, 47, 1, F); } else { fR(s, C - 10, 38, C - 7, 47, 1, F); fR(s, C + 7, 38, C + 10, 47, 1, F); }
      fR(s, C - 12, 46, C - 6, 48, 1, [F[1], F[1], F[0]]); fR(s, C + 6, 46, C + 12, 48, 1, [F[1], F[1], F[0]]);
      fE(s, C, 23, 13.5, 8, F);                                                                                            // cabeça larga e chata
      fP(s, [[C - 2, 21], [C + 2, 21]], F[2]); for (let x = C - 10; x <= C + 10; x++) sSet(s, x, 26, "#1a3d12"); fP(s, [[C - 11, 25], [C + 11, 25]], "#1a3d12");
      fP(s, [[C - 12, 22], [C - 11, 22], [C - 12, 23], [C + 11, 22], [C + 12, 22], [C + 12, 23]], "#ff9aa8");
      return { frente:1, chapeu:[C - 15, 1], olhos:[[C - 9, 15], [C + 7, 15]], nariz:[C - 1, 22], boca:[C - 1, 27], pescoco:[29, C - 12, C + 12], peito:[C, 32], costas:[C - 16, 30],
        sobre(){ [C - 8, C + 8].forEach(x => { fE(s, x, 16.5, 4.6, 4.6, F); fE(s, x, 16.5, 3.1, 3.1, O); fOlho(s, x - 1, 15, pose === "blink" ? "blink" : ""); }); } }; },
    coruja(s, pose){ const [F, B, G, D, L] = PAL8.coru, C = 26;
      fR(s, C - 7, 46, C - 2, 48, 1, L); fR(s, C + 2, 46, C + 7, 48, 1, L);                                                // pés
      fE(s, C, 31, 13, 16.5, F); fE(s, C, 37, 9, 10, B, 1);                                                                // corpo oval e peito
      for (let y = 31; y <= 45; y += 3) for (let x = C - 7 + ((y / 3 | 0) % 2) * 2; x <= C + 6; x += 4) if (s.t[y * FW + x] && s.t[(y + 1) * FW + x + 1]) { fP(s, [[x, y], [x + 1, y + 1], [x + 2, y]], "#b89a6a"); [[x, y], [x + 1, y + 1], [x + 2, y]].forEach(([a, b]) => s.t[b * FW + a] = 2); }   // penas em "V"
      if (pose === "dig") { fE(s, C - 13, 30, 4.5, 9, D); fE(s, C + 12.5, 35, 4.5, 10, D); } else { fE(s, C - 12.5, 35, 4.5, 10, D); fE(s, C + 12.5, 35, 4.5, 10, D); }   // asas
      fE(s, C - 6, 21, 6.5, 6.5, [F[1], "#c2a57c", F[0]]); fE(s, C + 6, 21, 6.5, 6.5, [F[1], "#c2a57c", F[0]]);              // disco do rosto
      [C - 6, C + 6].forEach(x => { fE(s, x, 21, 4.2, 4.2, G); if (pose === "blink") fOlho(s, x - 1, 20, "blink"); else { fR(s, x - 2, 19, x + 1, 22, 1, ["#16110f", "#16110f", "#16110f"]); sSet(s, x - 2, 19, "#16110f"); sSet(s, x - 1, 20, "#ffffff"); } });
      fTri(s, [C - 2, 23], [C + 1, 23], [C, 27], L);                                                                       // bico
      return { frente:1, chapeu:[C - 15, 4], olhos:[[C - 7, 20], [C + 5, 20]], nariz:[C - 1, 24], boca:[C - 1, 28], pescoco:[29, C - 11, C + 11], peito:[C, 32], costas:[C - 15, 30],
        sobre(){ fTri(s, [C - 14, 9], [C - 12, 17], [C - 7, 15], D); fTri(s, [C + 13, 9], [C + 6, 15], [C + 11, 17], D); } }; },
    jabuti(s, pose){ const [C0, P, Y, M] = PAL8.jabu;
      fTri(s, [1, 40], [5, 37], [5, 41], P);                                                                               // rabinho
      fR(s, 6, 40, 11, 47, 1, P); fP(s, [[6, 48], [8, 48], [10, 48]], "#f5f0d8");
      if (pose === "dig") { fR(s, 26, 37, 33, 41, 1, P); fP(s, [[34, 38], [34, 40]], "#f5f0d8"); } else { fR(s, 24, 40, 29, 47, 1, P); fP(s, [[24, 48], [26, 48], [28, 48]], "#f5f0d8"); }
      fE(s, 34, 32, 4, 6, P); fE(s, 36, 26, 6.2, 5.6, P);                                                                  // pescoço curto e cabeça
      fP(s, [[36, 29], [37, 29], [38, 29], [39, 29], [40, 29], [41, 28]], "#4a5626"); sSet(s, 41, 25, "#4a5626"); fOlho(s, 37, 23, pose === "blink" ? "blink" : "");
      fE(s, 17, 39, 15.5, 16, C0, 1, (x, y) => y <= 40);                                                                    // casco em cúpula
      const linha = pts => pts.forEach(([x, y]) => { const i = y * FW + x; if (s.t[i] === 1) { s.p[i] = M[2]; s.t[i] = 2; } });
      const seg = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)), o = []; for (let k = 0; k <= n; k++) o.push([Math.round(x0 + (x1 - x0) * k / n), Math.round(y0 + (y1 - y0) * k / n)]); linha(o); };
      [[12, 26, 22, 26], [12, 26, 9, 31], [22, 26, 25, 31], [9, 31, 12, 36], [25, 31, 22, 36], [12, 36, 22, 36], [9, 31, 3, 32], [25, 31, 31, 32], [12, 36, 10, 40], [22, 36, 24, 40], [14, 26, 15, 23], [20, 26, 19, 23]].forEach(a => seg(...a));   // placas
      for (let y = 27; y <= 35; y++) for (let x = 11; x <= 23; x++) { const i = y * FW + x; if (s.t[i] === 1 && (x + y) % 5 === 0) s.p[i] = M[0]; }
      fR(s, 2, 40, 32, 42, 1, [M[1], M[1], M[0]]); fR(s, 5, 43, 30, 44, 1, Y);                                              // aba do casco e barriga
      return { chapeu:[28, 15], chapeuK:1, olhos:[[37, 23]], nariz:[40, 25], boca:[38, 28], pescoco:[31, 31, 37], peito:[33, 34], costas:[8, 20], semMochila:1 }; },
    panda(s, pose){ const [W, K] = PAL8.pand, C = 26;
      fE(s, C - 10, 45, 6, 4.5, K); fE(s, C + 10, 45, 6, 4.5, K); fP(s, [[C - 11, 46], [C - 9, 46], [C + 9, 46], [C + 11, 46]], "#6a6a74");   // pés
      fE(s, C, 38, 14, 10.5, W, 1);
      fR(s, C - 11, 28, C + 11, 31, 1, K, 1);                                                                               // faixa preta dos ombros
      if (pose === "dig") { fE(s, C - 13, 31, 4.5, 6, K); fE(s, C + 13, 36, 4.5, 7.5, K); } else { fE(s, C - 13, 36, 4.5, 7.5, K); fE(s, C + 13, 36, 4.5, 7.5, K); }
      fE(s, C, 20, 13, 10, W);                                                                                              // cabeção redondo
      [[C - 6, 1], [C + 6, -1]].forEach(([x, d]) => { fE(s, x - d * .6, 20.5, 3.3, 4, K); fE(s, x + d * .8, 18.5, 2.6, 3, K); });   // manchas inclinadas
      [[C - 7, 19], [C + 5, 19]].forEach(([x, y]) => { if (pose === "blink") fP(s, [[x, y + 1], [x + 1, y + 1]], "#8a8a94"); else { fP(s, [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]], "#f5f5f0"); sSet(s, x + 1, y + 1, "#16110f"); } });
      fR(s, C - 2, 23, C + 1, 24, 1, K); fP(s, [[C - 1, 25], [C, 25], [C - 2, 26], [C + 1, 26]], "#3a3a42");
      return { frente:1, chapeu:[C - 15, 0], olhos:[[C - 7, 19], [C + 5, 19]], nariz:[C - 1, 23], boca:[C - 1, 26], pescoco:[29, C - 10, C + 10], peito:[C, 33], costas:[C - 17, 30],
        sobre(){ fE(s, C - 11.5, 11.5, 4, 4, K); fE(s, C + 11.5, 11.5, 4, 4, K); } }; },
    dino(s, pose){ const [F, B, O, D] = PAL8.dino;
      fCurva(s, [[14, 37], [8, 40], [3, 36], [1, 28]], 5, 1.2, F);                                                         // cauda grossa
      fR(s, 22, 42, 25, 47, 1, [F[2], F[0], F[2]]); fR(s, 21, 46, 27, 48, 1, [F[2], F[0], F[2]]);                          // perna de lá
      fE(s, 19, 32, 10, 10, F, 1); fE(s, 25, 28, 7, 7.5, F, 1); fE(s, 24, 33, 6, 7, B, 1);                                  // corpo inclinado e barriga
      fE(s, 16, 40, 6, 6, F); fR(s, 14, 43, 18, 47, 1, F); fR(s, 13, 46, 21, 48, 1, F); fP(s, [[19, 48], [21, 48], [17, 48]], "#fff8e0");   // coxa e pé com garras
      if (pose === "dig") { fR(s, 30, 27, 35, 28, 0, F); fP(s, [[36, 27], [36, 29]], "#fff8e0"); } else { fR(s, 30, 30, 34, 31, 0, F); fP(s, [[35, 31], [34, 32]], "#fff8e0"); }   // bracinho
      fE(s, 29, 22, 5, 6, F);                                                                                               // pescoço
      fR(s, 26, 11, 45, 22, 3, F); fR(s, 31, 22, 44, 26, 1, [F[2], F[0], D[2]]);                                             // cabeção e mandíbula
      for (let x = 32; x <= 43; x += 2) sSet(s, x, 22, "#ffffff"); for (let x = 33; x <= 43; x += 2) sSet(s, x, 22, "#123d22"); for (let x = 31; x <= 44; x++) sSet(s, x, 23, "#123d22");
      fP(s, [[33, 13], [34, 13], [35, 13], [36, 13], [37, 13]], D[2]); fOlho(s, 35, 14, pose === "blink" ? "blink" : ""); fP(s, [[43, 14], [42, 14]], D[2]);
      return { chapeu:[19, 0], olhos:[[35, 14]], nariz:[42, 13], boca:[37, 24], pescoco:[24, 24, 32], peito:[27, 30], costas:[10, 24],
        sobre(){ [[25, 16, 3], [21, 19, 3], [16, 22, 4], [11, 25, 4], [6, 29, 3], [3, 31, 2]].forEach(([x, y, h]) => fTri(s, [x - 2, y + h], [x, y], [x + 2, y + h], O)); } }; }
  };
  /* ---- roupa: pinta só o tronco, guardando luz e sombra; u e v = posição dentro do tronco (0 a 1), pra botão e gola caírem no lugar em qualquer corpo ---- */
  const T8 = { verm:["#e0332a","#ff6a5c","#9c1f1a"], azul:["#3d7bd9","#7fb0ff","#234a8a"], branco:["#f5f5f0","#ffffff","#c9c9c2"], jeans:["#3d6fc4","#6f9be6","#27488a"], preto:["#26232b","#4a4654","#121016"],
    amar:["#ffd257","#fff0a0","#c99a1c"], verde:["#2f9a4a","#5fd47a","#1f6a32"], ceu:["#8fc0ff","#c4dcff","#5f8fd0"], aco:["#b8c0cc","#e3e8f0","#7a8494"], aco2:["#7a8494","#a3acb9","#525a68"], couro:["#3a2a22","#5f463a","#1f1612"] };
  const ROUPA8 = {
    camisa:(u, v) => v < .12 ? T8.branco : T8.verm,
    listrada:(u, v, x, y) => (y >> 1) % 2 ? T8.branco : T8.azul,
    macacao:(u, v) => v > .42 ? (Math.abs(u - .5) < .08 && v < .55 ? T8.amar : T8.jeans) : (Math.abs(u - .28) < .07 || Math.abs(u - .72) < .07 ? T8.jeans : null),
    smoking:(u, v) => Math.abs(u - .5) < .13 ? (v < .16 ? T8.verm : T8.branco) : T8.preto,
    brasil:(u, v) => v < .13 || (Math.abs(u - .5) < .1 && v > .3 && v < .55) ? T8.verde : T8.amar,
    heroi:(u, v) => v > .82 ? T8.verm : v > .7 ? T8.amar : (Math.abs(u - .5) < .16 && v > .22 && v < .5 ? T8.amar : T8.azul),
    pijama:(u, v, x) => (x >> 1) % 2 ? T8.branco : T8.ceu,
    armadura:(u, v, x, y) => y % 5 === 0 ? T8.aco2 : (x + y * 3) % 11 === 0 ? T8.branco : T8.aco,
    havaiana:(u, v, x, y) => (x * 7 + y * 13) % 17 < 2 ? T8.branco : (x * 5 + y * 3) % 19 < 2 ? T8.amar : T8.verm,
    couro:(u, v) => Math.abs(u - .5) < .05 ? T8.aco : v < .14 ? T8.preto : T8.couro
  };
  function fRoupa(s, f){ if (s.hd) s.hd.push(["V", f]); let x0 = 99, x1 = -1, y0 = 99, y1 = -1; for (let i = 0; i < s.t.length; i++) if (s.t[i]) { const x = i % FW, y = (i / FW) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * FW + x; if (!s.t[i]) continue; const pal = f((x - x0) / (x1 - x0 || 1), (y - y0) / (y1 - y0 || 1), x, y); if (pal) s.p[i] = pal[s.t[i] === 2 ? 2 : s.sh[i]]; } }
  /* ---- acessórios: usam os encaixes do bicho ---- */
  const cheioF = (s, x, y) => !!sGet(s, x, y);
  const so = (s, pts, cor) => pts.forEach(([x, y]) => { if (cheioF(s, x, y)) sSet(s, x, y, cor); });
  const ROSTO8 = {
    oculos(s, a){ a.olhos.forEach(([x, y]) => { for (let yy = y - 1; yy <= y + 2; yy++) for (let xx = x - 2; xx <= x + 3; xx++) sSet(s, xx, yy, "#16110f"); fP(s, [[x - 1, y - 1], [x, y - 1]], "#5a6a80"); sSet(s, x - 1, y, "#3a4658"); });
      const [x0, y0] = a.olhos[0]; if (a.olhos.length > 1) for (let x = x0 + 4; x < a.olhos[1][0] - 2; x++) sSet(s, x, y0, "#16110f"); else so(s, [[x0 - 3, y0], [x0 - 4, y0], [x0 - 5, y0], [x0 - 6, y0 + 1]], "#16110f"); },
    grau(s, a){ a.olhos.forEach(([x, y]) => { for (let xx = x - 2; xx <= x + 3; xx++) { sSet(s, xx, y - 2, "#16110f"); sSet(s, xx, y + 3, "#16110f"); } for (let yy = y - 1; yy <= y + 2; yy++) { sSet(s, x - 2, yy, "#16110f"); sSet(s, x + 3, yy, "#16110f"); } sSet(s, x + 2, y - 1, "#bfe4ff"); });
      const [x0, y0] = a.olhos[0]; if (a.olhos.length > 1) for (let x = x0 + 4; x < a.olhos[1][0] - 2; x++) sSet(s, x, y0, "#16110f"); else so(s, [[x0 - 3, y0], [x0 - 4, y0], [x0 - 5, y0]], "#16110f"); },
    bigode(s, a){ const [x, y] = a.boca; so(s, [[x - 3, y], [x - 2, y - 1], [x - 1, y - 1], [x, y - 1], [x + 1, y - 1], [x + 2, y - 1], [x + 3, y - 1], [x + 4, y], [x - 4, y + 1], [x + 5, y + 1], [x - 1, y], [x + 2, y]], "#2a1a12"); },
    monoculo(s, a){ const [x, y] = a.olhos[a.olhos.length - 1]; for (let xx = x - 1; xx <= x + 2; xx++) { sSet(s, xx, y - 2, "#ffd257"); sSet(s, xx, y + 3, "#c99a1c"); } for (let yy = y - 1; yy <= y + 2; yy++) { sSet(s, x - 2, yy, "#ffd257"); sSet(s, x + 3, yy, "#c99a1c"); }
      so(s, [[x + 3, y + 4], [x + 3, y + 5], [x + 4, y + 6], [x + 4, y + 7]], "#ffd257"); },
    tapaOlho(s, a){ const [x, y] = a.olhos[0]; for (let yy = y - 1; yy <= y + 3; yy++) for (let xx = x - 1; xx <= x + 2; xx++) sSet(s, xx, yy, "#16110f"); sSet(s, x, y, "#3a3a44");
      for (let d = 1; d <= 9; d++) so(s, [[x - 1 - d, y - 1 - (d >> 1)], [x + 2 + d, y - 1 - (d >> 1)]], "#16110f"); },
    palhaco(s, a){ const [x, y] = a.nariz; for (let yy = y - 1; yy <= y + 2; yy++) for (let xx = x - 1; xx <= x + 2; xx++) if (!((xx === x - 1 || xx === x + 2) && (yy === y - 1 || yy === y + 2))) sSet(s, xx, yy, "#e0332a"); sSet(s, x, y - 1, "#ff8a7a"); sSet(s, x + 1, y + 2, "#9c1f1a"); },
    mascara(s, a){ const xs = a.olhos.map(o => o[0]), y = a.olhos[0][1]; for (let yy = y - 2; yy <= y + 3; yy++) for (let xx = Math.min(...xs) - 5; xx <= Math.max(...xs) + 6; xx++) if (cheioF(s, xx, yy)) sSet(s, xx, yy, yy === y - 2 ? "#7fb0ff" : yy === y + 3 ? "#234a8a" : "#3d7bd9");
      a.olhos.forEach(([x, yy]) => { fP(s, [[x, yy], [x + 1, yy], [x, yy + 1], [x + 1, yy + 1], [x - 1, yy], [x + 2, yy + 1]], "#ffffff"); sSet(s, x + 1, yy + 1, "#16110f"); }); }
  };
  // os que ficam ATRÁS do bicho (desenhados antes do corpo)
  const ATRAS8 = {
    mochila(s, a){ if (a.semMochila) return; const [x, y] = a.costas; fR(s, x - 1, y, x + 6, y + 11, 2, ["#4c8dff", "#8fb8ff", "#2f5fb8"]); fR(s, x, y + 5, x + 4, y + 9, 1, ["#2f5fb8", "#4c8dff", "#1f3f80"]); sSet(s, x + 2, y + 6, "#ffd257"); },
    capa(s, a){ const [x, y] = a.costas; for (let k = 0; k <= 18; k++) for (let xx = Math.round(x - 1 - k * .45); xx <= x + 9; xx++) if (y + k < FH - 1) { sSet(s, xx, y + k, k > 15 || xx < x - k * .45 + 1 ? "#9c1f1a" : (xx + k) % 7 === 0 ? "#ff6a5c" : "#e0332a"); } },
    asas(s, a){ const [x, y] = a.costas, P = ["#f5f5f0", "#ffffff", "#c9d6e6"]; fE(s, x - 1, y + 1, 6, 4.5, P); fE(s, x, y + 6, 4.5, 3.5, P); fE(s, x + 1, y + 10, 3, 2.5, P);
      if (a.frente) { const xr = FW - 1 - x; fE(s, xr + 1, y + 1, 6, 4.5, P); fE(s, xr, y + 6, 4.5, 3.5, P); fE(s, xr - 1, y + 10, 3, 2.5, P); } },
    jetpack(s, a){ const [x, y] = a.costas; fR(s, x - 1, y, x + 5, y + 11, 2, T8.aco); fR(s, x, y + 2, x + 3, y + 4, 0, T8.aco2); fR(s, x, y + 12, x + 4, y + 13, 0, T8.aco2);
      fTri(s, [x, y + 14], [x + 4, y + 14], [x + 2, y + 20], ["#ff9b3d", "#ffd257", "#e0332a"]); sSet(s, x + 2, y + 15, "#fff6a0"); }
  };
  const EXTRA8 = {
    cachecol(s, a){ const [y, x0, x1] = a.pescoco; for (let yy = y; yy <= y + 2; yy++) for (let x = x0; x <= x1; x++) if (cheioF(s, x, yy)) sSet(s, x, yy, yy === y ? "#ff6a5c" : yy === y + 2 ? "#9c1f1a" : "#e0332a");
      for (let k = 0; k <= 6; k++) so(s, [[x0 + 2, y + 3 + k], [x0 + 3, y + 3 + k]], k === 6 ? "#ffd257" : k % 2 ? "#e0332a" : "#c22a22"); },
    gravata(s, a){ const [x, y] = a.peito; fP(s, [[x - 3, y - 1], [x - 3, y], [x - 3, y + 1], [x - 2, y - 1], [x - 2, y], [x - 2, y + 1], [x - 1, y], [x + 1, y], [x + 2, y - 1], [x + 2, y], [x + 2, y + 1], [x + 3, y - 1], [x + 3, y], [x + 3, y + 1]], "#e0332a"); fP(s, [[x - 3, y + 1], [x + 3, y + 1]], "#9c1f1a"); sSet(s, x, y, "#16110f"); },
    colar(s, a){ const [y, x0, x1] = a.pescoco; for (let x = x0; x <= x1; x++) if (cheioF(s, x, y + 1) && x % 2) sSet(s, x, y + 1, "#ffd257"); const [px, py] = a.peito; so(s, [[px, py - 1], [px, py], [px - 1, py + 1], [px, py + 1], [px + 1, py + 1], [px, py + 2]], "#ffd257"); so(s, [[px, py + 1]], "#fff6a0"); },
    medalha(s, a){ const [x, y] = a.peito; so(s, [[x - 1, y - 2], [x + 1, y - 2], [x - 1, y - 1], [x + 1, y - 1]], "#e0332a"); so(s, [[x, y - 1], [x, y - 2]], "#3d7bd9");
      for (let yy = y; yy <= y + 3; yy++) for (let xx = x - 1; xx <= x + 2; xx++) if (!((xx === x - 1 || xx === x + 2) && (yy === y || yy === y + 3))) so(s, [[xx, yy]], "#ffd257"); so(s, [[x, y + 1]], "#fff6a0"); so(s, [[x + 1, y + 3], [x + 2, y + 2]], "#c99a1c"); }
  };
  /* ---------- 18/12 (pedido do quito): 8 acessórios novos ----------
     picareta e violão vão nas costas (ATRAS8: atrás do corpo de frente, por cima do tronco quando cava de costas);
     boia e pochete na frente (EXTRA8); óculos de coração e de mergulho (ROSTO8: a caixa do olho é x-1..x+3, y-2..y+3);
     chapéu de pescador (CHAPEU) e abadá (ROUPA8). Posições relativas ao encaixe "costas", pra servir de frente e de costas. */
  {
    const MAD = ["#9a6a3a", "#c08a52", "#6b4424"], ACO = ["#b8c0cc", "#e3e8f0", "#7a8494"], PAU = ["#d98a3a", "#f2b46a", "#a8601c"];
    const linha = (s, a, b, r, pal) => fCurva(s, [a, [a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3], [a[0] + (b[0] - a[0]) * 2 / 3, a[1] + (b[1] - a[1]) * 2 / 3], b], r, r, pal);
    Object.assign(ATRAS8, {
      picareta(s, a){ const [cx, cy] = a.costas, x = cx - 10, y = cy - 31;                      // cabo na diagonal, a cabeça de ferro aparece no alto à direita
        linha(s, [x + 10, y + 47], [x + 40, y + 12], 1.3, MAD);
        fCurva(s, [[x + 31, y + 6], [x + 37, y + 7], [x + 44, y + 11], [x + 48, y + 19]], 1.8, 1.1, ACO); sSet(s, x + 36, y + 6, "#ffffff"); },
      violao(s, a){ const [cx, cy] = a.costas, x = cx - 10, y = cy - 31;                         // violão pendurado do lado esquerdo
        linha(s, [x + 8, y + 30], [x + 6, y + 8], 1.2, ["#5a3a1f", "#7a5230", "#3d2510"]); fR(s, x + 3, y + 3, x + 8, y + 8, 1, ["#3d2510", "#5a3a1f", "#2a180a"]);
        fE(s, x + 8, y + 42, 6, 6.5, PAU); fE(s, x + 8, y + 33.5, 4.6, 4.4, PAU); fE(s, x + 8, y + 39, 1.8, 1.8, ["#2a180a", "#3d2510", "#1a0f06"]);
        fP(s, [[x + 7, y + 46], [x + 8, y + 46], [x + 9, y + 46]], "#3d2510"); }
    });
    Object.assign(EXTRA8, {
      boia(s, a){ const [px, py] = a.peito, Y = ["#ffd257", "#fff0a0", "#c99a1c"];             // boia de patinho na cintura
        for (let yy = py + 3; yy <= py + 11; yy++) for (let xx = px - 16; xx <= px + 16; xx++) { const dx = (xx + .5 - px) / 15.5, dy = (yy + .5 - (py + 7)) / 4.4; if (dx * dx + dy * dy > 1) continue;
          sSet(s, xx, yy, dy < -.45 ? Y[1] : dy > .5 ? Y[2] : Y[0]); }
        fE(s, px + 14, py + 2, 3.6, 3.4, Y); fP(s, [[px + 18, py + 2], [px + 19, py + 2], [px + 18, py + 3]], "#ff9b3d"); sSet(s, px + 15, py + 1, "#16110f"); },
      pochete(s, a){ const [px, py] = a.peito;                                                    // cinto e a bolsinha do lado
        for (let x = px - 12; x <= px + 12; x++) so(s, [[x, py + 5]], "#2a2a30");
        fR(s, px + 2, py + 4, px + 10, py + 9, 2, ["#ff5fa2", "#ff9ac4", "#b8326c"]); for (let x = px + 3; x <= px + 9; x++) sSet(s, x, py + 6, "#b8326c"); sSet(s, px + 9, py + 6, "#ffd257"); }
    });
    const coracao = (s, x, y, cor, luz) => { [[1, -2], [2, -2], [4, -2], [5, -2]].forEach(([dx, dy]) => sSet(s, x - 2 + dx, y + dy, cor));
      for (let dx = 0; dx <= 6; dx++) { sSet(s, x - 2 + dx, y - 1, cor); sSet(s, x - 2 + dx, y, cor); }
      for (let dx = 1; dx <= 5; dx++) sSet(s, x - 2 + dx, y + 1, cor); for (let dx = 2; dx <= 4; dx++) sSet(s, x - 2 + dx, y + 2, cor); sSet(s, x + 1, y + 3, cor); sSet(s, x - 1, y - 1, luz); };
    Object.assign(ROSTO8, {
      coracao(s, a){ a.olhos.forEach(([x, y]) => coracao(s, x, y, "#ff4f8a", "#ffc2dc")); if (a.olhos.length > 1) { const [x0, y0] = a.olhos[0]; for (let x = x0 + 5; x < a.olhos[1][0] - 2; x++) sSet(s, x, y0 - 1, "#c22a5a"); } },
      snorkel(s, a){ const xs = a.olhos.map(o => o[0]), y = a.olhos[0][1], x0 = Math.min(...xs) - 3, x1 = Math.max(...xs) + 5, AZ = "#2a7ad9";   // máscara de mergulho + tubo
        for (let x = x0; x <= x1; x++) { sSet(s, x, y - 3, AZ); sSet(s, x, y + 4, AZ); } for (let yy = y - 3; yy <= y + 4; yy++) { sSet(s, x0, yy, AZ); sSet(s, x1, yy, AZ); }
        for (let x = x0 + 1; x < x1; x++) sSet(s, x, y - 2, "#bfe8ff");   // reflexo no vidro
        for (let yy = y - 12; yy <= y + 2; yy++) sSet(s, x1 + 2, yy, "#ff9b3d"); fP(s, [[x1 + 1, y + 2], [x1 + 1, y - 12], [x1 + 3, y - 12]], "#ff9b3d"); }
    });
    CHAPEU.pescador = ["................", "....00000000....", "...0BBBBBBBB0...", "...0BBpBBBBB000.", "..0hhhhhhhhh0L0.", ".0BBBBBBBBBBBB0."];
    const AB = [["#ffd257", "#fff0a0", "#c99a1c"], ["#2f9a4a", "#5fd47a", "#1f6a32"], ["#3d7bd9", "#7fb0ff", "#234a8a"], ["#ff5fa2", "#ffb3d1", "#b8326c"]];
    ROUPA8.abada = (u, v, x, y) => v < .1 ? AB[3] : (x + y) % 6 === 0 ? AB[1 + ((x - y + 99) >> 3) % 3] : AB[0];   // abadá: amarelo com faixinhas coloridas na diagonal e gola rosa
    Object.assign(STR.pt.v6Itens, { picareta:"Picareta nas costas", violao:"Violão", boia:"Boia de patinho", pochete:"Pochete", coracao:"Óculos de coração", snorkel:"Óculos de mergulho", pescador:"Chapéu de pescador", abada:"Abadá de carnaval" });
    Object.assign(STR.en.v6Itens, { picareta:"Pickaxe on the back", violao:"Guitar", boia:"Duck float", pochete:"Fanny pack", coracao:"Heart glasses", snorkel:"Snorkel mask", pescador:"Bucket hat", abada:"Carnival shirt" });
  }
  // chapéu: os desenhos antigos (16 x 6) passam por um "dobrador" que arredonda as quinas (scale2x), pra combinar com o bicho fino
  function fChapeu(s, linhas, pal, hx, hy){ const g = (x, y) => (y < 0 || y > 5 || x < 0 || x > 15) ? "." : linhas[y][x];
    for (let y = 0; y < 6; y++) for (let x = 0; x < 16; x++) { const P = g(x, y), A = g(x, y - 1), B = g(x + 1, y), C = g(x - 1, y), D = g(x, y + 1);
      const q = [C === A && C !== D && A !== B ? A : P, A === B && A !== C && B !== D ? B : P, D === C && D !== B && C !== A ? C : P, B === D && B !== A && D !== C ? D : P];
      q.forEach((ch, k) => { const cor = pal[ch]; if (cor) sSet(s, hx + x * 2 + (k & 1), hy + y * 2 + (k >> 1), cor); }); }
    // um fio de luz no alto do chapéu
    for (let x = 0; x < 32; x++) for (let y = 0; y < 12; y++) { const c = sGet(s, hx + x, hy + y), cima = sGet(s, hx + x, hy + y - 1); if (c && cima === "#2d1411" && c !== "#2d1411" && c !== pal.L && y < 6) sSet(s, hx + x, hy + y, clareia(c)); } }
  // 23/12: gorro de Natal desenhado na resolução fina: barra branca fofinha, ponta caída com pompom e a lanterna no meio (hx + 15 = centro da cabeça)
  function fGorro(s, hx, hy){
    const V = ["#d92f27", "#f0594b", "#a01f19"], N = ["#f7f3ec", "#ffffff", "#cfd6e2"], C = "#7a1511";
    fE(s, hx + 14.5, hy + 10, 10.5, 9.8, [V[0], V[0], V[2]], undefined, (x, y) => y <= hy + 8);
    fE(s, hx + 10.5, hy + 4.5, 3.4, 2.4, [V[1], V[1], V[0]]);                                       // luz no pano
    fCurva(s, [[hx + 17, hy + 4], [hx + 25, hy], [hx + 31, hy + 3], [hx + 31.5, hy + 10]], 4, 1.8, V);   // a ponta cai pro lado
    fP(s, [[hx + 19, hy + 7], [hx + 20, hy + 6], [hx + 21, hy + 5], [hx + 22, hy + 5], [hx + 23, hy + 4], [hx + 24, hy + 4], [hx + 25, hy + 5]], C);   // dobra
    fR(s, hx + 2, hy + 8, hx + 26, hy + 12, 2, N);                                                 // barra
    for (let x = hx + 4; x < hx + 26; x += 4) sSet(s, x, hy + 12, N[2]);
    fE(s, hx + 31, hy + 13, 4.4, 4.4, [FCONT, FCONT, FCONT]); fE(s, hx + 31, hy + 13, 3.4, 3.4, N);   // pompom, com contorno pra não sumir na barra
    fR(s, hx + 12, hy + 6, hx + 17, hy + 11, 1, ["#3a2a1a", "#5a4630", "#1f150c"]); fR(s, hx + 13, hy + 7, hx + 16, hy + 10, 0, [MCOL.L, MCOL.L, MCOL.L]); fP(s, [[hx + 13, hy + 7], [hx + 14, hy + 7], [hx + 13, hy + 8]], "#ffffff"); }
  // 26/12: chapéu da virada: cone dourado e roxo, meio tombado, pompom de fitas e a lanterna no meio (hx + 14.5 = centro da cabeça)
  function fFesta(s, hx, hy, reto){   // 29/12 (Mateus): reto = em pé, sem tombar. É pro bicho de orelha comprida (coelho): tombado, a ponta e o pompom caíam bem em cima da orelha direita, que passa na frente do chapéu
    const cx = hx + 14.5, topo = hy + 2, base = hy + 11, tomba = reto ? 0 : 6, OURO = ["#ffd257", "#fff0a8", "#c98f1c"], ROXO = ["#6a3fc0", "#9a74ea", "#46288a"];   // tomba = quanto a ponta cai pro lado (reto, ele não cabe no alto do bicho)
    for (let y = topo; y <= base; y++) { const t = (y - topo) / (base - topo), w = 1.8 + t * 8.4, c = cx + tomba * Math.pow(1 - t, 1.2); for (let x = Math.ceil(c - w); x <= Math.floor(c + w); x++) { const lado = (x - c) / w, faixa = ((x + y * 1.4) % 10 + 10) % 10 < 5 ? ROXO : OURO; sSet(s, x, y, faixa[lado < -.45 ? 1 : lado > .5 ? 2 : 0]); } }
    fR(s, hx + 3, hy + 10, hx + 26, hy + 12, 1, ["#f7f3ec", "#ffffff", "#cfd6e2"]); for (let x = hx + 5; x < hx + 26; x += 4) sSet(s, x, hy + 12, "#cfd6e2");        // barra felpuda
    const px = Math.round(cx + tomba + .5), py = hy + 2; [[-4, -1, "#5fd0ff"], [-5, 1, "#ffd257"], [4, -1, "#6fe08a"], [5, 1, "#5fd0ff"], [4, 3, "#ffd257"]].forEach(([dx, dy, c]) => { sSet(s, px + dx, py + dy, c); sSet(s, px + dx - Math.sign(dx), py + dy, c); });   // fitinhas
    fE(s, px + .5, py + .5, 2.8, 2.6, ["#ff5fa2", "#ffc2dc", "#c23a78"]);
    fR(s, hx + 12, hy + 6, hx + 17, hy + 11, 1, ["#3a2a1a", "#5a4630", "#1f150c"]); fR(s, hx + 13, hy + 7, hx + 16, hy + 10, 0, [MCOL.L, MCOL.L, MCOL.L]); fP(s, [[hx + 13, hy + 7], [hx + 14, hy + 7], [hx + 13, hy + 8]], "#ffffff"); }
  // capacete de mina desenhado direto na resolução fina (cúpula redonda, aba e lanterna)
  function fCapacete(s, pal, hx, hy, meio){ if (s.hd) return HD8.mudo(s, ["K", pal, hx, hy, meio], () => fCapacete(s, pal, hx, hy, meio));
    if (meio) {                                                            // 23/12: lanterna no meio, tudo simétrico em volta de hx + 15 (o centro da cabeça)
      fE(s, hx + 15, hy + 10, 11, 9.6, [pal.a, pal.b, pal.d], undefined, (x, y) => y <= hy + 9);
      for (let x = hx + 5; x <= hx + 24; x++) if (sGet(s, x, hy + 9)) sSet(s, x, hy + 9, pal.d);
      fR(s, hx + 1, hy + 10, hx + 28, hy + 11, 1, [pal.d, pal.a, pal.d]);
      fR(s, hx + 12, hy + 3, hx + 17, hy + 8, 1, ["#3a2a1a", "#5a4630", "#1f150c"]); fR(s, hx + 13, hy + 4, hx + 16, hy + 7, 0, [pal.L, pal.L, pal.L]); fP(s, [[hx + 13, hy + 4], [hx + 14, hy + 4], [hx + 13, hy + 5]], "#ffffff");
      return; }
    fE(s, hx + 14.5, hy + 10, 10.5, 9.6, [pal.a, pal.b, pal.d], undefined, (x, y) => y <= hy + 9);
    for (let x = hx + 6; x <= hx + 23; x++) if (sGet(s, x, hy + 9)) sSet(s, x, hy + 9, pal.d);
    fR(s, hx + 2, hy + 10, hx + 28, hy + 11, 1, [pal.d, pal.a, pal.d]);
    fR(s, hx + 24, hy + 5, hx + 28, hy + 9, 1, ["#3a2a1a", "#5a4630", "#1f150c"]); fP(s, [[hx + 25, hy + 6], [hx + 26, hy + 6], [hx + 27, hy + 6], [hx + 25, hy + 7], [hx + 26, hy + 7], [hx + 27, hy + 7], [hx + 25, hy + 8], [hx + 26, hy + 8], [hx + 27, hy + 8]], pal.L); sSet(s, hx + 25, hy + 6, "#ffffff"); }
  const clareia = c => { const n = parseInt(c.slice(1), 16), f = v => Math.min(255, Math.round(v + (255 - v) * .35)); return "#" + [n >> 16, (n >> 8) & 255, n & 255].map(v => f(v).toString(16).padStart(2, "0")).join(""); };
  const trofeu = (s, a, id, parte) => { const T = TROF[id]; if (T && T[parte]) { if (s.hd) HD8.difere(s, () => T[parte](s, a)); else T[parte](s, a); } };
  // o item sozinho, sem o bicho (o prêmio caindo na Masmorra). Roupa aparece num tronco. Devolve só o pedaço pintado, com k pontos por quadradinho
  function trofeuSo(id, k){
    const T = TROF[id], s = fNovo(); if (!T) return null;
    const a = { frente:1, chapeu:[11, 1], olhos:[[18, 21], [31, 21]], nariz:[25, 26], boca:[25, 29], pescoco:[33, 17, 35], peito:[26, 37], costas:[10, 31] };
    trofeu(s, a, id, "tras"); if (T.corpo) { fE(s, 26, 39.6, 10.8, 8.6, T8.couro, 1); fRoupa(s, T.corpo); } trofeu(s, a, id, "frente"); if (!T.mini) sOutline(s, FCONT);
    let x0 = FW, x1 = 0, y0 = FH, y1 = 0; s.p.forEach((c, i) => { if (c) { const x = i % FW, y = (i / FW) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } });
    const c = document.createElement("canvas"), g = c.getContext("2d"); c.width = (x1 - x0 + 1) * k; c.height = (y1 - y0 + 1) * k;
    s.p.forEach((cor, i) => { if (cor) { g.fillStyle = cor; g.fillRect((i % FW - x0) * k, (((i / FW) | 0) - y0) * k, k, k); } }); return c;
  }
  function fino8(b, tipo, k, uso){
    const s = fNovo(); if (window.BICHOS_HD) s.hd = []; const ch = emUso("chapeu", uso), ro = emUso("roupa", uso), ex = emUso("extra", uso), fa = emUso("rosto", uso);
    const vest = { ch, fa, trof:!!(TROF[ch] || TROF[fa]) }, medida = FINO[b.fino](fNovo(), tipo, undefined, vest);                           // primeiro só pra saber os encaixes (os de trás vêm antes do corpo)
    [ch, ex].forEach(id => trofeu(s, medida, id, "tras"));
    if (ATRAS8[ex]) ATRAS8[ex](s, medida);
    const a = FINO[b.fino](s, tipo, undefined, vest);
    if (ROUPA8[ro]) fRoupa(s, ROUPA8[ro]); else if (TROF[ro]) fRoupa(s, TROF[ro].corpo);
    if (EXTRA8[ex]) EXTRA8[ex](s, a);
    [ro, ex].forEach(id => trofeu(s, a, id, "frente"));
    const pal = { ...MCOL, ...COR, ...(CASCO[ch] || {}) };
    const [hx, hy] = a.chapeu, meio = a.frente && (window.BICHOS_HD || LUZ_MEIO.includes(b.fino));   // a toupeira antiga (sala secreta) é de lado: a lanterna dela continua na frente
    if (a.chapeuK === 1) (CHAPEU[ch] || MOLE.slice(0, 6)).forEach((lin, y) => { for (let x = 0; x < 16; x++) if (pal[lin[x]]) sSet(s, hx + x, hy + y, lin[x] === "0" ? FCONT : pal[lin[x]]); });   // cabeça pequena: chapéu pequeno
    else if (ch === "noel") fGorro(s, hx, hy); else if (ch === "anonovo") fFesta(s, hx, hy, b.fino === "coelho"); else if (TROF[ch]) trofeu(s, a, ch, "frente");
    else if (CHAPEU[ch]) fChapeu(s, CHAPEU[ch], pal, hx, hy); else if (a.semCapacete && ch === "capacete") { /* a galera mostra o cabelo no lugar do capacete padrão */ } else fCapacete(s, pal, hx, hy, meio);
    if (a.sobre) a.sobre();
    if (ROSTO8[fa]) ROSTO8[fa](s, a); else trofeu(s, a, fa, "frente");
    comHD(s, ["L"], () => sOutline(s, FCONT));
    if (a.depois) a.depois();
    a.pose = tipo; trofeu(s, a, emUso("mascote", uso), "frente");        // 24/12: o mascote já vem com o contorno dele
    // pinta com o tamanho pedido (k pode ser quebrado, tipo 2,5: as bordas de cada pixel são arredondadas pra ficar nítido)
    const c = document.createElement("canvas"); c.width = Math.round(FW * k); c.height = Math.round(FH * k); const g2 = c.getContext("2d");
    s.p.forEach((cor, i) => { if (!cor) return; const x = i % FW, y = (i / FW) | 0, x0 = Math.round(x * k), y0 = Math.round(y * k); g2.fillStyle = cor; g2.fillRect(x0, y0, Math.max(1, Math.round((x + 1) * k) - x0), Math.max(1, Math.round((y + 1) * k) - y0)); });
    c.v8 = { lamp:a.chapeuK === 1 ? [hx + 13, hy + 4] : ch === "noel" || ch === "anonovo" ? [hx + 14.5, hy + 8.5] : TROF[ch] ? [hx + TROF[ch].luz[0], hy + TROF[ch].luz[1]] : (meio || (a.semCapacete && ch === "capacete")) && !CHAPEU[ch] ? [hx + 14.5, hy + 5.5] : [hx + 26, hy + 7], w:FW, h:FH, k };
    if (s.hd) c.hd = b.chefao ? HD8.chefe(b.chefao, tipo) : HD8.pinta(s, { bicho:b.fino, pal:PAL8[(MERG[b.fino] || {}).p] });
    return c;
  }
  /* ---------- v9: a toupeira e os 5 bichos antigos em resolução dobrada (cada um com a silhueta dele) ---------- */
  Object.assign(PAL8, {
    toup:[["#45434b","#5f5c67","#2c2a31"], ["#55525c","#6b6874","#403e46"], ["#e8b79e","#f7d3c0","#c48f7a"]],   // 29/11: toupeira nova cinza (inspirada nas aquarelas que ele mandou)
    toupm:[["#4a2d2b","#63423f","#2d1411"], ["#5f3f3d","#7a5552","#452b29"], ["#d59a89","#eebcae","#a0695e"]],  // a marrom (cores da antiga)
    tatu:[["#9a8468","#b9a487","#6e5c46"], ["#d9c7a6","#efe0c2","#b39c78"], ["#6e5c46","#8a765c","#4a3c2c"], ["#e2b99c","#f3d3bd","#b98a6e"]],
    coel:[["#e9e2d8","#ffffff","#bdb3a6"], ["#ffffff","#ffffff","#ded6ca"], ["#f4a6b5","#ffc8d2","#d9788c"]],
    rapo:[["#d9661c","#f08a3c","#a84812"], ["#f5e9d6","#ffffff","#cdbfa6"], ["#3a1608","#57260f","#1f0b04"]],
    texu:[["#5a5a64","#7a7a86","#3a3a42"], ["#f0f0f0","#ffffff","#c4c4c8"], ["#1a1a1e","#2e2e34","#0a0a0c"]],
    ping:[["#1d2430","#34405a","#0e121a"], ["#f5f5f5","#ffffff","#cfd4dc"], ["#ff9b3d","#ffc46a","#d9781c"]]
  });
  Object.assign(FINO, {
    // 29/11: toupeira nova (proposta-toupeira-v3, versão B sem bico): redonda, olhinho fechado e feliz, bochecha rosada, cabeça que afina no pelo
    toupeira(s, pose, pal = PAL8.toup){ const [F, B, N] = pal;
      fE(s, 11.5, 41, 2.2, 1.5, F);                                                         // rabinho
      fE(s, 24, 35, 12.5, 12.5, F, 1); fE(s, 28, 37.5, 7.5, 8.5, B, 1);                       // corpo redondo e barriga
      fR(s, 15, 46, 22, 48, 1, N); fR(s, 27, 46, 34, 48, 1, N);                              // pezinhos
      fP(s, [[16, 48], [18, 48], [20, 48], [28, 48], [30, 48], [32, 48]], N[2]);             // dedinhos
      fE(s, 27, 21, 10.5, 8.8, F); fE(s, 35.5, 22.6, 5.2, 3.6, F); fE(s, 40.2, 22.4, 1.5, 1.4, N);   // cabeça, focinho no próprio pelo e a pontinha do nariz
      fP(s, [[37, 25], [38, 25]], "#1f1c22"); fP(s, [[31, 21], [32, 21], [31, 22], [32, 22]], "#d48a80");   // boquinha e bochecha
      if (pose === "blink") fOlho(s, 30, 17, "blink"); else fP(s, [[29, 19], [30, 18], [31, 18], [32, 19]], "#16110f");   // olhinho fechado e feliz
      if (pose === "dig") { fE(s, 37.5, 31, 4.4, 3.2, N); fP(s, [[41, 29], [42, 30], [42, 32], [41, 33]], "#fff6ee"); fE(s, 14, 30, 3.4, 2.6, N); fP(s, [[11, 29], [10, 30], [11, 32]], "#fff6ee"); }
      else { fE(s, 35.5, 33, 4, 3, N); fP(s, [[39, 32], [39, 34], [38, 35]], "#fff6ee"); fE(s, 13.5, 34, 3, 2.6, N); }   // mãozonas de cavar, com garras
      return { chapeu:[11, 3], olhos:[[30, 17]], nariz:[40, 22], boca:[37, 25], pescoco:[27, 18, 34], peito:[28, 32], costas:[11, 30] }; },   // chapéu 1 pra direita e 2 pra baixo: a cabeça nova é mais baixa
    toupmarrom(s, pose){ return this.toupeira(s, pose, PAL8.toupm); },
    tatu(s, pose){ const [C, H, D, N] = PAL8.tatu;
      fCurva(s, [[10, 40], [6, 43], [3, 46], [1, 47]], 2, .8, D);                           // rabo fino
      fR(s, 13, 45, 19, 48, 1, N); fR(s, 26, 45, 32, 48, 1, N);
      fE(s, 22, 35, 14, 12, C, 1); fE(s, 26, 43, 8, 3.5, H, 1);                             // casco em cúpula e barriga clara
      for (let x = 11; x <= 33; x += 4) for (let y = 23; y <= 44; y++) { const dx = (x + .5 - 22) / 14, dy = (y + .5 - 35) / 12; if (dx * dx + dy * dy < .9 && y < 42) sSet(s, x, y, D[0]); }   // cintas do casco
      fE(s, 22, 25, 9, 2.2, [C[1], C[1], C[0]]);                                            // brilho no alto do casco
      fE(s, 38, 26, 6.5, 5, H); fTri(s, [40, 23], [49, 28], [40, 30], H); fE(s, 48, 28, 1.4, 1.4, [N[2], N[0], N[2]]);            // cabeça pequena e focinho pontudo
      fOlho(s, 39, 24, pose === "blink" ? "blink" : "");
      if (pose === "dig") { fR(s, 34, 36, 40, 39, 1, N); fP(s, [[41, 36], [41, 38]], "#fff3ea"); } else fR(s, 33, 41, 37, 45, 1, N);
      return { chapeu:[30, 13], chapeuK:1, olhos:[[39, 24]], nariz:[47, 27], boca:[43, 30], pescoco:[30, 30, 37], peito:[31, 36], costas:[8, 30],
        sobre(){ fE(s, 34.5, 20.5, 1.8, 3.6, N); fE(s, 38.5, 19.5, 1.8, 3.6, N); } }; },                                           // orelhas em pé
    coelho(s, pose){ const [F, W, N] = PAL8.coel;
      fE(s, 13, 41, 3.2, 3.2, W);                                                           // rabo de pompom
      fE(s, 24, 38, 9.5, 10.5, F, 1); fE(s, 27, 40, 5.5, 7.5, W, 1);
      fR(s, 17, 45, 26, 48, 1, F); fR(s, 26, 46, 33, 48, 1, W);                              // patona de trás
      fE(s, 27, 24, 9.5, 8, F); fE(s, 33, 27, 4.5, 3.5, W);                                  // cabeça e bochecha
      fE(s, 36.5, 24.5, 1.5, 1.2, N); fP(s, [[35, 28], [35, 29], [36, 28], [36, 29]], "#ffffff"); fP(s, [[34, 27], [35, 27], [36, 27]], F[2]);   // nariz rosa e dentões
      fOlho(s, 30, 21, pose === "blink" ? "blink" : "");
      if (pose === "dig") { fR(s, 32, 34, 38, 37, 1, F); fR(s, 31, 38, 36, 41, 1, W); } else fR(s, 30, 35, 34, 40, 1, F);
      return { chapeu:[11, 5], olhos:[[30, 21]], nariz:[36, 24], boca:[35, 28], pescoco:[30, 19, 34], peito:[28, 34], costas:[13, 32],
        sobre(){ fR(s, 20, 2, 24, 18, 2, F); fR(s, 21, 4, 23, 16, 1, N); fR(s, 27, 3, 31, 18, 2, F); fR(s, 28, 5, 30, 16, 1, N); } }; },   // orelhonas (passam na frente do chapéu)
    raposa(s, pose){ const [F, W, K] = PAL8.rapo;
      fCurva(s, [[16, 44], [6, 46], [2, 36], [7, 27]], 3.6, 4.6, F); fE(s, 7, 27, 3.6, 3.6, W);                                   // rabão com a ponta branca
      fE(s, 25, 38, 9, 10.5, F, 1); fE(s, 28, 39, 5, 8, W, 1);
      fR(s, 19, 44, 23, 48, 1, K); fR(s, 28, 44, 32, 48, 1, K);                              // meias pretas
      fE(s, 28, 23, 9.5, 7.5, F); fTri(s, [32, 19], [45, 25], [32, 29], F); fTri(s, [31, 25], [44, 26], [32, 30], W); fE(s, 26, 27, 4, 3, W);   // focinho comprido: laranja em cima, branco embaixo
      fE(s, 44.5, 25, 1.6, 1.5, K); fP(s, [[29, 20], [30, 19], [31, 19], [32, 20]], K[0]); fOlho(s, 30, 20, pose === "blink" ? "blink" : "");
      if (pose === "dig") { fR(s, 32, 34, 39, 37, 1, F); fR(s, 38, 34, 40, 37, 1, K); } else fR(s, 30, 36, 33, 42, 1, [F[2], F[0], F[2]]);
      return { chapeu:[12, 4], olhos:[[30, 20]], nariz:[44, 24], boca:[38, 28], pescoco:[29, 20, 35], peito:[29, 34], costas:[13, 32],
        sobre(){ fTri(s, [19, 6], [19, 18], [26, 15], F); fTri(s, [20, 7], [20, 11], [22, 11], K); fTri(s, [31, 5], [27, 15], [35, 17], F); fTri(s, [31, 6], [30, 10], [33, 10], K); fTri(s, [21, 11], [21, 16], [24, 15], W); } }; },
    texugo(s, pose){ const [G, W, K] = PAL8.texu;
      fE(s, 11, 41, 3.4, 2.6, G);
      fE(s, 23, 37, 12, 11, G, 1); fE(s, 28, 41, 6.5, 6.5, K, 1);                            // corpo atarracado, barriga escura
      fR(s, 15, 45, 21, 48, 1, K); fR(s, 26, 45, 32, 48, 1, K);
      fE(s, 29, 23, 10.5, 7.5, W); fTri(s, [35, 20], [45, 26], [35, 29], W);                  // cabeça branca e focinho
      fCurva(s, [[43, 24], [36, 20], [28, 16], [20, 17]], 1.5, 2.8, K);                       // a listra preta que passa pelo olho
      fCurva(s, [[40, 29], [34, 30], [27, 30], [20, 27]], 1.2, 2.4, K);                       // a listra de baixo
      fE(s, 45, 26, 1.7, 1.6, K); if (pose === "blink") fP(s, [[31, 19], [32, 19], [33, 19]], "#8a8a94"); else fP(s, [[32, 18], [33, 18], [34, 18], [32, 19], [33, 19]], "#ffffff");                              // olho claro dentro da listra (a pupila é o canto que fica preto)
      if (pose === "dig") { fR(s, 33, 34, 40, 37, 1, K); fP(s, [[41, 34], [41, 36]], "#f0f0f0"); } else fR(s, 31, 37, 35, 43, 1, K);
      return { chapeu:[13, 4], olhos:[[32, 18]], nariz:[44, 25], boca:[39, 29], pescoco:[29, 20, 36], peito:[29, 34], costas:[10, 31],
        sobre(){ fE(s, 21, 16, 2.6, 2.6, K); fE(s, 21.5, 16.5, 1.2, 1.2, G); fE(s, 33, 15.5, 2.4, 2.4, K); } }; },                    // orelhas redondas
    pinguim(s, pose){ const [K, W, O] = PAL8.ping;
      fR(s, 18, 46, 25, 48, 1, O); fR(s, 28, 46, 35, 48, 1, O);                              // pés laranja
      fE(s, 15.5, 35, 3, 8.5, K);                                                           // nadadeira de trás
      fE(s, 26, 34, 10.5, 14, K, 1); fE(s, 28.5, 37, 7, 10.5, W, 1);                         // corpo de garrafa e barriga branca
      fE(s, 26, 21, 9.5, 8, K); fE(s, 31, 22, 4.6, 4.2, W);                                  // cabeça e a cara branca
      fTri(s, [34, 20], [43, 22], [34, 25], O); fP(s, [[35, 23], [36, 23], [37, 23], [38, 23]], O[2]);
      fOlho(s, 31, 19, pose === "blink" ? "blink" : "");
      if (pose === "dig") fE(s, 37, 31, 5, 2.4, K); else fE(s, 35.5, 35, 2.6, 7.5, [K[1], K[1], K[0]]);                             // nadadeira da frente (bate quando cava)
      return { chapeu:[10, 2], olhos:[[31, 19]], nariz:[42, 21], boca:[37, 24], pescoco:[28, 18, 35], peito:[29, 32], costas:[13, 30] }; }
  });
  ["toupeira", "tatu", "coelho", "raposa", "texugo", "pinguim"].forEach(n => { if (BICHO[n]) BICHO[n].fino = n; });
  BICHO.toupmarrom = { fino:"toupmarrom" };   // 29/11: a toupeira marrom vira opção na loja
  /* ---------- desenho da toupeira (ou outro bicho) vestida ---------- */
  function grade(tipo, uso){
    const g = moleVariant(tipo), b = BICHO[emUso("bicho", uso)] || BICHO.toupeira, ch = emUso("chapeu", uso), ro = emUso("roupa", uso), ex = emUso("extra", uso), fa = emUso("rosto", uso);
    if (b.fx) b.fx(g);
    if (CHAPEU[ch]) CHAPEU[ch].forEach((lin, y) => { for (let x = 0; x < MW; x++) g[y][x] = lin[x]; });
    if (ROUPA[ro]) ROUPA[ro](g, b); if (EXTRA[ex]) EXTRA[ex](g, b); if (ROSTO[fa]) ROSTO[fa](g, b);
    return { g, pal:{ ...MCOL, ...COR, ...b.pal, ...(CASCO[ch] || {}) } };
  }
  function bicho(tipo, s, uso){
    const b8 = BICHO[emUso("bicho", uso)]; if (b8 && b8.fino) return fino8(b8, tipo, s / 2, uso);   // v8: bicho em resolução dobrada
    const { g, pal } = grade(tipo, uso), c = document.createElement("canvas"); c.width = MW*s; c.height = MH*s; const x2 = c.getContext("2d");
    g.forEach((row, y) => row.forEach((ch, x) => { if (pal[ch]) { x2.fillStyle = pal[ch]; x2.fillRect(x*s, y*s, s, s); } }));
    return c;
  }
  /* ---------- v10b (22/11): POSE DE CAVAR DE VERDADE, por espécie ----------
     Cada bicho ganha um desenho novo, visto de costas, com a cabeça para cima e as patas da frente esticadas (4 quadros).
     O jogo usa esse desenho de ponta-cabeça para descer (mergulho) e em pé para subir (escalada). Não é o desenho em pé girado.
     Passa pelo mesmo caminho dos outros desenhos: chapéu/capacete na cabeça, roupa no tronco, mochila/capa/asas/jato nas costas. */
  const MERG = {
    toupeira:{ p:"toup", f:0, m:2, bw:11, hr:8.5, cauda:"toco", ore:"", est:"crawl", garra:1 },
    toupmarrom:{ p:"toupm", f:0, m:2, bw:11, hr:8.5, cauda:"toco", ore:"", est:"crawl", garra:1 },
    tatu:    { p:"tatu", f:0, m:3, bw:12, hr:7, cauda:"fina", ore:"ponta", est:"crawl", garra:1, pad:"cintas" },
    coelho:  { p:"coel", f:0, m:0, bw:10, hr:8, cauda:"pom", ore:"longa", est:"crawl" },
    raposa:  { p:"rapo", f:0, m:2, bw:10, hr:8, cauda:"peluda", ore:"ponta", est:"crawl", garra:1 },
    texugo:  { p:"texu", f:0, m:2, bw:12, hr:8.5, cauda:"toco", ore:"redonda", est:"crawl", garra:1, pad:"faixa" },
    pinguim: { p:"ping", f:0, m:2, bw:11, hr:8, cauda:"toco", ore:"", est:"flap" },
    capivara:{ p:"capi", f:0, m:2, bw:13.5, hr:9, cauda:"", ore:"redonda", est:"heavy" },
    gato:    { p:"gato", f:0, m:1, bw:10, hr:8, cauda:"longa", ore:"ponta", est:"crawl", garra:1, pad:"listras" },
    caramelo:{ p:"cara", f:0, m:1, bw:10.5, hr:8, cauda:"longa", ore:"caida", est:"crawl", garra:1 },
    sapo:    { p:"sapo", f:0, m:0, bw:11.5, hr:8.5, cauda:"", ore:"olhos", est:"frog", pad:"pintas" },
    coruja:  { p:"coru", f:0, m:4, bw:11, hr:9, cauda:"penas", ore:"tufo", est:"flap", pad:"pintas" },
    jabuti:  { p:"jabu", f:1, m:1, bw:13, hr:6, cauda:"toco", ore:"", est:"drill", pad:"casco" },
    panda:   { p:"pand", f:0, m:1, bw:13, hr:9.5, cauda:"pom", ore:"redonda", est:"heavy" },
    dino:    { p:"dino", f:0, m:3, bw:11, hr:8, cauda:"dino", ore:"", est:"bite", garra:1, pad:"espinhos" }
  };
  /* 30/11b (pedido do Mateus): bichos no estilo chibi (cabeção, olhão, sorriso, óculos redondos, capacete amarelo).
     Os desenhos novos vêm de bichos-chibi.js e trocam os do FINO; sem o arquivo (ou se der erro), ficam os de antes. */
  try { if (window.TOUPIX_CHIBI) TOUPIX_CHIBI({ FINO, PAL8, MERG, BICHO, ROSTO8, GRUPOS, S, salva:() => salva(), fE, fR, fTri, fCurva, fP, fPoe, sSet, sGet, FW, FH }); } catch (e) { console.error("[chibi]", e); }
  try { if (window.TOUPIX_GALERA) TOUPIX_GALERA({ FINO, PAL8, MERG, BICHO, GRUPOS, S, fE, fR, fTri, fCurva, fP, sSet, sGet, FW }); } catch (e) { console.error("[galera]", e); }   // 24/12: o quito e os amigos (js/galera.js)
  try { if (window.TOUPIX_TROFEUS) TOUPIX_TROFEUS({ fE, fR, fTri, fCurva, fP, sSet, sGet, sOutline, fNovo, GRUPOS, TROF }); } catch (e) { console.error("[itens dos chefões]", e); }
  function merg8(b, f, k, uso){
    const R = MERG[b && b.fino] || MERG[emUso("bicho", uso)] || MERG.toupeira, P = PAL8[R.p], F = P[R.f], M = P[R.m], C = 26, s = fNovo(); if (window.BICHOS_HD) s.hd = [];
    const ch = emUso("chapeu", uso), ro = emUso("roupa", uso), ex = emUso("extra", uso);
    const BR = ["#f5f5f0", "#ffffff", "#cfcfc8"], ESC = P[P.length > 2 ? 2 : 1], vai = [1, 0, -1, 0, 0, 0][f], par = f < 2 || f > 3 ? 1 : -1, senta = f > 3;   // 14/12: f 4 = sentado (braços pra baixo), f 5 = sentado com a mão levantada (Desafio Acadêmico)
    const junto = R.est === "heavy" || R.est === "frog" || R.est === "flap";
    const sobeE = junto ? par : vai, sobeD = junto ? par : -vai, lado = par;
    const cy = 33, cabY = 18, hr = R.hr * 1.4, bw = R.bw;   // 20/12 (pedido do quito): cabeça de costas maior, no tamanho do cabeção chibi (era R.hr)
    // ----- rabo
    if (R.cauda === "toco") fE(s, C, 45, 2, 2.6, M);
    else if (R.cauda === "pom") fE(s, C, 44.5, 3.2, 3, BR);
    else if (R.cauda === "fina") fCurva(s, [[C, 43], [C + lado, 46], [C + lado * 3, 48], [C + lado * 5, 49]], 1.7, .8, ESC);
    else if (R.cauda === "longa") fCurva(s, [[C, 43], [C + lado * 5, 47], [C + lado * 10, 44], [C + lado * 11, 38]], 1.7, 1.3, F);
    else if (R.cauda === "peluda") { fCurva(s, [[C, 42], [C + lado * 8, 48], [C + lado * 15, 44], [C + lado * 14, 34]], 3, 4.4, F); fE(s, C + lado * 14, 33, 3.4, 3.4, BR); }
    else if (R.cauda === "penas") [-4, 0, 4].forEach(d => fTri(s, [C + d - 2, 42], [C + d + 2, 42], [C + d + lado, 49], P[3]));
    else if (R.cauda === "dino") fCurva(s, [[C, 41], [C + lado * 3, 46], [C + lado * 8, 49], [C + lado * 13, 47]], 4.2, 1.2, F);
    // ----- patas de trás (empurram para cima; no sapo dobram e esticam juntas)
    if (R.est === "frog") { const d = par > 0 ? 0 : 3; [-1, 1].forEach(l => { fE(s, C + l * (bw + 1), 41 + d, 4.6, 3.6 + d * .4, F); fR(s, C + l * (bw + 2) - 3, 45 + d, C + l * (bw + 2) + 3, 47 + d, 1, [F[2], F[0], F[2]]); }); }
    else if (R.est !== "drill") { fR(s, C - 9, 43 + (vai > 0 ? 2 : 0), C - 4, 47 + (vai > 0 ? 2 : 0), 1, R.p === "ping" ? P[2] : R.p === "pand" ? P[1] : M); fR(s, C + 4, 43 + (vai < 0 ? 2 : 0), C + 9, 47 + (vai < 0 ? 2 : 0), 1, R.p === "ping" ? P[2] : R.p === "pand" ? P[1] : M); }
    else [-1, 1].forEach(l => fR(s, C + l * 9 - 2, 43, C + l * 9 + 2, 46, 1, M));
    if (R.atras8) R.atras8(s, { C, cy, bw, par, f, P, F, M });   // 20/12: o que o bicho tem atrás do corpo (asas do dragão, rabo de arco-íris)
    // ----- tronco (marcado como tronco: a roupa pinta aqui)
    fE(s, C, cy, bw, 12.5, F, 1);
    if (R.pad === "cintas") for (let y = 23; y <= 43; y += 4) for (let x = C - 14; x <= C + 14; x++) { const dx = (x + .5 - C) / bw, dy = (y + .5 - cy) / 12.5; if (dx * dx + dy * dy < .92) sSet(s, x, y, P[2][0]); }
    if (R.pad === "listras") for (let y = 25; y <= 41; y += 4) for (let x = C - 6; x <= C + 6; x++) sSet(s, x, y + (Math.abs(x - C) >> 2), F[2]);
    if (R.pad === "pintas") [[C - 5, 28], [C + 4, 31], [C - 2, 37], [C + 6, 39], [C - 7, 35]].forEach(([x, y]) => fP(s, [[x, y], [x + 1, y], [x, y + 1]], F[2]));
    if (R.pad === "casco") { fE(s, C, cy, bw, 13, P[0], 1); const d = f; for (let y = 22; y <= 44; y++) for (let x = C - 13; x <= C + 13; x++) { const dx = (x + .5 - C) / bw, dy = (y + .5 - cy) / 13; if (dx * dx + dy * dy > .9) continue;
        if ((x + d * 2 + (((y / 6) | 0) % 2) * 4) % 8 === 0 || y % 6 === 0) sSet(s, x, y, P[0][2]); } fE(s, C - 3, cy - 5, 3, 2, [P[0][1], P[0][1], P[0][0]]); }
    if (R.pad === "espinhos") for (let y = 23; y <= 41; y += 4) fTri(s, [C - 2, y + 3], [C + 2, y + 3], [C, y - 1], P[2]);
    if (ROUPA8[ro]) fRoupa(s, ROUPA8[ro]); else if (TROF[ro]) fRoupa(s, TROF[ro].corpo);
    // ----- o que vai nas costas (de costas, aparece por cima do tronco)
    const a = { costas:[C - 3, 26], pescoco:[24, C - 7, C + 7], peito:[C, 30], frente:true, nuca:1, chapeu:[C - 15, Math.round(cabY - hr * .85 - 7)], olhos:[], nariz:[C, 10], boca:[C, 12] };
    if (ex === "capa") { for (let k2 = 0; k2 <= 19; k2++) for (let x = Math.round(C - 5 - k2 * .35); x <= Math.round(C + 5 + k2 * .35); x++) sSet(s, x, 25 + k2, k2 > 16 ? "#9c1f1a" : (x + k2) % 7 === 0 ? "#ff6a5c" : "#e0332a"); }
    else if (ATRAS8[ex]) ATRAS8[ex](s, a);
    if (ex === "cachecol") EXTRA8.cachecol(s, a);
    [[ro, "frente"], [ex, "tras"], [ex, "frente"]].forEach(([id, p]) => trofeu(s, a, id, p));
    // ----- patas da frente (ou asas): alternam, cavando para a frente da cabeça
    const braco = R.p === "pand" ? P[1] : R.p === "texu" ? P[2] : R.p === "rapo" ? P[2] : F;
    if (R.est === "flap") { const W8 = R.p === "ping" ? F : P[3]; [-1, 1].forEach(l => { const ab = par > 0 ? 0 : 1; fE(s, C + l * (bw + 4 + ab * 2), 27 + ab * 4, 3.6 + ab * 1.6, 10 - ab * 3, W8); }); }
    else if (R.est === "drill") [-1, 1].forEach(l => fR(s, C + l * 10 - 2, 21, C + l * 10 + 2, 24, 1, M));
    else if (senta) [-1, 1].forEach(l => { const ox = C + l * (bw - 1);
      if (f === 5 && l === 1) { const mx = C + l * (bw + 2), my = 4; fCurva(s, [[ox, 27], [ox + l * 3, 22], [mx, my + 8], [mx, my + 3]], 2.7, 2.3, braco); fE(s, mx, my, 3, 2.8, R.p === "pand" ? P[1] : M); return; }
      fCurva(s, [[ox, 25], [ox + l * 3, 29], [ox + l * 3, 35], [ox + l * 1, 39]], R.est === "heavy" ? 3.4 : 2.7, R.est === "heavy" ? 3 : 2.3, braco); fE(s, ox + l, 40, 3, 2.6, R.p === "pand" ? P[1] : M); })
    else [[-1, sobeE], [1, sobeD]].forEach(([l, sobe]) => { const ox = C + l * (bw - 1), mx = C + l * (bw + 3), my = (R.est === "bite" ? 19 : 13) - sobe * (R.est === "heavy" ? 5 : 4);
      fCurva(s, [[ox, 27], [ox + l * 4, 24], [mx, my + 6], [mx, my + 2]], R.est === "heavy" ? 3.4 : 2.7, R.est === "heavy" ? 3 : 2.3, braco);
      fE(s, mx, my, R.est === "heavy" ? 3.6 : 3, 2.8, R.p === "pand" ? P[1] : M);
      if (R.garra) fP(s, [[mx - 2, my - 3], [mx, my - 4], [mx + 2, my - 3]], "#fff3ea"); });
    // ----- cabeça (vista de trás) e orelhas
    const cab = R.p === "jabu" ? P[1] : F;
    fE(s, C, cabY + 1, hr + .4, hr * .85 + .6, [cab[2], cab[2], cab[2]]);                                  // 20/12: sombra embaixo da cabeça (separa a cabeça do corpo)
    fE(s, C, cabY, hr, hr * .85, cab);
    if (R.ore === "redonda") [-1, 1].forEach(l => fE(s, C + l * (hr - 1.5), cabY - hr * .6, 2.6, 2.6, R.p === "pand" ? P[1] : F));
    if (R.ore === "ponta") [-1, 1].forEach(l => { fTri(s, [C + l * (hr - 5), cabY - hr * .5], [C + l * (hr + 1), cabY - hr * .2], [C + l * (hr - 1), cabY - hr - 4], F); if (R.p === "rapo") fP(s, [[C + l * (hr - 1), cabY - hr - 4], [C + l * (hr - 1), cabY - hr - 3]], P[2][0]); });
    if (R.ore === "caida") [-1, 1].forEach(l => fE(s, C + l * (hr + 1), cabY + 1, 2.6, 5.5, P[2]));
    if (R.ore === "tufo") [-1, 1].forEach(l => fTri(s, [C + l * (hr - 5), cabY - hr * .6], [C + l * (hr - 1), cabY - hr * .5], [C + l * (hr - 1), cabY - hr - 3], P[3]));
    if (R.ore === "olhos") [-1, 1].forEach(l => { fE(s, C + l * 5.5, cabY - hr * .75, 3.6, 3.4, F); fE(s, C + l * 5.5, cabY - hr * .8, 2, 1.6, P[2]); });
    if (R.pad === "faixa") for (let y = Math.round(cabY - hr * .85); y <= cabY + 3; y++) for (let x = C - 1; x <= C + 1; x++) if (sGet(s, x, y)) sSet(s, x, y, P[1][0]);
    if (R.est === "bite") fP(s, [[C - 6, cabY - 7], [C - 5, cabY - 8], [C + 5, cabY - 8], [C + 6, cabY - 7]], "#fff8e0");        // dentes aparecendo dos lados da boca
    if (R.cab8) R.cab8(s, { C, cabY, hr, par, f, P, F, M, ch });      // 20/12: o que fica na cabeça vista de trás (crina, chifres, babados)
    // ----- chapéu / capacete
    const pal = { ...MCOL, ...COR, ...(CASCO[ch] || {}) }, [hx, hy] = a.chapeu;
    if (ch === "noel") fGorro(s, hx, hy); else if (ch === "anonovo") fFesta(s, hx, hy, R.ore === "longa"); else if (TROF[ch]) trofeu(s, a, ch, "frente"); else if (CHAPEU[ch]) fChapeu(s, CHAPEU[ch], pal, hx, hy); else if (!(R.semCapacete && ch === "capacete")) fCapacete(s, pal, hx, hy, LUZ_MEIO.includes(b && b.fino));
    if (R.ore === "longa") [-1, 1].forEach(l => { fE(s, C + l * 5, 6, 2.6, 6.5, F); fE(s, C + l * 5, 7, 1.1, 4.4, P[2]); });   // 20/12: orelhonas por cima do chapéu (a cabeça maior escondia)
    comHD(s, ["L"], () => sOutline(s, FCONT)); a.passo = f; trofeu(s, a, emUso("mascote", uso), "frente");
    const c = document.createElement("canvas"); c.width = Math.round(FW * k); c.height = Math.round(FH * k); const g2 = c.getContext("2d");
    s.p.forEach((cor, i) => { if (!cor) return; const x = i % FW, y = (i / FW) | 0, x0 = Math.round(x * k), y0 = Math.round(y * k); g2.fillStyle = cor; g2.fillRect(x0, y0, Math.max(1, Math.round((x + 1) * k) - x0), Math.max(1, Math.round((y + 1) * k) - y0)); });
    c.v10 = { est:R.est, cab:[C, cabY - hr], k };
    if (s.hd) c.hd = HD8.pinta(s, { bicho:b && b.fino, pal:P });
    return c;
  }
  const mergulho = (s, uso) => [0, 1, 2, 3].map(f => merg8(BICHO[emUso("bicho", uso)], f, s / 2, uso));
  const aluno = (s, uso, mao) => merg8(BICHO[emUso("bicho", uso)], mao ? 5 : 4, s / 2, uso);   // 14/12: de costas, sentado na carteira (Desafio Acadêmico)
  function veste(){   // troca os desenhos que o jogo usa (parada, piscando, cavando e, no v10b, a pose de mergulho)
    try { SP = { idle:bicho(undefined, SPX), blink:bicho("blink", SPX), dig:bicho("dig", SPX) }; try { SP.mer = mergulho(SPX); const cv = (BICHO[emUso("bicho")] || {}).cava; if (cv) SP.cava = { tipo:cv, q:[0, 1, 2, 3].map(f => bicho("cava" + f, SPX)) }; } catch (e2) { window.V10ERRO = String(e2); } MOLEIMG = null; } catch (e) {}
  }
  function najaVestida(s, uso){
    const X = window.NAJA_EXTRA_ON !== false && window.NAJA_EXTRA, idT = emUso("najaTopo", uso), idE = emUso("najaEst", uso);
    const cor = NAJA_COR[emUso("najaCor", uso)], topo = NAJA_TOPO[idT] || (X && X.topo[idT]), est = X && X.est[idE];   // 18/12: estampa e chapéus novos
    if (!uso) try { document.body.dataset.najaest = idE; } catch (e) {}                                                 // arco-íris e fogo mexem na tela (css/naja-estilos.css)
    if (est && est.antes) est.antes(s);
    if (cor) { const de = ["#25262c","#454852","#101014","#f2c230","#ffe27a","#b88a12"], para = [...cor.b, ...cor.v]; s.p = s.p.map(c => { const i = de.indexOf(c); return i < 0 ? c : para[i]; }); }
    if (est && est.depois) est.depois(s, cor);
    if (topo) topo(s);
    return s;
  }
  const naja0 = naja;
  naja = function(){ return najaVestida(naja0()); };
  const pintaNaja = () => { try { sPaint($("najaC"), naja(), 4); } catch (e) {} };

  /* ---------- moedas ---------- */
  function moedasUI(pulo){
    const c = $("v6moedas"); if (c) { c.textContent = "🪙 " + fmtL(S.moedas); if (pulo && !calmo()) { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); } }
    ["v6lojaM","v6conqM"].forEach(id => { const e = $(id); if (e) e.textContent = "🪙 " + fmtL(S.moedas); });
  }
  function ganha(n){ n = Math.max(0, Math.round(n)); if (!n) return 0; S.ganhou += n; acerta(); salva(); moedasUI(true); return n; }
  function toast(txt){ const t = document.createElement("div"); t.className = "v6toast"; t.textContent = txt; $("v6toasts").appendChild(t); setTimeout(() => t.remove(), 3500); }

  /* ---------- conquistas (a lista, os prêmios e os textos ficam em js/conquistas.js) ---------- */
  const gemas = () => Object.values(COL).reduce((n, l) => n + (Array.isArray(l) ? l.length : 0), 0);
  const textoConq = id => { const c = CONQ.find(x => x.id === id); return c[CFG.lang === "en" ? "en" : "pt"]; };
  // o que o jogo já guarda sobre a pessoa; fundo e lista de respostas só vêm no fim de uma cavada
  function fatos(fundo = 0, dia = null){
    const rec = ler("digAcad1", {}).rec, notas = rec && typeof rec === "object" ? Object.values(rec).map(r => +(r && r.a) || 0) : [];
    const meus = k => GRUPOS.find(g => g[0] === k)[1].filter(it => it[1] > 0 && S.itens[it[0]]).length;
    return { cavadas:Math.max(S.n, EST.jogos || 0), fundo:Math.max(fundo, S.rec, EST.melhor || 0), total:Math.max(S.soma, EST.soma || 0), camada:S.camadas, baus:S.baus,
      seq:Math.max(EST.maxSeq || 0, seqAtual()), gemas:gemas(), tiers:EST.tiers, comp:EST.compMelhor || 0, dia:dia || [],
      acadMax:Math.max(0, ...notas), acadMat:notas.filter(n => n > 0).length, bichos:meus("bicho"), itens:GRUPOS.reduce((n, [k]) => n + meus(k), 0) };
  }
  function confereConq(fundo, dia){
    const F = fatos(fundo, dia), novas = [];
    CONQ.forEach(c => { if (!S.conq[c.id] && c.tem(F) >= c.meta) { S.conq[c.id] = hoje; S.ganhou += c.premio; novas.push([c.id, c.premio]); } });
    if (novas.length) { acerta(); salva(); moedasUI(true); }
    return novas;
  }
  function avisaConq(novas){
    if (novas.length) toast("🏆 " + tr("v6Ach", { x:novas.slice(0, 2).map(([id]) => textoConq(id)[0]).join(" · ") + (novas.length > 2 ? " +" + (novas.length - 2) : "") }) + " · +" + fmtL(novas.reduce((n, x) => n + x[1], 0)) + " 🪙");
  }
  function abreConq(){
    escondePaineis(); avisaConq(confereConq()); moedasUI();
    const F = fatos(), en = CFG.lang === "en", feitas = CONQ.filter(c => S.conq[c.id]).length;
    $("v6conqL").innerHTML = `<li class="tot"><div><b>${tr("v6ConqN", { a:feitas, b:CONQ.length })}</b><i class="v6barra"><u style="width:${feitas / CONQ.length * 100}%"></u></i></div></li>` + CONQ_GRUPOS.map(([g, pt, ing]) => `<li class="grupo"><h3>${en ? ing : pt}</h3></li>` + CONQ.filter(c => c.grupo === g).map(c => {
      const ok = !!S.conq[c.id], [n, d] = textoConq(c.id), v = Math.min(c.tem(F), c.meta);
      const barra = ok || c.meta < 2 ? "" : `<i class="v6barra"><u style="width:${v / c.meta * 100}%"></u></i><small class="v6quanto">${fmtL(v)} / ${fmtL(c.meta)}</small>`;
      return `<li class="${ok ? "ok" : ""}"><span>${ok ? c.ic : "🔒"}</span><div><b>${esc(n)}</b><small>${esc(d)}</small>${barra}</div><em>${ok ? "✓" : "+" + fmtL(c.premio) + " 🪙"}</em></li>`; }).join("")).join("");
    show("v6conqP", true); $("v6conqP").scrollTop = 0; $("v6conqX").focus();
  }

  /* ---------- itens dos chefões da Masmorra (24/12): ninguém compra; quem sorteia é o js/masmorra-premio.js ---------- */
  const trofeuDe = chefe => Object.values(TROF).find(t => t.de === chefe) || null;
  const ganhaTrofeu = id => { if (TROF[id] && !S.itens[id]) { S.itens[id] = 1; salva(); } };
  const vesteTrofeu = id => { if (TROF[id] && tem(id)) { S.uso[TROF[id].g] = id; salva(); veste(); } };

  /* ---------- guarda-roupa ---------- */
  let aba = 0;
  function previa(){
    const k = Math.max(3, Math.min(7, Math.floor(Math.min(innerWidth, 520) / 70))), src = bicho(undefined, k), c = $("v6prev"); c.width = src.width; c.height = src.height; c.getContext("2d").drawImage(src, 0, 0);
    sPaint($("v6prevN"), naja(), Math.max(2, k - 2));
  }
  function miniatura(grupo, id){
    const uso = { ...S.uso, [grupo]:id };
    if (grupo === "najaCor" || grupo === "najaTopo" || grupo === "najaEst") { const c = document.createElement("canvas"); sPaint(c, najaVestida(naja0(), uso), 2); return c; }
    if (grupo === "bicho" && window.GALERA_RETRATO && GALERA_RETRATO.tem(id)) return GALERA_RETRATO.pinta(id, 3);   // a galera mostra o rosto
    if (grupo === "mascote" && TROF[id]) return trofeuSo(id, 3);   // o mascote é pequeno: no cartão ele aparece sozinho e maior
    return bicho(undefined, 3, uso);
  }
  function abreLoja(qual){
    escondePaineis(); if (typeof qual === "number") aba = qual; moedasUI(); previa();
    $("v6abas").innerHTML = L10("v6Tabs").map((n, i) => `<button type="button" data-aba="${i}" class="${i === aba ? "on" : ""}">${n}</button>`).join("");
    const [grupo, lista] = GRUPOS[aba], box = $("v6itens"); box.innerHTML = "";
    lista.forEach(([id, preco, chefe]) => {
      const usando = emUso(grupo) === id, meu = tem(id), b = document.createElement("button"); b.type = "button"; b.dataset.item = id;
      b.className = "v6item" + (usando ? " uso" : meu ? " tem" : chefe || S.moedas < preco ? " caro" : "");
      b.appendChild(miniatura(grupo, id));
      const n = document.createElement("b"); n.textContent = nomeItem(id); const p = document.createElement("small"); p.textContent = usando ? tr("v6Use") : meu ? tr("v6Have") : chefe ? "🔒 " + tr("mChefe_" + chefe) : "🪙 " + fmtL(preco);
      b.appendChild(n); b.appendChild(p); box.appendChild(b);
    });
    show("v6loja", true);
  }
  function clicaItem(id){
    const [grupo, lista] = GRUPOS[aba], it = lista.find(x => x[0] === id); if (!it) return;
    if (!tem(id)) {
      if (it[2]) { $("v6lojaMsg").textContent = tr("mItSo", { x:tr("mChefe_" + it[2]), p:premioPct() }) + (it[2] === "krampus" ? " " + tr("mItNatal") : ""); SOM.erro(); return; }
      if (S.moedas < it[1]) { $("v6lojaMsg").textContent = tr("v6Poor", { n:it[1] - S.moedas }); SOM.erro(); return; }
      S.itens[id] = 1; S.pago[id] = it[1]; acerta(); $("v6lojaMsg").textContent = tr("v6Bought", { x:nomeItem(id) }); SOM.pousa(3);
    } else { $("v6lojaMsg").textContent = ""; SOM.clique(); }
    S.uso[grupo] = id; salva(); veste(); pintaNaja(); abreLoja(); avisaConq(confereConq());
  }

  return { mergulho, aluno, trofeuSo, trofeuDe, ganhaTrofeu, vesteTrofeu, TROF, S, tem, salva, calmo, bicho, veste, naja0, najaVestida, pintaNaja, moedasUI, ganha, toast, confereConq, avisaConq, textoConq, abreConq, abreLoja, clicaItem, emUso, nomeItem, gemas, GRUPOS, previa };
})();
/* ================= v6 (parte 2): régua de desempenho, imagem de compartilhar, volta à superfície, intro, tutorial, cenário e animações ================= */
(() => {
  const S = V6.S, calmo = V6.calmo, PAINEIS = ["v6loja","v6conqP","v6tut","v6share"];
  const suave = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2;
  const corCamada = i => LAYERS[Math.max(0, Math.min(LAYERS.length - 1, i))].pal[1];
  const NUCLEO = LAYERS.find(L => L.name === "CORE").from;

  /* ---------- perguntas difíceis demais ficam de fora do sorteio (pool() pula quem tem x6) ---------- */
  const DIFICEIS = ["el_halogenios","el_lantanideos","el_pessoa","regiao_centralamerica","regiao_centralasia","lingua_swahili","lingua_malay","moeda_xof","moeda_xaf","moeda_xcd","letra_pt_l","letra_en_l"];
  BANCO_CARGA.quando(() => DIFICEIS.forEach(id => { if (DBY[id]) DBY[id].x6 = true; }));

  /* ---------- régua de desempenho (fim da cavada e imagem de compartilhar) ---------- */
  // desenha em g, num retângulo w x h; p = 0..1 (animação do "você")
  function regua(g, w, h, d, p){
    const max = Math.max(6500, d.fundo*1.12, d.rec*1.06), X = m => Math.round(8 + (w - 16)*Math.min(1, m / max)), y0 = Math.round(h*.46), bh = Math.round(h*.2), fs = Math.max(8, Math.round(h*.105));
    g.clearRect(0, 0, w, h); g.imageSmoothingEnabled = false; g.textBaseline = "middle";
    LAYERS.forEach((L, i) => { const a = L.from, b = i + 1 < LAYERS.length ? LAYERS[i + 1].from : max; if (a >= max) return;
      g.fillStyle = L.pal[1]; g.fillRect(X(a), y0, X(Math.min(b, max)) - X(a), bh); g.fillStyle = L.pal[3]; g.fillRect(X(a), y0, X(Math.min(b, max)) - X(a), Math.max(1, bh >> 3)); g.fillStyle = "#0008"; g.fillRect(X(a), y0, 1, bh); });
    g.strokeStyle = "#120c08"; g.lineWidth = 2; g.strokeRect(8, y0, w - 16, bh);
    g.font = `${fs}px Silkscreen, monospace`; g.fillStyle = "#a8927a"; g.textAlign = "center";
    for (let m = 1000; m < max; m += max > 24000 ? 5000 : max > 12000 ? 2000 : 1000) { g.fillStyle = "#0009"; g.fillRect(X(m), y0 + bh, 1, 4); g.fillStyle = "#a8927a"; g.fillText((m / 1000) + "k", X(m), y0 + bh + 5 + fs*.6); }
    const marca = (m, cor, txt, cima) => { const x = X(m), yy = cima ? y0 - 3 : y0 + bh + 3; g.fillStyle = cor; g.beginPath(); g.moveTo(x, yy); g.lineTo(x - 4, yy + (cima ? -6 : 6)); g.lineTo(x + 4, yy + (cima ? -6 : 6)); g.fill();
      g.textAlign = x < 40 ? "left" : x > w - 40 ? "right" : "center"; g.fillText(txt, x, yy + (cima ? -6 - fs*.7 : 6 + fs*1.9)); };
    if (d.n > 0 && d.med > 0) marca(d.med, "#a8927a", tr("v6Avg"), false);
    if (d.rec > 0 && !d.novoRec) marca(d.rec, "#ffd257", tr("v6Rec"), true);
    // você: a faixa clara cresce e o bicho anda em cima da régua
    const xv = X(d.fundo*p); g.fillStyle = "#f5e9d6"; g.globalAlpha = .28; g.fillRect(8, y0, xv - 8, bh); g.globalAlpha = 1; g.fillStyle = "#ff5a36"; g.fillRect(xv - 1, y0 - 2, 3, bh + 4);
    const k = Math.max(1, Math.round(h / 66)), spr = V6.bicho(undefined, k), sx = Math.max(0, Math.min(w - spr.width, xv - spr.width/2)); g.drawImage(spr, Math.round(sx), y0 - 3 - spr.height);
    if (p >= 1) { g.fillStyle = d.novoRec ? "#ffd257" : "#f5e9d6"; g.textAlign = xv > w*.6 ? "right" : "left"; g.fillText(d.novoRec ? tr("v6RecNew") : `${fmtL(d.fundo)} m`, xv > w*.6 ? sx - 5 : sx + spr.width + 5, y0 - 3 - spr.height*.45); }
  }

  /* ---------- fim da cavada: ganhos + régua ---------- */
  let R = null, animR = 0, BLOB = null, URLIMG = "", PRONTA = null, preparaT = 0;
  function fim(){
    const fundo = fundoDoLog(log);
    if (!$("v6regua")) {
      const c = document.createElement("canvas"); c.id = "v6regua"; const t = document.createElement("div"); t.id = "v6reguaTxt";
      $("eLayer").after(c, t); const g = document.createElement("div"); g.id = "v6ganho"; $("eGrid").after(g);
    }
    if (!R) {   // paga uma vez só por cavada (trocar de idioma redesenha, não paga de novo)
      const doDia = !free && !race && !comp ? log : null, ant = { rec:S.rec, n:S.n, med:S.n ? S.soma / S.n : 0 };
      const base = score > 0 ? Math.max(1, Math.round(score / 10)) : 0, dia = !free && !race && S.diaBonus !== hoje ? 25 : 0, novoRec = fundo > S.rec && S.n > 0, recB = novoRec ? 15 : 0;
      if (dia) S.diaBonus = hoje; S.rec = Math.max(S.rec, fundo); S.soma += fundo; S.n++; V6.salva();
      V6.ganha(base + dia + recB);
      R = { fundo, ...ant, novoRec, base, dia, recB, baus:bausRun, novas:V6.confereConq(fundo, doDia) };
      if (R.novas.length) setTimeout(() => V6.avisaConq(R.novas), 900);
    }
    const d = R, Li = layerAt(d.fundo), prox = LAYERS[Li + 1], falta = prox ? prox.from - d.fundo : 0;
    $("v6reguaTxt").innerHTML = tr("v6R1", { m:fmtL(d.fundo), layer:L10("layers")[Li].toLowerCase() }) + (prox && falta > 0 && falta <= 450 ? tr("v6R2", { f:fmtL(falta), next:L10("layers")[Li + 1].toLowerCase() }) : "")
      + (d.fundo >= NUCLEO ? tr("v6R4") : tr("v6R3", { p:Math.max(1, Math.round(d.fundo / NUCLEO * 100)) }));
    const linhas = [[d.base, "v6EarnDig"], [d.dia, "v6EarnDay"], [d.recB, "v6EarnRec"], [d.baus, "v6Chest"]].filter(x => x[0] > 0);
    d.novas.forEach(([id, n]) => linhas.push([n, null, V6.textoConq(id)[0]]));
    $("v6ganho").innerHTML = linhas.length ? "🪙 " + tr("v6Earn", { n:linhas.reduce((s, x) => s + x[0], 0) }) + `<i>${linhas.map(x => `+${x[0]} ${esc(x[2] || tr(x[1]))}`).join(" · ")}</i>` : "";
    const c = $("v6regua"), g = c.getContext("2d"), t0 = performance.now(), larg = Math.max(240, Math.min(440, $("end").clientWidth - 44)); cancelAnimationFrame(animR);
    c.width = larg*2; c.height = 200; c.style.height = "100px";
    const passo = () => { const p = calmo() ? 1 : Math.min(1, (performance.now() - t0) / 1300); regua(g, c.width, c.height, d, suave(p)); if (p < 1 && mode === "end") animR = requestAnimationFrame(passo); else regua(g, c.width, c.height, d, 1); };
    passo();
    BLOB = null; PRONTA = null; clearTimeout(preparaT); preparaT = setTimeout(() => { if (mode === "end") prepara(); }, 1700);   // 22/12: a imagem já fica pronta, então o toque em COMPARTILHAR abre na hora
  }
  const endGame0 = endGame;
  endGame = function(){ endGame0.apply(this, arguments); try { fim(); } catch (e) { console.error("v6 fim", e); } };

  /* ---------- imagem de compartilhar ---------- */
  async function imagem(){
    try { await Promise.all([document.fonts.load('700 90px "Silkscreen"'), document.fonts.load('400 30px "Silkscreen"'), document.fonts.load('30px "Pixelify Sans"'), document.fonts.ready]); } catch (e) {}
    const W2 = 1080, H2 = 1350, c = document.createElement("canvas"); c.width = W2; c.height = H2; const g = c.getContext("2d"); g.imageSmoothingEnabled = false;
    const fundo = fundoDoLog(log), d = R || { fundo, rec:S.rec, n:S.n, med:S.n ? S.soma / S.n : 0, novoRec:false }, F = (px, peso = 400) => `${peso} ${px}px Silkscreen, "Courier New", monospace`, U = px => `${px}px "Pixelify Sans", "Courier New", monospace`;
    // céu + terra em camadas até a profundidade cavada
    const ceu = g.createLinearGradient(0, 0, 0, 230); ceu.addColorStop(0, "#0b0814"); ceu.addColorStop(1, "#4a2a18"); g.fillStyle = ceu; g.fillRect(0, 0, W2, 230);
    for (let i = 0; i < 70; i++) { g.fillStyle = "#f5e9d6"; g.globalAlpha = .3 + h(i, 21)*.7; g.fillRect(Math.floor(h(i, 22)*W2 / 6)*6, Math.floor(h(i, 23)*200 / 6)*6, 6, 6); } g.globalAlpha = 1;
    const B2 = 18, alcance = Math.max(1500, fundo*1.08);
    for (let y = 230; y < H2; y += B2) { const m = (y - 230) / (H2 - 230) * alcance, L = LAYERS[layerAt(m)];
      for (let x = 0; x < W2; x += B2) { g.fillStyle = y < 230 + B2 ? MOSS[(h(x, y)*3) | 0] : L.pal[Math.min(3, (h(x / B2 | 0, y / B2 | 0)*4) | 0)]; g.fillRect(x, y, B2, B2); } }
    g.fillStyle = "#0b0814b8"; g.fillRect(0, 230, W2, H2 - 230);
    g.textAlign = "center"; g.textBaseline = "middle";
    g.font = F(104, 700); [["#2e1d10", 12], ["#5b3a1f", 8], ["#8a5a2b", 4], ["#f5e9d6", 0]].forEach(([cor, dy]) => { g.fillStyle = cor; g.fillText("TOUPIX", W2/2, 92 + dy); });
    g.font = F(34); g.fillStyle = "#f2a93b"; g.fillText(comp ? tr("v6ImgComp") : free ? tr("v6ImgFree", { n:log.length }) : tr("v6Img1", { n:DIA_N }), W2/2, 186);
    // cartão
    const px = 60, py = 262, pw = W2 - 120, ph = H2 - py - 70; g.fillStyle = "#241912ee"; g.fillRect(px, py, pw, ph); g.strokeStyle = "#4a3424"; g.lineWidth = 6; g.strokeRect(px + 3, py + 3, pw - 6, ph - 6);
    g.font = F(128, 700); g.fillStyle = "#ff5a36"; g.fillText(`${fmtL(fundo)} m`, W2/2, py + 98);
    g.font = F(36); g.fillStyle = "#ffd257"; g.fillText(rankDe(score), W2/2, py + 184);
    g.font = U(32); g.fillStyle = "#a8927a"; g.fillText(`${score} ${tr("pts")} · ${L10("layers")[layerAt(fundo)]}${V6.posDia ? ` · 🏆 ${tr("frImg", V6.posDia)}` : ""}`, W2/2, py + 230);
    // quadradinhos das respostas
    const n = log.length, q = Math.min(64, Math.floor((pw - 80) / Math.max(1, n)) - 10), x0 = W2/2 - (n*(q + 10) - 10)/2, yq = py + 266;
    const arco = (x, y, w) => { const gr = g.createLinearGradient(x, y, x + w, y + w); ["#ff4d6d","#ffd257","#86c24f","#4c8dff","#a35cff"].forEach((cor, i) => gr.addColorStop(i / 4, cor)); return gr; };
    log.forEach((l, i) => { const T = l && TIERS[l.t], x = x0 + i*(q + 10); g.fillStyle = !T ? "#120c08" : T.col === "rainbow" ? arco(x, yq, q) : T.col; g.fillRect(x, yq, q, q); g.strokeStyle = "#120c08"; g.lineWidth = 4; g.strokeRect(x, yq, q, q); });
    // lista (as melhores primeiro, no máximo 6)
    const ordem = log.map((l, i) => ({ l, i })).filter(x => x.l && x.l.n).sort((a, b) => b.l.t - a.l.t || a.i - b.i).slice(0, 5); let yl = yq + q + 52;
    ordem.forEach(({ l }) => { const T = TIERS[l.t] || TIERS[0], nome = (CFG.lang === "en" && l.ne) || l.n;
      g.textAlign = "left"; g.font = U(36); g.fillStyle = "#f5e9d6"; let txt = String(nome); while (g.measureText(txt).width > pw - 430 && txt.length > 4) txt = txt.slice(0, -2); g.fillText(txt === String(nome) ? txt : txt + "…", px + 50, yl);
      g.textAlign = "right"; g.font = F(28); g.fillStyle = T.col === "rainbow" ? arco(px + pw - 330, yl - 20, 280) : T.col; g.fillText(`${L10("tiers")[l.t]} +${T.pts}`, px + pw - 50, yl);
      g.fillStyle = "#4a342488"; g.fillRect(px + 50, yl + 28, pw - 100, 3); yl += 60; });
    // régua
    const rc = document.createElement("canvas"); rc.width = 860; rc.height = 200; regua(rc.getContext("2d"), rc.width, rc.height, d, 1); g.drawImage(rc, W2/2 - 430, H2 - 70 - 330);
    // rodapé do cartão: bicho + sequência + moedas
    const spr = V6.bicho(undefined, 8); g.drawImage(spr, px + 44, H2 - 70 - 16 - spr.height*.62, spr.width*.62, spr.height*.62);
    g.textAlign = "left"; g.font = F(26); g.fillStyle = "#a8927a"; const s = seqAtual(), rod = [];
    if (!free && s > 1) rod.push("🔥 " + tr("v6ImgStreak", { n:s })); if (d.novoRec) rod.push("★ " + tr("v6RecNew")); rod.push("💎 " + V6.gemas());
    g.fillText(rod.join("   "), px + 150, H2 - 70 - 84);
    g.font = F(22); g.fillStyle = "#f2a93b"; g.fillText((location.host + location.pathname).replace(/index\.html$/, "").replace(/\/$/, "") || "toupix", px + 150, H2 - 70 - 44);
    return await new Promise(ok => c.toBlob(ok, "image/png"));
  }
  V6.refazImagem = () => { BLOB = null; PRONTA = null; clearTimeout(preparaT); preparaT = setTimeout(() => { if (mode === "end") prepara(); }, 300); };   // chegou a posição do dia (fim-respostas.js)
  const prepara = () => PRONTA || (PRONTA = imagem().catch(e => { console.error("v6 imagem", e); return null; }));
  const NO_DEDO = () => { try { return matchMedia("(pointer: coarse)").matches; } catch (e) { return false; } };
  const podeImagem = () => { try { return !!navigator.canShare && navigator.canShare({ files:[arquivo()] }); } catch (e) { return false; } };
  async function abreShare(){
    const b = $("bShare"); b.textContent = tr("v6Making"); b.disabled = true;
    BLOB = await prepara();
    b.textContent = tr("share"); b.disabled = false;
    if (!BLOB) return copiaTexto("shareMsg");
    // 22/12: no celular vai direto pro compartilhar do aparelho (WhatsApp, Instagram...). Se ele recusar, abre o painel com a imagem.
    if (NO_DEDO() && podeImagem()) { try { await navigator.share({ files:[arquivo()], text:textoShare() }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
    if (URLIMG) URL.revokeObjectURL(URLIMG); URLIMG = URL.createObjectURL(BLOB); $("v6shareImg").src = URLIMG; $("v6shMsg").textContent = "";
    show("v6shEnv", podeImagem()); show("v6shCopia", !!(navigator.clipboard && window.ClipboardItem)); show("v6share", true); $("v6share").scrollTop = 0;
  }
  const arquivo = () => new File([BLOB], "toupix.png", { type:"image/png" });
  function copiaTexto(onde){ const t = textoShare(), diz = k => { $(onde).textContent = tr(k); };
    try { navigator.clipboard.writeText(t).then(() => diz("v6Copied"), () => { const box = $("shareTxt"); box.value = t; box.hidden = false; show("v6share", false); box.focus(); box.select(); $("shareMsg").textContent = tr("copyFail"); }); }
    catch (e) { const box = $("shareTxt"); box.value = t; box.hidden = false; show("v6share", false); box.focus(); box.select(); $("shareMsg").textContent = tr("copyFail"); } }
  $("bShare").onclick = abreShare;
  $("v6shX").onclick = () => show("v6share", false);
  $("v6shTxt").onclick = () => copiaTexto("v6shMsg");
  $("v6shEnv").onclick = async () => { try { await navigator.share({ files:[arquivo()], text:textoShare() }); } catch (e) {} };
  $("v6shBaixa").onclick = () => { const a = document.createElement("a"); a.href = URLIMG; a.download = "toupix.png"; document.body.appendChild(a); a.click(); a.remove(); $("v6shMsg").textContent = tr("v6Saved"); };
  $("v6shCopia").onclick = async () => { try { await navigator.clipboard.write([new ClipboardItem({ "image/png":BLOB })]); $("v6shMsg").textContent = tr("v6Copied"); } catch (e) { $("v6shMsg").textContent = tr("v6NoCopy"); } };

  /* ---------- cortina de terra: intro (abrir o jogo), saída e volta ---------- */
  const cort = $("v6cort");
  function cortina(fecha, depois){ cort.classList.remove("espera", "intro"); cort.classList.toggle("fechada", fecha); setTimeout(() => depois && depois(), calmo() ? 0 : 460); }
  function intro(){
    let veioDeVolta = false; try { veioDeVolta = sessionStorage.getItem("digV6volta") === "1"; sessionStorage.removeItem("digV6volta"); } catch (e) {}
    if (calmo() || new URLSearchParams(location.search).get("sala")) { cort.classList.remove("espera", "fechada"); return; }
    if (veioDeVolta) { requestAnimationFrame(() => requestAnimationFrame(() => cortina(false))); return; }
    const lg = $("v6logo"); lg.innerHTML = [..."TOUPIX"].map((ch, i) => `<b style="--i:${i}">${ch}</b>`).join("");
    const m = V6.bicho(undefined, 5); lg.appendChild(m); const sm = document.createElement("small"); sm.textContent = tr("tagline"); lg.appendChild(sm);
    cort.classList.remove("espera"); cort.classList.add("intro");
    let abriu = false; const abre = () => { if (abriu) return; abriu = true; cortina(false); removeEventListener("pointerdown", abre, true); removeEventListener("keydown", abre, true); };
    addEventListener("pointerdown", abre, true); addEventListener("keydown", abre, true); window.v10abre = abre; window.v10abreT = setTimeout(abre, 1750);
  }
  // sair de uma cavada: o bicho sobe até a grama, a cortina fecha e o jogo recomeça
  V6.voltar = function(){
    if (V6.saindo) return; V6.saindo = true;
    if (calmo() || mode === "title") return location.reload();
    try { sessionStorage.setItem("digV6volta", "1"); } catch (e) {}
    ["end","card","qp","bar","hud","cdown","bBack","tools","bSurface","v6share"].forEach(id => show(id, false)); document.body.classList.remove("fim");
    const fundo = Math.max(0, moleD), dur = Math.max(.7, Math.min(2.4, .7 + Math.sqrt(fundo / 100)*.2));
    lines = null; chip = null; happy = true; mode = "up"; V6.subindo = true;
    const fecha = () => { V6.subindo = false; hopV = -360; setTimeout(() => cortina(true, () => location.reload()), 420); };
    if (fundo <= 0 && moleD <= -SURF + 1) fecha(); else tween(-SURF, dur, fecha);
    setTimeout(() => location.reload(), dur*1000 + 2600);   // garantia: nunca fica preso na animação
  };

  /* ---------- tutorial (opcional): 4 quadros animados ---------- */
  let tutI = 0, tutQ = 0, tutOn = false, tutEx = null;
  function exemplo(){   // uma pergunta de verdade, com uma resposta comum e uma bem rara
    if (tutEx) return tutEx; tutEx = CFG.lang === "en" ? { c:"Brazil", r:"Bhutan", t:4 } : { c:"Brasil", r:"Butão", t:4 };
    try { const P = pool().filter(Q => Q.fam === "geo" || Q.fam === "curada"); for (let i = 0; i < Math.min(60, P.length); i++) { const Q = getQ(P[(i*37) % P.length].id), nm = a => aTxt(a);
      const c = Q.lista.find(a => a.tier === 0 && nm(a).length <= 10), r = Q.lista.find(a => a.tier >= 4 && nm(a).length <= 10); if (c && r) { tutEx = { c:nm(c), r:nm(r), t:r.tier }; break; } } } catch (e) {}
    return tutEx;
  }
  function tutPinta(){
    if (!tutOn) return; tutQ = requestAnimationFrame(tutPinta);
    const c = $("v6tutC"), g = c.getContext("2d"), w = c.width, hh = c.height, t = (performance.now() / 1000) % 4, ex = exemplo(), spr = V6.bicho(t % .4 < .2 && (tutI === 1 || tutI === 2) && t < 2.2 ? "dig" : undefined, 2);
    g.imageSmoothingEnabled = false; g.fillStyle = "#1f1220"; g.fillRect(0, 0, w, 26); for (let x = 0; x < w; x += 4) { g.fillStyle = MOSS[(h(x, 3)*3) | 0]; g.fillRect(x, 24, 4, 4); }
    for (let y = 28; y < hh; y += 4) for (let x = 0; x < w; x += 4) { const L = LAYERS[y < 60 ? 0 : y < 86 ? 1 : 2]; g.fillStyle = L.pal[Math.min(3, (h(x >> 2, y >> 2)*4) | 0)]; g.fillRect(x, y, 4, 4); }
    g.textBaseline = "middle"; g.font = "8px Silkscreen, monospace";
    const chip = (txt, x, y, cor) => { const tw2 = g.measureText(txt).width + 8; g.fillStyle = "#1a120cee"; g.fillRect(x - tw2/2, y - 6, tw2, 12); g.strokeStyle = cor; g.lineWidth = 1; g.strokeRect(x - tw2/2 + .5, y - 5.5, tw2 - 1, 11); g.fillStyle = cor; g.textAlign = "center"; g.fillText(txt, x, y + .5); };
    const linha = (y, k) => { const T = TIERS[k]; g.strokeStyle = T.col === "rainbow" ? "#ffd257" : T.col; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(8, y + .5); g.lineTo(w - 8, y + .5); g.stroke(); g.setLineDash([]); g.fillStyle = g.strokeStyle; g.textAlign = "right"; g.fillText(`${L10("tiers")[k]} +${T.pts}`, w - 10, y - 5); };
    if (tutI === 0) { g.drawImage(spr, 24, 0); chip("?", 70, 12, "#f2a93b"); [ex.c, ex.r, "…"].forEach((a, i) => chip(a, 120 + i*36 - (i === 2 ? 14 : 0), 52 + i*22 + Math.sin(t*2 + i)*3, i === 1 ? "#ffd257" : "#a8927a")); }
    else if (tutI === 1) { const p = suave(Math.min(1, t / 1.4)), y = p*14; linha(44, 0); g.fillStyle = "#120c08"; g.fillRect(34, 26, 20, y + 2); g.drawImage(spr, 28, y - 22); chip(ex.c, 110, 20 + y*.5, "#a8927a"); }
    else if (tutI === 2) { const p = suave(Math.min(1, t / 2.1)), y = p*66; [0, 1, 2, 3, 4].forEach(k => linha(44 + k*13, k)); g.fillStyle = "#120c08"; g.fillRect(34, 26, 20, y + 2); g.drawImage(spr, 28, y - 22); chip(ex.r, 112, 20 + y*.8, "#ffd257"); }
    else { g.drawImage(spr, w/2 - 16, -22 + 0); const nq = N_DIA, k = Math.min(nq, Math.floor(t / .32)), x0 = w/2 - (nq*20 - 4)/2; for (let i = 0; i < nq; i++) { g.fillStyle = i < k ? [ "#a8927a", "#4c8dff", "#a35cff", "#ff5a36", "#ffd257" ][(i*3) % 5] : "#2a1d14"; g.fillRect(x0 + i*20, 44, 16, 16); g.strokeStyle = "#120c08"; g.strokeRect(x0 + .5 + i*20, 44.5, 15, 15); }
      g.font = "14px sans-serif"; g.textAlign = "center"; ["🔥", "💎", "🪙", "🧥"].forEach((e, i) => g.fillText(e, w/2 - 48 + i*32, 88 + Math.sin(t*3 + i)*2)); }
  }
  function tutMostra(){ $("v6tutT").textContent = tr("v6T" + (tutI + 1), { n:N_DIA }); $("v6tutP").textContent = tr("v6P" + (tutI + 1)); $("v6tutD").innerHTML = [0, 1, 2, 3].map(i => `<i class="${i === tutI ? "on" : ""}"></i>`).join(""); $("v6tutProx").textContent = tutI === 3 ? tr("v6Go") : tr("v6Next"); }
  function abreTut(){ escondePaineis(); tutI = 0; tutOn = true; tutMostra(); show("v6tut", true); cancelAnimationFrame(tutQ); tutPinta(); grava("digViuComo", 1); $("v6tutProx").focus(); }
  function fechaTut(){ tutOn = false; cancelAnimationFrame(tutQ); show("v6tut", false); }
  $("v6tutPula").onclick = fechaTut;
  $("v6tutProx").onclick = () => { if (tutI < 3) { tutI++; tutMostra(); SOM.clique(); } else { fechaTut(); if (mode === "title") $("bStart").click(); } };
  V6.primeiraVez = abreTut;

  /* ---------- cenário: enfeites novos enterrados em cada camada ---------- */
  const mapa = (g, m, x, y, pal) => m.forEach((row, j) => [...row].forEach((ch, i) => { if (pal[ch]) { g.fillStyle = pal[ch]; pxl(g, x + i*PX, y + j*PX); } }));
  const ENF = [
    [ [["..rrr..",".rwrrr.","rrrrrwr","..ppp..","..ppp.."], { r:"#d94a3a", w:"#fff0e0", p:"#e6d8b8" }], [[".bb....","bbbb...","bbbbbbb","bbbbbbb"], { b:"#5a3a22" }], [["yyyyyyy","ybbybby","yyyyyyy","ybbbbby","yyyyyyy"], { y:"#c9962e", b:"#6b4424" }], [["..aa..",".aaaa.","aaaaaa",".aaaa."], { a:"#3a2415" }] ],
    [ [[".ssss.","s.ss.s","ss..ss","s.ss.s",".ssss."], { s:"#c9bfa8" }], [["k.k..k",".kkk..","kkkkk.",".kk.k."], { k:"#1c1a1c" }], [["g..g.",".gg..","g.gg.","..g.g"], { g:"#ffd257" }], [["rrrrrrrr","t.t..t.t"], { r:"#8a8178", t:"#5a3a22" }] ],
    [ [["o.....o","ooooooo","o.....o"], { o:"#e6d8b8" }], [[".aaa.","a...a","a.a.a","a..aa",".aaa."], { a:"#d8c8a0" }], [["r.r.r.r","r.r.r.r",".rrrrr."], { r:"#e6d8b8" }], [["..sss..",".s.s.ss","sssssss","s.s.s.."], { s:"#cbbd9f" }] ],
    [ [["..c..",".ccc.","ccccc",".ccc.","..s..","..s.."], { c:"#4de0d0", s:"#bfeee8" }], [["v.v.v","vvvvv",".vvv.","..v.."], { v:"#3d2e44" }], [["..p..",".ppp.","pp.pp",".ppp.","..p.."], { p:"#a35cff" }] ],
    [ [[".ff..f","ffffff",".ff..f"], { f:"#8fd8ff" }], [[".o.","o.o",".o."], { o:"#bfeeff" }], [["w.w.w.",".w.w.w"], { w:"#4fa8d0" }] ],
    [ [["..w..","w.w.w",".www.","wwwww",".www.","w.w.w","..w.."], { w:"#e8f4fa" }], [[".bb.","b..b","b..b",".bb."], { b:"#cfe4ee" }], [["t.....",".tt...","...tt.",".....t"], { t:"#f5ead0" }] ],
    [ [["..c..",".ccc.",".ccc.","ccccc"], { c:"#e0b0ff" }], [["p..p","pp.p","pppp"], { p:"#ff8ad8" }], [["..w..",".wcw.","ccccc"], { w:"#ffffff", c:"#a35cff" }] ],
    [ [["..o..",".ooo.","ooooo",".ooo."], { o:"#16101a" }], [["y.r.y",".ryr.","r.y.r"], { y:"#ffd257", r:"#ff5a36" }], [[".ll.","llll","llll",".ll."], { l:"#ff8a3a" }] ],
    [ [["d.d","ddd",".d."], { d:"#bff4ff" }], [["r.rr",".r.r","rr.r","r..r"], { r:"#3f8a9a" }], [["g"], { g:"#ffd257" }] ],
    [ [["w.w",".w.","w.w"], { w:"#fff6d0" }], [["..y.",".yy.","yy..",".y.."], { y:"#ffd27a" }] ],
    [ [[".wwww.","wwwwww","..ww.."], { w:"#f5f9ff" }], [["..y..","yyyyy","..y.."], { y:"#fff6a0" }], [["..t..","..t..","ggggg",".ggg.","..g.."], { t:"#5a3a22", g:"#4f8a3a" }] ]
  ];
  const feature0 = feature;
  feature = function(g, L, x, y, r){ feature0(g, L, x, y, r); if (r() < .22) { const lista = ENF[L] || ENF[0], [m, pal] = lista[(r()*lista.length) | 0]; mapa(g, m, x + (r() - .5)*PX*46, y + (r() - .5)*PX*22, pal); } };
  cache.clear();

  /* ---------- baús enterrados + prêmio de camada nova + barra da camada ---------- */
  const bauEm = k => 630*k + Math.floor(h(k, 91)*360), abertos = new Set(); let bausRun = 0, dAnt = moleD, vel = 0, camNovas = [];
  V6.novaCavada = () => { abertos.clear(); bausRun = 0; };   // 24/12: a Cavada do Dia que emenda na primeira cavada, sem recarregar a página
  const fx = [];   // anéis e textos que sobem
  function tique(dt){
    const d = moleD; vel = dt > 0 ? (d - dAnt) / dt : 0;
    if (started && d > 0) { const Li = layerAt(d), a = LAYERS[Li].from, b = LAYERS[Li + 1] ? LAYERS[Li + 1].from : TOUR_END, u = $("v6progU"); if (u) { u.style.width = Math.max(0, Math.min(100, (d - a) / (b - a) * 100)).toFixed(1) + "%"; u.style.background = corCamada(Li + 1); } }
    if (mode === "dig" && !race && d > dAnt) {
      for (let k = Math.max(1, Math.floor(dAnt / 630) - 1); bauEm(k) <= d; k++) { const m = bauEm(k); if (m > dAnt && m <= d && !abertos.has(k)) { abertos.add(k); const n = 3 + Math.floor(h(k, 92)*6); bausRun += n; S.baus++; V6.ganha(n); MISSOES.conta("baus");
        const C = moleCenter(); fx.push({ t:0, x:C.x + SPX*17, y:wyOf(m), txt:"+" + n + " 🪙", col:"#ffd257" }); SOM.veio(4); } }
      const Li = layerAt(d); if (Li > S.camadas) { S.camadas = Li; V6.ganha(15); camNovas.push(Li); }
    } else if (camNovas.length) {   // 24/12: a queda pode abrir várias camadas de uma vez: um aviso só, quando ela chega
      V6.toast(`🪙 +${15*camNovas.length} · ` + (camNovas.length > 1 ? tr("v6LayerN", { n:camNovas.length, x:L10("layers")[camNovas[camNovas.length - 1]] }) : tr("v6Layer", { x:L10("layers")[camNovas[0]] }))); camNovas = []; }
    for (let i = fx.length - 1; i >= 0; i--) { fx[i].t += dt; if (fx[i].t > 1.1) fx.splice(i, 1); }
    dAnt = d;
  }
  const update0 = update;
  update = function(dt){ update0(dt); try { tique(dt); } catch (e) {} };
  const burst0 = burst;
  burst = function(col, n){ burst0(col, n); if (!calmo() && n >= 20) { const C = moleCenter(); fx.push({ t:0, x:C.x, y:C.y, anel:true, col:col === "rainbow" ? "#ffd257" : col }); } };
  const crumbs0 = crumbs;
  crumbs = function(n){ crumbs0(n); if (calmo() || Math.random() > .35) return; const nome = LAYERS[layerAt(Math.max(0, moleD))].name, cor = { "STONE LAYER":"#fff6a0", "BEDROCK":"#bff4ff", "ICE LAYER":"#e8f4fa", "MAGMA":"#ffb020", "CORE":"#fff0b0", "FOSSILS":"#e6d8b8", "UNDERGROUND RIVER":"#8fd8ff", "CRYSTAL GARDEN":"#e0b0ff", "OTHER SIDE":"#f5f9ff" }[nome]; if (!cor) return;
    const C = moleCenter(); parts.push({ x:C.x + (Math.random() - .5)*SPX*14, y:C.y + SPX*6, vx:(Math.random() - .5)*260, vy:-(120 + Math.random()*200), g:700, life:.45, col:cor }); };

  /* ---------- por cima do desenho do jogo: superfície enfeitada, baús, brilhos nas camadas, anéis, riscos de velocidade ---------- */
  const BAU = ["hhhhhhh","hgghggh","hhhghhh","hbbgbbh","hbbbbbh"], ARV = [3, 5, 6, 6, 5, 3];
  function pinta(){
    const camY = Math.round((camD + SURF)*MPX), estreito = W < 700; ctx.save(); ctx.translate(0, -camY); ctx.imageSmoothingEnabled = false;
    if (camY < PX*30 && !(typeof V9 !== "undefined" && V9.on)) {   // (v9 desenha a superfície) a grama aparece: árvores, moitas, cerca, cogumelos, nuvens e vaga-lumes
      const longe = SPX*17, arv = (x, s) => { if (Math.abs(x - W/2) < longe) return; ctx.fillStyle = "#3a2415"; ctx.fillRect(snap(x), -PX*7*s, PX*2, PX*7*s); ctx.fillStyle = "#4a2f1b"; ctx.fillRect(snap(x), -PX*7*s, PX, PX*7*s);
        ARV.forEach((lg, j) => { const yy = -PX*(7*s + (ARV.length - j)*2 - 2); ctx.fillStyle = MOSS[2]; ctx.fillRect(snap(x + PX - lg*PX), yy, lg*PX*2, PX*2); ctx.fillStyle = MOSS[j < 3 ? 1 : 0]; ctx.fillRect(snap(x + PX - lg*PX), yy, lg*PX*2 - PX*2, PX); }); };
      arv(W*.07, 1); arv(W*.92, 1.3); if (!estreito) { arv(W*.2, 1.5); arv(W*.8, .9); }
      [[W*.28, 3], [W*.7, 4], [W*.38, 2]].forEach(([x, r2]) => { if (Math.abs(x - W/2) < longe) return; for (let k = 0; k < r2; k++) { ctx.fillStyle = MOSS[k % 3]; ctx.fillRect(snap(x - (r2 - k)*PX), -PX*(k + 1), (r2 - k)*PX*2, PX); } });
      if (!estreito) for (let i = 0; i < 6; i++) { const x = snap(W*.6 + i*PX*5); if (Math.abs(x - W/2) < longe) continue; ctx.fillStyle = "#6b4424"; ctx.fillRect(x, -PX*4, PX, PX*4); if (i < 5) { ctx.fillRect(x, -PX*3, PX*5, PX); ctx.fillRect(x, -PX*2 + PX, PX*5, 1); } }
      [W*.15, W*.33, W*.86, W*.63].forEach((x, i) => { if (Math.abs(x - W/2) < longe) return; ctx.fillStyle = "#f5e9d6"; ctx.fillRect(snap(x), -PX*2, PX, PX*2); ctx.fillStyle = i % 2 ? "#d94a3a" : "#ffb020"; ctx.fillRect(snap(x) - PX, -PX*3, PX*3, PX); });
      for (let i = 0; i < 3; i++) { const x = ((h(i, 61)*W + clock*(5 + i*2)) % (W + 240)) - 120, y = -H*(.34 + i*.11); ctx.globalAlpha = .16; ctx.fillStyle = "#f5e9d6"; ctx.fillRect(snap(x), snap(y), PX*14, PX*2); ctx.fillRect(snap(x + PX*3), snap(y - PX*2), PX*8, PX*2); ctx.fillRect(snap(x + PX*2), snap(y + PX*2), PX*10, PX); }
      if (!calmo()) for (let i = 0; i < 9; i++) { const x = h(i, 51)*W + Math.sin(clock*.7 + i*2.1)*PX*9, y = -PX*(6 + h(i, 52)*26) + Math.cos(clock*.9 + i)*PX*3; ctx.globalAlpha = .25 + .75*Math.abs(Math.sin(clock*1.6 + i*1.3)); ctx.fillStyle = "#ffe27a"; ctx.fillRect(snap(x), snap(y), PX, PX); }
      ctx.globalAlpha = 1;
    }
    if (started) {
      // baús ainda fechados, ao lado do túnel
      const m0 = camY / MPX - SURF, m1 = m0 + H / MPX;
      for (let k = Math.max(1, Math.floor(m0 / 630) - 1); bauEm(k) < m1 + 40; k++) { const m = bauEm(k); if (m < m0 - 40 || abertos.has(k) || m <= moleD) continue; const wy = wyOf(m), x = snap(tunnelXs(wy) + SPX*12 + PX*4);
        if (window.V10C) V10C.bau(ctx, x, snap(wy - PX*5)); else mapa(ctx, BAU, x, snap(wy - PX*5), { h:"#6b4424", g:"#ffd257", b:"#9a6a3a" }); if (!calmo() && Math.sin(clock*4 + k) > .6) { ctx.fillStyle = "#fff6d0"; ctx.fillRect(x + PX*6, snap(wy - PX*7), PX, PX); } }
      // brilhos que piscam nas cavernas, no gelo, na rocha-mãe e no núcleo
      if (!calmo()) { const cel = 96, cx0 = snap(tunnelXs(moleWY())), meio = SPX*13; for (let gy = Math.floor(camY / cel); gy*cel < camY + H; gy++) for (let gx = 0; gx*cel < W; gx++) { if (h(gx, gy + 900) > .3) continue;
        const x = gx*cel + h(gx, gy + 1)*cel, y = gy*cel + h(gx + 7, gy)*cel; if (y < PX*20 || Math.abs(x - cx0) < meio) continue; const nome = LAYERS[layerIdx(y / MPX - SURF, x)].name;
        const cor = nome === "DARK CAVES" ? (h(gx, gy) < .5 ? "#4de0d0" : "#c79bff") : nome === "ICE LAYER" ? "#ffffff" : nome === "BEDROCK" ? "#ffd257" : nome === "CORE" ? "#fff6d0" : nome === "CRYSTAL GARDEN" ? (h(gx, gy) < .5 ? "#e0b0ff" : "#ff8ad8") : nome === "UNDERGROUND RIVER" ? "#bfeeff" : nome === "OTHER SIDE" ? "#ffffff" : ""; if (!cor) continue;
        ctx.globalAlpha = .15 + .75*Math.abs(Math.sin(clock*(1 + h(gx, gy)*2) + gx*3 + gy)); ctx.fillStyle = cor; ctx.fillRect(snap(x), snap(y), PX, PX); } ctx.globalAlpha = 1; }
      // riscos de velocidade quando a cavada é funda
      if (!calmo() && digging && Math.abs(vel) > 260) { const C = moleCenter(), dir = vel > 0 ? -1 : 1, n = Math.min(9, 3 + Math.floor(Math.abs(vel) / 220)); ctx.fillStyle = "#f5e9d6";
        for (let i = 0; i < n; i++) { const x = C.x + (h(i, Math.floor(clock*30)) - .5)*SPX*20, len = PX*(4 + h(i + 5, Math.floor(clock*30))*10); ctx.globalAlpha = .22; ctx.fillRect(snap(x), C.y + dir*(SPX*10 + len*(dir > 0 ? 0 : 1)), Math.max(1, PX/2), len); } ctx.globalAlpha = 1; }
    }
    fx.forEach(f => { const p = f.t / 1.1; if (f.anel) { const r2 = PX*(3 + p*26); ctx.globalAlpha = 1 - p; ctx.fillStyle = f.col; for (let a = 0; a < 28; a++) { const an = a / 28*Math.PI*2; ctx.fillRect(snap(f.x + Math.cos(an)*r2), snap(f.y + Math.sin(an)*r2*.6), PX, PX); } }
      else { ctx.globalAlpha = Math.min(1, 2 - p*2); ctx.font = `${estreito ? 13 : 16}px Silkscreen, monospace`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 3; ctx.strokeStyle = "#120c08"; ctx.strokeText(f.txt, f.x, f.y - p*46); ctx.fillStyle = f.col; ctx.fillText(f.txt, f.x, f.y - p*46); } });
    ctx.globalAlpha = 1; ctx.restore();
  }
  const draw0 = draw;
  draw = function(){ draw0(); try { pinta(); } catch (e) {} try { caverna(); } catch (e) {} };

  /* ---------- Naja Party: caverna viva (anel de pedras, estalactites com gotas, tochas, cristais, pó no ar) ---------- */
  // desenhado na tela (não no mundo), atrás da roda; com "reduzir movimento" fica tudo parado
  function caverna(){
    if (!moleGone || !DEN || !deep) return;
    const anima = !calmo(), P = PX, cx = W/2, cy = DEN.cy, rw = (DEN.w || DEN.s)/2, rh = (DEN.h || DEN.s)/2;
    ctx.save(); ctx.imageSmoothingEnabled = false;
    // anel de pedras em volta da roda
    for (let i = 0; i < 72; i++) { const a = i/72*Math.PI*2, r1 = 1.06 + h(i, 301)*.12, s = 2 + (h(i, 302)*3 | 0), x = snap(cx + Math.cos(a)*rw*r1 - s*P/2), y = snap(cy + Math.sin(a)*rh*r1 - s*P/2);
      ctx.fillStyle = h(i, 303) < .5 ? "#2a2230" : "#382d40"; ctx.fillRect(x, y, s*P, s*P); ctx.fillStyle = "#4e4159"; ctx.fillRect(x, y, s*P, P); }
    // estalactites no teto (pingando) e estalagmites no chão
    const passo = Math.max(P*10, 48);
    for (let i = 0, x = h(7, 7)*passo; x < W; i++, x += passo*(.7 + h(i, 311)*.6)) {
      const n = 3 + (h(i, 312)*8 | 0), xx = snap(x);
      for (let k = 0; k < n; k++) { const lg = Math.max(1, Math.round((n - k)*.6)); ctx.fillStyle = k % 3 ? "#3d2e44" : "#54425f"; ctx.fillRect(xx - (lg >> 1)*P, k*P, lg*P, P); }
      if (anima && h(i, 313) < .5) { const per = 2.4 + h(i, 314)*2.6, t = (clock + h(i, 315)*per) % per, yd = n*P + t*t*240;
        if (yd < H) { ctx.globalAlpha = .75; ctx.fillStyle = "#8fd8ff"; ctx.fillRect(xx, snap(yd), Math.max(2, P >> 1), P); ctx.globalAlpha = 1; } }
      if (h(i, 316) < .55) { const m = 2 + (h(i, 317)*5 | 0); for (let k = 0; k < m; k++) { const lg = Math.max(1, Math.round((m - k)*.7)); ctx.fillStyle = k % 2 ? "#2e2236" : "#3d2e44"; ctx.fillRect(xx + P*3 - (lg >> 1)*P, H - (k + 1)*P, lg*P, P); } }
    }
    // cristais nos 4 cantos da roda, brilhando devagar
    [[-.78, .62], [.78, .62], [-.86, -.5], [.86, -.5]].forEach(([fx, fy], j) => {
      const x = snap(cx + fx*rw*1.12), y = snap(cy + fy*rh*1.12), cor = j % 2 ? "#4de0d0" : "#a35cff", br = anima ? .5 + .5*Math.sin(clock*1.6 + j*1.7) : .6;
      [[0, 4], [P*2, 6], [P*4, 3]].forEach(([dx, hh]) => { ctx.fillStyle = cor; ctx.fillRect(x + dx, y - hh*P, P*2, hh*P); ctx.fillStyle = "#f3e2ff"; ctx.fillRect(x + dx, y - hh*P, P, P); });
      ctx.globalCompositeOperation = "lighter"; const g2 = ctx.createRadialGradient(x + P*3, y - P*3, 0, x + P*3, y - P*3, P*14);
      g2.addColorStop(0, j % 2 ? `rgba(77,224,208,${.22*br})` : `rgba(163,92,255,${.22*br})`); g2.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g2; ctx.fillRect(x - P*12, y - P*18, P*30, P*30); ctx.globalCompositeOperation = "source-over"; });
    // tochas dos lados (só se couber fora da roda)
    const dx = rw + Math.max(30, P*7), tochas = cx - dx > 18 ? [cx - dx, cx + dx] : [];
    tochas.forEach((x0, j) => { const x = snap(x0), y = snap(cy - P*3), fl = anima ? Math.floor(clock*9 + j*5) % 3 : 0, tr2 = anima ? Math.sin(clock*13 + j)*.08 : 0;
      ctx.fillStyle = "#8a8178"; ctx.fillRect(x - P, y + P, P*3, P); ctx.fillStyle = "#6b4424"; ctx.fillRect(x, y, P, P*7);
      ctx.fillStyle = "#d94a3a"; ctx.fillRect(x - P, y - P*2, P*3, P*2); ctx.fillStyle = "#ffb020"; ctx.fillRect(x - (fl === 1 ? P : 0), y - P*3, P*2, P*2);
      ctx.fillStyle = "#fff0b0"; ctx.fillRect(x + (fl === 2 ? P : 0), y - P*4 - (fl === 0 ? P : 0), P, P);
      ctx.globalCompositeOperation = "lighter"; const R = P*26*(1 + tr2), g3 = ctx.createRadialGradient(x, y - P*2, 0, x, y - P*2, R);
      g3.addColorStop(0, "rgba(255,170,60,.32)"); g3.addColorStop(1, "rgba(255,170,60,0)"); ctx.fillStyle = g3; ctx.fillRect(x - R, y - P*2 - R, R*2, R*2); ctx.globalCompositeOperation = "source-over";
      if (anima) for (let k = 0; k < 3; k++) { const t = (clock*.9 + k/3 + j*.37) % 1; ctx.globalAlpha = 1 - t; ctx.fillStyle = "#ffb020"; ctx.fillRect(snap(x + Math.sin(t*9 + k)*P*2), snap(y - P*4 - t*P*16), Math.max(2, P >> 1), Math.max(2, P >> 1)); }
      ctx.globalAlpha = 1; });
    // pó flutuando no ar
    if (anima) { ctx.fillStyle = "#f5e9d6"; for (let i = 0; i < 18; i++) { const x = (h(i, 331)*W + Math.sin(clock*.4 + i)*30 + W) % W, y = ((h(i, 332)*H - clock*(6 + h(i, 333)*10)) % H + H) % H;
      ctx.globalAlpha = .12 + .2*Math.abs(Math.sin(clock*.8 + i)); ctx.fillRect(snap(x), snap(y), Math.max(2, P >> 1), Math.max(2, P >> 1)); } ctx.globalAlpha = 1; }
    ctx.restore();
  }

  /* ---------- saída dos painéis: um "fantasma" some no lugar (a lógica do jogo não espera nada) ---------- */
  const visto = new Map();
  const mo = new MutationObserver(lista => lista.forEach(m => { const e = m.target, some = e.classList.contains("hide");
    if (!some) { requestAnimationFrame(() => { if (!e.classList.contains("hide")) visto.set(e, e.getBoundingClientRect()); }); return; }
    const r = visto.get(e); visto.delete(e); if (!r || calmo() || V6.saindo || r.width < 40) return;
    const f = document.createElement("div"); f.className = "v6fantasma"; f.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; document.body.appendChild(f); setTimeout(() => f.remove(), 200); }));
  document.querySelectorAll(".panel").forEach(e => mo.observe(e, { attributes:true, attributeFilter:["class"] }));

  /* ---------- encaixe na tela ---------- */
  const esconde0 = escondePaineis;
  escondePaineis = function(){ esconde0(); PAINEIS.forEach(id => show(id, false)); tutOn = false; };
  const traduz0 = traduz;
  traduz = function(){ traduz0(); try { if (!$("v6loja").classList.contains("hide")) V6.abreLoja(); if (!$("v6conqP").classList.contains("hide")) V6.abreConq(); if (!$("v6tut").classList.contains("hide")) tutMostra(); V6.moedasUI(); } catch (e) {} };
  // botões novos: moedas ao lado do ☰, três entradas no menu, barra da camada no placar
  { const m = document.createElement("button"); m.id = "v6moedas"; m.type = "button"; m.className = "v6chip"; m.onclick = () => V6.abreLoja(); $("tools").appendChild(m);
    const novo = (id, chave, fn) => { const b = document.createElement("button"); b.id = id; b.type = "button"; b.className = "btn ghost"; b.dataset.t = chave; b.onclick = fn; $("bStats").before(b); };
    novo("v6bLoja", "v6Loja", () => V6.abreLoja()); novo("v6bConq", "v6Conq", () => V6.abreConq()); novo("v6bTut", "v6Tut", abreTut);
    const pr = document.createElement("i"); pr.id = "v6prog"; pr.innerHTML = '<u id="v6progU"></u>'; $("hDepth").after(pr); }
  $("v6lojaX").onclick = () => show("v6loja", false); $("v6conqX").onclick = () => show("v6conqP", false);
  $("v6abas").onclick = e => { const b = e.target.closest("[data-aba]"); if (b) { SOM.clique(); V6.abreLoja(+b.dataset.aba); } };
  $("v6itens").onclick = e => { const b = e.target.closest("[data-item]"); if (b) V6.clicaItem(b.dataset.item); };
  addEventListener("resize", () => { V6.veste(); if (!$("v6loja").classList.contains("hide")) V6.previa(); });
  V6.veste(); V6.pintaNaja(); traduz(); V6.moedasUI(); intro();
  setTimeout(() => { if (mode === "title") V6.avisaConq(V6.confereConq()); }, 3200);   // quem já jogava ganha na hora as conquistas que já tinha cumprido
})();
