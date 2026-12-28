/* ================= MASMORRA · SÓ CHEFÕES, COM MÃO DE PÔQUER (24/12/2026, pedido do quito) =================
   O que cada celular mostra e digita. A regra e os números: masmorra-poker.js. A cena: masmorra-cena.js. Os bichos: masmorra-chefe.js.
   Cada resposta certa vira uma carta da raridade dela: o melhor combo da mesa bate junto (multiplicado) e as outras batem sozinhas. A cada 2 chefões, o caça-níqueis.
   A versão com portas continua inteira no js/online-modos.js: pra voltar, troque MASM_VERSAO pra "portas" (no masmorra-poker.js) ou abra com ?masmorra=portas.
   Quem manda é o celular do líder: os outros seguem game.m (m.pk = esta versão). */
const mesaLigada = () => !!window.MASM_POKER && MASM_VERSAO === "chefes" && !!window.MASM_CHEFE && mesaBanco().length > 0;
// perguntas do banco geral que têm bastante resposta em TODAS as raridades (sem isso não dá pra montar as mãos raras). Fora: as muito específicas
let MESA_B = null;
const MESA_MIN = [4, 6, 6, 6, 4, 2], MESA_FORA = /^(ci|hi)_|^mu_(opera|punk)|^mx_(matematico|revolucao|sitio_arq)$/;
function mesaBanco(){
  if (!DESC.length) return [];   // as perguntas ainda não chegaram: não guarda a lista vazia
  if (!MESA_B) MESA_B = DESC.filter(d => { if (!d.fonte || d.h || d.fam !== "curada" || MESA_FORA.test(d.id)) return false; const n = NIV.map(k => (d.fonte[k] || []).length);
    return n.reduce((s, x) => s + x, 0) >= 60 && n[0] + n[1] >= 14 && n.every((x, i) => x >= MESA_MIN[i]); });
  return CFG.lang === "pt" ? MESA_B : MESA_B.filter(d => d.en);
}
const mesaPergunta = id => { const Q = getQ(id.slice(1)); return Q ? (MASM_Q[id] = { ...Q, id, fechada:true }) : null; };   // # na frente = do banco geral; só vale o que está na lista
const mesaUm = L => L[Math.floor(Math.random() * L.length)];
function mesaSorteiaPergunta(usados, m){
  const us = new Set(usados || []), livre = L => { const x = L.filter(p => !us.has(p)); return x.length ? x : L; };
  if (m && m.bx === "krampus") { const N = masmPerguntasNatal().filter(p => CFG.lang === "pt" || p.en).map(p => p.id); if (N.length) return mesaUm(livre(N)); }
  const B = livre(mesaBanco().map(d => "#" + d.id)); let id = mesaUm(B);
  if (m && ["golem", "iara"].includes(m.bx)) for (let i = 0; i < 12 && mesaMesmaLetra(id); i++) id = mesaUm(B);   // "Com a letra C..." estragaria o poder deles, que depende da primeira letra
  return id;
}
function mesaMesmaLetra(id){ const Q = masmPergunta(id), c = {}; if (!Q) return false; const L = Q.lista.map(a => normKey(aTxt(a))[0]); L.forEach(x => { c[x] = (c[x] | 0) + 1; }); return Math.max(...Object.values(c)) > L.length * .6; }
function mesaSorteiaChefe(usados){   // sem repetir na partida; no evento de Natal o Krampus entra, com pergunta de Natal
  const us = usados || []; if (window.NATAL && NATAL.on && !us.includes("@krampus") && masmPerguntasNatal().length && Math.random() < KRAMPUS_CHANCE) return { bx:"krampus", id:mesaSorteiaPergunta(us, { bx:"krampus" }) };
  const L = MASM_CHEFE.LISTA.map(c => c.id), ultimo = us.filter(x => String(x)[0] === "@").pop(), livres = L.filter(x => !us.includes("@" + x)); return { bx:mesaUm(livres.length ? livres : L.filter(x => "@" + x !== ultimo)) };
}
const mesaCota = () => MASM_POKER.cotaDe(RACE.m, ON.uid);
const mesaTxt = d => String(d).replace(".", CFG.lang === "pt" ? "," : ".");
/* O PODER do chefão desta luta (a regra: PODER, no masmorra-poker.js). [nome, o que faz]; {r} = a raridade da rodada, {n} = o mínimo de cartas, {p} = a pista da rodada (letra ou tamanho), {d} = quem ele encara.
   Um texto muda conforme a luta (poderCaso): <id>So = sozinho, <id>Eu = é comigo, <id>B = o outro momento dele (acordado, lua, casa de frente, tesouro perdido). m.po vazio (líder com a versão velha) = sem poder */
