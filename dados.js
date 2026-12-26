// Banco de perguntas do Tira-teima.
// País: iso | "do/da" + nome | capital | moeda | código ISO | região | moedas que também circulam (nunca viram alternativa errada)
// "-" quer dizer: não usar este país naquele tópico (resposta ambígua, óbvia ou compartilhada).
const PAISES = `
br|do Brasil|Brasília|Real|BRL|S
ar|da Argentina|Buenos Aires|Peso|ARS|S
cl|do Chile|Santiago|Peso|CLP|S
co|da Colômbia|Bogotá|Peso|COP|S
pe|do Peru|Lima|Sol|PEN|S
uy|do Uruguai|Montevidéu|Peso|UYU|S
py|do Paraguai|Assunção|Guarani|PYG|S
bo|da Bolívia|-|Boliviano|BOB|S
ve|da Venezuela|Caracas|Bolívar|VES|S|Dólar
ec|do Equador|Quito|Dólar|-|S
gy|da Guiana|Georgetown|Dólar|GYD|S
sr|do Suriname|Paramaribo|Dólar|SRD|S
us|dos Estados Unidos|Washington, D.C.|Dólar|USD|N
ca|do Canadá|Ottawa|Dólar|CAD|N
mx|do México|-|Peso|MXN|N
gt|da Guatemala|-|Quetzal|GTQ|N
hn|de Honduras|Tegucigalpa|Lempira|HNL|N
ni|da Nicarágua|Manágua|Córdoba|NIO|N
cr|da Costa Rica|San José|Colón|CRC|N
pa|do Panamá|-|Balboa|PAB|N|Dólar
sv|de El Salvador|-|Dólar|-|N|Colón
cu|de Cuba|Havana|Peso|CUP|N
do|da República Dominicana|Santo Domingo|Peso|DOP|N
ht|do Haiti|Porto Príncipe|Gourde|HTG|N
jm|da Jamaica|Kingston|Dólar|JMD|N
bs|das Bahamas|Nassau|Dólar|BSD|N
bb|de Barbados|Bridgetown|Dólar|BBD|N
tt|de Trinidad e Tobago|Porto de Espanha|Dólar|TTD|N
bz|de Belize|Belmopan|Dólar|BZD|N
pt|de Portugal|Lisboa|Euro|-|E
es|da Espanha|Madri|Euro|-|E
fr|da França|Paris|Euro|-|E
de|da Alemanha|Berlim|Euro|-|E
it|da Itália|Roma|Euro|-|E
ie|da Irlanda|Dublin|Euro|-|E
nl|dos Países Baixos|Amsterdã|Euro|-|E
be|da Bélgica|Bruxelas|Euro|-|E
at|da Áustria|Viena|Euro|-|E
gr|da Grécia|Atenas|Euro|-|E
fi|da Finlândia|Helsinque|Euro|-|E
ee|da Estônia|Tallinn|Euro|-|E
lv|da Letônia|Riga|Euro|-|E
lt|da Lituânia|Vilnius|Euro|-|E
sk|da Eslováquia|Bratislava|Euro|-|E
si|da Eslovênia|Liubliana|Euro|-|E
hr|da Croácia|Zagreb|Euro|-|E
mt|de Malta|Valeta|Euro|-|E
bg|da Bulgária|Sófia|Euro|-|E
gb|do Reino Unido|Londres|Libra|GBP|E
ch|da Suíça|Berna|Franco|CHF|E
no|da Noruega|Oslo|Coroa|NOK|E
se|da Suécia|Estocolmo|Coroa|SEK|E
dk|da Dinamarca|Copenhague|Coroa|DKK|E
is|da Islândia|Reykjavik|Coroa|ISK|E
pl|da Polônia|Varsóvia|Zloty|PLN|E
cz|da Tchéquia|Praga|Coroa|CZK|E
hu|da Hungria|Budapeste|Forint|HUF|E
ro|da Romênia|Bucareste|Leu|RON|E
md|da Moldávia|Chisinau|Leu|MDL|E
ua|da Ucrânia|Kiev|Hryvnia|UAH|E
by|de Belarus|Minsk|Rublo|BYN|E
ru|da Rússia|Moscou|Rublo|RUB|E
rs|da Sérvia|Belgrado|Dinar|RSD|E|Denar
al|da Albânia|Tirana|Lek|ALL|E
mk|da Macedônia do Norte|Escópia|Denar|MKD|E|Dinar
ba|da Bósnia e Herzegovina|Sarajevo|Marco conversível|BAM|E
ge|da Geórgia|Tbilisi|Lari|GEL|E
am|da Armênia|Ierevan|Dram|AMD|E
az|do Azerbaijão|Baku|Manat|AZN|E
tr|da Turquia|Ancara|Lira|TRY|A
jp|do Japão|Tóquio|Iene|JPY|A
cn|da China|Pequim|Yuan|CNY|A
kr|da Coreia do Sul|Seul|Won|KRW|A
kp|da Coreia do Norte|Pyongyang|Won|KPW|A
in|da Índia|Nova Délhi|Rupia|INR|A
pk|do Paquistão|Islamabad|Rupia|PKR|A
bd|de Bangladesh|Daca|Taka|BDT|A
np|do Nepal|Katmandu|Rupia|NPR|A
lk|do Sri Lanka|-|Rupia|LKR|A
mv|das Maldivas|Malé|Rufiyaa|MVR|A|Rupia
bt|do Butão|Timfu|Ngultrum|BTN|A|Rupia
th|da Tailândia|Bangkok|Baht|THB|A
vn|do Vietnã|Hanói|Dong|VND|A
kh|do Camboja|Phnom Penh|Riel|KHR|A|Dólar
la|do Laos|Vientiane|Kip|LAK|A
mm|de Mianmar|Naypyidaw|Quiat|MMK|A
my|da Malásia|Kuala Lumpur|Ringgit|MYR|A
sg|de Singapura|-|Dólar|SGD|A
id|da Indonésia|-|Rupia|IDR|A
ph|das Filipinas|Manila|Peso|PHP|A
mn|da Mongólia|Ulan Bator|Tugrik|MNT|A
kz|do Cazaquistão|Astana|Tenge|KZT|A
uz|do Uzbequistão|Tashkent|Som|UZS|A
sa|da Arábia Saudita|Riad|Rial|SAR|A
ae|dos Emirados Árabes Unidos|Abu Dhabi|Dirham|AED|A
qa|do Catar|Doha|Rial|QAR|A
kw|do Kuwait|-|Dinar|KWD|A
iq|do Iraque|Bagdá|Dinar|IQD|A
ir|do Irã|Teerã|Rial|IRR|A
jo|da Jordânia|Amã|Dinar|JOD|A
lb|do Líbano|Beirute|Libra|LBP|A
om|de Omã|Mascate|Rial|OMR|A
tl|do Timor-Leste|Díli|Dólar|-|A
eg|do Egito|Cairo|Libra|EGP|F
ma|do Marrocos|Rabat|Dirham|MAD|F
dz|da Argélia|-|Dinar|DZD|F
tn|da Tunísia|-|Dinar|TND|F
ly|da Líbia|Trípoli|Dinar|LYD|F
ng|da Nigéria|Abuja|Naira|NGN|F
gh|de Gana|Acra|Cedi|GHS|F
sn|do Senegal|Dacar|Franco CFA|-|F
ci|da Costa do Marfim|-|Franco CFA|-|F
ml|do Mali|Bamako|Franco CFA|-|F
cm|de Camarões|Iaundé|Franco CFA|-|F
gw|da Guiné-Bissau|-|Franco CFA|-|F
ao|de Angola|Luanda|Kwanza|AOA|F
mz|de Moçambique|Maputo|Metical|MZN|F
cv|de Cabo Verde|Praia|Escudo|CVE|F
st|de São Tomé e Príncipe|-|Dobra|STN|F
za|da África do Sul|-|Rand|ZAR|F
na|da Namíbia|Windhoek|Dólar|NAD|F|Rand
bw|de Botsuana|Gaborone|Pula|BWP|F
zm|da Zâmbia|Lusaka|Kwacha|ZMW|F
mw|do Malaui|Lilongwe|Kwacha|MWK|F
ke|do Quênia|Nairóbi|Xelim|KES|F
tz|da Tanzânia|Dodoma|Xelim|TZS|F
ug|de Uganda|Kampala|Xelim|UGX|F
so|da Somália|Mogadíscio|Xelim|SOS|F
rw|de Ruanda|Kigali|Franco|RWF|F
et|da Etiópia|Adis Abeba|Birr|ETB|F
er|da Eritreia|Asmara|Nakfa|ERN|F
mg|de Madagascar|Antananarivo|Ariary|MGA|F
mr|da Mauritânia|Nouakchott|Uguia|MRU|F
gm|da Gâmbia|Banjul|Dalasi|GMD|F
sl|de Serra Leoa|Freetown|Leone|SLE|F
au|da Austrália|Camberra|Dólar|AUD|O
nz|da Nova Zelândia|Wellington|Dólar|NZD|O
fj|de Fiji|Suva|Dólar|FJD|O
pg|da Papua-Nova Guiné|Port Moresby|Kina|PGK|O
to|de Tonga|Nuku'alofa|Pa'anga|TOP|O
ws|de Samoa|Apia|Tala|WST|O
vu|de Vanuatu|Port Vila|Vatu|VUV|O
`.trim().split('\n').map(l => {
  const [iso, de, cap, moeda, cod, reg, junto] = l.split('|');
  return { iso, de, nome: de.replace(/^(dos|das|do|da|de) /, ''), cap, moeda, cod, reg, junto };
});

