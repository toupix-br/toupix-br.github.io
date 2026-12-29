/* ================= 27/12: PROIBIDO DIGITAR — modo de sala novo (pedido do Mateus) =================
   Uma categoria e algumas casas "?". Cada um, na sua vez, digita um item da categoria: acertou uma casa, ela abre e vale 10 pontos.
   Só que 1 das casas (ou 2, o líder escolhe) é PROIBIDA e ninguém sabe qual: quem digitar o item proibido perde 1 vida.
   Estourou o tempo também perde 1 vida. Item que não está nas casas ou que já saiu não custa nada: tenta outro enquanto tem tempo.
   A rodada acaba quando o proibido aparece ou quando todas as outras casas abrem; aí vem outra categoria. Ganha quem sobrar, ou quem
   tiver mais pontos no fim das rodadas.

   As categorias saem do banco de perguntas do jogo (nada novo pra manter): perguntas de lista curta usam a lista inteira como casas
   ("Cite um signo do zodíaco"); as outras usam 8 das respostas COMUNS ("Cite uma fruta"). A conferência é a `acha` de sempre
   (js/perguntas.js): não liga pra acento, maiúscula, plural e erro pequeno de digitação.

   O SEGREDO: quais são as casas e qual é a proibida ficam só na memória do celular do LÍDER (ON.pcSeg), nunca no banco, até a casa
   abrir. Como o jogo não tem servidor, o celular do líder sabe; os dos outros não. Se o líder cai, o novo líder sorteia de novo entre
   as casas que ainda estão fechadas (as abertas continuam valendo).
   Cena e base da sala: js/palco.js. Pra tirar o modo: PROIBIDO_LIGADO = false. */
