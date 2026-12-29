/* ================= TELA INICIAL VIVA (28/12/2026, pedido do Mateus) =================
   1) O TIQUE DA CONTAGEM: quando um número da contagem da virada (#anConta, do js/ano-novo.js) muda, ele dá um tique (classe "tique", no css/inicio-ajustes.css).
   2) O BICHO PULA QUANDO TOCAM NELE (28/12, à noite): na tela inicial, clicar ou tocar no bicho faz ele dar um pulinho, com estrelinhas e um som do jogo.
      No 5º toque seguido ele pula mais alto e solta um coração. Só mexe em hopV/sqV (as mesmas variáveis do pulinho que ele já dá sozinho). INICIO_PULO = false desliga.
   3) O TÍTULO ANDA COM O MOUSE (só PC): o bloco do logo e do subtítulo desliza até 6 px contra o mouse. O cenário NÃO se mexe: as camadas dele têm a
      largura exata da tela, e pra andarem eu teria que redesenhar o cenário mais largo. INICIO_MOUSE = false desliga. No celular não faz nada.
   Não mexe na conta, nos textos nem no desenho do cenário. Com "menos animação" (ou o modo calmo do jogo): o pulo fica sem partículas e o título não anda.
   Pra desligar tudo: INICIO_VIVO = false. */
var INICIO_VIVO = true, INICIO_PULO = true, INICIO_MOUSE = true;
(() => {
  "use strict";
  if (!INICIO_VIVO || !("MutationObserver" in window)) return;
  const calmo = () => { try { return V6.calmo() || !!window.TOUPIX_LEVE; } catch (e) { return false; } };   /* 28/12: "Gráficos leves" (js/celular-geral.js) conta como modo calmo aqui */
  const olha = new MutationObserver(ms => { if (calmo()) return; ms.forEach(m => { const b = m.target.nodeType === 3 ? m.target.parentElement : m.target; if (b && b.tagName === "B" && b.closest("#anConta")) { b.classList.remove("tique"); void b.offsetWidth; b.classList.add("tique"); } }); });
  const liga = () => { const c = document.getElementById("anConta"); if (c && !c.dataset.vivo) { c.dataset.vivo = "1"; olha.observe(c, { subtree: true, childList: true, characterData: true }); } };
  addEventListener("DOMContentLoaded", () => { liga(); setTimeout(liga, 1500); setTimeout(liga, 5000); });

  /* ---------- 2) o bicho pula quando tocam nele ---------- */
  let toques = 0, ultimo = 0;
  /* só na tela inicial de verdade: os modos de sala deixam mode = "title", então confere também que não tem sala (ON) e que os botões da tela inicial estão à vista */
  const naTela = () => { try { if (mode !== "title" || (typeof ON !== "undefined" && ON)) return false; const b = document.getElementById("titleBtns"); return !!b && !b.classList.contains("hide"); } catch (e) { return false; } };
  const emCima = e => { const cv = document.getElementById("cv"); if (!cv) return false; const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return false;
    const x = (e.clientX - r.left) * (W / r.width), y = (e.clientY - r.top) * (H / r.height), C = moleCenter(), cy = C.y - Math.round((camD + SURF) * MPX), raio = Math.max(26, MH * SPX * .75); return Math.hypot(x - C.x, y - cy) <= raio; };
  addEventListener("pointerdown", e => { try { if (!INICIO_PULO || !naTela() || e.button > 0) return; const alvo = e.target; if (!alvo || (alvo.id !== "cv" && alvo !== document.body && alvo !== document.documentElement && !(alvo.closest && alvo.closest("#title")))) return;   /* só o toque que cai no cenário (botão, painel e menu ficam de fora) */
      if (!emCima(e)) return; const agora = performance.now(); toques = agora - ultimo < 1600 ? toques + 1 : 1; ultimo = agora; const grande = toques % 5 === 0;
      if (hopY > -3) { hopV = grande ? -430 : -290; sqV += 3; }   /* já no ar: não soma pulo em cima de pulo */
      try { SOM.init(); if (grande) SOM.veio(4); else SOM.clique(); } catch (e2) {}
      if (!calmo()) { try { burst(grande ? "rainbow" : "#ffd257", grande ? 22 : 8); if (grande) { const C = moleCenter(), q = Math.max(2, Math.round(PX)), y0 = C.y - MH * SPX * .62;   /* um coração de pontos que sobe junto */
            [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."].forEach((lin, j) => [...lin].forEach((ch, i) => { if (ch === "X") parts.push({ x: C.x + (i - 3) * q, y: y0 + (j - 6) * q, vx: 0, vy: -PX * 22, g: 0, life: 1.1, col: j < 1 || (j === 1 && i < 2) ? "#ffb0c4" : "#ff5a86" }); })); } } catch (e2) {} } } catch (err) {} }, true);

  /* ---------- 3) o título anda um pouco com o mouse (só PC) ---------- */
  if (INICIO_MOUSE && window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches) { let ax = 0, ay = 0, x = 0, y = 0, rodando = false, parado = 0;
    const passo = () => { const t = document.getElementById("title"); if (!t) { rodando = false; return; } const vale = naTela() && !calmo(), dx = (vale ? ax : 0) - x, dy = (vale ? ay : 0) - y; x += dx * .12; y += dy * .12;
      if (Math.abs(dx) < .05 && Math.abs(dy) < .05) { x = vale ? ax : 0; y = vale ? ay : 0; parado++; } else parado = 0; t.style.translate = (Math.abs(x) < .05 && Math.abs(y) < .05) ? "" : x.toFixed(2) + "px " + y.toFixed(2) + "px";
      if (parado > 20) { rodando = false; return; } requestAnimationFrame(passo); };   /* parou de mexer: o laço dorme até o próximo movimento */
    addEventListener("pointermove", e => { if (e.pointerType && e.pointerType !== "mouse") return; ax = -(e.clientX / innerWidth - .5) * 12; ay = -(e.clientY / innerHeight - .5) * 6; if (!rodando) { rodando = true; parado = 0; requestAnimationFrame(passo); } }, { passive: true }); }
})();
