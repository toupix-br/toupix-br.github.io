/* ================= PARTÍCULAS ================= */
function moleWY(){ return wyOf(moleD); }
const tunnelXs = wy => W/2 + Math.sin(wy / MPX * .009)*PX*3 + Math.sin(wy / MPX * .0026)*PX*5;   // centro do túnel, sem degraus
function moleCenter(){ const bob = digging ? 0 : Math.sin(clock*2.4)*1.6; return { x:tunnelXs(moleWY()) + (window.V10B ? V10B.dx() : 0), y:moleWY() - MH*SPX/2 + hopY + bob }; }
function crumbs(n){ const L = LAYERS[layerAt(moleD)], x0 = tunnelXs(moleWY()), y = moleWY() - SPX*3;
  for (let i = 0; i < n; i++) parts.push({ x:x0 + (Math.random() - .5)*SPX*14, y, vx:(Math.random() - .5)*PX*80, vy:-(PX*30 + Math.random()*PX*70), g:PX*240, life:.55 + Math.random()*.35, col:L.pal[1 + (Math.random()*3|0)] }); }
function burst(col, n){ const c = moleCenter();
  for (let i = 0; i < n; i++) { const a = Math.random()*Math.PI*2, v = PX*(30 + Math.random()*60);
    parts.push({ x:c.x, y:c.y, vx:Math.cos(a)*v, vy:Math.sin(a)*v, g:0, life:.7 + Math.random()*.4, col:col === "rainbow" ? `hsl(${Math.random()*360} 90% 62%)` : col }); } }

