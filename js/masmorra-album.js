/* ================= O ÁLBUM DOS CHEFÕES (24/12/2026, pedido do quito) =================
   Mostra os 25 chefões da Masmorra: quem a pessoa já venceu aparece colorido, no lugar dele, com a história e o poder; quem falta fica só na sombra,
   com os olhos acesos. Mostra também o item ou mascote de cada um, e se a pessoa já tem.
   - Conta a vitória de quem jogou carta na luta (albumConta, chamada no masmLutaRes, js/online-modos.js). Vale sozinho e em grupo. Não dá moeda.
   - Fica em V6.S.chefes = { chefão: quantas vezes } e vai pra nuvem com o guarda-roupa (digV6; dois aparelhos: vale o maior). Quem já tinha o item
     de um chefão conta como tendo vencido ele. As vitórias de antes de 24/12 não ficaram anotadas em lugar nenhum.
   - Entrada: o botão ÁLBUM, no painel da Masmorra e na tela final de quem jogou sozinho (js/masmorra-so.js).
   Chefão novo: põe o id em ALB_ORDEM e a história dele em ALB_HIST (pt e en). O poder vem do PODER_TXT, no js/masmorra-mesa.js. */
const ALB_ORDEM = ["medusa", "minotauro", "ness", "ciclope", "centimano", "hidra", "cerbero", "esfinge", "quimera", "fenix", "manticora", "kitsune", "kappa", "tengu", "mapinguari", "mula", "boitata", "cuca", "corposeco", "pegrande", "chupacabra", "wendigo", "kraken", "golem", "krampus"];
const ALB_HIST = {
  pt:{ medusa:"Quem olha nos olhos dela vira pedra. Perseu só venceu porque olhou pelo reflexo do escudo.", minotauro:"Metade homem, metade touro. Morava no labirinto de Creta, de onde ninguém achava a saída.", ness:"Serpente gigante do mar que aparece na Bíblia. Nenhum arpão fura as escamas dela.",
    ciclope:"Gigante de um olho só. O mais famoso, Polifemo, prendeu Ulisses na caverna e acabou enganado.", centimano:"Gigante grego de cem braços e cinquenta cabeças. Ele e os irmãos ajudaram Zeus a vencer os Titãs.", hidra:"Cortou uma cabeça? Nascem duas. Hércules só venceu queimando cada pescoço cortado.",
    cerbero:"O cachorro de três cabeças que guarda o mundo dos mortos. Ele deixa entrar, mas não deixa sair.", esfinge:"Corpo de leão e cabeça de gente. Fazia um enigma pra quem passava, e só Édipo acertou.", quimera:"Leão na frente, cabra no meio e cobra no rabo. Caiu pra Belerofonte, montado no Pégaso.",
    fenix:"Quando fica velha, pega fogo sozinha e renasce das próprias cinzas.", manticora:"Veio da Pérsia. Tem rosto de gente, corpo de leão e uma cauda de escorpião que atira ferrões.", kitsune:"Raposa mágica do Japão. Ganha caudas com a idade, e as mais velhas chegam a nove.",
    kappa:"Mora nos rios do Japão. A força dele vem da água no alto da cabeça: se ela derrama, ele fraqueja.", tengu:"Espírito das montanhas do Japão, de nariz comprido e asas. Com o leque, ele faz ventania.", mapinguari:"Gigante peludo da Amazônia, com uma boca enorme na barriga.",
    mula:"Do folclore brasileiro. Galopa de noite soltando fogo no lugar da cabeça, e quem tira o freio dela quebra o encanto.", boitata:"Cobra de fogo do folclore brasileiro. Protege as matas e os campos de quem põe fogo neles.", cuca:"Bruxa velha com cara de jacaré, do folclore brasileiro. Vai atrás das crianças que não querem dormir.",
    corposeco:"Foi tão ruim em vida que nem a terra quis o corpo dele. Ficou seco, vagando por aí.", pegrande:"Anda pelas florestas da América do Norte. Muita gente jura que viu, mas só sobram as pegadas.", chupacabra:"Ficou famoso em Porto Rico, em 1995, acusado de sugar o sangue das cabras.",
    wendigo:"Espírito faminto das florestas geladas da América do Norte. Quanto mais ele come, mais fome tem.", kraken:"Monstro dos mares da Noruega, tão grande que os marinheiros confundiam ele com uma ilha.", golem:"Na lenda judaica, é um boneco de barro que ganha vida por palavras sagradas. Este aqui é de pedra.", krampus:"O parceiro assustador do São Nicolau. Um dá os presentes, o outro cuida de quem aprontou o ano todo." },
  en:{ medusa:"Meet her eyes and you turn to stone. Perseus only won by looking at her reflection in his shield.", minotauro:"Half man, half bull. He lived in the labyrinth of Crete, where nobody could find the way out.", ness:"A giant sea serpent from the Bible. No harpoon can pierce its scales.",
    ciclope:"A one-eyed giant. The most famous one, Polyphemus, trapped Odysseus in a cave and got tricked.", centimano:"A Greek giant with a hundred arms and fifty heads. He and his brothers helped Zeus beat the Titans.", hidra:"Cut off one head and two grow back. Hercules only won by burning each neck he cut.",
    cerbero:"The three-headed dog that guards the land of the dead. He lets you in, but never out.", esfinge:"Lion's body, human head. She asked every traveler a riddle, and only Oedipus got it right.", quimera:"Lion in front, goat in the middle, snake for a tail. Bellerophon beat it riding Pegasus.",
    fenix:"When it grows old, it bursts into flames and is reborn from its own ashes.", manticora:"It came from Persia: a human face, a lion's body and a scorpion tail that shoots stingers.", kitsune:"A magic fox from Japan. It grows tails with age, and the oldest ones have nine.",
    kappa:"It lives in the rivers of Japan. Its strength comes from the water on its head: spill it and it grows weak.", tengu:"A mountain spirit from Japan, with a long nose and wings. Its fan stirs up gales.", mapinguari:"A hairy giant from the Amazon, with a huge mouth on its belly.",
    mula:"From Brazilian folklore. She gallops at night with fire where her head should be, and taking off her bridle breaks the spell.", boitata:"A fire snake from Brazilian folklore. It protects forests and fields from those who burn them.", cuca:"An old witch with an alligator's face, from Brazilian folklore. She goes after children who won't sleep.",
    corposeco:"He was so evil in life that even the earth refused his body. He dried up and wanders around.", pegrande:"He roams the forests of North America. Many swear they saw him, but only the footprints remain.", chupacabra:"It became famous in Puerto Rico, in 1995, accused of drinking the blood of goats.",
    wendigo:"A starving spirit from the frozen forests of North America. The more it eats, the hungrier it gets.", kraken:"A monster from the seas of Norway, so big that sailors mistook it for an island.", golem:"In Jewish legend, it's a clay figure brought to life by sacred words. This one is made of stone.", krampus:"Saint Nicholas's scary partner. One brings the presents, the other deals with the naughty ones." } };