// Perguntas escritas: pergunta | certa | errada | errada | errada
const BRASIL = `
Que animal aparece na nota de 2 reais?|Tartaruga-de-pente|Garoupa|Jacaré|Peixe-boi
Que animal aparece na nota de 5 reais?|Garça|Tucano|Beija-flor|Ema
Que animal aparece na nota de 10 reais?|Arara|Tucano|Papagaio|Garça
Que animal aparece na nota de 20 reais?|Mico-leão-dourado|Bugio|Tamanduá-bandeira|Quati
Que animal aparece na nota de 50 reais?|Onça-pintada|Lobo-guará|Jaguatirica|Anta
Que animal aparece na nota de 100 reais?|Garoupa|Pirarucu|Dourado|Tartaruga-de-pente
Que animal aparece na nota de 200 reais?|Lobo-guará|Onça-pintada|Cachorro-do-mato|Capivara
Que animal aparecia na antiga nota de 1 real?|Beija-flor|Garça|Arara|Sabiá
Em que ano o real começou a circular?|1994|1993|1995|1990
Em que ano foi lançada a nota de 200 reais?|2020|2018|2016|2022
Qual moeda o real substituiu em 1994?|Cruzeiro real|Cruzado novo|Cruzado|Cruzeiro novo
Quem aparece na moeda de 1 centavo da segunda família?|Pedro Álvares Cabral|Tiradentes|Dom Pedro I|Barão do Rio Branco
Quem aparece na moeda de 5 centavos da segunda família?|Tiradentes|Dom Pedro I|Pedro Álvares Cabral|Deodoro da Fonseca
Quem aparece na moeda de 10 centavos da segunda família?|Dom Pedro I|Tiradentes|Dom Pedro II|Deodoro da Fonseca
Quem aparece na moeda de 25 centavos da segunda família?|Deodoro da Fonseca|Barão do Rio Branco|Floriano Peixoto|Dom Pedro I
Quem aparece na moeda de 50 centavos da segunda família?|Barão do Rio Branco|Deodoro da Fonseca|Rui Barbosa|Tiradentes
O que significa URV, usada na transição para o real?|Unidade Real de Valor|Unidade de Reserva Variável|Unidade Regional de Valor|Unidade de Referência de Vendas
Que moeda foi criada pelo plano econômico de 1986?|Cruzado|Cruzeiro|Cruzado novo|Cruzeiro real
Que moeda passou a circular em janeiro de 1989?|Cruzado novo|Cruzado|Cruzeiro real|Cruzeiro novo
Que padrão o cruzeiro substituiu em 1942?|Mil-réis|Cruzado|Pataca|Tostão
Em que cidade a Casa da Moeda foi fundada, em 1694?|Salvador|Rio de Janeiro|Ouro Preto|Recife
Quem fabrica as cédulas e moedas do real?|Casa da Moeda do Brasil|Banco do Brasil|Caixa Econômica Federal|Tesouro Nacional
Quem é responsável por emitir o real?|Banco Central|Ministério da Fazenda|Banco do Brasil|BNDES
Que moeda do real deixou de ser cunhada nos anos 2000?|1 centavo|5 centavos|10 centavos|25 centavos
De que material era a nota comemorativa de 10 reais do ano 2000?|Plástico (polímero)|Papel reciclado|Algodão com seda|Fibra de linho
Que data a nota de plástico de 10 reais comemorava?|500 anos do Descobrimento|Centenário da República|10 anos do real|Bicentenário da Independência
`.trim().split('\n').map(l => l.split('|'));

const TECNO = `
Quem criou o kernel Linux?|Linus Torvalds|Richard Stallman|Ken Thompson|Bill Joy
Quem inventou a World Wide Web?|Tim Berners-Lee|Vint Cerf|Marc Andreessen|Steve Jobs
Quem criou a linguagem Python?|Guido van Rossum|James Gosling|Bjarne Stroustrup|Dennis Ritchie
Quem criou a linguagem C?|Dennis Ritchie|Ken Thompson|Brian Kernighan|Bjarne Stroustrup
Quem é considerado o pai da teoria da informação?|Claude Shannon|Alan Turing|Harry Nyquist|John von Neumann
Quem é lembrada como a primeira programadora?|Ada Lovelace|Grace Hopper|Margaret Hamilton|Hedy Lamarr
Quantos bits tem um endereço IPv4?|32|64|128|16
Quantos bits tem um endereço IPv6?|128|64|256|32
Quantas camadas tem o modelo OSI?|7|5|4|8
Em que camada do modelo OSI está o protocolo IP?|Rede|Transporte|Enlace|Aplicação
Qual é a porta padrão do HTTPS?|443|80|8080|22
Qual é a porta padrão do SSH?|22|21|23|25
Que serviço usa a porta 53?|DNS|FTP|DHCP|SMTP
Quanto é 10 em binário?|1010|1001|1100|1110
Que número o hexadecimal FF representa?|255|256|127|240
Qual era o doce do Android 8?|Oreo|Nougat|Pie|Marshmallow
Qual era o doce do Android 4.4?|KitKat|Jelly Bean|Lollipop|Ice Cream Sandwich
O que transporta a informação numa fibra óptica?|Luz|Corrente elétrica|Ondas de rádio|Som
Qual é a taxa de amostragem de um CD de áudio?|44,1 kHz|48 kHz|22,05 kHz|96 kHz
A TV digital brasileira se baseia em qual padrão?|ISDB-T, do Japão|ATSC, dos EUA|DVB-T, da Europa|DTMB, da China
Em que laboratório nasceu o transistor, em 1947?|Bell Labs|Xerox PARC|IBM Research|MIT Lincoln Lab
Por que outro nome o padrão de vídeo H.264 é conhecido?|AVC|HEVC|VVC|VP9
Qual destas memórias perde os dados sem energia?|RAM|ROM|Flash|EEPROM
Quantos bytes há em 1 KiB?|1024|1000|512|2048
Quem deu nome ao código que corrige um bit errado?|Richard Hamming|David Huffman|Samuel Morse|Irving Reed
`.trim().split('\n').map(l => l.split('|'));

// ---------- tópicos da segunda leva ----------
// Tabelas "obra|autor": as alternativas erradas saem dos outros autores do mesmo grupo.
const linhas = t => t.trim().split('\n').map(l => l.split('|'));

