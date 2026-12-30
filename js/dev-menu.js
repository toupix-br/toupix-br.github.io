/* ================= CENTRAL DE TESTE (29/12/2026, pedido do Mateus) =================
   Só existe com ?devMenu=1 no endereço. Sem isso este arquivo não faz nada (nem cria elemento, nem ouve tecla).
   É um painel recolhível no canto de baixo, à esquerda, com atalhos de um clique pro que já existia espalhado:
     SOM        toca o teste das Configurações (js/som-painel.js) e mostra a linha de diagnóstico aqui mesmo
     ABERTURA   recarrega com ?replaySplash=1 (js/abertura-teclas.js)
     MASMORRA   a queda, inteira ou a partir de um ato, com 1, 4, 8 ou 12 bichos (MASM_QUEDA.rever, masmorra-queda.js)
     RAGNAROK   abre o modo de teste da arena (?ragnarokDemo=1, js/ragnarok-arena.js): os botões de golpe, suprema, vitória e pódio ficam lá
     FERIADO    recarrega com ?feriado=<id> (js/feriados.js)
     CELULAR    abre o site numa janela de 390×844
   Não mexe em sala, em banco nem em nada salvo. Toda navegação daqui mantém o ?devMenu=1.
   O que NÃO tem: "sala com 12 bots" (as regras do banco não deixam uma página só escrever por vários jogadores).
   Pra desligar de vez: DEV_MENU_LIGADO = false. Visual: css/dev-menu.css. */