const PODER_TXT = {
  pt: { medusa:["OLHAR DE PEDRA", "a carta mais forte da mesa vira pedra e não bate"], minotauro:["DUELO", "ele encara <b>{d}</b>: as cartas dessa pessoa batem em dobro"], minotauroEu:["DUELO", "ele encara <b>você</b>: as suas cartas batem em dobro"], minotauroSo:["ARMADURA", "carta fora do combo só tira metade"],
    ness:["MARÉ SUBINDO", "carta jogada nos primeiros {s} segundos bate em dobro"], krampus:["SACO DE CARVÃO", "quem só jogar COMUM perde 1 ❤"],
    ciclope:["OLHO FRACO", "a carta mais forte da mesa bate em dobro"], centimano:["CEM BRAÇOS", "com menos de {n} cartas na mesa, o golpe cai pela metade"], kitsune:["ILUSÃO", "a raridade das cartas fica escondida até o golpe"], kappa:["PRATO D'ÁGUA", "se alguém jogar {r}, o golpe dobra"],
    hidra:["UMA CABEÇA POR VEZ", "cada golpe tira no máximo um terço da vida dela"], cerbero:["SONECA", "nesta rodada ele dorme e não ataca. Na próxima, morde todo mundo"], cerberoB:["ACORDOU!", "nesta rodada ele morde todo mundo. Na próxima, dorme de novo"], cerberoSo:["SONECA", "nesta rodada ele dorme e não ataca. Na próxima, morde"], cerberoSoB:["ACORDOU!", "nesta rodada ele morde. Na próxima, dorme de novo"],
    tengu:["VENTANIA", "jogue da mais fraca pra mais forte: carta mais fraca que a sua anterior sai voando"], mapinguari:["COURO GROSSO", "carta COMUM não machuca"],
    pegrande:["PEGADA GIGANTE", "resposta com <b>{p} letras ou mais</b> bate em dobro. Menor que isso, metade"], chupacabra:["SEDE", "bebe a carta mais fraca de cada um e ganha vida"], mula:["PERGUNTA EM CHAMAS", "a pergunta queima em 9 segundos: decore!"], boitata:["OLHAR DE FOGO", "você digita sem ver as letras"],
    cuca:["FEITIÇO TROCADO", "COMUM bate mais forte e ULTRA bate mais fraco"], corposeco:["LETRA SECA", "a letra <b class=\"mLetra\">{p}</b> secou: resposta que tem essa letra não bate"], esfinge:["ENIGMA", "a pergunta chega em símbolos e vai se revelando aos poucos"],
    quimera:["TRÊS CABEÇAS", "3 raridades diferentes na mesa: golpe 50% mais forte. Uma só: metade"], kraken:["AGARRÃO", "quem ele acertar joga com menos cartas na rodada seguinte"], fenix:["RENASCE DAS CINZAS", "volta à vida até 2 vezes, a não ser que o golpe final tenha uma TRINCA ou mais"],
    golem:["PALAVRA MÁGICA", "resposta que começa com <b class=\"mLetra\">{p}</b> bate o triplo"], wendigo:["FOME", "repetir o combo da rodada anterior{c} corta o golpe pela metade"], manticora:["FERRÕES", "quem ela acerta continua na mira na rodada seguinte"], manticoraSo:["FERRÕES", "o golpe dela devolve vida pra ela"],
    anubis:["BALANÇA", "número PAR de cartas na mesa: golpe 50% mais forte. ÍMPAR: metade"], fafnir:["TESOURO", "derrubem em até {t} rodadas e cada um leva um item"], fafnirSo:["TESOURO", "derrube em até {t} rodadas e leve um item"], fafnirB:["TESOURO", "demorou: ele já escondeu o tesouro"], fafnirSoB:["TESOURO", "demorou: ele já escondeu o tesouro"],
    iara:["CANTO EM CORO", "resposta repetida por outra pessoa bate o triplo: cantem juntos!"], iaraSo:["ECO", "resposta que começa com a mesma letra da sua anterior bate em dobro"], curupira:["PISTA FALSA", "cada resposta errada te faz perder {a} segundos na mata"],
    quetzal:["SOL E LUA", "rodada de sol: o combo bate 50% mais forte. Na próxima é lua"], quetzalB:["SOL E LUA", "rodada de lua: carta fora do combo bate o triplo. Na próxima é sol"], babayaga:["CASA DE COSTAS", "o golpe cai pela metade até alguém jogar ÉPICA ou melhor: aí a casa vira de frente"], babayagaB:["CASA DE FRENTE", "ela virou: o golpe bate 50% mais forte até o fim da luta"] },
  en: { medusa:["STONE GAZE", "the strongest card on the table turns to stone and won't hit"], minotauro:["DUEL", "it's staring at <b>{d}</b>: that player's cards hit twice as hard"], minotauroEu:["DUEL", "it's staring at <b>you</b>: your cards hit twice as hard"], minotauroSo:["ARMOR", "cards outside the combo deal half"],
    ness:["RISING TIDE", "cards played in the first {s} seconds hit twice as hard"], krampus:["SACK OF COAL", "play only COMMON cards and lose 1 ❤"],
    ciclope:["WEAK EYE", "the strongest card on the table hits twice as hard"], centimano:["HUNDRED ARMS", "with fewer than {n} cards on the table, the hit is halved"], kitsune:["ILLUSION", "card rarities stay hidden until the hit"], kappa:["WATER DISH", "if anyone plays {r}, the hit doubles"],
    hidra:["ONE HEAD AT A TIME", "each hit takes at most a third of its health"], cerbero:["NAP TIME", "it sleeps this round and won't attack. Next round it bites everyone"], cerberoB:["IT WOKE UP!", "it bites everyone this round. Next round it sleeps again"], cerberoSo:["NAP TIME", "it sleeps this round and won't attack. Next round it bites"], cerberoSoB:["IT WOKE UP!", "it bites this round. Next round it sleeps again"],
    tengu:["GALE", "play from weakest to strongest: a card weaker than your last one blows away"], mapinguari:["THICK HIDE", "COMMON cards don't hurt it"],
    pegrande:["GIANT FOOTPRINT", "answers with <b>{p} letters or more</b> hit twice as hard. Shorter ones, half"], chupacabra:["THIRST", "drinks everyone's weakest card and heals"], mula:["BURNING QUESTION", "the question burns away in 9 seconds: memorize it!"], boitata:["FIRE GAZE", "you type without seeing the letters"],
    cuca:["SWAPPED SPELL", "COMMON hits hardest and ULTRA hits weakest"], corposeco:["DRIED LETTER", "the letter <b class=\"mLetra\">{p}</b> dried up: answers containing it won't hit"], esfinge:["RIDDLE", "the question arrives in symbols and slowly reveals itself"],
    quimera:["THREE HEADS", "3 different rarities on the table: 50% stronger hit. Only one: half"], kraken:["GRAB", "whoever it hits plays fewer cards next round"], fenix:["RISES FROM THE ASHES", "comes back up to 2 times, unless the final hit has THREE OF A KIND or better"],
    golem:["MAGIC WORD", "answers starting with <b class=\"mLetra\">{p}</b> hit three times as hard"], wendigo:["HUNGER", "repeating last round's combo{c} halves the hit"], manticora:["STINGERS", "whoever it hits stays targeted next round"], manticoraSo:["STINGERS", "its hits give it health back"],
    anubis:["SCALES", "EVEN number of cards on the table: 50% stronger hit. ODD: half"], fafnir:["TREASURE", "beat it within {t} rounds and everyone gets an item"], fafnirSo:["TREASURE", "beat it within {t} rounds and get an item"], fafnirB:["TREASURE", "too slow: it already hid the treasure"], fafnirSoB:["TREASURE", "too slow: it already hid the treasure"],
    iara:["CHOIR", "an answer repeated by another player hits three times as hard: sing together!"], iaraSo:["ECHO", "answers starting with the same letter as your last one hit twice as hard"], curupira:["FALSE TRAIL", "every wrong answer costs you {a} seconds in the woods"],
    quetzal:["SUN AND MOON", "sun round: the combo hits 50% harder. Next one is moon"], quetzalB:["SUN AND MOON", "moon round: cards outside the combo hit three times as hard. Next one is sun"], babayaga:["HOUSE TURNED AWAY", "your hit is halved until someone plays EPIC or better: then the house turns around"], babayagaB:["HOUSE FACING YOU", "it turned around: 50% stronger hits until the end of the fight"] } };
// o que o poder dele fez com o golpe, quando não é o texto comum (mDobrou e mMetade)
const PODER_FEZ = { pt:{ quimera:["só uma raridade: golpe pela metade", "três raridades: golpe 50% mais forte!"], wendigo:["combo repetido: golpe pela metade"], fenix:"renasceu das cinzas!", anubis:["número ímpar de cartas: golpe pela metade", "número par de cartas: golpe 50% mais forte!"], babayaga:["casa de costas: golpe pela metade", "casa de frente: golpe 50% mais forte!"] },
  en:{ quimera:["only one rarity: half damage", "three rarities: 50% stronger hit!"], wendigo:["repeated combo: half damage"], fenix:"it rose from the ashes!", anubis:["odd number of cards: half damage", "even number of cards: 50% stronger hit!"], babayaga:["house turned away: half damage", "house facing you: 50% stronger hit!"] } };
