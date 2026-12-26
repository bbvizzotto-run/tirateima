// Segunda leva de dados públicos: gera publicos2.js. Uso: npm run publicos2 (acrescente --revisar para ver os casamentos)
// Como no primeiro script, os fatos vêm das bases; as listas daqui escolhem itens e dão nomes em português.
// Fontes e licenças em FONTES.md.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const raiz = new URL('../', import.meta.url), cache = new URL('.cache/', raiz), requer = createRequire(import.meta.url);
const BASES = {
  ...Object.fromEntries(['award_winners', 'tournament_standings', 'goals', 'manager_appointments', 'matches'].map(f => [`wc_${f}.csv`, `jfjelstul/worldcup/35a8667f518b07469182ae16d35574dd0e7a00fb/data-csv/${f}.csv`])),
  'oscars.csv': 'DLu/oscar_data/c5e9716b7e020e70205d6b95f5a5678526c1b45f/oscars.csv',
  'bras.csv': 'adaoduque/Brasileirao_Dataset/7dca431c6cf0d83cca0c98281ed41ddffb52e19f/campeonato-brasileiro-full.csv',
  'nga.csv': 'NationalGalleryOfArt/opendata/3985cfc3aef687397741b7a055a3c5f56ce0e955/data/constituents.csv',
  'gb.csv': 'zygmuntz/goodbooks-10k/6dd165b555a7b47b2dd36743a425776e641ff50c/books.csv',
  'sat.csv': 'devstronomy/nasa-data-scraper/d66b886c6f3715b0474651fed850e9da2c38fe5c/data/csv/satellites.csv',
  'con.json': 'ofrohn/d3-celestial/7e720a3de062059d4c5400a379146a601d9010e0/data/constellations.json',
  'stn.json': 'ofrohn/d3-celestial/7e720a3de062059d4c5400a379146a601d9010e0/data/starnames.json',
  'rs.csv': 'rfordatascience/tidytuesday/8383fa7db0259757228a67dbe7847a4df3fc64ad/data/2024/2024-05-07/rolling_stone.csv',
  'steam.csv': 'rfordatascience/tidytuesday/8383fa7db0259757228a67dbe7847a4df3fc64ad/data/2019/2019-07-30/video_games.csv',
  'municipios.csv': 'kelvins/municipios-brasileiros/503e2f70bbf1b4b7ec0b1f68b09086ccc38fe861/csv/municipios.csv',
  'estados.csv': 'kelvins/municipios-brasileiros/503e2f70bbf1b4b7ec0b1f68b09086ccc38fe861/csv/estados.csv',
  'pokemon_types.csv': 'PokeAPI/pokeapi/acf7a9d3a061c6865648e8dc6ce970ae664962fc/data/v2/csv/pokemon_types.csv',
  'pokemon_species.csv': 'PokeAPI/pokeapi/acf7a9d3a061c6865648e8dc6ce970ae664962fc/data/v2/csv/pokemon_species.csv',
  'countries.json': 'mledoze/countries/b308798e6a52c231b192eec2fcefeb886a7e16bc/countries.json',
};
fs.mkdirSync(cache, { recursive: true });
async function base(n) {
  const f = new URL(n, cache);
  if (!fs.existsSync(f)) { const r = await fetch('https://raw.githubusercontent.com/' + BASES[n]); if (!r.ok) throw new Error(`${n}: HTTP ${r.status}`); fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); }
  return fs.readFileSync(f, 'utf8');
}
function csv(t, sep = ',', aspas = true) {
  const l = []; let c = '', r = [], q = false;
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; }
    else if (x === '"' && aspas) q = true; else if (x === sep) { r.push(c); c = ''; } else if (x === '\n') { r.push(c); l.push(r); r = []; c = ''; } else if (x !== '\r') c += x;
  }
  if (c || r.length) { r.push(c); l.push(r); }
  const h = l.shift().map(x => x.trim()); return l.filter(x => aspas ? x.length === h.length : x.length > 10).map(x => Object.fromEntries(h.map((k, i) => [k, x[i] ?? ''])));
}
const erros = [], falha = m => erros.push(m), rev = process.argv.includes('--revisar');
const lista = t => t.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
const sem = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const PUB2 = {};

