/* ================= 28/12: RAGNAROK — Deuses × Humanos (pedido do Mateus) · PARTE 1: o duelo =================
   Modo de sala: a sala se divide em HUMANOS e DEUSES e, a cada round, um de cada lado luta no meio da tela, digitando ao mesmo tempo.
   É um modo ORIGINAL do Toupix: os campeões são deuses das mitologias antigas e gente da história, com poderes inventados pra um
   jogo de palavras. Cada jogador continua sendo o bicho dele; o campeão é o emblema, a cor e os poderes que ele veste.
   COMO SE LUTA
     - No meio fica a regra da arena: uma categoria do jogo + um aperto ("começa com C", "6 letras ou mais", "tem a letra R"), que muda a cada 20 s.
     - Cada palavra que vale é um golpe. Bate mais: palavra comprida, letra rara (K W Y Z X Q J), resposta rara do jogo, sequência sem errar.
     - CHOQUE: o golpe demora 1 s pra sair. Se o rival acertar uma palavra nesse 1 s, os dois golpes se chocam e o mais forte passa.
     - APARAR: golpe pesado (7+ letras) ou suprema abre 2 s pro rival digitar qualquer palavra que COMECE com a letra pedida e levar só 30% do dano.
     - FÚRIA enche a cada golpe; cheia, libera a SUPREMA do campeão. Deus com menos de 40% de vida DESPERTA (bate mais forte).
     - Quem fica 10 s sem acertar leva a pressão da arena. Quem está fora da luta TORCE, e cada torcida dá um pouco de fúria pro seu lado.
     - Sozinho na sala, você é humano e luta contra a Máquina (um deus controlado pelo aparelho).
   POR DENTRO (igual aos outros modos de sala): o aparelho do LÍDER é o juiz e só ele grava game/x; TUDO que o juiz sabe fica em game/x,
   então se o líder sair o próximo continua do mesmo ponto (vida, fúria, round). Cada envio leva a hora do relógio da sala (FB.now):
   choque e aparar são decididos por essa hora, não por quem chegou primeiro no juiz. Não precisa de regra nova no Firebase.
   NÚMEROS pra balancear: N (logo abaixo). ELENCO: uma linha por campeão. Pra desligar o modo: RAGNAROK_LIGADO = false.
   PARTE 2 (28/12): RELÍQUIAS (cada humano escolhe uma junto com o campeão), PERIGO DA ARENA (cada deus traz o dele; dá pra desligar
   no lobby), o arauto que comenta a luta, corte de cena na suprema, a "palavra fatal" do nocaute, o cartaz do resultado em PNG na
   tela final e o TREINO (sozinho, com a fúria sempre cheia e a Máquina mais lenta).
   Ainda NÃO tem: estados (queimadura, gelo...), cabo de guerra no choque, campeões secretos e campanha. */
const RAGNAROK_LIGADO = true;
/* 28/12 (pedido do Mateus): DOUBLE KO. Se os dois lutadores chegam a zero na mesma batida do juiz, o round é EMPATE e ninguém pontua.
   Pra série não ficar sem fim: o round empatado conta como round jogado; jogados todos os rounds do "melhor de", vence quem tem mais;
   se ainda estiver igual, vai UM round de MORTE SÚBITA, em que não existe empate (vale a regra antiga). No máximo "melhor de" + 1 rounds.
   Empate no TEMPO não mudou (continua valendo quem tem mais vida; igual, é dos humanos). false = volta tudo como era. */