const ELEMENTOS = `H Hidrogênio,He Hélio,Li Lítio,Be Berílio,B Boro,C Carbono,N Nitrogênio,O Oxigênio,F Flúor,Ne Neônio,Na Sódio,Mg Magnésio,Al Alumínio,Si Silício,P Fósforo,S Enxofre,Cl Cloro,Ar Argônio,K Potássio,Ca Cálcio,Sc Escândio,Ti Titânio,V Vanádio,Cr Cromo,Mn Manganês,Fe Ferro,Co Cobalto,Ni Níquel,Cu Cobre,Zn Zinco,Ga Gálio,Ge Germânio,As Arsênio,Se Selênio,Br Bromo,Kr Criptônio,Rb Rubídio,Sr Estrôncio,Y Ítrio,Zr Zircônio,Nb Nióbio,Mo Molibdênio,Tc Tecnécio,Ru Rutênio,Rh Ródio,Pd Paládio,Ag Prata,Cd Cádmio,In Índio,Sn Estanho,Sb Antimônio,Te Telúrio,I Iodo,Xe Xenônio,Cs Césio,Ba Bário,La Lantânio,Ce Cério,Pr Praseodímio,Nd Neodímio,Pm Promécio,Sm Samário,Eu Európio,Gd Gadolínio,Tb Térbio,Dy Disprósio,Ho Hólmio,Er Érbio,Tm Túlio,Yb Itérbio,Lu Lutécio,Hf Háfnio,Ta Tântalo,W Tungstênio,Re Rênio,Os Ósmio,Ir Irídio,Pt Platina,Au Ouro,Hg Mercúrio,Tl Tálio,Pb Chumbo,Bi Bismuto,Po Polônio,At Astato,Rn Radônio,Fr Frâncio,Ra Rádio,Ac Actínio,Th Tório,Pa Protactínio,U Urânio`
  .split(',').map((l, i) => { const [s, nome] = l.split(' '); return { s, nome, z: i + 1 }; });

const ESTADOS = linhas(`
do Acre|Rio Branco|Norte
de Alagoas|Maceió|Nordeste
do Amapá|Macapá|Norte
do Amazonas|Manaus|Norte
da Bahia|Salvador|Nordeste
do Ceará|Fortaleza|Nordeste
do Espírito Santo|Vitória|Sudeste
de Goiás|Goiânia|Centro-Oeste
do Maranhão|São Luís|Nordeste
de Mato Grosso|Cuiabá|Centro-Oeste
de Mato Grosso do Sul|Campo Grande|Centro-Oeste
de Minas Gerais|Belo Horizonte|Sudeste
do Pará|Belém|Norte
da Paraíba|João Pessoa|Nordeste
do Paraná|Curitiba|Sul
de Pernambuco|Recife|Nordeste
do Piauí|Teresina|Nordeste
do Rio Grande do Norte|Natal|Nordeste
do Rio Grande do Sul|Porto Alegre|Sul
de Rondônia|Porto Velho|Norte
de Roraima|Boa Vista|Norte
de Santa Catarina|Florianópolis|Sul
de Sergipe|Aracaju|Nordeste
do Tocantins|Palmas|Norte`);

const ESTADOS_EXTRA = linhas(`
Quem nasce no Espírito Santo é…|Capixaba|Fluminense|Potiguar|Barriga-verde
Quem nasce no Rio Grande do Norte é…|Potiguar|Capixaba|Alagoano|Sergipano
Quem nasce no estado do Rio de Janeiro é…|Fluminense|Capixaba|Paulista|Potiguar
Quem nasce na cidade de Salvador é…|Soteropolitano|Salvadorenho|Salvadorense|Ludovicense
Quem nasce em São Luís do Maranhão é…|Ludovicense|Soteropolitano|Teresinense|Luisense
Qual é o maior estado do Brasil em área?|Amazonas|Pará|Mato Grosso|Minas Gerais
Qual é o menor estado do Brasil em área?|Sergipe|Alagoas|Espírito Santo|Rio de Janeiro
Que estado tem mais municípios?|Minas Gerais|São Paulo|Bahia|Rio Grande do Sul
Que estado foi criado pela Constituição de 1988?|Tocantins|Rondônia|Mato Grosso do Sul|Acre
Que capital é cortada pela linha do Equador?|Macapá|Belém|Boa Vista|Manaus
Que capital já se chamou Desterro?|Florianópolis|Vitória|Porto Alegre|Natal
Que capital já se chamou Parahyba?|João Pessoa|Recife|Maceió|Teresina
Qual foi a primeira capital do Brasil?|Salvador|Rio de Janeiro|São Paulo|Olinda
Que cidade foi capital de Minas antes de Belo Horizonte?|Ouro Preto|Mariana|Diamantina|Sabará
A que estado pertence Fernando de Noronha?|Pernambuco|Rio Grande do Norte|Ceará|Paraíba
Em que estado fica a Chapada Diamantina?|Bahia|Goiás|Minas Gerais|Mato Grosso
Em que estado fica o Jalapão?|Tocantins|Goiás|Maranhão|Piauí
Em que estado fica Jericoacoara?|Ceará|Rio Grande do Norte|Maranhão|Bahia
Em que estado fica a cidade de Bonito, das águas cristalinas?|Mato Grosso do Sul|Mato Grosso|Goiás|Paraná
Em que cidade fica o Teatro Amazonas?|Manaus|Belém|Macapá|Porto Velho`);

const ANOS = linhas(`
a frota de Cabral chegou ao Brasil|1500
Colombo chegou à América|1492
foi assinado o Tratado de Tordesilhas|1494
Vasco da Gama chegou à Índia|1498
foi fundada a cidade de Salvador|1549
foi fundada a cidade de São Paulo|1554
foi fundada a cidade do Rio de Janeiro|1565
a família real portuguesa chegou ao Brasil|1808
o Brasil declarou independência|1822
começou a Revolução Farroupilha|1835
começou a Guerra do Paraguai|1864
foi assinada a Lei Áurea|1888
foi proclamada a República no Brasil|1889
Tiradentes foi executado|1792
aconteceu a Semana de Arte Moderna em São Paulo|1922
Brasília foi inaugurada|1960
foi promulgada a atual Constituição brasileira|1988
Santos Dumont voou com o 14-Bis em Paris|1906
começou a Revolução Francesa|1789
os Estados Unidos declararam independência|1776
a Argentina declarou independência|1816
aconteceu a Batalha de Waterloo|1815
terminou a Guerra Civil dos Estados Unidos|1865
foi inaugurado o Canal de Suez|1869
foi inaugurado o Canal do Panamá|1914
aconteceu a primeira Olimpíada moderna, em Atenas|1896
o Titanic afundou|1912
começou a Primeira Guerra Mundial|1914
terminou a Primeira Guerra Mundial|1918
aconteceu a Revolução Russa|1917
quebrou a Bolsa de Nova York|1929
Alexander Fleming descobriu a penicilina|1928
começou a Segunda Guerra Mundial|1939
terminou a Segunda Guerra Mundial|1945
a Índia se tornou independente|1947
foi lançado o Sputnik|1957
Yuri Gagarin foi ao espaço|1961
começou a construção do Muro de Berlim|1961
o ser humano pisou na Lua|1969
aconteceu a Guerra das Malvinas|1982
aconteceu o acidente de Chernobyl|1986
caiu o Muro de Berlim|1989
a União Soviética se dissolveu|1991
Nelson Mandela foi eleito presidente da África do Sul|1994
nasceu a ovelha Dolly|1996
as notas e moedas de euro começaram a circular|2002
um terremoto destruiu Lisboa|1755
Lutero publicou as 95 teses|1517
Constantinopla caiu diante dos otomanos|1453
foi assinada a Magna Carta inglesa|1215
caiu o Império Romano do Ocidente|476`);