// ---------- Copas do Mundo (até 2022, onde a base termina) ----------
const TIME = Object.fromEntries(lista(`
Germany|Alemanha
West Germany|Alemanha
Brazil|Brasil
Argentina|Argentina
France|França
Hungary|Hungria
Peru|Peru
Poland|Polônia
England|Inglaterra
Portugal|Portugal
Italy|Itália
Spain|Espanha
Uruguay|Uruguai
Netherlands|Holanda
Austria|Áustria
Switzerland|Suíça
Bulgaria|Bulgária
Croatia|Croácia
Ghana|Gana
Colombia|Colômbia
Ecuador|Equador
Cameroon|Camarões
Sweden|Suécia
Belgium|Bélgica
Denmark|Dinamarca
United States|Estados Unidos
Australia|Austrália
Mexico|México
Chile|Chile
Paraguay|Paraguai
Nigeria|Nigéria
Senegal|Senegal
South Korea|Coreia do Sul
Japan|Japão
Romania|Romênia
Ivory Coast|Costa do Marfim
Czechoslovakia|Tchecoslováquia
Russia|Rússia`));
const masc = x => x.tournament_name.includes("Men's"), nome = x => `${x.given_name} ${x.family_name}`.replace('not applicable ', '').trim();
const gols = {};
for (const g of csv(await base('wc_goals.csv')).filter(masc)) if (g.own_goal === '0') { const k = nome(g); (gols[k] ??= { n: 0, t: new Set() }).n++; gols[k].t.add(TIME[g.player_team_name]); }
PUB2.goleadores = Object.entries(gols).filter(([, g]) => g.n >= 4 && g.t.size === 1 && ![...g.t][0]?.startsWith('Tche') && [...g.t][0]).map(([n, g]) => `${n}|${[...g.t][0]}`);
PUB2.premios = {};
for (const p of csv(await base('wc_award_winners.csv')).filter(masc)) { const t = { 'Golden Boot': 'artilheiro', 'Golden Ball': 'melhor', 'Golden Glove': 'goleiro' }[p.award_name]; if (t) (PUB2.premios[`${t} ${p.tournament_id.slice(3)}`] ??= []).push(nome(p)); }
const pos = csv(await base('wc_tournament_standings.csv')).filter(masc), campeao = Object.fromEntries(pos.filter(p => p.position === '1').map(p => [p.tournament_id, p.team_name]));
PUB2.vices = pos.filter(p => p.position === '2').map(p => `${p.tournament_id.slice(3)}|${TIME[p.team_name] || falha('time ' + p.team_name)}`);
PUB2.tecnicos = csv(await base('wc_manager_appointments.csv')).filter(m => campeao[m.tournament_id] === m.team_name).map(m => `${m.tournament_id.slice(3)}|${nome(m).replace('Mário Zagallo', 'Zagallo')}`);
const CID = Object.fromEntries('Montevideo=Montevidéu,Rome=Roma,Paris=Paris,Bern=Berna,Solna=Solna,Santiago=Santiago,London=Londres,Mexico City=Cidade do México,Munich=Munique,Buenos Aires=Buenos Aires,Madrid=Madri,Pasadena=Pasadena,Saint-Denis=Saint-Denis,Yokohama=Yokohama,Berlin=Berlim,Johannesburg=Joanesburgo,Rio de Janeiro=Rio de Janeiro,Moscow=Moscou,Lusail=Lusail'.split(',').map(x => x.split('=')));
PUB2.finais = csv(await base('wc_matches.csv')).filter(m => masc(m) && m.stage_name === 'final').map(m => `${m.tournament_id.slice(3)}|${CID[m.city_name] || falha('cidade ' + m.city_name)}`);

// ---------- Brasileirão por pontos corridos: campeão e vice calculados a partir dos jogos ----------
const CLUBE = { 'Sao Paulo': 'São Paulo', Gremio: 'Grêmio', 'Atletico-MG': 'Atlético Mineiro', 'Athletico-PR': 'Athletico Paranaense', 'Botafogo-RJ': 'Botafogo', 'Gremio Prudente': 0, Barueri: 0, 'Santo Andre': 'Santo André', 'Sao Caetano': 'São Caetano', Parana: 'Paraná Clube', 'Atletico-GO': 'Atlético Goianiense', Goias: 'Goiás', Avai: 'Avaí', Criciuma: 'Criciúma', Ceara: 0, 'America-MG': 0, 'America-RN': 0, Bahia: 0, Vitoria: 'Vitória', Nautico: 'Náutico', Cuiaba: 'Cuiabá', Bragantino: 'Red Bull Bragantino', Portuguesa: 'Portuguesa' };
const clube = n => CLUBE[n] ?? n, tab = {}, uf = {}, jogos = {};
for (const j of csv(await base('bras.csv'))) {
  const [, m, a] = j.data.split('/').map(Number), ano = a - (a === 2021 && m < 4 ? 1 : 0), t = (tab[ano] ??= {}), x = +j.mandante_Placar, y = +j.visitante_Placar;
  jogos[ano] = (jogos[ano] || 0) + 1; uf[j.mandante] = j.mandante_Estado;
  t[j.mandante] = (t[j.mandante] || 0) + (x > y ? 3 : +(x === y)); t[j.visitante] = (t[j.visitante] || 0) + (y > x ? 3 : +(x === y));
}
PUB2.brasileirao = Object.keys(tab).filter(a => a <= 2005 || jogos[a] >= 379).map(a => { const o = Object.entries(tab[a]).sort((p, q) => q[1] - p[1]); return [a, clube(o[0][0]), clube(o[1][0])].join('|'); });
const ESTADOS = Object.fromEntries(csv(await base('estados.csv')).map(e => [e.codigo_uf, e])), porSigla = Object.fromEntries(Object.values(ESTADOS).map(e => [e.uf, e.nome]));
PUB2.clubes = Object.entries(uf).filter(([n]) => clube(n)).map(([n, e]) => `${clube(n)}|${porSigla[e]}`);

