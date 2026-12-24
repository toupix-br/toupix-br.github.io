/* ================= 23/12 (pedido do quito): MISSÕES DO DIA =================
   Três tarefas rápidas por dia, iguais pra todo mundo, uma de cada lista: FACIL, MEDIA e OUTRA. Cumpriu, paga na hora. As três feitas = bônus.
   Aparecem no botão MISSÕES da tela inicial (o que era CONQUISTAS), em cima das conquistas. Nenhum botão novo na tela.
   - Mudar prêmio ou meta: é só mexer nos números aqui embaixo.
   - Missão nova: acrescente na lista. "tipo" diz o que ela conta (ver conta() e registra()). O tamanho de cada lista decide quando ela se repete.
   - Nenhuma missão pode depender de amigos online: tem que dar pra fazer sozinho.
   Pra desligar: MISSOES_LIGADAS = false. */
var MISSOES_LIGADAS = true;
const MISSAO_BONUS = 25;   // as três do dia feitas
const MISSOES_FACIL = [
  { tipo:"dia",     ic:"⛏️", meta:1, premio:15, pt:"Termine a Cavada do Dia", en:"Finish the Daily Dig" },
  { tipo:"acertos", ic:"✅", meta:5, premio:15, pt:"Acerte 5 perguntas cavando", en:"Get 5 prompts right while digging" },
  { tipo:"baus",    ic:"💰", meta:3, premio:15, pt:"Abra 3 baús enterrados", en:"Open 3 buried chests" }
];
const MISSOES_MEDIA = [
  { tipo:"raras",    ic:"🟦", meta:6, premio:25, pt:"Ache 6 respostas RARAS ou melhores", en:"Find 6 answers that are RARE or better" },
  { tipo:"seguidas", ic:"🔥", meta:5, premio:25, pt:"Acerte 5 seguidas na mesma cavada", en:"Get 5 right in a row in one dig" },
  { tipo:"epicas",   ic:"🟪", meta:3, premio:25, pt:"Ache 3 respostas ÉPICAS ou melhores", en:"Find 3 answers that are EPIC or better" },
  { tipo:"novas",    ic:"💎", meta:6, premio:25, pt:"Ponha 6 respostas novas na coleção", en:"Add 6 new answers to your collection" }
];
const MISSOES_OUTRA = [
  { tipo:"acad",      ic:"🎓", meta:8, premio:35, pt:"Acerte 8 perguntas no Desafio Acadêmico", en:"Get 8 right in the Academic Challenge" },
  { tipo:"livre",     ic:"♾️", meta:8, premio:35, pt:"Acerte 8 perguntas na Cavada Livre", en:"Get 8 prompts right in Free Dig" },
  { tipo:"lendarias", ic:"🌟", meta:1, premio:35, pt:"Ache uma resposta LENDÁRIA ou melhor", en:"Find one answer that is LEGENDARY or better" },
  { tipo:"metros",    ic:"📏", meta:8000, premio:35, pt:"Cave 8.000 m somando as cavadas", en:"Dig 8,000 m across your digs" },
  { tipo:"epicasSeg", ic:"💫", meta:2, premio:35, pt:"Ache 2 ÉPICAS ou melhores seguidas", en:"Find 2 EPIC or better in a row" }
];

