/* ================= TELA FINAL DAS SALAS: CARTAZ EM PNG E XP (29/12/2026, pedido do Mateus) =================
   Duas coisas na tela final de qualquer partida de sala. Nenhuma escreve no banco.
   1. CARTAZ: botão "📸 CARTAZ" que monta uma imagem (1080×1350) com o pódio, os bichos de cada um vestidos, a colocação e a data.
      No celular abre o "compartilhar" do aparelho; se não der (ou no PC), baixa o PNG. O Ragnarok já tinha o cartaz dele e continua com ele.
      Pra desligar: CARTAZ_GERAL = false.
   2. XP e NÍVEL, só neste aparelho (localStorage "tpXP"): cada partida de sala que termina dá 10 de XP, e vencer dá mais 15.
      Aparece uma linha na tela final ("+25 XP · NÍVEL 3") com a barra do nível, e um aviso quando sobe de nível.
      Não dá moedas, não libera item e ninguém mais vê: é só a sua contagem. Pra desligar: XP_LIGADO = false.
   Quem venceu vem do js/placar-noite.js (PLACAR_NOITE_API.vencedores); sem ele, o XP dá só os 10 da partida.
   Visual: css/fim-extras.css. */
var CARTAZ_GERAL = true, XP_LIGADO = true;
var FIM_EXTRAS = (() => {
  "use strict";
  if (typeof STR === "undefined" || typeof oFimTela !== "function") return null;
  Object.assign(STR.pt, { feCartaz:"📸 CARTAZ", feXp:"+{x} XP · NÍVEL {n}", feSubiu:"⭐ NÍVEL {n}!", feVenc:"VENCEU", feEmp:"EMPATE", feData:"{d} · toupix", feLugar:"{n}º", feFalta:"faltam {x} XP pro nível {n}" });
  Object.assign(STR.en, { feCartaz:"📸 POSTER", feXp:"+{x} XP · LEVEL {n}", feSubiu:"⭐ LEVEL {n}!", feVenc:"WINNER", feEmp:"DRAW", feData:"{d} · toupix", feLugar:"#{n}", feFalta:"{x} XP to level {n}" });
  const el = id => document.getElementById(id);

  /* ---------- XP: só neste aparelho ---------- */
  const XP_PARTIDA = 10, XP_VITORIA = 15, K = "tpXP";
  const le = () => { try { const o = JSON.parse(localStorage.getItem(K) || "{}"), x = Math.floor(+o.xp); return { xp:x === x && x > 0 ? Math.min(x, 9e6) : 0, k:typeof o.k === "string" ? o.k : "" }; } catch (e) { return { xp:0, k:"" }; } };
  const grava = o => { try { localStorage.setItem(K, JSON.stringify(o)); } catch (e) {} };
  /* nível n começa em 50·(n-1)·n XP: 0, 100, 300, 600, 1000… (cada nível pede 100 a mais que o anterior) */
  const nivelDe = xp => { let n = 1; while (50 * n * (n + 1) <= xp && n < 99) n++; return n; }, pisoDe = n => 50 * (n - 1) * n;
  const chaveDe = g => g.gid ? "g" + g.gid : [g.modo, g.t0 || "", g.round || "", g.vence || "", (g.order || []).join(",")].join("|").slice(0, 200);
  let ultimo = null;   // o que esta partida rendeu (pra redesenhar a mesma linha se a tela final for pintada de novo)
  let marcada = true;   // tem uma partida marcada como "já rendeu XP"? (ao sair da tela final a marca sai: a próxima rende de novo, mesmo que termine igualzinha)
  function desmarca() { if (!marcada) return; marcada = false; const S = le(); if (S.k) { S.k = ""; grava(S); } }
  function ganhaXp(r) { const g = r.game; if (!g || !Array.isArray(g.order) || !g.order.includes(ON.uid) || ON.solo) return null;
    const k = chaveDe(g), S = le(); if (S.k === k) return ultimo && ultimo.k === k ? ultimo : null;
    let venci = false; try { venci = !!window.PLACAR_NOITE_API && PLACAR_NOITE_API.vencedores(r).includes(ON.uid); } catch (e) {}
    const x = XP_PARTIDA + (venci ? XP_VITORIA : 0), antes = nivelDe(S.xp); S.xp += x; S.k = k; grava(S); marcada = true; const depois = nivelDe(S.xp);
    ultimo = { k, x, nivel:depois, subiu:depois > antes, xp:S.xp };
    if (ultimo.subiu) { try { V6.toast(tr("feSubiu", { n:depois })); } catch (e) {} try { SOM.pousa(5); } catch (e) {} }
    return ultimo; }
  function pintaXp(r) { let c = el("feXp"); const g = r && r.game; if (!XP_LIGADO || !g || g.phase !== "fim") { if (c) c.remove(); return; }
    const u = ganhaXp(r); if (!u) { if (c) c.remove(); return; }
    if (!c) { c = document.createElement("div"); c.id = "feXp"; c.innerHTML = "<b></b><i><u></u></i><small></small>"; }
    const ancora = el("pnFim") || el("oFimList"); if (ancora && c.previousElementSibling !== ancora) ancora.insertAdjacentElement("afterend", c);
    const piso = pisoDe(u.nivel), teto = pisoDe(u.nivel + 1); c.querySelector("b").textContent = tr("feXp", { x:u.x, n:u.nivel }); c.querySelector("u").style.width = Math.max(2, Math.min(100, Math.round((u.xp - piso) / (teto - piso) * 100))) + "%"; c.querySelector("small").textContent = tr("feFalta", { x:teto - u.xp, n:u.nivel + 1 }); }

  /* ---------- CARTAZ ---------- */
  const semEmoji = s => String(s || "").replace(/^[^\p{L}\p{N}]+/u, "").trim();
  function nomeDoModo(g) { const m = (g.cfg && g.cfg.modo) || g.modo; try { const n = STR[CFG.lang]["m_" + m] || STR.pt["m_" + m]; if (n) return semEmoji(n).toUpperCase(); } catch (e) {} return String(m || "").toUpperCase(); }   // o nome do modo como aparece na sala ("m_" + id, do js/idioma.js e dos modos novos)
  /* a colocação: o que a tela final acabou de escrever (nome e pontos), casado com o jogador pela ordem das contas do placar */
  function colocacao(r) { const g = r.game, pl = r.players || {}, itens = [...document.querySelectorAll("#oFimList li")].map(li => ({ nome:(li.querySelector("span") || {}).textContent || "", txt:(li.querySelector("em") || {}).textContent || "" }));
    const eu = " · " + tr("you"), limpaNome = s => s.endsWith(eu) ? s.slice(0, -eu.length) : s, usados = new Set();
    return itens.map(it => { const nome = limpaNome(it.nome), u = (g.order || []).find(x => !usados.has(x) && ((pl[x] || {}).name || "?") === nome) || null; if (u) usados.add(u); return { u, nome, txt:it.txt }; }); }
  /* o bicho de cada um: o meu é o que eu estou vestindo; o dos outros é a aparência que eles mandaram pra sala (live/ID/c.ap, nos modos que mandam)
     ou, sem ela, o bicho sorteado pelo código do jogador, o mesmo que aparece no cartão da sala */
  function bichoDe(r, u, k) { try { if (u && u === ON.uid) return V6.bicho(undefined, k); const ap = u ? ((((r.live || {})[u] || {}).c) || {}).ap : null; if (u) return V6.bicho(undefined, k, ap && typeof ap === "object" && ap.bicho ? ap : masmVisual(u)); } catch (e) {}
    try { return V6.bicho(undefined, k, { bicho:"toupeira", chapeu:"capacete", rosto:"semRosto" }); } catch (e) { return null; } }
  function cartaz(r) { const g = r.game, W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"); x.imageSmoothingEnabled = false;
    const L = colocacao(r), titulo = (el("oFimT") || {}).textContent || "", P = 6, fonte = (px, peso) => `${peso || 400} ${px}px Silkscreen, "Courier New", monospace`, fonteUi = px => `600 ${px}px "Pixelify Sans", "Courier New", monospace`;
    const R = (a, b, w, h, cor) => { x.fillStyle = cor; x.fillRect(Math.round(a), Math.round(b), Math.round(w), Math.round(h)); };
    const texto = (s, a, b, f, cor, al, max) => { x.font = f; x.textAlign = al || "center"; x.textBaseline = "alphabetic"; s = String(s); if (max) { while (s.length > 3 && x.measureText(s).width > max) s = s.slice(0, -2); if (x.measureText(s).width > max) s = s.slice(0, 3); } x.fillStyle = "#0a0612"; x.fillText(s, a + 3, b + 4); x.fillStyle = cor; x.fillText(s, a, b); };
    /* céu em faixas, estrelas e chão */
    ["#0b0a1c", "#12102a", "#1a1638", "#241c46", "#30224f"].forEach((cor, i) => R(0, i * 150, W, 150, cor)); R(0, 750, W, 600, "#1c1410");
    for (let i = 0; i < 90; i++) { const sx = (i * 197 + 61) % W, sy = (i * 113 + 29) % 700, s = i % 7 === 0 ? P : P / 2; R(sx - sx % (P / 2), sy - sy % (P / 2), s, s, i % 5 === 0 ? "#ffd257" : "#cfd6ff"); }
    for (let i = 0; i < W; i += P * 4) R(i, 750 + ((i / (P * 4)) % 3) * P, P * 4, P * 2, "#3a2a1e");   // borda do chão
    R(0, 0, W, P * 2, "#f2a93b"); R(0, H - P * 2, W, P * 2, "#f2a93b"); R(0, 0, P * 2, H, "#f2a93b"); R(W - P * 2, 0, P * 2, H, "#f2a93b");
    texto("TOUPIX", W / 2, 130, fonte(96, 700), "#ffd257"); texto(nomeDoModo(g), W / 2, 196, fonte(40), "#f5e9d6", "center", W - 120);
    texto(titulo.toUpperCase(), W / 2, 280, fonte(44, 700), "#ffb86b", "center", W - 100);
    /* pódio: 1º no meio (mais alto), 2º à esquerda, 3º à direita */
    const lugares = [{ i:0, cx:W / 2, alt:230, k:16 }, { i:1, cx:W / 2 - 300, alt:160, k:12 }, { i:2, cx:W / 2 + 300, alt:110, k:12 }], base = L.length > 3 ? 990 : 1080;   // com até 3 pessoas o pódio desce e ocupa o cartaz inteiro
    lugares.forEach(q => { const j = L[q.i]; if (!j) return; const larg = 250, topo = base - q.alt; R(q.cx - larg / 2, topo, larg, q.alt, q.i === 0 ? "#c98f1c" : q.i === 1 ? "#8d97a8" : "#9a5a2e"); R(q.cx - larg / 2, topo, larg, P * 2, q.i === 0 ? "#ffd257" : q.i === 1 ? "#cfd6e2" : "#d08a4e"); R(q.cx - larg / 2, base - P * 2, larg, P * 2, "#0006");
      texto(tr("feLugar", { n:q.i + 1 }), q.cx, topo + Math.min(q.alt - 22, 84), fonte(q.i === 0 ? 72 : 56, 700), "#1a120c");
      const b = bichoDe(r, j.u, 2); if (b) { const w = b.width * q.k / 2, h = b.height * q.k / 2; x.drawImage(b, Math.round(q.cx - w / 2), Math.round(topo - h + P), Math.round(w), Math.round(h)); }
      texto(j.nome, q.cx, base + 58, fonteUi(q.i === 0 ? 46 : 38), q.i === 0 ? "#ffd257" : "#f5e9d6", "center", 270); if (j.txt) texto(j.txt, q.cx, base + 104, fonteUi(30), "#cdb89c", "center", 270); });
    /* do 4º em diante, em lista */
    L.slice(3, 9).forEach((j, n) => { const col = n % 2, lin = Math.floor(n / 2), a = 110 + col * 450, b = 1160 + lin * 46; texto((n + 4) + "º  " + j.nome, a, b, fonteUi(30), "#cdb89c", "left", 300); if (j.txt) texto(j.txt, a + 410, b, fonteUi(26), "#a8927a", "right", 150); });
    const d = new Date(), dd = String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0") + "/" + d.getFullYear(); texto(tr("feData", { d:dd }), W / 2, H - 40, fonte(24), "#a8927a");
    return c; }
  function baixa(r) { const c = cartaz(r); c.toBlob(async b => { if (!b) return;
      try { const f = new File([b], "toupix-cartaz.png", { type:"image/png" }); if (innerWidth < 700 && navigator.canShare && navigator.canShare({ files:[f] })) { await navigator.share({ files:[f], title:"Toupix" }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
      const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "toupix-cartaz.png"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); }, "image/png"); return c; }
  function pintaBotao(r) { let b = el("feCartazB"); const g = r && r.game, vale = CARTAZ_GERAL && g && g.phase === "fim" && !ON.solo && !el("rgCartazB") && document.querySelectorAll("#oFimList li").length > 0;
    if (!vale) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement("button"); b.type = "button"; b.id = "feCartazB"; b.className = "btn"; b.onclick = () => { try { SOM.clique(); } catch (e) {} try { baixa(ON.room); } catch (e) { console.error("[cartaz]", e); } }; }
    if (b.textContent !== tr("feCartaz")) b.textContent = tr("feCartaz"); const t = el("oFimT"); if (t && b.previousElementSibling !== t) t.insertAdjacentElement("afterend", b); }

  const fim0 = oFimTela; oFimTela = function(r) { const ret = fim0.apply(this, arguments); try { pintaBotao(r); pintaXp(r); } catch (e) { console.error("[fim-extras]", e); } return ret; };
  if (typeof oDesenha === "function") { const des0 = oDesenha; oDesenha = function(r) { const ret = des0.apply(this, arguments); try { if (!(r && r.game && r.game.phase === "fim")) { ["feCartazB", "feXp"].forEach(id => { const e = el(id); if (e) e.remove(); }); desmarca(); } } catch (e) {} return ret; }; }
  return { cartaz, baixa, colocacao, nomeDoModo, nivelDe, pisoDe, le };
})();
