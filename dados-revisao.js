/* 28/12 (pedido do quito): REVISÃO DAS PERGUNTAS. Tira do sorteio as perguntas fracas e as repetidas e junta as respostas das repetidas.
   Nada é apagado: a pergunta continua no banco com a marca "sai" (pool(), em js/perguntas.js, e a mesa da Masmorra pulam quem tem a marca).
   Assim partida aberta, coleção e quem ainda está na versão antiga continuam funcionando.
   Carrega DEPOIS do dados-varredura.js. Se ele faltar, as perguntas antigas voltam ao sorteio.
   - JUNTA: [fica, sai, texto novo, texto em inglês]. As respostas de quem sai passam pra quem fica (na raridade que tinham); se já existem, só entram os jeitos novos de escrever.
     Quando quem fica é da família de geografia, as "Com a letra X" de quem sai continuam, porque quem fica não tem as dela.
   - TIRA: saem do sorteio, com as versões "Com a letra X".
   - SEM_LETRA: a pergunta fica, mas as versões "Com a letra X" saem. */
const REVISAO = {
  junta: [
    ["continente_europe", "ge_europa"],
    ["continente_asia", "ge_asia"],
    ["continente_americas", "ge_americas", "Cite um país ou território das Américas", "Name a country or territory in the Americas"],
    ["sem_mar", "ge_semmar"],
    ["lingua_english", "ge_ingles", "Cite um país que tem o inglês como língua oficial"],
    ["lingua_french", "ge_frances", "Cite um país ou território onde o francês é língua oficial", "Name a country or territory where French is an official language"],
    ["cm_fastfood", "co_fastfood"], ["co_chocolate", "cm_chocolate"], ["mu_boyband", "mx_boy_band"], ["mx_cantor_mpb", "mpb"],
    ["mx_obra", "mx_canteiro_obra"], ["mx_grudento", "mx_gruda"], ["mx_frango", "mx_com_frango"], ["mx_historia_br", "mx_hist_brasil"],
    ["mx_sabor_bala", "mx_sabor_chiclete"], ["ovo", "mx_bicho_ovo_ave"],
  ],
  // "um bicho que põe ovo e não é ave": as aves (e a lêndea, que já é o ovo) não passam
  naoPassa: { ovo: "Galinha;Pato;Passarinho;Avestruz;Ema;Pinguim;Pombo;Papagaio;Arara;Coruja;Águia;Gavião;Urubu;Beija-flor;Codorna;Peru;Ganso;Cisne;Flamingo;Pavão;Faisão;Tucano;Canário;Periquito;Calopsita;Galo;Gaivota;Galinha Pintadinha;Piu-Piu;Pica-Pau;Pato Donald;Falcão;Corvo;Andorinha;Pardal;Bem-te-vi;Emu;Garça;Pelicano;Marreco;Galinha-d'angola;Quero-quero;João-de-barro;Seriema;Tuiuiú;Kiwi;Lêndea;Ganso dos ovos de ouro;Casuar" },
  tira: ["mx_professor_fala", "mx_banca_feira", "mx_primeiro_dia", "mx_engorda", "mx_da_fome", "mx_fruta_verao", "ge_letrabc", "ge_letramnp", "ge_letrastu",
    // estas têm uma versão melhor no dados-mais182.js
    "mx_vizinho_chato", "mx_torcedor_faz", "mx_economizar", "mx_filme_grandes_diretores", "mx_personagem_sitcom", "mx_personagem_meninas_desenho"],
  semLetra: ["mx_mae_fala", "mx_da_vergonha", "mx_coisa_de_pai", "mx_mentira_comum"],
  tiraPadrao: ["tem3"],   // "Cite uma palavra que tem OSF no meio"
  soIngles: /^letra_en_/, // país pela letra do nome em inglês: só pra quem joga em inglês
};
BANCO_CARGA.etapa(function* revisao(){
  const T = ["c","r","e","m","l","u"], porId = new Map(), info = { juntas:0, novas:0, sairam:0, faltou:[] };
  [typeof BANCO === "undefined" ? [] : BANCO, typeof BANCO2 === "undefined" ? [] : BANCO2, typeof BANCO3 === "undefined" ? [] : BANCO3, typeof GERADAS === "undefined" ? [] : GERADAS]
    .forEach(b => b.forEach(q => { if (!porId.has(q.id)) porId.set(q.id, q); }));
  const nomes = s => String(s).replace(/^~/, "").split("|").map(p => p.replace(/^=/, ""));
  const abre = Q => { const m = new Map(); T.forEach(t => (Q[t] || []).forEach((s, i) => nomes(s).forEach(n => { const k = normKey(n); if (k && !m.has(k)) m.set(k, { t, i }); }))); return m; };
  function poe(Q, m, s, t){   // devolve true se entrou uma resposta nova
    const ps = String(s).split("|"), ks = nomes(s).map(normKey), velho = ks.map(k => m.get(k)).find(Boolean), novos = ps.filter((p, i) => ks[i] && !m.has(ks[i]));
    if (velho) { if (novos.length) { Q[velho.t] = Q[velho.t].slice(); Q[velho.t][velho.i] += "|" + novos.map(p => p.replace(/^[~=]+/, "")).join("|"); ks.forEach(k => { if (k && !m.has(k)) m.set(k, velho); }); } return false; }
    Q[t] = (Q[t] || []).concat(s); const onde = { t, i:Q[t].length - 1 }; ks.forEach(k => { if (k) m.set(k, onde); }); return true; }
  for (const [fica, sai, q, en] of REVISAO.junta) { yield; const F = porId.get(fica), S = porId.get(sai); if (!F || !S) { info.faltou.push(F ? sai : fica); continue; }
    const nao = new Set((REVISAO.naoPassa[fica] || "").split(";").map(normKey)), m = abre(F), letras = new Map();
    T.forEach(t => (S[t] || []).forEach(s => { const k = normKey(nomes(s)[0]); if (nao.has(k)) return; if (!poe(F, m, s, t)) return; info.novas++;
      const c = k.replace(/^(o|a|os|as|um|uma|the)(?=[a-z]{3})/, ""), ini = nomes(s)[0].match(/^(o|a|os|as|um|uma|the)\s/i) ? c : k;
      [fica + "_l_" + ini[0], fica + "_l2_" + ini.slice(0, 2)].forEach(id => { const L = porId.get(id); if (!L) return; if (!letras.has(id)) letras.set(id, abre(L)); poe(L, letras.get(id), s, t); }); }));
    if (q) F.q = q; if (en) F.en = en; if (!F.kw && !F.fechada && S.kw) F.kw = S.kw;
    if (typeof ACERVO !== "undefined" && ACERVO[sai]) { if (!ACERVO[fica]) ACERVO[fica] = ACERVO[sai]; else if (ACERVO[fica][0] === ACERVO[sai][0]) ACERVO[fica] += ACERVO[sai][1]; }   // a lista grande de quem sai também passa
    info.juntas++; }
  const some = new Set(REVISAO.tira), geo = /^(continente|lingua)_|^sem_mar$/, semL = new Set(REVISAO.semLetra.concat(REVISAO.tira));
  REVISAO.junta.forEach(([fica, sai]) => { some.add(sai); if (!geo.test(fica)) semL.add(sai); });
  BANCO_CARGA.quando(() => { DESC.forEach(d => { const de = d.fonte && d.fonte.stop;
      if (some.has(d.id) || (de && semL.has(de)) || (d.pad && REVISAO.tiraPadrao.includes(d.pad.tp))) { d.sai = true; info.sairam++; }
      if (REVISAO.soIngles.test(d.id)) d.soEn = true; });
    if (typeof MESA_B !== "undefined") MESA_B = null;   // a lista da Masmorra pode ter sido montada antes das marcas
    window.REVISAO_INFO = info; console.info("[revisão] juntas", info.juntas, "· respostas que passaram", info.novas, "· fora do sorteio", info.sairam, info.faltou.length ? "· não achadas " + info.faltou.join(", ") : ""); });
});
