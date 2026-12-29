/* ================= CHEFÕES DA MASMORRA COMO BICHO JOGÁVEL (28/12/2026, pedido do Mateus) =================
   Cada chefão que existe no masmorra-chefe.js vira um bicho do guarda-roupa, bem mais caro (preços em js/gr-catalogo.js).
   NÃO redesenhei ninguém: o bicho é o PRÓPRIO desenho do chefão (MASM_CHEFE.retrato), encolhido pra folha de um bicho (52 x 50 pontos)
   e repintado só com as cores que o desenho original já usa, pra continuar pixel e não virar borrão. Chefão novo que você puser na
   LISTA/NOVOS aparece aqui sozinho (precisa ter o texto mChefe_<id>), com o preço padrão do catálogo.

   Como ele entra no jogo: é um bicho como os outros (BICHO, FINO, MERG, GRUPOS), com id "chefao_<id do chefão>". O id nunca muda.
     - parado e piscando (fecha os olhos onde o desenho diz que eles estão); andando/cavando = um passinho (sobe 1 ponto);
     - de costas, mergulhando, ele usa o corpo "pesado" do jogo nas cores do chefão;
     - chapéu, roupa, rosto e costas NÃO aparecem nele (o chefão já tem o visual dele; no guarda-roupa novo aparece o aviso). O mascote aparece.
   Encolher um chefão custa de 10 a 200 milésimos (os deuses são os mais pesados). Por isso só é feito quando alguém precisa daquele chefão,
   uma vez, e o resultado fica guardado neste aparelho (localStorage "tpGrChefoes": só desenho encolhido, nada do save do jogo).
   Pra desligar: CHEFOES_LIGADO = false, ou GR_CATALOGO.chefoes.ligado = false. Quem já tinha comprado continua com o item no save. */
