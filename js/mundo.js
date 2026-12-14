/* ================= O MUNDO (subsolo gerado por camadas) ================= */
const COREB=["#ffb347","#fff0b0","#d9661c"], ROCKT=["#8a8178","#b3aaa0","#5f5850"], ROCKT2=["#77716b","#9b948d","#4f4a45"], ROCKDARK=["#3a3236","#4d4348","#262024"];
const ICET=["#8fb0c2","#cfe4ee","#5f7f92"], LAVAT=["#ff5a36","#ffd257","#b8321c"], CAVE=["#0c080e","#140d17","#07050a"];
const BONE=["0110000110","1111111111","0110000110"];
const SKULL=["0011111100","0111111110","1122112211","1122112211","1111111111","0111221110","0011111100","0010101000"];
const FISH=["0010000","1011110","1111121","1011110","0010000"];
const MOSS=["#5e8f35","#86c24f","#456b26"];
const pxl = (g, x, y) => g.fillRect(snap(x), snap(y), PX, PX);
function blob(g, cx, cy, rx, ry, tones, line = true){
  const ox = snap(cx), oy = snap(cy);
  const paint = (rX, rY, fn) => { for (let iy = -Math.ceil(rY); iy <= Math.ceil(rY); iy++) for (let ix = -Math.ceil(rX); ix <= Math.ceil(rX); ix++) {
    const dx = ix / rX, dy = iy / rY; if (dx*dx + dy*dy > 1) continue; g.fillStyle = fn(dx, dy); g.fillRect(ox + ix*PX, oy + iy*PX, PX, PX); } };
  if (line) paint(rx + 1, ry + 1, () => "#140c08");
  paint(rx, ry, (dx, dy) => { const t = dx*.6 + dy*.8; return t < -.42 ? tones[1] : t > .42 ? tones[2] : tones[0]; });
}
function walk(g, x, y, n, col, r, diag){ g.fillStyle = col; for (let i = 0; i < n; i++) { pxl(g, x, y); y += PX; const p = r(); x += diag ? (p < .5 ? -PX : PX) : (p < .25 ? -PX : p < .5 ? PX : 0); } }
function mapDraw(g, map, x, y, col){ map.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === "0") return; g.fillStyle = ch === "2" ? "#2a1d14" : col; g.fillRect(snap(x) + i*PX, snap(y) + j*PX, PX, PX); })); }
function feature(g, L, x, y, r){
  L = LAYERS[L] ? LAYERS[L].b : L;   // camadas novas usam o desenho base de uma parecida
  const p = r();
  if (L === 0) { if (p < .5) blob(g,x,y,1+r()*2,1+r()*1.5,ROCKT); else if (p < .78) walk(g,x,y,8+r()*14|0,"#8a6a44",r); else if (p < .9) { g.fillStyle="#e889a0"; for (let i=0;i<5;i++) pxl(g,x+i*PX,y+(i%2)*PX); g.fillStyle="#c25a76"; pxl(g,x+5*PX,y+PX); } else mapDraw(g,BONE,x,y,"#e6d8b8"); }
  else if (L === 1) { if (p < .55) blob(g,x,y,3+r()*5,2+r()*4,ROCKT2); else if (p < .9) blob(g,x,y,1+r()*2,1+r()*1.5,ROCKT); else mapDraw(g,BONE,x,y,"#d8caa8"); }
  else if (L === 2) { if (p < .35) { const rx = 5 + r()*7, ry = 3 + r()*4; blob(g,x,y,rx,ry,CAVE,false);
      const n = 2 + (r()*3|0); for (let i = 0; i < n; i++) { const cx = x + (r() - .5)*rx*PX*1.2, hh = 2 + (r()*3|0), by = y + ry*PX*.55;
        g.fillStyle = i % 2 ? "#a35cff" : "#ffb020"; for (let k = 0; k < hh; k++) pxl(g, cx, by - k*PX); g.fillStyle = "#f3e2ff"; pxl(g, cx, by - hh*PX); } }
    else if (p < .975) blob(g,x,y,1+r()*2.5,1+r()*2,ROCKDARK); else mapDraw(g,SKULL,x,y,"#cbbd9f"); }
  else if (L === 3) { if (p < .4) walk(g,x,y,6+r()*12|0,"#9fb9c9",r,true); else if (p < .8) blob(g,x,y,1.5+r()*3,1.5+r()*2.5,ICET); else { blob(g,x+3*PX,y+2*PX,6,4,ICET); mapDraw(g,FISH,x,y,"#e8f4fa"); } }
  else if (L === 4) { if (p < .45) { let vx = x, vy = y; const n = 10 + r()*16|0; for (let i = 0; i < n; i++) { g.fillStyle = r() < .3 ? "#ffd257" : "#ff5a36"; pxl(g,vx,vy); vy += PX; vx += r() < .5 ? -PX : PX; } }
    else if (p < .7) blob(g,x,y,2+r()*3,1.5+r()*2,LAVAT); else blob(g,x,y,1+r()*2,1+r()*1.5,ROCKDARK); }
  else if (L === 5) { if (p < .6) { g.fillStyle = "#ffd257"; pxl(g,x,y); if (r() < .5) pxl(g,x+PX,y); } else blob(g,x,y,2+r()*4,1.5+r()*3,ROCKDARK); }
  else if (L === 7) {   // outro lado: céu de cabeça pra baixo (nuvens, passarinhos, estrelas), sem pedra nem minhoca
    if (p < .5) { const w = 4 + (r()*6|0); g.fillStyle = "#eef6ff"; for (let i = 0; i < w; i++) { pxl(g, x + i*PX, y); if (i > 0 && i < w - 1) pxl(g, x + i*PX, y + PX); } g.fillStyle = "#cfe3f7"; for (let i = 1; i < w - 1; i++) pxl(g, x + i*PX, y + 2*PX); }
    else if (p < .8) { g.fillStyle = "#2c4a6e"; pxl(g, x, y); pxl(g, x + PX, y - PX); pxl(g, x + 2*PX, y); pxl(g, x + 3*PX, y - PX); pxl(g, x + 4*PX, y); }
    else { g.fillStyle = "#fff6a0"; pxl(g, x, y); pxl(g, x - PX, y); pxl(g, x + PX, y); pxl(g, x, y - PX); pxl(g, x, y + PX); } }
  else { if (p < .45) blob(g,x,y,1.5+r()*3,1+r()*2,COREB); else if (p < .8) walk(g,x,y,8+r()*12|0,r() < .5 ? "#ffd27a" : "#ff9b3d",r,true); else { g.fillStyle = "#fff6d0"; pxl(g,x,y); pxl(g,x+PX,y+PX); } }
}
const cache = new Map();
function chunk(ci){
  if (cache.has(ci)) return cache.get(ci);
  const c = document.createElement("canvas"); c.width = W; c.height = CH; const g = c.getContext("2d");
  const cols = Math.ceil(W / B), rows = CH / B, prev = new Array(cols).fill(-1);
  for (let r = 0; r < rows; r++) { const wy = ci*CH + r*B, gr = ci*rows + r; if (wy < 0) continue;
    for (let col = 0; col < cols; col++) { const wx = col*B, L = layerIdx(wy / MPX - SURF, wx); let color;
      if (wy < PX*3) color = MOSS[(h(col, gr)*3)|0];
      else if (prev[col] !== -1 && prev[col] !== L) color = LAYERS[L].seam;
      else { const t = h(col, gr)*.45 + h(col >> 2, gr >> 2)*.55; color = LAYERS[L].pal[Math.min(3, (t*4)|0)]; }
      prev[col] = L; g.fillStyle = color; g.fillRect(wx, r*B, B, B); } }
  const r = rng(ci*7919 + 13), n = Math.round(W*CH / (PX*PX*700));
  for (let i = 0; i < n; i++) { const x = r()*W, y = 30 + r()*(CH - 60), wy = ci*CH + y; if (wy < PX*10) continue;
    feature(g, layerIdx(wy / MPX - SURF, x), x, y, r); }
  try { if (typeof V9 !== "undefined" && V9.on) V9.subsolo(g, ci); } catch (e) {}
  cache.set(ci, c); return c;
}
const tunnelX = wy => snap(W/2 + Math.sin(wy / MPX * .45)*PX*3 + Math.sin(wy / MPX * .13)*PX*5);