const PROIBIDO_LIGADO = true;
(() => {
  if (!PROIBIDO_LIGADO || !window.PALCO) return;
  const ID = "proib", CASAS = 8, PTS = 10, REVELA_MS = 6500;
  const str = {
    pt:{ m_proib:"🚫 Proibido Digitar", d_proib:"uma categoria e casas “?”. Na sua vez, digite um item: acertou uma casa, ela abre. Mas uma delas é PROIBIDA: quem digitar perde vida. Estourar o tempo também.",
      pbVidas:"Vidas", pbProib:"Itens proibidos", pbRod:"Rodadas", pbResta:"RESTAM {n}", pbProib1:"1 É PROIBIDO", pbProibN:"{p} SÃO PROIBIDOS",
      pbOk:"✓ {a} abriu “{w}”", pbProibiu:"☠ “{w}” ERA PROIBIDO! {a} perdeu 1 vida", pbForaLista:"“{w}” não está nas casas · tenta outro", pbRep:"“{w}” já saiu · tenta outro",
      pbRev1:"O proibido era “{w}”", pbRevN:"Os proibidos eram {w}", pbRevSem:"Ninguém caiu! O proibido era “{w}”", pbNova:"categoria nova…", pbDica:"digite um item e aperte Enter…" },
    en:{ m_proib:"🚫 Don't Type It", d_proib:"one category and “?” slots. On your turn, type an item: hit a slot and it opens. But one of them is FORBIDDEN: type it and you lose a life. Running out of time costs one too.",
      pbVidas:"Lives", pbProib:"Forbidden items", pbRod:"Rounds", pbResta:"{n} LEFT", pbProib1:"1 IS FORBIDDEN", pbProibN:"{p} ARE FORBIDDEN",
      pbOk:"✓ {a} opened “{w}”", pbProibiu:"☠ “{w}” WAS FORBIDDEN! {a} lost 1 life", pbForaLista:"“{w}” is not in the slots · try another", pbRep:"“{w}” is already out · try another",
      pbRev1:"The forbidden one was “{w}”", pbRevN:"The forbidden ones were {w}", pbRevSem:"Nobody fell! The forbidden one was “{w}”", pbNova:"new category…", pbDica:"type an item and press Enter…" } };
  const M = { id:ID, arena:false, cenario:"show", musica:"caverna", tempos:[10, 15, 20, 30], tempoPad:15, str,
    campos:[{ k:"pv", rot:"pbVidas", ops:[1, 2, 3], pad:2 }, { k:"pp", rot:"pbProib", ops:[1, 2], pad:1 }, { k:"pr", rot:"pbRod", ops:[3, 5, 7, 10], pad:5 }] };
  const V = (g, k) => PALCO.valor(M, g.cfg, k), nomeDe = (r, u) => ((r.players || {})[u] || {}).name || "?";

  /* ---------- as categorias (do banco) ---------- */
  let CAT = null;
  function categorias() { if (CAT && CAT.lang === CFG.lang) return CAT.ids;
    const ids = pool().filter(d => (d.fam === "curada" || d.fam === "stop") && !/_\d?l_/.test(d.id)).filter(d => { const Q = getQ(d.id); if (!Q || Q.exata) return false; const n = Q.lista.length; return (n >= 6 && n <= 14) || Q.lista.filter(a => a.tier === 0).length >= CASAS; }).map(d => d.id);
    CAT = { lang:CFG.lang, ids }; return ids; }
  const curta = Q => Q.lista.length <= 14;
  const quantas = Q => curta(Q) ? Q.lista.length : CASAS;
  // o segredo do líder: quais respostas são as casas (ks, pela posição) e quais posições são proibidas
  function segredo(g) { const x = g.x; if (ON.pcSeg && ON.pcSeg.gid === g.gid && ON.pcSeg.rd === x.rd) return ON.pcSeg;
    const Q = getQ(x.q), K = x.k, ks = Array(K).fill(-1), abertas = { ...(x.ab || {}), ...(x.pr || {}) }; Object.entries(abertas).forEach(([p, a]) => { ks[+p] = a.i; });
    const ja = new Set(ks.filter(i => i >= 0)), cand = embaralha((curta(Q) ? Q.lista : Q.lista.filter(a => a.tier === 0).slice(0, 14)).map(a => a.i).filter(i => !ja.has(i)));
    for (let p = 0; p < K; p++) if (ks[p] < 0) ks[p] = cand.pop();
    const fechadas = embaralha(ks.map((_, p) => p).filter(p => !abertas[p] && ks[p] != null)), falta = Math.max(0, x.np - Object.keys(x.pr || {}).length);
    return ON.pcSeg = { gid:g.gid, rd:x.rd, ks, proib:fechadas.slice(0, falta) }; }

  /* ---------- o juiz (celular do líder) ---------- */
  const tempoMs = (g, r, u) => (g.cfg.tempo || M.tempoPad) * 1000 + EQ.bonusMs(u, g.cfg.tempo || M.tempoPad, r);
  function rodadaNova(g, r, rd, usados, quem, espera) { const q = PALCO.sorteia(categorias(), usados), Q = getQ(q), ini = FB.now() + espera;
    return { f:"vez", q, k:quantas(Q), np:Math.min(V(g, "pp"), quantas(Q) - 2), rd, v:quem, i:ini, t:ini + tempoMs(g, r, quem), us:usados.concat(q).slice(-60) }; }
  M.novo = (g, r) => { if (!categorias().length) return null; const lv = {}, pt = {}; g.order.forEach(u => { lv[u] = V(g, "pv"); pt[u] = 0; });
    return { ...rodadaNova(g, r, 1, [], g.order[0], Math.max(0, g.t0 - FB.now()) + 2600), n:1, R:V(g, "pr"), lv, pt }; };
  function proxCom(g, r, de, lv) { const o = g.order, i = o.indexOf(de); for (let k = 1; k <= o.length; k++) { const u = o[(i + k + o.length) % o.length]; if ((r.players || {})[u] && (lv[u] | 0) > 0) return u; } return null; }
  const acabou = (g, r, lv) => { const v = g.order.filter(u => (r.players || {})[u] && (lv[u] | 0) > 0).length; return v === 0 || (g.order.length > 1 && v <= 1); };
  function passa(g, r, up, lv, espera) { const x = g.x, nx = proxCom(g, r, x.v, lv), ini = FB.now() + espera; if (!nx) return revela(g, r, up, lv);
    Object.assign(up, { "x/v":nx, "x/n":x.n + 1, "x/i":ini, "x/t":ini + tempoMs(g, r, nx) }); return up; }
  function revela(g, r, up, lv) { const x = g.x, s = segredo(g); Object.assign(up, { "x/f":"rev", "x/v":null, "x/n":x.n + 1, "x/t":FB.now() + REVELA_MS, "x/todas":s.ks, "x/fp":s.proib.concat(Object.keys(x.pr || {}).map(Number)), "x/ult":acabou(g, r, lv) || x.rd >= x.R ? 1 : 0 }); return up; }
  M.tick = (g, r) => { const x = g.x, agora = FB.now(), pl = r.players || {}, lv = { ...(x.lv || {}) };
    if (x.f === "rev") { if (agora < x.t) return null; if (x.ult) return { phase:"fim" };
      const quem = proxCom(g, r, x.pri || g.order[0], lv) || g.order[0], nv = rodadaNova(g, r, x.rd + 1, x.us || [], quem, 1500); ON.pcSeg = null;
      return { "x/f":nv.f, "x/q":nv.q, "x/k":nv.k, "x/np":nv.np, "x/rd":nv.rd, "x/v":nv.v, "x/i":nv.i, "x/t":nv.t, "x/us":nv.us, "x/n":x.n + 1, "x/ab":null, "x/pr":null, "x/fp":null, "x/todas":null, "x/pri":quem, "x/ev":{ id:agora, k:"nova" } }; }
    if (acabou(g, r, lv)) return revela(g, r, {}, lv);
    if (!pl[x.v] || !(lv[x.v] > 0)) return passa(g, r, {}, lv, 300);   // quem estava na vez saiu da sala
    const s = segredo(g), Q = getQ(x.q), ev = k => ({ id:agora, k, u:x.v, n:x.n });
    if (agora > x.t) { lv[x.v]--; const up = { ["x/lv/" + x.v]:lv[x.v], "x/ev":ev("tempo") }; return acabou(g, r, lv) ? revela(g, r, up, lv) : passa(g, r, up, lv, 1400); }
    const c = PALCO.novoEnvio(g, r, x.v); if (!c || c.n !== x.n || !c.w || agora < x.i - 500) return null;
    const w = String(c.w).slice(0, 40), a = acha(w, Q), p = a ? s.ks.indexOf(a.i) : -1;
    if (p < 0) return { "x/ev":{ ...ev("fora"), w } };
    if ((x.ab || {})[p] || (x.pr || {})[p]) return { "x/ev":{ ...ev("rep"), w:a.nome } };
    if (s.proib.includes(p)) { lv[x.v]--; s.proib = s.proib.filter(q => q !== p); const up = { ["x/pr/" + p]:{ u:x.v, i:a.i }, ["x/lv/" + x.v]:lv[x.v], "x/ev":{ ...ev("proib"), w:a.nome } };
      return !s.proib.length || acabou(g, r, lv) ? revela({ ...g, x:{ ...x, pr:{ ...(x.pr || {}), [p]:{ u:x.v, i:a.i } } } }, r, up, lv) : passa(g, r, up, lv, 1800); }
    const up = { ["x/ab/" + p]:{ u:x.v, i:a.i }, ["x/pt/" + x.v]:((x.pt || {})[x.v] || 0) + PTS, "x/ev":{ ...ev("ok"), w:a.nome } }, abertas = Object.keys(x.ab || {}).length + 1;
    return abertas >= x.k - x.np ? revela(g, r, up, lv) : passa(g, r, up, lv, 900); };

  /* ---------- a tela de cada um ---------- */
  M.envia = (t, r) => { const g = r.game, x = g.x; if (x.f !== "vez" || x.v !== ON.uid) return false; PALCO.manda(g, { n:x.n, w:t.slice(0, 40) }); PALCO.aviso(tr("pcEnviado")); return true; };
  M.tela = (r, g) => { const x = g.x, Q = getQ(x.q), E = PALCO.el, eu = ON.uid, rev = x.f === "rev", ab = x.ab || {}, pr = x.pr || {}, fp = x.fp || [];
    E("pcCat").textContent = Q ? (CFG.lang === "en" && Q.en ? Q.en : Q.q) : "…"; E("pcSub").textContent = tr("pcRodada", { n:x.rd, t:x.R });
    let h = ""; for (let p = 0; p < x.k; p++) { const a = ab[p] || pr[p], i = a ? a.i : rev && x.todas ? x.todas[p] : -1, nome = i >= 0 && Q && Q.lista[i] ? Q.lista[i].nome : "?", ruim = !!pr[p] || (rev && fp.includes(p));
      h += `<span class="pcCasa${i >= 0 ? " aberta" : ""}${ruim ? " proibida" : ""}${rev && !a ? " sobrou" : ""}">${ruim ? "☠ " : ""}${esc(nome)}</span>`; }
    if (E("pcGrade").dataset.h !== h) { E("pcGrade").dataset.h = h; E("pcGrade").innerHTML = h; E("pcGrade").className = "pcCasas"; }
    const resta = x.k - Object.keys(ab).length - Object.keys(pr).length, np = x.np - Object.keys(pr).length;
    E("pcResta").innerHTML = rev ? "" : tr("pbResta", { n:resta }) + (np > 0 ? ` · <b>${np > 1 ? tr("pbProibN", { p:np }) : tr("pbProib1")}</b>` : "");
    const max = V(g, "pv"), fora = {}; g.order.forEach(u => { if (!((x.lv || {})[u] > 0)) fora[u] = 1; });
    const minha = x.f === "vez" && x.v === eu, viva = (x.lv || {})[eu] > 0, naRoda = g.order.includes(eu);
    PALCO.mostra({ jog:PALCO.jogadores(r, g, x.lv, max, fora), vez:rev ? null : x.v, fala:rev || minha ? "" : ((r.live || {})[x.v] || {}).t || "", ini:x.i, fim:rev ? 0 : x.t, pausa:rev });
    PALCO.campo(minha, minha ? tr("pbDica") : tr(!naRoda ? "pcAssiste" : viva ? "pcEspere" : "pcFora"));
    if (rev) { const nomes = fp.map(p => Q && x.todas && Q.lista[x.todas[p]] ? Q.lista[x.todas[p]].nome : "?"), caiu = Object.keys(pr).length > 0;
      PALCO.aviso(nomes.length > 1 ? tr("pbRevN", { w:nomes.map(n => `“${n}”`).join(" · ") }) : tr(caiu ? "pbRev1" : "pbRevSem", { w:nomes[0] || "?" })); }
    else if (!ON.pbMsgAte || performance.now() > ON.pbMsgAte) PALCO.aviso(minha ? tr("pcSua") : tr("pcVez", { a:nomeDe(r, x.v) })); };
  M.evento = (ev, r, g) => { const a = nomeDe(r, ev.u), meu = ev.u === ON.uid, fala = (k, v, alerta, ms = 2200) => { ON.pbMsgAte = performance.now() + ms; PALCO.aviso(tr(k, v), alerta); };
    try { if (ev.k === "ok") { PALCO.fx("ok", { u:ev.u }); SOM.pousa(1); fala("pbOk", { a, w:ev.w }); }
      else if (ev.k === "proib") { PALCO.fx("dano", { u:ev.u }); SOM.bote ? SOM.bote() : SOM.erro(); fala("pbProibiu", { a, w:ev.w }, true, 3000); }
      else if (ev.k === "tempo") { PALCO.fx("dano", { u:ev.u }); SOM.erro(); fala("pcTempo", { a }, true); }
      else if (ev.k === "fora" && meu) { SOM.erro(); fala("pbForaLista", { w:ev.w }, true); }
      else if (ev.k === "rep" && meu) { SOM.erro(); fala("pbRep", { w:ev.w }, true); }
      else if (ev.k === "nova") { SOM.conta && SOM.conta(false); fala("pbNova", {}, false, 1400); } } catch (e) {} };
  M.sai = () => { if (ON) ON.pbMsgAte = 0; };
  M.juiz = (g, r) => { const x = g.x, ini = FB.now() + 800; return x.f === "vez" && x.v ? { "x/i":ini, "x/t":ini + tempoMs(g, r, x.v) } : null; };
  try { PALCO.modo(M); } catch (e) { console.error("[proibido]", e); }
})();
