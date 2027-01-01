/* ================= ESTADO ================= */
let SP = {}, SPX = 6, stars = [], motes = [], parts = [];
let mode = "title", moleD = -SURF, camD = 0, tw = null, digging = false, happy = false, score = 0;
let comp = false, race = false, vidas = 0, pulos = 0, RACE = null, COMPMSG = ""; const USADAS = new Map();   // v5
let VISTAS = [], VOLTOU = false;   // livre/competitivo: perguntas que já apareceram (podem voltar; a resposta não pode repetir)
let free = false, curQ = null, lastFree = -1, qi = -1, cd = 0, timeLeft = 25, lines = null, chip = null, log = [], lastLayer = 0, bannerT = 0, clock = 0, tourT = 0, started = false;
// molas do movimento (deixam tudo macio): giro, achatamento e pulinho
let ang = 0, angV = 0, sq = 0, sqV = 0, hopY = 0, hopV = 0, wasDigging = false;
let tema = "all", saco = [], cardState = null, digSom = 0, lastCd = 0, lastTick = 0, tremor = 0, tituloT = 0;
const REDUZ = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const vib = p => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} };

/* ================= SOM (sintetizado na hora, sem arquivos; só toca depois do primeiro clique) =================
   22/12: os bipes viraram sons de verdade: a pá muda com a camada (terra, pedra, água, gelo, cristal, lava...),
   a chegada é uma marimba que sobe conforme a raridade, e o relógio é de madeira. A música fica em js/musica.js. */
