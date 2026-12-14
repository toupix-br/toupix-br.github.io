/* 14/12 (pedido do quito): DESAFIO ACADÊMICO — a correção das respostas
   A resposta só vale se for "aquilo mesmo", mas com uma colher de chá pra erro de digitação pequeno:
   - não liga pra acento, maiúscula, pontuação, hífen e artigo no começo ("a falange distal" = "falange distal");
   - quanto maior a palavra, mais erros de letra ela aceita (palavra curta tem que ser exata):
       até 5 letras: nenhum · 6 a 8: 1 · 9 a 13: 2 · 14 ou mais: 3   (trocar duas letras vizinhas de lugar conta 1)
   - e cada palavra tem que bater sozinha também (no máximo 1 erro numa palavra curta; letra sozinha tem que ser exata);
   - NUNCA aceita se o que a pessoa escreveu é (ou está mais perto de) outro termo da matéria:
       "quino" não vale "quimo"; "meiose" não vale "mitose"; "uretra" não vale "ureter".
     Os "rivais" são todas as respostas da mesma matéria + a lista PARECIDOS abaixo.
   - resposta com número (ano, conta, valor) tem que ser o número exato ("0,5" = "0.5" = "1/2" só se a pergunta listar).
   Uso: ACAD_CONFERE.aceita(textoDigitado, ["resposta", "outra forma"], rivais) -> { ok, exata, quase } */
