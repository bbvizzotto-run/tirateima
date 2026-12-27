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

São 28 tópicos em cinco grupos, com cerca de 7.800 perguntas, e também dá para criar tópicos dentro do jogo:

- **Mundo:** Moedas do mundo, Bandeiras, Capitais, Códigos de moeda, Países e fronteiras, Línguas do mundo, Aeroportos e Patrimônios da humanidade
- **Brasil:** Dinheiro do Brasil, Estados do Brasil, Cidades e DDDs e Bandeiras de cidades
- **Ciência e tecnologia:** Elementos químicos, Astronomia, Tecnologia, Mamíferos, DDI e domínios e Linguagens de programação
- **Esporte e jogos:** Futebol, Olimpíadas, Videogames e Pokémon
- **Cultura:** História, Literatura, Cinema, Música, Pintura e Prêmio Nobel

**Bandeiras** vai além dos países: tem estados do Brasil, estados americanos, províncias e regiões de outros oito países, territórios, países extintos, sinais marítimos e perguntas sobre símbolos e história. As cidades brasileiras ficam num tópico próprio.

**Imagem do placar:** no fim da partida, o jogo monta uma imagem com o resultado, no tema do visual em uso, para compartilhar, copiar ou salvar.

**Tópicos aleatórios:** cada partida sorteia sete tópicos, um por rodada, e você só descobre qual é na hora. A partida seguinte sorteia outros.

**Partida mista:** com "Misturar tópicos", dá para marcar dois ou mais. As 7 perguntas se dividem por igual, e a mistura também vai no link de desafio.

**Menos repetição:** contra a máquina, o jogo guarda as últimas 900 perguntas que você viu e escolhe partidas com o mínimo delas. Nos links de desafio as perguntas são as mesmas para os dois.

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
| `dados2.js` | Segunda leva: mais perguntas escritas e a montagem do banco da edição 2 |
| `placar.js` | Desenha a imagem do placar final |
| `dados3.js` | Monta o banco da edição 3 |
| `publicos2.js` | Segunda leva de bases públicas, gerada pelo script |
| `bandeiras3.js`, `cidades.js` | Nomes das bandeiras que não são de países, gerados pelo script |
| `FONTES.md` | Origem e licença de cada base |
| `bandeiras.json` a `bandeiras4.json` | Desenhos das bandeiras, gerados pelos scripts |
| `capa.jpg` | Imagem que aparece quando o link é enviado por mensagem |
| `ferramentas/gerar-bandeiras.mjs` | Refaz `bandeiras.json` |
| `ferramentas/gerar-publicos.mjs` | Baixa as bases, confere as listas e refaz `publicos.js` |
| `ferramentas/gerar-publicos2.mjs` | Refaz `publicos2.js` e `bandeiras2.json` |
| `ferramentas/gerar-bandeiras3.mjs` | Refaz `bandeiras3.js`, `cidades.js`, `bandeiras3.json` e `bandeiras4.json` |
| `testes/regras.mjs` | Confere as perguntas e o sorteio |
| `testes/partida.py` | Joga partidas completas no navegador |

O progresso fica no `localStorage`. Quando a página roda como artifact do Claude, ela também usa o banco de dados do artifact para guardar progresso, ranking e partidas gravadas. Fora dele, essa parte fica desligada e o jogo segue funcionando, com os desafios por link.

## Acrescentar perguntas

Perguntas novas entram numa edição nova, como `dados3.js`. Em `dados2.js`, as listas de perguntas prontas (`HISTORIA`, `TECNO2`, `BRASIL2`, `ASTRO2` e `MOEDAS_EXTRA`) seguem este formato:

```text
pergunta|resposta certa|errada|errada|errada
```

As outras listas são tabelas, como `obra|autor`, e o jogo sorteia as alternativas erradas entre as demais linhas do mesmo grupo.

Os tópicos feitos com bases públicas saem de `ferramentas/gerar-publicos.mjs` e `ferramentas/gerar-publicos2.mjs`. As listas dos scripts escolhem o que é conhecido o bastante, e os fatos vêm das bases. Se algo não bater, o script para e aponta o item. Para refazer tudo, use `npm install && npm run publicos && npm run publicos2 && npm run bandeiras3`.

### Edições

Mudar as perguntas de um tópico altera o sorteio dele, e um link antigo abriria perguntas trocadas. Por isso o banco tem edições, e o primeiro número do código do desafio (`tt-1…`, `tt-2…`, `tt-3…`) diz qual usar:

- **Edição 1:** só `dados.js` e `publicos.js`. Está congelada, e o teste acusa qualquer mudança nela.
- **Edição 2:** a primeira mais `dados2.js`, `publicos2.js` e `bandeiras3.js`. Também está congelada.
- **Edição 3:** a segunda mais `dados3.js` e `cidades.js`. As cidades saem de Bandeiras e ganham um tópico. É a das partidas novas.

Depois que uma edição entra no ar, mudar as perguntas dela troca as perguntas dos links já enviados. Para mexer no banco, crie a edição seguinte do mesmo modo e aumente `VB` no `index.html`.

## Testes

```sh
npm run teste
python testes/partida.py
```

## Limites conhecidos

- Moedas, capitais e símbolos químicos foram conferidos com os pacotes `world-countries` e `periodic-table`. As que vêm de bases públicas seguem as bases. As escritas à mão foram relidas, mas não conferidas uma a uma em fontes externas.
- Tópicos criados no jogo não geram link de desafio.
- Fora do Claude, progresso e tópicos próprios ficam só no navegador de cada pessoa.
- Dinheiro do Brasil (72) e Patrimônios da humanidade (88) são os tópicos com menos perguntas e se repetem mais cedo.
- Algumas bandeiras estaduais e municipais ficaram de fora porque trazem o próprio nome bem legível ou porque a licença do desenho exige condições extras.

## Licenças

O código segue o arquivo [LICENSE](LICENSE). Os dados públicos têm licenças próprias, descritas em [FONTES.md](FONTES.md). As bandeiras vêm do [flag-icons](https://github.com/lipis/flag-icons), sob licença MIT, em [bandeiras.LICENSE](bandeiras.LICENSE).
