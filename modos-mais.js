/* 30/11b (pedido do Mateus): MASMORRA E NAJA MAIS CLARAS E MAIS VIVAS
   "aprimore o modo masmorra que não tenho ideia do que é" e "melhore o modo naja".
   Nada aqui muda regra, pontuação ou o que vai pro Firebase: é só apresentação, por cima do que o jogo já faz.

   MASMORRA
   - Placa em cada porta com o que ela vale: multiplicador, tempo e vidas em jogo (os números vêm do PORTAS do jogo: se mudarem lá, mudam aqui).
     (A cena nova do castelo não mostrava mais esses números; ninguém sabia o que cada porta valia.)
   - Cartão "como funciona" na entrada do castelo (nas 3 primeiras partidas de cada aparelho; depois, só um lembrete curto).
   - Aviso nos 5 segundos finais da porta: a tela pulsa vermelho e aparece quantas vidas estão em jogo.
   - Aviso "ÚLTIMOS 30 SEGUNDOS" da partida.
   - No ranking final: o seu resumo (portas abertas e o melhor achado).
   NAJA PARTY
   - Cada jogador aparece com o seu bicho (o seu é o seu bicho vestido; o dos outros é sorteado pelo código do jogador,
     igual ao do modo Velocidade: a mesma pessoa é sempre o mesmo bicho).
   - Quando a naja chega em você: carimbo "SUA VEZ!" e a barra de resposta pulsa dourado.
   - Quem está com a naja fica quicando no lugar.
   - Faixa "como funciona" embaixo da pergunta, no começo (nas 3 primeiras partidas; não cobre a roda).
   - 30/11c: a toca com mais vida: poeira dourada subindo, olhos piscando no escuro, luz em quem está com a naja e um clarão no bote.
     E o carimbo "SUA VEZ!" não fica mais por cima da faixa "como funciona" (a faixa some quando a vez é sua).
   GERAL
   - O tutorial de primeira visita não fica mais por cima da partida online (ele se fecha quando a partida começa).

   Como entra: as funções do jogo (oTela, oEntraNaToca, oEntraCena, oFimTela, oLimpaCena) são embrulhadas depois que a página carrega.
   Sem este arquivo o jogo funciona igual a antes. */