const mesaFez = (m, i, senao) => { const X = (PODER_FEZ[CFG.lang] || PODER_FEZ.en)[m.po]; return X ? (Array.isArray(X) ? X[i] : X) || tr(senao) : tr(senao); };
const MULA_MS = 9000;   // quanto a pergunta fica na tela, na Mula
// na Esfinge: em quanto tempo a pergunta termina de se revelar. Cada letra tem a sua hora, a mesma em todos os celulares; espaço e pontuação aparecem desde o começo
const ENIGMA_MS = 8000, enigmaMs = () => Math.min(ENIGMA_MS, MASM_POKER.lutaMs(RACE.m) * .35), enigmaTxt = (q, passou) => [...q].map((c, i) => /[\p{L}\p{N}]/u.test(c) && (i * 0.618034 + q.length * 0.37) % 1 > passou / enigmaMs() ? "◆▲●■◈▼"[(i * 7 + q.length) % 6] : c).join("");
// em que momento do poder a luta está. g = as cartas na mesa
const poderCaso = (m, g) => m.po === "minotauro" && m.du === ON.uid && !m.so ? "Eu" : (m.po === "cerbero" && !MASM_POKER.dorme(m)) || (m.po === "quetzal" && m.rd % 2 === 0) || (m.po === "fafnir" && m.rd > MASM_POKER.poder(m).tesouro) || (m.po === "babayaga" && (m.vi || Object.values(g || {}).some(x => x[0] > 1))) ? "B" : "";
const mesaPoder = (m, g) => { const T = PODER_TXT[CFG.lang] || PODER_TXT.en, c = m && m.po ? poderCaso(m, g) : "", X = m && m.po && ((m.so && T[m.po + "So" + c]) || T[m.po + c] || T[m.po]), pl = (ON && ON.room && ON.room.players) || {}; return X ? [X[0], X[1].replace("{r}", () => `<b style="color:${masmCor(m.px)}">${L10("tiers")[m.px] || "?"}</b>`).replace("{n}", m.mi).replace("{s}", MASM_POKER.RAPIDO).replace("{a}", MASM_POKER.ASSOBIO).replace("{t}", MASM_POKER.poder(m).tesouro).replace("{p}", () => esc(String(m.pi || "?").toUpperCase())).replace("{d}", () => esc((pl[m.du] || {}).name || "?")).replace("{c}", () => m.ul > 0 ? ` (<b>${mesaNome(m.ul)}</b>)` : "")] : null; };
const mesaTela = q => MASM_POKER.poder(RACE && RACE.m).tela === q;   // "raridade" (Kitsune), "pergunta" (Mula), "digita" (Boitatá), "enigma" (Esfinge) ou "erro" (Curupira)
const mesaRar = t => mesaTela("raridade") ? "???" : L10("tiers")[t], mesaRarCor = t => mesaTela("raridade") ? "#9ab4c8" : masmCor(t);
const mesaNome = i => tr("mMao_" + MASM_POKER.MAOS[i].id);
const mesaSom = (m, momento) => { if (SOM_CHEFE.toca(m.bx, momento)) return; if (momento === "bate") SOM.bote(); else if (momento !== "cai") SOM.urro(momento === "entra" ? .85 : 0); };   // o som é de cada um (js/masmorra-sons.js); sem som próprio, o urro de sempre
function mesaSegue(g, r){
  const m = RACE.m = g.m, chegando = ["res", "rol", "sorte", "sala", "saiu", "desce"].includes(m.f); if (chegando && RACE.andar !== m.a) return;   // cheguei no fim da luta: espero o próximo chefão
  if (m.a !== RACE.andar) { masmAndar(g, r); RACE.mesa = { rd:0, g:{}, ditas:{}, bati:false, mao:0 }; document.body.classList.add("masmLuta", "masmMesa");
    mesaSom(m, REDUZ ? "grito" : "entra"); vib([60, 690, 260]); }
  const M = RACE.mesa;
  if (m.f === "luta") { if (M.rd !== m.rd) mesaRodada(m); return mesaCartas(g, r); }
  if (m.f === "mao") { if (M.mao !== m.rd) mesaMostra(g, r); return; }
  if (RACE.fase === "luta") { mesaFecha(); masmLutaRes(g, r); }
  if (m.f === "rol" || m.f === "sorte") return mesaRoleta(g, r);
  if (m.f === "sala" || m.f === "saiu") return mesaSala(g, r);
  mesaSaiRoleta(); mesaSaiSala();
  if (m.f === "desce" && RACE.fase === "res") masmDesce();
}
function mesaRodada(m){   // rodada nova: outra pergunta, mesa vazia
  const M = RACE.mesa, Q = masmPergunta((m.q || [])[0]); Object.assign(M, { rd:m.rd, g:{}, ditas:{}, ult:null }); RACE.fase = "luta"; $("mMao").classList.add("hide"); if (!Q) return;
  RACE.h = { a:m.a, rd:m.rd, l:{}, m:{} }; RACE.i++; qi = RACE.i; curQ = Q; lines = null; chip = null;
  $("qTag").textContent = etiqueta(Q); $("qText").textContent = qTxt(Q); nota(Q); show("cdown", false);
  const fim = Math.min(m.t - MASM_POKER.MARGEM_MS, RACE.fimTotal), resta = (fim - FB.now()) / 1000; RACE.fim = fim; RACE.tot = MASM_POKER.lutaMs(m) / 1000;
  ask(Math.max(.1, resta)); $("ans").placeholder = tr("mCarta"); $("qLabel").textContent = masmTopo(); show("qp", true); show("bSkip", false); $("bar").classList.remove("pula");
  mesaPoderDiz(m, m.g); $("mDica").textContent = mesaDica(m, Q); $("mPoder").classList.toggle("novo", m.rd === 1); document.body.classList.toggle("masmCego", mesaTela("digita"));
  $("qText").classList.remove("queimou"); if (mesaTela("pergunta")) setTimeout(() => { if (RACE && RACE.mesa === M && M.rd === m.rd && RACE.m.a === m.a && RACE.m.f === "luta") { $("qText").textContent = tr("mQueimou"); $("qText").classList.add("queimou"); mesaTopo(); } }, Math.max(0, fim - FB.now() - MASM_POKER.lutaMs(m) + MULA_MS));
  if (mesaTela("enigma")) { const q = qTxt(Q), anda = () => { if (!RACE || RACE.mesa !== M || M.rd !== m.rd || RACE.m.a !== m.a || RACE.m.f !== "luta") return; const passou = FB.now() - fim + MASM_POKER.lutaMs(m); $("qText").textContent = enigmaTxt(q, passou); if (passou < enigmaMs()) setTimeout(anda, 250); else mesaTopo(); }; anda(); }
  if ((m.al || []).includes(ON.uid)) vib([40, 60, 40]);
  masmDiz((m.ag || {})[ON.uid] === m.rd ? tr("mAgarrado", { n:mesaCota() }) : !ON.solo && m.rd >= MASM_POKER.furiaDe(m) ? tr(MASM_POKER.nivel(m, "corrente") ? "mFuria2" : "mFuria") : m.pc && m.rd === 1 ? tr("mPacto", { v:Math.round(MASM_POKER.PACTO * 100) }) : m.br && m.rd === 1 ? tr(ON.solo ? "mFamaSo" : "mFama", { v:Math.round(MASM_POKER.FAMA * m.br * 100) }) : tr(Object.keys((ON.room || {}).players || {}).length < 2 ? "mMesaSo" : "mMesaDica", { n:mesaCota() }));
  MASM_CENA.chefeRodada(m.t - m.t0); MASM_CENA.chefeGelo(MASM_POKER.frio(m)); MASM_CENA.chefeSinal(mesaSinal(m)); if (m.du && !m.so) setTimeout(() => { if (RACE && RACE.mesa === M && M.rd === m.rd && RACE.m.a === m.a) MASM_CENA.chefeDiz(m.du, tr("mDuelo"), "#ffd257"); }, REDUZ || m.rd > 1 ? 300 : 1300); const boom = m.rd === 1 && m.bo; MASM_CENA.chefeVida(boom ? m.hp : m.hv); mesaDesenha(); mesaTopo();
  // a BOMBA da roleta: ele chega inteiro e ela estoura logo que a luta começa
  if (boom) setTimeout(() => { if (!RACE || RACE.mesa !== M || M.rd !== 1 || RACE.m.a !== m.a) return; MASM_CENA.chefeGolpe(ON.uid, m.bo, tr("mBum"), "#ff9a3a"); masmDiz(tr("mBomba", { v:Math.round(m.bo / m.hp * 100) })); setTimeout(() => { if (RACE && RACE.mesa === M && M.rd === 1) { MASM_CENA.chefeVida(m.hv); SOM.bote(); vib([80, 40, 160]); } }, 380); }, REDUZ ? 100 : 1500);
}
// a LUPA da roleta: a primeira letra e o tamanho de uma resposta boa desta pergunta (RARA ou ÉPICA, se tiver)
function mesaDica(m, Q){
  if (!MASM_POKER.item(m, ON.uid, "lupa")) return ""; const boas = Q.lista.filter(a => a.tier === 1 || a.tier === 2), L = boas.length ? boas : Q.lista, a = L[(m.a * 31 + m.rd * 17) % L.length]; if (!a) return "";
  const t = aTxt(a), p = t.trim().split(/\s+/).length; return tr(p > 1 ? "mDicaP" : "mDica", { l:[...t][0].toUpperCase(), n:[...t].length, p });
}
const mesaPoderDiz = (m, g) => { const po = mesaPoder(m, g), h = po ? `<b>${po[0]}</b> ${po[1]}` : m.am ? `<b>${tr("mIt_amuleto")}</b> ${tr("mSemPoder")}` : "", e = $("mPoder"); if (e.dataset.h !== h) { e.dataset.h = h; e.innerHTML = h; }
  if (m.po === "babayaga" && poderCaso(m, g) === "B") MASM_CENA.chefeSinal(null); };   // a casa vira de frente na hora em que alguém joga a ÉPICA