/* ================= LAÇO ================= */
let last = performance.now();
function frame(now){
  const dt = Math.min(.05, (now - last) / 1000); last = now; clock += dt;
  update(dt); draw(); requestAnimationFrame(frame);
}
function update(dt){
  digging = false;
  if (tw) { tw.t += dt; const p = Math.min(1, tw.t / tw.dur), e = tw.leve ? (p < .5 ? 2*p*p : 1 - Math.pow(-2*p + 2, 2)/2) : p < .5 ? 4*p*p*p : 1 - Math.pow(-2*p + 2, 3)/2;   // acelera e freia suave
    moleD = tw.from + (tw.to - tw.from)*e; digging = true;
    if (p >= 1) { const d = tw.done; tw = null; digging = false; d && d(); } }
  if (mode === "tour") { tourT += dt; if (moleD < TOUR_END) { moleD = Math.min(TOUR_END, moleD + Math.min(1300, 220 + tourT*160)*dt*(window.V10B ? V10B.tourK() : 1)); digging = true; } }
  if (digging && Math.random() < .9) crumbs(2);
  if (digging) { digSom -= dt; if (digSom <= 0) { digSom = .09; SOM.cava(); } }
  // molas: gira de cabeça pra baixo ao cavar, balança, achata ao chegar e dá um pulinho
  if (digging && !wasDigging) sqV += 3; if (!digging && wasDigging) sqV -= 4; wasDigging = digging;
  const tA = digging ? (window.V6 && V6.subindo ? -Math.PI/2 : Math.PI/2) + Math.sin(clock*15)*.09 : 0;
  angV += (tA - ang)*90*dt; angV *= Math.exp(-dt*11); ang += angV*dt;
  sqV += -sq*260*dt; sqV *= Math.exp(-dt*9); sq = clamp(sq + sqV*dt, -.22, .22);
  if (hopV !== 0 || hopY < 0) { hopV += 1500*dt; hopY += hopV*dt; if (hopY > 0) { hopY = 0; hopV = 0; sqV -= 2.5; } }
  if (mode === "count") { cd -= dt; const n = Math.max(1, Math.ceil(cd)); $("cdown").innerHTML = tr("count", { n });
    if (n !== lastCd && cd > 0) { lastCd = n; SOM.conta(false); } if (cd <= 0) { SOM.conta(true); ask(); } }
  if (race && RACE && !RACE.acabou && mode !== "raceWait" && mode !== "dive" && FB.now() >= RACE.fim) corridaAcabou();
  if (mode === "raceWait") corridaEspera();
  if (mode === "velWait" || mode === "vel") velUpdate();
  if (mode === "ask") { timeLeft = race && RACE ? (RACE.fim - FB.now()) / 1000 : timeLeft - dt; const f = Math.max(0, timeLeft / (race && RACE ? RACE.tot : CFG.tempo));
    $("ringN").textContent = Math.max(0, Math.ceil(timeLeft)); $("ringFg").style.strokeDashoffset = 150.8*(1 - f);
    $("ringFg").style.stroke = timeLeft < 6 ? "#ff5a36" : "#f2a93b"; $("tFill").style.width = (f*100) + "%"; $("tFill").style.background = timeLeft < 6 ? "#ff5a36" : "#f2a93b";
    const nt = Math.ceil(timeLeft); if (nt !== lastTick) { lastTick = nt; if (nt > 0 && nt <= 5 && !(race && document.body.classList.contains("masmHora"))) SOM.tique(nt <= 3); }
    if (timeLeft <= 0) timeout(); }
  if (mode === "online") { layoutDen();
    const g = ON && ON.room && ON.room.game;   // chocalho da naja: acelera junto com ela, igual à Roda da Toca
    if (g && g.phase === "go") { ON.ch = (ON.ch || 0) - dt; if (ON.ch <= 0) { ON.ch = [1.1, .7, .4, .18][g.heat || 0] / 2; SOM.chocalho(); } } }
  if (mode === "party") { layoutDen();
    if (PT.ativo) { PT.t += dt; const spd = Math.max(.12, 1.1 - PT.t / PT.dur).toFixed(2) + "s";   // balança mais rápido perto do bote
      if (spd !== lastSpd) { lastSpd = spd; $("najaC").style.setProperty("--spd", spd); }
      PT.ch -= dt; if (PT.ch <= 0) { PT.ch = Math.max(.07, parseFloat(spd) / 2); SOM.chocalho(); }   // o chocalho acelera junto
      if (PT.t >= PT.dur) bite(); } }
  if (lines) TIERS.forEach((T, k) => { if (!lines.lit[k] && moleD >= lines.from + T.m - .001) { lines.lit[k] = true; if (mode === "dig") { burst(T.col, 8); SOM.veio(k); } } });
  // câmera: segue a toupeira com suavidade
  const target = mode === "title" ? titleCam() : camTarget();
  camD += (target - camD)*(1 - Math.exp(-dt*(mode === "dive" ? 3.5 : 7)));
  // camada nova -> faixa com o nome
  if (started && moleD >= 0) { const L = layerAt(moleD);
    if (L !== lastLayer) { lastLayer = L; $("banner").textContent = `— ${L10("layers")[L]} · ${fmtL(LAYERS[L].from)} m —`; $("banner").classList.add("show"); bannerT = 2.8; if (mode !== "title") SOM.camada(); } }
  if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) $("banner").classList.remove("show"); }
  $("hDepth").textContent = `${fmtL(Math.max(0, Math.floor(moleD)))} m`; $("hLayer").textContent = L10("layers")[layerAt(Math.max(0, moleD))]; $("hScore").textContent = score;
  // partículas
  parts = parts.filter(p => (p.life -= dt) > 0); parts.forEach(p => { p.vy += p.g*dt; p.x += p.vx*dt; p.y += p.vy*dt; });
  const quente = started ? LAYERS[layerAt(moleD)].name : "";
  if ((quente === "MAGMA" || quente === "CORE") && Math.random() < (quente === "CORE" ? .4 : .25))
    parts.push({ x:Math.random()*W, y:(camD + SURF)*MPX + H + 10, vx:(Math.random() - .5)*20, vy:-(40 + Math.random()*60), g:0, life:4,
      col:quente === "CORE" ? (Math.random() < .5 ? "#fff0b0" : "#ffb347") : (Math.random() < .5 ? "#ffb020" : "#ff5a36") });
  if (tremor) { tremor *= Math.exp(-dt*7); if (tremor < .3) tremor = 0; }
  if (mode === "title" || mode === "end") { tituloT -= dt; if (tituloT <= 0) { tituloT = 1;
    if (mode === "title") { if (diaLocal() !== hoje) location.reload(); else atualizaTitulo(); } else relogioFim(); } }
  motes.forEach(m => { m.y -= m.v*dt; m.x += Math.sin(clock + m.v)*dt*6; if (m.y < -4) { m.y = H + 4; m.x = Math.random()*W; } });
}

