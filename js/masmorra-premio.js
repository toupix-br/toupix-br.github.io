/* ================= O ITEM DO CHEFÃO (24/12/2026, pedido do quito) =================
   Venceu um chefão? Cada pessoa que bateu nele tem PREMIO_CHANCE de ganhar o item dele (o machado do Minotauro, um mini Leviatã de mascote...).
   O sorteio é feito no aparelho de cada um, sem olhar o dos outros: num grupo podem ganhar todos, um só ou ninguém. Vale em grupo e sozinho.
   Quem já tem o item não sorteia de novo. Não é moeda: o item vai pro guarda-roupa e fica (sobe pra nuvem junto com o resto, em digV6).
   Os desenhos e os nomes: masmorra-itens.js. Quem chama: masmLutaRes e masmSegue (js/online-modos.js). A sala fica sabendo por live/<eu>/c.it = { a: andar, i: item }. */
const PREMIO_CHANCE = .01, PREMIO_MS = 6500;
Object.assign(STR.pt, { mItNao:"o item dele não caiu", mItCaiu:"CAIU O ITEM DELE!", mItRaro:"só cai em {p}% das vitórias", mItGuardado:"Já está no seu guarda-roupa.", mItVestir:"VESTIR AGORA", mItVestido:"Vestido! Aparece no próximo andar.", mItLevar:"LEVAR JUNTO", mItLevado:"Agora ele vai com você! Aparece no próximo andar.", mItMasc:"MASCOTE RARO!", mItOutro:"🎁 {nome} ganhou: {item}!", mItGanhou:"ITEM RARO!",
  mItSo:"Só cai na Masmorra, quando você vence: {x}. A chance é de {p}% por vitória.", mItNatal:"Ele só aparece na época do Natal.", mItConta:"🎁 Itens dos chefões: {n} de {t}", mItFim:"🎁 Foi pro guarda-roupa: <b>{x}</b>" });
Object.assign(STR.en, { mItNao:"no item drop", mItCaiu:"IT DROPPED ITS ITEM!", mItRaro:"drops in only {p}% of wins", mItGuardado:"It's in your wardrobe now.", mItVestir:"WEAR IT NOW", mItVestido:"Wearing it! It shows on the next floor.", mItLevar:"TAKE IT ALONG", mItLevado:"It goes with you now! It shows on the next floor.", mItMasc:"RARE PET!", mItOutro:"🎁 {nome} got: {item}!", mItGanhou:"RARE ITEM!",
  mItSo:"Only drops in the Dungeon, when you defeat: {x}. The chance is {p}% per win.", mItNatal:"It only shows up around Christmas.", mItConta:"🎁 Boss items: {n} of {t}", mItFim:"🎁 Sent to your wardrobe: <b>{x}</b>" });
