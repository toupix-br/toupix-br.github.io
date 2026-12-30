/* ================= JANELAS: UMA POR VEZ (29/12/2026, pedido do Mateus) =================
   O que estava errado: cada janela do menu cuida só de si. O ☰ fechava cinco delas (escondePaineis, no js/botoes-e-paineis.js)
   e não sabia de MAIS MODOS, Masmorra, Guarda-roupa nem Missões. Abrindo MAIS MODOS e depois o ☰ ficavam as duas na tela,
   uma por cima da outra (o print do Mateus). O mesmo acontecia com Coleção + Naja Party, MAIS MODOS + Missões e outras duplas.
   O que este arquivo faz, sem mexer em nenhuma delas:
     1. LISTA: as janelas "de menu". Quando uma abre, as outras da lista fecham, cada uma pelo jeito dela de fechar
        (o ☰ fecha pelo menu(false), o Guarda-roupa pelo botão dele, a Cavada Livre pelo VOLTAR dela...).
     2. As telas de preparar sala (Naja Party e Roda da Toca) não são fechadas por aqui (o VOLTAR delas pode recarregar a página
        de quem entrou por link). Quando elas abrem, as janelas fecham; e com uma janela aberta elas somem de vista até a janela fechar.
     3. Na tela inicial entra um fundo escuro na tela toda (#janVeu). Clicar nele fecha a janela. Os botões de trás não recebem clique.
        Dentro de sala ou de partida o fundo NÃO entra: abrir Configurações por cima da sala continua como era.
     4. Esc: cada janela já fecha no Esc dela, e isso não muda. Um conserto só: com a pergunta "COMPRAR?" aberta, o Esc fechava o
        Guarda-roupa por trás e deixava a pergunta sozinha na tela inicial. Agora o Esc responde NÃO e o Guarda-roupa fica.
        (Este arquivo entra ANTES do js/v8-tela-inicial.js no index.html por causa disso: a tecla tem que chegar aqui primeiro.)
   Não entram na lista as telas de jogo (sala, pergunta, fim de partida), a confirmação de compra, o álbum da Masmorra nem a
   tela do Desafio Acadêmico: essas continuam abrindo por cima do que for, como sempre.
   Quem vigia é um observador só nas janelas da lista (a classe "hide" delas). Pra desligar tudo: JANELAS_LIGADO = false. Visual: css/janelas.css. */
var JANELAS_LIGADO = true;
var JANELAS = (() => {
  "use strict";
  if (!JANELAS_LIGADO || !window.MutationObserver) return null;
  const el = id => document.getElementById(id), some = id => { const e = el(id); if (e) e.classList.add("hide"); };
  const clica = id => () => { const b = el(id); if (b) b.click(); };
  /* cada janela e o jeito certo de fechar */
  const LISTA = {
    menu: () => menu(false),
    cfg: () => some("cfg"), stats: () => some("stats"), colP: () => some("colP"), howP: () => some("howP"), nuvemP: () => some("nuvemP"), instP: () => some("instP"),
    themes: clica("thBack"),           // Cavada Livre (escolher o tema): o VOLTAR devolve a tela inicial
    v6loja: clica("v6lojaX"),          // Guarda-roupa
    v6conqP: clica("v6conqX"),         // Missões
    msMaisP: () => some("msMaisP"),    // MAIS MODOS
    mSoP: () => { if (typeof soPainel === "function") soPainel(false); else some("mSoP"); }   // Masmorra (sozinho)
  };
  const TELAS = ["oSetup", "pSetup"];   // preparar sala: não fecho; só tiro da vista enquanto tem janela aberta
  const aberta = id => { const e = el(id); return !!e && !e.classList.contains("hide"); };
  const abertas = () => Object.keys(LISTA).filter(aberta);
  /* tela inicial, fora de sala e de partida: só aí o fundo escuro pega o clique */
  const noInicio = () => { try { return typeof mode !== "undefined" && mode === "title" && !(typeof ON !== "undefined" && ON && ON.code) && !document.body.classList.contains("toca"); } catch (e) { return false; } };
  let mo = null, ocupado = false, veu = null;

  function fecha(id) { if (!aberta(id)) return; try { LISTA[id](); } catch (e) { console.error("[janelas] fechar " + id, e); } if (aberta(id)) some(id); }
  function fechaTodas(menos) { abertas().forEach(id => { if (id !== menos) fecha(id); }); }
  function pinta() { const tem = abertas().length > 0, b = document.body; if (b.classList.contains("janAberta") !== tem) b.classList.toggle("janAberta", tem);
    const fundo = tem && noInicio(); if (b.classList.contains("janFundo") !== fundo) b.classList.toggle("janFundo", fundo); }
  function mudou(recs) {
    if (ocupado) return; ocupado = true;
    try {
      /* quem acabou de abrir: tinha "hide" e não tem mais */
      const abriu = []; recs.forEach(r => { const id = r.target.id, antes = (" " + (r.oldValue || "") + " ").includes(" hide "); if (antes && aberta(id) && !abriu.includes(id)) abriu.push(id); });
      const tela = abriu.filter(id => TELAS.includes(id)), jan = abriu.filter(id => LISTA[id]);
      if (jan.length) fechaTodas(jan[jan.length - 1]);      // abriu uma janela: as outras saem
      else if (tela.length) fechaTodas();                    // abriu a tela de preparar sala: nenhuma janela fica por cima
    } catch (e) { console.error("[janelas]", e); }
    if (mo) mo.takeRecords();   // o que EU fechei agora não conta como novidade
    ocupado = false; pinta();
  }
  function liga() {
    veu = document.createElement("div"); veu.id = "janVeu"; veu.setAttribute("aria-hidden", "true"); document.body.appendChild(veu);
    /* só fecha se o toque COMEÇOU no fundo: o clique que sobra do toque que abriu a janela (celular) não conta */
    let armado = false; veu.addEventListener("pointerdown", () => { armado = true; });
    veu.addEventListener("click", e => { e.stopPropagation(); e.preventDefault(); if (!armado) return; armado = false; fechaTodas(); pinta(); });
    mo = new MutationObserver(mudou);
    Object.keys(LISTA).concat(TELAS).forEach(id => { const e = el(id); if (e) mo.observe(e, { attributes:true, attributeFilter:["class"], attributeOldValue:true }); });
    setInterval(pinta, 700);   // entrar ou sair de sala com uma janela aberta: o fundo acompanha
    if (abertas().length > 1) fechaTodas(abertas().pop()); pinta();
  }
  /* Esc com a pergunta de compra aberta: fecha só a pergunta (pelo NÃO dela) e mais ninguém ouve essa tecla */
  addEventListener("keydown", e => { if (e.key !== "Escape") return; const c = el("v7conf"); if (!c || c.classList.contains("hide")) return; e.stopImmediatePropagation(); e.preventDefault(); const n = el("v7cNao"); if (n) n.click(); else c.classList.add("hide"); }, true);
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", liga); else liga();
  return { LISTA:Object.keys(LISTA), TELAS, abertas, fecha, fechaTodas, noInicio };
})();
