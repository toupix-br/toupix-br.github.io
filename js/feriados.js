/* ================= 27/12: FERIADOS — cenário, enfeites e partículas das datas comemorativas (pedido do Mateus) =================
   "Colocar cavadas e background/enfeites de todos os feriados e datas comemorativas que tiver."
   Este arquivo é o calendário e a parte de DESENHO. A Cavada de cada data (as 7 perguntas e o botão da tela inicial) fica no js/feriados-cavada.js.
   O Natal e o Ano Novo já existiam (js/natal-datas.js, js/ano-novo-datas.js) e continuam mandando nas datas deles. Este arquivo acrescenta
   as outras nove: Carnaval, Páscoa, Dia das Mães, Dia dos Namorados, Festa Junina, Dia dos Pais, Independência, Dia das Crianças e Halloween.
   Cada data tem:
     - um CENÁRIO em camadas na superfície (céu, montanhas, morros, chão e flores), no mesmo formato dos outros (BIO, no js/v9-cenarios.js);
     - ENFEITES no chão, desenhados por código em pixel art (ovos, fogueira e bandeirinhas, abóboras...);
     - PARTÍCULAS no céu (confete, corações, pétalas, balõezinhos, morcegos);
     - as CORES DA CENA dos modos de sala novos (js/palco.js), com o varal e as partículas passando por cima dela.
   O calendário é automático, pela data de Brasília do aparelho. As datas que mudam todo ano (Carnaval, Páscoa, Mães, Pais) são calculadas.
   Quem escolheu um cenário fixo no ☰ continua com ele; todos os feriados (e o Natal e o Ano Novo) agora aparecem na lista do ☰ pra escolher à mão.
   Pra ver fora da época: abra o jogo com ?feriado=halloween (carnaval, pascoa, maes, namorados, junina, pais, brasil, criancas). ?feriado=0 desliga.
   Entre 23/12 e 06/01 o Natal e o Ano Novo ainda soltam a neve e o botão deles: pra ver limpo, ?feriado=halloween&natal=0&anonovo=0.
   DATA NOVA: uma entrada em DATAS (id, quando), uma em BIO (cores) e, se quiser, uma em DECOR (enfeites) e PART (partículas). Mais os nomes em STR.
   Pra desligar tudo: FERIADOS_LIGADO = false. */
