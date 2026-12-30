/* ================= SOM: ATALHO SEGURO, SELO DE SOM DESLIGADO E TESTE DE SOM (29/12/2026, pedido do Mateus) =================
   O que estava acontecendo (reproduzido na bancada, teste/som6.js): a tecla M liga e desliga o som (js/config.js) e SALVA a escolha.
   Ela valia em qualquer tela sem campo de texto em foco: na abertura (que aceita teclas), na queda da masmorra (que pede pra apertar letras),
   na tela da sala, e nos modos de sala quando o campo fica travado fora da vez. Um M perdido deixava o jogo mudo pra sempre naquele
   aparelho, sem aviso nenhum. O motor do som em si estava funcionando.
   O que este arquivo faz:
     1. SOM_ATALHO_OK(): o js/config.js pergunta aqui antes de obedecer ao M. Agora só vale na tela inicial, com os botões à vista.
     2. Selo "🔇 som desligado · toque pra ligar": aparece na TELA INICIAL quando o jogo abre com o som desligado. Um toque liga.
        Quem já ficou mudo sem querer vê o selo na primeira vez que abrir o jogo. (29/12, mais tarde: ele ficava na tela o tempo todo,
        por cima das Configurações, da sala e da pergunta. Agora some com qualquer janela aberta, dentro de sala e em partida, e não
        insiste com quem desligou o som de propósito nesta visita: pra essa pessoa fica só o aviso de 2 segundos.)
        Quem entra por link de convite não passa pela tela inicial: pra essa pessoa o selo aparece na tela de entrar na sala, e dentro
        da sala fica uma linha "som desligado · toque pra ligar" embaixo do código (na sala não tem ☰ nem Configurações).
     3. Nas Configurações: volume geral, volume da música, TESTAR SOM (toca mesmo com o som desligado e mede se o sinal saiu do jogo),
        VOLTAR O SOM AO NORMAL e uma linha com o estado do som.
   Não troca o motor (SOM) nem a música (MUSICA). Os volumes ficam em CFG.vol e CFG.volMus (0 a 1), salvos junto com o resto.
   Pra desligar tudo: SOM_PAINEL = false. Pra o M voltar a valer em qualquer tela: ATALHO_M_SO_NA_TELA_INICIAL = false. */
