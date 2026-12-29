/* ================= 27/12: CORRIDA AO NÚCLEO — os outros cavando NA TELA PRINCIPAL (pedido do Mateus) =================
   "No modo multiplayer, ao invés de deixar os bonecos lá do lado esquerdo com uma janela menor, deixar na tela principal mesmo."
   Antes, na Corrida ao Núcleo (sala), os outros apareciam só na pista, uma janela pequena à esquerda (embaixo, no celular).
   Agora cada um cava o seu próprio túnel AO LADO do seu, na tela grande, com o bicho e a roupa dele e o nome em cima:
     - quem está na mesma altura aparece do seu lado; quem está mais fundo ou mais raso aparece como uma etiqueta na beira da tela
       ("▼ Beto 2.400 m" embaixo, "▲ Ana 900 m" em cima), na raia dele;
     - a profundidade de cada um é a mesma conta de sempre (metros de cada raridade, TIERS[..].m), animada quando a resposta chega;
     - com sala cheia os bichos encolhem; se nem assim couber (celular com muita gente), aparecem os mais próximos de você.
   A janela da pista some e fica só a linha de cima dela ("você 2º de 4 · faltam 3.100 m pro núcleo"), que continua avisando quem passou quem.
   Nada muda no banco nem nas regras: os dados são os que a pista já recebia (LADO._L.outros).
   Pra voltar à pista pequena: LADO_NA_TELA = false. */
