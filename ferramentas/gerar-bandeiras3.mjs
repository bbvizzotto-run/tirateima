// Gera bandeiras3.json, bandeiras3.js, bandeiras4.json e cidades.js: estados, cidades, regiões, territórios, países extintos e sinais marítimos.
// Ficam de fora as que trazem o próprio nome bem legível e os pares quase idênticos.
// Uso: npm install && npm run bandeiras3. Os nomes e a escolha são daqui; os desenhos e as licenças vêm dos pacotes (FONTES.md).
import fs from 'node:fs';
import { optimize } from 'svgo';
import sharp from 'sharp';

const raiz = new URL('../', import.meta.url), cache = new URL('.cache/', raiz);
const MUN = 'https://raw.githubusercontent.com/StrategicProjects/flags-brasil/1de19db1467693794c77d1580e825e85a177176c/';
const HATA = new URL('node_modules/@johnmorrisdotca/hata/dist/', raiz), ICONES = new URL('node_modules/flag-icons/flags/4x3/', raiz);
const GRUPOS = {
  pais: `i:bo|Bolívia|S
i:rs|Sérvia|E
i:me|Montenegro|E
i:va|Vaticano|E
i:zw|Zimbábue|F
i:gq|Guiné Equatorial|F
i:il|Israel|A
i:ps|Palestina|A
h:sy|Síria|A
i:kg|Quirguistão|A`,
  uf: `h:br-ac|Acre
u:al.svg|Alagoas
h:br-am|Amazonas
h:br-ap|Amapá
h:br-ba|Bahia
h:br-ce|Ceará
h:br-df|Distrito Federal
h:br-es|Espírito Santo
h:br-go|Goiás
h:br-ma|Maranhão
h:br-mg|Minas Gerais
h:br-ms|Mato Grosso do Sul
h:br-mt|Mato Grosso
h:br-pa|Pará
h:br-pb|Paraíba
h:br-pe|Pernambuco
h:br-pi|Piauí
h:br-pr|Paraná
h:br-rj|Rio de Janeiro
h:br-rn|Rio Grande do Norte
h:br-ro|Rondônia
h:br-rr|Roraima
h:br-rs|Rio Grande do Sul
h:br-sc|Santa Catarina
h:br-se|Sergipe
h:br-sp|São Paulo
h:br-to|Tocantins`,
  mun: `m:1100205.svg|Porto Velho
m:1302603.svg|Manaus
m:1400100.svg|Boa Vista
m:1501402.svg|Belém
m:1600303.svg|Macapá
m:1721000.svg|Palmas
m:2111300.svg|São Luís
m:2211001.svg|Teresina
m:2304400.png|Fortaleza
m:2507507.svg|João Pessoa
m:2611606.svg|Recife
m:2609600.png|Olinda
m:2704302.svg|Maceió
m:2800308.svg|Aracaju
m:2927408.svg|Salvador
m:3136702.svg|Juiz de Fora
m:3146107.svg|Ouro Preto
m:3170206.svg|Uberlândia
m:3205309.svg|Vitória
m:3303302.svg|Niterói
m:3303906.svg|Petrópolis
m:3304557.svg|Rio de Janeiro
m:3543402.svg|Ribeirão Preto
m:3548500.svg|Santos
m:3550308.svg|São Paulo
m:4106902.svg|Curitiba
m:4113700.svg|Londrina
m:4205407.svg|Florianópolis
m:4209102.svg|Joinville
m:4300406.svg|Alegrete
m:4305108.png|Caxias do Sul
m:4314407.png|Pelotas
m:4314902.svg|Porto Alegre
m:4316907.svg|Santa Maria
m:4322400.png|Uruguaiana
m:5002704.svg|Campo Grande
m:5103403.svg|Cuiabá
m:5208707.svg|Goiânia`,
  eua: `h:us-ak|Alasca
h:us-al|Alabama
h:us-az|Arizona
h:us-ca|Califórnia
h:us-co|Colorado
h:us-ct|Connecticut
h:us-dc|Washington, D.C.
h:us-de|Delaware
h:us-fl|Flórida
h:us-ga|Geórgia
h:us-hi|Havaí
h:us-in|Indiana
h:us-ky|Kentucky
h:us-la|Luisiana
h:us-ma|Massachusetts
h:us-md|Maryland
h:us-me|Maine
h:us-mi|Michigan
h:us-mn|Minnesota
h:us-mo|Missouri
h:us-ms|Mississippi
h:us-nc|Carolina do Norte
h:us-ne|Nebraska
h:us-nh|Nova Hampshire
h:us-nj|Nova Jersey
h:us-nm|Novo México
h:us-nv|Nevada
h:us-ny|Nova York
h:us-oh|Ohio
h:us-pa|Pensilvânia
h:us-ri|Rhode Island
h:us-sc|Carolina do Sul
h:us-tn|Tennessee
h:us-tx|Texas
h:us-ut|Utah
h:us-va|Virgínia
h:us-vt|Vermont
h:us-wa|Washington
h:us-wv|Virgínia Ocidental
h:us-wy|Wyoming`,
  canada: `h:ca-ab|Alberta
h:ca-bc|Colúmbia Britânica
h:ca-mb|Manitoba
h:ca-nb|Nova Brunswick
h:ca-nl|Terra Nova e Labrador
h:ca-ns|Nova Escócia
h:ca-nt|Territórios do Noroeste
h:ca-nu|Nunavut
h:ca-on|Ontário
h:ca-pe|Ilha do Príncipe Eduardo
h:ca-qc|Quebec
h:ca-sk|Saskatchewan
h:ca-yt|Yukon`,
  australia: `h:au-act|Território da Capital
h:au-nsw|Nova Gales do Sul
h:au-nt|Território do Norte
h:au-qld|Queensland
h:au-sa|Austrália Meridional
h:au-tas|Tasmânia
h:au-vic|Victoria
h:au-wa|Austrália Ocidental`,
  alemanha: `h:de-bb|Brandemburgo
h:de-be|Berlim
h:de-bw|Baden-Württemberg
h:de-by|Baviera
h:de-hb|Bremen
h:de-he|Hesse
h:de-hh|Hamburgo
h:de-mv|Meclemburgo-Pomerânia Ocidental
h:de-ni|Baixa Saxônia
h:de-nw|Renânia do Norte-Vestfália
h:de-rp|Renânia-Palatinado
h:de-sh|Schleswig-Holstein
h:de-sl|Sarre
h:de-sn|Saxônia
h:de-st|Saxônia-Anhalt
h:de-th|Turíngia`,
  suica: `h:ch-ag|Argóvia
h:ch-ai|Appenzell Interior
h:ch-be|Berna
h:ch-bs|Basileia-Cidade
h:ch-fr|Friburgo
h:ch-ge|Genebra
h:ch-gl|Glarus
h:ch-gr|Grisões
h:ch-ju|Jura
h:ch-lu|Lucerna
h:ch-ne|Neuchâtel
h:ch-nw|Nidwald
h:ch-sg|São Galo
h:ch-sh|Schaffhausen
h:ch-so|Soleura
h:ch-sz|Schwyz
h:ch-tg|Turgóvia
h:ch-ti|Ticino
h:ch-ur|Uri
h:ch-vd|Vaud
h:ch-vs|Valais
h:ch-zg|Zug
h:ch-zh|Zurique`,
  espanha: `h:es-ct|Catalunha
h:es-ga|Galícia
i:es-pv|País Basco
h:es-cn|Ilhas Canárias
h:es-ib|Ilhas Baleares
h:es-md|Madri
h:es-vc|Comunidade Valenciana
h:es-nc|Navarra
h:es-ex|Extremadura
h:es-cm|Castela-La Mancha
h:es-mc|Múrcia`,
  italia: `h:it-21|Piemonte
h:it-23|Vale de Aosta
h:it-25|Lombardia
h:it-36|Friul-Veneza Júlia
h:it-42|Ligúria
h:it-57|Marcas
h:it-72|Campânia
h:it-82|Sicília`,
  franca: `h:fr-bre|Bretanha
h:fr-nor|Normandia
h:fr-20r|Córsega
h:fr-naq|Nova Aquitânia`,
  japao: `h:jp-01|Hokkaido
h:jp-02|Aomori
h:jp-04|Miyagi
h:jp-07|Fukushima
h:jp-13|Tóquio
h:jp-14|Kanagawa
h:jp-15|Niigata
h:jp-20|Nagano
h:jp-23|Aichi
h:jp-26|Quioto
h:jp-27|Osaka
h:jp-34|Hiroshima
h:jp-40|Fukuoka
h:jp-42|Nagasaki
h:jp-47|Okinawa`,
  lugar: `i:gb-eng|Inglaterra
i:gb-sct|Escócia
i:gb-wls|País de Gales
i:gl|Groenlândia
i:fo|Ilhas Faroé
i:ax|Ilhas Åland
i:im|Ilha de Man
i:je|Jersey
i:gg|Guernsey
i:gi|Gibraltar
i:hk|Hong Kong
i:mo|Macau
i:tw|Taiwan
i:xk|Kosovo
i:pr|Porto Rico
i:vi|Ilhas Virgens Americanas
i:vg|Ilhas Virgens Britânicas
i:bm|Bermudas
i:ky|Ilhas Cayman
i:tc|Ilhas Turks e Caicos
i:ai|Anguilla
i:ms|Montserrat
i:aw|Aruba
i:cw|Curaçao
i:sx|Sint Maarten
i:fk|Ilhas Malvinas
i:as|Samoa Americana
i:mp|Ilhas Marianas do Norte
i:ck|Ilhas Cook
i:nu|Niue
i:tk|Tokelau
i:nf|Ilha Norfolk
i:cx|Ilha Christmas
i:cc|Ilhas Cocos
i:nc|Nova Caledônia
i:pf|Polinésia Francesa
i:pn|Ilhas Pitcairn
i:sh-ta|Tristão da Cunha
i:aq|Antártida
i:eu|União Europeia
i:arab|Liga Árabe`,
  extinto: `h:suhh|União Soviética
h:yucs|Iugoslávia
h:ddde|Alemanha Oriental
h:xge|Império Alemão
h:xah|Áustria-Hungria
h:xot|Império Otomano
h:xit|Reino da Itália
h:xps|Estados Pontifícios
h:xqi|China da dinastia Qing
h:xmk|Manchukuo
h:xsm|Sião
h:xsv|Vietnã do Sul
h:bumm|Birmânia
h:ydye|Iêmen do Sul
h:xzb|Zanzibar
h:zrcd|Zaire
h:rhzw|Rodésia
h:xof|Estado Livre de Orange
h:za--orange-white-blue|África do Sul do apartheid
h:ir--lion-sun-1933|Irã dos xás
h:es--second-republic|Segunda República Espanhola
h:anhh|Antilhas Holandesas
h:wif|Federação das Índias Ocidentais
h:byaa|Belarus soviética
h:ua--ursr-1949|Ucrânia soviética`,
};