const FERIADOS_LIGADO = true;
var FERIADOS = (() => {
  const dia = (m, d) => ({ m, d });
  // Páscoa (domingo) do ano, pelo cálculo de sempre do calendário gregoriano
  function pascoa(a) { const c = a % 19, b = Math.floor(a / 100), e = a % 100, d = Math.floor(b / 4), f = b % 4, g = Math.floor((b + 8) / 25), h = Math.floor((b - g + 1) / 3), i = (19 * c + b - d - h + 15) % 30, k = Math.floor(e / 4), l = e % 4,
    m = (32 + 2 * f + 2 * k - i - l) % 7, n = Math.floor((c + 11 * i + 22 * m) / 451), mes = Math.floor((i + m - 7 * n + 114) / 31), di = ((i + m - 7 * n + 114) % 31) + 1; return new Date(Date.UTC(a, mes - 1, di)); }
  const mais = (dt, n) => new Date(dt.getTime() + n * 864e5);
  const domingo2 = (a, mes) => { const p = new Date(Date.UTC(a, mes - 1, 1)), ate = (7 - p.getUTCDay()) % 7; return new Date(Date.UTC(a, mes - 1, 1 + ate + 7)); };   // segundo domingo do mês
  const fixo = (a, m, d) => new Date(Date.UTC(a, m - 1, d));
  // id, começo e fim (os dois dias valem), em ordem de quem ganha quando duas se cruzam
  const DATAS = [
    ["carnaval", a => [mais(pascoa(a), -51), mais(pascoa(a), -46)]],           // da sexta até a Quarta de Cinzas
    ["pascoa", a => [mais(pascoa(a), -7), mais(pascoa(a), 1)]],               // do Domingo de Ramos até a segunda
    ["maes", a => [mais(domingo2(a, 5), -6), domingo2(a, 5)]],                // a semana do 2º domingo de maio
    ["namorados", a => [fixo(a, 6, 6), fixo(a, 6, 12)]],
    ["junina", a => [fixo(a, 6, 13), fixo(a, 7, 15)]],
    ["pais", a => [mais(domingo2(a, 8), -6), domingo2(a, 8)]],                // a semana do 2º domingo de agosto
    ["brasil", a => [fixo(a, 9, 1), fixo(a, 9, 7)]],
    ["criancas", a => [fixo(a, 10, 6), fixo(a, 10, 12)]],
    ["halloween", a => [fixo(a, 10, 20), fixo(a, 10, 31)]] ];
  const ids = DATAS.map(d => d[0]);
  // a data de hoje em Brasília (o jogo é jogado no Brasil; quem está fora vê o feriado junto com a galera)
  function hojeBR() { try { const p = new Intl.DateTimeFormat("en-CA", { timeZone:"America/Sao_Paulo", year:"numeric", month:"2-digit", day:"2-digit" }).format(new Date()).split("-").map(Number); return fixo(p[0], p[1], p[2]); } catch (e) { const n = new Date(); return fixo(n.getFullYear(), n.getMonth() + 1, n.getDate()); } }
  function em(dt) { const a = dt.getUTCFullYear(), t = dt.getTime(); for (const [id, f] of DATAS) { const [de, ate] = f(a); if (t >= de.getTime() && t <= ate.getTime()) return id; } return null; }
  let memo = null;
  const QUER = (() => { try { return new URLSearchParams(location.search).get("feriado"); } catch (e) { return null; } })();
  const forcado = () => FERIADOS_LIGADO && QUER && ids.includes(QUER) ? QUER : null;                    // ?feriado=halloween: pra ver fora da época (ganha até do Natal e do Ano Novo)
  function hoje() { if (!FERIADOS_LIGADO || QUER === "0") return null; if (forcado()) return forcado(); const k = new Date().toDateString(); if (!memo || memo.k !== k) memo = { k, id:em(hojeBR()) }; return memo.id; }

  /* ---------- nomes ---------- */
  Object.assign(STR.pt, { v9carnaval:"Carnaval", v9c_carnaval:"CARNAVAL", v9pascoa:"Manhã de Páscoa", v9c_pascoa:"PÁSCOA", v9maes:"Dia das Mães", v9c_maes:"DIA DAS MÃES", v9namorados:"Dia dos Namorados", v9c_namorados:"NAMORADOS",
    v9junina:"Festa Junina", v9c_junina:"FESTA JUNINA", v9pais:"Dia dos Pais", v9c_pais:"DIA DOS PAIS", v9brasil:"Sete de Setembro", v9c_brasil:"BRASIL", v9criancas:"Dia das Crianças", v9c_criancas:"CRIANÇAS", v9halloween:"Noite de Halloween", v9c_halloween:"HALLOWEEN" });
  Object.assign(STR.en, { v9carnaval:"Carnival", v9c_carnaval:"CARNIVAL", v9pascoa:"Easter morning", v9c_pascoa:"EASTER", v9maes:"Mother's Day", v9c_maes:"MOTHER'S DAY", v9namorados:"Valentine's (June 12)", v9c_namorados:"VALENTINE'S",
    v9junina:"June Festival", v9c_junina:"JUNE FESTIVAL", v9pais:"Father's Day", v9c_pais:"FATHER'S DAY", v9brasil:"Independence Day", v9c_brasil:"BRAZIL", v9criancas:"Children's Day", v9c_criancas:"CHILDREN'S DAY", v9halloween:"Halloween night", v9c_halloween:"HALLOWEEN" });

  /* ---------- as cores de cada cenário (mesmo formato do BIO do js/v9-cenarios.js) ---------- */
  const BIO = {
    carnaval: { ceu:[[0, "#2a1458"], [.35, "#6a2a8a"], [.6, "#d0468a"], [.8, "#ff8a4a"], [1, "#ffd27a"]], estrelas:.25, astro:"sol",
      longe:[["#5a3a8a", "#7a52a8", "#46286e"], ["#7a3f8a", "#9a58a4", "#5e2e6c"]], neve:["#ffd2e8", "#c890c0"], medio:["#2f5a44", "#44785a", "#22422f"], nuvem:"#ffb0d0", nuvemA:.45,
      chao:["#5fa83c", "#8ad25a", "#417a2a"], flores:["#ffd257", "#ff5fa2", "#5ad1e6", "#b58cff", "#7fd05f"], vida:{ vaga:0, cadente:0 } },
    pascoa: { ceu:[[0, "#8fd0f2"], [.4, "#b6e2f6"], [.7, "#dff1f6"], [.88, "#fbe9d8"], [1, "#fff3c4"]], estrelas:0, astro:"sol",
      longe:[["#a9d6c8", "#c4e6da", "#8cc0b0"], ["#bfe0b8", "#d8eecf", "#a2cc9a"]], neve:["#ffffff", "#cfe8e0"], medio:["#6fb07a", "#8cc892", "#58985f"], nuvem:"#ffffff", nuvemA:.8,
      chao:["#7ec85a", "#a6e07c", "#5ea63f"], flores:["#ffb3d1", "#fff3a8", "#c9b6ff", "#ffffff", "#9fe0ff"], vida:{ vaga:0, passaro:1, folha:8, cadente:0 } },
    maes: { ceu:[[0, "#6aa8e0"], [.4, "#a8c8ee"], [.68, "#f2c4d8"], [.86, "#ffd2c0"], [1, "#ffe9c8"]], estrelas:0, astro:"sol",
      longe:[["#b89ac8", "#ceb4da", "#9c80ae"], ["#d0a8c4", "#e2c0d6", "#b48ea8"]], neve:["#fff0f6", "#d8b8d0"], medio:["#5e9a6a", "#78b482", "#48804f"], nuvem:"#fff0f4", nuvemA:.7,
      chao:["#6fb84e", "#96d870", "#529636"], flores:["#ff7aa8", "#ffc2d6", "#ffffff", "#ff5a7a", "#ffd257"], vida:{ vaga:0, passaro:1, folha:12, cadente:0 } },
    namorados: { ceu:[[0, "#1a0f3a"], [.35, "#3c1a5e"], [.6, "#7a2a72"], [.82, "#c8487a"], [1, "#ff8fa0"]], estrelas:.6, astro:"lua",
      longe:[["#3a2460", "#52347e", "#2a1848"], ["#5a2c6a", "#763e86", "#421e50"]], neve:["#ffc2d8", "#a070a8"], medio:["#2a2848", "#3c3a62", "#1c1a34"], nuvem:"#e08ab8", nuvemA:.3,
      chao:["#3f7a52", "#5a9a6a", "#2c5a3c"], flores:["#ff5a8a", "#ff9ac0", "#ffd0e0", "#c79bff"], vida:{ vaga:10, cadente:1 } },
    junina: { ceu:[[0, "#060a24"], [.4, "#0e1640"], [.7, "#1c2660"], [.88, "#34387a"], [1, "#5a4a80"]], estrelas:1, astro:"lua", consts:1,
      longe:[["#1e2850", "#2c3a6c", "#141c3c"], ["#283260", "#3a467e", "#1a2248"]], neve:["#cfd6f2", "#8e97c8"], medio:["#1a2a30", "#283c44", "#101c22"], nuvem:"#8a90c0", nuvemA:.16,
      chao:["#6a8a3a", "#88aa52", "#4c6a28"], flores:["#ffd257", "#ff8a4a"], vida:{ vaga:8, cadente:1, brasa:8 } },
    pais: { ceu:[[0, "#2c4a7a"], [.35, "#5a7aa8"], [.62, "#c89a6a"], [.82, "#f2b85a"], [1, "#ffe0a0"]], estrelas:.15, astro:"sol",
      longe:[["#5a6a8a", "#7484a4", "#44526e"], ["#7a7a80", "#96969a", "#5e5e66"]], neve:["#ffe6c4", "#c8b090"], medio:["#4a5a3a", "#62744c", "#36442a"], nuvem:"#ffd8a8", nuvemA:.5,
      chao:["#7a9a3c", "#9cbc58", "#5a7a2a"], flores:["#ffd257", "#ffffff", "#ff9a4a"], vida:{ vaga:0, passaro:1, folha:6, cadente:0 } },
    brasil: { ceu:[[0, "#0a3a8a"], [.4, "#1a5ab8"], [.7, "#4a90d8"], [.88, "#9cc8ee"], [1, "#e8f4c8"]], estrelas:.2, astro:"sol",
      longe:[["#1f6a4a", "#2c8a60", "#165238"], ["#2a7a40", "#3a9a54", "#1e5e30"]], neve:["#e8ffd8", "#8ac8a0"], medio:["#1c6030", "#2a7c42", "#134a24"], nuvem:"#ffffff", nuvemA:.8,
      chao:["#2fa040", "#52c860", "#1f7a30"], flores:["#ffdf00", "#ffffff", "#ffdf00", "#3a7aff"], vida:{ vaga:0, passaro:1, folha:0, cadente:0 } },
    criancas: { ceu:[[0, "#3a9ae8"], [.4, "#6ab8f2"], [.7, "#a8dcf8"], [.88, "#d8f2fa"], [1, "#fff6c8"]], estrelas:0, astro:"sol",
      longe:[["#8ac0e0", "#a8d4ee", "#6ea8cc"], ["#9ad4a8", "#b6e6c0", "#7ebc8c"]], neve:["#ffffff", "#c8e4f4"], medio:["#5ab85a", "#78d074", "#44a046"], nuvem:"#ffffff", nuvemA:.9,
      chao:["#6ad04a", "#90ea6c", "#4eac34"], flores:["#ff5a5a", "#ffd257", "#5ab8ff", "#c07aff", "#ff8ad0"], vida:{ vaga:0, passaro:1, folha:0, cadente:0 } },
    halloween: { ceu:[[0, "#0a0614"], [.35, "#1c0c30"], [.6, "#3a1450"], [.8, "#6a2848"], [1, "#c05a28"]], estrelas:.5, astro:"lua",
      longe:[["#201430", "#2e1e44", "#160c22"], ["#2a1838", "#3a244c", "#1c1028"]], neve:["#8a78a8", "#54446c"], medio:["#120e18", "#1e1826", "#0a080e"], nuvem:"#5a4870", nuvemA:.35,
      chao:["#4a5a30", "#627444", "#34421f"], flores:["#ff8a2a", "#c07aff"], vida:{ vaga:5, morcego:1, cadente:0 }, neblina:1 } };

  /* ---------- enfeites do chão (desenhados na camada da frente do cenário; T = { P, U, W, H } do v9) ---------- */
  const semente = (a, b) => { let n = (a * 374761393 + b * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  const mastro = (g, T, x, chao, alt, cor = "#6b4424") => T.P(g, x, chao - alt, T.U, alt, cor);
  // um varal entre dois mastros, com bandeirinhas ou luzes penduradas
  function varal(g, k, T, chao, x0, x1, alt, cores, luzes) { const { P, U } = T; mastro(g, T, x0, chao, alt); mastro(g, T, x1, chao, alt);
    for (let x = x0, i = 0; x <= x1; x += U * 4, i++) { const f = (x - x0) / Math.max(1, x1 - x0), y = chao - alt + Math.round(Math.sin(f * Math.PI) * 5) * U; P(g, x, y, U * 4, U, "#3a2a1e");
      if (luzes) { if (i % 2) k.pisca.push({ x:x + U, y:y + U * 2 - chao, cor:cores[i % cores.length], ph:i * 1.3 }); }
      else { const c = cores[i % cores.length]; P(g, x + U, y + U, U * 3, U, c); P(g, x + U, y + U * 2, U * 2, U, c); P(g, x + U * 2, y + U * 3, U, U, c); } } }
  function ovo(g, T, x, chao, c1, c2) { const { P, U } = T; P(g, x + U, chao - U * 5, U * 2, U, c1); P(g, x, chao - U * 4, U * 4, U * 3, c1); P(g, x + U, chao - U, U * 2, U, c1); P(g, x, chao - U * 3, U * 4, U, c2); P(g, x + U, chao - U * 5, U, U, "#ffffff"); }
  function coracao(g, T, x, y, c, s = 1) { const { P, U } = T, u = U * s; P(g, x, y, u * 2, u, c); P(g, x + u * 3, y, u * 2, u, c); P(g, x - u, y + u, u * 7, u * 2, c); P(g, x, y + u * 3, u * 5, u, c); P(g, x + u, y + u * 4, u * 3, u, c); P(g, x + u * 2, y + u * 5, u, u, c); P(g, x, y + u, u, u, "#ffffff"); }
  function abobora(g, k, T, x, chao, s = 1) { const { P, U } = T, u = U * s; P(g, x + u, chao - u * 6, u * 6, u, "#d9661a"); P(g, x, chao - u * 5, u * 8, u * 4, "#ff8a2a"); P(g, x + u, chao - u, u * 6, u, "#d9661a"); P(g, x + u * 3, chao - u * 8, u * 2, u * 2, "#3d6a1f");
    [1, 3, 5].forEach(a => P(g, x + u * a + u, chao - u * 5, u, u * 4, "#e6741f")); P(g, x + u * 2, chao - u * 4, u, u, "#2a1206"); P(g, x + u * 5, chao - u * 4, u, u, "#2a1206"); P(g, x + u * 2, chao - u * 2, u * 4, u, "#2a1206");
    k.pisca.push({ x:x + u * 3, y:-u * 3, cor:"#ffd257", ph:x * .1 }); k.pisca.push({ x:x + u * 4, y:-u * 3, cor:"#ffb020", ph:x * .1 + 1.4 }); }
  function balao(g, T, x, y, c) { const { P, U } = T; P(g, x + U, y, U * 3, U, c); P(g, x, y + U, U * 5, U * 3, c); P(g, x + U, y + U * 4, U * 3, U, c); P(g, x + U, y + U, U, U, "#ffffff"); P(g, x + U * 2, y + U * 5, U, U * 7, "#d8d0c0"); }
  // os enfeites pequenos são desenhados em dobro (pixel de 4 em vez de 2) pra aparecerem ao lado do bicho: tudo dentro de "grande" usa metade da largura
  function grande(g, k, chao, livre, T, fn) { const k2 = { pisca:{ push:o => k.pisca.push({ ...o, x:o.x * 2, y:o.y * 2 }) } };
    g.save(); g.translate(0, chao); g.scale(2, 2); g.translate(0, -chao); try { fn(k2, x => livre(x * 2), { ...T, W:T.W / 2 }); } finally { g.restore(); } }
  /* onde tem lugar livre no chão (a cabana fica à esquerda, o buraco no meio e a cerca logo depois dele):
     tela larga: 0.02–0.07 · 0.21–0.26 · 0.39–0.44 · 0.70–0.98      celular: 0.27–0.33 · 0.68–0.98 */
  const DECOR = {
    carnaval(g, k, chao, estreito, livre, T) { const { P, U, W } = T, em = f => Math.round(W * f / U) * U, CORES = ["#ff5fa2", "#ffd257", "#5ad1e6", "#b58cff", "#7fd05f", "#ff8a4a"];
      varal(g, k, T, chao, em(estreito ? .66 : .57), em(.98), U * 22, CORES, true);
      for (let i = 0; i < 46; i++) { const x = Math.round(semente(i, 3) * W / U) * U; if (livre(x)) P(g, x, chao - U - Math.round(semente(i, 4) * 2) * U, U, U, CORES[i % CORES.length]); }   // confete no chão
      grande(g, k, chao, livre, T, (k, livre, T) => { const { P, U, W } = T, em = f => Math.round(W * f / U) * U;
        const xs = em(estreito ? .72 : .74); P(g, xs, chao - U * 9, U * 9, U * 9, "#f2f2f2"); [0, 3, 6].forEach((a, i) => P(g, xs + a * U, chao - U * 7, U * 3, U * 5, CORES[i])); P(g, xs - U, chao - U * 10, U * 11, U * 2, "#c9a24a"); P(g, xs - U, chao - U, U * 11, U, "#c9a24a");   // o surdo
        const xe = em(estreito ? .9 : .86); mastro(g, T, xe + U * 3, chao, U * 15); P(g, xe, chao - U * 19, U * 7, U * 4, "#b58cff"); P(g, xe + U, chao - U * 18, U, U, "#1a120c"); P(g, xe + U * 5, chao - U * 18, U, U, "#1a120c"); P(g, xe - U, chao - U * 21, U * 2, U * 3, "#ff5fa2"); P(g, xe + U * 6, chao - U * 21, U * 2, U * 3, "#ffd257"); P(g, xe + U * 3, chao - U * 21, U, U * 2, "#5ad1e6"); }); },   // estandarte com máscara e plumas
    pascoa(g, k, chao, estreito, livre, T) { const C = [["#ffb3d1", "#ff7aa8"], ["#fff3a8", "#ffb020"], ["#c9b6ff", "#8a6ae0"], ["#9fe0ff", "#3a9ae8"], ["#b9f0a0", "#58b04a"]];
      grande(g, k, chao, livre, T, (k, livre, T) => { const { P, U, W } = T, em = f => Math.round(W * f / U) * U;
        (estreito ? [.29, .7, .94] : [.03, .22, .4, .71, .79, .95]).forEach((f, i) => ovo(g, T, em(f), chao, C[i % C.length][0], C[i % C.length][1]));
        const xc = em(estreito ? .84 : .88); P(g, xc, chao - U * 6, U * 6, U * 6, "#ffffff"); P(g, xc + U, chao - U * 9, U * 4, U * 4, "#ffffff"); P(g, xc + U, chao - U * 14, U, U * 5, "#ffffff"); P(g, xc + U * 4, chao - U * 14, U, U * 5, "#ffffff");   // o coelho
        P(g, xc + U, chao - U * 13, U, U * 3, "#ffc2d6"); P(g, xc + U * 4, chao - U * 13, U, U * 3, "#ffc2d6"); P(g, xc + U * 2, chao - U * 8, U, U, "#1a120c"); P(g, xc + U * 4, chao - U * 8, U, U, "#1a120c"); P(g, xc + U * 3, chao - U * 7, U, U, "#ff7aa8"); P(g, xc + U * 6, chao - U * 3, U * 2, U * 2, "#f2f2f2");
        P(g, xc - U * 9, chao - U * 4, U * 6, U * 4, "#a8743a"); P(g, xc - U * 10, chao - U * 5, U * 8, U, "#c9945a"); [["#ffb3d1", 0], ["#fff3a8", 2], ["#9fe0ff", 4]].forEach(([c, a]) => P(g, xc - U * 9 + a * U, chao - U * 6, U * 2, U * 2, c)); }); },   // cesta com ovos
    maes(g, k, chao, estreito, livre, T) { const F = ["#ff7aa8", "#ff5a7a", "#ffc2d6", "#ffffff", "#ffd257"];
      grande(g, k, chao, livre, T, (k, livre, T) => { const { P, U, W } = T, em = f => Math.round(W * f / U) * U;
        (estreito ? [.28, .92] : [.215, .395, .72, .93]).forEach((f, i) => { const x = em(f); P(g, x, chao - U * 5, U * 7, U * 5, "#b5673a"); P(g, x - U, chao - U * 6, U * 9, U, "#d08a52");   // vaso
          [0, 2, 4, 6].forEach((a, j) => { P(g, x + a * U, chao - U * (10 + (j % 2) * 3), U, U * (4 + (j % 2) * 3), "#3d8a37"); P(g, x + a * U - U, chao - U * (12 + (j % 2) * 3), U * 3, U * 3, F[(i + j) % F.length]); P(g, x + a * U, chao - U * (11 + (j % 2) * 3), U, U, "#ffd257"); }); });
        const xh = em(estreito ? .78 : .825); mastro(g, T, xh + U * 3, chao, U * 12); coracao(g, T, xh, chao - U * 20, "#ff5a7a", 1.5); }); },
    namorados(g, k, chao, estreito, livre, T) { const { U, W } = T, em0 = f => Math.round(W * f / U) * U;
      varal(g, k, T, chao, em0(estreito ? .66 : .57), em0(.98), U * 24, ["#ff5a8a", "#ff9ac0", "#ffd0e0"], true);
      grande(g, k, chao, livre, T, (k, livre, T) => { const { P, U, W } = T, em = f => Math.round(W * f / U) * U;
        const xb = em(estreito ? .7 : .76); P(g, xb, chao - U * 5, U * 18, U * 2, "#7a4a2a"); P(g, xb, chao - U * 10, U * 18, U, "#7a4a2a"); P(g, xb, chao - U * 8, U * 18, U, "#8f5a34"); [1, 16].forEach(a => P(g, xb + a * U, chao - U * 10, U, U * 10, "#5a3620"));   // banco
        coracao(g, T, xb + U * 6, chao - U * 18, "#ff5a8a", 1); k.pisca.push({ x:xb + U * 9, y:-U * 15, cor:"#ffd0e0", ph:.7 });
        (estreito ? [.3] : [.225, .41, .95]).forEach((f, i) => { const x = em(f); mastro(g, T, x, chao, U * 12, "#3a2a3a"); P(g, x - U * 2, chao - U * 16, U * 5, U * 4, "#ff9ac0"); P(g, x - U, chao - U * 17, U * 3, U, "#c8487a"); k.pisca.push({ x, y:-U * 14, cor:"#fff0c0", ph:i * 2.1 }); }); }); },   // lanternas
    junina(g, k, chao, estreito, livre, T) { const { U, W } = T, em0 = f => Math.round(W * f / U) * U, CORES = ["#ff5a5a", "#ffd257", "#5ab8ff", "#7fd05f", "#ff8ad0", "#ff8a4a"];
      varal(g, k, T, chao, em0(.02), em0(estreito ? .34 : .36), U * 26, CORES, false); varal(g, k, T, chao, em0(estreito ? .66 : .64), em0(.98), U * 26, CORES, false);   // bandeirinhas dos dois lados (o buraco do meio fica livre)
      grande(g, k, chao, livre, T, (k, livre, T) => { const { P, U, W } = T, em = f => Math.round(W * f / U) * U;
        const xf = em(estreito ? .8 : .82); P(g, xf - U * 4, chao - U * 2, U * 12, U * 2, "#5a3620"); P(g, xf - U * 2, chao - U * 4, U * 8, U * 2, "#6b4424"); P(g, xf - U * 3, chao - U * 3, U * 2, U, "#3a2414"); P(g, xf + U * 5, chao - U * 3, U * 2, U, "#3a2414");   // lenha
        P(g, xf - U, chao - U * 9, U * 6, U * 5, "#e8621c"); P(g, xf, chao - U * 12, U * 4, U * 4, "#ff9a2e"); P(g, xf + U, chao - U * 14, U * 2, U * 3, "#ffe08a");   // fogo
        [[1, 15, "#ffe08a"], [3, 17, "#ff9a2e"], [0, 12, "#ffd257"], [4, 13, "#ff7a2a"], [2, 19, "#ffd257"]].forEach(([a, b, c], i) => k.pisca.push({ x:xf + a * U, y:-U * b, cor:c, ph:i * 1.9 }));
        if (!estreito) { const xm = em(.21); P(g, xm, chao - U * 6, U * 12, U * 6, "#c9a24a"); P(g, xm - U, chao - U * 7, U * 14, U, "#8a6a2a"); [1, 5, 9].forEach((a, i) => P(g, xm + a * U, chao - U * 9, U * 2, U * 2, ["#ffd257", "#f2f2f2", "#c8743a"][i]));   // barraca de comida
          P(g, xm, chao - U * 14, U, U * 7, "#6b4424"); P(g, xm + U * 11, chao - U * 14, U, U * 7, "#6b4424"); for (let a = 0; a < 12; a += 2) P(g, xm + a * U, chao - U * 16, U * 2, U * 2, a % 4 ? "#f2f2f2" : "#ff5a5a"); } }); },
    pais(g, k, chao, estreito, livre, T) {
      grande(g, k, chao, livre, T, (k, livre, T) => { const { P, U, W } = T, em = f => Math.round(W * f / U) * U;
        const xp = em(estreito ? .84 : .86); mastro(g, T, xp + U * 6, chao, U * 11); P(g, xp, chao - U * 21, U * 13, U * 11, "#8f5a34"); P(g, xp + U, chao - U * 20, U * 11, U * 9, "#c9945a");   // placa com gravata
        P(g, xp + U * 5, chao - U * 19, U * 3, U * 2, "#2a4a8a"); P(g, xp + U * 6, chao - U * 17, U, U, "#2a4a8a"); P(g, xp + U * 5, chao - U * 16, U * 3, U * 3, "#3a62b0"); P(g, xp + U * 6, chao - U * 13, U, U, "#3a62b0");
        const xc = em(estreito ? .7 : .74); P(g, xc, chao - U * 6, U * 7, U * 6, "#f2f2f2"); P(g, xc + U * 7, chao - U * 5, U * 2, U, "#f2f2f2"); P(g, xc + U * 8, chao - U * 4, U, U * 2, "#f2f2f2"); P(g, xc + U * 7, chao - U * 2, U * 2, U, "#f2f2f2"); P(g, xc + U, chao - U * 6, U * 5, U, "#5a3620");   // caneca de café
        [[1, 9], [3, 11], [5, 9], [2, 13], [4, 14]].forEach(([a, b], i) => k.pisca.push({ x:xc + a * U, y:-U * b, cor:"#d8d0c8", ph:i * 1.5 }));
        (estreito ? [.3] : [.225, .41, .96]).forEach(f => { const x = em(f); P(g, x + U, chao - U * 9, U, U * 3, "#ffd257"); P(g, x - U, chao - U * 8, U * 5, U, "#ffd257"); P(g, x, chao - U * 7, U * 3, U, "#ffd257"); P(g, x, chao - U * 6, U, U, "#ffd257"); P(g, x + U * 2, chao - U * 6, U, U, "#ffd257"); mastro(g, T, x + U, chao, U * 5, "#8a6a2a"); }); }); },   // estrelas em hastes
    brasil(g, k, chao, estreito, livre, T) { const { U, W } = T, em0 = f => Math.round(W * f / U) * U, VA = ["#1f9a3a", "#ffdf00", "#1f9a3a", "#ffdf00", "#2a5ad8"];
      varal(g, k, T, chao, em0(.02), em0(estreito ? .34 : .36), U * 24, VA, false); varal(g, k, T, chao, em0(estreito ? .66 : .64), em0(.98), U * 24, VA, false);
      grande(g, k, chao, livre, T, (k, livre, T) => { const { P, U, W } = T, em = f => Math.round(W * f / U) * U;
        const xf = em(estreito ? .72 : .8); mastro(g, T, xf, chao, U * 21, "#d8d8d8"); P(g, xf + U, chao - U * 21, U * 20, U * 13, "#1f9a3a");   // a bandeira
        for (let i = 0; i < 6; i++) { P(g, xf + U * (10 - i * 1.5), chao - U * (20 - i), U * (2 + i * 3), U, "#ffdf00"); P(g, xf + U * (10 - i * 1.5), chao - U * (10 + i), U * (2 + i * 3), U, "#ffdf00"); } P(g, xf + U * 2, chao - U * 15, U * 18, U, "#ffdf00");
        P(g, xf + U * 8, chao - U * 18, U * 6, U * 6, "#2a3a9a"); P(g, xf + U * 9, chao - U * 19, U * 4, U * 8, "#2a3a9a"); P(g, xf + U * 8, chao - U * 15, U * 6, U, "#ffffff"); }); },
    criancas(g, k, chao, estreito, livre, T) { const C = ["#ff5a5a", "#ffd257", "#5ab8ff", "#c07aff", "#7fd05f", "#ff8ad0"];
      if (!estreito) { const { P, U, W } = T, xp = Math.round(W * .43 / U) * U; P(g, xp, chao - U * 36, U * 6, U * 6, "#ff8ad0"); P(g, xp + U, chao - U * 35, U * 4, U * 4, "#ffd257"); for (let i = 0; i < 6; i++) P(g, xp + U * 3 + i * U, chao - U * (30 - i * 2), U, U * 2, "#f2f2f2"); }   // pipa
      grande(g, k, chao, livre, T, (k, livre, T) => { const { P, U, W } = T, em = f => Math.round(W * f / U) * U;
        (estreito ? [.29, .7, .95] : [.03, .22, .4, .71, .9, .96]).forEach((f, i) => balao(g, T, em(f), chao - U * (12 + (i % 3) * 3), C[i % C.length]));
        const xb = em(estreito ? .8 : .78); [["#ff5a5a", 0, 0], ["#5ab8ff", 6, 0], ["#ffd257", 3, 6]].forEach(([c, a, b]) => { P(g, xb + a * U, chao - U * (6 + b), U * 6, U * 6, c); P(g, xb + a * U, chao - U * (6 + b), U * 6, U, "#ffffff55"); P(g, xb + a * U + U * 2, chao - U * (4 + b), U * 2, U * 3, "#ffffff"); });   // blocos de montar
        if (!estreito) { const xc = em(.85); mastro(g, T, xc, chao, U * 16, "#d8d0c0"); [["#ff5a5a", -4, -20], ["#ffd257", 1, -20], ["#5ab8ff", -4, -16], ["#7fd05f", 1, -16]].forEach(([c, a, b]) => P(g, xc + a * U, chao + b * U, 4 * U, 4 * U, c)); P(g, xc - U, chao - U * 17, U * 2, U * 2, "#ffffff"); } }); },   // catavento
    halloween(g, k, chao, estreito, livre, T) {
      grande(g, k, chao, livre, T, (k, livre, T) => { const { P, U, W } = T, em = f => Math.round(W * f / U) * U;
        (estreito ? [[.29, 1], [.7, 1], [.9, 1]] : [[.03, 1], [.215, 1], [.705, 1.5], [.945, 1]]).forEach(([f, s]) => abobora(g, k, T, em(f), chao, s));
        (estreito ? [.8] : [.76, .9]).forEach(f => { const x = em(f); P(g, x, chao - U * 9, U * 7, U * 9, "#8a8698"); P(g, x + U, chao - U * 11, U * 5, U * 2, "#8a8698"); P(g, x + U * 3, chao - U * 8, U, U * 5, "#55525e"); P(g, x + U * 2, chao - U * 7, U * 3, U, "#55525e"); });   // lápides
        if (!estreito) { const xa = em(.835); P(g, xa, chao - U * 20, U * 3, U * 20, "#3a2a40"); [[-8, -16, 9, 2], [3, -13, 9, 2], [-6, -21, 2, 6], [10, -18, 2, 6], [-10, -19, 3, 2], [3, -21, 2, 5]].forEach(([a, b, w, h]) => P(g, xa + a * U, chao + b * U, w * U, h * U, "#3a2a40"));   // árvore seca
          const xc = em(.4); P(g, xc, chao - U * 7, U * 10, U * 6, "#2a2434"); P(g, xc - U, chao - U * 8, U * 12, U, "#4a4258"); P(g, xc + U, chao - U, U * 2, U, "#2a2434"); P(g, xc + U * 7, chao - U, U * 2, U, "#2a2434"); P(g, xc + U, chao - U * 9, U * 8, U, "#58d05a");   // caldeirão borbulhando
          [[2, 11, "#8af08a"], [5, 13, "#58d05a"], [7, 10, "#b8ffb0"], [4, 16, "#58d05a"]].forEach(([a, b, c], i) => k.pisca.push({ x:xc + a * U, y:-U * b, cor:c, ph:i * 1.6 })); } }); } };

  /* ---------- partículas no céu (chamado pelo "vida" do v9, com o céu já no lugar: y de -zona até 0) ---------- */
  const PART = { carnaval:"confete", criancas:"confete", namorados:"coracao", maes:"coracao", pascoa:"petala", junina:"baloes", brasil:"confete2", halloween:"folhaSeca", pais:"" };
  const CONFETE = ["#ff5fa2", "#ffd257", "#5ad1e6", "#b58cff", "#7fd05f", "#ff8a4a"];
  function vida(ctx, nome, T) { const tipo = PART[nome]; if (!tipo) return; const { P, U, W, zona, t, h } = T, R = (x, y, w, hh, c) => P(ctx, Math.round(x / U) * U, Math.round(y / U) * U, w, hh, c);
    if (tipo === "confete" || tipo === "confete2") { const cores = tipo === "confete2" ? ["#1f9a3a", "#ffdf00", "#2a5ad8", "#ffffff"] : CONFETE;
      for (let i = 0; i < 46; i++) { const p = ((t * (.05 + h(i, 81) * .06) + h(i, 82)) % 1), x = (h(i, 83) * W + Math.sin(t * 1.3 + i) * U * 9) % W, y = -zona + p * zona; ctx.globalAlpha = .9; R(x, y, (i + Math.floor(t * 6)) % 2 ? U * 2 : U, U, cores[i % cores.length]); } }
    else if (tipo === "coracao") for (let i = 0; i < 16; i++) { const p = ((t * (.03 + h(i, 84) * .03) + h(i, 85)) % 1), x = (h(i, 86) * W + Math.sin(t * .8 + i * 1.7) * U * 10) % W, y = -p * zona * .9 - U * 6, c = i % 2 ? "#ff5a8a" : "#ffb0c8"; ctx.globalAlpha = .85 * (1 - p * .7);
      R(x, y, U, U, c); R(x + U * 2, y, U, U, c); R(x - U, y + U, U * 5, U, c); R(x, y + U * 2, U * 3, U, c); R(x + U, y + U * 3, U, U, c); }
    else if (tipo === "petala") for (let i = 0; i < 26; i++) { const p = ((t * (.04 + h(i, 87) * .04) + h(i, 88)) % 1), x = p * (W + 80) - 40, y = -zona * (.15 + h(i, 89) * .7) + Math.sin(p * 16 + i) * U * 8 + p * zona * .2; ctx.globalAlpha = .85; R(x, y, U * 2, U, i % 3 ? "#ffc2d6" : "#ffffff"); }
    else if (tipo === "baloes") for (let i = 0; i < 5; i++) { const p = ((t * (.012 + h(i, 90) * .01) + h(i, 91)) % 1), x = h(i, 92) * W + Math.sin(t * .4 + i) * U * 12, y = -U * 20 - p * zona * .8, c = CONFETE[i % 6]; ctx.globalAlpha = .95 * (1 - p * .5);   // balão junino subindo
      R(x, y, U * 4, U, c); R(x - U, y + U, U * 6, U * 4, c); R(x, y + U * 5, U * 4, U, c); R(x + U, y + U * 6, U * 2, U, "#ffd257"); R(x, y + U * 2, U * 4, U, "#ffffff"); }
    else if (tipo === "folhaSeca") for (let i = 0; i < 14; i++) { const p = ((t * (.05 + h(i, 93) * .05) + h(i, 94)) % 1), x = p * (W + 80) - 40, y = -zona * (.1 + h(i, 95) * .6) + Math.sin(p * 18 + i) * U * 9 + p * zona * .3; ctx.globalAlpha = .8; R(x, y, U * 2, U, i % 2 ? "#c05a28" : "#8a4a1e"); }
    ctx.globalAlpha = 1; }

  /* ---------- as cores da cena dos modos novos (js/palco.js) e os enfeites que passam por cima dela ---------- */
  const corDe = (b, t) => { const c = b.ceu; return c[Math.min(c.length - 1, Math.round(t * (c.length - 1)))][1]; };
  function ativo() { if (forcado()) return forcado(); try { if ((window.ANONOVO || {}).on) return "anonovo"; if ((window.NATAL || {}).tela) return "natal"; } catch (e) {} return hoje(); }
  function palco() { const id = ativo(); if (!id) return null; let b = BIO[id]; try { if (!b && window.V9 && V9.bio) b = V9.bio(id); } catch (e) {} if (!b) return null;
    const neve = id === "natal", noite = b.astro === "lua" ? 1 : 0;
    return { id, ceu:[corDe(b, 0), corDe(b, .34), corDe(b, .67), corDe(b, 1)], sol:noite ? "#f3f0dc" : "#fff1a8", morro:[b.longe[1][1], b.longe[0][0]], arvore:[b.medio[0], b.medio[1], "#3a2a1e"],
      grama:neve ? ["#e8f0fa", "#ffffff", "#bccce4"] : [b.chao[0], b.chao[1], b.chao[2]], terra:["#8a5a34", "#74492a", "#9c6a3e"], pedra:["#55525e", "#444150", "#6a6676"], noite }; }
  const h2 = (a, b) => semente(a, b);
  function enfeita(g, W, y0, t, u, mov) { const id = ativo(); if (!id) return; const s = t / 1000, R = (x, y, w, hh, c) => { g.fillStyle = c; g.fillRect(Math.round(x / u) * u, Math.round(y / u) * u, w, hh); };
    // um varal de bandeirinhas (ou de luzes) de ponta a ponta, no alto
    const VARAL = { junina:[["#ff5a5a", "#ffd257", "#5ab8ff", "#7fd05f", "#ff8ad0"], 0], carnaval:[CONFETE, 1], brasil:[["#1f9a3a", "#ffdf00", "#2a5ad8"], 0], natal:[["#ff4a4a", "#ffd257", "#5ad15a", "#5ab8ff"], 1], anonovo:[["#ffd257", "#fff1a8", "#ffffff"], 1], namorados:[["#ff5a8a", "#ffb0c8"], 1], criancas:[CONFETE, 0] }[id];
    if (VARAL) { const [cores, luz] = VARAL, yb = y0 * .34; for (let x = 0, i = 0; x < W; x += u * 5, i++) { const y = yb + Math.sin(x / W * Math.PI * 3) * u * 4; R(x, y, u * 5, u, "#3a2a1e"); const c = cores[i % cores.length];
        if (luz) { g.globalAlpha = mov ? .45 + .55 * Math.abs(Math.sin(s * 2.2 + i * 1.3)) : 1; R(x + u * 2, y + u, u * 2, u * 2, c); g.globalAlpha = 1; } else { R(x + u, y + u, u * 3, u, c); R(x + u, y + u * 2, u * 2, u, c); R(x + u * 2, y + u * 3, u, u, c); } } }
    if (!mov) return;
    const tipo = id === "natal" ? "neve" : id === "anonovo" ? "confete" : PART[id];
    if (tipo === "neve") for (let i = 0; i < 50; i++) { const p = ((s * (.05 + h2(i, 1) * .05) + h2(i, 2)) % 1); g.globalAlpha = i % 2 ? .5 : .9; R((h2(i, 3) * W + Math.sin(s + i) * u * 6) % W, p * y0, i % 2 ? u : u * 2, i % 2 ? u : u * 2, "#ffffff"); }
    else if (tipo === "confete" || tipo === "confete2") { const cores = tipo === "confete2" ? ["#1f9a3a", "#ffdf00", "#2a5ad8", "#ffffff"] : CONFETE; for (let i = 0; i < 40; i++) { const p = ((s * (.06 + h2(i, 4) * .06) + h2(i, 5)) % 1); g.globalAlpha = .9; R((h2(i, 6) * W + Math.sin(s * 1.3 + i) * u * 8) % W, p * y0, (i + Math.floor(s * 6)) % 2 ? u * 2 : u, u, cores[i % cores.length]); } }
    else if (tipo === "coracao") for (let i = 0; i < 12; i++) { const p = ((s * (.04 + h2(i, 7) * .03) + h2(i, 8)) % 1), x = (h2(i, 9) * W + Math.sin(s * .8 + i) * u * 8) % W, y = y0 * (1 - p), c = i % 2 ? "#ff5a8a" : "#ffb0c8"; g.globalAlpha = .8 * (1 - p * .6); R(x, y, u, u, c); R(x + u * 2, y, u, u, c); R(x - u, y + u, u * 5, u, c); R(x, y + u * 2, u * 3, u, c); R(x + u, y + u * 3, u, u, c); }
    else if (tipo === "petala" || tipo === "folhaSeca") for (let i = 0; i < 20; i++) { const p = ((s * (.05 + h2(i, 10) * .05) + h2(i, 11)) % 1); g.globalAlpha = .85; R(p * (W + 60) - 30, y0 * (.1 + h2(i, 12) * .7) + Math.sin(p * 16 + i) * u * 6, u * 2, u, tipo === "petala" ? (i % 3 ? "#ffc2d6" : "#ffffff") : (i % 2 ? "#c05a28" : "#8a4a1e")); }
    else if (tipo === "baloes") for (let i = 0; i < 4; i++) { const p = ((s * (.02 + h2(i, 13) * .01) + h2(i, 14)) % 1), x = h2(i, 15) * W, y = y0 * (.9 - p * .9), c = CONFETE[i % 6]; g.globalAlpha = .9 * (1 - p * .4); R(x, y, u * 4, u, c); R(x - u, y + u, u * 6, u * 4, c); R(x, y + u * 5, u * 4, u, c); R(x + u, y + u * 6, u * 2, u, "#ffd257"); }
    g.globalAlpha = 1; }

  return FERIADOS_LIGADO ? { ids, hoje, forcado, ativo, em, pascoa, bio:BIO, decor:DECOR, vida, palco, enfeita, DATAS } : { ids:[], hoje:() => null, forcado:() => null, ativo:() => null, bio:{}, decor:{}, vida() {}, palco:() => null, enfeita() {} };
})();
