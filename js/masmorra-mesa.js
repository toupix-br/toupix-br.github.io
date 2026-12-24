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
  if (!MESA_B) MESA_B = DESC.filter(d => { if (!d.fonte || d.h || d.fam !== "curada" || MESA_FORA.test(d.id)) return false; const n = NIV.map(k => (d.fonte[k] || []).length);
    return n.reduce((s, x) => s + x, 0) >= 60 && n[0] + n[1] >= 14 && n.every((x, i) => x >= MESA_MIN[i]); });
  return CFG.lang === "pt" ? MESA_B : MESA_B.filter(d => d.en);
}
const mesaPergunta = id => { const Q = getQ(id.slice(1)); return Q ? (MASM_Q[id] = { ...Q, id, fechada:true }) : null; };   // # na frente = do banco geral; só vale o que está na lista
const mesaUm = L => L[Math.floor(Math.random() * L.length)];
function mesaSorteiaPergunta(usados, m){
  const us = new Set(usados || []), livre = L => { const x = L.filter(p => !us.has(p)); return x.length ? x : L; };
  if (m && m.bx === "krampus") { const N = masmPerguntasNatal().filter(p => CFG.lang === "pt" || p.en).map(p => p.id); if (N.length) return mesaUm(livre(N)); }
  return mesaUm(livre(mesaBanco().map(d => "#" + d.id)));
}
function mesaSorteiaChefe(usados){   // sem repetir na partida; no evento de Natal o Krampus entra, com pergunta de Natal
  const us = usados || []; if (window.NATAL && NATAL.on && !us.includes("@krampus") && masmPerguntasNatal().length && Math.random() < KRAMPUS_CHANCE) return { bx:"krampus", id:mesaSorteiaPergunta(us, { bx:"krampus" }) };
  const L = MASM_CHEFE.LISTA.map(c => c.id), ultimo = us.filter(x => String(x)[0] === "@").pop(), livres = L.filter(x => !us.includes("@" + x)); return { bx:mesaUm(livres.length ? livres : L.filter(x => "@" + x !== ultimo)) };
}
const mesaCota = () => MASM_POKER.cotaDe(RACE.m, ON.uid);
const mesaTxt = d => String(d).replace(".", CFG.lang === "pt" ? "," : ".");
/* O PODER do chefão desta luta (a regra: PODER, no masmorra-poker.js). [nome, o que faz]; {r} = a raridade da rodada, {n} = o mínimo de cartas. m.po vazio (líder com a versão velha) = sem poder */
const PODER_TXT = {
  pt: { medusa:["OLHAR DE PEDRA", "a carta mais forte da mesa vira pedra e não bate"], minotauro:["ARMADURA", "carta fora do combo só tira metade"], ness:["MARÉ ALTA", "a rodada é mais curta: 17 segundos"], krampus:["SACO DE CARVÃO", "quem só jogar COMUM perde 1 ❤"],
    ciclope:["OLHO FRACO", "a carta mais forte da mesa bate em dobro"], centimano:["CEM BRAÇOS", "com menos de {n} cartas na mesa, o golpe cai pela metade"], kitsune:["ILUSÃO", "a raridade das cartas fica escondida até o golpe"], kappa:["PRATO D'ÁGUA", "se alguém jogar {r}, o golpe dobra"],
    hidra:["CABEÇA NOVA", "recupera um pouco de vida toda rodada"], cerbero:["RAIVA", "enfurece mais cedo, na rodada 4"], tengu:["VENTANIA", "cada um joga 1 carta a menos"], mapinguari:["COURO GROSSO", "carta COMUM não machuca"],
    pegrande:["NEVASCA", "carta {r} congela e não bate nesta rodada"], chupacabra:["SEDE", "bebe a carta mais fraca de cada um e ganha vida"], mula:["PERGUNTA EM CHAMAS", "a pergunta queima em 9 segundos: decore!"], boitata:["OLHAR DE FOGO", "você digita sem ver as letras"],
    cuca:["FEITIÇO TROCADO", "COMUM bate mais forte e ULTRA bate mais fraco"], corposeco:["A TERRA NÃO QUER", "quando cai, levanta uma vez com um resto de vida"], esfinge:["ENIGMA", "a pergunta chega em símbolos e vai se revelando aos poucos"] },
  en: { medusa:["STONE GAZE", "the strongest card on the table turns to stone and won't hit"], minotauro:["ARMOR", "cards outside the combo deal half"], ness:["HIGH TIDE", "shorter round: 17 seconds"], krampus:["SACK OF COAL", "play only COMMON cards and lose 1 ❤"],
    ciclope:["WEAK EYE", "the strongest card on the table hits twice as hard"], centimano:["HUNDRED ARMS", "with fewer than {n} cards on the table, the hit is halved"], kitsune:["ILLUSION", "card rarities stay hidden until the hit"], kappa:["WATER DISH", "if anyone plays {r}, the hit doubles"],
    hidra:["NEW HEAD", "heals a little every round"], cerbero:["RAGE", "gets enraged earlier, on round 4"], tengu:["GALE", "everyone plays 1 card less"], mapinguari:["THICK HIDE", "COMMON cards don't hurt it"],
    pegrande:["BLIZZARD", "{r} cards freeze and won't hit this round"], chupacabra:["THIRST", "drinks everyone's weakest card and heals"], mula:["BURNING QUESTION", "the question burns away in 9 seconds: memorize it!"], boitata:["FIRE GAZE", "you type without seeing the letters"],
    cuca:["SWAPPED SPELL", "COMMON hits hardest and ULTRA hits weakest"], corposeco:["THE EARTH SPITS IT OUT", "when it falls, it gets up once with some life left"], esfinge:["RIDDLE", "the question arrives in symbols and slowly reveals itself"] } };
