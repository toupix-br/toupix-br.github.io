# Como os arquivos do TOUPIX estão organizados (14/12/2026)

O `index.html` agora tem só o HTML das telas. O CSS e o código que ficavam dentro dele foram para arquivos separados,
**sem mudar nenhuma linha de código**, só de lugar. O navegador carrega na mesma ordem de antes.

## Pastas
- `index.html`: as telas (HTML) e a lista de arquivos que o jogo carrega, em ordem.
- `css/toupix.css`: todo o visual (cores, botões, painéis).
- `js/`: o código que estava dentro do `index.html`, um arquivo por assunto.
- Na raiz continuam os arquivos que já eram separados: perguntas (`dados*.js`, `perguntas-masmorra.js`), bichos, cenas e Masmorra.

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
| `firebase.js` | conexão com o Firebase |

## Cuidado ao mexer
- **A ordem dos `<script>` no `index.html` importa.** Um arquivo só pode usar, logo ao carregar, o que veio antes dele.
  (Dentro de um botão ou de uma função que roda depois, pode usar qualquer coisa.)
- Se alguém tem uma cópia antiga do `index.html` (com tudo dentro), **não suba ela por cima**: pegue a versão nova do GitHub primeiro
  e faça a mudança no arquivo certo da pasta `js/`.
