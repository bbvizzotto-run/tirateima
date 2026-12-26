// Gera publicos.js a partir de bases públicas. As fontes e licenças estão em FONTES.md.
// Uso: npm install && npm run publicos
//
// Os fatos (país, DDD, tipo, ordem…) vêm das bases. As listas abaixo só escolhem o que é
// conhecido o bastante para um jogo e dão o nome em português. Se um item da lista não bater
// com a base, o script para e mostra o que está errado.
import fs from 'node:fs';
import { createRequire } from 'node:module';

const raiz = new URL('../', import.meta.url), cache = new URL('.cache/', raiz);
const requer = createRequire(import.meta.url);
const BASES = {
  'municipios.csv': 'kelvins/municipios-brasileiros/503e2f70bbf1b4b7ec0b1f68b09086ccc38fe861/csv/municipios.csv',
  'estados.csv': 'kelvins/municipios-brasileiros/503e2f70bbf1b4b7ec0b1f68b09086ccc38fe861/csv/estados.csv',
  'pokemon_types.csv': 'PokeAPI/pokeapi/acf7a9d3a061c6865648e8dc6ce970ae664962fc/data/v2/csv/pokemon_types.csv',
  'pokemon_species.csv': 'PokeAPI/pokeapi/acf7a9d3a061c6865648e8dc6ce970ae664962fc/data/v2/csv/pokemon_species.csv',
  'airports.csv': 'davidmegginson/ourairports-data/0923161ce2b82aa6eb3f6342c404ecd1ea5d0874/airports.csv',
  'population.csv': 'datasets/population/e4add90c036201a59e6d31b684386e43568c6600/data/population.csv',
  'mdd.csv': 'mammaldiversity/mammaldiversity.github.io/749c2de16a949099cfc13ccbd2b86d427641e844/_data/mdd.csv',
  'nobel.json': 'iaseth/nobel-prize-data/63e8e44bbc64601ead58cc4a5e66d202e97f4916/data/v1/prize.json',
  'languages.yml': 'github-linguist/linguist/ebda35ed17a8c60935e25f0a9845507b1417e479/lib/linguist/languages.yml',
  'countries.json': 'mledoze/countries/b308798e6a52c231b192eec2fcefeb886a7e16bc/countries.json',
};
fs.mkdirSync(cache, { recursive: true });
async function base(nome) {
  const f = new URL(nome, cache);
  if (!fs.existsSync(f)) {
    const r = await fetch('https://raw.githubusercontent.com/' + BASES[nome]);
    if (!r.ok) throw new Error(`${nome}: HTTP ${r.status}`);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  return fs.readFileSync(f, 'utf8');
}
function csv(t) { // aceita aspas, vírgulas e quebras de linha dentro do campo
  const l = []; let c = '', r = [], q = false;
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; }
    else if (x === '"') q = true;
    else if (x === ',') { r.push(c); c = ''; }
    else if (x === '\n') { r.push(c); l.push(r); r = []; c = ''; }
    else if (x !== '\r') c += x;
  }
  if (c || r.length) { r.push(c); l.push(r); }
  const h = l.shift().map(x => x.trim());
  return l.filter(x => x.length === h.length).map(x => Object.fromEntries(h.map((k, i) => [k, x[i]])));
}
const erros = [], falha = m => erros.push(m);
const lista = t => t.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
const PAISES = new Function(fs.readFileSync(new URL('dados.js', raiz), 'utf8').replace(/Object\.assign\(BANCO[\s\S]*$/, '') + ';return PAISES')();
const temos = new Set(PAISES.map(p => p.iso));
const PUB = {};

// ---------- países: fronteiras, área, população, telefone e domínio ----------
const mundo = JSON.parse(await base('countries.json')), porIso = Object.fromEntries(mundo.map(c => [c.cca2.toLowerCase(), c]));
const iso3 = Object.fromEntries(mundo.map(c => [c.cca3, c.cca2.toLowerCase()]));
const pop = {};
for (const l of csv(await base('population.csv'))) if (l.Year === '2024') pop[iso3[l['Country Code']]] = +l.Value;
const usoDdi = {};
for (const c of mundo) if (c.idd?.suffixes?.length === 1 && c.unMember) (usoDdi[c.idd.root + c.idd.suffixes[0]] ??= []).push(c.cca2);
PUB.paises = {};
for (const p of PAISES) {
  const c = porIso[p.iso];
  if (!c || !pop[p.iso]) { falha(`País sem dados: ${p.nome}`); continue; }
  const ddi = c.idd.suffixes.length === 1 ? c.idd.root + c.idd.suffixes[0] : '';
  PUB.paises[p.iso] = [
    c.borders.map(b => iso3[b]).filter(b => temos.has(b)).join(' '), // vizinhos que estão no jogo
    Math.round(c.area), pop[p.iso], c.landlocked ? 1 : 0,
    ddi && usoDdi[ddi]?.length === 1 ? ddi : '', c.tld[0],
  ];
}

// ---------- línguas oficiais: a base traz línguas regionais e erros; estas são as revisadas ----------
const LINGUAS = lista(`
português|br pt ao mz cv st gw tl
espanhol|ar cl co pe uy py bo ve ec mx gt hn ni cr pa sv cu do es
francês|fr be ch ca ht sn ci cm rw mg vu
inglês|gb ie ca au nz jm bs bb tt bz gy ng gh ke ug zm mw sl gm bw na za in pk sg ph mt fj pg to ws vu cm rw us
árabe|sa ae qa kw iq jo lb om eg ma dz tn ly mr so
alemão|de at ch be
italiano|it ch
holandês|nl be sr
russo|ru by kz
romeno|ro md
sueco|se fi
suaíli|ke tz ug rw
malaio|my sg
tâmil|lk sg
guarani|py bo
quíchua|pe bo
aimará|pe bo
persa|ir
urdu|pk
bengali|bd
hindi|in
cingalês|lk
divehi|mv
dzonga|bt
khmer|kh
birmanês|mm
amárico|et
quiniaruanda|rw
malgaxe|mg
tétum|tl
crioulo haitiano|ht
maori|nz
irlandês|ie
romanche|ch
curdo|iq
berbere|ma dz
zulu|za
xhosa|za
africâner|za
bislamá|vu
tok pisin|pg
mandarim|cn sg`);
// Pares discutíveis: têm uso oficial parcial, regional ou recente. Nunca aparecem, nem como erro.
const LINGUAS_DUVIDA = lista(`
francês|ml ma dz tn lb la kh vn mr it
inglês|my bd lk mv et er tz so om co ni hn cr pa eg jo kw ae qa
árabe|er ml ir tz sn
espanhol|bz us ph
guarani|ar br
quíchua|ar ec cl co
aimará|cl ar
russo|md ua uz az ge am mn lv ee lt
romeno|rs
alemão|it dk na
italiano|si hr
suaíli|so mz zm mw
malaio|id
tâmil|in my
urdu|in np
bengali|in
hindi|fj np
curdo|ir tr am
mandarim|my
português|uy mo
persa|iq uz
africâner|na bw
zulu|mw mz
xhosa|bw
sueco|no
holandês|fr de
berbere|ly ml tn
birmanês|bd
khmer|th vn`);
for (const [l, ps] of LINGUAS) for (const p of ps.split(' ')) if (!temos.has(p)) falha(`Língua ${l}: país ${p} não está no jogo`);
PUB.linguas = Object.fromEntries(LINGUAS.map(([l, ps]) => [l, [ps, LINGUAS_DUVIDA.filter(d => d[0] === l).map(d => d[1]).join(' ')]]));
for (const [l] of LINGUAS_DUVIDA) if (!PUB.linguas[l]) falha(`Língua em dúvida sem par: ${l}`);
const NA_BASE = { português: 'por', espanhol: 'spa', francês: 'fra', inglês: 'eng', árabe: 'ara', alemão: 'deu', italiano: 'ita', holandês: 'nld', russo: 'rus', romeno: 'ron', sueco: 'swe', suaíli: 'swa', malaio: 'msa', tâmil: 'tam', guarani: 'grn', quíchua: 'que', aimará: 'aym', persa: 'fas', urdu: 'urd', bengali: 'ben', hindi: 'hin' };
const ACEITOS = new Set(['alemão at', 'alemão ch', 'suaíli rw', 'inglês mt']); // divergências conferidas à mão
for (const [l, ps] of LINGUAS) for (const p of ps.split(' ')) if (NA_BASE[l] && !porIso[p].languages[NA_BASE[l]] && !ACEITOS.has(`${l} ${p}`)) falha(`Língua ${l} em ${p}: a base não confirma`);

// ---------- cidades brasileiras com 100 mil habitantes ou mais ----------
const estados = Object.fromEntries(csv(await base('estados.csv')).map(e => [e.codigo_uf, e]));
const muni = csv(await base('municipios.csv')), nomes = {};
for (const m of muni) (nomes[m.nome] ??= []).push(m);
const grandes = new Map();
for (const c of requer('all-the-cities')) if (c.country === 'BR' && c.population >= 100000) grandes.set(c.name, Math.max(c.population, grandes.get(c.name) || 0));
// Fora: nomes repetidos, Planaltina (também é região do DF) e Rio Grande (entrega o estado).
PUB.cidades = [...grandes].filter(([n]) => nomes[n]?.length === 1 && !/^(Planaltina|Rio Grande)$/.test(n)).sort((a, b) => b[1] - a[1]).map(([n]) => {
  const m = nomes[n][0], e = estados[m.codigo_uf];
  return [n, e.nome, m.ddd, e.regiao, +m.capital].join('|');
});

// ---------- aeroportos: código | cidade | país (* = a cidade tem mais de um grande) ----------
const AEROPORTOS = lista(`
GRU|São Paulo*|br
CGH|São Paulo*|br
GIG|Rio de Janeiro*|br
SDU|Rio de Janeiro*|br
BSB|Brasília|br
CNF|Belo Horizonte*|br
POA|Porto Alegre|br
CWB|Curitiba|br
FLN|Florianópolis|br
REC|Recife|br
SSA|Salvador|br
FOR|Fortaleza|br
NAT|Natal|br
BEL|Belém|br
MAO|Manaus|br
MCZ|Maceió|br
VIX|Vitória|br
GYN|Goiânia|br
CGB|Cuiabá|br
CGR|Campo Grande|br
SLZ|São Luís|br
THE|Teresina|br
AJU|Aracaju|br
JPA|João Pessoa|br
PMW|Palmas|br
BVB|Boa Vista|br
PVH|Porto Velho|br
RBR|Rio Branco|br
MCP|Macapá|br
VCP|Campinas|br
IGU|Foz do Iguaçu|br
EZE|Buenos Aires*|ar
AEP|Buenos Aires*|ar
MVD|Montevidéu|uy
SCL|Santiago|cl
LIM|Lima|pe
BOG|Bogotá|co
ASU|Assunção|py
UIO|Quito|ec
CCS|Caracas|ve
MEX|Cidade do México*|mx
CUN|Cancún|mx
HAV|Havana|cu
JFK|Nova York*|us
LGA|Nova York*|us
LAX|Los Angeles*|us
MIA|Miami|us
ORD|Chicago*|us
ATL|Atlanta|us
SFO|São Francisco|us
BOS|Boston|us
SEA|Seattle|us
LAS|Las Vegas*|us
DEN|Denver|us
MCO|Orlando|us
IAH|Houston*|us
YYZ|Toronto*|ca
YVR|Vancouver|ca
YUL|Montreal|ca
LIS|Lisboa|pt
OPO|Porto|pt
MAD|Madri|es
BCN|Barcelona|es
CDG|Paris*|fr
ORY|Paris*|fr
LHR|Londres*|gb
LGW|Londres*|gb
MAN|Manchester|gb
EDI|Edimburgo|gb
DUB|Dublin|ie
AMS|Amsterdã|nl
BRU|Bruxelas*|be
FRA|Frankfurt*|de
MUC|Munique|de
BER|Berlim|de
ZRH|Zurique|ch
GVA|Genebra|ch
VIE|Viena|at
FCO|Roma*|it
MXP|Milão*|it
LIN|Milão*|it
VCE|Veneza*|it
ATH|Atenas|gr
IST|Istambul*|tr
CPH|Copenhague|dk
ARN|Estocolmo*|se
OSL|Oslo|no
HEL|Helsinque|fi
KEF|Reykjavik*|is
WAW|Varsóvia*|pl
PRG|Praga|cz
BUD|Budapeste|hu
OTP|Bucareste|ro
SVO|Moscou*|ru
DXB|Dubai*|ae
AUH|Abu Dhabi|ae
DOH|Doha|qa
CAI|Cairo|eg
CMN|Casablanca|ma
ADD|Adis Abeba|et
NBO|Nairóbi|ke
JNB|Joanesburgo|za
CPT|Cidade do Cabo|za
LAD|Luanda*|ao
LOS|Lagos|ng
DEL|Nova Délhi|in
BOM|Mumbai|in
PEK|Pequim*|cn
PVG|Xangai*|cn
HND|Tóquio*|jp
NRT|Tóquio*|jp
KIX|Osaka*|jp
ICN|Seul*|kr
BKK|Bangkok*|th
SIN|Singapura|sg
KUL|Kuala Lumpur*|my
CGK|Jacarta*|id
MNL|Manila|ph
SYD|Sydney|au
MEL|Melbourne*|au
AKL|Auckland|nz`);
const iata = Object.fromEntries(csv(await base('airports.csv')).filter(a => a.iata_code && a.type !== 'closed').map(a => [a.iata_code, a]));
PUB.aeroportos = AEROPORTOS.map(([c, cid, iso]) => {
  const a = iata[c];
  if (!a || a.iso_country.toLowerCase() !== iso) falha(`Aeroporto ${c}: base diz ${a?.iso_country} ${a?.municipality}`);
  return [c, cid.replace('*', ''), iso, cid.endsWith('*') ? 1 : 0].join('|');
});
if (process.argv.includes('--revisar')) console.log(AEROPORTOS.map(([c, cid]) => `${c} ${cid} = ${iata[c]?.municipality}`).join('; '));

// ---------- patrimônios da humanidade: nome em português (com artigo) | trecho do nome na lista da Unesco ----------
const PATRIMONIOS = lista(`
o Taj Mahal|Taj Mahal
as cavernas de Ajanta|Ajanta Caves
os templos de Khajuraho|Khajuraho
Machu Picchu|Machu Picchu
a cidade de barro de Chan Chan|Chan Chan
a cidade de pedra de Petra|Petra
os templos de Angkor|Angkor
os Guerreiros de Terracota|Mausoleum of the First Qin
a Cidade Proibida|Imperial Palaces of the Ming
o Palácio de Potala|Potala Palace
a Acrópole|Acropolis, Athens
os mosteiros de Meteora|Meteora
o santuário de Delfos|Site of Delphi
Veneza e sua lagoa|Venice and its Lagoon
as ruínas de Pompeia|Pompei
as Cinque Terre|Cinque Terre
o Palácio de Versalhes|Palace and Park of Versailles
o Monte Saint-Michel|Mont-Saint-Michel
a cidade murada de Carcassonne|Carcassonne
as pirâmides de Gizé|Pyramid Fields from Giza
os templos de Abu Simbel|Abu Simbel
Stonehenge|Stonehenge
a Torre de Londres|Tower of London
a Calçada dos Gigantes|Giant's Causeway
Chichén Itzá|Chichen-Itza
a cidade antiga de Teotihuacán|Teotihuacan
as ruínas maias de Tikal|Tikal
Antígua, antiga capital colonial|Antigua Guatemala
o palácio de Alhambra|Alhambra
as obras de Antoni Gaudí|Antoni Gaud
o aqueduto de Segóvia|Segovia
a Torre de Belém|Hieronymites and Tower
o Convento de Cristo, em Tomar|Convent of Christ
os palácios de Sintra|Sintra
a Catedral de Colônia|Cologne Cathedral
a Ilha dos Museus|Museumsinsel
o Castelo de Neuschwanstein|Neuschwanstein
o Palácio de Schönbrunn|Schönbrunn
o centro histórico de Praga|Historic Centre of Prague
a cidade murada de Dubrovnik|Dubrovnik
os lagos de Plitvice|Plitvice
o cais de Bryggen|Bryggen
o fiorde de Geiranger|Geirangerfjord
a Praça Vermelha|Kremlin and Red Square
o lago Baikal|Lake Baikal
o Castelo de Malbork|Malbork
as minas de sal de Wieliczka|Wieliczka
a Capadócia|Cappadocia
as ruínas de Éfeso|Ephesus
Persépolis|Persepolis
Samarcanda|Samarkand
o templo de Borobudur|Borobudur
o Parque de Komodo|Komodo
os templos de Bagan|Bagan
a baía de Ha Long|Ha Long Bay
a cidade histórica de Ayutthaya|Ayutthaya
a cidade de Luang Prabang|Luang Prabang
a fortaleza de Sigiriya|Sigiriya
Lumbini, onde nasceu Buda|Lumbini
os terraços de arroz de Banaue|Rice Terraces of the Philippine
o Castelo de Himeji|Himeji-jo
o santuário de Itsukushima|Itsukushima
a ilha vulcânica de Jeju|Jeju Volcanic
a Ópera de Sydney|Sydney Opera House
a Grande Barreira de Corais|Great Barrier Reef
Uluru, a grande rocha vermelha|Uluru
o Parque Tongariro|Tongariro
o Parque Serengeti|Serengeti
o Kilimanjaro|Kilimanjaro
a Cidade de Pedra de Zanzibar|Zanzibar
as igrejas talhadas na rocha de Lalibela|Lalibela
as mesquitas de barro de Timbuktu|Timbuktu
a medina de Fez|Medina of Fez
a ilha de Gorée|Island of Gor
Robben Island, onde Mandela ficou preso|Robben Island
as ilhas Galápagos|Galápagos
as estátuas da Ilha de Páscoa|Rapa Nui
o centro histórico de Valparaíso|Valparaíso
a cidade das minas de Potosí|Potosí
as ruínas de Tiwanaku|Tiwanaku
o glaciar Perito Moreno|Los Glaciares
a cidade murada de Cartagena|Cartagena
a Estátua da Liberdade|Statue of Liberty
o Grand Canyon|Grand Canyon
o Parque Yellowstone|Yellowstone
o Parque Yosemite|Yosemite
Ouro Preto|Ouro Preto
o Parque do Gorilas de Bwindi|Bwindi`.replace('do Gorilas', 'dos Gorilas'));
const unesco = requer('@worldwideview/wwv-plugin-unesco-sites/data/data.json').features.map(f => f.properties);
const paisUnesco = {};
for (const c of mundo) for (const n of [c.name.common, c.name.official]) paisUnesco[n] = c.cca2.toLowerCase();
Object.assign(paisUnesco, { 'Bolivia (Plurinational State of)': 'bo', 'Iran (Islamic Republic of)': 'ir', 'Viet Nam': 'vn', 'Türkiye': 'tr', 'United Republic of Tanzania': 'tz', 'United Kingdom of Great Britain and Northern Ireland': 'gb', "Lao People's Democratic Republic": 'la', 'Republic of Korea': 'kr' });
PUB.patrimonios = PATRIMONIOS.map(([n, t]) => {
  const s = unesco.filter(u => u.name.includes(t)), iso = paisUnesco[s[0]?.country];
  if (s.length !== 1 || !temos.has(iso)) falha(`Patrimônio ${n}: ${s.map(x => `${x.name} (${x.country})`).join(' / ') || 'não achado'}`);
  return `${n}|${iso}`;
});

// ---------- mamíferos: nome em português (com artigo) | nome científico ----------
const MAMIFEROS = lista(`
a onça-pintada|Panthera onca
o leão|Panthera leo
o tigre|Panthera tigris
o leopardo|Panthera pardus
o leopardo-das-neves|Panthera uncia
a onça-parda|Puma concolor
a jaguatirica|Leopardus pardalis
o guepardo|Acinonyx jubatus
o lince-ibérico|Lynx pardinus
o lobo|Canis lupus
o lobo-guará|Chrysocyon brachyurus
a raposa-vermelha|Vulpes vulpes
o quati|Nasua nasua
o urso-pardo|Ursus arctos
o urso-polar|Ursus maritimus
o panda-gigante|Ailuropoda melanoleuca
o panda-vermelho|Ailurus fulgens
a hiena-malhada|Crocuta crocuta
o suricato|Suricata suricatta
a ariranha|Pteronura brasiliensis
a lontra-marinha|Enhydra lutris
a morsa|Odobenus rosmarus
o elefante-africano|Loxodonta africana
o elefante-asiático|Elephas maximus
o hipopótamo|Hippopotamus amphibius
o rinoceronte-branco|Ceratotherium simum
a anta|Tapirus terrestris
a girafa|Giraffa camelopardalis
o ocapi|Okapia johnstoni
o alce|Alces alces
a rena|Rangifer tarandus
o cervo-do-pantanal|Blastocerus dichotomus
a lhama|Lama glama
o dromedário|Camelus dromedarius
o javali|Sus scrofa
o cateto|Dicotyles tajacu
a zebra-da-planície|Equus quagga
a baleia-azul|Balaenoptera musculus
a baleia-jubarte|Megaptera novaeangliae
a orca|Orcinus orca
o cachalote|Physeter macrocephalus
a baleia-franca-austral|Eubalaena australis
o boto-cor-de-rosa|Inia geoffrensis
o golfinho-nariz-de-garrafa|Tursiops truncatus
o narval|Monodon monoceros
o peixe-boi-da-amazônia|Trichechus inunguis
o dugongo|Dugong dugon
o chimpanzé|Pan troglodytes
o bonobo|Pan paniscus
o gorila-ocidental|Gorilla gorilla
o orangotango-de-bornéu|Pongo pygmaeus
o mico-leão-dourado|Leontopithecus rosalia
o muriqui-do-sul|Brachyteles arachnoides
o lêmure-de-cauda-anelada|Lemur catta
a capivara|Hydrochoerus hydrochaeris
o ratão-do-banhado|Myocastor coypus
a cutia|Dasyprocta leporina
o castor-americano|Castor canadensis
o camundongo|Mus musculus
a lebre-europeia|Lepus europaeus
o coelho-europeu|Oryctolagus cuniculus
o tamanduá-bandeira|Myrmecophaga tridactyla
o tamanduá-mirim|Tamandua tetradactyla
a preguiça-comum|Bradypus variegatus
o tatu-canastra|Priodontes maximus
o tatu-galinha|Dasypus novemcinctus
o gambá-de-orelha-branca|Didelphis albiventris
o canguru-vermelho|Osphranter rufus
o coala|Phascolarctos cinereus
o diabo-da-tasmânia|Sarcophilus harrisii
o ornitorrinco|Ornithorhynchus anatinus
a equidna|Tachyglossus aculeatus
o morcego-vampiro|Desmodus rotundus
o ouriço-europeu|Erinaceus europaeus
a toupeira-europeia|Talpa europaea`);
const ORDENS = { Carnivora: 'Carnívoros', Artiodactyla: 'Artiodáctilos', Cetartiodactyla: 'Artiodáctilos', Perissodactyla: 'Perissodáctilos', Primates: 'Primatas', Rodentia: 'Roedores', Lagomorpha: 'Lagomorfos', Pilosa: 'Pilosos', Cingulata: 'Cingulados', Proboscidea: 'Proboscídeos', Sirenia: 'Sirênios', Chiroptera: 'Quirópteros', Eulipotyphla: 'Eulipotiflos', Monotremata: 'Monotremados', Diprotodontia: 'Diprotodontes', Dasyuromorphia: 'Dasiuromorfos', Didelphimorphia: 'Didelfimorfos' };
const especies = Object.fromEntries(csv(await base('mdd.csv')).map(m => [m.sciName.replace('_', ' '), m]));
PUB.mamiferos = MAMIFEROS.map(([n, s]) => {
  const e = especies[s], o = ORDENS[e?.order] || ORDENS[e?.order?.[0] + e?.order?.slice(1).toLowerCase()];
  if (!o) falha(`Mamífero ${n} (${s}): ${e ? 'ordem ' + e.order : 'não achado'}`);
  return `${n}|${s}|${o}`;
});
if (process.argv.includes('--revisar')) console.log(MAMIFEROS.map(([n, s]) => `${n} = ${especies[s]?.mainCommonName}`).join('; '));

// ---------- linguagens de programação e suas extensões ----------
const CODIGO = 'Python|JavaScript|TypeScript|Java|C#|C++|Go|Rust|Ruby|PHP|Swift|Kotlin|Scala|Perl|Lua|R|Julia|Haskell|Erlang|Elixir|Clojure|F#|OCaml|Dart|Fortran|COBOL|Pascal|Ada|Common Lisp|Prolog|Visual Basic .NET|Assembly|Shell|PowerShell|Groovy|Zig|Nim|Crystal|Solidity|VHDL|SystemVerilog|Verilog|CoffeeScript|Objective-C|Tcl|Scheme|Racket|GDScript|TeX|SQL'.split('|');
const ling = {}; let atual, campo;
for (const l of (await base('languages.yml')).split('\n')) {
  let m;
  if ((m = /^(\S.*):$/.exec(l)) && !l.startsWith('#')) { atual = m[1].replace(/^"|"$/g, ''); ling[atual] = []; campo = ''; }
  else if ((m = /^ {2}(\w+):/.exec(l))) campo = m[1];
  else if (campo === 'extensions' && (m = /^ {2}- "(.+)"/.exec(l))) ling[atual].push(m[1]);
}
const PRINCIPAL = { Assembly: '.asm', Shell: '.sh', Perl: '.pl', Prolog: '.pro', Ada: '.adb', Fortran: '.f', COBOL: '.cob', 'Objective-C': '.m', 'Common Lisp': '.lisp', 'Visual Basic .NET': '.vb', Pascal: '.pas' };
PUB.codigo = CODIGO.map(n => {
  const ext = PRINCIPAL[n] || ling[n]?.[0];
  if (!ling[n]?.includes(ext)) falha(`Linguagem ${n}: extensão ${ext} não confirmada (${ling[n]?.slice(0, 6)})`);
  return [n.replace('Visual Basic .NET', 'Visual Basic'), ext, CODIGO.filter(o => o !== n && ling[o]?.includes(ext)).join(' ')].join('|');
});

// ---------- pokémon das duas primeiras gerações ----------
const TIPOS = ['', 'Normal', 'Lutador', 'Voador', 'Venenoso', 'Terrestre', 'Pedra', 'Inseto', 'Fantasma', 'Aço', 'Fogo', 'Água', 'Planta', 'Elétrico', 'Psíquico', 'Gelo', 'Dragão', 'Sombrio', 'Fada'];
const NOMES = { 'nidoran-f': 'Nidoran fêmea', 'nidoran-m': 'Nidoran macho', 'mr-mime': 'Mr. Mime', farfetchd: "Farfetch'd", 'ho-oh': 'Ho-Oh' };
const poke = csv(await base('pokemon_species.csv')), tiposDe = {};
for (const t of csv(await base('pokemon_types.csv'))) (tiposDe[t.pokemon_id] ??= [])[t.slot - 1] = TIPOS[t.type_id];
const nomePoke = p => NOMES[p.identifier] || p.identifier[0].toUpperCase() + p.identifier.slice(1);
PUB.pokemon = poke.filter(p => +p.id <= 251).map(p => {
  const ev = poke.filter(q => q.evolves_from_species_id === p.id);
  return [nomePoke(p), tiposDe[p.id].join(' e '), ev.length === 1 && +ev[0].id <= 251 ? nomePoke(ev[0]) : ''].join('|');
});

// ---------- Nobel ----------
const AREAS = { physics: 'Física', chemistry: 'Química', medicine: 'Medicina', literature: 'Literatura', peace: 'Paz', economics: 'Economia' };
const PT = { 'Anjezë Gonxhe Bojaxhiu': 'Madre Teresa de Calcutá', 'Lhamo Thondup': 'Dalai Lama', 'Alexandr Solzhenitsyn': 'Alexander Soljenítsin', 'Mikhail Sholokhov': 'Mikhail Cholokhov', 'Anwar al-Sadat': 'Anwar Sadat', 'Xingjian Gao': 'Gao Xingjian', 'Xiaobo Liu': 'Liu Xiaobo', 'Rigoberta Menchú Tum': 'Rigoberta Menchú', 'Miguel Angel Asturias': 'Miguel Ángel Asturias' };
const premios = JSON.parse(await base('nobel.json')).prizes.filter(p => p.laureates);
const pessoa = l => { const n = `${l.firstname} ${l.surname || ''}`.replace(/\s+/g, ' ').trim(); return PT[n] || n; };
PUB.nobelAno = premios.filter(p => (p.category === 'literature' || p.category === 'peace') && +p.year >= 1950)
  .map(p => [AREAS[p.category], p.year, ...p.laureates.filter(l => l.surname || PT[l.firstname]).map(pessoa)]).filter(l => l.length > 2).map(l => l.join('|'));
const FAMOSOS = 'Albert Einstein|Niels Bohr|Max Planck|Erwin Schrödinger|Werner Heisenberg|Paul A.M. Dirac|Enrico Fermi|Richard P. Feynman|Ernest Rutherford|Sir Alexander Fleming|Ivan Pavlov|Robert Koch|James Watson|Francis Crick|Konrad Lorenz|Wilhelm Conrad Röntgen|Guglielmo Marconi|Peter Higgs|Roger Penrose|Svante Arrhenius|Fritz Haber|Otto Hahn|Irène Joliot-Curie|Dorothy Crowfoot Hodgkin|Kary B. Mullis|Jennifer A. Doudna|Emmanuelle Charpentier|Milton Friedman|John F. Nash Jr.|Paul Krugman|Daniel Kahneman|Amartya Sen|Joseph E. Stiglitz|Paul A. Samuelson|Elinor Ostrom|Friedrich von Hayek|Barbara McClintock|Karl Landsteiner|Santiago Ramón y Cajal|Winston Churchill|Bertrand Russell|Martin Luther King Jr.|Muhammad Yunus|William B. Shockley|Andrea Ghez|Peter Agre|Harald zur Hausen|Youyou Tu|Max F. Perutz|Giorgio Parisi|Svante Pääbo|Rita Levi-Montalcini|Theodor W. Hänsch|Dennis Gabor|Charles K. Kao|Arno Penzias'.split('|');
const areaDe = {};
for (const p of premios) for (const l of p.laureates) (areaDe[pessoa(l)] ??= new Set()).add(AREAS[p.category]);
const achados = FAMOSOS.filter(n => areaDe[n]?.size === 1);
if (process.argv.includes('--revisar')) console.log('Nobel não achados:', FAMOSOS.filter(n => !areaDe[n]).join(', '));
if (achados.length < 45) falha(`Só ${achados.length} famosos do Nobel achados`);
PUB.nobelArea = achados.map(n => `${n.replace(/^Sir /, '').replace(/ [A-Z]\.(?:[A-Z]\.)?(?= )/g, '').replace('Youyou Tu', 'Tu Youyou')}|${[...areaDe[n]][0]}`);

if (erros.length) { console.error('Itens que não bateram com as bases:\n- ' + erros.join('\n- ')); process.exit(1); }
const corpo = Object.entries(PUB).map(([k, v]) => `${k}: ` + (Array.isArray(v) ? '[\n' + v.map(x => JSON.stringify(x)).join(',\n') + '\n]' : '{\n' + Object.entries(v).map(([a, b]) => `${JSON.stringify(a)}: ${JSON.stringify(b)}`).join(',\n') + '\n}')).join(',\n');
fs.writeFileSync(new URL('publicos.js', raiz), `// Gerado por ferramentas/gerar-publicos.mjs. Não edite à mão. Fontes e licenças em FONTES.md.\nconst PUB = {\n${corpo}\n};\n`);
console.log(Object.entries(PUB).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.length : Object.keys(v).length}`).join(', '), '|', fs.statSync(new URL('publicos.js', raiz)).size, 'bytes');
