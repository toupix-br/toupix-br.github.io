/* ================= 29/11: código de jogador (progresso na nuvem, sem e-mail) =================
   Cada jogador ganha um código secreto (ex. TOUPA-7K3M-QX9P). O progresso que está no navegador
   vai pro Firebase em salvos/<código>. Em outro celular/link, a pessoa cola o código e os dois progressos se juntam. */
(function(){
  const NV_K = ["digEst3","digCol4","digDia4","digAprend4","digV6","digV9","digV10","digMissao","digCfg2","digViuComo","digNajaVistas"];
  const NV_ABC = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";            // sem 0/O, 1/I/L: não confunde ao digitar
  const NV_COD = "digCodigo", NV_RELOAD = "digNvReload";
  let nvUltimo = "", nvHora = 0, nvEstado = "";                // nvEstado: "" | "ok" | "erro" | "sobe"

  Object.assign(STR.en, { mNuvem:"☁️ MY PROGRESS", nuvemT:"☁️ MY PROGRESS",
    nuvemHelp:"Your secret code. Keep it: with it your progress comes back on any phone or link.",
    nCopia:"📋 COPY CODE", nCopiado:"Code copied.", nOutro:"Played somewhere else? Paste your code:", nCarrega:"LOAD",
    nOk:"✓ saved in the cloud at {h}", nSobe:"saving…", nErro:"no connection, trying again soon", nEspera:"connecting…",
    nInvalido:"That code doesn't look right. It has 8 letters/numbers after TOUPA.", nNaoAchei:"Code not found.",
    nMesmo:"That's already your code.", nJuntou:"✓ Progress loaded and merged. Reopening…" });
  Object.assign(STR.pt, { mNuvem:"☁️ MEU PROGRESSO", nuvemT:"☁️ MEU PROGRESSO",
    nuvemHelp:"Seu código secreto. Guarde: com ele seu progresso volta em qualquer celular ou link.",
    nCopia:"📋 COPIAR CÓDIGO", nCopiado:"Código copiado.", nOutro:"Já jogou em outro lugar? Cole seu código:", nCarrega:"CARREGAR",
    nOk:"✓ salvo na nuvem às {h}", nSobe:"salvando…", nErro:"sem conexão, tento de novo daqui a pouco", nEspera:"conectando…",
    nInvalido:"Esse código não parece certo. São 8 letras/números depois de TOUPA.", nNaoAchei:"Código não encontrado.",
    nMesmo:"Esse já é o seu código.", nJuntou:"✓ Progresso carregado e juntado. Reabrindo…" });

  const J = s => { try { return JSON.parse(s); } catch (e) { return null; } };
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const mostra = c => c ? "TOUPA-" + c.slice(0, 4) + "-" + c.slice(4) : "…";
  function limpa(txt){ let t = String(txt || "").toUpperCase().replace(/[^0-9A-Z]/g, ""); if (t.startsWith("TOUPA")) t = t.slice(5);
    return t.length === 8 && [...t].every(ch => NV_ABC.includes(ch)) ? t : null; }
  function sorteia(){ const a = new Uint32Array(8); crypto.getRandomValues(a); return [...a].map(n => NV_ABC[n % NV_ABC.length]).join(""); }
  function leLocal(){ const o = {}; NV_K.forEach(k => { const v = lsGet(k); if (v != null) o[k] = v; }); return o; }

  // junta dois valores: números = o maior; listas = soma sem repetir; objetos = campo a campo; texto = fica o deste celular
  function junta(a, b){
    if (a == null) return b; if (b == null) return a;
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (typeof a === "boolean" || typeof b === "boolean") return !!a || !!b;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length === b.length && a.length <= 10 && a.concat(b).every(x => typeof x === "number")) return a.map((x, i) => Math.max(x, b[i]));   // ex.: contagem por raridade
      const vistos = new Set(a.map(x => JSON.stringify(x))); return a.concat(b.filter(x => !vistos.has(JSON.stringify(x)))); }
    if (typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
      const o = { ...b }; Object.keys(a).forEach(k => { o[k] = junta(a[k], b[k]); }); return o; }
    return a;
  }
  // junta o progresso todo (a = deste celular, b = da nuvem). Devolve textos prontos pro localStorage.
  function juntaTudo(loc, rem){
    const out = { ...loc };
    NV_K.forEach(k => {
      if (rem[k] == null) return; if (loc[k] == null) { out[k] = rem[k]; return; }
      const a = J(loc[k]), b = J(rem[k]); if (a == null || b == null) return; let m;
      if (EM_METROS[k]) { converteMetros(k, a); converteMetros(k, b); }                        // 22/12: os dois lados na mesma medida antes de ficar com o maior
      if (k === "digV9" || k === "digCfg2" || k === "digViuComo") return;                       // gosto pessoal: fica o deste celular
      if (k === "digDia4") { m = (b.dia > a.dia || (b.dia === a.dia && (b.done && !a.done || (b.log || []).length > (a.log || []).length))) ? b : a; }
      else if (k === "digV10") { m = a.dia === b.dia ? { dia:a.dia, pagas:[...new Set([...(a.pagas || []), ...(b.pagas || [])])].slice(0, 400), soma:Math.max(a.soma || 0, b.soma || 0) }
                                                       : { ...(b.dia > a.dia ? b : a), soma:Math.max(a.soma || 0, b.soma || 0) }; }
      else if (k === "digMissao") { const maior = c => a[c].map((x, i) => Math.max(x, b[c][i] || 0)); m = a.dia === b.dia ? { dia:a.dia, p:maior("p"), ok:maior("ok") } : b.dia > a.dia ? b : a; }   // 23/12: missões do dia
      else if (k === "digEst3") { m = junta(a, b); const novo = (+b.ultimo || 0) > (+a.ultimo || 0) ? b : a; m.seq = novo.seq || 0; m.ultimo = novo.ultimo ?? null; }
      else if (k === "digNajaVistas") { m = junta(a, b).slice(-900); }
      else if (k === "digAprend4") { m = junta(a, b); Object.keys(m).forEach(id => { if (Array.isArray(m[id])) m[id] = m[id].slice(0, 300); }); }
      else m = junta(a, b);
      if (k === "digV6" && m && typeof m.ganhou === "number") m.sg = m.ganhou === b.ganhou ? b.sg : a.sg;   // 14/12: o selo das moedas vai junto com o "ganhou" que ficou
      out[k] = JSON.stringify(m);
    });
    return out;
  }
  const diferente = (x, y) => NV_K.some(k => (x[k] ?? null) !== (y[k] ?? null));
  function grava(m){ NV_K.forEach(k => { if (m[k] != null) lsSet(k, m[k]); }); }
  function recarrega(){ try { sessionStorage.setItem(NV_RELOAD, String(Date.now())); } catch (e) {} location.reload(); }
  const podeRecarregar = () => { try { return Date.now() - (+sessionStorage.getItem(NV_RELOAD) || 0) > 15000; } catch (e) { return false; } };
  const jogando = () => typeof started !== "undefined" && started;

  const esperaFB = () => new Promise(ok => { const t = () => window.FB ? ok(window.FB) : setTimeout(t, 200); t(); });
  async function leNuvem(cod){ const FB = await esperaFB(); await FB.login(); const r = await FB.get(FB.ref("salvos/" + cod)); return r.exists() ? (J(r.val().d) || {}) : null; }
  async function sobe(forca){
    const cod = lsGet(NV_COD); if (!cod) return; const loc = leLocal(), s = JSON.stringify(loc); if (!forca && s === nvUltimo) return;
    nvEstado = "sobe"; status();
    const FB = await esperaFB(); const rem = await leNuvem(cod); const m = rem ? juntaTudo(loc, rem) : loc;   // nunca apaga o que outro celular já subiu
    await FB.set(FB.ref("salvos/" + cod), { d:JSON.stringify(m), t:FB.now() });
    nvUltimo = s; nvHora = Date.now(); nvEstado = "ok"; status();
  }
  const sobeSeguro = forca => sobe(forca).catch(e => { nvEstado = "erro"; status(); console.warn("[nuvem]", e && e.message || e); });

  async function inicia(){
    let cod = lsGet(NV_COD);
    if (!limpa(cod)) { cod = sorteia();
      try { const FB = await esperaFB(); await FB.login(); for (let i = 0; i < 3 && (await FB.get(FB.ref("salvos/" + cod))).exists(); i++) cod = sorteia(); }   // praticamente impossível repetir, mas confere
      catch (e) {}                                                                           // sem internet: o código vale do mesmo jeito, sobe depois
      lsSet(NV_COD, cod); status(); return sobe(true); }
    const rem = await leNuvem(cod);
    if (rem) { const loc = leLocal(), m = juntaTudo(loc, rem);
      if (diferente(loc, m) && !jogando() && podeRecarregar()) { grava(m); return recarrega(); } }   // tinha coisa nova na nuvem: aplica e reabre
    return sobe(true);
  }

  function status(){
    const el = document.getElementById("nStatus"); if (!el) return;
    document.getElementById("nCod").textContent = mostra(lsGet(NV_COD));
    const h = nvHora ? new Date(nvHora).toLocaleTimeString(CFG.lang === "pt" ? "pt-BR" : "en", { hour:"2-digit", minute:"2-digit" }) : "";
    el.textContent = nvEstado === "ok" ? tr("nOk", { h }) : nvEstado === "erro" ? tr("nErro") : nvEstado === "sobe" ? tr("nSobe") : tr("nEspera");
    el.className = "help " + (nvEstado === "ok" ? "ok" : nvEstado === "erro" ? "erro" : "");
  }
  const aviso = (txt, cls) => { const el = document.getElementById("nStatus"); el.textContent = txt; el.className = "help " + (cls || ""); };

  $("bNuvem").onclick = () => { const abrir = $("nuvemP").classList.contains("hide"); escondePaineis(); show("nuvemP", abrir); if (abrir) { status(); sobeSeguro(); } };
  $("nClose").onclick = () => show("nuvemP", false);
  $("nCopia").onclick = async () => { const t = mostra(lsGet(NV_COD));
    try { await navigator.clipboard.writeText(t); aviso(tr("nCopiado"), "ok"); }
    catch (e) { const r = document.createRange(); r.selectNodeContents($("nCod")); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); } };
  $("nCarrega").onclick = async () => {
    const cod = limpa($("nIn").value); if (!cod) return aviso(tr("nInvalido"), "erro");
    if (cod === lsGet(NV_COD)) return aviso(tr("nMesmo"), "ok");
    aviso(tr("nEspera"));
    try { const rem = await leNuvem(cod); if (!rem) return aviso(tr("nNaoAchei"), "erro");
      const m = juntaTudo(leLocal(), rem); grava(m); lsSet(NV_COD, cod);
      const FB = await esperaFB(); await FB.set(FB.ref("salvos/" + cod), { d:JSON.stringify(m), t:FB.now() });
      aviso(tr("nJuntou"), "ok"); setTimeout(recarrega, 900); }
    catch (e) { aviso(tr("nErro"), "erro"); console.warn("[nuvem]", e && e.message || e); } };
  $("nIn").addEventListener("keydown", e => { if (e.key === "Enter") $("nCarrega").click(); });

  traduz();
  setInterval(() => sobeSeguro(), 20000);                                                   // a cada 20 s, se mudou algo
  addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") sobeSeguro(); });
  window.NUVEM = { juntaTudo, limpa, sobe:sobeSeguro, mostra };                            // pra testes
  inicia().catch(e => { nvEstado = "erro"; status(); console.warn("[nuvem]", e && e.message || e); });
})();
