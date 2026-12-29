/* ================= 28/12 (pedido do Mateus): O GOLPE DA CAVADA =================
   Uma camada SÓ DE ENFEITE em cima da cavada de um jogador (Cavada do Dia, Livre, Competitiva e as dos feriados).
   NÃO muda pontos, metros, moedas, posição do dia nem sequência: este arquivo não escreve em score, log, DAY, EST nem em nada salvo.
   - a força do golpe: palavra comprida ou com letra rara (K W Y Z X Q J) chega com "GOLPE FORTE" ou "CRÍTICO!" e mais terra voando;
   - a BROCA: acertos seguidos sem errar. Com 2 aparece "BROCA ×2"; com 4 vira MODO BROCA e a descida solta faíscas;
   - blocos no caminho: de vez em quando a descida atravessa um cristal, um fóssil, um baú ou uma TNT, que estoura (não dá nada, é só bonito).
   - 28/12, à noite · o GUARDIÃO DA CAMADA: quando a descida atravessa a divisa de uma camada, tem um guardião de pedra fechando o túnel
     (um rosto na cor da camada que vem). A toupeira passa por ele e ele estoura; cai uma chuvinha na cor da camada e, nas Cavernas escuras,
     a tela escurece um instante em volta da lanterna. É só desenho, igual aos blocos: não pede resposta a mais, não dá nem tira nada.
     Aparece junto com a faixa do nome da camada, que já é do jogo. GUARDIAO_LIGADO = false tira só ele.
   Fica de fora: Masmorra e corridas (não passam por aqui), a primeira cavada guiada e o Desafio Acadêmico.
   Com "reduzir movimento" ficam só os textos. Pra desligar tudo: GOLPE_LIGADO = false (ou abrir o site com ?golpe=0 pra comparar). */
