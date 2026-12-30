/* ================= 28/12: A QUEDA — a entrada nova da Masmorra (pedido do Mateus) =================
   No lugar do castelo com portão: um campo calmo de dia, o chão racha e abre como um alçapão, a turma cai junta por três
   camadas (raízes e fósseis → ruínas do alfabeto, com teclas gigantes de pedra e livros que batem asa → o coração escuro,
   com três anéis girando), pousa com tranco e o nome do lugar se monta em teclas, letra por letra.
   - O TEMPO NÃO É DAQUI: a entrada só preenche a contagem que a partida já tem (até 8,7 s, igual pra todo mundo), então
     não existe "pular" nem versão curta escolhida pelo jogador. Quem chega atrasado (contagem curta) já vê o chão abrindo.
   - Com "menos animação" a entrada dura um instante: um quadro parado (a turma no fundo e o título), sem clarão nem tremor.
   - Quem só assiste continua vendo o castelo por fora, e a descida entre os andares continua sendo o elevador (não mexi nisso).
   - Durante a queda, apertar uma letra (ou tocar na tela) solta letrinhas e o bicho dá um giro. É só no aparelho de quem apertou.
   - A superfície usa as cores e os enfeites da data do dia (js/feriados.js), se existir.
   - Som: só pelo motor do jogo (SOM.motor) e MUSICA.abaixa, por meio segundo, na hora do silêncio antes do pouso.
   - Se algo aqui der erro, a entrada antiga (castelo e elevador) entra no lugar sozinha.
   - 28/12 (2ª parte): cada pessoa escolhe, nas Configurações, como quer ver a entrada NO APARELHO DELA: "Épica" (a queda), "Parada" (um quadro só,
     igual ao "menos animação") ou "Castelo" (a de antes). O tempo é o da partida e não muda: a escolha só troca o que aquele aparelho desenha.
     Fica em localStorage "tpEntradaMasm" (fora do save do jogo). O VOLTAR AO PADRÃO das Configurações volta pra Épica.
   Pra voltar ao castelo pra todo mundo: QUEDA_LIGADA = false. Pra rever sem abrir sala: ?queda=4 no endereço (4 = quantos bichos), ou MASM_QUEDA.rever(4) no console. */
