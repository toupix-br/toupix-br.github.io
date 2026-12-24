/* ================= O SOM DE CADA CHEFÃO DA MASMORRA (24/12/2026) =================
   Sintetizado na hora, sem arquivo, no mesmo motor do js/estado-e-som.js. Quem chama é o js/masmorra-mesa.js: SOM_CHEFE.toca(id, momento).
   momento: "entra" (o barulho dele chegando; o grito vem aos 0,85 s, junto com o fim da entrada), "grito" (só o grito), "ataca" (o golpe viaja 0,82 s), "bate" (chegou na toupeira) e "cai" (1,7 s).
   Chefão novo: ponha em VOZ com o id dele, com chega, grito, ataca, bate e cai, cada um (s, em) => ..., onde em = em quantos segundos começa.
   s.tom(f, dur, tipo, vol, f2, em, eco) · s.ruido(dur, vol, freq, q, em, f2, tipo) · s.voz({ f:[alturas], dur, vol, em, boca:[formantes], treme:[vezes por segundo, quanto], ar, tipo }) = garganta de bicho. */
const SOM_CHEFE = (() => {
  // as ferramentas, presas num motor de som (o do jogo; no teste, um que grava)
  function mesa(M, t0){
    const { ac, mestre, eco, chiado } = M, manda = (g, ec) => { g.connect(mestre); if (ec) { const e = ac.createGain(); e.gain.value = ec; g.connect(e); e.connect(eco); } };
    const sobe = (g, t, dur, vol, ataque) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(.0001, t + dur); };
    const tom = (f, dur, tipo = "sine", vol = .1, f2 = 0, em = 0, ec = 0) => { const t = t0 + em, o = ac.createOscillator(), g = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); sobe(g, t, dur, vol, .006); o.connect(g); manda(g, ec); o.start(t); o.stop(t + dur + .03); };
    const ruido = (dur, vol = .1, freq = 800, q = 1, em = 0, f2 = 0, tipo = "bandpass", ataque = .005, ec = 0) => { const t = t0 + em, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = chiado; s.loop = true; f.type = tipo; f.frequency.setValueAtTime(freq, t); if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + dur); f.Q.value = q; sobe(g, t, dur, vol, Math.min(ataque, dur * .6)); s.connect(f); f.connect(g); manda(g, ec); s.start(t, Math.random() * .4); s.stop(t + dur + .03); };
    const voz = ({ f, dur, vol = .2, em = 0, boca = [500, 1100], treme, ar = 0, tipo = "sawtooth", ec = .4, ataque = .05 }) => {
      const t = t0 + em, o = ac.createOscillator(), g = ac.createGain(), soma = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f[0], t); f.slice(1).forEach((x, i) => o.frequency.exponentialRampToValueAtTime(x, t + dur * (i + 1) / (f.length - 1)));
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(ataque, dur * .4)); g.gain.setValueAtTime(vol, t + dur * .6); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      const fontes = [o]; if (ar) { const n = ac.createBufferSource(), a = ac.createGain(); n.buffer = chiado; n.loop = true; a.gain.value = ar; n.connect(a); fontes.push(n); n.saida = a; }
      if (treme) { const l = ac.createOscillator(), p = ac.createGain(), r = ac.createGain(); l.type = "triangle"; l.frequency.value = treme[0]; p.gain.value = f[0] * treme[1] * .35; r.gain.value = Math.min(.5, treme[1]); soma.gain.value = 1 - r.gain.value; l.connect(p); p.connect(o.frequency); l.connect(r); r.connect(soma.gain); l.start(t); l.stop(t + dur + .03); }
      boca.forEach((b, i) => { const x = ac.createBiquadFilter(), k = ac.createGain(); x.type = "bandpass"; x.frequency.value = b; x.Q.value = 3; k.gain.value = i ? 1.3 : 2; fontes.forEach(n => (n.saida || n).connect(x)); x.connect(k); k.connect(soma); });
      const peito = ac.createBiquadFilter(), pk = ac.createGain(); peito.type = "lowpass"; peito.frequency.value = Math.max(300, f[0] * 2); pk.gain.value = .5; o.connect(peito); peito.connect(pk); pk.connect(soma);
      soma.connect(g); manda(g, ec); fontes.forEach(n => { n.start(t); n.stop(t + dur + .03); });
    };
    // barulhos que vários usam
    const S = { tom, ruido, voz,
      baque: (em, forca = 1) => { tom(95, .35, "sine", .34 * forca, 34, em, .2); ruido(.22, .28 * forca, 320, .7, em, 80, "lowpass"); },
      fogo: (em, dur, vol = .2) => { ruido(dur, vol, 500, .6, em, 1500, "bandpass", dur * .3); ruido(dur, vol * .8, 180, .7, em, 90, "lowpass", dur * .2); for (let i = 0; i < dur * 16; i++) ruido(.025, vol * .8, 2200 + Math.random() * 2500, 3, em + Math.random() * dur); },
      agua: (em, dur, vol = .22) => { ruido(dur, vol, 900, .5, em, 350, "bandpass", dur * .15, .3); ruido(dur * .7, vol * .5, 3500, .8, em, 1200, "bandpass", dur * .1); },
      bolha: (em, n = 4, vol = .12) => { for (let i = 0; i < n; i++) { const f = 260 + Math.random() * 380; tom(f, .1, "sine", vol, f * 2.1, em + i * .085 + Math.random() * .03, .4); } },
      pedra: (em, n = 8, vol = .16) => { for (let i = 0; i < n; i++) { const e = em + i * .04 + Math.random() * .03; ruido(.07, vol * (1 - i / n * .6), 600 + Math.random() * 1600, 1.3, e, 250); tom(180 + Math.random() * 300, .05, "triangle", vol * .4, 90, e); } },
      vento: (em, dur, vol = .2) => { ruido(dur, vol, 380, 1.6, em, 1300, "bandpass", dur * .45, .3); ruido(dur, vol * .5, 1700, 2, em, 700, "bandpass", dur * .4); },
      sino: (f, dur, vol, em = 0) => { tom(f, dur, "sine", vol, 0, em, .7); tom(f * 2.76, dur * .45, "sine", vol * .3, 0, em, .5); },
      silvo: (em, dur, vol = .12) => { ruido(dur, vol, 6200, 1.2, em, 4300, "bandpass", dur * .25); ruido(dur, vol * .5, 8800, .8, em, 0, "highpass", dur * .3); },
      corrente: (em, n = 7, vol = .06) => { for (let i = 0; i < n; i++) { const f = 1500 + Math.random() * 1500, e = em + i * .06 + Math.random() * .02; tom(f, .08, "triangle", vol, 0, e, .3); tom(f * 1.51, .05, "square", vol * .25, 0, e); } } };
    return S;
  }
  const VOZ = {
    medusa: {   // o ninho de cobras, um grito fino, e tudo vira pedra
      chega: s => { s.pedra(.5, 9, .14); s.silvo(.55, .5, .1); },
      grito: (s, e) => { s.silvo(e, .9, .13); s.voz({ f:[430, 760, 700, 380], dur:.95, vol:.13, em:e, boca:[900, 2300], treme:[9, .12], ar:.25 }); },
      ataca: s => { s.tom(300, .4, "sawtooth", .05, 1300, 0, .4); s.tom(1500, .42, "square", .05, 700, .4, .5); s.tom(1512, .42, "sawtooth", .05, 690, .4, .5); },
      bate: s => { s.pedra(0, 5, .17); s.tom(140, .25, "triangle", .2, 70); s.pedra(1, 8, .15); },
      cai: s => { s.voz({ f:[700, 420, 160], dur:.7, vol:.12, boca:[900, 2200], treme:[8, .1], ar:.2 }); s.pedra(.15, 5, .1); s.pedra(.8, 16, .2); s.baque(.95, .8); } },
    minotauro: {   // touro bravo
      chega: s => { [0, .13, .25, .36, .47, .58, .68].forEach((e, i) => s.baque(e, .25 + i * .08)); s.ruido(.18, .16, 700, .8, .72, 300); },
      grito: (s, e) => { s.voz({ f:[88, 150, 142, 74], dur:1.15, vol:.3, em:e, boca:[330, 720], treme:[14, .1], ar:.1 }); s.ruido(.25, .14, 900, .8, e + 1, 300); },
      ataca: s => { s.ruido(.28, .16, 700, 1, .1, 2200, "bandpass", .2); s.baque(.38, 1); s.pedra(.42, 9, .15); },
      bate: s => { s.baque(0, .9); s.pedra(.02, 8, .17); },
      cai: s => { s.voz({ f:[140, 120, 52], dur:1.05, vol:.27, boca:[320, 650], treme:[11, .12], ar:.15 }); s.baque(.2, .5); s.baque(1, 1.1); } },
    ness: {   // canto fundo, de baleia
      chega: s => { s.agua(0, .8, .24); s.bolha(.05, 6, .1); },
      grito: (s, e) => { s.voz({ f:[62, 175, 130, 58], dur:1.4, vol:.28, em:e, boca:[260, 620], treme:[5, .08], ec:.8 }); s.tom(330, 1.2, "sine", .07, 150, e + .1, .9); },
      ataca: s => { s.ruido(.85, .28, 240, .6, 0, 1100, "bandpass", .7); s.tom(60, .8, "sine", .2, 110); },
      bate: s => { s.agua(0, .75, .32); s.baque(0, .7); s.bolha(.35, 5, .09); },
      cai: s => { s.voz({ f:[170, 95, 40], dur:1.3, vol:.25, boca:[260, 560], treme:[6, .1], ec:.9 }); s.agua(.2, 1, .16); s.bolha(.8, 9, .13); } },
    krampus: {   // guizos e uma risada grossa: ho, ho, ho
      chega: s => { s.tom(1500, .5, "sine", .05, 320); s.baque(.52, 1); s.ruido(.3, .14, 2600, .6, .53, 900); [0, .1, .2, .3].forEach((e, i) => { s.tom(2100 + (i % 2) * 260, .16, "triangle", .05, 0, .55 + e, .6); s.tom(3150, .1, "sine", .03, 0, .55 + e, .6); }); },
      grito: (s, e) => { [0, .3, .6].forEach((d, i) => s.voz({ f:[150 - i * 12, 112 - i * 10, 82], dur:.27, vol:.3, em:e + d, boca:[430, 820], treme:[24, .14], ar:.12, ataque:.02 })); },
      ataca: s => { s.tom(500, .42, "triangle", .1, 1500, .38, .3); [.38, .5, .62].forEach(e => s.tom(2300, .12, "triangle", .05, 0, e, .6)); },
      bate: s => { s.baque(0, .8); s.ruido(.5, .22, 900, .6, 0, 180, "lowpass"); s.pedra(.1, 6, .12); },
      cai: s => { s.voz({ f:[170, 330, 640], dur:.6, vol:.17, em:.32, boca:[500, 1200], treme:[16, .15] }); s.tom(900, .18, "square", .06, 260, .86); s.baque(.92, .5); [523, 659, 784, 1047].forEach((f, i) => s.sino(f * 2, .5, .06, 1.05 + i * .11)); } },
    ciclope: {   // grandão e lento
      chega: s => [.24, .5, .77].forEach((e, i) => s.baque(e, .75 + i * .15)),
      grito: (s, e) => s.voz({ f:[72, 118, 105, 60], dur:1.2, vol:.32, em:e, boca:[400, 780], treme:[7, .07], ar:.08 }),
      ataca: s => { s.voz({ f:[90, 135], dur:.25, vol:.2, boca:[420, 800] }); s.tom(700, .55, "sine", .1, 180, .27, .3); },
      bate: s => { s.baque(0, 1.25); s.pedra(.03, 6, .18); s.tom(620, .4, "sine", .05, 980, .55); },
      cai: s => { [0, .16, .32, .48].forEach((e, i) => s.sino(1250 + (i % 2) * 330, .22, .05, e)); s.voz({ f:[125, 100, 48], dur:.8, vol:.26, em:.45, boca:[420, 760], treme:[6, .1] }); s.baque(1.22, 1.35); s.pedra(1.26, 6, .12); } },
    centimano: {   // um coro de gemidos
      chega: s => { s.pedra(.1, 12, .13); s.ruido(.8, .2, 160, .7, 0, 320, "lowpass", .5); },
      grito: (s, e) => [58, 73, 87, 98, 123].forEach((f, i) => s.voz({ f:[f, f * 1.22, f * .8], dur:1.3 - i * .06, vol:.1, em:e + i * .05, boca:[380 + i * 70, 900 + i * 130], treme:[4 + i * 1.3, .1], ar:.12, ec:.7 })),
      ataca: s => { for (let i = 0; i < 8; i++) s.baque(i * .1, .22 + i * .04); s.pedra(.35, 9, .1); },
      bate: s => { [0, .13, .27, .4, .54, .68].forEach(e => { s.baque(e, .45); s.pedra(e, 2, .1); }); },
      cai: s => { [140, 118, 93, 70].forEach((f, i) => s.voz({ f:[f, f * .85, f * .45], dur:1.3, vol:.12, em:i * .07, boca:[400 + i * 80, 950], treme:[5 + i, .12], ec:.7 })); s.pedra(.5, 12, .12); s.baque(1.2, .9); } },
    kitsune: {   // raposa: dois latidos finos e sininhos de templo
      chega: s => { [784, 932, 1175, 1397, 1568].forEach((f, i) => s.sino(f, .5, .06, i * .11)); s.fogo(0, .7, .08); },
      grito: (s, e) => { [0, .24].forEach(d => s.voz({ f:[620, 1080, 560], dur:.2, vol:.16, em:e + d, boca:[1100, 2600], ar:.2, ataque:.015 })); s.voz({ f:[560, 940, 820, 430], dur:.7, vol:.14, em:e + .5, boca:[1000, 2400], treme:[11, .08], ar:.15, ec:.7 }); },
      ataca: s => { [0, .1, .2].forEach((e, i) => { s.tom(420 + i * 110, .55, "sine", .09, 1100 + i * 180, e + .15, .6); }); s.fogo(.2, .6, .12); },
      bate: s => { s.fogo(0, .8, .13); [1568, 1397, 1175].forEach((f, i) => s.sino(f, .6, .06, i * .12)); },
      cai: s => { s.voz({ f:[950, 700, 380], dur:.3, vol:.15, boca:[1100, 2500], ar:.2 }); s.ruido(.6, .28, 1100, .5, .22, 300); s.tom(380, .12, "sine", .2, 900, .22); [1397, 1175, 932, 784].forEach((f, i) => s.sino(f, .6, .045, .65 + i * .22)); } },
    kappa: {   // coaxa e borbulha
      chega: s => { s.agua(0, .45, .24); s.tom(300, .55, "sine", .1, 900, .1, .3); s.agua(.74, .3, .16); },
      grito: (s, e) => { [0, .32, .6].forEach((d, i) => s.voz({ f:[165, 240 + i * 30, 150], dur:.26, vol:.27, em:e + d, boca:[620, 1500], treme:[34, .45], ataque:.02 })); s.bolha(e + .9, 3, .09); },
      ataca: s => { s.ruido(.6, .2, 1600, .9, .32, 700, "bandpass", .1); s.bolha(.3, 6, .08); },
      bate: s => { s.bolha(0, 3, .14); s.tom(240, .9, "sine", .13, 560, .1, .5); s.tom(900, .07, "sine", .22, 1900, 1.04); s.agua(1.05, .3, .14); },
      cai: s => { s.bolha(.1, 6, .12); s.agua(.15, .5, .14); s.voz({ f:[230, 170, 80], dur:.75, vol:.24, em:.35, boca:[600, 1300], treme:[26, .45] }); s.agua(1.15, .5, .2); s.bolha(1.25, 5, .1); } },
    hidra: {   // cinco cabeças, uma depois da outra
      chega: s => [0, 1, 2, 3, 4].forEach(i => { s.silvo(i * .1, .4, .07); s.baque(i * .1 + .1, .3); }),
      grito: (s, e) => [120, 98, 146, 82, 172].forEach((f, i) => { s.voz({ f:[f, f * 1.4, f * .7], dur:.75, vol:.15, em:e + i * .13, boca:[520 + i * 60, 1300 + i * 150], treme:[18 + i * 3, .15], ar:.25 }); s.silvo(e + i * .13, .35, .05); }),
      ataca: s => [0, 1, 2, 3, 4].forEach(i => { s.ruido(.09, .2, 1300, 1, .22 + i * .055, 400); s.tom(520 + i * 60, .4, "sine", .06, 220, .25 + i * .055, .3); }),
      bate: s => { [0, .05, .1, .16, .21].forEach(e => s.ruido(.12, .2, 700, .9, e, 250)); s.bolha(.2, 9, .1); s.silvo(.15, .9, .07); },
      cai: s => [172, 146, 120, 98, 82].forEach((f, i) => { s.voz({ f:[f * 1.3, f * .5], dur:.5, vol:.17, em:i * .17, boca:[560, 1300], treme:[20, .15], ar:.2 }); s.baque(i * .17 + .5, .55); }) },
    cerbero: {   // três cachorros enormes
      chega: s => { s.fogo(0, .8, .24); s.baque(.74, .9); },
      grito: (s, e) => { [[0, 135], [.2, 104], [.4, 160]].forEach(([d, f]) => s.voz({ f:[f * 1.1, f * 1.7, f * .8], dur:.2, vol:.32, em:e + d, boca:[560, 1250], ar:.35, ataque:.012 })); s.voz({ f:[70, 82, 60], dur:.85, vol:.24, em:e + .62, boca:[360, 900], treme:[27, .4], ar:.15 }); },
      ataca: s => [0, .13, .26].forEach((e, i) => { s.voz({ f:[130 + i * 20, 210 + i * 20, 100], dur:.16, vol:.24, em:.14 + e, boca:[560, 1200], ar:.3, ataque:.012 }); s.fogo(.2 + e, .5, .1); }),
      bate: s => [0, .13, .26].forEach(e => { s.baque(e, .85); s.fogo(e, .45, .16); }),
      cai: s => { s.corrente(0, 14, .09); s.voz({ f:[260, 420, 330, 150], dur:1, vol:.19, em:.25, boca:[650, 1500], treme:[7, .1], ar:.12 }); s.fogo(.35, 1, .16); s.corrente(.7, 9, .06); s.baque(1.3, .7); } },
    tengu: {   // corvo, vento e bloco de madeira
      chega: s => { s.vento(0, .85, .26); [.1, .3, .46, .58, .67, .74].forEach(e => s.tom(980, .05, "sine", .13, 760, e, .4)); },
      grito: (s, e) => { [0, .3].forEach(d => s.voz({ f:[520, 610, 430], dur:.27, vol:.2, em:e + d, boca:[1000, 1900], treme:[52, .42], ar:.3, ataque:.015 })); s.tom(980, .06, "sine", .16, 760, e + .62, .5); s.voz({ f:[500, 640, 360], dur:.5, vol:.2, em:e + .7, boca:[1000, 1900], treme:[48, .42], ar:.3, ec:.7 }); },
      ataca: s => { s.ruido(.2, .2, 700, .9, .22, 2600, "bandpass", .12); s.vento(.3, .65, .26); },
      bate: s => { s.vento(0, 1.1, .28); s.tom(300, 1, "sine", .08, 800, 0, .5); },
      cai: s => { s.voz({ f:[600, 520, 300], dur:.5, vol:.18, boca:[1000, 1900], treme:[50, .42], ar:.3 }); s.vento(.15, 1.4, .3); for (let i = 0; i < 9; i++) s.ruido(.05, .1, 1500, 1, .3 + i * .1, 700); } },
    mapinguari: {   // ronco de dentro da barriga, e no fim ele ronca de sono
      chega: s => { s.pedra(.1, 7, .09); s.ruido(.5, .16, 1500, .5, .15, 500); s.baque(.62, 1); s.ruido(.4, .14, 3000, .6, .64, 1500); },
      grito: (s, e) => s.voz({ f:[64, 96, 88, 50], dur:1.45, vol:.3, em:e, boca:[300, 640, 1300], treme:[19, .32], ar:.3 }),
      ataca: s => { s.voz({ f:[70, 95], dur:.8, vol:.16, boca:[280, 560], treme:[23, .4] }); s.ruido(.8, .22, 350, .7, .1, 800, "bandpass", .4); },
      bate: s => { s.ruido(.8, .16, 500, .8, 0, 220); [0, .16, .3].forEach(e => s.voz({ f:[95, 70], dur:.13, vol:.18, em:e, boca:[300, 520], treme:[40, .45], ataque:.01 })); s.tom(190, .8, "sawtooth", .03, 230, .4); s.tom(203, .7, "sawtooth", .03, 180, .5); },
      cai: s => { s.voz({ f:[95, 130, 60], dur:.55, vol:.2, boca:[420, 900], ar:.2 }); s.baque(.36, .9); [.7, 1.25].forEach(e => { s.voz({ f:[58, 74], dur:.3, vol:.17, em:e, boca:[260, 700], treme:[30, .45], ar:.25 }); s.tom(620, .2, "sine", .035, 380, e + .32); }); } },
    pegrande: {   // gorilão: uh, uh, uaaah
      chega: s => { s.ruido(.6, .3, 160, .7, 0, 420, "lowpass", .5); s.baque(.6, 1); s.ruido(.35, .2, 2600, .6, .6, 1000); },
      grito: (s, e) => { [0, .19].forEach(d => s.voz({ f:[115, 92], dur:.15, vol:.3, em:e + d, boca:[340, 700], ar:.15, ataque:.015 })); s.voz({ f:[120, 235, 210, 95], dur:.95, vol:.27, em:e + .4, boca:[620, 1150], treme:[13, .14], ar:.2 }); },
      ataca: s => { s.voz({ f:[120, 160], dur:.17, vol:.22, boca:[360, 750] }); s.tom(620, .6, "sine", .09, 200, .2, .3); },
      bate: s => { s.baque(0, .8); s.ruido(.25, .22, 3000, .7, 0, 1200); [1568, 2093, 2637].forEach((f, i) => s.sino(f, .4, .05, .08 + i * .05)); s.ruido(.2, .2, 4200, 1, 1.04, 2200); [2300, 3100, 2700].forEach((f, i) => s.tom(f, .12, "triangle", .06, 0, 1.05 + i * .03, .4)); },
      cai: s => { s.voz({ f:[200, 150, 80], dur:.7, vol:.22, boca:[560, 1000], treme:[10, .12] }); s.ruido(1.25, .3, 220, .6, .05, 700, "lowpass", .5); s.baque(1.1, .8); [1.45, 1.6].forEach(e => s.tom(1250, .05, "sine", .1, 1700, e)); } },
    chupacabra: {   // guincho no escuro, e o disco voador no fim
      chega: s => { [.02, .22].forEach(e => { s.tom(70, .1, "sine", .26, 45, e); s.tom(62, .1, "sine", .2, 40, e + .1); }); s.ruido(.3, .12, 1400, 1, .43, 500); s.baque(.76, .7); },
      grito: (s, e) => { s.voz({ f:[820, 1350, 1180, 480], dur:.85, vol:.13, em:e, boca:[1500, 2900], treme:[38, .3], ar:.4 }); s.voz({ f:[190, 260, 120], dur:.7, vol:.12, em:e + .05, boca:[700, 1500], treme:[30, .4], ar:.2 }); },
      ataca: s => { s.voz({ f:[600, 1100], dur:.3, vol:.1, boca:[1500, 2800], treme:[36, .3], ar:.35 }); s.ruido(.4, .18, 600, .8, .4, 2400, "bandpass", .3); },
      bate: s => { [0, .07, .14].forEach(e => { s.ruido(.11, .26, 3200, 1.2, e, 900); }); s.tom(260, .75, "sine", .12, 900, .4, .4); s.ruido(.7, .1, 900, 3, .4, 2200, "bandpass", .5); },
      cai: s => { for (let i = 0; i < 11; i++) s.tom(620 + (i % 2) * 210, .13, "sine", .1, 0, i * .115, .5); s.tom(210, .95, "sawtooth", .045, 900, .35, .5); s.voz({ f:[700, 1000, 1500], dur:.7, vol:.08, em:.45, boca:[1600, 3000], treme:[30, .3], ar:.2 }); s.tom(700, .4, "sine", .11, 2600, 1.28, .6); } },
    mula: {   // galope e relincho
      chega: s => { [0, .1, .17, .3, .4, .47, .6, .7].forEach(e => { s.tom(420, .05, "triangle", .2, 210, e); s.ruido(.04, .14, 900, 1.2, e, 400); }); s.fogo(.1, .75, .1); },
      grito: (s, e) => { s.voz({ f:[620, 1150, 1000, 760, 520, 330], dur:1.1, vol:.16, em:e, boca:[1000, 2200], treme:[13, .32], ar:.2 }); s.ruido(.22, .16, 700, .8, e + 1.08, 350); },
      ataca: s => { s.ruido(.3, .14, 400, .8, .05, 1200, "bandpass", .22); s.fogo(.36, .8, .27); },
      bate: s => { s.fogo(0, .9, .26); s.baque(0, .6); },
      cai: s => { s.ruido(.75, .2, 5200, .8, 0, 1400); s.voz({ f:[760, 620, 420, 300], dur:.7, vol:.12, em:.1, boca:[1000, 2000], treme:[12, .28] }); [.82, .92, .99, 1.12, 1.22, 1.29, 1.42, 1.52].forEach((e, i) => { s.tom(420, .05, "triangle", .19 - i * .02, 210, e); s.ruido(.04, .12 - i * .012, 900, 1.2, e, 400); }); } },
    boitata: {   // fogo que assobia
      chega: s => { s.fogo(0, .85, .17); s.silvo(.1, .75, .1); },
      grito: (s, e) => { s.silvo(e, 1.1, .13); s.voz({ f:[150, 330, 250, 105], dur:1.15, vol:.17, em:e, boca:[520, 1700], treme:[29, .3], ar:.45 }); s.fogo(e, .9, .1); },
      ataca: s => { s.silvo(.1, .7, .1); s.fogo(.15, .7, .17); s.tom(260, .6, "sine", .08, 720, .2, .4); },
      bate: s => { s.fogo(0, 1, .24); s.silvo(0, .4, .09); },
      cai: s => { s.voz({ f:[300, 210, 85], dur:.8, vol:.15, boca:[520, 1600], treme:[26, .3], ar:.4 }); s.silvo(.1, 1, .1); for (let i = 0; i < 10; i++) s.tom(500 + Math.random() * 700, .3, "sine", .05, 1300 + Math.random() * 900, .35 + i * .12, .6); } },
    cuca: {   // gargalhada de bruxa
      chega: s => { s.bolha(0, 7, .14); s.ruido(.5, .26, 900, .5, .33, 250); s.tom(260, .2, "sine", .18, 760, .33, .4); },
      grito: (s, e) => { for (let i = 0; i < 7; i++) s.voz({ f:[700 - i * 38, 520 - i * 34], dur:.115, vol:.2, em:e + i * .135, boca:[950, 2500], ar:.18, ataque:.012 }); s.voz({ f:[430, 620, 340], dur:.35, vol:.15, em:e + .97, boca:[900, 2300], treme:[14, .15], ec:.7 }); },
      ataca: s => { s.tom(760, .42, "sine", .11, 1250, .38, .3); s.bolha(.4, 4, .06); },
      bate: s => { [2700, 3400, 4100].forEach((f, i) => s.tom(f, .1, "triangle", .08, 0, i * .025, .4)); s.ruido(.5, .22, 1000, .6, 0, 300); s.tom(880, .3, "sine", .12, 220, .08, .4); s.bolha(.3, 5, .1); s.tom(220, .15, "sine", .13, 880, 1.06, .4); },
      cai: s => { s.ruido(.4, .24, 1000, .5, .05, 280); [0, 1, 2, 3, 4].forEach(i => s.voz({ f:[420 * 1.34 ** i, 340 * 1.34 ** i], dur:.14, vol:.17 - i * .018, em:.3 + i * .17, boca:[900 * 1.2 ** i, 2300 * 1.12 ** i], ar:.1, ataque:.012 })); s.tom(1500, .12, "sine", .16, 3400, 1.2, .5); s.ruido(.25, .14, 2200, .7, 1.2, 800); } },
    corposeco: {   // madeira seca rangendo e um gemido
      chega: s => { s.pedra(.1, 12, .1); s.voz({ f:[24, 34], dur:.7, vol:.2, em:.05, boca:[700, 1500], tipo:"square", ec:.5 }); },
      grito: (s, e) => { s.voz({ f:[92, 128, 112, 66], dur:1.35, vol:.21, em:e, boca:[480, 1000], treme:[6, .1], ar:.5, ec:.8 }); s.voz({ f:[36, 22], dur:.8, vol:.13, em:e + .3, boca:[800, 1700], tipo:"square" }); },
      ataca: s => { s.ruido(.8, .24, 180, .7, 0, 420, "lowpass", .5); s.pedra(.2, 12, .1); },
      bate: s => { s.baque(0, .7); s.pedra(.05, 9, .13); s.voz({ f:[30, 20], dur:.5, vol:.16, em:.15, boca:[700, 1500], tipo:"square" }); s.baque(.95, .8); s.ruido(.25, .18, 700, .7, .95, 250); },
      cai: s => { s.voz({ f:[125, 92, 44], dur:1, vol:.2, boca:[460, 950], treme:[6, .12], ar:.45, ec:.8 }); s.pedra(.2, 14, .12); s.baque(1.15, 1.15); s.pedra(1.17, 4, .14); s.sino(196, 1.3, .1, 1.3); } }
  };
  // acerto de volume de cada um: [grito e chegada, ataca, bate, cai], medido gravando os sons, pra ninguém ficar bem mais alto que os outros
  const VOL = { medusa:[1.5,2.6,2.6,1.2], minotauro:[0.8,0.9,2.4,0.8], ness:[0.8,1.2,1.7,0.8], krampus:[1.1,2.6,2.6,1.5], ciclope:[0.9,1.1,1.9,0.8], centimano:[1.4,0.8,1.1,1.1], kitsune:[1.0,1.2,2.3,1.5], kappa:[1.7,2.0,1.4,1.5], hidra:[1.2,1.5,2.2,1.1], cerbero:[0.9,0.8,0.8,1.1], tengu:[1.6,2.6,2.6,1.7], mapinguari:[1.0,1.2,2.1,1.1], pegrande:[1.0,1.4,1.8,1.1], chupacabra:[1.3,2.2,1.9,2.2], mula:[0.9,2.4,2.3,1.8], boitata:[1.8,1.7,2.6,1.5], cuca:[1.0,1.9,1.9,1.4], corposeco:[1.0,2.6,0.8,1.0] }, QUAL = { entra:0, grito:0, ataca:1, bate:2, cai:3 };
  const GRITO_S = .85, GERAL = .75;
  // t0 e M só pro teste, que grava numa fita; no jogo é o motor do SOM
  function toca(id, momento, M, t0){
    const V = VOZ[id]; if (!V) return false; if (!M) { if (!CFG.som) return true; M = SOM.motor(); if (!M || M.ac.state !== "running") return true; t0 = M.ac.currentTime + .01; }
    const v = M.ac.createGain(), e = M.ac.createGain(); v.gain.value = e.gain.value = GERAL * (VOL[id] || [1, 1, 1, 1])[QUAL[momento]]; v.connect(M.mestre); e.connect(M.eco);
    const s = mesa({ ac:M.ac, mestre:v, eco:e, chiado:M.chiado }, t0); if (momento === "entra") { V.chega(s); V.grito(s, GRITO_S); } else if (momento === "grito") V.grito(s, 0); else V[momento](s); return true;
  }
  return { toca, IDS:Object.keys(VOZ) };
})();