// ---------- Oscar ----------
const PT = Object.fromEntries(lista(`
Casablanca|Casablanca
Rebecca|Rebecca, a Mulher Inesquecível
Gone with the Wind|...E o Vento Levou
All about Eve|A Malvada
On the Waterfront|Sindicato de Ladrões
Ben-Hur|Ben-Hur
The Apartment|Se Meu Apartamento Falasse
West Side Story|Amor, Sublime Amor
Lawrence of Arabia|Lawrence da Arábia
My Fair Lady|Minha Bela Dama
The Sound of Music|A Noviça Rebelde
In the Heat of the Night|No Calor da Noite
Midnight Cowboy|Perdidos na Noite
Patton|Patton, Rebelde ou Herói?
The French Connection|Operação França
The Godfather|O Poderoso Chefão
The Sting|Golpe de Mestre
The Godfather Part II|O Poderoso Chefão 2
One Flew over the Cuckoo's Nest|Um Estranho no Ninho
Rocky|Rocky, um Lutador
Annie Hall|Noivo Neurótico, Noiva Nervosa
The Deer Hunter|O Franco-Atirador
Kramer vs. Kramer|Kramer vs. Kramer
Ordinary People|Gente como a Gente
Raging Bull|Touro Indomável
Chariots of Fire|Carruagens de Fogo
Gandhi|Gandhi
Terms of Endearment|Laços de Ternura
Amadeus|Amadeus
Out of Africa|Entre Dois Amores
Platoon|Platoon
The Last Emperor|O Último Imperador
Rain Man|Rain Man
Driving Miss Daisy|Conduzindo Miss Daisy
Dances With Wolves|Dança com Lobos
The Silence of the Lambs|O Silêncio dos Inocentes
Unforgiven|Os Imperdoáveis
Schindler's List|A Lista de Schindler
Forrest Gump|Forrest Gump
Braveheart|Coração Valente
The English Patient|O Paciente Inglês
Titanic|Titanic
Shakespeare in Love|Shakespeare Apaixonado
Saving Private Ryan|O Resgate do Soldado Ryan
American Beauty|Beleza Americana
Gladiator|Gladiador
Traffic|Traffic
A Beautiful Mind|Uma Mente Brilhante
Chicago|Chicago
The Lord of the Rings: The Return of the King|O Senhor dos Anéis: O Retorno do Rei
Million Dollar Baby|Menina de Ouro
Crash|Crash: No Limite
Brokeback Mountain|O Segredo de Brokeback Mountain
The Departed|Os Infiltrados
No Country for Old Men|Onde os Fracos Não Têm Vez
Slumdog Millionaire|Quem Quer Ser um Milionário?
The Hurt Locker|Guerra ao Terror
The King's Speech|O Discurso do Rei
The Artist|O Artista
Argo|Argo
Life of Pi|As Aventuras de Pi
12 Years a Slave|12 Anos de Escravidão
Gravity|Gravidade
Birdman or (The Unexpected Virtue of Ignorance)|Birdman
Spotlight|Spotlight: Segredos Revelados
The Revenant|O Regresso
Moonlight|Moonlight: Sob a Luz do Luar
La La Land|La La Land
The Shape of Water|A Forma da Água
Green Book|Green Book: O Guia
Roma|Roma
Parasite|Parasita
Nomadland|Nomadland
CODA|No Ritmo do Coração
The Power of the Dog|Ataque dos Cães
Everything Everywhere All at Once|Tudo em Todo o Lugar ao Mesmo Tempo
Oppenheimer|Oppenheimer
Anora|Anora
One Battle after Another|Uma Batalha Após a Outra
On Golden Pond|Num Lago Dourado
The Color of Money|A Cor do Dinheiro
Wall Street|Wall Street: Poder e Cobiça
My Left Foot|Meu Pé Esquerdo
Scent of a Woman|Perfume de Mulher
Philadelphia|Filadélfia
Leaving Las Vegas|Despedida em Las Vegas
As Good as It Gets|Melhor É Impossível
Life Is Beautiful|A Vida É Bela
Training Day|Dia de Treinamento
The Pianist|O Pianista
Mystic River|Sobre Meninos e Lobos
Ray|Ray
Capote|Capote
The Last King of Scotland|O Último Rei da Escócia
There Will Be Blood|Sangue Negro
Milk|Milk: A Voz da Igualdade
Crazy Heart|Coração Louco
Lincoln|Lincoln
Dallas Buyers Club|Clube de Compras Dallas
The Theory of Everything|A Teoria de Tudo
Manchester by the Sea|Manchester à Beira-Mar
Darkest Hour|O Destino de uma Nação
Bohemian Rhapsody|Bohemian Rhapsody
Joker|Coringa
The Father|Meu Pai
King Richard|King Richard: Criando Campeãs
The Whale|A Baleia
The Brutalist|O Brutalista
Sinners|Pecadores
Sophie's Choice|A Escolha de Sofia
Moonstruck|Feitiço da Lua
The Accused|Acusados
Misery|Louca Obsessão
Howards End|Retorno a Howards End
The Piano|O Piano
Dead Man Walking|Os Últimos Passos de um Homem
Fargo|Fargo
Boys Don't Cry|Meninos Não Choram
Erin Brockovich|Erin Brockovich
Monster's Ball|A Última Ceia
The Hours|As Horas
Monster|Monster: Desejo Assassino
Walk the Line|Johnny & June
The Queen|A Rainha
La Vie en Rose|Piaf: Um Hino ao Amor
The Reader|O Leitor
The Blind Side|Um Sonho Possível
Black Swan|Cisne Negro
The Iron Lady|A Dama de Ferro
Silver Linings Playbook|O Lado Bom da Vida
Blue Jasmine|Blue Jasmine
Still Alice|Para Sempre Alice
Room|O Quarto de Jack
Three Billboards outside Ebbing, Missouri|Três Anúncios para um Crime
The Favourite|A Favorita
Judy|Judy: Muito Além do Arco-Íris
The Eyes of Tammy Faye|Os Olhos de Tammy Faye
Poor Things|Pobres Criaturas
Hamnet|Hamnet: A Vida Antes de Hamlet`));
const usados = new Set(), CAT = { 'BEST PICTURE': 'filme', DIRECTING: 'direção', 'ACTOR IN A LEADING ROLE': 'ator', 'ACTRESS IN A LEADING ROLE': 'atriz' };
PUB2.oscar = csv(await base('oscars.csv'), '\t', false).filter(o => o.Winner === 'True' && CAT[o.CanonicalCategory] && +o.Ceremony > 7 && PT[o.Film]).map(o => {
  usados.add(o.Film);
  return [CAT[o.CanonicalCategory], 1928 + +o.Ceremony, PT[o.Film], CAT[o.CanonicalCategory] === 'filme' ? '' : o.Name.replace('Daniel Day Lewis', 'Daniel Day-Lewis').replace(' and ', ' e ')].join('|');
});
for (const f in PT) if (!usados.has(f)) falha(`Oscar: ${f} não achado entre os premiados`);

