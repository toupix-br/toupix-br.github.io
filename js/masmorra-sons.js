/* ================= O SOM DE CADA CHEFÃO DA MASMORRA (24/12/2026) =================
   Sintetizado na hora, sem arquivo, no mesmo motor do js/estado-e-som.js. Quem chama é o js/masmorra-mesa.js: SOM_CHEFE.toca(id, momento).
   momento: "entra" (o barulho dele chegando; o grito vem aos 0,85 s, junto com o fim da entrada), "grito" (só o grito), "ataca" (o golpe viaja 0,82 s), "bate" (chegou na toupeira) e "cai" (1,7 s).
   Chefão novo: ponha em VOZ com o id dele, com chega, grito, ataca, bate e cai, cada um (s, em) => ..., onde em = em quantos segundos começa.
   s.tom(f, dur, tipo, vol, f2, em, eco) · s.ruido(dur, vol, freq, q, em, f2, tipo) · s.baque, fogo, agua, bolha, pedra, vento, lamina, sino, silvo, corrente, trovao, galho, maraca, concha, pandeiro (em, ...)
   s.goela({ dur, vol, em, f:[alturas], boca:[vogais], corpo, sopro, rouco, forca, treme, range }) = garganta de bicho, calculada ponto por ponto (24/12, pedido do quito: som de bicho, não de sintetizador):
   boca = as vogais por onde a boca passa ("m", "u", "o", "a", "e", "i", "h"), corpo = menor que 1 é bicho maior, sopro = ar na voz, rouco = rasgado, forca = berro (satura), range = em vez de voz, madeira rangendo. */
