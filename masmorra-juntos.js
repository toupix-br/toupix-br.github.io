/* ================= MASMORRA · TODOS JUNTOS NO MESMO ANDAR (07/12/2026) =================
   A regra do andar, sem tela e sem banco: só contas. O celular do LÍDER chama proxFase() a cada
   atualização da sala e grava o resultado em game.m; um líder novo continua do mesmo ponto,
   porque tudo depende só de game.m, do que cada um gravou em live/ID e da hora do servidor.
   Desenho: docs/superpowers/specs/2026-12-07-masmorra-juntos-design.md
   Fases de um andar: "esc" (5 s pra escolher a porta) → "perg" (cada um responde a pergunta da sua porta)
   → "res" (todo mundo passa pela porta) → "desce" (elevador) → andar novo.
   CHEFÃO (23/12, pedido do quito): a cada CHEFE_CADA andares não tem porta. A fase é "luta": uma pergunta só pra sala toda, e cada resposta
   DIFERENTE tira vida dele (GOLPE, pela raridade). Quem está sem vidas também ataca. Venceu = quem morreu volta com 1 vida; o tempo acabou = −1 vida.
   Cada um grava os seus golpes em live/ID/c.h = { a, l:{k<posição da resposta na lista>:raridade} }; o líder junta todos em game.m.g. */
