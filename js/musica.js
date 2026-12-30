/* ================= 22/12: MÚSICA (pedido do quito) =================
   Toca tudo na hora, nota por nota, sem baixar nenhum arquivo de áudio. Cada parte do jogo tem um tema próprio, e a
   música troca sozinha conforme a toupeira desce:
     menu · terra e pedra (baião) · fósseis e cavernas · rio, gelo e cristais · magma e rocha-mãe · núcleo · outro lado · Masmorra
   A Velocidade usa o tema do núcleo. A Naja Party e a Roda da Toca ficam SEM música de propósito: lá o chocalho da naja é o aviso.
   Liga e desliga no menu ☰ ("MÚSICA"), separado do botão de som. Pra tirar do jogo: MUSICA_LIGADA = false.

   Como mexer num tema (TEMAS):
     bpm = velocidade · ac = um acorde por compasso · mel = a melodia, um texto por compasso, "nota/duração" (16 = compasso inteiro, "-" = pausa)
     baixo / arp / bumbo / caixa / prato = 16 casas por compasso ("." = nada). baixo: r = nota do acorde, 5 = quinta, 8 = oitava.
     arp: 0 a 3 = qual nota do acorde. fundo = barulho do lugar. gota = de vez em quando pinga água.
   Cada tema passa 4 vezes pelos compassos antes de repetir: sem melodia, com melodia, melodia com sino e sem bateria, com melodia. */
