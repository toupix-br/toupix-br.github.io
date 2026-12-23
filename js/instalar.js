/* ================= 22/12 (pedido do quito): instalar o Toupix no celular =================
   O jogo continua sendo o site: o manifest.webmanifest e os ícones de img/icone/ deixam ele ir pra tela de início e abrir sem a barra do navegador.
   Não tem service worker de propósito: nada fica guardado à força, então toda atualização do site chega sozinha em quem instalou.
   Aqui fica só o que aparece no jogo:
   - botão "INSTALAR NO CELULAR" no menu ☰ (só em celular e tablet, e só se ainda não estiver aberto como app);
   - painel com o passo a passo de cada aparelho (no Android, quando o navegador deixa, um botão que instala na hora);
   - faixa na tela inicial, depois da primeira cavada. Fechou ou abriu o passo a passo: não aparece mais.
   No iPhone o app da tela de início NÃO enxerga o que foi salvo no Safari, e começa do zero. Por isso o painel dá o
   código do jogador antes, e o app, na primeira vez, pergunta se a pessoa quer trazer o progresso.
   Pra desligar tudo: INSTALAR_LIGADO = false. Visual em css/instalar.css. */
var INSTALAR_LIGADO = true;
(function () {
  if (!INSTALAR_LIGADO) return;
  const ua = navigator.userAgent || "";
  const iphone = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  const comoApp = navigator.standalone === true || ["standalone", "fullscreen", "minimal-ui"].some(m => matchMedia(`(display-mode: ${m})`).matches);
  // navegador de dentro de outro app (Instagram, Facebook, TikTok...): dali não dá pra instalar
  const dentroDeApp = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Snapchat|Line\//.test(ua) || (android && /; wv\)/.test(ua)) || (iphone && !/Safari\//.test(ua));
  if (!iphone && !android) return;

  Object.assign(STR.pt, { instB:"📲 INSTALAR NO CELULAR", instT:"TOUPIX NA TELA DO CELULAR",
    instIntro:"Fica junto dos seus apps e abre sem a barra do navegador. É grátis e não precisa de loja.",
    instFaixa:"Quer o Toupix na tela do celular?", instComo:"COMO?", instFecha:"Fechar",
    instI1:"Toque em <b>Compartilhar</b> {ic}<small>Não achou? Toque antes nos três pontinhos ••• do lado do endereço.</small>",
    instI2:"Role a lista e toque em <b>Adicionar à Tela de Início</b> {mais}",
    instI3:"Toque em <b>Adicionar</b>. Pronto!",
    instProg:"<b>Quer levar suas moedas?</b> No iPhone o app começa do zero. Copie seu código agora e, no app, cole em ☰ > MEU PROGRESSO.",
    instA1:"Toque nos <b>três pontinhos</b> ⋮ do navegador", instA2:"Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>", instA3:"Confirme em <b>Instalar</b>. Pronto!",
    instJa:"INSTALAR AGORA",
    instFora:"Você abriu o jogo dentro de outro app, e dali não dá pra instalar. Copie o link e abra no <b>{nav}</b>.", instLink:"COPIAR LINK", instCopiado:"COPIADO ✓",
    instVolta:"Já jogava no navegador? Traga suas moedas.", instTrazer:"TRAZER" });
  Object.assign(STR.en, { instB:"📲 INSTALL ON PHONE", instT:"TOUPIX ON YOUR HOME SCREEN",
    instIntro:"It sits next to your apps and opens without the browser bar. Free, no app store needed.",
    instFaixa:"Want Toupix on your home screen?", instComo:"HOW?", instFecha:"Close",
    instI1:"Tap <b>Share</b> {ic}<small>Can't find it? First tap the three dots ••• next to the address.</small>",
    instI2:"Scroll the list and tap <b>Add to Home Screen</b> {mais}",
    instI3:"Tap <b>Add</b>. Done!",
    instProg:"<b>Want to keep your coins?</b> On iPhone the app starts from zero. Copy your code now and, in the app, paste it in ☰ > MY PROGRESS.",
    instA1:"Tap the browser's <b>three dots</b> ⋮", instA2:"Tap <b>Install app</b> or <b>Add to Home screen</b>", instA3:"Confirm with <b>Install</b>. Done!",
    instJa:"INSTALL NOW",
    instFora:"You opened the game inside another app, and it can't be installed from there. Copy the link and open it in <b>{nav}</b>.", instLink:"COPY LINK", instCopiado:"COPIED ✓",
    instVolta:"Played in the browser before? Bring your coins.", instTrazer:"BRING" });

  const le = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const marca = k => { try { localStorage.setItem(k, "1"); } catch (e) {} };
  const som = () => { try { SOM.init(); SOM.clique(); } catch (e) {} };
  const ICONE = "img/icone/toupix-192.png", SITE = "https://toupix-br.github.io/";
  const SVG_COMP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
  const SVG_MAIS = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';

  /* ---------- faixa da tela inicial ---------- */
  function faixa(texto, botao, chave, aoTocar) {
    const f = document.createElement("div"); f.id = "instFaixa"; f.setAttribute("role", "status");
    f.innerHTML = `<img src="${ICONE}" alt=""><span data-t="${texto}">${tr(texto)}</span><button type="button" class="btn lava" data-t="${botao}">${tr(botao)}</button><button type="button" class="btn ghost instX">✕</button>`;
    const [vai, x] = f.querySelectorAll("button"); x.setAttribute("aria-label", tr("instFecha"));
    vai.onclick = () => { som(); marca(chave); f.remove(); aoTocar(); };
    x.onclick = () => { som(); marca(chave); f.remove(); };
    document.body.appendChild(f);
  }
  const semFaixa = () => { const f = document.getElementById("instFaixa"); if (f) f.remove(); };

  /* ---------- já está aberto como app ---------- */
  if (comoApp) {
    if (iphone && !EST.jogos && !le("digInstTraz")) faixa("instVolta", "instTrazer", "digInstTraz", () => { $("bNuvem").click(); $("nIn").focus(); });
    return;
  }

  /* ---------- painel com o passo a passo ---------- */
  let convite = null;   // Android: o navegador avisa quando deixa instalar por um botão nosso
  const p = document.createElement("div"); p.id = "instP"; p.className = "panel hide"; p.setAttribute("role", "dialog"); p.setAttribute("aria-labelledby", "instT");
  document.body.appendChild(p);
  const passos = l => `<ol>${l.map((t, i) => `<li><i>${i + 1}</i><div>${t}</div></li>`).join("")}</ol>`;
  const codigo = () => { const c = le("digCodigo"); return c && window.NUVEM ? NUVEM.mostra(c) : ""; };
  async function copia(txt, botao, alvo) {
    try { await navigator.clipboard.writeText(txt); botao.textContent = tr("instCopiado"); }
    catch (e) { if (alvo) { const r = document.createRange(); r.selectNodeContents(alvo); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } }   // não deixou copiar: deixa selecionado
  }
  function monta() {
    let h = `<div class="instTopo"><img src="${ICONE}" alt=""><h2 id="instT">${tr("instT")}</h2></div><p>${tr("instIntro")}</p>`;
    const cod = iphone && EST.jogos ? codigo() : "";
    if (dentroDeApp) h += `<p>${tr("instFora", { nav:iphone ? "Safari" : "Chrome" })}</p><p class="instCod" id="instLk">${SITE}</p><button type="button" class="btn lava instJa" id="instCpL">${tr("instLink")}</button>`;
    else if (iphone) h += passos([tr("instI1", { ic:SVG_COMP }), tr("instI2", { mais:SVG_MAIS }), tr("instI3")]);
    else if (convite) h += `<button type="button" class="btn lava instJa" id="instVai">${tr("instJa")}</button>`;
    else h += passos([tr("instA1"), tr("instA2"), tr("instA3")]);
    if (cod && !dentroDeApp) h += `<div class="instProg"><p>${tr("instProg")}</p><p class="instCod" id="instCod">${cod}</p><button type="button" class="btn" id="instCpC">${tr("nCopia")}</button></div>`;
    h += `<div class="row"><button type="button" class="btn ghost" id="instX">${tr("back2")}</button></div>`;
    p.innerHTML = h;
    $("instX").onclick = () => { som(); show("instP", false); };
    if ($("instCpL")) $("instCpL").onclick = () => copia(SITE, $("instCpL"), $("instLk"));
    if ($("instCpC")) $("instCpC").onclick = () => { NUVEM.sobe(true); copia(cod, $("instCpC"), $("instCod")); };   // manda o progresso pra nuvem antes de a pessoa trocar pro app
    if ($("instVai")) $("instVai").onclick = async () => { const c = convite; convite = null; show("instP", false); try { await c.prompt(); } catch (e) {} };
  }
  function abre() { escondePaineis(); marca("digInstViu"); semFaixa(); monta(); show("instP", true); p.scrollTop = 0; $("instX").focus({ preventScroll:true }); }
  addEventListener("keydown", e => { if (e.key === "Escape") show("instP", false); });
  $("bMenu").addEventListener("click", () => show("instP", false));

  /* ---------- botão no menu ☰ ---------- */
  const b = document.createElement("button"); b.type = "button"; b.id = "instB"; b.className = "btn"; b.dataset.t = "instB"; b.textContent = tr("instB");
  b.onclick = abre;
  $("bStats").before(b);

  addEventListener("beforeinstallprompt", e => { e.preventDefault(); convite = e; if (!p.classList.contains("hide")) monta(); });
  addEventListener("appinstalled", () => { marca("digInstViu"); convite = null; semFaixa(); show("instP", false); b.remove(); });

  /* ---------- faixa: só pra quem já cavou pelo menos uma vez ---------- */
  function convida() { if (EST.jogos && !le("digInstViu") && !document.getElementById("instFaixa")) faixa("instFaixa", "instComo", "digInstViu", abre); }
  convida();
  new MutationObserver(() => { if (!$("title").classList.contains("hide")) convida(); }).observe($("title"), { attributes:true, attributeFilter:["class"] });
})();
