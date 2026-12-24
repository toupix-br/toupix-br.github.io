/* 24/12 (pedido do quito): A IMAGEM DE COMPARTILHAR NO FIM DA CAVADA.
   O personagem da pessoa (com as roupas dela; a galera aparece com a ferramenta) no fundo do túnel que ele cavou, passando pelas
   camadas de verdade, com os metros, a posição do dia e a resposta mais rara da partida.
   Quem chama é o js/v6-moedas-e-guarda-roupa.js (botão COMPARTILHAR). O subsolo é o mesmo desenho da pista da Corrida ao Núcleo (LADO_CENARIO, do cavada-lado.js).
   FOTO_CAVADA.pinta(d) devolve o canvas; d.novoRec = bateu o recorde nesta partida. */
window.FOTO_CAVADA = (function () {
  Object.assign(STR.pt, { fotoRara: "MINHA RESPOSTA MAIS RARA", fotoNada: "DESSA VEZ NENHUMA VALEU", fotoCta: "CAVA MAIS FUNDO?", fotoDias: "{n} dias seguidos", fotoRec: "novo recorde!" });
  Object.assign(STR.en, { fotoRara: "MY RAREST ANSWER", fotoNada: "NOTHING COUNTED THIS TIME", fotoCta: "CAN YOU DIG DEEPER?", fotoDias: "{n} days in a row", fotoRec: "new record!" });
  const L = 1080, A = 1350, P = 4;                         // P = tamanho do quadradinho do cenário
  const CHAO = 172, PES = 872, PAINEL = 912, MEIO = L / 2;    // y do gramado, dos pés do personagem e do painel de baixo
  const ARCO = ["#ff4d6d", "#ffb020", "#ffd257", "#86c24f", "#4c8dff", "#a35cff"], ESCURO = "#120c08";
  const F = (px, peso = 400) => `${peso} ${px}px Silkscreen, "Courier New", monospace`, U = (px, peso = 400) => `${peso} ${px}px "Pixelify Sans", "Courier New", monospace`;

  const fontes = async () => { try { await Promise.all([document.fonts.load(F(90, 700)), document.fonts.load(F(30)), document.fonts.load(U(30)), document.fonts.load(U(60, 700))]); } catch (e) {} };
  function arco(g, x, y, w, hh) { const gr = g.createLinearGradient(x, y, x + w, y + (hh || 0)); ARCO.forEach((c, i) => gr.addColorStop(i / (ARCO.length - 1), c)); return gr; }
  const corDe = (g, T, x, y, w, hh) => T.col === "rainbow" ? arco(g, x, y, w, hh) : T.col;
  // texto com contorno escuro, pra ler em cima da terra
  function texto(g, t, x, y, fonte, cor, borda = 0, al = "center") { g.font = fonte; g.textAlign = al; g.textBaseline = "middle"; if (borda) { g.lineJoin = "round"; g.lineWidth = borda; g.strokeStyle = ESCURO; g.strokeText(t, x, y + 3); } g.fillStyle = cor; g.fillText(t, x, y); }
  // diminui a letra até caber
  function cabe(g, t, fonte, px, min, larg) { while (px > min) { g.font = fonte(px); if (g.measureText(t).width <= larg) break; px -= 2; } g.font = fonte(px); let s = t; while (s.length > 4 && g.measureText(s).width > larg) s = s.slice(0, -2) + "…"; return [s, px]; }
  function linhas(g, t, larg, max) { const L2 = [""]; for (const p of t.split(" ")) { const k = L2.length - 1, s = L2[k] ? L2[k] + " " + p : p; if (g.measureText(s).width <= larg || !L2[k]) L2[k] = s; else L2.push(p); } if (L2.length > max) { L2.length = max; L2[max - 1] += "…"; } return L2; }

  function camadas(g, fundo) {
    const wc = L / P, chao = CHAO / P, alt = A / P - chao, esc = Math.max(150, fundo) / ((PES - CHAO) / P) * alt;
    g.drawImage(LADO_CENARIO(wc, A / P + 4, chao, alt, 2, esc, false), 0, 0, wc * P, (A / P + 4) * P);
    return m => CHAO + m / esc * alt * P;
  }
  function nomes(g, Y) {   // o nome de cada camada que ele atravessou, na beirada esquerda
    let ant = 0;
    LAYERS.forEach((c, i) => { const y = Math.round(Y(c.from)); if (!i || y > PAINEL - 40 || y < 452 || y - ant < 40) return; ant = y;
      const t = `${L10("layers")[i]} · ${fmtL(c.from)} m`; g.font = F(20); const w = g.measureText(t).width; if (w > 330) return;
      g.fillStyle = "rgba(18,12,8,.72)"; g.fillRect(0, y + 4, w + 32, 30); texto(g, t, 18, y + 19, F(20), "#e9dcc8", 0, "left"); });
  }
  function tunel(g) {
    const meia = y => { const f = y > PES - 210 ? 216 : 132, k = y > PES - 330 && y <= PES - 210 ? (y - (PES - 330)) / 120 : 0; return Math.round((f + k * 84 + (h(y / P | 0, 77) - .5) * 14) / P) * P; };   // abre numa câmara em volta do personagem
    for (let y = CHAO; y < PES + 4; y += P) { const w = meia(y); g.fillStyle = "#1a100b"; g.fillRect(MEIO - w, y, w * 2, P);
      g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(MEIO - w, y, P * 4, P); g.fillRect(MEIO + w - P * 4, y, P * 4, P); g.fillStyle = "rgba(255,226,180,.28)"; g.fillRect(MEIO - w - P, y, P, P); g.fillRect(MEIO + w, y, P, P); }
    const luz = g.createRadialGradient(MEIO, PES - 190, 30, MEIO, PES - 190, 420); luz.addColorStop(0, "rgba(255,206,120,.55)"); luz.addColorStop(.45, "rgba(255,190,100,.2)"); luz.addColorStop(1, "rgba(255,190,100,0)");
    g.fillStyle = luz; g.fillRect(0, PES - 620, L, 660);
    for (let x = MEIO - 216; x < MEIO + 216; x += P) { const a = Math.round(h(x, 78) * 3) * P; g.fillStyle = "#5b3a22"; g.fillRect(x, PES - a, P, a + P * 2); if (h(x, 79) < .25) { g.fillStyle = "#8a5a34"; g.fillRect(x, PES - a, P, P); } }   // terra solta no chão
  }
  // só a parte pintada do desenho (o canvas do bicho tem folga em volta)
  function aparado(c) { const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } return [x0, y0, x1 - x0 + 1, y1 - y0 + 1]; }
  function personagem(g) {
    const id = V6.emUso("bicho"), galera = V6.ehGalera(id), um = V6.bicho(galera ? "cava2" : undefined, 2), [x, y, w, hh] = aparado(um);
    const k = Math.max(1, Math.floor(Math.min(400 / hh, 420 / w)));   // número inteiro: o pixel não fica torto
    g.imageSmoothingEnabled = false; g.drawImage(um, x, y, w, hh, Math.round(MEIO - w * k / 2), PES + 4 - hh * k, w * k, hh * k);
    if (galera) { const t = V6.nomeItem(id).toUpperCase(); g.font = F(28, 700); const lw = g.measureText(t).width + 36; g.fillStyle = "#120c08e6"; g.fillRect(MEIO - lw / 2, PES + 2, lw, 40); g.fillStyle = "#ffd257"; g.fillRect(MEIO - lw / 2, PES + 2, lw, 3); texto(g, t, MEIO, PES + 23, F(28, 700), "#ffd257"); }
  }
  function selos(g, d) {   // posição do dia, sequência e recorde, do lado direito do personagem
    const S = [], seq = seqAtual(), dia = !free && !comp && !race && !document.body.classList.contains("lado"); if (dia && V6.posDia) S.push(["🏆", tr("frImg", V6.posDia), "#ffd257"]); if (d.novoRec) S.push(["⭐", tr("fotoRec"), "#ffd257"]); if (dia && seq > 1) S.push(["🔥", tr("fotoDias", { n: seq }), "#ff9a5a"]);
    let y = 520; S.slice(0, 3).forEach(([e, t, cor]) => { const [s, px] = cabe(g, `${e} ${t}`, p => U(p, 600), 34, 22, 262), w = g.measureText(s).width + 34;
      g.fillStyle = "#1a120cf0"; g.fillRect(L - w - 20, y, w, 58); g.strokeStyle = cor; g.lineWidth = 4; g.strokeRect(L - w - 18, y + 2, w - 4, 54); texto(g, s, L - 20 - w / 2, y + 30, U(px, 600), cor); y += 72; });
  }
  function gema(g, x, y, k, T) {
    for (let j = 0; j < 10; j++) for (let i = 0; i < 12; i++) { if (!(j < 4 ? i >= 3 - j && i <= 8 + j : i >= j - 3 && i <= 14 - j)) continue;
      g.fillStyle = T.col === "rainbow" ? ARCO[i >> 1] : T.col; g.fillRect(x + i * k, y + j * k, k, k); const f = j <= 1 ? "rgba(255,255,255,.35)" : i >= 6 ? "rgba(0,0,0,.25)" : null; if (f) { g.fillStyle = f; g.fillRect(x + i * k, y + j * k, k, k); } }
    g.fillStyle = "#fff"; g.fillRect(x + 4 * k, y + k, k, k); g.fillRect(x + 3 * k, y + 2 * k, k, k);
  }
  function painel(g) {
    g.fillStyle = "#1c130d"; g.fillRect(0, PAINEL, L, A - PAINEL); g.fillStyle = "#f2a93b"; g.fillRect(0, PAINEL, L, 6); g.fillStyle = "#0006"; g.fillRect(0, PAINEL + 6, L, 6);
    const l = log.filter(x => x && x.n).reduce((m, x) => !m || x.t > m.t ? x : m, null);
    if (l) { const T = TIERS[l.t] || TIERS[0], nome = (CFG.lang === "en" && l.ne) || l.n, Q = DBY[l.id], [s, px] = cabe(g, `“${nome}”`, p => U(p, 700), 78, 40, L - 110);
      texto(g, tr("fotoRara"), MEIO, 958, F(24), "#b9a084"); texto(g, s, MEIO, 1022, U(px, 700), "#fff6e6");
      g.font = F(40, 700); const nt = L10("tiers")[l.t], w = g.measureText(nt).width, x0 = MEIO - (w + 66) / 2; gema(g, x0, 1068, 4, T); texto(g, nt, x0 + 66, 1088, F(40, 700), corDe(g, T, x0 + 66, 0, w), 0, "left");
      if (Q) { g.font = U(30); const li = linhas(g, qTxt(Q), L - 150, 2); li.forEach((t, i) => texto(g, t, MEIO, 1138 + i * 34, U(30), "#b9a084")); } }
    else texto(g, tr("fotoNada"), MEIO, 1050, F(34, 700), "#b9a084");
    // um quadradinho por pergunta
    const n = Math.max(1, log.length), vao = n > 20 ? 4 : 10, q = Math.max(6, Math.min(50, Math.floor((L - 120) / n) - vao)); let x = Math.round(MEIO - (n * (q + vao) - vao) / 2);
    log.forEach(r => { const T = r && TIERS[r.t]; g.fillStyle = ESCURO; g.fillRect(x - 3, 1201, q + 6, q + 6); g.fillStyle = T ? corDe(g, T, x, 1204, q, q) : "#33251b"; g.fillRect(x, 1204, q, q); x += q + vao; });
    // convite
    g.fillStyle = "#ff5a36"; g.fillRect(0, 1278, L, A - 1278); texto(g, tr("fotoCta"), 40, 1315, F(30, 700), "#1a0d08", 0, "left");
    texto(g, linkJogo().replace(/^https?:\/\//, "").replace(/\/$/, ""), L - 40, 1315, U(36, 700), "#1a0d08", 0, "right");
  }

  async function pinta(d = {}) {
    await fontes(); const c = document.createElement("canvas"); c.width = L; c.height = A; const g = c.getContext("2d"); g.imageSmoothingEnabled = false;
    const fundo = fundoDoLog(log), Y = camadas(g, fundo); tunel(g); nomes(g, Y);
    [["#2e1d10", 9], ["#8a5a2b", 4], ["#f5e9d6", 0]].forEach(([cor, dy]) => texto(g, "TOUPIX", MEIO, 58 + dy, F(80, 700), cor)); { const [s, px] = cabe(g, $("eTitle").textContent, p => F(p), 30, 18, L - 80); texto(g, s, MEIO, 126, F(px), "#ffb454", 8); }
    texto(g, `${fmtL(fundo)} m`, MEIO, 282, F(140, 700), "#ff6a45", 26);
    { const [s, px] = cabe(g, `${L10("layers")[layerAt(fundo)]} · ${score} ${tr("pts")}`.toUpperCase(), p => F(p), 34, 22, L - 120); texto(g, s, MEIO, 376, F(px), "#fff6e6", 12); }
    texto(g, rankDe(score), MEIO, 424, F(30), "#ffd257", 12);
    personagem(g); selos(g, d); painel(g); return c;
  }
  return { pinta };
})();