(function () {
  const BICHOS = ["toupeira", "toupmarrom", "tatu", "coelho", "raposa", "texugo", "pinguim", "capivara", "gato", "caramelo", "sapo", "coruja", "jabuti", "panda", "dino"];
  const CAPAS = ["capacete", "capAzul", "capRosa", "capVerde", "capRoxo", "capPreto"];
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const visual = u => { const h = hash(String(u)); return { bicho: BICHOS[h % BICHOS.length], chapeu: CAPAS[(h >>> 8) % CAPAS.length], rosto: (h >>> 16) % 10 < 7 ? "redondos" : "semRosto" }; };   // igual ao vel-cena.js
  const el = id => document.getElementById(id);
  const pt = () => { try { return CFG.lang !== "en"; } catch (e) { return true; } };
  const calmo = () => { try { return !!(window.V6 && V6.calmo()); } catch (e) { return false; } };
  const embrulha = (nome, f) => { const o = window[nome]; if (typeof o === "function") window[nome] = f(o); };
  const lerN = () => { try { return JSON.parse(localStorage.getItem("tpDicas") || "{}") || {}; } catch (e) { return {}; } };
  const gravaN = o => { try { localStorage.setItem("tpDicas", JSON.stringify(o)); } catch (e) {} };

  const TXT = {
    pt: { como: "COMO FUNCIONA", ok: "ENTENDI",
      masm: ["Cada andar tem <b>3 portas</b>. Escolha uma e responda a pergunta dela.", "Porta mais difícil vale mais: os pontos da resposta são multiplicados por <b>×1</b>, <b>×3</b> ou <b>×5</b>.", "<b>Errar não custa nada.</b> Se o tempo da porta acabar, você perde as vidas marcadas nela.", "Quem tiver mais pontos quando o relógio da partida zerar, vence."],
      masmCurto: "3 portas por andar · mais difícil = mais pontos (×1, ×3, ×5) · o tempo da porta acabar tira vida",
      najaCurto: "com a naja em você, responda certo pra passar · no bote, quem estiver com ela perde ❤ · o último vivo vence",
      vez: "SUA VEZ!", risco: n => `tempo acabando · −${n} ❤`, ultimos: "ÚLTIMOS 30 SEGUNDOS!", resumo: (a, n, m, t) => `Você: ${n} ${n === 1 ? "porta aberta" : "portas abertas"}${m ? ` · melhor achado: “${m}” (${t})` : ""}` },
    en: { como: "HOW IT WORKS", ok: "GOT IT",
      masm: ["Each floor has <b>3 doors</b>. Pick one and answer its question.", "Harder doors pay more: the answer's points are multiplied by <b>×1</b>, <b>×3</b> or <b>×5</b>.", "<b>Wrong guesses are free.</b> If the door's time runs out, you lose the lives shown on it.", "Most points when the match clock hits zero wins."],
      masmCurto: "3 doors per floor · harder = more points (×1, ×3, ×5) · running out of a door's time costs lives",
      najaCurto: "cobra on you? answer correctly to pass it · when it strikes, whoever holds it loses ❤ · last one alive wins",
      vez: "YOUR TURN!", risco: n => `time running out · −${n} ❤`, ultimos: "LAST 30 SECONDS!", resumo: (a, n, m, t) => `You: ${n} ${n === 1 ? "door opened" : "doors opened"}${m ? ` · best find: “${m}” (${t})` : ""}` }
  };
  const T = () => TXT[pt() ? "pt" : "en"];

  function estilo() {
    const st = document.createElement("style"); st.id = "mmCss";
    st.textContent = `
      #mmPlacas { position:fixed; inset:0; z-index:4; pointer-events:none; display:none; }
      body.masmorra.mmPortas #mmPlacas { display:block; }
      .mmPlaca { position:absolute; transform:translate(-50%, -50%); text-align:center; font-family:var(--display, monospace); color:#f5e9d6; background:#120c08e6; border:2px solid var(--pc, #f2a93b); box-shadow:0 3px 0 #000a, 0 0 14px color-mix(in srgb, var(--pc, #f2a93b) 40%, transparent); padding:5px 8px 6px; white-space:nowrap; line-height:1.15; }
      .mmPlaca b { display:block; font-size:10px; letter-spacing:2px; color:var(--pc); }
      .mmPlaca em { display:block; font-style:normal; font-size:clamp(18px, 3.4vw, 28px); color:#ffd257; margin:1px 0; }
      .mmPlaca small { display:block; font-family:var(--ui, sans-serif); font-size:12px; color:#e9d9bd; }
      .mmPlaca.mini { padding:3px 5px 4px; } .mmPlaca.mini b { font-size:8px; letter-spacing:1px; } .mmPlaca.mini small { font-size:10px; }
      body:not(.mmCalmo) .mmPlaca { animation:mmCai .42s cubic-bezier(.2,1.3,.4,1) backwards; } .mmPlaca:nth-child(2) { animation-delay:.07s; } .mmPlaca:nth-child(3) { animation-delay:.14s; }
      @keyframes mmCai { from { opacity:0; transform:translate(-50%, calc(-50% - 22px)) scale(.9); } to { opacity:1; transform:translate(-50%, -50%) scale(1); } }

      #mmDica { position:fixed; left:50%; top:50%; transform:translate(-50%, -50%); z-index:30; width:min(430px, calc(100vw - 28px)); background:#1b120cf5; border:2px solid var(--amber, #f2a93b); box-shadow:inset 0 0 0 2px #00000055, 6px 6px 0 #000a; padding:16px 18px 14px; color:#f5e9d6; font-family:var(--ui, sans-serif); }
      #mmDica h3 { margin:0 0 10px; font-family:var(--display, monospace); font-size:13px; letter-spacing:3px; color:var(--amber, #f2a93b); font-weight:400; }
      #mmDica ol { margin:0 0 12px; padding:0; list-style:none; display:grid; gap:8px; counter-reset:mm; }
      #mmDica li { display:grid; grid-template-columns:22px 1fr; gap:8px; align-items:start; font-size:15px; line-height:1.35; counter-increment:mm; }
      #mmDica li::before { content:counter(mm); font-family:var(--display, monospace); font-size:11px; color:#120c08; background:var(--amber, #f2a93b); width:20px; height:20px; display:grid; place-items:center; margin-top:1px; }
      #mmDica li b { color:#ffd257; font-weight:600; }
      #mmDica button { font-family:var(--display, monospace); font-size:12px; letter-spacing:2px; padding:9px 16px; background:var(--lava, #ff5a36); color:#fff; border:2px solid #120c08; box-shadow:3px 3px 0 #000a; cursor:pointer; display:block; margin:0 auto; }
      #mmDica .mmBarra { height:3px; background:#3a2a1e; margin:0 0 12px; overflow:hidden; } #mmDica .mmBarra i { display:block; height:100%; background:var(--amber, #f2a93b); width:100%; transform-origin:0 50%; animation:mmTempo var(--mmT, 9s) linear forwards; }
      @keyframes mmTempo { to { transform:scaleX(0); } }
      body:not(.mmCalmo) #mmDica { animation:mmEntra .3s cubic-bezier(.2,1.2,.4,1) both; }
      @keyframes mmEntra { from { opacity:0; transform:translate(-50%, calc(-50% + 20px)) scale(.95); } to { opacity:1; transform:translate(-50%, -50%) scale(1); } }
      #mmFita { position:fixed; left:50%; top:calc(84px + 8px); transform:translateX(-50%); z-index:6; width:max-content; max-width:min(620px, calc(100vw - 24px)); background:#120c08ee; border:2px solid var(--amber, #f2a93b); color:#e9d9bd; font-family:var(--ui, sans-serif); font-size:13px; line-height:1.35; padding:7px 12px; text-align:center; pointer-events:none; }
      #mmFita b { font-family:var(--display, monospace); font-size:10px; letter-spacing:2px; color:var(--amber, #f2a93b); font-weight:400; }
      body:not(.mmCalmo) #mmFita { animation:mmFitaIn .3s ease-out both; } @keyframes mmFitaIn { from { opacity:0; transform:translate(-50%, -8px); } to { opacity:1; transform:translate(-50%, 0); } }

      #mmVinheta { position:fixed; inset:0; z-index:3; pointer-events:none; opacity:0; box-shadow:inset 0 0 0 4px #ff5a36, inset 0 0 90px 30px #ff3b3099; transition:opacity .25s; }
      body.mmUrg #mmVinheta { opacity:1; } body.mmUrg:not(.mmCalmo) #mmVinheta { animation:mmPulsa .7s ease-in-out infinite alternate; }
      @keyframes mmPulsa { from { opacity:.35; } to { opacity:1; } }
      #mmRisco { position:fixed; left:50%; transform:translateX(-50%); bottom:calc(max(18px, env(safe-area-inset-bottom)) + 74px); z-index:6; font-family:var(--display, monospace); font-size:12px; letter-spacing:2px; color:#fff; background:#c2251cf2; border:2px solid #120c08; padding:5px 10px; pointer-events:none; display:none; white-space:nowrap; }
      body.mmUrg #mmRisco { display:block; }
      #mmAviso { position:fixed; left:50%; top:46%; transform:translate(-50%, -50%); z-index:31; font-family:var(--display, monospace); font-size:clamp(18px, 4.6vw, 34px); letter-spacing:3px; color:#ffd257; text-shadow:0 3px 0 #120c08, 0 0 18px #ff5a36; pointer-events:none; white-space:nowrap; animation:mmCarimbo 2.4s cubic-bezier(.2,1.2,.4,1) both; }
      @keyframes mmCarimbo { 0% { opacity:0; transform:translate(-50%, -50%) scale(2.2) rotate(-6deg); } 14% { opacity:1; transform:translate(-50%, -50%) scale(1) rotate(-3deg); } 80% { opacity:1; transform:translate(-50%, -50%) scale(1) rotate(-3deg); } 100% { opacity:0; transform:translate(-50%, -62%) scale(.96) rotate(-3deg); } }
      #mmResumo { margin:10px 0 0; font-family:var(--ui, sans-serif); font-size:14px; color:#e9d9bd; text-align:center; border-top:2px dashed var(--line, #5a4636); padding-top:10px; }

      #mmToca { position:fixed; inset:0; width:100%; height:100%; z-index:2; pointer-events:none; display:none; image-rendering:pixelated; mix-blend-mode:screen; }
      body.toca #mmToca { display:block; }
      body.najaMinha #pbar { box-shadow:0 0 0 3px #ffc53399, 0 0 28px #ffc53366; }
      body.najaMinha:not(.mmCalmo) #pbar { animation:mmOuro 1s ease-in-out infinite alternate; }
      @keyframes mmOuro { from { box-shadow:0 0 0 2px #ffc53355, 0 0 10px #ffc53333; } to { box-shadow:0 0 0 4px #ffc533cc, 0 0 34px #ffc53388; } }
      body.toca:not(.mmCalmo) .seat.on:not(.bit) .mnd img { animation:mmQuica .46s ease-in-out infinite alternate; }
      @keyframes mmQuica { from { translate:0 0; } to { translate:0 -7px; } }
      @media (prefers-reduced-motion:reduce) { .mmPlaca, #mmDica, #mmAviso, #mmVinheta, body.najaMinha #pbar, .seat.on .mnd img { animation:none !important; } #mmDica .mmBarra { display:none; } }`;
    document.head.appendChild(st);
    ["mmPlacas", "mmVinheta", "mmRisco"].forEach(id => { const d = document.createElement("div"); d.id = id; d.setAttribute("aria-hidden", "true"); document.body.appendChild(d); });
  }

  /* ---------- cartão "como funciona" ---------- */
  let dicaT = 0;
  function fechaDica() { clearTimeout(dicaT); ["mmDica", "mmFita"].forEach(id => { const d = el(id); if (d) d.remove(); }); }
  function fita(txt, seg) {   // faixa curta embaixo da pergunta: não cobre a partida
    const f = document.createElement("div"); f.id = "mmFita"; f.innerHTML = txt; document.body.appendChild(f);
    try { const q = el("qp"); if (q && !q.classList.contains("hide")) f.style.top = Math.round(q.getBoundingClientRect().bottom + 8) + "px"; } catch (e) {}
    dicaT = setTimeout(fechaDica, seg * 1000);
  }
  function dica(modo, seg) {
    fechaDica(); const n = lerN(), ja = n[modo] || 0; n[modo] = ja + 1; gravaN(n);
    if (modo === "naja") { if (ja < 3) setTimeout(() => { if (document.body.classList.contains("toca")) fita(`<b>${T().como}</b> · ${T().najaCurto}`, seg); }, 300); return; }   // na Naja a partida já está valendo: só a faixa
    if (ja >= 3) return fita(T().masmCurto, Math.min(6, seg));
    const d = document.createElement("div"); d.id = "mmDica"; d.dataset.modo = modo; d.setAttribute("role", "note"); d.style.setProperty("--mmT", seg + "s");
    d.innerHTML = `<h3>${T().como}</h3><div class="mmBarra"><i></i></div><ol>${T()[modo].map(x => `<li><span>${x}</span></li>`).join("")}</ol><button type="button">${T().ok}</button>`;
    d.querySelector("button").onclick = fechaDica; document.body.appendChild(d); dicaT = setTimeout(fechaDica, seg * 1000);
  }
  function aviso(txt) { const v = el("mmAviso"); if (v) v.remove(); const d = document.createElement("div"); d.id = "mmAviso"; d.textContent = txt; document.body.appendChild(d); setTimeout(() => d.remove(), 2500); }

  /* ---------- Masmorra: placas, pressa, últimos segundos ---------- */
  let placasK = "", avisou30 = null, resumo = null;
  function placas() {
    const P = el("mmPlacas"); if (!P) return;
    const k = [innerWidth, innerHeight, pt()].join("|"); if (k === placasK && P.children.length === 3) return; placasK = k;
    let L; try { L = MASM_CENA.layout(innerWidth, innerHeight).portas; } catch (e) { return; }
    P.innerHTML = PORTAS.map((p, i) => { const r = L[i], mini = r.w < 96; return `<div class="mmPlaca${mini ? " mini" : ""}" style="--pc:${p.cor};left:${Math.round(r.x + r.w / 2)}px;top:${Math.round(r.y + r.h * .7)}px"><b>${tr("mPorta_" + p.nv)}</b><em>×${p.mult}</em><small>${p.seg} s · −${p.vid} ❤</small></div>`; }).join("");
  }
  // guarda o resumo da minha partida enquanto ela acontece (no fim o jogo zera a lista de respostas)
  function anota() { if (typeof RACE === "undefined" || !RACE || !RACE.g || !document.body.classList.contains("masmorra")) return;
    const m = log.slice().sort((a, z) => z.t - a.t)[0]; resumo = { gid: RACE.g.gid, a: Math.max(0, (RACE.andar || 0) - (mode === "porta" ? 1 : 0)), n: log.length, m: m ? (pt() ? m.n : (m.ne || m.n)) : "", t: m ? L10("tiers")[m.t] : "" }; }
  function passo() {
    const b = document.body.classList; b.toggle("mmCalmo", calmo()); anota();
    const naMasm = b.contains("masmorra") && typeof RACE !== "undefined" && RACE && !RACE.acabou;
    const escolhendo = naMasm && mode === "porta"; if (escolhendo) placas(); b.toggle("mmPortas", !!escolhendo);
    let urg = false;
    if (naMasm && mode === "ask" && RACE.porta) { const falta = (RACE.fim - FB.now()) / 1000; urg = falta > 0 && falta <= 5 && RACE.vid; if (urg) el("mmRisco").textContent = T().risco(RACE.porta.vid); }
    b.toggle("mmUrg", !!urg);
    if (naMasm && RACE.g && isFinite(RACE.fimTotal)) { const resta = RACE.fimTotal - FB.now(); if (resta <= 30000 && resta > 26000 && avisou30 !== RACE.g.gid) { avisou30 = RACE.g.gid; aviso(T().ultimos); try { SOM.conta(false); } catch (e) {} } }
    if (!naMasm && el("mmDica") && el("mmDica").dataset.modo === "masm") fechaDica();
  }

  /* ---------- Naja: bicho de cada um, "SUA VEZ!" ---------- */
  const retratos = new Map(); let eraMinha = false, eraFase = "", clarao = 0;
  /* 30/11c: a toca com mais vida. Uma camada de luz por baixo das cadeiras (não cobre nada: só soma claridade).
     Desenhada em 1/3 do tamanho e esticada, para ficar no mesmo grão do resto. Só roda com a toca aberta. */
  let tocaCv = null, tocaG = null, tocaRaf = 0, tocaUlt = 0, tocaT = 0;
  const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  const OLHOS = [[.05, .34], [.11, .66], [.94, .3], [.9, .7], [.035, .86], [.965, .88], [.2, .12], [.8, .1]];
  function tocaQuadro(agora) {
    tocaRaf = 0; const aberta = document.body.classList.contains("toca"); if (!aberta || !tocaG) { if (tocaG) tocaG.clearRect(0, 0, tocaCv.width, tocaCv.height); return; }
    tocaRaf = requestAnimationFrame(tocaQuadro);
    const dt = Math.min(.05, Math.max(0, (agora - tocaUlt) / 1000)); tocaUlt = agora; tocaT += dt; const t = tocaT, K = 3, w = Math.ceil(innerWidth / K), h = Math.ceil(innerHeight / K), g = tocaG;
    if (tocaCv.width !== w || tocaCv.height !== h) { tocaCv.width = w; tocaCv.height = h; }
    g.clearRect(0, 0, w, h); if (calmo()) { clarao = 0; return; }
    let hx = w / 2, hy = h * .55, temDono = false; try { const s = document.querySelector("#den .seat.on"); if (s) { const r = s.getBoundingClientRect(); if (r.width) { hx = (r.left + r.width / 2) / K; hy = (r.top + r.height * .45) / K; temDono = true; } } } catch (e) {}
    if (temDono) { const R = 34 + Math.sin(t * 3) * 3, gr = g.createRadialGradient(hx, hy, 0, hx, hy, R); gr.addColorStop(0, "rgba(255,214,120,.30)"); gr.addColorStop(.6, "rgba(255,170,70,.10)"); gr.addColorStop(1, "rgba(255,170,70,0)"); g.fillStyle = gr; g.fillRect(hx - R, hy - R, R * 2, R * 2); }   // luz em quem está com a naja
    for (let i = 0; i < 42; i++) { const p = (t * (.03 + rnd(i, 1) * .05) + rnd(i, 2)) % 1, x = (rnd(i, 3) * w + Math.sin(t * .6 + i) * 5) | 0, y = (h * (.96 - p * .92)) | 0, a = Math.sin(p * Math.PI) * (.35 + .4 * Math.abs(Math.sin(t * 2.3 + i)));           // poeira dourada subindo
      g.fillStyle = i % 5 === 0 ? `rgba(120,230,220,${a})` : `rgba(255,214,130,${a})`; g.fillRect(x, y, 1, 1); }
    OLHOS.forEach(([fx, fy], i) => { const vida = Math.sin(t * .23 + i * 1.9), pisca = (t * .31 + rnd(i, 4)) % 1 < .05; if (vida < -.15 || pisca) return;                                              // olhos no escuro, olhando para quem está com a naja
      const x = Math.round(fx * w), y = Math.round(fy * h), dx = hx > x ? 1 : 0, a = Math.min(1, (vida + .15) * 2) * .85; g.fillStyle = `rgba(255,226,122,${a})`; g.fillRect(x, y, 2, 1); g.fillRect(x + 4, y, 2, 1); g.fillStyle = `rgba(20,12,8,${a})`; g.fillRect(x + dx, y, 1, 1); g.fillRect(x + 4 + dx, y, 1, 1); });
    if (clarao > 0) { clarao = Math.max(0, clarao - dt * 2.4); g.fillStyle = `rgba(255,${180 + (clarao * 60 | 0)},${150 * clarao | 0},${clarao * .55})`; g.fillRect(0, 0, w, h); }                       // clarão do bote
  }
  function tocaLiga() { try { if (!tocaCv) { tocaCv = document.createElement("canvas"); tocaCv.id = "mmToca"; tocaCv.setAttribute("aria-hidden", "true"); document.body.appendChild(tocaCv); tocaG = tocaCv.getContext("2d"); }
      if (!tocaRaf && document.body.classList.contains("toca")) { tocaUlt = performance.now(); tocaRaf = requestAnimationFrame(tocaQuadro); } } catch (e) {} }
  function retrato(u) { const k = u + "|" + (typeof SPX === "number" ? SPX : 6); if (retratos.has(k)) return retratos.get(k);
    let s = null; try { s = V6.bicho(undefined, typeof SPX === "number" ? SPX : 6, visual(u)).toDataURL(); } catch (e) {} retratos.set(k, s); return s; }
  function najaDepois(r) {
    const g = r && r.game; if (!g || !ON || !g.order) return; const pl = r.players || {}, ord = g.order.filter(u => pl[u]), cad = document.querySelectorAll("#den .seat");
    ord.forEach((u, i) => { if (u === ON.uid) return; const img = cad[i] && cad[i].querySelector("img"), s = img && retrato(u); if (s) img.src = s; });
    const minha = g.turn === ON.uid && g.phase === "go"; document.body.classList.toggle("najaMinha", minha);
    if (minha && !eraMinha) { fechaDica(); if (!calmo()) aviso(T().vez); } eraMinha = minha;
    if (g.phase === "bite" && eraFase !== "bite") clarao = 1; eraFase = g.phase;                                       // 30/11c: clarão no bote
    tocaLiga();
  }

  function liga() {
    if (typeof window.oTela !== "function" || typeof window.oLimpaCena !== "function") return;   // versão do jogo sem os modos online
    try { estilo(); } catch (e) { console.error("[modos-mais] estilo", e); return; }
    const fechaTut = () => { try { const t = el("v6tut"), p = el("v6tutPula"); if (t && p && !t.classList.contains("hide")) p.click(); const h = el("howP"); if (h && !h.classList.contains("hide")) h.classList.add("hide"); } catch (e) {} };
    embrulha("oTela", o => function (r) { const x = o.apply(this, arguments); try { najaDepois(r); } catch (e) { console.error("[modos-mais] naja", e); } return x; });
    embrulha("oEntraNaToca", o => function () { fechaTut(); const x = o.apply(this, arguments); try { eraMinha = false; dica("naja", 9); tocaLiga(); } catch (e) {} return x; });
    embrulha("oEntraCena", o => function () { fechaTut(); return o.apply(this, arguments); });
    embrulha("corridaEntra", o => function (g) { const x = o.apply(this, arguments); try { resumo = null; avisou30 = null; const falta = (g.t0 - FB.now()) / 1000; dica("masm", Math.max(3.5, Math.min(10, falta + 2.5))); } catch (e) {} return x; });
    embrulha("masmEscolhe", o => function () { const x = o.apply(this, arguments); if (x !== false) fechaDica(); return x; });
    embrulha("oFimTela", o => function (r) {
      try { anota(); } catch (e) {}
      const x = o.apply(this, arguments);
      try { const velho = el("mmResumo"), g = r.game, vale = resumo && g && g.modo === "corrida" && resumo.gid === g.gid && !el("oFim").classList.contains("hide"), txt = vale ? T().resumo(resumo.a, resumo.n, resumo.m, resumo.t) : "";
        if (!vale) { if (velho) velho.remove(); } else if (!velho) { const p = document.createElement("p"); p.id = "mmResumo"; p.textContent = txt; el("oFimList").insertAdjacentElement("afterend", p); } else if (velho.textContent !== txt) velho.textContent = txt; } catch (e) {}
      return x; });
    embrulha("oLimpaCena", o => function () { const x = o.apply(this, arguments); try { fechaDica(); document.body.classList.remove("mmPortas", "mmUrg", "najaMinha"); eraMinha = false; eraFase = ""; clarao = 0; const v = el("mmAviso"); if (v) v.remove(); } catch (e) {} return x; });
    setInterval(() => { try { passo(); } catch (e) {} }, 200);
    addEventListener("resize", () => { placasK = ""; });
  }
  if (document.readyState === "complete") liga(); else addEventListener("load", liga);
})();
