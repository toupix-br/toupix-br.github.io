/* 14/12 (pedido do quito): DESAFIO ACADÊMICO — a SALA DE AULA (pixel art)
   Inspirada na foto que ele mandou: parede creme em cima e azul embaixo, quadro branco grande, janelas, porta,
   ventiladores de teto, luminárias, chão de lajota clara, carteiras brancas e cadeiras azuis.
   - A NAJA é a professora: de frente pra turma, de avental branco com bolso e canetas, óculos redondos,
     e segura o apontador com a ponta do rabo (cobra não tem mão!). Usa a cor de naja que a pessoa escolheu na loja.
   - Os ALUNOS ficam sentados nas carteiras, vistos de costas (como na foto): o bicho da pessoa (com chapéu, roupa e tudo)
     na fila da frente da câmera, no meio, com uma setinha "VOCÊ"; nas outras carteiras, colegas sorteados.
   - Quem acerta: a turma pula, a naja fica feliz e solta confete. Quem erra: a naja balança a cabeça e a turma faz "óóó".
   - Detalhes vivos: ventilador girando, relógio com a hora de verdade, nuvens na janela, poeirinha no raio de sol,
     vapor do café da professora, a naja piscando e mostrando a língua, colegas levantando a mão de vez em quando.
   Não usa nada do Firebase. Desenha num canvas próprio (#acSala).
   API: ACAD_SALA.monta(el) · liga({ materia }) · desliga() · quadro() -> {x,y,w,h} em px da tela · reage("certo"|"erro"|"pergunta"|"mao"|"fim") · aoMedir(fn) */