const QUEDA_LIGADA = true;
var MASM_QUEDA = (() => {
  const sorte = (a, b) => { let n = (a * 374761393 + b * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), suave = t => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const DIA = { ceu:["#6ec3f5", "#93d5fa", "#bfe7fc", "#e6f6ff"], sol:"#fff1a8", morro:["#9ad6aa", "#7cc090"], arvore:["#3f8a4a", "#58a85e", "#6b4a2c"], grama:["#6cc45a", "#8fe07a", "#4ea044"], noite:0 };
  // as três camadas da queda: [cores das faixas], do alto pro fundo
  const CAMADAS = [["#9c6a3e", "#8a5a34", "#74492a", "#6a3f24"], ["#1f4660", "#1a3a56", "#16304e", "#1b2452"], ["#141024", "#0e0b1a", "#09070f", "#060509"]];
  // os momentos da entrada, em fração do tempo (o tempo todo vem da partida)
  const T = { trava:.13, racha:.17, abre:.2, susto:.235, cai:.27, aneis:[.63, .69, .75], silencio:.8, pouso:.845, titulo:.872, fecha:.955 };
  let S = null;

  /* ---------- som (tudo pelo motor do jogo; sem som ligado ou sem toque na tela, não faz nada) ---------- */
  const motor = () => { try { const m = SOM.motor(); return CFG.som && m && m.ac.state === "running" ? m : null; } catch (e) { return null; } };
  function tom(f0, f1, dur, vol, tipo, eco, em = 0) { const m = motor(); if (!m) return; const t = m.ac.currentTime + em, o = m.ac.createOscillator(), g = m.ac.createGain(); o.type = tipo || "sine";
    o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(m.mestre); if (eco) g.connect(m.eco); o.start(t); o.stop(t + dur + .05); }
  function chia(tipo, f0, f1, dur, vol, em = 0) { const m = motor(); if (!m) return; const t = m.ac.currentTime + em, s = m.ac.createBufferSource(), f = m.ac.createBiquadFilter(), g = m.ac.createGain(); s.buffer = m.chiado; s.loop = true;
    f.type = tipo; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(.08, dur * .4)); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(m.mestre); s.start(t); s.stop(t + dur + .05); }
  const SONS = {
    trava() { tom(1700, 800, .05, .05, "square"); },                                                    // o estalo do relógio parando
    racha() { tom(92, 36, .4, .5); chia("lowpass", 320, 70, .3, .22); },                                // a tecla gigante cedendo
    cai() { chia("bandpass", 280, 1900, Math.max(.3, (T.silencio - T.cai) * S.ms / 1000), .11); },      // o assobio da queda, que cresce e some antes do pouso
    anel(i) { tom([659, 831, 988][i], 0, .55, .11, "triangle", true); tom([1318, 1661, 1976][i], 0, .3, .04, "sine", true); },
    silencio() { try { MUSICA.abaixa(.5); } catch (e) {} },
    pouso() { tom(150, 30, .55, .6); chia("highpass", 1800, 0, .14, .2); chia("lowpass", 500, 90, .4, .25); },
    tecla(i) { chia("highpass", 2600, 0, .03, .1); tom(230 - (i % 3) * 18, 150, .07, .14, "square"); },   // cada letra do título batendo
    tique() { tom(2300, 1700, .03, .04, "square"); } };
  const toca = (nome, i) => { const k = nome + (i == null ? "" : i); if (S.tocou[k]) return; S.tocou[k] = 1; S.sons = (S.sons || 0) + 1; try { SONS[nome](i); } catch (e) { console.error("[queda] som", nome, e); } };

  /* ---------- desenho ---------- */
  const tela = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); const g = c.getContext("2d"); g.imageSmoothingEnabled = false; return c; };
  const px = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); };
  // faixas de cor com a emenda pontilhada (sem degradê borrado)
  function faixas(g, x0, y0, w, h, cores) { const n = cores.length, fh = h / n, em = Math.max(2, Math.min(8, Math.round(fh * .3)));
    for (let i = 0; i < n; i++) { px(g, x0, y0 + i * fh, w, fh + 1, cores[i]); if (!i) continue; g.fillStyle = cores[i];
      for (let y = 0; y < em; y++) { const lim2 = (y + .5) / em * 16, yy = Math.round(y0 + i * fh - em + y); for (let x = 0; x < w; x++) if (BAYER[(x & 3) + ((yy & 3) << 2)] < lim2) g.fillRect(x0 + x, yy, 1, 1); } } }
  // a superfície: céu, sol, morros, árvores e a grama (vw × vh, em pixels grandes)
  function pintaSuperficie() { const { vw, vh, gv, tema:t } = S, c = tela(vw, vh), g = c.getContext("2d"); faixas(g, 0, 0, vw, gv, t.ceu);
    const sx = Math.round(vw * .78), sy = Math.round(gv * .24), sr = Math.max(4, Math.round(Math.min(vw, vh) * .06)); for (let y = -sr; y <= sr; y++) { const m = Math.round(Math.sqrt(sr * sr - y * y)); px(g, sx - m, sy + y, 2 * m, 1, t.sol); }
    [0, 1].forEach(k => { for (let x = 0; x < vw; x++) { const a = Math.round((Math.sin(x * (.035 + k * .02) + k * 2.3) * .5 + Math.sin(x * .011 + k) * .5 + 1) * vh * (.05 + k * .02)) + Math.round(vh * (.05 - k * .02)); px(g, x, gv - a, 1, a, t.morro[k]); } });
    for (let i = 0; i < Math.max(4, Math.round(vw / 34)); i++) { const x = Math.round(sorte(i, 5) * vw); if (Math.abs(x - vw / 2) < vw * .3) continue; const a = 7 + Math.round(sorte(i, 6) * 5); px(g, x, gv - a, 2, a, t.arvore[2]); px(g, x - 4, gv - a - 6, 10, 7, t.arvore[0]); px(g, x - 3, gv - a - 8, 8, 3, t.arvore[1]); px(g, x - 2, gv - a - 5, 3, 2, t.arvore[1]); }
    px(g, 0, gv, vw, vh - gv, "#8a5a34");
    for (let i = 0; i < Math.max(10, vw / 9); i++) { const x = Math.round(sorte(i, 111) * vw), cor = ["#ff8fb1", "#ffe08a", "#ffffff", "#b58cff"][i % 4]; px(g, x, gv - 3, 1, 3, t.grama[2]); px(g, x - 1, gv - 4, 3, 1, cor); px(g, x, gv - 5, 1, 1, cor); }   // 29/12: flores
    S.borb = Array.from({ length:3 }, (_, i) => ({ x:vw * (.2 + i * .3), y:gv - 10 - i * 4, f:i * 2 }));
    return c; }
  // o corte da terra por onde a turma cai: três camadas, cada uma com as coisas dela nas paredes (o meio fica mais escuro, pra dar fundura)
  function pintaPoco() { const { vw, D, vh } = S, SH = D + Math.round(vh * .5), c = tela(vw, SH), g = c.getContext("2d"), za = Math.round(D * .25), zb = Math.round(D * .5);
    faixas(g, 0, 0, vw, za, CAMADAS[0]); faixas(g, 0, za, vw, zb - za, CAMADAS[1]); faixas(g, 0, zb, vw, SH - zb, CAMADAS[2]);
    [[za, CAMADAS[1][0]], [zb, CAMADAS[2][0]]].forEach(([y, cor]) => { g.fillStyle = cor; for (let k = 0; k < 6; k++) for (let x = 0; x < vw; x++) if (BAYER[(x & 3) + ((k & 3) << 2)] < (k + 1) * 2.6) g.fillRect(x, y - 6 + k, 1, 1); });
    const borda = x => x < vw * .5 ? Math.round(sorte(x, 1) * vw * .26) : Math.round(vw - 1 - sorte(x, 2) * vw * .26);   // um x perto de uma das paredes
    // 1) raízes, pedras e fósseis
    for (let i = 0; i < Math.max(6, vw / 14); i++) { let x = Math.round(sorte(i, 11) * vw), y = 0; const cor = i % 2 ? "#b98a5a" : "#5a3620", alt = za * (.25 + sorte(i, 12) * .6); while (y < alt) { px(g, x, y, i % 3 ? 1 : 2, 3, cor); y += 3; x += Math.round(sorte(i * 31 + y, 13) * 2 - 1); if (sorte(i * 17 + y, 14) < .08) px(g, x + 1, y, 4, 1, cor); } }
    for (let i = 0; i < Math.max(5, vw / 22); i++) { const x = borda(i * 7 + 3), y = Math.round(za * (.1 + sorte(i, 15) * .8)), w = 4 + Math.round(sorte(i, 16) * 6); px(g, x, y, w, 3, "#5e3a22"); px(g, x + 1, y - 1, w - 2, 1, "#a87a4e"); }
    [[.1, .3], [.86, .55], [.14, .78]].forEach(([fx, fy], i) => { const x = Math.round(vw * fx), y = Math.round(za * fy), o = "#eadfc8", s = "#b9ab8f";
      if (i === 1) { for (let k = 0; k < 5; k++) { px(g, x - 5, y + k * 3, 11, 1, o); px(g, x - 5 + (k & 1), y + k * 3 + 1, 1, 1, s); } px(g, x, y - 2, 1, 16, o); }                         // costelas
      else if (i === 0) { px(g, x - 3, y, 7, 5, o); px(g, x - 2, y + 5, 5, 2, o); px(g, x - 2, y + 2, 2, 2, "#3a2414"); px(g, x + 1, y + 2, 2, 2, "#3a2414"); px(g, x - 1, y + 6, 1, 1, s); px(g, x + 1, y + 6, 1, 1, s); }   // caveira
      else { for (let a = 0; a < 26; a++) { const r = 1 + a * .22, an = a * .55; px(g, x + Math.cos(an) * r, y + Math.sin(an) * r, 1, 1, a % 4 ? o : s); } } });                               // concha em espiral
    // 29/12: raízes grossas descendo das duas paredes, pedras encravadas, mais fósseis e besourinhos de luz
    for (let i = 0; i < 6; i++) { let x = i % 2 ? vw - 3 - Math.round(sorte(i, 81) * vw * .2) : 2 + Math.round(sorte(i, 81) * vw * .2), y = 0; const alt = za * (.5 + sorte(i, 82) * .45), d = i % 2 ? -1 : 1; let g2 = 4;
      while (y < alt) { px(g, x, y, g2, 2, "#6b4424"); px(g, x, y, 1, 2, "#a87a4e"); y += 2; if (sorte(i * 7 + y, 83) < .5) x += d * (sorte(i + y, 84) < .7 ? 1 : -1); if (y > alt * .5) g2 = 3; if (y > alt * .8) g2 = 2;
        if (sorte(i * 13 + y, 85) < .07) { let bx = x, by = y; for (let k = 0; k < 9; k++) { bx += d; by += k % 2; px(g, bx, by, 2, 1, "#8a5a34"); } } } }
    for (let i = 0; i < Math.max(8, vw / 16); i++) { const x = borda(i * 11 + 5), y = Math.round(za * (.06 + sorte(i, 86) * .88)), w = 6 + Math.round(sorte(i, 87) * 9), h = 4 + Math.round(sorte(i, 88) * 4); px(g, x, y + 1, w, h, "#4a2c18"); px(g, x + 1, y, w - 2, h, "#7a5234"); px(g, x + 1, y, w - 3, 1, "#b08a62"); px(g, x + w - 3, y + h - 2, 2, 1, "#3a2414"); }
    [[.2, .5], [.8, .2], [.24, .9], [.74, .86]].forEach(([fx, fy], i) => { const x = Math.round(vw * fx), y = Math.round(za * fy), o = "#eadfc8", sb = "#b9ab8f";
      if (i % 2) { for (let a = 0; a < 44; a++) { const r = 1.5 + a * .26, an = a * .5; px(g, x + Math.cos(an) * r, y + Math.sin(an) * r * .9, a > 30 ? 2 : 1, 1, a % 3 ? o : sb); } }                      // concha grande
      else { for (let k = 0; k < 7; k++) { px(g, x + k * 3, y - Math.round(Math.sin(k * .5) * 3), 2, 6 - Math.abs(k - 3), o); px(g, x + k * 3, y + 6, 1, 1, sb); } px(g, x - 4, y - 1, 5, 4, o); px(g, x - 3, y, 1, 1, "#3a2414"); } });   // bicho comprido de osso
    for (let i = 0; i < 10; i++) { const x = borda(i * 17 + 9), y = Math.round(za * (.1 + sorte(i, 89) * .85)); px(g, x, y, 2, 1, "#d8ff8a"); px(g, x - 1, y - 1, 1, 1, "#9fe05a"); px(g, x + 2, y - 1, 1, 1, "#9fe05a"); }
    // 2) as ruínas do alfabeto: colunas tombadas, teclas de pedra com letra, relógios sem ponteiro e linhas de escrita
    const pedra = ["#5f7f96", "#7fa2b8", "#3f5a70"];
    for (let i = 0; i < 4; i++) { const x = i % 2 ? Math.round(vw * .76) : Math.round(vw * .03), y = za + Math.round((zb - za) * (.12 + i * .22)), w = Math.round(vw * .2), d = i % 2 ? -1 : 1;
      for (let k = 0; k < w; k++) { const yy = y + Math.round(k * .28 * d); px(g, x + k, yy, 1, 5, k % 3 ? pedra[0] : pedra[2]); px(g, x + k, yy, 1, 1, pedra[1]); } px(g, x - 1, y - 1, 2, 7, pedra[1]); }
    g.font = "8px Silkscreen, monospace"; g.textAlign = "center"; g.textBaseline = "middle";
    "TOUPIXQWERAZ".split("").forEach((l, i) => { const x = i % 2 ? Math.round(vw * (.72 + sorte(i, 21) * .18)) : Math.round(vw * (.04 + sorte(i, 21) * .16)), y = za + Math.round((zb - za) * (.05 + i * .078)), s = 11;
      px(g, x, y, s, s, pedra[2]); px(g, x, y, s, s - 2, pedra[0]); px(g, x + 1, y + 1, s - 2, 1, pedra[1]); if (sorte(i, 22) < .35) px(g, x + s - 3, y, 3, 3, CAMADAS[1][2]); g.fillStyle = "#16304e"; g.fillText(l, x + s / 2 + .5, y + s / 2 - .5); });
    [[.2, .2], [.8, .62]].forEach(([fx, fy]) => { const x = Math.round(vw * fx), y = za + Math.round((zb - za) * fy), r = 7; for (let a = 0; a < 40; a++) px(g, x + Math.cos(a * .157) * r, y + Math.sin(a * .157) * r, 1, 1, pedra[1]); for (let a = 0; a < 12; a++) px(g, x + Math.cos(a * .5236) * (r - 2), y + Math.sin(a * .5236) * (r - 2), 1, 1, pedra[0]); });
    // 29/12: teclas GIGANTES de pedra rachada encravadas nas paredes, correntes penduradas e arcos de tijolo
    g.font = "bold 14px Silkscreen, monospace";
    "MASORDIGTE".split("").forEach((l, i) => { const lado = i % 2, sz = 20 + Math.round(sorte(i, 91) * 8), x = lado ? vw - sz - 1 - Math.round(sorte(i, 92) * vw * .1) : 1 + Math.round(sorte(i, 92) * vw * .1), y = za + Math.round((zb - za) * (.03 + i * .094));
      px(g, x, y + 3, sz, sz, "#27405a"); px(g, x, y, sz, sz - 1, pedra[2]); px(g, x + 1, y + 1, sz - 2, sz - 4, pedra[0]); px(g, x + 2, y + 2, sz - 4, 2, pedra[1]); px(g, x + 2, y + sz - 5, sz - 4, 1, "#4a6a82");
      g.fillStyle = "#16304e"; g.fillText(l, x + sz / 2 + 1, y + sz / 2); g.fillStyle = "#b6d2e2"; g.fillText(l, x + sz / 2, y + sz / 2 - 1);
      let cx = x + Math.round(sz * (.3 + sorte(i, 93) * .4)), cy = y; for (let k = 0; k < sz - 2; k++) { px(g, cx, cy + k, 1, 1, "#16304e"); if (sorte(i * 5 + k, 94) < .4) cx += sorte(i + k, 95) < .5 ? 1 : -1; }      // a rachadura
      if (sorte(i, 96) < .5) { px(g, lado ? x : x + sz - 5, y, 5, 4, CAMADAS[1][1]); px(g, lado ? x + 5 : x + sz - 7, y + 4, 2, 2, CAMADAS[1][1]); } });                                                                    // canto quebrado
    for (let i = 0; i < 8; i++) { const x = Math.round(vw * (i % 2 ? .7 + sorte(i, 97) * .08 : .22 + sorte(i, 97) * .08)), y0 = za + Math.round((zb - za) * (.02 + sorte(i, 98) * .6)), n = 10 + Math.round(sorte(i, 99) * 16);
      for (let k = 0; k < n; k++) { px(g, x + (k % 2), y0 + k * 3, 2, 2, k % 2 ? "#8fa7b8" : "#56708a"); } px(g, x - 1, y0 + n * 3, 4, 3, "#c9a24a"); }
    for (let i = 0; i < 3; i++) { const y = za + Math.round((zb - za) * (.16 + i * .3)); [0, 1].forEach(lado => { const x0 = lado ? Math.round(vw * .78) : 0, w = Math.round(vw * .22); for (let k = 0; k < w; k += 5) { const yy = y + Math.round(Math.pow((lado ? w - k : k) / w, 2) * 12); px(g, x0 + k, yy, 4, 2, "#2a4864"); px(g, x0 + k, yy, 4, 1, "#3f6686"); } }); }
    g.font = "8px Silkscreen, monospace";
    S.glifos = []; for (let i = 0; i < 14; i++) { const x = borda(i * 5 + 1), y = za + Math.round((zb - za) * (.04 + sorte(i, 23) * .92)), w = 5 + Math.round(sorte(i, 24) * 9); for (let k = 0; k < w; k += 2 + (sorte(i * 9 + k, 25) < .3)) px(g, x + k, y, 1, 1, "#2f5f7c"); S.glifos.push({ x, y, w }); }
    // 3) o coração escuro: veios e pontinhos de luz
    const luz = ["#39e0d0", "#7af0ff", "#ffd257"];
    for (let i = 0; i < Math.max(40, vw * .4); i++) { const x = Math.round(sorte(i, 31) * vw), y = zb + Math.round(sorte(i, 32) * (D - zb)); if (Math.abs(x - vw / 2) < vw * .16 && sorte(i, 33) < .7) continue; px(g, x, y, 1, 1, luz[i % 3]); if (i % 5 === 0) { px(g, x - 1, y, 3, 1, luz[i % 3]); px(g, x, y - 1, 1, 3, luz[i % 3]); } }
    for (let i = 0; i < 7; i++) { let x = borda(i * 3 + 2), y = zb + Math.round((D - zb) * sorte(i, 34) * .8); for (let k = 0; k < 14; k++) { px(g, x, y, 1, 2, i % 2 ? "#1f8f88" : "#8a6a1e"); y += 2; x += Math.round(sorte(i * 13 + k, 35) * 2 - 1); } }
    for (let i = 0; i < 12; i++) { const x = i % 2 ? Math.round(vw * (.74 + sorte(i, 36) * .2)) : Math.round(vw * (.03 + sorte(i, 36) * .2)), y = zb + Math.round((D - zb) * (.08 + i * .075)), a = 8 + Math.round(sorte(i, 37) * 10), c1 = i % 3 ? "#1f8f88" : "#8a6a1e", c2 = i % 3 ? "#39e0d0" : "#ffd257";
      for (let k = 0; k < a; k++) { const w = Math.max(1, Math.round((1 - Math.abs(k - a * .35) / a) * 5)); px(g, x - w, y + k, w * 2, 1, c1); px(g, x - w, y + k, 1, 1, c2); } px(g, x - 1, y + 1, 1, a - 3, "#aef4ff"); }
    // 29/12: a câmara do astrolábio: arcos de anéis enormes gravados nas paredes (ouro e turquesa), marcas de régua e constelações
    for (let i = 0; i < 5; i++) { const cy = zb + Math.round((D - zb) * (.12 + i * .19)), R = vw * (.44 + (i % 2) * .05), cor = i % 2 ? "#8a6a1e" : "#1f8f88", cl = i % 2 ? "#ffd257" : "#39e0d0";
      for (let a = -60; a <= 60; a++) { const an = a / 60 * .9; [0, 1].forEach(lado => { const x = vw / 2 + (lado ? 1 : -1) * Math.cos(an) * R, y = cy + Math.sin(an) * R * .55; if (x < 0 || x >= vw) return; px(g, x, y, 2, 2, cor); if (a % 6 === 0) { px(g, x + (lado ? -3 : 2), y, 3, 1, cl); px(g, x, y, 2, 1, cl); } }); } }
    for (let i = 0; i < 6; i++) { const lado = i % 2, bx = Math.round(vw * (lado ? .8 : .04)), by = zb + Math.round((D - zb) * (.06 + i * .15)), pts = Array.from({ length:5 }, (_, k) => [bx + Math.round(sorte(i * 9 + k, 101) * vw * .15), by + Math.round(sorte(i * 9 + k, 102) * 22)]);
      pts.forEach((p, k) => { px(g, p[0] - 1, p[1], 3, 1, "#fff6c8"); px(g, p[0], p[1] - 1, 1, 3, "#fff6c8"); if (k) { const q = pts[k - 1], n = Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1])); for (let m = 2; m < n - 1; m += 3) px(g, q[0] + (p[0] - q[0]) * m / n, q[1] + (p[1] - q[1]) * m / n, 1, 1, "#6a86a8"); } }); }
    [0, 1].forEach(lado => { const x = lado ? vw - 7 : 2; for (let y = zb + 6; y < D - 4; y += 3) { px(g, x, y, 5, 2, y % 12 < 3 ? "#3a3450" : "#221e34"); if (y % 24 < 3) px(g, x - 1 + lado * 0, y - 1, 7, 1, "#c9a24a"); } });
    // o meio mais escuro (o vão da queda)
    g.fillStyle = "rgba(0,0,0,.32)"; g.fillRect(Math.round(vw * .3), 0, Math.round(vw * .4), D); g.fillStyle = "rgba(0,0,0,.16)"; g.fillRect(Math.round(vw * .24), 0, Math.round(vw * .06), D); g.fillRect(Math.round(vw * .7), 0, Math.round(vw * .06), D);
    // o piso lá embaixo, com a laje dourada no meio
    px(g, 0, D, vw, SH - D, "#1a1626"); for (let x = 0; x < vw; x += 8) { px(g, x, D, 7, 3, x % 16 ? "#3a3446" : "#2e2838"); px(g, x, D, 7, 1, "#544c66"); }
    for (let k = 1; k < 9; k++) for (let x = (k % 2) * 6; x < vw; x += 12) { px(g, x, D + 3 + k * 5, 11, 4, (x + k) % 5 ? "#241f33" : "#2b2540"); px(g, x, D + 3 + k * 5, 11, 1, "#3a3450"); }      // 29/12: lajotas do piso, em fileiras
    [-1, 1].forEach(l => { const x = Math.round(vw / 2 + l * vw * .3); px(g, x - 3, D - 26, 6, 26, "#2e2838"); px(g, x - 3, D - 26, 2, 26, "#544c66"); px(g, x - 5, D - 29, 10, 3, "#3a3446"); px(g, x - 2, D - 34, 4, 5, "#ffb04a"); px(g, x - 1, D - 37, 2, 3, "#ffe08a"); });   // duas colunas com tocha
    px(g, Math.round(vw / 2 - 16), D, 32, 3, "#c9a24a"); px(g, Math.round(vw / 2 - 16), D, 32, 1, "#ffd257"); for (let a = 0; a < 16; a++) px(g, vw / 2 + Math.cos(a * .3927) * 11, D + 8 + Math.sin(a * .3927) * 3, 1, 1, "#c9a24a");
    return c; }

  // onde está a queda agora: q = 0 (no chão) a 1 (no piso); wy = quanto já desceu; cam = o topo da tela, em pixels grandes
  function onde(f) { const { D, vh, gv } = S, fy = S.fy || 1, q = f <= T.cai ? 0 : f >= T.pouso ? 1 : Math.pow((f - T.cai) / (T.pouso - T.cai), 1.35), wy = q * D;
    const alvo = q < .12 ? mix(gv, vh * .55 * fy, suave(q / .12)) : q > .86 ? mix(vh * .55 * fy, vh * .78 * fy, suave((q - .86) / .14)) : vh * .55 * fy;   // em cima ficam o cartão das regras e o placar: a turma cai do meio pra baixo
    return { q, wy, cam:Math.max(0, gv + wy - alvo) }; }

 const gosto = () => { try { const v = localStorage.getItem("tpEntradaMasm"); return v === "parada" || v === "castelo" ? v : "epica"; } catch (e) { return "epica"; } };
  function comeca(o) {
    const como = o.forca ? "epica" : gosto(); if (como === "castelo") return null;      // quem escolheu o castelo: o masmorra-cena.js desenha a entrada de antes
    fim();                                                                     // se sobrou uma entrada antiga (saiu da sala no meio), solta as teclas dela
    const P = o.P || 3, W = o.W, H = o.H, vw = Math.ceil(W / P), vh = Math.ceil(H / P), gv = Math.round(vh * .62);
    let tema = DIA; try { const f = window.FERIADOS && FERIADOS.palco && FERIADOS.palco(); if (f) tema = f; } catch (e) {}
    S = { W, H, P, vw, vh, gv, D:Math.round(vh * 6.2), ms:o.ms || 6000, reduz:!!o.reduz || como === "parada", curta:(o.ms || 6000) < 4200, tema, tr:o.tr || (k => k), tocou:{}, letras:[], giro:0, t0:performance.now(), fim:false };
    const n = Math.max(1, o.jog.length), ordem = Array.from({ length:n }, (_, k) => k).sort((a, b) => Math.abs(a + .5 - n / 2) - Math.abs(b + .5 - n / 2) || a - b);
    S.fx = 1; S.fy = 1; S.medeEm = 0; document.body.classList.add("mqCaindo"); clearTimeout(soltaT); soltaT = setTimeout(() => { try { document.body.classList.remove("mqCaindo"); } catch (e) {} }, (S.ms || 9000) + 2500);   // rede de segurança: a classe nunca fica presa   // 29/12: o css/queda-regras.css tira o cartão das regras do meio enquanto a queda toca
    S.jog = o.jog.map((j, i) => ({ s:j.s, eu:!!j.eu, ordem:ordem[i], atraso:Math.min(.07, Math.abs(ordem[i] - (n - 1) / 2) * .012), cor:["#ffd257", "#5ad1e6", "#ff8fb1", "#7fd05f", "#b58cff", "#ff8a4a"][i % 6] }));
    // 29/12: o tamanho e o lugar de cada bicho dependem do espaço livre (S.fx = quanto da largura sobra no meio; S.fy = quanto da altura sobra em cima)
    S.arruma = () => { const alt = Math.round(Math.min(H * .15 * Math.min(1, S.fy + .12), (W * .84 * S.fx / n) / .9, 170)); S.jog.forEach(j => { j.alt = j.eu || n === 1 ? alt : Math.round(alt * .86); j.x = W / 2 + (j.ordem - (n - 1) / 2) * alt * .9; });
      S.vaoF = lim(((n - 1) / 2 * alt * .9 + alt * .7) / W, .28, .47); };   // o alçapão abre debaixo da turma toda
    S.arruma();
    S.mede = () => { try { const d = document.getElementById("mmDica"); let fx = 1, fy = 1; if (d && d.getClientRects().length) { d.classList.add("mqLado"); const r = d.getBoundingClientRect(); if (r.top > H * .45 && r.width > W * .6) fy = lim((r.top - 6) / H, .5, 1); else if (r.left > W * .5) fx = lim((r.left - 10 - W / 2) * 2 / W, .3, 1); }
        if (Math.abs(fx - S.fx) > .01 || Math.abs(fy - S.fy) > .01) { S.fx = fx; S.fy = fy; S.arruma(); } } catch (e) {} };
    S.sup = pintaSuperficie(); S.poco = pintaPoco();
    let nome = "MASMORRA", sub = ""; try { nome = String(S.tr("m_corrida")).replace(/^[^A-Za-zÀ-ú]+/, "").toUpperCase() || nome; sub = String(S.tr("mAndar", { n:1 })); } catch (e) {} S.nome = nome.slice(0, 12); S.sub = /^mAndar/.test(sub) ? "" : sub;
    S.livros = Array.from({ length:6 }, (_, i) => ({ x:vw * (.2 + sorte(i, 41) * .6), wy:S.D * (.27 + i * .036), v:.6 + sorte(i, 42) }));
    S.teclas = "TOUPIX".split("").map((l, i) => ({ l, x:vw * (i % 2 ? .62 + sorte(i, 43) * .1 : .28 + sorte(i, 43) * .1), wy:S.D * (.28 + i * .036) }));
    S.aves = Array.from({ length:4 }, (_, i) => ({ x:vw * (.12 + i * .2), y:gv * (.22 + sorte(i, 44) * .3), v:3 + sorte(i, 45) * 3 }));
    // a tecla de quem está caindo (depois do tempo da entrada não escuta mais nada, mesmo que a sala tenha fechado no meio)
    S.tecla = e => { if (!S || S.fim) return; if (performance.now() > S.t0 + S.ms + 300) return fim(); const f = S.f || 0; if (f < T.cai || f > T.pouso) return; const k = e && e.key; if (e && e.type === "keydown" && !(k && k.length === 1 && /[a-zà-ú0-9]/i.test(k))) return;
      const eu = S.jog.find(j => j.eu) || S.jog[0], L = k && k.length === 1 ? k.toUpperCase() : null; if (!eu) return; S.giro = performance.now(); try { SONS.tique(); } catch (x) {}
      for (let i = 0; i < 5; i++) S.letras.push({ l:i === 0 && L ? L : "TOUPIXABCDEMRSZ"[Math.random() * 15 | 0], x:eu.x + (Math.random() - .5) * eu.alt, y:S.euY || H * .4, vx:(Math.random() - .5) * W * .25, vy:-H * (.25 + Math.random() * .5), t:performance.now(), cor:["#ffd257", "#7af0ff", "#ff8fb1", "#ffffff"][i % 4] });
      if (S.letras.length > 60) S.letras.splice(0, S.letras.length - 60); };
    if (!S.reduz) { document.addEventListener("keydown", S.tecla); document.addEventListener("pointerdown", S.tecla, { passive:true }); }
    return API; }
  let soltaT = 0;
  function fim() { clearTimeout(soltaT); try { document.body.classList.remove("mqCaindo");   // o placar volta na hora
      // o cartão das regras: no PC continua de lado (classe mqLado nele) até o tempo dele acabar, pra não pular pro meio. No celular ele é uma folha embaixo,
      // bem onde fica o campo de resposta: fecha quando a partida começa (ficou na tela a queda inteira), pelo botão dele mesmo
      const d = document.getElementById("mmDica"); if (d && d.classList.contains("mqLado") && window.matchMedia && matchMedia("(max-width:760px), (max-height:520px)").matches) { const b = d.querySelector("button"); if (b) b.click(); else d.remove(); }
    } catch (e) {}
    if (!S) return; S.fim = true; document.removeEventListener("keydown", S.tecla); document.removeEventListener("pointerdown", S.tecla); }

  // o bicho de um jogador: (x, pé) na tela; gira = ângulo; ex, ey = esticado ou achatado
  function bicho(g, j, x, pe, gira, ex, ey, alfa) { const s = j.s; if (!s || !s.width) return; const h = j.alt, w = Math.round(s.width * h / s.height); g.save(); g.globalAlpha = alfa == null ? 1 : alfa; g.translate(Math.round(x), Math.round(pe - h / 2)); if (gira) g.rotate(gira); g.scale(ex || 1, ey || 1); g.drawImage(s, -w / 2, -h / 2, w, h); g.restore(); }
  function anel(g, i, cy, t, frente, passou) { const { W, P } = S, larg = Math.min(1, (S.fx || 1) + .25), rx = W * (.3 + i * .075) * larg, ry = rx * .22, n = 96, vel = (passou ? 2.6 : .7) * (i % 2 ? -1 : 1), cor = ["#39e0d0", "#ffd257", "#7af0ff"][i], gira = t * vel * .5;
    for (let k = 0; k < n; k++) { const a = k / n * 6.2832, sn = Math.sin(a); if ((sn > 0) !== frente) continue; const cs = Math.cos(a), x = W / 2 + cs * rx, y = cy + sn * ry, aceso = ((k + Math.floor(t * vel * 12)) % 12 + 12) % 12 < 2;
      px(g, x - 3 * P, y - 2 * P, 6 * P, 5 * P, frente ? "#3a3650" : "#201e2e"); px(g, x - 3 * P, y - 2 * P, 6 * P, P, frente ? "#6a6488" : "#34314a"); px(g, x - 3 * P, y + 2 * P, 6 * P, P, "#14121e");      // a faixa de pedra, com luz em cima e sombra embaixo
      if (k % 4 === 0) px(g, x - P, y - P, 2 * P, 3 * P, frente ? "#c9a24a" : "#6a5626"); if (aceso) px(g, x - P, y - P, 2 * P, 2 * P, cor); }
    for (let m = 0; m < 4; m++) { const a = gira + m * 1.5708, sn = Math.sin(a); if ((sn > 0) !== frente) continue; const x = W / 2 + Math.cos(a) * rx, y = cy + sn * ry; px(g, x - 3 * P, y - 4 * P, 6 * P, 8 * P, "#14121e"); px(g, x - 2 * P, y - 3 * P, 4 * P, 6 * P, cor); px(g, x - P, y - 2 * P, P, 2 * P, "#ffffff"); } }

  function quadro(g, f, agora) {
    if (!S) return; const { W, H, P, vw, vh, gv } = S, t = (agora - S.t0) / 1000;
    g.imageSmoothingEnabled = false;
    if (f >= 1) { g.fillStyle = "#000"; g.fillRect(0, 0, W, H); return; }
    if (S.reduz) return parado(g);
    if (agora - S.medeEm > 120) { S.medeEm = agora; S.mede(); }               // onde está o cartão das regras agora (ele entra um instante depois da queda começar)
    if (S.curta) f = T.racha + f * (1 - T.racha);                              // contagem curta (chegou atrasado): já começa com o chão rachando
    const fr = f; if (f >= T.pouso) f = Math.max(T.pouso, f - 70 / S.ms);      // o tranco do pouso: o tempo trava por uns 4 quadros
    S.f = f;
    const o = onde(f), cam = o.cam, treme = f >= T.pouso && f < T.pouso + .05 ? Math.round((sorte(Math.floor(t * 60), 7) - .5) * 6 * P * (1 - (f - T.pouso) / .05)) : 0;
    g.save(); if (treme) g.translate(treme, Math.round(treme * .6));
    g.fillStyle = CAMADAS[2][3]; g.fillRect(-8 * P, -8 * P, W + 16 * P, H + 16 * P);
    const yChao = (gv - cam) * P;                                              // a linha do chão, na tela
    // ----- a superfície (some pra cima quando a câmera mergulha) -----
    if (cam < vh) { g.drawImage(S.sup, 0, -cam * P, vw * P, vh * P);
      const parou = f >= T.trava, tt = parou ? T.trava * S.ms / 1000 : t;      // nuvens e aves param no ar quando o tempo trava
      for (let i = 0; i < 3; i++) { const x = ((tt * (4 + i * 2) + i * vw * .37) % (vw + 30)) - 26, y = gv * (.12 + i * .13) - cam; px(g, x * P, y * P, 22 * P, 4 * P, "#ffffff"); px(g, (x + 4) * P, (y - 2) * P, 12 * P, 2 * P, "#ffffff"); px(g, (x + 2) * P, (y + 4) * P, 16 * P, P, "#dfeefa"); }
      S.aves.forEach((a, i) => { const vira = lim((f - T.abre) / .05), x = (a.x + tt * a.v) % vw, y = a.y - cam + (vira ? vira * vira * vh * .5 : 0), bate = parou ? 1 : Math.floor(t * 6 + i) % 2;
        if (vira > 0) { const b = Math.floor(t * 10 + i) % 2; px(g, x * P, y * P, 4 * P, 5 * P, "#fffdf0"); px(g, (x + (b ? 0 : 3)) * P, y * P, P, 5 * P, "#d8d0b8"); px(g, (x + 1) * P, (y + 1) * P, 2 * P, P, "#b9b09a"); px(g, (x + 1) * P, (y + 3) * P, 2 * P, P, "#b9b09a"); }   // viraram folhas de papel
        else { px(g, x * P, (y + (bate ? 0 : 1)) * P, 2 * P, P, "#2a2a3a"); px(g, (x + 2) * P, (y + 1) * P, P, P, "#2a2a3a"); px(g, (x + 3) * P, (y + (bate ? 0 : 1)) * P, 2 * P, P, "#2a2a3a"); } });
      try { if (window.FERIADOS && FERIADOS.enfeita) { g.save(); g.translate(0, -cam * P); FERIADOS.enfeita(g, W, gv * P, parou ? T.trava * S.ms : agora - S.t0, P, !parou); g.restore(); } } catch (e) {} }
    // ----- o poço -----
    if (cam + vh > gv) g.drawImage(S.poco, 0, yChao, vw * P, S.poco.height * P);
    const tampa = 1 - lim((f - T.abre) / (T.cai - T.abre)); if (tampa > 0) { g.globalAlpha = tampa; const ht = (vh - gv) * P; [["#8a5a34", 0, .3], ["#7c4f2e", .3, .62], ["#6c4326", .62, 1]].forEach(b => px(g, 0, yChao + ht * b[1], W, ht * (b[2] - b[1]) + P, b[0]));   // 29/12: terra em três faixas, com pedrinhas, raízes e minhocas
      for (let i = 0; i < 40; i++) px(g, sorte(i, 71) * W, yChao + (6 + sorte(i, 72) * (vh - gv - 8)) * P, (2 + (i % 3)) * P, P, i % 2 ? "#74492a" : "#a87a4e");
      for (let i = 0; i < 16; i++) { const x = sorte(i, 73) * W, y = yChao + (8 + sorte(i, 74) * (vh - gv - 14)) * P, w = (3 + (i % 4)) * P; px(g, x, y, w, 2 * P, "#5a4636"); px(g, x, y, w - P, P, "#8f7a66"); if (i % 4 === 0) for (let k = 0; k < 5; k++) px(g, x + (k * 2 - 3) * P, y + (4 + (k % 2)) * P, 2 * P, P, "#ff9aa8"); }
      g.globalAlpha = 1; }
    if (cam < vh && S.borb && f < T.abre) S.borb.forEach((b, i) => { const x = (b.x + Math.sin(t * .7 + b.f) * 14) * P, y = (b.y + Math.sin(t * 1.9 + b.f) * 4 - cam) * P, a = Math.floor(t * 9 + i) % 2; px(g, x - (a ? 2 : 1) * P, y, (a ? 2 : 1) * P, 2 * P, i % 2 ? "#ffb0d0" : "#fff3a0"); px(g, x + P, y, (a ? 2 : 1) * P, 2 * P, i % 2 ? "#ffb0d0" : "#fff3a0"); px(g, x, y, P, 2 * P, "#3a2a20"); });
    const meio = W / 2, vao = Math.round(vw * S.vaoF) * P, ab = suave(lim((f - T.abre) / (T.cai - T.abre + .03)));   // o quanto o alçapão já abriu
    if (cam < vh + 4) {
      // a grama: fora do vão fica; em cima do vão são as duas folhas do alçapão, que descem girando nas dobradiças das pontas
      const gr = S.tema.grama; [[0, meio - vao], [meio + vao, W - meio - vao]].forEach(([x, w]) => { px(g, x, yChao, w, 3 * P, gr[0]); px(g, x, yChao, w, P, gr[1]); px(g, x, yChao + 3 * P, w, P, gr[2]); });
      if (f < T.cai + .12) { for (let k = 0; k < vao / P; k++) [-1, 1].forEach(lado => { const dist = vao - k * P, an = ab * 1.45, x = meio + lado * (vao - Math.cos(an) * dist) - (lado < 0 ? 0 : P), y = yChao + Math.sin(an) * dist;
          px(g, x, y, P, 3 * P, k % 5 ? gr[0] : gr[1]); px(g, x, y + 3 * P, P, 5 * P, k % 4 ? "#8a5a34" : "#74492a"); }); }
      // a grama treme perto dos pés, a sombra cresce e a fenda risca o chão
      const sombra = lim((f - T.trava) / (T.racha - T.trava)); if (sombra > 0 && f < T.abre + .02) { g.fillStyle = "rgba(0,0,0,.5)"; const rx = vao * sombra; for (let y = 0; y < 3; y++) for (let x = -rx; x < rx; x += P) if (BAYER[((x / P) & 3) + (y << 2)] < 9) g.fillRect(Math.round(meio + x), yChao + y * P, P, P); }
      if (f < T.abre) for (let i = 0; i < 26; i++) { const x = meio + (i - 13) * vao / 11, bal = f >= T.trava ? Math.round(Math.sin(t * 60 + i * 2) * P) : Math.round(Math.sin(t * 2 + i) * P); px(g, x + bal, yChao - 2 * P, P, 2 * P, i % 2 ? gr[1] : gr[0]); }
      if (f >= T.trava && f < T.abre + .02) { const k = lim((f - T.trava) / (T.racha - T.trava)), rx = vao * .92, pisca = Math.floor(t * 14) % 2;   // 29/12: o selo de runas acende no chão, de fora pra dentro, e as fendas brilham
        for (let a = 0; a < 64; a++) { if (a / 64 > k) break; const an = a / 64 * 6.2832, x = meio + Math.cos(an) * rx, y = yChao + P + Math.sin(an) * 3 * P; px(g, x, y, 2 * P, P, a % 8 === 0 ? "#ffffff" : (a + pisca) % 2 ? "#ffd257" : "#39e0d0"); }
        for (let i = 0; i < 9; i++) { const x = meio + (i - 4) * rx / 4.6, h = Math.round((2 + sorte(i, 121) * 5) * k); for (let y = 0; y < h; y++) px(g, x + (y % 2) * P, yChao + (4 + y) * P, P, P, y ? "#ffd257" : "#fff6c8"); if (k >= 1) { g.globalAlpha = .35; px(g, x - P, yChao - 6 * P * sorte(i, 122), 3 * P, 6 * P, "#fff1a8"); g.globalAlpha = 1; } } }
      if (f >= T.racha && f < T.abre + .03) { const w = vao * lim((f - T.racha) / .02); px(g, meio - w, yChao + P, 2 * w, P, "#1a120c"); for (let i = 0; i < 8; i++) px(g, meio - w + (i / 7) * 2 * w, yChao + (i % 2 ? 2 : 0) * P, P, P, "#1a120c"); } }
    // ----- o que voa no vão: o céu que ficou lá em cima, livros, teclas, escrita acendendo e os anéis -----
    const prof = o.wy;
    if (o.q > .02 && o.q < .7) { const k = vh * .5, s = Math.max(2, Math.round(vw * .5 * k / (k + prof))), a = lim(1.4 - o.q * 2); g.globalAlpha = a; px(g, meio - s * P / 2 - P, P, s * P + 2 * P, Math.max(2, Math.round(s * .45)) * P + 2 * P, "#1a120c"); px(g, meio - s * P / 2, 2 * P, s * P, Math.max(2, Math.round(s * .45)) * P, S.tema.ceu[1]); g.globalAlpha = 1; }
    S.glifos.forEach(gl => { const d = Math.abs(gl.y - prof); if (d < vh * .22) { g.globalAlpha = 1 - d / (vh * .22); for (let k = 0; k < gl.w; k += 2) px(g, (gl.x + k) * P, yChao + gl.y * P, P, P, "#aef4ff"); g.globalAlpha = 1; } });
    S.livros.forEach((b, i) => { const y = yChao + b.wy * P + Math.sin(t * 2 + i) * 4 * P, x = (b.x + Math.sin(t * b.v + i * 2) * 10) * P; if (y < -30 * P || y > H + 30 * P) return; const asa = Math.floor(t * 9 + i) % 2 ? -1 : 1;
      px(g, x - P, y, 2 * P, 5 * P, "#3a2a20"); [-1, 1].forEach(l => { for (let k = 1; k <= 5; k++) px(g, x + l * k * P - (l < 0 ? P : 0), y + asa * (k - 1) * P * (k > 2 ? 1 : .5), P, 4 * P, k % 2 ? "#fffdf0" : "#d8d0b8"); }); });
    g.font = `${9 * P}px Silkscreen, monospace`; g.textAlign = "center"; g.textBaseline = "middle";
    S.teclas.forEach((k, i) => { const y = yChao + k.wy * P + Math.sin(t * 1.4 + i * 1.7) * 5 * P, x = k.x * P, s = 13 * P; if (y < -s || y > H + s) return; px(g, x, y + 2 * P, s, s, "#3f5a70"); px(g, x, y, s, s - P, "#7fa2b8"); px(g, x + P, y + P, s - 2 * P, P, "#b6d2e2"); g.fillStyle = "#16304e"; g.fillText(k.l, x + s / 2, y + s / 2 - P); });
    const yAnel = T.aneis.map(fa => yChao + onde(fa).wy * P), passou = T.aneis.map(fa => f >= fa);
    T.aneis.forEach((fa, i) => { if (yAnel[i] > -H * .3 && yAnel[i] < H * 1.3) anel(g, i, yAnel[i], t, false, passou[i]); });
    // ----- a turma -----
    const pouso = f >= T.pouso; let euY = 0;
    S.jog.forEach((j, i) => { const fj = f - (j.eu ? 0 : j.atraso), oj = onde(fj), chegou = fj >= T.pouso, pe0 = (gv - cam) * P + oj.wy * P;
      const susto = lim((fj - T.susto) / (T.cai - T.susto)), pulo = fj >= T.susto && fj < T.cai ? Math.sin(susto * 3.14) * j.alt * .5 : 0;
      const idle = fj < T.trava ? Math.abs(Math.sin(t * 5 + i)) * j.alt * .06 : 0, vira = lim((fj - T.cai) / .05), volta = chegou ? lim((fj - T.pouso) / .012) : 0;
      let gira = fj < T.cai ? 0 : chegou ? 0 : suave(vira) * 3.1416 + Math.sin(t * 5 + i) * .12; if (j.eu && !chegou && agora - S.giro < 320) gira += (agora - S.giro) / 320 * 6.2832;
      const ach = chegou && fj < T.pouso + .02 ? 1 - .32 * (1 - (fj - T.pouso) / .02) : fj >= T.susto && fj < T.susto + .012 ? .8 : 1, pe = pe0 - pulo - idle + (fj >= T.cai && !chegou ? j.alt * .2 : 0);
      if (fj >= T.cai && !chegou && oj.q > .05) { const comp = j.alt * (1.2 + oj.q * 2.6), topo = pe - j.alt * .8;   // 29/12: rastro de cometa: largo perto do bicho, afinando pra cima, na cor de cada um
        for (let k = 0; k < 12; k++) { const kk = k / 12, w = Math.max(P, Math.round(j.alt * .5 * (1 - kk) / P) * P), y = topo - kk * comp; g.globalAlpha = .7 * (1 - kk); px(g, j.x - w / 2, y - comp / 12, w, comp / 12 + P, k % 3 === 0 ? "#ffffff" : j.cor);
          if (k % 2) { g.globalAlpha = .8 * (1 - kk); px(g, j.x + (sorte(i * 9 + k, Math.floor(t * 20)) - .5) * j.alt * .9, y, P, P, "#ffffff"); } } g.globalAlpha = 1; }
      bicho(g, j, j.x, pe, gira, 2 - ach, ach); j.pe = pe; if (j.eu) euY = pe - j.alt / 2;
      if (fj >= T.susto && fj < T.cai + .02) { g.font = `${Math.round(j.alt * .5)}px Silkscreen, monospace`; g.fillStyle = "#000"; g.fillText("!", j.x + j.alt * .5 + P, pe - j.alt * 1.15 + P); g.fillStyle = "#ffd257"; g.fillText("!", j.x + j.alt * .5, pe - j.alt * 1.15); }
      if (chegou) { const w = lim((fj - T.pouso) / .05); if (w < 1) { g.globalAlpha = 1 - w; px(g, j.x - W * (j.eu ? .42 : .1) * w, pe - P, W * (j.eu ? .84 : .2) * w, (j.eu ? 2 : 1) * P, j.eu ? "#ffffff" : "#ffd257"); g.globalAlpha = 1; } } });
    S.euY = euY;
    T.aneis.forEach((fa, i) => { if (yAnel[i] > -H * .3 && yAnel[i] < H * 1.3) anel(g, i, yAnel[i], t, true, passou[i]);
      const d = (f - fa) / .05; if (d > 0 && d < 1) { g.globalAlpha = 1 - d; const r = W * .5 * d, cor = ["#39e0d0", "#ffd257", "#7af0ff"][i]; for (let a = 0; a < 90; a++) if (BAYER[(a & 3) + ((Math.floor(d * 12) & 3) << 2)] < 11) px(g, W / 2 + Math.cos(a * .0698) * r, yAnel[i] + Math.sin(a * .0698) * r * .3, 2 * P, 2 * P, cor); g.globalAlpha = 1; } });
    // riscos de velocidade nas bordas (a queda acelera)
    if (o.q > .45 && !pouso) { g.globalAlpha = lim((o.q - .45) * 3) * .55; for (let i = 0; i < 22; i++) { const x = (i % 2 ? W - sorte(i, 51) * W * .16 : sorte(i, 51) * W * .16), y = H - ((t * H * (2 + sorte(i, 52) * 2) + sorte(i, 53) * H) % (H * 1.3)); px(g, x, y, P, H * (.08 + sorte(i, 54) * .14), i % 3 ? "#7af0ff" : "#ffffff"); } g.globalAlpha = 1; }
    // as letrinhas de quem apertou tecla
    if (S.letras.length) { g.font = `${5 * P}px Silkscreen, monospace`; S.letras = S.letras.filter(L => agora - L.t < 900); S.letras.forEach(L => { const d = (agora - L.t) / 1000; g.globalAlpha = 1 - d / .9; g.fillStyle = L.cor; g.fillText(L.l, Math.round((L.x + L.vx * d) / P) * P, Math.round((L.y + L.vy * d) / P) * P); }); g.globalAlpha = 1; }
    // ----- o pouso: poeira subindo, rachaduras e o título se montando em teclas -----
    if (pouso) { const d = (f - T.pouso) / (1 - T.pouso), yp = yChao + S.D * P;
      for (let i = 0; i < 9; i++) { let x = W / 2, y = yp + P; const lado = i % 2 ? 1 : -1, n = Math.round(lim(d * 6) * (5 + i)); for (let k = 0; k < n; k++) { x += lado * (2 + sorte(i, k) * 3) * P; y += (sorte(i * 7, k) < .5 ? 1 : 0) * P; px(g, x, y, 2 * P, P, "#0a0810"); } }
      for (let i = 0; i < 28; i++) { const a = lim(d * 3 - sorte(i, 61) * .3); if (a <= 0 || a >= 1) continue; g.globalAlpha = 1 - a; px(g, W / 2 + (sorte(i, 62) - .5) * W * .7 * a, yp - a * H * (.12 + sorte(i, 63) * .3), 2 * P, 2 * P, i % 3 ? "#b6a8c8" : "#ffd257"); } g.globalAlpha = 1;
      // 29/12: a cratera embaixo da turma, a onda de choque correndo o piso e as pedras quicando
      const lg = Math.min(W * .46, (S.jog.length * .5 + 1.2) * (S.jog[0] ? S.jog[0].alt : 60)); for (let y = 0; y < 4; y++) { const w = lg * (1 - y * .2) * lim(d * 8); px(g, W / 2 - w, yp + (1 + y) * P, 2 * w, P, y ? "#0a0810" : "#2a2438"); } px(g, W / 2 - lg * lim(d * 8), yp, P * 2, P, "#7a7494"); px(g, W / 2 + lg * lim(d * 8) - 2 * P, yp, P * 2, P, "#7a7494");
      const od = lim(d * 2.4); if (od < 1) { g.globalAlpha = 1 - od; const r = W * .62 * od; for (let a = 0; a < 120; a++) { const an = a * .05236, x = W / 2 + Math.cos(an) * r, y = yp + Math.sin(an) * r * .12; if (BAYER[(a & 3) + ((Math.floor(od * 16) & 3) << 2)] < 12) px(g, x, y - P, 3 * P, 2 * P, a % 5 ? "#ffffff" : "#ffd257"); } g.globalAlpha = 1; }
      for (let i = 0; i < 14; i++) { const tt = d * (1 - T.pouso) * S.ms / 1000, vx = (sorte(i, 131) - .5) * W * .7, vy = -H * (.5 + sorte(i, 132) * .7), gr = H * 2.6; let y = vy * tt + gr * tt * tt / 2, x = W / 2 + vx * tt; if (y > 0) { const t2 = tt + 2 * vy / gr; y = Math.min(0, vy * .45 * t2 + gr * t2 * t2 / 2); if (t2 > -.9 * vy / gr) y = 0; }
        const sz = (2 + (i % 3)) * P; px(g, x, yp + y - sz, sz, sz, i % 3 ? "#544c66" : "#3a3446"); px(g, x, yp + y - sz, sz, P, "#8a84a6"); } }
    titulo(g, f, t);
    g.restore();
    // clarão do pouso (dois quadros) e o losango fechando no fim
    if (fr >= T.pouso && fr < T.pouso + 34 / S.ms) { g.globalCompositeOperation = "difference"; g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "source-over"; }
    if (f > T.fecha) { const r = (1 - suave((f - T.fecha) / (1 - T.fecha))) * (W + H) * .5, cy = H * .5; g.fillStyle = "#000"; for (let y = 0; y < H; y += P) { const dx = Math.max(0, r - Math.abs(y - cy)); g.fillRect(0, y, Math.round(W / 2 - dx), P); g.fillRect(Math.round(W / 2 + dx), y, W, P); } }
    // os sons, cada um na sua hora (uma vez só)
    if (f >= T.trava && !S.curta) toca("trava"); if (f >= T.racha) toca("racha"); if (f >= T.cai) toca("cai"); T.aneis.forEach((fa, i) => { if (f >= fa) toca("anel", i); }); if (f >= T.silencio) toca("silencio"); if (f >= T.pouso) toca("pouso");
  }
  // o nome do lugar em teclas de pedra, uma letra por vez (cada uma cai e bate); embaixo, o andar
  function titulo(g, f, t, tudo) { const { W, H, P, nome } = S, n = nome.length, d = tudo ? 1 : (f - T.titulo) / (T.fecha - T.titulo - .01); if (d <= 0) return;
    const s = Math.round(Math.min(W * .86 * (S.fx || 1) / n, H * .12, 30 * P) / P) * P, x0 = Math.round((W - n * s) / 2 / P) * P, y0 = Math.round(H * .4 * (S.fy || 1) / P) * P;
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = `${Math.round(s * .62)}px Silkscreen, monospace`;
    const cadaMs = (T.fecha - T.titulo - .01) * S.ms * (S.curta ? 1 - T.racha : 1) / (n + 2), pula = Math.max(1, Math.ceil(70 / cadaMs));   // no tempo curto as letras caem quase juntas: o som bate só em algumas
    for (let i = 0; i < n; i++) { const a = lim(d * (n + 2) - i); if (a <= 0) break; if (!tudo && i % pula === 0) toca("tecla", i); const cai = (1 - suave(a)) * H * .18, x = x0 + i * s, y = y0 - cai;
      px(g, x + P, y + 2 * P, s - 2 * P, s - P, "#1a1626"); px(g, x + P, y, s - 2 * P, s - 2 * P, "#4a4660"); px(g, x + 2 * P, y + P, s - 4 * P, P, "#7a7494"); g.fillStyle = "#000"; g.fillText(nome[i], x + s / 2 + P, y + s / 2); g.fillStyle = "#ffd257"; g.fillText(nome[i], x + s / 2, y + s / 2 - P); }
    if (S.sub && d > .85) { g.globalAlpha = lim((d - .85) / .15); g.font = `${Math.round(s * .36)}px Silkscreen, monospace`; g.fillStyle = "#f5e9d6"; g.fillText(S.sub, W / 2, y0 + s * 1.45); g.globalAlpha = 1; } }
  // "menos animação": um quadro só, a turma no fundo e o título pronto
  function parado(g) { S.mede(); const { W, H, P, vw, vh } = S, yp = Math.round(vh * .78 * (S.fy || 1)) * P; g.fillStyle = CAMADAS[2][2]; g.fillRect(0, 0, W, H); g.drawImage(S.poco, 0, yp - S.D * P, vw * P, S.poco.height * P);
    S.jog.forEach(j => bicho(g, j, j.x, yp, 0, 1, 1)); titulo(g, 1, 0, true); }

  /* ---------- rever sem abrir sala: MASM_QUEDA.rever(4) ou ?queda=4 (junte &qf=0.5 pra parar num ponto, de 0 a 1) ---------- */
  let REVER = 0;   // cada prévia tem um número: abrir outra por cima encerra a anterior
  function rever(n = 3, ms = 6500, parar = null, de = 0) {   // de (29/12) = de que ponto começa a tocar, de 0 a 1 (os botões por ato do ?devMenu=1)
    const velho = document.getElementById("quedaRever"); if (velho) { REVER++; try { fim(); } catch (e) {} velho.remove(); } const vez = ++REVER; const c = document.createElement("canvas"), W = innerWidth, H = innerHeight; c.width = W; c.height = H; c.id = "quedaRever"; c.style.cssText = "position:fixed;inset:0;z-index:99999;image-rendering:pixelated;width:100%;height:100%";
    document.body.appendChild(c); const g = c.getContext("2d"), s = (() => { try { return V6.bicho(undefined, 4); } catch (e) { return null; } })() || (() => { const b = tela(16, 14), q = b.getContext("2d"); q.fillStyle = "#6b5a52"; q.fillRect(2, 3, 12, 11); q.fillStyle = "#ffd257"; q.fillRect(3, 0, 10, 4); return b; })();
    comeca({ forca:true, W, H, P:Math.max(2, Math.round(Math.min(W, H) / 160)), ms, jog:Array.from({ length:n }, (_, i) => ({ s, eu:i === 0 })), tr:(k, v) => { try { return tr(k, v); } catch (e) { return k; } } });
    if (parar != null) { S.t0 = performance.now() - parar * ms; quadro(g, parar, performance.now()); return c; }
    de = Math.max(0, Math.min(.98, +de || 0)); if (de) { S.t0 = performance.now() - de * ms;   // começando do meio: os sons que já teriam tocado antes desse ponto não tocam todos juntos no primeiro quadro
      [["trava", T.trava], ["racha", T.racha], ["cai", T.cai], ["silencio", T.silencio], ["pouso", T.pouso]].forEach(([k, em]) => { if (de > em) S.tocou[k] = 1; }); T.aneis.forEach((fa, i) => { if (de > fa) S.tocou["anel" + i] = 1; }); }
    const t0 = performance.now() - de * ms, passo = () => { if (vez !== REVER) return; const f = Math.min(1, (performance.now() - t0) / ms); try { quadro(g, f, performance.now()); } catch (e) { console.error("[queda]", e); } if (f < 1) requestAnimationFrame(passo); else { fim(); c.remove(); } }; requestAnimationFrame(passo); return c; }
  try { const q = new URLSearchParams(location.search), n = +q.get("queda") || (q.get("replayIntro") === "1" ? Math.max(1, +q.get("introPlayers") || 4) : 0);   // 29/12: ?replayIntro=1&introPlayers=8 é o mesmo que ?queda=8
    if (QUEDA_LIGADA && n > 0) addEventListener("load", () => setTimeout(() => rever(Math.min(20, n), 6500, q.get("qf") != null ? +q.get("qf") : null), 1200)); } catch (e) {}

  /* a escolha nas Configurações (uma linha a mais no painel #cfg, antes do aviso de que fica salvo) */
  addEventListener("DOMContentLoaded", () => { try {
    if (!QUEDA_LIGADA || typeof STR === "undefined") return; const cfg = document.getElementById("cfg"), antes = cfg && cfg.querySelector('p.help[data-t="saved"]'); if (!cfg || !antes) return;
    Object.assign(STR.pt, { qdCfg:"Entrada da Masmorra", qdEpica:"Épica (a queda)", qdParada:"Parada (um quadro só)", qdCastelo:"Castelo (a de antes)" });
    Object.assign(STR.en, { qdCfg:"Dungeon entrance", qdEpica:"Epic (the fall)", qdParada:"Still (one frame)", qdCastelo:"Castle (the old one)" });
    const l = document.createElement("label"); l.id = "cQuedaL"; l.innerHTML = '<span data-t="qdCfg"></span><select id="cQueda"><option value="epica" data-t="qdEpica"></option><option value="parada" data-t="qdParada"></option><option value="castelo" data-t="qdCastelo"></option></select>';
    cfg.insertBefore(l, antes); l.querySelectorAll("[data-t]").forEach(e => { e.textContent = tr(e.dataset.t); });
    const sel = l.querySelector("select"); sel.value = gosto(); sel.onchange = () => { try { if (sel.value === "epica") localStorage.removeItem("tpEntradaMasm"); else localStorage.setItem("tpEntradaMasm", sel.value); } catch (e) {} };
    const rst = document.getElementById("cReset"); if (rst) rst.addEventListener("click", () => { try { localStorage.removeItem("tpEntradaMasm"); } catch (e) {} sel.value = "epica"; });
  } catch (e) { console.error("[queda] configurações", e); } });

  const API = { on:QUEDA_LIGADA, gosto, comeca, quadro, fim, rever, T, f:() => S && !S.fim ? S.f || 0 : 0, jog:() => S && !S.fim ? S.jog.map(j => ({ x:j.x, alt:j.alt, pe:j.pe || 0 })) : null, depura:() => S && { letras:S.letras.length, fim:S.fim, tocou:Object.keys(S.tocou), sons:S.sons || 0, curta:S.curta, ms:S.ms } };
  return API;
})();