function draw(){
  const camY = Math.round((camD + SURF)*MPX);
  ctx.imageSmoothingEnabled = false;
  const tx = tremor ? Math.round((Math.random() - .5)*tremor*2) : 0, ty = tremor ? Math.round((Math.random() - .5)*tremor*2) : 0;   // tremida da terra
  ctx.fillStyle = "#0b0814"; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(tx, ty - camY);
  // céu
  if (camY < 0 && typeof V9 !== "undefined" && V9.on && V9.ceu(camY)) { /* v9: cenário em camadas */ }
  else if (camY < 0) {
    const sg = ctx.createLinearGradient(0, -H*1.4, 0, 0); sg.addColorStop(0, "#0b0814"); sg.addColorStop(.65, "#1f1220"); sg.addColorStop(1, "#4a2a18");
    ctx.fillStyle = sg; ctx.fillRect(0, camY, W, -camY);
    stars.forEach(s => { ctx.globalAlpha = .45 + .55*Math.abs(Math.sin(clock*1.3 + s.ph)); ctx.fillStyle = "#f5e9d6"; ctx.fillRect(snap(s.x), snap(s.y), PX*s.s/1.5|0 || 2, PX*s.s/1.5|0 || 2); });
    ctx.globalAlpha = 1; blob(ctx, W*.8, -H*.62, 7, 7, ["#f5e9d6","#fffaf0","#d8c8b0"], false);
    blob(ctx, W*.8 + PX*3, -H*.62 - PX*2, 6, 6, ["#1c111e","#1c111e","#1c111e"], false);
    for (let x = 0; x < W; x += PX*2) { if (started && Math.abs(x - W/2) < SPX*12) continue; const hh = (h(x, 5)*3)|0;
      for (let k = 1; k <= hh; k++) { ctx.fillStyle = MOSS[(k + (x/PX|0)) % 3]; ctx.fillRect(x, -k*PX, PX, PX); } }
  }
  // terra
  for (let ci = Math.max(0, Math.floor(camY / CH)); ci*CH < camY + H; ci++) ctx.drawImage(chunk(ci), 0, ci*CH);
  // túnel (largo o bastante pra toupeira deitada de cabeça pra baixo)
  const mwy = moleWY(), half = SPX*12;
  if (started && window.V10B) { V10B.tunel(camY); blob(ctx, W/2 - half - PX*7, PX, 6, 2.6, DIRT); blob(ctx, W/2 + half + PX*7, PX, 6, 2.6, DIRT); }
  else if (started) {
    for (let wy = Math.max(0, Math.floor(camY / B)*B); wy < mwy - SPX*4; wy += B) {
      const L = LAYERS[layerIdx(wy / MPX - SURF, W/2)], cx = snap(tunnelXs(wy));
      ctx.fillStyle = L.tun; ctx.fillRect(cx - half, wy, half*2, B);
      ctx.fillStyle = L.rim; ctx.fillRect(cx - half - PX, wy, PX, B); ctx.fillRect(cx + half, wy, PX, B);
      if (h(wy / B | 0, 3) < .3) { ctx.fillStyle = L.pal[3]; ctx.fillRect(cx - half + snap(h(wy, 4)*half*2), wy, PX, PX); }
    }
    blob(ctx, W/2 - half - PX*7, PX, 6, 2.6, DIRT); blob(ctx, W/2 + half + PX*7, PX, 6, 2.6, DIRT);   // montinhos na boca do buraco
  } else blob(ctx, W/2 + SPX*11, PX, 7, 3, DIRT);   // montinho onde ela vai cavar
  ctx.restore();

  // escuridão: quanto mais fundo, mais escuro; a lanterna da toupeira ilumina em volta
  const gdM = Math.max(0, moleD), Lm = layerAt(gdM), C = moleCenter();
  let a = clamp((gdM - 250) / 2200, 0, .86); if (LAYERS[Lm].name === "MAGMA") a *= .62; if (LAYERS[Lm].name === "CORE") a *= .3; if (LAYERS[Lm].name === "OTHER SIDE") a *= .15; if (typeof CAMADAS_VIVAS !== "undefined" && CAMADAS_VIVAS && ["UNDERGROUND RIVER", "ICE LAYER", "CRYSTAL GARDEN"].includes(LAYERS[Lm].name)) a *= .72;   // 20/12: camadas que brilham (água, gelo, cristais) ficam um pouco menos escuras
  if (a > 0) { const rg = ctx.createRadialGradient(C.x, C.y - camY, SPX*8, C.x, C.y - camY, Math.min(W, H)*.55);
    rg.addColorStop(0, "rgba(6,4,3,0)"); rg.addColorStop(1, `rgba(6,4,3,${a})`); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H); }
  if (LAYERS[Lm].name === "MAGMA") { ctx.fillStyle = "rgba(255,90,40,.07)"; ctx.fillRect(0, 0, W, H); }
  else if (LAYERS[Lm].name === "CORE") { ctx.fillStyle = `rgba(255,${150 + Math.round(Math.sin(clock*2)*20)},60,.12)`; ctx.fillRect(0, 0, W, H); }
  else if (LAYERS[Lm].name === "OTHER SIDE") { ctx.fillStyle = "rgba(150,205,255,.12)"; ctx.fillRect(0, 0, W, H); }
  if (started) { ctx.fillStyle = "#f5e9d6"; motes.forEach(m => { ctx.globalAlpha = .1; ctx.fillRect(snap(m.x), snap(m.y), PX/2 + 1, PX/2 + 1); }); ctx.globalAlpha = 1; }

  ctx.save(); ctx.translate(tx, ty - camY);
  const narrow = W < 700, rulerX = W - (narrow ? 22 : 44);
  // curiosidades nas laterais
  ctx.font = `${narrow ? 10 : 12}px Silkscreen, monospace`; ctx.textBaseline = "middle";
  FACTS.forEach(([d], i) => { const txt = L10("facts")[i]; const y = wyOf(d); if (y < camY - 40 || y > camY + H + 40) return;
    const lines2 = wrap(txt, narrow ? W*.3 : W*.24), left = i % 2 === 0; ctx.fillStyle = "rgba(200,180,155,.7)";
    lines2.forEach((t, j) => { const ty = y + (j - (lines2.length - 1)/2)*(narrow ? 13 : 16);
      ctx.textAlign = left ? "left" : "right"; const tx = left ? (narrow ? 10 : 28) : rulerX - (narrow ? 12 : 64);
      ctx.strokeStyle = "rgba(12,8,5,.85)"; ctx.lineWidth = 3; ctx.strokeText(t, tx, ty); ctx.fillText(t, tx, ty); });
    ctx.strokeStyle = "rgba(200,180,155,.35)"; ctx.lineWidth = 1;
    ctx.beginPath(); if (left) { ctx.moveTo(narrow ? 2 : 6, y); ctx.lineTo(narrow ? 8 : 20, y); } else { ctx.moveTo(rulerX - (narrow ? 8 : 56), y); ctx.lineTo(rulerX - 6, y); } ctx.stroke(); });
  // veios de raridade (linhas que a resposta atravessa)
  if (lines) TIERS.forEach((T, k) => { const y = wyOf(lines.from + T.m) - SPX*3, x0 = narrow ? 8 : W*.2, x1 = narrow ? rulerX - 10 : W*.78;
    let st = T.col; if (T.col === "rainbow") { st = ctx.createLinearGradient(x0, 0, x1, 0); ["#ff4d6d","#ffb020","#ffd257","#86c24f","#4c8dff","#a35cff"].forEach((c, i) => st.addColorStop(i/5, c)); }
    ctx.globalAlpha = lines.lit[k] ? 1 : .45; ctx.strokeStyle = st; ctx.lineWidth = lines.lit[k] ? PX*.75 : 2; ctx.setLineDash([PX*2, PX*2]);
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = T.col === "rainbow" ? `hsl(${clock*120 % 360} 90% 65%)` : T.col; ctx.font = `${narrow ? 10 : 12}px Silkscreen, monospace`; ctx.textAlign = "right"; ctx.textBaseline = "bottom";
    ctx.fillText(`${L10("tiers")[k]} · +${T.pts}`, x1, y - 4); ctx.globalAlpha = 1; });
  // toupeira: gira, balança e achata com molas (movimento macio)
  if (!moleGone && !(window.V10B && V10B.desenha(C))) {   // na festa da naja a toupeira se esconde (v10b: o V10B desenha)
  const spr = digging ? (Math.floor(clock*12) % 2 ? SP.dig : SP.idle) : ((clock % 3.4) < .13 ? SP.blink : SP.idle);
  ctx.save(); ctx.translate(C.x, C.y); ctx.rotate(ang); ctx.scale(1 + sq, 1 - sq);
  ctx.drawImage(spr, -spr.width/2, MH*SPX/2 - spr.height); ctx.restore();
  // brilho da lanterna do capacete (gira junto com a cabeça)
  const ca = Math.cos(ang), sa = Math.sin(ang), v8s = spr.v8, ox = v8s ? (v8s.lamp[0] + .5 - v8s.w/2)*v8s.k : (LAMPXY[0] - MW/2)*SPX, oy = v8s ? MH*SPX/2 - (v8s.h - v8s.lamp[1] - .5)*v8s.k : (LAMPXY[1] - MH/2)*SPX;
  const lx = C.x + ox*ca - oy*sa, ly = C.y + ox*sa + oy*ca;
  ctx.globalCompositeOperation = "lighter"; const lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, SPX*7);
  lg.addColorStop(0, "rgba(255,220,120,.5)"); lg.addColorStop(1, "rgba(255,220,120,0)"); ctx.fillStyle = lg; ctx.fillRect(lx - SPX*7, ly - SPX*7, SPX*14, SPX*14);
  ctx.globalCompositeOperation = "source-over"; }
  // a resposta descendo junto
  if (chip) { ctx.font = `${narrow ? 12 : 15}px Silkscreen, monospace`; const tw2 = ctx.measureText(chip.text).width + 22;
    let cx = C.x + SPX*13; if (cx + tw2 > rulerX - 8) cx = C.x - SPX*13 - tw2; if (cx < 4) cx = 4; const cy = C.y;
    ctx.fillStyle = "rgba(26,18,12,.92)"; ctx.fillRect(cx, cy - 16, tw2, 32);
    ctx.strokeStyle = chip.col ? (chip.col === "rainbow" ? `hsl(${clock*120 % 360} 90% 65%)` : chip.col) : "#f2a93b"; ctx.lineWidth = 2; ctx.strokeRect(cx + 1, cy - 15, tw2 - 2, 30);
    ctx.fillStyle = ctx.strokeStyle; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(chip.text, cx + 11, cy + 1); }
  // partículas
  parts.forEach(p => { ctx.globalAlpha = p.l0 ? Math.min(1, p.life / p.l0 * 2.5) : Math.min(1, p.life*2);
    // 20/12: partícula pode ter tamanho (sz, em pixels) e mudar de cor com a idade (cols: da cor de quando nasce até a de quando some; l0 = vida inicial)
    const z = p.sz ? Math.max(1, Math.round(p.sz * (p.enc ? Math.max(.35, p.life / p.l0) : 1))) * PX : PX;
    ctx.fillStyle = p.cols ? p.cols[Math.min(p.cols.length - 1, ((1 - p.life / p.l0) * p.cols.length) | 0)] : p.col;
    ctx.fillRect(snap(p.x - z / 2 + PX / 2), snap(p.y - z / 2 + PX / 2), z, z); }); ctx.globalAlpha = 1;
  // régua de profundidade + "YOU"
  if (started) { ctx.strokeStyle = "rgba(200,180,155,.45)"; ctx.fillStyle = "rgba(200,180,155,.6)"; ctx.lineWidth = 1; ctx.textAlign = "right"; ctx.textBaseline = "middle"; ctx.font = "10px Silkscreen, monospace";
    ctx.beginPath(); ctx.moveTo(rulerX + .5, Math.max(wyOf(0), camY)); ctx.lineTo(rulerX + .5, camY + H); ctx.stroke();
    for (let d = Math.max(0, Math.floor((camY / MPX - SURF) / 50)*50); wyOf(d) < camY + H; d += 50) { const y = Math.round(wyOf(d)) + .5, big = d % 250 === 0;
      ctx.beginPath(); ctx.moveTo(rulerX - (big ? 9 : 4), y); ctx.lineTo(rulerX, y); ctx.stroke(); if (big && !narrow) ctx.fillText(`${fmtL(d)} m`, rulerX - 12, y); }
    const yy = Math.round(wyOf(Math.max(0, moleD))); ctx.fillStyle = "#f2a93b";
    if (!window.V7termOn) { ctx.beginPath(); ctx.moveTo(rulerX + 2, yy); ctx.lineTo(rulerX + 10, yy - 5); ctx.lineTo(rulerX + 10, yy + 5); ctx.fill(); }
    if (!narrow && !window.V7termOn) { ctx.textAlign = "right"; ctx.fillText(tr("you"), rulerX - 12, yy - 12); } }
  ctx.restore();
}
function wrap(txt, max){ const out = []; let cur = ""; txt.split(" ").forEach(w => { const t = cur ? cur + " " + w : w; if (ctx.measureText(t).width > max && cur) { out.push(cur); cur = w; } else cur = t; }); out.push(cur); return out; }