const LIVROS = { br: linhas(`
Dom Casmurro|Machado de Assis
Memórias Póstumas de Brás Cubas|Machado de Assis
Grande Sertão: Veredas|Guimarães Rosa
Vidas Secas|Graciliano Ramos
Capitães da Areia|Jorge Amado
Gabriela, Cravo e Canela|Jorge Amado
A Hora da Estrela|Clarice Lispector
O Tempo e o Vento|Erico Verissimo
Macunaíma|Mário de Andrade
Os Sertões|Euclides da Cunha
O Cortiço|Aluísio Azevedo
Iracema|José de Alencar
Triste Fim de Policarpo Quaresma|Lima Barreto
O Quinze|Rachel de Queiroz
Reinações de Narizinho|Monteiro Lobato
Auto da Compadecida|Ariano Suassuna
Morte e Vida Severina|João Cabral de Melo Neto
A Moreninha|Joaquim Manuel de Macedo
Fogo Morto|José Lins do Rego
Quarto de Despejo|Carolina Maria de Jesus
Torto Arado|Itamar Vieira Junior
Vestido de Noiva|Nelson Rodrigues
O Alquimista|Paulo Coelho
Ou Isto ou Aquilo|Cecília Meireles
O Menino Maluquinho|Ziraldo`), mundo: linhas(`
Dom Quixote|Miguel de Cervantes
Os Lusíadas|Luís de Camões
Ensaio sobre a Cegueira|José Saramago
O Primo Basílio|Eça de Queirós
Hamlet|William Shakespeare
A Divina Comédia|Dante Alighieri
Odisseia|Homero
Cem Anos de Solidão|Gabriel García Márquez
1984|George Orwell
A Revolução dos Bichos|George Orwell
Crime e Castigo|Fiódor Dostoiévski
Guerra e Paz|Liev Tolstói
Os Miseráveis|Victor Hugo
A Metamorfose|Franz Kafka
O Pequeno Príncipe|Antoine de Saint-Exupéry
Orgulho e Preconceito|Jane Austen
Frankenstein|Mary Shelley
Drácula|Bram Stoker
O Hobbit|J. R. R. Tolkien
Admirável Mundo Novo|Aldous Huxley
Moby Dick|Herman Melville
O Velho e o Mar|Ernest Hemingway
O Retrato de Dorian Gray|Oscar Wilde
Madame Bovary|Gustave Flaubert
Vinte Mil Léguas Submarinas|Júlio Verne
Fausto|Johann Wolfgang von Goethe
Ulisses|James Joyce
Fahrenheit 451|Ray Bradbury
O Estrangeiro|Albert Camus
O Nome da Rosa|Umberto Eco
Assassinato no Expresso do Oriente|Agatha Christie
Um Estudo em Vermelho|Arthur Conan Doyle
Oliver Twist|Charles Dickens
Duna|Frank Herbert
Eu, Robô|Isaac Asimov
O Jogo da Amarelinha|Julio Cortázar
Ficções|Jorge Luis Borges
Em Busca do Tempo Perdido|Marcel Proust
O Conto da Aia|Margaret Atwood
O Iluminado|Stephen King`) };

const FILMES = { br: linhas(`
Cidade de Deus|Fernando Meirelles
Central do Brasil|Walter Salles
Ainda Estou Aqui|Walter Salles
Tropa de Elite|José Padilha
O Som ao Redor|Kleber Mendonça Filho
O Agente Secreto|Kleber Mendonça Filho
Deus e o Diabo na Terra do Sol|Glauber Rocha
Terra em Transe|Glauber Rocha
Carandiru|Hector Babenco
O Auto da Compadecida|Guel Arraes
Que Horas Ela Volta?|Anna Muylaert`), mundo: linhas(`
Tubarão|Steven Spielberg
E.T., o Extraterrestre|Steven Spielberg
A Lista de Schindler|Steven Spielberg
Pulp Fiction|Quentin Tarantino
Kill Bill|Quentin Tarantino
O Poderoso Chefão|Francis Ford Coppola
Apocalypse Now|Francis Ford Coppola
Titanic|James Cameron
O Exterminador do Futuro|James Cameron
A Origem|Christopher Nolan
Oppenheimer|Christopher Nolan
Interestelar|Christopher Nolan
Psicose|Alfred Hitchcock
Os Pássaros|Alfred Hitchcock
2001: Uma Odisseia no Espaço|Stanley Kubrick
Laranja Mecânica|Stanley Kubrick
Taxi Driver|Martin Scorsese
Os Bons Companheiros|Martin Scorsese
Alien, o Oitavo Passageiro|Ridley Scott
Gladiador|Ridley Scott
Parasita|Bong Joon-ho
A Viagem de Chihiro|Hayao Miyazaki
Meu Amigo Totoro|Hayao Miyazaki
Os Sete Samurais|Akira Kurosawa
Star Wars, de 1977|George Lucas
O Senhor dos Anéis: A Sociedade do Anel|Peter Jackson
Cidadão Kane|Orson Welles
Tempos Modernos|Charles Chaplin
O Grande Ditador|Charles Chaplin
Barbie|Greta Gerwig
De Volta para o Futuro|Robert Zemeckis
Forrest Gump|Robert Zemeckis
Clube da Luta|David Fincher
O Labirinto do Fauno|Guillermo del Toro
A Forma da Água|Guillermo del Toro
Edward Mãos de Tesoura|Tim Burton
Os Fantasmas se Divertem|Tim Burton
Tudo sobre Minha Mãe|Pedro Almodóvar
Volver|Pedro Almodóvar
A Doce Vida|Federico Fellini
A Chegada|Denis Villeneuve
Corra!|Jordan Peele
Menina de Ouro|Clint Eastwood
Três Homens em Conflito|Sergio Leone
O Sexto Sentido|M. Night Shyamalan`) };

const DISCOS = { br: linhas(`
Construção|Chico Buarque
Acabou Chorare|Novos Baianos
Clube da Esquina|Milton Nascimento e Lô Borges
Dois|Legião Urbana
Cabeça Dinossauro|Titãs
Da Lama ao Caos|Chico Science & Nação Zumbi
Sobrevivendo no Inferno|Racionais MC's
Transa|Caetano Veloso
Roots|Sepultura
Selvagem?|Os Paralamas do Sucesso
A Tábua de Esmeralda|Jorge Ben Jor
Expresso 2222|Gilberto Gil
Krig-ha, Bandolo!|Raul Seixas
Ideologia|Cazuza
Fruto Proibido|Rita Lee
A Revolta dos Dândis|Engenheiros do Hawaii
Nós Vamos Invadir sua Praia|Ultraje a Rigor
Vivendo e Não Aprendendo|Ira!
Ventura|Los Hermanos
Falso Brilhante|Elis Regina`), mundo: linhas(`
Abbey Road|The Beatles
The Dark Side of the Moon|Pink Floyd
The Wall|Pink Floyd
Thriller|Michael Jackson
Nevermind|Nirvana
Back in Black|AC/DC
OK Computer|Radiohead
The Joshua Tree|U2
A Night at the Opera|Queen
Appetite for Destruction|Guns N' Roses
Master of Puppets|Metallica
The Number of the Beast|Iron Maiden
Paranoid|Black Sabbath
Rumours|Fleetwood Mac
Purple Rain|Prince
Born in the U.S.A.|Bruce Springsteen
Highway 61 Revisited|Bob Dylan
Pet Sounds|The Beach Boys
London Calling|The Clash
Machine Head|Deep Purple
Moving Pictures|Rush
Ten|Pearl Jam
Like a Virgin|Madonna
21|Adele
Random Access Memories|Daft Punk
Hotel California|Eagles
Exile on Main St.|The Rolling Stones`) };

const COMPOSITORES = linhas(`
As Quatro Estações|Antonio Vivaldi
O Lago dos Cisnes|Piotr Tchaikovsky
O Quebra-Nozes|Piotr Tchaikovsky
A Flauta Mágica|Wolfgang Amadeus Mozart
As Bodas de Fígaro|Wolfgang Amadeus Mozart
Aida|Giuseppe Verdi
La Traviata|Giuseppe Verdi
O Barbeiro de Sevilha|Gioachino Rossini
Carmen|Georges Bizet
Bolero|Maurice Ravel
Concertos de Brandemburgo|Johann Sebastian Bach
Sonata ao Luar|Ludwig van Beethoven
Clair de Lune|Claude Debussy
A Sagração da Primavera|Igor Stravinsky
Bachianas Brasileiras|Heitor Villa-Lobos
Madame Butterfly|Giacomo Puccini
O Anel do Nibelungo|Richard Wagner
Rhapsody in Blue|George Gershwin
Os Planetas|Gustav Holst
O Carnaval dos Animais|Camille Saint-Saëns
Pedro e o Lobo|Serguei Prokofiev`);

