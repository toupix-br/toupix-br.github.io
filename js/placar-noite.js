/* ================= PLACAR DA NOITE (29/12/2026, pedido do Mateus) =================
   Enquanto a sala estiver aberta, conta quantas partidas cada um venceu e quem está em sequência ("🔥 3 seguidas").
   Aparece na sala (embaixo dos jogadores) e na tela final de cada partida. O líder tem um botão ZERAR.
   Onde fica guardado: em game/cfg/noite. É o único pedaço do game que sobrevive de uma partida pra outra (todo começo de partida
   e toda volta pra sala regravam o game inteiro com o cfg do líder, igual acontece com o cfg.max da sala). Só o líder escreve ali,
   então as regras do banco NÃO mudam.
   Como conta:
     - quem conta é o celular do líder, uma vez por partida, quando ela chega na tela final;
     - vence quem a tela final já diz que venceu: a naja (g.vence), mais pontos (Velocidade, Masmorra, Proibido, Explode, Sala de Aula),
       mais fundo (Corrida ao Núcleo) e, no Ragnarok, todo mundo do lado que venceu. Empate não conta pra ninguém;
     - partida de uma pessoa só não conta;
     - se o líder sai, o líder novo herda o placar que estava na sala (e o MÁX. da sala também).
   Não conta eliminações nem maior palavra: cada modo guarda isso de um jeito e não tem um lugar comum pra ler.
   Pra desligar: PLACAR_NOITE = false. Visual: css/placar-noite.css. */