// os poderes que na luta falam da rodada (a raridade sorteada, a couraça de agora...): aqui o texto é geral
const ALB_PODER = {
  pt:{ kappa:"cada rodada sorteia uma raridade: se alguém jogar ela, o golpe dobra", pegrande:"cada rodada sorteia uma raridade: as cartas dela congelam e não batem", centimano:"com poucas cartas na mesa, o golpe cai pela metade", golem:"no começo o golpe bate pela metade; a pedra vai rachando e ele acaba batendo mais forte", wendigo:"repetir o combo da rodada anterior corta o golpe pela metade" },
  en:{ kappa:"every round draws a rarity: if anyone plays it, the hit doubles", pegrande:"every round draws a rarity: its cards freeze and won't hit", centimano:"with few cards on the table, the hit is halved", golem:"at first your hit deals half; the stone keeps cracking and it ends up hitting harder", wendigo:"repeating last round's combo halves the hit" } };
Object.assign(STR.pt, { mAlbT:"ÁLBUM DOS CHEFÕES", mAlbB:"📖 ÁLBUM", mAlbCh:"CHEFÕES", mAlbIt:"ITENS", mAlbMa:"MASCOTES", mAlbTem:"{a}/{b} chefões · {c}/{d} itens", mAlb0:"falta vencer", mAlb1:"1 vitória", mAlbN:"{n} vitórias", mAlbVence:"Vença uma vez pra revelar as cores, a história e o poder.",
  mAlbPoder:"Poder", mAlbSeu:"Você já tem!", mAlbUso:"Está com você", mAlbNovo:"novo no álbum!", mAlbNovos:"📖 Novos no álbum: <b>{x}</b>", mAlbAnt:"Chefão anterior", mAlbProx:"Próximo chefão", mAlbFecha:"Fechar" });