const SOM_CHEFE = (() => {
  const TX = 24000, VOGAL = { m:[240, 950, 2100, 3000], u:[310, 720, 2200, 3200], o:[430, 860, 2400, 3300], a:[720, 1180, 2550, 3500], e:[480, 1780, 2550, 3600], i:[290, 2250, 3000, 3900], h:[900, 1600, 3400, 5200], s:[5200, 6900, 8400, 3900] };   // onde a boca ressoa em cada vogal
  const curva = (L, t) => { const p = t * (L.length - 1), k = Math.min(L.length - 1, Math.floor(p)), a = L[k], b = L[Math.min(L.length - 1, k + 1)]; return a + (b - a) * (p - k); };
  // as ferramentas, presas num motor de som (o do jogo; no teste, um que grava)
  function mesa(M, t0){
    const { ac, mestre, eco, chiado } = M, manda = (g, ec) => { g.connect(mestre); if (ec) { const e = ac.createGain(); e.gain.value = ec; g.connect(e); e.connect(eco); } };
    const sobe = (g, t, dur, vol, ataque) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(.0001, t + dur); };
    const tom = (f, dur, tipo = "sine", vol = .1, f2 = 0, em = 0, ec = 0) => { const t = t0 + em, o = ac.createOscillator(), g = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); sobe(g, t, dur, vol, .006); o.connect(g); manda(g, ec); o.start(t); o.stop(t + dur + .03); };
    const ruido = (dur, vol = .1, freq = 800, q = 1, em = 0, f2 = 0, tipo = "bandpass", ataque = .005, ec = 0) => { const t = t0 + em, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = chiado; s.loop = true; f.type = tipo; f.frequency.setValueAtTime(freq, t); if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + dur); f.Q.value = q; sobe(g, t, dur, vol, Math.min(ataque, dur * .6)); s.connect(f); f.connect(g); manda(g, ec); s.start(t, Math.random() * .4); s.stop(t + dur + .03); };
    // toca uma fita calculada na hora: faz(x, n) enche a fita; tudo sai com o pico em 1, então vol vale igual pra todas
    // no jogo, o que toca mais tarde só é calculado pouco antes da hora, pra conta não travar a tela de celular fraco
    const fita = (dur, vol, em, ec, faz, passa) => { if (M.vivo && em > .2) setTimeout(() => prepara(dur, vol, em, ec, faz, passa), (em - .16) * 1000); else prepara(dur, vol, em, ec, faz, passa); };
    const prepara = (dur, vol, em, ec, faz, passa) => { const n = Math.ceil(dur * TX), b = ac.createBuffer(1, n, TX), x = b.getChannelData(0); faz(x, n); let m = 1e-6; for (let i = 0; i < n; i++) m = Math.max(m, Math.abs(x[i])); const fim = Math.min(n, 200); for (let i = 0; i < n; i++) x[i] = x[i] / m * (i > n - fim ? (n - i) / fim : 1);
      const o = ac.createBufferSource(), g = ac.createGain(); o.buffer = b; g.gain.value = vol; ec *= .18; if (passa) { const p = ac.createBiquadFilter(); p.type = "lowpass"; p.frequency.value = passa; o.connect(p); p.connect(g); } else o.connect(g); manda(g, ec); o.start(t0 + em); };
    const goela = ({ dur, vol = .3, em = 0, f, boca = "a", corpo = 1, sopro = .1, rouco = 0, forca = 1.5, treme, range = 0, ec = .35, sobe: at = .06, some = .3 }) => fita(dur, vol * .38, em, ec, (x, n) => {
      const V = [...boca].map(c => VOGAL[c]), W = VOGAL.a.length, a1 = [], a2 = [], gg = [], y1 = new Float64Array(W), y2 = new Float64Array(W); let fase = 0, ciclo = 0, forte = 1, bamba = 0, F0 = f[0], desde = 0, am = 1, raspa = 0, soma = 0; const A = new Float32Array(n);
      for (let i = 0; i < n; i++) { const t = i / n;
        if (i % 48 === 0) { bamba = bamba * .93 + (Math.random() - .5) * (.012 + rouco * .07); raspa = raspa * .8 + (Math.random() - .5) * rouco * .55; F0 = curva(f, t) * (1 + bamba) * (treme ? 1 + Math.sin(i / TX * 6.283 * treme[0]) * treme[1] * .3 : 1); am = (treme ? 1 - treme[1] * (.5 + .5 * Math.sin(i / TX * 6.283 * treme[0] + 1)) : 1) * Math.max(.15, 1 + raspa);
          const p = t * (V.length - 1), k = Math.min(V.length - 1, Math.floor(p)), q = p - k, A = V[k], B = V[Math.min(V.length - 1, k + 1)]; for (let j = 0; j < W; j++) { const fr = Math.min(TX * .45, (A[j] + (B[j] - A[j]) * q) * corpo), r = Math.exp(-Math.PI * (55 + fr * (fr > 3300 && V[0] === VOGAL.s ? .14 : .07)) / TX), c = Math.cos(6.283 * fr / TX); a1[j] = 2 * r * c; a2[j] = -r * r; gg[j] = (1 - r) * Math.sqrt(1 - 2 * r * c + r * r) * [1, .75, .4, .22][j] * 4; } }
        fase += F0 / TX; desde++; if (fase >= 1) { fase -= 1; ciclo++; desde = 0; forte = (1 - rouco * .6 * Math.random()) * (ciclo & 1 ? 1 : 1 - rouco * .3); }
        const u = fase / .62, r = Math.random() * 2 - 1, e = range ? (desde < 60 ? r * Math.exp(-desde / 14) * 3 : 0) : ((u < 1 ? (2 * u - 3 * u * u) * 2.2 : 0) * forte + r * (sopro + rouco * .35) * (u < 1 ? 1.4 : .5));
        let o = 0; for (let j = 0; j < W; j++) { const y = gg[j] * e + a1[j] * y1[j] + a2[j] * y2[j]; y2[j] = y1[j]; y1[j] = y; o += y; }
        x[i] = o; A[i] = am; soma += o * o; }
      const m = Math.sqrt(soma / n) + 1e-9; for (let i = 0; i < n; i++) { const t = i / n, o = Math.tanh(x[i] / m * forca * (range ? .2 : .4)); x[i] = o * A[i] * Math.min(1, t * dur / at) * Math.min(1, (1 - t) / some); } });
    // barulhos que vários usam
    const S = { tom, ruido, goela,
      baque: (em, forca = 1) => { tom(95, .35, "sine", .34 * forca, 34, em, .2); ruido(.22, .28 * forca, 320, .7, em, 80, "lowpass"); },
      fogo: (em, dur, vol = .2) => { ruido(dur, vol, 500, .6, em, 1500, "bandpass", dur * .3); ruido(dur, vol * .8, 180, .7, em, 90, "lowpass", dur * .2); for (let i = 0; i < dur * 16; i++) ruido(.025, vol * .8, 2200 + Math.random() * 2500, 3, em + Math.random() * dur); },
      agua: (em, dur, vol = .22) => { ruido(dur, vol, 900, .5, em, 350, "bandpass", dur * .15, .3); ruido(dur * .7, vol * .5, 3500, .8, em, 1200, "bandpass", dur * .1); },
      bolha: (em, n = 4, vol = .12) => { for (let i = 0; i < n; i++) { const f = 260 + Math.random() * 380; tom(f, .1, "sine", vol, f * 2.1, em + i * .085 + Math.random() * .03, .4); } },
      pedra: (em, n = 8, vol = .16) => { for (let i = 0; i < n; i++) { const e = em + i * .04 + Math.random() * .03; ruido(.07, vol * (1 - i / n * .6), 600 + Math.random() * 1600, 1.3, e, 250); tom(180 + Math.random() * 300, .05, "triangle", vol * .4, 90, e); } },
      // lâmina grande cortando o ar: o sopro cresce e some redondo, mais agudo no meio, quando ela passa mais perto
      lamina: (em, dur, vol = .3, grave = 260, agudo = 1500) => fita(dur, vol, em, .4, (x, n) => { let b = 0, p = 0; for (let i = 0; i < n; i++) { const t = i / n, perto = Math.sin(Math.PI * t) ** 2, f = 2 * Math.sin(Math.PI * (grave + (agudo - grave) * perto) / TX), a = (Math.random() * 2 - 1) - p - .55 * b; b += f * a; p += f * b; x[i] = b * perto * perto; } }),
      vento: (em, dur, vol = .2) => { ruido(dur, vol, 380, 1.6, em, 1300, "bandpass", dur * .45, .3); ruido(dur, vol * .5, 1700, 2, em, 700, "bandpass", dur * .4); },
      sino: (f, dur, vol, em = 0) => { tom(f, dur, "sine", vol, 0, em, .7); tom(f * 2.76, dur * .45, "sine", vol * .3, 0, em, .5); },
      silvo: (em, dur, vol = .12) => { ruido(dur, vol, 6200, 1.2, em, 4300, "bandpass", dur * .25); ruido(dur, vol * .5, 8800, .8, em, 0, "highpass", dur * .3); },
      corrente: (em, n = 7, vol = .06) => { for (let i = 0; i < n; i++) { const f = 1500 + Math.random() * 1500, e = em + i * .06 + Math.random() * .02; tom(f, .08, "triangle", vol, 0, e, .3); tom(f * 1.51, .05, "square", vol * .25, 0, e); } },
      // trovão: três ou quatro estalos do raio que se atropelam e depois o ronco rolando em trancos; abafa = até que altura passa (baixo = debaixo d'água)
      trovao: (em, dur, vol = .4, abafa = 500) => fita(dur, vol, em, .5, (x, n) => { let b = 0, c = 0, g = 0, alvo = 1; const E = []; for (let k = 0; k < 7; k++) E.push([(k ? Math.random() ** 1.5 * dur * .5 : 0) * TX | 0, k ? .3 + Math.random() * .7 : 1.2, .06 + Math.random() * .22]); for (let i = 0; i < n; i++) { const t = i / n; if (i % 1100 === 0) alvo = Math.random() ** 2 * 1.3 + .1; g += (alvo - g) * .0025; let e = 0; for (const [d, a, k] of E) if (i >= d) e += a * Math.exp(-(i - d) / TX / k); const r = Math.random() * 2 - 1; b = b * .985 + r * .16; c = c * .6 + r * .4; x[i] = Math.tanh((b * (g * 1.5 + e * 1.2) + c * e * .4) * 1.2) * (1 - t) ** 1.2; } }, abafa),
      // galho que quebra: a fibra vai abrindo em estalinhos, dá o estouro e ainda solta umas lascas
      galho: (em, vol = .3, tam = 1) => fita(.42, vol, em, .3, (x, n) => { const bate = (t, a, f, d) => { const de = t * TX | 0, fs = Math.random() * 6; for (let i = de; i < n; i++) { const k = (i - de) / TX; if (k > d * 6) break; x[i] += a * ((Math.random() * 2 - 1) * Math.exp(-k / (d * .5)) + Math.sin(6.283 * f * k + fs) * Math.exp(-k / d) * .35); } };
        for (let i = 0; i < 26; i++) { const t = Math.random() ** .6 * .1; bate(t, .08 + Math.random() ** 3 * .7, 1400 + Math.random() * 2600, .0008 + Math.random() * .002); } bate(.1, 1.2, 900 / tam, .009 * tam); bate(.103, .9, 310 / tam, .02 * tam); bate(.112, .7, 1700 / tam, .004); for (let i = 0; i < 22; i++) { const t = .11 + Math.random() ** 2 * .27; bate(t, (.05 + Math.random() ** 3 * .6) * (1 - (t - .11) * 2.6), 1100 + Math.random() * 2800, .0008 + Math.random() * .002); } }),
      // chocalho: sementinhas batendo por acaso na casca enquanto alguém sacode (tempos = quando cada sacudida cai, força de 0 a 1)
      chocalho: (em, dur, vol, tempos, tipo) => { const Q = tipo === "pandeiro" ? { n:32, some:.9985, som:.95, casca:[[2300, .96, .12], [5600, .992, .5], [8100, .992, .5]] } : { n:25, some:.9988, som:.95, casca:[[3200, .955, 1], [5400, .93, .5]] };
        fita(dur, vol, em, .1, (x, n) => { let e = 0, som = 0; const c = Q.casca.map(([f, r, g]) => ({ a:2 * r * Math.cos(6.283 * f / TX), b:-r * r, g, y1:0, y2:0 })), T = tempos.map(([t, a]) => [t * TX | 0, a]), J = tipo === "pandeiro" ? 420 : 1300; for (let i = 0; i < n; i++) { for (const [t, a] of T) if (i >= t && i < t + J) e += a / J * Math.sin((i - t) / J * 3.14); e *= Q.some; if (Math.random() < Q.n / 1100) som += e; som *= Q.som; const r = som * (Math.random() * 2 - 1); let o = 0; for (const k of c) { const y = r + k.a * k.y1 + k.b * k.y2; k.y2 = k.y1; k.y1 = y; o += (y - (k.y3 || 0)) * k.g; k.y3 = k.y2; } x[i] = o; } }); },
      maraca: (em, vol = .2) => S.chocalho(em, .3, vol * 1.6, [[.02, 1], [.09, .5]]),
      // concha fechando: duas cascas ocas que raspam e batem, uma logo depois da outra
      concha: (em, vol = .3, f = 1500) => fita(.16, vol, em, .15, (x, n) => { const v = f * (.94 + Math.random() * .12); [[0, .22, 1.2], [.012 + Math.random() * .006, 1, 1], [.024 + Math.random() * .01, .6, 1.27]].forEach(([d, a, m]) => { for (let i = d * TX | 0; i < n; i++) { const k = i / TX - d; x[i] += a * (Math.sin(6.283 * v * m * k) * Math.exp(-k / .008) * .6 + Math.sin(6.283 * v * .46 * k) * Math.exp(-k / .014) * .5 + Math.sin(6.283 * v * m * 2.41 * k) * Math.exp(-k / .003) * .5 + (Math.random() * 2 - 1) * Math.exp(-k / .0028) * .9); } }); }),
      pandeiro: (em, vol = .2, pele = 1) => { if (pele) { tom(290, .13, "sine", vol * .8, 200, em); ruido(.05, vol, 700, .7, em, 300); } S.chocalho(em, .45, vol * 1.5, [[0, 1]], "pandeiro"); },
      fritura: (em, dur, vol = .15) => { for (let i = 0; i < dur * 38; i++) ruido(.012 + Math.random() * .02, vol * (.3 + Math.random() * .7), 3800 + Math.random() * 4200, 2.5, em + Math.random() * dur); } };
    return S;
  }
  // o timbre de cada garganta: os números saíram de uma busca, testando milhares de vozes num programa que reconhece sons (rugido, latido, corvo, risada...) e ficando com as que ele reconheceu melhor
  const TIMBRE = { minotauro:{ corpo:.92, sopro:.05, rouco:.55, forca:2.45, some:.45 }, medusa:{ corpo:1.05, sopro:1.3, rouco:.17, forca:3, some:.2, sobe:.13 }, chiado:{ boca:"ss", f:[90, 210], corpo:.9, sopro:8, forca:.8, some:.25, sobe:.06 }, chocalho:{ boca:"ss", f:[90, 140], corpo:1.15, sopro:8, forca:.48, treme:[17, .6], some:.32, sobe:.3 }, krampus:{ corpo:1, sopro:.31, rouco:.48, forca:2, some:.8, sobe:.045 },
    ciclope:{ corpo:.68, sopro:1.2, rouco:.9, forca:.64, treme:[29, .18], sobe:.18 }, coral:{ sopro:.05, rouco:.24, forca:1.35, some:.43, sobe:.2 }, kitsune:{ corpo:1.58, sopro:.05, rouco:.11, forca:2.8, some:.4 }, hidra:{ sopro:.05, rouco:.88, forca:.6, some:.5, sobe:.1 },
    cerbero:{ corpo:.62, sopro:.5, rouco:.95, forca:1.6, some:.77, sobe:.02 }, tengu:{ corpo:1.44, sopro:.42, rouco:.2, forca:1.8, treme:[58, .4], some:.15, sobe:.025 }, mapinguari:{ corpo:.62, sopro:.75, rouco:.77, forca:.82, treme:[24, .33], some:.16, sobe:.04 },
    pegrande:{ corpo:.95, sopro:.05, rouco:.57, forca:2.75, treme:[29, .33], some:.16, sobe:.1 }, uh:{ corpo:.95, sopro:.05, rouco:.4, forca:2.75, some:.4, sobe:.023 }, chupacabra:{ corpo:1.6, sopro:.05, rouco:.23, forca:2.9, treme:[43, .13], some:.39, sobe:.2 },
    puxa:{ corpo:.9, sopro:.05, rouco:.25, forca:2.75, treme:[14.1, .28], some:.2, sobe:.08 }, zurra:{ corpo:.9, sopro:.24, rouco:.87, forca:1.36, treme:[12.2, .6], some:.22, sobe:.047 }, boitata:{ corpo:1.1, sopro:1.1, rouco:.3, forca:1.6, treme:[9, .25], some:.3, sobe:.1 }, esfinge:{ corpo:.718, sopro:.62, rouco:.67, forca:1.09, treme:[23, .36], some:.15, sobe:.11 }, cuca:{ corpo:1.3, sopro:.05, rouco:.6, forca:1.6, some:.55, sobe:.016 } };
  const ROSNA = { corpo:.68, sopro:.6, rouco:.9, forca:1, treme:[26, .3], some:.2, sobe:.08 };   // rosnado fundo
  const VOZ = {
    medusa: {   // mulher e cobra na mesma garganta: um sopro de voz que vira chiado
      chega: s => { s.pedra(.5, 8, .11); s.silvo(.1, .5, .07); s.silvo(.5, .4, .1); s.goela({ dur:.8, vol:.14, em:.05, f:[210, 250, 225], boca:"hah", sopro:2.4, corpo:1.15, ec:.8, sobe:.25 }); },
      grito: (s, e) => { s.goela({ ...TIMBRE.medusa, dur:1.2, vol:.65, em:e, f:[355, 681, 753, 579, 377], boca:"haaaah" }); s.goela({ ...TIMBRE.medusa, dur:1.1, vol:.2, em:e + .06, f:[362, 700, 771, 590, 384], boca:"haaeeh" }); s.goela({ ...TIMBRE.chiado, dur:1.25, vol:.27, em:e + .45, sobe:.35 }); },
      ataca: s => { s.goela({ ...TIMBRE.medusa, dur:.6, vol:.35, f:[380, 560, 760], boca:"hae", ec:.7 }); s.goela({ ...TIMBRE.chiado, dur:.8, vol:.3 }); s.tom(1500, .42, "sine", .03, 700, .4, .5); },
      bate: s => { s.pedra(0, 5, .17); s.silvo(0, .3, .08); s.tom(140, .25, "triangle", .2, 70); s.pedra(1, 8, .15); },
      cai: s => { s.goela({ dur:1, vol:.27, f:[560, 610, 380, 190], boca:"aaeoh", sopro:.9, rouco:.3, corpo:1.16, treme:[7, .2], ec:.8 }); s.silvo(.5, .8, .1); s.pedra(.15, 5, .08); s.pedra(.85, 16, .19); s.baque(1, .8); } },
    minotauro: {   // boi com peito de gente: começa de boca fechada, abre num berro e bufa
      chega: s => { [0, .13, .25, .36, .47, .58, .68].forEach((e, i) => s.baque(e, .22 + i * .07)); s.ruido(.2, .2, 800, .8, .7, 280, "bandpass", .03); },
      grito: (s, e) => { s.goela({ ...TIMBRE.minotauro, dur:1.7, vol:.6, em:e, f:[177, 213, 240, 234, 213, 156], boca:"mmoaao" }); s.goela({ ...TIMBRE.minotauro, dur:1.35, vol:.2, em:e + .1, f:[150, 192, 225, 219, 180, 132], boca:"muaoou", corpo:.7, sopro:.18, rouco:.76, forca:1.8, treme:[22.5, .2], sobe:.18 }); s.ruido(.28, .13, 900, .7, e + 1.5, 260, "bandpass", .04); },
      ataca: s => { s.goela({ ...TIMBRE.minotauro, dur:.3, vol:.16, em:.05, f:[92, 128, 104], boca:"uou", sobe:.08 }); s.lamina(.32, .7, .5, 300, 2600); },   // bufa e gira o machado; a lâmina passa em cheio aos 0,7 s
      bate: s => { s.ruido(.16, .6, 1400, .5, 0, 300); s.baque(0, .45); [[1730, .3, .07], [2411, .26, .07], [3187, .2, .055], [4129, .16, .04], [5303, .12, .02]].forEach(([f, d, v]) => s.tom(f, d, "sine", v, f * .985, .005, .5)); s.ruido(.2, .3, 700, .6, .62, 180); s.baque(.62, .3); },   // o talho, e depois a toupeira caindo no chão
      cai: s => { s.goela({ ...TIMBRE.minotauro, dur:1.2, vol:.55, f:[220, 200, 150, 84], boca:"aaoum" }); s.goela({ ...TIMBRE.minotauro, dur:1.1, vol:.35, f:[110, 100, 75, 42], boca:"aoum", corpo:.78, sopro:.5 }); s.baque(.2, .4); s.baque(1, 1.1); s.ruido(.4, .13, 700, .7, 1.1, 220, "bandpass", .05); } },
    ness: {   // trovoada debaixo d'água, com um chamado fundo no meio
      chega: s => { s.trovao(0, 1.1, .5, 420); s.agua(.1, .75, .2); s.bolha(.1, 6, .08); },
      grito: (s, e) => { s.trovao(e, 1.9, .75, 1500); s.trovao(e + .25, 1.6, .4, 450); s.goela({ ...TIMBRE.ciclope, dur:1.4, vol:.45, em:e + .15, f:[44, 70, 64, 36], boca:"muouu", corpo:.6 }); s.agua(e + .3, 1, .09); s.bolha(e + .75, 7, .06); },
      ataca: s => { s.trovao(0, .95, .4, 380); s.ruido(.85, .28, 240, .6, 0, 1100, "bandpass", .7); },
      bate: s => { s.agua(0, .75, .32); s.trovao(0, .9, .5, 900); s.bolha(.35, 5, .09); },
      cai: s => { s.goela({ ...TIMBRE.ciclope, dur:1.3, vol:.5, f:[84, 64, 32], boca:"ouum", corpo:.6, sobe:.05 }); s.trovao(.15, 2, .5, 320); s.agua(.3, 1, .15); s.bolha(.9, 10, .11); } },
    krampus: {   // guizos e uma risada rouca: ho, ho, ho
      chega: s => { s.tom(1500, .5, "sine", .05, 320); s.baque(.52, 1); s.ruido(.3, .14, 2600, .6, .53, 900); [0, .1, .2, .3].forEach((e, i) => { s.tom(2100 + (i % 2) * 260, .16, "triangle", .05, 0, .55 + e, .6); s.tom(3150, .1, "sine", .03, 0, .55 + e, .6); }); },
      grito: (s, e) => [0, 1, 2, 3, 4].forEach(i => s.goela({ ...TIMBRE.krampus, dur:.21, vol:.6, em:e + i * .24, f:[188 - i * 10, 244 - i * 12, 146 - i * 8], boca:i ? "ha" : "ho" })),
      ataca: s => { s.tom(500, .42, "triangle", .1, 1500, .38, .3); [.38, .5, .62].forEach(e => s.tom(2300, .12, "triangle", .05, 0, e, .6)); [0, .2].forEach(d => s.goela({ ...TIMBRE.krampus, dur:.19, vol:.35, em:d, f:[180, 235, 140], boca:"ha" })); },
      bate: s => { s.baque(0, .8); s.ruido(.5, .22, 900, .6, 0, 180, "lowpass"); s.pedra(.1, 6, .12); },
      cai: s => { s.goela({ dur:.65, vol:.24, em:.3, f:[150, 260, 480], boca:"oaei", corpo:.95, rouco:.4, sopro:.3, treme:[14, .2] }); s.tom(900, .18, "square", .06, 260, .86); s.baque(.92, .5); [523, 659, 784, 1047].forEach((f, i) => s.sino(f * 2, .5, .06, 1.05 + i * .11)); } },
    ciclope: {   // gigante lerdo: um "ôôô" que treme o chão
      chega: s => [.24, .5, .77].forEach((e, i) => { s.baque(e, .75 + i * .15); s.pedra(e + .02, 3, .06); }),
      grito: (s, e) => { s.goela({ ...TIMBRE.ciclope, dur:1.4, vol:.75, em:e, f:[54, 73, 85, 74, 46], boca:"moaou" }); s.tom(44, 1.1, "sine", .12, 34, e + .1); },
      ataca: s => { s.goela({ ...TIMBRE.ciclope, dur:.45, vol:.55, f:[62, 92, 70], boca:"uaa", sobe:.05 }); s.tom(700, .5, "sine", .07, 180, .3, .3); s.ruido(.5, .12, 600, .8, .3, 1500, "bandpass", .3); },
      bate: s => { s.baque(0, 1.25); s.pedra(.03, 8, .18); },
      cai: s => { [0, .16, .32, .48].forEach((e, i) => s.sino(1250 + (i % 2) * 330, .22, .04, e)); s.goela({ ...TIMBRE.ciclope, dur:1, vol:.65, em:.3, f:[88, 76, 56, 34], boca:"aoom", sobe:.06 }); s.baque(1.22, 1.35); s.pedra(1.26, 6, .12); } },
    centimano: {   // um coral de gemidos, cada boca numa hora
      chega: s => { s.pedra(.1, 12, .12); s.ruido(.8, .2, 160, .7, 0, 320, "lowpass", .5); [0, .2, .4].forEach((e, i) => s.goela({ dur:.6, vol:.08, em:e, f:[70 + i * 22, 80 + i * 25], boca:"mu", sopro:1, ec:.8, sobe:.3 })); },
      grito: (s, e) => [96, 121, 146, 176, 216].forEach((f, i) => s.goela({ ...TIMBRE.coral, dur:1.5 - i * .05, vol:.3, em:e + i * .06, f:[f, f * 1.18, f * 1.1, f * .72], boca:["moaou", "uaao", "hoau", "maou", "uoaa"][i], corpo:.9 + i * .06 })),
      ataca: s => { for (let i = 0; i < 8; i++) s.baque(i * .1, .22 + i * .04); s.pedra(.35, 9, .1); },
      bate: s => { [0, .13, .27, .4, .54, .68].forEach(e => { s.baque(e, .45); s.pedra(e, 2, .1); }); },
      cai: s => { [140, 118, 93, 70].forEach((f, i) => s.goela({ ...TIMBRE.coral, dur:1.3, vol:.28, em:i * .08, f:[f * 1.9, f * 1.7, f * .8], boca:"aoum", corpo:.95 + i * .06, sobe:.06, ec:.7 })); s.pedra(.5, 12, .12); s.baque(1.2, .9); } },
    kitsune: {   // o grito rasgado da raposa de noite, com sininhos de templo
      chega: s => { [784, 932, 1175, 1397, 1568].forEach((f, i) => s.sino(f, .5, .05, i * .11)); s.fogo(0, .7, .07); },
      grito: (s, e) => { [0, .2].forEach(d => s.goela({ ...TIMBRE.kitsune, dur:.17, vol:.4, em:e + d, f:[720, 1140, 780], boca:"eao", sobe:.03 })); s.goela({ ...TIMBRE.kitsune, dur:.85, vol:.5, em:e + .45, f:[780, 1320, 1395, 1170, 630], boca:"oaaeo", rouco:.2, treme:[18, .1], sobe:.15, ec:.7 }); },
      ataca: s => { [0, .1, .2].forEach((e, i) => { s.tom(420 + i * 110, .55, "sine", .07, 1100 + i * 180, e + .15, .6); }); s.fogo(.2, .6, .13); s.goela({ ...TIMBRE.kitsune, dur:.2, vol:.3, f:[720, 1140, 780], boca:"eao", sobe:.03 }); },
      bate: s => { s.fogo(0, .8, .15); [1568, 1397, 1175].forEach((f, i) => s.sino(f, .6, .05, i * .12)); },
      cai: s => { s.goela({ ...TIMBRE.kitsune, dur:.5, vol:.4, f:[1250, 1050, 640, 400], boca:"aaeo", rouco:.2 }); s.ruido(.6, .24, 1100, .5, .3, 300); [1397, 1175, 932, 784].forEach((f, i) => s.sino(f, .6, .045, .65 + i * .22)); } },
    kappa: {   // marisco abrindo e fechando, maracas e pandeiro
      chega: s => { s.agua(0, .4, .14); s.chocalho(0, .95, .3, [[0, .5], [.13, .8], [.26, .6], [.39, 1], [.52, .7], [.65, 1]]); },
      grito: (s, e) => { [0, .13, .25, .31, .38, .52, .64, .76, .82, .88].forEach((d, i) => s.concha(e + d, i % 3 ? .3 : .48, i % 3 ? 1550 : 1050)); s.chocalho(e, 1.3, .32, [0, .13, .26, .39, .52, .65, .78, .91].map((d, i) => [d, i & 1 ? .55 : 1])); [0, .52].forEach(d => s.pandeiro(e + d, .2)); s.chocalho(e + .95, .75, .3, [0, .07, .14, .21, .28].map((d, i) => [d, .5 + i * .12]), "pandeiro"); s.pandeiro(e + 1.34, .28); s.goela({ ...TIMBRE.uh, dur:.35, vol:.24, em:e + .95, f:[110, 150, 90], boca:"uou", corpo:1.15, treme:[28, .7] }); },
      ataca: s => { s.chocalho(0, .95, .4, [0, .12, .23, .33, .42, .5, .57, .63, .69, .74].map((d, i) => [d, .4 + i * .07])); s.ruido(.5, .13, 1600, .9, .32, 700, "bandpass", .1); s.bolha(.3, 5, .05); },
      bate: s => { s.concha(0, .55, 900); s.pandeiro(0, .22); s.bolha(.05, 4, .11); s.tom(240, .9, "sine", .09, 560, .1, .5); s.concha(1.04, .5, 1250); s.agua(1.05, .3, .12); },
      cai: s => { [0, .09, .19, .31, .46, .65, .9].forEach((e, i) => s.concha(e, .42 - i * .03, 1650 - i * 130)); s.goela({ ...TIMBRE.uh, dur:.5, vol:.24, em:.35, f:[150, 110, 62], boca:"aou", corpo:1.15, treme:[24, .7] }); s.chocalho(.7, .8, .26, [0, .06, .12, .18, .24, .3, .36].map((d, i) => [d, 1 - i * .12]), "pandeiro"); s.pandeiro(1.2, .22); s.agua(1.22, .5, .18); s.bolha(1.3, 5, .09); } },
    hidra: {   // cinco cabeças, cada uma ronca e chia na sua vez
      chega: s => [0, 1, 2, 3, 4].forEach(i => { s.silvo(i * .12, .45, .08); s.baque(i * .1 + .1, .3); }),
      grito: (s, e) => [130, 103, 160, 88, 188].forEach((f, i) => { s.goela({ ...TIMBRE.hidra, dur:.85, vol:.5, em:e + i * .14, f:[f, f * 1.45, f * 1.3, f * .7], boca:["oae", "uao", "eao", "oau", "aei"][i], corpo:.82 + i * .055 }); s.goela({ ...TIMBRE.chiado, dur:.5, vol:.2, em:e + i * .14 + .15, corpo:.6 + i * .05 }); }),
      ataca: s => [0, 1, 2, 3, 4].forEach(i => { s.ruido(.09, .2, 1300, 1, .22 + i * .055, 400); s.silvo(.2 + i * .055, .3, .06); s.tom(520 + i * 60, .4, "sine", .05, 220, .25 + i * .055, .3); }),
      bate: s => { [0, .05, .1, .16, .21].forEach(e => s.ruido(.12, .2, 700, .9, e, 250)); s.bolha(.2, 9, .1); s.fritura(.1, 1, .1); },
      cai: s => [150, 128, 104, 82, 70].forEach((f, i) => { s.goela({ ...TIMBRE.hidra, dur:.55, vol:.5, em:i * .17, f:[f * 1.7, f * 1.4, f * .6], boca:"aou", corpo:1.05 - i * .055, sobe:.03 }); s.baque(i * .17 + .5, .55); }) },
    cerbero: {   // três cachorros enormes, de voz grossa e rasgada, e um rosnado só
      chega: s => { s.fogo(0, .8, .2); s.goela({ dur:.8, vol:.24, f:[58, 66, 60], boca:"mu", corpo:.72, rouco:.95, sopro:.6, forca:2.2, sobe:.3 }); s.baque(.74, .8); },
      grito: (s, e) => { [[0, 1, 1], [.26, .8, .92], [.52, 1.15, 1.06], [.76, .86, .96]].forEach(([d, k, c]) => s.goela({ ...TIMBRE.cerbero, dur:.235, vol:.75, em:e + d, f:[194 * k, 324 * k, 238 * k, 130 * k], boca:"uaao", corpo:.62 * c })); s.goela({ ...ROSNA, dur:1, vol:.5, em:e + .98, f:[62, 78, 70, 50], boca:"oeo" }); },
      ataca: s => [0, .17, .34].forEach((e, i) => { s.goela({ ...TIMBRE.cerbero, dur:.21, vol:.55, em:.06 + e, f:[185 + i * 18, 305 + i * 26, 225 + i * 18, 125], boca:"uaao", corpo:.58 + i * .04 }); s.fogo(.2 + e, .5, .1); }),
      bate: s => [0, .13, .26].forEach(e => { s.baque(e, .85); s.fogo(e, .45, .16); }),
      cai: s => { s.corrente(0, 14, .08); [0, .16, .3].forEach((d, i) => s.goela({ dur:.8, vol:.17, em:.25 + d, f:[250 + i * 45, 390 + i * 50, 290, 160], boca:"uoum", corpo:.8 + i * .05, sopro:.4, rouco:.45, treme:[6 + i, .2] })); s.fogo(.35, 1, .15); s.corrente(.7, 9, .05); s.baque(1.3, .7); } },
    tengu: {   // corvo grande, vento e bloco de madeira
      chega: s => { s.vento(0, .85, .26); [.1, .3, .46, .58, .67, .74].forEach(e => s.concha(e, .28, 940)); },
      grito: (s, e) => [0, .45, .9].forEach((d, i) => s.goela({ ...TIMBRE.tengu, dur:.34 + (i === 2 ? .08 : 0), vol:.6, em:e + d, f:[359, 456, 435, 315], boca:"oaa", ec:0 })),
      ataca: s => { s.ruido(.2, .2, 700, .9, .22, 2600, "bandpass", .12); s.vento(.3, .65, .26); s.goela({ ...TIMBRE.tengu, dur:.28, vol:.4, em:.02, f:[359, 456, 340], boca:"oaa" }); },
      bate: s => { s.vento(0, 1.1, .3); s.concha(0, .3, 800); },
      cai: s => { s.goela({ ...TIMBRE.tengu, dur:.7, vol:.55, f:[460, 410, 300, 190], boca:"aaao", some:.4 }); s.vento(.15, 1.4, .3); for (let i = 0; i < 9; i++) s.ruido(.05, .1, 1500, 1, .3 + i * .1, 700); } },
    mapinguari: {   // ronco de dentro da barriga, e no fim ele ronca de sono
      chega: s => { s.galho(.12, .2); s.ruido(.5, .16, 1500, .5, .15, 500); s.galho(.4, .24, 1.3); s.baque(.62, 1); s.ruido(.4, .14, 3000, .6, .64, 1500); },
      grito: (s, e) => s.goela({ ...TIMBRE.mapinguari, dur:1.5, vol:.75, em:e, f:[84, 126, 148, 135, 74], boca:"oaaou" }),
      ataca: s => { s.goela({ ...TIMBRE.mapinguari, dur:.8, vol:.45, f:[60, 76, 92], boca:"uoo", sobe:.3 }); s.ruido(.8, .2, 350, .7, .1, 800, "bandpass", .4); },
      bate: s => { s.ruido(.8, .16, 500, .8, 0, 220); [0, .16, .3].forEach(e => s.goela({ dur:.14, vol:.3, em:e, f:[95, 70], boca:"uo", corpo:.75, rouco:.7, sopro:.5, forca:2.4, sobe:.01 })); },
      cai: s => { s.goela({ ...TIMBRE.mapinguari, dur:.6, vol:.6, f:[120, 145, 66], boca:"oaou" }); s.baque(.36, .9); [.72, 1.3].forEach(e => { s.goela({ dur:.38, vol:.24, em:e, f:[34, 42], boca:"ou", corpo:.8, rouco:.8, sopro:1, sobe:.12 }); s.goela({ dur:.24, vol:.06, em:e + .36, f:[300, 210], boca:"hu", sopro:2.4 }); }); } },
    pegrande: {   // orangotango grosso: uh, uh, uh cada vez mais forte, abre num berro e termina bufando
      chega: s => { s.ruido(.6, .28, 160, .7, 0, 420, "lowpass", .5); s.baque(.6, 1); s.ruido(.35, .2, 2600, .6, .6, 1000); },
      grito: (s, e) => { [0, .19, .36].forEach((d, i) => s.goela({ ...TIMBRE.uh, dur:.17, vol:.4 + i * .09, em:e + d, f:[78 + i * 9, 101 + i * 12, 76], boca:"uuo" })); s.goela({ ...TIMBRE.pegrande, dur:.95, vol:.8, em:e + .53, f:[106, 169, 187, 160, 86], boca:"uoaao" }); [1.5, 1.66].forEach((d, i) => s.goela({ ...TIMBRE.uh, dur:.15, vol:.3 - i * .1, em:e + d, f:[82, 66], boca:"ou", sopro:.8 })); },
      ataca: s => { [0, .16].forEach(d => s.goela({ ...TIMBRE.uh, dur:.16, vol:.5, em:d, f:[90, 124, 84], boca:"uuo" })); s.ruido(.5, .14, 700, .8, .3, 1900, "bandpass", .3); },
      bate: s => { s.baque(0, .8); s.ruido(.25, .22, 3000, .7, 0, 1200); [1568, 2093, 2637].forEach((f, i) => s.sino(f, .4, .05, .08 + i * .05)); s.ruido(.2, .2, 4200, 1, 1.04, 2200); [2300, 3100, 2700].forEach((f, i) => s.tom(f, .12, "triangle", .06, 0, 1.05 + i * .03, .4)); },
      cai: s => { s.goela({ ...TIMBRE.pegrande, dur:.9, vol:.65, f:[185, 160, 112, 62], boca:"aaou", some:.4, sobe:.05 }); s.ruido(1.25, .3, 220, .6, .05, 700, "lowpass", .5); s.baque(1.1, .8); } },
    chupacabra: {   // estalos na garganta e um guincho rasgado
      chega: s => { [.02, .22].forEach(e => { s.tom(70, .1, "sine", .26, 45, e); s.tom(62, .1, "sine", .2, 40, e + .1); }); s.goela({ dur:.5, vol:.2, em:.4, f:[18, 34], boca:"ae", corpo:1.1, range:1 }); s.baque(.76, .6); },
      grito: (s, e) => { s.goela({ ...TIMBRE.chupacabra, dur:.95, vol:.55, em:e, f:[769, 1441, 1620, 1345, 590], boca:"eiaeo", rouco:.4 }); s.goela({ ...TIMBRE.hidra, dur:.9, vol:.3, em:e + .08, f:[120, 175, 150, 85], boca:"oae", corpo:1.05 }); s.goela({ dur:.4, vol:.22, em:e + .95, f:[40, 16], boca:"ae", corpo:1.1, range:1 }); },
      ataca: s => { s.goela({ ...TIMBRE.chupacabra, dur:.4, vol:.35, f:[769, 1441, 1100], boca:"eia", sobe:.05 }); s.ruido(.4, .18, 600, .8, .4, 2400, "bandpass", .3); },
      bate: s => { [0, .07, .14].forEach(e => { s.ruido(.11, .26, 3200, 1.2, e, 900); }); s.goela({ dur:.6, vol:.16, em:.35, f:[70, 95, 60], boca:"uou", treme:[13, .7], sopro:1, rouco:.5 }); },
      cai: s => { for (let i = 0; i < 11; i++) s.tom(620 + (i % 2) * 210, .13, "sine", .09, 0, i * .115, .5); s.goela({ ...TIMBRE.chupacabra, dur:.8, vol:.3, em:.35, f:[700, 1050, 1500], boca:"aei" }); s.tom(700, .4, "sine", .11, 2600, 1.28, .6); } },
    mula: {   // zurro de mula de verdade: puxa o ar fino ("iii") e solta grosso e rasgado ("óóón"), três vezes, cada vez mais cansada
      chega: s => { [0, .1, .17, .3, .4, .47, .6, .7].forEach(e => { s.concha(e, .3, 520); s.ruido(.04, .12, 900, 1.2, e, 400); }); s.fogo(.1, .75, .08); },
      grito: (s, e) => [[0, 1, 1], [.77, .95, 1.15], [1.6, .88, .85]].forEach(([d, k, l], i) => { s.goela({ ...TIMBRE.puxa, dur:.342, vol:.37, em:e + d, f:[406 * k, 605 * k, 709 * k, 674 * k], boca:"hii" }); s.goela({ ...TIMBRE.zurra, dur:.455 * l, vol:.6 - i * .04, em:e + d + .314, f:[230 * k, 219 * k, 176 * k, 134 * k], boca:"aaa" }); }),
      ataca: s => { s.goela({ ...TIMBRE.puxa, dur:.28, vol:.32, f:[430, 640, 690], boca:"hii" }); s.goela({ ...TIMBRE.zurra, dur:.46, vol:.5, em:.255, f:[232, 219, 176, 134], boca:"aaa" }); s.fogo(.36, .8, .2); },
      bate: s => { s.fogo(0, .9, .26); s.baque(0, .6); },
      cai: s => { s.ruido(.6, .1, 5200, .8, 0, 1400); s.goela({ ...TIMBRE.puxa, dur:.34, vol:.35, f:[430, 640, 600], boca:"hii" }); s.goela({ ...TIMBRE.zurra, dur:.75, vol:.55, em:.31, f:[232, 210, 165, 95], boca:"aaao" }); [.92, 1.02, 1.09, 1.22, 1.32, 1.39, 1.5].forEach((e, i) => { s.concha(e, .28 - i * .028, 520); s.ruido(.04, .1 - i * .01, 900, 1.2, e, 400); }); } },
    boitata: {   // cobra guinchando no meio do fogo
      chega: s => { s.fogo(0, .85, .15); s.goela({ ...TIMBRE.chocalho, dur:.85, vol:.3 }); s.fritura(.2, .65, .1); },
      grito: (s, e) => { s.goela({ ...TIMBRE.boitata, dur:1.25, vol:.19, em:e, f:[900, 1750, 2000, 1870, 1500, 740], boca:"hiieih" }); s.goela({ ...TIMBRE.chiado, dur:1.45, vol:.55, em:e }); s.goela({ ...TIMBRE.chocalho, dur:1.4, vol:.35, em:e }); s.fritura(e + .1, 1.3, .13); s.fogo(e, 1.2, .1); },
      ataca: s => { s.silvo(.05, .75, .14); s.goela({ ...TIMBRE.boitata, dur:.55, vol:.24, em:.08, f:[900, 1700, 2000], boca:"hii" }); s.goela({ ...TIMBRE.chiado, dur:.75, vol:.35 }); s.fogo(.15, .7, .17); },
      bate: s => { s.fogo(0, 1, .24); s.fritura(0, .9, .16); s.silvo(0, .4, .09); },
      cai: s => { s.goela({ ...TIMBRE.boitata, dur:1, vol:.4, f:[1900, 1600, 900, 380], boca:"iieh" }); s.goela({ ...TIMBRE.chiado, dur:1.3, vol:.35 }); s.silvo(.1, 1.3, .15); s.fritura(.4, 1.2, .15); s.ruido(1, .16, 3000, .6, .8, 700, "bandpass", .2); } },
    cuca: {   // gargalhada de bruxa velha: "é-hi-é-hi" subindo e descendo, e um guincho comprido no fim
      chega: s => { s.bolha(0, 7, .13); s.ruido(.5, .24, 900, .5, .33, 250); [0, .13, .26].forEach((d, i) => s.goela({ ...TIMBRE.cuca, dur:.12, vol:.1, em:.4 + d, f:[330 + i * 30, 430 + i * 30, 290], boca:"he" })); },
      grito: (s, e) => { [429, 506, 584, 585, 524, 463, 402, 340].forEach((a, i) => s.goela({ ...TIMBRE.cuca, dur:.144, vol:.55 - .02 * i, em:e + i * .128, f:[a, a * 1.27, a * 1.155, a * .828], boca:i & 1 ? "hi" : "ae" })); s.goela({ ...TIMBRE.cuca, dur:.6, vol:.5, em:e + 1.07, f:[462, 658, 922, 347], boca:"hiie", treme:[7.7, .48], sobe:.064, some:.4 }); },
      ataca: s => { s.tom(760, .42, "sine", .09, 1250, .38, .3); s.bolha(.4, 4, .06); [470, 560, 520, 420].forEach((a, i) => s.goela({ ...TIMBRE.cuca, dur:.13, vol:.4, em:i * .125, f:[a, a * 1.27, a * 1.155, a * .83], boca:i & 1 ? "hi" : "ae" })); },
      bate: s => { [2700, 3400, 4100].forEach((f, i) => s.tom(f, .1, "triangle", .08, 0, i * .025, .4)); s.ruido(.5, .22, 1000, .6, 0, 300); s.tom(880, .3, "sine", .12, 220, .08, .4); s.bolha(.3, 5, .1); s.tom(220, .15, "sine", .13, 880, 1.06, .4); },
      cai: s => { s.ruido(.4, .22, 1000, .5, .05, 280); [0, 1, 2, 3, 4].forEach(i => s.goela({ ...TIMBRE.cuca, dur:.144, vol:.5 - i * .05, em:.3 + i * .17, f:[430 * 1.2 ** i, 546 * 1.2 ** i, 496 * 1.2 ** i, 356 * 1.2 ** i], boca:i & 1 ? "hi" : "ae", corpo:1.3 * 1.06 ** i })); s.tom(1500, .12, "sine", .16, 3400, 1.2, .5); s.ruido(.25, .14, 2200, .7, 1.2, 800); } },
    corposeco: {   // galho seco quebrando, madeira rangendo e um resto de voz
      chega: s => { s.galho(.05, .3, .8); s.goela({ dur:.75, vol:.24, em:.1, f:[16, 30, 22], boca:"oa", corpo:.95, range:1, ec:.5 }); s.galho(.5, .34, 1.1); s.galho(.7, .24, .7); },
      grito: (s, e) => { [0, .13, .5, .66, .82, 1.15, 1.24].forEach((d, i) => s.galho(e + d, [.7, .4, .5, .35, .7, .6, .4][i], [1.6, .9, 1, .8, 1.6, 1.3, .8][i])); s.goela({ dur:.9, vol:.3, em:e + .22, f:[14, 38, 58, 30, 12], boca:"oaeo", corpo:.95, range:1 }); s.goela({ ...TIMBRE.ciclope, dur:1.3, vol:.38, em:e + .2, f:[84, 110, 98, 58], boca:"haoh", corpo:.95, sobe:.3 }); },
      ataca: s => { s.ruido(.8, .22, 180, .7, 0, 420, "lowpass", .5); [.05, .2, .33, .44, .54, .63, .71].forEach((e, i) => s.galho(e, .18 + i * .03, .7 + (i % 3) * .25)); },
      bate: s => { s.baque(0, .7); s.galho(0, .5, 1.4); s.pedra(.05, 6, .1); s.goela({ dur:.6, vol:.24, em:.15, f:[34, 18], boca:"ao", corpo:.95, range:1 }); s.baque(.95, .8); s.galho(.95, .34, 1); },
      cai: s => { s.goela({ ...TIMBRE.ciclope, dur:1.1, vol:.4, f:[120, 92, 48], boca:"aoh", corpo:.95, sobe:.05 }); [.1, .24, .36, .5, .6, .74, .85, .95].forEach((e, i) => s.galho(e, .2 + (i % 3) * .1, .7 + (i % 4) * .25)); s.baque(1.15, 1.1); s.galho(1.15, .5, 1.7); s.sino(196, 1.3, .09, 1.3); } },
    esfinge: {   // rugido de leoa com um coro de templo por trás, areia e pedra
      chega: s => { s.ruido(.85, .22, 2600, .6, 0, 900, "bandpass", .3); s.pedra(.05, 14, .13); s.baque(.55, .7); [523, 659, 784].forEach((f, i) => s.sino(f, .5, .05, .6 + i * .06)); },
      grito: (s, e) => { s.goela({ ...TIMBRE.esfinge, dur:1.35, vol:.62, em:e, f:[101, 206, 234, 171, 78], boca:"oaaoo" }); s.goela({ ...TIMBRE.coral, dur:1.5, vol:.09, em:e + .1, f:[330, 392, 392, 349], boca:"aaaa", corpo:1, treme:[5.4, .1], ec:.8 }); s.goela({ ...TIMBRE.coral, dur:1.5, vol:.06, em:e + .16, f:[494, 587, 587, 523], boca:"aaaa", corpo:1.05, treme:[5, .1], ec:.8 }); },
      ataca: s => { [0, .09, .18, .27, .36].forEach((e, i) => s.sino([587, 622, 784, 880, 932][i], .4, .07, .1 + e)); s.goela({ ...TIMBRE.esfinge, dur:.5, vol:.42, f:[120, 215, 190, 90], boca:"oaao" }); s.ruido(.3, .2, 300, 1, .52, 1400, "bandpass", .2); },
      bate: s => { s.baque(0, 1.15); s.pedra(.02, 12, .18); s.sino(196, .6, .1, .02); s.pedra(.86, 7, .12); s.ruido(.5, .22, 3400, .6, .9, 1100, "bandpass", .08); },
      cai: s => { s.goela({ ...TIMBRE.esfinge, dur:1, vol:.5, f:[210, 200, 140, 66], boca:"aaou" }); s.pedra(.2, 9, .12); s.tom(720, .08, "triangle", .12, 420, .83); s.pedra(.83, 3, .14); s.ruido(.95, .26, 3200, .5, .85, 1000, "bandpass", .3); s.ruido(.8, .14, 900, .6, .95, 300, "bandpass", .3); } }
  };
  // acerto de volume de cada um: [grito e chegada, ataca, bate, cai], medido gravando os sons, pra ninguém ficar bem mais alto que os outros
  const VOL = { medusa:[0.48,0.53,3.49,1.31], minotauro:[0.62,0.47,2.1,0.64], ness:[0.2,0.24,0.25,0.29], krampus:[0.95,1.12,2.7,1.87], ciclope:[1.16,0.88,1.57,1.01], centimano:[0.82,0.83,1.06,0.8], kitsune:[0.91,1.0,2.51,0.9], kappa:[1.21,1.36,1.24,1.52], hidra:[0.96,1.63,2.32,0.89], cerbero:[0.87,0.72,0.8,1.5], tengu:[0.9,0.96,3.99,0.96], mapinguari:[1.25,1.01,1.26,1.05], pegrande:[0.62,0.64,1.75,0.77], chupacabra:[0.98,0.85,3.35,1.22], mula:[1.15,0.87,2.4,1.34], boitata:[1.21,0.84,3.08,1.06], cuca:[1.13,0.83,1.9,1.25], corposeco:[0.93,1.19,0.94,0.93], esfinge:[1.32,0.9,1.52,1.4] }, QUAL = { entra:0, grito:0, ataca:1, bate:2, cai:3 };
  const GRITO_S = .85, GERAL = .75;
  // a sala: um eco curtinho de masmorra em tudo (sem ele a voz parece motor)
  const SALA = new WeakMap();
  const sala = ac => { let b = SALA.get(ac); if (!b) { const n = Math.ceil(ac.sampleRate * .9); b = ac.createBuffer(1, n, ac.sampleRate); const x = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { l = l * .72 + (Math.random() * 2 - 1) * .28; x[i] = l * Math.exp(-i / ac.sampleRate / .16); } SALA.set(ac, b); } const c = ac.createConvolver(); c.buffer = b; return c; };
  // t0 e M só pro teste, que grava numa fita; no jogo é o motor do SOM
  function toca(id, momento, M, t0){
    const V = VOZ[id]; if (!V) return false; const vivo = !M; if (vivo) { if (!CFG.som) return true; M = SOM.motor(); if (!M || M.ac.state !== "running") return true; t0 = M.ac.currentTime + .01; }
    const v = M.ac.createGain(), e = M.ac.createGain(); v.gain.value = e.gain.value = GERAL * (VOL[id] || [1, 1, 1, 1])[QUAL[momento]]; v.connect(M.mestre); e.connect(M.eco); const c = sala(M.ac), cv = M.ac.createGain(); cv.gain.value = .32; v.connect(c); c.connect(cv); cv.connect(M.mestre);
    const s = mesa({ ac:M.ac, mestre:v, eco:e, chiado:M.chiado, vivo }, t0); if (momento === "entra") { V.chega(s); V.grito(s, GRITO_S); } else if (momento === "grito") V.grito(s, 0); else V[momento](s); return true;
  }
  return { toca, IDS:Object.keys(VOZ) };
})();