// ---------- discos: as três listas de melhores álbuns da Rolling Stone ----------
const ARTISTA = { 'Rolling Stones': 'The Rolling Stones', Beyonce: 'Beyoncé', Bjork: 'Björk', 'Jimi Hendrix Experience': 'Jimi Hendrix', 'Tracey Chapman': 'Tracy Chapman', 'John Prince': 'John Prine' };
// Só artistas conhecidos o bastante para uma pergunta de dez segundos
const FAMA = new Set("The Beatles,Marvin Gaye,The Beach Boys,Joni Mitchell,Bob Dylan,Stevie Wonder,Nirvana,The Rolling Stones,Fleetwood Mac,The Clash,Prince,Lauryn Hill,Elvis Presley,Miles Davis,Michael Jackson,Aretha Franklin,The Velvet Underground,Jimi Hendrix,Kanye West,Bruce Springsteen,Kendrick Lamar,Radiohead,John Lennon,The Notorious B.I.G.,James Brown,U2,The Who,Led Zeppelin,Beyoncé,Amy Winehouse,David Bowie,Eagles,Dr. Dre,Talking Heads,Sex Pistols,Pink Floyd,Nas,Bob Marley,Paul Simon,John Coltrane,Jay-Z,Simon & Garfunkel,Ray Charles,Creedence Clearwater Revival,Guns N' Roses,Billy Joel,Kate Bush,Alanis Morissette,N.W.A,Neil Young,AC/DC,Otis Redding,Frank Ocean,Johnny Cash,Elton John,Metallica,Taylor Swift,Drake,R.E.M.,Frank Sinatra,Cream,Ramones,Lou Reed,Janet Jackson,The Smiths,The Strokes,The Cure,Janis Joplin,Nine Inch Nails,Beastie Boys,Queen,Black Sabbath,Portishead,Fugees,Adele,Blondie,Pixies,Eminem,Jefferson Airplane,Jeff Buckley,Santana,Arcade Fire,George Michael,Patti Smith,Joy Division,Oasis,Elvis Costello,KISS,The Police,Pearl Jam,Rod Stewart,Aerosmith,Cyndi Lauper,Red Hot Chili Peppers,Peter Gabriel,Green Day,Leonard Cohen,Sade,Björk,Cat Stevens,Nina Simone,Tom Petty,TLC,Madonna,Rihanna,Daft Punk,Kraftwerk,Massive Attack,Herbie Hancock,Dolly Parton,New Order,Coldplay,Eric Clapton,50 Cent,Barry White,Donna Summer,Destiny's Child,Shania Twain,Beck,Billie Holiday,Public Enemy,Carole King,Lil Wayne,No Doubt,Depeche Mode,The Byrds,Grateful Dead".split(','));
PUB2.discos = csv(await base('rs.csv')).map(d => ({ a: ARTISTA[d.clean_name] || d.clean_name, d: d.album, y: d.release_year, p: Math.min(...['rank_2003', 'rank_2012', 'rank_2020'].map(k => +d[k] || 999)) }))
  .filter(d => FAMA.has(d.a) && !/greatest|greatist|anthology|best of|collection|chronicle|complete|golden|legend|kronikles|box|hits|sessions|star time|singles|live |mr\. excitement|christmas|back to mono|birth of soul|dictionary|soundtrack|sound track/i.test(d.d) && !/various|spector|little walter|howlin/i.test(d.a) && !sem(d.d).includes(sem(d.a).replace(/^the /, '')))
  .sort((a, b) => a.p - b.p).map(d => [d.d, d.a, d.y].join('|'));