Object.assign(STR.en, { mAlbT:"BOSS ALBUM", mAlbB:"📖 ALBUM", mAlbCh:"BOSSES", mAlbIt:"ITEMS", mAlbMa:"PETS", mAlbTem:"{a}/{b} bosses · {c}/{d} items", mAlb0:"not yet", mAlb1:"1 win", mAlbN:"{n} wins", mAlbVence:"Win once to reveal the colors, the story and the power.",
  mAlbPoder:"Power", mAlbSeu:"You have it!", mAlbUso:"It's with you", mAlbNovo:"new in the album!", mAlbNovos:"📖 New in the album: <b>{x}</b>", mAlbAnt:"Previous boss", mAlbProx:"Next boss", mAlbFecha:"Close" });

const albumVezes = id => { const it = V6.trofeuDe(id); return Math.max(((V6.S.chefes || {})[id]) | 0, it && V6.S.itens[it.id] ? 1 : 0); };
const albumTotais = () => { const L = ALB_ORDEM.map(id => V6.trofeuDe(id)).filter(Boolean), tem = g => L.filter(it => (it.g === "mascote") === g && V6.S.itens[it.id]).length, pets = L.filter(it => it.g === "mascote").length;
  return { ch:ALB_ORDEM.filter(albumVezes).length, chT:ALB_ORDEM.length, it:tem(false), itT:L.length - pets, ma:tem(true), maT:pets }; };
const albumConta = id => {   // venci: anota. Devolve true na primeira vez
  try { if (!ALB_ORDEM.includes(id)) return false; const nova = !albumVezes(id), S = V6.S; S.chefes = S.chefes || {}; S.chefes[id] = (S.chefes[id] | 0) + 1; V6.salva(); if (nova && ON && ON.solo) (ON.novos = ON.novos || []).push(id); return nova; }
  catch (e) { console.error("[álbum]", e); return false; } };
const albumResumo = () => { const t = albumTotais(); return tr("mAlbTem", { a:t.ch, b:t.chT, c:t.it + t.ma, d:t.itT + t.maT }); };

