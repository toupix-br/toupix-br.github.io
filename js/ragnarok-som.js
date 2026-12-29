/* ================= 28/12 (pedido do Mateus): O SOM DO RAGNAROK =================
   - a música de batalha própria, no mesmo motor do js/musica.js (tocada nota por nota, sem baixar arquivo): tema "ragna" (Ré menor, 142 bpm,
     bumbo sincopado, baixo em colcheias, metal na melodia) e "ragna2", mais rápido e cheio, que entra quando alguém DESPERTA ou no round
     que decide o torneio. Na suprema a música abaixa um instante e volta sozinha (MUSICA.abaixa);
   - os efeitos: trompa de abertura, golpe, impacto, aparar, choque, corte de cena, golpe fatal, arma cravando, vitória de humano e de deus.
   Tudo passa pelo motor de som do jogo (SOM.motor): respeita o botão de som e o de música, e não cria nenhum <audio>.
   Se quiser usar um arquivo de música no lugar: RAGNA_MP3 = "caminho/do/arquivo.mp3" (vazio = usa a música tocada aqui).
   Pra desligar tudo e voltar o som de antes: RAGNA_SOM_LIGADO = false. */
var RAGNA_SOM_LIGADO = true, RAGNA_MP3 = "";
var RAGNA_SOM = (function () {
  if (!RAGNA_SOM_LIGADO) return null;
  // os dois temas entram na tabela do js/musica.js. Este arquivo carrega ANTES dele, então o registro é feito na primeira vez que alguém pergunta o tema
  let registrado = false; function registra() { if (registrado) return true; try { if (typeof MUSICA !== "undefined" && MUSICA && MUSICA.TEMAS) { registrado = true;
    MUSICA.TEMAS.ragna = { bpm:142, t:0, ac:["Dm", "Dm", "Bb", "C", "Dm", "Gm", "Bb", "A"], arp:"0.2.1.2.0.2.1.2.", baixo:"r.rr.r.rr.rr.r8.", inst:"corneta", arpInst:"cravo", eco:.22, bumbo:"x..x..x.x..x..x.", caixa:"....x.......x..x", prato:"x.x.x.x.x.x.x.xx", fundo:[90, .08],
      mel:["D5/4 F5/2 A5/2 D6/6 C6/2", "A5/6 F5/2 D5/8", "Bb5/4 A5/2 G5/2 F5/4 D5/4", "E5/6 G5/2 C6/8", "D6/4 C6/2 A5/2 F5/4 A5/4", "G5/6 Bb5/2 D6/8", "F6/4 E6/2 D6/2 Bb5/4 G5/4", "A5/8 C#6/4 E6/4"] };
    MUSICA.TEMAS.ragna2 = { bpm:154, t:0, ac:["Dm", "Dm", "Bb", "C", "Dm", "Gm", "Bb", "A"], arp:"0213021302130213", baixo:"rrr8rrr8rrr8rr58", inst:"corneta", arpInst:"cravo", eco:.2, bumbo:"x.x.x.x.x.x.x.xx", caixa:"....x..x....x.xx", prato:"xxxxxxxxxxxxxxxx", fundo:[70, .12],
      mel:["D6/2 D6/2 F6/2 A6/2 D6/4 C6/4", "A5/2 A5/2 C6/2 F6/2 A5/8", "Bb5/2 D6/2 F6/2 Bb5/2 A5/4 G5/4", "E6/4 G6/4 C6/8", "D6/2 F6/2 A6/2 F6/2 D6/4 A5/4", "G5/2 Bb5/2 D6/2 G6/2 Bb5/8", "F6/2 E6/2 D6/2 C6/2 Bb5/4 D6/4", "A5/4 C#6/4 E6/4 A6/4"] };
      // o js/musica.js prepara os temas dele quando carrega (acordes em números, melodia por casa); os nossos entram depois, então preparamos aqui do mesmo jeito
      const SEMI = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 }, semi = n => SEMI[n[0]] + (n[1] === "#" ? 1 : n[1] === "b" ? -1 : 0), midi = n => semi(n) + 12 * (+n.slice(-1) + 1), acorde = nome => { const m = nome.endsWith("m"), r = semi(nome); return { grave:36 + (r < 4 ? r + 12 : r), notas:[0, m ? 3 : 4, 7, 12].map(i => 55 + (r - 7 + 12) % 12 + i) }; };
      [MUSICA.TEMAS.ragna, MUSICA.TEMAS.ragna2].forEach(T => { T.acs = T.ac.map(acorde); T.ev = {}; T.mel.forEach((c, b) => { let p = b * 16; c.split(" ").forEach(x => { const [n, d] = x.split("/"); if (n !== "-") T.ev[p] = [midi(n), +d]; p += +d; }); }); }); } } catch (e) { console.error("[ragna som]", e); try { delete MUSICA.TEMAS.ragna; delete MUSICA.TEMAS.ragna2; } catch (e2) {} } return registrado; }
  const motor = () => { try { const m = SOM.motor(); return CFG.som && m && m.ac.state === "running" ? m : null; } catch (e) { return null; } };
  function tom(f, dur, tipo, vol, f2, em = 0) { const M = motor(); if (!M) return; const t = M.ac.currentTime + em, o = M.ac.createOscillator(), g = M.ac.createGain(); o.type = tipo || "square"; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.02, dur / 4)); g.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(g); g.connect(M.mestre); o.start(t); o.stop(t + dur + .03); }
  function ruido(dur, vol, freq, q, em = 0, f2 = 0, tipo = "bandpass") { const M = motor(); if (!M || !M.chiado) return; const t = M.ac.currentTime + em, s = M.ac.createBufferSource(), f = M.ac.createBiquadFilter(), g = M.ac.createGain(); s.buffer = M.chiado; s.loop = true; f.type = tipo; f.frequency.setValueAtTime(freq, t); if (f2) f.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + dur); f.Q.value = q || 1;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(f); f.connect(g); g.connect(M.mestre); s.start(t); s.stop(t + dur + .03); }
  const abaixa = s => { try { MUSICA.abaixa(s); } catch (e) {} };
  const SONS = {
    trompa: () => { [0, .38].forEach((em, i) => { tom(147, i ? 1.1 : .34, "sawtooth", .13, i ? 150 : 147, em); tom(220, i ? 1.1 : .34, "sawtooth", .08, i ? 224 : 220, em); tom(73.5, i ? 1.2 : .34, "triangle", .16, 0, em); }); ruido(.5, .05, 400, .7, .38, 900); [0, .12, .24, .36].forEach(em => tom(98, .12, "sine", .16, 60, .9 + em)); },
    golpe: () => { ruido(.16, .1, 1800, .8, 0, 500); },
    impacto: forte => { tom(forte ? 150 : 120, forte ? .3 : .2, "sine", forte ? .34 : .24, 38); ruido(forte ? .24 : .14, forte ? .26 : .16, 700, .7, 0, 160, "lowpass"); if (forte) { tom(1200, .1, "square", .05, 500); ruido(.5, .06, 1500, .5, .05, 600); } },
    apara: () => { tom(1760, .16, "triangle", .12, 1320); tom(2640, .22, "sine", .07, 2400, .01); ruido(.07, .14, 5200, 3); },
    choque: () => { tom(90, .5, "sawtooth", .2, 40); tom(1400, .3, "square", .06, 700); ruido(.6, .22, 2400, .8, 0, 300); tom(980, .5, "triangle", .08, 960, .08); },
    corte: () => { abaixa(1.2); ruido(.5, .14, 300, .9, 0, 3200); tom(55, .7, "sawtooth", .2, 110); tom(440, .6, "sawtooth", .07, 880, .12); },
    ko: () => { abaixa(2.6); tom(70, .5, "sine", .4, 28); ruido(.12, .3, 500, .6, 0, 120, "lowpass"); [0, .05, .11, .18, .26].forEach((em, i) => { tom(2200 + i * 300, .09, "triangle", .06, 1500, .5 + em); ruido(.05, .07, 6000, 4, .5 + em); }); },
    dko: () => { abaixa(3); [0, .07].forEach(em => { tom(1480, 1.6, "triangle", .1, 1440, em); tom(2217, 1.3, "sine", .06, 2190, em); tom(988, 1.8, "triangle", .07, 970, em); }); ruido(.09, .2, 5200, 2.5); ruido(1.4, .05, 3200, 6, .05, 2600); tom(62, .9, "sine", .42, 30, 2.05); ruido(.2, .2, 300, .7, 2.05, 90, "lowpass"); },   /* double KO: choque de metal que ecoa comprido, silêncio, e um tambor só */
    crava: () => { tom(180, .22, "square", .14, 60); tom(900, .3, "triangle", .08, 700, .01); ruido(.1, .16, 900, 1.2); },
    vitoriaH: perdi => { if (perdi) return SONS.derrota(); [[294, 0], [370, .13], [440, .26], [587, .42], [740, .58]].forEach(([f, em]) => { tom(f, .5, "sawtooth", .09, 0, em); tom(f / 2, .5, "triangle", .1, 0, em); }); ruido(1.6, .07, 1800, .4, .4, 2600); },
    vitoriaD: perdi => { if (perdi) return SONS.derrota(); [110, 165, 220].forEach((f, i) => { tom(f, 2.2, "sine", .16, 0, i * .02); tom(f * 2.01, 2, "triangle", .05, 0, .1); }); tom(880, 1.6, "sine", .07, 0, .5); tom(1320, 1.4, "sine", .05, 0, .7); ruido(1.2, .09, 200, .6, .2, 60, "lowpass"); },
    derrota: () => { [[294, 0], [262, .34], [233, .7], [220, 1.1]].forEach(([f, em]) => { tom(f, .7, "triangle", .12, 0, em); tom(f / 2, .8, "sine", .12, 0, em); }); ruido(2, .04, 500, .5, .2, 250); },
    desperta: () => { tom(60, .9, "sawtooth", .18, 180); ruido(.8, .1, 400, .8, 0, 2400); } };
  let ult = {}; function toca(k, x) { try { const t = performance.now(); if (ult[k] && t - ult[k] < 60) return; ult[k] = t; if (SONS[k]) SONS[k](x); } catch (e) {} }
  // arquivo de música opcional (RAGNA_MP3): toca em laço pelo mesmo motor; se não carregar, fica a música tocada nota por nota
  let mp3 = null, fonte = null; function arquivo(liga) { try { const M = motor(); if (!RAGNA_MP3 || !M) return false; if (!liga) { if (fonte) { try { fonte.stop(); } catch (e) {} fonte = null; } return true; } if (fonte) return true; if (mp3 === false) return false;
      if (!mp3) { mp3 = fetch(RAGNA_MP3).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => M.ac.decodeAudioData(b)).catch(() => { mp3 = false; return null; }); }
      Promise.resolve(mp3).then(buf => { if (!buf || fonte) return; const s = M.ac.createBufferSource(), g = M.ac.createGain(); s.buffer = buf; s.loop = true; g.gain.value = (CFG.musica === false ? 0 : .5); s.connect(g); g.connect(M.mestre); s.start(); fonte = s; }); return true; } catch (e) { return false; } }
  return { toca, arquivo, tema: intenso => { try { if (!registra()) return undefined; if (RAGNA_MP3 && arquivo(true) && fonte) return null; return MUSICA.TEMAS.ragna ? (intenso ? "ragna2" : "ragna") : undefined; } catch (e) { return undefined; } } };
})();