// ---------- luas, constelações e estrelas ----------
const LUA = Object.fromEntries(lista(`
Deimos|Deimos
Io|Io
Callisto|Calisto
Amalthea|Amalteia
Himalia|Himalia
Thebe|Tebe
Adrastea|Adrasteia
Metis|Métis
Mimas|Mimas
Tethys|Tétis
Dione|Dione
Rhea|Reia
Hyperion|Hipérion
Iapetus|Jápeto
Phoebe|Febe
Janus|Jano
Epimetheus|Epimeteu
Prometheus|Prometeu
Pandora|Pandora
Pan|Pã
Daphnis|Dáfnis
Telesto|Telesto
Calypso|Calipso
Ariel|Ariel
Umbriel|Umbriel
Oberon|Oberon
Miranda|Miranda
Cordelia|Cordélia
Ophelia|Ofélia
Desdemona|Desdêmona
Juliet|Julieta
Portia|Pórcia
Puck|Puck
Caliban|Caliban
Prospero|Próspero
Sycorax|Sycorax
Nereid|Nereida
Naiad|Náiade
Despina|Despina
Galatea|Galateia
Larissa|Larissa
Proteus|Proteu
Nix|Nix
Hydra|Hidra
Kerberos|Cérbero
Styx|Estige`).map(([a, b]) => [a, b]));
const PLANETA = { Mars: 'Marte', Jupiter: 'Júpiter', Saturn: 'Saturno', Uranus: 'Urano', Neptune: 'Netuno', Pluto: 'Plutão' }, luas = Object.fromEntries(csv(await base('sat.csv')).map(s => [s.name, PLANETA[s.planet]]));
PUB2.luas = Object.entries(LUA).map(([en, pt]) => `${pt}|${luas[en] || falha('lua ' + en)}`);
const CONST = 'Ant=Máquina Pneumática,Aps=Ave-do-Paraíso,Aqr=Aquário,Aql=Águia,Ara=Altar,Ari=Áries,Aur=Cocheiro,Boo=Boieiro,Cae=Buril,Cam=Girafa,Cnc=Câncer,CVn=Cães de Caça,CMa=Cão Maior,CMi=Cão Menor,Cap=Capricórnio,Car=Carina,Cen=Centauro,Cep=Cefeu,Cet=Baleia,Cha=Camaleão,Cir=Compasso,Col=Pomba,Com=Cabeleira de Berenice,CrA=Coroa Austral,CrB=Coroa Boreal,Crv=Corvo,Crt=Taça,Cru=Cruzeiro do Sul,Cyg=Cisne,Del=Delfim,Dor=Dourado,Dra=Dragão,Equ=Cavalo Menor,For=Fornalha,Gem=Gêmeos,Gru=Grou,Hor=Relógio,Ind=Índio,Lac=Lagarto,Leo=Leão,Lep=Lebre,Lib=Libra,Lup=Lobo,Lyn=Lince,Lyr=Lira,Men=Mesa,Mic=Microscópio,Mon=Unicórnio,Mus=Mosca,Nor=Esquadro,Oct=Oitante,Oph=Ofiúco,Ori=Órion,Pav=Pavão,Peg=Pégaso,Per=Perseu,Phe=Fênix,Pic=Pintor,Psc=Peixes,PsA=Peixe Austral,Pup=Popa,Pyx=Bússola,Ret=Retículo,Sge=Flecha,Sgr=Sagitário,Sco=Escorpião,Scl=Escultor,Sct=Escudo,Sex=Sextante,Tau=Touro,Tel=Telescópio,Tri=Triângulo,Tuc=Tucano,UMa=Ursa Maior,UMi=Ursa Menor,Vel=Vela,Vir=Virgem,Vol=Peixe Voador,Vul=Raposa'.split(',').map(x => x.split('=')), constPt = Object.fromEntries(CONST);
const latim = Object.fromEntries(JSON.parse(await base('con.json')).features.map(f => [f.id, f.properties.la.replace('Maior', 'Major')]));
for (const [id] of CONST) if (!latim[id]) falha(`constelação ${id}`);
// Só as que não ficam óbvias pela semelhança com o português
PUB2.constelacoes = CONST.filter(([id, pt]) => sem(pt).slice(0, 3) !== sem(latim[id] || '').slice(0, 3)).map(([id, pt]) => `${latim[id]}|${pt}`);
const estrelas = {}; for (const e of Object.values(JSON.parse(await base('stn.json')))) if (e.name) (estrelas[e.name] ??= new Set()).add(e.c);
PUB2.estrelas = 'Aldebaran,Rigel,Betelgeuse,Bellatrix,Capella,Sirius,Canopus,Castor,Pollux,Procyon,Regulus,Denebola,Spica,Arcturus,Antares,Vega,Altair,Deneb,Fomalhaut,Achernar,Algol,Polaris,Mira,Hamal,Alphard,Dubhe,Merak,Mizar,Alcor,Shaula,Hadar,Rigil Kentaurus,Mimosa,Gacrux,Alnilam,Alnitak,Mintaka,Saiph,Alcyone,Mirfak,Kochab,Albireo,Alpheratz,Mirach,Schedar,Thuban,Rasalhague,Nunki,Diphda,Gomeisa'.split(',').map(n => { const c = estrelas[n]; if (c?.size !== 1 || !(constPt[[...c][0]] || { And: 1, Cas: 1, Eri: 1, Hya: 1 }[[...c][0]])) { if (n !== 'Schedar') falha(`estrela ${n}: ${c && [...c]}`); return ''; } const i = [...c][0]; return `${n}|${constPt[i] || { And: 'Andrômeda', Cas: 'Cassiopeia', Eri: 'Erídano', Hya: 'Hidra' }[i]}`; }).filter(Boolean);

// ---------- pintores: nome em português ou de uso corrente | nome na base da National Gallery of Art ----------
const NAC = { Dutch: 'Holandesa', Netherlandish: 0, Flemish: 0, Spanish: 'Espanhola', French: 'Francesa', Italian: 'Italiana', German: 'Alemã', British: 'Britânica', American: 'Norte-americana', Belgian: 'Belga', Swiss: 'Suíça', Austrian: 'Austríaca', Norwegian: 'Norueguesa', Russian: 'Russa', Mexican: 'Mexicana', Japanese: 'Japonesa', Colombian: 'Colombiana', Brazilian: 'Brasileira', Swedish: 'Sueca', Hungarian: 'Húngara', Romanian: 'Romena' };
const nga = {}; for (const c of csv(await base('nga.csv'))) if (c.constituenttype === 'individual' && c.nationality && c.beginyear) nga[c.forwarddisplayname] ??= c;
PUB2.pintores = lista(`
Vincent van Gogh|Vincent van Gogh
Johannes Vermeer|Johannes Vermeer
Rembrandt|Rembrandt van Rijn
Piet Mondrian|Piet Mondrian
Frans Hals|Frans Hals
Pablo Picasso|Pablo Picasso
Salvador Dalí|Salvador Dalí
Joan Miró|Joan Miró
Francisco de Goya|Francisco Goya
Diego Velázquez|Diego Velázquez
Claude Monet|Claude Monet
Édouard Manet|Edouard Manet
Edgar Degas|Edgar Degas
Paul Cézanne|Paul Cezanne
Paul Gauguin|Paul Gauguin
Henri Matisse|Henri Matisse
Pierre-Auguste Renoir|Auguste Renoir
Georges Seurat|Georges Seurat
Henri de Toulouse-Lautrec|Henri de Toulouse-Lautrec
Eugène Delacroix|Eugène Delacroix
Gustave Courbet|Gustave Courbet
Georges Braque|Georges Braque
Berthe Morisot|Berthe Morisot
Leonardo da Vinci|Leonardo da Vinci
Rafael|Raphael
Sandro Botticelli|Sandro Botticelli
Caravaggio|Caravaggio
Ticiano|Titian
Tintoretto|Jacopo Tintoretto
Amedeo Modigliani|Amedeo Modigliani
Canaletto|Canaletto
Albrecht Dürer|Albrecht Dürer
Caspar David Friedrich|Caspar David Friedrich
Max Ernst|Max Ernst
Gerhard Richter|Gerhard Richter
Ernst Ludwig Kirchner|Ernst Ludwig Kirchner
William Turner|Joseph Mallord William Turner
John Constable|John Constable
Thomas Gainsborough|Thomas Gainsborough
William Blake|William Blake
Francis Bacon|Francis Bacon
Lucian Freud|Lucian Freud
David Hockney|David Hockney
Edward Hopper|Edward Hopper
Jackson Pollock|Jackson Pollock
Andy Warhol|Andy Warhol
Roy Lichtenstein|Roy Lichtenstein
Georgia O'Keeffe|Georgia O'Keeffe
Winslow Homer|Winslow Homer
Jasper Johns|Jasper Johns
Jean-Michel Basquiat|Jean-Michel Basquiat
René Magritte|René Magritte
Alberto Giacometti|Alberto Giacometti
Gustav Klimt|Gustav Klimt
Egon Schiele|Egon Schiele
Edvard Munch|Edvard Munch
Wassily Kandinsky|Wassily Kandinsky
Diego Rivera|Diego Rivera
José Clemente Orozco|José Clemente Orozco
Utagawa Hiroshige|Utagawa Hiroshige
Fernando Botero|Fernando Botero`).map(([pt, en]) => { const c = nga[en], n = c && NAC[c.nationality]; if (rev && !n) console.log('pintor fora:', pt, c?.nationality); return n ? `${pt}|${n}|${c.beginyear}` : ''; }).filter(Boolean);