const QUADROS = { br: linhas(`
Abaporu|Tarsila do Amaral
Operários|Tarsila do Amaral
Os Retirantes|Candido Portinari
O Lavrador de Café|Candido Portinari
Independência ou Morte|Pedro Américo
A Primeira Missa no Brasil|Victor Meirelles
O Homem Amarelo|Anita Malfatti
Caipira Picando Fumo|Almeida Júnior
Cinco Moças de Guaratinguetá|Di Cavalcanti`), mundo: linhas(`
Mona Lisa|Leonardo da Vinci
A Última Ceia, em Milão|Leonardo da Vinci
A Noite Estrelada|Vincent van Gogh
Os Comedores de Batata|Vincent van Gogh
Guernica|Pablo Picasso
As Senhoritas de Avignon|Pablo Picasso
A Persistência da Memória|Salvador Dalí
O Grito|Edvard Munch
Moça com Brinco de Pérola|Johannes Vermeer
A Ronda Noturna|Rembrandt
O Nascimento de Vênus|Sandro Botticelli
As Meninas|Diego Velázquez
O Beijo|Gustav Klimt
A Criação de Adão|Michelangelo
A Escola de Atenas|Rafael
Impressão, Nascer do Sol|Claude Monet
O Três de Maio de 1808|Francisco de Goya
O Jardim das Delícias Terrenas|Hieronymus Bosch
A Liberdade Guiando o Povo|Eugène Delacroix
A Balsa da Medusa|Théodore Géricault
A Traição das Imagens|René Magritte
Nighthawks|Edward Hopper
American Gothic|Grant Wood
Latas de Sopa Campbell|Andy Warhol
O Casal Arnolfini|Jan van Eyck
A Grande Onda de Kanagawa|Katsushika Hokusai
Uma Tarde de Domingo na Ilha de Grande Jatte|Georges Seurat
Baile no Moulin de la Galette|Pierre-Auguste Renoir
O Enterro do Conde de Orgaz|El Greco
Caminhante sobre o Mar de Névoa|Caspar David Friedrich
A Morte de Marat|Jacques-Louis David`) };

const PERSONAGENS = linhas(`
Link|The Legend of Zelda
Samus Aran|Metroid
Master Chief|Halo
Solid Snake|Metal Gear
Cloud Strife|Final Fantasy
Kratos|God of War
Lara Croft|Tomb Raider
Leon S. Kennedy|Resident Evil
Chun-Li|Street Fighter
Scorpion|Mortal Kombat
Gordon Freeman|Half-Life
Geralt de Rívia|The Witcher
Pikachu|Pokémon
Dr. Eggman|Sonic
Bowser|Super Mario
Ellie|The Last of Us
Arthur Morgan|Red Dead Redemption
Ezio Auditore|Assassin's Creed
Nathan Drake|Uncharted
GLaDOS|Portal
Kazuya Mishima|Tekken
Aloy|Horizon
Comandante Shepard|Mass Effect
Carl "CJ" Johnson|Grand Theft Auto
Tom Nook|Animal Crossing
Terry Bogard|Fatal Fury
Alucard|Castlevania
Dr. Wily|Mega Man
Steve|Minecraft`);

const ESTUDIOS = linhas(`
Pac-Man|Namco
Space Invaders|Taito
Street Fighter II|Capcom
Doom|id Software
World of Warcraft|Blizzard
Half-Life|Valve
The Sims|Maxis
Fortnite|Epic Games
Metal Gear Solid|Konami
Final Fantasy VII|Square
Grand Theft Auto V|Rockstar
League of Legends|Riot Games
The Witcher 3|CD Projekt Red
Elden Ring|FromSoftware
Skyrim|Bethesda
Among Us|Innersloth
Halo: Combat Evolved|Bungie
The Last of Us|Naughty Dog
Pong|Atari
Age of Empires II|Ensemble Studios`);

const CONSOLES = linhas(`
Mega Drive|Sega
Dreamcast|Sega
PlayStation 2|Sony
Game Boy|Nintendo
GameCube|Nintendo
Xbox 360|Microsoft
Neo Geo|SNK
Jaguar|Atari
Odyssey, de 1972|Magnavox
PC Engine|NEC
WonderSwan|Bandai
N-Gage|Nokia
Steam Deck|Valve
Intellivision|Mattel`);

// Copa: ano | campeão | sede
const COPAS = linhas(`
1930|Uruguai|Uruguai
1934|Itália|Itália
1938|Itália|França
1950|Uruguai|Brasil
1954|Alemanha|Suíça
1958|Brasil|Suécia
1962|Brasil|Chile
1966|Inglaterra|Inglaterra
1970|Brasil|México
1974|Alemanha|Alemanha
1978|Argentina|Argentina
1982|Itália|Espanha
1986|Argentina|México
1990|Alemanha|Itália
1994|Brasil|Estados Unidos
1998|França|França
2002|Brasil|Coreia do Sul e Japão
2006|Itália|Alemanha
2010|Espanha|África do Sul
2014|Alemanha|Brasil
2018|França|Rússia
2022|Argentina|Catar`);

const ESTADIOS = { br: linhas(`
Beira-Rio|Internacional
Vila Belmiro|Santos
São Januário|Vasco
Allianz Parque|Palmeiras
Morumbi|São Paulo
Ilha do Retiro|Sport
Arruda|Santa Cruz
Arena da Baixada|Athletico Paranaense
Couto Pereira|Coritiba`), mundo: linhas(`
Camp Nou|Barcelona
Old Trafford|Manchester United
Anfield|Liverpool
La Bombonera|Boca Juniors
Monumental de Núñez|River Plate
Signal Iduna Park|Borussia Dortmund
Santiago Bernabéu|Real Madrid`) };

const FUTEBOL_EXTRA = linhas(`
Quem fez o gol da "mão de Deus", em 1986?|Diego Maradona|Mario Kempes|Jorge Valdano|Gabriel Batistuta
Qual foi o placar de Alemanha e Brasil na semifinal de 2014?|7 a 1|5 a 1|6 a 1|7 a 0
Quem era o goleiro titular do Brasil no penta?|Marcos|Dida|Taffarel|Rogério Ceni
Quem era o técnico do Brasil no penta?|Luiz Felipe Scolari|Carlos Alberto Parreira|Zagallo|Vanderlei Luxemburgo
Quem era o técnico do Brasil no tetra?|Carlos Alberto Parreira|Zagallo|Telê Santana|Luiz Felipe Scolari
Quem era o técnico do Brasil na Copa de 1982?|Telê Santana|Zagallo|Cláudio Coutinho|Sebastião Lazaroni
Quem perdeu o último pênalti da final de 1994?|Roberto Baggio|Franco Baresi|Paolo Maldini|Daniele Massaro
Quem fez os dois gols do Brasil na final de 2002?|Ronaldo|Rivaldo|Ronaldinho|Kaká
Que clube é chamado de Raposa?|Cruzeiro|Atlético Mineiro|América Mineiro|Fortaleza
Que clube é chamado de Peixe?|Santos|Botafogo|Avaí|Remo
Que clube é chamado de Timão?|Corinthians|Palmeiras|Flamengo|Bahia
Em que estádio o Uruguai venceu o Brasil em 1950?|Maracanã|Pacaembu|São Januário|Centenário`);

