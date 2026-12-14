/* 09/12 (pedido do Christopher): aviso do PRESENTE de 2.000 moedas, 1 vez por celular, pra quem já jogava.
   Quem está abrindo o jogo pela primeira vez não vê (já começa com as moedas e vê o "como jogar"). */
(function(){
  const K = "digPresente2000";                       // fora da nuvem de propósito: é só "este celular já viu o aviso"
  let visto = false; try { visto = localStorage.getItem(K) === "1"; } catch (e) {}
  const marca = () => { try { localStorage.setItem(K, "1"); } catch (e) {} };
  if (visto) return;
  if (!ler("digViuComo", 0) && !EST.jogos) { marca(); return; }
  const pt = () => CFG.lang !== "en";
  const css = document.createElement("style");
  css.textContent = `
  #v9pres { position:fixed; inset:0; z-index:61; display:grid; place-items:center; background:rgba(8,5,4,.72); padding:16px; }
  #v9pres.hide { display:none; }
  #v9pres .box { background:#2a1d14; border:3px solid var(--gold, #ffb347); border-radius:10px; padding:18px 20px; max-width:360px; width:100%; text-align:center; box-shadow:0 8px 0 #000; animation:v7pop .18s ease-out; }
  #v9pres h3 { margin:0 0 6px; font-family:var(--display); color:var(--gold, #ffb347); letter-spacing:2px; font-size:18px; }
  #v9pres .big { font-family:var(--display); color:#ffd257; font-size:26px; margin:8px 0; }
  #v9pres p { margin:6px 0 14px; font-family:var(--ui); color:#f3e9dc; font-size:15px; line-height:1.4; }
  #v9pres .row { display:flex; gap:10px; justify-content:center; flex-wrap:wrap; }`;
  document.head.appendChild(css);
  const box = document.createElement("div"); box.id = "v9pres"; box.className = "hide"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
  box.innerHTML = `<div class="box"><h3 id="v9pT"></h3><div class="big">🪙 +2.000</div><p id="v9pP"></p><div class="row"><button type="button" class="btn lava" id="v9pSim"></button><button type="button" class="btn ghost" id="v9pNao"></button></div></div>`;
  document.body.appendChild(box);
  const fecha = () => { box.classList.add("hide"); marca(); };
  function abre(){
    $("v9pT").textContent = pt() ? "🎁 PRESENTE!" : "🎁 A GIFT!";
    $("v9pP").innerHTML = pt() ? "As skins voltaram pra loja: agora cada um escolhe as suas.<br>O que você já estava usando continua seu."
                               : "Skins are back in the shop: now everyone picks their own.<br>What you were wearing stays yours.";
    $("v9pSim").textContent = pt() ? "ESCOLHER SKINS" : "PICK SKINS"; $("v9pNao").textContent = pt() ? "DEPOIS" : "LATER";
    box.classList.remove("hide"); $("v9pSim").focus();
  }
  $("v9pSim").onclick = () => { fecha(); try { V6.abreLoja(0); } catch (e) {} };
  $("v9pNao").onclick = fecha;
  box.addEventListener("click", e => { if (e.target === box) fecha(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !box.classList.contains("hide")) fecha(); });
  // espera a tela de título calma: sem partida rolando e sem painel aberto
  const naTitulo = () => { const ti = document.getElementById("title"); return !!ti && !ti.classList.contains("hide"); };
  const livre = () => naTitulo() && !document.querySelector("#cfg:not(.hide),#stats:not(.hide),#colP:not(.hide),#howP:not(.hide),#nuvemP:not(.hide),#v6loja:not(.hide),#v6tut:not(.hide),#v7conf:not(.hide)");
  const tenta = () => livre() ? abre() : setTimeout(tenta, 1500);
  setTimeout(tenta, 2500);
})();
