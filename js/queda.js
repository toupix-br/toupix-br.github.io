/* ================= 24/12 (pedido do quito): A QUEDA DE CADA RESPOSTA =================
   Quanto mais rara a resposta, mais fundo a toupeira cai (os metros ficam em TIERS, no js/perguntas.js). Aqui fica o que se vê na queda:
   - um contador de metros correndo embaixo dela, com a raridade trocando a cada linha que ela passa (COMUM, RARA, ÉPICA...);
   - riscos dos lados conforme a velocidade, e um tranco com terra voando quando fura uma camada nova;
   - um clarão na chegada, da MÍTICA pra cima, e "atravessou N camadas" no cartão.
   Com "reduzir movimento" fica só o contador. Pra desligar tudo: QUEDA_VIVA = false. */
var QUEDA_VIVA = true;
(function () {
  if (!QUEDA_VIVA) return;
  Object.assign(STR.pt, { qdCam1: "atravessou 1 camada", qdCamN: "atravessou {n} camadas" });
  Object.assign(STR.en, { qdCam1: "broke through 1 layer", qdCamN: "broke through {n} layers" });
  const calmo = () => V6.calmo(), MAX_PEDACOS = 40;
  let Q = null, dAnt = 0, vel = 0, clarao = 0, corClarao = "#fff";
  const corDe = k => TIERS[k].col === "rainbow" ? `hsl(${clock * 200 % 360} 90% 65%)` : TIERS[k].col;

  function furou(li) {   // entrou numa camada nova no meio da queda
    Q.cam++; Q.tranco = 1;
    if (calmo()) return;
    tremor = Math.max(tremor, PX * 1.6);
    const L = LAYERS[li], x = tunnelXs(moleWY()), y = moleWY();
    for (let i = 0; i < 26; i++) { const l = i % 2 ? 1 : -1;
      parts.push({ x: x + l * SPX * (4 + Math.random() * 8), y, vx: l * PX * (40 + Math.random() * 130), vy: -PX * (30 + Math.random() * 120), g: PX * 220, life: .5 + Math.random() * .4, l0: .9, sz: 1 + Math.random() * 1.6, col: L.pal[1 + (Math.random() * 3 | 0)] }); }
  }
  function passo(dt) {
    vel = dt > 0 ? (moleD - dAnt) / dt : 0; dAnt = moleD; clarao = Math.max(0, clarao - dt * 2.2);
    if (mode === "dig" && lines) {
      if (!Q || Q.lines !== lines) Q = { lines, tier: -1, cam: 0, li: layerAt(Math.max(0, lines.from)), pop: 0, tranco: 0, fim: false };
      const li = layerAt(Math.max(0, moleD)); if (li > Q.li) { Q.li = li; furou(li); }
    }
    if (!Q) return;
    let k = -1; lines && lines === Q.lines && lines.lit.forEach((v, i) => { if (v) k = i; });
    if (k > Q.tier) { Q.tier = k; Q.pop = 1; if (chip) chip.col = TIERS[k].col; }
    if (mode === "land" && !Q.fim) { Q.fim = true; Q.pop = 1; if (Q.tier >= 3 && !calmo()) { clarao = .34; corClarao = TIERS[Q.tier].col === "rainbow" ? "#fff3c4" : TIERS[Q.tier].col; } }
    Q.pop = Math.max(0, Q.pop - dt * 4); Q.tranco = Math.max(0, Q.tranco - dt * 3);
    if (mode !== "dig" && mode !== "land" && mode !== "card") Q = null;
    // a queda ficou mais longa: não deixa os pedaços de terra já passados enchendo a memória
    if (cache.size > MAX_PEDACOS) { const meio = (camD + SURF) * MPX / CH; let longe = null, dist = -1; for (const c of cache.keys()) { const d = Math.abs(c - meio); if (d > dist) { dist = d; longe = c; } } cache.delete(longe); }
  }
  function texto(s, x, y, px, cor) { ctx.font = `700 ${px}px Silkscreen, monospace`; ctx.lineWidth = Math.max(4, px / 5); ctx.strokeStyle = "#120c08"; ctx.strokeText(s, x, y); ctx.fillStyle = cor; ctx.fillText(s, x, y); }
  function pinta() {
    if (!Q || (mode !== "dig" && mode !== "land")) return;
    const estreito = W < 700, C = moleCenter(), cy = C.y - (camD + SURF) * MPX, quieto = calmo();
    ctx.save(); ctx.lineJoin = "round"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    if (!quieto && mode === "dig" && vel > 330) {   // riscos dos lados: mais e mais compridos quanto mais rápido
      const f = Math.min(1, (vel - 330) / 1000), n = Math.round((estreito ? 8 : 16) + f * (estreito ? 10 : 22)), q = Math.floor(clock * 24); ctx.fillStyle = Q.tier < 1 ? "#f5e9d6" : corDe(Q.tier);
      for (let i = 0; i < n; i++) { const lado = i % 2 ? 1 : -1, x = C.x + lado * (SPX * 13 + h(i, q) * (W / 2 - SPX * 13)), len = PX * (12 + h(i + 9, q) * 40 * (.4 + f)); ctx.globalAlpha = .1 + .22 * f * h(i, q + 3); ctx.fillRect(snap(x), snap(h(i + 5, q) * H), PX, len); }
      ctx.globalAlpha = 1; }
    if (clarao > 0) { ctx.globalAlpha = clarao; ctx.fillStyle = corClarao; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    // contador de metros e raridade, embaixo da toupeira
    const m = Math.max(0, moleD - Q.lines.from), k = Math.max(0, Q.tier), cor = Q.tier < 0 ? "#f5e9d6" : corDe(k), base = estreito ? 34 : 52, pop = quieto ? 0 : Q.pop * Q.pop, y = Math.min(H - base * 1.9, cy + SPX * 17 + base * .6);
    texto(`${fmtL(Math.floor(m))} m`, C.x, y + (quieto ? 0 : Q.tranco * PX * 3), Math.round(base * (1 + pop * .16 + k * .05)), cor);
    if (Q.tier >= 0) texto(L10("tiers")[k] + (k > 0 ? "!".repeat(Math.min(3, k)) : ""), C.x, y + base * 1.15, Math.round(base * .52 * (1 + pop * .5)), cor);
    ctx.restore();
  }
  const up = update; update = function (dt) { up(dt); try { passo(dt); } catch (e) {} };
  const dr = draw; draw = function () { dr(); try { pinta(); } catch (e) {} };
  // cartão: quantas camadas essa resposta atravessou
  const card0 = mostraCard; mostraCard = function (a) { card0.apply(this, arguments); if (a && Q && Q.cam) $("cPts").innerHTML += ` · ${tr(Q.cam === 1 ? "qdCam1" : "qdCamN", { n: Q.cam })}`; };
})();
