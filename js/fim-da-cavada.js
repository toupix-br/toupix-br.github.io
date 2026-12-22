/* 30/11 (pedido do Christopher): FIM DA CAVADA DO DIA com gráfico — inspirado no tipo de gráfico do Krillion, com cara de TOUPIX.
   Em cima: curva com a pontuação de todo mundo que fez a Cavada do Dia hoje (Firebase dia/<n>, só o número, sem nome nem código) e "VOCÊ".
   Embaixo: diário da cavada, um fio por pergunta até a gema da raridade; pergunta que não valeu = montinho de terra. */
(function(){
  let CW = 540; const CH = 560, ARCO = ["#ff3b5c","#ff9a1f","#ffd23f","#4fc24a","#3b82ff","#9d4dff"];
  const TX = "#f3e9dc", MUT = "#b9a892", FRACO = "rgba(243,233,220,.14)", OURO = "#ffb454";
  const pt = () => CFG.lang !== "en";
  const esperaFB = () => new Promise(ok => { let n = 0; const t = () => window.FB ? ok(window.FB) : (++n > 50 ? ok(null) : setTimeout(t, 200)); t(); });
  async function pontosDoDia(meus){
    const FB = await esperaFB(); if (!FB) return null;
    try { await FB.login();
      if (DAY && !DAY.envDia) { await FB.push(FB.ref("dia/" + DIA_N), { p:meus, t:FB.now() }); DAY.envDia = 1; grava(KEY.dia, DAY); }   // manda 1 vez por aparelho por dia
      const r = await FB.get(FB.ref("dia/" + DIA_N)); return r.exists() ? Object.values(r.val()).map(v => +v.p).filter(v => isFinite(v)) : [meus];
    } catch (e) { return null; } }
  function tom(hex, f){ const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f))); return `rgb(${c[0]},${c[1]},${c[2]})`; }
  function gema(g, x, y, cor){
    const w = 12, hC = 6, hP = 12, mesa = 5, T = [x - mesa, y - hC], T2 = [x + mesa, y - hC], E = [x - w, y], D = [x + w, y], P = [x, y + hP];
    const pinta = (pts, c2) => { g.beginPath(); pts.forEach(([a, b], k) => k ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); g.fillStyle = c2; g.fill(); };
    const base = cor === "rainbow" ? null : cor, C = f => { if (base) return tom(base, f); const gr = g.createLinearGradient(x - w, y - hC, x + w, y + hP); ARCO.forEach((c2, k) => gr.addColorStop(k / (ARCO.length - 1), c2)); return gr; };
    g.fillStyle = "rgba(0,0,0,.35)"; g.beginPath(); g.ellipse(x, y + hP + 3, 9, 2.5, 0, 0, 7); g.fill();
    pinta([E, T, [x - 1, y]], C(.15)); pinta([T, T2, [x + 1, y], [x - 1, y]], C(.45)); pinta([T2, D, [x + 1, y]], C(-.05));
    pinta([E, [x, y], P], C(-.1)); pinta([[x, y], D, P], C(-.4));
    if (!base) { g.globalAlpha = .45; pinta([T, T2, [x + 1, y], [x - 1, y]], "#ffffff"); pinta([[x, y], D, P], "#000000"); g.globalAlpha = 1; }
    g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 1; g.beginPath(); g.moveTo(E[0], E[1]); g.lineTo(D[0], D[1]); g.moveTo(T[0], T[1]); g.lineTo(x - 1, y); g.moveTo(T2[0], T2[1]); g.lineTo(x + 1, y); g.moveTo(x, y); g.lineTo(P[0], P[1]); g.stroke();
    g.beginPath(); [E, T, T2, D, P].forEach(([a, b], k) => k ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); g.lineWidth = 1.5; g.strokeStyle = "#140c07"; g.stroke();
    g.fillStyle = "rgba(255,255,255,.9)"; g.fillRect(x - 3, y - hC + 1, 3, 1); g.fillRect(x - 4, y - hC + 2, 1, 1);
    const sx = x + w - 1, sy = y - hC - 3; g.fillStyle = "#fff6e0"; g.fillRect(sx, sy - 2, 1, 5); g.fillRect(sx - 2, sy, 5, 1); }
  function desenha(c, meus, todos){
    const cel = innerWidth <= 720 && CFG.ff !== "pixel"; CW = innerWidth <= 720 ? 380 : 540;   // 22/12: no celular o desenho sai mais estreito, com a letra em tamanho de ler
    const dpr = Math.max(1, window.devicePixelRatio || 1), g = c.getContext("2d"); c.width = CW * dpr; c.height = CH * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const disp = s => `${s}px Silkscreen, "Courier New", monospace`, ui = s => cel ? `${s - 1}px Rubik, system-ui, sans-serif` : `${s}px "Pixelify Sans", "Courier New", monospace`;
    const t = (s, x, y, cor, f, al = "left") => { g.font = f; g.fillStyle = cor; g.textAlign = al; g.fillText(s, x, y); };
    const tq = (s, x, y, cor, f, maxW, lh) => { g.font = f; g.fillStyle = cor; g.textAlign = "left"; let linha = "", yy = y;   // texto que quebra linha
      for (const p of s.split(" ")) { const tst = linha ? linha + " " + p : p; if (g.measureText(tst).width > maxW && linha) { g.fillText(linha, x, yy); linha = p; yy += lh; } else linha = tst; } g.fillText(linha, x, yy); };
    const fundo = g.createLinearGradient(0, 0, 0, CH); fundo.addColorStop(0, "#2a2033"); fundo.addColorStop(.4, "#3a2a2a"); fundo.addColorStop(.42, "#3b2616"); fundo.addColorStop(1, "#140c07");
    g.fillStyle = fundo; g.fillRect(0, 0, CW, CH);
    // curva do dia
    const x0 = 34, x1 = CW - 34, base = 168, alt = 110, max = Math.max(400, Math.ceil(Math.max(meus, ...(todos || [0])) / 100) * 100 + 100), X = v => x0 + v / max * (x1 - x0);
    t(pt() ? "TODO MUNDO HOJE" : "EVERYONE TODAY", 24, 30, MUT, ui(18));
    if (todos && todos.length >= 3) {
      const bw = Math.max(18, max / 24), dens = []; for (let v = 0; v <= max; v += max / 140) { let soma = 0; todos.forEach(d => soma += Math.exp(-(((v - d) / bw) ** 2) / 2)); dens.push([v, soma]); }
      const top = Math.max(...dens.map(d => d[1])), Y = s => base - s / top * alt;
      const area = g.createLinearGradient(0, base - alt, 0, base); area.addColorStop(0, "rgba(255,180,84,.38)"); area.addColorStop(1, "rgba(255,180,84,.02)");
      g.beginPath(); g.moveTo(X(0), base); dens.forEach(([v, s2]) => g.lineTo(X(v), Y(s2))); g.lineTo(X(max), base); g.closePath(); g.fillStyle = area; g.fill();
      g.beginPath(); dens.forEach(([v, s2], i) => i ? g.lineTo(X(v), Y(s2)) : g.moveTo(X(v), Y(s2))); g.strokeStyle = OURO; g.lineWidth = 2; g.stroke();
      const sv = dens.reduce((b, d) => Math.abs(d[0] - meus) < Math.abs(b[0] - meus) ? d : b)[1], xv = X(meus);
      g.fillStyle = "#ff7a45"; g.fillRect(xv - 1, Y(sv), 2, base - Y(sv)); g.beginPath(); g.arc(xv, Y(sv), 4.5, 0, 7); g.fill(); g.lineWidth = 2; g.strokeStyle = "#2a2033"; g.stroke();
      g.fillStyle = FRACO; g.fillRect(x0, base, x1 - x0, 1);
      const vc = `${pt() ? "VOCÊ" : "YOU"} · ${meus}`; g.font = ui(17); const meiaVc = g.measureText(vc).width / 2;   // os números da régua não encostam no "VOCÊ"
      for (let v = 0; v <= max; v += max > 600 ? 200 : 100) if (Math.abs(X(v) - xv) > meiaVc + 18) t(String(v), X(v), base + 16, MUT, ui(15), "center");
      t(vc, xv, base + 16, "#ff7a45", ui(17), "center");
      const media = Math.round(todos.reduce((s, v) => s + v, 0) / todos.length), dif = meus - media;   // a posição e a % ficam lá em cima (fim-respostas.js)
      tq(pt() ? `MÉDIA DE HOJE: ${media} PTS · ${dif === 0 ? "VOCÊ FICOU BEM NELA" : `VOCÊ FEZ ${Math.abs(dif)} A ${dif > 0 ? "MAIS" : "MENOS"}`}` : `TODAY'S AVERAGE: ${media} PTS · ${dif === 0 ? "YOU'RE RIGHT ON IT" : `YOU SCORED ${Math.abs(dif)} ${dif > 0 ? "MORE" : "LESS"}`}`, 24, base + 40, TX, disp(14), CW - 48, 20);
    } else tq(todos ? (pt() ? "VOCÊ ESTÁ ENTRE OS PRIMEIROS A CAVAR HOJE · A CURVA APARECE COM 3 JOGADORES" : "YOU'RE AMONG TODAY'S FIRST DIGGERS · THE CURVE SHOWS UP AT 3 PLAYERS")
                 : (pt() ? "SEM INTERNET: A CURVA DO DIA NÃO CARREGOU" : "OFFLINE: TODAY'S CURVE DIDN'T LOAD"), 24, base - 40, MUT, ui(17), CW - 48, 22);
    // diário da cavada
    const y0 = 256, chao = 300, fundoY = CH - 30, passo = (fundoY - chao - 14) / 5, nomes = L10("tiers");
    g.fillStyle = FRACO; g.fillRect(20, y0 - 18, CW - 40, 1);
    t(pt() ? "DIÁRIO DA CAVADA" : "DIG LOG", 24, y0 + 4, OURO, disp(14)); t(pt() ? "mais fundo = mais rara" : "deeper = rarer", CW - 24, y0 + 4, MUT, ui(15), "right");
    g.fillStyle = "#5fae3c"; g.fillRect(118, chao, CW - 142, 2);
    nomes.forEach((nm, k) => { const y = chao + 14 + k * passo; g.fillStyle = FRACO; for (let x = 118; x < CW - 24; x += 8) g.fillRect(x, y, 4, 1); t(nm, 24, y + 4, MUT, ui(14)); });
    const n = Math.max(log.length, N_DIA), col = (CW - 142) / n;
    for (let i = 0; i < n; i++) { const l = log[i], x = 118 + col * i + col / 2;
      t(String(i + 1), x, chao - 12, MUT, ui(14), "center");
      if (!l) { g.fillStyle = "#8a5a34"; g.beginPath(); g.ellipse(x, chao, 8, 5, 0, Math.PI, 0); g.fill(); continue; }
      const y = chao + 14 + l.t * passo, cor = TIERS[l.t].col;
      const fio = g.createLinearGradient(0, chao, 0, y); fio.addColorStop(0, "rgba(243,233,220,.05)"); fio.addColorStop(1, cor === "rainbow" ? "rgba(255,210,87,.7)" : cor + "b3");
      g.fillStyle = fio; g.fillRect(x - 1, chao + 2, 2, Math.max(0, y - chao - 7)); gema(g, x, y, cor); }
  }
  window.fimGrafico = async function(){
    const c = $("eGraf"); if (!c) return; const meus = score;
    show("eGraf", true); desenha(c, meus, null);
    const todos = await pontosDoDia(meus); if (mode === "end") { desenha(c, meus, todos); if (todos) dispatchEvent(new CustomEvent("diapontos", { detail:todos })); }   // o fim-respostas.js mostra a posição
  };
  const endGameV7 = endGame;
  endGame = function(){ endGameV7.apply(this, arguments); try { if (!free && !comp && !race) fimGrafico(); else show("eGraf", false); } catch (e) { console.error("fim gráfico", e); } };
})();

