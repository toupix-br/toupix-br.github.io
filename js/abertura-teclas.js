/* ================= 28/12: ABERTURA NOVA DO SITE — "teclas caindo" (pedido do Mateus) =================
   No lugar da abertura de antes (o bicho cavando pra cima e as letras estourando):
     1) O SINAL: tela escura, um cursor gigante pisca duas vezes e um risco de luz abre o meio da tela;
     2) AS TECLAS: T · O · U · P · I · X caem uma a uma como teclas pesadas (achatam, levantam poeira, a tela treme cada vez mais);
        o X cai por último, com tranco, clarão de dois quadros e rachaduras embaixo do nome;
     3) O PULSO: uma onda sai do X e "pinta" a tela inicial de verdade por trás; as teclas voam pro lugar do nome lá em cima,
        o bicho dá um pulo e os botões do menu entram um depois do outro.
   - Primeira vez na sessão: completa (2,4 s). Recarregou a página na mesma sessão: curta (0,75 s).
   - QUALQUER clique, toque ou tecla pula na hora (igual à abertura antiga) e solta faíscas onde tocou. Por isso não tem botão "Pular".
     Enquanto ela está na tela, o toque é dela: não chega nos botões do menu que ainda estão escondidos atrás.
   - O relógio dela anda no máximo 100 ms por quadro (a página ainda está baixando as perguntas e pode travar): travou, ela espera em vez de
     pular pedaço; se travar demais (1 s além do tempo dela), some e deixa o menu. O clarão do X é cortado se a página travou logo antes dele.
   - Não roda (fica tudo como era): voltando de uma cavada (a cortina de terra abre direto), com "menos animação" e em link de sala (?sala=).
   - Som: só pelo motor do jogo e só se o áudio já estiver liberado (na primeira visita o navegador ainda não deixa: roda muda).
   - Se der qualquer erro, some e a tela inicial aparece normal.
   Pra rever: ?replaySplash=1 no endereço, ou ABERTURA_TECLAS.rever() no console. Pra voltar à abertura antiga: ABERTURA_TECLAS_LIGADA = false. */
