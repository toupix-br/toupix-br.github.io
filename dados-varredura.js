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
