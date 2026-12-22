/* 30/11 (pedido do Christopher): na loja, clicar num item que você ainda não tem NÃO compra direto.
   Abre a pergunta "Comprar X por N moedas?" com SIM e NÃO. Só no SIM gasta as moedas. Item que você já tem: veste com um clique, como antes. */
(function(){
  const css = document.createElement("style");
  css.textContent = `
  #v7conf { position:fixed; inset:0; z-index:60; display:grid; place-items:center; background:rgba(8,5,4,.72); padding:16px; }
  #v7conf.hide { display:none; }
  #v7conf .box { background:#2a1d14; border:3px solid var(--gold, #ffb347); border-radius:10px; padding:18px 20px; max-width:340px; width:100%; text-align:center; box-shadow:0 8px 0 #000; animation:v7pop .18s ease-out; }
  #v7conf h3 { margin:0 0 6px; font-family:var(--display); color:var(--gold, #ffb347); letter-spacing:2px; font-size:16px; }
  #v7conf p { margin:6px 0 14px; font-family:var(--ui); color:#f3e9dc; font-size:15px; line-height:1.4; }
  #v7conf p small { color:#b9a892; }
  #v7conf .row { display:flex; gap:10px; justify-content:center; }
  @keyframes v7pop { from { transform:scale(.9); opacity:0; } to { transform:none; opacity:1; } }`;
  document.head.appendChild(css);
  const box = document.createElement("div"); box.id = "v7conf"; box.className = "hide"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
  box.innerHTML = `<div class="box"><h3 id="v7cT"></h3><p id="v7cP"></p><div class="row"><button type="button" class="btn lava" id="v7cSim"></button><button type="button" class="btn ghost" id="v7cNao"></button></div></div>`;
  document.body.appendChild(box);
  const pt = () => CFG.lang !== "en";
  const preco = id => { for (const g of V6.GRUPOS) { const it = (g[1] || []).find(x => x[0] === id); if (it) return it[1]; } return null; };
  const temItem = id => { const p = preco(id); return p === 0 || V6.tem(id) || !!(V6.S.itens && V6.S.itens[id]); };
  let pendente = null;
  const fecha = () => { box.classList.add("hide"); pendente = null; };
  const clicaAntes = V6.clicaItem;
  V6.clicaItem = function(id){
    const p = preco(id);
    if (p == null || temItem(id) || V6.S.moedas < p) return clicaAntes.call(this, id);   // já tem (veste) ou não dá pra pagar (mostra quanto falta)
    pendente = id;
    $("v7cT").textContent = pt() ? "COMPRAR?" : "BUY?";
    $("v7cP").innerHTML = (pt() ? `Comprar <b>${esc(V6.nomeItem(id))}</b> por 🪙 ${fmtL(p)}?` : `Buy <b>${esc(V6.nomeItem(id))}</b> for 🪙 ${fmtL(p)}?`)
      + `<br><small>${pt() ? "Você fica com" : "You'll have"} 🪙 ${fmtL(V6.S.moedas - p)}</small>`;
    $("v7cSim").textContent = pt() ? "SIM" : "YES"; $("v7cNao").textContent = pt() ? "NÃO" : "NO";
    box.classList.remove("hide"); $("v7cNao").focus();   // o foco fica no NÃO: Enter sem querer não compra
  };
  $("v7cSim").onclick = () => { const id = pendente; fecha(); if (id) clicaAntes.call(V6, id); };
  $("v7cNao").onclick = fecha;
  box.addEventListener("click", e => { if (e.target === box) fecha(); });   // clicar fora = não
  addEventListener("keydown", e => { if (e.key === "Escape" && !box.classList.contains("hide")) fecha(); });
})();
