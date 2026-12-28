/* ================= O CORPO DOS DEUSES DA MASMORRA (28/12/2026, pedido do quito: "falta uma pitada maior de fluidez nos ataques") =================
   O desenho do deus é uma imagem só. Aqui ele ganha movimento: respira, toma impulso, dá o bote, passa do ponto e assenta, tudo sem nenhum quadro novo.
   Como: a imagem é cortada em fatias deitadas e cada fatia escorrega um pouco pro lado, com os pés presos no chão. O corpo entorta que nem um galho no vento.
   POSE = { x, y (andar, em alturas dele; y pra cima), e (tamanho), a (estica pra cima, + ou achata, -), c (o tronco entorta pra um lado), g (inclina reto), r (serpenteia), v (vira de lado: 1 de frente, 0 de perfil), al (0 = sumiu), corta (0 a 1: quanto dele já se desfez, dos pés pra cima) }
   ANDA[id] = como ele passeia pela sala durante a luta: [jeito, tempo de uma volta (ou de um passo) em ms, até onde vai (em larguras dele)]. Os jeitos estão em PASSO.
   MOVE[id] = o ataque dele: cada parte da pose é uma TRILHA, uma lista de [ms, valor, jeito]. O golpe pega nas toupeiras em 820 ms (IMPACTO).
     jeito = como chega naquele valor: nada = macio; "e" = arrancando (devagar e depois rápido); "o" = freando (rápido e depois devagar); "l" = sempre igual.
   Deus novo: ponha em MOVE um dos jeitos prontos (martelo, investida, ceifa, arremesso, conjura, danca, bote, raiz), com o lado pra onde ele bate (1 = direita da tela, -1 = esquerda), e em ANDA o passeio dele.
   CAMERA: na pancada a sala inteira chega perto e treme um pouco (é só o CSS dos dois canvas, não pesa). Com "menos animação" nada disso acontece. */