const SOM = (() => {
  let ac = null, mestre = null, eco = null, buf = null, golpe = 0;
  const pronto = () => CFG.som && ac && ac.state === "running";
  function init(){ try { if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A();
      mestre = ac.createGain(); mestre.gain.value = .9;
      const lim = ac.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 8; lim.attack.value = .003; lim.release.value = .15;   // segura os picos quando música e sons se somam
      mestre.connect(lim); lim.connect(ac.destination);
      eco = ac.createGain(); eco.gain.value = .3; const d = ac.createDelay(1), f = ac.createBiquadFilter(), g = ac.createGain();   // eco de caverna, leve pro celular
      d.delayTime.value = .23; f.type = "lowpass"; f.frequency.value = 2200; g.gain.value = .38;
      eco.connect(d); d.connect(f); f.connect(mestre); f.connect(g); g.connect(d); }
    if (ac.state !== "running") { const p = ac.resume(); if (p && p.catch) p.catch(() => {}); } } catch (e) { ac = null; try { window.SOM_ERRO = "motor: " + (e && e.message || e); } catch (x) {} } }   // 29/12: o erro fica guardado pra linha de estado das Configurações
  // uma nota: sobe rápido e some; f2 = pra onde o tom escorrega; ec = quanto vai pro eco
  function tom(f, dur, tipo = "square", vol = .1, f2 = 0, em = 0, ec = 0){ if (!pronto()) return; const t = ac.currentTime + em, o = ac.createOscillator(), g = ac.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(mestre); if (ec) { const s = ac.createGain(); s.gain.value = ec; g.connect(s); s.connect(eco); } o.start(t); o.stop(t + dur + .03); }
  function chiado(){ if (!buf) { buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random()*2 - 1; } return buf; }
  function ruido(dur, vol = .1, freq = 800, q = 1, em = 0, f2 = 0, tipo = "bandpass"){ if (!pronto()) return;
    const t = ac.currentTime + em, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = chiado(); s.loop = true; f.type = tipo; f.frequency.setValueAtTime(freq, t); if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + dur); f.Q.value = q;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(mestre); s.start(t, Math.random()*.4); s.stop(t + dur + .03); }
  const ac1 = (a, b) => a + Math.random()*(b - a);
  const marimba = (f, dur, vol, em = 0, ec = .5) => { tom(f, dur, "sine", vol, 0, em, ec); tom(f*4, dur*.3, "sine", vol*.35, 0, em); };
  const sino = (f, dur, vol, em = 0) => { tom(f, dur, "sine", vol, 0, em, .7); tom(f*2.76, dur*.45, "sine", vol*.3, 0, em, .5); };
  const madeira = (f, vol, em = 0) => { tom(f, .05, "sine", vol, f*.8, em); tom(f*2.7, .02, "triangle", vol*.4, 0, em); };
  // a pá em cada camada; "f" = golpe forte (1 a cada 3)
  const PA = {
    terra: f => { ruido(.08, .1, ac1(350, 900), .8, 0, 220); if (f) { ruido(.12, .2, 420, .7, 0, 120, "lowpass"); tom(ac1(85, 105), .1, "sine", .16, 48); } },
    pedra: f => { ruido(.05, .07, ac1(900, 1900), 1.2); if (f) { const n = ac1(1500, 1900); tom(n, .1, "triangle", .05, 0, 0, .4); tom(n*1.51, .06, "sine", .03); ruido(.07, .16, 600, .8, 0, 200); } },
    caverna: f => { PA.pedra(f); if (f && Math.random() < .4) tom(ac1(500, 800), .12, "sine", .06, 1300, .05, .9); },
    agua: f => { ruido(.09, .07, ac1(500, 1100), 1.5, 0, 350); if (f) tom(ac1(260, 420), .11, "sine", .12, ac1(700, 1000), 0, .5); },
    gelo: f => { ruido(.035, .08, ac1(3200, 5200), 2); if (f) { ruido(.09, .1, 2400, 1, .01, 900); tom(ac1(2100, 2600), .07, "sine", .04, 1500, 0, .6); } },
    cristal: f => { ruido(.04, .045, ac1(2000, 3500), 2); if (f) sino([1046.5, 1174.7, 1396.9, 1568, 1760][Math.random()*5 | 0], .3, .045); },
    lava: f => { ruido(.1, .1, ac1(180, 420), .9, 0, 120); if (f) tom(ac1(70, 110), .16, "sine", .2, ac1(170, 230)); },
    nuvem: f => { ruido(.12, .045, ac1(700, 1300), .7, 0, 2200); if (f) sino(ac1(900, 1300), .25, .03); } };
  const PA_DA_CAMADA = ["terra", "pedra", "pedra", "caverna", "agua", "gelo", "cristal", "lava", "pedra", "lava", "nuvem"];
  const camadaAgora = () => { try { return layerAt(Math.max(0, moleD)); } catch (e) { return 0; } };
  // notas das vitórias no tom da música que está tocando, pra não desafinar
  const NOTA = [0, 2, 4, 7, 9, 12, 14, 16];
  const nota = k => 523.25 * Math.pow(2, (NOTA[Math.min(7, k)] + (window.MUSICA ? MUSICA.tom() : 0)) / 12);
  const baixa = s => { if (window.MUSICA) MUSICA.abaixa(s); };
  return { init, motor: () => ac ? { ac, mestre, eco, chiado: chiado() } : null,
    clique: () => madeira(780, .11),
    cava: () => { if (pronto()) PA[PA_DA_CAMADA[camadaAgora()] || "terra"](golpe++ % 3 === 0); },
    veio: k => marimba(nota(k + 1), .3, .13),                                        // passou por um veio de raridade
    pousa: k => { baixa(.7 + k*.25); ruido(.3, .3, 300, .7, 0, 70, "lowpass"); tom(120, .32, "sine", .3, 42);   // chegou: baque + marimba, maior quanto mais rara
      const n = k + 2; for (let i = 0; i < n; i++) marimba(nota(i + (k >> 1)), i === n - 1 ? .7 : .28, .13, .1 + i*.085);
      const fim = .1 + n*.085;
      if (k >= 3) [0, 2, 3].forEach(i => tom(nota(i)/2, .9, "triangle", .06, 0, fim, .5));   // MÍTICA pra cima: acorde
      if (k >= 4) [5, 7, 5, 7].forEach((i, j) => sino(nota(i)*2, .5, .04, fim + j*.09));      // LENDÁRIA: sininhos
      if (k === 5) for (let i = 0; i < 12; i++) sino(nota(i % 8)*(i > 5 ? 4 : 2), .4, .035, fim + .35 + i*.055); },   // ULTRA: chuva de brilho
    erro: () => { tom(175, .13, "triangle", .2, 130); tom(130, .22, "triangle", .2, 85, .11); ruido(.06, .08, 300, .8); },
    tique: forte => { madeira(forte ? 1150 : 860, forte ? .17 : .11); if (forte) madeira(860, .08, .5); },
    conta: fim => { if (fim) { marimba(nota(3), .5, .16); marimba(nota(5), .6, .16, .07); ruido(.2, .08, 3000, .6); } else { marimba(nota(0), .22, .15); madeira(700, .08); } },
    sem: () => { baixa(1.4); [[4, 0], [2, .2], [0, .4]].forEach(([k, em]) => tom(nota(k)/2, .3, "triangle", .15, nota(k)/2*.94, em, .4)); tom(nota(0)/4, .7, "triangle", .16, nota(0)/4*.8, .6, .4); },
    camada: () => { ruido(.9, .12, 250, .8, 0, 1800); [0, 3, 5, 7].forEach((k, i) => sino(nota(k), .9, .06, .12 + i*.1)); },
    chocalho: () => ruido(.045, .05, 5200, 3),
    passou: () => { marimba(nota(3), .15, .13); marimba(nota(5), .3, .14, .08); },
    urro: (em = 0) => { tom(95, 1.1, "sawtooth", .16, 34, em, .5); tom(71, 1.2, "square", .08, 28, em + .04, .4); tom(140, .5, "sawtooth", .06, 48, em + .02, .4); },   // 23/12: chefão da Masmorra
    guizos: () => { for (let i = 0; i < 6; i++) { tom(2100 + (i % 2) * 260, .16, "triangle", .05, 0, i * .12, .6); tom(3150, .1, "sine", .025, 0, i * .12, .6); } },   // sinos antes do Krampus
    bote: () => { ruido(.6, .3, 900, .6); tom(260, .45, "sawtooth", .13, 55); } };
})();