(function () {
  const ROMANO = { i: "1", ii: "2", iii: "3", iv: "4", vi: "6", vii: "7", viii: "8", ix: "9", xi: "11", xii: "12", xiv: "14", xv: "15", xvi: "16" };
  const ARTIGOS = new Set(["o", "a", "os", "as", "um", "uma", "uns", "umas", "the"]);
  function norm(s) {
    s = String(s || "").toLowerCase().replace(/²/g, "^2").replace(/³/g, "^3").replace(/π/g, "pi").replace(/ø/g, "o").replace(/æ/g, "ae").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[‐-―−]/g, "-");
    s = s.replace(/(\d),(\d)/g, "$1.$2");                        // 0,5 -> 0.5
    s = s.replace(/(^|[\s=])-\s?(?=[\da-z])/g, "$1~");             // sinal de menos na frente fica ("-70", "-sen x")
    s = s.replace(/[^a-z0-9.\/+\-^=~ ]+/g, " ").replace(/\s*=\s*/g, "=").replace(/-/g, " ").replace(/~/g, "-").replace(/\s+/g, " ").trim();
    const p = s.split(" "); while (p.length > 1 && ARTIGOS.has(p[0])) p.shift();
    for (let i = 1; i < p.length; i++) if (ROMANO[p[i]]) p[i] = ROMANO[p[i]];          // "dom pedro i" = "dom pedro 1"
    return p.join(" ").replace(/\.$/, "");
  }
  const temNumero = s => /\d/.test(s);
  const semEspaco = s => s.replace(/ /g, "");
  // Damerau-Levenshtein (troca de vizinhas = 1)
  function dist(a, b, teto = 99) {
    if (a === b) return 0; if (Math.abs(a.length - b.length) > teto) return teto + 1;
    const n = a.length, m = b.length; let p2 = null, p = Array.from({ length: m + 1 }, (_, j) => j);
    for (let i = 1; i <= n; i++) { const c = [i]; let menor = i;
      for (let j = 1; j <= m; j++) { const custo = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + custo);
        if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        c[j] = v; if (v < menor) menor = v; }
      if (menor > teto) return teto + 1; p2 = p; p = c; }
    return p[m];
  }
  const folga = len => len <= 5 ? 0 : len <= 8 ? 1 : len <= 13 ? 2 : 3;
  // pares que parecem erro de digitação mas são coisas diferentes (além das respostas da própria matéria)
  const PARECIDOS = ["quimo", "quilo", "mitose", "meiose", "ureter", "uretra", "sistole", "diastole", "aferente", "eferente", "hipofise", "hipotalamo",
    "genotipo", "fenotipo", "anion", "cation", "absorcao", "adsorcao", "endotermica", "exotermica", "oxidacao", "reducao", "isotopo", "isotono", "isobaro",
    "alelo", "loco", "arteria", "arteriola", "veia", "venula", "eritrocito", "leucocito", "trombocito", "linfocito", "monocito", "neutrofilo", "eosinofilo", "basofilo",
    "insulina", "inulina", "glucagon", "glicogenio", "glicose", "frutose", "galactose", "lactose", "sacarose", "maltose", "amilase", "maltase", "lactase", "lipase",
    "tripsina", "pepsina", "quimotripsina", "renina", "rennina", "ventriculo", "atrio", "vestibulo", "estribo", "bigorna", "martelo", "ulna", "umero", "radio",
    "tibia", "fibula", "femur", "patela", "carpo", "tarso", "metacarpo", "metatarso", "ilio", "ileo", "jejuno", "duodeno", "colon", "colo", "cecum", "ceco",
    "socialismo", "comunismo", "capitalismo", "feudalismo", "iluminismo", "romantismo", "realismo", "naturalismo", "parnasianismo", "simbolismo", "barroco", "arcadismo",
    "modernismo", "empirismo", "racionalismo", "idealismo", "materialismo", "estoicismo", "ceticismo", "cinismo", "existencialismo", "positivismo",
    "eletron", "proton", "neutron", "foton", "neutrino", "massa", "maca", "joule", "newton", "watt", "volt", "ohm", "ampere", "coulomb", "pascal", "hertz", "kelvin", "tesla", "weber",
    "seno", "cosseno", "tangente", "secante", "cossecante", "cotangente", "derivada", "integral", "limite", "matriz", "vetor", "escalar",
    "ion", "ions", "acido", "base", "sal", "oxido", "alcano", "alceno", "alcino", "alcool", "aldeido", "cetona", "eter", "ester", "amina", "amida",
    "fotossintese", "quimiossintese", "fermentacao", "respiracao", "transcricao", "traducao", "replicacao", "mutacao", "osmose", "difusao",
    "nefron", "neuronio", "nefrons", "neuronios", "axonio", "dendrito", "sinapse", "mielina", "melanina", "melatonina", "serotonina", "dopamina", "adrenalina", "noradrenalina",
    "cortisol", "cortisona", "aldosterona", "androgenio", "estrogenio", "progesterona", "testosterona", "ocitocina", "vasopressina", "prolactina", "tiroxina", "calcitonina",
    "pleura", "pleural", "pericardio", "peritonio", "miocardio", "endocardio", "epicardio", "traqueia", "bronquio", "bronquiolo", "alveolo", "laringe", "faringe", "esofago",
    "magma", "lava", "clima", "tempo", "latitude", "longitude", "altitude", "meridiano", "paralelo", "tropico", "equador", "litosfera", "astenosfera", "atmosfera", "hidrosfera",
    "persia", "prussia", "russia", "austria", "australia", "suecia", "suica", "gana", "guiana", "guine", "nigeria", "niger", "iran", "iraque", "eslovenia", "eslovaquia"];
  function aceita(entrada, respostas, rivais) {
    const e = norm(entrada); if (!e) return { ok: false };
    const lista = (respostas || []).map(norm).filter(Boolean);
    if (lista.includes(e) || lista.some(r => semEspaco(r) === semEspaco(e))) return { ok: true, exata: true };
    // número: tem que ser exato (ignora "x =" e unidades escritas depois)
    const puro = r => /^[\d.\/^+\-=]+$/.test(r);
    if (lista.some(temNumero)) {   // número: exato (aceita "x = 5" e unidade escrita depois: "10 %", "5 metros")
      const e2 = e.replace(/^[a-z]=/, "");
      if (lista.some(r => e2 === r || (puro(r) && e2.startsWith(r + " ")))) return { ok: true, exata: true };
      if (lista.every(puro)) return { ok: false };
    }
    let melhor = null;
    const dig = s => s.replace(/[^0-9]/g, "");
    for (const r of lista) { if (temNumero(r) && (puro(r) || dig(r) !== dig(e))) continue;
      const teto = folga(semEspaco(r).length), d = dist(e, r, teto + 1); if (d > teto || d === 0) continue;
      // palavra por palavra (mesmo número de palavras): cada uma dentro da sua folga
      const pe = e.split(" "), pr = r.split(" ");
      const fw = w => w.length >= 2 ? Math.max(1, folga(w.length)) : 0;   // palavra de 1 letra ("b", "t", "k") tem que ser exata
      if (pe.length === pr.length && pr.some((w, i) => dist(pe[i], w, fw(w) + 1) > fw(w))) continue;
      if (!melhor || d < melhor.d) melhor = { r, d };
    }
    if (!melhor) return { ok: false };
    // rival: outro termo válido igual ou tão perto quanto a resposta -> não vale
    const alvo = new Set(lista), viz = new Set([...(rivais || []).map(norm), ...PARECIDOS]);
    for (const v of viz) { if (!v || alvo.has(v)) continue; if (v === e) return { ok: false, rival: v };
      if (Math.abs(v.length - e.length) <= melhor.d && dist(e, v, melhor.d) <= melhor.d) return { ok: false, rival: v }; }
    return { ok: true, quase: true, certo: melhor.r };
  }
  window.ACAD_CONFERE = { norm, dist, aceita, folga };
})();
