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
   PROFUNDEZAS (08/12): a masmorra muda de zona a cada 2 andares (gelo, fungos, forja, abismo). Ver "A MASMORRA MUDA CONFORME DESCE", mais abaixo.
   SALA FIRME (08/12): quem cai da internet volta sozinho para a sala, e os outros esperam 20 s. Ver "NINGUÉM SAI DO NADA", mais abaixo.
   SOM (08/12): o som não fica mais mudo depois de trocar de aba ou trancar o celular. Ver "SOM QUE NÃO SOME", mais abaixo.
   GERAL
   - O tutorial de primeira visita não fica mais por cima da partida online (ele se fecha quando a partida começa).

   Como entra: as funções do jogo (oTela, oEntraNaToca, oEntraCena, oFimTela, oLimpaCena) são embrulhadas depois que a página carrega.
   Sem este arquivo o jogo funciona igual a antes. */
(function () {
  const BICHOS = ["toupeira", "toupmarrom", "tatu", "coelho", "raposa", "texugo", "pinguim", "capivara", "gato", "caramelo", "sapo", "coruja", "jabuti", "panda", "dino"];
  const CAPAS = ["capacete", "capAzul", "capRosa", "capVerde", "capRoxo", "capPreto"];
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const visual = u => { const h = hash(String(u)); return { bicho: BICHOS[h % BICHOS.length], chapeu: CAPAS[(h >>> 8) % CAPAS.length], rosto: "semRosto" }; };   // igual ao vel-cena.js
  const el = id => document.getElementById(id);
  const pt = () => { try { return CFG.lang !== "en"; } catch (e) { return true; } };
  const calmo = () => { try { return !!(window.V6 && V6.calmo()); } catch (e) { return false; } };
  const embrulha = (nome, f) => { const o = window[nome]; if (typeof o === "function") window[nome] = f(o); };
  const lerN = () => { try { return JSON.parse(localStorage.getItem("tpDicas") || "{}") || {}; } catch (e) { return {}; } };
  const gravaN = o => { try { localStorage.setItem("tpDicas", JSON.stringify(o)); } catch (e) {} };

  const TXT = {
    pt: { como: "COMO FUNCIONA", ok: "ENTENDI",
      masm: ["Cada andar tem <b>3 portas</b>, e todo mundo joga no mesmo andar. Escolha uma e responda a pergunta dela.", "Cada porta tem <b>vagas</b> (metade da sala) e lota. Você tem <b>5 s</b> pra escolher; demorou = cai numa porta com <b>−2 s</b>.", "Porta mais difícil vale mais: os pontos da resposta são multiplicados por <b>×1</b>, <b>×3</b> ou <b>×5</b>.", "<b>Errar não custa nada.</b> Se o tempo da porta acabar, você perde as vidas marcadas nela.", "Abriu a porta antes dos outros? <b>Continue respondendo</b>: cada resposta extra vale metade dos pontos.", "A cada <b>5 andares</b> tem um <b>chefão</b>: a sala toda ataca junto e cada resposta diferente tira vida dele. Venceram = quem morreu volta.", "Quem tiver mais pontos quando o relógio da partida zerar, vence."],
      masmCurto: "3 portas por andar · cada porta tem vagas · 5 s pra escolher (demorou = −2 s) · mais difícil = mais pontos (×1, ×3, ×5) · o tempo da porta acabar tira vida · abriu? continue respondendo · chefão a cada 5 andares",
      najaCurto: "com a naja em você, responda certo pra passar · no bote, quem estiver com ela perde ❤ · o último vivo vence",
      lb: { gente: "JOGADORES", vaga: "chame alguém", voce: "VOCÊ", modo: "MODO", soLider: "o líder escolhe", ajustes: "AJUSTES DA PARTIDA", partida: "COMO VAI SER", compart: "COMPARTILHAR", toque: "toque no código para copiar", copiado: "código copiado!", convite: c => `Entra na minha sala do Toupix: ${c}`, n: n => n === 1 ? "1 na sala" : `${n} na sala` },
      vez: "SUA VEZ!", risco: n => `tempo acabando · −${n} ❤`, ultimos: "ÚLTIMOS 30 SEGUNDOS!", resumo: (a, n, m, t, ch) => `Você: ${ch != null ? (ch === 1 ? "1 chefão derrotado" : ch + " chefões derrotados") : n + (n === 1 ? " porta aberta" : " portas abertas")}${m ? ` · melhor achado: “${m}” (${t})` : ""}` },
    en: { como: "HOW IT WORKS", ok: "GOT IT",
      masm: ["Each floor has <b>3 doors</b>, and everyone plays the same floor. Pick one and answer its question.", "Each door has <b>spots</b> (half the room) and fills up. You have <b>5 s</b> to choose; too slow = you land on a door with <b>−2 s</b>.", "Harder doors pay more: the answer's points are multiplied by <b>×1</b>, <b>×3</b> or <b>×5</b>.", "<b>Wrong guesses are free.</b> If the door's time runs out, you lose the lives shown on it.", "Opened your door early? <b>Keep answering</b>: each extra answer is worth half points.", "Every <b>5 floors</b> there's a <b>boss</b>: the whole room attacks together and each different answer hurts it. Win = fallen players come back.", "Most points when the match clock hits zero wins."],
      masmCurto: "3 doors per floor · each door has spots · 5 s to choose (too slow = −2 s) · harder = more points (×1, ×3, ×5) · running out of a door's time costs lives · door open? keep answering · boss every 5 floors",
      najaCurto: "cobra on you? answer correctly to pass it · when it strikes, whoever holds it loses ❤ · last one alive wins",
      lb: { gente: "PLAYERS", vaga: "invite someone", voce: "YOU", modo: "MODE", soLider: "the leader picks", ajustes: "MATCH SETTINGS", partida: "THIS MATCH", compart: "SHARE", toque: "tap the code to copy", copiado: "code copied!", convite: c => `Join my Toupix room: ${c}`, n: n => n === 1 ? "1 in the room" : `${n} in the room` },
      vez: "YOUR TURN!", risco: n => `time running out · −${n} ❤`, ultimos: "LAST 30 SECONDS!", resumo: (a, n, m, t, ch) => `You: ${ch != null ? (ch === 1 ? "1 boss defeated" : ch + " bosses defeated") : n + (n === 1 ? " door opened" : " doors opened")}${m ? ` · best find: “${m}” (${t})` : ""}` }
  };
  if (window.MASM_VERSAO === "chefes") {   // 24/12: Masmorra só de chefões, com mão de pôquer
    TXT.pt.masm = ["Cada andar tem um <b>chefão</b>. A sala toda responde a <b>mesma pergunta</b>.", "Cada resposta certa vira uma <b>carta</b> da raridade dela. Raridades iguais fazem <b>combo</b> (par, trinca, full house, flush...) e batem juntas; as outras batem sozinhas.", "O chefão <b>mira</b> em alguém por rodada. Está na mira? Jogue uma carta <b>RARA ou melhor</b> pra se defender. Cada erro custa <b>1 ❤</b>, e quem não responde também perde.", "A cada 2 chefões tem <b>caça-níqueis</b>: a sala vota no item, e ele vale <b>até o fim</b>. Repetiu, sobe de nível.", "Às vezes aparece uma <b>sala surpresa</b>: baús, loja, fonte ou altar. Cuidado com o baú que morde!"];
    TXT.pt.masmCurto = "respostas viram cartas · raridades iguais fazem combo · as outras batem sozinhas · está na mira do chefão? jogue RARA ou melhor pra se defender · cada erro custa 1 ❤ · caça-níqueis a cada 2 chefões · salas surpresa no caminho";
    TXT.en.masm = ["Every floor has a <b>boss</b>. The whole room answers the <b>same question</b>.", "Each correct answer becomes a <b>card</b> of its rarity. Matching rarities make a <b>combo</b> (pair, three of a kind, full house, flush...) and hit together; the rest hit solo.", "The boss <b>aims</b> at someone each round. Are you the target? Play a <b>RARE card or better</b> to block. Each miss costs <b>1 ❤</b>, and so does not answering.", "Every 2 bosses there's a <b>slot machine</b>: the room votes on the item, and it lasts <b>until the end</b>. Repeats level up.", "Sometimes there's a <b>surprise room</b>: chests, a shop, a fountain or an altar. Watch out for the chest that bites!"];
    TXT.en.masmCurto = "answers become cards · matching rarities make combos · the rest hit solo · boss aiming at you? play a RARE or better to block · each miss costs 1 ❤ · slot machine every 2 bosses";
    // sozinho (js/masmorra-so.js)
    TXT.pt.masmSo = ["Cada andar tem um <b>chefão</b>. Você tem <b>3 ❤</b> e não tem tempo de partida: desça o máximo que conseguir.", "Cada resposta certa vira uma <b>carta</b> da raridade dela. Raridades iguais fazem <b>combo</b> (par, trinca, full house, flush...) e batem mais.", "Se ele continua de pé, ele <b>ataca</b>. Pra se defender, jogue pelo menos uma carta <b>RARA ou melhor</b>. Cada erro custa <b>1 ❤</b>.", "A cada 2 chefões tem <b>caça-níqueis</b>: você escolhe o item, e ele vale <b>até o fim</b>. Repetiu, sobe de nível.", "Às vezes aparece uma <b>sala surpresa</b>: baús, loja, fonte ou altar. Cuidado com o baú que morde!"];
    TXT.pt.masmSoCurto = "até 5 respostas por rodada · raridades iguais fazem combo · jogue RARA ou melhor pra se defender · caça-níqueis a cada 2 chefões";
    TXT.en.masmSo = ["Every floor has a <b>boss</b>. You have <b>3 ❤</b> and no match clock: go as deep as you can.", "Each correct answer becomes a <b>card</b> of its rarity. Matching rarities make a <b>combo</b> (pair, three of a kind, full house, flush...) and hit harder.", "If it's still standing, it <b>attacks</b>. To block, play at least one <b>RARE card or better</b>. Each miss costs <b>1 ❤</b>.", "Every 2 bosses there's a <b>slot machine</b>: you pick the item, and it lasts <b>until the end</b>. Repeats level up.", "Sometimes there's a <b>surprise room</b>: chests, a shop, a fountain or an altar. Watch out for the chest that bites!"];
    TXT.en.masmSoCurto = "up to 5 answers per round · matching rarities make combos · play a RARE or better to block · slot machine every 2 bosses";
  }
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
    if (ja >= 3) return fita(T()[modo + "Curto"], Math.min(6, seg));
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
    const ok = log.filter(Boolean), m = ok.slice().sort((a, z) => z.t - a.t)[0]; const gm = RACE.m; resumo = { gid: RACE.g.gid, ch: gm && gm.pk ? Math.max(0, gm.a - (gm.hv > 0 ? 1 : 0)) : null, a: Math.max(0, (RACE.andar || 0) - (mode === "porta" ? 1 : 0)), n: ok.filter(l => !l.x).length, m: m ? (pt() ? m.n : (m.ne || m.n)) : "", t: m ? L10("tiers")[m.t] : "" }; }
  function passo() {
    const b = document.body.classList; b.toggle("mmCalmo", calmo()); anota();
    const naMasm = b.contains("masmorra") && typeof RACE !== "undefined" && RACE && !RACE.acabou;
    const escolhendo = naMasm && mode === "porta"; if (escolhendo) placas(); b.toggle("mmPortas", !!escolhendo);
    if (escolhendo) try { [...el("mmPlacas").children].forEach((d, i) => { d.style.opacity = RACE.livres && RACE.livres[i] <= 0 ? ".45" : "1"; }); } catch (e) {}   // 07/12 (Masmorra 2): porta lotada = placa apagada
    let urg = false;
    if (naMasm && mode === "ask" && RACE.porta && !RACE.extra) { const falta = (RACE.fim - FB.now()) / 1000; urg = falta > 0 && falta <= 5 && RACE.vid; if (urg) el("mmRisco").textContent = T().risco(RACE.porta.vid); }
    b.toggle("mmUrg", !!urg);
    if (naMasm && RACE.g && isFinite(RACE.fimTotal)) { const resta = RACE.fimTotal - FB.now(); if (resta <= 30000 && resta > 26000 && avisou30 !== RACE.g.gid) { avisou30 = RACE.g.gid; aviso(T().ultimos); try { SOM.conta(false); } catch (e) {} } }
    if (!naMasm && el("mmDica") && el("mmDica").dataset.modo.startsWith("masm")) fechaDica();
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
  const ICO = { naja: "🐍", corrida: "🏰", vel1: "⚡", vel2: "🏁", lado: "⛏️", proib: "🚫", explode: "💣", ragna: "⚔️", aula: "🏫" };   // 16/12: lado = Corrida ao Núcleo (antes Cavada Lado a Lado) (js/cavada-lado.js)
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

  /* ================= 08/12: NINGUÉM "SAI DO NADA" DA SALA =================
     Pedido do Mateus: "no naja party às vezes fica saindo do nada o pessoal, eles deslogam do nada".
     CAUSA: ao entrar na sala o jogo pede ao Firebase "se eu cair, apaga o meu nome" (onDisconnect().remove()) e nunca mais
     grava o nome de novo. Qualquer piscada de internet, celular trancado ou troca de aplicativo apagava o jogador para sempre:
     a vez dele era pulada, e com 2 jogadores a partida acabava na hora.
     O QUE ESTE BLOCO FAZ (nada muda nas regras do banco nem no que vai gravado):
       1. QUEM CAIU VOLTA SOZINHO: quando a conexão volta e o meu nome não está mais na sala, o celular grava de novo o mesmo
          nome, com a mesma hora de entrada (o lugar na roda e a vez de ser líder não mudam) e os mesmos pontos da partida.
       2. TOLERÂNCIA DE 20 s: quem some da lista continua contando como "na sala" por 20 segundos em todos os celulares
          (aparece com "…" no nome). Se voltar nesse tempo, ninguém percebe. Se não voltar, sai como saía antes.
          Quem aperta SAIR sai na hora, sem esperar (o celular avisa antes de apagar).
       3. RECARREGOU A PÁGINA: se o navegador recarregar a aba no meio (acontece no celular ao trocar de aplicativo),
          o jogo entra de novo na mesma sala, com o mesmo nome, sem passar pela tela de entrar.
     Se qualquer coisa aqui der erro, a sala funciona como antes. */
  const FIRME = { graca: 20000, sala: null, gente: {}, vivos: {}, sumiu: {}, meu: null, cru: null, to: 0, refazT: 0, saindo: false, voltas: 0, gravouT: 0 };
  const MARCA_SAIU = "⁣⁣";   // 2 caracteres invisíveis no campo "digitando": "saí porque quis"
  const JA_VISTA = new WeakSet();
  const noSala = (tipo, sala, uid) => FB.ref(`rooms/${sala}/${tipo}/${uid}`);
  const copiaJogador = p => { const o = { name: String(p.name).slice(0, 15), joined: +p.joined }; if (typeof p.vistas === "string") o.vistas = p.vistas; return o; };
  const copiaVivo = l => { const o = { t: "", s: l && typeof l.s === "number" ? l.s : 0 };
    if (l && l.c && typeof l.c.g === "number" && typeof l.c.d === "number") o.c = l.c;
    if (l && l.vl && typeof l.vl.g === "number" && typeof l.vl.r === "number" && typeof l.vl.s === "number") o.vl = l.vl; return o; };
  // grava de novo o meu nome e os meus pontos na sala (primeiro arma o "se eu cair, apaga"; depois grava)
  function firmeVolta() {
    if (typeof ON === "undefined" || !ON || !window.FB || !FIRME.meu || FIRME.saindo || FIRME.sala !== ON.code) return;
    const agora = Date.now(); if (agora - FIRME.refazT < 2500) return; FIRME.refazT = agora;
    const sala = ON.code, uid = ON.uid, eu = noSala("players", sala, uid), lv = noSala("live", sala, uid), ainda = () => typeof ON !== "undefined" && ON && ON.code === sala && !FIRME.saindo;
    Promise.resolve().then(() => FB.onDisconnect(eu).remove()).then(() => ainda() && FB.set(eu, copiaJogador(FIRME.meu.p)))
      .then(() => ainda() && FB.onDisconnect(lv).remove()).then(() => ainda() && FB.set(lv, copiaVivo(FIRME.meu.l)))
      .then(() => { if (ainda()) FIRME.voltas++; }).catch(e => { console.warn("[modos-mais] voltar pra sala", e); });
  }
  // recebe a sala como veio do banco e devolve a sala que o jogo vai enxergar (com quem sumiu há menos de 20 s ainda dentro)
  function firmeOlha(r) {
    if (typeof ON === "undefined" || !ON || ON.solo || !r || !r.meta || JA_VISTA.has(r)) return r;
    const agora = Date.now(), pl = r.players || {}, lv = r.live || {};
    if (FIRME.sala !== ON.code) { FIRME.sala = ON.code; FIRME.gente = {}; FIRME.vivos = {}; FIRME.sumiu = {}; FIRME.meu = null; FIRME.refazT = 0; FIRME.gravouT = 0; }
    FIRME.cru = r;
    for (const u in lv) if (lv[u] && typeof lv[u] === "object") FIRME.vivos[u] = lv[u];
    for (const u in pl) { const p = pl[u]; if (!p || typeof p.name !== "string" || typeof p.joined !== "number") continue; FIRME.gente[u] = p; delete FIRME.sumiu[u]; }
    if (pl[ON.uid] && FIRME.gente[ON.uid]) { FIRME.meu = { p: pl[ON.uid], l: lv[ON.uid] || (FIRME.meu && FIRME.meu.l) || null };
      if (agora - FIRME.gravouT > 20000) { FIRME.gravouT = agora; try { sessionStorage.setItem("tpSala", JSON.stringify({ c: ON.code, n: pl[ON.uid].name, t: agora })); localStorage.setItem("tpNome", pl[ON.uid].name); } catch (e) {} } }
    let r2 = r, prox = 0;
    for (const u in FIRME.gente) { if (pl[u]) continue;
      if (!(u in FIRME.sumiu)) FIRME.sumiu[u] = (FIRME.vivos[u] && FIRME.vivos[u].t === MARCA_SAIU) ? 0 : agora;   // 0 = saiu porque quis: sem espera
      const t = FIRME.sumiu[u];
      if (!t || agora - t >= FIRME.graca) { if (u !== ON.uid) { delete FIRME.gente[u]; delete FIRME.vivos[u]; delete FIRME.sumiu[u]; } continue; }
      if (r2 === r) r2 = { ...r, players: { ...pl }, live: { ...lv } };
      r2.players[u] = { ...FIRME.gente[u], name: (FIRME.gente[u].name + " …").slice(0, 17) };
      if (!lv[u] && FIRME.vivos[u]) r2.live[u] = { ...FIRME.vivos[u], t: "" };
      prox = prox ? Math.min(prox, t + FIRME.graca) : t + FIRME.graca; }
    clearTimeout(FIRME.to);
    if (prox) FIRME.to = setTimeout(() => { try { if (typeof ON !== "undefined" && ON && FIRME.cru && ON.code === FIRME.sala) window.oDesenha(FIRME.cru); } catch (e) {} }, Math.max(60, prox - agora + 60));
    if (!pl[ON.uid] && FIRME.meu) firmeVolta();   // eu mesmo sumi da lista (caí e o Firebase apagou): volto
    if (r2 !== r) JA_VISTA.add(r2);
    return r2;
  }
  function firmeLiga() {
    if (typeof window.oDesenha !== "function" || typeof window.oSai !== "function") return;
    window.TP_SALA = { graca: ms => (ms == null ? FIRME.graca : (FIRME.graca = +ms)), voltas: () => FIRME.voltas, sumidos: () => Object.keys(FIRME.sumiu).filter(u => FIRME.sumiu[u] > 0), marca: MARCA_SAIU };
    let ruim = 0;
    embrulha("oDesenha", o => function (r) { let r2 = r; if (ruim < 3) try { r2 = firmeOlha(r); } catch (e) { ruim++; r2 = r; console.error("[modos-mais] sala firme", e); } return o.call(this, r2); });
    embrulha("oSai", o => function (fechou) {
      try { if (typeof ON !== "undefined" && ON && window.FB) { FIRME.saindo = true; clearTimeout(FIRME.to); try { sessionStorage.removeItem("tpSala"); } catch (e) {}
        if (!fechou) FB.update(noSala("live", ON.code, ON.uid), { t: MARCA_SAIU }).catch(() => {}); } } catch (e) {}   // avisa os outros celulares: saí porque quis (não precisa esperar por mim)
      try { return o.apply(this, arguments); } finally { FIRME.saindo = false; FIRME.sala = null; FIRME.meu = null; } });
    // a conexão voltou: arma de novo o "se eu cair, apaga" (o servidor gasta o pedido quando a conexão cai) e confere se ainda estou na lista
    const escuta = () => { try { FB.onValue(FB.ref(".info/connected"), s => { try { if (!s.val() || typeof ON === "undefined" || !ON || FIRME.saindo) return;
        const sala = ON.code, uid = ON.uid; FB.onDisconnect(noSala("players", sala, uid)).remove().catch(() => {}); FB.onDisconnect(noSala("live", sala, uid)).remove().catch(() => {});
        setTimeout(() => { try { if (typeof ON !== "undefined" && ON && ON.code === sala && FIRME.cru && FIRME.meu && !((FIRME.cru.players || {})[uid])) firmeVolta(); } catch (e) {} }, 1500); } catch (e) {} }); } catch (e) { console.warn("[modos-mais] conexão", e); } };
    let n = 0; const espera = setInterval(() => { if (window.FB && FB.onValue && FB.onDisconnect) { clearInterval(espera); escuta(); BANCO_CARGA.quando(firmeRecarregou); } else if (++n > 150) clearInterval(espera); }, 200);
    try { const nm = el("oName"), salvo = localStorage.getItem("tpNome"); if (nm && !nm.value && salvo) nm.value = salvo.slice(0, 15); } catch (e) {}   // lembra o último nome usado
  }
  // a página recarregou no meio de uma sala (o endereço ainda tem ?sala=XXXX e esta aba estava nela há menos de 15 min): entra de novo sozinho
  function firmeRecarregou() {
    try { const c = (new URLSearchParams(location.search).get("sala") || "").toUpperCase(), s = JSON.parse(sessionStorage.getItem("tpSala") || "null");
      if (!c || !s || s.c !== c || !s.n || Date.now() - s.t > 15 * 60000 || (typeof ON !== "undefined" && ON) || typeof window.oEntra !== "function") return;
      sessionStorage.removeItem("tpSala");   // uma tentativa só; se entrar, o bloco de cima grava de novo
      const nm = el("oName"); if (nm) nm.value = String(s.n).slice(0, 15);
      window.oEntra(c, String(s.n).slice(0, 15), false);
    } catch (e) { console.warn("[modos-mais] voltar depois de recarregar", e); }
  }
  // fechou a aba ou saiu da página: avisa que foi por querer (este arquivo carrega antes do jogo, então este aviso sai antes de o jogo apagar o nome)
  addEventListener("pagehide", () => { try { if (typeof ON !== "undefined" && ON && window.FB) FB.update(noSala("live", ON.code, ON.uid), { t: MARCA_SAIU }).catch(() => {}); } catch (e) {} });

  /* ================= 08/12: SOM QUE NÃO SOME =================
     Pedido do Mateus: "tem vezes que o som do jogo fica, tem vezes que o som do jogo some, isso pra tudo".
     O som do jogo sai de um motor de áudio do navegador que o próprio navegador PAUSA em várias situações (aba em segundo
     plano, celular trancado, ligação, outro aplicativo usando o áudio). O jogo só tentava religar no "pointerdown" e só quando
     o motor dizia "suspended". Faltava:
       - no celular, o toque na tela só vale como gesto ao SOLTAR o dedo (pointerup/touchend/click); o pointerdown não vale;
       - o motor também pode ficar "interrupted" (iPhone e Chrome novo), e aí o jogo nunca chamava o religar;
       - ninguém tentava religar ao voltar para a aba;
       - quando ficava mudo, nada avisava: o som simplesmente não vinha.
     Este bloco religa nessas horas e, se o som estiver ligado no jogo mas o motor estiver parado, mostra um aviso pequeno
     ("toque na tela para o som voltar"). Não troca o motor do jogo nem os sons: só cuida de mantê-lo acordado.
     iPhone: no modo silencioso o navegador não toca o som do jogo (regra do iPhone). O jogo avisa isso uma vez.
     O aviso só aparece depois do primeiro toque na tela (antes disso, o motor parado é o normal de qualquer página). */
  const SOMF = { ctxs: [], aviso: null, parado: 0, to: 0, tentou: 0, religou: 0, dica: false, gesto: false };
  const somLigado = () => { try { return !!CFG.som; } catch (e) { return true; } };
  const somVivos = () => SOMF.ctxs.filter(c => c && c.state !== "closed");
  function somReliga(e) { if (e && e.isTrusted !== false && e.type !== "visibilitychange" && e.type !== "pageshow" && e.type !== "focus") SOMF.gesto = true; let n = 0; for (const c of somVivos()) if (c.state !== "running") { n++; try { const p = c.resume(); if (p && p.catch) p.catch(() => {}); } catch (e) {} } if (n) { SOMF.tentou++; somConfere(); } return n; }
  function somAviso(on) {
    let a = SOMF.aviso;
    if (!on) { if (a) a.classList.remove("on"); return; }
    if (!a) { a = SOMF.aviso = document.createElement("div"); a.id = "tpSomAviso"; a.setAttribute("role", "status"); (document.body || document.documentElement).appendChild(a); somCss(); }
    a.textContent = pt() ? "🔇 toque na tela para o som voltar" : "🔇 tap the screen to get the sound back"; a.classList.add("on");
  }
  function somCss() { if (document.getElementById("tpSomCss")) return;
      const st = document.createElement("style"); st.id = "tpSomCss"; st.textContent = "#tpSomAviso,#tpSomDica{position:fixed;left:45%;top:calc(3px + env(safe-area-inset-top,0px));translate:-50% -8px;z-index:61;pointer-events:none;opacity:0;transition:opacity .2s,translate .2s;" +
        "background:#241912f2;border:2px solid #f2a93b;color:#f5e9d6;font:11px/1.25 'Pixelify Sans',system-ui,sans-serif;padding:3px 8px;white-space:nowrap;text-align:center;box-shadow:0 2px 0 #000}" +
        "#tpSomDica{top:27vh;left:50%;white-space:normal;font-size:14px;padding:8px 12px;width:max-content;max-width:min(86vw,330px);border-color:#7a5a36}#tpSomAviso.on,#tpSomDica.on{opacity:1;translate:-50% 0}"; document.head.appendChild(st); }
  // o som está ligado no jogo, a página está na frente e o motor está parado há mais de 0,7 s: avisa
  function somConfere() {
    clearTimeout(SOMF.to);
    const mudos = somVivos().filter(c => c.state !== "running");
    if (!mudos.length || !somLigado() || document.visibilityState === "hidden" || !SOMF.gesto) { SOMF.parado = 0; somAviso(false); return; }   // antes do primeiro toque o motor parado é o normal: sem aviso
    if (!SOMF.parado) SOMF.parado = Date.now();
    if (Date.now() - SOMF.parado >= 700) somAviso(true); else SOMF.to = setTimeout(somConfere, 720 - (Date.now() - SOMF.parado));
  }
  function somDicaIphone() {
    try { if (SOMF.dica || !somLigado() || localStorage.getItem("tpDicaSilencio")) return;
      const ua = navigator.userAgent || ""; if (!(/iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1))) return;
      // 22/12: só na tela inicial e sem painel aberto, no céu embaixo do título (antes cobria o ☰, as moedas e o placar). Fora dela, fica pra próxima vez.
      const ti = document.getElementById("title"); if (!ti || ti.classList.contains("hide") || document.querySelector(".panel:not(.hide)")) return;
      SOMF.dica = true; localStorage.setItem("tpDicaSilencio", "1");
      const d = document.createElement("div"); d.id = "tpSomDica"; d.setAttribute("role", "status"); somCss();
      d.textContent = pt() ? "🔔 iPhone: no modo silencioso, o som do jogo não toca." : "🔔 iPhone: in silent mode, the game's sound won't play.";
      document.body.appendChild(d); requestAnimationFrame(() => d.classList.add("on")); setTimeout(() => d.remove(), 7000);
      new MutationObserver((_, o) => { if (ti.classList.contains("hide")) { o.disconnect(); d.remove(); } }).observe(ti, { attributes: true, attributeFilter: ["class"] });   // começou a cavar: some
    } catch (e) {}
  }
  function somLiga() {
    const nome = window.AudioContext ? "AudioContext" : window.webkitAudioContext ? "webkitAudioContext" : null; if (!nome) return;
    const A0 = window[nome];
    // o jogo cria o motor com "new AudioContext()": aqui só anotamos qual é, para poder acordá-lo
    function A() { const c = new A0(...arguments); try { SOMF.ctxs.push(c); c.addEventListener("statechange", () => { try { if (c.state === "running") { SOMF.religou++; somDicaIphone(); } somConfere(); } catch (e) {} }); setTimeout(somConfere, 0); if (c.state === "running") setTimeout(somDicaIphone, 0); } catch (e) {} return c; }
    try { A.prototype = A0.prototype; Object.setPrototypeOf(A, A0); window[nome] = A; } catch (e) { return; }
    ["pointerup", "touchend", "click", "keydown", "mousedown"].forEach(ev => addEventListener(ev, somReliga, { capture: true, passive: true }));   // gestos que o navegador aceita para ligar o som
    const volta = () => { if (document.visibilityState !== "hidden") { somReliga(); somConfere(); } else somAviso(false); };
    document.addEventListener("visibilitychange", volta); addEventListener("pageshow", volta); addEventListener("focus", volta);
    setInterval(() => { try { if (somVivos().some(c => c.state !== "running") || (SOMF.aviso && SOMF.aviso.classList.contains("on"))) somConfere(); } catch (e) {} }, 1500);   // o botão de som do jogo pode ter mudado: confere de vez em quando
    window.TP_SOM = { estado: () => somVivos().map(c => c.state), n: () => SOMF.ctxs.length, aviso: () => !!(SOMF.aviso && SOMF.aviso.classList.contains("on")), tentou: () => SOMF.tentou, religou: () => SOMF.religou, ctx: i => SOMF.ctxs[i || 0] };
  }
  try { somLiga(); } catch (e) { console.error("[modos-mais] som", e); }

  /* ================= 08/12: A MASMORRA MUDA CONFORME DESCE =================
     Pedido do Mateus: "pode melhorar ainda mais o cenário da masmorra, inove, seja criativo".
     As 5 salas da Masmorra 2 (armaduras, prisão, biblioteca, cripta, secreta) continuam como o Christopher fez. O que entra é a
     PROFUNDIDADE: a cada 2 andares o grupo chega a uma zona nova, e a zona muda a cor, o ar, o teto e as paredes da sala:
        andares 1-2   CALABOUÇO            como é hoje, com morcegos passando e duas goteiras
        andares 3-4   CATACUMBAS GELADAS   tom azul, neve caindo, estalactites de gelo no teto, geada subindo pelas paredes
        andares 5-6   JARDIM DE FUNGOS     tom verde, esporos e vaga-lumes, cipós com botão que brilha, cogumelos de prateleira acesos
        andares 7-8   FORJA                tom vermelho, brasas subindo, calor vindo do chão, juntas dos tijolos acesas, teto que pinga metal
        andares 9+    ABISMO               tom roxo, teto e fundo no escuro, o vazio comendo as paredes, estrelas e olhos que piscam
     Ao entrar numa zona, aparece o nome dela por 1,9 s. Nada disso muda regra, tempo ou pontos, e nenhum arquivo masmorra-*.js
     foi alterado: são duas telas transparentes por cima da cena e por baixo da pergunta, do campo de resposta e do placar.
     Nenhuma das duas desenha em cima das 3 portas (o verde, o cinza e o vermelho delas dizem a dificuldade) e os enfeites ficam
     no teto e nas paredes, fora do chão, onde estão os bichos e os nomes. Com "menos animação": só a cor e os enfeites, parados.
     Aparelho engasgando (menos de ~20 quadros por segundo por 3 s): cai sozinho para a cor simples, sem partículas.
     Para desligar num aparelho: localStorage.tpSemZonas = "1". Se der erro, as telas somem e a masmorra fica como era. */
  const ZONAS = [
    { id: "calabouco", nome: ["CALABOUÇO", "DUNGEON"], icone: "🦇", cor: null },
    { id: "gelo", nome: ["CATACUMBAS GELADAS", "FROZEN CATACOMBS"], icone: "❄", cor: "rgba(110,170,255,.34)" },
    { id: "fungos", nome: ["JARDIM DE FUNGOS", "FUNGUS GARDEN"], icone: "🍄", cor: "rgba(70,220,140,.30)" },
    { id: "forja", nome: ["FORJA", "THE FORGE"], icone: "🔥", cor: "rgba(255,72,20,.44)" },
    { id: "abismo", nome: ["ABISMO", "THE ABYSS"], icone: "✦", cor: "rgba(150,90,255,.36)" } ];
  const zonaDoAndar = a => ZONAS[Math.max(0, Math.min(ZONAS.length - 1, Math.floor((Math.max(1, a | 0) - 1) / 2)))];
  const ZN = { ok: true, tmo: 0, vidas: null, nVidas: null, chave: "", chaveCor: "", comPortas: true, z: null, andar: 0, cor: null, fx: null, est: null, gc: null, gf: null, K: 3, w: 0, h: 0, sw: 3, chao: 0, portas: [], parts: [], pingos: [], deco: null, raf: 0, ult: 0, forcada: null, quadros: 0, leve: false, lento: 0, visto: 0 };
  const zSorte = (a, b) => { let n = (a * 374761393 + b * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  const zSem = hex => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},0)`; };
  function zonaTelas() {
    if (ZN.cor && ZN.cor.isConnected) return true; const raiz = el("masmCena"); if (!raiz) return false;
    const st = document.createElement("style"); st.id = "tpZonaCss"; st.textContent =
      "#tpZonaCor,#tpZonaFx{position:fixed;inset:0;width:100%;height:100%;z-index:3;pointer-events:none;image-rendering:pixelated;display:none}#tpZonaCor{mix-blend-mode:color}" +
      "#tpZonaNome{position:fixed;left:50%;top:19%;translate:-50% 0;z-index:4;pointer-events:none;text-align:center;font-family:var(--display,monospace);color:#f5e9d6;text-shadow:0 3px 0 #000,0 0 18px var(--zc,#fff);white-space:nowrap;opacity:0;padding:14px 34px;background:radial-gradient(closest-side,rgba(8,5,10,.8),rgba(8,5,10,.45) 60%,rgba(8,5,10,0))}" +
      "#tpZonaNome b{display:block;font-size:clamp(17px,4.6vw,32px);letter-spacing:3px;font-weight:400}#tpZonaNome small{display:block;margin-top:7px;font-size:clamp(10px,1.6vw,13px);letter-spacing:2px;color:#d9c8ae}" +
      "#tpZonaNome.on{animation:tpZonaNome 1.9s ease-out both}@keyframes tpZonaNome{0%{opacity:0;scale:1.35;filter:blur(4px)}16%{opacity:1;scale:1;filter:none}78%{opacity:1}100%{opacity:0;translate:-50% -10px}}" +
      "body.mmCalmo #tpZonaNome.on{animation:tpZonaNomeC 1.5s linear both}@keyframes tpZonaNomeC{0%,85%{opacity:1}100%{opacity:0}}";
    document.head.appendChild(st);
    const c1 = document.createElement("canvas"), c2 = document.createElement("canvas"), n = document.createElement("div"); c1.id = "tpZonaCor"; c2.id = "tpZonaFx"; n.id = "tpZonaNome"; [c1, c2, n].forEach(x => x.setAttribute("aria-hidden", "true"));
    raiz.insertAdjacentElement("afterend", c1); c1.insertAdjacentElement("afterend", c2); c2.insertAdjacentElement("afterend", n);
    ZN.cor = c1; ZN.fx = c2; ZN.nomeEl = n; ZN.gc = c1.getContext("2d"); ZN.gf = c2.getContext("2d"); return true;
  }
  function zonaMede() { const K = innerWidth < 700 ? 3 : 4, w = Math.max(40, Math.ceil(innerWidth / K)), h = Math.max(40, Math.ceil(innerHeight / K)); if (w === ZN.w && h === ZN.h && K === ZN.K) return false;
    ZN.K = K; ZN.w = w; ZN.h = h; [ZN.cor, ZN.fx].forEach(c => { c.width = w; c.height = h; }); ZN.gf.imageSmoothingEnabled = false; return true; }
  // onde estão as 3 portas, o chão e a largura da faixa das paredes (tudo na medida das telas pequenas)
  function zonaPortas() { const K = ZN.K; let lay = null; try { lay = MASM_CENA.layout(innerWidth, innerHeight); } catch (e) {}
    ZN.portas = lay && lay.portas ? lay.portas.map(r => { const x = Math.floor((r.x - 3) / K), y = Math.floor((r.y - 3) / K); return { x, y, w: Math.ceil((r.x + r.w + 3) / K) - x, h: Math.ceil((r.y + r.h + 3) / K) - y }; }) : [];
    ZN.chao = Math.min(ZN.h - 2, lay && lay.chao ? Math.round(lay.chao / K) : Math.round(ZN.h * .82)); ZN.sw = Math.max(4, Math.round(ZN.w * (ZN.w < 160 ? .046 : .03)));
    let meia = 60; try { const n = ZN.nVidas == null ? 5 : ZN.nVidas, fil = MASM_CENA.fileiraCoracoes(n, innerWidth * .6), k = Math.max(2, Math.round(Math.min(fil.tam, 16) / 7)); meia = !n || fil.compacto ? 50 : (n * 7 * k + (n - 1) * 2 * k) / 2; } catch (e) {}   // metade da largura da fileira de corações, na conta da própria cena
    ZN.vidas = lay && lay.coracoes ? { x: lay.coracoes.x / K, y: lay.coracoes.y / K, rx: Math.max(40, (meia + 14) / .82) / K, ry: 30 / K } : null; }
  // os corações (as vidas do grupo) ficam como são: nem cor, nem sombra, nem enfeite por cima deles
  function zonaPoupaVidas(g) { const c = ZN.vidas; if (!c) return; g.save(); g.globalCompositeOperation = "destination-out"; g.translate(c.x, c.y); g.scale(c.rx / c.ry, 1);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, c.ry); gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(.82, "rgba(0,0,0,1)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(-c.ry, -c.ry, c.ry * 2, c.ry * 2); g.restore(); }
  // a tela de cor: um tom por cima de tudo, menos das 3 portas (o verde, o cinza e o vermelho delas dizem a dificuldade)
  function zonaPinta() { const g = ZN.gc, z = ZN.z; g.clearRect(0, 0, ZN.w, ZN.h); if (!z || !z.cor) return;
    g.fillStyle = z.cor; g.fillRect(0, 0, ZN.w, ZN.h); if (!ZN.comPortas) return;   // no elevador da descida não tem porta nem coração: a cor vai inteira
    const pb = ZN.portas.length ? Math.max(...ZN.portas.map(r => r.y + r.h)) : Math.round(ZN.h * .7);   // do pé das portas para baixo o tom vai ficando mais leve: é onde ficam os bichos, que assim continuam com a cor deles
    if (pb < ZN.h) { const gr = g.createLinearGradient(0, pb, 0, Math.max(pb + 2, Math.min(ZN.h, ZN.chao + 6))); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,.5)"); g.globalCompositeOperation = "destination-out"; g.fillStyle = gr; g.fillRect(0, pb, ZN.w, ZN.h - pb); g.globalCompositeOperation = "source-over"; }
    ZN.portas.forEach(r => g.clearRect(r.x, r.y, r.w, r.h)); zonaPoupaVidas(g); }
  // recorte: nada da tela de enfeites é desenhado em cima das portas
  function zonaRecorte(g) { const P = ZN.portas, w = ZN.w, h = ZN.h; if (!P.length || !ZN.comPortas) return; const py = Math.max(0, Math.min(...P.map(r => r.y))), pb = Math.min(h, Math.max(...P.map(r => r.y + r.h)));
    g.beginPath(); g.rect(0, 0, w, py); g.rect(0, pb, w, h - pb); let x = 0; P.slice().sort((a, b) => a.x - b.x).forEach(r => { if (r.x > x) g.rect(x, py, r.x - x, pb - py); x = Math.max(x, r.x + r.w); }); if (x < w) g.rect(x, py, w - x, pb - py);
    const c = ZN.vidas; if (c && c.y + c.ry < py && typeof g.ellipse === "function") { g.moveTo(c.x + c.rx, c.y); g.ellipse(c.x, c.y, c.rx, c.ry, 0, 0, Math.PI * 2); g.clip("evenodd"); } else g.clip(); }   // e nem em cima dos corações
  // enfeites parados: desenhados uma vez por zona e por tamanho de tela numa tela guardada. Ficam no teto (fora do meio, que é dos
  // corações e da placa do andar) e nas duas paredes, nunca no chão: no chão estão os bichos e as placas com os nomes.
  function zonaDeco() { const w = ZN.w, h = ZN.h, z = ZN.z.id, sw = ZN.sw, portas = ZN.portas, chao = ZN.chao, topoPorta = portas.length ? portas[0].y : Math.round(h * .4);
    const c = ZN.est || (ZN.est = document.createElement("canvas")); c.width = w; c.height = h; const g = c.getContext("2d"), R = (x, y, a, b, cor) => { g.fillStyle = cor; g.fillRect(x, y, a, b); };
    const d = ZN.deco = { pontas: [], luz: [], olhos: [], cipo: [], junta: [] };
    const onda = (i, y, p) => { const k = Math.floor(y / p), f = (y % p) / p, a = zSorte(i, k), b = zSorte(i, k + 1); return a + (b - a) * f * f * (3 - 2 * f); };   // 0..1, mudando devagar ao longo da parede
    const noTeto = x => x < w * .3 || x > w * .7, canto = y => Math.abs(2 * y / h - 1);
    if (z === "gelo") {
      for (let x = 1, i = 0; x < w - 1; i++) { const lg = 2 + Math.floor(zSorte(i, 3) * 3); if (noTeto(x)) { const al = 3 + Math.floor(zSorte(i, 7) * (w < 160 ? 8 : 13)); for (let k = 0; k < al; k++) { const l2 = Math.max(1, Math.round(lg * (1 - k / al))); R(x + Math.floor((lg - l2) / 2), k, l2, 1, k < 2 ? "#eaf6ff" : k % 3 ? "#9fd0ff" : "#c9e6ff"); } R(x + Math.floor(lg / 2), al, 1, 1, "#eaf6ff"); d.pontas.push({ x: x + Math.floor(lg / 2), y: al }); } x += lg + Math.floor(zSorte(i, 11) * 3); }
      for (let y = 0; y < h; y++) for (let lado = 0; lado < 2; lado++) { const lg = Math.round(sw * (.1 + .9 * onda(lado + 5, y, 7)) * (.3 + .7 * canto(y) * canto(y))); if (lg < 2) continue; for (let k = 0; k < lg; k++) { if (lg > 2 && k === lg - 1 && (k + y) % 2) continue; R(lado ? w - 1 - k : k, y, 1, 1, k === 0 ? "#eaf6ff" : (k + y) % 3 ? "#9fd0ff" : "#c9e6ff"); } }   // geada subindo pelas paredes
    }
    if (z === "fungos") {
      for (let y = 0; y < h; y++) for (let lado = 0; lado < 2; lado++) { const lg = Math.round(sw * .6 * onda(lado + 9, y, 5)); for (let k = 0; k < lg; k++) { if (k === lg - 1 && (k + y) % 2) continue; R(lado ? w - 1 - k : k, y, 1, 1, (k + y) % 3 ? "#2c5a27" : "#3f7a34"); } }   // musgo nas paredes
      for (let x = 0; x < w; x++) if (noTeto(x)) { const al = Math.round(2.6 * onda(17, x, 4)); for (let k = 0; k < al; k++) R(x, k, 1, 1, (k + x) % 3 ? "#2c5a27" : "#3f7a34"); }   // e no teto
      const nP = w < 160 ? 4 : 6;   // cogumelos de prateleira saindo das paredes, cada um com a sua luz
      const cog = (lado, y, r, cor) => { const l1 = Math.max(1, Math.round(r * .45)), l2 = Math.max(2, Math.round(r * .8)), l4 = Math.max(2, Math.round(r * .7)); [[l1, cor], [l2, cor], [r, cor], [l4, "#e8dcc8"]].forEach(([lg, c2], k) => R(lado ? w - lg : 0, y - 2 + k, lg, 1, c2));
        R(lado ? w - l2 : l2 - 1, y - 1, 1, 1, "#ffffff"); if (r > 3) R(lado ? w - 2 : 1, y, 1, 1, "rgba(20,10,30,.35)"); };
      for (let i = 0; i < nP * 2; i++) { const lado = i % 2, y = Math.round(h * (.17 + .62 * ((Math.floor(i / 2) + .15 + .7 * zSorte(i, 41)) / nP))), r = 3 + Math.floor(zSorte(i, 43) * (w < 160 ? 3 : 5)), cor = ["#2fd6b0", "#c06bff", "#ffd257"][(i + (i >> 1)) % 3];
        cog(lado, y, r, cor); if (zSorte(i, 47) < .5 && r > 3) cog(lado, y + 5, r - 2, cor);
        d.luz.push({ x: lado ? w - 1 : 0, y, r: r + 6, cor, fase: i * 1.7 }); }
      const nC = w < 160 ? 5 : 8;   // cipós pendurados, com um botão que brilha na ponta
      for (let i = 0; i < nC; i++) { const lado = i % 2, x = Math.round(lado ? w * (.74 + .23 * zSorte(i, 21)) : w * (.03 + .23 * zSorte(i, 21))); d.cipo.push({ x, al: 7 + Math.floor(zSorte(i, 23) * Math.min(h * .2, topoPorta * .55)), fase: i * 1.3, cor: ["#2fd6b0", "#ffd257", "#c06bff"][i % 3] }); }
    }
    if (z === "forja") {   // pedras do teto com a ponta em brasa (algumas pingam) e as juntas dos tijolos das paredes acesas
      for (let x = 2, i = 0; x < w - 2; i++) { const lg = 3 + Math.floor(zSorte(i, 3) * 4), al = 4 + Math.floor(zSorte(i, 7) * (w < 160 ? 6 : 9)); if (noTeto(x) && noTeto(x + lg) && zSorte(i, 5) < .72) { for (let k = 0; k < al; k++) { const l2 = Math.max(1, Math.round(lg * (1 - k / al))); R(x + Math.floor((lg - l2) / 2), k, l2, 1, k % 2 ? "#241512" : "#38201a"); } d.pontas.push({ x: x + Math.floor(lg / 2), y: al - 1, fase: i * 1.3, pinga: zSorte(i, 9) < .45 }); } x += lg + 1 + Math.floor(zSorte(i, 11) * 4); }
      for (let y = 4; y < h; y += 5) for (let lado = 0; lado < 2; lado++) { const fi = Math.floor(y / 5), m = onda(lado + 31, y, 13); if (m < .34) continue; const lg = Math.max(2, Math.round(sw * (.3 + .7 * zSorte(lado + 3, fi)) * (.5 + .5 * m))); d.junta.push({ lado, y, lg, m, vx: fi % 2 ? 1 : Math.min(lg - 1, 3) }); }
    }
    if (z === "abismo") {   // o teto e o fundo somem no escuro, o vazio come as paredes, e tem olhos olhando
      const rc = Math.round(Math.min(w * .42, h * .34)); [0, w].forEach(cx => { const gt = g.createRadialGradient(cx, 0, 0, cx, 0, rc); gt.addColorStop(0, "rgba(6,2,14,.8)"); gt.addColorStop(1, "rgba(6,2,14,0)"); g.fillStyle = gt; g.fillRect(cx ? w - rc : 0, 0, rc, rc); });   // escuro nos dois cantos do teto (o meio é dos corações)
      const gb = g.createLinearGradient(0, chao + 2, 0, h); gb.addColorStop(0, "rgba(6,2,14,0)"); gb.addColorStop(1, "rgba(6,2,14,.6)"); g.fillStyle = gb; g.fillRect(0, chao + 2, w, h - chao - 2);
      for (let y = 0; y < h; y++) for (let lado = 0; lado < 2; lado++) { const lg = Math.round(sw * 1.2 * (.1 + .9 * onda(lado + 13, y, 7)) * (.45 + .55 * canto(y))); for (let k = 0; k < lg; k++) R(lado ? w - 1 - k : k, y, 1, 1, k === lg - 1 ? (y % 3 ? "#5a2bd0" : "#9a6bff") : "#0b0416"); }
      const nO = w < 160 ? 3 : 5, bate = (x, y) => portas.some(r => x >= r.x - 1 && x <= r.x + r.w && y >= r.y - 1 && y <= r.y + r.h);
      for (let i = 0; i < 60 && d.olhos.length < nO; i++) { const lado = i % 2, x = Math.round(lado ? w - sw - 13 - zSorte(i, 61) * w * .16 : sw + 3 + zSorte(i, 61) * w * .16), y = Math.round(h * (.1 + zSorte(i, 63) * .62));
        if (bate(x, y) || bate(x + 10, y) || bate(x, y + 3) || bate(x + 10, y + 3) || d.olhos.some(o => Math.abs(o.y - y) < 8 && Math.abs(o.x - x) < 16)) continue; d.olhos.push({ x, y, fase: i * 2.3 }); }
    }
    zonaPoupaVidas(g);
  }
  // o que se mexe: neve, esporos, brasas, estrelas, morcegos, vaga-lumes e goteiras
  function zonaSolta(n) { const w = ZN.w, h = ZN.h, z = ZN.z.id, P = ZN.parts; P.length = 0; ZN.pingos = []; ZN.nSoltas = (ZN.nSoltas || 0) + 1; if (!n) return;
    for (let i = 0; i < n; i++) { const r = k => zSorte(i, k + 100);
      if (z === "gelo") P.push({ x: r(1) * w, y: r(2) * h, vx: (r(3) - .5) * 3, vy: 5 + r(4) * 7, t: r(5) * 9, s: r(6) < .25 ? 2 : 1, c: r(7) < .5 ? "#eaf6ff" : "#b7dcff" });
      else if (z === "fungos") P.push({ x: r(1) * w, y: r(2) * h, vx: (r(3) - .5) * 2, vy: -(2 + r(4) * 5), t: r(5) * 9, s: 1, c: r(7) < .6 ? "#b8ff9a" : "#7df0d0" });
      else if (z === "forja") P.push({ x: r(1) * w, y: r(2) * h, vx: (r(3) - .5) * 5, vy: -(9 + r(4) * 16), t: r(5) * 9, s: r(6) < .2 ? 2 : 1, c: r(7) < .5 ? "#ffb347" : "#ff5a36" });
      else if (z === "abismo") P.push({ x: r(1) * w, y: r(2) * h, vx: (r(3) - .5) * 1.5, vy: -(1 + r(4) * 3), t: r(5) * 9, s: r(6) < .15 ? 2 : 1, c: r(7) < .5 ? "#d9c2ff" : "#9a6bff" });
      else if (i < 3) P.push({ x: r(1) * w, y: h * (.12 + r(2) * .3), vx: (r(3) < .5 ? -1 : 1) * (18 + r(4) * 14), vy: 0, t: r(5) * 9, s: 0, c: "#1b141c", morcego: true, espera: 2 + i * 5 + r(6) * 6 }); }
    if (z === "fungos") for (let i = 0; i < 5; i++) P.push({ vaga: true, cx: w * (.12 + .76 * zSorte(i, 201)), cy: h * (.16 + .5 * zSorte(i, 203)), ax: 6 + 10 * zSorte(i, 205), ay: 4 + 8 * zSorte(i, 207), t: i * 2.1, c: "#eaff8a" });
    if (z === "forja") ZN.deco.pontas.filter(p => p.pinga).forEach((p, i) => ZN.pingos.push({ x: p.x, y0: p.y + 1, y: p.y + 1, vy: 0, espera: 1 + i * 1.7 + zSorte(i, 211) * 3, c: "#ffd257", c2: "#ff5a36", g: 70, pausa: 4 }));
    if (z === "calabouco") [.21, .79].forEach((f, i) => ZN.pingos.push({ x: Math.round(w * f), y0: 0, y: 0, vy: 0, espera: 2 + i * 3.1, c: "#9cc9e6", c2: "#5e93b5", g: 90, pausa: 5 }));
  }
  function zonaQuadro(agora) {
    ZN.raf = 0; if (!ZN.ok) return;
    try { const tipo = (window.MASM_CENA && MASM_CENA.tipo && MASM_CENA.tipo()) || null, raiz = el("masmCena"), visivel = !!raiz && raiz.style.display !== "none" && !raiz.classList.contains("hide") && (tipo === "juntos" || tipo === "desce");
      if (!visivel || !ZN.z) { ZN.cor.style.display = ZN.fx.style.display = "none"; ZN.ativa = false; ZN.nomeEl.classList.remove("on"); ZN.ult = ZN.visto = agora;
        if (tipo) { ZN.raf = 1; ZN.tmo = setTimeout(() => { ZN.tmo = 0; zonaQuadro(performance.now()); }, 400); }   // outra cena da masmorra (floresta, castelo): espia de novo daqui a pouco. Masmorra parada: o laço para e só volta no próximo andar
        return; }
      if (!ZN.ativa) { ZN.ativa = true; ZN.fx.style.display = "block"; ZN.visto = agora; ZN.lento = 0; }
      // aparelho engasgando (menos de ~20 quadros por segundo durante 3 s seguidos): fica só a cor simples e os enfeites parados
      const passo = agora - ZN.visto; ZN.visto = agora; if (!ZN.leve && passo < 400) { ZN.lento = passo > 50 ? ZN.lento + passo : 0; if (ZN.lento > 3000) ZN.leve = true; }
      ZN.cor.style.display = ZN.leve || document.body.classList.contains("masmLuta") ? "none" : "block";   // no modo leve a tela de cor sai (a mistura de cor é a parte cara); ficam os enfeites, parados
      zonaMede(); const parado = calmo() || ZN.leve, comPortas = tipo === "juntos", chave = ZN.z.id + "|" + ZN.w + "x" + ZN.h + "|" + (parado ? 1 : 0), chaveCor = chave + "|" + (comPortas ? 1 : 0) + "|" + ZN.nVidas;
      if (chave !== ZN.chave) { ZN.chave = chave; ZN.chaveCor = ""; zonaPortas(); zonaDeco(); zonaSolta(parado ? 0 : (ZN.w < 160 ? 26 : 44)); ZN.ult = 0; }   // zona, tamanho da tela ou "menos animação" mudou: enfeites e partículas novos
      if (chaveCor !== ZN.chaveCor) { ZN.chaveCor = chaveCor; ZN.comPortas = comPortas; zonaPortas(); zonaPinta(); }   // sala das portas <-> elevador, ou nº de corações: só a cor é repintada
      if (agora - ZN.ult < (ZN.leve ? 120 : 30)) { ZN.raf = requestAnimationFrame(zonaQuadro); return; }
      const dt = Math.min(.1, (agora - ZN.ult) / 1000); ZN.ult = agora; ZN.quadros++;
      const g = ZN.gf, w = ZN.w, h = ZN.h, z = ZN.z.id, d = ZN.deco, t = agora / 1000, quieto = calmo() || ZN.leve, R = (x, y, a, b, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), a, b); };
      const halo = (x, y, r, cor, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, cor); gr.addColorStop(1, zSem(cor)); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
      const naPorta = (x, y) => ZN.portas.some(r => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, w, h); g.save(); zonaRecorte(g); if (ZN.est) g.drawImage(ZN.est, 0, 0);
      if (z === "gelo" && !quieto) {   // o gelo pisca
        for (let i = 0; i < 4; i++) { const e = d.pontas[(Math.floor(t * .7) + i * 5) % Math.max(1, d.pontas.length)]; if (e && Math.sin(t * 6 + i * 2) > .6) { R(e.x, e.y, 1, 1, "#ffffff"); g.globalAlpha = .5; R(e.x - 1, e.y - 1, 3, 1, "#ffffff"); g.globalAlpha = 1; } }
        for (let i = 0; i < 6; i++) { const y = Math.floor(zSorte(i, Math.floor(t * .8 + i * .37)) * h), lado = i % 2; if (Math.sin(t * 7 + i) > .5) R(lado ? w - 1 - (i % 3) : i % 3, y, 1, 1, "#ffffff"); } }
      if (z === "fungos") {
        d.luz.forEach(e => halo(e.x, e.y, e.r, e.cor, .3 * (quieto ? .7 : .55 + .45 * Math.sin(t * 1.6 + e.fase))));
        d.cipo.forEach(e => { const bal = quieto ? 0 : Math.sin(t * .9 + e.fase) * 2; let x = e.x;
          for (let k = 0; k < e.al; k++) { x = e.x + Math.round(bal * (k / e.al) * (k / e.al)); R(x, k, 1, 1, k % 4 === 3 ? "#4c8f3c" : "#2f6a2a"); if (k % 4 === 1 && k < e.al - 2) { const s = (k >> 2) % 2 ? 1 : -1; R(x + s, k, 1, 1, "#5fa644"); R(x + 2 * s, k + 1, 1, 1, "#3f7a34"); } }
          halo(x, e.al, 5, e.cor, .35 * (quieto ? .7 : .5 + .5 * Math.sin(t * 2 + e.fase * 2))); R(x - 1, e.al - 1, 2, 2, e.cor); R(x - 1, e.al - 1, 1, 1, "#ffffff"); }); }
      if (z === "forja") {   // o calor sobe do chão, as juntas dos tijolos pulsam de baixo para cima, as pontas do teto ficam em brasa
        const pul = quieto ? .8 : .75 + .25 * Math.sin(t * 2.2), topo = Math.max(0, ZN.chao - Math.round(h * .12)), gr = g.createLinearGradient(0, topo, 0, h); gr.addColorStop(0, "rgba(255,90,30,0)"); gr.addColorStop(.45, `rgba(255,100,30,${.16 * pul})`); gr.addColorStop(1, `rgba(255,140,40,${.5 * pul})`); g.fillStyle = gr; g.fillRect(0, topo, w, h - topo);
        d.junta.forEach(e => { const b = quieto ? .7 : .5 + .5 * Math.sin(t * 1.7 + e.y * .16 + e.lado), x0 = e.lado ? w - e.lg : 0; g.globalAlpha = .25 * b * e.m; R(x0, e.y - 1, e.lg, 3, "#ff5a36"); g.globalAlpha = (.3 + .7 * b) * (.45 + .55 * e.m); R(x0, e.y, e.lg, 1, b > .8 ? "#ffd257" : "#ff7a2a"); R(e.lado ? w - 1 - e.vx : e.vx, e.y - 4, 1, 4, "#e2521c"); g.globalAlpha = 1; });
        d.pontas.forEach(e => { const b = quieto ? .7 : .5 + .5 * Math.sin(t * 2.6 + e.fase); halo(e.x, e.y, 4, "#ff7a2a", .45 * b); R(e.x, e.y, 1, 1, b > .6 ? "#ffd257" : "#ff7a2a"); R(e.x, e.y - 1, 1, 1, "#e2521c"); }); }
      if (z === "abismo") {
        d.olhos.forEach(e => { const f = quieto ? 2 : (t * .4 + e.fase) % 7, fechado = f < 1 || (f > 3.9 && f < 4.05), olha = quieto ? 1 : 1 + (Math.sin(t * .6 + e.fase) > 0 ? 1 : 0); halo(e.x + 5, e.y + 1, 9, "#ffd257", fechado ? .05 : .22);
          [0, 6].forEach(dx => { if (fechado) { R(e.x + dx, e.y + 1, 4, 1, "#6b4a12"); return; } R(e.x + dx + 1, e.y, 2, 1, "#ffe066"); R(e.x + dx, e.y + 1, 4, 1, "#fff0a0"); R(e.x + dx + 1, e.y + 2, 2, 1, "#ffe066"); R(e.x + dx + olha, e.y, 1, 3, "#1a0626"); }); });
        if (!quieto) for (let i = 0; i < 5; i++) { const y = Math.floor(zSorte(i, Math.floor(t * 1.3 + i * .41)) * h), lado = i % 2, k = Math.floor(zSorte(i, y) * ZN.sw * .8); if (Math.sin(t * 9 + i * 1.7) > .55) R(lado ? w - 1 - k : k, y, 1, 1, "#c9a6ff"); } }
      for (const p of ZN.pingos) {   // goteira (calabouço) e pingo de metal derretido (forja): junta, cai e espirra
        if (p.resp > 0) { p.resp -= dt; const k = 1 - Math.max(0, p.resp) / .3, sobe = Math.round(4 * k * (1 - k) * 3); g.globalAlpha = Math.max(0, 1 - k); R(p.x - 1 - Math.round(k * 2), p.ry - sobe, 1, 1, p.c); R(p.x + 1 + Math.round(k * 2), p.ry - sobe, 1, 1, p.c); R(p.x, p.ry - sobe - 1, 1, 1, p.c2); g.globalAlpha = 1; }
        if (p.espera > 0) { p.espera -= dt; if (p.espera < .9) R(p.x, p.y0, 1, p.espera < .4 ? 2 : 1, p.c); continue; }
        p.vy += p.g * dt; p.y += p.vy * dt;
        if (p.y >= ZN.chao || naPorta(p.x, p.y + 1)) { p.resp = .3; p.ry = Math.min(ZN.chao, Math.round(p.y)) - 1; p.y = p.y0; p.vy = 0; p.espera = p.pausa * (.6 + zSorte(Math.floor(t * 7), p.x) * .9); continue; }
        R(p.x, p.y - 2, 1, 2, p.c2); R(p.x, p.y, 1, 2, p.c); }
      for (const p of ZN.parts) { p.t += dt;
        if (p.vaga) { const x = p.cx + Math.sin(p.t * .5) * p.ax + Math.sin(p.t * 1.3) * 2, y = p.cy + Math.cos(p.t * .37) * p.ay, b = Math.max(0, Math.sin(p.t * 2.4)); if (b > .05) { halo(Math.round(x), Math.round(y), 4, p.c, .4 * b); g.globalAlpha = b; R(x, y, 1, 1, p.c); g.globalAlpha = 1; } continue; }
        if (p.morcego) { if (p.espera > 0) { p.espera -= dt; continue; } p.x += p.vx * dt; const y = p.y + Math.sin(p.t * 3) * 3, asa = Math.sin(p.t * 16) > 0;
          if (p.x < -8 || p.x > w + 8) { p.espera = 6 + zSorte(Math.floor(t), 91) * 10; p.vx = -p.vx; p.x = p.vx > 0 ? -6 : w + 6; p.y = h * (.1 + zSorte(Math.floor(t), 93) * .3); continue; }
          R(p.x, y, 2, 1, p.c); R(p.x - 2, y + (asa ? -1 : 0), 2, 1, p.c); R(p.x + 2, y + (asa ? -1 : 0), 2, 1, p.c); R(p.x - 3, y + (asa ? -2 : 1), 1, 1, p.c); R(p.x + 4, y + (asa ? -2 : 1), 1, 1, p.c); continue; }
        p.x += (p.vx + Math.sin(p.t * 1.3) * 2) * dt; p.y += p.vy * dt; if (p.y > h + 2) { p.y = -2; p.x = zSorte(Math.floor(t * 10), p.t | 0) * w; } if (p.y < -2) { p.y = h + 2; p.x = zSorte(Math.floor(t * 10), p.t | 0) * w; } if (p.x < -2) p.x = w + 1; if (p.x > w + 2) p.x = -1;
        g.globalAlpha = z === "forja" ? .55 + .45 * Math.sin(p.t * 9) * Math.sin(p.t * 9) : z === "abismo" ? .35 + .5 * Math.abs(Math.sin(p.t * 1.1)) : .8; R(p.x, p.y, p.s, p.s, p.c); g.globalAlpha = 1; }
      g.restore();
    } catch (e) { ZN.ok = false; console.error("[modos-mais] zonas da masmorra", e); try { ZN.cor.remove(); ZN.fx.remove(); ZN.nomeEl.remove(); } catch (e2) {} return; }
    ZN.raf = requestAnimationFrame(zonaQuadro);
  }
  function zonaEntra(andar, o) { if (!ZN.ok || !zonaTelas()) return; if (o && o.chefe && o.chefe.mesa) { ZN.z = null; ZN.andar = andar; return; }   /* 24/12: cada chefão já tem o seu lugar (masmorra-lugares.js) */ if (o && "vidas" in o) ZN.nVidas = o.inf ? 0 : Math.max(o.vidasMax || 0, o.vidas || 0); const z = ZN.forcada || zonaDoAndar(andar), mudou = !ZN.z || ZN.z.id !== z.id; ZN.andar = andar; ZN.z = z;
    if (mudou && (andar > 1 || ZN.forcada) && !(o && o.chefe)) { const n = ZN.nomeEl, cor = z.cor ? z.cor.replace(/[\d.]+\)$/, "1)") : "#f2a93b"; n.style.setProperty("--zc", cor); n.innerHTML = `<b>${z.icone} ${z.nome[pt() ? 0 : 1]}</b><small>${pt() ? "andar" : "floor"} ${andar}</small>`; n.classList.remove("on"); void n.offsetWidth; n.classList.add("on"); }
    if (ZN.tmo) { clearTimeout(ZN.tmo); ZN.tmo = 0; ZN.raf = 0; }
    if (!ZN.raf) { ZN.ult = ZN.visto = performance.now(); ZN.raf = requestAnimationFrame(zonaQuadro); } }
  function zonaLiga() { if (!window.MASM_CENA || typeof MASM_CENA.andar !== "function" || typeof MASM_CENA.layout !== "function" || typeof MASM_CENA.tipo !== "function") return;
    try { if (localStorage.getItem("tpSemZonas") === "1") return; } catch (e) {}   // chave para desligar num aparelho: localStorage.tpSemZonas = "1"
    const a0 = MASM_CENA.andar; MASM_CENA.andar = function (o) { const x = a0.apply(this, arguments); try { zonaEntra((o && o.andar) || 1, o); } catch (e) { console.error("[modos-mais] zona", e); } return x; };
    if (typeof MASM_CENA.novaPartida === "function") { const n0 = MASM_CENA.novaPartida; MASM_CENA.novaPartida = function () { ZN.z = null; ZN.andar = 0; return n0.apply(this, arguments); }; }
    window.TP_ZONA = { zona: () => ZN.z && ZN.z.id, andar: () => ZN.andar, quadros: () => ZN.quadros, ativa: () => !!ZN.ativa, ok: () => ZN.ok, rodando: () => !!ZN.raf, vidas: () => ZN.vidas && { ...ZN.vidas }, partes: () => ZN.parts.length, pingos: () => ZN.pingos.length, deAndar: a => zonaDoAndar(a).id, portas: () => ZN.portas.map(r => ({ ...r })), K: () => ZN.K,
      leve: v => { if (v != null) { ZN.leve = !!v; ZN.lento = 0; } return ZN.leve; }, comPortas: () => !!ZN.comPortas, soltas: () => ZN.nSoltas || 0, forca: id => { ZN.forcada = ZONAS.find(z => z.id === id) || null; if (ZN.andar) zonaEntra(ZN.andar); }, n: ZONAS.length };
  }

  function liga() {
    if (typeof window.oTela !== "function" || typeof window.oLimpaCena !== "function") return;   // versão do jogo sem os modos online
    try { estilo(); } catch (e) { console.error("[modos-mais] estilo", e); return; }
    try { lobbyLiga(); } catch (e) { console.error("[modos-mais] lobby", e); }
    try { chipsLiga(); } catch (e) { console.error("[modos-mais] respostas usadas", e); }
    try { podioLiga(); } catch (e) { console.error("[modos-mais] pódio", e); }
    try { firmeLiga(); } catch (e) { console.error("[modos-mais] sala firme", e); }
    try { zonaLiga(); } catch (e) { console.error("[modos-mais] zonas da masmorra", e); }
    const fechaTut = () => { try { const t = el("v6tut"), p = el("v6tutPula"); if (t && p && !t.classList.contains("hide")) p.click(); const h = el("howP"); if (h && !h.classList.contains("hide")) h.classList.add("hide"); } catch (e) {} };
    embrulha("oTela", o => function (r) { const x = o.apply(this, arguments); try { najaDepois(r); } catch (e) { console.error("[modos-mais] naja", e); } return x; });
    embrulha("oEntraNaToca", o => function () { fechaTut(); const x = o.apply(this, arguments); try { eraMinha = false; dica("naja", 9); tocaLiga(); } catch (e) {} return x; });
    embrulha("oEntraCena", o => function () { fechaTut(); return o.apply(this, arguments); });
    embrulha("corridaEntra", o => function (g) { const x = o.apply(this, arguments); try { resumo = null; avisou30 = null; const falta = (g.t0 - FB.now()) / 1000; if (!ON.rapido) dica(ON.solo ? "masmSo" : "masm", ON.solo ? Math.max(3.5, falta - .3) : Math.max(3.5, Math.min(10, falta + 2.5))); } catch (e) {} return x; });
    embrulha("masmEscolhe", o => function () { const x = o.apply(this, arguments); if (x !== false) fechaDica(); return x; });
    embrulha("oFimTela", o => function (r) {
      try { anota(); } catch (e) {}
      const x = o.apply(this, arguments);
      try { const velho = el("mmResumo"), g = r.game, vale = resumo && g && g.modo === "corrida" && resumo.gid === g.gid && !el("oFim").classList.contains("hide"), txt = vale ? T().resumo(resumo.a, resumo.n, resumo.m, resumo.t, resumo.ch) : "";
        if (!vale) { if (velho) velho.remove(); } else if (!velho) { const p = document.createElement("p"); p.id = "mmResumo"; p.textContent = txt; el("oFimList").insertAdjacentElement("afterend", p); } else if (velho.textContent !== txt) velho.textContent = txt; } catch (e) {}
      return x; });
    embrulha("oLimpaCena", o => function () { const x = o.apply(this, arguments); try { fechaDica(); document.body.classList.remove("mmPortas", "mmUrg", "najaMinha"); eraMinha = false; eraFase = ""; clarao = 0; const v = el("mmAviso"); if (v) v.remove(); } catch (e) {} return x; });
    setInterval(() => { try { passo(); } catch (e) {} }, 200);
    addEventListener("resize", () => { placasK = ""; });
  }
  if (document.readyState === "complete") liga(); else addEventListener("DOMContentLoaded", liga);   // 23/12: era no "load", que agora espera as perguntas
})();