const ASTRONOMIA = linhas(`
Qual é o maior planeta do Sistema Solar?|Júpiter|Saturno|Netuno|Urano
Qual é o planeta mais próximo do Sol?|Mercúrio|Vênus|Marte|Terra
Qual é o planeta mais quente do Sistema Solar?|Vênus|Mercúrio|Marte|Júpiter
Que planeta gira quase deitado?|Urano|Netuno|Saturno|Vênus
Que planeta é menos denso que a água?|Saturno|Júpiter|Urano|Netuno
Em que planeta o giro em torno de si é o mais lento?|Vênus|Mercúrio|Marte|Netuno
Titã é lua de que planeta?|Saturno|Júpiter|Urano|Netuno
Europa é lua de que planeta?|Júpiter|Saturno|Marte|Urano
Tritão é lua de que planeta?|Netuno|Urano|Saturno|Júpiter
Fobos é lua de que planeta?|Marte|Júpiter|Saturno|Netuno
Titânia é lua de que planeta?|Urano|Saturno|Netuno|Júpiter
Encélado é lua de que planeta?|Saturno|Júpiter|Netuno|Marte
Qual é a maior lua do Sistema Solar?|Ganimedes|Titã|Calisto|Lua
Caronte é a maior lua de que corpo?|Plutão|Éris|Ceres|Netuno
Em que planeta fica o Monte Olimpo, o maior vulcão conhecido?|Marte|Vênus|Mercúrio|Terra
Em que planeta fica a Grande Mancha Vermelha?|Júpiter|Marte|Saturno|Netuno
Qual é a estrela mais próxima do Sol?|Proxima Centauri|Sirius|Alfa Centauri A|Estrela de Barnard
Qual é a estrela mais brilhante do céu noturno?|Sirius|Canopus|Betelgeuse|Vega
Qual é a grande galáxia mais próxima da Via Láctea?|Andrômeda|Triângulo|Sombrero|Redemoinho
Quanto tempo a luz do Sol leva até a Terra?|Cerca de 8 minutos|Cerca de 8 segundos|Cerca de 1 hora|Cerca de 1 dia
Que cometa volta a cada 76 anos, mais ou menos?|Halley|Hale-Bopp|Encke|Hyakutake
Em que ano Plutão deixou de ser classificado como planeta?|2006|2001|2010|1998
Que sonda passou por Plutão em 2015?|New Horizons|Voyager 2|Cassini|Juno
Qual é a sonda mais distante da Terra?|Voyager 1|Voyager 2|Pioneer 10|New Horizons
Que sonda orbitou Saturno até 2017?|Cassini|Galileo|Juno|Magellan
Que jipe da NASA pousou em Marte em 2021?|Perseverance|Curiosity|Opportunity|Spirit
Que telescópio espacial foi lançado em 1990?|Hubble|James Webb|Spitzer|Kepler
Que telescópio espacial foi lançado no Natal de 2021?|James Webb|Hubble|Chandra|Kepler
Quem ficou em órbita da Lua na missão Apollo 11?|Michael Collins|Buzz Aldrin|Jim Lovell|Pete Conrad
Quem foi a primeira mulher no espaço?|Valentina Tereshkova|Sally Ride|Svetlana Savitskaya|Mae Jemison
Quem foi o primeiro brasileiro no espaço?|Marcos Pontes|Santos Dumont|Cesar Lattes|Marcelo Gleiser
Quem descobriu que as órbitas dos planetas são elipses?|Johannes Kepler|Galileu Galilei|Nicolau Copérnico|Tycho Brahe
Quem descobriu Urano?|William Herschel|Galileu Galilei|Edmond Halley|Clyde Tombaugh
Quem descobriu Plutão?|Clyde Tombaugh|Percival Lowell|William Herschel|Edwin Hubble
As Três Marias ficam em que constelação?|Órion|Escorpião|Touro|Cruzeiro do Sul
Antares é a estrela mais brilhante de que constelação?|Escorpião|Leão|Virgem|Sagitário
Qual é a estrela mais brilhante do Cruzeiro do Sul?|Acrux|Mimosa|Gacrux|Rubídea
De que elemento o Sol é feito em maior parte?|Hidrogênio|Hélio|Oxigênio|Carbono
Estrelas de que cor são as mais quentes?|Azuis|Vermelhas|Amarelas|Laranja
A unidade astronômica equivale à distância entre a Terra e…|O Sol|A Lua|Marte|Plutão
Um parsec vale cerca de quantos anos-luz?|3,26|1|9,46|12
O que fica entre as órbitas de Marte e Júpiter?|O cinturão de asteroides|O cinturão de Kuiper|A nuvem de Oort|Os anéis de Saturno`);

// Cada pergunta: q (texto), c (certa), u (chave para não repetir o assunto na partida)
// e w (três erradas fixas), pool (de onde sortear) ou ano (gera anos próximos).
const unicos = l => [...new Set(l)];
const obras = (tab, texto) => { const pool = unicos(tab.map(l => l[1])); return tab.map(([o, c]) => ({ q: texto(o), c, u: c, pool })); };
const fixas = tab => tab.map(([q, c, ...w]) => ({ q, c, w, u: q }));
const semDe = de => de.replace(/^(do|da|de) /, '');
const BANCO = {
  e: ELEMENTOS.flatMap(x => {
    const perto = f => { const p = ELEMENTOS.filter(y => y !== x && (y.nome[0] === x.s[0] || y.s[0] === x.s[0])); return (p.length > 5 ? p : ELEMENTOS.filter(y => y !== x)).map(f); };
    return [
      { q: `Que elemento tem o símbolo ${x.s}?`, c: x.nome, u: x.s, pool: perto(y => y.nome) },
      { q: `Qual é o símbolo ${/^(Prata|Platina)$/.test(x.nome) ? 'da' : 'do'} ${x.nome.toLowerCase()}?`, c: x.s, u: x.s, pool: perto(y => y.s) },
      ...(x.z <= 36 ? [{ q: `Que elemento tem número atômico ${x.z}?`, c: x.nome, u: x.s, pool: ELEMENTOS.filter(y => y !== x && Math.abs(y.z - x.z) < 7).map(y => y.nome) }] : []),
    ];
  }),
  u: [...ESTADOS.flatMap(([de, cap, reg]) => [
    { q: `Qual é a capital ${de}?`, c: cap, u: cap, pool: ESTADOS.map(e => e[1]) },
    { q: `${cap} é a capital de que estado?`, c: semDe(de), u: cap, pool: ESTADOS.map(e => semDe(e[0])) },
    { q: `Qual é a região ${de}?`, c: reg, u: cap, pool: ['Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'] },
  ]), ...fixas(ESTADOS_EXTRA)],
  h: ANOS.map(([o, a]) => ({ q: `Em que ano ${o}?`, c: a, u: o, ano: +a })),
  l: [...obras(LIVROS.br, o => `Quem escreveu “${o}”?`), ...obras(LIVROS.mundo, o => `Quem escreveu “${o}”?`)],
  f: [...obras(FILMES.br, o => `Quem dirigiu “${o}”?`), ...obras(FILMES.mundo, o => `Quem dirigiu “${o}”?`)],
  n: [...obras(DISCOS.br, o => `De quem é o disco “${o}”?`), ...obras(DISCOS.mundo, o => `De quem é o disco “${o}”?`), ...obras(COMPOSITORES, o => `Quem compôs “${o}”?`)],
  p: [...obras(QUADROS.br, o => `Quem pintou “${o}”?`), ...obras(QUADROS.mundo, o => `Quem pintou “${o}”?`)],
  j: [...obras(PERSONAGENS, o => `De que série de jogos é ${o}?`), ...obras(ESTUDIOS, o => `Que empresa criou ${o}?`), ...obras(CONSOLES, o => `Que empresa lançou o console ${o}?`)],
  g: [...COPAS.flatMap(([a, c, s]) => [
    { q: `Que seleção venceu a Copa de ${a}?`, c, u: a, pool: unicos(COPAS.map(x => x[1])) },
    { q: `Onde foi disputada a Copa de ${a}?`, c: s, u: a, pool: unicos(COPAS.map(x => x[2])) },
  ]), ...[ESTADIOS.br, ESTADIOS.mundo].flatMap(t => obras(t, o => `De que clube é o estádio ${o}?`)), ...fixas(FUTEBOL_EXTRA)],
  a: fixas(ASTRONOMIA),
};

// ---------- tópicos feitos com bases públicas (publicos.js) ----------
const CRIADORES = linhas(`
Java|James Gosling
C++|Bjarne Stroustrup
JavaScript|Brendan Eich
Ruby|Yukihiro Matsumoto
PHP|Rasmus Lerdorf
Perl|Larry Wall
Rust|Graydon Hoare
Swift|Chris Lattner
Pascal|Niklaus Wirth
Lisp|John McCarthy
C#|Anders Hejlsberg
Scala|Martin Odersky
Elixir|José Valim
Clojure|Rich Hickey
TeX|Donald Knuth`);

const LINGUAGENS_EXTRA = linhas(`
Em que universidade nasceu a linguagem Lua?|PUC-Rio|USP|Unicamp|UFRGS
Que empresa criou a linguagem Kotlin?|JetBrains|Google|Apple|Mozilla
Que empresa criou a linguagem Go?|Google|Microsoft|Facebook|Oracle
Que empresa criou o TypeScript?|Microsoft|Google|Mozilla|Netscape`);