const MULA_MS = 9000;   // quanto a pergunta fica na tela, na Mula
// na Esfinge: em quanto tempo a pergunta termina de se revelar. Cada letra tem a sua hora, a mesma em todos os celulares; espaço e pontuação aparecem desde o começo
const ENIGMA_MS = 8000, enigmaTxt = (q, passou) => [...q].map((c, i) => /[\p{L}\p{N}]/u.test(c) && (i * 0.618034 + q.length * 0.37) % 1 > passou / ENIGMA_MS ? "◆▲●■◈▼"[(i * 7 + q.length) % 6] : c).join("");
const mesaPoder = m => { const X = m && m.po && (PODER_TXT[CFG.lang] || PODER_TXT.en)[m.po]; return X ? [X[0], X[1].replace("{r}", () => `<b style="color:${masmCor(m.px)}">${L10("tiers")[m.px] || "?"}</b>`).replace("{n}", m.mi)] : null; };
const mesaTela = q => MASM_POKER.poder(RACE && RACE.m).tela === q;   // "raridade" (Kitsune), "pergunta" (Mula), "digita" (Boitatá) ou "enigma" (Esfinge)
const mesaRar = t => mesaTela("raridade") ? "???" : L10("tiers")[t], mesaRarCor = t => mesaTela("raridade") ? "#9ab4c8" : masmCor(t);
const mesaNome = i => tr("mMao_" + MASM_POKER.MAOS[i].id);
const mesaSom = (m, momento) => { if (SOM_CHEFE.toca(m.bx, momento)) return; if (momento === "bate") SOM.bote(); else if (momento !== "cai") SOM.urro(momento === "entra" ? .85 : 0); };   // o som é de cada um (js/masmorra-sons.js); sem som próprio, o urro de sempre
function mesaSegue(g, r){
  const m = RACE.m = g.m, chegando = ["res", "rol", "sorte", "desce"].includes(m.f); if (chegando && RACE.andar !== m.a) return;   // cheguei no fim da luta: espero o próximo chefão
  if (m.a !== RACE.andar) { masmAndar(g, r); RACE.mesa = { rd:0, g:{}, ditas:{}, bati:false, mao:0 }; document.body.classList.add("masmLuta", "masmMesa");
    mesaSom(m, REDUZ ? "grito" : "entra"); vib([60, 690, 260]); }
  const M = RACE.mesa;
  if (m.f === "luta") { if (M.rd !== m.rd) mesaRodada(m); return mesaCartas(g, r); }
  if (m.f === "mao") { if (M.mao !== m.rd) mesaMostra(g, r); return; }
  if (RACE.fase === "luta") { mesaFecha(); masmLutaRes(g, r); }
  if (m.f === "rol" || m.f === "sorte") return mesaRoleta(g, r);
  mesaSaiRoleta();
  if (m.f === "desce" && RACE.fase === "res") masmDesce();
}
function mesaRodada(m){   // rodada nova: outra pergunta, mesa vazia
  const M = RACE.mesa, Q = masmPergunta((m.q || [])[0]); Object.assign(M, { rd:m.rd, g:{}, ditas:{} }); RACE.fase = "luta"; $("mMao").classList.add("hide"); if (!Q) return;
  RACE.h = { a:m.a, rd:m.rd, l:{} }; RACE.i++; qi = RACE.i; curQ = Q; lines = null; chip = null;
  $("qTag").textContent = etiqueta(Q); $("qText").textContent = qTxt(Q); nota(Q); show("cdown", false);
  const fim = Math.min(m.t - MASM_POKER.MARGEM_MS, RACE.fimTotal), resta = (fim - FB.now()) / 1000; RACE.fim = fim; RACE.tot = MASM_POKER.lutaMs(m) / 1000;
  ask(Math.max(.1, resta)); $("ans").placeholder = tr("mCarta"); $("qLabel").textContent = masmTopo(); show("qp", true); show("bSkip", false); $("bar").classList.remove("pula");
  const po = mesaPoder(m); $("mPoder").innerHTML = po ? `<b>${po[0]}</b> ${po[1]}` : ""; $("mPoder").classList.toggle("novo", m.rd === 1); document.body.classList.toggle("masmCego", mesaTela("digita"));
  $("qText").classList.remove("queimou"); if (mesaTela("pergunta")) setTimeout(() => { if (RACE && RACE.mesa === M && M.rd === m.rd && RACE.m.a === m.a && RACE.m.f === "luta") { $("qText").textContent = tr("mQueimou"); $("qText").classList.add("queimou"); mesaTopo(); } }, Math.max(0, fim - FB.now() - MASM_POKER.lutaMs(m) + MULA_MS));
  if (mesaTela("enigma")) { const q = qTxt(Q), anda = () => { if (!RACE || RACE.mesa !== M || M.rd !== m.rd || RACE.m.a !== m.a || RACE.m.f !== "luta") return; const passou = FB.now() - fim + MASM_POKER.lutaMs(m); $("qText").textContent = enigmaTxt(q, passou); if (passou < ENIGMA_MS) setTimeout(anda, 250); else mesaTopo(); }; anda(); }
  if ((m.al || []).includes(ON.uid)) vib([40, 60, 40]);
  masmDiz(m.rd >= MASM_POKER.furiaDe(m) ? tr("mFuria") : tr(Object.keys((ON.room || {}).players || {}).length < 2 ? "mMesaSo" : "mMesaDica", { n:mesaCota() }));
  MASM_CENA.chefeRodada(m.t - m.t0); MASM_CENA.chefeVida(m.hv); mesaDesenha(); mesaTopo();
}
function mesaCartas(g, r){   // junta as cartas de todo mundo; cada resposta aparece no balão de quem deu
  const m = g.m, M = RACE.mesa, lv = r.live || {}, antes = Object.keys(M.g).length; Object.assign(M.g, m.g || {});
  g.order.forEach(u => { const c = u === ON.uid ? { h:RACE.h } : oViva(lv, u, "c", g), h = c && c.h; if (!h || h.a !== m.a || h.rd !== m.rd) return;
    Object.entries(h.l || {}).forEach(([k, t]) => { if (!(k in M.g)) M.g[k] = [t, u]; if (u === ON.uid || M.ditas[u + k]) return; M.ditas[u + k] = 1; const a = curQ.lista[+k.slice(1)]; if (a) MASM_CENA.chefeDiz(u, aTxt(a), mesaRarCor(t)); }); });
  if (Object.keys(M.g).length !== antes) mesaDesenha();
}
function mesaJoga(a){
  const m = RACE.m, M = RACE.mesa, k = "k" + a.i, T = TIERS[a.tier], n = Object.keys(RACE.h.l).length, max = mesaCota();
  if (m.f !== "luta" || m.rd !== M.rd || n >= max) return;
  if (k in M.g) return erroResp(tr("mJaDisse", { name:aTxt(a) }));
  M.g[k] = [a.tier, ON.uid]; RACE.h.l[k] = a.tier; M.bati = true; score += T.pts; log.push({ id:curQ.id, k:a.chaves[0], n:a.nome, ne:a.en || null, t:a.tier, x:1 });
  EST.tiers[a.tier] = (EST.tiers[a.tier] || 0) + 1; grava(KEY.est, EST); SOM.pousa(mesaTela("raridade") ? 0 : a.tier); vib(25); corridaPublica(); MASM_CENA.chefeDiz(ON.uid, aTxt(a), mesaRarCor(a.tier)); mesaDesenha(); mesaTopo();
  if (n + 1 >= max) { mode = "raceMsg"; RACE.fim = Infinity; show("bar", false); $("ans").blur(); $("cdown").innerHTML = `${esc(aTxt(a))} · <b>${mesaRar(a.tier)}</b> · ${tr(ON.solo ? "mSoFechou" : "mEsperando")}`; return show("cdown", true); }
  masmDiz(`${esc(aTxt(a))} · ${mesaRar(a.tier)} · ${mesaTela("raridade") ? "" : `+${T.pts} ${tr("pts")} · `}${tr(max - n - 1 === 1 ? "mFalta1" : "mFaltaN", { n:max - n - 1 })}`); masmLimpaResp();
}
function mesaTempo(){ RACE.fim = Infinity; mode = "raceMsg"; show("bar", false); $("ans").blur(); $("cdown").innerHTML = tr("mFechaMao"); show("cdown", true); }
// a carta: a cor é a raridade
const mesaCarta = (t, dentro, extra, nula) => `<div class="mCarta t${t}${dentro ? "" : " fora"}${nula ? " nula" : ""}" style="--c:${masmCor(t)}">${extra || `<b>${L10("tiers")[t]}</b>`}</div>`;
function mesaDesenha(){   // a mesa, dentro da caixa da pergunta: o combo de agora na frente, as que batem sozinhas depois
  const M = RACE.mesa, m = RACE.m, h = MASM_POKER.bate(m, M.g), fo = h ? h.fo : [], ve = !mesaTela("raridade"), L = h ? (ve ? h.c.concat(h.s, fo) : Object.keys(M.g)) : [], tem = k => MASM_POKER.item(m, ON.uid, k);
  $("mMesa").innerHTML = `<div class="mFila${L.length > 5 ? " cheia" : ""}">${L.slice(0, 12).map(k => !ve ? `<div class="mCarta" style="--c:#9ab4c8"><b>?</b></div>` : mesaCarta(M.g[k][0], h.c.includes(k) || !h.i, "", fo.includes(k))).join("")}${`<div class="mCarta vazia"></div>`.repeat(Math.max(0, 5 - L.length))}</div>
    <div class="mConta">${h && !ve ? tr("mIlusao") : h ? `${h.i ? `<b>${mesaNome(h.i)} ×${mesaTxt(MASM_POKER.MAOS[h.i].x)}</b> · ` : ""}${tr("mDano", { n:fmtL(h.d) })}` : tr("mMesaVazia")}${MASM_POKER.ITENS.filter(tem).map(k => `<img class="mIt" src="${mesaIcone(k)}" alt="${tr("mIt_" + k)}">`).join("")}</div>`;
  mesaMira();
}
// A MIRA: em quem o chefão vai bater nesta rodada, e a carta que segura o golpe (a regra: mira e defesa, no masmorra-poker.js). Na cena, a marca fica em volta da toupeira
function mesaMira(){
  const m = RACE.m, M = RACE.mesa, eu = ON.uid, pl = (ON.room || {}).players || {}, al = (m.al || []).filter(u => pl[u] && MASM_POKER.vivo(m, u)), ve = !mesaTela("raridade"), ok = u => ve && MASM_POKER.segurou(m, M.g, u), e = $("mMira");
  MASM_CENA.chefeMira(al.map(u => ({ u, ok:ok(u) }))); if (!al.length) { e.innerHTML = ""; return; }
  const t = MASM_POKER.defesa(m), rar = `<b style="color:${masmCor(t)}">${L10("tiers")[t]}</b>`, meu = al.includes(eu);
  e.innerHTML = meu ? (ok(eu) ? `<b>${tr("mMiraOk")}</b> ${tr("mMiraOk2")}` : `<b>${tr("mMiraEu")}</b> ${tr("mMiraEu2", { r:rar })}`) : `<b>${tr("mMiraOutro")}</b> ${tr(al.length > 1 ? "mMiraEles" : "mMiraEle", { n:al.map(u => esc((pl[u] || {}).name || "?")).join(", ").replace(/, ([^,]*)$/, ` ${tr("mE")} $1`), r:rar })}`;
  e.classList.toggle("meu", meu); e.classList.toggle("ok", meu && ok(eu));
}
// no computador (tela larga) a pergunta e as cartas ficam na esquerda, a barra de vida sobe, e o chefão usa a altura quase toda (24/12, pedido dele)
const mesaTopo = () => { if (RACE && RACE.mesa) { const lado = MASM_CENA.ladoLivre(); document.body.classList.toggle("masmLado", lado); if (lado) return MASM_CENA.chefeTopo(1); const e = $("mMao").classList.contains("hide") ? $("qp") : $("mMao"); if (!e.classList.contains("hide")) MASM_CENA.chefeTopo(e.offsetTop + e.offsetHeight); } };
addEventListener("resize", mesaTopo);
function mesaFecha(){ const e = $("mMao"); if (e) e.classList.add("hide"); document.body.classList.remove("masmMesa", "masmLado", "masmCego"); $("qText").classList.remove("queimou"); }
function mesaMostra(g, r){   // a mão da mesa: cartas, nome da mão, conta, e a pancada no chefão
  const m = g.m, M = RACE.mesa, h = m.h || { i:-1 }, eu = ON.uid, pl = r.players || {}, cs = h.c || [], Q = masmPergunta((m.q || [])[0]), a = m.a, rd = m.rd, vale = f => () => { try { if (RACE && RACE.andar === a && RACE.mesa && RACE.mesa.mao === rd && RACE.m.a === a && RACE.m.rd === rd && RACE.m.f !== "luta" && RACE.fase === "luta") f(); } catch (e) { console.error("[masmorra]", e); } };
  M.mao = rd; M.rd = rd; RACE.fase = "luta"; RACE.fim = Infinity; if (mode !== "raceFantasma") mode = "raceMsg"; ["bar", "qp", "cdown"].forEach(id => show(id, false)); $("ans").blur();
  const nome = u => esc(u === eu ? tr("mVc") : (pl[u] || {}).name || "?"), txt = k => { const x = Q && Q.lista[+k.slice(1)]; return x ? esc(aTxt(x)) : ""; }, X = h.i >= 0 ? MASM_POKER.MAOS[h.i] : null, so = h.s || [], fo = h.fo || [], mu = h.mu || 1, B = MASM_POKER.bate(m, m.g || {}) || { dn:{} }, val = k => (B.dn[k] || 0) * mu;
  // em cima, as cartas do combo (sem combo: as 5 mais fortes); embaixo, os ataques individuais, cada um com o seu dano
  const cima = h.i > 0 ? cs : so.slice(0, 5), baixo = h.i > 0 ? so : so.slice(5), dano = {}; let resto = Math.round((h.dc || 0) * mu); cs.forEach((k, i) => { const d = i === cs.length - 1 ? resto : Math.round(h.dc * val(k) / h.b); resto -= d; dano[k] = d; }); so.forEach(k => dano[k] = Math.round(val(k)));
  const conta = [h.i > 0 ? `${h.b} × ${mesaTxt(X.x)}` : "", h.i > 0 && so.length ? tr("mSozinhas", { n:fmtL(h.di) }) : "", h.ve ? tr("mVeneno", { n:fmtL(h.ve) }) : ""].filter(Boolean).join(" + "), po = mesaPoder(m);
  // o que o poder dele fez nesta rodada
  const fez = !po ? "" : [fo.length ? `${tr("mNaoBateu")} ${fo.slice(0, 4).map(k => `<u>${txt(k)}</u>`).join(", ")}${fo.length > 4 ? ` +${fo.length - 4}` : ""}` : "", mu > 1 ? tr("mDobrou") : mu < 1 ? tr("mMetade") : "", h.cu ? tr("mCurou", { n:fmtL(h.cu) }) : "", h.re ? tr("mLevantou") : ""].filter(Boolean).join(" · ");
  $("mMao").innerHTML = X ? `<div class="mFila">${cima.map((k, i) => { const [t, u] = m.g[k]; return mesaCarta(t, true, `<i>${L10("tiers")[t]}</i><b>${txt(k)}</b><small>${nome(u)}</small>`).replace("style=\"", `style="--i:${i};`); }).join("")}</div>
    ${baixo.length ? `<div class="mSolo${baixo.length > 4 ? " muitos" : ""}">${baixo.slice(0, 10).map(k => `<span style="--c:${masmCor(m.g[k][0])}"><u>${txt(k)}</u><b>−${dano[k]}</b></span>`).join("")}${baixo.length > 10 ? `<span>+${baixo.length - 10}</span>` : ""}</div>` : ""}
    <div class="mNomeMao f${h.i}">${mesaNome(h.i)}</div><div class="mConta">${conta ? (mu !== 1 ? `(${conta}) × ${mesaTxt(mu)}` : conta) + " = " : ""}<b>${tr("mDano", { n:fmtL(h.d) })}</b></div>` : `<div class="mNomeMao f0">${tr(ON.solo ? "mSoCalado" : "mNinguem")}</div>${h.ve ? `<div class="mConta">${tr("mVeneno", { n:fmtL(h.ve) })}</div>` : ""}`;
  if (fez) $("mMao").insertAdjacentHTML("beforeend", `<div class="mFez"><b>${po[0]}</b> ${fez}</div>`);
  $("mMao").classList.remove("hide"); mesaTopo();
  if (X) { SOM.pousa(Math.min(5, Math.max(0, h.i - 1))); if (cs.some(k => m.g[k][1] === eu) && X.pts) { score += X.pts; corridaPublica(); }
    const bate = REDUZ ? 400 : 1500, todas = cs.concat(so), passo = Math.min(110, 700 / todas.length); todas.forEach((k, i) => setTimeout(vale(() => MASM_CENA.chefeGolpe(m.g[k][1], dano[k], "", masmCor(m.g[k][0]))), bate + (REDUZ ? 0 : i * passo)));
    setTimeout(vale(() => { MASM_CENA.chefeVida(m.hv); vib(h.i >= 5 ? [40, 50, 120] : 40); }), bate + 380); if (m.hv <= 0 && window.MASM_ATO && !REDUZ) setTimeout(vale(() => MASM_CENA.chefeCai()), bate + 1700); if (m.hv <= 0) setTimeout(vale(() => mesaSom(m, "cai")), bate + 1700); if (h.re) setTimeout(vale(() => mesaSom(m, "grito")), bate + 1100); } else MASM_CENA.chefeVida(m.hv);
  // depois ele revida em quem estava na mira (h.at = levou, h.bl = a carta segurou) e, em grupo, em quem não jogou carta; na fúria, todo mundo perde. O escudo (h.def) segura uma vez
  const antes = RACE.vAntes, feridos = m.inf ? [] : Object.keys(m.v || {}).filter(u => m.v[u] < (antes[u] ?? 0)); RACE.vAntes = { ...(m.v || {}) };
  const def = h.def || [], bl = h.bl || [], levou = [...new Set(feridos.concat(h.at || []))]; if (m.hv <= 0) MASM_CENA.chefeMira(null);
  if (levou.length || def.length || bl.length) setTimeout(vale(() => { mesaSom(m, "ataca"); const chega = MASM_CENA.chefeAtaca(levou.map(u => ({ u })).concat(def.concat(bl).map(u => ({ u, def:true }))));   // o golpe próprio do chefão viaja; o coração só some quando chega
   setTimeout(vale(() => { mesaSom(m, "bate"); MASM_CENA.chefeMira(null); levou.filter(u => !feridos.includes(u)).forEach(u => MASM_CENA.chefeDiz(u, tr("mLevou"), "#ff8a6a")); feridos.forEach(u => MASM_CENA.evento(u, "dano", { antes:antes[u], depois:m.v[u] }));
    def.forEach(u => MASM_CENA.chefeDiz(u, tr("mSegurou"), "#8ad4ff")); bl.forEach(u => MASM_CENA.chefeDiz(u, tr("mDefendeu"), "#8ad4ff")); if (bl.includes(eu)) { $("cdown").innerHTML = tr("mCartaSegurou"); show("cdown", true); } if (def.includes(eu)) { $("cdown").innerHTML = tr("mEscudoSegurou"); show("cdown", true); }
    if (feridos.includes(eu)) { const foi = (antes[eu] ?? 0) - (m.v[eu] ?? 0); vidas = m.v[eu] ?? 0; vib([60, 40, 200]); $("cdown").innerHTML = `${tr(!MASM_POKER.quantas(m.g, eu) ? "mSemCarta" : (h.at || []).includes(eu) ? "mMiraDoeu" : m.rd >= MASM_POKER.furiaDe(m) ? "mFuriaDoeu" : "mCarvao", { r:L10("tiers")[MASM_POKER.defesa(m)] })} · −${foi} ❤`; show("cdown", true); if (vidas <= 0 && !RACE.fantasma) masmFantasma(); } }), chega); }), REDUZ ? 900 : 3300);
}
/* ----- CAÇA-NÍQUEIS: três rolos giram e param em 3 itens; cada um vota num (dá pra trocar de ideia) e o mais votado vale pra sala toda ----- */
const MESA_ICO = {   // desenhos 12 x 12
  escudo:["............", ".kkkkkkkkkk.", ".kaaaabbbbk.", ".kabbabccck.", ".kabbabccck.", ".kaaaabbbbk.", ".kbbbbcccck.", "..kbbbccck..", "..kbbbccck..", "...kbbcck...", "....kbck....", ".....kk....."],
  veneno:["....kkkk....", "....kmmk....", "....kkkk....", "....kwwk....", "...kwwwwk...", "..kwggggwk..", ".kwgggGggwk.", ".kwggggggwk.", ".kwgGggggwk.", ".kwggggGgwk.", "..kwwwwwwk..", "...kkkkkk..."],
  forca:["..........kk", ".........ksk", "........kssk", ".......kssk.", "......kssk..", ".....kssk...", ".k..kssk....", ".kokssk.....", "..kook......", "..kokok.....", ".kmk.kk.....", ".kk........."],
  carta:["....kkkkkkk.", "....kwwwwwk.", ".kkkkkkkkwk.", ".kwwwwwwkwk.", ".kwrwwwwkwk.", ".kwwrrwwkwk.", ".kwrrrrwkwk.", ".kwwrrwwkwk.", ".kwwwwwwkkk.", ".kwwwwrwk...", ".kwwwwwwk...", ".kkkkkkkk..."],
  vida:["............", "..kkk..kkk..", ".krrrkkrrrk.", "krhhrrrrrrrk", "krhrrrrrrrrk", "krrrrrrrrrdk", ".krrrrrrrdk.", "..krrrrrdk..", "...krrrdk...", "....krdk....", ".....kk.....", "............"] };
const MESA_COR = { k:"#120c08", a:"#8ad4ff", b:"#4c8dff", c:"#2f5fc4", m:"#8a5a30", w:"#f3e8cf", g:"#6fc24f", G:"#c8f09a", s:"#cfe0ea", o:"#ffd257", r:"#ff4d6d", h:"#ffb3c0", d:"#b52a46" }, MESA_PNG = {};
function mesaIcone(k){ if (!MESA_PNG[k]) { const c = document.createElement("canvas"); c.width = c.height = 48; const x = c.getContext("2d"); MESA_ICO[k].forEach((l, y) => [...l].forEach((ch, i) => { const cor = MESA_COR[ch]; if (cor) { x.fillStyle = cor; x.fillRect(i * 4, y * 4, 4, 4); } })); MESA_PNG[k] = c.toDataURL(); } return MESA_PNG[k]; }
function mesaRoleta(g, r){
  const m = g.m, e = $("mRol"), pl = r.players || {}, lv = r.live || {}, eu = ON.uid, op = m.op || [], naSala = g.order.filter(u => pl[u]), so = naSala.length < 2, chave = m.a + m.f;
  if (RACE.rol !== m.a) {   // rolos girando: param um de cada vez
    RACE.rol = m.a; RACE.vt = null; show("cdown", false); mode = "raceMsg"; const I = MASM_POKER.ITENS, tira = k => I.concat(I, I).map(x => `<img src="${mesaIcone(x)}" alt="">`).join("") + `<img src="${mesaIcone(k)}" alt="">`;
    e.innerHTML = `<div class="mrT">${tr("mRolTit")}</div><div class="mrS"></div><div class="mrF">${op.map((k, i) => `<button type="button" class="mrO" data-i="${i}" style="--i:${i}"><span class="mrJ"><span class="mrR">${tira(k)}</span></span><b>${tr("mIt_" + k)}</b><small>${tr("mItd_" + k)}</small><em></em></button>`).join("")}</div><div class="mrB"><i style="animation-duration:${Math.max(.1, (m.t - FB.now()) / 1000)}s"></i></div>`;
    e.classList.remove("hide", "fim"); document.body.classList.add("masmRol"); if (!REDUZ) for (let i = 0; i < 14; i++) setTimeout(() => { if (RACE && RACE.rol === m.a) SOM.tique(false); }, i * 120); op.forEach((k, i) => setTimeout(() => { if (RACE && RACE.rol === m.a) SOM.passou(); }, REDUZ ? 0 : 1000 + i * 350));
  }
  const votos = m.f === "sorte" ? { ...(m.vt || {}) } : Object.fromEntries(naSala.map(u => { const c = u === eu ? { vt:RACE.vt } : oViva(lv, u, "c", g), v = c && c.vt; return v && v.a === m.a ? [u, v.i] : null; }).filter(Boolean));
  e.querySelectorAll(".mrO").forEach((b, i) => { const q = Object.keys(votos).filter(u => votos[u] === i); b.classList.toggle("meu", votos[eu] === i); b.querySelector("em").textContent = so ? "" : q.map(u => u === eu ? tr("mVc") : (pl[u] || {}).name || "?").join(", "); b.dataset.n = so || !q.length ? "" : q.length; b.classList.toggle("ganhou", m.f === "sorte" && m.ven === i); });
  e.querySelector(".mrS").textContent = m.f === "sorte" ? tr(m.emp && !so ? "mRolEmpate" : so ? "mRolSeu" : "mRolGanhou", { n:tr("mIt_" + op[m.ven]) }) : tr(so ? "mRolEscolha" : "mRolVote");
  if (m.f === "sorte" && RACE.rolF !== chave) { RACE.rolF = chave; e.classList.add("fim"); SOM.pousa(4); vib([40, 50, 120]); if (!m.inf) { vidas = (m.v || {})[eu] ?? vidas; } }
}
function mesaVota(i){ const m = RACE && RACE.m; if (!m || m.f !== "rol" || !(i >= 0 && i < (m.op || []).length) || RACE.acabou) return; RACE.vt = { a:m.a, i }; SOM.clique(); corridaPublica(); mesaRoleta(ON.room.game, ON.room); }
function mesaSaiRoleta(){ const e = $("mRol"); if (e && !e.classList.contains("hide")) { e.classList.add("hide"); document.body.classList.remove("masmRol"); } }
function mesaTick(g){   // LÍDER: roda a regra e grava em game.m (igual ao corridaTick das portas)
  const agora = FB.now(), base = JSON.stringify(g.m || null); if (ON.masmBase === base && performance.now() - ON.masmBaseT < 2000) return;
  const pl = ON.room.players || {}, lv = ON.room.live || {}, vivos = g.order.filter(u => pl[u]), ctx = { vivos, jogadores:g.order, vidas:g.cfg.vidas || 0, inf:!((g.cfg.vidas || 0) > 0), fimPartida:g.fim, sorteiaPergunta:mesaSorteiaPergunta, sorteiaChefe:mesaSorteiaChefe, salaDoAndar:(a, usada) => MASM_CENA.salaDoAndar(a, usada) };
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
  const mao = document.createElement("div"); mao.id = "mMao"; mao.className = "hide"; mao.setAttribute("aria-live", "polite"); document.body.appendChild(mao);
  const rol = document.createElement("div"); rol.id = "mRol"; rol.className = "hide"; rol.setAttribute("role", "dialog"); document.body.appendChild(rol);
  rol.addEventListener("click", e => { const b = e.target.closest(".mrO"); if (b) mesaVota(+b.dataset.i); });
  document.addEventListener("keydown", e => { if (rol.classList.contains("hide")) return; const n = "123".indexOf(e.key); if (n >= 0) { e.preventDefault(); mesaVota(n); } });
  const st = document.createElement("style"); st.textContent = `
  #mMesa { display:none; } body.masmMesa #mMesa { display:block; } body.masmMesa #qp .qh { display:none; }
  body.masmMesa .qt { margin:6px 0 8px; }
  #mPoder { display:none; } body.masmMesa #mPoder:not(:empty) { display:block; margin-top:7px; padding:4px 8px; background:#1a120ce6; border-left:4px solid #ff6a4a; font-family:var(--ui); font-size:12px; line-height:1.35; color:#f3e8cf; text-align:left; }
  #mMira { display:none; } body.masmMesa #mMira:not(:empty) { display:block; margin-top:7px; padding:4px 8px; background:#1a120ce6; border-left:4px solid #8a7a6a; font-family:var(--ui); font-size:12px; line-height:1.35; color:#d9c9ae; text-align:left; } #mMira > b:first-child { font-family:var(--display); font-size:11px; letter-spacing:1px; margin-right:4px; }
  body.masmMesa #mMira.meu:not(:empty) { background:#5c1620; border-color:#ff4a3a; color:#fff; font-size:13px; } #mMira.meu > b:first-child { font-size:12px; color:#ffd257; } body.masmMesa #mMira.meu.ok:not(:empty) { background:#143a5c; border-color:#6fd0ff; } #mMira.meu.ok > b:first-child { color:#8ad4ff; }
  #mPoder > b:first-child, .mFez > b { font-family:var(--display); font-size:11px; letter-spacing:1px; color:#ff8a6a; margin-right:4px; } body.masmMesa #mPoder.novo { animation:mBate .4s .5s cubic-bezier(.2, 1.6, .5, 1) both; }
  .mFez { width:fit-content; max-width:100%; box-sizing:border-box; margin:7px auto 0; padding:4px 8px; background:#1a120ce6; border-left:4px solid #ff6a4a; font-family:var(--ui); font-size:12px; line-height:1.35; color:#f3e8cf; animation:mBate .3s 1.25s both; } .mFez u { text-decoration:line-through; }
  .mCarta.nula { filter:grayscale(1) brightness(.6); } .mCarta.nula b { text-decoration:line-through; } .qt.queimou { color:#ff8a4a; opacity:.75; }
  body.masmCego #ans { color:transparent; -webkit-text-fill-color:transparent; caret-color:#ffb23c; } body.masmCego #ans::placeholder { -webkit-text-fill-color:#ffb23c; color:#ffb23c; opacity:.8; }
  .mFila { display:flex; gap:6px; justify-content:center; }
  .mCarta { --c:#9a9a9a; flex:1 1 0; min-width:0; max-width:112px; box-sizing:border-box; background:#f3e8cf; color:#1a120c; border:2px solid #120c08; box-shadow:inset 0 0 0 2px var(--c), 2px 2px 0 #0008; font-family:var(--display); text-align:center; overflow:hidden; }
  #mMesa .mCarta { height:24px; line-height:20px; background:var(--c); animation:mCai .22s ease both; } #mMesa .mCarta b { font-size:clamp(8px, 2.3vw, 11px); font-weight:700; letter-spacing:0; }
  #mMesa .mCarta.vazia { background:#0006; border:2px dashed #f3e8cf33; box-shadow:none; animation:none; }
  .mCarta.t5 { background:linear-gradient(100deg, #ff9a9a, #ffe07a 30%, #9af0a8 55%, #8ad4ff 78%, #d9a8ff) !important; }
  #mMesa .mFila.cheia { gap:3px; } #mMesa .mFila.cheia .mCarta b { font-size:0; } #mMesa .mCarta.fora { opacity:.55; } .mIt { width:16px; height:16px; margin-left:7px; vertical-align:-4px; image-rendering:pixelated; }
  .mSolo { display:flex; justify-content:center; gap:4px; margin-top:7px; animation:mBate .3s .7s both; } .mSolo span { font-family:var(--ui); font-size:11px; line-height:18px; padding:0 6px; background:#1a120ce6; color:#f3e8cf; border-left:4px solid var(--c, #9a9a9a); display:flex; gap:5px; min-width:0; white-space:nowrap; } .mSolo u { text-decoration:none; overflow:hidden; text-overflow:ellipsis; } .mSolo b { color:var(--gold); } .mSolo.muitos u { display:none; } body.masmMesa .ql { white-space:nowrap; } @media (max-width:520px) { body.masmMesa .ql { letter-spacing:1px; } #mMao .mConta { font-size:12px; } #mMao .mConta b { font-size:15px; } }
  #mRol { position:fixed; inset:0; z-index:5; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; padding:16px 12px 40px; box-sizing:border-box; background:radial-gradient(circle at 50% 45%, #3a1524, #0b0608 72%); font-family:var(--display); color:var(--cream); text-align:center; } #mRol.hide { display:none; }
  #mRol .mrT { font-size:clamp(20px, 6vw, 34px); font-weight:700; letter-spacing:3px; color:#ffd257; text-shadow:3px 3px 0 #120c08; } #mRol .mrS { font-size:clamp(12px, 3.4vw, 16px); min-height:1.4em; }
  #mRol .mrF { display:flex; gap:clamp(6px, 2vw, 14px); width:min(620px, 100%); padding:clamp(8px, 2.4vw, 16px); box-sizing:border-box; background:#8e2c3a; border:4px solid #d9a441; box-shadow:0 0 0 4px #120c08, inset 0 0 0 4px #5c1622, 0 10px 0 4px #0009; }
  #mRol .mrO { position:relative; flex:1 1 0; min-width:0; display:flex; flex-direction:column; align-items:center; gap:5px; padding:8px 4px 10px; background:#1a120c; color:var(--cream); border:3px solid #5a3a20; font-family:var(--display); cursor:pointer; } #mRol .mrO:hover, #mRol .mrO:focus-visible { border-color:#ffd257; outline:none; } #mRol .mrO.meu { border-color:#ffd257; background:#3a2614; }
  #mRol .mrJ { display:block; width:clamp(64px, 20vw, 104px); height:clamp(64px, 20vw, 104px); overflow:hidden; background:linear-gradient(#cdbf9f, #f7eed8 30%, #f7eed8 70%, #cdbf9f); border:3px solid #120c08; } #mRol .mrR { display:block; transform:translateY(-93.75%); animation:mGira calc(1s + var(--i) * .35s) cubic-bezier(.15, .6, .3, 1) both; } #mRol .mrR img { display:block; width:78%; height:auto; aspect-ratio:1; margin:0 auto; padding:11% 0; image-rendering:pixelated; }
  #mRol .mrO b { font-size:clamp(11px, 3.2vw, 16px); color:#ffd257; } #mRol .mrO small { font-family:var(--ui); font-size:clamp(11px, 2.9vw, 13px); line-height:1.25; color:#e6d8bd; flex:1; } #mRol .mrO em { font-family:var(--ui); font-style:normal; font-size:11px; min-height:14px; color:#8ad4ff; overflow-wrap:anywhere; }
  #mRol .mrO:not([data-n=""])::after { content:attr(data-n); position:absolute; top:-12px; right:-8px; min-width:24px; line-height:24px; background:#ffd257; color:#120c08; border:2px solid #120c08; font-weight:700; }
  #mRol .mrB { width:min(620px, 100%); height:6px; margin-top:8px; background:#0008; } #mRol .mrB i { display:block; height:100%; background:#ffd257; transform-origin:left; animation:mEsvai linear both; } #mRol.fim .mrB { visibility:hidden; }
  #mRol.fim .mrO { pointer-events:none; } #mRol.fim .mrO:not(.ganhou) { opacity:.3; } #mRol .mrO.ganhou { border-color:#ffd257; box-shadow:0 0 0 3px #ffd257, 0 0 28px #ffd25799; animation:mBate .4s cubic-bezier(.2, 1.6, .5, 1); } body.masmRol #oRank { visibility:hidden; }
  #mRol .mrO b, #mRol .mrO small { animation:mSurge .2s calc(1s + var(--i) * .35s) both; }   /* o nome só aparece quando o rolo dele para */
  @keyframes mSurge { from { opacity:0; } } @keyframes mGira { from { transform:translateY(0); } } @keyframes mEsvai { to { transform:scaleX(0); } }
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
  @media (prefers-reduced-motion: reduce) { .mCarta, #mMao *, #mRol .mrR, #mRol .mrO, #mRol .mrO b, #mRol .mrO small { animation:none !important; } }
  @media (max-height:520px) { #mMao .mCarta { height:58px; } #mMao .mCarta small { display:none; } #mMao .mNomeMao { margin-top:4px; font-size:18px; } }`;
  document.head.appendChild(st);
  Object.assign(STR.pt, { mCarta:"sua resposta…", mMesaDica:"até {n} respostas cada · iguais em raridade fazem combo", mMesaSo:"até {n} respostas · iguais em raridade fazem combo", mFuria:"ELE ENFURECEU! todo mundo perde 1 ❤ por rodada", mMesaVazia:"RESPOSTAS VIRAM CARTAS E COMBOS",
    mDano:"{n} DE DANO", mFalta1:"falta 1 carta", mFaltaN:"faltam {n} cartas", mFechaMao:"FECHANDO A MÃO…", mE:"e", mMiraEu:"ELE MIROU EM VOCÊ!", mMiraEu2:"jogue {r} ou melhor pra se defender", mMiraOk:"DEFENDIDO!", mMiraOk2:"sua carta vai segurar o golpe", mMiraOutro:"NA MIRA:", mMiraEle:"{n} precisa de {r} ou melhor", mMiraEles:"{n} precisam de {r} ou melhor", mMiraDoeu:"FALTOU UMA {r} PRA DEFENDER", mLevou:"levou!", mDefendeu:"defendeu!", mCartaSegurou:"SUA CARTA SEGUROU O GOLPE",
    mVc:"você", mNinguem:"NINGUÉM JOGOU", mSemCarta:"VOCÊ NÃO JOGOU CARTA", mFuriaDoeu:"ELE ESTÁ FURIOSO", mCarvao:"SÓ COMUM? CARVÃO PRA VOCÊ", mQueimou:"A PERGUNTA QUEIMOU!", mIlusao:"QUE COMBO SERÁ? SÓ NA HORA DO GOLPE", mNaoBateu:"não bateu:", mDobrou:"golpe em dobro!", mMetade:"poucas cartas: golpe pela metade", mCurou:"recuperou {n} de vida", mLevantou:"levantou da cova!",
    mMao_alta:"ATAQUES INDIVIDUAIS", mSozinhas:"{n} individuais", mVeneno:"{n} de veneno", mSegurou:"escudo!", mEscudoSegurou:"O ESCUDO SEGUROU O GOLPE", mRolTit:"CAÇA-NÍQUEIS", mRolVote:"vote num item: o mais votado vale pra todo mundo", mRolEscolha:"escolha um item", mRolGanhou:"{n} venceu! vale pra todo mundo", mRolSeu:"{n} é seu!", mRolEmpate:"empate! a roleta decidiu: {n}",
    mIt_escudo:"ESCUDO", mIt_veneno:"VENENO", mIt_forca:"FORÇA", mIt_carta:"CARTA EXTRA", mIt_vida:"VIDA", mItd_escudo:"segura o próximo golpe", mItd_veneno:"tira 10% do chefão por rodada, nos próximos 2", mItd_forca:"cartas batem 50% mais nos próximos 2", mItd_carta:"+1 resposta por rodada nos próximos 2", mItd_vida:"+1 ❤ pra quem perdeu", mMao_par:"PAR", mMao_doisPares:"DOIS PARES", mMao_trinca:"TRINCA", mMao_sequencia:"SEQUÊNCIA", mMao_fullHouse:"FULL HOUSE", mMao_quadra:"QUADRA", mMao_flush:"FLUSH", mMao_royal:"ROYAL FLUSH" });
  Object.assign(STR.en, { mCarta:"your answer…", mMesaDica:"up to {n} answers each · same rarity makes combos", mMesaSo:"up to {n} answers · same rarity makes combos", mFuria:"IT'S ENRAGED! everyone loses 1 ❤ per round", mMesaVazia:"ANSWERS BECOME CARDS AND COMBOS",
    mDano:"{n} DAMAGE", mFalta1:"1 card left", mFaltaN:"{n} cards left", mFechaMao:"CLOSING THE HAND…", mE:"and", mMiraEu:"IT'S AIMING AT YOU!", mMiraEu2:"play {r} or better to block", mMiraOk:"BLOCKED!", mMiraOk2:"your card will stop the hit", mMiraOutro:"TARGET:", mMiraEle:"{n} needs {r} or better", mMiraEles:"{n} need {r} or better", mMiraDoeu:"YOU NEEDED A {r} TO BLOCK", mLevou:"hit!", mDefendeu:"blocked!", mCartaSegurou:"YOUR CARD STOPPED THE HIT",
    mVc:"you", mNinguem:"NOBODY PLAYED", mSemCarta:"YOU PLAYED NO CARD", mFuriaDoeu:"IT'S ENRAGED", mCarvao:"ONLY COMMONS? COAL FOR YOU", mQueimou:"THE QUESTION BURNED AWAY!", mIlusao:"WHICH COMBO IS IT? WAIT FOR THE HIT", mNaoBateu:"didn't hit:", mDobrou:"double hit!", mMetade:"too few cards: half damage", mCurou:"healed {n}", mLevantou:"it rose from the grave!",
    mMao_alta:"SOLO ATTACKS", mSozinhas:"{n} solo", mVeneno:"{n} poison", mSegurou:"shield!", mEscudoSegurou:"THE SHIELD BLOCKED THE HIT", mRolTit:"SLOT MACHINE", mRolVote:"vote for an item: the most voted goes to everyone", mRolEscolha:"pick an item", mRolGanhou:"{n} wins! everyone gets it", mRolSeu:"{n} is yours!", mRolEmpate:"tie! the machine picked: {n}",
    mIt_escudo:"SHIELD", mIt_veneno:"POISON", mIt_forca:"POWER", mIt_carta:"EXTRA CARD", mIt_vida:"LIFE", mItd_escudo:"blocks the next hit", mItd_veneno:"10% of the boss per round, next 2 bosses", mItd_forca:"cards hit 50% harder, next 2 bosses", mItd_carta:"+1 answer per round, next 2 bosses", mItd_vida:"+1 ❤ if you lost any", mMao_par:"PAIR", mMao_doisPares:"TWO PAIR", mMao_trinca:"THREE OF A KIND", mMao_sequencia:"STRAIGHT", mMao_fullHouse:"FULL HOUSE", mMao_quadra:"FOUR OF A KIND", mMao_flush:"FLUSH", mMao_royal:"ROYAL FLUSH" });
  if (mesaLigada()) {
    STR.pt.d_corrida = "um chefão por andar. A cada rodada sai uma pergunta pra sala toda, e cada resposta certa vira uma carta da raridade dela. Cartas combinam como no pôquer (par, trinca, full house, flush...) e batem juntas com multiplicador; as outras batem sozinhas. O chefão mira em alguém por rodada: quem está na mira precisa de uma carta rara pra se defender. Em grupo, quem não responder também perde ❤. A cada 2 chefões tem caça-níqueis, e a sala vota no item. Cada chefão tem um poder que muda uma regra da luta. Ganha quem fizer mais pontos.";
    STR.en.d_corrida = "one boss per floor. Each round the whole room gets one question, and every correct answer becomes a card of its rarity. Cards combine like poker (pair, three of a kind, full house, flush...) and hit together with a multiplier; the rest hit solo. The boss aims at someone each round: targets need a rare card to block. In a group, not answering also costs ❤. Every 2 bosses there's a slot machine and the room votes on the item. Each boss has a power that changes one rule. Most points wins.";
  }
})();
