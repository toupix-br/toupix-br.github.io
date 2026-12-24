/* 14/12 (pedido do quito): MODO DESAFIO ACADÊMICO
   Perguntas de nível superior, por MATÉRIA e por TÓPICO (dá pra escolher os tópicos).
   - 5 vidas na partida: cada erro (ou "não sei") tira 1; a aula acaba quando as 5 acabam (ou quando as perguntas dos tópicos escolhidos acabam).
   - A resposta tem que ser aquilo mesmo; erro de digitação pequeno passa, outro termo não (ver js/academico-confere.js).
   - Cenário: a sala de aula com a Naja professora e os bichos de alunos (ver js/academico-sala.js).
   - Ranking por matéria, por número de acertos (Firebase: academico/<matéria>/<uid>, só sobe se for o seu melhor).
     Sem internet, mostra o seu recorde guardado no aparelho.
   - As perguntas de cada matéria ficam em academico/<matéria>.js e só são baixadas quando a pessoa escolhe a matéria
     (não pesam na abertura do jogo).
   Cada acerto dá 2 moedas; a cada 5 seguidos, mais 5 de bônus.
   - 24/12: a aula começa pelas perguntas de ENEM/vestibular e vai subindo pras de nível superior (montaBaralho); as que a pessoa ainda não viu
     vêm antes, e até 3 que ela errou da última vez voltam no meio. No fim aparece "PRA REVISAR", com cada erro e a resposta certa. */