// Jogos Olímpicos: ano | cidade
const VERAO = linhas(`
1896|Atenas
1900|Paris
1904|Saint Louis
1908|Londres
1912|Estocolmo
1920|Antuérpia
1924|Paris
1928|Amsterdã
1932|Los Angeles
1936|Berlim
1948|Londres
1952|Helsinque
1956|Melbourne
1960|Roma
1964|Tóquio
1968|Cidade do México
1972|Munique
1976|Montreal
1980|Moscou
1984|Los Angeles
1988|Seul
1992|Barcelona
1996|Atlanta
2000|Sydney
2004|Atenas
2008|Pequim
2012|Londres
2016|Rio de Janeiro
2020|Tóquio
2024|Paris`);
const INVERNO = linhas(`
1924|Chamonix
1928|Saint Moritz
1932|Lake Placid
1936|Garmisch-Partenkirchen
1948|Saint Moritz
1952|Oslo
1956|Cortina d'Ampezzo
1960|Squaw Valley
1964|Innsbruck
1968|Grenoble
1972|Sapporo
1976|Innsbruck
1980|Lake Placid
1984|Sarajevo
1988|Calgary
1992|Albertville
1994|Lillehammer
1998|Nagano
2002|Salt Lake City
2006|Turim
2010|Vancouver
2014|Sochi
2018|Pyeongchang
2022|Pequim`);
const ATLETAS = linhas(`
Rebeca Andrade|Ginástica artística
Arthur Zanetti|Ginástica artística
Cesar Cielo|Natação
Michael Phelps|Natação
Katie Ledecky|Natação
Robert Scheidt|Vela
Torben Grael|Vela
Martine Grael|Vela
Isaquias Queiroz|Canoagem
Ítalo Ferreira|Surfe
Rayssa Leal|Skate
Ana Marcela Cunha|Maratona aquática
Hebert Conceição|Boxe
Sarah Menezes|Judô
Rafaela Silva|Judô
Beatriz Souza|Judô
Aurélio Miguel|Judô
Usain Bolt|Atletismo
Joaquim Cruz|Atletismo
Maurren Maggi|Atletismo
Thiago Braz|Atletismo
Adhemar Ferreira da Silva|Atletismo
Vanderlei Cordeiro de Lima|Atletismo
Giba|Vôlei
Sheilla Castro|Vôlei
Alison Cerutti|Vôlei de praia
Simone Biles|Ginástica artística
Rodrigo Pessoa|Hipismo
Guilherme Paraense|Tiro esportivo`);
const OLIMPIADAS_EXTRA = linhas(`
Quem é o atleta com mais ouros olímpicos?|Michael Phelps|Usain Bolt|Carl Lewis|Mark Spitz
Quem acendeu a pira olímpica no Rio, em 2016?|Vanderlei Cordeiro de Lima|Pelé|Gustavo Kuerten|Hortência
Que ginasta tirou a primeira nota 10 da história dos Jogos?|Nadia Comaneci|Olga Korbut|Larisa Latynina|Simone Biles
Quem ganhou quatro ouros nos Jogos de Berlim, em 1936?|Jesse Owens|Paavo Nurmi|Carl Lewis|Bob Hayes
Em que prova Adhemar Ferreira da Silva foi bicampeão olímpico?|Salto triplo|Salto em distância|Salto em altura|800 metros
Em que prova Joaquim Cruz ganhou o ouro em 1984?|800 metros|400 metros|1500 metros|Maratona
Em que prova Cesar Cielo ganhou o ouro em 2008?|50 metros livre|100 metros livre|50 metros borboleta|200 metros medley
Em que prova Maurren Maggi ganhou o ouro em 2008?|Salto em distância|Salto triplo|Salto com vara|100 metros
Em que prova Thiago Braz ganhou o ouro em 2016?|Salto com vara|Salto em altura|Decatlo|Lançamento de dardo
Em que aparelho Arthur Zanetti ganhou o ouro em 2012?|Argolas|Barra fixa|Solo|Cavalo com alças
Em que ano o Brasil ganhou o primeiro ouro olímpico?|1920|1932|1948|1952`);

const NOBEL_EXTRA = linhas(`
Quem ganhou o Nobel em duas ciências diferentes?|Marie Curie|Albert Einstein|John Bardeen|Frederick Sanger
O Nobel de Einstein foi pela explicação de quê?|Efeito fotoelétrico|Relatividade geral|Movimento browniano|Buracos negros
Em que cidade é entregue o Nobel da Paz?|Oslo|Estocolmo|Copenhague|Genebra
Em que cidade são entregues os Nobel de ciências?|Estocolmo|Oslo|Copenhague|Uppsala
O que Alfred Nobel inventou?|Dinamite|Pólvora|Metralhadora|Nitroglicerina
Quem é a pessoa mais jovem a ganhar um Nobel?|Malala Yousafzai|Nadia Murad|Lawrence Bragg|Martin Luther King Jr.
Que escritor recusou o Nobel de Literatura?|Jean-Paul Sartre|Albert Camus|Samuel Beckett|Pablo Neruda
Que autor de língua portuguesa ganhou o Nobel de Literatura?|José Saramago|Fernando Pessoa|Jorge Amado|Eça de Queirós
Que área entrou no Nobel só em 1969?|Economia|Medicina|Paz|Literatura
Em que ano o Nobel foi entregue pela primeira vez?|1901|1895|1889|1912
Qual destas áreas não tem prêmio Nobel?|Matemática|Química|Literatura|Economia`);
const SEM_NOBEL = 'Jorge Luis Borges|Liev Tolstói|Marcel Proust|James Joyce|Franz Kafka|Virginia Woolf|Jorge Amado|Vladimir Nabokov|Carlos Drummond de Andrade|Clarice Lispector|Julio Cortázar|Philip Roth|Haruki Murakami|Umberto Eco|Italo Calvino|Henrik Ibsen|Anton Tchékhov|Émile Zola|Mark Twain|Graham Greene|Guimarães Rosa|Marguerite Yourcenar'.split('|');

