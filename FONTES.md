# Fontes dos dados

`publicos.js` é gerado por `ferramentas/gerar-publicos.mjs` a partir das bases abaixo. As versões estão fixadas no próprio script.

| Tópico | Base | Licença |
| --- | --- | --- |
| Países e fronteiras, DDI e domínios | [mledoze/countries](https://github.com/mledoze/countries) | ODbL 1.0 |
| Países e fronteiras (população de 2024) | [datasets/population](https://github.com/datasets/population), com dados do Banco Mundial | ODC-PDDL 1.0; os dados do Banco Mundial são CC BY 4.0 |
| Línguas do mundo | Lista revisada à mão e comparada com mledoze/countries | ODbL 1.0 |
| Aeroportos | [OurAirports](https://ourairports.com/data/) | Domínio público |
| Patrimônios da humanidade | Lista do Patrimônio Mundial da Unesco, pelo pacote [@worldwideview/wwv-plugin-unesco-sites](https://www.npmjs.com/package/@worldwideview/wwv-plugin-unesco-sites) | ISC (pacote) |
| Cidades e DDDs | [kelvins/municipios-brasileiros](https://github.com/kelvins/municipios-brasileiros) | MIT, © 2016 Kelvin S. do Prado |
| Cidades e DDDs (escolha das cidades) | [all-the-cities](https://www.npmjs.com/package/all-the-cities), com dados do [GeoNames](https://www.geonames.org/) | MIT; os dados do GeoNames são CC BY 4.0 |
| Mamíferos | [Mammal Diversity Database](https://www.mammaldiversity.org/) | MIT (repositório), © 2020 ASM Mammal Diversity Database |
| Linguagens de programação | [github-linguist/linguist](https://github.com/github-linguist/linguist) | MIT, © 2017 GitHub, Inc. |
| Pokémon | [PokéAPI](https://github.com/PokeAPI/pokeapi) | BSD 3-Clause, © 2013–2023 Paul Hallett e colaboradores |
| Prêmio Nobel (até 2022) | [iaseth/nobel-prize-data](https://github.com/iaseth/nobel-prize-data) | MIT, © Ankur Seth |

## Segunda leva

`publicos2.js` é gerado por `ferramentas/gerar-publicos2.mjs`, também com as versões fixadas.

| Tópico | Base | Licença |
| --- | --- | --- |
| Futebol (Copas até 2022) | [The Fjelstul World Cup Database](https://github.com/jfjelstul/worldcup), © 2023 Joshua C. Fjelstul, Ph.D. | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Futebol (Brasileirão desde 2003) | [adaoduque/Brasileirao_Dataset](https://github.com/adaoduque/Brasileirao_Dataset) | CC BY 4.0 |
| Cinema | [DLu/oscar_data](https://github.com/DLu/oscar_data) | BSD 2-Clause, © 2022 David V. Lu!! |
| Pintura | [National Gallery of Art, Open Data](https://github.com/NationalGalleryOfArt/opendata) | CC0 |
| Literatura | [zygmuntz/goodbooks-10k](https://github.com/zygmuntz/goodbooks-10k) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Astronomia (luas) | [devstronomy/nasa-data-scraper](https://github.com/devstronomy/nasa-data-scraper), com dados da NASA | MIT |
| Astronomia (constelações e estrelas) | [ofrohn/d3-celestial](https://github.com/ofrohn/d3-celestial) | BSD 3-Clause, © 2015 Olaf Frohn |
| Música e Videogames (estúdios) | [TidyTuesday](https://github.com/rfordatascience/tidytuesday) | CC0 |
| Moedas, Bandeiras, Capitais e Códigos de moeda (45 países) | [mledoze/countries](https://github.com/mledoze/countries) | ODbL 1.0 |
| Cidades e DDDs, Estados do Brasil | [kelvins/municipios-brasileiros](https://github.com/kelvins/municipios-brasileiros) | MIT, © 2016 Kelvin S. do Prado |
| Pokémon (gerações 3 e 4) | [PokéAPI](https://github.com/PokeAPI/pokeapi) | BSD 3-Clause |

## CC BY-SA

Os blocos `goleadores`, `premios`, `vices`, `tecnicos` e `finais` (da Fjelstul World Cup Database) e `livros` (do goodbooks-10k) de `publicos2.js` são adaptações: houve seleção de itens, tradução de nomes e mudança de formato. Eles ficam disponíveis sob a CC BY-SA 4.0, e não sob a licença do código. Os autores das bases não têm ligação com o jogo.

Bandeiras: [flag-icons](https://github.com/lipis/flag-icons), MIT, em [bandeiras.LICENSE](bandeiras.LICENSE).

## Bandeiras que não são de países

`bandeiras3.json` e `bandeiras4.json` são gerados por `ferramentas/gerar-bandeiras3.mjs`. Desenhos detalhados foram convertidos em WebP pequeno.

| O quê | Origem | Licença |
| --- | --- | --- |
| Estados do Brasil (menos Alagoas), estados e regiões de outros países, países extintos | [@johnmorrisdotca/hata](https://github.com/johnmorrisdotca/hata), com arquivos do Wikimedia Commons | Domínio público ou CC0 em cada arquivo, conforme o manifesto do pacote; alguns desenhos são do flag-icons (MIT). A de Mississippi é de uso livre |
| Alagoas e cidades brasileiras | [StrategicProjects/flags-brasil](https://github.com/StrategicProjects/flags-brasil), com arquivos do Wikimedia Commons e de prefeituras | Domínio público em cada arquivo usado |
| Territórios, País Basco e dez países | [flag-icons](https://github.com/lipis/flag-icons) | MIT |
| Código internacional de sinais | Desenhado para o jogo | MIT, como o código |

Bandeiras e brasões oficiais podem ter regras de uso próprias em cada lugar, à parte do direito autoral. Aqui elas aparecem só como pergunta.

## ODbL

Os blocos `paises` e `linguas` de `publicos.js` e o bloco `paises` de `publicos2.js` são um banco de dados derivado de mledoze/countries. Eles ficam disponíveis sob a [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/), e não sob a licença do código.

## Escrito à mão

As perguntas dos outros tópicos, os nomes em português e algumas perguntas avulsas de Olimpíadas, Prêmio Nobel e Linguagens de programação foram escritos para o jogo. As cidades-sede olímpicas até 2016 foram comparadas com a base [Olympics do TidyTuesday](https://github.com/rfordatascience/tidytuesday/tree/main/data/2021/2021-07-27).

A segunda leva (`dados2.js`) também tem listas escritas à mão, sobretudo de História, Tecnologia, Dinheiro do Brasil, Literatura, Pintura, Videogames e música brasileira. Elas foram relidas, mas não conferidas uma a uma em fontes externas.

## Marcas

Pokémon e os nomes dos personagens são marcas da Nintendo. O jogo usa os nomes apenas em perguntas, sem imagens, e não tem ligação com a empresa.

## Licença do PokéAPI

Copyright © 2013–2023 Paul Hallett and PokéAPI contributors.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

* Neither the name of PokéAPI nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

## Licença do d3-celestial

Copyright (c) 2015, Olaf Frohn
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

## Licença do oscar_data

BSD 2-Clause License

Copyright (c) 2022, David V. Lu!!
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
