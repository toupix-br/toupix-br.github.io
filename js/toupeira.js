/* ================= A TOUPEIRA NOVA (desenho do Christopher + capacete) ================= */
// 16 x 23 pixels. 0 contorno · 1 pelo · 2 olho · 3/4/6 rosa (focinho e patas) · 5 barriga · a/b/d capacete · L lanterna
const MOLE = [
  ".....000000.....",
  "....0bbaaaa0....",
  "...0bbaaaaaa0...",
  "...0baaaaaaa00..",
  "..0aaaaaaaaa0L0.",
  ".0ddddddddddd0..",
  "...01111110.....",
  "..0111111110....",
  "..0111211110....",
  "..01111113344...",
  "..01111144334...",
  "..0111111110....",
  "..011111110.....",
  "..011155550.....",
  ".01111555500....",
  ".011155555010...",
  ".0113555550134..",
  ".0133355550634..",
  ".014355555064...",
  ".0111555550.....",
  ".0111555550.....",
  ".0111555550.....",
  ".0111055550.....",
  "..0111000110....",
  "...0464.01665...",
];
const MCOL = { "0":"#2d1411", "1":"#4a2d2b", "2":"#0d0b0a", "3":"#d59a89", "4":"#a0695e", "5":"#5f3f3d", "6":"#b77c70",
               "a":"#ee8f22", "b":"#ffc457", "d":"#a5521a", "L":"#fff6a0" };
const MW = 16, MH = MOLE.length, HO = MH - 23;   // HO = linhas a mais do capacete
const EYE = (() => { for (let y = 0; y < MH; y++) { const x = MOLE[y].indexOf("2"); if (x >= 0) return [x, y]; } })();
const LAMPXY = (() => { for (let y = 0; y < MH; y++) { const x = MOLE[y].indexOf("L"); if (x >= 0) return [x + .5, y + .5]; } })();
function moleVariant(kind){
  const g = MOLE.map(r => [...r]);
  if (kind === "blink") g[EYE[1]][EYE[0]] = "1";                // olho fechado
  if (kind === "dig") {                                          // patinhas trocam de lugar (raspando a terra)
    const box = (x0, x1, y0, y1) => { const out = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) out.push([x, y, g[y][x]]); return out; };
    const front = box(11, 13, 13 + HO, 16 + HO), back = box(2, 4, 14 + HO, 16 + HO);
    front.forEach(([x, y]) => g[y][x] = y === 13 + HO && x === 11 ? "1" : "."); back.forEach(([x, y]) => g[y][x] = "1");
    front.forEach(([x, y, c]) => { if (c !== ".") g[y - 1][x] = c; });
    back.forEach(([x, y, c]) => { if (c === "3" || c === "4") g[Math.min(y + 1, 19 + HO)][x] = c; });
  }
  return g;
}
function toCanvas(grid, s){ const c = document.createElement("canvas"); c.width = MW*s; c.height = MH*s; const g = c.getContext("2d");
  grid.forEach((row, y) => row.forEach((ch, x) => { if (MCOL[ch]) { g.fillStyle = MCOL[ch]; g.fillRect(x*s, y*s, s, s); } })); return c; }
const DIRT = ["#7b4a25","#a06b3c","#4f2e15"];
function gemDraw(col){
  const c = $("gem"), g = c.getContext("2d"); g.clearRect(0,0,36,30);
  const rb = ["#ff4d6d","#ffb020","#ffd257","#86c24f","#4c8dff","#a35cff"];
  for (let y = 0; y < 10; y++) for (let x = 0; x < 12; x++) {
    const inside = y < 4 ? (x >= 3 - y && x <= 8 + y) : (x >= y - 3 && x <= 14 - y);
    if (!inside) continue;
    const base = col === "rainbow" ? rb[Math.floor(x / 2)] : col;
    let f = y <= 1 ? 1.25 : (x < 6 ? 1 : .72); if (y === 3) f = .85;
    g.fillStyle = f > 1 ? `color-mix(in srgb, ${base} 70%, #fff)` : shade(base, f);
    g.fillRect(x*3, y*3, 3, 3);
  }
  g.fillStyle = "#fff"; g.fillRect(4*3, 1*3, 3, 3); g.fillRect(3*3, 2*3, 3, 3);
}