// Mais cidades, para o tópico Bandeiras de cidades. Saem em arquivos à parte (cidades.js e bandeiras4.json).
const CIDADES = `m:1100122.svg|Ji-Paraná
m:1200203.svg|Cruzeiro do Sul
m:1500800.png|Ananindeua
m:1506807.png|Santarém
m:1702109.svg|Araguaína
m:2105302.png|Imperatriz
m:2207702.png|Parnaíba
m:2307304.png|Juazeiro do Norte
m:2403251.png|Parnamirim
m:2408003.png|Mossoró
m:2504009.svg|Campina Grande
m:2604106.png|Caruaru
m:2606002.svg|Garanhuns
m:2611101.svg|Petrolina
m:2700300.svg|Arapiraca
m:2913606.svg|Ilhéus
m:2914802.svg|Itabuna
m:2933307.svg|Vitória da Conquista
m:3106705.svg|Betim
m:3118601.png|Contagem
m:3121605.png|Diamantina
m:3127701.svg|Governador Valadares
m:3143302.svg|Montes Claros
m:3151800.png|Poços de Caldas
m:3170107.png|Uberaba
m:3205002.png|Serra
m:3300100.png|Angra dos Reis
m:3300233.png|Armação dos Búzios
m:3301009.png|Campos dos Goytacazes
m:3303401.png|Nova Friburgo
m:3304904.svg|São Gonçalo
m:3305802.svg|Teresópolis
m:3306305.svg|Volta Redonda
m:3502507.png|Aparecida
m:3503208.svg|Araraquara
m:3505500.svg|Barretos
m:3506003.svg|Bauru
m:3518701.png|Guarujá
m:3518800.png|Guarulhos
m:3525904.svg|Jundiaí
m:3526902.svg|Limeira
m:3529005.svg|Marília
m:3534401.png|Osasco
m:3538709.png|Piracicaba
m:3541406.svg|Presidente Prudente
m:3547809.svg|Santo André
m:3548708.png|São Bernardo do Campo
m:3548906.svg|São Carlos
m:3549805.png|São José do Rio Preto
m:3549904.svg|São José dos Campos
m:3552205.svg|Sorocaba
m:3554102.png|Taubaté
m:3555406.svg|Ubatuba
m:4104808.png|Cascavel
m:4109401.png|Guarapuava
m:4115200.svg|Maringá
m:4118204.png|Paranaguá
m:4119905.png|Ponta Grossa
m:4202008.svg|Balneário Camboriú
m:4204608.svg|Criciúma
m:4208203.svg|Itajaí
m:4209300.svg|Lages
m:4301602.png|Bagé
m:4302105.svg|Bento Gonçalves
m:4304408.png|Canela
m:4304606.png|Canoas
m:4307005.png|Erechim
m:4309100.png|Gramado
m:4313409.svg|Novo Hamburgo
m:4314100.png|Passo Fundo
m:4315602.png|Rio Grande
m:4316808.png|Santa Cruz do Sul
m:4317103.png|Sant'Ana do Livramento
m:4318002.png|São Borja
m:4318705.png|São Leopoldo
m:5003207.png|Corumbá
m:5003702.png|Dourados
m:5008305.png|Três Lagoas
m:5107602.png|Rondonópolis
m:5107909.png|Sinop
m:5108402.png|Várzea Grande
m:5201108.svg|Anápolis
m:5201405.png|Aparecida de Goiânia
m:5204508.png|Caldas Novas
m:5217302.png|Pirenópolis
m:5218805.png|Rio Verde`;

