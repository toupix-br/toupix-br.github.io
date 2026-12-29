/* ================= GUARDA-ROUPA NOVO: A TELA (28/12/2026, pedido do Mateus) =================
   Palco grande e vivo de um lado, catálogo em grade do outro (no celular: palco fixo em cima, grade rolando embaixo, botão de comprar no polegar).
   Esta tela é só a CARA. O dinheiro e o save continuam 100% no js/v6-moedas-e-guarda-roupa.js:
     - comprar e vestir = V6.abreLoja(aba) + V6.clicaItem(id), a mesma porta de sempre (inclusive o "COMPRAR? SIM/NÃO" do js/loja-confirma.js);
     - este arquivo NUNCA escreve em V6.S (moedas, itens, pago, uso). Experimentar um item trancado no palco é só desenho: usa uma cópia do visual;
     - favoritos e "visuais salvos" ficam em chaves próprias do localStorage (tpGrFav, tpGrVisuais), fora do save do jogo.
   Como abre: o guarda-roupa antigo (#v6loja) abre por baixo, como sempre, e esta tela aparece por cima dele. Fechou aqui, fecha lá pelo botão dele.
   Modo de teste: ?wardrobeDebug=1 → tudo liberado e 99.999 moedas DE MENTIRA, só dentro desta tela. Nada é salvo, nada é comprado de verdade.
   Pra desligar a tela nova (volta o guarda-roupa antigo, com os itens novos na lista dele): GR_TELA_LIGADA = false, ou ?guardaroupa=0. */