const ABERTURA_TECLAS_LIGADA = true;
var ABERTURA_TECLAS = (() => {
  const NOME = "TOUPIX", lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), suave = t => t * t * (3 - 2 * t);
  const sorte = (a, b) => { let n = (a * 374761393 + b * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  let S = null; const API = { on:ABERTURA_TECLAS_LIGADA, rever:(completa = true, parar = null) => comeca(completa, parar), durou:0, ultima:null, agora:() => S && !S.fim ? Math.round(S.tv) : -1 };
  const motor = () => { try { const m = SOM.motor(); return CFG.som && m && m.ac.state === "running" ? m : null; } catch (e) { return null; } };
  function tom(f0, f1, dur, vol, tipo) { const m = motor(); if (!m) return; const t = m.ac.currentTime, o = m.ac.createOscillator(), g = m.ac.createGain(); o.type = tipo || "square"; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(m.mestre); o.start(t); o.stop(t + dur + .05); }
  const toca = (k, f) => { if (S.tocou[k]) return; S.tocou[k] = 1; try { f(); } catch (e) {} };

  // os tempos (ms): completa e curta
  const TEMPOS = c => c ? { sinal:450, cada:150, x:1330, pulso:1450, fim:2400 } : { sinal:0, cada:28, x:300, pulso:380, fim:750 };
  function monta(completa, parar) {
    const W = innerWidth, H = innerHeight, c = document.createElement("canvas"); c.id = "abTeclas"; c.width = W; c.height = H; document.body.appendChild(c);
    const u = Math.max(2, Math.round(Math.min(W, H) / 170)), s = Math.round(Math.min(W * .86 / (NOME.length + .5), H * .2, 120) / u) * u, vao = Math.round(s * .08 / u) * u, larg = NOME.length * s + (NOME.length - 1) * vao;
    let cor = "#ffd257"; try { const f = window.FERIADOS && FERIADOS.palco && FERIADOS.palco(); if (f && f.sol) cor = f.sol; } catch (e) {}
    S = { c, g:c.getContext("2d"), W, H, u, s, vao, x0:Math.round((W - larg) / 2 / u) * u, y0:Math.round((H * .46 - s / 2) / u) * u, T:TEMPOS(completa), completa, t0:performance.now(), tocou:{}, fa:[], pulou:0, cor, parar, fim:false, abriu:false, tv:0, ult:0, q:0, maior:0, travou:false, travouEm:-9999, clarao:0, noClarao:false, vaoClarao:false };
    S.g.imageSmoothingEnabled = false; document.body.classList.add("abTeclas");
    S.fonte = (() => { try { return getComputedStyle(document.querySelector("#title .logo")).fontFamily; } catch (e) { return "monospace"; } })() || "monospace";
  }
  // a cortina de terra do jogo abre (por trás), do jeito que o jogo já faz
  function abreCortina() { if (S.abriu) return; S.abriu = true; try { clearTimeout(window.v10abreT); if (window.v10abre) window.v10abre(); } catch (e) {}
    try { hopV = -300; } catch (e) {} document.body.classList.add("abEntra"); setTimeout(() => document.body.classList.remove("abEntra"), 1400); }
  function acaba() { if (!S || S.fim) return; S.fim = true; abreCortina(); removeEventListener("pointerdown", pula, true); removeEventListener("keydown", pula, true); S.c.remove(); document.body.classList.remove("abTeclas"); API.durou = Math.round(performance.now() - S.t0); API.ultima = { quadros:S.q, maiorVao:S.maior, travou:S.travou, vaoNoClarao:S.vaoClarao, clarao:S.clarao, durou:API.durou };
    try { sessionStorage.setItem("tpAbTeclas", "1"); } catch (e) {} try { if (!V6.calmo()) document.querySelector("#title .logo").classList.add("abVivo"); } catch (e) {} }
  function pula(e) { if (!S || S.fim || S.pulou) return; S.pulou = performance.now(); abreCortina(); const x = e && e.clientX != null ? e.clientX : S.W / 2, y = e && e.clientY != null ? e.clientY : S.H / 2;
    for (let i = 0; i < 14; i++) S.fa.push({ x, y, vx:(Math.random() - .5) * 520, vy:-Math.random() * 420 - 60, l:i % 3 ? "" : NOME[i % 6], cor:i % 2 ? "#ffd257" : "#7af0ff" }); }

  function tecla(g, l, x, y, ex, ey) { const { s, u } = S, w = Math.round(s * ex / u) * u, h = Math.round(s * ey / u) * u, xx = Math.round((x + (s - w) / 2) / u) * u, yy = Math.round((y + s - h) / u) * u, R = (a, b, c, d, cor) => { g.fillStyle = cor; g.fillRect(a, b, c, d); };
    R(xx, yy + 3 * u, w, h, "#2a1c12"); R(xx, yy, w, h - 2 * u, "#f5e9d6"); R(xx, yy + h - 5 * u, w, 3 * u, "#c9b38f"); R(xx + u, yy + u, w - 2 * u, u, "#ffffff"); R(xx, yy, u, h - 2 * u, "#e2d2b4"); R(xx + w - u, yy, u, h - 2 * u, "#b9a27c");
    g.font = `700 ${Math.round(h * .62)}px ${S.fonte}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#8a5a2b"; g.fillText(l, xx + w / 2 + u, yy + h / 2 - u); g.fillStyle = "#3a2414"; g.fillText(l, xx + w / 2, yy + h / 2 - 2 * u); }

  // 3) o pulso: abre um buraco redondo (com a borda pontilhada) que mostra a tela inicial de verdade
  function buraco(t) { const { g, W, H, u, s, vao, x0, y0, T } = S, n = NOME.length, R = (a, b, c, d, cor) => { g.fillStyle = cor; g.fillRect(Math.round(a / u) * u, Math.round(b / u) * u, Math.max(u, Math.round(c / u) * u), Math.max(u, Math.round(d / u) * u)); };
    { abreCortina(); if (!S.alvo) try { const rg = document.createRange(); rg.selectNodeContents(document.querySelector("#title .logo")); const r = rg.getBoundingClientRect(); if (r.width) S.alvo = { x:r.left, y:r.top, w:r.width }; } catch (e) {}   // o lugar das LETRAS do nome (não da caixa inteira)
      const k = lim((t - T.pulso) / (T.fim - T.pulso - 150)), cx = x0 + (n - .5) * (s + vao) - vao / 2, cy = y0 + s / 2, rMax = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 8 * u, r = suave(k) * rMax, passo = 2 * u;
      g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; const banda = 6 * passo;
      for (let y = Math.max(0, Math.floor((cy - r - banda) / passo) * passo); y < Math.min(H, cy + r + banda); y += passo) { const dy = y + passo / 2 - cy, meia = r > Math.abs(dy) ? Math.sqrt(r * r - dy * dy) : 0;
        if (meia > 0) g.fillRect(Math.max(0, Math.round((cx - meia) / passo) * passo), y, Math.round(2 * meia / passo) * passo, passo);   // o miolo do buraco, de uma vez
        for (let x = Math.max(0, Math.floor((cx - r - banda) / passo) * passo); x < Math.min(W, cx + r + banda); x += passo) { const d = Math.hypot(x + passo / 2 - cx, dy) - r; if (d >= 0 && d < banda && BAYER[((x / passo) & 3) + (((y / passo) & 3) << 2)] < 16 * (1 - d / banda)) g.fillRect(x, y, passo, passo); } }   // a borda pontilhada
      g.globalCompositeOperation = "source-over"; if (k < 1) { g.globalAlpha = 1 - k; for (let a = 0; a < 120; a++) R(cx + Math.cos(a * .05236) * r, cy + Math.sin(a * .05236) * r, 2 * u, 2 * u, S.cor); g.globalAlpha = 1; } }
  }
  function quadro(t) {
    const { g, W, H, u, s, vao, x0, y0, T } = S, n = NOME.length, R = (a, b, c, d, cor) => { g.fillStyle = cor; g.fillRect(Math.round(a / u) * u, Math.round(b / u) * u, Math.max(u, Math.round(c / u) * u), Math.max(u, Math.round(d / u) * u)); };
    const tX = T.x, bate = i => i === n - 1 ? tX : T.sinal + 60 + i * T.cada, tImp = t >= tX ? Math.max(tX, t - 50) : t;   // tImp: o tempo "trava" 50 ms no impacto do X
    const forca = lim((t - T.sinal) / Math.max(1, tX - T.sinal)), ultimo = [...Array(n).keys()].reduce((a, i) => t >= bate(i) && t < bate(i) + 130 ? Math.max(a, 1 - (t - bate(i)) / 130) * (i === n - 1 ? 2.2 : .5 + forca) : a, 0);
    const tr = ultimo ? Math.round((sorte(Math.floor(t / 16), 3) - .5) * 5 * u * ultimo) : 0;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.save(); g.translate(tr, Math.round(tr * .5));
    // fundo: azul-obsidiana em faixas, com a emenda pontilhada
    const faixas = ["#070a1c", "#0b1026", "#101733", "#161f42"], fh = Math.ceil(H / 4); faixas.forEach((c, i) => { g.fillStyle = c; g.fillRect(-20, i * fh, W + 40, fh + 1); if (i) for (let y = 0; y < 3; y++) for (let x = (y % 2) * u * 2 - 20; x < W + 20; x += u * 4) g.fillRect(x, i * fh - (3 - y) * u, u * 2, u); });
    // 1) o sinal: cursor piscando e o risco de luz
    if (S.completa && t < T.sinal) { const pis = t < 300 ? Math.floor(t / 75) % 2 === 0 : false; if (pis) R(W / 2 - s * .22, y0 + s * .1, s * .44, s * .8, "#f5e9d6");
      if (t >= 300) { const k = suave((t - 300) / (T.sinal - 300)); R(W / 2 - W * .5 * k, y0 + s - u, W * k, 2 * u, S.cor); if (t < 330) { g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(0, 0, W, H); } } }
    else if (t < T.pulso + 200) R(0, y0 + s + 2 * u, W, u, "#2a3566");                                // o chão onde as teclas batem
    // rachaduras embaixo do nome, depois do X
    if (t >= tX) { const k = lim((tImp - tX) / 160); for (let i = 0; i < 8; i++) { let x = x0 + (n - .5) * (s + vao) - vao, y = y0 + s + 3 * u; const lado = i % 2 ? 1 : -1, m = Math.round(k * (4 + i)); for (let j = 0; j < m; j++) { x += lado * (2 + sorte(i, j) * 4) * u; y += (sorte(i * 5, j) < .55 ? 1 : 0) * u; R(x, y, 2 * u, u, "#04050f"); } } }
    if (t >= T.pulso) buraco(t);
    // 2) as teclas (depois do pulso, voam por cima do buraco até o lugar do nome)
    for (let i = 0; i < n; i++) { const b = bate(i), dur = i === n - 1 ? 260 : 190, q = lim((t - (b - dur)) / dur); if (q <= 0) continue;
      const cai = i === n - 1 ? 1 - Math.pow(1 - q, 2.2) : q * q, y = y0 - (1 - cai) * (y0 + s * 1.5), d = t - b, ach = d >= 0 && d < 140 ? 1 - .3 * (1 - d / 140) : 1;
      let x = x0 + i * (s + vao), yy = y, esc = 1;
      if (t >= T.pulso) { const v = suave(lim((t - T.pulso - 120) / 520)), al = S.alvo; if (al) { const k = al.w / (n * (s + vao)); x = x + (al.x + i * (s + vao) * k - x) * v; yy = y + (al.y - y) * v; esc = 1 + (k - 1) * v; g.globalAlpha = 1 - lim((t - T.pulso - 560) / 120); } else g.globalAlpha = 1 - v; }
      if (g.globalAlpha > 0) { if (esc !== 1) { g.save(); g.translate(x, yy); g.scale(esc, esc); tecla(g, NOME[i], 0, 0, 2 - ach, ach); g.restore(); } else tecla(g, NOME[i], x, yy, 2 - ach, ach); } g.globalAlpha = 1;
      if (d >= 0 && d < 260 && t < T.pulso + 100) { g.globalAlpha = 1 - d / 260; for (let k = 0; k < (i === n - 1 ? 14 : 6); k++) { const a = sorte(i, k) * 3.14, r = (d / 260) * s * (.5 + sorte(i * 3, k)); R(x + s / 2 + Math.cos(a) * r * 1.4, y0 + s - Math.sin(a) * r * .6, 2 * u, 2 * u, k % 3 ? "#b6a88f" : S.cor); } g.globalAlpha = 1; }
      if (d >= 0) toca("t" + i, () => i === n - 1 ? (tom(120, 34, .5, .5, "sine"), tom(900, 200, .08, .12)) : tom(520 + i * 90, 300 + i * 60, .06, .11)); }
    // faíscas de quem clicou
    if (S.pulou) { const d = (performance.now() - S.pulou) / 1000; g.font = `${6 * u}px ${S.fonte}`; S.fa.forEach(f => { g.globalAlpha = lim(1 - d / .4); const x = f.x + f.vx * d, y = f.y + f.vy * d + 900 * d * d; if (f.l) { g.fillStyle = f.cor; g.fillText(f.l, x, y); } else R(x, y, 2 * u, 2 * u, f.cor); }); g.globalAlpha = 1; }
    g.restore();
    // clarão do X (dois quadros)
    S.noClarao = false; if (t >= tX && t < tX + 34 && S.completa && t - S.travouEm > 400 && S.clarao < 2) { S.clarao++; S.noClarao = true; g.globalCompositeOperation = "difference"; g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "source-over"; }
  }
  function roda() { if (!S || S.fim) return; const agora = performance.now(), dt = S.ult ? agora - S.ult : 0; S.ult = agora; S.tv += Math.min(dt, 100); S.q++; if (dt > S.maior) S.maior = Math.round(dt); if (dt > 120) { S.travou = true; S.travouEm = S.tv; if (S.noClarao) S.vaoClarao = true; }
    if (S.parar == null && agora - S.t0 > S.T.fim + 1000) return acaba();                          // a página travou demais: some e deixa o menu
    let t = S.parar != null ? S.parar : S.tv; if (S.pulou && S.parar == null) { const d = performance.now() - S.pulou; S.c.style.opacity = String(lim(1 - d / 150)); if (d >= 150) return acaba(); }
    try { quadro(t); } catch (e) { console.error("[abertura]", e); return acaba(); } if (S.parar != null) return; if (t >= S.T.fim) return acaba(); requestAnimationFrame(roda); }
  function comeca(completa, parar) { if (S && !S.fim) acaba(); monta(completa, parar); if (parar == null) { addEventListener("pointerdown", pula, true); addEventListener("keydown", pula, true); } roda(); }

  /* 29/12: o index.html já marca a página no primeiro quadro (abNova): a cortina fica escura e fechada, e a abertura antiga escondida, até este
     arquivo chegar. "segura" = essa espera está valendo. Com ela, a abertura nova roda mesmo se a antiga já tiver terminado por trás (internet lenta). */
  const raizH = document.documentElement, segura = raizH.classList.contains("abNova") && !raizH.classList.contains("abSolta");
  const solta = () => { try { clearTimeout(window.abNovaT); raizH.classList.remove("abNova"); raizH.classList.add("abSolta"); } catch (e) {} };
  try { const q = new URLSearchParams(location.search), cort = document.getElementById("v6cort"), forca = q.get("replaySplash") === "1";
    if (ABERTURA_TECLAS_LIGADA && cort && (cort.classList.contains("intro") || forca || segura)) {
      // a abertura de antes estava começando: tira o desenho dela (o bicho cavando) e as letras, e segura a cortina fechada por trás da nova
      clearTimeout(window.v10abreT); const cine = document.getElementById("v10cine"); if (cine) cine.remove(); cort.classList.remove("cine");
      const lg = document.getElementById("v6logo"); if (lg) lg.innerHTML = "";                       // as letras, o bicho e a frase da abertura antiga saem (senão voavam pro nome quando a cortina abre)
      let ja = false; try { ja = sessionStorage.getItem("tpAbTeclas") === "1"; } catch (e) {}
      comeca(forca || !ja, q.get("st") != null ? +q.get("st") : null); } } catch (e) { console.error("[abertura]", e); try { if (window.v10abre) window.v10abre(); } catch (e2) {} }
  solta();   // a tela das teclas já está por cima (ou a abertura não vai rodar): a cortina volta a obedecer ao jogo
  return API;
})();