var CHEFOES_LIGADO = true;
var GR_CHEFOES = (() => {
  "use strict";
  const PRE = "chefao_", FW = 52, FH = 50, CONT = "#1a1412", GUARDA = "tpGrChefoes", API = { ids: [], pronto: id => !!mini[id], prepara: null, preco: null, base: null, derrotado: null, PRE, deus: null, erros: [] };
  const mini = {};   // id do chefão → { px: [cor ou null] x 2600, olhos: [[x, y, r]], pal: [[base, luz, sombra] x 3] }
  if (typeof GR_PORTA === "undefined" || typeof GR_CATALOGO === "undefined") return API;
  const CAT = GR_CATALOGO.chefoes || {};
  const versao = () => { try { const s = [...document.scripts].find(x => /masmorra-chefe\.js/.test(x.src)); return s ? (s.src.split("?")[1] || "v0") : "v0"; } catch (e) { return "v0"; } };
  let guardado = null;
  const leGuarda = () => { if (guardado) return guardado; try { const o = JSON.parse(localStorage.getItem(GUARDA) || "null"); guardado = o && o.v === versao() && o.m ? o : { v: versao(), m: {} }; } catch (e) { guardado = { v: versao(), m: {} }; } return guardado; };
  const gravaGuarda = () => { try { localStorage.setItem(GUARDA, JSON.stringify(guardado)); } catch (e) { try { localStorage.removeItem(GUARDA); } catch (e2) {} } };
  // o desenho encolhido vira texto curto: lista de cores + pares (quantos, qual cor) em letras
  const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  const empacota = m => { const cores = [], idx = m.px.map(c => { if (!c) return 0; let i = cores.indexOf(c); if (i < 0) { cores.push(c); i = cores.length - 1; } return i + 1; }); let t = "";
    for (let i = 0; i < idx.length;) { let n = 1; while (i + n < idx.length && idx[i + n] === idx[i] && n < 63) n++; t += B64[n] + B64[idx[i]]; i += n; }
    return { c: cores.map(x => x.slice(1)).join(""), t, o: m.olhos, p: m.pal }; };
  const desempacota = o => { try { const cores = (o.c.match(/.{6}/g) || []).map(x => "#" + x), px = []; for (let i = 0; i < o.t.length; i += 2) { const n = B64.indexOf(o.t[i]), k = B64.indexOf(o.t[i + 1]); for (let j = 0; j < n; j++) px.push(k ? cores[k - 1] : null); }
    return px.length === FW * FH ? { px, olhos: o.o || [], pal: o.p } : null; } catch (e) { return null; } };

  const hex = (r, g, b) => "#" + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  const tons = c => { const n = parseInt(c.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return [c, hex(r + (255 - r) * .28, g + (255 - g) * .28, b + (255 - b) * .28), hex(r * .66, g * .66, b * .66)]; };

  /* encolhe o retrato do chefão pra folha de um bicho. Devolve { px, olhos, pal } */
  function encolhe(id) {
    const r = MASM_CHEFE.retrato(id), c = r.c, b = r.b, W0 = c.width, H0 = c.height, D0 = c.getContext("2d").getImageData(0, 0, W0, H0).data;
    let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1; const conta = new Map();
    for (let y = 0; y < H0; y++) for (let x = 0; x < W0; x++) { const i = (y * W0 + x) * 4; if (D0[i + 3] > 200) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; const k = (D0[i] << 16) | (D0[i + 1] << 8) | D0[i + 2]; conta.set(k, (conta.get(k) || 0) + 1); } }
    if (x1 < 0) throw new Error("retrato vazio: " + id);
    // a paleta do próprio desenho: as cores mais usadas (junta as quase iguais), no máximo 40
    const paleta = []; [...conta.entries()].sort((p, q) => q[1] - p[1]).some(([k]) => { const r1 = k >> 16, g1 = (k >> 8) & 255, b1 = k & 255; if (!paleta.some(([r2, g2, b2]) => Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2) < 26)) paleta.push([r1, g1, b1]); return paleta.length >= 40; });
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1, e = Math.min(48 / bw, 45 / bh), w = Math.max(1, Math.round(bw * e)), h = Math.max(1, Math.round(bh * e)), ox = Math.round((FW - w) / 2), oy = FH - 2 - h;
    // média de área de verdade (cada ponto novo = média dos pontos do desenho que caem nele), sem depender do navegador
    const px = new Array(FW * FH).fill(null), cheio = new Uint8Array(FW * FH);
    for (let ty = 0; ty < h; ty++) for (let tx = 0; tx < w; tx++) { const sx0 = x0 + tx / e, sx1 = x0 + (tx + 1) / e, sy0 = y0 + ty / e, sy1 = y0 + (ty + 1) / e; let R = 0, G = 0, B = 0, A = 0, N = 0;
      for (let y = Math.floor(sy0); y < Math.min(H0, Math.ceil(sy1)); y++) for (let x = Math.floor(sx0); x < Math.min(W0, Math.ceil(sx1)); x++) { const i = (y * W0 + x) * 4, a = D0[i + 3] / 255; N++; A += a; R += D0[i] * a; G += D0[i + 1] * a; B += D0[i + 2] * a; }
      if (!N || A / N < .45) continue; R /= A; G /= A; B /= A;
      let melhor = 0, dist = 1e9; for (let k = 0; k < paleta.length; k++) { const p = paleta[k], d = (p[0] - R) * (p[0] - R) * .9 + (p[1] - G) * (p[1] - G) * 1.2 + (p[2] - B) * (p[2] - B) * .7; if (d < dist) { dist = d; melhor = k; } }
      const j = (oy + ty) * FW + ox + tx; px[j] = hex(...paleta[melhor]); cheio[j] = 1; }
    for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) { const j = y * FW + x; if (cheio[j]) continue; if ((x > 0 && cheio[j - 1]) || (x < FW - 1 && cheio[j + 1]) || (y > 0 && cheio[j - FW]) || (y < FH - 1 && cheio[j + FW])) px[j] = CONT; }   // contorno
    const olhos = (b.olhos || []).map(([x, y, rr]) => [Math.round(ox + (x + 1 - x0) * e), Math.round(oy + (y + 1 + (b.dy || 0) + 1 - y0) * e), 1]).filter(([x, y]) => x > 0 && y > 0 && x < FW && y < FH);
    // três cores do chefão pro corpo de costas: as três mais usadas que não são quase preto nem quase branco
    const usa = new Map(); px.forEach(k => { if (k && k !== CONT) usa.set(k, (usa.get(k) || 0) + 1); });
    const boas = [...usa.entries()].sort((p, q) => q[1] - p[1]).map(x => x[0]).filter(k => { const n = parseInt(k.slice(1), 16), s = (n >> 16) + ((n >> 8) & 255) + (n & 255); return s > 110 && s < 700; });
    const pal = [0, 1, 2].map(i => tons(boas[Math.min(i * 2, boas.length - 1)] || "#6b6570"));
    return { px, olhos, pal };
  }
  function prepara(id) {
    if (mini[id]) return mini[id];
    const g = leGuarda(); let m = g.m[id] ? desempacota(g.m[id]) : null;
    if (!m) { m = encolhe(id); try { g.m[id] = empacota(m); gravaGuarda(); } catch (e) {} }
    mini[id] = m; try { const P = GR_PORTA.pecas.PAL8; if (P) P[PRE + id] = m.pal; } catch (e) {}
    return m;
  }
  const ehDeus = id => { try { return (MASM_CHEFE.doAndar(1, id).lg || 0) >= 300; } catch (e) { return false; } };
  const base = id => (CAT.precos && CAT.precos[id]) || (ehDeus(id) ? CAT.deus : CAT.monstro) || 4000;
  const derrotado = id => { try { return typeof albumVezes === "function" ? albumVezes(id) > 0 : !!((V6.S.chefes || {})[id]); } catch (e) { return false; } };
  const preco = id => { const p = base(id), d = +CAT.descontoDerrotado || 0; return d > 0 && derrotado(id) ? Math.round(p * (1 - d) / 10) * 10 : p; };
  Object.assign(API, { prepara, preco, base, derrotado, deus: ehDeus });

  GR_PORTA.quando("chefões jogáveis", K => {
    if (!CHEFOES_LIGADO || CAT.ligado === false || !window.MASM_CHEFE || !K.FINO || !K.BICHO || !K.GRUPOS) return;
    const fora = CAT.fora || [], vistos = new Set(), ids = [];
    const poe = id => { if (!id || vistos.has(id) || fora.includes(id)) return; vistos.add(id); try { if (MASM_CHEFE.doAndar(1, id).id === id) ids.push(id); } catch (e) {} };
    try { if (typeof ALB_ORDEM !== "undefined") ALB_ORDEM.forEach(poe); } catch (e) {}                    // a ordem do álbum (deuses primeiro)
    (MASM_CHEFE.LISTA || []).concat(MASM_CHEFE.ESPECIAIS || []).forEach(b => poe(b.id));
    Object.keys(STR.pt).forEach(k => { if (k.indexOf("mChefe_") === 0) poe(k.slice(7)); });
    const lista = K.GRUPOS.find(g => g[0] === "bicho")[1], nome = (L, id) => { const t = String((STR[L] || {})["mChefe_" + id] || id).toLowerCase(); return t.replace(/(^|[\s-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()).replace(/ (De|Do|Da|E|And|Of)(?= )/g, m => m.toLowerCase()); };
    ids.forEach(id => { const item = PRE + id; if (item.length > 24) return;                               // a regra da sala só aceita 24 letras em cada peça do visual
      K.BICHO[item] = { fino: item, chefao: id };
      K.PAL8[item] = [tons("#6b6570"), tons("#8a8490"), tons("#3a363e")];                                  // até o desenho ser encolhido
      K.MERG[item] = { p: item, f: 0, m: 1, bw: 12.5, hr: 9, cauda: "", ore: "", est: "heavy" };
      K.FINO[item] = function (s, pose) {
        let m; try { m = prepara(id); } catch (e) { API.erros.push(id + ": " + e.message); return K.FINO.toupeira(s, pose); }
        const sobe = pose === "dig" ? 1 : 0, pisca = pose === "blink";
        const pinta = () => { s.p.fill(null); for (let j = sobe * FW; j < FW * FH; j++) if (m.px[j]) s.p[j - sobe * FW] = m.px[j];
          if (pisca) m.olhos.forEach(([x, y, r]) => { const yy = y - sobe; for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const j = (yy + dy) * FW + x + dx, cima = (yy - r - 1) * FW + x + dx; if (j >= 0 && j < FW * FH && s.p[j] && s.p[j] !== CONT) s.p[j] = dy === 0 ? CONT : (s.p[cima] && s.p[cima] !== CONT ? s.p[cima] : s.p[j]); } }); };
        pinta();
        let topo = 0; for (let j = 0; j < FW * FH; j++) if (m.px[j]) { topo = (j / FW) | 0; break; }
        const cx = m.olhos.length ? Math.round(m.olhos.reduce((n, o) => n + o[0], 0) / m.olhos.length) : 26;
        // os encaixes ficam no lugar certo (a luz da lanterna sai do alto da cabeça), mas o que o jogo desenhar por cima é apagado no "depois": o chefão não usa chapéu nem roupa
        return { frente: 1, semCapacete: true, semMochila: true, chefao: id, chapeu: [cx - 15, Math.max(0, topo - sobe)], olhos: m.olhos.length > 1 ? m.olhos.slice(0, 2).map(o => [o[0], o[1]]) : [[cx - 5, topo + 10], [cx + 4, topo + 10]], nariz: [cx, topo + 12], boca: [cx, topo + 14], pescoco: [topo + 16, cx - 9, cx + 9], peito: [cx, topo + 22], costas: [cx - 16, topo + 18],
          depois() { pinta(); } };
      };
      if (!lista.some(x => x[0] === item)) lista.push([item, preco(id)]);
      STR.pt.v6Itens[item] = nome("pt", id); STR.en.v6Itens[item] = nome("en", id);
    });
    API.ids = ids;
  });
  /* o desconto de quem venceu o chefão pode aparecer no meio da sessão (ganhou a luta agora): acerta o preço na lista antes de abrir a loja */
  API.acertaPrecos = () => { try { const lista = V6.GRUPOS.find(g => g[0] === "bicho")[1]; API.ids.forEach(id => { const it = lista.find(x => x[0] === PRE + id); if (it && !V6.S.itens[PRE + id]) it[1] = preco(id); }); } catch (e) {} };
  addEventListener("DOMContentLoaded", () => { try { API.acertaPrecos(); const abre = V6.abreLoja; V6.abreLoja = function () { API.acertaPrecos(); return abre.apply(this, arguments); }; } catch (e) {} });
  return API;
})();