(function () {
  "use strict";
  const ESC_MS = 5000, PENAL_S = 2, RES_MS = 1500, DESCE_MS = 1500, MARGEM_MS = 600;
  const CHEFE_CADA = 5, LUTA_MS = 32000, FIM_LUTA_MS = 3200, SOBRA_MIN_MS = 15000;   // SOBRA_MIN: com menos que isso de partida, o andar é normal
  const GOLPE = [1, 2, 3, 4, 5, 6];   // COMUM, RARA, ÉPICA, MÍTICA, LENDÁRIA, ULTRA
  const vidaChefe = (n, a) => Math.min(60, Math.round((4 + 5 * Math.max(1, n)) * (1 + 0.15 * (a / CHEFE_CADA - 1))));   // teto: a lista de respostas tem fim
  const juntaGolpes = (g, golpes, a) => { const r = { ...(g || {}) }; (golpes || []).forEach(h => { if (h && h.a === a) Object.entries(h.l || {}).forEach(([k, t]) => { if (!(k in r)) r[k] = t; }); }); return r; };
  const danoTotal = g => Object.values(g || {}).reduce((s, t) => s + (GOLPE[t] || 1), 0);

  // vagas por porta = metade dos vivos, arredondando pra cima (pedido dele, 07/12); nunca 0
  const vagas = vivos => Math.max(1, Math.ceil((vivos | 0) / 2));
  // vivo = ainda tem vida (com vidas ∞ todo mundo está sempre vivo)
  const vivo = (m, u) => !!m.inf || ((m.v || {})[u] || 0) > 0;
  const ocupacao = o => { const n = [0, 0, 0]; Object.values(o).forEach(i => { if (n[i] !== undefined) n[i]++; }); return n; };

  // pedidos de porta ({u, i, t, a}): quem pediu primeiro (hora do servidor) leva a vaga; empate = ordem da lista
  function aloca(m, pedidos) {
    const o = { ...(m.o || {}) }, n = ocupacao(o);
    (pedidos || []).map((p, k) => [p, k]).sort((x, y) => (x[0].t - y[0].t) || (x[1] - y[1])).forEach(([p]) => {
      if (!p || p.a !== m.a || p.u in o || !vivo(m, p.u) || !(p.i >= 0 && p.i <= 2)) return;
      if (n[p.i] < m.vg) { o[p.u] = p.i; n[p.i]++; }
    });
    return o;
  }

  // acabou o tempo de escolher: quem não escolheu vai pra porta com mais vaga sobrando (empate: a mais fácil) e leva −2 s
  function completaEscolha(m, vivos) {
    const o = { ...(m.o || {}) }, pz = { ...(m.pz || {}) }, n = ocupacao(o);
    (vivos || []).forEach(u => {
      if (u in o || !vivo(m, u)) return;
      let i = 0; for (let k = 1; k < 3; k++) if (m.vg - n[k] > m.vg - n[i]) i = k;
      o[u] = i; n[i]++; pz[u] = 1;
    });
    return { o, pz };
  }

  // tempo de resposta de cada um = tempo da porta, menos 2 s se demorou pra escolher
  const prazoDoJogador = (m, u, portas) => { const i = (m.o || {})[u], P = portas[i] || portas[0]; return (P.seg - ((m.pz || {})[u] ? PENAL_S : 0)) * 1000; };
  // a fase da pergunta dura o maior tempo entre as portas ocupadas (+ uma folga pra internet)
  function prazoPerg(m, agora, portas) {
    let max = 0; Object.keys(m.o || {}).forEach(u => { max = Math.max(max, prazoDoJogador(m, u, portas)); });
    return agora + max + MARGEM_MS;
  }

  // fim da pergunta: quem tinha porta e não acertou neste andar perde as vidas da porta (as vidas oficiais são do líder)
  function descontaVidas(m, resultados, portas) {
    const v = { ...(m.v || {}) }; if (m.inf) return v;
    Object.keys(m.o || {}).forEach(u => {
      const r = (resultados || {})[u]; if (r && r.a === m.a && r.k === 1) return;
      v[u] = Math.max(0, (v[u] || 0) - portas[m.o[u]].vid);
    });
    return v;
  }

  // andar novo: sala, 3 perguntas (1 por porta, sem repetir na partida), vagas dos vivos
  // ctx = { portas, vivos, sorteia(nv, usados) → id|null, salaDoAndar(andar, secretaUsada) → {sala, secreta}, e no 1º andar: vidas, inf, jogadores }
  function novoAndar(m, agora, ctx) {
    const a = m ? m.a + 1 : 1, inf = m ? !!m.inf : !!ctx.inf;
    const v = m ? { ...(m.v || {}) } : (inf ? {} : Object.fromEntries((ctx.jogadores || ctx.vivos || []).map(u => [u, ctx.vidas])));
    const us = m ? [...(m.us || [])] : [];
    let sec = m ? (m.sec | 0) : 0;
    const s = ctx.salaDoAndar(a, !!sec); if (s.secreta) sec = 1;
    if (a % CHEFE_CADA === 0 && ctx.sorteiaChefe && !(ctx.fimPartida - agora < SOBRA_MIN_MS)) {
      const { id, bx } = ctx.sorteiaChefe(us) || {};   // bx = qual chefão (todos os celulares desenham o mesmo)
      if (id != null) { us.push(id, "@" + bx); return { a, s: s.sala, f: "luta", t0: agora, t: agora + LUTA_MS, q: [id], vg: 1, o: {}, pz: {}, v, us, sec, inf, hp: vidaChefe((ctx.vivos || []).length, a), bx: bx || "", g: {} }; }
    }
    const q = ctx.portas.map(P => { const id = ctx.sorteia(P.nv, us); if (id != null) us.push(id); return id; });
    const base = { v, inf };
    const vg = vagas((ctx.vivos || []).filter(u => vivo(base, u)).length);
    return { a, s: s.sala, f: "esc", t0: agora, t: agora + ESC_MS, q, vg, o: {}, pz: {}, v, us, sec, inf };
  }

  // a máquina do líder. Devolve o que mudar em game.m (patch), {novo:true} (fazer novoAndar),
  // {fim:true} (acabou a partida) ou null (nada a fazer). Mesma entrada = mesma saída.
  // c = { vivos (uids na sala), pedidos [{u,i,t,a}], resultados {u:{a,k,t}}, portas, fimPartida }
  function proxFase(m, agora, c) {
    if (!m) return null;
    if (agora >= c.fimPartida) return { fim: true };   // relógio da partida acabou: ninguém perde vida por este andar
    const vivos = (c.vivos || []).filter(u => vivo(m, u));
    if (m.f === "esc") {
      const o = aloca(m, c.pedidos);
      if (vivos.every(u => u in o) || agora >= m.t) {
        const r = completaEscolha({ ...m, o }, vivos);
        return { o: r.o, pz: r.pz, f: "perg", t0: agora, t: prazoPerg({ ...m, o: r.o, pz: r.pz }, agora, c.portas) };
      }
      return Object.keys(o).length !== Object.keys(m.o || {}).length ? { o } : null;
    }
    if (m.f === "perg") {
      const naSala = Object.keys(m.o || {}).filter(u => (c.vivos || []).includes(u));
      const resp = u => { const r = (c.resultados || {})[u]; return r && r.a === m.a && r.k; };
      if (naSala.every(resp) || agora >= m.t) return { f: "res", t: agora + RES_MS, v: descontaVidas(m, c.resultados, c.portas) };
      return null;
    }
    if (m.f === "luta") {
      const g = juntaGolpes(m.g, c.golpes, m.a), v = { ...(m.v || {}) };
      if (danoTotal(g) >= m.hp) { if (!m.inf) (c.vivos || []).forEach(u => { if (!vivo(m, u)) v[u] = 1; }); return { f: "res", win: 1, g, v, t: agora + FIM_LUTA_MS }; }
      if (agora >= m.t) { if (!m.inf) vivos.forEach(u => { v[u] = Math.max(0, v[u] - 1); }); return { f: "res", win: 0, g, v, t: agora + FIM_LUTA_MS }; }
      return Object.keys(g).length !== Object.keys(m.g || {}).length ? { g } : null;
    }
    if (m.f === "res") return agora >= m.t ? { f: "desce", t: agora + DESCE_MS } : null;
    if (m.f === "desce") { if (agora < m.t) return null; return vivos.length ? { novo: true } : { fim: true }; }
    return null;
  }

  window.MASM_JUNTOS = { ESC_MS, PENAL_S, RES_MS, DESCE_MS, MARGEM_MS, CHEFE_CADA, GOLPE, vidaChefe, juntaGolpes, danoTotal, vagas, vivo, aloca, completaEscolha, prazoPerg, prazoDoJogador, descontaVidas, novoAndar, proxFase };
})();