// Código internacional de sinais: desenhos próprios, em 40 x 30 (A e B têm a cauda recortada).
const A = '#0b4ea2', V = '#d0202e', M = '#ffd21f', P = '#111', B = '#fff';
const r = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`, t = c => r(0, 0, 40, 30, c), p = (d, c) => `<path d="${d}" fill="${c}"/>`, l = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}"/>`;
const SINAIS = {
  A: p('M0 0h20v30H0z', B) + p('M20 0h20L30 15l10 15H20z', A), B: p('M0 0h40L30 15l10 15H0z', V),
  C: t(A) + r(0, 6, 40, 18, B) + r(0, 12, 40, 6, V), D: t(M) + r(0, 7, 40, 16, A), E: t(A) + r(0, 15, 40, 15, V),
  F: t(B) + p('M20 0 40 15 20 30 0 15z', V), G: t(M) + [1, 3, 5].map(i => r(i * 6.67, 0, 6.67, 30, A)).join(''), H: t(B) + r(20, 0, 20, 30, V),
  I: t(M) + `<circle cx="20" cy="15" r="8" fill="${P}"/>`, J: t(A) + r(0, 10, 40, 10, B), K: t(M) + r(20, 0, 20, 30, A), L: t(M) + r(20, 0, 20, 15, P) + r(0, 15, 20, 15, P),
  M: t(A) + l('M0 0 40 30M40 0 0 30', B, 6), N: t(B) + [0, 1, 2, 3].flatMap(y => [0, 1, 2, 3].filter(x => (x + y) % 2 === 0).map(x => r(x * 10, y * 7.5, 10, 7.5, A))).join(''),
  O: t(M) + p('M0 0h40v30z', V), P: t(A) + r(13, 10, 14, 10, B), Q: t(M), R: t(V) + l('M20 0v30M0 15h40', M, 7), S: t(B) + r(12, 9, 16, 12, A),
  T: t(B) + r(0, 0, 13.33, 30, V) + r(26.67, 0, 13.33, 30, A), U: t(B) + r(0, 0, 20, 15, V) + r(20, 15, 20, 15, V), V: t(B) + l('M0 0 40 30M40 0 0 30', V, 6),
  W: t(A) + r(7, 6, 26, 18, B) + r(14, 11.5, 12, 7, V), X: t(B) + l('M20 0v30M0 15h40', A, 7),
  Y: t(M) + [0, 1, 2, 3, 4].map(i => p(`M${i * 14 + 7} 0h7L${i * 14 - 16} 30h-7z`, V)).join(''), Z: p('M0 0 20 15 0 30z', P) + p('M0 0h40L20 15z', M) + p('M40 0v30L20 15z', A) + p('M0 30 20 15l20 15z', V),
};