// o que a cena desenha no chefão por causa do poder: ele dormindo (Cérbero), a letra na testa (Golem), o sol ou a lua (Quetzalcóatl) e quantas cabeças faltam (Hidra)
const mesaSinal = m => m.po === "cerbero" ? (MASM_POKER.dorme(m) ? { k:"sono" } : null) : m.po === "golem" ? (m.pi ? { k:"letra", v:String(m.pi).toUpperCase() } : null) : m.po === "quetzal" ? { k:m.rd % 2 ? "sol" : "lua" } : m.po === "hidra" ? { k:"tercos" } : m.po === "babayaga" && !m.vi ? { k:"costas" } : null;
/* A PISTA (28/12): a letra ou o tamanho que vale na rodada, tirado da própria lista da pergunta (só das raridades que o povo lembra), pra nunca sair uma letra sem resposta. Quem sorteia é o líder; vai em m.pi */
function mesaPista(id, marca){
  const Q = masmPergunta(id); if (!Q || !["longa", "inicial", "semletra"].includes(marca)) return 0; const L = Q.lista.filter(a => a.tier < 3).map(a => normKey(aTxt(a))).filter(Boolean); if (!L.length) return 0;
  if (marca === "longa") return Math.max(5, Math.min(14, L.map(s => s.length).sort((a, b) => a - b)[L.length >> 1]));
  const [de, ate] = marca === "inicial" ? [.05, .2] : [.25, .5], F = [..."abcdefghijklmnopqrstuvwxyz"].map(c => ({ c, f:L.filter(s => marca === "inicial" ? s[0] === c : s.includes(c)).length / L.length })), boas = F.filter(x => x.f >= de && x.f <= ate);
  return (boas.length ? mesaUm(boas) : F.sort((a, b) => Math.abs(a.f - ate) - Math.abs(b.f - ate))[0]).c;
}
// resposta errada no Curupira: o relógio de quem errou corre mais
function mesaErrou(){ if (!mesaTela("erro") || !isFinite(RACE.fim)) return ""; RACE.fim -= MASM_POKER.ASSOBIO * 1000; mesaSom(RACE.m, "grito"); return " · " + tr("mPerdido", { n:MASM_POKER.ASSOBIO }); }
function mesaCartas(g, r){   // junta as cartas de todo mundo; cada resposta aparece no balão de quem deu
  const m = g.m, M = RACE.mesa, lv = r.live || {}, antes = JSON.stringify(M.g); Object.assign(M.g, m.g || {});
  g.order.forEach(u => { const c = u === ON.uid ? { h:RACE.h } : oViva(lv, u, "c", g), h = c && c.h; if (!h || h.a !== m.a || h.rd !== m.rd) return;
    Object.entries(h.l || {}).forEach(([k, t0]) => { const t = MASM_POKER.sobe(m, u, t0, k), x = M.g[k]; if (!x) M.g[k] = [t, u, 0, (h.m || {})[k] | 0]; else if (!MASM_POKER.deu(x, u)) M.g[k] = [x[0], x[1], [...(x[2] || []), u], x[3] | 0]; if (u === ON.uid || M.ditas[u + k]) return; M.ditas[u + k] = 1; const a = curQ.lista[+k.slice(1)]; if (a) MASM_CENA.chefeDiz(u, aTxt(a), mesaRarCor(t)); }); });
  if (JSON.stringify(M.g) !== antes) mesaDesenha();
}
function mesaJoga(a){
  const m = RACE.m, M = RACE.mesa, k = "k" + a.i, T = TIERS[a.tier], ca = MASM_POKER.sobe(m, ON.uid, a.tier, k), n = Object.keys(RACE.h.l).length, max = mesaCota(), P = MASM_POKER.poder(m), ja = M.g[k];
  if (m.f !== "luta" || m.rd !== M.rd || n >= max) return;
  if (ja && (!P.coro || MASM_POKER.deu(ja, ON.uid))) return erroResp(tr("mJaDisse", { name:aTxt(a) }));   // na Iara, repetir a resposta de outra pessoa é justamente o que bate mais
  const c = { s:normKey(aTxt(a)), t:ca, ult:M.ult, seg:(FB.now() - m.t + MASM_POKER.MARGEM_MS + MASM_POKER.lutaMs(m)) / 1000 }, bits = MASM_POKER.bitsDe(m, c), marca = P.marca && (bits & 1 || P.x[1] < 1) ? tr(`mMarca_${P.marca}${bits & 1 ? "" : "0"}`) : ja ? tr("mMarca_coro") : ""; M.ult = c;
  M.g[k] = ja ? [ja[0], ja[1], [...(ja[2] || []), ON.uid], ja[3] | 0] : [ca, ON.uid, 0, bits]; RACE.h.l[k] = a.tier; if (bits) RACE.h.m[k] = bits; M.bati = true; score += T.pts; log.push({ id:curQ.id, k:a.chaves[0], n:a.nome, ne:a.en || null, t:a.tier, x:1 });
  EST.tiers[a.tier] = (EST.tiers[a.tier] || 0) + 1; grava(KEY.est, EST); SOM.pousa(mesaTela("raridade") ? 0 : a.tier); vib(25); corridaPublica(); MASM_CENA.chefeDiz(ON.uid, aTxt(a), mesaRarCor(ca)); mesaDesenha(); mesaTopo();
  if (n + 1 >= max) { mode = "raceMsg"; RACE.fim = Infinity; show("bar", false); $("ans").blur(); $("cdown").innerHTML = `${esc(aTxt(a))} · <b>${mesaRar(ca)}</b> · ${marca ? marca + " · " : ""}${tr(ON.solo ? "mSoFechou" : "mEsperando")}`; return show("cdown", true); }
  masmDiz(`${esc(aTxt(a))} · ${mesaRar(ca)} · ${mesaTela("raridade") ? "" : marca ? marca + " · " : `+${T.pts} ${tr("pts")} · `}${tr(max - n - 1 === 1 ? "mFalta1" : "mFaltaN", { n:max - n - 1 })}`); masmLimpaResp();
}
function mesaTempo(){   // o meu tempo acabou: a resposta que ficou escrita sem enviar ainda vale, e o líder fica sabendo que eu já joguei tudo (h.z)
  const v = $("ans").value, a = normKey(v) && acha(v, curQ); if (a && !usada(curQ.id, a) && !(("k" + a.i) in RACE.mesa.g)) { marcaUsada(curQ.id, a); mesaJoga(a); }
  RACE.h.z = 1; corridaPublica(); RACE.fim = Infinity; mode = "raceMsg"; show("bar", false); $("ans").blur(); $("cdown").innerHTML = tr("mFechaMao"); show("cdown", true); }