Object.assign(BANCO, (() => {
  const P = Object.fromEntries(PAISES.map(p => [p.iso, p]));
  const F = Object.fromEntries(PAISES.map(p => { const [viz, area, pop, semMar, ddi, tld] = PUB.paises[p.iso]; return [p.iso, { ...p, viz: viz.split(' ').filter(Boolean), area, pop, semMar, ddi, tld }]; }));
  const L = Object.values(F), partes = l => l.map(x => x.split('|'));
  const em = de => de.replace(/^de /, 'em ').replace(/^d(os|as|o|a) /, 'n$1 '), artigo = de => de.replace(/^de /, '').replace(/^d(os|as|o|a) /, '$1 ');
  const chave = s => s.normalize('NFD').replace(/[^A-Za-z]/g, '').toLowerCase().slice(0, 3);
  const maiuscula = s => s[0].toUpperCase() + s.slice(1);
  const regiao = (p, campo, menos = () => false) => ({ pool: L.filter(q => q.reg === p.reg && q !== p && q[campo] && !menos(q)).map(q => q[campo]), resto: L.filter(q => q.reg !== p.reg && q[campo] && !menos(q)).map(q => q[campo]) });

  // Fronteiras discutíveis (territórios distantes, pontes, enclaves) não entram de nenhum lado.
  const duvida = new Set(['fr br', 'fr sr', 'fr nl', 'es ma', 'dk ca', 'dk se', 'gb es', 'sg my'].flatMap(x => [x, x.split(' ').reverse().join(' ')]));
  const toca = (a, b) => a.viz.includes(b.iso) || duvida.has(`${a.iso} ${b.iso}`);
  const compara = (campo, q, sinal) => L.map(p => ({ q, c: p.nome, u: campo + sinal, pool: L.filter(o => { const x = o[campo] / p[campo]; return sinal > 0 ? x < .7 && x > .06 : x > 1.45 && x < 16; }).map(o => o.nome) })).filter(x => x.pool.length > 5);
  const o = [
    ...L.flatMap(p => p.viz.filter(v => !duvida.has(`${p.iso} ${v}`)).slice(0, 3).map(v => ({ q: `Que país faz fronteira com ${artigo(p.de)}?`, c: P[v].nome, u: p.iso, ...regiao(p, 'nome', q => toca(p, q)) }))),
    ...L.filter(p => p.semMar && !/kz|az/.test(p.iso)).map(p => ({ q: 'Qual destes países não tem saída para o mar?', c: p.nome, u: 'mar', ...regiao(p, 'nome', q => q.semMar) })),
    ...compara('area', 'Qual destes países é o maior em área?', 1), ...compara('area', 'Qual destes países é o menor em área?', -1),
    ...compara('pop', 'Qual destes países tem mais habitantes?', 1),
  ];

  const linguas = Object.entries(PUB.linguas).map(([l, [sim, talvez]]) => ({ l, sim: sim.split(' '), ruim: new Set((sim + ' ' + talvez).split(' ')) }));
  const i = linguas.flatMap(({ l, sim, ruim }) => sim.filter(iso => chave(l) !== chave(P[iso].nome)).flatMap(iso => [
    { q: `Qual destas línguas é oficial ${em(P[iso].de)}?`, c: maiuscula(l), u: iso, pool: linguas.filter(x => !x.ruim.has(iso)).map(x => maiuscula(x.l)) },
    { q: `Em qual destes países o ${l} é língua oficial?`, c: P[iso].nome, u: l, ...regiao(P[iso], 'nome', q => ruim.has(q.iso) || chave(l) === chave(q.nome)) },
  ]));

  const AR = partes(PUB.aeroportos).map(([cod, cid, iso, varios]) => ({ cod, cid, iso, reg: iso === 'br' ? 'br' : P[iso].reg, varios: +varios }));
  const deCidade = c => (/^(Porto|Cairo|Recife|Rio de Janeiro)$/.test(c) ? 'do ' : /^Cidade /.test(c) ? 'da ' : 'de ') + c;
  const v = AR.flatMap(a => {
    const perto = f => ({ pool: AR.filter(b => b.reg === a.reg && b.cid !== a.cid).map(f), resto: AR.filter(b => b.reg !== a.reg).map(f) });
    return [{ q: `${a.cod} é o código ${a.varios ? 'de um' : 'do'} aeroporto de que cidade?`, c: a.cid, u: a.cid, ...perto(b => b.cid) },
      ...(a.varios ? [] : [{ q: `Qual é o código do aeroporto ${deCidade(a.cid)}?`, c: a.cod, u: a.cid, ...perto(b => b.cod) }])];
  });

  const w = partes(PUB.patrimonios).map(([n, iso]) => ({ q: `Em que país ${/^[oa]s /.test(n) ? 'ficam' : 'fica'} ${n}?`, c: P[iso].nome, u: n, ...regiao(P[iso], 'nome') }));

  const CI = partes(PUB.cidades).map(([n, uf, ddd, reg, cap]) => ({ n, uf, ddd, reg, cap: +cap })), porDdd = {};
  const d = CI.flatMap(c => {
    const perto = (f, menos) => ({ pool: CI.filter(x => x.reg === c.reg && !menos(x)).map(f), resto: CI.filter(x => x.reg !== c.reg && !menos(x)).map(f) });
    const outro = x => x.ddd === c.ddd;
    porDdd[c.ddd] = (porDdd[c.ddd] || 0) + 1;
    return [...(c.cap ? [] : [{ q: `Em que estado fica ${c.n}?`, c: c.uf, u: c.n, ...perto(x => x.uf, x => x.uf === c.uf) }]),
      { q: `Qual é o DDD ${deCidade(c.n)}?`, c: c.ddd, u: c.n, ...perto(x => x.ddd, outro) },
      ...(porDdd[c.ddd] < 3 ? [{ q: `Que cidade usa o DDD ${c.ddd}?`, c: c.n, u: 'ddd' + c.ddd, ...perto(x => x.n, outro) }] : [])];
  });

  const x = L.flatMap(p => [
    ...(p.ddi ? [{ q: `Que país usa o código telefônico ${p.ddi}?`, c: p.nome, u: p.iso, ...regiao(p, 'nome') }, { q: `Qual é o código telefônico internacional ${p.de}?`, c: p.ddi, u: p.iso, ...regiao(p, 'ddi') }] : []),
    { q: `${p.tld} é o domínio de internet de que país?`, c: p.nome, u: p.iso, ...regiao(p, 'nome') },
    { q: `Qual é o domínio de internet ${p.de}?`, c: p.tld, u: p.iso, pool: L.filter(q => q !== p && q.tld[1] === p.tld[1]).map(q => q.tld), resto: L.filter(q => q !== p).map(q => q.tld) },
  ]);

  const MA = partes(PUB.mamiferos).map(([n, sci, ord]) => ({ n, curto: maiuscula(n.slice(2)), sci, ord })), ordens = unicos(MA.map(m => m.ord));
  const y = MA.flatMap(m => {
    const perto = f => ({ pool: MA.filter(b => b.ord === m.ord && b !== m).map(f), resto: MA.filter(b => b.ord !== m.ord).map(f) });
    return [{ q: `${m.sci} é o nome científico de que animal?`, c: m.curto, u: m.n, ...perto(b => b.curto) },
      { q: `Qual é o nome científico d${m.n}?`, c: m.sci, u: m.n, ...perto(b => b.sci) },
      { q: `A que ordem pertence ${m.n}?`, c: m.ord, u: m.n, pool: ordens }];
  });

  const CO = partes(PUB.codigo).map(([n, ext, conf]) => ({ n, ext, conf }));
  const z = [...CO.flatMap(l => [
    { q: `Que linguagem usa arquivos ${l.ext}?`, c: l.n, u: l.n, pool: CO.filter(b => b !== l && !l.conf.includes(b.n)).map(b => b.n) },
    { q: `Qual é a extensão de um arquivo em ${l.n}?`, c: l.ext, u: l.n, pool: CO.filter(b => b !== l && !b.conf.includes(l.n)).map(b => b.ext) },
  ]), ...obras(CRIADORES, l => `Quem criou a linguagem ${l}?`), ...fixas(LINGUAGENS_EXTRA)];

  const jogos = (tab, nome) => { const anos = tab.map(t => t[0]), cid = unicos(tab.map(t => t[1])); return tab.flatMap(([a, c], k) => [
    { q: `Que cidade recebeu os Jogos Olímpicos de ${nome} de ${a}?`, c, u: nome + a, pool: cid.filter(x => a !== '1956' || x !== 'Estocolmo') }, // o hipismo de 1956 foi em Estocolmo
    ...(tab.filter(t => t[1] === c).length > 1 ? [] : [{ q: `Em que ano os Jogos Olímpicos de ${nome} foram ${/^(Rio de Janeiro)$/.test(c) ? 'no' : /^Cidade/.test(c) ? 'na' : 'em'} ${c}?`, c: a, u: nome + a, pool: anos.filter((_, j) => j !== k && Math.abs(j - k) < 5) }])]); };
  const q = [...jogos(VERAO, 'Verão'), ...jogos(INVERNO, 'Inverno'), ...obras(ATLETAS, a => `Em que esporte ${a} ganhou medalha olímpica?`).map((t, k) => ({ ...t, u: ATLETAS[k][0] })), ...fixas(OLIMPIADAS_EXTRA)];

  const PK = partes(PUB.pokemon), tipos = unicos(PK.map(p => p[1]));
  const s = PK.flatMap(([n, t, ev], k) => [
    { q: `Qual é o tipo de ${n}?`, c: t, u: n, pool: tipos },
    ...(ev ? [{ q: `Em que Pokémon ${n} evolui?`, c: ev, u: n, pool: PK.filter((b, j) => b[0] !== n && b[0] !== ev && Math.abs(j - k) < 16).map(b => b[0]) }] : []),
  ]);

  const NA = partes(PUB.nobelAno), nomesDe = (area, menos) => NA.filter(l => l[0] === area && l !== menos).flatMap(l => l.slice(2)), areas = ['Física', 'Química', 'Medicina', 'Literatura', 'Paz', 'Economia'];
  const N = [...NA.flatMap(l => l.slice(2).map(n => ({ q: `Quem ganhou o Nobel ${l[0] === 'Paz' ? 'da Paz' : 'de Literatura'} de ${l[1]}?`, c: n, u: l[0] + l[1], pool: nomesDe(l[0], l) }))),
    ...partes(PUB.nobelArea).map(([n, a]) => ({ q: `Em que área ${n} ganhou o Nobel?`, c: a, u: n, pool: areas })),
    ...nomesDe('Literatura').map(n => ({ q: 'Qual destes escritores ganhou o Nobel de Literatura?', c: n, u: 'lit', pool: SEM_NOBEL })), ...fixas(NOBEL_EXTRA)];
  return { o, i, v, w, d, x, y, z, q, s, N };
})());