// As bandeiras de outras épocas são variantes (ex.: za--orange-white-blue), cada uma com a sua licença.
const manifesto = Object.fromEntries(JSON.parse(fs.readFileSync(new URL('manifest.json', HATA), 'utf8')).flags.flatMap(f => [[f.code.toLowerCase(), f], ...(f.variants ?? []).map(v => [`${f.code.toLowerCase()}--${v.id}`, v.drawing])]));
fs.mkdirSync(cache, { recursive: true });
async function le(ref) {
  const [tipo, nome] = ref.split(':');
  if (tipo === 'i') return fs.readFileSync(new URL(nome + '.svg', ICONES));
  if (tipo === 'h') {
    const f = manifesto[nome], lic = f?.licence?.kind;
    if (f?.attributionRequired) throw new Error(`${nome}: a licença pede crédito, confira`);
    if (!lic) throw new Error(`${nome}: sem licença no manifesto`);
    return fs.readFileSync(new URL(`svg/${nome}.svg`, HATA));
  }
  const pasta = tipo === 'u' ? 'uf' : 'mun', f = new URL(pasta + '-' + nome, cache);
  if (!fs.existsSync(f)) { const x = await fetch(`${MUN}flags/${pasta}/${nome}`); if (!x.ok) throw new Error(`${nome}: HTTP ${x.status}`); fs.writeFileSync(f, Buffer.from(await x.arrayBuffer())); }
  return fs.readFileSync(f);
}
// Desenho simples segue em SVG. Brasão detalhado vira WebP de 380 px, que pesa bem menos.
async function desenho(ref) {
  const cru = await le(ref);
  if (!ref.endsWith('.png')) {
    // Os do hata já vêm enxutos; os do flag-icons têm 640 de largura, e uma casa decimal basta.
    const texto = cru.toString('utf8'), svg = ref[0] === 'i' ? optimize(texto, { multipass: true, floatPrecision: 1 }).data : texto;
    if (svg.length < 7000) return svg;
  }
  const w = await sharp(cru, { density: 200, limitInputPixels: false }).resize({ width: 380, height: 285, fit: 'inside' }).webp({ quality: 70, effort: 6 }).toBuffer();
  return 'data:image/webp;base64,' + w.toString('base64');
}
async function grupo(txt, saida) {
  const lista = [];
  for (const linha of txt.split('\n')) {
    const [ref, nome, reg] = linha.split('|'), iso = ref.replace(/^[ih]:/, '').replace('m:', 'mun-').replace('u:', 'br-').replace(/\.\w+$/, '');
    const svg = await desenho(ref), m = await sharp(svg.startsWith('data:') ? Buffer.from(svg.split(',')[1], 'base64') : Buffer.from(svg), { limitInputPixels: false }).metadata();
    saida.push({ iso, svg, r: +(m.width / m.height).toFixed(3) }); lista.push([iso, nome, reg].filter(Boolean).join('|'));
  }
  return lista;
}
const saida = [], novas = [], listas = {};
for (const [g, txt] of Object.entries(GRUPOS)) listas[g] = await grupo(txt, saida);
const cidades = await grupo(CIDADES, novas);
for (const k in SINAIS) saida.push({ iso: 'sinal-' + k, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 30">${SINAIS[k]}</svg>` });
if (new Set([...saida, ...novas].map(x => x.iso)).size !== saida.length + novas.length) throw new Error('código repetido');
fs.writeFileSync(new URL('bandeiras3.json', raiz), '[\n' + saida.map(b => JSON.stringify(b)).join(',\n') + '\n]');
fs.writeFileSync(new URL('bandeiras3.js', raiz), '// Gerado por ferramentas/gerar-bandeiras3.mjs. Não edite à mão. Fontes e licenças em FONTES.md.\nconst BAND3 = {\n' + Object.entries(listas).map(([g, l]) => `  ${g}: \`${l.join('\n')}\``).join(',\n') + '\n};\n');
fs.writeFileSync(new URL('bandeiras4.json', raiz), '[\n' + novas.map(b => JSON.stringify(b)).join(',\n') + '\n]');
fs.writeFileSync(new URL('cidades.js', raiz), '// Gerado por ferramentas/gerar-bandeiras3.mjs. Não edite à mão. Fontes e licenças em FONTES.md.\nconst CIDADES = `' + cidades.join('\n') + '`;\n');
console.log(novas.length, 'cidades novas,', Math.round(fs.statSync(new URL('bandeiras4.json', raiz)).size / 1024), 'KB');
console.log(saida.length, 'desenhos,', Math.round(fs.statSync(new URL('bandeiras3.json', raiz)).size / 1024), 'KB,', saida.filter(x => x.svg.startsWith('data:')).length, 'em WebP');