// a carta: a cor é a raridade
const mesaCarta = (t, dentro, extra, nula, boa) => `<div class="mCarta t${t}${dentro ? "" : " fora"}${nula ? " nula" : ""}${boa ? " boa" : ""}" style="--c:${masmCor(t)}">${extra || `<b>${L10("tiers")[t]}</b>`}</div>`;
function mesaDesenha(){   // a mesa, dentro da caixa da pergunta: o combo de agora na frente, as que batem sozinhas depois
  const M = RACE.mesa, m = RACE.m, h = MASM_POKER.bate(m, M.g), fo = h ? h.fo : [], ve = !mesaTela("raridade"), L = h ? (ve ? h.c.concat(h.s, fo) : Object.keys(M.g)) : [], tem = k => MASM_POKER.item(m, ON.uid, k), P = MASM_POKER.poder(m), boa = k => (P.marca && P.x[0] > 1 && MASM_POKER.tem(M.g[k], 1)) || (P.duelo && m.du && MASM_POKER.deu(M.g[k], m.du)) || (P.coro && (M.g[k][2] || []).length > 0); mesaPoderDiz(m, M.g);
  $("mMesa").innerHTML = `<div class="mFila${L.length > 5 ? " cheia" : ""}">${L.slice(0, 12).map(k => !ve ? `<div class="mCarta" style="--c:#9ab4c8"><b>?</b></div>` : mesaCarta(M.g[k][0], h.c.includes(k) || !h.i, "", fo.includes(k), boa(k))).join("")}${`<div class="mCarta vazia"></div>`.repeat(Math.max(0, 5 - L.length))}</div>
    <div class="mConta">${h && !ve ? tr("mIlusao") : h ? `${h.i ? `<b>${mesaNome(h.i)} ×${mesaTxt(h.x)}</b> · ` : ""}${tr("mDano", { n:fmtL(h.d) })}` : tr("mMesaVazia")}${MASM_POKER.ITENS.filter(tem).map(k => `<span class="mIt" title="${tr("mIt_" + k)}: ${mesaEfeito(k, tem(k))}"><img src="${mesaIcone(k)}" alt="${tr("mIt_" + k)}">${tem(k) > 1 ? `<i>${tem(k)}</i>` : ""}</span>`).join("")}</div>`;
  mesaMira();
}
// A MIRA: em quem o chefão vai bater nesta rodada, e a carta que segura o golpe (a regra: mira e defesa, no masmorra-poker.js). Na cena, a marca fica em volta da toupeira
function mesaMira(){
  const m = RACE.m, M = RACE.mesa, eu = ON.uid, pl = (ON.room || {}).players || {}, al = (m.al || []).filter(u => pl[u] && MASM_POKER.vivo(m, u)), ve = !mesaTela("raridade"), ok = u => ve && MASM_POKER.segurou(m, M.g, u), e = $("mMira");
  MASM_CENA.chefeMira(al.map(u => ({ u, ok:ok(u) }))); const frio = MASM_POKER.frio(m); e.classList.toggle("frio", frio); if (frio) { e.innerHTML = `<b>${tr("mGelado")}</b> ${tr("mGelado2")}`; return; } if (!al.length) { e.innerHTML = MASM_POKER.dorme(m) ? `<b>${tr("mDorme")}</b> ${tr("mDorme2")}` : ""; return; }
  const t = MASM_POKER.defesa(m), rar = `<b style="color:${masmCor(t)}">${L10("tiers")[t]}</b>`, meu = al.includes(eu);
  const todos = al.length > 1 && m.rd >= MASM_POKER.furiaDe(m) && !MASM_POKER.nivel(m, "corrente");   // enfurecido, ele mira em todo mundo
  e.innerHTML = meu ? (ok(eu) ? `<b>${tr("mMiraOk")}</b> ${tr("mMiraOk2")}` : `<b>${tr("mMiraEu")}</b> ${tr("mMiraEu2", { r:rar })}`) : `<b>${tr("mMiraOutro")}</b> ${tr(todos ? "mMiraTodos" : al.length > 1 ? "mMiraEles" : "mMiraEle", { n:al.map(u => esc((pl[u] || {}).name || "?")).join(", ").replace(/, ([^,]*)$/, ` ${tr("mE")} $1`), r:rar })}`;
  e.classList.toggle("meu", meu); e.classList.toggle("ok", meu && ok(eu));
}
// no computador (tela larga) a pergunta e as cartas ficam na esquerda, a barra de vida sobe, e o chefão usa a altura quase toda (24/12, pedido dele)
const mesaTopo = () => { if (RACE && RACE.mesa) { const lado = MASM_CENA.ladoLivre(); document.body.classList.toggle("masmLado", lado); if (lado) return MASM_CENA.chefeTopo(1); const e = $("mMao").classList.contains("hide") ? $("qp") : $("mMao"); if (!e.classList.contains("hide")) MASM_CENA.chefeTopo(e.offsetTop + e.offsetHeight); } };
addEventListener("resize", mesaTopo);
function mesaFecha(){ const e = $("mMao"); if (e) e.classList.add("hide"); document.body.classList.remove("masmMesa", "masmLado", "masmCego"); $("qText").classList.remove("queimou"); }
const mesaNomes = L => L.length > 4 ? `${L.slice(0, 3).join(", ")} +${L.length - 3}` : L.join(", ").replace(/, ([^,]*)$/, ` ${tr("mE")} $1`);
function mesaMostra(g, r){   // a mão da mesa: cartas, nome da mão, conta, e a pancada no chefão
  const m = g.m, M = RACE.mesa, h = m.h || { i:-1 }, eu = ON.uid, pl = r.players || {}, cs = h.c || [], Q = masmPergunta((m.q || [])[0]), a = m.a, rd = m.rd, vale = f => () => { try { if (RACE && RACE.andar === a && RACE.mesa && RACE.mesa.mao === rd && RACE.m.a === a && RACE.m.rd === rd && RACE.m.f !== "luta" && RACE.fase === "luta") f(); } catch (e) { console.error("[masmorra]", e); } };
  M.mao = rd; M.rd = rd; RACE.fase = "luta"; RACE.fim = Infinity; if (mode !== "raceFantasma") mode = "raceMsg"; ["bar", "qp", "cdown"].forEach(id => show(id, false)); $("ans").blur();
  const nome = u => u === "@" ? "★" : esc(u === eu ? tr("mVc") : (pl[u] || {}).name || "?"), txt = k => { if (k === "kj") return tr("mIt_coringa"); const x = Q && Q.lista[+k.slice(1)]; return x ? esc(aTxt(x)) : ""; }, X = h.i >= 0 ? MASM_POKER.MAOS[h.i] : null, so = h.s || [], fo = h.fo || [], mu = h.mu || 1, B = MASM_POKER.bate(m, m.g || {}) || { dn:{} }, val = k => (B.dn[k] || 0) * mu;
  // em cima, as cartas do combo (sem combo: as 5 mais fortes); embaixo, os ataques individuais, cada um com o seu dano
  const cima = h.i > 0 ? cs : so.slice(0, 5), baixo = h.i > 0 ? so : so.slice(5), dano = {}; let resto = Math.round((h.dc || 0) * mu); cs.forEach((k, i) => { const d = i === cs.length - 1 ? resto : Math.round(h.dc * val(k) / h.b); resto -= d; dano[k] = d; }); so.forEach(k => dano[k] = Math.round(val(k)));
  const conta = [h.i > 0 ? `${h.b} × ${mesaTxt(h.x || X.x)}` : "", h.i > 0 && so.length ? tr("mSozinhas", { n:fmtL(h.di) }) : ""].filter(Boolean).join(" + "), po = mesaPoder(m, m.g), ra = h.ra || 1, ta = h.ta || 1, tb = h.tb || 1, pz = h.pz || 1, si = h.si || 1, mp = Math.round(mu / ra / ta / tb / pz / si * 100) / 100;   // mp = só o que o poder dele multiplicou (sem o raio, o tambor, a trombeta, o prisma e o sino)
  const fora = [h.ve ? tr("mVeneno", { n:fmtL(h.ve) }) : "", h.bu ? tr("mBume", { n:fmtL(h.bu) }) : "", h.dg ? tr("mDrag", { n:fmtL(h.dg) }) : "", h.cr ? tr("mCrono", { n:fmtL(h.cr) }) : ""].filter(Boolean).join(" + "), soma = [conta || fora ? (mu !== 1 ? `${conta && conta.includes(" + ") ? `(${conta})` : conta || fmtL(h.di)} × ${mesaTxt(Math.round(mu * 100) / 100)}` : conta || (fora ? fmtL(h.di) : "")) : mu !== 1 ? `${fmtL(h.di)} × ${mesaTxt(Math.round(mu * 100) / 100)}` : "", fora].filter(Boolean).join(" + ");
  // o que o poder dele fez nesta rodada
  const fez = !po ? "" : [fo.length ? `${tr("mNaoBateu")} ${fo.slice(0, 4).map(k => `<u>${txt(k)}</u>`).join(", ")}${fo.length > 4 ? ` +${fo.length - 4}` : ""}` : "", mp > 1 ? mesaFez(m, 1, "mDobrou") : mp < 1 ? mesaFez(m, 0, "mMetade") : "", h.cu ? tr("mCurou", { n:fmtL(h.cu) }) : "", h.re ? mesaFez(m, 0, "mLevantou") : "", h.te ? tr("mUmaCabeca") : ""].filter(Boolean).join(" · ");
  $("mMao").innerHTML = X ? `<div class="mFila">${cima.map((k, i) => { const [t, u] = m.g[k]; return mesaCarta(t, true, `<i>${L10("tiers")[t]}</i><b>${txt(k)}</b><small>${nome(u)}</small>`).replace("style=\"", `style="--i:${i};`); }).join("")}</div>
    ${baixo.length ? `<div class="mSolo${baixo.length > 4 ? " muitos" : ""}">${baixo.slice(0, 10).map(k => `<span style="--c:${masmCor(m.g[k][0])}"><u>${txt(k)}</u><b>−${dano[k]}</b></span>`).join("")}${baixo.length > 10 ? `<span>+${baixo.length - 10}</span>` : ""}</div>` : ""}
    <div class="mNomeMao f${h.i}">${mesaNome(h.i)}</div><div class="mConta">${soma ? soma + " = " : ""}<b>${tr("mDano", { n:fmtL(h.d) })}</b></div>` : `<div class="mNomeMao f0">${tr(ON.solo ? "mSoCalado" : "mNinguem")}</div>${fora ? `<div class="mConta">${fora}</div>` : ""}`;
  if (fez) $("mMao").insertAdjacentHTML("beforeend", `<div class="mFez"><b>${po[0]}</b> ${fez}</div>`);
  // o que os itens da roleta fizeram nesta rodada
  const usou = [ra > 1 ? `<b>${tr("mIt_raio")}</b> ${tr("mDobrou")}` : "", si > 1 ? `<b>${tr("mIt_sino")}</b> ${tr("mDobrou")}` : "", h.cm ? `<b>${tr("mIt_camaleao")}</b> ${tr("mCamaleao", { x:`<u>${txt(h.cm)}</u>` })}` : "", ...[["tambor", ta], ["trombeta", tb], ["prisma", pz]].map(([k, x]) => x > 1 ? `<b>${tr("mIt_" + k)}</b> ${tr("mTambor", { v:Math.round((x - 1) * 100) })}` : ""), h.ex ? `<b>${tr("mFoice")}</b>` : ""].filter(Boolean).join(" · "); if (usou) $("mMao").insertAdjacentHTML("beforeend", `<div class="mFez item">${usou}</div>`);
  $("mMao").classList.remove("hide"); mesaTopo();
  if (X) { SOM.pousa(Math.min(5, Math.max(0, h.i - 1))); if (cs.some(k => m.g[k][1] === eu) && X.pts) { score += X.pts; corridaPublica(); }
    const bate = REDUZ ? 400 : 1500, todas = cs.concat(so), passo = Math.min(110, 700 / todas.length); if (h.vi && m.po === "babayaga") setTimeout(vale(() => MASM_CENA.chefeSinal(null)), REDUZ ? 0 : bate - 700); todas.forEach((k, i) => setTimeout(vale(() => MASM_CENA.chefeGolpe(m.g[k][1] === "@" ? eu : m.g[k][1], dano[k], "", masmCor(m.g[k][0]))), bate + (REDUZ ? 0 : i * passo)));
    setTimeout(vale(() => { MASM_CENA.chefeVida(h.re ? 1 : m.hv + (h.es || 0)); (h.pr || []).forEach(u => MASM_CENA.chefeDiz(u, tr("mPresas"), "#ff7a8c")); if ((h.pr || []).includes(eu)) vidas = m.v[eu] ?? 0; vib(h.i >= 5 ? [40, 50, 120] : 40); }), bate + 380); if (m.hv <= 0 && window.MASM_ATO && !REDUZ) setTimeout(vale(() => MASM_CENA.chefeCai()), bate + 1700); if (m.hv <= 0) setTimeout(vale(() => mesaSom(m, "cai")), bate + 1700); if (h.re) setTimeout(vale(() => { MASM_CENA.chefeVolta(); mesaSom(m, REDUZ ? "grito" : "entra"); setTimeout(vale(() => MASM_CENA.chefeVida(m.hv)), REDUZ ? 0 : 700); }), bate + 1100); } else MASM_CENA.chefeVida(m.hv + (h.es || 0));
  // depois ele revida em quem estava na mira (h.at = levou, h.bl = a carta segurou) e, em grupo, em quem não jogou carta. O escudo (h.def) segura uma vez
  const antes = RACE.vAntes, feridos = m.inf ? [] : Object.keys(m.v || {}).filter(u => m.v[u] < (antes[u] ?? 0)); RACE.vAntes = { ...(m.v || {}) };
  const def = h.def || [], bl = h.bl || [], er = h.er || [], gu = h.gu || [], levou = [...new Set(feridos.concat(h.at || []))]; if (m.hv <= 0) MASM_CENA.chefeMira(null);
  if (levou.length || def.length || bl.length || er.length || gu.length) setTimeout(vale(() => { mesaSom(m, "ataca"); const chega = MASM_CENA.chefeAtaca(levou.map(u => ({ u })).concat(def.concat(bl, er, gu).map(u => ({ u, def:true }))));   // o golpe próprio do chefão viaja; o coração só some quando chega
   setTimeout(vale(() => { mesaSom(m, "bate"); MASM_CENA.chefeMira(null); levou.filter(u => !feridos.includes(u)).forEach(u => MASM_CENA.chefeDiz(u, tr("mLevou"), "#ff8a6a")); feridos.forEach(u => MASM_CENA.evento(u, "dano", { antes:antes[u], depois:m.v[u] }));
    def.forEach(u => MASM_CENA.chefeDiz(u, tr("mSegurou"), "#8ad4ff")); bl.forEach(u => MASM_CENA.chefeDiz(u, tr("mDefendeu"), "#8ad4ff")); er.forEach(u => MASM_CENA.chefeDiz(u, tr("mErrou"), "#c8b4ff")); gu.forEach(u => MASM_CENA.chefeDiz(u, tr("mCoberto"), "#8ad4ff")); if (gu.includes(eu)) { $("cdown").innerHTML = tr("mGuarda"); show("cdown", true); } if (h.es) { MASM_CENA.chefeGolpe(bl.concat(def)[0], h.es, tr("mEspelho"), "#bdeaff"); setTimeout(vale(() => MASM_CENA.chefeVida(m.hv)), 380); } if (er.includes(eu)) { $("cdown").innerHTML = tr("mCapaErrou"); show("cdown", true); } if (bl.includes(eu)) { $("cdown").innerHTML = tr("mCartaSegurou"); show("cdown", true); } if (def.includes(eu)) { $("cdown").innerHTML = tr("mEscudoSegurou"); show("cdown", true); }
    // quem perdeu vida e por quê, pra sala toda ver
    const pq = {}; feridos.forEach(u => { const x = !MASM_POKER.quantas(m.g, u) ? "Calado" : (h.at || []).includes(u) ? "Mira" : "Carvao"; (pq[x] = pq[x] || []).push(u); });
    $("mMao").insertAdjacentHTML("beforeend", Object.entries(pq).map(([x, L]) => `<div class="mFez doeu"><b>−${Math.max(...L.map(u => (antes[u] ?? 0) - (m.v[u] ?? 0)))} ❤</b> ${tr("mPq" + x + (L.length > 1 ? "N" : ""), { n:mesaNomes(L.map(nome)), r:`<b style="color:${masmCor(MASM_POKER.defesa(m))}">${L10("tiers")[MASM_POKER.defesa(m)]}</b>` })}</div>`).join("")); if (feridos.length) mesaTopo();
    const fe = h.fe || []; fe.forEach(u => MASM_CENA.chefeDiz(u, tr("mFenix"), "#ff9a3a"));
    if (feridos.includes(eu)) { const foi = (antes[eu] ?? 0) - (m.v[eu] ?? 0); vidas = m.v[eu] ?? 0; vib([60, 40, 200]); $("cdown").innerHTML = `${tr(!MASM_POKER.quantas(m.g, eu) ? "mSemCarta" : (h.at || []).includes(eu) ? "mMiraDoeu" : "mCarvao", { r:L10("tiers")[MASM_POKER.defesa(m)] })} · −${foi} ❤`; if (fe.includes(eu)) $("cdown").innerHTML = tr("mFenixSegurou"); show("cdown", true); if (vidas <= 0 && !RACE.fantasma) masmFantasma(); }
    if (fe.includes(eu) && !feridos.includes(eu)) { $("cdown").innerHTML = tr("mFenixSegurou"); show("cdown", true); } }), chega); }), REDUZ ? 900 : 3300);
}
function mesaTick(g){   // LÍDER: roda a regra e grava em game.m (igual ao corridaTick das portas)
  const agora = FB.now(), base = JSON.stringify(g.m || null); if (ON.masmBase === base && performance.now() - ON.masmBaseT < 2000) return;
  const pl = ON.room.players || {}, lv = ON.room.live || {}, vivos = g.order.filter(u => pl[u]), ctx = { vivos, jogadores:g.order, vidas:g.cfg.vidas || 0, inf:!((g.cfg.vidas || 0) > 0), fimPartida:g.cfg.tempo ? g.fim : Infinity, sorteiaPergunta:mesaSorteiaPergunta, sorteiaChefe:mesaSorteiaChefe, pista:mesaPista, salaDoAndar:(a, usada) => MASM_CENA.salaDoAndar(a, usada) };
  let novo;
  if (!g.m) novo = MASM_POKER.novoAndar(null, agora, ctx);
  else {
    const cartas = vivos.map(u => { const c = oViva(lv, u, "c", g); return c && c.h ? { ...c.h, u } : null; }).filter(Boolean), votos = Object.fromEntries(vivos.map(u => [u, (oViva(lv, u, "c", g) || {}).vt])), p = MASM_POKER.proxFase(g.m, agora, { ...ctx, cartas, votos });
    if (!p) return; if (p.fim) { ON.fimMandado = g.t0; FB.update(oGame(), { phase:"fim" }); return; }
    novo = p.novo ? MASM_POKER.novoAndar(g.m, agora, ctx) : { ...g.m, ...p };
  }
  ON.masmBase = base; ON.masmBaseT = performance.now(); FB.update(oGame(), { m:novo });
}
(function(){
  const mesa = document.createElement("div"); mesa.id = "mMesa"; $("qText").after(mesa);
  const pod = document.createElement("div"); pod.id = "mPoder"; mesa.after(pod);
  const mir = document.createElement("div"); mir.id = "mMira"; mesa.after(mir);
  const dic = document.createElement("div"); dic.id = "mDica"; pod.after(dic);
  const mao = document.createElement("div"); mao.id = "mMao"; mao.className = "hide"; mao.setAttribute("aria-live", "polite"); document.body.appendChild(mao);
  const st = document.createElement("style"); st.textContent = `
  #mMesa { display:none; } body.masmMesa #mMesa { display:block; } body.masmMesa #qp .qh { display:none; }
  body.masmMesa .qt { margin:6px 0 8px; }
  #mPoder { display:none; } body.masmMesa #mPoder:not(:empty) { display:block; margin-top:7px; padding:4px 8px; background:#1a120ce6; border-left:4px solid #ff6a4a; font-family:var(--ui); font-size:12px; line-height:1.35; color:#f3e8cf; text-align:left; }
  #mMira { display:none; } body.masmMesa #mMira:not(:empty) { display:block; margin-top:7px; padding:4px 8px; background:#1a120ce6; border-left:4px solid #8a7a6a; font-family:var(--ui); font-size:12px; line-height:1.35; color:#d9c9ae; text-align:left; } #mMira > b:first-child { font-family:var(--display); font-size:11px; letter-spacing:1px; margin-right:4px; }
  body.masmMesa #mMira.meu:not(:empty) { background:#5c1620; border-color:#ff4a3a; color:#fff; font-size:13px; } #mMira.meu > b:first-child { font-size:12px; color:#ffd257; } body.masmMesa #mMira.meu.ok:not(:empty) { background:#143a5c; border-color:#6fd0ff; } #mMira.meu.ok > b:first-child { color:#8ad4ff; } body.masmMesa #mMira.frio:not(:empty) { background:#143a5c; border-color:#bdeaff; color:#e6f7ff; } #mMira.frio > b:first-child { color:#bdeaff; }
  body:not(.masmLado) #mMao .mConta { width:fit-content; max-width:100%; box-sizing:border-box; margin-left:auto; margin-right:auto; padding:3px 9px; background:#1a120cd9; color:#e8dcc4; }
  #mDica { display:none; } body.masmMesa #mDica:not(:empty) { display:block; margin-top:7px; padding:4px 8px; background:#10283ce6; border-left:4px solid #7ec0e8; font-family:var(--ui); font-size:12px; line-height:1.35; color:#dff2ff; text-align:left; } .mFez.item { border-color:#ffd257; } .mFez.item > b { color:#ffd257 !important; }
  #mPoder > b:first-child, .mFez > b { font-family:var(--display); font-size:11px; letter-spacing:1px; color:#ff8a6a; margin-right:4px; } body.masmMesa #mPoder.novo { animation:mBate .4s .5s cubic-bezier(.2, 1.6, .5, 1) both; }
  .mFez { width:fit-content; max-width:100%; box-sizing:border-box; margin:7px auto 0; padding:4px 8px; background:#1a120ce6; border-left:4px solid #ff6a4a; font-family:var(--ui); font-size:12px; line-height:1.35; color:#f3e8cf; animation:mBate .3s 1.25s both; } .mFez u { text-decoration:line-through; } .mFez.doeu { background:#5c1620f2; border-color:#ff4a3a; color:#fff; animation-delay:0s; } .mFez.doeu > b:first-child { color:#ff9aa8; }
  #mMesa .mCarta.boa { box-shadow:inset 0 0 0 2px #fff6cf, 0 0 0 2px #ffd257; } .mLetra { display:inline-block; min-width:16px; padding:0 3px; background:#ffd257; color:#1a120c; font:700 13px/17px var(--display); text-align:center; }
  .mCarta.nula { filter:grayscale(1) brightness(.6); } .mCarta.nula b { text-decoration:line-through; } .qt.queimou { color:#ff8a4a; opacity:.75; }
  body.masmCego #ans { color:transparent; -webkit-text-fill-color:transparent; caret-color:#ffb23c; } body.masmCego #ans::placeholder { -webkit-text-fill-color:#ffb23c; color:#ffb23c; opacity:.8; }
  .mFila { display:flex; gap:6px; justify-content:center; }
  .mCarta { --c:#9a9a9a; flex:1 1 0; min-width:0; max-width:112px; box-sizing:border-box; background:#f3e8cf; color:#1a120c; border:2px solid #120c08; box-shadow:inset 0 0 0 2px var(--c), 2px 2px 0 #0008; font-family:var(--display); text-align:center; overflow:hidden; }
  #mMesa .mCarta { height:24px; line-height:20px; background:var(--c); animation:mCai .22s ease both; } #mMesa .mCarta b { font-size:clamp(8px, 2.3vw, 11px); font-weight:700; letter-spacing:0; }
  #mMesa .mCarta.vazia { background:#0006; border:2px dashed #f3e8cf33; box-shadow:none; animation:none; }
  .mCarta.t5 { background:linear-gradient(100deg, #ff9a9a, #ffe07a 30%, #9af0a8 55%, #8ad4ff 78%, #d9a8ff) !important; }
  #mMesa .mFila.cheia { gap:3px; } #mMesa .mFila.cheia .mCarta b { font-size:0; } #mMesa .mCarta.fora { opacity:.55; } .mIt { display:inline-block; position:relative; margin-left:6px; vertical-align:-7px; } .mIt img { width:22px; height:22px; image-rendering:pixelated; display:block; } .mIt i { position:absolute; right:-4px; bottom:-3px; min-width:11px; padding:0 1px; box-sizing:border-box; background:#ffd257; color:#1a120c; font:700 10px/12px var(--ui); letter-spacing:0; text-align:center; }
  .mSolo { display:flex; justify-content:center; gap:4px; margin-top:7px; animation:mBate .3s .7s both; } .mSolo span { font-family:var(--ui); font-size:11px; line-height:18px; padding:0 6px; background:#1a120ce6; color:#f3e8cf; border-left:4px solid var(--c, #9a9a9a); display:flex; gap:5px; min-width:0; white-space:nowrap; } .mSolo u { text-decoration:none; overflow:hidden; text-overflow:ellipsis; } .mSolo b { color:var(--gold); } .mSolo.muitos u { display:none; } body.masmMesa .ql { white-space:nowrap; } @media (max-width:520px) { body.masmMesa .ql { letter-spacing:1px; } #mMao .mConta { font-size:12px; } #mMao .mConta b { font-size:15px; } }
  .mConta { font-family:var(--display); font-size:11px; letter-spacing:1px; color:var(--muted); margin-top:7px; text-align:center; } .mConta b { color:var(--gold); white-space:nowrap; }
  #mMao { position:fixed; top:var(--masmQpY, 94px); left:50%; transform:translateX(-50%); width:min(600px, calc(100vw - 24px)); z-index:4; pointer-events:none; }
  #mMao .mCarta { height:clamp(74px, 21vw, 92px); display:flex; flex-direction:column; padding-bottom:4px; animation:mVira .3s calc(var(--i) * .14s) cubic-bezier(.3, 1.5, .6, 1) both; }
  #mMao .mCarta i { font-style:normal; font-size:clamp(8px, 2.2vw, 10px); line-height:17px; background:var(--c); color:#120c08; }
  #mMao .mCarta.t5 i { background:#120c08; color:#ffe07a; }
  #mMao .mCarta b { flex:1; display:flex; align-items:center; justify-content:center; font-family:var(--ui); font-size:clamp(11px, 3vw, 14px); line-height:1.1; padding:0 3px; overflow-wrap:anywhere; }
  #mMao .mCarta small { font-family:var(--ui); font-size:10px; color:#6b5745; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; padding:0 3px; }
  #mMao .mNomeMao { font-family:var(--display); font-weight:700; font-size:clamp(20px, 6vw, 32px); letter-spacing:2px; color:#f3e8cf; text-align:center; margin-top:10px; text-shadow:2px 2px 0 #120c08, -2px 0 0 #120c08, 0 -2px 0 #120c08; animation:mBate .35s .8s cubic-bezier(.2, 1.6, .5, 1) both; }
  #mMao .f3, #mMao .f4 { color:#ffd257; } #mMao .f5, #mMao .f6 { color:#ff9a4a; } #mMao .f7, #mMao .f8 { color:#ff6ad0; }
  #mMao .mConta { font-size:14px; color:#f3e8cf; text-shadow:1px 1px 0 #120c08; margin-top:4px; animation:mBate .3s 1.05s both; } #mMao .mConta b { font-size:18px; }
  @keyframes mCai { from { transform:translateY(-10px); opacity:0; } } @keyframes mVira { from { transform:translateY(-24px) scaleX(0); opacity:0; } } @keyframes mBate { from { transform:scale(1.7); opacity:0; } }
  body.masmMesa.masmLado #qp, body.masmMesa.masmLado #mMao { left:24px; top:24px; transform:none; width:min(460px, calc(50vw - 37vh - 48px)); }
  body.masmLado .mFila { gap:4px; } body.masmLado #mMesa .mCarta b { font-size:9px; } body.masmLado #mMao { padding:14px 12px; background:#1a120cd9; border:2px solid #4a3524; box-sizing:border-box; } body.masmLado #mMao .mCarta { height:84px; } body.masmLado #mMao .mCarta b { font-size:11px; } body.masmLado #mMao .mCarta i { font-size:8px; }
  body.masmLado .mSolo { flex-wrap:wrap; } body.masmLado #mMao .mNomeMao { font-size:26px; } body.masmLado .ql { letter-spacing:1px; }
  @media (prefers-reduced-motion: reduce) { .mCarta, #mMao * { animation:none !important; } }
  @media (max-height:520px) { #mMao .mCarta { height:58px; } #mMao .mCarta small { display:none; } #mMao .mNomeMao { margin-top:4px; font-size:18px; } }`;
  document.head.appendChild(st);
  Object.assign(STR.pt, { mCarta:"sua resposta…", mMesaDica:"até {n} respostas cada · iguais em raridade fazem combo", mMesaSo:"até {n} respostas · iguais em raridade fazem combo", mFuria:"ELE ENFURECEU! agora mira em todo mundo", mMiraTodos:"todo mundo precisa de {r} ou melhor", mPqMira:"{n} não se defendeu: faltou {r}", mPqMiraN:"{n} não se defenderam: faltou {r}", mPqCalado:"{n} não jogou carta", mPqCaladoN:"{n} não jogaram carta", mPqCarvao:"{n} só jogou COMUM", mPqCarvaoN:"{n} só jogaram COMUM", mMesaVazia:"RESPOSTAS VIRAM CARTAS E COMBOS",
    mDano:"{n} DE DANO", mFalta1:"falta 1 carta", mFaltaN:"faltam {n} cartas", mFechaMao:"FECHANDO A MÃO…", mE:"e", mMiraEu:"ELE MIROU EM VOCÊ!", mMiraEu2:"jogue {r} ou melhor pra se defender", mMiraOk:"DEFENDIDO!", mMiraOk2:"sua carta vai segurar o golpe", mMiraOutro:"NA MIRA:", mMiraEle:"{n} precisa de {r} ou melhor", mMiraEles:"{n} precisam de {r} ou melhor", mMiraDoeu:"FALTOU UMA {r}", mAgarrado:"O KRAKEN TE AGARROU! nesta rodada você joga só {n}", mDuelo:"DUELO!", mDorme:"DORMINDO:", mDorme2:"nesta rodada ele não ataca ninguém da mira", mPerdido:"perdido na mata: −{n} s", mUmaCabeca:"cortou uma cabeça! O resto do golpe não conta", mCrono:"{n} do cronômetro", mCamaleao:"{x} mudou de cor e entrou no combo", mCoberto:"coberto!", mGuarda:"O GUARDA-CHUVA TE COBRIU", mTesouro:"TESOURO",
    mMarca_rapido:"em dobro!", mMarca_longa:"em dobro!", mMarca_longa0:"só metade", mMarca_inicial:"o triplo!", mMarca_semletra:"letra seca!", mMarca_desce:"voou!", mMarca_eco:"em dobro!", mMarca_coro:"o triplo!", mLevou:"levou!", mDefendeu:"defendeu!", mCartaSegurou:"SUA CARTA SEGUROU O GOLPE",
    mVc:"você", mNinguem:"NINGUÉM JOGOU", mSemCarta:"VOCÊ NÃO JOGOU CARTA", mCarvao:"SÓ COMUM? CARVÃO PRA VOCÊ", mQueimou:"A PERGUNTA QUEIMOU!", mIlusao:"QUE COMBO SERÁ? SÓ NA HORA DO GOLPE", mNaoBateu:"não bateu:", mDobrou:"golpe em dobro!", mMetade:"poucas cartas: golpe pela metade", mCurou:"recuperou {n} de vida", mLevantou:"levantou da cova!",
    mMao_alta:"ATAQUES INDIVIDUAIS", mSozinhas:"{n} individuais", mVeneno:"{n} de veneno", mSegurou:"escudo!", mEscudoSegurou:"O ESCUDO SEGUROU O GOLPE",
 mMao_par:"PAR", mMao_doisPares:"DOIS PARES", mMao_trinca:"TRINCA", mMao_sequencia:"SEQUÊNCIA", mMao_fullHouse:"FULL HOUSE", mMao_quadra:"QUADRA", mMao_flush:"FLUSH", mMao_royal:"ROYAL FLUSH" });
  Object.assign(STR.en, { mCarta:"your answer…", mMesaDica:"up to {n} answers each · same rarity makes combos", mMesaSo:"up to {n} answers · same rarity makes combos", mFuria:"IT'S ENRAGED! now it aims at everyone", mMiraTodos:"everyone needs {r} or better", mPqMira:"{n} didn't block: needed {r}", mPqMiraN:"{n} didn't block: needed {r}", mPqCalado:"{n} played no card", mPqCaladoN:"{n} played no card", mPqCarvao:"{n} only played COMMON", mPqCarvaoN:"{n} only played COMMON", mMesaVazia:"ANSWERS BECOME CARDS AND COMBOS",
    mDano:"{n} DAMAGE", mFalta1:"1 card left", mFaltaN:"{n} cards left", mFechaMao:"CLOSING THE HAND…", mE:"and", mMiraEu:"IT'S AIMING AT YOU!", mMiraEu2:"play {r} or better to block", mMiraOk:"BLOCKED!", mMiraOk2:"your card will stop the hit", mMiraOutro:"TARGET:", mMiraEle:"{n} needs {r} or better", mMiraEles:"{n} need {r} or better", mMiraDoeu:"YOU NEEDED A {r}", mAgarrado:"THE KRAKEN GRABBED YOU! only {n} this round", mDuelo:"DUEL!", mDorme:"ASLEEP:", mDorme2:"it has no targets this round", mPerdido:"lost in the woods: −{n} s", mUmaCabeca:"one head down! The rest of the hit doesn't count", mCrono:"{n} from the stopwatch", mCamaleao:"{x} changed color and joined the combo", mCoberto:"covered!", mGuarda:"THE UMBRELLA COVERED YOU", mTesouro:"TREASURE",
    mMarca_rapido:"double hit!", mMarca_longa:"double hit!", mMarca_longa0:"half hit", mMarca_inicial:"triple hit!", mMarca_semletra:"dried letter!", mMarca_desce:"blown away!", mMarca_eco:"double hit!", mMarca_coro:"triple hit!", mLevou:"hit!", mDefendeu:"blocked!", mCartaSegurou:"YOUR CARD STOPPED THE HIT",
    mVc:"you", mNinguem:"NOBODY PLAYED", mSemCarta:"YOU PLAYED NO CARD", mCarvao:"ONLY COMMONS? COAL FOR YOU", mQueimou:"THE QUESTION BURNED AWAY!", mIlusao:"WHICH COMBO IS IT? WAIT FOR THE HIT", mNaoBateu:"didn't hit:", mDobrou:"double hit!", mMetade:"too few cards: half damage", mCurou:"healed {n}", mLevantou:"it rose from the grave!",
    mMao_alta:"SOLO ATTACKS", mSozinhas:"{n} solo", mVeneno:"{n} poison", mSegurou:"shield!", mEscudoSegurou:"THE SHIELD BLOCKED THE HIT",
 mMao_par:"PAIR", mMao_doisPares:"TWO PAIR", mMao_trinca:"THREE OF A KIND", mMao_sequencia:"STRAIGHT", mMao_fullHouse:"FULL HOUSE", mMao_quadra:"FOUR OF A KIND", mMao_flush:"FLUSH", mMao_royal:"ROYAL FLUSH" });
  BANCO_CARGA.quando(() => { if (mesaLigada()) {   // espera as perguntas chegarem (js/banco-carrega.js): a lista da mesa é montada aqui
    STR.pt.d_corrida = "um chefão por andar. A cada rodada sai uma pergunta pra sala toda, e cada resposta certa vira uma carta da raridade dela. Cartas combinam como no pôquer (par, trinca, full house, flush...) e batem juntas com multiplicador; as outras batem sozinhas. O chefão mira em alguém por rodada: quem está na mira se defende com uma carta RARA ou melhor. Em grupo, quem não responder também perde ❤. Cada erro tira 1 ❤; quem se defendeu não perde nada. A cada 2 chefões tem caça-níqueis: a sala vota no item, que vale até o fim da partida, e item repetido sobe de nível. Entre um chefão e outro pode aparecer uma sala surpresa: baús, loja (paga com os pontos da partida), fonte ou altar. Cada chefão tem um poder que muda uma regra da luta. Mais fundo, o tempo da rodada encurta e ele mira em mais gente. Não tem tempo de partida: só acaba quando todo mundo cair ou o líder encerrar. Ganha quem fizer mais pontos.";
    STR.en.d_corrida = "one boss per floor. Each round the whole room gets one question, and every correct answer becomes a card of its rarity. Cards combine like poker (pair, three of a kind, full house, flush...) and hit together with a multiplier; the rest hit solo. The boss aims at someone each round: targets block with a RARE card or better. In a group, not answering also costs ❤. Each miss costs 1 ❤; if you block, you lose nothing. Every 2 bosses there's a slot machine: the room votes on the item, it lasts until the end, and repeats level it up. Between bosses a surprise room may show up: chests, a shop (paid with match points), a fountain or an altar. Each boss has a power that changes one rule. Deeper down, rounds get shorter and it aims at more people. No match clock: it only ends when everyone falls or the leader ends it. Most points wins.";
  } });
})();