// ---------- livros: título em português | título na base | autor em português ----------
const gb = csv(await base('gb.csv')).map(b => ({ ...b, k: sem(b.original_title || b.title), t: sem(b.title) }));
PUB2.livros = lista(`
O Apanhador no Campo de Centeio|The Catcher in the Rye|J. D. Salinger
O Sol É para Todos|To Kill a Mockingbird|Harper Lee
O Grande Gatsby|The Great Gatsby|F. Scott Fitzgerald
O Senhor das Moscas|Lord of the Flies|William Golding
As Vinhas da Ira|The Grapes of Wrath|John Steinbeck
Ratos e Homens|Of Mice and Men|John Steinbeck
Jogos Vorazes|The Hunger Games|Suzanne Collins
O Código Da Vinci|The Da Vinci Code|Dan Brown
Anjos e Demônios|Angels & Demons|Dan Brown
A Menina que Roubava Livros|The Book Thief|Markus Zusak
O Caçador de Pipas|The Kite Runner|Khaled Hosseini
A Culpa É das Estrelas|The Fault in Our Stars|John Green
Crepúsculo|Twilight|Stephenie Meyer
Garota Exemplar|Gone Girl|Gillian Flynn
O Diário de Anne Frank|Het Achterhuis|Anne Frank
Clube da Luta|Fight Club|Chuck Palahniuk
O Guia do Mochileiro das Galáxias|The Hitchhiker's Guide to the Galaxy|Douglas Adams
O Nome do Vento|The Name of the Wind|Patrick Rothfuss
A Guerra dos Tronos|A Game of Thrones|George R. R. Martin
As Crônicas de Nárnia|The Chronicles of Narnia|C. S. Lewis
Jane Eyre|Jane Eyre|Charlotte Brontë
O Morro dos Ventos Uivantes|Wuthering Heights|Emily Brontë
Razão e Sensibilidade|Sense and Sensibility|Jane Austen
Emma|Emma|Jane Austen
Grandes Esperanças|Great Expectations|Charles Dickens
Um Conto de Duas Cidades|A Tale of Two Cities|Charles Dickens
A Ilha do Tesouro|Treasure Island|Robert Louis Stevenson
O Médico e o Monstro|Strange Case of Dr Jekyll and Mr Hyde|Robert Louis Stevenson
As Aventuras de Huckleberry Finn|The Adventures of Huckleberry Finn|Mark Twain
As Aventuras de Tom Sawyer|The Adventures of Tom Sawyer|Mark Twain
Mulherzinhas|Little Women|Louisa May Alcott
O Jardim Secreto|The Secret Garden|Frances Hodgson Burnett
O Chamado Selvagem|The Call of the Wild|Jack London
A Letra Escarlate|The Scarlet Letter|Nathaniel Hawthorne
Ardil-22|Catch-22|Joseph Heller
Matadouro-Cinco|Slaughterhouse-Five|Kurt Vonnegut
Laranja Mecânica|A Clockwork Orange|Anthony Burgess
Lolita|Lolita|Vladimir Nabokov
On the Road|On the Road|Jack Kerouac
A Redoma de Vidro|The Bell Jar|Sylvia Plath
Um Estranho no Ninho|One Flew Over the Cuckoo's Nest|Ken Kesey
Adeus às Armas|A Farewell to Arms|Ernest Hemingway
Por Quem os Sinos Dobram|For Whom the Bell Tolls|Ernest Hemingway
O Sol Também se Levanta|The Sun Also Rises|Ernest Hemingway
Mrs. Dalloway|Mrs. Dalloway|Virginia Woolf
Ao Farol|To the Lighthouse|Virginia Woolf
O Som e a Fúria|The Sound and the Fury|William Faulkner
Coração das Trevas|Heart of Darkness|Joseph Conrad
Amada|Beloved|Toni Morrison
A Cor Púrpura|The Color Purple|Alice Walker
A Estrada|The Road|Cormac McCarthy
O Silêncio dos Inocentes|The Silence of the Lambs|Thomas Harris
Carrie, a Estranha|Carrie|Stephen King
O Cemitério|Pet Sematary|Stephen King
Neuromancer|Neuromancer|William Gibson
Fundação|Foundation|Isaac Asimov
Jurassic Park|Jurassic Park|Michael Crichton
A Mão Esquerda da Escuridão|The Left Hand of Darkness|Ursula K. Le Guin
Androides Sonham com Ovelhas Elétricas?|Do Androids Dream of Electric Sheep?|Philip K. Dick
Deuses Americanos|American Gods|Neil Gaiman
Coraline|Coraline|Neil Gaiman
Norwegian Wood|ノルウェイの森|Haruki Murakami
Anna Kariênina|Анна Каренина|Liev Tolstói
Os Irmãos Karamázov|Братья Карамазовы|Fiódor Dostoiévski
O Conde de Monte Cristo|Le Comte de Monte-Cristo|Alexandre Dumas
Os Três Mosqueteiros|Les Trois Mousquetaires|Alexandre Dumas
Cândido|Candide|Voltaire
O Processo|Der Proceß|Franz Kafka
Sidarta|Siddhartha|Hermann Hesse
O Lobo da Estepe|Der Steppenwolf|Hermann Hesse
O Perfume|Das Parfum|Patrick Süskind
O Amor nos Tempos do Cólera|El amor en los tiempos del cólera|Gabriel García Márquez
A Casa dos Espíritos|La casa de los espíritus|Isabel Allende
A Sombra do Vento|La sombra del viento|Carlos Ruiz Zafón
Os Homens que Não Amavam as Mulheres|Män som hatar kvinnor|Stieg Larsson
O Mundo de Sofia|Sofies verden|Jostein Gaarder
A Insustentável Leveza do Ser|Nesnesitelná lehkost bytí|Milan Kundera
Persépolis|Persepolis|Marjane Satrapi
Maus|Maus|Art Spiegelman
Watchmen|Watchmen|Alan Moore`).map(([pt, en, autor]) => {
  const chave = sem(autor.split(' ').at(-1)).slice(0, 4), b = gb.filter(x => (x.k.startsWith(sem(en)) || x.t.startsWith(sem(en))) && (sem(x.authors).includes(chave) || /tolst|dosto|dostoy/.test(sem(x.authors)))).sort((p, q) => q.ratings_count - p.ratings_count)[0];
  if (!b) { if (rev) console.log('livro sem par na base:', pt); return `${pt}|${autor}|`; }
  if (rev) console.log(pt, '=', b.title, '/', b.authors, b.original_publication_year);
  // Anos que a base traz errados ou de coletânea ficam sem pergunta de data
  const duvidoso = /^(On the Road|A Ilha do Tesouro|Grandes Esperanças|As Crônicas de Nárnia|Maus|Watchmen|Um Estranho|Adeus)/.test(pt);
  return `${pt}|${autor}|${duvidoso ? '' : +b.original_publication_year || ''}`;
});

