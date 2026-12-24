/* 22/12 (pedido do quito): TELA DE RESULTADO DA CAVADA DO DIA com o que os outros responderam.
   - A sua posição hoje ("4º de 23"), com os pontos que já iam pro Firebase em dia/<n> (quem busca é o fim-da-cavada.js, que avisa pelo evento "diapontos").
   - AS MAIS RARAS DE HOJE: as 3 respostas mais raras que alguém deu (no máximo 1 por pergunta).
   - Em cada pergunta: quantos deram a mesma resposta que você e, tocando, as mais comuns e a mais rara.
   Só aparece no fim da cavada, então ninguém vê resposta antes de jogar.
   Firebase: usa o lugar da Cavada Lado a Lado, lado/<dia>-<idioma>-<código das perguntas>/<aparelho> (mesmas regras do database.rules.json).
   O nome vai sempre como "Toupeira": ninguém fica sabendo quem respondeu o quê.
   Qualquer aparelho pode escrever lá, então só mostramos resposta que o próprio jogo reconhece (o texto e a raridade saem da NOSSA lista).
   Sem internet, ou com as regras ainda não publicadas, cada pergunta mostra respostas mais fundas que existiam. */
(function(){
  Object.assign(STR.pt, { frPos:"<b>{p}<i>º</i></b> de {n} hoje", frMais:"mais pontos que {x}% de quem já cavou", frTopo:"ninguém fez mais pontos que você", frPrimeiro:"Você é o primeiro a cavar hoje!", frVolta:"Volte mais tarde pra ver a sua posição.",
    frRaras:"AS MAIS RARAS DE HOJE", frVoce:"você!", frSo1:"só 1 pessoa", frNp:"{n} pessoas", frSoVoce:"só você deu essa", frMesma:"{k} de {n} deram a mesma", frErr:"{k} de {n} não conseguiram", frErr1:"só você não conseguiu",
    frVer:"o que os outros responderam", frComuns:"MAIS DADAS", frRara:"MAIS RARA", frFundo:"dava pra cavar mais fundo", frMax:"você achou a mais funda que tem!", frShare:"🏆 {p}º de {n} hoje", frImg:"{p}º de {n} hoje" });
  Object.assign(STR.en, { frPos:"<b>#{p}</b> of {n} today", frMais:"more points than {x}% of today's diggers", frTopo:"nobody scored more than you", frPrimeiro:"You're the first to dig today!", frVolta:"Come back later to see where you rank.",
    frRaras:"TODAY'S RAREST", frVoce:"you!", frSo1:"only 1 person", frNp:"{n} people", frSoVoce:"only you said this", frMesma:"{k} of {n} said the same", frErr:"{k} of {n} missed it", frErr1:"only you missed it",
    frVer:"what others answered", frComuns:"MOST COMMON", frRara:"RAREST", frFundo:"you could have dug deeper", frMax:"you found the deepest one!", frShare:"🏆 #{p} of {n} today", frImg:"#{p} of {n} today" });

  const K_ID = "digLadoId", MIN_POS = 3;   // com menos de 3 jogadores a posição não vai pro compartilhar
  const html = s => esc(String(s));
  let OUTROS = null, PONTOS = null, buscando = false;   // OUTROS: registros dos outros jogadores de hoje (null = não deu pra buscar)
  const ehDia = () => !free && !comp && !race && !!DAY && !document.body.classList.contains("lado");

  /* ---------- Firebase: manda as suas respostas (1 vez por dia) e busca as dos outros ---------- */
  function meuId(){ let v = ler(K_ID, ""); if (!/^[a-z0-9]{10}$/.test(v)) { const A = "abcdefghijkmnpqrstuvwxyz23456789"; v = Array.from({ length:10 }, () => A[Math.random()*A.length | 0]).join(""); grava(K_ID, v); } return v; }
  function chave(){ if (!DAY.resp) { DAY.resp = `${DIA_N}-${CFG.lang}-${fnv(DAY.ids.join(",")).toString(36).slice(0, 6)}`; grava(KEY.dia, DAY); } return DAY.resp; }
  const esperaFB = () => new Promise(ok => { let n = 0; const t = () => window.FB ? ok(window.FB) : (++n > 50 ? ok(null) : setTimeout(t, 200)); t(); });
  async function busca(){
    if (buscando) return; buscando = true;
    try { const FB = await esperaFB(); if (!FB) return; await FB.login();
      const eu = meuId(), onde = "lado/" + chave();
      if (!DAY.envResp) {
        await FB.set(FB.ref(`${onde}/${eu}`), { n:"Toupeira", r:log.map(l => l ? String(l.t) : "x").join(""), a:log.map(l => l ? String(l.n || "").replace(/\|/g, "/").slice(0, 40) : "").join("|").slice(0, 400), p:score, f:true, t:FB.now() });
        DAY.envResp = 1; grava(KEY.dia, DAY); }
      const s = await FB.get(FB.ref(onde)), v = s.exists() ? s.val() : {}; delete v[eu];
      OUTROS = Object.values(v).filter(o => o && typeof o.r === "string" && o.f);
    } catch (e) { console.warn("[fim] respostas dos outros", e && (e.code || e.message)); }
    finally { buscando = false; }
    if (mode === "end" && ehDia()) pinta();
  }

  /* ---------- contas ---------- */
  // a resposta que veio do banco só vale se estiver na nossa lista (ou for palavra rara de verdade)
  function reconhece(Q, txt){ const k = normKey(txt); if (!k) return null; return Q.lista.find(a => a.chaves.includes(k)) || raraOk(txt, Q); }
  // por pergunta: { n: quantos jogaram (com você), erros, minha: chave da sua, grupos: [{ nome, t, k, eu }] }
  function conta(i){
    const Q = QS[i], G = new Map(); let erros = 0, n = 1;
    const soma = (ch, nome, t, eu) => { const g = G.get(ch) || { nome, t, k:0, eu:false }; g.k++; if (eu) { g.eu = true; g.nome = nome; g.t = t; } G.set(ch, g); };
    (OUTROS || []).forEach(o => { const c = o.r[i]; if (c == null) return; n++; if (c === "x") { erros++; return; }
      const a = reconhece(Q, String(o.a || "").split("|")[i] || ""); if (a) soma(a.chaves[0], aTxt(a), a.tier, false); });
    const l = log[i]; if (l) { const a = reconhece(Q, l.n); soma(a ? a.chaves[0] : l.k, (CFG.lang === "en" && l.ne) || l.n, l.t, true); } else erros++;
    return { Q, i, n, erros, grupos:[...G.values()] };
  }
  const maisRara = (a, b) => b.t - a.t || a.k - b.k || b.eu - a.eu, maisDada = (a, b) => b.k - a.k || a.t - b.t;
  const nomeTier = t => { const T = TIERS[t], rb = T.col === "rainbow"; return `<b class="${rb ? "rainbow" : ""}"${rb ? "" : ` style="color:${T.col}"`}>${L10("tiers")[t]}</b>`; };
  const quantos = g => g.eu && g.k === 1 ? tr("frVoce") : g.k === 1 ? tr("frSo1") : tr("frNp", { n:g.k });

  /* ---------- desenho ---------- */
  function caixa(id, depois){ let d = $(id); if (!d) { d = document.createElement("div"); d.id = id; $(depois).after(d); } return d; }
  function posicao(){
    const d = caixa("frPos", "eRank"); d.hidden = !PONTOS; if (!PONTOS) return;
    const n = PONTOS.length, p = 1 + PONTOS.filter(v => v > score).length, x = Math.round(PONTOS.filter(v => v < score).length / n * 100);
    V6.posDia = n >= MIN_POS ? { p, n } : null;
    d.innerHTML = n < 2 ? `<span>${tr("frPrimeiro")}</span><small>${tr("frVolta")}</small>` : `<span>🏆 ${tr("frPos", { p, n })}</span><small>${p === 1 ? tr("frTopo") : x > 0 ? tr("frMais", { x }) : tr("frVolta")}</small>`;
  }
  function raras(C){
    const d = caixa("frRaras", "v6ganho"), T = C.flatMap(c => c.grupos.map(g => ({ ...g, c }))).filter(g => g.t >= 2).sort(maisRara).filter((g, i, l) => l.findIndex(x => x.c === g.c) === i).slice(0, 3);   // 1 por pergunta, pra não vir tudo da mesma
    d.hidden = !(OUTROS && OUTROS.length) || !T.length; if (d.hidden) return;
    d.innerHTML = `<h3>💎 ${tr("frRaras")}</h3><ol>` + T.map(g => `<li${g.eu ? ' class="eu"' : ""}><span>${html(g.nome)}<small>${html(qTxt(g.c.Q))}</small></span><span class="frD">${nomeTier(g.t)}<small>${quantos(g)}</small></span></li>`).join("") + "</ol>";
  }
  function linha(g, n){ return `<div class="frL${g.eu ? " eu" : ""}"><i style="width:${Math.max(3, Math.round(g.k / n * 100))}%"></i><span>${html(g.nome)}</span><em>${Math.round(g.k / n * 100)}%</em></div>`; }
  function pergunta(li, c){
    li.querySelectorAll(".frN, details").forEach(e => e.remove());
    const tem = OUTROS && c.n > 1, minha = c.grupos.find(g => g.eu), D = document.createElement("details");
    if (tem) { const s = document.createElement("small"); s.className = "frN" + (minha && minha.k === 1 ? " unica" : "");
      s.textContent = minha ? (minha.k === 1 ? "★ " + tr("frSoVoce") : tr("frMesma", { k:minha.k, n:c.n })) : c.erros > 1 ? tr("frErr", { k:c.erros, n:c.n }) : tr("frErr1"); li.querySelector("span").appendChild(s); }
    const outras = c.grupos.filter(g => !g.eu);
    if (tem && outras.length) {
      const top = [...c.grupos].sort(maisDada).slice(0, 3), r = [...c.grupos].sort(maisRara)[0];
      D.innerHTML = `<summary>${tr("frVer")}</summary><div class="frT">${tr("frComuns")}</div>${top.map(g => linha(g, c.n)).join("")}`
        + (r && !top.includes(r) ? `<div class="frT">${tr("frRara")}</div><div class="frR"><span>${html(r.nome)}</span>${nomeTier(r.t)}<small>${quantos(r)}</small></div>` : "");
    } else {   // sem os outros: respostas mais fundas que existiam (as mesmas toda vez que abrir)
      const t0 = log[c.i] ? log[c.i].t : -1, sai = rng(hoje*7 + c.i), ops = [];
      for (let t = 5; t > t0 && ops.length < 3; t--) { const l = c.Q.lista.filter(a => a.tier === t); if (l.length) ops.push(l[Math.floor(sai()*l.length)]); }
      if (!ops.length) return;
      D.innerHTML = `<summary>${tr("frFundo")}</summary>` + ops.map(a => `<div class="frR"><span>${html(aTxt(a))}</span>${nomeTier(a.tier)}</div>`).join(""); }
    li.appendChild(D);
  }
  function pinta(){
    const abertas = [...$("eLog").children].map(li => !!li.querySelector("details[open]"));
    const C = QS.map((_, i) => conta(i)); posicao(); raras(C);
    [...$("eLog").children].forEach((li, i) => { if (!C[i]) return; pergunta(li, C[i]); const d = li.querySelector("details"); if (d && abertas[i]) d.open = true; });
  }

  addEventListener("diapontos", e => { if (!Array.isArray(e.detail) || !ehDia() || mode !== "end") return; PONTOS = e.detail; posicao(); if (V6.posDia) V6.refazImagem(); });
  const endGame0 = endGame;
  endGame = function(){ endGame0.apply(this, arguments);
    try { const d = ehDia(); document.body.classList.toggle("fimDia", d); if (d) { pinta(); if (!OUTROS) busca(); } } catch (e) { console.error("[fim] respostas", e); } };
  const texto0 = textoShare;   // o texto de compartilhar ganha a posição, antes do link
  textoShare = function(){ const t = texto0.apply(this, arguments); if (!V6.posDia || !ehDia()) return t; const l = t.split("\n"); l.splice(-1, 0, tr("frShare", V6.posDia)); return l.join("\n"); };
})();