var SOM_PAINEL = true, ATALHO_M_SO_NA_TELA_INICIAL = true;
function SOM_ATALHO_OK() {
  if (!ATALHO_M_SO_NA_TELA_INICIAL) return true;
  try { const tb = document.getElementById("titleBtns"); if (!(typeof mode !== "undefined" && mode === "title" && !!tb && !tb.classList.contains("hide") && tb.getClientRects().length > 0) || document.body.classList.contains("abTeclas") || (typeof ON !== "undefined" && ON && ON.code)) return false;
    /* nada por cima da tela inicial: se o que está no meio da tela não é o jogo nem os botões dela (a queda em ?queda=, a luta de demonstração, um painel), o M não vale */
    const meio = document.elementFromPoint(innerWidth / 2, innerHeight / 2); return !meio || meio.id === "cv" || meio === document.body || meio === document.documentElement || !!meio.closest("#titleBtns, #title, #tools");
  } catch (e) { return false; }
}
var SOM_PAINEL_API = (() => {
  "use strict";
  if (!SOM_PAINEL || typeof STR === "undefined" || typeof CFG === "undefined") return null;
  Object.assign(STR.pt, { spSelo:"🔇 som desligado · toque pra ligar", spTrava:"🔇 toque pra ativar o som", spLigou:"🔊 som ligado", spDesligou:"🔇 som desligado (tecla M liga de novo)", spTit:"SOM", spVol:"Volume geral", spMus:"Música",
    spTesta:"🔊 TESTAR SOM", spReset:"VOLTAR O SOM AO NORMAL", spOk:"O jogo mandou o som pro aparelho (força {p}%). Se você não ouviu, o problema está fora do jogo: aba silenciada, volume do aparelho ou fone.",
    spNada:"O som não saiu do jogo. Motor: {e}. Toque em TESTAR SOM de novo; se continuar, recarregue a página.", spSem:"Este navegador não tem som pra jogos.",
    spLinha:"Som: {s} · Música: {m} · Motor: {e} · Geral {v}% · Música {u}% · Último erro: {x}", spOn:"ligado", spOff:"DESLIGADO", spNenhum:"nenhum", spE_running:"tocando", spE_suspended:"parado (falta um toque)", spE_interrupted:"interrompido", spE_closed:"fechado", spE_sem:"ainda não ligou" });
  Object.assign(STR.en, { spSelo:"🔇 sound is off · tap to turn on", spTrava:"🔇 tap to enable sound", spLigou:"🔊 sound on", spDesligou:"🔇 sound off (press M to turn it back on)", spTit:"SOUND", spVol:"Master volume", spMus:"Music",
    spTesta:"🔊 TEST SOUND", spReset:"RESET SOUND", spOk:"The game sent sound to your device (level {p}%). If you heard nothing, the problem is outside the game: muted tab, device volume or headphones.",
    spNada:"No sound left the game. Engine: {e}. Tap TEST SOUND again; if it stays like this, reload the page.", spSem:"This browser has no audio for games.",
    spLinha:"Sound: {s} · Music: {m} · Engine: {e} · Master {v}% · Music {u}% · Last error: {x}", spOn:"on", spOff:"OFF", spNenhum:"none", spE_running:"running", spE_suspended:"suspended (needs a tap)", spE_interrupted:"interrupted", spE_closed:"closed", spE_sem:"not started yet" });
  const el = id => document.getElementById(id), num = (v, pad) => typeof v === "number" && isFinite(v) ? Math.min(1, Math.max(0, v)) : pad;
  const vol = () => num(CFG.vol, 1), volMus = () => num(CFG.volMus, 1), motor = () => { try { return SOM.motor(); } catch (e) { return null; } };
  const estado = () => { const m = motor(); return m && m.ac ? m.ac.state : "sem"; };
  let gesto = false, avisoAte = 0, avisoTxt = "", ultSom = CFG.som, selo = null, linha = null, saida = null, sabe = false;   // sabe = a pessoa desligou o som nesta visita (não precisa de lembrete)
  /* a tela de criar/entrar em sala (é onde cai quem abre um link de convite): o selo também aparece ali */
  const naEntrada = () => { try { if ((typeof ON !== "undefined" && ON && ON.code) || document.body.classList.contains("janAberta")) return false; return ["oSetup", "pSetup"].some(id => { const e = el(id); return !!e && !e.classList.contains("hide") && e.getClientRects().length > 0; }); } catch (e) { return false; } };
  /* a tela inicial limpa: sem sala, sem partida, sem janela nem nada por cima (a mesma conta do atalho M, sem depender do interruptor dele) */
  const noInicio = () => { try { const tb = el("titleBtns"); if (!(typeof mode !== "undefined" && mode === "title" && !!tb && !tb.classList.contains("hide") && tb.getClientRects().length > 0) || (typeof ON !== "undefined" && ON && ON.code) || document.body.classList.contains("janAberta")) return false;
      const meio = document.elementFromPoint(innerWidth / 2, innerHeight / 2); return !meio || meio.id === "cv" || meio === document.body || meio === document.documentElement || !!meio.closest("#titleBtns, #title, #tools"); } catch (e) { return false; } };

  /* ---------- volume geral: o mestre do motor é .9; aqui só multiplica ---------- */
  function aplicaVolume() { const m = motor(); if (!m || !m.mestre) return; try { m.mestre.gain.setTargetAtTime(Math.max(.0001, .9 * vol()), m.ac.currentTime, .05); } catch (e) {} }

  /* ---------- o selo ---------- */
  function poeSelo() { if (selo) return; selo = document.createElement("button"); selo.id = "somSelo"; selo.type = "button"; selo.className = "hide"; selo.setAttribute("aria-live", "polite"); document.body.appendChild(selo);
    selo.onclick = e => { e.stopPropagation(); ligaSom(); }; }
  function ligaSom() { if (!CFG.som) { CFG.som = true; aplicaCfg(); } try { SOM.init(); } catch (er) {} setTimeout(() => { aplicaVolume(); try { SOM.veio ? SOM.veio(3) : SOM.clique(); } catch (er) {} }, 80); avisa("spLigou", 1600); }
  function avisa(k, ms) { avisoTxt = tr(k); avisoAte = performance.now() + (ms || 2400); pinta(); setTimeout(pinta, (ms || 2400) + 40); }
  function pinta() { if (!selo) return; const agora = performance.now(), abrindo = document.body.classList.contains("abTeclas"); let txt = "", aviso = false;
    if (agora < avisoAte) { txt = avisoTxt; aviso = true; } else if (!CFG.som) { if (!sabe && (noInicio() || naEntrada())) txt = tr("spSelo"); } else if (gesto && estado() !== "running" && estado() !== "sem" && !document.body.classList.contains("janAberta")) txt = tr("spTrava");
    selo.textContent = txt; selo.classList.toggle("hide", !txt || abrindo); selo.classList.toggle("spAviso", aviso && CFG.som); pintaLinha(); pintaSala(); }

  /* ---------- dentro da sala: uma linha no bloco do código (quem entra por link nunca passa pela tela inicial, e na sala não tem ☰ nem Configurações) ---------- */
  function pintaSala() { try { const h = el("oLobbyT"), L = el("oLobby"); let b = el("somSala"); const mostra = !CFG.som && !!h && !!L && !L.classList.contains("hide");
      if (!mostra) { if (b) b.remove(); return; }
      if (!b) { b = document.createElement("button"); b.type = "button"; b.id = "somSala"; b.onclick = e => { e.stopPropagation(); ligaSom(); }; }
      if (b.parentElement !== h) h.appendChild(b); if (b.textContent !== tr("spSelo")) b.textContent = tr("spSelo"); } catch (e) {} }

  /* ---------- nas Configurações ---------- */
  function pintaLinha() { if (!linha) return; const e = estado(); let erro = ""; try { erro = window.SOM_ERRO || ""; } catch (x) {}
    linha.textContent = tr("spLinha", { s:tr(CFG.som ? "spOn" : "spOff"), m:tr(CFG.som && CFG.musica !== false ? "spOn" : "spOff"), e:tr("spE_" + e), v:Math.round(vol() * 100), u:Math.round(volMus() * 100), x:erro ? String(erro).slice(0, 80) : tr("spNenhum") });
    const a = el("cVol"), b = el("cVolMus"); if (a && document.activeElement !== a) a.value = String(Math.round(vol() * 100)); if (b && document.activeElement !== b) b.value = String(Math.round(volMus() * 100));
    if (el("vVol")) el("vVol").textContent = Math.round(vol() * 100) + "%"; if (el("vVolMus")) el("vVolMus").textContent = Math.round(volMus() * 100) + "%"; }
  /* toca duas notas e uma batida direto no mestre (vale mesmo com o som desligado) e mede se o sinal passou por ele */
  function testa() { try { SOM.init(); } catch (e) {} const m = motor(); if (!m) { saida.textContent = tr("spSem"); return Promise.resolve({ ok:false, estado:"sem" }); }
    const ac = m.ac; try { if (ac.state !== "running") { const p = ac.resume(); if (p && p.catch) p.catch(() => {}); } } catch (e) {} aplicaVolume();
    return new Promise(fim => { setTimeout(() => { let pico = 0, an = null; try {
        an = ac.createAnalyser(); an.fftSize = 1024; m.mestre.connect(an); const t = ac.currentTime + .02;
        [[523.25, 0], [783.99, .16]].forEach(n => { const o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.value = n[0]; g.gain.setValueAtTime(.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(.22, t + n[1] + .01); g.gain.exponentialRampToValueAtTime(.0001, t + n[1] + .4); o.connect(g); g.connect(m.mestre); o.start(t + n[1]); o.stop(t + n[1] + .45); });
        const b = ac.createOscillator(), bg = ac.createGain(); b.type = "sine"; b.frequency.setValueAtTime(150, t + .36); b.frequency.exponentialRampToValueAtTime(50, t + .5); bg.gain.setValueAtTime(.0001, t + .36); bg.gain.exponentialRampToValueAtTime(.3, t + .37); bg.gain.exponentialRampToValueAtTime(.0001, t + .56); b.connect(bg); bg.connect(m.mestre); b.start(t + .36); b.stop(t + .6);
      } catch (e) { try { window.SOM_ERRO = "teste: " + e.message; } catch (x) {} }
      const d = new Float32Array(1024), ate = performance.now() + 700, le = () => { try { if (an) { an.getFloatTimeDomainData(d); for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v === v && v > pico) pico = v; } } } catch (e) {}
        if (performance.now() < ate) return setTimeout(le, 30); try { m.mestre.disconnect(an); } catch (e) {} const ok = pico > .004 && ac.state === "running";
        saida.textContent = ok ? tr("spOk", { p:Math.max(1, Math.round(pico * 100)) }) : tr("spNada", { e:tr("spE_" + estado()) }); saida.classList.toggle("spRuim", !ok); pinta(); fim({ ok, pico, estado:ac.state }); }; le(); }, 60); }); }
  function poePainel() { const cfg = el("cfg"), salvo = cfg && cfg.querySelector('[data-t="saved"]'); if (!cfg || !salvo || el("spCaixa")) return;
    const d = document.createElement("div"); d.id = "spCaixa";
    d.innerHTML = '<h3 id="spTit"></h3><label><span><span id="spLVol"></span>: <b id="vVol"></b></span><input type="range" id="cVol" min="0" max="100" step="5"></label><label><span><span id="spLMus"></span>: <b id="vVolMus"></b></span><input type="range" id="cVolMus" min="0" max="100" step="5"></label>' +
      '<div class="row"><button class="btn ghost" id="spTesta" type="button"></button><button class="btn ghost" id="spReset" type="button"></button></div><p class="help" id="spSaida" aria-live="polite"></p><p class="help" id="spLinha"></p>';
    salvo.insertAdjacentElement("beforebegin", d); linha = el("spLinha"); saida = el("spSaida"); textos();
    el("cVol").oninput = e => { CFG.vol = +e.target.value / 100; aplicaCfg(); aplicaVolume(); }; el("cVolMus").oninput = e => { CFG.volMus = +e.target.value / 100; aplicaCfg(); };
    el("spTesta").onclick = () => { testa(); }; el("spReset").onclick = () => { CFG.som = true; CFG.musica = true; CFG.vol = 1; CFG.volMus = 1; try { window.SOM_ERRO = ""; } catch (e) {} aplicaCfg(); testa(); }; }
  function textos() { if (!el("spCaixa")) return; el("spTit").textContent = tr("spTit"); el("spLVol").textContent = tr("spVol"); el("spLMus").textContent = tr("spMus"); el("spTesta").textContent = tr("spTesta"); el("spReset").textContent = tr("spReset"); pintaLinha(); }

  /* ---------- ligações ---------- */
  const aplica0 = aplicaCfg; aplicaCfg = function() { const r = aplica0.apply(this, arguments); try { if (CFG.som !== ultSom) { ultSom = CFG.som; sabe = !CFG.som; if (!CFG.som) avisa("spDesligou", 2600); else { avisoAte = 0; } } aplicaVolume(); pinta(); } catch (e) {} return r; };
  const traduz0 = typeof traduz === "function" ? traduz : null; if (traduz0) traduz = function() { const r = traduz0.apply(this, arguments); try { textos(); pinta(); } catch (e) {} return r; };
  ["pointerdown", "keydown", "touchend"].forEach(ev => addEventListener(ev, e => { if (e.isTrusted === false) return; gesto = true; setTimeout(() => { aplicaVolume(); pinta(); }, 350); }, true));
  ["visibilitychange", "pageshow", "focus"].forEach(ev => addEventListener(ev, () => setTimeout(pinta, 400)));
  const liga = () => { poeSelo(); poePainel(); pinta(); setInterval(pinta, 600); };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", liga); else liga();
  return { testa, estado, pinta, volume:vol, volumeMusica:volMus };
})();