var GR_TELA_LIGADA = !/[?&]guardaroupa=0/.test(location.search);
var GR_TELA = (() => {
  "use strict";
  if (typeof V6 === "undefined" || !V6.GRUPOS || !document.getElementById("v6loja")) return null;
  const el = id => document.getElementById(id), calmo = () => { try { return V6.calmo() || !!window.TOUPIX_LEVE; } catch (e) { return false; } };   /* 28/12: "Gráficos leves" conta como modo calmo aqui */
  const TESTE = /[?&]wardrobeDebug=1/.test(location.search);
  const CAT = (typeof GR_CATALOGO !== "undefined" && GR_CATALOGO) || {}, CH = (typeof GR_CHEFOES !== "undefined" && GR_CHEFOES) || null, PRE = CH ? CH.PRE : "chefao_";
  const TX = {
    pt: { titulo: "GUARDA-ROUPA", volta: "Voltar", todos: "Todos", meus: "Meus", faltam: "Faltam", fav: "★ Favoritos", animais: "Animais", galera: "Galera", chefoes: "Chefões ★",
      ordPad: "Ordem: padrão", ordPreco: "Ordem: preço", ordRar: "Ordem: raridade",
      comum: "COMUM", raro: "RARO", epico: "ÉPICO", lendario: "LENDÁRIO", chefao: "CHEFÃO · MÍTICO", trofeu: "TROFÉU DE CHEFÃO", gratis: "DE GRAÇA",
      novo: "NOVO", derrotado: "DERROTADO!", especial: "EDIÇÃO ESPECIAL",
      equipar: "EQUIPAR", equipado: "EQUIPADO ✓", comprar: "COMPRAR · 🪙 {n}", faltamN: "Faltam 🪙 {n}", trancado: "🔒 SÓ NA MASMORRA", emUso: "em uso", tenho: "é seu",
      adquirido: "ADQUIRIDO!", vestiu: "EQUIPADO!", parado: "Parado", passo: "Andando", pulo: "Pulando", vitoria: "Vitória", dano: "Dano", vira: "Virar", zoom: "Zoom",
      fCamarim: "Camarim", fDia: "Dia", fCavada: "Cavada", fMasmorra: "Masmorra", fVirada: "Virada", fArena: "Arena",
      aleatorio: "🎲 Aleatório", padrao: "↺ Padrão", visuais: "Visuais:", salvar: "Salvar o visual de agora no espaço {n}", usar: "Vestir o visual {n}", vazio: "O espaço {n} está vazio: toque no 💾 pra guardar o visual de agora.", salvo: "Visual {n} guardado.",
      avisoChefao: "O chefão usa o visual dele: chapéu, rosto, extra e roupa não aparecem nele. O mascote aparece.",
      descChefao: "Chefão da Masmorra jogável.", descDesc: "Você já venceu: {p}% de desconto de honra.", descTrof: "Só cai na Masmorra, de quem vence este chefão.", descAura: "Aura: fica no lugar do mascote. Aqui e nos modos de palco ela se mexe; no resto do jogo ela aparece parada em volta do bicho.",
      teste: "MODO DE TESTE · tudo liberado, moedas de mentira, nada é salvo", favOn: "Tirar dos favoritos", favOff: "Pôr nos favoritos", nada: "Nada aqui com esse filtro." },
    en: { titulo: "WARDROBE", volta: "Back", todos: "All", meus: "Mine", faltam: "Missing", fav: "★ Favorites", animais: "Animals", galera: "Crew", chefoes: "Bosses ★",
      ordPad: "Order: default", ordPreco: "Order: price", ordRar: "Order: rarity",
      comum: "COMMON", raro: "RARE", epico: "EPIC", lendario: "LEGENDARY", chefao: "BOSS · MYTHIC", trofeu: "BOSS TROPHY", gratis: "FREE",
      novo: "NEW", derrotado: "DEFEATED!", especial: "SPECIAL EDITION",
      equipar: "EQUIP", equipado: "EQUIPPED ✓", comprar: "BUY · 🪙 {n}", faltamN: "🪙 {n} short", trancado: "🔒 DUNGEON ONLY", emUso: "in use", tenho: "yours",
      adquirido: "ACQUIRED!", vestiu: "EQUIPPED!", parado: "Idle", passo: "Walking", pulo: "Jumping", vitoria: "Victory", dano: "Hurt", vira: "Flip", zoom: "Zoom",
      fCamarim: "Dressing room", fDia: "Day", fCavada: "Dig", fMasmorra: "Dungeon", fVirada: "New Year", fArena: "Arena",
      aleatorio: "🎲 Random", padrao: "↺ Default", visuais: "Looks:", salvar: "Save the current look in slot {n}", usar: "Wear look {n}", vazio: "Slot {n} is empty: tap 💾 to store the current look.", salvo: "Look {n} stored.",
      avisoChefao: "The boss wears its own look: hat, face, extra and clothes don't show on it. The pet does.",
      descChefao: "Playable Dungeon boss.", descDesc: "You already beat it: {p}% honor discount.", descTrof: "Only drops in the Dungeon, from whoever beats this boss.", descAura: "Aura: takes the pet slot. It moves here and in the stage modes; elsewhere it shows still around your animal.",
      teste: "TEST MODE · everything unlocked, fake coins, nothing is saved", favOn: "Remove from favorites", favOff: "Add to favorites", nada: "Nothing here with this filter." } };
  const t = (k, v) => String((TX[CFG.lang === "en" ? "en" : "pt"])[k] || k).replace(/\{(\w+)\}/g, (_, n) => v[n]);
  const som = (n, ...a) => { try { SOM.init(); SOM[n](...a); } catch (e) {} };
  const le = (k, pad) => { try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? pad : v; } catch (e) { return pad; } };
  const guarda = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  /* ---------- estado ---------- */
  const ANIM = ["bicho", "chapeu", "rosto", "extra", "roupa", "mascote"];     // os grupos que vestem o bicho (os outros três são da naja)
  const DBG = TESTE ? { moedas: 99999, itens: {}, uso: null } : null;
  let aberta = false, aba = 0, sub = "todos", filtro = "todos", ordem = "pad", sel = null, prev = null, fav = le("tpGrFav", []), visuais = le("tpGrVisuais", [null, null, null]);
  let pose = "parado", vira = false, zoom = 1, fundo = le("tpGrFundo", "camarim");
  const grupo = () => V6.GRUPOS[aba][0], listaDe = k => V6.GRUPOS.find(g => g[0] === k)[1];
  const meu = id => V6.tem(id) || (!!DBG && (!!DBG.itens[id] || listaDe2(id)));     // no teste: o que foi "comprado" de mentira e os troféus de chefão contam como seus
  const listaDe2 = id => { for (const g of V6.GRUPOS) { const it = g[1].find(x => x[0] === id); if (it) return !!it[2]; } return false; };
  const moedas = () => DBG ? DBG.moedas : V6.S.moedas;
  const emUso = k => { if (DBG) { const id = (DBG.uso || {})[k], L = listaDe(k); return L.some(x => x[0] === id) ? id : L[0][0]; } return V6.emUso(k); };
  const visual = () => Object.fromEntries(V6.GRUPOS.map(([k]) => [k, emUso(k)]));   // o visual de agora, completo (o save pode não ter todas as chaves)
  const ehChefao = id => typeof id === "string" && id.indexOf(PRE) === 0;
  const ehNovo = id => ehChefao(id) || !!((CAT.bichos || {})[id] != null || (CAT.itens || {})[id] != null);
  const raridade = (id, preco, chefe) => { if (ehChefao(id)) return "chefao"; if (chefe) return "trofeu"; const r = (CAT.raridade || {})[id]; if (r) return r; if (!preco) return "gratis";
    const E = CAT.escada || [[150, "comum"], [500, "raro"], [1500, "epico"], [3000, "lendario"]]; for (const [ate, nome] of E) if (preco <= ate) return nome; return "lendario"; };
  const PESO = { gratis: 0, comum: 1, raro: 2, epico: 3, lendario: 4, trofeu: 5, chefao: 6 };

  /* ---------- a tela (montada uma vez) ---------- */
  const raiz = document.createElement("div"); raiz.id = "grTela"; raiz.className = "hide"; raiz.setAttribute("role", "dialog"); raiz.setAttribute("aria-modal", "true"); raiz.setAttribute("aria-labelledby", "grTit");
  raiz.innerHTML = `<div class="grCort" aria-hidden="true"><i></i><i></i></div>
    <header class="grTopo"><button type="button" id="grVolta" class="grBt"></button><h2 id="grTit"></h2><span class="grMoe" id="grMoe" aria-live="polite"></span></header>
    <p class="grTeste hide" id="grTeste"></p>
    <div class="grCorpo">
      <section class="grPalco" aria-label="palco">
        <div class="grCenaBox"><canvas id="grCena"></canvas><div class="grCarimbo hide" id="grCarimbo" aria-hidden="true"></div>
          <div class="grFicha"><b id="grNome"></b><span class="grSelo" id="grRar"></span><button type="button" class="grEstrela" id="grFav">☆</button><small id="grDesc"></small></div></div>
        <div class="grCtrl"><div class="grLinha" id="grPoses"></div><div class="grLinha" id="grFundos"></div><div class="grLinha" id="grAtalhos"></div></div>
      </section>
      <section class="grLado">
        <nav class="grAbas" id="grAbas" aria-label="abas"></nav>
        <div class="grFiltros" id="grFiltros"></div>
        <p class="grAviso hide" id="grAviso"></p>
        <div class="grGrade" id="grGrade"></div>
      </section>
    </div>
    <footer class="grBarra"><span id="grMsg" aria-live="polite"></span><button type="button" class="btn lava" id="grAcao"></button></footer>`;
  document.body.appendChild(raiz);
  const cena = el("grCena"), gc = cena.getContext("2d");

  /* ---------- miniaturas ---------- */
  const mini = (k, id) => { const uso = { ...prev, [k]: id };
    try {
      if (/^naja/.test(k)) { const c = document.createElement("canvas"); sPaint(c, V6.najaVestida(V6.naja0(), uso), 2); return c; }
      if (k === "bicho" && window.GALERA_RETRATO && GALERA_RETRATO.tem(id)) return GALERA_RETRATO.pinta(id, 3);
      if (k === "mascote" && V6.TROF[id] && !V6.TROF[id].aura) return V6.trofeuSo(id, 3) || V6.bicho(undefined, 4, uso);
      if (k === "bicho") return V6.bicho(undefined, 4, { bicho: id, chapeu: ehChefao(id) ? "capacete" : prev.chapeu, rosto: "semRosto", extra: "semExtra", roupa: "semRoupa", mascote: "semMascote" });
      return V6.bicho(undefined, 4, uso);
    } catch (e) { const c = document.createElement("canvas"); c.width = c.height = 8; return c; } };
  const guardaMini = new Map();                                                      // cada miniatura é desenhada uma vez por visual (a grade é refeita a cada clique)
  const miniDe = (k, id) => { const resto = k === "bicho" ? (ehChefao(id) ? "" : prev.chapeu) : JSON.stringify({ ...prev, [k]: 0 }), ch = k + "|" + id + "|" + resto + "|" + CFG.lang; let c = guardaMini.get(ch);
    if (!c) { if (guardaMini.size > 500) guardaMini.clear(); c = mini(k, id); guardaMini.set(ch, c); } return c; };
  const fila = []; let filaQ = 0;                                                     // os chefões são encolhidos um por vez, só quando o cartão aparece na tela
  const anda = () => { filaQ = 0; const f = fila.shift(); if (!f) return; try { if (f.c.isConnected) { const m = miniDe("bicho", f.id); f.c.width = m.width; f.c.height = m.height; f.c.getContext("2d").drawImage(m, 0, 0); f.c.classList.remove("grEspera"); } } catch (e) {} if (fila.length) filaQ = setTimeout(anda, 16); };
  const olheiro = "IntersectionObserver" in window ? new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { olheiro.unobserve(e.target); fila.push({ c: e.target, id: e.target.dataset.id }); if (!filaQ) filaQ = setTimeout(anda, 16); } }); }, { root: el("grGrade"), rootMargin: "120px" }) : null;

  /* ---------- a grade ---------- */
  function itens() { const k = grupo(); let L = listaDe(k).map(([id, preco, chefe], i) => ({ id, preco, chefe, i, r: raridade(id, preco, chefe) }));
    if (k === "bicho" && sub !== "todos") L = L.filter(o => sub === "chefoes" ? ehChefao(o.id) : sub === "galera" ? /^g[A-Z]/.test(o.id) : !ehChefao(o.id) && !/^g[A-Z]/.test(o.id));
    if (filtro === "meus") L = L.filter(o => meu(o.id)); else if (filtro === "faltam") L = L.filter(o => !meu(o.id)); else if (filtro === "fav") L = L.filter(o => fav.includes(o.id));
    if (ordem === "preco") L.sort((a, b) => a.preco - b.preco || a.i - b.i); else if (ordem === "rar") L.sort((a, b) => PESO[b.r] - PESO[a.r] || b.preco - a.preco || a.i - b.i);
    return L; }
  function pintaGrade() { const k = grupo(), box = el("grGrade"), L = itens(), usando = emUso(k), rola = box.scrollTop; box.innerHTML = ""; fila.length = 0;
    if (!L.length) { const p = document.createElement("p"); p.className = "grNada"; p.textContent = t("nada"); box.appendChild(p); }
    L.forEach(o => { const b = document.createElement("button"), meuE = meu(o.id); b.type = "button"; b.dataset.id = o.id; b.className = "grItem r-" + o.r + (o.id === usando ? " uso" : meuE ? " tem" : "") + (o.id === sel ? " sel" : "");
      let c; if (ehChefao(o.id) && CH && !CH.pronto(o.id.slice(PRE.length)) && olheiro) { c = document.createElement("canvas"); c.width = 104; c.height = 100; c.className = "grEspera"; c.dataset.id = o.id; olheiro.observe(c); } else c = miniDe(k, o.id);
      b.appendChild(c);
      const n = document.createElement("b"); n.textContent = V6.nomeItem(o.id); b.appendChild(n);
      const s = document.createElement("small"); s.textContent = o.id === usando ? t("emUso") : meuE ? t("tenho") : o.chefe ? "🔒 " + tr("mChefe_" + o.chefe) : o.preco ? "🪙 " + fmtL(o.preco) : t("gratis"); b.appendChild(s);
      const selos = []; if (ehNovo(o.id)) selos.push(["novo", t("novo")]); if (ehChefao(o.id) && CH && CH.derrotado(o.id.slice(PRE.length))) selos.push(["derr", t("derrotado")]); if (o.id === "noel" || o.id === "anonovo") selos.push(["esp", t("especial")]); if (V6.TROF[o.id] && V6.TROF[o.id].aura) selos.push(["esp", "AURA"]);
      selos.forEach(([cl, tx]) => { const i = document.createElement("i"); i.className = "grTag " + cl; i.textContent = tx; b.appendChild(i); });
      if (fav.includes(o.id)) { const i = document.createElement("i"); i.className = "grTag favo"; i.textContent = "★"; b.appendChild(i); }
      b.setAttribute("aria-label", `${V6.nomeItem(o.id)}, ${t(o.r)}, ${s.textContent}`); box.appendChild(b); });
    box.scrollTop = rola;
    const av = el("grAviso"), mostra = ehChefao(prev.bicho) && ["chapeu", "rosto", "extra", "roupa"].includes(k); av.classList.toggle("hide", !mostra); if (mostra) av.textContent = t("avisoChefao"); }
  function pintaAbas() { const N = L10("v6Tabs"); el("grAbas").innerHTML = V6.GRUPOS.map((g, i) => `<button type="button" data-aba="${i}" class="${i === aba ? "on" : ""}">${N[i] || g[0]}</button>`).join("");
    const F = [["todos", t("todos")], ["meus", t("meus")], ["faltam", t("faltam")], ["fav", t("fav")]], S2 = [["todos", t("todos")], ["animais", t("animais")], ["galera", t("galera")], ["chefoes", t("chefoes")]];
    el("grFiltros").innerHTML = (grupo() === "bicho" ? `<div class="grSub">${S2.map(([k, n]) => `<button type="button" data-sub="${k}" class="${k === sub ? "on" : ""}">${n}</button>`).join("")}</div>` : "")
      + `<div class="grFil">${F.map(([k, n]) => `<button type="button" data-fil="${k}" class="${k === filtro ? "on" : ""}">${n}</button>`).join("")}<button type="button" data-ord="1" class="grOrd">${t(ordem === "pad" ? "ordPad" : ordem === "preco" ? "ordPreco" : "ordRar")}</button></div>`; }
  function pintaFicha() { const k = grupo(), id = sel || emUso(k), it = listaDe(k).find(x => x[0] === id) || [id, 0], r = raridade(it[0], it[1], it[2]), meuE = meu(id), usando = emUso(k) === id;
    el("grNome").textContent = V6.nomeItem(id); const s = el("grRar"); s.textContent = t(r); s.className = "grSelo r-" + r;
    let d = ""; if (ehChefao(id)) { const c = id.slice(PRE.length), H = (typeof ALB_HIST !== "undefined" && ALB_HIST[CFG.lang === "en" ? "en" : "pt"]) || {}; d = H[c] || t("descChefao"); if (CH && CH.derrotado(c) && !meuE) d += " " + t("descDesc", { p: Math.round(((CAT.chefoes || {}).descontoDerrotado || 0) * 100) }); } else if (it[2]) d = t("descTrof"); else if (V6.TROF[id] && V6.TROF[id].aura) d = t("descAura");
    el("grDesc").textContent = d; const f = el("grFav"), on = fav.includes(id); f.textContent = on ? "★" : "☆"; f.classList.toggle("on", on); f.setAttribute("aria-label", t(on ? "favOn" : "favOff"));
    const a = el("grAcao"), falta = it[1] - moedas(); a.disabled = false; a.className = "btn lava";
    if (usando) { a.textContent = t("equipado"); a.disabled = true; a.className = "btn ghost"; } else if (meuE) a.textContent = t("equipar");
    else if (it[2]) { a.textContent = t("trancado"); a.className = "btn ghost"; } else if (falta > 0) { a.textContent = t("faltamN", { n: fmtL(falta) }); a.className = "btn ghost falta"; } else a.textContent = t("comprar", { n: fmtL(it[1]) }); }
  let moeV = null, moeQ = 0;
  function pintaMoedas(pula) { const alvo = moedas(), e = el("grMoe"); cancelAnimationFrame(moeQ); if (moeV == null || pula || calmo()) { moeV = alvo; e.textContent = "🪙 " + fmtL(alvo); return; }
    const de = moeV, t0 = performance.now(); const passo = a => { const p = Math.min(1, (a - t0) / 600); moeV = Math.round(de + (alvo - de) * (1 - Math.pow(1 - p, 3))); e.textContent = "🪙 " + fmtL(moeV); if (p < 1) moeQ = requestAnimationFrame(passo); }; moeQ = requestAnimationFrame(passo); e.classList.remove("pulo"); void e.offsetWidth; e.classList.add("pulo"); }
  function pintaTudo() { el("grTit").textContent = t("titulo"); el("grVolta").textContent = "◀ " + t("volta"); pintaAbas(); pintaGrade(); pintaFicha(); pintaControles(); pintaMoedas(true); }
  function pintaControles() {
    el("grPoses").innerHTML = [["parado", t("parado")], ["passo", t("passo")], ["pulo", t("pulo")], ["vitoria", t("vitoria")], ["dano", t("dano")]].map(([k, n]) => `<button type="button" data-pose="${k}" class="${k === pose ? "on" : ""}">${n}</button>`).join("") + `<button type="button" data-vira="1" class="${vira ? "on" : ""}">⇄ ${t("vira")}</button><button type="button" data-zoom="1" class="${zoom > 1 ? "on" : ""}">🔍 ${t("zoom")}</button>`;
    el("grFundos").innerHTML = ["camarim", "dia", "cavada", "masmorra", "virada", "arena"].map(k => `<button type="button" data-fundo="${k}" class="${k === fundo ? "on" : ""}">${t("f" + k[0].toUpperCase() + k.slice(1))}</button>`).join("");
    el("grAtalhos").innerHTML = `<button type="button" data-atalho="aleatorio">${t("aleatorio")}</button><button type="button" data-atalho="padrao">${t("padrao")}</button><span>${t("visuais")}</span>` + [0, 1, 2].map(i => `<button type="button" data-vis="${i}" class="grVis${visuais[i] ? " tem" : ""}" aria-label="${t("usar", { n: i + 1 })}">${i + 1}</button><button type="button" data-salva="${i}" class="grSalva" aria-label="${t("salvar", { n: i + 1 })}">💾</button>`).join(""); }

  /* ---------- vestir, comprar ---------- */
  const diz = (txt, erro) => { const m = el("grMsg"); m.textContent = txt || ""; m.classList.toggle("erro", !!erro); };
  function veste(k, id) { if (DBG) { if (!meu(id)) return false; DBG.uso = { ...(DBG.uso || V6.S.uso), [k]: id }; return true; }
    if (!V6.tem(id)) return false; const i = V6.GRUPOS.findIndex(g => g[0] === k); if (i < 0) return false; try { V6.abreLoja(i); V6.clicaItem(id); } catch (e) { console.error("[guarda-roupa]", e); return false; } return V6.emUso(k) === id; }
  function escolhe(id) { const k = grupo(), antes = prev[k]; sel = id; prev = { ...prev, [k]: id }; diz("");
    const it = listaDe(k).find(x => x[0] === id) || [id, 0], r = raridade(it[0], it[1], it[2]);
    if (meu(id) && emUso(k) !== id) { if (veste(k, id)) { prev = { ...visual(), [k]: id }; reage(k === "bicho" ? "troca" : "encaixe", r); carimbo(t("vestiu")); } }
    else if (antes !== id) reage(k === "bicho" ? "troca" : "encaixe", r, true);
    pintaGrade(); pintaFicha(); pintaMoedas(); }
  function acao() { const k = grupo(), id = sel || emUso(k), it = listaDe(k).find(x => x[0] === id); if (!it) return; const r = raridade(it[0], it[1], it[2]);
    if (meu(id)) { escolhe(id); return; }
    if (it[2]) { diz(tr("mItSo", { x: tr("mChefe_" + it[2]), p: typeof premioPct === "function" ? premioPct() : "?" }), true); treme(el("grAcao")); som("erro"); return; }
    if (moedas() < it[1]) { diz(t("faltamN", { n: fmtL(it[1] - moedas()) }), true); treme(el("grAcao")); som("erro"); return; }
    if (DBG) { DBG.itens[id] = 1; DBG.moedas -= it[1]; veste(k, id); prev = visual(); sel = id; festa(r, id); pintaGrade(); pintaFicha(); pintaMoedas(); return; }   // teste: compra de mentira
    const i = V6.GRUPOS.findIndex(g => g[0] === k); try { V6.abreLoja(i); V6.clicaItem(id); } catch (e) { console.error("[guarda-roupa]", e); return; }
    const conf = el("v7conf"), fim = () => { if (V6.tem(id)) { prev = visual(); sel = id; festa(r, id); } pintaGrade(); pintaFicha(); pintaMoedas(); };
    if (conf && !conf.classList.contains("hide")) { const olha = setInterval(() => { if (conf.classList.contains("hide")) { clearInterval(olha); setTimeout(fim, 30); } }, 120); } else fim(); }
  function variosVestem(alvo) { let n = 0; ANIM.concat(["najaCor", "najaTopo", "najaEst"]).forEach(k => { const id = alvo[k]; if (id && id !== emUso(k) && meu(id) && listaDe(k).some(x => x[0] === id)) { if (veste(k, id)) n++; } });
    prev = visual(); sel = null; if (!DBG) { const i = aba; try { V6.abreLoja(i); } catch (e) {} } return n; }
  function atalho(q) {
    if (q === "padrao") { const alvo = {}; ANIM.forEach(k => { alvo[k] = k === "bicho" ? emUso(k) : listaDe(k)[0][0]; }); variosVestem(alvo); reage("encaixe", "comum"); }
    if (q === "aleatorio") { const alvo = {}; ANIM.forEach(k => { const L = listaDe(k).filter(x => meu(x[0])); if (L.length) alvo[k] = L[Math.floor(Math.random() * L.length)][0]; });
      if (calmo()) { variosVestem(alvo); } else { roleta = { ate: performance.now() + 620, alvo, prox: 0 }; som("veio", 2); } }
    pintaGrade(); pintaFicha(); }
  let roleta = null;

  /* ---------- o palco ---------- */
  let W = 0, H = 0, U = 3, fundoC = null, fundoK = "", quadro = 0, T0 = performance.now(), parts = [], anim = null, tremor = 0, clarao = 0, piscaEm = 0, sprK = "", spr = {};
  const R = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const sorte = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const degrade = (g, w, y0, y1, a, b) => { for (let y = Math.round(y0); y < y1; y++) { const p = (y - y0) / Math.max(1, y1 - y0 - 1); for (let x = 0; x < w; x++) { g.fillStyle = p + (BAYER[(y & 3) * 4 + (x & 3)] / 16 - .5) * .22 < .5 ? a : b; g.fillRect(x, y, 1, 1); } } };
  function fazFundo() { const w = Math.ceil(W / U), h = Math.ceil(H / U), c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"), chao = Math.round(h * .78);
    if (fundo === "camarim") { degrade(g, w, 0, chao, "#2a1118", "#4a1c24");
      for (let x = 0; x < w; x += 7) { R(g, x, 0, 3, chao, "#6b1f2a"); R(g, x + 3, 0, 1, chao, "#8a2a36"); R(g, x + 6, 0, 1, chao, "#3a1018"); }                    // cortina de veludo
      R(g, 0, 0, w, 5, "#3a2412"); R(g, 0, 5, w, 1, "#c98f1c"); for (let x = 2; x < w; x += 9) R(g, x, 6, 5, 2 + (x % 2), "#c98f1c");                                  // sanefa
      for (let y = 8; y < chao; y++) { const m = (y - 8) / (chao - 8) * w * .30 + w * .06; for (let x = Math.round(w / 2 - m); x < w / 2 + m; x++) if (BAYER[(y & 3) * 4 + (x & 3)] < 5) R(g, x, y, 1, 1, "#ffe9a8"); }   // holofote
      R(g, 0, chao, w, h - chao, "#5a3a22"); for (let y = chao; y < h; y += 4) R(g, 0, y, w, 1, "#3e2716"); for (let x = 0; x < w; x += 11) R(g, x + ((chao % 3) * 2), chao, 1, h - chao, "#472d19");
      g.fillStyle = "#ffe9a8"; for (let dx = -w * .2; dx < w * .2; dx++) if (BAYER[(Math.round(dx) & 3) * 4 + 1] < 7) g.fillRect(Math.round(w / 2 + dx), chao + 1 + ((Math.round(dx) & 1)), 1, 1); }
    else if (fundo === "dia") { degrade(g, w, 0, chao, "#6fc3ff", "#bfe6ff"); [[.18, .2, 16], [.62, .12, 22], [.84, .3, 12]].forEach(([x, y, r]) => { R(g, w * x, h * y, r, 4, "#ffffff"); R(g, w * x + 3, h * y - 3, r - 7, 3, "#ffffff"); R(g, w * x + 2, h * y + 4, r - 4, 1, "#dff2ff"); });
      for (let x = 0; x < w; x++) { const m = Math.round(chao - 6 - 5 * Math.sin(x / 17) - 3 * Math.sin(x / 7 + 1)); R(g, x, m, 1, chao - m, "#5aa86a"); }
      R(g, 0, chao, w, h - chao, "#4c9a3c"); R(g, 0, chao, w, 2, "#7fd05a"); for (let x = 1; x < w; x += 5) R(g, x, chao + 3 + (x % 4), 1, 2, "#3b7f2e"); }
    else if (fundo === "cavada") { degrade(g, w, 0, h, "#5a3a22", "#2e1c10"); for (let i = 0; i < w * h / 26; i++) { const x = sorte(i, 1) * w, y = sorte(i, 2) * h; R(g, x, y, 2, 1, sorte(i, 3) > .5 ? "#6e4a2c" : "#241509"); }
      [["#7fe0ff", 9], ["#ffd257", 23], ["#ff7ab0", 37], ["#9cff8a", 51]].forEach(([cor, s]) => { const x = 4 + sorte(s, 4) * (w - 12), y = 4 + sorte(s, 5) * (chao - 14); R(g, x, y, 3, 3, cor); R(g, x + 1, y - 1, 1, 1, "#ffffff"); R(g, x - 1, y + 1, 1, 1, "#1a1008"); });
      R(g, 0, chao, w, h - chao, "#3a2616"); R(g, 0, chao, w, 1, "#7a5432"); }
    else if (fundo === "masmorra") { R(g, 0, 0, w, h, "#2a2a36"); for (let y = 0; y < chao; y += 7) for (let x = -((y / 7) % 2) * 7; x < w; x += 14) { R(g, x, y, 13, 6, "#3a3a4a"); R(g, x, y, 13, 1, "#4a4a5e"); R(g, x, y + 5, 13, 1, "#22222c"); }
      [.16, .84].forEach(px => { const x = Math.round(w * px); R(g, x - 1, chao * .42, 3, 7, "#5a3a22"); R(g, x - 2, chao * .42 - 4, 5, 4, "#ffb347"); R(g, x - 1, chao * .42 - 6, 3, 3, "#ffe08a"); for (let y = 0; y < 26; y++) for (let dx = -13; dx < 14; dx++) if (dx * dx + (y - 12) * (y - 12) < 150 && BAYER[(y & 3) * 4 + (dx & 3)] < 3) R(g, x + dx, chao * .42 - 16 + y, 1, 1, "#ffb34766"); });
      R(g, 0, chao, w, h - chao, "#33333f"); for (let x = 0; x < w; x += 12) R(g, x, chao, 1, h - chao, "#22222c"); R(g, 0, chao, w, 1, "#55556a"); }
    else if (fundo === "virada") { degrade(g, w, 0, chao, "#0b1030", "#2a1a52"); for (let i = 0; i < 60; i++) R(g, sorte(i, 6) * w, sorte(i, 7) * chao * .8, 1, 1, sorte(i, 8) > .6 ? "#ffffff" : "#9fb4ff");
      [[.22, .25, "#ffd257"], [.74, .2, "#ff7ab0"], [.5, .12, "#7fe0ff"]].forEach(([fx, fy, cor], n) => { for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, r = 5 + sorte(i, n + 9) * 9; R(g, w * fx + Math.cos(a) * r, h * fy + Math.sin(a) * r * .9, 1, 1, cor); if (i % 2) R(g, w * fx + Math.cos(a) * r * .5, h * fy + Math.sin(a) * r * .45, 1, 1, "#ffffff"); } });
      for (let x = 0; x < w; x++) { const m = Math.round(chao - 4 - 4 * Math.abs(Math.sin(x / 23))); R(g, x, m, 1, chao - m, "#1a1238"); } R(g, 0, chao, w, h - chao, "#241a44"); R(g, 0, chao, w, 1, "#4a3a86"); }
    else { degrade(g, w, 0, chao * .5, "#f0c070", "#ffe2a6"); R(g, 0, chao * .5, w, chao * .5, "#b9854a"); for (let y = 0; y < 4; y++) for (let x = (y % 2) * 3; x < w; x += 6) { R(g, x, chao * .5 + 2 + y * 5, 4, 4, ["#7a4a2a", "#c23a3a", "#3a6ac2", "#e0c070"][(x + y) % 4]); R(g, x + 1, chao * .5 + 1 + y * 5, 2, 2, "#e8c39e"); }   // arquibancada
      [.08, .92].forEach(px => { R(g, w * px - 3, chao * .3, 6, chao * .7, "#e8dcc0"); R(g, w * px - 4, chao * .3, 8, 2, "#fff6dc"); R(g, w * px + 1, chao * .3, 2, chao * .7, "#b9ad92"); });
      R(g, 0, chao, w, h - chao, "#d9b072"); for (let x = 0; x < w; x += 3) if (sorte(x, 11) > .6) R(g, x, chao + 2 + sorte(x, 12) * (h - chao - 3), 2, 1, "#b98f52"); R(g, 0, chao, w, 1, "#f6dca0"); }
    fundoC = c; fundoK = fundo + "|" + w + "x" + h; }
  function mede() { const b = cena.parentElement.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2); W = Math.max(120, Math.round(b.width * dpr)); H = Math.max(100, Math.round(b.height * dpr)); if (cena.width !== W || cena.height !== H) { cena.width = W; cena.height = H; }
    U = Math.max(2, Math.round(Math.min(W / 150, H / 110))); const k = fundo + "|" + Math.ceil(W / U) + "x" + Math.ceil(H / U); if (k !== fundoK) fazFundo(); }
  const sprite = (p, uso, k) => { const ch = JSON.stringify(uso) + "|" + k; if (ch !== sprK) { sprK = ch; spr = {}; } if (!spr[p]) { try { spr[p] = V6.bicho(p === "idle" ? undefined : p, 2 * k, uso); } catch (e) { spr[p] = document.createElement("canvas"); } } return spr[p]; };
  const solta = (n, f) => { if (calmo()) return; for (let i = 0; i < n; i++) parts.push(f(i)); if (parts.length > 220) parts.splice(0, parts.length - 220); };
  function reage(tipo, r, soPrevia) { const peso = PESO[r] || 0, agora = performance.now(); anim = { tipo, t0: agora, ms: tipo === "troca" ? 420 : 300 }; if (calmo()) return;
    const cx = W / 2, cy = H * .62;
    if (tipo === "troca") { solta(16 + peso * 3, i => { const a = i / 16 * 6.283; return { x: cx, y: cy, vx: Math.cos(a) * (1.4 + Math.random() * 2) * U, vy: Math.sin(a) * (1 + Math.random() * 1.6) * U - U, g: .05 * U, t: 0, ms: 420 + Math.random() * 200, cor: peso >= 6 ? ["#ffd257", "#ff7a3d", "#ffffff"][i % 3] : peso >= 3 ? ["#ffd257", "#fff0a8"][i % 2] : ["#e9e2d8", "#cfc6b8"][i % 2], s: U * (1 + (i % 2)) }; });
      clarao = peso >= 4 ? .5 : .22; if (peso >= 6) { tremor = 300; clarao = .8; try { if (window.RAGNA_SOM && RAGNA_SOM.toca) RAGNA_SOM.toca("trompa"); else som("pousa", 5); } catch (e) { som("pousa", 5); } } else if (!soPrevia) som("veio", Math.min(6, 1 + peso)); else som("clique"); }
    else { solta(7, i => ({ x: cx + (Math.random() - .5) * 60 * U / 3, y: cy - 60 * U / 3 - Math.random() * 30 * U / 3, vx: (Math.random() - .5) * 1.4 * U, vy: -1.2 * U - Math.random() * U, g: .06 * U, t: 0, ms: 380 + Math.random() * 160, cor: i % 2 ? "#ffd257" : "#ffffff", s: U, estrela: 1 })); if (!soPrevia) som("clique"); } }
  function festa(r, id) { const peso = PESO[r] || 1; carimbo(t("adquirido"), true); som("pousa", Math.min(6, 2 + peso)); if (calmo()) return;
    solta(20 + peso * 6, i => ({ x: Math.random() * W, y: -10 - Math.random() * H * .3, vx: (Math.random() - .5) * U, vy: (1.5 + Math.random() * 2) * U, g: .03 * U, t: 0, ms: 1100 + Math.random() * 500, cor: ["#ffd257", "#ffc23d", "#fff0a8"][i % 3], s: U * 2, moeda: 1 }));
    reage("troca", r); if (ehChefao(id)) { anim = { tipo: "revela", t0: performance.now(), ms: 900 }; tremor = 500; } }
  function carimbo(txt, grande) { const c = el("grCarimbo"); c.textContent = txt; c.className = "grCarimbo" + (grande ? " grande" : ""); void c.offsetWidth; c.classList.add("vai"); clearTimeout(carimbo.q); carimbo.q = setTimeout(() => c.classList.add("hide"), 1100); }
  const treme = e => { e.classList.remove("treme"); void e.offsetWidth; e.classList.add("treme"); };
  function desenha(agora) { quadro = requestAnimationFrame(desenha); if (!aberta || document.hidden) return; mede(); const tt = agora - T0, g = gc; g.imageSmoothingEnabled = false;
    if (roleta) { if (agora >= roleta.ate) { const a = roleta.alvo; roleta = null; variosVestem(a); reage("troca", "epico"); pintaGrade(); pintaFicha(); } else if (agora >= roleta.prox) { roleta.prox = agora + 70; const al = {}; ANIM.forEach(k => { const L = listaDe(k).filter(x => meu(x[0])); if (L.length) al[k] = L[Math.floor(Math.random() * L.length)][0]; }); prev = { ...prev, ...al }; som("clique"); } }
    let sx = 0, sy = 0; if (tremor > 0 && !calmo()) { tremor -= 16; sx = (Math.random() - .5) * U * 2; sy = (Math.random() - .5) * U * 2; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(fundoC, 0, 0, fundoC.width, fundoC.height, Math.round(sx), Math.round(sy), fundoC.width * U, fundoC.height * U);
    const chao = Math.round(Math.ceil(H / U) * .78) * U, naja = /^naja/.test(grupo()), chefe = ehChefao(prev.bicho);
    if (fundo === "camarim" && !calmo()) for (let i = 0; i < 14; i++) { const px = (sorte(i, 20) * W + Math.sin(tt / 1900 + i) * 14 * U) % W, py = (sorte(i, 21) * chao + tt / 60 * (.3 + sorte(i, 22))) % chao; g.globalAlpha = .35; R(g, px, chao - py, U, U, "#ffe9a8"); g.globalAlpha = 1; }   // poeirinha no holofote
    // o tamanho do bicho: cabe em 62% da altura acima do chão
    const k = Math.max(2, Math.floor(Math.min(chao * .86 / 50, W * .8 / 52) * (zoom > 1 ? 1.35 : 1)));
    let p = "idle", dy = 0, ex = 1, ey = 1, rot = 0, verm = 0;
    if (pose === "parado") { if (agora > piscaEm) { p = "blink"; if (agora > piscaEm + 140) piscaEm = agora + 1800 + Math.random() * 2600; } if (chefe && !calmo()) dy = -Math.round((Math.sin(tt / 520) * .5 + .5) * 2) * U; else if (!calmo()) ey = 1 + Math.sin(tt / 640) * .012; }
    else if (pose === "passo") { p = Math.floor(tt / 190) % 2 ? "dig" : "idle"; }
    else if (pose === "pulo" || pose === "vitoria") { const c = (tt % 900) / 900, s = Math.sin(Math.min(1, c / .7) * Math.PI); dy = -s * 16 * U; ey = c < .7 ? 1 + s * .08 : 1 - Math.sin((c - .7) / .3 * Math.PI) * .12; ex = 2 - ey; if (pose === "vitoria" && Math.floor(tt / 220) !== Math.floor((tt - 16) / 220)) solta(2, i => ({ x: W / 2 + (Math.random() - .5) * 52 * k, y: chao - 46 * k * Math.random(), vx: 0, vy: -U * .8, g: 0, t: 0, ms: 520, cor: i ? "#ffd257" : "#ffffff", s: U, estrela: 1 })); }
    else if (pose === "dano") { const c = (tt % 1100) / 1100; if (c < .35) { rot = Math.sin(c * 60) * .06; verm = 1 - c / .35; sx += Math.sin(c * 80) * U * 1.5; } }
    if (anim) { const a = Math.min(1, (agora - anim.t0) / anim.ms); if (a >= 1) anim = null; else if (!calmo()) { if (anim.tipo === "troca") { const s = Math.sin(a * Math.PI); ey *= 1 + (a < .5 ? -s * .22 : s * .1); ex *= 1 + (a < .5 ? s * .2 : -s * .08); } else if (anim.tipo === "encaixe") { dy += -Math.sin(a * Math.PI) * 4 * U; } else if (anim.tipo === "revela") { g.globalAlpha = Math.min(.8, a < .45 ? a / .45 * .8 : (1 - a) * 1.45); R(g, 0, 0, W, H, "#05030a"); g.globalAlpha = 1; ey *= 1 + Math.sin(a * Math.PI) * .12; } } }
    // sombra no chão
    const img = naja ? (() => { const ch = "naja" + JSON.stringify(prev) + k; if (spr._k !== ch) { const c = document.createElement("canvas"); try { sPaint(c, V6.najaVestida(V6.naja0(), prev), Math.max(2, Math.round(k * .8))); } catch (e) {} spr._k = ch; spr._n = c; } return spr._n; })() : sprite(p, { bicho: prev.bicho, chapeu: prev.chapeu, rosto: prev.rosto, extra: prev.extra, roupa: prev.roupa, mascote: prev.mascote }, k);
    const w = img.width, h = img.height, cx = Math.round(W / 2 + sx), base = chao + Math.round(U * 2);
    g.globalAlpha = .28; R(g, cx - w * .3, base - U, w * .6 * (1 + dy / (60 * U)), U * 2, "#000000"); g.globalAlpha = 1;
    if (chefe && !calmo()) { const pal = (() => { try { return GR_PORTA.pecas.PAL8[prev.bicho][0][1]; } catch (e) { return "#ffd257"; } })(); for (let i = 0; i < 12; i++) { const c = ((tt / 1400 + sorte(i, 30)) % 1), px = cx + (sorte(i, 31) - .5) * w * 1.1, py = base - c * h * 1.15; g.globalAlpha = (1 - c) * .8; R(g, px, py, U, U * (1 + (i % 2)), i % 3 ? pal : "#ffffff"); } g.globalAlpha = 1; }   // a aura do chefão: brasas subindo
    g.save(); g.translate(cx, base + dy + Math.round(sy)); g.rotate(rot); g.scale((vira ? -1 : 1) * ex, ey); g.drawImage(img, -Math.round(w / 2), -h); g.restore();
    if (!naja && !calmo() && typeof GR_AURA !== "undefined" && GR_AURA) { const au = GR_AURA.de(prev); if (au) { try { GR_AURA.pinta(g, au, cx, base + dy, w, h, tt, U); } catch (e) {} } }   // a aura animada (no desenho do bicho ela é parada)
    if (verm > 0 && !calmo()) { g.globalAlpha = verm * .25; R(g, 0, 0, W, H, "#ff2a2a"); g.globalAlpha = 1; }
    if (clarao > 0) { g.globalAlpha = Math.min(1, clarao); R(g, 0, 0, W, H, "#ffffff"); g.globalAlpha = 1; clarao -= .06; }
    for (let i = parts.length - 1; i >= 0; i--) { const q = parts[i]; q.t += 16; if (q.t >= q.ms) { parts.splice(i, 1); continue; } q.x += q.vx; q.y += q.vy; q.vy += q.g; g.globalAlpha = Math.min(1, (q.ms - q.t) / 200);
      if (q.moeda) { R(g, q.x - q.s, q.y - q.s, q.s * 2, q.s * 2, "#c98f1c"); R(g, q.x - q.s + U * .5, q.y - q.s + U * .5, q.s * 2 - U, q.s * 2 - U, q.cor); } else if (q.estrela) { R(g, q.x - q.s, q.y, q.s * 3, q.s, q.cor); R(g, q.x, q.y - q.s, q.s, q.s * 3, q.cor); } else R(g, q.x, q.y, q.s, q.s, q.cor); }
    g.globalAlpha = 1; }

  /* ---------- abrir, fechar, cliques ---------- */
  const loja = el("v6loja");
  function abre() { if (aberta) return; aberta = true; prev = visual(); sel = null; aba = Math.max(0, [...(el("v6abas") || { children: [] }).children].findIndex(b => b.classList && b.classList.contains("on"))); if (aba < 0) aba = 0;
    if (CH && CH.acertaPrecos) CH.acertaPrecos(); el("grTeste").classList.toggle("hide", !TESTE); if (TESTE) el("grTeste").textContent = t("teste");
    raiz.classList.remove("hide", "aberta"); raiz.classList.toggle("grCalmo", calmo()); document.body.classList.add("grOn"); pintaTudo(); diz(""); T0 = performance.now(); piscaEm = T0 + 1200; cancelAnimationFrame(quadro); quadro = requestAnimationFrame(desenha);
    if (calmo()) raiz.classList.add("aberta"); else { void raiz.offsetWidth; raiz.classList.add("aberta"); som("cava"); } try { el("grVolta").focus({ preventScroll: true }); } catch (e) {} }
  function some() { if (!aberta) return; aberta = false; raiz.classList.add("hide"); raiz.classList.remove("aberta"); document.body.classList.remove("grOn"); cancelAnimationFrame(quadro); parts.length = 0; roleta = null; fila.length = 0; }
  function fecha() { if (!aberta) return; some(); try { if (!loja.classList.contains("hide")) el("v6lojaX").click(); } catch (e) {} }
  raiz.addEventListener("click", e => { const b = e.target.closest("button"); if (!b || !raiz.contains(b)) { if (e.target === cena) { anim = { tipo: "encaixe", t0: performance.now(), ms: 300 }; reage("encaixe", "comum"); } return; }
    const d = b.dataset;
    if (b.id === "grVolta") return fecha(); if (b.id === "grAcao") return acao();
    if (b.id === "grFav") { const id = sel || emUso(grupo()), i = fav.indexOf(id); if (i >= 0) fav.splice(i, 1); else fav.push(id); guarda("tpGrFav", fav); som("clique"); pintaGrade(); pintaFicha(); return; }
    if (d.id) return escolhe(d.id);
    if (d.aba != null) { aba = +d.aba; sel = null; prev = { ...prev }; som("clique"); pintaAbas(); pintaGrade(); pintaFicha(); el("grGrade").scrollTop = 0; return; }
    if (d.sub) { sub = d.sub; som("clique"); pintaAbas(); pintaGrade(); el("grGrade").scrollTop = 0; return; }
    if (d.fil) { filtro = d.fil; som("clique"); pintaAbas(); pintaGrade(); return; }
    if (d.ord) { ordem = ordem === "pad" ? "preco" : ordem === "preco" ? "rar" : "pad"; som("clique"); pintaAbas(); pintaGrade(); return; }
    if (d.pose) { pose = d.pose; T0 = performance.now(); som("clique"); pintaControles(); return; }
    if (d.vira) { vira = !vira; som("clique"); pintaControles(); return; }
    if (d.zoom) { zoom = zoom > 1 ? 1 : 2; som("clique"); pintaControles(); return; }
    if (d.fundo) { fundo = d.fundo; guarda("tpGrFundo", fundo); fundoK = ""; som("clique"); pintaControles(); return; }
    if (d.atalho) return atalho(d.atalho);
    if (d.salva != null) { const i = +d.salva; visuais[i] = visual(); guarda("tpGrVisuais", visuais); diz(t("salvo", { n: i + 1 })); som("veio", 3); pintaControles(); return; }
    if (d.vis != null) { const i = +d.vis, v = visuais[i]; if (!v) { diz(t("vazio", { n: i + 1 })); som("erro"); return; } variosVestem(v); reage("troca", "raro"); pintaGrade(); pintaFicha(); return; } });
  addEventListener("keydown", e => { if (aberta && e.key === "Escape" && (!el("v7conf") || el("v7conf").classList.contains("hide"))) { e.preventDefault(); e.stopPropagation(); fecha(); } }, true);
  addEventListener("resize", () => { if (aberta) fundoK = ""; });
  if (GR_TELA_LIGADA) new MutationObserver(() => { const vis = !loja.classList.contains("hide"); if (vis && !aberta) abre(); else if (!vis && aberta) some(); }).observe(loja, { attributes: true, attributeFilter: ["class"] });
  return { abre, fecha, aberta: () => aberta, teste: TESTE, estado: () => ({ aba, sub, filtro, ordem, sel, prev, pose, fundo, moedas: moedas() }) };
})();