const MISSOES = (() => {
  const CH = "digMissao";   // vai pra nuvem: a junção de dois celulares está no js/nuvem.js
  const doDia = d => [MISSOES_FACIL, MISSOES_MEDIA, MISSOES_OUTRA].map(l => l[d % l.length]);
  const lista = doDia(hoje);
  // p = quanto já fez de cada uma · ok = o que já foi pago (o 4º é o bônus). Tamanho fixo, pra nuvem juntar posição por posição
  const S = { dia:hoje, p:[0, 0, 0], ok:[0, 0, 0, 0] };
  { const j = ler(CH, null); if (j && j.dia === hoje) ["p", "ok"].forEach(k => { if (Array.isArray(j[k])) S[k] = S[k].map((_, i) => Math.max(0, +j[k][i] || 0)); }); }
  const nome = m => m[CFG.lang === "en" ? "en" : "pt"];
  const feitas = () => S.ok.slice(0, 3).filter(Boolean).length;
  const seguindo = { seguidas:0, epicasSeg:0 };   // só desta cavada

  Object.assign(STR.pt, { v6Conq:"🎯 MISSÕES", v8Conq:"MISSÕES", misHoje:"DE HOJE", misConq:"🏆 CONQUISTAS", misNovas:"novas em {t}", misBonus:"Faça as três", misAjuda:"As missões de cavar contam na Cavada do Dia e na Livre.",
    misFeita:"Missão feita: {x}", misTodas:"As três missões de hoje!" });
  Object.assign(STR.en, { v6Conq:"🎯 MISSIONS", v8Conq:"MISSIONS", misHoje:"TODAY", misConq:"🏆 ACHIEVEMENTS", misNovas:"new ones in {t}", misBonus:"Do all three", misAjuda:"Digging missions count in the Daily Dig and in Free Dig.",
    misFeita:"Mission done: {x}", misTodas:"All three missions today!" });

  function confere() {   // paga o que ficou pronto, uma vez só
    if (!MISSOES_LIGADAS) return;
    lista.forEach((m, i) => { if (m.tipo === "dia" && DAY && DAY.dia === hoje && DAY.done && !DAY.sala) S.p[i] = 1; });   // vale também pra quem já tinha cavado hoje
    const pagas = [];
    lista.forEach((m, i) => { if (!S.ok[i] && S.p[i] >= m.meta) { S.ok[i] = 1; pagas.push([tr("misFeita", { x:nome(m) }), m.premio, m.ic]); } });
    if (!S.ok[3] && feitas() === 3) { S.ok[3] = 1; pagas.push([tr("misTodas"), MISSAO_BONUS, "🎯"]); }
    grava(CH, S);
    pagas.forEach(([txt, n, ic], i) => { V6.ganha(n); setTimeout(() => V6.toast(`${ic} ${txt} · +${n} 🪙`), i * 700); });
    selo();
  }
  // soma n na missão desse tipo, se ela for uma das de hoje
  function conta(tipo, n = 1) { poe(tipo, v => v + n); }
  function poe(tipo, f) {
    if (!MISSOES_LIGADAS) return;
    const i = lista.findIndex(m => m.tipo === tipo); if (i < 0 || S.ok[i]) return;
    S.p[i] = Math.min(lista[i].meta, f(S.p[i])); confere();
  }
  // uma pergunta de cavada terminou: a = a resposta que valeu (null = acabou o tempo), nova = entrou agora na coleção
  function registra(a, nova) {
    const t = a ? a.tier : -1;
    seguindo.seguidas = a ? seguindo.seguidas + 1 : 0; seguindo.epicasSeg = t >= 2 ? seguindo.epicasSeg + 1 : 0;
    Object.keys(seguindo).forEach(k => poe(k, v => Math.max(v, seguindo[k])));
    if (!a) return;
    conta("acertos"); conta("metros", TIERS[t].m);
    if (free && !comp) conta("livre");
    if (nova) conta("novas");
    if (t >= 1) conta("raras"); if (t >= 2) conta("epicas"); if (t >= 4) conta("lendarias");
  }

  /* ---------- tela: as missões em cima das conquistas, e "1/3" no botão da tela inicial ---------- */
  function selo() {
    const b = $("v8d_v6bConq"); if (!b) return;
    let s = b.querySelector(".misSelo"); if (!s) { s = document.createElement("b"); s.className = "misSelo"; b.appendChild(s); }
    const n = feitas(); s.textContent = n === 3 ? "✓" : n + "/3";
  }
  function desenha() {
    const linha = (ok, ic, txt, v, meta, premio) => `<li class="${ok ? "ok" : ""}"><span>${ic}</span><div><b>${esc(txt)}</b>${ok || meta < 2 ? "" : `<i class="v6barra"><u style="width:${v / meta * 100}%"></u></i><small class="v6quanto">${fmtL(v)} / ${fmtL(meta)}</small>`}</div><em>${ok ? "✓" : "+" + premio + " 🪙"}</em></li>`;
    $("misL").innerHTML = `<li class="grupo misTopo"><h3>${tr("misHoje")}</h3><small id="misRelogio"></small></li>`
      + lista.map((m, i) => linha(S.ok[i], m.ic, nome(m), S.p[i], m.meta, m.premio)).join("")
      + linha(S.ok[3], "🎯", tr("misBonus"), feitas(), 3, MISSAO_BONUS)
      + `<li class="grupo misNota"><small>${tr("misAjuda")}</small></li><li class="grupo"><h3>${tr("misConq")}</h3></li>`;
    relogio();
  }
  const relogio = () => { const e = $("misRelogio"); if (e) e.textContent = tr("misNovas", { t:falta().slice(0, 5).replace(":", "h") }); };

  if (MISSOES_LIGADAS) {
    const ul = document.createElement("ul"); ul.id = "misL"; ul.className = "v6conq"; $("v6conqP").querySelector(".help").before(ul);
    const abre0 = V6.abreConq; V6.abreConq = function () { confere(); desenha(); return abre0.apply(this, arguments); };
    const card0 = mostraCard; mostraCard = function (a, nova, picks) { card0.apply(this, arguments); if (!picks) try { registra(a, nova); } catch (e) { console.error("[missões]", e); } };   // com picks = só redesenhou (troca de idioma)
    const fim0 = endGame; endGame = function () { fim0.apply(this, arguments); try { confere(); } catch (e) { console.error("[missões]", e); } };
    setInterval(relogio, 20000);
    traduz(); selo();
    setTimeout(() => { if (mode === "title") confere(); }, 3400);   // depois do aviso das conquistas
  }
  return { conta, registra, confere, doDia, lista, S };
})();