var RAGNA_DKO_LIGADO = true;
(() => {
  if (!RAGNAROK_LIGADO || !window.PALCO) return;
  const ID = "ragna", BOT = "BOT";
  const N = { choqueMs:1000, folgaMs:250, apararMs:2000, apararCel:2800, apararFica:.3, pesada:7, furiaHit:9, furiaAparar:15, furiaChoque:10, furiaTorcida:3, torcidaMax:30,
    pressaoMs:10000, pressaoDano:5, regraMs:20000, vsMs:3200, pickMs:12000, fimrMs:3600, desperta:.4, despertaMult:1.15, raras:"kwyzxqj", botDe:3600, botAte:6200, botApara:.35,
    raioMs:18000, mareSobe:6, mareDesce:30, mareDano:6, pactoCura:1, pactoErro:2, alvoMult:1.5, nevoaMs:4000, curtaMult:.6, longaMult:1.15, bigorna:1.25, laminas:1.4, bobina:6, espelhoFuria:85 };
  // l = lado (h humano, d deus) · e = emblema · p = passiva · s = suprema  (os textos de cada um ficam em rgP_<id> e rgS_<id>)
  const ELENCO = {
    zeus:{ l:"d", e:"⚡", cor:"#ffd257", p:{ t:"longa", n:6, d:4 }, s:{ t:"dano", d:30 } },
    thor:{ l:"d", e:"🔨", cor:"#7ab8ff", p:{ t:"longa", n:8, d:9 }, s:{ t:"buff", k:2, m:1.8 } },
    poseidon:{ l:"d", e:"🔱", cor:"#39c0d0", p:{ t:"rapida", s:3500, m:.1, max:.5 }, s:{ t:"livre", ms:8000 } },
    hades:{ l:"d", e:"💀", cor:"#b58cff", p:{ t:"cura", d:2 }, s:{ t:"cura", d:22, a:12 } },
    apolo:{ l:"d", e:"☀️", cor:"#ffb020", p:{ t:"rara", d:4 }, s:{ t:"dano", d:22, sobra:30 } },
    loki:{ l:"d", e:"🃏", cor:"#7fd05f", p:{ t:"curta", n:4, d:3 }, s:{ t:"rouba", f:45 } },
    davinci:{ l:"h", e:"🎨", cor:"#ff8a4a", p:{ t:"raridade", d:2 }, s:{ t:"buff", k:1, m:2.4 } },
    joana:{ l:"h", e:"⚜️", cor:"#ff5a5a", p:{ t:"baixa", hp:.35, m:.3 }, s:{ t:"cura", d:25, a:0 } },
    dumont:{ l:"h", e:"✈️", cor:"#5ab8ff", p:{ t:"rapida", s:3500, m:.1, max:.5 }, s:{ t:"livre", ms:8000 } },
    musashi:{ l:"h", e:"⚔️", cor:"#e0e0e8", p:{ t:"combo", m:.08, max:.4 }, s:{ t:"buff", k:3, m:1.5 } },
    cleopatra:{ l:"h", e:"👑", cor:"#d0a020", p:{ t:"furia", m:1.4 }, s:{ t:"rouba", f:45 } },
    zumbi:{ l:"h", e:"🛡️", cor:"#b08a4a", p:{ t:"escudo", d:15 }, s:{ t:"escudo", d:30 } } };
  // PARTE 2 — RELÍQUIAS: cada humano escolhe uma antes da luta (os textos ficam em rgL_<id> e rgLd_<id>)
  const RELIQUIAS = { lanca:{ e:"🔱" }, laminas:{ e:"🗡️" }, espelho:{ e:"🪞" }, bigorna:{ e:"⚒️" }, bobina:{ e:"🌀" }, amuleto:{ e:"📿" } };
  // PARTE 2 — PERIGO DA ARENA: cada deus traz o dele (o texto que aparece na tela fica em rgZ_<tipo>)
  const PERIGO = { zeus:"raio", thor:"tempestade", poseidon:"mare", hades:"pacto", apolo:"alvo", loki:"nevoa" };
  const cheiaDe = (x, u) => (x.rl || {})[u] === "espelho" ? N.espelhoFuria : 100;
  const DO_LADO = l => Object.keys(ELENCO).filter(k => ELENCO[k].l === l);
  const str = {
    pt:{ rgFin_musashi:"UM CORTE SÓ", rgFin_zumbi:"LIBERDADE!", rgFin_joana:"A CHAMA NÃO APAGA", rgFin_dumont:"O CÉU É MEU", rgFin_thor:"MARTELO NO CHÃO", rgFin_davinci:"OBRA-PRIMA", rgFin_cleopatra:"O NILO DECIDE", rgFin_zeus:"O TROVÃO FALOU", rgFin_poseidon:"A MARÉ LEVA", rgFin_hades:"DESCE COMIGO", rgFin_apolo:"NO ALVO", rgFin_loki:"TRUQUE FEITO",   /* 28/12: a frase de fim de luta de cada campeão (frases do Toupix) */
      rgCritT:"CRÍTICO!", rgAparT:"APAROU!", rgChoqueT:"CHOQUE!", rgVitoria:"VITÓRIA", rgDerrota:"DERROTA", rgRoundH:"ROUND DA HUMANIDADE", rgRoundD:"ROUND DOS DEUSES", rgSubH:"O IMPOSSÍVEL ACONTECEU", rgSubD:"O VEREDITO DIVINO", rgTeDerrubou:"“{w}” te derrubou", rgPodH:"VITÓRIA DA HUMANIDADE", rgPodD:"VITÓRIA DIVINA", rgPular:"toque pra continuar",
      m_ragna:"⚔️ Ragnarok", d_ragna:"Deuses × Humanos. A cada round, um de cada lado luta no meio: cada palavra que vale é um golpe, golpes ao mesmo tempo se chocam, golpe pesado dá pra aparar e a fúria cheia solta a suprema. Quem está fora torce.",
      rgPerigos:"Perigos da arena", rgTreino:"Treino (sozinho)", rgRel:"sua relíquia", rgCartaz:"🖼 BAIXAR CARTAZ (PNG)", rgFatal:" · palavra fatal: “{w}” ({d})", rgMaior:"MAIOR GOLPE", rgReiAparar:"REI DO APARAR", rgMonstro:"MONSTRO DO CHOQUE", rgDeicida:"PALAVRA FATAL",
      rgL_lanca:"Lança", rgLd_lanca:"o escudo do rival segura só metade do seu golpe", rgL_laminas:"Lâminas Gêmeas", rgLd_laminas:"com metade da vida ou menos, bate 40% a mais", rgL_espelho:"Espelho", rgLd_espelho:"aparar deixa passar só 15% e a suprema sai com 85 de fúria",
      rgL_bigorna:"Bigorna", rgLd_bigorna:"palavra de 7+ letras bate 25% a mais", rgL_bobina:"Bobina", rgLd_bobina:"cada letra rara dá +6 de fúria", rgL_amuleto:"Amuleto", rgLd_amuleto:"uma vez por round, o golpe que te derrubaria te deixa com 1 de vida",
      rgZ_raio:"⚡ letra riscada: {l} (palavra com ela bate metade)", rgZ_tempestade:"🌩 palavra de até 4 letras bate menos; de 8+ bate mais", rgZ_mare:"🌊 maré {m}% (acerto abaixa; cheia, fere os dois)", rgZ_pacto:"💀 pacto: acerto cura 1, erro custa 2", rgZ_alvo:"☀️ alvo: {n} letras exatas batem 50% a mais", rgZ_nevoa:"🃏 névoa: a regra some por 4 s quando muda",
      rgSuspiro:"📿 {a} RESISTIU com 1 de vida!", rgMare:"🌊 a maré encheu: os dois levam {d}", rgRaio:"⚡ o raio riscou a letra {l}",
      rgNr_grande:"📯 Uma palavra desse tamanho devia pagar imposto!", rgNr_aparou:"📯 Defendeu no reflexo!", rgNr_empate:"📯 Empate no choque! Ninguém cede!", rgNr_desp:"📯 Agora complicou: o deus acordou de verdade!", rgNr_virada:"📯 Por um fio! Ainda dá pra virar!", rgNr_press:"📯 A arena não gosta de quem enrola!", rgNr_sup:"📯 SUPREMA! Segura essa!", rgNr_suspiro:"📯 RESISTIU! Que coração!", rgNr_lutem:"📯 Deuses de um lado, humanos do outro. LUTEM!",
      rgMelhor:"Melhor de", rgTempo:"Tempo do round", rgVida:"Vida", rgAparar:"Aparar", rgA_sim:"ligado", rgA_nao:"desligado", rgH:"HUMANOS", rgD:"DEUSES", rgRound:"ROUND {n}", rgPlacar:"{a} {h} × {d} {b}", rgBot:"Máquina",
      rgEscolha:"escolha seu campeão · {s}s", rgSeuLado:"você luta pelos {l}", rgLutem:"LUTEM!", rgVs:"{a} × {b}", rgDica:"digite uma palavra que vale…", rgEmbalo:"EMBALO ×{n}", rgQuebra:"COMBO QUEBRADO!", rgTorce:"você está na torcida", rgTorcer:"📣 TORCER", rgSuprema:"🔥 SUPREMA", rgAssiste:"assistindo",
      rgR_ini:"começa com {v}", rgR_min:"{v} letras ou mais", rgR_tem:"tem a letra {v}", rgR_livre:"qualquer resposta", rgSai:"⚔ seu golpe sai em 1 s…", rgApare:"🛡 APARE! digite uma palavra que comece com {l}", rgAparaEle:"🛡 {a} tenta aparar…",
      rgHit:"{a}: “{w}” · {d} de dano", rgAparou:"🛡 {a} aparou! só {d} de dano", rgChoque:"💥 CHOQUE! “{w}” venceu · {d} de dano", rgEmpate:"💥 CHOQUE! empate: ninguém se feriu", rgSup:"🔥 {a} soltou a suprema: {s}", rgDesp:"⚠ {a} DESPERTOU!",
      rgPress:"a arena aperta {a}: -{d}", rgNovaRegra:"regra nova: {r}", rgNaoRegra:"“{w}” não segue a regra ({r})", rgNaoVale:"“{w}” não vale nessa categoria", rgRep:"“{w}” já foi usada", rgEspera:"espere o seu golpe sair", rgSemFuria:"a fúria ainda não encheu",
      rgDko:"💥 DOUBLE KO! os dois caíram juntos: ninguém pontua", rgDkoT:"EMPATE!", rgDkoSub:"os dois caíram juntos · ninguém pontua", rgSubita:"MORTE SÚBITA", rgEmpN:"🤝 {n}", rgKo:"🏆 {a} venceu o round!", rgPorTempo:"⏰ acabou o tempo: {a} venceu por ter mais vida", rgWo:"{a} saiu da sala: o round vai pro outro lado", rgFimH:"A HUMANIDADE VENCEU · {h} × {d}", rgFimD:"OS DEUSES VENCERAM · {d} × {h}", rgDespTag:"DESPERTO",
      rgN_zeus:"Zeus", rgT_zeus:"rei do Olimpo", rgP_zeus:"palavra de 6+ letras bate +4", rgS_zeus:"Raio Rei: 30 de dano direto",
      rgN_thor:"Thor", rgT_thor:"trovão do norte", rgP_thor:"palavra de 8+ letras bate +9", rgS_thor:"Martelo Pesado: os 2 próximos golpes batem 80% a mais",
      rgN_poseidon:"Poseidon", rgT_poseidon:"senhor dos mares", rgP_poseidon:"acertos em menos de 3,5 s empilham +10% (até +50%)", rgS_poseidon:"Maré Cheia: por 8 s os golpes saem na hora (sem choque nem aparar)",
      rgN_hades:"Hades", rgT_hades:"rei do submundo", rgP_hades:"cada golpe devolve 2 de vida", rgS_hades:"Pacto: cura 22 e tira 12 do rival",
      rgN_apolo:"Apolo", rgT_apolo:"arqueiro do sol", rgP_apolo:"cada letra rara bate +4", rgS_apolo:"Flecha Solar: 22 de dano e já sobra 30% de fúria",
      rgN_loki:"Loki", rgT_loki:"o trapaceiro", rgP_loki:"palavra de até 4 letras bate +3", rgS_loki:"Mão Leve: rouba até 45 de fúria do rival",
      rgN_davinci:"Da Vinci", rgT_davinci:"o inventor", rgP_davinci:"resposta rara bate o dobro do bônus de raridade", rgS_davinci:"Obra-Prima: o próximo golpe bate 140% a mais",
      rgN_joana:"Joana d'Arc", rgT_joana:"a donzela de Orléans", rgP_joana:"com 35% de vida ou menos, bate 30% a mais", rgS_joana:"Estandarte: cura 25",
      rgN_dumont:"Santos Dumont", rgT_dumont:"o pai da aviação", rgP_dumont:"acertos em menos de 3,5 s empilham +10% (até +50%)", rgS_dumont:"Voo do 14-Bis: por 8 s os golpes saem na hora (sem choque nem aparar)",
      rgN_musashi:"Musashi", rgT_musashi:"o espadachim", rgP_musashi:"cada acerto seguido bate +8% (até +40%)", rgS_musashi:"Duas Espadas: os 3 próximos golpes batem 50% a mais",
      rgN_cleopatra:"Cleópatra", rgT_cleopatra:"rainha do Nilo", rgP_cleopatra:"enche a fúria 40% mais rápido", rgS_cleopatra:"Encanto: rouba até 45 de fúria do rival",
      rgN_zumbi:"Zumbi", rgT_zumbi:"rei de Palmares", rgP_zumbi:"começa o round com escudo de 15", rgS_zumbi:"Quilombo: ergue um escudo de 30" },
    en:{ rgFin_musashi:"ONE CUT", rgFin_zumbi:"FREEDOM!", rgFin_joana:"THE FLAME HOLDS", rgFin_dumont:"THE SKY IS MINE", rgFin_thor:"HAMMER DOWN", rgFin_davinci:"MASTERPIECE", rgFin_cleopatra:"THE NILE DECIDES", rgFin_zeus:"THUNDER HAS SPOKEN", rgFin_poseidon:"THE TIDE TAKES", rgFin_hades:"COME DOWN WITH ME", rgFin_apolo:"BULLSEYE", rgFin_loki:"TRICK DONE",
      rgCritT:"CRITICAL!", rgAparT:"PARRIED!", rgChoqueT:"CLASH!", rgVitoria:"VICTORY", rgDerrota:"DEFEAT", rgRoundH:"HUMANITY TAKES THE ROUND", rgRoundD:"THE GODS TAKE THE ROUND", rgSubH:"THE IMPOSSIBLE HAPPENED", rgSubD:"THE DIVINE VERDICT", rgTeDerrubou:"“{w}” took you down", rgPodH:"HUMANITY WINS", rgPodD:"THE GODS WIN", rgPular:"tap to continue",
      m_ragna:"⚔️ Ragnarok", d_ragna:"Gods vs Humans. Each round one fighter per side duels in the middle: every valid word is a hit, simultaneous hits clash, heavy hits can be parried and full fury unleashes the ultimate. Everyone else cheers.",
      rgPerigos:"Arena hazards", rgTreino:"Training (solo)", rgRel:"your relic", rgCartaz:"🖼 DOWNLOAD POSTER (PNG)", rgFatal:" · final word: “{w}” ({d})", rgMaior:"BIGGEST HIT", rgReiAparar:"PARRY KING", rgMonstro:"CLASH MONSTER", rgDeicida:"FINAL WORD",
      rgL_lanca:"Spear", rgLd_lanca:"the rival's shield blocks only half of your hit", rgL_laminas:"Twin Blades", rgLd_laminas:"at half health or less, hits 40% harder", rgL_espelho:"Mirror", rgLd_espelho:"a parry lets only 15% through and the ultimate fires at 85 fury",
      rgL_bigorna:"Anvil", rgLd_bigorna:"7+ letter words hit 25% harder", rgL_bobina:"Coil", rgLd_bobina:"each rare letter gives +6 fury", rgL_amuleto:"Amulet", rgLd_amuleto:"once per round, the hit that would drop you leaves you at 1 health",
      rgZ_raio:"⚡ struck letter: {l} (words with it deal half)", rgZ_tempestade:"🌩 words up to 4 letters hit less; 8+ hit more", rgZ_mare:"🌊 tide {m}% (hits lower it; full, it hurts both)", rgZ_pacto:"💀 pact: a hit heals 1, a miss costs 2", rgZ_alvo:"☀️ target: exactly {n} letters hits 50% harder", rgZ_nevoa:"🃏 fog: the rule hides for 4 s when it changes",
      rgSuspiro:"📿 {a} HELD ON with 1 health!", rgMare:"🌊 the tide is full: both take {d}", rgRaio:"⚡ lightning struck the letter {l}",
      rgNr_grande:"📯 A word that long should pay taxes!", rgNr_aparou:"📯 Blocked on reflex!", rgNr_empate:"📯 A draw in the clash! Nobody yields!", rgNr_desp:"📯 Now it's serious: the god is truly awake!", rgNr_virada:"📯 Hanging by a thread! A comeback is still on!", rgNr_press:"📯 The arena hates stalling!", rgNr_sup:"📯 ULTIMATE! Brace yourself!", rgNr_suspiro:"📯 HELD ON! What a heart!", rgNr_lutem:"📯 Gods on one side, humans on the other. FIGHT!",
      rgMelhor:"Best of", rgTempo:"Round time", rgVida:"Health", rgAparar:"Parry", rgA_sim:"on", rgA_nao:"off", rgH:"HUMANS", rgD:"GODS", rgRound:"ROUND {n}", rgPlacar:"{a} {h} × {d} {b}", rgBot:"Machine",
      rgEscolha:"pick your champion · {s}s", rgSeuLado:"you fight for the {l}", rgLutem:"FIGHT!", rgVs:"{a} × {b}", rgDica:"type a word that counts…", rgEmbalo:"ON A ROLL ×{n}", rgQuebra:"COMBO BROKEN!", rgTorce:"you are in the crowd", rgTorcer:"📣 CHEER", rgSuprema:"🔥 ULTIMATE", rgAssiste:"watching",
      rgR_ini:"starts with {v}", rgR_min:"{v} letters or more", rgR_tem:"has the letter {v}", rgR_livre:"any answer", rgSai:"⚔ your hit lands in 1 s…", rgApare:"🛡 PARRY! type a word starting with {l}", rgAparaEle:"🛡 {a} tries to parry…",
      rgHit:"{a}: “{w}” · {d} damage", rgAparou:"🛡 {a} parried! only {d} damage", rgChoque:"💥 CLASH! “{w}” won · {d} damage", rgEmpate:"💥 CLASH! a draw: nobody got hurt", rgSup:"🔥 {a} used the ultimate: {s}", rgDesp:"⚠ {a} AWAKENED!",
      rgPress:"the arena squeezes {a}: -{d}", rgNovaRegra:"new rule: {r}", rgNaoRegra:"“{w}” breaks the rule ({r})", rgNaoVale:"“{w}” doesn't count here", rgRep:"“{w}” was already used", rgEspera:"wait for your hit to land", rgSemFuria:"fury isn't full yet",
      rgDko:"💥 DOUBLE KO! both went down together: nobody scores", rgDkoT:"DRAW!", rgDkoSub:"both went down together · nobody scores", rgSubita:"SUDDEN DEATH", rgEmpN:"🤝 {n}", rgKo:"🏆 {a} won the round!", rgPorTempo:"⏰ time's up: {a} wins on health", rgWo:"{a} left the room: the round goes to the other side", rgFimH:"HUMANITY WINS · {h} × {d}", rgFimD:"THE GODS WIN · {d} × {h}", rgDespTag:"AWAKENED",
      rgN_zeus:"Zeus", rgT_zeus:"king of Olympus", rgP_zeus:"6+ letter words hit +4", rgS_zeus:"King's Bolt: 30 direct damage",
      rgN_thor:"Thor", rgT_thor:"northern thunder", rgP_thor:"8+ letter words hit +9", rgS_thor:"Heavy Hammer: next 2 hits deal 80% more",
      rgN_poseidon:"Poseidon", rgT_poseidon:"lord of the seas", rgP_poseidon:"hits within 3.5 s stack +10% (up to +50%)", rgS_poseidon:"High Tide: for 8 s hits land at once (no clash, no parry)",
      rgN_hades:"Hades", rgT_hades:"king of the underworld", rgP_hades:"every hit gives back 2 health", rgS_hades:"Pact: heal 22 and take 12 from the rival",
      rgN_apolo:"Apollo", rgT_apolo:"archer of the sun", rgP_apolo:"each rare letter hits +4", rgS_apolo:"Sun Arrow: 22 damage and keep 30% fury",
      rgN_loki:"Loki", rgT_loki:"the trickster", rgP_loki:"words up to 4 letters hit +3", rgS_loki:"Light Fingers: steal up to 45 fury",
      rgN_davinci:"Da Vinci", rgT_davinci:"the inventor", rgP_davinci:"rare answers get double the rarity bonus", rgS_davinci:"Masterpiece: next hit deals 140% more",
      rgN_joana:"Joan of Arc", rgT_joana:"the Maid of Orléans", rgP_joana:"at 35% health or less, hits 30% harder", rgS_joana:"Banner: heal 25",
      rgN_dumont:"Santos Dumont", rgT_dumont:"father of aviation", rgP_dumont:"hits within 3.5 s stack +10% (up to +50%)", rgS_dumont:"14-Bis Flight: for 8 s hits land at once (no clash, no parry)",
      rgN_musashi:"Musashi", rgT_musashi:"the swordsman", rgP_musashi:"each hit in a row adds +8% (up to +40%)", rgS_musashi:"Two Swords: next 3 hits deal 50% more",
      rgN_cleopatra:"Cleopatra", rgT_cleopatra:"queen of the Nile", rgP_cleopatra:"fury fills 40% faster", rgS_cleopatra:"Charm: steal up to 45 fury",
      rgN_zumbi:"Zumbi", rgT_zumbi:"king of Palmares", rgP_zumbi:"starts the round with a 15 shield", rgS_zumbi:"Quilombo: raise a 30 shield" } };
  // 28/12: com o js/ragnarok-som.js, a música é a de batalha própria ("ragna"; "ragna2" quando alguém desperta ou no round que decide)
  const temaSom = () => { try { if (typeof RAGNA_SOM !== "undefined" && RAGNA_SOM) { const g = ON && ON.room && ON.room.game, x = g && g.x, alvo = x ? Math.ceil(V(g, "rr") / 2) : 9, t = RAGNA_SOM.tema(!!x && x.f === "luta" && (Object.values(x.desp || {}).some(Boolean) || (x.pl && Math.max(x.pl.h, x.pl.d) >= alvo - 1 && alvo > 1))); if (t !== undefined) return t; } } catch (e) {} return "masmorra"; };
  const M = { id:ID, arena:false, get musica() { return temaSom(); }, tempos:[60, 90, 120], tempoPad:90, tempoRot:"rgTempo", str,
    campos:[{ k:"rr", rot:"rgMelhor", ops:[1, 3, 5, 7], pad:3 }, { k:"rh", rot:"rgVida", ops:[60, 100, 150], pad:100 }, { k:"rp", rot:"rgAparar", ops:["sim", "nao"], txt:"rgA_", pad:"sim" }, { k:"rd", rot:"rgPerigos", ops:["sim", "nao"], txt:"rgA_", pad:"sim" }, { k:"rt", rot:"rgTreino", ops:["nao", "sim"], txt:"rgA_", pad:"nao" }] };
  const V = (g, k) => PALCO.valor(M, g.cfg, k), nomeDe = (r, u) => u === BOT ? tr("rgBot") : ((r.players || {})[u] || {}).name || "?";
  const letras = w => normKey(w).replace(/[^a-z]/g, ""), regraTxt = rg => tr("rgR_" + ((rg && rg.k) || "livre"), { v:rg && rg.v });
  const cabe = (w, rg) => { const k = letras(w); return !rg || rg.k === "livre" ? true : rg.k === "ini" ? k[0] === String(rg.v).toLowerCase() : rg.k === "min" ? k.length >= rg.v : k.includes(String(rg.v).toLowerCase()); };

  /* ---------- o juiz ---------- */
  function categorias() { const ids = pool().filter(d => (d.fam === "curada" || d.fam === "stop") && !/_\d?l_/.test(d.id)).filter(d => { const Q = getQ(d.id); return Q && !Q.exata && Q.lista.length >= 80; }).map(d => d.id); return embaralha(ids).slice(0, 12); }
  function novaRegra(x) { const Q = getQ(x.q), us = x.us || [], livres = Q ? Q.lista.filter(a => !us.includes(normKey(a.nome))) : [], conta = rg => livres.filter(a => cabe(a.nome, rg)).length, ops = [];
    "ABCDEFGILMPRST".split("").forEach(v => { if (conta({ k:"ini", v }) >= 8) ops.push({ k:"ini", v }); }); [6, 7].forEach(v => { if (conta({ k:"min", v }) >= 10) ops.push({ k:"min", v }); }); "AEORSLN".split("").forEach(v => { if (conta({ k:"tem", v }) >= 14) ops.push({ k:"tem", v }); });
    const outras = ops.filter(o => !x.rg || o.k !== x.rg.k || o.v !== x.rg.v); return outras.length && Math.random() < .85 ? outras[Math.random() * outras.length | 0] : { k:"livre" }; }
  M.novo = (g, r) => { const ids = g.order, lado = {}, ch = {}; ids.forEach((u, i) => { lado[u] = i % 2 ? "d" : "h"; }); if (ids.length < 2) lado[BOT] = "d";
    ["h", "d"].forEach(l => { const sorte = embaralha(DO_LADO(l)); Object.keys(lado).filter(u => lado[u] === l).forEach((u, i) => { ch[u] = sorte[i % sorte.length]; }); });
    const cs = categorias(); if (!cs.length) return null; const pt = {}, lv = {}; ids.forEach(u => { pt[u] = 0; lv[u] = 1; });
    const rl = {}, rs = Object.keys(RELIQUIAS); Object.keys(lado).forEach(u => { if (lado[u] === "h") rl[u] = rs[Math.random() * rs.length | 0]; });
    return { f:"pick", t:g.t0 + N.pickMs, rd:0, R:V(g, "rr"), lado, ch, rl, cs, pl:{ h:0, d:0 }, pt, lv }; };
  // o perigo que o deus da vez traz pra arena (ou nada, se estiver desligado no lobby)
  function perigoDe(x, g) { const t = V(g, "rd") === "sim" ? PERIGO[x.ch[x.b]] : null; return !t ? null : t === "raio" ? { t, l:"", ate:0 } : t === "mare" ? { t, m:0, u:0 } : t === "alvo" ? { t, n:5 + (Math.random() * 4 | 0) } : t === "nevoa" ? { t, ate:0 } : { t }; }
  const maxHp = g => V(g, "rh"), ladoDe = (x, l) => Object.keys(x.lado).filter(u => x.lado[u] === l), ev = (k, o) => ({ k, ...o });
  function abreRound(x, g, r, agora) { const pl = r.players || {}, vivos = l => ladoDe(x, l).filter(u => u === BOT || pl[u]); x.rd++;
    const hs = vivos("h"), ds = vivos("d"); if (!hs.length || !ds.length) return false; x.a = hs[(x.rd - 1) % hs.length]; x.b = ds[(x.rd - 1) % ds.length];
    x.f = "vs"; x.t = agora + N.vsMs; x.q = x.cs[(x.rd - 1) % x.cs.length]; x.us = []; x.rg = null; x.rg = novaRegra(x); x.hp = {}; x.es = {}; x.fu = {}; x.cb = {}; x.rp = {}; x.pe = {}; x.par = null; x.bf = {}; x.lv2 = {}; x.desp = {}; x.ul = {}; x.tc = {}; x.mx = {}; x.sus = {}; x.uh = null; x.hz = perigoDe(x, g);
    [x.a, x.b].forEach(u => { x.hp[u] = maxHp(g); x.fu[u] = 0; x.cb[u] = 0; x.rp[u] = 0; const p = (ELENCO[x.ch[u]] || {}).p || {}; x.es[u] = p.t === "escudo" ? p.d : 0; }); return true; }
  // o dano de uma palavra (n = letras, a = a resposta achada no banco)
  function danoDe(x, g, u, w, a, agora) { const C = ELENCO[x.ch[u]] || {}, p = C.p || {}, k = letras(w), n = k.length, forte = (x.desp || {})[u] ? 1.5 : 1, tier = (a && a.tier) || 0, raras = Math.min(3, [...k].filter(l => N.raras.includes(l)).length);
    let d = (n <= 4 ? 8 : n <= 6 ? 12 : n <= 8 ? 17 : 23) + raras * 3 + tier * 2, m = 1 + Math.min(.25, ((x.cb || {})[u] || 0) * .05);
    if (p.t === "longa" && n >= p.n) d += p.d * forte; if (p.t === "curta" && n <= p.n) d += p.d * forte; if (p.t === "rara") d += raras * p.d * forte; if (p.t === "raridade") d += tier * p.d * forte;
    if (p.t === "rapida") m += Math.min(p.max, ((x.rp || {})[u] || 0) * p.m) * forte; if (p.t === "combo") m += Math.min(p.max, ((x.cb || {})[u] || 0) * p.m) * forte; if (p.t === "baixa" && (x.hp[u] || 0) <= maxHp(g) * p.hp) m += p.m;
    if ((x.desp || {})[u]) m *= N.despertaMult; const b = (x.bf || {})[u]; if (b && b.k > 0) m *= b.m;
    const rel = (x.rl || {})[u], hz = x.hz; if (rel === "bigorna" && n >= N.pesada) m *= N.bigorna; if (rel === "laminas" && (x.hp[u] || 0) <= maxHp(g) / 2) m *= N.laminas;   // relíquias
    if (hz) { if (hz.t === "tempestade") m *= n <= 4 ? N.curtaMult : n >= 8 ? N.longaMult : 1; if (hz.t === "raio" && hz.l && k.includes(hz.l.toLowerCase())) m *= .5; if (hz.t === "alvo" && n === hz.n) m *= N.alvoMult; }   // perigos da arena
    return Math.max(1, Math.round(d * m)); }
  M.tick = (g, r) => { const agora = FB.now(), pl = r.players || {}; if (agora < g.t0) return null;
    const x = JSON.parse(JSON.stringify(g.x)), evs = []; let mudou = false; ["pe", "bf", "lv2", "desp", "ul", "tc", "es", "fu", "cb", "rp", "mx", "hp", "sus", "ap", "cw", "mg", "rl"].forEach(k => { if (!x[k]) x[k] = {}; }); if (!x.us) x.us = [];
    const fecha = fim => { if (!mudou && !evs.length) return null; if (evs.length) x.ev = { id:agora, l:evs }; const up = { x:JSON.parse(JSON.stringify(x)) }; if (fim) up.phase = "fim"; return up; };
    const treino = V(g, "rt") === "sim" && x.b === BOT, outro = u => u === x.a ? x.b : x.a, ganhaFuria = (u, n) => { const p = (ELENCO[x.ch[u]] || {}).p || {}; x.fu[u] = Math.min(100, (x.fu[u] || 0) + Math.round(n * (p.t === "furia" ? p.m : 1))); };
    const fere = (alvo, d, de) => { const e = Math.min(x.es[alvo] || 0, de && x.rl[de] === "lanca" ? Math.floor(d / 2) : d); x.es[alvo] = (x.es[alvo] || 0) - e; x.hp[alvo] = Math.max(0, (x.hp[alvo] || 0) - (d - e));
      if (x.hp[alvo] <= 0 && x.rl[alvo] === "amuleto" && !x.sus[alvo]) { x.sus[alvo] = 1; x.hp[alvo] = 1; evs.push(ev("suspiro", { u:alvo })); }   // relíquia: o último suspiro, uma vez por round
      if (x.lado[alvo] === "d" && !x.desp[alvo] && x.hp[alvo] > 0 && x.hp[alvo] < maxHp(g) * N.desperta) { x.desp[alvo] = 1; evs.push(ev("desp", { u:alvo })); } return e; };
    const fimRound = (v, motivo) => { const l = x.lado[v]; x.pl[l]++; x.f = "fimr"; x.t = agora + N.fimrMs; x.pe = {}; x.par = null; const fat = motivo === "ko" && x.uh && x.uh.u === v ? x.uh : null; if (fat) x.fatal = { u:v, w:fat.w, d:fat.d }; evs.push(ev(motivo, { u:v, lado:l, w:fat ? fat.w : "", d:fat ? fat.d : 0 })); mudou = true; };
    const fimEmpate = () => { x.emp = (x.emp || 0) + 1; x.f = "fimr"; x.t = agora + N.fimrMs; x.pe = {}; x.par = null; evs.push(ev("dko", { a:x.a, b:x.b })); mudou = true; };   /* double KO: ninguém pontua */
    // o golpe sai de vez: dano no alvo, fúria e passivas de quem bateu
    const aplica = (u, p, fator, aparou) => { const alvo = outro(u), d = Math.max(1, Math.round(p.d * (fator == null ? 1 : fator))), esc = fere(alvo, d, u), P0 = (ELENCO[x.ch[u]] || {}).p || {};
      x.pt[u] = (x.pt[u] || 0) + d; x.mx[u] = Math.max(x.mx[u] || 0, d); if (!p.s) ganhaFuria(u, N.furiaHit + Math.min(6, p.n || 0)); if (P0.t === "cura") x.hp[u] = Math.min(maxHp(g), (x.hp[u] || 0) + P0.d);
      if (!x.mg[u] || d > x.mg[u].d) x.mg[u] = { d, w:p.w || "🔥" }; if (aparou) x.ap[alvo] = (x.ap[alvo] || 0) + 1; x.uh = { u, w:p.w || "", d };
      if (x.rl[u] === "bobina" && p.r) ganhaFuria(u, p.r * N.bobina); if (x.hz && x.hz.t === "pacto") x.hp[u] = Math.min(maxHp(g), (x.hp[u] || 0) + N.pactoCura); if (x.hz && x.hz.t === "mare" && !p.s) x.hz.m = Math.max(0, x.hz.m - N.mareDesce);
      evs.push(ev("hit", { de:u, pa:alvo, d, w:p.w || "", c:(p.n >= N.pesada || p.s) ? 1 : 0, ap:aparou ? 1 : 0, es:esc, s:p.s ? 1 : 0, n:p.n || 0, v:x.hp[u] < maxHp(g) * .15 ? 1 : 0 })); mudou = true; };
    const pacto = u => { if (x.hz && x.hz.t === "pacto" && x.hp[u] > 1) x.hp[u] = Math.max(1, x.hp[u] - N.pactoErro); };
    // o golpe ficou pronto: se é pesado (e o aparar está ligado), abre a janela do rival; senão, bate
    const lanca = (u, p) => { const alvo = outro(u), livre = (x.lv2[u] || 0) > agora;
      if ((p.n >= N.pesada || p.s) && V(g, "rp") === "sim" && !x.par && !livre) { const l = "ABCDEFGILMOPRST"[Math.random() * 15 | 0], ms = EQ.celDe(alvo, r) ? N.apararCel : N.apararMs;
        x.par = { de:alvo, at:u, l, t:agora + ms, d:p.d, w:p.w || "", n:p.n || 0, s:p.s ? 1 : 0, bot:alvo === BOT && Math.random() < N.botApara ? agora + 900 : 0 }; evs.push(ev("par", { de:alvo, l })); mudou = true; }
      else aplica(u, p); };
    // uma palavra de ataque de u (hora do envio = ts)
    const ataque = (u, w, ts) => { const Q = getQ(x.q), k = normKey(w), a = Q ? acha(w, Q) : null, ka = a ? normKey(a.nome) : null;
      if (x.pe[u]) return evs.push(ev("nao", { u, m:"rgEspera", w }));
      if (!cabe(w, x.rg)) { x.cb[u] = 0; pacto(u); mudou = true; return evs.push(ev("nao", { u, m:"rgNaoRegra", w })); }
      if (!a) { x.cb[u] = 0; pacto(u); mudou = true; return evs.push(ev("nao", { u, m:"rgNaoVale", w })); }
      if (x.us.includes(k) || x.us.includes(ka)) return evs.push(ev("nao", { u, m:"rgRep", w }));
      x.us.push(k); if (ka !== k) x.us.push(ka); const P0 = (ELENCO[x.ch[u]] || {}).p || {};
      x.rp[u] = P0.t === "rapida" && agora - (x.ul[u] || 0) < P0.s ? (x.rp[u] || 0) + 1 : 0; x.ul[u] = agora;
      const p = { w:String(w).slice(0, 40), d:danoDe(x, g, u, w, a, agora), ts, n:letras(w).length, r:Math.min(3, [...letras(w)].filter(l => N.raras.includes(l)).length) }; x.cb[u] = (x.cb[u] || 0) + 1; const b = x.bf[u]; if (b && b.k > 0) { b.k--; if (!b.k) delete x.bf[u]; } mudou = true;
      const rival = outro(u), pr = x.pe[rival];
      if (pr && Math.abs(ts - pr.ts) <= N.choqueMs && !((x.lv2[u] || 0) > agora)) {                 // CHOQUE: os dois golpes no mesmo segundo
        delete x.pe[rival]; if (Math.abs(p.d - pr.d) <= 1) { ganhaFuria(u, N.furiaChoque); ganhaFuria(rival, N.furiaChoque); return evs.push(ev("clash", { tie:1, wv:p.w, wp:pr.w })); }
        const v = p.d > pr.d ? u : rival, pv = v === u ? p : pr, pp = v === u ? pr : p, d = Math.max(1, Math.round(pv.d - pp.d / 2)); fere(outro(v), d, v); x.pt[v] = (x.pt[v] || 0) + d; if (!x.mg[v] || d > x.mg[v].d) x.mg[v] = { d, w:pv.w }; x.mx[v] = Math.max(x.mx[v] || 0, d); x.cw[v] = (x.cw[v] || 0) + 1; x.uh = { u:v, w:pv.w, d }; ganhaFuria(v, N.furiaHit + N.furiaChoque);
        return evs.push(ev("clash", { v, p:outro(v), d, wv:pv.w, wp:pp.w })); }
      if ((x.lv2[u] || 0) > agora) return aplica(u, p);                                               // suprema "livre": sai na hora
      x.pe[u] = p; evs.push(ev("sai", { u })); };
    const suprema = u => { const C = ELENCO[x.ch[u]] || {}, s = C.s || {}, rival = outro(u); if ((x.fu[u] || 0) < cheiaDe(x, u)) return evs.push(ev("nao", { u, m:"rgSemFuria", w:"" }));
      x.fu[u] = treino && u !== BOT ? 100 : (s.sobra || 0); mudou = true; evs.push(ev("sup", { u, c:x.ch[u] }));
      if (s.t === "dano") lanca(u, { d:Math.round(s.d * ((x.desp || {})[u] ? N.despertaMult : 1)), n:0, s:1, w:"" });
      else if (s.t === "buff") x.bf[u] = { k:s.k, m:s.m };
      else if (s.t === "livre") x.lv2[u] = agora + s.ms;
      else if (s.t === "cura") { x.hp[u] = Math.min(maxHp(g), (x.hp[u] || 0) + s.d); if (s.a) aplica(u, { d:s.a, n:0, s:1, w:"" }); }
      else if (s.t === "rouba") { const f = Math.min(x.fu[rival] || 0, s.f); x.fu[rival] = (x.fu[rival] || 0) - f; x.fu[u] = Math.min(100, (x.fu[u] || 0) + Math.round(f / 2)); }
      else if (s.t === "escudo") x.es[u] = (x.es[u] || 0) + s.d; };

    if (x.f === "pick") { g.order.forEach(u => { const c = PALCO.novoEnvio(g, r, u); if (c && c.ch && ELENCO[c.ch] && ELENCO[c.ch].l === x.lado[u] && x.ch[u] !== c.ch) { x.ch[u] = c.ch; mudou = true; } if (c && c.rl && RELIQUIAS[c.rl] && x.lado[u] === "h" && x.rl[u] !== c.rl) { x.rl[u] = c.rl; mudou = true; } });
      if (agora >= x.t) { if (!abreRound(x, g, r, agora)) return { phase:"fim" }; mudou = true; } return fecha(); }
    if (x.f === "vs" || x.f === "fimr") g.order.forEach(u => PALCO.novoEnvio(g, r, u));   // o que foi enviado entre um round e outro é descartado (não vira golpe no round seguinte)
    if (x.f === "vs") { if (agora < x.t) return null; x.f = "luta"; x.t = agora + (g.cfg.tempo || M.tempoPad) * 1000; x.rt = agora + N.regraMs; x.ul[x.a] = x.ul[x.b] = agora; x.bt = agora + N.botDe; if (x.hz) { if (x.hz.t === "raio") x.hz.ate = agora + 4000; if (x.hz.t === "mare") x.hz.u = agora; if (x.hz.t === "nevoa") x.hz.ate = agora + N.nevoaMs; } evs.push(ev("lutem", {})); mudou = true; return fecha(); }
    if (x.f === "fimr") { if (agora < x.t) return null; const precisa = Math.floor(x.R / 2) + 1, todos = (x.emp || 0) > 0 && x.rd >= x.R,   /* teve double KO e os rounds do "melhor de" já foram jogados */
        acabou = x.pl.h >= precisa || x.pl.d >= precisa || (todos && (x.pl.h !== x.pl.d || !!x.ms)); if (!acabou && todos) x.ms = 1;   /* igual no placar: um round de morte súbita */
      if (acabou || !abreRound(x, g, r, agora)) { const v = x.pl.h >= x.pl.d ? "h" : "d"; g.order.forEach(u => { x.lv[u] = x.lado[u] === v ? 1 : 0; }); mudou = true; return fecha(true); } mudou = true; return fecha(); }
    if (x.f !== "luta") return null;
    // alguém da luta saiu da sala: o round vai pro outro lado
    for (const u of [x.a, x.b]) if (u !== BOT && !pl[u]) { evs.push(ev("wo", { u })); fimRound(outro(u), "ko"); return fecha(); }
    // os envios dos dois lutadores (quem está aparando responde ao aparar; o resto é ataque ou suprema)
    for (const u of [x.a, x.b]) { if (u === BOT) continue; const c = PALCO.novoEnvio(g, r, u); if (!c) continue; const ts = Math.max(agora - 3000, Math.min(agora, +c.ts || agora));
      if (c.sup) suprema(u);
      else if (c.w) { const w = String(c.w).replace(/\s+/g, " ").trim().slice(0, 40); if (!letras(w)) continue;
        if (x.par && x.par.de === u) { const k = letras(w), certo = k.length >= 3 && k[0] === x.par.l.toLowerCase(), p = x.par; x.par = null; if (certo) ganhaFuria(u, N.furiaAparar); aplica(p.at, p, certo ? (x.rl[u] === "espelho" ? N.apararFica / 2 : N.apararFica) : 1, certo); }
        else ataque(u, w, ts); } }
    // a torcida: cada torcida nova dá um pouco de fúria pro lutador do lado dela (com teto por round)
    g.order.forEach(u => { if (u === x.a || u === x.b || !pl[u]) return; const c = PALCO.novoEnvio(g, r, u); if (!c || !c.tc) return; const meu = x.lado[u] === "h" ? x.a : x.b; if ((x.tc[meu] || 0) >= N.torcidaMax) return;
      x.tc[meu] = (x.tc[meu] || 0) + N.furiaTorcida; ganhaFuria(meu, N.furiaTorcida); evs.push(ev("torce", { u, pa:meu })); mudou = true; });
    // a Máquina (quando o deus é o aparelho): ataca de tempos em tempos, apara às vezes e solta a suprema quando enche
    if (x.b === BOT && x.hp[BOT] > 0) { if ((x.fu[BOT] || 0) >= 100) suprema(BOT);
      else if (agora >= (x.bt || 0) && !x.pe[BOT] && !(x.par && x.par.de === BOT)) { const Q = getQ(x.q), ops = Q ? Q.lista.filter(a => a.tier <= 2 && !x.us.includes(normKey(a.nome)) && cabe(a.nome, x.rg) && letras(a.nome).length >= 3) : [];
        if (ops.length) ataque(BOT, ops[Math.random() * ops.length | 0].nome, agora); x.bt = agora + (N.botDe + Math.random() * (N.botAte - N.botDe)) * (treino ? 2 : 1); mudou = true; } }
    // aparar: a Máquina aparou, ou o tempo acabou
    if (x.par) { const p = x.par; if (p.bot && agora >= p.bot) { x.par = null; ganhaFuria(p.de, N.furiaAparar); aplica(p.at, p, N.apararFica, true); } else if (agora > p.t) { x.par = null; aplica(p.at, p); } }
    // golpes que passaram do tempo de choque: saem
    for (const u of [x.a, x.b]) { const p = x.pe[u]; if (p && agora >= p.ts + N.choqueMs + N.folgaMs) { delete x.pe[u]; lanca(u, p); } }
    // perigos da arena que andam com o relógio: o raio risca uma letra nova a cada 18 s; a maré sobe sozinha e, cheia, fere os dois
    if (x.hz && x.hz.t === "raio" && agora >= x.hz.ate) { x.hz.l = "AEIORSTLMNCPD"[Math.random() * 13 | 0]; x.hz.ate = agora + N.raioMs; evs.push(ev("raio", { l:x.hz.l })); mudou = true; }
    if (x.hz && x.hz.t === "mare") { const m0 = x.hz.m, m1 = Math.min(100, m0 + (agora - (x.hz.u || agora)) / 1000 * N.mareSobe); x.hz.u = agora; x.hz.m = m1;
      if (m1 >= 100) { x.hz.m = 0; [x.a, x.b].forEach(u => { if (x.hp[u] > 1) x.hp[u] = Math.max(1, x.hp[u] - N.mareDano); }); evs.push(ev("mare", { d:N.mareDano })); mudou = true; } else if (Math.floor(m1 / 5) !== Math.floor(m0 / 5)) mudou = true; else { x.hz.m = m0; x.hz.u = agora - (m1 - m0) / N.mareSobe * 1000; } }
    // pressão da arena, regra nova e fim do round
    for (const u of [x.a, x.b]) if (agora - (x.ul[u] || agora) > N.pressaoMs && x.hp[u] > 0) { x.ul[u] = agora; x.cb[u] = 0; x.hp[u] = Math.max(1, x.hp[u] - N.pressaoDano); evs.push(ev("press", { u, d:N.pressaoDano })); mudou = true; }
    if (agora >= (x.rt || 0)) { x.rt = agora + N.regraMs; x.rg = novaRegra(x); if (x.hz && x.hz.t === "alvo") x.hz.n = 5 + (Math.random() * 4 | 0); if (x.hz && x.hz.t === "nevoa") x.hz.ate = agora + N.nevoaMs; evs.push(ev("regra", {})); mudou = true; }
    const caiuA = x.hp[x.a] <= 0, caiuB = x.hp[x.b] <= 0;
    if (caiuA && caiuB && RAGNA_DKO_LIGADO && !x.ms) fimEmpate();
    else if (caiuA || caiuB) fimRound(caiuA ? x.b : x.a, "ko");
    else if (agora >= x.t) fimRound(x.hp[x.a] / maxHp(g) >= x.hp[x.b] / maxHp(g) ? x.a : x.b, "tempo");
    return fecha(); };
  // virei juiz no meio: os relógios abertos recomeçam (a sala pode ter ficado uns segundos sem juiz)
  M.juiz = (g, r) => { const x = JSON.parse(JSON.stringify(g.x)), agora = FB.now(); if (x.f === "luta") { Object.values(x.pe || {}).forEach(p => { p.ts = agora; }); if (x.par) x.par.t = agora + N.apararCel; Object.keys(x.ul || {}).forEach(u => { x.ul[u] = agora; }); x.rt = Math.max(x.rt || 0, agora + 4000); x.bt = agora + N.botDe; if (x.hz && x.hz.t === "mare") x.hz.u = agora; x.t = Math.max(x.t, agora + 5000); }
    else x.t = Math.max(x.t || 0, agora + 2500); return { x }; };

  /* ---------- a tela de cada um ----------
     28/12: com o js/ragnarok-arena.js carregado, a luta aparece na arena própria (bicho vestido de campeão, golpes encenados, corte de
     cena, fim de luta). Sem ele (ou com RAGNA_ARENA_LIGADA = false), fica o palco de antes. */
  const ARENA = (typeof RAGNA_ARENA !== "undefined" && RAGNA_ARENA) || null;
  function arenaSt(r, g) { const x = g.x, todos = PALCO.jogadores(r, g), mh = maxHp(g), luta = x.f !== "pick", J = u => u === BOT ? { nome:tr("rgBot"), ap:null } : todos.find(j => j.u === u) || { nome:"?", ap:null };
    const f = u => { const j = J(u); return { u, nome:j.nome, ap:j.ap, eu:u === ON.uid, ch:x.ch[u], lado:x.lado[u] || (u === x.b ? "d" : "h"), hp:(x.hp || {})[u], mh, fu:(x.fu || {})[u] || 0, desp:!!(x.desp || {})[u], pt:(x.pt || {})[u] || 0, cb:(x.cb || {})[u] | 0 }; };   // 29/12: cb = acertos seguidos (a arena mostra EMBALO e COMBO QUEBRADO)
    return { rot:{ embalo:tr("rgEmbalo", { n:"{n}" }), quebra:tr("rgQuebra") }, gid:g.gid, rd:x.rd || 0, fase:x.f, tema:luta && x.b && x.ch[x.b] ? x.ch[x.b] : "coliseu", a:luta && x.a ? f(x.a) : null, b:luta && x.b ? f(x.b) : null, banco:Object.keys(x.lado).filter(u => luta ? u !== x.a && u !== x.b : u !== ON.uid).map(f),
      eu:x.lado[ON.uid] ? { ...f(ON.uid), reliquia:(x.rl || {})[ON.uid] ? RELIQUIAS[x.rl[ON.uid]].e : "" } : null }; }
  const E = id => PALCO.el(id), fala = (k, v, alerta, ms = 2200) => { ON.rgMsgAte = performance.now() + ms; PALCO.aviso(tr(k, v), alerta); };
  function acoes() { let a = E("rgAcoes"); if (!a) { a = document.createElement("div"); a.id = "rgAcoes"; E("pcBarra").before(a); } return a; }
  function cartao(r, g, x, u, l) { const C = ELENCO[x.ch[u]] || {}, mh = maxHp(g), hp = (x.hp || {})[u], fu = (x.fu || {})[u] || 0, es = (x.es || {})[u] || 0, desp = (x.desp || {})[u];
    return `<div class="rgCard rg${l.toUpperCase()}${desp ? " rgDesp" : ""}${u === ON.uid ? " rgEu" : ""}" style="--c:${C.cor || "#fff"}">${ARENA ? `<canvas class="rgRet" data-u="${u}" width="34" height="34"></canvas>` : ""}${ARENA && window.RAGNA_LUTADORES ? `<canvas class="rgBicho" data-u="${u}" width="52" height="50"></canvas>` : ""}<i class="rgEmb">${C.e || "?"}</i><b>${esc(nomeDe(r, u))}</b><small>${tr("rgN_" + x.ch[u])} · ${tr("rgT_" + x.ch[u])}${(x.rl || {})[u] ? " · " + RELIQUIAS[x.rl[u]].e + " " + tr("rgL_" + x.rl[u]) : ""}${desp ? ` · <u>${tr("rgDespTag")}</u>` : ""}</small>
      <div class="rgHp">${ARENA ? `<u data-u="${u}"></u>` : ""}<i style="width:${hp == null ? 100 : Math.round(hp / mh * 100)}%"></i>${es ? `<s style="width:${Math.min(100, Math.round(es / mh * 100))}%"></s>` : ""}<span>${hp == null ? mh : hp}${es ? " +" + es : ""}</span></div><div class="rgFu${fu >= cheiaDe(x, u) ? " cheia" : ""}"><i style="width:${fu}%"></i></div></div>`; }
  M.envia = (t, r) => { const g = r.game, x = g.x; if (x.f !== "luta" || (x.a !== ON.uid && x.b !== ON.uid)) return false; PALCO.manda(g, { w:t.slice(0, 40), ts:FB.now() }); return true; };
  M.tela = (r, g) => { const x = g.x, eu = ON.uid, meuLado = x.lado[eu], luto = x.a === eu || x.b === eu, G = E("pcGrade"), A = acoes(), agora = FB.now(); let h = "", ha = "";
    if (ARENA) { try { ARENA.estado(arenaSt(r, g)); PALCO.cena((gg, o) => ARENA.pinta(gg, o)); } catch (e) { console.error("[ragna] arena", e); } } E("palco").classList.toggle("rgArena", !!ARENA); E("palco").classList.toggle("rgPickF", !!ARENA && x.f === "pick");
    E("pcCat").textContent = x.rd ? `${x.ms ? tr("rgSubita") : tr("rgRound", { n:x.rd })} · ${tr("rgPlacar", { a:tr("rgH"), h:x.pl.h, d:x.pl.d, b:tr("rgD") })}${x.emp ? " · " + tr("rgEmpN", { n:x.emp }) : ""}` : tr("m_ragna");
    if (x.f === "pick") { ["rgEmbE", "rgEmbD"].forEach(id => { const m = E(id); if (m) m.remove(); }); E("pcSub").textContent = meuLado ? tr("rgSeuLado", { l:tr(meuLado === "h" ? "rgH" : "rgD") }) : tr("rgAssiste"); const meu = x.ch[eu];
      h = meuLado ? DO_LADO(meuLado).map(k => `<button type="button" class="rgPick${k === meu ? " on" : ""}" data-c="${k}" style="--c:${ELENCO[k].cor}"><i>${ELENCO[k].e}</i><b>${tr("rgN_" + k)}</b></button>`).join("") : "";
      if (meuLado === "h") h += `<div class="rgRel"><small>${tr("rgRel")}</small>` + Object.keys(RELIQUIAS).map(k => `<button type="button" class="rgRelB${k === (x.rl || {})[eu] ? " on" : ""}" data-r="${k}"><i>${RELIQUIAS[k].e}</i><b>${tr("rgL_" + k)}</b></button>`).join("") + `</div>`;
      E("pcResta").classList.add("rgDesc"); E("pcResta").innerHTML = meu ? `<b>${tr("rgN_" + meu)}</b> · ${tr("rgP_" + meu)}<br>🔥 ${tr("rgS_" + meu)}${(x.rl || {})[eu] ? `<br>${RELIQUIAS[x.rl[eu]].e} <b>${tr("rgL_" + x.rl[eu])}</b>: ${tr("rgLd_" + x.rl[eu])}` : ""}` : "";
      PALCO.mostra({ jog:PALCO.jogadores(r, g), vez:null, ini:g.t0, fim:x.t }); PALCO.campo(false, tr("rgEscolha", { s:Math.max(0, Math.ceil((x.t - agora) / 1000)) })); PALCO.aviso(tr("rgEscolha", { s:Math.max(0, Math.ceil((x.t - agora) / 1000)) })); if (ARENA) { try { E("pcIn").blur(); } catch (e) {} } }
    else { const Q = getQ(x.q); E("pcSub").innerHTML = `${esc(Q ? (CFG.lang === "en" && Q.en ? Q.en : Q.q) : "…")} <em class="rgRegra">${x.hz && x.hz.t === "nevoa" && x.f === "luta" && agora < x.hz.ate ? "? ? ?" : esc(regraTxt(x.rg))}</em>${x.hz ? `<em class="rgPerigo">${esc(tr("rgZ_" + x.hz.t, { l:x.hz.l || "…", m:Math.round(x.hz.m || 0), n:x.hz.n }))}</em>` : ""}`;
      if (x.hz && x.hz.t === "nevoa" && x.f === "luta" && agora < x.hz.ate) { clearTimeout(ON.rgNev); ON.rgNev = setTimeout(() => { try { const G2 = ON && ON.room && ON.room.game; if (G2 && G2.modo === ID && PALCO.on()) M.tela(ON.room, G2); } catch (e) {} }, x.hz.ate - agora + 80); }
      h = cartao(r, g, x, x.a, "h") + `<div class="rgVs">VS</div>` + cartao(r, g, x, x.b, "d");
      const todos = PALCO.jogadores(r, g), de = u => u === BOT ? { u:BOT, nome:tr("rgBot"), ap:null, eu:false, cel:false, vidas:0, max:0, fora:false } : todos.find(j => j.u === u) || { u, nome:"?", ap:null, eu:false, cel:false, vidas:0, max:0, fora:true };
      PALCO.mostra({ jog:[de(x.a), de(x.b)], vez:null, ini:x.f === "luta" ? x.t - (g.cfg.tempo || M.tempoPad) * 1000 : 0, fim:x.f === "luta" ? x.t : 0, pausa:x.f !== "luta" });
      if (!ARENA) [["E", x.a], ["D", x.b]].forEach(([l, u]) => { let m = E("rgEmb" + l); if (!m) { m = document.createElement("i"); m.id = "rgEmb" + l; m.className = "rgAura rgAura" + l; E("palco").appendChild(m); } const C = ELENCO[x.ch[u]] || {}; m.textContent = C.e || ""; m.style.setProperty("--c", C.cor || "#fff"); m.classList.toggle("rgDesp", !!(x.desp || {})[u]); });
      const par = x.f === "luta" && x.par, aparo = par && par.de === eu, saindo = x.f === "luta" && (x.pe || {})[eu];
      const faixa = x.f !== "luta" ? "" : aparo ? `<b class="rgAlerta">${tr("rgApare", { l:par.l })}</b>` : par ? tr("rgAparaEle", { a:esc(nomeDe(r, par.de)) }) : saindo ? tr("rgSai") : "";
      E("pcResta").classList.toggle("rgDesc", !!ARENA && x.f === "vs"); E("pcResta").innerHTML = ARENA && x.f === "fimr" ? "" : x.f !== "luta" ? `${tr("rgN_" + x.ch[x.a])}: ${tr("rgP_" + x.ch[x.a])}<br>${tr("rgN_" + x.ch[x.b])}: ${tr("rgP_" + x.ch[x.b])}` : ARENA ? "" : faixa;
      if (ARENA && faixa) ha = `<div class="rgFaixa${aparo ? " apare" : ""}">${faixa}</div>`;
      PALCO.campo(x.f === "luta" && luto, luto ? tr(aparo ? "rgApare" : "rgDica", { l:par && par.l }) : tr(meuLado ? "rgTorce" : "rgAssiste"));
      if (x.f === "luta" && luto) ha += `<button type="button" class="btn rgSup${(x.fu[eu] || 0) >= cheiaDe(x, eu) ? " cheia" : ""}" id="rgSupB"${(x.fu[eu] || 0) >= cheiaDe(x, eu) ? "" : " disabled"}>${tr("rgSuprema")} <small>${esc(tr("rgS_" + x.ch[eu]).split(":")[0])}</small></button>`;
      else if (x.f === "luta" && meuLado) ha += `<button type="button" class="btn rgTor" id="rgTorB">${tr("rgTorcer")}</button>`;
      if (x.f === "vs") PALCO.aviso(tr("rgVs", { a:tr("rgN_" + x.ch[x.a]), b:tr("rgN_" + x.ch[x.b]) })); else if (x.f === "luta" && (!ON.rgMsgAte || performance.now() > ON.rgMsgAte)) PALCO.aviso(luto ? "" : tr(meuLado ? "rgTorce" : "rgAssiste")); }
    if (G.dataset.h !== h) { G.dataset.h = h; G.innerHTML = h; G.className = x.f === "pick" ? "rgPicks" : "rgPlacar"; G.onclick = e => { const b = e.target.closest(".rgPick"), rb = e.target.closest(".rgRelB"); if ((b || rb) && ON.room.game.x.f === "pick") { PALCO.manda(ON.room.game, b ? { ch:b.dataset.c } : { rl:rb.dataset.r }); try { SOM.clique(); } catch (e2) {} } }; }
    if (ARENA && x.f !== "pick") { try { const st = arenaSt(r, g); G.querySelectorAll("canvas.rgRet").forEach(cv => { const J = cv.dataset.u === x.a ? st.a : st.b; const k = J && J.ch ? J.ch + "|" + ((J.ap || {}).bicho || "") + (J.desp ? "|d" : "") : ""; if (k && cv.dataset.k !== k) { cv.dataset.k = k; ARENA.retrato(cv, J); } });
        G.querySelectorAll("canvas.rgBicho").forEach(cv => { const J = cv.dataset.u === x.a ? st.a : st.b, k = J ? JSON.stringify(J.ap || 0) : ""; if (J && cv.dataset.k !== k && ARENA.selo(cv, J)) cv.dataset.k = k; });   /* 29/12: o bicho do jogador ao lado do nome */
        const TR = ON.rgTr || (ON.rgTr = {}), mh = maxHp(g), t = performance.now(); G.querySelectorAll(".rgHp u").forEach(el => { const u = el.dataset.u, alvo = Math.round(((x.hp || {})[u] == null ? mh : x.hp[u]) / mh * 100); let Tt = TR[u]; if (!Tt || Tt.rd !== x.rd || Tt.gid !== g.gid) Tt = TR[u] = { de:alvo, para:alvo, t0:t, rd:x.rd, gid:g.gid };
          const pos = () => Tt.de + (Tt.para - Tt.de) * Math.max(0, Math.min(1, (t - Tt.t0 - 350) / 900)); if (alvo !== Tt.para) { const p = pos(); Tt.de = Math.max(alvo, p); Tt.para = alvo; Tt.t0 = t; }
          const falta = Math.max(0, Tt.t0 + 1250 - t), esp = Math.max(0, Tt.t0 + 350 - t); el.style.transition = "none"; el.style.width = pos() + "%"; void el.offsetWidth; el.style.transition = `width ${Math.max(0, falta - esp)}ms linear ${esp}ms`; el.style.width = Tt.para + "%"; }); } catch (e) { console.error("[ragna] placar", e); } }
    if (A.dataset.h !== ha) { A.dataset.h = ha; A.innerHTML = ha; A.onclick = e => { const G2 = ON && ON.room && ON.room.game; if (!G2) return;
      if (e.target.closest("#rgSupB")) { PALCO.manda(G2, { sup:1, ts:FB.now() }); try { SOM.clique(); } catch (e2) {} }
      else if (e.target.closest("#rgTorB")) { const t = performance.now(); if (t - (ON.rgTorT || 0) < 1000) return; ON.rgTorT = t; ON.rgTc = (ON.rgTc || 0) + 1; PALCO.manda(G2, { tc:ON.rgTc }); voaH("📣", x.lado[ON.uid] === "h" ? "E" : "D", true); try { SOM.clique(); } catch (e2) {} } }; } };
  // o que voa na tela: o golpe (emblema do campeão) e o número do dano
  function voaH(txt, para, sobe) { const p = E("palco"); if (!p) return; const d = document.createElement("i"); d.className = "rgVoa " + (sobe ? "rgSobe" + para : "rgVai" + para); d.textContent = txt; p.appendChild(d); setTimeout(() => d.remove(), 1100); }
  // o arauto (narrador): uma frase curta em cima da arena, que some sozinha
  function narra(k) { const p = E("palco"); if (!p) return; let n = E("rgNarra"); if (!n) { n = document.createElement("div"); n.id = "rgNarra"; p.appendChild(n); } n.textContent = tr("rgNr_" + k); n.classList.remove("on"); void n.offsetWidth; n.classList.add("on"); clearTimeout(ON.rgNarT); ON.rgNarT = setTimeout(() => n.classList.remove("on"), 2400); }
  // corte de cena da suprema: uma faixa atravessa a tela com o emblema, o campeão e o nome do golpe (não para o relógio)
  function corte(u, c, lado) { const p = E("palco"), C = ELENCO[c]; if (!p || !C) return; try { if (V6.calmo()) return; } catch (e) {} /* no modo calmo, só a frase e o arauto */ const d = document.createElement("div"); d.className = "rgCorte rgCorte" + lado; d.style.setProperty("--c", C.cor);
    d.innerHTML = `<i>${C.e}</i><b>${esc(tr("rgN_" + c).toUpperCase())}</b><span>${esc(tr("rgS_" + c).split(":")[0].toUpperCase())}</span>`; p.appendChild(d); setTimeout(() => d.remove(), 900); }
  function numeroH(txt, lado, cor) { const p = E("palco"); if (!p) return; const d = document.createElement("b"); d.className = "rgNum rgNum" + lado; d.textContent = txt; if (cor) d.style.color = cor; p.appendChild(d); setTimeout(() => d.remove(), 1300); }
  M.evento = (pac, r, g) => { const x = g.x, ladoTela = u => u === x.a ? "E" : "D", AR = ARENA, voa = AR ? () => {} : voaH, numero = AR ? () => {} : numeroH, fxP = AR ? () => {} : (k, o) => PALCO.fx(k, o), lista = pac.l || [], RS = AR && typeof RAGNA_SOM !== "undefined" && RAGNA_SOM, somV = RS ? () => {} : k => SOM.pousa(k);
    lista.forEach((e, i) => setTimeout(() => { try { if (!PALCO.on()) return; const a = e.u ? nomeDe(r, e.u) : "", emb = u => (ELENCO[x.ch[u]] || {}).e || "✦";
      if (AR) { try { if (e.k === "hit") AR.golpe({ de:e.de, pa:e.pa, d:e.d, crit:!!e.c, apar:!!e.ap, sup:!!e.s, txtCrit:tr("rgCritT"), txtApar:tr("rgAparT") });
          else if (e.k === "clash") { AR.choque({ a:x.a, b:x.b, txt:tr("rgChoqueT") }); if (!e.tie) AR.agenda(330, () => AR.leva(e.p, e.d, "#ff8a4a")); }
          else if (e.k === "sup") { AR.suprema({ u:e.u, nome:tr("rgN_" + e.c), tec:tr("rgS_" + e.c).split(":")[0] }); if (!lista.some(q => q.k === "hit" && q.s && q.de === e.u)) AR.agenda(840, () => AR.desperta(e.u)); }
          else if (e.k === "desp") AR.desperta(e.u); else if (e.k === "suspiro") AR.suspiro(e.u); else if (e.k === "mare") { AR.leva(x.a, e.d, "#5fd0e8"); AR.leva(x.b, e.d, "#5fd0e8"); } else if (e.k === "raio") AR.clarao(.4); else if (e.k === "press") AR.leva(e.u, e.d, "#b58cff");
          else if (e.k === "dko") { if (AR.dko) AR.dko({ a:e.a, b:e.b, tit:tr("rgDkoT"), esq:`${tr("rgH")} ${x.pl.h}`, dir:`${x.pl.d} ${tr("rgD")}`, sub:tr("rgDkoSub") }); }
          else if (e.k === "ko" || e.k === "tempo") { const per = e.u === x.a ? x.b : x.a, euP = per === ON.uid, euV = e.u === ON.uid; AR.ko({ per, ven:e.u, lado:e.lado, w:e.k === "ko" ? e.w : "", euPerdi:euP, euVenci:euV, tit:tr(euP ? "rgDerrota" : euV ? "rgVitoria" : e.lado === "h" ? "rgRoundH" : "rgRoundD"), fin:ch => { const k = "rgFin_" + ch, v = tr(k); return v && v !== "undefined" ? v : ""; }, sub:euP && e.w ? tr("rgTeDerrubou", { w:e.w }) : tr(e.lado === "h" ? "rgSubH" : "rgSubD") }); } } catch (er) { console.error("[ragna] arena", er); } }
      if (e.k === "hit") { voa(e.s ? "🔥" : emb(e.de), ladoTela(e.pa)); setTimeout(() => { fxP("dano", { u:e.pa }); numero("-" + e.d, ladoTela(e.pa), e.ap ? "#7af0ff" : e.c ? "#ffd257" : null); try { somV(e.c ? 4 : 2); } catch (e2) {} }, 320);
        fxP("ok", { u:e.de }); fala(e.ap ? "rgAparou" : "rgHit", { a:nomeDe(r, e.ap ? e.pa : e.de), w:e.w || "🔥", d:e.d }, false, 2000); if (e.ap) narra("aparou"); else if (e.n >= 9) narra("grande"); else if (e.v) narra("virada"); }
      else if (e.k === "clash") { voa("💥", "M"); try { somV(5); } catch (e2) {} if (e.tie) { fala("rgEmpate", {}, false, 2200); narra("empate"); } else { setTimeout(() => { fxP("dano", { u:e.p }); numero("-" + e.d, ladoTela(e.p), "#ff8a4a"); }, 300); fala("rgChoque", { w:e.wv, d:e.d }, false, 2400); } }
      else if (e.k === "sup") { voa("🔥", ladoTela(e.u) === "E" ? "D" : "E"); try { if (!RS) (SOM.urro || SOM.pousa)(5); } catch (e2) {} fala("rgSup", { a, s:tr("rgS_" + e.c).split(":")[0] }, true, 2600); if (!AR) corte(e.u, e.c, ladoTela(e.u)); narra("sup"); }
      else if (e.k === "desp") { try { if (!RS) (SOM.urro || SOM.erro)(); } catch (e2) {} fxP("ok", { u:e.u }); fala("rgDesp", { a }, true, 2600); narra("desp"); }
      else if (e.k === "suspiro") { fxP("ok", { u:e.u }); fala("rgSuspiro", { a }, true, 2600); narra("suspiro"); }
      else if (e.k === "mare") { [x.a, x.b].forEach(u => fxP("dano", { u })); fala("rgMare", { d:e.d }, true, 2200); }
      else if (e.k === "raio") { voa("⚡", "M"); fala("rgRaio", { l:e.l }, false, 2000); }
      else if (e.k === "par") { try { SOM.conta && SOM.conta(false); } catch (e2) {} }
      else if (e.k === "press") { fxP("dano", { u:e.u }); numero("-" + e.d, ladoTela(e.u), "#b58cff"); if (e.u === ON.uid) { fala("rgPress", { a, d:e.d }, true, 1800); narra("press"); } }
      else if (e.k === "regra") { try { SOM.conta && SOM.conta(false); } catch (e2) {} fala("rgNovaRegra", { r:regraTxt(g.x.rg) }, false, 1800); }
      else if (e.k === "nao" && e.u === ON.uid) { try { SOM.erro(); } catch (e2) {} fala(e.m, { w:e.w, r:regraTxt(g.x.rg) }, true, 1800); }
      else if (e.k === "torce") voa("📣", ladoTela(e.pa), true);
      else if (e.k === "lutem") { try { SOM.conta && SOM.conta(true); } catch (e2) {} fala("rgLutem", {}, false, 1200); narra("lutem"); }
      else if (e.k === "wo") fala("rgWo", { a }, true, 3000);
      else if (e.k === "dko") { try { somV(5); } catch (e2) {} fxP("dano", { u:e.a }); fxP("dano", { u:e.b }); ON.rgMsgAte = performance.now() + 3400; PALCO.aviso(tr("rgDko"), false); }
      else if (e.k === "ko" || e.k === "tempo") { try { somV(5); } catch (e2) {} fxP("ok", { u:e.u }); ON.rgMsgAte = performance.now() + 3400; PALCO.aviso(tr(e.k === "ko" ? "rgKo" : "rgPorTempo", { a }) + (e.w ? tr("rgFatal", { w:e.w, d:e.d }) : ""), false); } } catch (err) { console.error("[ragna] evento", err); } }, i * 260 + (AR && lista.slice(0, i).some(q => q.k === "sup") ? 820 : 0))); };
  M.sai = () => { if (ON) { ON.rgMsgAte = 0; ON.rgTc = 0; } const a = PALCO.el("rgAcoes"); if (a) { a.innerHTML = ""; a.dataset.h = ""; } ["rgEmbE", "rgEmbD", "rgNarra"].forEach(id => { const m = PALCO.el(id); if (m) m.remove(); }); { const pr = PALCO.el("pcResta"); if (pr) pr.classList.remove("rgDesc"); const pp = PALCO.el("palco"); if (pp) pp.classList.remove("rgArena", "rgPickF"); try { PALCO.cena(null); } catch (e) {} } if (ON) { clearTimeout(ON.rgNev); clearTimeout(ON.rgNarT); } const G = PALCO.el("pcGrade"); if (G) { G.onclick = null; G.dataset.h = ""; } };
  try { PALCO.modo(M); } catch (e) { console.error("[ragna]", e); return; }
  // o cartaz do resultado, desenhado na hora num canvas e baixado como PNG (pra mandar no grupo)
  function cartaz(r, g) { const x = g.x, pl = r.players || {}, W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H; const k = c.getContext("2d"), nome = u => u === BOT ? tr("rgBot") : (pl[u] || {}).name || "?", fonte = (() => { try { return getComputedStyle(document.body).fontFamily; } catch (e) { return "monospace"; } })();
    const T = (t, x0, y, px, cor, al) => { k.font = `${px}px ${fonte}`; k.textAlign = al || "center"; k.fillStyle = "#000"; k.fillText(t, x0 + 4, y + 4); k.fillStyle = cor; k.fillText(t, x0, y); }, venceu = x.pl.h >= x.pl.d ? "h" : "d";
    ["#0b1026", "#161f42", "#2a1a4a", "#4a1f3a"].forEach((cor, i) => { k.fillStyle = cor; k.fillRect(0, i * H / 4, W, H / 4 + 1); }); k.fillStyle = "#ffd257"; k.fillRect(40, 40, W - 80, 8); k.fillRect(40, H - 48, W - 80, 8);
    T("RAGNAROK", W / 2, 150, 96, "#ffd257"); T(`${tr("rgH")}  ${x.pl.h} × ${x.pl.d}  ${tr("rgD")}`, W / 2, 250, 52, "#f5e9d6"); T(tr(venceu === "h" ? "rgFimH" : "rgFimD", { h:x.pl.h, d:x.pl.d }).split(" · ")[0], W / 2, 330, 40, venceu === "h" ? "#7af0ff" : "#ff8a4a");
    const ids = Object.keys(x.lado), col = l => ids.filter(u => x.lado[u] === l).sort((a, b) => (x.pt[b] || 0) - (x.pt[a] || 0)).slice(0, 5);
    [["h", 60, "left"], ["d", W - 60, "right"]].forEach(([l, x0, al]) => { T(tr(l === "h" ? "rgH" : "rgD"), x0, 440, 40, l === "h" ? "#7af0ff" : "#ff8a4a", al); col(l).forEach((u, i) => { const C = ELENCO[x.ch[u]] || {}; T(`${C.e || ""} ${nome(u)}`.slice(0, 20), x0, 510 + i * 86, 34, "#fff", al); T(`${tr("rgN_" + x.ch[u])} · ${x.pt[u] || 0}`, x0, 548 + i * 86, 24, C.cor || "#ccc", al); }); });
    const top = (o, v) => { let m = null; Object.keys(o || {}).forEach(u => { if (!m || v(o[u]) > v(o[m])) m = u; }); return m; }, mg = top(x.mg, e => e.d), ap = top(x.ap, e => e), cw = top(x.cw, e => e); let y = Math.min(1000, Math.max(700, 510 + Math.max(col("h").length, col("d").length) * 86 + 110));
    const medalha = (rot, txt) => { T(rot, W / 2, y, 28, "#ffd257"); T(txt, W / 2, y + 44, 36, "#fff"); y += 108; };
    if (x.fatal && x.fatal.w) medalha(tr("rgDeicida"), `“${x.fatal.w}” · ${x.fatal.d}`); else if (mg) medalha(tr("rgMaior"), `${nome(mg)}: “${x.mg[mg].w}” · ${x.mg[mg].d}`);
    if (ap) medalha(tr("rgReiAparar"), `${nome(ap)} (${x.ap[ap]})`); else if (cw) medalha(tr("rgMonstro"), `${nome(cw)} (${x.cw[cw]})`);
    T("toupix", W / 2, H - 70, 26, "#b9a27c"); return c; }
  function baixa(r, g) { const c = cartaz(r, g); c.toBlob(async b => { if (!b) return;
      try { const f = new File([b], "ragnarok-toupix.png", { type:"image/png" }); if (innerWidth < 700 && navigator.canShare && navigator.canShare({ files:[f] })) { await navigator.share({ files:[f], title:"Ragnarok · Toupix" }); return; } } catch (e) { if (e && e.name === "AbortError") return; }   // 28/12: no celular, abre o "compartilhar" do aparelho (onde baixar arquivo costuma falhar); se não der, baixa como antes
      const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "ragnarok-toupix.png"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); }, "image/png"); return c; }
  // a tela final: quem venceu foi um LADO (o ranking de baixo mostra o dano de cada um)
  const fim0 = oFimTela;
  oFimTela = function(r) { const g0 = r && r.game;
    if (ARENA && g0 && g0.modo === ID && g0.x && g0.x.pl && ON) {   // 28/12: antes da tela final, o pódio na arena (toque, Espaço ou Enter pula; some sozinho em 4 s)
      if (ON.rgPodFrente && ON.rgPodGid === g0.gid && document.getElementById("rgPodio")) return; if (ON.rgPodGid !== g0.gid) { ON.rgPodGid = g0.gid; ON.rgPodFrente = true; try { const x = g0.x, st = arenaSt(r, g0), venceu = x.pl.h >= x.pl.d ? "h" : "d", time = [st.a, st.b].concat(st.banco).filter(j => j && j.ch);
          ARENA.podio({ time, venceu, tema:st.tema, tit:tr(venceu === "h" ? "rgPodH" : "rgPodD"), placar:`${tr("rgH")} ${x.pl.h} × ${x.pl.d} ${tr("rgD")}`, pular:tr("rgPular"), fica:true, some:() => { try { const o2 = document.getElementById("oFim"); return !ON || !ON.room || !ON.room.game || ON.room.game.phase !== "fim" || ON.room.game.gid !== g0.gid || (ON.rgFimVisto && (!o2 || o2.classList.contains("hide"))); } catch (e) { return true; } }, aoFim:() => { if (ON) { ON.rgFimVisto = 0; ON.rgPodFrente = false; } setTimeout(() => { if (ON) ON.rgFimVisto = 1; }, 900); try { if (ON && ON.room && ON.room.game && ON.room.game.phase === "fim" && ON.room.game.gid === g0.gid) oFimTela(ON.room); } catch (e) {} } }); return; } catch (e) { console.error("[ragna] pódio", e); } } }
    const ret = fim0.apply(this, arguments); try { const g = r.game; const velho = document.getElementById("rgCartazB"); if (velho) velho.remove();
      if (g && g.modo === ID && g.x && g.x.pl) { $("oFimT").textContent = tr(g.x.pl.h >= g.x.pl.d ? "rgFimH" : "rgFimD", { h:g.x.pl.h, d:g.x.pl.d });
        const b = document.createElement("button"); b.type = "button"; b.id = "rgCartazB"; b.className = "btn"; b.textContent = tr("rgCartaz"); b.onclick = () => { try { baixa(ON.room, ON.room.game); } catch (e) { console.error("[ragna] cartaz", e); } }; $("oFimT").insertAdjacentElement("afterend", b); } } catch (e) {} return ret; };
  window.RAGNA_CARTAZ = cartaz;   // pra conferir no console: document.body.appendChild(RAGNA_CARTAZ(ON.room, ON.room.game))
})();