// ---------- jogos: estúdio conferido na base da Steam ----------
const steam = Object.fromEntries(csv(await base('steam.csv')).map(j => [sem(j.game), sem(j.developer)]));
PUB2.estudios = lista(`
Counter-Strike: Global Offensive|Valve
Left 4 Dead 2|Valve
Portal 2|Valve
Dota 2|Valve
Terraria|Re-Logic
Rust|Facepunch
Garry's Mod|Facepunch
Borderlands 2|Gearbox
Sid Meier's Civilization V|Firaxis
Call of Duty: Modern Warfare 2|Infinity Ward
Rocket League|Psyonix
Cities: Skylines|Colossal Order
Fallout 4|Bethesda
Dead by Daylight|Behaviour
Don't Starve Together|Klei
Warframe|Digital Extremes
Path of Exile|Grinding Gear
War Thunder|Gaijin
Euro Truck Simulator 2|SCS Software
Castle Crashers|The Behemoth
Monster Hunter: World|Capcom
Tom Clancy's Rainbow Six Siege|Ubisoft
Life is Strange - Episode 1|Dontnod
Stardew Valley|ConcernedApe
Cuphead|Studio MDHR
Hollow Knight|Team Cherry
Celeste|Matt Makes Games
Undertale|Toby Fox
Limbo|Playdead
Braid|Number None
Super Meat Boy|Team Meat
Papers, Please|Lucas Pope
FTL: Faster Than Light|Subset Games
BioShock Infinite|Irrational Games
Dishonored|Arkane
The Walking Dead|Telltale
Outlast|Red Barrels
Subnautica|Unknown Worlds
No Man's Sky|Hello Games
Slay the Spire|Mega Crit
Kerbal Space Program|Squad
Hotline Miami|Dennaton
Euro Truck Simulator|SCS Software`).filter(([j, e]) => { const d = steam[sem(j)], ok = d && d.replace(/[^a-z0-9]/g, '').includes(sem(e).replace(/[^a-z0-9]/g, '')); if (!ok && rev) console.log('jogo fora:', j, d); return ok; }).map(([j, e]) => `${j.replace(' - Episode 1', '')}|${e}`);

// ---------- cidades de 55 a 100 mil habitantes e DDDs por estado ----------
const muni = csv(await base('municipios.csv')), nomes = {}; for (const m of muni) (nomes[m.nome] ??= []).push(m);
const velhas = new Set(new Function(fs.readFileSync(new URL('publicos.js', raiz), 'utf8') + ';return PUB.cidades')().map(c => c.split('|')[0])), medias = new Set();
for (const c of requer('all-the-cities')) if (c.country === 'BR' && c.population >= 55000 && !velhas.has(c.name) && nomes[c.name]?.length === 1 && !/^(Planaltina|Rio Grande)$/.test(c.name)) medias.add(c.name);
PUB2.cidades = [...medias].map(n => { const m = nomes[n][0], e = ESTADOS[m.codigo_uf]; return [n, e.nome, m.ddd, e.regiao].join('|'); });
const dddUf = {}; for (const m of muni) (dddUf[m.ddd] ??= new Set()).add(ESTADOS[m.codigo_uf].nome);
PUB2.ddds = Object.entries(dddUf).filter(([, s]) => s.size === 1).map(([d, s]) => `${d}|${[...s][0]}`);
PUB2.estados = Object.values(ESTADOS).map(e => `${e.nome}|${e.uf}|${e.regiao}`);