(function () {
  let cv = null, g = null, bg = null, raf = 0, vivo = false, W = 0, H = 0, U = 3, lw = 0, lh = 0, L = null, t0 = 0, ult = 0, relogio = 0;
  let alunos = [], parts = [], naja = { humor: "", ate: 0, pisca: 0, lingua: 0, aponta: 0 }, tremor = 0, medida = null, cacheNaja = new Map(), materia = "";
  const reduz = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches || (window.V6 && V6.calmo && V6.calmo()); } catch (e) { return false; } };
  const BICHOS = ["toupeira", "toupmarrom", "tatu", "coelho", "raposa", "texugo", "pinguim", "capivara", "gato", "caramelo", "sapo", "coruja", "jabuti", "panda", "dino"];
  const CAPAS = ["capacete", "capAzul", "capRosa", "capVerde", "capRoxo", "capPreto", "bone", "gorro", "palha", "festa", "cartola", "mago"];
  const ROUPAS = ["semRoupa", "semRoupa", "camisa", "listrada", "macacao"];
  const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  const cl = (v, a, z) => Math.max(a, Math.min(z, v));

  /* ---------- cores (da foto) ---------- */
  const COR = { teto: "#f4f1ea", teto2: "#e3ded3", creme: "#efdcae", creme2: "#e2cc98", creme3: "#f6e7c2", azul: "#b9c6e6", azul2: "#a3b2d8", azul3: "#c9d4ef", faixa: "#8e9dc6",
    quadro: "#fbfbf7", quadro2: "#eef0ec", moldura: "#b8bfc6", moldura2: "#8d959e", piso: "#ece9e2", piso2: "#e2ded5", rejunte: "#cfcac0",
    mesa: "#f1f2f0", mesa2: "#d6d9dc", mesa3: "#b4b9bf", metal: "#9aa3ab", metal2: "#6f7880", cad: "#2f5fd0", cad2: "#4b7cf0", cad3: "#1f3f94",
    janela: "#ffffff", vidro: "#9fd3f5", vidro2: "#c9e8fb", porta: "#f0e6cf", porta2: "#d7c9a6", madeira: "#9a6a3a", madeira2: "#7a4f28", madeira3: "#b98552" };

  function P(c, x, y, w, h, cor) { c.fillStyle = cor; c.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); }
  function linha(c, x0, y0, x1, y1, cor, esp = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); c.fillStyle = cor;
    for (let i = 0; i <= n; i++) c.fillRect(Math.round(x0 + (x1 - x0) * i / n - (esp - 1) / 2), Math.round(y0 + (y1 - y0) * i / n - (esp - 1) / 2), esp, esp); }
  function quad(c, pts, cor) { c.fillStyle = cor; const ys = pts.map(p => p[1]), y0 = Math.round(Math.min(...ys)), y1 = Math.round(Math.max(...ys));
    for (let y = y0; y <= y1; y++) { const xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length];
        if ((a[1] <= y + .5 && b[1] > y + .5) || (b[1] <= y + .5 && a[1] > y + .5)) xs.push(a[0] + (y + .5 - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let i = 0; i + 1 < xs.length; i += 2) { const xa = Math.round(xs[i]), xb = Math.round(xs[i + 1]); if (xb > xa) c.fillRect(xa, y, xb - xa, 1); } } }

  /* ---------- geometria da sala (em pixels "grandes": a tela é lw x lh, cada um vale U pixels) ---------- */
  function mede() {
    W = innerWidth; H = innerHeight; U = W < 700 ? 3 : H > 1050 ? 5 : 4;
    lw = Math.ceil(W / U); lh = Math.ceil(H / U);
    const retrato = lw / lh < 1.05, cx = lw / 2;
    // a barra de cima (sair/vidas) e a de baixo (resposta) cobrem um pedaço: a sala é montada no espaço que sobra
    const topo = Math.ceil(54 / U), baixo = Math.ceil((retrato ? (W <= 520 ? 122 : 78) : 80) / U), hu = lh - topo - baixo;
    const tetoH = topo + Math.round(hu * (retrato ? .05 : .07)), yH = topo + Math.round(hu * .36), fy = topo + Math.round(hu * .56);
    const zs = [3.1, 2.3, 1.6], ncol = retrato ? 3 : (lw / lh >= 1.5 ? 5 : 4), esp = .85, dw = .62;
    const K = (lh - Math.round(baixo * .25) - yH) * zs[2], zParede = K / (fy - yH);
    const Xmax = (ncol - 1) / 2 * esp, Fx = Math.min(K, retrato ? 1e9 : lh * .5, (lw / 2 - 3) * zs[2] / (Xmax + dw / 2));
    const qx0 = Math.round(retrato ? lw * .05 : lw * .26), qx1 = Math.round(retrato ? lw * .95 : lw * .74);
    const qy0 = tetoH + Math.round(hu * .06), qy1 = topo + Math.round(hu * (retrato ? .41 : .4));
    L = { retrato, cx, tetoH, fy, yH, K, zs, ncol, esp, dw, Fx, qx0, qx1, qy0, qy1, zParede, topo, faixa: topo + Math.round(hu * .47) };
    L.chao = z => L.yH + L.K / z;                       // onde fica o chão na profundidade z
    L.x = (X, z) => L.cx + X * L.Fx / z;                 // x na tela
    L.alt = (h, z) => h * L.Fx / z;                      // altura h vira quantos pixels
    // a naja: na frente do quadro, do lado direito (no retrato, um pouco por cima do canto do quadro)
    L.najaS = retrato ? cl(Math.round(L.fy - L.qy1 + 18), 42, 64) : cl(Math.round(lh * .35), 50, 92);
    L.najaX = retrato ? Math.round(lw * .80) : Math.round(lw * .815); L.najaY = L.chao(L.zParede - .35);
    L.mesaX = retrato ? Math.round(lw * .2) : Math.round(lw * .17);
  }

  /* ---------- fundo parado (desenhado uma vez por tamanho de tela) ---------- */
  function fundo() {
    bg = document.createElement("canvas"); bg.width = lw; bg.height = lh; const c = bg.getContext("2d");
    const { tetoH, fy, qx0, qx1, qy0, qy1, faixa, retrato } = L;
    // parede: creme em cima, azul embaixo (com a faixa), um pouco de sombra perto do teto e dos cantos
    P(c, 0, 0, lw, fy, COR.creme);
    for (let y = tetoH; y < faixa; y++) for (let x = 0; x < lw; x++) if (rnd(x * 7 + y, 3) < .035) P(c, x, y, 1, 1, rnd(x, y) < .5 ? COR.creme2 : COR.creme3);
    P(c, 0, faixa, lw, fy - faixa, COR.azul); P(c, 0, faixa, lw, 1, COR.faixa); P(c, 0, faixa + 1, lw, 1, COR.azul3);
    for (let y = faixa + 2; y < fy; y++) for (let x = 0; x < lw; x++) if (rnd(x * 3 + y * 5, 9) < .03) P(c, x, y, 1, 1, COR.azul2);
    P(c, 0, fy - 2, lw, 2, COR.azul2); P(c, 0, fy - 1, lw, 1, "#8a97bd");                                  // rodapé
    P(c, 0, tetoH, lw, 2, "#d6c18d");                                                                   // sombra do teto na parede
    // teto (claro, com as placas)
    P(c, 0, 0, lw, tetoH, COR.teto); P(c, 0, tetoH - 1, lw, 1, COR.teto2);
    for (let x = 0; x < lw; x += 24) P(c, x, 0, 1, tetoH - 1, "#ebe6db");
    // luminárias (tubos), como na foto
    const lums = retrato ? [.25, .75] : [.2, .5, .8];
    lums.forEach(f => { const x = Math.round(lw * f), w = Math.round(lw * (retrato ? .26 : .16)), y = Math.max(2, Math.round(tetoH * .35));
      P(c, x - w / 2 - 1, y - 1, w + 2, 5, "#c9c4b9"); P(c, x - w / 2, y, w, 3, "#ffffff"); P(c, x - w / 2, y + 1, w, 1, "#fffbe6"); P(c, x - w / 2, y + 3, w, 1, "#b7b1a5"); });
    // janela (paisagem: à esquerda, grande; retrato: uma fresta na beirada)
    if (!retrato) {
      const jx = Math.round(lw * .025), jw = Math.round(lw * .17), jy = tetoH + Math.round(lh * .06), jh = Math.round(lh * .31);
      L.jan = { x: jx, y: jy, w: jw, h: jh };
      P(c, jx - 2, jy - 2, jw + 4, jh + 5, "#d9dde2"); P(c, jx - 1, jy - 1, jw + 2, jh + 2, "#f7f8f9"); P(c, jx - 3, jy + jh + 2, jw + 6, 2, "#c4c9cf");  // parapeito
    } else L.jan = { x: 0, y: L.tetoH + Math.round(lh * .06), w: Math.max(4, Math.round(lw * .03)), h: Math.round(lh * .26) };
    // porta (paisagem: à direita, entreaberta como na foto)
    if (!retrato) {
      const px = Math.round(lw * .885), pw = Math.round(lw * .085), py = Math.round(lh * .2), ph = fy - py;
      P(c, px - 2, py - 2, pw + 4, ph + 2, "#cdbf9b"); P(c, px, py, pw, ph, "#f7e9a6");                  // batente e o corredor amarelo lá fora
      P(c, px + 2, py + 4, pw - 4, ph - 4, "#efe0a0"); P(c, px + pw - 6, py + 8, 3, ph - 12, "#e6d48a");
      quad(c, [[px, py], [px + Math.round(pw * .62), py + 3], [px + Math.round(pw * .62), fy + 1], [px, fy]], COR.porta);    // a folha da porta
      quad(c, [[px + Math.round(pw * .58), py + 3], [px + Math.round(pw * .62), py + 3], [px + Math.round(pw * .62), fy + 1], [px + Math.round(pw * .58), fy]], COR.porta2);
      P(c, px + Math.round(pw * .46), py + Math.round(ph * .5), 3, 2, "#9aa0a6");                           // maçaneta
      P(c, px + Math.round(pw * .12), py + Math.round(ph * .12), Math.round(pw * .34), Math.round(ph * .1), "#fff8e8");   // plaquinha "SALA"
      P(c, px + Math.round(pw * .12), py + Math.round(ph * .12), Math.round(pw * .34), 1, "#b08b4a");
      for (let i = 0; i < 3; i++) P(c, px + Math.round(pw * .15), py + Math.round(ph * .14) + i * 2, Math.round(pw * .26), 1, "#6b5a3a");
      // interruptor e aviso
      P(c, px - 8, Math.round(lh * .3), 3, 5, "#f2f2ee"); P(c, px - 7, Math.round(lh * .3) + 1, 1, 3, "#c9c9c2");
    }
    // mural de cortiça com papéis (paisagem, entre o quadro e a porta) e tabela periódica (entre a janela e o quadro)
    if (!retrato) {
      const mx = Math.round(lw * .765), mw = Math.round(lw * .1), my = Math.round(lh * .17), mh = Math.round(lh * .14);
      P(c, mx - 1, my - 1, mw + 2, mh + 2, COR.madeira2); P(c, mx, my, mw, mh, "#c99a5b");
      for (let i = 0; i < 40; i++) P(c, mx + rnd(i, 1) * mw, my + rnd(i, 2) * mh, 1, 1, "#b0844a");
      [["#fff6a8", .08, .1], ["#a8e0ff", .5, .08], ["#ffc2d6", .3, .52], ["#ffffff", .62, .5]].forEach(([cor, fx, fy2], i) => {
        const x = mx + Math.round(mw * fx), y = my + Math.round(mh * fy2), w = Math.round(mw * .32), h = Math.round(mh * .38);
        P(c, x + 1, y + 1, w, h, "#00000022"); P(c, x, y, w, h, cor); for (let k = 2; k < h - 1; k += 2) P(c, x + 1, y + k, w - 3 - (k * 3 + i) % 4, 1, "#7f8a99");
        P(c, x + Math.round(w / 2), y, 1, 1, ["#e0332a", "#2f5fd0", "#2fa84f", "#f2a93b"][i]); });
      const tx = Math.round(lw * .205), tw = Math.round(lw * .04), ty = Math.round(lh * .18), th = Math.round(lh * .1);
      P(c, tx - 1, ty - 1, tw + 2, th + 2, "#7f8a99"); P(c, tx, ty, tw, th, "#ffffff");
      const cores = ["#ff9aa2", "#ffd59a", "#fff59a", "#b5ead7", "#9ad0ff", "#c7b5ff"];
      for (let yy = 0; yy < 5; yy++) for (let xx = 0; xx < 6; xx++) { if (yy === 0 && xx > 0 && xx < 5) continue; if (yy === 1 && xx > 1 && xx < 4) continue;
        P(c, tx + 1 + xx * Math.max(1, Math.floor((tw - 2) / 6)), ty + 2 + yy * Math.max(1, Math.floor((th - 3) / 5)), Math.max(1, Math.floor((tw - 2) / 6) - 1 || 1), Math.max(1, Math.floor((th - 3) / 5) - 1 || 1), cores[(xx + yy) % 6]); }
    }
    // quadro branco: moldura de alumínio, brilho na diagonal, bandeja com canetas e apagador
    P(c, qx0 - 3, qy0 - 3, qx1 - qx0 + 6, qy1 - qy0 + 6, COR.moldura2); P(c, qx0 - 2, qy0 - 2, qx1 - qx0 + 4, qy1 - qy0 + 4, COR.moldura);
    P(c, qx0 - 2, qy0 - 2, qx1 - qx0 + 4, 1, "#dfe3e7"); P(c, qx0, qy0, qx1 - qx0, qy1 - qy0, COR.quadro);
    for (let i = 0; i < 3; i++) { const x0 = qx0 + Math.round((qx1 - qx0) * (.12 + i * .3)), w = 6 + i * 3;
      for (let y = qy0; y < qy1; y++) { const x = x0 + Math.round((y - qy0) * .55); for (let k = 0; k < w; k++) if (x + k > qx0 && x + k < qx1 - 1) P(c, x + k, y, 1, 1, "#ffffff"); } }
    for (let y = qy0; y < qy1; y += 1) for (let x = qx0; x < qx1; x++) if (rnd(x + y * 1.3, 17) < .006) P(c, x, y, 1, 1, COR.quadro2);   // marca de apagador velho
    P(c, qx0 + 2, qy0 + 1, 1, 1, "#d8dde2");
    const ty2 = qy1 + 2; P(c, qx0 + 4, ty2, qx1 - qx0 - 8, 2, COR.moldura2); P(c, qx0 + 4, ty2, qx1 - qx0 - 8, 1, "#c9cfd5");
    [["#e0332a", .14], ["#2f5fd0", .19], ["#222", .24], ["#2fa84f", .29]].forEach(([cor, f]) => { const x = qx0 + Math.round((qx1 - qx0) * f); P(c, x, ty2 - 1, 5, 1, "#f1f1f1"); P(c, x + 5, ty2 - 1, 1, 1, cor); P(c, x, ty2 - 1, 1, 1, cor); });
    { const x = qx0 + Math.round((qx1 - qx0) * .72); P(c, x, ty2 - 2, 9, 2, "#2c2c34"); P(c, x, ty2 - 3, 9, 1, "#5a6b8a"); }
    // relógio (o ponteiro é desenhado ao vivo)
    L.rel = { x: Math.round(L.cx), y: Math.round((L.tetoH + L.qy0) / 2) + (retrato ? 0 : 0), r: Math.max(4, Math.min(8, Math.round((L.qy0 - L.tetoH) / 2) - 1)) };
    if (!retrato) { L.rel.x = Math.round(lw * .5); }
    // chão: lajota clara com rejunte, em perspectiva (cada pixel calcula em que lajota cai)
    for (let y = fy; y < lh; y++) { const z = L.K / (y + .5 - L.yH), zt = z / .55;
      for (let x = 0; x < lw; x++) { const X = (x + .5 - L.cx) * z / L.Fx / .55, fx = X - Math.floor(X), fz = zt - Math.floor(zt);
        const rej = fx < .035 * (4 / z) + .01 || fz < .05 * (3 / z) * (z > 3 ? 1 : 1);
        let cor = rej ? COR.rejunte : ((Math.floor(X) + Math.floor(zt)) & 1) ? COR.piso : COR.piso2;
        if (!rej && rnd(x * 1.7 + y * 3.1, 5) < .04) cor = "#f6f4ef";
        P(c, x, y, 1, 1, cor); } }
    // reflexo das luminárias no chão
    lums.forEach(f => { const x = Math.round(lw * f); for (let y = fy + 4; y < lh; y += 2) { const w = Math.round((y - fy) * .3 + 3); c.fillStyle = "rgba(255,255,255,.10)"; c.fillRect(Math.round(x - w / 2 + (x - L.cx) * (y - fy) / 90), y, w, 1); } });
    // sombra da parede no chão
    c.fillStyle = "rgba(90,80,60,.12)"; c.fillRect(0, fy, lw, 2);
    // vaso de planta (canto) e lixeira
    const plX = retrato ? Math.round(lw * .04) : Math.round(lw * .225), plY = L.chao(L.zParede - .1);
    planta(c, plX, plY, retrato ? 1 : 1.3);
    if (!retrato) { const lx = Math.round(lw * .86), ly = L.chao(L.zParede - .3); P(c, lx - 4, ly - 9, 8, 9, "#3b8f5a"); P(c, lx - 4, ly - 9, 8, 1, "#5cc07f"); P(c, lx - 3, ly - 7, 1, 6, "#2f7349"); P(c, lx + 1, ly - 7, 1, 6, "#2f7349"); P(c, lx - 2, ly - 11, 3, 2, "#ffffff"); }
    // mesa da professora: madeira, com livros, maçã, globo e caneca (o vapor sobe ao vivo)
    mesaProf(c);
  }
  function planta(c, x, y, k) {
    P(c, x - 3 * k, y - 7 * k, 6 * k, 7 * k, "#c0603a"); P(c, x - 4 * k, y - 8 * k, 8 * k, 2 * k, "#d7774d"); P(c, x - 2 * k, y - 6 * k, 1 * k, 5 * k, "#a24d2c");
    const fol = [[0, -16, -5, -10], [0, -15, 5, -11], [0, -18, -2, -12], [0, -14, 6, -15], [0, -13, -7, -14], [0, -19, 3, -16]];
    fol.forEach(([a, b, d, e], i) => { linha(c, x, y - 8 * k, x + d * k, y + e * k, i % 2 ? "#3d9a4f" : "#2f7d3e", Math.max(1, Math.round(k))); P(c, x + d * k - k, y + e * k - k, 2 * k, 2 * k, "#5cc06a"); });
  }
  function mesaProf(c) {
    const x = L.mesaX, y = L.chao(L.zParede - .5), w = Math.round(L.retrato ? lw * .3 : lw * .17), h = Math.round(L.retrato ? lh * .075 : lh * .11), x0 = Math.round(x - w / 2), top = Math.round(y - h);
    L.mesa = { x0, top, w, h };
    P(c, x0 + 2, y - 1, w - 2, 2, "rgba(60,40,20,.25)");
    P(c, x0, top, w, h, COR.madeira); P(c, x0, top, w, 2, COR.madeira3); P(c, x0, top + 2, w, 1, COR.madeira2);
    P(c, x0 + 2, top + 4, w - 4, h - 6, "#8c5f33"); for (let i = 0; i < 4; i++) P(c, x0 + 3, top + 6 + i * Math.max(2, Math.round((h - 8) / 4)), w - 6, 1, "#a87443");
    P(c, x0 + Math.round(w * .7), top + Math.round(h * .45), 3, 1, "#e3c07a");   // puxador da gaveta
    // em cima: pilha de livros, maçã, globo e caneca
    const lv = [["#c0392b", 0], ["#2f5fd0", 2], ["#2fa84f", 4]];
    lv.forEach(([cor, k], i) => { const bw = Math.round(w * .28) - i, bx = x0 + 3 + i; P(c, bx, top - 2 - k, bw, 2, cor); P(c, bx + bw - 1, top - 2 - k, 1, 2, "#f4efe2"); });
    const ax = x0 + Math.round(w * .46), ay = top - 3; P(c, ax, ay, 4, 3, "#d62d2d"); P(c, ax + 1, ay - 1, 2, 1, "#e85050"); P(c, ax + 1, ay, 1, 1, "#ff8a8a"); P(c, ax + 2, ay - 2, 1, 1, "#5a3a1a"); P(c, ax + 3, ay - 2, 1, 1, "#3fae5c");
    const gx = x0 + Math.round(w * .66), gy = top - 8; P(c, gx + 2, top - 2, 3, 2, "#7a6a50"); P(c, gx + 3, top - 3, 1, 1, "#7a6a50");
    for (let yy = 0; yy < 6; yy++) for (let xx = 0; xx < 7; xx++) { const dx = (xx - 3) / 3.5, dy = (yy - 2.5) / 3; if (dx * dx + dy * dy <= 1) P(c, gx + xx, gy + yy, 1, 1, rnd(xx, yy) < .4 ? "#3fae5c" : "#3d8bd9"); }
    P(c, gx + 1, gy + 1, 1, 1, "#bfe4ff");
    const mx = x0 + w - Math.round(w * .14), my = top - 4; P(c, mx, my, 4, 4, "#f2f2ee"); P(c, mx + 4, my + 1, 1, 2, "#f2f2ee"); P(c, mx, my, 4, 1, "#6b3f1f"); P(c, mx + 1, my + 2, 2, 1, "#e0332a");
    L.cafe = { x: mx + 1, y: my - 1 };
  }

  /* ---------- carteiras e alunos ---------- */
  function montaAlunos() {
    const lista = [], meu = (() => { try { return { ...V6.S.uso }; } catch (e) { return {}; } })();
    L.zs.forEach((z, r) => { for (let i = 0; i < L.ncol; i++) {
      const X = (i - (L.ncol - 1) / 2) * L.esp, eu = r === 2 && i === Math.floor(L.ncol / 2) && L.ncol % 2 === 1 || (r === 2 && L.ncol % 2 === 0 && i === L.ncol / 2 - 1);
      const k = r * 10 + i, ocupada = eu || rnd(k, 7) < .72;
      lista.push({ X, z, r, eu, ocupada, uso: eu ? meu : { bicho: BICHOS[Math.floor(rnd(k, 11) * BICHOS.length)], chapeu: CAPAS[Math.floor(rnd(k, 13) * CAPAS.length)], roupa: ROUPAS[Math.floor(rnd(k, 19) * ROUPAS.length)], rosto: "semRosto" },
        fase: rnd(k, 3) * 6, mao: 0, pulo: 0, spr: null, sprMao: null, mochila: rnd(k, 23) < .35 ? ["#e0332a", "#f2a93b", "#3fae5c", "#8a4fc4"][Math.floor(rnd(k, 29) * 4)] : null });
    } });
    alunos = lista;
  }
  function sprites(a) {
    if (a.spr !== null || !window.V6 || !V6.aluno) return; const zc = a.z - .3, alt = L.alt(L.retrato ? .9 : .78, zc) * U, k = alt / 46;
    try { a.spr = V6.aluno(k * 2, a.uso, false); a.sprMao = V6.aluno(k * 2, a.uso, true); a.k = k; } catch (e) { a.spr = false; }
  }
  function carteira(c, a) {
    const { X, z } = a, hw = L.dw / 2, zf = z + .34, h = .45;
    const pA = [L.x(X - hw, z), L.chao(z) - L.alt(h, z)], pB = [L.x(X + hw, z), pA[1]], pC = [L.x(X + hw, zf), L.chao(zf) - L.alt(h, zf)], pD = [L.x(X - hw, zf), pC[1]];
    // pernas (metal)
    [[X - hw + .04, zf], [X + hw - .04, zf], [X - hw + .04, z + .02], [X + hw - .04, z + .02]].forEach(([xx, zz], i) => {
      const x = L.x(xx, zz), y0 = L.chao(zz) - L.alt(h, zz), y1 = L.chao(zz); linha(c, x, y0, x, y1, i < 2 ? COR.metal2 : COR.metal, Math.max(1, Math.round(L.alt(.03, zz)))); });
    linha(c, L.x(X - hw + .04, z + .2), L.chao(z + .2) - L.alt(.1, z + .2), L.x(X + hw - .04, z + .2), L.chao(z + .2) - L.alt(.1, z + .2), COR.metal2);
    // tampo branco (com a borda da frente mais escura)
    quad(c, [pD, pC, pB, pA], COR.mesa); const esp = Math.max(1, Math.round(L.alt(.04, z)));
    P(c, pA[0], pA[1], pB[0] - pA[0], esp, COR.mesa2); P(c, pA[0], pA[1] + esp, pB[0] - pA[0], 1, COR.mesa3);
    P(c, pD[0] + 1, pD[1], pC[0] - pD[0] - 2, 1, "#ffffff");
    // caderno e lápis em algumas carteiras
    if (a.ocupada && rnd(a.r * 10 + a.X, 41) < .7) { const cx = (pA[0] + pB[0]) / 2 + (rnd(a.X, a.z) - .5) * 4, cy = (pA[1] + pD[1]) / 2; const w = L.alt(.16, z);
      P(c, cx - w, cy - 1, w * 2, Math.max(2, w * .5), rnd(a.X, 5) < .5 ? "#fff6d8" : "#dff1ff"); P(c, cx, cy - 1, 1, Math.max(2, w * .5), "#9aa3ab"); P(c, cx + w + 1, cy, Math.max(2, w * .7), 1, "#f2c230"); }
  }
  function cadeira(c, a, o) {
    const { X } = a, zc = a.z - .3, hw = .26, s = L.alt(1, zc);
    const xa = L.x(X - hw, zc), xb = L.x(X + hw, zc), yb = L.chao(zc);
    if (o === "assento") { // assento (fica atrás do aluno)
      const ys = yb - L.alt(.27, zc); quad(c, [[L.x(X - hw, zc + .3), L.chao(zc + .3) - L.alt(.27, zc + .3)], [L.x(X + hw, zc + .3), L.chao(zc + .3) - L.alt(.27, zc + .3)], [xb, ys], [xa, ys]], COR.cad);
      return; }
    // encosto azul + pés de metal (fica na frente do aluno)
    [[X - hw + .03, zc], [X + hw - .03, zc]].forEach(([xx]) => { const x = L.x(xx, zc); linha(c, x, yb - L.alt(.5, zc), x, yb, COR.metal2, Math.max(1, Math.round(s * .028))); });
    const y0 = yb - L.alt(.5, zc), y1 = yb - L.alt(.32, zc);
    P(c, xa, y0, xb - xa, y1 - y0, COR.cad); P(c, xa, y0, xb - xa, Math.max(1, Math.round(s * .03)), COR.cad2); P(c, xa, y1 - 1, xb - xa, 1, COR.cad3);
    P(c, xa, y0, 1, y1 - y0, COR.cad3); P(c, xb - 1, y0, 1, y1 - y0, COR.cad3);
    for (let i = 1; i < 3; i++) P(c, xa + 2, y0 + Math.round((y1 - y0) * i / 3), Math.max(1, (xb - xa) * .35), 1, COR.cad2);
    const ys = yb - L.alt(.27, zc); P(c, xa - 1, ys, xb - xa + 2, Math.max(1, Math.round(s * .035)), COR.cad3);
    if (a.mochila && a.ocupada) { const mx = xb + 1, my = yb - L.alt(.2, zc), mw = L.alt(.14, zc), mh = L.alt(.2, zc); P(c, mx, my, mw, mh, a.mochila); P(c, mx, my, mw, 1, "#ffffff55"); P(c, mx + 1, my + mh * .45, mw - 2, 1, "#00000033"); }
  }

  /* ---------- a naja professora (de frente, avental, óculos, apontador no rabo) ---------- */
  const NB = ["#25262c", "#454852", "#101014"], NV = ["#f2c230", "#ffe27a", "#b88a12"];
  function nSpr(w, h) { return { w, h, p: new Array(w * h).fill(null) }; }
  const nSet = (s, x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < s.w && y < s.h) s.p[y * s.w + x] = c; };
  const nGet = (s, x, y) => (x < 0 || y < 0 || x >= s.w || y >= s.h) ? null : s.p[y * s.w + x];
  function nEll(s, cx, cy, rx, ry, pal) { for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++) for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) {
    const dx = (x + .5 - cx) / rx, dy = (y + .5 - cy) / ry; if (dx * dx + dy * dy > 1) continue; const t = dx * .6 + dy * .8; nSet(s, x, y, t < -.42 ? pal[1] : t > .42 ? pal[2] : pal[0]); } }
  function nOut(s, c) { const add = []; for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++)
    if (!nGet(s, x, y) && (nGet(s, x - 1, y) || nGet(s, x + 1, y) || nGet(s, x, y - 1) || nGet(s, x, y + 1))) add.push([x, y]); add.forEach(([x, y]) => nSet(s, x, y, c)); }
  function desenhaNaja(humor, pisca, lingua, balanco, aponta) {
    // 15/12 (pedido do quito: "melhorar o design da cobra"): desenho novo, maior (56 x 72) e no estilo dos bichos do jogo:
    // cabeção com olhos grandes e brilho, óculos redondos dourados bem visíveis, capuz de naja aberto com as faixas da barriga,
    // pescoço com escamas, avental de verdade (peitilho, alça no pescoço, laço na cintura, bolso com canetas e uma maçã bordada),
    // três voltas de rodilha com escamas e o rabo segurando o apontador.
    const s = nSpr(56, 72), C = 28 + balanco, OUT = "#140f0c";
    const AV = ["#f4f1e8", "#ffffff", "#d6d0c0"], AZ = ["#3d7bd9", "#6fa3f0", "#234a8a"], OURO = "#e0a93a", OURO2 = "#a8741c";
    const bez = (p, t) => { const u = 1 - t; return [u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0], u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1]]; };
    // ---- rabo: sai da rodilha pela direita e sobe (segurando o apontador)
    const rabo = aponta ? [[42, 64], [53, 62], [55, 42], [51, 28]] : [[42, 65], [53, 64], [54, 54], [49, 46]];
    for (let i = 0; i <= 30; i++) { const t = i / 30, [x, y] = bez(rabo, t), r = 3 - t * 1.8; nEll(s, x, y, r, r, NB); if (i % 4 === 2 && r > 1.6) nSet(s, x - 1, y, NV[2]); }
    // ---- rodilha: três voltas, de baixo pra cima, com escamas e a barriga aparecendo na borda
    [[28, 66, 21, 5.6], [27.5, 60.6, 16.5, 5], [28.5, 55.8, 12, 4.2]].forEach(([x, y, rx, ry], k) => {
      nEll(s, x, y, rx, ry, NB);
      for (let xx = Math.round(x - rx + 3); xx <= x + rx - 3; xx++) { nSet(s, xx, Math.round(y + ry * .62), (xx + k) % 3 ? NV[0] : NV[2]); }      // barriga amarela embaixo de cada volta
      for (let xx = Math.round(x - rx * .7); xx <= x + rx * .5; xx++) { const f = (xx - x) / rx; nSet(s, xx, Math.round(y - ry * Math.sqrt(Math.max(0, 1 - f * f)) * .75), "#5c606c"); }   // brilho em cima da volta
      for (let xx = Math.round(x - rx + 4); xx <= x + rx - 4; xx += 3) nSet(s, xx + (k % 2), Math.round(y - ry * .2), NB[1]);               // escamas
      for (let xx = Math.round(x - rx + 2); xx <= x + rx - 2; xx++) if (nGet(s, xx, Math.round(y + ry)) === NB[2] || nGet(s, xx, Math.round(y + ry))) nSet(s, xx, Math.round(y + ry), NB[2]);
    });
    // ---- pescoço/corpo em pé: barriga amarela com faixas na frente, laterais escuras
    for (let y = 30; y <= 56; y++) { const f = (y - 30) / 26, meia = 4.2 + f * 2.6, cx = C + (28 - C) * f;
      for (let x = Math.round(-meia); x <= Math.round(meia); x++) { const a = Math.abs(x) / meia;
        nSet(s, cx + x, y, a > .8 ? NB[2] : a > .6 ? NB[0] : (y % 4 === 0 ? NV[2] : (x < 0 ? NV[1] : NV[0]))); } }
    // ---- capuz aberto (atrás da cabeça), afinando até o pescoço
    nEll(s, C, 24, 16, 13, NB); for (let y = 30; y <= 38; y++) { const meia = 15 - (y - 30) * 1.1; for (let x = -Math.round(meia); x <= Math.round(meia); x++) if (!nGet(s, C + x, y) || y > 33) nSet(s, C + x, y, Math.abs(x) > meia - 2 ? NB[2] : NB[0]); }
    nEll(s, C, 24, 12.5, 12.5, NV);                                                     // a parte de dentro do capuz (clara, como na naja de verdade)
    for (let y = 14; y <= 35; y += 3) for (let x = -12; x <= 12; x++) { const v = nGet(s, C + x, y + Math.round(Math.abs(x) * .18)); if (v === NV[0] || v === NV[1] || v === NV[2]) nSet(s, C + x, y + Math.round(Math.abs(x) * .18), NV[2]); }   // faixas em V
    [-1, 1].forEach(l => { nEll(s, C + l * 13, 22, 1.6, 4, [NB[1], NB[1], NB[0]]); });  // brilho na borda do capuz
    for (let y = 13; y <= 36; y += 2) for (let x = -15; x <= 15; x += 3) { const xx = C + x + (y % 4 ? 1 : 0); if (nGet(s, xx, y) === NB[0]) nSet(s, xx, y, NB[1]); }   // escamas do capuz
    [-1, 1].forEach(l => { for (let k = 0; k < 4; k++) nSet(s, C + l * (14 - k), 30 + k * 2, NB[2]); });                 // "costelas" do capuz aberto
    // ---- AVENTAL: peitilho, alças, cintura com laço, saia com barra azul, bolso com canetas e maçã bordada
    const ay0 = 34, cint = 43, ay1 = 55;
    for (let y = ay0; y <= ay1; y++) { const meia = y < cint ? 6 + (y - ay0) * .1 : 7.2 + (y - cint) * .4;
      for (let x = -Math.round(meia); x <= Math.round(meia); x++) { const borda = Math.abs(x) >= Math.round(meia);
        nSet(s, C + x, y, borda ? AV[2] : y >= ay1 - 1 ? AZ[0] : (x < -meia + 2 ? AV[1] : x > meia - 2 ? AV[2] : AV[0])); } }
    for (let x = -7; x <= 7; x++) { nSet(s, C + x, cint, AZ[2]); nSet(s, C + x, cint + 1, AZ[0]); }        // faixa da cintura
    [-1, 1].forEach(l => { [[8, 42], [9, 42], [9, 43], [10, 44], [9, 45], [10, 46], [8, 44]].forEach(([dx, y]) => nSet(s, C + l * dx, y, AZ[l < 0 ? 1 : 0])); });   // laço dos dois lados
    for (let y = 29; y <= 34; y++) { nSet(s, C - 5 - Math.round((34 - y) * .5), y, AV[2]); nSet(s, C + 5 + Math.round((34 - y) * .5), y, AV[2]); }    // alças subindo pro pescoço
    for (let x = 1; x <= 7; x++) { nSet(s, C + x - 2, 47, "#c9c2ae"); } for (let y = 47; y <= 52; y++) { nSet(s, C - 2, y, "#c9c2ae"); nSet(s, C + 5, y, "#c9c2ae"); } for (let x = -2; x <= 5; x++) nSet(s, C + x, 52, "#c9c2ae");   // bolso
    [[C - 1, "#e0332a"], [C + 1, AZ[0]], [C + 3, "#2fa84f"]].forEach(([x, cor], i) => { for (let y = 44 + (i % 2); y <= 47; y++) nSet(s, x, y, cor); nSet(s, x, 43 + (i % 2), "#f4f1e8"); });   // canetas
    nSet(s, C - 3, 37, "#d62d2d"); nSet(s, C - 2, 37, "#d62d2d"); nSet(s, C - 3, 38, "#d62d2d"); nSet(s, C - 2, 38, "#b01f1f"); nSet(s, C - 2, 36, "#3fae5c");   // maçã bordada no peitilho
    nSet(s, C + 2, 37, "#9aa3ab"); nSet(s, C + 3, 37, AZ[0]); nSet(s, C + 2, 38, AZ[0]); nSet(s, C + 3, 38, "#9aa3ab");   // crachá
    // ---- cabeça de COBRA (14/12, pedido do quito: "parecia um macaco"): achatada e em forma de pá, mais larga atrás dos olhos
    //      e afinando no focinho; olhos dos lados com pupila em fenda; placas de escama no alto; narinas na ponta;
    //      boca comprida acompanhando a mandíbula (sem bochecha, sem "rosto" claro de mamífero); queixo de escamas amarelas.
    const larg = y => y < 4 ? 0 : y < 7 ? 6 + (y - 4) * 1.8 : y <= 13 ? 11.5 : Math.max(4.5, 11.5 - (y - 13) * .78);
    for (let y = 4; y <= 23; y++) { const w = larg(y); for (let x = -Math.ceil(w) - 1; x <= Math.ceil(w) + 1; x++) if (Math.abs(x + .5) <= w + 1) nSet(s, C + x, y, OUT); }   // contorno por cima do capuz
    for (let y = 4; y <= 22; y++) { const w = larg(y); for (let x = -Math.floor(w); x <= Math.floor(w); x++) { const f = x / (w || 1);
      nSet(s, C + x, y, f > .62 ? NB[0] : NB[1]); } }
    // placas grandes no alto da cabeça (como as escamas da naja de verdade)
    for (let y = 5; y <= 12; y++) nSet(s, C, y, NB[2]);
    for (let x = -5; x <= 5; x++) nSet(s, C + x, 9 - Math.round(Math.abs(x) * .3), NB[2]);
    [[-3, 6], [3, 6], [-4, 11], [4, 11], [-2, 13], [2, 13], [-6, 7], [6, 7]].forEach(([dx, y]) => nSet(s, C + dx, y, NB[0]));
    [[-4, 15], [4, 15], [-3, 18], [3, 18], [-6, 16], [6, 16], [-1, 15], [1, 15]].forEach(([dx, y]) => nSet(s, C + dx, y, NB[0]));   // escaminhas do focinho
    // queixo/mandíbula de escamas claras (só a beirada de baixo)
    for (let y = 20; y <= 23; y++) { const w = larg(y) - (y < 22 ? 1.5 : 1); for (let x = -Math.floor(w); x <= Math.floor(w); x++) nSet(s, C + x, y, x % 2 ? NV[0] : NV[2]); }
    // boca comprida, acompanhando a mandíbula
    const bocaY = x => 21 - Math.round(Math.max(0, Math.abs(x) - 3) * (humor === "feliz" ? .45 : humor === "brava" ? -.15 : .25));
    for (let x = -8; x <= 8; x++) nSet(s, C + x, bocaY(x), OUT);
    if (humor === "feliz") { for (let x = -3; x <= 3; x++) nSet(s, C + x, 22, "#c9566a"); }
    if (humor === "brava") { nSet(s, C - 3, 22, "#ffffff"); nSet(s, C + 3, 22, "#ffffff"); nSet(s, C - 3, 23, "#e6e6e6"); nSet(s, C + 3, 23, "#e6e6e6"); }   // presas aparecendo
    nSet(s, C - 2, 18, OUT); nSet(s, C + 2, 18, OUT); nSet(s, C - 2, 17, NB[2]); nSet(s, C + 2, 17, NB[2]);   // narinas na ponta do focinho
    // olhos dos lados, com pupila em fenda, dentro de óculos redondos finos de professora
    const ey = 11;
    [[C - 7, ey, -1], [C + 7, ey, 1]].forEach(([x, y, l]) => {
      for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const q = dx * dx + dy * dy; if (q <= 12.5 && q > 7) nSet(s, x + dx, y + dy, dy < 0 ? OURO : OURO2); else if (q <= 7) nSet(s, x + dx, y + dy, "#2a2d36"); }
      for (let dx = -2; dx <= 2; dx++) nSet(s, x + dx, y - 3 - (Math.abs(dx) < 2 ? 1 : 0), NB[2]);                // sobrancelha de escama (arco acima do olho)
      if (pisca || humor === "feliz") { for (let dx = -2; dx <= 2; dx++) nSet(s, x + dx, y + (humor === "feliz" ? -Math.round(1 - Math.abs(dx) * .5) : 0), "#d8d24a"); }
      else { for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (dx * dx + dy * dy <= 5) nSet(s, x + dx, y + dy, dy < 0 ? "#e8e05a" : "#b8c21e");
        nSet(s, x, y - 1, OUT); nSet(s, x, y, OUT); nSet(s, x, y + 1, OUT); nSet(s, x - l, y - 2, OUT);              // pupila em fenda
        nSet(s, x - l, y - 1, "#ffffff");                                                                         // brilho
        if (humor === "brava") for (let dx = -2; dx <= 2; dx++) nSet(s, x + dx, y - 2 + (dx * l > 0 ? 1 : 0), NB[0]); }   // pálpebra franzida
    });
    for (let x = -3; x <= 3; x++) nSet(s, C + x, ey - 2 + (Math.abs(x) < 2 ? 1 : 0), OURO);                        // ponte dos óculos por cima do focinho
    if (lingua && humor !== "feliz") { nSet(s, C, 22, "#e0332a"); nSet(s, C, 23, "#e0332a"); nSet(s, C, 24, "#e0332a"); nSet(s, C, 25, "#e0332a"); nSet(s, C - 1, 26, "#e0332a"); nSet(s, C + 1, 26, "#e0332a"); nSet(s, C - 2, 27, "#e0332a"); nSet(s, C + 2, 27, "#e0332a"); }
    nOut(s, OUT);
    // apontador de madeira com ponta vermelha, preso na ponta do rabo (fininho, depois do contorno)
    const [tx, ty] = rabo[3];
    if (aponta) { for (let i = 0; i < 14; i++) nSet(s, tx - 1 - i * .85, ty - 1 - i * .5, i > 11 ? "#e0332a" : i % 5 === 0 ? "#a86b32" : "#c98b4a"); }
    else { for (let i = 0; i < 16; i++) nSet(s, tx + 1, ty - 2 - i, i > 13 ? "#e0332a" : i % 5 === 0 ? "#a86b32" : "#c98b4a"); }
    // a cor que a pessoa escolheu pra naja na loja (o chapéu da loja não, que é desenhado pro desenho de lado)
    try { if (window.V6 && V6.najaVestida && V6.S) V6.najaVestida(s, { ...V6.S.uso, najaTopo: "nSem" }); } catch (e) {}
    const c = document.createElement("canvas"); c.width = s.w; c.height = s.h; const x2 = c.getContext("2d");
    s.p.forEach((cor, i) => { if (cor) { x2.fillStyle = cor; x2.fillRect(i % s.w, (i / s.w) | 0, 1, 1); } });
    return c;
  }
  function najaImg(humor, pisca, lingua, balanco, aponta) {
    const k = [humor, pisca, lingua, balanco, aponta].join("|"); let c = cacheNaja.get(k); if (!c) { c = desenhaNaja(humor, pisca, lingua, balanco, aponta); cacheNaja.set(k, c); } return c;
  }

  /* ---------- quadro a quadro ---------- */
  function quadroLoop(agora) {
    if (!vivo) return; raf = requestAnimationFrame(quadroLoop);
    const dt = Math.min(.05, (agora - (ult || agora)) / 1000); ult = agora; relogio += dt; const T = relogio, calmo = reduz();
    if (!bg) return; g.imageSmoothingEnabled = false;
    const sx = tremor > 0 && !calmo ? Math.round((Math.random() - .5) * 6) : 0; tremor = Math.max(0, tremor - dt);
    g.setTransform(1, 0, 0, 1, sx, 0); g.clearRect(-10, 0, W + 20, H);
    // tudo em "pixel grande": desenha num canvas pequeno e amplia
    const c = fx; c.clearRect(0, 0, lw, lh); c.drawImage(bg, 0, 0);
    // janela: céu, nuvens andando, árvore balançando
    const J = L.jan; if (J) { const { x, y, w, h } = J;
      for (let yy = 0; yy < h; yy++) P(c, x, y + yy, w, 1, yy < h * .5 ? COR.vidro : COR.vidro2);
      for (let i = 0; i < 3; i++) { const nx = x + ((T * (3 + i) + i * 37) % (w + 30)) - 15, ny = y + 3 + i * Math.round(h * .22); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); P(c, nx, ny, 9, 2, "#ffffff"); P(c, nx + 2, ny - 1, 5, 1, "#ffffff"); c.restore(); }
      if (w > 10) { const ax = x + Math.round(w * .7), ay = y + h; P(c, ax, ay - Math.round(h * .3), 2, Math.round(h * .3), "#6b4a2a");
        const bal = calmo ? 0 : Math.round(Math.sin(T * 1.3)); for (let i = 0; i < 18; i++) P(c, ax - 6 + rnd(i, 1) * 14 + bal, ay - Math.round(h * .3) - 7 + rnd(i, 2) * 9, 2, 2, i % 3 ? "#3fae5c" : "#2f8a46"); }
      // caixilhos da janela (por cima do céu)
      for (let k = 0; k <= 2; k++) P(c, x + Math.round(w * k / 2) - (k === 2 ? 1 : 0), y, 1, h, "#f7f8f9"); P(c, x, y + Math.round(h * .45), w, 1, "#f7f8f9");
      // raio de sol entrando pela janela, com poeirinha
      if (!L.retrato) { c.fillStyle = "rgba(255,244,200,.10)"; quadSol(c, x, y, w, h); }
    }
    // ventiladores de teto (giram)
    (L.retrato ? [.5] : [.33, .67]).forEach((f, i) => { const vx = Math.round(lw * f), vy = Math.max(3, Math.round(L.tetoH * .7)), r = Math.round(Math.min(lw * .12, 26)), a0 = calmo ? .4 : T * 9 + i;
      P(c, vx, 0, 1, vy - 1, "#bdb7aa"); for (let k = 0; k < 3; k++) { const a = a0 + k * 2.094, ex = vx + Math.cos(a) * r, ey = vy + Math.sin(a) * r * .18; linha(c, vx, vy, ex, ey, "#ffffff", 2); P(c, ex - 1, ey, 2, 1, "#dcd6c9"); }
      P(c, vx - 2, vy - 1, 5, 3, "#e9e4d8"); P(c, vx - 1, vy + 2, 3, 1, "#bdb7aa"); });
    // relógio com a hora de verdade
    { const { x, y, r } = L.rel, d = new Date(); for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) { const q = xx * xx + yy * yy; if (q <= r * r) P(c, x + xx, y + yy, 1, 1, q > (r - 1.2) * (r - 1.2) ? "#3a3f4a" : "#ffffff"); }
      const hh = (d.getHours() % 12 + d.getMinutes() / 60) / 12 * Math.PI * 2 - Math.PI / 2, mm = (d.getMinutes() + d.getSeconds() / 60) / 60 * Math.PI * 2 - Math.PI / 2;
      linha(c, x, y, x + Math.cos(hh) * r * .5, y + Math.sin(hh) * r * .5, "#222"); linha(c, x, y, x + Math.cos(mm) * r * .8, y + Math.sin(mm) * r * .8, "#222");
      const ss = d.getSeconds() / 60 * Math.PI * 2 - Math.PI / 2; P(c, x + Math.cos(ss) * (r - 2), y + Math.sin(ss) * (r - 2), 1, 1, "#e0332a"); }
    // vapor do café
    if (L.cafe && !calmo) for (let i = 0; i < 3; i++) { const f = ((T * .6 + i / 3) % 1); c.fillStyle = `rgba(255,255,255,${.55 * (1 - f)})`; c.fillRect(Math.round(L.cafe.x + Math.sin(f * 6 + i) * 1.5), Math.round(L.cafe.y - f * 8), 1, 1); }
    // a naja (fica na frente do quadro, atrás das carteiras)
    najaQuadro(c, T, calmo);
    // carteiras e alunos, de trás pra frente; os bichos são desenhados na tela grande (mais nítidos), então cada fileira desenha o pequeno antes
    g.drawImage(fxC, 0, 0, lw * U, lh * U);
    najaNaTela();
    const fileiras = [...new Set(alunos.map(a => a.z))].sort((p, q) => q - p);
    fileiras.forEach(z => { const linhaA = alunos.filter(a => a.z === z);
      cam.clearRect(0, 0, lw, lh); linhaA.forEach(a => { carteira(cam, a); cadeira(cam, a, "assento"); }); g.drawImage(camC, 0, 0, lw * U, lh * U);
      linhaA.forEach(a => { if (!a.ocupada) return; sprites(a); if (!a.spr) return; const zc = a.z - .3, xs = L.x(a.X, zc) * U, base = (L.chao(zc) - L.alt(.12, zc)) * U;
        let dy = 0; if (!calmo) { dy = Math.sin(T * 1.7 + a.fase) > .96 ? -U : 0; if (a.pulo > 0) { dy = -Math.abs(Math.sin(a.pulo * Math.PI * 2)) * L.alt(.12, zc) * U; a.pulo = Math.max(0, a.pulo - dt); } }
        if (a.mao > 0) a.mao -= dt; else if (!a.eu && !calmo && rnd(Math.floor(T * .5) + a.fase * 13, 31) < .0025) a.mao = 1.6;
        const img = a.mao > 0 ? a.sprMao : a.spr; g.drawImage(img, Math.round(xs - img.width / 2), Math.round(base - img.height + dy));
        if (a.eu) { const ty = Math.round(base - img.height - 6 * U + (calmo ? 0 : Math.sin(T * 4) * U)); g.fillStyle = "#ffd257"; g.font = `bold ${Math.max(10, 3 * U + 1)}px Silkscreen, monospace`; g.textAlign = "center";
          g.strokeStyle = "#1a1210"; g.lineWidth = 3; g.strokeText("VOCÊ", xs, ty - U * 2); g.fillText("VOCÊ", xs, ty - U * 2);
          g.beginPath(); g.moveTo(xs - 2 * U, ty); g.lineTo(xs + 2 * U, ty); g.lineTo(xs, ty + 2 * U); g.closePath(); g.fill(); g.stroke(); g.fill(); } });
      cam.clearRect(0, 0, lw, lh); linhaA.forEach(a => cadeira(cam, a, "encosto")); g.drawImage(camC, 0, 0, lw * U, lh * U); });
    // confete, corações, estrelinhas
    parts = parts.filter(p => (p.v -= dt) > 0); parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.gr * dt;
      g.globalAlpha = Math.min(1, p.v * 2); if (p.txt) { g.font = `${p.tam}px Silkscreen, monospace`; g.textAlign = "center"; g.fillStyle = p.cor; g.fillText(p.txt, p.x, p.y); }
      else { g.fillStyle = p.cor; g.fillRect(Math.round(p.x), Math.round(p.y), p.tam, p.tam * (Math.sin(p.v * 9) > 0 ? 1 : .5)); } g.globalAlpha = 1; });
    // poeirinha no raio de sol
    if (!L.retrato && !calmo && L.jan) { g.fillStyle = "rgba(255,250,220,.7)"; for (let i = 0; i < 16; i++) { const f = (T * .03 + rnd(i, 4)) % 1, x = (L.jan.x + L.jan.w * .3 + f * lw * .25 + Math.sin(T + i) * 6) * U, y = (L.jan.y + rnd(i, 8) * lh * .5 + Math.sin(T * .7 + i * 2) * 4) * U; g.fillRect(Math.round(x), Math.round(y), U - 1, U - 1); } }
  }
  function quadSol(c, x, y, w, h) { const dx = Math.round(lw * .22), dy = Math.round(lh * .55); quad(c, [[x, y], [x + w, y], [x + w + dx, y + dy], [x + dx, y + dy]], c.fillStyle); }
  function najaQuadro(c, T, calmo) {
    if (T > naja.ate) naja.humor = "";
    if (!calmo && T > naja.pisca) naja.pisca = T + 2.5 + Math.random() * 3;
    const pisca = !calmo && naja.pisca - T < .14, lingua = !calmo && (T % 4.3) < .35 && naja.humor !== "brava";
    let bal = 0; if (!calmo) { if (naja.humor === "brava") bal = Math.round(Math.sin(T * 22) * 2); else bal = Math.round(Math.sin(T * 1.6)); }
    const aponta = naja.aponta > T, img = najaImg(naja.humor, pisca, lingua, bal, aponta);
    const esc = L.najaS / 72, w = Math.round(img.width * esc), h = Math.round(img.height * esc), pulo = naja.humor === "feliz" && !calmo ? Math.round(Math.abs(Math.sin(T * 9)) * 2) : 0;
    c.fillStyle = "rgba(60,50,40,.18)"; c.fillRect(Math.round(L.najaX - w * .36), Math.round(L.najaY - 1), Math.round(w * .7), 2);
    // a naja vai na tela grande, ampliada por um número inteiro (diminuir o desenho no canvas pequeno deixava ela borrada)
    najaGrande = { img, pulo };
  }
  function najaNaTela() {
    if (!najaGrande) return; const { img, pulo } = najaGrande, k = Math.max(1, Math.round(L.najaS * U / 72)), w = img.width * k, h = img.height * k;
    g.imageSmoothingEnabled = false; g.drawImage(img, Math.round(L.najaX * U - w / 2), Math.round((L.najaY - pulo) * U - h), w, h);
  }

  /* ---------- reações ---------- */
  function reage(o) {
    const T = relogio, calmo = reduz();
    if (o === "certo") { naja.humor = "feliz"; naja.ate = T + 1.6; alunos.forEach((a, i) => { a.pulo = .5 + (i % 3) * .08; if (!a.eu && i % 2) a.mao = 1.1; });
      if (!calmo) for (let i = 0; i < 46; i++) parts.push({ x: Math.random() * W, y: -10 - Math.random() * 60, vx: (Math.random() - .5) * 60, vy: 60 + Math.random() * 120, gr: 80, v: 1.8 + Math.random(), tam: U + (i % 2), cor: ["#ffd257", "#ff5fa2", "#4aa3ff", "#86c24f", "#ff8a3d"][i % 5] });
      const nx = L.najaX * U, ny = (L.najaY - L.najaS) * U; for (let i = 0; i < 4; i++) parts.push({ x: nx + (i - 1.5) * 14, y: ny, vx: (i - 1.5) * 8, vy: -40 - i * 10, gr: 0, v: 1.4, txt: i % 2 ? "★" : "♥", tam: 12 + U * 2, cor: i % 2 ? "#ffd257" : "#ff5fa2" }); }
    else if (o === "erro") { naja.humor = "brava"; naja.ate = T + 1.2; tremor = .25; alunos.forEach(a => { a.mao = 0; });
      const nx = L.najaX * U, ny = (L.najaY - L.najaS) * U; parts.push({ x: nx, y: ny, vx: 0, vy: -30, gr: 0, v: 1.2, txt: "✗", tam: 18 + U * 3, cor: "#e0332a" }); }
    else if (o === "pergunta") { naja.aponta = T + 1.4; }
    else if (o === "mao") { const eu = alunos.find(a => a.eu); if (eu) eu.mao = 1.1; }
    else if (o === "fim") { naja.humor = "feliz"; naja.ate = T + 3; alunos.forEach(a => { a.pulo = .9; }); }
  }

  /* ---------- montar / ligar ---------- */
  let najaGrande = null, fxC = null, fx = null, camC = null, cam = null;   // fxC/fx: a sala em "pixel grande"; camC/cam: uma fileira de carteiras
  function redimensiona() {
    if (!cv) return; mede(); cv.width = W; cv.height = H; fxC = document.createElement("canvas"); fxC.width = lw; fxC.height = lh; fx = fxC.getContext("2d");
    camC = document.createElement("canvas"); camC.width = lw; camC.height = lh; cam = camC.getContext("2d");
    fundo(); montaAlunos(); cacheNaja.clear(); if (medida) try { medida(quadro()); } catch (e) {}
  }
  function monta(el) { if (cv) return; cv = document.createElement("canvas"); cv.id = "acSala"; cv.setAttribute("aria-hidden", "true"); el.appendChild(cv); g = cv.getContext("2d");
    addEventListener("resize", () => { if (vivo) { redimensiona(); } }); }
  function liga(o = {}) { materia = o.materia || ""; vivo = true; redimensiona(); ult = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(quadroLoop); }
  function desliga() { vivo = false; cancelAnimationFrame(raf); parts = []; }
  function quadro() { return L ? { x: L.qx0 * U, y: L.qy0 * U, w: (L.qx1 - L.qx0) * U, h: (L.qy1 - L.qy0) * U, najaX: L.najaX * U, najaTopo: (L.najaY - L.najaS) * U, retrato: L.retrato } : null; }
  function vesteDeNovo() { const eu = alunos.find(a => a.eu); if (eu) { try { eu.uso = { ...V6.S.uso }; } catch (e) {} eu.spr = null; } cacheNaja.clear(); }
  window.ACAD_SALA = { monta, liga, desliga, quadro, reage, vesteDeNovo, aoMedir: fn => { medida = fn; } };
})();