var PLACAR_NOITE = true;
var PLACAR_NOITE_API = (() => {
  "use strict";
  if (!PLACAR_NOITE || typeof STR === "undefined" || typeof oFimTela !== "function" || typeof oCfg !== "function") return null;
  Object.assign(STR.pt, { pnTit:"PLACAR DA NOITE", pnPartidas:"{n} partidas", pnPartida:"1 partida", pnSeq:"🔥 {n} seguidas", pnZera:"ZERAR", pnV:"{n} vitórias", pnV1:"1 vitória" });
  Object.assign(STR.en, { pnTit:"TONIGHT'S SCORE", pnPartidas:"{n} matches", pnPartida:"1 match", pnSeq:"🔥 {n} in a row", pnZera:"RESET", pnV:"{n} wins", pnV1:"1 win" });
  const el = id => document.getElementById(id), lider = () => typeof ON !== "undefined" && !!ON && ON.host === ON.uid && !ON.solo;
  const int = v => { v = Math.floor(+v); return v === v && v > 0 ? Math.min(9999, v) : 0; };
  const vazio = () => ({ v:{}, nm:{}, n:0, k:"", s:null });
  /* o que vem do banco pode ser qualquer coisa: vira sempre um placar bem formado, com no máximo 24 nomes */
  function limpa(x) { const N = vazio(); if (!x || typeof x !== "object") return N;
    const v = x.v && typeof x.v === "object" ? x.v : {}, nm = x.nm && typeof x.nm === "object" ? x.nm : {};
    Object.keys(v).slice(0, 24).forEach(u => { const n = int(v[u]); if (n && /^[\w-]{1,64}$/.test(u)) { N.v[u] = n; if (nm[u] != null) N.nm[u] = String(nm[u]).slice(0, 15); } });
    N.n = int(x.n); N.k = typeof x.k === "string" ? x.k.slice(0, 200) : "";
    if (x.s && typeof x.s === "object" && typeof x.s.u === "string" && N.v[x.s.u] && int(x.s.n)) N.s = { u:x.s.u, n:int(x.s.n) };
    return N; }

  /* ---------- quem venceu (as mesmas contas da tela final) ---------- */
  function vencedores(r) { const g = r && r.game, pl = (r && r.players) || {}, lv = (r && r.live) || {}; if (!g || !Array.isArray(g.order) || g.order.length < 2) return [];
    const x = g.x;
    if (x && x.pl && x.lado) { const h = x.pl.h | 0, d = x.pl.d | 0; if (h === d) return []; const lado = h > d ? "h" : "d"; return g.order.filter(u => x.lado[u] === lado); }   // Ragnarok: o lado inteiro (placar igual não conta pra ninguém)
    let val;
    if (x && (x.pt || x.lv)) val = u => (((x.lv || {})[u] > 0) ? 1e6 : 0) + (+((x.pt || {})[u]) || 0);                                   // modos de palco: vivo na frente, depois pontos
    else if (g.modo === "corrida") val = u => { try { return +((oViva(lv, u, "c", g) || {}).d) || 0; } catch (e) { return 0; } };
    else if (g.modo === "lado") val = u => +((g.metros || {})[u]) || 0;
    else if (typeof ehVel === "function" && ehVel(g.modo)) val = u => +((g.pts || {})[u]) || 0;
    else return typeof g.vence === "string" && g.vence ? [g.vence] : [];                                                                // naja
    const l = g.order.map(u => ({ u, v:val(u) })).filter(a => pl[a.u] || a.v > 0).sort((a, b) => b.v - a.v);
    return l.length > 1 && l[0].v > 0 && l[1].v !== l[0].v ? [l[0].u] : []; }
  const chave = g => g.gid ? "g" + g.gid : [g.modo, g.t0 || "", g.round || "", g.vence || "", g.q && g.q.id ? g.q.id : typeof g.q === "string" ? g.q : "", (g.order || []).join(",")].join("|").slice(0, 200);

  /* ---------- o líder conta, uma vez por partida ---------- */
  function conta(r) { const g = r && r.game; if (!g || g.phase !== "fim" || !lider() || !Array.isArray(g.order) || g.order.length < 2) return;
    const c = oCfg(), N = limpa(c.noite), k = chave(g); if (N.k === k) return;
    const ven = vencedores(r), pl = r.players || {};
    N.k = k; N.n = Math.min(9999, N.n + 1);
    ven.forEach(u => { if (!/^[\w-]{1,64}$/.test(u)) return; N.v[u] = Math.min(9999, (N.v[u] || 0) + 1); N.nm[u] = String((pl[u] || {}).name || N.nm[u] || "?").slice(0, 15); });
    N.s = ven.length === 1 && N.v[ven[0]] ? { u:ven[0], n:N.s && N.s.u === ven[0] ? Math.min(9999, N.s.n + 1) : 1 } : null;
    c.noite = N; try { const p = FB.update(oGame(), { "cfg/noite":N }); if (p && p.catch) p.catch(e => console.error("[placar]", e)); } catch (e) { console.error("[placar]", e); } }
  /* saiu da tela final (voltou pra sala ou começou outra): a próxima partida conta de novo, mesmo que termine igualzinha */
  function soltou() { if (!lider()) return; const c = ON.cfg; if (c && c.noite && c.noite.k) c.noite.k = ""; }

  /* ---------- desenho ---------- */
  const dados = r => limpa(lider() ? oCfg().noite : r && r.game && r.game.cfg && r.game.cfg.noite);
  function linhas(N, r) { const pl = (r && r.players) || {}; return Object.keys(N.v).map(u => ({ u, n:N.v[u], nome:String((pl[u] || {}).name || N.nm[u] || "?"), seq:N.s && N.s.u === u && N.s.n >= 2 ? N.s.n : 0, eu:u === ON.uid })).sort((a, b) => b.n - a.n || (a.nome < b.nome ? -1 : 1)); }
  function monta(caixa, N, r, comZera) { const L = linhas(N, r), sig = JSON.stringify([L, N.n, comZera, CFG.lang]); if (caixa.dataset.sig === sig) return; caixa.dataset.sig = sig; caixa.textContent = "";
    const h = document.createElement("h3"); h.className = "lbT"; const a = document.createElement("span"); a.textContent = tr("pnTit"); const b = document.createElement("small"); b.textContent = N.n === 1 ? tr("pnPartida") : tr("pnPartidas", { n:N.n }); h.appendChild(a); h.appendChild(b); caixa.appendChild(h);
    const ol = document.createElement("ol"); L.slice(0, 8).forEach(x => { const li = document.createElement("li"); if (x.eu) li.className = "me"; const v = document.createElement("b"); v.textContent = "🏆 " + x.n; v.title = x.n === 1 ? tr("pnV1") : tr("pnV", { n:x.n }); const nm = document.createElement("span"); nm.textContent = x.nome; li.appendChild(v); li.appendChild(nm);
      if (x.seq) { const s = document.createElement("em"); s.textContent = tr("pnSeq", { n:x.seq }); li.appendChild(s); } ol.appendChild(li); }); caixa.appendChild(ol);
    if (comZera) { const z = document.createElement("button"); z.type = "button"; z.className = "lbChip"; z.id = "pnZera"; z.textContent = tr("pnZera"); z.onclick = () => { if (!lider()) return; try { SOM.clique(); } catch (e) {} oCfg().noite = vazio(); oCfgMuda(); pintaSala(ON.room); }; caixa.appendChild(z); } }
  function pintaSala(r) { try { const gente = el("lbGente"), P = el("oLobby"); let c = el("pnSala"); if (!gente || !P || P.classList.contains("hide") || !ON || !ON.room) return;
      const N = dados(r || ON.room); if (!N.n || !Object.keys(N.v).length) { if (c) c.remove(); return; }   // sem nenhuma vitória ainda (só empates): não tem o que mostrar
      if (!c) { c = document.createElement("div"); c.id = "pnSala"; c.className = "pnCaixa"; }
      const antes = el("slMax"); if (c.parentElement !== gente) { if (antes && antes.parentElement === gente) gente.insertBefore(c, antes); else gente.appendChild(c); }
      monta(c, N, r || ON.room, lider()); } catch (e) { console.error("[placar] sala", e); } }
  function pintaFim(r) { try { const P = el("oFim"), lista = el("oFimList"); let c = el("pnFim"); if (!P || !lista) return; const N = dados(r);
      if (!N.n || !Object.keys(N.v).length || !r || !r.game || r.game.phase !== "fim") { if (c) c.remove(); return; }
      if (!c) { c = document.createElement("div"); c.id = "pnFim"; c.className = "pnCaixa"; } if (c.previousElementSibling !== lista) lista.insertAdjacentElement("afterend", c);
      monta(c, N, r, false); } catch (e) { console.error("[placar] fim", e); } }

  /* ---------- ligações ---------- */
  const cfg0 = oCfg; oCfg = function() { const c = cfg0.apply(this, arguments);   // líder novo: herda o placar e o máximo que estavam na sala
    try { const s = ON && ON.room && ON.room.game && ON.room.game.cfg; if (s && s !== c) { if (c.noite === undefined && s.noite) c.noite = limpa(s.noite); if (c.max === undefined && s.max) c.max = s.max; } } catch (e) {} return c; };
  const fim0 = oFimTela; oFimTela = function(r) { const ret = fim0.apply(this, arguments); try { conta(r); pintaFim(r); } catch (e) { console.error("[placar]", e); } return ret; };
  if (typeof oDesenha === "function") { const des0 = oDesenha; oDesenha = function(r) { const ret = des0.apply(this, arguments); try { if (!(r && r.game && r.game.phase === "fim")) { soltou(); const c = el("pnFim"); if (c) c.remove(); } } catch (e) {} return ret; }; }
  if (typeof oLobbyModo === "function") { const lob0 = oLobbyModo; oLobbyModo = function(r) { const ret = lob0.apply(this, arguments); try { Promise.resolve().then(() => pintaSala(r)); } catch (e) {} return ret; }; }
  return { vencedores, limpa, dados, chave };
})();