// ---------- pokémon da terceira e da quarta geração ----------
const TIPOS = ['', 'Normal', 'Lutador', 'Voador', 'Venenoso', 'Terrestre', 'Pedra', 'Inseto', 'Fantasma', 'Aço', 'Fogo', 'Água', 'Planta', 'Elétrico', 'Psíquico', 'Gelo', 'Dragão', 'Sombrio', 'Fada'], tipos = {};
for (const t of csv(await base('pokemon_types.csv'))) (tipos[t.pokemon_id] ??= [])[t.slot - 1] = TIPOS[t.type_id];
const poke = csv(await base('pokemon_species.csv')), np = p => ({ 'mime-jr': 'Mime Jr.', 'porygon-z': 'Porygon-Z' })[p.identifier] || p.identifier[0].toUpperCase() + p.identifier.slice(1);
PUB2.pokemon = poke.filter(p => +p.id > 251 && +p.id <= 493 && !/deoxys|wormadam|giratina|shaymin|rotom|arceus|castform|burmy/.test(p.identifier)).map(p => { const ev = poke.filter(q => q.evolves_from_species_id === p.id); return [np(p), tipos[p.id].join(' e '), ev.length === 1 && +ev[0].id <= 493 ? np(ev[0]) : ''].join('|'); });

// ---------- países que faltavam: iso | "do/da" + nome | capital | moeda | código | região ----------
const PA = lista(`
cy|de Chipre|Nicósia|Euro|-|E
li|de Liechtenstein|Vaduz|Franco|-|E
ad|de Andorra|Andorra-a-Velha|Euro|-|E
me|de Montenegro|Podgorica|Euro|-|E
lu|de Luxemburgo|-|Euro|-|E
mc|de Mônaco|-|Euro|-|E
sm|de San Marino|-|Euro|-|E
bh|do Barein|Manama|Dinar|BHD|A
ye|do Iêmen|-|Rial|YER|A
bn|de Brunei|Bandar Seri Begawan|Dólar|BND|A
tj|do Tajiquistão|Duchambe|Somoni|TJS|A
tm|do Turcomenistão|Asgabate|Manat|TMT|A
bj|do Benim|Porto-Novo|Franco CFA|-|F
bf|de Burkina Faso|Uagadugu|Franco CFA|-|F
bi|do Burundi|-|Franco|BIF|F
cf|da República Centro-Africana|Bangui|Franco CFA|-|F
td|do Chade|Jamena|Franco CFA|-|F
km|das Comores|Moroni|Franco|KMF|F
cg|da República do Congo|Brazzaville|Franco CFA|-|F
cd|da República Democrática do Congo|Kinshasa|Franco|CDF|F
dj|do Djibuti|-|Franco|DJF|F
sz|de Essuatíni|-|Lilangeni|SZL|F
ga|do Gabão|Libreville|Franco CFA|-|F
gn|da Guiné|Conacri|Franco|GNF|F
lr|da Libéria|Monróvia|Dólar|LRD|F
ls|do Lesoto|Maseru|Loti|LSL|F
mu|de Maurício|Port Louis|Rupia|MUR|F
ne|do Níger|Niamei|Franco CFA|-|F
sc|das Seicheles|Vitória|Rupia|SCR|F
sd|do Sudão|Cartum|Libra|SDG|F
ss|do Sudão do Sul|Juba|Libra|SSP|F
tg|do Togo|Lomé|Franco CFA|-|F
ag|de Antígua e Barbuda|Saint John's|Dólar|-|N
dm|da Dominica|Roseau|Dólar|-|N
gd|de Granada|Saint George's|Dólar|-|N
kn|de São Cristóvão e Névis|Basseterre|Dólar|-|N
lc|de Santa Lúcia|Castries|Dólar|-|N
vc|de São Vicente e Granadinas|Kingstown|Dólar|-|N
ki|de Kiribati|-|Dólar|-|O
mh|das Ilhas Marshall|Majuro|Dólar|-|O
fm|da Micronésia|Palikir|Dólar|-|O
nr|de Nauru|-|Dólar|-|O
pw|de Palau|Ngerulmud|Dólar|-|O
sb|das Ilhas Salomão|Honiara|Dólar|SBD|O
tv|de Tuvalu|Funafuti|Dólar|-|O`);
const mundo = Object.fromEntries(JSON.parse(await base('countries.json')).map(c => [c.cca2.toLowerCase(), c]));
for (const [iso, de, cap, , cod] of PA) { const c = mundo[iso]; if (!c || (cod !== '-' && !c.currencies[cod])) falha(`país ${de}: ${c && Object.keys(c.currencies)}`); if (rev) console.log(de, '|', cap, '|', c?.capital?.join('/')); }
PUB2.paises = PA.map(p => p.join('|'));
const { optimize } = requer('svgo'), dir = requer.resolve('flag-icons/package.json').replace(/package\.json$/, 'flags/4x3/');
const figs = PA.map(([iso]) => ({ iso, svg: optimize(fs.readFileSync(`${dir}${iso}.svg`, 'utf8'), { multipass: true, floatPrecision: 1 }).data })).filter(f => f.svg.length < 40000);
PUB2.comFig = figs.map(f => f.iso).join(' ');

if (erros.length) { console.error('Itens que não bateram com as bases:\n- ' + erros.join('\n- ')); process.exit(1); }
fs.writeFileSync(new URL('bandeiras2.json', raiz), '[\n' + figs.map(f => JSON.stringify(f)).join(',\n') + '\n]');
fs.writeFileSync(new URL('publicos2.js', raiz), '// Gerado por ferramentas/gerar-publicos2.mjs. Não edite à mão. Fontes e licenças em FONTES.md.\nconst PUB2 = {\n' + Object.entries(PUB2).map(([k, v]) => `${k}: ${Array.isArray(v) ? '[\n' + v.map(x => JSON.stringify(x)).join(',\n') + '\n]' : JSON.stringify(v)}`).join(',\n') + '\n};\n');
console.log(Object.entries(PUB2).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.length : Object.keys(v).length}`).join(', '), '| bandeiras', figs.length, fs.statSync(new URL('bandeiras2.json', raiz)).size, '| js', fs.statSync(new URL('publicos2.js', raiz)).size);
