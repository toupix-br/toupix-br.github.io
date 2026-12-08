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
   RESPOSTAS JÁ USADAS (30/11d): a fileira de baixo da Naja e da Roda da Toca agora rola e tem barra. Ver "RESPOSTAS JÁ USADAS", mais abaixo.
   PÓDIO (30/11e): no fim de qualquer modo online, os três primeiros sobem num pódio. Ver "PÓDIO", mais abaixo.
   LOBBY (30/11d): o mesmo para todos os modos online, refeito. Ver o comentário "LOBBY NOVO", mais abaixo.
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
      masm: ["Cada andar tem <b>3 portas</b>, e todo mundo joga no mesmo andar. Escolha uma e responda a pergunta dela.", "Cada porta tem <b>vagas</b> (metade da sala) e lota. Você tem <b>5 s</b> pra escolher; demorou = cai numa porta com <b>−2 s</b>.", "Porta mais difícil vale mais: os pontos da resposta são multiplicados por <b>×1</b>, <b>×3</b> ou <b>×5</b>.", "<b>Errar não custa nada.</b> Se o tempo da porta acabar, você perde as vidas marcadas nela.", "Quem tiver mais pontos quando o relógio da partida zerar, vence."],
      masmCurto: "3 portas por andar · cada porta tem vagas · 5 s pra escolher (demorou = −2 s) · mais difícil = mais pontos (×1, ×3, ×5) · o tempo da porta acabar tira vida",
      najaCurto: "com a naja em você, responda certo pra passar · no bote, quem estiver com ela perde ❤ · o último vivo vence",
      lb: { gente: "JOGADORES", vaga: "chame alguém", voce: "VOCÊ", modo: "MODO", soLider: "o líder escolhe", ajustes: "AJUSTES DA PARTIDA", partida: "COMO VAI SER", compart: "COMPARTILHAR", toque: "toque no código para copiar", copiado: "código copiado!", convite: c => `Entra na minha sala do Toupix: ${c}`, n: n => n === 1 ? "1 na sala" : `${n} na sala` },
      vez: "SUA VEZ!", risco: n => `tempo acabando · −${n} ❤`, ultimos: "ÚLTIMOS 30 SEGUNDOS!", resumo: (a, n, m, t) => `Você: ${n} ${n === 1 ? "porta aberta" : "portas abertas"}${m ? ` · melhor achado: “${m}” (${t})` : ""}` },
    en: { como: "HOW IT WORKS", ok: "GOT IT",
      masm: ["Each floor has <b>3 doors</b>, and everyone plays the same floor. Pick one and answer its question.", "Each door has <b>spots</b> (half the room) and fills up. You have <b>5 s</b> to choose; too slow = you land on a door with <b>−2 s</b>.", "Harder doors pay more: the answer's points are multiplied by <b>×1</b>, <b>×3</b> or <b>×5</b>.", "<b>Wrong guesses are free.</b> If the door's time runs out, you lose the lives shown on it.", "Most points when the match clock hits zero wins."],
      masmCurto: "3 doors per floor · each door has spots · 5 s to choose (too slow = −2 s) · harder = more points (×1, ×3, ×5) · running out of a door's time costs lives",
      najaCurto: "cobra on you? answer correctly to pass it · when it strikes, whoever holds it loses ❤ · last one alive wins",
      lb: { gente: "PLAYERS", vaga: "invite someone", voce: "YOU", modo: "MODE", soLider: "the leader picks", ajustes: "MATCH SETTINGS", partida: "THIS MATCH", compart: "SHARE", toque: "tap the code to copy", copiado: "code copied!", convite: c => `Join my Toupix room: ${c}`, n: n => n === 1 ? "1 in the room" : `${n} in the room` },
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
  // 07/12: tempo esgotado entra na lista como vazio (null): sem o filtro a conta quebrava e as placas/faixa de pressa paravam de atualizar
  function anota() { if (typeof RACE === "undefined" || !RACE || !RACE.g || !document.body.classList.contains("masmorra")) return;
    const ok = log.filter(Boolean), m = ok.slice().sort((a, z) => z.t - a.t)[0]; resumo = { gid: RACE.g.gid, a: Math.max(0, (RACE.andar || 0) - (mode === "porta" ? 1 : 0)), n: ok.length, m: m ? (pt() ? m.n : (m.ne || m.n)) : "", t: m ? L10("tiers")[m.t] : "" }; }
  function passo() {
    const b = document.body.classList; b.toggle("mmCalmo", calmo()); anota();
    const naMasm = b.contains("masmorra") && typeof RACE !== "undefined" && RACE && !RACE.acabou;
    const escolhendo = naMasm && mode === "porta"; if (escolhendo) placas(); b.toggle("mmPortas", !!escolhendo);
    if (escolhendo) try { [...el("mmPlacas").children].forEach((d, i) => { d.style.opacity = RACE.livres && RACE.livres[i] <= 0 ? ".45" : "1"; }); } catch (e) {}   // 07/12 (Masmorra 2): porta lotada = placa apagada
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

  /* ---------- 30/11d (pedido do Mateus): RESPOSTAS JÁ USADAS (Naja Party e Roda da Toca) — dá para rolar ----------
     Antes a fileira ficava centralizada e cortada dos dois lados, sem jeito de ver o resto.
     Agora: começa pela resposta mais nova, rola para o lado (roda do mouse, arrastar, dedo) e tem uma barra embaixo
     que aparece quando as respostas não cabem. Se você estiver olhando as antigas, a fileira não pula quando chega uma nova. */
  function estiloChips() {
    const st = document.createElement("style"); st.id = "mmChipsCss";
    st.textContent = `
      #pChips.mmRola { overflow-x:auto; overflow-y:hidden; justify-content:flex-start; scrollbar-width:none; overscroll-behavior-x:contain; cursor:grab; touch-action:pan-x; user-select:none; -webkit-user-select:none; }
      #pChips.mmRola::-webkit-scrollbar { display:none; }
      #pChips.mmRola::before { content:""; margin-left:auto; } #pChips.mmRola::after { content:""; margin-right:auto; }   /* cabe tudo: fica no meio; não cabe: começa da esquerda */
      #pChips.mmRola.mmPega { cursor:grabbing; }
      #pChips.mmMaisE.mmMaisD { -webkit-mask-image:linear-gradient(90deg, transparent, #000 30px, #000 calc(100% - 30px), transparent); mask-image:linear-gradient(90deg, transparent, #000 30px, #000 calc(100% - 30px), transparent); }
      #pChips.mmMaisE:not(.mmMaisD) { -webkit-mask-image:linear-gradient(90deg, transparent, #000 30px); mask-image:linear-gradient(90deg, transparent, #000 30px); }
      #pChips.mmMaisD:not(.mmMaisE) { -webkit-mask-image:linear-gradient(90deg, #000 calc(100% - 30px), transparent); mask-image:linear-gradient(90deg, #000 calc(100% - 30px), transparent); }
      #mmBarra { display:none; position:relative; height:16px; margin-top:-2px; touch-action:none; cursor:pointer; }
      #mmBarra.on { display:block; }
      #mmBarra::before { content:""; position:absolute; left:0; right:0; top:5px; height:6px; background:#120c08; border:1px solid var(--line, #5a4636); }
      #mmBarra i { position:absolute; top:4px; height:8px; background:var(--amber, #f2a93b); border:1px solid #120c08; box-shadow:0 0 8px #f2a93b66; }
      #mmBarra.pega i, #mmBarra:hover i { background:#ffd257; }`;
    document.head.appendChild(st);
  }
  function chipsLiga() {
    const c = el("pChips"); if (!c || el("mmBarra") || !window.MutationObserver) return;
    estiloChips();
    const bar = document.createElement("div"); bar.id = "mmBarra"; bar.setAttribute("aria-hidden", "true"); const th = document.createElement("i"); bar.appendChild(th); c.insertAdjacentElement("afterend", bar);
    let n = 0, toque = 0, pend = false;
    const max = () => Math.max(0, c.scrollWidth - c.clientWidth);
    const pinta = () => { const m = max(), tem = m > 2; bar.classList.toggle("on", tem); c.classList.toggle("mmMaisE", tem && c.scrollLeft > 2); c.classList.toggle("mmMaisD", tem && c.scrollLeft < m - 2);
      if (tem) { const L = bar.clientWidth, w = Math.max(30, L * c.clientWidth / c.scrollWidth); th.style.width = w + "px"; th.style.left = ((L - w) * Math.min(1, c.scrollLeft / m)) + "px"; } };
    // o jogo reescreve a fileira a cada novidade da sala (o navegador mantém a posição). Só mexemos quando chega resposta nova:
    // quem está lendo as antigas continua onde estava; quem não está mexendo volta para o começo, onde entra a nova
    const mudou = () => { const k = c.children.length, lendo = performance.now() - toque < 5000 && c.scrollLeft > 4;
      if (k > n && n > 0) c.scrollLeft = lendo && c.firstElementChild ? c.scrollLeft + c.firstElementChild.offsetWidth + 6 : 0; else if (k < n) c.scrollLeft = 0;
      n = k; pinta(); };
    new MutationObserver(() => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; try { mudou(); } catch (e) {} }); }).observe(c, { childList: true });
    c.addEventListener("scroll", pinta, { passive: true });
    c.addEventListener("wheel", e => { if (max() <= 2) return; const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if (!d) return; c.scrollLeft += d; toque = performance.now(); e.preventDefault(); }, { passive: false });
    c.addEventListener("touchstart", () => { toque = performance.now(); }, { passive: true });
    let arr = null;                                                                                                   // arrastar com o mouse (no toque o navegador já rola sozinho)
    c.addEventListener("pointerdown", e => { toque = performance.now(); if (e.pointerType !== "mouse" || e.button !== 0 || max() <= 2) return; arr = { x: e.clientX, s: c.scrollLeft, id: e.pointerId }; });
    addEventListener("pointermove", e => { if (!arr || e.pointerId !== arr.id) return; const dx = e.clientX - arr.x; if (Math.abs(dx) > 3) c.classList.add("mmPega"); c.scrollLeft = arr.s - dx; toque = performance.now(); });
    const solta = () => { arr = null; c.classList.remove("mmPega"); }; addEventListener("pointerup", solta); addEventListener("pointercancel", solta);
    let bd = null;                                                                                                    // a barra: arrastar o marcador, ou tocar num ponto dela para ir até lá
    bar.addEventListener("pointerdown", e => { const m = max(); if (m <= 2) return; e.preventDefault(); toque = performance.now(); const r = bar.getBoundingClientRect(), t = th.getBoundingClientRect(), livre = Math.max(1, r.width - t.width);
      if (e.clientX < t.left || e.clientX > t.right) c.scrollLeft = Math.max(0, Math.min(1, (e.clientX - r.left - t.width / 2) / livre)) * m;
      bd = { id: e.pointerId, x: e.clientX, s: c.scrollLeft, k: m / livre }; bar.classList.add("pega"); try { bar.setPointerCapture(e.pointerId); } catch (e2) {} });
    bar.addEventListener("pointermove", e => { if (!bd || e.pointerId !== bd.id) return; c.scrollLeft = bd.s + (e.clientX - bd.x) * bd.k; toque = performance.now(); });
    const larga = () => { bd = null; bar.classList.remove("pega"); }; bar.addEventListener("pointerup", larga); bar.addEventListener("pointercancel", larga);
    [c, bar].forEach(x => x.addEventListener("mousedown", e => e.preventDefault()));                                  // a vez é cronometrada: mexer aqui não tira o cursor da caixa de resposta
    addEventListener("resize", pinta); try { new ResizeObserver(pinta).observe(c); } catch (e) {}
    c.classList.add("mmRola"); n = c.children.length; pinta();
  }

  /* ---------- 30/11d (pedido do Mateus): LOBBY NOVO, o mesmo para todos os modos online ----------
     Antes: uma lista de nomes, um texto corrido e, para quem não é líder, um "Vidas" que não dava para mexer.
     Agora: cada jogador num cartão com o seu bicho (o mesmo bicho da Naja e da Velocidade), os modos em cartões,
     o resumo da partida em etiquetas e, para o líder, os ajustes em botões. Quem não é líder vê tudo e não vê controle nenhum.
     COMO ENTRA (sem mexer no jogo): os botões e as caixas de escolha do jogo continuam os de verdade e no mesmo lugar;
     os botões novos só mudam o valor delas e avisam o jogo ("change"). O visual novo vale enquanto o painel tem a classe "lb",
     que só é posta depois do primeiro desenho dar certo. Se qualquer coisa falhar, a classe sai e o lobby volta a ser o de antes.
     Só redesenha o que mudou: jogador novo entra com animação, quem já estava não pisca. */
  const LB = { ok: false, sig: {}, cartas: new Map(), mo: null, pend: false, sala: "", eu: ["", null] };
  const ICO = { naja: "🐍", corrida: "🏰", vel1: "⚡", vel2: "🏁" };
  function estiloLobby() {
    const st = document.createElement("style"); st.id = "lbCss";
    st.textContent = `
      #oLobby:not(.lb) .lbB { display:none !important; }
      #oLobby.lb { width:min(940px, calc(100vw - 20px)); max-height:calc(100vh - 20px); max-height:calc(100dvh - 20px); background:#1b120cfa; gap:10px 20px; padding:18px 20px 0; align-items:start;
        grid-template-columns:minmax(0, 1fr) minmax(0, 1.25fr); grid-template-areas:"tit help" "tit link" "gente modos" "gente fatos" "gente ajustes" "msg msg" "botoes botoes"; }
      #oLobby.lb > h2 { grid-area:tit; align-self:center; display:grid; gap:2px; padding-bottom:16px; }
      #oLobby.lb #oCodeBig { font-size:clamp(34px, 6vw, 52px); letter-spacing:10px; line-height:1; cursor:pointer; text-shadow:0 3px 0 #000a; position:relative; width:max-content; max-width:100%; }
      #oLobby.lb #oCodeBig::after { content:attr(data-dica); position:absolute; left:0; top:calc(100% + 4px); font-family:var(--ui, sans-serif); font-size:11px; letter-spacing:0; color:var(--muted, #a8927a); white-space:nowrap; text-shadow:none; }
      #oLobby.lb #oCodeBig.ok::after { color:#86c24f; }
      #oLobby.lb > .help:not(#oModoDesc) { grid-area:help; align-self:end; }
      #oLobby.lb > .prow { grid-area:link; }
      #oLobby.lb > .prow.lbTres { grid-template-columns:minmax(0, 1fr) auto auto; }
      #oLobby.lb > #oList, #oLobby.lb > .olives, #oLobby.lb > #oModoDesc { display:none !important; }
      #oLobby.lb > #oMsg { grid-area:msg; text-align:center; min-height:1.3em; }
      #oLobby.lb > .row { grid-area:botoes; display:flex; flex-wrap:nowrap; gap:10px; align-items:stretch; position:sticky; bottom:0; z-index:2; background:#1b120c; padding:10px 0 14px; box-shadow:0 -12px 14px -8px #000d; }   /* SAIR e COMEÇAR sempre à mão, em qualquer tamanho */
      #oLobby.lb #oStartB { flex:1; font-size:15px; padding-top:13px; padding-bottom:13px; } #oLobby.lb #oStartB:disabled { opacity:.45; cursor:not-allowed; }
      #lbGente { grid-area:gente; } #lbModos { grid-area:modos; } #lbFatos { grid-area:fatos; } #lbAjustes { grid-area:ajustes; }
      .lbT { font-family:var(--display, monospace); font-size:10px; letter-spacing:2px; color:var(--amber, #f2a93b); margin:0 0 8px; display:flex; justify-content:space-between; align-items:baseline; gap:8px; font-weight:400; }
      .lbT small { color:var(--muted, #a8927a); letter-spacing:0; font-family:var(--ui, sans-serif); font-size:12px; }
      #lbCartas { display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:14px 8px; padding-top:8px; }
      .lbCarta { position:relative; background:var(--well, #120c08); border:2px solid var(--line, #5a4636); padding:12px 6px 8px; display:grid; justify-items:center; align-content:start; gap:4px; min-width:0; min-height:122px; }
      .lbCarta img, .lbCarta .lbSem { width:min(72px, 100%); height:auto; aspect-ratio:52 / 50; object-fit:contain; image-rendering:pixelated; }
      .lbCarta .lbSem { display:grid; place-items:center; font-family:var(--display, monospace); font-size:26px; color:var(--amber, #f2a93b); }
      .lbCarta b { font-family:var(--ui, sans-serif); font-weight:600; font-size:.82em; color:var(--cream, #f5e9d6); max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
      .lbCarta i { font-style:normal; font-family:var(--display, monospace); font-size:8px; letter-spacing:.5px; color:var(--gold, #ffd257); min-height:10px; text-align:center; line-height:1.3; }
      .lbCarta.eu { border-color:var(--amber, #f2a93b); background:var(--panel2, #2a1d14); }
      .lbCarta.lider::before { content:"👑"; position:absolute; top:-13px; left:50%; translate:-50% 0; font-size:17px; line-height:1; }
      .lbCarta.vaga { border-style:dashed; opacity:.5; align-content:center; color:var(--muted, #a8927a); font-size:12px; text-align:center; }
      .lbCarta.vaga span { font-family:var(--display, monospace); font-size:22px; }
      #lbModosG { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; }
      .lbModo { display:flex; align-items:center; gap:8px; background:var(--well, #120c08); border:2px solid var(--line, #5a4636); color:var(--muted, #a8927a); padding:9px 10px; font-family:var(--display, monospace); font-size:11px; letter-spacing:1px; text-align:left; cursor:pointer; min-width:0; min-height:46px; }
      .lbModo span { font-size:20px; line-height:1; } .lbModo b { font-weight:400; min-width:0; display:grid; gap:3px; }
      .lbModo b small { font-family:var(--ui, sans-serif); font-size:.68rem; letter-spacing:0; color:var(--muted, #a8927a); text-transform:none; }
      .lbModo.on { border-color:var(--amber, #f2a93b); color:var(--cream, #f5e9d6); background:var(--panel2, #2a1d14); box-shadow:0 0 0 1px #f2a93b55, 0 0 14px #f2a93b33; }
      .lbModo:disabled { cursor:default; } .lbModo:disabled:not(.on) { opacity:.4; }
      .lbFato { display:inline-block; border:2px solid var(--line, #5a4636); background:var(--well, #120c08); padding:3px 9px; font-size:.82em; margin:0 6px 6px 0; color:var(--cream, #f5e9d6); }
      #lbFatos p { margin:2px 0 0; color:var(--muted, #a8927a); font-size:.86em; line-height:1.4; }
      .lbGrupo { display:grid; grid-template-columns:minmax(64px, auto) 1fr; gap:6px 10px; align-items:center; margin:0 0 8px; }
      .lbGrupo > span { font-family:var(--display, monospace); font-size:10px; letter-spacing:1px; color:var(--muted, #a8927a); }
      .lbChips { display:flex; flex-wrap:wrap; gap:5px; }
      .lbChip { background:var(--well, #120c08); border:2px solid var(--line, #5a4636); color:var(--muted, #a8927a); font:inherit; font-size:.76em; padding:5px 10px; cursor:pointer; min-height:34px; }
      .lbChip.on { border-color:var(--amber, #f2a93b); color:var(--cream, #f5e9d6); background:var(--panel2, #2a1d14); }
      @media (prefers-reduced-motion:no-preference) {
        body:not(.mmCalmo) .lbCarta img { animation:lbBob 1.7s ease-in-out infinite alternate; animation-delay:var(--lbD, 0s); }
        body:not(.mmCalmo) .lbCarta.chegou { animation:lbChega .3s cubic-bezier(.2,.7,.2,1) backwards; }
        body:not(.mmCalmo) #oLobby.lb > #oMsg:not(:empty) { animation:lbPulsa 1.3s ease-in-out infinite alternate; }
      }
      @keyframes lbBob { from { translate:0 0; } to { translate:0 -3px; } }
      @keyframes lbChega { from { opacity:0; translate:0 12px; } to { opacity:1; translate:0 0; } }
      @keyframes lbPulsa { from { opacity:.55; } to { opacity:1; } }
      @media (max-width:900px) {
        #oLobby.lb { width:min(620px, calc(100vw - 20px)); grid-template-columns:minmax(0, 1fr); grid-template-areas:"tit" "help" "link" "gente" "modos" "fatos" "ajustes" "msg" "botoes"; padding:14px 12px 0; gap:10px; }
        #oLobby.lb > h2 { padding-bottom:18px; } .lbCarta { min-height:0; padding-left:3px; padding-right:3px; }
      }`;
    document.head.appendChild(st);
  }
  function lobbyLiga() {
    const P = el("oLobby"); if (!P || ["oList", "oModoSel", "oModoDesc", "oStartB", "oLeaveB", "oCopyB", "oLink", "oCodeBig", "oMsg"].some(i => !el(i)) || !window.MutationObserver) return;
    estiloLobby();
    const bloco = id => { const d = document.createElement("div"); d.id = id; d.className = "lbB"; P.insertBefore(d, el("oMsg")); return d; };
    LB.gente = bloco("lbGente"); LB.modos = bloco("lbModos"); LB.fatos = bloco("lbFatos"); LB.ajustes = bloco("lbAjustes");
    LB.agenda = () => { if (LB.pend) return; LB.pend = true; Promise.resolve().then(() => { LB.pend = false; lobbyDesenha(); }); };
    try { if (navigator.share) { const b = document.createElement("button"); b.type = "button"; b.id = "lbCompart"; b.className = "btn ghost lbB"; el("oCopyB").insertAdjacentElement("afterend", b); el("oCopyB").parentElement.classList.add("lbTres");
        b.onclick = () => { try { navigator.share({ title: "Toupix", text: T().lb.convite(ON.code), url: el("oLink").value }).catch(() => {}); } catch (e) {} }; } } catch (e) {}
    el("oCodeBig").addEventListener("click", async () => { if (!P.classList.contains("lb") || typeof ON === "undefined" || !ON) return; const c = el("oCodeBig");
      try { await navigator.clipboard.writeText(ON.code); c.dataset.dica = T().lb.copiado; c.classList.add("ok"); setTimeout(() => { c.dataset.dica = T().lb.toque; c.classList.remove("ok"); }, 1600); } catch (e) {} });
    const mo = LB.mo = new MutationObserver(LB.agenda);
    mo.observe(el("oList"), { childList: true }); mo.observe(el("oModoDesc"), { childList: true, characterData: true, subtree: true }); mo.observe(P, { attributes: true, attributeFilter: ["class"] });
    P.querySelectorAll(".olives").forEach(l => mo.observe(l, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true, characterData: true }));
    LB.agenda();
  }
  function meuRetrato() { try { const k = JSON.stringify(V6.S.uso) + "|" + (typeof SPX === "number" ? SPX : 6); if (LB.eu[0] !== k) LB.eu = [k, V6.bicho(undefined, typeof SPX === "number" ? SPX : 6).toDataURL()]; return LB.eu[1]; } catch (e) { return null; } }
  function lobbyDesenha() {
    const P = el("oLobby"); if (!P || !LB.gente || !LB.mo) return;
    try {
      if (P.classList.contains("hide") || typeof ON === "undefined" || !ON || !ON.room) return;                       // fechado: nada a fazer
      const t = T().lb, r = ON.room, pl = r.players || {}, ids = Object.keys(pl).sort((a, b) => (pl[a].joined || 0) - (pl[b].joined || 0)), lider = ON.host === ON.uid, lang = pt() ? "pt" : "en";
      const novaSala = LB.sala !== ON.code; if (novaSala) { LB.sala = ON.code; LB.sig = {}; LB.cartas.clear(); LB.gente.textContent = ""; }
      const cb = el("oCodeBig"); if (!cb.classList.contains("ok") && cb.dataset.dica !== t.toque) cb.dataset.dica = t.toque;
      const bc = el("lbCompart"); if (bc && bc.textContent !== t.compart) bc.textContent = t.compart;
      // --- jogadores: um cartão por pessoa (chave = código do jogador); só quem acabou de entrar anima
      let lid = ""; try { lid = tr("oLeader"); } catch (e) { lid = "★"; }
      const sg = ids.map(u => [u, pl[u].name, u === ON.host, u === ON.uid]).join("|") + "#" + lang + "#" + (ids.includes(ON.uid) ? meuRetrato() ? LB.eu[0] : "" : "");
      if (sg !== LB.sig.g) { const primeira = LB.sig.g === undefined; LB.sig.g = sg;
        let cab = LB.gente.querySelector(".lbT"), cont = el("lbCartas");
        if (!cab) { cab = document.createElement("h3"); cab.className = "lbT"; cab.appendChild(document.createElement("span")); cab.appendChild(document.createElement("small")); LB.gente.appendChild(cab); cont = document.createElement("div"); cont.id = "lbCartas"; LB.gente.appendChild(cont); }
        cab.firstChild.textContent = t.gente; cab.lastChild.textContent = t.n(ids.length);
        LB.cartas.forEach((c, u) => { if (!ids.includes(u)) { c.remove(); LB.cartas.delete(u); } });
        cont.querySelectorAll(".vaga").forEach(v => v.remove());
        ids.forEach((u, i) => { let c = LB.cartas.get(u);
          if (!c) { c = document.createElement("div"); c.className = "lbCarta" + (primeira ? "" : " chegou"); c.style.setProperty("--lbD", (-(hash(String(u)) % 17) / 10) + "s"); c.appendChild(document.createElement("img")); c.appendChild(document.createElement("b")); c.appendChild(document.createElement("i")); LB.cartas.set(u, c); if (!primeira) { setTimeout(() => c.classList.remove("chegou"), 420); if (!calmo()) try { SOM.clique(); } catch (e) {} } }
          const eu = u === ON.uid, src = (eu ? meuRetrato() : retrato(u)) || "", img = c.firstChild; if (src) { if (img.getAttribute("src") !== src) img.src = src; img.alt = ""; } else if (img.tagName === "IMG") { const d = document.createElement("div"); d.className = "lbSem"; d.textContent = String(pl[u].name || "?").slice(0, 1).toUpperCase(); c.replaceChild(d, img); }
          const nome = String(pl[u].name || "?"); if (c.children[1].textContent !== nome) c.children[1].textContent = nome; c.title = nome;
          const tag = [u === ON.host ? "★ " + lid : "", eu ? t.voce : ""].filter(Boolean).join(" · "); if (c.children[2].textContent !== tag) c.children[2].textContent = tag;
          c.classList.toggle("eu", eu); c.classList.toggle("lider", u === ON.host);
          if (cont.children[i] !== c) cont.insertBefore(c, cont.children[i] || null); });
        for (let i = ids.length; i < 4; i++) { const v = document.createElement("div"); v.className = "lbCarta vaga"; const s = document.createElement("span"); s.textContent = "+"; v.appendChild(s); v.appendChild(document.createTextNode(t.vaga)); cont.appendChild(v); }
      }
      // --- modo: os modos em cartões (o líder clica; os outros só veem qual está valendo)
      const ms = el("oModoSel"), desc = (el("oModoDesc").textContent || "").trim();
      const lista = typeof MODOS !== "undefined" && Array.isArray(MODOS) ? MODOS : [...ms.options].map(o => o.value), nomeM = m => { try { return String(tr("m_" + m)); } catch (e) { return m; } };
      // o resumo do jogo começa pelo nome do modo (que pode ter " · " dentro, como "Velocidade · ranking"): tira o nome e separa o resto
      const nomeNoTexto = lista.map(nomeM).filter(n => n && desc.startsWith(n)).sort((a, z) => z.length - a.length)[0] || "", resto = desc.slice(nomeNoTexto.length), corte = resto.indexOf(" — ");
      const partes = (corte >= 0 ? resto.slice(0, corte) : resto).split(" · ").map(x => x.trim()).filter(Boolean), texto = corte >= 0 ? resto.slice(corte + 3).trim() : "";
      const atual = (lider && ms.value) || lista.find(m => nomeM(m) === nomeNoTexto) || "";
      const rotulo = m => { const n = nomeM(m).replace(/^[^\p{L}\p{N}]+/u, "").trim(), i = n.indexOf(" · "); return i > 0 ? [n.slice(0, i), n.slice(i + 3)] : [n, ""]; };   // sem o emoji do começo; "título · detalhe" vira duas linhas
      const sm = [lista, atual, lider, lang].join("|");
      if (sm !== LB.sig.m) { LB.sig.m = sm; LB.modos.textContent = ""; if (lista.length) { const h = document.createElement("h3"); h.className = "lbT"; const a = document.createElement("span"); a.textContent = t.modo; h.appendChild(a); if (!lider) { const b = document.createElement("small"); b.textContent = t.soLider; h.appendChild(b); } LB.modos.appendChild(h);
          const g = document.createElement("div"); g.id = "lbModosG"; LB.modos.appendChild(g);
          lista.forEach(m => { const b = document.createElement("button"); b.type = "button"; b.className = "lbModo" + (m === atual ? " on" : ""); b.disabled = !lider; b.setAttribute("aria-pressed", m === atual ? "true" : "false"); const i = document.createElement("span"); i.textContent = ICO[m] || "🎮"; i.setAttribute("aria-hidden", "true"); const n = document.createElement("b"), [tit, det] = rotulo(m); n.textContent = tit; if (det) { const sm = document.createElement("small"); sm.textContent = det; n.appendChild(sm); } b.appendChild(i); b.appendChild(n);
            if (lider) b.onclick = () => { if (ms.value === m) return; try { SOM.clique(); } catch (e) {} ms.value = m; ms.dispatchEvent(new Event("change", { bubbles: true })); LB.agenda(); }; g.appendChild(b); }); } }
      // --- como vai ser: o resumo que o jogo já escreve, em etiquetas
      if (desc !== LB.sig.f || atual !== LB.sig.fa || lang !== LB.sig.fl) { LB.sig.f = desc; LB.sig.fa = atual; LB.sig.fl = lang; LB.fatos.textContent = ""; const et = partes;
        if (et.length || texto) { const h = document.createElement("h3"); h.className = "lbT"; h.textContent = t.partida; LB.fatos.appendChild(h); et.forEach(x => { const e = document.createElement("span"); e.className = "lbFato"; e.textContent = x; LB.fatos.appendChild(e); }); if (texto) { const p = document.createElement("p"); p.textContent = texto.charAt(0).toUpperCase() + texto.slice(1); LB.fatos.appendChild(p); } } }
      // --- ajustes: só para o líder, e só as escolhas que o jogo está mostrando para este modo
      const grupos = []; if (lider) P.querySelectorAll(":scope > .olives").forEach(L => { const s = L.querySelector("select"); if (!s || s === ms || L.classList.contains("hide") || s.disabled || !s.options.length) return; grupos.push({ id: s.id, titulo: ((L.querySelector("span") || {}).textContent || "").trim(), valor: s.value, ops: [...s.options].map(o => [o.value, o.textContent.trim()]) }); });
      const sa = JSON.stringify(grupos) + lang;
      if (sa !== LB.sig.a) { LB.sig.a = sa; LB.ajustes.textContent = ""; if (grupos.length) { const h = document.createElement("h3"); h.className = "lbT"; h.textContent = t.ajustes; LB.ajustes.appendChild(h);
          grupos.forEach(G => { const d = document.createElement("div"); d.className = "lbGrupo"; d.setAttribute("role", "group"); d.setAttribute("aria-label", G.titulo); const n = document.createElement("span"); n.textContent = G.titulo; d.appendChild(n); const cs = document.createElement("div"); cs.className = "lbChips"; d.appendChild(cs);
            G.ops.forEach(([v, rot]) => { const b = document.createElement("button"); b.type = "button"; b.className = "lbChip" + (v === G.valor ? " on" : ""); b.textContent = rot; b.setAttribute("aria-pressed", v === G.valor ? "true" : "false");
              b.onclick = () => { const s = el(G.id); if (!s || s.disabled || s.value === v) return; try { SOM.clique(); } catch (e) {} s.value = v; s.dispatchEvent(new Event("change", { bubbles: true })); LB.agenda(); }; cs.appendChild(b); }); LB.ajustes.appendChild(d); }); } }
      if (!LB.ok) { LB.ok = true; P.classList.add("lb"); }
    } catch (e) { console.error("[modos-mais] lobby", e); LB.ok = false; try { P.classList.remove("lb"); LB.mo.disconnect(); LB.mo = null; } catch (e2) {} }
  }

  /* ---------- 30/11e (pedido do Mateus): PÓDIO no fim da partida, em todos os modos online ----------
     Antes: só a lista "1º fulano, 2º sicrano". Agora os três primeiros sobem num pódio (ouro, prata, bronze) com o bicho de cada um,
     coroa no primeiro e confete; do 4º em diante continua a lista do jogo. A ordem, os nomes e os pontos são os que o jogo já escreveu
     na lista (#oFimList): aqui só muda a apresentação. Vale enquanto o painel tem a classe "pd" (posta depois do primeiro desenho dar certo;
     se algo falhar, sai e volta a lista de antes). A festa (degraus subindo, confete) toca uma vez por partida; atualização da sala não repete. */
  const PD = { ok: false, sig: "", mo: null, pend: false, festa: "", palco: null };
  function estiloPodio() {
    const st = document.createElement("style"); st.id = "pdCss";
    st.textContent = `
      #oFim:not(.pd) .pdB { display:none !important; }
      #oFim.pd { width:min(560px, calc(100vw - 20px)); max-height:calc(100vh - 20px); max-height:calc(100dvh - 20px); overflow:auto; background:#1b120cfa; }
      #oFim.pd > h2 { text-align:center; }
      #oFim.pd #oFimList li:nth-child(-n+3) { display:none; }
      #pdPalco { display:flex; justify-content:center; align-items:flex-end; gap:6px; padding:26px 4px 0; margin:4px 0 8px; border-bottom:4px solid #120c08; position:relative; }
      #pdPalco::before { content:""; position:absolute; left:50%; top:0; width:min(340px, 90%); height:70%; translate:-50% 0; background:radial-gradient(closest-side, #ffc53326, transparent); pointer-events:none; }
      .pdCol { flex:1 1 0; max-width:168px; min-width:0; display:grid; justify-items:center; gap:2px; position:relative; }
      .pdCol img, .pdCol .pdSem { width:min(84px, 100%); height:auto; aspect-ratio:52 / 50; object-fit:contain; image-rendering:pixelated; }
      .pdCol.p1 img, .pdCol.p1 .pdSem { width:min(104px, 100%); }
      .pdCol .pdSem { display:grid; place-items:center; font-family:var(--display, monospace); font-size:28px; color:var(--amber, #f2a93b); }
      .pdCol b { font-family:var(--ui, sans-serif); font-weight:600; font-size:.86em; color:var(--cream, #f5e9d6); max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
      .pdCol.eu b { color:var(--gold, #ffd257); }
      .pdCol em { font-style:normal; font-size:.72em; color:var(--muted, #a8927a); max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; min-height:1.2em; }
      .pdCol .pdCoroa { position:absolute; top:-22px; left:50%; translate:-50% 0; font-size:22px; line-height:1; }
      .pdDegrau { width:100%; margin-top:4px; display:grid; place-items:start center; padding-top:8px; font-family:var(--display, monospace); font-size:16px; color:#120c08; border:2px solid #120c08; border-bottom:0; box-shadow:inset 0 4px 0 #ffffff55, inset -6px 0 0 #00000022; transform-origin:50% 100%; }
      .p1 .pdDegrau { height:96px; background:#ffc533; } .p2 .pdDegrau { height:66px; background:#cfd6e6; } .p3 .pdDegrau { height:44px; background:#d98a4a; }
      #pdConf { position:fixed; inset:0; z-index:9; pointer-events:none; overflow:hidden; }
      #pdConf i { position:absolute; top:-14px; width:8px; height:8px; animation:pdConfete linear forwards; }
      @media (prefers-reduced-motion:no-preference) {
        body:not(.mmCalmo) .pdCol img { animation:lbBob 1.6s ease-in-out infinite alternate; }
        body:not(.mmCalmo) .pdCol.p1 img { animation:pdPula .9s ease-in-out infinite alternate; }
        body:not(.mmCalmo) #pdPalco.pdFesta .pdDegrau { animation:pdSobe .42s cubic-bezier(.2,.7,.2,1) backwards; }
        body:not(.mmCalmo) #pdPalco.pdFesta .p3 .pdDegrau { animation-delay:.05s; } body:not(.mmCalmo) #pdPalco.pdFesta .p2 .pdDegrau { animation-delay:.25s; } body:not(.mmCalmo) #pdPalco.pdFesta .p1 .pdDegrau { animation-delay:.45s; }
        body:not(.mmCalmo) #pdPalco.pdFesta .pdCol > :not(.pdDegrau) { animation:pdChega .34s cubic-bezier(.2,.7,.2,1) backwards; animation-delay:.5s; }
        body:not(.mmCalmo) #pdPalco.pdFesta .p2 > :not(.pdDegrau) { animation-delay:.7s; } body:not(.mmCalmo) #pdPalco.pdFesta .p1 > :not(.pdDegrau) { animation-delay:.9s; }
      }
      @keyframes pdSobe { from { transform:scaleY(0); } to { transform:scaleY(1); } }
      @keyframes pdChega { from { opacity:0; translate:0 -22px; } to { opacity:1; translate:0 0; } }
      @keyframes pdPula { from { translate:0 0; } to { translate:0 -8px; } }
      @keyframes pdConfete { from { transform:translateY(-4vh) rotate(0deg); opacity:1; } 85% { opacity:1; } to { transform:translateY(108vh) rotate(560deg); opacity:0; } }`;
    document.head.appendChild(st);
  }
  function podioLiga() {
    const P = el("oFim"), L = el("oFimList"); if (!P || !L || !window.MutationObserver) return;
    estiloPodio();
    const d = document.createElement("div"); d.id = "pdPalco"; d.className = "pdB"; d.setAttribute("aria-hidden", "true"); L.insertAdjacentElement("beforebegin", d); PD.palco = d;   // a lista do jogo continua sendo lida pelos leitores de tela
    PD.agenda = () => { if (PD.pend) return; PD.pend = true; Promise.resolve().then(() => { PD.pend = false; podioDesenha(); }); };
    const mo = PD.mo = new MutationObserver(PD.agenda); mo.observe(L, { childList: true }); mo.observe(P, { attributes: true, attributeFilter: ["class"] });
    PD.agenda();
  }
  function confete() {
    try { const v = el("pdConf"); if (v) v.remove(); const c = document.createElement("div"); c.id = "pdConf"; c.setAttribute("aria-hidden", "true"); const cores = ["#ffc533", "#4aa3ff", "#ff5fa2", "#86c24f", "#a35cff", "#ff8a3d", "#f5e9d6"];
      for (let i = 0; i < 46; i++) { const p = document.createElement("i"); p.style.left = (Math.random() * 100) + "%"; p.style.background = cores[i % cores.length]; p.style.animationDuration = (2.2 + Math.random() * 1.8) + "s"; p.style.animationDelay = (1 + Math.random() * .9) + "s"; if (i % 3 === 0) { p.style.width = "5px"; p.style.height = "11px"; } c.appendChild(p); }
      document.body.appendChild(c); setTimeout(() => c.remove(), 5600); } catch (e) {}
  }
  function podioDesenha() {
    const P = el("oFim"), L = el("oFimList"); if (!P || !L || !PD.palco || !PD.mo) return;
    try {
      if (P.classList.contains("hide")) { const c = el("pdConf"); if (c) c.remove(); PD.festa = ""; PD.sig = ""; return; }   // fechou: a próxima partida faz a festa de novo
      if (typeof ON === "undefined" || !ON || !ON.room) return;
      const pl = ON.room.players || {}, g = ON.room.game || {}, usados = new Set(); let voce = ""; try { voce = " · " + tr("you"); } catch (e) {}
      const itens = [...L.children].map(li => { const b = li.querySelector("b"), sp = li.querySelector("span"), em = li.querySelector("em"), eu = li.classList.contains("me"); let nome = sp ? sp.textContent : "";
        if (eu && voce && nome.endsWith(voce)) nome = nome.slice(0, -voce.length);
        const u = eu ? ON.uid : (Object.keys(pl).find(k => k !== ON.uid && !usados.has(k) && pl[k] && pl[k].name === nome) || ""); if (u) usados.add(u);
        return { pos: b ? b.textContent : "", nome, txt: em ? em.textContent : "", eu, u }; });
      const partida = String(g.gid || ON.code) + "|" + (g.round || 0), sig = JSON.stringify(itens) + "|" + partida + "|" + (itens.some(x => x.eu) ? (meuRetrato() ? LB.eu[0] : "") : "");
      if (sig !== PD.sig) { PD.sig = sig; const pal = PD.palco; pal.textContent = "";
        // empate: quem tem o mesmo resultado divide o mesmo lugar (mesmo degrau, mesmo número) e ninguém leva a coroa sozinho
        const chave = x => String(x.txt).split(" · ")[0].trim(), lugar = []; itens.forEach((x, i) => { lugar[i] = i > 0 && chave(x) === chave(itens[i - 1]) ? lugar[i - 1] : i + 1; });
        const primeiros = lugar.filter(l => l === 1).length;
        const col = (x, i) => { const cls = "p" + Math.min(3, lugar[i]), c = document.createElement("div"); c.className = "pdCol " + cls + (x.eu ? " eu" : ""); const src = (x.eu ? meuRetrato() : x.u ? retrato(x.u) : null) || ""; x = { ...x, pos: lugar[i] + "º" };
          if (lugar[i] === 1 && primeiros === 1) { const k = document.createElement("span"); k.className = "pdCoroa"; k.textContent = "👑"; c.appendChild(k); }
          if (src) { const i = document.createElement("img"); i.src = src; i.alt = ""; c.appendChild(i); } else { const s2 = document.createElement("div"); s2.className = "pdSem"; s2.textContent = String(x.nome || "?").slice(0, 1).toUpperCase(); c.appendChild(s2); }
          const n = document.createElement("b"); n.textContent = x.nome; n.title = x.nome; c.appendChild(n); const e = document.createElement("em"); e.textContent = x.txt; c.appendChild(e);
          const dg = document.createElement("div"); dg.className = "pdDegrau"; dg.textContent = x.pos; c.appendChild(dg); return c; };
        if (itens[1]) pal.appendChild(col(itens[1], 1)); if (itens[0]) pal.appendChild(col(itens[0], 0)); if (itens[2]) pal.appendChild(col(itens[2], 2));
        if (itens.length && PD.festa !== partida) { PD.festa = partida; pal.classList.remove("pdFesta"); void pal.offsetWidth; pal.classList.add("pdFesta"); setTimeout(() => pal.classList.remove("pdFesta"), 2400); if (!calmo()) confete(); }
      }
      if (!PD.ok) { PD.ok = true; P.classList.add("pd"); }
    } catch (e) { console.error("[modos-mais] pódio", e); PD.ok = false; try { P.classList.remove("pd"); PD.mo.disconnect(); PD.mo = null; } catch (e2) {} }
  }

  function liga() {
    if (typeof window.oTela !== "function" || typeof window.oLimpaCena !== "function") return;   // versão do jogo sem os modos online
    try { estilo(); } catch (e) { console.error("[modos-mais] estilo", e); return; }
    try { lobbyLiga(); } catch (e) { console.error("[modos-mais] lobby", e); }
    try { chipsLiga(); } catch (e) { console.error("[modos-mais] respostas usadas", e); }
    try { podioLiga(); } catch (e) { console.error("[modos-mais] pódio", e); }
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
