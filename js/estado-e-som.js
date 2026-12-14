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

/* ================= SOM (sintetizado na hora, sem arquivos; só toca depois do primeiro clique) ================= */
const SOM = (() => {
  let ac = null, mestre = null, buf = null;
  const pronto = () => CFG.som && ac && ac.state === "running";
  function init(){ try { if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); mestre = ac.createGain(); mestre.gain.value = .55; mestre.connect(ac.destination); }
    if (ac.state === "suspended") ac.resume(); } catch (e) { ac = null; } }
  function tom(f, dur, tipo = "square", vol = .1, f2 = 0, em = 0){ if (!pronto()) return; const t = ac.currentTime + em, o = ac.createOscillator(), g = ac.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(mestre); o.start(t); o.stop(t + dur + .03); }
  function ruido(dur, vol = .1, freq = 800, q = 1, em = 0){ if (!pronto()) return;
    if (!buf) { buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random()*2 - 1; }
    const t = ac.currentTime + em, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = buf; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(mestre); s.start(t, Math.random()*.4); s.stop(t + dur + .03); }
  const NOTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
  return { init,
    clique: () => tom(660, .05, "square", .05),
    cava: () => ruido(.06, .045, 250 + Math.random()*450, .9),                       // terra raspando
    veio: k => tom(NOTA[k + 1], .14, "triangle", .1),                                // passou por um veio de raridade
    pousa: k => { ruido(.28, .18, 140, .7); tom(120, .3, "sine", .22, 50);            // chegou: arpejo maior quanto mais rara
      for (let i = 0; i <= k; i++) tom(NOTA[i + Math.min(2, k >> 1)], i === k ? .4 : .14, "square", .065, 0, .1 + i*.09);
      if (k === 5) for (let i = 0; i < 10; i++) tom(1400 + Math.random()*1800, .09, "sine", .045, 0, .7 + i*.055); },
    erro: () => tom(190, .2, "square", .08, 110),
    tique: forte => tom(forte ? 1250 : 950, .045, "square", forte ? .07 : .045),
    conta: fim => tom(fim ? 880 : 440, fim ? .28 : .1, "square", .07),
    sem: () => { tom(330, .2, "square", .07, 247); tom(247, .4, "square", .07, 165, .2); },
    camada: () => { tom(392, .22, "triangle", .07); tom(587.33, .35, "triangle", .07, 0, .13); },
    chocalho: () => ruido(.045, .05, 5200, 3),
    passou: () => { tom(700, .06, "square", .06); tom(1050, .09, "square", .06, 0, .06); },
    bote: () => { ruido(.6, .3, 900, .6); tom(260, .45, "sawtooth", .13, 55); } };
})();

function resize(){
  const oldSurf = SURF, onSurface = moleD <= -oldSurf + .01;
  W = innerWidth; H = innerHeight; cv.width = W; cv.height = H;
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