const premioPct = () => String(PREMIO_CHANCE * 100), premioConta = () => { const L = Object.keys(V6.TROF || {}); return L.length ? tr("mItConta", { n:L.filter(id => V6.tem(id)).length, t:L.length }) : ""; };
// sorteia o item do chefão que eu ajudei a vencer. Devolve o que escrever embaixo do "CHEFÃO DERROTADO!" ("" = já tenho ou ele não tem item)
function premioSorteia(m){
  try {
    const it = V6.trofeuDe(m.bx); if (!it || V6.tem(it.id)) return "";
    if (Math.random() >= PREMIO_CHANCE) return tr("mItNao");
    V6.ganhaTrofeu(it.id); RACE.it = { a:m.a, i:it.id }; if (ON.solo) (ON.itens = ON.itens || []).push(it.id); setTimeout(() => premioMostra(it.id), REDUZ ? 0 : 700); return `<b>${tr("mItCaiu")}</b>`;
  } catch (e) { console.error("[item do chefão]", e); return ""; }
}
// o item caindo no meio da tela, com o botão de vestir. Não trava nada: some sozinho, com um toque, ou quando a próxima luta começa
let premioTO = 0;
function premioMostra(id){
  const e = $("mPremio"), T = V6.TROF[id], pet = T && T.g === "mascote"; if (!e || !T || !RACE) return;
  const c = V6.trofeuSo(id, 4), b = document.createElement("button"); c.setAttribute("aria-hidden", "true"); b.type = "button"; b.className = "btn lava"; b.textContent = tr(pet ? "mItLevar" : "mItVestir");
  e.innerHTML = `<div class="mpC" role="status"><div class="mpI"></div><p class="mpD">${tr(pet ? "mItMasc" : "mItGanhou")}</p><h3>${esc(V6.nomeItem(id))}</h3><p class="mpT">${tr("mItGuardado")}</p><small>${tr("mChefe_" + T.de)} · ${tr("mItRaro", { p:premioPct() })}</small></div>`;
  e.querySelector(".mpI").appendChild(c); e.querySelector(".mpT").after(b);
  b.onclick = v => { v.stopPropagation(); V6.vesteTrofeu(id); if (RACE) { RACE.ap = masmAp(); corridaPublica(); } b.remove(); e.querySelector(".mpT").textContent = tr(pet ? "mItLevado" : "mItVestido"); const d = V6.bicho(undefined, W < 700 ? 6 : 7); e.querySelector(".mpI").replaceChildren(d); SOM.pousa(1); premioFecha(2600); };
  e.querySelector(".mpC").onclick = () => premioFecha(0);
  e.classList.remove("hide"); SOM.camada(); setTimeout(() => SOM.guizos(), 350); vib([30, 40, 30, 40, 120]); if (!REDUZ) burst("#ffd257", 40); premioFecha(PREMIO_MS);
}
function premioFecha(ms){ clearTimeout(premioTO); premioTO = setTimeout(() => show("mPremio", false), ms); }
// a cada mudança da sala: avisa quem ganhou, e tira o cartão da frente quando a próxima luta começa
function premioOlha(g, r){
  const m = g.m, pl = r.players || {}, lv = r.live || {}, vi = RACE.itVistos = RACE.itVistos || new Set(); if (m.f === "luta" && RACE.it && m.a > RACE.it.a && !$("mPremio").classList.contains("hide")) premioFecha(0);
  g.order.forEach(u => { if (u === ON.uid || !pl[u]) return; const c = oViva(lv, u, "c", g), x = c && c.it; if (!x || vi.has(u + x.a) || x.a < RACE.andar - 1 || !V6.TROF[x.i]) return; vi.add(u + x.a);
    MASM_CENA.chefeDiz(u, "🎁 " + tr("mItGanhou"), "#ffd257"); V6.toast(tr("mItOutro", { nome:pl[u].name, item:V6.nomeItem(x.i) })); });
}
(function(){
  const e = document.createElement("div"); e.id = "mPremio"; e.className = "hide"; document.body.appendChild(e);
  const st = document.createElement("style"); st.textContent = `
  #mPremio { position:fixed; inset:0; z-index:12; display:grid; place-items:center; pointer-events:none; padding:16px; box-sizing:border-box; } #mPremio.hide { display:none; }
  #mPremio .mpC { pointer-events:auto; position:relative; width:min(330px, 100%); box-sizing:border-box; padding:18px 18px 16px; text-align:center; background:#1a120cf5; border:3px solid var(--gold, #ffd257); box-shadow:0 0 0 3px #120c08, 0 0 46px #ffb02e66, 0 10px 0 #0008; animation:mpEntra .45s cubic-bezier(.2, 1.5, .5, 1) both; }
  #mPremio .mpI { position:relative; height:176px; display:grid; place-items:center; overflow:hidden; margin:-4px 0 6px; } #mPremio .mpI::before { content:""; position:absolute; left:50%; top:50%; width:340px; height:340px; margin:-170px; background:repeating-conic-gradient(#ffd25740 0 12deg, #0000 12deg 30deg); -webkit-mask:radial-gradient(circle, #000 18%, #0000 62%); mask:radial-gradient(circle, #000 18%, #0000 62%); animation:mpGira 14s linear infinite; }
  #mPremio canvas { position:relative; max-width:100%; max-height:100%; object-fit:contain; image-rendering:pixelated; animation:mpCai .8s .15s cubic-bezier(.3, 1.4, .6, 1) both; }
  #mPremio .mpD { margin:0; font-family:var(--display); font-size:13px; letter-spacing:3px; color:var(--amber, #f2a93b); } #mPremio h3 { margin:6px 0 8px; font-family:var(--display); font-size:clamp(17px, 5vw, 21px); line-height:1.25; letter-spacing:1px; color:var(--gold, #ffd257); text-wrap:balance; }
  #mPremio .mpT { margin:0 0 12px; font-family:var(--ui); font-size:15px; color:var(--cream); } #mPremio .btn { margin:0 auto 12px; } #mPremio small { display:block; font-family:var(--ui); font-size:13px; color:var(--muted, #a8927a); }
  @keyframes mpEntra { from { transform:scale(.7); opacity:0; } } @keyframes mpCai { from { transform:translateY(-150px) rotate(-18deg); opacity:0; } } @keyframes mpGira { to { transform:rotate(1turn); } }
  @media (max-height:560px) { #mPremio .mpI { height:110px; } }
  @media (prefers-reduced-motion: reduce) { #mPremio .mpC, #mPremio canvas, #mPremio .mpI::before { animation:none; } }`;
  document.head.appendChild(st);
})();
