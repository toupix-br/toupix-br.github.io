# Como os arquivos do TOUPIX estão organizados (14/12/2026)

O `index.html` agora tem só o HTML das telas. O CSS e o código que ficavam dentro dele foram para arquivos separados,
**sem mudar nenhuma linha de código**, só de lugar. O navegador carrega na mesma ordem de antes.

## Pastas
- `index.html`: as telas (HTML) e a lista de arquivos que o jogo carrega, em ordem.
- `css/toupix.css`: todo o visual (cores, botões, painéis).
- `css/academico.css`: o visual do Desafio Acadêmico.
- `academico/`: as perguntas do Desafio Acadêmico, um arquivo por matéria (`biologia.js`, `historia.js`…).
  Cada arquivo só é baixado quando a pessoa escolhe a matéria. Para pôr pergunta nova: `["pergunta?", "resposta|outra forma aceita"]`
  dentro do tópico certo (a primeira resposta é a que aparece quando a pessoa erra; número tem que ser exato).
- `js/`: o código que estava dentro do `index.html`, um arquivo por assunto.
- Na raiz continuam os arquivos que já eram separados: perguntas (`dados*.js`, `perguntas-masmorra.js`), bichos, cenas e Masmorra.
- `dados-wikidata.js` (14/12): ~25 mil respostas a mais puxadas do Wikidata (cães, jogadores, músicos, atores, filmes, séries, games, times, cidades, ilhas, montanhas, rios, bichos...). Gerado por script; a raridade vem de em quantas Wikipédias a coisa tem página. Só entra o que não existia, nunca como COMUM. Quem aplica é o `dados-varredura.js` (antes do texto dele).
- `dados-varredura.js` (14/12): respostas a mais e raridades corrigidas nas perguntas escritas à mão. É só texto fácil de editar
  (`+c Resposta|outro jeito` acrescenta; `>c Resposta` muda a raridade). Explicação no começo do arquivo.

## Como o jogo confere a resposta (14/12)
Fica em `js/perguntas.js` (função `acha`). Não liga pra maiúscula, acento, hífen, espaço, artigo e plural ("g shock" = "G-Shock").
Erro de digitação depende só do tamanho da resposta: até 4 letras tem que estar certo · 5 a 8: 1 erro · 9 a 13: 2 · 14+: 3
(nome difícil, com `~`, ganha 1 a mais). Trocar duas letras de lugar conta 1; escrever como se fala ("abacachi", "melansia") conta meio.
Não "corrige" uma palavra que já existe em outra ("cadeia" não vira "cadeira").

## Os arquivos de `js/` (na ordem em que carregam)
| Arquivo | O que tem |
|---|---|
| `idioma.js` | textos em inglês e português |
| `perguntas.js` | monta as perguntas, confere respostas (Wikipédia), utilidades de texto |
| `toupeira.js` | desenho da toupeira |
| `mundo.js` | o subsolo e as camadas |
| `estado-e-som.js` | estado do jogo e sons |
| `fluxo.js` | a cavada: pergunta, resposta, descida |
| `naja-e-roda-da-toca.js` | a Naja, a Roda da Toca e a Naja Party online |
| `menu.js` | menu ☰ |
| `online-modos.js` | salas online, Masmorra e Velocidade |
| `botoes-e-paineis.js` | o que cada botão da tela inicial faz, temas da Livre, estatísticas e coleção |
| `laco.js` | partículas e o laço que desenha a tela |
| `config.js` | configurações e tradução da tela |
| `v6-moedas-e-guarda-roupa.js` | moedas, loja, guarda-roupa, conquistas |
| `v7-arena-naja.js` … `v10-competitivo.js` | as melhorias das versões 7 a 10 |
| `nuvem.js` | código de jogador (progresso na nuvem) |
| `loja-confirma.js` | "Comprar X por N moedas?" |
| `presente-2000.js` | aviso do presente de 2.000 moedas |
| `fim-da-cavada.js` | gráfico do fim da Cavada do Dia |
| `academico-confere.js` | Desafio Acadêmico: correção das respostas (aceita erro de digitação pequeno, recusa outro termo) |
| `academico-sala.js` | Desafio Acadêmico: a sala de aula em pixel art (Naja professora, bichos alunos) |
| `academico.js` | Desafio Acadêmico: o modo (matérias, tópicos, 5 vidas, ranking por matéria) e o botão na tela inicial |
| `firebase.js` | conexão com o Firebase |

## Cuidado ao mexer
- **A ordem dos `<script>` no `index.html` importa.** Um arquivo só pode usar, logo ao carregar, o que veio antes dele.
  (Dentro de um botão ou de uma função que roda depois, pode usar qualquer coisa.)
- Se alguém tem uma cópia antiga do `index.html` (com tudo dentro), **não suba ela por cima**: pegue a versão nova do GitHub primeiro
  e faça a mudança no arquivo certo da pasta `js/`.

## Ranking do Desafio Acadêmico (Firebase)
Fica em `academico/<matéria>/<jogador>` = `{ n: nome, a: acertos, t: hora }`. As regras novas estão no `database.rules.json`
(cada um só escreve o próprio, acertos de 1 a 200, e nunca pode baixar o recorde). Elas só valem depois de coladas
no console do Firebase (Realtime Database → Regras → Publicar).