const MUSICA_LIGADA = true, MUSICA_VOL = 1.5;
var MUSICA = (() => {
  const TEMAS = {
    menu: { bpm:88, t:0, ac:["C","Am","F","G","C","Em","F","G"], arp:"0...2...1...2...", baixo:"r.......5.......", inst:"marimba", eco:.35, prato:"....x.......x...",
      mel:["E5/4 G5/4 C6/6 B5/2","A5/6 G5/2 E5/8","F5/4 A5/4 G5/4 E5/4","D5/12 -/4","E5/4 G5/4 C6/6 D6/2","B5/6 G5/2 E5/8","F5/4 E5/4 D5/4 C5/4","D5/8 G4/4 B4/4"] },
    terra: { bpm:104, t:7, ac:["G","G","F","C","G","F","C","G"], arp:"0..1..2.0..1..2.", baixo:"r..r..5.r..r..5.", inst:"sanfona", eco:.12, bumbo:"x..x....x..x....", caixa:"......x.......x.", prato:"x.xxx.xxx.xxx.xx",
      mel:["D5/3 B4/3 D5/2 E5/3 D5/3 B4/2","G4/3 B4/3 D5/2 F5/6 D5/2","C5/3 A4/3 C5/2 F5/3 E5/3 C5/2","E5/6 D5/2 C5/4 B4/2 A4/2","D5/3 B4/3 D5/2 G5/3 F5/3 D5/2","C5/3 F5/3 A5/2 G5/3 F5/3 C5/2","E5/3 C5/3 E5/2 G5/2 E5/2 D5/2 C5/2","B4/3 A4/3 B4/2 G4/8"] },
    caverna: { bpm:76, t:5, ac:["Dm","Dm","Bb","A","Dm","Gm","Bb","A"], arp:"0.....1.....2...", baixo:"r...........5...", inst:"flauta", eco:.7, bumbo:"x...............", fundo:[260, .05], gota:.12,
      mel:["A5/6 F5/2 D5/8","-/4 E5/4 F5/8","D5/6 F5/2 Bb5/8","A5/4 G5/4 E5/4 C#5/4","D5/6 E5/2 F5/8","G5/6 Bb5/2 D6/8","F5/6 D5/2 Bb4/8","A4/8 C#5/8"] },
    agua: { bpm:84, t:4, ac:["E","F#","C#m","B","A","E","F#m","B"], arp:"0.1.2.3.2.1.2.1.", baixo:"r.......r...5...", inst:"sino", eco:.6, prato:"........x.......", fundo:[620, .05], gota:.08,
      mel:["B5/8 G#5/4 F#5/4","A#5/8 F#5/8","G#5/6 E5/2 B5/8","F#5/12 -/4","C#6/8 B5/4 G#5/4","B5/8 E5/8","A5/4 G#5/4 F#5/4 C#5/4","D#5/8 F#5/8"] },
    magma: { bpm:116, t:7, ac:["Em","F","Em","Dm","Em","F","G","B"], arp:"0...1...0...2...", baixo:"r.r.r.r.r.r.r.8.", inst:"corneta", eco:.2, bumbo:"x.....x.x.......", caixa:"....x.......x..x", prato:"..x...x...x...x.", fundo:[110, .16],
      mel:["E5/4 F5/2 E5/2 D5/4 B4/4","C5/6 A4/2 F5/8","E5/4 G5/2 F5/2 E5/4 B4/4","D5/6 F5/2 A5/8","B5/4 C6/2 B5/2 G5/4 E5/4","A5/6 F5/2 C5/8","D5/4 G5/4 B5/4 D6/4","D#5/8 F#5/4 B4/4"] },
    nucleo: { bpm:126, t:0, ac:["Am","F","C","G","Am","F","G","E"], arp:"0.1.2.1.0.1.2.1.", baixo:"r..r..r.r..r..8.", inst:"corneta", eco:.25, bumbo:"x...x...x...x...", caixa:"....x.......x...", prato:"..x...x...x...x.", fundo:[140, .12],
      mel:["A4/4 C5/2 E5/2 A5/8","G5/4 F5/2 A5/2 C6/8","G5/6 E5/2 C5/4 E5/4","D5/6 B4/2 G4/8","A5/4 B5/2 C6/2 E6/8","C6/6 A5/2 F5/8","B5/4 D6/4 B5/4 G5/4","G#5/8 E5/8"] },
    ceu: { bpm:72, t:2, ac:["D","G","Bm","A","D","G","Em","A"], arp:"0.1.2.3.2.1.....", baixo:"r...............", inst:"flauta", eco:.6, fundo:[900, .04],
      mel:["F#5/8 A5/8","B5/6 A5/2 G5/8","D6/8 C#6/4 B5/4","E5/12 -/4","F#5/8 A5/4 D6/4","D6/6 B5/2 G5/8","G5/8 F#5/4 E5/4","C#5/8 E5/8"] },
    masmorra: { bpm:92, t:5, ac:["Dm","C","Dm","G","Dm","F","C","Am"], arp:"0.2.1.2.0.2.1.2.", baixo:"r.......5...r...", inst:"flauta", arpInst:"cravo", eco:.45, bumbo:"x.......x.x.....", caixa:"............x...", fundo:[200, .06], gota:.05,
      mel:["D5/4 E5/2 F5/2 E5/4 D5/4","C5/4 E5/4 G5/8","A5/4 G5/2 F5/2 E5/4 D5/4","B4/8 D5/8","A5/6 B5/2 A5/4 F5/4","G5/4 F5/2 A5/2 C6/8","G5/4 E5/4 C5/4 E5/4","E5/4 C5/4 A4/8"] }
  };
  const TEMA_DA_CAMADA = ["terra", "terra", "caverna", "caverna", "agua", "agua", "agua", "magma", "magma", "nucleo", "ceu"];
  const FORMA = [0, 1, 2, 1];   // 0 = sem melodia · 1 = com melodia · 2 = melodia no sino, sem bateria

  /* ---------- notas ---------- */
  const SEMI = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 }, hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const semi = n => SEMI[n[0]] + (n[1] === "#" ? 1 : n[1] === "b" ? -1 : 0);
  const midi = n => semi(n) + 12 * (+n.slice(-1) + 1);
  function acorde(nome) { const m = nome.endsWith("m"), r = semi(nome); return { grave: 36 + (r < 4 ? r + 12 : r), notas: [0, m ? 3 : 4, 7, 12].map(i => 55 + (r - 7 + 12) % 12 + i) }; }
  Object.values(TEMAS).forEach(T => { T.acs = T.ac.map(acorde); T.ev = {};   // melodia: casa -> [nota, duração]
    T.mel.forEach((c, b) => { let p = b * 16; c.split(" ").forEach(x => { const [n, d] = x.split("/"); if (n !== "-") T.ev[p] = [midi(n), +d]; p += +d; }); }); });

  /* ---------- instrumentos (E = onde tocar: { ac, sai, eco, chiado }) ---------- */
  function voz(E, f, t, dur, vol, tipo, o = {}) {
    const { ac } = E, s = ac.createOscillator(), g = ac.createGain(), at = o.at || .006; let fim = g;
    s.type = tipo; s.frequency.setValueAtTime(f, t); if (o.f2) s.frequency.exponentialRampToValueAtTime(o.f2, t + dur); if (o.det) s.detune.value = o.det;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + at);
    if (o.seg) { g.gain.setValueAtTime(vol, t + Math.max(at, dur * .7)); }   // nota segurada (sopro) em vez de batida
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    if (o.corte) { const q = ac.createBiquadFilter(); q.type = "lowpass"; q.frequency.value = o.corte; s.connect(q); q.connect(g); } else s.connect(g);
    fim.connect(E.sai); if (E.eco && !o.seco) fim.connect(E.eco); s.start(t); s.stop(t + dur + .03);
  }
  function chia(E, t, dur, vol, freq, tipo = "highpass") { const { ac } = E, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = E.chiado; f.type = tipo; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(E.sai); s.start(t, Math.random() * .5); s.stop(t + dur + .02); }
  const INST = {
    marimba: (E, f, t, d, v) => { voz(E, f, t, Math.min(1, d + .35), v * 1.1, "sine"); voz(E, f * 4, t, .12, v * .3, "sine", { seco: 1 }); },
    sino: (E, f, t, d, v) => { voz(E, f, t, d + .9, v, "sine"); voz(E, f * 2.76, t, .4, v * .2, "sine"); },
    flauta: (E, f, t, d, v) => { voz(E, f, t, d, v * 1.05, "triangle", { at: .05, seg: 1 }); voz(E, f, t, d, v * .35, "sine", { at: .08, seg: 1, det: 7 }); },
    sanfona: (E, f, t, d, v) => { voz(E, f, t, d * .95, v * .38, "sawtooth", { at: .025, seg: 1, corte: 2300, det: -6 }); voz(E, f, t, d * .95, v * .38, "sawtooth", { at: .025, seg: 1, corte: 2300, det: 7 }); },
    corneta: (E, f, t, d, v) => { voz(E, f, t, d * .92, v * .42, "sawtooth", { at: .02, seg: 1, corte: 1700 }); voz(E, f / 2, t, d * .92, v * .4, "triangle", { at: .02, seg: 1 }); },
    cravo: (E, f, t, d, v) => voz(E, f, t, .32, v * .6, "sawtooth", { corte: 2600 })
  };
  // toca uma casa (1/16 de compasso) do tema
  function casa(E, T, n, t) {
    const s = 60 / T.bpm / 4, total = T.ac.length * 16, volta = FORMA[(n / total | 0) % FORMA.length], p = n % total, i = p % 16, A = T.acs[p / 16 | 0], tem = (x, c) => x && x[i] === c;
    const b = T.baixo[i]; if (b !== ".") voz(E, hz(A.grave + (b === "5" ? 7 : b === "8" ? 12 : 0)), t, s * 3.2, .24, "triangle", { seco: 1, at: .012 });
    const a = T.arp[i]; if (a !== ".") INST[T.arpInst || (T.inst === "sino" ? "sino" : "marimba")](E, hz(A.notas[+a]), t, s * 2, volta ? .06 : .085);
    const m = T.ev[p]; if (m && volta) INST[volta === 2 ? "sino" : T.inst](E, hz(m[0]), t, m[1] * s, .11);
    if (volta !== 2) {
      if (tem(T.bumbo, "x")) voz(E, 120, t, .16, .3, "sine", { f2: 42, seco: 1 });
      if (tem(T.caixa, "x")) chia(E, t, .1, .09, 1400, "bandpass");
      if (tem(T.prato, "x")) chia(E, t, .035, i % 4 ? .018 : .03, 7000);
    }
    if (T.gota && i % 4 === 2 && Math.random() < T.gota) voz(E, 700 + Math.random() * 600, t, .12, .05, "sine", { f2: 1700 });
  }
  // abre um "canal" pro tema: tudo dele passa aqui, então dá pra sumir com ele aos poucos
  function canal(M, T, destino) {
    const { ac } = M, sai = ac.createGain(), eco = ac.createGain(), d = ac.createDelay(1), f = ac.createBiquadFilter(), r = ac.createGain();
    eco.gain.value = T.eco; d.delayTime.value = Math.min(.9, 60 / T.bpm * .75); f.type = "lowpass"; f.frequency.value = 2400; r.gain.value = .4;
    eco.connect(d); d.connect(f); f.connect(sai); f.connect(r); r.connect(d); sai.connect(destino);
    const E = { ac, sai, eco, chiado: M.chiado, nos: [sai, eco, d, f, r], solta: null };
    if (T.fundo) { const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = M.chiado; s.loop = true; q.type = "lowpass"; q.frequency.value = T.fundo[0]; g.gain.value = T.fundo[1];
      s.connect(q); q.connect(g); g.connect(sai); s.start(); E.solta = s; E.nos.push(q, g); }
    return E;
  }

  /* ---------- o que tocar agora ---------- */
  const emVel = () => { try { const g = ON && ON.room && ON.room.game; return !!g && (g.modo === "vel1" || g.modo === "vel2"); } catch (e) { return false; } };
  function escolhe() {
    try {
      if (!MUSICA_LIGADA || !CFG.som || CFG.musica === false || document.hidden) return null;
      // 27/12: modo de sala novo (palco) diz o tema dele (null = sem música). 28/12: subiu pra antes do "menu", porque nesses modos o mode continua "title" e a música ficava sendo a do menu
      if (typeof window.TP_TEMA === "function") { const x = window.TP_TEMA(); if (x !== undefined) return x && TEMAS[x] ? x : null; }
      if (mode === "title") return "menu";
      if (mode === "up") return atual;   // voltando pra superfície: segue a mesma música até a tela fechar
      if (["online", "party", "bitten"].includes(mode) || document.body.classList.contains("party")) return null;
      if (race) return "masmorra";
      // 27/12 (pedido do Mateus: "o som ainda desaparece e aparece do nada"): na Velocidade o tema caía pra "terra" entre uma pergunta e outra
      // (mode "velEsp" e a tela do resultado não estavam aqui), então a música sumia e recomeçava do zero a cada pergunta. Agora vale a partida inteira.
      if (mode === "vel" || mode === "velWait" || document.body.classList.contains("velcena") || (mode === "velEsp" && !document.body.classList.contains("lado") && emVel())) return "nucleo";
      if (!started) return "menu";
      return TEMA_DA_CAMADA[layerAt(Math.max(0, moleD))] || "terra";
    } catch (e) { return null; }
  }

  /* ---------- o maestro: a cada 100 ms marca as notas do próximo meio segundo ---------- */
  // 27/12: as notas eram marcadas só meio segundo à frente. Quando a tela trava mais que isso (montar a sala de um chefão, abrir um cenário,
  // celular fraco), as notas acabam e a música some até a tela voltar. Com FOLGA_S segundos marcados à frente, uma travada desse tamanho não corta nada.
  // Trocar de tema, abaixar e desligar continuam na hora: quem faz isso é o volume do canal, não as notas.
  const FOLGA_S = 4, DEBUG = /[?&]somdebug=1/.test(location.search);
  let bus = null, atual = null, E = null, n = 0, prox = 0, ate = 0, cand = null, desde = 0;
  function para() { if (!E) return; const X = E, t = X.ac.currentTime; E = null; atual = null;
    X.sai.gain.cancelScheduledValues(t); X.sai.gain.setValueAtTime(X.sai.gain.value, t); X.sai.gain.linearRampToValueAtTime(0, t + .9);
    setTimeout(() => { try { if (X.solta) X.solta.stop(); X.nos.forEach(k => k.disconnect()); } catch (e) {} }, 1600); }
  function volume(ac) { let v = MUSICA_VOL; if (typeof CFG.volMus === "number" && isFinite(CFG.volMus)) v *= Math.min(1, Math.max(0, CFG.volMus));   // 29/12: volume da música das Configurações (js/som-painel.js)
    if (mode === "ask" || mode === "check") v *= .7; if (ac.currentTime < ate) v *= .3; return v; }   // mais baixa enquanto pensa e quando toca a vitória
  function passo() {
    const M = SOM.motor(); if (!M || M.ac.state !== "running") return;
    const { ac } = M; let quer = escolhe();
    if (quer !== cand) { cand = quer; desde = ac.currentTime; }
    if (quer && atual && ac.currentTime - desde < .6) quer = atual;   // atravessando camadas depressa: só troca quando fica um pouco na nova
    if (!bus) { bus = ac.createGain(); bus.gain.value = MUSICA_VOL; bus.connect(M.mestre); }
    bus.gain.setTargetAtTime(volume(ac), ac.currentTime, .12);
    if (DEBUG && quer !== atual) console.log("[som] tema:", atual, "->", quer, "| mode:", (() => { try { return mode; } catch (e) { return "?"; } })(), "| aba escondida:", document.hidden);
    if (quer !== atual) { para(); if (quer) { atual = quer; E = canal(M, TEMAS[quer], bus); E.sai.gain.setValueAtTime(0, ac.currentTime); E.sai.gain.linearRampToValueAtTime(1, ac.currentTime + 1); n = 0; prox = ac.currentTime + .25; } }
    if (!E) return;
    const T = TEMAS[atual], s = 60 / T.bpm / 4;
    if (prox < ac.currentTime - .05) { const f = Math.ceil((ac.currentTime + .05 - prox) / s); n += f; prox += f * s; }   // o celular travou um pouco: pula as casas perdidas, sem despejar tudo junto
    while (prox < ac.currentTime + FOLGA_S) { casa(E, T, n++, prox); prox += s; }
    if (DEBUG && prox - ac.currentTime < .15) console.log("[som] música quase sem notas marcadas (a tela travou?)", atual, (prox - ac.currentTime).toFixed(2));
  }
  setInterval(() => { try { passo(); } catch (e) { if (DEBUG) console.log("[som] erro no maestro", e); } }, 100);
  if (DEBUG) { let ue = "", uv = -1; setInterval(() => { try { const M = SOM.motor(), e = M ? M.ac.state : "sem motor", v = M && bus ? Math.round(volume(M.ac) * 100) / 100 : -1;
      if (e !== ue) { console.log("[som] motor de áudio:", ue || "(início)", "->", e); ue = e; } if (v !== uv) { console.log("[som] volume da música:", v, v < MUSICA_VOL * .5 ? "(abaixada pela vitória)" : v < MUSICA_VOL ? "(pensando)" : "(cheio)"); uv = v; } } catch (x) {} }, 250); }
  document.addEventListener("visibilitychange", () => { try { if (document.hidden) para(); } catch (e) {} });   // saiu da aba: a música para na hora

  /* ---------- botão no menu ☰, logo depois do SOM ---------- */
  Object.assign(STR.pt, { musica:"MÚSICA" }); Object.assign(STR.en, { musica:"MUSIC" });
  const bs = document.getElementById("bSom");
  if (MUSICA_LIGADA && bs) {
    const b = document.createElement("button"), ic = document.createElement("span"), tx = document.createElement("span");
    b.id = "bMusica"; b.type = "button"; b.className = "btn ghost"; tx.dataset.t = "musica"; tx.textContent = tr("musica"); b.append(ic, " ", tx);
    const pinta = () => { const on = CFG.musica !== false; ic.textContent = on ? "🎵" : "🔇"; b.setAttribute("aria-pressed", String(on)); };
    b.onclick = e => { e.stopPropagation(); CFG.musica = CFG.musica === false; if (CFG.musica && !CFG.som) CFG.som = true; aplicaCfg(); SOM.init(); pinta(); };   // não fecha o menu; ligar a música com o som desligado liga os dois
    pinta(); bs.after(b);
  }
  return { tema: () => atual, tom: () => { const t = atual ? TEMAS[atual].t : 0; return t > 6 ? t - 12 : t; }, abaixa: s => { const M = SOM.motor(); if (M) ate = Math.max(ate, M.ac.currentTime + s); }, TEMAS, canal, casa };
})();
