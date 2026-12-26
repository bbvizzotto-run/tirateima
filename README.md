# Tira-teima

**Jogue em <https://bbvizzotto-run.github.io/tirateima/>.**

Jogo de duelos de perguntas em português, para o navegador. São sete perguntas por partida, dez segundos cada, e cada acerto faz crescer a sua pilha de moedas.

A inspiração é o ritmo do antigo QuizUp: escolher um tópico e disputar com alguém que não precisa estar online. Nome, visual e perguntas são próprios; o projeto não tem ligação com a marca nem com os seus donos.

## Como rodar no seu computador

O jogo precisa de um servidor local simples, porque carrega as bandeiras de um arquivo à parte:

```sh
python3 -m http.server 8000
```

Depois abra <http://localhost:8000>. O site público é atualizado pelo GitHub Pages a cada mudança na `main`.

## Como jogar

| Adversário | Como funciona |
| --- | --- |
| Máquina Cobre, Prata ou Ouro | Três níveis de acerto e de velocidade |
| Partida gravada | Enfrenta as respostas e os tempos de outra pessoa, com as mesmas perguntas |
| Link de desafio | A partida inteira cabe no fim do endereço; quem abre o link vê um convite e joga quando quiser |
| Você mesmo | Repete a sua melhor partida no tópico, sem somar experiência |

São 27 tópicos em cinco grupos, com cerca de 3.900 perguntas, e também dá para criar tópicos dentro do jogo:

- **Mundo:** Moedas do mundo, Bandeiras, Capitais, Códigos de moeda, Países e fronteiras, Línguas do mundo, Aeroportos e Patrimônios da humanidade
- **Brasil:** Dinheiro do Brasil, Estados do Brasil e Cidades e DDDs
- **Ciência e tecnologia:** Elementos químicos, Astronomia, Tecnologia, Mamíferos, DDI e domínios e Linguagens de programação
- **Esporte e jogos:** Futebol, Olimpíadas, Videogames e Pokémon
- **Cultura:** História, Literatura, Cinema, Música, Pintura e Prêmio Nobel

**Partida mista:** com "Misturar tópicos", dá para marcar dois ou mais. As 7 perguntas se dividem por igual, e a mistura também vai no link de desafio.

**Dois visuais:** o colorido é o padrão, e o sóbrio entra pelo botão "Usar visual sóbrio" na tela inicial ou pelo endereço terminado em `#sobrio`. A escolha fica guardada no navegador. Ele traz um painel com vitórias, recorde e experiência, atalhos para os últimos tópicos e o progresso de cada um. Perguntas, progresso e links são os mesmos.

## Regras

- **Pontos:** 10 pelo acerto e até 10 pela rapidez. A última pergunta vale o dobro, então o máximo é 160.
- **Experiência:** os pontos da partida, mais 40 por terminar e 100 pela vitória.
- **Partida mista:** os pontos de cada pergunta vão para o tópico dela, e o bônus é dividido entre os tópicos sorteados.
- **Níveis:** passar do nível *n* para o seguinte custa 150 × *n* de experiência.

## Como funciona por dentro

Todo adversário é uma gravação: sete respostas e sete tempos, reproduzidos ao lado de quem joga. A máquina só gera a sua gravação na hora. Uma semente de seis caracteres define as perguntas e a ordem das alternativas, e por isso o link de desafio não precisa levar o texto delas.

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Telas, motor do jogo e visual colorido |
| `sobrio.css` | Visual sóbrio |
| `dados.js` | Países, moedas, capitais e perguntas escritas |
| `publicos.js` | Dados extraídos de bases públicas, gerados pelo script |
| `FONTES.md` | Origem e licença de cada base |
| `bandeiras.json` | Desenhos das bandeiras, gerados pelo script |
| `capa.jpg` | Imagem que aparece quando o link é enviado por mensagem |
| `ferramentas/gerar-bandeiras.mjs` | Refaz `bandeiras.json` |
| `ferramentas/gerar-publicos.mjs` | Baixa as bases, confere as listas e refaz `publicos.js` |
| `testes/regras.mjs` | Confere as perguntas e o sorteio |
| `testes/partida.py` | Joga partidas completas no navegador |

O progresso fica no `localStorage`. Quando a página roda como artifact do Claude, ela também usa o banco de dados do artifact para guardar progresso, ranking e partidas gravadas. Fora dele, essa parte fica desligada e o jogo segue funcionando, com os desafios por link.

## Acrescentar perguntas

Em `dados.js`, as listas de perguntas prontas (`BRASIL`, `TECNO`, `ASTRONOMIA` e as terminadas em `_EXTRA`) seguem este formato:

```text
pergunta|resposta certa|errada|errada|errada
```

As outras listas são tabelas, como `obra|autor`, e o jogo sorteia as alternativas erradas entre as demais linhas do mesmo grupo.

Os tópicos feitos com bases públicas saem de `ferramentas/gerar-publicos.mjs`. As listas do script escolhem o que é conhecido o bastante, e os fatos vêm das bases. Se algo não bater, o script para e aponta o item. Para refazer tudo, use `npm install && npm run publicos`.

Mudar as perguntas de um tópico altera o sorteio dele. Aumente `VB` no `index.html` para que os links antigos sejam recusados com um aviso, em vez de abrirem perguntas trocadas. As partidas já gravadas também deixam de corresponder às perguntas.

## Testes

```sh
npm run teste
python testes/partida.py
```

## Limites conhecidos

- Moedas, capitais e símbolos químicos foram conferidos com os pacotes `world-countries` e `periodic-table`. As perguntas dos outros tópicos ainda não foram conferidas em fontes externas.
- Tópicos criados no jogo não geram link de desafio.
- Fora do Claude, progresso e tópicos próprios ficam só no navegador de cada pessoa.
- Dinheiro do Brasil e Tecnologia têm cerca de 25 perguntas cada, e por isso se repetem logo.
- Bolívia e Sérvia ficam fora de Bandeiras, porque os desenhos são pesados demais.

## Licenças

O código segue o arquivo [LICENSE](LICENSE). Os dados públicos têm licenças próprias, descritas em [FONTES.md](FONTES.md). As bandeiras vêm do [flag-icons](https://github.com/lipis/flag-icons), sob licença MIT, em [bandeiras.LICENSE](bandeiras.LICENSE).
