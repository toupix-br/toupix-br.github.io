/* ================= CELULAR: O AVISO DE CONEXÃO E O SOM QUE VOLTA (28/12/2026, pedido do Mateus) =================
   VOLTAR PRA SALA quando a conexão cai JÁ EXISTE no jogo: é o bloco "NINGUÉM SAI DO NADA DA SALA" do modos-mais.js (08/12), que grava o
   jogador de novo com o mesmo nome e a mesma hora de entrada e segura 20 s de tolerância. Este arquivo NÃO mexe nisso e não grava nada no banco.
   Ele só acrescenta duas coisas pequenas:
   1) SELO "Reconectando…" em cima da tela de QUEM caiu, enquanto o aparelho está sem o Firebase (.info/connected) ou sem internet (evento
      offline), e "✓ Conexão voltou" por 2 s quando volta. Só dentro de uma sala de verdade (na Masmorra sozinho não aparece). É só leitura.
   2) SOM: voltou pra aba (visibilitychange, pageshow, focus) ou tocou na tela e o motor de som não está "running" (no iPhone ele fica
      "interrupted" depois de uma ligação) → resume(). Não cria motor de som, não troca volume e não mexe na música (o js/musica.js continua
      parando e voltando do jeito dele).
   Pra desligar tudo: CELULAR_REDE = false. */
var CELULAR_REDE = true;
(() => {
  "use strict";
  if (!CELULAR_REDE) return;
  const en = () => { try { return CFG.lang === "en"; } catch (e) { return false; } };
  const naSala = () => { try { return typeof ON !== "undefined" && ON && !ON.solo && /^[A-Z]{4}$/.test(ON.code || "") && ON.uid ? ON : null; } catch (e) { return null; } };
  let ligado = true, jaLigou = false, selo = null, some = 0, caido = false;

  /* ---------- o selo ---------- */
  function mostra(txt, cor) { if (!txt) { if (selo) selo.style.display = "none"; return; }
    if (!selo) { selo = document.createElement("div"); selo.id = "rdSelo"; selo.setAttribute("role", "status"); selo.setAttribute("aria-live", "polite");
      selo.style.cssText = "position:fixed;left:50%;top:max(8px, env(safe-area-inset-top));transform:translateX(-50%);z-index:9995;pointer-events:none;padding:6px 12px;border:2px solid #120c08;box-shadow:0 2px 0 #000a;font:12px 'Pixelify Sans','Press Start 2P',monospace;letter-spacing:.04em;white-space:nowrap;max-width:92vw;overflow:hidden;text-overflow:ellipsis"; document.body.appendChild(selo); }
    selo.textContent = txt; selo.style.background = cor || "#3a2a10"; selo.style.color = "#f5e9d6"; selo.style.display = "block"; }
  function atualiza() { const o = naSala(), fora = (jaLigou && !ligado) || navigator.onLine === false; if (!o) { caido = false; some = 0; mostra(""); return; }
    if (fora) { caido = true; some = 0; mostra(en() ? "📡 Reconnecting…" : "📡 Reconectando…"); return; }
    if (caido) { caido = false; some = performance.now() + 2000; mostra(en() ? "✓ Connection is back" : "✓ Conexão voltou", "#1c4a2a"); setTimeout(atualiza, 2100); return; }
    if (!some || performance.now() >= some) { some = 0; mostra(""); } }
  setInterval(atualiza, 1000);

  /* ---------- a escuta da conexão (o js/firebase.js é módulo: o FB chega depois) ---------- */
  let n = 0; const escuta = () => { let F = null; try { F = window.FB; } catch (e) {} if (!F || !F.onValue || (typeof ON !== "undefined" && ON && ON.solo)) { if (++n < 240) setTimeout(escuta, 500); return; }
    try { F.onValue(F.ref(".info/connected"), s => { ligado = !!s.val(); if (ligado) jaLigou = true; atualiza(); }); } catch (e) { console.warn("[rede] sem .info/connected", e); } };
  escuta(); addEventListener("offline", atualiza); addEventListener("online", atualiza);

  /* ---------- o som volta ---------- */
  const somVolta = () => { try { if (typeof CFG !== "undefined" && CFG.som === false) return; const m = SOM.motor(); if (m && m.ac && m.ac.state !== "running" && m.ac.state !== "closed") { const p = m.ac.resume(); if (p && p.catch) p.catch(() => {}); } } catch (e) {} };
  document.addEventListener("visibilitychange", () => { if (!document.hidden) somVolta(); }); addEventListener("pageshow", somVolta); addEventListener("focus", somVolta);
  ["pointerdown", "touchend", "keydown"].forEach(ev => addEventListener(ev, somVolta, { capture: true, passive: true }));
  window.CELULAR_REDE_API = { somVolta, estado: () => ({ ligado, jaLigou, selo: selo && selo.style.display !== "none" ? selo.textContent : "" }) };
})();