var DEV_MENU_LIGADO = true;
(() => {
  "use strict";
  let Q; try { Q = new URLSearchParams(location.search); } catch (e) { return; }
  if (!DEV_MENU_LIGADO || Q.get("devMenu") !== "1") return;
  const ING = () => { try { return typeof CFG !== "undefined" && CFG.lang === "en"; } catch (e) { return false; } };
  const TX = {
    pt: { tit:"🛠 TESTE", som:"SOM", testa:"🔊 TESTAR SOM", tocando:"tocando o teste…", somOk:"Saiu som pelo jogo (pico {p}%). Se não ouviu: a aba ou o Windows estão mudos.", somNao:"Não saiu som pelo jogo. Motor: {e}.", semPainel:"O painel de som não carregou.",
      ab:"ABERTURA", abVer:"VER DE NOVO", masm:"MASMORRA (A QUEDA)", bichos:"bichos", inteira:"INTEIRA", a1:"ATO 1 · o chão abre", a2:"ATO 2 · a queda", a3:"ATO 3 · o pouso", a4:"ATO 4 · o título", semQueda:"A queda não carregou.",
      rag:"RAGNAROK", ragAbre:"ABRIR O MODO DE TESTE", fer:"FERIADO", ferHoje:"(o de hoje)", cel:"CELULAR", celAbre:"ABRIR EM 390×844", celNao:"O navegador bloqueou a janela nova." },
    en: { tit:"🛠 TEST", som:"SOUND", testa:"🔊 TEST SOUND", tocando:"playing the test…", somOk:"The game produced sound (peak {p}%). If you heard nothing: the tab or the system is muted.", somNao:"The game produced no sound. Engine: {e}.", semPainel:"The sound panel did not load.",
      ab:"OPENING", abVer:"PLAY AGAIN", masm:"DUNGEON (THE FALL)", bichos:"animals", inteira:"WHOLE", a1:"ACT 1 · the floor opens", a2:"ACT 2 · the fall", a3:"ACT 3 · the landing", a4:"ACT 4 · the title", semQueda:"The fall did not load.",
      rag:"RAGNAROK", ragAbre:"OPEN THE TEST MODE", fer:"HOLIDAY", ferHoje:"(today's)", cel:"PHONE", celAbre:"OPEN AT 390×844", celNao:"The browser blocked the new window." } };
  const t = (k, v) => { let s = (TX[ING() ? "en" : "pt"][k]) || k; if (v) Object.keys(v).forEach(n => { s = s.replace("{" + n + "}", v[n]); }); return s; };
  // endereço novo: mantém o devMenu, troca só o que foi pedido (valor null = tira)
  const vai = muda => { const u = new URL(location.href), p = u.searchParams; ["replaySplash", "queda", "qf", "replayIntro", "introPlayers", "ragnarokDemo", "st"].forEach(k => p.delete(k)); Object.keys(muda).forEach(k => { if (muda[k] == null) p.delete(k); else p.set(k, muda[k]); }); p.set("devMenu", "1"); return u.pathname + "?" + p.toString(); };
  const ATOS = [["inteira", 0], ["a1", .1], ["a2", .25], ["a3", .78], ["a4", .86]];   // de que ponto a queda começa a tocar (a linha do tempo está no T do masmorra-queda.js)

  function monta() {
    if (document.getElementById("devMenu")) return;
    const d = document.createElement("details"); d.id = "devMenu"; d.open = Q.get("ragnarokDemo") !== "1";   // no modo de teste do Ragnarok começa recolhido: os botões dele ficam embaixo, onde o painel abriria
    const E = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    const bloco = k => { const b = E("div", "dvB"); b.appendChild(E("h4", "", t(k))); d.appendChild(b); return b; };
    const botao = (pai, txt, fn, id) => { const b = E("button", "dvBt", txt); b.type = "button"; if (id) b.id = id; b.onclick = fn; pai.appendChild(b); return b; };
    const link = (pai, txt, href, id) => { const a = E("a", "dvBt", txt); a.href = href; if (id) a.id = id; pai.appendChild(a); return a; };
    d.appendChild(E("summary", "", t("tit")));

    // som
    const bs = bloco("som"), saida = E("p", "dvS"); saida.id = "dvSom"; saida.setAttribute("aria-live", "polite");
    botao(bs, t("testa"), () => { const A = window.SOM_PAINEL_API; if (!A || !A.testa) { saida.textContent = t("semPainel"); return; } saida.textContent = t("tocando");
      let p; try { p = A.testa(); } catch (e) { saida.textContent = t("somNao", { e:String(e.message || e) }); return; }
      Promise.resolve(p).then(r => { const linha = document.getElementById("spLinha"); saida.textContent = (r && r.ok ? t("somOk", { p:Math.max(1, Math.round((r.pico || 0) * 100)) }) : t("somNao", { e:(r && r.estado) || "?" })) + (linha && linha.textContent ? " · " + linha.textContent : ""); saida.classList.toggle("dvRuim", !(r && r.ok)); })
        .catch(e => { saida.textContent = t("somNao", { e:String((e && e.message) || e) }); saida.classList.add("dvRuim"); }); }, "dvSomB");
    bs.appendChild(saida);

    // abertura
    link(bloco("ab"), t("abVer"), vai({ replaySplash:"1" }), "dvAb");

    // a queda da masmorra
    const bm = bloco("masm"), sel = E("select", "dvSel"); sel.id = "dvQn"; sel.setAttribute("aria-label", t("bichos")); [1, 4, 8, 12].forEach(n => { const o = E("option", "", n + " " + t("bichos")); o.value = String(n); sel.appendChild(o); }); sel.value = "4"; bm.appendChild(sel);
    const sq = E("p", "dvS"); ATOS.forEach(([k, de]) => botao(bm, t(k), () => { const M = window.MASM_QUEDA; if (!M || !M.rever) { sq.textContent = t("semQueda"); return; } sq.textContent = ""; try { M.rever(+sel.value || 4, 6500, null, de); } catch (e) { sq.textContent = String(e.message || e); } }, "dvQ_" + k)); bm.appendChild(sq);

    // ragnarok
    link(bloco("rag"), t("ragAbre"), vai({ ragnarokDemo:"1", p1:Q.get("p1") || "musashi", p2:Q.get("p2") || "zeus" }), "dvRag");

    // feriado
    const bf = bloco("fer"), sf = E("select", "dvSel"); sf.id = "dvFer"; sf.setAttribute("aria-label", t("fer")); let ids = []; try { ids = (window.FERIADOS && FERIADOS.ids) || []; } catch (e) {}
    [["", t("ferHoje")]].concat(ids.map(i => [i, i])).forEach(([v, n]) => { const o = E("option", "", n); o.value = v; sf.appendChild(o); }); sf.value = ids.includes(Q.get("feriado")) ? Q.get("feriado") : "";
    sf.onchange = () => { location.href = vai({ feriado:sf.value || null }); }; bf.appendChild(sf);

    // celular
    const bc = bloco("cel"), sc = E("p", "dvS"); botao(bc, t("celAbre"), () => { let w = null; try { w = window.open(location.href, "tpxCel", "width=390,height=844"); } catch (e) {} sc.textContent = w ? "" : t("celNao"); }, "dvCel"); bc.appendChild(sc);

    document.body.appendChild(d);
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", monta); else monta();
})();