(function () {
  "use strict";
  const macio = t => t * t * (3 - 2 * t), JEITOS = { e: t => t * t * t, o: t => 1 - (1 - t) ** 3, l: t => t };
  // o valor da trilha no instante f
  const trilha = (L, f) => { if (!L) return 0; let i = 0; while (i < L.length && L[i][0] <= f) i++; if (!i) return L[0][1]; if (i === L.length) return L[i - 1][1]; const [t0, v0] = L[i - 1], [t1, v1, j] = L[i]; return v0 + (v1 - v0) * (JEITOS[j] || macio)((f - t0) / (t1 - t0)); };
  const vezes = (L, k) => L.map(([t, v, j]) => [t, v * k, j]);

  /* ----- os jeitos de bater. s = o lado, k = a força do movimento (1 = normal) ----- */
  const martelo = (s = 1, k = 1) => ({   // cresce, segura no alto e desce com tudo
    y: vezes([[0, 0], [470, .09], [650, .11], [820, -.05, "e"], [960, -.03], [1450, 0]], k), a: vezes([[0, 0], [170, -.05], [500, .08], [670, .09], [820, -.1, "e"], [980, .045, "o"], [1200, -.018], [1480, 0]], k),
    c: vezes([[0, 0], [480, -.12], [670, -.14], [820, .15, "e"], [1010, .09], [1380, -.025], [1750, 0]], s * k), e: [[0, 1], [600, 1.02], [820, 1 + .1 * k, "e"], [1450, 1]] });
  const investida = (s = 1, k = 1) => ({   // recua, encolhe e vem pra cima de quem está jogando
    e: [[0, 1], [420, 1 - .1 * k], [600, 1 - .12 * k], [820, 1 + .26 * k, "e"], [980, 1 + .22 * k], [1500, 1]], y: vezes([[0, 0], [420, .02], [600, .025], [820, -.08, "e"], [1000, -.06], [1500, 0]], k),
    c: vezes([[0, 0], [420, -.1], [600, -.12], [820, .15, "e"], [1000, .09], [1340, -.02], [1700, 0]], s * k), a: vezes([[0, 0], [430, -.06], [680, .01], [820, .07, "e"], [960, -.05, "o"], [1220, .016], [1500, 0]], k) });
  const ceifa = (s = 1, k = 1) => ({   // torce pra um lado e varre a sala até o outro
    x: vezes([[0, 0], [460, -.07], [640, -.085], [860, .1, "e"], [1040, .11, "o"], [1600, 0]], s * k), c: vezes([[0, 0], [460, -.15], [640, -.18], [840, .2, "e"], [1040, .15], [1400, -.03], [1800, 0]], s * k),
    e: [[0, 1], [460, .97], [640, .96], [830, 1 + .13 * k, "e"], [1050, 1 + .09 * k], [1600, 1]], a: vezes([[0, 0], [460, -.04], [820, .05, "e"], [1000, -.025, "o"], [1400, 0]], k), v: [[0, 1], [500, .93], [660, .91], [780, 1, "e"], [900, .94], [1400, 1]] });
  const arremesso = (s = 1, k = 1) => ({   // joga o corpo pra trás e solta, como quem atira uma lança
    c: vezes([[0, 0], [500, -.17], [660, -.19], [800, .17, "e"], [960, .19, "o"], [1350, -.03], [1750, 0]], s * k), x: vezes([[0, 0], [500, -.05], [660, -.055], [800, .05, "e"], [1000, .05], [1500, 0]], s * k),
    a: vezes([[0, 0], [260, -.035], [620, .05], [800, -.03, "e"], [940, .02], [1300, 0]], k), e: [[0, 1], [620, .97], [800, 1 + .1 * k, "e"], [1000, 1 + .07 * k], [1500, 1]], y: vezes([[0, 0], [600, .03], [810, -.03, "e"], [1400, 0]], k) });
  const conjura = (s = 1, k = 1) => ({   // sobe no ar juntando força e solta de uma vez
    y: vezes([[0, 0], [240, -.015], [660, .1], [820, .06, "e"], [940, .075, "o"], [1650, 0]], k), a: vezes([[0, 0], [240, -.045], [640, .05], [740, .055], [820, -.07, "e"], [980, .035, "o"], [1250, -.012], [1600, 0]], k),
    e: [[0, 1], [640, .96], [740, .95], [830, 1 + .14 * k, "o"], [1100, 1 + .06 * k], [1650, 1]], c: vezes([[0, 0], [620, -.05], [820, .05, "e"], [1200, -.02], [1650, 0]], s * k) });
  const danca = (s = 1, k = 1) => ({   // balança de um lado pro outro e solta no terceiro
    c: vezes([[0, 0], [270, .1], [540, -.13], [820, .18, "e"], [1080, -.09], [1360, .04], [1700, 0]], s * k), x: vezes([[0, 0], [270, .035], [540, -.05], [820, .06, "e"], [1080, -.03], [1500, 0]], s * k),
    r: vezes([[0, 0], [400, .02], [820, .035], [1200, .015], [1700, 0]], k), a: vezes([[0, 0], [270, -.03], [540, .04], [690, -.02], [820, .06, "e"], [980, -.03, "o"], [1400, 0]], k), e: [[0, 1], [600, .97], [820, 1 + .11 * k, "e"], [1500, 1]] });
  const bote = (s = 1, k = 1) => ({   // se encolhe, treme parado e dá o bote
    a: vezes([[0, 0], [430, -.13], [640, -.15], [780, .13, "e"], [840, .15], [980, -.07, "o"], [1220, .025], [1520, 0]], k), e: [[0, 1], [430, .95], [640, .93], [830, 1 + .32 * k, "e"], [980, 1 + .26 * k], [1450, 1]],
    y: vezes([[0, 0], [430, -.01], [640, -.015], [740, .05, "o"], [830, -.1, "e"], [1000, -.08], [1500, 0]], k), c: vezes([[0, 0], [430, -.08], [640, -.1], [830, .14, "e"], [1050, .05], [1400, -.02], [1700, 0]], s * k) });
  const raiz = (s = 1, k = 1) => ({   // finca no chão, puxa a força de baixo e se abre pra cima
    a: vezes([[0, 0], [400, -.09], [600, -.1], [820, .13, "e"], [1000, .1], [1300, -.03], [1650, 0]], k), e: [[0, 1], [420, 1 - .02 * k], [820, 1 + .08 * k, "e"], [1100, 1 + .06 * k], [1650, 1]],
    c: vezes([[0, 0], [420, .05], [820, -.06, "e"], [1150, .05], [1500, -.02], [1800, 0]], s * k), r: vezes([[0, 0], [600, .006], [860, .024], [1300, .014], [1800, 0]], k) });

  /* ----- os seis que têm golpe inteiro próprio (X.ataque, em masmorra-deuses*.js): o corpo acompanha o que acontece lá ----- */
  const PROPRIO = {
    // recua com a maré, sobe na crista e desce com a onda
    poseidon: { y: [[0, 0], [240, -.03], [640, .13], [830, -.03, "e"], [1010, .08, "o"], [1240, .03], [1440, .05], [1800, 0]], c: [[0, 0], [300, .1], [620, .17], [830, -.2, "e"], [1040, -.1], [1360, .04], [1800, 0]], x: [[0, 0], [600, .05], [840, -.08, "e"], [1500, 0]], a: [[0, 0], [240, -.06], [620, .07], [830, -.07, "e"], [1000, .05, "o"], [1250, -.02], [1600, 0]], e: [[0, 1], [640, 1.03], [830, 1.12, "e"], [1500, 1]], g: [[0, 0], [620, .05], [840, -.08, "e"], [1400, 0]] },
    // gira o corpo todo pra trás, solta o escudo e o braço continua
    tyr: { c: [[0, 0], [220, .05], [560, -.2], [650, -.21], [780, .21, "e"], [940, .15], [1010, .18], [1130, -.12, "e"], [1400, .03], [1750, 0]], x: [[0, 0], [560, -.08], [650, -.085], [790, .07, "e"], [1000, .05], [1130, -.04], [1600, 0]], e: [[0, 1], [560, .94], [650, .93], [790, 1.15, "e"], [1000, 1.08], [1600, 1]], a: [[0, 0], [300, -.05], [600, .05], [790, -.05, "e"], [930, .03, "o"], [1300, 0]], v: [[0, 1], [440, .8], [600, .84], [760, 1, "e"], [1500, 1]] },
    // se abaixa, treme parado, e pula na câmera de boca aberta; a corrente puxa ele de volta
    fenrir: { a: [[0, 0], [380, -.15], [600, -.18], [740, .12, "e"], [820, .06], [1180, .05], [1420, -.08, "o"], [1600, .03], [1820, 0]], e: [[0, 1], [380, .94], [600, .9], [820, 2.05, "e"], [1160, 1.9], [1400, .9, "o"], [1600, 1.02], [1800, 1]], y: [[0, 0], [600, -.01], [700, .06, "o"], [820, -.42, "e"], [1160, -.4], [1400, .03, "o"], [1520, 0, "e"], [1900, 0]], c: [[0, 0], [600, -.07], [820, .04, "e"], [1160, 0], [1380, -.16, "o"], [1600, .04], [1850, 0]], al: [[0, 1], [830, 1], [870, 0], [1190, 0], [1260, 1], [1900, 1]] },
    // rodopia, se desfaz em cópias e se junta de novo com as cartas
    loki: { v: [[0, 1], [120, .5], [220, -.9], [320, .6], [420, -.7], [421, .7, "l"], [1250, .1], [1340, -.8], [1440, .9], [1540, 1]], y: [[0, 0], [340, .1], [430, .14], [1250, .12], [1520, 0]], a: [[0, 0], [300, .05], [430, .14], [1260, .12], [1520, -.06, "e"], [1640, .025, "o"], [1820, 0]], c: [[0, 0], [1500, .02], [1620, -.05], [1880, 0]], al: [[0, 1], [330, 1], [450, 0], [1260, 0], [1440, 1]] },
    // puxa a força da terra, e se abre inteira quando as raízes saem
    gaia: { a: [[0, 0], [360, -.12], [560, -.14], [830, .15, "e"], [1050, .11], [1360, -.04], [1700, 0]], c: [[0, 0], [360, .05], [560, .06], [830, -.07, "e"], [1050, .06], [1300, -.04], [1800, 0]], r: [[0, 0], [560, .01], [860, .035], [1300, .02], [1850, 0]], e: [[0, 1], [560, .97], [830, 1.1, "e"], [1100, 1.07], [1700, 1]] },
    // três golpes sem parar: um lado, o outro, e o último avançando em cima de todo mundo
    ares: { c: [[0, 0], [170, -.13], [330, .16, "e"], [400, .17], [540, -.18, "e"], [630, -.21], [820, .23, "e"], [980, .16], [1300, -.03], [1700, 0]], x: [[0, 0], [170, -.05], [330, .06, "e"], [540, -.07], [630, -.09], [820, .1, "e"], [1000, .08], [1600, 0]], e: [[0, 1], [170, .97], [330, 1.05], [540, 1.05], [640, .98], [820, 1.28, "e"], [980, 1.24], [1550, 1]], y: [[0, 0], [600, .03], [820, -.08, "e"], [1000, -.06], [1500, 0]], a: [[0, 0], [170, -.03], [330, .04], [450, -.02], [540, .04], [650, -.05], [820, .07, "e"], [950, -.05, "o"], [1250, 0]] }
  };

  const MOVE = {
    zeus: arremesso(1), hades: conjura(-1, 1.1), atena: arremesso(1, .8), thor: martelo(1, 1.1), anubis: bote(-1, .7), quetzal: danca(-1, 1.15), hermes: ceifa(1, 1.1), apolo: arremesso(-1), cronos: ceifa(-1), atlas: martelo(1, .8), tifao: bote(1, .8),
    odin: arremesso(-1, .7), hela: ceifa(1, .9), jorm: bote(1, .9), ra: conjura(1), osiris: raiz(-1, .8), seth: investida(-1, .8), thoth: conjura(-1, .8), amaterasu: conjura(1, .9), tsukuyomi: conjura(-1), susanoo: ceifa(-1, 1.1), raijin: martelo(-1), fujin: danca(1), izanagi: martelo(1, .7), brahma: conjura(1, .8), shiva: danca(1, .9), ganesha: martelo(-1, .7), ...PROPRIO
  };

  /* ----- o passeio: enquanto a rodada corre ele não fica parado, cada um anda do seu jeito -----
     devolve x (-1 a 1: a cena multiplica pelo espaço que a sala tem), y, e (tamanho) e o corpo acompanhando (c, g, a, r). t = o tempo de passeio em ms */
  const PI2 = Math.PI * 2, S = Math.sin, CO = Math.cos;
  const PASSO = {
    voa: (t, p) => { const w = t / p * PI2; return { x: S(w), y: .02 * S(w * 2 + .6), e: 1 + .05 * S(w + 1.9), c: .075 * CO(w - .5), g: .03 * CO(w), a: .02 * S(w * 2 - .4), r: .004 * S(w * 3) }; },   // desliza em oito, inclinado pra onde vai
    surfa: (t, p) => { const w = t / p * PI2; return { x: S(w), y: .03 * S(w * 2 + .9), e: 1 + .075 * S(w * 2 - .6), c: .1 * CO(w - .7), g: .07 * CO(w), a: .035 * S(w * 2) }; },   // na crista da onda (ou no carro): vai de um lado ao outro deitando na curva
    anda: (t, p) => {   // quatro passos pesados, para, encara, e volta
      const PS = p, N = 4, PARA = 1500, meia = N * PS + PARA, z = t + N * PS / 2, ida = Math.floor(z / meia) % 2 ? -1 : 1, m = z % meia, n = Math.min(N, Math.floor(m / PS)), u = n < N ? (m % PS) / PS : 0, q = (n + macio(u)) / N, anda = n < N ? S(u * Math.PI) : 0, pisa = n || u ? Math.exp(-((n < N ? u * PS : m - N * PS)) / 130) : 0;
      return { x: ida * (q * 2 - 1), y: .02 * anda, e: 1 + .045 * S(q * Math.PI) , c: ida * (.05 * anda + .03 * pisa), g: (n & 1 ? 1 : -1) * .035 * anda, a: .025 * anda - .04 * pisa * (n > 0 ? 1 : 0) }; },
    ronda: (t, p) => { const w = t / p * PI2, tr = S(w * 6); return { x: S(w), y: .012 * Math.abs(tr), e: 1 + .085 * CO(w), c: .08 * CO(w - .4), g: .03 * tr, a: -.03 + .025 * tr, r: .006 * S(w * 4) }; },   // de tocaia: rodeia a presa, chega perto e se afasta
    danca: (t, p) => { const w = t / p * PI2; return { x: .7 * S(w), y: .022 * Math.abs(S(w * 2)), e: 1 + .035 * S(w * 2), c: .1 * S(w * 2 + .5), g: -.04 * S(w * 2), a: .035 * S(w * 4), r: .01 * S(w * 2) }; },
    balanca: (t, p) => { const w = t / p * PI2; return { x: .4 * S(w), y: .008 * S(w * 2), e: 1 + .035 * S(w + .7), c: .06 * S(w * 2 + .4) + .02 * S(w * 5), g: .02 * CO(w), a: .022 * S(w * 3), r: .012 * S(w * 2 + 1) }; }   // raiz no chão ou trono: quem vai e vem é o corpo
  };
  const ANDA = {
    zeus: ["voa", 8200, .2], poseidon: ["surfa", 7000, .2], hades: ["voa", 9600, .3], atena: ["voa", 8800, .24], thor: ["surfa", 6200, .22], loki: ["danca", 6000, .34], anubis: ["voa", 8000, .3], quetzal: ["balanca", 6200, .3], hermes: ["voa", 4600, .34], apolo: ["balanca", 7000, .3], ares: ["anda", 520, .34], gaia: ["balanca", 7600, 0], cronos: ["anda", 780, .3], atlas: ["balanca", 8400, 0], tifao: ["balanca", 5600, .3],
    odin: ["balanca", 7600, 0], hela: ["anda", 640, .34], tyr: ["anda", 560, .34], fenrir: ["ronda", 6400, .26], jorm: ["ronda", 8000, .14], ra: ["surfa", 9000, .2], osiris: ["balanca", 7800, .3], seth: ["anda", 600, .26], thoth: ["voa", 9000, .3], amaterasu: ["voa", 9400, .28], tsukuyomi: ["voa", 10400, .26], susanoo: ["anda", 500, .3], raijin: ["danca", 5200, .3], fujin: ["voa", 5400, .28], izanagi: ["surfa", 9600, .16], brahma: ["voa", 10000, .2], shiva: ["danca", 4800, .22], ganesha: ["danca", 7600, .24]
  };

  /* ----- a pose de cada momento ----- */
  const NADA = { x: 0, y: 0, e: 1, a: 0, c: 0, g: 0, r: 0, v: 1, al: 1, f: 0 }, le = (M, f) => ({ x: trilha(M.x, f), y: trilha(M.y, f), e: M.e ? trilha(M.e, f) : 1, a: trilha(M.a, f), c: trilha(M.c, f), g: trilha(M.g, f), r: trilha(M.r, f), v: M.v ? trilha(M.v, f) : 1, al: M.al ? trilha(M.al, f) : 1, f: f / 130 });
  // parado ele respira: enche o peito e balança de leve, cada um no seu ritmo. T = relógio, k = quanto (0 no meio do ataque)
  const fase = id => id.length * 1.7 + id.charCodeAt(0), respira = (p, id, T, k = 1) => { const o = fase(id); return { ...p, a: p.a + k * .008 * Math.sin(T / 780 + o), c: p.c + k * (.012 * Math.sin(T / 1500 + o) + .004 * Math.sin(T / 610 + o)), r: p.r + k * .0022 * Math.sin(T / 900 + o), f: p.f || T / 420 }; };
  const soma = (p, q, k = 1) => ({ x: p.x + (q.x || 0) * k, y: p.y + (q.y || 0) * k, e: p.e * (1 + ((q.e || 1) - 1) * k), a: p.a + (q.a || 0) * k, c: p.c + (q.c || 0) * k, g: p.g + (q.g || 0) * k, r: p.r + (q.r || 0) * k, v: p.v * (1 + ((q.v || 1) - 1) * k), al: (p.al == null ? 1 : p.al) * (1 + ((q.al == null ? 1 : q.al) - 1) * k), f: p.f || q.f || 0 });
  const dif = (p, q) => ({ x: p.x - q.x, y: p.y - q.y, e: p.e / q.e, a: p.a - q.a, c: p.c - q.c, g: p.g - q.g, r: p.r - q.r, v: p.v / q.v });
  // até onde ele anda, em pontos: a parte da largura dele que está na ANDA (0 = sentado, ajoelhado ou de raiz no chão: só o corpo mexe), sem deixar o corpo sair da tela. vao = de onde até onde o corpo vai no desenho
  const vaga = (id, larg, W, [a, z] = [0, 1]) => { const k = (ANDA[id] || [])[2], q = larg * (k == null ? .24 : k), sobra = W / 2 - larg * Math.max(.5 - a, z - .5); return Math.min(q, Math.max(larg * .06, sobra + larg * .06)); };
  const passeio = (id, t) => { const [m, p] = ANDA[id] || ["voa", 8000]; return PASSO[m](t, p); };
  // de tempos em tempos, andando, ele ameaça: um pedaço do golpe dele, sem acertar ninguém
  const GESTO = 5400, ameaca = (id, t) => { const u = (t + fase(id) * 400) % GESTO; return MOVE[id] && u < 1700 ? le(MOVE[id], u / 1700 * 1890) : NADA; };
  // levou uma carta: o corpo cede pra trás e volta. t = ms desde que apanhou
  const apanha = t => t >= 0 && t < 520 ? { c: -.07 * Math.exp(-t / 150) * S(t / 60 + .6), a: -.05 * Math.exp(-t / 120) } : NADA;
  const ataque = (id, gf) => MOVE[id] && gf >= 0 && gf < 1900 ? le(MOVE[id], gf) : NADA;
  // chegando: vem esticado, amassa quando toca o chão (pousa = em que ms) e se ergue passando do ponto
  const chega = (f, pousa, s = 1, k = 1) => { const t = f - pousa; return le({ a: vezes([[-700, .05], [-120, .1], [70, -.1, "e"], [240, .05, "o"], [430, -.02], [640, 0]], k), c: vezes([[-700, -.1], [-60, -.05], [110, .09, "e"], [360, -.06], [600, .014], [760, 0]], s * k) }, t); };
  // indo embora: arqueia pra trás com a luz saindo do peito, se encolhe e parte (desce = afunda)
  const parte = (f, desce, s = 1, k = 1) => le({ c: vezes([[0, 0], [160, .07, "o"], [640, -.11], [980, -.13], [1300, .03, "e"], [2050, .1]], s * k), a: vezes([[0, 0], [120, -.04, "o"], [560, .05], [960, -.09], [1220, desce ? -.02 : .1, "e"], [2050, desce ? -.1 : .34]], k), r: vezes([[0, 0], [1000, 0], [1500, .02], [2050, .05]], k) }, f);

  // em que ms da entrada cada um toca o chão (é quando o corpo amassa e a sala treme)
  const POUSA = { zeus: 1980, poseidon: 1500, hades: 1930, atena: 1980, thor: 1560, loki: 1880, anubis: 1950, quetzal: 1980, hermes: 1640, apolo: 1880, ares: 1430, gaia: 1600, cronos: 1850, atlas: 1180, tifao: 1680, odin: 1860, hela: 1960, tyr: 1560, fenrir: 1600, jorm: 1950, ra: 1860, osiris: 1560, seth: 1980, thoth: 1860, amaterasu: 1880, tsukuyomi: 1900, susanoo: 1640, raijin: 1700, fujin: 1760, izanagi: 1860, brahma: 1880, shiva: 1960, ganesha: 1920 }, pousa = id => POUSA[id] || 1980, lado = id => Math.sign(MOVE[id] && MOVE[id].c ? MOVE[id].c.reduce((a, [, v]) => Math.abs(v) > Math.abs(a) ? v : a, 0) : 1) || 1;

  /* ----- desenho: a imagem em fatias. c = o retângulo dele parado, p = a pose ----- */
  const medidas = (c, p) => { const h = c.h * p.e * (1 + p.a), l = c.w * p.e * (1 - p.a * .55); return { h, l, bx: c.x + c.w / 2 + p.x * c.h, by: c.y + c.h - p.y * c.h }; };
  const torto = (p, h, q0, q = Math.max(0, q0)) => (p.c * q ** 1.7 + p.g * q + p.r * Math.sin(q * 5 - p.f) * q) * h;   // quanto a fatia da altura q (0 = pé, 1 = cabeça) escorrega
  // onde fica na tela o ponto (u, v) do desenho (0 a 1; v de cima pra baixo)
  const em = (c, p, u, v) => { const m = medidas(c, p); return [m.bx + (u - .5) * m.l * p.v + torto(p, m.h, 1 - v), m.by - (1 - v) * m.h]; };
  // a imagem vem 3 vezes maior que a tela: guarda uma já no tamanho certo, senão encolher ela a cada quadro pesa no celular
  const PRONTA = new WeakMap(), naMedida = (im, h) => { const v = PRONTA.get(im), a = Math.min(im.height, Math.round(h * 1.12)); if (v && v.height >= a * .92 && v.height <= a * 2.6) return v; const c = document.createElement("canvas"); c.height = a; c.width = Math.round(im.width * a / im.height); const g = c.getContext("2d"); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.drawImage(im, 0, 0, c.width, a); PRONTA.set(im, c); return c; };
  function desenha(g, im, c, p, n = 22) {
    if (!im) return; if (im.height > 700) im = naMedida(im, c.h); const { h, l, bx, by } = medidas(c, p), y0 = by - h, vira = Math.abs(p.v) < .04 ? .04 : p.v, L = l * Math.abs(vira); g.save(); g.imageSmoothingEnabled = true; if (vira < 0) { g.translate(bx * 2, 0); g.scale(-1, 1); }
    const fim = p.corta > 0 ? by - p.corta * h : by; if (Math.abs(p.c) < .02 && Math.abs(p.r) < .003 && fim === by) { const k = p.c * .92 + p.g; g.transform(1, 0, -k, 1, k * by, 0); g.drawImage(im, bx - L / 2, y0, L, h); g.restore(); return; }
    for (let i = 0; i < n; i++) { const a = Math.round(y0 + h * i / n), b = Math.min(Math.round(y0 + h * (i + 1) / n), Math.round(fim)); if (b <= a) continue; const xa = torto(p, h, (by - a) / h), xb = torto(p, h, (by - b) / h), k = (xb - xa) / (b - a), s0 = Math.max(0, (a - y0) / h * im.height), s1 = Math.min(im.height, (b - y0) / h * im.height); g.save(); g.transform(1, 0, k, 1, xa - a * k, 0); g.drawImage(im, 0, s0, im.width, s1 - s0, bx - L / 2, a, L, b - a); g.restore(); } g.restore();
  }

  /* ----- a câmera: [tamanho, x, y] (x e y em pedaços da tela) ----- */
  const treme = (f, de, dur, k) => { const t = f - de; if (t < 0 || t > dur) return [0, 0]; const a = k * (1 - t / dur) ** 2; return [Math.sin(t / 13) * a, Math.cos(t / 10.5) * a * .8]; };
  const CAM = { ataque: [[0, 1], [770, 1], [820, 1.03, "e"], [1250, 1]], entra: [[0, 1], [1950, 1], [2000, 1.03, "e"], [2450, 1]], cai: [[0, 1], [610, 1], [650, 1.02, "e"], [1050, 1]] };   // só um tranco na hora da pancada: o cenário não pode passear junto com ele
  const camera = (modo, f, pousa = 1980) => { const e = trilha(CAM[modo], modo === "entra" ? f + 1980 - pousa : f), [x, y] = modo === "ataque" ? treme(f, 815, 520, .016) : modo === "entra" ? treme(f, pousa, 480, .014) : treme(f, 640, 420, .009), m = (e - 1) / 2; return [e, Math.max(-m, Math.min(m, x)), Math.max(-m, Math.min(m, y))]; };

  window.MASM_CORPO = { NADA, MOVE, ANDA, soma, dif, passeio, vaga, ameaca, apanha, pousa, lado, JEITO: { martelo, investida, ceifa, arremesso, conjura, danca, bote, raiz }, trilha, ataque, respira, chega, parte, desenha, em, camera };
})();