(function () {
  const MATERIAS = [
    ["historia", "História", "🏛️", "#d9a441"], ["geografia", "Geografia", "🌎", "#3fae5c"], ["matematica", "Matemática", "➗", "#4aa3ff"],
    ["biologia", "Biologia", "🧬", "#86c24f"], ["quimica", "Química", "⚗️", "#a35cff"], ["fisica", "Física", "🧲", "#ff8a3d"],
    ["fisiologia", "Fisiologia e Anatomia", "🫀", "#ff5f7a"], ["filosofia", "Filosofia", "🦉", "#c9a0ff"], ["sociologia", "Sociologia", "👥", "#57e0e6"],
    ["literatura", "Literatura", "📚", "#f5c36b"]
  ];
  const VIDAS = 5, MOEDAS_POR_ACERTO = 2, CHAVE = "digAcad1", VERSAO_BANCO = "2", SEQ = 5, BONUS_SEQ = 5;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lerL = () => { try { const v = JSON.parse(localStorage.getItem(CHAVE)); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; } };
  const gravaL = v => { try { localStorage.setItem(CHAVE, JSON.stringify(v)); } catch (e) {} };
  let LOC = Object.assign({ nome: "", rec: {}, topicos: {}, vistas: {}, errei: {} }, lerL());
  const som = k => { try { SOM.init(); SOM[k] && SOM[k](); } catch (e) {} };
  window.ACAD_BANCO = window.ACAD_BANCO || {};

  /* ---------- estado da partida ---------- */
  let J = null;            // { mat, topicos, baralho, i, vidas, acertos, atual, travado, inicio }
  let aberto = false;

  /* ---------- carregar as perguntas da matéria (só quando escolhe) ---------- */
  const carregando = {};
  function carrega(m) {
    if (ACAD_BANCO[m]) return Promise.resolve(ACAD_BANCO[m]);
    if (carregando[m]) return carregando[m];
    return carregando[m] = new Promise((ok, erro) => { const s = document.createElement("script"); s.src = `academico/${m}.js?v=${VERSAO_BANCO}`;
      s.onload = () => ACAD_BANCO[m] ? ok(ACAD_BANCO[m]) : erro(new Error("vazio")); s.onerror = () => { delete carregando[m]; s.remove(); erro(new Error("rede")); }; document.head.appendChild(s); });
  }
  const respostas = q => String(q[1]).split("|").map(s => s.trim()).filter(Boolean);
  function rivaisDe(m) { const b = ACAD_BANCO[m]; if (!b) return []; if (b._rivais) return b._rivais; const r = new Set();
    Object.values(b.topicos).forEach(l => l.forEach(q => respostas(q).forEach(x => r.add(x)))); (b.rivais || []).forEach(x => r.add(x)); return b._rivais = [...r]; }

  /* ---------- montar a tela ---------- */
  function monta() {
    if ($("acad")) return;
    const d = document.createElement("div"); d.id = "acad"; d.className = "hide"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Desafio Acadêmico");
    d.innerHTML = `
      <div id="acTopo">
        <button type="button" class="btn ghost" id="acSair">◀ SAIR</button>
        <div id="acInfo"><b id="acMat"></b><small id="acTop"></small></div>
        <div id="acVidas" aria-label="vidas"></div>
        <div id="acPts" aria-live="polite"><small>ACERTOS</small><b id="acN">0</b></div>
      </div>
      <div id="acQuadro" class="hide"><div id="acCab"></div><div id="acPerg"></div><div id="acVolta" aria-live="assertive"></div></div>
      <form id="acBar" class="hide" autocomplete="off">
        <input id="acIn" type="text" maxlength="60" placeholder="sua resposta…" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Sua resposta">
        <button class="btn lava" id="acVai" type="submit">✋ RESPONDER</button>
        <button class="btn ghost" id="acNaoSei" type="button" title="Mostra a resposta e tira 1 vida">NÃO SEI</button>
        <button class="btn hide" id="acProx" type="button">PRÓXIMA ▶</button>
      </form>
      <div id="acMenu" class="acPainel"></div>
      <div id="acFim" class="acPainel hide"></div>
      <div id="acRank" class="acPainel hide"></div>`;
    document.body.appendChild(d);
    ACAD_SALA.monta(d);
    ACAD_SALA.aoMedir(posQuadro); teclado();
    let certeza = 0;   // sair no meio da aula pede um segundo toque (a partida não vai pro ranking)
    $("acSair").onclick = () => { som("clique"); if (J && !J.fim && Date.now() > certeza) { certeza = Date.now() + 3000; $("acSair").textContent = "SAIR MESMO?"; setTimeout(() => { if ($("acSair")) $("acSair").textContent = "◀ SAIR"; }, 3000); return; }
      certeza = 0; $("acSair").textContent = "◀ SAIR"; J = null; if ($("acMenu").classList.contains("hide") || !J) menuAcad(); };
    $("acBar").onsubmit = e => { e.preventDefault(); responde(); };
    $("acNaoSei").onclick = () => { som("clique"); naoSei(); };
    $("acProx").onclick = () => { som("clique"); proxima(); };
    addEventListener("keydown", e => { if (!aberto) return; if (e.key === "Escape") { const v = [...document.querySelectorAll("#acad .acPainel:not(.hide) [data-volta]")][0]; if (v) v.click(); }
      if (e.key === "Enter" && J && J.travado && !$("acProx").classList.contains("hide")) { e.preventDefault(); proxima(); } });
  }
  // celular: o teclado do aparelho cobre a parte de baixo. A barra de resposta sobe pra cima dele e a sala volta pro topo, pra pergunta não sumir
  function teclado() {
    const vv = window.visualViewport; if (!vv) return;
    const ve = () => { const d = $("acad"); if (!aberto) return; const kb = Math.round(innerHeight - vv.height), on = kb > 120 && vv.scale < 1.05;
      d.style.transform = on && vv.offsetTop > 0 ? `translateY(${Math.round(vv.offsetTop)}px)` : ""; $("acBar").style.bottom = on ? kb + 6 + "px" : ""; };
    vv.addEventListener("resize", ve); vv.addEventListener("scroll", ve);
  }
  function posQuadro(q) {
    const el = $("acQuadro"); if (!el || !q) return;
    const pad = Math.round(Math.min(q.w, q.h) * .06);
    Object.assign(el.style, { left: q.x + "px", top: q.y + "px", width: q.w + "px", height: q.h + "px", padding: `${pad}px ${pad + 4}px` });
    ajustaTexto();
  }
  // a pergunta tem que caber no quadro: diminui a letra até caber
  function ajustaTexto() {
    const el = $("acQuadro"), p = $("acPerg"); if (!el || !p || el.classList.contains("hide")) return;
    let f = Math.min(30, Math.max(15, el.clientWidth / 18)); p.style.fontSize = f + "px";
    for (let i = 0; i < 20 && el.scrollHeight > el.clientHeight + 1 && f > 11; i++) { f -= 1; p.style.fontSize = f + "px"; }
  }
  const painel = id => ["acMenu", "acFim", "acRank"].forEach(p => $(p).classList.toggle("hide", p !== id));
  function vidasUI() { const v = J ? J.vidas : VIDAS; $("acVidas").innerHTML = Array.from({ length: VIDAS }, (_, i) => `<i class="${i < v ? "" : "foi"}">❤</i>`).join(""); }
  function topoUI() { const M = MAT(J && J.mat); $("acMat").textContent = M ? M[2] + " " + M[1].toUpperCase() : "DESAFIO ACADÊMICO"; $("acTop").textContent = J ? (J.topicos.length === 1 ? J.topicos[0] : J.topicos.length + " tópicos") : "";
    $("acN").textContent = J ? J.acertos : 0; vidasUI(); }
  const MAT = m => MATERIAS.find(x => x[0] === m);

  /* ---------- abrir / fechar ---------- */
  function abre() {
    monta(); aberto = true; $("acad").classList.remove("hide"); document.body.classList.add("acadOn");
    try { menu0(false); } catch (e) {}
    ACAD_SALA.liga({}); J = null; menuAcad(); som("camada");
  }
  function fecha() { aberto = false; J = null; ACAD_SALA.desliga(); $("acad").classList.add("hide"); document.body.classList.remove("acadOn"); }
  const menu0 = on => { if (typeof window.menu === "function") window.menu(on); };

  /* ---------- 1) escolher a matéria ---------- */
  function menuAcad() {
    J = null; topoUI(); $("acQuadro").classList.add("hide"); $("acBar").classList.add("hide"); $("acTopo").classList.add("noMenu");
    const m = $("acMenu"); painel("acMenu");
    m.innerHTML = `<h2>🎓 DESAFIO ACADÊMICO</h2>
      <p class="acAjuda">A professora Naja pergunta, você digita a resposta exata. <b>5 vidas</b>: cada erro tira uma.
        Erro de digitação pequeno passa (<i>falamge dital</i> vale <i>falange distal</i>), mas outro termo não (<i>quino</i> não vale <i>quimo</i>).</p>
      <div class="acGrade">${MATERIAS.map(([id, nome, ic, cor]) => `<button type="button" class="acMat" data-m="${id}" style="--c:${cor}"><span>${ic}</span><b>${esc(nome)}</b><small>${LOC.rec[id] ? "recorde " + LOC.rec[id].a : "&nbsp;"}</small></button>`).join("")}</div>
      <div class="acLinha"><button type="button" class="btn ghost" data-volta id="acFecha">◀ VOLTAR</button><button type="button" class="btn" id="acVerRank">🏆 RANKING</button></div>`;
    m.querySelectorAll(".acMat").forEach(b => b.onclick = () => { som("clique"); topicos(b.dataset.m); });
    $("acFecha").onclick = () => { som("clique"); fecha(); };
    $("acVerRank").onclick = () => { som("clique"); ranking(MATERIAS[0][0]); };
    setTimeout(() => { const b = m.querySelector(".acMat"); if (b && matchMedia("(pointer:fine)").matches) b.focus(); }, 50);
  }

  /* ---------- 2) escolher os tópicos ---------- */
  async function topicos(mat) {
    const m = $("acMenu"), M = MAT(mat); painel("acMenu");
    m.innerHTML = `<h2>${M[2]} ${esc(M[1].toUpperCase())}</h2><p class="acAjuda">Carregando as perguntas…</p>`;
    let B; try { B = await carrega(mat); } catch (e) { m.innerHTML = `<h2>${M[2]} ${esc(M[1].toUpperCase())}</h2><p class="acAjuda">Não deu pra baixar as perguntas agora. Confira a internet e tente de novo.</p><div class="acLinha"><button type="button" class="btn ghost" data-volta id="acV">◀ VOLTAR</button><button type="button" class="btn" id="acTenta">TENTAR DE NOVO</button></div>`; $("acV").onclick = menuAcad; $("acTenta").onclick = () => topicos(mat); return; }
    const nomes = Object.keys(B.topicos), salvos = LOC.topicos[mat], marcado = t => !Array.isArray(salvos) || !salvos.length || salvos.includes(t);
    const total = nomes.reduce((s, t) => s + B.topicos[t].length, 0);
    // tópicos separados por nível: ENEM e vestibular / ensino superior (o banco diz quais são de nível superior)
    const sup = new Set(B.superior || []), medio = nomes.filter(t => !sup.has(t)), alto = nomes.filter(t => sup.has(t));
    const grupos = [["medio", "ENEM E VESTIBULAR", medio], ["superior", "ENSINO SUPERIOR", alto]].filter(g => g[2].length);
    m.innerHTML = `<h2>${M[2]} ${esc(M[1].toUpperCase())}</h2>
      <p class="acAjuda">Escolha os tópicos da aula (${total} perguntas na matéria). O ranking é da matéria inteira.</p>
      ${grupos.map(([nv, rot, ts]) => `${grupos.length > 1 ? `<h3 class="acNivel">${rot} <small>${ts.reduce((s, t) => s + B.topicos[t].length, 0)}</small></h3>` : ""}
      <div class="acTops">${ts.map(t => `<label class="acTop"><input type="checkbox" data-nivel="${nv}" value="${esc(t)}" ${marcado(t) ? "checked" : ""}><span>${esc(t)}</span><small>${B.topicos[t].length}</small></label>`).join("")}</div>`).join("")}
      <div class="acLinha acPeq"><button type="button" class="btn ghost" id="acTodos">MARCAR TODOS</button><button type="button" class="btn ghost" id="acNenhum">DESMARCAR</button></div>
      ${grupos.length > 1 ? `<div class="acLinha acPeq"><button type="button" class="btn ghost" data-so="medio">SÓ ENEM E VESTIBULAR</button><button type="button" class="btn ghost" data-so="superior">SÓ ENSINO SUPERIOR</button></div>` : ""}
      <p class="acAjuda" id="acAviso" aria-live="polite"></p>
      <div class="acLinha acPe"><button type="button" class="btn ghost" data-volta id="acV">◀ MATÉRIAS</button><button type="button" class="btn lava" id="acComeca">▶ COMEÇAR A AULA</button></div>`;
    const caixas = () => [...m.querySelectorAll(".acTop input")];
    $("acTodos").onclick = () => caixas().forEach(c => c.checked = true); $("acNenhum").onclick = () => caixas().forEach(c => c.checked = false);
    m.querySelectorAll("[data-so]").forEach(b => b.onclick = () => { som("clique"); caixas().forEach(c => c.checked = c.dataset.nivel === b.dataset.so); });
    $("acV").onclick = () => { som("clique"); menuAcad(); };
    $("acComeca").onclick = () => { const esc2 = caixas().filter(c => c.checked).map(c => c.value);
      if (!esc2.length) { $("acAviso").textContent = "Marque pelo menos um tópico."; som("erro"); return; }
      LOC.topicos[mat] = esc2.length === nomes.length ? [] : esc2; gravaL(LOC); som("clique"); comeca(mat, esc2); };
  }

  /* ---------- 3) a aula ---------- */
  function embaralha(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // cada pergunta vira um número curto, pra guardar no aparelho quais a pessoa já viu e quais errou
  const cod = q => { let x = 5381; for (let i = 0; i < q.length; i++) x = (x * 33 ^ q.charCodeAt(i)) >>> 0; return x.toString(36); };
  const guardado = (k, mat) => { const o = LOC[k] && typeof LOC[k] === "object" ? LOC[k] : (LOC[k] = {}); return Array.isArray(o[mat]) ? o[mat] : (o[mat] = []); };
  // ordem da aula: em cada nível, primeiro as que ainda não viu. Começa só no nível médio e vai misturando as de nível superior
  // (nas 5 primeiras nenhuma, da 6ª à 15ª uma em três, depois duas em três). Até 3 que errou antes voltam entre a 3ª e a 12ª.
  function montaBaralho(B, mat, tops) {
    const sup = new Set(B.superior || []), vistas = new Set(guardado("vistas", mat)), errei = new Set(guardado("errei", mat)), nivel = [[], []], volta = [];
    tops.forEach(t => (B.topicos[t] || []).forEach(q => nivel[sup.has(t) ? 1 : 0].push({ t, q: q[0], r: respostas(q), dica: q[2] || "", c: cod(q[0]) })));
    nivel.forEach((l, k) => { embaralha(l); nivel[k] = l.filter(x => !vistas.has(x.c)).concat(l.filter(x => vistas.has(x.c))); });
    for (const l of nivel) for (let i = l.length - 1; i >= 0 && volta.length < 3; i--) if (errei.has(l[i].c)) volta.push({ ...l.splice(i, 1)[0], volta: true });
    const [facil, dificil] = nivel, out = [];
    while (facil.length || dificil.length) { const n = out.length, querDificil = n < 5 ? false : n < 15 ? n % 3 === 2 : n % 3 !== 0;
      out.push((querDificil && dificil.length) || !facil.length ? dificil.shift() : facil.shift()); }
    volta.forEach((x, k) => out.splice(Math.min(out.length, 2 + k * 4), 0, x));
    return out;
  }
  function anota(k, mat, c, on, max) { const l = guardado(k, mat).filter(x => x !== c); if (on) l.push(c); LOC[k][mat] = l.slice(-max); }
  function comeca(mat, tops) {
    J = { mat, topicos: tops, baralho: montaBaralho(ACAD_BANCO[mat], mat, tops), rever: [], seq: 0, melhorSeq: 0, bonus: 0, i: -1, vidas: VIDAS, acertos: 0, travado: false, inicio: Date.now(), fim: false, log: [] };
    painel(null); $("acTopo").classList.remove("noMenu"); topoUI(); $("acQuadro").classList.remove("hide"); $("acBar").classList.remove("hide");
    proxima();
  }
  function proxima() {
    if (!J) return; if (J.vidas <= 0) return fim();
    J.i++; if (J.i >= J.baralho.length) return fim(true);
    J.atual = J.baralho[J.i]; J.travado = false;
    const M = MAT(J.mat);
    $("acCab").textContent = `${M[1]} · ${J.atual.t} · nº ${J.i + 1}${J.atual.volta ? " · 🔁 você errou essa antes" : ""}`;
    $("acPerg").textContent = J.atual.q; $("acVolta").textContent = ""; $("acVolta").className = "";
    $("acIn").value = ""; $("acIn").disabled = false; $("acVai").disabled = false;
    $("acVai").classList.remove("hide"); $("acNaoSei").classList.remove("hide"); $("acProx").classList.add("hide");
    $("acQuadro").classList.remove("certo", "errado"); $("acQuadro").classList.add("novo"); setTimeout(() => $("acQuadro") && $("acQuadro").classList.remove("novo"), 500);
    ACAD_SALA.reage("pergunta"); ajustaTexto();
    setTimeout(() => { try { $("acIn").focus({ preventScroll: true }); } catch (e) {} }, 60);
  }
  function responde() {
    if (!J || J.travado || J.fim) return; const v = $("acIn").value.trim(); if (!v) { $("acIn").focus(); return; }
    ACAD_SALA.reage("mao");
    const r = ACAD_CONFERE.aceita(v, J.atual.r, rivaisDe(J.mat));
    if (r.ok) acertou(v, r); else errou(v, r);
  }
  function acertou(v, r) {
    J.travado = true; J.acertos++; J.seq++; J.melhorSeq = Math.max(J.melhorSeq, J.seq); J.log.push(1); guardaVista(true); topoUI(); som("passou"); setTimeout(() => som("camada"), 120);
    ACAD_SALA.reage("certo"); $("acQuadro").classList.add("certo");
    $("acVolta").className = "ok"; $("acVolta").innerHTML = r.quase ? `✓ VALEU! (o certo é <b>${esc(J.atual.r[0])}</b>)` : "✓ CERTO!";
    const bonus = J.seq % SEQ === 0 ? BONUS_SEQ : 0, rec = (LOC.rec[J.mat] || {}).a || 0, falta = rec - J.acertos; J.bonus += bonus;
    const extra = bonus ? `🔥 ${J.seq} SEGUIDAS! +${bonus} 🪙` : rec && falta === -1 ? "⭐ PASSOU SEU RECORDE!" : rec && falta === 0 ? "⭐ IGUALOU SEU RECORDE!" : rec && falta > 0 && falta <= 3 ? `FALTA${falta > 1 ? "M" : ""} ${falta} PRO SEU RECORDE` : J.seq >= 3 ? `🔥 ${J.seq} seguidas` : "";
    if (extra) $("acVolta").innerHTML += ` <em>${extra}</em>`; if (bonus) setTimeout(() => som("camada"), 350);
    ajustaTexto();
    try { if (window.V6 && V6.ganha) V6.ganha(MOEDAS_POR_ACERTO + bonus); MISSOES.conta("acad"); } catch (e) {}
    $("acIn").disabled = true; $("acVai").disabled = true; const esta = J;
    setTimeout(() => { if (J === esta && J.travado && !J.fim) proxima(); }, r.quase || extra ? 1900 : 1300);
  }
  function errou(v, r) {
    J.travado = true; J.vidas--; J.seq = 0; J.log.push(0); guardaVista(false); J.rever.push({ q: J.atual.q, r: J.atual.r[0], v }); topoUI(); som("erro");
    ACAD_SALA.reage("erro"); $("acQuadro").classList.add("errado");
    const motivo = r && r.rival ? ` <small>(“${esc(v)}” é outra coisa)</small>` : "";
    $("acVolta").className = "nao"; $("acVolta").innerHTML = `✗ Resposta: <b>${esc(J.atual.r[0])}</b>${motivo}`;
    $("acVidas").classList.remove("perde"); void $("acVidas").offsetWidth; $("acVidas").classList.add("perde");
    $("acIn").disabled = true; $("acVai").disabled = true;
    $("acVai").classList.add("hide"); $("acNaoSei").classList.add("hide"); $("acProx").classList.remove("hide");
    $("acProx").textContent = J.vidas <= 0 ? "VER RESULTADO ▶" : "PRÓXIMA ▶"; ajustaTexto();
    setTimeout(() => { try { $("acProx").focus({ preventScroll: true }); } catch (e) {} }, 80);
  }
  function guardaVista(ok) { anota("vistas", J.mat, J.atual.c, true, 400); anota("errei", J.mat, J.atual.c, !ok, 60); gravaL(LOC); }
  function naoSei() { if (!J || J.travado || J.fim) return; errou("", null); }

  /* ---------- 4) fim da aula + ranking ---------- */
  function fim(zerou) {
    if (!J || J.fim) return; J.fim = true; ACAD_SALA.reage("fim"); som("conta");
    $("acQuadro").classList.add("hide"); $("acBar").classList.add("hide");
    const M = MAT(J.mat), ant = LOC.rec[J.mat], novo = J.acertos > 0 && (!ant || J.acertos > ant.a);
    if (novo) { LOC.rec[J.mat] = { a: J.acertos, t: Date.now() }; gravaL(LOC); }
    try { V6.avisaConq(V6.confereConq()); } catch (e) {}   // conquistas do Desafio Acadêmico
    const f = $("acFim"); painel("acFim");
    f.innerHTML = `<h2>${zerou ? "🎉 VOCÊ ZEROU OS TÓPICOS!" : "🔔 FIM DA AULA"}</h2>
      <div class="acGrande">${J.acertos}<small>acerto${J.acertos === 1 ? "" : "s"} em ${M[2]} ${esc(M[1])}</small></div>
      <p class="acAjuda">${novo ? "⭐ Seu novo recorde nessa matéria!" : ant ? `Seu recorde: ${ant.a}` : ""} ${J.acertos ? `· +${J.acertos * MOEDAS_POR_ACERTO + J.bonus} 🪙` : ""}${J.melhorSeq >= 3 ? ` · 🔥 ${J.melhorSeq} seguidas` : ""}</p>
      <div class="acNome ${J.acertos ? "" : "hide"}"><label for="acNomeIn">Seu nome no ranking</label>
        <div class="acLinha acPeq"><input id="acNomeIn" maxlength="15" value="${esc(LOC.nome || "")}" placeholder="seu nome"><button type="button" class="btn" id="acEnvia">ENVIAR</button></div>
        <p class="acAjuda" id="acEnvMsg" aria-live="polite"></p></div>
      ${J.rever.length ? `<h3 class="acNivel">📝 PRA REVISAR <small>${J.rever.length}</small></h3><ul class="acRever">${J.rever.map(x => `<li><span>${esc(x.q)}</span><b>${esc(x.r)}</b>${x.v ? `<small>você escreveu: ${esc(x.v)}</small>` : ""}</li>`).join("")}</ul>` : ""}
      <div id="acLista"></div>
      <div class="acLinha acPe"><button type="button" class="btn ghost" data-volta id="acOutra">◀ MATÉRIAS</button><button type="button" class="btn lava" id="acDeNovo">↻ DE NOVO</button></div>`;
    const mat = J.mat, tops = J.topicos, acertos = J.acertos;
    $("acOutra").onclick = () => { som("clique"); menuAcad(); };
    $("acDeNovo").onclick = () => { som("clique"); comeca(mat, tops); };
    $("acEnvia").onclick = () => envia(mat, acertos);
    $("acNomeIn").onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); envia(mat, acertos); } };
    if (acertos && LOC.nome) envia(mat, acertos); else mostraLista(mat, $("acLista"));
  }
  const limpaNome = n => String(n || "").replace(/[<>"'`\\]/g, "").replace(/\s+/g, " ").trim().slice(0, 15);
  const esperaFB = (ms = 6000) => new Promise(ok => { const t0 = Date.now(), t = () => window.FB ? ok(window.FB) : Date.now() - t0 > ms ? ok(null) : setTimeout(t, 200); t(); });
  async function envia(mat, acertos) {
    const n = limpaNome($("acNomeIn") && $("acNomeIn").value); const msg = $("acEnvMsg");
    if (!n) { if (msg) msg.textContent = "Escreva um nome."; return; }
    LOC.nome = n; gravaL(LOC); if (msg) msg.textContent = "Enviando…"; $("acEnvia").disabled = true;
    const FB = await esperaFB();
    if (!FB) { if (msg) msg.textContent = "Sem conexão com o ranking online agora. Seu recorde ficou guardado aqui."; mostraLista(mat, $("acLista")); return; }
    try {
      const uid = await FB.login(), ref = FB.ref(`academico/${mat}/${uid}`), atual = await FB.get(ref), v = atual.exists() ? atual.val() : null;
      if (!v || acertos > (v.a || 0)) await FB.set(ref, { n, a: acertos, t: FB.now() });
      else if (v.n !== n) await FB.set(ref, { n, a: v.a + 0, t: FB.now() }).catch(() => {});
      if (msg) msg.textContent = "✓ No ranking!";
    } catch (e) { if (msg) msg.textContent = "O ranking online não aceitou agora. Seu recorde ficou guardado aqui, tente de novo daqui a pouco."; console.warn("[academico] ranking", e); }
    mostraLista(mat, $("acLista"), n);
  }
  async function leRanking(mat) {
    const FB = await esperaFB(); if (!FB) return null;
    try { await FB.login(); const s = await FB.get(FB.ref(`academico/${mat}`)); const v = s.exists() ? s.val() : {}, porNome = new Map();
      Object.values(v || {}).forEach(x => { if (!x || typeof x.a !== "number" || typeof x.n !== "string") return; const n = limpaNome(x.n); if (!n) return; const k = n.toLowerCase(), o = porNome.get(k);
        if (!o || x.a > o.a || (x.a === o.a && x.t < o.t)) porNome.set(k, { n, a: x.a, t: x.t || 0 }); });
      return [...porNome.values()].sort((p, q) => q.a - p.a || p.t - q.t).slice(0, 30);
    } catch (e) { return null; }
  }
  async function mostraLista(mat, el, eu) {
    if (!el) return; el.innerHTML = `<p class="acAjuda">Carregando o ranking…</p>`; const M = MAT(mat);
    const l = await leRanking(mat); if (!el.isConnected) return;
    const meu = LOC.rec[mat];
    if (!l) { el.innerHTML = `<p class="acAjuda">Ranking online indisponível agora.${meu ? ` Seu recorde em ${esc(M[1])}: <b>${meu.a}</b>.` : ""}</p>`; return; }
    if (!l.length) { el.innerHTML = `<p class="acAjuda">Ninguém no ranking de ${esc(M[1])} ainda. Seja o primeiro!</p>`; return; }
    const nome = (eu || LOC.nome || "").toLowerCase();
    el.innerHTML = `<table class="acTab"><thead><tr><th>#</th><th>NOME</th><th>ACERTOS</th></tr></thead><tbody>${l.map((x, i) =>
      `<tr class="${x.n.toLowerCase() === nome ? "eu" : ""}"><td>${i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}</td><td>${esc(x.n)}</td><td>${x.a}</td></tr>`).join("")}</tbody></table>`;
  }
  function ranking(mat) {
    J = null; painel("acRank"); const r = $("acRank");
    r.innerHTML = `<h2>🏆 RANKING</h2><p class="acAjuda">Quem acerta mais perguntas antes de perder as 5 vidas fica mais alto.</p>
      <div class="acAbas" role="tablist">${MATERIAS.map(([id, nome, ic, cor]) => `<button type="button" role="tab" class="acAba ${id === mat ? "on" : ""}" data-m="${id}" style="--c:${cor}" aria-selected="${id === mat}">${ic}<span>${esc(nome)}</span></button>`).join("")}</div>
      <div id="acRankL"></div>
      <div class="acLinha"><button type="button" class="btn ghost" data-volta id="acRV">◀ VOLTAR</button></div>`;
    r.querySelectorAll(".acAba").forEach(b => b.onclick = () => { som("clique"); ranking(b.dataset.m); });
    $("acRV").onclick = () => { som("clique"); menuAcad(); };
    mostraLista(mat, $("acRankL"));
  }

  /* ---------- botão na tela inicial (na doca dos modos) ---------- */
  function icone() {
    const D = ["............", ".....kk.....", "...kkyykk...", ".kkyyyyyykk.", "kyyyyyyyyyyk", ".kkyyyyyykkr", "...kbbbbk..r", "...kbbbbk..r", "...kkkkkk.rr", "...........r", "............", "............"];
    const COR = { k: "#1a1210", y: "#2b2f3a", b: "#3d4352", r: "#ffd257" };
    const c = document.createElement("canvas"); c.width = c.height = 12; const g = c.getContext("2d");
    D.forEach((l, y) => [...l].forEach((ch, x) => { if (COR[ch]) { g.fillStyle = COR[ch]; g.fillRect(x, y, 1, 1); } }));
    g.fillStyle = "#4a5266"; g.fillRect(3, 3, 6, 1); c.setAttribute("aria-hidden", "true"); return c;
  }
  function botao() {
    const doca = $("v8dock"); const b = document.createElement("button"); b.type = "button"; b.id = "acDock"; b.className = "v8d acDock";
    b.appendChild(icone()); const s = document.createElement("span"); s.textContent = "DESAFIO ACADÊMICO"; b.appendChild(s);
    b.onclick = () => { som("clique"); abre(); };
    if (doca) doca.appendChild(b); else { const t = $("titleBtns"); if (t) t.appendChild(b); }
  }
  try { botao(); } catch (e) { console.error("[academico]", e); }
  window.ACAD = { abre, fecha, MATERIAS, carrega, _estado: () => J };
})();
