/* ================= v8 (21/11): botões diretos na tela inicial, vestiário animado, régua de raridade nova ================= */
var V8 = (function () {
  const el = id => document.getElementById(id);
  const calmo = () => { try { return V6.calmo(); } catch (e) { return false; } };
  const som = (n, ...a) => { try { SOM.init(); SOM[n](...a); } catch (e) {} };

  /* ---------- textos ---------- */
  Object.assign(STR.en, { v8Free:"FREE DIG", v8Comp:"COMPETITIVE", v8Naja:"NAJA PARTY", v8Roda:"BURROW CIRCLE", v8Loja:"WARDROBE", v8Col:"COLLECTION", v8Cam:"LAYERS", v8Conq:"ACHIEVEMENTS",
    v8Volta:"← BACK TO THE SURFACE", v8Inicio:"🏠 HOME SCREEN", v8Voltar:"← BACK", v8Dock:"Game modes" });
  Object.assign(STR.pt, { v8Free:"CAVADA LIVRE", v8Comp:"COMPETITIVO", v8Naja:"NAJA PARTY", v8Roda:"RODA DA TOCA", v8Loja:"GUARDA-ROUPA", v8Col:"COLEÇÃO", v8Cam:"CAMADAS", v8Conq:"CONQUISTAS",
    v8Volta:"← VOLTAR À SUPERFÍCIE", v8Inicio:"🏠 TELA INICIAL", v8Voltar:"← VOLTAR", v8Dock:"Modos de jogo" });

  Object.assign(STR.en.v6Itens, { capivara:"Capybara", gato:"Cat", caramelo:"Caramel dog", sapo:"Frog", coruja:"Burrowing owl", jabuti:"Tortoise", panda:"Panda", dino:"Dinosaur",
    capRoxo:"Purple helmet", capPreto:"Black helmet", bone:"Cap", palha:"Straw hat", chef:"Chef hat", noel:"Santa hat", anonovo:"New Year hat", pirata:"Pirate hat", viking:"Viking helmet", mago:"Wizard hat",
    grau:"Glasses", tapaOlho:"Eye patch", monoculo:"Monocle", palhaco:"Clown nose", mascara:"Hero mask", colar:"Gold chain", medalha:"Medal", asas:"Wings", jetpack:"Jetpack",
    brasil:"Brazil jersey", pijama:"Pajamas", havaiana:"Hawaiian shirt", couro:"Leather jacket", heroi:"Hero suit", armadura:"Armor",
    nRosa:"Pink", nNoite:"Night", nLava:"Lava", nOuro:"Gold", nLaco:"Bow", nBone:"Cap", nFesta:"Party hat" });
  Object.assign(STR.pt.v6Itens, { capivara:"Capivara", gato:"Gato", caramelo:"Vira-lata caramelo", sapo:"Sapo", coruja:"Coruja-buraqueira", jabuti:"Jabuti", panda:"Panda", dino:"Dinossauro",
    capRoxo:"Capacete roxo", capPreto:"Capacete preto", bone:"Boné", palha:"Chapéu de palha", chef:"Chapéu de chef", noel:"Gorro de Natal", anonovo:"Chapéu da virada", pirata:"Chapéu de pirata", viking:"Elmo viking", mago:"Chapéu de mago",
    grau:"Óculos de grau", tapaOlho:"Tapa-olho", monoculo:"Monóculo", palhaco:"Nariz de palhaço", mascara:"Máscara de herói", colar:"Corrente de ouro", medalha:"Medalha", asas:"Asas", jetpack:"Mochila a jato",
    brasil:"Camisa do Brasil", pijama:"Pijama", havaiana:"Camisa havaiana", couro:"Jaqueta de couro", heroi:"Roupa de herói", armadura:"Armadura",
    nRosa:"Rosa", nNoite:"Noite", nLava:"Lava", nOuro:"Ouro", nLaco:"Laço", nBone:"Boné", nFesta:"Chapéu de festa" });

  /* ---------- 1) ícones em pixel art (12 x 12) ---------- */
  const COR = { k:"#1a1210", w:"#fff3d6", a:"#f2a93b", o:"#c97a1c", r:"#e0332a", g:"#5fbf4a", d:"#2f7a2a", b:"#4aa3ff", n:"#2a62c9", s:"#a59a90", t:"#6b5f58", m:"#8a5a2b", p:"#c44fd6", c:"#57e0e6", y:"#ffd257", l:"#b88a12" };
  const ICO = {
    picareta: ["..kkkkkkk...", ".kssssssskk.", "kskkkkksssk.", "kk....kmksk.", ".....kmk.ksk", "....kmk..ksk", "...kmk....kk", "..kmk.......", ".kmk........", "kmk.........", "kk..........", "............"],
    trofeu:   ["..kkkkkkkk..", "kkkyyyyyykkk", "kykyyyyyykyk", "kykywyyyykyk", ".kkywyyyykk.", "..kyyyyyyk..", "...kyyyyk...", "....kyyk....", "....kllk....", "...kllllk...", "..kyyyyyyk..", "..kkkkkkkk.."],
    naja:     ["....kkkk....", "...kggggk...", "..kgkggkgk..", "..kggggggk..", "..kgyyyygk..", "...kgyygk...", "....kggk....", ".kk.kggk....", "kggkkggk.kk.", "kggggggkkggk", ".kggggggggk.", "..kkkkkkkk.."],
    roda:     ["...kkkkkk...", "..krrkkyyk..", ".krrrkkyyyk.", "krrrrkkyyyyk", "krrrkwwkyyyk", "kkkkwkkwkkkk", "kkkkwkkwkkkk", "kgggkwwkbbbk", "kggggkkbbbbk", ".kgggkkbbbk.", "..kggkkbbk..", "...kkkkkk..."],
    camisa:   ["............", "..kkk..kkk..", ".kbbbkkbbbk.", "kbbbbbbbbbbk", "kbbkbbbbkbbk", ".kkkbbbbkkk.", "...kbbbbk...", "...kbbbbk...", "...kbnnbk...", "...kbbbbk...", "...kkkkkk...", "............"],
    gema:     ["............", "...kkkkkk...", "..kcwcccnk..", ".kcwccccnnk.", "kcccccccnnnk", "kkkkkkkkkkkk", ".kcccccnnnk.", "..kccccnnk..", "...kcccnk...", "....kcnk....", ".....kk.....", "............"],
    camadas:  ["kkkkkkkkkkkk", "kggggggggggk", "kdmmdmmmdmmk", "kmmmmmmmmmmk", "kkkkkkkkkkkk", "kssstsssstsk", "kssssstssssk", "kkkkkkkkkkkk", "kttttttttttk", "ktrtttttrttk", "krrrarrrrark", "kkkkkkkkkkkk"],
    medalha:  ["..kk....kk..", ".krrk..kbbk.", ".krrrkkbbbk.", "..krrkkbbk..", "...kkkkkk...", "..kyyyyyyk..", ".kyyywwyyyk.", ".kyywyyyyyk.", ".kyyyyyylyk.", ".kyyyyyllyk.", "..kyyyyyyk..", "...kkkkkk..."]
  };
  function icone(nome) { const c = document.createElement("canvas"); c.width = c.height = 12; const g = c.getContext("2d");
    (ICO[nome] || []).forEach((lin, y) => { for (let x = 0; x < 12; x++) { const cor = COR[lin[x]]; if (cor) { g.fillStyle = cor; g.fillRect(x, y, 1, 1); } } });
    c.setAttribute("aria-hidden", "true"); return c; }

  /* ---------- 2) doca: os modos ficam à vista na tela inicial; cada botão clica no botão antigo (que continua existindo) ---------- */
  const DOCA = [["bFree", "v8Free", "picareta"], ["bComp", "v8Comp", "trofeu"], ["bOnline", "v8Naja", "naja"], ["bParty", "v8Roda", "roda"],
                ["v6bLoja", "v8Loja", "camisa"], ["bCol", "v8Col", "gema"], ["bTour", "v8Cam", "camadas"], ["v6bConq", "v8Conq", "medalha"]];
  const doca = document.createElement("div"); doca.id = "v8dock"; doca.setAttribute("role", "navigation");
  DOCA.forEach(([alvo, chave, ic]) => { const b = document.createElement("button"); b.type = "button"; b.className = "v8d"; b.id = "v8d_" + alvo;
    b.appendChild(icone(ic)); const s = document.createElement("span"); s.dataset.t = chave; b.appendChild(s);
    b.onclick = () => { try { menu(false); } catch (e) {} const a = el(alvo); if (a) a.click(); };
    doca.appendChild(b); });
  el("titleBtns").appendChild(doca);
  // o ☰ fica só com ajustes; fora da tela inicial ele ganha um "TELA INICIAL" (é lá que estão os modos)
  const inicio = document.createElement("button"); inicio.id = "v8bInicio"; inicio.type = "button"; inicio.className = "btn"; inicio.dataset.t = "v8Inicio";
  inicio.onclick = () => { try { menu(false); } catch (e) {} try { if (window.V6 && V6.voltar) V6.voltar(); else location.reload(); } catch (e) { location.reload(); } };
  { const grade = document.querySelector("#menu .mgrid"); grade.insertBefore(inicio, grade.firstChild); }
  const naInicial = () => { try { return mode === "title" && !el("title").classList.contains("hide"); } catch (e) { return true; } };
  const menu0 = menu;
  menu = function (on) { try { inicio.classList.toggle("hide", naInicial()); } catch (e) {} return menu0(on); };
  // painéis que agora abrem pela doca: o botão do topo volta pra tela inicial (antes abria o ☰)
  const DA_DOCA = { colP:1, v6conqP:1, themes:1 };
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest(".v7menu"); if (!b) return; const p = b.closest(".panel"); if (!p || !DA_DOCA[p.id]) return;
    e.preventDefault(); e.stopPropagation(); som("clique");
    if (p.id === "themes") el("thBack").click(); else show(p.id, false); }, true);
  function rotulos() { document.querySelectorAll(".v7menu").forEach(b => { const p = b.closest(".panel"); if (p && DA_DOCA[p.id]) b.textContent = tr("v8Voltar"); });
    doca.setAttribute("aria-label", tr("v8Dock")); }

  /* ---------- 3) vestiário: o guarda-roupa vira uma sala debaixo da terra ---------- */
  const loja = el("v6loja"), palco = loja.querySelector(".v6palco"), topo = loja.querySelector(".v6top");
  const cort = document.createElement("div"); cort.id = "v8cort"; document.body.appendChild(cort);
  const bVolta = document.createElement("button"); bVolta.id = "v8vestX"; bVolta.type = "button"; bVolta.className = "btn ghost"; bVolta.dataset.t = "v8Volta"; topo.insertBefore(bVolta, topo.firstChild);
  const fundo = document.createElement("canvas"); fundo.id = "v8vestC"; fundo.setAttribute("aria-hidden", "true");
  const luz = document.createElement("i"); luz.id = "v8luz";
  const sala = document.createElement("div"); sala.id = "v8sala";
  const esp = document.createElement("canvas"); esp.id = "v8esp"; const fant = document.createElement("canvas"); fant.id = "v8fant"; const puff = document.createElement("canvas"); puff.id = "v8puff";
  const prev = el("v6prev"), prevN = el("v6prevN");
  palco.appendChild(fundo); palco.appendChild(luz); palco.appendChild(sala);
  [esp, prevN, prev, fant, puff].forEach(c => sala.appendChild(c)); fant.style.display = "none"; puff.style.display = "none";
  const lado = document.createElement("div"); lado.id = "v8lado"; [el("v6abas"), el("v6itens"), el("v6lojaMsg")].forEach(x => lado.appendChild(x)); loja.insertBefore(lado, palco.nextSibling);

  const PX = 3;   // tamanho do "pixel" do cenário
  function sorte(s) { return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }
  let G = null;   // medidas da sala (em px de tela), pra alinhar bicho, naja e espelho com o desenho
  function medidas() {
    const W = palco.clientWidth, H = palco.clientHeight; if (!W || !H) return null;
    const sw = Math.min(W, 640), x0 = (W - sw) / 2, chao = Math.round(H * .78 / PX) * PX;
    const cw = prev.width || 80, ch = prev.height || 100, rw = Math.round(cw * .7), rh = Math.round(ch * .7);
    const ew = rw + 14, eh = rh + 20, ex = Math.round((x0 + sw * .79 - ew / 2) / PX) * PX, ey = chao - eh - 6;
    return { W, H, sw, x0, chao, cw, ch, rw, rh, ew, eh, ex, ey };
  }
  function cena() {
    cabe(); G = medidas(); if (!G) return;
    const w = Math.ceil(G.W / PX), h = Math.ceil(G.H / PX); fundo.width = w; fundo.height = h; const g = fundo.getContext("2d"), r = sorte(77);
    const R = (x, y, ww, hh, cor) => { g.fillStyle = cor; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(ww)), Math.max(1, Math.round(hh))); };
    const sw = G.sw / PX, x0 = G.x0 / PX, chao = G.chao / PX;
    // parede de terra, com pedrinhas e raízes
    R(0, 0, w, h, "#2b1a12");
    for (let i = 0; i < w * chao / 16; i++) R(r() * w, r() * chao, 1 + (r() * 3 | 0), 1, r() < .5 ? "#372219" : "#22140e");
    for (let i = 0; i < w / 14; i++) { const x = r() * w, y = 6 + r() * (chao - 12); R(x, y, 2, 2, "#4a3a32"); R(x, y, 1, 1, "#6b5a50"); }
    for (let i = 0; i < w / 40; i++) { let x = r() * w, y = 5; const n = 5 + (r() * 9 | 0); for (let k = 0; k < n; k++) { R(x, y, 1, 1, "#5b3a1f"); y++; if (r() < .4) x += r() < .5 ? -1 : 1; } }
    // viga do teto e esteios de madeira
    R(0, 0, w, 4, "#6b4526"); R(0, 0, w, 1, "#8a5a2b"); R(0, 4, w, 1, "#3d2613");
    [x0 + 1, x0 + sw - 5].forEach(x => { R(x, 5, 4, chao - 5, "#5b3a1f"); R(x, 5, 1, chao - 5, "#7a4f2a"); R(x + 3, 5, 1, chao - 5, "#3d2613"); });
    // chão de tábuas
    R(0, chao, w, h - chao, "#6b4526"); R(0, chao, w, 1, "#8a5a2b");
    for (let y = chao + 4; y < h; y += 4) R(0, y, w, 1, "#4a2e18");
    for (let i = 0; i < w / 9; i++) R(r() * w, chao + 1 + 4 * (r() * ((h - chao) / 4) | 0), 1, 3, "#4a2e18");
    // tapete
    { const tw = Math.round(sw * .46), th = Math.max(5, Math.round((h - chao) * .56)), tx = Math.round(x0 + sw * .5 - tw / 2), ty = chao + Math.round((h - chao) * .22);
      R(tx, ty, tw, th, "#8f2a2a"); R(tx + 1, ty + 1, tw - 2, th - 2, "#a8322b"); R(tx + 2, ty + 1, tw - 4, 1, "#e3b04b"); R(tx + 2, ty + th - 2, tw - 4, 1, "#e3b04b");
      for (let x = tx + 4; x < tx + tw - 4; x += 6) { R(x, ty + (th >> 1), 2, 1, "#e3b04b"); R(x + 3, ty + (th >> 1) - 1, 1, 1, "#ffd257"); }
      for (let y = ty; y < ty + th; y += 2) { R(tx - 1, y, 1, 1, "#e3b04b"); R(tx + tw, y, 1, 1, "#e3b04b"); }
      [[tx, ty], [tx + tw - 1, ty], [tx, ty + th - 1], [tx + tw - 1, ty + th - 1]].forEach(([x, y]) => R(x, y, 1, 1, "#6b4526")); }
    // cabideiro com roupas penduradas
    { const cx = Math.round(x0 + sw * .05), cw = Math.max(28, Math.round(sw * .25)), alt = Math.max(30, Math.min(54, Math.round(chao * .52))), cy = chao - alt, u = alt >= 44 ? 2 : 1;
      R(cx, cy, 2, alt, "#7a4f2a"); R(cx + cw - 2, cy, 2, alt, "#7a4f2a"); R(cx, cy, 1, alt, "#a8763a"); R(cx - 2, chao - 1, 6, 1, "#5b3a1f"); R(cx + cw - 4, chao - 1, 6, 1, "#5b3a1f");
      R(cx - 2, cy, cw + 4, 2, "#8a5a2b"); R(cx - 2, cy, cw + 4, 1, "#a8763a");
      const pecas = [["#4aa3ff", "#2a62c9", 8], ["#e0332a", "#9c1f1a", 12], ["#86c24f", "#4f8a2a", 7], ["#ffd257", "#b88a12", 10], ["#c44fd6", "#7d2a8c", 8]];
      const n = Math.max(3, Math.min(5, Math.floor((cw - 4) / (6 * u + 2))));
      for (let i = 0; i < n; i++) { const [c0, c1, len] = pecas[i], x = cx + 3 + Math.round(i * (cw - 6 - 5 * u) / (n - 1 || 1)), y = cy + 2;
        R(x + 2 * u, y, 1, 2 * u, "#d8cfc0"); R(x, y + 2 * u, 5 * u, 1, "#d8cfc0");                      // cabide
        R(x, y + 2 * u + 1, 5 * u, 2 * u, c0); R(x + u, y + 4 * u + 1, 3 * u, len * u, c0); R(x + 3 * u, y + 4 * u + 1, u, len * u, c1); R(x + u, y + (4 + len) * u + 1, 3 * u, 1, c1);
        if (i === 1) { R(x - u, y + 4 * u + 1, u, (len - 2) * u, c1); R(x + 4 * u, y + 4 * u + 1, u, (len - 2) * u, c1); } } }   // a capa é mais larga
    // baú de acessórios (com um chapéu saindo)
    { const bw = Math.max(15, Math.round(sw * .13)), bh = Math.round(bw * .56), bx = Math.round(x0 + sw * .07), by = chao - bh + 1;
      R(bx, by, bw, bh, "#7a4a22"); R(bx, by, bw, 1, "#5b3a1f"); R(bx, by + bh - 1, bw, 1, "#3d2613"); R(bx, by, 1, bh, "#5b3a1f"); R(bx + bw - 1, by, 1, bh, "#3d2613");
      R(bx - 1, by - 4, bw + 2, 4, "#8f5a2b"); R(bx - 1, by - 4, bw + 2, 1, "#a8763a"); R(bx + 2, by - 4, 2, bh + 4, "#c9a23a"); R(bx + bw - 4, by - 4, 2, bh + 4, "#c9a23a");
      R(bx + (bw >> 1) - 1, by, 3, 3, "#ffd257"); R(bx + (bw >> 1), by + 1, 1, 1, "#5b3a1f");
      R(bx + 4, by - 7, 6, 3, "#221d26"); R(bx + 3, by - 5, 8, 1, "#221d26"); R(bx + 4, by - 5, 6, 1, "#e0332a"); }
    // espelho de corpo inteiro com moldura rústica
    { const x = G.ex / PX, y = G.ey / PX, ew = G.ew / PX, eh = G.eh / PX;
      R(x - 2, y - 2, ew + 4, eh + 4, "#8a5a2b"); R(x - 2, y - 2, ew + 4, 1, "#a8763a"); R(x - 2, y - 2, 1, eh + 4, "#a8763a"); R(x + ew + 1, y - 2, 1, eh + 4, "#5b3a1f"); R(x - 2, y + eh + 1, ew + 4, 1, "#5b3a1f");
      R(x + (ew >> 1) - 2, y - 4, 5, 2, "#8a5a2b"); R(x + (ew >> 1) - 1, y - 5, 3, 1, "#a8763a");
      [[x - 2, y + 4], [x + ew + 1, y + eh - 6], [x - 2, y + eh - 9], [x + ew + 1, y + 7]].forEach(([a, b]) => R(a, b, 1, 2, "#3d2613"));   // nós da madeira
      R(x, y, ew, eh, "#86bdd4"); R(x, y + Math.round(eh * .55), ew, eh - Math.round(eh * .55), "#74aac4");
      for (let k = 0; k < 6; k++) R(x + 2 + k, y + 8 - k, 1, 1, "#d8f1fa"); for (let k = 0; k < 3; k++) R(x + 5 + k, y + 10 - k, 1, 1, "#bfe4f1");
      R(x - 3, y + eh + 2, 3, 2, "#5b3a1f"); R(x + ew, y + eh + 2, 3, 2, "#5b3a1f"); }
    // lanterna pendurada (a luz quente vem por cima, em CSS)
    { const lx = Math.round(x0 + sw * .62);
      R(lx, 4, 1, 7, "#1a1210"); R(lx - 1, 11, 3, 1, "#1a1210"); R(lx - 3, 12, 7, 1, "#3a2a1a"); R(lx - 3, 13, 7, 7, "#3a2a1a"); R(lx - 2, 13, 5, 6, "#ffb93b"); R(lx - 1, 14, 3, 4, "#ffd257"); R(lx, 15, 1, 2, "#fff3bf");
      R(lx, 13, 1, 6, "#3a2a1a33"); R(lx - 2, 20, 5, 1, "#3a2a1a"); R(lx - 1, 21, 3, 1, "#1a1210");
      luz.style.left = (lx * PX + 1) + "px"; luz.style.top = (16 * PX) + "px"; }
    arruma();
  }
  // bicho largo (os de resolução dobrada): a prévia é redesenhada num tamanho inteiro que caiba na sala, pra não cobrir o espelho
  function cabe() { try { const k = prev.width / 52; if (Math.abs(prev.height / 50 - k) > .01) return; const kMax = Math.max(2, Math.floor(sala.clientWidth * .36 / 52)), k2 = Math.min(kMax, Math.max(2, Math.round(k)));
    if (k2 !== k) { const src = V6.bicho(undefined, k2 * 2); prev.width = src.width; prev.height = src.height; prev.getContext("2d").drawImage(src, 0, 0); } } catch (e) {} }
  // posiciona bicho, naja e reflexo em cima do desenho
  function arruma() {
    if (!G) return; const pe = G.H - G.chao - Math.round((G.H - G.chao) * .5);
    prev.style.bottom = pe + "px"; fant.style.bottom = pe + "px"; prevN.style.bottom = (pe - 4) + "px";
    esp.width = prev.width; esp.height = prev.height;
    const x = esp.getContext("2d"); x.clearRect(0, 0, esp.width, esp.height); x.save(); x.translate(esp.width, 0); x.scale(-1, 1); try { x.drawImage(prev, 0, 0); } catch (e) {} x.restore();
    esp.style.width = G.rw + "px"; esp.style.height = G.rh + "px"; esp.style.left = (G.ex - G.x0 + (G.ew - G.rw) / 2) + "px"; esp.style.top = (G.ey + G.eh - G.rh - 2) + "px";
  }

  /* troca de roupa: nuvem de poeira e estrelinhas cobre o bicho por 280 ms; ele reaparece vestido, dá um pulinho e um giro */
  let tempos = [], quadro = 0;
  function limpa() { tempos.forEach(clearTimeout); tempos = []; cancelAnimationFrame(quadro); fant.style.display = "none"; puff.style.display = "none";
    prev.style.visibility = ""; prevN.style.visibility = ""; prev.classList.remove("v8pulo"); prevN.classList.remove("v8pulo"); }
  function nuvem(alvo) {
    const q = 4, a = alvo.getBoundingClientRect(), s = sala.getBoundingClientRect(), W = Math.ceil((a.width + 90) / q), H = Math.ceil((a.height + 70) / q);
    puff.width = W; puff.height = H; puff.style.width = W * q + "px"; puff.style.height = H * q + "px"; puff.style.left = (a.left - s.left - 45) + "px"; puff.style.top = (a.top - s.top - 40) + "px"; puff.style.display = "";
    const g = puff.getContext("2d"), r = sorte(1 + (performance.now() | 0)), cx = W / 2, cy = H / 2 + 2;
    const bolas = Array.from({ length: 16 }, (_, i) => { const ang = i / 16 * 6.283 + r(), d = (i < 5 ? .12 : .34 + r() * .2); return { x: cx + Math.cos(ang) * W * d * .8, y: cy + Math.sin(ang) * H * d * .8, r: (i < 5 ? .3 : .19 + r() * .08) * Math.min(W, H), c: ["#fff3d6", "#e9d9b8", "#cdb58a"][i % 3] }; });
    const estrelas = Array.from({ length: 9 }, () => { const ang = r() * 6.283; return { ang, v: .5 + r() * .5, c: r() < .6 ? "#ffd257" : "#fff3d6" }; });
    const t0 = performance.now();
    (function pinta() {
      const t = performance.now() - t0; g.clearRect(0, 0, W, H);
      const k = t < 70 ? t / 70 : t < 280 ? 1 : Math.max(0, 1 - (t - 280) / 170);          // cresce em 70 ms, cobre até 280 ms, some até 450 ms
      if (k > 0) bolas.forEach((b, i) => { const rr = b.r * (t < 280 ? k : .55 + k * .45), dx = t < 280 ? 0 : (b.x - cx) * (1 - k) * .5, dy = t < 280 ? 0 : (b.y - cy) * (1 - k) * .5 - (1 - k) * 3;
        g.globalAlpha = t < 280 ? 1 : k; g.fillStyle = b.c;
        for (let y = -Math.ceil(rr); y <= rr; y++) { const hw = Math.floor(Math.sqrt(Math.max(0, rr * rr - y * y))); if (hw > 0) g.fillRect(Math.round(b.x + dx - hw), Math.round(b.y + dy + y), hw * 2, 1); } });
      g.globalAlpha = 1;
      if (t > 180) { const e = Math.min(1, (t - 180) / 380); estrelas.forEach(s => { const d = e * s.v * Math.min(W, H) * .62, x = Math.round(cx + Math.cos(s.ang) * d), y = Math.round(cy + Math.sin(s.ang) * d - e * 4);
        g.globalAlpha = 1 - e * e; g.fillStyle = s.c; g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); }); g.globalAlpha = 1; }
      if (t < 580) quadro = requestAnimationFrame(pinta); else puff.style.display = "none";
    })();
  }
  function troca(alvo, velho) {
    limpa(); arruma();
    if (calmo() || loja.classList.contains("hide")) return;
    if (alvo === prev && velho) { fant.width = velho.width; fant.height = velho.height; fant.getContext("2d").drawImage(velho, 0, 0); fant.style.display = ""; prev.style.visibility = "hidden"; }
    nuvem(alvo);
    for (let i = 0; i < 5; i++) tempos.push(setTimeout(() => som("chocalho"), i * 28));        // zíper
    tempos.push(setTimeout(() => som("cava"), 40));                                            // tecido
    tempos.push(setTimeout(() => { fant.style.display = "none"; prev.style.visibility = ""; }, 120));   // a troca acontece escondida atrás da nuvem
    tempos.push(setTimeout(() => { alvo.classList.add("v8pulo"); som("veio", 3); }, 280));
    tempos.push(setTimeout(() => som("veio", 6), 370));                                        // sininho de "ficou pronto"
    tempos.push(setTimeout(() => alvo.classList.remove("v8pulo"), 280 + 700));
  }
  const copia = c => { const k = document.createElement("canvas"); k.width = c.width; k.height = c.height; try { k.getContext("2d").drawImage(c, 0, 0); } catch (e) {} return k; };
  const clica0 = V6.clicaItem;
  V6.clicaItem = function (id) {
    const antes = JSON.stringify(V6.S.uso), velho = copia(prev), on = el("v6abas").querySelector(".on"), abaNaja = !!on && /^naja/.test(V6.GRUPOS[+on.dataset.aba][0]);
    clica0(id);
    const largura = prev.width; cabe(); if (prev.width !== largura || JSON.stringify(V6.S.uso) !== antes) cena();          // bicho de outro tamanho: o espelho acompanha
    if (JSON.stringify(V6.S.uso) !== antes) troca(abaNaja ? prevN : prev, velho); else arruma();      // sem moedas (ou já vestido): nada de nuvem
  };

  /* entrar e sair: a câmera mergulha na terra, a sala aparece; "← VOLTAR À SUPERFÍCIE" devolve a tela de antes */
  let indo = false;
  const abre0 = V6.abreLoja;
  V6.abreLoja = function (qual) {
    if (!loja.classList.contains("hide")) { abre0(qual); cena(); return; }                 // já está aberto (troca de aba, idioma)
    if (indo) return;
    const entra = () => { indo = false; loja.classList.remove("v8sai"); abre0(qual); document.body.classList.add("v8vest"); document.body.classList.remove("v8indo"); cena(); requestAnimationFrame(cena); try { bVolta.focus({ preventScroll: true }); } catch (e) {} };
    try { menu(false); } catch (e) {}
    if (calmo()) return entra();
    indo = true; document.body.classList.add("v8indo"); som("cava"); setTimeout(() => som("cava"), 110); setTimeout(() => som("cava"), 230); setTimeout(() => som("camada"), 330);
    setTimeout(entra, 400);
  };
  function fecha() {
    if (loja.classList.contains("hide")) return; limpa();
    if (calmo()) { show("v6loja", false); return; }
    loja.classList.add("v8sai"); som("cava"); setTimeout(() => { loja.classList.remove("v8sai"); show("v6loja", false); }, 210);
  }
  bVolta.onclick = fecha; el("v6lojaX").onclick = fecha;
  addEventListener("keydown", e => { if (e.key === "Escape" && !loja.classList.contains("hide")) { e.stopPropagation(); fecha(); } }, true);
  if (window.MutationObserver) new MutationObserver(() => { if (loja.classList.contains("hide")) { limpa(); document.body.classList.remove("v8vest", "v8indo"); indo = false; } }).observe(loja, { attributes: true, attributeFilter: ["class"] });
  addEventListener("resize", () => { if (!loja.classList.contains("hide")) { try { V6.previa(); } catch (e) {} cena(); } });

  /* ---------- encaixe ---------- */
  const traduz0 = traduz;
  traduz = function () { traduz0(); try { rotulos(); } catch (e) {} };
  try { traduz(); } catch (e) { rotulos(); }
  // régua nova: dá pra conferir no console -> V8.raridade("pt", "vida")
  function raridade(lang, w) { try { const j = palavras(lang).indexOf(w), T = typeof PALT !== "undefined" && PALT[lang]; if (j >= 0 && T) return +T[j]; const k = normKey(w); return bloomTem(RARAS[lang], k) ? tierRara8(lang, k) : -1; } catch (e) { return -2; } }
  return { cena, fecha, raridade, DOCA, icone };
})();
