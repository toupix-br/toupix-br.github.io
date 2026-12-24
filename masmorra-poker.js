/* ================= MASMORRA · SÓ CHEFÕES, COM MÃO DE PÔQUER (24/12/2026, pedido do quito) =================
   A regra, sem tela e sem banco: só contas (irmã do masmorra-juntos.js, que é a versão com portas e continua no jogo; quem escolhe é MASM_VERSAO,
   no js/masmorra-mesa.js). O celular do LÍDER chama proxFase() e grava o resultado em game.m; um líder novo continua do mesmo ponto.
   Cada andar é um chefão. A luta tem rodadas: "luta" (uma pergunta pra sala toda; cada resposta certa vira uma CARTA da cor da raridade dela)
   → "mao" (o melhor combo da mesa bate junto, multiplicado; as cartas que sobram batem sozinhas) → outra rodada, ou "res" (venceram)
   → "rol" (caça-níqueis, a cada ROLETA_CADA chefões: 3 itens, a sala vota) → "sorte" (o mais votado vale pra todos) → "desce" → outro chefão.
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
  const VIDA_CALMA = 6, VIDA_SOBE = 1.25, vidaChefe = (n, a) => Math.round((n <= 1 ? 110 : n <= 4 ? [380, 650, 850][n - 2] : 850 + 240 * (n - 4)) * (1 + (n <= 1 ? 0.15 : 0.1) * (Math.min(a, VIDA_CALMA) - 1)) * VIDA_SOBE ** Math.max(0, a - VIDA_CALMA) / 10) * 10;
  /* A MIRA (24/12, pro chefão atacar em toda rodada): alvosDe = em quantos ele mira: metade da sala no começo, e mais gente a cada andar depois do CALMA. Quem foi mirado menos vezes na partida (m.mk) vai primeiro, pra não cair sempre na mesma pessoa.
     defesa = a raridade que segura o golpe: RARA ou melhor, em qualquer andar (pedido do quito: pedir ÉPICA ou MÍTICA ficava difícil demais). O que aperta com os andares é o relógio (segDe) e a quantidade de gente na mira. */
  const CALMA = 5, alvosDe = (n, a) => Math.min(n, Math.max(1, Math.round(n * (0.5 + 0.05 * Math.max(0, (a || 1) - CALMA))))), defesa = m => alguem(m, "elmo") ? 0 : 1;
  const deu = (x, u) => x[1] === u || (x[2] || []).includes(u);   // a resposta repetida bate uma vez só, mas vale como carta (e como defesa) pra todos que deram
  const segurou = (m, g, u) => Object.values(g || {}).some(x => deu(x, u) && x[0] >= defesa(m));
  function mira(mk, vivos, rnd, a, todos) {   // todos = ele está enfurecido
    const n = { ...(mk || {}) }, L = vivos.map(u => [n[u] | 0, rnd(), u]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, todos ? vivos.length : alvosDe(vivos.length, a)).map(x => x[2]);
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
     foice = com FOICE da vida ou menos, ele cai na hora · presas = quem tem carta numa TRINCA ou melhor ganha 1 ❤, uma vez por chefão (m.ar = quem já ganhou neste) · elmo = até a COMUM defende · bumerangue = BUMERANGUE do golpe bate de novo */
  const ROLETA_CADA = 2, ITENS = ["escudo", "veneno", "forca", "carta", "vida", "tempo", "trevo", "coroa", "bomba", "calice", "gelo", "fenix",
    "raio", "dado", "espelho", "armadura", "capa", "lupa", "martelo", "diamante", "pimenta", "foice", "amuleto", "presas", "elmo", "bumerangue"];
  const OPCOES = 3, VENENO = 0.08, FORCA = 1.5, TEMPO = 8, COROA = 1, BOMBA = 0.1, ESPELHO = 0.06, CAPA = 0.4, PIMENTA = 12, FOICE = 0.15, FOICE_MAIS = 0.05, BUMERANGUE = 0.25;
  const VIDAS_TETO = 9, MAXIMO = { escudo: 3, veneno: 2, forca: 3, carta: 2, tempo: 2, trevo: 1, coroa: 3, bomba: 3, calice: 1, gelo: 2, fenix: 2, raio: 2, dado: 2, espelho: 2, armadura: 3, capa: 2, lupa: 1, martelo: 2, diamante: 2, pimenta: 3, foice: 2, amuleto: 2, presas: 1, elmo: 1, bumerangue: 3 };
  const SO_VIDAS = ["escudo", "vida", "calice", "gelo", "fenix", "armadura", "capa", "presas", "elmo"];   // não servem pra nada com vidas infinitas
  const item = (m, u, k) => ((m.it || {})[u] || {})[k] | 0, nivel = (m, k) => Math.max(0, ...Object.keys(m.it || {}).map(u => item(m, u, k))), alguem = nivel;   // nivel = o item que vale pra mesa toda (todo mundo da sala ganha junto): o maior nível que alguém tem

  /* PODER DE CADA CHEFÃO (24/12, pedido do quito): uma regra só dele, que vale a luta inteira. Vai em game.m.po (o id do chefão). Os textos ficam no js/masmorra-mesa.js (PODER_TXT).
     hp = multiplica a vida dele, pra luta durar o mesmo que as outras (acertado por simulação); quem tira uma carta por pessoa tem menos vida em sala grande, onde cada um joga só 2. O resto é o que muda:
     pedra = a carta mais forte da mesa não bate · casca = COMUM não bate · gelo / pede = sorteia uma raridade por rodada (px): congelada não bate / pedida dobra o golpe
     bebe = a carta mais fraca de cada um (com 2 ou mais) não bate e vira vida pra ele · solo = quanto valem as cartas fora do combo · olho = a carta mais forte bate em dobro
     poucas = com menos cartas que m.mi, o golpe cai pela metade · troca = COMUM é a mais forte e ULTRA a mais fraca · cura = parte da vida que ele recupera por rodada
     carvao = quem só jogar COMUM perde 1 vida · furia = rodada em que ele enfurece · seg = segundos da rodada · menos = cartas a menos por pessoa · volta = levanta uma vez com essa parte da vida
     tres = 3 raridades diferentes na mesa fazem o golpe bater TRES a mais, e uma só corta pela metade · agarra = quem apanhar da mira joga 2 cartas a menos na rodada seguinte (m.ag) · renasce = volta com essa parte da vida, até 2 vezes, se o golpe final for menor que uma trinca
     casco = quanto o golpe multiplica na 1ª, na 2ª e da 3ª rodada em diante · fome = repetir o combo da rodada anterior (m.ul) corta o golpe pela metade · ferrao = quanto da vida dele volta por pessoa que ele acerta (conta até 2)
     tela = só muda o que se vê (some a raridade, a pergunta ou o que a pessoa digita; enigma = a pergunta chega em símbolos e vai se revelando) */
  const PODER = {
    medusa: { hp: 0.68, pedra: 1 }, minotauro: { hp: 0.95, solo: 0.5 }, ness: { hp: 0.68, seg: 17 }, krampus: { hp: 1, carvao: 1 }, ciclope: { hp: 1.2, olho: 1 }, centimano: { hp: 1, poucas: 1 },
    kitsune: { hp: 1, tela: "raridade" }, kappa: { hp: 1.5, pede: 1 }, hidra: { hp: 0.8, cura: 0.06 }, cerbero: { hp: 0.85, furia: 4 }, tengu: { hp: 0.8, menos: 1 }, mapinguari: { hp: 0.75, casca: 1 },
    pegrande: { hp: 0.8, gelo: 1 }, chupacabra: { hp: 0.85, bebe: 1 }, mula: { hp: 1, tela: "pergunta" }, boitata: { hp: 0.8, tela: "digita" }, cuca: { hp: 1.6, troca: 1 }, corposeco: { hp: 0.72, volta: 0.25 }, esfinge: { hp: 0.9, tela: "enigma" },
    quimera: { hp: 1.3, tres: 1 }, kraken: { hp: 0.8, agarra: 2 }, fenix: { hp: 0.75, renasce: 0.25 }, golem: { hp: 0.9, casco: [0.5, 1, 1.5] }, wendigo: { hp: 0.85, fome: 1 }, manticora: { hp: 0.9, ferrao: 0.08 } };
  const TROCADO = [40, 32, 25, 20, 15, 10], TRES = 1.5, NADA = {};   // na Cuca: o dano de COMUM a ULTRA
  const poder = m => (m && PODER[m.po]) || NADA;
  const furiaDe = m => poder(m).furia || FURIA, 
    // segundos da rodada: do andar CALMA em diante, 1 a menos por andar, até SEG_MIN. Na Raiva do Cérbero, sozinho, ele não tem mais ninguém pra mirar: o que encurta é o tempo
    SEG_MIN = 12, segDe = m => Math.max(SEG_MIN, (poder(m).seg || (m.so && poder(m).furia <= m.rd ? 17 : LUTA_MS / 1000)) - Math.max(0, (m.a || 1) - CALMA)), lutaMs = m => (segDe(m) + TEMPO * nivel(m, "tempo")) * 1000;
  const sorteiaPx = (P, rnd) => P.gelo ? Math.floor(rnd() * 4) : P.pede ? 1 + Math.floor(rnd() * 3) : null;   // nunca uma rara demais
  const minimo = n => Math.ceil(n * cota(n) / 2);
  const cotaDe = (m, u) => Math.max(1, (m.n || 2) - (poder(m).menos || 0) - ((m.ag || {})[u] === m.rd ? poder(m).agarra | 0 : 0)) + item(m, u, "carta");

  // o TREVO e o DADO; na Cuca não valem, porque lá a COMUM é a mais forte. O dado sai da resposta (k) e da rodada, então dá o mesmo em todo celular
  const cai = (m, k) => { let h = m.a * 7919 + m.rd * 104729; for (const c of String(k)) h = Math.imul(h ^ c.charCodeAt(0), 2654435761) >>> 0; return (h >>> 7) % 3; };
  const sobe = (m, u, t, k) => { if (poder(m).troca) return t; if (t === 0 && item(m, u, "trevo")) t = 1; return t < 5 && cai(m, k) < item(m, u, "dado") ? t + 1 : t; };
  const frio = m => m.rd <= nivel(m, "gelo");

  // o combo que mais tira vida, e o resto bate sozinho. val(k) = dano da carta k. Devolve { i, c: cartas do combo, s: as que sobram, b: soma do combo, dc, di, d }
  function melhorMao(g, val) {
    const ks = Object.keys(g || {}); if (!ks.length) return null; val = val || (k => VALOR[g[k][0]]);
    const por = [[], [], [], [], [], []]; ks.forEach(k => { if (por[g[k][0]]) por[g[k][0]].push(k); }); por.forEach(L => L.sort((a, b) => val(b) - val(a)));
    let m = { i: 0, c: [], b: 0, g: 0 }; const tenta = (i, c) => { const b = c.reduce((s, k) => s + val(k), 0), ganho = b * (MAOS[i].x - 1); if (ganho > m.g || (ganho === m.g && i > m.i)) m = { i, c, b, g: ganho }; };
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
    const r = { ...(g || {}) }, n = {}; Object.values(r).forEach(x => [x[1], ...(x[2] || [])].forEach(u => { n[u] = (n[u] || 0) + 1; }));
    (cartas || []).forEach(h => { if (!h || h.a !== m.a || h.rd !== m.rd) return; Object.entries(h.l || {}).forEach(([k, t]) => { if (!VALOR[t] || (r[k] && deu(r[k], h.u)) || (n[h.u] || 0) >= cotaDe(m, h.u)) return;
      r[k] = r[k] ? [r[k][0], r[k][1], [...(r[k][2] || []), h.u]] : [sobe(m, h.u, t, k), h.u]; n[h.u] = (n[h.u] || 0) + 1; }); });
    return r;
  }
  const valorDe = (m, g) => k => Math.round(((poder(m).troca ? TROCADO : VALOR)[g[k][0]] * (g[k][0] > 2 ? 1 + item(m, g[k][1], "diamante") : 1) + PIMENTA * item(m, g[k][1], "pimenta")) * (1 + (FORCA - 1) * item(m, g[k][1], "forca")));
  // a mão da mesa já com o poder do chefão. A mais: fo = cartas que não batem, dn = { carta: dano dela sozinha }, mu = quanto multiplica o golpe todo, cu = vida que ele recupera
  function bate(m, g) {
    const ks = Object.keys(g || {}); if (!ks.length) return null;
    const P = poder(m), base = valorDe(m, g), ord = ks.slice().sort((a, b) => base(b) - base(a) || (a < b ? -1 : 1)), fo = [];   // desempate pelo nome: todo celular chega no mesmo
    if (P.pedra && ks.length > 2) fo.push(ord[0]);
    if (P.casca) ks.forEach(k => { if (g[k][0] === 0) fo.push(k); });
    if (P.gelo) ks.forEach(k => { if (g[k][0] === m.px) fo.push(k); });
    if (P.bebe) { const de = {}; ord.forEach(k => (de[g[k][1]] = de[g[k][1]] || []).push(k)); Object.values(de).forEach(L => { if (L.length > 1) fo.push(L[L.length - 1]); }); }
    const val = P.olho ? k => base(k) * (k === ord[0] ? 2 : 1) : base, b = Object.fromEntries(ks.filter(k => !fo.includes(k)).map(k => [k, g[k]]));
    const h = melhorMao(b, val) || { i: 0, c: [], s: [], b: 0, dc: 0, di: 0, d: 0 }, x = MAOS[h.i].x + (h.i > 0 ? COROA * Math.max(...ks.map(k => item(m, g[k][1], "coroa"))) : 0), dc = Math.round(h.b * x), solo = k => Math.round(val(k) * (h.i > 0 && P.solo ? P.solo : 1) * (1 + item(m, g[k][1], "martelo")));
    const cores = new Set(ks.map(k => g[k][0])).size, ra = ks.some(k => item(m, g[k][1], "raio") >= m.rd) ? 2 : 1, mu = ra * (P.pede && ks.some(k => g[k][0] === m.px) ? 2 : P.poucas && ks.length < (m.mi || 0) ? 0.5 : P.tres ? (cores > 2 ? TRES : cores < 2 ? 0.5 : 1) : P.casco ? P.casco[Math.min(m.rd, 3) - 1] : P.fome && h.i > 0 && h.i === m.ul ? 0.5 : 1), di = h.s.reduce((x, k) => x + solo(k), 0);
    return { ...h, x, dc, di, d: Math.round((dc + di) * mu), fo, mu, ra, dn: Object.fromEntries(h.c.map(k => [k, val(k)]).concat(h.s.map(k => [k, solo(k)]))), cu: P.bebe ? fo.reduce((x, k) => x + base(k), 0) : 0 };
  }
  const venenoDe = (m, naSala) => Math.round(m.hp * VENENO * Math.max(0, ...naSala.map(u => item(m, u, "veneno"))));
  const quantas = (g, u) => Object.values(g || {}).filter(x => deu(x, u)).length;
  const vivo = (m, u) => !!m.inf || ((m.v || {})[u] || 0) > 0;

  // ctx = { vivos (uids na sala), jogadores, vidas, inf, sorteiaPergunta(usados) → id, sorteiaChefe(usados) → { bx, id? }, salaDoAndar }
  function novoAndar(m, agora, ctx) {
    const a = m ? m.a + 1 : 1, inf = m ? !!m.inf : !!ctx.inf, us = m ? [...(m.us || [])] : [], n = (ctx.vivos || []).length;
    const v = m ? { ...(m.v || {}) } : (inf ? {} : Object.fromEntries((ctx.jogadores || ctx.vivos || []).map(u => [u, ctx.vidas])));
    let sec = m ? (m.sec | 0) : 0; const s = ctx.salaDoAndar(a, !!sec); if (s.secreta) sec = 1;
    const ch = ctx.sorteiaChefe(us) || {}, id = ch.id != null ? ch.id : ctx.sorteiaPergunta(us), am = alguem(m || NADA, "amuleto") ? 1 : 0, po = !am && PODER[ch.bx] ? ch.bx : "", P = poder({ po }), hp = Math.round(vidaChefe(n, a) * (am ? Math.min(1, (PODER[ch.bx] || NADA).hp || 1) : P.hp || 1) * (P.menos || P.bebe ? 1 - 1 / cota(n) : 1) / 10) * 10; us.push("@" + ch.bx, id);
    let it = m ? m.it || {} : {}; const bo = Math.round(hp * BOMBA * nivel({ it }, "bomba")); if (am) it = Object.fromEntries(Object.entries(it).map(([u, x]) => [u, { ...x, amuleto: Math.max(0, (x.amuleto | 0) - 1) }]));   // o amuleto gasta 1 por chefão
    const alvo = frio({ rd: 1, it }) ? { al: [], mk: (m && m.mk) || {} } : mira(m && m.mk, (ctx.vivos || []).filter(u => inf || v[u] > 0), ctx.rnd || Math.random, a);
    return { pk: 1, a, rd: 1, so: n <= 1 ? 1 : 0, ar: {}, ...alvo, s: s.sala, f: "luta", t0: agora, t: agora + ENTRA_MS + lutaMs({ a, rd: 1, po, it }) + MARGEM_MS, q: [id], n: cota(n), hp, hv: hp - bo, bo, am, bx: ch.bx || "", po, px: sorteiaPx(P, ctx.rnd || Math.random), mi: minimo(n), re: 0, g: {}, v, us, sec, inf, vm: m ? m.vm || 0 : ctx.vidas || 0, it };
  }
  // a roleta sorteia OPCOES itens diferentes (só os que servem pra alguém); a sala vota e o mais votado vale pra todo mundo
  function opcoes(m, naSala, rnd) {
    const L = ITENS.filter(k => !(m.inf && SO_VIDAS.includes(k)) && !(k === "vida" && naSala.every(u => ((m.v || {})[u] || 0) >= m.vm)) && !(k === "armadura" && m.vm >= VIDAS_TETO) && !(k === "elmo" && alguem(m, "trevo")) && !(MAXIMO[k] && naSala.every(u => item(m, u, k) >= MAXIMO[k])));   // com o trevo a COMUM já vira RARA: o elmo não serviria pra nada
    for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L.slice(0, OPCOES);
  }
  // votos = { uid: 0, 1 ou 2 }. Empate (ou ninguém votou) = a roleta decide entre os empatados
  function apura(m, votos, naSala, rnd) {
    const n = m.op.map((_, i) => Object.values(votos).filter(x => x === i).length), max = Math.max(...n), E = n.map((x, i) => i).filter(i => n[i] === max), i = E[Math.floor(rnd() * E.length)], k = m.op[i], it = {}, v = { ...(m.v || {}) }; let vm = m.vm || 0;
    Object.keys(m.it || {}).forEach(u => { it[u] = { ...m.it[u] }; }); naSala.forEach(u => { const x = it[u] = it[u] || {}; if (k === "vida") v[u] = Math.min(m.vm, (v[u] || 0) + 1); else if (k === "armadura") { vm = Math.min(VIDAS_TETO, m.vm + 1); v[u] = Math.min(vm, (v[u] || 0) + 1); x[k] = (x[k] | 0) + 1; } else x[k] = Math.min(MAXIMO[k] || 1, (x[k] | 0) + 1); });
    return { ven: i, emp: E.length > 1 ? 1 : 0, vt: votos, it, v, vm };
  }
  // devolve o que muda em game.m, {novo:true}, {fim:true} ou null. c = { vivos, cartas, fimPartida, sorteiaPergunta }
  function proxFase(m, agora, c) {
    if (!m) return null; if (agora >= c.fimPartida) return { fim: true };
    const naSala = c.vivos || [], vivos = naSala.filter(u => vivo(m, u));
    if (m.f === "luta") {
      const g = junta(m.g, c.cartas, m);
      const acabou = u => quantas(g, u) >= cotaDe(m, u) || (c.cartas || []).some(h => h && h.u === u && h.z && h.a === m.a && h.rd === m.rd);   // jogou tudo, ou o tempo dele acabou e o celular dele já avisou
      if (agora < m.t && !(vivos.length && vivos.every(acabou))) return JSON.stringify(g) !== JSON.stringify(m.g || {}) ? { g } : null;
      const P = poder(m), h = bate(m, g) || { i: -1, c: [], s: [], b: 0, dc: 0, di: 0, d: 0 }, ve = venenoDe(m, naSala), bu = Math.round(h.d * BUMERANGUE * nivel(m, "bumerangue")), fo = nivel(m, "foice"), foge = 1 - (1 - CAPA) ** nivel(m, "capa"); let hv = Math.max(0, m.hv - h.d - ve - bu), cu = 0, re = m.re | 0;
      const ex = fo && hv > 0 && hv <= m.hp * (FOICE + FOICE_MAIS * (fo - 1)) ? 1 : 0; if (ex) hv = 0;   // a foice
      if (hv > 0) { cu = Math.min(m.hp - hv, (h.cu || 0) + Math.round(m.hp * (P.cura || 0))); hv += cu; } else if (P.volta ? !re : P.renasce && re < 2 && h.i < 3) { re++; hv = Math.round(m.hp * (P.volta || P.renasce)); }
      const levanta = re !== (m.re | 0) ? 1 : 0, v = { ...(m.v || {}) }, it = { ...(m.it || {}) }, ar = { ...(m.ar || {}) }, def = [], at = [], bl = [], fe = [], er = [], pr = [];   // at = levou o golpe da mira, bl = segurou com a carta, def = o escudo segurou, fe = ia cair e a pena segurou, er = ele errou (capa), pr = ganhou vida (presas)
      if (h.i > 2 && !m.inf) [...new Set(h.c.map(k => g[k][1]))].forEach(u => { if (item(m, u, "presas") && !ar[u] && v[u] > 0 && v[u] < m.vm) { v[u]++; ar[u] = 1; pr.push(u); } });
      if (hv > 0 && !frio(m)) vivos.forEach(u => { const meu = Object.values(g).filter(x => deu(x, u)), calado = naSala.length > 1 && !meu.length, naMira = (m.al || []).includes(u), seg = naMira && segurou(m, g, u), errou = naMira && !seg && foge && (c.rnd || Math.random)() < foge, levou = naMira && !seg && !errou; if (errou) er.push(u);
        const p = calado || levou || (P.carvao && meu.length && meu.every(x => x[0] === 0)) ? 1 : 0;
        if (p && !m.inf && item(m, u, "escudo")) { it[u] = { ...it[u], escudo: item(m, u, "escudo") - 1 }; def.push(u); return; }
        if (p && !m.inf) { v[u] = Math.max(0, (v[u] || 0) - p); if (!v[u] && item(m, u, "fenix")) { v[u] = 1; it[u] = { ...it[u], fenix: 0 }; fe.push(u); } } if (levou) at.push(u); else if (seg && !p) bl.push(u); });
      const es = hv > 1 && bl.length + def.length && alguem(m, "espelho") ? Math.min(hv - 1, Math.round(m.hp * ESPELHO * nivel(m, "espelho") * Math.min(2, bl.length + def.length))) : 0; hv -= es;   // o espelho nunca derruba sozinho: deixa 1
      if (hv > 0 && P.ferrao) { const su = Math.min(m.hp - hv, Math.round(m.hp * P.ferrao * Math.min(2, at.length))); hv += su; cu += su; }
      return { f: "mao", ul: h.i, ...(P.agarra ? { ag: Object.fromEntries(at.map(u => [u, m.rd + 1])) } : {}), g, h: { ...h, dn: null, ve, bu, ex, es, d: h.d + ve + bu, def, at, bl, fe, er, pr, cu, re: levanta }, hv, re, v, it, ar, t0: agora, t: agora + MAO_MS };
    }
    if (m.f === "rol") {   // c.votos = { uid: { a, i } }
      const vt = {}; naSala.forEach(u => { const x = (c.votos || {})[u]; if (x && x.a === m.a && x.i >= 0 && x.i < m.op.length) vt[u] = x.i; });
      if (agora >= m.t || naSala.every(u => u in vt)) return { f: "sorte", ...apura(m, vt, naSala, c.rnd || Math.random), t0: agora, t: agora + SORTE_MS };
      return JSON.stringify(vt) !== JSON.stringify(m.vt || {}) ? { vt } : null;
    }
    if (agora < m.t) return null;
    if (m.f === "mao") {
      if (m.hv <= 0) { const v = { ...(m.v || {}) }; if (!m.inf) naSala.forEach(u => { if (!vivo(m, u)) v[u] = 1; else if (item(m, u, "calice")) v[u] = Math.min(m.vm || 9, v[u] + 1); }); return { f: "res", win: 1, v, t: agora + FIM_MS }; }
      if (!vivos.length) return { fim: true };
      const us = [...(m.us || [])], id = c.sorteiaPergunta(us, m); us.push(id);
      return { f: "luta", rd: m.rd + 1, ...(frio({ rd: m.rd + 1, it: m.it }) ? { al: [] } : mira(m.mk, vivos, c.rnd || Math.random, m.a, m.rd + 1 >= furiaDe(m))), q: [id], us, g: {}, h: null, n: cota(naSala.length), px: sorteiaPx(poder(m), c.rnd || Math.random), mi: minimo(naSala.length), t0: agora, t: agora + lutaMs({ ...m, rd: m.rd + 1 }) + MARGEM_MS };
    }
    if (m.f === "res" && m.a % ROLETA_CADA === 0) { const op = opcoes(m, naSala, c.rnd || Math.random); if (op.length) return { f: "rol", op, vt: {}, t0: agora, t: agora + ROL_MS }; }
    if (m.f === "res" || m.f === "sorte") return { f: "desce", t: agora + DESCE_MS };
    return m.f === "desce" ? { novo: true } : null;
  }
  window.MASM_POKER = { ENTRA_MS, LUTA_MS, MAO_MS, FIM_MS, ROL_MS, SORTE_MS, DESCE_MS, MARGEM_MS, FURIA, VALOR, MAOS, ROLETA_CADA, ITENS, MAXIMO, OPCOES, VENENO, FORCA, TEMPO, COROA, BOMBA, ESPELHO, CAPA, PIMENTA, FOICE, FOICE_MAIS, BUMERANGUE, deu, nivel, alguem, sobe, frio, PODER, poder, furiaDe, lutaMs, bate, cota, cotaDe, item, valorDe, venenoDe, alvosDe, defesa, segDe, segurou, mira, vidaChefe, melhorMao, junta, quantas, vivo, opcoes, apura, novoAndar, proxFase };
})();
