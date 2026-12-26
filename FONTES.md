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

Bandeiras: [flag-icons](https://github.com/lipis/flag-icons), MIT, em [bandeiras.LICENSE](bandeiras.LICENSE).

## ODbL

Os blocos `paises` e `linguas` de `publicos.js` são um banco de dados derivado de mledoze/countries. Eles ficam disponíveis sob a [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/), e não sob a licença do código.

## Escrito à mão

As perguntas dos outros tópicos, os nomes em português e algumas perguntas avulsas de Olimpíadas, Prêmio Nobel e Linguagens de programação foram escritos para o jogo. As cidades-sede olímpicas até 2016 foram comparadas com a base [Olympics do TidyTuesday](https://github.com/rfordatascience/tidytuesday/tree/main/data/2021/2021-07-27).

## Marcas

Pokémon e os nomes dos personagens são marcas da Nintendo. O jogo usa os nomes apenas em perguntas, sem imagens, e não tem ligação com a empresa.

## Licença do PokéAPI

Copyright © 2013–2023 Paul Hallett and PokéAPI contributors.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

* Neither the name of PokéAPI nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