function resize(){
  const oldSurf = SURF, onSurface = moleD <= -oldSurf + .01;
  W = innerWidth; H = innerHeight; cv.width = W; cv.height = H;
  if (window.BICHOS_HD) { const D = Math.max(1, Math.min(3, Math.round(devicePixelRatio || 1))); cv.width = W * D; cv.height = H * D; cv.style.width = W + "px"; cv.style.height = H + "px"; ctx.setTransform(D, 0, 0, D, 0, 0); ctx.imageSmoothingEnabled = false; if (!cv.hdOk && window.HD8) { cv.hdOk = 1; HD8.tela(ctx); } }   // 01/01: nitidez de verdade no celular (prova, só com ?hd=1)
  PX = W < 700 ? 3 : 4; MPX = PX*.5; B = PX*2; SPX = W < 700 ? 5 : 6; cache.clear();
  SURF = MH*SPX / MPX; if (onSurface) moleD = -SURF;
  SP = { idle:toCanvas(moleVariant(), SPX), blink:toCanvas(moleVariant("blink"), SPX), dig:toCanvas(moleVariant("dig"), SPX) };
  stars = Array.from({length:90}, (_, i) => ({ x:h(i,1)*W, y:-(PX*14 + h(i,2)*H*1.3), s:h(i,3) < .2 ? 2 : 1, ph:h(i,4)*6 }));
  motes = Array.from({length:34}, (_, i) => ({ x:h(i,8)*W, y:h(i,9)*H, v:6 + h(i,10)*10 }));
  if (mode === "title") camD = titleCam();
}
const titleCam = () => -SURF - H*.62 / MPX;
// onde a toupeira fica na tela: logo abaixo da pergunta; no cartão de resultado, mais pra cima (o cartão vem embaixo)
function moleScreenBottom(){
  if (moleGone && DEN) return DEN.cy + MH*SPX/2;   // festa da naja: a luz fica no meio da toca
  if (mode === "card" || mode === "end") return clamp(H*.36, MH*SPX + 90, H);
  const qp = $("qp"), top = qp.classList.contains("hide") ? 90 : qp.getBoundingClientRect().bottom;
  return clamp(top + MH*SPX + 28, H*.42, H*.74);
}
const camTarget = () => moleD - moleScreenBottom() / MPX;