var GOLPE_LIGADO = !/[?&]golpe=0/.test(location.search), GUARDIAO_LIGADO = true;
(function () {
  if (!GOLPE_LIGADO) return;
  Object.assign(STR.pt, { gpForte: "GOLPE FORTE", gpCrit: "CRÍTICO!", gpBroca: "BROCA ×{n}", gpModo: "MODO BROCA ×{n}", gpB_cristal: "CRISTAL!", gpB_fossil: "FÓSSIL!", gpB_bau: "BAÚ!", gpB_tnt: "TNT!", gpB_guard: "GUARDIÃO!" });
  Object.assign(STR.en, { gpForte: "STRONG HIT", gpCrit: "CRITICAL!", gpBroca: "DRILL ×{n}", gpModo: "DRILL MODE ×{n}", gpB_cristal: "CRYSTAL!", gpB_fossil: "FOSSIL!", gpB_bau: "CHEST!", gpB_tnt: "TNT!", gpB_guard: "GUARDIAN!" });
  const calmo = () => { try { return V6.calmo() || !!window.TOUPIX_LEVE; } catch (e) { return false; } };   /* 28/12: "Gráficos leves" (js/celular-geral.js) conta como modo calmo aqui */
  const fora = () => race || document.body.classList.contains("guia");
  const BLOCOS = { cristal: ["#7af0ff", "#d6fcff", "#2b9fc0"], fossil: ["#e9e0c8", "#fffaf0", "#a89878"], bau: ["#c98a3a", "#ffd257", "#7a4a1e"], tnt: ["#e0483f", "#ffffff", "#8a1e1a"] }, TIPOS = Object.keys(BLOCOS);
  const OLHO = ["#ffd257", "#ffd257", "#e9e0c8", "#b58cff", "#5fd0e8", "#d6fcff", "#ff7ad0", "#ff8a3a", "#ffffff", "#ffb04a", "#ffffff"];   /* a cor do olho do guardião (e da chuvinha), por camada */
  let combo = 0, qiAnt = -1, acertouQi = -2, rot = null, rot2 = null, blocos = [], linhasDe = null, chuva = null, escuro = null, guardas = 0;
  const letras = s => normKey(String(s || "")).replace(/[^a-z]/g, ""), forca = s => { const k = letras(s); return k.length + 3 * (k.match(/[kwyzxqj]/g) || []).length; };
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

  // chegou no fundo: o rótulo do golpe e a terra a mais (os pontos já foram contados pelo jogo, aqui é só o que se vê)
  function chegou(a) {
    combo++; acertouQi = qi; const f = forca(a && a.nome), T = TIERS[a.tier] || TIERS[0], quieto = calmo();
    if (f >= 14) { rot = { txt: tr("gpCrit"), cor: "#ffd257", t: clock }; if (!quieto) { burst(T.col, 30); crumbs(18); tremor = Math.max(tremor, PX * 2.2); } }
    else if (f >= 9) { rot = { txt: tr("gpForte"), cor: "#f5e9d6", t: clock }; if (!quieto) { burst(T.col, 14); crumbs(8); tremor = Math.max(tremor, PX * 1.1); } }
  }
  const land0 = land;
  land = function (a, entrada) {
    const r = land0.apply(this, arguments);   // o jogo de verdade vem primeiro, fora de qualquer try: se o enfeite quebrar, a cavada segue igual
    try { if (!fora()) chegou(a); } catch (e) { console.error("[golpe]", e); }
    return r; };
  const errou0 = errou;
  errou = function () { const r = errou0.apply(this, arguments); try { if (!race) combo = 0; } catch (e) {} return r; };   // resposta repetida (erroResp) não zera a broca

  function passo() {
    if (fora()) { combo = 0; blocos = []; return; }
    if (qi !== qiAnt) { if (qi < qiAnt || qi <= 0 || (!free && acertouQi !== qiAnt)) combo = 0; qiAnt = qi; }   // cavada nova, ou a pergunta passou sem acerto (tempo, pulo)
    if (mode === "title" || mode === "end") combo = 0;
    const quieto = calmo();
    if (mode === "dig" && lines && lines !== linhasDe) {   // começou uma descida: sorteia (sempre igual pra mesma resposta) os blocos do caminho
      linhasDe = lines; blocos = []; const de = Math.max(0, lines.from), ate = tw ? tw.to : de, dist = ate - de, h = hash((chip && chip.text || "") + "|" + qi);
      if (!quieto && dist >= 40) { const n = dist >= 220 ? 1 + h % 2 : h % 3 === 0 ? 1 : 0; for (let i = 0; i < n; i++) blocos.push({ d: de + dist * (.3 + .38 * i + ((h >> (4 + i * 3)) % 10) / 100), k: TIPOS[(h >> (8 + i * 5)) % TIPOS.length], fim: false }); }
      if (!quieto && GUARDIAO_LIGADO) LAYERS.forEach((Ly, L) => { if (L > 0 && Ly.from > de + 1 && Ly.from <= ate) blocos.push({ d: Ly.from, k: "guard", L, fim: false }); }); blocos = blocos.filter(b => b.k === "guard" || !blocos.some(g => g.k === "guard" && Math.abs(g.d - b.d) < 90)); }   /* o guardião de cada divisa que esta descida atravessa */
    for (const b of blocos) if (!b.fim && b.k === "guard" && moleD >= b.d) { b.fim = true; guardas++; const Ly = LAYERS[b.L], cor = OLHO[b.L] || "#ffd257", x = tunnelXs(wyOf(b.d)), y = wyOf(b.d), cs = [Ly.pal[1], Ly.pal[3], Ly.pal[2], cor];
      for (let i = 0; i < 64; i++) { const an = Math.random() * Math.PI * 2, v = PX * (50 + Math.random() * 190); parts.push({ x: x + (Math.random() - .5) * SPX * 10, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v - PX * 40, g: PX * 220, life: .55 + Math.random() * .55, col: cs[i % 4] }); }
      tremor = Math.max(tremor, PX * 3); rot2 = { txt: tr("gpB_guard"), cor, t: clock }; chuva = { ate: clock + 1.4, cor }; if (b.L === 3) escuro = { t: clock, dur: 1.6 }; try { SOM.chocalho(); } catch (e) {} }
    if (chuva && clock < chuva.ate && !quieto) { const topo = (camD + SURF) * MPX, C = moleCenter(); for (let i = 0; i < 2; i++) parts.push({ x: C.x + (Math.random() - .5) * Math.min(W * .7, SPX * 90), y: topo - PX * 4, vx: (Math.random() - .5) * PX * 20, vy: PX * (150 + Math.random() * 120), g: PX * 60, life: .9 + Math.random() * .5, col: i ? chuva.cor : "#ffffff" }); } else if (chuva && clock >= chuva.ate) chuva = null;
    for (const b of blocos) if (!b.fim && moleD >= b.d) { b.fim = true; const P = BLOCOS[b.k], x = tunnelXs(wyOf(b.d)), y = wyOf(b.d), n = b.k === "tnt" ? 44 : 24;
      for (let i = 0; i < n; i++) { const an = Math.random() * Math.PI * 2, v = PX * (40 + Math.random() * (b.k === "tnt" ? 170 : 100)); parts.push({ x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v - PX * 30, g: PX * 200, life: .5 + Math.random() * .45, col: P[i % 3] }); }
      if (b.k === "tnt") tremor = Math.max(tremor, PX * 2.6); rot2 = { txt: tr("gpB_" + b.k), cor: P[0], t: clock }; try { SOM.chocalho(); } catch (e) {} }
    if (mode !== "dig" && mode !== "land") blocos = []; if (mode === "title" || mode === "end") { chuva = null; escuro = null; }
    // modo broca: faíscas em volta da toupeira enquanto ela desce
    if (!quieto && combo >= 4 && mode === "dig") { const C = moleCenter(), an = clock * 14; for (let i = 0; i < 2; i++) parts.push({ x: C.x + Math.cos(an + i * Math.PI) * SPX * 9, y: C.y + SPX * 4, vx: Math.cos(an + i * Math.PI) * PX * 30, vy: -PX * (60 + Math.random() * 60), g: PX * 60, life: .3 + Math.random() * .2, col: i ? "#ffd257" : "#ff9d2e" }); }
  }
  function texto(s, x, y, px, cor) { ctx.font = `700 ${px}px Silkscreen, monospace`; ctx.lineWidth = Math.max(4, px / 5); ctx.strokeStyle = "#120c08"; ctx.strokeText(s, x, y); ctx.fillStyle = cor; ctx.fillText(s, x, y); }
  // o guardião: um rosto de pedra na cor da camada que vem, do tamanho do túnel
  function guardiao(b) { const wy = wyOf(b.d), x = snap(tunnelXs(wy)), y = snap(wy - (camD + SURF) * MPX), w = SPX * 14, h = SPX * 9, Ly = LAYERS[b.L], cor = OLHO[b.L] || "#ffd257", q = SPX; if (y < -h * 2 || y > H + h) return;
    const treme = Math.max(0, 1 - Math.abs(moleD - b.d) / 60) * (Math.floor(clock * 30) % 2 ? 1 : -1) * PX, X = x - w / 2 + treme, Y = y - h / 2;   /* chegando perto, ele treme */
    ctx.fillStyle = "#120c08"; ctx.fillRect(X - PX, Y - PX, w + 2 * PX, h + 2 * PX); ctx.fillStyle = Ly.pal[1]; ctx.fillRect(X, Y, w, h); ctx.fillStyle = Ly.pal[3]; ctx.fillRect(X, Y, w, q); ctx.fillRect(X, Y, q, h - q * 2);
    ctx.fillStyle = Ly.pal[2]; ctx.fillRect(X, Y + h - q * 2, w, q * 2); ctx.fillRect(X + w - q, Y, q, h); ctx.fillStyle = "#120c08"; ctx.fillRect(X + q * 2, Y + q * 2, q * 4, q); ctx.fillRect(X + w - q * 6, Y + q * 2, q * 4, q);   /* sobrancelhas */
    ctx.fillRect(X + q * 3, Y + q * 3, q * 3, q * 2); ctx.fillRect(X + w - q * 6, Y + q * 3, q * 3, q * 2); ctx.fillStyle = cor; ctx.fillRect(X + q * 4, Y + q * 3, q, q * 2); ctx.fillRect(X + w - q * 5, Y + q * 3, q, q * 2);   /* olhos acesos */
    ctx.fillStyle = "#120c08"; ctx.fillRect(X + q * 4, Y + q * 6, w - q * 8, q); for (let i = 0; i < 3; i++) ctx.fillRect(X + q * (5 + i * 2), Y + q * 7, q, q); }   /* boca de pedra */
  function bloco(b) { if (b.k === "guard") return guardiao(b); const wy = wyOf(b.d), x = snap(tunnelXs(wy)), y = snap(wy - (camD + SURF) * MPX), s = SPX * 8, P = BLOCOS[b.k]; if (y < -s || y > H + s) return;
    ctx.fillStyle = "#120c08"; ctx.fillRect(x - s / 2 - PX, y - s / 2 - PX, s + 2 * PX, s + 2 * PX); ctx.fillStyle = P[0]; ctx.fillRect(x - s / 2, y - s / 2, s, s); ctx.fillStyle = P[2]; ctx.fillRect(x - s / 2, y + s / 2 - SPX * 2, s, SPX * 2); ctx.fillRect(x + s / 2 - SPX, y - s / 2, SPX, s);
    ctx.fillStyle = P[1]; ctx.fillRect(x - s / 2, y - s / 2, s, SPX); ctx.fillRect(x - s / 2, y - s / 2, SPX, s - SPX * 2);
    if (b.k === "cristal") { ctx.fillRect(x - SPX, y - SPX * 2, SPX * 2, SPX * 4); ctx.fillRect(x - SPX * 2, y - SPX, SPX * 4, SPX * 2); }
    else if (b.k === "fossil") { ctx.fillRect(x - SPX * 2, y - SPX / 2, SPX * 4, SPX); ctx.fillRect(x - SPX * 3, y - SPX, SPX, SPX * 2); ctx.fillRect(x + SPX * 2, y - SPX, SPX, SPX * 2); }
    else if (b.k === "bau") { ctx.fillStyle = P[2]; ctx.fillRect(x - s / 2, y - SPX, s, SPX); ctx.fillStyle = P[1]; ctx.fillRect(x - SPX, y - SPX, SPX * 2, SPX * 2); }
    else { ctx.fillStyle = P[1]; ctx.fillRect(x - s / 2, y - SPX, s, SPX * 2); ctx.fillStyle = "#120c08"; ctx.font = `700 ${Math.round(SPX * 2.2)}px Silkscreen, monospace`; ctx.fillText("TNT", x, y + 1); } }
  function pinta() {
    if (fora() || mode === "title") return; const C = moleCenter(), cy = C.y - (camD + SURF) * MPX, estreito = W < 700, quieto = calmo();
    ctx.save(); ctx.lineJoin = "round"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (const b of blocos) if (!b.fim) bloco(b);
    const sobe = (r, dy, px, dur) => { if (!r) return; const k = (clock - r.t) / dur; if (k < 0 || k >= 1) return; const pop = quieto ? 0 : Math.max(0, 1 - k * 5); ctx.globalAlpha = k > .7 ? (1 - k) / .3 : 1; texto(r.txt, C.x, cy - dy - (quieto ? 0 : k * PX * 12), Math.round(px * (1 + pop * .5)), r.cor); ctx.globalAlpha = 1; };
    // o golpe: no PC, em cima da cabeça; no celular a pergunta fica ali, então vai embaixo do nome da raridade (que é do js/queda.js)
    sobe(rot, estreito ? -(SPX * 17 + 58) : SPX * 21, estreito ? 22 : 34, 1.2);
    sobe(rot2, estreito ? -(SPX * 17 + 132) : SPX * 15, estreito ? 15 : 20, .8);    // o bloco que estourou
    if (combo >= 2 && (mode === "ask" || mode === "check" || mode === "dig" || mode === "land")) {   // a broca, do lado da toupeira (no celular, embaixo dela)
      const px = estreito ? 13 : 17, x = estreito ? C.x : C.x + SPX * 24, y = estreito ? cy + SPX * 17 + 99 : cy - SPX * 4; texto(tr(combo >= 4 ? "gpModo" : "gpBroca", { n: combo }), x, y, px, combo >= 4 ? "#ff9d2e" : "#ffe9a3"); }
    if (escuro && !quieto) { const k = (clock - escuro.t) / escuro.dur; if (k >= 1) escuro = null; else { const a = Math.sin(Math.PI * Math.min(1, k)) * .78, g2 = ctx.createRadialGradient(C.x, cy, SPX * 9, C.x, cy, SPX * 44); g2.addColorStop(0, "rgba(8,4,14,0)"); g2.addColorStop(1, "rgba(8,4,14," + a.toFixed(3) + ")"); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H); } }   /* Cavernas escuras: um instante só com a luz da lanterna */
    ctx.restore();
  }
  const up = update; update = function (dt) { up(dt); try { passo(); } catch (e) {} };
  const dr = draw; draw = function () { dr(); try { pinta(); } catch (e) {} };
  window.GOLPE = { combo: () => combo, forca, guardas: () => guardas };   // pra conferir no console
})();
