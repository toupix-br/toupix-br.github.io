/* ================= GUARDA-ROUPA: A PORTA DE ENTRADA DOS ARQUIVOS NOVOS (28/12/2026, pedido do Mateus) =================
   O js/v6-moedas-e-guarda-roupa.js chama três funções de fora enquanto monta os bichos: TOUPIX_CHIBI, TOUPIX_GALERA e TOUPIX_TROFEUS.
   Cada uma recebe um pedaço das peças de desenho (FINO, BICHO, GRUPOS, fE, fR...). Este arquivo NÃO mexe no v6: ele só fica na frente
   dessas três chamadas, deixa a original rodar primeiro, junta as peças que cada uma recebeu e, depois da última (TROFEUS), chama quem
   se inscreveu em GR_PORTA.quando(fn). É assim que os arquivos js/gr-*.js acrescentam bichos, chefões e itens sem editar o v6.
   Tem que carregar DEPOIS de galera.js, bichos-chibi.js e masmorra-itens.js e ANTES do v6.
   Pra desligar tudo que entra por aqui: GR_PORTA_LIGADA = false (os arquivos gr-*.js ficam sem efeito e o guarda-roupa volta a ser o de antes). */
var GR_PORTA_LIGADA = true;
var GR_PORTA = (() => {
  "use strict";
  const fila = [], K = {}, erros = [];
  let rodou = false;
  const roda = () => { if (rodou) return; rodou = true; if (!GR_PORTA_LIGADA) return;
    for (const [nome, fn] of fila) { try { fn(K); } catch (e) { erros.push(nome + ": " + (e && e.message || e)); console.error("[guarda-roupa: " + nome + "]", e); } } };
  ["TOUPIX_CHIBI", "TOUPIX_GALERA", "TOUPIX_TROFEUS"].forEach((gancho, i) => { const antes = window[gancho];
    window[gancho] = function (pecas) { if (i === 0) { try { K.FINO_ANTES = Object.assign({}, pecas && pecas.FINO); } catch (e) {} }   /* 28/12: os desenhos de antes do chibi (vários são de PERFIL); o js/ragnarok-perfil.js usa */
      try { if (typeof antes === "function") antes.apply(this, arguments); } finally { try { Object.assign(K, pecas); } catch (e) {} if (i === 2) roda(); } }; });
  return { quando(nome, fn) { fila.push([nome, fn]); }, pecas: K, erros };
})();
