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
      if (!soNovas && T.indexOf(t) < T.indexOf(it.t)) { it.t = t; return "baixou"; } return "ja"; }
    const novo = { s, t }; w.itens.push(novo); const k0 = nk(ps[0]); if (k0 && !w.nome.has(k0)) w.nome.set(k0, novo);
    ps.forEach(p => { const k = nk(p); if (k && !w.chave.has(k)) w.chave.set(k, novo); }); return "novo"; }
  function espalha(id, s, t){
    (juntasDe[id] || []).forEach(([jid, sobe]) => { const J = porId.get(jid); if (J) { poe(J, s, T[Math.min(TETO_J, T.indexOf(t) + sobe)]); info.juntas++; } });
    const k = nk(partes(s)[0]).replace(/^(o|a|os|as|um|uma|the)(?=[a-z]{3})/, "");
    [id + "_l_" + k[0], id + "_l2_" + k.slice(0, 2)].forEach(sid => { const S = porId.get(sid); if (S) { poe(S, s, t); info.stop++; } }); }
  let Q = null, id = "", soNovas = false;   // 20/12: depois da linha "@so-novas", resposta que já existe fica com a raridade que tinha
  for (let linha of ((typeof WIKIDATA_TXT === "string" ? WIKIDATA_TXT + "\n" : "") + String(VARREDURA_TXT)).split("\n")) { yield; linha = linha.trim(); if (!linha || linha.startsWith("#")) continue;
    const m = /^([+>])([crelmu])\s+(.*)$/.exec(linha);
    if (linha === "@so-novas") { soNovas = true; continue; }
    if (!m) { id = linha; Q = porId.get(id) || null; if (!Q) info.semPergunta.push(id); continue; }
    if (!Q) continue;
    const t = m[2], itens = m[3].split(";").map(x => x.trim()).filter(Boolean);
    itens.forEach(s => {
      if (m[1] === "+") { const r = poe(Q, s, t); r === "novo" ? info.add++ : r === "baixou" ? info.mov++ : info.ja++; espalha(id, s, t); }
      else { const it = acha(abre(Q), s); if (!it) { info.semMover.push(id + ": " + s); return; }
        if (it.t !== t) { it.t = t; info.mov++; espalha(id, it.s, t); } }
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