const ALBUM = (function(){
  const nome = id => tr("mChefe_" + id), vez = n => tr(n === 0 ? "mAlb0" : n === 1 ? "mAlb1" : "mAlbN", { n }), som = f => { try { SOM.init(); SOM[f || "clique"](); } catch (e) {} };
  const artes = {}; let fila = 0, aberto = -1, bate = 0, volta = null;
  // o desenho do chefão no tamanho natural dele. Sombra = quem falta: o vulto, com um fio de luz em volta e só os olhos acesos
  function arte(id){
    if (artes[id]) return artes[id]; const { c, b } = MASM_CHEFE.retrato(id), w = c.width, h = c.height, nova = () => { const k = document.createElement("canvas"); k.width = w; k.height = h; return k; };
    const chapa = cor => { const k = nova(), g = k.getContext("2d"); g.drawImage(c, 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = cor; g.fillRect(0, 0, w, h); return k; };
    const s = nova(), g = s.getContext("2d"), luz = chapa("#6b5468"); [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([x, y]) => g.drawImage(luz, x, y)); g.drawImage(chapa("#0b0609"), 0, 0);
    if (b.olhos.length) { const o = c.getContext("2d").getImageData(0, 0, w, h), d = g.getImageData(0, 0, w, h);
      b.olhos.forEach(([ox, oy, r]) => { for (let y = Math.floor(oy - r); y <= oy + r + 2; y++) for (let x = Math.floor(ox - r); x <= ox + r + 2; x++) { if (x < 0 || y < 0 || x >= w || y >= h || Math.hypot(x - ox - 1, y - oy - 1) > r * .8) continue; const i = (y * w + x) * 4; if (o.data[i + 3] && Math.max(o.data[i], o.data[i + 1], o.data[i + 2]) > 185) for (let k = 0; k < 4; k++) d.data[i + k] = o.data[i + k]; } }); g.putImageData(d, 0, 0); }
    return (artes[id] = { cor:c, sombra:s });
  }
  // o lugar dele atrás (o mesmo da luta). W x H em pontos da tela; o chão fica perto da borda de baixo
  const lugar = (id, W, H) => { try { return MASM_LUGAR.cenario({ W, H }, { portas:[{ y:0, h:Math.round(H * .8) }] }, id); } catch (e) { return null; } };
  function poe(g, id, W, H, folga, vi){ const a = arte(id), c = vi ? a.cor : a.sombra, k = Math.min((W - folga * 2) / c.width, (H * .94 - folga) / c.height); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; const w = c.width * k, h = c.height * k; g.drawImage(c, (W - w) / 2, H * .96 - h, w, h); }
  function foto(c, id){   // a figurinha da grade
    const W = c.width, H = c.height, g = c.getContext("2d"), vi = albumVezes(id) > 0; g.fillStyle = "#1c1218"; g.fillRect(0, 0, W, H);
    const l = vi && lugar(id, W, H); if (l) { g.drawImage(l.meio, 0, 0); g.fillStyle = "rgba(12,6,10,.28)"; g.fillRect(0, 0, W, H); } else { const r = g.createRadialGradient(W / 2, H * .55, 8, W / 2, H * .55, W * .6); r.addColorStop(0, "#3a2836"); r.addColorStop(1, "#160d13"); g.fillStyle = r; g.fillRect(0, 0, W, H); }
    poe(g, id, W, H, 8, vi);
  }
  const itemDe = (id, k) => { const it = V6.trofeuDe(id), c = it && V6.trofeuSo(it.id, k); if (c) c.setAttribute("aria-hidden", "true"); return c; };

  const e = document.createElement("div"); e.id = "mAlbum"; e.className = "hide"; e.setAttribute("role", "dialog"); e.setAttribute("aria-modal", "true"); e.setAttribute("aria-labelledby", "mAlbH");
  e.innerHTML = `<div class="mabTopo"><button type="button" class="btn ghost" id="mAlbX" data-t="back2"></button><h2 id="mAlbH" data-t="mAlbT"></h2></div><div class="mabTot"></div><div class="mabG"></div><div class="mabD hide" role="dialog" aria-modal="true" aria-labelledby="mabNome"><div class="mabF"></div></div>`; document.body.appendChild(e);
  const grade = e.querySelector(".mabG"), ficha = e.querySelector(".mabD"), dentro = e.querySelector(".mabF");

  function totais(){ const t = albumTotais(); e.querySelector(".mabTot").innerHTML = [["mAlbCh", t.ch, t.chT], ["mAlbIt", t.it, t.itT], ["mAlbMa", t.ma, t.maT]].map(([k, a, b]) => `<div><span>${tr(k)} <b>${a}/${b}</b></span><i><u style="width:${a / b * 100}%"></u></i></div>`).join(""); }
  function monta(){
    totais(); grade.textContent = ""; const eu = ++fila, pinta = [];
    ALB_ORDEM.forEach((id, i) => { const n = albumVezes(id), it = V6.trofeuDe(id), meu = it && V6.S.itens[it.id], b = document.createElement("button"), c = document.createElement("canvas"); b.type = "button"; b.className = "mabC" + (n ? " vi" : ""); b.dataset.i = i; c.width = 240; c.height = 200;
      b.appendChild(c); b.insertAdjacentHTML("beforeend", `<b>${nome(id)}</b><div><small>${vez(n)}</small></div>`); b.setAttribute("aria-label", `${nome(id)}: ${vez(n)}${it ? `. ${V6.nomeItem(it.id)}${meu ? `: ${tr("mAlbSeu")}` : ""}` : ""}`);
      const s = document.createElement("span"); s.className = "mabI" + (meu ? " meu" : ""); b.lastChild.prepend(s); grade.appendChild(b); pinta.push(() => { foto(c, id); const q = itemDe(id, 2); if (q) s.appendChild(q); }); });
    // um por vez, pra tela abrir na hora e não travar
    const vai = () => { if (eu !== fila || !pinta.length) return; pinta.shift()(); setTimeout(vai, 0); }; setTimeout(vai, 30);
  }
  function mostra(i){
    aberto = (i + ALB_ORDEM.length) % ALB_ORDEM.length; const id = ALB_ORDEM[aberto], n = albumVezes(id), vi = n > 0, it = V6.trofeuDe(id), meu = it && !!V6.S.itens[it.id], pet = it && it.g === "mascote", L = CFG.lang === "pt" ? "pt" : "en", po = (PODER_TXT[L] || {})[id];
    dentro.innerHTML = `<div class="mabCena"><canvas width="840" height="500"></canvas><button type="button" class="mabS a" aria-label="${tr("mAlbAnt")}">◀</button><button type="button" class="mabS p" aria-label="${tr("mAlbProx")}">▶</button><button type="button" class="mabS x" aria-label="${tr("mAlbFecha")}">✕</button></div>
      <h3 id="mabNome">${nome(id)}</h3><p class="mabV${vi ? " vi" : ""}">${vez(n)}</p><div class="mabTxt">${vi ? `<p>${ALB_HIST[L][id]}</p>${po ? `<p class="mabPo"><b>${tr("mAlbPoder")}: ${po[0]}</b><br>${(ALB_PODER[L][id] || po[1])}</p>` : ""}` : `<p>${tr("mAlbVence")}</p>${id === "krampus" ? `<p>${tr("mItNatal")}</p>` : ""}`}</div>`;
    if (it) { const d = document.createElement("div"); d.className = "mabItem" + (meu ? " meu" : ""); const f = document.createElement("span"), q = itemDe(id, 3); if (q) f.appendChild(q); d.appendChild(f); d.insertAdjacentHTML("beforeend", `<div><b>${V6.nomeItem(it.id)}</b><small>${meu ? tr("mAlbSeu") : "🔒 " + tr("mItRaro", { p:premioPct() })}</small></div>`);
      if (meu) { const b = document.createElement("button"), uso = V6.emUso(it.g) === it.id; b.type = "button"; b.className = "btn"; b.textContent = tr(uso ? "mAlbUso" : pet ? "mItLevar" : "mItVestir"); b.disabled = uso; b.onclick = () => { V6.vesteTrofeu(it.id); if (RACE && ON) { RACE.ap = masmAp(); corridaPublica(); } b.textContent = tr("mAlbUso"); b.disabled = true; som(); }; d.appendChild(b); }
      dentro.appendChild(d); }
    dentro.querySelector(".a").onclick = () => { som(); mostra(aberto - 1); }; dentro.querySelector(".p").onclick = () => { som(); mostra(aberto + 1); }; dentro.querySelector(".x").onclick = () => { som(); fechaFicha(); };
    ficha.classList.remove("hide"); dentro.scrollTop = 0;
    // a cena da ficha: o lugar dele com o que se mexe (chuva, brasas, tochas) e o chefão respirando
    clearInterval(bate); const c = dentro.querySelector("canvas"), g = c.getContext("2d"), W = c.width / 2, H = c.height / 2, l = lugar(id, W, H), t0 = performance.now();
    const pinta = () => { if (!c.isConnected || ficha.classList.contains("hide") || e.classList.contains("hide")) return clearInterval(bate); const t = performance.now(); g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = "#1c1218"; g.fillRect(0, 0, W, H); g.imageSmoothingEnabled = false;
      if (l) { g.drawImage(l.meio, 0, 0); l.lugar(g, t, REDUZ); if (!vi) { g.fillStyle = "rgba(12,6,10,.8)"; g.fillRect(0, 0, W, H); } } const s = REDUZ ? 0 : Math.sin((t - t0) / 620) * .008; g.translate(W / 2, H * .96); g.scale(1 - s, 1 + s); g.translate(-W / 2, -H * .96); poe(g, id, W, H, 12, vi); };
    pinta(); if (!REDUZ) bate = setInterval(pinta, 90);
  }
  function fechaFicha(){ clearInterval(bate); ficha.classList.add("hide"); const b = grade.querySelector(`[data-i="${aberto}"]`); aberto = -1; if (b) b.focus({ preventScroll:true }); }
  function abre(){ if (!window.MASM_CHEFE || !MASM_CHEFE.retrato) return; volta = document.activeElement; monta(); ficha.classList.add("hide"); e.classList.remove("hide"); e.scrollTop = 0; $("mAlbX").focus({ preventScroll:true }); }
  function fecha(){ fila++; clearInterval(bate); e.classList.add("hide"); if (volta && volta.isConnected) volta.focus({ preventScroll:true }); }

  grade.onclick = v => { const b = v.target.closest(".mabC"); if (!b) return; som(); mostra(+b.dataset.i); dentro.querySelector(".x").focus({ preventScroll:true }); };
  ficha.onclick = v => { if (v.target === ficha) fechaFicha(); }; e.querySelector("#mAlbX").onclick = () => { som(); fecha(); };
  addEventListener("keydown", v => { if (e.classList.contains("hide")) return; const f = !ficha.classList.contains("hide");
    if (v.key === "Escape") { v.stopPropagation(); f ? fechaFicha() : fecha(); } else if (f && (v.key === "ArrowLeft" || v.key === "ArrowRight")) { v.stopPropagation(); v.preventDefault(); mostra(aberto + (v.key === "ArrowLeft" ? -1 : 1)); dentro.querySelector(".x").focus({ preventScroll:true }); } }, true);

  const st = document.createElement("style"); st.textContent = `
  #mAlbum { position:fixed; inset:0; z-index:22; overflow:auto; background:#160d09; padding:0 max(14px, calc(50vw - 560px)) 24px; box-sizing:border-box; } #mAlbum.hide, .mabD.hide { display:none; }
  .mabTopo { position:sticky; top:0; z-index:2; display:flex; align-items:center; gap:14px; padding:12px 0 10px; background:#160d09; } .mabTopo h2 { margin:0; flex:1; font-family:var(--display); font-size:clamp(15px, 4.2vw, 22px); letter-spacing:2px; line-height:1.3; color:var(--gold, #ffd257); text-align:center; text-wrap:balance; } .mabTopo .btn { flex:none; }
  @media (min-width:700px) { .mabTopo::after { content:""; width:120px; flex:none; } }
  .mabTot { display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; margin:2px 0 16px; } .mabTot span { display:block; font-family:var(--display); font-size:clamp(10px, 2.9vw, 13px); letter-spacing:1px; color:var(--muted, #a8927a); } .mabTot b { color:var(--cream); white-space:nowrap; } .mabTot i { display:block; height:8px; margin-top:6px; background:#0c0705; border:2px solid var(--line); } .mabTot u { display:block; height:100%; background:var(--gold, #ffd257); }
  .mabG { display:grid; grid-template-columns:repeat(5, 1fr); gap:12px; } @media (max-width:899px) { .mabG { grid-template-columns:repeat(4, 1fr); } } @media (max-width:619px) { .mabG { grid-template-columns:repeat(3, 1fr); gap:8px; } }
  .mabC { display:flex; flex-direction:column; align-items:center; min-width:0; padding:0 0 8px; background:#1f1511; border:2px solid var(--line); color:var(--muted, #a8927a); cursor:pointer; font-family:var(--ui); transition:translate .12s, border-color .12s; } .mabC:hover { translate:0 -2px; border-color:var(--amber); } .mabC:focus-visible, .mabS:focus-visible { outline:3px solid #fff3d0; outline-offset:2px; }
  .mabC canvas { display:block; } .mabC > canvas { width:100%; height:auto; aspect-ratio:6/5; background:#1c1218; } .mabC b { margin:8px 3px 6px; flex:1; display:grid; place-items:center; font-family:var(--display); font-size:clamp(11px, 2.9vw, 13px); line-height:1.25; letter-spacing:0; text-wrap:balance; } .mabC div { display:flex; align-items:center; justify-content:center; gap:6px; max-width:100%; } .mabC small { font-size:13px; line-height:1.15; text-align:left; } .mabC.vi { border-color:#a9803a; } .mabC.vi b { color:var(--gold, #ffd257); } .mabC.vi small { color:var(--cream); }
  .mabI { flex:none; width:44px; height:44px; display:grid; place-items:center; background:#120c08d9; border:2px dashed #6a5442; box-sizing:border-box; padding:2px; } @media (max-width:619px) { .mabI { width:34px; height:34px; } } .mabI canvas { max-width:100%; max-height:100%; min-height:0; image-rendering:pixelated; filter:grayscale(1); opacity:.5; } .mabI.meu { border:2px solid var(--gold, #ffd257); background:#3a2712e6; } .mabI.meu canvas { filter:none; opacity:1; }
  .mabD { position:fixed; inset:0; z-index:3; display:grid; place-items:center; padding:14px; box-sizing:border-box; background:#0a0604d9; } .mabF { width:min(460px, 100%); max-height:100%; overflow:auto; box-sizing:border-box; background:#241912; border:3px solid #a9803a; text-align:center; padding-bottom:16px; }
  .mabCena { position:relative; } .mabCena canvas { display:block; width:100%; height:auto; aspect-ratio:42/25; image-rendering:auto; } .mabS { position:absolute; width:44px; height:44px; padding:0; display:grid; place-items:center; background:#120c08c9; border:2px solid var(--line); color:var(--cream); font-size:17px; cursor:pointer; } .mabS.a { left:6px; bottom:6px; } .mabS.p { right:6px; bottom:6px; } .mabS.x { right:6px; top:6px; }
  .mabF h3 { margin:14px 14px 2px; font-family:var(--display); font-size:20px; letter-spacing:2px; line-height:1.3; color:var(--gold, #ffd257); } .mabV { margin:0 0 10px; font-size:15px; color:var(--muted, #a8927a); } .mabV.vi { color:var(--cream); } .mabTxt { padding:0 18px; } .mabTxt p { margin:0 0 10px; font-size:16px; line-height:1.45; text-wrap:pretty; } .mabPo { padding:9px 10px; background:#120c0899; border-left:4px solid #ff7a5a; text-align:left; } .mabPo b { color:#ffa28a; }
  .mabItem { display:flex; align-items:center; gap:12px; margin:12px 18px 0; padding:10px; background:#120c0899; border:2px dashed #6a5442; text-align:left; } .mabItem > span { flex:none; width:72px; height:72px; display:grid; place-items:center; } .mabItem canvas { max-width:100%; max-height:72px; image-rendering:pixelated; filter:grayscale(1) brightness(.8); opacity:.6; } .mabItem.meu { border:2px solid var(--gold, #ffd257); } .mabItem.meu canvas { filter:none; opacity:1; } .mabItem div { flex:1; min-width:0; } .mabItem b { display:block; font-size:16px; line-height:1.25; color:var(--cream); } .mabItem small { display:block; margin-top:3px; font-size:14px; line-height:1.3; color:var(--muted, #a8927a); } .mabItem .btn { flex:none; padding:10px 12px; font-size:12px; } .mabItem .btn:disabled { opacity:.65; }
  @media (max-width:460px) { .mabItem { flex-wrap:wrap; } .mabItem .btn { flex:1 0 100%; } }
  @media (max-height:640px) { .mabCena canvas { height:min(27dvh, 260px); object-fit:cover; object-position:50% 80%; } }`;
  document.head.appendChild(st);
  return { abre, fecha, mostra, aberto:() => !e.classList.contains("hide") };
})();
