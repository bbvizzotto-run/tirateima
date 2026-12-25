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
