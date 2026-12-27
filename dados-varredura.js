/* 14/12 (pedido do quito): VARREDURA DE PALAVRAS E RARIDADES.
   "muitas palavras não são aceitas" (ex.: "mesa" em "algo que tem num quarto") e "raridade errada" (ex.: G-Shock vinha MÍTICA).
   Este arquivo aumenta as listas das perguntas escritas à mão e corrige a raridade de respostas muito conhecidas.
   Carrega DEPOIS de dados-novas.js. Se ele faltar, o jogo funciona igual a antes.

   COMO EDITAR (é só texto, dentro do VARREDURA_TXT lá embaixo):
     uma linha com o código da pergunta (ex.: co_quarto) e, embaixo dela:
       +c Resposta|outro jeito de escrever; Outra resposta     -> ACRESCENTA respostas (c, r, e, m, l, u = COMUM ... ULTRA)
                                                                  se a resposta já existe, junta os jeitos novos de escrever e, se a raridade daqui for mais baixa, baixa
       >c Resposta; Outra                                       -> MUDA a raridade de respostas que já existem (pelo nome ou qualquer jeito de escrever)
     "=Nome" é o nome mostrado em inglês. As respostas separadas por ";".
   As perguntas amplas ("um objeto da casa", "uma marca famosa"...) e as "Com a letra X" recebem as mudanças também. */
const VARREDURA_TXT = `
# ---- 01-coisas
co_quarto
+c Mesa|=Table|mesinha|mesa de estudo; Brinquedo|brinquedos; Sapato|sapatos; Tênis|=Sneakers; Mochila; Boneca|bonecas; Ursinho|ursinho de pelúcia|bicho de pelúcia|pelúcia; Rede; Sofá; Teto; Parede|paredes; Chão|piso
+r Caixa de som|som|=Speaker|rádio|radio; Fone de ouvido|fone|headphone; Planta|vaso de planta|vaso; Perfume; Maquiagem; Caderno|cadernos; Violão; Teclado; Mouse; Monitor; Tablet|ipad; Foto|fotos|porta-retrato; Berço; Poltrona; Chinelo|chinelos
+e Guitarra; Impressora; Kindle; Bola
>c Cômoda; Escrivaninha; Prateleira; Ar-condicionado; Edredom; Cabide; Persiana
>r Pantufa; Lixeira; Interruptor; Beliche; Puff; Sapateira; Penteadeira; Cofre; Lustre; Cabideiro
>e Papel de parede; Umidificador; Luminária de chão; Fita de LED

co_banheiro
+c Escova|escova de cabelo; Porta; Janela; Armário|armarinho
+r Barbeador|máquina de barbear|gilete|lâmina; Maquiagem; Enxaguante|enxaguante bucal|listerine
>c Desodorante; Secador de cabelo; Fio dental; Cotonete; Ralo
>r Hidratante; Bucha; Porta-toalha; Chinelo; Balança; Prateleira; Aparelho de barbear; Absorvente; Cortina de box; Sabonete líquido; Prancha de cabelo; Saboneteira; Desentupidor
>e Escova sanitária; Exaustor; Aromatizador; Roupão; Lenço umedecido; Cesto de roupa suja; Cortador de unha; Pinça; Creme de pentear; Tampa do vaso; Toalha de rosto; Barbeador elétrico

co_relogio
+c Samsung|samsung galaxy watch|galaxy watch; Xiaomi|mi band|xiaomi mi band; Smartwatch|relógio inteligente
+r Huawei; Nike; Adidas; Puma; Calvin Klein|ck; Vivara; Oakley; Emporio Armani|armani
+e Natan; Potenza; Backer; Victorinox Swiss Army
>c G-Shock; Garmin; Timex; Lacoste; Tommy Hilfiger; Michael Kors; Dumont; Condor; Seculus; Mormaii
>r Amazfit; Tag Heuer; Cartier; Hublot; Breitling; Guess; Armani Exchange; Speedo; Daniel Wellington; Patek Philippe; Magnum; X-Games; Atlantis; Euro; Lince; Bulova; Longines; Polar
>e Audemars Piguet; IWC; Suunto; Rado; Tudor; Panerai; Zenith

carros
+r Caoa|caoa chery; Kombi
+e Effa; Lifan
>r Volvo; Land Rover; Jaguar; Mini; Suzuki; Chery; Dodge; RAM; Troller; Gurgel; JAC; GWM; Haval; Lexus; Subaru; Mazda; Maserati; Bugatti; McLaren; Rolls-Royce; Bentley; Aston Martin; Alfa Romeo; Puma (carro); Willys
>e Cadillac; Chrysler; Smart; Hummer; Opel; Lincoln; Infiniti; SEAT; Pagani; Koenigsegg; Lotus; Daewoo; SsangYong; Maybach; DKW; MG; Rover

co_motos
+r JTZ
>r Aprilia; Benelli; Indian; Piaggio; Sundown; Traxx; Voltz; Lambretta; MV Agusta; Husqvarna; Bajaj; Kymco; Moto Guzzi
>e Mottu; Avelloz

co_celular
+r Philco; Semp|semp tcl; Gradiente; CCE
>r Lenovo; Vivo; BlackBerry; Alcatel; Siemens; Poco; Redmi; Infinix; Honor
>e HTC; ZTE; Nothing; Tecno; Semp TCL

co_eletronicos
+r Makita; Haier; JVC; IBM
+e Mabe
>c Positivo; Dell; HP; Lenovo; Motorola; Nintendo; Microsoft
>r Acer; Asus; AOC; Midea; Esmaltec; Continental; Oster; Black+Decker; Tramontina; Toshiba; Bose; Intel; Canon; Epson; Bosch; Whirlpool; Gradiente; CCE; Springer; Gree; Fischer; Cadence; Mallory; Suggar; Hitachi; Sharp; Nvidia; AMD; Nikon; GE; Siemens; Dyson; Wap; Logitech; Ventisol; Elgin; Intelbras; Lenoxx; Aiwa; Pioneer; Semp TCL

co_marcasroupa
+c Polo|polo ralph lauren; Marisa; Pernambucanas
+r Under Armour; Mizuno; Asics; New Balance; Olympikus; Converse|all star; Umbro; Kappa; Hugo Boss|boss; Givenchy; Rip Curl; Cavalera; Wrangler; Lee; Columbia; Lululemon; Pool; Ckiwi
>c Riachuelo; Prada; Chanel; Louis Vuitton; Diesel; Dior; Vans; Fila; Oakley; Supreme; Ralph Lauren; Quiksilver; Billabong
>r H&M; Gap; Abercrombie & Fitch; Hollister; Forever 21; Armani; Versace; Dolce & Gabbana; Burberry; Fendi; Balenciaga; Hurley; Mormaii; Cyclone; Forum; Ellus; Animale; Lupo; Malwee; Youcom; Aramis; John John; Dudalina; Uniqlo; The North Face; Champion; Stüssy; Ecko; Carhartt; Richards; Sergio K; Maria Filó; Morena Rosa; Le Lis Blanc; Shoulder
>e Triton; Lança Perfume; Damyller; Taco

co_marcastenis
+c Havaianas
+r Crocs; Athletic; K-Swiss|kswiss; Rider; Osklen; Nike Air|air max|nike air max; Air Jordan
>c Jordan; Skechers; Oakley; Kappa
>r Diadora; Lotto; Rainha; DC Shoes; Everlast; Le Coq Sportif; Mormaii; Timberland; Joma; Hoka; On Running; Salomon; Brooks; Saucony

co_cosmeticos
+r Risqué|risque; Colorama; Impala; The Body Shop|body shop; Catharine Hill; Dermage; Kiss New York; Playboy
+e Nuxe; Bauny
>c Dove; Garnier; Neutrogena; Bruna Tavares; Boca Rosa Beauty; WePink; Mari Maria Makeup; Payot; NYX; Fenty Beauty
>r Clinique; Dior; Chanel; La Roche-Posay; Vichy; Cetaphil; Granado; Jequiti; Mary Kay; Hinode; Benefit; Kylie Cosmetics; Rare Beauty; Too Faced; Huda Beauty; Urban Decay; Océane; Contém 1g; Tracta; Estée Lauder; Bioderma; Kiko Milano; Sallve; Creamy; Principia; Simple Organic; Niina Secrets; Adcos

co_perfume
+c 212|212 vip|carolina herrera 212; Malbec|o boticário malbec; One Million|1 million|1 milion|paco rabanne one million; Sauvage|dior sauvage
+r Polo|polo ralph lauren; Invictus; Bleu de Chanel|bleu; La Vie Est Belle; Good Girl; CK One; Acqua di Giò|acqua di gio; Kaiak; Essencial|natura essencial; La Nuit de L'Homme|la nuit; Deo colônia|colônia
+e Kilian; La Rive
>c Gucci; Versace; Lacoste; Ferrari; Azzaro; Ralph Lauren; Tommy Hilfiger; Victoria's Secret; Jequiti; Egeo; Bvlgari; Montblanc; Yves Saint Laurent
>r Dolce & Gabbana; Givenchy; Prada; Burberry; Kenzo; Tom Ford; Creed; Valentino; Britney Spears; Ariana Grande; Mahogany; L'Occitane; Granado; Phebo; Lattafa; Hermès; Cartier; Nina Ricci; Jo Malone; Zara

co_supermercado
+r Assaí Atacadista|assai atacadista; Armazém Mateus|mateus supermercados; Atacadão Dia a Dia|dia a dia; Peg Pese; Eldorado; Jumbo; Superbom; Rede Economia; Enxuto; Nordestão; Cometa; Apoio Mineiro; Supermercado Sé|sé; Giga Atacado|giga; Beltramelli; Mercadão
>c Mateus; Sonda; Condor; Zona Sul; Angeloni; Tenda Atacado; Super Nosso; BH Supermercados; Bretas; Hortifruti; Savegnago; Verdemar; Epa; Mart Minas; Roldão
>r Supermercados Sendas; Bompreço; Nacional; Comper; Gbarbosa; Muffato; Nagumo; Hirota; St Marche; Mambo; Atakarejo; Fort Atacadista; Coop; Covabra; Supermarket; Paes Mendonça; Villefort; Mercantil Rodrigues; Giassi; Bistek; Cooper

co_bancos
+c Caixa Econômica|caixa economica federal|cef
+r Banco Central|bacen|bc; Ame Digital|ame; Iti
>c Safra; PagBank; Sicoob; Sicredi; Banrisul; Will Bank; XP; Agibank; Banco Real; BNDES; Unibanco; HSBC; Citibank
>r Banco do Nordeste; BRB; Banestes; Banpará; Bamerindus; Banespa; Nacional; Econômico; Banerj; Bemge; Credicard; Banco Votorantim; Digio; Bmg; Banco Sofisa; Mercantil do Brasil; Daycoval; Modal; Cetelem; Banco Sudameris

co_lojasroupa
+c Shein; H&M; Lojas Americanas|americanas
+r Lojas Torra|torra; Arezzo; Malwee; TNG; Oakley; Quiksilver; Netshoes; Magalu|magazine luiza; Primark; Damyller
>c Decathlon; Lacoste; Tommy Hilfiger; Calvin Klein; Farm; Osklen; Colcci; Lupo; Puket; Aramis; Polo Wear; Nike Store; Adidas Originals; Vans; Levi's
>r Track & Field; Forum; Animale; Gap; Dudalina; John John; Ellus; Maria Filó; Shoulder; Uniqlo

cm_cerveja
+c Heineken Zero|heineken 0.0; Budweiser Zero|bud zero
+r Malzbier|malzbier brahma; Skol Beats|beats; Birra Moretti|moretti; Sub Zero; Conti; Cintra; Belco; Way Beer|way; La Trappe
>c Petra; Crystal; Kaiser; Schin; Império; Colorado; Sol; Caracu; Bavaria; Beck's; Patagonia; Michelob Ultra; Glacial; Guinness; Baden Baden
>r Hoegaarden; Leffe; Erdinger; Paulaner; Miller; Coors; Peroni; Polar; Serramalte; Proibida; Cerpa; Therezópolis; Wäls; Goose Island; Modelo; Dos Equis; Blue Moon; Asahi; Quilmes; Cusqueña; Xingu; Praya; Tsingtao; Sapporo; Kirin
>e Duvel; Chimay; Weihenstephaner; Lagunitas; BrewDog; Westmalle; Dado Bier

cm_refri
+c Coca Zero|coca-cola zero|coca cola zero|coca sem açúcar; Fanta Laranja; Fanta Uva; Sprite Zero
+r Pepsi Black; Schin|refrigerante schin; Soda Antarctica|soda|soda limonada; H2O|h2oh; Kuat Zero; Guaraná Taí|tai; Citrus Schweppes|citrus; Sukita Uva; Del Valle Frut|del valle; Kapo; Guaraviton; Guarapan; It Guaraná|it; Wewi
>c Itubaína; Tubaína; Mineirinho; Convenção; Crush; Dr Pepper; 7 Up; Mountain Dew; Tônica Antarctica; Pureza
>r Grapette; Mate Couro; Frutaí; Sarandi; Cotuba

cm_chocolate
+c Nutella; Chokito; Kinder Ovo|ovo kinder; Kinder Bueno
+r Crunch; Bounty; Lollo; 5Star|5 star; Shot|shot nestlé; Choquito; Stikadinho; Sensação|sensação nestlé; Trufa|trufa cacau show
>c Bis; Talento; Sonho de Valsa; Baton; Prestígio; Diamante Negro; Laka; Alpino; Galak; Suflair; Kit Kat; M&M's; Snickers; Twix; Ouro Branco; Serenata de Amor; Charge; Brasil Cacau
>r Mars; Harald; Neugebauer; Godiva; Ghirardelli; Dois Frades; Dengo
>e Valrhona; Callebaut; Amma; Nugali

cm_biscoito
+c Bolacha recheada|biscoito recheado|recheado; Bolacha Maria|biscoito maria; Toddy|biscoito toddy; Nescau|biscoito nescau; Bis
+r Fortaleza; Danix; Choco Biscuit; Tortinhas|tortinha; Mentirinha; Integral|biscoito integral; Cracker|biscoito cracker; Chocookies; Lanchinho; Prestígio|biscoito prestígio; Nestlé
>c Marilan; Piraquê; Bauducco; Mabel; Vitarella; Cookies; Rosquinha; Biscoito de polvilho; Biscoito Globo; Amanteigado; Sequilho
>r Richester; Adria; Triunfo; Treloso; Belvita; Nesfit

cm_salgadinho
+c Batata frita|batata chips|chips; Pipoca
+r Pipoca doce; Pipoca de micro-ondas|pipoca de microondas; Salgadinho de queijo|salgadinho; Stiksy; Lay's Sensações|sensações; Kero Coco; Torresmo|pururuca; Nachos|tortilha; Mandioca frita|chips de mandioca; Crokíssimo|crokissimo; Gulosos; Skinny
>c Yoki; Amendoim; Amendoim japonês; Pippo's; Batata palha
>r Dori; Chips de mandioca

cm_fastfood
+c Outback; Big Mac|=Big Mac; Whopper
+r Chiquinho|chiquinho sorvetes; Divino Fogão; Applebee's|applebees; TGI Fridays|tgi friday's; Cacau Show; The Fifties; Sushiloko; Temakeria
>c Taco Bell; Wendy's; Popeyes; Jeronimo; Dunkin'; Ragazzo; Koni; Casa do Pão de Queijo; Gendai; Montana Grill
>r Five Guys; Papa John's; Little Caesars; In-N-Out; Shake Shack; Carl's Jr.; Chick-fil-A; Arby's; Dairy Queen; Sonic; Johnny Rockets; Tim Hortons; Vivenda do Camarão; Griletto; Jack in the Box

co_fastfood
+c Outback
+r The Fifties
>c Wendy's; Popeyes; Jeronimo; Chiquinho Sorvetes; Ragazzo; Divino Fogão; Montana Grill; Casa do Pão de Queijo; Koni
>r Five Guys; Dunkin'; Papa John's

cm_redebr
+c Outback; Cacau Show; McDonald's|mcdonalds|mc donalds|méqui; Burger King|bk; Subway; Starbucks; Pizza Hut; Domino's|dominos
+r Havanna; Pizzaria 1900|1900; Galeto|galeteria; Jeronimo Burger; Dona Deola; Kalzone; Yogoberry; Olive Garden; Applebee's; Ponto Chic; Sukiya
>c Divino Fogão; Kopenhagen; Chiquinho Sorvetes; Viena; Fogo de Chão; Gendai; Montana Grill; Koni; Mania de Churrasco; Griletto; Rei do Mate; Fran's Café
>r Vivenda do Camarão; The Fifties; Patroni; Bacio di Latte; Paris 6; Abbraccio; Ráscal; Frango Assado; Café Cultura; 1900 Pizzeria

co_luxo
+c Vivara; Omega
+r Montblanc; Patek Philippe; Swarovski; Chopard; Osklen; Diesel
+e Graff
>c Cartier; Tiffany & Co.; Rolex; Bvlgari; Michael Kors; Ralph Lauren; Calvin Klein; Tommy Hilfiger; Lacoste; Hugo Boss; Christian Louboutin; Off-White; Kenzo; Moschino
>r Bottega Veneta; Coach; Kate Spade; Tory Burch; Moncler; Balmain; Celine; Loewe; Miu Miu; Chloé; Jimmy Choo; Manolo Blahnik; Salvatore Ferragamo; Tom Ford; Alexander McQueen; Stella McCartney; Marc Jacobs; H.Stern; Lanvin; Supreme; Goyard; Van Cleef & Arpels

co_aereas
+r El Al; Condor; Edelweiss
>c Varig; Vasp; Iberia; Turkish Airlines; Aerolíneas Argentinas; Alitalia; ITA Airways; Swiss; Etihad; Ryanair
>r easyJet; Singapore Airlines; Japan Airlines; Air Canada; Transbrasil; Voepass; Passaredo; Itapemirim Transportes Aéreos; JetBlue; Southwest; Spirit; Sky Airline; JetSMART; Flybondi; Korean Air; Qantas; Cathay Pacific; Air China; Aeroméxico; Air Europa; Vueling; Wizz Air; AirAsia; Aeroflot; Saudia; Ethiopian Airlines; EgyptAir; Royal Air Maroc; Norwegian; Finnair

co_brinquedos
+c Boneco|bonecos; Ursinho|ursinho de pelúcia|urso; Xadrez; Dama|jogo de damas; Jogo de tabuleiro; Baralho|cartas; Dinossauro|dinossauro de brinquedo; Trem|trenzinho
+r Robô; Corda|corda de pular; Drone; Blocos de montar|blocos|monta-monta; Cozinhinha|panelinha; Kit médico|maletinha de médico; Jogo da Vida; War; Detetive; Cara a Cara; Perfil; Pula Macaco; Triciclo; Gangorra; Cama elástica; Piscina de bolinhas; Chocalho; Mordedor; Aviãozinho|avião de brinquedo; Barquinho; Marionete; Cata-vento; Caixinha de música; Teatrinho; Funko|funko pop; Minecraft
>c Hot Wheels; Nerf; Slime; Peteca; Bambolê; Boneco de ação; Fantoche; Carrinho de controle remoto; Banco Imobiliário; Beyblade; Pop It; Tamagotchi; Fidget spinner; Escorregador; Arminha de água; Genius; Autorama; Playmobil; Polly Pocket
>r Squishy; Estrela Cai Não Cai; Ferrorama; Max Steel; Comandos em Ação; Susi; Bebê reborn; Furby; Bate-bate; Lousa mágica; Caleidoscópio; Bolha de sabão; Bodoque; Bilboquê; Casinha de boneca

co_brincadeiras
+c Futebol|bola|jogar bola; Boneca|brincar de boneca; Pular elástico; Soltar pipa|empinar pipa
+r Cirandinha; Comidinha; Gato e rato; Vivo ou morto; Chefinho mandou; Três marias; Pega-pega americano; Alerta; Duro ou mole; Bate-manteiga; Guerra de água|guerra de bexiga; Quente ou frio; Verdade ou consequência; Pula carniça|carniça; Balança caixão; Sardinha
>c Bandeirinha; Morto-vivo; Ciranda; Pião; Bolinha de gude; Pipa; Taco; Elástico; Corre cotia; Mamãe da rua; Stop; Jogo da velha; Forca; Pedra, papel e tesoura; Par ou ímpar
>r Adoleta; Ovo choco; Coelhinho sai da toca; Siga o mestre; Cinco Marias; Garrafão; Carrinho de rolimã; Peteca; Casinha; Escolinha; Pique-alto; Pique-cola; Cama de gato; Caça ao tesouro; Mão na mula; Cabo de guerra; Corrida de saco; Ovo na colher; Escravos de Jó

co_emojis
+c Carinha feliz|feliz|sorrindo|rindo|risada; Polegar|joinha pra cima; Coração de olhos|olhos de coração|apaixonado; Raiva|bravo|nervoso; Macaco|macaquinho|macaquinho tapando os olhos; Sol; Lua; Flor|rosa; Mãos rezando|rezando|oração|amém; Músculo|braço forte|bíceps
+r Surpreso|chocado; Vômito|vomitando; Sono|bocejando; Foguete; Dinheiro|saco de dinheiro; Trevo; Raio; Gota|gota de suor; Sangue; Aceno; Abraço; Morango; Melancia; Coruja; Tartaruga; Sereia; Bandeira|bandeira do brasil|brasil; Sino; Presente; Medalha; Bola|futebol|bola de futebol; Carro; Avião; Casa; Relógio; Livro; Celular; Computador; Lâmpada; Bomba; Faca; Arma|pistola|arminha; Cadeado; Chave; Olho; Boca|beijo na boca; Nariz; Orelha; Cérebro; Coração azul; Coração roxo; Coração preto; Sem boca; Zíper|boca de zíper; Mentiroso|pinóquio; Check|certo|visto; X|errado
>c Palhaço; Pensativo; Dormindo; Fantasma; Óculos escuros; Unicórnio; Cachorro; Gato; Estrela; Festa; Bolo; Pizza; Cem; Olhinhos; Berinjela; Coroa; Arco-íris; Ok; Língua de fora; Revirando os olhos; Coração partido; Anjinho; Diabinho; Alien; Robô; Nerd; Assustado
>r Paz e amor; Cerveja; Pêssego; Abacate; Gotinhas; Dedo do meio; Mão acenando; Pinguim; Cobra; Taça; Batata

co_formas
+r Lua|meia lua; Gota; Anel|coroa; Rosca; Linha|reta|segmento; Ponto; Arco; Cápsula; Hélice
>c Oval; Elipse; Estrela; Coração; Cruz; Seta; Paralelogramo; Prisma; Losango
>r Heptágono; Decágono; Semicírculo; Espiral; Paralelepípedo; Tetraedro; Polígono; Quadrilátero; Crescente; Eneágono; Octaedro; Dodecaedro; Icosaedro; Toro

co_tecidos
+r Xadrez; Percal; Tela; Voal; Morim; Lonita
+e Fustão; Flamê; Chitão
>c Nylon; Tricoline; Chiffon; Tule; Flanela; Sarja; Camurça; Crepe; Plush; Microfibra; Lona; Brim; Tactel; Jacquard; Oxford
>r Organza; Tweed; Cashmere; Chita; Musseline; Gabardine; Cambraia; Piquet; Feltro; Dry fit; Neoprene; Paetê; Helanca; Tafetá; Gorgurão; Tergal; Juta; Cânhamo

co_calcados
+c All Star|allstar|converse; Salto|sapato de salto
+r Birkenstock; Chelsea|bota chelsea; Sapato boneca|boneca; Tênis de corrida; Chuteira de futsal
>c Tamanco; Sapatênis; Slide; Papete; Patins; Alpargata; Mule; Botina; Oxford; Peep toe
>r Babuche; Ankle boot; Tamanco holandês; Slip-on; Derby; Sapatilha de balé; Pé de pato; Bota de cano longo

co_acessorios
+c Aliança; Meia; Coroa
+r Elástico de cabelo|elástico; Necessaire; Faixa|faixa de cabelo; Véu; Cartola; Bucket|chapéu bucket
>c Presilha; Xuxinha; Gorro; Broche; Piercing; Tornozeleira; Gargantilha; Bandana; Pochete; Suspensório; Gravata-borboleta; Boina; Bengala; Abotoadura; Pingente; Guarda-chuva; Chaveiro; Bracelete
>r Piranha; Alargador; Echarpe; Clutch; Viseira; Chapéu-panamá; Smartwatch; Capa de celular

co_cabelo
+c Liso|cabelo liso|alisado; Cacheado|cabelo cacheado|cachos; Crespo|cabelo crespo; Ondulado; Luzes|mechas|reflexo; Progressiva|escova progressiva; Penteado; Rasta|rastafári
+r Chapinha; Platinado|nevou|nevado; Californiana|ombré|ombre hair; Pezinho|cabelo na régua|régua; Risquinho|risco na sobrancelha|sobrancelha riscada; Surfista; Jaca|corte jaca; Semi preso|meio preso; Coque bailarina; Coque desarrumado; Franja cortininha; Topetinho; Espetado|cabelo espetado; Camadas; Pompom; Chanel de bico; Rabo de cavalo alto; Side part
>c Undercut; Trança nagô; Box braids; Escova; Corte militar; Joãozinho; Corte em camadas; Social; Coque samurai
>r Corte americano; Cuia; Tranças boxeadoras; Permanente; Twist; Wolf cut; Shag; Franja cortina; Pigmaleão

co_comodos
+r Entrada; Banheiro social; Área externa; Oficina; Telhado; Cobertura

co_documentos
+c Cartão do SUS|sus|cartão sus
+r Renavam; Carteirinha|carteirinha de estudante; Matrícula; Boletim|boletim escolar; Conta de luz|conta; Fatura; Passagem; Ingresso; Bilhete; Ficha de inscrição; Imposto de renda|ir
+e Cartão de crédito
>c Contrato; Escritura; Atestado médico; Receita médica; Boletim de ocorrência; Nota fiscal; Recibo; Holerite; Certidão de óbito; Testamento; Visto; Carteira de vacinação; Boleto; CRLV; PIS; Procuração
>r Alvará; CNPJ; Declaração de imposto de renda; Laudo; Certidão negativa; Green card; Carteira da OAB; CRM; Crachá

co_vendepraia
+c Queijo|queijo assado|queijinho; Milho verde; Coxinha; Camarão no espeto
+r Esfiha|esfirra; Kibe|quibe; Batata frita; Abará; Sorvete de casquinha|casquinha; Mate Leão|chá mate; Caldinho|caldinho de feijão; Caranguejo; Peixe frito; Picanha; Trança|trancinha; Brinco|brincos; Picolé de frutas
>c Pastel; Cocada; Protetor solar; Sacolé; Sanduíche natural; Empada; Algodão-doce; Raspadinha; Salgadinho
>r Bronzeador; Bijuteria; Tatuagem de henna; Guarda-sol; Boia; Pipa; Frescobol; Ovo de codorna; Isca de peixe

co_saladeaula
+c Televisão|tv; Pincel|marcador|pincel de quadro
+r Globo|globo terrestre; Estante; Cesto de lixo
>c Quadro branco; Ar-condicionado; Lixeira; Projetor; Estojo; Cortina; Régua grande; Crucifixo; Bandeira do Brasil

co_escritorio
+c Gaveta; Armário; Porta; Janela; Funcionário|funcionários|colega de trabalho; Copo|caneca; Recepção|recepcionista; Secretária
+r Persiana; Luminária|lâmpada; Tomada|extensão; Papelada|documentos; Garrafa|garrafa de água; Micro-ondas|microondas; Geladeira; Sofá; Telefone fixo; Fone
>c Post-it; Bebedouro; Ar-condicionado; Lixeira; Quadro branco; Fita adesiva; Furador; Carimbo; Crachá; Xerox; Projetor; Régua; Elástico; Etiqueta; Mural; Estagiário
>r Scanner; Fone de ouvido; Webcam; Sala de reunião; Relógio de ponto; Bloco de notas; Marca-texto; Filtro de linha; Roteador

co_geladeira
+c Verdura|verduras|legumes|salada; Comida|marmita|resto de comida; Pizza; Maçã; Laranja; Banana; Mamão; Coca-Cola|coca|refri; Água gelada; Pão|pão de forma; Frios
+r Abacate; Pepino; Pimentão; Cebola; Brócolis; Couve; Batata; Ovo cozido; Massa|macarrão; Polpa|polpa de fruta; Energético; Champanhe|espumante
>c Mostarda; Gelatina; Geleia; Creme de leite; Leite condensado; Doce de leite; Danone; Danoninho; Salame
>r Insulina; Lasanha congelada; Hambúrguer congelado; Nuggets; Polpa de fruta; Pão de queijo congelado; Alho picado

co_farmacia
+c Álcool|álcool 70; Bala|balas; Chiclete; Perfume; Creme|creme hidratante; Protetor labial|manteiga de cacau
+r Pastilha; Agulha; Allegra; Histamin; Luftal; Sonrisal; Estomazil; Nimesulida; Amoxicilina; Insulina; Bolsa térmica|bolsa de água quente; Talco; Papel higiênico; Lâmina|gilete|aparelho de barbear; Tinta de cabelo|tintura; Cortador de unha|alicate de unha; Lixa|lixa de unha
>c Termômetro; Soro fisiológico; Dorflex; Engov; Sal de frutas; Xarope; Cotonete; Hidratante; Repelente; Fio dental; Sabonete; Condicionador; Pomada; Anticoncepcional; Acetona; Gaze; Esparadrapo; Neosaldina; Buscopan; Omeprazol; Colírio; Vick VapoRub; Hipoglós; Bepantol; Água oxigenada; Mertiolate; Benegrip; Dramin; Chupeta; Mamadeira; Lenço umedecido; Creatina
>r Loratadina; Epocler; Rivotril; Cimegripe; Seringa; Melatonina; Colágeno; Whey protein; Aparelho de pressão; Inalador; Muleta; Meia de compressão; Leite em pó; Polvilho antisséptico

co_limpeza
+c Sabão|sabão líquido; Pá|pá de lixo; Omo; Ypê; Veja; Qboa|q-boa|cândida
+r Ariel; Brilhante; Comfort; Downy; Mr. Músculo|mr musculo; Harpic; Raid; Limpador|limpa tudo; Alvejante; Sanitizante; Odd; Limpol; Minuano; Lava-louças|lava louça; Máquina de lavar|lava-roupas; Limpa-forno|limpa forno
>c Limpa-vidros; Lustra-móveis; Sabão em barra; Multiuso; Luva de borracha; Palha de aço; Flanela; Espanador; Lixeira; Tira-manchas; Saponáceo; Bicarbonato; Mangueira; Desentupidor; Pano de prato; Inseticida
>r Diabo verde; Limpador cremoso; Naftalina; Querosene; Removedor; Lava-roupas líquido; Aromatizador; Vassourinha; Rodinho de pia; Pano multiuso; Limpa-pedras; Robô aspirador; Desengordurante; Escovão; Sabão de coco; Ácido muriático; Lysoform; Creolina; Vaporizador; Lava-jato

co_jardim
+c Gato; Pedra|pedras|pedrinhas; Muro; Portão; Mesa; Cadeira; Lagartixa; Coelho; Ipê; Pé de manga
+r Lago|laguinho; Comedouro; Luminária; Guarda-sol; Grade; Caminho|calçada; Gnomo; Vagalume; Mosquito; Tartaruga|jabuti; Tomate; Alface; Couve; Ervas|temperos; Hortelã; Manjericão; Alecrim; Cebolinha; Salsinha; Árvore frutífera; Goiabeira; Laranjeira; Limoeiro; Jasmim; Azaleia; Violeta; Cravo; Lírio; Begônia; Bromélia; Gerânio; Buganvília|primavera; Onze-horas; Maria-sem-vergonha; Dama-da-noite; Comigo-ninguém-pode; Espada-de-são-jorge; Babosa
>c Cortador de grama; Tesoura de poda; Carrinho de mão; Adubo; Anão de jardim; Beija-flor; Jardineiro; Arbusto; Churrasqueira; Margarida; Cacto; Palmeira; Tulipa; Enxada
>r Ancinho; Espantalho; Estufa; Bonsai; Bambu; Musgo; Cerca viva; Trepadeira; Pergolado; Laguinho; Casinha de passarinho; Aspersor; Suculenta; Hortênsia

co_hospital
+c Médica|doutora|doutor; Doente|doentes; Receita|receita médica; Consultório; Quarto; Banheiro; Corredor; Cadeira; Recepcionista; Bebê|bebês; Visita|visitante; Televisão|tv
+r Atestado; Plantão|plantonista; Segurança; Faxineira|faxina; Dentista; Psicólogo; Fisioterapeuta; Nutricionista; Helicóptero; Janela; Bandeja; Comida de hospital|comida; Flores; Sofá; Cantina
>c UTI; Raio-X; Sala de espera; Centro cirúrgico; Curativo; Muleta; Bisturi; Tomografia; Ultrassom; Lanchonete; Capela; Desfibrilador
>r Ressonância magnética; Cilindro de oxigênio; Respirador; Monitor cardíaco; Berçário; Incubadora; Necrotério; Prontuário; Heliponto

co_aviao
+c Cadeira|banco; Motor; Comida|refeição; Televisão|tv; Água; Café; Suco; Refrigerante
+r Revista; Saquinho|saquinho de vômito; Classe executiva|executiva; Classe econômica|econômica; Rodas|rodinhas; Painel; Luz; Combustível|querosene; Hélice; Biscoito|bolacha; Pacotinho
>c Mesinha; Saída de emergência; Fone de ouvido; Telinha; Primeira classe; Copiloto; Trem de pouso; Bebê chorando
>r Radar; Caixa-preta; Manche; Botão de chamar a comissária; Extintor; Piloto automático; Wi-Fi; Tomada USB; Galley; Luz de apertar o cinto; Escorregador de emergência

co_praia
+c Bolsa|sacola|bolsa de praia; Água de coco|coco; Refrigerante|refri; Suco; Roupa|troca de roupa|roupa de banho; Camiseta; Salgadinho; Barraca|tenda
+r Garrafa|garrafinha; Hidratante; Chapéu de palha; Fone|fone de ouvido; Sombrinha; Carteira; Chave; Revista; Baralho
>c Prancha de surfe; Baldinho; Pazinha; Frescobol; Bronzeador; Caixinha de som; Saída de praia; Repelente; Boia
>r Leque; Snorkel; Pé de pato; Máscara de mergulho; Prancha de bodyboard; Saco de lixo; Garrafa térmica; Protetor labial; Pós-sol; Viseira; Barraca de praia; Óculos de natação; Disco de frisbee; Altinha; Bola de vôlei; Raquete de beach tennis

co_camping
+c Cadeira; Fogueira; Roupa|roupas; Carne|linguiça|salsicha; Churrasqueira; Lanche|biscoito|chocolate|pão; Machado
+r Pasta de dente; Meia|meias; Gorro; Boné|chapéu; Óculos; Rádio; Fita|fita adesiva; Tenda; Vela|velas; Álcool; Serrote; Tesoura; Sacola; Garrafa|garrafa de água|água potável; Purificador; Repelente de insetos
>c Lampião; Marshmallow; Cadeira dobrável; Caixa térmica; Garrafa térmica; Cantil; Lanterna de cabeça; Papel higiênico; Facão; Lona; Miojo; Grelha; Sabonete; Chinelo; Protetor solar; Escova de dente; Saco de lixo
>r Estaca; Apito; Machadinha; Capa de chuva; Comida enlatada; Talheres; Espeto; Power bank; Binóculo; GPS; Rádio comunicador; Mosquiteiro; Fita silver tape; Toldo; Pá; Purificador de água

co_aniversario
+c Chapéu|chapéu de aniversário; Foto|fotos; Pizza; Chocolate; Amigos|amiguinhos; Família; Brincadeira|brincadeiras; Gelatina; Mesa; Cadeira; Som|caixa de som; Apagar as velas|soprar as velas; Pipoca doce; Jujuba; Marshmallow; Prato|pratinho
+r Avó|vó|vovó; Tema|tema da festa; Karaokê; Pega-pega; Torta; Salão de festa|salão; Chiclete; Dança; Palmas; Toalha|toalha de mesa; Copinho
>c Pula-pula; Piscina de bolinhas; Animador; Mesa do bolo; Algodão-doce; Cachorro-quente; Pirulito; Saquinho surpresa; Kibe; Esfiha; Enroladinho de salsicha; Bolinha de queijo; Pão de queijo; Pastelzinho; Cupcake; Confete; Copo descartável; Guardanapo
>r Cajuzinho; Pinhata; Garçom; Topo de bolo; Forminha; Garfinho; Serpentina; Mini pizza; Bem-casado; Paçoca; Personagem vivo; DJ; Buffet infantil; Vela de número

co_casamento
+c Vestido|vestido branco; Foto|fotos; Comida|jantar; Família; Dança|dançar; Salão|salão de festa; Cerveja; Vinho; Garçom; Mesa; Sapato|salto; Maquiagem; Cabelo|penteado; Carro|carro dos noivos; Choro|emoção|lágrimas
+r Dama de honra; Coral|coro; Sogro; Juiz; Uísque|whisky; Cadeira; Toalha; Velas; Luzes
>c Champanhe; Valsa; Marcha nupcial; Bem-casado; Lua de mel; Lista de presentes; Juiz de paz; Cartório; Lembrancinha; DJ; Buffet; Pista de dança; Salgadinho; Mesa de doces; Pétalas de rosa; Cinegrafista; Cerimonialista; Smoking
>r Lenço; Gravata dos noivos; Liga da noiva; Tapete vermelho; Certidão de casamento; Tiara; Cortejo; Pai da noiva

co_academia
+c Bicicleta|bike; Bola; Personal trainer|personal|professor|instrutor; Luva|luvas; Cinto; Vestiário; Música|som; Musculação|aparelho|máquina; Abdominal|prancha
+r Rolo|rolinho; Garrafa; Chuveiro; Ventilador; Ar-condicionado; Suplemento|whey|creatina; Cabo|polia; Banco reto|banco inclinado; Agachamento; Jump|cama elástica; Stepper; Rosca Scott
>c Cadeira extensora; Mesa flexora; Smith; Crossover; Bola suíça; Elástico; Remo ergométrico; Barra fixa; Peck deck; Garrafinha; Bebedouro; Gaiola; Cadeira abdutora; Cadeira adutora; Saco de pancada; Fone de ouvido; Bicicleta spinning; Coqueteleira
>r Hack; Pneu; Magnésio; Banco Scott; Barra W; Bosu; Medicine ball; Munhequeira; Remada baixa; Glúteo; Graviton; Hip thrust; TRX; Mini band; Roda de abdominal

co_bolsa
+c Escova|escova de cabelo; Garrafinha|garrafa d'água|água; Chocolate|biscoito; Papel|bilhete
+r Lixa|lixa de unha; Porta-moedas|bolsinha|niqueleira; Recibo; Ingresso; Colírio; Casaco|blusa de frio
>c Espelhinho; Absorvente; Hidratante; Protetor solar; Guarda-chuva; Elástico de cabelo; Rímel; Grampo; Lanche; Desodorante; Lenço umedecido; Pó compacto; Gloss; Power bank
>r Leque; Isqueiro; Pinça; Crachá; Necessaire; Kindle; Fio dental; Cortador de unha; Repelente; Band-aid; Comprovante; Manteiga de cacau

co_bolso
+c Relógio; Carregador; Mão|mãos; Controle|controle remoto; Comprovante|tíquete|ticket
+r Guardanapo; MP3|ipod; Carrinho|hot wheels; Carta|cartinha|carta de pokémon
>c Canivete; Bolinha de gude; Elástico; Tampinha; Recibo; Chaveiro; Pião; Lanterninha; Calculadora de bolso; Protetor labial; Álcool em gel; Vape; Pastilha; Figurinha; Band-aid
>r Lupa; Concha; Brinco; Cartão de memória; Bloquinho; Palheta; Ioiô; Bilhete de ônibus

co_pilha
+c Teclado|teclado sem fio; Boneco|boneca; Máquina fotográfica; Celular|celular antigo; Ventilador; Joystick
+r Campainha; Raquete de mosquito|raquete; Fechadura; Trena; Aromatizador; Microfone; Pedal; Apresentador de slides; Timer; Rádio portátil; MP3; Wii; Sensor
>c Aparelho de pressão; Game Boy; Câmera digital; Barbeador; Raquete elétrica; Escova de dente elétrica; Pisca-pisca; Lanterna de cabeça; Walkie-talkie; Detector de fumaça; Tamagotchi; Mini ventilador; Controle de portão; Cronômetro; Termômetro; Balança
>r Glicosímetro; Oxímetro; Aparelho auditivo; Walkman; Discman; Vela de LED; Boneco que fala; Furby; Genius; Detector de metais; Multímetro; Babá eletrônica; Metrônomo; Afinador; Farol de bicicleta; Ponteira laser; Lâmpada de emergência; Teclado musical; Marca-passo

co_tomada
+c Celular; Ferro|ferro de passar; Fogão; Lâmpada|luminária; Tablet; Videogame|xbox|playstation|ps5|nintendo|switch
+r Chaleira|chaleira elétrica; Panela elétrica; Espremedor; Forno; Purificador; Rádio; Cafeteira elétrica|nespresso; Lavadora|tanquinho; Aspirador robô; Alexa; Chromecast; Ventilador de teto; Serra; Parafusadeira; Ebulidor|mergulhão
>c Batedeira; Torradeira; Cafeteira; Sanduicheira; Roteador; Chuveiro elétrico; Freezer; Lava-louças; Secadora; Bebedouro; Caixa de som; Furadeira; Panela elétrica de arroz; Forno elétrico; Mixer de mão; Ring light; Máquina de costura
>r Grill; Pipoqueira; Panela de pressão elétrica; Umidificador; Rádio-relógio; Babyliss; Máquina de cortar cabelo; Climatizador; Cooktop; Escova secadora; Projetor; Estabilizador; Nobreak; Filtro de linha; Centrífuga; Desumidificador; Purificador de água; Lixadeira

co_redondo
+c Bola de futebol|bola de basquete|bolinha; Ovo; Maçã; Laranja|mexerica|tangerina; Limão; Pulseira|bracelete; Tampa|tampa de panela; Panela; Prato; Copo; Pote; Balde|bacia
+r DVD; Globo; Cebola; Queijo; Placa|placa de trânsito; Semáforo|sinal; Farol; Ventilador; Cesta de basquete|aro|cesta; Argola|brinco de argola; Coroa; Tiara; Olho mágico; Boia; Frigideira; Chapéu; Boné
>c CD; Bambolê; Pokébola; Globo terrestre; Bolha de sabão; Pandeiro; Bola de Natal; Pupila; Umbigo; Pirulito; Uva; Cereja; Roda-gigante; Pão de queijo; Panqueca; Carrossel; Rotatória
>r Bueiro (tampa); Pérola; Mandala; Frisbee; Tampinha de garrafa; Mesa redonda; Hóstia; Tortilha; Ervilha; Ralo; Prato de bateria

co_amarelo
+c Limão|limão amarelo; Camisa da seleção|seleção brasileira|brasil; Homer|homer simpson; Flor|margarida; Luz; Amarelinho
+r Capacete; Ipê; Rosa amarela; Tigre; Retroescavadeira; Colômbia; Borussia Dortmund|borussia; Chocolate branco; Nescau; Ovo frito|omelete; Batata; Mandioca; Cuscuz; Canjica; Trovão
>c Pintinho; Simpsons; Patinho de borracha; Post-it; Ipê-amarelo; Sinal amarelo; Cartão amarelo; Bola de tênis; Margarina; Smiley; Marca-texto; Batata frita; Pac-Man; Piu-Piu; Logo do McDonald's; Banco do Brasil; Carambola
>r Pequi; Pólen; Dente-de-leão; Tulipa amarela; Maizena; Shell; DHL; Lata de leite Ninho; Mingau de milho

co_vermelho
+c Bombeiro; Ambulância; Palhaço|nariz de palhaço; Unha|unha pintada; Vasco; São Paulo; Sport
+r Formiga; Alerta; Comunismo|bandeira comunista; PT; Rubro-negro; América; Galo; Grêmio
>c Homem-Aranha; Mario; Ferrari; Camisa do Flamengo; Camisa do Internacional; Pimentão vermelho; Vinho tinto; Chapeuzinho Vermelho; Lava; Placa de pare; Bandeira do Japão (sol); Tijolo; Logo da Netflix; Logo do YouTube; Esmalte vermelho
>r Hidrante; Ônibus de Londres; Cabine telefônica de Londres; Lagosta cozida; Salame; Calabresa; Molho de tomate; Telha; Papoula; Hibisco; Bandeira da China

co_verde
+c Planta|plantas; Natureza; Semáforo; Campo|gramado; Menta; Militar|exército
+r Mate; Garrafa; Quadro|lousa; Bruxa; Irlanda; São Patrício; Trevo de quatro folhas
>c Louva-a-deus; Ervilha; Uva verde; Maçã verde; Pimentão verde; Camisa do Palmeiras; Cacto; Bambu; Cebolinha; Salsinha; Coentro; Rúcula; Espinafre; Jiló; Chuchu; Quiabo; Abobrinha; Hortelã; Yoda; Lanterna Verde; Kermit; Grinch; Luigi; Tartarugas Ninja; Logo do WhatsApp; Shrek; Hulk
>r Musgo; Alga; Pistache; Lagarta; Jade; Bulbasaur; Piccolo; Mike Wazowski; Estátua da Liberdade; Logo do Spotify; Starbucks; Heineken (garrafa); Android; Xbox; Clorofila; Manjericão; Vagem; Chá verde; Matcha; Erva-mate; Garrafa de Sprite; Guaraná Antarctica (lata); Campo de futebol; Uniforme do exército

co_barulho
+c Criança|crianças; Carro; Ônibus; Música|som|rádio; Televisão|tv; Celular; Fogos; Festa|show|balada; Grito|gritaria; Peido; Explosão|bomba|estrondo
+r Latido; Secador; Arma; Aspirador; Serra; Bexiga; Papagaio; Galinha; Porco; Burro; Leão; Lobo|uivo; Guitarra; Violão; Piano; Igreja|sino da igreja; Escola|recreio; Vulcão; Terremoto; Mar|onda; Cachoeira; Vento|ventania; Tempestade; Relâmpago
>c Aspirador de pó; Panela de pressão; Cortador de grama; Britadeira; Alarme de carro; Telefone tocando; Caixa de som; Paredão de som; Carro de som; Serra elétrica; Batedeira; Máquina de lavar; Ronco; Espirro; Arroto; Gargalhada; Pernilongo; Bexiga estourando
>r Vuvuzela; Corneta; Microondas (apito); Chaleira; Pandeiro; Chocalho; Cigarra; Grilo; Impressora; Ventilador velho; Porta rangendo; Pipoca estourando; Plástico-bolha; Reco-reco; Matraca; Bombinha; Soluço; Maritaca; Megafone; Bip

co_natal
+c Árvore|pinheiro; Vinho; Luzes; Comida|jantar|ceia de natal; Chocolate|bombom; Doces; Uva|uva verde; Abraço; Oração|missa; Decoração|enfeites
+r Bolas; Passas|arroz com passas; Gengibre; Gorro; 13º salário|13º|décimo terceiro salário; Férias; Vela|velas; Frutas|frutas cristalizadas; Cereja; Pêssego em calda; Sorvete; Dezembro|25 de dezembro; Shopping; Meia na lareira
>c Menino Jesus; Rabanada; Rudolph; Guirlanda; Boneco de neve; Bengala doce; Chocotone; Uva-passa; Pernil; Enfeite; Lareira; Tender; Salpicão; Espumante; Papel de presente; Gorro de Papai Noel; Missa do galo; José; Esqueceram de Mim
>r Visco; Lombo; Arroz à grega; Cartão de Natal; Biscoito de gengibre; Casinha de gengibre; Fio de ovos; Chaminé; Reis Magos; Manjedoura; Mamãe Noel; Polo Norte; Grinch; Jingle Bells; Noite Feliz; Então é Natal; Especial do Roberto Carlos; Décimo terceiro

# ---- 02-coisas2
co_bancos
+r BNDES|bnds; Safra|banco safra

cm_refri
+r Guaraná Convenção|convenção; Tônica|água tônica|tônica antarctica; Red Bull; Monster

cm_biscoito
+c Água e sal|bolacha de água e sal|biscoito de água e sal; Wafer|wafer bauducco
+r Toddynho

cm_salgadinho
+r Salgadinho de milho; Cheetos Requeijão; Doritos Queijo Nacho; Cheetos Onda; Fandangos Presunto; Amendoim Dori

cm_redebr
+r Pastel de feira

co_emojis
+r Mão|mãozinha; Brinde|taças; Sem boca|emoji sem boca|cara sem boca

co_calcados
+r Sandália gladiadora|gladiadora; Meia pata

co_moradias
+c Favela|comunidade|morro; Estúdio|studio; Caverna|gruta
+r Albergue|hostel; Edícula; Porão; Sótão; Asilo; Quartel; Iate|barco; Cabana de madeira; Contêiner|container; Toca

co_farmacia
+r Alicate|alicate de cutícula; Rennie

co_aviao
+c Comissário de bordo|comissário|comissária|aeromoça|aeromoço
+r Fone de ouvido|fone

co_praia
+c Toalha|toalha de praia

co_camping
+c Protetor solar|protetor

co_academia
+r Gaiola|gaiola de agachamento|power rack

co_amarelo
+r Sinal amarelo|sinaleiro|sinaleira; Ouro|amarelo ouro

co_vermelho
+c Placa de pare|sinal de pare|pare

co_barulho
+r Ronco|roncar|roncando

co_natal
+c Natal|25 de dezembro; Peru|peru assado; Farofa|farofa de natal
+r Tender|tender bolinha

co_carnaval
+c Festa|folia; Música|marchinha; Dança|dançar; Beijo|pegação|beijar; Bebida|caipirinha|catuaba; Biquíni; Sol|calor; Protetor solar; Água; Multidão|muvuca; Glitter|purpurina|brilho
+r Olinda; Salvador; Rio de Janeiro|rio; Recife; Sapucaí|marquês de sapucaí; Ivete Sangalo|ivete; Claudia Leitte; Chiclete com Banana; Plumas|penas; Paetê|lantejoula; Tiara de orelhinha|orelhinha|chifrinho|chifre; Baile de carnaval|baile|matinê
>c Trio elétrico; Abadá; Marchinha; Sambódromo; Bateria; Frevo; Folião; Passista; Axé; Camarote; Ressaca; Carro alegórico; Rainha de bateria; Mestre-sala; Porta-bandeira; Rei Momo; Pandeiro
>r Maracatu; Colombina; Arlequim; Pierrô; Cuíca; Surdo; Apito; Ambulante; Ala das baianas; Comissão de frente; Samba-enredo; Arquibancada; Chocalho; Bonecos de Olinda; Galo da Madrugada; Lança-perfume; Tamborim; Agogô; Quarta-feira de Cinzas; Catuaba; Isopor de cerveja; Sombrinha de frevo

co_festajunina
+c Milho verde|milho cozido|espiga de milho; Chapéu|chapéu de palha|chapéu de caipira; Noivos|noiva|noivo; Arraiá|arraial; Festa; Brincadeiras|brincadeira; Bolo|bolo de milho; Pipoca doce; Algodão-doce|algodão doce; Doce de leite; Cajuzinho
+r Sanfoneiro; Xote; Baião; Trança|maria-chiquinha|chiquinha; Sardas|pintinhas; Remendo|roupa remendada; Caldo|caldinho|caldo verde|sopa; Bolo de aipim|bolo de mandioca; Quermesse; Prenda|prendas; Rifa
>c Paçoca; Pé de moleque; Canjica; Correio elegante; Pescaria; Vinho quente; Curau; Balão; Espetinho; Bingo; Cocada; Maçã do amor; Arroz-doce; Cachorro-quente; Camisa xadrez; Vestido de chita; Bigode pintado; São João; Fogos de artifício; Barraquinha; Pastel; Casamento caipira; Pinhão; Sanfona; Caipira
>r Pau de sebo; Corrida de saco; Boca do palhaço; Tiro ao alvo; Argola; Batata-doce; Amendoim cozido; Doce de abóbora; Bolo de fubá; Pé de moça; Mastro de São João; Zabumba; Santo Antônio; São Pedro; Luiz Gonzaga; Anarriê; Olha a cobra; Olha a chuva; Caminho da roça; Balancê; Triângulo; Dente pintado; Rojão; Chocolate quente; Túnel; Cadeia; Padre; Delegado

# ---- 03-comida-bichos
frutas
+r Lima|lima-da-pérsia; Limão-siciliano|limão siciliano; Banana-prata|banana prata; Banana-nanica|banana nanica|banana d'água; Cacau; Tomate (é fruta!)|tomate; Azeitona; Atemoia
>c Pitaia; Fruta-do-conde; Nectarina
>r Siriguela; Mangaba

legumes
+c Pimenta
+r Cebolinha; Salsinha|salsa; Coentro; Feijão; Lentilha; Grão-de-bico
>c Batata-doce; Vagem; Ervilha; Agrião
>r Salsão; Alho-poró; Maxixe; Mandioquinha; Mostarda; Couve-de-bruxelas; Almeirão; Escarola

pratosbr
+c Strogonoff|estrogonofe|estrogonofe de frango; Lasanha; Parmegiana|bife à parmegiana|filé à parmegiana; Frango assado; Pizza; Hambúrguer; Prato feito|pf; Cachorro-quente|hot dog; Espetinho; Galinha caipira
+r Caldo verde; Canjica|mungunzá; Baião; Peixe frito; Polenta; Sopa de mandioquinha; Panelada; Cozido; Sushi; X-tudo; Marmita; Açaí; Misto quente; Bolinho de chuva; Empadão; Torta de frango; Frango à passarinho
>c Virado à paulista; Arroz carreteiro; Frango com quiabo; Picadinho; Bolinho de bacalhau; Rabada; Dobradinha
>r Tacacá; Pato no tucupi; Maniçoba; Buchada de bode; Sarapatel; Barreado; Caruru; Xinxim de galinha; Quibebe; Mocotó; Mexidão; Arroz de pequi

docesbr
+c Pamonha; Mousse|mousse de maracujá; Torta de limão; Churros; Brownie; Bombom|sonho de valsa; Trufa; Sorvete|picolé; Gelatina; Bolo de chocolate|nega maluca; Brigadeiro de colher; Pão de mel; Bolo de aniversário
+r Cuca; Bananada|mariola; Cocada preta; Quebra-queixo; Cuscuz doce; Tapioca doce; Açaí; Chocolate; Petit gâteau; Banoffee; Cheesecake; Broa; Beijo de moça; Docinho|docinho de festa; Rocambole; Bolo prestígio; Bolo de pote
>c Rapadura; Olho de sogra; Maria-mole; Bolo de fubá; Bolo de milho; Sonho; Palha italiana; Suspiro; Manjar branco; Doce de abóbora; Bala de coco; Pé de moça
>r Sagu; Doce de banana; Torta holandesa; Merengue; Ambrosia; Bolo Souza Leão; Camafeu

bebidas
+c Vinho tinto; Vinho branco; Vinho quente; Smirnoff; Ice|smirnoff ice; 51|cachaça 51; Jack Daniel's|jack daniels; Johnnie Walker|red label|black label
+r Aperol; Absolut; Skol Beats|beats; Cointreau; Baileys; Rosé|vinho rosé; Porto; Xerez; Velho Barreiro; Ypióca; Old Parr; Chivas|chivas regal; Ballantine's; Bacardi; José Cuervo|jose cuervo; Tanqueray; Bombay|bombay sapphire; Beefeater; Licor 43; Frangelico; Caipifruta; Saquerita; Tequila Sunrise; Long Island|long island iced tea; Meia de seda; Cerveja artesanal; Kombucha; Drambuie; Alexander
>c Martini; Piña colada; Quentão; Catuaba; Batida; Caipiroska; Cuba libre; Gin tônica; Aperol Spritz; Sidra; Campari; Jägermeister; Amarula; Absinto
>r Negroni; Cosmopolitan; Bloody Mary; Sex on the Beach; Daiquiri; Rabo de galo; Steinhäger; Hidromel; Soju; Vinho do Porto; Grappa; Pisco; Hi-fi; Kir Royal

salgados
+c Coxinha de frango; Pastel de carne|pastel de queijo; Sanduíche|lanche; Torta|torta salgada
+r Enrolado; Salgado assado; Salgado frito; Salsicha empanada; Coxinha de costela; Risole de camarão|rissole de camarão; Pão de pizza; Baguete; Abará; Nuggets; Folhado de frango
>c X-burguer; Folhado; Bolinho de bacalhau; Pastel de forno; Batata frita; Pão pizza; Sanduíche natural; Bolinho de carne; Bolinho de aipim; Quiche
>r Empanada; Cigarrete; Pão de calabresa; Crepe; Trouxinha

sorvete
+c Ninho com Nutella|ninho com nutela; Oreo|cookies and cream; Milho|milho verde; Chocolate com menta|chocomenta; Açaí com banana
+r Rum com passas; Banana split; Chocolate belga; Sensação; Cheesecake; Caramelo salgado; Capuccino|cappuccino; Frozen|frozen yogurt; Melancia; Blue ice|azul|unicórnio; Kinder Ovo|kinder; Mousse de maracujá; Petit gâteau; Trufado; Bombom; Laka; Pudim
>c Leite ninho; Cookies; Passas ao rum; Tutti-frutti; Chocolate branco; Torta de limão; Caramelo; Ovomaltine; Crocante; Sonho de valsa; Kit Kat; Romeu e Julieta; Paçoca; Leite condensado
>r Amarena; Frutas vermelhas

mamiferos
+c Urso polar|urso-polar; Pantera|pantera-negra; Bode
+r Camundongo; Dromedário; Mula; Gerbil; Impala
>c Porquinho-da-índia; Leão-marinho; Tamanduá; Tatu; Ser humano; Sagui; Mico-leão-dourado; Lobo-guará; Porco-espinho; Peixe-boi
>r Cutia; Quati; Doninha; Gazela

aves
+c Galinha-d'angola|galinha d'angola|angolinha|guiné
+r Abutre; Gralha-azul; Juriti; Maracanã; Urutau|mãe-da-lua
>c Quero-quero; João-de-barro; Pica-pau; Maritaca; Seriema; Tico-tico; Condor; Kiwi; Dodô
>r Tuiuiú; Perdiz; Coleiro; Trinca-ferro; Uirapuru; Martim-pescador; Mutum; Anu; Coruja-buraqueira; Sanhaço; Socó; Araponga; Saracura; Ararajuba; Inhambu

peixes
+c Peixinho dourado|peixe dourado|kinguio
+r Manjuba; Acará-bandeira|bandeira; Marlim; Vermelho; Parati; Oscar; Piapara
>c Badejo; Pescada; Arraia; Cavalo-marinho; Corvina; Betta; Guppy; Neon; Cavala
>r Acará; Piaba; Cascudo; Mandi; Curimbatá; Pirapitinga; Matrinxã; Peixe-voador; Peixe-lua; Pargo; Piau; Piraíba; Cioba

insetos
+r Taturana|lagarta-de-fogo; Mosquito da dengue|aedes; Caruncho; Mangangá; Maruim; Barbeiro|bicho-barbeiro; Bicho da goiaba
>c Percevejo; Bicho-pau; Mutuca; Borrachudo; Aedes aegypti; Barbeiro; Mamangava; Rola-bosta
>r Bicho-de-pé; Bicho-da-seda; Cochonilha; Pulgão; Gorgulho; Tanajura; Saúva; Tesourinha; Lacerdinha; Mosca-varejeira; Besouro-rinoceronte; Cigarrinha; Abelha-jataí; Efemérida

profissoes
+c Pintor|pintora; Padre; Pastor; Barbeiro; Motorista de aplicativo|uber|motorista de uber; Taxista; Caminhoneiro; Frentista; Empresário; Secretária|secretário; Recepcionista; Delegado; Treinador|técnico; Atleta; Bancário; Político; Prefeito; Vereador; Deputado; Presidente; Cirurgião; Pediatra; Dançarino|dançarina; Bailarino|bailarina; Palhaço; Mágico; DJ; Repórter; Apresentador; Gerente; Doméstica|empregada doméstica; Detetive; Salva-vidas; Agente funerário|coveiro; Pizzaiolo; Fazendeiro
+r Desenvolvedor|dev; Matemático; Vigia|vigilante; Promotor; Pesquisador; Feirante; Camelô|ambulante; Administrador; Corretor de imóveis; Publicitário; Cuidador|cuidadora; Motorista de ônibus; Cobrador; Maquinista; Marinheiro; Comandante; Senador; Governador; Professor universitário; Ginecologista; Dermatologista; Geógrafo; Sociólogo; Filósofo; Diretor; Produtor; Roteirista; Editor; Ilustrador; Tatuador; Joalheiro; Soldador; Torneiro mecânico; Operador de máquinas; Estoquista; Repositor; Analista; CEO|diretor executivo; Auditor; Perito; Investigador; Guarda municipal|guarda; Paramédico|socorrista; Técnico de enfermagem; Agente de saúde; Zelador; Síndico; Garimpeiro|minerador; Lenhador; Vaqueiro|peão|boiadeiro; Locutor; Narrador; Comentarista; Árbitro; Personal trainer; Professor de educação física; Coreógrafo; Cardiologista; Ortopedista; Oftalmologista; Psicanalista; Cabeleireira|cabeleireiro
>c Mecânico; Fotógrafo; Ator; Cantor; Músico; Escritor; Contador; Fisioterapeuta; Nutricionista; Farmacêutico; Designer; Vendedor; Caixa; Garçom; Faxineiro; Porteiro; Segurança; Gari; Carteiro; Agricultor; Pescador; Jogador de futebol; Juiz; Soldado; Cientista; Costureira; Manicure; Modelo; Youtuber; Influenciador; Motoboy; Açougueiro; Jardineiro; Babá; Carpinteiro; Astronauta; Streamer
>r Economista; Biólogo; Químico; Físico; Maquiador; Corretor; Psiquiatra; Tradutor; Intérprete; Bibliotecário; Historiador; Sapateiro; Relojoeiro; Ourives; Chaveiro; Vidraceiro; Serralheiro; Confeiteiro; Sommelier; Barista; Bartender; Apicultor; Despachante; Leiloeiro

cores
+c Cor de rosa|cor-de-rosa; Azul-escuro|azul escuro; Verde-escuro|verde escuro; Ouro; Prata; Castanho; Cinzento
+r Cor de pele; Verde-bandeira; Vermelho-sangue; Pérola; Cereja; Framboesa; Azul royal|royal; Azul tiffany|tiffany; Neon|verde neon; Telha; Abóbora; Tangerina; Limão; Canela; Chocolate; Café; Mel
>c Violeta; Bordô; Turquesa; Creme; Salmão; Coral; Caramelo; Mostarda; Verde-limão; Azul-marinho; Azul-claro; Azul-celeste; Azul-bebê; Rosa choque; Nude; Off-white; Verde-água; Pêssego; Azul-royal; Ciano; Magenta; Fúcsia; Gelo; Grafite; Chumbo; Cobre; Bronze; Lavanda; Verde-oliva; Verde-musgo
>r Índigo; Terracota; Ocre; Champanhe; Menta; Carmim; Escarlate; Púrpura; Caqui; Areia; Marfim; Ameixa; Berinjela; Jade; Esmeralda; Rubi; Safira; Petróleo; Ferrugem; Sépia

instrumentos
+c Guitarra elétrica; Baixo elétrico; Chocalho|maracas|maraca; Prato|pratos; Sintetizador; Caixa|caixa de bateria; Bumbo
+r Bongô; Conga; Cajón; Sino; Flauta transversal; Corneta; Metalofone; Apito; Piano de cauda; Contrabaixo acústico; Tímpano; Vibrafone; Bouzouki
>c Trombone; Tuba; Clarinete; Triângulo; Xilofone; Violoncelo; Viola; Berimbau; Cuíca; Surdo; Tamborim; Agogô; Reco-reco; Zabumba; Atabaque; Órgão; Flauta doce; Banjo; Viola caipira; Oboé; Gaita de foles; Castanholas; Escaleta; Bandolim; Harpa
>r Timbal; Gongo; Fagote; Flautim; Trompa; Alaúde; Cítara; Sitar; Didgeridoo; Kalimba; Ocarina; Pífano; Rabeca; Theremin; Glockenspiel; Marimba; Cravo; Balalaica; Tabla

jogos
+c Damas|dama; Baralho|cartas; Stop|adedonha; Forca; Mímica; Bingo; Quebra-cabeça; Dados
+r Palavras cruzadas; Sudoku; Loteria; Espadas; Resta um; Pega-varetas; Cilada; Master; Quem sou eu|quem sou eu?; Tapa Certo; Cuca Legal; Can Can; Pontinho; Sete e meio; Porrinha|palitinho; General|bozó|yahtzee; Pife-pafe; Sobe e desce; Jogo do mico
>c Cara a Cara; Perfil; Rouba-monte; Burro; Pife; Sueca; Blackjack; Copas; Gamão; Super Trunfo; Cacheta; Mico; Jenga; Twister; Scrabble
>r Bisca; Mau-mau; Tranca; Mahjong; Go; Xadrez chinês; Trilha; Stratego; Catan; Ticket to Ride; Dixit; Carcassonne; Codenames; Magic: The Gathering; Pokémon TCG; Yu-Gi-Oh!; Rummikub; Escopa

# ---- 04-comida2-geral
es_esporte
+c Musculação|academia; Mergulho
+r Ginástica rítmica; Iatismo; Alpinismo|montanhismo; Luta greco-romana; Kickboxing; Decatlo; Heptatlo; Salto em distância; Lançamento de dardo; Lançamento de disco; Corrida com obstáculos|corrida de obstáculos; Marcha atlética
>c Taekwondo; Muay thai; Esgrima; Hipismo; Remo; Canoagem; Rúgbi; Hóquei; Badminton; Xadrez; Sinuca; Boliche; Tiro com arco; Levantamento de peso; Triatlo; Maratona; Esqui; Snowboard; Motocross; Kart; Beach tennis; Futevôlei; Luta livre; Escalada; Crossfit; Patinação; Queimada; Polo aquático; Vela; Críquete
>r Dardos; Tiro esportivo; Fisiculturismo; Paraquedismo; Saltos ornamentais; Nado sincronizado; Bobsled; Curling; Luge; Biatlo; Rali; Frescobol; Padel; Squash; Peteca; Bocha; Kitesurf; Windsurf; Wakeboard; Stand up paddle; Bodyboard; Parkour; Slackline; Sumô; Kung fu; Aikido; Krav maga; Pentatlo moderno; Salto em altura; Salto com vara; Arremesso de peso; Esports; Polo

cm_pizza
+c Catupiry; Frango com cheddar; Mista
+r Kids|infantil; Californiana; Cebola; Coração; Pizza doce|doce; Beijinho; Sorvete
>c Lombo; Banana com canela; Carne seca; Cinco queijos; Rúcula com tomate seco; Champignon; Vegetariana; Moda da casa; Nutella; Costela; Strogonoff; Alho e óleo; Peito de peru; Pizza de cheddar
>r Abobrinha; Escarola; Aliche; Pizza de M&M's

cm_pao
+c Pão árabe|pão sírio|pão pita; Pão na chapa
+r Broa; Pão de mel; Pão de coco; Pão careca; Pão bengala; Filão; Pão d'água|pão de água; Misto quente|misto
>c Pão australiano; Pão doce; Sonho; Pão de batata; Pão de milho; Pão italiano; Torrada; Rosca; Brioche; Focaccia; Pão sueco; Bagel
>r Pão sovado; Pão de centeio; Tortilha; Naan; Pão de fermentação natural; Pão de minuto

cm_cafedamanha
+c Maçã; Sanduíche; Cereal com leite|sucrilhos|corn flakes; Frios; Iogurte com granola
+r Melão; Crepe; Wrap
>c Omelete; Pão na chapa; Capuccino; Salada de frutas; Ovo cozido; Nutella; Doce de leite; Leite condensado; Pão de forma; Bisnaguinha; Bolo de cenoura; Bolo de fubá; Rosca; Broa

cm_churrasco
+c Carne; Frango|frango assado; Coração|coraçãozinho; Asinha|asa|asa de frango; Pão; Mandioca|mandioca frita; Carvão; Espeto; Abacaxi
+r Cebola; Batata; Drumete; Banana; Pimentão; Legumes; Palmito; Polenta; Água; Gelo; Porco|carne de porco; Cordeiro|carneiro; Salmão|peixe; Camarão; Molho
>c Alcatra; Contrafilé; Abacaxi com canela; Medalhão; Kafta; Coxinha da asa; Picanha suína; Chimichurri; Costelinha de porco; Milho na brasa
>r Panceta; Ancho; Chorizo; Tomahawk; Prime rib; Salsichão; Sobrecoxa; Cebola na brasa; Farofa de ovo; Salada de batata

cm_cafe
+c Chocolate quente; Café passado|café de filtro|café de coador
+r Nescafé; Café de prensa|prensa francesa; Café com leite condensado; Café gelado|café com gelo; Café da roça|café de bule; Café cremoso
>c Irish coffee; Café com chantilly; Café descafeinado; Cold brew; Café solúvel; Carioca; Lungo; Affogato
>r Flat white; Cortado; Café turco; Café com canela; Café bombom; Dalgona

cm_cha
+c Chá de boldo|boldo; Chá de camomila|camomila; Chá de hortelã|hortelã; Chá de gengibre|gengibre; Chá Leão|leão|mate leão
+r Chá de cebola; Chá de morango; Chá de jasmim; Sálvia; Lipton; Chá de cogumelo; Anis; Folha de maracujá; Chá de pitanga; Chá de goiabeira
>c Chimarrão; Tereré; Chá de maçã; Chá de frutas vermelhas; Chá branco; Chá de limão; Chá de alecrim; Earl Grey; Chá de quebra-pedra; Chá de cavalinha; Chá-de-bugre
>r Chá de cravo; Oolong; Chai; Rooibos; Chá de alho; Chá de pêssego; Chá de abacaxi; Jasmim; Carqueja; Espinheira-santa; Chá de casca de laranja; Chá de louro; Chá de anis-estrelado; Valeriana; Chá de maracujá; Chá de amora

cm_boteco
+c Porção de batata|batata; Queijo|queijo coalho; Coração|coraçãozinho; Cerveja|chope; Cachaça|pinga|caipirinha; Petisco|tira-gosto|porção mista
+r Ovo colorido; Lula|anéis de lula; Pão com mortadela; X-burguer; Torresminho; Salaminho; Iscas de fígado; Contra-filé|alcatra; Ovo cozido; Manjuba
>c Linguiça; Dobradinha; Fígado acebolado; Jiló frito; Anel de cebola; Pernil; Pururuca; Bolinho de aipim; Croquete; Rissole; Sardinha frita; Peixe frito
>r Tremoço

japonesa
+c Salmão|peixe cru; Shoyu; Combinado|barca; Frango teriyaki
+r Missô; Tofu; Katsu; Saquê; Shitake; Gengibre; Nori|alga; Atum; Poke; Filadélfia|philadelphia; Skin; Tataki; Carpaccio; Ceviche; Teppanyaki; Omurice; Wagyu|kobe
>c Joe; Harumaki; Sunomono; Onigiri; Udon; Mochi; Matcha; Shimeji; Wasabi; Kani; Karaage; Tonkatsu; Soba
>r Gunkan; Okonomiyaki; Takoyaki; Katsudon; Donburi; Gyudon; Yakitori; Dorayaki; Yakimeshi; Sukiyaki; Shabu-shabu; Bentô; Curry japonês; Taiyaki; Dango; Tamagoyaki; Natto

massas
+c Macarrão|massa; Carbonara|espaguete à carbonara; Bolonhesa|macarrão à bolonhesa; Ao sugo|macarrão ao sugo; Alho e óleo
+r Fideo|fideuá; Caracol|cavatappi
>c Miojo; Letrinha; Padre nosso; Yakisoba; Rondelli; Conchiglioni; Sorrentino
>r Orecchiette; Ziti; Agnolotti; Macarrão de arroz; Soba; Udon

queijos
+c Catupiry; Muçarela de búfala|búfala|mussarela de búfala; Queijo ralado|parmesão ralado; Queijo branco
+r Polenguinho|polenghi; Serrano; Quark; Provolone defumado; Gorgonzola dolce; Queijo amarelo
>c Cottage; Queijo do reino; Queijo de cabra; Canastra; Burrata; Mascarpone; Gruyère; Roquefort; Meia cura; Minas padrão; Queijo colonial
>r Pecorino; Edam; Manchego; Grana Padano; Raclette; Estepe; Tilsit

temperos
+c Cebola; Vinagre; Limão; Azeite; Açúcar; Caldo Knorr|caldo de galinha|caldo knorr|knorr; Tempero completo|tempero pronto; Alho e sal
+r Anis; Molho inglês; Glutamato|glutamato monossódico; Açafrão-da-terra; Pimenta-de-cheiro; Pimenta biquinho; Pimenta dedo-de-moça; Raiz-forte; Segurelha; Mostarda em grão
>c Pimenta-do-reino; Cravo; Pimenta calabresa; Lemon pepper; Sazón; Shoyu; Erva-doce; Mostarda; Chimichurri; Wasabi
>r Endro; Estragão; Pimenta-caiena; Tempero baiano; Ervas finas; Zaatar; Pimenta-rosa; Pimenta-síria; Garam masala; Manjerona; Feno-grego; Sumagre

bi_zoo
+c Golfinho; Tubarão; Pato; Cavalo; Burro|jumento; Porco; Cabra|bode; Ovelha; Pônei
+r Alce; Ganso; Mico; Arraia; Cavalo-marinho; Polvo; Água-viva; Ornitorrinco
>c Tamanduá; Bicho-preguiça; Leão-marinho; Lobo-guará; Jiboia; Quati; Tatu; Peixe-boi; Sagui; Porco-espinho
>r Urso-pardo; Gazela; Ocapi

bi_arvores
+r Amendoeira; Cerejeira-do-japão|sakura; Chichá; Árvore de Natal
>c Jequitibá; Sequoia; Aroeira; Jatobá; Pereira; Nogueira; Acácia; Quaresmeira; Manacá-da-serra; Pitangueira; Aceroleira; Amoreira; Paineira; Buriti; Açaizeiro; Babaçu; Carnaúba; Cacaueiro; Cafeeiro; Cipreste; Abeto
>r Embaúba; Peroba; Bétula; Faia; Olmo; Plátano; Bordo; Sibipiruna; Umbuzeiro; Pequizeiro; Angico; Sumaúma; Pau-ferro; Oiti; Tamarindeiro; Teixo; Angelim

bi_flores
+c Rosa vermelha|rosa branca; Flor de maracujá|maracujá
+r Flor de cacto|cacto
>c Petúnia; Gerânio; Amor-perfeito; Bougainville; Onze-horas; Maria-sem-vergonha; Dente-de-leão; Narciso; Íris; Gardênia; Lírio-da-paz; Copo-de-leite; Estrelícia; Peônia; Flor de laranjeira; Magnólia
>r Jacinto; Glicínia; Flor-de-lis; Lisianto; Alstroeméria; Cravina; Boca-de-leão; Calêndula; Zínia; Brinco-de-princesa; Tagetes; Gipsofila; Agapanto; Kalanchoe; Cosmos; Sálvia; Malva; Protea; Edelvais; Vinca; Anêmona; Ranúnculo; Frésia; Gladíolo

am_nome
+c Márcia; Joana; Roberta; Anderson; Robson; Kauã; Ryan
+r Eloá; Cleiton|cleyton; Kaique
>c Lorenzo; Théo; Samuel; Fernando; Ricardo; Eduardo; Alexandre; André; Diego; Vinícius; Caio; Igor; Murilo; Henrique; Helena; Valentina; Isabela; Manuela; Luíza; Giovanna; Lara; Patrícia; Carla; Gabriela; Rafaela; Vitória; Bianca; Natália; Aline; Jéssica; Vanessa; Renata; Cristina; Adriana; Sandra; Luana; Yasmin; Cecília; Clara; Lívia; Sara; Rebeca; Heloísa; Débora; Priscila; Tatiana; Carolina; Paula; Simone; Nicolas; Vitor; Fábio; Sérgio; Roberto; Renato; Jorge; Mário; Júlio; Rita; Lúcia; Regina; Otávio; Joaquim
>r Raimunda; Francisca; Emanuelly; Ester; Kelly; Vera; Viviane; Wesley; Wellington; Jefferson; Everton; Edson; Washington; Benício; Raul; Márcio; Rogério; César; Gilberto; Raimundo; Sebastião; Benedito; Manoel; Severino; Geraldo

am_materia
+r Ética; Cidadania; Empreendedorismo; Tecnologia
>c Gramática; Ensino Religioso; Robótica; Contabilidade; Publicidade; Jornalismo; Letras; Nutrição; Fisioterapia; Farmácia; Veterinária; Ciência da Computação; Design; Gastronomia; Relações Internacionais; Engenharia Civil; Engenharia Elétrica; Engenharia Mecânica; Engenharia de Produção; Álgebra; Geometria; Teatro; Cinema; Biomedicina; Programação; Sistemas de Informação; Moda (ou Têxtil e Moda); Agronomia (ou Engenharia Agronômica); Cálculo; Estatística; Astronomia; Francês; Alemão; Dança
>r Turismo (ou Lazer e Turismo); Latim; Zootecnia

am_sentimento
+c Depressão; Fome; Sono; Dor; Autoestima|amor-próprio
+r Sede; Carência; Apego; Tesão; Rejeição
>c Compaixão (ou Piedade, Pena); Empatia; Desejo; Cansaço; Euforia; Frustração; Decepção; Remorso (ou Arrependimento); Rancor (ou Ressentimento); Mágoa; Confiança; Insegurança; Timidez; Admiração; Amizade; Alívio; Satisfação; Melancolia; Pânico; Pavor (ou Terror); Prazer; Nostalgia; Irritação; Curiosidade; Confusão
>r Ternura; Êxtase; Impaciência; Indignação; Desprezo (ou Desdém); Vaidade; Humildade; Dúvida; Vazio; Abandono

am_natureza
+c Sol|dia de sol; Calor; Frio; Nuvem; Cachoeira; Incêndio|incêndio florestal
+r Ventania; Cometa; Aurora; Crepúsculo; Fonte termal
>c Frente fria; Onda de calor; Brisa; Redemoinho; Estrela cadente; Lua cheia; El Niño; Fotossíntese; Evaporação; Aquecimento global; Efeito estufa; Erosão; Ressaca
>r Tromba d'água; La Niña; Monção; Tempestade de areia; Chuva ácida; Gêiser

am_data
+c Independência do Brasil|independência|dia da independência
+r Dia do Saci; Dia do Sexo
>c Dia da Árvore; Dia do Meio Ambiente; Dia do Folclore; Dia do Estudante; Ação de Graças; Ano Novo Chinês; Dia do Médico; Dia do Beijo; Dia do Rock; Dia de São Jorge; Dia de São Cosme e Damião; Dia da Bandeira; Dia do Orgulho LGBT; Dia da Pizza
>r Dia de São Patrício; Hanukkah; Ramadã; Diwali; Dia dos Mortos; 4 de Julho; Dia do Enfermeiro; Dia da Secretária; Dia do Orgulho Nerd; Dia de São Valentim

am_superpoder
+r Raio|soltar raios; Força sobre-humana; Absorver poderes|absorção de poderes; Criar portais|portal; Imunidade; Super salto; Vento; Piromancia
>c Superinteligência; Hipnose; Sentido aranha; Escalar paredes; Invulnerabilidade; Levitar; Visão noturna; Controlar a terra; Controlar o vento; Ilusão; Sorte; Explodir coisas; Controlar sombras (ou Umbracinese); Controlar a luz (ou Fotocinese)
>r Controlar metal (ou Ferrocinese); Ecolocalização; Sopro congelante; Controlar plantas (ou Clorocinese); Controlar emoções

# ---- 05-cultura
redes
+r AliExpress; 99 Táxi|99 taxi; Booking; OnlyFans; Patreon; YouTube Music; Apple Music; iCloud; Dropbox
>c Gmail; Waze; Google Maps; Messenger; Zoom; Amazon; Mercado Livre; Shopee; Shein; Nubank; ChatGPT; Disney+; Prime Video; HBO Max; Globoplay; Tinder; Orkut; MSN; Roblox; Teams; Skype; Duolingo; Airbnb; PicPay; 99; Rappi; CapCut; Canva
>r Tumblr; MySpace; Signal; Clubhouse; Vine; Deezer; BeReal; Bumble; Google Drive; Wattpad; Strava; Letterboxd; Kick; Periscope; Flickr; WeChat; LINE; Quora; Medium; Goodreads; Bluesky

consoles
>c Nintendo; Game Boy Advance; Nintendo 3DS; GameCube; Wii U; PS Vita; Xbox Series X; Xbox Series S; Switch 2; Polystation; Game Boy Color; Dreamcast; Sega Saturn
>r Steam Deck; Game Gear; Neo Geo; Odyssey; Phantom System; Dynavision; 3DO; Virtual Boy; TurboGrafx-16; N-Gage

games
+r Gears of War; Bomba Patch; Far Cry; Quake; Hearthstone; Honkai; Worms; GTA San Andreas|san andreas
>c Tekken; Overwatch; PUBG; Crash Bandicoot; Donkey Kong; Kirby; Super Smash Bros.; Animal Crossing; Five Nights at Freddy's; Need for Speed; Genshin Impact; Just Dance; Guitar Hero; Spider-Man (jogo); Temple Run; Flappy Bird; Assassin's Creed; Halo; Uncharted; Dota; Apex Legends; Rocket League; Final Fantasy; Elden Ring; Skyrim; Cuphead; Bomberman; Stardew Valley; Terraria; Hollow Knight; Mega Man
>r Spyro; Metroid; Splatoon; Celeste; Undertale; Hades; Batman: Arkham; Bioshock; StarCraft; Warcraft; King of Fighters; Silent Hill; Contra; Castlevania; Top Gear

herois
+c Arlequina; Venom; Magneto; Professor X|professor xavier; Chapolin Colorado|chapolin
+r Quarteto Fantástico; Miss Marvel|ms marvel; Eternos; Canário Negro; Homem-Borracha; Spawn; Hellboy; Invencível; Omni-Man; Capitão Planeta; Máquina de Combate; Miles Morales|homem-aranha miles morales; Spider-Gwen|gwen stacy|mulher-aranha
>c Ciborgue; Shazam; Robin; Mulher-Gato; Homem-Formiga; Visão; Feiticeira Escarlate; Groot; Rocket; Senhor das Estrelas; Gamora; Drax; Ciclope; Tempestade; Demolidor; Coisa; Supergirl; Batgirl; Falcão; Soldado Invernal; Jean Grey; Vampira; Justiceiro; Motoqueiro Fantasma; Mulher-Hulk; Surfista Prateado
>r Vespa; Mantis; Noturno; Colossus; Fera; Luke Cage; Punho de Ferro; Jessica Jones; Senhor Fantástico; Mulher Invisível; Tocha Humana; Nova; Shang-Chi; Blade; Cavaleiro da Lua; Mercúrio; X-23; Arqueiro Verde; Asa Noturna; Besouro Azul; Átomo; Caçador de Marte; Zatanna; Constantine; Monstro do Pântano

series
+c Malhação; Vai que Cola; Você (You)|você
+r Family Guy|uma família da pesada; South Park; Dom; Sai de Baixo; Irmãos à Obra; Arrow; The Flash; The 100; O Gambito da Rainha|gambito da rainha; Eu, a Patroa e as Crianças|eu a patroa e as crianças; 24 Horas; Heroes; The Good Place; One Piece (série); Avatar: A Lenda de Aang (série)|avatar; The Chosen; O Eternauta
>c House; Dois Homens e Meio; Sherlock; A Casa do Dragão; Vikings; Narcos; Sex Education; Rick and Morty; A Grande Família; Glee; Pretty Little Liars; The Vampire Diaries; Teen Wolf; Riverdale; Suits; Família Moderna; Todo Mundo Odeia o Chris; Um Maluco no Pedaço; Cobra Kai; Emily em Paris; The Good Doctor; Arcane; Loki; WandaVision; Doctor Who; The Umbrella Academy; Ozark; Smallville
>r BoJack Horseman; Família Soprano; The Wire; Mad Men; True Detective; Westworld; Succession; Ted Lasso; The Bear; Sintonia; Cidade Invisível; Os Normais; Mindhunter; Seinfeld; Desperate Housewives; Community; Parks and Recreation

cu_desenhos
+c Mickey Mouse|mickey; Pato Donald; Teletubbies; Barney|barney e seus amigos; Castelo Rá-Tim-Bum
+r BoJack Horseman|bojack; Avatar: A Lenda de Aang|a lenda de aang; Kung Fu Panda; Os Castores Pilantras; O Show do Pateta|pateta; George, o Curioso|george; Caillou; Bob, o Construtor|bob o construtor; O Mundo de Beakman|beakman; O Pequeno Príncipe; Os Sete Monstrinhos; Três Espiãs Demais|totally spies; Chaves em Desenho Animado|chaves animado; O Máskara|o maskara; Mr. Bean (desenho)|mr bean; O Gato de Botas; O Rei Leão; A Pequena Sereia
>c Jimmy Neutron; A Vaca e o Frango; Zé Colmeia; O Show da Luna; Steven Universo; Irmão do Jorel; Rugrats: Os Anjinhos; Hey Arnold!; Doug; Tartarugas Ninja; Digimon; Yu-Gi-Oh!; Beyblade; Futurama; Catdog; Duck Tales; Bluey; Masha e o Urso; Dora, a Aventureira; Backyardigans; Pocoyo; Sítio do Picapau Amarelo; Miraculous; Gravity Falls; Snoopy; Garfield e Seus Amigos; Liga da Justiça; Homem-Aranha; X-Men; Batman: A Série Animada; Sailor Moon; Manda-Chuva; Tico e Teco; Pinky e o Cérebro; Animaniacs
>r Historietas Assombradas; She-Ra; Timão e Pumba; Cocoricó; Star vs. as Forças do Mal; Tiny Toon

es_timesbr
+r Sergipe; Nacional-AM|nacional

es_jogadoresbr
+r Felipe Melo; Julio Baptista|júlio baptista; Luisão; Mancini; Sissi; Debinha; Kerolin; Leandro; Valdir Peres; Diego Costa; Jô; Everton Cebolinha|everton; Savinho|sávio; Vitor Roque; João Pedro; Andreas Pereira
>c Gabriel Jesus; Richarlison; Philippe Coutinho; Hulk; Robinho; Fred; Oscar; Marquinhos; Militão; Lucas Paquetá; Bruno Guimarães; Firmino; Éderson; Dida; Marcos; Júlio César; Tostão; Jairzinho; Rivellino; Falcão; Carlos Alberto Torres; Edmundo; Juninho Pernambucano; Denílson; Lúcio; Zé Roberto; Júnior; Renato Gaúcho; Estêvão; Paulinho; Antony; Gabriel Martinelli; Formiga; Cristiane
>r Careca; Gérson; Nilton Santos; Didi; Vavá; Zagallo; Leônidas da Silva; Mauro Silva; Djalminha; Alex; Diego; Elano; Luís Fabiano; Gilberto Silva; Juan; Maicon; Éder; Willian; Douglas Costa; Vampeta; Ricardinho; Edílson; Pepe; Friedenreich

es_craques
+r Zlatan|ibra; Klose; Gavi; Falcao|falcao garcía|radamel falcao; Alexis Sánchez; Vidal|arturo vidal; Guerrero|paolo guerrero; Pulisic; Landon Donovan|donovan; Chicharito; Ochoa|memo ochoa; Cuauhtémoc Blanco; Cancelo|joão cancelo; Rafael Leão; João Félix
>c Beckenbauer; Platini; Eusébio; Di Stéfano; Puskás; Neuer; Buffon; Casillas; Sergio Ramos; Piqué; Maldini; Totti; Pirlo; Del Piero; Baggio; Gerrard; Lampard; Rooney; Van Basten; Robben; Cavani; Agüero; Tevez; Riquelme; Dybala; Lautaro Martínez; Julián Álvarez; Kanté; Pogba; Drogba; Eto'o; Son; Courtois; Kroos; Müller; Pedri; Rodri; Valverde; James Rodríguez; Figo; Bruno Fernandes; Bernardo Silva; Forlán; Puyol; Batistuta; Hazard; Lukaku; Higuita; Valderrama
>r Baresi; Vieira; Cantona; Scholes; Giggs; Gullit; Rijkaard; Bergkamp; Van Persie; Sneijder; Weah; Okocha; Yaya Touré; Nakata; Lahm; Schweinsteiger; Ballack; Kahn; Matthäus; Rummenigge; Gerd Müller; Kvaratskhelia; Osimhen; Chilavert; Zamorano; Cubillas; Hugo Sánchez; Rui Costa; Shevchenko

monumentos
+c Pirâmides|pirâmides do egito; Maracanã; MASP; Congresso Nacional; Catedral de Brasília; Pelourinho; Elevador Lacerda; Teatro Amazonas; Museu do Amanhã; Casa Branca|white house; Las Vegas|strip de las vegas
+r Castelo de Neuschwanstein|neuschwanstein|castelo da cinderela; Champs-Élysées; Castelo de Windsor; Abadia de Westminster; Canal de Veneza|veneza|gôndola; Templo de Zeus; Park Güell; Santuário de Fátima; Ponte Estaiada; Sambódromo; Wall Street; Pentágono; Ópera de Sydney|opera house
>c Partenon; Empire State Building; Kremlin; Praça Vermelha; Notre-Dame; Basílica de São Pedro; Capela Sistina; Fontana di Trevi; Palácio de Buckingham; London Eye; Tower Bridge; Central Park; Hollywood (letreiro); Monte Rushmore; Grand Canyon; Cataratas do Niágara; Disney World; Monte Fuji; Cataratas do Iguaçu; Muro de Berlim; Portão de Brandemburgo; Cidade Proibida; Palácio de Versalhes
>r Angkor Wat; Alhambra; Torre de Tóquio; Ilha de Páscoa; Moai; Atomium; Manneken Pis; Catedral de São Basílio; Hagia Sophia; Mesquita Azul; Petronas Towers; Marina Bay Sands; Burj Al Arab; Torre de Belém; Mosteiro dos Jerônimos; Obelisco de Buenos Aires; Caminito; Mont Saint-Michel; Panteão de Roma; Ponte Vecchio; Duomo de Florença

ge_estadosbr
>e Sergipe; Tocantins; Acre
>m Rondônia; Amapá; Roraima

# ---- 06-rockinrio
# Rock in Rio: line-ups de todas as edições no Brasil (1985 a 2026), conferidos em matérias da imprensa
mu_rockinrio
+r Milton Nascimento; Ed Motta; NX Zero; Legião Urbana; Diogo Nogueira; Jota Quest; João Donato; Cidade Negra; Martinho da Vila; Emicida; Skank; Pitty; Os Mutantes; David Guetta; Fernanda Abreu; Andre Matos; CPM 22; Alice Cooper; Mano Brown; Raimundos; Alcione; Kane Brown; Ludmilla; Marshmello; Racionais MC's; Criolo; MC Hariel; Luísa Sonza; Matuê; Djavan; Ferrugem; Pedro Sampaio; Chitãozinho & Xororó; Ana Castela; Luan Santana; Daniela Mercury; Ryan SP; Zeca Pagodinho; Livinho; MC Don Juan; Tati Quebra Barraco; Péricles; Belo; Stray Kids; J Balvin; João Gomes; Engenheiros do Hawaii; Cássia Eller
+e Maria Gadú; Mariana Aydar; Sandra de Sá; Cibelle; Angra; Tarja Turunen; Marcelo D2; Céu; Angélique Kidjo; Maria Rita; The Offspring; Zélia Duncan; Olodum; Zé Ramalho; Adam Lambert; Ira!; Ultraje a Rigor; CeeLo Green; Linn da Quebrada; Gaby Amarantos; Fafá de Belém; Anthrax; Anavitória; L7nnon; MC Poze do Rodo; Camila Cabello; Orochi; Lexa; MC Cabelinho; MC Daniel; Kevin o Chris; Pato Fu; Deep Purple; Planet Hemp; Felipe Ret; Xande de Pilares; Gloria Gaynor; Pocah; Filipe Ret; Jorge Aragão; Djonga; Cidinho & Doca; Roberto Menescal; Marvvila; Sheryl Crow
+m Móveis Coloniais de Acaju; Bebel Gilberto; Stone Sour; Tulipa Ruiz; Nação Zumbi; Esperanza Spalding; Matanza; Korzus; Marcelo Jeneci; Afrika Bambaataa; Paula Lima; Maná; Júpiter Maçã; Tiê; Zeca Baleiro; Arnaldo Antunes; Tom Zé; Living Colour; Autoramas; Nando Reis; Alice in Chains; Rob Zombie; Matchbox Twenty; Mallu Magalhães; Paul Oakenfold; Gogol Bordello; Lenine; Moraes Moreira; Roberta Sá; Helloween; Destruction; Krisiun; Viper; OneRepublic; The Script; Arthur Verocai; Gojira; Ministry; Doro Pesch; Magic!; Eumir Deodato; Gui Boratto; Lamb of God; Halestorm; Vintage Culture; Steve Vai; Nightwish; Moonspell; Sérgio Mendes; Carlinhos Brown; Def Leppard; Scalene; Alter Bridge; Boogarins; Chic; Karol Conka; Supla; Melody Gardot; The Pretty Reckless; Ego Kill Talent; Ellie Goulding; Bebe Rexha; Blaya; Gloria Groove; Tenacious D; Edi Rock; Pavilhão 9; Goo Goo Dolls; Kell Smith; Panic! at the Disco; Rael; Baco Exu do Blues; Rincon Sapiência; Robin Schulz; Cat Dealers; Bruno Martini; Torture Squad; Nervosa; Vini Vici; Infected Mushroom; Saulo; Giulia Be; Alesso; DJ Marlboro; King Crimson; O Terno; Twenty One Pilots; Bullet for My Valentine; Black Pantera; Ratos de Porão; Crypta; Xamã; MC Carol; Teto; Migos; Marina Sena; Lost Frequencies; Lucy Alves; Corinne Bailey Rae; Duda Beat; Supercombo; Bastille; Kaskade; Rita Ora; Macy Gray; Priscilla Alcântara; 21 Savage; Wiu; Veigh; Deadmau5; Zara Larsson; Penélope; DJ Snake; Hermeto Pascoal; Fundo de Quintal; Cyndi Lauper; Tyla; BaianaSystem; Margareth Menezes; Mochakk; MC IG; Leila Pinheiro; Wanda Sá; Akon; Mart'nália; John Summit; Bring Me the Horizon; Laufey; Roupa Nova; Guilherme Arantes; Fatboy Slim; Hwasa; Mumford & Sons; Go-Go's; Queensrÿche; Lobão; Rob Halford; Francisco, el Hombre
+l Orkestra Rumpilezz; Rui Veloso; Andreas Kisser; The Asteroids Galaxy Tour; The Gift; Marcelo Yuka; Karina Buhr; Mike Patton; Coheed and Cambria; BNegão; Les Tambours du Bronx; Curumin; Buraka Som Sistema; Monobloco; Frejat; Cidadão Instigado; Jorge Drexler; Detonautas Roque Clube; David Fonseca; Xutos & Pontapés; Marcelo Camelo; Selah Sue; Vintage Trouble; Jesuton; Flávio Renegado; Orelha Negra; Otto Knows; Marky Ramone; Michael Graves; Kimbra; Samuel Rosa; Aurea; Gesaffelstein; Brodinski; Sebastian Bach; Ben Harper; Grace Potter and the Nocturnals; Donavon Frankenreiter; Phillip Phillips; Orquestra Imperial; Jovanotti; Kai Hansen; Rappin' Hood; Tony Tornado; Dee Snider; Michael Kiske; Crookers; Headhunterz; Tropkillaz; Alice Caymmi; De La Tierra; Matthias Tanzmann; AlunaGeorge; Raul Midón; Diego Miranda; Walk the Moon; Tears for Fears; Miguel; Davi Moraes; Nile Rodgers; Arthur Brown; Bomba Estéreo; The Kills; Republica; Xênia França; Lellê; The Martinez Brothers; Ana Cañas; Érika Martins; Paulo Miklos; As Bahias e a Cozinha Mineira; Plutão Já Foi Planeta; Mahmundi; Dona Onete; Jaloo; Ibeyi; Claustrofobia; Buchecha; Carolina Deslandes; Melim; Capitão Fausto; Mayra Andrade; Papatinho; WC no Beat; Ben Böhmer; Jão; Di Ferrero; Vitor Kley; Gilsons; Bala Desejo; Jovem Dionísio; Luedji Luna; Karan Aujla; Christone Kingfish Ingram; Thiago Pantaleão; Mestrinho; Amaro Freitas; Bixiga 70; Tássia Reis; Carminho; Rogério Flausino; Toni Garrido; Simone Mendes; Majur; Gang do Eletro; Cláudio Zoli; Hyldon; Leo Gandelman; Lia de Itamaracá; Jon Batiste; PJ Morton; Duquesa; Jota.pê; Zaynara; Dino D'Santiago; Eduardo Dusek; Debbie Gibson; Information Society; Deee-Lite; Happy Mondays

# ---- 07-fatos
# fatos recentes conferidos na imprensa (16/12)
mx_oscar
+r Uma Batalha Após a Outra|=One Battle After Another|uma batalha apos a outra
mx_bola_ouro
+r Harry Kane|kane
mcu
+r Homem-Aranha: Um Novo Dia|=Spider-Man: Brand New Day|um novo dia|homem aranha um novo dia
spielberg
+r Dia D|=Disclosure Day|Disclosure Day


# ---- 18/12 (pedido do quito): listas do dia a dia mais completas
frutas
+r Laranja-lima|laranja lima; Laranja-pera|laranja pera; Banana-maçã|banana maçã; Banana-da-terra|banana da terra; Maçã-verde|maçã verde; Uva-verde|uva verde; Ponkan|mexerica-ponkan|tangerina ponkan; Limão-taiti|limão taiti
+e Pomelo; Toranja; Melão-cantalupo|cantalupo; Laranja-bahia|laranja-da-baía|laranja da bahia; Ameixa-preta|ameixa preta; Ananás; Mamão-papaia|papaia; Pera-asiática|nashi; Coco-verde|coco verde
+m Jambolão|jamelão; Figo-da-índia|figo da índia; Maracujá-doce|maracujá doce; Araticum; Gabiroba|guabiroba; Pitomba; Fruta-pão|fruta pão; Noni; Juçara; Tucumã; Taperebá; Cajá-manga|cajarana; Banana-ouro|banana ouro; Cidra; Baru; Tamarillo|tomate-de-árvore
+l Cajuzinho-do-cerrado; Marolo; Patauá; Cambucá; Cabeludinha; Oiti; Sapucaia; Araçá-boi; Abricó-do-pará; Cereja-do-rio-grande; Uva-japonesa|uva japonesa; Melão-pepino|pepino-doce
+u Puçá; Akee|aki; Pulasan; Langsat; Rambai

instrumentos
+r Acordeão|acordeom|sanfona; Melódica|escaleta; Piano elétrico; Bateria eletrônica; Tantã|tan-tan|tantan; Berrante; Flauta de pã|flauta pan; Violão de 7 cordas|violão de sete cordas|sete cordas
+e Bombardino|eufônio; Clarone|clarinete baixo; Pandeirola; Afoxé|xequerê; Matraca; Rebolo; Alfaia; Timbales; Tom-tom|tom; Cowbell; Claves; Güiro|guiro; Kazoo; Charango; Lira; Taiko; Darbuka|darbouka; Hammond|órgão hammond; Moog; Sampler; Pratos de choque|chimbal|hi-hat
+m Flugelhorn; Bandoneón|bandoneon; Concertina; Harmônio; Woodblock|bloco de madeira; Sinos tubulares; Carrilhão; Quena; Zampoña; Viola de cocho; Craviola; Guitarra baiana; Harpa paraguaia; Saltério; Guzheng; Shakuhachi; Gamelão|gamelan; Mbira; Kora; Oud|alaúde árabe; Saz; Duduk; Gonguê; Agbê; Ilu; Keytar
+l Dulcimer; Berimbau de boca; Oito baixos|sanfona de oito baixos|pé de bode; Clarim; Shofar; Mellotron; Bombo leguero; Cuatro; Pipa (instrumento)|pipa chinesa

moveis
+r Mesa de cabeceira|criado-mudo; Cadeira de escritório|cadeira giratória; Armário de cozinha; Cama de casal; Cama de solteiro; Banquinho|banco; Poltrona reclinável|poltrona do papai; Mesa do computador|mesa de computador
+e Bancada; Mesa de escritório; Closet; Espreguiçadeira; Mesa lateral|mesa de canto; Mesa dobrável; Armário de banheiro; Estante de livros|estante
+m Guarda-louça; Treliche; Trocador; Cadeirão|cadeira de alimentação|cadeirinha de comer; Cercadinho; Vitrine; Ilha de cozinha|ilha; Banco de jardim; Armário embutido; Gabinete de banheiro|gabinete; Rack de TV; Porta-revistas
+l Paneleiro; Camiseiro; Mocho; Console; Étagère de parede; Prateleira flutuante; Sofá retrátil; Poltrona Charles Eames|eames; Cadeira Tulipa

insetos
+c Pernilongo|muriçoca|carapanã; Marimbondo; Cupim
+r Zangão|zangão; Formiga-de-fogo|lava-pés|formiga lava-pés; Maria-fedida|fede-fede|percevejo-verde; Lavadeira|libélula; Pirilampo|vaga-lume; Barata-d'água|barata d'água; Bicho-lixeiro|bicho lixeiro; Borboleta-monarca|monarca
+e Mosca-branca; Broca; Bicho-da-farinha|tenébrio; Serra-pau; Mosquito-palha|birigui; Barata-francesinha|francesinha; Borboleta-azul|morpho; Abelha-sem-ferrão|meliponíneo; Formiga-cortadeira
+m Bicho-mineiro; Lagarta-do-cartucho; Besouro-bombardeiro; Uruçu; Mandaçaia; Cavalo-do-cão; Mariposa-atlas; Abelha-europeia|abelha-africanizada; Tripes; Joaninha-asiática
+l Besouro-golias|golias; Besouro-tigre; Bicho-de-cesto; Mané-magro; Vespa-do-figo; Mosca-da-bicheira; Cigarra-periódica

legumes
+r Aipim|macaxeira|mandioca; Moranga|abóbora-moranga; Tomate-cereja|tomate cereja; Alface-americana|alface americana; Pimenta-malagueta|malagueta; Manjericão; Hortelã; Cebola-roxa|cebola roxa; Feijão-verde|vagem; Champignon; Abóbora-cabotiá|cabotiá|abóbora japonesa
+e Repolho-roxo|repolho roxo; Pimenta-biquinho|biquinho; Pimenta-dedo-de-moça|dedo-de-moça; Fava; Soja; Minimilho|mini milho|milho baby; Shiitake|shitake; Shimeji; Alecrim; Orégano; Louro; Feijão-fradinho|fradinho; Jerimum|abóbora
+m Ervilha-torta; Cúrcuma|açafrão-da-terra; Tomilho; Sálvia; Kale|couve kale; Couve-chinesa|acelga chinesa; Broto de alfafa; Vinagreira|hibisco|cuxá; Jambu; Feijão-de-corda; Andu|feijão-guandu|guandu; Amendoim; Edamame
+l Chalota|echalote|cebola-chalota; Jicama; Peixinho-da-horta; Cebolinha-francesa|ciboulette; Estragão; Cerefólio; Mostarda-roxa

ferramentas
+r Fita métrica; Carrinho de mão; Escada; Alavanca; Broca; Espátula; Lixadeira; Roçadeira; Cortador de grama; Canivete|canivete suíço
+e Chave de grifo|grifo; Alicate universal|alicate; Macaco|macaco hidráulico; Régua; Trincha; Desentupidor; Serra mármore|serra de mármore; Enxadão; Forcado; Compasso; Policorte; Furadeira de bancada
+m Alicate de bico; Chave de vela; Chave combinada; Soquete|jogo de soquetes|catraca; Compressor; Pistola de pintura; Torno; Cinzel; Raspador; Nível a laser; Prensa; Chave de teste|chave teste; Mangueira de nível; Linha de pedreiro
+l Alicate desencapador; Alicate amperímetro; Serra de fita; Serra copo; Ponteiro; Sacho; Tenaz; Forja; Fole

co_brinquedos
+r Trenzinho|trem de brinquedo; Caminhãozinho|caminhão de brinquedo; Ludo; Papagaio|pipa|raia; Estilingue|atiradeira|bodoque; Pianinho|piano de brinquedo; Espada de brinquedo|espadinha; Motoca|motoquinha; Pato de borracha|patinho de borracha; Frisbee|disco
+e Helicóptero de controle remoto; Carrinho de boneca; Geleca|amoeba|slime; Pista de carrinho|pista; Soldadinho|soldadinho de chumbo|soldadinho de plástico; Fidget toy; Pião de corda; Trepa-trepa; Ken
+m Matrioska|matrioshka|boneca russa; Cavalinho de balanço; Areia mágica|areia cinética|kinetic sand; Tangram; Bumerangue; Bratz; Monster High; Sylvanian Families; Matchbox; João-bobo|joão bobo; Carrinho de corda|carrinho de fricção; Móbile; Pistola de bolhas|máquina de bolhas
+l Kendama; Diabolô|diabolo; Forte Apache; João-teimoso|joão teimoso; Simple dimple; Hatchimals; Pokébola|pokebola

# ---- 20/12 (pedido do quito, rodada 2): mais respostas nas listas do dia a dia (só acrescenta: não mexe na raridade de quem já estava)
@so-novas
cm_feijoada
+r Feijão|feijão-preto; Carne de porco|porco; Linguiça calabresa|calabresa; Torresmo; Laranja-pera; Couve refogada|couve à mineira
+e Salsicha; Charque; Toucinho; Costela; Bisteca de porco; Farofa de banana; Pimenta-biquinho; Molho de pimenta; Limão; Chuchu; Abóbora; Ovo frito
+m Feijoada light; Feijoada vegana|feijoada vegetariana; Couve com bacon; Mandioca frita|aipim frito; Torresmo de barriga; Linguiça defumada; Costelinha defumada; Rabada; Bucho
cm_junina
+r Milho verde|espiga de milho; Bolo de milho verde; Pinhão cozido; Arroz-doce com canela; Cocada branca|cocada preta; Pipoca doce; Cachorro-quente de panela
+e Bolo de aipim; Pé de moça; Bolo de laranja; Bolinho caipira; Pastel de feira; Caldo de feijão; Caldo de abóbora; Sopa de ervilha; Pão de queijo; Pinga; Batida; Quentão de vinho; Chá de gengibre
+m Bolo de fubá com goiabada; Cuscuz paulista; Canjicão; Mugunzá|mungunzá; Doce de mamão; Brigadeiro de milho; Pipoca de chocolate; Bolo de pamonha; Bolo de cenoura; Pão de milho
cm_cortecarne
+r Contrafilé|bife de contrafilé; Filé|filé de alcatra; Coxão de dentro; Carne moída; Acém moído; Bife
+e Chã de dentro; Chã de fora; Cocho; Pá|paleta bovina; Picanha maturada; Músculo traseiro; Músculo dianteiro; Fígado; Língua; Bucho; Rabo|rabada; Mocotó
+m Ponta de contrafilé; Noix; Vazio; Ancho; Fraldinha do vazio; Costela minga; Costela janela; Costela do dianteiro; Peito bovino|brisket; Picanha suína; Bombom de patinho; Tri-tip|maminha americana
+l Tutano; Coração bovino; Rim; Miolo|cérebro; Dobradinha; Tripa
cm_sul
+r Bergamota; Cuca de banana; Pão caseiro; Linguiça campeira; Chimia|schmier; Galinha com polenta; Polenta mole; Carreteiro de charque
+e Cucas alemãs; Kuchen; Café colonial; Torta alemã; Strudel de maçã; Spätzle; Salsichão; Joelho de porco; Pastel de feira; Bolacha caseira; Pinhão na chapa; Sopa de agnolini; Galeto al primo canto; Rosca de nata; Mate|erva-mate; Tererê
+m Quentão de vinho; Pudim de pinhão; Arroz de china pobre; Carne de panela com pinhão; Caldo de pinhão; Pão de milho; Broa de centeio; Pão de centeio; Pirão de linguiça; Sopa de cebola; Café de chaleira
cm_festainfantil
+r Pastel; Mini coxinha; Bolinho de carne; Bala; Pirulito; Chiclete; Refrigerante; Suco; Bolo de chocolate; Bolo de aniversário
+e Brigadeiro de colher; Bombom de uva; Cocada; Cookie; Biscoito decorado; Cake pop; Pipoca doce; Pão de batata; Mini sanduíche|sanduichinho; Cachorrinho; Hambúrguer; Nuggets; Esfirra de carne; Pizza
+m Bolo de pote; Brigadeiro gourmet; Brigadeiro de morango; Tortinha de limão; Gelatina colorida; Sorvete de casquinha; Picolé; Algodão doce colorido; Pão de queijo mini; Kibe de forno
cm_norte
+r Peixe assado; Tucunaré; Tambaqui; Farinha de mandioca|farinha; Tapioca; Castanha-do-brasil|castanha-do-pará; Pirarucu de casaca; Açaí com peixe|açaí com farinha
+e Caldeirada; Peixe frito; Pato; Camarão regional; Mingau de banana; Mingau de tapioca; Bolo de tapioca; Doce de bacuri; Creme de bacuri; Sorvete de açaí; Sorvete de cupuaçu; Picolé de açaí; Guaraná; Guaraná em pó; Mandioca|macaxeira
+m Vinho de açaí; Tucupi com jambu; Pirão de tucupi; Arroz de jambu; Tacacá com camarão; Peixe no tucupi; Galinha caipira com tucupi; Maniçoba com farinha; Farofa de tucupi; Pão de tapioca; Beiju-cica; Tapioca de tucumã
cm_bombom
+r Bombom; Trufa; Chocolate ao leite; Chocolate branco; Chocolate meio amargo; Chocolate amargo; Ovo de Páscoa; Batom; Nutella; Kinder; Sonho de valsa de morango
+e Ouro Branco de coco; Bis branco; Prestígio branco; Charge branco; Laka Oreo; Bis Oreo; Lacta Shot; Talento Avelã; Talento castanha; Hershey's; Milka; Lindt; Kopenhagen; Cacau Show; Trufa Cacau Show; Bombom Cacau Show; Chocolate com amendoim; Chocolate com passas
+m Nhá Benta; Chumbinho de chocolate; Ovinho de amendoim; Confete; Pastilha de chocolate; Mentos chocolate; Dadinho; Chocobom; Moranguete; Choquito; Bubbaloo de chocolate
mx_suco
+r Limonada; Laranja com cenoura; Morango com leite; Vitamina de banana; Suco detox; Abacaxi com gengibre; Maracujá com hortelã
+e Uva integral; Melancia com hortelã; Limão com hortelã; Limonada suíça; Mate com limão; Couve com limão; Couve com laranja; Beterraba com laranja; Manga com laranja; Acerola com laranja; Goiaba com leite; Mamão com laranja; Tutti-frutti; Frutas vermelhas; Mix de frutas
+m Kiwi com maçã; Pera com gengibre; Maracujá com manga; Graviola com leite; Abacate com leite; Cenoura com gengibre; Hibisco; Gengibre com limão; Clorofila; Chá gelado; Mel com limão
mx_padaria
+r Pão de sal|cacetinho|pão carioquinha; Mussarela|queijo mussarela; Pão de leite; Iogurte; Refrigerante; Suco; Rosquinha; Bolacha; Salgado; Pão de hot dog; Pão de hambúrguer; Ovo; Manteiga
+e Café com leite; Pingado; Média; Capuccino; Chocolate quente; Achocolatado; Requeijão cremoso; Peito de peru; Salame; Pastel; Empadão; Quiche; Pizza; Bolo de cenoura; Bolo de fubá; Bolo de chocolate; Torta de frango; Sonho de doce de leite; Pão na chapa; Misto quente; Bauru; Pão com ovo
+m Pão de centeio; Pão de aveia; Pão multigrãos; Pão sem glúten; Pão de fermentação natural|levain; Focaccia; Pão de alho; Pão de coco; Pão de mandioquinha; Pão sovado; Cueca virada; Bolo de rolo; Brownie; Cookie; Pão de minuto; Rosca doce; Bomba de chocolate; Éclair; Mil-folhas de creme
cm_pastel
+r Carne moída; Queijo mussarela|mussarela; Frango com milho; Calabresa com queijo; Presunto e queijo|misto; Ovo com carne; Pizza de calabresa
+e Carne com azeitona; Frango com requeijão; Carne com catupiry; Calabresa com catupiry; Palmito com catupiry; Escarola com queijo; Milho com catupiry; Atum com queijo; Camarão com catupiry; Bacalhau com batata; Banana com queijo; Goiabada; Chocolate com morango; Morango
+m Frango com bacon; Carne com cheddar; Costela com catupiry; Cupim com queijo; Linguiça com queijo; Pizza de frango; Quatro queijos; Brócolis com bacon; Espinafre com queijo; Carne de sol com queijo coalho; Charque; Paçoca; Ovomaltine; Prestígio com Nutella
cm_mineira
+r Café com pão de queijo; Biscoito de polvilho|peta; Feijão com couve; Frango caipira; Angu com quiabo; Linguiça de Pirapora|linguiça mineira
+e Doce de leite Viçosa; Queijo meia-cura; Queijo curado; Requeijão; Doce de goiaba; Goiabada cascão; Broa de milho; Bolinho de feijão; Tropeiro com torresmo; Costela com mandioca; Frango ensopado; Canjica mineira; Pamonha mineira; Cachaça mineira; Pinga; Cafezinho
+m Pão de queijo de frigideira; Biscoito de nata; Quentão mineiro; Doce de figo em calda; Doce de jaca; Feijão gordo; Caldo de feijão; Carne de panela; Rocambole mineiro; Pudim de pão
cm_nordeste
+r Cuscuz nordestino|cuscuz de milho; Tapioca de queijo; Carne de charque|charque; Queijo de manteiga; Feijão de corda; Macaxeira; Inhame; Acarajé com vatapá
+e Moqueca de peixe; Moqueca de camarão; Caldeirada; Peixe frito; Camarão frito; Caranguejo; Siri; Cuscuz com ovo; Cuscuz recheado; Pé de moleque de mandioca; Bolo de macaxeira; Doce de leite de cabra; Queijo coalho assado; Caldo de mocotó; Sarapatel de porco; Guaraná Jesus; Cajuína; Caldo de cana; Rapadura com farinha
+m Paçoca pilada; Paçoca de pilão; Feijão tropeiro nordestino; Buchada de bode; Bode guisado; Galinha à cabidela; Arroz de leite; Baião de dois com queijo coalho; Cuscuz de arroz; Beiju; Pirão de peixe; Moqueca capixaba; Mungunzá salgado; Canjica nordestina; Pamonha de milho
cm_natal
+r Arroz natalino; Farofa natalina; Salada de batata; Salada de frutas; Frutas cristalizadas; Nozes; Avelã; Amêndoa; Castanha-do-pará; Vinho; Espumante; Torta de nozes; Bolo de frutas
+e Peru recheado; Lombo assado; Pernil assado; Chester assado; Costela assada; Bacalhoada; Bolinho de bacalhau; Maionese; Salpicão de frango; Arroz com amêndoas; Farofa de castanha; Uva-passa branca; Torta de chocolate; Torta de limão; Sorvete; Manjar; Doce de leite; Gelatina; Pêssego em calda; Abacaxi
+m Rabanada de forno; Rabanada assada; Peru com abacaxi; Tender com abacaxi; Molho de laranja; Farofa de ovo; Leitão à pururuca; Cordeiro assado; Pavlova; Panetone trufado; Chocotone trufado; Bolo de nozes; Cookie de Natal; Bengalinha de Natal; Eggnog
cm_pizza
+r Frango; Calabresa com cebola; Portuguesa especial; Quatro queijos com bacon; Brigadeiro; Banana; Morango com chocolate; Prestígio; Abacaxi; Milho com bacon
+e Calabresa com catupiry; Frango com bacon; Frango com milho; Bacon com milho; Carne de sol; Lombo canadense|lombo com catupiry; Palmito com catupiry; Escarola com queijo; Brócolis com bacon; Champignon com queijo; Alho; Cebola caramelizada; Bacalhau; Salaminho|salame; Pepperoni com cheddar; Abobrinha com queijo
+m Paulista; Mineira; Nordestina; Gaúcha; Grega; Espanhola; Francesa; Alemã; Árabe; Rúcula com parmesão; Parmesão; Provolone; Brie com damasco; Frango com palmito; Atum com cebola; Carbonara; Picanha com cebola; Costela com barbecue; Beijinho com morango; Ovomaltine; Kinder Bueno; Romeu e julieta com catupiry; Doce de leite com coco
co_estojo
+r Lápis preto|lápis grafite; Caneta azul; Caneta preta; Caneta vermelha; Borracha branca; Cola bastão; Canetinha hidrocor|hidrocor
+e Caneta marca-texto; Caneta esferográfica|esferográfica; Lápis 2B; Lápis de cor aquarelável; Régua de 15 cm|régua de 30 cm; Tesoura sem ponta; Cola branca|cola líquida; Cola glitter; Caneta glitter; Caneta colorida; Giz; Clips; Percevejo|tachinha
+m Caneta com pompom; Lápis com borracha; Borracha de dois lados; Apontador com depósito; Apontador duplo; Minas de grafite; Corretivo líquido; Fita crepe; Durex; Caneta bic|bic; Caneta stabilo|stabilo; Caneta pilot|pilot; Faber-Castell; Lápis de olho
co_parque
+r Carrinho de bate-bate|bate-bate; Trenzinho; Cavalinho; Chapéu mexicano; Barco pirata|barco viking; Torre de queda livre|queda livre; Montanha-russa infantil; Roda gigante|roda-gigante; Tiro ao alvo
+e Carrossel de cavalinhos; Cadeira voadora|chapéu voador; Samba|samba ride; Tornado; Sky Fly; Balanço gigante; Pêndulo; Tirolesa; Tobogã gigante; Piscina de bolinhas; Cama elástica; Labirinto de espelhos; Casa assombrada; Trem-fantasma; Pescaria; Argola; Derruba-latas; Algodão-doce|algodão doce; Pipoca; Maçã do amor; Barraca de prêmios
+m Montanha-russa de looping; Montanha-russa suspensa; Montanha-russa lançada; Boomerang; Space Mountain; Torre do terror; Rodopio; Mini Kamikaze; Barco giratório; Bote; Carro de corrida; Autódromo; Pedalinho de cisne
co_mochila
+r Caderno de matérias|caderno de 10 matérias; Livro didático; Apostila; Garrafa de água|squeeze; Lanche; Estojo completo; Material escolar
+e Blusa; Agasalho; Moletom; Boné; Chave de casa; Cartão de transporte; Dinheiro; Carteira; Documento; Bolacha recheada; Salgadinho; Suco de caixinha; Maçã; Banana; Sanduíche; Pote de comida|marmita; Talheres
+m Notebook; Chromebook; Mouse; Livro de leitura; Gibi; Revista; Bola; Chuteira; Tênis; Roupa de educação física; Toalha; Desodorante; Perfume; Protetor solar; Remédio; Máscara; Pente; Escova de cabelo; Espelho; Batom; Hidratante
co_comodos
+r Sala de estar; Quarto de casal; Quarto das crianças; Área de serviço; Varanda gourmet; Cozinha; Banheiro da suíte; Despensa; Porão; Sótão; Lavanderia
+e Home office; Sala de jantar; Corredor; Escadaria; Quintal; Pátio; Jardim; Horta; Canil; Casinha do cachorro; Garagem coberta; Depósito; Quartinho; Quartinho da bagunça; Salão de festas; Cozinha gourmet; Área de churrasco
+m Sala de estudos; Sala de leitura; Estúdio; Home theater; Sala de cinema; Lareira; Varandão; Sacada; Hall; Lounge; Deck; Gazebo; Quiosque; Casa de máquinas
co_banheiro
+r Bacia|privada|vaso; Pia do banheiro; Box do chuveiro; Toalha de banho; Escova de dentes; Shampoo; Cesto de lixo; Tapete de banheiro; Assento sanitário; Torneira
+e Armário de banheiro; Gabinete; Nicho; Porta-papel|porta-papel higiênico; Porta-sabonete; Escovinha de unha; Esponja; Bucha vegetal; Sabonete em barra; Lâmina de barbear; Gilete; Cera depilatória; Esmalte; Acetona; Algodão; Hastes flexíveis; Protetor solar; Perfume; Colônia; Talco
+m Chuveiro elétrico; Ducha; Aquecedor; Banheira de hidromassagem; Hidromassagem; Espelho com luz; Lixeira com pedal; Purificador de ar; Bomba de flush; Plunger; Mictório; Rodo; Pano de chão; Desinfetante; Água sanitária; Cloro; Pasta para vaso
co_bolsa
+r Óculos; Carteira de dinheiro|porta-cartão; Chave do carro; Chave de casa; Celular reserva; Bloco de notas; Caneta; Bala; Chiclete; Remédio; Analgésico; Lenço
+e Escova de dente; Pasta de dente; Absorvente interno; Protetor diário; Calcinha reserva; Meia; Sapatilha dobrável; Casaco fino; Lanche; Fruta; Biscoito; Garrafa de água; Copo dobrável; Talheres; Base; Corretivo; Blush; Lápis de olho; Batom vermelho; Escovinha; Pente; Prendedor; Tiara
+m Tablet; Notebook; Livro; Kindle; Fone bluetooth; Carregador portátil; Cabo USB; Adaptador; Pen drive; Cartão de vacina; Carteira de motorista; Passaporte; Talão de cheques; Nota fiscal; Cupom; Ingresso de cinema; Passagem
co_circo
+r Malabares; Bola; Monociclo; Trapézio; Cama elástica; Palhaço triste; Mágica; Truque de mágica; Lona colorida; Tenda; Música; Aplausos; Plateia; Show
+e Picolé; Pipoca doce; Algodão doce; Refrigerante; Cachorro-quente; Bilheteiro; Ingresso; Cortina; Holofote; Microfone; Rufar de tambor; Sapato gigante; Peruca colorida; Gravata gigante; Flor que esguicha água; Buzina de palhaço; Torta na cara; Carro de palhaço
+m Cavalo de picadeiro; Domador de leões; Elefante de circo; Leão-marinho; Arame; Corda bamba; Andador na corda bamba; Bambolê de fogo; Cuspidor de fogo; Mulher-elástico; Homem-borracha; Anão; Gigante; Gêmeas siamesas
mx_higiene
+r Sabonete líquido; Creme dental; Lenço; Escova; Antisséptico bucal; Hidratante corporal; Absorvente noturno; Fralda descartável; Toalha de rosto; Esponja; Gilete
+e Desodorante aerosol; Desodorante roll-on; Desodorante bastão; Xampu anticaspa; Máscara capilar; Creme de pentear; Gel de cabelo; Pomada de cabelo; Óleo capilar; Protetor labial; Manteiga de cacau; Esfoliante corporal; Óleo corporal; Hidratante facial; Sabonete facial; Protetor solar facial
+m Lima de unha; Palito de unha; Esmalte; Base para unha; Removedor de esmalte|acetona; Lenço demaquilante; Disco de algodão; Pinça de sobrancelha; Lâmina descartável; Cera fria; Creme depilatório; Ducha íntima; Gel antisséptico; Spray bucal; Fita dental; Pastilha bucal
mx_cinema_coisa
+r Pipoca doce; Pipoca salgada; Combo de pipoca; Copo de refrigerante; Telão; Cadeira; Escuro; Som alto; Corredor; Escada; Banheiro; Sala 3D; Fila da pipoca
+e Pôster; Display de filme; Trailer de filme; Propaganda; Comercial; Aviso para desligar o celular; Luz baixa; Sessão; Horário; Estreia; Lançamento; Ingresso online; QR code; Atendente; Segurança; Guardanapo; Canudo; Tampa de copo
+m Fone de tradução; Audiodescrição; Libras; Legenda descritiva; Cinema de rua; Cineclube; Festival de cinema; Sessão de arte; Mostra; Retrospectiva; Pipoca gourmet; Hot dog; Pretzel; Milk-shake; Sorvete; M&M's; Bala de goma
mx_rodas
+r Carrinho; Carrinho de compras; Carrinho de feira; Mala de rodinha; Lixeira de rodinha; Cadeira de escritório; Bicicleta ergométrica; Velotrol; Motoca; Caminhonete; Táxi; Uber; Viatura
+e Micro-ônibus; Ônibus de dois andares; Ônibus escolar; Caminhão de lixo; Caminhão-tanque; Caminhão-cegonha; Guincho; Reboque; Colheitadeira; Rolo compressor; Escavadeira; Patrol|motoniveladora; Moto de entrega; Bicicleta elétrica; Scooter; Bicicross; Mountain bike; BMX
+m Fusca; Kombi; Limusine; Conversível; Carro de Fórmula 1; Stock car; Dragster; Monster truck; Carro de polícia; Papa-móvel; Carro-forte; Carrinho de sorvete; Carrinho de churros; Carrinho de milho; Carrinho de hospital|maca; Andador de bebê; Cadeira de rodas motorizada; Robô; Rover de Marte; Avião (trem de pouso)
co_salao
+r Secador de cabelo; Prancha|chapinha; Escova de cabelo; Pente fino; Cadeira de cabeleireiro; Lavatório; Pia de lavar cabelo; Toalha; Avental; Cabeleireira; Barbeiro; Manicure
+e Esmalte vermelho; Base; Top coat; Removedor; Palito; Espátula de cutícula; Lixa; Lixa de pé; Bacia; Creme hidratante; Massagem; Escova progressiva; Chapinha de cerâmica; Modelador de cachos; Difusor; Spray de cabelo; Fixador; Tônico; Ampola; Máscara de hidratação
+m Corte de cabelo; Corte degradê; Pé de galinha; Franja; Tintura loira; Tintura preta; Coloração; Matização; Ombré hair; Balayage; Mechas californianas; Penteado; Trança; Coque; Escova modelada; Babyliss de cachos; Depilação; Design de sobrancelha; Maquiagem de noiva
mx_pirata_coisa
+r Navio; Barco; Bandeira de caveira; Caveira; Ossos cruzados|caveira com ossos; Ilha; Ilha do tesouro; Mar; Ondas; Tripulação; Marujos; Capitão Gancho; Jack Sparrow; Barba Negra; Barba
+e Garrafa de rum; Mensagem na garrafa; Ouro; Diamantes; Moedas; Pérolas; Baú do tesouro; Dobrões; Prisioneiro; Cela; Calabouço; Andar na prancha; Motim; Saque; Abordagem; Ataque; Tempestade; Tubarão; Kraken; Sereia; Holandês Voador
+m Tricórnio; Casaco de capitão; Camisa de babados; Faixa na cintura; Pistola de pederneira; Adaga; Faca; Machado; Granada; Navio fantasma; Galeão; Fragata; Escuna; Bergantim; Caravela; Bandeira Jolly Roger|Jolly Roger; Porto; Taberna; Caribe; Tortuga
mx_pascoa
+r Ovo de Páscoa; Coelhinho; Coelho da Páscoa; Cesta de ovos; Bombom de Páscoa; Ovo de colher; Ovo recheado; Ovo de chocolate ao leite; Ovo Kinder; Chocolate amargo; Bacalhoada; Peixe assado; Família; Almoço de Páscoa
+e Ovo com brinquedo; Ovo de chocolate de cereja; Ovo gourmet; Ovo de casca recheada; Colomba; Torta de bacalhau; Bolinho de bacalhau; Sardinha; Pescada; Salmão; Missa do Galo; Igreja; Padre; Cruz de Cristo; Paixão; Calvário; Cristo ressuscitado; Ovos de galinha pintados; Grama verde; Pegadas de coelho
+m Ovo de Páscoa de chocolate branco; Ovo trufado de maracujá; Ovo de Páscoa caseiro; Ovos de amendoim; Ovinhos de chocolate; Coelho de pelúcia; Orelhas de coelho; Tiara de coelho; Fantasia de coelho; Cenoura de chocolate; Pintinho amarelo; Primavera
mx_biblioteca
+r Livros; Prateleira; Bibliotecário; Leitor; Leitura; Estudo; Pesquisa; Gibi; Mangá; Romance; Livro infantil; Livro didático; Revistinha
+e Balcão de atendimento; Cadastro; Empréstimo; Devolução; Renovação; Reserva; Ficha catalográfica; Fichas; Quadro de avisos; Cartaz; Exposição; Sala de computadores; Ar-condicionado; Bebedouro; Banheiro; Armário guarda-volumes; Cesto de livros; Caixa de doação de livros
+m Biblioteca digital; E-book; Kindle; Base de dados; Sistema online; Livro em braile; Audiobook; Mapa histórico; Jornal antigo; Coleção especial; Obra rara; Primeira edição; Livro autografado; Clube do livro; Sarau; Oficina de escrita; Hora do conto
co_bolso
+r Bala; Moedas; Notas de dinheiro|nota; Cartão do banco; Cartão de crédito; Bilhete único; Lenço de papel; Canetinha; Lápis; Borrachinha; Papel dobrado; Bilhete; Lista de compras; Isqueiro; Fone sem fio; Pen-drive
+e Óculos de sol dobrável; Pente pequeno; Escova de bolso; Batom; Gloss; Perfume de bolso; Remédio; Comprimido; Pastilha para garganta; Chocolate; Barra de cereal; Biscoito; Amendoim; Sementes; Pedrinha; Folha; Flor; Areia
+m Chave de fenda pequena; Fita métrica; Trena; Lanterna pequena; Relógio de pulso; Bússola de bolso; Faca de bolso; Gaita de boca; Baralho de cartas; Dados; Bolinha de borracha; Bolinha pula-pula; Elástico de dinheiro; Clipe de papel; Grampo; Alfinete; Botão
co_acessorios
+r Óculos; Lenço de seda; Faixa; Prendedor de cabelo|presilha; Arco de cabelo|tiara; Elástico; Scrunchie|xuxinha; Colar de pérolas; Brinco de argola; Argola; Anel de prata; Pulseira de prata; Corrente de ouro; Relógio de pulso
+e Chapéu de palha; Chapéu fedora|fedora; Bucket hat; Touca; Balaclava; Cachecol de lã; Luvas de couro; Cinto de couro; Bolsa de mão; Bolsa tiracolo; Bolsa transversal; Mochila de couro; Carteira de couro; Óculos aviador; Óculos redondo; Óculos gatinho
+m Joia; Bijuteria; Pingente de coração; Medalha; Crucifixo; Terço; Mangá (bracelete); Pulseira de miçanga; Pulseira da amizade; Anel de compromisso; Anel de formatura; Tiara de flores; Coroa de flores; Lenço de cabeça; Turbante africano; Faixa de cetim; Laço de cabelo; Gravata slim
mx_inverno
+r Jaqueta; Moletom; Suéter; Pulôver; Casaco de lã; Jaqueta de couro; Jaqueta jeans; Blusa de lã; Meia de lã; Calça de moletom; Pijama de flanela; Cobertor de lã; Edredom de pena
+e Bota de cano alto; Coturno; Sapato fechado; Tênis; Meia grossa; Segunda pele; Camiseta térmica; Luva de lã; Gorro de lã; Cachecol de tricô; Echarpe; Xale; Capuz; Casaco com capuz; Jaqueta acolchoada; Jaqueta puffer; Corta-vento; Capa de chuva; Guarda-chuva grande
+m Fondue de queijo; Fondue de chocolate; Sopa de legumes; Caldo verde; Caldo de feijão; Canja; Chá de canela; Chá de gengibre; Leite quente; Café quente; Quentão; Pipoca; Pinhão cozido; Lareira acesa; Aquecedor a óleo; Aquecedor elétrico; Ar quente; Termômetro
co_saladeaula
+r Quadro negro; Giz branco; Giz colorido; Mesa; Cadeiras; Livros; Cadernos; Lápis; Canetas; Mochilas; Alunos; Professora; Chamada; Dever; Trabalho; Prova
+e Data show; Notebook; Tablet; Lousa interativa; Caixa de som; Microfone; Câmera de segurança; Extintor; Saída de emergência; Interruptor; Lâmpada fluorescente; Ventilador de teto; Janela com grade; Cortina blackout
+m Mural de recados; Mapa do Brasil; Mapa-múndi; Cartaz do alfabeto; Cartaz dos números; Varal de atividades; Trabalhos dos alunos; Cantinho do brinquedo; Calendário de aniversários; Lista de regras; Combinados da turma
co_pilha
+r Controle de TV; Controle do ar-condicionado; Relógio de parede; Relógio de pulso; Rádio de pilha; Lanterna de LED; Brinquedo eletrônico; Carrinho de pilha; Boneca que fala; Robô de brinquedo; Teclado; Mouse; Controle do Xbox; Controle do PlayStation
+e Fone sem fio; Caixa de som portátil; Câmera; Flash de câmera; Luzinha de Natal; Vela eletrônica; Lâmpada de LED portátil; Balança de banheiro; Balança de cozinha; Termômetro digital; Medidor de glicose; Medidor de pressão; Fechadura digital; Detector de fumaça; Alarme; Campainha
+m Pião de LED; Ioiô de luz; Tênis de luz; Óculos de LED; Varinha mágica de brinquedo; Espada de luz de brinquedo; Bolha de sabão elétrica; Mini drone; Lâmpada de bicicleta; Farolete; Brinquedo de banho; Peixinho robô; Barco de controle remoto
mx_halloween
+r Abóbora de Halloween; Jack-o'-lantern; Bruxinha; Fantasminha; Bruxa malvada; Vampira; Monstrinho; Dentes de vampiro; Capa de vampiro; Varinha; Feitiço; Magia; Medo; Susto; Grito; Escuro; Noite
+e Fantasia de bruxa; Fantasia de esqueleto; Fantasia de zumbi; Fantasia de fantasma; Fantasia de abóbora; Doce ou travessura; Cesta de doces; Balde de doces; Chocolate; Bombom; Jujuba; Bala de goma; Pirulito de abóbora; Bolo de Halloween; Cupcake de aranha; Biscoito de caveira; Cemitério de brinquedo; Aranha de plástico; Teia falsa
+m Chucky; Annabelle; Ghostface; Freddy; Jigsaw; Samara; It, a Coisa; Hocus Pocus|Abracadabra; Coraline; Beetlejuice; Gasparzinho; Scooby-Doo; Hotel Transilvânia; O Estranho Mundo de Jack; Casa dos Horrores; Abóbora iluminada; Luz roxa; Luz verde; Lanterna de abóbora
co_praia
+r Biquíni; Maiô; Sunga; Short; Camiseta de praia; Canga; Cadeira; Guarda-sol; Bóia; Prancha; Óculos escuros; Chapéu de sol; Protetor; Bronzeador; Isopor com gelo; Bebida; Lanche; Frutas; Sanduíche
+e Água de coco gelada; Mate; Biscoito Globo; Picolé; Sorvete; Milho cozido; Queijo coalho; Espetinho; Camarão; Batata frita; Bolsa térmica; Cooler; Barraca; Toldo; Esteira de palha; Cadeira dobrável; Rede; Raquete; Bolinha; Frescobol de madeira
+m Pá de areia; Rastelo de areia; Forminhas; Castelo de areia; Balde e pá; Regador de brinquedo; Peixinho de brinquedo; Bote inflável; Colchão inflável; Boia de unicórnio; Boia de braço|boia de braço; Colete salva-vidas; Óculos de mergulho; Nadadeira|pé de pato
co_pecascarro
+r Assento; Tapete do carro; Banco traseiro; Banco do motorista; Vidro; Janela; Vidro traseiro; Para-choque dianteiro; Para-choque traseiro; Farol dianteiro; Lanterna traseira; Seta; Pisca-alerta; Chave; Chave do carro; Ignição
+e Óleo do motor; Filtro de combustível; Filtro de cabine; Fluido de freio; Água do radiador; Mangueira; Correia; Corrente; Tambor de freio; Pinça de freio; Cilindro mestre; Caixa de câmbio; Câmbio automático; Câmbio manual; Pedal de freio; Pedal de embreagem; Pedal do acelerador; Painel de instrumentos; Medidor de combustível; Marcador de temperatura
+m Direção hidráulica; Direção elétrica; Caixa de direção; Barra de direção; Barra estabilizadora; Mola; Feixe de mola; Bucha; Rolamento; Junta; Ventoinha; Bomba d'água; Termostato; Válvula termostática; Motor de partida|motor de arranque; Distribuidor; Cabo de vela; Silencioso|abafador; Rack de teto; Bagageiro; Engate
mx_estimacao
+r Cachorro vira-lata|vira-lata; Gatinho; Filhote; Peixinho; Jabuti; Cágado; Hamster sírio; Hamster anão; Coelhinho; Pássaro; Passarinho; Calopsita; Papagaio-verdadeiro
+e Mandarim|diamante-mandarim; Manon; Agapornis; Ring neck; Lóris|lóris-arco-íris; Pôneis|pônei; Carpa; Kinguio; Guppy|lebiste; Neon; Acará; Tetra; Molinésia; Platy; Cascudo de aquário; Tartaruga-tigre-d'água; Tigre-d'água; Camarão de aquário; Caranguejo-ermitão
+m Jiboia; Corn snake|cobra-do-milho; Píton; Gecko-leopardo; Teiú; Tegu; Sapo; Perereca; Caracol; Bicho-pau; Formigueiro; Abelha; Pombo; Rolinha; Galinha d'angola; Coelho mini lop; Porco mini|miniporco; Cabrito; Burro
mx_fazenda
+r Boi; Vaca leiteira; Galo; Pintinho amarelo; Cabrito; Bode; Égua; Leitão; Porca; Carneiro; Cordeiro; Vaca holandesa
+e Peixe; Tilápia; Tambaqui; Pacu; Abelha-europeia; Minhoca; Cachorro pastor; Cão de guarda; Gato de celeiro; Pombo; Peru; Marreco; Codorna; Avestruz; Ema; Coelho; Porquinho-da-índia; Chinchila; Faisão; Perdiz
+m Nelore; Gir; Holandesa; Jersey; Angus; Hereford; Brahman; Girolando; Guzerá; Mangalarga; Quarto de milha; Crioulo|cavalo crioulo; Pônei Shetland; Jumento; Jegue; Asno; Bubalino; Caprino; Ovino; Suíno; Bovino; Equino
mx_listras
+r Gato tigrado|gato rajado; Gato frajola; Gato tricolor; Cachorro dálmata; Pinscher; Vaca malhada; Cavalo pintado; Porco malhado; Galinha carijó; Peixe-palhaço|nemo; Abelha; Vespa; Marimbondo; Lagarta; Borboleta-monarca; Cobra listrada
+e Tigre-de-bengala; Tigre-siberiano; Tigre-branco; Onça-preta (rosetas); Jaguatirica; Gato-maracajá; Lince; Hiena-malhada; Cão-selvagem-africano; Peixe-leão; Peixe-tigre; Peixe-zebra; Moreia pintada; Tubarão-zebra; Arraia-pintada; Raia-manta; Baleia-orca|orca; Lêmure-de-cauda-anelada; Coati|quati; Tamanduá-mirim
+m Cobra-coral-verdadeira; Falsa-coral; Cascavel; Jararaca; Sucuri; Sapo-boi; Sapo-flecha; Dendrobata; Salamandra-de-fogo; Lagarto-teiú; Iguana-listrada; Peixe-mandarim; Peixe-cofre; Peixe-anjo-imperador; Zebra-de-grevy; Antílope; Cervo-pintado; Corça; Veado-mateiro (filhote)
ci_reflexos
+r Fazer cocô|evacuar; Fazer xixi; Babar; Ficar com fome; Ficar com sede; Ficar com sono; Dormir; Acordar; Crescer; Envelhecer; Suar frio; Tremer de medo; Gaguejar; Rir de nervoso
+e Pupila dilatar no escuro; Coração disparar; Respiração acelerada; Pressão subir; Arrepio de medo; Pelos arrepiados; Ficar com frio na barriga; Borboletas no estômago; Dor de barriga de nervoso; Mão suar; Pé suar; Sangrar; Formar casca; Cicatrizar; Inchar; Ficar roxo|hematoma; Coçar; Sentir cócegas
+m Reflexo de tosse; Reflexo de vômito; Reflexo de deglutição|engolir; Reflexo pupilar; Reflexo corneano; Piscar de susto; Recuar com dor; Pular de susto; Reflexo de defesa; Contração muscular; Espasmo; Mioclonia|puxão do sono; Fasciculação; Tique; Pestanejar; Respiração; Termorregulação; Imunidade|defesa do corpo; Produção de hormônio
ci_boca
+r Dente da frente; Dente de trás; Presa|dente canino; Siso; Dentes de leite; Dentição; Lábios; Língua; Palato|céu da boca; Garganta; Saliva; Bochechas
+e Lábio superior; Lábio inferior; Canto da boca; Ponta da língua; Base da língua; Raiz da língua; Glândula; Amígdalas|amígdala palatina; Adenoide; Faringe; Mandíbula|maxilar; Arcada dentária; Dentadura; Aparelho|aparelho dental; Obturação; Coroa dentária; Implante; Ponte dentária; Cárie; Tártaro; Placa bacteriana
+m Primeiro molar; Segundo molar; Terceiro molar; Primeiro pré-molar; Segundo pré-molar; Dente incisivo central; Dente incisivo lateral; Canino superior; Canino inferior; Molar superior; Molar inferior; Gengiva marginal; Sulco gengival; Nervo; Polpa dentária|polpa
ci_nutrientes
+r Vitamina B; Vitamina B2; Vitamina B3; Vitamina B5; Vitamina B7; Vitamina B9; Sal; Gordura boa; Gordura saturada; Gordura trans; Caloria; Energia; Probiótico; Lipídio|lipídeos; Sais minerais; Vitaminas
+e Ômega 9; Ácido graxo essencial; Proteína animal; Proteína vegetal; Fibra solúvel; Fibra insolúvel; Carboidrato complexo; Carboidrato simples; Açúcar refinado; Glúten; Lactose; Caseína; Albumina; Colágeno; Creatina; Cafeína; Taurina; Carnitina; Glutamina; Arginina
+m Vitamina B12 (cobalamina)|cobalamina; Tiamina; Piridoxina; Ácido ascórbico; Retinol; Calciferol; Tocoferol; Ácido linoleico; DHA; EPA; Isoleucina; Valina; Metionina; Fenilalanina; Treonina; Histidina; Glicogênio; Maltose; Galactose; Fitoquímico; Carotenoide; Antocianina
ci_sintomas
+r Dor; Dor de dente; Dor nas pernas; Dor no estômago; Dor de barriga; Enjoo; Mal-estar; Moleza; Indisposição; Falta de apetite; Tosse seca; Tosse com catarro|catarro; Nariz escorrendo; Espirros; Garganta inflamada; Ardência; Queimação
+e Febre alta; Febre baixa; Suor noturno; Arrepios; Tremedeira; Fadiga; Exaustão; Sono excessivo; Ansiedade; Nervosismo; Taquicardia; Pressão alta; Pressão baixa; Vista embaçada; Vertigem; Desequilíbrio; Inchaço nas pernas; Retenção de líquido; Urina escura; Ardor ao urinar; Vontade de urinar toda hora
+m Dor de cabeça latejante; Pontada; Aperto no peito; Formigamento nas mãos; Dormência; Fraqueza muscular; Rigidez; Rigidez no pescoço; Manchas vermelhas; Bolhas; Feridas; Pele descascando; Olheiras; Unhas fracas; Perda de peso; Ganho de peso; Esquecimento; Dificuldade de concentração; Alucinação; Delírio
mx_lab
+r Tubo; Frasco; Vidraria; Jaleco branco; Avental; Máscara; Óculos; Reagente; Substância química; Ácido; Base; Água destilada; Álcool; Fogo; Chama; Experimento; Cientista; Professor
+e Lupa; Lâmina de microscópio; Lamínula; Corante; Azul de metileno; Indicador; Fenolftaleína; Termômetro de mercúrio; Cronômetro; Bastão de vidro|bastão; Espátula; Colher de medida; Pinça de madeira; Garra; Mufa; Anel de ferro; Tela de arame; Rolha; Mangueira; Seringa; Conta-gotas
+m Tabela de segurança; Extintor; Chuveiro de emergência; Kit de primeiros socorros; Descarte de resíduos; Lixo químico; Geladeira de reagentes; Freezer; Incubadora; Estufa bacteriológica; Medidor de pH; Densímetro; Refratômetro; Calorímetro; Condutivímetro; Osciloscópio; Gerador de Van de Graaff; Bobina de Tesla; Prisma; Ímã
ci_corpoexterno
+r Mãos; Pés; Dedos; Dedos do pé; Olhos; Orelhas; Ouvido; Boca; Dentes; Língua; Lábios; Cabelos; Pelos; Barba; Bigode; Cílios; Sobrancelhas; Unhas
+e Bumbum; Bunda; Glúteo; Seio; Mama; Abdômen; Tronco; Lombar; Coluna; Cóccix (região); Clavícula; Escápula|omoplata; Costela (região); Esterno (região); Bíceps; Tríceps; Peitoral; Trapézio; Ombros; Joelhos; Tornozelos; Pulsos
+m Íris; Pupila; Esclera|branco do olho; Canto do olho; Ponte do nariz; Ponta do nariz; Septo nasal; Asa do nariz; Mandíbula; Maxilar; Queixo duplo; Papada; Pescoço (frente); Garganta; Calcanhar de Aquiles; Planta do pé; Dorso da mão; Nó dos dedos|junta dos dedos; Falange
ci_exames
+r Hemograma; Hemograma completo; Exame de vista|exame oftalmológico; Exame de sangue em jejum; Exame de urina tipo 1|EAS; Exame de fezes|parasitológico; Raio X do tórax; Raio X dental; Ultrassom obstétrico; Ultrassonografia
+e Ultrassom morfológico; Translucência nucal; Ultrassom abdominal; Ultrassom de mama; Ultrassom transvaginal; Tomografia computadorizada; Ressonância do joelho; Ressonância do crânio; Eletrocardiograma de esforço; Teste de esforço; Teste do bafômetro; Exame de vista para CNH; Exame admissional; Exame periódico; Exame demissional; Check-up
+m Ácido úrico; Hormônios; Testosterona; Estradiol; Progesterona; Beta HCG|beta-hCG; Prolactina; Cortisol; Insulina; Glicemia de jejum; Lipidograma; HDL; LDL; Bilirrubina; Albumina; Sódio; Potássio; Cálcio; Ferro sérico; Vitamina B12; Ácido fólico; Plaquetas
ci_suplementos
+r Whey; Proteína; Pasta de amendoim; Vitamina; Polivitamínico; Ômega; Óleo de peixe; Colágeno hidrolisado; Vitamina B12; Vitamina D3; Magnésio dimalato; Cloreto de magnésio; Ferro quelato; Zinco quelato
+e Whey isolado; Whey concentrado; Whey hidrolisado; Creatina monohidratada; Creapure; Beta alanina; Pré-treino com cafeína; Termogênico com cafeína; Cafeína anidra; Barrinha de proteína; Shake proteico; Shake substituto de refeição; Hipercalórico de massa; Mass gainer; Dextrose; Palatinose; Waxy maize; Gel energético
+m Óleo de prímula; Óleo de linhaça; Óleo de krill; Cranberry em cápsula; Própolis; Geleia real; Spirulina em cápsula; Clorela|chlorella; Moringa; Cúrcuma em cápsula; Vinagre de maçã em cápsula; Fibra de psyllium; Inulina; Lactobacilos; Kefir; Kombucha; Cogumelo reishi; Juba de leão
ci_doencas
+r Covid|covid-19|coronavírus; Febre; Tosse; Pneumonia; Tuberculose; Hepatite; Diabetes; Pressão alta|hipertensão; Colesterol alto; Obesidade; Depressão; Ansiedade; Estresse; Insônia; Dor nas costas; Hérnia de disco; Artrite; Artrose; Osteoporose; Labirintite
+e Câncer; AVC|derrame; Infarto; Alzheimer; Parkinson; Epilepsia; Autismo; TDAH; Esquizofrenia; Bipolaridade; Anorexia; Bulimia; Gota; Cálculo renal; Apendicite; Úlcera; Hérnia; Cirrose; Malária; Febre amarela; Leptospirose; Toxoplasmose; Raiva; Tétano; Poliomielite|paralisia infantil
+m Lúpus; Fibromialgia; Esclerose múltipla; ELA|esclerose lateral amiotrófica; Doença de Crohn; Síndrome do intestino irritável; Endometriose; Ovário policístico; Hipertireoidismo; Bócio; Glaucoma; Catarata; Miopia; Astigmatismo; Hipermetropia; Daltonismo; Estrabismo; Surdez; Zumbido; Rinite alérgica; Dermatite atópica; Eczema; Rosácea; Melasma
ci_remedios
+r Tylenol; Advil; Novalgina; Anador; Buscofem; Cataflam; Voltaren; Dipirona sódica; Paracetamol 750; Ibuprofeno 600; Multigrip; Coristina; Benegrip multi; Vick; Sal de fruta; Estomazil; Epocler; Luftal gotas; Dramin B6
+e Amoxicilina com clavulanato|clavulin; Cefalexina; Azitromicina; Ciprofloxacino; Nitrofurantoína|macrodantina; Fluconazol; Aciclovir; Metronidazol|flagyl; Nimesulida; Cetoprofeno; Tramadol; Codeína; Morfina; Insulina; Losartana potássica; Enalapril; Captopril; Hidroclorotiazida; Atenolol; Propranolol; Anlodipino; AAS
+m Sertralina; Escitalopram; Paroxetina; Venlafaxina; Bupropiona; Clonazepam; Alprazolam; Diazepam|valium; Quetiapina; Risperidona; Lítio; Metilfenidato; Venvanse|lisdexanfetamina; Levotiroxina|puran T4|synthroid; Anticoncepcional; Pílula do dia seguinte; Diane 35; Yasmin; Sildenafila; Tadalafila|cialis; Finasterida; Dutasterida
sorvete
+r Flocos; Creme; Napolitano; Chocolate; Morango; Baunilha; Coco; Limão; Maracujá; Manga; Uva; Abacaxi; Pistache; Doce de leite; Leite condensado
+e Açaí; Cupuaçu; Graviola; Tapioca; Milho verde; Queijo; Goiabada com queijo|romeu e julieta; Brigadeiro; Prestígio; Beijinho; Paçoca; Amendoim; Café; Cappuccino; Chiclete; Menta; Chocolate com menta; Cereja; Frutas vermelhas; Mirtilo; Framboesa
+m Avelã; Gianduia; Stracciatella; Tiramisù; Zabaione; Cheesecake de frutas vermelhas; Torta de limão; Banoffee; Brownie; Cookie dough|massa de cookie; Caramelo; Doce de abóbora; Ameixa; Nozes; Castanha; Gengibre; Lavanda; Matcha|chá verde; Iogurte; Iogurte grego
cm_comidarua
+r Pastel; Coxinha; Cachorro-quente; Hambúrguer; Espetinho; Churros; Pipoca; Milho cozido; Pamonha; Tapioca; Acarajé; Açaí; Caldo de cana; Água de coco; Crepe; Crepe suíço; Pão de queijo; Sanduíche de pernil|pernil
+e Taco; Burrito; Quesadilla; Nachos; Kebab; Shawarma; Falafel; Pad thai; Dim sum; Bao; Takoyaki; Yakisoba; Lámen|ramen; Gyoza; Pretzel; Hot dog nova-iorquino; Pizza em fatia; Arepa; Empanada; Choripán; Salteña; Anticucho; Ceviche; Elote; Banh mi; Samosa; Crêpe francesa; Waffle; Churro
+m Poutine; Currywurst; Fish and chips; Pão com chouriço; Bifana; Francesinha; Gelato; Raspadinha; Algodão-doce; Maçã do amor; Pinhão; Amendoim torrado; Castanha assada; Queijo coalho no espeto; Batata frita; Batata espiral; Batata recheada; Mini pizza; Esfirra; Kibe; Bolinho de bacalhau; Pastel de feira; Caldo; Sopa de mocotó
cm_churrasco
+r Picanha; Linguiça; Fraldinha; Maminha; Alcatra; Costela; Coração de frango|coraçãozinho; Asa de frango|asinha; Coxa de frango; Pão de alho; Queijo coalho; Farofa; Vinagrete; Arroz; Maionese; Salada; Cerveja; Refrigerante; Caipirinha
+e Cupim; Contrafilé; Bife ancho; Ancho; Chorizo; Panceta; Barriga de porco; Pernil; Lombo; Costelinha de porco; Linguiça toscana; Linguiça de frango; Kafta; Espetinho de carne; Espetinho de frango; Medalhão de frango; Abacaxi com canela; Banana assada; Batata assada; Mandioca cozida; Polenta frita; Pão de alho recheado; Cebola assada; Pimentão assado; Milho assado
+m Chimichurri; Molho barbecue; Molho de alho; Sal grosso; Carvão|brasa; Picanha de cordeiro; Carré de cordeiro; Costela de tambaqui; Salmão grelhado; Camarão no espeto; Coração de boi; Provoleta; Tomate assado; Berinjela grelhada; Abobrinha grelhada; Cerveja gelada; Chopp; Caipiroska; Vinho; Guaraná; Gelo
cm_boteco
+r Batata frita; Porção de calabresa|calabresa acebolada; Bolinho de bacalhau; Pastel; Coxinha; Torresmo; Frango a passarinho; Mandioca frita; Isca de peixe; Amendoim; Azeitona; Ovo colorido|ovo cozido; Caldinho de feijão; Mortadela; Salaminho
+e Batata frita com cheddar e bacon; Polenta frita; Bolinho de mandioca; Bolinho de carne; Coxinha de frango com catupiry; Linguiça artesanal; Pernil acebolado; Contrafilé acebolado; Picanha na chapa; Carne de sol com mandioca; Moela; Fígado acebolado; Jiló; Sardinha frita; Lula à dorê; Camarão alho e óleo; Casquinha de siri; Bolinho de aipim com carne seca
+m Tremoço; Pururuca; Linguiça frita; Ovo de codorna; Pé de porco; Rabada; Mocotó; Dobradinha; Mexilhão; Ostra; Moqueca; Croquete; Kibe frito; Esfirra; Pastel de angu; Bolinho de arroz; Bolinho de feijoada; Tábua de frios; Queijo provolone; Queijo coalho com melado
co_brincadeiras
+r Pega-pega; Esconde-esconde; Pique-esconde; Pular corda; Amarelinha; Queimada; Cabra-cega; Passa anel; Batata quente; Estátua; Ciranda; Ciranda cirandinha; Telefone sem fio; Morto-vivo; Mamãe da rua; Polícia e ladrão|polícia-ladrão; Pique-bandeira|bandeirinha
+e Corre cotia; Escravos de Jó; Adoleta; Lenço atrás; Elefante colorido; Siga o mestre|o mestre mandou; Coelhinho sai da toca; Dança das cadeiras; Corrida de saco; Ovo na colher; Cabo de guerra; Bolinha de gude; Peteca; Pião; Pipa; Taco|bets; Garrafão; Pique-alto; Pique-cola; Mãe-cola; Rouba-bandeira; Detetive; Verdade ou desafio; Stop|adedonha
+m Barra-manteiga; Pião da casa própria; Elástico; Bate-mão; Jogo da velha; Forca; Jo-quem-pô|pedra, papel e tesoura|jokenpô; Pedrinhas|cinco marias; Boca de forno; Lenço mágico; Rodinha; Ciranda de roda; Batata quente musical; Gato e rato; Pula-sela; Carrinho de mão; Corrida de três pernas; Mímica; Imagem e ação
co_vendepraia
+r Picolé; Sorvete; Água de coco; Mate; Biscoito Globo|biscoito de polvilho; Queijo coalho; Milho cozido; Camarão; Açaí; Cerveja; Refrigerante; Água; Caipirinha; Canga; Óculos de sol; Chapéu; Protetor solar
+e Espetinho de camarão; Pastel; Coxinha; Empada; Sanduíche natural; Amendoim; Castanha; Cocada; Queijadinha; Bolo de pote; Brigadeiro; Churros; Algodão-doce; Raspadinha; Chopp de vinho; Sacolé|geladinho|dindin; Limonada; Caldo de cana; Picolé de frutas
+m Tatuagem de henna|henna; Trança|trancista; Pulseira; Colar de concha; Brinco; Bijuteria; Saída de praia; Boné; Viseira; Bóia; Brinquedo; Pipa; Bola; Frescobol; Raquete; Guarda-sol; Cadeira de praia; Massagem; Ostra; Mexilhão
mx_fundo_mar
+r Peixe; Tubarão; Polvo; Lula; Água-viva; Estrela-do-mar; Ouriço-do-mar; Cavalo-marinho; Caranguejo; Lagosta; Camarão; Concha; Coral; Recife de coral; Alga; Areia; Pedra; Baleia; Golfinho; Tartaruga marinha
+e Navio naufragado|naufrágio; Tesouro; Âncora; Mergulhador; Submarino; Moreia; Arraia; Peixe-palhaço; Peixe-espada; Peixe-lanterna; Peixe-diabo; Tamboril; Lula-gigante; Pepino-do-mar; Anêmona; Esponja-do-mar; Mexilhão; Ostra; Pérola; Vieira; Krill; Plâncton
+m Fossa das Marianas; Fossa abissal; Fonte hidrotermal; Vulcão submarino; Cabo submarino; Lixo|plástico; Sereia; Atlântida; Kraken; Peixe-bolha; Peixe-víbora; Enguia; Polvo-dumbo; Caravela-portuguesa; Nudibrânquio; Craca; Kelp|floresta de algas; Sargaço
co_limpeza
+r Vassoura; Rodo; Pano de chão; Balde; Esfregão; Esponja; Detergente; Sabão em pó; Água sanitária|cândida; Desinfetante; Álcool; Lustra-móveis; Limpa-vidros; Sabão em barra; Amaciante; Pá de lixo; Saco de lixo; Luva de borracha
+e Multiuso; Desengordurante; Tira-limo; Limpador de piso; Cera; Lysoform; Veja; Pinho Sol; Omo; Ypê; Bombril|palha de aço; Esponja de aço; Escova; Escovão; Vassoura de piaçava; Mop; Aspirador de pó; Lava-jato; Enceradeira; Flanela; Perfex|pano multiuso; Saponáceo; Cloro; Bicarbonato; Vinagre
+m Robô aspirador; Vaporizador; Lavadora de alta pressão; Desentupidor; Soda cáustica; Ácido muriático; Removedor; Tira-manchas; Alvejante; Sabão de coco; Sabão líquido; Lava-louças; Pastilha de vaso; Pedra sanitária; Odorizador; Bom ar; Inseticida; Repelente; Raid
mx_aeroporto
+r Avião; Piloto; Comissária de bordo|aeromoça; Mala; Bagagem; Passagem; Cartão de embarque; Passaporte; Check-in; Portão de embarque; Pista; Torre de controle; Esteira de bagagem; Raio-X; Detector de metais; Segurança; Polícia Federal; Free shop|duty free
+e Sala de embarque; Desembarque; Saguão; Painel de voos; Atraso; Cancelamento; Escala; Conexão; Ponte de embarque|finger; Ônibus de pista; Carrinho de malas; Plastificação de mala; Balança; Etiqueta de bagagem; Achados e perdidos; Lanchonete; Café caro; Farmácia; Banco; Câmbio; Táxi; Uber; Estacionamento; Hotel de aeroporto
+m Sala VIP; Lounge; Alfândega; Imigração; Controle de passaporte; Visto; Cão farejador; Hangar; Pátio de aeronaves; Biruta; Radar; Pouso; Decolagem; Turbulência; Esteira rolante; Escada rolante; Trem do aeroporto; Spotter; Avião cargueiro; Helicóptero
co_academia
+r Esteira; Bicicleta ergométrica; Elíptico|transport; Halter; Anilha; Barra; Supino; Leg press; Banco; Colchonete; Corda; Personal|personal trainer; Espelho; Garrafa d'água; Toalha; Luva de academia; Cinto de musculação
+e Puxador; Polia|cabo; Crossover; Smith; Rack de agachamento; Cadeira extensora; Mesa flexora; Cadeira adutora; Cadeira abdutora; Voador; Peck deck; Remo ergométrico; Escada|simulador de escada; Kettlebell; Medicine ball; Bola suíça; Bosu; Elástico; Faixa elástica; Caneleira; Step; Trx; Rolo de espuma|foam roller
+m Barra W; Barra fixa; Paralelas; Hack machine; Panturrilha em pé; Glúteo máquina; Graviton; Banco Scott; Bloco de yoga; Tapete de yoga; Tatame; Saco de pancada; Luva de boxe; Bandagem; Pneu; Corda naval; Trenó; Caixote de salto|box jump; Assault bike; Bioimpedância; Balança de bioimpedância
cm_cafedamanha
+r Pão com manteiga; Pão na chapa; Pão de queijo; Café com leite; Leite; Achocolatado; Suco de laranja; Cereal; Iogurte; Granola; Fruta; Banana; Mamão; Ovo mexido; Ovo frito; Tapioca; Cuscuz; Bolo; Biscoito; Torrada
+e Misto quente; Queijo; Presunto; Requeijão; Geleia; Mel; Manteiga de amendoim; Panqueca; Waffle; Crepioca; Omelete; Bacon; Salsicha; Feijão (café inglês); Mingau; Aveia; Vitamina de fruta; Smoothie; Chá; Chá mate; Capuccino; Expresso; Pingado
+m Croissant; Brioche; Bagel; Muffin; Donut; Avocado toast|torrada com abacate; Ovos beneditinos; Shakshuka; Café da manhã inglês; Mingau de aveia|porridge; Overnight oats; Chia pudding; Açaí na tigela; Pão de fermentação natural; Pão integral; Pão francês; Bisnaguinha; Pão de forma
mx_feira
+r Banana; Maçã; Laranja; Tomate; Alface; Cebola; Batata; Cenoura; Ovo; Pastel; Caldo de cana; Abacaxi; Melancia; Mamão; Manga; Uva; Morango; Limão; Alho; Couve; Cheiro-verde
+e Peixe; Camarão; Frango; Carne; Queijo; Linguiça; Mel; Ovos caipiras; Flores; Plantas; Temperos; Pimenta; Feijão; Arroz; Milho; Amendoim; Castanha; Rapadura; Doce caseiro; Pão caseiro; Bolo caseiro; Pamonha; Tapioca
+m Chuchu; Quiabo; Jiló; Maxixe; Abóbora; Inhame; Cará; Mandioquinha; Beterraba; Rabanete; Nabo; Pepino; Berinjela; Pimentão; Rúcula; Agrião; Espinafre; Hortelã; Manjericão; Coentro; Salsa; Cebolinha; Acerola; Caju; Pitanga; Jabuticaba; Graviola; Atemoia; Pinha
mx_ingrediente_bolo
+r Farinha de trigo|farinha; Ovo; Açúcar; Leite; Manteiga; Óleo; Fermento; Chocolate em pó; Cacau; Achocolatado; Margarina; Sal
+e Essência de baunilha|baunilha; Leite condensado; Creme de leite; Leite de coco; Coco ralado; Cenoura; Laranja; Limão; Banana; Maçã; Fubá; Milho; Mandioca; Polvilho; Amido de milho|maisena; Aveia; Canela; Cravo; Noz-moscada; Gengibre; Mel; Iogurte; Requeijão; Cream cheese
+m Açúcar mascavo; Açúcar demerara; Açúcar de confeiteiro; Glacê; Chantilly; Granulado; Confeito; Brigadeiro; Doce de leite; Nutella; Frutas cristalizadas; Uva-passa; Nozes; Amêndoa; Castanha; Avelã; Fermento biológico; Bicarbonato de sódio; Cremor tártaro; Gelatina; Raspas de limão; Raspas de laranja; Café; Rum; Licor
co_geladeira
+r Leite; Água; Refrigerante; Suco; Cerveja; Manteiga; Queijo; Presunto; Ovos; Iogurte; Requeijão; Frutas; Verduras; Legumes; Carne; Frango; Peixe; Gelo; Sorvete; Comida congelada; Sobras|resto de comida
+e Margarina; Maionese; Ketchup; Mostarda; Molho de pimenta; Geleia; Doce de leite; Leite condensado aberto; Creme de leite; Chocolate; Pudim; Gelatina; Mousse; Bolo; Torta; Salada; Marmita; Feijão; Arroz; Mortadela; Salame; Peito de peru; Salsicha; Linguiça
+m Fermento biológico; Ração úmida; Insulina; Vacina; Remédio; Esmalte; Batom; Pilha; Farinha; Café em pó; Pão de forma; Tomate; Alface; Cenoura; Limão; Melancia cortada; Abacate; Manteiga de garrafa; Kefir; Kombucha

# ---- 23/12: respostas que faltavam nas perguntas do dia a dia (mais ou menos metade das respostas boas testadas era recusada)
co_banheiro
+r Sabão; Balde; Vassoura; Lixo; Espuma; Água; Cano; Luz; Tomada; Papel; Piso; Shampoo infantil; Lixa; Remédio; Cabide; Vela; Quadro
+e Cabelo no ralo; Mofo; Gente; Barata; Celular; Assento; Caixa d'água; Registro; Revestimento; Exaustão; Box de vidro; Lâmpada; Teto; Parede; Chave; Pasta; Xixi; Cocô; Alicate de unha; Teste de gravidez
co_quarto
+r Pessoa; Gente; Cadeira gamer; Caixa; Mala; Cesto de roupa; Bagunça; Poeira; Joias; Remédio; Óculos; Bolsa; Cinto; Meia
+e Gato; Cachorro; Terço; Bíblia; Crucifixo; Pijama; Pernilongo; Banheiro; Babá eletrônica; Trocador; Varanda; Escada; Bichinho; Controle remoto; Echo Dot|alexa; Copo d'água; Prendedor de cabelo
co_mochila
+r Garrafinha; Água; Bala; Brinquedo; Maquiagem; Trabalho; Dever de casa|lição de casa; Baralho; Lixo; Papel; Lenço; Slime; Chinelo; Meia; Bombom; Suco; Refrigerante
+e Autorização; Colher; Durex; Clipe; Grampeador; Bandaid; Bombinha
co_bolsa
+r Brinco; Lixo; Fralda; Bolacha; Barrinha; Terço; Foto
+e Chupeta; Canivete; Spray de pimenta; Receita; Bombinha; Sapatilha; Kit de costura; Alicate; Balinha; Papel higiênico
co_hospital
+r Injeção; Doença; Relógio; Berço; Prancheta; Estacionamento; Fila; Senha; Lixo; Pediatra; Lençol; Travesseiro; Gelatina; Sopa; Choro
+e Bactéria; Vírus; Acompanhante; Parto; Morte; Computador; Porta; Escada; Rampa; Marca-passo; Porteiro; Balança; Tesoura; Bíblia; Cheiro de álcool; Ar-condicionado; Plano de saúde; Papagaio|patinho
co_praia
+r Comida; Farofa; Frango; Frango com farofa; Milho; Câmera; Máquina fotográfica; Peteca; Vara de pesca; Violão; Lixo; Caipirinha; Cachorro; Família; Amigos; Criança; Filhos; Pente; Creme de cabelo; Espreguiçadeira; Pão; Roupa limpa; Fralda; Colete; Stand up; Melancia; Açaí; Drone; Uva; Barquinho; Churrasqueira
co_camping
+r Colchão; Mesa; Copo; Remédio; Macarrão; Atum; Café; Bola; Vara de pesca; Câmera; Tênis; Amigos; Cachorro; Carro; Caixa de som; Livro; Esteira; Martelo; Gelo; Cerveja; Bicicleta; Prancha; Colete
+e Lenço umedecido; Filtro de água; Balde; Chaleira; Frigideira; Abridor de lata; Detergente
co_aniversario
+r Convidado; Apito; Brinquedo; Escorregador; Pai; Mãe; Tio; Super-herói; Princesa; Hambúrguer; Empada; Faixa; Estalinho; Balão surpresa; Choro; Correria; Gritaria; Futebol de sabão; Bala de goma; Quindim; Água; Videogame; Dança das cadeiras; Pescaria; Boca do palhaço; Vela que não apaga; Pique-pega; Esconde-esconde
+e Slime; Teatro de fantoche; Fantoche; Sacolinha; Batata frita; Risole; Mini hambúrguer; Bicho de balão; Máscara; Unicórnio; Galinha Pintadinha; Homem-Aranha; Patrulha Canina
co_casamento
+r Amigos; Chinelo; Testemunha; Joia; Cabeleireiro; Limusine; Taça; Discurso; Pais; Assinatura; Violino; Sim; Bíblia; Bênção; Brigadeiro; Topo de bolo; Coroa; Criança; Vídeo; Corte da gravata
+e Drone; Bar; Barman; Open bar; Bêbado; Amor; Parente; Ex; Alguém que se opõe; Traje; Paletó; Plaquinha; Lustre; Telão
co_escritorio
+r Reunião; Lixo; Água; Relógio; Quadro; Livro; Wi-Fi; Internet; Luz; Banheiro; Elevador; Xícara; Carregador; Fax; Contrato; Planilha; Ata; Carteira; Fofoca; Estresse; Trabalho; Colega; RH; Pen drive; Cabo; Tapete; Porta-retrato; Grampo; Corretivo; Tablet; Ponto eletrônico; Gravata; Terno; Gerente; Faxineira; Biscoito; Ventilador
+e Servidor; Triturador de papel; Pebolim; Puff; Televisão; Tinta; Cartucho; Toner; Nota fiscal; Descanso de pé; Garrafa térmica; Cortina; Câmera de segurança
co_amarelo
+r Caneta; Tinta; Mamão; Pimenta; Macarrão; Placa; Dente; Rosa; Borboleta; Pluto; Tigrinho; Bumblebee; Wolverine; Chuteira; Jaca; Vela; Uno; Cabelo loiro; Gelatina; Bolo; Cenoura amarela; Suco de abacaxi; Psyduck; Tails; Kill Bill; Folha seca; Colete; Esponja; Vestido da Bela; Bela; Cone; Giz
+e Icterícia; Marge; Mercado Livre; Subway; Sedex; Lays
co_vermelho
+r McDonald's; Santander; Lightning McQueen|relâmpago mcqueen; Cabelo ruivo; Olho; Mercúrio cromo; Caneta; Lápis; Tinta; Sapato; Vestido; Sol; Balão; Bola; Knuckles; Curupira; Saci; Gorro do saci; Raposa; Laço; Presente; Vela; Cruz vermelha; Tapete; Flor; Caqui; Guaraná; Gelatina; Nariz da rena|rodolfo; Hellboy; Chapolin; Uno; Dado; Vergonha; Bochecha; Queimadura; Machucado; Sabre de luz; Sharingan; Akatsuki; Luffy; Bradesco; Claro; Americanas; Colorado; Rosa do Pequeno Príncipe
+e Cobra coral; Bala; Feijão; Vermelhidão; Pele queimada; Placa; Canivete suíço; Cabine de telefone; Torre de Tóquio; Kit Kat; Sadia; Doritos; Telefone; Boneco do posto; Merthiolate; Escarlate
co_verde
+r Amazônia; Yoshi; Mestre Yoda|yoda; Loki; Buzz Lightyear; Olho; Soldado; Mar; Marca-texto; Lápis de cor; Caneta; Tinta; Bala; Turmalina; Detergente; Esmalte; Vestido; Árvore de Natal; Pinheiro; Cuca; Alienígena|et|marciano; Radioativo; Kryptonita; Nota de cem|cem reais; Bandeira do México; Portugal; Acelga; Chicória; Aspargo; Graviola; Fruta-do-conde; Jaca; Caipirinha; Sorvete de pistache; Creeper; Tiana; Horta; Jardim; Uno; Lego; Pão mofado; Localiza; Unimed; Sicredi; Razer; Nvidia
+e Folha de bananeira; Mosca varejeira; Kawasaki
co_redondo
+r Terra; Mesa; Jabuticaba; Coco; Cabeça; Óculos; Bolo; Pão; Pão de hambúrguer; Letra O; Zero; Pastilha; Comprimido; Chiclete; Bola de cristal; Emoji; Rosca; Parafuso; Arruela; Roleta; Ficha; Lustre; Lâmpada; Átomo; Célula; Barriga; Oreo; Almôndega; Espelho; Tapete; Piscina; Banqueta; Pingo; Bola de neve; Bola de sorvete; Beijinho; Bala; Avelã; Grão-de-bico; Mirtilo; Pêssego; Melão; Abóbora; Goiaba; Alho; Joaninha; Baiacu; Tatu-bola; Peteca; Puck; Brinco; Colar; Escudo; Escotilha; Maçaneta; Tomada; Saturno; Marte; Júpiter; Nota musical; Bobina; Carretel; Cratera; Coliseu; Estádio; Maracanã; Oca; Iglu; Disco voador; Esfera do dragão; Sushi; Rolo de fita; Durex; Papel higiênico
+e Buraco; Nariz de palhaço; Nhoque; Bola de tênis; Pílula; Alto-falante; Pires; Tigela; Vaso; Lata; Azeitona; Grão; Semente; Ímã; Bolinha de queijo; Bolinho de chuva; Beyblade; Pac-Man; Bunda; Rosto; Kirby; Jigglypuff
co_bolso
+r Aliança; Prendedor; Espelho; Apontador; Brinquedo; Bombom; Pirulito; Paçoca; Máscara; Absorvente; Crachá; Foto; Caderneta; Castanha; Palito; Parafuso; Prego; Agulha; Linha; Dedal; Colar; Pulseira; Perfume; Cadeado; Cola; Lixa; Lixo; Bolinha; Passagem; Passaporte; Cabo USB; Rímel; AirPods; Formiga; Bombinha de asma
+e Pinça; Lente; Ficha; Selo; Moeda da sorte; Isca; Anzol; Sachê; Colher; Dente; Estilingue
co_barulho
+r Ambulância; Pássaro; Passarinho; Flauta; Porta batendo; Ar-condicionado; Geladeira; Pum|peido; Tosse; Passos; Salto alto; Chinelo; Caminhão de lixo; Metrô; Navio; Barco; Motor; Escapamento; Cavalo; Pato; Abelha; Elefante; Macaco; Trânsito; Estádio; Futebol; Teclado; Relógio; Moeda; Chave; Vidro quebrando; Prato quebrando; Saco de batata; Pacote de salgadinho; Descarga; Chuveiro; Raio; Microfone; Microfonia; Roçadeira; Barbeador; Berrante; Boca; Estômago; Barriga; Coração; Ossos estalando; Giz na lousa; Cadeira arrastando; Móvel arrastando; Portão; Escada rolante; Elevador; Foguete; Trator; Tanque; Fórmula 1; Carro do ovo; Papel amassando
+e Bola; Bola quicando; Vendedor; Zíper; Velcro; Torneira; Torneira pingando; Goteira; Trio elétrico; Carnaval; Escola de samba; Trovoada; Turbina; Drone; Videogame; Pessoa; Gente; Professor; Mãe; Coruja; Gaivota; Arara; Sapato; Balanço; Dobradiça; Dentadura; Motorzinho do dentista
co_pilha
+r Luminária; Lampião; Chave do carro; Robô; Trenzinho; Guitarra; Massageador; Aparador de pelos; Caneta laser; Videogame; Pistola de água; Pistola de bolha; Arma de brinquedo; Tapete musical; Instrumento de brinquedo; Celular de brinquedo; Controle do Wii; Lousa mágica; Buzz Lightyear; Bichinho virtual; Bambolê de LED; Espremedor; Batedor de leite; Mixer; Toca-fitas; Gravador; Livro musical; Drone; Helicóptero de brinquedo; Relógio digital; Dispensador; Saboneteira automática; Lixeira automática; Trena digital; Caixa de som
+e Alexa; Porta-joias; Caixinha de música; Autorama; Carrinho bate-volta; Flash; Projetor; Espada de brinquedo; Sabre de luz; Fone de ouvido; Headset; Relógio de xadrez; Telefone sem fio; Porquinho de brinquedo; Cachorrinho de brinquedo; Papai Noel que dança
co_tomada
+r Benjamim|adaptador|tê; Árvore de Natal; Panela de arroz; Babyliss|modelador de cabelo; Barbeador; Escova de dente elétrica; Fone; Receptor; Decodificador; TV Box; Home theater; Microsystem; Telefone; Telefone sem fio; Secretária eletrônica; Fax; Scanner; Esteira; Guitarra; Amplificador; Teclado; Solda; Cortador de grama; Lavadora de pressão|vap|wap; Coifa; Exaustor; Waffle|máquina de waffle; Churrasqueira elétrica; Fondue; Vaporizador; Inalador; Massageador; Relógio; Aquário; Raquete de mosquito; Repelente elétrico; Difusor; DVD; Videocassete; Nintendo Switch; Power bank; Câmera; Letreiro; Neon; Cerca elétrica; Portão eletrônico; Interfone; Lustre; Luz de emergência; Cobertor elétrico; Bolsa térmica; Frigobar; Depilador; Hub; HD externo; Robô aspirador; Smartwatch
+e Cabine de unha; Autoclave; Betoneira; Máquina de café; Máquina de cartão; Caixa registradora; Triturador; Bomba d'água; Aquecedor de água
co_brincadeiras
+r Carrinho; Corrida; Médico; Sete erros; Quebra-cabeça; Massinha; Desenhar; Pintar; Balanço; Gangorra; Escorregador; Bicicleta; Patins; Patinete; Skate; Vôlei; Basquete; Três cortes; Está pronto seu lobo; Paredão; Rio vermelho; Adivinha; O que é o que é; Estilingue; Pé de lata; Perna de pau; Pescaria; Boca do palhaço; Corrida do ovo; Dominó; Dama; Uno; Banco imobiliário; Videogame; Lego; Fantasia; Teatro; Fantoche; Piquenique; Guerra de travesseiro; Bolha de sabão; Pula-pula; Cama elástica; Futebol de botão; Dedo no dedo; Cadeirinha; Pega-ajuda; Pega-corrente; Pega-gelo; Tico-tico fuzilado; Marco Polo; Eu fui pra lua; Qual é a música; Barquinho de papel; Avião de papel; Sombra; Castelo de areia
+e Salada mista; Pogobol; Bate-bate; Aviãozinho; Cavalinho de pau; Queimado; Chicotinho queimado; Serra serra serrador; Dança; Karaokê; Restaurante; Mercadinho; Super-herói; Arminha; Lutinha; Correr; Pular; Trepa-trepa; Beyblade; Slime; Dono da rua; Macaquinho mandou; Vaca amarela; Jogo do sério; Quem pisca primeiro; Pontinhos|jogo dos pontinhos; Batalha naval
co_vendepraia
+r Óculos; Sanduíche; Castanha de caju; Colar; Tererê|trança; Balde; Drink; Salada de frutas; Fruta; Cuscuz; Hambúrguer; Roupa; Vestido; Capinha de celular; Tornozeleira; Passeio de barco; Passeio de lancha; Banana boat; Bala; Pão de queijo; Torta; Suco; Gelo; Paleta mexicana; Crepe; Paçoca; Quebra-queixo; Bolinho de bacalhau; Casquinha de siri; Lula; Prancha; Bodyboard; Filtro dos sonhos; Imã; Carregador; Relógio; Cigarro; Bronzeamento; Aluguel de cadeira; Bolinha de sabão; Cata-vento; Uva; Morango; Melancia; Doce; Trufa; Bombom
+e Quadro; Tatuagem; Caricatura; Foto; Livro; Poesia; Cordel; Mapa; Aula de surfe; Kombucha; Energético; Whisky; Vodka com fruta; Narguilé; Maiô; Camiseta; Pau de selfie; Capa à prova d'água; Vela; Bala de coco; Maria-mole
co_aviao
+r Bebê; Escada; Turbulência; Medo; Ar-condicionado; Volante|manche
+e Oxigênio; Cortina; Lixeira; Paraquedas; Filme; Mapa; Gente; Cachorro; Vinho; Sono; Nuvem; Uniforme; Crachá; Espelho; Bote; Bico
co_saladeaula
+r Bagunça; Barulho; Conversa; Tesoura; Cola; Papel; Bolinha de papel; Tarefa; Seminário; Matéria; Aula; Diretor; Tabuada; Garrafa de água
+e Sono; Fofoca; Chiclete embaixo da mesa; Cola na prova; Nerd; Representante; Piso; Parede; Teto; Apostila; Boletim; Livro didático; Aviãozinho de papel; Paquera; Bronca
co_geladeira
+r Milho; Sopa; Abacaxi; Cheiro-verde; Molho; Doce; Sobremesa; Água de coco; Yakult; Achocolatado; Patê; Catupiry; Nutella; Pimenta; Shoyu; Repolho; Abóbora; Beterraba; Pera; Kiwi; Melão; Manga
+e Pote de feijão; Estrogonofe; Leite materno; Mamadeira; Fermento; Maquiagem; Marmitex; Nata; Bacon; Camarão; Garrafa; Jarra; Salpicão; Brigadeiro; Maracujá; Colírio
co_farmacia
+r Batom; Máscara; Luva; Barra de cereal; Água; Pílula do dia seguinte; Barbeador; Pinça; Pente; Escova de cabelo; Antisséptico; Enxaguante bucal; Balança; Joelheira; Suplemento; Laxante; Antiácido; Salonpas; Óculos de leitura; Chinelo; Lenço de papel; Óleo; Sorvete; Descongestionante; Neosoro; Ozempic
+e Lente de contato; Removedor de esmalte; Prestobarba; Adoçante; Mel; Própolis; Chá; Energético; Sal grosso; Hair vitamin; Minoxidil; Calmante; Vermífugo; Sulfato ferroso; Simeticona; Tala; Tipoia; Cosmético; Presente; Brinquedo
co_salao
+r Tinta; Cabelo; Cabelo no chão; Creme; Televisão; Água; Bobes; Spray; Vassoura; Unha postiça; Cabine de unha; Música; Ventilador; Ar-condicionado; Sofá; Balcão; Cílios; Noiva; Carrinho; Luminária; Quadro; Preço; Maca; Óleo; Perfume; Luva; Presilha; Wi-Fi; Gorjeta
+e Cheiro de química; Extensão de cílios; Podóloga; Conversa; Espuma de barbear; Loção pós-barba; Ring light; Planta; Lixo; Queratina; Tomada; Relógio; Porta
co_limpeza
+r Bucha; Ajax; Papel toalha; Pato|pato purific; Sabonete; Água; Limão; Paninho; Borrifador; Tixan; Scotch-Brite; Tanque; Limpador perfumado; Uau; Casa e Perfume; Cheirinho; Escada; Avental; Máscara; Vassoura de pelo
+e Lenço umedecido; Tira-pó; Limpa-pisos; Swiffer; Limpa-tapete; Kboa; Surf; Brilux; Assolan; Sapólio Radium; Balde espremedor; Cotonete; Escova de dente velha
co_jardim
+r Folha seca; Água; Tesoura; Chafariz; Caracol; Criança; Mato; Luva; Bebedouro de beija-flor; Luz; Fruta; Cigarra; Gafanhoto; Sombra; Sol; Pinheiro; Raiz; Galho; Tronco; Espinho; Pétala; Inseto; Vespa; Grilo; Esquilo; Deck; Gazebo; Ponte; Peixe; Espreguiçadeira; Bicicleta; Bola; Casa de cachorro; Casa na árvore; Escorregador; Fada; Flamingo; Cascalho; Grama sintética; Trevo; Pulgão; Pimenta
+e Coroa de Cristo; Adão e Eva; Hibisco; Ninho; Libélula; Lixeira; Poste; Placa; Piquenique; Casal; Besouro; Cupim
co_circo
+r Bailarina; Criança; Canhão; Fogo; Engolidor de espada; Rede; Cadeira; Moto; Fantasia; Maquiagem; Peruca; Sapato grande; Risada; Apresentador; Luz; Caminhão; Piada; Balão; Batata frita; Churros; Argola; Buzina; Gravata borboleta; Flor que espirra água; Truque; Baralho; Pomba; Ilusionista; Marionete; Fantoche; Tambor; Trampolim; Magia; Família; Carrinho; Bicicleta; Espetáculo; Alegria; Patati Patatá; Bozo
+e Jaula; Girafa; Zebra; Ginasta; Tapete; Mastro; Bandeirinha; Halterofilista; Bala; Cobra; Dançarina; Lantejoula; Megafone; Caixa de som; Laço; Medo; Suspense; Confete; Pirulito; Brinquedo; Foto
co_festajunina
+r Pintinha no rosto; Estalinho; Jogo de argola; Espiga; Churrasco; Caldo de feijão; Doce; Refrigerante; Cerveja; Dança; Música; Bota; Lenço; Palha; Lampião; Cerca; Criança; Escola; Igreja; Família; Maria-mole; Suspiro; Pão de queijo; Arrasta-pé; Sítio; Carro de boi; Espantalho; Mandioca; Quebra-queixo; Beijo; Barraca do beijo; Rabo no burro; Fantasia; Frio; Buscapé; Fita; Bolinho caipira
+e Marcador de quadrilha; Terço; Bandeira; Jumento; Cavalo; Viola; Violão; Caipirinha; Cachaça; Feno; Corrida do ovo; Batata frita; Lã; Caixa de som; Leilão; Broa
co_natal
+r Música; Festão; Cartão; Biscoito; Lasanha; Refrigerante; Coral; Filme; Simone; Criança; Brinquedo; Roupa nova; Pijama; Rosca; Piada do pavê; Tio; Avó; Primo; Briga; Política; Feliz Natal; Fogos; Verde e vermelho; Ponteira; Saco de presentes; Barba branca; Rodolfo; Ovelha; Burro; Estrela de Belém; Dia 25; Promoção; Quebra-nozes; Mesa; Toalha; Lembrancinha; Caixinha; Amor; Paz; Esperança; Solidariedade; Pudim; Mousse; Boneco de gengibre
+e Leite com biscoito; Cidra; Ameixa; Figo; Camelo; Ouro; Belém; Mariah Carey; Coca-Cola; Trem; Fita; Neve falsa; Projetor; Karaokê; Ressaca; Recesso; Viagem; Trânsito; Fila
co_carnaval
+r Espuma; Suor; Banheiro químico; Xixi na rua; Camisinha; Viagem; Praia; Fanfarra; Jurado; Alegoria; Corpo pintado; Maquiagem; Colar havaiano; Colar; Unicórnio; Corote; Vodka; Gelo; Cooler; Funk; Pagode; Bell Marques; Timbalada; Amigos; Paquera; Bebedeira; Globeleza; Bandeira; Chuva; Lixo; Polícia; Furto; Pochete
+e Pirata; Anitta; Porto da Pedra; Mangueira; Portela; Beija-Flor; Salgueiro; Mocidade; Refletor; Energético; Alegria; Retiro; Netflix; Palhaço; Tutu; Asa de anjo; Meia arrastão; Tênis
mx_mar
+r Siri; Marisco; Salmão; Bacalhau; Enguia; Lontra; Tubarão branco; Esponja; Peixe; Plâncton; Linguado; Namorado; Tainha; Robalo; Merluza; Caracol; Concha
+e Gaivota; Dourado; Anchova; Cação; Choco; Cobra-marinha; Bagre; Craca; Remora; Vieira; Pescada
mx_savana
+r Cobra; Flamingo; Macaco; Porco-espinho; Cupim; Cachorro selvagem
+e Lagarto; Tartaruga; Camaleão; Escorpião; Besouro; Rola-bosta; Águia; Cegonha; Píton; Grou; Formiga; Mosca tsé-tsé
mx_estimacao
+r Porco; Macaco; Pug; Poodle; Shih tzu; Pastor-alemão; Pitbull; Golden retriever; Labrador; Salsicha; Yorkshire; Persa; Siamês; Formiga; Caranguejo; Vaca; Sagui
+e Peixinho dourado; Bicho-preguiça; Pintinho; Coruja; Grilo; Maine Coon; Border collie; Lulu da Pomerânia; Husky; Buldogue; Rottweiler; Chihuahua; Maltês; Beagle; Corvo; Raposa; Falcão; Pavão; Ganso
mx_listras
+r Cobra; Lêmure; Tamanduá; Texugo; Gato; Cachorro; Cavalo; Sapo; Lagarto; Porco; Coelho; Arraia; Moreia; Baiacu; Beta; Galinha; Tartaruga; Cervo; Veado; Mosquito da dengue; Pinguim; Coruja; Gavião; Pinto; Aranha
+e Carpa; Tucunaré; Pintado; Codorna; Hamster; Jiboia; Pica-pau; Lagartixa; Gecko; Zangão; Besouro; Caramujo; Porquinho-da-índia; Porco-espinho; Quoll
mx_molho
+r Azeite; Vinagre; Billy Jack; Molho verde; Parisiense; Curry; Cheddar; Sour cream; Homus; Cocktail; Molho de laranja; Sal; Limão; Páprica; Requeijão; Catupiry; Coalhada; Gorgonzola; Molho de hambúrguer; Maionese verde; Maionese temperada; Molho de cachorro-quente; Molho pardo; Dijon; Relish; Big Mac; Azeite de dendê; Molho de amendoim; Molho de maracujá; Funghi
+e Molho de camarão; Missô; Gengibre; Picles; Molho de iogurte; Ragu; Roti; Molho de limão; Manteiga; Molho lambão; Balsâmico
mx_bolo
+r Leite Ninho com Nutella; Doce de leite; Baunilha; Rocambole; Oreo; Bis; Kit Kat; Cupcake; Vulcão; Pamonha; Uva; Ameixa; Pistache; Limão siciliano; Leite condensado; Quatro leites; Bem-casado; Simples; Trigo; Queijo; Beijinho; Sonho de Valsa; Ouro Branco; Ferrero Rocher; Trufado; Aveia; Canela; Especiarias; Gengibre; Natal; Naked cake; Goiabada; Romeu e Julieta; Beterraba; Inhame; Bolo de caneca; Micro-ondas; Bolo salgado; Leite; Leite de coco; Damasco; Framboesa; Frutas vermelhas; Toalha felpuda; Bolo de noiva; Bolo de festa; Bolo de arroz
+e Caramelo; Matcha; Amêndoa; Chantilly; Mousse; Mirtilo; Pêssego; Integral; Fit; Diet; Vegano; Surpresa; Piscina; Invertido; Ópera; Castanha; Kinder; Nutella; Blondie; Erva-doce
mx_sopa
+r Batata; Carne; Capeletti; Creme de cebola; Galinha; Costela; Vaca atolada; Agrião; Couve; Fubá; Inhame; Queijo; Camarão; Dobradinha; Grão-de-bico; Cenoura; Brócolis; Palmito; Quatro queijos; Aspargos; Knorr; Maggi; Sopão; Beterraba; Repolho; Alho-poró; Caldo de ossos; Caldo de quenga; Bobó
+e Fígado; Aveia; Arroz; Chuchu; Músculo; Tartaruga; Bambá de couve; Leão veloso; Shoyu; Detox; Abobrinha; Pão; Buchada; Rabada; Caldo de camarão; Zurek
mx_suco
+r Couve; Cana; Banana; Jamelão; Tropical; Cacau; Pepino; Laranja com morango; Caqui; Jaca; Laranja lima; Limão siciliano; Tang; Del Valle; Cereja; Ameixa; Aipo; Physalis; Guaraná; Salada de frutas; Vitamina; Hortelã; Melancia com limão
+e Capim-santo; Figo; Fruta-do-conde; Pinha; Espinafre; Salsão; Damasco; Aloe vera
mx_padaria
+r Pão; Brigadeiro; Doce; Cigarro; Chiclete; Bala; Chocolate; Sorvete; Picolé; Água; Cerveja; Enroladinho; Quibe; Joelho; Pão de cachorro-quente; Bengala; Farinha de rosca; Frango assado; Mel; Geleia; Danone; Vitamina; Sopa; Almoço; Marmita; Fermento; Açúcar; Farinha; Bolo de aniversário; Vela; Rocambole; Churros; Cannoli; Suspiro; Maria-mole; Rabanada; Carvão; Jornal; Salgadinho; Isqueiro; Palito; Gelo; Ficha; Recarga
+e Torta de limão; Bem-casado; Beijinho; Paçoca; Catupiry; Patê; Azeitona; Massa de pizza; Macarrão; Molho de tomate; Arroz; Papel higiênico; Vinho; Fatia húngara; Lanche natural; Chá; Omelete; Tapioca
mx_energia
+r Sol; Água; Bateria; Luz; Calor; Fóssil; Atômica; Gravitacional; Pilha; Limpa; Renovável; Raio; Fogo; Comida; Vapor; Estática; Radiante; Vital; Humana; Animal
+e Querosene; Lixo; Óleo; Pellets; Plutônio; Chi; Interna; Plasma; Dínamo; Gerador
mx_lab
+r Rato; Substância; Produto químico; Bactéria; Computador; Mesa; Pia; Água; Fumaça; Explosão; Livro; Caderno; Sangue; DNA; Vírus; Sapo; Bancada; Cobaia; Geladeira; Vidro; Chuveiro; Armário; Cadeira; Gás; Sódio; Mercúrio; Vulcão; Maquete; Célula; Agitador; Vela; Sal; Vinagre; Bicarbonato; Aluno; Touca; Robô; Amostra; Fungo; Planta; Inseto; Bicho no vidro|animal em formol; Formol; Corpo humano; Torso; Caveira; Relógio; Lixo; Fita de pH; Nitrogênio líquido; Telescópio; Luz ultravioleta
+e Bisturi; Etiqueta; Algodão; Swab; Quadro; Projetor; Bateria; Circuito; Fio; Lâmpada; Laser; Coelho; Macaco; Enxofre; Oxigênio; Hidrogênio; Espectrômetro; Prancheta; Anotação; Fórmula; Remédio; Vacina
mx_inverno
+r Calça; Café; Vinho; Legging; Calça jeans; Tricô; Lençol térmico; Chapéu; Boina; Máscara; Fogueira; Chuveiro quente; Cobertinha; Travesseiro; Roupão; Kimono; Camisa de manga comprida; Camisa de flanela; Conchinha; Netflix
+e Bolsa térmica; Pashmina; Forro; Tapete; Vick; Remédio de gripe; Capa; Terno; Conjunto de moletom; Pelúcia; Vela
mx_rodas
+r Carruagem; Lixeira; Helicóptero; Carretinha; Jatinho; Aspirador; Geladeira; Fogão; Churrasqueira; Arara; Mesa; Cama de hospital; Escada; Caçamba; Food truck; Carro de bombeiro; Cortador de grama; Piano; Monotrilho; Cooler
+e Relâmpago McQueen; Trenzinho; Bate-bate; Montanha-russa; Caixa de som; Cadeira gamer; Ar-condicionado portátil; Gaiola; Ventilador; Berço; Quadro branco; Rover; Bagageiro; Plataforma; Lixeira de rua; Mesa de TV; Paleteira
mx_pirata_coisa
+r Bandeira; Chapéu; Brinco; Macaco; Bomba; Peixe; Esqueleto; Madeira; Remo; Lanterna; Cerveja; Colar; Anel; Coroa; Barba Ruiva; Crocodilo; Tatuagem; Cicatriz; Dente de ouro; Pá; Cozinheiro; Música; Roubo; Briga; Lenço; Camisa listrada; Colete; Casaco; Laranja; Biscoito; Cofre; Chave; Pergaminho; X; Olho de vidro
+e Cachimbo; Rede de dormir; Escada; Diário; Balde; Sino; Fantasma; Maldição; Gaivota; Dado; Baralho; Violino; Acordeão; Prata; Rubi; Esmeralda; Cálice; Imediato; Contramestre; Pirata
mx_castelo
+r Coroa; Soldado; Vela; Escada; Jacaré; Prisão; Tapete; Quadro; Cama; Mesa; Cozinheiro; Quarto; Salão; Salão de baile; Baile; Lustre; Canhão; Feiticeiro; Bruxa; Servo; Criado; Tesouro; Ouro; Joia; Jardim; Padre; Janela; Porta; Pedra; Corrente; Tortura; Guilhotina; Morcego; Teia de aranha; Aranha; Esqueleto; Carruagem; Vinho; Nobre; Conselheiro; Mensageiro; Espelho; Pergaminho; Trombeta; Músico; Harpa; Taça; Cortina; Balestra; Sentinela; Vassalo; Camponês; Festa; Vestido; Torneio; Alçapão
+e Dama de companhia; Bispo; Ogro; Falcão; Cachorro; Relógio; Estátua; Gárgula; Baú; Chave; Cela; Prisioneiro; Carrasco; Vitral; Cetro; Capa; Manto; Porco assado; Barril; Sino; Turista; Vampiro; Cerco; Guerra
mx_fundo_mar
+r Garrafa; Baú; Siri; Vulcão; Escuridão; Avião; Estátua; Osso; Cabo de internet; Pneu; Anel; Moeda; Ouro; Esqueleto; Tampinha; Anzol; Canhão; Carro; Água; Sal; Lata; Cidade perdida; Netuno; Abacaxi; Ouriço; Monstro; Megalodonte
+e Bactéria; Óculos; Celular; Chinelo; Aliança; Cilindro; Marisco
mx_halloween
+r Sangue; Dentadura; Capa; Festa; Criança; Travessura; Túmulo; Palhaço; Pânico; Olho; Dedo; Faca; Foice; Diabo; Anjo; Decoração; Lanterna; Laranja; Preto; Roxo; Outubro; Dia 31; Balde; Cesta; Saco; Vizinho; Campainha; Porta; Música; Thriller; A Freira; Milho; Enfermeira; Arlequina; Coringa; Peruca; Lente de contato; Cobra; Barata; Sapo; Neblina; Fumaça; Gelatina; Marshmallow; Bolo; Ponche
+e Pizza; Cupcake; Tridente; Boneca; Trovão; Uivo; Machado; Motosserra; Mão; Cérebro; Alien; Pirata; Princesa; Super-herói; Lençol; Unha postiça; Tarô; Livro de feitiços; Jogo do copo
mx_pascoa
+r Ovo; Almoço; Toca do coelho; Pegada; Páscoa; Domingo; Criança; Presente; Brinquedo; Trufa; Brigadeiro; Papel; Laço; Cacau Show; Kopenhagen; Lacta; Nestlé; Garoto; Ferrero Rocher; Kinder; Sonho de Valsa; Kit Kat; Barra de chocolate; Máscara de coelho; Galinha; Oração; Moisés; Egito; Azeite; Batata; Musiquinha; Tinta; Casca de ovo; Amendoim; Ovo caseiro; Ovo caro; Fila; Loja; Mercado; Promoção; Viagem; Abraço; Amor; Espinha; Dor de barriga; Lembrancinha; Escola; Desenho; Ninho; Palha; Bíblia
+e Lua cheia; Pôncio Pilatos; Maria; Maria Madalena; Sepulcro; Renovação; Esperança; Paz; Bolo; Cupcake; Biscoito; Marshmallow; Torta; Moqueca; Camarão
mx_obra
+r Tinta; Barulho; Poeira; Bota; Massa; Cano; Fio; Azulejo; Piso; Porta; Janela; Arame; Serrote; Talhadeira; Rádio; Cantada; Placa; Colete; Buraco; Água; Mangueira; Cofragem|fôrma; Parede; Muro; Lixo; Prancheta; Pintor; Rolo; Pincel; Corda; Extensão; Rejunte; Protetor de ouvido; Atraso; Café; Cachaça; Uniforme; Esmerilhadeira|makita; Alicate; Parafuso; Chave de fenda; Lápis; Roldana; Elevador; Tomada
+e Telhado; Fundação; Terreno; Terra; Lama; Prédio; Casa; Dinheiro; Orçamento; Cachorro; Vigia; Rato; Pregos enferrujados; Vidro; Espuma; Silicone; Suor; Sol; Chuva; Sede; Calo; Bate-estaca; Dinamite; Cavalete; Mármore; Granito; Porcelanato
mx_higiene
+r Barbeador; Creme; Lixa; Tesoura; Alicate; Água; Sabão; Óleo; Cera; Colônia; Navalha; Máscara de cabelo; Ducha; Chuveiro; Escova secadora; Máscara; Loção; Pós-barba; Demaquilante; Chuveirinho; Guardanapo; Palito de dente; Touca; Luva; Gel; Papel toalha
+e Tônico; Aparador de pelos; Tampão|ob|absorvente interno; Repelente; Secador; Escova de unha; Sais de banho
mx_azul
+r Caneta; Olho; Baleia; Bandeira do Brasil; Sully; Rio; Lago; Galinha Pintadinha; Pepsi; Lápis; Tinta; Terra; Roupa; Camisa; Vestido; Carro; Squirtle; Doraemon; Marge Simpson; Grêmio; Capitão América; Super-Homem; Noturno; Fera; Gênio da lâmpada; Elsa; Cinderela; Marinha; Polícia; Uniforme; Azulejo; Borboleta; Borboleta azul; Pássaro; Azulão; Peixe; Flor; Orquídea; Linha Azul; Placa; Vaga de deficiente; Marca-texto; Esmalte; Sombra; Cabelo; Bala; Chiclete; Gelatina; Algodão-doce; Sorvete; Curaçau; Gatorade; Sabão em pó; Detergente; Amaciante; Oral-B; Nivea; Samsung; Ford; Azul Linhas Aéreas; Caixa Econômica; Mercado Pago; PayPal; LinkedIn; Telegram; Skype; Zoom; Word; Visa; Casas Bahia; Chá de bebê; Menino; Veias; Hematoma; Fogo; Sapo; Uno; Lego; Lua; PlayStation; Azul da Cor do Mar; Papel; Lixeira de papel; Sulley; Topázio
+e Pavão; Beija-flor; Libélula; Bola; Balão; Thomas; Pedro Coelho; Bluey; Smurfette; Pablo; Sabre de luz; Queijo gorgonzola; Giz de cera; Mochila; Boné; Cartão Azul; Sirene; Raio; Bandeira dos Estados Unidos; Bandeira da França; Uruguai; Nacional; Boca Juniors; Napoli; Itaú; Vick; Listerine; Head & Shoulders; Santorini
mx_branco
+r Pombo; Parede; Papel higiênico; Coelho; Ovelha; Cavalo; Maionese; Creme de leite; Pasta de dente; Sabonete; Médico; Enfermeiro; Roupa; Camisa; Meia; Tênis; Lençol; Toalha; Travesseiro; Fralda; Absorvente; Cotonete; Privada; Lâmpada; Luz; Estrela; Cabelo de idoso; Barba do Papai Noel; Cabelo; Barba; Gasparzinho; Snoopy; Hello Kitty; Pingu; Gelo; Vela; Bola de golfe; Bola de vôlei; Bola; Rosa; Orquídea; Copo descartável; Plástico; Sacola; Prato; Xícara; Carro; Ambulância; Avião; Piano; Tecla de piano; Ano-Novo; Paz; Judogi|quimono; Caspa; Peixe; Palmito; Nabo; Rabanete; Chocolate branco; Vinho; Pipoca; Polvilho; Amido de milho|maizena; Fermento; Bicarbonato; Remédio; Aspirina; Máscara; Luva; Touca; Gaivota; Coruja; Raposa; Lobo; Santos; Real Madrid; Corinthians; Quadro branco; Cimento branco; Tinta; IPhone; AirPods; PlayStation 5; Fumaça; Vestido; Véu; Cueca; Calcinha; Sutiã; Gravata; Uniforme de cozinheiro
+e Bolinho de arroz; Mochi; Lactobacilo; Leucócito|glóbulo branco; Unha; Olho; Feijão branco; Pus; Fio dental; Caneta; Folha; Caderno; Envelope; Teclado; Controle; Mesa; Cadeira; Porta; Teto; Igreja; Saruman; Yakult; Sagu; Mofo; Lã; Cabra; Vaca; Rato de laboratório; Hamster; Poodle; Gato; Cachorro; Maltês; Pinguim; Panda; Zebra; Sorriso; Barco; Vela de barco; Espinha; Bandeira; Areia
mx_voa
+r Urubu; Arara; Gavião; Falcão; Besouro; Gafanhoto; Jatinho; Bruxa; Tempo; Dinheiro; Papel; Pena; Aviãozinho de papel; Bexiga; Bomba; Nave espacial; Meteoro; Cometa; Cupido; Papai Noel; Trenó; Rena; Mulher-Maravilha; Goku; Capitã Marvel; Aladdin; Harry Potter; Galinha; Pato; Ganso; Cisne; Tucano; Periquito; Canário; Pardal; Bem-te-vi; Pelicano; Garça; Flamingo; Corvo; Cegonha; Condor; Marimbondo; Cigarra; Vaga-lume; Formiga; Grilo; Louva-a-deus; Sacola; Chapéu; Guarda-chuva; Areia; Faísca; Semente; Dardo; Boeing; Astronauta; Piloto; Imaginação; Pensamento; Fofoca; Notícia; Tampinha; Chinelo; Charizard; Fantasma; Vampiro; Quadribol; Pomo de ouro; Teco-teco; Bolha de sabão; Quero-quero; Tico-tico; João-de-barro; Rolinha; Pica-pau; Nuvem; Confete; Pum; Boato; Vírus
+e Tornado; Casa do Up; Hoverboard; Homem-Pássaro; Visão; Feiticeira Escarlate; Lanterna Verde; Buzz Lightyear; Zazu; Mosca varejeira; Aedes aegypti; Faisão; Peru; Codorna; Calopsita; Cacatua; Tuiuiú; Curió; Sabiá; Voo livre; Caspa; Gandalf; Lixo
mx_madeira
+r Caixa; Casa; Piso; Tábua; Taco; Porrete; Vassoura; Cabide; Quadro; Tambor; Flauta; Sofá; Criado-mudo; Gaveta; Brinquedo; Carrinho; Boneco; Estátua; Crucifixo; Terço; Muleta; Perna de pau; Lenha; Jangada; Hashi|palitinho; Relógio; Prancha; Peão; Dominó; Tabuleiro; Dama; Xadrez; Bilboquê; Trem; Poste; Banco de praça; Portão; Batente; Rodapé; Martelo; Cabo de faca; Machado; Arco; Flecha; Lança; Estilingue; Castanhola; Viola; Ukulele; Púlpito; Altar; Casa de cachorro; Casinha de passarinho; Gaiola; Pau de macarrão|rolo de macarrão; Fruteira; Bandeja; Porta-copos; Escrivaninha; Rack; Painel; Penteadeira; Balcão; Beliche; Chaveiro; Pulseira; Colar; Anel; Botão; Óculos; Pente; Escova de cabelo; Espeto; Palito de picolé; Tronco; Árvore; Galho; Arapuca; Ratoeira; Varinha; Varinha mágica; Bola de boliche; Pino; Navio; Avião; Mastro; Vara de pesca
+e Lápis de cor; Serrote; Pá; Enxada; Rastelo; Pincel; Espada; Escudo; Nunchaku; Tatame; Quadra; Pista de dança; Palco; Persiana; Biombo; Cavalete; Forro; Compensado; MDF; Carrinho de rolimã; Bicicleta; Metrônomo; Harpa; Violoncelo; Chocalho; Caneta; Moedor; Saleiro; Barco viking
mx_feira
+r Fruta; Verdura; Melão; Ervilha; Farinha; Água de coco; Goma de tapioca; Doce; Biscoito; Bolo; Pão; Bacon; Azeitona; Azeite; Manteiga; Iogurte; Leite; Ameixa; Pêssego; Cereja; Figo; Romã; Jaca; Nectarina; Colorau; Alecrim; Louro; Orégano; Canela; Cravo; Chá; Erva; Muda; Vaso; Orquídea; Tampa de panela; Roupa; Calcinha; CD; DVD; Capinha; Pano de prato; Vassoura; Suco; Refrigerante; Churrasquinho; Espetinho; Cachorro-quente; Acarajé; Yakisoba; Tempurá; Galinha viva; Pintinho; Fumo; Cachaça; Artesanato; Bijuteria; Sacola; Carrinho de feira; Aipo; Acelga; Almeirão; Chicória; Escarola; Mostarda; Palmito; Broto de feijão; Fígado; Bucho; Pé de galinha; Bacalhau; Siri; Caranguejo; Mortadela; Presunto; Salame
+e Fubá; Lentilha; Grão-de-bico; Uva-passa; Nozes; Damasco; Tâmara; Polpa de fruta; Polvilho; Farinha de mandioca; Granola; Aveia; Chia; Linhaça; Quebra-queixo; Café; Coxinha; Pimenta-do-reino; Cominho; Noz-moscada; Açafrão; Camisa de time; Guarda-chuva; Desentupidor; Borracha de panela de pressão; Conserto de panela; Tesoura; Afiar faca; Alicate; Sabonete; Incenso; Cinto; Bolsa; Óculos; Relógio; Tapete; Toalha
mx_aeroporto
+r Passageiro; Comissária; Esteira; Loja; Restaurante; Café; Elevador; Painel; Voo; Voo atrasado; Polícia; Carrinho; Família; Abraço; Choro; Despedida; Reencontro; Saudade; Turista; Placa; Plaquinha com nome; Telão; Televisão; Mochila; Bagagem de mão; Balcão; Atendente; Faxineira; Lixeira; Caixa eletrônico; Casa de câmbio; Perfume; Chocolate; Souvenir; Van; Combustível; Caminhão-tanque; Escada; Turbina; Documento; Embarque; Mala perdida; Bagagem extraviada; Greve; Alto-falante; Aviso; Última chamada; Fuso horário; Criança; Bebê; Sono; Gente dormindo; Pressa; Correria; Ansiedade; Medo; Locadora de carro; Hotel; Bar; Cerveja; Pão de queijo; Comida cara; McDonald's; Starbucks; Ambulância; Vento; Pássaro; Famoso; Fã; Paparazzi; Seleção; Cadeira de rodas; Líquido proibido; Contrabando; Cinto; Sapato; Bandeja; Scanner; Copiloto; Uniforme; Gol; Latam; Azul; Tapete; Janela; Cadeado; Plástico na mala
+e Bebedouro; Cadeira de massagem; Porta giratória; Porta automática; Mapa; Piso tátil; Rádio; Pista de pouso; Colete; Sinalizador; Rampa; Trator; Milhas; Etiqueta; Máquina de lanche; Engraxate; Música; Ar-condicionado
mx_cinema_coisa
+r Beijo; Som; Barulho; Celular tocando; Gente falando; Conversa; Pipoca no chão; Manteiga; M&M; Fini; Suco; Frio; Casaco; Luz; Porta; Extintor; Tapete; Balcão; Loja; Cambista; Carteirinha; Fã; Cosplay; Fantasia; Ator; Vilão; Herói; Terror; Comédia; Romance; Ação; Desenho; Susto; Risada; Choro; Aplauso; Silêncio; Chiclete embaixo da cadeira; 3D; 4D; Copo; Família; Amigos; Encontro; Primeiro encontro; Sono; Ronco; Senha; Totem; Fandangos; Batata frita; Jujuba; Marshmallow; Número da cadeira; Faxineiro; Shopping; Estacionamento; Spoiler; Maratona; Máquina de pipoca
+e Cheiro de pipoca; Almofada; Rampa; Painel; Dinheiro; Fila do meio; Plateia; Relógio; Óculos; Bebê chorando; Pirulito; Bombom; Café; Cerveja; Pizza; Bonequinho; Brinde; Copo personalizado; Crítica; Documentário; Marvel; Disney; Barbie; Hollywood
mx_biblioteca
+r Aluno; Lápis; Caneta; Caderno; Papel; Pó; Escada; Luz; Janela; Porta; Globo; Bíblia; Poesia; Conto; Fila; Placa de silêncio; Sofá; Almofada; Ventilador; Relógio; Tomada; Balcão; Marca-página; Aranha; Rato; Teia de aranha; Mofo; Cheiro de livro; Harry Potter; Dom Casmurro; Pequeno Príncipe; Machado de Assis; Turma da Mônica; Criança; Professor; Sala de estudo; Trabalho de escola; TCC; Autor; Escritor; Capa; Página; Livro de colorir; Pasta; Carrinho; Mochila; Café; Sono; Gente dormindo; Shhh; Sussurro; Nerd; Óculos; Livro rasgado; Livro velho; Fantasma; Quadro; Mural; Câmera; Alarme; Segurança; Corredor; História; Conhecimento; Cultura; Informação; Notebook; Celular; Fone; Elevador; Planta
+e Biografia; Autoajuda; Terror; Ficção; Fantasia; Suspense; Geografia; Matemática; Ciências; Filosofia; Religião; Literatura; Internet; Doação; Lixeira; Extintor; CD; Jogo de xadrez; Brinquedo; Escada em espiral; Hermione; Crepúsculo; Diário de um Banana; Percy Jackson; Bela; Estátua; Lareira
mx_parque
+r Criança; Passarinho; Pipoca; Sorvete; Areia; Campo de futebol; Skate; Gente correndo; Idoso; Casal; Namorados; Bebê; Carrinho de bebê; Família; Igreja; Cisne; Peixe; Macaco; Abelha; Mosquito; Folha; Sombra; Sol; Mato; Milho; Cachorro-quente; Churros; Vendedor; Vendedor ambulante; Balão; Aparelho de ginástica; Tanque de areia; Mesa; Mesa de xadrez; Mesa de pingue-pongue; Dominó; Luz; Portão; Cerca; Jardineiro; Artista de rua; Músico; Palhaço; Mágico; Toalha xadrez; Corda; Rede; Galinha; Ganso; Coelho; Coruja; Gato; Cavalo; Barco; Teleférico; Trenzinho; Roda-gigante; Carrossel; Cama elástica; Lanchonete; Caldo de cana; Pastel; Show; Feira; Artesanato; Livro; Fotógrafo; Ensaio fotográfico; Noiva; Lixo; Garrafa; Patinete; Triciclo; Vôlei; Basquete; Tênis; Peteca; Capoeira; Festa de aniversário; Orquídea; Rosa; Palmeira; Ipê; Pinheiro; Bambu; Eucalipto; Cactos
+e Barata; Rato; Cobra; Sapo; Lagarto; Urubu; Ninho; Raiz; Pedra; Terra; Lama; Poça; Rio; Cachoeira; Museu; Planetário; Estacionamento; Bituca de cigarro; Drone; Câmera; Turista; Escoteiro; Personal trainer; Barra; Paraquedista; Cocô de cachorro; Cocô de pombo; Pedestre; Ar puro
mx_quente
+r Chuveiro; Óleo; Vapor; Secador; Praia; Rio de Janeiro; Manaus; Nordeste; África; Dubai; Bangu; Carro fechado; Banco de carro; Cobertor; Edredom; Casaco; Leite quente; Pizza; Pão; Pão de queijo; Pastel; Coxinha; Caldo; Feijoada; Churrasco; Lasanha; Escondidinho; Fondue; Marmita; Chimarrão; Cinzeiro; Cigarro; Isqueiro; Fósforo; Solda; Metal derretido; Centro da Terra; Bomba; Bomba atômica; Explosão; Queimada; Incêndio; Frigideira; Grelha; Chapa; Prancha; Babyliss; Ar quente; Banheira; Ofurô; Bolsa de água quente; Bolsa térmica; Mingau; Milho; Moela; Batata; Purê; Molho; Fornalha; Forno a lenha; Fogão a lenha; Usina; Piche; Churros; Empada; Telhado; Laje; Ônibus lotado; Metrô lotado; Quentão; Corpo; Abraço; Beijo; Capuccino; Água; Banho; Torrada; Ovo frito
+e Arroz; Feijão; Macarrão; Miojo; Estufa; Cera; Depilação; Parafina; Cinzas; Charmander; Tocha; Tocha Humana; Notebook; Carregador; Celular; Computador; Turbina; Foguete; Meteoro; Crematório; Águas termais; Caldas Novas; Meio-dia; Janeiro; Equador; Calçada; Moto; Menopausa; Raiva
mx_gelado
+r Água; Refrigerante; Suco; Água de coco; Mar; Cachoeira; Piscina; Rússia; Everest; Montanha; Caipirinha; Vinho branco; Chope; Drink; Vento; Chuva; Banho; Banho frio; Chão; Piso; Azulejo; Mármore; Ferro; Metal; Pé; Mão; Coração; Estetoscópio; Morto|defunto; Necrotério; Caminhão frigorífico; Espaço; Lua; Madrugada; Serra; Curitiba; Iogurte; Danone; Pudim; Torta; Melancia; Fruta; Salada; Sushi; Leite; Achocolatado; Café gelado; Chá gelado; Mate; Tereré; Gazpacho; Forma de gelo; Bebedouro; Whisky com gelo; Champanhe; Catuaba; Cerveja long neck; Pista de patinação; Avião; Hospital; Banco; Cinema; Escritório; Shopping; Supermercado; Spray; Bala de menta; Vick; Trident; Mamute; Era do Gelo; Sid; Jack Frost; Titanic; Nariz de cachorro; Maionese; Manteiga; Casquinha; Paleta; Sundae; Petit gateau; Cascão; Frio na barriga; Smoothie; Slush; Energético; Limonada
+e Cobra; Sapo; Peixe; Caverna; Lago; Rio; Canadá; Noruega; Suíça; Nova York; Finlândia; Suécia; Coreia; Lapônia; Bariloche; Ushuaia; Patagônia; Andes; Azulejo do banheiro; Vaso sanitário; Maçaneta; Travesseiro; Lençol; Água do mar; Carne; Hambúrguer congelado; Ervilha; Pão de queijo congelado; Marte; Cometa; Vácuo
mx_ingrediente_bolo
+r Milho verde; Clara em neve; Clara; Gema; Leite Ninho; Queijo; Conhaque; Vinho; Suco de laranja; Amendoim; Creme de avelã; Azeite; Tapioca; Cereja; Buttercream; Óleo de coco; Massa pronta; Parmesão; Creme de confeiteiro; Merengue; Suspiro; Pistache; Damasco; Fruta; Frutas vermelhas; Oreo; Bis; Bolacha; Biscoito; Chocolate branco; Chocolate meio amargo
+e Calda; Rapadura; Leite de amêndoas; Leite desnatado; Emulsificante; Mirtilo; Framboesa; Pêssego; Manga; Tangerina; Inhame; Queijo minas; Nata; Cachaça; Refrigerante; Coca-Cola; Guaraná; Granola; Farelo; Whey
mx_piscina_clube
+r Churrasco; Campo de futebol; Banheiro; Xixi; Família; Cerveja; Sorvete; Professor de natação; Macarrão|espaguete
+e Exame médico; Festa; Pagode; Armário; Grama; Folha; Ralo; Aquecedor; Band-aid; Barriga; Bronzeado; Baile; Placa
mx_hotel
+r Banheiro; Lençol; Escada; Porteiro; Tapete; Sofá; Janela; Porta; Turista; Bíblia; Cartão; Garçom; Jacuzzi|hidromassagem; Água
+e Edredom; Quadro; Casal; Lixeira; Fantasma; Criança; Gerente; Segurança; Flor; Tomada; Ovo mexido; Pão; Fruta; Touca de banho; Kit costura; Chaleira
mx_posto
+r Fila; Placa; Dinheiro; Máquina de cartão; Caminhoneiro; Salgadinho; Energético; Ar; Cheiro de gasolina; Boneco do posto|boneco inflável; Luz; Motorista
+e Mecânico; Uniforme; Boné; Galão; Funil; Balde; Assalto; Câmera; Jovens bebendo; Som alto; Restaurante; Ônibus; Cachorro; Recibo
mx_dentista
+r Agulha; Água; Sangue; Barulho; Copo; Jaleco; Óculos; Criança chorando; Dentista; Secretária; Paciente; Televisão; Sofá; Pirulito; Boca; Lixo; Computador; Ar-condicionado
+e Resina; Massinha; Boneco de dente; Quadro; Diploma; Música; Prontuário; Bisturi; Armário; Janela; Guardanapo; Clorexidina; Café; Orçamento; Cheiro
mx_rosa
+r Flor; Vestido; Camisa; Caneta; Lápis; Tinta; Cabelo; Boneca; Iogurte; Sorvete; Milkshake; Danone; Majin Boo; Marca-texto; Bala; Bubbaloo; Suco de goiaba; Boto; Pele; Orelha; Nariz; Mochila; Balão; Bola; Tênis; Bolsa; Quartzo; Ipê; Água-viva; Penélope Charmosa; Lady Gaga; Cérebro; Borracha; Lençol; Parede; Chá revelação; Menina; Calcinha; Sutiã; Maquiagem; Glitter; Unicórnio; Donut; Macaron; Cupcake; Gin; Drink; Estojo; Meninas Malvadas; Caneta Bic; Ursinhos Carinhosos
+e Papel higiênico; Sabonete; Pepto-Bismol; Pérola; Hibisco; Caderno; Celular; Carro; Bicicleta; Peruca; Fita; Mochi; Post-it; Gelatina; Framboesa; T-Mobile; Boneca LOL; Cadillac; Penas; Boá
mx_laranja_cor
+r Basquete; Camisa da Holanda; Gol; Uniforme de gari; Gari; Uniforme de preso; Boia; Colete salva-vidas; Cabelo; Caneta; Lápis; Marca-texto; Tinta; Tigrão; Charizard; Kenny; Fred Flintstone; Suco de cenoura; Bolo de cenoura; Gato; Borboleta; Mico-leão-dourado; Vitamina C; Post-it; Inter; Hot Wheels; Tic Tac; Molho; Curry; Pimenta; Pimentão; Placa de obra; Vaso de barro; Hermes; Camisa
+e Esmalte; Vestido; Bola; Balão; Uno; Lego; Bala; Gelatina; Picolé; Sorvete; Capacete; Peixinho dourado; Estrela-do-mar; Lírio; Tocha Humana; Coisa; Simba; Hobbes; Mochila; Tênis; Sopa de abóbora; Purê de abóbora; Banco Inter; SoundCloud; Shopee; Fita; Tesoura Fiskars; Ponte Golden Gate
mx_roxo
+r Coringa; Batata-doce; Flor; Esmalte; Batom; Cabelo; Caneta; Tinta; Lápis; Vestido; Camisa; Vivo; Tinky Winky|teletubbie; Randall; Daphne; Estelar; Hawkeye; Gavião Arqueiro; Waluigi; Minion roxo; Malévola; Rapunzel; Isabela; Cheshire; Donatello; Bala; Gelatina; Sorvete; Chiclete; Pirulito; Marca-texto; Sombra; Batata roxa; Cenoura roxa; Couve-flor roxa; Manjericão roxo; Pitaya; Maracujá; Poção; Halloween; Bruxa; Neon; Luz negra; Roku; FedEx; Whiskas; Wonka
+e Viola; Crocus; Alfazema; Estrela-do-mar; Peixe; Borboleta; Balão; Bola; Unha; Dedo preso; Boca com frio; Varizes; Mochila; Almofada; Lençol; Uno; Massinha; Lego; Gelo; Raio; Gim; Suco; Mousse de uva; Geleia; Azeitona; Hibisco; Quartzo; Manto; Dino; Fanta Uva; Shampoo matizador; Matizador
mx_marrom
+r Cachorro; Sapato; Bolsa; Carne; Bolo de chocolate; Nescau; Toddy; Casca; Olho; Cabelo; Pele; Raiz; Caixa; Lápis; Caneta; Móvel; Alce; Leão; Morcego; Sapo; Cupim; Besouro; Aranha; Rato; Mula; Canguru; Galinha; Águia; Groot; Diglett; Eevee; Goomba; Donkey Kong; Ted; Woody; Tico e Teco; Pé de moleque; Quibe; Mocha; M&M; Bis; KitKat; Bandeja; Charuto; Cigarro; Garrafa de cerveja; Cerveja; Rio; Caixão; Tamanco; Escoteiro; Vaso; Telha; Chapéu de palha; Uniforme; Sofá; Cortina; Tapete; Casaco; Calça
+e Terno; Botão; Bíblia; Baú; Caixote; Cachimbo; Piano; Xícara; Sela; Luva de beisebol; Gengibre; Linhaça; Granola; Aveia; Sucrilhos; Alcatra; Carne moída; Acarajé; Churros; Pinhão; Cachorro caramelo; Dachshund; Poodle; Marrom-glacê; Verruga; Machucado; Casquinha; Bigode; Pelo; Barba; Marte; Bambu
mx_cheiro_bom
+r Creme; Comida; Comida da vó; Cebola; Cebola fritando; Cabelo; Cabelo lavado; Casa limpa; Cama; Uva; Gasolina; Esmalte; Tinta; Cola; Natureza; Mato; Floresta; Campo; Praia; Melissa; Boneca Moranguinho; Frango assado; Orégano; Molho de tomate; Hambúrguer; Batata frita; Coxinha; Bala; Chiclete; Protetor solar; Óleo de bebê; Loção; Camomila; Caderno novo; Dinheiro; Sapato novo; Mãe; Namorado; Pessoa amada; Fralda limpa; Desinfetante; Mel; Leite; Cachorro limpo; Damasco; Tangerina; Citronela
+e Orquídea; Fogão a lenha; Fumaça; Caldo; Carne; Linguiça; Lasanha; Queijo; Torta; Waffle; Donut; Pamonha; Milho; Milho verde; Amêndoa; Nozes; Cacau; Cupuaçu; Melancia; Banho; Sais de banho; Padaria; Cafeteria; Livraria; Brinquedo novo; Bola nova; Piscina; Cloro; Fósforo; Protetor labial; Sabão
mx_cheiro_ruim
+r Rato; Animal morto; Cachorro; Privada; Arroto; Fruta podre; Queijo gorgonzola; Cebola; Brócolis; Pano molhado; Lama; Rio Pinheiros; Curral; Vaca; Água parada; Vinagre; Maria-fedida; Jaca; Buchada; Tripa; Camarão; Sapato; Tênis; Tênis molhado; Chuteira; Metrô; Cinzeiro; Bebida; Cachaça; Fritura; Cabelo sujo; Gás; Hospital; Naftalina; Esmalte; Matadouro; Dente podre; Cárie; Pus; Chorume; Boca; Umbigo; Pombo; Morcego; Cocô de gato; Aquário sujo; Toalha molhada; Banheiro químico; Banheiro público; Chimarrão velho; Vela apagada; Progressiva
+e Cavalo; Bode; Cabra; Rabanete; Couve-flor; Solvente; Curtume; Kimchi; Natto; Chucrute; Camembert; Meleca; Capacete; Luva de goleiro; Sofá velho; Casa fechada; Carpete molhado; Colchão mijado; Fungo; Água de salsicha; Marmita azeda; Feijão azedo; Lixeira; Morto; Zumbi; Capivara; Lobo-guará; Flor-cadáver
mx_macio
+r Cama; Pele; Bochecha de bebê; Pijama; Lençol; Cashmere; Urso; Mochi; Sorvete; Poltrona; Rede; Barriga; Mão; Lábio; Orelha; Orelha de cachorro; Pelo; Patinha; Patinha de gato; Ursinho; Luva; Gorro; Casaco; Casaco de pele; Suéter; Camiseta; Camurça; Cotonete; Nhoque; Pão de queijo; Donut; Carne; Filé mignon; Picanha; Queijo; Tofu; Bola de pelo; Bola de algodão; Folha; Totoro; Baymax; Raposa; Esquilo; Lontra; Foca; Golfinho; Pônei; Cavalo; Pato; Patinho; Coruja; Pinguim; Poodle; Lulu da Pomerânia; Samoieda; Abraço
+e Cílios; Peruca; Tatame; Colchonete; Cadeira; Banco de carro; Encosto; Naninha; Chinelo; Crocs; Futon; Bean bag; Flanela; Chiclete; Bala fini; Jujuba; Rocambole; Rabanada; Tapioca; Salmão; Sashimi; Batata cozida; Feijão; Manga; Caqui; Morango; Framboesa; Cogumelo; Massagem; Hidratante; Creme; Pincel; Isopor; Plástico bolha; Cachorrinho; Barriga de grávida
mx_pontudo
+r Parafuso; Injeção; Dardo; Nariz; Nariz de bruxa; Orelha de elfo; Orelha; Orelha de gato; Triângulo; Torre Eiffel; Telhado; Igreja; Quina|quina da mesa; Quina de mesa; Lego; Lata aberta; Tampa de lata; Abridor de lata; Cutelo; Enxada; Pá; Dente de vampiro; Crocodilo; Lança de portão; Katana; Kunai; Shuriken; Estrela ninja; Cabide; Formão; Talhadeira; Gelo; Estalagmite; Pedra; Iceberg; Osso; Baioneta; Bumerangue; Aliança com pedra|anel; Brinco; Piercing; Clipe; Ralador; Garra de tigre; Garras do Wolverine; Wolverine; Cabelo do Goku; Cabelo; Moicano; Cotovelo; Queixo; Bala; Foguete; Avião; Avião de papel; Cenoura; Pimenta; Coxinha; Trava de chuteira; Pinheiro; Árvore de Natal; Guarda-chuva; Vareta; Antena; Mesa
+e Escarpim; Agulha de crochê; Agulha de tricô; Furador; Hashi; Grafite; Diamante; Cristal; Ouriço-do-mar; Baiacu; Arraia; Águia; Gavião; Pica-pau; Sorvete de casquinha; Casquinha; Gancho; Machadinha; Tesoura de poda; Rastelo; Ancinho; Vela de barco; Prancha; Bandeirinha; Freddy Krueger; Edward Mãos de Tesoura; Pinhead; Cerâmica quebrada; Prato quebrado; Vulcão; Caneta-tinteiro
mx_shopping
+r Roupa; Sapato; Criança; Brinquedo; Playground; Restaurante; Fila; Dinheiro; Lotérica; Pet shop; Cachorro; Casal; Família; Porta giratória; Porta automática; Chafariz; Luz; Música; Placa; Cadeira; Mesa; Bandeja; Lixeira; Faxineira; Guichê; Cancela; Parque; Carrossel; Trenzinho; Piscina de bolinha; Decoração; Exposição; Show; Evento; Extintor; Câmera; Balcão de informação; Vaga; Vaga de idoso; Shopping lotado; Telão; Propaganda; Hambúrguer; Comida; Sofá; Etiqueta; Preço
+e Costureira; Dentista; Clínica; Laboratório; Escola de inglês; Cabine de foto; Realidade virtual; Tapete; Espelho; Escada; Saída de emergência; Carrinho de bebê; Triciclo elétrico; Bichinho motorizado; Igreja; Hotel; Idoso caminhando; Paquera; Assalto; Celular; Joia; Relógio; Óculos; Tênis; Presente; Guarda-volumes; Bicicletário; Terraço; Aquário
mx_restaurante
+r Comida; Fila; Prato do dia; Massa; Carne; Salada; Arroz; Feijão; Batata frita; Peixe; Churrasco; Geladeira; Uniforme; Luz; Lustre; Janela; Porta; Quadro; Wi-Fi; QR Code; Máquina de cartão; Dinheiro; Dez por cento; Criança; Casal; Família; Aniversário; Encontro; Jantar; Almoço; Canudo; Balde de gelo; Bilhete; Lixo; Barata; Mosca; Cabelo na comida; Reclamação; Gerente; Embalagem; Espaço kids; Crítico; Vallet
+e Cheiro de comida; Fumaça; Exaustor; Extintor; Espelho; Planta; Tapete; Adega; Jogo americano; Toalha; Pratos sujos; Fome; Conversa; Rato; Parmesão; Risoto; Lasanha; Petit gateau; Pudim; Aquário; Mesa reservada; Forno a lenha
mx_fazenda_coisa
+r Casa; Fruta; Terra; Carro de boi; Berrante; Roda d'água; Cocô de vaca; Pedra; Cachoeira; Cavalaria; Rancho; Mata; Flor; Girassol; Manga; Goiaba; Jabuticaba; Banana; Algodão; Pamonha; Bolo de fubá; Doce de leite; Moda de viola; Violão; Noite estrelada; Ar puro; Piscina; Churrasqueira; Pescaria; Vara de pesca; Arame; Porteiro; Gado|rebanho; Leilão; Tirador de leite; Veterinário; Drone; Irrigação; Agrotóxico; Agricultor; Família; Capela; Campo de futebol; Sossego; Telha; Tijolo; Sombra; Sol; Espingarda; Canivete; Corda; Saco; Chicote; Espora; Motosserra
+e Balança; Embarcadouro; Carrapato; Mosquito; Janela; Fumaça; Chaminé; Panela de ferro; Tacho; Antena; Placa solar; Quadriciclo; Moto; Bicicleta; Placa; Trilha; Nascente; Estufa; Bezerreiro; Sinal ruim; Placa de vende-se ovos
mx_oficina
+r Moto; Pano sujo; Sucata; Cliente; Ventilador; Barulho; Cheiro de gasolina; Gasolina; Roda; Tinta; Maçarico; Carro batido; Caminhão; Balde; Água; Óculos de proteção; Nota fiscal; Dinheiro; Preço; Extintor; Fio; Fusível; Aditivo; Alternador; Suspensão; Câmbio; Carburador; Revisão; Desempeno; Lataria; Banco; Cadeira; Sofá velho; Televisão; Bicicleta; Fumaça
+e Banheiro sujo; Pôster; Placa; Telefone; Lâmpada; Portão; Buraco; Carrinho; Esteira; Vazamento; Bucha; Rolamento; Engrenagem; Pistão; Junta; Biela; Virabrequim; Mola; Lavadora; Sabão; Sabão em pó; Aprendiz; Espera; Garrafa de café; Seguro; Prancheta; Som automotivo; Catraca; Marreta
mx_reveillon
+r Família; Amigos; Arroz; Flor; Calcinha amarela; Calcinha nova; Calcinha vermelha; Cueca; Dinheiro; Refrigerante; Bebedeira; Rojão; Globo; Roberto Carlos; Faustão; Mega da Virada; São Silvestre; Barco; Cruzeiro; Piscina; Churrasco; Oração; Missa; Choro; Paz; Adeus Ano Velho; Mensagem no WhatsApp; Mala; Volta na quadra com mala; Subir na cadeira; Nota de dinheiro no sapato; Maionese; Rabanada; Lombo; Porco; Nozes; Chuva; Calor; Vestido branco; Lantejoula; Lixo na praia; Multidão; Tupperware|marmita do dia seguinte; 31 de dezembro; DJ; Tio bêbado; Avó; Criança dormindo
+e Drone; Laser; Camarote; Farol; Balsa; Barraca; Areia; Mar; Perfume; Sal grosso; Banho; Vergonha; Ex; Mensagem pro ex; Bala; Milho; Queijo; Camarão; Tender; Gelo; Cooler; Karaokê; Baralho; Bingo; Lua; Estrela; Emprego novo; Dieta
mx_onibus
+r Roda; Volante; Barra; Botão; Vendedor de bala; Gente em pé; Aperto; Dinheiro; Criança; Bebê; Escada rolante; Ladrão; Assalto; Barulho; Solavanco; Gente dormindo; Sono; Briga; Fofoca; Lixo; Barata; Espelho; Farol; Pneu; Motor; Buzina; Luz; Rampa; Grávida; Estudante; Trabalhador; Uniforme; Marmita; Guarda-chuva; Sacola; Gente sem desodorante; Turista; Pastor; Pregação; Músico; Poeta; Cego; Voz da estação; Vão entre o trem e a plataforma|vão; Linha amarela; Maquinista; Condutor; Túnel; Porta fechando; Desembarque
+e Teto; Chão; Mala; Relógio; Rádio; Velocímetro; Retrovisor; Para-brisa; Goteira; Mosquito; Cachorro; Fiscal; Gari; Passe livre; Jornal; Refletor; Terço no retrovisor; Santinho; Conversa; Amor platônico|crush; Recarga; Máquina de bilhete; Ventilação
mx_tela
+r Videogame; Relógio; Projetor; Carro; Avião; Geladeira; Painel; Janela; Portão; IPhone; Alexa; Termômetro; Balança; Telefone; Outdoor; Radar; Submarino; Multimídia do carro; DVD portátil; MP3; MP4; IPod; Airfryer; Moto; Estádio; Shopping; Aeroporto; Banco; Metrô; Ônibus
+e Raquete de mosquito; Porta; Tesla; Bicicleta elétrica; Patinete; Oxímetro; Aparelho de pressão; Sonar; Teleprompter; Self-checkout; Jukebox; Pinball
mx_botao
+r Videogame; Avião; Blusa; Short; Saia; Jaleco; Terno; Interruptor; Bebedouro; Geladeira; Secador; Chapinha; Fone; Impressora; Portão; Urna; Bomba; Nave espacial; Foguete; Guitarra; Trompete; Futebol de botão; Boneco de neve; Mixer; Tablet; Monitor; Máquina de cartão; Suéter; Fronha; Sofá; Bolsa; Carteira; Chuveiro; Barriga|umbigo; Boneca; Coraline; YouTube; Site; Aplicativo; Robô; Escada rolante; Trem; Metrô; Moto; Buzina; Porta; Vidro do carro; Banco do carro; Ursinho
+e Urso de pelúcia; Inalador; Esteira; Bateria; Teclado musical; Projetor; DVD; Modem; Drone; Sutiã; Cueca; Gravador; Cabine de foto; Máquina de escrever; Forno; Alexa; Capa de almofada; Sapato; Body de bebê|bodies; Lousa mágica; Elevador de carga; Cadeira elétrica; Pulseira
mx_dentes_obj
+r Tubarão de brinquedo; Catraca; Coroa da bicicleta; Roda dentada; Prendedor de cabelo; Presilha; Piranha de cabelo; Garfo de churrasco; Máquina de cortar cabelo; Grampo; Arcada; Abóbora de Halloween; Caveira; Esqueleto; Máscara; Tesoura; Correia; Régua; Planta carnívora; Pegador
+e Pegador de macarrão; Extrator de grampo; Pinhão; Moto; Bicicleta; Tiara; Desembaraçador; Escarificador; Cadeado; Morsa; Forcado; Jacaré de brinquedo; Aparelho dental
mx_derrete
+r Maquiagem; Trufa; Barra de chocolate; Catupiry; Sabonete; Chup-chup|geladinho|sacolé|dindim; Açaí; Frozen; Comprimido; Pastilha; Sal; Era do Gelo; Lego; Copo de plástico; Sacola; Garrafa PET; Doce de leite; Leite condensado; Paçoca; Suspiro; Creme; Pomada; Supositório; Cubo de gelo; Iglu; Gelo seco; Casquinha; Nutella; Pasta; Alma; Pessoa no calor; Cérebro; Relógio do Dalí; Pudim; Mousse; Hambúrguer; Pizza; Torta; Torta gelada; Boneco de cera
+e Zinco; Níquel; Vaselina; Cream cheese; Sundae; Mercúrio; Panela; Silicone; Esmalte; Creme de leite; Sombra; Base; Rímel; Slime; Celular; Fio; Cabo de panela; Isqueiro; Tupperware; Chinelo; Boneca; Barbie
mx_gira
+r Vinil; Hand spinner|fidget spinner; Cadeira; Betoneira; Frango assado; Buraco negro; Cabeça; Exorcista; Taz; Demônio-da-tasmânia; Sonic; Skatista; Capoeira; Moto; Carro; Trem; Gira-gira; Xícara maluca|xícara; Montanha-russa; Garrafa; Chuveiro giratório|registro; Moeda; Dado; Bumerangue; Frisbee; Serra; Cortador de grama; Aspirador robô; Mixer; Espremedor; Sirene; Giroflex; Globo de luz; Globo espelhado; Farol; Rolo de papel higiênico; Rolo de pintura; Cubo mágico; Compasso; Catavento eólico|aerogerador; Drone; Avião; Barco; Elétron; Cachorro atrás do rabo; Bêbado; Tontura; Dança; Valsa; Saia
+e Boliche; Bola de basquete; Bola de futebol americano; Guarda-chuva; Baiana; Tamborim; Pandeiro; Baqueta; Rosca; Fechadura; Cofre; Válvula; Hidrômetro; Caixinha de música; Boneca de caixinha de música; Porta-retrato; Expositor; Arara; Restaurante giratório; Palco giratório; Tambor; Revólver; Tambor do revólver; Bala; Tanque; Radar; Saturno; Meteoro; Asteroide; Banco de bar; Hamster na roda; Triturador; Processador; Joystick; Rolamento; Polia; Rolinho de primavera; Slam; Pista de dança
mx_abre_fecha
+r Panela; Fogão; Carro; Carta; Caneta; Prendedor de roupa; Sanfona; Acordeão; Bagageiro; Cancela; Mercado; Bar; Igreja; Museu; Perna; Braço; Botão; Camisa; Calça; Jaqueta; Vestido; Sutiã; Cinto; Fivela; Colar; Brinco; Pulseira; Algema; Relógio de bolso; Óculos; Batom; Perfume; Shampoo; Pasta de dente; Lixeira; Freezer; Air fryer; Sanduicheira; Grampeador; Celular; Pasta; Fichário; Arquivo; Aplicativo; Site; Programa; Conta; Processo; Caixão; Túmulo; Gaiola; Jaula; Cercado; Porteira; Escotilha; Trem; Metrô; Ônibus; Portão eletrônico; Biombo; Mapa; Cardápio; Jornal; Revista; Ziploc; Marmita; Lancheira; Semáforo; Inscrição; Matrícula; Bolsa de valores; Vidro; Diário; Nariz; Ouvido; Machucado; Ferida
+e Aspas; Parênteses; Chaves; Colchete; Ralo; Bueiro; Compasso; Garrafa térmica; Azeite; Refrigerante; Isqueiro; Fósforo; Cílio; Portal; Buraco; Sinal; Rua; Ano; Mês; Ciclo; Jogo; Placar; Contrato; Empresa; Trouxa; Fralda; Velcro; Sapato; Bota; Casulo; Alçapão; Bíblia; Álbum; Lábio; Bexiga; Tartaruga; Tatu-bola; Farmácia; Correio; Cartório; Padaria
mx_floresta
+r Passarinho; Pássaro; Mato; Coelho; Bicho-preguiça; Tatu; Porco-espinho; Tartaruga; Escorpião; Abelha; Centopeia; Tribo; Oca; Queimada; Madeira; Lenha; Açaí; Escuridão; Barulho; Igarapé; Nascente; Colmeia; Pegada; Pena; Osso; Espinho; Liquen; Iara; Lobisomem; Os três porquinhos; Shrek; Slender Man; Turista; Guia; Escoteiro; Desmatamento; Motosserra; Garimpo; Ibama; Oxigênio; Ar puro; Natureza; Sol; Lua; Perigo; Medo; Areia movediça; Planta carnívora; Planta venenosa; Planta medicinal; Erva; Morango silvestre; Amora; Bolota|noz
+e Copa; Mico-leão-dourado; Puma; Jiboia; Sucuri; Jararaca; Cascavel; Corvo; Faisão; Alce; Lince; Castor; Lontra; Peixe; Piranha; Mosca; Carrapato; Sanguessuga; Libélula; Lagarta; Bicho-pau; Mogno; Jatobá; Sequoia; Húmus; Folha seca; Corda; Armadilha; Madeireiro; Placa; Caverna; Montanha; Ponte; Eco; Cadáver; Avião caído
mx_caverna
+r Desenho; Diamante; Fogo; Teia de aranha; Monstro; Turista; Guia; Musgo; Goteira; Medo; Perigo; Morto; Múmia; Tigre; Inseto; Fungo; Cogumelo; Bactéria; Ar; Terra; Poeira; Minerador; Minecraft; Creeper; Zumbi; Baú; Mapa; Lâmpada mágica; Jesus; Fantasma; Bruxa; Ermitão; Fonte; Arqueólogo; Vela; Anel; Flintstones; Mamute; Raposa; Sapo; Lagarto; Vaga-lume; Estreitamento; Escada; Passarela; Luz
+e Esmeralda; Rubi; Pegada; Ninho; Raiz; Coruja; Andorinha; Texugo; Homem; Pássaro; Ovo de dragão; Goblin; Minotauro; Portal; Espada; Câmera; Bota; Trilha; Mosquito; Formiga; Lava; Oxigênio; Rapel; Cadáver; Panela de barro; Altar; Vento; Infiltração; Trogloditas; Lobisomem
mx_condominio
+r Morador; Jardineiro; Reunião; Criança; Porta; Tapete; Alarme; Salão de jogos; Mercadinho; Depósito; Visitante; Entregador; Guarita; Ronda; Aviso; Taxa|taxa de condomínio; Aluguel; Inadimplente; Fofoca; Briga; Festa; Gato; Vaso de planta; Banco; Luz; Sensor de presença; Escuro; Lixo; Barata; Rato; Dedetização; Encanamento; Gás; Água; Porão; Subsolo; Capela; Campo de futebol
+e Heliponto; Horta; Fonte; Estátua; Rampa; Espelho; Sofá; Quadro; Relógio; Telefone; Botão; Bloco; Torre; Número; Roupa no varal; Carrinho de compras; Uniforme; Advogado; Eleição de síndico; Mesa de sinuca; Pebolim; Pingue-pongue; Boia; Fumante; Pombo; Gente chata
mx_bombeiro_policia
+r Caminhão; Coldre; Bala; Bombeiro; Machadinha; Carro; Colete refletivo; Relógio; Cinto; Fuzil; Metralhadora; Rosquinha|donut; Café; Identidade; Chave; Suspeito; Preso; Pá; Tesoura; Paraquedas; Jet ski; Bandeira; Medalha; Patente; Músculo; Calendário; Fumaça; Poste de descer|cano de descer; Binóculo; Touca ninja; Caveirão; Celular; Computador; GPS; Walkie-talkie; Bomba de efeito moral; Luz vermelha e azul|giroflex
+e Joelheira; Cotoveleira; Cadeado; Gravata; Carteira; Seringa; Gaze; Cobertor; Balde; Ventilador; Detector de metal; Bolsa; Crachá; Lona; Rede de resgate; Rapel; Cinto de utilidades; Bicicleta; Farol; Cápsula; Carregador; Mira; Moto de trilha; Lancha; Soro; Colar cervical
mx_petshop
+r Passarinho; Areia de gato|areia; Pote; Tesoura; Máquina de tosa; Pente; Toalha; Injeção; Mesa; Colar elisabetano|cone da vergonha; Pelo; Barulho; Papagaio; Porquinho-da-índia; Bichinho; Fralda; Sabonete; Biscoito; Semente; Água; Recepcionista; Cliente; Sala de espera; Curativo; Estetoscópio; Jaleco; Luva; Xixi; Cocô; Laser; Rodinha de hamster; Algas; Pedrinha; Bomba de aquário; Gravata; Fantasia; Óculos de cachorro; Rato; Iguana; Cobra; Galinha; Pintinho; Medo; Choro; Tosse; Gaiola de passarinho; Roupa cirúrgica; Anestesia; Pasta de dente de cachorro; Escova de dente; Lenço umedecido; Desinfetante; Cama; Caixa; Preço; Hotel; Carro; Ovo; Milho
+e Computador; Cadeira; Televisão; Revista; Cartaz; Poodle; Shih tzu; Vira-lata; Ouriço; Furão; Chinchila; Arara; Canário; Pena; Ninho; Aquecedor; Suplemento; Leite para filhote; Mamadeira; Apito; Rédea; Sela; Isca; Vara de pesca; Spray educador; Escada pet; Bolsa; Toca; Cerca; Portãozinho
mx_trem
+r Porta; Escada; Motor; Buzina; Segurança; Vendedor; Vendedor ambulante; Bala; Placa; Lixeira; Elevador; Fila; Gente; Criança; Idoso; Assento preferencial; Barra; Corrimão; Alto-falante; Aviso; Painel; Câmera; Ar-condicionado; Aperto; Empurra-empurra; Suor; Pressa; Músico; Pedinte; Camelô; Freio de emergência; Extintor; Volante; Botão; Fio; Eletricidade; Faixa amarela; Vão; Harry Potter; Plataforma nove e três quartos; Turista; Restaurante; Cama; Carga; Descarrilamento; Cruzamento; Mochila; Fone; Celular; Livro; Jornal; Despedida; Choro; Wi-Fi; Tomada; Propaganda; Cartaz; Recarga; Máquina de bilhete; Caixa eletrônico; Loja; Piso tátil; Rampa; Cadeirante; Bicicleta; Cachorro; Ladrão; Vaca; Barulho; Uniforme; Boné; Chapéu; Relógio de bolso
+e Cortina; Mesa; Garçom; Assassinato; Cobertor; Travesseiro; Poste; Semáforo; Ferrugem; Pichação; Grafite; Rato; Farmácia; Pão de queijo; Coxinha; Salgado; Sala de espera; Assalto; Saída; Teto; Lenha; Pá; Alavanca; Ouro Preto; Trole
mx_da_medo
+r Arma; Mar fundo; Fundo do mar; Onda; Acidente; Ficar sozinho; Pobreza; Matemática; Mãe brava; Chinelo da mãe; Pai bravo; Boleto; Bomba; Tsunami; Furacão; Tornado; Vulcão; Onça; Crocodilo; Barata voadora; Inseto; Bicho; Polícia; Cadeia; Prisão; Amor; Casamento; Gravidez; Traição; Perder alguém; Perder os pais; Mudança; Fracasso; Julgamento; Silêncio; Porão; Roda-gigante; Ponte; Teleférico; Moto; Velocidade; Queda; Cair; A Freira; Beco escuro; Rua escura; Rua deserta; Inferno; Covid; Vírus; Cirurgia; Anestesia; Vacina; Parto; Vômito; Germes; Infarto; Golpe; Sequestro; Bala perdida; Tubarão branco; Piranha; Sucuri; Político; Crise; Professor; Reprovar; Diretor; Ligação desconhecida; Mensagem precisamos conversar|precisamos conversar; Tiro
+e Buraco; Abismo; Paralisia do sono; Sono profundo; Apagão; Corredor de hospital; Necrotério; Caixão; Velório; Enterro; Cobrador; Extrato bancário; Exame; Resultado de exame; Ser enterrado vivo; Deserto; Neblina; Espaço; Buraco negro; Meteoro; Robô; Manequim; Boneco de ventríloquo; Máscara; Michael Myers; Pânico; Invocação do Mal; Serra elétrica; Faca; Turbulência; Metrô lotado; Galo; Touro; Boi; Cavalo; Gorila; Hipopótamo; Arraia; Lacraia; Cupim; Formiga; Compromisso; Ex; Ghosting; Vergonha; Ditadura
mx_manha
+r Mexer no celular; Reclamar; Dormir mais cinco minutos; Levar o cachorro pra passear; Preparar o lanche; Acordar os filhos; Fazer cocô; Se atrasar; Dar bom dia; Abraçar; Beijar; Olhar no espelho; Levantar; Dormir
+e Ouvir música; Checar e-mail; Alimentar o gato; Passar roupa; Namorar; Calçar o sapato; Comer fruta; Procurar a chave; Tirar remela
mx_no_celular
+r Colocar alarme; Conversar; Paquerar; Vender; Chamar Uber; Mandar e-mail; Postar foto; Fazer lista; Bloquear alguém; Deslizar a tela; Free Fire; Ouvir podcast
+e Trocar capinha; Xingar no Twitter; Marcar consulta; Votar em enquete; Jogar no bicho; Digitar; Falar com a Siri; Reservar hotel
mx_banho
+r Ouvir música; Dançar; Se depilar; Fazer a barba; Escovar os dentes; Ensaboar; Discutir sozinho; Imaginar conversas; Molhar; Se secar; Caixa de som; Celular; Namorar; Relaxar; Demorar; Esfregar as costas; Caneca; Escovinha; Vela
+e Cortar a unha; Lavar a calcinha; Desembaraçar o cabelo; Escorregar; Embaçar o espelho; Lavar o pé; Assoar o nariz; Brinquedo
mx_casa_br
+r Cama; Chuveiro; Garrafa de café; Farofa; Tapete; Cachorro caramelo; Vaso de planta; Quadro da Santa Ceia; Pinguim de geladeira; Rapadura; Bandeira do Brasil; Camisa da seleção; Bola; Máquina de lavar; Portão; Quintal; Cadeira de plástico; Churrasqueira; Espelho; Guarda-roupa; Celular; Controle remoto com fita|controle com durex; Ferro de passar; Air fryer; Lixeira; Pia; Escada; Toalha; Cobertor; Mosquito; Barata; Lagartixa; Relógio de parede; Foto de família; Porta-retrato; Muro; Caixa d'água; Boleto; Raquete de mosquito; Repelente; Dorflex; Caixinha de costura; Lata de biscoito com linha|lata de biscoito com material de costura
+e Bujão de gás|botijão; Capa de botijão; Capa de liquidificador; Escorredor de louça; Escorredor de arroz; Panela amassada; Bombril na antena; Gaveta de tranqueira; Jogo de panela; Colher de pau; Fruta de plástico; Cristaleira; Rack; Computador; Notebook; Videogame; Azulejo; Telha; Goteira; Banquinho; Mesa; Cadeira; Garrafa de água na geladeira; Desinfetante; Água sanitária; Sabão em pó
mx_vo_diz
+r Você está magro; Já comeu?; Dormir no sofá; Vai com Deus; Benza Deus; Dar presente; Abraçar; Mimar os netos; Apertar a bochecha; Cuidar das plantas; Cadê os namoradinhos; Como você cresceu; No meu tempo era diferente; Leva guarda-chuva; Pôr comida no pote; Reclamar das dores; Tomar remédio; Mandar bom dia no WhatsApp; Fazer doce; Meu filho; Menino levado; Bater papo no portão; Varrer a calçada; Desligar a TV na chuva; Cobrir o espelho na chuva; Dar meia de presente; Fazer pamonha; Dar conselho; Trocar o nome dos netos
+e Não anda descalço; Manga com leite faz mal; Sai do sereno; Fecha a geladeira; Dormir cedo; Acordar cedo; Fazer feijão; Fazer arroz; Pintar o cabelo; Chamar todo mundo pra comer; Guardar dinheiro no colchão; Ver missa na TV; Assistir jornal; Cuidar dos netos; Vou chamar sua mãe; Coitado; Valha-me Deus; Nossa Senhora; Deixa a criança; Tá com fome?
mx_faz_praia
+r Jogar bola; Construir castelo de areia; Comer; Beber; Passar protetor solar; Pegar concha; Fazer churrasco; Brincar; Fazer xixi no mar; Relaxar; Descansar; Andar de barco; Andar de caiaque; Andar de banana boat; Tomar caldo; Fazer piquenique; Passear com o cachorro; Fazer oferenda; Comprar canga; Beijar; Dançar; Ioga; Andar de jet ski; Tomar um caldo; Pisar na areia; Tocar violão; Boiar; Jogar lixo no lixo; Se afogar
+e Andar a cavalo; Jogar peteca; Cavar buraco; Casar; Pedir em casamento; Vender picolé; Parapente; Voar de drone; Vigiar as coisas; Ser roubado; Olhar o mar; Fumar; Perder o chinelo; Molhar o pé; Catar siri; Tomar banho de mar; Reclamar da areia
mx_entediado
+r Andar pela casa; Reclamar; Brincar com o cachorro; Tirar foto; Montar quebra-cabeça; Olhar pela janela; Beber; Fumar; Conversar; Tomar banho; Bater o pé; Falar sozinho; Gritar; Chorar; Jogar bola; Tocar violão; Aviãozinho de papel; Trollar alguém
+e Mexer nas gavetas; Trocar os móveis; Pular; Provar roupas; Costurar; Fazer tricô; Regar planta; Jogar baralho; Namorar; Mandar mensagem pro ex; Passar trote; Meditar; Rezar; Fazer pipoca; Batucar na mesa; Assobiar; Cutucar o nariz; Espremer espinha; Rolar o feed; Ver meme; Olhar as nuvens
mx_almoco_domingo
+r Carne; Tio; Mãe; Pai; Criança; Cachorro; Conversa; Piada; Televisão; Faustão; Toalha; Preguiça; Oração; Peixe; Molho; Queijo ralado; Azeitona; Doce; Fruta; Salpicão; Batata; Panqueca; Galinha; Pizza; Sertanejo; Foto; Celular; Namorado novo; Cadeira de plástico; Marmita; Pote; Tupperware; Pergunta chata; Baralho; Dominó
+e Rocambole; Carne de panela; Bife à milanesa; Rabada; Dobradinha; Tutu; Torresmo; Queijo; Pão de alho; Palmito; Milho; Gelo; Copo; Prato; Talher; Panela; Avental; Cheiro de alho; Vizinho; Genro; Nora; Cunhado; Sobrinho; Neto; Missa; Rede; Brigadeiro; Goiabada; Romeu e Julieta
mx_azedo
+r Uva; Bala; Fini; Bala azedinha; Chiclete; Jabuticaba; Mirtilo; Hibisco; Vinho estragado; Tequila com limão; Refrigerante; Suco; Mousse de limão; Mousse de maracujá; Torta de limão; Pomelo; Laranja azeda; Jamelão; Limão siciliano; Queijo; Cream cheese; Requeijão; Gelatina de limão; Sorvete de limão; Picolé de limão; Pastilha; Salada; Molho; Cebola; Café; Goiaba verde; Romã; Coca-Cola; Cerveja; Chá
+e Vômito; Feijão estragado; Leite; Sal de fruta; Suco de uva; Conserva; Sumagre; Lichia; Pêssego; Nectarina; Damasco; Physalis; Camu-camu; Araçá; Cambuci; Butiá; Maçã; Noni; Energético; Warheads; Skittles; Trident; Mentos; Balsâmico
mx_amargo
+r Limão; Chá; Fígado; Guariroba; Bebida; Cachaça; Whisky; Vodka; Vinho; Vinho seco; Mostarda; Espinafre; Vingança; Traição; Pessoa; Amor não correspondido; Tristeza; Verdade; Decepção; Solidão; Esmalte; Perfume; Cigarro; Tabaco; Casca de árvore; Folha; Tereré; Semente; Semente de laranja; Bagaço da laranja; Parte branca da laranja; Veneno; Jurubeba; Nabo; Repolho; Própolis; Aspirina; Comprimido; Vitamina
+e Nim; Noni; Amêndoa; Queimado; Alho queimado; Açúcar queimado; Chapéu-de-couro; Quássia; Gim; Gim-tônica; Negroni; Alface; Aspargo; Cera de ouvido; Boletim; Fim de relacionamento; Demissão
mx_crocante
+r Pão; Coxinha; KFC; Bife à milanesa; Peixe frito; Camarão empanado; Cebola frita; Anéis de cebola; Acarajé; Quibe; Club Social; Paçoca; Rabanada; Tapioca; Pizza; Borda da pizza; Folhado; Donut; Panko; Barra de cereal; Chocolate; Chocolate crocante; Ferrero Rocher; Algas; Nori; Pimentão; Pão de alho; Pão na chapa; Misto-quente; Calabresa; Linguiça; Formiga; Grilo; Barata; Gafanhoto; Ração
+e Milho de pipoca; Grão-de-bico torrado; Semente de abóbora; Gergelim; Linhaça; Hot roll; Rolinho primavera; Guioza; Harumaki; Lula frita; Lula à dorê; Batata palha; Batata rústica; Batata assada; Chips de banana; Queijo frito; Bolinho de chuva; Beiju; Crocante de amendoim; Rapadura; Pirulito; Bala; Couve frita; Couve crispy
mx_picante
+r Nachos; Comida mexicana; Comida indiana; Comida baiana; Comida coreana; Comida tailandesa; Doritos; Bala; Cebola; Páprica; Chorizo; Linguiça; Frango; Frango picante; Miojo; Lámen; Bobó; Caldo; Escondidinho; Biquinho; Pimenta biquinho; Pimentão; Chimichurri; Guacamole; Nuggets; Asinha de frango; Pastel; Coxinha; Pizza; Pizza de calabresa; Amendoim; Salgadinho; Cheetos; Chocolate com pimenta; Geleia de pimenta; Caldinho; Sarapatel; Buchada; Cuscuz; Camarão; Yakisoba; Temaki; Ceviche; Feijoada; Vinagrete; Molho; Azeite de pimenta; Barbecue; Cominho; Cúrcuma; Cachaça; Vodka; Conversa; Fofoca; Beijo; Relacionamento; Filme; Livro; Noite; Trident; Garam masala; Masala; Pad thai; Tteokbokki; Bibimbap
+e Kafta; Shawarma; Samosa; Falafel; Spray de pimenta; Bode; Batata; Batata frita; Hambúrguer; Queijo; Queijo com pimenta; Pepper jack; Patê; Molho inglês; Chutney; Atum picante; Tacacá; Tucupi; Big red; Paqui
mx_pesado
+r Casa; Dinossauro; Peso; Moto; Cama; Areia; Água; Terra; Estrela; Consciência; Clima; Ambiente; Sono; Comida; Feijoada; Buchada; Música; Heavy metal; Rock; Piada; Contêiner; Satélite; Torre; Torre Eiffel; Cristo Redentor; Pirâmide; Iceberg; Árvore; Tronco; Baú; Caixão; Porta; Portão; Vaca; Porco; Criança dormindo; Bebê; Compras; Sacola de compras; Caixa; Livro; Bola de boliche; Bola de demolição; Martelo; Marreta; Panela de ferro; Panela de pressão; Máquina de costura; Computador antigo; Televisão de tubo; Impressora; Cruz; Fardo; Trabalho; Boleto; Betoneira; Poste
+e Hulk; Coisa; Snorlax; Golias; Urânio; Mercúrio; Platina; Diamante; Bronze; Cobre; Titanic; Cruzeiro; Elefante-marinho; Crocodilo; Búfalo; Bisão; Mamute; Tubarão-baleia; Ambulância; Limusine; Helicóptero; Van; Kombi; Empilhadeira; Pneu; Roda; Armadura; Escudo; Canhão; Bala de canhão; Estátua da Liberdade; Mesa de sinuca; Ar-condicionado; Banheira; Vaso sanitário; Pia; Escada; Janela; Saco de lixo; Assunto; Filme; Passado; Coração; Carma; Olhar; Lágrima; Culpa na consciência; Palavrão
mx_transparente
+r Sacola; Lâmpada; Mesa de vidro; Acetona; Esmalte; Papel celofane; Frasco; Microscópio; Relógio; Tela; Guarda-chuva; Régua; Caneta; Bic; Caixa; Slime; Bala; Cortina; Renda; Camisola; Roupa; Meia-calça; Blusa; Vestido; Xixi; Gim; Refrigerante; Água tônica; Vinagre; Perfume; Óleo; Azeite; Shampoo; Sabonete; Detergente; Cola quente; Lago; Rio; Mar; Piscina; Nascente; Asa de mosca; Asa; Sapo de vidro|perereca de vidro; Camarão; Peixe; Copo descartável; Tampa; Farol; Vento; Oxigênio; Gás; Elevador; Pasta; Envelope; Plástico bolha; Cadeira; Sandália; Bolsa; Mochila; Fio de nylon; Linha de pesca; Fio dental; Alça de sutiã|alça de silicone; Aparelho; Curativo; Pessoa sincera; Pessoa; Portal da Transparência
+e Globo de neve; Bola de cristal; Telhado de vidro; Teto solar; Capacete; Viseira; Máscara; Óculos de natação; Boia; Barco; Neblina; Papel manteiga; Lagartixa; Unha; Córnea; Olho; Célula; Lâmina; Ampola; Conta-gotas; Chupeta; Liquidificador; Garrafa de água; Cristal líquido; Topázio; Zircônia; Sal; Açúcar cristal; Granizo; Estalactite de gelo; Iceberg; Tequila; Licor; Rum; Vidraça; Porta; Parede; Caixão da Branca de Neve; Sapato da Cinderela|sapatinho de cristal; Avião da Mulher-Maravilha|jato invisível; Nintendo 64; Game Boy
mx_brilha
+r Anel; Globo de luz; Televisão; Dente limpo; Cabelo; Cabelo hidratado; Unha; Batom; Sombra; Maquiagem; Vestido; Vestido de paetê; Panela areada|panela limpa; Alumínio; Metal; Aço; Brinco; Colar; Pulseira; Relógio; Aliança; Rubi; Esmeralda; Safira; Mar; Carro novo; Carro lavado; Piso; Piso encerado; Chão limpo; Planeta; Galáxia; Constelação; Céu; Lava; Brasa; Peixe-lanterna; Plâncton; Escama; CD; Disco; Estrela de cinema; Artista; Famoso; Tinker Bell; Goku; Patrick; Smeagol; Precioso; Ovo de Fabergé; Fita; Laço; Bola de Natal; Estrela da árvore; Bijuteria; Roupa de ginástica; Fantasia; Suor; Testa; Nariz de rena|rodolfo; Placa de trânsito; Colete refletivo; Laser; Abajur; Bastão de luz; Tinta neon
+e Cadarço de LED; Tênis de luzinha; Estrela de teto; Bronze; Latão; Cobre; Pirita; Quartzo; Zircônia; Mercúrio; Faca; Violino; Trompete; Saxofone; Piano; Guitarra; Bola de discoteca; Vitrine; Joalheria; Cidade à noite; Las Vegas; Torre Eiffel; Cachoeira; Piscina; Coruja; Lagartixa; Ideia; Inteligência; Aluno; Futuro; Talento; Jogador; Neymar; Rihanna; Alma; Radioatividade; Césio; Kryptonita; Urânio
mx_grudento
+r Bala; Açúcar; Pele suada; Creme; Queijo; Arroz; Arroz papa; Macarrão; Goma de mascar; Jaca; Visgo; Tinta; Tinta fresca; Esmalte; Laquê; Chocolate; Chocolate derretido; Coca-Cola derramada; Cerveja derramada; Chão de festa; Chão de balada; Chão; Barro; Lama; Argila; Fita isolante; Bastão de cola; Ratoeira de cola|cola de rato; Papel pega-mosca; Namorado; Namorada; Criança; Ex; Pessoa; Pessoa carente; Vendedor; Cachorro; Gato; Música; Funk; Ímã; Polvo; Saliva; Pé de moleque; Paçoca; Manga; Rapadura; Fini; Mochi; Cimento; Ventosa; Selo; Envelope; Papel contact
+e Micropore; Unha postiça; Cílios postiços; Ramela; Alcatrão; Tentáculo; Mosca; Carrapato; Carrapicho; Banheiro; Gelatina; Banana; Mandioca; Purê; Pão de queijo cru; Cream cheese; Chup-chup; Raspadinha; Drops; Granola; Barrinha de cereal; Cabelo com gel; Banco de couro no calor; Biquíni molhado; Calor; Clima; Verão; Venom; Ditto; Muk; Lodo; Alga; Ovo; Clara de ovo; Maionese; Fita de presente; Fita veda-rosca; Massa epóxi|durepoxi
mx_estica
+r Calça; Roupa; Queijo; Braço; Perna; Corpo; Gato; Cabelo; Orelha; Barriga; Sr. Fantástico|homem elástico; Pastel; Macarrão; Arco; Mangueira de jardim; Fio; Fio de telefone; Acordeão; Escada; Varal; Lençol; Lençol de elástico; Prendedor de cabelo; Pulseira; Touca; Trampolim; Sofá; Sofá retrátil; Colchão; Cadeira; Mesa; Antena; Pau de selfie; Telescópio; Girafa; Pescoço; Minhoca; Lagarta; Cobra; Sanguessuga; Chup-chup; Bala; Puxa-puxa; Caramelo; Algodão-doce; Doce de leite; Fini; Dhalsim; Gumby; Barbante; Linha; Nylon; Plástico; Papel filme; Fita; Cinto; Suspensório; Alça; Moletom; Suéter; Camiseta; Jeans; Faixa; Mini band; Atadura; Coluna; Costas; Bailarina; Iogue; Assunto; Feriado; Fim de semana; Limusine; Rosto; Cara; Botox; Plástica; Lábio; Cordão umbilical; Tripa; Útero; Estômago; Bochecha; Boca
+e Nariz; Dedo; Papada; Pálpebra; Umbigo; Chapinha|cabelo com chapinha; Tapete; Toalha; Bobina; Corrente; Coleira; Guia retrátil; Vara de pesca; Persiana; Toldo; Cortina; Extensão; Escada de bombeiro; Borrachinha de aparelho; Cinta; Body; Tênis; Sapato; Bota; Cadarço; Capa de sofá; Couro; Goma; Cola; Meleca; Catarro; Mochi; Catupiry; Borda recheada
mx_fragil
+r Televisão; Papel; Palito de dente; Casquinha de sorvete; Batata frita; Pão torrado; Bebê; Recém-nascido; Idoso; Plástico; Pires; Jarra; Computador; Notebook; Tela; Fone; Carregador; Caneca; Tigela; Vitrine; Box; Ampulheta; Termômetro; Lente; Lente de contato; Relógio; Estátua; Teia de aranha; Gelo; Batom; Sombra; Pó compacto; Blush; Maquiagem; Unha postiça; Cabelo; Cabelo descolorido; Corrente; Colar; Brinco; Pérola; Fio; Linha; Palha; Fósforo; Barra de chocolate; Ovo de Páscoa; Bala; Espaguete; Wafer; Cigarro; Relacionamento; Amor; Namoro; Casamento; Autoestima; Saúde; Vida; Democracia; Silêncio; Recorde
+e Rotina; Perfume; Frasco; Bule; Saleiro; Garrafa de vinho; Garrafa térmica; Mesa de vidro; Drone; Controle; HD; Câmera; Violão; Corda de violão; Pipa; Aviãozinho; Maquete; Lego; Miniatura; Colar de miçanga; Copo descartável; Garfo de plástico; Cabide; Prendedor; Régua; Lapiseira; Caneta; Zíper; Salto; Chinelo; Dedo; Nariz; Clavícula; Joelho; Tornozelo; Fêmur; Dentadura; Costela; Pescoço; Tapioca; Coral; Papel molhado; Estalactite; Peça de museu
mx_parede
+r Tinta; Janela; Porta; Rede; Chave; Medalha; Troféu; Cabeça de animal|cabeça de veado; Peixe; Arma; LED; Ventilador; Câmera; Toalheiro; Saboneteira; Papel higiênico; Planta; Vaso; Orquídea; Santo; Imagem; Meia de Natal; Enfeite; Balão; Faixa; Aviso; Cartaz; Pichação; Aranha; Barata; Mosquito; Buraco; Reboco; Tijolo; Gesso; Madeira; Pedra; Lambri; Tapete; Camisa autografada; Vinil; Disco; Instrumento; Prancha; Ferramenta; Post-it; Foto do ex-presidente|foto do presidente; Alvo; Dardo; Termômetro; Medidor|relógio de luz; Grade; Tela; Projetor; Letreiro; Neon; Fita; Durex; Prato; Leque; Máscara; Relógio cuco; Cuco; Folhinha; Barra; Corrimão
+e Bolsa; Casaco; Avental; Panela; Faca; Ímã; Escorredor; Pia; Chuveiro; Torneira; Secador; Escada; Vassoura; Mangueira; Varal; Saco de boxe; Cesta de basquete; Bola; Olho grego; Mandala; Renda; Colar; Joia; Espelho retrovisor; Frase; Letra; Nome do bebê; Régua de altura|medidor de altura; Tabela periódica; Tabuada; Alfabeto; Retrato; Mona Lisa; Santa Ceia; Lembrete; Lista; Cardápio; Preço; Gaiola; Casinha de passarinho; Hidrante; Mangueira de incêndio; Holofote; Antena; Coluna; Rodapé; Cimento
mx_casca
+r Pêssego; Goiaba; Cacau; Trigo; Salame; Salsicha; Tomate; Pimentão; Berinjela; Chuchu; Lesma; Carambola; Ameixa; Graviola; Fruta-do-conde; Cupuaçu; Macadâmia; Amêndoa; Grão-de-bico; Ervilha; Vagem; Cará; Gengibre; Eucalipto; Pau-brasil; Canela; Tartaruga Ninja; Ovo de codorna; Fruta; Squirtle; Guaraná; Pitomba; Jenipapo; Tamarindo; Seriguela; Umbu; Caqui; Figo; Nectarina; Damasco; Palmito; Cajá; Acerola; Quiabo; Abobrinha; Rabanete; Nabo
+e Nautilus; Escorpião; Joaninha; Piolho; Percevejo; Lagostim; Mangostão; Rambutã; Longan; Bacuri; Baru; Pequi; Buriti; Dendê; Aveia; Cevada; Soja; Lentilha; Fava; Sorvete; Chocolate; M&M; Coxinha; Pastel; Linguiça; Mortadela; Brie; Comprimido; Lápis; Fio elétrico; Joelho ralado; Lábio; Physalis; Abiu; Sapoti; Kinkan; Toranja; Moranga; Buganvília; Cortiça
mx_caroco
+r Mamão; Melão; Mexerica; Atemoia; Jamelão; Milho; Feijão; Algodão; Café; Butiá; Dendê; Tomate; Pimentão; Abóbora; Pepino; Caju; Marmelo; Araçá; Carambola; Kiwi; Pitaya; Figo; Quiabo; Berinjela; Jiló; Chuchu; Uva-passa; Bergamota; Macaúba; Jenipapo; Cambucá; Cabeludinha; Biribá
+e Cranberry; Framboesa; Amora; Mirtilo; Groselha; Physalis; Pimenta; Abobrinha; Mamoncillo; Taperebá; Castanhola|amêndoa-da-praia; Purê; Mingau; Molho; Sopa; Pomelo; Toranja; Patauá; Babaçu; Licuri
mx_chifre
+r Marido traído; Besouro; Boi-bumbá; Lúcifer; Satanás; Bode expiatório; Bodinho; Bezerro; Novilho; Rodolfo; Rhyhorn; Nidoking; Stantler; Rapidash; Fera; Darth Maul; Sully; Mike Wazowski; Senhor Tumnus; Bowser; Hades; Balrog; Boi da cara preta; Lagarto; Carneiro da montanha; Lesma; Caramujo; Escaravelho; Power
+e Azazel; Etrigan; Surtur; Hela; Trigon; Kaido; Tohru; Zero Two; Mina; Illidan; Ornn; Alistar; Hecarim; Yamato; Ferdinando; Chapéu viking; Hagar; Saiga; Markhor; Adax; Dik-dik; Topi; Moloch; Vaca louca; Touro Bandido; Áries; Capricórnio
mx_numero
+r Sinuca; Bola de sinuca; Matemática; Conta; Televisão; Canal de TV; Painel; Velocidade; Porta de hotel; Quarto de hotel; Fila; Passagem; Cadeira de cinema; Caderno; Lista; Ranking; Jogo; Data; Aniversário; Vela de aniversário; Idade; Hora; Bolo; Máquina de cartão; Computador; Notebook; Urna; Campanha política; Candidato; Fórmula 1; Carro de corrida; Corredor; Atleta; Medidor; Hidrômetro; Remédio; Aparelho de pressão; Raio-x; Bíblia; Partitura; Gráfico; Banco; Extrato; Contracheque|holerite; Pi; Fração; Equação
+e Ficha; Bicho|jogo do bicho; Chassi; Certidão; Passaporte; Título de eleitor; Carteirinha; Crachá; Pulseira; Tatuagem; Estação; Linha de ônibus; Voo; Trem; Garagem; Interfone; Chave; Armário; Jornal; Revista; Capítulo; Versículo; Salmo; Batalha naval; Dardo; Boliche; Bola de boliche; Golfe; Roda da fortuna; Transferidor; Pneu; Óculos; Anel; Lápis; Tinta de cabelo; Esmalte; Batom; Ovo; Boi; Século; Papa; Rei; Agente 007; Eleven; Teclado numérico; Esteira; Bicicleta ergométrica; Halter; Peso; Geladeira; Rádio
mx_pernas
+r Óculos; Leão; Boi; Porco; Ovelha; Cabra; Burro; Zebra; Ganso; Garça; Pombo; Mosquito; Piolho; Camelo; Tigre; Onça; Lobo; Raposa; Bebê; Homem; Mulher; Criança; Manequim; Barbie; Geladeira; Guarda-roupa; Cômoda; Churrasqueira; Tamborete; Rack; Penteadeira; Bailarina; Modelo; Jogador; Saci; Centauro; Cupim; Bicho-pau; Tarântula; Dinossauro; Tiranossauro; Curupira; Alien; Zumbi; Esqueleto; Frango; Peru; Short; Papagaio; Coruja; Águia; Urubu
+e Tesoura; Alicate; Pinça; Banheira; Taça; Panela; Abajur; Luminária; Ventilador; Quadro branco; Tábua de passar; Microscópio; Perneta; Pirata; Rei; Lagartixa; Iguana; Camaleão; Hamster; Capivara; Tamanduá; Preguiça; Panda; Coala; Hiena; Leopardo; Rinoceronte; Hipopótamo; Cervo; Veado; Alce; Rena; Lhama; Bode; Javali; Castor; Gambá; Guaxinim; Texugo; Lontra; Axolote; Salamandra; Bob Esponja; Mickey; Shrek; Goku; Tatuzinho; Balança; Pia; Fogareiro
mx_ceu
+r Arara; Beija-flor; Coruja; Trovão; Escuridão; Eclipse solar; Lua de sangue; Meteorito; Asteroide; Buraco negro; Jato; Caça; Balão de festa; Bexiga; Deus; Bruxa; Dragão; Mosca; Bando de pássaros; Poluição; Poeira; Cinza; Laser; Holofote; Prédio; Fio de luz; Garça; Falcão; Tucano; Bem-te-vi; Mercúrio; Marca de avião; Esquadrilha da Fumaça; Faixa de propaganda
+e Míssil; Bomba; Folha; Pena; Papel; Sacola; Gafanhoto; Libélula; Besouro; Cegonha; Condor; Pelicano; Pato; Ganso; Cisne; Balão meteorológico; Starlink; Teleférico; Ursa Maior; Escorpião; Sirius; Lua nova; Madrugada; Alvorada; Céu vermelho; Algodão-doce; Desenho de nuvem; Fantasma; Thor; Homem de Ferro; Marca da Caveira; Olho de Sauron; Rainbow Dash; Ícaro; Pégaso
mx_chuva
+r Capa; Bota; Ouvir música; Correr; Se molhar; Netflix; Tirar a roupa do varal; Tirar tudo da tomada; Cozinhar; Casaco; Namorar; Jogar bola; Tênis molhado; Limpador de para-brisa; Farol; Escorregar; Ficar preso no trânsito; Chegar atrasado; Reclamar; Chinelo; Rezar; Medo de trovão; Desligar a TV; Cobrir o espelho; Estudar; Comer; Fondue; Pedir comida; Cantar; Dançar na chuva; Brincar; Lavar o quintal; Pegar resfriado
+e Sacola no pé; Sofá; Chuveiro quente; Vinho; Aquecedor; Pijama; Violão; Desenhar; Arrumar o armário; Fazer bolo; Bolo; Pastel; Bueiro; Goteira; Panela na goteira; Ligar o farol; Remarcar; Cancelar o rolê; Juntar água; Encher balde; Futebol na chuva; Ver a chuva; Cheiro de terra molhada; Poncho; Boné; Chapéu; Guarda-sol; Telhado; Marquise
mx_calor
+r Nadar; Reclamar; Tirar a camisa; Mar; Fruta; Chope; Viajar; Surfar; Jogar bola; Cadeira de praia; Boia; Toalha; Canga; Perfume; Prender o cabelo; Ficar só de cueca; Guerra de bexiga; Pistola de água; Balde de água; Chuveirão; Clube; Parque aquático; Shopping; Ficar na frente da geladeira; Mini ventilador; Papel de leque; Abanar; Garrafinha; Garrafa térmica; Energético; Mate; Chá gelado; Tereré; Iogurte; Gelatina; Mousse; Bronzeador; Top; Cropped
+e Colocar o pé na bacia; Molhar o cabelo; Molhar a nuca; Lavar o rosto; Deitar no chão; Dormir na varanda; Patins; Bicicleta; Skate; Caminhar; Tomar vento; Passar mal; Desmaiar; Soro; Creme pós-sol; Creme hidratante; Roupa leve; Viseira; Cooler; Isopor; Bolsa térmica; Cubo de gelo; Drink; Gin; Espumante; Suco verde; Vitamina; Sanduíche; Abacaxi; Uva; Manga; Laranja; Pepino; Maracujá; Coco; Sauna; Macaquinho; Papete; Bandana; Mosquiteiro; Pular na piscina; Pular corda
mx_piquenique
+r Laranja; Faca; Garfo; Batata frita; Salgado; Chá; Empada; Salada; Ovo cozido; Pizza; Hambúrguer; Cachorro-quente; Amendoim; Barrinha de cereal; Amigos; Família; Namorado; Criança; Jogo; Peteca; Cobertor; Tapete; Esteira; Chapéu; Sacola; Isopor; Champanhe; Taça; Mochila; Abridor de garrafa; Saca-rolha; Álcool em gel; Papel toalha; Mortadela; Maionese; Mel; Pera; Manga; Kiwi; Tomate; Cenoura; Torrada; Croissant; Rosca; Pudim; Muffin; Cupcake; Raquete
+e Chiclete; Cadeira; Mesa; Barraca; Patins; Slackline; Brinquedo; Bolha de sabão; Corda; Bumerangue; Caderno de desenho; Carregador; Remédio; Casaco; Tábua; Pote; Tupperware; Palito; Canudo; Bandeja; Panqueca; Lasanha; Macarrão; Frango; Farofa; Tapioca; Milho; Pamonha; Goiabada; Azeitona; Picles; Salame; Nutella; Creme de amendoim; Nachos; Guacamole; Homus; Sushi; Leite; Achocolatado; Água de coco; Suco de caixinha; Kombucha; Damasco; Cereja; Framboesa; Mirtilo; Amora; Pêssego; Ameixa; Goiaba; Mamão; Melão
mx_balada
+r Globo; Briga; Escuro; Barulho; Homem; Mulher; Solteiro; Vestido; Fotógrafo; Canudo; Balde; Cartão; Dinheiro; Telão; Dançarina; Banheiro sujo; Chiclete; Bala; Halls; Perfume; Desodorante; Táxi; Madrugada; Sono; Rasteirinha; Aniversariante; VIP; Identidade; Revista|revista na porta; Fumódromo; Copo quebrado; Bebida derramada; Chão grudento; Papel picado; Fogo; Óculos escuros; Tio; Casal; Ficante; Fora|toco; Ciúme; Choro no banheiro; Amizade de banheiro
+e Polícia; Extintor; Ar-condicionado; Escada; Promoter; Lanche; Coxinha; Pastel; Água tônica; Limão; Sal; Saída de emergência; Mesa de som; Fone; Playlist; Remix; Anitta; Alok; Rave; Boate; Máscara; Sinalizador; Garrafa; Garrafa com vela|garrafa com foguinho; Garçom; Conta; Roubo de celular; Celular perdido; Batom; Brinco perdido; Passinho; Rebolado; Twerk; Coreografia; Grito; Risada
mx_navio_cruzeiro
+r Quarto; Festa; Turista; Comida; Bebida; Janela; Cadeira; Espreguiçadeira; Escorregador; Dança; Música; DJ; Banda; Cantor; Roberto Carlos; Cozinheiro; Camareira; Recreador; Criança; Idoso; Casal; Lua de mel; Família; Mala; Cama; Banheiro; Sauna; Jantar; Café da manhã; Lagosta; Camarão; Sorvete; Drink; Cerveja; Champanhe; Vinho; Peixe; Tubarão; Jack e Rose; Praia; Vento; Foto; Salão de beleza; Hospital; Jogos; Fliperama; Pista de corrida; Motor; Bandeira; Casamento; Aniversário; Réveillon
+e Excursão; Joalheria; Perfume; Souvenir; Cofre; Frigobar; Toalha; Toalha em forma de bicho; Televisão; Telefone; Roupão; Protetor solar; Biquíni; Óculos de sol; Chapéu; Clandestino; Pirata; Náufrago; Covid; Virose; Fila; Barco; Helicóptero; Heliponto; Tênis; Basquete; Vôlei; Pizza; Hambúrguer; Sushi; Bolo; Pagode; Sertanejo; Discoteca; Aula de dança; Zumba; Hidroginástica; Massagem; Capela; Piano; Lustre; Tapete; Escadaria; Ofurô; Bandeja; Gorjeta; Cartão
mx_pescador
+r Colete; História; Lancha; Chumbinho; Água; Mochila; Canivete; Óculos escuros; Camisa de manga comprida; Capa; Sanduíche; Cigarro; Violão; Corda; Cesta; Ração; Massinha; Mapa; Bússola; Celular; Licença; Fogareiro; Panela; Frigideira; Limão; Sorte; Santo; São Pedro; Caixa térmica; Motor; Gasolina; Sapato; Calça; Macacão; Girador; Espinhel; Cordão; Nylon; Pinça; Tesoura; Saco; Sacola; Amigo; Filho; Toalha; Snorkel; Pé de pato; Máscara de mergulho; Cilindro
+e Barba; Bronzeado; Tranquilidade; Sono; Cochilo; Mosquito; Pintado; Tubarão; Fígado; Queijo; Salsicha; Grilo; Gaiola; Bainha; Binóculo; Relógio; Apito; Sinalizador; Kit de primeiros socorros; Lampião; Fósforo; Isqueiro; Carvão; Espeto; Papel-alumínio; Truco; Baralho; Caixa de som; Drone; Câmera; Viseira; Lenço; Bandana; Chinelo
mx_magico
+r Serrar mulher; Tirar coelho da cartola; Flor; Aro; Mesa; Adivinhar pensamento; Cortar gente ao meio; Enganar; Fazer sumir moeda; Escapar; Papel; Dado; Pássaro; Cadeado; Corrente; Luz; Música; Dinheiro; Anel; Relógio; Balão; Ovo; Jornal; Garrafa; Terno; Brilho; Purpurina; Glitter; Maquiagem; Mala; Livro de mágica; Elástico; Fio invisível; Linha; Ímã; Isqueiro; Mão; Rapidez; Trocar de roupa; Entortar colher; Colher; Andar sobre a água; Guilhotina; Serrote; Confete; Fita; Buquê; Dedo falso; Tirar moeda da orelha; Transformar; Piada
+e Las Vegas; Tigre; Cobra; Rato; Gaiola; Porta; Escada; Vela; Leque; Saco; Envelope; Cubo mágico; Palito; Fósforo; Bilhete; Celular; Relógio de bolso; Lantejoula; Máscara; Colete; Microfone; Ventriloquia; Malabarismo; Telepatia; Previsão; Sinos salabim|sim salabim; Treinar; Bola de fogo; Holograma; Caixão; Armário
mx_cowboy
+r Chicote; Ferradura; Whisky; Cerveja; Fumo; Cigarro; Palha no dente; Palito; Cartucheira; Vaca; Música country; Caminhonete; Faca; Canivete; Bala de prata; Dinheiro; Índio; Assalto a banco; Jaqueta jeans; Chaparreira; Franja; Casaco; Poncho; Texas; Bola de feno; Poker; Baralho; Bebida; Marlboro; Capacete; Protetor; Troféu; Medalha; Oração; Nossa Senhora Aparecida; Pinga; Cachaça; Churrasco; Cuspe
+e Cobra; Escorpião; Coiote; Urubu; Celeiro; Balde; Machado; Cerca; Berro; Yeehaw|yee-haw; Grito; Dança; Quadrilha; Cavalgada; Trator; Moto; Relógio de bolso; Suspensório; Gravata de cordão|bolo tie; Gibão; Vaqueiro; Vaquejada; Marca de ferro|ferro de marcar; Cavalo mecânico; Touro mecânico; Bandoleira; Dinamite; Binóculo; Mapa; Ouro; Saco de dinheiro; Esporada; Sino; Queda; Costela quebrada; Coragem; Segura peão
mx_detetive
+r Investigar; Tirar foto; Descobrir; Arma; Jornal com buraco|jornal; Celular; Computador; Escuta; Microfone escondido; Crime; Assassinato; Caso; Traição; Marido traído; Quadro com fotos e linhas|mural de pistas; Linha vermelha; Fotografar; Resolver crime; Prender; Perguntar; Anotar; Observar; Vigiar; Espionar; Pensar; Saco plástico; Pinça; Perícia; Drone; GPS; Rastreador; Dinheiro; Contrato; Cartão de visita; Relatório; Documento; Pasta; Chave mestra; Cachorro; Cão farejador; Guarda-chuva; Bengala; Gravata; Terno; Relógio; Boina; Perfil falso; Stalkear; Instagram; Hacker; Senha
+e Inteligência; Intuição; Paciência; Disfarçar; Se esconder; Correr; Perseguição; Luz ultravioleta; Luminol; Cotonete; Termômetro; Trena; Giz; Fita zebrada; Rádio; Walkie-talkie; Spray de pimenta; Canivete; Mochila; Mala; Jogo Detetive; Mordomo; Candelabro; Confissão; Bituca de cigarro; Batom; Bilhete; Carta; Envelope; Lixo; Mexer no lixo; Vigília; Rosquinha
mx_jardineiro
+r Planta; Podador; Corda; Protetor solar; Boné; Óculos; Óculos de proteção; Saco; Cascalho; Ureia; NPK; Composto; Colher de jardim; Irrigador; Torneira; Trator; Cerca; Placa; Etiqueta; Cachepô; Vaso de barro; Rosa; Orquídea; Folha; Uniforme; Macacão; Camisa de manga comprida; Garrafa de água; Marmita; Rádio; Repelente; Alicate; Trena; Luz; Cavadeira; Herbicida; Pesticida; Lona; Caixote; Amor; Carinho; Conversar com as plantas; Podar; Regar; Plantar
+e Alfanje; Suporte; Gancho; Cesta; Balança; Livro; Máscara; Cinto; Canivete; Martelo; Prego; Madeira; Cimento; Tijolo; Vermiculita; Perlita; Carvão; Casca de ovo; Borra de café; Sabão; Vinagre; Óleo de neem; Extensão; Furadeira; Caminhonete; Carroça; Lixeira; Capacete; Cotoveleira; Perneira; Lenço; Toalha; Calendário
mx_soldado
+r Boné; Identificação|plaquinha; Comida enlatada; Luva; Óculos; Pintura no rosto; Medo; Corda; Pá; Curativo; Morfina; Foto da família; Saudade; Cabelo curto; Apito; Espada; Escudo; Lança; Arco e flecha; Armadura; Cavalo; Canhão; Bomba; Mina; Bazuca; Lança-chamas; Pente|carregador; Mira; Mira telescópica; Joelheira; Cotoveleira; Relógio; Isqueiro; Cigarro; Água; Meia; Cueca; Camiseta; Calça; Casaco; Capa de chuva; Cobertor; Sabonete; Escova de dente; Toalha; Punhal; Canivete; Drone; Visão noturna|óculos de visão noturna; Beliche
+e Gás lacrimogêneo; Silenciador; Coldre; Bandoleira; Estilingue; Arame; Alicate; Fósforo; Bíblia; Terço; Diário; Caneta; Remédio; Seringa; Torniquete; Gaze; Muleta; Prótese; Cicatriz; Trauma; Morte; Pátria; Brasão; Bracelete; Emblema; Baralho; Chiclete; Chocolate; Café; Cerveja; Salário; Licença; Walkie-talkie; Celular; Cachorro; Pombo-correio; Rede; Lona; Tinta; Graxa; Barco; Bote; Remo; Escada; Machado; Facão; Picareta; Dinamite; Míssil; Foguete; Torpedo
mx_professor
+r Corrigir prova; Dar aula; Caneta de lousa|pincel atômico; Lápis; Borracha; Papel; Mandar pra diretoria; Reprovar; Pedir silêncio; Gritar; Passar dever; Passar trabalho; Aplicar prova; Ler; Estudar; Planejar aula; Preparar aula; Escrever na lousa; Reclamar do salário; Garrafa de água; Dor de garganta; Pastilha; Tesoura; Cola; Cartolina; Envelope; Agenda; Calendário; Relógio; Celular; Televisão; Caixa de som; Seminário; Contar história; Contar piada; Elogiar; Aconselhar; Ajudar; Tirar dúvidas; Responder pergunta; Orientar; Educar; Separar briga; Tomar celular; Dar ponto extra; Dar zero; Dar dez; Colocar de castigo; Faltar; Aposentar; Se estressar
+e Marca-texto; Corretivo; Calculadora; Laser; Passador de slide; Jogo; Brinquedo; Fantoche; Diploma; Uniforme; Tênis; Salto; Gravata; Blazer; Guarda-pó; Chave; Armário; Carro velho; Marmita; Biscoito; Paracetamol|remédio pra dor de cabeça; Sorrir; Chorar; Cantar; Brincar; Desenhar; Falar; Falar alto; Imprimir; Pesquisar; Mestrado; Concurso; Férias; Redação; Tabuada; Alfabeto
mx_medico_usa
+r Lanterna; Papel; Prancheta; Palito; Martelo; Injeção; Curativo; Linha; Fio de sutura; Relógio; Carro; Maleta; Roupa branca; Propé; Protetor facial; Livro; Pia; Sabonete; Álcool em gel; Papel toalha; Biombo; Lençol; Luz; Lâmpada; Foco cirúrgico; Serra; Broca; Cateter; Sonda; Bolsa de sangue; Inteligência; Paciência; Conhecimento; Esqueleto; Boneco; Endoscópio; Laser; Robô; Marca-passo; Colposcópio|espéculo; Gel; Fórceps; Afastador; Cola cirúrgica; Tablet; Impressora; Internet; Agenda; Secretária; Lixo; Caneta azul; Tênis; Gravata
+e Dermatoscópio; Oftalmoscópio; Diapasão; Laringoscópio; Ambu; Ventilador mecânico; Monitor; Incubadora; Tubo; Autoclave; Bacia; Balde; Toalha; Régua; Calculadora; Régua de febre; Bloco; Certificado; Tabela de visão; Espelho; Colírio; Pomada; Iodo; Soro fisiológico; Água oxigenada; Torniquete; Garrote; Bandagem; Compressa; Swab; Cotonete; Coletor; Pote de xixi; Teste; Placenta; Bíblia; Jaleco bordado; Telefone; Pasta; Chave; Garrafa de água; Marmita; Energético; Cama
mx_cozinheiro
+r Chapéu; Colher; Fogo; Luva; Dólmã; Água; Livro de receita; Abridor de lata; Espremedor; Rolo de massa; Air fryer; Relógio; Fósforo; Isqueiro; Gás; Bandeja; Travessa; Copo; Xícara; Farinha; Ovo; Leite; Açúcar; Tomate; Carne; Frango; Peixe; Arroz; Feijão; Legumes; Verdura; Vinagre; Cheiro-verde; Salsinha; Orégano; Louro; Facão; Pilão; Moedor; Churrasqueira; Espeto; Caldeirão; Cuscuzeira; Ramequim; Saca-rolha; Tesoura; Criatividade; Amor; Olfato; Bancada; Sapato antiderrapante; Uniforme; Lenço; Bandana; Guardanapo; Papel filme
+e Flor comestível; Trufa; Vinho; Conhaque; Creme de leite; Queijo; Bacon; Limão; Gengibre; Shoyu; Hashi; Esteira de sushi; Garfo trinchante; Tábua de vidro; Balde; Caixa; Estagiário; Sommelier; Lixeira; Extintor; Calça xadrez; Crocs; Sino|campainha; Jarra; Garrafa; Bule; Chaleira; Coador; Funil; Suporte; Carrinho; Forno a lenha; Defumador; Sous vide; Nitrogênio líquido; Seringa; Conta-gotas; Aro; Cortador; Boleador; Zester; Martelo de carne; Batedor de carne
mx_pintor_parede
+r Prego; Serrote; Água; Pano; Roupa velha; Extensor; Cabo; Compressor; Pistola de pintura; Corante; Primer; Espaçador; Cortador de piso; Lápis; Régua; Alicate; Prancha; Peneira; Bloco; Telha; Pedra; Parafuso; Chave de fenda; Bucha; Corda; Roldana; Cinto de segurança; Chinelo; Protetor solar; Garrafa de água; Colher; Caneta; Papel; Catálogo de cores; Lixadeira; Raspador; Impermeabilizante; Espuma expansiva; Esponja; Vassoura; Mangueira; Plástico; Papelão; Saco; Lata; Lata de tinta; Lava-jato; Calça velha; Camisa de político; Camisa de time; Sede; Cachaça; Cigarro; Chapéu de jornal|chapéu de papel
+e Luminária; Extensão; Tomada; Escadinha; Cavalete; Caibro; Ripa; Tapume; Massa; Gambiarra; Cantada; Assobio; Música; Celular; Joelheira; Bermuda; Regata; Avental; Colete; Pincel atômico; Laser; Mangueira de nível; Tesoura; Estilete; Faca; Fita métrica; Fita zebrada; Britadeira; Compactador; Forma; Pé de cabra; Torquês; Grampo; Broca; Soprador térmico; Solda; Cola; Estêncil; Papel de parede
mx_musico_usa
+r Fone; Capa; Ouvido; Criatividade; Público; Fã; Banda; Caderno; Caneta; Lápis; Celular; Gravador; Tambor; Harpa; Cajón; Banquinho; Batuta; Terno; Jaqueta de couro; Tatuagem; Cabelo comprido; Garrafa de água; Pastilha; Cerveja; Dinheiro; Cachê; Disco; CD; Vinil; Luz; Ônibus; Paciência; Disciplina; Aula; Professor; Refrão; Música; Playback; Autotune; Sintetizador; Software; Sampler; Fita isolante; Tomada; Extensão; Pilha; Bateria 9V; Dedo; Mão; Boca; Pulmão; Coração; Amor; Dor de cotovelo; Sofrência
+e Diafragma; Memória; Coragem; Carisma; Maquiagem; Toalha; Protetor de ouvido; Suporte de violão; Flanela; Óleo; Breu; Arco; Surdina; Palheta de saxofone|boquilha; Diapasão; Teoria musical; Cifra Club; Tablatura; Caderno de música; Violoncelo; Contrabaixo; Clarinete; Trombone; Tuba; Triângulo; Agogô; Chocalho; Zabumba; Atabaque; Berimbau; Bumbo; Chimbal; Pick-up; MPC; Notebook; Internet; Rede social; Divulgação; Prêmio; Grammy; Sorte; Bar; Couvert artístico; Fome; Carona
mx_astronauta_usa
+r Planeta; Fralda; Alien; Meteoro; Asteroide; Buraco negro; Tubo; Cinto; Cabo; Cometa; Escuridão; Frio; Robô; Ferramenta; Chave de fenda; Lanterna; Comida em pasta|comida em tubo; Sorvete seco; Água; Xixi reciclado; Saco de dormir; Bicicleta; Escova de dente; Lenço umedecido; Caneta; Relógio; Termômetro; Remédio; Coragem; Medo; Solidão; Saudade; Família; Vídeo chamada; Coluna; Óculos; Fone; Microfone; Bateria; Colete; Cueca; Meia; Macacão; Macacão laranja; Traje pressurizado; Mangueira; Velcro; Fita adesiva; Amostra; Solo; Gelo; Vulcão; Saturno; Júpiter; Galáxia; Via Láctea; Nebulosa; Constelação; Órbita; Golfe; Bola de golfe; Macaco; Cachorro
+e Escada; Mapa; Livro; Diário; Foto; Música; Violão; Pizza; Chiclete; Tortilha; Café; Chocolate; M&M; Batata; Planta; Alface; Microscópio; Extintor; Simulador; Piscina; Traje de mergulho; Patch|emblema; Nome bordado; Plutão; Vênus; Mercúrio; Netuno; Urano; Supernova; Estrela cadente; Pôr do sol; Nascer do sol; Continente; Oceano; Aurora; Tesla; Elon Musk; 2001; Gravidade; Interestelar; Wall-E
mx_bebe
+r Leite; Roupinha; Cobertor; Avó; Babá; Colo; Dente; Xixi; Ursinho; Ursinho de pelúcia; Pijama; Laço; Tiara; Bolsa; Shampoo; Sabonete; Óleo; Perfume; Travesseiro; Almofada; Tapete; Banheirinha; Toalha; Toalha com capuz; Escova; Pente; Tesourinha; Remédio; Vitamina; Banho; Colher; Pratinho; Copinho; Mucilon; Danone; Fruta; Sopa; Suco; Água; Livro; Patinho de borracha; Música; Cantiga; Galinha Pintadinha; Pulseira; Brinco; Pulseirinha; Fitinha; Quarto; Cômoda; Poltrona; Luminária; Abajur; Umidificador; Carinho; Amor; Beijo; Dobrinha; Febre; Refluxo; Birra; Risada; Cabelinho; Certidão
+e Paninho de boca; Hipoglós; Bepantol; Soro; Nana nenê; Ninar; Embalar; Primeira palavra; Padrinho; Madrinha; Irmão; Tia; Balanço; Cadeira de balanço; Pula-pula; Girafa Sophie; Piano de brinquedo; Boneca; Carrinho de brinquedo; Bolha; Seringa; Conta-gotas; Chá; Esterilizador; Aquecedor de mamadeira; Escova de mamadeira; Bico; Almofada de amamentação; Moisés; Rede; Rolinho; Pagão; Culote; Mijão; Tip top; Casaquinho; Gorro; Sandália; Sabão de coco; Amaciante; Presente; Mesversário; Primeiro aninho; Foto; Álbum; Nome
mx_rei_tem
+r Dinheiro; Filho; Vestido; Cozinheiro; Festa; Cofre; Colônia; Criada; Dama de companhia; Barba; Peruca; Bigode; Cama; Quarto; Cachorro; Título; Sangue azul; Família; Família real; Irmão; Aliado; Vitória; Navio; Mapa; Pergaminho; Pena; Pluma; Taça; Armadura; Lança; Carrasco; Forca; Discurso; Trono de ferro; Brinco; Pérola; Diamante; Rubi; Esmeralda; Luva; Leque; Sapato; Meia-calça; Chapéu; Bengala; Relógio; Espelho mágico; Médico; Padre; Capelão; Músico; Poeta; Biblioteca; Livro; Autoridade; Respeito; Fama; Orgulho; Responsabilidade
+e Avião; Carro; Motorista; Segurança; Assessor; Fotógrafo; Moeda com seu rosto|moeda; Selo dos correios; Nota; Convidado; Reverência; Aceno; Chá; Chá das cinco; Bolo; Maçã; Veneno; Feiticeiro; Papagaio; Pavão; Lago; Fonte; Caça; Arco; Xadrez; Bispo; Peão; Baralho; Carta; Mensageiro; Espião; Traidor; Gota; Loucura; Barriga; Doença; Faraó; Pirâmide; Túmulo; Caixão; Funeral; Sucessor; Parlamento; Primeiro-ministro; Embaixador; Vaca; Fazenda; Vila; Muralha; Jacaré; Vela; Lustre; Cortina; Travesseiro; Seda; Veludo; Pele; Perfume; Maquiagem
mx_bailarina
+r Dançar; Girar; Pular; Alongar; Música; Saia; Laço; Ensaiar; Se equilibrar; Dor no pé; Coroa; Bolsa; Água; Abrir espacate; Agradecer; Cair; Sorrir
+e Band-aid; Gel; Teatro; Vestido; Fantasia; Subir na ponta do pé
mx_gamer
+r Fone; Nickname; Miojo; Sono; Xingar; Gritar; Notebook; Nintendo; Óculos; Moletom; Ar-condicionado; Ventilador; Coca-Cola; Óculos VR; Free Fire; Fortnite; Minecraft; LoL; Roblox; Tendinite; Senha; Amigos virtuais; Gift card
+e Figura de ação; Boné; Luva; Celular reserva; Apoio de pulso; Suporte de headset; Emulador; Insônia; Mãe reclamando; Bunda quadrada; Quarto escuro
mx_turista
+r Dinheiro; Tênis; Água; Comprar lembrancinha; Visitar museu; Passear; Chinelo; Camisa florida; Ônibus de turismo; Dólar; Cartão; Andar muito; Fazer trilha; Subir a montanha; Dicionário; Pagar caro; Ser enganado; Alugar carro; Andar de barco; Cochilar; Postar no Instagram; Livro; Guarda-chuva; Biquíni
+e Meia com sandália|sandália com meia; Drone; Binóculo; GoPro; Fone; Travesseiro de pescoço; Cadeado; Lanche; Toalha; Falar errado; Se queimar; Canga; Sacola
mx_idoso
+r Café; Aparelho de audição|aparelho auditivo; Xale; Jardinagem; Fralda geriátrica; Assento preferencial; Banco; Bolo; Pudim; Bala de café; Perfume; Bigode; Lenço; Colete; Meia; Sofá; Soneca; Mandar bom dia; Facebook; Roberto Carlos; Seresta; Bolero; Dança de salão; Truco; Pescaria; Aparelho de pressão; Muleta
+e Fusca; Penico; Banha; Naftalina; Peruca; Tinta de cabelo; Meia de compressão; Relógio; Álbum de foto; Fofoca; Leite; Água de coco; Dipirona; Jogo do bicho; Loteria; Cruzeiro; Dormir na cadeira; Dinheiro vivo; Vinil
mx_supermercado
+r Etiqueta; Placa; Cliente; Funcionário; Açougueiro; Padeiro; Cartão; Máquina de cartão; Porta automática; Luz; Música; Criança; Idoso; Câmera; Desodorante; Vassoura; Rodo; Prato; Vela; Fósforo; Água sanitária; Esponja; Absorvente; Planta; Toalha; Pano de prato; Chinelo; Balcão; Lixeira; Extintor; Panfleto; Elevador; Escada rolante; Rampa; Uniforme; Crachá; Vale
+e Pallet; Papelão; Faxineira; Televisão; Adega; Ventilador; Pneu; Roupa; Meia; Caderno; Tupperware; Inseticida; Camisinha; Álcool; Escada; Carrinho de bebê; Cachorro; Pombo; Rato; Moeda; Farmácia; Lotérica; Caixa eletrônico
mx_papelaria
+r Papel; Laço; Fita; Livro; Gibi; Cartão; Palito de picolé; Pistola de cola quente; Estilete; Papel contact; Papel manteiga; Carimbo; Prancheta; Quadro branco; Apagador; Giz; Diário; Cartucho; Toner; Tela; Tinta; Bola; Álbum
+e Mouse; Teclado; Pilha; Cabo; Fone; Bolinha de gude; Pipa; Chaveiro; Caneca; Vela; Furador; Extrator de grampo; Miçanga; Argila; Feltro; TNT; Papel fotográfico; Papel carbono; Cofrinho; Presente; Bala; Caixa; Caixa organizadora
mx_banca
+r Fone; Capinha; Livro de colorir; Bilhete de loteria; Boneco; Horóscopo; Revista de tricô; Capricho; Biscoito; Sorvete; Suco; Café; Energético; Cadeado; Xerox; Cartão; Selo; Pão de queijo; Caneca; Boné; Óculos; Seda; Fumo; Baralho
+e Bola; Pen drive; Cabo; Bijuteria; Presente; Bíblia; Livro usado; Vade mecum; Apostila de concurso; Gift card; Zona Azul; Lanterna; Máscara; Flor; Dicionário; Atlas; Coca-Cola; Cerveja; Isotônico
mx_camelo
+r Calcinha; Cabo; CD; Batom; Prendedor de cabelo; Xuxinha; Tiara; Espelho; Prato; Panela; Tupperware; Bacia; Prendedor de roupa; Isqueiro; Tesoura; Alicate; Caneta; Caderno; Tênis; Tênis falso; Película de celular; Controle remoto; Caixa de som; Calculadora; Bala; Chiclete; Água; Refrigerante; Cigarro; Cigarro paraguaio; Labubu; Luminária; Pisca-pisca; Enfeite de Natal; Flor artificial; Vaso; Tapete; Toalha; Fantasia; Máscara; Antena; TV Box; Celular; Raquete de mosquito; Peneira; Rolo adesivo; Porta-retrato; Cola; Durex
+e Super Bonder; Chapéu; Biquíni; Unha postiça; Cílios postiços; Remédio; Terço; Santo; Bíblia; Quadro; Relógio de parede; Despertador; Trena; Chave de fenda; Martelo; Ventilador portátil; Videogame; Baralho; Dominó; Dado; Cofrinho; Sacola; Saco de presente; Fita; Papel de presente; Cortina; Colher; Garfo; Faca; Tábua; Garrafa; Forminha; Lixeira; Bucha; Milho; Churros
mx_sorveteria
+r Cadeira; Mesa; Bala; Frutas; Petit gateau; Água; Refrigerante; Atendente; Balcão; Placa; Preço; Caixa; Cardápio; Sabores; Uva; Pá de sorvete; Boleador|pegador de sorvete; Banheiro; Lixeira; Sofá; Família; Casal; Cachorro; Sol; Dor de cabeça|cérebro congelado; Brownie; Torta de sorvete; Brinquedo; Televisão; Ar-condicionado; Avental; Touca; Luva; Canudinho; M&M; Nestlé
+e Uva-passa; Mel; Caramelo; Creme de avelã; Bolo; Crepe; Café; Suco; Chave; Extintor; Ventilador; Mosca; Abelha; Bandeja; Gelo; Parquinho; Cadeirão; Wi-Fi; Máquina de cartão; Tampa; Sacola; Isopor
mx_faz_maos
+r Jogar; Cafuné; Apertar; Modelar argila; Dobrar papel; Colar; Rasgar; Levantar peso; Abrir porta; Tocar tambor; Bater ponto; Dar high five|toca aqui; Pedir carona; Consertar; Fazer pão; Sovar massa; Brigadeiro; Enrolar brigadeiro; Namorar; Tirar meleca; Mostrar o dedo do meio|dedo do meio; Fazer figa; Par ou ímpar; Pedra, papel e tesoura; Vôlei; Basquete; Boxe
+e Tirar foto; Operar; Amarrar cadarço; Dar nó; Folhear; Virar página; Espremer espinha; Descascar; Ralar; Temperar; Misturar; Regar; Pescar; Remar; Atirar; Ligar a luz; Dar banho; Trocar fralda; Regência; Fantoche; Bater bolo; Karatê; Judô; Dominó; Baralho; Parar o trânsito; Fazer joinha|joia; Enxugar lágrima; Tapar os olhos; Dançar
mx_faz_pes
+r Sambar; Chutar bola; Pisar em Lego; Pisar no cocô; Chutar a quina|bater o dedinho; Usar sapato; Fazer cócegas; Dar pontapé; Fazer gol; Costurar na máquina; Tocar piano; Pintar com o pé; Pegar coisa no chão; Trocar de marcha; Futevôlei; Karatê; Fugir; Passear; Fazer trilha; Maratona; Atravessar a rua; Empurrar a porta; Chutar o balde; Pisar na grama; Pisar na areia; Fazer pedicure; Se coçar; Ligar o ventilador
+e Andar de bicicleta; Andar na corda bamba; Pular carniça; Trotar; Galopar; Mergulhar; Bater pênalti; Drible; Amassar latinha; Amassar barro; Dar meia-volta; Rodopiar; Funk; Passinho; Zumba; Ioga; Subir em árvore; Balançar; Embalar o berço; Pisar no freio; Pisar no pé de alguém; Fechar a gaveta; Tocar órgão; Pegar impulso
mx_faz_cama
+r Pular; Deitar; Pensar; Café da manhã; Massagem; Trocar fralda; Dobrar roupa; Arrumar; Cair; Fofocar; Falar ao telefone; Acordar; Levantar
+e Filho; Se esconder embaixo; Chutar o parceiro; Roubar a coberta; Dividir com o cachorro; Pintar a unha; Tricô; Tossir; Chorar pelo ex; Discutir; Ver Instagram; TikTok; Fazer as malas; Jogar baralho; Jogar videogame; Fazer lição; Cantar; Suspirar; Olhar pro teto; Morrer; Nascer; Parto; Exercício
mx_faz_carro
+r Mexer no celular; Olhar pela janela; Colocar o cinto; Ligar o ar-condicionado; Beber água; Passear; Reclamar do trânsito; Ouvir podcast; Pensar; Falar no telefone; Fumar; Dar ré; Ligar o farol; Olhar o GPS; Levar o filho à escola; Fazer karaokê; Jogar; Enjoar; Limpar; Rezar; Batucar no volante; Cutucar o nariz; Perguntar se tá chegando|tá chegando?; Brincar; Fazer xixi na garrafa; Ultrapassar; Pum; Colocar perfume; Contar piada; Ver filme; Procurar vaga; Transportar coisas; Bater; Descansar
+e Colocar a mão pra fora; Desenhar no vidro; Contar fusca azul|fusca azul; Pentear o cabelo; Passar batom; Trocar fralda; Amamentar; Aprender a dirigir; Fazer Uber; Ligar o limpador; Procurar coisa embaixo do banco; Mandar áudio; Dar passagem; Correr; Fugir; Morar; Nascer; Lavar; Gritar; Tirar um cochilo; Tomar café; Dançar; Cruzar a cidade
mx_faz_aviao
+r Conversar; Sentir medo; Mexer no celular; Colocar o cinto; Tirar foto; Tomar suco; Guardar a mala; Levantar; Andar no corredor; Chamar a aeromoça; Reclinar o banco; Passar mal; Vomitar; Tomar remédio; Dramin; Chorar; Estudar; Palavras cruzadas; Bater palma no pouso|bater palma; Roncar; Colocar fone; Desenhar; Jogar baralho; Meditar; Alongar; Beber; Reclamar; Brigar por espaço; Disputar o apoio de braço; Esperar; Pensar; Sentir frio; Sentir dor de ouvido; Tapar o ouvido; Pousar; Decolar; Embarcar; Conhecer alguém; Usar máscara; Trocar fralda; Dar mamadeira; Se cobrir
+e Preencher formulário; Comprar perfume; Ler revista; Assistir série; Segurar a mão; Babar; Dormir no ombro do outro; Ouvir criança chorar; Chutar o banco; Mudar de lugar; Lanchar; Se maquiar; Pedir água; Planejar a viagem; Ver o pôr do sol; Enjoar; Sonhar; Ouvir podcast; Fazer amizade; Ficar entediado; Ouvir instruções; Pagar pelo Wi-Fi
mx_faz_trabalho
+r Atender telefone; Mandar e-mail; Conversar; Reclamar; Mexer no celular; Escrever; Ler; Vender; Atender cliente; Dormir; Paquerar; Pedir aumento; Pedir demissão; Aniversário; Pausa pro café; Organizar; Planejar; Assinar; Carimbar; Grampear; Limpar; Contar as horas; Ir ao banheiro; Beber água; Lanchar; Estressar; Chorar; Brigar; Receber bronca; Calcular; Contratar; Entrevistar; Treinar; Negociar; Receber salário; Fazer videochamada; Responder mensagem; Resolver problema; Cumprir prazo; Sair cedo; Trabalhar; Alongar
+e Ver Instagram; Jogar paciência; Fazer cocô; Comer bolo; Dividir a conta; Fazer vaquinha; Pedir comida; Esquentar marmita; Trocar ideia; Delegar; Pesquisar; Copiar e colar; Fazer ata; Agendar; Pagar boleto; Faltar; Apresentar atestado; Escutar música; Regar planta; Tirar férias; Fechar negócio; Bater meta; Criar; Programar; Desenhar; Ouvir chefe; Discutir; Bocejar; Jogar pebolim
mx_faz_aniversario
+r Dançar; Beber; Cantar; Soprar vela; Convidado; Conversar; Comer; Jantar; Refrigerante; Pagode; Sertanejo; Ressaca; Bêbado; Crise de idade; Reclamar da idade; Carne; Caipirinha; Piada; Mico; Boliche; Piscina; DJ; Risoles; Pão de alho; Postar foto; Receber mensagem; Chorar; Beijo; Tequila; Copo; Prato; Topo de bolo; Lembrancinha; Dividir a conta; Tio do pavê; Fazer nada
+e Ovo na cabeça|ovada; Trote; Meia; Roupa nova; Cabelo; Maquiagem; Narguilé; Truco; Futebol; Jogo; Amigo secreto; Bingo; Fantasia; Mesa; Cadeira; Gelo; Caixa de som; Chácara; Salão; Buffet; Garçom; Trabalho; Oração; Agradecer; Botox; Criança; Cachorro
mx_faz_cozinha
+r Comer; Beber água; Espremer; Fazer almoço; Fazer sanduíche; Conversar; Fofocar; Limpar; Desfiar; Quebrar ovo; Panela de pressão; Assado; Frito; Cozido; Grelhado; Cru; Ensopado; Milanesa; À milanesa; À parmegiana; Ao molho; Na brasa; Na chapa; No espeto; Empanado
+e Saltear; Sous vide; Escalfar|pochê; Glacear; Dessalgar; Demolhar|deixar de molho; Montar prato; Guardar comida; Pesar; Medir; Pré-aquecer; Afiar faca; Pilar; Rasgar; Embrulhar; Chapear; Regar; Virar panqueca; Resfriar; Abrir lata; Tirar o lixo; Dançar; Cantar; Se queimar; Se cortar; Chorar com cebola; Beliscar; Raspar a panela; Lamber a colher
mx_faz_escola
+r Correr; Dormir; Copiar da lousa; Bagunçar; Responder; Fazer conta; Matemática; Cantar; Dançar; Apresentar trabalho; Passar bilhetinho; Rir; Chorar; Experiência; Jogar truco; Pedir emprestado; Fazer silêncio; Ouvir o professor; Colar chiclete; Jogar bolinha de papel; Tirar nota baixa; Tirar nota boa; Tirar dúvida; Hino; Redação
+e Fazer resumo; Fazer cartaz; Maquete; Usar computador; Ver filme; Bater papo; Rabiscar a mesa; Apontar o lápis; Votar em representante; Campeonato; Xadrez; Pingue-pongue; Rezar; Assinar camiseta; Ensaiar quadrilha; Fazer horta; Contar piada; Ouvir música; Imitar o professor; Se esconder; Plantar feijão|feijão no algodão
mx_encontro
+r Pipoca; Tirar foto; Barzinho; Beber; Ficar nervoso; Contar da vida; Declarar amor; Violão; Viajar; Caminhar; Falar do ex; Mexer no celular; Dar carona; Carinho; Jogar; Videogame; Morango; Roupa bonita; Levar um bolo
+e Livraria; Zoológico; Aquário; Kart; Escape room|sala de fuga; Balada; Churrasco; Barco; Dormir junto; Conhecer os pais; Tirar selfie; Brindar; Fazer planos; Contar piada; Ouvir; Cantar; Mandar mensagem; Escovar os dentes; Bala; Maquiagem; Batom; Fazer a barba; Salto alto; Ursinho de pelúcia; Cinema em casa; Dividir sobremesa; Passear com cachorro; Fingir emergência
mx_com_amigos
+r Jogar bola; Sair pra comer; Sinuca; Boliche; Passear; Contar piada; Brincar; Brigar; Abraçar; Festa do pijama; Parque; Kart; Pescar; Caminhar; Free Fire; Verdade ou desafio; Chorar; Trollar; Comemorar aniversário; Cozinhar; Café; Narguilé; Ouvir música; Banda; Paintball; Escape room; Pingue-pongue; Basquete; Natação; Surfe; Discutir; Fazer live; Falar do ex; Falar mal dos outros; Paquerar; Piquenique; Luau
+e Montar quebra-cabeça; Xadrez; Dominó; Mímica; Pebolim; Fliperama; Parque de diversões; Teatro; Museu; Igreja; Rezar; Trabalho voluntário; Trabalhar; Abrir empresa; Morar junto; Se maquiar; Pintar o cabelo; Tatuagem; Maratona; Pular corda; Pipa; Esconde-esconde; Pega-pega; Queimada; Mandar mensagem; Tomar banho de cachoeira; Cruzeiro
mx_quarto_adolescente
+r Televisão; Fone; Copo; Ursinho de pelúcia; Figura de ação|action figure; Boneco; Uniforme; Camiseta de banda; Chinelo; Desodorante; Espinha; Creme de espinha; Creme; Revista; Luminária; Puff; Adesivo; Tablet; Controle; Cobertor; Migalha; Salgadinho; Energético; Esmalte; Pulseira; Colar
+e Ímã; Vitrola; Raquete; Chuteira; Bicicleta; Halter; Saco de boxe; Baralho; Cubo mágico; Lego; Jogo; Estojo; Prova escondida; Garrafa vazia; Carta de amor; Teto com estrelas|estrela que brilha no escuro; Neon; Globo; Kindle; Relógio despertador; Rede; Beliche; Cofrinho; Joias; Bolsa; Chapéu; Álbum de K-pop; Calcinha; Cueca; Embalagem de comida; Solidão; Tranca
mx_cachorro_faz
+r Buscar bola; Se coçar; Fugir; Proteger a casa; Latir pro carteiro; Pedir carinho; Rasgar almofada; Comer cocô; Cheirar bumbum; Subir no sofá; Subir na cama; Olhar com carinha de dó; Esperar o dono; Cruzar; Lamber o dono; Lamber a pata; Comer ração; Arranhar a porta; Derrubar o lixo; Se sacudir; Sacudir o corpo; Brigar; Pular no dono; Roubar comida
+e Arrotar; Peidar; Resgatar pessoas; Encarar; Tremer; Ficar com ciúme; Colocar a cabeça pra fora do carro; Dormir de barriga pra cima; Rolar na lama; Pegar frisbee; Trazer o jornal; Arrastar o bumbum; Dar cria; Mamar; Amar; Desobedecer; Dançar; Andar; Caçar rato; Pegar pulga; Mastigar; Colocar a língua pra fora; Lamber o prato; Comer a lição; Sorrir
mx_gato_faz
+r Tomar banho de língua; Subir no telhado; Subir na árvore; Subir na mesa; Correr; Comer; Beber água; Beber leite; Fazer cocô; Fazer xixi; Caçar passarinho; Se esconder; Pedir comida; Acordar o dono; Correr de madrugada; Caçar lagartixa; Medo de pepino; Fugir da água; Atacar o pé; Namorar no telhado; Caçar mosquito; Seguir laser; Dormir no sol; Beber da torneira; Quebrar vaso; Derrubar copo; Trazer bicho morto; Mexer o rabo; Roçar na perna
+e Dormir na cabeça do dono; Pisar no teclado; Deitar na roupa limpa; Julgar; Olhar pro nada; Ver espírito; Pedir carinho; Cheirar; Comer grama; Miar na porta; Derrubar a árvore de Natal; Subir na geladeira; Roubar comida; Espirrar; Fazer companhia; Andar em silêncio; Observar; Dar cria; Sentar; Deitar; Rolar; Se limpar; Coçar; Morder o fio; Babar; Ser fofo; Roncar
mx_perde_facil
+r Prendedor de cabelo; Isqueiro; Cabeça; Tarraxa de brinco; Aliança; Colar; Tesoura; Pinça; Papel; Apontador; Régua; Cola; Chinelo; Sapato; Pote; Colher; Vergonha; Fome; Oportunidade; Dignidade; Compostura; Conexão; Bola; Brinquedo; Lego; Bolinha; Baralho; Livro; Receita; Exame; Remédio; Chupeta
+e Direção; Equilíbrio; Rumo; Fio da meada; Assunto; Interesse; Motivação; Unha; Respeito; Confiança; Amor; Criança; Mochila; Bolsa; Toalha; Pente; Escova; Lixa; Cortador de unha; Alicate; Chave de fenda; Lanterna; Fósforo; Cabo; Adaptador; Cílio; Capinha; Cadeado; Bilhete único; Crachá; CPF; Título de eleitor; Figurinha; Saldo; Vaga; Lugar na fila
mx_irrita
+r Mentira; Gente chata; Chefe; Música alta; Fome; Sono; Ligação de telemarketing; Celular sem bateria; Gente falsa; Fofoca; Grosseria; Falta de educação; Criança gritando; Criança chorando; Chulé; Meia molhada; Perder o ônibus; Perder no jogo; Lag; Ser ignorado; Bagunça; Louça suja; Chuva; Topada; Unha quebrada; Injustiça; Política; Político; Corrupção; Falta de dinheiro; Falta de luz; Falta de água; Escola; Prova; Lição de casa; Professor chato; Irmão; Sogra; Ex; Ciúme; Traição; Gente que se acha; Gente lenta; Gente folgada; Interromper; Ser acordado; TPM; Dor de dente; Dor de cabeça; Formiga; Elástico apertado; Cabelo na comida; Fila furada|furar fila; Som no ônibus; Motoqueiro; Barbeiro no trânsito; Fechada no trânsito; Senha errada; Atualização; Tela travada; Anúncio do YouTube; Funk; Fogos
+e Mau cheiro; Cheiro de cigarro; Perfume forte; Riso falso; Porta batendo; Giz na lousa; Gotejar da torneira; Carro de som; Vendedor insistente; Atendente grosso; Robô de atendimento; Música de espera; Banco; Reunião; Salário baixo; Demora; Obrigação; Cobrança; Crítica; Gritaria; Birra; Teimosia; Arrogância; Preguiça; Indecisão; Reclamação; Lerdeza; Estalar os dedos; Chiclete no sapato; Chiclete no cabelo; Pisar no cocô; Zíper quebrado; Ficar sem papel; Botão que cai; Areia; Pelo de gato; Tomada longe; Capinha; Chupar os dentes; Pontualidade; Pessoa que cutuca; Derrota do time; Juiz; VAR; Perder pênalti
mx_da_sono
+r Ler; Livro; Viagem; Trabalho; História; Carinho; Segunda-feira; Bebida; Dramin; Televisão; Documentário; Jogo ruim; Futebol; Fórmula 1; Golfe; Xadrez; Voz do professor; Sol; Mormaço; Praia; Piscina; Barulho do mar; Colo; Bocejo; Bebê dormindo; Gato dormindo; Preguiça; Doença; Dormir pouco; Acordar cedo; Fila; Igreja; Óculos; Exercício; Academia; Correr; Nadar; Leite; Chá; Turno da noite; Trabalhar de madrugada; Conversa chata; Contabilidade; Física; Filosofia; Geografia
+e Vacina; Anestesia; Dieta; Carboidrato; Macarrão; Pizza; Lasanha; Sobremesa; Chocolate quente; Erva-cidreira; Valeriana; Lavanda; Ioga; Rezar; Terço; Violino; Bossa nova; Ópera; Balé; Teatro; Museu; Horário político; Bula; Contrato; Edital; Tese; Apostila; Dicionário; Bíblia; Metrô; Barco; Estrada; Trânsito; Poltrona; Pijama; Meia; Edredom; Neblina; Sombra; Cadeira de balanço; Berço; Chorar; Estresse; Crise; Hospital; Segundo tempo; Bicho-preguiça; Coala; Hipnose
mx_feliz
+r Domingo; Chuva; Futebol; Emprego; Casa própria; Carro novo; Ano-Novo; Cerveja; Dormir até tarde; Descansar; Namoro; Cantar; Livro; Filme; Série; Jogar; Deus; Igreja; Oração; Ajudar os outros; Passar de ano; Nota boa; Diploma; Encontrar dinheiro no bolso|dinheiro no bolso; Pix; Liquidação; Internet rápida; Cama; Mar; Cachoeira; Piscina; Brigadeiro; Açaí; Hambúrguer; Carnaval; Mãe; Pai; Avó; Neto; Liberdade; Sucesso; Fama; Sonho realizado; Realizar um sonho
+e Academia; Emagrecer; Correr; Meditação; Terapia; Remédio; Vitamina; Vinho; Cheiro de bebê; Carta; Mensagem do crush; Surpresa; Vitória; Medalha; Troféu; Copa do Mundo; Brasil hexa|hexa; Cura; Perdão; Amizade; Solidariedade; Voluntariado; Bicicleta; Skate; Pipoca; Cinema; TikTok; Curtidas; Seguidores; Sapato novo; Celular novo; Maquiagem; Cabelo novo; Perfume; Vento no rosto; Silêncio; Estrela; Lua; Neve; Borboleta; Passarinho; Infância; Lembrança; Nostalgia; Festa junina; Páscoa; Dia das Crianças; Parque de diversões; Brinquedo; Circo; Encontrar vaga; Sinal verde; Cancelamento de reunião|reunião cancelada; Aula vaga; Professor faltar; Sexta à noite; Happy hour; Folga; Aposentadoria; Quitar dívida; Pagar as contas; Boa notícia
mx_esquece
+r Aniversário de alguém; Lição de casa; Dar comida pro cachorro; Ir ao médico; Ir ao dentista; Passar protetor solar; Passar desodorante; Fechar o gás; Abaixar a tampa do vaso|abaixar a tampa; Tirar a carne do congelador|descongelar a carne; Tirar o feijão do fogo; Devolver o que pediu emprestado; Dizer eu te amo; Dizer bom dia; Rezar; Dormir; Descansar; Colocar o alarme; Declarar imposto de renda; Votar; Tomar vacina; Lavar a louça; Arrumar a cama; Guardar a comida; Fechar a geladeira; Fechar o portão; Puxar o freio de mão; Desligar a TV; Seta; Dar seta; Trocar o óleo; Trocar a escova de dente; Trocar a toalha; Limpar o filtro do ar; Limpar a orelha; Cortar a unha; Hidratar a pele; Desligar o microfone
+e Casamento; Aniversário de namoro; Data; Consulta; Prazo; Levar a sacola pro mercado; Lavar as mãos; Tomar banho; Calibrar o pneu; Óculos; Casaco; Marmita; Crachá; Onde estacionou o carro; Desligar o ventilador; Desligar o ar-condicionado; Desligar o chuveiro; Tirar o cartão da máquina; Respirar fundo; Ter paciência; Ser feliz; Sorrir; Visitar os avós; Dar presente; Lavar o carro; Dar banho no cachorro; Doar roupa; Doar sangue
mx_show
+r Gente; Suor; Grito; Choro; Copo; Empurra-empurra; Fã; Ambulante; Beijo; Cambista
+e Furto; Playback; Capinha; Balão; Isqueiro; Comida cara
mx_loja_roupa
+r Roupa; Calcinha; Fila; Cliente; Cartão; Luz; Música; Sofá; Criança
+e Cortina; Escada; Tapete; Marido esperando; Pilha de roupa; Dinheiro; Porta; Brinco; Cupom
mx_cemiterio
+r Morto; Terra; Osso; Caveira; Tristeza; Mármore; Coruja; Óculos escuros; Pá; Véu
+e Urubu; Barata; Minhoca; Rato; Fofoca; Cadeira; Água; Cachorro; Livro de presença
mx_teatro
+r Cadeira; Peça; Fala; Música; Fantasia; Risada; Choro; Fila; Crítico; Espelho; Dança
+e Celular tocando; Escada; Esquecer a fala; Fumaça; Público; Saída de emergência; Balé
mx_area_servico
+r Roupa; Torneira; Mangueira; Água; Tapete; Caixa de areia; Janela; Meia perdida; Sapato sujo; Pia; Tomada
+e Lâmpada; Gaiola; Bicicleta; Pano de prato; Bucha; Barata; Calcinha; Cueca; Uniforme; Vela
mx_quintal
+r Piscina; Cadeira; Folha; Pé de limão; Lixo; Criança; Roupa; Areia; Borboleta; Fruta; Cocô de cachorro
+e Balde; Regador; Telha; Tijolo; Madeira; Caramujo; Aranha; Rato; Carro velho; Pipa; Pula-pula; Pedra; Mato; Tartaruga; Papagaio; Ralo; Escada
mx_feito_papel
+r Aviãozinho; Sacola; Foto; Copo; Prato; Canudo; Balão; Máscara; Chapéu; Flor; Lenço; Embalagem; Boletim; Receita
+e Leque; Coração; Tsuru; Lanterna; Piñata; Caixa de ovo; Marcador de página; Partitura; Coroa; Toalha de papel; Fantoche; Selo; Bíblia; Sulfite
mx_feito_vidro
+r Prato; Mesa; Porta; Televisão; Perfume; Xícara; Prédio; Seringa; Tampa de panela; Elevador; Tampo de mesa; Prateleira; Azeite
+e Câmera; Fogão; Forno; Bule; Mamadeira; Balcão; Lixa de unha; Pirâmide do Louvre; Olho de vidro; Porta de forno; Castiçal; Cafeteira; Boneco; Escada; Ponte; Tijolo de vidro; Pia
mx_feito_plastico
+r Copo; Prato; Talher; Mesa; Celular; Óculos; Bola; Flor; Colher; Garfo; Faca; Jarra; Carrinho; Caixa; Galão; Vaso; Apontador; Piscina; Tomada; Relógio; Pá; Escorredor; Tábua; Porta-retrato; Prancha
+e Disco; Dado; Dominó; Botão; Pulseira; Brinco; Cone; Árvore de Natal; Fruta de cera|fruta de plástico; Telha; Persiana; Cortina de box; Cartão de crédito; Luva; Toalha; Forma de gelo; Escumadeira; Ralo; Interruptor; Videogame; Computador; Impressora; Ventilador; Bexiga; Peruca; Pino; Peça; Manequim; Cadeirinha; Caiaque; Fita adesiva; Bambolê; Gaita; Flauta; Pandeiro
mx_feito_metal
+r Aliança; Algema; Cano; Cadeira; Mesa; Escada; Placa; Grampeador; Janela; Porta; Botão; Óculos; Pulseira; Piercing; Coroa; Flauta; Gaita; Bateria; Pilha; Satélite; Foguete; Assadeira; Ralador; Abridor; Saca-rolha; Bandeja; Balde
+e Espora; Chuveiro; Dobradiça; Gaiola; Jaula; Arame; Canhão; Tanque; Submarino; Elevador; Guindaste; Trator; Ônibus; Caminhão; Roda; Panela de pressão; Garrafa térmica; Lixeira; Armário; Beliche; Extintor; Bisturi; Pinça; Seringa; Compasso; Apontador; Lapiseira; Caneta; Isqueiro; Cruz; Santo; Chaleira; Cortador de unha; Gilete; Bola de demolição; Parque de diversões; Montanha-russa; Roda-gigante; Contêiner; Arquivo; Carrinho de mercado; Muleta; Cadeira de rodas; Aparelho dental; Marca-passo; Pino; Foice; Lança; Flecha; Anzol
mx_reciclavel
+r Plástico; Garrafa; Óleo; Caderno; Livro; Copo; Caixa; Celular; Pote; Embalagem; Prego; Panela; Frasco; Perfume; Vidro de maionese; Computador; Borracha; Aço; Caixa de suco; Brinquedo; Prato; Folha; Balde; Geladeira
+e Piada; Presente; Ideia; Meme; Lixo orgânico; Esterco; Carro; Móvel; Televisão; Clipe; Talher; Cano; Cápsula de café; Tubo de pasta de dente; Shampoo; Detergente; Aerossol; Garrafão; Pallet; Esponja; Uniforme; Jeans; Chapa de raio-x
mx_lixo_tem
+r Plástico; Camisinha; Algodão; Pilha; Lâmpada; Fruta podre; Palito; Unha; Roupa velha; Boleto pago; Carta; Foto do ex; Barata morta; Rato morto; Jornal; Pote; Latinha; Papelão; Lixo; Móvel velho; Televisão velha
+e Colchão; Cadeira quebrada; Celular velho; Escova de dente; Tubo de pasta; Gilete; Esmalte; Maquiagem vencida; Cueca velha; Calcinha velha; Prova com nota baixa; Bexiga; Vela; Fósforo; Sachê; Casca de camarão; Casca de amendoim; Semente; Bagaço de laranja; Pele de frango; Gordura; Óleo; Pão velho; Máscara; Luva; Lenço; Meleca; Dinheiro; Dignidade; Diploma; Presente ruim; Entulho; Pneu
mx_flutua
+r Plástico; Sacola; Balsa; Lancha; Jet ski; Iate; Flor; Limão; Garrafa; Gente; Corpo; Boia de braço; Copo de plástico; Brinquedo; Bolha; Gordura
+e Submarino; Pedalinho; Veleiro; Caravela; Gôndola; Vela; Pepino; Banana; Lenha; Palito; Palito de picolé; Cereal; Marshmallow; Canela; Hortelã; Pimenta-do-reino; Tampa; Tupperware; Balde; Peixe morto; Baleia; Crocodilo; Jacaré; Capivara; Foca; Tartaruga; Sapo; Inseto; Mosquito; Porta do Titanic; Flamingo inflável; Doca; Bola de tênis; Bola de pingue-pongue
mx_pega_fogo
+r Roupa; Mato; Casa; Casa de madeira; Livro; Tapete; Carro; Bomba; Peruca; Barraca; Grama; Capim; Árvore; Árvore de Natal; Balão; Estopa; Pano; Pano de prato; Panela com óleo; Whisky; Dinheiro; Boneco de Judas|judas
+e Carta; Caderno; Lã; Cera; Couro; Fio; Tomada; Extensão; Avental; Fantasia; Lençol; Travesseiro; Bicho de pelúcia; Cesta; Chapéu de palha; Vassoura; Cadeira; Mesa; Lápis; Oca; Barraco; Museu; Igreja; Posto de gasolina; Barco; Avião; Bigode; Sobrancelha; Cílio; Unha postiça; Álcool em gel; Solvente; Eucalipto; Pinha; Casca de laranja; Salgadinho; Doritos; Bateria; Celular; Patinete elétrico; Discussão; Futebol; Paixão; Cama; Tocha; Celuloide
mx_feito_couro
+r Chapéu; Calça; Saia; Casaco; Chuteira; Sapatilha; Tênis; Caderno; Luva de boxe; Saco de boxe; Chinelo; Boina; Boné; Avental; Porta-documento; Laço; Máscara; Top; Shorts; Vestido; Tapete; Puff
+e Sutiã; Calcinha; Corpete; Diário; Porta-óculos; Capa de violão; Correia de guitarra; Cuíca; Banqueta; Cabeceira; Divã; Sobretudo; Macacão; Gravata; Suspensório; Tornozeleira; Colar; Brinco; Fivela; Estribo; Focinheira; Escudo; Armadura; Pergaminho; Cadeira de escritório; Cadeira de barbeiro; Pochete; Nécessaire; Lancheira; Frasqueira; Barraca; Canoa; Tamborim; Cama; Joelheira
mx_feito_borracha
+r Bota; Pato; Patinho; Tapete; Chiclete; Brinquedo; Pulseira; Sandália; Havaianas; Máscara; Capa; Capacho; Xuxinha; Osso de borracha; Mouse pad; Rolha; Rolo; Tampa; Tampa de ralo; Martelo; Bala; Boneco; Barco inflável; Bote; Espátula; Capinha; Cobra; Aranha; Barata; Dedo
+e Bico; Bola de frescobol; Bolinha pula-pula|bola pula-pula; Peteca; Quadra; Pista de atletismo; Parquinho; Piso; Tatame; Pedal; Manopla; Seringa; Garrote; Estetoscópio; Diafragma; Luva de limpeza; Fita isolante; Nariz de palhaço; Forma; Bambolê; Skate; Roda
mx_feito_tecido
+r Bolsa; Sofá; Boneca; Fralda; Máscara; Luva; Biquíni; Sunga; Short; Terno; Urso de pelúcia; Guardanapo; Jogo americano; Canga; Tênis; Sapatilha; Saco; Balão; Tenda; Colete; Sutiã; Curativo; Gaze
+e Cadeira; Poltrona; Puff; Colchão; Estofado; Banco de carro; Capa de celular; Pulseira; Chaveiro; Quadro; Livro de bebê; Flor; Sachê; Filtro de café; Coador; Atadura; Persiana; Burca; Sári; Kilt; Espantalho; Boneco de vodu; Bola de meia; Peteca; Pipa; Cinto; Suspensório; Cadarço; Velcro; Lancheira; Pochete; Carteira; Agenda; Retalho; Fuxico
mx_precisa_agua
+r Carro; Suco; Jacaré; Corpo humano; Submarino; Prancha; Bombeiro; Hidrante; Limpeza; Higiene; Cozinha; Lavanderia; Salão; Hospital; Dentista; Fermento; Leite em pó; Remédio; Comprimido; Hidroginástica; Parque aquático; Tobogã; Moinho; Locomotiva; Vapor; Chuva; Mar; Caiaque; Esponja; Sabão; Shampoo; Escova de dente; Pasta de dente; Vaca; Cavalo; Camelo; Mosquito; Mosquito da dengue; Arco-íris; Pistola de água
+e Bolsa de água quente; Bateria de carro; Usina nuclear; Ar-condicionado; Fonte de cachorro; Máquina de gelo; Filtro de barro; Balde; Bidê; Poço; Vaso de flor; Samambaia; Musgo; Vitória-régia; Camarão; Caranguejo; Hipopótamo; Pinguim; Foca; Pato; Bactéria; Célula; Chimarrão; Tereré; Narguilé; Cerveja; Refrigerante; Barragem; Oceano; Terra; Tinta guache; Papel machê; Argila; Gesso; Jardim; Gramado; Campo de futebol; Lentilha; Batata; Ovo cozido; Tapioca; Cuscuz
mx_lugar_fila
+r Trânsito; Ônibus; Loja; Bebedouro; Self-service; Buffet; Igreja; Confessionário; Polícia Federal; Laboratório; Dentista; Consultório; Caixa Econômica; Teleférico; Papai Noel; Emprego|vaga de emprego; Creche; Transplante; Adoção; SUS; Velório
+e Lava-jato; Balsa; Barca; Táxi; Embarque; Caixa; Atacadão; Casas Bahia; Hot dog; Pizzaria; Quermesse; Quadrilha; Comunhão; Casamento; Cumprimentar os noivos; Presídio; Cemitério; Exame; Raio-x; Defensoria; Aquário; Parque aquático; Tobogã; Piscina; Chuveiro; Sorteio; Lançamento de jogo; Bloco de carnaval; Sambódromo; Jogo online; Videogame; Brinquedo; Recreio; Diretoria; Ginásio; Academia; Lanchonete; Burger King; Subway; Outback; Starbucks
mx_lugar_silencio
+r Quarto; Escola; Sala de reunião; Avião; Biblioteca da escola; Aula de ioga; Casa à noite; Partida de tênis; Campeonato de xadrez; Enem; Exposição; Galeria de arte; Creche; Ônibus; Trem; Vagão silencioso; Zoológico; Observatório; Planetário; Condomínio; Rua à noite; Exame; Hino; Confessionário
+e Enfermaria; Psicólogo; Terapia; Massagem; Sala do diretor; Diretoria; Quartel; Safári; Ninho; Coral; Fórum; Câmara; Banheiro; Dentista; Rádio; TV ao vivo; Teste de audição|audiometria; Ressonância; Casa da avó; Hora do cochilo; Sala dos professores; Camarim; Sala de cinema; Dormitório; Enterro; Crematório; Santuário; Centro espírita; Oração; Retiro espiritual
mx_lugar_ferias
+r Chácara; Exterior; Estados Unidos; Bahia; Chile; Argentina; Piscina; Clube; Parque; Beto Carrero; Hopi Hari; Capital; Cidade pequena; Rancho; Casa dos primos; Casa de amigo
+e Barco; Iate; Bora Bora; Havaí; Itália; Portugal; México; Trancoso; Morro de São Paulo; Angra; Guarujá; Balneário Camboriú; Ouro Preto; Retiro; Museu; Zoológico; Shopping; Mirante; Caverna; Vulcão; Lençóis; Santos; Las Vegas; Miami
mx_paga_entrar
+r Avião; Hotel; Rock in Rio; Lollapalooza; Cachoeira; Piscina; Bloco; Micareta; Cama elástica; Escola particular; Faculdade; Cruzeiro; Barco; Banheiro público; Banheiro; Banheiro da rodoviária; Rave; Rodízio; Buffet; Vaticano; Cassino; Bingo; Playground; Brinquedoteca
+e Comic Con; Baile funk; Baile de formatura; Pub; Fórmula 1; UFC; Santuário ecológico; Reserva; Trilha; Fazendinha; Montanha-russa; Trem fantasma; Casa do terror; Museu de cera; Realidade virtual; Lan house; Coworking; Condomínio; Rodovia; Machu Picchu; Fernando de Noronha; Veneza; Pirâmides; Big Ben; London Eye; Empire State; Estátua da Liberdade; Aquário de Ubatuba; Aquário do Rio|aquario; Maracanã; Festa junina; Quermesse; Kartódromo; Escola de samba
mx_par
+r Namorados; Bicicleta; Tesoura; Calça; Nadadeira; Sutiã; Raquete; Rodas de bicicleta|roda; Café com leite; Tico e Teco; Adão e Eva; Marido e mulher; Dançarino; Tango; Vôlei de praia; Tênis de duplas; Patinação; Sapatilha; Chuteira; Salto; Polícia; Remo; Chifre; Testículo; Lábio; Twix
+e Ovário; Amígdala; Cílio; Pálpebra; Calcanhar; Tornozelo; Punho; Antena; Presa; Cromossomo; Signo de gêmeos; Criado-mudo; Cadeira; Abajur; Cortina; Pistola; Nunchaku; Adaga; Walkie-talkie; AirPods; Boxeador; Lutador; Polainas; Cadarço; Chave e fechadura; Agulha e linha; Prato e talher; Papel e caneta; Lápis e borracha; Mesa e cadeira; Luz e sombra; Dia e noite; Tornozeleira; Ás; Par de vasos; Agulha de tricô; Pombo; Cisne; Pinguim; Policial; Gangorra; Damas; Xadrez; Valsa; Forró; Kitkat|kit kat
mx_quadrado
+r Papel; Computador; Nota; Dinheiro; Carta; Baralho; Bolacha; Cream cracker; Barra de chocolate; Presunto; Tofu; Cubo; Jogo da velha; Xadrez; Instagram; Post do Instagram; Calendário; Guardanapo; Lenço; Toalha de mesa; Gaveta; Estojo; Borracha; Tecla; Botão; Chip; Código de barras; Adesivo; Figurinha; Revista; Jornal; Lousa; Mural; Tomada; Interruptor; Caixa de leite; Caixa de sapato; Bolo; Gelatina; Bala; Chiclete; Ravioli
+e Esponja; Balança; Relógio; Óculos; Bolsa; Cinto; Fivela; Praça; Quarteirão; Terreno; Caminhão; Vagão; Portão; Tábua; Bandeja; Forma; Prato; Travessa; Lixeira; Caixão; Túmulo; Bíblia; Passaporte; RG; Cartucho; Game Boy; PlayStation; Xbox; Pilha; Impressora; Torradeira; Torrada; Cracker; Biscoito; Sushi; Tamagoyaki; Cocada; Pé de moleque; Caldo Knorr|caldo de galinha; Queijo coalho; Queixo; Rosto; Kaaba; Parquet; Persiana; Rack; Estante; Peça de Tetris; Matriz; Tabela; Planilha; Palavras cruzadas; Sudoku; Bingo; Cartela; Diploma; Mapa
mx_triangulo
+r Placa; Sanduíche; Orelha de gato; Coxinha; Barbatana de tubarão; Bandeira; Calcinha; Sinal de alerta; Instrumento musical|triângulo; Oca; Tenda; Tortilha; Queijo; Torta; Croissant; Gravata; Laço; Flecha; Quadril; Escada; Adidas; Bermudas|triângulo das bermudas; Olho que tudo vê; Relíquias da Morte; Minas Gerais; Bandeira de Minas; Bandeira de festa junina; Lapela; Decote; Aviãozinho
+e Asa; Funil; Taça; Taça de martíni; Guarda-chuva de chocolate; Guarda-chuva; Abajur; Cone de trânsito; Triângulo amoroso; Tangram; Barquinho de papel; Lenço; Xale; Fralda; Sutiã; Capuz; Torre; Torre Eiffel; Foguete; Ponte; Guindaste; Sinuca; Bolinhas de sinuca; Pinos de boliche; PlayStation; Botão do PlayStation; Google Drive; Mitsubishi; Morango; Cenoura; Dente; Bico; Bico de pássaro; Cauda; Escama; Espinho; Folha; Diamante; Estrela de Davi; Dente de abóbora; Olho de abóbora de Halloween; Brinco; Pingente; Palheta; Pá; Tapioca; Quesadilla; Pastel; Rissole; Crepe; Pão de forma cortado; Melancia; Triângulo mineiro; Vela
mx_comprido
+r Caneta; Prédio; Ônibus; Calça; Braço; Dedo; Língua; Língua de tamanduá; Cachorro salsicha; Pau de selfie; Coqueiro; Árvore; Tronco; Rio Amazonas; Rio Nilo; Extensão; Metrô; Avenida Paulista; Praia; Dragão chinês; Série; Livro; Bíblia; Aula; Reunião; Dia; Vida; Unha; Salto; Bota; Meia; Meia-calça; Rolo; Sofá; Mesa; Flauta; Berimbau; Flecha; Hashi; Espeto; Palito
+e Pão; Fêmur; Osso; Coluna; Tripa; Fila do SUS; Escorregador; Tobogã; Bandeira; Torre Eiffel; Chile; Transamazônica; BR-101; Maratona; Cílio; Bigode; Baleia; Tubarão; Brontossauro; Avestruz; Lhama; Camelo; Régua de 30 cm; Cinto; Gravata; Colar; Colcha; Cortina; Toalha; Escova; Esfregão; Bengala; Cajado; Muleta; Faca; Facão; Katana; Rifle; Cano; Tubo; Chaminé; Zepelim; Caminhão-tanque; Bonde; Maca; Prancha; Esqui; Caiaque; Canoa; Aspargo; Berinjela; Quiabo; Pimenta; Milho; Alho-poró; Tamarindo; Prova; Redação; Contrato; Hot dog
mx_minusculo
+r Prego; Pérola; Unha; Dente; Feijão; Lentilha; Ervilha; Milho; Pimenta-do-reino; Uva; Uva-passa; Mirtilo; Jabuticaba; Bolinha; Lego; Tarraxa; Diamante; Anel; Pingente; Embrião; Feto; Aranha; Cupim; Barata; Minhoca; Caracol; DNA; Óvulo; Espermatozoide; Espinha; Cravo; Poro; Umbigo; Pupila; Dedo mindinho; Mindinho; Faísca; Pixel; Ponto; Letra; Selo; Cartão SIM|chip de celular; Relógio; Lápis; Borracha; Apontador; Meu salário|salário; Vaticano; Mônaco
+e Neutrino; Lambari; Alevino; Mico; Rã; Grilo; Pulgão; Percevejo; Lêndea; Larva; Ovo de codorna; Ovo de peixe; Caviar; Mostarda; Quinoa; Cuscuz; Alpiste; Pistache; Amendoim; Avelã; Azeitona; Cereja; Acerola; Pitanga; Tic Tac; Bala; Pastilha; Fósforo; Palito; Dedal; Chave; Fechadura; Apito; Aparelho auditivo; Fone; Nanorrobô; Transistor; Resistor; Pilha palito|pilha; Pião; Soldadinho; Barbie; Miniatura; Casa de boneca; Bonsai; Trevo; Musgo; Pólen; Esporo; Cogumelo; Apartamento; Quitinete; Letra da bula; Bula; Rosca; Pinscher; Colibri; Ratatouille; Stuart Little; Sergipe
mx_enorme
+r Monte Everest; China; Floresta; Cidade; São Paulo; Trem; Ônibus; Tanque; Coqueiro; Monstro; Urso; Boi; Touro; Tubarão; Orca; Polvo; Sucuri; Cavalo; Jogador de basquete; Lutador de sumô; Shaquille O'Neal; Big Ben; Cruzeiro; Fila; Multidão; Fome; Coração de mãe; Mentira; Bíblia; Livro; Saturno; Via Láctea; Meteoro; Céu; Nuvem; Onda; Tsunami
+e Abóbora; Pizza; Panela; Geladeira; Piano; Sofá; Guarda-roupa; Televisão; Outdoor; Montanha-russa; Silo; Fábrica; Hospital; Universidade; Biblioteca; Museu; Louvre; Versalhes; Pentágono; Hidrelétrica; Cânion; Grand Canyon; Cataratas do Iguaçu; Pão de Açúcar; Ilha; África; Antártida; Canadá; Pacífico; Fossa das Marianas; Barba; Nariz; Barriga; Boca; Orelha; Orelha do Dumbo; Dumbo; Clifford; Hagrid; Galactus; Thanos; Moby Dick; Garfield; Vaca; Bisão; Búfalo; Camelo; Morsa; Leão; Tigre; Sumaúma|samaúma; Vitória-régia; Caminhão de mineração; Balão; Dirigível; Estação espacial; Betelgeuse; Obelisco; Basílica
mx_dobra
+r Cadeira; Mesa; Camisa; Bicicleta; Cama; Coluna; Celular; Aviãozinho de papel; Pulso; Língua; Orelha; Rua; Esquina; Aposta; Escada; Espelho; Porta; Cartão; Livro; Drone; Régua; Pizza; Tapioca; Omelete; Panqueca; Crepe; Taco; Esfiha; Pastel; Tornozelo; Pescoço; Lona; Tapete; Rede; Pano; Cinto; Arame; Fio; Clipe; Metal; Asa; Avião; Colcha; Cortina; Uniforme; Barriga; Pele; Bainha; Manga; Preço; Trabalho; Dívida; Salário
+e Varal; Cabide; Mala; Bolsa; Embalagem; Papelão; Panfleto; Folder; Boleto; Convite; Certidão; Contrato; Mesa de pingue-pongue; Maca; Berço; Cercadinho; Banquinho; Esteira; Tenda; Canga; Pá; Vara de pesca; Tripé; Alicate; Talher; Colher; Canudo; Chapéu; Boné; Luva; Calcinha; Sutiã; Pijama; Quadril; Punho; Cintura; Capô; Lateral; Cobra; Teclado; Fone; Galaxy Z Flip|celular dobrável; Pufe; Onda; Rocha; Espaço-tempo
mx_infla
+r Piscina; Barriga; Barco; Pula-pula; Travesseiro de viagem; Tobogã; Sofá; Preço; Economia; Luva; Saco; Sacola; Papo; Colchão de camping; Barraca; Bolha; Flamingo; Unicórnio; Prancha de stand up; Caiaque; Aparelho de pressão; Orgulho; Estômago; Nariz; Narina; Pão; Bolo; Pão de queijo; Massa; Pastel; Suflê; Pipoca
+e Balão de São João; Fantasia; Dinossauro; Papai Noel; Macarrão; Bastão de torcida; Bateco; Almofada; Colar cervical; Bola de tênis; Bola de handebol; Bola de rúgbi; Bola de futebol americano; Banheira; Ofurô; Tenda; Portal; Arco; Futebol de sabão; Touro mecânico; Kid play; Jet ski; Banana boat; Kitesurf; Vela; Paraglider|parapente; Bexiga natatória; Cobra; Peru; Kirby; Tia Guida; Balão gástrico; Boneco; Mascote; Currículo; Dívida; Umbigo; Útero; Pele; Veia; Joelho; Pé; Olho; Gengiva
mx_sopra
+r Nariz; Oboé; Colher de sopa; Boia; Chiclete; Fita de videogame; Pão no chão|comida que caiu no chão; Espelho; Cigarro; Olho; Cisco no olho; Ouvido; Lareira; Unha; Tinta; Cola; Papel; Bolinha de papel; Bolo; Casa dos três porquinhos|casa de palha; Leite; Pizza; Pastel; Miojo; Brigadeiro; Colchão; Bola; Colchão inflável; Fagote; Escaleta; Trompa; Piscina inflável; Chaleira
+e Farinha; Borracha; Teclado; Cabelo; Cílio no dedo; Mosquito; Formiga; Pipoca; Coxinha; Batata quente; Batata; Churros; Pão de queijo; Papinha; Chocolate quente; Arroz; Feijão; Caldo; Joelho ralado; Queimadura; Merthiolate; Bebê; Barriga do bebê; Pescoço; Nuca; Mão; Mãos no frio; Janela; Vidro embaçado; Lente; Câmera; Disco; CD; Lampião; Shofar; Narguilé; Copo; Canudinho; Resposta; Segredo; Cola na prova; Trombeta
mx_listrado
+r Camisa; Meia; Pijama; Roupa de presidiário; Camiseta; Gravata; Pirata; Marinheiro; Nemo; Gato; Bandeira dos Estados Unidos; Toalha; Cortina; Lençol; Sofá; Guarda-chuva; Pirulito; Canudo; Pasta de dente; Bacon; Vestido; Saia; Calça; Blusa; Terno; Cueca; Biquíni; Maiô; Boné; Gorro; Cachecol; Ernie; Cheshire; Camisa do Grêmio; Camisa do Flamengo; Camisa do Fluminense; Camisa do Botafogo; Argentina; Cobra; Texugo; Quati; Mosquito da dengue; Peixe; Barraca de feira; Cone; Placa; Cancela; Colchão; Travesseiro; Almofada; Cobertor; Rede; Canga; Bolsa; Papel de presente; Saquinho de pipoca; Caixa de pipoca; Uniforme de juiz; Juiz de futebol americano; Adidas; Ocapi; Hiena
+e Folha; Bombom; Bala; Gelatina; Bolo; Sorvete; Unha; Esmalte; Cabelo; Lápis; Lápis Faber-Castell|lápis; Bola; Bola de basquete; Bola de sinuca; Sombrinha; Tenda; Balão; Balão de ar quente; Parede; Pista; Campo de futebol; Gramado; Rua; Tênis; Sapato; Chinelo; Meia-calça; Luva; Colete; Roupa de gondoleiro; Mímico; Garçom francês; Obelix; Popeye; Tio Patinhas; Doutor Seuss|gato da cartola; Saturno; Júpiter; Tigresa; Tony o Tigre; Garfield; Tom; Peixe-leão; Aranha; Caracol; Lagartixa; Lagarto; Salamandra; Codorna; Kudu; Cavalo; Boi; Cachorro; Porco; Pinguim; Javali; Filhote de javali; Presunto; Carne; Picanha; Salmão; Berinjela; Abóbora; Feijão; Semente de girassol; Concha; Pedra; Madeira; Ágata; Olho de tigre; Bandeira do Uruguai; Bandeira de São Paulo; São Paulo; Santa Cruz; Bahia; Inter de milão; Milan; Corinthians
mx_come_mao
+r Frango; Fruta; Milho; Salgado; Bolo; Asinha; Azeitona; Queijo; Churrasco; Picanha; Mexerica; Jabuticaba; Pêssego; Abacaxi; Goiaba; Caju; Ovo; Ovo cozido; Ovo de codorna; Ovo de Páscoa; Croissant; Misto-quente; Bauru; Doritos; Bolinho de bacalhau; Bolinho de chuva; Mandioca frita; Polenta frita; Onion rings
+e Jaca; Pinhão; Pamonha; Joelho; Cajuzinho; Trufa; Macaron; Barra de cereal; Provolone; Salame; Presunto; Bacon; Frango a passarinho; Sardinha; Siri; Lula; Isca de peixe; Peixe frito; Tempurá; Guioza; Harumaki; Dadinho de tapioca; Pretzel; Focaccia; Baguete; Cenoura; Pepino; Tomate cereja; Tâmara; Figo; Ameixa; Kiwi; Lichia; Romã; Goiabada; Panqueca; Aspargo; Fondue; Fígado; Moela; Coração de galinha; Formiga|içá; Gafanhoto; Farofa; Cuscuz; Arroz
mx_come_colher
+r Brigadeiro; Brigadeiro de panela; Abacate; Mamão; Kiwi; Maracujá; Melão; Danone; Danoninho; Creme de papaia; Torta; Bolo; Estrogonofe; Milho; Ervilha; Lentilha; Grão-de-bico; Ovo de colher; Ovo quente; Vaca atolada; Caldinho; Molho; Miojo; Macarrão; Bobó; Vatapá; Tacacá; Coco; Coco verde; Paçoca; Milkshake; Sundae; Banana split; Brownie; Baba de moça; Quindim
+e Baião de dois; Galinhada; Carne moída; Rabada; Dobradinha; Mocotó; Tutu; Pirão; Polenta; Angu; Quibebe; Caruru; Sopa de letrinhas; Ceviche; Yakimeshi; Paella; Smoothie; Smoothie bowl; Overnight oats; Pudim de chia; Chia; Creme de abacate; Creme de galinha; Catupiry; Queijo cottage; Cream cheese; Manteiga de amendoim; Caviar; Figo; Fruta-do-conde; Pitaya; Melancia; Goiaba; Manga; Caqui; Pinha; Abóbora; Batata; Purê de batata; Nhoque; Lasanha; Cobertura; Glacê; Calda; Pamonha; Romeu e Julieta; Suflê; Panna cotta; Açúcar; Nescau; Mostarda; Maionese
mx_frito
+r Ovo; Frango; Peixe; Mandioca; Banana; Linguiça; Polenta; Bolinho; Quibe; Camarão; Lula; Cebola; Salsicha; Calabresa; Queijo; Berinjela; Abobrinha; Couve-flor; Batata-doce; Salgadinho; Arroz; Arroz frito; Alho; Farofa; Carne; Carne moída; Carne seca; Costela; Costelinha; Pé de porco; Asinha; Coxa; Frango empanado; Filé; Tilápia; Sardinha; Siri; Caranguejo; Provolone; Queijo coalho; Pão frito; Mortadela; Presunto; Fígado; Coração; Moela; Dadinho de tapioca; Bolinho de aipim; Joelho; Joelho de porco; Guioza; Yakisoba; Taco; Enroladinho; Cueca virada; Sorvete frito; Oreo frito; Chouriço; Tofu; Quiabo; Jiló; Vagem; Couve; Pimentão; Cogumelo; Shimeji; Milho; Grilo; Gafanhoto; Formiga; Rã; Jacaré
+e Carne de sol; Charque; Tripa; Pele de frango; Bolinho caipira; Virado; Crepioca; Tortilha; Doritos; Hash brown; Corn dog; Chicken wings; KFC; Fish and chips; Tonkatsu; Karaage; Batata noisette; Mandioquinha; Inhame; Cará; Fruta-pão; Pinhão; Amendoim; Castanha; Ovo de codorna; Picanha; Alcatra; Lombo; Pernil; Medalhão; Cordon bleu; Escalope; Churrasco grego; Bauru; X-tudo; Misto; Torresmo de rolo; Beirute; Funnel cake; Filhó; Grostoli; Calça virada; Lambari; Traíra; Pintado; Cação; Merluza; Salmão; Polvo; Mexilhão; Ostra
mx_forno
+r Batata; Peixe; Carne; Macarrão; Costela; Legumes; Merengue; Rocambole; Petit gateau; Parmegiana; Nhoque; Conchiglione; Bacalhau; Salmão; Tilápia; Tender; Porco; Cordeiro; Picanha; Maminha; Cupim; Berinjela; Abóbora; Abobrinha; Tomate; Milho; Castanha; Granola; Pão de forma; Pão doce; Pão de batata; Bisnaga; Joelho; Enroladinho; Folhado; Strudel; Carolina; Bomba; Éclair; Profiterole; Madalena; Crumble; Maçã assada; Batata-doce; Mandioca; Sequilho; Bem-casado; Casadinho; Nacho; Misto-quente; Bauru; Sanduíche; Fricassê; Frango; Lasanha de berinjela; Kafta; Quibe assado; Quibe
+e Bolo de fubá; Bolo de cenoura; Bolo de chocolate; Pizza doce; Fogazza; Panqueca; Panqueca gratinada; Galinha assada; Alho assado; Queijo brie; Provoleta; Camarão; Camarão na moranga; Lagosta; Polvo; Carneiro; Pato; Codorna; Ossobuco; Fraldinha; Alcatra; Linguiça; Salsicha; Bacon; Torresmo; Asinha; Sobrecoxa; Mil-folhas; Donut; Alfajor; Goiabinha; Casquinha; Tortilete; Cannoli; Palmier; Pastel de nata; Pastel de belém; Pastel de forno; Quindim; Pudim de pão; Brevidade; Chipa; Biscoito de polvilho; Amanteigado; Gingerbread; Ovo; Arroz; Cebola; Brócolis; Couve-flor; Cenoura; Beterraba
mx_comida_doente
+r Bolacha; Arroz; Caldo; Chá de limão; Mel com limão; Biscoito; Frango; Frango grelhado; Batata; Cenoura; Legumes; Fruta; Suco; Suco de limão; Coca-Cola; Refrigerante; Antibiótico; Pastilha; Sal de fruta; Macarrão; Macarrão sem molho; Pão; Pão torrado; Maisena; Mingau de maisena; Goiaba; Banana amassada; Maçã cozida; Abóbora; Caldo de mandioquinha; Lentilha; Feijão; Salada; Abacaxi; Leite
+e Chocolate; Café; Chá mate; Guaco; Cebola; Mel com cebola|xarope de cebola; Inhame; Mandioca; Mandioquinha; Caldo de feijão; Caldo de carne; Missoshiro; Peixe; Tapioca; Polenta; Pudim; Compota; Uva; Melancia; Manga; Morango; Tangerina; Mexerica; Caju; Água morna; Água com sal; Água tônica; Danone; Yakult; Suco de maracujá; Suco de cenoura; Energético; Halls; Bala; Bala de gengibre; Vick; Benegrip; Dorflex; Ibuprofeno; Cataflam; Dramin; Plasil; Engov; Leite de magnésia; Carvão ativado; Omeprazol; Aveia; Queijo branco; Omelete; Risoto; Creme de cebola
mx_chega_casa
+r Deitar no sofá; Sentar no sofá; Abraçar o cachorro; Brincar com o cachorro; Abraçar os filhos; Beijar a família; Ligar a televisão; Fazer comida; Trocar de roupa; Lavar as mãos; Beber água; Tirar a meia; Tirar o sutiã; Tirar a roupa; Colocar o pijama; Abrir a geladeira; Ligar a luz; Trancar a porta; Guardar a chave; Guardar as compras; Largar a mochila; Carregar o celular; Mexer no celular; Lavar a louça; Descansar; Dormir; Jantar; Lanchar
+e Ligar o ar-condicionado; Ligar o ventilador; Abrir a janela; Dar comida pro gato; Regar as plantas; Tirar a maquiagem; Prender o cabelo; Colocar o chinelo; Fazer xixi; Reclamar do dia; Contar do dia; Fazer lição de casa; Ligar o videogame; Tirar o lixo; Colocar a roupa pra lavar
profissoes
+r Empregada doméstica|empregada
+e Tiktoker
am_hobby
+r Ver televisão|ver tv; Jogar no celular
mx_quintal
+r Casa de cachorro|casinha de cachorro

# ---- 24/12: respostas óbvias que estavam com raridade alta demais
frutosmar
>e Percebe
cm_bombom
>e Sensação
cm_cortecarne
>e Pescoço
>r Miolo
cm_comidarua
>r Caldo
cm_pizza
>e Tomate seco; Doce de leite
cm_pastel
>e Quatro queijos; Tomate seco; Carne de sol; Peito de peru
cm_junina
>r Doce de leite; Chocolate quente; Bolo de amendoim
>e Bom-bocado; Pão de milho; Doce de batata-doce
cm_natal
>r Vinho quente; Chocolate quente; Bolo-rei
>e Pão de mel
cm_feijoada
>r Joelho de porco; Pele de porco; Cheiro-verde
>e Pimenta-do-reino
cm_nordeste
>e Bolo de milho; Tapioca de coco; Feijão de corda; Carne de bode
co_pecascarro
>r Rádio; Tapete; Pisca
co_emojis
>r Borboleta
>e Tomate
co_moradias
>r Hotel; Vila
co_mochila
>r Guarda-chuva
co_bolso
>e Baralho de cartas; Clipe de papel; Lanterna pequena
co_praia
>r Castelo de areia
>e Óleo de coco; Rede de vôlei
co_banheiro
>r Pano de chão
co_vendepraia
>r Cachorro-quente; Cadeira de praia
co_circo
>r Cachorro-quente; Maçã do amor
co_saladeaula
>r Mapa do Brasil; Lista de presença; Dever de casa
>e Caixa de som
co_hospital
>e Bolsa de sangue; Banco de sangue
co_aviao
>e Apoio de braço; Luz de leitura; Cartão de segurança
co_salao
>r Corte de cabelo
co_brincadeiras
>e Futebol de rua; Bate-mão
co_brinquedos
>e Gira-gira
co_comodos
>e Sala de jogos; Sala de cinema; Quarto do bebê; Quarto de empregada
moveis
>r Sofá-cama
frutas
>e Banana-ouro
mx_estimacao
>r Ovelha; Burro
>e Abelha
mx_suco
>e Tomate; Chá gelado
mx_padaria
>e Bauru; Mil-folhas; Pão de milho; Pão de coco; Pão de mel
>r Bomba de chocolate
mx_bolo
>r Bolo de maracujá; Bolo gelado; Bolo de café; Bolo de amendoim
>e Bolo de tapioca; Bolo de batata-doce; Bolo de abóbora; Bolo de mel
mx_frango
>e Frango com batata
mx_inverno
>r Meia-calça; Café quente
>e Leite quente; Saco de dormir
mx_rodas
>r Carro de polícia
>e Carro-forte; Carro de boi
mx_pirata_coisa
>r Faca; Navio fantasma
>e Machado; Caribe; Porto; Bandeira negra
mx_castelo
>r Passagem secreta
>e Biblioteca; Machado
mx_halloween
>r Cavaleiro sem cabeça; Lanterna de abóbora
mx_pascoa
>r Fantasia de coelho
mx_feira
>r Caju
>e Lula; Meia
mx_aeroporto
>r Conexão
>e Visto; Terminal de cargas; Hotel do aeroporto
mx_cinema_coisa
>r Meia-entrada; Pré-estreia
>e Mostra; Maratona de filmes; Festival de cinema
mx_biblioteca
>r Clube do livro
>e Arquivo; Jornal antigo; Código de barras; Seção infantil
mx_parque
>e Palco; Leitura; Quero-quero
mx_quente
>r Estrela
>e Núcleo da Terra
mx_gelado
>e Pasta de dente
mx_ingrediente_bolo
>e Batata-doce; Pasta americana; Fermento biológico; Pasta de amendoim
mx_preto
>r Morcego; Sombra; Pantera
>e Mar Negro; Diamante negro; Caixa-preta; Areia preta
mx_azul
>e Fusca azul; Bandeira da Argentina; Carteira de trabalho; Azul-marinho; Bandeira de Israel; Camisa da França
mx_branco
>r Cavalo branco; Sal grosso
>e Tigre-branco; Leão-branco; Copo-de-leite; Algodão-doce branco
mx_voa
>e Dente-de-leão
mx_marrom
>r Café com leite
>e Outono
mx_floresta
>r Pau-brasil
>e Carvalho
mx_pernas
>e Mesa de bar
mx_camelo
>e Extensão
mx_comprido
>r Vestido de noiva
mx_enorme
>r Problema
>e Dívida; Amor de mãe; Bandeira gigante
mx_minusculo
>e Mini-pizza
mx_shopping
>r Loja de presentes; Loja de games
mx_cinza
>e Segunda-feira
mx_coleciona
>e Carro antigo; Rádio antigo; Câmera antiga; Máquina de escrever
mx_acalma
>r Contar até dez
mx_faz_bem
>r Banho quente
mx_troca_tempo
>e Turno
mx_delegacia_tribunal
>e Visita
mx_mar
>e Lula-gigante; Peixe-lua; Peixe-leão
mx_fundo_mar
>e Lula-gigante
antartida
>e Estrela-do-mar
am_viagem
>e Guarda-sol; Cadeira de praia; Ferro de passar; Receita médica; Máscara de dormir
am_rua
>r Árvore de Natal; Carro de som; Feira livre
>e Cerca elétrica; Bloco de carnaval; Posto policial; Carro-forte
am_lugar
>r Pronto-socorro
>e Santa Casa; Casa de câmbio; Loja de tecidos
am_presente
>r Kit de ferramentas; Relógio de parede
>e Jogo de taças; Jogo de chá; Uniforme de time; Globo de neve
am_animal
>r Estrela-do-mar
>e Tartaruga-gigante; Leão-branco; Elefante-africano; Rinoceronte-branco; Rola
am_planta
>r Coco-verde
>e Banana-ouro
am_casa
>r Sofá-cama; Bicicleta elétrica
>e Sala de jogos; Quarto do bebê; Sala de cinema; Limpa-pisos
am_bebida
>e Chá de rosa
am_doce
>e Bolo de mandioca
am_comida
>e Bolo de mandioca; Frango ao molho pardo

# ---- 24/12: o que faltava nas "feito com X" (os pratos mais lembrados)
mx_com_maca
+r Biscoito; Pudim; Mousse; Rosca; Pão de maçã; Cupcake; Gelatina; Pavê; Gelinho; Brownie; Refrigerante; Croissant; Folhado; Doce em calda; Brigadeiro; Bombom; Rocambole; Charlotte; Farofa de maçã; Maionese; Maçã frita; Maçã com chocolate; Maçã recheada; Barra de cereal; Cookie; Tapioca; Pizza doce; Milkshake; Churros
+e Quiche; Clafoutis; Empada; Rabanada; Granita; Licor; Kuchen
mx_com_banana
+r Bala; Pizza; Rosca; Geleia; Strudel; Suco; Brownie; Cupcake
+e Rabanada; Waffle; Fondue; Nhoque; Purê; Sushi doce; Cheesecake; Bombom
mx_com_morango
+r Fondue; Biscoito; Pizza doce; Espetinho; Refrigerante; Bolacha recheada; Donut; Chocolate; Suspiro; Taça da felicidade
+e Mochi; Petit gateau; Vinho; Licor; Chá; Barra de cereal; Croissant; Charlotte; Palha italiana
mx_com_limao
+r Gelatina; Refrigerante; Trufa; Cookie; Tempero; Cupcake; Drops; Pirulito; Maionese; Raspadinha
+e Rocambole; Macaron; Muffin; Licor; Alfajor; Bombom; Tartelete; Churrasco; Marinada; Pizza doce; Iogurte; Risoto; Chiclete; Lemon pepper
mx_com_chocolate
+r Biscoito; Croissant; Muffin; Alfajor; Sonho; Pizza doce; Rocambole; Bem-casado; Nutella; Tapioca; Vitamina; Iogurte
+e Macaron; Licor; Marshmallow; Pastel; Barra de cereal; Naked cake; Opera; Danette; Sundae; Cheesecake; Carolina
mx_com_coco
+r Cuscuz; Bombom; Brigadeiro; Peixe; Rosca; Vitamina; Pé de moleque; Maria-mole; Chocolate
+e Trufa; Alfajor; Rocambole; Curry; Panqueca; Crepe; Rabanada; Gelatina; Mingau; Cupcake; Smoothie; Geladinho; Bem-casado; Licor; Sopa
mx_com_batata
+r Estrogonofe; Lasanha de batata; Bacalhau
+e Moussaka; Raclette; Pastel; Pizza; Curry; Vodka; Smiles; Batata souflê|batata suflê; Fricassê
mx_com_ovo
+r Pão; Macarrão; Torta; Sanduíche; Crepioca; Ovos nevados; Virado à paulista; Pão com ovo; Misto-quente
+e Lámen; Frittata; Tortilha; Tamagoyaki; Bauru; Croque-madame; Bibimbap; Pizza portuguesa; Bolovo
mx_com_queijo
+r Hambúrguer; Coxinha; Batata; Nhoque; Sanduíche; Cachorro-quente; Sopa; Molho; Ravioli; Cheetos; Doritos; Pipoca; Enroladinho; Croissant
+e Suflê; Strudel; Taco; Burrito; Croquete; Cannoli; Arancini; Moussaka; Salgado; Kibe com queijo; Espetinho; Rondelli
mx_com_frango
+r Estrogonofe; Pizza; Esfiha; Milanesa; Yakisoba; Espetinho; Churrasco; Macarrão; Tapioca; Curry; Kebab; Salada Caesar
+e Ramen; Teriyaki; Crepe; Omelete; Quiche; Arroz de forno; Xinxim; Vatapá; Tikka masala; Bolovo; Rondelli; Nhoque; Suflê; Calzone; Pão; Enroladinho; Torta salgada
mx_com_carne_moida
+r Macarrão; Nhoque; Cachorro-quente; Polenta; Omelete; Charuto; Purê
+e Rondelli; Steak tartare; Tortilha; Quesadilla; Guioza; Buraco quente; Mandioca; Vaca atolada; Pão; Crepe; Repolho; Madalena
mx_com_tomate
+r Macarrão; Omelete; Estrogonofe; Cachorro-quente; Risoto; Farofa; Pão; Panqueca; Nhoque; Peixe
+e Focaccia; Ceviche; Curry; Kebab; Espetinho; Esfiha; Pastel; Calzone; Kafta; Salsa; Sardinha; Sardella; Cuscuz
mx_comida_milho
+r Sorvete; Salada; Suco; Torta; Pastel; Salgadinho; Milho assado; Pudim; Farofa; Empada; Risoto; Pizza; Estrogonofe; Farinha; Picolé; Fandangos; Cheetos; Maisena; Salpicão
+e Mousse; Esquite; Whisky; Omelete; Quiche; Cookie; Panqueca; Xarope; Óleo; Cereal; Biju
mx_com_mandioca
+r Bobó; Pudim; Coxinha; Sopa; Torta; Carne seca; Sequilho; Broa; Goma; Cuscuz
+e Pastel; Feijão tropeiro; Croquete; Pizza; Barreado; Bolo podre; Casabe; Cocada
mx_com_carne_porco
+r Churrasco; Tender; Hambúrguer; Sanduíche; Carreteiro; Tutu; Pizza; Espetinho; Milanesa; Farofa; Banha
+e Guioza; Picadinho; Bolinho; Codeguim; Taco; Yakisoba; Rillettes; Salpicão; Patê; Pastel; Torta; Sopa
mx_com_carne_boi
+r Estrogonofe; Milanesa; Lasanha; Esfiha; Croquete; Bolonhesa; Sopa; Torta; Yakisoba; Baião de dois; Sanduíche
+e Ossobuco; Bourguignon; Tartare; Pizza; Bauru; Buraco quente; Risoto; Língua; Fígado; Moussaka; Bolinho; Fondue; Matambre; Iscas; Caldo

# ---- 24/12: 2ª rodada nas perguntas do dia a dia (outras 100 perguntas)
mx_sala_estar
+r Mesa; Luz; Relógio; Gente; Criança; Parede
+e Aquário; Sapateira; Incenso; Adega; Modem; Bíblia; Santo; Estátua; Lixeira
mx_caixa_ferramenta
+r Lápis; Fio; Durex; Machadinha; Espátula
+e Grampeador; Plaina; Compasso; Silicone; Fusível; Torquês
mx_primeiros_socorros
+r Remédio; Soro; Faixa; Agulha; Dorflex; Sabão; Aspirina
+e Torniquete; Bisturi; Cobertor térmico; Manual; Estetoscópio; Anti-inflamatório; Vaselina; Tipoia; Bombinha; Lenço; Água; Alfinete
mx_necessaire
+r Escova; Creme; Barbeador; Espelho; Lenço; Brinco; Tesoura
+e Óleo; Gel; Hidratante labial; Toalha; Bucha; Touca; Carregador; Fone; Iluminador; Xuxinha; Prendedor; Alicate de unha; Joia; Lente
mx_dentro_carro
+r Chave; Pano; Celular; Papel; Bolsa; Lenço; Dinheiro; Comida; Roupa; Cabo; Manual; Livro; Lanterna
+e Chupeta; Almofada; Maquiagem; Bíblia; Cigarro; Isqueiro; Chinelo; Biscoito; Farelo; Areia; Cartão
mx_falta_luz
+r Celular; Contar história; Ler; Violão; Comer; Brincar; Sombra na parede; Rádio; Carregador portátil; Sair de casa; Xingar; Gritar; Deitar
+e Olhar o disjuntor; Notebook; Olhar a janela; Falar com vizinho; Desligar os aparelhos; Pensar; Chorar; Cozinhar; Dominó; Ouvir música; Fogueira; Ligar a lanterna do celular; Acender vela
mx_antes_dormir
+r Ligar o despertador; Comer; Conversar; Namorar; Tomar leite; Pensar; Beijar os filhos; Chorar; Jogar videogame; Bocejar; Deitar; Passar fio dental
+e Ligar o ar-condicionado; Separar a roupa; Planejar o dia; Tirar os óculos; Tirar a dentadura; Abraçar; Jantar; Lavar a louça; Passar perfume; Colocar o lixo pra fora; Olhar o Instagram; Colocar meia; Fazer lição; Preparar a marmita; Dar comida pro cachorro; Passar repelente; Colocar aparelho; Colocar as crianças pra dormir
mx_triste_faz
+r Comer; Ouvir música; Ver filme; Ficar quieto; Conversar com amigo; Deitar; Abraçar; Passear; Tomar banho; Se isolar; Gritar; Comprar; Ler; Pensar; Mexer no celular; Reclamar; Brincar com o cachorro
+e Dançar; Quebrar coisas; Ver meme; Pintar o cabelo; Ver o mar; Ouvir sertanejo
mx_nervoso_faz
+r Comer; Brigar; Tomar remédio; Tomar chá; Quebrar coisas; Dormir; Correr; Caminhar; Bater porta; Reclamar; Ouvir música; Falar palavrão
+e Vomitar; Desmaiar; Rir; Chutar; Socar a parede; Estourar plástico bolha; Arrancar cabelo; Discutir; Terapia; Franzir a testa; Fechar a cara; Tomar água com açúcar; Piscar; Academia
mx_servico_salao
+r Esmalte; Reflexo
+e Drenagem; Alongamento de unha; Alongamento de cílios; Ombré hair; Californiana; Tonalização; Cera; Secar; Hidratar; Penteado de noiva; Banho de lua; Barboterapia; Risquinho
mx_faz_banco
+r Pegar empréstimo; Fila; Tirar extrato; Fechar conta; Trabalhar
+e Recarga; Bolsa Família; Cadastrar biometria; Guardar dinheiro; Financiar casa; Conferir extrato; Conversar; Trocar moeda
mx_faz_parque
+r Descansar; Patinar; Dormir; Comer; Sentar; Ver a natureza; Respirar ar puro; Dar comida pros pombos; Beber água
+e Subir em árvore; Observar pássaros; Pique-pega; Pular corda; Capoeira; Basquete; Festa de aniversário; Beijar; Ensaio de fotos; Rolar na grama; Dançar; Cantar
mx_faz_shopping
+r Jogar; Ir ao banheiro; Paquerar; Subir escada rolante; Brincar; Tirar foto; Trocar roupa; Sentar; Conversar; Comprar sapato; Conhecer o Papai Noel; Tomar milkshake; Ver filme
+e Descansar; Andar de elevador; Aproveitar o ar-condicionado; Perder o carro; Patinar no gelo; Pedir desconto; Provar perfume; Levar as crianças; Esperar
mx_interior
+r Cavalo; Vaca; Gente sentada na calçada; Vizinho; Paz; Casa; Árvore; Boi; Trator; Cachorro; Posto; Ar puro; Estrela; Charrete; Botequim; Idoso; Roça; Moto; Sino
+e Açude; Milharal; Mato; Baile; Banda; Caipira; Dominó; Café coado; Pracinha; Coronel; Chafariz; Poeira; Galo; Sapo; Grilo; Queijo; Serenata; Quadrilha; Cavaleiro
mx_cidade_grande
+r Carro; Gente; Loja; Escola; Faculdade; Moto; Rua; Supermercado; Luz; Trem; Pressa; Farmácia
+e Elevador; Bicicleta; Igreja; Radar; Helicóptero; Buraco; Estacionamento; Estação; McDonald's; Desigualdade; Emprego; Prefeitura; Asfalto; Passarela; Calçada; Solidão; Loja 24 horas; Rio poluído
mx_montanha_tem
+r Cabra; Mato; Floresta; Animal; Terra; Flor; Pássaro; Esqui; Altura; Sol; Cobra; Cruz
+e Ar puro; Escalada; Casa; Monge; Túnel; Estrada; Abismo; Pé-grande; Falta de ar; Grama; Onça; Macaco; Coelho; Rapel; Parapente; Turista; Ouro; Cascata; Observatório; Castelo; Ovelha; Placa; Raposa; Fóssil; Falcão
mx_deserto_tem
+r Raposa; Aranha; Rato; Morte; Caveira; Solidão
+e Turista; Jipe; Céu azul; Seca; Rali; Lagartixa; Noite fria; Poeira; Tapete voador; Gênio; Lâmpada mágica; Aladim; Aeroporto; Erva seca; Coruja; Avião caído; Cabra; Tribo; Estrada; Arqueólogo
mx_ilha_deserta
+r Família; Biquíni; Chinelo; Colchão; Televisão; Arma; Isca
+e Espelho; Martelo; Prego; Avião; Helicóptero; Arroz; Abridor de lata; Guarda-sol; Remo; Jangada; Copo; Caixa de som; Balde; Dinheiro; Netflix
mx_rio_tem
+r Cobra; Planta; Camarão; Folha; Tronco; Árvore; Pneu; Peixe-boi
+e Arraia; Poraquê; Caracol; Sanguessuga; Mergulhador; Leito; Espuma; Ouro; Garimpo; Garrafa; Jet ski; Seixo; Barro; Castor; Caramujo; Musgo; Lodo; Hipopótamo; Marreco; Cascata; Oferenda
mx_polo_norte
+r Raposa; Lobo; Mar; Água; Peixe; Vento; Casaco; Duende; Cachorro; Navio; Coelho; Bota; Coruja; Noite longa; Caverna de gelo
+e Barraca; Urso; Submarino; Trenó de cães; Silêncio; Avião; Base militar; Barco; Tempestade; Turista; Bacalhau; Salmão; Petróleo; Gaivota; Lua; Estrela
mx_ilha_tropical
+r Peixe; Tartaruga; Turista; Hotel; Onda; Prancha; Água cristalina; Flor; Floresta; Gaivota; Fruta; Casal; Surfista; Pedra; Lagarto; Cadeira de praia; Trilha; Lagoa; Jet ski; Pescador
+e Colar havaiano; Jangada; Caverna; Bar; Canoa; Cobra; Aeroporto; Spa; Piscina; Quiosque; Massagem; Arraia; Baía; Chuva; Vento; Recife; Bicicleta; Bananeira; Camaleão
mx_zoo_tem
+r Visitante; Família; Guarda; Comida; Funcionário; Gaiola; Grama; Turista; Escola; Segurança; Flor; Planta; Cheiro ruim; Souvenir; Restaurante
+e Mamadeira; Balão; Palmeira; Terrário; Quiosque; Passarela; Monitor; Pedalinho; Folha; Bilhete; Cocô; Muro; Uniforme
mx_usa_cabeca
+r Óculos; Fone; Brinco; Flor; Xuxinha; Headset; Bobes; Trança; Pente; Piercing
+e Mega hair; Auréola; Chifre; Prendedor; Lanterna; Kufi; Orelha de coelho; Gel; Óculos de sol; Óculos VR; Curativo; Turbante de toalha; Máscara de solda; Tapa-olho
mx_usa_pescoco
+r Travesseiro de viagem; Perfume; Fone; Cruz; Guia; Tatuagem; Óculos; Pérola
+e Gola alta; Protetor solar; Rosário; Xale; Almofada; Chave; Cobra; Figa; Capa; Creme; Emplastro; Piercing; Headphone; Celular; Faixa; Guizo; Dente de tubarão; Placa de identificação; Olho grego; Jabô
mx_roupa_festa
+r Bolsa; Joia; Saia; Luva; Sandália; Calça social; Macacão; Batom; Lenço; Chapéu; Casaco de pele
+e Cartola; Sobretudo; Bengala; Boá; Broche; Sapato; Salto; Blusa de seda; Bolero; Corpete; Corselet; Body; Diamante; Pérola; Presilha; Mule; Sapatilha; Meia; Peruca; Óculos; Cropped; Kimono; Pingente; Máscara
mx_roupa_praia
+r Bolsa; Vestido; Camisa; Roupa de mergulho; Saia; Colar; Sacola
+e Short jeans; Tanga; Colete salva-vidas; Brinco; Macaquinho; Kaftan; Pareô; Touca; Lycra; Bata; Alpargata; Biquíni cortininha; Tiara; Óculos; Bolsa de palha; Sainha; Tomara que caia; Piercing; Miçanga
mx_cinza
+r Cabelo; Prata; Rua; Gato; Carro; Coelho; Terno; Dia de chuva; Ovelha; Metal; Tênis; Computador
+e Totoro; Navio; Guaxinim; Lousa; Robô; Teia de aranha; Hulk cinza; Pernalonga; Garça; Fuligem; Areia; Tinta; Saco de lixo; Avestruz; Alien; Canguru; Lixeira; São Paulo; Dumbo; Âncora; Tijolo; Piso; Bueiro
mx_dourado
+r Estrela; Relógio; Cabelo; Peixe; Dente; Papel de presente; Vestido; Sapato; Chave; Mico-leão-dourado; Azeite; Estrela de xerife
+e Homem de Ferro; Vela; Cruz; Pirita; Enfeite; Trono; Violino; Unha; Esmalte; Besouro; Óculos; Bandeja; Talher; Celular; Máscara; Grammy; Bala; Espada; Cavaleiro do Zodíaco
mx_prateado
+r Anel; Colar; Carro; Aliança; Medalha; Cinto; Geladeira; Ferro; Taça; Cabelo; Disco voador; Bisturi; Algema
+e Zíper; Fita; Fivela; Apito; Bola de discoteca; Bola de Natal; Flauta; Microfone; Sino; Bicicleta; Botão; Capacete; Antena; Martelo; Cruz; Papel de bombom; Satélite; Alicate; Copo; Câmera; Pilha; Dobradiça
mx_colorido
+r M&M; Peixe; Roupa; Brinquedo; Jardim; Guarda-chuva; Granulado; Glitter; Uno; Desenho; Livro infantil; Aquário; Tapete; Festa; Semáforo; Bola; Colcha de retalhos
+e Miçanga; Slime; Chiclete; Bolo; Cocar; Caleidoscópio; Adesivo; Biquíni; Pena; Uniforme de goleiro; Romero Britto; Havaianas; Post-it; Pintura; Paleta de maquiagem; Teclado gamer; LED; Bambolê; Google; Restart; Pop It; Quarto de criança
mx_peludo
+r Aranha; Cavalo; Rato; Tony Ramos; Orelha; Braço; Costas; Cabra; Guaxinim
+e Tarântula; Preguiça; Boi; Vaca; Burro; Alce; Bode; Pé de Hobbit; Primo It; Wolverine; Homem das cavernas; Toupeira; Morcego; Gorro; Vassoura; Escova; Milho; Hiena; Capivara; Pônei; Mofo; Alf; Colcha; Unicórnio
mx_escorregadio
+r Chão encerado; Shampoo; Banheira; Piso; Ladeira; Pista de patinação; Alga; Banheiro; Lodo
+e Água; Ostra; Mármore; Porcelanato; Pista molhada; Maionese; Sashimi; Cachoeira; Gordura; Futebol de sabão; Verniz; Amaciante; Banha; Macarrão; Manga; Sorvete; Ovo
mx_gaveta_bagunca
+r Papel; Fio; Cabo; Fita; Martelo; Barbante; Cartão; Foto; Óculos; Relógio; Celular velho; Baralho; Brinquedo; Fone
+e Bilhete; Papel de presente; Adesivo; Lixa; Calculadora; Percevejo; Caderno; Batom; Carta; CD; Extensão; Tomada; Adaptador; Lâmpada; Corretivo; Conta velha; Receita; Brinco; Pente; Lixo; Dedal; Documento; Estilete; Laço; Corda; Panfleto
mx_embaixo_sofa
+r Lixo; Bola; Comida; Pelo; Osso; Baralho; Tapete; Sujeira; Fio; Ácaro; Sandália
+e Fone; Elástico; Presilha; Grampo; Clipe; Chupeta; Cotonete; Isqueiro; Ração; Escorpião; Almofada; Cartão; Colchão; Presente; Diário; Chão; Unha; Amendoim; Carta; Traça; Mosca; Tomada; Bolinha de papel; Mordedor
mx_duro
+r Cabeça; Plástico; Tábua; Porta; Azulejo; Ouro; Trabalho; Vida; Casca; Banco de igreja; Crânio
+e Joelho; Cotovelo; Poste; Muro; Bola de gude; Cadeado; Panela; Faca; Barra de chocolate; Torrone; Coração; Trilho; Calçada; Ônix; Lápis; Capô; Quina da mesa; Carbono; Tungstênio; Bronze; Cano; Escada; Queijo parmesão; Músculo; Lego
mx_mole
+r Geleia; Banana; Pão; Sorvete; Massa; Queijo; Chiclete; Borracha; Tomate; Cobertor; Sofá; Nuvem; Pano; Macarrão; Abacate; Nhoque; Meia; Manga; Brigadeiro
+e Preguiça; Lábio; Caramujo; Areia movediça; Lençol; Pele; Danone; Gordura; Mochi; Tofu; Balão; Caracol; Larva; Biscoito molhado; Pão de queijo; Molusco; Cola; Pasta de dente; Cama; Tapete; Carne; Peixe; Bala; Prova fácil; Toalha; Maria-mole; Fini; Silicone; Corpo mole; Pastel; Uva; Lagarta; Moleza
mx_adolescente
+r Namorar; Dormir muito; Bagunça; Fone; Quarto fechado; Ficar no quarto; Vergonha; Amigos; Chorar; Puberdade; Reclamar; Chulé; Paixão; Funk; Mentira
+e Barba nascendo; Hormônio; Free Fire; Chegar tarde; Cara fechada; Comer muito; Ficante; Perfume forte; Pijama; Trancar a porta; Desodorante
mx_coisa_de_pai
+r Contar piada ruim; Dar bronca; Buscar na escola; Jogar bola; Usar chinelo com meia; Dar dinheiro; Dar conselho; Abraçar; Reclamar; Quando eu tinha a sua idade; Pagar conta; Não sou sócio da companhia de luz; Cortar a grama; Matar barata; Tomar café; Abrir pote; Acordar cedo; Brincar; Dar carona; Falar alto; Já volto
+e Soltar pum; Coçar a barriga; Jogar o filho pro alto; Trocar lâmpada; Trocar pneu; Montar móvel; Levar mala; Segurar a bolsa da mãe; Ouvir rock antigo; Pentear o bigode; Fazer trilha; Perguntar quem vai; Ameaçar tirar o celular; Esquecer aniversário; Comprar ferramenta; Vai dar certo; Eu avisei; Tá achando que dinheiro dá em árvore; Conferir se trancou a porta; Mexer no carro; Guardar parafuso
mx_gripado_faz
+r Tomar chá; Repousar; Tomar mel; Se cobrir; Ver TV; Lavar o nariz; Soro; Comer fruta
+e Fungar; Pedir colo; Chamar a mãe; Usar cachecol; Chocolate quente; Canela; Papel higiênico no nariz; Não ir à escola; Respirar pela boca; Resfenol; Rezar; Comer; Água com açúcar
mx_desculpa_atraso
+r Acordei tarde; Fila; Reunião; Esqueci; Estava no banho; Minha mãe; Não achei vaga; Semáforo; Falta de gasolina; Morreu alguém; Problema em casa
+e Protesto; Esqueci o documento; Tive que voltar; Assalto; Fui assaltado; Sapato quebrou; Banheiro; Cachorro doente; Fui ajudar uma velhinha; Fui deixar o filho na escola; Bati o carro; Alergia; Multa; Bateria acabou; Manifestação; Não passou ônibus; Porta emperrou
mx_vizinho_chato
+r Reclamar; Fofocar; Brigar; Gritar; Pedir emprestado; Bater porta; Fazer barulho; Espionar; Olhar pela janela; Chamar a polícia; Estacionar na minha vaga; Pegar o Wi-Fi; Tocar a campainha; Dar palpite; Martelar; Interfonar; Tocar bateria; Falar alto; Se meter na vida dos outros; Colocar funk; Soltar fogos; Furar a bola; Não dar bom dia; Bater no teto
+e Pular o muro; Jogar bola; Roubar jornal; Furar pneu; Mudar móvel de lugar; Varrer sujeira pra porta do outro; Queimar lixo; Criar galinha; Regar a planta e molhar embaixo; Usar secador de madrugada; Mandar mensagem no grupo; Aspirador de madrugada; Deixar lixo no corredor; Mexer nas plantas; Colocar pagode; Rezar alto; Sentar na calçada; Reclamar do barulho
mx_whatsapp_grupo
+r Foto; Fofoca; Vídeo; Convite; Aniversário; Emoji; Tia; Feliz Natal; Mensagem religiosa; Marcar churrasco; Notícia; Ligação; Combinar festa; Mensagem de voz; Gif; Reclamação; Amém; Reencaminhar; Link
+e Pedir Pix; Áudio de cinco minutos; Mandar mensagem errada; Trocar a foto do grupo; Remover alguém; Áudio sem querer; Vídeo de bichinho; Propaganda; Pedir voto; Rifa; Vender coisa; Digitar errado; Lembrete; Remédio caseiro; Futebol
mx_tem_tampa
+r Copo; Shampoo; Ralo; Lente de câmera; Frasco; Detergente; Pen drive; Refrigerante; Caçarola
+e Piscina; Churrasqueira; Fogão; Azeite; Travessa; Sarcófago; Tambor; Aquário; Tinta; Porta-malas; Bebedouro; Pirex; Maionese; Tubo de ensaio
mx_tem_rabo
+r Guaxinim
+e Mico-leão-dourado; Touro; Pônei; Salamandra; Gerbil; Pangolim; Ratazana; Coiote; Panda-vermelho; Girino; Axolote
mx_tem_bico
+r Pomba; Caneta; Pintinho
+e Andorinha; Marreco; Quero-quero; Rolinha; Seriema; Tuiuiú; Emu; Maçarico; Jacu; Tico-tico; Grou; Íbis; Curió; Golfinho; Lamparina; Garrafa; Copo de bebê; Pingu
mx_tem_espinho
+r Buganvília; Coroa de Jesus; Pitaya; Bardana; Bromélia
+e Tucum; Pupunha; Jurema; Joá; Palmeira; Limão; Laranja; Azevinho; Rambutã; Lagarta; Bagre; Mandi; Berinjela; Castanha; Aroeira; Pau-brasil; Unha-de-gato; Amoreira; Aloe vera; Mimosa; Dormideira
mx_tem_alca
+r Vestido; Caixão; Blusa; Carrinho; Violão; Guitarra; Isopor; Camiseta; Caixa de som; Top; Bandeja
+e Sanfona; Sandália; Camisola; Cropped; Colete; Lampião; Mamadeira; Saco de boxe; Kettlebell; Bolsa de água quente; Colete salva-vidas; Tacho; Cantil; Baú; Caixa organizadora
mx_tem_buraco
+r Rua; Parede; Orelha; Dente; Pneu; Roupa; Terra; Pão; Biscoito; Bambolê; Macarrão; Calça jeans
+e Crocs; Dedal; Osso; Papel de fichário; Canudo; Cano; Caixa de som; Tijolo; Vulcão; Poro; Espaço; Vaso de planta; Miçanga; Fone; Telha; Boia; Camisa; Escumadeira; Rolo de papel higiênico; Caçapa; Oboé; Cratera; Apontador
mx_tem_fio
+r Fone; Roupa; Aspirador; Faca; Violão; Tomada; Teia; Rádio; Controle; Navalha; Espada; Bordado; Aparelho dental
+e Chuveiro; Carretel; Máquina de costura; Teleférico; Árvore de Natal; Tecido; Elevador; Disjuntor; Lustre; Forno; Fogão; Motosserra; Alarme; Projetor; Tear; Harpa
mx_estoura
+r Fogos; Botijão; Refrigerante; Guerra; Garrafa; Caldeira; Tímpano
+e Apêndice; Adutora; Bolsa d'água; Piscina inflável; Botão da calça; Airbag; Mamona; Hidrante; Calo; Colchão inflável; Conta de luz; Radiador; Spray; Cartão de crédito; Pastel; Linguiça; Pólvora; Supernova; Petardo; Saco de pipoca
mx_precisa_chave
+r Casa; Correio; Bicicleta elétrica; Quarto; Máquina; Jaula; Avião; Tesouro; Caixinha de música; Castelo; Porta-luvas; Fechadura; Geladeira
+e Escola; Sala; Piano; Porta de aço; Van; Kart; Fase de videogame; Vitrine; Máquina de refrigerante; Cemitério; Carrinho de golfe; Patinete; Sala secreta; Masmorra; Trava de volante
mx_tem_corda
+r Relógio; Baixo; Alpinista; Slackline; Bombeiro; Caixinha de música; Marinheiro
+e Brinquedo de corda; Pescador; Esqui aquático; Escada; Motosserra; Cortador de grama; Tenda; Cítara; Ginástica rítmica; Crossfit; Jangada; Montanhista; Relógio cuco; Lira; Alaúde; Procissão do Círio; Moletom; Banana boat; Kitesurf; Arapuca
mx_corta
+r Vidro; Alicate; Cabeleireiro; Liquidificador; Papel sulfite; Açougueiro
+e Fio dental; Cisalha; Espelho quebrado; Linha; Faca elétrica; Garrafa quebrada; Plasma; Maçarico; Cirurgião; Alfaiate; Jardineiro; Barbeiro; Sabre de luz; Caranguejo; Lenhador; Peixeira; Tupia; Podão; Ceifador; Gume; Abridor de lata; Folha
mx_mede
+r Colher; Xícara; Metro; Passo; Palmo; Pé; Mão; Fita; Litro; Teste; Olho; Calculadora; Satélite; Quilo; Laser; Quilômetro
+e Aplicativo; Celular; Goniômetro; Escala Richter; Oscilômetro; Sonar; Nota; Densímetro; Manômetro; Dosador; Podômetro; Caneca; Barbante; Bomba de gasolina; Polegada; Milha; Trigonometria; Tacômetro; Dinamômetro; Ultrassom
mx_esquenta
+r Computador; Panela; Verão; Febre; Carro; Areia; Chapa; Roupa
+e Mão; Banho; Bolsa térmica; Banco do carro; Cama; Deserto; Ferro; Fósforo; Videogame; Lã; Cachorro; Gato; Incubadora; Chimarrão; Clima; Conhaque; Uísque; Soldador; Laje; Escapamento; Caldeira; Vapor; Banheira; Rechaud; Fritadeira; Cera; Fondue
mx_afunda
+r Barco; Martelo; Avião; Metal; Mármore; Aço; Bigorna; Canoa; Moto; Chuteira; Computador; Roupa molhada; Geladeira; Brinco
+e Bala; Dente; Dado; Tesoura; Alicate; Lata; Televisão; Caminhão; Ônibus; Biscoito no café; Barra de ferro; Estátua; Colar; Bote furado; Peso; Alumínio; Cobre; Granito; Pérola; Coral; Notebook; Fogão; Anzol; Trator
mx_carteira_tem
+r Papel; Documento; Nota; Receita; Extrato; Figurinha; Lembrança; Carta; Foto do filho; Habilitação; Boleto
+e Nota de dois reais; Trevo; Selo; Ficha; OAB; Reservista; Certidão; Patuá; Anel; Aliança; Medalha; Ticket; Carteira de vacinação; Nota de cem; Nota rasgada; Papel de bala; Cartão de crédito da mãe; Documento do carro
mx_garagem_tem
+r Lixo; Carrinho; Tinta; Brinquedo; Luz; Chave; Extintor; Teia de aranha; Cadeira; Mesa; Lavadora; Tomada; Tapete
+e Freezer; Rede; Barco; Estante; Compressor; Bomba de ar; Lona; Cimento; Corda; Livro velho; Computador velho; Televisão velha; Jornal; Jet ski; Lagartixa; Regador; Planta; Tralha; Saco de lixo; Colchão; Botijão; Capacete; Rampa; Ralo; Saco de boxe; Isopor; Triciclo; Bebê conforto; Porta; Janela; Parede; Calota; Capa de carro; Boneca
mx_porta_malas
+r Caixa; Cachorro; Brinquedo; Bolsa; Sapato; Instrumento; Colchão; Travesseiro; Comida; Churrasqueira; Patins; Supermercado; Cadeira; Galão de água; Sacola
+e Som; Escada; Bebida; Pneu; Uniforme; Chuteira; Taco de golfe; Boia; Feira; Fruta; Caixa de ferramentas; Ração; Kit gás; Material escolar; Livro; Casaco; Balde; Vassoura; Fralda; Marmita; Bolo; Botijão; Berço; Drone; Máquina fotográfica; Muda de roupa; Bagunça
mx_sotao_porao
+r Foto; Livro; Bicicleta; Colchão; Televisão velha; Disco; Cadeira; Lembrança; Documento; Sapato; Espelho; Tapete; Tralha; Tinta; Vela; Lanterna; Jornal; Revista; Instrumento; Bola; Ventilador; Relógio; Cobertor; Escada; Gaiola
+e Rádio; Vitrola; Jogo; Cortina; Caixa de papelão; Caderno; Carvão; Barraca; Prancha; Piscina inflável; Quinquilharia; Bíblia; Chapéu; Brinquedo; Roupa de bebê; Penico; Vaso; Armário; Mesa; Lâmpada; Piano; Guitarra; Extensão; Pneu; Pá; Boneco; Moldura; Tábua Ouija; Porta-retrato; Cabide; Guarda-chuva; Geladeira velha
mx_despensa_tem
+r Enlatado; Leite; Milho; Bolacha; Tempero; Papel higiênico; Lata; Pote; Maisena; Pão; Suco; Detergente; Sabão; Pipoca
+e Produto de limpeza; Farofa; Azeitona; Palmito; Fósforo; Barra de cereal; Adoçante; Leite de coco; Sopa; Farinha de rosca; Esponja; Banana; Abóbora; Linhaça; Chia; Quinoa; Rapadura; Nutella; Bolo pronto; Canjica; Carvão; Água de coco; Suco em pó; Tang; Potes vazios
mx_varanda_tem
+r Janela; Porta; Roupa; Poltrona; Brinquedo; Parapeito; Piso; Casinha de cachorro; Lixeira; Comedouro; Ralo
+e Mosquito; Cadeira de praia; Telescópio; Binóculo; Piscina inflável; Fonte; Teto; Frigobar; Cooler; Skate; Areia de gato; Pote de ração; Papagaio; Gerânio; Manjericão; Espada-de-são-jorge; Jiboia; Cadeira de vime; Muro; Escada; Carrinho de bebê; Trepadeira; Teia de aranha; Lagartixa; Ninho; Mesa de plástico; Santo; Sino; Torneira; Tomada
mx_lanchonete_tem
+r Mesa; Cadeira; Sanduíche; Café; Copo; Geladeira; Pizza; Esfiha; Cliente; Lixeira; Tapioca
+e Televisão; Banheiro; Liquidificador; Espremedor; Sachê; Croissant; Ovo cozido; Bacon; Alface; Tomate; Queijo; Presunto; Gelo; Avental; Touca; Cozinheiro; Preço; Gorjeta; Brinde; Chá; Achocolatado; Catupiry; Nuggets; Onion rings; Wi-Fi; Freezer; Sal; Açúcar; Adoçante; Garfo; Faca; Brigadeiro; Picolé; Marmita; Bolinho; Churros; Energético; Cookie; Donut; Panqueca; Comanda; Senha
mx_maternidade
+r Roupa; Mala; Luva; Sabonete; Calcinha; Shampoo; Perfume; Roupão; Escova de cabelo; Bolsa; Creme; Laço
+e Dinheiro; Comida; Pente; Berço; Identidade; Plano de saúde; Carteirinha; Almofada; Bomba de leite; Terço; Óleo; Condicionador; Prendedor de cabelo; Chuquinha; Termômetro; Filmadora; Tripé; Caderno; Certidão; Máscara; Playlist; Casaco; Toalhinha; Pulseira; Brinco; Papel higiênico; Sacola; Naninha
mx_formatura_tem
+r Vestido; Comida; Homenagem; Dança
+e Balão; Garçom; Mesa; Hino; Cerimonialista; Confete; Buzina; Gravata; Lembrancinha; Luz; Drink; Comissão; Álbum; Alívio; Orgulho; Fogos; Cartaz; Formando
mx_da_vergonha
+r Peidar; Esquecer o nome; Mandar mensagem errada; Arrotar; Mãe gritando; Errar o nome; Foto antiga; Ficar pelado; Vomitar; Dar tchau pra pessoa errada; Parabéns no restaurante; Meleca; Áudio vazado
+e Voz gravada; Ser zoado; Apresentar trabalho; Pedir dinheiro; Meia furada; Desodorante vencido; Entupir o vaso; Empurrar porta de puxar; Serenata; Apelido; Ser pego mentindo; Babar; Roncar; Falar errado; Pisar no pé; Paquerar; Etiqueta na roupa; Câmera ligada; Errar a letra; Piada sem graça; Ser demitido; Brasil 7 a 1
mx_mentira_comum
+r Li os termos de uso; Tô a caminho; Amanhã eu começo; Segunda começo a dieta; Já escovei os dentes; Acabou a bateria; Não foi nada; Estudei; Não tenho dinheiro; Idade; Vou te pagar; Tá linda; Só vou dar uma olhada; Não comi; O cachorro comeu; Vou dormir; Não estou chorando; Eu te ligo; Não vou contar pra ninguém
+e Foi sem querer; Tô sem internet; Tomei banho; Lavei as mãos; Tava no silencioso; Não lembro; Não conheço; Li o livro; Vai ficar tudo bem; Inglês fluente; Trânsito; Não doeu; Não quero nada; Não sou ciumento; Você não engordou; Minha mãe não deixou; Pode falar que tô ouvindo; Tô ocupado; Eu entendi; Não tô com sono; Você é o primeiro; Na volta a gente compra; O problema não é você sou eu; Foi o gato; Vou pensar; Cancelei; Tô na reunião; Somos só amigos; Não ronco; Ligação caiu
mx_promessa_ano
+r Arrumar emprego; Beber água; Trocar de emprego; Ficar rico; Ser feliz; Mudar de vida; Tirar carteira; Parar de comer doce; Ficar mais com a família; Perdoar; Ser uma pessoa melhor
+e Aprender violão; Trabalhar menos; Reciclar; Parar de reclamar; Parar de mentir; Ficar forte; Visitar os pais; Cuidar da pele; Ser mais organizado; Não brigar; Amar mais; Estudar mais
mx_sonho_comum
+r Morrer; Correr sem sair do lugar; Água; Pessoa morta; Mar; Beijar alguém famoso; Cachorro; Fogo; Se atrasar; Cemitério; Onda gigante; Viajar
+e Elevador; Formatura; Rato; Palhaço; Extraterrestre; Vampiro; Velório; Ser rico; Lobo; Tornado; Leão; Paralisia; Esquecer a roupa; Não achar o banheiro; Falar em público
mx_saudade_de
+r Avó; Escola; Não pagar boleto; Bala; Videogame; Amigos; Boneca; Comida da mãe; Colo; Professora; Subir em árvore; Chiclete; Dente de leite; Não ter preocupação; Brinquedo; Balanço; Festa de aniversário; Parquinho; Carrinho; Família reunida
+e Gibi; Cachorro; Kinder ovo; Guarda-chuvinha de chocolate; Mesada; Primeiro beijo; Álbum da Copa; Lego; Rouba-bandeira; Acampar; Quintal; Pai; Turma da Mônica; Pula-pula; Autorama; Barbie; Ursinho; Livro; Cantiga; Dormir no carro; Mamadeira; Chupeta; Cinema; Circo; Tia da cantina; Carnaval; Educação física
mx_escondido
+r Mexer no celular; Peidar; Comer; Ver o celular do outro; Dançar; Ver filme; Mentir; Falar com o ex; Comprar presente; Xixi na piscina; Espiar; Falar mal dos outros; Sair de casa; Tomar sorvete
+e Beber leite na caixa; Usar a escova do outro; Jogar comida fora; Jogar no bicho; Mandar mensagem; Furar dieta; Fazer cirurgia plástica; Procurar emprego; Pesquisar sintoma; Dar comida pro cachorro; Ouvir sertanejo; Fazer dívida; Tomar remédio; Entrar sem pagar; Fazer xixi no banho; Ver BBB; Espionar; Faltar ao trabalho; Comer o lanche do colega; Experimentar maquiagem; Ouvir conversa; Usar o perfume da mãe; Sair com amigos
mx_grita
+r Eu te amo; Vai; Não; Sai; Aleluia; Olha o ovo; Vem; Tá na mesa; Volta aqui; Independência ou morte; Bravo; Aí sim; Amém; Acorda; Chega
+e Banzai; Brasil; Yeah; Deus; É tetra; Desce daí; Hexa; Vai Corinthians; Mengo; Timão; Greve; Abaixo a ditadura; Ei; Oba; Yes; Eba; Quem é; Ordem no tribunal; Olha a cobra; Geronimo; Senta; Liberdade; Ui; Tira o pé do chão; Ih; Olé; Pare o ônibus
mx_torcedor_faz
+r Gritar; Usar a camisa; Comemorar gol; Abraçar; Buzinar; Soltar fogos; Tocar bateria; Reclamar; Comer pipoca; Aplaudir; Beijar o escudo; Discutir; Fazer promessa; Viajar; Colocar bandeira na janela; Tatuar o escudo; Tirar a camisa
+e Ser sócio; Comer cachorro-quente; Quebrar TV; Balançar bandeira; Apitar; Pedir a demissão do técnico; Pagar promessa; Usar cueca da sorte; Colecionar figurinha; Torcer; Vibrar; Bater tambor; Chegar cedo; Pedir pênalti; Bater boca; Ajoelhar; Assistir no bar; Passar mal; Xingar no Twitter; Levar o filho; Acender vela; Vestir o cachorro com a camisa; Esperar no aeroporto; Ver replay; Gritar na janela
mx_faz_academia
+r Correr; Levantar peso; Alongar; Tirar foto; Descansar; Luta; Puxar ferro; Olhar no espelho; Barra; Pagar mensalidade; Caminhar
+e Mexer no celular; Se machucar; Pedir ajuda; Bater papo; Elevação pélvica; Cadeira flexora; Se pesar; Respirar; Contar repetição; Aquecer; Fazer amizade; Postar; Cansar; Crucifixo; Ficar com dor; Fingir que treina; Secar o suor; Olhar os outros
mx_faz_fila
+r Dormir; Pensar; Olhar em volta; Esperar; Cantar; Brincar; Balançar a perna; Assobiar; Tomar café; Cochilar; Jogar Candy Crush
+e Planejar o dia; Escutar conversa dos outros; Responder e-mail; Ler placa; Tricotar; Andar; Cutucar o nariz; Estudar; Coçar a cabeça; Contar azulejo; Jogar baralho; Sair pra ir ao banheiro; Discutir; Dançar; Batucar; Organizar a bolsa; Contar dinheiro; Pagar conta; Sorrir; Abraçar; Beijar; Ouvir áudio; Desenhar; Fazer lista; Dar lugar pro idoso; Meditar
mx_faz_onibus
+r Dar lugar; Vender bala; Brigar; Reclamar; Pensar; Se espremer; Empurrar; Pedir dinheiro; Cantar; Falar ao telefone; Descer; Se maquiar; Ver vídeo; Passar mal; Vomitar; Peidar; Ouvir funk sem fone; Tocar violão
+e Beijar; Namorar; Escutar conversa; Olhar o celular do outro; Dar bom dia ao motorista; Segurar bolsa dos outros; Correr atrás do ônibus; Bater a cabeça no vidro; Mascar chiclete; Bocejar; Pedir informação; Esperar; Espirrar; Tossir; Esquecer o guarda-chuva; Ler notícia; Mandar áudio; Responder mensagem; Fazer amizade; Xingar o motorista; Descansar; Tirar foto; Fazer crochê; Desembarcar; Olhar os outros; Dormir no ombro do outro; Procurar o cartão; Contar moeda; Dividir o fone
mx_faz_show
+r Ligar a lanterna do celular; Empurrar; Desmaiar; Fila; Fazer live; Levantar cartaz; Curtir; Pegar autógrafo; Abraçar; Jogar roupa no palco; Acampar; Aplaudir; Se perder dos amigos; Vaiar; Invadir o palco; Namorar; Acender isqueiro; Pagar caro
+e Balançar os braços; Trabalhar; Fazer amizade; Passar mal; Pedir água; Pedir em casamento; Tietar; Tocar; Fotografar; Jogar água; Rebolar; Jogar flor; Ver a banda; Usar óculos escuros; Reclamar do som; Carregar bandeira; Mandar áudio pro ex; Ligar pra amiga; Errar a letra; Ir embora antes; Selfie
mx_ganha_loteria
+r Pedir demissão; Guardar; Comprar uma mansão; Abrir empresa; Gastar; Comprar iate; Comprar roupa; Comprar jatinho; Aposentar; Dividir; Ficar quieto; Churrasco; Celular novo; Casar; Construir; Chorar; Gritar; Colocar no banco; Dar pros pais; Comprar um time; Contratar segurança
+e Desmaiar; Morar na praia; Adotar cachorros; Estudar; Contratar empregada; Mudar de nome; Comprar moto; Carro pro pai; Comprar helicóptero; Comprar lancha; Reformar a casa; Contratar cozinheiro; Comprar cavalo; Comprar videogame; Mandar o chefe embora; Comprar a empresa; Comprar Bitcoin; Escola pros filhos; Agradecer a Deus; Comprar bolsa; Ficar com medo; Comprar supermercado inteiro; Spa; Ter filhos; Comprar cobertura
mx_se_aluga
+r Roupa; Vestido; Sala; Cadeira; Brinquedo; Caçamba; Vaga; Campo; Hotel; Trailer; Cadeira de praia; Guarda-sol
+e Consultório; Kart; Freezer; Banheiro químico; Mesa de sinuca; Karaokê; Máquina de fumaça; Snorkel; Roupa de mergulho; Estúdio; Instrumento; Piano; Violão; Castelo; Ilha; Teatro; Estádio; Triciclo; Quitinete; Ponto comercial; Aquecedor; Purificador de água
mx_paga_todo_mes
+r Telefone; Carro; Creche; Imposto; Boleto; Cartão; Mensalidade; INSS; Empregada; Inglês
+e Dentista; Plano dental; Van escolar; Natação; Personal; Funerária; PS Plus; MEI; Vale-refeição; Assinatura; Taxa de lixo; Hipoteca; Pilates; Aulas de música; Convênio; Hospedagem de site; Manutenção do aparelho; Sem Parar; Sindicato
mx_se_conserta
+r Roupa; Fone; Tela; Elevador; Rua; Controle; Chinelo
+e Vaso sanitário; Batedeira; Air fryer; Fio; Salto; Rádio; Caixa de som; Impressora do trabalho; Bebedouro; Semáforo; Escada rolante; Ônibus; Metrô; Trem; Máquina de costura; Suspensão; Teclado; Mouse; HD; Câmera; Drone; Patinete; Aliança; Joia; Dentadura; Asfalto; Barco; Avião; Exaustor; Cadeado; Catraca; Cafeteira; Torradeira; Escada; Bomba d'água
mx_se_acende
+r Celular; Semáforo; Vaga-lume; Sabre de luz
+e Painel; Seta; Flash; LED; Aquecedor; Boca do fogão; Dinamite; Traque; Giroflex; Tênis de luzinha; Chama; Fornalha; Farolete
mx_planta_horta
+e Cúrcuma; Lentilha; Peixinho; Endro; Estragão; Arruda; Lavanda; Rúcula selvagem; Tomate-cereja; Pimenta biquinho; Malagueta; Poejo; Melissa; Carqueja; Manjerona; Cebola roxa; Moranga; Batata-baroa; Mandioquinha; Azedinha; Grão-de-bico; Edamame; Physalis; Losna; Repolho roxo; Radicchio; Jambu
mx_se_empresta
+r Fone; Terno; Apontador; Corretivo; Boné; Óculos; Elástico de cabelo; Absorvente
+e Arroz; Farinha; Sabão; Relógio; Gravata; Cabo; Computador; Bomba de bicicleta; Prancha; Isopor; Vassoura; Cadeado; Senha; Durex; Trena; Pente; Toalha; Meia; Chinelo; Fantasia; Berço; Carrinho de bebê; Roupa de bebê; Liquidificador; Forma; Ferro de passar; Moeda; Alicate; Serrote; Chuteira; Luva; Capacete; Fósforo; Extensão; Pilha; Lanterna; Caixa térmica; Prato; Colher
mx_se_lava
+r Dente; Vaso sanitário; Orelha; Piso
+e Bebê; Tomate; Uva; Banheira; Fralda; Nariz; Olho; Umbigo; Ferida; Pincel; Garfo; Faca; Colher; Chupeta; Balde; Rede; Biquíni; Camisa; Bolsa; Cadeira; Mesa; Marmita; Forma; Liquidificador; Peneira; Máquina de lavar; Filtro; Ventilador; Telhado; Muro; Fachada; Rua; Gato; Cavalo; Casa; Cozinha; Prato do cachorro; Gaiola; Aquário; Barba; Dentadura; Óculos; Boca; Morango; Cebolinha; Persiana; Portão; Estofado; Capacete
mx_tem_validade
+r Margarina; Molho; Shampoo; Achocolatado; Danone; Desodorante
+e Pasta de dente; Sabonete; Café; Açúcar; Óleo; Salgadinho; Mortadela; Hambúrguer; Azeite; Tempero; Mel; Chiclete; Barra de cereal; Tinta; Cola; Cimento; Inseticida; Água sanitária; Detergente; Repelente; Álcool; Band-aid; Antibiótico; Receita; Crédito de celular; Milhas; Concurso; Pizza congelada; Pudim; Tapioca; Papinha; Leite em pó; Fralda; Absorvente; Chá; Energético; Oferta
mx_troca_tempo
+r Bateria; Meia; Geladeira; Televisão; Tênis; Cor da parede; Sofá; Pasta de dente; Correia
+e Professor; Calcinha; Mochila; Fogão; Panela; Bucha; Rolo de papel higiênico; Chuveiro; Resistência; Água; Carteira de motorista; Documento; Passaporte; Internet; Jogador; Horário; Caderno; Tinta da impressora; Cartão de crédito; Terra do vaso; Vela do carro; Extintor; Mangueira do gás; Cadeira; Perfume; Diretor; Governador; Ministro; Borrachinha do aparelho
mx_esconder_casa
+r Atrás da porta; Banheiro; Atrás do sofá; Embaixo da mesa; Cortina; Cozinha; Máquina de lavar; Quarto; Dentro do sapato; Caixa; Embaixo da escada; Telhado; Box; Lixeira; Despensa; Micro-ondas; Teto; Lavanderia; Baú; Estante; Dentro da meia
+e Pote; Bolso do casaco; Embaixo da pia; Bolsa; Embaixo do cobertor; Atrás da televisão; Fogão; Cesto de roupa suja; Closet; Criado-mudo; Sofá; Poltrona; Ventilação; Piano; Escrivaninha; Abajur; Terraço; Laje; Cômoda; Banheira; Cama; Caixa de brinquedo; Air fryer; Prateleira; Lavabo; Muro; Escritório; Gabinete; Edícula; Edredom
mx_da_coceira
+r Pelo; Roupa; Peruca; Cicatriz; Gola alta; Cachecol
+e Bijuteria; Sabão; Sutiã; Cobertor; Bicho-de-pé; Bicho geográfico; Psoríase; Creme; Maquiagem; Inhame; Lycra; Fantasia; Palha; Cabelo cortado; Tatuagem; Estresse; Colchão velho; Desodorante; Escabiose; Fungo; Oxiúros
mx_da_fome
+r Cheiro de comida; Propaganda; Vídeo de comida; Cheiro de pão; Fumaça de churrasco; Foto de comida
+e Programa de culinária; Rodízio; Sorvete
mx_engorda
+r Açúcar; Biscoito; Gordura; Pipoca; Massa; Salgado; Óleo; Álcool; Miojo; Farinha
+e Coca-Cola; Caldo de cana; Tapioca; Cuscuz; Nhoque; Mel; Molho; Risoto; Presunto; Carne gorda; Hipercalórico; Banha; Carboidrato; Beijinho; Queijo derretido; Marmelada; Goiabada
mx_faz_bem
+r Esporte; Suco; Sol; Natação; Amigos; Vitamina; Academia; Oração; Férias; Beijo; Bicicleta; Feijão; Respirar; Leite
+e Café; Chocolate amargo; Banho; Cachorro; Musculação; Futebol; Subir escada; Probiótico; Linhaça; Chia; Arroz integral; Pão integral; Uva; Alimentação saudável; Paz; Perdoar; Silêncio; Hidroginástica; Surfe; Sorrir; Brincar; Trilha; Namorar; Kombucha; Lentilha; Grão-de-bico; Quinoa; Medir a pressão; Sardinha; Salmão; Soja; Sopa; Amamentar; Melancia; Morango; Kiwi
mx_falta_educacao
+r Peidar; Falar palavrão; Mostrar a língua; Som alto; Não pedir licença; Mostrar o dedo; Colocar o pé na mesa; Rir dos outros; Mentir; Ignorar; Falar no cinema; Entrar sem bater; Comer com a mão; Colocar o cotovelo na mesa; Cutucar o nariz; Ouvir áudio alto
+e Tossir sem cobrir a boca; Espirrar na cara; Responder os pais; Lamber o prato; Falar mal da comida; Virar as costas; Dedo na cara; Buzinar; Cochichar; Roubar comida; Sair sem se despedir; Falar gritando no telefone; Dormir na aula; Sujar o banheiro; Não lavar a louça; Fazer barulho; Mandar calar a boca; Atrapalhar; Grosseria; Bullying; Comer fazendo barulho; Limpar a boca na toalha
mx_casal_briga
+r Roncar; Instagram; Não responder; Limpeza; WhatsApp; Filme; Louça suja
+e Grosseria; Cabelo no ralo; Ventilador; Netflix; Assistir sem o outro; Churrasco; Cunhado; Vizinha; Nome do filho; Localização; Volume da TV; Luz acesa; Banho demorado; Dívida; Aposta; Jogo; Orgulho; Ciúme do trabalho; Meia suja; Cueca no chão; Fofoca; Colega de trabalho; Comida que o outro comeu; Escova de dente; Preguiça
mx_proibido_placa
+r Virar à direita; Entrar; Comer; Cachorro; Pedestre; Conversar; Beber; Acima de 60; Acima de 80; Carroça; Trator
+e Empinar pipa; Soltar fogos; Acender fogo; Encostar; Mudar de faixa; Seguir em frente; Carga e descarga; Jogar papel no vaso; Trânsito de bicicletas; Trânsito de pedestres; Acionar buzina; Panfletar; Selfie; Jet ski; Cortar árvore; Carrinho de supermercado; Vidro na piscina; Transitar; Empurrar
mx_elogio
+r Querido; Competente; Especial; Sensacional; Bacana; Top; Fiel; Sincero; Amigo; Responsável
+e Magnífico; Espetacular; Encantador; Esplêndido; Majestoso; Que cabelo lindo; Que sorriso bonito; Canta bem; Organizado; Pontual; Mito; Diferenciado; Batuta; Supimpa; Guerreira; Batalhador; Culto; Atraente; Fotogênico; Meigo; Amável; Carismático; Musa; Bom; Excelente; Ótimo; Excepcional; Admirável; Exemplar; Prestativo; Bem-humorado; Capaz; Eficiente; Determinado; Solidário; Bom de bola; Único; Fantástico; Espetáculo; Galã; Deusa; Fabuloso; Nota dez; Formoso
mx_estrada_ve
+r Polícia; Restaurante; Mato; Animal morto; Curva; Bicicleta; Pássaro; Asfalto; Poste; Caminhoneiro; Gado; Pneu; Casa; Guincho; Pedestre; Lixo
+e Cana; Ambulância; Carona; Barraca de fruta; Borracheiro; Capim; Barro; Poeira; Van; Tatu; Tamanduá; Cobra; Lagarto; Raposa; Cupinzeiro; Usina; Silo; Galpão; Loja de conveniência; Churrascaria; Pamonha; Olho de gato; Mureta; Pedra; Rocha; Bambu; Coqueiro; Cidade; Trânsito; Viatura; Andarilho; Trilho; Trem; Horizonte; Cegonheira; Torre eólica; Sinalização; Garça; Seriema
mx_lembrancinha_viagem
+r Areia; Bebida; Comida; Cocada; Porta-retrato
+e Renda; Toalha de mesa; Berimbau; Boneca; Castanha; Goiabada; Rapadura; Tequila; Máscara; Escultura; Estátua; Lenço; Pingente; Bijuteria; Maquiagem; Vela; Incenso; Sino; Dedal; Porta-copos; Agenda; Caderno; Bottom; Broche; Ingresso; Farinha; Pimenta; Carrancas; Garrafa de areia colorida; Santinho; Terço; Imagem de santo; Shampoo do hotel; Filtro dos sonhos; Cinzeiro; Ukulele; Maraca; Bumerangue; Sarongue; Protetor labial
mx_parque_aquatico
+r Banheiro; Cadeira; Colete; Xixi; Óculos escuros; Cerveja
+e Catraca; Bilheteria; Bar; Sauna; Água quente; Ducha; Tirolesa; Mergulho; Trampolim; Navio pirata; Cogumelo; Canhão de água; Escorregador inflável; Tapete; Restaurante; Quiosque; Coqueiro; Boné; Chapéu; Capinha à prova d'água; Corrimão; Segurança; Ingresso; Estacionamento; Bola; Espaguete; Rede de vôlei; Vôlei; Hidroginástica; Monitor; Enfermaria; Lixeira; Balde
mx_museu_tem
+r Vaso; História; Moeda; Foto; Roupa antiga; Loja; Livro; Câmera; Arma; Placa; Exposição; Relíquia; Mapa; Documento; Artefato; Criança
+e Pedra; Avião; Trono; Desenho; Tapeçaria; Capacete; Máscara; Máquina antiga; Globo; Selo; Relógio; Recepção; Excursão; Auditório; Holofote; Corda; Mosaico; Vitral; Gravura; Cocar; Arte indígena; Arte moderna; Arte contemporânea; Fotografia; Totem; Boneco de cera; Réplica; Projeção; Catraca; Pergaminho; Papiro; Barco; Bandeira; Instrumento; Concha; Crânio; Machado; Lança; Flecha; Tela; Autorretrato; Cálice; Santo; Porcelana; Talher; Telefone antigo; Rádio antigo; Extintor; Historiador; Arqueólogo
mx_livraria_tem
+r Jogo; Brinquedo; Papelaria; Presente
+e Disco; Luminária; Papel de presente; Turma da Mônica; Dom Casmurro; O Pequeno Príncipe; Borracha; Apontador; Giz de cera; Régua; Cola; Tinta; Tesoura; Adesivo; Papel; Envelope; Globo terrestre
mx_mae_fala
+r Eu te amo; Quando eu era da sua idade; Desce daí; Deus te abençoe; Cuidado; Lava a louça; Sai do celular; Leva guarda-chuva; Faz a lição; Bota o chinelo; Não fala de boca cheia; Volta cedo; Acorda; Vem comer; Meu filho; Para de gritar; Tá com frio?; Você vai cair
+e Tá de castigo; Dinheiro não dá em árvore; Apaga a luz; Olha pra mim quando eu falo; Vai com Deus; Tá pensando que eu sou banco?; Quem vai?; Desliga o videogame; Não corre; Pega o lixo; Obedece; Respeita sua mãe; Cadê o troco?; Vou pegar o chinelo; Um dia você vai me agradecer; Quando você tiver filhos vai entender; Só acredito vendo; Meu bebê; Que orgulho; Tira a roupa do varal; Tira a carne do congelador; Tira o frango do congelador; Não esquece o casaco; Vai pegar um resfriado; Toma água; Toma o remédio; Cadê você?; Que horas você volta?; Tá namorando?; Você tá magro; Não aceita bala de estranho; Olha os dois lados antes de atravessar; Pede desculpa; Para de brigar com seu irmão; Divide com seu irmão; Lava a mão; Penteia esse cabelo; Tira a toalha da cama; Não fiz mais que minha obrigação; Vou chamar seu pai; Espera seu pai chegar; Isso aqui não é hotel; Eu não nasci ontem; Filho; Meu amor; Vem cá; Agora; Já chega; Abaixa o som
mx_da_azar
+r Abrir guarda-chuva em casa; Pé esquerdo; Ver a noiva antes; Vassoura; Sal; Pé-frio; Cruzar talher; Mariposa; Morcego; Cemitério; Praga; Bruxa
+e Varrer à noite; Dormir de frente pro espelho; Dormir com o pé pra porta; Contar vitória antes da hora; Sair pela porta errada; Falar Macbeth; Chinelo de cabeça pra baixo; Vela apagar; Guarda-chuva; Pena de pavão; Concha em casa; Passar o sal na mão; Roupa preta; Planta seca; Pássaro em casa; Aliança cair; Deixar a aliança cair; Matar sapo; Matar grilo; Quebrar corrente; Colocar chapéu na cama; Três na foto; Ser o do meio na foto; Galo cantar fora de hora; Escorpião; Espelho; Comer frango no Ano-Novo; Usar preto no Ano-Novo; Mick Jagger; Pisar na linha
mx_da_sorte
+r Santo; Rezar; Fonte dos desejos; Dente de alho; Deus; Vela; Medalha; Guizo; Louro na carteira; Bilhete da sorte
+e Biscoito da sorte; Roupa amarela; Libélula; Coruja; Sapo; Dragão; Carpa; Pimenta; Olho de tigre; Ametista; Jesus; Nossa Senhora Aparecida; Santo Expedito; Crucifixo; Cruz; Pata de coelho; Nota de dois reais; Nota de um dólar; Moeda no chão; Pisar no cocô; Cocô de passarinho; Beija-flor; Folha de louro; Mandala; Vestir a mesma camisa; Peixe; Escaravelho; Cílio; Assoprar vela; Horas iguais; 11:11; Porquinho; Porco; Guiné; Água benta; Feng shui; Sete; Galho de arruda; Concha; Comer lentilha; Guardar semente de romã; Número da sorte; Vestido branco; Dinheiro no sapato
mx_fim_semana
+r Passear; Visitar a família; Comer fora; Acordar tarde; Ir pra casa da avó; Fazer nada; Ver amigos; Brincar; Sorveteria; Dançar
+e Poker; Passear com o cachorro; Dar banho no cachorro; Cuidar do jardim; Ver novela; Macarronada; Feijoada; Lasanha; Pedir delivery; Fazer maratona; Surfar; Andar de skate; Dormir na casa do amigo; Circo; Kart; Paintball; Visitar amigos; Tomar sorvete; Ouvir música; Tocar violão; Pintar; Encontro; Ver o pôr do sol; Cochilar; Ver TV; Ficar em casa; Ficar no celular; Rolê; Beber cerveja; Fazer trabalho da escola; Fórmula 1; Tirar foto
mx_presente_mae
+r Carta; Vestido; Geladeira; Casa; Máquina de lavar; Carro; Blusa; Amor; Óculos escuros; Toalha
+e Fogão; Micro-ondas; Aspirador de pó; Aspirador robô; Televisão; Secador; Chapinha; Escova secadora; Vela; Óculos; Xale; Cachecol; Casaco; Meia; Tênis; Salto; Necessaire; Pingente; Gargantilha; Jogo de cama; Cobertor; Toalha de mesa; Vaso; Tapete; Aparelho de jantar; Xícara; Avental; Livro de receitas; Terço; Bíblia; Santinho; Computador; Echo Dot; Alexa; Máquina de costura; Ferro de passar; Cadeira de balanço; Rede; Sofá; Lava-louças; Folga; Descanso; Ajuda em casa; Boletim com nota boa; Trabalho da escola; Coração de papel; Biscoito; Cesta; Camiseta; Cruzeiro; Calça; Saia; Brigadeiro; Garrafa térmica; Protetor solar; Mixer; Processador; Jardim
mx_cresce
+r Cachorro; Massa; Animal; Pessoa; Gato; Fruta; Nariz; Filho; Balão; Raiz; Conhecimento
+e Cílio; Rabo; Pepino; Alface; Capim; Galho; Folha; Cacto; Elefante; Girafa; Pinto; Potro; Bezerro; Galinha; Cavalo; Desmatamento; Violência; Desemprego; Trânsito; Salário; Lucro; Bitcoin; Audiência; Rede social; Suflê; Ódio; Raiva; Medo; Esperança; Ansiedade; Vontade; Fé; Família; Autoestima; Responsabilidade; Trepadeira; Expectativa; Altura; Peso
mx_coleciona
+r Lata; Cartão; Sapato; Revista; Disco; Bola de gude; Carro; Brinquedo; Jogo
+e Pokémon; Pulseira; Colar; Broche; Folha seca; Sino; Dedal; Colher; Xícara; Bule; Coruja; Elefante; Mapa; Passaporte carimbado; Bandeira; Chapéu; Gravata; Ferrorama; Boneca russa; Máscara; Santo; Rádio; Telefone antigo; Câmera; Instrumento; Guitarra; Palheta; Jornal; Recorte de jornal; Dado; Quebra-cabeça; Baralho; Papel de bala; Sachê; Bolinha; Antiguidade; Chave; Botão; Ursinho; Dinossauro; Areia; Figurinha de WhatsApp; Álbum; Pena; Tampa; Marca-página; HQ
mx_vampiro
+r Preto; Imortal; Vítima; Lua; Canino; Terno; Roupa preta; Asa; Unha; Medo; Conde; Charme; Cálice; Pele branca
+e Bengala; Cartola; Anel; Colar; Medalhão; Taça; Superforça; Olheira; Cabelo preto; Colete; Gravata-borboleta; Relógio de bolso; Alergia a alho; Servo; Noiva; Clã; Bebê vampiro; Dentadura; Lente de contato; Coruja; Neblina; Sombra; Maldição; Garra; Título de nobreza; Sotaque; Séculos; Solidão; Quadro antigo; Corvo; Janela; Convite; Porão; Vampiro Brasileiro; Bento Carneiro

# ---- 24/12: raridade: nomes muito conhecidos (no mundo todo ou no Brasil) que saíam MÍTICA ou mais
capitais
>e Liubliana; Malé; Riga; Tallinn; Vilnius
capitaismundo
>e Liubliana; Riga; Tallinn; Vilnius
capitaisasia
>e Malé
ge_metro
>r Amsterdã; Atenas; Boston; Bruxelas; Budapeste; Cairo; Caracas; Copenhague; Estocolmo; Istambul; Lima; Los Angeles; Miami; Milão; Montreal; Mumbai; Munique; Nápoles; Oslo; Porto; Praga; Quito; Sydney; São Francisco; Toronto; Vancouver; Viena
>e Alexandria; Argel; Atlanta; Baltimore; Bilbao; Bucareste; Calcutá; Cidade do Panamá; Filadélfia; Frankfurt; Glasgow; Guadalajara; Gênova; Hamburgo; Hanói; Helsinque; Hiroshima; Jacarta; Kiev; Kuala Lumpur; Kyoto; Lagos; Lausana; Lyon; Marselha; Meca; Medellín; Minsk; Nagoia; Osaka; Pyongyang; Riade; San Juan; Santo Domingo; Sevilha; São Petersburgo; Sófia; Taipé; Teerã; Turim; Valparaíso; Valência; Varsóvia; Wuhan; Yokohama
ge_cidadeseuropa
>e Alexandria; Antuérpia; Basileia; Braga; Bristol; Bruges; Coimbra; Cracóvia; Donetsk; Dortmund; Dresden; Düsseldorf; Estrasburgo; Faro; Lausana; Leeds; Leicester; Leipzig; Odessa; Palermo; Parma; Pádua; Salamanca; Santiago de Compostela; Siena; Southampton; Stuttgart; Toulouse
ge_cidadesasia
>e Fukushima; Nazaré; Trípoli; Wuhan
ge_cidadesamsul
>e San Juan
ge_cidadesamnorte
>r Hollywood; La Paz; Manchester
>e Anchorage; Austin; Baltimore; Birmingham; Bristol; Cambridge; Cleveland; Córdoba; Jacksonville; Kansas City; Memphis; Milwaukee; Nashville; Nassau; Oklahoma City; Pittsburgh; Sacramento; Salt Lake City; San Antonio; San Juan; São Petersburgo; Tampa
am_cidade
>r Belo Horizonte; Belém; Fortaleza; Hollywood; Porto Alegre; Salvador
>e Anchorage; Antuérpia; Austin; Baltimore; Basileia; Braga; Brisbane; Bristol; Bruges; Calcutá; Cleveland; Coimbra; Cracóvia; Dortmund; Dresden; Düsseldorf; Estrasburgo; Faro; Fukushima; Jacksonville; Kansas City; Kobe; Leeds; Leicester; Leipzig; Liubliana; Malé; Meca; Medina; Melbourne; Memphis; Milwaukee; Nagasaki; Nashville; Nazaré; Odessa; Oklahoma City; Palermo; Parma; Pittsburgh; Pádua; Riga; Sacramento; Salamanca; Salt Lake City; San Antonio; Santiago de Compostela; Siena; Stuttgart; Taipé; Tallinn; Tampa; Tel Aviv; Toulouse; Vilnius; Wuhan
africa
>e Guiné; Guiné Equatorial; República Centro-Africana; Togo
ge_europa
>r Hungria; Romênia
>e Albânia; Andorra; Armênia; Azerbaijão; Bielorrússia; Bulgária; Bósnia e Herzegovina; Cazaquistão; Chipre; Eslováquia; Eslovênia; Estônia; Geórgia; Letônia; Lituânia; Luxemburgo; Macedônia do Norte; Malta; Moldávia; Montenegro; Mônaco; País de Gales; San Marino; Sérvia
ge_asia
>e Armênia; Azerbaijão; Bangladesh; Camboja; Cazaquistão; Chipre; Geórgia; Iêmen; Jordânia; Kuwait; Sri Lanka; Timor-Leste
ge_americas
>e Bahamas; Barbados; Guiana; Guiana Francesa; Suriname; Trinidad e Tobago
ge_ingles
>r Camarões
>e Barbados; Fiji; Guiana; Namíbia; Papua-Nova Guiné; Ruanda; Sudão; Tanzânia; Trinidad e Tobago; Uganda; Zimbábue; Zâmbia
ge_frances
>e Guiné; Guiné Equatorial; Mali; República Centro-Africana; Togo
ge_semmar
>e Armênia; Azerbaijão; Macedônia do Norte; Mali; Moldávia; República Centro-Africana
ge_rei
>r Jamaica
>e Andorra; Bahamas; Malásia; Papua-Nova Guiné; País de Gales
ge_bandestrela
>r Angola
>e Azerbaijão; Bósnia e Herzegovina; Cabo Verde; Etiópia; Guiné Equatorial; Guiné-Bissau; Jordânia; Líbia; Moçambique; Papua-Nova Guiné; República Democrática do Congo; Somália; Suriname; São Tomé e Príncipe; Timor-Leste; Togo; Zimbábue
ge_bandsollua
>r Equador
>e Mongólia; Namíbia; Nepal; Ruanda; Taiwan
ge_bandtres
>r Camarões; Canadá; Croácia; Equador; Senegal; Venezuela
>e Andorra; Barbados; Costa do Marfim; El Salvador; Eslováquia; Eslovênia; Etiópia; Gana; Guatemala; Guiné; Honduras; Iraque; Irã; Letônia; Líbano; Líbia; Mali; Moldávia; Mongólia; Nicarágua; Quênia; Ruanda; Sudão; Sérvia; Síria
ge_semcopa
>r Angola; Bolívia; Canadá; China; Cuba; Egito; Escócia; Grécia; Hungria; Irlanda; Israel; Jamaica; Noruega; Romênia; Rússia; Turquia; Ucrânia; Áustria
>e Argélia; Bulgária; Bósnia e Herzegovina; Cabo Verde; Catar; Coreia do Norte; Costa do Marfim; El Salvador; Emirados Árabes Unidos; Eslováquia; Eslovênia; Haiti; Honduras; Iraque; Irã; Islândia; Jordânia; Kuwait; Nova Zelândia; Panamá; País de Gales; Togo; Trinidad e Tobago; Tunísia
ge_nomecomposto
>e Guiné-Bissau; Macedônia do Norte; País de Gales; República Centro-Africana; República Democrática do Congo; São Tomé e Príncipe; Timor-Leste
mx_ilhapais
>e Porto Rico
am_pais
>e Guiné; Guiné Equatorial; País de Gales; República Centro-Africana; Togo
am_ator
>r Andrew Garfield; Ben Stiller; Daniel Craig; Jack Black; Jason Statham; John Cena; Kate Winslet; Orlando Bloom; Sean Connery; Tobey Maguire; Zac Efron
>e Alain Delon; Alan Rickman; Alec Baldwin; Amanda Seyfried; Amber Heard; Amy Adams; Anna Kendrick; Ashton Kutcher; Bella Thorne; Bill Cosby; Bill Murray; Blake Lively; Brendan Fraser; Brigitte Bardot; Bryan Cranston; Carrie Fisher; Chadwick Boseman; Charlie Sheen; Charlize Theron; Christina Ricci; Christoph Waltz; Christopher Reeve; Cillian Murphy; Colin Firth; Courteney Cox; Dakota Fanning; Dakota Johnson; Danny DeVito; Dean Martin; Demi Moore; Dove Cameron; Eddie Redmayne; Edward Norton; Elijah Wood; Elizabeth Olsen; Emilia Clarke; Emily Blunt; Emma Roberts; Emma Thompson; Eva Longoria; Eva Mendes; Ewan McGregor; Gary Oldman; Glenn Close; Greta Garbo; Halle Berry; Helena Bonham Carter; Henry Cavill; Hilary Duff; Hilary Swank; Hugh Grant; Hugh Laurie; Humphrey Bogart; Ian McKellen; Idris Elba; Ingrid Bergman; Jake Gyllenhaal; James Franco; Jamie Foxx; Jamie Lee Curtis; Jared Leto; Jean Reno; Jeff Goldblum; Jennifer Connelly; Jennifer Garner; Jeremy Renner; Jessica Chastain; Jodie Foster; Joey King; Jude Law; Judi Dench; Julie Andrews; Kaley Cuoco; Kate Hudson; Kathy Bates; Katie Holmes; Keira Knightley; Kevin Costner; Kevin Spacey; Kristen Bell; Kurt Russell; Leslie Nielsen; Liam Neeson; Lily Collins; Lindsay Lohan; Lisa Kudrow; Lucy Liu; Macaulay Culkin; Maggie Smith; Marion Cotillard; Marlene Dietrich; Matt LeBlanc; Matthew McConaughey; Matthew Perry; Meg Ryan; Michael Caine; Michael J. Fox; Michelle Pfeiffer; Michelle Rodriguez; Mike Myers; Monica Bellucci; Naomi Watts; Nina Dobrev; Owen Wilson; Patrick Swayze; Peter Dinklage; Pierce Brosnan; Rachel McAdams; Rami Malek; Renée Zellweger; Richard Gere; Robert Redford; Roberto Benigni; Roger Moore; Rupert Grint; Russell Crowe; Sarah Jessica Parker; Sharon Stone; Shia LaBeouf; Shirley Temple; Sigourney Weaver; Sophia Loren; Sydney Sweeney; Tom Hardy; Tom Hiddleston; Tommy Lee Jones; Uma Thurman; Val Kilmer; Vanessa Hudgens; Viggo Mortensen; Whoopi Goldberg; Will Ferrell; Willem Dafoe; Winona Ryder; Woody Harrelson; Zooey Deschanel
nobel
>e Fritz Haber; James Chadwick; Louis de Broglie; Max Born; Max Planck; Otto Hahn; Peter Higgs; Rita Levi-Montalcini; Roger Penrose; Santiago Ramón y Cajal; Tu Youyou; Wolfgang Pauli
filosofos
>e Avicena; Bertrand Russell; Demócrito; Giordano Bruno; Hipátia; Jeremy Bentham; John Stuart Mill; Mary Wollstonecraft; Noam Chomsky; Parmênides; Slavoj Žižek; Tales de Mileto; Theodor W. Adorno; Walter Benjamin
mx_pensador_social
>e Erich Fromm; Heródoto
elementos
>r Boro; Bromo; Bário; Césio; Rádio
>e Antimônio; Arsênio; Berílio; Bismuto; Cobalto; Cromo; Cádmio; Escândio; Estrôncio; Frâncio; Germânio; Gálio; Lantânio; Manganês; Nióbio; Paládio; Polônio; Rubídio; Selênio; Tungstênio; Tório; Vanádio; Xenônio; Zircônio
constelacoes
>r Baleia; Golfinho; Serpente; Triângulo
>e Bússola; Camaleão; Corvo; Escudo; Flecha; Girafa; Lagarto; Lebre; Lince; Microscópio; Raposa; Relógio; Telescópio; Tucano; Unicórnio; Vela
ci_doencas
>r Anemia; Caspa; Catarata; Hemorroida; Insônia; Miopia; Piolho; Verruga
>e Daltonismo; Esclerose múltipla; Gastroenterite; Glaucoma; Psoríase; Vitiligo
orgaos
>e Cerebelo; Hipófise; Medula espinhal; Medula óssea; Placenta; Reto; Uretra
ci_corpoexterno
>r Canela; Dedo indicador; Dedo médio; Garganta; Mandíbula; Pupila; Pálpebra
>e Pomo de adão
am_corpo
>r Canela; Dedo indicador; Dedo médio; Pálpebra
>e Bigorna; Hipotálamo; Hipófise; Martelo; Medula óssea; Nervo; Placenta; Pomo de adão; Reto; Uretra
ci_nutrientes
>r Amido; Cobre; Flúor; Lactose
>e Aminoácido; Cobalto; Cromo; Frutose; Manganês; Sacarose
ci_especialidades
>r Acupuntura; Homeopatia
>e Patologia
ci_remedios
>r Penicilina
>e Lítio
ci_vacinas
>r Cólera
>e Antraz; Febre tifoide; Mpox
ci_exames
>r Insulina; Vitamina D
>e Cálcio; Potássio; Sódio; Testosterona; Ureia
ci_sintomas
>r Alucinação; Soluço
ci_medicos
>e Anton Tchekhov; Arthur Conan Doyle; Jacques Lacan
ci_biologos
>e Aristóteles
ci_plantasmed
>e Alcachofra; Cravo-da-índia
co_formas
>r Triângulo equilátero; Triângulo retângulo
>e Parábola
mx_matematico
>e Charles Babbage; Eratóstenes; George Boole
mx_energia
>r Urânio
>e Antimatéria
mx_pc_peca
>r Disquete; Modem
mx_extensao
>r PHP; SQL
mx_espaco_coisa
>r Plutão
>e Nebulosa de Órion; Titã
ci_unidades
>r Acre
>e Elétron-volt; Parsec; Unidade astronômica
am_materia
>r Anatomia; Artes Visuais; Geologia; Teologia; Trigonometria
>e Antropologia; Arqueologia; Biotecnologia; Caligrafia; Cartografia; Ciência Política; Engenharia de Software; Linguística; Lógica; Meteorologia; Oceanografia; Paleontologia; Radiologia; Retórica; Topografia
am_planta
>r Couve-flor; Grão-de-bico
olimpicos
>r Caratê; Críquete; Esqui; Hóquei no gelo
>e Biatlo
mx_termo_futebol
>r Zagueiro
mx_copa_mundo
>r Shakira
es_timesbr
>e Treze
es_jogadoresbr
>e Branco; Elias; Grafite; Jonas; Leo; Leão; Viola
es_craques
>r Fernando Torres
>e Bobby Charlton; David Villa; George Best; Xabi Alonso
es_timeseuropa
>r Eintracht Frankfurt
>e Bari; Borussia Mönchengladbach; Bournemouth; Brighton; Cagliari; Como; Empoli; Getafe; Girona; Hamburgo; Lecce; Leeds; Lille; Mainz; Middlesbrough; Montpellier; Monza; Málaga; Nantes; Nice; Norwich; Palermo; Parma; Rennes; Saint-Étienne; Southampton; Sunderland; Toulouse; Verona; Wolfsburg; Wolverhampton
es_exercicios
>r Remo
es_tenistas
>e Anna Kournikova
am_esportista
>r Fernando Torres
>e Anna Kournikova; Bobby Charlton; Branco; David Villa; Elias; George Best; Grafite; Jonas; Leo; Leão; Viola; Xabi Alonso
am_time
>r Eintracht Frankfurt
>e Bari; Borussia Mönchengladbach; Bournemouth; Brighton; Cagliari; Como; Empoli; Getafe; Girona; Hamburgo; Lecce; Leeds; Lille; Mainz; Middlesbrough; Montpellier; Monza; Málaga; Nantes; Nice; Norwich; Palermo; Parma; Rennes; Saint-Étienne; Southampton; Sunderland; Toulouse; Treze; Verona; Wolfsburg; Wolverhampton
pintores
>e Albrecht Dürer; Amedeo Modigliani; Francis Bacon; Georges Braque; Georgia O'Keeffe; Hieronymus Bosch; Jan van Eyck; Paul Klee; Tintoretto; William Turner
hi_herois_gregos
>e Castor
hi_papas
>e Constantino
hi_antigo_test
>e Rainha de Sabá
hi_novo_test
>e Apolo; Tito
hi_imperios
>e Dinastia Han; Dinastia Ming; Dinastia Qing; Império Austríaco
hi_guerras
>e Guerra do Iraque
mx_escritor_mundo
>e Aldous Huxley; Bertolt Brecht; Charlotte Brontë; Chimamanda Ngozi Adichie; Emily Brontë; Emily Dickinson; F. Scott Fitzgerald; H. P. Lovecraft; Han Kang; Herman Melville; Hermann Hesse; Isaac Asimov; Jean-Paul Sartre; Kazuo Ishiguro; Lewis Carroll; Marcel Proust; Philip K. Dick; Ray Bradbury; Roald Dahl; Salman Rushdie; Samuel Beckett; Simone de Beauvoir; Sylvia Plath; Thomas Mann; Toni Morrison; Umberto Eco; Vladimir Nabokov; William Faulkner
mx_presidente_eua
>e Andrew Johnson; Herbert Hoover; John Quincy Adams; William McKinley
mx_revolucao
>e Revolução de Outubro
mx_diretor
>e François Truffaut; Jean-Luc Godard; Roman Polanski
mx_arquiteto
>e Gustave Eiffel
mx_guerra_fria
>r Papa João Paulo II
>e Ho Chi Minh; Lech Wałęsa; Tito
mx_general
>e Ariel Sharon; Clóvis; Emiliano Zapata; Espártaco; Hamurabi; Shaka Zulu; Trajano; Vlad, o Empalador
mx_idade_media
>e Macbeth; Zheng He
mx_pers_shakespeare
>r Joana d'Arc
>e Péricles
rock
>e Boston; Fresno; Interpol; Motörhead; Toto
mu_divas
>r Cher; Pink; Tina Turner
>e Alanis Morissette; Alicia Keys; Björk; Hilary Duff; Janet Jackson; Kelly Clarkson; Kylie Minogue; Nelly Furtado; Vanessa Hudgens; Zendaya
mu_popmasc
>r Elvis Presley
mu_latino
>r Jennifer Lopez
mu_anos2000
>r Jennifer Lopez; Katy Perry; Lady Gaga; Madonna; Mariah Carey; Miley Cyrus; Pink; Taylor Swift
>e Enrique Iglesias; Hilary Duff; Kylie Minogue; Lindsay Lohan; Paramore
mu_rockinrio
>r Avril Lavigne; Bruno Mars; Demi Lovato; Lulu Santos; Mariah Carey; Prince; Stevie Wonder; Taylor Swift
>e Alicia Keys; Bruce Springsteen; George Michael; Motörhead; Nightwish
mu_opera
>e Romeu e Julieta
mu_reggae
>e SOJA
am_musico
>r Cher; Elvis Presley; Pink; Stevie Wonder; Tina Turner
>e Alanis Morissette; Alicia Keys; Björk; Boston; Bruce Springsteen; Hilary Duff; Interpol; Janet Jackson; João Bosco; Kelly Clarkson; Kylie Minogue; Lindsay Lohan; Maysa; Nightwish; SOJA; Toto; Vanessa Hudgens; Zendaya
anime
>r Doraemon
series
>r Arquivo X; Batman; Harry Potter; Sherlock Holmes
games
>r Euro Truck Simulator; Left 4 Dead
>e Europa Universalis; Hearts of Iron
anos80
>r Jesus
anos90
>r Anna Karenina; Os Três Mosqueteiros; The X-Files
>e A Vida é Bela; Malcolm X; Selena
mx_fantasia
>r Banana; Hambúrguer; Papai Noel; Pizza; Árvore de Natal
>e Jason
am_filme
>r Anna Karenina; As Aventuras de Tintim; Blade Runner; Django; Jesus; Mad Max; Os Miseráveis; Os Três Mosqueteiros; The X-Files
>e A Caça; A Vida é Bela; Austrália; Chocolate; Malcolm X; Selena; Steve Jobs
am_persdesenho
>r Fred; Medusa; Robin Hood; Thor
>e Afrodite; Esmeralda
am_jogo
>r Euro Truck Simulator; Left 4 Dead
>e Europa Universalis; Hearts of Iron
am_seriedesenho
>r Arquivo X; Harry Potter; Sherlock Holmes

# ---- 24/12: raridade: coisas do dia a dia que saíam MÍTICA ou mais
cm_pizza
>r Doce de leite; Quatro estações; Tomate seco
cm_pastel
>r Quatro queijos; Carne de sol; Morango com chocolate; Chocolate branco; Pizza de frango
cm_nordeste
>r Bolo de milho; Tapioca de coco; Feijão de corda
cm_junina
>r Doce de leite; Bolo de amendoim; Chocolate quente
cm_natal
>r Chocolate quente
>e Vinho quente; Pão de mel; Arroz à grega
cm_feijoada
>r Pimenta-do-reino; Cheiro-verde
>e Joelho de porco; Pele de porco
cm_churrasco
>r Sal grosso; Coração de boi
cm_festainfantil
>r Bala de coco; Pão de mel
co_vendepraia
>r Cachorro-quente; Cadeira de praia; Saída de praia
co_circo
>r Maçã do amor; Cachorro-quente
co_praia
>r Castelo de areia; Rede de vôlei
co_mochila
>r Guarda-chuva
co_saladeaula
>r Dever de casa; Lista de presença; Caixa de som
co_hospital
>r Bolsa de sangue; Banco de sangue
co_salao
>r Corte de cabelo
co_banheiro
>r Pano de chão
co_acessorios
>r Meia-calça
co_escritorio
>r Cartão de visita
co_comodos
>r Quarto do bebê; Cozinha americana; Sala de jogos
>e Sala de música; Quarto de empregada; Sala de cinema
co_documentos
>r Porte de arma
co_tomada
>r Bicicleta elétrica
>e Máquina de pão; Máquina de gelo
mx_bolo
>r Bolo de amendoim; Bolo de maracujá; Bolo gelado; Mil-folhas
>e Bolo de mel; Bolo de café; Bolo de tapioca; Bolo de abóbora
mx_padaria
>r Pão de mel; Pão de milho; Pão de coco; Mil-folhas; Bomba de chocolate
mx_inverno
>r Meia-calça; Leite quente; Café quente
>e Saco de dormir
mx_rodas
>r Carro de polícia; Carro-forte
>e Carro de boi
mx_pirata_coisa
>r Navio fantasma; Bandeira negra
mx_castelo
>r Passagem secreta
mx_branco
>r Sal grosso; Cavalo branco; Tigre-branco
mx_azul
>r Azul-marinho; Queijo azul
>e Bandeira da Argentina; Bandeira de Israel; Fusca azul; Carteira de trabalho
mx_biblioteca
>r Código de barras; Clube do livro; Seção infantil; Jornal antigo
mx_cinema_coisa
>r Meia-entrada; Pré-estreia
mx_marrom
>r Café com leite
mx_shopping
>r Loja de presentes; Loja de games; Escada
mx_comprido
>r Vestido de noiva
mx_floresta
>r Pau-brasil
mx_ingrediente_bolo
>r Fermento biológico
mx_cresce
>r Massa de bolo; Fermento biológico
mx_coleciona
>r Carro antigo; Máquina de escrever; Rádio antigo
mx_faz_bem
>r Banho quente
mx_museu_tem
>r Noite no Museu
mx_acalma
>r Contar até dez
mx_engorda
>r Batata
mx_estoura
>r Plástico
mx_apresentador
>r Ana Maria
mx_preto
>r Pantera
mx_voa
>r Dente-de-leão
mx_enorme
>e Bandeira gigante
co_barulho
>r Língua de sogra
co_pecascarro
>r Pisca; Tapete
>e Bomba de combustível; Conta-giros
co_brincadeiras
>r Imagem e ação; Futebol de rua; Pular
bi_flores
>e Rosa-do-deserto; Coroa-de-cristo; Bico-de-papagaio
bi_repteis
>r Cobra-rei
cobras
>r Cobra-rei
antartida
>r Estrela-do-mar
am_animal
>r Estrela-do-mar; Cobra-rei; Rola
am_lugar
>r Pronto-socorro; Casa de câmbio; Loja de tecidos; Receita Federal
>e Centro de convenções; Santa Casa; Depósito de bebidas; Junta militar
am_presente
>r Relógio de parede; Kit de ferramentas; Uniforme de time
>e Caixa de música; Globo de neve; Jogo de chá; Jogo de taças
am_rua
>r Árvore de Natal; Feira livre; Carro de som; Bloco de carnaval; Cerca elétrica
>e Carro-forte; Posto policial; Relógio de rua; Mesa de xadrez
am_viagem
>r Guarda-sol; Cadeira de praia; Ferro de passar
>e Receita médica; Máscara de dormir; Capa de mala; Autorização de viagem
am_hobby
>r Aprender idiomas; Produzir música
>e Fazer velas; Fazer cerveja; Café especial
am_casa
>r Sofá-cama; Sala de jogos; Quarto do bebê; Cozinha americana
>e Bicicleta elétrica; Guarda-louça; Ilha de cozinha; Serra circular; Chave de roda
moveis
>r Sofá-cama; Porta-revistas
>e Banco de piano; Banco de jardim; Ilha de cozinha; Guarda-louça
transportes
>r Trem-bala
>e Carro de boi; Pau de arara
sorvete
>r Algodão-doce
>e Doce de abóbora; Chá verde
# ---- 24/12: 3ª rodada, gente e coisas famosas que faltavam (listas à mão + Wikidata)
mx_humorista
+r Léo Lins; Renato Albani|Albani; Sabrina Sato; Júlio Cocielo|Cocielo; Carlinhos Maia; Shaolin; Matheus Ceará; Diogo Defante|Defante; Nego Di; Falcão; Juca Chaves; Marcelo Tas; Marco Luque; Felipe Andreoli; Rafael Cortez; Heloísa Périssé; Marcus Majella|Majella; Thati Lopes; João Vicente de Castro; Clarice Falcão; Samantha Schmütz; Mônica Iozzi; Fabiana Karla; Cláudia Rodrigues; Katiuscia Canoro; Marisa Orth; Miguel Falabella; Luís Miranda; Igor Guimarães; Raphael Ghanem|Ghanem; Emerson Ceará; Rodrigo Marques; Dihh Lopes; Márcio Donato; Gustavo Mendes; Cláudia Jimenez; Jorge Lafond|Vera Verão; Ed Gama; Estevam Nabote|Nabote; Gkay; Raul Gil; Lucio Mauro; Lúcio Mauro Filho; Denise Fraga; Marco Nanini; Luiz Fernando Guimarães; Maurício Manfrini|Paulinho Gogó; Gorete Milagres|Filomena; Batoré; Castrinho; Tuca Graça; Nerso da Capitinga|Pedro Bismarck; Rolando Lero|Rogério Cardoso
+e Yuri Marçal; Bruno Motta; Robson Nunes; Thiago Santineli|Tiago Santineli|Santineli; Criss Paiva; Arianna Nutt; Carol Zoccoli; Micheli Machado; Luciana Paes; Rogério Morgado; Rogério Vilela; Marcos Castro; Matheus Canella; Maicon Küster; Mhel Marrer; Nando Viana; Osmar Campbell; Patrick Maia; Marcelo Marrom; Marcelo Mansfield; Daniel Zukerman|O Impostor; Daniel Furlan; Caito Mainier; Juliano Enrico; Raul Chequer; Leandro Ramos; Bento Ribeiro; Bento Carneiro; Bruno Sutter; Fausto Fanti; Hermes e Renato; Felipe Torres|Boça; Gui Santana|Guilherme Santana; Carlos Alberto da Silva|Mendigo; Vesgo|Rodrigo Scarpa; Evandro Santo|Christian Pior; Gluglu; Alexandre Porpetone|Cabrito Tevez; Zé Lezin|Nairon Barreto; Guri de Uruguaiana|Jair Kobe; Cris Pereira; Jorge da Borracharia; Gaudêncio; Badin o Colono|Badin; André Damasceno; Ciro Santos; Maria Clara Gueiros; Letícia Lima; Júlia Rabello; Fábio de Luca; Pedro Benevides; Karina Ramil; Evelyn Castro; Macla Tenório|Macla; Noemia Oliveira; Joel Vieira; Vini Maga; Victor Ahmar; Bruno Romano; Cezar Maracujá|César Maracujá; Rodela; Gui Uzeda; Buiú; Saulo Laranjeira; Canarinho; Roni Rios|Velha Surda; Zilda Cardoso|Catifunda; Consuelo Leandro; Nair Bello; Borges de Barros; Jô; Eliezer Motta; Alcione Mazzeo; Lug de Paula|Seu Boneco; Nizo Neto; Antônio Carlos Pires|Joselino Barbacena; Orlando Drummond|Seu Peru; Francisco Milani|Pedro Pedreira; Tião Macalé|Macalé; Roberto Guilherme|Sargento Pincel; Dino Santana; Renato Corte Real; José Vasconcellos|José Vasconcelos; Ivon Curi; Violeta Ferraz; Zé Trindade; Alvarenga e Ranchinho; Nhô Totico; Barnabé; Jorge Dória; Paulo Gracindo; Luís Carlos Miele|Miele; Tutuca; Elke Maravilha; Mamma Bruschetta; Stella Freitas; Cláudia Raia; Débora Bloch; Regina Casé; Fernanda Young; Hubert Aranha; Reinaldo Figueiredo|Reinaldo; Maria Paula; Bola|Marcos Chiesa; Emílio Surita|Emílio; Tatola; Marcinho Eiras; Marlei Cevada|Nina; Laila Zaid; Gabriel Louchard; Gigante Leo; Lindsay Paulino; Bruna Braga; Bruno Costoli; Murilo Moraes; Diguinho Coruja|Diguinho; Ary França; Renan da Resenha; Esse Menino; Livia La Gatto; Marcelo Adriano; Ademara; Blogueirinha; Pedro Ottoni; Edmilson Filho|Cine Holliúdy; Halder Gomes; Haroldo Guimarães; Bolachinha; Mução|Rodrigo Vieira Emerenciano; Coxinha e Doquinha|Coxinha; Rossicléa|Valéria Vitoriano; Ciro Botelho; Zé Modesto; Picolina; Aluísio Júnior; Espanta Jesus|Espanta; Jeison Wallace; João Cláudio Moreno; Amauri Jucá; Tiago Dionísio; Lailtinho Brega
mx_youtuber_br
+r Felca; Natan por Aí; Kéfera|Kéfera Buchmann; Você Sabia; Orochinho; Jout Jout|Júlia Tolezano; Lucas Rangel; Luba|LubaTV; Canal Nostalgia; Camila Loures; Deolane Bezerra|Deolane; Luva de Pedreiro; Toguro; Renato Cariani|Cariani; Monark; Igor 3K|Igor; Malena|Malena Nunes; AuthenticGames|Marco Túlio; Jazzghost; Feromonas; Davy Jones; Alok; PlayHard|Bruno PlayHard; Cerol; Piuzinho; El Gato; Camila Coutinho; Galinha Pintadinha; KondZilla|Konrad Dantas; Planeta das Gêmeas; Crescendo com Luluca|Luluca; Neagle; Renato Garcia; João Caetano; Flakes Power; Franciny Ehlke; Taciele Alcolea; Vanessa Lopes; Álvaro Xaro|Álvaro; Lucas Guedes; Gustavo Tubarão; Emilly Vick; Beca Barreto; Pequena Lo; Mandy Candy; Maju Trindade; Nath Finanças; Thiago Nigro|Primo Rico; Primo Pobre|Eduardo Feldberg; Me Poupe|Nathalia Arcuri; Pablo Marçal; Foquinha; Blogueirinha; Paulinho o Loko|PaulinhoLOKObr|Paulinho; brTT; Fallen; Bak; LOUD; Omelete; Sacani|Sérgio Sacani; Ciência Todo Dia|Pedro Loos; Fatos Desconhecidos; Everson Zoio|Zoio; Gil do Vigor
+e Pai Também Joga; Bibi Tatto; Cronos|Cronosbr; Moonkase; Afreim; Gustavo Paródias; Totoro|Gabriel Totoro; Canal Canalha; Brancoala; Amandinha; Lucan Pevidor|Lucan; Frei Gilson; Painzeiro; José Totoy; Ju Araújo; Jooj Natu|Jooj e Natu; Giuliana Mafra; Leozinn 077; Walace Freerunner; FitDance; Daniel Saboya; Tales Bento; Clash com Nery; 77 Minutoz; Biel Gen; Mateus Erd; Maiki021; Irmãos Neto; Marcos Castro|Castro Brothers; Ludoviajante; Meteoro Brasil; Buenas Ideias|Eduardo Bueno|Peninha; Leandro Karnal; Gabriela Prioli; Rita von Hunty|Tempero Drag; Jones Manoel; Ian Neves; Chavoso da USP; Gustavo Gayer; Mamãe Falei|Arthur do Val; Izzy Nobre; Mystery Guitar Man; Joe Penna; Cadu Donato; Danielle Noce|Dani Noce; Ana Maria Brogui; Cozinha pra 2; Mohamad Hindi; Rolê Gourmet; Raiza Costa; Karol Pinheiro; Evelyn Regly; Flávia Calina; Alice Salazar; Coisa de Nerd|Leon e Nilce|Nilce; Cadê a Chave; Nilce Moretto; Zelune; Rakin; Bagi; MeiaUm; Sidão do Game; Funky Black Cat; Gordox; Colônia Contra-Ataca; Miriam Castro; Refúgio Cult; Dalenogare; Isabela Boscov; Cartolouco; Alê Oliveira; Fui Clear; Vitinho; Luquet4; Karoline Lima; Lucas Lira; Sunaika; Kleber Bambam; Léo Stronda; Ramon Dino; Leandro Twin; Laércio Refundini; Richard Rasmussen; Biólogo Henrique|Henrique o Biólogo; Assombrado|Ana Paula Mira; Jaqueline Guerreiro; Marcelo Milos; Acredite ou Não; Professor Noslen|Noslen; Ferretto|Professor Ferretto; Paulo Jubilut|Jubilut; Gretchen
+m Lord Vinheteiro; Inês Brasil; Márcia Goldschmidt; Nyvi Estephan; Ariadna Arantes; Ygona Moura; Thelma Assis; Antônia Fontenelle; Maya Massafera|Maya Mazzafera; Wanessa Wolf; Bryanna Nasck; Laura Sabino; Sher Machado; Camilla de Lucas; Izabella Camargo; Paulo Kogos|Paulo Hugenneyer Kogos; Ismeiow; Menina da Bota; Maíra Cardi|Cardi Nigro; Thais Carla; André Young|Amdré Young; Bela Gil; Gleici Damasceno; Fred Bruno|Bruno Fred; Tiago Santineli|Tiago Santinelli; Macla Tenório; Sandra Duailibe; Gabriel Monteiro; Guilherme Zaiden; Spartakus Santiago; Rafael Uccman|Rafael Francisco Batista; Juvi Chagas; Thiago Braga; Gustavo Ferrarezi; Gostoso da Paulista; Thiago Ferreira; Lívia Zaruty; Jaquelline|Jaquelline Grohalski; Cristian Wariu|Cristian Wariu Tseremey'wa; Lucas Selfie|Lucas Maciel; GGeasy; Sunaika Bruna; Duda Reis; Bernardo Küster; Suelen Arrigo; Professor Jubilut; Bruno Formiga; Doutor Fran; Fefe Schneider; Thiessita; Venê Casagrande; Aline Szewkies|Israel com Aline; Bianca Mól; FunBABE; Alessandro Garcia; Games EduUu
+l Vovô Anésio|Vovô do Brasil
mx_apresentador
+r Celso Portiolli|Portiolli; Sikêra Júnior; Maju Coutinho; Celso Freitas; Britto Jr; Denílson; Rebeca Abravanel; Paulo Vieira; Olga Bongiovanni; Edu Guedes; João Kléber; Carlos Alberto de Nóbrega; Carla Vilhena; Chico Pinheiro; Ana Paula Padrão; Marcelo Tas; Rafinha Bastos; Geraldo Luís
+e Rachel Sheherazade; Boris Casoy; Ricardo Boechat|Boechat; Roberto Cabrini; Ana Paula Renault; Didi Effe; Cazé Peçanha|Cazé; Casimiro; Daniella Cicarelli|Cicarelli; Fernanda Paes Leme; Márcio Garcia; Iza; Bela Gil; Rita Lobo; Palmirinha; Erick Jacquin|Jacquin; Mariane; Yudi|Yudi Tamashiro; Priscilla Alcantara|Priscilla; Jackeline Petkovic|Jackeline; Vovó Mafalda; Bozo; Fernando Rocha; Mari Palma; Phelipe Siani; Cléber Machado; Luís Roberto; Everaldo Marques; Felipe Andreoli; Ivan Moré; Glenda Kozlowski; André Marques; Dani Calabresa; Regina Volpato; Richard Rasmussen; Karyn Bravo; Carlos Nascimento; Joseval Peixoto; Marcelo Adnet; Leo Dias; Tino Marcos; Mauro Naves; Eri Johnson; Netinho de Paula; Gilberto Barros|Leão; Amaury Jr|Amaury Junior; Goulart de Andrade; Lacombe|Luís Ernesto Lacombe; Tralli|César Tralli|Cesar Tralli; Poliana Abritta; Michelle Loreto; Mariana Ferrão; Otaviano Costa; Dony De Nuccio; Rodrigo Bocardi; Alan Severiano; Gloria Vanique; Valéria Monteiro; Lillian Witte Fibe; Leda Nagle; Ney Gonçalves Dias; Silvia Poppovic; Claudete Troiano; Ione Borges; Ofélia; Soninha; João Gordo; Cuca Lazzarotto; Titi Müller; Bianca Andrade; Thiago Oliveira; Rafael Portugal; Emílio Surita; Benjamin Back; Mauro Beting; PVC; Flávio Prado; Juca Kfouri; Jorge Kajuru|Kajuru; Téo José; Fiori Gigliotti; Osmar Santos; Dudu Camargo; Marcão do Povo; Luiz Bacci|Bacci; Percival de Souza; Gil Gomes; Afanásio Jazadji; Luiz Carlos Alborghetti|Alborghetti; Bruno Cabrerizo; Camila Alves|Camila McConaughey|Camila Alves McConaughey; Carolina Ferraz; Leila Lopes|Leila Gomes Lopes; Carla Perez
+m Jana Ina Zarrella|Jana Ina; Wallace Souza; Ana Paula Oliveira; Ingrid Guimarães; Oscar Filho; Miriam Leitão; Íris Stefanelli; Camila Queiroz; Felipe Folgosi; Falcão; Tamara Taxman; Fernanda Young; Paulo Henrique Amorim; Raul Roulien; Bela Fernandes; João Vicente de Castro|João Vicente; Lucinha Lins; Luigi Baricelli; Amanda Françozo; Ana Paula Araújo; Lombardi|Luiz Lombardi Neto|Luís Lombardi Neto; Solange Couto; Thaíde; Tom Cavalcante; Pathy Dejesus|Pathy Di Jesus; Vivian Amorim|Vivian Silveira Amorim; Geovanna Tominaga; Alex Escobar; Rafael Baronesi; Helen Ganzarolli|Helen Ticiane Ganzarolli; Cristina Lyra|Cristina Lyra Fialho; Marcos Hummel; Soninha Francine|Sonia francine; Thaís Fersoza|Thaís Fersoza Teló; Daniela Albuquerque|Daniela Albuquerque Dallevo; Meiry Lanunce; Candy Mel; PC Siqueira; Madeleine Rosay; Arlindo Grund; Olivier Anquier; Luisa Micheletti|Luisa Michelette; Rafafá; Miriam Batucada|Miriam Angela Lavecchia; Murilo Leite; Paulo Bonfá|Paulo Roberto Bonfá; Renato Cardoso|Renato Costa Cardoso; Jimy Raw; Íris Lettieri|Íris Lettieri Costa; Antônia Fontenelle; Rodrigo Capella; Rodrigo Scarpa; Clarice Amaral; Maria Paula|Maria Paula Fidalgo; Sabrina Parlatore; MariMoon; Gil Jung|Gilmara Jung; Maya Massafera|Maya Mazzafera; Mamma Bruschetta; Ernesto Paglia|Ernesto George Paglia; Marco Bianchi; Lígia Mendes; Marcelo Augusto|Marcelo Augusto Oliveira; Denny Oliveira|Denisson Oliveira Lima; Léo Oliveira; Raimundo Varela; Renata Simões; Rita Batista; Álvaro Garnero; Tati Machado; Valéria Almeida; Elisama Santos; Jorge Araújo; Tiago Pavinatto|Pavinatto; Cariúcha; Bento Ribeiro; Ronaldo Rosas; Alan Frank; Gastão Moreira; França Teixeira|Antônio França Teixeira; Cristian Dimitrius; Bruno Heder|Bruno Trench Heder; Bruno De Luca; Thomas Roth|Thomas Marco Roth; Luiza Zveiter|Luiza Diz Zveiter; Sebastião Belmino; Luciano Potter; Julia Petit; Érico Brás; Marina Santa Helena; Jorge Portugal; Henrique Oliveira|José Henrique Oliveira; Aldri Anunciação; Cristina Brasil; Tatiana Dumenti; Fabíola Cidral|Fabíola Sanchez Cidral; Marcelo Zangrandi; Cíntia Capri; Daniel Bork; Danielle Monteiro; Jacaré; Mazinho Quevedo; Paulo Oliveira; Esther Jablonski; Sandro Ivanowski|Alessandro Ivanowski; Zé Américo|José Américo Nicolini; João Paulo Krajewski|João Krajewski; Thiago Mastroianni|Giacomo Mastroianni Tertius; João Amorim|João Amorim Sobrinho; Emmerson José; Talitha Morete; Rogério Forcolen; Barbara Thomaz; Miguel Coelho; Adriana Perroni; Giovanna Nader; Mariane Dombrova; Mauro Zukerman; Carol Fiorentino|Carolina Dangelo Fiorentino; Lívia Zaruty; Emilim Schmitz|Emilim Magda Schmitz; Carol Minhoto|Carolina Minhoto Yazbek; Rufis Junior; Keila Boaventura|Keyla boaventura; Arthur Veríssimo; Caio Braz; Chris Nicklas; Gérson de Abreu; Gontijo Teodoro|Gontijo Soares Theodoro; Guilherme Arruda; Cris Poli; Cleo Brandão; Carol Maglio
+l Donizetti Adalto; Jacinto Figueira Júnior|Jacintho Figueira Júnior; Juarez da Tekpix; Ronaldo Resedá
am_ator
+r Pedro Cardoso; Lúcio Mauro Filho; José Loreto; Isabel Teixeira; Rodrigo Simas; Giovanna Ewbank; João Guilherme; Sérgio Guizé; Cacau Protásio; Tom Cavalcante; Luis Gustavo; Bella Campos; Xamã; Hebe Camargo; Tonico Pereira; Domingos Montagner; Ricardo Tozzi; Rômulo Arantes Neto; Guilherme Leicam; Cleo Pires|Cleo; Tuca Andrada; Pérola Faria; Arthur Aguiar; Rayana Carvalho; Emilio Dantas; Renato Góes; Johnny Massaro; Rafa Kalimann; Gkay; Danilo Mesquita; Lucy Ramos; Erika Januza; Jonathan Azevedo; Leandro Firmino|Zé Pequeno; André Ramiro; Caio Junqueira; Camila Márdila; Ana Paula Tabalipa; Mônica Martelli; Diogo Vilela; Rocco Pitanga; Jackson Antunes; Leopoldo Pacheco; Bruno Mazzeo; Sérgio Hondjakoff|Cabeção; André Marques|Mocotó; Bruno De Luca; Thiago Rodrigues; Bárbara Borges; Zezeh Barbosa; Solange Couto; Aline Borges; Valentina Herszage; Valentina Bandeira; Theresa Fonseca; Ícaro Silva; Clara Moneke; Barbara Reis; Duda Santos; Samuel de Assis; Amaury Lorenzo; Mário Frias; Felipe Camargo; Kadu Moliterno; André de Biase
+e Nuno Leal Maia; Almir Sater; Zilka Salaberry; Ary Coslov; Carmen Miranda; Tereza Rachel; Berta Loran; Carlos Moreno; Bussunda; Alexandre Frota; Welder Rodrigues; Otávio Müller; Rosane Gofman; Cássio Scapin; Pascoal da Conceição; Luciano Amaral; Cinthya Rachel; Fredy Állan; Wolf Maya; Marcelo Faria; Ângelo Antônio; Ângelo Paes Leme; Oscar Magrini; Taumaturgo Ferreira; Leonardo Brício; Leonardo Miggiorin; Max Fercondini; Micheline Machado; Joaquim Lopes; Sidney Sampaio; Juan Alba; Luiza Brunet; Yasmin Brunet; Maria Clara Gueiros; Mariana Santos; Jéssica Ellen; Jeniffer Nascimento; Hanna Romanazzi; Giulia Costa; Gabriel Godoy; Felipe Simas; Enrique Diaz; Eduardo Sterblitch; Drico Alves; Dani Calabresa; Claudia Alencar; Bete Coelho; Bárbara Evans; Armando Babaioff; Ana Hikari; Ailton Graça; Lorena Queiroz; Igor Jansen; Sophia Valverde; Jean Paulo Campos; Nicholas Torres; Lucas Santos; Bia Arantes; Fernanda Concon; Thomaz Costa; Stefany Vaz; Giovanna Lancellotti; Giovanna Grigio; Manu Gavassi; Bruno Montaleone; Ghilherme Lobo; Glen Powell; Barry Keoghan; Bad Bunny; Anitta; Chico Buarque; Rita Lee|Rita Lee Jones; Ivete Sangalo|Sangalo; Roberto Carlos|Rei Roberto Carlos; Glauber Rocha; Sandy|Sandy Leah|Sandy Leah Lima; Eugene Hütz; Carolina Dieckmmann|Carolina dieckman|Carolina Dieckmann Worcman; Ruy Guerra|Rui Guerra; Carlos Saldanha; Dorival Caymmi|Caymmi; Valentina Sampaio; Camila Alves|Camila McConaughey|Camila Alves McConaughey; Angélica; Lu Andrade|Luciana Andrade|Luciana de Andrade; Helô Pinheiro|Heloísa Pinheiro; Nathalia Kaur|Nathália Pinheiro; Abdias do Nascimento|Abdias Nascimento; Elba Ramalho; Gretchen; Maysa; Fábio Barreto; Inezita Barroso|Inesita Barroso; José Mojica Marins; Erasmo Carlos|Erasmo Esteves; Ney Matogrosso; Luísa Sonza|Luísa Gerloff Sonza; Margareth Menezes
+m Rafinha Bastos|Rafael Bastos Hocsman; Gaby Amarantos; Herivelto Martins; Shaolin; Cíntia Dicker|Cintia Schneider Dick|Cíntia Schneider Dicker; Gugu Liberato|Augusto Liberato|Antônio Augusto Liberato; Oscar Filho; Bibi Ferreira|Abigail Ferreira|Abigail Isquierdo Ferreira; Sabotage; Ana de Hollanda; Fábio Jr.|Fábio Júnior.; Agnaldo Rayol|Aguinaldo Rayol|Agnaldo coniglio rayol; Supla; Jerry Adriani; Roberta Close|Roberta Gambine Moreira; Sérgio Ricardo; Dircinha Batista; Letrux; Gloria Groove; Any Gabrielly; Susana Werner; Luz del Fuego; Negra Li; Doris Monteiro|Adelina dóris monteiro; Mariana Rios|Mariana Rios Botelho; Paulinho Moska|Moska; Rômulo Arantes; Celly Campello; Aloysio de Oliveira; Ary Toledo; Daniel|Cantor Daniel|José Daniel Camillo; Kevin Alves; Sandra Annenberg|Sandra Annemberg; Vittorio Capellaro; Tom Payne|Thomas Payne; Marília Gabriela; Fausto Fawcett|Fausto Borel Cardoso; MC Cabelinho; Jards Macalé; Thammy Miranda|Thammy Gretchen; Nego do Borel; Jullie; Ana Botafogo; Juan Daniel|Joan Daniel|Juan Daniel Ferrer; Nana Gouvêa|Nana Gouvêia; Rafael Cortez; Nicole Bahls|Nicole Mariana Bahls; Danilo Gentili|Comendador Gentili|Danilo Gentili Jr.; Bernardo Velasco; Alexandra Richter; Lourdinha Bittencourt; João Caetano; Lia Torá; Luigi Baricelli; Chandelly Braz; Lívia Andrade; Marcelo Adnet|Marcelo França Adnet; Maíra Charken|Maíra Charken Carneiro; Malu Rocha; Malu Rodrigues; Monique Evans; Regina Braga; Marcello Melo Jr.; Simone Soares; Rodrigo Faro|Rodrigo Alcazar Faro; Sandra Pêra; Marcelo Madureira|Marcelo Barreto Garmatter|Marcelo Garmatter Barretto; Maria Cláudia; Maria Ceiça; Marco Luque|Marcos Luque Martins; Plínio Marcos; Ada Chaseliov; Adhemar Gonzaga|Ademar gonzaga; Marly Marley; Fábio Audi; Maximira Figueiredo|Maximira Figueiredo Gagliano; Maytê Piragibe|Maitê Piragibe; Mesquitinha; Miriam Pires|Myriam Pires; Theresa Amayo; Laura Suarez; Virginie Boutaud; Márcia Cabrita; Tess Amorim|Tess Amorim Coelho; Anna Rita Cerqueira; Daphne Bozaski; Patrícia de Sabrit; Cláudia Magno; Rhaisa Batista|Rhaisa Gomes Batista; Leandro Lima|Leandro Lima Lemos; Rogéria; Cléo de Verberena|Cleo Verberena; Sacha Bali; Sandra Bréa|Sandra Bréa Brito; Tom Karabachian; Laryssa Ayres; Thalita Carauta; Fábio Lago; Jesus Chediak; Giulia Benite|Giulia Barreto Benite; Sílvia Waiãpi|Sílvia Nobre|Sílvia Oiampi; Guilherme Seta; Hugo Bonemer|Hugo Angeli Bonemer; Nelma Costa; Iracema de Alencar; Anilda Leão; Rodolfo Bottino; Kéfera Buchmann; Bruna Hamú|Bruna Hamú Feltrim; Gabriela Loran; Cláudio Marzo; Maria Sílvia; Mário Cardoso; Toni Garrido; Nildo Parente|Nildo Gomes Parente; Ronny Kriwat; Flávio Galvão; Yara Amaral|Iara Amaral; Gracindo Júnior|Gracindo Jr.; Geovanna Tominaga; Zózimo Bulbul; Renata Dominguez; Henriette Morineau; Priscila Sol|Priscila Moura Faria; Christiana Guinle; Alberto Guzik; Alexandre Barillari; Adão Dãxalebaradã; Castro Barbosa; Anilza Leoni; Carlos Kurt; Lílian Lemmertz|Lílian Lemmertz Dias; Jônatas Faro|Jônatas Grassia Faro; João Gabriel Vasconcellos; Raphael Viana|Raphael Pereira Vianna; Adriano Garib; Ana Lúcia Menezes|Ana Lúcia Meneses; Guilhermina Guinle; Babi Xavier|Anna bárbara xavier; Adele Fátima|Adele Fátima Hahlbohm; Jorge Fernando; Celso Frateschi; Adriana Alves; Tânia Maria; Eduardo Conde; Edyr de Castro|Edyr duque|Edyr Duqui; Graziella Schmitt|Graziella Schmidtt; Lisa Negri; Jorge Lafond|Jorge laffond; Laila Zaid|Laila Zajdenweber Kelson; Cleyde Yaconis|Cleyde Becker Yaconis; Nelson Dantas; Luana Tanaka|Luana Tanaka Ostan; Heloísa Helena; João Vitor Silva; Luciana Braga; Phellipe Haagensen; Francisca Queiroz; Benki Piyãko|Benki Piãnko|Benki Ashaninka; Antonio Tabet; José Dumont; Lara Rodrigues; Leonardo Medeiros; Jessika Alves; Luiza Valdetaro; Luiz Carlos Tourinho|Luís carlos tourinho; Lupe Gigliotti; Lívian Aragão|Lívia Aragão; Mariana Molina; Paulo Miklos; Alda Garrido|Alda Palm Garrido; Sérgio Abreu; Rui Ricardo Diaz; Tammy Di Calafiori; Viétia Zangrandi|Viétia Rocha|Viétia Rocha Zangrandi; Vitória Frate; Victor di Mello|Victor di Melo; Thaís Pacholek|Taís Pacholek|Thais Pascholek; Ted Boy Marino|Mario Marino; Karol Lannes; Ítala Nandi|Ittala nandi; David Cardoso; Simone Zucato; Clara Ricciolini; Victor Wagner|Víctor Vágner; Mario Brasini; Agildo Ribeiro|Agildo Barata Ribeiro; Michelle Batista; Rita Batata; Miá Mello; Michel Gomes; Nany People; Nanda Ziegler; André Gonçalves|André Gonçalves Barbosa; Neila Tavares|Neila Marize Tavares; Konstantino Atan; Eliza Joenck|Eliza Joenck Martins; Annik Malvil|Annik Deligani; Laila Garin|Laila Miranda Garin; Neusa Maria Faro; Antônio Pompêo; Braz Chediak; Olívia Torres; Orival Pessini; Pathy Dejesus|Pathy Di Jesus; Rodrigo Rodrigues; Clarisse Abujamra|Clarisse Mattos Abujamra; Paulo Silvino; Perry Salles; Marcus Ornellas; Crispim do Amaral; Bruna Griphao|Bruna Grigoriadis Orphao; Rafael Almeida|Rafael Araújo Almeida; Cyria Coentro; Renée de Vielmond; Ricardo Schnetzer; Denise Stoklos; Ricky Tavares; Rita Cléos|Rita Schadrack; Dilma Lóes; Gabriela Medvedovsky|Gabriela Medvedovski; Rodolfo Mayer|Rodolfo Jacob Mayer; Djenane Machado|Djenane Vasconcelos Machado; Manoela Aliperti; Dulcina de Moraes|Dulcina de Morais; Sebastião Vasconcelos|Sebastião Vasconcellos; Carlo Porto; Elias Gleizer|Elias Gleiser; Cynthia Senek; Suzane Carvalho|Suzanne Carvalho; Etty Fraser|Etty Frazer; Evandro Mesquita; Kaysar Dadour; Rafael Miguel|Rafael Henrique Miguel; Pedro Novaes; Júlio Oliveira; Cláudia Celeste; Viih Tube; Viviane Porto|Viviane Porto Silva; Zilda Cardoso; Maria Brechane|Mari Brechane|Maria Eduarda Brechane; Irene Brietzke; Ivo Müller; Leonardo Vieira; Carola Scarpa; Camila Rodrigues|Camila Minosso Rodrigues; Guilherme Karam|Guilherme Karan|Guilherme Pontes Karam; Júlio Chaves; Bruna Carvalho; Luisa Arraes|Luisa Cavendish Arraes; Isadora Cruz|Isadora Cruz Rocha; Edwin Luisi|Edwin Frederico Luisi; Dedé Santana; Thelma Reston|Telma reston; Zeni Pereira; Eduardo Dussek|Eduardo Dusek; Carlos Kroeber|Carlos Henrique Kroeber; Ildi Silva|Ilde silva; Paulo Gorgulho|Paulo César Gorgulho; Giuseppe Oristanio; Cláudio Corrêa e Castro; Roberto Pirillo; Nádia Lippi; Nicole Puzzi; Abel Pêra; Lídia Brondi; Oswaldo Louzada|Osvaldo Louzada; Leilah Moreno; Carlos Alberto de Nóbrega; Lennie Dale; Daniel Ávila|Daniel Rosenzweig Ávila; André Filho; André Di Mauro|André felippe; André Vasco; Ana Maria Magalhães; Adriana Ferreyr; Anna Sophia Folch; Charles Möeller; Charles Paraventi; David Brazil|David Brasil; Karina Perez; Christiana Ubach|Christiana Monteiro Peres; Dhu Moraes|Dulcilene Moraes; Kiara Sasso; Letícia Isnard; Eliezer Gomes; Lica Oliveira; Guilherme Leme; Leda Nagle; Bruno Fagundes|Bruno Carvalho Fagundes; Júlia Gomes; José Santa Cruz; Caio César; Luíza Curvo|Luísa curvo; Dani Moreno|Daniele Moreno; Lígia Cortez; Marcela Barrozo; Fernanda Nobre|Fernanda Nobre Trancoso; Giselle Batista; Maria Clara Spinelli; Mário Schoemberger|Mário schoembergher; Zezé Macedo; Regininha Poltergeist; Rodolfo Arena|Angelo Arena; Sérgio Mallandro|Mallandro; Marco Ricca|Marco Antonio Ricca; Marcos Pitombo; Maria Alves|Maria Dealves; Cláudio Cunha; Bianca Salgueiro; Carmem Verônica|Carmen Verônica; Ewerton de Castro; Mayara Magri; Rafaela Mandelli|Rafaella mandelli; Miguel Rômulo; Victor Fasano; Virginia Cavendish|Virginia Cavendish Moura; Rainer Cadete; Miguel Magno; Paulo Tiefenthaler|Paulo Roberto Tiefenthaler; Miguel Thiré; Moacyr Franco|Moacir Franco; Monique Curi|Monique Waller Curi; Amandha Lee; Lucy Alves|Lucyane Pereira Alves; Grace Passô; Otávio Júnior; Vera Setta|Vera Lúcia Setta; Thaís Melchior; Cláudia Missura; Alejandro Claveaux|Alejandro Claveaux Martinez; Laís Pinho; Bia Lessa|Beatriz ferreira lessa; Kíria Malheiros; João Baldasserini; Odilon Wagner; Mariah da Penha; Bruno Sutter; Patrícia Barros; Felipe Titto|Felipe Daniel Titto; Cláudia Lira|Cláudia Vasconcelos Lira; Aline Dias|Aline Dias Pacheco; Pietro Mário; César de Alencar; César Filho; Debby Lagranha; Maju Trindade; Roberto Guilherme; Rodrigo Phavanello|Rodrigo Phavanelo; Xande Valois; Dóris Giesse|Doris Gise; Rui Resende|Ruy Resende; Silvero Pereira; Giovana Cordeiro; Bella Piero; Eduardo Melo|Eduardo Wanderley Melo; Elaine Cristina; Edy Star; Emiliano Queiroz|Emiliano Queirós; Emílio de Mello; Emilio Di Biasi; Eri Johnson|Eri Johnson Oliveira; Suzana Pires; Suzy King; Tatyane Goulart|Tatyane Fontinhas Goulart; Fernando Ramos da Silva; Henrique Vieira|Pastor Henrique Vieira; Flávia Monteiro|Flávia Soares Monteiro; Nabiyah Be; Thierry Figueira; Tiago Abravanel; Titina Medeiros; Valentina Bulc; Iride Semprini; Gaga de Ilhéus; Umberto Magnani|Humberto Magnani; Yeda Brown; Gil Brother Away|Away Nilzer; Guilherme de Pádua; Vitor Novello|Vitor Novello Moreira; Max Petterson|Max Petterson Monteiro; Gilmara Sanches; Domitila Barros; Guilherme Briggs|Guilherme Neves Briggs; Haroldo Costa; Henriqueta Brieba|Enriqueta Nogués Brieba; Gésio Amadeu; Yara Cortes|Iara Cortes; Hermila Guedes; Hildegard Angel; Darwin Del Fabro; Ida Gomes; Alice Carvalho; Ilva Niño; Inez Viegas; Manoel F. de Araújo; Lídia Mattos|Lidia Matos; Elisa Fernandes; Jorge Dória; Vanessa Silva|Vanessa Marques; Aderbal Freire Filho; Anajú Dorigon; Maria Joana; Yara Charry; Dário de Castro; Carlo Briani; Brendha Haddad|Brendha Prata Haddad; Carlos Zara|Antônio Carlos Zarattini; Beatriz Lyra; Dani Valente|Danielle Valente; Marcelo Picchi; Gilberto Martinho; Martha Overbeck|Marta Overbeck; Joana Balaguer; Nazaré Pereira; Mila Moreira; João Bethencourt; Ivon Curi|Ivon cury; Fábio Lucindo; Lisandra Souto; Johnny Hooker; Ana Ariel; Simone Moreno; Jonas Mello; Yanna Lavigne|Yanna Lavigne Inagaki; Karen Junqueira; José Augusto Branco; Claudio Botelho; Clayton Silva; Ana Furtado; Manuel de Nóbrega|Manoel da Nóbrega; Jorge Cherques; Danieli Haloten; Alexia Dechamps; José Rubens Chachá|José Rubens Chasseraux; Ariela Massotti|Ariela Massoti; Daniel Rocha; Valter Santos; Adriano Reys; Adriana Garambone|Adriana Garambone Guerra; Elisa Volpatto; Dino Santana|Ondino Santana; Charles Emmanuel; João Carlos Barroso; Jorge Loredo|Jorge Rodrigues Loredo; Kissei Kumamoto; Kate Lyra; Kito Junqueira; Gisele Fróes|Gisele Salles Fróes; Luana Martau|Luana Luz Martau; Helber Rangel; Guilherme Berenguer|Guilherme Berenguer Santiago; Antônio Pedro; Antônia Fontenelle; Alinne Rosa; Juliana Boller; Luciana Vendramini|Luciana Regina Vendramini; Saulo Vasconcelos; Leonor Lambertini|Leonor Ema Lambertini; Bruno Dubeux; Louise D'Tuani; Thays Gorga|Thays Correa Gorga; Lucília Simões; Jean Garrett; Chris Couto|Christiane Couto; Katiuscia Canoro; Claudia Mauro; Luise Wischermann|Louise wischermann; Cacá Carvalho; Lidi Lisboa|Rafaela Lisboa; Cláudio Lins; Luíza Mariani; Luís Carlos Miele|Miéle; Léo Rosa; João Pedro Zappa; Lúcia Lambertini|Lúcia Victória Lambertini; Olair Coan|Olayr Coan; Manuel Pêra; Manuela do Monte; Marcius Melhem; Marco Antônio Gimenez; Walderez de Barros; Viana Júnior|Viana Jr.; Marcos Oliveira; Marcos Paulo|Marcos Paulo Simões; Tião Macalé; Thiago de Los Reyes; Fernanda Vianna; Consuelo Leandro; Cristina Aché; Mari Alexandre|Mary alexandre; Ubirajara Fidalgo; Maria Eduarda de Carvalho; José Carlos Burle; Maria Paula|Maria Paula Fidalgo; Marilena Ansaldi|Maria Helena Ansaldi; Carlos Casagrande; Miriam Freeland|Mirian freeland; Rubens Caribé; Marisa Prado; Marly Bueno; Mestre Salustiano|Manoel Salustiano Soares; Matheus Ceará; Mayana Neiva|Mayanna Neiva; Paulo Zulu; Hilton Cobra; Monah Delacy; Monique Alves|Monique Alves Frankenhuis; Murilo Couto; Teuda Bara; Fernanda Chicolet; Mário Lima; Sabrina Petraglia; Mariana Lessa; Nelson Freitas|Nelson Freitas Junior; Erick Barreto; Edmilson Filho; Nádia Carvalho; Cacá Rosset; Gil Coelho; Flora Diegues; Kiko Pissolato; Brita Brazil; Bruno Motta|Bruno Mota; Julia Konrad|Julia Konrad Viezzer; Buza Ferraz; Carla Ribas; Oswaldo Loureiro|Osvaldo Loureiro; Estela Ribeiro; Paula Lavigne|Paula Mafra Lavigne; Paulo César Grande; Carol Macedo|Caroline Macedo; Mariza Marchetti|Mariza Marchetti Salvi; Henrique Martins; Clóvis Bueno; Polliana Aleixo|Poliana Aleixo; Cláudia Wonder; Flávia Viana|Flávia Regina Viana; Cássio Ramos; Raymundo de Souza|Raimundo de Souza; Belmira de Almeida; Denoy de Oliveira; Dudu Camargo|Eduardo Camargo; Fausto Fanti; Pâmela Tomé; Caio Paduan|Caio Padui Paduan; Rodrigo Capella; Dionísio Azevedo|Dionisio de azevedo; Rodrigo Sant'Anna|Rodrigo Santana; Rolando Boldrin; Roney Villela; Ronnie Marruda; Dudu Azevedo; Rosaly Papadopol|Rosaly Davidman Papadopol; Pablo Morais; Gabriella Saraivah; Tereza Aragão; Juan Paiva|Juan Oliveira Paiva; Lorena Comparato; Romulo Estrela|Romulo Aranha Estrela; Sady Baby|Sady Plauth; Edy Cerri|Edi Cerri; Divina Valéria; Selma Lopes; Raphael Rossatto|Raphael Marques Rossatto; Eliane Lage; Suyane Moreira; Suzana de Moraes|Suzana Moraes; Suzy Arruda|Suzi Arruda; Suzy Rêgo|Suzy Sheila Rêgo; Esther Góes|Ester Góes; Sílvia Bandeira|Sylvia Bandeira; Sílvia Buarque; Eugênio Kusnet; Fabiano Augusto; Fafy Siqueira|Fafi Siqueira; Glamour Garcia|Daniela Glamour Garcia; Leo Belmonte; Antonio Saboia; Thales Pan Chacon; Daniel Rangel|Daniel Silva Rangel; Duda Matte; Ticiane Pinheiro; Aline Dahlen; Tony Ferreira; Tuna Dwek|Fortuna Dwek; Tânia Gaidarji; Vanja Orico; Thiago Gagliasso; Gabriella Di Grecco; Preta Ferreira|Janice Ferreira Silva; Gerson Brenner|Gérson Brener; Lucas Penteado|Lucas Koka Penteado; Tânia Bondezan; Gabriela Moreyra|Gabriela Moreyra Mendes; Geninha da Rosa Borges; Maria Bomani|Maria Andrade; Vitor Hugo; Geraldo Alves|Geraldo Hauers Alves; Gustavo Leão; Thomás Aquino; Laura Rauseo; Grace Gianoukas|Grace Mattos Gianoukas; Wendel Bezerra|Wendell Bezerra; Wanderley Cardoso|Wanderley Conti Cardoso; Wilma Henriques; Henrique Pires; Herval Rossano; Xisto Bahia|Xisto baia; Zé Carlos Machado|José Carlos Machado; Roberto Frota; Mauro Ramos; Sônia Dias; Íris Bruzzi; Ana Petta; Lucas Estevan Soares; Benedita Rodrigues; Igor Cotrim|Igor Cotrim Aires; Marianna Alexandre; Mell Muzzillo; Imara Reis; Inês Galvão; Isaura Bruno|Maria Isaura Bruno; Fábio Sabag; Pascoal Carlos Magno; Dimas Costa; Mamma Bruschetta; Mariana Nunes; Diego Montez|Diego Lima Montes; Leonardo Sierra Monteiro|Leonardo Monteiro; Felipe Roque; Christian Malheiros; Gabriel Santana|Gabriel Cordeiro Santana
+l Wilma Dias|Wilma Dias Grunfeld; Rubens Ewald Filho; Hélio Ary; Maria das Graças; Felipe Carone; Ângela Leal; Abrahão Farc; Ângela Figueiredo; Heitor Martinez|Heitor Martinez Mello; Dary Reis; Marcelo Médici; Nicola Siri|Nicola Vittorio Siri; Haroldo de Oliveira; Pio Zamuner|Pio Roberto Zamuner; Régis Cardoso; Narjara Turetta|Narjara Aparecida Turetta; Walter Bandeira; Lelita Rosa; Francisco Dantas; Franciely Freduzeski|Franciely Gonzaga Freduzeski; Joana Mocarzel|Joana morcazel; John Doo; José Carlos Sanches; Guilherme Cabral; Karina Dohme|Ka Dohme; Karina Barum|Karina Barum Lima; Lala Schneider; Lana Bittencourt|Lana Bitencourt; Afonso Nigro; Antônio Grassi; Karine Carvalho; Larissa Cunha; Larissa Vereza; Karin Rodrigues; Alba Valéria; Amin Khader|Amin Taher Khader; Ana Cecília Costa; Theo Matos; Adriano Stuart|Adriano Roberto Canales; Ida Celina; Susanna Kruger; José Vasconcellos; Bernardo Filaretti; Viviany Beleboni; Michel Joelsas; Leopoldo Fróes|Leopoldo Fróis; João Bourbonnais; João Acaiabe; Eunice Baía|Eunice Barros Baía; Leon Góes; Licurgo Spinola|Licurgo Ator; Lourdes Mayer; André Luiz Miranda; Ana Zimerman; João Sabiá; Eloína dos Leopardos|Eloína de Souza; Lafayette Galvão; Laura Lufési; Francisco Vitti; Thadeu Matos; Cláudio Fontana; Juliana Lopes|Juliana Lopes Leite; Alfredo Mesquita; Andréa Sorvetão|Andréa Faria Sorvetão; Lucas Cotrim; J. Silvestre|Jota silvestre; Juan Corona; Luciele Di Camargo; Lisandra Cortez; Leonardo Cortez; Ana Paula Vieira; Beto Simas|Alberto Simas; Branca Camargo; Berta Zemel|Berta Zemelmacher; Lola Brah; Bárbara Fazio; Bento Ribeiro; Bruno Heder|Bruno Trench Heder; Cinira Camargo; Cininha de Paula; Clarice Niskier; Luiz Carlos de Moraes; Luís Miranda; Luís Otávio Burnier|Luiz Otávio Burnier; Cláudia Mello|Cláudia Bertollosi Mello; Cláudia Rodrigues; Luiza Ambiel; Luís Ricardo|Luís Ricardo Monteiro; Clementino Kelé; Léa Camargo; Erom Cordeiro; Érico Brás; Lícia Magna; Gui Santana|Guilherme Ventura Santana; Lúcia Mello; Júlia Rabello; Letícia Lima; Lucas Salles; Lívia de Bueno; Caio Manhente; Marcella Rica; Manolo Rey; Pedro de Lara; Phil Miler; Cida Mendes|Aparecida Silva Mendes; Paulinho Gogó; Marcello Airoldi; Marcelo Aguiar; Marcello Escorel|Marcello Giuseppe Escorel; Alan Frank; Marcelo Ibrahim; Marcelo Mansfield; Marco Antônio Pâmio; André Valli; Andrea Paola; Armando Bógus; Marcos Wainberg|Marcos Waimberg; Conceição da Costa Neves; Augusto César Vannucci; Borges de Barros; Luciana Coutinho; Bia Bedran; Bibi Vogel; Duda Machado; Juan Manuel Tellategui; Guilherme Piva; Camila Guebur; Carlos Gregório; Maria Helena Pader; Ondina Clais Castilho; Mariana de Moraes; Mariângela Cantú; Pagano Sobrinho; Pepita Rodríguez|Pepita Rodrigues; Maria Pompeu|Maria Pompeo; Raoni Carneiro; Daniel Erthal|Erthal; Mariana Kupfer; Cláudio Jaborandy; Felipe Cardoso; Marisa Sanches|Marisa Sanchez; Marina Miranda; Rafael Calomeni|Rafael Fescina Calomeni; Mary Daniel; Mary Gonçalves; Luciana Paes; Alex Viany|Alex Vianny; Aldri Anunciação; Alexandre Lippiani; Alexandre Moreno; Matheus Costa; Alexandre Slaviero|Alexandre Slavieiro; Mayara Constantino; Alice Assef; Marcelo de Nóbrega; Rafael Infante|Rafael Infante Cancela; Miguel Arraes; Mira Haar; Miriam Mehler|Mirian Mehler; Amanda Acosta|Amanda Netto Acosta; Mika Lins|Mika Lins Glasberg; Miwa Yanagizawa|Elizabete Miwa Yanagizawa; Monique Lafond; Mouhamed Harfouch|Mohamed Harfouch; Marcus Majella; Amanda Diniz; Myrian Rios|Mírian Rios; Jarbas Homem de Mello; Josie Pessoa; Mário Benvenuti|Mario Benvenutti; Mário César Camargo; Márcia de Windsor|Marcia Barreto; Márcia Kaplun; Márcia Real; Mário Gomes; Márcia de Oliveira; Amir Haddad; Ana Carolina Dias; Ana Carbatti; Flávio Tolezani; André Barros; Verinha Darcy|Vera Dulce Darcy; Nando Cunha; Anderson Di Rizzi; Conchita de Moraes; Diego Cristo; Nancy Wanderley; Luccas Papp; Roberto Birindelli; Branca Feres; Gigante Léo; André Villon; Naruna Costa; Natalia Barros; Narciza Leão; Andréa Nóbrega; Dani Barros|Danielle Barros; Cauê Campos; Giovanna Rispoli|Giovanna Giudice Rispoli; Nico Puig; Nestor Amaral; Antônio Marcos; Nilza Monteiro; Marianna Armellini; Nydia Licia|Nídia Lícia; Aramis Trindade; Arlindo Lopes; Arlete Montenegro; Nélia Paula; Noemi Gerbelli|Noemi Gerbelli Capra; Allan Souza Lima; Ariclê Perez|Ariclê Peres; Nádia Maria; Olívia Araújo|Maria Olívia Araújo; Aurélio Teixeira|Aurélio Gianni Teixeira; Cadu Paschoal; Angel Ferreira; Benjamin de Oliveira|Benjamin Chaves; Bernadeth Lyzio; Bruno Miguel; Bruno Ferrari|Bruno Ferrari Olívio; Otaviano Costa; Bárbara Koboldt|Bárbara Kobolt; Cacau Melo|Cacau Mello; Carlos Alberto de Souza Barros; Patrícia Naves|Patrícia Novaes; Patrícia Scalvi; Lino Rojas; Patrícia Lucchesi|Patrícia Luchesi; Carlos Eduardo Dolabella; Pedro Osório; Carlos Augusto Strazzer; Carlos Bonow; Wal Schneider; Paula Braun; Carlos Machado; Fhelipe Gomes; Lizette Negreiros; Gabriel Totoro|Totoro; Paulo Castelli|Paulo Castelli Greven; Alexandre Garnizé; Paulo Figueiredo; Paulo Cintura|Paulo Cesar Rocha; Carlos Miranda; Carlos de Niggro; Carmen Violeta; Castro Gonzaga; Raphael Montagner; Cintia Rosa; Paulo Reis; Paulinho Serra|Paulo Serra; Saulo Meneghetti|Saulo Meneghetti Antunes; Fabi Bang; Carolinie Figueiredo|Carolinie Almeida Figueiredo; Pedro Paulo Rangel; Pedro Saback; Percy Aires; João Vithor Oliveira; Pedro Malta; Perfeito Fortuna; Quitéria Chagas; Christian Figueiredo; Cláudio Andrade; Pedro Furtado|Pedro Anjos Furtado; Rachel Ripani|Rachel Ripani Rach; Cristina Mutarelli; Cristina Pereira; Raquel Nunes|Raquel Nunes Novaes; Rafael Zulu; Ranieri Gonzalez; Cássio Reis; Célia Biar; Rafael Vinícius Losso|Rafael losso; Célia Helena|Célia Camargo Silva; Reinaldo Gonzaga|Reynaldo Gonzaga; Rayanne Morais; Daniel Dalcin|Daniel Dalcin Ribeiro; Aurora Fúlgida; Thomas Stavros; Reinaldo de Oliveira; Reinaldo Moraes; Daniel Del Sarto; Daniel Warren; Renato Corte Real; Renata Rosa; Daniel Zukerman|Daniel Zukerman Guendler; Daniela Carvalho; Daniela Galli|Daniela Gali; Darcy de Souza|Dalcyra de Souza; Ricardo Blat|Ricardo Barbosa Blat; Reny de Oliveira; Renato Restier; Ricardo Graça Mello; Nilza Magrassi; Barbara França; Denise Weinberg|Denise Espíndola Weinberg; Matheus Abreu; Myra Ruiz; Riva Nimitz|Riva Nimtzovitch; Dina Lisboa|Enedina lisboa; Júlio Machado; Oswaldo Sampaio; Roberto Bomtempo|Roberto Bontempo; Roberto Bonfim|Roberto Bomfim; Diogo Portugal; Roberto Maya; Roberto Palmari|Roberto Filipe Palmari; Robson Nunes; Diana Morel; Diva Pacheco; Djin Sganzerla; Rodrigo Veronese; Rafa Gomes|Rafaela Gomes; Rogério Márcico; Ronald Rios; Duam Socci; Duda Esteves; Dudu França; Rosa Marya Colin|Rosa Marya; Déa Selva; Débora Lamm; Dênis Derkian; Tarso Brant; Rudi Lagemann; Benjamin Herchcovitch; Eduardo Lago; Samantha Dalsoglio|Samantha Monteiro; Fernando Sampaio; Fernando Guerreiro; Sandra Barsotti; Sérgio Stern; Kevin Vechiatto; Eduardo Tornaghi; Sebastian Soul; João Paulo Lorenzon; Nieta Junqueira|Antonieta Junqueira; Elaine Mickely|Elaine Mickelly; Eliana Guttman; Edílson Oliveira; Shaila Arsene; Elisa Veeck|Elisa Vignochi Veeck; Chrysti Ane Lopes|Chrysti Ane; Elvira Gentil; Stella Miranda|Stela Miranda; Solange Frazão; Eric Surita; Bella Camero|Isabella Camero Serra; Sura Berditchevsky|Silvia Berditchevsky; Suzana Faini|Myriam Suzana Faini; Ernani Moraes|Ernani morais; Flavia Pavanelli|Flavia Martinez Pavanelli; Guilhermina Libanio|Guilhermina Jordano Libanio; Sérgio Loroza|Serjão Loroza; Sylvia Massari|Silvia Massari; Evandro Santo; Sérgio Malheiros; Talita Coling; João Fenerich; Maria Bopp; Sônia Mamede; Fauzi Arap; João Fernandes; Felipe Martins; Felipe Severo; Fernando Alves Pinto; Fernando Caruso; Fernando Eiras; Fernando Pavão; Joaquim Augusto Ribeiro de Sousa; Arany Santana; David Junior; Estela Sezefreda; Filipe Cavalcante; Danielle Anatólio; Flávio Bauraqui; Floriano Faissal; Flor Fernandez|Florina Fernandez; Theodoro Cochrane; Flávio Guarnieri; Thati Lopes; Naiumi Goldoni; Iolanda Braga|Yolanda Braga; Ivan Lima; Fúlvio Stefanini; Thiago Costa; Pedro Sol Victorino; Victor Meyniel; Ana Flávia Cavalcanti; Gleici Damasceno; Chica Santos|Chico Santos; Gabriel Sater; Fred Mayrink; Fábio Cardoso; Furtado Coelho; Thobias da Vai-Vai; Gabriel Gracindo|Gabriel Carvalho Gracindo; Thaynara OG|Thaynara Oliveira Gomes; Fábio Villa Verde; Fábio Pillar; Rafael Portugal; Gabriela Durlo; Ana Hartmann; Daniel Satti; Turíbio Ruiz; Julia Bobrow; Ana Caetano; Vanessa Machado|Vanessa mesquita; Vanusa Spindler|Vanusa Sppindler; Marina Mathey; Amanda Azevedo; Ana Paula Schneider; Madalena Nicol; Jessica Córes; Vanessa Alves; Victor Pecoraro|Victor Daniel Pecoraro; Vera Gimenez; Fernanda Honorato; Calí Boreaz; Gabriela Senra; Iléa Ferraz; Vilma Melo; Amanda Magalhães; Caio Horowicz|Caio Horowicz Rezende; Vera Nunes|Izaura Nunes Henriques; Lis Luciddi|Elizabete Soares Luciddi; Larissa Nunes; Virgínia Lane; Geraldo Casé|Geraldo César Casé; Geraldo Magela; Geraldo Cardoso Décourt|Geraldo décourt; Giselle Tigre|Gisele Tigre; Júlia Oristânio; Waldir Onofre|Waldyr Couto Onofre; Wanda Stefânia|Vanda Stefânia; Waldyr Sant'anna|Waldyr Santana; Evelyn Castro; Clarah Passos|Clara Ferreira Passos; Jeniffer Dias; Giordanna Forte; Walter Breda; Walter D'Ávila|Valter d'Ávila; Guilherme Boury; Wellington Nogueira; Wandeko Pipoca; Wandi Doratiotto; Henrique Stroeter|Henrique Cerqueira Stroeter; Hamilton Vaz Pereira; Helena Ramos|Benedita Helena Ramos; Helena Xavier; Zezé Fonseca; Gabriel Borgongino; Macla Tenório; Xuxa Lopes; Hilda Rebello; Hilton Lacerda; Hugo Possolo; Angela Dippe|Angela Dip; Hique Gomez; Zodja Pereira; Dimitri Biá; Geórgia Quental; Ísis de Oliveira; Hélio Cícero; Hylka Maria|Hylka Maria Ribeiro; Celso Guimarães; Maria Marighella|Maria Fernandes Marighella; Renata Carvalho; Úrsula Corona; Letícia Salles|Leticia Salles Rago; Igor Cosso|Igor Moraes Cosso; Dione Carlos; Diogo Almeida; Yuri Marçal; Ilana Kaplan; Dyogo Ramon; Ilya São Paulo; Mac Suara; Mari Krüger|Mariana Krüger Bueno; Gabriela Medeiros; Laura Castro; Irma Álvarez; Inês Peixoto; Iran Malfitano; Ionei Silva; Ivam Cabral; Ivan Cândido; Ivan Mesquita; Ivo Holanda|Ivo Holanda Barros; Jackson Costa; Jaime Costa|Jayme Costa; Janaína Ávila; Erika Menezes; Itália Fausta|Fausta Polloni; Abílio Pereira de Almeida|Abilio Almeida; Eduardo Drummond; Flávia Saddy|Flávia Fernandes Saddy; Marcelo Augusto|Marcelo Augusto Oliveira; Cecília Lemes; Brutus Pedreira; Mariana Xavier; Nikolas Antunes|Nikolas Lessa Antunes; Paulo Dalagnoli|Paulo Ricardo Dalagnoli; Gustavo Mendes|Gustavo Mendes Miranda; Junno Andrade; Filipe Bragança|Filipe Bragança Fonseca; Brenda Sabryna; Julio Adrião; Sandro Pedroso|Elissandro Pedroso; Duda Batsow; Guilherme Dellorto; Ravel Andrade; Stella Maria Rodrigues; Gabriela Petry|Gabi Petry; Wesley Guimarães; Paula Cohen; Fátima Mourão; Rodrigo Antas; Bia do Brás; Isolda Cresta; Jorge de Sá; Jorge Pontual; Josi Campos|Josy Campos; Jean Fercondini|Jean Kablukow Fercondini; Jeffersonn Silveira; Joaquim Assis; Joelson Medeiros; Jiddu Pinheiro; Jesuela Moro; Jerusa Franco; Júlio Braga; Júlia Feldens|Juliana Garcia Feldens; Joana Limaverde; Joffre Rodrigues; Jonathan Nogueira; Jones Melo; Júlio César Cruz; Júlio Conte; José Carlos Aragão; D'Artagnan Júnior|José D'Artagnan Jr; Jonas Torres; André Frateschi; Kananda Raia; Josie Antello; Fábio de Luca; Helena Albergaria; Karina Ferrari; Jordano Martinelli; Jorge Caetano; Jorge Botelho; Jeison Wallace; Júlio César; Júlio Levy; José Parisi; José Pimentel; José Roberto Jardim; José Maria Monteiro; José Joffily; Lala Deheinzelin|Lala Dehenzelin; Ademir Rosa; Jorge Coutinho; Klaus Novais; Kléber Macedo; Ademir Zanyor; Adilson Barros; Karla Muga; Karla Sabah; Kate Hansen; Lana Rhodes; Larissa Bracher; José Steinberg; José Trassi|Zé Trassi; Laura Barreto; Adriano Bolshi; Agnes Fontoura; Alcione Mazzeo; Alessandra Aguiar; Alessandra Verney; Laura de Vison; Ana Beatriz Cisneiros; Amélia Bittencourt; Tuanny Araújo; Francis Helena Cozta; Bruna Laynes; André Pimentel; Allana Lopes; Sumára Louise; Thelma Lúcia; José Victor Castiel|José Castiel; Antônio Ganzarolli; Kid Mahall; Kenya Costta; Tabatha Almeida|Tabatha Almeida Pedrosa; Dalmo Ferreira; Silvio Ferrari; Denise Crispun; Katia Bronstein|Katia B; Bia Santana; Sônia Zagury; Kássia Franco; Kátia d'Angelo; Laerte Morrone; Leandro Léo; Lavínia Pannunzio; Aguinaldo Camargo; João Augusto Soares Brandão; Leila Miranda; Leina Krespi; Bárbara Bruno|Bárbara Janette Miessa; José Maria Santos; José Miziara; José Mendes; Lia de Aguiar; Liana Duval; Alexandre Schumacher; Luana Carvalho; Lineu Dias|Linneu Dias; Lina Rossana; Linda Gay; Andréa Leal; João Paulo Adour; João Restiffe; Analu Prestes; Anastácia Custódio; Lauro Góes; João Signorelli; Pietro Antonelli; Felipe Solari; Cacá Ottoni; Luiza Romão; Izak Dahora; João Camargo|John Albert Camargo; Giovanna Jesus|Giovanna de Jesus; Kiko Mascarenhas; Carlos Francisco; Zahy Tentehar; Nando Brandão; Beto Bittencourt|Beto Bonequeiro; Breno Ferreira; Verônica Debom; Nikolly Fernandes; Gabriel Caon; Tita Maravilha; Elis Cabral; Caco Monteiro; Mauro Sousa; Gustavo Gasparani; Rafael Souza-Ribeiro; Fernanda Viacava; Eda Costa|Eda Costa Renzulli; João Victor Gonçalves; Sílvio Pozzato|Sílvio Pozatto; Mildred dos Santos; João Batista de Assis|João Batista; Joyce de Oliveira; Joyce Roma; João Carlos Bozzo Nascimento; João Francisco Garcia; Daniel Andrade; João das Neves; Jui Huang|Huang Cheng Jui; João Velho; João Victor d'Alves; Antônia Frering; Lucci Ferreira; Luci Pereira; Julciléa Telles|Julciléa Telles Ribeiro; Juliana Xavier|Juliana Tavares Xavier; Luciana Fregolente; Luciana Mizutani; Juliana Mesquita; Andréa Veiga|Andréa Mendes Veiga; Anna Cotrim; Anselmo Vasconcelos; Anna Markun; Lucianno Maza; Luciana Rigueira; Luciano Chirolli; Luca de Castro; Lucas Hornos; Letícia Navas|Letícia Medrano Navas; Jovane Nunes|Jovani Mendez Nunes; Joséphine Hélene; Juliano Ceglia; Julie Bardot; Luciene Adami|Luciane Adami; Jurema Reis; Jéssica Esteves; Lee Taylor; Leila Cravo; Leonardo Machado; Ariel Moshe; Arlindo Barreto; Ana Kutner; Ana Paula Guimarães; Augusto Vargas; Ayres Pinto|Ayres Marques Pinto; Bia Montez; Astolfo Araújo; Anderson Lau; André Arteche; Júlia Fajardo; Leonardo Carvalho|Leonardo Torloni Carvalho; Liza Vieira|Lisa vieira; Graziela Barduco; João José Pompeo|João José Pompeu; João Loredo; Lug de Paula; Ludy Veloso; Antônio Petrin; Aracy Cardoso|Aracy Cardoso Fróes; Lucy Meirelles; Lucy Mafra|Lucy Alves Gouvea; Bruno Gradim; Bruno Padilha; Bubuska Valença; Ludoval Campos; Lui Mendes; Luigi Picchi; Jacques Lagôa|Jaques lagoa; Luiz Antônio do Nascimento; Luísa Thiré; Luise Andruskevicius; Luiz Alberto Pereira|Luís Alberto Pereira; Luiz Carlos Buruca; Luiz Carlos Braga; Luiz Carlos Niño; Caio Romei; Carlos Sato; Carolina Holanda; Charles Myara; Charles Fricks; Chica Lopes; Celeneh Costa; Celi Ribeiro; Cidinha Milan|Maria Aparecida Milan; Kika Kalache|Cristiana Kalache; Chico Pennafiel; Cláudia Liz; Claudete Joubert; Luiz França; Luiz Guilherme; Luiz Henrique Nogueira; Luiz Magnelli|Luiz Caetano Magnelli; Luiz Maçãs|Luis Maçãs; Luiz Orioni; Luiz Paulo Vasconcellos; Cadu Fávero; Cassiano Carneiro; Caroline Molinari; Luiz Armando Queiroz|Luís Armando Queiroz; Luiz Baccelli; Cláudio Curi; Cláudio Manoel; Luli Miller; Luiz Serra; Lutero Luiz|Lutero Luis; Lurdinha Félix|Lourdinha Félix; Luís Queiroga|Luiz Queiroga; Luís Salém|Luiz salem; Luíza Barreto Leite; Cleiton Morais|Cleiton Leite Morais; Clemente Viscaíno; Luís Carlos Arutin|Luís Carlos Arutim; Luís Delfino; Luís Linhares|Luiz linhares; Daniel Uemura|Daniel Kazuo Uemura; Cléo de Páris; Lyliah Virna|Lyliá virna; Luíza Maranhão; Elisa Pinheiro; Lívia Falcão; Lívia Rossi|Lívia Rossy; Felipe Abib; Lídia Costa; Lígia Diniz; Lígia Fagundes; Lúcia Delor; Flavio de Souza; Larissa Erthal|Larissa Erthal Gomes; Macedo Neto; Magali Biff; Luca Bianchi; Luís Filipe de Lima; Manuca Almeida; Maitê Padilha; Magdale Alves; Manfredo Colasanti; Malu Valle; Manuela Assunção; Mara Carvalho; Marat Descartes|Marat Descartes Campos; Marcela Leal; Marcela Monteiro; Maria Helena Dias; Mariah de Moraes; Mariah Teixeira; Manoel Vieira; Manoelita Lustosa; Sandro Rocha; Mara Hüsemann; Mara Rúbia; Marcela Muniz; Marcella Valente; Mário Jorge de Andrade; Wilza Carla; Marcelo Barros; Marcelo Batista; Marcelo Brou; Miguel Rosenberg; Mii Saki; Mirella Tronkos; Alda Verona; Miro Cerni; Marcelo Gastaldi; Marcelo Garcia; Marcelo Laham; Marcelo Saback|Marcelo Barreto Saback; Marcelo Varzea|Marcelo Pinto Varzea; Marco Antônio Costa|Marco Antônio; Marco Miranda; Marcos Breda; Marcos Barreto; Alexandre Raymundo; Aloísio de Abreu; Aldo César; Aldemar Paiva; Ângela Rabelo; Amilton Fernandes; Analu Graci; André Ceccato; Marcos Cesana|Marco Cesana; Marcos Damigo; Antônia Marzullo; Antônio Fragoso; Antônio Marcos Ferreira; Marcos Veras|Marcos Rodrigues Veras; Marcos Plonka; Armando Tiraboschi; Araçary de Oliveira; Margarida Rey; Antônio Patiño; Apolo Correia; Marcos Miranda; Arnaldo Montel; Arthur Kohl; Maria Aparecida Alves; Maria Carolina Ribeiro; Elza Gomes; Barreto Júnior; Astrogildo Filho; Alfredo Damiano; Julia Gorman; Bernardo Jablonski; Benjamin Cattan; Maria Alice Barreto; Margot Louro; Maria Célia Camargo; Maria Clara Mattos; Chris Pitsch; Maria Estela|Maria Estela Rivera; Maria Dilnah; Maria Esmeralda; Maria Eugênia de Domênico; Celso Marques|Celso Marques Figueiras; Chiquinho Brandão; Colé Santana; Aldo Bueno; Ary França; Ary Leite; Angelito Mello; Anja Bittencourt|Angela Bittencourt; Maria Clara David; Graça Mello; Hélio Colonna; Maria Helena Velasco; Maria Isabel de Lizandra; Maria Helena Chira; Robertha Portella|Robertha Rodrigues Portella; Ully Lages|Ully Lages Coelho; Mariane Vicentini; José Fortuna; Maria Aparecida Báxter; Breno Bonin; Caco Rodrigues; Rosário Nascimento e Silva; Maria do Carmo Soares; Maria Luíza Castelli; Maria Manoella; Maria Regina Caldas; Maria Stella Splendore; Mariana Baltar|Mariana Baltar Freire; Mariana Dubois; Mariana Hein; Mariana Belém; Maria Mariana; Stella Tobar|Maria Stella Tobar; Brandão Filho; Caíque Ferreira; Beki Klabin|Beki Alfasso Klabin; Mariana Oliveira|Mari Oliveira; Mariana Vaz|Mariana Vaz Fragoso; Marianna Leporace|Mariana leporace; Marie Lanna; Marilice Cosenza; Abigail Maia|Abgail Maia; Adamastor Pitaco; Adriana Londoño; Adriane Azevedo; Cláudio Mamberti; Adriana Ferrari|Adriana Aparecida Ferrari; Célia Machado; Francarlos Reis; Ednelza Sahdo; Sadi Cabral; Suzy Kirbi; Marina Freire; Marina Montini; Cida Moreira|Cida Moreyra; Clarice Piovesan|Clarice Jacy Piovesan; Caetano O'Maihlan; Cibele Larrama; Carlos Alberto; Marisa Urban; Maristane Dresch; Chico Tenreiro; Mario Alimari; Marinara Costa; Marisa Fully Coelho; Clery Cunha; Adílson Maghá; Adrienne Sachs; Marjorie Andrade; Marlene França; Deivy Rose; Delurdes Moraes; Marília Barbosa|Marília Barbosa Nunes; Mary Sheila|Mary sheyla; Afonso Brazza|Affonso Brazza; Aguinaldo Batista; Aisha Jambo; Aizita Nascimento; Alby Ramos; Diana Bouth; Martha Mellinger|Martha Kardos Mellinger; Martha Meola; Guilherme Lopes; Guta Ruiz|Augusta Ruiz; Márcia Maria; Guti Fraga; Márcia Couto; Alexandre Bacci; Miguel Roncato; Jitman Vibranovski; Navarro Puppin; Alexandre Barros; Alexandre Damascena; Alexandre Paternost; Alexandre Zacchia; Alice Borges; Alice de Carli|Alice Carli; Michel Melamed; Michel Bercovitch; Micaela Góes; Joana Medeiros; Altair Lima; Alvamar Taddei|Alvamar Tadei; Alzira Andrade; Maíra Góes; Meire Nogueira|Meire Nogueira Mazolla; Luis Lobianco; Paulo Goulart Filho; Rafael Tombini; Prazeres Barbosa; Almir Ribeiro|Aldimir Torres Ribeiro; Aline Ortolan; Reiner Tenente; Olavo Cavalheiro; Milton Carneiro; Milton Amaral; Milton Moraes|Milton Morais; Millene Ramalho; Miriam Ficher|Miriam fischer; Miriam Lins; Miriam Teresa|Miriam thereza; Milton Ribeiro|Milton ribeira; Amadeu Celestino; Raissa Chaddad; Moacyr Deriquém; Mirna Rubim; Mirna Spritzer; Murilo Néri|Murilo Nery; Murilo Grossi; Saulo Arcoverde; Sergio Malta; Amanda Richter; Murilo Antunes; Wilma Bentivegna|Vilma Bentivegna; Waldemar Zecchi; Pedro Farah; Waldir Gozzi; Wirley Contaifer|Wirley Grosso Contaifer; Norma Sueli; Cacá Amaral|Carlos Amaral; Anna Tokiko; Murilo Elbas; Murilo Amorim Correa; Myriam Muniz|Miriam Muniz; Myriam Pérsia|Myrian Pérsia; Muíbo Cury|Muhib Cury; Simone Mazzer; Geytsa Garcia; Nando Rodrigues; Lana Guelero; Rodrigo Andrade; Rodrigo Pandolfo; Rosa Malagueta; Júlio Cézar|Júlio Cézar Barreiros; Cassiano Ricardo; Cecília Homem de Mello; Celso Saiki; Mário Bortolotto; Mário Gusmão; Mário Sérgio; Mário Tupinambá; Charles Daves; Cláudio Mendes; Danilo Grangheia; Márcia Regina; Márcia Rodrigues|Márcia Lessin Rodrigues; Bernardo Simões; Mônica Torres; Naiara Harry; Nair Amorim|Nair Amorim Leite; Mário Vilela; Mônica Fraga; Ana Helena Berenger; Ana Maria Mainieri; Ana Maria Nascimento e Silva; Ana Olivia Seripieri; Ana Paula Bouzas; Andrea Neves; André Garolli; Rubens de Araújo; Tuca Graça; Francisco Cavalcanti; Nara Gil|Nara Gil Moreira; JP Rufino; Lourdes de Moraes; Wilma de Souza; Anderson Müller; Aldo de Maio; Amiris Veronese; Paulo Ramos; Renata Ricci; Rita Elmôr; Lilian Blanc; Esther Leão; Manoel Lima; José Prata; Natália Subtil; Gilda Valença; Felipe Gonçalves; Zé Lezin; André Loureiro; Nelson Baskerville; Neide Aparecida; Ana Paula Botelho; Bernardo Mendes|Bernardo Lima Mendes; Oswaldo Jardim; Larissa Murai|Larissa Perini Murai; Roberto Azevêdo; Odelair Rodrigues|Odelair Rodrigues Barbosa; Jorgeh Ramos|Jorgeh José Ramos; Angelita Martinez; Aída Mar; Nathália Limaverde; Nathalie Jourdan; Guilherme Prates|Guilherme Prates Machado; Nelson Diniz; Nestor de Montemar; Andréa Avancini; Andréa Bassit; Andrea Guerra; Andréa Bayard; Paula Barbosa; Oberdan Júnior; Celso Sim; Fábio Ventura; Angelita Feijó; Annamaria Dias|Ana Maria Dias; Antero de Oliveira; Anthero Montenegro; Antonio Canto; André Luiz Chapéu|André Luís Chapéu; João Côrtes; Hermes Baroli|Hermes Pereira Baroli; Matheus Fagundes; Márcia Barros; Giselle Motta; Marcelo Costa Santos; Antônio Carlos Pires; Antônio Karnewale; Natália Klein; Naura Schneider; Nic Nilson; Nhá Barbina; Antônio Firmino; Frank Menezes; Georgina Castro; Daisy Paiva|Daisy Paiva Ribeiro; Nick Nicola; Nica Bonfim|Nika Bonfim; Neuza Amaral|Neusa Amaral; Carla Salle; Carlos Fonte Boa; Bernardo Barreto; Bárbara Maia; Cinnara Leal; Esther Jablonski; Andrei Moscheto; Newton da Matta; Newton Martins; Newton Prado|Newton Prado Lux; Nill Marcondes; Nilson Condé; Nilda Spencer|Nilda Oliva César; Aparecida Petrowky; Nilton Bicudo; Nina Morena; Otília Amorim; Paulo Verlings; Val Perré; Sill Esteves|Sil Esteves; Norma Geraldy|Norma geraldi; Walter Stuart|Walter Canales Nascimento; Araci Esteves; Rosângela Maldonado; Rajá de Aragão; Nélson Caruso; Nina de Pádua; Noelle Pinne; Nea Simões; Bia Sion|Beatriz Susana Sion; Blota Filho; Older Cazarré|Older Berard Cazarré; Ariel Coelho; Ariane Porto; Arnaldo Weiss; Arnaud Rodrigues; Arthur Costa Filho; Arthur Tadeu Curado; Ataíde Arcoverde|Ataíde Alves Arcoverde; Atilio Bari|Atilio José Bari; Atílio Riccó|Attílio Riccó; Aída Leiner|Leiner; Daniel Ribeiro; Beatriz Tragtenberg|Beatriz Romano Tragtenberg; Betty Erthal|Maria Elizabeth Erthal; Betty Prado|Beth prado; Nábia Vilela|Nábia Villela; Nícia Soares; Nídia de Paula|Nydia de Paula; Nívea Helen; Norival Rizzo; Norah Fontes; Núbia Óliver|Núbia Ólliver; Octávio Mendes|Octávio Mendes Barbetta; Odilon Azevedo; Arlete Moreira; Camille K; Clara Camargo; Márcia Krengiel; Olivetti Herrera; Olney Cazarré; Bernardo Castro Alves; Bernardo Marinho; Bruce Gomlevsky; Bruna di Tullio; Bruna Thedy|Bruna teddy; Aurimar Rocha; Ayres Campos; Augusto Madeira; Augusto Olímpio; Otávio Martins; Otello Zeloni|Otelo zeloni; Caju e Totonho; Carla Daniel|Carla Teixeira Daniel; Ana Carolina Machado; José Victor Pires; Makerley Reis; Michelle Giudice; Carla Fioroni; Inez Viana; Palhaço Pimentinha; Palmeirim Silva|Palmerim Silva; Paola Rodrigues; Carla Ribeiro|Carla Ribeiro Testa; Carl Schumacher; Patrícia Aires|Patrícia ayres; Bela Carrijo; Omar Docena; Orã Figueiredo; Breno Moroni; Bruno Perillo; Tony Correia; Rodrigo Frampton; Caco Baresi; Cacilda Lanuza; Camilo Bevilacqua|Camilo Beviláqua; Camila dos Anjos; Giuliano Laffayete|Giuliano Lafayette; Jacqueline Sato; Beth Lammas|Beth lamas; Betina Viany|Betina Vianny; Carlinhos Aguiar; Carina Cooper; Osvaldo Mil; Oscar Pardini; Osmar de Araújo Frazão|Osmar Frazão; Oswaldo Mendes; Bárbara de la Fuente; Patrícia Bueno|Patrícia Scott Bueno; Carlo Mossy; Patrícia Mayo|Patrícia Maio; Patrícia Perrone; Patrícia Werneck; Vinicius Augusto Bozzo; Patricia Gasppar; Carlos Duval; Carlos Cunha Filho; Ana Maria Kreisler; Esther Tarcitano; Luiz Parreiras; Mario José Paz; Elias Andreato; Aline Fanju; Paula Manga|Paula Vieira Manga; Carlos Leite; Carlos Loffler|Carlos Augusto Löffler; Paulo Caruso|Paulo Caruso Gómez; Paula Melissa; Paula Picarelli; Carla Cristina Cardoso; Regina Sampaio; Daniela De Carli; Carlos Nunes; Carlos Palma; Carlos Seidl|Carlos Alberto Seidl; Patrícia Elizardo; Carlos Evelyn|Carlos Sochaczewski Evelyn; Carlos Koppa; Carlos Silveira; Carmem Palhares; Carmen Frenzel; Carmen Jóia|Carmem Jóia; Paulo Carvalho; Paulo Giardini; Alzira Fidalgo; Fernanda Baronne; Gilda Nomacce|Gilda Nogueira Macedo; Olívia Pineschi|Olívia Pineschi Vieira; Karla Karenina; Ken Kaneko|Kenichi Kaneko; Paulo Celestino; Paulo Coronato; Paulo Gonçalves; Catarina Abdala|Catarina abdalla; Carlos Thiré|Carlos Pesce Thiré; Carlos Wilson; Carlos Tureta; Carlos Mariano; Carlos Vergueiro; Carmen Monegal|Carmen Monegal Belhot; Carminha Brandão; Lu Mendonça; Paulo Padilha|Paulo Vidal Padilha; Paulo Pinheiro; Paulo Nigro; Christiane Tricerri; Carol Machado|Carolina Eichler Machado; Carolina Magalhães; Rodrigo Del Arc; Manuela Duarte; Paulo Guarnieri; Paulo Hesse|Paulo César Boeta; Paulo Vasco; Paulo Vilela; Cida Marques; Pedro Henrique Lopes; Cleyde Blota|Cleyde Aparecida Meucci; Cláudia Borioni; Carolina Manica; Carolina Pavanelli; Paulo Villaça|Paulo vilaça; Pedro Amorim; André Loddi; Arlete Heringer; Rodrigo Santiago|Rodrigo Artur Santiago; Bruno Bellarmino; César Mello; Cirillo Luna; Malu Pessin; Nadir Fernandes; Beth Caruso; Novani Novakoski; Pedro Sol|Pedro Sol Blanco; Adriano Toloza; Cléo Ventura|Cleusa Terezinha Ventura; Pedro Nercessian; Priscilla Campos|Pricilla Campos; Priscilla Rozenbaum|Priscila Rozenbaum; Julia Faria; Polly Marinho; Priscila Assum|Priscilla Assum; Priscila Camargo; Pitty Webo; Cris Bonna; Cris Nicolotti|Cristina nicolotti; Cosme dos Santos; Crayton Sarzy; Cristiano Gualda; Cristina Mortágua; Cristina Galvão; Rachel Martins|Rachel Loyola Martins; Quiá Rodrigues; Zezita de Matos; Carlos Cotrim; Nita Ney; Bianca Müller; Yasmin Gomlevsky; Eduardo Abbas; Ileana Kwasinski; Marlei Cevada; Aurora Duarte; Cláudia Netto; Cláudio Chakmati|Cláudio Luis Chakmati; Pedro Bismarck; Brenno Leone; Ester Laccava|Ester Laccava Ferreira; Cláudio Gabriel; Cláudio Savietto; Cléa Simões|Cléa Somões; Pedro Garcia Netto|Pedro Garcia Neto; César Cardadeiro; Célia Rodrigues|Aracely Rodrigues; Célia Olga; Raquel de Queiroz; Cristina Mullins|Maria Cristina Mullins; Cristina Prochaska; Cristina Sano|Cristina Sano Mani; Cyll Farney|Cyl farney; Raquel Galvão; Raphael Véles; Rafael de Carvalho; Cândido Damm; Cynthia Benini|Cintia Benini; Rafael Ciani|Rafael Hobbs Ciani; Rafael Primot|Rafael Primo; Rafael Queiroga; Célia Coutinho; Regina Remencius|Regina Maria Remencius; Regina Restelli; Áurea Campos; Betty Saddy; Fabiana Gugli|Fabiana Guglielmetti; Daniel Aguiar|Daniel Valle Aguiar; Dani Ornellas; César Pezzuoli; Dandara Guerra|Dandara Ohana; Regiani Ritter|Regiane Ritter; Regina Galdino; Raquel Villar; Helga Nemeczyk|Helga Cardoso Nemeczyk; Cleide Queiroz; Maracy Mello; Amanda de Godoi; Olga Breno; Martha Nowill; Daniel Barcellos|Daniel Barcelos; José Valien|José Valien Royo; Silvana Lopes; Reinaldo Maia; Rejane Arruda|Rejane Kasting Arruda; Rejane Goulart|Rejane Vieira Costa; Rejane Medeiros; Daniel Granieri|Daniel Benedetti Granieri; Daniel Nascimento; Daniel Lobo|Daniel Lobo Fernandes; Fabio Rabello; Luciano Quirino; Vitor Thiré; Renato Borghi; Renata Sayuri|Renata Sayuri Kajiyama; Renata Zhaneta; Renato Consorte; Renata Castro Barbosa; Renata Gaspar|Renata Gaspar Pinto; Renato Modesto; Renato Prieto; Daniela Piepszyk|Daniela Adler Piepszyk; Daniele Rodrigues|Daniela Rodrigues; Daniela Pereira de Carvalho; Daniela Camargo; Daniela Duarte|Daniela Duke Gracindo; Dante Rui|Dante Ruy; Danton Jardim; Ricardo Corte Real; Ricardo Duque; Renato Scarpin; Ricardo Kosovski; Ricardo Macchi; Daniela Faria; Daniela Fontan|Daniela Lessa Fontan; Renato Master; Renée Gumiel; Restier Júnior; Ricardo Martins; Ricardo Petraglia; Ricardo Bandeira; Wanda Marchetti; Samya Pascotto; Milena Martines; Ricardo Rathsam; Oswaldo Ávila; Ricardo Pipo|Ricardo Curi Garcia; David Pinheiro; Dedina Bernardelli|Dedina Bernardeli; Álvaro Freire; Antonieta Mattos; Daniel Infantini; David Cunha; David Lucas; Denise Milfont; Denise Bandeira; Delorges Caminha|Delorges Alves Caminha; Deni Cavalcanti; Roberta Almeida; Roberta Foster; Roberta Gualda|Ana Roberta Gualda; Roberta Santiago; Ricardo di Giácomo; Ricardo Zambelli; Leonor Navarro|Leonor Bonilha Esper; Felipe Hintze|Felipe Flaitt Hintze; Rita Assemany; Rildo Gonçalves; Riva Blanche|Riva Blanche Toledo; Roberto Arduim; Roberta Índio do Brasil; Diegho Kozievitch|Diego Kozievitch; Diego Borges; Didi Viana; Diná de Lara; Dinorah Marzullo|Dinorá Marzullo; Giovanni Gallo; Camila Santanioni|Camila Santanioni Marques; Dig Dutra; Helena Samara; Maria Vidal; Bruno Miranda; Roberto Bolant|Roberto Borro Bolant; Roberto Bataglin|Roberto Battaglin; Roberto Batalin; Diná de Oliveira; Roberto Cordovani; Roberto Duval; Mônica Rossi; Aleph del Moral; Roberto Faissal; Roberto Lopes; Roberto Miranda; Roberto Orozco|Roberto Orosco; Roberto de Cleto; Roberto Roney; Robson Kumode; Corita Cunha; Rodolfo de Freitas; Desirée Vignolli; Rodney Gomes; Rodrigo López; Rodrigo Fagundes; Rodrigo Penna; Pedro Costa; Talita Younan; Dirce Militello; Dita Côrte-Real; Gabriel Calamari; Heslaine Vieira|Heslaine Braz Vieira; Marcelo José Patelli; Luiz Feier Motta; Warley Santana; Catalina Bonaky; Irene Rudner; Roger Gobeth; Rogério Cardoso|Rogério Cardoso Furtado; Rogério Fabiano; Rogério Falabella; Rogério de Moura; Rogério Fróes; Domingos Meira; Domingas Person; Romeu Evaristo|Romeu Evaristo Cabral; Dora Pellegrino; Douglas Aguillar; Ronaldo Ciambroni; Duda Mamberti; Duda Nagle|Eduardo Nagle Marques; Duda Ribeiro; Douglas Simon; Rony Cócegas|Roni Cócegas; Ronaldo Resedá; Roney Facchini|Roney Fachinni; Kacau Gomes; Eline Porto; Paulo Cavalcante; Eduardo Pelizzari; Rosalvo Caçador; Rosa Miyake; Dulce Bressane; Dulcemar Vieira; Dáblio Moreira; Dulcinéa de Oliveira; Débora Duboc; Débora Gomez; Débora Olivieri|Débora Ida Szafran; Déborah Kalume|Débora Kalume; Rosana Garcia|Rosana Garcia Costa; Déo Garcez; Ed Oliveira; Dandara Mariana; Edgard Amorim; Edgard Franco; Edith Siqueira; Giulia Gayoso|Giulia Barbosa Gayoso; Gabriel Louchard; Rose Rondelli|Rosermy Rondelli; Nayara Justino; Rosil Cavalcanti; Rosimar de Mello; Rosina Malbouisson|Rita Malbouisson; Rubens Corrêa; Edney Giovenazzi|Ednei Giovenazzi; Edson Fieschi; Edna de Cássia; Edna Velho; Edmilson Barros; Eduardo Caldas|Eduardo Albuquerque; Edson Silva; Ruth Romcy|Ruth Ronce; Rossini Macedo; Rosita Thomaz Lopes|Rosita Tomaz Lopes; Arianne Botelho; Ilema de Castro; Felipe de Carolis; Eduardo Di Tarso; Ruy Afonso; Ruthinéa de Moraes|Ruthinéa de Morais; Eduardo Mancini; Eduardo Martini; Sonia Maria Dorce; Sabrina Greve; Salvador de Ferrante; Samuel Costa; Samuel dos Santos; Samuel Melo|Samuel mello; Tarsila Amorim|Tarsila Amorim Coelho; Daniel Torres; Sandra Mattera; Bruno Giordano; Régis Monteiro; Ruy Rey; Eduardo Pires; Eduardo Semerjian; Sandro Polloni|Sandro Polônio; Elizabeth Darcy; Neide Alexandre; Joseff Gomes; João Bravo; Vinícius Redd; Eduardo Silva; Edward Boggiss|Edward boggis; Saulo Laranjeira|Saulo Pinto Muniz; Sarah Maciel; Sarah Nobre|Sara nobre; Sante Scaldaferri|Santi scaldaferri; Eliana Rocha; Eliane Costa; Eliana Macedo; Selma Egrei; Serafim Gonzalez; Ítala Ferreira; Maria da Paixão de Jesus; Eleu Salvador|Eleu Salvador Selbach; Eliana Fonseca; Eleonor Bruno|Eleonor Bruno Xavier; Sebastião Campos; Silveira Sampaio|José Silveira Sampaio; Silvana Teixeira|Silvana Helena Teixeira; Celeste Aída; Cida Falabella; Luísa Nazareth; Zélia Hoffman; Eliezer Motta; Caito Mainier; Alice Milagres; Ju Colombo|Jucimara Colombo Ferreira; Evelyn Rios; Rosa Sandrini; Eliete Cigarini; Shai Almeida; Sheila Dorfman; Silvino Neto|Silverio Silvino Neto; Simon Khoury; Simone Carvalho|Simone de Carvalho; Simone Gutierrez; Elizabeth Gasper; Elizabeth Hartmann|Elisabeth Hartmann; Théo Werneck|Marcos Theobaldo Werneck; Benedito Corsi; Niana Machado; Ellen de Lima; Elizabeth Henreid; Fábio Tomasini|Paulo Fábio Roberto; Ely Barbonaglia; Soraya Ravenle; Stella Freitas|Stela freitas; Solange Badim|Solange Duarte Badim; Solange Theodoro; Sidney Santiago|Sidney Santiago Kwanza; Elísio de Albuquerque; Emiliano D'Avila; Ema D'Ávila; Emiliano Ruschel|Emiliano Valmir Ruschel; Emília Rey; Emiliano Ribeiro; Sueli Aoki|Suely Aoki; Suely May; Emílio Pitta|Emílio Siqueira Pitta; Sônia Ribeiro; Sophia Reis|Sophia Passos Reis; Francisco Corrêa Vasques; Alberto Baruque; Regina Vianna; Júlia Maggessi; Nathália Costa; Susana Gonçalves|Suzana Gonçalves; Susana Ribeiro; Suzana Abranches; Emílio Orciollo Netto|Emílio orciollo neto; Erik Marmo|Eric Marmo; Ernando Tiago|Ernando Thiago; Ernesto Piccolo; Flávio Pardal; Malu Falangola|Maria Luiza Falangola; Pierre Baitelli|Pierre Lacerda Baitelli; Rafael Gevú; Rafael Sardão; Sérgio Fonta; Sylvia Salustti|Sylvia Sallustti; Suzy Camacho; Sylbeth Soriano; Estelita Bell|Ester Daniotti Bell; Ester Elias|Ester Elias Pereira; Eucir de Souza; Everaldo Pontes; Sérgio Menezes; Sílvia Lourenço; Expedito Araújo; Fabiana Alvarez|Fabiana Alvarez Rodrigues; Silvio Guindane; Sílvia Salgado; Myrella Victória; Martha Brito|Martha Brito Arsego; Maria Gal; Victoria Vida; Emile Eddé; Sílvio Navas; Sônia Clara; Sônia Dutra; Fany Georguleas|Fanny Georguleas; Sônia Lima|Sônia Lima Montes; Sônia Regina; Sônia Guedes; Fausto Maule; Fausto Rocha Jr.|Fausto Rocha; Felipe Kannenberg; Felipe Latgé; Felipe Levy|Philipe Levy; Cadu Libonati; Pedro Lemos; Sônia de Paula; Sônia Oiticica; Guilherme Hamacek|Guilherme Carvalho Hamacek; Paulo Diógenes|Paulo Diogenes Raimundinha; Tadeu Aguiar; Tadeu di Pietro|Tadeu Di Pyetro; Tadeu Mello; Felipe Pinheiro; Talita Castro; Tallyta Cardoso; Felipe Rocha; Felipe Wagner; Henry Fiuka; Joana Borges|Joana Graziotti Borges; Marquise Branca; Fernanda Carvalho; Fernanda Carvalho Leite; Fernanda Crispim; Fernanda Lobo|Fernanda Lobo Rezende; Fernanda Pontes; Ruy Brissac; Fernando Almeida|Fernando Almeida Soares; Fernando Anitelli|Fernando Anitelli Trio; Fernando Balleroni; Tayana Dantas; Teca Pereira; Telmo de Avelar|Telmo de avellar; Fernando Bicudo|Fernando Luiz Bicudo; Fernando José; Fernando Neves; Fernando Paz; Fernando Peixoto; Terezinha Elisa; Tessy Callado|Tessy Calado; Tereza Teller; Teresa Aguiar; Teresinha Sodré|Tereza Sodré; Carol Crespo; Murilo Cezar; Fernando Reski; Fernando de Oliveira; Vaneza Oliveira; Flamínio Fávero; Flora Geny|Flora Geni; Bárbara Colen; Ricardo Vianna; Tetê Medina; Tetê Pritzl|Tereza Elizabeth Pritzl; Thalita Ribeiro|Thalita Ribeiro Alves; Thávyne Ferrari|Thávine ferrari; Gabriel Chadan|Gabriel Fernandes Pereira; Flávia Pucci; Flávia Rubim; Amândio Silva Filho; Joaquim Augusto Ribeiro de Sousa Filho; Bri Fiocca; Bruna Altieri|Bruna Altieri Cois; Pedro Aguinaga; Flávia Garrafa; Flávia Guedes|Flávia Leite Guedes; Thaís Garayp; Thaís Portinho|Thaís Moniz Portinho; Thelmo Fernandes; Thaís de Andrade; Thaís Vaz; Thaíssa Carvalho|Thaíssa Araújo; Flávio Silvino|Flávio Henrique Silvino; Francisco Gaspar; Francisco Milani|Francisco Millani; Victor Lamoglia; Freddy Ribeiro; Francisco Di Franco; Cláudia Assunção; Thiago Mendonça; Thiago Picchi; Thiago Pinheiro; Thogun Teixeira; Ambrosio Fregolente; Thiago Keplmair; Thiago Luciano; Flávio São Thiago; Francisco Carvalho; Tatsu Carvalho; Fábio Limma; Fábio Mássimo; Bruna Aiiso|Bruna Oliveira Aiiso; Giovanna Alparone; Angélica Santos; Frederico Reuter; Frederico Silveira|Fred Silveira; Fábio Azevedo; Fábio Junqueira; Fátima Freire; Gabriel Azevedo; Tião d'Ávila; Gabriel Kaufmann; Gabriel Wainer; Miguel Coelho; Valdir Fernandes; Tina Bee; Tina Kara|Tina Cara; Tim Rescala|Luiz Augusto Rescala; Gabriela Carneiro da Cunha; Gabriela Costa; Raphael Logam; Tathi Piancastelli; Aparecida de Castro; Tony Vermont; Tânia Boscoli; Tácito Rocha; Tânia Loureiro; Tânia Scher; Toni Lopes; Kelner Macêdo; Vitória Falcão; César Ferrario; Valentim Anderson; Valéria Alencar; Valquíria Ribeiro; Valéria Carvalho; Valéria Luercy|Valéria Luerci; Vanda Lacerda|Wanda Lacerda; Vanessa Goulart; Vanessa Prieto|Mara Vanessa Prieto; Yoram Blaschkauer; Helena Balsemão; Andrade Júnior; Beto Sargentelli; Cristiano de Sousa|Christiano de Sousa; Urbano Lóes; Valdemar de Oliveira; Gessy Fonseca; Vanessa Bueno; Vergniaud Mendes; Vicentini Gomez; Victor Zambito|Vitor Zambito; Vera Karam; Vera Mancini|Vera Helena Mancini; Estevam Nabote; Vimerson Cavanillas; Vinícius Campos; Genézio de Barros|Genésio de Barros; George Otto; George Sauma; Tânia Gomide; Geny Prado|Geni prado; Jardel Jércolis; Gerdal dos Santos; Vera Mónica; Vera Manhães|Vera Lúcia Manhães; Guilherme Uzeda|Guillherme Uzeda; Julia Stockler; Vinícius Manne; Vinícius Moreno; Vinícius Salvatori; Viny Vieira|Vinicius Vieira; Veridiana Toledo; Vic Militello|Vick militello; Virgínia Nowicki; Vitor Facchinetti|Vitor Ribeiro Facchinetti; Vladimir Capella|Vladimir Roberto Capella; Gilberto Garcia; Gilberto Hernandez; Gilberto Baroli|Gilberto Barolli; Gillray Coutinho; Gilda Sarmento|Gilda Miranda Sarmento; Glauce Graieb; Flávia Reis; Bruna Guerin; Thardelly Lima|Thardelly Pereira Lima; Lourinelson Vladmir; Lívia Inhudes|Lívia Inhudes Rossetto; Wagner Molina; Wagner Bello; Gustavo Falcão; Gustavo Haddad; Wagner Santisteban; Walter Quaglia; Wanda Kosmo|Wanda Cosmo; Gustavo Machado; Gustavo Reiz; Guiomar Gonçalves; Waldyr de Oliveira|Waldir de Oliveira; Walter Avancini|Nunciato Walter Avancini; Germano Filho; Germano Haiut; Conceição Senna; Leo Cidade|Leonardo Cidade; Geórgia Gomide; Gigi Anhelli|Regina Célia Anhelli; Vítor Morosini; Vívian Weyll; Caike Luna|Carlos Henrique Luna; Duda Reis; Marcelo Zangrandi; Giovanna Gold; Giovanna de Toni; Gisele Fraga|Giselle Fraga; Giselle Policarpo|Gisele Policarpo; Maria Viana; Vera Bonilha|Vera Barros Bonilha; Gabriel Moreira; Débora Ozório; Gracinda Freire; Gonzaga Blota|Luiz Gonzaga Blota; Graça Andrade|Graça de Andrade; Greta Antoine|Greta Eleftheriou; Guida Vianna|Guida Viana; Via Negromonte|Wilma Fernandes Negromonte; Guilherme Trajano; Guilherme Vieira|Guilherme pinto vieira; Guilherme Lamounier; Guy Loup; Gérson de Abreu; Guto Franco; Guilherme Corrêa; Silas Andrade; Harildo Déda; Haydée Figueiredo; Henri Pagnoncelli|Henri pagnocelli; Wendell Bendelack; Wilma de Aguiar; Henrique César; Henrique Lisboa; Wilson Fragoso; Wilson Galvão do Rio Apa; Henrique Zambelli; Heberth Bezerril|Heberth Vinícius Bezerril; Marilena Cury; Thiago Amaral; Helder Agostini; Heloísa Raso|Heloísa Helena Raso; Heloísa Millet; Zanoni Ferrite|Zanone Ferrite; Zaquia Jorge; Lara Tremouroux; Claudia di Moura; Clarissa Müller; Darcy Cazarré; Xênia Bier; Yana Sardenberg; Herbert Bianchi; Wilson de Santos; Xandó Batista|Cyrillo Xandó Baptista; Hugo Resende; Humberto Catalano|Catalano; Zé Clayton; Yara Lins; Yara Sarmento; Yara Salles; Xisto Guzzi; Hugo Nápoli|Hugo Nivaldo Napoli; Hugo Picchi; Zé Trindade; Álamo Facó; Zéu Britto; Álvaro Aguiar; Áurea Baptista; Zaira Bueno; Zaira Zambelli; Yedda Alves|Yedda rego alves; Yolanda Cardoso; Yeda Dantas; Yara de Novaes; Yaçanã Martins; Homero Kossac; Édson França; Lui Strassburger; Guito Show; Zilda Mayo|Zilda Sedenho; Élida L'Astorina; Érika Evantini|Érika Evanttini; Élida Muniz; Hugo Della Santa; Hugo Gross|Hugo Gross Schweller; Ângela Correa; Angela Rebello|Ângela Maria Rebello; Íris Nascimento; Ênio Gonçalves; Ênio Carvalho; Ênio Santos; Altamiro Martins|Altamiro Duarte Martins; Renata del Bianco; Renata Brás; Dan Ferreira; Jairo Arco e Flexa; Syn de Conde; Samia Abreu; Hélio Ribeiro; Hélio Souto; Iara Jamra|Iara Ferreira Jamra; Fefe Schneider; Thiago Justino; Bel Moreira|Isabella Moreira Leonaldo; Indira Nascimento; Adriano Barroso; Caroline Dallarosa|Caroline Dallarosa Chaniuk; Rômulo Braga; Diego Martins|Diego Martins Bahia; Ibanez Filho|Ibáñez Lima Filho; Idalina de Oliveira; Bel Kowarick; Gustavo Vaz; Therry Klotzel; Giulia Nadruz; Ivvi Romão; Dellani Lima; Klaus Hee; Marina Monteiro; Douglas Mazzola; Ilo Krugli; Paulo Mendes; Lilian Fernandes; Alexia Twister; João Amorim|João Amorim Sobrinho; Chico de Assis Carvalho; Luan Okun; Pri Helena; Gi Fernandes; Paty Wolff|Patrícia Wolff; Lucas Leto; Túlio Starling; Jorge Miguel Marinho; Marina Provenzzano; Samantha Jones; Evaldo Macarrão; Vitória Vasconcellos; Lorna Washington; Belize Pombal; Iracema Starling; Irina Grecco|Irina Greco; Isa Rodrigues; Isabel Ribeiro; Irene Stefânia; Isio Ghelman; Ithamar Lembo; Isabela Cunha|Isabella cunha; Isabella Dionísio; Ivan José; Ivan Mendes|Ivan Mendes Filho; Ivan de Albuquerque; Ivan Setta; Ivan de Almeida; Ivete Bonfá; Ivone Hoffmann|Ivone Hoffman; Izabella Bicalho; Jacira Sampaio|Jacyra sampaio; Jacqueline Myrna|Jacqueline Myrna Vulpes; Jacyra Silva|Jacira Silva; Jaime Filho; Jaime Barcelos|Jaime Jaimovich; Jairo Mattos|Jairo Matos; Jalusa Barcellos; Janaína Lince; Jaime Leibovitch|Jayme Leibovitch; Jaime Redondo; Jandir Ferrari|Jandir Carvalho Leite; Jane Batista; Jane Lago; Janete Vollu; Janser Barreto|Janser Menna Barreto; Jardel Mello; Jayme Periard|Jayme periad; Java Mayan; Javert Monteiro; Garcia Júnior|Garcia Jr.; Alexandre Porpetone; Carlos Campanile; Cássius Romero; Denise Simonetto; Diana Nicolau; Fernando Benini|Antônio Fernando Benini; Garcia Neto|Manoel Garcia Neto; Gero Pestalozzi; Gorete Milagres; Hélio Vaccari; Jorge Vasconcelos|Jorge Vasconcellos; Kika Tristão; Lauro Fabiano; Marcelo Campos; Marisa Leal; Melissa Garcia; Mário Jorge; Mário Jorge Montini; Peterson Adriano; Sérgio Cantú; Tatá Guarnieri|José otávio guarnieri; Vagner Fagundes|Vagner Abiate Fagundes; Wellington Lima; Aimée Madureira|Aimée Ubacker; Fernanda Bullara; Ju Cassou; Samira Fernandes; Úrsula Bezerra; Clenira Michel; Clarice Derzié Luz; Letícia Pedro; Noeli Santisteban; Taryn Szpilman|Taryn Kern Szpilman; Rosanna Viegas; Luiza Caspary; Thiaré Maia; Moacyr Ramos Calhelha; Adriana Prado; Osmiro Campos; Thereza Piffer|Thereza Pires Ferreira; Alfredo Murphy|Alfredo Mutschaewski; Gisele Frade; Vyni Takahashi|Vinícius Takahashi Tibério; Esther Mellinger; Priscila Sztejnman; Ricardo Juarez; Carlos Takeshi|Carlos Takeshi Saito; Bruno Sigrist; Marta Volpiani; Aymara Limma; Douglas Sampaio|Douglas Santos Sampaio; Pablo Sanábio; Vanessa Pascale; Mabel Cezar|Amabel Cezar; Marlise Saueressig; Thalles Cabral; Adriana Pissardini; Isabella Guarnieri; Izabel Lira; Marcia Coutinho; Ulisses Bezerra; Gustavo Berriel; Philippe Maia; Sandra Mara Azevedo; Letícia Braga; Diogo Oliveira; Gabriel Stauffer; Mateus Ribeiro; Rafaella Maia; Augusto Garcia|Augusto Garcia Nascentes; Daniel Alvim|Daniel Ferreira Alvim; Thiago Cazado; Neide Pavani; Felipe Silcler|Felipe Clemente Silva; Bruno Guedes; Fabio Beltrão; Iano Salomão; Marcelo Arnal|Marcelo Munhoz Arnal; Thais Müller; Kaik Pereira; Felipe Cunha|Felipe Oliveira Cunha; Rosina Augusta de Souza Muniz; Leonardo Bittencourt; Meiry Vieira; Analu Pimenta; Larissa Bocchino; Alfredo Rollo; Carol Valença; Humberto Morais; Márcia Gomes|Marleide Gomes; Ricardo Teodoro; Rodrigo Lelis
es_jogadoresbr
+r Adriano|Adriano Imperador|Imperador; Éverton Cebolinha|Cebolinha; Filipe Luís; Cássio; Hugo Souza; Edmundo|Animal; Edílson|Capetinha; Túlio Maravilha|Túlio; Biro-Biro; Wladimir; Ronaldo Giovanelli; Dinei; Tupãzinho; Alessandro; Gil; Rodriguinho; Léo Moura; Vágner Love; Adílio; Andrade; Nunes; Raul Plassmann; Edinho; Batista; Dario|Dadá Maravilha|Dadá; Dorval; Mário Sérgio; Odvan; Felipe; Pedrinho; Kleber; Dagoberto; Josué; Aloísio Chulapa
+e Éder Luís; Leonardo Silva; Guilherme; Luan; Patrick de Paula; Iarley; Clemer; Valdivia; John Kennedy; Samuel Xavier; Gregore; Adryelson; Kerlon|Foquinha; Somália; Maicosuel; Lúcio Flávio; Túlio Lustosa; Paulo Valentim; Marinho; Mendonça; Perivaldo; Jorginho Frello; Mário Jardel; Aílton; Gilberto; Zé Love; Durval; André Luís; Narciso; Axel; Lucas Braga; Victor Ferraz; Breno Bidon|Bidon; Matheuzinho; Evertton Araújo; Lorran; Matheus Gonçalves; Wallace Yan; Luighi; Madson; Frederico Chaves Guedes; Fernando Luiz Roza; Oscar Emboaba; Maicon Douglas Sisenando; Marcos Aoás Corrêa; Ederson Moraes; Norberto Murara Neto; Paulo Roberto Falcão; Edílson Capetinha; Rafael Alcântara; Adriano Correia; Rodrigo Moreno; Frederico Rodrigues Santos; Bismarck; Edivaldo Rojas; Marques; Marcinho; Mirandinha; Toninho; Nádson; Donizete Pantera; Tite; Eder Citadin Martins; Doni Marangon|Doniéber Alexander Marangon; Otávio Monteiro; Anderson Talisca; Estêvão Willian; Gabriel Vasconcellos; Chumbinho; Elkeson; Baré; Mano Menezes|Era Mano Menezes; Fabinho Soldado; Adriano Martins; Kempes; Luan Guilherme; Adhemar; Araújo; Marlon Santos; Arthur Cabral; Mariano; Luiz Felipe; Caíco; Ronny; Túlio Guerreiro; Jadílson; Adalto; Hugo; João Gomes; Reginaldo; Rinaldo Gonçalves; Marcel; Renatinho; Weligton; Alexandre Alves; Kelvin; Taílson; Heberty; Marçal; Rafaelson Bezerra; Pingo; Alceu; Rogerinho; Washington Orelha; José Marcelo Ferreira; Carlos Eduardo; Rodrigo Lima; Donato; Tico; Basílio; Osmar Cambalhota; João Pedro Galvão; Naldo Pereira|Edinaldo Pereira Gomes; Lins; Claudinho; Dorival Júnior; Marcelo Gonçalves; Rômulo Borges Monteiro; Fernando Mariano; Érika; Waldo Machado; Paulo Rink|Paulo Roberto Rink; Igor Julio; André; Wesley França; Wescley; Fontana; Da Silva; Marquinho; Cuca; Narcízio; Pinga; Adão Nunes Dornelles; Oswaldo Silva; Valdomiro Vaz Franco; Diogo; Píndaro de Carvalho; Búfalo Gil; Ferdinando; Santos; Felipe Baxola; Ferrugem; Abner; Iriney; Rodrigues Neto; Dedé Vital; Claudemir; Bérgson; Nilo; Diogo Oliveira; Wanderson Maciel; Tamires; Filipe Machado; Joel; Fortes; Martim Silveira; Algisto Lorenzato|Algisto Lorenzato Domingos; Luís Mesquita; Angelo da Costa; Toninho Baiano; Guilherme Marques; Willian Rocha; Aderllan Santos; Otávio Henrique; Dankler; Benedicto Zacconi; Manoelzinho; Nena; Guilherme Alves; Manoel; Ananias; Fernando Diniz|Fernando Diniz Silva; Thaísa Moreno; Luan Peres; Renê; Victor Sá; Artur Victor|Artur Victor Guimarães; Alex Alves; Tuta; Nilton Mendes; Willian Bigode; Fabian Guedes; Emerson Conceição; Michel Macedo; Tavares; Pablo Castro; Keno; Poliana; Gimenez; Ailton Canela; Diego Pituca; Neto Borges; Richardson; Vinicius Tobias; Kevin; Carlinhos; Bruno Mezenga; Áttila de Carvalho; Thiago Ribeiro|Thiago Ribeiro Cardoso; Corrêa|Carlos Rodrigo Correa; Cristóvão Borges; Wellington Paulista; Zé Soares; Walter; Adaílton; Paulo André; Doka Madureira; Cícero Santos; Felipe Lopes; Kátia Cilene; Gustavo Manduca; Caiuby; Alecsandro|Alecsandro Barbosa Felisbino; Wesley Lopes Beltrame; César Prates; Júnior Negrão; Pinheiro; Alberto Valentim; Leandro Lima; Anderson Cléber Beraldo; Rovérsio; Leonardo Rodriguez Pereira|Leonardo Pereira|Leonardo Rodrigues Pereira; Athirson; Felipe Trevizan Martins; Ariel Augusto Nogueira; Germano Boettcher Sobrinho; Tinoco|Alfredo Alves Tinoco; Nílson Esídio Mora; Leandro Almeida; Felipe Maestro|Felipe Jorge Loureiro; Ciro; João Saldanha; Marcelo Sarvas|Marcelo Fazzio Sarvas; Miguel Ángel Portugal; Francisco Govinho Lima|Francisco Gouvinho Lima; Veludo; Felipe Campanholi Martins; Guilherme Finkler|Guilherme Ozelame Finkler; Egídio; Rafael Pinheiro; Adriano Michael Jackson; Eduardo Sasha|Eduardo Colcenti Antunes; Marcelo Lomba; Wendell Lira|Wendell Silva Lira; Éverson; William de Amorim; Henrique Luvannor; Carlos Júnior; Vanderley Dias Marinho; Matheus Magalhães; Dener Assunção Braz; Dyego Sousa; Auro; Tiago Pagnussat; Zé Rafael|José Rafael Vivian; Clayson; Lucas Gomes; Andressinha; Matheus Reis; Caio César; Gustavo Hamer; Lucas Halter; Michael; Brenno; Dodi; Angelina; Gabriel Sara; Breno Lopes; Adriana; Edcarlos|Edcarlos Conceição Santos; Baiano; Matheus Coradini Vivian; Rodolfo Dantas Bispo; Rafael Schmitz; Wílton Figueiredo; Rosinei; Juary; Edmar Aparecido|Edmar de Lacerda; Chinesinho; Sérgio Echigo; Rodrigo Defendi; Lino; Francielle; Victor Ramos|Victor Ramos Ferreira; Diego Rigonato; Ferreira Pinto; Diogo Silvestre Bittencourt; Wilson Matias|Wilson Tiago|Wilson Mathias; Bruno Moraes; Éder Bonfim; Otto Bumbel|Otto Pedro Bumbel; Daniel Mendes; Luiz Phellype; Bóvio; Danrlei; Muriel|Muriel Gustavo Becker; Paulo Amaral|Paulo Lima Amaral; Rafael Pires Vieira; Marcelinho Paulista; Kita; Thiago Heleno; Paraná; Renaldo; Gérson Magrão; Nunes do Flamengo; Heitor Marcelino Domingues|Heitor Marcelino|Ettore Marcelino Domingues; Henrique Almeida|Henrique Nascentes; Luiz Alberto; Alexandre Negri; Jean Paulista|Jean Francisco Rodrigues; Hélio dos Anjos; Charles; Alfredo Ramos|Alfredo Ramos Castilho; Fábio Costa; Everton Giovanella; Cacá; Rosana Augusto; Fernando Canesin|Fernando Canesin Matos; Ewerton; Lula; Ailton Ferraz; Paulo Miranda; Sebá; Rodrigo Galo|Rodrigo galo brito; Helton Leite; Moisés Lima Magalhães; Agenor Detofol; Felipe Gedoz; Arthur Caíke; Felipe Pires; Marlon Freitas; Bia Zaneratto; Barreto; Thiago Santos|Thiago dos Santos; Zé Ricardo|José Ricardo Mannarino; Gabriel Costa França; Arthur Gomes; Endrick Parafita; Letícia Santos; Gabriel Strefezza; Luana Bertolucci|Luana Bertolucci Paixão; Iago Borduchi|Iago Amaral Borduchi; Alerrandro; Matheus Peixoto; Bruno Duarte; Felipe Saad|Felipe patavino saad; John; Yasmim|Yasmim Ribeiro; Ary Borges|Ariadina Alves Borges; Tarciane; Kauã Elias; Emersonn; Fábio Gomes; Natanael; Yeso Amalfi; Luiz Nascimento; Jônatas Domingos; Marcelo Boeck; Cleidimar Magalhães Silva; Rogério Fidélis Régis; Vagner Mancini|Vagner Carmo Mancini; Danilo Fernandes|Danilo Fernandes Batista; Moisés Moura; Renato Silva; Gabriel Marques; Marcelo Oliveira; João Leite; Rafael Moura; Héber Roberto Lopes|Héber Lopes; Danilinho; Fábio Bilica; Caio Ribeiro; Gökçek Vederson; Tcheco; Dyego Coelho|Dyego rocha coelho; Leandro de Almeida; Adriano Vieira Louzada; Kléber Pereira; Roger Bernardo; Fabiano Lima; Paulinho Guerreiro; Anderson Costa; Ivo; Gladstone; Airton Ribeiro Santos; Ademir Roque Kaefer; Luís Carlos Winck|Luis Carlos Wink|Luiz Carlos Winck; Rafael Gaúcho; Narciso dos Santos; Marcelo Saragosa|Marcelo Silveira Saragosa; Cláudio Adão|Cláudio adalberto adão; Charles Fabian|Charles Baiano; Luciano da Silva; Jedaias Capucho Neves; Diogo Rincón; Sylvio Lagreca; Rodrigo Galatto; Pedro Ken; Dimba; Eduardo Ratinho; Paulinho Cascavel; Renata Costa; Rhodolfo|Rhodolfo Dini Gaioto; Thomás Bedinelli|Thomás Jaguaribe Bedinelli; Ricardo Bueno; Daniela Alves|Daniela Alves Lima; Ester|Ester dos Santos; Grazi; Bruna Benites; Dellatorre; Ronaldo Moraes|Ronaldo Moraes Silva; João Paulo Mior; Léo Gamalho; Rafael Martins; Jakson Follmann|Jakson Ragnar Follmann; Neuciano Gusmão; Gabriel Girotto Franco; Douglas Coutinho; Petros; Octávio|Octávio Melo Manteca; Rafael Forster; Eduardo Bauermann; Letícia Izidoro; Pedro Rocha Neves; Rogério Micale; Mateus Vital; Matheus Vidotto; Gustagol; Bruno Tabata; André Jardine|André Soares Jardine; Vitão; Gustavo Mosquito; Eduardo dos Santos|Eduardo Ribeiro; Wesley Ribeiro Silva; Lucão; Gabi Portilho; Metinho; Matheus Nascimento; Matheus Martins; Kaiki Bruno; Kauã Santos; Paulão; Rodrigão; Jefferson Andrade Siqueira; Anselmo de Moraes; George Lucas; Leo Lima; Éder Luciano; Élton Arábia; Luís Henrique Dias; Cláudio Pitbull|Cláudio Mejolaro; Ygor; Bruno Bertucci; Ministrinho; Negueba; David Júnior Lopes; Carlos Cardoso; Ney Franco; José Roberto Wright; Maranhão; Fernando Henrique; Russo; Hermes Neves Soares; Sérgio Clérice; Rodrigo Alvim; Gaúcho; Sérgio Farias; Felipe Azevedo; Wellington Aparecido Martins; Flávio Minuano|Flávio Bicudo; Emmanuele Del Vecchio|Emanuele Del Vecchio|Emanuelle Del Vecchio; Thiago Crivellari Martins; Renê Weber; Zague; Welinton|Welinton Souza Silva; Cláudio; Jorge Henrique; Araquem de Melo; Maicon Santos; Leonardo Moura; Carlão|Carlão Jr.; Marcelo Djian|Marcelo Djan|Marcelo Kiremitdjian; Nikão; Andréia Suntaque; Sylvio Pirillo|Sílvio pirillo; Wamberto; Antônio Lopes; Mimi Sodré|Benjamin Sodré|Benjamim Sodré; Osvaldo Brandão|Oswaldo Brandão; Renan Fernandes Garcia; Anderson Conceição; Tiago Luís|Tiago Luis Martins; Marcelo Moretto; Antonio Carlos; Júnior Urso; Fabiano Soares; Marcelinho Leite; Ademar Júnior; Fernando Ferretti; Marquinhos Gabriel; Rafael Marques Pinto; Carlos Alberto Pintinho|Carlos Roberto Gomes|Carlos Alberto Gomes; Rubens Minelli|Rubens Francisco Minelli; Pará; Ferreira; Aline Pellegrino; Alison Lopes; Roseli de Belo; Titi; Diogo Barbosa|Diogo Barbosa Mendanha; Fransérgio|Fransérgio Rodrigues Barbosa; Renan da Silva; Juninho Quixadá; Lucas Sasha; Wanderley; Valdir de Moraes; Tiago Volpi|Tiago Luis Volpi; Jean Mota; Willie; Bruno Nazário; Bressan; Lucas Cândido; Fabiano Leismann; Patrick; Ailton Ferreira Silva; Sidcley; Nathan Cardoso; Hyoran; Raquel Fernandes; Fernando Pedreira; Léo Pelé; Aline Reis; Pedro Perotti|Pedro Henrique Perotti; Moisés Roberto Barbosa; Cris Silva; Guilherme Bissoli|Guilherme Bissoli Campos; Marquinhos Cipriano|Marcos Robson Cipriano; Júnior Brumado; Jucinara; Ana Vitória; Daiane Limeira; João Figueiredo; Rodrigo Nestor; Antônia; Rafael Navarro|Rafael Navarro Leal; Wellington Rato; Luiz Júnior; Pablo Maia; Alysson; Kauã Prates; William Gomes
+m Hernane Brocador; Gustavo Boccoli; Tesourinha; Renê Júnior; Adriano Félix Teixeira; Elaine Moura; Léo Veloso|Leonardo Henrique Veloso; Silvio Paiva; Zenon; Gustavo Schiavolin; Domingos; Denis; Dorival Knipel|Dorival Yustrich; Cléber Monteiro; Marcelo José Oliveira; Gum; Felipe Conceição|Felipe Tigrão; Toninho Guerreiro; Claudemir Vítor|Claudemir Vítor Marques; Bruno Rodrigo; Phan Văn Santos; Wallace Reis; Djalma Dias; Célio Silva; Paulo Almeida|Paulo Almeida Santos; Willians Domingos Fernandes; Dudu Paraíba; Maycon Calijuri; Sueliton Pereira; Cristiano Cordeiro; Géder; Simone Jatobá|Simone Gomes Jatobá; Vicente Biurrun; André Luiz Tavares; Celso Roth|Celso Juarez Roth; Lucas Marques|Lucas Rios Marques; Adriano Fabiano Rossato; Evanivaldo Castro; Fellipe Bastos|Fellipe Ramos Ignez; Calvet|Raul donazar calvet; Vágner Rogério Nunes|Rogério Nunes Vágner; Fabiano Lima Rodrigues; Arthur Bernardes; Fredson Câmara Pereira; Edenilson Bergonsi; Leandro Amaral; Jabá; Lourival Assis; Samuel Rosa Gonçalves; Sílvio Mariola; Demerson; Paulo Campos|Paulo Luiz Campos; Antônio Flávio; Roger Carvalho|Roger de Carvalho; Scheidt; Luisinho Quintanilha|Luis Carlos Quintanilha|Luiz Carlos Quintanilha; Dill; Hamilton de Souza; Vladimir; Geraldão; Otávio Fantoni; Pablo Campos; Catê; Clebão; Leonardo Colella; Wilson Mano; Douglas dos Santos; Ivo Wortmann|Ivo Ardais Wortmann; Procópio Cardozo|Procópio Cardoso; Bruno Gallo; Ytalo; Jair Pereira; Adriano Pagode; Andréia dos Santos; Oberdan Cattani; Arghus|Arghus Soares Bordignon; Weldinho; Jacksen Tiago|Jacksen Ferreira Tiago; Paulo César Gusmão|Pc gusmão|Paulo cézar gusmão; Paulinho Piracicaba; Ivair Ferreira; Dalmo Gaspar; Rafael Berger; Wesley Alex Maiolino; Marcelo Chamusca; Henrique Dourado; Bryan; Leo Cittadini|Leonardo Cittadini; Vaná; Victor Luis; Marquinhos Pedroso; Hudson; Válter Marciano; Aderlan Silva; Daniel Corrêa|Daniel Corrêa Freitas; Eduardo Henrique; Samuel Portugal|Samuel Portugal Lima; Alexandre Gama; Cauly; Bia Vaz; Rodrigo Pinho; Luciana|Luciana Maria Dionizio; Roni; Igor Vinícius; Lucas Ribamar; Héber; Alex Santana; Waguininho; Emily Lima; Caíque Santos; Jandrei; Jean Pyerre; Daniel Fuzato|Daniel Cerantola Fuzato; Luan Cândido; Luis Phelipe; Khellven; João Peglow; Ferreirinha; Camilo Reijers; Duda Sampaio; Lauren Leal; Gustavo Mantuan; Kaiky|Kaiky Fernandes Melo; Welington; Victor Hugo; Weslley Patati; Lucas Pires Silva|Lucas Pires; Alexsander; Kaio César; Cuiabano; Pedro Lima; Ricardo Mathias; João Victor; Octávio Moraes; Enrico; Chico Netto; Marcelo de Faria; Matheus Paraná; Cristiano Júnior; Breitner; Bruno Mineiro|Bruno Menezes Soares; Bruno Cazarine; Wilson Francisco Alves; Delém; Marcus Vinícius Cesário; Paulo Vinícius; Renato Chaves; Carlinhos Bala; Almir Pernambuquinho; Roberto Dias Branco|Roberto Dias; Tarciso Flecha Negra; Sandro Hiroshi; Wender; Daniel Sobralense; Washington César Santos; André Luiz Ladaga; Aranha; Ciel; Pablo de Barros; Victor Simões; Mota; Jaime de Almeida; Leah Fortune; Fabiano Oliveira; Jaguaré; Jadson Viera|Jadson Viera Castro; Bechara|Bechara Oliveira; Alex Dias; Anderson Pico; Pena; Felipe Menezes; Arílson; Geninho; Jean Ferreira Narde; Baltemar Brito; Renan Ribeiro; Manoel Tobias; Daiane Bagé; Danny Morais|Danny Moraes|Danny Bittencourt Morais; Alessandro Correa|Alessandro Correia; Armando Del Debbio|Del debbio; Gabriel Lima; Guina; Detinho; Eninho; Gralak; Rafael Galhardo; Paulo Santos; Renato Abreu; Bruno Teles; Rômulo Marques Antoneli; Gilmar Popoca; Tonho Gil; Renan Soares Reuter; Jair Gonçalves Prates; Carlos Miguel; Darley; Ricardo Baiano|Ricardo Santos Lago; Zelão; Gérson da Silva; Renan dos Santos; Sérgio Ricardo; Pantera Negra; João Guilherme; Patric Cabral Lalau; Derley; Rogério Pinheiro; Nilson Corrêa|Nilson Corrêia Júnior; Wagner Renan Ribeiro; Andréia Rosa; Antônio Dumas; Antônio Carlos Capocasali; Bernardo Gandulla|Bernardo gandula|Bernardo José Gandulla; Dido; Egmar Gonçalves; Camilo; Leandro Carrijo; Igor de Souza; Pierre; Marlone; Leandrinho; Padovani; Leandro Silva Wanderley|Leandro Silva Vanderley; Luiz Antônio; Marcelo Cirino; Salvador; Rafael Coelho|Rafael Coelho Luiz; Stefan Figueiredo|Stefan Figueiredo Pereira; Rogério Lourenço; Vagner da Silva; William Alves; Diego Barcelos; Fred Rodrigues; Dirceu Wiggers; Pagão; Ronaldo Conceição|Ronaldo Conceição Silveira; Lucca; Rafael Vaz; Igor Rossi; César Dutra; Aylon; Gustavo Campanharo; Lucas Alves; Judivan; Gabi Zanotti; Vina; Marlon Rodrigues Xavier; Matheus Rossetto; Zé Ivaldo; Fernando Viana; Raniel; Alan Empereur|Alan Pereira Empereur; Thonny Anderson; Gustavo Nonato; Fernando Costanza|Fernando Peixoto Costanza; Gabriel Pec; Matheus Pato; Vitória Yaya; Tainara Silva; Julia Bianchi; Gabriel Pereira; Otávio Silva; Gabriel Busanello|Busanello; Danilo Boza|Danilo Boza Junior; Micael; Matheus Cunha Queiroz; Jefté; Isaque Severino Silva; Zé Lucas; Lauro; Leonardo Manzi|Leonardo Caetano Manzi; Roberto Costa|Roberto Costa Cabral; Dalton Moreira Neto; Diego Renan; Cidinho; Roberto Brum|Roberto Brum Vallado; Didi Pereira|Didi Facada; Gílson Nunes|Gílson Siqueira Nunes; Anderson Martins|Anderson Vieira Martins; José Carlos Bernardo; Jorginho Paulista; Gilson Paulo; André Leone|André Augusto Leone; Arnaldo da Silveira; Bodinho; Joeano; Candinho; Aislan; Celsinho; Eduardo Delani; Paulinho Massariol; Chiquinho Carlos|Francisco Carlos; Casemiro do Amaral|Casimiro do Amaral; Marcinho Guerreiro; Campos; Vander; Aarón Wergifker; André Galiassi; Ernando|Ernando Rodrigues Lopes; Airton Pavilhão; Roberto Belangero; Renato Ribeiro; Iranildo; Breno Mello; Anderson Alves; Sérgio Guedes|Ivanílton Sérgio Guedes; Anderson Marques; Soares|Hiziel Souza Soares; Pedro Silva; Diego Viana; Ji-Paraná; Caíque; Juninho Arcanjo; Tiago Silva; João Batista Viana; Adriano Chuva|Adriano Neves Pereira; José Roberto Marques; Marcelo Oliveira Ferreira; Allyson; Carlos Frontini; Fernando Bob; Claudiomiro Estrais Ferreira; Julinho; Auri Dias Faustino; Mariléia dos Santos; Clayton Ferreira Cruz; Kim; Milton; Roberto César Itacaramby; Filipe Gomes|Filipe Gomes Ribeiro; Anselmo Tadeu; Narciso Doval; Paulo Baier|Paulo César Baier; Rico; Anilton Júnior; Leandro Bonfim|Leandro do Bonfim; Wellington Monteiro; Wilson Gottardo|Wilson roberto gottardo; Renan Oliveira; Gérson Caçapa; Rodrigo Dantas|Rodrigo Corrêa Dantas; Guilherme Weisheimer; Leandro Ávila|Leandro Corona Ávila|Leandro coronas avila; Luccas Claro; Everton Costa; Morais|Manoel Morais Amorim; Luisinho Lemos; Roberto Batata|Roberto Monteiro; Leandro Makelele; Josiel|Josiel da Rocha; Vinícius Bergantin; Madson Formagini Caridade; Luciano de Souza; Gabriel Machado|Gabriel Teixeira Machado; Ivan Rocha Lima|Ivan Rocha Limas; Igor Julião; Leomar Leiria; Ézio; Alencar; Jorge Vieira|Jorge Silva Vieira; Cabralzinho; Renato Marsiglia; Mônica; Tiago Dutra; Gil Baiano; Andrey; Ruy Cabeção; Vanderlei Paiva|Wanderley Paiva|Wanderley Paiva Monteiro; Adriano Padilha Nascimento; Danielson; Alan Leandro; Alan Santos; Anderson Aquino|Anderson Angus Aquino; Tânia Maranhão; Juliana Cabral|Juliana Ribeiro Cabral; Bruno Grassi; Eleílson Moura; Eliandro; Guilherme Choco|Guilherme de Souza; Jorginho Cantinflas; Magno Vieira|Magno Silva Vieira; Matheus Carvalho; Paulinho Criciúma; Othon Valentim Filho; Petronilho de Brito; Kadu; Sidão; Uendel; Leonardo Gonçalves Silva; Giba|Giba Maniaes|Giba maniais; Ari Clemente; Célio Taveira Filho; Aílton Delfino; Carlos Emiliano Pereira; Aladim; Rildo; Everton Felipe; Giovanni Augusto; Wendell|Wendell lucena ramalho; Hyuri; Bruno Xavier; César Martins; Rafael Thyere; Paulo Ricardo; Stefano Pinho; Bruno Ramires; Gustavo Ferrareis|Gustavo Henrique Ferrareis; Bruno Paulista; Raúl Silva; Rafael Longuine; Bruno Fabiano Alves; Fábio Gonçalves; Odair Souza; Nivaldo; Camilinha; Renato Kayzer; João Ricardo Riedi; Eduardo Brock; Osman Júnior; Vinicius Silvestre|Vinicius Silvestre Costa; Matheusinho; Robson Fernandes; Jair Ventura; Chico Kim; João Basso; Igor Rabello; Matheus Leoni; Alex Apolinário; Richard Candido Coelho; Odair Hellmann; Vítor Tormena; Júnior Brandão; Derlan; Vitor Pernambuco; Rick; Lucas Piton|Lucas Piton Crivellaro; Matheus Donelli; Nathan Silva; Marcelo Pitaluga; Luan Patrick; Wesley David; Caio Alexandre; Jheniffer Cordinali; Júlio Romão; Calebe; Stênio; Gabriel Pirani; Gabriel Grando; Arthur Sales; Ari Santos; Rwan Cruz|Rwan Seco; Vanderlan|Vanderlan Barbosa; Jhon Jhon; Guilherme Biro; Gustavo Nunes; Luca Meirelles; Alisson Santos; Arthur Dias; Nonô; Joílson|Joilson Rodrigues Macedo; Lelé; Marquinhos Silva; Danilo Clementino; Dimas Filgueiras|Dimas Filgueiras Filho; Júnior César; Frederico Burgel Xavier; José Fontana; Bosco; Andrei Frascarelli; Vinícius Barrivieira; Marcelo Pereira Moreira; Walker; Alberto Zolim Filho; Bruno Vieira; Giovanni Santos; Feitiço; Dinho; Ademar Braga; Ozéia; Álex da Rosa; Valtencir|Valtencir Pereira Senra; Wandeir; Caetano Calil; Agenor Muniz; Marcone Amaral; Ênio Andrade; Belfort Duarte; Celso Gavião; Geraldo Assoviador; Mário Travaglini; Wallyson; Jackson Coelho Silva; Adriano Foglia; Isaías Soares; Pereira; Gino Orlando; Dinélson|Dinelson santos lima; Leandro Donizete; Kieza; Fábio Noronha; Leandro Guerreiro|Leandro luchese guerreiro|Leandro Lucchese Guerreiro; Anderson Francisco Nunes; Marcelo Ramiro Camacho; Edmur Ribeiro|Edmur Pinto Ribeiro; Marquinhos Alves; Carlos Vieira|Antônio Carlos Vieira; Fernando de Moraes; Gabriel Santos; Eliseu Godoy; Démosthenes Magalhães; Dirceu Xavier Francisco; Rafael Bracali|Rafael Wihby Bracalli; Miguel Ferreira; Sidney Pullen|Sidney McKinley Pullen; Ebelio Ordóñez; Moreno Aoas Vidal|Moreno aos vidal; Emerson Silva; Diego Clementino|Diego José Clementino; Careca Bianchesi|Careca Bianchezzi|Carlos Alberto Bianchesi; Bio; Aírton Beleza; Ronaldo Alves|Ronaldo Luiz Alves; Kuki; Rodrigo Chagas; Marquinhos Santos; Renan Teixeira; Romeu Cambalhota|Romeu Evangelista; Jansen; Gilvan Gomes; Toninho Quintino; Jeovânio; Schumacher; Pedro Beda; Marco Antônio Boiadeiro; Mário Tilico; Rubens Salles; Val Baiano; Nelsinho Rosa|Nélson Rosa Martins; Maikon Leite; Rafael Pereira; Rafael Tesser; André Rocha|André Guerreiro Rocha; Azumir Veríssimo; Jair Picerni; Zezé; Haroldo Domingues|Haroldo Pires Domingues; Ademir Alcântara; Givanildo Oliveira; Hermann Friese; Carlinhos Violino; Vandinho; Ronaldo Angelim|Ronaldo Simões Angelim; Guto; Vinícius Santos Silva; Bruno Carvalho; Adriano Magrão|Adriano Bizerra Melo; Antoninho Fernandes; Dayane Rocha|Dayane da Rocha; Tadeu; Carlos César Neves; Cafuringa; Cristiano Alves Pereira; Clodoaldo de Oliveira; Ávalos|Cristiano Ávalos; Diego Costa Silva; Elizeu; Élvis Vieira Araújo; Eli Sabiá|Eli Sabiá Filho; Ernandes Dias Luz; Gustavo Papa|Gustavo Saibt Martins; Rafael Porcellis; Jadir Morgenstern; Jean Carlos; Jones Carioca; Pires; João Vitor; Leandro Assumpção; Luís Mário; Luciano Castán; Marcelo Costa; Mike; Max; Michel Neves|Michel neves dias; Antônio Francisco; Paulo Helber; Marlon Ventura Rodrigues; Radamés Furlan; Rafael Souza; Robert Brito Luciano; Frauches; Rodrigo Fernandes Valete; Romário Santos Pires; Servílio; Thaisinha; Thiago Gentil; Vilson; Vander Vieira|Vander Sacramento Vieira; Thomaz; Toninho dos Santos; Vagner Benazzi; Wilson Júnior; José Luiz Carbone; Abel Verônico; Arturzinho; Canhotinho; Moisés; Edson Gaúcho|Edson José Valandro; Felipe Amorim; Gilmar Dal Pozzo; Newton Canegal; Paulo Turra|Paulo César Turra; Roberto Heuchayer; Vinícius Eutrópio|Vinícius Soares Eutrópio; Nixon; Jayme de Almeida; José Romeiro Cardoso; Laís; Claudinei Oliveira; Teodoro Matos Santana; Artur Oliveira; Rodrigo Lindoso|Rodrigo Oliveira Lindoso; Diogo Silva; Juninho Souza; Sassá; Gabriel Rybar Blos; Jackson de Souza; Juninho Valoura; Vagner Antônio Brandalise; Ricardo Nascimento; Marion; Osmar Loss|Osmar Loss Vieira; Lucas Crispim; Yago Felipe; Patrick Fabiano; Luan Polli|Luan Polli Gomes; Rodrigo Vasconcelos Oliveira; Tayla; Marcelo Hermes; Victor Rangel; Matheus Sales; Giovanny; Kaio Mendes|Kaio Silva Mendes; Jair; Caíque França; Pedro Henrique; Jean Irmer; Kalindi; Hayner; Ricardo Ryller; Juninho Capixaba; Felipe Alves|Felipe Alves Raymundo; Hugo Moura; Charles Rigon Matos; Sandry Roberto; João Lucas; Lucas Santos; Maria Alves; Ivonei Jr.; Bruno Gomes; Lucas Esteves; Bruno Conceição; Duda Francelino; Paes|José Paes; Ramon Ramos Lima; Amanda Gutierres; Lucas Calegari; Lucas Fasson; Biel Teixeira; Adson Ferreira Soares; Rafael França Bezerra; Rubens; Du Queiroz; Arthur Chaves; Célio Pompeu; Robert; Robinho Jr.|Robinho Júnior; Igor Serrote; Bruno Santos; Gustavo Prado; Gabriel Mec; Iago Teodoro; Gabriel Bontempo; Régis; Mauricinho; Roberto Alcântara Ballesteros; Thiago Cunha; Diogo Siston|Siston; Zarzur|Assad Alberto Zarzur; Alessandro Faria; Magrão; Aleks; Edgar Booth; Vinicius Reche; Ânderson Luís Schweitzer; Armando de Almeida; Neto Berola; Teleco; Ipojucan; Chico Fraga; Pedrão; Eduardo Amorim; Harlei; Leandro Gomes; Erick Flores|Erick Flores Bonfim; Ernesto Paulo; Evandro Roncatto; Fernando Santos; Claudinei Alexandre Pires; Gentil Cardoso|Gentil Alves Cardoso; Enderson Moreira|Enderson Alves Moreira; Guilherme Andrade; Jéferson; Ismael Kurtz; José Castelli; Oswaldo Rolla|Oswaldo Azzarini Rolla; Léo Fortunato; Waguinho; Rinaldo; Marko dos Santos; Darci Cavalo|Darci Miguel Monteiro; Perdigão; Cairo Lima; Bruno Lazaroni; Milton Pessanha|Milton Bororo Pessanha; Rodrigo Arroz; Serjão; Frederico Moojen; Rômulo Marques Macedo; Luciano Henrique; Tozo; Teixeirinha; Thiago Sales; Serginho Cunha; Lela; Yan; Bianco Gambini|Bianco spartaco gambini; Rivadávio Alves Pereira; Tchô; Bruno Aguiar; Neider dos Santos; Triguinho; Édson Bastos; Boquita; José Gilson Rodriguez; Wilson Luiz Seneme|Wilson Seneme|Wilson Luís Seneme; Buru; Valdir Bigode; Vantuir|Vantuir Galdino; Ademar Pantera; Sérgio Baresi|Sérgio Felipe Soares; Alberto Rafael Silva; Alessandro Felipe Oltramari; Alex Fernandes|Alexsandro Fernandes Xavier; André Luís Leite; André Neles|André Moreira Neles; Mário Custódio Nazaré; Bráulio; Carlos Roberto; Bruno Malias; Marlisa Wahlbrink; Carlos Alberto Cavalheiro; Eduardo; Chay; Deley; Daniel Paulista|Daniel Polo Barioni|Daniel Pollo Barion; Diego Giaretta; Edmar Figueira; Picoli; Eduardo Ramos|Eduardo Ramos Martins; Edson Borracha; Emerson Ávila; Elisson Aparecido Rosa; Sandro Coelho|Sandro Coelho Leite; Fahel|Leandro Fahel Matos; Fernando Gaúcho; Fábio Augusto; Gilson Kleina; Giancarlo Moro; Camacho; Fábio Paulista; Pantera; Tuffy Neujm; Humberto; Ivo Lul Diogo; Ivo Soares|Ivo Ribeiro Soares; Jordan da Costa; João Filipe; Leandro Farias; Leandro Simi; Jumar; Lenílson; Luciano Fonseca; Luciano Ratinho|Luciano Ferreira Gabriel; Luis Ricardo; Claudino dos Santos; Luís Carlos Machado; Manoel José Dias; Mura; Nilton Rosa; Oscar Cox|Oscar alfredo cox; Gauchinho; Marllon Borges; Mauro Rodrigues; Marcelo Cabrita; Pedro Castro; Rafael Costa; Rafael Lima; Rafael Miranda; Ricardo Berna|Ricardo Ferreira Berna; Rodrigo Teixeira; Ronaille Calheira; Róbson Michael Signorini; Sidraílson; Sidney Moraes; Vasconcelos; Thiago Carpini; Valdez Quirino Lemos; Vivinho; Adalberto Machado; Bolívar Modualdo Guedes|Bolívar Guedes; Sérgio Araújo; Lola; Ademir Vieira; Geraldino; Janaína|Janaina queiroz cavalcante; Geovane Maranhão; Leomar Francisco Rodrigues; Marcelo Veiga|Marcelo Castelo Veiga; Álvaro Valente; Rinaldo Amorim; Mauro Fernandes; Mário de Castro; Henan|Henan Faria Silveira; Natal; Nino Paraíba; Paulo Pisaneschi; Willian Farias|Willian Roberto Farias; Zé Teodoro; José Luiz Pereira; Alberto Leguelé|Alberto Raimundo Marques; Manoel Maria; Mauro Cabeção; Lucas Otávio; Rafael Lacerda; Léo Morais; Fábio Szymonek; Rodrigo Longo Freitas; Rafael Guanaes|Rafael Silva Guanaes; Murilo Henrique; Rodolfo de Melo; Gabriel Dias; Matheus Jussa; Lucas Fonseca|Lucas Silva Fonseca; Danielli; Marciel; Federico Vázquez|Federico Nahuel Vázquez; Marcos Vinícius; Paulo Roberto; Daniel Tenenbaum|Daniel Miller Tenenbaum; Darlene; Neris; Marcelo Cabo|Marcelo Ribeiro Cabo; Marcelo Fernandes|Marcelo Faria Fernandes; Airton Moraes Michellon; Matheus Ribeiro; Diego Jardel; Thiago Amaral; Ezequiel; Douglas Friedrich; Thaciano; Millene Fernandes; Léo Coelho; Danilo Barcelos|Danilo Carvalho Barcelos; Elias Martello Curzel; Ismael Mafra Cabral; Anderson Leite Moraes; Raul Prata; Ramon Menezes Roma; Andrew Eric Feitosa; Leonardo Gomes; Rodrigo Soares; Guilherme Nunes; Chú Santos; Ivana Fuso; Nathan Fogaça; Umberto Louzer; Mailson; Alesson; João Morelli; Jobson Souza Santos; Jonas Toró; Bruno Melo; Caio Paulista; Gabriel Noga; Tainá; Matheus Bidu; Matheus Babi; Bruninha; Luís Oyama|Luís Felipe Oyama; Vinicius Balieiro; Brandãozinho II; Alef Manga; Élder Santana; Kaiky Naves; Hércules; Léo Scienza|Léonardo Scienza; Kauê Rodrigues Pessanha; Mycael; Matheus Dias; Kaique Pereira; Pedro Morisco; Riquelme Felipe; Jonathan Jesus; Luiz Benedetti; Geuvânio; Getúlio Vargas; Anderson Luís; Netinho; Juarez Teixeira; Élder Granja; Renato Santos|Renato dos Santos; Waldemar Lemos; Augusto Recife; Rodrigo Beckham; Gil Bahia; Gilmak; Ricardo Pinto; Guitta; Bruno Cortez Cardoso; Glaydson|Glaydson Marcelino Freire; Carlos César Matheus; Nilton Batata; Roberto Fernandes; Piracaia; Irineu|Irineu calixto couto; Santo Zanin; Carlos Nascimento; Beto Bianchi; Ivan Brondi; Cláudio Duarte; Paulo Borges|Paulo Luis Borges; Ígor Castro; Juliano Elizeu Vicentini; Rafael Jacques; Cristian Mendigo; Cézar Augusto|Cézar Augusto Hermenegildo; Elton Giovanni Machado; Macedo; Marcelo Cordeiro; Leandro Bernardi Silva; Thiago Rodrigues; Rondinelli; Leonardo Gaciba; Dirceu Ferreira; Misael Silva Jansen; Dario Alegria; David Russowski; Tiago Real; Leandro Camilo; Mauro Machado; Urbano Caldeira; Vinícius Pacheco; Diego Sacoman; Gilberto Pereira; Leandro Souza|Leandro Bambu|Leandro Rosa Souza; Leandro Tavares; Christiano Luiz Rodrigues; Waldir Vicente; Nívio Gabrich; Wênio Moraes Pio; Jean Paulo Fernandes; Orlando Fantoni; Álvaro Pires; Maylson|Maylson Barbosa Teixeira; Mattar; Raul Guilherme Martins; Edson Borges; Edson Sitta|Edson feliciano sitta; Augusto Maria Sisson; Candiota; Arlindo Pacheco; Eduardo Allax; Eduardo Esídio|José Eduardo Esídio; Alex Rossi; Reinaldinho; Silvio Antonio; Valdeir Celso Moreira|Valdeir the flash; Estevam Soares; Evaldo Cruz; Evando Camillato|Evando Spinassé Camillato; Éverton Silva; Benedito Custódio Ferreira; Thiago Gosling|Thiago Pimentel Gosling; Paulo Ramos; Terto; Maciel; Caçapava; Léo Gago; Paulo Bonamigo|Paulo Afonso Bonamigo; André Döring; Werley; Dirceu Krüger; Marcelo Tavares; Marcelo Macedo; Tiago Bernardi; Vaguinho; Emerson Alcântara; Alves Machado; Pachequinho; Fábio Bala; Fábio Oliveira; Domingos Spitaletti; Guilherme Lazaroni; Michel Alves; Fábio Baiano; Caetano Izzo; Sérgio Pereira; Moacir; Rubens Cardoso; Fernando Marchiori; Nenê Bonilha; Osmar Guarnelli|Jorge Osmar Guarnelli; Diguinho; Raul Marcel|Raul Marcel Barreto; Adriano Silva Francisco; Flávio Caça-Rato; Neneca; Duílio Dias Júnior; Florisvaldo|Florisvaldo Pinto Júnior; Francisco Rebolo|Rebolo gonzález|Francisco Rebolo González; Leandro Branco; Fillipe Soutto; Aladim Luciano; Flávio Barros; Xavier Camargo; Ronaldo Drummond|Ronaldo gonçalves drummond; Geraldo José; Alex Cazumba; Eurico Lara|Eurico Lara Fonseca; Vinícius Simon; Erivélto|Erivélto Martins; Eudes; Sebastião Leônidas; Cardeal; Alex Afonso; Tecão; Adevaldo|Adevaldo Virgílio Neto; Caravetti|Ademar Francisco Caravetti; Paulinho Kobayashi|Paulo Ricardo Kobayashi; Emmanuel Augusto Nery; Neca; Bruno Collaço|Bruno Bairros Collaço; Jandson dos Santos; Carlinhos Paulista; Lira; Pedro Amorim; Cassiá|Cassiá Carpes; José Carlos Pessanha; Zé Carlos Olímpico; Lisca; Denilson Costa; Gian; Gélson Baresi; Enéas de Camargo|Enéas camargo|Enéias camargo; Nielsen Elias; Igor Nascimento Soares; Zezinho; Oscar Carregal|Oscar Cyrilo Carregal; Jancarlos; Pedrinho Gaúcho; Begliomini; Preto Casagrande|Carlos Eduardo Casagrande; Roberto Wagner Chinoca; Roberto Cavalo|Roberto Fernando Schneiger; Tai; Waldemar Fiume; Zada; Cardoso; Claudiney Rincón|Claudiney Ramos; Beto Fuscão; Gérson dos Santos; Millon; Antonio Picagli; Moisés Dallazen; Paulinho Moccelin; Jaime Casagrande; Cleberson; Ronaldo Marques; Diego Cardoso|Diego Cardoso Nogueira; Jean Deretti|Jean Alexandre Deretti; Jamir; Misael Bueno; Miltão; Bruno Brígido; Alline Calandrini; Tonhão; Vicente Arenari|Vicente Arenari Filho; Natan; Tiago Chulapa; José Carlos Nascimento; Norberto; Ligger; Rafael Lima Pereira; Santo Cristo; Renan Fonseca; José Welison; Suzane Pires|Suzane Lira Pires; João Ananias; Jonathan; Douglas Baggio; Gegê; Uillian Correia; João Francisco; Jean Cléber; Fernandes; Priscila; Camila Nobre; Gladson do Nascimento; Neto Moura; Léo Natel|Leonardo Natel Vieira; Gislaine; Leandro Carvalho; Luiz Otávio; Wagner Leonardo; Vitor Gabriel; Vitor Mendes|Vitor Mendes Alves; Tadeu Antônio Ferreira; Kaique Rocha; Patryck Lanza; Guilherme Bala; Giovanna Crivelari|Crivelari|Giovanna Crivelari Anselmo; Thaís Ferreira; Fê Palermo|Fernanda Palermo Licen; Mariza; Luciano Juba; Eduardo Santos; Bitello; Arthur Wenderroscky; Cleiton; Léo Linck; Guilherme Madruga; Ronald Falkoski; Eduardo Kogitzki|Dudu Kogitzki; JP Chermont; Arthur Gabriel; Otávio Costa
+l Bruno Octávio; Aníbal Machado|Aníbal Monteiro Machado; João Fantoni; Rafael Santos; Gelson Silva|Gélson da Silva; Ricardo Díez; Heitor Amorim Perroca; Moacir Pereira; Ayrton Luis Ganino; Caio Mancha; Bruno França Fogaça; Zanata; Cascavel; Rubens Júnior; Sandro Goiano|Sandro Gomes Luz; Irênio; Valdemar Carabina; Sandro Manoel; Diogo Douglas; Carlos Kluwe; Silvio Luiz; Wellington Saci; Jairo Araújo; Cidinha; Thaís Picarte|Thaís Ribeiro Picarte; Saimon Pains Tormen; Milton Kuelle|Milton martins kuelle; Vítor; Marcelo Martelotte|Marcelo Martelotti; Saul Santos Silva; Cocito|Thiago Cocito; Cesinha; Casemiro Mior; Creedence Couto; Tato; Júnior Viçosa|Luiz Severo Júnior; Júlio César Martins; Jorge Ortunho|Jorge Carlos Carneiro; Thiago Humberto|Thiago Humberto Gomes; Tiago Costa; Ediglê|Ediglê Quaresma Farias; Alfredo Gottardi; Diego da Silva; Diego Bispo; André Catimba; Otacílio Neto|Otacílio Mariano Neto; Osvaldo Baliza; Amauri da Silva; Douglas Gonzaga Leite; João Marcos; Oldair Barchi; Wellington Carvalho; Robson Xavier|Robson Xavier Valim; Orlando Lelé; Edson Pereira Lisboa; André Nascimento; Zé Alcino|José Alcino Rosa; Telefone; Lenon|Lenon Fernades Ribeiro; Leandro Vuaden|Vuaden|Leandro Pedro Vuaden; Manfrini; Léo Bartholo; Eduardo Martini; Eduardo Martins Nunes; Ely Thadeu; Erinaldo Santos Rabelo; Memo; Eraldo; Saulo Araújo Fontes; Sérgio Mota|Sérgio Mota Mello; Erivelton Gomes Viana; Sérgio João; Arlindo Maracanã; Luiz Eduardo; Luciano Almeida|Luciano Silva Almeida; Tiago Campagnaro|Tiago antônio campagnaro; Toninho Carlos; Túlio Souza; Macula; Ewerton Páscoa; Carlyle; Cláudio Danni|Cláudio João Danni; Cláudio Deodato|Cláudio Norberto Deodato; Clodoaldo Caldeira; Alfredo Sampaio; Bruno David Roma; Vanderlei Lázaro; Ênio Rodrigues; Ismael Alvariza; Edu Bala; Marcelo Marinho; Nem; Marcos Assis Santana; Tiago Cardoso; Fernando Leal; Fernando Galhardo Borges; Egídio Landolfi; Júlio Kuntz; Milton do Ó; Fabinho Baiano; Menotti; Luís Carlos Galter; Carlos Ruiter|Ruiter; Jurandir; Sérgio Lopes|Sérgio Gonçalves Lopes; José Carlos Guimarães; Minuca; Puglia; Gradim; Adolfo Milman|Adolpho milman; Alexandre Barroso; Roberto Caveanha; Adriane Nenê; Adriana Parente|Adriana Saores Parente|Adriana Soares Parente; Abigail; Flávio Boaventura; Murtosa|Flávio Teixeira "Murtosa"; Chiquinho Baiano; Mateus Alves; Vitor Braga; Alex Cruz; Alex Bruno; Aleílson; Waldemar Chiarelli; Biguá; Rosemiro; Rubens Galaxe; Fernando Yamada; Patchy Toledo; Rodolfo Carbone; Osmar Coelho Claudiano; Alex Merlim; Alexandre De Maria; Coronel; Altino Marcondes; Pedro Paulo; Vanderlei José Alves; Rafael Cruz Ojer; Roma; Paulo Sérgio Rocha; Peres de Oliveira; Júlio Titow; Ari Ercílio; Gérson Andreotti; Gilmar Iser|Gilmar Miguel Iser; Henrique Santos; Hemerson Maria|Hemerson José Maria; Bita; Jadir; Crystian Souza|Crystian Souza Carvalho; Júnior Carioca; José Luiz Plein; Barbatana; João Carlos Severiano; Kelly Cristina; Ketlen Wiggers; Lincom; Elicarlos|Elicarlos Souza Santos; César Lucena; Fábio Ferreira; Gessy Lima; Preto; Marcello Troisi|Marcello Troisi Moreira; Haroldo; Mário Caetano Filho; Ney de Oliveira; Neném; Ítalo Fratezzi; Oswaldo Gomes; Paulo Roberto Santos; Raphael Rodrigues; Ricardo Conceição|Ricardo Renato Conceição; Ricardo Cruz; Raul Victor; Roberto Oliveira|Oswaldo Roberto Oliveira; Roberval Davino; Ruy Scarpino|Ruy Santos Scarpino; Walter Minhoca; Lagarto; Élder Campos; Luís Carlos Dallastela|Luís Carlos Dallastella; Uelliton; Terezo|Antônio Terezo; Cléo Hickman; Bartholomeu Gugani|Bartholomeu Vicente Gugani; Orlando Pereira Pires; Osny Augusto Werner; Pennaforte; Celso Marão; Mário Tito; Válber Mendes Ferreira; Cenira; Claudia Vasconcellos; Diego Silva; Everton Sena; Ivan Aparecido|Ivan Aparecido Martins; Jocinei|Jocinei Schad; Jônatas Obina; Mayara Bordin; Fanta; Ramirez Cruz; Rosa Lima; Rilany; Quincas; Bruno Landgraf; Denise Porto; Claudinei; Arthur Neto; Júnior Rocha; Nedo Xavier; Val; Willian Oliveira; Alfredo; Recife; Juliano Real Pacheco; Diogo Catarino; Rithely; Ferron; Luiz Carlos Martins; Rodrigo Sam; Paulo Roberto Prestes; Lucas Siqueira; Géssica do Nascimento; Paulo Henrique Filho; Wesley Souza; Márcia Taffarel; Tiga; Tiago Amaral; Matheus Galdezani; Guilherme Lima; Patrick Machado; Rafael Grampola; Nélson Borges; Guilherme Mantuan; Daiane Rodrigues; Pio; Matheus Barbosa|Matheus Barbosa Teixeira; Onitlasi Moraes|Moraes; Vinícius Tanque; Lucas Ramon; Patrick Brey; Kanu; Alex Felipe; Amandinha; Vitor Eudes; Matheus Dantas; Bruno Tubarão; Pedro Naressi; Matheus Davó; Simão Bertelli|Simão Verza Bertelli; Chico da Costa; Léo Chú; Ari Moura; Brena; Weverson Costa; Fessin; Mikael; Igor Torres; Raniele; Datinha; Figueiredo; Tatiele Silveira; Hugo Ferreira; Gustavo Marques; Andrew Ventura; Chrystian Barletta; Taina Maranhão; Bernardo Schappo; Pedro Rangel; Ryan; Raul Jonas Steffens; Gabriel Delfim; Helena Sampaio; Miguel Carvalho; Fabiano Rodrigues Pereira; Kayke Ferrari; Felipe Longo; Gui Negão; Anderson Pedra|Anderson Carvalho Trindade; Anderson Salles; André Lima Pedro; Gainete|Carlos Gainete; Heleno Faísca; Reniê; Lanzoninho; Aílton Lira; Raniere; Nildinha; Biro-Biro Ribeiro; Romero Mendonça Sobrinho; Rinaldo Lopes Costa; Gustavo Caiche|Gustavo souza caiche; Rondinelly; Rômulo Noronha; Samuel Lopes; Robston; Magal; Íris de Brito; Spencer Coelho; Jandir Bugs; Cléber Gaúcho; Cocada; Cléber Goiano; Daniel Martins|Daniel Sabino Martins; Jorge Santoro; Leandro Amaro; Edson Vieira|Edson Roberto Vieira; João Nilson Zunino|Zunino; Oscar Roberto Godói; Daniel Franco; Mussula; Mithyuê|Mithyuê de Linhares; Leandro Silva; Ederson Fofonka; Dino; Dorinho; Diego Pereira Corrêa; Uidemar; Alberto Félix; Jefferson Luis; Urubatão Nunes|Urubatão Calvo Nunes; Zé Antônio; Alex Kamianecky; Kafunga; Marcos Tamandaré; Prado; Abelardo de Lamare; Agostinho Zeola; Erandir; Picasso; Rogério Alves; Sorato|Aguinaldo Luiz Sorato; Carlos Brant; Geraldo Pereira; Marcel Silva Andrade; Marcelo Batatais|Marcelo Guioto; Luiz Fumanchu; Fabinho Capixaba; Charles Guerreiro; Chiquinho Pastor; Castelhano; Constantino Mollitsas; Allan Dellon; Ávine|Ávine Júnior Cardoso; Dalmir Estigarribia|Dalmir Vargas Estigarribia; Eurico; Vevé; Vander Carioca; Vander Iacovino; Marco Aurélio Siqueira; Cleóbulo Faria; Valinhos; Djalma; Max Brendon; Ladislau da Guia|Laudislau da Guia; Carlito Rocha; Maneco; Rolando de Lamare; Adalberto Kretzer; Thiago Feltri; Laurindo Furlani; Pipi; Pedro Grané; Henrique dos Santos; Rodrigo Fernandes Alflen; Floriano; Carlos Eduardo Moro; Davi Ferreira; Daltro Menezes; Carlos César; Carlos Alberto Gambarotto; Ilton Chaves; Élton Fensterseifer|Élton Festenseifer; Ubirajara Mota|Ubirajara Motta; Wagner Basílio; Nelsi Morais; Suly|Suly Cabral Machado; Válter Vasconcelos; Flávio Dias; Flávio Donizete; Oziel; Geraldo Manteiga|Geraldo da silva; Gilmar Fubá; Fabiano Bolla Lora; Marino da Silva; Sebastião dos Santos; Ditão; Thaís Helena; Aldemar dos Santos; Sebastião Couto; Fábio Zambiasi; Flávio Ramos; Piá; Américo Murolo; Guilherme Macuglia; Gérson Sodré; Jorge Baidek|Baidek; Pedro Salvador; Jackson Nascimento; Moreira|Ismael moreira braga; José Amoroso Filho; Jarbas Batista; Jorge Veras; Jorginho Carvoeiro; Tobias|José Benedito Tobias; João Cardoso; Júnior Amorim; Liminha; Luciano Dias|Luciano Willames Dias; Henrique Serafini; Luís Fernando Gaúcho|Luís Fernando Trieweiler; Deola|Eliton Deola; Goliardo Gelardi; Eloi; Mário Marques|Mário Marques Coelho; Mazola Júnior; Mario Braga Gadelha; Mário Milani; Moradei|Daniel moradei almeida; Oscar Francisco Nascimento; Nilson Borges; Nílson Dias|Nílson severino dias; Paschoal Silva Cinelli|Pascoal Silva Cinelli; Pascoal de Gregório|Paschoal de Gregório; Oswaldo Riberto; Paulo Martorano; Paulo Porto; Paulo Comelli; Raul Klein|Raul Otávio Klein; Remo Januzzi; Roberto Gaúcho|Roberto Juceli Weber; Roberto Fonseca; Rodrigo Broa; Rodrigo Thiesen; Sandro Forner|Sandro Alexandre Founer; Sílvio Criciúma; Traçaia; William Amendoim; Édson Cegonha|Edson Barbosa Souza; Pipico; Amado Benigno; Eduardo Albuquerque; Irno Lubke; Leônidas da Selva; Balu; Junqueira|Durval Junqueira Machado; José Lodi Batalha; Marcos Pereira Martins; Álvaro Martins; Luiz Ferreira Nesi|Nesi; Mário Seixas; Palamone; Aroldo Fedatto; Elane; Demetrios Montanini; Léo Bahia; Marcinha; Marisa; Meg Pioresan|Margarete Maria Pioresan; Michele Reis; Pelézinha; Roberto Bocaleri|Roberto Bocareli Silva; Bida; Pimentinha; Derivaldo Beserra Cavalcante; Ary Marques|Ary Rocha Marques; Ary Patusca; King; Fritz Essenfelder; Elissandra Regina Cavalcanti; Jonathan Bocão; Cacaio; Rogério Zimmermann|Rogério Garcia Zimmermann; Luidy; Suzy; Leda Maria; Fia Carioca; Marcelo Benevenuto; Edson Souza; Ademilson Correa; Gabriel Baralhas; Matheus Matias; Valdiram; Jorge Luiz; Tiago Azulão; Julimar; Ronaldo Strada; Fernando Sobral; Gerson Gusmão; Denner Fernando Melz; Sabino; Caio Dantas; Rodrigo Santana; Fernando Lopes Pereira; Byanca Brasil; Marcelo Rangel; Vic Albuquerque; Alan Grafite|Alan Sebastião Alexandre; Cléber; Édson Cariús; Taty Amaro|Tatyane Amaro Santos; Fernandinha; Wendel Silva; Gabriel Taliari; Marquinhos Xavier; Carol Nogueira; Matheus Bahia Santos; Alê; Fátima Dutra; Thiago Alagoano; Luiz Antonio Ribeiro; Camila Gomes; Lucas Gazal; Erick Pulga; Aline Gomes|Aline Gomes Amaro; Lucas Freitas; Lucas Ronier; Luany; Maximiliano Rodrigues Lopes; Yarlen; Guilherme Gomes; Daniel Sales; Kayke Queiroz; Maiara Niehues; Dieguinho; Larson; Pedro Felipe
am_musico
+r Pabllo Vittar; Trio Parada Dura; Nattan|Nattanzinho; Léo Foguete; Henry Freitas; Amelinha; MC Ryan; MC Poze do Rodo|Poze do Rodo|MC Poze; Vulgo FK; Tribo da Periferia; 1Kilo; Ana Vilela; Ritchie; Rodox; Chico Science e Nação Zumbi|Nação Zumbi|Chico Science
+e Menos é Mais|Grupo Menos é Mais; Felipe e Rodrigo; Danilo e Davi; Panda; Thiago Carvalho; Natanzinho Lima; Nadson o Ferinha|Nadson; Pablo do Arrocha|Pablo; Silvanno Salles; Odair José; Banda Calypso|Calypso; Companhia do Calypso; Dejavu; Manu Bahtidão; Xuxa; Eliana; Balão Mágico|Turma do Balão Mágico; Trem da Alegria; Palavra Cantada; Mundo Bita; Galinha Pintadinha; Patati Patatá; Padre Zezinho; Leandro Borges; fhop; Casa Worship; Julliany Souza; Theo Rubia; Sarah Beatriz; Maria Marçal; Tuyo; Rachel Reis; Larissa Luz; Letrux; Johnny Hooker; Mc Tha; Urias; Mateus Carrilho; Banda Uó; Kaya Conky; Aretuza Lovi; Lia Clark; TXT|Tomorrow X Together; Huntrix; Hebe Camargo|Hebe Maria Camargo|Hebe Camargo Ravagnani; Marjorie Estiano|Majorie Estiano; Heitor Villa-Lobos|Vila-Lobos|Villa Lobos; Maiara Walsh|Maiara Kyilor Walsh; Carlos Gomes|Antônio Carlos Gomes; Rafael Vitti|Rafael Alencar Vitti; Letícia Sabatella; Eugene Hütz; Cláudia Ohana; Larissa Manoela; Miguel Gustavo; Adriana Lessa|Adriana Victor Lessa; Alberto Nepomuceno; Cleo Pires; Zequinha de Abreu; Alexandre Levy; Camargo Guarnieri|Mozart Camargo; Claudio Santoro; Angélica; Badi Assad; Lua Blanco|Lua Maria Blanco; Eleazar de Carvalho; Guiomar Novaes|Guiomar novais; Francisco Mignone|Francisco Paulo Mignone; Thiago Fragoso; Tiririca; Lovefoxxx; Radamés Gnattali; Hans-Joachim Koellreutter|Koellreutter|H. J. Koellreutter; Cláudio Manuel da Costa; João Carlos Martins; Rita Cadillac; Francisco Braga|António francisco braga; Arthur Moreira Lima|Artur Moreira Lima; Francisco Manuel da Silva; Mel Fronckowiak|Melanie Fronckowiak|Melanie Nunes Fronckowiak; Carla Perez; Zezé Motta|Zezé Mota; Marlui Miranda|Marlui Nóbrega Miranda; Adelaide Chiozzo; Sophia Abrahão|Sophia Sampaio Abrahão; Isabela Souza; Antonio Pinto|Antonio Alves Pinto; Alfredo d'Escragnolle Taunay|Visconde de Taunay
+m Clarice Falcão; Barbara Fialho; Magda Tagliaferro|Tagliaferro|Madalena Tagliaferro; Felicja Blumental; Leopoldo Miguez|Leopoldo migues|Leopoldo augusto miguez; Gabriel Leone; Bonde da Stronda|Stronda|Léo Stronda; Dado Dolabella; Neusa Borges; Gilda Abreu|Gilda de abreu; Sandra Sá; Oscar Lorenzo Fernández; Jocy de Oliveira; Jorge Antunes; Paulo Vanzolini|Paulo Emilio Vanzolini; Alex Atala; Jacob do Bandolim|Jacó do Bandolim|Jacob Bittencourt; Denis Mandarino|Denis Garcia Mandarino; Arnaldo Baptista|Arnaldo dias baptista; Cristina Ortiz; Carrapicho; Quarteto em Cy; Tribalistas; Isabel Fillardis|Isabel Filardis; Douglas Silva; Sérgio Ricardo; Simone Saback|Simone Barreto Saback; Juliette; Elisa Lucinda; Aline Wirley; Dulce Nunes; Matheus Rocha; Bruno Gadiol|Bruno Gadiol Antoniassi; Arthur Napoleão|Artur Napoleão; Altamiro Carrilho|Altamiro Aquino Carrilho; Arnaldo Cohen; Raphael Rabello|Rafael Rabello|Rafael Baptista Rabello; Marlos Nobre; Nelson Motta; Almeida Prado; Osvaldo Lacerda; Carmen Costa|Carmem Costa; Holocausto; Orquestra Sinfônica Brasileira; Almah; Tuatha de Danann|Thuata de danann; Semblant; Bonde do Rolê; Juliana Silveira; Marisa Orth|Marisa Domingos Orth; Mariana Rios|Mariana Rios Botelho; Raul Gil; Elizangela; Chay Suede; Cris Vianna; Lauro Corona|Lauro Del Corona; Giovanna Chaves; Dinorá de Carvalho; Edino Krieger; Humberto Teixeira|Humberto Cavalcanti Teixeira; Jaques Morelenbaum|Jacques morelenbaum; Cacilda Borges Barbosa; Elias Álvares Lobo; Bernardo Segall|Bernado Segall; Dom La Nena; Antonio Cicero; Powered Djs; Elvira Pagã|Elvira olivieri cozzolino; Pedro Bromfman; Chakal; Rebeldes; Adriano Cintra; Mário Lago; André Abujamra|André Cibelli Abujamra; Jaime Caetano Braun|Jayme caetano braun; Ary Toledo; Thiago Martins; Paulo Leão; Arthur Aguiar; Thalma de Freitas; Bela Fernandes; Rafael Bittencourt; Silvio Barbato; Jacques Klein; Henrique de Curitiba|Zbigniew Henrique Morozowicz; Eloy Fritsch|Eloy Fernando Fritsch; Marcos Coelho Neto; Guinga; Ronaldo Miranda; André da Silva Gomes; Lobo de Mesquita; Carlos Imperial|Carlos Eduardo Imperial; Tia Ciata; Thammy Miranda|Thammy Gretchen; Irio De Paula; Hamilton de Holanda; Carlos José; Fernando Brant|Fernando Rocha Brant; Paulo César Pinheiro; Azymuth; Dr. Sin; Violator; Letícia Persiles; Lucinha Lins; João MacDowell; Dalto|Dalto Roberto Medeiros; Pedro Bruno|Pedro Paulo Bruno; Sandra Pêra; Lourdinha Bittencourt; Marcello Melo Jr.; Marly Marley; Vange Leonel; Dino 7 Cordas|Dino Sete Cordas; Eunice Katunda|Eunice Catunda; Joaquim Antônio da Silva Callado|Callado|Joaquim Callado; José de Lima Siqueira; Kilza Setti; Antônio Maria|Antônio de Maria; Ernst Mahle; DJ Marky|Marky|DJ Marky Mark; Domingos Caldas Barbosa|Domingos Caldas Barboza; José Carlos Amaral Vieira|Amaral Vieira; Ivan Vilela|Ivan Vilela Pinto; Dom Salvador; Andersen Viana; Celeste Jaguaribe de Matos Faria; Yara Bernette|Bernette Epstein; Gero Camilo; Lina Pires de Campos; Marcelo Adnet|Marcelo França Adnet; Marcelo Barbosa; Champignon; Duca Leindecker|Eduardo Tavares Leindecker; Lamartine Babo; Antônio Carlos e Jocáfi; Zimbo Trio|Trio Zimbo; Os Tincoãs|Tincoãs; Apocalypse; Shadowside; Banda Black Rio|Black Rio; Pedro Mariano|Pedro Camargo Mariano; Jay Vaquer; Adair Cardoso; Anilza Leoni; Leo Rodriguez; Regina "Queen" Saraiva; Luiz Marenco|Marenco; Babi Xavier|Anna bárbara xavier; Cláudya; Diana; Branco Mello; Gracinha Leporace; Daniel Peixoto; Pinduca; Danni Carlos|Danny carlos; Rafael Moreira; Daminhão Experiença|Damião experiença; Eduardo Conde; Edyr de Castro|Edyr duque|Edyr Duqui; Sérgio Britto; Celso Fonseca; Thaeme|Thaeme Marioto; J. Neto|Jota Neto; Zezé Gonzaga; Deolane Bezerra; Vanessa Lopes|Vanessa Lopes Ramalho; Tatiana Nascimento; Feliciano Amaral|Pastor Feliciano Amaral; Evandro Mesquita; Fontana|Gabriel Fontana|Gabriel Fontana Teixeira; David Quinlan|David M Quinlan|David Martin Quinlan; Di Melo; Edgard Scandurra|Edgar Scandurra; Isaurinha Garcia|Isaura garcia; Israel Salazar; Castro Barbosa; Jorge Du Peixe; José Miguel Wisnik|Miguel Wisnik|Zé Miguel Wisnik; Marina Ribatski|Marina vello|Marina Gasolina; Skowa; Serguei; Teca Calazans; Vicente Celestino; Léo Kret; Rick|Rick Sollo|Rick cantor; Patrícia Bastos; Whindersson Nunes|Whindersson Nunes Batista; Maraisa|Maraísa Pereira; Ana Frango Elétrico; Zé Carioca; Ronaldo Folegatti; José Carlos Cocarelli; Walter Smetak; Garoto; Eliane Rodrigues; Marcos Suzano; Brasílio Itiberê da Cunha; Luís Álvares Pinto|Luís Alves Pinto|Luiz Alves Pinto; Dado Villa-Lobos|Eduardo Villa-Lobos|Eduardo Dutra Villa-Lobos; Paulo Bellinati; Celso Murilo; Esther Scliar; Damião Barbosa de Araújo; Vander Lee; Anacleto de Medeiros; Benki Piyãko|Benki Piãnko|Benki Ashaninka; DJ Patife|Patife; Dum-Dum; Drew Correa; Jupi77er; Hugo Mariutti|Hugo Mariutti Pereira; Xis; Joanídia Sodré; Barrozo Neto; Luciano Gallet; Lycia de Biase Bidart|Lycia Bidart; Manfredo Fest|Manfredo Irmin Fest; Myrna Herzog; Robertinho Silva; Ricardo Tacuchian; Renato Rocha; Syang; Tony Bellotto|Tony Belloto|Toni Bellotto; Waldemar Henrique|Valdemar henrique; Wilson Fonseca; Tico Santa Cruz; Toninho do Diabo; Victor Assis Brasil; Wagner Tiso|Wagner Tiso Veiga; André Moraes; Pepita; Carlo Pianta|Carlo Machado Pianta; Marçalzinho; Daniel Jobim; Bira; Preta Rara; Hugo Leal; Jimmy London|Bruno Munk London; Nei Van Soria; Sarah Sheeva; Ave Sangria; A Banda Mais Bonita da Cidade; Bacamarte; Stress; Trio Mocotó; Kaleidoscópio; Os Cariocas; Arandu Arakuaa; Carlos Galhardo; Jair Oliveira|Jairzinho Oliveira; José Messias; Adriane Garcia; Delia Fischer; André Filho; Lu Alone; Antônio Nóbrega|Antonio Carlos Nóbrega; Luísa Maita; Olívia Hime; Lorena Simpson; Mauro Diniz; Cláudio Venturini|Luís Cláudio Venturini; Júlia Gomes; Dulce Quental; Ed Wilson; Cadão Volpato; Flávio Guimarães; Fátima Guedes; Deize Tigrona; Ronnie Cord; Serginho Herval; Fabio Góes; Aline de Lima; Vânia Bastos; Nuno Mindelis; Sérgio Mallandro|Mallandro; Vitor Ramil; Carol Saboya; Vinícius Cantuária|Carlos Vinicius Cantuária; Lindomar Castilho; Bivolt; José Roberto Bertrami|Bertrami; Paulinha Abelha; MC Tuto; Parrerito; Zé Renato; Darwin Del Fabro; Dave Maclean; Edy Star; Evinha; Catto|Catto Alves; Agnes Nunes; Dinho|Dinho Alves; Sophia Barclay; Jackeline Petkovic|Jacky Petkovic; Bibi Babydoll; Lady Zu; Kiara Sasso; Liah Soares; Neusinha Brizola; Simony|Simony Benelli Galasso; Sérgio Hondjakoff|Serginho Hondjakoff; Zezé Di Camargo; Luiz, o Visitante; Cassiano; Olga Praguer Coelho; Cecilia Miranda de Carvalho; Eliza Clívia; Juçara Marçal|Juçara Marçal Nunes; Marine Friesen; Juliano Son; Ava Rocha; Rico Dalasam; André Marinho; Marcelly Morena; Simaria|Simaria Mendes Rocha; Candy Mel; Gabz; Ana Mazzotti|Ana Maria Mazzotti; Carol Biazin; Djuena Tikuna; Duduka da Fonseca; Walter Burle Marx; João Pernambuco|João Teixeira Guimarães; Fany Solter; João Gomes de Araújo; João de Sousa Lima|Sousa Lima; Mestre Acordeon; Carlos Zéfiro; Cristina Braga; Bastos Tigre|Manuel Bastos Tigre; Xandão; Claudio Slon; André Mehmari|André Ricardo Mehmari; Gil de Roca Sales; Nico Assumpção; Ernani Aguiar|Ernâni Henrique Chaves; Guilherme Franco; Mestre Suassuna; Vanessa Silva|Vanessa Marques; Flausino Vale; Fábio Caramuru|Fábio Luiz Caramuru; Igor Lintz Maués; Sérgio de Vasconcellos Corrêa; Heraldo do Monte; Carlos Toshiki; José Maria Xavier; Haroldo Barbosa; Lula Galvão; Marcelo Fromer|Fromer; Marcelo Bonfá|Marcelo Augusto Bonfá; Paulo Jobim|Paulo Hermanny Jobim; Claudio Celso; Paulo Costa Lima; Robertinho de Recife|Robertinho do Recife; Joel Nascimento|Joel do Nascimento; Renzo Massarani; Fabio Golfetti; Roney Giah|Roney Giacometti; Rogério Duprat; Rodrigo Netto; Diego Figueiredo|Diego Ribeiro Figueiredo; Juliana Steinbach; Tato Taborda|Pretextato Taborda Junior; Túlio Mourão|Túlio Mourão Pontes; Tom Capone; Raul do Valle; David Feldman; Yoñlu; MC Soffia; Canhoto; Miranda|Carlos Eduardo Miranda; Helio Matheus; Clau; Cátia de França; Hertz Dias; Déo Rian; Edgar Duvivier; Helza Camêu; Fernando Noronha|Fernando Nickhorn Noronha; Felipe Machado; Fábio Zanon; Vitão; Guto Graça Mello|Guto Graça Melo; Conde Só Brega; Grag Queen; Liminha; Luís Carlos Vinhas|Luiz Carlos Vinhas; Maria Alcina|Maria Alcina Leite; Martin Mendonça; Nilson Lombardi; Paulinho Braga; Rick Bonadio|Ricardo Bonadio; Tamba Trio; Hangar; Gangrena Gasosa; O Teatro Mágico|Teatro mágico; Farofa Carioca; The Twelves; Mindflow; Rádio Táxi; Pentágono; Kleiton & Kledir|Kleyton e Kledir; Golden Boys; MPB4; Kasino; Renato e Seus Blue Caps|Blue Caps; SNJ; The Jet Blacks; Cabruêra; Zumbi do Mato; Rei da Cacimbinha; Adriènne Ferreira|Adriènne Dupré Ferreira; Wander Wildner|Wanderley Luiz Wildner; Noite Ilustrada; Chris Durán; Bob Tostes; Jorginho do Império; Simone Moreno; Michael Biggs; Carla Visi|Carla viszi; Nilze Carvalho; Gaúcho da Fronteira; Ricky Vallen; Xororó; Orlando Morais; Nazaré Pereira; João Parahyba; Ivon Curi|Ivon cury; Vânia Abreu; Tays Reis; Gabriella Di Grecco; Almirante; Jup do Bairro; Altemar Dutra|Altemar dultra; Roberto Silva; Batista Júnior|Batista Jr.; Aparecida|Maria Aparecida Martins; Célia|Célia Regina Cruz; Neném; Pepê; Michelle Melo; Carlos Gonzaga; MC Niack; Preta Ferreira|Janice Ferreira Silva; Flay; Andressa Soares|Andressa Soares Azevedo; Clara Lima; Oxa; Mestre Damasceno; Danny Bond; Dellima; Bea Duarte|Beatriz Duarte; Getúlio Côrtes; Frei Gilson; Dinho Ouro Preto; Demétrius; Diana Pequeno; Dilu Melo; Dona Militana; Dunga; Guilherme Leicam; Gisele De Santi; Bianca Costa; Jamily|Jamily Oliveira Sampaio; Cláudia Wonder; Cyro Monteiro; Jadir Ambrósio; Rodrigo Rossi|Rod Rossi; MC GW; Jean Carlo; Jorge Goulart|Jorge Neves Bastos; Leidy Murilho; Julie Joy; João Suplicy; Leoni; Lílian; Mara Abrantes; Mara Maravilha; Miriam Batucada|Miriam Angela Lavecchia; Milton Guedes; Nalva Aguiar; Nahim; Nelson Triunfo; Ralf; Rita Benneditto|Rita ribeiro; Ronaldo Bastos; Siba; Sueli Costa|Sueli Correa Costa; Sílvio Brito; Tania Malheiros; Wanderley Cardoso|Wanderley Conti Cardoso; Xangai; Anescarzinho do Salgueiro; João Petra de Barros; Beto Lee; Aline Calixto; Bianca Jhordão; DH Silveira|Diego Cunha Silveira; Malvina Pereira; Duda Brack|Eduarda Brack; MC Pikachu; Guilherme de Sá; Jenni Mosello|Jennifer Mosello; Gabriella Saraivah; DJ PV; Raphael Rossatto|Raphael Marques Rossatto; João Isidório; Tia Cida dos Terreiros|Tia Cida; Fernando Zor; Sorocaba; Escarião; Renata Frisson; Duda Matte; Ricardo Castro; Irineu de Almeida; Harry Crowl; Quincas Laranjeiras; Paixão Côrtes; Hekel Tavares|Heckel tavares; João Itiberê da Cunha; Amy Elsie Horrocks; Edmundo Villani-Côrtes; Severino Araújo; Oscar Borgerth; K-Ximbinho; Almir Chediak|Almir Santana Chediak; Sátiro Bilhar|Satyro Bilhar; Adelaide Pereira da Silva; Corciolli; Claudio Botelho; Cláudio Camunguelo; Bernardo Bessler; Djalma Corrêa; Tia Doca da Portela|Tia Doca; Edu da Gaita; Vilamar Damasceno; Gordurinha; Vitor Araújo; Hélio Delmiro; Abel Silva; Artur Cimirro; Nando Carneiro|Fernando Ribeiro Carneiro; XRS Land; Rogério Duarte|Rogério Duarte Guimarães; Gustavo Assis-Brasil; Jayme Ovalle|Jaime Ovalle; Abdon Milanez|Abdon Felinto Milanez; Luiz Americano|Luís americano; Bruno Graveto; Antônio Nássara|Nássara; Helena Meirelles|Helena Meireles; Pinguim; Dora Morelenbaum; Antonio Adolfo; Aloysio de Alencar Pinto; Peterpan; Ju Moraes; Arthur Nestrovski|Arthur Rosenblat Nestrovski; Alcebíades Barcelos|Alcebíades Maia Barcelos; Luiz Avellar; Marcos Balter; Marino Pinto; Renato Pelado|Renato Peres Barrio; Cláudio Petraglia; Álvaro Siviero; Tião Neto|Sebastiã Neto; Kennedy Moretti; Luis Mariutti; Mady Benoliel Benzecry; Luís Barbosa|Luiz Barbosa; Constança Scofield; Neguinho do Samba; Nonato Luiz|Nonato Luís; Rogério Caetano; Luigi Chiaffarelli; Jorginho do Pandeiro; Abelardo Sousa; Mulú; DJ Zegon; Denis Brean; Itiberê Zwarg; Theo de Barros; Benedito Lacerda|Benedicto Lacerda; Ugo Marotta; Tony Babalu; Dani Nolden; Adalcinda Camarão; Eduardo das Neves; Germano Benencase; Antônio dos Santos Cunha; Fernanda Lira; Filipe Duarte|Filipe Duarte Machado; Pélico|Robson Pélico; Chris Leão; Adolfo Antônio Nascimento; Oscar Tintel; Carlos Cachaça; Carlos de Mesquita; DJ Cia; Flo Menezes; Jean Goldenbaum; Alda Oliveira; Dona Neuma; Kiko Dinucci; Gina de Araújo; Caro Ferrer|Carolina Ferrer; Francisco Gomes da Rocha; José Cândido da Gama Malcher; Gabriel Migliori; Mariá Portugal; Chico Chico; Leonardo Marques|Leo Marques; Henrique Luís Levy|Luiz Levy; Iara Rennó; Fábio Lima; Lucas Penteado|Lucas Koka Penteado; Julia Mestre|Julia Mestre Teixeira; Josué de Barros; Bemti; Andréa Huguenin Botelho; José de Araújo Viana|Araújo Viana; Ana Schurmann; José Francisco Leal|João Francisco Leal; Caio Coppolla; Lucas Estevan Soares; João Chagas Leite; João do Vale; João de Deus de Castro Lobo; Lanny Gordin|Alexander Gordin; Larissa Tassi; Livio Tragtenberg; Luiz Cláudio Ramos; Manduka; Marcos Roberto; Marcus Viana; Mestre Vieira; Nico Nicolaiewsky|Nelson Nicolaiewsky; Pedro Sorongo|Pedro Santos; Roberta Campos; Savino De Benedictis; Synval Silva|Sinval Silva; Yahoo; Realidade Cruel; Forro in the Dark; Agrotóxico; Rebanhão|Grupo Rebanhão; Antidemon; Symbols|Symbols of time; Blind Pigs; Loustal; Banda Municipal de Porto Alegre; Vênus; Funk'n'Lata; Iahweh; Bixo da Seda; Cordel do Fogo Encantado; Deny & Dino|Deny e dino; Black Drawing Chalks; Os Incríveis; Tierramystica; Fat Family; Udora; MegaDriver; Pedro Luís e a Parede; Pepê & Neném|Pepê e neném; The Fevers|Fevers; Quarteto Novo; Família Lima|Allen Campos Lima; Executer; Egotrip; Uakti; Sagrado Coração da Terra; Sextrash; TNT; Tutti Frutti; U-Time; Agentss; As Mercenárias; Girls; Banda do Mar; Azul 29; Tchakabum; El Efecto; Anima|Grupo Anima; As Baías; U.D.R.; Vingadora; Metá Metá; Armored Dawn; Os Caramelows; Dismal Foresight; Holder Death Metal
+l Walter Bandeira; C4bal; Leny Eversong; Dora Lopes|Dora Freitas Lopes; Claudinho; Iran Costa; Mayra|Mayra Arduini; Chitãozinho; Giane; Sérgio Santos; Perlla|MC Perlla; Fernando Girão; Marina Machado; Paulo Sérgio; Janaína Lima; Magro|Magro Waghabi; Davi Sabbag; Marina Mathey; Aline Muniz; Almira Castilho; Louro Santos; Adauto Santos; Chico da Silva; Benjamin de Oliveira|Benjamin Chaves; Bia Mendes; Bob Nelson|Nelson Roberto Perez; Badauí; Mila; Katú Mirim; Marco Mattoli|Marco Fabio Mattoli; Vavá; Telmo de Lima Freitas; Flavia K; Bruno Miguel; Suéllen Rosim|Suéllen Silva Rosim; FNX; Philippe Seabra; Clarah Passos|Clara Ferreira Passos; Andréia de Olicar; Julia Lage; J. Eskine|Jonathan Eskine; Almério; Aluisio Machado|Alcides Aluízio Machado; DAY Limns; Azzy; Almir Rouche; Aurinha do Coco; David Assayag; Jadsa|Jadsa Castro; Maurílio Delmont; Tainá Costa; Eliane Silva; Eliezer Setton; Elymar Santos; Fernando Mendes; Thiago Aquino; Ryan Vasquez; Fábio de Melo|Fábio de Mello; Gilbert|Gilbert Stein; Gilliard|Gilliard Cordeiro Marinho; Alberto Cowboy|Cowboy BBB 7; Menina da Bota; Loulu Gilberto; NandaTsunami; Sara Araújo; Gabriel Henrique; Dudu França; Heloisa Rosa; Inaicyra Falcão dos Santos; Casquinha da Portela; Janires|Janires magalhães manso; Claudia Telles; Pedro Henrique; Laura Castro; Jessé|Jessé florentino santos; Bedeu; Jorge Veiga; Grelo|Grelo da Seresta; Alissic; Hareton Salvanini; José Rico|Zé Rico; João Mineiro; Karine Carvalho; Lady Lu; Lana Bittencourt|Lana Bitencourt; Leo Cavalcanti; Leandro; Leonardo Bessa|Leo Bessa; Lia Sophia; Luciano Calazans; Luiz Schiavon|Luis Schiavon; Manno Góes|Emmanuel Góes Boavista; Manezinho Araújo; Mara Lima; Marcelo Augusto|Marcelo Augusto Oliveira; Mary Gonçalves; Marília Batista; Marília Medalha; Mateus Aleluia|Mateus Aleluia Lima; Milionário; Noriel Vilela|Noriel vilella; Núbia Lafayete|Núbia Lafayette; Ovelha; Pedro Leonardo; Paulo Massadas; Raul Sampaio|Raul Sampaio Cocco; Priscilla Freire; Rita de Cássia Oliveira; Roberto Luna; Ricardo Graça Mello; Roberto Müller; Renata Rosa; Renner; Rosemary|Rosemary Belkiss; Ruy Alexandre Faria; Sandra Duailibe; Selma do Coco; Sílvio César|Sílvio Rodrigues Silva; Tetê Espíndola|Tetê Spindola; Sérgio Murilo; Tião Carreiro; Virgínia Lane; Waldirene; Wandi Doratiotto; Zé Béttio; Xangô da Mangueira; Ângelo Máximo; Argemiro da Portela|Argemiro do Patrocínio; Cláudio Fontana; Alex Ribeiro; Bebeto; Anttónia; Canuto; Cacá Machado; Carlos Dafé; Bira Presidente; Chrystian; Érico Brás; Mylla Karvalho; Conrado|Conrado Fernandes Antunes; Alvin L; Adhemar de Campos; Alan Frank; Baiano; Bibi Vogel; Francisco Raposo Pereira Lima; Pedrinho Rodrigues; Janaynna Targino; Cláudio Alvim Barbosa; Sylvinho Blau-Blau; Zezo|Zezo dos Teclados; Chico Feitosa; Luiz Carlos Sá; Rosina Pagã; Millane Hora; Célia Porto; Thiago Bertoldo; Marilu; Márcia Castro; Genésio Arruda; Nestor Amaral; Jeniffer Nascimento; Steve MacLean; Giselli Cristina; Mosquito; Raffael Machado|Rafael Machado Neves; Thomas Roth|Thomas Marco Roth; Yani de Simone; Thiago Brito; China; Elizabeth Moisés; Wagner Barreto; Tuia Lencioni; Rafa Gomes|Rafaela Gomes; Ras Bernardo|Francisco Bernardo Rangel; Luana Camarah; Sandra Belê; Edigar Mão Branca; Russo Passapusso; Jorge|Jorge Alves Barcelos; Mateus Liduário; Bruno; Eliane de Grammont; D'Black; Filipe Bragança|Filipe Bragança Fonseca; Tony Medeiros; Normando Santos; Mariangêla Zan; Ana Cacimba; Ravel Andrade; Stella Maria Rodrigues; Delino Marçal; Thais Carla; Leo Barreto|Leonardo Barreto Feitosa; Gabi Melim|Gabriela Melim; Giulia Nassa; Gabriel Sater; Carlos Malta; Henrique Cazes|Henrique Leal Cazes; Toninho Ferragutti; Luciana Rabello; Zélia Fonseca; Patápio Silva|Pattápio Silva; Washington Barella; Geraldo Flach; Alexandre Schaffman|Schaffman; Marco Antônio Araújo; Raul de Barros; Jamary Oliveira; José Cavaquinho; Brasílio Itiberê da Cunha Luz; Luperce Miranda; Abel Ferreira; Pedro Amorim|Pedro Caminha Amorim; Maria Lívia São Marcos; Emanuel Dimas de Melo Pimenta; Mú Carvalho; Waldir 59; Antonia Rocha de Castro; Viúva Guerreiro; Zizi Palha Amorim; Rodolfo Stroeter; Afro-X; Agnelo França; Nelson Angelo; Wantuir|Wantuir Oliveira; Caçulinha; Carlinhos Patriolino; Gio Bianco|Giovanna Bianco; Julia de Toledo Aguiar; Fábio Laguna; Antônio da Costa Nascimento; Evandro Bocão; Mari Krüger|Mariana Krüger Bueno; Bruno Ribas; DJ Dolores; Eron Falbo; Joaquim Roberto Braga; Laura Schadeck; Romero Ferro; Waltel Branco; Alfredo Gama; Bruno Caliman; Luís Otávio Santos; Zuzuca do Salgueiro; Ito Melodia; Jorge Pescara; Irmã Kelly Patrícia; João Tostes; Cynara; Ximbinha; Aniceto do Império; André Lamounier; Antônio Almeida; Ana Laura Lopes; Almir Bezerra|Almir Ferreira Bezerra; Baiaco; João de Aquino; Zé Paulo Sierra|Zé Paulo; Zé Katimba; Ednaldo Pereira; Caninha; Carlinhos Antunes; Alex Malheiros; Bárbara Eugênia; MC Koringa; Marinho Boffa; Chiquinho do Acordeom; Bianca Gismonti; Adelino Moreira; Bino Farias; Big Boy; Alessandro Penezzi; Luiz Ramalho; Ivo Mozart; Jorge Portugal; José Orlando Alves; Serginho Procópio; Áurea Martins; Paulo André Barata; Tibério Gaspar; Constantina Araújo; Aroldo Melodia|Aroldo Forde; Armando Albuquerque; Tinga; Cristovão Bastos; Agostino Cantù; Raimundo Sodré; Francisco Valle; Verdi de Carvalho; João Palma; Célio Barros; José Pereira Rebouças; Aurélio Cavalcanti; Attílio Bernardini; Baitaca; Getúlio Marinho; Henrique Annes; Henrique de Almeida; Nicolino Milano; Edgard Poças; Claudia Castelo Branco; Georgina Erisman|Georgina Erismann; Lucas Vasconcellos; Mário Gennari Filho; Zoltan Paulinyi; Tito Falaschi|Rodrigo Falaschi; Vânia Dantas Leite; Aluízio José Viegas; Del Feliz; Antonio Rogelio Robledo; Gustavo Soares|Gustavo Filadelfo Soares; Aleh Ferreira|Alexandre Ferreira; Seu Ribeiro; Antonio Carrasqueira|Toninho Carrasqueira; André Fischer; Sansão Campos Pereira; Sidney Miller; Antônio Carlos dos Reis Rayol|Antônio Rayol; Antúlio Madureira; Mário Mascarenhas; Bonfiglio de Oliveira|Bomfiglio de Oliveira; Bento Hinoto|Alberto Hinoto; Bento Mossurunga|Bento Moçurunga; Laureano|Ochelcis Aguiar Laureano; Augusto Stresser; Azevedo Lemos; Bruno Kiefer; Carlos Guinle; Helena Ohashi; Sergio Roberto de Oliveira; Daniel Ganjaman|Daniel Sanches Takara; Dimitri Cervo; Dadi Carvalho; DJ Nyack; Duca Tambasco|Eduardo Tambasco; De Leve; Durval Ferreira; Dina Di; Edmundo Russomanno; Edmundo Souto|Edmundo Rosa Souto; Edu K; Eduardo Souto; Junno Andrade; Moa do Katendê; Lindú; Fausto Nilo; Fernandinho Beat Box; Zeca Mendes|Zek Mendes; Dandara Ventapane; Freddy Vianna|Frederico Santos Vianna; Luiz Guilherme Pozzi; Frederico Nascimento; Fê Lemos|Felipe Lemos; José de Sousa Aragão; Edgar|Novíssimo Edgar; Leno; Maria Beraldo; Marcioz; Gee Rocha|Leandro Rocha; Ana Caetano; Gilsinho; Glauco Velásquez; Douglas Din; Coyote Beatz; Amanda Magalhães; Guttemberg Guarabyra|Guarabyra; Gustavo Clarão; Olivier Toni|George Olivier Toni; Hermes Aquino; Anderson Cunha; Sant’Anna Gomes; Guilherme de Mello|Guilherme de Melo; Henrique Brito; Janduhy Finizola; Cristina Azuma; Igor Vianna; Ivo Meirelles; Gérson Conrad|Gérson Conradi; Hamilton Vaz Pereira; DJ Ivis; Ernestina Índia do Brazil; Zac; Joana Batista Ramos|Joanna Batista Ramos; Joe Gomes|Silvano "Joe" Gomes; Jean Carllos; Jerônimo Jardim; Nilo Sérgio; Joaquim José Mendanha|Joaquim Mendanha; Joaquim Manoel da Câmara; MC Danny; Madre Júlia Cordeiro; Álvaro Sousa; Jonathan Ferr; José Nunes de Souza|Maestro Nunes; Lucas Donato; Sonhos tomam conta; Júlia Rocha; José Maria de Abreu|José Maria Abreu; Isaura Freitas; Mestre Curica; Pancadinha; João Pacífico; João Bá|João Batista Oliveira; Jamil Maluf; Berenice Menegale; Luiz de Godoy; Júlio Reny; Júlio Rasec|Júlio César Barbosa; Lan Lan; Leopoldo Fróes|Leopoldo Fróis; Leandro Lehart; Lucas Lima|Lucas Scholles Lima; Luciano Zanatta; Luciano Manga|Luciano Azevedo Kuhn; Lino Krizz|Lino Crizz; Luiz Carlos; Lufeh; Letieres Leite; Léa Mendonça; Luizão Maia; Luiz Tatit; Mano Lima; Marcelo Tupinambá; Marcello Pompeu|Marcello Maciel Pompeu; Marco Antônio Guimarães; Marco Túlio|Marco Túlio Lara; Max de Castro; Mestre Marçal|Nilton Delfino Marçal; Max B.O.; Mister Jam; Mestre Vitalino|Vitalino; Myllena; Nestor de Hollanda Cavalcanti; Newton Teixeira|Newton Carlos Teixeira; Nando; Nega Gizza; Nelson da Rabeca|Nelson dos Santos; Nílton Bastos; Nivaldo Ornelas|Nivaldo Lima Ornelas; Nêgo; Nelson Ayres; Paulinho Mocidade; Paulinho Boca de Cantor; Pixulé; Pinto do Acordeon; Preto Jóia; Paulo Sérgio Valle; Pereira da Viola; Renato Barros; Ricardo Feghali; Rildo Hora; Ricardo Di Roberto|Ricardo japinha; Rixxah; Rubens Ricciardi|Rubens Russomanno Ricciardi; Roque Ferreira|Roque Augusto Ferreira; Roberto de Carvalho; Rodrigo Rodrigues; Serginho do Porto; Silas de Oliveira; Samuel Reoli; Speedfreaks|Rapper SpeedfreakS; Sotero Cosme; Dazaranha; DeFalla; A Família; Utopia; Apanhador Só; Aliados|Aliados 13; Arraial do Pavulagem; Anjos de Resgate; Mombojó; Dominatrix|Banda Dominatrix; Drowned; Katsbarnea; Lipstick; LS Jack; Madame Saatan; As Meninas; Funk Como Le Gusta; Garage Fuzz; Garotos da Rua|Garotos de Rua; Grupo Rumo; Tarancón|Grupo Tarancon; Banda de Pífanos de Caruaru; Cangaia de Jegue; Comadre Fulozinha; Cabine C; Cidadão Quem; Carbona; Camerata Florianópolis; Caravellus; Os Abelhudos; Os Brazões; Rafa & Pipo Marques; Os Mulheres Negras; A Bolha; Obina Shok|Obina Shock; Reação em Cadeia; Sect; Oito Batutas; Pata de Elefante; Sambalanço Trio; Os Infernais; Quinteto Villa-Lobos; Empreguetes; Karnak; Revolucionnários; Quinteto Armorial; Quinteto em Branco e Preto; Repolho; Manimal; Cassis; Taranatiriça; Tequila Baby; The Mist; Terra Celta; Vida Reluz; Voz da Verdade; You Can Dance; Banda Metalurgia; Choro das 3; Heróis da Resistência; Letuce; Motorocker; Sem Compromisso; Raça Pura; Jamz; Erodelia; Ceremonya; Mr. Jam; Família IML; Armahda; Faces do Subúrbio; Banda do Candinho; OutroEu; Atomic Winter; Matanza Inc; Pin Ups; Hot e Oreia; Mulamba; Strobo; Mawaca; Arautos do Rei; Ganhadeiras de Itapuã; Papangu; Vera Fischer Era Clubber; Irmãs de Pau; E A Terra Nunca Me Pareceu Tão Distante; Gorduratrans; Cavalo e Panda; Nevilton; Academia da Berlinda; Luiza & Maurílio; Terraplana; Banda Cabaçal dos Irmãos Aniceto; Luigi Masi; Fernanda Lara|Fernanda Arcevenco Lara; Luiz Fabiano; Natinho da Ginga; Kaê Guajajara; Aline Mendonça Luz; Adriana Farias; Airo Barcelos|Airo Garcia Barcelos; Alcymar Monteiro|Alcimar Monteiro; Altemar Dutra Júnior|Altemar Dutra Jr.; Firmino de Itapoan|Firmino de Itapuã; Nira Guerreira; Gabily; Zeca Bahia; Aldo Bueno; Beth Guzzo|Bete Guzzo; Marquinhos Maraial; Creone; Edu Luppa; Barros de Alencar; Arnaud Rodrigues; Araken Peixoto; Arianne; Paulo Mendes; Ebony; João Amorim|João Amorim Sobrinho; Gabeu; Adriana; Adelmário Coelho; Vanessa Moreno; Tika; Maria Luiza Jobim; Liv Moraes; Thiago Pethit; Carlos Careqa|Careqa; Caco Velho; Carlos Navas; Carlinhos Vergueiro; Nara Costa; Sander Mecca|Sander Meca; Ventura Profana; Tonho Dionorina|Dionorina; Chocolate da Bahia; Cícero Nogueira; Célia Bueno; Daniel Diau; César Passarinho; Daddy Kall; Dalva Damiana de Freitas; Daniel Bueno; Ramille; Anísio Mello Júnior; Gean Ramos Pankararu|Punâ Pankararu; Carlos Pitta; Zahy Tentehar; DeLuca; André Ricardo; Aniceto da Portela; Analise Severo; Amazan; Rita de Cássia; Chico Brown; Filipe Escandurras|Escandurras; Renata Brás; Pilar|Pilar Gomes Moura; Chrystian Lima; Raied Neto; Ajulliacosta; Flor Gil|Flor Gil Demasi; Zé Cantor; Tom Veloso; Stefhany|Stefhany Sousa Cardoso; Diego Martins|Diego Martins Bahia; Danilo Herbert; Dany Grace; Bruna Guerin; Ernani Cousandier; Elaine Martins; Eliane Camargo; Eleonor Bruno|Eleonor Bruno Xavier; Eliana Macedo; Fauzi Beydoun; Elza Laranjeira; Elienai Menezes; Rejanne Fogo Puro; Anderson Neiff; Grego; Gerson Cardozo|Gerson Cardoso; Gildo de Freitas; Francisco Petrônio; Fábio|Juancito Fábio Stella; José Roberto; Elisinha Coelho; Koba; Filho do Piseiro; Lua Dultra; Giovanna Jesus|Giovanna de Jesus; Dennis Nogueira; Eda Costa|Eda Costa Renzulli; Yudchi; Cristiano Neves; Tia Pê; Mestre Otávio Travassos; Rafael Scan; Giulia Nadruz; Léo Nascimento; Denise Cerqueira; Deo; Dona Edith do Prato|Edith do Prato; Gracia do Salgueiro; Helena Elis; Edson Cadorini; Edil Pacheco; Guito Show; Gláucia Rosane; MD Chefe; Assucena|Assucena Assucena; Clarissa Müller; Zé Neto; Hilton Acioli; Analu Pimenta; Mestre Apolônio|Apolônio Melônio; Cylene; Klaus Hee; Humberto Lavalle; Carreirinho; Carmen Silva; Isabela Sousa; Irene Portela; Regina Macedo; Jane Duboc|Jane Duboc Vaquer; Jane Moraes|Jane Moares; Jairinho Manhães; Cris Braun; Clemilda; Geraldo Cristal; Karola Nunes; Ivo Rodrigues|Ivo Rodrigues Júnior; Cláudio Vera Cruz; Pepe Moreno; Jaquelline|Jaquelline Grohalski; Ana Martins; Josué Barbosa Lira; Jorge Rivotti|Jorge Mendes Rivotti; Mc Maha; Márcia Short; Guapo; Marciano; José Augusto Costa|José Augusto Velho; José Ricardo; Karina Battis; Jussara Silveira; Júlio Barroso; Lana Rhodes; Kim; Keila Boaventura|Keyla boaventura; Katia Bronstein|Katia B; Leandro Vinícius; Leo Fonseca; Leopoldo Rassier; Lethal Kalongi; Liz Lanne; Lourival Açucena; Luisa Francesconi; Luiz de Carvalho; Luiz Américo|Américo Francisco Filho; Luís Bandeira|Luiz Bandeira; Mano Júnior; Mano Elói|Elói Antero Dias; Mano Reco; Marcelo Costa; Marco Aurélio; Marcus Menna; Marcelo Gross; Maria Feliciana; Mariana Belém; Marisa Gata Mansa; Marta Mendonça|Martha Mendonça; Marku Ribas|Marco Antonio Ribas; Mary Terezinha; Marília Dutra|Marília Damásio Dutra; Marília Barbosa|Marília Barbosa Nunes; Megh Stock|Meg Stock; Meire Pavão|Antônia Maria Pavão; Michael Polchowicz; Miss Lene; Moriel Adriano da Costa; Márcia Ferreira; Mário Gil; Nani Azevedo; Nando Cordel; Nathalia Siqueira; Nelson Rufino; Nitro Di; Nonato Buzar|Raimundo Nonato Buzar; Nádia Santolli; Novelli; Ozeias de Paula|Oséias de Paula; Osmar Navarro|Osmar Daumerie; Paulo César Graça e Paz; Pamela; Paulinho Tapajós; Picolino da Portela; Pena Branca; Rafael Bitencourt; Rafael Araújo; Péri; Ricardo Petraglia; Robinson Monteiro; Renato Corrêa; Renata Arruda; Ronaldo Resedá; Rosa Miyake; Rose Nascimento; Sandrinha; Sandro Becker; Simbas; Sérgio Magrão; Toni Platão; Tony Bizarro; Verônica Sacer; Victorino Silva|Vitorino Silva; Verônica Sabino|Verônica Estill Sabino; Vinny; Wado; Vital Farias; Zé Bruno|José Bruno; Zé Carreiro; Zé Caradípia; Yudi Tamashiro; Wilson Miranda; Zé Geraldo|José Geraldo Juste; Ísis Regina; Zéu Britto; Álvaro Carrilho; Bartô Galeno; Abdullah; Alessandra Samadello; Álvaro Tito; Ana Martel; Andrea Fontes; Bebeto Alves; Ariely Bonatti; Carlinhos Carneiro; Carlos André; Capitão Furtado; Beno César; Bia Melo; Bruno Marnet; Clara Moreno; Charles Master; Chico Martins; Emília Monteiro; Gabriel Gava|Gabriel Soares Gava; Karollina; Cybele|Cybele Ribeiro; Aquiles; Ataulpho Alves Júnior; Augusto Calheiros; Aretha Marcos; Asa Branca; Alzirinha Camargo; Alfredo Del-Penho; Alex Cohen; Barrerito; Bolinha; Dorinha Tapajós; Das Quebradas; Dalvan; Cláudia Barroso; Claudionor Germano; Cida Moreira|Cida Moreyra; Paraíso; José Domingos; Josué Teodoro; Lairton e seus Teclados; Lucia Cecília Kubis; Francis Dalva; Luiz Vieira; Roberta Di Angellis; Wilma Bentivegna|Vilma Bentivegna; Waldir Machado; Thiago Godoi; Carlos Cézar; Zaíra de Oliveira; Norma Sueli; Léo Maia; Carlos Moura|Carlinhos Moura; Arthur Nogueira; Carlos Zimbher|Antonio Carlos Zimbher; Clemente Nascimento|Clemente Tadeu Nascimento; Regina Machado; Marcia Novo|Marcia Almeida Novo; Maria Izabel; Munhoz; Morais do Acordeon; Rhaissa Bittar; Jurema Paes|Jurema Mascarenhas Paes; Adriana Lua; Orlando Correia|Orlando José Correia; Catoni; Mário Pinheiro; Bruno Branco; MC Primo|Primo; Waleska; Luis Carlinhos; Zé do Rancho; Ed Carlos; Hélvio Sodré; João Senise; Lorena Nunes; Lourdes Rodrigues; Luã Yvys; Luciano Bahia; Haroldo Eiras; Joana Duah; Luiz Cláudio; Mauricy Moura; Mestre Azulão; Risadinha; Roberto Paiva; Nalanda; Norma Avian; Lino de França; Flávio Mendes; Melissa; Rosana Toledo; Violeta Cavalcanti; Fábio Barros; Negro Cosmo; Nhá Fia; Nhá Zefa; Nonô Basílio; Armando Filho; Bekah Costa; Alceu Pires; Cristiane Carvalho; Jair Pires; Paulo Cezar; Messias Holanda; Tuca Nascimento; Renato Vianna|Renato Viana Ribas; Rosilene Martins; Michelle Giudice; Wolô; Vanessa Jackson|Vanessa Magno Moraes; Nikki|Nikki Valentine; Denner Ferrari|Denner Ferrari Garcia; Gerson Borges|Gerson Borges Martins; Dalva de Andrade; Jossana Glessa; Silvânia Aquino; Lílian Moisés; Elizeu Gomes; Estêvão Queiroga; Sergio Saas; Gilson Campos; Bruna Melo; Edgar Martins; Lidoka; Márcia Fellipe; MC TH; Leandro Scornavacca; Welington Camargo; Geraldo Guimarães; Dorina; Marcelo Nascimento|Marcelo do Nascimento; Talita Ribeiro; Ravel; Léo Ramos; Zabelê|Zabelê Gomes; Liliani Zanirato Moysés; Sandro Coelho|Sandro Alexandre Coelho; Álvaro RosaCosta; Sérgio Sá; Leandro Rodrigues; Marli|Marli Souza Silva; Renan Cardoso; Pastor Lucas; Rodrigo Campos; Tamy|Tamy Duarte Macedo; Artur Roman; Rayssa Peres; Tonho Crocco; Helena Figner; Eduarda Brasil; Adriana Marques; Ruy Brissac; Mongol; Paula Cavalciuk; Pedro Luís; Marco Aurélio Vasconcellos; Michele Andrade; Leo Fressato|Leonardo Fressato Santos; Deise Cipriano; Taïs Reganelli; Téti; Flaviola; Zazá; Luiza Lian; Luna Labelle; Marinósio Trigueiros Filho; Sofia Oliveira; Dani Boy; Enzo Rabelo; Kevi Jonny; Vitória Falcão; Cargê; Zé Airton; Zé da Viola; Tavares da Gaita; Tavito; Tavinho Moura; Teddy Vieira; Avena de Castro; Tiko's Groove; Tião Motorista; Tim Rescala|Luiz Augusto Rescala; Thiago Amud; Thildo Gama; Velha da Portela; Vange Milliet; Ventura Ramirez; Vicente Amar; Azulão; Bandeira Brasil; Antonio Villeroy; Toninho Ciardulo|Antonio Luiz Ciardulo; Tony Hits; Vicente Paiva|Vicente Paiva Ribeiro; Victor Vieira Arantes; Vital Lima; Vagner Cunha|Vagner Bonella Cunha; Vaguinho; Dellani Lima; Adílson Ramos; Bem Gil; Bené Gomes; Bernardo Dantas; Belô Velloso; Benedito Seviero|Benedito Onofre Seviero; Antônio Guerreiro; Alf; André Renato; Antônio Uchôa de Oliveira; Tunai; Túlio Dek; Valzinho; Wilson Paim; Candinho; Cacau de Queiroz; MC Marks; Eduardo Bid|Eduardo Bidlovski; Alemberg Quindins; Armando Araújo; Vera Capilé|Vera Lúcia Capilé; Bruno Moritz; Adal Fonseca; Afrânio Melo; Adalice Araújo; Abigail Moura; Adalto Magalha; Miguel Coelho; Arthur Urach|dj Urach; Leontina Gentil Torres; Felisbelo da Silva; Djalma Sabiá; Nino Piantamar; Toco; Ricardo Bacelar; FBC; Kunumi MC; Walmir Lima; Waldyr Brito; Carlos Randall; Carlos Cruz; Célia Vaz; Chico Adnet; Celso Loureiro Chaves; Abdias dos Oito Baixos; Bororó; A.X.L.; Bruno Castro; Alexandre Carlo; Alex Gill; Antônio Berlini; Antônio Sabino Marques; Angelino de Oliveira; André Vítor Correia; Antonio Carlos Borges-Cunha; Antônio Lisboa; Yuri Nishida; Zabé da Loca; Dé Palmeira; Gilberto Gagliardi; Homero Ferreira; Izzy Gordon; Ivo Lima; Walter Lopes; Walter Queiroz; Walter Schültz Portoalegre; Beto Mi; Boka; Eudes Fraga; Fabio Girão; Fernando Temporão; Emerson Leal; Didi; Welton Nadai; Judith Ribas; Ludovina Villas-Boas; Rasta; Chico Roque|Francisco Figueiredo Roque; Claudio DaMatta; Claudio Cartier|Claudio Brandini Cartier; Juvi Chagas; Neymar Dias|Neimar Dias; Alípio Rebouças; André Christovam|André Luiz Christovam; Ary Piassarollo; Assisão; Anchieta Dali; Antenógenes Silva; Babaú da Mangueira; Felipe Reis|Felipe Reis Violão; DJ Davi DOGDOG|Davi DogDog; Lucina; Ideval Anselmo; Romildo; Príncipe Pretinho; Rodrigo Teaser; Zé Canuto; Zé Ricardo; Macau; Marcelo Bernardes; Orlando Fagnani; Bruno Maia; Ascendino Theodoro Nogueira|A. Teodoro Nogueira; Mestre Talismã; Muri Costa; Canhotinho; Caique Botkay; Caçapa; Bluebell; Bob Joe; Bocato; Alcides Malandro Histórico|Alcides Dias Lopes; Chico Batera; Carlos Mattos; César Augusto; Chico Mello; Waldir Silva; Carlos Fernando; Dudu Maia; Edelson Moura; Cabana; Candinho Trombone; Cadete; César Rossini|César Domingos Rossini; Betinho; MC Alandim; Beatriz Azevedo; Benedito Monteiro; Milton de Oliveira; Mirabeau|Mirabeau Pinheiro; Morgana; Napoleão Tavares; Pedro Sertanejo; Percy Weiss; Pery Souza; Rafael Mallmith; Zé do Cavaquinho; Zé do Norte; Roberto Mendes; Clóvis Pereira; Carvalhinho; Gastão Lamounier; Leo Peracchi; Clésio Ferreira; Dias da Cruz; Fernando Barreto; Heleninha Costa|Helena Costa Grazioli; Luís Henrique Pellanda; MC Pelé; João Mulato; Codó; J. Thomaz; Daniela Spielmann; Nil Bernardes; Elias Muniz|Elias Muniz Sobrinho; Lourenço; Dani Black; Osmar Zan|Osmar Zandomenighi; Silvério Pontes; Aurea Regina; Éder Camúzis; Tadeu Franco; Paulo Marotta; Colombo; Daniel Carlomagno; Daniel Chaudon; Russo do Pandeiro; Rubens Campos; Sá Róris|José Sá Róris; Victor Manga; Breno Blauth; Chico Salles; Zuzu Cavaquinho; Cabeção do Forró; Toinho Alves; Toninho Nascimento; Tom Cleber; Tuzé de Abreu; Marcelo Jiran; Caetano Brasil|Caetano Emanuel Brasil; José Vieira Brandão; Liddy Mignone; Joyce Cândido; Pantico Rocha; Paulo César Feital; Paulinho Rezende|Paulo Rezende; MC Bola; Sarah Benchimol; Arlindo Bettio; Yuri Popoff|Iuri Menezes Popoff; Zé da Velha; Zeca do Trombone; Paulo Márquez; Walter Rosa; Vera Brasil; Cidinho 7 Cordas; Nelson Alves; Lauro Maia Teles; Pedro Mann; Zé Pretinho da Bahia; MC Mayara; Telo Borges; Paulão Sete Cordas; Carlinhos Sete Cordas; Carlos Senna; Carol Fazu; Fred Camacho; Ivan Miyazato; Chiquinho Oliveira; Cecílio Nena; Cid Guerreiro; Rael Toffolo; Paulo Chaves; MC Beth; Sula Mazurega|Sueli Aparecida Mazurega; Tuchinha; Tuca Graça; Remo Usai|Antonio Remo Usai; Rique Pantoja; Reinaldo Barriga; Cid Chaves|Cid Rodrigues Chaves; Cabelo; Carmen Barbosa; Zito Barbosa; Moacir Peixoto|Moacyr Peixoto; Luiz Wanderley; Tavinho Fialho; Vassourinha; Alexandre Gismonti; Sany Pitbull; JPMendonça; Ladston do Nascimento; Celso Bastos; Alexandre Ribeiro; Célio Balona; Alexandre Vieira; Dann Mallio Carneiro; Joaquim Naegele; João da Gente; Léo Vilar; Jayme Thomás Florence|Jayme Tomás Florence; Dudu Caribé; Joãozinho; Walter Santos; César Faria; Déa Trancoso; Dudu Falcão; Gilson Bernini; Dida Nascimento; Castello Branco; Mirianês Zabot; Mônica Leme; Vittor Santos; Xande Figueiredo; Yves Finzetto|Yves Carneiro Finzetto; Sílvio da Silva Júnior; Roberto Gnattali; Rodrigo Sha; Sidney Mattos; Zé Luiz do Império; Ernani Filho|Ernani Amorim Filho; Alvaiade; Djalminha; Djalma Esteves; Edgar Morais; Geraldo Maia; Éfson; Francisco Malfitano; Graça Braga; Hianto de Almeida; Jota Moraes; Klécius Caldas; Lalão; Darcy da Mangueira|Darci da Mangueira; Cláudio Jorge; Daniel D'Alcantara; David de Castro; Dedé da Portela; Ezequiel Piaz|Ezequiel Paula Piaz; Fernando do Ó; Filó Machado|José Sérgio Machado; Flávio Corrêa; Darci Rossi; José Aimberê de Almeida; Keco Brandão; Léo Romano; Getúlio Cavalcanti; Franklin da Flauta; Fred Martins|Frederico Ribeiro Martins; Nhô Pai; Neusa Maria; Moacir Bedê; Nicanor Teixeira; Roberto Medronho; Rubens Soares; Tião Oleiro; Toninho Camargos; Zé Gonzaga; Zequinha Silva; Levino Ferreira; Maurílio de Oliveira; Luís Arruda Paes; Mauro Aguiar|Mauro Martins Aguiar; Mário Sève; Luís Bittencourt|Luís Gonzaga Bittencourt; Odmar Amaral Gurgel; Pedro de Alcântara; Roberto Corrêa; Nosly|Nosly Marinho; Zilda do Zé|Zilda Gonçalves; Cássio Tucunduva; Laudz; Hilton Vaccari; Rodrigo Carvalho; Geraldo Penna; Roberto Sion; Romeu Fossati; Valdo Abreu; Sobrinho; Vevé Calasans; Wilsinho Saravá; Darlan Alves|Darlan Alves Carneiro; Papas Stéfanos; Fábio Fonseca; Tia Amélia|Amélia Brandão Néri; Natan Brito; João Antônio Romão; Miltinho Edilberto; Jayrinho; Bianca Chami; Santiago Neto; Tommy Love; Jadão Junqueira; Gilson; Acyr Marques; Abílio Farias; Eduardo Neves; Adelino Nascimento; Adelzonilton; Adilson Gavião; Agnaldo Ribeiro; Alcyr Pires Vermelho|Alcir pires vermelho; Alberto Ribeiro; Ernesto Teixeira; Romildo Soares; Ricardo Alexandre; Maffalda; Roberto Guimarães; Aldo Machado; Alexandre Branco Weffort; Ana Costa; Nonô do Jacarezinho; Amaury Fontenele|Amaury Fontenelle; Gazzi de Sá; Sérgio Knust; Mia Wicthoff|Amanda Wicthoff; Armando Marçal|Marçal; Mizuho Lin; Paulo Simões; Antônio Sergi; Antonio Rago; Argentina Barbosa Viana Maciel; Ari Cordovil|Ary Cordovil; Ari Monteiro; Aníbal Beça; Antônio do Espírito Santo; Antônio Rufino; Sidney Molina; Lucas Ribeiro; Vini Castellari; Zeca Viana; Biliu de Campina; Brancura; MC Marcelly; Bento das Mercês; Melk Carvalhêdo; Beto sem Braço; Arnaldo Passos; Bebeco Garcia; Bambico; Badias Medeiros; Gomarábica; Jean Patton; Dennis Alencar; Eline Porto; Sandro Ferraz; Brother Simion; Canhoto da Paraíba; Capiba; Cao Guimarães; Carleba; Jorge de Castro; Pedro Costa; Osvaldo Cabral|Oswaldo Passos Cabral; Míria Kolling|Míria T. Kolling; Caetano de Melo de Jesus; Buci Moreira|Bucy Moreira; Carlo Bartolini; Carlinhos Felix; Carlos Colla; Carlos Magrão|Carlos Eugênio Knop; Carolina Cardoso de Menezes; Celso Mojola|Mojola; Cláudia Moreno; Servio Tulio; Lindolfo Monteverde; Pablo Bispo|Pablo Luiz Bispo; Cássia Carrascoza|Cássia Carrascoza Bomfim; Xavier Pinheiro; Kleber Tayrone; Eduardo Guimarães Álvares; César Sampaio; Cícero Lins; Daniel Weksler|Dani Weksler; DJ Jamaika; César Costa Filho; Cussy de Almeida; Custódio Mesquita; Cyro Pereira|Cyro Marin Pereira; Daniel Gonzaga; Carlos Eduardo Weyrauch; DJ Don BK; Copinha; Cícero Nunes|Cícero Nunes Cordeiro; Cândido das Neves; Zaac; MC Delano; DJ King; DJ Raffa; Ceição de Barros Barreto; Amannda; Edvaldo Santana; Eduardo Surita; David Miguel; Deco Rodrigues; Digão; Déio Tambasco|Paulo Rogério Tambasco; Dino Linardi; Edson Frederico; Edson Reis de França; Edson Wander; Ederaldo Gentil|Ederaldo Gentil Pereira; Eduardo Agni; Eduardo Lages; Elson do Forrogode|Elson Cruz; Elizabeth|Elizabeth Sanchez; Elpídio dos Santos; Emiliano Patarra; Kzam Gama; LC Csekö|Luis Carlos Csekö; Reinaldo, O Príncipe do Pagode; Emerson Pinheiro; Daniel GTR; Ambrosina Corrêa do Lago; Phillip Long; Eliana de Lima; Egisto Dal Santo; Eduardo Souto Neto; Esperidião Noronha|Espiridião Noronha; Erick Jay|DJ Erick Jay; Ernesto Fagundes|Ernesto Vilaverde Fagundes; Eustáquio Grilo; Evaldo Braga; Faiska; Faustino do Prado Xavier; Fernando Deluqui|Fernando Deluqui Vasquez; Fabiano Carelli; Evandro do Bandolim; Fabio Cardia; Filipe Guerra; Frank Solari; Frederyko; Frederico Richter; Gabriel de Paula Machado; Gabriel Póvoas; Serena Assumpção; Fábio Ly|Fábio Luís Bockorny; Freitinhas; Barulhista; Fernando Falcão; André Diniz; Gerry Adriano da Costa; Gigi; Beto Caju; Chico Moniz; Gelson Oliveira; George Israel; Geraldo Filme; Galileu Arruda; Gedeão da Viola|Gedeão Nogueira; Gazu; Índio do Cavaquinho; Glória Gadelha|Glorinha Gadelha; Guilherme Coutinho; Gujo Teixeira; Raimundo Soldado|Raimundo Teles Carvalho; Gilson de Souza; Gilvan de Oliveira; Glauco Saraiva|Glaucus Saraiva; Tonho Matéria|Mestre Tonho Matéria; Gustavo Schroeter|Gustavo Augusto Schroeter; Guto Goffi; Hermelino Neder; Henrique Portugal; Hubertus Hofmann|Hubertus Hans Hofmann; Felipe Coelho|Felipe Floriano Coelho; Amélia de Mesquita; Guilherme Bernstein; Osvaldo Colagrande; Haroldo Lobo; Helena dos Santos; João Francisco de Sousa Coutinho; El Lif Beatz; Geraldo Babão; Humberto Araújo; Irineu de Palmira; Ismael Netto; Ivor Lancellotti; J. Michilles; Hélio Ziskind; Hélio Holanda Melo; Ibys Maceioh; Goiá; João Carlos Assis Brasil; Barro; Alemão do Forró; MC Beijinho; Jorge de Altinho; Livia Elektra|Elektra; José Boaventura Sá Rosa; José Cláudio Machado; Roberto Barros; Joca Martins; Cristiano Vaccari; Esmeraldino Salles; Jota Tomás; Cashu; Zelito Miranda; José Marcolino|Zé Marcolino; José Menezes de França|Zé Menezes; Big Mike; Manoel Cordeiro; Jorginho do Trompete; Josué Rodrigues; João Roberto Kelly; João Paulo; João Alexandre|João Alexandre Silveira; João Valença; Jacinto Silva; Jamba|jamba the producer; Pedro Rhuas; Juraildes da Cruz; Jurandy da Feira; Júnior Cordeiro; Laurent Filipe|Laurent Waegeli Filipe; Leone Valença; Lenilton; Lelo Zaneti; Lourival dos Santos; Lincoln Olivetti; Lina Pesce; Liô Mariz; Lourenço Baeta; Loro Jones; Luiz Cosme|Luís Cosme; Liduíno Pitombeira; Luverci Ernesto|Luverci Ernesto Waetge; Luís Gastão d'Escragnolle Dória|Escragnolle Dória; Luiz Carlos Borges; Luiz Guedes; Luís Reis|Luiz reis; Lyrio Panicali|Lyrio Panicalli; Luiz Galvão; Mangabinha; Manaceia; Maciel Melo; Makely Ka; Mabel Velloso; Manoel Tranquilino Bastos|Maestro Tranquilino Bastos; Marcelo Pitz|Marcelo Nascimento Fagundes; Marcela Bellas; Marcello Caminha; Marcelo Barra; Manuel Camilo dos Santos; Marcos Góes; Mari Bueno; Marcos Leite|Marcos Leal Leite; Martinêz Galimberti Nunes; Mario Maranhão; Marquinhos de Oswaldo Cruz; Marion Duarte; Mario Barbará; Maria de Lourdes Sekeff; Max Viana|Max Frederico Viana; Mestre Conga; Mestre Eziquiel|Eziquiel Martins Marinho; Maximianno Cobra; Mazinho Quevedo; Mestre Adolfo; Mauro Sérgio; Mauro Senise; Mingau; Moacir Silva; Mijinha; Mozart de Araújo; Moyseis Marques|Moyseis Tiago Leite; Michel Leme; Murilo Antunes; Murilo Furtado|Murillo Furtado; Nestor da Viola; Nabor Pires Camargo; Nedu Lopes; Nelson Coelho de Castro; Nelson Ferreira; Nervoso; Nenê do Cavaco; Nilo Romero|Nilo Romero Filho; Luís Nivaldo Orsi; Noel Guarany; Nélson Biasoli; Osvaldinho da Cuíca|Oswaldinho da Cuíca; Osmar Júnior; Osvaldo Santiago|Oswaldo santiago; Orlando Silveira; Osmar Barutti; Pacífico Mascarenhas; Pardinho; Paulo Anhaia; Paulo César Barros; Paulinho Albuquerque; Paulo Gilvan; Plínio Silva; Priscila Nocetti; Pupillo; Mestre Quirino; Péricles Cavalcanti; Paurilo Barroso|Paurillo Barroso; Paulo Tapajós|Paulo Tapajós Gomes; Otaviano Romero Monteiro; Oswaldo Vecchione|Oswaldo Vecchione Junior; Pedro Munhoz; Pedro Pelotas; Pedro Caetano|Pedro Walde Caetano; Fafá Lemos|Rafael lemos júnior; Rafael Puglielli; Ramilson Maia|DJ Ramilson Maia; Peninha; Pedro Sol|Pedro Sol Blanco; Pete Dunaway; Renato Piau|Renato Costa Ferreira; Renato Andrade; Raul Ellwanger|Raul Moura Ellwanger; Roberto Martins; Rubinho do Vale; Rufo Herrera; Rui Biriva; Ruben di Souza|Rubens di souza; Ronald Fonseca; Rogério Vaz; Ronaldo Monteiro de Souza; Rômulo Paes|Rômulo pais; Ruivão; Ruy Maurity; Fetinga; Roberto Roberti; Roberto Trevisan; Robson Jorge; Rogério Guimarães|Rogério Pinheiro Guimarães; Rodolfo Coelho de Souza; Esteban Tavares|Rodrigo Tavares; Rodrigo Koala|Rodrigo sanchez 'koala'; Rodrigo Prata; Serginho Meriti; Serginho Leite; Sérgio Pimenta; Silas Fernandes; Silvia Machete; Saturnino Gonçalves; Stélio Valle|Stélio Vale; Sylvia Patricia; Sílvio Salema; Silvinho da Portela|Silvinho do Pandeiro; Solon Fishbone|Solon Ferreira Coelho; Código Penal; Crombie; Cumade Selvira & Os Cantiga de Grilo; Dado e o Reino Animal; Desejos|Grupo Desejos; Daniel & Samuel; College 11; Academia Brasileira de Rimas; Akashic; Aristóteles de Ananias Jr.; Os Avassaladores; Banana Split|Grupo Banana Split; Arsenic; Apascentar de Louvor; Moinho; Mestre Ambrósio; Mulheres Q Dizem Sim; Moto Perpétuo; Disgrace and Terror; Djangos; Dona Zaíra; Duo Siqueira Lima; Esgaroth; Forró da Brucelose; Fino Coletivo; Os Carbonos; Os Brasas; Izaías e seus Chorões; Insulto Oculto; Jane e Herondy; João Pedro & Cristiano; Koinonya|Banda Koinonya; Laiki Kompania; Lamento Negro; Lucy and the Popsonics; Maldita; Marlon & Maicon|Marlon e Maicon; LevaNóiz; Furto; Fruta Quente|Banda fruta quente; Grupo Elo; Grupo Luni; Before Eden; Garotos de Ouro; Carlito e Sua Orquestra; Brasil Papaya; Casaca|Banda Casaca; Collo de Menina; Musical Formosa; O Peso; Nouvelle Cuisine; Orakulo; Orla Orbe; Os Atuais; Otoniel & Oziel; Os Monarcas; Osvaldir & Carlos Magrão; Os Fagundes; Crianças Diante do Trono; Posse Mente Zulu; Playmobille; Premê; Prisma Brasil; Quatro Fatos; Promises; Quadro Cervantes; Conjunto Farroupilha|Conjunto Vocal Farroupilha; Cravo Carbono; Craveiro & Cravinho|Craveiro e Cravinho; Cravo e Canela; Rayssa & Ravel; Replace; Quinto Andar; Raíces de América; Seu Cuca; Sampa Crew; Scud; Rota 33; Rumbora; Scracho; Taurus; Som Imaginário; Stauros; Stereoscope; Sua Mãe; Testemunha Ocular; Tribahia; The Sputniks|Sputniks; The Originals; Trio Forrozão; Turunas da Mauriceia; Tubaína|Tubaína Zero; Valkyrias; Vencedores por Cristo|Vencedores em Cristo; Virna Lisi; Voices|Grupo Voices; Aeroilis; Agridoce; Alttar; Almôndegas; A Patotinha; Aquarela Carioca; Banda Encantu's; Raízes; União Black; Arion; Banda do Bem; Os Anjos; Bossa Três; A Barca do Sol; Bonde do Forró; Blindagem; Cleiton & Camargo; Marcelinho de Lima & Camargo; Caviar com Rapadura; Cavalo de Pau; Braga Boys; Gentileza; ConeCrewDiretoria; Conjunto Atlântico; Sensação; Hillbilly Rawhide; P. O. Box; Pedra Letícia; Validuaté; Banda Reflexu's; Oriente; Platina; Tantra; Tempus; Arruda; Vieira & Vieirinha|Vieira e Vieirinha; Vozes Bugras; Viela 17; Complexo J; Sex Beatles; Divisor & Consciente; Suricato; Rod Hanna; Banda XCalypso; Baranga; As Crianças mais Amadas do Brasil; Cassiane e Jairinho; Brasas do Forró; Luisa Mandou um Beijo; A Chave; Zé & Zilda; Mattilha; Sioux 66; Atalhos; Cartoon; Conexão Baixada; Baba Cósmica; Cogumelo Plutão; 8 Bit Instrumental; King of Bones; The Galaxies; Ellas; Bom Bom; Jaguaribe Carne; Spray; Catapulta; Blow-Up; Orquídea Negra; Razão Brasileira; Milad; Cascabulho; Amen Corner; Second Come; Luxúria; Bêbados Habilidosos; Carne Doce; Gallena; Slavery; Banda Jovem Rio; Cigana; Mulheres Perdidas; Zazá & Zezé; Meia Soquete; Sing Out; Marcozero; Síntese; Maria Bacana; Grupo Medusa; Noda de Caju; Marrakesh; Galera do Balão; Jovens Ateus; Os Tapes; Lagoa 66; Notívagos; Banda 69; Titulares do Ritmo; Ciclone; Filomena Bagaceira|Banda Filomena Bagaceira; Hurricanes; ThemalefiK; Estrela Dalva; Scort Som; Armandinho, Dodô & Osmar; Matanza Ritual; Black Future; Dônica; Fantasmas; Sullivan & Massadas; Solomon Kane; Trio T. B. T.; Teto Preto; Tatto Falconi TTF; Leandro & Romário; Canção & Louvor; Anjos da Noite; Turma da Gafieira; MC Loma e As Gêmeas Lacração; Sophia Chablau e Uma Enorme Perda de Tempo
mx_filme_br
+r O Agente Secreto; Até que a Sorte nos Separe; Os Farofeiros; Vai que Cola; Meu Tio Matou um Cara; Caramuru; A Dona da História; A Mulher Invisível; Jean Charles; Lula o Filho do Brasil; Bezerra de Menezes; Os Dez Mandamentos; Nada a Perder; Chico Bento e a Goiabeira Maraviósa; Xuxa Requebra; Lua de Cristal; Xuxa Popstar; Super Xuxa Contra Baixo Astral; Os Trapalhões nas Minas do Rei Salomão; Os Trapalhões; Cinderela Baiana; Loucas pra Casar; S.O.S. Mulheres ao Mar; Meu Passado Me Condena; O Candidato Honesto; Fala Sério, Mãe!; Tudo Bem no Natal Que Vem; Modo Avião; Diários de Intercâmbio; Eduardo e Mônica; Confissões de Adolescente; Praia do Futuro; Democracia em Vertigem; Ônibus 174; Última Parada 174; Lixo Extraordinário; Santiago; À Meia-Noite Levarei Sua Alma; Orfeu Negro; Jeca Tatu; Bossa Nova; O Lobo Atrás da Porta; Casa Grande; Mãe Só Há Uma; Amarelo Manga; Árido Movie; Febre do Rato; Divino Amor; Retratos Fantasmas; Motel Destino; Manas; O Último Azul; Minha Mãe é uma Peça 3
+e Baby; Homem com H; Mussum, o Filmis; Meu Nome é Gal; Nosso Sonho; Mamonas Assassinas; Minha Irmã e Eu; Os Farofeiros 2; Evidências do Amor; Silvio; Um Lobo Entre os Cisnes; Vitória; Caramelo; Apocalipse nos Trópicos; Os Enforcados; Oeste Outra Vez; Kasa Branca; A Menina que Matou os Pais; O Menino que Matou Meus Pais; Boa Sorte; Entre Irmãs; Gonzaga de Pai pra Filho|Gonzaga; Heleno; Paraísos Artificiais; Assalto ao Banco Central; VIPs; Reis e Ratos; Besouro; O Doutrinador; Dois Coelhos|2 Coelhos; Alemão; Alemão 2; Sete Prisioneiros|7 Prisioneiros; Deserto Particular; Noites Alienígenas; Pluft, o Fantasminha|Pluft; Detetives do Prédio Azul|D.P.A.|DPA; Carrossel, o Filme|Carrossel; É Fada!; Cinderela Pop; Internet: O Filme; Tô Ryca; Um Suburbano Sortudo; Muita Calma Nessa Hora; Cilada.com; A Grande Família; Redentor; Durval Discos; Nina; Xingu; Hans Staden; Desmundo; Carlota Joaquina; Guerra de Canudos; Policarpo Quaresma; Mauá; Memórias Póstumas; Dom; Dom Casmurro; Capitu; Pra Frente, Brasil; Bete Balanço; Menino do Rio; Garota Dourada; Rock Estrela; Lamarca; Batismo de Sangue; Diários de Motocicleta; Cidade dos Homens; Era uma Vez; Sonhos Roubados; 5x Favela; Os Inconfidentes; Independência ou Morte; Como Nossos Pais; Rasga Coração; Benzinho; As Boas Maneiras; Morto Não Fala; O Animal Cordial; Trabalhar Cansa; M8; Doutor Gama; Predestinado; Kardec; Ricos de Amor; Carnaval; Barraco de Família; Biônicos; Ritmo de Natal; Um Natal Cheio de Graça; Dona Lurdes o Filme; Desapega; Vovó Ninja; Esposa de Aluguel; O Lado Bom de Ser Traída; Bandida; Grande Sertão; Princesa Adormecida; Um Ano Inesquecível; Tá Escrito; Uma Família Feliz; Chama a Bebel; Overman; O Shaolin do Sertão; Bem-vinda a Quixeramobim; Partiu Fama; Call Me by Your Name; O Beijo da Mulher Aranha; Na Estrada; Goat; O Sal da Terra; Wasp Network - Rede de Espiões; Infância Clandestina; Do Começo ao Fim; Las herederas; Solace; Tropa de Elite 2: O Inimigo Agora É Outro; Cashback; Brincando nos Campos do Senhor; Eu Não Quero Voltar Sozinho; Brasil Animado; Mistérios de Lisboa; Brichos; Perlimps; The Game of Their Lives; Pixote, a Lei do Mais Fraco; O Ornitólogo; A Ciambra; Fear X; O Peixe Assassino; Brichos - A Floresta É Nossa|Brichos 2; Como Era Gostoso o Meu Francês; Diamantino
+m Amor Estranho Amor; Sol Escaldante; Lope; Cassiopeia; Tabu; Os Delinquentes; O Grande Circo Místico; Esteros; Tinta Bruta; 12 Horas até o Amanhecer; Eu Sei que Vou Te Amar; Terra Vermelha; Violeta Foi para o Céu; Orfeu; O Estranho Caso de Angélica; Brasileirinho; La Playa D.C.; Cinema, Aspirinas e Urubus; Pelé Eterno; Tainá 2 - A Aventura Continua; Bruna Surfistinha; O Grilo Feliz; O Homem do Futuro; Arca de Noé; Tieta do Agreste; Carmen Miranda: Bananas Is My Business; Flying Virus; Amazonas, o Maior Rio do Mundo; Quinze Dias; Ato Noturno; Beira-Mar; Gabriel e a Montanha; Primos; Nahuel e o Livro Mágico; Flores Raras; A Idade da Terra; Gabriela; Deus É Brasileiro; Encarnação do Demônio; A Faca e o Rio; O Homem do Ano; À Deriva; Cabezas Cortadas; José e Pilar; Feliz Natal; A Grande Arte; A Morte Comanda o Cangaço; Esta Noite Encarnarei no Teu Cadáver; Good Night; O Casamento de Romeu e Julieta; O Empregado e o Patrão; Jaime; O Kaiser; Meu Amigo Hindu; Pequeno Segredo; Joaquim; Tambores e Deuses; Symphonia Colonialis; Chuva É Cantoria na Aldeia dos Mortos; Abe; Breve historia del planeta verde; Três Tigres Tristes; Cabras da Peste; Pai em Dobro; Tainá - Uma Aventura na Amazônia; O Caso dos Irmãos Naves; Os Herdeiros; O Grande Bazar; Os Trapalhões e o Rei do Futebol; Dzi Croquettes; Segredos da Tribo; O Estranho Mundo de Zé do Caixão; Die Windrose; Sargento Getúlio; Garrincha, Alegria do Povo; Das Tripas Coração; Histórias que Só Existem Quando Lembradas; A Noite do Espantalho; Corações Sujos; ABC da Greve; Tainá - A Origem; Corazón iluminado|Coração iluminado; O Xangô de Baker Street; Rio, Eu Te Amo; O Amuleto de Ogum; Os Cafajestes; A Canção da Primavera|Canção da Primavera; Rio Sex Comedy; O Canto do Mar; Dias Melhores Virão; O Despertar da Besta; As Melhores Coisas do Mundo; The Americano; Tenda dos Milagres; O Homem Que Virou Suco; I Miss You; Happy Birthday; Delírios de um Anormal; Narciso; Hei de Vencer; Gaijin – Os Caminhos da Liberdade; Sinfonia Amazônica; Café com Leite; Ritorno a Buenos Aires; Memórias do Cárcere; As Amorosas; O Céu de Suely; O Meu Pé de Laranja Lima; Notícias de uma Guerra Particular; O Beijo no Asfalto; Mar de Rosas; Perdida; Vazante; Confissões de uma Garota Excluída; Sinhá Moça; A Nuvem Rosa; Anjos do Sol; Meu Pé de Laranja Lima; Joanna Francesa|Joana Francesa; O Cavaleiro Negro; Chega de Saudade|Chega de Saudades; Dias de Nietzsche em Turim; Casa de Areia; 2 Perdidos numa Noite Suja; Tico-tico no Fubá; As Três Marias; Alô Alô Carnaval; Vera; Inferno Carnal; Eu Te Amo; Viajo porque Preciso, Volto porque Te Amo; A Lira do Delírio; Falcão - Meninos do Tráfico; Salve Geral; Coração de Gaúcho; No Paiz das Amazonas; O Outro Lado da Rua; A Dama do Lotação; A Estrela Oculta do Sertão; O Passado; O Abismo Prateado; Viagem a Portugal; Quilombo; Pra Quem Fica, Tchau; Sagarana, o Duelo; 31 Minutos, o Filme; Amélia; Carlota Joaquina, Princesa do Brazil; Um Trem para as Estrelas; Aventuras de Gregório; Regra 34; S. Bernardo; ABC do Amor; Banana da Terra; Cinderelas, Lobos e um Príncipe Encantado; Avaeté - Semente da Vingança; Um Copo de Cólera; Carga Máxima; Samba em Berlim; Estudantes; Vicentina Pede Desculpas; A Estrada 47; Tudo Bem; Cafundó; A Marvada Carne; Lábios Sem Beijos; Inconfidência Mineira; Jubiabá; A Casa de Alice; A Esposa do Solteiro; Leonora dos Sete Mares; O Filme da Minha Vida; O Descobrimento do Brasil; Mate-Me Por Favor; Barro Humano; O Tempo e o Vento; O Ébrio; Olhos Azuis; Bixa Travesty; Tito e os Pássaros; Os Trombadinhas; Todos os Mortos; Alice Júnior; Mosquito; O Duelo; Romance da Empregada; Lulli; Uma Pulga na Balança; A Ostra e o Vento; Maria Bethânia, Música É Perfume; Finis Hominis; A Primeira Missa; A Hora e Vez de Augusto Matraga; Asa Branca: Um Sonho Brasileiro; Todas as Mulheres do Mundo; Sonhos de Peixe; O Viajante; Os Inquilinos; A Terceira Margem do Rio; Falsa Loura|Falsa Loira; Do Rio a São Paulo Para Casar; Vida de Menina; Ó Paí, Ó; Vai que É Mole; Chico Viola Não Morreu; Coronel Delmiro Gouveia|Coronel Delmiro Gouvea; Como Esquecer; Fome de Amor; Uma Onda no Ar; Vereda da Salvação; Em Família; O Homem da Capa Preta; Convém Martelar; O Contador de Histórias; Desaparecidos; Noite Vazia; A Arte de Amar bem; A Festa da Menina Morta; Tempos de Paz; Meu País; O Rei da Noite; A Estrela Sobe; O Profeta da Fome; Reflexões de um Liquidificador; Tati; Pecado Mortal; A Princesa e o Robô; A Cor do Seu Destino; O Grilo Feliz e os Insetos Gigantes; O Homem do Sputnik; O Guarani; Baixio das Bestas; Sob o Céu da Bahia; Di-Glauber; Coisa de Mulher; Garoto Cósmico; Augusto Aníbal Quer Casar; A Queda; A Intrusa; Azyllo Muito Louco; Caramuru - A Invenção do Brasil; América; Bela Donna; Por Que Você Veio Morar Aqui?; Betânia; A Hora; O Filho de Mil Homens; Eros, o Deus do Amor; Feito Pipa; Corrida dos Bichos; Pedágio; Ganga Zumba; O Canto da Saudade; Guerra Conjugal; O Menino e o Vento; Luz del Fuego; Chatô, o Rei do Brasil; Eternamente Pagu; Jenipapo; A Viuvinha; O Bravo Guerreiro; Chamada a Cobrar; A Melhor Mãe do Mundo; Inocência; Iracema; Manaus, Glória de uma Época; Ausência; O Uivo da Gaita; O Menino no Espelho; Zoom; Lampião, o Rei do Cangaço; Minhocas; Berlim na Batucada; Estrada da Vida; A Ilha dos Prazeres Proibidos; Bonequinha de Seda; Nunca Fomos tão Felizes; O Anjo da Noite; Sangue Mineiro; Não por Acaso; O Caminho das Nuvens; Na Quebrada; O Grande Momento; O Homem do Pau-brasil; O Maior Amor do Mundo; O Mistério de Robin Hood; Ferrugem; Corpo Elétrico; No Intenso Agora; As Duas Irenes; Laerte-se; 24 Horas de Sonho; Presídio de Mulheres Violentadas; Sócrates; Quando o Carnaval Chegar; Que Bom Te Ver Viva; A Rainha Diaba; Rio, Zona Norte; Los Silencios; Três Verões; Torre das Donzelas; Vento Seco; A Febre; Quem Matou Anabela?; Os Salafrários; Separações; Amor sem Medida; Madalena; Xuxa Gêmeas; As Sete Vampiras; Ópera do Malandro|Óprea do Malandro; O Dia Que Durou 21 Anos; Índia, a Filha do Sol; À Beira do Caminho; Serra Pelada; Até que a Sorte Nos Separe 2; Boca; Teste de Elenco; A Casa Assassinada; O Veneno da Madrugada; Chuvas de Verão; Rocky & Hudson: Os Caubóis Gays; Alô, Alô, Brasil!; Alma Corsária; Até que a Sbórnia Nos Separe; Anjos do Arrabalde; Insolação; Acabaram-se os Otários; Anjos da Noite; Titãs - A Vida até Parece uma Festa; Um Show de Verão; As Aventuras da Turma da Mônica; Ele, o Boto; Villa-Lobos - Uma Vida de Paixão; Cabeça a Prêmio; A Estranha Hospedaria dos Prazeres|Hospedaria dos Prazeres; Ali Babá e os Quarenta Ladrões; A Marcha; Uma Vida em Segredo; Jango; Quando os Deuses Adormecem; Até que a Vida Nos Separe; Cidade Ameaçada; Viva Sapato!; Como Consolar Viúvas; Histórias Que Nossas Babás não Contavam; Piconzé; Pindorama; Os Trapalhões e o Mágico de Oróz; Perfume de Gardênia; Perversão; O Bem Dotado, o Homem de Itu; Família Vende Tudo; Saneamento Básico, o Filme; Cristina Quer Casar; O Dono do Mar; Domésticas; A Erva do Rato; A Falecida; As Filhas do Fogo; Kuarup; Boca de Ouro; Cinema de Lágrimas; Os Deuses e os Mortos; Amor Bandido; Os Pastores da Noite; A Maldição do Sanpaku; A Menina do Lado; A Suprema Felicidade|Suprema Felicidade; Capitalismo Selvagem; Cabaret Mineiro; A Praga; Dois Córregos; O Homem Que Desafiou o Diabo; Betão Ronca Ferro; Brava Gente Brasileira; Bacalhau; Se Nada mais Der certo; Os Normais - O Filme; A Sina do Aventureiro; Cão sem Dono; Curitiba Zero Grau; Sudoeste; Seja o que Deus Quiser!; Copacabana Me Engana; Como Nascem os Anjos; J'Adore Travailler; Bang Bang; A Vida de Jesus Cristo; Absolutamente Certo; Dedé Mamata; Antes que o Mundo Acabe; Ascensão e Queda de um Paquera; A Cidade das Mulheres; Ajuricaba, o Rebelde da Amazônia; Carvão; Os Primeiros Soldados; Bellini e a Esfinge; Meu Cunhado É um Vampiro; Casa da Mãe Joana; Como Se Tornar o Pior Aluno da Escola; Filme Demência; Deu Veado na Cabeça; Diário de um Novo Mundo; Estamira; Sonhar com Leões; Ruas da Glória; E a Vida Continua...; Entre Nós; Faca de Dois Gumes; Fantasma por Acaso; Fuscão Preto; Fuzileiro do Amor; Giselle; Entreatos; Fábula de la bella Palomera; Interpol Chamando Rio; Floradas na Serra; Bróder; Ricos de Amor 2; Zé do Periquito; For All - O Trampolim da Vitória; Mar Negro; Metido a Bacana; André, a Cara e a Coragem; Ana Terra; Quase Dois Irmãos; A Princesa Xuxa e os Trapalhões; Que Estranha Forma de Amar; Uma Longa Viagem; Mulheres à Vista; Lua de Mel e Amendoim; Cine Gibi; Vizinhos; Garapa; Cidade Oculta; A Grande Vitória; Riocorrente; Réquiem para Laura Martin; Por Trás do Pano; Gata Velha Ainda Mia; República dos Assassinos; Tercer Mundo; Lição de Amor; O Inventor de Sonhos; Podia Ser Pior; Divaldo - O Mensageiro da Paz; Viva a Vida; Eles Voltam; O Sertão das Memórias; Joana Angélica; Joelma 23.º Andar; Sangue Azul; Riscado; Do Lado de Fora; Tanga; Maria - Mãe do Filho de Deus; Vai que Cola – O Filme; Memórias de um Gigolô; Muito Prazer; Kenoma; Cauby - Começaria tudo outra vez; Mais Forte que o Mundo; Meu Passado Me Condena 2; Cleópatra; Yvone Kane; As Aventuras Amorosas de um Padeiro; Nome Próprio; Nos Embalos de Ipanema; As Novas Aventuras da Turma da Mônica; Exorcismo Negro; Mãos Sangrentas; Laranja da China; Ed Mort; O Circo das Qualidades Humanas; Com Água na Boca; O Casamento; O Desafio; Destino em Apuros; O Anjo Nasceu; O Baiano Fantasma; Argila; Ritmo Alucinante; Minha Família Perfeita; Tudo Que Aprendemos Juntos; Narradores de Javé; Navalha na Carne; O Jogo da Vida; Coisas Nossas; Estrela da Manhã; Onde Estás Felicidade?; O Jovem Tataravô; Meu Destino em Tuas Mãos; Agulha no Palheiro; O Jardim das Aflições; A Dupla do Barulho; O Escorpião Escarlate; O Príncipe; Meus 15 Anos: O Filme; BugiGangue no Espaço; Não Devore Meu Coração; O Mundo Mágico dos Trapalhões; Talvez uma História de Amor; O Rei do Rio; De Onde Eu Te Vejo; O Predileto; O Matador; O Segredo da Múmia; Minha Mãe É uma Peça 2; O Trapalhão e a Luz Azul; O Trapalhão na Arca de Noé; O Signo da Cidade; Operações Especiais; Estranho Triângulo; Fala Comigo; O Sonho não Acabou; Os Anos JK - Uma Trajetória Política|Os Anos JK; Os Desafinados; Era o Hotel Cambridge; Oh! Rebuceteio; Os Fantasmas Trapalhões; A Despedida; Os Matadores; Rúcula com Tomate Seco; O Samba da Vida; O Homem Perfeito; Meteorango Kid: Herói Intergalático; Os Penetras; Carioca Maravilhosa; Mulher; Crô em Família; Futebol em Família; Viagem ao Fim do Mundo; Os 7 Gatinhos|Sete Gatinhos; Os Trapalhões no Reino da Fantasia; Os Trapalhões na Guerra dos Planetas; Paixão e Sombras; Partido Alto; No Coração do Mundo; Peões; Proibido Proibir|É proibido proibir; Prova de Fogo; Quando as Mulheres Paqueram; Proezas de Satanás na Vila de Leva-e-Traz; Carne, Osso; Quem Matou Pixote?; Querô; Quincas Berro d'Água; Raízes do Brasil; Portugal S.A.; Poesias para Gael; Nosso Lar 2: Os Mensageiros|Nosso Lar 2; Cidade Pássaro; Meu Nome É Bagdá; Vil, Má; O Vendedor de Sonhos; A Última Floresta; A Mata Negra; Sangre; Todos os Corações do Mundo; Crô - O Filme; Sonho de Verão; Um Caipira em Bariloche; Traição; Um Pistoleiro Chamado Papaco|Pistoleiro Chamado Papaco; Uma Aventura do Zico; Uma Aventura no Tempo; Vai Trabalhar, Vagabundo!; Veja Esta Canção; Viagem aos Seios de Duília; Xuxa e o Tesouro da Cidade Perdida; Xuxa e os Duendes 2: No Caminho das Fadas; Xuxa Abracadabra; As Aventuras de Agamenon, o Repórter; A Carne É Fraca; Hoje; Odeio o Dia dos Namorados; É Proibido Fumar; Jorge Mautner – O Filho do Holocausto; Muita Calma Nessa Hora 2; Quando Eu Era Vivo; A Música segundo Tom Jobim; Confia em Mim; Copa de Elite; Bellini e o Demônio; A Dama do Cine Shanghai; Casa da Mãe Joana 2; A Luz do Tom; Apenas o Fim; O Concurso; Se Puder... Dirija!; Brasília 18%; A Voz do Carnaval; Além da Paixão; O Homem das Multidões; Aleluia, Gretchen
cu_novelas
+r Êta Mundo Melhor!; Poliana Moça; A Infância de Romeu e Julieta; A Caverna Encantada; Café com Aroma de Mulher; Sinhá Moça; Cabocla; O Profeta; Meu Pedacinho de Chão; Dona de Mim
+e Orgulho e Paixão; Três Graças; Bicho do Mato; Escrava Mãe; Pedacinho de Chão; Saramandaia; Cambalacho; Felicidade; Cama de Gato; Escrito nas Estrelas; Araguaia; A Lua Me Disse; Sol Nascente; O Tempo Não Para; A Padroeira; Coração de Estudante; Como uma Onda; Desejo Proibido; Negócio da China; Paraíso; Canavial de Paixões; Amigas e Rivais; Pequena Travessa; Maria Esperança; Uma Rosa com Amor; Vende-se um Véu de Noiva; Maria Mercedes; Teresa; Rosalinda; A Feia Mais Bela; O Privilégio de Amar; Triunfo do Amor; Sortilégio; Cuidado com o Anjo; Amanhã é para Sempre; Quem Ama Cuida; Coração Acelerado; A Nobreza do Amor; Guerreiros do Sol
+m As Filhas da Mãe; Direito de Amar; Tropicaliente; Sua Vida Me Pertence; A Escrava Isaura; Cortina de Vidro; Liberdade, Liberdade; Água Viva; Vale todo; Roda de Fogo; Ciranda de Pedra; Baila Comigo; Colégio Brasil; A Sucessora; Meu Pé de Laranja Lima; Eterna Magia|Doce Magia; Brilhante; Desejos de Mulher; Além do Horizonte; Onde Nascem os Fortes; Bela, a Feia; Marron Glacé|Marrom Glacê; Nina; O Amor Está no Ar; Cidadão Brasileiro; Jamais Te Esquecerei; Era uma Vez...; Perigosas Peruas; O Rebu; O Rei dos Ciganos; Poder Paralelo; Corpo a Corpo; Os Fantoches; Mandala; Bambolê; Amor com Amor Se Paga; Os Dias Eram Assim; O Meu Pé de Laranja Lima; O Mapa da Mina; Despedida de Solteiro; Sangue do Meu Sangue; Razão de Viver; Essas Mulheres; Máscaras; Beto Rockfeller; Dona Xepa; O Ébrio; Os Ossos do Barão; Louco Amor; Lua Cheia de Amor; Amigas & Rivais|Amiga e rivais; Anastácia, a Mulher sem Destino; A Grande Mentira; Mico Preto; Espelho Mágico; O Cafona; O Semideus; O Salvador da Pátria; Quem É Você?; A Moreninha; Pecado Rasgado; Os Miseráveis; Os Gigantes; Os Inocentes; Os Ricos Também Choram; Te Contei?; Amor e Ódio; Champagne; Chega Mais; A Moça Que Veio de Longe; Belaventura; Dona Beja; Por Você; Lá na Minha Terra
+l A Última Valsa; O Homem Que Deve Morrer; O Noviço; O Outro; Destino; Deus Nos Acuda; Duas Vidas; Maria, Maria; Meus Filhos, Minha Vida; Final Feliz; Fogo sobre Terra; Sonho Meu; Moulin Rouge - A Vida de Toulouse-Lautrec; Escalada; Estrela-Guia; Helena; A Muralha; A Deusa Vencida; Brasileiras e Brasileiros; Vida Roubada; Anjo de Mim; Carmem; João da Silva; Jogo do Amor; A Força do Amor; Minha Doce Namorada; Carinhoso; O Primeiro Amor; Canção para Isabel; Cara a Cara; Cuca Legal; Plumas e Paetês; Pigmalião 70; Sangue e Areia; Corrida do Ouro; Brida; O Anjo Maldito|Anjo Maldito; O Casarão; O Santo Mestiço; Bravo!; Pão-Pão, Beijo-Beijo; Eu Prometo; Feijão Maravilha; A Ponte do Amor; A Próxima Atração; Conflito; Coração Alado; Corpo Santo; Bang Bang; Padre Tião; Rosa Rebelde; Rosinha do Sobrado; Sinal de Alerta; Sol de Verão; Sem Lenço, sem Documento; Senhora; Redenção; Terras do Sem-Fim; Supermanoela; Sétimo Sentido; Novela das nove|Novela das 9; O Amor É Nosso; A Sombra de Rebecca; A Patota; Véu de Noiva; Xeque-Mate; A Cabana do Pai Tomás; A Cor da Sua Pele; Partido Alto; Passo dos Ventos; Pai Herói; Mãos ao Ar|Mãos no Ar; Pollyana; Paulo, o Apóstolo; Vidas Paralelas; Blogueirinha, a Feia; Pecados e Promessas; Próxima Parada; A Gente Se Vira; Mentiras Digitais; O Homem Proibido; Dona Anja; Despedida de Casado; O Espigão; O Feijão e o Sonho; O Espantalho; O Grito; Memórias de Amor; Marina; Fera Radical; Gente Fina; Gina; Sombras do Passado; Guerra sem Fim; Hipertensão; O Sheik de Agadir; Olho por Olho; Olhai os Lírios do Campo; Livre para Voar; Louca Paixão; Um Sonho a Mais; Uma Esperança no Ar; Vale a Pena Ver de Novo; Uma Janela para o Céu; Um Rosto de Mulher; Vejo a Lua no Céu; Verão Vermelho; Vida Nova; Pecado de Amor; Amazônia; Cavalo Amarelo; Jogo da Vida; 74.5 - Uma Onda no Ar; A Gata de Vison; A Leoa; O Pulo do Gato; Tocaia Grande; Tudo ou Nada; Prisioneiro de um Sonho; Salomé; De Quina pra Lua; O Bofe; Acorrentada; Eu Compro Esta Mulher; Jerônimo; A Rainha Louca; Antônio Maria; Araponga; As Três Marias|Três Marias; Solar Paraíso; Luz do Sol; Mandacaru; Mania de Querer; Marcas da Paixão; Bandeira 2|Bandeira Dois; Assim na Terra como no Céu; Rosa dos Ventos; Signo da Esperança; Sinhazinha Flô; Tilim; Tiro e Queda|Tiro & Queda; À Sombra dos Laranjais; Nossa Filha Gabriela; Novo Amor; Ana; A Ponte dos Suspiros; Vila do Arco; Vira Lata; Voltei pra Você; Canoa do Bagre; A Justiça de Deus; As Professorinhas; Antônio Alves, Taxista; A Gata Comeu; Camomila e Bem-me-quer; A Gordinha; Sozinho no Mundo; Cidade Perdida; Escola de Gênios; A Bíblia; Pacto de Sangue; Romaria; Romance em São Paulo
mx_serie_br
+r Tremembé; Dom; Onde Está Meu Coração; Encantado's; Pé na Cova; Carandiru: Outras Histórias; 9mm; A Mulher Invisível; Minha Nada Mole Vida; A Diarista; Sexo Frágil; Zorra; Escolinha do Professor Raimundo; A Casa das Sete Mulheres; Anos Dourados; Hilda Furacão; Presença de Anita; Memorial de Maria Moura; O Tempo e o Vento; Grande Sertão: Veredas; Engraçadinha; Dona Flor; Agosto; JK; Mad Maria; Um Só Coração; A Invenção do Brasil; Amazônia; Dalva e Herivelto; Maysa; Chacrinha; Gonzaga; Elis; Hebe; Nada Será como Antes; Dois Irmãos; Felizes para Sempre?; Amores Roubados; O Canto da Sereia; Unidade Básica
+e Preamar; Santos Dumont; Todo Dia a Mesma Noite; O Rei da TV; Maldivas; Olhar Indiscreto; Temporada de Verão; De Volta aos 15; Onisciente; Não Foi Minha Culpa; Desjuntados; 5x Comédia; Novela; Eleita; Amar é para os Fortes; Fim; Vicky e a Musa; Os Últimos Dias de Gilda; As Five; Diário de um Confinado; Shippados; Julie e os Fantasmas; Que Talento!; Tudo Igual... SQN; O Homem da Sua Vida; Beijo Adolescente; Família Imperial; Gaby Estrella; Porta dos Fundos; Choque de Cultura; O Último Programa do Mundo; Turma da Mônica: A Série|Turma da Mônica; Vermelho Sangue; Raul Seixas: Eu Sou|Raul Seixas; Ângela Diniz: Assassinada e Condenada|Ângela Diniz; Máscaras de Oxigênio Não Cairão Automaticamente|Máscaras de Oxigênio; Sutura; Questão de Família; O Doutrinador; Betinho: No Fio da Navalha|Betinho; Histórias Impossíveis; Filhos da Pátria; Casseta & Planeta|Casseta e Planeta; TV Pirata; Os Trapalhões; Os Caras de Pau; Macho Man; Louco por Elas; Como Aproveitar o Fim do Mundo; Tá no Ar; Tô de Graça; Treme Treme; Dra. Darci; Xilindró; Baby e Rose; 220 Volts; Adorável Psicose; Cilada; Vampiro Carioca; Acerto de Contas; Emergência Radioativa; Salve Geral: Irmandade; Brasil 70; As Aventuras de Gui & Estopa|Gui e Estopa; Zuzubalândia; El clon; Oswaldo; Super Drags
+m Meu AmigãoZão; Princesas do Mar; Cupcake & Dino: Serviços Gerais; Escola pra Cachorro; O Sorriso do Lagarto; Chiquinha Gonzaga; Boris e Rufus; Malu Mulher; Juacas; Acorda, Carlo!; Ídolos|Ídolos Brasil; Show da Fé; TV Colosso|Super colosso; Dança dos Famosos; SOS Fada Manu; 1 Contra Todos; Tainá e os Guardiões da Amazônia; A Escolinha do Golias|Escolinha do golias; As Brasileiras; Globo Repórter|Globo Shell Especial; O Quinto dos Infernos|Quinto dos Infernos; José do Egito; Ilusões Perdidas; MasterChef Brasil; Vida de Galinha; Osmar, a Primeira Fatia do Pão de Forma; A Garota da Moto; De Férias com o Ex Brasil; Mundo Mistério; Ninjin; Insânia; Marcelo Marmelo Martelo; Fallen; Vivi Viravento; Novela das oito|Novela das 8; Xuxa Park; O Estranho Mundo de Zé do Caixão; Hermes e Renato|Hermes & Renato; Vila Sésamo; Amor de Perdição; A Grande Música; Cocoricó; Amizade Colorida; Dalva e Herivelto: Uma Canção de Amor; Tribunal do Povo; Um Menino muito Maluquinho; Programa Raul Gil; O Jardineiro Espanhol; Aquarela do Brasil; Na Moral; The Ultimate Fighter: Brasil|TUF Brasil; The Ultimate Fighter: Brasil 2; Linha Direta|Linha Direta Justiça; Engraçadinha: Seus Amores e Seus Pecados; Os Aspones; Ninho da Serpente; No Limite; Balão Mágico; Xou da Xuxa|Programa XuXa; Anabel; Esse Artista Sou Eu; The Ultimate Fighter: Brasil 4; Doce de Mãe; The Ultimate Fighter: Brasil 3; A Mansão Maluca do Professor Ambrósio; Os Under-Undergrounds; Os Reciclados; Popstar; Vai Anitta; Rio Heroes; Rua Augusta; Mônica Toy; Nasce Uma Rainha; Mila no Multiverso; O Cangaceiro do Futuro; Além do Guarda-Roupa; O Diário de Alice
+l Dogmons!; Scrap MTV; Pixcodelics; Marina; Contos de Verão; História Secreta; Show do Tom; TV Xuxa; Mulher|Seriado Mulher; Beija Sapo; Olhar Digital; Os Adolescentes; Os Amadores; O Vigilante Rodoviário|Vigilante Rodoviário; Mothern; Sinal Livre; Casos e Acasos; A Lei e o Crime; Patrulha Salvadora; Pingo de Gente; Planeta Xuxa; Se Ela Dança, Eu Danço; Mulheres Ricas; Você Decide; Anarquistas, Graças a Deus; Vídeo Show; Hipertensão; Yoshico, um Poema de Amor; Água na Boca; Superstar; Igarapé Mágico; A Vida como Ela É...; Xuxa Hits|Programa Xuxa Hits; Brilhante F.C.; Estação Globo; Faça Sua História; Paixão de Outono; Hell's Kitchen: Cozinha sob Pressão; Sidney; Os Experientes; MasterChef Júnior; MasterChef Profissionais; A Cara do Pai; A Fórmula; Vade Retro; Desnude; Lia; Investigação Criminal; Miguelito; Sandy + Chef; The Stripper; Soltos; As Seguidoras; Dois Tempos; Sentença; Vamos Brincar com a Turma da Mônica; Santo Maldito; A Sogra que Te Pariu; Independências; Rota 66; Os Velhinhos Se Divertem; Amor da Minha Vida; Franjinha & Milena: Em Busca da Ciência; Toda Família Tem; Se Eu Fosse Luísa Sonza; Ponto Final; Os Quatro da Candelária; Refollow; Rauls; Pablo & Luisão; Marília Mendonça: Sentimento Louco; O Moço Loiro; Educação para o Trânsito; O Fantasma da Ópera; O Fiel e a Pedra; Maria Stuart; Floradas na Serra; Fronteiras do Desconhecido; Gabriela, Cravo e Canela; Gaivotas; Os Caça-Livros; Luna Caliente; Música ao Longe; Na Idade do Lobo; Nem Rebeldes, nem Fiéis; Velas de Sangue; Pic-nic Classe C; Antunes e Bandeira; João Pão; Juro que vi; A Idade da Loba; Labirinto; O Pátio das Donzelas; Casa de Pensão; Tudo Novo de Novo; Plantão de Polícia; Sangue Rebelde; Santa Marta Fabril S.A.|Santa Marta Fabril; Brava Gente; O Coronel e o Lobisomem; O Direito de Nascer; O Tirano; O Vento do Mar Aberto; O Tronco do Ipê; Quatro Homens Juntos; A Pedra do Reino; Expresso Brasil; Pecado de Mulher; Os Cupins; Aventuras do Didi; Rosa Baiana; Seu Quequé; Sinhá Boça|Luis Boça; Som & Fúria|Som e Fúria; Somos Todos Irmãos; Romance da Tarde; Ó Paí, Ó; Águias de Fogo; Novela das sete; Bom Dia Rio; A Sétima Bala; Vila Maluca; Alma de Pedra; Roda de Fogo; Cobras & Lagartos; Paiol Velho; Pastores da Noite; Participações de Aline; Novela das seis; Caso Verdade; Elenco de Tempos Modernos; O Papel das Histórias; Carrossel; Totalmente Sem Noção Demais; Universo Z; Juninho Play e Família; Reapertura; Segredos de Justiça; Fogo de Chão; A História Bêbada; Jerônimo, o Herói do Sertão; As Aventuras de Fujiwara Manchester; A Mulher da Sua Vida; Pais de Primeira; Até Que a Morte Nos Separe; Se Eu Fechar os Olhos Agora; Anatomia do Crime; Chapeuzinho de Todas as Cores; Os Chocolix; Clube da Anittinha; Bobolândia Monstrolândia; Palavras em Série; Senninha na Pista Maluca; Gigantes do Brasil; Aí Eu Vi Vantagem; Menino, Quem Foi Teu Mestre?; Os Roni; O Super Sincero; Guerras do Brasil.doc; Amor e Sorte; Um Crush em Milagres; Eu, a Vó e a Boi; Tempero Secreto; Meu Amigo Bussunda; Você Nunca Esteve Sozinha; Largados e Pelados Brasil; Últimas Férias; Vale dos Esquecidos; A História Delas; A Vida pela Frente; Rio Connection; As Aventuras de José e Durval; Sem Filtro; Estranho Amor; Sobre Nós Dois; Raul Seixas: Metamorfose Ambulante; Use Sua Voz; A Rainha da Pérsia; Luz; O Picapau Amarelo; O Som e a Sílaba; Ameaça Invisível; Anderson Spider Silva; A Magia de Aruna; Acampamento de Magia para Jovens Bruxos; Até Onde Ela Vai; Tarã; Cosme e Damião: Quase Santos; A Vida de Jó; Mari e as Marias; Até Onde Ele Vai; O Menino Maluquinho; Astronauta|Astronauta: Propulsão; Pipas; Habeas Corpus; E Agora, Quem Vai Ficar Com a Mamãe?; Jogada de Risco; Caçador de Marajás; O Senhor e a Serva; As Quatro Estações de Renato Russo; Mar Sem Fim; A Clínica; Ayô; Obsessão; Quem Matou PC Farias?; Democracia Corinthiana
mx_tv_br
+r Caldeirão com Mion; Encontro com Fátima Bernardes; É de Casa; Bom Dia Brasil; Jornal Hoje; Jornal da Globo; Conversa com Bial; The Noite; Topa Tudo por Dinheiro; Teleton; Bake Off Brasil; Esquadrão da Moda; Conexão Repórter; Primeiro Impacto; SBT Brasil; Chaves; Domingo Espetacular; Hoje em Dia; Jornal da Record; Câmera Record; Fala Brasil; O Melhor do Brasil; Power Couple; Rancho do Maia; Ídolos; CQC; Pânico na TV|Pânico na Band|Pânico; Jogo Aberto; Os Donos da Bola; Melhor da Tarde; TV Fama; A Tarde é Sua; Encrenca; Hermes e Renato; Angel Mix; Bambuluá; Sessão da Tarde; Tela Quente; Corujão; Domingo Maior; Supercine; Temperatura Máxima; Linha Direta; Você Decide; No Limite; The Voice Kids; PopStar; SuperStar; Dança dos Famosos; The Masked Singer Brasil|The Masked Singer; Casamento às Cegas; De Férias com o Ex; Estrela da Casa; Ilhados com a Sogra; Rio Shore; Amor & Sexo; Mestre do Sabor; Que Marravilha; Tempero de Família; Pesadelo na Cozinha
+e Bem Estar; Ana Maria Braga; Viola Minha Viola; Sr. Brasil; Metrópolis; Repórter Eco; Buzina do Chacrinha; Almoço com as Estrelas; Jovem Guarda; O Fino da Bossa; Chico Anysio Show; Perdidos na Noite; Domingo no Parque; Em Nome do Amor; Qual é a Música?; Namoro na TV; Viva a Noite; Domingo da Gente; Eliana; Tudo é Possível; Programa da Hebe|Hebe; Note e Anote; Programa da Eliana; Marília Gabriela Entrevista; De Frente com Gabi; Agora é Tarde; Custe o Que Custar; A Liga; Polícia 24h; Aqui Agora; Leitura Dinâmica; RedeTV News; Bola na Rede; Mega Senha; Quem Convence Ganha Mais; João Kléber Show; Eu Vi na TV; MTV Brasil; Top TVZ; Disk MTV; Beija Sapo; Rockgol; Furo MTV; Comédia MTV; VMB; Bem, Amigos!; Papo de Segunda; GNT Fashion; Que História É Essa, Porchat?; Multishow Ao Vivo; Troca de Família; Largados e Pelados Brasil; Soltos; Drag Race Brasil; Corrida das Blogueiras; Greg News; Planeta Extremo; Terra da Gente; Terra Viva; Santa Missa; Fala que Eu te Escuto; Show da Fé; Mundo Animal; Quintal da Cultura; Tamanho Família; Ding Dong; Show dos Famosos; Quem Quer Ser um Milionário?; Minha Mãe Cozinha Melhor que a Sua; Bora Brasil; Faustão na Band; 1001 Perguntas; Sensacional; Mariana Godoy Entrevista; Sabadou com Virgínia|Sabadou; Chega Mais; Tá na Hora; Circo do Tiru; Acerte ou Caia!; Programa Eliana; Batalha dos Confeiteiros; Canta Comigo; Dancing Brasil; Top Chef Brasil; Xuxa Meneghel; TV Xuxa; Xuxa no Mundo da Imaginação; Conversa Afiada; Estúdio i; Em Pauta; Cidades e Soluções; SPTV; RJTV; MGTV; Hora Um; Jornal da Band; Jornal da Cultura; Jornal da Manchete; Documento Especial; Cine Privê
+m Brazil's Next Top Model; Power Couple Brasil; A Voz do Brasil|Voz do Brasil|Hora do Brasil; The Noite com Danilo Gentili; Bake Off Brasil: Mão na Massa; A Casa; Queen Stars Brasil; Casamento às Cegas: Brasil; A Escolinha do Golias|Escolinha do golias; De Férias com o Ex Brasil; The Circle Brasil; Telecurso|Telecurso 2000; Club Nation; Casa dos Artistas; Band Kids; Luciana by Night; Fofocalizando; Clube do Capitão AZA|Capitão AZA; Alerta Nacional; De Férias com o Ex Caribe; Xuxa Park; Esse Artista Sou Eu; Nasce Uma Rainha; Diálogos com Mario Sergio Conti
+l Por Toda Minha Vida; SportsCenter Brasil|SportsCenter 3000; Show do Esporte; TVZ; Repórter Brasil; Provoca; O Maior Brasileiro de Todos os Tempos; Qual É o Seu Talento?; Muito Show; Praça da Alegria; Chupim; Jovem Pan Morning Show; Casseta & Planeta Urgente; Se Ela Dança, Eu Danço; SBT Repórter; Adotada; Canal Livre; Shark Tank Brasil; Os Pingos nos Is; Duelo de Mães; Quem Fica em Pé?; Programa do Porchat; Bom Dia & Companhia; The Four Brasil; Chef de Alto Nível; Popstars; Scrap MTV; Show do Tom; Sinal Livre; Mulheres Ricas; Hipertensão; Estação Globo; Os Velhinhos Se Divertem; Esporte Fantástico; Falando Francamente; Galpão Crioulo; GloboNews em Pauta; Globinho; Globo de Ouro; Globo Ecologia; Gazeta Esportiva; Gente Inocente; Meu Primeiro Baile; Tele Seriados; Mãe de Gravata; Mosaico Baiano; Show da Cidade; Show de Calouros; TV Kids; Sábado Animado; Tele Domingo; TJ Brasil|Telejornal Brasil; TV Verdade; Ratinho Livre; Programa do Gugu|Escolinha do Gugu; Programa de Domingo; Record News Brasil; Record News São Paulo; RedeTV! Esporte|RedeTV Esporte Minas; Repórter Record Investigação|Repórter Record; Bom Dia São Paulo; Intercine; Uni Duni Tê; Vídeo Game|Video Game Verão; Zás Trás; É Tudo Improviso; Acampamento de Férias; Arena SBT; Jornal do SBT; Jornal da Manhã; Band Mania; Bronco; Clube da Alegria; Se Liga Bocão; Senpai TV; Operação Mesquita; O céu é o limite; SBT Notícias; Sociedade Anônima; A Festa É Nossa; Gugu; RBS Notícias; BestShop TV; Sabadaço; Nada Além da Verdade; A Turma do Didi; Brasileiros; Clodovil em Noite de Gala; Chico Total; Café com Jornal; Você na TV; Satiricom; SBT Folia; SBT Manhã; Show Maravilha; Politicamente Incorreto; No Ar com André Henning; Multi Tom; GloboNews em Ponto; Pra Ganhar É Só Rodar; BBQ Brasil: Churrasco na Brasa|BBQ Brasil; Adnight Show; Show do Kibe; Zapping; Entubados; Corre e Costura com Alexandre Herchcovitch; Doris para Maiores; CNN Tonight|CNN Tonight Brazil; Alerta com Sikêra Jr; Luana é de Lua; Bahia Meio Dia; BATV|BATV 1ª Edição; Clodovil; Se Joga; Devotos Mirins Show; Bahia Rural; Em Família com Eliana; Let Love; DominGOL com Benja; À Prioli; SuperPoc; Globo Shell Especial; Patati Patatá; Clodovil Frente e Verso; Manchete Shopping Show; Mari e as Marias; The Cut Brasil; Ideias à Venda; Kajuru Sob Controle; Brasil Pandeiro; TV Zona; Comédia SBT; Lorelive; Mega Sonho; Fronteiras do Desconhecido; Desafio em Dose Dupla; Aventuras do Didi; Romance da Tarde; Bom Dia Rio; Caso Verdade; Academia de Drags; CNN Líderes; CNN Séries Originais; Um Crush em Milagres; Sobre Nós Dois
mx_marca_br
+r Caixa Econômica; C6 Bank|C6; PagBank|PagSeguro; Ponto Frio|Ponto; Havan; Topper; Kichute; Bamba; Vulcabras; Antarctica; Bohemia; 51|Cachaça 51; Mate Leão|Matte Leão; Brasil Cacau; Tostines; Aymoré; Panco; Pullman; Wickbold; Seven Boys; Elegê; Camponesa; Catupiry; Tirolez; Polenghi; Quatá; Prato Fino; Kicaldo; Kitano; Caravelas; Guarani; Caboclo; Fugini; Elefante; Pomarola; Cica; Soya; Liza; Vila Velha; Qualy; Doriana; Renata; Adria; Dona Benta; Santa Amália; Dori; Embaré; Juquinha; Paçoquita; Santa Helena; Fofura; Torcida; Elma Chips; Yopa; Kibon; Jundiá; Chicabon; China in Box; Madero; Coco Bambu; Casa do Pão de Queijo; Rei do Mate; Oggi; Chiquinho; Bacio di Latte; TAM; BRF; Usiminas; CSN; Suzano; Klabin; Braskem; Cemig; Copel; Sabesp; Light; Vivo; Oi; SBT; Record; Band; RedeTV!; Abril; Folha; Estadão; UOL; Loggi; QuintoAndar; Enjoei; Dafiti; Netshoes; Centauro; Kabum; Terabyte; Pichau; Multilaser|Multi; Semp|Semp Toshiba; Philco; Mueller; Lorenzetti; Tigre; Amanco; Deca; Docol
+e Votorantim; Brinox; Marinex; Nadir Figueiredo; Duralex; Bombril; Assolan; Minuano; Limpol; Veja; Brilhante; Tixan; Urca; Qboa; Candura; Pinho Sol; Pinho Bril; Bom Ar; SBP; Neve; Personal; Mili; Francis; Monange; Risqué; Impala; Colorama; Dailus; Embelleze; Novex; Skala; Salon Line; Niely; Leite de Rosas; Leite de Colônia; Minancora; Hipoglós; Doril; Neosaldina; Dorflex; Engov; Eno; Sonrisal; Biotônico Fontoura; Cimed; Droga Raia; Pacheco; São João; Grow; Gulliver; Bandeirante; Tectoy; Busscar; Volare; Ipiranga; Ultragaz; Liquigás; Unidas; Cometa; Itapemirim; Assaí; Atacadão; Extra; Zaffari; Guanabara; Prezunic; Mateus|Mateus Supermercados; Muffato; Angeloni; Bistek; BH|Supermercados BH; Savegnago; Tenda; Unimed; Hapvida; Amil; SulAmérica; Porto Seguro|Porto; Mobly; Suvinil; Coral; Chilli Beans; Vivara; H.Stern; Imaginarium; Uatt; Le Postiche; Saraiva; Livraria Cultura; Vila Romana; Triton; Aramis; Hope; Zorba; Duloren; Valisere; Trifil; Hang Loose; High Company; XP|XP Investimentos; BTG|BTG Pactual; Safra; Sicredi; Sicoob; Banrisul; Banco Pan|Pan; Banco Original; Neon; Will Bank; Hotmart; RD Station; Wizard; CCAA; CNA; Fisk; Cultura Inglesa; Objetivo; Anhanguera; Estácio; Smart Fit; Bluefit; CVC; Hurb; 123 Milhas; Multiplan; Cyrela; MRV; Gafisa; Odebrecht; Camargo Corrêa; Andrade Gutierrez; Correios; Loteria Federal; Embrapa; Fiocruz; Butantan; Chocolates Pan; Nescau; Leite Moça; Farinha Láctea; Mucilon; Sustagem; Sazón; Arisco; Hemmer; Cepêra; Oderich; Bordon; Anglo; Coqueiro; Gomes da Costa; Robinson Crusoé; Red Nose; Integralmédica; Max Titanium; Probiótica; Baly; TNT; Extra Power; Guaraviton; Guaraviva; Dafruta; Sufresh; Ades; Do Bem; Bonafont; Minalba; Indaiá; São Lourenço; Kaiser; Original; Petra; Conti; Cerpa; Miolo; Salton; Garibaldi; Chalise; Sangue de Boi; Quinta do Morgado; Pérgola; Cantina da Serra; Corote; Dreher; Catuaba Selvagem; Pitú; Leblon; Sapupara; Seleta; LATAM Airlines Brasil; Maybelline; Gol Linhas Aéreas Inteligentes; Itaú Unibanco; Pall Mall; Nielsen Holdings|IBOPE Nielsen Online; Taurus Armas|Taurus Armas S.A.|Forjas taurus s.a.; Novonor|Novonor S.A.; Lazard; Volkswagen Brasil|Volkswagen do Brasil; Fábrica Nacional de Motores; CNH Global; CENCOSUD; Vogue; Copersucar; Ford do Brasil|Ford Brasil; Grupo Abril
+m Aracruz Celulose|Aracruz Celulose SA; Itaúsa|Grupo Itaúsa; Banco Safra|Safra Investimentos; Marfrig|Grupo Marfrig|Group Marfrig; Travelex; Banco Santander; GPA; Grupo Ultra; Telefônica Brasil|Telefônica Vivo; MRV Engenharia; Motiva; International Vale Tudo Championship; TIM Brasil; Grupo EBX; Mascarello; Natura &Co; Oriental Brewery; Brasil Telecom; Comgás; Rossi; Brasil Kirin; Cielo|Cielo S.A.; Synergy Group; JBS USA; Tecnologia Automotiva Catarinense; Embratel; Grupo Petrópolis|Cervejaria Petrópolis; Unibanco; Aeromot|Grupo Aeromot|Aeromot Indústria; Coppel|Lojas coppel; B2W Digital; Renault Geely do Brasil; Embraco; Rossi Residencial|Rossi Residencial S.A.; Fibria|Fibria S.A|Fibria Celulose S.A; Cutrale; Telecomunicações Brasileiras S.A.; Grupo Folha; Banco Palmas; Dommo Energia; Hypera Pharma; Bradespar|Bradespar S.A; Rappi; Banco do Nordeste; Cachaça Sapucaia|Sapucaia Velha|Cachaça Quizumba; Brasinca; National Beef Packing Company; Grupo Casas Bahia; Neobus; Suzano Papel e Celulose|Suzano S.A.; Frateschi Trens Elétricos; SLC Agrícola; Kolynos; Dexco|DEXCO S.A.; Rede; Tagima; Banco Real; Crowley Broadcast Analysis|Crowley Broadcast; Mover Participações|Mover Participações S.A.; General Motors do Brasil; Jungle Fight; Global Village Telecom; Aero Bravo; Romi S.A.; Banco de Brasília; Sercomtel|Sercomtel Participações S/A; CAIO Induscar|Induscar; Tonante; Telemig Celular; Pasadena Refinery System Inc; Sodimac; Projeto Jari; Banco HSBC|HSBC Brasil; Grupo Silvio Santos; Koni Store; Cogna Educação; Lojas Riachuelo; Hopi Hari|Hopi Night; Easy Taxi; Copag; Technos; JPX; Embratel Star One; Indústrias Reunidas Fábricas Matarazzo|Indústrias Matarazzo; Agência Estado; Minerva Foods|Minerva S.A.; Thamco; Cartão Elo; Estaleiro Atlântico Sul; Paradise Indústria Aeronáutica; Playtronic; RD Saúde; Prológica; Banco Nacional|Banco Nacional S/A; Albras; Athleta; Assaí Atacadista; Inter&Co; Axia Energia Nordeste; Bradesco Seguros; Banco BV|Banco Votorantim; Aperam South America; Camargo Corrêa Desenvolvimento Imobiliário; St. Pauli Girl; Mister Pizza; XMobots; Tecumseh Products; Traffic; SulAmérica Seguros; Nuclebrás Equipamentos Pesados; IBOPE|IBOPE Mídia; Royal Baking Powder Company|Fermento Royal; Iochpe-Maxion|Amsted-Maxion; Prumo; IRB; Grupo Bandeirantes de Comunicação|Grupo Bandeirantes; Itautec|Itautec Philco; ISA Energia; Banco Alfa|ALFA INVEST; Positivo Tecnologia|Positivo Informática; BAT Brasil; Microdigital Eletrônica; Grupo RBS; F União|F45 União; F Independência; Flaskô; Audi Brasil; Aeroálcool; Grupo Caoa; Lloyd Brasileiro|Loide Brasileiro; Mitsubishi Motors Brasil; Vibra Energia; ACS Aviation; BRMalls; Banco BMG; Embrafilme; Livraria do Globo; Lojas Muricy; Spcine; SIATT; Carro do ovo; Grupo Carrefour Brasil
mx_podcast_br
+r Inteligência Ltda|Inteligência Limitada; Venus|Vênus Podcast; Ciência Sem Fim; Quem Pode, Pod; Caso Evandro|O Caso Evandro; Café com Crime; Jovem Nerd; MRG; 99Vidas; Um Milkshake Chamado Wanda; É Nóia Minha?; Petit Journal; Angu de Grilo; História Preta; Vinte Mil Léguas; Tempo Quente; Collor Versus Collor; Ucast
+e Charla Podcast|Charla; Cortes do Flow; Denílson Show; Pânico; Programa Pânico; Respondendo em Voz Alta; Bubblegum; Cara a Tapa; Papagaio Falante; Barbacast; Achismos; Groselha Talk; À Deriva Podcast|À Deriva; Os Três Elementos; Quinta Misteriosa; Fábrica de Crimes; 1001 Crimes; Assombrado; Não Ouvo; Decrépitos; Poddar; Pod Dar Prado; PodPeople; IronBerg Podcast|Ironberg; Monster Cast; Lutz Podcast|Lutz; Jota Jota Podcast; Excepcionais; Kritikê; Brasil Paralelo; Conversa Paralela; Tricô de Pais; Meteoro; Boa Noite Internet; Autoconsciente; Hoje no TecMundo; Tecnocast; Hipsters Ponto Tech; Copiô, Parente; Budejo; Ponto de Partida; Viracasacas; Lado B do Rio; Revolushow; Desce a Letra; Maré Alta
mx_tecnico
+r Vanderlei Luxemburgo|Luxemburgo|Luxa; Rogério Ceni|Ceni; Abel Braga|Abelão; Celso Roth; Fábio Carille|Carille; Fernando Seabra; Odair Hellmann; Roger Machado; Luis Zubeldía|Zubeldía; Hernán Crespo; Gabriel Milito; Pedro Caixinha; Jair Ventura; Lisca; Vagner Mancini|Mancini; Enderson Moreira; Guto Ferreira; Argel Fucks; Adilson Batista; Ney Franco; Caio Júnior; Tiago Nunes; Barbieri|Maurício Barbieri; Sylvinho; Cristóvão Borges
+e Eduardo Baptista; Marcelo Oliveira; Cléber Xavier; António Oliveira; Massimiliano Allegri; Simone Inzaghi; Diego Maradona; Roberto Mancini; Erik ten Hag; Rúben Amorim; Carlos Queiroz; Fernando Santos; Franz Beckenbauer; Pia Sundhage; Arthur Elias; Emily Lima; Vadão; René Simões; Falcão; Candinho; Geninho; Antônio Lopes; Valdir Espinosa; Lula; Nelsinho Baptista; Hélio dos Anjos; Givanildo Oliveira; PC Gusmão; Andrade; Jorginho; Zé Ricardo; Marcelo Cabo; Claudinei Oliveira; Thiago Carpini; Rafael Guanaes; Mozart; Fábio Matias; Fabián Bustos; Martín Anselmi; Davide Ancelotti
mx_goleiro
+r Rogério Ceni|Ceni; Victor; Bruno; Rossi; Santos; John; Rafael; Manga; Ronaldo Giovanelli|Ronaldo; Velloso; Carlos Germano; Helton; Gomes|Heurelho Gomes; Doni; Fernando Prass|Prass; Danrlei; Vanderlei; João Paulo; Tiago Volpi|Volpi; Jandrei; Jailson; Sidão; Muralha|Alex Muralha; Felipe; Cavalieri|Diego Cavalieri; Fernando Henrique; Walter; Ivan; Lomba|Marcelo Lomba; Neto
+e Paulo Victor; Bravo|Claudio Bravo; Mendy; Bounou|Bono; Livakovic; Franco Armani; Agustín Marchesín; Rodolfo Rodríguez; Rulli; Lelê; Lorena; Andréia Suntaque; Waldir Peres; Carlos; Acácio; Gato Fernández|Gatito Fernández|Gatito; Clemer; Muriel; Lauro; Renan; Magrão; Harlei; Aranha; Douglas Friedrich; Marcos Felipe; Léo Jardim; Carlos Miguel; Matheus Donelli; Gabriel Brazão; Lucas Perri|Perri; Cleiton; Anthoni; Sergio Rochet|Rochet; Agustín Rossi
es_atletasbr
+r Janeth; Maria Lenk; Lorrane Oliveira; Júlia Soares; Laís Souza; Pâmela Rosa; Karen Jonz; Rodrigo Koxa; Lucas Chumbo; Júnior Cigano|Junior dos Santos; Adriana Araújo; João Derly; Felipe Kitadai; Érika Miranda; Fabi; Macris; Carol; Ana Paula; Márcia Fu; Adriana Behar; Shelda; Alison Cerutti|Alison Mamute; Ágatha
+e Bárbara Seixas; Larissa França; Juliana Silva; Talita; Bruno Prada; Fernando Fernandes; Marílson Gomes dos Santos; Rosângela Santos; Ana Cláudia Lemos; Vitória Rosa; Paulo André; André Brasil; Verônica Hipólito; Jerusa Geber; Doda|Doda Miranda; Hugo Hoyama; Gustavo Tsuboi; Bruna Takahashi; Milena Titoneli; Marcus D'Almeida|Marcus Vinicius D'Almeida; Ane Marcelle; Laura Pigossi; Thiago Monteiro; Thiago Wild; Niege Dias; Carlos Alberto Kirmayr; Anderson Varejão; Leandrinho; Nenê; Tiago Splitter; Marcelinho Huertas; Alex Garcia; Raulzinho; Gui Santos; Bruno Caboclo; Cristiano Felício; Marquinhos; Marcelinho Machado; Wlamir Marques; Amaury Pasos; Rosa Branca; Ubiratan; Érika de Souza; Clarissa dos Santos; Kamilla Cardoso; Damiris Dantas; Falcão; Manoel Tobias; Vander Carioca; Lenísio; Ferrão; Tiago; Pito; Amandinha; Cacá Bueno; Felipe Nasr; Lucas Di Grassi; Bruno Senna; Nelsinho Piquet; Alexandre Barros; Eric Granado; Diogo Moreira; Isabel Swan; Fernanda Oliveira; Ana Barbachan; Isabel Clark; Jaqueline Mourão; Lucas Pinheiro Braathen|Lucas Braathen; Edson Bindilatti; Nicole Silveira; Duda Amorim; Alexandra Nascimento; Ana Paula Rodrigues; Bruna de Paula; Thiagus Petrus; Maik Santos; Chana Masson; Maria Eduarda Alexandre; Barbara Domingos|Babi Domingos; Ingrid Oliveira; Giovanna Pedroso; Kawan Pereira; César Castro; Juliana Veloso; Hugo Parisi; Felipe Lima; João Gomes Júnior; Maria Fernanda Costa|Mafê Costa; Gabrielle Roncatto; Bia Dizotti|Beatriz Dizotti; Nicolas Oliveira; Rogério Romero; Edvaldo Valério; Carlos Jayme; Mequinho; Rafael Leitão; Krikor Mekhitarian; Luis Paulo Supi|Supi; Pelé|Rei Pelé; Ronaldinho Gaúcho|Ronaldinho; Bebeto|Bebeto Tetra; João Havelange; Leandro Barbosa|Leandro Mateus Barbosa; Nenê Hilário|Maybyner rodney hilário; Preguinho; Sérgio Dutra; Dante Amaral; Marcelo Bordon; Murilo Endres; Marcelo Huertas; Thaísa Daher; André Sá|André Rezende Sá; Hortência Marcari; Robert Falkenburg; Rosamaria Montibeller; Wallace de Souza; Camila Brait; Teliana Pereira; Fernando Scheffer|Fernando Muhlenberg Scheffer; Jorge Paulo Lemann; Lucas Saatkamp; Natália Pereira; Adenízia da Silva|Adenízia|Adenízia Silva; Leandro Vissotto; Marcos Daniel; Thiago Seyboth Wild; Ana Carolina; Marcelo Demoliner; Rogério Dutra Silva; Tandara Caixeta; Marcelo Chierighini; Jaqueline Carvalho|Jaqueline de Carvalho; Raul Neto|Raulzinho Neto; Janeth Arcain; Ricardo Mello; Arthur Nory Mariano; Rafael Matos; Bruno Lins|Bruno Lins Tenório; André Domingos; André Nascimento; Arnaldo Cezar Coelho|Arnaldo césar coelho; Marianne Steinbrecher|Steinbrecher; Ana Paula Henkel|Ana Paula Connelly; Mauro Vinícius da Silva; Carlos Honorato|Carlos Eduardo Honorato; Edson Barboza; Ágatha Bednarczuk; Fabiana Alvim; Lucimar Moura; Murilo Fischer|Murilo Antoniobil Fischer; Helen Luz; Walewska; Algodão; Paulo Leminski|Leminski|Paulo Leminski filho; Jaqueline Silva; Renzo Gracie; Feijão; Ruy de Freitas; Franco Ferreiro; Tomás Behrend; Renato Moicano|Renato Alves Carneiro; Lucas Nogueira; Alexandre Pantoja|Alexandre Pantoja Passidomo; Lipe Fonteles; Júlia Bergmann; Evandro Guerra; Thiago Alves; Jaime Oncins; Alexandre Gemignani; Maria Altheman; Fernandinha; Edson Bispo; Alberto Marson; Rafael Hettsheimeir; Nilton Pacheco; José da Conceição; Ronaldo Jacaré; Shelda Bedê; Adrianinha; Kelly Santos; Éverton Lopes; Geisa Coutinho; Almir Júnior; Lorenne Teixeira; Bethe Correia; Mosquito; Anderson Rodrigues; Cássio Motta; Fernando Romboli; Luciano Corrêa|Luciano Correia; Thomaz Koch|Thomas Koch; Adriana Santos; Sandro Viana; Édson Luciano|Édson Ribeiro|Edson Luciano Ribeiro; Thiago Silva; Waldemar Blatkauskas; Éder Carbonera; Mitsuyo Maeda|Eisei Maeda|Otávio Maeda; Sassá; Antônio Silva; Paulo Thiago; Roberta Ratzke; Carol Albuquerque; Ingrid Gamarra Martins; Flávio Saretta; Macris Carneiro; Ingrid de Oliveira; Mackenzie Dern|Mackenzie Lynne Dern; Franciela Krasucki; Felipe Meligeni Alves|Felipe Alves|Felipe Meligeni; Thaíssa Presti; Marco Pigossi; Tay Melo; Tristan da Silva; Paula Gonçalves; Thiago Marreta; Guilherme Guido|Guilherme Augusto Guido; Ana Beatriz Correa; Bebeto de Freitas; Aldemir da Silva Junior; Gabriel Gonzaga|Gabriel Gonzaga-Nogueira; Arnaldo da Silva|Arnaldo Oliveira; Moysés Blás; Luiz Alberto de Araújo; Isabel Salgado|Isabel do Vôlei; Fritz; Virna Dias; José Carlos Moreira; Cláudio Roberto Souza; Giant Silva; Luiz Mattar|Luís Mattar; Silvinha; Carlos Prates; Waldir Boccardo|Waldir Geraldo Boccardo; Valeska Menezes; Ricardo Arona; Marquinhos Abdalla; Rodrigão; William Arjona; Andressa de Morais; Graciete Santana; Vítor Hugo dos Santos; Yago dos Santos; Johnny Walker; Natália Araújo; Leonardo de Deus|Leonardo Deus; Bárbara Timo; Tainara Santos; Nyeme Costa; Ana Cristina; Jucilene de Lima; Orlando Luz; Vitor Faverani; Sanderlei Parrela|Sanderlei Claro Parrela; Rafael Andriato; Luciano Pagliarini; Alfredo da Motta; Carlos Arthur Nuzman|Carlos Artur Nuzman; Cláudia Monteiro; Affonso Évora|Afonso azevedo évora|Affonso Azevedo Évora; Carlos Kirmayr|Carlos Alberto Kyrmair; Carlos Chinin; Renê Weber; Maria Portela; Fábio da Silva; Marcus Vinícius Dias; Sucar|Antonio Salvador Sucar; Roger Gracie|Roger Gracie Gomes; Massinet Sorcinelli; Geisa Arcanjo|Geisa Rafaela Arcanjo; Scott Machado|Michael Scott Machado; Vítor Benite|Vitor Alves Benite; Maria Elisa; Érika Coimbra; Sidão; Pedro Rizzo|Pedro Augusto Rizzo; Iziane; Talita Antunes; Diego Lopes; Nanda Alves|Maria Fernanda Alves; Royler Gracie; Carlos Gracie; Augusto Lima|Augusto César Lima; Amauri Ribeiro; João Menezes; Diego Brandão; Eliane Martins; Gabi Garcia; Yolande Mabika; Wilson Reis; Jaílma de Lima; Gabriel Santos; Maria Laura Almirão; Rafael Macedo; Rosemar Coelho Neto; John Lineker; Letícia Oro Melo; Taciana Lima; Wagner Domingos; Gabriela Cé|Gabriela Vianna Cé; Flávia Oliveira; Larissa Oliveira; Vanessa Chefer|Vanessa Chefer Spínola; Victor Penalber
+m Esmeralda Garcia; Wanda dos Santos; Guilherme Clezar; João Batista da Silva; Fernanda Berti; Marcus Mattioli|Marcus Laborne Mattioli; Samuel Fuchs; Braz; Tiago Fernandes; Roseli Gustavo; Mahau Suguimati|Mahau Camargo Suguimati; Aída dos Santos|Aida Santos; Marta Sobral; Conceição Geremias; Elisângela Adriano|Elisangela Maria Adriano; Alessandra; Jatyr; Fernando Brobró; Leandro Cunha; Lilian; Zaine; Branca; Robenilson de Jesus; Jorge Fernandes; Ricardo Almeida; Rogério Minotouro|Rogério Nogueira|Antônio Rogério Nogueira; Lucimara Silvestre|Lucimara Silva; Fabiana Beltrame; Ruth de Souza; Pedro Munhoz; Sertão; Carol Meligeni|Carolina Meligeni; Thiago André; Léo Meindl; Alex Oliveira; Brandonn Almeida; David Moura; Douglas Lima; Edinanci Silva|Ednanci Silva; Joelma Sousa; Luciana Alves dos Santos; Lucimar Teodoro; Leonardo Gonçalves; João de Lucca; Júlio César de Oliveira; Guilherme Schimidt; Diana Alecrim; Cláudia Gadelha; Alice Wegmann|Alice Wegmann Corrêa; Rousimar Palhares; Kléber Ramos; Karin Rodrigues; Júlio Silva; Lucas Prado; Cyro Delgado|Cyro Marques Delgado; Daniel Melo; Gregolry Panizo|Gregory Panizo; João Gabriel Schlittler|Schlittler|João Schlitter; Mariana Silva; Maíla Machado|Maila Paula Machado; Sérgio Macarrão|Sérgio Toledo Machado; Larry Taylor; Julião Neto; Thales Leites; Magno Nazaret; Josiane Tito; Marcelo Garcia; Leila Sobral; Myke Carvalho|Michel Carvalho; Cintia Tuiú|Cíntia Santos|Cíntia dos Santos; Vanessa Menga; Cláudia Pastor; Raphael Assunção; Claudinha; Renato Sobral; Marquinhos Vieira; Elisângela Oliveira; Rafael Luz|Rafael Freire Luz; Nilson Andrè; Hilma Caldeira|Hilma Aparecida Caldeira; JP Batista; Patrícia Medrado|Patrícia Summers Medrado; Clemilda Fernandes|Clemilda Fernandes Silva; Victor Mirshawka; Charles Chibana|Charles Koshiro Chibana; Caio Borralho; Matheus Santana; Mauro Ribeiro; Nilceu Aparecido dos Santos|Nilceu dos Santos; Jean Silva; Georginho de Paula; Ricardo Hocevar; Raphael Vieira; Thomas Almeida; Lívia Renata Souza; Alexandre Simoni|Alexandre Torres Simoni; Marcos Pezão; Zuluzinho; Anderson Henriques|Anderson Freitas Henriques; Fabiana Moraes; Alessandra Resende|Alessandra Nobre Resende; Pampa; Giullia Penalber; Erick Silva; Evangelista Santos; Evelyn dos Santos; Vicente Luque; Márcia Malsar; Lúcia Teixeira; Laila Ferrer; Alana Maldonado|Alana Martins Maldonado; Fernanda Borges|Fernanda Raquel Borges; Érica Sena; Didi Louzada; Vinícius Rangel; Álvaro Filho; Júlia Kudiess; Paulo Roberto Paula; Jennifer Maia; Patrícia Amorim|Patrícia filler amorim; Allan do Carmo; Guilherme Cobbo; Roberto Jabali; Roberto Pinheiro; Ryan Gracie; Cristina Pîrv; Pedro Solberg; Moncho Monsalve; Pedro Cunha; Alex Diniz|Alex Correia Diniz; Kléberson Davide; Edvar Simões; Hermes França; Marco Ruas; Paulo Carvalho; Fabíola; Osmar dos Santos; Pri Daroit; Luiz Azeredo; Izabela da Silva; Natasha Ferreira; Marcelo Zormann; Ronald Julião; Carlos Diego Ferreira|Diego Ferreira; Elizabeth Müller; Guilherme Giovannoni; Lucas Dias|Lucas Dias Silva; Joedison Teixeira; Augusto Sakai; Rani Yahya|Rani Ahmad Yahya; Wilson Bombarda; Luiz Altamir Melo; Ida Álvares|Ana Margarita Alvares; André Ghem; Daynara de Paula; Francisco Trinaldo; Altobeli da Silva; Fernanda Nunes; Janina Conceição; Jussier Formiga|Jussier da Silva; Silvânia Costa; Joana Neves; Paulo Orlando|Paulo Roberto Orlando; Raquel da Silva; Ricardo Acioly; Felipe Bardi; Ketlen Vieira; Elizeu Zaleski dos Santos; Gabriel Constantino|Gabriel Oliveira Constantino; Mário Sabino Júnior; Polyana Viana; Virna Jandiroba; Tatiane Raquel da Silva; Breno Correia|Breno Martins Correia; Jean Luc Rosat; Juliana dos Santos|Juliana Santos; Léo Santos; Amanda Ribas; Gabriela Chibana; Amanda Lemos; Rui; Letícia de Souza|Letícia Cherpe; Adriano Martins|Adriano Soares Martins; Luciana Mendes; Thales Hoss; Bruno Mendonça|Bruno Mendonça Silva; Vítor Ribeiro; Rafael Cavalcante|Rafael Feijão; Armando Vieira; Ana Richa; Marcia Narloch; Emil Rached|Emil Assad Rached; Janildes Fernandes|Janildes Fernandes Silva; Eleonora Mendonça; Deborah Colker|Débora colker; Basílio de Moraes Júnior|Basilio Morais Júnior; Murilo Becker; Flávio Cardoso; Fernando Silva; Ana Tiemi|Ana Tiemi Takagui; Fabiano Peçanha; Caio Torres; Marcelo Elgarten; Natasha Farinea; Marcus Toledo; Edison Mandarino|José Edson Mandarino|José Edison Mandarino; Diego Nunes|Diego Torresean Nunes; Karla; Paulo Filho; Joyce Silva; Joice Rodrigues; Hudson de Souza; Jean Jacques Machado; Eronilde Araújo; Hermann Friese; Rafael Redwitz; Menon; Palmira Marçal; Murilo Rua; Darlan Souza; Nádia Colhado; Vanda Gomes|Vanda Ferreira Gomes; João Gonçalves Filho; Antonio Carlos Júnior; Natália Silva; Arlene Xavier; Felipe Arantes|Felipe Sertanejo|Felipe Medeiros Arantes; Valter Walker; Guilherme Caribé; Larissa Pacheco|Larissa Moreira Pacheco; Isabela Ramona; Raoni Barcelos; Rolando Ferreira|Rolando Ferreira Junior; Allan Nascimento; Flávia de Lima; Bruna Farias; Caio Souza; André Galvão; Patricia Bevilacqua; Cézar Ferreira|Cézar Mutante|Cézar "Mutante" Ferreira; Christian Lindell; Rafael Carvalho; Michel Borges; Francisco Costa; Fernandão; Alex Pombo; Rafael Buzacarini|Rafael Augusto Buzacarini; Eric Takabatake; Graciele Herrmann|Gracielle Herrmann|Graciele Herrmann Amaral; Henrique Rodrigues; Juan Nogueira; Patrick Lourenço; Gleison Tibau; Janelson Carvalho; Johnny Eduardo; Nelson Aerts; Mário dos Santos Júnior; Serginho Moraes; Rômulo Arantes; Eduardo de Deus; Patrick Teixeira|Patrick Alen Teixeira; Bernardo Gomes|Bernardo Oneto Gomes; Daiene Dias; Daniela Polzin; Duda Yankovich|Duda Janković; João Vítor de Oliveira; Alan Souza; Tiffani Marinho|Tiffani Silva; Marina Rodriguez|Marina Alcalde Rodriguez; Norma Dumont; Ana Carolina Azevedo|Ana Azevedo; Simone Ferraz|Simone Ponte Ferraz; Keno Machado|Keno Marley Machado; Iuri Alcântara; Tabatha Ricci; Joana Costa|Joana Ribeiro Costa; Léia Silva; Alan Patrick; Michel Prazeres; Paulão Moreira; Karen Rocha|Karen Gustavo Rocha; Gisele de Oliveira; Roseli Feitosa|Roseli Amaral Feitosa; Andressa Fernandes; Cássio Freitas; Juciely Barreto; Fabiane Hukuda|Fabiane Mayumi Hukuda; Otávio Bulgarelli|Otávio Didier Bulgarelli; Amanda Francisco; Jessé de Lima|Jessé Lima; Luiz Carlos Flores; Antônio Nascimento; Claudia Chabalgoity; Michelle Pavão; Monique Pavão; Mário Sperry; Angela Park; Jucimara; Jefferson Sabino|Jefferson Dias Sabino; Wanderley Magalhães Azevedo; Ewerton Teixeira; Hélio Rubens; Wallid Ismail; Chuca; Jailton Almeida; Renata Ribeiro; Renan Problema|Thalles Renan Ferreira; Tássia Carcavalli; Jonathan Tavernari; Israel; Marcos Hocevar|Marcos Rudolfo Hocevar; Adilson Nascimento; Silvia Gustavo; Gabriel Bonfim; Cláudio Heinrich|Cláudio Heinrich Meier; Kátia Lopes; Sônia Benedito; Renato Seabra|Renato Martins Seabra; Uênia Fernandes; Rafael Natal; Gérson Victalino; Shirlen Nascimento; Marlon Sandro; Patrícia Teixeira|Patricia Teixeira Ribeiro; Marcel de Souza; Rodrigo Gracie; Dudu Dantas; João Paulo Bravo; Washington Silva; Mário Hermes; Carioquinha; Henrique Martins; Théo Lopes; André Sergipano; Gideoni Monteiro; Tatiane Pacheco; Juliana Lima; Roxane Vaisemberg; Thiago Simon|Thiago Teixeira Simon; Vânia Ishii; Alexandre Ribeiro; Dirceu Pinto; Jorge Édson; Aline Leone dos Santos; Badalhoca; Ary Façanha de Sá; Katsuhico Nakaya; Bruna Honório; Fernando Kreling; Cristiane Parmigiano|Cristiane Rebizzi Parmigiano; Denílson Lourenço; Domingos Maracanã|Domingos Neto Lampariello; Douglas Chiarotti; Leonardo Demétrio; Fernando Roese; Fábio Maldonado; Rochele Nunes|Rochele Jesus Nunes; Flávio Gualberto; Givaldo Barbosa; Henrique Barbosa; Luiz Cané|Luis Cane; Ariane Lipski; Thiago Tavares; José Carlos Souza; José Sylvio Fiolo; Jorge Patino Macaco|Jorge Luis Patino; Kron Gracie|Kron Stavik Gracie; Kely Fraga|Kely Kolasco Fraga; Lucas Salatta; Luiz Lima; Marcos Galvão; Marcus Vinícius Freire; Mauro Menezes; Luis Henrique; Eduardo Barbosa|Eduardo Katsuhiro Barbosa; Ricarda Lima|Ricarda Barbosa Lima; Rodolfo Vieira|Rodolfo Vieira Srour; Rony Jason; Rodrigo Castro; Roan Carneiro; Sandra Suruagy; Soraya Vieira Telles; Talmo Oliveira; Teófilo Ferreira; Vinny Magalhães; Nicolas Sessler|Nicolas Mariotto Sessler; Daniel Hernandes|Daniel Andrey Hernandes; Maria Cipriano; Danielle Zangrando|Daniele Zangrando; João Rafael Ferreira; Fabiana Sugimori; Viviane Jungblut; Joana Cortez; Paula Borgo|Ana Paula Borgo; Marcos Macedo|Marcos Antônio Macedo; Lutimar Paes; Mario Yamasaki; Mário Júnior|Mario Pedreira Junior; Samory Uiki; Ricardo Fischer; Rosicleia Campos|Rosicléia Cardoso Campos; Roseli Machado; Murilo Sartori; José Fernando Ferreira; Chayenne da Silva; Sérgio Sasaki; Valdiléia Martins; Gustavo Heide; Ana Vitória Magalhães; Felipe Gomes; Maria José Alves|Maria J. Alves; Manuella Lyrio|Manuella Duarte Lyrio; Renan Buiatti; Aram Boghossian; Soraia André|Soraia André César; Kátia Regina Santos; Francimar Barroso; Odirlei Pessoni; Ana Flávia Sanglard; Andrea Vieira; Ítalo Manzine; Isac Santos|Isac Viana Santos; Warlley Alves|Warlley Alves Andrade; Bibiano Fernandes; Andréia Laurence; Leandro Prates Oliveira; Gesias Cavalcante|Gesias Cavalcanti; Cláudia Bueno; Sylvio de Magalhães Padilha|Sylvio Padilha; Roberto Lopes; Ronald Barnes|Ronald Winston Barnes; Carlos Fernandes; Danilo Marcelino; Franciele; Fernando de Almeida; Flávia Delaroli|Flávia Delaroli Cazziolato; Fernanda Beling|Fernanda Nevez Beling; Riad Ribeiro; Sueli Pereira dos Santos; Simone Pontello|Pontello; Nezinho dos Santos|Welington dos Santos; Grazy; Regiane Bidias; Renan Ferraro; Renan Correa; João Lucas Reis da Silva; Melquizael Costa; Willy Seewald; Luana Santos; Micaela; Michel Augusto; Rubinho Valeriano|Rubens Valeriano Donizeti|Rubens Donizete Valeriano; Samara Almeida; Alessandro Costa; Vinicius Oliveira; Ratto; Tallison Teixeira; Suelen Pinto; Suelle Oliveira; Marcelo Vido; Êga; Eduardo Agra; Eduardo Fischer|Eduardo Aquiles Fischer; Pipoka; Mayr Facci; Michael dos Santos; Nélson Lisboa; Cadum; Francisco Barretto Júnior; Naiane Rios; Hans Fischer; Tainá Paixão; Maria Magnólia Figueiredo; Antônio Silvestre; Natalia de Luccas; Jhennifer Conceição; Diogo Villarinho|Diogo Andrade Villarinho; Angélica de Almeida; Andrea Berti Rodrigues|Andrea Rodrigues; Tânia Ishii; Caio Zampieri; Daniel Dutra Silva; Murilo Affonso|Murilo Ferraz Affonso; Jemina Alves|Jemina Augusto Alves; Mariana Martins|Mariana Passos Martins; Drussyla Costa; Diogo Sclebin; Priscilla Carnaval; Edilene Andrade|Edilene Aparecida Andrade; Emmily Pinheiro; Fernanda Souza; Hacran Dias; Vanessa Cozzi; Rodrigo Damm; Tales Cerdeira|Tales Rocha Cerdeira; João Soares; Izabela Campos|Izabela Silva Campos; Tatiele de Carvalho; Jhulia dos Santos; Kelson Pinto; Marivana Oliveira; Mateus Evangelista Cardoso; Susana Ribeiro|Susana Schnarndorf Ribeiro; Rebeca Gusmão; Priscila Marques; Rosinha Santos; Rosângela Conceição; Shirlene Coelho; Helena de Menezes; Tânia Ferreira; Douglas Silva de Andrade; Wagner Prado; Zenaide Vieira; Poliana Botelho; Mariana Marcelino; Gabriele dos Santos; Ulisses Laurindo; Tamara de Sousa; Filó; Maria Luísa Betioli; Alfredo Gomes; Alexandre Lee; Tifanny Abreu; Tabata Vitorino de Carvalho; Davi Ramos; Aline Rocha; Aléxia Castilhos; Leonardo Coelho Santos; Vinicius Lanza|Vinicius Moreira Lanza; Ivan Kley; Rose Volantê; Lara Teixeira|Lara Puglia Teixeira; Rayane Soares da Silva; Viviane Araújo|Viviane Araújo Gomes; Stephanie Soares; Natalia Guitler; Moacir Zimmermann; Orlando Amêndola; Raulian Paiva; Michel Pereira; Thiago Moisés|Thiago Henrique Moisés; Stephanie Balduccini; Wanderson de Oliveira; Vivian Segnini; Wagner Castropil; Key Alves|Keyla Alves|Keyla Alves Ramalho; Gustavo Oliveira; Sílvia Waiãpi|Sílvia Nobre|Sílvia Oiampi; Christiane dos Santos; Josi Santos; Marcus Buchecha|Buchecha|Marcus Almeida; Cristian Egídio; Sasha Meneghel; Pinha; João Gaspar; Ellen Braga; Pedro Chiamulera|Pedro Paulo Chiamulera; Carlos Castelo Branco; Iris Riedel-Kühn; Bruno Santos
+l Antônio Prieto; Phillip Morrison|Phillip Cameron Morrison; Daniel Rogelin; Tatiana Minello; Waldemar Santana|Valdemar Santana; Fabiele Mota|Fabiele Motta; Raymundo Carvalho dos Santos; Bárbara Bruch|Bárbara Louise Bruch; Gilson Bernardo|Gilson Alves Bernardo; Vivian Lopes|Vivian Cristina Lopes; Milton Vieira; Jorge Gurgel; Tânia Spindler|Tania Regina Spindler; Ivna Marra; Jaline Prado; André Bambu; Andrews Nakahara; Heloiza Pereira; Breno Sidoti; Manius Abbadi; Mara Leão; Carlos Gracie Jr.|Carlinhos Gracie; Helena Wenk; Lukas Bergmann; Karine Guerra; Juliana Nogueira; Bruno Bonfim; Jamil Gedeão; Débora Costa; Renata Colombo; Américo Montanarini; Rodrigo Nascimento; Luís Miguel; André Lima; Marlon Yared; Maury de Souza; Suzana Petersen; Duda Machado; Joycenara Baptista; Diego Pinheiro; Nilo Guimarães; Ana Paula Polegatch; Paulinho Boracini; Paulinho Villas Boas; Rogério Klafke; Thales Monteiro; Wallace Martins; Kalindra Faria; Ary Pavão; Caio Cazziolato; Leandro Buscapé; Cleide Amaral; Rafael Becker; Paula Baracho; Fernando Louro; Dhiego Lima; Davis Pereira|Davis Fernandes Pereira; Eliseu dos Santos; Fernanda Hermenegildo|Fernanda Kuhnen Hermenegildo; Ana Clara Duarte; Anderson Nocetti; Agnaldo Nunes; Caio Godoy|Caio Ormenese Godoy; André Teixeira; Carlson Gracie; Marcelo Saliola; César Kist; Samuel Albrecht|Samuel Reis Albrecht; Miguel Pedro; Claudirene Cezar; Daniel Orzechowski; Waldemar Gonçalves; André Almeida; Danielli Yuri|Danielli Yuri Barbosa; Daniel Sarafian|Daniel Sarafian Gantman; Branco Zanol; Rogério dos Reis; Débora Nunes; Danilo Siqueira; Vera Mossa; Fabiano de Paula; Victoria Lovelady; George Arias; Gabrielle Rose; Gisele Miró; Matheus Nicolau|Matheus Nicolau Pereira; Andréia Bandeira; Hernandes Quadri Júnior; Leonardo Leite; Raiza Goulão; Martin Schaefer; Joaquim Silva; Lino Barros|Laudelino Barros|Laudelino José Barros; Kissya Costa; Lauro César Chaman|Lauro Chaman; Whindersson Nunes|Whindersson Nunes Batista; Monique Ferreira|Monique Andrade Ferreira; Henrique da Silva; Edmundo Castelo Branco; Odair Santos; Patricky Freire; Otávio Della; Kadu Barreto; Pedro Lima; Phelipe Rodrigues; Rafael Lima|Rafael Duarte Lima; Rei Zulu; Ricardo Libório; Marlene Fortunato|Marlene Teixeira Fortunato; Sérgio Matias Franco de Menezes; Vitor Miranda; Henrique Honorato; Melânia Luz; Lucila Pini|Lucila Batista Pini; Éder Fialho; Suzete Montalvão|Suzete Garcia Montalvão|Suzete Montalvão Frahia; Tânia Miranda; Thiago Almeida; Camila Carvalho; Maria de Souza; Beatriz Mesquita; Markus Perez|Markus Perez Echeimberg; Ana Paula de Tassis; Cristina Lopes|Cristina Pacheco Lopes; Davi Rossetto; Fernanda Emerick; Heloísa Roese; Jenifer Widjaja; Ivonete das Neves; José João da Silva; José Amin Daher; Juliana Campos; Erik Cardoso; Pedro Spajari; Júlio Góes; Raíssa Rocha; Luciana Granato; Lorena Spoladore; Diogo Soares; Luiz Shinohara|Luiz Juniti Shinohara; Maiquel Falcão; Rogério Bontorin; César Almeida; Nayara Figueira; Daniel Oliveira; Rafael Araújo; Rafael Mineiro; Rolls Gracie; Sarah Corrêa; Zilda Ulbrich|Zilda Ulbrich Schützer; Ramon Dino|Ramon Rocha Queiroz; Adriano Xavier; Ângelo Gammaro; Bruno Zanuto; José Geraldo Moreira; Melissa Gatto|Melissa Gatto Regonha; Laís Elena; Murilo Radke; Michelle Nicolini|Michelle Zonato Nicolini; Rolf Kestener|Rolf Egon Kestener; Sérgio Rodrigues; Cláudio Kestener; Fernando Saez; Tânia da Silva; Ana Lúcia; Denise Porto; Eliana Maria Aleixo; Julio Cesar Neves Jr.; Lucas Lóh; Rita Zanata|Rita Teixeira; Thiago Sens; Tatiane Sakemi|Tatiane Mayumi Sakemi; Adilson da Silva; Carlão Barreto|Carlos Barreto; Dani Suco; Michelle Lenhardt; Relson Gracie; Alessandra Fratoni; Ailson Feitosa; Alexandre Sloboda|Alexandre Sloboda Fonseca; Érica Matos; Estevam Ferreira; Maria Clara; Alexandre Massura|Alexandre Massura Neto; Francynne Jacintho; José Eriberto; Henrique Randow; Cosmo Alexandre; Priscila Heldes; Nikolle Correa; Caroline Almeida; Vitória Alves; Letícia Hage|Letícia Magnani Hage; Luciana Corsato-Owsianka; Gegê Chaia; Jorge Olivieri; Hermógenes Netto; Edgard de Oliveira Jr.; Philipe Lins|Luiz Philipe Lins; Gabriel Garcia; Armando Albano; Rebeca de Souza Silva; Euclydes Hatem; Gabriel Falcão Lira; Wanderley Pereira; Miguel Silva Júnior; Nathaly Kurata; John Macapá; Zé Luiz; Nelson Monteiro; Vânia Hernandes; Valtinho da Silva; Otávio Pinto; Paulo Victor; Marcelo Greuel; Jair Braga; Paulo Jamur; José Carlos de Lima; Gilson Alvaristo; Igor Araújo; Eva Riera|Eva Menendez Riera; Eduardo Dischinger|Eduardo Moreira Dischinger; Adelly Oliveira Santos; Arthur Mendes; Cisiane Lopes|Cisiane Dutra Lopes; Keely Medeiros; Julie Kim Sinmon; Lucas Bitencourt; Antoine Jaoude; Antônio Braga Neto; André Miele; André Cordeiro; Monica Angelucci; Nathália Brígida; Caio Magalhães; César Sebba; Wágner Bocão; Andréa Moraes; Cristiano Marcello; Carmino de Pilla; David Castro|David Ferreira Castro; Deryk Ramos; Edivando Cruz; Emmanuel Nascimento|Emmanuel Fortes Nascimento; Fábio Leopoldo; Augusto Mendes; Carolyne Pedro; Chiquinho de Jesus|Francisco de Jesus; Gabriel Mangabeira; Gabriella Silva; Thiago Veloso; Gerson Schuch|Gerson Albino Schuch; Godofredo Castro; Hannette Staack; Miriam Nagl|Miriam Suely Nagl; Luis Felipe Gruber; Felipe Sancery; Maria Clara Lobo; Júlio Rebollal; Ricardo Costa de Oliveira; Juliano Fiori; Leonardo Costa|Leonardo Jorge Costa; Edênia Garcia; Luana Bartholo; Luiz Carvalho; Talisson Glock; Fábio Bordignon; André Pereira|André Linhares Pereira; Alessandro Rodrigo Silva; Marcos Mazzaron; Michael Oliveira; Danielle Rauen; Leandro Higo; Miriam D'Agostini; André Gohr|André Eduardo Gohr; Oswaldo Fadda|Oswaldo Baptista Fadda; Alfredo de Boer|Alfredo de Baer; Paulo Sevciuc; Mario Dunlop|Mario Stiebler Dunlop; Moroni Torgan|Moroni Bing Torgan; Rafael Mósca; Rafaello Oliveira; Rafael Cordeiro; Janete Mayal; Solange de Souza; Romulo Barral; Nilsa Monte Garcia; Arno Franzen; Lauro Franzen; Tatiana Lemos|Tatiana Barbosa; Squel Stein|Squel Sauane Stein; Felipe Roque; Tito Sena; Willy Otto Jordan; Vladimir Ribeiro; Domingos Puglisi; Silvina Pereira da Silva; Mosiah Rodrigues; Yulianne Rodríguez; Gertrudes Morg|Gertrudes Ida Morg; Antônio Damaso de Carvalho; Thiago Gomes; Cruz Nonata da Silva; Bárbara de Oliveira; Alexandre Abeid; Ricardo Ramos; Alessandra Picagevicz; Anésio Argenton; Hugo de Leon; Priscila Cachoeira; Anne Viriato; Lothar Christian Munder; Diogo Yabe; Dóris Giesse|Doris Gise; Amaro Miranda da Cunha; José de Carvalho Filho; Lorraine Barbosa; Ricardo de Carvalho; Ronaldo de Carvalho; Fabiana Cristine da Silva; Fábio Silberberg; Maria Paula Heitmann; Giuliano Rocco|Giuliano Carer Rocco; Mayany de Souza; Jonathan Rieckmann; Josiane Soares; Celso Kalache; Sérgio Danilas; Lana Conceição; Léo Pra; José Magnani; Lorrane Ferreira; Aline Rodrigues; João Luiz Ribeiro; Kerly Santos; Jéssica Cavalheiro; Karla Rosa da Silva; Lica Oliveira; Thiago Paulino; Roberto Satoshi Souza|Roberto de Souza; Guilherme Saggese; Fernanda Yara; Michele Chagas; Athos Costa; Claudia do Val; Vagner Rocha; Beatriz Carneiro|Beatriz Borges Carneiro; Simone Storm; Samuel de Bona; Lucas Verthein|Lucas Verthein Ferreira; Jucielen Romeu|Jucielen Cerqueira Romeu; Nathalia Almeida|Nathalia Siqueira Almeida; Matheus Gonche; Meg Emmerich; Vanessa Porto; Leandro dos Santos; Jardênia Félix; Luiz Gabriel Oliveira; Robert Drysdale; João Paulo Tavares; Gilmara Justino; Nadir Bazani; Jéssica Lima; André Pederneiras; Jéssica Carolina dos Reis; Aglaé Giorgio; Maria Helena Campos; Luiz França; Viscardi Andrade; Sabrina Giusto; Leônidas da Silva; Alfredo Machado; Fernando de Abreu; Luiz Dórea|Luiz Carlos Dorea; Piedade Coutinho; Antônio Luiz dos Santos; Isaac Moraes; Paulo Tarrto|Paulo Álvaro Tarrto; Manoel Villar; João Pereira; Antônio Amaral Filho; Hélio Silva; Ricardo Capanema|Ricardo Esberad Capanema; Eleonora Schmitt; Adhemar Grijó Filho; Farid Zablith Filho; César Filardi; Paulo Zanetti; Ruy de Oliveira; Sérgio Waismann; Ronald Menezes|Ronald Couce Menezes; Manoel Lourenço Silva|Manoel Silva; Vanessa Mesquita|Vanessa André Mesquita; Jader Souza; José Pereira; Ana Cláudia|Ana Cláudia Ramos; Ana Paula Mello; Camila Comin; Gustavo Albuquerque; Lenice Peluso; Dora Castanheira; Luiza Machado; Mônica Caetano; Afonso Celso Ribeiro de Castro|Afonso de Castro; Angélica Malinverno; Lara Nobre; Plauto Guimarães; Filipe Ferraz; Bruno Sant'Anna; Luciene Ferreira; Regina Vilella
mx_ufc
+r Charles do Bronx|Charles Oliveira|Do Bronx; Ciryl Gane; Paulo Borrachinha|Borrachinha|Paulo Costa; Gilbert Durinho|Gilbert Burns|Durinho; Alexandre Pantoja|Pantoja; Diego Lopes; Jean Silva; Renato Moicano|Moicano; Jéssica Andrade|Jéssica Bate-Estaca; Ketlen Vieira; Jennifer Maia; Johnny Walker; Jailton Malhadinho|Jailton Almeida
+e Renzo Gracie; Colby Covington; Jack Della Maddalena; Michael Chandler; Petr Yan; Weili Zhang|Zhang Weili; Brandon Moreno; Cody Garbrandt; Luke Rockhold; Chris Weidman; Marvin Vettori; Sean Strickland; Magomed Ankalaev; Jan Blachowicz; Derrick Lewis; Kimbo Slice; Rashad Evans; Kevin Randleman; Warlley Alves; Serginho Moraes; Iuri Marajó; Hacran Dias; Raphael Assunção; Marlon Moraes; Pedro Munhoz; Elizeu Capoeira; Michel Pereira; Gregory Robocop|Gregory Rodrigues; André Sergipano|André Muniz; Marina Rodriguez; Amanda Lemos; Norma Dumont; Patrício Pitbull
mx_volei
+r William; Fabiana; Roberta; Tainara
+e Alan Souza; Adriano; Honorato; Flávio Gualberto|Flávio; Maique; Thales; Judson; Lucas Loh; Maurício Borges; Éder Carbonera; André Nascimento; Samuel; Marlon; Thiago Alves; Leandro Vissotto|Vissotto; João Paulo Bravo; Amauri; Vera Mossa; Kubiak; Michieletto; Lavia; Grbić; Haak; Vargas; Tiffany|Tifanny; Nyeme; Diana; Pri Daroit; Fernanda Berti; Camila Brait; Suelen; Érika; Walewska; Fabi Alvim
mx_jogadora
+r Angelina; Yasmim; Lorena; Bárbara; Lelê; Priscila; Dudinha; Amanda Gutierres; Jhonson; Luany; Jaqueline; Vic Albuquerque; Thaís Ferreira; Lauren; Mônica; Fabiana; Rosana; Michael Jackson; Renata Costa; Tânia Maranhão; Raquel; Poliana; Chú; Gabi Zanotti; Millene Fernandes; Alexia Putellas|Alexia
+e Hope Solo; Sophia Smith|Sophia Wilson; Mary Earps; Temwa Chawinga; Leicy Santos; Ona Batlle; Athenea del Castillo; Mariona Caldentey; Cata Coll; Magdalena Eriksson; Ann-Katrin Berger; Melvine Malard; Clara Mateo
mx_jogo_celular
+r Sonic Dash; FIFA Mobile|EA FC Mobile|EA Sports FC Mobile; eFootball|PES Mobile; Score! Hero; SimCity; The Sims Mobile|The Sims; Honkai Impact; Marvel Contest of Champions; Ludo King|Ludo; Gartic|Gartic Phone; Perguntados; Palavras Cruzadas; Caça-Palavras; Pac-Man
+e Snake|Jogo da Cobrinha|Cobrinha; Mario Kart Tour; Super Mario Run; Terraria; Stardew Valley; Mortal Kombat; Real Steel; Last Day on Earth; State of Survival; Whiteout Survival; Last War; Empires & Puzzles; Boom Beach; Squad Busters; Mini Militia; Standoff 2; Critical Ops; Modern Combat; N.O.V.A.; Avakin Life; PK XD; Toca Life World|Toca Boca; Gacha Life; Gacha Club; Episode; Choices; My Little Pony; Bubble Shooter; Bubble Witch; Farm Heroes Saga; Pet Rescue Saga; Fishdom; Wordscapes; Magic Tiles; Beatstar; Guitar Flash; Just Dance Now; Draw Something; Akinator; Car Parking|Car Parking Multiplayer; Elite Motos; Rebaixados Elite Brasil; GTA San Andreas|GTA; Bully; Resident Evil 4; AFK Arena; Afk Journey; Saint Seiya; Dragon Ball Legends; Dokkan Battle|Dragon Ball Dokkan Battle; One Piece Bounty Rush; Identity V; Dead by Daylight Mobile; Five Nights at Freddy's; Poppy Playtime; Banana Kong; Bike Race; Traffic Rider; Dr. Driving; Need for Speed
mu_sertanejo
+r Panda
+e Kléo Dibah; Gabriel Gava; Nalva Aguiar; Sula Miranda; João Carreiro; Marciano; Bruno Rosa; Zé Rico; Marrone; Gusttavo Lima|Gustavo Lima; Wanessa Camargo; Michel Teló; Paula Fernandes; Inezita Barroso|Inesita Barroso; Nelson Ned; Marília Mendonça|Marília Dias Mendonça
+m Parrerito; Alex Ferrari; Sérgio Reis; Leo Rodriguez; Thaeme|Thaeme Marioto; Israel Novaes; Roberta Miranda; Cristiano Araújo; Dave Maclean; Amado Batista|Amado Rodrigues Batista; Juliano Cezar; Gastão Formenti; Zezé Di Camargo; Almir Sater; Naiara Azevedo; Zé Felipe; Yasmin Santos; Flay; Eduardo Pepato; Manu Bahtidão; Trio Parada Dura
+l Milionário; Léo Nascimento; Edson Cadorini|Huelinton Cadorini Silva; Hudson Cadorini|Udson Cadorini Silva; Dani Boy; Airo Barcelos|Airo Garcia Barcelos; Piska; Beth Guzzo|Bete Guzzo; Carreirinho; João Mineiro; José Rico; Joel Marques; Marcelo Augusto|Marcelo Augusto Oliveira; Mangabinha; Mano Júnior; Fátima Leão; Pedro Leonardo; Tião Carreiro; Tetê Espíndola|Tetê Spindola; Voninho; Zé Carreiro; Benedito Seviero|Benedito Onofre Seviero; Bruna Viola; Chrystian; Carlos Randall; Barrerito; José Caetano Erba; Elias Muniz|Elias Muniz Sobrinho; Tuta Guedes; Valéria Barros; João Mulato; Janaynna Targino; Nil Bernardes; Sula Mazurega|Sueli Aparecida Mazurega; Ivan Miyazato; Zé do Rancho; Darci Rossi; Thiago Bertoldo; Nhá Fia; Raffael Machado|Rafael Machado Neves; Laureano|Ochelcis Aguiar Laureano; Gomarábica; Paula Mattos; Rayssa Peres; Sandro Coelho|Sandro Coelho Leite; Loubet|Emerson Carlos Loubet; Claudio Lacerda; Mariangêla Zan; Creone; Edu Luppa; Léo Magalhães; Neymar Dias|Neimar Dias; Nechivile; Orquestra da Terra; Orquestra Paulistana de Viola Caipira
mu_duplas
+r Felipe e Rodrigo; Danilo e Davi
+e Marcos Paulo e Marcelo; Júlia e Rafaela; Léo e Raphael; Gilberto e Gilmar; Duduca e Dalvan; Lourenço e Lourival; Zilo e Zalo; Hugo e Tiago; João Carreiro e Capataz; Di Paullo e Paulino; Alan e Aladim; Chico Rey e Paraná; Ataíde e Alexandre; Conrado e Aleksandro; Marco e Mario; Lucas e Luan; Luíza e Maurílio; Léo Canhoto e Robertinho; Alvarenga e Ranchinho; Edy Britto e Samuel; João Mulato e Douradinho; Vieira e Vieirinha; Craveiro e Cravinho; Cacique e Pajé; Peão Carreiro e Zé Paulo; Ronaldo Viola e João Carvalho; Rayane e Rafaela; Kaique e Felipe; Ruan e Renan; Zé Ricardo e Thiago; Us Agroboy; Marcos e Fernando; Fernando e Franco
+l Daniel & Samuel; João Pedro & Cristiano; Marlon & Maicon|Marlon e Maicon; Craveiro & Cravinho; Cleiton & Camargo; Vieira & Vieirinha; Divisor & Consciente; Zazá & Zezé; Leandro & Romário
mu_funk
+r MC Poze do Rodo|Poze do Rodo|MC Poze|Poze; Oruam; Claudinho e Buchecha|Buchecha; Latino; Perlla; Mr. Catra|Mister Catra|Catra; Jojo Todynho|Jojo Maronttinni; Os Hawaianos; MC Koringa; MC Biel; MC Loma|MC Loma e as Gêmeas Lacração; MC Tuto; MC Meno K|Meno K; MC Lele JP; MC Negão Original; MC Jacaré; MC Vine7|Vine7; MC Paulin da Capital; MC Luki; MC Marks; MC Lipi; MC Magal; MC Caja; MC Carol|MC Carol de Niterói; MC Marcelly; MC Zaac|Zaac; MC TH; MC Maneirinho|Maneirinho
+e MC Pikachu; MC 2K; MC Felipe Boladão; MC Primo; MC Boy do Charmes|Boy do Charmes; Lacraia; MC Bola de Fogo; MC Frank; MC Orelha; MC Junior e Leonardo|MC Júnior e MC Leonardo; Deize Tigrona; Vanessinha Picatchu; Kelly Key; DJ Guuga; DJ GBR; DJ Japa NK; DJ Arana; DJ Ramon Sucesso; DJ Topo; WC no Beat; MC Du Black; MC Saci; MC Jhey; MC CJ; MC Danny; MC Dede; MC Nego Blue; MC Nathan; MC Roba Cena; MC Thammy; MC GW; MC L da Vinte; Heavy Baile; Tchakabum; Bonde do Vinho; Os Magrinhos; MC Gorila; MC Galo; MC Dandara; MC Menor MR; MC Kako; MC Taya; DJ Gu; DJ Oreia; DJ Boy; DJ Win; MC Kadu; Hitmaker; MC Nahara; Yuri Martins; MC Rick; MC Laranjinha; MC Anjim; DJ Matt D; MC V7; MC Maha; Os Leleks|MC Federado e os Leleks; Nego do Borel; Lia Clark; Fernanda Abreu; Ludmilla; Pabllo Vittar
+m Renata Frisson; DJ Marlboro; MC Créu; Tati Quebra Barraco; Valesca Popozuda|Valesca Santos|Valeska Popozuda; Pocah|MC Pocah; Gloria Groove; Linn da Quebrada; Pedro Sampaio; L7nnon; Cidinho & Doca; Bonde das Maravilhas|As Maravilhas
+l MC Alandim; MC Pelé; MC Smith; MC Beth; MC Duduzinho; Yani de Simone; MC Delano; MC Lan; MC Paiva|Davi Paiva; Prexeca Bangers; Os Avassaladores; Bonde do Tigrão; MC Federado & Os Leleks; MC Serginho & Lacraia|Mc serginho; Gaiola das Popozudas
mu_rapbr
+r Vulgo FK; Tribo da Periferia; 1Kilo; Poze do Rodo|MC Poze do Rodo; MC Cabelinho; Negra Li; Ajuliacosta; Duquesa; Ebony; Slipmami; Budah; N.I.N.A; Eduardo Taddeo; Rappin' Hood; Thaíde e DJ Hum; Helião; Sandrão; 509-E; Trilha Sonora do Gueto; Realidade Cruel; Expressão Ativa; Consciência Humana; Cone Crew Diretoria|Cone Crew; Start Rap; Oriente; Cacife Clandestino; Jé Santiago; Klyn; Yung Buda; Sidoka; Derxan; PK Freestyle|PK
+e Ryu, the Runner; Brandão 85|Brandão; Alee; Bin; Caio Luccas; FBC; Clara Lima; Hot e Oreia; Coyote Beatz; Matheus Coringa; Fabio Brazza; Gigante no Mic; MC Marechal|Marechal; Shawlin; De Leve; Quinto Andar; Renan Inquérito; Síntese; Rodrigo Ogi|Ogi; Nego Max; Kant; Mc Sid; Lourena; Azzy; Vandal; Jovem Dex; Nego E; Aori; MC Luana; AfroReggae; Cirurgia Moral; Viela 17; Atitude Feminina; Dina Di; Visão de Rua; Sampa Crew; Filosofia de Rua; Nega Gizza; Kmila CDD; Mussoumano; 7 Minutoz; Tauz; Player Tauz; Lucas Hype; Felp 22|Felp; Ducon; Spinardi; Pedro Qualy; Qualy; SPVic; Predella; MC Hariel; Vk Mac; Bielzin; Doode; Luiz Lins; Nill; Makalister; Knust; Meno Tody; Igu; Dfideliz; Young Mascka; Lil Whind; Kayuá; Anezzi; Nagalli; Nansy Silvvz; Danzo; Rare G; Brocasito; Tokio DK; Danny Bond; Bivolt; Preta Rara; Preta Ary; Brisa Flow; MC Soffia|Soffia; Souto MC; Stefanie; Monna Brutal; Quebrada Queer; Rico Dalasam; Gloria Groove; Edgar; Brô MCs; Kunumi MC; Zudizilla; Da Guedes; Igor Cavalera|Igor Graziano Cavalera; Ludmilla; Facção Central
+m Mr. Catra|Mister Catra; Ferréz; Eduardo|Carlos Eduardo Taddeo; MC Fioti; Dum-Dum; Jupi77er; Xis; Hertz Dias; Tássia Reis; Gabz; MC Pikachu; Lucas Penteado|Lucas Koka Penteado; Emicida; MV Bill; Aggro Santos; GOG; Gabriel o Pensador|Gabriel Contino; Marcelo D2|Marcelo Maldonado Peixoto; Dexter, o Oitavo Anjo; Black Alien|Gustavo Black Alien; Drew Correa; Mano Brown; Criolo|Criolo Doido; Edi Rock|Edy Rock; KL Jay; DJ Hum; Ice Blue; Karol Conká; MC Guimê|Guimê; Nelson Triunfo; Pregador Luo|Pregador lu; RAPadura Xique-Chico; Rael|Rael da Rima; Rincon Sapiência; Thaíde; Luiz, o Visitante; MC Lon; Filipe Ret; Yzalú; Matuê; Jup do Bairro; Drik Barbosa; Marina Sena; L7nnon; Bianca Costa; WIU; Z'África Brasil; Cidinho & Doca; Bonde da Stronda|Stronda|Léo Stronda; Racionais MC's|Racionais MC; DMN; SNJ; U-Time; Pollo
+l NandaTsunami; Fernandinho Beat Box; Douglas Din; Katú Mirim; FNX; Max B.O.; Speedfreaks|Rapper SpeedfreakS; Túlio Dek; Ajulliacosta; Daddy Kall; Big Mike; MD Chefe; C4bal; Fredy-7; Flávio Renegado; DJ Caíque; DJ Jamaika; DJ Nyack; DJ Primo; DJ Raffa; Lethal Kalongi; DJ King; Hungria Hip Hop; Nitro Di; Mano Reco; Ndee Naldinho; Felipe Vassão; Papatinho; Patrick Horla; Slim Rimografia; Renan Samam; Tina Bee; Terra Preta; Afro-X; A.X.L.; Das Quebradas; Vera Verônika; TiOteD; Dughettu; Dalsin; Kivitz; Rica Silveira; Kaê Guajajara; El Lif Beatz; Prexeca Bangers; Academia Brasileira de Rimas; Código Fatal; Ca.Ge.Be; A Família; Elo da Corrente; DBS & A Quadrilha; Detentos do Rap; Costa a Costa; Função RHK; Ordem Própria; Motirô; SP Funk; Ultramen; Posse Mente Zulu; Testemunha Ocular; Provérbio X; Sistema Negro; All-Star Brasil; Ao Cubo; Rosana Bronks; Consciência X Atual; Ataque Beliz; Pearls Negras; Piveti e Branco; Jigaboo; Faces do Subúrbio; De Menos Crime; Família IML; Conexão Baixada; Rimas & Melodias; Notívagos
mu_pagode
+r Menos é Mais|Grupo Menos é Mais; Leandro Lehart; Sem Compromisso; Sambô; Vitinho; Razão Brasileira
+e Adriana e a Rapaziada|Adriana Ribeiro; Marquinhos Sensação; Grupo Sensação|Sensação; Jovelina Pérola Negra; Beth Carvalho; Leci Brandão; Dudu Nobre; É o Tchan; Parangolé; Psirico; Léo Santana; Terra Samba; Companhia do Pagode; Gera Samba; Gang do Samba; Pagodart; Fantasmão; La Fúria; O Kannalha|Kannalha; Oh Polêmico; Igor Kannário; Xanddy Harmonia|Xanddy; Black Style; Saiddy Bamba; Benzadeus; Grupo do Bola; Samba de Dom; Pagode da 27; Pagode do Adame; Envolvência; Nosso Sentimento; Balacobaco; Delcio Luiz; Grupo Raça|Raça; Rafa Moleque; Menor Nico; Prateado; Pura Tentação; Gamadinho; Sampa Crew; Apaixonados|Grupo Apaixonados; Um Toque a Mais; Trio Preto+1; Ludmilla
+m Léo Kret; Mauro Diniz; Rosiane Pinheiro; Dilsinho; Exaltasamba; Sorriso Maroto; Harmonia do Samba; Raça Negra; Negritude Júnior|Negritude Jr.; Só Pra Contrariar; Molejo
+l LevaNóiz; Reinaldo, O Príncipe do Pagode; Nestor da Viola; Art Popular; Os Travessos|Travessos; Adryana & A Rapaziada; Inimigos da HP; Bom Gosto; Karametade; Os Morenos; Patrulha do Samba; Imaginasamba; Raça Pura; Pique Novo; Di Propósito
mu_samba
+r Mumuzinho; Ferrugem; Péricles; Thiaguinho; Elis Regina; Maria Rita; Seu Jorge; Jorge Ben Jor; Wilson Simonal; Emílio Santiago; Carmen Miranda; Assis Valente; Sinhô; João da Baiana; Heitor dos Prazeres; Silas de Oliveira; Mano Décio; Moreira da Silva|Kid Morengueira
+e Paulo César Pinheiro; Velha Guarda da Portela; Casuarina; Grupo Revelação|Revelação; Nelson Rufino; Edil Pacheco; Ederaldo Gentil; Roque Ferreira; Quinteto em Branco e Preto; Dorina; Nilze Carvalho; Hamilton de Holanda; Marisa Monte; Chico Buarque; Gal Costa; Maria Bethânia; Caetano Veloso; Vinicius de Moraes; Toquinho; Baden Powell; Miúcha; Mário Reis; Francisco Alves; Orlando Silva; Ciro Monteiro; Roberto Silva; Miltinho; Elizeth Cardoso; Dalva de Oliveira; Isaurinha Garcia; Dóris Monteiro; Marlene; Emilinha Borba; Linda Batista; Dircinha Batista; Osvaldinho da Cuíca; Geraldo Filme; Leandro Sapucahy; Marquinhos Satã; Marquinho PQD; Reinaldo; Royce do Cavaco; Eliana de Lima; Só Preto Sem Preconceito; Exporta Samba; Partido em 5; Os Cinco Crioulos; Aniceto; Xangô da Mangueira; Padeirinho; David Corrêa; Dominguinhos do Estácio; Quinho; Wantuir; Wander Pires; Ito Melodia; Tinga; Grupo Fundo de Quintal; Samba de Dandara; Samba da Vela; Trio Mocotó; Bebeto; Luís Américo|Luiz Américo; Antônio Carlos e Jocafi; Tom e Dito; Gilson de Souza; Fernanda Abreu; Clementina de Jesus; João Gilberto; Cássia Eller|Cássia Rejane Eller; Adoniran Barbosa; Astrud Gilberto|Astrud Evangelina Weinert; Noel Rosa; Ary Barroso|Ary Evangelista Barroso; Martinho da Vila|Martinho José Ferreira; Dorival Caymmi|Caymmi; Clara Nunes; Zeca Pagodinho; Beth Carvalho; Maysa; Luiz Bonfá|Luís Bonfá; Marcos Valle|Marcos Kostenbader Valle; Djavan; Nelson Gonçalves|Antônio Gonçalves Sobral; Dolores Duran; Elza Soares; Dona Ivone Lara|Ivone lara|Yvone Lara; Angela Maria
+m Marcelly Morena; Carlos Cachaça; Bezerra da Silva; Sandra Sá; Yamandu Costa; Jorge Aragão; Jackson do Pandeiro; Dino 7 Cordas|Dino Sete Cordas; Arlindo Cruz; Paulo Vanzolini|Paulo Emilio Vanzolini; Sebastião Tapajós; Francis Hime; Nelson Cavaquinho; Candeia|Antônio Candeia Filho; Agostinho dos Santos; Xanddy|XANDDY HARMONIA; Zé Keti; Adryana Ribeiro|Adryana de Carvalho; Léo Gandelman|Leonardo Gandelman; Jorginho do Império; João Nogueira; Diogo Nogueira|Diogo Mendonça Nogueira; Nora Ney; Aracy Cortes|Araci Côrtes; Mart'nália; Jair Oliveira|Jairzinho Oliveira; Mariene de Castro; Agnaldo Rayol|Aguinaldo Rayol|Agnaldo coniglio rayol; Noite Ilustrada; Almir Guineto; Jair Rodrigues; Ismael Silva|Ismael da Silva; Roberto Ribeiro; Aracy de Almeida|Araci de Almeida; Paula Lima; Wilson das Neves; Eliana Pittman; André Filho; Leci Brandão|Lecy brandão; Dicró; Dudu Nobre; Benito di Paula; Ataulfo Alves; Cristina Buarque|Christina Buarque; Sérgio Ricardo; Guilherme de Brito; Aloysio de Oliveira; Wilson Moreira|Wilson Alicate|Wilson Moreira Serra; Germano Mathias|Germano Matias; Edison Machado; Cyro Monteiro; Dona Neuma; Lamartine Babo; Monarco; Monsueto Menezes|Monsueto Meneses; Neguinho da Beija-Flor; Nei Lopes|Nei Braz Lopes|Nei Brás Lopes; Vadico; Tia Surica; Sílvio Caldas|Sylvio Caldas; Synval Silva|Sinval Silva; Waldir Calmon; Wilson Batista|Wilson Baptista; Anescarzinho do Salgueiro; Thalma de Freitas; Cauby Peixoto|Cauby Peixoto Barros; Aline Wirley; Aline Calixto; Alcebíades Barcelos|Alcebíades Maia Barcelos; Marino Pinto; Tito Madi; Luedji Luna; Inês Brasil; Xande de Pilares; Farofa Carioca; Novos Baianos|Os Novos Baianos; Banda Black Rio|Black Rio; Azymuth; Monobloco; Fundo de Quintal; Demônios da Garoa; Tamba Trio; Katinguelê; Os Originais do Samba|Originais do Samba; Bando da Lua
+l Leozinho Nunes; Ciganerey; Thiago Brito; Bruno Ribas; Douglinhas|Douglinhas Aguiar; Lucas Donato; Márcia Short; Mano Elói|Elói Antero Dias; Ideval Anselmo; Sandro Ferraz; Buci Moreira|Bucy Moreira; Geraldo Babão; Gustavo Lins; Carlos Nobre; David Miguel; Beto sem Braço; Ana Costa; Elson do Forrogode|Elson Cruz; Casquinha da Portela; Jorge Veiga; Ivo Meirelles; Lincoln Olivetti; Lino Krizz|Lino Crizz; Leandro Lehart; Luiz Ayrão|Luiz Airão; Luiz Carlos da Vila|Luiz Carlos Baptista; Luverci Ernesto|Luverci Ernesto Waetge; Marília Batista; Mestre Marçal|Nilton Delfino Marçal; Noca da Portela; Noriel Vilela|Noriel vilella; Picolino da Portela; Marquinho Sathan; Paulo da Portela; Roberto Martins; Sérgio Loroza|Serjão Loroza; Rildo Hora; Walter Alfaiate|Walter Sacode; Valzinho; Zé Katimba; Bira Presidente; Altay Veloso; André Renato; Dona Inah; Chico Adnet; Elton Medeiros|Élton Antônio Medeiros; Babaú da Mangueira; Leo Russo; Luís Filipe de Lima; Heleninha Costa|Helena Costa Grazioli; Caninha; Zé Pretinho da Bahia; Rafael Mallmith; Antoninho Lopes; Mestre Jonas; Ovídio Brito; Paulinho Rezende|Paulo Rezende; Milton de Oliveira; Victor Biglione; Rinaldo Calheiros; Cacá Pereira; Dhema; Toninho Nascimento; Tunico da Vila; Gilson Bernini; Fred Camacho; Glória Bomfim; Dann Mallio Carneiro; Léo Vilar; Toninho Geraes; Zé Luiz do Império; Marilu; Éfson; Getúlio Marinho; Graça Braga; Cleber Augusto; Zilda do Zé|Zilda Gonçalves; Joana Duah; Léo Romano; Chrigor; Cláudio Jorge; Darcy da Mangueira|Darci da Mangueira; Dedé da Portela; Evaldo Rui; Nestor Amaral; Marisa Barroso; Maurílio de Oliveira; Otília Amorim; Klécius Caldas; Pretinho da Serrinha; Roberto Medronho; Rubens Peniche; Ruy Quaresma; Gerson Borges|Gerson Borges Martins; Paulo Lepetit; Arlindinho|Arlindinho Cruz; Romeu Silva; Hugo Rafael; Osvaldo Silva; Reinaldo, O Príncipe do Pagode; Pedrinho da Flor; Tonho Matéria|Mestre Tonho Matéria; Marco Mattoli|Marco Fabio Mattoli; Hélio Turco; Clube do Balanço; Grupo Semente; A Voz do Morro; Trio ABC da Portela; Turma do Pagode; Turunas da Mauriceia; Banda do Canecão; Berimbrown; Anjos do Inferno; Galocantô; Irmãs Pagãs; Conjunto Nosso Samba; Oba Oba Samba House; Caraivana; Zé & Zilda; Dose Certa; Comunidade Samba da Vela; Ganhadeiras de Itapuã; Notívagos; Titulares do Ritmo
mu_forro
+r Nattan|Nattanzinho; Léo Foguete; Henry Freitas; Zé Ramalho; Jorge de Altinho; Alcymar Monteiro; Adelmário Coelho; Trio Forrozão; Circuladô de Fulô; Forroçacana; Raí Saia Rodada|Raí; Gatinha Manhosa; Cavalo de Pau; Simone e Simaria; Moleca 100 Vergonha|Moleca Sem Vergonha; Noda de Caju; Brucelose|Forró da Brucelose; Caviar com Rapadura; Forró Real; Forró do Bom; Márcia Fellipe; Avine Vinny|Avine; Amazan; Pinto do Acordeon
+e Carmélia Alves; Clemilda; Zenilton; Clã Brasil; Mestrinho; Chambinho do Acordeon; Oswaldinho; Ari Lobo|Ary Lobo; Gerson Filho; Pedro Sertanejo; Assisão; Maciel Melo; Flávio Leandro; Novinho da Paraíba; Zezo; Wallas Arrais; Walkyria Santos; Samyra Show; Priscila Senna; Zé Cantor; Solteirões do Forró; Forró dos Plays; Banda Líbanos; Forró Sacode; Forró Anjo Azul; Biu do Piseiro; Marcynho Sensação; DJ Ivis; Tayrone; Vicente Nery; Batista Lima; Edson Lima; Mel com Terra; Nando Cordel; Accioly Neto; Quinteto Violado; Banda de Pau e Corda; Bastinho Calixto; Zé Calixto; Abdias; Noca do Acordeon; Trio Juazeiro; Trio Dona Zefa; Trio Alvorada; Trio Potiguá; Mariana Aydar; Estakazero; Cangaia de Jegue; Del Feliz; Ton Oliveira; Banda Encantu's|Encantus; Forró Pegado; Forró da Pegação; Klessinha; Natanzinho Lima; Kadu Martins; Luan Estilizado; Nuzio Medeiros; Elba Ramalho; Sivuca; Chico César|Francisco César Gonçalves; Luiz Gonzaga; Raul Seixas|Raul Santos Seixas; Pabllo Vittar
+m Jackson do Pandeiro; Nazaré Pereira; Genival Lacerda|Genival Lacerda Cavalcante; Marinês; Dominguinhos; João do Vale; Lucy Alves|Lucyane Pereira Alves; Eliza Clívia; Paulinha Abelha; Matheus Fernandes|Matheus Fernandes Siqueira; Aviões do Forró; Calcinha Preta; Magníficos; Cavaleiros do Forró; Falamansa
+l Collo de Menina; Bonde do Forró; Brasas do Forró; Mulheres Perdidas; Filomena Bagaceira|Banda Filomena Bagaceira; Cristiano Neves; Pepe Moreno; Eliezer Setton; Elino Julião; Dorgival Dantas; Alice Maciel; Biliu de Campina; Frank Aguiar; João Bá|João Batista Oliveira; Francis Lopes; Onildo Almeida; Daniel Diau; Reginho; Zé do Baião; Bell Oliver; Cabeção do Forró; Francis Dalva; Sebastião do Rojão; Luiz Wanderley; Millane Hora; Beto Hortis; Lino de França; Toca do Vale; Miltinho Edilberto; Saulo Dugado; Duda da Passira; Messias Holanda; Xico Bizerra; Silvânia Aquino; Herbert Lucena; Lindú; Eduarda Brasil; Xand Avião; Natinho da Ginga; Louro Santos; Pedro Riquelme; Filho do Piseiro; Dona Zaíra; Saia Rodada; Limão com Mel; Mastruz com Leite; Forró do Muído; Rastapé; Trio Nordestino; Trio Virgulino; Catuaba com Amendoim; Desejo de Menina; Banda Styllus; Sirano & Sirino; Papangu
mu_axe
+r Banda Cheiro; Carla Visi; Vina Calmon; Gilmelândia|Gil; Manno Góes; Levi Lima; Banda Reflexu's|Reflexus; Bragadá; Bragaboys; Tchakabum; As Meninas; Carla Perez; Jacaré; Scheila Carvalho; Sheila Mello; Papa-Léguas; Pimenta Nativa; Patchanka; Vixe Mainha; Voa Dois
+e Katê; Felipe Pezzoni; Rafa e Pipo Marques|Rafa e Pipo; Oito7nove4; Banda Vingadora; Márcia Short; Filhos de Gandhy; Malê Debalê; Banda Didá|Didá; Moraes Moreira; Armandinho, Dodô e Osmar|Dodô e Osmar; Novos Baianos; Pepeu Gomes; Pagodart; O Kannalha; Black Style; Danniel Vieira; Alexandre Peixe; Lincoln e Duas Medidas|Lincoln Senna; Duas Medidas; Magary Lord; Mariene de Castro; ÀTTØØXXÁ|Attooxxa; Afrocidade; Will Carvalho; Mari Antunes; Ju Moraes; Netinho Bahia; Xexéu; Denny Denan; Bankoma; Amanda Santiago; Tonho Matéria; Jau; Batifun; Motumbá; Guig Ghetto; Saiddy Bamba; Nana Banana; Ivete Sangalo|Sangalo; Carlinhos Brown|Carlinhos browm; Preta Gil; Ludmilla
+m Luiz Caldas; Durval Lélys|Durval Lelis Tavares; Simone Moreno; Alinne Rosa; Candy Mel; Cheiro de Amor; Bamdamel; Banda Beijo; Timbalada; Ilê Aiyê; Ara Ketu|Banda Ara Ketu; Asa de Águia; Chiclete com Banana; Babado Novo; Axé Bahia
+l Rafa & Pipo Marques; Márcia Freire; Carla Cristina; Ricardo Chaves; Sarajane|Sarajane Tude; Priscilla Freire; Tatau; Sergynho; Tuca Fernandes; Millane Hora; Banda Pinel; Jammil e Uma Noites; Tribahia; Banda Vagabundos; Filhos de Jorge
mu_gospel
+r Padre Zezinho; Padre Alessandro Campos; Padre Reginaldo Manzotti; Frei Gilson; Leandro Borges; fhop music|fhop; Casa Worship; Julliany Souza; Theo Rubia; Sarah Beatriz; Maria Marçal; Luiz Arcanjo; Voz da Verdade; Rose Nascimento; Alda Célia; Marcos Witt; Ozéias de Paula; J. Neto; Irmão Lázaro; Waguinho; Resgate|Banda Resgate; Katsbarnea; Rebanhão; Vencedores por Cristo; Arautos do Rei; Novo Som; Ministério Zoe|Zoe; Palavrantiga; Marcos Almeida; Crombie; Livres para Adorar|Juliano Son; Hillsong; Jefferson e Suellen; Canção e Louvor
+e Sued Silva; Eliane Fernandes; Amanda Wanessa; Célia Sakamoto; Daniel e Samuel; Lito Atalaia; Ao Cubo; DJ Alpiste; Rodolfo Abrantes; Baby do Brasil; Mara Maravilha; Mara Lima; Andrea Fontes; Pamela; Michely Manuely; Wilian Nascimento; Danielle Cristina; Kemilly Santos; Paulo Neto; Delino Marçal; Nani Azevedo; Nádia Santolli; Robinson Monteiro; Heloisa Rosa; Asaph Borba; Adhemar de Campos; Antônio Cirilo; Santa Geração; David Quinlan; Renascer Praise; Comunidade Evangélica Internacional da Zona Sul; Anjos de Resgate; Adriana Arydes; Eliana Ribeiro; Walmir Alencar; Vida Reluz; Eugênio Jorge; Dunga; Colo de Deus; Missionário Shalom; Ziza Fernandes; Celina Borges; Eros Biondini; Tony Allysson; Thiago Brado; Flordelis; Cícero Nogueira; Matheus e Marcos|Mateus e Marcos; Fernando Iglesias; Quarteto Gileade; Prisma Brasil; Novo Tom; Arianne; Fruto Sagrado; Raiz Coral; Kades Singers; Coral Kemuel|Kemuel; Ellas; Gui Brazil; Vocal Livre; Laura Souguellis; Alessandro Vilas Boas; Brunão Morada; Rachel Novaes; Rebeca Carvalho; Aymeê|Aymee Rocha; Hananiel Eduardo; Nathália Braga; Marcelo Markes; Júlio César e Marlene|Marlene; Pedro Henrique; Ana Paula Valadão; Diante do Trono
+m Marine Friesen; Antidemon; Leidy Murilho; Aline Barros; Chris Durán; Ed Wilson; Lu Alone; Mattos Nascimento|Matos Nascimento; Davi Sacer|David Sacer|Davi de Oliveira; Cristina Mel; André Valadão; Fernanda Brum; Ludmila Ferber|Ludmila Múrias Ferber; Jamily|Jamily Oliveira Sampaio; Lydia Moisés; Mariana Valadão; Gabriela Rocha; Nívea Soares; Sarah Sheeva; Wanderley Cardoso|Wanderley Conti Cardoso; Thalles Roberto; Ana Nóbrega; Bruna Karla; Guilherme de Sá; Fat Family; Trazendo a Arca; Sagrado Coração da Terra; Rosa de Saron|Rosa na Estrada
+l Andréia de Olicar; Daniel & Samuel; Apascentar de Louvor; Koinonya|Banda Koinonya; Voices|Grupo Voices; Cassiane e Jairinho; Milad; Sing Out; Canção & Louvor; Nara Costa; Stefhany|Stefhany Sousa Cardoso; Elaine Martins; David Fantazzini; Deco Rodrigues; Denise Cerqueira; Eliane Silva; Dudu França; Elvis Tavares; Emerson Pinheiro; Anderson Freire|Anderson Ricardo Freire; Duda Andrade; Jeanne Mascarenhas; Brother Simion; Duca Tambasco|Eduardo Tambasco; Célia Bueno; Daniela Araújo; Jean Carllos; Isaac Ramos; Gerson Cardozo|Gerson Cardoso; Lauriete; Josué Rodrigues; Jozyanne; Carlinhos Felix; Giordani Vidal; Gláucia Rosane; Helena Tannure; Kleber Lucas; Lufeh; Jairinho Manhães; Marcela Taís; Leonardo Gonçalves; Leandro Vinícius; Leo Fonseca; Elaine de Jesus; Léa Mendonça; Luiz de Carvalho; Luciano Claw; Déio Tambasco|Paulo Rogério Tambasco; Marina de Oliveira; Marquinhos Gomes; Marcos Góes; Michelle Nascimento; Mauro Henrique; Pedro Braconnot; Paulinho Makuko; Rafael Bitencourt; Regis Danese; Sidney Cipriano; Ronald Fonseca; Ton Carfi; Shirley Carvalhaes; Walter Lopes; Wagner Derek; Victorino Silva|Vitorino Silva; Val Martins; Téo Dornellas; Verônica Sacer; Vanilda Bordieri; Beno César; Bene Maldonado; Álvaro Tito; Alessandra Samadello; Gisele Nascimento; Celso Machado; Josué Teodoro; Eli Soares; Gui Rebustini; Giselli Cristina; Jair Pires; Alceu Pires; Armando Filho; Bekah Costa; Cristiane Carvalho; Wolô; Tuca Nascimento; Kleyton Martins; Jadão Junqueira; Rosilene Martins; Lílian Moisés; Elizabeth Moisés; Jossana Glessa; Gustavo Soares|Gustavo Filadelfo Soares; Sergio Saas; Elizeu Gomes; Eliã Oliveira; Gilson Campos; Geraldo Guimarães; Bruna Melo; Melk Carvalhêdo; Marcelo Nascimento|Marcelo do Nascimento; Liliani Zanirato Moysés; Jorginho Araújo; Pastor Lucas; Adriana Marques; Deise Cipriano; Marcell Compan; Sarah Farias; Narcizinho; Valesca Mayssa; Sara Araújo; Discopraise; Banda & Voz; Crianças Diante do Trono; Filhos do Homem; Ma-Lu; Unção de Deus; Musical Formosa; Quatro por Um; Pedras Vivas; Virtud; Alttar; Rota 33; Edison e Telma; Ceremonya; Banda Jovem Rio
mu_reggae
+r Toni Garrido; O Rappa; Onze:20; Toots and the Maytals|Toots; Magic!; Bounty Killer; Max Romeo; Lee Perry|Lee Scratch Perry
+e Eddy Grant; The Congos; Gilberto Gil; Jah Live; Dada Yute; Marina Peralta; Filosofia Reggae; Vibrações|Vibrações Rasta; Expressão Regueira; Macucos; Casaca; Ras Bernardo; Da Ghama; Lazzo Matumbi; Dionorina; Célia Sampaio; Fauzi Beydoun; Unidade Punho Forte; Namastê; Ventania; Rael; Papas da Língua; Skank; Paralamas do Sucesso; Dread Mar I; Los Cafres; Gondwana; Los Pericos; Cultura Profética; Movimiento Original; Nonpalidece; The Police; Musical Youth; Diana King; Snow; Wayne Wonder; Collie Buddz; Garnett Silk; Sugar Minott; Johnny Osbourne; Johnny Nash; Judy Mowatt; Janet Kay; Dawn Penn; J Boog; Common Kings; Slightly Stoopid; Sublime; Chico César|Francisco César Gonçalves; Charlie Brown Jr.|Charlie Brown Junior
+m Celia Mara; Marcelo D2|Marcelo Maldonado Peixoto; Mart'nália; Bi Ribeiro; Carla Visi|Carla viszi; Mattos Nascimento|Matos Nascimento; Samuel Rosa; Edson Gomes; Marcelo Yuka; Matuê; Cidade Negra; Natiruts; Tribo de Jah; Maskavo; Maneva
+l Dazaranha; Lamento Negro; Tonho Dionorina; Geraldo Cristal; Márcia Short; Carlos Malta; Lelo Zaneti; Henrique Portugal; Renato Matos; Alexandre Carlo; Bino Farias; Jai Mahal; Alma Djem; Orquestra Brasileira de Música Jamaicana; Scracho; Berimbrown; Planta & Raiz|Planta e Raiz; Chimarruts; Notívagos
mu_metal
+r Ozzy Osbourne; Rhapsody of Fire|Rhapsody; Soilwork; Cavalera Conspiracy|Cavalera; Ratos de Porão
+e Dr. Sin; Torture Squad; Claustrofobia; Project46; Black Pantera; Matanza; Almah; Hibria; Andralls; Eminence; Violator; Dir en Grey; Loudness; X Japan; Faith No More; Rage Against the Machine; White Zombie; Rob Zombie; Marilyn Manson; Coal Chamber; Volbeat; Alter Bridge; P.O.D.; Quiet Riot; Skid Row; Cinderella; Ratt; Dokken; Therion; Tristania; Leaves' Eyes; Xandria; Delain; Tarja|Tarja Turunen; Apocalyptica; Finntroll; Alestorm; Gwar; As I Lay Dying; August Burns Red; Periphery; Animals as Leaders; Knocked Loose; Code Orange; Bad Omens; Falling in Reverse; Motionless in White; Ice Nine Kills; Asking Alexandria; Black Veil Brides; Suicide Silence; Whitechapel; Carnifex; Moonspell; Septicflesh; Rotting Christ; Gorgoroth; Voivod; Annihilator; Diamond Head; Rainbow; Deep Purple; Led Zeppelin; Alice Cooper; Kiss; AC/DC; Charlie Brown Jr.|Charlie Brown Junior; Krisiun; Nervosa; Crypta
+m Korzus; Chakal; Antidemon; Mindflow; Tuatha de Danann|Thuata de danann; Shadowside; MegaDriver; Tierramystica; Executer; Viper; Symbols|Symbols of time; Sextrash; Arandu Arakuaa; De La Tierra; Armored Dawn; Semblant; Holder Death Metal; Dismal Foresight
+l Before Eden; Akashic; Disgrace and Terror; Drowned; Caravellus; Maldita; Madame Saatan; Armahda; King of Bones; Amen Corner; Slavery; Solomon Kane; Matanza Ritual; ThemalefiK
cm_pizza
+r Dois queijos; Três queijos; Calabresa com queijo; Morango; Chocolate branco; M&M's; Filé; Filé mignon
+e Pernil; Linguiça; Batata frita|Batata palha; Hambúrguer; Peru; Pesto; Moda do chefe; Americana; Carioca; Italiana; Carne moída; Jiló; Alcachofra; Aspargos; Requeijão; Coração de frango|Coraçãozinho; Tilápia; Vegana; Trufada; Leite condensado; Paçoca; Cartola; Banana nevada; Kit Kat; Bis; Oreo; Ouro Branco; Sonho de Valsa; Goiabada; Uva; Cereja
cm_pastel
+r Especial; Caranguejo; Peixe
+e Marguerita; Hambúrguer; Salsicha; Belém|Pastel de Belém; Nata|Pastel de nata; Angu; Leite Ninho; Shimeji; Carne louca; Jiló; Frango com cheddar; Queijo minas; Queijo com orégano; Requeijão; Legumes; Soja; Quatro sabores; Moda da casa; Banana com chocolate
cm_fastfood
+r Mostaza; Mini Kalzone; Mister Pizza
+e Oakberry; Milky Moo; The Best Açaí; Bacio di Latte; Freddo; Hard Rock Cafe; Coco Bambu; Boali; Croasonho; Seven Kings; Cabana Burger; Z Deli; Patties; Zé Coxinha; Loucos por Coxinha; Parmê; Yoi; Lig Lig; Wimpy; A&W; Texas Chicken; Fogo de Chão
cm_redebr
+r Oakberry; Milky Moo; Si Señor; América; Pecorino; Barbacoa; Balada Mix
+e Camarada Camarão; Bar do Alemão; Água Doce; Parmê; Mini Kalzone; Loucos por Coxinha; Boteco Boa Praça; Mr. Cheney; Nutty Bavarian; Lig Lig; Roasted Potato; Risoto Mix; Bonaparte; Camarão & Cia|Camarão e Cia; Delírio Tropical; Gurumê; Boali; Sterna Café; Brasil Cacau; The Coffee; Cheirin Bão; Empada Brasil; Casa de Bolos; Vó Alzira; Pizza Prime; Mister Pizza; Super Pizza Pan; Rancho da Pamonha
cm_salgadinho
+r Ovinhos de amendoim; Skilhos; Yokitos; Eqlibri; Popcorners; Micos; Bacon; Provolone; Cheetos bola; Cheetos tubo; Dippas; Rap 10; Zambinos; Boca Loca
+e Pipoteca; Bokus; Santa Helena; Batata Ondulada; Oishi; Smartfood; Popchips; Fhom; Cassava; Club Social; Peta; Biscoito de polvilho; Biscoito Globo; Piraquê; Presuntinho
cm_comidarua
+r X-tudo; Podrão; Sorvete; Picolé; Empada; Esfiha|Esfirra; Enroladinho; Joelho; Bolinho de chuva; Vatapá; Bolo de pote; Brigadeiro; Donut; Pizza; Croissant; Sanduíche; Sanduíche de mortadela; Batata recheada|Batata rostie; Baião de dois; Galinhada; Marmita|Quentinha
+e Caldo de mocotó; Caldinho de feijão; Dobradinha; Buchada; Amendoim cozido; Castanha; Castanha portuguesa; Coco; Mate; Queijadinha; Quebra-queixo; Pé de moleque; Paçoca; Bolinho de estudante; Torresmo; Linguiça; Frango assado; Frango frito; Espetinho de camarão; Camarão; Ostra; Morango do amor; Uva do amor; Espetinho de morango; Pão com linguiça; Pão na chapa; Tempurá; Gyoza|Guioza; Sushi; Hot roll; Temaki; Salsichão; Bratwurst; Cannoli; Bala de coco; Doce de leite; Bolo; Café; Batata chips; Espiga de milho; Cuscuz de tapioca; Dadinho de tapioca; Macarrão na chapa; Escorpião frito; Grilo frito
co_supermercado
+r Koch; Komprão; Bahamas; São Luiz; Rissul; Stok Center; Asun
+e Líder; Nazaré; Formosa; DB; Princesa; SuperPrix; Multi Market; Costazul; Unidos; Perim; Carone; Extrabom; Swift; D'avó; Andorinha; Ricoy; Chama; Continente; 7-Eleven; Spar
mx_brega
+r Gretchen; Priscila Senna|Musa do Calypso; Raphaela Santos; Conde Só Brega; Labaredas; Diana; Perla; Jane e Herondy; Adelino Nascimento; Beto Barbosa; Zezo; Frankito Lopes; Mauricio Reis
+e Orlando Dias; Anísio Silva; Zaynara; Manu Bahtidão; MC Loma; Troinha|MC Troinha; Shevchenko e Elloco; Dadá Boladão; MC Tocha; Banda Vingadora; Raça Negra; Almir Rogério; Ovelha; Roberto Müller; Balthazar; Marquinhos Moura; Rosana; Kátia; Elymar Santos; Núbia Lafayette; Carmen Silva; Julio Iglesias; Aviões do Forró; Sâmya Maia; Eduardo Costa; Chitãozinho e Xororó; Leonardo; Zezé Di Camargo e Luciano
mx_meme_br
+r Caneta azul; Ata; Nazaré confusa|Nazaré; Cala a boca já morreu; Menos a Luiza que está no Canadá|Luiza no Canadá|Luiza; Serjão|Serjão dos Foguetes; Homem do Pix; Receba|Luva de Pedreiro; Vento estocado|Estocar vento; Mandioca|Saudar a mandioca; Tiririca; Compadre Washington|Sabe de nada, inocente; Bambam; Vampetaço; Tapa na Pantera; Raiz e Nutella|Nutella; Choque de cultura; Que tiro foi esse; Jojo Todynho; Ruth e Raquel; É verdade esse bilete|É verdade esse bilhete; Grávida de Taubaté; Bebel; Pedro, me dá meu chip|Me dá meu chip; Craque Neto; É tóis; Galvão; Faustão|Errou; Ednaldo Pereira; Você não vale nada; Leo Stronda; Birl|Bodybuilder|Hora do show; É hora do show; Ajuda o maluco que tá doente; Tá saindo da jaula o monstro; Negão da piscina; Cariani; Morango do amor; Labubu; Bobbie Goods; Capivara; Davi do BBB|Davi; Tchaki tchaki; Bilu|ET Bilu|Busquem conhecimento; ET de Varginha; Loira do banheiro
+e Tio do pavê|É pavê ou pacumê; Nego Ney; Vou de táxi; Pintinho amarelinho|Pintinho Piu; Galinha pintadinha; Três reais|Só três reais; Cadê o meu celular? Eu vou ligar pro 180; Bom dia grupo; Zap Zap; Casca de bala; Descer pra BC; Cavalo caramelo|Caramelo; Fernanda Torres; Sanduíche-iche-iche; Chapolin; Toguro; Mansão Maromba; Carreta Furacão; Fofão da Carreta Furacão|Fofão; Zeca Pagodinho|Nunca nem vi; Que dia foi isso; Irineu|Irineu você não sabe nem eu; Vem de zap; Bonde das maravilhas; Passinho do romano; Tigrinho|Jogo do Tigrinho; Ruyter; Cadeirada|Cadeirada do Datena; Pablo Marçal|M de Marçal; Patriota do caminhão; ET|Oração para pneu|Pneu; Primo Rico; Felca; Bebê Reborn; Tralalero Tralala; Six seven|6 7|67; Farofa da Gkay; Lacraia; Vai Lacraia; Eguinha Pocotó
mx_selecao_atual
+r Vitinho; Paulo Henrique
+e Rayan; Alexsandro Ribeiro|Alexsandro; Danilo Santos; Luciano Juba; Igor Thiago; Evanilson; Ibañez|Roger Ibañez; Telles|Alex Telles; Galeno
co_cosmeticos
+r Bobbi Brown; L'Occitane; Victoria's Secret; Skala; Embelleze
+e Niely; Truss; Cadiveu; Miss Rôse; Racco; Mahogany; Água de Cheiro; Franciny Ehlke|Fran by Franciny Ehlke|Fran; Mari Saad; Karen Bachini; Nupill; Rosa Selvagem; Monange; Johnson's|Johnson & Johnson; Giovanna Baby; Labotrat; Beyoung; Mantecorp; Darrow; Sundown; Australian Gold; Elizabeth Arden; Guerlain; Givenchy; YSL|Yves Saint Laurent; Tom Ford; Giorgio Armani|Armani; Pat McGrath; ColourPop; Morphe; Milani; Wet n Wild; Inglot; Make Up For Ever; Laneige; Cosrx; Innisfree; Skin1004; Rom&nd|Romand; Tirtir
escritores
+e Caetano Veloso|Caetano|Caetano Velloso; Rita Lee|Rita Lee Jones; Fernanda Torres|Nanda Torres|Fernanda Pinheiro Torres; Glauber Rocha; Carlos Marighella|Marighella; Paulo Evaristo Arns|Paulo E. Arns|Evaristo Arns; Rodolfo Gustavo da Paixão|Rodolfo Paixão|Rodolpho Paixão; Josué de Castro; Luís de Orléans e Bragança; Plínio Salgado; Frei Betto|Frei Beto; Casimiro de Abreu|Casemiro de Abreu|Cazimiro de abreu; Lázaro Ramos; Lua Blanco|Lua Maria Blanco; Vanessa da Mata; Djamila Ribeiro; Rubem Alves|Rubem A. Alves|Rubem Azevedo Alves; Edir Macedo|Edir Macedo Bezerra; Alberto Dines; Luiz Gama|Luís Gama; Maitê Proença|Maytê Proença; Maria Ribeiro; Abdias do Nascimento|Abdias Nascimento; Carlos Heitor Cony; Arnaldo Jabor; Adonias Filho|Adonias Aguiar Filho; Gianfrancesco Guarnieri; Joaquim Pedro de Andrade; Arnaldo Antunes; Erasmo Carlos|Erasmo Esteves; Cartola; Maria Lacerda de Moura; Fagundes Varella; Miguel Reale
+m Mário Filho; Geraldo Vandré; Ruy Castro; Marilena Chaui; Kátya Chamma; Couto de Magalhães|Couto Magalhães; Santa Rita Durão; Sueli Carneiro|Aparecida Sueli Carneiro; Guilherme de Almeida; Denis Mandarino|Denis Garcia Mandarino; Waldo Vieira; Gabriel o Pensador|Gabriel Contino; João Batista de Andrade; Marcos Caruso|Marcos Vianna Caruso; Maria Benedita Bormann; Oscar Filho; Ana Lúcia Araújo; Beatriz Brandão|D. Beatriz; Maria Martins; Teodoro Sampaio|Theodoro Sampaio|Teodoro Fernandes Sampaio; Miriam Leitão; Nelson Motta; João do Rio; Simone Saback|Simone Barreto Saback; Amyr Klink|Amyr Khan Klink; Millôr Fernandes; Luís Murat; Drauzio Varella|Drauzio Varela|Dráusio Varella; José Lutzenberger|José lutzemberger|José Antônio Lutzemberger; Bezerra de Menezes; Marcia Tiburi|M. Tiburi|M.A. Tiburi; Alfredo Sirkis|Sirkis|Alfredo Hélio Syrkis; Elisa Lucinda; Antônio Calado|Antônio Callado|Antônio Carlos Callado; Paulo Francis; Giselda Leirner; Tarso Genro; Boris Schnaiderman; Braguinha; António de Alcântara Machado|Antônio Alcântara Machado; Araripe Júnior; Fernanda Young; Gregorio Duvivier|Gregório Byington Duvivier; Heloísa Teixeira; Humberto Gessinger; Rogerio Skylab|Rogério Tolomei Teixeira; Antonio Calloni|Calloni|Egizio Antônio Calloni; Edgard Leuenroth|Edgard Frederico Leuenroth; Rosely Roth; João Paulo Cuenca; Anderson Herzer|Sandra Mara Herzer|Anderson Bigode Herzer; Haroldo de Campos; Patativa do Assaré; Antônio Olinto; Licínio Azevedo|Licínio de Azevedo|Licínio Silveira Azevedo; Maciel Monteiro; José Roberto Torero; Laura Erber; Fábio Moon|Fábio Carvalho Araújo; Janete Clair; Lúcia Benedetti; Franklin Távora; Gabriel Bá; Benedito Ruy Barbosa|Benedito Rui Barbosa; Maria Adelaide Amaral; Martins Pena; Socorro Acioli; Elisa Lispector|Leia Lispector; Rose Marie Muraro; Cassiano Ricardo|Cassiano Ricardo Leite; Julián Fuks; Silva Alvarenga; Dias Gomes; Mário Lago; Rodolfo Teófilo|Rudolfo Teófilo|Rodolfo Marcos Teóphilo; André Vianco; Angélica Freitas; Levi Carneiro|Levi Fernandes Carneiro; Guilherme Weber; Lanna Rodrigues|Rodrigues|Elane Martins Rodrigues; Helena Kolody; Manuel Querino|Manoel Querino|Manuel Raimundo Querino; Gilka Machado; Teresa Margarida da Silva e Orta; Maria José Dupré|Maria José Dupret|Sra. Leandro Dupré; Urânia Vanério; Marília Gabriela; Miguel Falabella|Miguel Falabela; Paulo Leão; Mariana Coelho|Marianna Coelho; Ruth Guimarães|Ruth Guimaraes Botelho; Narcisa Amália; Nei Lopes|Nei Braz Lopes|Nei Brás Lopes; Contardo Calligaris|Contardo Luigi Calligaris; Jaqueline Gomes de Jesus; Alexandre Vidal Porto; Lenora de Barros; Paulo César Pinheiro; Bianca Santana; Antônio Bivar; Joice Hasselmann|Joice Cristina Bejuska|Joice Cristina Hasselmann; Beatriz Bracher; Violante Bivar e Velasco; Veronica Stigger; Zuleika Alambert; Emília Bandeira de Melo; Emília Freitas; Alzira Rufino; Francisco Julião; Frank Jorge; Fausto Fawcett|Fausto Borel Cardoso; Fernando Brant|Fernando Rocha Brant; Belmonte; Alice Sant'Anna; Jean-Claude Bernardet|Jean Claude Bernadet; Amara Moira; Gustavo Corção; Domingos Caldas Barbosa|Domingos Caldas Barboza; Marçal Aquino; Ben Abraham; Hélio Jaguaribe; Paulo Henriques Britto; Rouxinol do Rinaré; Henfil; Zé Rodrix; Leo Vaz; Guimarães Júnior|Luís Guimarães Júnior; Maria Angélica Ribeiro; José Mindlin|José E. Mindlin|José Ephim Mindlin; Juca Chaves|Jurandyr Czaczkes Chaves; Danuza Leão|Danuza Lofego Leão; Carlos Magalhães de Azeredo|Magalhães de Azeredo; Paulo Aquarone; Sérgio Porto; Paulo Setúbal; Cristovão Tezza|Cristovão Cesar Tezza; Salvador de Mendonça; Dina Mangabeira; Laurentino Gomes; João Manuel Pereira da Silva; Lourdes Teodoro; Medeiros e Albuquerque; Bruno Tolentino; Ciro dos Anjos|Cyro dos Anjos; Antônio Maria|Antônio de Maria; Elsie Lessa|Elsie Pinheiro Lessa; Luiz Felipe Pondé|Pondé|Luis Felipe Pondé; Carlos Wizard|Carlos Roberto Martins; Meira Penna; Astrid Cabral; Augusto Meyer; Gero Camilo; Helen Caldwell; Jorge Andrade|Jorge de Andrade; Junqueira Freire; João Silvério Trevisan; José Oiticica; Claudio Willer|Claudio Jorge Willer; José Beltrame; Luiz Antonio de Assis Brasil; Perseu Abramo; Raul Bopp|Raul boop; Pedro Bruno|Pedro Paulo Bruno; Pedro Bloch; Márcia Goldschmidt; Néstor Perlongher|Néstor Osvaldo Perlongher; Aureliano Lessa|Aureliano José Lessa; Kéfera Buchmann; Plínio Marcos; Elio Gaspari; Pedro Corrêa do Lago; Angelina Soares|Maria Angelina Soares; Moniz Bandeira; Edy Lima; Miriam Alves; Osmar Prado; Zuenir Ventura|Zuenir Carlos Ventura; Humberto de Campos; Bel Pesce|Isabel Pesce Mattos; Anilda Leão; Artur Silveira de Motta|Artur jaceguai; Rocha Pombo; Luiz Philippe de Orléans e Bragança; Sálvio Dino; Ribeiro Couto|Rui Ribeiro Couto; Bruna Beber; Sérgio Rodrigues; Vange Leonel; Cora Rónai|Cora Tausz Rónai; Viriato Correia|Viriato Corrêa; Daniel Munduruku; Dinah Silveira de Queiroz; Eduardo Bueno; Eduardo Prado; Dora Vasconcellos|Dora Alencar Vasconcellos; Ana Montenegro; Catulo da Paixão Cearense; Heliodora Carneiro de Mendonça; J. Borges|José Francisco Borges; Josué Montello|Josué Montelo; Henry Bugalho|Henry Alfred Bugalho; Ana Eurídice Eufrosina de Barandas; Renata Pallottini|Renata Palotini|Renata Pallotini; Sophia Mendonça; Nilto Maciel; Guilherme Figueiredo; Paulo Fernando Craveiro|Paulo Craveiro; Júlia da Costa; Carlos Castelo Branco; Ronaldo Correia de Brito; Lucila Nogueira; Zíbia Gasparetto|Zibia Gaspareto|Zíbia Milani Gasparetto; João Mangabeira; Pedro Bial|Bial; Chris Carter; Joyce Cavalcante|Joyce cavalccante; Afonso Schmidt|Afonso Frederico Schmidt; Carlos Nejar; Rosiska Darcy; Leilane Neubarth|Leilane Neubarth Teixeira; Leandro Karnal; Gonzaga Duque; José Joaquim da Cunha Azeredo Coutinho|Azeredo Coutinho; Helena Morley; Antônio Calmon; Teixeira e Sousa; Aníbal Machado|Aníbal Monteiro Machado; Eduardo Portella|Eduardo Mattos Portella; José Gregori|Gregori; José Geraldo Vieira|Geraldo Vieira; Carlos Chiacchio; José Cândido de Carvalho|José Cândido Carvalho; João Antônio; Marcelo Mirisola; Marcos Rey; Maria Clara Machado; Laurindo Rabelo; Hermes Carleial; Henriqueta Lisboa; Letícia Wierzchowski; Mario Sergio Cortella|Cortella; Tati Bernardi; Mayra Dias Gomes; Oscar Araripe; Tico Santa Cruz; Tony Bellotto|Tony Belloto|Toni Bellotto; João Gilberto Noll; Maria de Lourdes Teixeira; Pedro de Calasans; Pedro Kilkerry|Kilkerry|Pedro Kuilkuery; Yde Schloenbach Blumenschein; Joe Bennett; Primavera das Neves; Teófilo Dias|Teophilo Dias; Pardal Mallet; Cornélio Penna; Natalia Borges Polesso; Esmeralda Ribeiro; Alexei Bueno; Renê Belmonte; Adolpho Lindenberg; Amélia Rodrigues; Ana Martins Marques; Antônio da Silva Melo|Silva Melo; Alice Ruiz|Alice Ruiz S|Alice Ruiz Schneronk; Athos Damasceno Ferreira|Athos Damasceno; Arlindo Veiga dos Santos; Ramiz Galvão|Barão de ramiz; Auta de Sousa; Mariana Torres; Carol Bensimon; Delfina Benigna da Cunha; Denise Stoklos; Elvira Vigna; Alina Paim|Alina Leite Paim; Emílio de Meneses|Emílio menezes|Emílio de Menezes; Carolina Nabuco; Adriana Lunardi; Eliane Potiguara; Ângela Lago; Francisco de Oliveira|Chico de Oliveira; Franklin Cascaes|Franklin Joaquim Cascaes; Flávio Gikovate; Victor Heringer|Victor Doblas Heringer; Anajá Caetano; Moema Libera Viezzer; Francisco Otaviano|Francisco Octaviano; Herbert Daniel; Içami Tiba; Joel Rufino dos Santos; Joel Silveira; Ana Frango Elétrico; Tatiana Nascimento; Jones Manoel; Corina Novelino; Silvino Vidal; Vasco Taborda Ribas; Ivan Ângelo; Guilherme Schiefler|Theodoro Schiefler; Vasco Mariz; Luís Delfino|Luiz Delfino; Marly de Oliveira|Marli de oliveira; Glauco Mattoso; Merval Pereira; Pauline Alphen; Marcelino Freire; Roberto Piva; Klévisson Viana|Antônio Klévisson Viana; Edgard Telles Ribeiro; Marcia Theóphilo; Bastos Tigre|Manuel Bastos Tigre; Diogo Mainardi|Diogo Briso Mainardi; Nicole Puzzi; Ryoki Inoue; Alberto Mussa; Julieta de Godoy Ladeira; Julieta de Melo Monteiro; Philadelpho Menezes; Luciana de Abreu; Quintino Cunha; Vanessa de Oliveira; Cadão Volpato; Antonieta Dias de Moraes; Augusto Frederico Schmidt|Augusto Schmidt; Washington Novaes; Filinto de Almeida; Domingos Olímpio; José Feliciano Fernandes Pinheiro; Vitor Martins|V. Martins; José de Paiva Netto|Paiva Netto; Carlos Morimoto|Carlos E. Morimoto; Lupe Cotrim|Lupe C Garaude; José Paulo Lanyi; José Paulo Paes|José Paulo Pais; Ale Santos; Tamara Klink|Tamara Bandeira Klink; Godofredo Rangel; Miriam Moreira Leite; Manuel Botelho de Oliveira|Botelho de Oliveira; Cesar Calejon; José Carlos Capinam|Capinam; Flávio Augusto da Silva|Flávio Augusto; Leilah Assumpção; Maria Esther Maciel; Manuel de Santa Maria; Paula Febbe; Ivan Lessa; Bruna Dantas Lobato; Mariana Ianelli; Walcyr Carrasco|Walcyr Rodrigues Carrasco; Jeferson Tenório; João Carlos Marinho; Rosana Hermann|Rosana Hermman; Marcos Terena; Marcos Bagno|BAGNO; Lúcia Machado de Almeida; Maria Valéria Rezende; Mário de Alencar; Olga Maynard; Daniel Kondo|Daniel Toyoiti Kondo; Luize Valente; José J. Veiga|J.J. Veiga; Joaquim Francisco de Assis Brasil; Samuel Guimarães|Samuel Pinheiro Guimarães; Justiniano de Serpa; Flávio Viegas Amoreira; Moacy Cirne; Nuno Marques Pereira; Artur de Oliveira|Artur Oliveira; Andrei Netto; Victor Fasano; Orlando Senna; Ângela do Amaral Rangel; Otávio de Faria|Octávio de Faria; Antônio Torres; Paula Brito; Martha Batalha|Martha Mamede Batalha; Francisca Clotilde; Paulo Scott; R. F. Lucchetti|Rubens Francisco Lucchetti; Roseana Murray; Rubens Figueiredo|Rubens Batista Figueiredo; Antônio de Castro Lopes|Castro Lopes; Ruy Carlos Ostermann|Ruy Carlos Osterman; Sergio Miceli; Solano Trindade|Francisco Solano Trindade; Beatriz Bandeira; Bernardo Élis; Betty Milan|Elizabeth Milan Mangin; Simone Campos; Sebastião da Rocha Pita|Rocha Pita; Sônia Coutinho; Tânia Martins; Viviane Mosé|Vivane Mosé; Cândido Mota Filho|Cândido motta filho; César Zama|Cezar Zama; Davino Ribeiro de Sena; Mestre Didi|Mestre Didi Asipá; Xavier Marques; Edney Silvestre; Edison Carneiro|Edson Carneiro; Cassiano Gabus Mendes; Leandro Narloch; Ethevaldo Siqueira; Esther Pillar Grossi|Ester Pillar Grossi; Benjamin Abdala Júnior; Agassiz Almeida; Felipe Machado; Francisca Júlia da Silva|Francisca Júlia; Caco Barcellos; André de Leones; Jarid Arraes; Maria Lucia de Barros Mott|Maria Lucia Mott; Francisco Mangabeira; Henriqueta Galeno; Geraldo Carneiro; Eliana Alves Cruz; Guiomar de Grammont; Samir Machado de Machado; Cris Judar|Cris Veiga Judar; Isa Silveira Leal|Isa Leal; Henrique Vieira|Pastor Henrique Vieira; Jota Mombaça; André Barcinski; Antônio Bispo dos Santos|Nêgo Bispo; Lindanor Celina; Flora Süssekind; Sebastião de Magalhães Lima|Magalhães Lima; Orígenes Lessa|Orígenes Temudo Lessa; Iná Elias de Castro; Isaías Golgher; Rogério Duarte|Rogério Duarte Guimarães; Luis Eduardo Matta; Laudelino Freire; João de Deus Barbosa de Jesus; Álvaro Bomílcar da Cunha; Lobo da Costa; Juvenal Galeno; Fausto Cardoso; Júlio César Ribeiro de Sousa; Lauro César Muniz|Lauro Cezar Muniz; Raimundo Arruda Sobrinho; Luisa Geisler; Leila Míccolis; Nelson de Oliveira; Mila Moreira; Luiz Peixoto Ramos; Licínio Atanásio Cardoso; Alvacir Raposo; Barata Ribeiro|Candido Barata Ribeiro; Carlos Méro|Carlos Barros Méro; Cristiane Cardoso|Cristiane Bezerra Cardoso; Cornélio Pires; Leão Lobo; Goulart de Andrade; Antônio Ferreira França; Jovelina Pérola Negra|Jovelina Farias Belfort; Celso Brant|Celso Teixeira Brant; José Lino Grünewald; José Louzeiro; João Alphonsus; Manuel de Nóbrega|Manoel da Nóbrega; Marisa Lajolo|Marisa Philbert Lajolo; Frederico Barbosa; Francisco de Assis Barbosa; Paula Ney|Paula Nei; Joca Reiners Terron|J.R.Terron; Carla Madeira|Carla Madeira Carneiro; Astolfo Marques; Fábio Ferrari Porchat de Assis; Godofredo de Oliveira Neto; Manoel de Castro Villas Bôas; Clara Averbuck|Clara Averbuck Gomes; Sérgio Klein; Heraclides César de Souza Araújo; Maria Rita Serrano|Rita Serrano; Haroldo Dutra Dias|Haroldo Dutra; Mario Pirata; Jayme Ovalle|Jaime Ovalle; Ricardo Lísias; Menalton Braff; Max Gehringer; Maximiano Campos|Maximiano Accioly Campos; Paula Parisot; João Meirelles Filho; Miguel Torres de Andrade; Luís Castanho de Almeida|Aluísio de Almeida; José Paulo Cavalcanti Filho; Tyrteu Rocha Vianna; Sotero dos Reis; Danton Jobim|Danton Pinheiro Jobim; Mady Benoliel Benzecry; Mirian Goldenberg; Pascoal Carlos Magno; Nélson de Araújo; Ivan Mizanzuk|Ivan Alexander Mizanzuk; Rafael Gallo; Ronald Augusto; Rodrigo Pimentel|Capitão Pimentel; Rodrigo Souza Leão; Waly Salomão|Wally Salomão; Helena Jobim; Holdemar Menezes; Enio Mainardi; Dani Patarra; Narcélio Limaverde|Narcélio Sobreira Limaverde; Chico Mattoso; Noemi Jaffe; Ana Luísa Escorel|Ana Luiza Escorel; Ana Beatriz Barbosa Silva|Ana Beatriz Silva; Adalcinda Camarão; Isabel Gondim; Abguar Bastos|Abguar Bastos Damasceno; Albertina Bertha; Lucia Castello Branco; Odmar Pinheiro Braga|Odmar Braga; Odorico Mendes|Manuel Odorico Mendes; Juli Manzi; Ana Arruda Callado; Olegário Mariano; Vamireh Chacon; Heloísa Prieto; Oscar Nakasato; Aline Valek; Aline França; Andrea Neves da Cunha|Andrea Neves; Frida Alexandr; Antonio Prata; Ascenso Ferreira; Arno Philipp; Roberto Shinyashiki|Roberto Shiniashiki; Rubem César Fernandes; Aleilton Fonseca; Felipe Franco Munhoz; Raquel Trindade; José Monir Nasser; Ronald Câmara; Belmiro Braga|Belmiro Ferreira Braga; Christiane Jatahy; Bertha Celeste Homem de Mello; Silvério Gomes Pimenta; Carlos Queiroz Telles; Sânzio de Azevedo; Carlos Velloso|Carlos Veloso; Telêmaco Borba; Rangel de Sampaio; Valentim Magalhães; Tércia Montenegro|Tércia Montenegro Lemos; William Agel de Mello; Domingos Borges de Barros; Dimas Costa; Zilda Paim; Zé Dantas; Zulmira Ribeiro Tavares; Dora Ferreira da Silva; Eduardo Alves da Costa; Eduardo Diatahy Bezerra de Menezes; Emilio Fraia; Júlio de Matos Ibiapina; Ambrósio Schupp; Tia Lenita; Antônio Sales|Antônio Salles; Adélia Maria Woellner; Antônio Girão Barroso; Anayde Beiriz; Jorge Falleiros; Sérgio Vaz; Amadeu Amaral|Amadeu Amaral Penteado; Fernando Vilela; Ernildo Stein|Ernildo Jacob Stein; Abel Silva; Adherbal de Carvalho|Aderbal de Carvalho; Ângelo Machado|Ângelo B.M Machado; Betty Mindlin; Alberto da Cunha Melo; Alberto Rangel; Alaíde Lisboa; Francisco de Assis Almeida Brasil; Thereza Santos|Jaci dos Santos; Antônio Xerxenesky; Ana Terra; Antônio Francisco da Costa e Silva; Pereira da Silva; Augusto Emílio Zaluar; Armando Freitas Filho; Benjamin Teixeira de Aguiar; Francisco Riopardense de Macedo|Riopardense de Macedo; Silveira Bueno; Geovani Martins; Geraldo Holanda Cavalcanti; Fábio Yabu; Fernanda Santos; Cristino Wapichana|Cristino Wapixana; Cidinha da Silva; Carlos Cardoso; Telmo Vergara; Glauco Rodrigues Corrêa; Dunshee de Abranches; Henriqueta Martins Catharino|Henriqueta Catharino; Isaías Pessotti; Inglês de Sousa; Jacques Marcovitch; Ives Gandra Martins; Ivan Junqueira; Jorge Medauar; Eduardo Moreira; Maria Helena de Moura Neves; Anita Orientar; Paulo Ghiraldelli|Paulo Ghiraldelli Jr.; Leodegária de Jesus; Esther Dweck; Paola Giometti; Tiago Ferro; Carla Bessa; Marcelo Labes; Mário Ottoboni; Joselia Aguiar; Heloísa Maranhão; Ana Paula Lisboa; Fuad Noman; Corina Coaraci|Corina Coaracy
mu_rockbr
+e Nervosa; Crypta
+m Holocausto; Almah; Tuatha de Danann|Thuata de danann; Semblant; Chakal; Violator; Apocalypse; Shadowside; Claustrofobia; Ave Sangria; Cólera|Banda Cólera; Bacamarte; Stress; Arandu Arakuaa; Mindflow; Rádio Táxi; Golden Boys; Renato e Seus Blue Caps|Blue Caps; The Jet Blacks; De La Tierra; Zumbi do Mato; Yahoo; Antidemon; Symbols|Symbols of time; Loustal; Vênus; Iahweh; Bixo da Seda; Deny & Dino|Deny e dino; Black Drawing Chalks; Nove Mil Anjos; Tierramystica; Udora; MegaDriver; The Fevers|Fevers; Executer; Egotrip; Sagrado Coração da Terra; TNT; Tutti Frutti; Twister|Banda Twister; As Mercenárias; El Efecto; U.D.R.; Armored Dawn; Dismal Foresight; Holder Death Metal
+l Dazaranha; DeFalla; Apanhador Só; Drowned; LS Jack; Madame Saatan; Garage Fuzz; Garotos da Rua|Garotos de Rua; Cabine C; Cidadão Quem; Caravellus; A Bolha; Pata de Elefante; Revolucionnários; Repolho; Cassis; TH6; Taranatiriça; The Mist; Terra Celta; Voz da Verdade; Banda Metalurgia; A Banca; Bula; Erodelia; Ceremonya; Leela; Armahda; Astaroth; Atomic Winter; E A Terra Nunca Me Pareceu Tão Distante; Terraplana; Aristóteles de Ananias Jr.; Moto Perpétuo; Djangos; Insulto Oculto; Maldita; Aborto Elétrico|Aborto Eléctrico; Catedral|Banda catedral; Orakulo; Orla Orbe; Playmobille; Cravo Carbono; Cravo e Canela; Seu Cuca; Rumbora; Sugar Kane; The Originals; Tubaína|Tubaína Zero; Virna Lisi; Aeroilis; Arion; A Barca do Sol; Pedra Letícia; Validuaté; Platina; Tantra; Tempus; Sex Beatles; Baranga; A Chave; Mattilha; Sioux 66; Cogumelo Plutão; King of Bones; Plutão Já Foi Planeta; The Galaxies; Spray; Amen Corner; Gallena; Slavery; Maria Bacana; Marrakesh; Jovens Ateus; Hurricanes; Solomon Kane; Anjos da Noite; Sophia Chablau e Uma Enorme Perda de Tempo
mx_humorista
>e Zezé Macedo
mx_youtuber_br
>r CazéTV; Alanzoka; Gkay; Viih Tube; Rafa Kalimann; Jade Picon; BRKsEDU; Zangado; Fred (Desimpedidos); Desimpedidos; Gato Galáctico; Mari Maria; Bruna Vieira; Niina Secrets; Baiano; Paulinho o Loko; YoDa; Nerdologia; Atila Iamarino; Pirula; Ciência Todo Dia; Space Today; Rico Melquiades
>e Spok; Edukof; Rafa e Luiz; Viniccius13; Velberan; Jovem Nerd; Azaghal
mx_apresentador
>r Sabrina Sato; Renata Vasconcellos; Marcelo Rezende; Otávio Mesquita; Sonia Abrão; Luciana Gimenez; Fábio Porchat; Patrícia Poeta; Sandra Annenberg; Glória Maria; Cesar Filho; Adriane Galisteu; Roberto Justus; Fernanda Lima; Fernanda Gentil; Milton Neves; Neto; Renata Fan; Silvia Abravanel; Marília Gabriela; Tatá Werneck; Regina Casé; Ivete Sangalo; Cátia Fonseca; Márcia Goldschmidt; Flávio Cavalcanti; J. Silvestre; Bolinha; Cid Moreira; Sérgio Chapelin; Zeca Camargo; Evaristo Costa; Reinaldo Gottino; Ticiane Pinheiro
>e Astrid Fontenelle; Marina Person; Cazé Peçanha; Sarah Oliveira; Sérgio Mallandro; Nelson Rubens; Leão Lobo; Clodovil; Mônica Iozzi; Penélope Nova; Max Fivelinha; Sílvio Luiz; Luciano do Valle; Luiz Bacci
am_ator
>r Deborah Secco; Giovanna Antonelli; Alexandre Nero; Alinne Moraes; Adriana Esteves; Murilo Benício; Cláudia Raia; Edson Celulari; Tarcísio Meira; Francisco Cuoco; Lima Duarte; Vera Fischer; Marieta Severo; Marco Nanini; Guta Stresser; Malvino Salvador; Thiago Lacerda; Marcello Novaes; Eri Johnson; Humberto Martins; Marcos Palmeira; Jesuíta Barbosa; Alanis Guillen; Dira Paes; Osmar Prado; Juliano Cazarré; Letícia Sabatella; Camila Pitanga; Isis Valverde; Sophie Charlotte; Daniel de Oliveira; Chay Suede; Agatha Moreira; Bruno Gagliasso; Caio Castro; Rafael Vitti; Larissa Manoela; Maisa; Mel Maia; Klara Castanho; Klebber Toledo; Camila Queiroz; Bianca Bin; Miguel Falabella; Marisa Orth; Andréa Beltrão; Heloísa Périssé; Drica Moraes; Mateus Solano; Vladimir Brichta; Alice Wegmann; Humberto Carrão; Malu Mader; Letícia Spiller; Danielle Winits; Carolina Dieckmann; Christiane Torloni; Maitê Proença; Sônia Braga; Betty Faria; Nicette Bruno; Paulo Goulart; Laura Cardoso; Eva Wilma; Tônia Carrero; Paulo Autran; Paulo Gracindo; Milton Gonçalves; Ruth de Souza; Zezé Motta; Grande Otelo; Mazzaropi; Oscarito; Dercy Gonçalves; Ary Fontoura; Stênio Garcia; Reginaldo Faria; José de Abreu; Matheus Nachtergaele; Irandhir Santos; Seu Jorge; Alice Braga; Rodrigo Lombardi; Marcelo Serrado; Marcos Pasquim; Eriberto Leão; Murilo Rosa; Henri Castelli; Fiuk; Fernanda Vasconcellos; Fernanda Paes Leme; Samara Felippo; Deborah Evelyn; Júlia Lemmertz; Cássio Gabus Mendes; Bárbara Paz; Sophia Abrahão; Lua Blanco; Mel Fronckowiak; Letícia Colin; Nicolas Prattes; Jade Picon; Sheron Menezzes; Thiago Martins; Douglas Silva; Leandro Firmino; Jonathan Haagensen; Babu Santana; Milhem Cortaz; Maeve Jinkings; Karine Teles; Regina Casé; Gero Camilo; Caio Blat; Maria Ribeiro; Clarice Falcão; Gregório Duvivier; Danton Mello; Luana Piovani; Nívea Stelmann; Totia Meireles; Paulo Betti; Zezé Polessa; Louise Cardoso; Ney Latorraca; Cláudia Jimenez; Raul Cortez; Paulo José; Walmor Chagas; Cacilda Becker; Sérgio Cardoso; Jardel Filho; Hugo Carvana; Antônio Pitanga; Luís Melo; Chico Díaz; Júlio Andrade; João Miguel; Rafael Cardoso; Bianca Rinaldi; Lavínia Vlasak; Mel Lisboa; Juliana Knust; Juliana Silveira; Isabel Fillardis; Cris Vianna; Lucas Leto; Diego Martins; Gabriel Leone; Marcos Winter; Marcos Frota; Mário Gomes; Guilherme Fontes
>e Tássia Camargo; Carla Marins; Sérgio Reis; Lucinha Lins; Carlos Vereza; Othon Bastos; Leonardo Villar; Yoná Magalhães; Dina Sfat; Leila Diniz; Norma Bengell; Odete Lara; Rosamaria Murtinho; Mauro Mendonça; Nathalia Timberg; Bibi Ferreira; Procópio Ferreira; Orlando Drummond; Sidney Magal; Luciano Szafir; Fábio Lago; Rosi Campos; Sérgio Mamberti; Dan Stulbach; Eduardo Moscovis; Marcos Paulo; Herson Capri; Floriano Peixoto; Raul Gazolla; Leonardo Vieira; Igor Rickli; Aline Wirley; Guilherme Winter; Milena Toscano; Bianca Castanho; Débora Nascimento; Kayky Brito; Fernanda Rodrigues; Monique Alfradique; Bruna Linzmeyer; Bruna Lombardi; Carlos Alberto Riccelli; Maria Casadevall; Maria Flor; Maria Padilha; Mariana Rios; Juliana Alves; Juliana Didone; Juliana Paiva; Giulia Gam; Emanuelle Araújo; Elizangela; Ellen Rocche; Denise Del Vecchio; Christine Fernandes; Carolina Ferraz; Carol Castro; Caco Ciocler; Bete Mendes; Beth Goulart; Antonio Calloni; Ana Lúcia Torre; Alessandra Maestrini; Tarcísio Filho; Letícia Persiles; Giovanna Chaves; Finn Wolfhard; Noah Schnapp; Sadie Sink; Florence Pugh; Austin Butler; Jacob Elordi; Paul Mescal; Anya Taylor-Joy; Tânia Maria
es_jogadoresbr
>r David Luiz; Djalma Santos; Gilmar; Bellini; Zizinho; Ademir de Menezes; Müller; Ganso; Pedro; Bruno Henrique; Everton Ribeiro; Diego Alves; Rodrigo Caio; Fernandinho; Victor; Zetti; Leão; Weverton; Bento; Igor Jesus; Bremer; Fabinho; Joelinton; André; Yuri Alberto; Dudu; Raphael Veiga; Gustavo Scarpa; Rony; Zé Rafael; Evair; Viola; Marcelinho Carioca; Juninho Paulista; Kléberson; Roque Júnior; Belletti; Ânderson Polga; Zé Elias; Mazinho; Raí; Branco; Aldair; Ricardo Gomes; Túlio Maravilha; Casagrande; Zenon; Ataliba; Neto; Roger Guedes; Jadson; Elias; Ralf; Fagner; Obina; Tita; Reinaldo; Serginho Chulapa; Paulo Isidoro; Clodoaldo; Félix; Everaldo; Brito; Paulo César Caju; Marinho Chagas; Roberto Dinamite; Acácio; Carlos Germano; Mauro Galvão; Kléber Gladiador; Thiago Neves; Hernanes; Mineiro; Jorge Wagner; Grafite; Amoroso; Cicinho; Fabão; Alex Silva; Alex Dias; França
>e Diego Tardelli; Réver; Marcos Rocha; Pierre; Deyverson; Gabriel Menino; Wendel; Arthur; Jardel; Paulo Nunes; Dinho; Taison; Fernandão; Adriano Gabiru; Rafael Sóbis; Nilmar; Leandro Damião; Giuliano; Edenilson; Amarildo; Quarentinha; Heleno de Freitas; Liedson; Élber; Sonny Anderson; Marcos Assunção; Fábio Aurélio; Sylvinho; Edu Gaspar; Naldo; Lincoln; Arouca; Edu Dracena; Rafael Cabral; Robert; Giovanni; Serginho; Marcos Leonardo; Gustavo Henrique; Lucas Veríssimo; Felipe Anderson; Léo Ortiz; Léo Pereira; Kaio Jorge; Matheus Pereira; Lucas Silva; Murilo Cerqueira; Vitor Reis; Maurício
am_musico
>r Luísa Sonza; Iza; Gloria Groove; Simone Mendes; Lauana Prado; Murilo Huff; Roberta Miranda; Sérgio Reis; Almir Sater; Nattan; Zé Vaqueiro; Tarcísio do Acordeon; Barões da Pisadinha; Mari Fernandez; Felipe Amorim; Solange Almeida; Aviões do Forró; Calcinha Preta; Magníficos; Falamansa; Dominguinhos; Elba Ramalho; Alceu Valença; Zé Ramalho; Geraldo Azevedo; Fagner; Belchior; Ednardo; MC IG; MC Pedrinho; MC Gui; MC Davi; MC Poze do Rodo; Oruam; MC Cabelinho; Filipe Ret; Teto; WIU; Veigh; Kayblack; Xamã; Djonga; Projota; Rashid; Rael; Sabotage; MV Bill; Marcelo D2; Planet Hemp; Gabriel o Pensador; Hungria; Haikaiss; Costa Gold; BK; Baco Exu do Blues; Major RD; L7nnon; Chefin; Tz da Coronel; Borges; Delacruz; Latino; Perlla; Mr. Catra; MC Leozinho; Bonde do Tigrão; Furacão 2000; Dennis DJ; Vintage Culture; Bruno Martini; Cat Dealers; Lexa; MC Rebecca; Pocah; Jojo Todynho; Tati Zaqui; Duda Beat; Marina Sena; Liniker; Tiago Iorc; Anavitória; Vitor Kley; Melim; Lagum; Jão; Priscilla Alcantara; Luan Pereira; Vanessa da Mata; Maria Gadú; Adriana Calcanhotto; Cássia Eller; Zélia Duncan; Céu; Tulipa Ruiz; Mallu Magalhães; Marcelo Camelo; Los Hermanos; Maria Rita; Ed Motta; Sandra de Sá; Cassiano; Hyldon; Wilson Simonal; Jair Rodrigues; Nara Leão; João Gilberto; Toquinho; Guilherme Arantes; Fiuk; Erasmo Carlos; Wanderléa; Jerry Adriani; Ronnie Von; Ira!; Kid Abelha; Blitz; RPM; Ultraje a Rigor; Biquini Cavadão; Nenhum de Nós; Lobão; Marina Lima; Léo Jaime; Pato Fu; Fresno; Forfun; Restart; Cine; Tihuana; Matanza; Angra; Ratos de Porão; Lenine; Zeca Baleiro; Chico César; Carlinhos Brown; Banda Eva; Asa de Águia; Durval Lelys; É o Tchan; Harmonia do Samba; Xanddy; Parangolé; Léo Santana; Psirico; Araketu; Olodum; Timbalada; Saulo Fernandes; Margareth Menezes; Netinho; Terra Samba; Companhia do Pagode; Clara Nunes; Jorge Aragão; Fundo de Quintal
>e João Nogueira; Bezerra da Silva; Dudu Nobre; Rodriguinho; Netinho de Paula; Vou pro Sereno; Loubet; Bruna Viola; Yasmin Santos; Mariana Fagundes; Tierry; Reginaldo Rossi; Amado Batista; Waldick Soriano; Agnaldo Timóteo; Wando; Joelma; Gaby Amarantos; Zaynara; Dominó; Polegar; Oficina G3; Rosa de Saron; Padre Marcelo Rossi; Padre Fábio de Melo; Eyshila; Kleber Lucas; Regis Danese; Mattos Nascimento; Fernanda Brum; Morada; Kailane Frauches; Midian Lima; Valesca Mayssa; Samuel Messias; Gerson Rufino; BaianaSystem; Francisco, el Hombre; Rubel; Tim Bernardes; Boogarins; Supercombo; Far From Alaska; Scalene; Black Pantera; Crypta; Nervosa; Dead Fish; Dance of Days; Gilsons; Luedji Luna; Xênia França; Mahmundi; Jaloo; Majur; Linn da Quebrada; Peso Pluma; Chappell Roan; Tate McRae; Gracie Abrams; Benson Boone; Teddy Swims; Doechii; Tyla; Kali Uchis; Tyler, the Creator; Playboi Carti; Jennie; Lisa; Jungkook; Enhypen; Ateez; Katseye; RAYE; Charli XCX; Conan Gray; Laufey; The Neighbourhood; Cigarettes After Sex; Mitski; Tame Impala; Twenty One Pilots; Maroon 5; OneRepublic; Bring Me the Horizon; Sleep Token; Ghost; Limp Bizkit
mx_filme_br
>r Minha Mãe É uma Peça 2; Aquarius; O Som ao Redor; Somos Tão Jovens; Faroeste Caboclo; Elis; Tim Maia; Olga; Zuzu Angel; Pixote; Deus e o Diabo na Terra do Sol; Terra em Transe; Bye Bye Brasil; O Quatrilho; O que É Isso, Companheiro?; Abril Despedaçado; Madame Satã; Cidade Baixa; Estômago; Saneamento Básico; O Homem que Copiava; Lavoura Arcaica; Bicho de Sete Cabeças; Chico Xavier; Nosso Lar; Xuxa e os Duendes; Os Saltimbancos Trapalhões; Marighella; Medida Provisória; A Vida Invisível; Cabra Marcado para Morrer; Ilha das Flores; Edifício Master; Jogo de Cena; Macunaíma; O Bandido da Luz Vermelha; Vidas Secas (filme); O Cangaceiro; Limite; O Menino e o Mundo; Uma História de Amor e Fúria; Tatuagem; Baile Perfumado; Boi Neon; Pacarrete; Marte Um; Mato Seco em Chamas
>e Pureza; O Invasor; A Hora da Estrela; Eles Não Usam Black-Tie; Linha de Passe; Terra Estrangeira; Temporada; Arábia
cu_novelas
>r Segundo Sol; Amor de Mãe; Um Lugar ao Sol; Mania de Você; Carinha de Anjo; Floribella; Jesus; Gênesis; Reis; Mulheres de Areia; Que Rei Sou Eu?; Rainha da Sucata; Vamp; O Beijo do Vampiro; Quatro por Quatro; A Próxima Vítima; História de Amor; Anjo Mau; Torre de Babel; Uga Uga; Porto dos Milagres; Duas Caras; Viver a Vida; Passione; Insensato Coração; Em Família; Babilônia; A Regra do Jogo; Velho Chico; A Lei do Amor; O Sétimo Guardião; Três Irmãs; Ti Ti Ti; Lado a Lado; Joia Rara; Boogie Oogie; Além do Tempo; Haja Coração; Rock Story; Pega Pega; Bom Sucesso; Verão 90; Órfãos da Terra; Éramos Seis; Salve-se Quem Puder; Quanto Mais Vida, Melhor!; Cara e Coragem; Fuzuê; Família É Tudo; Volta por Cima; Mar do Sertão; Amor Perfeito; Elas por Elas
mx_serie_br
>r Força-Tarefa; Armação Ilimitada; Confissões de Adolescente; Castelo Rá-Tim-Bum; Mundo da Lua; Capitu; Hoje é Dia de Maria; Anos Rebeldes; Os Maias; A Muralha; Ligações Perigosas; O Caçador; Supermax
mx_tv_br
>r Domingão com Huck; Vídeo Show; Globo Esporte; Esporte Espetacular; Globo Rural; Programa do Jô; Lady Night; Show do Milhão; Roda a Roda; Bom Dia & Cia; Hora do Faro; Cidade Alerta; Balanço Geral; Legendários; Brasil Urgente; Superpop; Casseta & Planeta; TV Pirata; Escolinha do Professor Raimundo; Os Trapalhões; Sai de Baixo; A Grande Família; Tá no Ar; Planeta Xuxa; TV Colosso; TV Globinho; Clube da Criança; Balão Mágico; Fama
>e Roda Viva; Cocoricó; Rá-Tim-Bum; Glub Glub; X-Tudo; Vila Sésamo; Provocações; Viva o Gordo; Família Trapo; Programa Livre; Fantasia; Sabadão Sertanejo; Saia Justa; Auto Esporte; Pequenas Empresas & Grandes Negócios; Clube do Bolinha
mx_marca_br
>r Inter; PicPay; Ponto Frio; Marisa; Pernambucanas; Malwee; Schutz; Penalty; Rainha; Democrata; Itaipava; Ypióca; 51; Velho Barreiro; Dolly; Tubaína; Guaraná Jesus; Piraquê; Marilan; Vitarella; Mabel; Swift; Aurora; Itambé; Piracanjuba; Italac; Vigor; Batavo; Tirol; Tio João; Camil; Yoki; Pilão; 3 Corações; Café do Ponto; Santa Clara; Quero; Predilecta; Gol; Azul; Varig; Vasp; Votorantim; WEG; iFood; 99; Positivo; Multilaser; Intelbras; Gradiente; CCE; Semp; Britânia; Mondial; Arno; Walita; Consul; Brastemp; Esmaltec; Dako; Atlas; Continental
>e EMS; Medley; Eurofarma; Hypera; Aché; Drogasil; Pague Menos; Panvel; Ultrafarma; Estrela; Tilibra; Foroni; Caloi; Monark; Gurgel; Troller; Agrale; Tok&Stok; Etna; Telhanorte; Colcci; Forum; Ellus; Richards; Animale
mx_podcast_br
>r Naruhodo; Medo e Delírio em Brasília; Rapaduracast; Matando Robôs Gigantes; Bom Dia, Obvious; Calcinha Larga; Market Makers; Stock Pickers; Durma com Essa
mx_tecnico
>r Rogério Ceni; Joel Santana; Emerson Leão; Oswaldo de Oliveira; Levir Culpi; Paulo Autuori; Ramón Díaz; Jorge Sampaoli; Luís Castro; Artur Jorge; Leonardo Jardim
>e Marcelo Gallardo; Vicente Feola; Aymoré Moreira; Cláudio Coutinho; Sebastião Lazaroni; Evaristo de Macedo; Rubens Minelli; Ênio Andrade
mx_goleiro
>r Paulo Victor
>e Hope Solo; Letícia Izidoro
es_atletasbr
>r Filipe Toledo; Bia Souza; Bruno Fratus; Ana Marcela Cunha; Gustavo Borges; Fernando Scherer; Thiago Pereira; Joanna Maranhão; Etiene Medeiros; Poliana Okimoto; Diego Hypólito; Daniele Hypólito; Arthur Nory; Flávia Saraiva; Jade Barbosa; Sandro Dias; Letícia Bufoni; Pedro Barros; Kelvin Hoefler; Augusto Akio; Adriano de Souza; Tatiana Weston-Webb; Maya Gabeira; Carlos Burle; Minotauro; Lyoto Machida; Vitor Belfort; Wanderlei Silva; Royce Gracie; Rickson Gracie; Charles do Bronx; Alex Poatan; Cris Cyborg; Júnior Cigano; Fabrício Werdum; Maurício Shogun; Rafael dos Anjos; Demian Maia; Deiveson Figueiredo; Maguila; Robson Conceição; Hebert Conceição; Esquiva Falcão; Yamaguchi Falcão; Servílio de Oliveira; Aurélio Miguel; Rogério Sampaio; Sarah Menezes; Tiago Camilo; Leandro Guilheiro; Rafael Silva; Flávio Canto; Ketleyn Quadros; Larissa Pimenta; Willian Lima; Daniel Cargnin; Serginho; Bruninho; Ricardinho; Lucão; Lucarelli; Wallace; Murilo; Dante; Gustavo Endres; Marcelo Negrão; Tande; Maurício; Nalbert; Bernard; Renan Dal Zotto; William; Sheilla; Fabiana; Thaísa; Jaqueline; Fofão; Paula Pequeno; Fernanda Garay; Dani Lins; Gabi Guimarães; Rosamaria; Ana Moser; Fernanda Venturini; Leila; Virna; Sandra Pires; Ricardo; Emanuel; Alison Cerutti; Bruno Schmidt
>e Marcelo Ferreira; Ana Sátila; Pepê Gonçalves; Nelson Prudêncio; Robson Caetano; Claudinei Quirino; Jadel Gregório; Daniel Dias; Terezinha Guilhermina; Alan Fonteles; Petrúcio Ferreira; Clodoaldo Silva; Yane Marques; Natália Falavigna; Maicon Andrade; Edival Pontes; Henrique Avancini; Renato Rezende; Felipe Wu; Guilherme Paraense; Nicholas Santos; Guilherme Costa; Kaio Márcio; Felipe França; Fabíola Molina; Ricardo Prado; Djan Madruga; Zequinha Barbosa
mx_ufc
>r Islam Makhachev; Ilia Topuria; Max Holloway; Dustin Poirier; Sean O'Malley; Merab Dvalishvili; Khamzat Chimaev; Dricus du Plessis; Tom Aspinall; Francis Ngannou; Stipe Miocic; Daniel Cormier; Brock Lesnar; Nate Diaz; Nick Diaz; Cris Cyborg
>e Paulo Borrachinha; Carlos Prates; Caio Borralho; Virna Jandiroba; Cláudia Gadelha; Jailton Malhadinho; Edson Barboza; Thiago Marreta; Ronaldo Jacaré; Alistair Overeem; Pedro Rizzo; Marco Ruas; Erick Silva; Amanda Ribas; Taila Santos; Bethe Correia
mx_volei
>r Ricardinho; Lucão; Murilo; Dante; Gustavo Endres; Marcelo Negrão; Tande; Nalbert; Macris; Carol
>e Karch Kiraly; Earvin Ngapeth; Wilfredo León; Paola Egonu; Tijana Bošković; Zhu Ting; Regla Torres; Mireya Luis; Kim Yeon-koung; Yuki Ishikawa
mx_jogo_celular
>r Wild Rift; Block Blast; Pou; Hill Climb Racing; Crossy Road; Jetpack Joyride; Real Racing; Coin Master; Homescapes; Gardenscapes; Royal Match; Toon Blast
>e Farmville; Zenless Zone Zero; Wuthering Waves; Paciência; Sudoku; Domino; Truco; Buraco; UNO!; Ludo King; 2048; Tetris
mu_sertanejo
>r Lauana Prado; Luan Pereira; Murilo Huff; Gustavo Mioto; Lucas Lucco; Loubet; Mariana Fagundes
>e Bruna Viola; Yasmin Santos; Trio Parada Dura; Inezita Barroso; Juliano Cezar; Luiza Martins
mu_funk
>r MC IG; MC Pedrinho; MC Gui; MC Davi; MC Poze do Rodo; MC Cabelinho; Mr. Catra; MC Leozinho; Bonde do Tigrão; Furacão 2000; Dennis DJ; Lexa; MC Rebecca; Pocah; Jojo Todynho; Tati Zaqui; Gaiola das Popozudas; MC Sapão; MC Kekel; MC Fioti
>e MC G15; MC WM; MC Mirella; MC Dricka; MC Joãozinho VT; MC PH; MC Paiva; MC Neguinho do Kaxeta; MC Carol; MC Zaac; MC Jerry Smith; MC Bin Laden; MC Brinquedo; MC João; MC Menor da VG; MC Smith; Bonde das Maravilhas; DJ Marlboro; MC Tikão; MC Bruninho
mu_rapbr
>r Projota; Veigh; Xamã; Kayblack; Teto; WIU; Oruam; Baco Exu do Blues; Planet Hemp; Gabriel o Pensador; Hungria; Haikaiss; Costa Gold; Major RD; Chefin; Tz da Coronel; Borges; Delacruz; Rashid; Rael; Rincon Sapiência; Karol Conká; Flora Matos; Drik Barbosa; Don L; Black Alien
>e Dexter; Facção Central; Ndee Naldinho; RZO; Thaíde; DJ Hum; Edi Rock; Ice Blue; KL Jay; GOG; Câmbio Negro; Detentos do Rap; Froid; Sant; Luccas Carlos; Derek; Recayd Mob; Raffa Moreira; Kyan; Leall; Coruja BC1; Kamau; Inquérito; Nog; Yunk Vino; Duzz; Diomedes Chinaski; Akira Presidente; Funkero
mu_pagode
>r Mumuzinho; Pixote; Xande de Pilares; Fundo de Quintal; Soweto; Os Travessos; Rodriguinho; Katinguelê; Salgadinho; Negritude Júnior; Netinho de Paula; Molejo; Anderson Leonardo; Art Popular; Karametade
>e Jeito Moleque; Inimigos da HP; Imaginasamba; Bom Gosto; Tiee; Suel; Bruno Cardoso; Chrigor; Vou pro Sereno; Atitude 67; Doce Encontro; Os Morenos; Almir Guineto; Sombrinha; Di Propósito; Grupo Raça; Lucas Morato; Samprazer
mu_samba
>r Fundo de Quintal; João Nogueira; Bezerra da Silva; Dudu Nobre; Xande de Pilares; Demônios da Garoa; Originais do Samba; Nelson Cavaquinho; Elza Soares; Jair Rodrigues; Benito Di Paula; Agepê; Luiz Ayrão; Almir Guineto; Jovelina Pérola Negra; Leci Brandão; Neguinho da Beija-Flor; Jamelão; Monarco; Candeia; Nelson Sargento
>e Wilson das Neves; Moacyr Luz; Teresa Cristina; Roberta Sá; Mariene de Castro; Mart'nália; Aracy de Almeida; Ataulfo Alves; Ary Barroso; Dorival Caymmi; Ismael Silva; Donga; Pixinguinha; Wilson Batista; Geraldo Pereira; Lupicínio Rodrigues; Germano Mathias; Dicró; Zé Kéti; Elton Medeiros; Mauro Duarte; Clementina de Jesus; Sombrinha; Luiz Carlos da Vila; Nei Lopes; Riachão; Batatinha; Fabiana Cozza; Pretinho da Serrinha; Délcio Carvalho; Noca da Portela
mu_forro
>r Nattan; Mari Fernandez; Felipe Amorim; Magníficos; Falamansa; Elba Ramalho; Alceu Valença; Geraldo Azevedo; Sivuca; Jackson do Pandeiro; Trio Nordestino; Genival Lacerda; Flávio José; Targino Gondim; Rastapé; Bicho de Pé; Trio Virgulino
>e Saia Rodada; Raí Saia Rodada; Forró do Muído; Desejo de Menina; Taty Girl; Jonas Esticado; Gabriel Diniz; Matheus Fernandes; Avine Vinny; Eric Land; Vitor Fernandes; Dorgival Dantas; Waldonys; Anastácia; Lucy Alves; Os 3 do Nordeste; Petrúcio Amorim; Toca do Vale; Iguinho e Lulinha; Mano Walter; Unha Pintada; Colo de Menina
mu_axe
>r Durval Lelys; Xanddy; Parangolé; Araketu; Tatau; Carlinhos Brown; Saulo Fernandes; Margareth Menezes; Netinho; Terra Samba; Companhia do Pagode; Babado Novo; Cheiro de Amor; Alinne Rosa; Banda Beijo
>e Tuca Fernandes; Gerônimo; Banda Mel; Ricardo Chaves; Gera Samba; Compadre Washington; Beto Jamaica; Rapazolla; Tomate; Gang do Samba; Márcia Freire; Edcity; Fantasmão; La Fúria; Oh Polêmico; BaianaSystem; Cortejo Afro; Ninha; Lazzo Matumbi
mu_gospel
>r Oficina G3; Rosa de Saron; Padre Marcelo Rossi; Padre Fábio de Melo; Eyshila; Kleber Lucas; Regis Danese; Mattos Nascimento; Fernanda Brum; Morada; Kailane Frauches; Midian Lima; Valesca Mayssa; Samuel Messias; Gerson Rufino; Priscilla Alcantara; André Valadão; Mariana Valadão; Nívea Soares; Trazendo a Arca; Toque no Altar; Davi Sacer
>e Shirley Carvalhaes; Lauriete; Elaine de Jesus; Jozyanne; Ludmila Ferber; Cristina Mel; Marquinhos Gomes; Sérgio Lopes; Daniela Araújo; Os Arrais; Lorena Chaves; Tanlan; Livres para Adorar; Gabriel Guedes; Stella Laura; Vanilda Bordieri; Ton Carfi; Pregador Luo; Apocalipse 16; Gisele Nascimento; Ministério Adoração e Vida; Discopraise; Jessé Aguiar; Eli Soares; Felipe Rodrigues
mu_reggae
>r Planta e Raiz; Ponto de Equilíbrio; Chimarruts; Mato Seco; Leões de Israel; Adão Negro; Inner Circle; Big Mountain; Steel Pulse; Burning Spear; Gregory Isaacs; Dennis Brown; Toots and the Maytals; Black Uhuru; Israel Vibration; Groundation; SOJA
>e Rebelution; Stick Figure; Iration; Koffee; Buju Banton; Beenie Man; Shabba Ranks; Barrington Levy; Eek-A-Mouse; Yellowman; King Tubby; Rita Marley; Julian Marley; Stephen Marley; Ky-Mani Marley; Skip Marley; Third World; Aswad; Maxi Priest; Desmond Dekker; Culture; Sine Calmon; Ini Kamoze; Tarrus Riley; Anthony B; Luciano; John Holt; Ken Boothe; Bob Andy; Marcia Griffiths; Dirty Heads
mu_metal
>r Dio; Helloween; Blind Guardian; Nightwish; Epica; Within Temptation; Evanescence; Limp Bizkit; Linkin Park; Disturbed; Bullet for My Valentine; Trivium; Lamb of God; Mastodon; Gojira; Ghost; Sleep Token; Bring Me the Horizon; Spiritbox; Jinjer; Behemoth; Cannibal Corpse; Death; Morbid Angel; Obituary; Deicide; Mayhem; Burzum; Darkthrone; Dimmu Borgir; Cradle of Filth; Venom
>e Mercyful Fate; King Diamond; Candlemass; Symphony X; Stratovarius; Sonata Arctica; Rhapsody of Fire; Kamelot; HammerFall; Sabaton; Powerwolf; Amon Amarth; Children of Bodom; In Flames; Dark Tranquillity; At the Gates; Accept; Scorpions; Saxon; Savatage; Queensrÿche; Fear Factory; Machine Head; Soulfly; Cavalera Conspiracy; Testament; Exodus; Overkill; Kreator; Sodom; Destruction; Krisiun; Shaman; Viper; Korzus; Nervosa; Crypta; Sarcófago; Babymetal; Ministry; Static-X; Mudvayne; Drowning Pool; Godsmack; Papa Roach; Lacuna Coil; Ensiferum; Eluveitie; Korpiklaani; Hatebreed; Parkway Drive; Architects; Meshuggah; Lorna Shore; Electric Wizard; Sleep; Paradise Lost; My Dying Bride; Anathema; Type O Negative; Emperor; Immortal; Bathory; Celtic Frost
cm_pizza
>r Siciliana
>e Ovomaltine; Burrata
cm_pastel
>r Romeu e julieta; Carne com ovo
>e Catupiry; Nutella; Pernil; Linguiça; Strogonoff; Queijo coalho
cm_fastfood
>e White Castle; Krispy Kreme; Panda Express; Chipotle; Jollibee; Pollo Campero; Patroni; Bullguer; Pret A Manger; Quiznos; Long John Silver's; Whataburger; Hardee's; Checkers; Raising Cane's; Wingstop; Nando's
cm_redebr
>e Croasonho; Quiosque Chopp Brahma; Amor aos Pedaços; Graal
cm_salgadinho
>r Stax; Mendorato
>e Takis; Cheetos Lua; Kettle; Funyuns; Bugles
cm_comidarua
>r Pamonha; Yakisoba; Batata frita; Maçã do amor; Cocada; Raspadinha; Geladinho; Pão de queijo; Kibe
>e Tacacá; Gyros; Sanduíche de pernil; Choripán; Empanada; Arepa; Fish and chips; Batata recheada; Satay; Corn dog
co_supermercado
>r Oxxo; Lopes
>e Tauste; Festval; Pinheiro; Spani; Joanin
mx_brega
>r Falcão; Kelvis Duran; Bartô Galeno; Companhia do Calypso; Unha Pintada; Tierry; Genival Santos
mx_meme_br
>r Receba; Silvio Santos (meme); Juliette (BBB); Gil do Vigor
>e Xaropinho; Seu Madruga (meme)
mx_selecao_atual
>r Léo Pereira; Douglas Santos; Caio Henrique; Carlos Augusto; Andrey Santos; Jean Lucas
>e Samuel Lino; John; Léo Jardim; Matheus Pereira; Gabriel Sara; Abner
co_cosmeticos
>r CeraVe; Phebo
>e Shiseido; Anastasia Beverly Hills; Nars; Charlotte Tilbury; Kiehl's; Avène; Eucerin; Isdin; The Ordinary; Pantene; Kérastase; Wella; Salon Line; Lola Cosmetics; Seda; Tresemmé; Elseve; Zanphy; Max Love; Bepantol
# ---- 24/12: 4ª rodada, bichos, profissões, objetos, lugares, comidas, marcas e lembranças
mx_fazenda
+r Galinha-d'angola|Galinha de angola|Capote
+e Sapo; Papagaio; Garnizé; Novilho; Novilha; Javali; Cisne; Garrote; Emu; Andorinha; Coruja; Codorniz; Calopsita; Periquito; Vira-lata; Mosca; Carrapato
mx_primata
+r Mico-leão-de-cara-dourada; Mico-leão-de-cara-preta
+e Sauá; Zogue-zogue; Macaco-caranguejeiro; Gorila-das-montanhas; Gorila-de-costas-prateadas; Sagui-pigmeu; Soim; King Kong; Neandertal; Homo sapiens; Homo erectus; Australopiteco; Saguim-imperador|Mico-imperador; Guenon; Mangabei
mx_roedor
+r Ouriço; Rato-toupeira; Cutiara
+e Punaré; Hamster-anão; Rato de laboratório; Rato-pelado|Rato-toupeira-pelado; Esquilo-cinzento; Twister
mx_venenoso
+r Formiga; Caranguejeira; Perereca; Escorpião-preto; Víbora; Urutu; Bagre; Mandi; Niquim
+e Ouriço-do-mar; Bicho-preguiça-lento|Lóris; Potó; Mamba-verde; Aranha-lobo; Anêmona; Medusa; Caracol-cone; Salamandra; Cotiara; Boca-de-sapo; Cascavel-diamante; Áspide; Moreia; Peixe-escorpião; Jararacuçu
mx_australia
+r Tubarão-branco; Cobra; Aranha; Calopsita; Possum|Gambá; Planador-do-açúcar|Petauro-do-açúcar; Cisne-negro; Pinguim; Ave-lira; Lagarto-de-gola|Clamidossauro; Peixe-palhaço; Água-viva; Pastor-australiano; Ovelha; Coelho; Camelo
+e Sapo; Tubarão; Tartaruga; Polvo-de-anéis-azuis; Dragão-barbudo; Lóris; Rosela; Canguru-vermelho; Papagaio; Pelicano; Peixe-pedra; Baleia; Golfinho; Dragão-marinho; Búfalo; Kelpie; Boiadeiro-australiano; Mandarim|Diamante-mandarim; Tawny frogmouth; Aranha-de-costas-vermelhas; Cobra-tigre; Cavalo; Raposa; Mosca
mx_pantanal
+r Veado; Macaco; Boi; Cavalo; Cavalo pantaneiro; Carcará; Arara; Arara-vermelha; Papagaio; Jabuti; Teiú; Iguana; Cobra; Jararaca; Gavião; Urubu; Onça-parda; Tamanduá-mirim
+e Porco-monteiro|Porco selvagem; Búfalo; Cutia; Paca; Mão-pelada; Irara; Anhuma|Tachã; Mosquito; Tuvira; Jaú; Traíra; Caramujo; Peixe; Sapo; Coruja; João-de-barro; Periquito; Boca-de-sapo; Cascavel; Tartaruga; Jacutinga; Jaçanã; Cardeal; Gato-mourisco; Curimba|Curimbatá; Cachara; Arraia; Pato; Caranguejo; Cágado; Borboleta; Joaninha; Abelha
amazonia
+r Bicho-preguiça|Preguiça; Tamanduá-bandeira; Tatu; Poraquê|Peixe-elétrico; Sapo; Aranha; Tarântula; Formiga; Mico-leão; Bugio; Guará; Cobra; Jararaca; Coral; Iguana; Camaleão; Quati; Cateto; Lontra; Onça-preta
+e Pacu; Mosquito; Borboleta; Borboleta-azul|Morpho; Vaga-lume; Morcego; Coruja; Beija-flor; Periquito; Perereca; Bacurau; Urubu; Gavião; Garça; Japiim; Japurá; Jaraqui; Matrinxã; Filhote; Dourada; Escorpião; Veado; Jupará; Barrigudo|Macaco-barrigudo; Curica; Arara-azul; Arara-vermelha; Ararajuba; Camarão; Caranguejo; Besouro; Cupim; Abelha; Saúva; Carapanã; Tubarão-touro|Tubarão-cabeça-chata; Rã
toca
+r Aranha; Cobra; Rato; Grilo; Tamanduá; Esquilo; Cutia; Musaranho; Sapo; Ratazana; Tatu-bola; Tatu-bolinha; Lacraia; Equidna
+e Hiena; Tartaruga; Jabuti; Furão; Porquinho-da-índia; Lobo; Saúva; Castor; Aardvark|Porco-formigueiro; Mangusto; Teiú; Zorrilho; Gerbil; Vespa; Abelha; Martim-pescador; Diabo-da-tasmânia; Bicho-de-pé; Rã; Iguana; Pangolim; Camundongo; Siri; Cachorro-do-mato
mx_bicho_perigoso
+r Aranha; Cachorro; Pantera; Urso pardo; Jaguar; Lacraia; Formiga; Sapo; Peixe-elétrico|Poraquê
+e Caravela; Guepardo; Caramujo; Lagarta|Taturana; Boi; Pombo; Jiboia; Lula-gigante; Polvo; Harpia; Coiote; Pulga; Porco-espinho; Ornitorrinco; Baleia; Candiru; Vaca; Ganso; Diabo-da-tasmânia; Barata; Macaco; Gambá; Capivara; Tarântula; Homem|Ser humano; Baleia-assassina; Lince; Tiranossauro
mx_bicho_rapido
+r Cachorro; Peixe-espada; Camelo; Girafa; Veado; Búfalo; Urso; Hiena; Aranha
+e Javali; Elefante; Polvo; Grilo; Mangusto; Morcego; Jacaré; Texugo; Suricato; Suçuarana; Antilocapra; Leopardo-das-neves; Pombo; Coruja; Lontra; Hipopótamo; Rinoceronte; Caracal; Serval
mx_bicho_lento
+r Hipopótamo; Baleia; Bicho-pau; Manatim; Jiboia; Monstro-de-gila
+e Besouro; Formiga; Capivara; Tartaruga-marinha; Tartaruga-gigante; Mamute; Lagosta; Toupeira; Piolho; Carrapato; Sanguessuga; Cupim; Equidna; Sucuri; Bicho-de-pé
mx_bicho_noturno
+r Lobo-guará; Coiote; Cachorro-do-mato; Pangolim; Tigre; Esquilo-voador; Suindara|Coruja-das-torres; Mocho; Toupeira
+e Percevejo; Barbeiro; Cupim; Quati; Capivara; Cangambá; Jaritataca; Doninha; Lince; Pantera; Puma; Esperança; Louva-a-deus; Gerbil; Rato-canguru; Jiboia; Tarântula; Coelho; Caburé; Corujão; Murucututu; Aardvark; Leirão
mx_bicho_pula
+r Aranha; Papa-moscas; Guepardo; Cigarra; Esperança; Sagui; Bode; Raposa; Pantera; Coala; Rato; Cutia; Capivara; Hamster; Chinchila; Zebra
+e Bezerro; Potro; Foca; Peixe; Tainha; Aruanã; Piranha; Alce; Búfalo; Touro; Boi; Suçuarana; Sapo-cururu; Gibão; Chimpanzé; Bugio; Mico; Quokka; Furão; Guaxinim; Serelepe; Leopardo-das-neves; Camurça; Marlim; Tubarão-branco; Cobra; Lobo; Coiote; Percevejo
mx_bicho_bando
+r Pássaro; Urubu; Porco; Cateto; Cachorro; Quati; Rinoceronte; Alce
+e Guará; Salmão; Tainha; Mandril; Sagui; Coiote; Chacal; Ariranha; Lontra; Avestruz; Ema; Emu; Coelho; Jumento; Burro; Mula; Marreco; Cisne; Tilápia; Tucano; Galinha-d'angola; Canário; Tartaruga; Borboleta; Mosca; Barata
mx_bicho_nada
+r Porco; Marreco; Cágado; Boi; Vaca; Gato; Macaco; Lobo; Iguana; Ratão-do-banhado; Gaivota
+e Perereca; Sépia; Náutilo; Homem|Ser humano; Beluga; Narval; Cachalote; Jubarte; Albatroz; Atobá; Lagarto; Dragão-de-komodo; Leão; Canguru; Alce; Veado; Rena; Camelo; Coelho; Preguiça; Tatu; Guaxinim; Besouro; Barata-d'água; Sanguessuga; Tartaruga-marinha; Nutria; Javali; Quati; Ema; Esquilo; Paca; Terra-nova; Vieira
mx_bicho_ovo_ave
+r Galo; Bicho-da-seda; Cavalo-marinho; Caramujo; Siri; Libélula; Louva-a-deus; Gaivota
+e Falcão; Corvo; Andorinha; Pardal; Bem-te-vi; Perereca; Axolote; Teiú; Naja; Píton; Cupim; Marimbondo; Pulga; Traça; Vaga-lume; Cigarra; Emu; Casuar; Garça; Pelicano; Marreco; Galinha-d'angola; Arraia; Piranha; Tilápia; Quero-quero; João-de-barro; Seriema; Tuiuiú; Minhoca; Kiwi
mx_bicho_hiberna
+r Lêmure; Porco; Capivara; Peixe; Carpa; Iguana; Lagartixa; Escorpião; Jiboia; Víbora
+e Sucuri; Lobo; Coruja; Onça; Cão-da-pradaria; Rato; Formiga; Besouro; Mosca; Bacurau|Noitibó; Zorrilho; Toupeira; Camundongo; Teiú; Aranha; Leopardo; Pantera; Percevejo
mx_bicho_inseto_come
+r Sagui; Porco-formigueiro|Aardvark; Tartaruga; Teiú; Mico; Quati; Papa-moscas; Suiriri; Tucano; Codorna; Quero-quero; Garça; Ornitorrinco; Lóris; Hamster
+e Rato; Gato; Cachorro; Porco; Texugo; Zorrilho; Axolote; Tilápia; Aruanã; Dragão-barbudo; Vaga-lume; Tarântula; Caranguejeira; Viúva-negra; Aranha-marrom; Curiango; Urutau; Corvo; Anu|Anu-preto; Papa-formigas; Papa-léguas; Mangusto; Numbat; Bandicoot; Mão-pelada; Jacaré; Crocodilo; Homem; Cobra; Jabuti; Peixe-betta|Betta; Caburé; Falcão; Gavião; Carcará; Pavão; Ganso
mx_bicho_arvore
+r Lagarto; Falcão; Pombo; Gato; Guaxinim; Porco-espinho
+e Gorila; Panda; Bonobo; Muriqui; Mandril; Babuíno; Lóris; Serelepe; Canguru-arborícola; Petauro; Esperança; Urutau; Cardeal; Andorinha; Calopsita; Cacatua; Urubu; Bicho-da-seda; Besouro-rinoceronte; Percevejo; Vaga-lume; Garça; Mutum; Jacu; Aracuã; Leopardo-nebuloso; Cobra-verde; Cobra-papagaio|Periquitamboia; Saguim
mx_bicho_pequeno
+r Tatu-bolinha; Louva-a-deus; Tartaruguinha|Tartaruga; Passarinho|Pássaro; Caramujo; Percevejo; Vespa; Marimbondo
+e Borrachudo; Muriçoca; Mosca-varejeira; Bicho-de-pé; Larva; Bicho-pau; Lambari; Guppy|Lebiste; Peixe-palhaço; Codorna; Morcego; Lagarto; Tanajura; Saúva; Barbeiro; Bicho-da-seda; Esperança; Paquinha; Sanguessuga; Krill; Plâncton; Mandarim; Pintassilgo; Filhote de gato|Gatinho; Sagui-pigmeu; Hamster-anão; Barata-d'água; Tatuí; Ostra; Mexilhão; Marisco
mx_bicho_enorme
+r Águia; Arraia; Polvo; Tartaruga; Zebra; Panda; Lhama; Emu; Harpia
+e Marlim; Atum; Beluga; Narval; Baleia-franca; Baleia-fin; Javali; Gnu; Wapiti; Leopardo; Jaguar; Tigre-siberiano; Kodiak; Mula; Golfinho; Caranguejo-gigante; Casuar; Garanhão; Orangotango; Dugongo; Boto; Capivara; Titanoboa; Pterossauro; Estegossauro; Tubarão-martelo; Lobo; Pelicano; Manta|Raia-manta; Percheron
mx_carnivoro
+r Texugo; Suricato; Lobo-guará; Baleia; Lagartixa; Camaleão; Dingo; Jaguar
+e Caracal; Serval; Leopardo-das-neves; Corvo; Dourado; Traíra; Tucunaré; Cachorro-do-mato; Tartaruga; Vaga-lume; Lacraia; Tuiuiú; Coruja-buraqueira; Homem|Ser humano; Morcego; Peixe; Ornitorrinco; Atum; Marlim; Dentes-de-sabre|Tigre-dentes-de-sabre; Glutão; Gambá; Guaxinim; Quati; Víbora
mx_herbivoro
+r Hamster; Esquilo; Borboleta; Abelha; Beija-flor; Touro; Pônei; Marmota
+e Grilo; Cigarra; Bicho-pau; Saúva; Gibão; Pacu; Tambaqui; Ouriço-do-mar; Vombate; Wallaby; Quokka; Orangotango; Bugio; Ema; Porco-espinho; Íbex; Camurça; Cudu; Okapi; Esperança; Besouro; Cágado; Iguana-marinha; Degu; Gerbil; Mocó; Tuco-tuco
mx_bicho_rio
+r Peixe; Camarão; Caranguejo; Cobra; Arraia; Aruanã; Curimba|Curimbatá; Jaú; Filhote; Oscar|Apaiari; Betta
+e Neon; Kinguio|Peixe-dourado; Tuvira; Cachara; Jaraqui; Pirarara; Piramutaba; Matamatá; Barata-d'água; Anta; Búfalo; Ratão-do-banhado; Tamboatá; Jundiá; Lúcio; Perca; Esturjão; Black bass|Robalo; Marisco; Gavial; Jiboia; Piranha-vermelha; Piranha-preta; Camarão-pitu; Tubarão-touro|Tubarão-cabeça-chata; Lampreia
mx_animal_famoso
+r Bruce; Galinha Pintadinha; Cão Coragem|Coragem; Rabugento; Droopy
+e Rudolph|Rodolfo; Cavalo de Troia; Caramelo|Cavalo Caramelo; Vira-lata Caramelo; Artax; Perebas; Fera; Flecha; Benji; Air Bud; Banzé; Dama; Marie; Duquesa; Toulouse; Berlioz; Oliver; Bernardo e Bianca|Bernardo; Bianca; Grilo Falante; Fígaro
+m Doraemon; Kowalski; Judy Hopps; Nick Wilde; Jorge o Curioso; Cocoricó|Alípio; Barney; Kevin; Meeko; Flit; Quebra-Ossos; Abelha Maya|Maya; Woodstock; Vaca Mimosa; Cuca; Rabicó|Marquês de Rabicó; Baleia|Cachorra Baleia; Panchito; Tico e Teco|Tico; Teco
profissoes
+r Comissário de bordo|Aeromoça; Influenciador|Blogueira; Cinegrafista; Editor de vídeo; Poeta; Borracheiro; Lavador de carro; Flanelinha; Chefe; Coordenador; Pedagogo; Antropólogo; Meteorologista; Astrônomo; Zootecnista; Agrônomo; Florista; Paisagista; Decorador; Torneiro mecânico|Torneiro; Gesseiro; Azulejista; Mestre de obras; Servente; Operário; Metalúrgico; Mineiro; Petroleiro; Estivador; Esteticista; Depiladora; Massagista; Educador físico; Técnico de futebol|Treinador; Árbitro|Juiz de futebol; Goleiro; Lutador; Surfista; Skatista; Cuidador de idosos|Cuidador; Parteira; Radiologista; Biomédico
+e Assistente social; Analista de sistemas; Técnico de informática|TI; Espião; Agente penitenciário|Carcereiro; Agente de trânsito|Marronzinho; Aviador; Controlador de voo; Guia turístico; Hoteleiro; Camareira; Governanta; Mordomo; Lavadeira; Passadeira; Pipoqueiro; Sorveteiro; Sushiman; Churrasqueiro; Copeira; Merendeira; Ajudante de cozinha; Catador; Artesão; Artista; Escultor; Ceramista; Acrobata; Malabarista; Humorista; Dublador; Cineasta; Radialista|Locutor; Empacotador; Operador de telemarketing|Telemarketing|Atendente de telemarketing; Atendente; Balconista; Representante comercial; Promotor de vendas; Office boy; Estagiário; Auxiliar administrativo; RH|Recursos humanos; Escrivão; Oficial de justiça; Desembargador; Ministro; Embaixador; Cartunista; Animador; Desenvolvedor de jogos; Gamer; Tarólogo; Astrólogo; Cartomante; Trader; Investidor; Banqueiro; Adestrador; Passeador de cachorro; Tosador|Tosadora; Tratador; Boia-fria; Tratorista; Piloto de Fórmula 1; Mergulhador; Alpinista; Dublê; Cerimonialista; Coach; Protético; Instrumentador; Manobrista; Instrutor de autoescola; Vidente; Exterminador|Dedetizador; Limpador de piscina|Piscineiro; Montador de móveis; Tapeceiro; Estofador; Artista plástico; Museólogo; Linguista; Intérprete de Libras; Monitor; Inspetor; Bedel; Freira; Papa; Bispo; Coroinha; Rabino; Pai de santo; Benzedeira; Curandeiro; Vendedor de carros; Diretor de cinema; Estilista; Webdesigner; Social media; Cientista de dados; Engenheiro de software; Engenheiro civil; Desenhista; Projetista
mx_prof_noite
+r Coveiro; Pizzaiolo; Chef; Faxineiro; Farmacêutico; Motorista de ambulância; Operador de telemarketing; Metalúrgico; Animador; Humorista; Dançarino; Professor; Caixa; Atendente; Hostess
+e Parteira; Detetive; Guarda; Bilheteiro; Faroleiro; Vendedor de cachorro-quente; Churrasqueiro; Sushiman; Zelador; Agente funerário; Mecânico; Técnico de som; Iluminador; Fotógrafo; Apresentador; Âncora de jornal; Estivador; Mineiro; Petroleiro; Delegado; Perito; Legista; Veterinário; Biomédico; Técnico de enfermagem
mx_prof_uniforme
+r Babá; Empregada doméstica; Guarda; Vigilante; Atendente; Metalúrgico; Motorista; Zelador; Mordomo; Piloto de Fórmula 1; Copeira; Merendeira; Técnico em enfermagem; Vendedor
+e Goleiro; Jogador de basquete; Jogador de vôlei; Judoca; Balconista; Repositor; Engenheiro; Engenheiro civil; Biomédico; Laboratorista; Químico; Personal trainer; Professor de educação física; Barista; Sushiman; Confeiteiro; Pizzaiolo; Ascensorista; Lixeiro; Coveiro; Jardineiro; Piscineiro; Dedetizador; Carcereiro; Militar da Marinha; Almirante; Sargento; Bailarina; Toureiro; Mergulhador
mx_prof_criancas
+r Educador; Motorista de van escolar|Motorista de van|Tio da van|Perueiro; Berçarista; Enfermeiro; Médico; Inspetor|Bedel; Coordenador; Parteira; Obstetra; Treinador; Youtuber; Cantora infantil; Xuxa; Escritor infantil|Escritor; Nutricionista; Porteiro de escola
+e Auxiliar de classe|Auxiliar; Neuropediatra; Educador físico; Fotógrafo; Barbeiro; Cabeleireiro; Apresentador; Dentista infantil; Governanta; Chefe escoteiro|Escoteiro; Zelador; Faxineira; Cozinheira; Guarda; Salva-vidas; Pintor de rosto; Alfabetizador; Neurologista; Ludoterapeuta; Cirurgião pediátrico; Freira; Padre; Doula
mx_prof_animais
+r Passeador de cachorro|Passeador|Dog walker; Cuidador; Banhista de pet shop|Banhista; Dono de pet shop|Pet shop; Pet sitter|Babá de cachorro|Babá de pet; Entomologista; Ordenhador|Retireiro; Granjeiro; Ovelheiro; Tosquiador; Ferrador|Ferreiro; Cavaleiro; Treinador; Fotógrafo de natureza|Fotógrafo; Policial da K9|Policial com cão
+e Ambientalista; Ecologista; Etólogo; Toureiro; Carroceiro; Agricultor; Sitiante; Caseiro; Resgatador|Protetor de animais|Protetora; Agente do Ibama|Ibama; Encantador de cavalos; Encantador de cães; Cesar Millan; Richard Rasmussen; Aquarista; Dedetizador; Ranicultor; Cientista; Enfermeiro veterinário|Auxiliar de veterinário|Auxiliar veterinário; Zelador de zoológico; Cirurgião veterinário; Acupunturista de animais
mx_prof_comida
+r Crítico gastronômico|Crítico de comida; Motoboy do iFood|iFood; Atendente de lanchonete|Atendente; Vendedor de coxinha; Vendedor ambulante|Ambulante; Dono de padaria; Lancheiro; Hamburgueiro; Cumim; Quituteira; Cake designer; Youtuber de culinária
+e Apresentador de culinária; Técnico em alimentos|Tecnólogo de alimentos; Vinicultor; Produtor rural; Horticultor; Vendedor de pastel; Vendedor de sorvete; Vendedor de churros|Churreiro; Vendedor de milho; Hot-dogueiro|Dogueiro; Caixa de supermercado; Repositor; Empregada doméstica; Dona de casa; Ana Maria Braga; Palmirinha; Erick Jacquin; Sous chef; Saucier; Fiambreiro; Magarefe; Mestre-cuca; Personal chef; Banqueteiro|Buffet; Garapeiro
mx_prof_arlivre
+r Surfista; Agente de trânsito; Boia-fria; Mergulhador; Pintor; Lixeiro; Coveiro; Petroleiro; Escalador; Ambientalista; Montador de andaime
+e Asfaltador; Operário; Oceanógrafo; Catador de latinha|Catador; Vendedor de coco; Vendedor de picolé; Passeador de cachorro; Extrativista; Florestal; Tenista; Golfista; Ciclista; Caddie; Astrônomo; Meteorologista; Músico de rua; Artista de rua; Estátua viva; Malabarista; Segurança; Guarda; Vigia; Instrutor de asa-delta; Balonista; Recenseador; Lavador de carros; Colhedor; Cortador de cana; Barqueiro; Gondoleiro; Veterinário; Engraxate; Panfleteiro; Homem-placa; Escoteiro; Boiadeiro; Zelador; Estivador
mx_prof_hospital
+r Neurocirurgião; Auxiliar de enfermagem; Administrador; Diretor; Palhaço
+e Laboratorista|Técnico de laboratório; Emergencista; Manutenção; Vigia; Zelador; Lavadeira; Biólogo; Químico; Estagiário; Cirurgião plástico; Advogado; TI; Contador; Almoxarife; Ascensorista; Necropsista; Coletor de sangue|Flebotomista; Camareira; Costureira; Vigilante; Manobrista; Mastologista; Proctologista
mx_prof_computador
+r Gamer; Administrador; Publicitário; Desenvolvedor de jogos; Desenvolvedor web|Desenvolvedor; Ilustrador; TI; Atendente; Marketing|Analista de marketing; Médico; Policial; Caixa; Astrônomo; Cientista; Desenhista
+e Roteirista; Editor; Testador de software|QA|Tester; Estatístico; Atuário; Meteorologista; Call center; Vendedor online; Estagiário; Investidor; Juiz; Bibliotecário; Diretor de arte; Podcaster; Operador de telemarketing; Assistente virtual; Pro player|Jogador profissional; Afiliado; Bill Gates; Mark Zuckerberg; Engenheiro de computação; Cartógrafo; Agente de viagens; Radiologista; Consultor; Chefe; Técnico em edificações; Operador de máquina
mx_prof_maos
+r Agricultor; Músico; Pianista; Desenhista; Ilustrador; Artista plástico|Artista; Lavadeira; Faxineira; Diarista; Churrasqueiro
+e Pizzaiolo; Boleira; Pescador; Lenhador; Entalhador; Quiropraxista; Acupunturista; Depiladora; Esteticista; Designer de sobrancelha; Podólogo; Borracheiro; Torneiro; Lanterneiro; Saboeiro; Intérprete de Libras; Sushiman; Marmorista; Engraxate; Estilista; Pipoqueiro; Digitador; Baterista; Violonista; Fotógrafo; Fantocheiro|Titereiro; Goleiro; Operário; Colhedor
mx_prof_faculdade
+r Educador físico|Professor de educação física; Desembargador
+e Linguista; Teólogo; Cineasta; Músico; Ator; Artista plástico; Ecologista; Engenheiro florestal; Engenheiro de alimentos; Engenheiro de produção; Optometrista; Neurologista; Ginecologista; Ortopedista; Oncologista; Psicopedagogo; Paleontólogo; Piloto; Moda|Estilista; Designer de interiores; Perito criminal; Criminologista; Sanitarista; Quiropraxista; Arquivista; Cientista de dados; Programador; Esteticista; Secretário executivo; Paisagista; Diretor de escola
mx_parente
+r Tataravó|Trisavó; Bisneta; Tataraneto|Trineto; Primo de terceiro grau
+e Irmão adotivo; Cônjuge; Ex-mulher; Titio; Primo de primeiro grau; Bastardo; Netinho; Primo distante; Tetravô; Tetraneto; Primo-irmão; Sobrinho-bisneto; Trineta; Irmão de leite; Pai de criação
co_moradias
+r Pensionato; Casa de barro; Orfanato; Edifício; Palacete; Palhoça; Cafofo; Barracão
+e Haras; Alojamento; Prisão; Abrigo; Resort; Moinho; Celeiro; Casa de cachorro; Casa pré-fabricada; Casa de vó; Rua; Ponte; Ocupação; Casa popular; Minha Casa Minha Vida; Garagem; Casa de vila; Colmeia; Ninho; Formigueiro; Quarto alugado; Coliving; Laje
co_comodos
+r Área gourmet|Espaço gourmet; Dispensa
+e Hobby box; Galeria; Bar; Quarto dos fundos; Sala de visita; Dormitório; Toalete; Quarto de brinquedos; Quarto dos pais; Banheiro de hóspedes; Quadra; Elevador; Átrio; Puxadinho; Berçário; Camarim; Subsolo
co_calcados
+r Botinha; Pé de pato|Nadadeira; Melissa; Rider; Conga; Kichute; Bota de esqui; Sapato de palhaço; Birken|Birkenstock; Sandália de couro; Sandália de salto
+e Sandália de dedo; Coturno militar; Bota de segurança; Bota ortopédica; Tênis de rodinha; Tênis de mola; Sapato de festa; Ugg; Sapato de golfe; Pantufa de bicho; Sandália franciscana; Percata; Vans; Dr. Martens|Doc Martens; Timberland; Jordan|Air Jordan; Raquete de neve; Bota de pescador; Coturno de cano alto; Sapato de noiva; Patins de gelo; Chinelo slide; Aquashoes
co_brinquedos
+r Helicóptero; Avião; Casinha; Fogãozinho; Espada; Arminha|Arma de brinquedo; Fidget spinner|Spinner|Hand spinner; Polly|Polly Pocket; Falcon; LOL|Boneca LOL; Labubu; Elástico; Balão; Bate-bate|Bate-bola; Jogo de botão|Futebol de botão; Resta um; Pula Pirata; Pega Varetas; Imagem e Ação; Tapa Certo; Combate; Mega Drive; Playstation; Nintendo
+e Pinball; Aeromodelo; Pinos mágicos; Caminhão; Trator; Bonequinho; Emília; Boneca de papel; Casa de boneca|Casa da Barbie; Kit de maquiagem; Máquina de costura; Bateria; Violãozinho; Xilofone; Telefone; Telefone de brinquedo; Carimbo; Giz de cera; Pogo stick|Pula-pula de mola; Hoverboard; Buggy; Motinha elétrica; Boia; Pá e balde|Baldinho; Pazinha; Dardo; Boliche; Fliperama; Bonecão do posto; Boneca Emília; Bonequinha; Pônei|Meu Pequeno Pônei; Ursinhos Carinhosos; Tartarugas Ninja; Batman; Homem-Aranha; Bakugan; Smurf; Geloucos; Ben 10; Cofrinho; Binóculo; Microscópio; Lanterna; Walkie-talkie; Sabre de luz; Escudo; Fantasia; Máscara; Tenda; Cabana; Carrinho de bebê; Caixa registradora; Dinheirinho; Pelúcia do Stitch; Squishmallow
co_parque
+r Barco viking|Barco; Escorregador; Balanço; Gangorra; La Tour Eiffel; Kaboom; Evolution; Crazy Dance; Ranger; Tapete mágico; Gira-gira; Casa de espelhos|Espelhos; Bumper boat|Barquinho; Fire Whip; Autopista; Aranha; Surf; Star Mountain; Dragão
+e Rapel; Tobogã aquático; Ciclone; Carrinho; Avião; Navio pirata; Bicho-da-seda; Lagarta; Touro mecânico; Aviãozinho; Looper; Cinema 4D|Cinema 3D; Foguete; Roda; Martelo|Martelo de força; Rio bravo|Rio selvagem; Trem; Helicóptero; Swing; Hang-glider|Asa-delta; Monga; Trampolim; Turbo Drop; Insano; Batedeira; Disco voador; Zipper; Gira-mundo
ferramentas
+r Prego; Parafuso; Serra elétrica; Solda; Maçarico; Lanterna; Britadeira; Faca; Betoneira; Balde; Corda; Podão; Regador; Mangueira; Pistola de cola quente|Cola quente
+e Fita isolante; Gerador; Bomba; Extensão; Cortador de azulejo; Micro-retífica; Marreta de borracha; Martelo de borracha; Paleta; Arado; Cunha; Metro; Graxa; Óleo; WD-40; Rebolo; Agulha; Pinça; Lupa; Chave canhão; Chave de cano; Jacaré; Guincho; Talha; Politriz; Vassoura; Luva; Óculos de proteção; Parafusadeira elétrica; Ponteira; Rosqueadeira; Aspirador
moveis
+r Colchão; Mesinha; Fruteira; Mesa de bar; Mesa de sinuca; Chaise longue|Chaise; Escada; Espelho; Gaveta
+e Mesa de estudo; Cadeira de praia; Cadeira de plástico; Mesa de plástico; Canto alemão; Cama king; Roupeiro; Cesto; Abajur; Maca; Cavalete; Sofá de canto; Cantoneira
transportes
+r Jipe; Limusine; Buggy; Perua; Carruagem; Dirigível|Zepelim; Drone; Disco voador; Cruzeiro
+e Esteira; Lambreta|Vespa; Mobilete; Ciclomotor; Motorhome; Trailer; Carreta; Bitrem; Viatura; Caminhão de bombeiro; Carro elétrico; Ferry boat|Ferry; Jatinho|Jato; Teco-teco; Tanque; Empilhadeira; Aerotrem; Tapete voador; Vassoura; Bicicleta cargueira; Rebocador; Petroleiro; Porta-aviões; A pé|Pé; Carona; Vagão; Locomotiva; Maria-fumaça; Ônibus escolar; Carro alugado; Palanquim; Biga; Avioneta
roupas
+r Gorro; Chapéu; Paletó; Cinta; Cinto; Echarpe; Lenço; Cueca boxer|Boxer; Fio dental; Tubinho; Batina
+e Uniforme; Calça moletom; Calça social; Calça cargo; Calça legging; Minissaia; Saia longa; Saia midi; Vestido de noiva; Vestido longo; Camiseta regata; Suspensório; Agasalho; Abrigo; Tailleur; Gola alta|Cacharrel; Gola rolê; Jaqueta de couro; Jaqueta jeans; Turbante; Short jeans; Short saia; Salopete; Fralda; Babador; Roupa de banho; Neoprene; Calça pantalona; Farda; Beca; Fantasia; Meião; Manto; Corsário; Culote; Quepe; Anoraque; Bomber
mx_caixa_ferramenta
+e Pinça; Lupa; Serra; Arco de serra; Lâmina; Caneta; Chave torx; Tachinha; Percevejo; Puxador; Adaptador; Benjamim|T; Interruptor; Pregador; Fita dupla face; Fita adesiva; Punção; Desentupidor; Paquímetro; Estopa; Pano; Cola quente; Serrinha; Torneira; Borracha; Anel de vedação; Mola
co_documentos
+r Extrato; Declaração; Requerimento; Certificado; Contrato de aluguel; Certidão de divórcio; INSS; Carteirinha do plano de saúde; Orçamento; Licença; Constituição; Lei; Decreto; Ofício
+e Memorando; Exame; CNIS; Declaração de matrícula; Monografia; Carta de alforria; Registro de nascimento; Certidão; Intimação; Mandado; Multa; Apólice; Relatório; Carta de recomendação; Termo de responsabilidade; Autorização; Batistério; Pedigree; Convite; Conta de água; Identidade militar; Prontuário; Passe livre; Magna Carta; Tratado; CREA; Permissão para dirigir|PPD; Protocolo; DARF; MEI; Contrato social; Inscrição estadual
mx_barco
+r Cruzeiro|Transatlântico; Barco a vela; Barco a motor; Cargueiro; Galé
+e Ferry boat|Ferry; Baleeiro; Chalupa; Stand up|Stand up paddle; Barco inflável; Banana boat; Dragão|Barco dragão; Laser; Optimist; Windsurf; Bateira; Ubá
+m Navio negreiro; Navio-plataforma; Lancha rápida; Moliceiro; Rabelo; Arca|Arca de Noé; Titanic; Barca; Flutuante; Casa flutuante; Wakeboat; Airboat; Zodiac; Patacho; Lugre; Yole|Iole; Skiff; Draga-minas; Patrulha; Barco casa
mx_chapeu
+r Chapéu de mago; Boné aba reta; Gorro de Papai Noel; Touca de banho; Chapéu de chef|Touca de chef; Capuz; Bibico; Barrete; Chapéu de caipira; Boina francesa; Boné de caminhoneiro; Chapéu de jornal; Chapéu chinês; Touca de lã; Gorro de lã; Chapéu de marinheiro; Boné de beisebol
+e Strapback; Five panel; Dad hat; Boné infantil; Chapéu feminino; Véu; Chapéu de aniversário; Chapéu de bobo|Bobo da corte; Chapéu do Mario|Chapéu do Indiana Jones; Chapéu seletor; Chapéu de guarda; Chapéu de gaúcho; Chapéu de boiadeiro; Floppy; Chapéu de lona; Chapéu de escoteiro; Chapéu de papel; Boné do MST; Boné da CBF; Cata-ovo; Boné com hélice; Touca térmica
mx_deserto
+r Namibe|Namíbia; Líbia; Judeia; Victoria|Grande Deserto de Vitória
+e Núbia; Salar de Uyuni; Australiano|Deserto australiano; Monte; Cholistão
+m Deserto Branco; Egito; Gilbués; Karoo; Ica; Pinnacles; Tatooine; Arrakis; Nevada; Arizona; Deserto do Leão; White Sands
mx_lago
+r Lagoa da Pampulha|Pampulha; Maracaibo; Lago Negro; Ibirapuera; Lagoa Azul; Furnas; Sobradinho; Mar da Galileia|Galileia|Tiberíades; Moraine; Lucerna; Zurique
+e Llanquihue; Todos os Santos|Lago de Todos os Santos; Nakuru; Volta; Kariba; Urmia; Balkhash; Biwa; Kawaguchi; Wanaka; Tekapo; Wakatipu; Pukaki; Grande Lago do Urso; Grande Lago do Escravo; Athabasca; Placid|Lake Placid; Mead; Powell; Crater Lake; Okeechobee
+m Lagoa do Peri; Lagoa de Araruama|Araruama; Lagoa do Abaeté|Abaeté; Lagoa Mundaú; Tucuruí; Balbina; Três Marias; Serra da Mesa; Lago São Bernardo|São Bernardo; Igapó; Barigui; Dique do Tororó; Lago dos Cisnes; Lago Azul; Edward; Trasimeno; Lugano; Neuchâtel; Bolsena; Windermere; Loch Lomond; Hallstatt; Königssee; Plitvice; Mývatn; Vänern; Ypacaraí; Viedma; San Martín; Puyehue; Chungará; Junín; Laguna Colorada; Laguna Verde; Texcoco; Chapala
mx_vulcao
+r Santa Helena|Monte Santa Helena|St. Helens; Osorno; Arenal; Fogo|Pico do Fogo; Bromo; Santorini; Lascar; Puyehue; Galeras; Tungurahua; Misti|El Misti; Aso
+e Katla; Fagradalsfjall; Soufrière; Vulcano; Kazbek; Batur; Rinjani; Semeru; Anak Krakatau; Kelud; Ijen; Toba; Colima; Pico de Orizaba; Fuego|Volcán de Fuego; Pacaya; Santa Maria; Acatenango; Agua; Izalco; Masaya; Momotombo; San Cristóbal; Poás; Irazú; Turrialba; Barú; Lanín; Copahue; Tupungato; Llaima
+m Hudson; Sabancaya; Ubinas; Coropuna; Cayambe; Reventador; Sangay; Pichincha; Lassen; Mount Baker; Novarupta; Katmai; Redoubt; Pavlof; Haleakala; Hualalai; Tongariro; Ngauruhoe; White Island|Whakaari; Taranaki; Yasur; Rabaul; Ulawun; Shiveluch; Tolbachik; Asama; Kirishima; Paektu; Piton de la Fournaise|Fournaise; Karthala; Camarões|Monte Camarões; Nyamuragira; Poços de Caldas; Cabugi|Pico do Cabugi; Mordor|Montanha da Perdição; Nova Iguaçu
mx_cachoeira
+r Cachoeira Grande; Garganta do Diabo; Santuário|Pedra Caída; Velha|Cachoeira da Velha; Paulo Afonso; Itaimbezinho; Escorrega; Tobogã; Usina Velha; Saltão; Abade; Segredo; Loquinhas; Almécegas; Salto Corumbá; Mosquito; Riachinho
+e Mixila; Ribeirão do Meio; Sossego; Donana; Tijuca|Cascatinha Taunay; Horto; Primatas; Prumirim; Pedra Furada; Serra Azul; Salto Morato; Salto São Francisco; Avencal; Parque das Oito Quedas; Cascata Santa Bárbara; Murchison; Blue Nile|Nilo Azul; Ruacaná; Bridalveil; Horseshoe; Jog; Sutherland; Huka; Bowen; Wallaman
+m Nachi; Shiraito; Erawan; Kuang Si; Dudhsagar; Nohkalikai; Kravice; Krimml; Trummelbach; Staubbach; Montmorency; Agua Azul; Misol-Ha; Dunn's River; Tequendama; Boyoma|Stanley; Cachoeira do Roncador|Roncador; Cachoeira da Saudade; Santo Izidro; Aracá|El Dorado; Farofa
mx_ponte
+r Ponte Dom Luís|Dom Luís I; Pont Neuf|Ponte Nova; Pont des Arts|Ponte dos Cadeados|Ponte das Artes; Sydney|Harbour Bridge|Ponte da Baía de Sydney; Juscelino Kubitschek|JK|Ponte JK; Ponte do Bósforo|Bósforo; Manhattan|Ponte de Manhattan; Queensboro; Williamsburg; George Washington; Verrazano; Ponte da Baía|Bay Bridge; Baía de Hangzhou
+e Anita Garibaldi; Ayrton Senna; Santo Amaro; Guaíba; Ponte dos Ingleses; Ponte Metálica; Ponte do Saber; Ponte Pênsil|São Vicente; Ponte Pênsil de São Vicente; Ponte do Imperador; Gálata; Margarida; Westminster; Millennium; Forth|Firth of Forth; Clifton; Humber; Confederação; Lions Gate; Puente de la Mujer|Ponte da Mulher; Puente Nuevo|Ronda; Ponte Romana; Alcântara; Pont du Gard
+m Ponte de Avignon|Avignon; Constituição|Calatrava; Milvio; Sant'Angelo; Rio Kwai; Mãos Douradas|Ponte Dourada|Golden Bridge; Ponte de vidro|Zhangjiajie; Ponte Vermelha; Howrah; Langkawi|Sky Bridge; Erasmus|Erasmo; Magere Brug; Si-o-se-pol; Ponte de Capela|Ponte da Capela|Kapellbrücke; Tacoma|Tacoma Narrows; Chesapeake; Sunshine Skyway; Rainbow; Great Belt; Rio-Antirio; Arrábida; Ponte da Integração; Ponte da Fraternidade; Terabítia|Ponte para Terabítia
mx_estadio
+r Monumental|Monumental de Núñez; Parc des Princes|Parque dos Príncipes; Aflitos; Arena das Dunas; Parque Antarctica|Palestra Itália; Ressacada; Orlando Scarpelli; Nabi Abi Chedid; Curuzu; Batistão; Amigão
+e Presidente Vargas; Raulino de Oliveira; Kleber Andrade; Heriberto Hülse; Alfredo Jaconi; Arena Condá; Arena Joinville; Gávea; Laranjeiras; Rua Javari; Ulrico Mursa; Tottenham; White Hart Lane; Goodison Park; St. James' Park; Villa Park; Olympiastadion; Veltins Arena; Diego Armando Maradona|San Paolo; Vicente Calderón; Sánchez Pizjuán; Benito Villamarín; San Mamés; Montjuïc; Braga; Stade de France; Hampden Park
+m Libertadores de América; El Cilindro|Cilindro; Nuevo Gasómetro; Campeón del Siglo; Parque Central|Gran Parque Central; Casa Blanca; Atahualpa; MetLife|MetLife Stadium; SoFi|SoFi Stadium; Rose Bowl; Mercedes-Benz Stadium; Hard Rock Stadium; AT&T Stadium; Khalifa; Al Bayt; Luzhniki; Maksimir; Puskás Arena; Ernst Happel; Atatürk; Ali Sami Yen|Türk Telekom; Yokohama; Saitama; Ninho do Pássaro; Azadi; Craven Cottage; Selhurst Park; Elland Road; King Power; St. Mary's; Santa Laura; Moça Bonita; Ítalo del Cima; Luso-Brasileiro; Caio Martins; Teixeirão; Prudentão; Fazendinha; Parque São Jorge; Barão de Serra Negra; Bruno José Daniel; Anacleto Campanella; Castelão de São Luís; Antônio Accioly; Serrinha|Hailé Pinheiro
mx_praia_br
+r Jurerê; Arpoador; Enseada; Morro Branco; Itapuã; Canasvieiras; Ingleses; Recreio; Botafogo; Flamengo; Leme; Itacoatiara; Icaraí; Geribá; João Fernandes; Ferradura; Azeda|Azedinha; Pontal do Atalaia; Praia do Farol; Forno|Praia do Forno; Aventureiro; Dois Rios; Toque-Toque; Camburi; Baleia; Barra do Sahy; Boiçucanga; Gonzaga
+e Pernambuco; Tombo; Riviera de São Lourenço|Riviera; Praia Grande; Itanhaém; Peruíbe; Itamambuca; Lázaro; Félix; Tenório; Caraguatatuba; Arraial d'Ajuda; Taperapuã; Mucugê; Pitinga; Coroa Vermelha; Itacarezinho; Boipeba; Guarajuba; Porto da Barra|Praia do Porto da Barra; Farol da Barra; Ondina; Rio Vermelho; Tamandaré; Calhetas; Muro Alto; Itamaracá; Coroa do Avião; Japaratinga; Barra de São Miguel; Carro Quebrado; Genipabu; Pirangi; Baía Formosa; Praia do Amor; São Miguel do Gostoso
+m Baía da Traição; Meireles; Beach Park|Porto das Dunas; Flecheiras; Icaraizinho; Preá; Barra Grande do Piauí; Calhau; São Marcos; Salinas|Salinópolis; Mosqueiro; Itaparica; Vila Velha|Praia da Costa; Praia do Morro; Barra do Sul; Bombinhas; Quatro Ilhas; Mariscal; Itapema; Porto Belo; Ferrugem; Guarda do Embaú; Imbituba; Laguna; Armação; Matadeiro; Brava|Praia Brava; Daniela; Torres; Capão da Canoa; Tramandaí; Atlântida; Matinhos; Guaratuba; Caiobá; Paraty; Abricó; Joatinga; Rio das Ostras; Saquarema|Itaúna; Boracéia; Cacimba do Padre; Conceição; Praia do Cachorro; Pântano do Sul; Moçambique
mx_predio
+r Chrysler|Chrysler Building; Altino Arantes|Banespão|Farol Santander; Itália|Edifício Itália|Terraço Itália; MASP; Big Ben; Joelma; Andraus; Trump Tower; Costanera|Gran Torre Santiago; Kavanagh; Barolo|Palácio Barolo; Central do Brasil; One Tower; Senna Tower; Infinity Coast; Platina 220
+e Torre do Lago; Abraj Al Bait|Makkah Royal Clock Tower; CITIC Tower; Shanghai World Financial Center|Abridor de garrafas; Jin Mao; ICC|International Commerce Centre; Bank of China; HSBC; Landmark 81; 432 Park Avenue; 30 Hudson Yards|The Edge; Bank of America Tower; John Hancock|John Hancock Center; Aon Center; Seagram; Lever House; Woolworth; Plaza Hotel; Dakota; MetLife; ONU; Hearst; Vessel; Transamerica|Transamerica Pyramid; Salesforce Tower; US Bank Tower; Nakatomi Plaza; Torre Reforma; Torre Mayor; Messeturm
+m Commerzbank; Montparnasse|Torre Montparnasse; La Défense|Grande Arche; Lakhta Center; Sete Irmãs; Palácio da Cultura e Ciência; Torre Agbar|Agbar; Cayan; Princess Tower; Emirates Towers; Al Faisaliah; Bahrain World Trade Center; Ryugyong; 63 Building; Sunshine 60; Cocoon Tower; Eureka; Unité d'Habitation; Pruitt-Igoe; Bauhaus; Sagrada Família; Ópera de Sydney; Museu do Amanhã; Acaiaca; JK|Conjunto JK; Niemeyer|Edifício Niemeyer; Gustavo Capanema|Capanema; Petrobras; Wilton Paes de Almeida; Sampaio Moreira; Conjunto Nacional; Elevador Lacerda; Holiday; JCPM
mx_museu
+r Oscar Niemeyer|Museu do Olho|MON; MAC|MAC Niterói; MAR|Museu de Arte do Rio; CCBB; Museu Egípcio; Auschwitz; Dalí|Museu Dalí; Rodin|Museu Rodin; Itaú Cultural; Oficina Brennand|Francisco Brennand; Museu do Homem Americano
+e Museu Nacional de Belas Artes|Belas Artes; Museu Casa de Portinari|Portinari; Casa de Santos Dumont; Museu do Oratório; Museu Aleijadinho; Memorial da América Latina; Museu da TAM; Museu do Automóvel; Museu do Trem; Museu do Café; Museu Pelé; Museu da Casa Brasileira; Museu Iberê Camargo|Iberê Camargo; PUCRS|Museu da PUC; Museu do Perfume; Mini Mundo; Museu da Moda; Museu de Arte Sacra|Arte Sacra; Museu do Doce; Museu do Carnaval; Museu da Gente Sergipana; Rodin Bahia; MAM Bahia; Victoria and Albert; Science Museum; LACMA; The Broad; Whitney; Frick; Art Institute|Instituto de Arte de Chicago; Field Museum; Museu do Ar e do Espaço; 11 de Setembro|Memorial do 11 de Setembro
+m Intrepid; Museu de Antropologia|Antropologia; Botero; Larco; Neues Museum; Museu Judaico; Mercedes-Benz; BMW|Museu BMW; Porsche; Ferrari; Orangerie|L'Orangerie; Quai Branly; Carnavalet; Vasa; ABBA; Tretyakov; Pushkin; Hagia Sophia; Topkapi; Israel|Museu de Israel; Galleria dell'Accademia|Academia|Accademia; Borghese|Galeria Borghese; Capitolinos; Azulejo|Museu do Azulejo; Gulbenkian|Calouste Gulbenkian; MAAT; Serralves; Berardo; Coches|Museu dos Coches; Ghibli; teamLab; Cup Noodles; Guerreiros de Terracota; Museu Olímpico; Museu da FIFA; Museu da Loucura; Museu da Vida; Casa França-Brasil
mx_ilha_br
+r Ilha Porchat; Ilha do Fogo; Ilha do Massangano; Ilha do Farol
+e Ilha de Cabo Frio; Ilhas Tijucas|Tijucas; Ilha de Villegagnon|Villegagnon; Ilhas Botinas|Botinas; Ilha de Cataguases|Cataguases; Anhatomirim; Ilha do Papagaio; Ilha dos Marinheiros; Ilha dos Lobos; Montão de Trigo; Bom Abrigo; Ilha de Guaratiba; Ilha de Itaoca; Guarapari|Três Ilhas
+m Ilha das Caieiras; Ilha do Amor; Ilha de Deus; Santo Aleixo; Coroa do Avião; Ilha de Assunção; Ilha do Rodeadouro; Croa do Goré; Ilha dos Namorados; Bailique; Ilha de Tatuoca; Cidade Universitária; Ilha do Retiro; Ilha do Leite; Cajaíba; Ilha da Feiticeira
mx_festa_br
+r Natal; Festa do Peão de Barretos|Barretos|Rodeio; Páscoa; Dia das Crianças; Santo Antônio; Dia de Iemanjá|Festa de Iemanjá|Iemanjá; Carnaval de Salvador; Semana Santa; Paixão de Cristo; Lollapalooza; Halloween|Dia das Bruxas; Nossa Senhora Aparecida; São João de Campina Grande|Campina Grande; São João de Caruaru|Caruaru; Farra do Boi; Expoflora; Festa das Flores; Festa Nacional do Milho|Festa do Milho; Fenaostra; Festa do Imigrante; Vaquejada; Festival de Cinema de Gramado|Festival de Gramado; Virada Cultural; Festa do Boi; Quermesse; Arraial|Arraiá; Quadrilha; Quinze de novembro|Proclamação da República; Sete de setembro|Independência; Dia do Trabalho; Tiradentes; Consciência Negra; Finados; Corpus Christi
+e Festa de Nossa Senhora dos Navegantes|Navegantes; Festa de Achiropita|Achiropita; San Gennaro; Festa do Figo; Festa da Maçã; Festa do Caqui; Festa do Chocolate; Festa da Cerveja; Festa do Pinhão|Pinhão; Festa do Abacaxi; Fortal; Pré-Caju; Festival de Verão; Planeta Atlântida; Bloco de rua|Bloco; Trio elétrico; Desfile das escolas de samba; Sábado de aleluia; Dia dos Pais; Dia das Mães; Ano Novo Chinês; Tanabata; Bon Odori; Festival do Japão; Bauernfest; Fenarreco; Schützenfest; Festa Pomerana; Festa do Marabaixo|Marabaixo; Fandango; Lavagem da Madeleine; Pau da Bandeira; Encontro de Folias; Festa do Tomate; Expozebu; Festa de Trindade|Divino Pai Eterno; Romaria; Juazeiro; Dia de Reis; Festa de debutante|Quinze anos
frutas
+r Mexerica|Tangerina|Bergamota|Mimosa; Toranja|Grapefruit; Guaraná
+e Yuzu; Nozes; Castanha; Abóbora; Berinjela; Babaçu; Mama-cadela; Umbu-cajá; Dióspiro; Medronho; Granadilla; Lúcuma; Jujuba; Marula; Baobá; Amêndoa
cores
+c Verde-claro; Rosa-claro; Vermelho-escuro; Vermelho-claro; Amarelo-claro; Arco-íris
+r Verde-esmeralda; Azul-turquesa; Azul-piscina; Goiaba; Uva; Palha; Abacate; Pele; Tijolo
+e Carvão; Azul-bic; Azul-cobalto|Cobalto; Azul-anil; Azul-jeans; Jeans; Amarelo-ouro; Amarelo-canário; Amarelo-escuro; Marsala; Burro quando foge|Cor de burro quando foge; Furta-cor; Transparente; Amarelo neon; Rosa neon; Baunilha; Damasco; Tabaco; Musgo; Carmesim; Rose gold; Titânio; Alaranjado; Cinza-claro; Cinza-escuro; Cor de vinho; Marrom-claro; Marrom-escuro; Roxo-claro; Mirtilo; Lima; Vermelho-cereja; Preto fosco; Açafrão
docesbr
+c Bolinho de chuva; Leite condensado; Gelatina colorida|Gelatina mosaico; Algodão-doce; Pirulito
+r Casadinho; Doce de batata-doce; Teta de nega|Nhá Benta; Doce de mamão; Doce de figo; Doce de leite cortado|Doce de leite talhado; Marmelada; Pessegada; Figada; Geladinho; Moranguinho; Morango do amor; Maçã do amor; Bombom aberto; Mousse de limão; Ovo de Páscoa
+e Dadinho; Mandolate; Jujuba; Mãe-benta; Nego bom; Chico balanceado; Delícia de abacaxi; Pudim de pão; Pudim de leite condensado; Munguzá; Doce de caju; Doce de jaca; Doce de goiaba; Cocada branca; Bala baiana; Surpresa de uva; Torta de morango; Bolo formigueiro; Bolo de coco; Mousse de chocolate; Creme de papaia; Creme de cupuaçu; Bombom de cupuaçu; Doce de buriti; Bala Juquinha; Ouro Branco; Pipoca doce; Bolo de macaxeira; Chuvisco; Doce de ovos; Biscoito casadinho; Chimia|Schmier; Bala delícia; Melado
pratosbr
+c Arroz e feijão|Feijão com arroz; Mandioca frita; Carne de panela; Macarronada; Costelinha
+r Caldo de mocotó; Bife a cavalo; Bife acebolado; Camarão na moranga; Galinha à cabidela|Galinha ao molho pardo; Angu; Leitão à pururuca; Torresmo; Peixada; Tambaqui assado; Pirarucu de casaca; Aipim frito; Salpicão; Sopa de feijão; Caldinho de feijão
+e Curau; Marmitex; Mexido; Chico Angu; Rubacão; Carne-seca com abóbora; Jabá com jerimum; Macaxeira com carne de sol; Queijo coalho; Tainha recheada|Tainha assada; Tainha; Arroz de forno; Arroz de coco; Ovo frito; Feijão de corda; Fava; Bode assado; Sururu; Caranguejada; Casquinha de siri; Costela de chão|Fogo de chão; Matambre; Linguiça; Entrevero; Ora-pro-nóbis; Farofa de banana; Caldo de piranha; Macarrão de comitiva; Chipa; Damorida; Pirarucu; Vinagrete
salgados
+r Empadão; Pizza; Mini hot dog|Mini cachorro-quente; Tartelete; Casquinha de siri; Espetinho; Coxinha com Catupiry; Isca de frango; Provolone à milanesa; Dadinho de tapioca; Sanduíche de metro; Pão recheado; Torresmo
+e Pipoca; Batata chips; Queijo coalho; Coxinha de carne seca; Coxinha de jaca; Boliviano; Saltenha; Samosa; Wrap; Camarão empanado; Anéis de cebola; Folheado; Kibe recheado; Bolinho de peixe; Esfiha de carne; Esfiha de queijo; Pretzel; Coxa creme; Espetinho de frango; Burekas; Mandiopã
sorvete
+r Creme com passas|Passas ao rum; Iogurte com frutas vermelhas; Macadâmia; Ferrero Rocher; Kinder|Kinder Bueno; Caju; Acerola; Mamão; Kiwi; Pêssego; Figo; Canela
+e Rum; Marshmallow; Groselha; Hortelã; Laranja; Tangerina; Cocada; Nata; Panetone; Bis; Diamante negro; Ouro Branco; M&M's; Snickers; Umbu; Siriguela; Jaca; Lichia; Pitaya; Gergelim; Sésamo; Mascarpone; Ricota; Morango com leite condensado; Queijo com goiabada; Baunilha com macadâmia; Coco queimado; Bem-casado; Red velvet; Malte; Mel; Champanhe; Churros
bebidas
+r Batida de coco; Jurupinga; Dry Martini; Blue Lagoon|Lagoa azul; White Russian; Black Russian; Cynar; Bourbon; Limoncello; Bombeirinho; Espanhola; Mint Julep; Sake|Caipirinha de saquê|Caipisaquê; Xiboquinha; Xeque-mate
+e Prosecco; Lambrusco; Cauim; Schnapps; Pastis; Kahlúa; Curaçau blue|Curaçau; Sambuca; Boilermaker; Ponche; Clericot; Irish coffee; Shandy; IPA; Pilsen; Stout; Pitú; Dreher; Heineken; Skol; Brahma; Kamikaze; B-52; Bay Breeze; Gimlet; Sidecar; Zombie; Paloma; Michelada; Vesper; French 75; Fitzgerald; Jambu|Cachaça de jambu; Licor de jenipapo
temperos
+r Pimenta calabresa|Calabresa; Alho-poró; Páprica defumada; Páprica doce; Páprica picante; Páprica apimentada; Dedo-de-moça; Malagueta; Pimenta-branca; Sal grosso; Sal rosa; Sal marinho; Flor de sal; Sal de parrilla; Funcho
+e Ervas de Provence; Tamarindo; Missô; Dashi; Alcaparra; Alcaravia|Kümmel; Papoula; Azeite de dendê|Dendê; Cinco especiarias; Alho em pó; Cebola em pó; Alho granulado; Tomate seco; Fondor; Arisco; Caldo de carne; Amaciante de carne; Mix de pimentas; Aipo|Salsão; Jalapeño; Habanero; Chili|Chilli; Tabasco; Nirá; Chicória-do-pará; Aroeira; Semente de coentro; Vinagre balsâmico
cm_nordeste
+r Paçoca de carne seca|Paçoca; Canjica; Rabada; Dobradinha; Bode assado|Bode; Jerimum; Farofa; Pé de moleque; Umbuzada; Chambaril; Carne-seca|Charque|Jabá; Cuscuz com leite; Cuscuz com charque; Camarão; Lagosta; Quebra-queixo; Milho assado; Nego bom
+e Coalhada; Tripa; Ensopado de caranguejo; Lambreta; Dendê; Leite de coco; Arroz de coco; Doce de leite; Suco de cajá; Caju; Umbu; Seriguela; Bolinho de goma|Sequilho; Carneiro; Vaca atolada; Angu; Xerém; Acaçá; Batata-doce; Banana-da-terra; Dindin; Guaiamum; Pitu; Dadinho de tapioca; Bolo de puba|Puba
cm_mineira
+r Goiabada; Costelinha; Mexido; Café; Cachaça; Farofa; Quiabo; Pamonha; Curau; Canjica; Arroz-doce; Rapadura; Mocotó; Rabada; Dobradinha; Fígado com jiló; Feijoada; Frango caipira|Galinha caipira; Pequi; Paçoca; Cocada; Compota; Pastel de queijo; Requeijão de raspa
+e Queijo; Queijadinha; Carne de porco; Bife de fígado; Fígado acebolado; Caldo de cana; Rosquinha; Biscoito frito; Fubá suado; Umbigo de banana; Almeirão; Arroz carreteiro; Macarrão tropeiro; Macarrão na chapa; Kaol; Empada; Empadinha; Tilápia; Truta; Sequilho; Rocambole; Rocambole de doce de leite; Ovo caipira; Quebra-torto; João deitado; Bolo de milho; Vinho de jabuticaba
cm_junina
+c Brigadeiro; Refrigerante; Batata frita
+r Maria-mole; Suspiro; Coxinha; Salsichão; Pão com linguiça; Caldo de mocotó; Caldo de mandioca|Vaca atolada; Morango do amor; Uva do amor; Beijinho; Bolo de rolo; Bolo de coco; Bolo formigueiro; Creme de milho; Amendoim doce
+e Amendoim torrado; Licor; Licor de jenipapo; Queijo coalho; Carne de sol; Baião de dois; Caruru; Vatapá; Pernil; Sanduíche de pernil; Buraco quente; Galinhada; Feijão tropeiro; Tutu; Doce de coco; Pirulito; Teta de nega; Cuca; Biscoito de polvilho; Mandioca frita; Hambúrguer; Pizza; Xerém; Caldo de cana; Pão com carne louca|Carne louca; Escondidinho; Sagu; Milho com manteiga; Cueca virada; Grostoli
cm_natal
+c Arroz; Frango; Lasanha; Salada; Torta; Bolo; Refrigerante; Chocolate
+r Biscoito de gengibre; Mousse; Cerveja; Pêssego; Salame; Queijo; Azeitona; Tábua de frios; Mousse de maracujá; Torta holandesa; Bolo de rolo; Biscoito; Pão; Pão de Natal; Farofa de banana; Farofa de passas; Batata; Purê; Purê de maçã; Molho de cranberry; Batata assada
+e Churrasco; Picanha; Costela; Maminha; Carne assada; Camarão; Salmão; Peixe; Carneiro|Cordeiro; Coelho; Codorna; Empadão; Bombom; Brigadeiro; Suco; Melancia; Melão; Lichia; Romã; Maçã; Morango; Merengue; Suspiro; Tiramisu; Cheesecake; Bengala doce|Bengala de açúcar|Candy cane; Leite com biscoito; Bolo inglês; Cookie; Maionese de batata; Vitello tonnato; Carne de porco; Linguiça; Feijão tropeiro; Chester recheado; Lombo com abacaxi
cm_festainfantil
+c Chocolate; Sanduíche; Torta salgada
+r Moranguinho|Bicho de pé; Amendoim; Doce de leite; Crepe; Tortinha; Biscoito; Bolo de cenoura; Geladinho; Bis; Maçã do amor; Brigadeiro de Ninho; Dadinho
+e Pé de moleque; Fini; Barquete; Donut; Macaron; Salsicha; Fondue; Cascata de chocolate; Espetinho de morango; Salada de frutas; Confete; M&M's; Torta; Lasanha; Macarrão; Carne louca; Sanduíche de metro; Bauru; Docinho; Bala delícia; Folhado; Croissant; Alfajor; Wafer; Mini cachorro-quente
cm_churrasco
+c Coração de galinha|Coraçãozinho; Tomate; Limão; Suco; Queijo
+r Bacon; Provolone; Banana com canela; Feijão; Macarrão; Salpicão; T-bone; Shoulder; Filé mignon; Filé; Lagarto; Acém; Patinho; Coxão mole; Capa de filé
+e Chuleta; Chinchulín; Tilápia; Tambaqui; Cenoura; Alho; Batata-doce; Maionese de batata; Energético; Sorvete; Pudim; Pavê; Melancia; Queijo com melaço; Linguiça cuiabana; Linguiça apimentada; Pulled pork; Tutano; Ovo; Ovo de codorna; Azeitona; Amendoim; Baguete; Paleta; Mortadela; Salsicha; Presunto; Ketchup; Mostarda
cm_biscoito
+r Champanhe; Panco; Parati; Isabela; Salpet; Presuntinho; Choco Trio; Galak; São Luiz; Capricche; Liane; Leite e mel; Aveia e mel; Rosquinha de leite; Rosquinha de chocolate; Biscoito de aveia
+e Biscoito de gengibre; Biscoito de nata; Biscoito de chocolate; Biscoito de coco; Pretzel; Pullman; Shortbread; Speculoos|Lotus; Cantucci; Lebkuchen; Snickerdoodle; Barquillo; Palmier; Petit Beurre; Biscoito de queijo; Biscoito de arroz; Broinha; Língua de gato; Biju; Rosquinha Mabel; Nikito; Animados Zoo; Oreo Golden; Vitamassa; Cassini; Jasmine
co_marcasroupa
+r DC; Thrasher; Approve; Sufgang; Hermès; Yves Saint Laurent|Saint Laurent; Valentino; Moschino; Primark; Topshop; Victoria's Secret; Brooksfield; VR
+e Zoomp; Dress To; Track & Field; Live!; Fashion Nova; ASOS; Boohoo; Brandy Melville; Stone Island; Moncler; Canada Goose; Patagonia; Dickies; Ed Hardy; Von Dutch; Pierre Cardin; Kenzo; Loewe; Celine; Bottega Veneta; Miu Miu; Balmain; Alexander McQueen; Vivienne Westwood; Michael Kors; Tory Burch; Philipp Plein; Ecko Unltd; Ogochi; TNG; Biotipo; Sawary; Loungerie; Duloren; Puket; Tip Top; Lilica Ripilica|Lilica; Tigor; Brandili; Kyly; Carter's; Mash; Zorba; Yeezy
co_marcastenis
+r Mikasa; Tommy Hilfiger; Emerica; Supra; Red Nose; Quiksilver; West Coast; Caterpillar; Vert|Veja; Cariuma; Conga; Molekinha; Molekinho; Klin; Bibi; Ortopé; Vizzano; Beira Rio; Moleca; Ramarim; Via Marte; Dakota; Usaflex; Piccadilly; Democrata; Ferracini; Colcci; Schutz; Arezzo
+e Anacapri; Kolosh; Modare; Yeezy; Off-White; And1; Champion; Ellesse; Superga; Keds; Finta; Dalponte; Venum; Pretorian; Domyos; Kalenji|Kiprun; Quechua; Slazenger; TYR; Bull Terrier; Mad Rats; Drop Dead; Cavalera; Redley; LA Gear
co_eletronicos
+c Nokia; Google; Playstation; Xbox
+r Multilaser|Multi; Semp Toshiba|Semp|Toshiba; Amazon; Mueller; Wanke; Colormaq; Fujitsu; Carrier; Daikin; Mitsubishi; Kenwood; Casio; Agratto; Lorenzetti; GoPro; DJI; Garmin; Fitbit; Beats; Edifier; Redragon
+e TP-Link; D-Link; Kindle; Alexa; Sega; Atari; Compaq; Beko; Oppo; Vivo; Realme; OnePlus; BlackBerry; Alcatel; Infinix; Jovi; Vaio; Itautec; MSI; Gigabyte; Kingston; SanDisk; Seagate; Western Digital; Xerox; Roku; Tectoy; Dynacom; Sennheiser; AKG; Amvox; Baseus; Ugreen; Anker; Ninja; iRobot|Roomba; Polishop; Karcher|Kärcher; Fogatti; Metalfrio; Gelopar; IBBL; Prosdócimo; Telefunken; Blaupunkt; Grundig; Skullcandy; QCY; Haylou; Amazfit
co_maquiagem
+r Lápis de boca|Lápis labial; Bruma|Bruma fixadora; Apontador; Fixador de maquiagem|Fixador|Spray fixador; Delineador líquido; Henna; Pigmento
+e Sérum; Manteiga de cacau; Rouge; Batom vermelho; Palheta; Maleta de maquiagem|Maleta; Lenço umedecido|Lenço demaquilante; Puff; Pincel de base; Pincel de sombra; Quarteto de sombra; Purpurina; Tinta facial; Máscara colorida; Sombra líquida; Marcador de sobrancelha
co_acessorios
+r Xale; Escapulário; Relicário
+e Máscara; Peruca; Aplique; Unha postiça; Diadema; Munhequeira; Pin|Botton; Presilha de cabelo; Fivela; Tic-tac; Bico de pato; Pulseira de couro; Miçanga; Camafeu; Maxi colar; Maxi brinco; Bolsa de palha; Boá; Porta-moedas; Porta-cartão; Bandoleira; Corda de óculos|Cordinha de óculos; Correntinha
co_cabelo
+c Curto; Longo
+r Militar; Trança raiz; Tererê; Desfiado; Shaggy; Franja cortina|Cortina; Risca de lado; Repartido ao meio; Tigela|Cuia; Calopsita; Asa-delta; Corte americano|Americano; Cabelo do Neymar
+e Coque abacaxi; Coque alto; Coque baixo; Entrelace; Mega hair; Balayage; Bigudim; Penteado de noiva; Penteado de festa; Costeleta; Arrepiado; Franja lateral; Assimétrico; Side cut; Slick back; Beach waves; Pin-up; Afro puff; Trança francesa; Trança lateral; Corte bordado; Corte Chanel de bico|Chanel de bico; Máquina zero|Máquina 1; Rapunzel
co_estojo
+c Glitter; Tinta
+r Cola colorida; Washi tape; Caneta BIC 4 cores|Caneta 4 cores; Corretivo em fita; Grampo; Furador; Ponta de lápis|Raspa de lápis
+e Borracha de duas cores; Borrachinha; Cola do teste|Cola para prova; Carimbo; Aquarela; Caneta que apaga|Caneta apagável; Mini grampeador; Extrator de grampo; Fita métrica; Refil de caneta; Pincel atômico
co_academia
+r Bola|Bola de pilates; Remo|Remador; Peso; Barra olímpica; Barra reta; Trampolim|Jump; Hand grip; Corda de tríceps
+e Presilha; Panturrilha|Banco de panturrilha; Ab roller; Desenvolvimento|Máquina de ombro; T-bar; Pullover; Abdominal|Máquina de abdominal; Cadeira romana; Escada de agilidade; Cone; Barra guiada; Mosquetão; Reformer; Cadillac
co_pecascarro
+c Limpador|Limpador de para-brisa|Limpador de vidro
+r Bico injetor; Encosto; Alavanca de câmbio; Válvula; Biela; Cardã; Semi-eixo
+e Direção; Reservatório; Fusível; Relé; Lona de freio; Aerofólio; Insulfilm; Aro; Rodas de liga leve; Válvula do pneu; Câmara de ar; Lâmpada; Farol de milha|Farol de neblina; Luz de freio; Alarme; Trava; GPS; Caixa de marcha; Apoio de braço; Cinzeiro; Rack; Borracha da porta; Longarina; Carroceria|Lataria; Coletor
mx_nome_cachorro
+c Amora; Lulu
+r Cacau; Maya; Nick; Pandora; Meg; Frida; Malu; Laila; Lili; Rambo; Logan; Ted; Feijão; Farofa; Brigadeiro; Batata; Canela; Panqueca; Oreo; Fubá; Mingau; Jujuba; Tufão; Átila; Lord; King; Brutus; Ares; Hades; Joca; Tião; Urso; Ursinho; Estrela; Lua; Flor
+e Cristal; Dengosa; Baby; Fifi; Kika; Lilica; Magali; Cascão; Cebolinha; Elvis; Romeu; Julieta; Moana; Stitch; Dunga; Banzé; Rufus; Jack; Charlie; Buddy; Milo; Cooper; Bailey; Daisy; Molly; Sadie; Akira; Hachi; Yuki; Algodão; Gaia; Atena; Afrodite; Aurora; Penélope; Dolly; Pitty; Xerife; Nino; Boris; Dodô; Otto; Gigi; Fiona; Shrek
mx_nome_gato
+r Chico; Amora; Pantera; Xaninho|Xanim; Oreo; Tigre; Nino; Belinha; Bola de Neve; Jade; Leo; Maya; Floquinho; Cacau; Kiara; Meg; Bela; Malu; Jiji; Tico; Teco; Tobias; Bento; Tião; Morgana; Merlin; Nix; Shadow; Sombra; Meia-noite; Aurora; Hades; Ísis; Bastet; Anúbis; Fígaro; Vandinha
+e Yoda; Pikachu; Sakura; Yuki; Dengoso; Soneca; Rajado; Rajadinho; Malhado; Laranjinha; Ferrugem; Canela; Lord; Oliver; Milo; Max; Bob; Billy; Tommy; Pompom; Pelúcia; Sansão; Pretinho; Dolly; Penélope; Lilith; Gigi; Fifi; Chaninha|Chana; Napoleão; Freddie Mercury|Freddie; Tigresa
mx_apelido_br
+r Zezé; Cadu; Edu; Alê; Bebel; Bibi; Celinho; Chicão; Dodô; Fabi; Fernandinho; Gegê; Gil; Jô; Joca; Ju; Léo; Luluzinha; Maneco; Mano; Marcinho; Nina; Pri; Quim; Quinho; Sandrinha; Teco; Tico; Vini; Zequinha; Zinho; Bola; Loirinha; Loira|Loirão; Ferrugem; Palito
+e Bigode; Fabinho; Flavinho; Marquinhos; Joãozinho; Aninha; Mariazinha; Claudinha; Lurdinha; Robinho; Romarinho; Dudinha; Nico; Tina; Tininha; Verinha; Ritinha; Rosinha; Teca; Rafinha; Pati; Paty; Nat; Mila; Lipe; Felipinho; Fred; Isa; Iza; Jajá; Jubinha; Juba; Kika; Leco; Bruninho; Buiú; Carol; Cida; Cidinha; Chiquinho; Chiquinha; Diguinho; Digo; Digão; Drica; Drê; Caçula; Pingo; Pitoco; Sassá; Tiozão; Zoinho|Zoião; Zóio
mx_lembra_brasil
+c Seleção|Seleção brasileira; Doce de leite; São Paulo; Bahia; Gol; Bola; Verde; Amarelo
+r Onça; Havaianas|Chinelo; SUS; Pagode; Vira-lata caramelo|Caramelo; Hexa; 7 a 1; Lula; Bolsonaro; Dom Pedro; Cabral|Pedro Álvares Cabral; Índio|Indígena; Tiradentes; Fernando de Noronha; Lençóis Maranhenses; Caju; Manga; Jabuticaba; Vitória-régia; Mata Atlântica; Nordeste; Salvador; Turma da Mônica; Faustão; Silvio Santos; Chaves; Big Brother; Capivara; Zé Carioca; Carmen Miranda
+e Hino nacional|Hino; Ordem e Progresso; Real; Marta; Vini Jr; Gambiarra; Bloco de rua; Trio elétrico; Cuíca; Violão; Tereré; Baile funk; Rede; Coqueiro; Miscigenação; Português; Santos Dumont; 14 Bis; Petróleo; Soja; Cana-de-açúcar; Ouro; Machado de Assis; Paulo Coelho; Oscar Niemeyer; Ivete Sangalo; Nossa Senhora Aparecida; Vôlei; Rayssa Leal; Rebeca Andrade; Fernanda Torres; Jaca; Cerveja gelada
mx_lembra_eua
+c Trump|Donald Trump; iPhone; Rock; Homem-Aranha; Inglês
+r Obama|Barack Obama; Los Angeles; Black Friday; Fast-food; Ação de Graças|Dia de Ação de Graças; Os Simpsons; Friends; Tesla; Elon Musk; Ford; Nike; Peru; Marshmallow; Pasta de amendoim; Ketchup; Costela barbecue|Barbecue; Mac and cheese; Capitalismo
+e Chicago; Boston; São Francisco; Havaí; Alasca; Grammy; Marilyn Monroe; Eminem; Michael Jordan; LeBron James; Muhammad Ali; Martin Luther King; Kennedy; Biden; Pickup|Caminhonete; Xerife; Búfalo; Guerra Civil; Homem na Lua; Barbie; Boliche; Skate; Surfe; Golfe; MLB; UFC; WWE; Waffle; Bagel; Pretzel; Cheddar; Taco Bell; Outlet; Alienígena|Área 51
mx_lembra_japao
+c Goku|Dragon Ball; Arroz; Peixe; Sonic
+r Nagasaki; Dorama; Otaku; Astro Boy; Cavaleiros do Zodíaco; Jaspion; Changeman; Ultraman; Power Rangers; Akihabara; Hachiko; Gyoza; Takoyaki; Udon; Teppanyaki; Hot roll; Yakuza; Shuriken; Bushidô
+e Kendô; Aikidô; Sombrinha; Lanterna; Dragão; Shiba Inu; Pearl Harbor; Arigatô; Konnichiwa; Sayonara; Organização; Disciplina; Limpeza; Privada inteligente|Vaso sanitário tecnológico; Máquina de venda automática|Máquina de vendas; Vulcão; Neve; Xogum; Budismo; Xintoísmo; Tsubasa|Super Campeões; Demon Slayer; Death Note; Attack on Titan; Doraemon; Yu-Gi-Oh!|Yu-Gi-Oh; Sudoku; Jokenpô|Pedra, papel e tesoura; Nintendo Switch; Sega; Mitsubishi; Nissan; Suzuki; Yamaha; Panasonic; Seiko; Casio; Sabrina Sato; Copa de 2002; Olimpíadas de Tóquio; Yokohama; Bambu; Ichigo; Kabuki; Taiko; Sensei; Senpai
mx_lembra_rio
+c Cerveja; Morro; Turista
+r Malandro; BOPE|Tropa de Elite; Baía de Guanabara; Globo; Réveillon; Queima de fogos; Bonde; Pôr do sol; Olimpíadas; Zeca Pagodinho; Anitta; Chopp; Carioca; Sotaque; Protetor solar; Guarda-sol
+e Havaianas; BRT; Avenida Brasil; Galeão; Santos Dumont; Biblioteca Nacional; Copacabana Palace; Angra dos Reis; Baixada Fluminense; Duque de Caxias; Família Real; Machado de Assis; Zé Carioca; Capivara; Gringo; Roda de samba; Pagode; Frescobol; Urca; Madureira; Bangu; Méier; Tijuca; 40 graus|Rio 40 graus; São Jorge; Cachoeira; Trilha; Pedra do Telégrafo; Lady Gaga|Show da Lady Gaga; Madonna|Show da Madonna; Vidigal
mx_lembra_sp
+c Frio; Chuva; Dinheiro; Zoológico
+r Pastel; Tietê; Enchente; Multidão; Luz|Estação da Luz; Motoboy; Lollapalooza; Fórmula 1; Autódromo; Zona Leste; Capão Redondo; Café; Bolsa de Valores; Ônibus lotado; Metrô lotado; Farol Santander; Terraço Itália; Museu do Futebol
+e Aquário; Jardim Zoológico; Parque Villa-Lobos; Pico do Jaraguá; Paraisópolis; Heliópolis; Parada Gay; Corrida de São Silvestre|São Silvestre; Yakisoba; Lámen; Bandeirantes; Borba Gato; Monumento às Bandeiras; Semana de Arte Moderna; Ayrton Senna; Silvio Santos; Helicóptero; Grafite; Skate; Ciclovia; Estação Sé; Santo Amaro; Bilhete Único; Galeria do Rock; Cantareira; Tatuapé; Barra Funda; Vila Mariana; USP; Butantã; Neblina
mx_lembra_bahia
+c Praia; Calor; Sol; Mar; Festa
+r Água de coco; Léo Santana; É o Tchan; Igreja do Bonfim|Bonfim; Meu rei; Sotaque; Bloco; Pagodão; Arrocha; Feira de Santana; Vitória da Conquista; Tartaruga; Projeto Tamar; Baleia; Bobó de camarão; Sarapatel; Camarão; Alegria
+e Descobrimento|Descobrimento do Brasil; Pedro Álvares Cabral; Tambor; Dique do Tororó; Pitty; Wagner Moura; Lázaro Ramos; Popó; Carne de sol; Vaqueiro; Sertão; Canudos; Antônio Conselheiro; Rio São Francisco; São João; Cravinho; Harmonia do Samba; Psirico; Xanddy; Parangolé; BaianaSystem; Novos Baianos; Rebolation; Caraíva; Boipeba; Manga; Umbu; Exu; Pai de santo; Búzios
mx_lembra_minas
+c Fazenda; Vaca; Leite; Interior
+r Atlético Mineiro|Atlético|Galo; Igreja; Minério|Minério de ferro; Brumadinho; Galinhada; Broa; Bolo de fubá; Trem bão; Nossa Senhora; Pequi; Jiló; Ora-pro-nóbis; Carlos Drummond de Andrade|Drummond; Grande Sertão Veredas; Santos Dumont; Pelé; Ziraldo; Menino Maluquinho; Chico Xavier; Uberaba; Doze Profetas; Chica da Silva; São Thomé das Letras; ET de Varginha|Varginha
+e Monte Verde; São Lourenço; Lavras Novas; Serra da Canastra; Rio São Francisco; Hospitalidade; Simpatia; Boteco; Capital dos botecos|Comida di Buteco; Roça; Viola; Congado; Folia de Reis; Artesanato; Pedra-sabão; Panela de pedra; Garimpo; Rapadura; Trem de ferro|Maria-fumaça; Lô Borges; Beto Guedes; Clara Nunes; Fernanda Takai; César Menotti e Fabiano; Paula Fernandes; Tancredo Neves; Lobo-guará; América Mineiro; Guaraná Mate Couro|Mate Couro
mx_infancia_br
+c Bola de gude; Pique-esconde|Esconde-esconde; Videogame; Futebol na rua|Futebol; Bicicleta; Carrinho
+r TV Globinho; Beyblade; Kinder Ovo; Bubbaloo; Pirocóptero; Dip n Lik; Guarda-chuva de chocolate|Guarda-chuvinha de chocolate; Moedas de chocolate; Balão Mágico; Trem da Alegria; Eliana; Angélica; Sandy e Junior; Patati Patatá; Galinha Pintadinha; Balão; Merthiolate; Casa da vó; Recreio; Suco Tang|Tang; Bolinho Ana Maria; Orkut; MSN; Lan house; Atari; PlayStation 2|PS2; Super Mario|Mario; Sonic; Bomberman; Mortal Kombat; Counter-Strike; Habbo; Club Penguin; Fita cassete; Fita de videogame|Assoprar a fita|Cartucho; Locadora; VHS; Discman; Aquaplay; Dominó; Uno; War; Pega Varetas; Taco|Bete
+e Atirei o Pau no Gato; Ciranda Cirandinha|Ciranda; Dia das Crianças; Loira do banheiro; Homem do saco; Fofão; Bozo; Vovó Mafalda; Os Trapalhões; Tartarugas Ninja; Thundercats; He-Man; Caverna do Dragão; Smurfs; Ursinhos Carinhosos; Meu Pequeno Pônei; Moranguinho; TV Cruj; Disney Cruj; Rebelde; Floribella; Chapolin; Três Espiãs Demais; Meninas Superpoderosas; Du, Dudu e Edu|Du Dudu e Edu; Max Steel; Polly; Geloucos; Tênis de luzinha|Tênis que pisca; Kichute; Conga; Melissinha; Mimeógrafo; Tabuada; Chinelada; Joelho ralado; Andar descalço; Tomar banho de chuva|Banho de chuva; Banho de mangueira; Subir em árvore; Soltar pipa; Jogar bola; Brincar na rua; Bolinho de chuva; Biotônico Fontoura; Zé Gotinha; Emulsão Scott; Playcenter; Circo; Mirabel; Fandangos; Cheetos; Ruffles; Boneca Emília; Capitão Planeta; Jaspion; Changeman; Mundo da Lua; Rá-Tim-Bum; Mamonas Assassinas
mx_fazenda
>r Mula; Pintinho; Leitão; Carneiro; Cordeiro; Égua; Potro; Búfalo; Codorna; Galinha-d'angola
>e Pavão; Marreco; Tilápia; Avestruz; Pombo; Rato; Faisão; Lhama; Alpaca; Escargot; Minhoca; Bicho-da-seda; Ema; Capivara; Boi de carro; Camelo
mx_primata
>r Gibão; Társio; Lóris; Macaco-japonês; Muriqui; Uacari; Macaco-de-cheiro; Mico-leão-preto
>e Galago; Colobo; Langur; Macaco-da-noite; Cuxiú; Indri; Sifaka; Macaco-de-gibraltar; Macaco-dourado
mx_roedor
>r Marmota; Esquilo-voador; Ratão-do-banhado; Lemingue; Mocó; Cão-da-pradaria
>e Tuco-tuco; Mara; Rato-almiscarado; Rato-do-campo; Viscacha; Hutia; Rato-canguru; Rato-preto; Esquilo-vermelho; Degu; Rato-de-espinho; Rato-de-bambu
mx_venenoso
>r Surucucu; Arraia; Lacraia; Aranha-marrom; Tarântula; Mamba-negra; Dragão-de-komodo; Ornitorrinco; Peixe-leão; Peixe-pedra; Polvo-de-anéis-azuis; Caravela-portuguesa
>e Sapo-cururu; Escorpião-amarelo; Taipan; Vespa-do-mar; Monstro-de-gila; Musaranho; Cobra-marinha; Krait; Vespa-mandarina; Aranha-de-teia-de-funil
mx_australia
>r Quokka; Casuar; Bandicoot; Raposa-voadora; Taipan
>e Vespa-do-mar; Dugongo; Numbat; Bilby; Quoll; Canguru-arborícola
mx_pantanal
>r Lobo-guará; Tucano; Queixada; Cateto; Jaguatirica; Bugio; Macaco-prego; Pintado; Dourado; Pacu; Ema; Seriema; Colhereiro
>e Mutum; Martim-pescador; Cachorro-do-mato; Cabeça-seca; Curicaca; Socó; Gato-palheiro
amazonia
>r Jacaré-açu; Ariranha; Harpia; Jiboia; Tatu-canastra; Poraquê; Tambaqui; Tucunaré; Candiru; Uirapuru; Tartaruga-da-amazônia; Jabuti; Sagui; Sauim-de-coleira; Macaco-aranha; Macaco-de-cheiro; Uacari; Mutum; Cigana
>e Surucucu; Queixada; Paca; Cutia; Jaguatirica; Onça-parda; Tracajá; Matamatá; Aruanã; Galo-da-serra; Irara; Gato-maracajá; Jacamim
toca
>r Coruja-buraqueira; Texugo; Raposa; Marmota; Tuco-tuco; Suricato; Cão-da-pradaria; Caranguejo; Escorpião; Preá; Lagarto; Vombate; Hamster; Paca
>e Cigarra; Larva; Centopeia; Chinchila; Aardvark; Cobra-cega
mx_bicho_perigoso
>r Vespa; Marimbondo; Dragão-de-komodo; Rato
mx_bicho_rapido
>r Tubarão; Golfinho; Marlim; Atum; Peixe-vela; Rato; Gato
mx_bicho_lento
>r Panda; Morsa
mx_bicho_noturno
>r Mariposa; Escorpião; Hamster; Grilo; Aranha; Cobra; Bacurau; Urutau; Coala; Lagartixa; Chinchila
mx_bicho_pula
>r Aranha-saltadora; Louva-a-deus
mx_bicho_bando
>r Peixe; Piranha; Galinha; Pato; Ganso; Gaivota; Andorinha; Pombo; Morcego; Camelo; Gafanhoto; Cupim; Papagaio; Maritaca; Periquito; Arara
mx_bicho_nada
>r Cavalo; Ornitorrinco; Anta; Rato
mx_bicho_ovo_ave
>r Dinossauro; Barata; Borboleta; Mosquito; Abelha; Joaninha; Polvo; Lula; Caracol
mx_bicho_hiberna
>r Panda; Tatu; Tigre; Furão
mx_bicho_inseto_come
>r Louva-a-deus; Libélula; Peixe; Escorpião; Tamanduá-mirim; Joaninha (come pulgão); Lacraia; Formiga; Vespa
mx_bicho_arvore
>r Cobra; Formiga; Cigarra; Camaleão; Iguana; Abelha; Cupim; Aranha; Perereca; Lagarta; Borboleta; Besouro; Marimbondo; Vespa; Joaninha
mx_bicho_pequeno
>r Sapo; Perereca; Peixinho; Girino; Camarão; Caranguejo; Tartaruguinha; Sagui
mx_bicho_enorme
>r Mamute; Leão; Tigre; Megalodonte; Tiranossauro
mx_carnivoro
>r Águia; Gavião; Falcão; Coruja; Urubu; Tiranossauro; Pinguim; Aranha; Escorpião; Sapo; Louva-a-deus; Harpia
mx_herbivoro
>r Coala; Panda; Canguru; Gafanhoto; Lagarta; Gorila
mx_bicho_rio
>r Rã; Pato; Candiru; Caramujo
mx_animal_famoso
>r Pica-Pau; Stuart Little; Remy; Manny; Sid; Diego; Balto; Mingau; Jotalhão
>e Bucéfalo; Incitatus; Marengo
profissoes
>r Fonoaudiólogo; Comissário de bordo; Arqueólogo; Geólogo; Oceanógrafo; Alfaiate
>e Anestesista; Tabelião; Diplomata; Seringueiro; Podólogo; Optometrista; Ascensorista; Restaurador; Topógrafo
mx_prof_noite
>r Frentista
mx_prof_uniforme
>r Faxineiro; Entregador; Camareira; Salva-vidas
mx_prof_criancas
>r Papai Noel
mx_prof_animais
>r Caçador; Vendedor de pet shop; Dono de pet shop
mx_prof_comida
>r Agricultor; Salgadeira
mx_prof_arlivre
>r Vendedor ambulante; Jogador de futebol; Feirante; Pipoqueiro; Sorveteiro; Fotógrafo; Arqueólogo; Flanelinha; Frentista; Piscineiro
mx_prof_hospital
>r Faxineiro; Segurança; Cozinheiro; Porteiro; Maqueiro; Assistente social; Dentista
mx_prof_computador
>r Bancário; Arquiteto; Recepcionista; Engenheiro; Advogado; Digitador; Suporte técnico; Trader
mx_prof_maos
>r Padeiro; Confeiteiro; Dentista; Cirurgião
mx_prof_faculdade
>r Juiz; Zootecnista; Assistente social; Educador físico; Promotor; Delegado; Cirurgião; Psiquiatra; Pediatra; Cardiologista; Defensor público; Procurador
co_moradias
>r Oca; Sítio; Trailer; Palafita; Cobertura; Loft; Flat; Bangalô; Palácio; Cortiço; República; Pensão; Pousada; Casa na árvore; Casa de pau a pique; Casarão; Duplex; Triplex; Maloca; Quilombo
>e Casa flutuante; Tiny house; Convento; Mosteiro; Choupana; Casebre; Casa geminada; Rancho; Farol; Bunker; Tipi; Taba; Iurta; Senzala; Casa-grande; Conjunto habitacional; Solar; Motel; Mocambo; Puxadinho
co_comodos
>r Closet; Sótão; Despensa; Churrasqueira; Quarto de hóspedes; Quarto de empregada; Laje; Área de lazer; Edícula; Sala de TV; Brinquedoteca; Adega
>e Sauna; Alpendre; Vestíbulo; Solário; Mezanino; Quarto do pânico; Sala de estudos; Rouparia; Antessala; Pergolado; Deck; Jardim de inverno
co_calcados
>r Bota de cowboy
>e Salto agulha; Dockside; Creeper; Kitten heel; Geta; Tamanco de madeira; Tênis de cano alto; Sapato de sapateado; Huarache
co_brinquedos
>r Jogo da memória; Tazo; Pogobol; Aquaplay; Velotrol; Transformers; Moranguinho; Cavalinho de pau; Cavalinho de balanço; Pula-pula
>e Cinco Marias; Vai e Vem; Mola maluca; Jenga; Twister; Boneca de pano; Pogo stick; Fofolete; Monster High; Bratz; Kinder Ovo; Matrioska; Areia mágica; Bolinha pula-pula
co_parque
>r Splash; Pula-pula; Cama elástica; Simulador; Pescaria; Teleférico; Tirolesa; Pedalinho; Looping
>e Montezum; Big Tower; Katapul; Bungee jump; Free fall; Boomerang; Vurang; Montanha-russa invertida; Space Mountain
ferramentas
>r Foice; Marreta; Pé de cabra; Picareta; Facão; Motosserra; Talhadeira; Formão; Colher de pedreiro; Pincel; Ferro de solda; Compressor; Chave de roda; Chave Allen; Plaina; Esquadro; Prumo; Régua; Paquímetro; Multímetro; Martelete; Serra circular
>e Serra de fita; Tupia; Punção; Desempenadeira; Cavadeira; Pistola de cola quente; Pistola de pintura; Rebitadeira; Alicate de bico; Alicate de corte; Alicate de pressão; Chave de teste; Chave combinada; Chave Torx; Torquímetro; Arco de serra; Cortador de vidro; Soprador térmico; Sacho; Trado; Raspador; Nível a laser; Pistola de pregos
moveis
>r Banqueta; Penteadeira; Sapateira; Cristaleira; Mesa de centro; Mesa de jantar; Aparador; Cabideiro; Divã; Painel de TV; Biombo; Cabeceira; Cadeira de balanço; Cadeira gamer; Bicama
>e Paneleiro; Gaveteiro; Recamier; Trocador; Cadeirão; Tamborete; Futon; Cama box; Oratório; Otomana; Papeleira; Sofá retrátil; Toucador
transportes
>r Uber; Carroça; Charrete; Lancha; Jet ski; Jangada; VLT; Triciclo; Kombi; Caminhonete; Bicicleta elétrica; Patinete elétrico; Monotrilho; Teleférico; Asa-delta; Paraquedas; Iate; Veleiro; Catamarã; Caiaque; Gôndola; Quadriciclo
>e Riquixá; Tuk-tuk; Trenó; Hovercraft; Segway; Hoverboard; Jatinho; BRT; Ônibus espacial; Pedalinho; Paramotor; Liteira
roupas
>r Maiô; Blazer; Legging; Macacão; Suéter; Cachecol; Avental; Roupão; Body; Jardineira; Cardigã; Meia-calça; Quimono; Poncho; Saída de praia; Canga; Smoking
>e Corta-vento; Ceroula; Corset; Toga; Kilt; Sari; Hijab; Pantalona; Bombacha; Baby look; Tomara que caia; Segunda pele; Anágua; Trench coat; Sarongue; Polaina
mx_caixa_ferramenta
>r Fita isolante; Lanterna; Cola; Super Bonder; Tesoura; Pincel; Silicone; Durepoxi; Luva; Multímetro; Arame; Ferro de solda; Solda; Óleo
co_documentos
>r IPVA; IPTU; Currículo; Ata
>e Cheque; Nota promissória; Duplicata; Habite-se; Antecedentes criminais; RNE; Estatuto
mx_barco
>r Escuna; Pedalinho; Petroleiro; Voadeira; Traineira
>e Piroga; Corveta; Cruzador; Chata; Bote salva-vidas
mx_chapeu
>r Chapéu de praia; Aba reta; Chapéu-coco; Chapéu de couro; Quepe; Turbante; Chapéu de formatura; Chapéu de chef; Tiara; Chapéu de sol; Bandana
>e Tricorne; Cocar; Chapéu de feltro; Ushanka; Chapéu de Napoleão; Elmo; Pillbox; Fascinator; Boater; Deerstalker
mx_deserto
>r Negev; Sinai; Chihuahua
>e Kyzylkum
mx_lago
>r Mar de Aral
mx_vulcao
>r Mauna Kea; Villarrica; Cotopaxi; Chimborazo; Teide; Cumbre Vieja; Merapi; Licancabur; Calbuco; Nevado del Ruiz
>e Taal; Sakurajima; Nyiragongo; Ol Doinyo Lengai; Erta Ale; Grímsvötn; Damavand; Surtsey
mx_cachoeira
>r Yosemite; Gullfoss; Skógafoss; Seljalandsfoss; Dettifoss; Sete Quedas
>e Yumbilla
mx_ponte
>r Ponte Dom Luís; Ponte Alexandre III; Pont Neuf; Ponte de Øresund
>e Ponte Maurício de Nassau
mx_estadio
>r Engenhão; Castelão; Parc des Princes; Mané Garrincha; Arena MRV; Arena da Baixada; Couto Pereira; Barradão; Arruda; Ilha do Retiro; Arena Pernambuco; Arena Pantanal; Arena da Amazônia; Canindé; Serra Dourada
>e Brinco de Ouro; Moisés Lucarelli; Mangueirão; Baenão; Albertão; Rei Pelé; Frasqueirão; Almeidão; Hernando Siles
mx_praia_br
>r Maresias; Trindade; Cumbuco; Ponta Negra; Praia do Frances; Pajuçara; Ponta Verde; Tambaba; Praia do Rosa; Joaquina; Grumari; Prainha; Praia Vermelha
>e Atins
mx_predio
>r Willis Tower; Gherkin; Rockefeller Center; Marina Bay Sands; Congresso Nacional; Palácio do Planalto; Turning Torso; Bosco Verticale
>e Casa Dançante; Mirante do Vale; Abraj Al Bait; Central Park Tower; Steinway Tower; Torre Latino-americana; Kingdom Centre; Q1; Habitat 67
mx_museu
>r MAM; Museu de História Natural; Guggenheim; Tate Modern; Museu Imperial; MAC; Rijksmuseum; Smithsonian
>e Instituto Ricardo Brennand; Paço do Frevo; Cais do Sertão; Museu da Imigração; Museu da República; Museu Histórico Nacional; Museu Casa de Portinari; Museu da Inconfidência; Museu Lasar Segall; MALBA
mx_ilha_br
>r Ilha das Couves; Ilha de Maré; Ilha dos Frades
mx_festa_br
>r São Pedro; Carnaval de Olinda; Galo da Madrugada; São João de Campina Grande; Festa do Morango; Semana Farroupilha; Festival de Inverno de Campos do Jordão
>e Tambor de Crioula; Festa de Santa Bárbara; Festa de Nossa Senhora da Penha; Festa da Tainha; Ticumbi; Jongo; Terno de Reis
frutas
>r Physalis; Mangostão
>e Araçá; Noni; Uvaia; Cagaita; Sapoti; Murici; Bacaba; Abiu; Biribá; Cajá-manga; Camu-camu; Araticum; Grumixama; Longan; Salak; Fruta-pão; Pitomba; Bacupari; Gabiroba; Feijoa; Tamarillo; Mamey
cores
>r Rosa bebê
>e Pistache; Grená; Malva; Rosé; Siena; Vermelhão
docesbr
>r Papo de anjo; Queijadinha; Cartola; Compota; Brigadeirão
>e Bicho de pé; Baba de moça; Alfenim; Doce de cidra; Tareco; Bombocado; Sequilho
pratosbr
>r Vaca atolada; Cuscuz paulista; Abará; Paçoca de carne; Empadão goiano; Pirão
>e Caldeirada; Arroz de cuxá; Afogado; Efó; Bauru; Canjiquinha; Pacu assado; Sopa paraguaia
salgados
>r Bolinho de arroz; Mini hambúrguer; Canudinho; Barquete; Canapé
>e Fogazza; Pão de alho; Bolinho de feijoada; Bolinho caipira; Vol-au-vent
sorvete
>r Céu azul; Cookie dough; Chocolate amargo
>e Zabaione; Tiramisù; Gianduia; Mangaba; Murici; Taperebá
bebidas
>r Corote; Moscow Mule; Old Fashioned; Manhattan; Mimosa; Bellini
>e Fernet; Vermute; Pisco Sour; Tiquira; Chicha; Pulque; Mezcal; Ouzo; Raki; Arak; Capeta; Tom Collins; Mai Tai
temperos
>r Anis-estrelado
>e Pimenta-da-jamaica; Ras el hanout; Capim-limão; Alcaravia; Cerefólio; Cumaru; Puxuri; Jambu
cm_nordeste
>r Caruru; Bobó de camarão; Mungunzá; Pamonha; Abará; Sururu; Caldo de sururu; Galinha à cabidela; Panelada; Macaxeira com carne de sol; Pirão; Peixada; Manteiga de garrafa; Cartola; Bolo de macaxeira; Bolo Souza Leão; Cajuína; Arroz de cuxá; Maria Isabel; Capote; Galinha caipira
>e Bolinho de estudante; Rubacão; Queijo manteiga; Sarrabulho; Caranguejada; Efó; Arroz de leite; Doce de caju; Tareco; Alfenim; Mão de vaca; Lelê; Aratu
cm_mineira
>r Galinhada; Canjiquinha; Ora-pro-nóbis; Frango ao molho pardo; Bolo de fubá; Queijo canastra; Broa de milho; Biscoito de polvilho; Lombo; Jiló; Pernil; Bambá de couve; Frango caipira; Frango com ora-pro-nóbis; Arroz com pequi
>e Pé de moleque; Doce de figo; Doce de laranja; Ambrosia; Bolinho de chuva; Pastel de angu; Requeijão moreno; Queijo do Serro; Carne de panela; Caldo de mandioca; Caldo de feijão; Mandioca frita; Mané Pelado; Pão de queijo recheado; Taioba; Chouriço; Jabuticaba
cm_junina
>r Bolo de fubá; Arroz-doce; Caldo verde; Milho assado; Pastel; Doce de abóbora; Batata-doce; Bolo de cenoura; Broa de milho; Algodão-doce; Quebra-queixo; Pão de queijo; Caldo de mandioca
>e Cajuzinho; Bolinho de chuva; Queijadinha
cm_natal
>r Castanha; Lombo; Uva; Cereja; Pavê; Pudim; Leitão; Gemada; Salada de maionese; Bolo de Natal; Pêssego em calda; Ameixa; Damasco; Tâmara; Lentilha; Fios de ovos; Abacaxi; Manjar
>e Ponche; Pavlova; Pudim de Natal; Stollen; Bengala doce; Turrón
cm_festainfantil
>r Algodão-doce; Empadinha; Mini pizza; Enroladinho de salsicha; Batata frita; Croquete; Pirulito; Gelatina; Cupcake; Bombom; Marshmallow; Paçoca; Mousse; Suspiro; Maria-mole; Churros; Cookie
>e Bolo de pote; Palha italiana; Canudinho; Surpresa de uva
cm_churrasco
>r Pernil; Feijão tropeiro
>e Assado de tira; Matambre; Brisket; Torresmo; Picanha de cordeiro
cm_biscoito
>r Aymoré; Casadinho; Goiabinha; Chocolícia; Pit Stop; Zabet
>e Ritz; Tim Tam; Pocky; Digestive
co_marcasroupa
>r Aeropostale; Element; Volcom; Hang Loose; Off-White
>e Bershka; Pull&Bear; Stradivarius; Mango; Guess; Bo.Bô; Redley; Cantão; Dzarm; Polo Wear; Insider; Amaro; Bape
co_marcastenis
>r Qix; Speedo; Wilson; Babolat; Head; Yonex; Spalding; Lacoste; Ous; Etnies; Element; Kichute
>e Bamba; Onitsuka Tiger; Li-Ning; Anta; Peak; Kelme; Hummel; Errea; Macron; Athleta; Poker; Kalenji; Prince; Arena; Merrell; Columbia; The North Face; Hocks
co_eletronicos
>r Huawei; Hisense; Razer; Dako; Atlas
>e KitchenAid; Nespresso; Dolce Gusto; Taiff; Cuisinart; Hamilton Beach; Kodak; HyperX; Corsair; Miele; Smeg; Brother; Lexmark; Marshall; Harman Kardon; Bang & Olufsen; Venax
co_maquiagem
>r Lápis de sobrancelha; Contorno; Bronzer; Demaquilante; Cílios postiços; Curvex; Pó translúcido; Pó solto; Lápis de boca; Lip tint; Glitter; Bruma; BB cream; Água micelar; Lip balm; Batom líquido; Batom matte
>e Pinça; Gel de sobrancelha; Delineador em gel; Base em bastão; Cushion; Lip oil; Blush líquido; Blush cremoso; Pancake; Kajal; Kabuki; Iluminador líquido
co_acessorios
>r Grampo; Turbante; Prendedor de gravata
>e Ecobag; Shoulder bag; Body chain; Pashmina; Monóculo; Berloque; Polaina; Ear cuff; Strass; Bijuteria
co_cabelo
>r Trança embutida; Trança espinha de peixe
>e Navalhado; Low fade; Mid fade; High fade; Quiff; Flat top; Coque banana; Bantu knots; French crop; Trança holandesa; Topknot
co_estojo
>r Corretivo; Compasso; Lapiseira; Giz de cera; Grampeador; Esquadro; Transferidor; Fita adesiva; Post-it; Estilete; Adesivo; Chiclete; Pen drive; Pincel
>e Caneta nanquim; Lápis de olho; Escalímetro; Esfuminho; Normógrafo
co_academia
>e Corda naval; Strap; Joelheira; Tatame; Landmine; Caixa de salto; Air bike; Banco romano
co_pecascarro
>r Bateria; Radiador; Capô; Cinto de segurança; Airbag; Escapamento; Amortecedor; Para-choque; Lanterna; Painel; Freio de mão; Estepe; Calota; Suspensão; Filtro de óleo; Filtro de ar; Correia dentada; Correia; Alternador; Carburador; Pistão; Virabrequim; Bomba de combustível; Injeção eletrônica; Disco de freio; Pastilha de freio; Junta homocinética; Maçaneta; Chassi; Teto solar; Ar-condicionado; Velocímetro; Hodômetro; Porta-luvas; Antena
>e Cabeçote; Cárter; Turbina; Catalisador; Silencioso; Diferencial; Eixo; Rolamento; Coxim; Bandeja; Pivô; Mola; Barra estabilizadora; Caixa de direção; Direção hidráulica; Bomba d'água; Termostato; Ventoinha; Distribuidor; Grade; Placa; Junta do cabeçote; Farol de milha; Vidro elétrico; Sensor de estacionamento; Câmera de ré; Engate; Cilindro; Intercooler; Sonda lambda; Bucha; Terminal de direção
mx_nome_cachorro
>r Totó; Bolinha; Tobias; Simba; Neguinho; Sansão; Jade; Kiara; Mia; Bento; Paçoca; Biscoito; Chocolate; Nescau; Caramelo; Cookie; Café; Trovão; Faísca
mx_nome_gato
>r Thor; Lua; Fred; Branquinho; Zeus; Frida; Loki; Princesa; Neve; Algodão; Lili; Kitty; Hello Kitty; Theo; Pandora
mx_apelido_br
>r Juninho; Bia; Rafa; Rô; Dani; Neto; Xande; Bel; Cris; Déia; Didi; Gigi; Lalá; Mimi; Neguinho; Netinho; Pedrinho; Pepê; Quico; Serginho; Tati; Tatá; Titi; Tuca
>e Careca; Cabeção; Baiano; Paraíba; Mineiro; Gaúcho; Carioca; Ruivo; Tampinha; Pequeno; Grandão
mx_lembra_brasil
>r Capoeira; Novela; Funk; Sertanejo; Pix; Forró; Saci; Jeitinho brasileiro; Calor; Sol; Farofa; Banana; Maracanã; Pau-brasil; Favela; Mandioca; Acarajé; Tapioca; Paçoca; Goiabada
>e Fusca; Kombi; Copa do Mundo; Petrobras; Ipê
mx_lembra_eua
>r NBA; Basquete; Futebol americano; Beisebol; Capitão América; Apple; NASA; Super Bowl; Starbucks; Michael Jackson; Elvis Presley; FBI; CIA; Walmart; Armas; Hip hop; Jazz; Country; Marvel; Superman; Netflix
>e KFC; Burger King; Subway
mx_lembra_japao
>r Tecnologia; Hiroshima; Terremoto; Tsunami; Robô; Yakisoba; Imperador; Templo; Torii; J-pop; Cosplay; Sailor Moon
mx_lembra_rio
>r Praia; Favela; Flamengo; Calor; Rocinha; Tiroteio; Vasco; Fluminense; Botafogo; Bossa nova; Biquíni; Futevôlei; Cidade de Deus; Novela; Rock in Rio; Tom Jobim; Garota de Ipanema
>e Búzios; Petrópolis; Paraty
mx_lembra_sp
>r Corinthians; Palmeiras; Poluição; Rio Tietê; Trabalho; Correria; Minhocão; Shopping; Adoniran Barbosa; Trem das Onze; Sampa (música); Mano Brown; Meu; Mano; Coxinha; Virado à paulista; Padaria
mx_lembra_bahia
>r Ivete Sangalo; Berimbau; Trio elétrico; Rede; Olodum; Coco; Caetano Veloso; Gilberto Gil; Maria Bethânia; Gal Costa; Dorival Caymmi; Jorge Amado; Claudia Leitte; Bell Marques; Chiclete com Banana; Carlinhos Brown; Daniela Mercury; Oxente; Painho; Bahia (time); Vitória (time); Cacau
mx_lembra_minas
>r Mineirão; Cachoeira; Atlético Mineiro; Cruzeiro; Pampulha; Cê; Milton Nascimento; Clube da Esquina; Skank; Jota Quest; Pato Fu; Sepultura; Guimarães Rosa; Juscelino Kubitschek
mx_infancia_br
>r Castelo Rá-Tim-Bum; Tazo; Geladinho; Bom Dia & Cia; Pokémon; Dragon Ball; Cavaleiros do Zodíaco; Digimon; Tom e Jerry; Pica-Pau; Scooby-Doo; Danoninho; Toddynho; Bala Juquinha; Chiclete Ploc; Merenda; Ki-Suco; Super Nintendo; Mega Drive
>e Festa junina; Papai Noel; Cuca; Saci; Bicho-papão; Lancheira
# ---- 24/12: 5ª rodada, personagens de filme, série, desenho e videogame (pedido do quito: "Edgar Mãos de Tesoura" era recusado)
am_persfilme
+c Jack Sparrow|Capitão Jack Sparrow; James Bond|007; Rocky|Rocky Balboa; Indiana Jones; Rambo|John Rambo; Zorro; Tarzan; King Kong; Godzilla; Drácula|Conde Drácula; Frankenstein; Sherlock Holmes; Annabelle; Freddy Krueger; Jason|Jason Voorhees; Pennywise|It a Coisa; Robin Hood; Peter Pan; Barbie; Ken; Wandinha|Wandinha Addams|Wednesday; Mr. Bean; Rapunzel; Cinderela; Branca de Neve; Shrek; Elsa; Simba; Nemo; Buzz Lightyear|Buzz; Homer|Homer Simpson; Bob Esponja; Scooby-Doo; Minion|Minions; Moana; Papai Noel; Pinóquio; Edward Cullen|Edward; Bella|Bella Swan; Katniss|Katniss Everdeen; Neo; Forrest Gump; Exterminador do Futuro|Terminator|T-800; E.T.|ET; Wally|WALL-E; Willy Wonka; Kevin|Kevin McCallister|Kevin McCallister (Esqueceram de Mim); Mickey; Fiona; Burro; Gato de Botas; Anna; Olaf; Chris; Greg; Lineu; Agostinho|Agostinho Carrara; Capitão Nascimento|Coronel Nascimento; Zé Pequeno; Dona Hermínia; João Grilo; Chicó; Emília; Saci; Cuca; Maria Joaquina; Cirilo; Velma; Daphne; Salsicha; Professora Helena
+r Edward Mãos de Tesoura|Edgar Mãos de Tesoura|Eduardo Mãos de Tesoura|Edward Scissorhands|Mãos de Tesoura; Hannibal Lecter|Hannibal; Ghostface; Jigsaw|Jigsaw (Jogos Mortais); Samara; Michael Myers; Leatherface; Beetlejuice|Besouro Suco; Vito Corleone|Don Corleone|Poderoso Chefão; Michael Corleone; Tony Montana|Scarface; John Wick; Ethan Hunt; Jason Bourne; Dominic Toretto|Toretto; Brian O'Conner|Brian; Letty; Tej; Hobbs|Luke Hobbs; Deckard Shaw|Shaw; Trinity; Morpheus; Agente Smith; Oráculo; Sarah Connor; John Connor; T-1000; Predador; Alien; Ripley|Ellen Ripley; Marty McFly; Doc Brown|Doutor Brown|Doc; Biff; Elle Woods; Regina George; Cady|Cady Heron; Gretchen Wieners; Karen Smith; Miranda Priestly; Andy|Andy Sachs; Bridget Jones; Mia Thermopolis|Mia; Vivian|Vivian (Uma Linda Mulher); Baby|Baby Houseman; Johnny Castle; Sandy|Sandy Olsson; Danny Zuko|Danny; Troy Bolton|Troy; Gabriella|Gabriella Montez; Sharpay|Sharpay Evans; Ryan Evans; Chad; Taylor; Jacob|Jacob Black; Alice Cullen; Rosalie; Emmett; Jasper; Carlisle; Esme; Renesmee; Peeta|Peeta Mellark; Rue; Effie|Effie Trinket; Haymitch; Primrose|Prim; Presidente Snow|Snow; Finnick; Johanna Mason; Tris|Tris Prior|Beatrice Prior; Quatro|Four|Tobias Eaton; Percy Jackson|Percy; Annabeth; Grover; Edmundo; Lúcia; Susana; Pedro Pevensie|Pedro; Aslam|Aslan; Feiticeira Branca; Sr. Tumnus|Tumnus; Charlie Bucket|Charlie; Oompa Loompa; Augustus Gloop; Veruca Salt; Violet Beauregarde|Violet; Matilda; Senhorita Trunchbull|Trunchbull|Agatha Trunchbull; Senhorita Honey|Srta. Honey; Mary Poppins; Nanny McPhee; Dorothy; Homem de Lata; Leão Covarde; Mágico de Oz; Bruxa Má do Oeste; Elphaba; Glinda; Totó; Will Turner; Elizabeth Swann|Elizabeth; Barbossa; Davy Jones; Barba Negra; Gibbs; Morticia|Morticia Addams; Gomez|Gomez Addams; Tio Chico|Tio Fester; Feioso|Pugsley; Mãozinha|Coisa (Família Addams); Tropeço; Primo Itt; Enid|Enid Sinclair; Tyler Galpin|Tyler; Xavier Thorpe|Xavier; Bianca Barclay|Bianca; Larissa Weems; Eugene; Marv; Oliver Twist; Beethoven; Marley; Hachiko|Hachi; Lassie; Rin Tin Tin; Free Willy|Willy; Babe; Stuart Little; Gasparzinho|Casper; Alvin; Simon; Theodore; Sonic; Dr. Robotnik|Eggman|Robotnik; Pikachu; Optimus Prime; Bumblebee; Megatron; Sam Witwicky; Mikaela; RoboCop; Dorian; Sheldon|Sheldon Cooper; Leonard|Leonard Hofstadter; Penny; Howard|Howard Wolowitz; Raj|Rajesh Koothrappali; Amy|Amy Farrah Fowler; Bernadette; Stuart; Ted Mosby; Barney|Barney Stinson; Robin Scherbatsky; Marshall|Marshall Eriksen; Lily|Lily Aldrin; Dr. House|House|Gregory House; Wilson; Cuddy; Cameron; Chase; Foreman; Meredith|Meredith Grey; Derek|Derek Shepherd|McDreamy; Cristina Yang|Cristina; Izzie Stevens|Izzie; Alex Karev|Karev; George O'Malley|George; Miranda Bailey|Bailey; Richard Webber|Webber; Arizona Robbins|Arizona; Callie Torres|Callie; Mark Sloan; Lexie Grey|Lexie; Rick Grimes|Rick; Daryl|Daryl Dixon; Negan; Michonne; Carl|Carl Grimes; Maggie; Lori; Shane; Merle; Hershel; Governador; Professor; Tóquio; Berlim; Nairóbi; Rio; Denver; Moscou; Helsinque; Oslo; Estocolmo; Lisboa; Raquel Murillo; Arturo|Arturito; Palermo; Alicia Sierra; Thomas Shelby|Tommy Shelby; Arthur Shelby|Arthur; Alfie Solomons; Michael Scofield|Scofield; Lincoln Burrows; Sara Tancredi; T-Bag; Dexter|Dexter Morgan; Debra Morgan; Lúcifer|Lúcifer Morningstar; Chloe Decker|Chloe; Mazikeen|Maze; Amenadiel; Dean|Dean Winchester; Sam|Sam Winchester; Castiel; Crowley; Bobby Singer; Damon|Damon Salvatore; Stefan|Stefan Salvatore; Elena|Elena Gilbert; Klaus|Klaus Mikaelson; Elijah|Elijah Mikaelson; Caroline Forbes|Caroline; Bonnie|Bonnie Bennett; Rebekah; Katherine Pierce|Katherine; Jeremy; Matt; Joe Goldberg; Love Beck|Guinevere Beck; Patrick Jane; Sherlock; Watson|Dr. Watson|John Watson; Moriarty; Irene Adler; Mycroft; Enola Holmes|Enola; Rochelle; Tonya; Drew; Tasha; Caruso; Sr. Omar; Doc Harris; Perigo; Vovó Maxine; Cole; Will|Will Smith (Um Maluco no Pedaço); Carlton; Tio Phil; Tia Vivian; Hilary; Ashley; Geoffrey; Jazz; Michael Kyle; Jay Kyle; Júnior|Junior; Claire; Kady; Alan Harper; Charlie Harper; Jake Harper; Berta; Walden Schmidt; Michael Scott; Dwight|Dwight Schrute; Jim|Jim Halpert; Pam|Pam Beesly; Jake Peralta|Peralta; Amy Santiago; Rosa Diaz; Capitão Holt|Holt; Terry Jeffords|Terry; Gina Linetti; Boyle|Charles Boyle; Hannah Montana|Miley Stewart; Lilly Truscott; Oliver Oken; Jackson Stewart; Raven Baxter; Zack; Cody; London Tipton|London; Maddie; Sr. Moseby; Esteban; Alex Russo; Justin Russo; Max Russo; iCarly|Carly|Carly Shay; Freddie|Freddie Benson; Sam Puckett; Spencer|Spencer Shay; Gibby; Drake|Drake Parker; Josh|Josh Nichols; Megan Parker|Megan; Crazy Steve; Helen; Ned|Ned Bigby; Moze; Cookie; Tori|Tori Vega; Jade West; Cat Valentine; Beck Oliver; Robbie; Trina; Henry Danger|Henry Hart; Capitão Man; ALF|Alf, o ETeimoso; Dino da Silva Sauro|Dino; Baby Sauro; Fran; Charlene; Punky|Punky Brewster; MacGyver; Michael Knight; K.I.T.T.|Supermáquina; B.A.|B.A. Baracus; Magnum; Columbo; Kojak; Jeannie; Major Nelson; Samantha|Samantha Stephens; Capitão Kirk|James T. Kirk|Kirk; Spock; McCoy; Uhura; Picard; Mulder|Fox Mulder; Scully|Dana Scully; Buffy; Spike; Willow; Xena; Gabrielle; Hércules; Lois Lane; Lana Lang; Chloe Sullivan; Mary Jane|MJ; Tia May; Pepper Potts; Natasha Romanoff; Nick Fury; Jarvis; Coulson; Alfred|Alfred Pennyworth; Comissário Gordon; Oliver Queen; Felicity Smoak; Iris West; Cisco Ramon; Will Byers; Eddie Munson; Robin Buckley; Capitão Pátria|Homelander; Billy Bruto|Billy Butcher; Hughie; Starlight|Luz-Estrela; Trem-Bala|A-Train; Profundo; Black Noir; Rainha Maeve; Kimiko; Francês; Joel; Ellie; Geralt|Geralt de Rívia; Ciri; Yennefer; Jaskier; Boneca|Boneca Batatinha Frita 1, 2, 3; Gi-hun|Seong Gi-hun; Sang-woo; Kang Sae-byeok; Il-nam; Front Man; Daphne Bridgerton; Simon Basset; Anthony Bridgerton; Kate Sharma; Penelope Featherington; Colin Bridgerton; Eloise Bridgerton|Eloise; Lady Whistledown; Rainha Charlotte; Lady Danbury; Emily Cooper; Gabriel; Camille; Mindy Chen; Alfie; Sylvie; Rue Bennett; Jules; Nate Jacobs; Maddy Perez; Cassie Howard; Lexi; Fezco; Otis; Maeve; Eric Effiong; Aimee; Adam Groff; Jean Milburn; Cheryl Blossom; Archie|Archie Andrews; Jughead; Betty Cooper|Betty; Veronica Lodge|Veronica; Hermione Lodge; Hiram Lodge; Nick Nelson; Charlie Spring; Lara Jean; Peter Kavinsky; Noah Flynn; Elle Evans; Conrad; Jeremiah; Serena|Serena van der Woodsen; Blair|Blair Waldorf; Chuck Bass; Dan Humphrey; Nate Archibald; Hanna Marin; Spencer Hastings; Aria Montgomery; Alison DiLaurentis; Rory|Rory Gilmore; Lorelai|Lorelai Gilmore; Carrie Bradshaw; Samantha Jones; Seth Cohen; Marissa Cooper; Kelly Taylor; Dylan McKay; Brandon Walsh; Annalise Keating; Olivia Pope; Shaun Murphy|Good Doctor; Harvey Specter; Mike Ross; Donna Paulsen; Louis Litt; Pablo Escobar; Javier Peña; Tony Soprano; Don Draper; Jack Bauer; Jack Shephard; Kate Austen; Sawyer; Hurley; John Locke; Desmond; Benjamin Linus; Hugo Reyes; Sydney Bristow; Walter Bishop; Phil Dunphy; Gloria Pritchett; Jay Pritchett; Cam; Mitchell Pritchett; Claire Dunphy; Manny Delgado; Mia Colucci; Roberta Pardo; Miguel Arango; Diego Bustamante; Lupita; Giovanni; Poliana; Mili; Mosca; Pata; Vivi; Carolina; Ernestina; Carmem; Valéria; Jaime Palilo; Laura Gianolli; Firmino; Marcelina; Paulo Guerra; Mário Ayala; Kokimoto; Koki; Alícia; Bibi Smith; Daniel; Jorge Cavalieri; Adriano; Rabito; Nenê; Bebel; Tuco Silva; Marilda; Beiçola; Seu Flor|Seu Floriano; Mendonça; Paulão da Regulagem; Caco Antibes; Magda; Cassandra; Vavá; Ribamar; Neide Aparecida; Foguinho; Bozena; Mário Jorge; Celinha; Arnaldo; Copélia; Adônis; Bino; Didi|Didi Mocó; Dedé; Mussum; Zacarias; Nino; Tio Victor; Morgana; Zequinha; Biba; Caipora; Dr. Abobrinha|Doutor Abobrinha; Celeste; Godofredo; Etevaldo; Bongô; Penélope; Visconde de Sabugosa; Narizinho; Pedrinho; Dona Benta; Tia Nastácia; Marquês de Rabicó; Jubileu; Valdomiro; Terezinha; Jéssica; Ferdinando; Máicol; Dona Jô; Juliano; Garib; Dadinho; Buscapé; Bené; Mané Galinha; Cenoura; Angélica (Cidade de Deus); Matias; Neto; Baiano; Rosinha; Major Antônio Moraes; Severino de Aracaju; Eurico; Dona Dora; Padre João; Bispo; Dora (Central do Brasil); Josué; Val; Zezé; Menino Maluquinho|Maluquinho; Detetive Pikachu; Zé do Caixão; Mazzaropi|Jeca Tatu|Jeca; Eunice Paiva; Rubens Paiva; Bruna Surfistinha; Xuxinha; Lisbela; Leléu; Tati|Tati (série); Vandinha; Zulmira
+e Norman Bates; Jack Torrance; Danny Torrance; Wendy Torrance; Carrie|Carrie White; Regan|Regan MacNeil; Damien; Pinhead; Babadook; Valak|A Freira; Ed Warren; Lorraine Warren; M3GAN; Esther; Coraline; Norma Bates; Candyman; Pazuzu; Kayako; Billy Loomis; Sidney Prescott; Dewey Riley; Gale Weathers; Laurie Strode; Ash Williams; Pai Merrin; Clarice Starling|Clarice; Bill Denbrough; Beverly Marsh; Richie Tozier; Rick Deckard|Deckard; Roy Batty; Maximus|Maximus Decimus; Cômodo|Commodus; William Wallace; Aquiles; Heitor; Páris; Helena de Troia; Leônidas; Xerxes; Ben-Hur; Spartacus; Moisés; Cleópatra; Tyler Durden; Marla Singer; Vincent Vega; Jules Winnfield; Mia Wallace; Butch Coolidge; Beatrix Kiddo|A Noiva; O-Ren Ishii; Django; Calvin Candie; Hans Landa; Aldo Raine; Travis Bickle; Jordan Belfort; Andy Dufresne; Red; John Coffey; Oskar Schindler; Cobb|Dom Cobb; Cooper; Murph; Jake Sully; Neytiri; Coronel Quaritch; Kiri; Paul Atreides; Chani; Barão Harkonnen; Lady Jessica; Duncan Idaho; Stilgar; Feyd-Rautha; Imperatriz Furiosa|Furiosa; Mad Max|Max Rockatansky; Immortan Joe; Snake Plissken; John McClane; Hans Gruber; Martin Riggs; Roger Murtaugh; Axel Foley; Dirty Harry|Harry Callahan; Ivan Drago; Apollo Creed|Apollo; Adonis Creed; Mickey Goldmill; Adrian|Adrian Balboa; Paulie; Clubber Lang; Daniel LaRusso|Daniel San; Sr. Miyagi|Senhor Miyagi|Miyagi; Johnny Lawrence; John Kreese; Miguel Diaz; Robby Keene; Samantha LaRusso; Ferris Bueller; Cameron Frye; John Bender; Claire Standish; Gizmo; Stripe; Peter Venkman; Egon Spengler; Ray Stantz; Winston Zeddemore; Geleia; Alan Grant; Ellie Sattler; Ian Malcolm; John Hammond; Owen Grady; Claire Dearing; Dennis Nedry; T-Rex; Blue; Mikey Walsh|Mikey; Sloth; Bastian; Atreyu; Falkor|Fúcur; Imperatriz Menina; Westley; Inigo Montoya; Sarah (Labirinto); Jareth; Ace Ventura; O Máskara|Stanley Ipkiss|Máskara; Lloyd Christmas; Harry Dunne; Bruce Nolan; Truman Burbank|Truman; Grinch; Conde Olaf; Klaus Baudelaire; Violet Baudelaire; Sunny Baudelaire; Austin Powers; Dr. Evil; Mini-Me; Borat; Ali G; Johnny English; Inspetor Clouseau; Inspetor Bugiganga; Frank Drebin; Agente J; Agente K; Sra. Doubtfire|Uma Babá Quase Perfeita; Alan Parrish; Van Pelt; Dr. Bravestone|Smolder Bravestone; Ruby Roundhouse; Larry Daley; Akmenrah; Phil (Se Beber Não Case); Stu; Alan Garner; Sr. Chow|Leslie Chow; Billy Madison; Happy Gilmore; Michael Newman; Lucy Whitmore; Henry Roth; Lenny Feder; Dr. Dolittle; Sherman Klump; Norbit; Rasputia; Madea; Marcus Burnett; Mike Lowrey; Hitch|Alex Hitchens; Robert Neville; Hancock; Chris Gardner; Agente 86|Maxwell Smart; Agente 99; Cruella|Cruella de Vil; Malévola; Aurora; Giselle; Sophie; Donna Sheridan; Sam Carmichael; Tanya; Christian; Christian Grey; Anastasia Steele; Hardin Scott; Tessa Young; Allie; Noah; Jenna Rink; Hazel Grace; Augustus Waters|Gus; Landon Carter; Jamie Sullivan; Holly Golightly; Rick Blaine; Ilsa Lund; Scarlett O'Hara; Rhett Butler; Capitão von Trapp; Don Lockwood; Norma Desmond; Charles Foster Kane|Cidadão Kane; Amélie Poulain|Amélie; Leon; Mathilda; Nikita; Lola; Oldboy|Oh Dae-su; Ki-taek; Evey; Rorschach; Dr. Manhattan|Doutor Manhattan; Ozymandias; Coruja; Comediante; O Corvo|Eric Draven; Dredd|Juiz Dredd; Kick-Ass; Hit-Girl; Big Daddy; Eggsy; Galahad|Harry Hart; Merlin; Rei Arthur|Arthur Pendragon; Lancelot; Guinevere; Morgana Le Fay; D'Artagnan; Athos; Porthos; Aramis; Conde de Monte Cristo|Edmond Dantès; Fantasma da Ópera; Christine Daaé; Corcunda|Quasímodo; Jean Valjean; Javert; Fantine; Cosette; Elizabeth Bennet; Sr. Darcy|Mr. Darcy|Darcy; Jo March; Beth March; Amy March; Meg March; Jay Gatsby|Gatsby; Daisy Buchanan; Nick Carraway; Romeu; Julieta; Hamlet; Hercule Poirot|Poirot; Robert Langdon; Dorian Gray; Van Helsing; Mina Harker; Selene; Lestat; Louis; Claudia; Nosferatu|Conde Orlok; Múmia|Imhotep; Rick O'Connell; Evelyn; Anck-su-namun; Homem Invisível; Dr. Jekyll|Doutor Jekyll|Médico e o Monstro; Mr. Hyde; Lobisomem; Dr. Strangelove; Alex DeLarge; HAL 9000; Dave Bowman; Major Kong; Moneypenny; Goldfinger; Dr. No; Blofeld; Le Chiffre; Vesper Lynd; Dentes de Aço|Jaws; Silva; Lara Croft; Nathan Drake; Jill Valentine; Leon Kennedy; Mario; Luigi; Bowser; Princesa Peach|Peach; Toad; Donkey Kong; Sub-Zero; Liu Kang; Raiden; Ryu; Ken Masters; Chun-Li; Guile; M. Bison; Tartaruga Ninja; Leonardo; Donatello; Raphael; Michelangelo; Mestre Splinter|Splinter; Destruidor; April O'Neil; Gru; Lucy Wilde; Margo; Edith; Agnes; Po; Mestre Shifu; Oogway; Tigresa; Tai Lung; Alex (Madagascar); Marty; Melman; Rei Julien; Manny; Sid; Diego; Scrat; Blu; Jade; Nigel; Banguela; Soluço; Astrid; Mike Wazowski; Sulley; Boo; Randall; Marlin; Crush; Relâmpago McQueen; Mate; Doc Hudson; Sally; Sr. Incrível|Beto Pêra; Mulher Elástico|Mulher-Elástica; Flecha; Violeta; Edna Moda; Síndrome; Gelado; Remy; Linguini; Carl Fredricksen; Russell; Dug; Merida; Alegria; Tristeza; Raiva; Nojinho; Medo; Ansiedade; Riley; Bing Bong; Miguel; Héctor; Mamá Coco; Mirabel; Bruno (Encanto); Maui; Baymax; Hiro; Judy Hopps; Nick Wilde; Kristoff; Sven; Mufasa; Scar; Nala; Timão; Pumba; Rafiki; Zazu; Aladdin; Jasmine; Gênio; Jafar; Abu; Ariel; Sebastião; Linguado; Eric; Bela; Gaston; Lumière; Horloge; Mulan; Mushu; Pocahontas; John Smith; Tiana; Naveen; Megara|Mégara; Lilo; Stitch; Bambi; Dumbo; Mogli; Baloo; Baguera; Capitão Gancho; Sininho|Tinker Bell; Wendy Darling; Gato de Cheshire; Rainha de Copas; Coelho Branco; Bolt; Vanellope; Ralph|Detona Ralph; Flynn Rider; Mamãe Gothel; Lord Farquaad; Jack Skellington; Victor Van Dort; Victoria; Chihiro; Haku; Totoro; Sem Rosto|Sem-Rosto; Bart|Bart Simpson; Lisa|Lisa Simpson; Marge|Marge Simpson; Moe; Burns; Peter Griffin; Stewie; Brian Griffin; Lois Griffin; Rick Sanchez; Morty|Morty Smith; Cartman|Eric Cartman; Kenny McCormick; Kyle; Stan; Fred Flintstone; Barney Rubble; Zé Colmeia; Catatau; Patrick|Patrick Estrela; Lula Molusco; Sr. Siriguejo|Siriguejo; Plankton; Jinx; Vi; Ekko; Caitlyn; Silco; Goku; Naruto; Pica-Pau; Garfield; Odie; Paddington; Ursinho Pooh|Pooh; Leitão; Tigrão; Christopher Robin; Snoopy; Popeye; Olívia; Oppenheimer|J. Robert Oppenheimer; Arthur Fleck; Harley Rick Flag; Amanda Waller; Pacificador; Tubarão-Rei; Yondu; Nebulosa; Korg; Valquíria; Okoye; M'Baku; Wong; Ned Leeds; Happy Hogan; Peggy Carter; Bucky|Bucky Barnes; Sylvie Laufeydottir; Agatha Harkness; Kate Bishop; Yelena Belova|Yelena; Guardião Vermelho; Matt Murdock; Karen Page; Foggy Nelson; Eddie Brock; Harry Osborn; Norman Osborn; Otto Octavius; Curt Connors; Flash Thompson; J. Jonah Jameson; Almirante Thrawn; Porg; Ewok; Pé-Grande; Rowley; Manny Heffley; Will Hunting; Sean Maguire; John Nash; Rain Man|Raymond Babbitt; Benjamin Button; Chuck Noland; Viktor Navorski; Capitão Miller; Soldado Ryan; Tenente Dan; Jenny; Bubba; Erin Brockovich; Thelma; Louise; Annie Wilkes; Karl Kowalski; Walt Kowalski; Frank Slade; Sam Wheat; Molly Jensen; Oda Mae Brown; Nina Sayers; Mia Dolan; Sebastian Wilder; Andrew Neiman; Terence Fletcher; Jackson Maine; Ally; Elvis; Freddie Mercury; Selina Kyle; Harvey Dent; Lucius Fox; Rachel Dawes; Talia al Ghul; Vingador; Uni; Presto; Diana (Caverna do Dragão); Mestre dos Magos; Tiamat; Power Ranger|Power Rangers; Zordon; Rita Repulsa; Jaspion; Satan Goss; Change Dragon; Ultraman; Kamen Rider; National Kid; Ed (Mr. Ed); Rhaenyra|Rhaenyra Targaryen; Daemon Targaryen|Daemon; Alicent Hightower|Alicent; Aemond; Aegon; Viserys Targaryen; Otto Hightower; Rhaenys; Sor Criston Cole; Lyonel Strong; Dunk; Egg; Beth Harmon; Elisabeth Harmon; Connell; Villanelle; Eve Polastri; Offred|June; Serena Joy; Comandante Waterford; Tia Lydia; Dolores Abernathy; Maeve Millay; Bernard Lowe; Kendall Roy; Logan Roy; Shiv Roy; Roman Roy; Tom Wambsgans; Primo Greg; Ted Lasso; Roy Kent; Rebecca Welton; Keeley Jones; Jamie Tartt; Carmy; Sydney; Richie; Mark Scout; Helly R.; Elliot Alderson; Vic Mackey; Omar Little; McNulty; Stringer Bell; Marty Byrde; Wendy Byrde; Ruth Langmore; Otis Milburn; Piper Chapman; Alex Vause; Crazy Eyes; Red Reznikov; Taystee; Frank Underwood; Claire Underwood; Frank Gallagher; Fiona Gallagher; Lip Gallagher; Ian Gallagher; Mickey Milkovich; Hank Moody; Nancy Botwin; Temperance Brennan|Bones; Seeley Booth; Leroy Gibbs; Abby Sciuto; Horatio Caine; Gil Grissom; Olivia Benson; Elliot Stabler; Spencer Reid; Penelope Garcia; Derek Morgan; Aaron Hotchner; Emily Prentiss; JJ; Adrian Monk; Shawn Spencer; Rick Castle|Castle; Kate Beckett; Neal Caffrey; Peter Burke; Raymond Reddington; Elizabeth Keen; Jax Teller; Ragnar|Ragnar Lothbrok; Lagertha; Floki; Ivar; Rollo; Uhtred; Claire Fraser; Jamie Fraser; Regina Mills|Rainha Má; Emma Swan; Rumpelstiltskin|Sr. Gold; Henry Mills; Sabrina|Sabrina Spellman; Salem; Tia Hilda; Tia Zelda; Prue; Piper; Phoebe Halliwell; Paige; Scott McCall; Stiles|Stiles Stilinski; Lydia Martin; Derek Hale; Allison Argent; Clarke Griffin; Bellamy; Octavia; Raven Reyes; Lexa; Santana Lopez; Rachel Berry; Finn Hudson; Kurt Hummel; Quinn Fabray; Sue Sylvester; Will Schuester; Noah Puckerman; Jerry Seinfeld; George Costanza; Elaine Benes; Kramer|Cosmo Kramer; Frasier; Larry David; Al Bundy; Peggy Bundy; Kelly Bundy; Bud Bundy; Steve Urkel|Urkel; Carl Winslow; Danny Tanner; Tio Jesse|Jesse Katsopolis; Joey Gladstone; DJ Tanner; Stephanie Tanner; Michelle Tanner; Tim Taylor; Ray Barone; Doug Heffernan; Reese; Malcolm; Hal; Lois; Dewey; Francis; Eric Forman; Donna Pinciotti; Jackie Burkhart; Michael Kelso|Kelso; Steven Hyde|Hyde; Fez; Red Forman; Kitty Forman; J.D.|John Dorian; Turk; Elliot Reid; Dr. Cox; Leslie Knope; Ron Swanson; April Ludgate; Andy Dwyer; Ben Wyatt; Eleanor Shellstrop; Chidi; Tahani; Jason Mendoza; Michael (The Good Place); Janet; Moira Rose; David Rose; Alexis Rose; Johnny Rose; Georgie Cooper|Georgie; Missy Cooper; Meemaw; Mary Cooper; Jess|Jessica Day; Nick Miller; Schmidt; Winston Bishop; Cece; Max Black; Caroline Channing; Oleg; Sookie Stackhouse; Bill Compton; Eric Northman; Laura Palmer; Dale Cooper; Angela Chase; Dr. Who|Doutor Who|Doctor Who; Dalek; Rose Tyler; Gaius Baltar; Starbuck; Worf; Riker; Seven of Nine; Janeway; Khan; Scotty; Sulu; Chekov; Zé Bonitinho; Seu Boneco; Professor Raimundo; Rolando Lero; Dona Bela; Aldemar Vigário; Seu Peru; Ptolomeu; Joselino Barbacena; Odorico Paraguaçu; Dirceu Borboleta; Zeca Diabo; Sinhozinho Malta; Viúva Porcina; Nazaré Tedesco; Carminha; Tufão; Nina; Crô; Juma Marruá; Zé Leôncio; Velho do Rio; Odete Roitman; Maria de Fátima; Raquel Accioli; Heleninha; Dona Lurdes; Bibi Perigosa; Tieta; Gabriela; Jorge Tadeu; Luzia; Cadão; Lunga; Domingas; Pacote; Fábio (Tropa de Elite); Tião Galinha; Macunaíma; Dona Flor; Vadinho; Teodoro; Orfeu; Eurídice; Zé do Burro; Vera Verão; Cascão; Cebolinha; Magali; Chico Bento; Franjinha; Nimbus; Milena; Tina
am_persdesenho
+c Minion|Minions; Olaf; Dory; Nemo; Peter Pan; Aladdin; Gru; Relâmpago McQueen; Tarzan; Dumbo; Bambi; Mogli; Sonic; Smurfette; Papai Smurf; Batman; Superman; Homem-Aranha
+r Margo; Edith; Lucy Wilde; Mike Wazowski; Sulley|James Sullivan; Randall; Marlin; Crush; Mate; Doc Hudson; Sally; Sr. Incrível|Beto Pêra; Mulher-Elástica; Flecha; Violeta; Zezé; Edna Moda; Gelado; Síndrome; Remy; Linguini; Carl Fredricksen|Carl; Russell; Dug; Alegria; Tristeza; Raiva; Medo; Nojinho; Ansiedade; Riley; Bing Bong; Miguel; Mamá Coco; Mirabel; Maui; Baymax; Judy Hopps; Nick Wilde; Kristoff; Sven; Mufasa; Nala; Timão; Pumba; Rafiki; Zazu; Gênio; Abu; Sebastião; Linguado; Fera; Lumière; Horloge; Mushu; Lilo; Baloo; Baguera; Sininho|Tinker Bell; Wendy; Chapeleiro Maluco; Gato de Cheshire|Gato Risonho; Coelho Branco; Alice; Bolt; Ralph|Detona Ralph; Vanellope; Flynn Rider; Jack Skellington; Coraline; Po; Mestre Shifu; Oogway; Tigresa; Alex; Marty; Glória; Melman; Rei Julien; Manny; Diego; Scrat; Ellie; Blu; Jade; Banguela; Soluço; Astrid; Wally|WALL-E; Eva; Vovó Juju; Peter Griffin; Stewie; Rick Sanchez|Rick; Cartman|Eric Cartman; Kenny|Kenny McCormick; Dexter; Dee Dee; Johnny Bravo; Florzinha; Lindinha; Docinho; Macaco Louco; Coragem|Coragem, o Cão Covarde; Frango; Eustácio; Muriel; Timmy Turner|Timmy; Cosmo; Jimmy Neutron; Danny Phantom; Arnold; Helga; Gerald; Tommy Pickles; Angélica; Chuckie; Doug; Skeeter; Patti Maionese; Perry|Perry, o Ornitorrinco; Phineas; Ferb; Candace; Dr. Doofenshmirtz|Doofenshmirtz; Kim Possible; Ron Stoppable; Clover; Sam; He-Man; Esqueleto; Gorpo; Lion-O; Mumm-Ra; Cheetara; Leonardo; Raphael; Donatello; Michelangelo; Mestre Splinter; Destruidor; Hank; Presto; Uni; Vingador; Mestre dos Magos; Gargamel; Gasparzinho; Mordecai; Rigby; Pops; Musculoso; Fantasmão; Darwin; Anais; Steven Universo|Steven; Garnet; Ametista; Dipper; Tio Stan|Stan Pines; Bill Cipher; Ladybug; Cat Noir; Marinette; Adrien; Chase; Marshall; Skye; Rubble; Zuma; Ryder; Pocoyo; George Pig; Papai Pig; Mamãe Pig; Bingo; Odie; Jon; Betty Boop; Olívia Palito; Brutus; Charlie Brown; Lucy; Linus; Woodstock; Ursinho Pooh|Pooh; Leitão; Tigrão; Bisonho; Christopher Robin; Coringa; Mutano; Ravena; Estelar; Ciborgue; Tanjiro; Nezuko; Zenitsu; Inosuke; Itadori; Gojo; Sukuna; Megumi; Deku|Midoriya; Bakugou; Todoroki; All Might; Eren|Eren Yeager; Mikasa; Armin; Levi; Light Yagami|Light; Ryuk; Misa; Saitama; Genos; Gon; Killua; Kurapika; Hisoka; Ichigo; Rukia; Edward Elric; Alphonse Elric; Yugi; Seto Kaiba|Kaiba; Tyson Granger; Ash|Ash Ketchum; James; Sailor Moon|Serena; Sakura Kinomoto|Sakura Card Captor; Tai; Agumon; Gabumon; Inuyasha; Kagome; Tsubasa|Oliver Tsubasa; Chihiro; Shinji; Rei Ayanami; Astro Boy; Speed Racer; Vi
+e Tai Lung; Bruno; Isabela; Luisa; Ernesto de la Cruz; Chien Po; Li Shang; Naveen; Mégara|Megara; Fil|Filoctetes; Pânico; Tia Morte; Kuzco; Kronk; Pacha; Kida; Jim Hawkins; Bernardo; Bianca; Quasímodo; Phoebus; John Smith; Kala; Kerchak; Terk; Tantor; Rei Louie; Pongo; Prenda; Dama; Vagabundo; Duquesa; Marie; Toulouse; Berlioz; Dodger; Zeca Urubu; Andy Panda; Picolino; Leôncio; Droopy; Tom Sawyer; Beavis; Butt-Head; Daria; Hank Hill; Bender; Fry; Leela; Bob Belcher; Tina Belcher; BoJack Horseman|BoJack; Stan Smith; Cleveland; Quagmire; Joe Swanson; Meg; Chris Griffin; Kyle; Stan; Randy Marsh; Lucky Luke; Asterix; Obelix; Ideiafix; Tintim; Milu; Nigel; Rafael; Pedro; Nico; Stoico; Fúria da Luz; Emily; Victor; Frankie; Mac; Bloo; Mandy; Puro Osso; Edu; Sarah; Jimmy; Número 1; Número 5; Juniper Lee; Jake Long; Samurai Jack; Mojo Jojo; Princesa Morbucks; Heffer; CatDog; Ren; Stimpy; Ickis; Eliza Thornberry; Invasor Zim|Zim; Gir; Dib; Star Butterfly; Marco Diaz; Anne Boonchuy; Luz Noceda; Eda; Rei (A Casa da Coruja); Kipo; Irmão do Jorel; Jorel; Vovó Gigi; Lara; Oswaldo; Sr. Gelado; Capitão Cueca; Megamente; Metro Man; Hal; Roz; Escandalosos; Panda; Polar; Pardo; Shinobu; Muzan; Kanao; Nobara; Geto; Uraraka; Endeavor; Shigaraki; Dabi; Erwin; Hange; Reiner; Historia; Near; Mello; Garou; Leorio; Meruem; Aizen; Kenpachi; Roy Mustang; Winry; Denji; Power; Makima; Anya Forger|Anya; Loid Forger|Loid; Yor Forger|Yor; Hinata Shoyo; Kageyama; Thorfinn; Guts; Griffith; Spike Spiegel; Faye Valentine; Vash; Alucard; Asta; Yuno; Natsu; Lucy Heartfilia; Erza; Meliodas; Escanor; Yusuke Urameshi|Yusuke; Kuwabara; Hiei; Kenshin; Tuxedo Mask; Luna; Artemis; Tomoyo; Shaoran; Kero; Matt; Sora; Joe; Mimi; Greymon; Kaoru; Shin-chan; Nobita; Shizuka; Gian; Suneo; Calcifer; Howl; Sophie; Jiji; Ponyo; San; Ashitaka; Sem-Rosto; Caitlyn; Ekko; Silco; Heimerdinger; Viktor; Jayce; My Melody; Kuromi; Cinnamoroll; Twilight Sparkle; Rainbow Dash; Pinkie Pie; Applejack; Rarity; Fluttershy; Stella; Flora; Musa; Tecna; Will Vandom; Irma; Taranee; Cornelia; Hay Lin
am_persgame
+r Big Smoke; Ciri; Ada Wong; Albert Wesker|Wesker; Nemesis; Kyo Kusanagi|Kyo; Iori Yagami|Iori; Terry Bogard; Mai Shiranui; Jin Kazama|Jin; Heihachi; Kazuya; King; Paul Phoenix; Nina Williams; Eddy Gordo; Creeper; Enderman; Herobrine; Zumbi; Freddy Fazbear|Freddy; Bonnie; Chica; Foxy; Huggy Wuggy; Mugman; Sans; Papyrus; Amy Rose|Amy; Dr. Eggman|Robotnik; Vergil; Sephiroth; Tifa; Homem-Aranha; Batman; Yasuo; Garen; Ahri; Lux; Teemo; Jett; Sage; Sova; Reyna; Phoenix; Raze; Tracer; Genji; Hanzo; Mercy; Widowmaker; D.Va; Pyramid Head; Slenderman; Granny; Vizinho|Hello Neighbor; GLaDOS; Atreus; Baldur; Freya; Mimir; Alok; Kelly; DJ Alok; Jonesy; Peely
+e Lester; Lamar; Ryder; Sweet; Woozie; Dutch|Dutch van der Linde; Sadie Adler; Micah Bell; Desmond Miles; Cortana; Duke Nukem; Abby; Dina; Triss; Yennefer; Elena Fisher; Deacon St. John; Lady Dimitrescu; Mr. X; Ashley Graham; Carlos Oliveira; Aku Aku; Coco Bandicoot; Dr. Neo Cortex|Neo Cortex; Rock Howard; Geese Howard; Leona; Athena; Yoshimitsu; Xiaoyu|Ling Xiaoyu; Marshall Law|Law; Hwoarang; Lei Wulong; Christie; Asuka Kazama; Lili; Devil Jin; Mokujin; Ivy; Nightmare; Mitsurugi; Kilik; Kasumi; Toriel; Undyne; Alphys; Flowey; Asriel; Asgore; Chara; Hornet; Conker; Kazooie; Bubsy; Silver; Rouge; Cream; Big the Cat; Metal Sonic; Trish; Aerith; Barret; Yuna; Riku; Kairi; Ocelot|Revolver Ocelot; Viper; Omen; Brimstone; Cypher; Killjoy; Skye; Yoru; Astra; Chamber; Neon; Fade; Gekko; Clove; Iso; Breach; KAY/O; Reaper; Soldier 76; Reinhardt; Winston; Junkrat; Roadhog; Ana; Lúcio; Zenyatta; Kiriko; Ashe; Vi; Ekko; Zed; Draven; Katarina; Ezreal; Miss Fortune; Thresh; Blitzcrank; Lee Sin; Master Yi; Akali; Yone; Riven; Vayne; Caitlyn; Kai'Sa; Morgana; Kayle; Annie; Amumu; Tryndamere; Heavy; Scout; Sniper; Spy; Alan Wake; Jesse Faden; Vaas; Pagan Min; Handsome Jack; Claptrap; Garrus; Tali; Malenia; Ranni; Radahn; Melina; Solaire; Ornstein; Sekiro; Johnny Silverhand; Judy Alvarez; Panam; Claude; Ralph (Detroit); Kara; Max Caulfield; Chloe Price; Lee Everett; Clementine; Heather Mason; James Sunderland; Harry Mason; Springtrap; Golden Freddy; Puppet; Balloon Boy; Circus Baby; Ballora; Mommy Long Legs; Catnap; Baldi; Impostor; Guest; Aurelion Sol; Hatsune Miku; Homem de Ferro; Coringa; Arlequina
# ---- 26/12: 7ª rodada, perguntas do dia a dia (comida, cores, brinquedos, o que se leva e se guarda)
cm_pizza
+r Baiana; Caipira; Bauru; Lombo com catupiry|Lombo; Brócolis com bacon; Chocolate com morango; Banana com canela; Romeu e Julieta; Peito de peru; Alho e óleo; Palmito; Milho com bacon; Três queijos; Cinco queijos; Rúcula com tomate seco; Carne seca; Strogonoff|Estrogonofe
+e Pepperoni com mel; Shimeji; Costela; Pulled pork; Doce de leite com coco; Nutella com ninho; Aspargos; Presunto cru|Parma; Burrata; Trufa|Trufada; Cheddar com bacon; Hot dog|Cachorro-quente; Cupim; Picanha; Pizza branca; Kebab; Camarão com catupiry; Jiló; Quiabo; Sorvete; M&M's|Confete; Ovomaltine; Prestígio; Sensação; Churros; Filé com fritas; Sardinha; Vegana; Tofu; Salmão; Polvo; Figo com gorgonzola; Pera com gorgonzola
cm_pastel
+r Pizza; Palmito; Bauru; Carne seca com queijo; Frango com catupiry; Queijo com presunto; Doce de leite; Banana com canela; Goiabada com queijo|Romeu e Julieta; Calabresa com queijo; Vento|Pastel de vento; Milho; Quatro queijos; Bacalhau; Siri; Nutella; Chocolate; Brócolis
+e Linguiça; Pernil; Costela; Berinjela; Escarola; Jaca; Shimeji|Cogumelo; Ricota; Espinafre; Ovo; Carne com ovo; Carne com azeitona; Cheddar com bacon; Strogonoff; Feijoada; Torresmo; Provolone; Alho-poró; Frango caipira; Rabada; Moela; Queijo coalho; Queijo minas; Doce de abóbora; Beijinho; Brigadeiro; Morango com chocolate; Leite ninho; Churrasco; Jabá; Pequi; Atum; Sardinha
sorvete
+r Leite ninho; Cookies; Pavê; Romeu e Julieta; Milho verde; Queijo; Açaí com banana; Paçoca; Ovomaltine; Kinder; Ferrero Rocher; Abacaxi; Uva; Graviola; Cupuaçu; Tapioca; Iogurte; Bombom; Ameixa; Passas ao rum; Cereja; Pitaya; Goiaba; Torta de limão; Chiclete; Algodão-doce; Céu azul; Café; Chá verde|Matcha; Amarena
+e Bacuri; Umbu; Cajá; Seriguela; Mangaba; Murici; Buriti; Taperebá; Tamarindo; Jabuticaba; Figo; Pera; Melão; Melancia; Lichia; Damasco; Rapadura; Gengibre; Lavanda; Azeite; Wasabi; Bacon; Cerveja; Vinho; Champanhe; Caipirinha; Banoffee; Tiramisu; Red velvet; Brownie; Stracciatella; Gianduia; Zabaione; Cassata; Pistache com chocolate; Macadâmia; Avelã; Nozes; Amêndoas; Gergelim preto; Feijão azuki; Castanha-do-pará; Castanha de caju; Doce de abóbora; Bala de coco; Sensação; Prestígio; Snickers; Oreo; Speculoos|Lotus; Cheesecake; Maracujá com chocolate; Frutas vermelhas; Framboesa; Mirtilo|Blueberry; Amora; Kiwi; Tangerina|Mexerica; Laranja; Limão-siciliano; Hortelã com chocolate|Menta com chocolate; Mel; Melado; Canela; Cardamomo; Rosas; Açafrão
mx_suco
+r Tamarindo; Seriguela; Cajá; Acerola com laranja; Laranja com cenoura; Abacaxi com hortelã; Limão com hortelã; Melancia com gengibre; Uva integral; Detox|Suco verde; Beterraba; Beterraba com laranja; Couve com limão; Cupuaçu; Graviola; Mangaba; Umbu; Pitanga; Jabuticaba; Romã; Kiwi; Pera; Pêssego; Tangerina|Mexerica|Bergamota; Açaí; Cranberry; Laranja com morango; Laranja com acerola; Maracujá com manga
+e Bacuri; Taperebá; Murici; Buriti; Camu-camu; Noni; Aloe vera|Babosa; Pitaya; Lichia; Carambola; Jambo; Cacau; Mel de cacau; Fruta-do-conde|Pinha; Ameixa; Amora; Framboesa; Mirtilo|Blueberry; Cereja; Figo; Damasco; Toranja|Grapefruit; Limão-siciliano; Limão-cravo; Laranja-lima; Aipo|Salsão; Pepino; Espinafre; Inhame; Gengibre; Tomate; Milho; Soja; Hibisco; Jenipapo; Physalis; Marmelo; Cana|Caldo de cana; Água de coco; Mamão com laranja; Abacate; Repolho; Clorofila; Trigo|Wheatgrass; Frutas vermelhas; Tutti-frutti; Groselha; Guaraná
mx_bolo
+r Cenoura com chocolate; Milho; Fubá com goiabada; Laranja; Limão; Banana; Maçã; Iogurte; Formigueiro; Mármore|Mesclado; Pão de ló; Bolo de rolo; Nega maluca; Churros; Leite ninho; Red velvet; Floresta negra; Prestígio; Sensação; Bem-casado; Aipim|Macaxeira|Mandioca; Coco gelado|Bolo gelado; Tapioca; Paçoca; Amendoim; Nozes; Abacaxi; Morango; Maracujá; Bolo de pote; Bolo de caneca; Bolo no palito; Vulcão; Chiffon; Bolo de noiva|Casamento; Aniversário; Três leites
+e Bolo Souza Leão; Bolo de carimã|Puba; Bolo de macaxeira com coco; Pé de moleque; Bolo xadrez; Bolo arco-íris; Bolo de batata-doce; Beterraba; Abobrinha; Abóbora; Amêndoas; Avelã; Pistache; Damasco; Ameixa; Frutas cristalizadas; Bolo inglês; Panetone; Bolo-rei; Cuca; Rocambole; Angel cake; Brownie; Cupcake; Cheesecake; Opera; Sachertorte|Torta Sacher; Pavlova; Gengibre; Especiarias; Mel; Café; Chá verde|Matcha; Vinho; Cerveja; Guaraná; Coca-Cola; Queijo; Banana com aveia; Fit|Low carb; Vegano; Sem glúten; Bolo salgado; Carne|Bolo de carne; Piña colada; Oreo; KitKat; Kinder; Ferrero Rocher; Nutella; Doce de leite; Brigadeiro; Beijinho; Dois amores|Casadinho; Olho de sogra; Quatro leites; Pêssego; Uva; Cereja; Framboesa; Mirtilo; Semente de papoula|Papoula
mx_sopa
+r Caldo verde; Canja|Canja de galinha; Sopa de legumes; Sopa de feijão; Caldo de feijão; Caldo de mandioca|Caldo de aipim|Caldo de macaxeira; Vaca atolada; Caldo de mocotó|Mocotó; Sopa de cebola; Creme de abóbora; Creme de ervilha; Creme de milho; Creme de aspargos; Creme de palmito; Creme de cebola; Sopa de letrinhas; Minestrone; Missoshiro|Missô; Lámen|Ramen|Lamen; Caldo de piranha; Caldo de peixe; Caldo de camarão; Caldo de sururu; Tacacá; Capeletti in brodo|Sopa de capeletti; Sopa de batata; Creme de batata com alho-poró; Sopa de mandioquinha|Creme de mandioquinha; Sopa de lentilha; Sopa de abóbora com carne seca; Sopa de tomate; Sopa de cenoura; Sopa de carne; Sopa de macarrão; Miojo; Gaspacho; Borscht|Borsch
+e Buchada; Dobradinha; Sarapatel; Caldo de turu; Quinhapira; Quibebe; Barreado; Sopa de barbatana; Bouillabaisse; Vichyssoise; Clam chowder; Goulash; Pho; Tom yum; Tom kha; Laksa; Udon; Sopa wantan; Sopa agripicante; Pozole; Menudo; Sancocho; Ajiaco; Locro; Puchero; Cazuela; Harira; Avgolemono; Açorda; Sopa da pedra; Caldeirada; Sopa de cavalo cansado; Bisque; Bisque de lagosta; Consomê; Ribollita; Stracciatella; Pasta e fagioli; Zurek; Solyanka; Shchi; Okroshka; Ukha; Sopa de ossos|Caldo de ossos; Sopa de grão-de-bico; Sopa de inhame; Sopa de fubá; Sopa de quiabo; Sopa de beterraba; Sopa de agrião; Sopa de espinafre; Sopa de couve-flor; Sopa de brócolis; Sopa de cogumelo; Sopa de pão; Sopa de aveia; Sopa de galinha caipira; Sopa de siri; Caranguejada; Bobó; Sopa paraguaia; Kimchi jjigae; Sundubu; Samgyetang; Sopa de tartaruga; Sopa de rabo|Rabada; Sopa de trigo|Trigo
mx_padaria
+r Croissant; Pão na chapa; Pão de queijo; Sonho; Broa|Broa de milho; Rosca; Coxinha; Esfirra; Empada; Quibe; Enroladinho; Pão doce; Pão de forma; Pão integral; Pão de batata; Pão australiano; Baguete; Bisnaguinha; Mortadela; Presunto; Queijo; Leite; Café; Pingado; Média; Manteiga; Requeijão; Bolo; Torta; Bomba|Éclair; Carolina; Brigadeiro; Quindim; Pudim; Mil-folhas; Cueca virada; Sanduíche|Lanche; Misto-quente; Suco; Refrigerante; Iogurte; Frios; Salgado; Biscoito|Bolacha; Rosquinha|Donut; Pastel de nata|Pastel de Belém; Torrada; Cigarro; Chiclete; Bala; Sorvete; Carvão; Gelo; Água; Cerveja; Ovos; Geleia; Panetone
+e Pão sírio; Ciabatta; Pão italiano; Brioche; Pão de hambúrguer; Pão de cachorro-quente; Focaccia; Pão de centeio; Pão de milho; Pão de mel; Pão de alho; Farinha de rosca; Pão bengala; Pão careca; Suspiro; Sequilho; Palmier; Folhado; Joelho; Pão recheado; Pão de ló; Bem-casado; Olho de sogra; Queijadinha; Cocada; Bolo de rolo; Rocambole; Tortinha de limão; Torta holandesa; Petit four; Croque monsieur; Bauru; Canapé; Quiche; Patê; Salame; Peito de peru; Azeitona; Catupiry; Achocolatado; Toddynho; Vitamina; Omelete; Pizza; Sopa; Marmita; Frango assado; Jornal; Revista; Recarga de celular; Isqueiro; Pilha; Fermento; Chocolate; Paçoca; Salgadinho; Cereal; Vela|Vela de aniversário
cm_boteco
+r Torresmo; Calabresa acebolada; Batata frita; Mandioca frita|Aipim frito|Macaxeira frita; Bolinho de bacalhau; Amendoim; Ovo de codorna; Ovo cozido|Ovo colorido; Azeitona; Queijo coalho; Frango a passarinho; Moela; Caldinho de feijão; Caldinho de sururu; Pastel; Coxinha; Bolinho de carne; Linguiça; Dadinho de tapioca; Salame; Provolone à milanesa; Isca de peixe; Camarão; Filé aperitivo; Carne seca com mandioca; Escondidinho; Jiló; Fígado acebolado; Kibe|Quibe; Croquete; Casquinha de siri; Mortadela; Picles; Rabo de galo; Polenta frita; Anel de cebola|Onion rings; Lambari frito; Manjubinha; Sardinha frita; Caldo de mocotó; Rollmops
+e Bolovo; Buraco quente; Sacanagem; Língua; Chouriço; Coração de galinha; Costelinha; Pururuca; Pescoço de peru; Bolinho de arroz; Bolinho de feijoada; Bolinho de mandioca; Bolinho de aipim com carne seca; Croquete de costela; Batata bolinha; Batata rústica; Tremoço; Carne louca; Pão com linguiça; Choripán; Espetinho|Churrasquinho; Medalhão; Kafta; Tábua de frios; Gorgonzola; Parmesão; Queijo minas; Pão de alho; Sanduíche de pernil|Pernil; Sanduíche de mortadela; Mexilhão; Ostra; Lula à dorê; Polvo; Caranguejo; Patola; Acarajé; Carpaccio; Bruschetta; Chips de mandioca; Jacaré; Rã; Testículo de boi|Bago; Tripa|Tripa frita; Dobradinha; Rabada; Joelho de porco; Salsichão|Salsicha; Pimenta biquinho; Conserva; Vinagrete; Nachos; Guacamole; Guioza; Rolinho primavera; Pipoca; Castanha de caju
mx_molho
+r Barbecue; Molho rosé|Rosé; Molho tártaro; Vinagrete; Chimichurri; Tahine; Pesto; Molho branco|Bechamel; Quatro queijos; Bolonhesa; Molho madeira; Molho de alho; Maionese temperada|Maionese verde; Shoyu; Molho inglês; Agridoce; Teriyaki; Molho de tomate|Sugo; Mostarda e mel; Tarê; Molho de pimenta; Tabasco; Wasabi; Azeite; Vinagre; Balsâmico; Cheddar; Molho de soja; Alho e óleo; Molho Caesar; Ranch; Billy Jack
+e Holandês; Béarnaise; Velouté; Espagnole; Demi-glace; Gravy; Molho de ostra; Hoisin; Ponzu; Sriracha; Gochujang; Harissa; Chutney; Curry; Tzatziki; Hommus|Homus; Baba ganoush; Guacamole; Salsa; Pico de gallo; Mole; Romesco; Aioli; Rouille; Raita; Coalhada seca; Carbonara; Alfredo; Putanesca; Arrabbiata; Amatriciana; Matriciana; Ragu; Funghi; Molho pardo; Tucupi; Dendê; Leite de coco; Mil ilhas; Italiano; Sweet chili; Worcestershire; Nuoc mam|Molho de peixe; Satay; Garum; Molho de cranberry; Molho de maracujá; Molho de laranja; Molho de mostarda; Molho roti; Molho poivre; Molho de hortelã; Molho de iogurte; Horseradish|Raiz-forte; Relish; Picles; Alcaparra; Missô; Mirin; Saquê; Vinagre de maçã; Nata; Creme de leite; Manteiga de garrafa; Molho lambão; Molho à campanha
mx_lanche
+r X-salada; X-burguer; X-bacon; X-tudo; X-egg; Bauru; Misto-quente; Misto frio; Beirute; Cachorro-quente|Hot dog; Americano; Hambúrguer; Cheeseburger; Pão com ovo; Pão com mortadela; Sanduíche natural; Sanduíche de atum; Sanduíche de frango; Sanduíche de pernil; Wrap; Club sandwich|Clube; Shawarma; Kebab; Churrasco grego; Big Mac; Whopper; Croissant; Tapioca; Choripán; Pão na chapa; Queijo quente; X-calabresa; X-frango; X-coração
+e Croque monsieur; Croque madame; Panini; Bagel; Reuben; Pastrami; Po'boy; Philly cheesesteak; Sloppy joe; BLT; Banh mi; Bocadillo; Francesinha; Bifana; Prego; Chivito; Lomito; Torta mexicana; Arepa; Burrito; Taco; Gyro|Gyros; Falafel; Falafel no pão; Katsu sando; Smash burger; Buraco quente; Sanduíche de metro; Submarino|Baratíssimo; Rosbife; Peito de peru; Caprese; Bruschetta; Lobster roll; Grilled cheese; Pulled pork; Tramezzino; Smørrebrød; Pão com linguiça; Pão com bolinho; Pão de queijo recheado; Quarteirão; McChicken; Cheddar McMelt; Baguete; Pão pita|Pita; Dogão; X-picanha; X-tudão; Bao|Gua bao; Sanduíche de sorvete; Vegetariano; Muffuletta; Cubano; Medialuna; Pão com carne louca
mx_frango
+r Frango assado; Frango à parmegiana; Frango frito; Frango a passarinho; Strogonoff de frango|Estrogonofe de frango; Fricassê; Galinhada; Frango xadrez; Coxinha; Frango com quiabo; Galinha ao molho pardo|Galinha à cabidela; Canja; Salpicão; Frango grelhado; Frango à milanesa; Empadão de frango; Torta de frango; Nuggets; Escondidinho de frango; Lasanha de frango; Frango com catupiry; Panqueca de frango; Risoto de frango; Xinxim de galinha; Frango ao curry; Frango caipira|Galinha caipira; Yakisoba de frango; Frango teriyaki; Espetinho de frango; Asinha de frango|Asa de frango; Sobrecoxa assada; Frango com batata; Arroz de forno; Arroz com frango; Frango à Kiev; Frango na cerveja; Frango com creme de milho; Frango desfiado; Crepe de frango; Wrap de frango; Buffalo wings
+e Coq au vin; Tikka masala; Butter chicken; Tandoori; Karaage; Yakitori; Katsu; Frango kung pao; Frango agridoce; Frango com laranja; General Tso; Frango com amêndoas; Paella; Fajita; Quesadilla de frango; Enchilada; Pollo a la brasa; Ají de gallina; Mole poblano; Piri-piri; Frango na púcara; Cordon bleu; Galantine; Ballotine; Cacciatore|Caçadora; Marsala; Frango com ora-pro-nóbis; Frango com pequi; Frango no tucupi; Vatapá de frango; Bobó de frango; Moqueca de frango; Frango xadrez; Medalhão de frango; Rocambole de frango; Almôndega de frango; Hambúrguer de frango; Quibe de frango; Empada de frango; Pastel de frango; Esfirra de frango; Pizza de frango; Pamonha de frango; Cuscuz de frango; Maria Isabel; Frango à passarinha; Frango de padaria; Televisão de cachorro; Biryani; Satay; Jerk chicken; Samgyetang; Chicken pot pie; Frango ao molho de mostarda; Frango cremoso; Frango com polenta; Polenta com frango; Frango com milho; Frango à grega
co_brinquedos
+r Lego; Pião; Bola; Boneca; Carrinho; Peteca; Pipa; Ioiô; Bambolê; Quebra-cabeça; Massinha; Urso de pelúcia|Pelúcia; Patinete; Skate; Triciclo; Pega-varetas; Dominó; Peão; Cubo mágico; Slime|Geleca; Pop it; Hand spinner|Fidget spinner; Autorama; Bolinha de gude; Pula-pula; Boneco; Barbie; Hot Wheels; Max Steel; Playmobil; Polly|Polly Pocket; Nerf; Beyblade; Bebê reborn|Reborn; Funko|Funko Pop; Banco Imobiliário; Estilingue|Bodoque
+e Bate-bate; Cai Não Cai; Pula Pirata; Aquaplay; Pogobol; Genius; Tamagotchi|Bichinho virtual; Furby; Ferrorama; Boca Rica; Cara a Cara; Resta Um; Falcon; Comandos em Ação; Susi; Moranguinho; Fofão; Mola maluca; Casinha; Casa de boneca; Cozinha de brinquedo; Carrinho de rolimã; Carrinho de controle remoto; Drone; Trenzinho; Telefone sem fio de brinquedo; Bilboquê; Cinco marias; Catavento; Corrupio; Matraca; Apito; Língua de sogra; Bolha de sabão; Arminha de água|Pistola de água; Espada de brinquedo; Cavalinho de pau; Cavalo de balanço; Chocalho; Mordedor; Móbile; Tapete de atividades; Areia mágica|Areia cinética; Bichinho de corda; Marionete; Fantoche; Transformers; Bakugan; Monster High; LOL Surprise; Baby Alive; Bebê conforto de boneca; Ábaco; Blocos de montar; Pinos mágicos; Quadriciclo; Bicicleta sem pedal|Balance bike; Piscina de bolinhas; Cabana|Cabaninha; Walkie-talkie; Kit médico; Kit de mágica; Laboratório de química|Kit de química; Labubu; Squishy; Telescópio; Caleidoscópio; Cama elástica
co_brincadeiras
+r Pega-pega; Esconde-esconde; Amarelinha; Pular corda; Queimada; Cabra-cega; Passa anel; Telefone sem fio; Batata quente; Estátua; Dança das cadeiras; Morto-vivo|Vivo ou morto; Pique-bandeira|Rouba bandeira; Polícia e ladrão; Corre cotia|Lenço atrás; Adoleta; Ciranda|Roda; Stop|Adedonha; Mímica; Forca; Casinha; Bolinha de gude; Soltar pipa; Pular elástico|Elástico; Cabo de guerra; Mãe da rua; Pique-esconde; Pique-pega; Pique-alto; Pedra, papel e tesoura|Jokenpô; Bobinho; Taco|Bets; Corrida de saco; Bambolê; Escolinha; Mamãe posso ir; O mestre mandou; Verdade ou desafio; Rouba-monte; Par ou ímpar; Cama de gato
+e Pique-cola|Pega-pega congelado; Pique-gelo; Pega-pega corrente|Pique-corrente; Coelhinho sai da toca; Gato e rato; Boca de forno; Garrafão; Pula sela|Pular carniça; Escravos de Jó; Cinco marias; Barra-manteiga; Alerta; Caça ao tesouro; Gato mia; Detetive; Estourar bexiga|Estourar balão; Corrida do ovo na colher|Ovo na colher; Corrida de três pernas; Rabo do burro; Quebra-pote; Bola de sabão; Boliche; Futebol de botão; Salada mista; Beijo, abraço, aperto de mão; Batatinha frita 1, 2, 3; Seu lobo; Seu rei mandou dizer; Berlinda; Resta um; Cobrinha; Terra-mar; Vaca amarela; Jogo do sério; Qual é a música; Carrinho de mão; Guerra de travesseiro; Guerra de bexiga; Guerra de água; Subir em árvore; Balanço; Carrinho de rolimã; Bafo|Bater figurinha; Pião; Ioiô; Peteca; Perna de pau; Pé de lata; Sombra; Dança da laranja; Dança do limão; Passar por baixo da corda; Karaokê; Médico; Super-herói; Desfile; Cabaninha; Contar histórias
co_barulho
+r Buzina; Trovão; Sirene; Alarme; Liquidificador; Aspirador; Secador; Furadeira; Britadeira; Moto; Avião; Helicóptero; Foguete|Rojão|Fogos; Bateria; Apito; Cachorro; Bebê; Criança; Despertador; Campainha; Sino; Trem; Trânsito; Máquina de lavar; Ventilador; Impressora; Martelo; Obra; Vuvuzela; Tambor; Televisão; Rádio; Caixa de som; Celular; Vizinho; Galo; Papagaio; Cigarra; Grilo; Mosquito|Pernilongo; Porta batendo|Porta; Motosserra; Cortador de grama; Batedeira; Micro-ondas
+e Tiro; Bomba; Explosão; Estalinho|Biribinha; Bombinha; Pipoca; Chuva; Mar|Onda; Vento; Cachoeira; Salto alto; Chinelo; Balão estourando|Bexiga; Panela; Panela de pressão; Prato quebrando; Vidro quebrando; Descarga; Torneira pingando; Ronco; Espirro; Tosse; Arroto; Pum|Peido; Palmas; Grito; Gargalhada; Choro; Teclado; Máquina de escrever; Portão; Dobradiça; Elevador; Ar-condicionado; Geladeira; Escapamento; Freio; Caminhão; Caminhão de lixo; Carro de som; Paredão; Ambulância; Bombeiro; Trator; Serra; Esmeril; Compressor; Chocalho; Pandeiro; Guitarra; Violino; Trompete; Megafone; Microfone; Interfone; Fliperama; Estádio; Torcida; Show; Escola; Recreio; Maracá; Sapo; Coruja; Leão; Vaca; Abelha; Salgadinho; Papel amassando; Plástico bolha; Trinco; Chave; Moeda; Relógio; Despertador; Matraca; Reco-reco; Estômago; Barriga; Dentista|Motorzinho do dentista
co_redondo
+r Bola; Planeta; Lua; Sol; Pizza; Moeda; Roda; Pneu; Prato; Laranja; Relógio; Anel; Botão; Olho; Biscoito|Bolacha; Disco; CD; Melancia; Uva; Bolinha de gude; Volante; Bambolê; Balão|Bexiga; Tampa; Queijo; Hambúrguer; Donut|Rosquinha; Brigadeiro; Ervilha; Panela; Tambor; Pandeiro; Bola de sorvete; Pérola; Ovo; Cebola; Tomate; Limão; Terra; Umbigo; Aliança; Lente; Ralo
+e Bueiro; Ficha; Medalha; Alvo; Átomo; Célula; Globo; Rotatória; Oca; Iglu; Chapéu; Pião; Ioiô; Frisbee; Disco voador; Bolha de sabão; Bala; Chiclete; M&M's; Comprimido; Pingo; Jabuticaba; Acerola; Coco; Melão; Abóbora; Repolho; Batata; Almôndega; Bolinho de queijo; Coxinha; Bolo; Panqueca; Tapioca; Pão de queijo; Esfirra; Tortilla; Calabresa; Mozarela de búfala|Muçarela de búfala; Ovo de codorna; Azeitona; Grão-de-bico; Feijão; Semente; Lentilha; Pimenta-do-reino; Beterraba; Rabanete; Pokébola; Esfera do dragão; Bola de cristal; Bola de neve; Bola de boliche; Bola de basquete; Bola de tênis; Bola de golfe; Bola de sinuca; Bola de Natal; Lustre; Lâmpada; Semáforo; Placa de pare; Roda-gigante; Carrossel; Ventilador; Engrenagem; Rolamento; Porca; Arruela; Torneira; Buraco; Poço; Pia; Mesa; Tapete; Almofada; Pufe; Espelho; Escudo; Bandeja; Frigideira; Forma de pizza; Peneira; Copo; Boca; Pupila; Íris; Espinha; Verruga; Letra O; Zero; Ponto; Bolinha de pingue-pongue; Cabeça; Ninho; Joaninha; Baiacu; Tatu-bola; Tatuzinho; Água-viva; Saturno; Marte; Júpiter; Netuno; Vitória-régia; Girassol; Arena; Coliseu; Estádio; Maracanã
co_bolso
+r Celular; Chave; Moeda; Dinheiro; Carteira; Bala; Chiclete; Lenço; Caneta; Isqueiro; Cartão; Documento|RG|Identidade; Papel; Fone de ouvido; Batom; Pente; Cigarro; Ingresso; Bilhete; Nota fiscal; Pen drive; Canivete; Óculos; Anel; Brinco; Pilha; Clipe; Fósforo; Bolinha de gude; Relógio; Remédio; Mão; Lápis; Borracha; Bloquinho; Botão; Álcool em gel; Máscara; Lanterna; Preservativo|Camisinha
+e Dado; Baralho; Palito; Palito de dente; Fio dental; Cortador de unha; Lixa de unha; Pinça; Terço; Santinho; Amuleto; Trevo; Figa; Moedinha; Cofrinho; Porta-moedas; Fotografia|Foto; Carregador; Cabo; Chip; Cartão de memória; Bala de menta; Halls; Pastilha; Paçoca; Bombom; Pirulito; Chocolate; Biscoito; Amendoim; Semente; Pedra; Concha; Tampinha; Figurinha; Carrinho; Boneco; Ioiô; Pião; Apito; Gaita; Palheta; Canudo; Colírio; Band-aid; Absorvente; Protetor labial; Hidratante; Perfume; Rímel; Espelho; Elástico; Grampo; Xuxinha; Presilha; Luva; Gorro; Boné; Meia; Crachá; Passagem; Bilhete único; Título de eleitor; CNH|Carteira de motorista; CPF; Cheque; Cupom; Lista de compras; Post-it; Caderneta; Bússola; Trena; Chave de fenda; Parafuso; Prego; Porca; Alfinete; Agulha; Linha; Estilete; Tesourinha; Bombinha de asma|Bombinha; Dentadura; Lente de contato; Aliança; Pulseira; Colar; Vale-transporte; Vale-refeição; Ficha; Caneta marca-texto; AirPods; MP3|iPod; Game Boy; Tamagotchi; Hamster; Passarinho; Grilo; Areia; Farelo; Algodão
co_verde
+r Grama; Folha; Árvore; Alface; Sapo; Limão; Melancia; Abacate; Kiwi; Couve; Brócolis; Pepino; Pimentão; Ervilha; Quiabo; Chuchu; Papagaio; Jacaré; Hulk; Shrek; Semáforo; Esmeralda; Mato; Floresta; Uva; Maçã verde; Lagarto|Lagartixa; Cobra; Gafanhoto; Palmeiras; Bandeira do Brasil; Dólar; Cacto; Trevo; Azeitona; Pistache; Hortelã; Lanterna Verde; Grinch; Duende; Marciano|Alienígena|ET; Yoshi; Luigi; Tartaruga; Tartarugas Ninja; Garrafa; Lousa|Quadro; Caneta; Espinafre; Rúcula; Coco; Heineken; WhatsApp; Spotify; Starbucks
+e Agrião; Salsinha; Cebolinha; Coentro; Manjericão; Louro; Alecrim; Acelga; Repolho; Jiló; Vagem; Abobrinha; Aspargos; Alcachofra; Salsão|Aipo; Chicória; Escarola; Almeirão; Ora-pro-nóbis; Mostarda; Wasabi; Pesto; Guacamole; Matcha|Chá verde; Clorofila; Algas; Lodo; Musgo; Samambaia; Bambu; Grama sintética; Campo de futebol; Mesa de sinuca; Exército|Farda; Chapecoense; Goiás; Guarani; América Mineiro; Juventude; Coritiba; Sporting; Bandeira da Itália; Bandeira do México; Bandeira de Portugal; Louva-a-deus; Louva-deus; Camaleão; Iguana; Perereca; Rã; Periquito; Maritaca; Beija-flor; Besouro; Esperança; Lagarta; Pavão; Quetzal; Crocodilo; Caiman; Loki; Coringa; Duende Verde; Mike Wazowski; Buzz Lightyear; Caco|Kermit; Piccolo; Cell; Shenlong; Zelda|Link; Creeper; Peter Pan; Sininho; Fiona; Princesa Tiana; Bulbassauro; Jade; Turmalina; Malaquita; Limo; Catarro; Vômito; Mofo; Placa; Marca-texto; Giz; Lixeira de vidro; Extrato bancário; Nota de cem|Cem reais; Halls; Menta; Gelatina de limão; Mar; Lagoa; Neon; Aurora boreal; Urano; Farmácia; Saída de emergência; Hera; Vitória-régia; Suculenta; Mate|Chimarrão; Absinto; Sprite; 7Up; Perrier; Soda; Uniforme; Kryptonita|Criptonita; Matrix; Android; Lacoste; Unimed; Petrobras
co_amarelo
+r Sol; Banana; Milho; Gema; Ouro; Girassol; Abacaxi; Limão-siciliano; Pintinho; Canário; Queijo; Mostarda; Bob Esponja; Pikachu; Simpsons|Homer Simpson; Manga; Maracujá; Semáforo; Táxi; Ônibus escolar; Camisa do Brasil; Girafa; Leão; Abelha; Marca-texto; Correios; McDonald's; Minions; Mel; Manteiga; Pimentão; Batata frita; Quindim; Carambola; Ipê; Lua; Estrela; Areia; Lápis; Trator; Melão; Caju; Omelete; Polenta; Pudim; Curry|Açafrão; Emoji; Post-it; Xixi; Piu-Piu
+e Casca de banana; Cartão amarelo; Capacete; Colete; Pato de borracha|Patinho; Bile; Pus; Cerveja; Chope; Azeite; Óleo; Dendê; Caldo de cana; Suco de laranja; Suco de maracujá; Vitamina; Cuscuz; Fubá; Farofa; Pamonha; Curau; Canjica; Macarrão; Pão de queijo; Cheddar; Parmesão; Mandioquinha; Batata; Abóbora; Pequi; Cajá; Seriguela; Physalis; Nêspera|Ameixa-amarela; Pera; Ameixa; Pêssego; Mamão; Gengibre; Margarida; Narciso; Tulipa; Orquídea; Dente-de-leão; Crisântemo; Mimosa; Acácia; Onça; Tigre; Leopardo; Camelo; Vespa; Marimbondo; Borboleta; Peixe-palhaço; Bem-te-vi; Tucano; Ararajuba; Cobra; Píton; Camaro amarelo|Bumblebee; Fusca; Trem; Bondinho; Escavadeira; Placa de trânsito; Faixa da rua|Faixa; Hidrante; Extensão; Fita isolante; Fita métrica; Páginas amarelas; Envelope; Luva de borracha; Detergente; Esponja; Bola de tênis; Medalha de ouro; Troféu; Coroa; Topázio; Citrino; Enxofre; Vênus; Saturno; Deserto; Fogo; Lâmpada; Vela; Luz; Outono; Folha seca; Dente; Unha; Fígado; Icterícia; Febre amarela; Kill Bill; Pac-Man; Ursinho Pooh|Pooh; Pluto; Bela; Wolverine; Sinestro; Super Saiyajin; Snapchat; Lego; Borussia Dortmund; Lakers; Bandeira da Colômbia; Bandeira da Suécia; Bandeira do Brasil; Submarino amarelo|Yellow Submarine; Tijolo amarelo; Gelatina de abacaxi
co_vermelho
+r Sangue; Morango; Maçã; Tomate; Cereja; Coração; Rosa; Fogo; Pimenta; Melancia; Batom; Caminhão de bombeiro; Ferrari; Papai Noel; Semáforo; Placa de pare; Joaninha; Ketchup; Vinho; Carne; Pimentão; Homem-Aranha; Extintor; Beterraba; Rubi; Diabo; Coca-Cola; Marte; Netflix; YouTube; Framboesa; Acerola; Pitanga; Romã; Língua; Boca; Lava; Tapete vermelho; Cartão vermelho; Capa; Camarão; Caranguejo; Lagosta; Flash; Internacional; Chapeuzinho Vermelho; Mario; Elmo; Molho de tomate; Goiaba; Bandeira da China; Bandeira do Japão; Nariz de palhaço|Nariz do palhaço
+e Hidrante; Tijolo; Telha; Barro; Ferrugem; Arara; Guará; Raposa; Panda-vermelho; Cardeal; Flamingo; Coral; Cobra-coral; Estrela-do-mar; Salmão; Atum; Salame; Calabresa; Linguiça; Salsicha; Presunto; Bacon; Colorau|Urucum; Páprica; Groselha; Gelatina; Morango do amor|Maçã do amor; Bala; M&M's; Halls de cereja; Halls; Caneta vermelha; Lápis de cor; Esmalte; Unha; Vestido; Biquíni; Sapatinho; Salto; Gravata-borboleta; Laço; Fita; Tulipa; Papoula; Hibisco; Antúrio; Bico-de-papagaio|Poinsétia; Cravo; Pôr do sol; Mercúrio cromo|Merthiolate; Olho irritado; Espinha; Cicatriz; Catapora; Sarampo; Vergonha; Raiva; Queimadura; Batimento; Hemácia; Cruz Vermelha; Ambulância; Sirene; Botão de emergência; Alarme; Telefone vermelho; Cabine telefônica; Ônibus de Londres; Torre de Tóquio; Golden Gate; Praça Vermelha; Kremlin; Bandeira da Suíça; Bandeira da Turquia; Bandeira do Canadá; Bandeira da URSS; União Soviética; Comunismo; PT; Liverpool; Manchester United; Arsenal; Milan; Bayern; Benfica; São Paulo; Náutico; América-RJ|America; Bangu; Santander; Bradesco; McDonald's; KFC; Pizza Hut; Lego; Nintendo; Marvel; Pinterest; Santa Casa; Deadpool; Homem de Ferro; Mulher-Maravilha; Hellboy; Feiticeira Escarlate; Ariel; Lightning McQueen|Relâmpago McQueen; Pokébola; Knuckles; Ariel; Clifford; Angry Birds; Curupira; Saci|Gorro do Saci; Boi Garantido|Garantido
mx_azul
+r Céu; Mar; Smurf|Smurfs; Baleia; Caneta; Calça jeans|Jeans; Mirtilo|Blueberry; Safira; Avatar; Facebook; Twitter; Arara-azul; Piscina; Oceano; Dory; Sonic; Doraemon; Grêmio; Cruzeiro; Netuno; Terra; Olho; Stitch; Uniforme; Gelo; Rio; Lagoa; Borboleta; Bandeira do Brasil; Bandeira da Argentina; Lápis de cor; Água; Cookie Monster|Come-Come; Bluey; Marge Simpson|Cabelo da Marge; Mega Man; Capitão América; Superman; Galinha Pintadinha; Pavão; Hortênsia; Raio; Nota de dois reais|Dois reais; Nota de cem reais; Telefone; Caixa Econômica|Caixa; Azul Linhas Aéreas; Pepsi; Nivea; Samsung; Chelsea; Viagra
+e Lápis-lazúli; Turquesa; Água-marinha; Tanzanita; Topázio azul; Turmalina Paraíba; Urano; Azulejo; Azulão; Gaio; Beija-flor; Peixe-cirurgião; Peixe-betta; Sapo-boi-azul|Sapo venenoso; Polvo-de-anéis-azuis; Tubarão-azul; Caravela-portuguesa; Lagosta-azul; Centáurea; Miosótis; Lótus azul; Rosa azul; Jacarandá; Curaçau blue|Curaçau; Lagoa Azul; Gatorade; Powerade; Halls; Bala; Algodão-doce; Picolé; M&M's; Queijo azul|Gorgonzola; Chama do fogão|Chama; Gás; Veia; Hematoma; Placa de trânsito; Placa de deficiente; Lixeira de papel; Tinta; Esmalte; Sombra; Farda; Polícia; Sirene; Luva; Máscara; Desinfetante; Pato|Pato Purific; Detergente; Tênis; Blazer; Terno; Vestido da Cinderela|Cinderela; Elsa; Jasmine; Alice; Gênio|Gênio da lâmpada; Mística; Noturno; Dr. Manhattan; Fera; Megamente; Sully; Squirtle; Totodile; Blastoise; Lucario; Vegeta; Yondu; Nebulosa|Nebula; Neytiri; Bidu; Portela; Boi Caprichoso|Caprichoso; Itália; Napoli; Inter de Milão; Porto; Manchester City; Boca Juniors; Avaí; São Caetano; Cruzeiro; Paysandu; Bandeira da Grécia; Bandeira da França; Bandeira dos Estados Unidos; Bandeira da União Europeia; ONU; Unicef; UNESCO; LinkedIn; Skype; Telegram; Safari; Word; Bluetooth; Tela azul|Tela azul da morte; Visa; PayPal; Mercado Pago; Ford; Volkswagen; BMW; Intel; HP; Dell; IBM; NASA; Disney; PlayStation; Oreo; Tiffany; Gillette; Oral-B; Pampers; Omo; Azul Royal|Azul-royal; Anil; Santorini; Chefchaouen; Jodhpur
co_quarto
+r Cortina; Tapete; Ventilador; Abajur; Espelho; Televisão; Computador; Notebook; Videogame; Livro; Roupa; Cabide; Quadro; Janela; Porta; Lâmpada; Tomada; Criado-mudo; Colchão; Lençol; Cobertor; Fronha; Almofada; Manta; Pijama; Celular; Carregador; Controle remoto; Gaveta; Pôster; Relógio; Despertador; Bolsa; Boné; Cinto; Cesto de roupa|Cesto; Cachorro; Gato
+e Aquário; Mosquiteiro; Repelente elétrico; Umidificador; Aquecedor; Caixa de joias|Porta-joias; Bicicleta ergométrica; Varal; Skate; Bola; Troféu; Medalha; Crucifixo|Cruz; Bíblia; Terço; Santo; Incenso; Vela; Difusor; Hidratante; Remédio; Copo d'água|Copo de água; Garrafa; Lixo; Mala; Cadeira gamer; Alexa; Globo terrestre; Luz noturna; Trocador; Móbile; Babá eletrônica; Penico; Cama box; Cabeceira; Protetor de colchão; Saia de cama; Closet; Baú; Banquinho; Divã; Barata; Mosquito; Poeira; Bagunça; Meia; Cueca; Calcinha; Sutiã; Pente; Escova; Secador; Chapinha; Desodorante; Esmalte; Diário; Caneta; Estojo; Papel; Extensão; Roteador; Frigobar; Rack; Painel; Estante; Funko; Telescópio
co_geladeira
+r Ovo; Leite; Água; Queijo; Presunto; Manteiga; Margarina; Requeijão; Iogurte; Suco; Refrigerante; Cerveja; Carne; Frango; Peixe; Fruta; Verdura; Legume; Alface; Tomate; Cenoura; Limão; Ketchup; Maionese; Mostarda; Feijão; Arroz; Marmita|Sobra; Bolo; Pudim; Gelatina; Chocolate; Geleia; Salsicha; Linguiça; Bacon; Mortadela; Azeitona; Picles; Creme de leite; Leite condensado; Molho de tomate; Gelo; Sorvete; Pizza; Vinho; Maçã; Uva; Pepino; Batata; Cebola; Alho
+e Insulina; Vacina; Colírio; Remédio; Leite materno; Esmalte; Filme fotográfico; Pilha; Água de coco; Chá; Café; Achocolatado; Energético; Isotônico; Kombucha; Espumante|Champanhe; Vodca; Polpa de fruta; Danoninho; Yakult; Ricota; Cream cheese; Catupiry; Parmesão; Muçarela; Gorgonzola; Queijo minas; Queijo coalho; Salame; Peito de peru; Patê; Hommus; Shoyu; Barbecue; Pimenta; Tahine; Pesto; Palmito; Milho; Ervilha; Alcaparra; Conserva; Sopa; Macarrão; Lasanha; Strogonoff; Farofa; Purê; Torta; Mousse; Brigadeiro; Doce de leite; Goiabada; Pavê; Salada de frutas; Morango; Melancia; Mamão; Abacaxi; Manga; Kiwi; Pera; Couve; Brócolis; Couve-flor; Repolho; Rúcula; Espinafre; Cheiro-verde; Salsinha; Coentro; Manjericão; Gengibre; Pimentão; Berinjela; Abobrinha; Beterraba; Mandioca; Tofu; Cogumelo; Fermento; Massa de pastel; Massa fresca; Pão; Tortilha; Sushi; Camarão; Hambúrguer; Nuggets; Carne moída; Bife; Ração; Flores; Fita de bicarbonato|Bicarbonato
co_praia
+r Protetor solar; Toalha; Canga; Guarda-sol; Cadeira; Chinelo; Óculos de sol; Boné; Chapéu; Biquíni; Sunga; Maiô; Água; Cooler|Caixa térmica|Isopor; Bola; Raquete|Frescobol; Prancha; Boia; Balde; Pá|Pazinha; Celular; Caixa de som; Livro; Dinheiro; Cerveja; Refrigerante; Suco; Fruta; Sanduíche; Biscoito; Bronzeador; Snorkel; Pé de pato|Nadadeira; Barraca; Tenda; Saída de praia; Shorts|Bermuda; Camiseta; Peteca; Baralho; Bolsa; Saco de lixo; Gelo; Criança; Cachorro; Esteira
+e Farofa; Frango assado; Marmita; Salgadinho; Amendoim; Picolé; Açaí; Milho; Queijo coalho; Churrasqueira; Carvão; Violão; Pandeiro; Cavaquinho; Câmera; GoPro; Drone; Carregador portátil; Capinha à prova d'água; Fone de ouvido; Kindle; Revista; Palavras cruzadas; Dominó; Rede de vôlei; Bola de vôlei; Bola de futebol; Trave; Stand up paddle|SUP; Caiaque; Bodyboard; Skimboard; Kitesurf; Pipa; Vara de pescar; Rede; Puçá; Máscara de mergulho; Óculos de natação; Colete salva-vidas; Macaquinho de borracha|Roupa de neoprene; Camisa UV; Repelente; Hidratante; Pós-sol; Protetor labial; Lenço umedecido; Papel higiênico; Fralda; Fralda de praia; Remédio; Band-aid; Chave; Documento; Cartão; Necessaire; Muda de roupa; Calcinha; Cueca; Pente; Creme de cabelo; Elástico de cabelo; Faixa; Pareô; Viseira; Garrafa térmica; Copo Stanley|Copo térmico; Canudo; Abridor; Faca; Caipirinha; Vodca; Gim; Uísque; Água de coco; Isotônico; Carrinho de praia; Cavalete; Rastelinho|Ancinho; Forminha de areia; Barquinho; Piscina inflável; Colchão inflável; Tapete
co_mochila
+r Caderno; Lápis; Caneta; Borracha; Estojo; Livro; Apontador; Régua; Lancheira; Garrafa de água|Garrafinha; Agenda; Cola; Tesoura; Uniforme; Casaco|Agasalho; Celular; Dinheiro; Lanche; Calculadora; Fichário; Pasta; Lápis de cor; Giz de cera; Canetinha; Guarda-chuva; Chave; Carteirinha; Tablet; Notebook; Carregador; Fone de ouvido; Folha; Dicionário; Compasso; Marca-texto; Corretivo
+e Transferidor; Esquadro; Tinta guache; Pincel; Cartolina; Trabalho; Dever de casa|Lição de casa; Bilhete; Boletim; Prova; Atestado; Flauta; Chuteira; Tênis; Roupa de educação física; Meia; Toalha; Escova de dentes; Pasta de dente; Absorvente; Desodorante; Perfume; Batom; Espelho; Pente; Elástico; Máscara; Álcool em gel; Lenço de papel; Remédio; Bala; Chiclete; Salgadinho; Fruta; Maçã; Banana; Suco; Achocolatado; Biscoito; Bolinho; Baralho; Figurinha|Álbum; Cubo mágico; Bola; Brinquedo; Slime; Pop it; Chaveiro; Atlas; Gibi; Mangá; Bíblia; Post-it; Clipe; Grampeador; Durex|Fita adesiva; Lapiseira; Grafite; Papel almaço; Papel sulfite; Pen drive; Mouse; Bilhete de ônibus|Passe escolar; Carteira; RG; Óculos; Boné; Capa de chuva; Jaleco; Maquete; Tarefa; Livro didático; Livro da biblioteca; Apostila; Farelo; Papel amassado; Lixo
co_bolsa
+r Celular; Carteira; Batom; Chave; Dinheiro; Documento; Espelho; Perfume; Pente; Escova; Caneta; Lenço de papel; Absorvente; Remédio; Óculos de sol; Óculos; Fone de ouvido; Carregador; Maquiagem; Necessaire; Guarda-chuva; Bala; Chiclete; Hidratante; Álcool em gel; Agenda; Cartão; Protetor solar; Desodorante; Garrafa de água; Elástico de cabelo|Xuxinha; Base; Rímel; Pó compacto; Livro; Casaco; Biscoito; Protetor labial; Lixa de unha
+e Carregador portátil|Power bank; Cabo; Pen drive; Nota fiscal; Cupom; Recibo; Lista de compras; Ecobag|Sacola; Moeda; Cheque; Talão; Crachá; Passaporte; CNH; Cartão de visita; Bilhete; Foto; Terço; Santinho; Bíblia; Amuleto; Band-aid; Colírio; Lente de contato; Bombinha; Dipirona; Anticoncepcional; Preservativo; Grampo; Presilha; Piranha; Meia-calça; Calcinha; Sapatilha; Lenço; Echarpe; Luva; Leque; Máscara; Lenço umedecido; Fralda; Chupeta; Mamadeira; Brinquedo; Fio dental; Escova de dentes; Pasta de dente; Enxaguante; Pinça; Cortador de unha; Esmalte; Acetona; Alicate; Tesourinha; Agulha e linha|Kit costura; Alfinete; Clipe; Post-it; Bloco de notas; Lápis; Calculadora; Spray de pimenta; Canivete; Lanterna; Pilha; Isqueiro; Cigarro; Vape; Fruta; Marmita; Barrinha de cereal|Barra de cereal; Chocolate; Amendoim; Salgadinho; Sachê de ketchup; Guardanapo; Canudo; Blush; Sombra; Delineador; Corretivo; Lápis de olho; Gloss; Pincel; Brinco; Colar; Pulseira; Anel; Relógio; Tablet; Kindle; Câmera; Chip; Controle do portão; Farelo; Tijolo
mx_bebe
+r Fralda; Mamadeira; Chupeta; Berço; Carrinho; Body; Macacão; Babador; Chocalho; Mordedor; Manta; Cueiro; Banheira; Pomada; Talco; Lenço umedecido; Leite; Papinha; Sapatinho; Touca; Luva; Meia; Móbile; Cadeirinha; Bebê conforto; Andador; Cercadinho; Naninha; Brinquedo; Moisés; Cadeirão; Babá eletrônica; Shampoo; Sabonete; Termômetro; Trocador; Colo; Mãe; Umbigo; Dente de leite; Bichinho de pelúcia
+e Mijão; Culote; Pagão; Macaquinho; Saída de maternidade; Sling|Canguru; Almofada de amamentação; Bolsa térmica; Bolsa de maternidade; Esterilizador; Aspirador nasal; Conta-gotas; Vitamina D; Remédio de cólica|Luftal; Soro fisiológico; Algodão; Cotonete; Álcool 70; Álbum do bebê; Certidão de nascimento; Carteira de vacinação|Caderneta de vacina; Vacina; Pediatra; Babá; Madrinha; Padrinho; Vó; Cavalinho; Pula-pula; Tapete de atividades; Ginásio; Livro de banho; Patinho; Copo de transição; Colher de silicone; Pratinho; Fórmula|Leite em pó; Mucilon; Danoninho; Chá; Banana amassada; Laço|Lacinho; Tiara; Brinquinho|Brinco; Pulseirinha; Fitinha do Bonfim; Fralda de pano; Fralda de boca; Paninho; Protetor de berço; Mosquiteiro; Cobertor; Travesseiro; Rolinho; Ninho; Cômoda; Abajur; Música de ninar|Canção de ninar; Ruído branco; Balanço; Redinha; Escova de cabelo; Pente; Cortador de unha; Colônia; Óleo; Hidratante; Repelente; Protetor solar; Bico de silicone; Prendedor de chupeta; Pinico|Penico; Moleira; Cólica; Soluço; Choro
mx_feira
+r Banana; Laranja; Maçã; Tomate; Alface; Batata; Cebola; Alho; Cenoura; Mamão; Melancia; Abacaxi; Uva; Morango; Limão; Manga; Pastel; Caldo de cana; Ovo; Peixe; Frango; Queijo; Couve; Mandioca; Milho; Pimentão; Pepino; Beterraba; Chuchu; Abobrinha; Berinjela; Repolho; Brócolis; Couve-flor; Coentro; Salsinha; Cheiro-verde; Pimenta; Mel; Flor; Planta; Tapioca; Castanha; Amendoim; Feijão; Farinha; Tempero; Rapadura; Coco; Abacate; Maracujá; Goiaba; Melão; Pera; Kiwi; Ameixa; Pêssego; Caqui; Tangerina|Mexerica
+e Jabuticaba; Pitaya; Lichia; Atemoia; Fruta-do-conde|Pinha; Graviola; Carambola; Jaca; Cajá; Seriguela; Umbu; Caju; Acerola; Pitanga; Figo; Romã; Nectarina; Cereja; Framboesa; Mirtilo; Amora; Tamarindo; Inhame; Cará; Batata-doce; Mandioquinha; Abóbora; Quiabo; Jiló; Maxixe; Vagem; Ervilha; Rabanete; Nabo; Rúcula; Agrião; Espinafre; Acelga; Chicória; Almeirão; Escarola; Alho-poró; Salsão; Aspargos; Alcachofra; Cogumelo; Manjericão; Hortelã; Alecrim; Louro; Orégano; Gengibre; Açafrão|Cúrcuma; Colorau; Cominho; Pimenta-do-reino; Azeitona; Azeite; Vinagre; Polpa de fruta; Doce caseiro; Cocada; Pé de moleque; Paçoca; Goiabada; Bolo; Pão; Broa; Pamonha; Curau; Acarajé; Espetinho; Yakisoba; Churros; Água de coco; Suco; Garapa; Cachaça; Vinho; Carne; Linguiça; Carne seca; Camarão; Caranguejo; Sardinha; Bacalhau; Tilápia; Galinha viva; Pintinho; Codorna; Queijo coalho; Requeijão; Manteiga de garrafa; Leite; Iogurte; Artesanato; Roupa; Calcinha; Meia; Chinelo; Panela; Pano de prato; Vassoura; Brinquedo; Pilha; Capinha de celular; Bijuteria; Semente; Muda; Vaso; Suculenta; Orquídea; Raiz; Ervas; Garrafada; Fumo de corda|Fumo; Rede; Cesto; Sacola; Chá; Cogumelo; Tofu; Soja; Grão-de-bico; Lentilha; Granola; Nozes; Uva-passa; Damasco
mx_da_medo
+r Barata; Aranha; Cobra; Escuro; Altura; Morte; Fantasma; Palhaço; Avião; Injeção|Agulha; Rato; Dentista; Trovão; Tubarão; Assalto; Filme de terror; Cemitério; Sangue; Elevador; Solidão; Falar em público; Prova; Mar; Doença; Guerra; Demônio; Espírito; Sapo; Escorpião; Lagartixa; Cachorro; Hospital; Cirurgia; Monstro; Boneca; Fogo; Tempestade; Raio; Terremoto; Montanha-russa; Lugar fechado; Afogamento; Bicho-papão; Zumbi; Vampiro; Desemprego; Ladrão
+e Annabelle; Boneco Chucky|Chucky; It|Pennywise; Freira; Loira do banheiro; Lobisomem; Bruxa; ET; Fim do mundo; Tsunami; Vulcão; Furacão; Enchente; Tornado; Buraco; Abelha; Marimbondo; Mariposa; Borboleta; Lacraia; Morcego; Coruja; Galinha; Ganso; Jacaré; Onça; Leão; Urso; Dirigir; Túnel; Ponte; Viaduto; Multidão; Germes; Vírus; Câncer; Envelhecer; Ficar careca; Rejeição; Traição; Casamento; Gravidez; Parto; Fracasso; Futuro; Mudança; Boleto; Imposto de Renda; Demissão; Entrevista de emprego; Chefe; Sogra; Mãe brava; Chinelada; Boletim; Matemática; Barulho estranho; Porta rangendo; Rua deserta; Casa abandonada; Floresta à noite; Caverna; Porão; Sótão; Espelho; Sombra; Pesadelo; Paralisia do sono; Bala perdida; Arma; Polícia; Sequestro; Golpe; Perder o celular; Acidente; Batida de carro; Turbulência; Piscina funda; Profundeza do mar; Alma penada; Possessão; Exorcismo; Macumba; Maldição; Sexta-feira 13; Gato preto; Mula sem cabeça; Saci; Cuca; Curupira; Homem do saco; Boitatá; Exame; Anestesia; Broca; Vacina; Vômito; Engasgar; Infarto; AVC; Demência|Alzheimer; Inferno; Julgamento; Ficar sozinho; Ficar pobre; Perder alguém; Inteligência artificial; Robô; Bomba; Bomba atômica; Política; Inflação
mx_irrita
+r Trânsito; Barulho; Mosquito|Pernilongo; Fila; Internet lenta; Mentira; Atraso; Calor; Fome; Vizinho; Despertador; Telemarketing; Propaganda; Falta de educação; Choro de criança; Celular descarregado; Spoiler; Buzina; Gente falsa; Fofoca; Ônibus lotado; Mastigar alto|Barulho de mastigação; Bagunça; Spam; Áudio longo; Louça suja; Acordar cedo; Sono; Dor; Dor de cabeça; Chefe; Política; Conta; Injustiça; Preconceito; Ser ignorado|Vácuo; Perder a chave; Cabelo bagunçado; Chuva; Segunda-feira; Interrupção; Gente lenta; Toalha molhada na cama; Tampa do vaso levantada; Perder jogo; Reclamação; Teimosia
+e Senha errada; Captcha; Anúncio do YouTube; Atualização do Windows|Atualização; Travar o computador; Impressora; Fone embolado; Fio de fone; Cabo quebrado; Tela quebrada; Bateria viciada; Queda de energia|Falta de luz; Falta de água; Chuveiro frio; Torneira pingando; Porta rangendo; Unha no quadro; Isopor; Ronco; Cachorro latindo; Som alto; Carro de som; Obra; Furadeira; Festa do vizinho; Dedinho na quina; Meia molhada; Meia furada; Etiqueta da roupa; Zíper emperrado; Cadarço desamarrado; Areia na roupa; Pelo de gato; Cabelo na comida; Comida fria; Comida sem sal; Coentro; Uva-passa; Cebola; Leite derramado; Papel higiênico acabando; Pasta de dente aberta; Luz acesa; Porta aberta; Lixo no chão; Cheiro de cigarro; Mau hálito; Suor; Gente furando fila; Fila do banco; Atendente robô; Cobrança; Boleto; Multa; Pedágio; Buraco na rua; Semáforo; Motoqueiro; Pneu furado; Estacionamento; Ônibus atrasado; Mochila nas costas; Gente parada na escada rolante; Elevador demorado; Reunião; Reunião que podia ser e-mail; Hora extra; Segunda-feira; Prova surpresa; Trabalho em grupo; Professor chato; Irmão; Irmão mais novo; Sogra; Ex; Ciúme; Grosseria; Ironia; Deboche; Arrogância; Mimimi; Correção de português; Erro de português; Gente que cutuca; Pergunta indiscreta; Cadê os namoradinhos; Bom dia no grupo; Fake news; Corrente de WhatsApp; Lag; Hacker no jogo; Perder no videogame; Árbitro|Juiz; VAR; Gol perdido; Soluço; Coceira; Espinha; Alergia; Mosca; Formiga; Barata; TPM; Dieta; Esperar; Frio
mx_feliz
+r Família; Amigos; Dinheiro; Comida; Viagem; Música; Férias; Amor; Chocolate; Festa; Cachorro; Gato; Praia; Presente; Filho; Namoro; Abraço; Beijo; Sexta-feira; Salário; Dormir; Futebol; Gol; Dança; Filme; Pizza; Sorvete; Sol; Natal; Aniversário; Saúde; Paz; Jogo; Churrasco; Elogio; Sucesso; Trabalho; Casamento; Deus; Bebê; Feriado; Carnaval; Compras; Show; Risada; Neto; Promoção
+e Passar no vestibular; Tirar nota boa; Formatura; Ganhar na loteria; Pix; Décimo terceiro; Emprego novo; Aumento; Casa própria; Carro novo; Celular novo; Roupa nova; Banho quente; Cama arrumada; Lençol limpo; Cheiro de café; Café; Pão quentinho; Comida de vó; Cerveja; Vinho; Açaí; Hambúrguer; Batata frita; Brigadeiro; Bolo; Pipoca; Cinema; Série; Netflix; Livro; Videogame; Passar de fase; Zerar o jogo; Vitória do time; Título; Copa do Mundo; Hexa; Exercício|Academia; Corrida; Natureza; Cachoeira; Pôr do sol; Chuva; Arco-íris; Flor; Mar; Piscina; Parque; Piquenique; Bicicleta; Pescaria; Karaokê; Samba; Violão; Cantar; Desenhar; Cozinhar; Sonho realizado; Realizar um sonho; Gratidão; Fé; Oração; Igreja; Perdão; Reencontro; Mensagem; Bom dia; Carinho; Cafuné; Massagem; Surpresa; Flores; Carta; Pedido de casamento; Gravidez; Nascimento; Sorriso; Piada; Meme; Fofoca; Ajudar alguém; Caridade; Voluntariado; Liberdade; Aposentadoria; Folga; Sábado; Domingo; Soneca; Silêncio; Internet; Curtida; Wi-Fi; Bateria cheia; Achar dinheiro no bolso; Fila vazia; Desconto; Frete grátis; Encomenda chegando; Chegar em casa; Tirar o sutiã; Tirar o sapato; Lua de mel; Disney; Neve; Hotel; Avião; Brinquedo; Dia das Crianças; Páscoa; Festa junina; Réveillon; Emagrecer; Cabelo novo; Maquiagem; Banho de mar; Pets; Filhote
mx_triste_faz
+e Comer brigadeiro; Ver filme triste; Ligar pra mãe; Abraçar o cachorro; Ficar no escuro; Tomar banho demorado; Escrever no diário; Apagar as fotos; Bloquear o ex; Beber vinho; Fazer terapia; Rezar; Sair pra caminhar; Ouvir sertanejo|Ouvir sofrência; Cortar o cabelo; Fumar; Ficar sem comer; Gritar no travesseiro; Desabafar; Postar indireta; Jogar videogame; Ver foto antiga; Pedir comida; Tomar sorvete; Ficar em silêncio; Fingir que está bem; Faltar ao trabalho; Limpar a casa; Ouvir a mesma música; Se isolar; Olhar pela janela
mx_nervoso_faz
+e Balançar a perna; Morder a caneta; Estalar os dedos; Suar frio; Gaguejar; Tomar água com açúcar; Tomar chá de camomila; Contar até dez; Andar de um lado pro outro; Bater a porta; Xingar; Arrancar cabelo; Mexer no cabelo; Roer unha; Fumar; Apertar bolinha antiestresse; Morder o lábio; Ranger os dentes; Falar rápido; Falar sozinho; Rir de nervoso; Ir ao banheiro; Vomitar; Tremer; Chorar; Quebrar coisas; Dirigir rápido; Comer doce; Mastigar chiclete; Respirar fundo; Rezar; Coçar a cabeça; Descontar nos outros; Socar a parede
mx_antes_dormir
+e Tomar remédio; Colocar o despertador; Trancar a porta; Apagar a luz; Beijar os filhos; Contar carneirinhos; Ler um livro; Mexer no celular; Escovar os dentes; Passar fio dental; Fazer xixi; Tomar leite quente; Tomar chá; Rezar; Tirar a maquiagem; Passar creme; Tirar as lentes; Colocar o pijama; Fechar a janela; Ligar o ventilador; Colocar o celular pra carregar; Ver TikTok; Ver série; Pensar na vida; Lembrar de vergonha antiga; Conversar com o parceiro; Contar história; Desligar a TV; Passar repelente; Colocar o aparelho; Tapar os olhos; Tirar o sutiã; Alongar; Meditar; Botar o lixo pra fora; Conferir o gás; Separar a roupa do dia seguinte; Fazer skincare|Skincare; Prender o cabelo; Beber água
mx_chega_casa
+e Tirar o sapato; Lavar as mãos; Tomar banho; Abrir a geladeira; Ligar a TV; Deitar no sofá; Tirar a roupa; Tirar o sutiã; Colocar o pijama; Brincar com o cachorro; Beijar a família; Trancar a porta; Acender a luz; Fazer a janta; Jogar a bolsa no sofá; Beber água; Carregar o celular; Ligar o ventilador; Ligar o ar-condicionado; Ir ao banheiro; Dormir; Ver as correspondências; Guardar as compras; Dar comida pro gato; Regar as plantas; Lavar a louça; Reclamar do trânsito; Pedir comida; Ligar o videogame; Dizer cheguei; Procurar a chave; Botar o carro na garagem
mx_falta_luz
+e Acender vela; Ligar a lanterna do celular; Conversar; Dormir; Procurar fósforo; Reclamar; Ligar pra companhia de luz; Gritar; Olhar se o vizinho tem luz; Contar história de terror; Fazer sombra na parede; Jogar baralho; Tocar violão; Ficar na rua; Tirar tudo da tomada; Tomar banho frio; Usar gerador; Lampião; Isqueiro; Ligar o carro; Olhar as estrelas; Rezar; Tropeçar; Abanar com leque; Abrir a janela; Economizar bateria; Usar carregador portátil; Comer o que tem na geladeira; Rádio de pilha; Ver se o disjuntor caiu; Lanterna; Esperar voltar
mx_faz_banco
+e Fazer Pix; Pagar boleto; Sacar dinheiro; Depositar cheque; Pedir empréstimo; Ver o saldo; Tirar extrato; Trocar a senha; Desbloquear cartão; Abrir conta; Fechar conta; Investir; Aplicar na poupança; Pegar fila; Pegar senha; Falar com o gerente; Reclamar da tarifa; Financiar casa; Financiar carro; Fazer consórcio; Fazer seguro; Pagar fatura; Parcelar fatura; Aumentar o limite; Cadastrar biometria; Prova de vida; Receber aposentadoria; Trocar dólar|Câmbio; Pagar imposto; Renegociar dívida; Pagar o aluguel; Transferir; Agendar pagamento; Recarregar celular; Trocar moedas; Fazer Pix agendado; Cadastrar chave Pix; Pedir cartão novo; Tomar café; Assaltar
mx_faz_parque
+e Correr; Caminhar; Andar de bicicleta; Fazer piquenique; Passear com o cachorro; Brincar no balanço; Jogar bola; Ler um livro; Tirar foto; Namorar; Alimentar os patos; Andar de patins; Andar de skate; Soltar pipa; Fazer ioga; Tomar sol; Dormir na grama; Comer pipoca; Tomar sorvete; Tomar água de coco; Subir em árvore; Escorregar; Jogar vôlei; Jogar frisbee; Meditar; Observar pássaros; Tocar violão; Fazer exercício na barra; Tai chi; Levar as crianças; Andar de pedalinho; Encontrar os amigos; Comemorar aniversário; Ver show; Jogar xadrez; Slackline; Capoeira; Descansar no banco; Ensaio de fotos; Dar comida aos pombos; Rolar na grama; Beber chimarrão; Pescar
mx_faz_shopping
+e Comprar roupa; Ir ao cinema; Comer na praça de alimentação; Passear; Tomar sorvete; Olhar vitrine; Jogar no fliperama; Jogar boliche; Andar de escada rolante; Pagar conta; Sacar dinheiro; Trocar presente; Encontrar os amigos; Namorar; Tomar café; Comprar presente; Cortar o cabelo; Fazer a unha; Estacionar; Procurar o carro no estacionamento; Usar o banheiro; Usar o Wi-Fi; Fugir do calor; Ver o Papai Noel; Levar as crianças pra brincar; Comprar celular; Consertar celular; Comprar livro; Comprar sapato; Experimentar roupa; Experimentar perfume; Ir à academia; Ir ao supermercado; Ir à farmácia; Fazer exame; Tirar passaporte; Comprar joia; Fazer lanche; Tirar foto; Trabalhar; Andar de carrinho; Aproveitar promoção|Liquidação; Ir ao teatro; Comprar brinquedo; Lavar o carro
mx_se_lava
+e Roupa; Louça; Carro; Cabelo; Mão; Pé; Rosto; Cachorro; Chão; Banheiro; Quintal; Tênis; Janela; Tapete; Cortina; Sofá; Fruta; Verdura; Salada; Arroz; Feijão; Copo; Panela; Prato; Talher; Garrafa; Mamadeira; Calçada; Garagem; Caixa d'água; Moto; Bicicleta; Ônibus; Avião; Barco; Piscina; Geladeira; Fogão; Lixeira; Lençol; Toalha; Travesseiro; Edredom; Cueca; Calcinha; Meia; Boné; Mochila; Pincel; Escova; Pente; Óculos; Pelúcia; Brinquedo; Roupa de cama; Uniforme; Pano de prato; Pano de chão; Máscara; Dinheiro|Dinheiro sujo; Alma|Alma lavada; Cavalo; Gato; Nariz; Ferida|Machucado; Umbigo; Orelha; Ralo; Azulejo; Parede; Telhado; Vidro; Para-brisa; Tanque; Filtro do ar-condicionado; Escada; Varanda; Galinheiro; Chiqueiro; Ovo; Batata
mx_se_acende
+e Vela; Luz; Fogo; Fogão; Fósforo; Isqueiro; Churrasqueira; Lareira; Fogueira; Lâmpada; Lanterna; Lampião; Farol; Cigarro; Charuto; Cachimbo; Incenso; Tocha; Tocha olímpica; Fogos; Rojão; Bombinha; Pavio; Abajur; Lustre; Árvore de Natal; Pisca-pisca; Candelabro; Castiçal; Forno a lenha; Forno; Aquecedor; Narguilé; Neon|Letreiro; Semáforo; Poste; Refletor; Holofote; Seta do carro|Pisca-alerta; Luminária; Lamparina; Estrelinha; Sinalizador; Boca do fogão; Maçarico; Carvão; Lenha; Tela do celular; Monitor; Esperança; Paixão; Polêmica; Balão de São João|Balão; Caldeira; Vaga-lume; Vela de aniversário; Pira; Defumador
mx_tem_buraco
+e Queijo suíço|Queijo; Meia; Rua; Donut|Rosquinha; Agulha; Fechadura; Peneira; Escorredor; Botão; Nariz; Orelha; Umbigo; Rede; Flauta; CD; Disco; Cano; Túnel; Caverna; Lua; Esponja; Pia; Ralo; Boca; Cinto; Tênis; Crocs; Campo de golfe; Mesa de sinuca; Bola de boliche; Violão; Gaita; Saxofone; Trombone; Chuveiro; Regador; Ralador; Tomada; Bueiro; Roupa; Bolso furado; Teto; Parede; Dente cariado|Cárie; Formigueiro; Tatuzeira|Toca; Colmeia; Vaso de planta; Cesto; Rolha; Máscara; Tampa de caneta; Fronha; Camisa; Luva; Calça rasgada; Porca; Arruela; Anel; Pulseira; Pneu furado; Bambolê; Macarrão penne|Penne; Biscoito; Bolo de forma; Pão; Papel de fichário; Ficha pautada; Saleiro; Pimenteiro; Chupeta; Mamadeira; Copo de canudo; Canudo; Ilhós; Âncora; Aliança; Poro; Colar; Miçanga; Cobogó; Tijolo; Grade; Cerca; Galinheiro; Chaminé; Vulcão; Cratera; Poço; Cova; Janela; Trave; Cesta de basquete; Alvo; Tela mosquiteira; Renda; Crochê; Balde furado; Camada de ozônio; Orçamento; Memória; Baleia
mx_tem_alca
+e Mochila; Bolsa; Mala; Caneca; Xícara; Balde; Panela; Sutiã; Blusa; Vestido; Sacola; Cesta; Regador; Bule; Jarra; Garrafão; Macacão; Biquíni; Lancheira; Baú; Caixa de ferramentas; Violão; Guitarra; Câmera; Binóculo; Caixão; Porta; Gaveta; Mala de rodinhas; Maleta; Pasta; Térmica|Garrafa térmica; Isopor; Cooler; Leiteira; Frigideira; Guarda-chuva; Bebê conforto; Carrinho de bebê; Capacete; Máquina de costura; Furadeira; Aspirador; Mamadeira; Copo de transição; Tanquinho; Botijão; Carrinho de mão; Skate; Berimbau; Pandeiro; Maiô; Regata; Avental; Sunga; Canguru; Estojo; Necessaire; Pochete; Cantil; Lampião; Lanterna; Sino; Troféu; Taça; Ferro de passar; Lixeira; Vassoura; Mala de viagem; Porta-malas; Ônibus|Metrô; Caiaque; Boia; Colete; Mochila de carregar bebê; Sandália
mx_tem_fio
+e Telefone; Carregador; Fone de ouvido; Mouse; Teclado; Secador; Chapinha; Ferro de passar; Ventilador; Liquidificador; Batedeira; Aspirador; Televisão; Geladeira; Micro-ondas; Abajur; Computador; Extensão; Microfone; Guitarra; Caixa de som; Controle de videogame|Controle; Poste; Pipa; Agulha; Costura; Tricô; Aranha|Teia; Dental|Fio dental; Bigode; Cabelo; Cortador de grama; Furadeira; Britadeira; Ioiô; Marionete; Vara de pescar; Violão; Piano elétrico; Colar; Miçanga; Navalha; Espada; Faca; Bomba; Interfone; Campainha; Árvore de Natal|Pisca-pisca; Roteador; Modem; Impressora; Scanner; Webcam; Monitor; Aquário; Torradeira; Cafeteira; Sanduicheira; Air fryer; Panela elétrica; Fogão; Máquina de lavar; Chuveiro elétrico; Barbeador; Depilador; Vaporizador; Babyliss; Umidificador; Máquina de costura; Som; Rádio; DVD; Carro; Bateria; Lustre; Lâmpada; Tomada; Varal; Prumo; Carretel; Novelo; Crochê; Macramê; Dentista; Soro; Eletrocardiograma; Marca-passo; Elevador; Bonde; Trem; Tirolesa; Cerca elétrica; Varinha de pescar; Balão; Ovos moles|Fios de ovos
mx_tem_tampa
+e Panela; Garrafa; Caneta; Vaso sanitário; Pote; Lixeira; Caixa; Copo; Canetinha; Tupperware; Refrigerante; Cerveja; Pasta de dente; Batom; Perfume; Shampoo; Desodorante; Caixão; Bueiro; Piano; Liquidificador; Máquina de lavar; Fogão; Tanque de gasolina; Lata; Lata de tinta; Vidro; Mamadeira; Térmica|Garrafa térmica; Açucareiro; Saleiro; Bule; Chaleira; Manteigueira; Isopor; Cooler; Baú; Caixa d'água; Privada; Cola; Corretivo; Esmalte; Rímel; Remédio; Colírio; Soro; Vinagre; Azeite; Ketchup; Maionese; Requeijão; Iogurte; Geleia; Conserva; Leite; Água sanitária; Detergente; Amaciante; Álcool; Tinta guache; Lente da câmera; Pen drive; Marca-texto; Queijeira; Boleira; Marmita; Air fryer; Panela de pressão; Frigideira; Aquário; Terrário; Poço; Cisterna; Fossa; Hidrômetro; Tomada; Bateria; Radiador; Óleo; Ralo; Capô; Porta-malas; Notebook; Relógio de bolso; Caixa de sapato; Caixa de pizza; Sarcófago; Protetor solar; Hidratante; Pomada; Gel; Lenço umedecido; Fermento; Achocolatado; Garrafão; Barril; Cantil; Squeeze
mx_corta
+e Faca; Tesoura; Serra; Machado; Estilete; Gilete|Lâmina; Navalha; Bisturi; Facão; Foice; Espada; Alicate; Cortador de unha; Motosserra; Cortador de grama; Guilhotina; Vidro; Papel; Serrote; Canivete; Katana; Adaga; Punhal; Enxada; Podão; Tesoura de poda; Roçadeira; Barbeador; Máquina de cabelo; Cutelo; Ralador; Fatiador; Mandoline; Processador; Liquidificador; Cortador de pizza; Cortador de queijo; Cortador de biscoito; Tesoura sem ponta; Laser; Maçarico; Makita|Serra mármore; Serra elétrica; Serra circular; Tico-tico; Plaina; Formão; Arame; Linha com cerol|Cerol; Lata; Casca de ostra; Caco; Pedra lascada; Dente; Garra; Unha; Bico; Tubarão; Piranha; Louva-a-deus; Saúva; Capim; Fio dental; Vento; Gelo; Palavra; Silêncio; Durex|Suporte de durex; Açougueiro; Barbeiro; Cabeleireiro; Costureira; Lenhador; Jardineiro; Cirurgião; Diretor de cinema; Chefe|Demissão; Papel A4; Folha de cana; Edward Mãos de Tesoura; Wolverine; Freddy Krueger; Sabre de luz; Fatiador de ovo; Abridor de lata; Fio de nylon; Tosquiadeira; Aparador de pelos; Trator; Colheitadeira; Arado; Vinco; Cizalha|Tesourão; Shuriken; Bumerangue
mx_mede
+e Régua; Trena; Fita métrica; Balança; Termômetro; Relógio; Cronômetro; Velocímetro; Transferidor; Copo medidor; Colher medidora; Xícara; Barômetro; Higrômetro; Paquímetro; Micrômetro; Odômetro; Bafômetro; Oxímetro; Esfigmomanômetro|Aparelho de pressão; Glicosímetro; Seringa; Conta-gotas; Proveta; Béquer; Pipeta; Bureta; Ampulheta; Nível; Esquadro; Prumo; Multímetro; Voltímetro; Amperímetro; Hidrômetro; Relógio de luz; Taxímetro; Parquímetro; Radar; Sonar; Altímetro; Bússola; GPS; Sismógrafo; Anemômetro; Pluviômetro; Decibelímetro; Luxímetro; Fita de pH; Calendário; Palmo; Passo; Pé; Polegada; Metro; Compasso; Escala Richter; Adipômetro; Pedômetro; Smartwatch; Manômetro; Dinamômetro; Calorímetro; Cata-vento; Teste de QI; Prova; Ibope; Pesquisa; Astrolábio; Sextante; Teodolito; Eletrocardiograma; Diapasão; Metrônomo; Osciloscópio; Contador Geiger; Densímetro; Refratômetro; Dosador; Dosímetro; Balança de precisão; Balança de cozinha; Relógio de sol; Celular; Laser; Teste de gravidez; Calibrador; Marcador de combustível; Trena a laser; Régua de crescimento; Metro de costura; Conta-giros
mx_esquenta
+e Fogão; Forno; Micro-ondas; Ferro de passar; Secador; Chapinha; Sol; Fogo; Cobertor; Aquecedor; Lareira; Chuveiro; Café; Chá; Sopa; Motor; Celular; Notebook; Computador; Lâmpada; Panela; Air fryer; Casaco; Meia; Luva; Abraço; Bolsa térmica; Bolsa de água quente; Cachaça; Vinho; Quentão; Conhaque; Pimenta; Gengibre; Febre; Sauna; Banheira; Asfalto; Areia; Carro no sol; Fogueira; Vela; Isqueiro; Maçarico; Torradeira; Sanduicheira; Cafeteira; Chaleira; Marmiteiro|Marmita elétrica; Chocadeira|Incubadora; Estufa; Vulcão; Lava; Resistência; Solda; Ferro de solda; Bateria; Carregador; Videogame|PlayStation; Placa de vídeo; Processador; Roteador; Televisão; Liquidificador; Pneu; Freio; Mão esfregando|Esfregar as mãos; Exercício; Corrida; Dança; Discussão; Briga; Clima; Treino; Cinta térmica; Emplastro; Cachecol; Gorro; Edredom; Pijama; Cama; Colchão; Lençol térmico; Carvão; Churrasqueira; Rechaud; Fondue; Pistola de cola quente|Cola quente; Babyliss; Depilador de cera|Cera; Vaporizador; Aquecimento global; Efeito estufa; Verão; Meio-dia; Deserto; Boiler; Gás; Pilha; Cachorro no colo; Gato no colo
mx_afunda
+e Pedra; Âncora; Navio; Titanic; Moeda; Chave; Prego; Chumbo; Ferro; Carro; Celular; Tijolo; Submarino; Anel; Aliança; Martelo; Bola de boliche; Halter; Faca; Colher; Garfo; Panela; Vidro; Prato; Relógio; Óculos; Barco furado; Areia; Terra; Barra de ouro|Ouro; Caneca; Areia movediça; Sofá; Parafuso; Bicicleta; Moto; Geladeira; Máquina de lavar; Computador; Notebook; Anzol; Chumbada; Concha; Batata; Ovo; Cenoura; Beterraba; Manga; Uva; Bola de gude; Estátua; Tesouro; Canhão; Corrente; Cadeado; Capacete; Armadura; Espada; Pessoa; Avião; Trem; Caminhão; Cimento; Concreto; Mármore; Telha; Azulejo; Cerâmica; Botijão; Furadeira; Alicate; Chave de fenda; Trator; Tanque de guerra; Mina; Torpedo; Atlântida; Veneza; Terno molhado; Livro; Jeans; Bota; Mergulhador; Hipopótamo; Carretel; Bateria; Pilha; Cofre; Sino; Medalha; Troféu; Dentadura; Pé no barro; Açúcar; Sal; Arroz; Feijão; Brigadeiro; Biscoito no leite|Biscoito
mx_cresce
+e Cabelo; Unha; Planta; Criança; Árvore; Barriga; Barba; Bebê; Bigode; Grama; Bolo; Massa de pão|Pão; Cidade; Dívida; Nariz do Pinóquio; Filhote; Flor; Dente; Osso; Lua; Raiz; Mato; Feijão; Milho; Abóbora; Fermento; Orelha; Nariz; Pelo; Chifre; Empresa; Negócio; População; Inflação; Preço; Juros; Poupança; Investimento; Universo; Massa; Pizza; Pé; Pipoca; Galho; Cacto; Bambu; Samambaia; Bactéria; Fungo; Mofo; Tumor; Verruga; Espinha; Músculo; Sobrancelha; Cílio; Cauda; Rabo da lagartixa; Casco; Juba; Lã; Pérola; Coral; Cristal; Estalactite; Estalagmite; Maré; Rio; Sombra; Fila; Prédio; Audiência; Seguidores; Fama; Amor; Saudade; Medo; Fome; Esperança; Cogumelo; Mario; Tamagotchi; Girino; Lagarta; Crocodilo; Tartaruga; Cenoura; Mandioca; Suflê; Brotinho; Adolescente; Irmão; Fogo; Incêndio; Boato; Fofoca; Coragem; Conhecimento; Fígado; Barriga de grávida; Trepadeira; Cabelo do nariz; Arroz
mx_estoura
+e Balão; Bexiga; Pipoca; Bomba; Champanhe; Rojão; Fogos; Pneu; Bolha de sabão; Plástico bolha; Espinha; Bolha; Cano; Bombinha; Limite do cartão; Bola; Granada; Dinamite; Chiclete; Transformador; Lâmpada; Panela de pressão; Botijão; Caixa de som; Tímpano; Guerra; Escândalo; Cartão de crédito; Prazo; Orçamento; Biribinha; Estalinho; Barragem; Represa; Caldeira; Radiador; Fusível; Disjuntor; Veia; Bolsa|Bolsa da grávida; Apêndice; Sucesso; Hit; Artista; Airbag; Pneu de bicicleta; Boia; Bola de Natal; Refrigerante; Lata de cerveja; Cerveja no congelador; Garrafa; Ovo no micro-ondas|Ovo; Milho; Vulcão; Rebelião; Bolha imobiliária; Creeper; Bomba atômica; Mina; TNT; Dique; Saco de papel; Salsicha; Tomate; Uva; Zíper; Botão da calça; Mangueira; Bateria; Bateria do celular; Foguete; Cabeção de nego; Paciência; Raiva; Gargalhada; Casulo; Vaso; Aneurisma; Bola de futebol; Bola de chiclete; Piñata; Encanamento; Torneira; Air bag; Tempo; Crise; Notícia
mx_cinza
+e Elefante; Rato; Cimento; Nuvem; Prédio; Asfalto; Lobo; Golfinho; Tubarão; Pombo; Cinzas; Fumaça; Grafite; Chumbo; Rinoceronte; Hipopótamo; Coala; Gato; Pedra; Céu nublado; Cabelo; Moletom; Alumínio; Estrada; Concreto; Lua; Guaxinim; Pernalonga; Tom; Gandalf; São Paulo|Cidade de São Paulo; Cinquenta tons de cinza; Coelho; Burro; Jumento; Foca; Baleia; Raia; Chinchila; Texugo; Husky; Schnauzer; Weimaraner; Papagaio-do-congo; Garça; Ganso; Coruja; Lagartixa; Mosquito; Aranha; Traça; Tatu-bola; Totoro; Bisonho; Dumbo; Gato de Cheshire não; Tubarão; Uniforme; Terno; Calça; Poeira; Fuligem; Névoa; Neblina; Tempestade; Estátua; Ardósia; Granito; Mármore; Telha de amianto; Bloco; Meio-fio; Ponte; Túnel; Poste; Bueiro; Lápis; Borracha; Teclado; Mouse; Notebook; MacBook; Parafuso; Prego; Panela; Papel jornal|Jornal; Arquivo; Cofre; Massa cinzenta|Cérebro; Tela antiga; Game Boy; PlayStation 1; Mercúrio; Alien; Vovó; Bigode; Fita adesiva; Ralo; Farda; Navio de guerra; Tanque; Avião; Pano de chão; Esponja de aço|Bombril; Semente de girassol; Chia; Ostra; Água suja; Urna|Urna eletrônica
mx_peludo
+e Cachorro; Gato; Urso; Coelho; Ovelha; Macaco; Leão; Aranha; Tapete; Pêssego; Kiwi; Ursinho de pelúcia; Lagarta; Hamster; Lhama; Alpaca; Yeti; Pé-grande; Chewbacca; Lobisomem; Gorila; Panda; Raposa; Lobo; Casaco de pele; Pantufa; Braço; Perna; Peito; Sovaco|Axila; Costas; Nariz; Orelha; Sobrancelha; Barba; Pai; Homem; Tony Ramos; Chinchila; Coala; Preguiça; Tamanduá; Iaque; Bisão; Mamute; Búfalo; Cavalo; Pônei; Burro; Cabra; Bode; Camelo; Esquilo; Porquinho-da-índia; Furão; Guaxinim; Gambá; Castor; Lontra; Foca; Leão-marinho; Urso-polar; Tigre; Onça; Lince; Morcego; Rato; Taturana; Caranguejeira; Tarântula; Abelha; Mamangaba; Mariposa; Galinha sedosa; Poodle; Lulu da Pomerânia|Spitz; Chow-chow; Samoieda; Maine Coon; Persa; Sully; Alf; Elmo; Monstro das Bolachas|Come-Come; Primo Itt|Primo Coisa; Grinch; Lorax; Fofão; Capitão Caverna; Taz; Totoro; Fera; Donkey Kong; Furby; Tribble; Ewok; Milho; Rambutão; Coco; Folha de violeta; Cobertor; Manta; Almofada; Chapéu russo; Sofá; Pincel; Vassoura; Espanador; Escova; Peruca; Bicho-preguiça

# ---- 27/12: "faca" na pergunta do ninja (o quito contou que o jogo recusou)
mx_ninja_samurai
+c Faca|faca ninja|faca de arremesso; Roupa ninja|roupa|roupa de ninja
+r Adaga|punhal; Arma|armas; Flecha; Bota|botas; Luva|luvas; Lâmina; Sabre; Dardo|dardos; Bomba|explosivo; Escada; Mochila|bolsa; Coragem; Força; Agilidade; Velocidade; Artes marciais|luta; Missão; Machado|machadinha; Lenço|pano; Chapéu de palha|chapéu; Capa
+e Garra|garras; Tonfa; Cajado; Escudo; Coque|cabelo preso; Mapa; Flauta
+m Kusarigama; Makibishi|estrepe|estrepes

# ---- 27/12: refino. Respostas óbvias que o jogo recusava, em umas 170 perguntas do dia a dia (depois do "faca" do ninja)
mx_ninja_samurai
+c Estrela|estrelinha; Sapato|sapatilha; Máscara preta|touca; Karatê|jiu-jitsu|judô|kung fu; Isqueiro
mx_espiao_usa
+c Microfone; Celular; Carro; Passaporte falso|passaporte
+r Relógio; Gravador; Drone; Luvas; Fone; Seguir pessoas; Investigar
mx_mago_usa
+c Livro
+r Gato; Cartola; Coelho; Baralho; Anel; Colar; Óculos; Bengala; Luva; Carta; Pomba
mx_conto_fadas
+c Lobo; Maçã; Sapatinho de cristal|sapatinho; Espelho mágico|espelho
+r Três porquinhos|Porquinho; Feijão; Cavalo; Espada; Final feliz; Vovó; Caçador
mx_caminhoneiro
+c Marmita|Comida; Volante
+r Banheiro; Polícia Rodoviária|polícia; Cama; Viagem; Restaurante; frase; Sertanejo|Música sertaneja; Rede; Santinho no painel|terço; Seta; Roubo; Solidão; Camisa regata|regata; Churrasco
>r Marmita
mx_surfista
+c Areia; Manobra
+r Óculos de sol; Boné; Vento; Água; Skate; Colar; Afogamento
mx_fotografo
+c Computador
+r Edição|Editar; Fundo infinito|Fundo; Revelação|Revelar foto; Filme; Sorriso; Impressora; Instagram; Guarda-chuva
mx_enfermeiro
+c Cuidar|cuidar de paciente
+r Band-aid|curativo adesivo; Tesoura; Sapato branco|sapato; Dar banho; Tala; Bandeja; Trocar fralda|fralda; Roupa branca|uniforme; Primeiros socorros; Dar remédio|medicar; Injetar
mx_arqueologo
+c Pedra; Moeda
+r Mochila; Crânio|caveira; Tumba|túmulo; Corda; Ovo de dinossauro|ovo; Machado; Escavação|escavar; Água; Óculos; Faca
mx_youtuber
+c Internet; Ring light|Luz; Jogos|jogo; Dinheiro; Cadeira gamer|cadeira
+r Teclado; placa; Doação|Donate; Boné; Fundo verde|Green screen; Canal; Dancinha; Mandar salve|salve; Gritar
mx_floricultura
+c Flor
+r Grama; Arruda; Ursinho; Papel; Árvore; Pimenteira; Ramalhete; Manjericão
mx_otica_joalheria
+c Óculos de sol|óculos escuros
+r Estojo; Flanela|paninho; Cordão|Cordinha; Bateria de relógio|bateria; Colírio; Spray para limpar lentes|limpador; Terço
mx_brecho_tem
+c Livro; Relógio; Móvel|móveis; Disco de vinil|disco; Calça; Vestido; Camisa; Rádio; Joia; Brinquedo; Moeda; Telefone; Óculos
+r Câmera|câmera fotográfica; TV; Colar; Boneca; Revista|gibi; Mesa; Prato; Estátua; Tapete; CD; Fita cassete|fita; Videogame; Bicicleta; Poeira; Tênis; Mala; Talheres; Carta; Cheiro de mofo|mofo
mx_madrugada
+c Jogar; Beber; Festa|Dançar; Pensar; Sonhar
+r Fumar; Voltar da balada; Trocar fralda|Dar mamar; Ver YouTube; Mandar mensagem pro ex|Ligar pro ex; Andar; Acordar; Roubar; Pedir comida; Tomar banho; Ficar acordado; Tomar remédio
mx_tempestade
+c Guarda-chuva; Água; Lama
+r Barulho; Escuridão|escuro; Arco-íris; Poça; Acidente; Neve; Ondas|onda; Destruição
mx_primavera_outono
+c Passarinho|Pássaro; Verde; Árvore
+r Calor; Vestido florido|vestido; Grama; Folha; Campo; Vida; Outubro; Novembro; Vento; Chuva; Natureza; Poda
mx_faz_computador
+c Editar foto|editar; Escrever; Comprar
+r Baixar arquivo|baixar; Fazer apresentação|Slides; Redes sociais|Entrar nas redes sociais; Ler; Aula online|aula; Salvar arquivo|salvar; Copiar e colar|copiar|colar; Criar site; Gravar; Currículo; Criar música
mx_tecla
+c Backspace|apagar; A
+r Zero|0; Um|1; Ç; W; Mais|+; Menos; Arroba|@; Acento; Volume; Letra; Número|números
mx_funcao_celular
+c Ligação|Ligar; Internet; WhatsApp; Botão; Jogos|jogo
+r Gravador; Volume; Música; Vibração|Vibrar; Bloco de notas|notas; Rádio; Aplicativo; Pix; Entrada USB; Touch; E-mail; Rastrear; QR code; Contador de passos|Saúde
mx_tem_banheiro_publico
+c Privada|Vaso; Sujeira; Água; Lixeira|Lixo; Papel toalha|papel; Porta; Mijo|xixi; Cocô; Limpeza|higiene; Secador de mão|secador
+r Tranca|fechadura; Pichação|Recado na porta|escrita na porta; Luz; Privacidade; Trocador; Bactéria; Faxineira|faxineiro; Placa; Chiclete; Camisinha; Rato; Moedinha|cobrança; Entupimento|vaso entupido; Assento|tampa; Cigarro; Ventilação|janela; Balde; Esfregão
mx_recreio
+c Lanchar|Comer; baralho|jogar uno; Mexer no celular; Namorar|beijar
+r Amarelinha|Pular amarelinha; Totó|pebolim; Bafo|Bater figurinha; Andar; Sentar; Ouvir música; Descansar; Dormir; Estudar; Fazer a lição atrasada|Fazer lição; Ler; Rir; Gritar; Xadrez; Ir à biblioteca; Matar aula|fugir; Fila da merenda|fila; Fazer amigos; Cair; Tirar foto|gravar TikTok; Chorar
mx_professor_fala
+c Fica quieto|cala a boca; Senta; Prova; Lição de casa; Copia; Parou a conversa|chega de conversa; Guarda o celular|celular; Quem terminou
+r Já expliquei isso|já expliquei; Pode ir ao banheiro|pode ir; Vou chamar seus pais|vou chamar sua mãe; Vale nota; Quem não fez; Eu espero|eu estou esperando; Boa tarde; Olha pra frente; Sem conversa; O recreio é de vocês; Quer dar aula no meu lugar; Vai ficar sem recreio; A aula ainda não acabou; Entrega o trabalho; Façam fila; Eu ganho do mesmo jeito; Quem quer ler; Vou apagar; Copiou; Peguem o caderno
mx_cantina_escola
+c Biscoito|bolacha; Misto-quente|misto
+r Sanduíche|lanche; Esfirra|esfiha; sacolé; Bombom; Barra de cereal; Fini; Donut; Halls; Croissant; Hamburgão; Dindin; Tortinha; Trident
>r Biscoito
mx_desculpa_licao
+c Esqueci o caderno em casa|esqueci o caderno; Não deu tempo|sem tempo; Perdi o caderno|perdi; Faltou luz|Acabou a luz; Faltei|faltei ontem; sem internet
+r Não tinha caderno; Minha avó morreu|morreu alguém; médico; Preguiça; Acabou a caneta; Molhou o caderno|choveu; Meu irmão rasgou|rasgou; Não copiei; Não anotei; Minha mãe não deixou; Fui numa festa; Não consegui; Achei que era pra amanhã; A impressora não funcionou; Estava trabalhando|trabalhei; Tive que ajudar minha mãe; Não achei a resposta; Era difícil; Tinha treino|jogo; Deixei na casa do meu pai|deixei na casa da minha avó; sem livro; Fui assaltado; Meu gato
mx_feito_pedra
+c Mesa; Montanha; Escada; Piso|Chão; Banco; Caverna
+r Bancada; Martelo; Estrada|rua; Faca; Coração; Fogueira; Lança|Ponta de lança|flecha; Banheira; Pedreira; Jardim; Prédio; Farol; Aqueduto; Moai|cabeças da Ilha de Páscoa
mx_feito_la
+c Sapatinho de bebê|sapatinho; Toalha; Boneca; Roupa
+r Cropped; Toalha de mesa; Ursinho|Bicho de pelúcia; Pano de prato; Pulseira; Novelo|Fio; Rede; Roupa de bebê; Calça; Camisa; Bola
mx_feito_barro
+c Copo; Boneco de barro|boneca; Filtro de barro|Filtro de água; Casa; Piso; Cofrinho
+r Adão; Enfeite; Pizza; Artesanato; Galinha; Muro; Miniatura; Pires; Saleiro; Cachimbo; Argila; Máscara; casa do joão-de-barro; Lamparina; Joia; Colar; Urna
mx_cesta_natal
+c Biscoito|bolacha; Suco; Doce; Fruta
+r Farofa; Macarrão; Torrada; Ameixa; Milho; Molho de tomate; Leite; Pernil; Bolo; Cartão; Uva; Batata palha; Bala; Whisky; Óleo; Sal
mx_mesa_posta
+c Comida; Flores|vaso; Suco; Talheres; Água
+r Saleiro|Sal; Refrigerante; Macarrão; Molho; Pimenta; Tigela; Palito; Garrafa; Arranjo; Sopa; Batata; Lasanha
mx_decoracao_festa
+c Pisca-pisca|Luz; Mesa; Toalha; Bolo; Cortina; Faixa|Cartaz; Arco de balões|arco; Doce|doces
+r Letra|letras; Papel crepom; TNT; Árvore; Chapeuzinho|Chapéu; Copo; Prato; Placa; Neon|LED; Cadeira; Pompom; Papel; Estrela; Fumaça; Cartolina; Espelho; Taça; Caixa de som
mx_dia_namorados
+c Carta; Namoro; 12 de junho|junho; ursinho
+r Carinho; Café da manhã; Foto; Cesta; Balão; Relógio; Roupa; Shopping; Pelúcia; Pizza; Netflix; Briga; Traição
>r 12 de junho
mx_dia_criancas
+c 12 de outubro|outubro; Criança; Brincadeira|brincar
+r Cachorro-quente; Piscina; Balão|bexiga; Desenho; Roupa; Refrigerante; Salgadinho; Pintura no rosto|Pintura; Teatro; Foto de criança
>r 12 de outubro; Brincadeira
mx_olimpiadas
+c Medalha; Corrida; Paris; Rio 2016|rio; Hino; Recorde
+r Anéis olímpicos|arcos; Tóquio; Piscina; Estádio; Torcida; Medalhista; Tênis; Quatro anos|4 em 4 anos; Esporte; Derrota; Vitória; Treinador; Chama olímpica|fogo; Salto; Países; Los Angeles; Tiro; Treino; Choro; Time Brasil; Beatriz Souza; Gabriel Medina
mx_copa_mundo
+c Brasil; Camisa|camisa da seleção; Jogador; Futebol; Cristiano Ronaldo|cr7; Álbum de figurinhas|álbum; Bandeira; Juiz
+r Chuteira; Cartão vermelho|cartão; Goleiro; Taffarel; Decepção|choro; Zagallo; Narrador; Rojão|fogos; Quatro anos|4 em 4 anos; Felipão; Tite; Copa de 70; Feriado|Folga; Ancelotti; Croácia; Eliminação; Apito; Grama|gramado; Vini Jr; TV
mx_formula1
+c Hamilton; Corrida; Verstappen; Pista; Schumacher; Bandeira
+r Felipe Massa|Massa; Volta; Piquet; Gabriel Bortoleto|Bortoleto; Capotamento; Leclerc; Fittipaldi; Ímola; Campeonato; Rádio; Norris; Alonso; Vettel; Grande Prêmio; Barulho; Luva; Pirelli; Autódromo; Freio
mx_termo_basquete
+c Cesta de três; Bola
+r Andada|Andar; Quique|quicar; Time; Tempo técnico|Tempo; Bloqueio; Roubo de bola|roubada; Marcação; Defesa; Cravada; Air ball; Triplo-duplo; Duplo-duplo; Dois pontos; Turnover; Reversão; NBA; Finta; Bola ao alto; Reserva
mx_termo_volei
+c Saque viagem|viagem; Passe
+r Rally|Rali; Bola de segunda|segunda; Tempo|tempo técnico; Pancake; Bola de meio; Bola de xeque|xeque; Contra-ataque; Cobertura; Bola de graça; Fundo de quadra; Time; Juiz; Vantagem
mx_indigena_br
+c Flecha; Aldeia|Tribo; Pintura corporal|Pintura; Dia dos Povos Indígenas|dia do índio; Terra
+r Artesanato; Cerâmica|barro; Colonização|português|portugueses; Cesto|cesta; Colar; Peteca; Mata; Tanga; Cachimbo; Garimpo; Boto; Língua|idioma; Resistência; Cultura; Natureza; Palha
>r Dia dos Povos Indígenas
mx_dinossauro_algo
+c Meteoro|meteorito; Braquiossauro|Pescoçudo; Cauda|Rabo
+r Escama; Asa; Carne; Planta; Lagarto; Petróleo; Galinha; Crocodilo|Jacaré; Pescoço comprido|pescoço; Gigante|grande; Rex; Pele; Floresta; Medo; Âmbar|Mosquito no âmbar; Ilha; Lava; Era do gelo; Bracinho|braço curto
>r Cauda
mx_tesouro_valioso
+c Moeda|moedas; Casa; Carro; Amizade; Vida; Água
+r Filho|filhos; Relógio; Mãe; Cofre; Mapa do tesouro|mapa; Taça|Taça da Copa; Iate; Avião; Mansão; Fé; Artefato; Celular; Liberdade; Felicidade; Coroa da rainha; Livro; Comida; Honra; Espada; Trufa
mx_ligado_sertanejo
+c Chifre; Cinto; Dança; Boiada; Camisa xadrez|xadrez
+r Caminhonete|Caminhão; Catira; Festa; Microfone; Churrasco; Calça jeans|calça; Palco; Estrada; Violeiro; Choro; Copo; Música; Carro de som; Coração partido; Luar do Sertão; Evidências; Fogão a lenha; Segunda voz; Vaca; Porteira; Beijo
mx_ligado_hiphop
+c Rap; Corrente; Dança; Ouro; Cordão; Letra; Roupa larga; Música
+r Bandana; Mano; Óculos; Joia; Poesia; Ritmo; Relógio; Palavrão; Caixa de som|som; Rádio; Polícia; Estilo; Luxo; Slam; Autotune; Cultura
mx_ligado_funk
+c Dança|dançar; Twerk; Corrente; Palavrão; Sensualização; Mandrake; Óculos|juliet; Lança-perfume|lança; Baile da Gaiola; Short curto|shortinho; Bebida|whisky; Tamborzão|Tambor
+r Proibidão; Sarrada|Sarrar; Descer até o chão|até o chão; Tênis; Letra; Microfone; Cropped; Melody; Chave|chavoso; Mansão; Cordão; Música; Cerveja; Bigode; Periferia; Carnaval; Tatuagem; Biquíni; Trap; Risca na sobrancelha; Unha grande
mx_ligado_bbb
+c Pedro Bial|bial; Tadeu Schmidt|tadeu; Casa; Fofoca; Eliminação|eliminado; Tiago Leifert|leifert; Globo; Prova
+r Choro; Dinheiro; Quarto; Espiadinha; Milhão|1 milhão; Provador; Votação no Twitter|Rede social; Amizade; Robô; Barraco; Reality; Quarto secreto|quarto branco; Traição; Ana Maria Braga|mais você; Show; Dummies; Contragolpe; Carro; Aliança; Desistência|desistir; Alcoólico|bebida; Queridômetro
mx_ligado_novela
+c Morte; Tapa na cara|tapa; Amor; Separação; Mentira; Barraco; Acidente; Festa; Romance; Rico e pobre
+r Teste de DNA|Exame de DNA; Fofoca; Volta dos mortos|Personagem que volta dos mortos; Doença; Café da manhã farto|mesa de café da manhã; Queda da escada|cair da escada; Dinheiro; Drama; Incêndio; Ciúme; Tiro; Divórcio; Reconciliação; Amante; Amnésia|Perda de memória; Comerciais|intervalo; Propaganda; Reviravolta; Casal; Injustiça; Virar rico|ficar rico; Flashback; Intriga; Escutar atrás da porta; Personagem engraçado; Golpe; Velório|enterro; Milagre; Protagonista sofrendo; Disfarce; Roubo
>r Tapa na cara
mx_ligado_cinema
+c Luz|iluminação; Figurino; Maquiagem; Edição|editor; Dinheiro; Tela verde; Som|áudio; Drone; Gravação|filmagem
+r Cadeira do diretor|cadeira de diretor; Cinema; Teste; Contrarregra; Cabeleireiro; Fotografia; Tripé; Personagem; Patrocínio; Catering|comida; Fala|falas; Equipe; Explosão; Premiere; Lente; Contrato; Cinegrafista|cameraman
mx_ligado_rock
+c Cabelo comprido|cabelo grande; Preto|roupa preta; Moto; Caveira; Vinil|disco; Barulho|gritaria; Chifrinho|Mãozinha do rock|mão chifrada
+r Heavy metal|metal; Cerveja; Cinto; Spike|Pulseira de spikes; Maquiagem; Whisky; Anel; Fumaça; Álbum; Autógrafo; Anos 80; Grito; Língua; Unha preta; Quebrar guitarra|guitarra quebrada; Ingresso; Fã; MTV; Barba; Cigarro; Liverpool; Rolling Stones
>r Vinil
mx_orquestra
+c Cadeira; Plateia|público; Músico; Tambor; Violão; Saxofone; Instrumento; Cantor|cantora
+r Cortina; Smoking|Terno; Teatro; Estante de partitura|estante; Cantora de ópera; Vestido longo; Microfone; Gongo; Música; Luz; Bateria; Tosse; Sono; Gravata; Vaia
>r Plateia
mx_cachorro_quente
+c Molho
+r Frango; Pimentão; Coentro; Cenoura; Presunto; Salsinha|cheiro-verde; Uva-passa; Barbecue; Alho; Cebola frita|Cebola crispy; Beterraba; Carne; Batata; Cream cheese; Abacaxi
mx_poe_no_pao
+c Carne
+r Carne moída; Frango; Pasta de amendoim; Orégano; Brigadeiro; Sorvete; Molho; Gergelim; Creme; Polenguinho|queijo polenguinho; Maionese temperada|maionese caseira; Feijão; Cheddar; Sal; Batata frita
mx_hamburguer_vai
+c Molho; Barbecue
+r Cream cheese; Pimenta; Sal; Farofa de bacon; Molho verde; Vinagrete; Berinjela; Linguiça; Banana; Pimentão; Manteiga; Requeijão; Pão brioche|brioche; Costela; Alho; Pimenta-do-reino; Soja; Beterraba; Provolone
mx_coloca_cafe
+c Água; Espuma
+r Nata; Bolinho de chuva; Achocolatado; Brigadeiro; Sal; Laranja|suco de laranja; Bolo de cenoura; Limão; Donut; Coca-Cola|coca; Farinha; Trufa; Mistura
mx_sabor_chiclete
+c Blueberry|mirtilo; Milho verde|milho
+r Pera; Chiclete; Nata; Salada de frutas; Leite; Frutas; Umbu; Hibisco; Gengibre; Céu azul; Cajá; Ninho
>r Milho verde
mx_lugar_dormir
+c Sala de aula|Escola; Rua
+r Trabalho; Mesa; Calçada; Maca; Praça; Parque; Casa; Caixão; Caverna; Banheiro; Árvore; Papelão; Telhado; Varanda; Cadeia|prisão; Moto; Puff; Sala; Floresta; Quarto; Casinha do cachorro; Estábulo; Ambulância; Cobertor; Cadeira de dentista; Elevador; Consultório
>r Sala de aula
mx_lugar_frio
+c Neve; Nova York
+r Porto Alegre; Espaço; Alemanha; Urupema; Shopping; Japão; Inglaterra; Europa; Chile; Caverna; Dinamarca; São Paulo; Hospital; Sul; Estados Unidos; Andes|Cordilheira dos Andes; Polônia; Argentina; Chuveiro frio; Oceano; Ucrânia; Supermercado; Banheiro; Áustria; Paraná; Petrópolis; Serra; Londres; Necrotério; Avião; Estônia; Chicago; França; Rio; Polo; Escritório; Escócia
mx_lugar_quente
+c Saara|deserto do saara; Bahia; Fogão; Brasil; Fortaleza|Ceará; Piauí
+r Natal|Rio Grande do Norte; Mato Grosso; Micro-ondas; Ônibus lotado|ônibus; Carro fechado|carro; Panela; Iraque; Jamaica; Ilha; Belém|Pará; Hawaii|havaí; Miami; Espanha; Maranhão; Etiópia; Cancún; Colômbia; Cuba; Tailândia; Ribeirão Preto; Banheira; Cama; Sala de aula; Banho; Goiás|goiânia; Tocantins; Siderúrgica|alto-forno; Mossoró; Interior de São Paulo; Angola; Telhado; Araçatuba; Equador; Acre; Indonésia
mx_lua_de_mel
+c Itália; Praia; Europa; Bahia; Hotel; Motel; Rio de Janeiro; Portugal; França
+r Buenos Aires|Argentina; Espanha; Chile; Miami; Ilha; Fortaleza; Angra dos Reis; México; Morro de São Paulo; Salvador; Estados Unidos; Turquia|capadócia; Montanha; Amsterdã; Recife; Sítio; Canadá; João Pessoa; Alagoas
mx_lugar_perigoso
+c Floresta; Rio de Janeiro; Mar; Prisão|cadeia; Rua; Faixa de Gaza; Estrada; Ucrânia; Rio; Iraque; Síria; Amazônia; Ponte
+r Afeganistão; Israel; Coreia do Norte; Área 51; Mina; Obra|construção; México; Trilho de trem|trilho; Haiti; Jaula|jaula de leão; Hospital; Escada; Cozinha; Boca de fumo; Cracolândia; Centro da cidade|centro; Venezuela; Escola; Banheiro; Ônibus; Cemitério; Inferno; Praia; Balada; São Paulo; Estádio; Piscina; Trânsito; Somália; Fábrica; Bar; Iêmen; Colômbia; Alcatraz; Elevador; Baía dos Tubarões; Banco; Polo Norte; Palestina; Mata; Irã; Internet|deep web
mx_tipo_bolsa
+c Bolsa escolar
+r Shoulder bag; Bolsa família; Bolsa de água quente; Bolsa de sangue; Bolsa de valores; Bolsa de estudos; Bolsa de colostomia; Bolsa feminina; Mala de ferramentas; Bag; Mala de couro; Tote bag|tote; Mochila de camping; Bolsa de viagem; Bolsa de jeans; Saco de dormir; Porta-malas; Bolsa pequena; Mala de dinheiro; Mala direta
mx_tipo_assento
+c Banco de carro|Carro
+r Cadeira de bebê|Cadeirinha; Carteira escolar|carteira; Grama; Canga; Braço do sofá; Piscina; Gangorra; Caixote|caixa; Trator; Colchão; Avião; Cadeira do papai; Mala; Bidê; Tampa do vaso; Mureta; Balde; Árvore; Ônibus
mx_tipo_papel
+c Papel A4|A4; Folha de caderno; Papel colorido
+r Lenço de papel|lenço; Folha; Papel picado; Papel térmico; Papel canson|canson; Rascunho; Papel de rascunho; Papel de trouxa|trouxa; Papel sanitário; Papel microondulado; Papel molhado; Papel branco
mx_tipo_relogio
+c Ponteiro; Relógio inteligente
+r Relógio de luz; Relógio à prova d'água; Relógio esportivo; Relógio de quartzo; Relógio antigo; Relógio mecânico; Relógio masculino; Relógio feminino; Mi Band; Relógio do Juízo Final; G-Shock
mx_tipo_festa
+c Boteco|festa boteco
+r Festa de empresa; Festa open bar|open bar; Chá de casa nova; Calourada; Almoço de família; Festa universitária; Resenha; Festa do peão|rodeio; Primeira comunhão|Comunhão; Social; After; Festa brega; Bingo; Festa de igreja; Feijoada; Bloco de rua|bloquinho; Festa em casa|house party; Fim de ano; Folia de Reis; Colação de grau
mx_tipo_loja
+r Posto de gasolina|posto; Sex shop; Concessionária|Loja de carros; Banca de jornal|banca; Adega|Loja de bebidas|distribuidora; Lotérica; Atacado; Loja online|Loja virtual; Bicicletaria; Loja de perfume; Loja de bijuteria; Camelô; Hamburgueria; Loja de chocolate; Loja de informática; Açaiteria; Loja de discos; Lan house; Imobiliária; Pastelaria
mx_algo_comemora
+c Emprego novo|emprego; Passar no vestibular|passar na faculdade; Casa própria|comprar casa; Carro novo|comprar carro; Nascimento de filho|filho; Título do time|título; Tirar carteira|CNH; Vitória; Namoro; Copa do Mundo; Salário|aumento
+r Passar no concurso|concurso; Ano-Novo; Viagem; Cura|cura de doença; Divórcio; Hexa; Nota 10|nota boa; Prêmio; Primeiro salário; sair das dívidas; Ganhar dinheiro; Abrir empresa|empresa; Primeira palavra|primeiros passos; Natal; Primeiro beijo; Independência; meta; Fim da faculdade; Sexta-feira|Sextou; Liberdade; Campeonato; Celular novo; Ganhar jogo|ganhar o jogo; Dia das Mães; Seguidores|Mil seguidores; Gol do time; Rebaixamento do rival; Enem; Ouro; Um ano sem beber; Neto
>r Nascimento de filho
mx_sala_espera
+c Café|cafezinho; Pessoas|gente; Criança chorando|criança; Mesa; Relógio; Doente; Painel; Celular
+r Copo descartável|copo; Tosse; Brinquedo; Mesinha; Porta; Conversa; Silêncio; Grávida; Bebê; Aviso|placa; Impaciência; Tapete; Livro; Sono; Luz; Música; Médico; Barulho; Câmera; Quadro de avisos; Extintor; Fofoca
>r Criança chorando
mx_elevador
+c Pessoas|gente; Pum|peido; Ficar preso|travar|parar; Música; Medo; Beijo; Subir; Descer; Conversa sobre o tempo|Conversa; Número|números; Aperto; Cheiro; Escuro|falta de luz
+r Cabo; Selfie|foto; Aviso|placa; Vergonha; Corrimão; Capacidade máxima|limite de peso|peso; Tapete; Mudança|móveis; Criança apertando todos os botões; Cabelo arrumando|arrumar o cabelo; Xixi; Barulho; Morador; Queda|cair; Perfume; Mala; Entregador; Fumaça; Tela; Briga; Carrinho; Voz; Vazio na barriga|frio na barriga; Pressa; Quebrar; Porteiro
>r Ficar preso
mx_reuniao_trabalho
+c Mesa; Notebook|Computador; Discussão|briga; Papel; Conversa; Demissão; Terno; Tédio; Funcionário|funcionários; Quadro branco|quadro|lousa; Atraso|Demora
+r Fofoca; Zoom|meet; Podia ser um e-mail; Dinheiro; Colega; Agenda; Problema; Microfone desligado; Televisão; Bronca; Contrato; Planejamento; Dinâmica; Ar-condicionado; Anotação; Promoção; Vendas; Internet caindo|Conexão ruim; Puxa-saco; Aplauso; Bolo; Piada sem graça; Ansiedade; Lanche; Pessoas; Horário; Tela; Aumento; Proposta; Crachá; Brainstorming
mx_condominio_regra
+c Som alto|música alta; Cachorro latindo|latido|animal; Vaga de garagem|Vaga; Criança correndo|Criança; Vizinho; Piscina; Taxa de condomínio|preço do condomínio; Elevador; Fumar|cigarro; Briga; Visita; Cheiro; Churrasco; Portão; Bicicleta
+r Cocô de cachorro|cocô; Roupa na janela|roupa na varanda; Limpeza; Sujeira; Barulho de noite; Atraso no pagamento|inadimplência; Entregador; Internet; Bola|futebol; Jogar lixo pela janela|bituca pela janela; Luz; Choro de bebê; Instrumento|bateria; Gritaria; Interfone; Assembleia|reunião; Correspondência; Roubo; TV alta; Carrinho; Garagem ocupada; Calcinha; Patinete; Horário; Discussão de casal; Cheiro de comida; Andar pelado; Planta
mx_rodoviaria
+c Passageiro|pessoas|gente; Coxinha|salgado; Loja; Banca de jornal|banca; Escada rolante|escada
+r Restaurante; Comida; Ladrão|assalto; Água|Bebedouro; Polícia; TV; Lixeira|lixo; Elevador; Telefone público|orelhão; Vendedor|ambulante; Lembrancinha; Tomada|carregador; Catraca; Bagagem; Viagem; Criança; Barulho; Preço caro; Placa; Cachorro; Fumaça; Balcão; Carrinho de mala|carrinho; Sono; Biscoito; Moto; Encontro
mx_estacionamento
+c Preço|taxa; Faixa|linha; Portão; Caminhão; Número; Guarda; Carrinho de supermercado|carrinho; Pilar|pilastra; Pessoas; Lombada|quebra-mola
+r Cone; Fila; Alarme; Óleo no chão|óleo; Máquina de pagamento|Totem; Asfalto|chão; Luz; Portaria; Multa; Ônibus; Parede; Pneu; Árvore; Motorista; Roubo; Garagem; Lava-jato|lava-rápido; Beijo; Funcionário; Cachorro; Lixeira; Poste; Farol; Sensor; Briga; Cancela automática; Espelho; Carregador de carro elétrico|carregador; Arranhão|carro riscado; Poeira; Barulho
mx_cassino
+c Dinheiro; Caça-níquel|máquina caça-níquel; Mesa; Bebida; Jogador|Pessoas; Máquina; Tigrinho|jogo do tigrinho; Charuto|Cigarro; Vício|viciado; Cadeira
+r Garçom|garçonete; Rico|gente rica; Trapaça|trapaceiro|ladrão; Moeda; Tapete; Jogo; Truco; Sinuca; Jogo de azar; Barulho; Drink; Turista; Palco; Mafioso|máfia; Prêmio; Casamento; Perda; Elvis; Bolinha; Vestido; Piscina; Arma; Dono
>r Vício
mx_feira_artesanato
+c Boneca; Cesta|Cesto; Chapéu; Panela de barro; Toalha; Sabonete; Comida; Ímã|Imã de geladeira
+r Doce; Brinquedo; Chinelo|Sandália; Miniatura; Caixinha|caixa de madeira; Renda; Carteira; Santo; Berimbau; Enfeite; Amigurumi; Tiara; Madeira; Boné; Couro; Planta; Cocada; Argila|barro; Máscara; Jogo americano; Fantoche; Laço; Xale; Porta-chaves; Biquíni de crochê; Lembrancinha; Caderno; Móvel; Rapadura; Flauta; Pente; Boneco; Cuia; Livro; Garrafinha de areia|garrafa de areia; Cachimbo
mx_praca_alimentacao
+c Comida; Pessoas|gente; Restaurante; Garfo; Prato; Copo; Comida japonesa|Japonês
+r Pombo; Cardápio; Self-service; Faxineira; Garçom; Faca; Talheres; Cheiro; Macarrão; Televisão; Cadeirão; Pia; Atendente; Bebida; Balcão; Vivenda do Camarão; Doce; Quiosque; Chocolate; Coxinha; Ragazzo; Jin Jin; Montana Grill; Feijão; Maionese; Uniforme; Gelo; Divino Fogão
mx_quartel
+c Coturno|bota; Hino; Treinamento|Treino; Marcha|marchar; Rancho|Comida ruim|comida; Bala; Granada; Guerra
+r Banheiro; Cama; Gritaria|grito; Castigo|Punição; Faca; Cabelo raspado|máquina de cabelo; Alvo|tiro ao alvo|tiro; Pista de obstáculo|obstáculo; Avião; Cadeado; Dogtag|plaquinha de identificação; Portão; Suor; Quarto; Colete; Colchão; Cavalo; Caminhão; Lama; Paraquedas; Muro; Cela|prisão; Pistola; Guarda|Serviço de guarda; Saudade de casa|saudade; Enfermaria; Apito; Canhão; Banho gelado; Paredão; Trote
>r Rancho
mx_boliche_karaoke
+c Máquina; Jogo; Microfone; Comida; Cerveja|Bebida; Pebolim|totó; Videogame; Luz; Música; Basquete; Joystick|controle; Máquina de pegar bichinho|ursinho|máquina de pelúcia
+r Pessoas; Jogo de corrida|Corrida|simulador de corrida; Cadeira; Pipoca; Karaokê; Arcade; Amigos; Meia; Jogo de tiro|Tiro; Bar; Banheiro; Tekken; Caixa; Moto|simulador de moto; Cartão; Troféu; Fila; Pump It Up; Zumbi|jogo de zumbi; Neon; Carrinho bate-bate; Dado; Dardo; King of Fighters; Brinde; TV; Pingue-pongue; Piscina de bolinhas
>r Joystick
mx_karaoke_musica
+c Desafinar|cantar mal|voz ruim; Beber; Dançar; Rir|risada; Gritar; Vergonha|passar vergonha; Aplauso|aplaudir; Chorar; Bêbado; Música ruim; Filmar|gravar; Comer; Diversão; Fila
+r Sertanejo|Cantar sertanejo; Brigar pelo microfone; Rouquidão|perder a voz; Declaração de amor; Karaokê em inglês|cantar em inglês|inglês inventado; Beijo; Cantar em grupo|cantar junto; Queda; Nervosismo; Cantar chorando; Nota 100|100 pontos; Imitação; Palmas; Festa; Cair; Zoeira; Timidez; Música brega; Letra na tela|ler a letra; Briga; Cantar bem; Repetir música; Microfone falhar; Coreografia; Vocal; Foto; Falar no microfone; Dor de ouvido; Performance; Derrubar o microfone; Alguém que canta bem; Vexame
mx_acougue_tem
+c Sangue; Freezer|Geladeira; Porco; Boi; Moedor|máquina de moer carne; Luva; Peixe; Serra; Mosca; Balcão; Gelo; Cutelo|Machado|machadinha
+r Fila; Coração de frango; Saco plástico|sacola; Asa|asa de frango; Toucinho; Cheiro ruim|cheiro; Coxa|coxa de frango; Cachorro na porta|cachorro; Carneiro|cordeiro; Tripa; Queijo|queijo coalho; Ovo; Amaciador|martelo de carne; Preço; Cliente; Bucho; Bota; Touca; Pé de galinha; Caixa; Bandeja; Papel; Senha; Uniforme; Galinha; Presunto; Farofa; Mortadela; Afiador|amolador; Mangueira
>r Freezer; Cutelo
mx_aquario_casa
+c Pedra; Bomba de ar|Bomba|bomba de água; Castelo|castelinho; Ração de peixe|Comida de peixe; Peixe-dourado|peixinho dourado; Baú do tesouro|baú; Enfeite; Navio naufragado|barquinho; Beta|Peixe beta; Caramujo|caracol; Oxigênio; Sujeira; Mergulhador de enfeite|bonequinho de mergulhador
+r Cascudo|peixe limpa-vidro; Cocô de peixe|cocô; Lodo; Neon|Peixe neon; Molly; Ovos; Peixe morto; Oxigenador; Casa do Bob Esponja|abacaxi; Filhote; Anticloro|Cloro; Baiacu; Sereia; Lagosta; Motor; Âncora; Substrato; Tubarão; Compressor; Sapo; Peixe-anjo; Barulho
mx_ambulancia
+c Remédio; Paciente|doente; Sangue; Giroflex|Luz; Injeção; Primeiros socorros; Volante; Pneu
+r Atadura|faixa; Desmaiado; Álcool; Bisturi; Equipamento; Monitor cardíaco|monitor; Porta; Morto; Algodão; Jaleco; Anestesia; Banco; Pressa; Buzina; Acidentado; Uniforme; Cilindro; Kit; Respirador|Ventilador; Morfina; Roda; Cruz; Bebê; Mochila; Saco; Balão de oxigênio; Corda; Família; Farol; Médica; Touca
>r Paciente
mx_creche
+c Bebê; Professora|professor; Colchonete|colchão; Livro; Tinta; Papinha|Comida|merenda; Mesinha|Mesa; Cadeirinha|Cadeira; Banheiro; Tapete de EVA|Tapete; Soneca|hora da soneca; Sucrilhos|biscoito; Lego|bloquinhos
+r Cobertor; Cozinha; Televisão; Lenço umedecido; Pula-pula; Música|musiquinha; Berçário; Lousa; Catapora; Piolho; Brincadeira; Cozinheira; Xixi; Banheira; Leite; Caixa de areia|Areia; Desenho na parede; Travesseiro; Remédio; Caderno; Mãe; Alfabeto; Baba; Gripe|virose|catarro; Toalha; Sala; Portão; Abraço; Diretora; Piscina; Violão; Almofada
>r Mesinha; Cadeirinha; Lego
mx_chacara
+c Árvore; Grama; Campo de futebol|campinho; Lago|lagoa; Pomar|Fruta; Casa; Churrasco; Flor; Sinuca|Mesa de sinuca; Galo; Peixe; Boi
+r Terra|barro; Carro; Som|música; Poço; Rio; Pesqueiro|Tanque de peixe; Cadeira; Freezer; Parquinho|playground; Cobra; Quadra; Jardim; Ovelha; Laranja|pé de laranja; Forno a lenha|forno; Formiga; Bode|cabra; Celeiro; Aranha; Paz; Beliche; Lenha; Bola; Coelho; Bananeira|Banana; Mesa; Verdura; Pássaro; Escorpião; Pebolim|Totó; Carrapato; Abelha; Boia; Sol; Curral; Ducha; Goiaba; Ofurô; Ar puro
>r Sinuca
mx_da_nojo
+c Cuspe|saliva; Bafo; Sujeira; Cabelo no ralo|Ralo; Suor; Comida estragada|comida podre; Banheiro sujo; Pum|peido
+r Espinha; Fungo; Suvaco|axila; Chiclete usado; Lagartixa; Traição; Louça suja; Pé; Hipocrisia; Mentira; Buchada; Língua; Pelo; Lodo; Podridão
>r Cabelo no ralo
mx_acalma
+c Respirar fundo|Respirar; Cama; Maracujá|suco de maracujá; Colo de mãe|mãe; Comida
+r Yoga|ioga; Caminhar|caminhada; Sono; Filme|série; Cigarro; Cerveja; Jogar|videogame; Beijo; Contar até dez|contar até 10; Conversa; Dançar; Pescar; Celular; Passarinho|canto dos pássaros; Dinheiro; Plástico bolha; Família; Namorado|namorada; Ar puro; Violão; Chorar; Sexta-feira; Acupuntura; Paz; Amigo|amigos; Correr; Deus; Capivara
mx_da_preguica
+c Acordar cedo|Acordar; Lição de casa|tarefa; Ir pra escola|escola; Caminhar|andar; Levantar|levantar da cama; Ler
+r Lavar banheiro; Segunda-feira; Fila; Escovar os dentes; Viajar; Exercício; Dirigir; Fazer trabalho|trabalho em grupo; Passear com o cachorro; Escrever; Conversar; Fazer comida; Pensar; Fazer a unha|cortar unha; Se arrumar; Depilar|raspar a perna; Pegar o controle; Arrumar guarda-roupa; Casamento; Ir à missa|igreja; Se vestir; Atender telefone; secar louça; Descascar alho; Matemática; Consertar; Relacionamento
mx_da_arrepio
+c Barata; Vento; Beijo|beijo no pescoço; Água gelada|banho gelado; Escuro; Unha no quadro|unha na lousa; Susto; Carinho; Hino nacional|Hino; Sussurro; Gelo
+r Garfo no prato|garfo raspando no prato; Espírito; Emoção; Grito; Trovão; Barulho; Lagartixa; Nojo; Massagem; Boneca; Cafuné; Giz|giz na lousa; Morte; Gol; Boneca Annabelle|annabelle; Dor; Dentista|Dente; Ex; Louvor|igreja; Voz; Osso quebrado|fratura; Limão; Assombração; Abraço; Amor; Declaração de amor; Casamento; Caixão; Escorpião; Exorcismo|o exorcista; Neve; Bicho; Lobisomem; Caveira; Floresta à noite; Show; Tubarão; Centopeia|lacraia; Mordida
mx_da_orgulho
+c Comida|culinária; Cultura; Pentacampeão|Copa do Mundo; Havaianas; Vacina|zé gotinha
+r Oscar de Ainda Estou Aqui|Oscar; Ronaldinho; Guaraná; Olimpíadas; Fauna; Humor; Bahia; Rio de Janeiro; Maracanã; Coxinha; Turma da Mônica; Ariano Suassuna; Memes; Turismo; Clima; Democracia; Hospitalidade|Acolhimento; Família; Independência; Tropicália; Paulo Freire; Miscigenação; Chico Buarque; Silvio Santos; Gabriel Medina|Medina; Língua|português; Tarsila do Amaral; Gisele Bündchen
>r Vacina
mx_ferias_escolares
+c Brincar; Dormir; Videogame|jogar; Ver TV|assistir TV; Piscina|nadar; Mexer no celular; Soltar pipa|pipa; Acordar tarde; Comer; Correr
+r Acampamento|Acampar; Bagunça; Andar de skate; Ler; Passear; Computador; Circo; Fazer nada|descansar; brigar; Cozinhar; Dormir até tarde|ficar acordado até tarde; Boneca; Estudar; Quebrar o braço; Beach Park; Queimada; Lan house; Se machucar; Banho de chuva
mx_segunda_feira
+c Tristeza; Raiva; Ônibus lotado|ônibus; Desânimo
+r Atraso; Rotina; Estresse; Fim do domingo; Fila; Ódio; Estudar; Arrependimento; Faculdade; Dor de cabeça; Metrô; Virado à paulista|virado; Uniforme; Ansiedade; Compromisso; Dor nas costas; Zumbi; E-mail; Dor; Cama; Soneca; Marmita; Atestado; Banho; Salão fechado|Barbeiro fechado; Força; Meme; Azul; Demissão; Correria; Roupa suja
mx_sexta_feira
+c Fim do trabalho; Beber; Trânsito; Globo Repórter; Folga
+r Peixe (sexta santa)|bacalhau; Viagem; Jantar fora|jantar; Preguiça; Namoro|Namorado; Ressaca; Meme; Liberdade; Feijoada; Karaokê; Roupa casual|Casual day; Look; Truco; Umbanda|roupa branca; Futebol; Uber; Cansaço; Lanche; Faxina; Shopping; Acordar tarde; Maquiagem; Boliche
mx_ferias_adulto
+c Beber; Assistir série|série; Comer; Ver TV; Acordar tarde; Passear; Faxina|Limpar a casa; Visitar a família|visitar parentes; Ficar em casa; Reforma|Reformar a casa; Videogame|Jogar
+r Festa|ir pra balada; Pescar; Cuidar dos filhos; Hotel; Shopping; Arrumar armário; Dirigir; Fazer nada; Jogar bola|futebol; Trabalhar|fazer bico; Namorar; Consertar coisas em casa|consertar algo; Restaurante; Ir pro sítio|sítio; Mudança; Vender férias; Parque; Reclamar que acabou; Lavar o carro; Ir à igreja; Dívida; Bar; Resolver pendências
mx_inverno_lembra
+c Casaco|blusa; Gorro|Touca; Chuva; Meia; Vento
+r Filme; Dormir; Preguiça; Rio Grande do Sul; Nariz entupido|nariz escorrendo; Esqui|esquiar; Fumaça saindo da boca|Fumaça da boca; Agasalho; Férias; Banho gelado; Cama; Canja; Urso; Sul; Dormir de conchinha|Conchinha; Feijoada; Rena; Noite; Cardigã; Sobretudo; Jaqueta; Pijama; Milho; Polo Norte; Fogo
mx_coisa_cara
+c Avião; Celular; Relógio; Computador; Filho; PlayStation|PS5; Roupa de marca; Café
+r Bolsa de grife|Bolsa; Gucci; Remédio; Cirurgia|Cirurgia plástica; Perfume; Vinho; Moto; Terreno|terra; Ilha; Dólar; Conta de luz; Dentista|Dente|implante; Divórcio; Petróleo; Ovo de Páscoa; Ingresso de show|Show; Lagosta; Imposto; Hospital; TV; Salmão; Tesla; Cavalo; Videogame; Camarão; Submarino; Anel; Castelo; Ouro branco; Navio; Shopping; Tênis; Aliança; Festa; Hotel; Esmeralda; Dubai; Jogo; Estátua; Botox; Morar sozinho; Pizza; Aeroporto; Maquiagem; Funeral|caixão; Restaurante
>r PlayStation
mx_coisa_gratis
+c Escola pública|escola; Oração|Fé; Camisinha; Educação
+r Panfleto; Sonho|sonhar; Mar; TV aberta|televisão; Free Fire; Fortnite; WhatsApp; Internet; Deus; Paz; Conversa; Copo de água; Universidade pública|faculdade pública; Pensar; Lua; Roblox; Andar; Banheiro; Jogo; Instagram; Estacionamento; Pássaros; Canudo; Sachê de ketchup|ketchup; Tempo; Rua; Aplicativo; Cumprimento; Remédio do posto|remédio; Frete grátis|frete; Alegria; Igreja|missa; Caminhada; Olhar; Carnaval; Música; Doação; Museu; Areia; Terra; Respeito; Xingamento; Família; Pix; Vida
>r Oração
mx_economizar
+c Cofrinho|guardar dinheiro; Não gastar|gastar menos; Apagar a luz|economizar luz; Cozinhar em casa|comer em casa; Poupança|poupar; Banho rápido|banho curto; Não comprar; Andar a pé|ir a pé; Economizar água|fechar a torneira; Andar de ônibus|ônibus; Não sair|ficar em casa; Cupom de desconto|Cupom; Cancelar o cartão|cancelar cartão de crédito; Planilha
+r Brechó|Comprar usado; Não ir a restaurante|não pedir delivery|não pedir comida; Vender o carro|ficar sem carro; Renda extra|Trabalhar mais; Parar de beber; Parar de fumar; Bicicleta|andar de bicicleta; Comprar no atacado|Atacado; Não usar cartão|pagar à vista; Desligar ar-condicionado; Cancelar assinatura|cancelar Netflix; Comprar só o necessário; Não ter filhos; Comprar marca barata|genérico; Reciclar; Orçamento|Controlar gastos; Esconder o cartão; Plantar|horta; Gato net|gatonet; Morar com os pais|morar com a mãe; Trocar lâmpada; Reaproveitar; Dividir a conta; Feira; Pagar dívidas; Metrô; Não namorar; Aplicar; Energia solar|Placa solar; Economizar gás; Evitar shopping; Não viajar; Jejum|não comer; Consertar
>r Cofrinho
mx_gasta_dinheiro
+c Lanche|Comida; Cerveja|bebida; Celular; Aposta|tigrinho; Internet; Jogo|jogos; Shopee|compra online|compras online; Luz|conta de luz; Mercado; Salgado|coxinha; Viagem; Brinquedo; Promoção; Balada|festa; Farmácia|remédio
+r Água; Taxa do banco|Tarifa do banco; Academia; Shopping; Salão|cabelo; Parcela|parcelamento; Taxa; Imposto; Açaí; Loja de 1,99; Ônibus; Cinema; Padaria; Fast-food|mcdonald's; Pet|cachorro; Chiclete; Filho; Sapato|tênis; Aluguel; Pizza; Namorada; Bijuteria; Papelaria; Lanche da tarde; Bar|Barzinho; Figurinha; Livro; Free Fire; Futebol; Carro; Capinha; Seguro; Hambúrguer; Decoração; Besteira|Bobagem; Banho demorado|banho; Pix
>r Shopee
mx_vem_lata
+c Pêssego em calda|Pêssego; Feijão; Feijoada; Salsicha; Leite Ninho|ninho; Batata Pringles|pringles; Biscoito|bolacha
+r Doce; Chá; Manteiga; Água; Farinha láctea; Pomarola; Champignon|Cogumelo; Abacaxi; Figo; Tomate; Ração de cachorro|Ração; Fiambre; Leite; Nescafé; Laquê|Spray de cabelo; Mucilon; Panetone; Vinho; Drink|caipirinha; Marmelada; Whey; Neve de carnaval|espuma de carnaval; Cola; Inseticida|raid|veneno; Gás; Leite de coco; Pipoca; Tônica; Chocolate; Espinafre; Lubrificante; Bolinha de tênis; Ovomaltine; Bacalhau; Lentilha; Massa corrida; Vela; Almôndega; Ameixa; Bala de menta
>r Batata Pringles
mx_vem_garrafa
+c Café; Cachaça|pinga; Coca-Cola; Chá; Molho de pimenta|pimenta; Isotônico|Gatorade; Mensagem|carta; Molho|molho de tomate; Shampoo
+r Gênio; Catuaba; Caldo de cana; Guaraná; Dendê|azeite de dendê; Navio|barco; Tônica; Corote; Cera; Yakult; Areia colorida|areia; Manteiga de garrafa|manteiga; Veneno; Tubaína; Pinho Sol; Gasolina; Caipirinha; Campari; Itaipava; Poção; Smirnoff Ice; Gás; Achocolatado; Lava-louças; Rapé; Aguarrás; Chimarrão; Skol; Adoçante; Água benta; Fermentado; H2OH; Barbecue; Cloro
mx_vem_caixa
+c Suco; Leite condensado; Lápis de cor|lápis; Cerveja; Maçã|fruta; Televisão|TV; Achocolatado|toddynho; Hambúrguer; Giz de cera|giz
+r Água de coco; Morango; Uva; Som; Molho de tomate; Clips; Anel|aliança; Tomate; Papelão; Boneca|barbie; Papel|sulfite; Livro; Fogão; Band-aid; Nuggets; Doce|brigadeiro; Lenço de papel|lenço; Móvel; Bis; Fio dental; Sabonete; Batata frita; Encomenda|Correio; Caldo Knorr|caldo de galinha; Máscara; Fone; Banana; Mistura para bolo|massa de bolo; Lasanha; Sorvete; Luva; Café; Palito|palito de dente; Amido de milho|maizena; Congelado; Donuts|donut; Refrigerante; Roupa; Cápsula de café; Ovo de Páscoa; Cama; Uno; Jogo; Joystick; Bacalhau; Cotonete; Cookie
>r Lápis de cor; Giz de cera
mx_vem_pacote
+c Pipoca; Pão de forma|Pão; Suco em pó|tang|suco; Batata palha|Batata frita; Queijo ralado; Chocolate|achocolatado; Ketchup; Cookie; Sopa; Chá
+r Fermento; Nuggets|Frango; Farofa; Milho; Camisinha; Presunto|frios|mortadela; Pão de queijo; Salsicha; Refresco; Marshmallow; Fini; Papel sulfite|papel; Pirulito; Queijo; Lentilha; Salada; Batata; Orégano; Viagem; Colorau; Cigarro; Linguiça; Cebola|cebolitos; Pururuca|torresmo; Croissant|croutons; Esponja; Canudo; Coxinha congelada; Soja; Elástico; Biju; Mostarda|maionese; Pimenta; Bolo; Encomenda; Ovinho de amendoim; Cereal|Sucrilhos; Internet; Polpa de fruta; Copo descartável; Leite; Camiseta; Balão
>r Batata palha
mx_pisca
+c Lâmpada; Semáforo|sinal; Farol; Luz; Televisão|TV; Sirene|ambulância; Avião; Carro; Letreiro|placa; Polícia|carro de polícia; Tela|Computador; Relógio digital|Relógio
+r Balada|luz de balada; Cílio; Pessoa; Moto; Neon|LED; Anúncio; Bicicleta; Tênis de luzinha|tênis; Controle; Poste; Botão; Mouse; Drone; Robô; Teclado; Fliperama|Caça-níquel; Bomba; Videogame; Radar; Vela; Impressora; Ônibus; Coração; Trem; Caixa de som; Gato; Fone; Emoji; Crush; Marca-passo; Máquina
mx_vibra
+c Caixa de som|Som; Corda de violão|Corda; Escova de dente elétrica|escova elétrica; Torcida|torcedor; Violão; Telefone|Celular no silencioso
+r Bateria; Cama; Coração; Avião; Pandeiro; Smartwatch|relógio; Baixo; Depilador; Música; Baile; Bumbo; Beija-flor|Asa|asa de beija-flor; Serra elétrica|serra; Estádio; Alegria|felicidade; Paredão; Harpa; Tímpano; Cadeira de massagem|poltrona de massagem; Corpo; Cavaquinho; Turbina; Água; Gelatina; Piano; Mosquito; Gato ronronando|Gato; Átomo; Onda; Língua; Rolo compressor; Show; Mola; Impressora; Parede; Cachorro; Rádio; Bola; Chocalho|cascavel
>r Telefone
mx_rola
+c Escada|pessoa na escada; Queijo; Tatu-bola|tatu; Cachorro; Porco; Boliche; Papel higiênico; Barranco|criança no barranco; Bola de neve|Avalanche
+r Limão; Sonic; Pedrinha; Ovo; Bebê; Gato; Panda; Rolimã|carrinho de rolimã; Cadeira de escritório|Cadeira de rodinha; Tapete; Caneta; Feno|bola de feno; Mala; Festa; Cabeça; Suor; Novelo de lã|Novelo; Pérola; Bola de basquete; Cavalo; Dinheiro; Roda-gigante; Clima; Gota; Beijo; Uno; Créditos do filme|créditos; Caminhão; Pomba-rola|rolinha; Besouro|escaravelho; Feed|Tela do celular; Bolinha de papel; Porquinho-da-índia; Mouse; Ciclista
>r Tatu-bola
mx_balanca
+c Cadeira de balanço|cadeira; Rabo de cachorro|Rabo; Ponte; Avião; Carro; Cavalo
+r Dente mole|dente; Prédio; Roupa no varal|roupa; Moto; Relógio; Braço; Cama; Elevador; Pandeiro; Chifre; Mola; Dança|Dançarina; Papada; Dedo; Carro de som; Torre; Terremoto|chão; Boneco de posto; Mesa; Criança; Escada; Sutiã; Coqueteleira; Garrafa; Orelha; Cocar; Pipa; Camelo; Bambolê; Kombi; Bebê; Caiaque; Boi; Cachorro; Boneca; Roseira; Leque; Vento; Metrô; Cavalinho de pau; Bebida; Flor
mx_congela
+c Feijão; Pizza; Batata frita|batata; Polpa de fruta|polpa; Salgadinho|salgado|coxinha; Fruta; Água; Brócolis|Legumes
+r Almôndega; Arroz; Massa; Refrigerante; Peru; Leite materno|leite; Queijo; Suco; Tempero|alho; Garrafa; Bolsa de gelo|Bolsa térmica; Esfirra|esfiha; Pastel; Porco; Empada; Copo; Calabresa; Ovo; Cachorro-quente; Pão de alho; Doce; Banana; Pote de sorvete com feijão; Macarrão; Vinho; Bife; Couve; Torresmo; Abóbora; Mussarela; Maracujá; Coração de frango; Lagosta; Strogonoff; Comida; Verdura; Uva
mx_estraga
+c Verdura; Arroz; Queijo; Comida; Bolo; Presunto; Batata; Maçã
+r Suco; Celular; Coentro|salsinha; Pera; Mortadela; Chantilly; Leite condensado; Sorvete; Relacionamento|casamento; Carro; Fone|fone de ouvido; Brinquedo; Salsicha; Pepino; Cenoura; Carregador; Abobrinha; Amizade; Laranja; Mandioca; Chuchu; Polpa; Caldo; Torta; Dente; Guarda-chuva; Melancia; Meia|meia-calça; Refrigerante; Legume; Cebola; Macarrão; Patê; Vinho; Lasanha; Roupa; Melão; Limão; Açaí; Manteiga; Hortelã; Sapato; Maquiagem; Festa; Chinelo; Pizza; Unha|esmalte; Marisco
mx_mancha_roupa
+c Suco de uva|Suco; candida|cândida; Comida|feijão; Uva
+r Banana; Morango; Xixi|urina; Outra roupa|roupa colorida; Cocô; Leite; Dendê|azeite de dendê; Cigarro; Calda; Acerola; Melancia; Poeira; Gasolina; Cera; Carvão; Romã; Sopa; Cenoura; Lápis; Sabão; Piche|asfalto; Hidratante|Creme; Verniz; Tomate; Giz; Pus; Amaciante; Violeta genciana; Barbecue; Bala; Lágrima; Jamelão
mx_queima_cozinha
+c Carne; Ovo; Batata frita|batata; Pano de prato|pano; Chocolate
+r Macarrão; Pão de queijo; Torta; Hambúrguer; Peixe; Fogão; Papel; Calda; Resistência; Forma; Cabelo; Plástico; Polenta; Braço; Colher de plástico|colher de pau|colher; Cabo da panela; Miojo; Tempero; Empanado|nuggets; Luva; Toalha; Batata palha; Chaleira; Salgado; Legumes; Salsicha; Micro-ondas; Air fryer; Avental; Geleia; Torresmo; Beiju; Barriga; Fósforo; Banana; Tampa; Roupa; Casa; Guardanapo; Goiabada; Liquidificador
>r Pano de prato
mx_amassa
+c Massa de pão|Massa; Papelão; Batata; Garrafa pet|Garrafa; Cama; Fruta; Sacola|plástico; Caixa; Alho; Folha
+r Calça; Cartolina; Panela; Alumínio; Mamão; Linho; Caju; Marmitex|Marmita; Bola; Uniforme; Geladeira; Caqui; Guardanapo; Goiaba; Sanduíche; Toalha; Blusa; Porta; Rosto (depois de dormir)|Cara; Tapete; Fusca; Salgado|coxinha; Pudim; Bexiga; Dedo; Chiclete; Gravata; Portão; Presente; Manga; Lenço; Capinha; Slime; Mala; Feijão; Seda; Sofá; Chocolate; Nariz; Formiga; Cigarro; Isopor; Bombom; Pera; Caminhão; Queijo; Avião de papel; Canudo; Bolinho; Jaqueta
>r Massa de pão
mx_seca_varal
+r Carne de sol|Carne; Fralda; Peixe; Rede; Sapato; Bicho de pelúcia|Urso de pelúcia|pelúcia; Bolsa; Cinto; Toalha de mesa; Gravata; Top; Regata; Sacola|sacola plástica; Almofada; Chapéu; Capa de sofá; Bandeira; Touca; Roupa íntima; Pano; Meia-calça; Guarda-chuva; Lona; Milho; Folha|folhas; Terno; Kimono; Cropped; Papel; Fantasia; Linguiça; Perfex; Dinheiro; Sandália; Travesseiro
mx_suja_facil
+c Carro; Banheiro; Sapato; Roupa; Cozinha; Toalha de mesa|Toalha; Tela do celular|Celular; Louça|prato; Camisa; Meia|meia branca; Mesa; Calça; Lençol; Casa; Fralda; Boca; Rua
+r Porta; Lente; Fone; Bolsa; Box; Cama; Capinha; Lixeira; Copo; Brinquedo; Boné; Dente; Air fryer; Guardanapo; Pano; TV; Vestido branco|vestido de noiva|vestido; Caderno; Gato; Gola|colarinho; Quarto; Pele; Garagem; Pelúcia; Areia; Luva; Estofado; Umbigo; Orelha; Água
mx_gruda
+c Bala; Durepoxi; Macarrão; Pelo de cachorro|Pelo|cabelo; Doce; Fita isolante
+r Selo; Bicho-preguiça; Namorado|namorada; Criança; Dente; Mãe; Cera; Aranha; Catarro|meleca; Tatuagem; Pipoca no dente; Silicone; Cimento; Sujeira|gordura; Paçoca; Goma; Ex; Geladeira|ímã de geladeira; Alga; Capacete; Piolho; Papel contact; Jaca; Visgo; Papel; Mosca; Açúcar; Goiabada; Tinta; Marshmallow; Massa; Amigo; Mussarela|queijo; Língua no gelo; Papel de parede; Absorvente; Perereca|rã; Homem-Aranha; Música chiclete|música; Esmalte; Pasta de dente; Sabonete; Alfinete; Vela; Protetor solar; Miojo; Celular; Panela; Ovo
>r Pelo de cachorro
mx_espeta
+c Palito de dente|Palito; Espeto; Lápis; Caneta; Galho; Pena
+r Vidro; Arame farpado|Arame; Agulha de crochê|agulha de tricô; Brinco; Abacaxi; Dente; Unha; Chifre; Broche; Graveto; Bisturi; Espeto de churrasco|Churrasqueiro; Vampiro; Mandacaru; Estaca; Unicórnio; Pinça; Piolho; Capim; Grama; Galinha; Lacraia; Chave de fenda; Touro; Osso; Picada; Estilete; Zangão; Árvore; Espinha de peixe|espinha; Limoeiro; Furadeira; Lego; Peixe-espada; Picador de gelo; Parafuso; Barbeiro; Pinheiro; Sutiã|arame do sutiã; Punhal; Cerca; Beija-flor; Palha de aço; Ferrão; Saca-rolha; Salto alto; Bico|pica-pau
mx_encolhe
+c Camiseta|camisa; Calça jeans|Calça; Carne; Caracol; Tartaruga; Bacon; Pilha; Plástico; Casaco; Homem-Formiga; Cobertor; Elástico; Cabelo; Lua; Tatu-bola
+r Caneta; Tecido; Algodão; Rabo; Uva-passa|uva; Tomate; Espinafre; Cérebro; Batom; Tempo; Alice; Vestido; Preço; Sorvete; Coração; Lista de tarefas; Pirulito; Hambúrguer; Dívida; Metal; Bateria; Tumor; Pacote de biscoito|Biscoito; Rosto; Bife; Camarão; Cueca; Saudade; Espuma; Sapato; Tênis; Lagarta; Lesma; Frio; Garrafa; Mola; Dia; População; Dente; Bala; Medo; Autoestima; Boneco de neve; Peso; Cachorro; Cabeça; Unha; Pão; Bolo; Minhoca; Fruta; Pescoço; Cigarro; Guarda-chuva; Tapete; Rio
mx_mudanca_casa
+c Móvel|móveis; Televisão|TV; Caminhão; Carregar peso|peso; Limpeza|limpar; Embalar|empacotar; Dinheiro; desmontar; Vidro; Subir escada; Criança; Organizar|desempacotar|arrumar tudo
+r Pintura|Pintar; Vizinho; Sujeira; Rack; Computador; Eletrodoméstico; Contrato|aluguel; Achar coisas|perder coisas; Micro-ondas; montar; Chuva; Poeira; Luz|ligar a luz; Panela; Beliche; Distância; Ajuda|falta de ajuda; Coisa quebrada|quebrar algo; Procurar casa; Bagunça; Gás|Botijão de gás; Fita; Cômoda; Endereço; Motorista; Porta; Trânsito; Quebrar louça; Tapete; Carregar; Berço; Instalar; Reforma; Garagem; Descarregar; Mala; Mudar de escola
>r Limpeza
mx_gravidez
+c Bebê; Médico; Vômito; Teste de gravidez|teste; Mãe; Dor; Pai; Nome do bebê|Nome; Nove meses|9 meses; Filho; Roupinha|roupa de bebê; Amamentação|Leite; Bolsa estourada|bolsa; Alegria
+r Menstruação atrasada|menstruação; Umbigo; Medo; Feto; Grávida; Útero; Camisinha furada|camisinha; Xixi; Exame|exame de sangue; Peso|engordar; Família; Diabetes gestacional; Anestesia; Óvulo; Quarto do bebê; Ansiedade; Humor; Amor; Preocupação; Marido; Embrião; Pensão; Repouso; Espermatozoide; Fila preferencial; Foto|ensaio; Meses; Linha nigra; Depressão; Maca; Surpresa; Comer por dois; Sapato; Manchas
>r Nove meses; Amamentação
mx_entrevista_emprego
+c Roupa social|Roupa; Pergunta|perguntas; Chefe; Mentira; Mesa; Caneta; Sala; Medo; Perfeccionismo|Defeito|defeitos; Qualidades|qualidade; Cadeira; Espera|sala de espera; Recrutador|Entrevistador; Papel; Computador
+r Concorrência|candidato; Café; Água; Contrato; Fale sobre você|Falar de você; Fila; Não ser chamado|rejeição; Atraso; Trabalho; Educação; Emprego; Oportunidade; Desemprego; Formação|diploma; Conversa; Qualificação; Celular; Secretária; Dinheiro; Elogio; Camisa|camisa social; Aparência; Cinco anos|onde você se vê em 5 anos; Telefonema|ligação; Videochamada|Online; Faculdade; Idade; Crachá; Trânsito; Endereço; Escritório; Expectativa; Cumprimento; Ligaremos pra você; Maquiagem; Silêncio; Sinceridade; Pressão; Foto; Competência; Responsabilidade; Habilidade; Promessa
>r Perfeccionismo; Espera
mx_aposentado
+c Ler jornal|ler; Praça|ficar na praça; Dançar|baile; Beber; Cuidar das plantas|jardinagem; Ir ao banco|Fila; Reclamar; Descansar; Passear; Ir ao boteco|Bar; Dar comida aos pombos|pombo
+r Sinuca; Jogo do bicho|jogar na loteria; Trabalhar; Farmácia; Mercado; Falar do passado; Olhar a rua|ficar na janela; Futebol|ver futebol; Varrer a calçada; Observar obra|ver obra; Receber|receber aposentadoria; Mandar bom dia no grupo|mandar bom dia; Mexer no celular; Padaria; Visitar os filhos; Ficar em casa; Rede; Pintar; Costurar; Cochilar; Videogame; Musculação|academia; Conversar; Ouvir música; Sueca; Tomar sol; Artesanato; Ver o tempo passar; Namorar; Vôlei; Tênis; Andar de bicicleta; Remédio; Facebook; Golfe; Cantar; Missa; Criar passarinho; Dinheiro
>r Ir ao boteco
mx_primeiro_dia
+c Pessoas novas|gente nova; Chegar atrasado|Atraso; Colegas; Se perder|não achar a sala; Medo; Ficar sozinho; Sala; Errar|Erro; Falar em público|Falar; Lugar pra sentar|onde sentar; Prova; Almoço|comer sozinho; Barriga; Dormir demais|perder a hora
+r Chamada; Ansiedade; Tropeçar|cair; Material|material novo; Diretor; Olhares; Esquecer algo|esquecer; Conversar; Matemática; Aluno|alunos; Novidade; Insônia; Matéria|matéria difícil; Expectativa; Cliente; Responsabilidade; Demissão; Cabelo; Não saber nada|não saber o que fazer; Pergunta; Senha; Aparência; Sono; Saudade da mãe; Barulho; Entrar na sala|entrar na sala errada; Crush; Elevador; Lição; Dificuldade; Dar bom dia; Passar mal; Choro; Voz; Nota; Cobrança; Gaguejar; Julgamento
mx_tem_motor
+c Aspirador|aspirador de pó; Portão eletrônico|Portão; Secador; Van
+r Patinete elétrico|Patinete; Betoneira; Bomba d'água|Bomba; Máquina; Serra elétrica|serra; Triciclo; Máquina de costura; Asa-delta|paramotor; Scooter; Tanque; Kombi; Moedor; Bote; Teleférico; Guincho; Limusine; Trio elétrico; Fusca; Aquário; Ferrari; Buggy; Hélice; Depurador; Jipe; Fórmula 1; Dvd; Mobilete; Umidificador
>r Aspirador
mx_tem_espelho
+c Salão de beleza|Salão; Loja de roupa|Loja; Pó compacto|Maquiagem; Casa; Estúdio de dança|dança
+r Hospital; Câmera; Dermatologista; Estojo de maquiagem|Estojo; Joalheria; Porta; Sapataria; Museu; Avião; Balé; Closet; Necessaire; Globo de luz|globo; Loja de óculos; Escola; Parede; Palácio de Versalhes; Castelo; Caixinha de música; Vestiário; Banheira; Boate; Farmácia; Armário; Trailer; Brechó; Lavabo; Mala; Gaiola; Portaria; Garagem; Esquina; Ateliê; Navio; Kombi; Rodoviária; Supermercado; Mercado; Vidraçaria; Caixa eletrônico; Casa de festas; Trator; Porta-retrato
mx_tem_lamina
+c Barbeador|prestobarba; Depilador; Moedor|Moedor de carne
+r Fatiador|cortador de frios; Alicate; Roçadeira; Tosquiadeira; Microscópio; Tesoura de poda|podador; Espremedor; Canivete suíço; Hélice|Helicóptero; Alabarda; Serra elétrica; Florete; Colheitadeira; Persiana; Barbearia; Fragmentadora|fragmentadora de papel; Trenó; Exaustor; Cortador de legumes; Kunai
mx_tem_pedal
+c Guitarra; Van; Avião; Barco|barquinho; Tandem|bicicleta de dois lugares; Volante de videogame|volante gamer
+r Quadriciclo; Carrinho|carrinho de criança; Torneira; Velotrol|velocípede; Autoescola; Mobilete; Bicitáxi; Autorama; Tuk-tuk; Fusca; Empilhadeira; Ambulância; Amplificador; Escavadeira; Academia; Jipe; Trem; Baixo; Pia de hospital|pia; Limusine; Buggy
>r Tandem; Volante de videogame
mx_bicho_frio
+c Raposa-do-ártico|Raposa; Husky|husky siberiano|cachorro; Coruja-das-neves|Coruja; Lebre|coelho
+r Yeti; Tigre-siberiano|Tigre; Peixe; Ovelha; Tubarão|tubarão-da-groenlândia; Malamute; Cabra; Veado; Marta; Puma; Águia; Pato; Lontra; Skua; Cavalo
mx_bicho_deserto
+c Raposa-do-deserto|Raposa; Rato-canguru|Rato
+r Elefante; Tartaruga; Cavalo; Coruja; Girafa; Zebra; Aranha-camelo; Lince|caracal; Jerboa; Centopeia; Grilo; Vespa; Víbora-cornuda; Ovelha
mx_bicho_barulho
+c Passarinho|pássaro
+r Galinha-d'angola; Pombo|pomba; Cacatua; Canário; Onça; Urso; Criança; Águia; Touro; Jandaia; Zangão; Pintinho; Sagui|mico; Marreco; Uirapuru; Demônio-da-tasmânia; Mainá; Raposa; Esquilo; Guaxinim; Zebra; João-de-barro
mx_gesto_mao
+c Joinha|legal; Paz e amor|paz; Coração; bater palmas; Soco|punho; Vem cá|Chamar; Chifrinho|Rock; Pare|stop; Carinho; Aceno; Cumprimento; Rezar|Oração; Contar|número; Estalar os dedos|estalo; Dinheiro; Pedir carona|carona; Ok|okay
+r Banana|dar uma banana; Mandar beijo|Beijo; Negativo|deslike|não; Vulcano; Chifre; Tá louco|louco; Massagem; Coçar; Beliscar; Cafuné; Escrever; Me liga|Telefone; Roubar|roubo; L; Cosquinha|cócegas; Digitar; Pinça italiana|mão italiana; Desenhar; Adeus; Fome; Esperar|espera; Cala a boca; Pedir a conta|conta; Punho cerrado; Shaka; Medo; Pegar; Tocar; Abraço; Levantar a mão|Pedir a palavra; Tudo bem; Esfregar as mãos; Força; Dar a mão; Batida; Wakanda|wakanda para sempre; Socar; Arma; Segurar; Xingar
>r Estalar os dedos; Pedir carona
mx_mania
+c Mexer no celular|celular; Balançar a perna|mexer a perna; Coçar a cabeça|Coçar; Morder o lábio|Morder a boca; Limpeza|limpar; Cutucar o nariz|Tirar meleca; Atrasar; Comer|comer demais; Dormir tarde; Tomar café|café; Fofocar; Mentir; Cantar no chuveiro|cantar no banho; Reclamar; Espremer espinha; Xingar; Beber; Organização|arrumar; Comprar; Conferir se trancou a porta|verificar a porta
+r Palavrão; Tirar foto|selfie; Arrancar pele|tirar pelinha do dedo; Piscar; Lavar as mãos; Interromper os outros; Contar; Colecionar; Comer com a boca aberta|mastigar de boca aberta; Procurar coisa na geladeira|abrir a geladeira; Acordar cedo; Gastar dinheiro; Rir; Cutucar; Levar o celular pro banheiro|celular no banheiro; Mania de perseguição; Morder; Cheirar; Olhar o relógio; Balançar; Ler no banheiro; Contar passos; Superstição; TOC; Correr; Lamber os lábios; Exagerar; Falar com a boca cheia; Assistir série; Cuspir; Cantar; Jogar; Dormir abraçado; Virar a noite; Batucar|batucar na mesa; Passar a mão no rosto; Tomar banho; Clicar a caneta|Apertar botão da caneta; Perfeccionismo; Economizar; Ciúme; Julgar; Fazer barulho; Bisbilhotar
>r Cutucar o nariz
mx_xadrez
+c Relógio; Preto e branco|branco|preto; Mesa; Jogador; Torneio|Campeonato; Quadrado; Camisa xadrez|Camisa
+r Ataque; Defesa; Captura|comer peça; Grande mestre|Mestre; Praça; Raciocínio; Regra; Mate do pastor|Pastorzinho; Partida; Tecido; Aposentado; Cadeira; Prêmio; Vitória; Escola; Jogada|Movimento; Jogo|jogo de tabuleiro; Derrota; Nerd; Lógica; Diagonal; Oito por oito|64 casas; Madeira; L; Turista
>r Camisa xadrez
mx_baralho
+c Mágico|Mágica; Pife|pif-paf; Aposta|dinheiro; Bar; Sete|7; Mico
+r Trapaça|roubo; Preto; Vermelho; Amigos; Dupla; Cortar|corte; Pontos; Jogo; Dorminhoco; Copas Fora; Cartola; Dois|2; Dez|10; Três|3; Quatro|4; Escopa; Oito; Cinco; Royal straight flush; Vício; Sorte; Azar; Batida|bater; Jogador; Número|números; Sequência|Escada; Casal; Marreco|Seis marreco; Caixeta; Baccarat; Tapão; Magia
>r Mágico; Aposta
mx_sinuca
+c Caçapa|buraco; Bola branca|branca; Bola oito|bola 8; Pano verde|pano; Dinheiro; Amigos; Luva; Verde; Número|números
+r Luz|luminária; Cachaça; Jogador; Quebra; Ímpar; Par; Campeonato; Regra; Cigarro; Madeira; Vermelha; Ganhar; Música; Giz azul|Vela; Lisa|lisas; Listrada|listradas; Bolinho; Rasgar o pano; Chácara; Fumaça; Jogo; Estouro; Bêbado; Taqueira|porta-taco; Azul; Amarela; Rosa; Marrom; Sorte; Salão; Habilidade; Desafio; Perdedor paga
mx_tabuleiro_pecas
+c Dinheiro|dinheiro de brinquedo; Manual|instruções; Boneco; Carrinho|carro; Bloco de anotações|papel
+r Copo|copinho; Suporte; Arma; Navio; Figurinha; Bandeirinha; Sorte ou revés|sorte; Rei; Torre; Livro; Dragão; Adesivo; Envelope; Mapa; Máscara; Espada; Token; Dica; Cédula; Cartela; Folha; Quebra-cabeça; Trem; Saco; Palito; Personagem; Cavalo; Soldado; Pião; Pergunta; Escudo; Aplicativo; Prego; Tabela de pontos; Árvore; Baralho; Bloco; Tesouro; Peças de xadrez; Monstro
mx_ciclismo
+c Água|Garrafa de água; Sapatilha|Tênis; Bomba de ar|Bomba; Roupa|roupa de ciclismo; Joelheira; Cotoveleira; Relógio|smartwatch; Ferramenta|chave
+r Barrinha|Barra de cereal; Camisa; Gel de carboidrato|Gel; Boné; Isotônico|gatorade; Colete refletivo|colete; Toalha; Pochete; Jaqueta|corta-vento; Documento|identidade; Dinheiro; Sinalizador|pisca; Caramanhola; Legging; Kit de primeiros socorros|band-aid; Lanche|comida; Óleo; Caixinha de som|caixa de som; Câmera|gopro; Retrovisor|espelho; Refletor; Máscara; Camiseta; Tornozeleira; Power bank; bolsa de hidratação; Medidor cardíaco; Bolsinha; Mapa; Calça; Sal; Espátula; Vaselina
>r Água
mx_eleicao
+c Político; Lula; Bolsonaro; Propaganda; Mentira; Compra de voto|Dinheiro; Escola; Briga; Número
+r Voto em branco|branco; Voto nulo|nulo; Outubro; Justificativa|justificar; Comprovante; Enéas; Tiririca; Colinha|cola; PT; Povo; Carreata|Passeata; Dilma; Bandeirinha; Ditadura; Documento|identidade; Jornal; Caneta; Obrigatório; Brasília; Trump; PSDB; MDB; Ciro Gomes; Quatro anos|4 em 4 anos; Diretas Já; Palanque; Zona eleitoral|zona; Poder; Camiseta; Rua suja
>r Compra de voto
mx_semana_santa
+c Páscoa; Ovo de Páscoa|ovo; Coelho; Jejum|não comer carne; Bíblia
+r Domingo de Páscoa; Família; Malhação de Judas|malhar o Judas; Sangue; Jerusalém; Papa; Deus; Filme de Jesus|filme; Barrabás; Sepulcro|túmulo; Morte; Romanos|soldado romano; Almoço de família|almoço; Burro|jumento; Peregrinação; Torta capixaba|torta; Santo Sudário; Teatro; Folga; Azeite; Catolicismo|católico; Milagre; Camarão; Traição; Trinta moedas|30 moedas; Canjica; Doce; Abstinência; Pecado; Trânsito
mx_finados
+c Morto|mortos; Chuva; Viva|Viva - A Vida é uma Festa; Novembro; Tristeza; Igreja
+r Comida; Visita; Vaso; Rosa; parente; Fantasia; Cinza|cinzas; Frida Kahlo; Respeito; Festa; Purgatório; ancestral; Santo; Frio; Cachorro; Maquiagem; Deus; Amor; Cera; Funerária; Medo; Pintura no rosto; Colorido; Zumbi; Coruja; Fósforo; Limpeza do túmulo; Religião
mx_roma_antiga
+c Império; Legionário|Soldado; Jesus; Guerra; Itália; Fogo|incêndio; Pão e circo; Júpiter|Zeus; Senador; Cruz|crucificação; Ruínas
+r Capacete; Cavalo; Pilatos; Fórum Romano|Fórum; Números romanos; Filósofo; Deuses; Estrada; Panteão|Pantheon; Direito|direito romano; Mitologia; Traição; Águia; Gália; Cristianismo; Rio Tibre; Arco|arco de Constantino; Máximus; Vaticano; Armadura; Papa; Roma; Conquista; Moeda; Luxo; Teatro; Poder; Arquitetura
>r Júpiter
mx_segunda_guerra
+c Bomba atômica|bomba; Judeu|judeus; Avião; Soldado; Arma; Morte; Einstein; União Soviética|Rússia; Guerra; Navio; Gás|câmara de gás
+r Fascismo; Segunda guerra; Bigode; Granada; Fuzil; Brasil; Paraquedas; Fome; Metralhadora; Rádio; Sangue; Capacete; Extermínio; O Menino do Pijama Listrado; Goebbels; Medalha; Refugiado; Paris; Europa; Londres; Penicilina; Volkswagen|fusca; Mengele; Rosie; Destruição; Mein Kampf; A cobra vai fumar|Cobra fumando; Ditador; Judaísmo; Trem; Jojo Rabbit; Tratado de Versalhes; Dunkirk; Racismo; Míssil|foguete V2; Espião
mx_renascimento
+c Arte; Pintura|quadro; Galileu|galileu galilei; Ciência
+r Tinta; Pincel; Artista; Dante|dante alighieri; Literatura; Estátua; Nudez; Vênus; Livro; Reforma|martinho lutero; Cervantes|Dom Quixote; Música; Teatro; Navegações; Telescópio; Filosofia; Poesia; Século 15|século XVI; Caravaggio; Matemática; Anjo; Óleo sobre tela; Classicismo; Os Lusíadas; Romeu e Julieta; Racionalismo; Cultura; Individualismo; França; Museu; Louvre; Medicina; Rei; Luz; Beleza; Corpo humano; Escola de Atenas|a escola de atenas
mx_revolucao_industrial
+c Máquina a vapor|vapor; Trabalho infantil|criança trabalhando; Exploração; Carro; Eletricidade|Energia elétrica; Henry Ford|ford; Dinheiro
+r Motor; Pobreza; Salário; Rádio; Thomas Edison; Avião; Século XVIII|Século 18; Tecnologia; Roupa; Mulher trabalhando; Trabalho; Doença; Relógio; Fome; Consumo; Socialismo; Indústria; Desemprego; Santos Dumont; Mão de obra; Acidente; Escravidão; Fotografia; Trabalhador; Metalurgia; Máquina de costura; Engels|Friedrich Engels; Barão de Mauá; Mina|Minério|mineração; Rainha Vitória|Vitória
>r Eletricidade; Henry Ford
mx_vikings
+c Capacete|Capacete com chifre|chifre; Guerra|batalha; Mar; Nórdico; Hidromel|Cerveja; Navio; Saque|saquear; Pele|pele de urso; Série
+r Corvo; Bárbaro; Lobo; Cabelo comprido; Fogo; Gelo; Fiorde|Fjord; Loiro; Sangue; Peixe; Conquista; Erik, o Vermelho|erik; Canadá; Mitologia; Dragão; Sacrifício; Uppsala; Chifre de beber|corno; Armadura; Couro; Tesouro; Mulher guerreira|escudeira; Casa comprida; Sol da meia-noite; Festa; Vinland Saga; Fogueira; Minnesota; Fúria; Navegação; Arco e flecha; Carne; Moeda; Funeral no barco|funeral
mx_pre_historia
+c Pedra; Machado; Pele de animal|pele; Tacape|porrete; Macaco
+r Carne; T-Rex|tiranossauro; Gelo; Meteoro; Floresta; Flecha; Ferramenta; Faca; Crânio; Barba; Frio; Desenho; Escrita; Capitão Caverna; Horácio; Piteco; Darwin; Arco; Esqueleto; Museu; Vulcão; Animal; Peixe; Fruta; Sobrevivência; Cavalo; Túmulo; Lama; Lagoa Santa; Sílex
mx_grandes_navegacoes
+c Navio; Mar; Indígena; Oceano; Descobrimento; Rei; Escravidão|escravo
+r Rato; Santa Maria; Luneta; Cabo das Tormentas; Navegador; Comércio; Pinta; Niña; Atlântico; Igreja; Padre; Vento; Doença; Isabel de Castela|rainha Isabel; Dom Manuel; Bacalhau; Estrela; Açúcar; Terra plana; Jesuíta; Dom João; Holanda; Inglaterra; Europa; Constantinopla; Expedição; Sífilis; Descoberta; Calicute; Canhão; Monopólio
>r Escravidão
mx_revolucao_francesa
+c Napoleão|napoleão bonaparte; Morte; Clero|Igreja; Bandeira; Sangue; Cabeça cortada|cabeça|decapitação
+r Camponês; Revolta|Protesto; Coroa; Declaração dos Direitos do Homem e do Cidadão|declaração dos direitos do homem; Peruca; Prisão; Democracia; Guerra; Exército; Assembleia; Crise; Palácio; Revolucionário; Ditadura; Escravidão; Pobreza; Luxo; Bolo; Arma; Poder; Calendário; Soldado; Queijo; Louvre; Privilégio; Desigualdade; Dinheiro
>r Cabeça cortada
mx_brasil_colonia
+c Escravidão|escravo; Portugal|português; índio; Cabral|Pedro Álvares Cabral; Café; Igreja; Rei; Coroa
+r Tomé de Sousa|Governador-geral; Chicote; Chibata; Pero Vaz de Caminha; Catequese|catequização; Colônia; Sinhá; Mercantilismo; Feijoada; Tráfico; Missa; Padre; José de Anchieta; Bahia; Exploração; Monocultura; Tupi; Chica da Silva; Capitão do mato; Porto Seguro; Descobrimento; Feitoria; Pecuária; Canavial; Latifúndio; Oca; Mineração; Invasão; Guerra dos Emboabas; Drogas do sertão; São Vicente; Escambo; Espelho; Martim Afonso de Sousa; Marquês de Pombal; Forte
>r Cabral
mx_astecas_maias_incas
+c Calendário maia|Calendário; Templo; Deus|deuses; Fim do mundo 2012|Fim do mundo; Sangue; Indígena|índio; Lança; Colonização; Império; Serpente
+r Tribo; Máscara; Guerra; Cocar; Jogo de bola|jogo de pelota; Estátua; América; Escrita; Agricultura; Jaguar|onça; Matemática; Conquista; Ritual; Montanha; Tesouro; Arco e flecha; Flauta; Pedra; Religião; Cidade perdida; Linhas de Nazca; Varíola; Tortilha; Cerâmica; Coca|folha de coca; Escravidão; Imperador; Poncho; Colar; Cabeça; Civilização; Cancún; Prata; Exploração; Bolívia; Pintura; Floresta; Morte
>r Fim do mundo 2012
mx_neve_tem
+c Esqui|esquiar; Urso; Gorro|Touca; Patins|patinar|patinação; Neve; Pinheiro|Árvore; Foto; Lobo; Cachorro; Óculos
+r Pá; Chalé|Cabana; Hotel; Vinho; Tombo|cair; Turista; Café; Vento; Fogueira; Raposa; Criança; Hipotermia; Sal; Meia; Carro atolado|carro; Correr; Brincar; Raquete de neve; Sorvete; Alce; Iceberg; Congelar; Morte; Foca; Cavalo; snowmobile; Hóquei; Limpar a calçada; Aquecedor; Casa; Pista; Neblina; Conhaque; Chá; Gripe; Escalada|escalar; Trilha; Bobsled; Coruja; Caverna; Cobertor
mx_mangue
+c Água; Barro; Caramujo; Catador de caranguejo|catador
+r Bicho-preguiça; Pássaro; Capivara; Rato; Tartaruga; Cheiro forte|Cheiro ruim; Mar; Sapo; Uçá; Esgoto; Plantas|planta; Peixe-boi|Manati; Poluição; Bota; Palafita; Barata-d'água; Concha; Bactéria; Berbigão; Cavalo-marinho; Crustáceo; Molusco; Vegetação; Alga; Macaco; Tatu; Caiçara; Ponte; Baiacu; Mero; Jangada; Vôngole; Turu; Nordeste; Sol; Bioma; Sanguessuga
>r Catador de caranguejo
mx_planta_casa
+c Salsinha|cheiro-verde; Bambu-da-sorte|bambu; Coqueiro
+r Onze-horas; Ora-pro-nóbis; Árvore-da-felicidade; Orégano; Cravo; Copo-de-leite; Tomate; Limoeiro|limão; Trevo; Lança-de-são-jorge; Capim-limão|Capim-santo; Flor de maio; Tomilho; Peixinho; Hibisco; Musgo; Gardênia; Colar-de-pérolas; Renda-portuguesa; Iucca; Alface; Rúcula; Columéia; Ciclame; Petúnia; Planta artificial; Camomila; Feijão; Alho; Jabuticaba|jabuticabeira; Pata-de-elefante; Véu-de-noiva; Gérbera; Café-de-salão; Aspargo
>r Salsinha
mx_autoescola
+c Prova|exame; Placa|placas; Nervosismo|Medo; Reprovação|Reprovar; Freio; Dinheiro; Aula teórica|aula; Marcha; Acelerador; Cinto de segurança|cinto; Trânsito; Código de Trânsito|Lei; Pedal; Apostila; Aprovação; Deixar o carro morrer|Morrer o carro; Pista
+r Suborno|propina; Livro; Adesivo; Garagem; Computador; Estrada; Ponto|pontos; Idade|18 anos; Preferencial; Pneu; Faixa de pedestre|faixa; Bater o carro|batida; Freio de mão; Biometria|Digital; Rua; Buzina; Óculos; Provisória|permissão; Ré; Controle de embreagem; Ansiedade; Motor; Simulado; Demora; Documento; Caro|preço; Aluno; Caminhão; Lombada; Zigue-zague|slalom; Rotatória; Farol; Conversão; Hora marcada; Velocidade; Chave; Pedestre; Professor; Mecânica; Luz baixa
>r Nervosismo; Reprovação
mx_buzina
+c Motoqueiro|motoboy|moto; Lerdeza|Carro lento; Pedestre; falta de seta; Barbeiro; Acidente|Batida; Ônibus; Ciclista|bicicleta; Xingamento; Motorista no celular|Celular; Ultrapassagem; Cachorro na rua|cachorro
+r Falta de vaga|Estacionamento; Sinal verde e o carro não anda|carro parado; Uber; Pressa; Atraso; Preço da gasolina|gasolina; Cortar pela direita; Carro quebrado; Furar o sinal|furar sinal; Bêbado; Polícia; Colar na traseira; Idoso|velho; Carro na contramão|contramão; Limpador de para-brisa|limpador de vidro; Vendedor; Falta de educação; Autoescola; Furar fila; Furar a faixa; Retorno; Assalto; Pessoa atravessando fora da faixa|atravessar fora da faixa; Criança; Escola; Cancela|Trem; Zigue-zague; Sirene; Rotatória; Estrada de terra; Sol na cara|sol; Passageiro; Domingueiro; Risco no carro|arranhão; GPS errado|gps; Não dar passagem; Farol queimado; Manifestação; Falta de gasolina; Carona; Freada brusca|freada; Animal na pista; Imprudência
>r Motorista no celular
mx_carro_quebra
+c Volante; Vidro; Gasolina|falta de gasolina; Limpador de para-brisa|limpador|para-brisa; Injeção eletrônica|injeção; Combustível; Lataria; Acelerador
+r Cinto de segurança|cinto; Bomba de combustível|bomba; Superaquecimento|esquentar; Junta do cabeçote|junta; Trava elétrica|Trava; Parte elétrica|elétrica; Água; Pistão; Eixo; Luz; Filtro de ar|Filtro; Biela; Porta-malas; Barulho; Ignição; Motor de arranque|arranque; Sensor; Freio de mão; Virabrequim; Som; Válvula; Pedal; Cilindro; Parafuso; Fio; Mecânico; Vazamento; Barra de direção; Termostato; Transmissão; Capô; Lâmpada; Batida; Calibragem; Multa; Pivô; Bandeja; Turbina; Buchas
>r Limpador de para-brisa
mx_viagem_onibus
+c Dormir|sono; Lanche|Comida; Banheiro; Fone de ouvido|Fone; Enjoo|vômito; Mochila; Bebê chorando|Criança chorando; Ronco; Conversar; Trânsito; Assalto; Cheiro ruim|chulé; Pum|peido; Remédio|dramin; Poltrona|Cadeira; Acidente; Calor
+r Banheiro fedido; Vizinho chato; Chuva; Buraco; Família; Ar-condicionado; Balanço; Vontade de fazer xixi|xixi; Dinheiro; Bala|chiclete; Perna dormente; Foto; Refrigerante; Frango com farofa|Pão com ovo; Máscara; Bagunça; Café; Roupa; Jogo; Barulho; Galinha; Power bank; Pescoço; Lixo; Tablet|notebook; Baralho; Luz; Cinto; Sair do ônibus; Cansaço; Babar; Fila; Falta de sinal|sem internet; Meia; Medo; Neblina; Guarda-chuva; Bebida; Mal-estar; Poltrona quebrada; Desconforto; Turbulência; Cachorro
mx_motoboy
+c Bag|mochila; Entrega|entregar; Buzina|buzinar; Pressa|correr; Maquininha|máquina de cartão; Troco|dinheiro; Colete; Água; Empinar|dar grau; Calça; Acidente; Tocar campainha; Caixa; Corta-pipa|antena
+r Documento|carteira de motorista; Pochete; Assalto; Rua; Xingar; Óculos; Fone; Ultrapassar; Cachorro; Quebrar retrovisor|chutar retrovisor; Cadeado; Mercado Livre; Uniforme; Boné; Esperar; Joelheira; Ligar; Subir escada; Chave; Balaclava; Cansaço; Furar sinal; Código; Coragem; Escapamento; Protetor solar; Chinelo; Caneta; Refrigerante; Nota fiscal; Freio; Elástico; Desviar; Fofoca; Mandar mensagem; Greve; Flores; Cigarro; Correspondência; Manguito
>r Buzina; Pressa; Maquininha; Troco; Corta-pipa
mx_jornal_secao
+c Crime|Policial; Futebol; Obituário|Morte; Tragédia; Guerra; Entretenimento; Bancada|mesa; Empregos; Culinária|receita; William Bonner|bonner; Turismo
+r Assalto; Moda; Carros; Coluna social; Eleição; Terno; Acidente; Imóveis; Meio ambiente; Cotação; Corrupção; Datena; Enquete; Maju; Título; Agenda; Intervalo; Agronegócio; Segurança; Pesquisa; Reclamação; Telão; Vídeo; Letra; Data; Negócios; Helicóptero; Denúncia; Desaparecido; Resumo da novela; Fátima Bernardes
>r Obituário; Bancada; William Bonner
mx_radio
+c Futebol|jogo; Carro; Pilha; Voz; Programa; Fone; Entrevista; Volume; Botão; Promoção|Sorteio; Fofoca; Oração|igreja; Ondas; Som; Hora certa|horas
+r Telefone; Programa de humor|pânico; Transmissão; Horóscopo; Avô|vô; Relógio; Pagode; Band; Radionovela|Novela; Caixa de som; Mix; Guerra; Jornal; Taxista|Táxi; Celular; Bluetooth; Polícia; Antigo; Globo; Pedido de música|Pedir música; Clássico; Nativa; Padre; Obra; Pirata; Queen|radio ga ga; Walkman; Fita; Tomada; Satélite; Barbearia; Piada; Nossa Rádio; Energia 97; Quadro; Funk; Boa noite; Futebol no rádio; Copa; Paradas; Horário eleitoral; Repórter; Osmar Santos
mx_propaganda
+c Refrigerante|Coca-Cola; Família; Comida; Hambúrguer|McDonald's; Roupa; Sabão em pó|sabão; Música; Casas Bahia; Mercado; Loja; Jogo|bet|aposta; Maquiagem|cosmético; Brinquedo; Creme|hidratante
+r Futebol; Neymar; Absorvente; Ivete Sangalo; Gillette|barbeador; Produto de limpeza; Casa; Cabelo|cabelo bonito; Internet|vivo|claro; Viagem; Rodrigo Faro; Mentira; Cartão de crédito|Cartão; Faculdade; Azeite; Iogurte; Café; Tênis; Magazine Luiza; Filme; Móvel; Colchão; Havaianas; Churrasco; Bebida; Aplicativo; Emagrecedor|emagrecer; Supermercado; Panela; Pizza; Itaú; Guaraná; Boticário; Consórcio; Óculos; Skol; Biscoito; Carlos Moreno; Leite; Curso; Dinheiro; Protetor solar; Felicidade; Site; iFood; Novela; Luciano Huck; Imóvel; Fogão; Papel higiênico; Joia; Tigrinho; Friboi; Colgate; Dona de casa; Ovo de Páscoa; Presente
>r Refrigerante; Hambúrguer; Sabão em pó; Maquiagem
mx_canteiro_obra
+c Trator; Balde; Rádio|música; Serrote|Serra; Vergalhão|Ferro; Placa; Cano; Água
+r Café; Fio; Corda; Colete; Óculos; Buraco; Gesso; Lixa; Carriola; Cerveja; Desempenadeira; Vidro; Assobio|cantada; Peneira; Muro; Prego enferrujado; Fita zebrada|Fita; Rolo; Terra; Picareta; Porta; Mosquito; Talhadeira; Gerador; Alicate; Cobertura; Bebedouro; Segurança; Elevador; Chapéu; Cachaça; Sol; Extensão; Rolo compressor; Parede; Suor; Cachorro; Cigarro; Protetor auricular|Protetor de ouvido; Lápis
>r Rádio; Vergalhão
mx_banca_feira
+c Olha a laranja|laranja; Moça bonita não paga|moça bonita não paga, mas também não leva; Olha a banana|banana; Barato|tá barato; Três por dez|3 por 10; Leva dois e paga um|leve 3 pague 2; Pode provar|pode experimentar; Olha o peixe|peixe; Olha a melancia|melancia; Olha o tomate|Tomate; Dona Maria; Tá acabando|acabou
+r Olha o abacaxi|abacaxi; Vem cá|vem aqui; Aproveita|aproveita que tá acabando; Madame; Docinho|é doce; Desconto; Xepa|olha a xepa; Tá docinho; Olha a uva; Limão; Manga; Morango; Quanto custa; Pix|Aceita Pix; Pode escolher|escolhe aí; Vai querer o quê|vai levar; Olha o ovo|ovo; Maçã; Verdura; Olha a feira; Bonita|Linda; Meu amor; Mais barato que na feira ao lado; Leva mais um; Direto da roça; Faço mais barato; Amigo|amigão; Vai acabar; Tem troco; Mamão; Qualidade; Olha o milho|milho; É de graça; Bacia|é um real a bacia; Abacate; Freguesia; Caju; Alho|Olha o alho; Pechincha; Olha a pamonha|pamonha; Tá na mão; Tangerina|mexerica
>r Três por dez
mx_fruta_brasil
+r Baru; Cajá-manga; Cajarana; Dendê; Cabeludinha; Feijoa; Trapiá; Pinhão; Lobeira
mx_fruta_verao
+c Tangerina|mexerica; Maçã
+r Pera; Jambo; Mangostão; Rambutan; Physalis; Cacau; Toranja; Caqui
mx_marca_virou_nome
+c Guaraná; Pirex; Ping-pong; Netflix; Photoshop
+r Insulfilm; Chandelle; Caterpillar; Rímel; Coca-Cola; iPhone; Playstation; Zíper; Cândida; Durepoxi; Perfex; Omo; Maggi; Knorr; Chapstick; Sedex; Outdoor; Cheetos; Nutella; Pilot; Playmobil; Bis; Red Bull; Gelol; Neosaldina; Chamex; Bamba; Melissa; Ray-Ban; Kibon; Tic Tac; Pampers; Eucatex; Eternit; GoPro; Vaselina; Jeep|Jipe; Thermos; Hoover; Tele Sena; Minancora; Papel Contact; Cola Tenaz|tenaz; Pritt; OB; Kinder Ovo; Panco; Scotch; Pepsi; Ajinomoto; Rivotril; Viagra; Nugget

# ---- 27/12: refino. Respostas muito conhecidas que estavam MÍTICAS ou LENDÁRIAS (e virariam ULTRA)
am_filme
>r O Amor É Cego
>e Velocidade Máxima 2; Profissão de Risco; Elektra; Okja
am_nome
>c Ronaldo; Rosa; Rosana
>r Rubens; Ezequiel; Clóvis; Valdemar; Teodoro
>e Severina; Jurema; Berenice; Clotilde; Filomena; Genoveva; Nair; Jacinto; Juvenal; Ravi; Eulália; Pascoal; Napoleão
am_persfilme
>r Chimoltrufia; Chapeleiro Louco; Wendy
>e Davos; Gambit; David; Gary; Charlie Wheeler; Doutor Chapatin; Chompiras; Gavião Negro
am_persdesenho
>r Frankenstein Jr.; Ivysaur
>e Metapod; Frank; Frollo
am_seriedesenho
>r Seinfeld; Loki; Invencível; O Conto da Aia; The Bear; Beavis e Butt-Head; Pepe Legal; Capitão Caverna; Cocoricó; Mad Men; Recreio; Rome; Leão da Montanha
>e Castlevania; Sense8; Community; Parks and Recreation; Coisa Mais Linda; Berserk; Peacemaker; Vinland Saga; Violet Evergarden; Irmandade; Carmen Sandiego; Ranma 1/2; Ben 10: Força Alienígena; Ben 10: Omniverse; Parasyte; Gintama; Samurai Champloo
am_presente
>r Vara de pescar; Gorro; Pantufa; Action figure; Tabuleiro de xadrez
>e Pipoqueira; Box de livros; Globo terrestre; Aspirador robô; Vitrola; Broche
am_hobby
>r Aprender idiomas; Arco e flecha
>e Tiro esportivo; Tapeçaria
am_lugar
>r Fliperama; Feira de artesanato
>e Funilaria; Abadia; Silo
am_materia
>r Engenharia Biomédica; Engenharia de Materiais
>e Engenharia Nuclear; Engenharia Têxtil; Engenharia de Minas; Mandarim; Engenharia Metalúrgica; Arquivologia
am_comida
>r Pescada
>e Peixada
am_vestir
>r Canga
am_rua
>e Cata-vento; Relógio de sol
am_viagem
>r Talheres; Chapeleira; Remédio de enjoo
>e Tampão de ouvido; Roteador portátil
am_sentimento
>r Despeito
am_jogo
>r Futebol de rua
am_superpoder
>r Viajar entre dimensões; Controlar sonhos
>e Radiação
bebidas
>r Caipisaquê
bi_faunabr
>r Traíra; Calango; Pintassilgo; Graúna
>e Saracura; Jararacuçu; Cascudo; Caninana; Bicudo; Jandaia
bi_flores
>e Muscari
bi_zoo
>r Axolote; Pangolim
capitais
>r Vaduz
>e Bloemfontein
ci_nutrientes
>r Amido; Cloro
ci_medicos
>r Alfred Adler
ci_microorganismos
>r Vírus da varíola
ci_unidades
>r Coulomb; Acre; Minuto de arco
>e Psi; Curie; Ângström
ci_plantasmed
>r Arruda; Anis-estrelado
cm_cafedamanha
>r Açaí na tigela; Mingau de aveia; Café da manhã inglês
>e Pão de fermentação natural
cm_boteco
>r Kibe frito; Pé de porco
cm_mineira
>r Café com biscoito
cm_pastel
>r Carne com cheddar; Costela com catupiry; Carne de sol com queijo coalho
cm_feijoada
>r Caldinho de feijão; Costelinha defumada
cm_junina
>r Caldinho de feijão
>e Pudim de milho
cm_festainfantil
>c Pão de queijo mini
cm_biscoito
>r Biscoito Champagne
cm_cortecarne
>e Picanha suína
co_brinquedos
>r Power Rangers; Pokébola; Boneca Baby Alive
>e Carrinho de corda; Pense Bem
co_brincadeiras
>r Bafo; Bobinho; Corrida de três pernas
>e Bilboquê; Pera, uva, maçã ou salada mista; Pular sela; Carrinho de mão
co_bolsa
>c Carregador portátil; Cartão de ônibus
>r Carteira de motorista; Cabo USB; Cartão de vacina; Prendedor de cabelo
co_barulho
>r Betoneira; Bate-estaca; Bem-te-vi
co_amarelo
>r Pêssego em calda; Colete refletivo; Placa de advertência
co_casamento
>r Chá de panela; Chinelo para os convidados; Celebrante
>e Porta-alianças; Bolo de andares; Pulseira neon; Casadinho; Cauda do vestido
co_praia
>r Caiaque; Balde e pá; Pá de areia; Boia de braço; Boia de unicórnio; Bote inflável; Parafina
>e Peixinho de brinquedo; Carrinho de praia; Capinha à prova d'água; Câmera à prova d'água
co_redondo
>r Bola de boliche; Bola de bilhar; Bolinha de pingue-pongue
co_saladeaula
>c Apontador
>r Cartolina; Lancheira; Lousa digital; Avental; Alfabeto na parede
>e Cantinho da leitura
co_salao
>r Cadeira de barbeiro; Pó de talco
>e Cauterização; Cuba de manicure
co_vendepraia
>r Algodão-doce; Caldo de cana; Chinelo
>e Colar de concha
co_verde
>r Android
co_vermelho
>r Carne crua; Pokébola (parte de cima)
co_formas
>r Pentagrama
co_maquiagem
>r Base líquida; Batom cremoso; Lápis branco
co_acessorios
>r Pulseira de miçanga; Pulseira da amizade; Pingente de coração
co_pecascarro
>e Parafuso de roda; Para-sol
co_farmacia
>r Cinta
co_jardim
>e Aspersor; Composteira
cozinha
>c Fritadeira
>r Filtro de barro
>e Cortador de ovo
cu_desenhos
>r Capitão Caverna; Beavis e Butt-Head; Pepe Legal; Os Pinguins de Madagascar; Tutubarão; Big Mouth; Os Substitutos
>e Bob's Burgers; Castlevania; Space Ghost; Carmen Sandiego; Bob Zoom; Silverhawks; Trollhunters; O Príncipe Dragão
cu_novelas
>e Brida; Araponga; Deus Nos Acuda; Bang Bang; Feijão Maravilha; Tocaia Grande
constelacoes
>r Peixe Voador; Leão Menor
disney
>r Madame Min; Medusa
docesbr
>e Puxa-puxa
es_atletasbr
>e Alan Fonteles; Ana Sátila
es_craques
>c Kluivert
>r Gordon Banks; Kempes; Recoba; Redondo; Caniggia; Larsson; Koeman; Boban; Laudrup; Gascoigne; Desailly; Blanc; Barthez; Davids; Verón; Lineker; Cech; Paolo Rossi; Petit; Makélélé; Keane; Bobby Moore; Kanu; Papin
>e Passarella; Park Ji-sung; Milla; Riva; Rivera; Meazza; Kubala; Kocsis; Ghiggia; Gento; Litmanen; Kopa; Matthews; Prosinečki; Boniek; Lato; Krol
es_esporte
>e Skeleton; Softbol; Footgolf; Sambo; Sepaktakraw
es_objetos
>r Trave de equilíbrio; Pedra de curling
>e Tee
es_tenistas
>r Anna Kournikova; Arthur Ashe
>e Althea Gibson
es_timesbr
>e ASA; Anápolis; Aparecidense
es_timeseuropa
>r Boavista; Burnley; Colônia; PAOK
>e Belenenses; Brest; Blackburn Rovers; Bodø/Glimt; Marítimo; Metz; Malmö; Brescia; Nuremberg; Partizan
es_pilotosf1
>e Alexander Wurz; Antonio Giovinazzi
eua
>r Montana; Maine
f1
>e John Surtees; Jochen Rindt
friends
>e Joanna
ge_asia
>r Palestina
>e Uzbequistão; Turcomenistão
ge_letrabc
>r Cidade do Vaticano; Cingapura
ge_nomecomposto
>r Irlanda do Norte
ge_rei
>r Irlanda do Norte
>e Belize
ge_bandsollua
>r Groenlândia
ge_roma
>r Cinecittà
gk_mario
>r Penguin
>e Boom Boom; Lanky Kong
harrypotter
>r Godrico Gryffindor
herois
>r Mutano
maravilhas
>r Mausoléu de Halicarnasso
moveis
>r Bufê
mpb
>e Taiguara
mu_anos2000
>r Kesha
>e KT Tunstall
mu_divas
>r Cyndi Lauper; Carly Rae Jepsen
mu_metal
>r DragonForce
>e Slaughter to Prevail
mu_popmasc
>r James Blunt; Jamiroquai; Joji
mu_rapbr
>e Rapadura
mu_sertanejo
>r Léo Magalhães
mu_reggae
>e Skatalites
mu_punk
>e Refused
mx_acalma
>c Água
>r Remédio; Calmante
mx_animal_famoso
>c Doraemon; Donkey Kong
>r Fuleco; Diddy Kong; Chester Cheetah; Rocinante; Coelhinho da Duracell; Leão do Imposto de Renda; Amy Rose; Pongo; Rabicó; Misha
>e Leão da Metro; Naranjito; Perdita; Panchito; Petrie; Pompompurin; Pochacco; Trix Rabbit; Toucan Sam; Nesquik; Max; Ratchet; Daxter; Smokey Bear; Duck Hunt Dog
mx_anos2000
>c Lula
>r 11 de setembro; Webcam; Bug do milênio; Gripe suína; Emoticon
>e Tô ocupado; Nudge
mx_anos80
>r Caverna do Dragão; Chacrinha; Bozo; Transformers; Piquet; Copa de 82
mx_anos90
>c Barbie
>r Collor; Bolinha de gude; Pião; Polly Pocket; Topo Gigio; Conga
mx_apelido_br
>r Paulista; Russo; Barbudo; Pretinho; Dentinho
mx_apelido_time
>r Lobo; Expresso da Vitória; Máquina Tricolor
>e Academia (Palmeiras); Diabo Rubro; Mequinha
mx_arma_medieval
>r Arcabuz
mx_arqueologo
>r Chicote
mx_artista_anos60_70_intl
>e Kraftwerk; Al Green; Commodores; Bill Withers; Parliament; Smokey Robinson
mx_artista_anos80_intl
>r Paul McCartney; Bee Gees; Donna Summer; Diana Ross; Peter Gabriel; Michael Bolton
>e Kool & the Gang; Kate Bush; Bobby Brown; Bobby McFerrin; Milli Vanilli; Dead or Alive
mx_artista_anos90_intl
>r Aaliyah; R. Kelly; Gloria Estefan
>e The Corrs; All Saints; Geri Halliwell
mx_artista_br_anos2000
>r Raimundos; Paralamas do Sucesso; Biquini Cavadão; Pato Fu; Rosa de Saron
>e Mallu Magalhães; Cansei de Ser Sexy; Chico César; Bonde do Rolê
mx_artista_br_anos80_90
>c Cássia Eller; Claudinho & Buchecha; Marisa Monte
>r Latino; Mara Maravilha; Mastruz com Leite; Reginaldo Rossi; Léo Jaime; MC Marcinho; Camisa de Vênus; Guilherme Arantes; Rionegro & Solimões; Ratos de Porão
>e Leci Brandão; Byafra; Rosanah; Banana Split
mx_artista_br_pop_atual
>c Michel Teló
>r Lucas Lucco; Murilo Huff; Priscilla Alcantara; Mano Walter
>e Mallu Magalhães; Luan Pereira
mx_atacante_famoso
>c Antoine Griezmann; Alexandre Pato
>r Germán Cano; Alexander Isak; Leandro Damião; Ricardo Oliveira; Roger Milla
>e Luizão; Roque Santa Cruz; Gerard Moreno; Aritz Aduriz; França
mx_ator_brasileiro
>r Rafa Vitti; Rodrigo Simas
>e Renato Góes; Jayme Matarazzo; Raphael Logam
mx_ator_hollywood
>r Danny DeVito; Danny Glover; Michael Caine; Christoph Waltz; Mads Mikkelsen; Jeff Goldblum; Chris Pine; Sebastian Stan; Anthony Mackie; Taylor Lautner; Tom Felton; Ralph Fiennes; Jensen Ackles; Jamie Dornan; John Goodman; Steve Buscemi; Bill Skarsgård; Cuba Gooding Jr.
>e Alexander Skarsgård; Jim Caviezel; Billy Bob Thornton
mx_atriz_brasileira
>r Maitê Proença; Claudia Abreu; Carol Castro; Cristiana Oliveira
>e Bete Mendes; Adriana Birolli
mx_atriz_hollywood
>r Meg Ryan; Emma Roberts; Christina Ricci; Carmen Electra; Sarah Michelle Gellar; Alicia Silverstone; Melanie Griffith
>e Geena Davis; Gillian Anderson; Molly Ringwald; Jennifer Love Hewitt; Kathleen Turner; Andie MacDowell; Mena Suvari; Jenna Coleman
mx_azul
>e Gruta Azul; Buraco Azul
mx_balada
>e Rouquidão; Vizinho reclamando
mx_barco
>r Navio-fantasma
>e Couraçado
mx_biblia_algo
>c Anjo; Profeta; Jerusalém
>r Satanás; Monte Sinai; Arcanjo Miguel
mx_branco
>r Santorini; Merengue; Lençóis Maranhenses; Moby Dick; Mozarela de búfala; Leite de magnésia
mx_camelo
>r Chaveiro; Cadeado; Benjamim
>e Pulseira de silicone
mx_caminhoneiro
>r Pátio; Doca; Descarregar; Chapa; Comboio; Pé na estrada; Pedro e Bino; Optimus Prime
mx_cantor_mpb
>r Elza Soares; Cauby Peixoto; Emílio Santiago; Ed Motta; Agnaldo Timóteo
>e Moreno Veloso; Luedji Luna
mx_casa_br
>c Pão; Sal; Farinha; Cebola; Biscoito
>r Goiabada; Tempero pronto
mx_chapeu
>e Coroa papal; Chapéu de padre
mx_chef
>r Bela Gil
>e Dalton Rangel
mx_cidade_grande
>c Praça
>r Estátua; Monumento; Catedral; Patrimônio histórico
mx_ciencia_conceito
>r Rocha; Mineral; Erosão
mx_cinza
>r Dia chuvoso; Tristeza
mx_clash
>r Príncipe Sombrio; Carrinho de Canhão
mx_coleciona
>r Bicicleta; Brinquedo do McLanche; Crachá; Pulseira de evento; Boleto
mx_comediante_intl
>r Danny DeVito; Steve Harvey; Joe Rogan; Shawn Wayans; Damon Wayans
>e Johnny Carson; Jacques Tati; Andy Kaufman; Gad Elmaleh
mx_comida_milho
>r Polenta mole; Pipoca caramelizada; Canjiquinha
mx_comprido
>r Papel higiênico; Cachecol; Rapunzel; Tapete vermelho; Pinóquio; Véu
>e Inverno; Pergaminho
mx_copa_mundo
>c Marta
>r Copa feminina; Figurinha repetida; Figurinha brilhante; Copa de 2026; Bafo
mx_cresce
>r Hulk; Alice (no País das Maravilhas); Pé de feijão (João); Panetone; Broto de feijão; Clifford, o Gigante Cão Vermelho
>e Gremlins
mx_delegacia_tribunal
>r Capacete; Escudo; Solitária; Cela coletiva
>e Advogado de porta de cadeia
mx_diretor
>e José Mojica Marins; Jean Renoir; Alejandro Jodorowsky; Lucrecia Martel; Jacques Tati
mx_dupla
>r Batman e Coringa; Simone & Simaria; Bruninho & Davi; Milionário & José Rico; Munhoz & Mariano; Rio Negro & Solimões; Tonico & Tinoco; Tom & Vinicius; Thaeme & Thiago; Marco Antônio e Cleópatra
>e Pena Branca & Xavantinho; Sá & Guarabyra; Páris e Helena
mx_elogio
>c Divertido; Humilde; Companheiro; Parceiro
>r Original; Autêntico; Animado
mx_engorda
>r Rabanada; Comida de vó
mx_enorme
>r Telão; Ego; Saudade; Amor de mãe; Fila do INSS
>e TV de 85 polegadas
mx_estadio
>e Stade Vélodrome; Almeidão; Albertão
mx_estimacao
>r Camaleão
mx_estrada_ve
>r Ciclista; Mochileiro; Cavalo solto; Procissão
>e Plaquinha de vende-se
mx_estudio_tv
>r Drone; Câmera de celular; Spot
mx_extensao
>r MIDI; M4A
mx_fabrica_tem
>e Oompa-Loompa
mx_fantasia
>r Chaves; Chiquinha; Seu Madruga; Coelho da Páscoa; Pennywise; Chucky; Mortícia; Árvore de Natal; Abacaxi; Saci; Maria Antonieta
>e Bate-bola
mx_faz_bem
>r Massagem; Sauna
mx_fazenda_coisa
>r Tanque de peixe
mx_figura_linguagem
>r Alegoria
mx_filme_acao
>r Robocop; Rambo II
>e Aliens, o Resgate; Comando Delta; Contagem Regressiva; Missing in Action; Corrida contra o Tempo
mx_filme_anos2000
>r Cazuza; Meu Nome Não É Johnny
>e Ensaio sobre a Cegueira; Zuzu Angel
mx_filme_animacao_outros
>r Sing 2; Patos!
mx_filme_astros_hollywood
>r O Espanta Tubarões; Bright; Missão: Impossível – Acerto de Contas; Missão: Impossível – O Acerto Final; Missão: Impossível – Efeito Fallout; Missão: Impossível – Nação Secreta; Missão: Impossível – Protocolo Fantasma
mx_filme_classico_hollywood
>c Bambi; Dumbo; Pinóquio; Peter Pan; Cinderela; Branca de Neve e os Sete Anões; Alice no País das Maravilhas; A Bela Adormecida; Mogli: O Menino Lobo; A Dama e o Vagabundo
>r O Corcunda de Notre Dame
>e Moscou contra 007; O Cantor de Jazz; Doze Condenados
mx_filme_comedia
>r O Pai da Noiva; Corra que a Polícia Vem Aí 2
>e Tootsie; Top Secret!; A Primeira Noite de um Homem; O Clube dos Cafajestes
mx_filme_grandes_diretores
>r Perdido em Marte; Prometheus; Gladiador 2; Alien: Covenant; O Gângster
>e Até o Limite da Honra; Todo o Dinheiro do Mundo; Um Bom Ano
mx_filme_guerra
>r Casablanca
mx_filme_livro
>r O Conde de Monte Cristo; Emma; Dom Casmurro; O Primo Basílio
>e O Cheiro do Ralo; Estômago
mx_floresta
>c Pinheiro; Palmeira
>r Bruxa; Fada; Bambu; Mata Atlântica; Pé-Grande; Castanheira
mx_formula1
>c Carro de corrida
>r Kart; Fórmula E
mx_fragil
>r Origami
mx_frances_br
>r Maionese; Quiche; Vinagrete; Gratinar; Flambar; Bechamel
mx_funcao_celular
>r Localizar meu celular
mx_gamer
>r Mãe chamando pra jantar
mx_garagem_tem
>e Startup (começou na garagem); Brechó de garagem
mx_giria_internet
>r Sinistro; Suave; Gen Z; Hétero top; Glow up; Shade; Spill the tea
>e Girl dinner
mx_grita
>c Achei; Aqui; Acertou; Presente
>r Próximo; Perdi; Cadê; Senha
mx_guerra_fria
>e Guerra do Yom Kippur; Crise de Suez
mx_halloween
>r Mão de zumbi
>e Mortalha
mx_higiene
>c Esmalte
>r Saboneteira; Escova de dente elétrica; Nécessaire; Tapete de banheiro; Bálsamo labial; Copo de escova
>e Aparador de pelos de nariz; Limpador de ouvido; Pedra de alúmen
mx_ilha_tropical
>r Jamaica; Moana; Lilo & Stitch; Aruba
mx_infancia_br
>r Coelho da Páscoa; Cosme e Damião; Caderno de perguntas
>e Caderno de capa dura
mx_ingles_br
>c Bye; Sorry; Baby
>r Stalker; Fail; Budget; Briefing; Mood; Flat; Shade
mx_ingrediente_bolo
>r Corante; Cream cheese; Açúcar mascavo; Açúcar demerara; Açúcar de confeiteiro; Cravo; Confeito; Melado; Chia; Matcha; Glucose de milho
>e Goma xantana; Lavanda; Cardamomo; Cremor tártaro
mx_interior
>r Benzedeira; Bêbado da cidade; Parteira; Doido da cidade; Rezadeira
mx_italiano_conhecida
>r Porca miseria; Pronto; Che bello; Forza; Scusi
>e Ma che; Che cosa
mx_jogador_asia_eua
>e Shinji Ono; Yasuhito Endo
mx_jogador_atletico_madrid
>r Thiago Almada; Alex Baena
>e Johnny Cardoso; Ademola Lookman; Matteo Ruggeri; Dávid Hancko
mx_jogador_barcelona
>r Agüero; Aubameyang; Memphis; Braithwaite; Adama Traoré; Gündoğan; Christensen; Marcos Alonso
mx_jogador_bayern
>e Brian Laudrup; Jean-Marie Pfaff
mx_jogador_benfica_porto
>r Ricardo Quaresma; Rui Patrício; João Palhinha
>e Rabah Madjer; Domingos Paciência; Juary
mx_jogador_boca_river
>r Marcos Acuña
>e Sebastián Villa; Wilmar Barrios; Nahitan Nández
mx_jogador_dortmund_ajax
>r Matthijs de Ligt; Antony; André Onana; Ryan Gravenberch; Sébastien Haller; Jurriën Timber; Mohammed Kudus
>e Steven Bergwijn; Jan Vertonghen; Jorrel Hato; Arkadiusz Milik; Maarten Stekelenburg; John Heitinga
mx_jogador_espanhol
>r Javi Martínez; Joan Capdevila; Mikel Arteta; Jesé
>e David Albelda; Diego Tristán; Aritz Aduriz
mx_jogador_flamengo
>r Gonzalo Plata
mx_jogador_frances
>r Dimitri Payet; André-Pierre Gignac
>e Alou Diarra; Mickaël Landreau
mx_jogador_holandes
>r Donny van de Beek; Marten de Roon; Mark Flekken
>e Justin Bijlow; Mats Wieffer
mx_jogador_ingles
>r Andy Cole; Gareth Southgate; Jack Charlton
>e Paul Ince
mx_jogador_italiano
>r Antonio Conte; Stephan El Shaarawy; Manuel Locatelli; Alessandro Florenzi; Federico Bernardeschi; Francesco Acerbi; Cesare Maldini; Salvatore Sirigu
>e Alessio Romagnoli
mx_jogador_inter_milao
>e Daniel Passarella
mx_jogador_juventus
>e Angelo Peruzzi; Marcelo Salas; Moreno Torricelli
mx_jogador_man_city
>r Rayan Cherki; Jadon Sancho
>e James Trafford; Martín Demichelis; Javi García
mx_jogador_man_united
>r Michael Owen; Bastian Schweinsteiger; Marouane Fellaini; Ashley Young; Phil Jones; Ander Herrera; Daley Blind
>e Mikaël Silvestre; Morgan Schneiderlin
mx_jogador_milan
>r Paolo Rossi
>e Demetrio Albertini; Jean-Pierre Papin; Brian Laudrup
mx_jogador_napoli_roma
>r Pedro
>e Dejan Stanković; Antonio Candreva; Angelo Peruzzi
mx_jogador_nba_classicos
>r Leandrinho; Kemba Walker; Josh Giddey; Jordan Clarkson; Lauri Markkanen; Bill Walton
>e Jae Crowder; Kendrick Perkins; Jeff Green; Robert Williams
mx_jogador_nfl
>r Cairo Santos; Jason Kelce; Julian Edelman; Colin Kaepernick; Tim Tebow
>e Bo Jackson; Bart Starr; Marcus Mariota; Marshall Faulk
mx_jogador_tottenham
>e Giovani dos Santos; Radu Drăgușin
mx_jogador_valencia_sevilla
>r Antony; Marcos Assunção; Ricardo Oliveira
>e Marc Bartra; Rubén Castro
mx_jogador_africano
>r Mohammed Kudus; Antoine Semenyo; Mehdi Benatia
>e Stephen Appiah; Samuel Kuffour
mx_jogador_alemao
>e Jens Nowotny; Max Kruse; Marcell Jansen; Thomas Hitzlsperger; Jens Jeremies
mx_jogador_latino
>e Edwin Cardona; Joel Campbell; Josef Martínez
mx_jogador_psg
>e Jérôme Rothen
mx_jogadora
>r Linda Caicedo; Asisat Oshoala; Christine Sinclair; Lieke Martens
>e Melchie Dumornay; Claudia Pina; Mayra Ramírez; Lotta Schelin
mx_jogo_celular
>c Campo Minado
>r Plague Inc.; Fallout Shelter; Diablo Immortal; Tibia Mobile; Ragnarok Mobile
>e The Room; Reigns; Florence; Dead Trigger; Dumb Ways to Die; Tiny Wings; MU Origin
mx_jogo_nintendo
>r Super Mario Kart; Luigi's Mansion 3; Metroid Prime 4; Super Mario Land; Star Fox
>e Perfect Dark; Mario Paint; Super Mario Bros. 35; Secret of Mana; Mother 3
mx_jogo_pc_xbox
>r Spore; Second Life; Destiny 2; Splinter Cell; Smite; Deadlock
>e Satisfactory; Stellaris
mx_jogo_plataforma_aventura
>r Stray; Black Myth: Wukong; Stellar Blade; Control
>e Child of Light; Biomutant
mx_jogo_playstation
>c God of War Ragnarök
mx_jogo_retro
>r Sim City
>e Arkanoid; Paperboy
mx_jogo_esporte
>e Score! Hero; Rematch; Retro Bowl
mx_lanche
>e Sanduíche de pastrami; Sloppy joe
mx_latim
>r Déficit; Superávit; Veto; Hábitat
mx_lembra_brasil
>r Saudade; Vôlei de praia; Futevôlei; Embraer; Niemeyer; Nubank; Vale; Moto-táxi; Jiu-jitsu brasileiro
mx_lembra_eua
>r Pepsi; Boné; Jeans; Moletom de faculdade; Marshmallow na fogueira
>e Iced tea; S'more
mx_lembra_rio
>r Cabo Frio; Ilha Grande; Paquetá; Arraial do Cabo
mx_lembra_sp
>r Frio e calor no mesmo dia
>e Shopping Iguatemi
mx_lembrancinha_viagem
>r Mickey; Orelhas de Mickey; Bronzeado; Varinha do Harry Potter; Saudade; Lego temático
mx_lenda_urbana
>r Holandês Voador; Mão Peluda; Llorona
>e Mary Celeste
mx_lider_mundial_atual
>r Mahmoud Ahmadinejad; Mark Rutte; Sanna Marin; Scott Morrison
>e Masoud Pezeshkian; Malcolm Turnbull; Muhammadu Buhari
mx_ligado_bbb
>r Verão; Janeiro a abril; Noite de terça; Noite de domingo
mx_ligado_hiphop
>r Microfone aberto
mx_ligado_novela
>r Final ruim; Galã de novela
mx_ligado_rock
>r Hard Rock Cafe; Les Paul
mx_livro
>e Menino de Engenho; Cândido; A Montanha Mágica; Mrs. Dalloway
mx_lol
>r Shen; Shyvana; Syndra; Kalista; Aurelion Sol; Smolder; Skarner
mx_madeira
>r Berimbau; Baú
mx_mago_usa
>r Dementador
mx_marca_br
>r Raia; Drogaria São Paulo
mx_marrom
>r Caramelo; Cacau; Bronze; Cobre; Cappuccino; Mogno; Tamarindo
>e Cupuaçu
mx_medalhista
>r Thiago Pereira; Janeth; Bruno Fratus
>e Bruno Prada; Adrianinha; Tetsuo Okamoto
mx_meia_famoso
>c Falcão
>r Felipe Melo; Juninho Pernambucano; Petković; Conca; César Sampaio; Fabián Ruiz; João Gomes; Juninho Paulista; Clodoaldo
>e Josué; Pita
mx_meme_br
>r Chiquinha; Professor Girafales; Barril; Babu Santana; Tô de boa; Tirulipa (meme); Pato amarelo da Fiesp; Thelminha; Paçoca do Sílvio Santos
>e Corta pra mim; Profissão perigo; Bebeto e o neném
mx_minusculo
>r Brigadeiro; Bombom; Coxinha de festa
>e Cupcake mini
mx_modelo_carro
>r Escort XR3; Karmann Ghia; Corsa Wind; Courier; Opala SS; Maverick GT; Kadett GSi
>e Santa Matilde SM 4.1; Coupé; Puma AMV
mx_montanha_tem
>r Lava; Cratera
mx_museu_tem
>r Davi
mx_musica_anos2010_intl
>r Without Me; Dangerous Woman; Drag Me Down; Problem; Psycho; Jealous; Shotgun; Cake by the Ocean; Dear Future Husband; Hymn for the Weekend
mx_musica_anos70_intl
>r I Want You Back; I'll Be There; Roxanne; Wuthering Heights
>e Summer Nights; Seasons in the Sun; Dancing Machine; Wild Horses; Rock the Boat
mx_musica_anos80_intl
>r Take My Breath Away; We Are the World; London Calling; Danger Zone
>e Don't Dream It's Over; Wanted Dead or Alive; Do They Know It's Christmas?; Ebony and Ivory; Love Is a Battlefield; Hit Me with Your Best Shot; Lovesong; Bad Medicine; Easy Lover
mx_musica_anos90_intl
>r I'll Be Missing You; Bailamos; Say My Name; Show Me the Meaning of Being Lonely; She Bangs; I'll Be There for You; If You Had My Love; Black Hole Sun
>e Sexbomb; Bills, Bills, Bills; Bullet with Butterfly Wings
mx_musica_br_anos2010
>r AmarElo; Os Anjos Cantam; Cê Topa; Acordando o Prédio; Muleque de Vila
mx_musica_br_anos90
>r Malandragem; Só Love; Paciência; Temporal de Amor; Mama África; Era Uma Vez; Estou Apaixonado; Conquista; Catedral; Beija Eu; É Tarde Demais
>e Cohab City; Pare; Temporal; Me Leva Junto com Você; Pânico na Zona Sul; Endereço dos Bailes; Tanajura; Bois Don't Cry
mx_musica_gospel_br
>e Te Louvarei; Só Tu És Santo; Digno é o Senhor; Quero Ser Igual a Ti
mx_musica_kpop
>r Soda Pop; How It's Done; Bubble Gum; Like Jennie
>e Sugar Rush Ride
mx_musica_latina
>r Malamente; Con Altura; Gata Only; Despechá; Si Antes Te Hubiera Conocido; Mala Mía
>e Saoko
mx_musica_mpb
>r Metamorfose Ambulante; Maluco Beleza; Amor I Love You; Mania de Você; Tocando em Frente; Chão de Giz; Ainda Bem; Sociedade Alternativa; Paciência; Pra Você Guardei o Amor; Agora Só Falta Você
mx_musica_rap_intl
>r See You Again; Black and Yellow; The Box; Laugh Now Cry Later; Big Dawgs
>e Shoop
mx_musica_rock_br
>r Chopis Centis; Mundo Animal; Saideira; Sutilmente; Uma Arlinda Mulher; Ainda Gosto Dela
>e Sou Boy
mx_musica_rock_classico
>c Wonderwall; Seven Nation Army
>r Should I Stay or Should I Go; Sex on Fire; Somebody Told Me; War Pigs; Wonderful Tonight; Rock and Roll All Nite; Proud Mary; Psycho Killer; Paranoid Android
>e Ramble On; Sharp Dressed Man; Since I've Been Loving You
mx_musica_taylor_swift
>e Begin Again; Haunted; Change;
mx_natacao
>r Fernando Scheffer
>e Diana Nyad
mx_navio
>r Moby Dick
>e Amistad
mx_ninja_samurai
>r Scorpion; Sub-Zero
>e Ghost of Tsushima; Sekiro; Ninja Gaiden
mx_nobel_literatura
>e Henri Bergson; Bertrand Russell
mx_nome_alemao_holandes
>r Freya; Gustav; Jan; Johan; Henrik; Magnus
>e Maja; Lotte; Leif; Liv
mx_nome_cachorro
>r Pintado; Mancha; Pongo
>e Clifford; Benji; Perdita
mx_nome_espanhol
>c Julia; Mariana; Raquel; Gabriela; Marina
>r Martina; Luz; Juana; Rosario; Celia; Josefina; Manolo; Graciela
>e Rocío; Remedios; Maite; Elvira; Encarnación
mx_nome_ingles
>c Alice; Charlotte; Sophia; Sara; Lily; Kate; Jane; Chloe; Hannah; Andrea; Ava; Amelia; Jasmine; Holly; Ruby; Ella; Britney
>r Brittany; Amber; Abigail; Alexis; Evelyn; Judy; Jean; Harper; Paige; Beverly; Poppy; Kayla; Jacqueline; Judith; Joan; Evie; Ann; Brooke
>e Janice; Peggy; Kathryn; Cheryl; Lori
mx_nome_italiano_frances
>r François; Rémy; Françoise; Gaston; Lucien; Émile; Adrien; Maxime
>e Didier; Delphine; Mireille; Sandrine; Pascale
mx_nome_japones
>r Akiko; Asuka; Keiko; Kyoko; Rei; Reiko; Kaori; Hitomi; Ami
>e Kumiko; Tomoko; Kana; Kazumi; Kasumi; Rie
mx_nome_russo_arabe
>r Mariam; Isa; Amira; Mona; Musa
>e Iman; Idris; Adel; Amal
mx_obra
>r Caminhão betoneira; Topógrafo; Treliça
mx_olimpiadas
>r Torcedor; Ingresso; Arena; Estádio olímpico; Centro aquático
mx_organizacao
>r Fórum Econômico Mundial
>e Fundação Bill e Melinda Gates; OPAS; OEI; Aukus; Frontex
mx_oscar_ator
>r Cher; Jane Fonda; Julie Andrews; Clark Gable; John Wayne; Robert Duvall; Jon Voight
>e Jack Lemmon; Charlton Heston; James Stewart; Rex Harrison
mx_padaria
>r Bolinho de chuva; Biscoito de polvilho
mx_paga_todo_mes
>r Agiota
mx_parque
>r Bem-te-vi; Bicicletário; Bosque; Bicicleta compartilhada
>e Busto
mx_pascoa
>r Coelhinho de chocolate; Coelho de pelúcia; Cenoura de chocolate; Cordeiro assado
mx_pc_peca
>r Placa de captura; M.2; Memória ROM
mx_pers_livro_infantil
>r Legolas; Aragorn; Gimli; Pippin; Lara Jean
>e Leo Valdez; Jason Grace; Peter Kavinsky; Apolo; Luke Castellan; Piper McLean
mx_perslit_br
>r Major Quaresma
>e Joana
mx_personagem_dc
>r Cara de Barro; Chapeleiro Louco; Bizarro; Stargirl
>e Metallo; Starman; Capitão Átomo; Mongul
mx_personagem_herois_80_90
>r Megazord
>e Bulk; Skull
mx_personagem_jojo
>r Star Platinum
>e Silver Chariot; Made in Heaven; Stone Free; Sticky Fingers; Sex Pistols; Magician's Red
mx_personagem_mcu
>r Surfista Prateado; Adam Warlock; Hulk Vermelho; Mulher Invisível; Senhor Fantástico; Miss Minutes; Kid Loki; Alligator Loki
>e High Evolutionary; Kraglin; Ayesha; Supremo Inteligência
mx_personagem_pixar
>r Ming
>e Glordon; Ercole; Miriam; Massimo
mx_personagem_pokemon_anime
>e Cyrus; Lusamine; Lysandre; Cheren; Butch; Cassidy
mx_personagem_sitcom
>r Michelle Tanner; Red Forman
>e Jackie Burkhart; Jesse Katsopolis; Joey Gladstone
mx_pessoa_antiguidade
>r Confúcio; Herodes; Pôncio Pilatos; Santo Agostinho; Sun Tzu; Sólon
>e Protágoras; Anaximandro; Anaxágoras; Clístenes; Alcibíades; Cássio; Teodósio; Políbio
mx_pessoa_seculo20
>c Steve Jobs
>r Maria Bonita; Jean-Paul Sartre; Simone de Beauvoir; Rondon
mx_pianista
>r Jamie Cullum
>e George Gershwin; Jacob Collier; Philip Glass; Liberace; Scott Joplin; Leonard Bernstein; Burt Bacharach
mx_piloto_outros
>r Pedro Acosta; Pol Espargaró
>e Shane van Gisbergen; Stéphane Peterhansel
mx_pirata
>r Captain Kidd
mx_poeta_br
>r Conceição Evaristo
>e Cacaso; Cassiano Ricardo; Angélica Freitas
mx_poeta_estrangeiro
>e Matsuo Bashō; Wisława Szymborska
mx_pokemon_gen3
>r Salamence; Metagross; Latias; Latios; Wynaut
>e Metang; Luvdisc; Snorunt; Spheal; Shelgon; Sealeo; Walrein; Chimecho
mx_pokemon_gen4
>r Arceus; Shaymin
mx_pokemon_gen5
>e Cobalion; Deino; Cubchoo; Pawniard; Stunfisk
mx_pokemon_gen9
>r Terapagos
>e Iron Crown; Iron Boulder; Gouging Fire
mx_politico_br
>r Romário; José Bonifácio; Marcelo Freixo; Jean Wyllys; Joaquim Nabuco; Manuela d'Ávila; Cristovam Buarque
mx_presidente_eua
>e James Buchanan
mx_quadrado
>r QR code; Bob Esponja; Minecraft; Pixel; Tetris; Polaroid
mx_reality_show
>r Show dos Famosos
>e Ilha da Tentação Brasil
mx_rio_tem
>r Iara; Lenda do boto
mx_rodas
>r Trio elétrico; Carro alegórico; Trólebus
mx_scifi
>r Metropolis; A Máquina do Tempo; Moon; Cube
>e Pi; Dark City; Scanners; Strange Days
mx_se_aluga
>r Cavalo; Terra; Fazenda; Barriga de aluguel; Outdoor; Pasto; Pônei; Espaço publicitário
mx_selecao_atual
>r Alex Telles; Luiz Felipe; Andrey Santos; Abner; Luan Peres; Robert Renan
>e Lucas Halter
mx_selecao_copas_antigas
>r Ricardo Rocha; Carlos Germano
>e Manga; Rildo; Zequinha; Moacir; Joel
mx_serie_fantasia_scifi
>r Watchmen
>e Doom Patrol
mx_shopping
>c Papelaria; Loja de cosméticos
>r Samsung; Lego; Apple Store; Loja de bijuteria; Lojinha de 1,99
mx_sigla_br
>c SP; COVID
>r CNN; CEO; SMS; S.O.S; IMC; FAQ; SC; PR; PE; PA; PB; PI; CE; SE; PhD
mx_site
>r ICQ; Second Life; Altavista; Megaupload; Miniclip; Superdownloads; mIRC; Trello
>e Ask.fm; Tenor; Digg; Sonico; Delicious
mx_so
>r Windows 2000; Windows ME; Windows 3.1; Windows NT
mx_sobrenome
>r Ferrari; Rossi; Romano; Russo; Müller; Schmidt; Suzuki; Tanaka; Sato; Paixão; Raposo; Mascarenhas; Trindade; Paz; Sena; Colombo; Peres; Maluf; Marino; Bianchi; Matias; Becker; Meireles; Cohen; Malta; Valença; Sodré; Tomé
>e Schneider; Schulz; Fischer; Conti; Mayer; Leme; Ricci; Greco; Nassar; Levy; Nakamura; Saad; Gallo
mx_sobrenome_alemao
>r Merkel; Marx; Strauss; Schumann; Siemens; Schiller; Mann; Mendelssohn; Steiner; Schiffer
mx_sobrenome_asiatico
>r Son; Le
>e Yoo; Ly
mx_sobrenome_espanhol
>r Milei; Guevara; Gaudí; Goya; Macri; Kirchner; Bukele; Petro; Guzmán; Fujimori; Correa; Menem; Galán; Uribe
mx_sobrenome_frances
>r Renault; Curie; Delon; Rodin; Renoir; Pasteur; Lumière; Ravel; Godard; Cousteau; Braille; Le Pen; Depardieu; Besson; Lavoisier; Rimbaud
>e Belmondo; Fermat; Coulomb; Fourier; Laplace; Lagrange; Becquerel; Poincaré; Cauchy; Méliès; Montgolfier; Rémy
mx_sobrenome_holandes_nordico
>r Ødegaard; Munch; Magnussen; Dahl
mx_sobrenome_ingles
>r McCartney; Jefferson; Jobs; Jagger; Hopkins; Burton; Lynch; Gordon; Warren; Harper; Wade; Hardy; Webb; Mason; Welch; Tate; Bishop; Walsh
>e Benson; Gilbert; Garrett; Chambers; Steele; Holt; Hale; Lowe; Sheppard
mx_sobrenome_italiano
>r De Niro; Del Piero; Gucci; Garibaldi; Galilei; Montessori; Pausini; Machiavelli; Vespucci; Pasolini; Ramazzotti; Pirandello; Petrarca; Gattuso
>e Bertolucci; Calvino; Boccaccio; Collodi; Caboto
mx_sobrenome_japones
>r Mishima; Mitoma; Miyake; Yoshimoto; Shinkai; Yasuda; Shimada; Morikawa; Mizoguchi
mx_sobrenome_russo
>r Lewandowski; Modrić; Shevchenko; Kandinsky; Tarkovsky; Petrović; Kovač; Klitschko; Gorky; Pasternak; Bulgakov; Malevich
>e Solzhenitsyn; Kowalski
mx_tatuagem
>c Amor; Família; Fé
>r Bracelete; Liberdade; Arame farpado; Gratidão; Tatuagem de casal; Tornozeleira
mx_tecnico
>r Carlos Alberto Silva; Roger Schmidt; Roberto De Zerbi; César Luis Menotti; Carlos Bilardo; Carlos Bianchi; Ricardo Gareca; Jorge Fossati; Aymoré Moreira; Reinaldo Rueda
>e Alf Ramsey
mx_tem_fio
>r Arame farpado
mx_tem_tampa
>c Requeijão; Iogurte
mx_tem_validade
>r Juventude; Moda; Amizade; Piada; Meme; Tendência; Celebridade
mx_termo_futebol
>r Gol de honra; Gol espírita
>e Carrossel holandês
mx_terror_vilao
>r Pyramid Head
mx_tesouro_valioso
>r Tio Patinhas; Tesouro dos piratas; Minas de Salomão
mx_torneio
>r Mundialito; Recopa Sul-Americana; Mundial de Futsal; Mundial de Futebol de Areia
>e Supercopa Libertadores; Robertão
mx_tv_br
>r Mulheres Ricas
>e Mega Sonho; Mãe de Gravata
mx_ufc
>r Justin Gaethje; Alistair Overeem; Jorge Masvidal; Joanna Jędrzejczyk; Amanda Ribas; Chael Sonnen; Demetrious Johnson; Jiří Procházka; Dominick Cruz
>e Murilo Ninja; Rousimar Palhares; Ricardo Arona; Dan Severn; Murilo Bustamante
mx_unesco_br
>r Lençóis Maranhenses
mx_universidade
>r Cruzeiro do Sul; UFCG
>e Uneb; Unimontes; Unila; Univasf; Unipampa; UFRPE; UFRB
mx_voa
>r Falcão-peregrino; Fumaça; Air Force One; Blackbird
mx_vocalista_rock
>c Pitty; Raul Seixas; Rita Lee
>r Arnaldo Antunes; Dinho; Supla; João Gordo; Di Ferrero; Paulo Miklos; Andre Matos; Branco Mello; Roger Moreira; Derrick Green
>e Clemente
mx_youtuber
>r Prêmio; Evento; Encontro com fãs; Livro de youtuber
mx_youtuber_br
>r Lord Vinheteiro; Camilla de Lucas; Maíra Cardi; Chico Moedas; Thelma Assis; Bela Gil; Thais Carla; Lucas Selfie; Maya Massafera; Falha de Cobertura; Os Barbixas; Cristian Wariu; Bruno Formiga; Mr. Poladoful
>e Rafael Uccman; Rodrigo Góes; Ariadna Arantes; Márcia Goldschmidt; Fred Bruno; Bernardo Küster; Tomi; Tiago Santineli; Laura Sabino; Thiago Braga
mx_youtuber_gringo
>r Ali-A
>e Lazarbeam; Sypher PK; Joshua Weissman; Sykkuno; Spreen; Jacksfilms
mx_zagueiro_famoso
>r Rafael Márquez; Geromel; Gustavo Gómez; João Cancelo; Joško Gvardiol; Jules Koundé; Dayot Upamecano; Rodrigo Caio; Renan Lodi; Danilo; Milan Škriniar; Réver; Manuel Akanji; Murilo
>e Gabriel Heinze; Martín Demichelis
mx_zelda_sonic
>r Super Sonic
mx_xmen
>e Proteus
naruto
>e Shukaku; Kidomaru; Sakon
olimpicos
>r Beisebol; Bobsled
palindromo
>r Sedes
>e Aia
pixar
>r Lightyear; Elio
>e Hoppers
pokemon
>r Voltorb; Muk; Cloyster; Marowak; Grimer
>e Seel; Shellder; Seadra; Seaking; Victreebel
profissoes
>e Calígrafo; Sismólogo
salgados
>r Carne louca
shrek
>r Felicia
>e Fergus; Farkle; Muffin Man
sorvete
>r Cheesecake de frutas vermelhas; Algodão-doce
>e Amarena
strangerthings
>r Dart
terror
>r Maligno; Martyrs; À Meia-Noite Levarei Sua Alma
>e Critters; Congo; Creepshow; Children of the Corn; The Craft
transportes
>e Bicitáxi; Trem maglev; Teleférico de esqui
tupi
>r Caiçara; Cutucar; Mutirão; Pindaíba; Pereba
>e Biboca; Cumbuca
got
>e Ros
mu_kpopgrupos
>r Iz*One
>e I.O.I; Izna
mcu
>r Quarteto Fantástico: Primeiros Passos; Homem-Formiga e a Vespa: Quantumania
dreamworks
>r Abominável; Sr. Peabody & Sherman
>e Joseph: O Rei dos Sonhos; Sinbad: A Lenda dos Sete Mares
sedes
>e Antuérpia
antartida
>e Pomba-antártica
luta
>e Khameleon; Chameleon; Reiko
moedas
>e Rufiyaa
cm_pizza
>r Capricciosa
co_supermercado
>e Mix Mateus; Max Atacadista
instrumentos
>e Clarim; Corne-inglês
hi_folclore
>e Caboclo d'água
pixar
>r Universidade Monstros; Dois Irmãos: Uma Jornada Fantástica; Elementos; Red: Crescer é uma Fera; Carros 3
mcu
>r O Incrível Hulk; Thor: O Mundo Sombrio; Thor: Amor e Trovão; Capitão América: Admirável Mundo Novo; Thunderbolts
mx_oriente
>r Afeganistão
mx_marrom
>r Ferrugem
>e Âmbar; Ovo caipira
mx_floresta
>r Duende; Amazônia; Elfo; Eucalipto; Seringueira; Ipê
>e Jequitibá
mx_casa_br
>c Açúcar; Óleo; Alho
>r Leite condensado; Vinagre; Miojo; Margarina; Requeijão; Doce de leite
mx_camelo
>r Imã; Adesivo; Lâmpada; Adaptador; Incenso; Fita isolante
>e Filtro dos sonhos
mx_anos90
>r Fofão; Inflação; Impeachment do Collor
>e Kichute; FHC
mx_anos80
>r Ayrton Senna; Zico
>e Sítio do Picapau Amarelo; Vale Tudo; Roque Santeiro; Sócrates
mx_infancia_br
>r Uniforme; Ovo de Páscoa; Fada do dente; Aniversário com brigadeiro
>e Fita K7; Avó contando história; Diário com cadeado; Agenda de recados
mx_grita
>r Ganhei; Errou; Bora; Eu; Já era
>e Vendido; Lance
mx_estrada_ve
>r Galinha; Ovelha; Bode; Jumento
>e Gado na pista; Mendigo pedindo carona
mx_fantasia
>r Freddy Krueger; Ghostface; Wandinha; Emília
>e Lata de cerveja
mx_copa_mundo
>r Uruguai; Waka Waka
>e Estados Unidos, México e Canadá
mx_biblia_algo
>r Lúcifer; Rafael; Belém; Nazaré
>e Galileia; Rio Jordão
mx_jogador_barcelona
>r João Félix; Vitor Roque; João Cancelo
>e Trincão; Pjanić
mx_musica_mpb
>r Lança Perfume; Já Sei Namorar; Velha Infância
>e Gita; Eu Nasci Há Dez Mil Anos Atrás; Beija Eu
mx_cantor_mpb
>r Zeca Baleiro; Sandra de Sá
>e Simonal; Bebel Gilberto; Fernanda Takai
mx_personagem_sitcom
>e Danny Tanner; D.J. Tanner; Stephanie Tanner; Kimmy Gibbler; Eric Forman; Donna Pinciotti
mx_atriz_brasileira
>e Glória Menezes; Renata Sorrah
mx_ator_brasileiro
>r Nicolas Prattes; Thiago Martins; Klebber Toledo
>e Gabriel Leone; Bruno Montaleone; Igor Jansen
mx_politico_br
>r Tiririca
>e Heloísa Helena; Fernando Gabeira; Tasso Jereissati
mx_jogador_man_united
>e Chris Smalling
mx_jogo_esporte
>r Dream League Soccer; Head Soccer
>e First Touch Soccer; UFL
mx_sobrenome_ingles
>r Freeman; Dean
>e Dawson; Fuller; Kerr
mx_nome_italiano_frances
>r Victor
>e Virginie
mx_ator_hollywood
>r Liam Hemsworth
>e Forest Whitaker; Kurt Russell
mx_atriz_hollywood
>r Pamela Anderson
>e Neve Campbell
mx_sobrenome_frances
>r Eiffel
>e Ampère
mx_jogador_valencia_sevilla
>r Isco; Claudio Bravo; Vitor Roque
>e William Carvalho; Héctor Bellerín

# ---- 27/12: refino. Respostas raras de verdade para as perguntas que ficariam sem nenhuma no topo
tupi
+l Jururu; Capenga; Tapera; Coivara
dreamworks
+l Orion e o Escuro; O Homem-Cão
mx_higiene
+l Talco para os pés
mx_shopping
+l Carrinho para pets; Heliponto; Capela; Doca de carga; Brigadista
mx_fazenda_coisa
+l Mata-burro; Brete; Monjolo; Tronco de contenção; Embornal; Tulha
mx_fragil
+l Ampola; Papiro; Hóstia; Ovo Fabergé
mx_balada
+l Comanda perdida; Canhão de CO2; Brigadista; Bombeiro civil
mx_gamer
+l Pasta térmica; Dongle; Munhequeira; Placa de captura; Cadeira com LED; Mousepad com gel
mx_frances_br
+l Vernissage; Démodé; Marchand; Plissê; Rechaud
mx_italiano_conhecida
+l Sprezzatura; Piacere; Magari; Figurati; Boh; Mannaggia
mx_quadrado
+l Azulejo português; Muro de Berlim; Ladrilho hidráulico; Praça Vermelha; Código Datamatrix
mx_comprido
+l Intestino delgado; Transiberiana; Genoma; Oleoduto; Gasoduto; Cordilheira dos Andes
mx_minusculo
+l Tardígrado
mx_enorme
+l Aglomerado de galáxias; Supervulcão
mx_lembra_brasil
+l Rapel de cachoeira; Cobogó; Literatura de cordel; Urutau; Jequitibá-rosa
mx_lembra_eua
+l Ação de Graças com peru; Dunkin; Caixa de correio de rua|caixa de correio com bandeirinha; Monster truck; Baile de formatura; Quarterback
mx_lembra_rio
+l Biscoito de polvilho Globo; Pedra do Sal; Bondinho de Santa Teresa; Real Gabinete Português de Leitura; Vista Chinesa
mx_lembra_sp
+l Mosteiro de São Bento; Catavento
mx_anos2000
+l Tamagotchi Connection; ICQ; Palm Top
mx_interior
+l Bebedouro de cavalo; Procissão do padroeiro; Alto-falante da igreja; Armazém de secos e molhados; Pau de sebo
mx_cidade_grande
+l Heliponto; Galeria subterrânea; Zoneamento; Piscinão; Usina de lixo
mx_montanha_tem
+l Moraina; Bivaque; Via ferrata; Funicular
mx_rio_tem
+l Meandro; Assoreamento; Régua de nível; Draga
mx_ilha_tropical
+l Atol; Naufrágio; Hidroavião; Fruta-pão; Restinga; Dragão-de-komodo; Tiki
mx_nome_cachorro
+l Quincas; Sultão; Jagunço
mx_apelido_br
+l Tonico; Lalau; Nhô; Bastião
mx_cinza
+l Galena; Cimento queimado
mx_tem_tampa
+l Tinteiro
mx_tem_fio
+l Desfibrilador; Telégrafo
mx_garagem_tem
+l Macaco hidráulico; Esmeril
mx_paga_todo_mes
+l Previdência privada; Jazigo; Laudêmio
mx_tem_validade
+l Extintor de incêndio; Procuração; Certificado digital
mx_delegacia_tribunal
+l Taquígrafo; Tornozeleira eletrônica
mx_fabrica_tem
+l Silo; Prensa hidráulica
mx_mago_usa
+l Athame; Homúnculo; Astrolábio
mx_caminhoneiro
+l Quinta roda; Cinta de amarração; Romaneio
mx_arqueologo
+l Estratigrafia; Paleta; Carbono-14; Ostraca; Coprólito; Teodolito
mx_youtuber
+l Teleprompter; Stream Deck; Media kit; Placa de captura
mx_engorda
+l Cuscuz marroquino; Torresmo de rolo; Baklava; Cassoulet; Poutine; Buchada; Leitão à pururuca
mx_faz_bem
+l Chucrute; Tai chi; Doar sangue; Espirulina; Quiropraxia
mx_elogio
+l Perspicaz; Altruísta; Resiliente; Magnânimo; Sagaz; Probo; Benevolente
mx_lembrancinha_viagem
+l Azulejo pintado; Boneca russa|matrioska; Sino de vento
mx_museu_tem
+l Higrômetro; Reserva técnica; Diorama; Autômato
mx_funcao_celular
+l Giroscópio; Barômetro; Magnetômetro
mx_formula1
+l Parque fechado; Safety car virtual; Undercut; Volta de apresentação
mx_tesouro_valioso
+l Manto Sagrado; Ovo Fabergé; Papiro; Trono do Pavão
mx_ligado_rock
+l Pedaleira; Wah-wah; Cowbell
mx_ligado_hiphop
+l Zulu Nation; Sampler; Crossfader; Kool Herc
mx_ligado_bbb
+l Poder curinga
mx_ligado_novela
+l Testamento perdido; Gêmeo malvado; Congelamento da imagem; Bebê trocado; Prólogo
mx_acalma
+l Origami; Reiki; Valeriana; Jardim zen; Passiflora
mx_tatuagem
+l Hannya; Andorinha; Ouroboros
mx_ciencia_conceito
+l Entropia; Isótopo; Homeostase; Simbiose
mx_filme_anos2000
+l Estômago; O Céu de Suely; Lavoura Arcaica
mx_reality_show
+l Amazônia
mx_jogador_flamengo
+l Leandro Ávila; Almir Pernambuquinho; Reyes; Dida
mx_jogo_playstation
+l Vib-Ribbon; Tomba!; Legend of Mana
mx_sobrenome_espanhol
+l Etxeberria; Zubizarreta; Urquiza; Goicoechea; Iturbe; Arizmendi
mx_nome_espanhol
+l Xabier; Macarena; Eneko; Leocadio
mx_artista_anos90_intl
+l Haddaway; Deep Forest
mx_se_aluga
+l Traje de mergulho; Toga
mx_serie_fantasia_scifi
+l Lexx; Sapphire & Steel; Space: 1999
mx_lol
>l Rell; Ivern; Skarner; K'Sante
mx_frances_br
+r Enquete; Tricô; Couvert
mx_interior
+r Cartório
mx_lembra_brasil
+r Orelhão; Jabuti
mx_cidade_grande
+r Corredor de ônibus
mx_lembra_sp
+r Edifício Copan|copan
mx_tesouro_valioso
+r Meteorito
mx_lembra_eua
+r Alce
tupi
+r Igarapé
mx_se_aluga
+r Pula-pula
mx_tem_fio
+r Fio dental
mx_paga_todo_mes
+r Pensão alimentícia|pensão
mx_ciencia_conceito
+r Osmose; Mitocôndria
mx_acalma
+r Terço
mx_pokemon_gen4
>l Carnivine; Finneon; Lumineon; Mothim
`;
BANCO_CARGA.etapa(function* varredura(){   // 23/12: era (function(){ ... })(); virou etapa pra não travar a tela (ver js/perguntas.js)
  const nkC = BANCO_CARGA.chaves || new Map(), nk = s => { s = String(s); let r = nkC.get(s); if (r === undefined) { r = s.toLowerCase().replace(/\+\+/g, "pp").replace(/#/g, "sharp"); if (/[^\x00-\x7f]/.test(r)) r = r.normalize("NFD").replace(/[̀-ͯ]/g, ""); if (r.indexOf("(") >= 0) r = r.replace(/\(.*?\)/g, ""); r = r.replace(/[^a-z0-9]/g, ""); nkC.set(s, r); } return r; };
  const T = ["c","r","e","m","l","u"], partes = s => String(s).replace(/^~/, "").split("|").map(p => p.replace(/^[~=]/, ""));
  const bancos = [typeof BANCO === "undefined" ? [] : BANCO, typeof BANCO2 === "undefined" ? [] : BANCO2, typeof BANCO3 === "undefined" ? [] : BANCO3];
  const porId = new Map(); bancos.forEach(b => b.forEach(q => { if (q && q.id) porId.set(q.id, q); }));
  const info = { add:0, ja:0, mov:0, apelido:0, semMover:[], semPergunta:[], juntas:0, stop:0 };
  // cada pergunta mexida vira uma lista de itens { s: texto da resposta, t: raridade } com um índice nome/apelido -> item; no fim, volta pro formato do banco
  const W = new Map();
  function abre(Q){ let w = W.get(Q); if (w) return w; w = { itens:[], nome:new Map(), chave:new Map() };
    T.forEach(t => (Q[t] || []).forEach(s => { const it = { s, t }; w.itens.push(it); const ps = partes(s);
      const k0 = nk(ps[0]); if (k0 && !w.nome.has(k0)) w.nome.set(k0, it); ps.forEach(p => { const k = nk(p); if (k && !w.chave.has(k)) w.chave.set(k, it); }); }));
    W.set(Q, w); return w; }
  const acha = (w, nome) => { const k = nk(nome); return w.nome.get(k) || w.chave.get(k) || null; };
  // perguntas amplas (JUNTAS) e "Com a letra X" (STOP) foram montadas antes, copiando as listas: recebem a mudança também
  const juntasDe = {}; (typeof JUNTAS === "undefined" ? [] : JUNTAS).forEach(J => (J.de || []).forEach(([id, sobe]) => (juntasDe[id] = juntasDe[id] || []).push([J.id, sobe || 0])));
  const TETO_J = 3;
  function poe(Q, s, t){   // põe a resposta s na raridade t; se já existe (nome ou apelido), junta os apelidos novos e só baixa a raridade
    const w = abre(Q), ps = partes(s), it = ps.map(p => acha(w, p)).find(Boolean);
    if (it) { const novos = s.replace(/^~/, "").split("|").filter(p => { const k = nk(p.replace(/^=/, "")); return k && !w.chave.has(k); });
      if (novos.length) { it.s += "|" + novos.join("|"); novos.forEach(p => w.chave.set(nk(p.replace(/^=/, "")), it)); info.apelido++; }
      if ((!soNovas || baixa) && T.indexOf(t) < T.indexOf(it.t)) { it.t = t; return "baixou"; } return "ja"; }
    const novo = { s, t }; w.itens.push(novo); const k0 = nk(ps[0]); if (k0 && !w.nome.has(k0)) w.nome.set(k0, novo);
    ps.forEach(p => { const k = nk(p); if (k && !w.chave.has(k)) w.chave.set(k, novo); }); return "novo"; }
  function espalha(id, s, t){
    (juntasDe[id] || []).forEach(([jid, sobe]) => { const J = porId.get(jid); if (J) { poe(J, s, T[Math.min(TETO_J, T.indexOf(t) + sobe)]); info.juntas++; } });
    const k = nk(partes(s)[0]).replace(/^(o|a|os|as|um|uma|the)(?=[a-z]{3})/, "");
    [id + "_l_" + k[0], id + "_l2_" + k.slice(0, 2)].forEach(sid => { const S = porId.get(sid); if (S) { poe(S, s, t); info.stop++; } }); }
  let Q = null, id = "", soNovas = false, baixa = false;   // 20/12: depois da linha "@so-novas", resposta que já existe fica com a raridade que tinha
  for (let linha of ((typeof WIKIDATA_TXT === "string" ? WIKIDATA_TXT + "\n" : "") + String(VARREDURA_TXT)).split("\n")) { yield; linha = linha.trim(); if (!linha || linha.startsWith("#")) continue;
    const m = /^([+>])([crelmu])\s+(.*)$/.exec(linha);
    if (linha === "@so-novas") { soNovas = true; continue; }
    if (!m) { id = linha; Q = porId.get(id) || null; if (!Q) info.semPergunta.push(id); continue; }
    if (!Q) continue;
    const t = m[2], itens = m[3].split(";").map(x => x.trim()).filter(Boolean);
    itens.forEach(s => {
      if (m[1] === "+") { const r = poe(Q, s, t); r === "novo" ? info.add++ : r === "baixou" ? info.mov++ : info.ja++; espalha(id, s, t); }
      // 24/12: a raridade corrigida vale também nas amplas e nas "Com a letra X", mesmo depois do @so-novas
      else { const it = acha(abre(Q), s); if (!it) { info.semMover.push(id + ": " + s); return; }
        if (it.t !== t) { it.t = t; info.mov++; baixa = true; espalha(id, it.s, t); baixa = false; } }
    });
  }
  // "uma cidade do mundo": as cidades do Brasil não estavam na lista (Curitiba, Manaus, Natal... eram recusadas). Entram as 300 maiores, pela ordem de tamanho.
  try { const C = porId.get("am_cidade"); if (C && typeof MUNI === "string") MUNI.split(";").slice(0, 300).forEach((x, i) => { const n = x.split("|")[0]; if (!n) return;
      const r = poe(C, n, i < 30 ? "c" : i < 80 ? "r" : i < 160 ? "e" : "m"); r === "novo" ? info.add++ : r === "baixou" ? info.mov++ : 0; }); } catch (e) {}
  // devolve as listas pro formato do banco (a ordem dentro de cada raridade é mantida; quem mudou de raridade vai pro fim da nova)
  for (const [Q, w] of W) { yield; T.forEach(t => { if (Q[t]) Q[t] = []; }); w.itens.forEach(it => (Q[it.t] = Q[it.t] || []).push(it.s)); T.forEach(t => { if (Q[t] && !Q[t].length) delete Q[t]; }); }
  // 20/12: mais perguntas que, fora da lista, passam a conferir na Wikipédia (palavras que o resumo da página precisa ter)
  try { const KW20 = { ci_remedios:["medicamento","farmaco","remedio","antibiotico","analgesico","drug","medication"], ci_doencas:["doenca","infeccao","sindrome","inflamacao","disease","infection","disorder"],
      ci_exames:["exame","diagnostico","teste","test","imagem"], ci_suplementos:["suplemento","vitamina","aminoacido","supplement"], ci_nutrientes:["vitamina","mineral","nutriente","aminoacido","vitamin","nutrient"],
      ci_sintomas:["sintoma","symptom","sinal"], co_celular:["smartphone","smartphones","celular","celulares","telefone","telefones","telemoveis"], co_relogio:["relogio","relogios","relojoaria","watch","watches","watchmaker"],
      co_cosmeticos:["cosmetico","cosmeticos","maquiagem","cosmetics","beleza","makeup"], co_perfume:["perfume","perfumes","fragrancia","fragrancias","fragrance"], co_luxo:["luxo","luxury","grife","moda","fashion"],
      co_eletronicos:["eletronicos","eletrodomesticos","electronics","appliances","eletronica"], co_marcasroupa:["roupa","roupas","vestuario","moda","clothing","fashion","apparel"],
      co_marcastenis:["calcados","esportivos","sportswear","tenis","footwear","esportivo"], co_lojasroupa:["varejo","loja","lojas","retail","moda","roupas"], co_fastfood:["restaurante","restaurantes","fast","lanchonete","lanchonetes","restaurant"],
      cm_redebr:["restaurante","restaurantes","rede","lanchonete","lanchonetes","cafeteria"], co_chocolate:["chocolate","chocolates","confeitaria","bombom"], cm_bombom:["chocolate","chocolates","bombom","wafer"] };
    Object.keys(KW20).forEach(id => { const Q = porId.get(id); if (Q && !Q.kw && !Q.fechada) Q.kw = [KW20[id]]; }); } catch (e) {}
  // 20/12 (pedido do quito: "os dois"): mais perguntas de personagem e de música conferem na Wikipédia quando a resposta não está na lista.
  // Cada grupo é uma lista de palavras; o resumo da página tem que ter pelo menos uma palavra de CADA grupo ("onepiece" = "One Piece").
  try { const KW21 = {
      onepiece:[["onepiece"]], dragonball:[["dragonball"]], harrypotter:[["harrypotter","hogwarts"]], simpsons:[["simpsons"]], horadeaventura:[["horadeaventura","adventuretime"]],
      looney:[["looneytunes","merriemelodies"]], hannabarbera:[["hannabarbera"]], shrek:[["shrek"]], toystory:[["toystory"]], strangerthings:[["strangerthings"]],
      friends:[["friends"],["personagem","personagens","character","characters","sitcom"]], cdz:[["cavaleirosdozodiaco","saintseiya"]], mx_sitio:[["picapau","lobato"]], mx_ben10:[["ben10"]],
      herogames:[["jogo","jogos","videogame","videogames","game","games","franquia","franchise"],["personagem","protagonista","character","protagonist","mascote","mascot"]],
      hi_antigo_test:[["biblia","biblico","biblica","bible","biblical","testamento","israelita","israelitas","hebreus","profeta","prophet","patriarca","genesis","exodo"]],
      hi_novo_test:[["jesus","evangelho","evangelhos","novotestamento","newtestament","gospel","gospels","apostolo","apostle"]],
      mx_disney_classico:[["disney","mickey"],["personagem","personagens","character","characters"]], mx_heroi_anime:[["demonslayer","kimetsunoyaiba","kimetsu","jujutsukaisen","jujutsu","myheroacademia","bokunoheroacademia"]],
      mx_fnaf:[["fivenightsatfreddy","fivenights","fnaf"]], mx_zelda_sonic:[["zelda","sonic","hyrule"]], mx_casa_papel:[["casadepapel","moneyheist"]],
      gk_mario:[["mario","nintendo"],["personagem","personagens","character","characters","inimigo","inimigos","enemy","enemies","especie","species"]], gk_minecraft:[["minecraft"]],
      mx_beatles:[["beatles"],["cancao","song","single","musica"]], mu_rockinrio:[["rockinrio"]],
      mu_anos2000:[["cantor","cantora","banda","rapper","singer","band","grupo","group","musico","musician","duo","dupla","compositor","songwriter"],["2000","2001","2002","2003","2004","2005","2006","2007","2008","2009","2000s"]],
      ge_ny:[["novaiorque","newyork","manhattan","brooklyn","queens","bronx"],["ponto","edificio","predio","parque","museu","ponte","arranhaceu","building","skyscraper","park","museum","bridge","landmark","estatua","statue","teatro","theater","theatre","rua","avenida","street","avenue","praca","square","estadio","stadium","arena","igreja","catedral","cathedral","church","bairro","neighborhood","torre","tower","hotel","zoologico","zoo","monumento","monument","memorial","mercado","market","biblioteca","library","terminal","estacao","station","loja","store"]] };
    Object.keys(KW21).forEach(id => { const Q = porId.get(id); if (Q && !Q.kw) { Q.kw = KW21[id]; Q.fechada = false; } }); } catch (e) {}
  try { const B = porId.get("co_brinquedos"); if (B && !B.kw) B.kw = [["brinquedo","brinquedos","toy","toys"]]; } catch (e) {}   // 18/12: brinquedo fora da lista: confere na Wikipédia
  window.VARREDURA_INFO = info;
  console.info("[varredura] respostas novas", info.add, "· raridade mudada", info.mov, "· já existiam", info.ja, "· não achadas", info.semMover.length, info.semPergunta.length ? "· perguntas não achadas " + info.semPergunta.join(", ") : "");
});