const LADO_NA_TELA = true;
(() => {
  if (!LADO_NA_TELA || !window.LADO || !LADO._L || typeof draw !== "function") return;
  const L = LADO._L, A = new Map(), SPR = new Map();
  const st = document.createElement("style");
  st.textContent = "body.ladoTela #ladoC{display:none}body.ladoTela #ladoPista{height:auto!important;width:auto!important;min-width:0;max-width:min(92vw,520px);padding:3px 8px;left:50%!important;right:auto!important;transform:translateX(-50%);top:auto!important;bottom:calc(86px + env(safe-area-inset-bottom,0px))!important}" +
    "body.ladoTela #ladoTopo{font-size:11px}@media (max-width:699px){body.ladoTela #ladoPista{bottom:calc(96px + env(safe-area-inset-bottom,0px))!important}}";
  document.head.appendChild(st);
  const fundo = r => { let m = 0; for (const c of String(r || "")) if (c !== "x" && TIERS[+c]) m += TIERS[+c].m; return m; };
  const calmo = () => { try { return V6.calmo(); } catch (e) { return false; } };
  function sprite(id, ap, s, pose) { const k = id + "|" + s + "|" + (pose || "") + "|" + JSON.stringify(ap || 0); let c = SPR.get(k);
    if (c === undefined) { c = null; try { c = V6.bicho(pose, s, ap || masmVisual(id)); } catch (e) { try { c = V6.bicho(pose, s); } catch (e2) {} } SPR.set(k, c); if (SPR.size > 300) SPR.clear(); } return c; }
  const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  function pinta() {
    const sala = !!L.sala && document.body.classList.contains("lado"); document.body.classList.toggle("ladoTela", sala); if (!sala) { if (A.size) A.clear(); return; }
    const ids = Object.keys(L.outros || {}); if (!ids.length) return;
    const agora = performance.now(), eu = Math.max(0, moleD), camY = Math.round((camD + SURF) * MPX), estreito = W < 700, margem = estreito ? 22 : 58;
    // a profundidade animada de cada um
    ids.forEach((id, n) => { const o = L.outros[id], alvo = fundo(o.r); let a = A.get(id); if (!a) { a = { d:alvo, de:alvo, para:alvo, t0:0, n }; A.set(id, a); }
      if (alvo !== a.para) { a.de = a.d; a.para = alvo; a.t0 = agora; a.dur = calmo() ? 1 : Math.min(2200, 700 + Math.abs(alvo - a.de) * .5); }
      if (a.t0) { const p = Math.min(1, (agora - a.t0) / a.dur), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; a.d = a.de + (a.para - a.de) * e; a.mexe = p < 1; if (p >= 1) a.t0 = 0; } else a.mexe = false; });
    for (const id of [...A.keys()]) if (!L.outros[id]) A.delete(id);
    // raias: metade de cada lado do meu túnel; o tamanho do bicho depende de quantos são
    const meia = W / 2 - margem - 8 * SPX, porLado0 = Math.ceil(ids.length / 2), sMax = SPX, sMin = 2;
    let s = Math.max(sMin, Math.min(sMax, Math.floor(meia / Math.max(1, porLado0) / 18))), larg = 18 * s, porLado = Math.max(1, Math.floor(meia / larg));
    const mostra = ids.slice().sort((x, y) => Math.abs(A.get(x).d - eu) - Math.abs(A.get(y).d - eu)).slice(0, porLado * 2).sort((x, y) => A.get(x).n - A.get(y).n);
    const base = 8 * SPX + larg * .62, qp = (() => { try { const e = $("qp"); return e && !e.classList.contains("hide") ? e.getBoundingClientRect() : null; } catch (x) { return null; } })(),
      bar = (() => { try { const e = $("bar"); return e && !e.classList.contains("hide") ? e.getBoundingClientRect() : null; } catch (x) { return null; } })();
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.textAlign = "center";
    mostra.forEach((id, i) => { const o = L.outros[id], a = A.get(id), lado = i % 2 ? 1 : -1, k = Math.floor(i / 2), x = Math.round(W / 2 + lado * (base + k * larg)), pe = wyOf(a.d) - camY, topoT = wyOf(0) - camY, tw = 12 * s;
      // o túnel dele: da superfície até onde ele está (só a parte que aparece)
      const y0 = Math.max(-PX, topoT), y1 = Math.min(H + PX, pe); if (y1 > y0) { ctx.fillStyle = "rgba(10,7,4,.8)"; const passo = PX * 2;
        for (let y = Math.floor(y0 / passo) * passo; y < y1; y += passo) { const wy = Math.round((y + camY) / passo), j = Math.round((hash(a.n + 1, wy) - .5) * 2) * (PX / 2); ctx.fillRect(Math.round(x - tw / 2 + j), y, tw, Math.min(passo, y1 - y)); } }
      const sp = sprite(id, o.ap, s, a.mexe && Math.floor(agora / 90) % 2 ? "dig" : undefined), h = sp ? sp.height : 28 * s, nome = String(o.n || "?").slice(0, 12), fz = estreito ? 9 : 11;
      ctx.font = `${fz}px Silkscreen, monospace`;
      const etiqueta = (y, txt, cor) => { const w = ctx.measureText(txt).width + 8; ctx.fillStyle = "rgba(20,14,10,.86)"; ctx.fillRect(Math.round(x - w / 2), Math.round(y - fz / 2 - 3), Math.round(w), fz + 6); ctx.fillStyle = cor; ctx.textBaseline = "middle"; ctx.fillText(txt, x, Math.round(y)); };
      const dentroQ = qp && x > qp.left - 20 && x < qp.right + 20, dentroB = bar && x > bar.left - 20 && x < bar.right + 20, teto = (dentroQ ? qp.bottom : estreito ? 96 : 64) + 12, piso = (dentroB ? bar.top : H) - 14;
      if (pe - h > piso) etiqueta(piso, `▼ ${nome} ${fmtL(a.d)} m`, "#ffd257");                         // está mais fundo que a tela
      else if (pe < teto + 6) etiqueta(teto, `▲ ${nome} ${fmtL(a.d)} m`, "#9fd0ff");                    // ficou pra cima
      else { if (sp) ctx.drawImage(sp, Math.round(x - sp.width / 2), Math.round(pe - h)); etiqueta(pe - h - fz, nome + (o.f ? " ✓" : ""), a.d > eu ? "#ffd257" : "#f5e9d6"); } });
    ctx.restore();
  }
  try { const dr = draw; draw = function () { dr(); try { pinta(); } catch (e) { if (!pinta.avisou) { pinta.avisou = 1; console.error("[lado-tela]", e); } } }; } catch (e) { console.error("[lado-tela]", e); }
})();
