// Segunda leva de perguntas. Só vale para partidas da edição 2: as da edição 1 continuam sorteando apenas de dados.js,
// para que os links de desafio e as partidas gravadas antes desta leva sigam com as mesmas perguntas.

// ---------- escritas à mão ----------
const ANOS2 = linhas(`
foi criada a Petrobras|1953
Getúlio Vargas morreu no Palácio do Catete|1954
o Brasil ganhou a primeira Copa do Mundo|1958
começou a ditadura militar no Brasil|1964
foi baixado o AI-5|1968
a usina de Itaipu começou a gerar energia|1984
o real virou a moeda do Brasil|1994
o Rio de Janeiro recebeu os Jogos Olímpicos|2016
foi criada a Consolidação das Leis do Trabalho|1943
as mulheres conquistaram o voto no Brasil|1932
começou o Estado Novo de Getúlio Vargas|1937
terminou a Guerra de Canudos|1897
terminou a Guerra do Paraguai|1870
aconteceu a Revolta da Vacina, no Rio|1904
aconteceu a Revolta da Chibata|1910
foi assinada a Lei do Ventre Livre|1871
foi proibido o tráfico de escravizados pela Lei Eusébio de Queirós|1850
Dom Pedro I abdicou do trono|1831
Dom Pedro II foi coroado imperador|1841
a capital do Brasil passou de Salvador para o Rio|1763
Zumbi dos Palmares foi morto|1695
foi inaugurado o Cristo Redentor|1931
foi ao ar a primeira transmissão da TV Tupi|1950
o Brasil passou a ter TV digital|2007
foi inaugurada a primeira ferrovia do Brasil|1854
a Bélgica se tornou independente|1830
Napoleão foi coroado imperador|1804
Luís XVI foi guilhotinado|1793
começou a Guerra Civil dos Estados Unidos|1861
Abraham Lincoln foi assassinado|1865
John Kennedy foi assassinado|1963
Martin Luther King fez o discurso “Eu tenho um sonho”|1963
foi fundada a ONU|1945
foi criada a OTAN|1949
foi proclamada a República Popular da China|1949
começou a Guerra da Coreia|1950
aconteceu a Revolução Cubana|1959
aconteceu a crise dos mísseis de Cuba|1962
Saigon caiu e a Guerra do Vietnã acabou|1975
aconteceu a Revolução dos Cravos, em Portugal|1974
aconteceu a Revolução Iraniana|1979
começou a Guerra Civil Espanhola|1936
aconteceu o Dia D, na Normandia|1944
os japoneses atacaram Pearl Harbor|1941
Hong Kong voltou para a China|1997
aconteceram os atentados de 11 de setembro|2001
aconteceu o grande tsunami do Oceano Índico|2004
um terremoto devastou o Haiti|2010
o Reino Unido votou pelo Brexit|2016
a OMS declarou a pandemia de covid-19|2020
Nelson Mandela saiu da prisão|1990
Angola se tornou independente|1975
a Itália foi unificada como reino|1861
a Alemanha foi unificada como império|1871
a Alemanha foi reunificada|1990
foi inaugurada a Torre Eiffel|1889
Charles Darwin publicou “A Origem das Espécies”|1859
Alexander Graham Bell patenteou o telefone|1876
os irmãos Lumière fizeram a primeira sessão paga de cinema|1895
Einstein publicou a relatividade restrita|1905
foi descrita a estrutura em dupla hélice do DNA|1953
foi feito o primeiro transplante de coração|1967
nasceu o primeiro bebê de proveta|1978
a varíola foi declarada erradicada|1980
a expedição de Fernão de Magalhães partiu|1519
Joana d'Arc foi queimada na fogueira|1431
a peste negra chegou à Europa|1347
Guilherme, o Conquistador, venceu a Batalha de Hastings|1066
Carlos Magno foi coroado imperador|800
Roma foi saqueada pelos visigodos|410
o Império Inca perdeu Atahualpa, morto pelos espanhóis|1533
os espanhóis tomaram Tenochtitlán|1521
o Mayflower chegou à América do Norte|1620
um grande incêndio destruiu boa parte de Londres|1666
o padre Hidalgo deu o Grito de Dolores, no México|1810
o Haiti se tornou independente|1804
o Peru declarou independência|1821`);
const HISTORIA = linhas(`
Quem foi o primeiro presidente do Brasil?|Deodoro da Fonseca|Floriano Peixoto|Prudente de Morais|Rui Barbosa
Quem foi o primeiro presidente civil do Brasil?|Prudente de Morais|Campos Sales|Deodoro da Fonseca|Rodrigues Alves
Quem assinou a Lei Áurea?|Princesa Isabel|Dom Pedro II|José do Patrocínio|Joaquim Nabuco
Quem liderou o arraial de Canudos?|Antônio Conselheiro|Padre Cícero|Lampião|Zumbi
Quem liderou a Revolta da Chibata?|João Cândido|Luís Carlos Prestes|Antônio Conselheiro|Plácido de Castro
Quem foi o líder mais famoso do Quilombo dos Palmares?|Zumbi|João Cândido|Chico Rei|Luiz Gama
Quem foi o presidente que construiu Brasília?|Juscelino Kubitschek|Getúlio Vargas|Jânio Quadros|João Goulart
Qual presidente renunciou em 1961, com menos de sete meses de governo?|Jânio Quadros|João Goulart|Café Filho|Juscelino Kubitschek
Quem foi a primeira mulher a presidir o Brasil?|Dilma Rousseff|Marina Silva|Princesa Isabel|Marta Suplicy
Quem foi o primeiro presidente dos Estados Unidos?|George Washington|Thomas Jefferson|Abraham Lincoln|John Adams
Quem cruzou os Andes para libertar o Chile e depois foi ao Peru?|San Martín|Simón Bolívar|Artigas|Sucre
Que libertador deu nome à Bolívia?|Simón Bolívar|San Martín|Sucre|O'Higgins
Quem completou a primeira volta ao mundo depois da morte de Magalhães?|Juan Sebastián Elcano|Vasco da Gama|Francis Drake|Américo Vespúcio
Quem foi o navegador que chegou à Índia contornando a África?|Vasco da Gama|Bartolomeu Dias|Pedro Álvares Cabral|Fernão de Magalhães
Quem dobrou primeiro o cabo da Boa Esperança?|Bartolomeu Dias|Vasco da Gama|Diogo Cão|Gil Eanes
De quem vem o nome da América?|Américo Vespúcio|Cristóvão Colombo|Hernán Cortés|João Caboto
Quem conquistou o Império Asteca?|Hernán Cortés|Francisco Pizarro|Diego de Almagro|Pedro de Valdivia
Quem conquistou o Império Inca?|Francisco Pizarro|Hernán Cortés|Pedro de Valdivia|Cristóvão Colombo
Qual era a capital do Império Inca?|Cusco|Lima|Machu Picchu|Quito
Qual era a capital do Império Asteca?|Tenochtitlán|Teotihuacán|Chichén Itzá|Tikal
Em que ilha Napoleão morreu exilado?|Santa Helena|Elba|Córsega|Malta
Em que ilha Napoleão nasceu?|Córsega|Elba|Sardenha|Sicília
Quem era a rainha da França na Revolução Francesa?|Maria Antonieta|Catarina de Médici|Josefina|Ana da Áustria
Que faraó teve a tumba achada quase intacta em 1922?|Tutancâmon|Ramsés II|Quéops|Aquenáton
Quem achou a tumba de Tutancâmon?|Howard Carter|Champollion|Heinrich Schliemann|Auguste Mariette
Quem decifrou os hieróglifos egípcios?|Champollion|Howard Carter|Thomas Young|Napoleão
Que povo criou a escrita cuneiforme?|Sumérios|Egípcios|Fenícios|Hititas
Que civilização construiu Machu Picchu?|Inca|Maia|Asteca|Olmeca
Que imperador romano legalizou o cristianismo?|Constantino|Nero|Augusto|Trajano
Quem foi o primeiro imperador romano?|Augusto|Júlio César|Nero|Tibério
Quem cruzou os Alpes com elefantes?|Aníbal|Alexandre, o Grande|Júlio César|Espártaco
Quem foi o mestre de Alexandre, o Grande?|Aristóteles|Platão|Sócrates|Pitágoras
Que cidade grega era famosa por seu exército?|Esparta|Atenas|Corinto|Tebas
Quem fundou o Império Mongol?|Gengis Khan|Kublai Khan|Átila|Tamerlão
Qual rei inglês teve seis esposas?|Henrique VIII|Ricardo III|Eduardo VI|Carlos I
Que rainha deu nome a uma era do século XIX?|Vitória|Elizabeth I|Ana|Maria I
Quem era o líder da União Soviética na Segunda Guerra?|Josef Stalin|Vladimir Lenin|Nikita Khrushchov|Leon Trótski
Quem era o primeiro-ministro britânico durante a Batalha da Inglaterra?|Winston Churchill|Neville Chamberlain|Clement Attlee|Anthony Eden
Quem liderou a independência da Índia com a não violência?|Mahatma Gandhi|Jawaharlal Nehru|Indira Gandhi|Subhas Chandra Bose
Que líder soviético lançou a perestroika?|Mikhail Gorbachev|Leonid Brejnev|Boris Yeltsin|Nikita Khrushchov
Que cidade sofreu o segundo ataque atômico, em 1945?|Nagasaki|Hiroshima|Tóquio|Kobe
Que avião lançou a bomba sobre Hiroshima?|Enola Gay|Spirit of St. Louis|Memphis Belle|Bockscar
Que muralha ficava no norte da Inglaterra romana?|Muralha de Adriano|Muralha Aureliana|Linha Maginot|Muralha Serviana
Em que cidade foi assassinado o arquiduque Francisco Ferdinando?|Sarajevo|Viena|Belgrado|Budapeste
Que tratado encerrou a Primeira Guerra com a Alemanha?|Versalhes|Tordesilhas|Vestfália|Utrecht
Que tratado dividiu as terras novas entre Portugal e Espanha?|Tordesilhas|Madri|Versalhes|Utrecht
Que produto movia a economia do Brasil no século XVII?|Açúcar|Café|Ouro|Borracha
Que produto enriqueceu Manaus no fim do século XIX?|Borracha|Café|Cacau|Algodão
Que movimento teve Tiradentes como mártir?|Inconfidência Mineira|Conjuração Baiana|Revolução Farroupilha|Balaiada
Em que estado aconteceu a Balaiada?|Maranhão|Pará|Bahia|Pernambuco
Em que província aconteceu a Cabanagem?|Grão-Pará|Maranhão|Bahia|Rio Grande do Sul
Quem foi a heroína da Guerra dos Farrapos e da Itália?|Anita Garibaldi|Maria Quitéria|Joana Angélica|Bárbara Heliodora
Que mulher lutou vestida de homem na independência do Brasil?|Maria Quitéria|Anita Garibaldi|Joana Angélica|Chica da Silva`);
const PRESIDENTES = linhas(`
1892|Floriano Peixoto
1895|Prudente de Morais
1900|Campos Sales
1904|Rodrigues Alves
1907|Afonso Pena
1912|Hermes da Fonseca
1916|Venceslau Brás
1920|Epitácio Pessoa
1924|Artur Bernardes
1928|Washington Luís
1935|Getúlio Vargas
1948|Eurico Gaspar Dutra
1958|Juscelino Kubitschek
1963|João Goulart
1965|Castelo Branco
1968|Costa e Silva
1972|Emílio Médici
1976|Ernesto Geisel
1982|João Figueiredo
1987|José Sarney
1991|Fernando Collor
1993|Itamar Franco
1998|Fernando Henrique Cardoso
2006|Luiz Inácio Lula da Silva
2013|Dilma Rousseff`);

const HTTP = linhas(`
200|OK
201|Criado
204|Sem conteúdo
301|Movido permanentemente
304|Não modificado
400|Requisição inválida
401|Não autenticado
403|Acesso proibido
404|Não encontrado
405|Método não permitido
408|Tempo da requisição esgotado
418|Sou um bule de chá
429|Requisições demais
500|Erro interno do servidor
502|Gateway inválido
503|Serviço indisponível
504|Tempo do gateway esgotado`);
const PORTAS = linhas(`
FTP|21
Telnet|23
SMTP|25
HTTP|80
POP3|110
NTP|123
IMAP|143
SNMP|161
LDAP|389
HTTPS|443
MySQL|3306
RDP|3389
PostgreSQL|5432
Redis|6379
MongoDB|27017`);
const SIGLAS = linhas(`
CPU|Central Processing Unit
GPU|Graphics Processing Unit
RAM|Random Access Memory
ROM|Read-Only Memory
SSD|Solid State Drive
USB|Universal Serial Bus
HTML|HyperText Markup Language
CSS|Cascading Style Sheets
SQL|Structured Query Language
URL|Uniform Resource Locator
DNS|Domain Name System
VPN|Virtual Private Network
LAN|Local Area Network
API|Application Programming Interface
IDE|Integrated Development Environment
PDF|Portable Document Format
JPEG|Joint Photographic Experts Group
MPEG|Moving Picture Experts Group
GIF|Graphics Interchange Format
HDMI|High-Definition Multimedia Interface
BIOS|Basic Input/Output System
DHCP|Dynamic Host Configuration Protocol
TCP|Transmission Control Protocol
UDP|User Datagram Protocol
FTP|File Transfer Protocol
SSH|Secure Shell
IoT|Internet of Things
LED|Light-Emitting Diode
OLED|Organic Light-Emitting Diode
GPS|Global Positioning System
SIM|Subscriber Identity Module
RFID|Radio-Frequency Identification
NFC|Near Field Communication
OFDM|Orthogonal Frequency-Division Multiplexing
QAM|Quadrature Amplitude Modulation
FPGA|Field-Programmable Gate Array
JSON|JavaScript Object Notation
LTE|Long Term Evolution
RISC|Reduced Instruction Set Computer`);
const TECNO_ANOS = linhas(`
foi fundada a Microsoft|1975
foi fundada a Apple|1976
saiu o primeiro IBM PC|1981
saiu o primeiro Macintosh|1984
foi enviado o primeiro SMS|1992
foi fundada a Amazon|1994
saiu o Windows 95|1995
foi fundada a Netflix|1997
foi fundado o Google|1998
saiu o primeiro iPod|2001
entrou no ar a Wikipédia|2001
nasceu o Facebook|2004
nasceu o YouTube|2005
nasceu o Twitter|2006
saiu o primeiro iPhone|2007
foi criado o GitHub|2008
entrou em operação a rede do Bitcoin|2009
nasceu o WhatsApp|2009
saiu o primeiro iPad|2010
nasceu o Instagram|2010
foi lançado o ChatGPT|2022
foi feita a primeira chamada de celular|1973
entrou no ar a ARPANET|1969
foi apresentado o ENIAC|1946
Linus Torvalds anunciou o Linux|1991`);
const TECNO2 = linhas(`
Quem fundou a Microsoft com Paul Allen?|Bill Gates|Steve Jobs|Steve Ballmer|Larry Ellison
Quem fundou a Apple com Steve Jobs?|Steve Wozniak|Bill Gates|Tim Cook|Jony Ive
Quem fundou a Amazon?|Jeff Bezos|Elon Musk|Larry Page|Jack Ma
Quem fundou o Google com Larry Page?|Sergey Brin|Eric Schmidt|Sundar Pichai|Mark Zuckerberg
De que país é a Samsung?|Coreia do Sul|Japão|China|Taiwan
De que país é a Nokia?|Finlândia|Suécia|Japão|Noruega
De que país é a Ericsson?|Suécia|Finlândia|Dinamarca|Alemanha
De que país é a Huawei?|China|Coreia do Sul|Japão|Taiwan
De que país é a TSMC, fabricante de chips?|Taiwan|China|Coreia do Sul|Japão
De que país é a ASML, das máquinas de litografia?|Holanda|Alemanha|Japão|Estados Unidos
Qual é o sistema operacional do iPhone?|iOS|Android|Tizen|Symbian
Qual é o mascote do Linux?|Pinguim|Gnu|Camaleão|Raposa
Que empresa comprou o GitHub em 2018?|Microsoft|Google|Amazon|Oracle
Que empresa comprou o WhatsApp em 2014?|Facebook|Google|Microsoft|Apple
Quem idealizou, em 1936, a máquina teórica que é a base da computação?|Alan Turing|John von Neumann|Claude Shannon|Alonzo Church
Que letra costuma ter o disco principal do Windows?|C|A|D|E
Qual destes é um navegador?|Firefox|Photoshop|Excel|Winamp
Qual destes codecs é de áudio?|AAC|HEVC|AV1|VP9
Qual destes codecs é de vídeo?|AV1|FLAC|Opus|MP3
Que codec veio depois do HEVC, em 2020?|VVC|AVC|VP8|MPEG-2
Que padrão usa a sigla H.265?|HEVC|AVC|VVC|AV1
Qual é a taxa de quadros clássica do cinema?|24 por segundo|30 por segundo|60 por segundo|12 por segundo
Quantas linhas tem um vídeo Full HD?|1080|720|1440|2160
Quantas linhas tem um vídeo 4K UHD?|2160|1080|1440|4320
Que transformada é usada no JPEG?|Cosseno discreta|Laplace|Hilbert|Hadamard
O que faz um modulador?|Põe informação numa portadora|Mede a corrente|Resfria o circuito|Guarda dados
Que lei relaciona tensão, corrente e resistência?|Ohm|Faraday|Gauss|Ampère
Qual é a unidade de capacitância?|Farad|Henry|Ohm|Tesla
Qual é a unidade de indutância?|Henry|Farad|Weber|Siemens
Qual é a unidade de potência elétrica?|Watt|Volt|Joule|Ampère
Em que unidade se mede a atenuação de um sinal?|Decibel|Lux|Newton|Pascal
Qual é a impedância mais comum dos cabos de TV?|75 ohms|50 ohms|100 ohms|300 ohms
Que teorema define a taxa mínima de amostragem?|Nyquist|Bayes|Fourier|Gauss
O que é o Wi-Fi 6?|802.11ax|802.11ac|802.11n|802.11g
Que tecnologia trouxe a internet para o celular com o nome 4G?|LTE|EDGE|GPRS|Bluetooth
Que órgão regula as telecomunicações no Brasil?|Anatel|Anac|Aneel|Ancine
Quem provou a existência das ondas de rádio?|Heinrich Hertz|Guglielmo Marconi|Nikola Tesla|James Maxwell
Que padre brasileiro foi pioneiro da transmissão de voz sem fio?|Landell de Moura|Bartolomeu de Gusmão|Padre Anchieta|Padre Cícero
Que cor usa o cabo de fibra monomodo, por convenção?|Amarelo|Vermelho|Preto|Branco
Quantos bits tem um byte?|8|4|16|10
Quantos valores cabem em um byte?|256|255|128|512
Que linguagem roda dentro do navegador?|JavaScript|C++|Fortran|COBOL
Que estrutura segue a regra “o último a entrar é o primeiro a sair”?|Pilha|Fila|Lista|Árvore
Que estrutura segue a regra “o primeiro a entrar é o primeiro a sair”?|Fila|Pilha|Grafo|Árvore
Que algoritmo de ordenação divide a lista ao redor de um pivô?|Quicksort|Bubble sort|Merge sort|Heapsort
Que porta lógica só dá 1 quando as duas entradas são 1?|AND|OR|XOR|NOR
Que porta lógica dá 1 quando as entradas são diferentes?|XOR|AND|NAND|OR
Qual era o doce do Android 9?|Pie|Oreo|Nougat|Marshmallow
Qual era o doce do Android 7?|Nougat|Oreo|Marshmallow|Lollipop
Qual era o doce do Android 6?|Marshmallow|Nougat|Lollipop|KitKat
Qual era o doce do Android 5?|Lollipop|KitKat|Jelly Bean|Marshmallow
Que supercomputador venceu Kasparov no xadrez, em 1997?|Deep Blue|Watson|AlphaGo|Stockfish
Que programa venceu o campeão Lee Sedol no Go, em 2016?|AlphaGo|Deep Blue|Watson|AlphaZero`);

const CEDULAS = linhas(`
10 cruzados|Rui Barbosa
50 cruzados|Oswaldo Cruz
100 cruzados|Juscelino Kubitschek
500 cruzados|Villa-Lobos
1.000 cruzados|Machado de Assis
5.000 cruzados|Candido Portinari
10.000 cruzados|Carlos Chagas
50 cruzados novos|Carlos Drummond de Andrade
100 cruzados novos|Cecília Meireles
500 cruzados novos|Augusto Ruschi
1.000 cruzeiros de 1990|Marechal Rondon
10.000 cruzeiros de 1991|Vital Brazil
50.000 cruzeiros de 1991|Câmara Cascudo
500.000 cruzeiros de 1993|Mário de Andrade
1.000 cruzeiros reais|Anísio Teixeira`);
const BRASIL2 = linhas(`
Quantos cruzeiros reais valia 1 real, em 1994?|2.750|1.000|500|3.500
Quantos cruzeiros valia 1 cruzado, em 1986?|1.000|100|10|2.750
Quem era o presidente quando o real foi lançado?|Itamar Franco|Fernando Henrique Cardoso|Fernando Collor|José Sarney
Quem era o presidente quando o cruzado foi lançado?|José Sarney|João Figueiredo|Fernando Collor|Itamar Franco
Que sistema de pagamento o Banco Central lançou em 2020?|Pix|TED|DOC|Boleto
Em que ano foi criado o Banco Central do Brasil, por lei?|1964|1945|1988|1930
Em que ano foi fundado o Banco do Brasil?|1808|1822|1889|1861
Em que ano começou a segunda família de cédulas do real?|2010|2005|1998|2014
Que tipo de figura fica na frente de todas as notas de real?|Efígie da República|Tiradentes|Dom Pedro I|Santos Dumont
De que cor é a nota de 5 reais?|Roxa|Verde|Marrom|Laranja
De que cor é a nota de 10 reais?|Vermelha|Azul|Verde|Roxa
De que cor é a nota de 20 reais?|Amarela|Vermelha|Marrom|Cinza
De que cor é a nota de 50 reais?|Marrom|Azul|Roxa|Verde
Que cor tinha a nota de 1 real?|Verde|Azul|Amarela|Marrom
De que cor é a nota de 100 reais?|Azul|Cinza|Marrom|Verde
Quantas cores de metal tem a moeda de 1 real?|Duas|Uma|Três|Quatro
Que figura aparece na moeda de 1 real?|Efígie da República|Tiradentes|Dom Pedro I|Duque de Caxias
Que evento teve uma série de moedas de 1 real entre 2014 e 2016?|Jogos Olímpicos do Rio|Copa do Mundo|Centenário da República|500 anos do Brasil
Quantos réis valia um conto de réis?|1 milhão|1 mil|100 mil|10 mil
Quantos réis valia um vintém?|20|10|100|5
Quantos réis valia um tostão?|100|20|1.000|10
Como se chamava o imposto de 20% sobre o ouro na colônia?|Quinto|Dízimo|Derrama|Foro
Como se chamava a cobrança forçada do ouro atrasado em Minas?|Derrama|Quinto|Sesmaria|Capitação
Em que bairro do Rio fica a fábrica da Casa da Moeda?|Santa Cruz|Copacabana|Tijuca|Madureira
Que animal aparecia na nota de 100.000 cruzeiros, de 1992?|Beija-flor|Onça|Arara|Tucano
Que figura regional aparecia na nota de 5.000 cruzeiros reais?|Gaúcho|Baiana|Jangadeiro|Seringueiro
Que figura regional aparecia na nota de 50.000 cruzeiros reais?|Baiana|Gaúcho|Rendeira|Seringueiro
O que o Plano Collor bloqueou, em 1990?|Contas e poupanças|O preço do ouro|Os salários mínimos|As exportações
Como se chamavam os “fiscais” voluntários de preços do Plano Cruzado?|Fiscais do Sarney|Caras-pintadas|Marajás|Descamisados
Qual é o código internacional do real?|BRL|BRR|REA|BRZ
Que símbolo vem antes do valor em reais?|R$|Rs|BR$|$R`);

const DIVISAS = linhas(`
AC|AM RO
AL|BA PE SE
AM|AC MT PA RO RR
AP|PA
BA|AL ES GO MG PE PI SE TO
CE|PB PE PI RN
DF|GO MG
ES|BA MG RJ
GO|BA DF MG MS MT TO
MA|PA PI TO
MG|BA DF ES GO MS RJ SP
MS|GO MG MT PR SP
MT|AM GO MS PA RO TO
PA|AM AP MA MT RR TO
PB|CE PE RN
PE|AL BA CE PB PI
PI|BA CE MA PE TO
PR|MS SC SP
RJ|ES MG SP
RN|CE PB
RO|AC AM MT
RR|AM PA
RS|SC
SC|PR RS
SE|AL BA
SP|MG MS PR RJ
TO|BA GO MA MT PA PI`);
const LUGARES = linhas(`
o Pão de Açúcar|Rio de Janeiro
o Pelourinho|Bahia
o Elevador Lacerda|Bahia
as ruínas de São Miguel das Missões|Rio Grande do Sul
os cânions do Itaimbezinho|Rio Grande do Sul
as praias de Porto de Galinhas|Pernambuco
o Alto da Sé de Olinda|Pernambuco
a praia da Pipa|Rio Grande do Norte
a Ponta do Seixas, extremo leste das Américas|Paraíba
o Pico da Neblina|Amazonas
o Monte Roraima, no lado brasileiro|Roraima
a Ilha de Marajó|Pará
Alter do Chão|Pará
a Serra da Capivara|Piauí
a Chapada dos Veadeiros|Goiás
a Chapada dos Guimarães|Mato Grosso
o Instituto Inhotim|Minas Gerais
as obras do Aleijadinho em Congonhas|Minas Gerais
a Pampulha de Niemeyer|Minas Gerais
a Praia do Rosa|Santa Catarina
o Jardim Botânico de estufa de vidro|Paraná
o parque de Vila Velha, dos arenitos|Paraná
a Pedra Azul|Espírito Santo
os cânions do Xingó, no lado de Canindé|Sergipe
as piscinas naturais de Maragogi|Alagoas
Canoa Quebrada|Ceará
o Memorial Chico Mendes, em Xapuri|Acre
a Estrada de Ferro Madeira-Mamoré|Rondônia
a Fortaleza de São José, na foz do Amazonas|Amapá
Campos do Jordão|São Paulo
Paraty|Rio de Janeiro`);

const MUSICAS = linhas(`
Aquarela do Brasil|Ary Barroso
Asa Branca|Luiz Gonzaga e Humberto Teixeira
Trem das Onze|Adoniran Barbosa
Garota de Ipanema|Tom Jobim e Vinicius de Moraes
Águas de Março|Tom Jobim
Alegria, Alegria|Caetano Veloso
Domingo no Parque|Gilberto Gil
País Tropical|Jorge Ben Jor
O Bêbado e a Equilibrista|João Bosco e Aldir Blanc
Romaria|Renato Teixeira
Como Nossos Pais|Belchior
Metamorfose Ambulante|Raul Seixas
Faroeste Caboclo|Renato Russo
As Rosas Não Falam|Cartola
Planeta Água|Guilherme Arantes
Sampa|Caetano Veloso
Travessia|Milton Nascimento e Fernando Brant
Chão de Giz|Zé Ramalho
Anunciação|Alceu Valença
Flor de Lis|Djavan
Conversa de Botequim|Noel Rosa e Vadico
O Que É, O Que É?|Gonzaguinha
Cálice|Chico Buarque e Gilberto Gil
Apesar de Você|Chico Buarque
Lanterna dos Afogados|Herbert Vianna
Malandragem|Cazuza e Frejat
Pra Não Dizer que Não Falei das Flores|Geraldo Vandré
Detalhes|Roberto Carlos e Erasmo Carlos
Oceano|Djavan
Drão|Gilberto Gil
Evidências|José Augusto e Paulo Sérgio Valle
Tico-Tico no Fubá|Zequinha de Abreu
Brasileirinho|Waldir Azevedo
Odeon|Ernesto Nazareth
Ó Abre Alas|Chiquinha Gonzaga
Epitáfio|Sérgio Britto
Anna Júlia|Marcelo Camelo`);
const VOCALISTAS = linhas(`
Queen|Freddie Mercury
Legião Urbana|Renato Russo
Barão Vermelho, até 1985|Cazuza
U2|Bono
Nirvana|Kurt Cobain
The Doors|Jim Morrison
Led Zeppelin|Robert Plant
The Rolling Stones|Mick Jagger
Pearl Jam|Eddie Vedder
Red Hot Chili Peppers|Anthony Kiedis
Guns N' Roses|Axl Rose
Coldplay|Chris Martin
Foo Fighters|Dave Grohl
AC/DC, até 1980|Bon Scott
Iron Maiden|Bruce Dickinson
Metallica|James Hetfield
Black Sabbath, na formação original|Ozzy Osbourne
Aerosmith|Steven Tyler
Bon Jovi|Jon Bon Jovi
Oasis|Liam Gallagher
Radiohead|Thom Yorke
R.E.M.|Michael Stipe
The Cure|Robert Smith
The Police|Sting
Os Paralamas do Sucesso|Herbert Vianna
Capital Inicial|Dinho Ouro Preto
Charlie Brown Jr.|Chorão
Skank|Samuel Rosa
O Rappa|Falcão
Raimundos, até 2001|Rodolfo
Engenheiros do Hawaii|Humberto Gessinger
Pato Fu|Fernanda Takai
Kid Abelha|Paula Toller
Cidade Negra|Toni Garrido
Linkin Park, até 2017|Chester Bennington
System of a Down|Serj Tankian`);

const LIVROS_BR = linhas(`
Quincas Borba|Machado de Assis
Sagarana|Guimarães Rosa
São Bernardo|Graciliano Ramos
Dona Flor e Seus Dois Maridos|Jorge Amado
Tieta do Agreste|Jorge Amado
Laços de Família|Clarice Lispector
A Paixão Segundo G.H.|Clarice Lispector
Incidente em Antares|Erico Verissimo
Senhora|José de Alencar
Menino de Engenho|José Lins do Rego
O Ateneu|Raul Pompeia
Memórias de um Sargento de Milícias|Manuel Antônio de Almeida
A Escrava Isaura|Bernardo Guimarães
Espumas Flutuantes|Castro Alves
Sentimento do Mundo|Carlos Drummond de Andrade
A Rosa do Povo|Carlos Drummond de Andrade
Libertinagem|Manuel Bandeira
Romanceiro da Inconfidência|Cecília Meireles
Pauliceia Desvairada|Mário de Andrade
Serafim Ponte Grande|Oswald de Andrade
O Meu Pé de Laranja Lima|José Mauro de Vasconcelos
Feliz Ano Velho|Marcelo Rubens Paiva
Estação Carandiru|Drauzio Varella
As Meninas|Lygia Fagundes Telles
A Bolsa Amarela|Lygia Bojunga
Ponciá Vicêncio|Conceição Evaristo
Budapeste|Chico Buarque
Dois Irmãos|Milton Hatoum
Cidade de Deus|Paulo Lins
O Beijo no Asfalto|Nelson Rodrigues
Marcelo, Marmelo, Martelo|Ruth Rocha
Casa-Grande & Senzala|Gilberto Freyre
Raízes do Brasil|Sérgio Buarque de Holanda
Viva o Povo Brasileiro|João Ubaldo Ribeiro
Zero|Ignácio de Loyola Brandão`);
const PERSONAGENS_LIVRO = linhas(`
Capitu|Dom Casmurro
Riobaldo|Grande Sertão: Veredas
Diadorim|Grande Sertão: Veredas
a cadela Baleia|Vidas Secas
Macabéa|A Hora da Estrela
João Romão|O Cortiço
Pedro Bala|Capitães da Areia
Peri|O Guarani
Chicó|Auto da Compadecida
Ana Terra|O Tempo e o Vento
Raskólnikov|Crime e Castigo
Gregor Samsa|A Metamorfose
Winston Smith|1984
o porco Napoleão|A Revolução dos Bichos
o capitão Ahab|Moby Dick
Jean Valjean|Os Miseráveis
Elizabeth Bennet|Orgulho e Preconceito
Holden Caulfield|O Apanhador no Campo de Centeio
Atticus Finch|O Sol É para Todos
Aureliano Buendía|Cem Anos de Solidão
Sancho Pança|Dom Quixote
Edmond Dantès|O Conde de Monte Cristo
Quasímodo|O Corcunda de Notre-Dame
o capitão Nemo|Vinte Mil Léguas Submarinas
Phileas Fogg|A Volta ao Mundo em 80 Dias
Heathcliff|O Morro dos Ventos Uivantes
Bilbo Bolseiro|O Hobbit
Paul Atreides|Duna
Long John Silver|A Ilha do Tesouro
Offred|O Conto da Aia
Blimunda|Memorial do Convento
D'Artagnan|Os Três Mosqueteiros
Jonathan Harker|Drácula
Katniss Everdeen|Jogos Vorazes
Hannibal Lecter|O Silêncio dos Inocentes
Tyrion Lannister|A Guerra dos Tronos
Robert Langdon|O Código Da Vinci
Humbert Humbert|Lolita
a rainha de Copas|Alice no País das Maravilhas
o Coelho Branco|Alice no País das Maravilhas`);

const QUADROS2 = linhas(`
Ninfeias|Claude Monet
Os Girassóis|Vincent van Gogh
O Quarto em Arles|Vincent van Gogh
O Velho Guitarrista|Pablo Picasso
Olympia|Édouard Manet
O Almoço na Relva, de 1863|Édouard Manet
Um Bar no Folies-Bergère|Édouard Manet
A Aula de Dança|Edgar Degas
Os Jogadores de Cartas|Paul Cézanne
A Dança|Henri Matisse
A Origem do Mundo|Gustave Courbet
O Filho do Homem|René Magritte
Saturno Devorando um Filho|Francisco de Goya
A Maja Nua|Francisco de Goya
A Leiteira|Johannes Vermeer
A Lição de Anatomia do Dr. Tulp|Rembrandt
A Primavera|Sandro Botticelli
Judite e Holofernes, de 1599|Caravaggio
A Vocação de São Mateus|Caravaggio
O Combate entre o Carnaval e a Quaresma|Pieter Bruegel, o Velho
A Torre de Babel|Pieter Bruegel, o Velho
Retrato de Adele Bloch-Bauer I|Gustav Klimt
Número 5, de 1948|Jackson Pollock
Composição VIII|Wassily Kandinsky
Composição em Vermelho, Azul e Amarelo|Piet Mondrian
Quadrado Negro|Kazimir Malevich
A Fonte, o mictório de 1917|Marcel Duchamp
O Juízo Final, da Capela Sistina|Michelangelo
A Dama com Arminho|Leonardo da Vinci
O Homem Vitruviano|Leonardo da Vinci
Chuva, Vapor e Velocidade|William Turner
Napoleão Cruzando os Alpes|Jacques-Louis David
A Coroação de Napoleão|Jacques-Louis David
Whaam!|Roy Lichtenstein
Menina com Balão|Banksy`);
const MOVIMENTOS = linhas(`
Claude Monet|Impressionismo
Edgar Degas|Impressionismo
Pablo Picasso|Cubismo
Georges Braque|Cubismo
Salvador Dalí|Surrealismo
René Magritte|Surrealismo
Edvard Munch|Expressionismo
Ernst Ludwig Kirchner|Expressionismo
Andy Warhol|Pop art
Roy Lichtenstein|Pop art
Jackson Pollock|Expressionismo abstrato
Mark Rothko|Expressionismo abstrato
Georges Seurat|Pontilhismo
Caravaggio|Barroco
Peter Paul Rubens|Barroco
Leonardo da Vinci|Renascimento
Sandro Botticelli|Renascimento
Gustave Courbet|Realismo
Eugène Delacroix|Romantismo
Caspar David Friedrich|Romantismo
Jacques-Louis David|Neoclassicismo
Henri Matisse|Fauvismo
Kazimir Malevich|Suprematismo
Umberto Boccioni|Futurismo
Tarsila do Amaral|Modernismo brasileiro
Anita Malfatti|Modernismo brasileiro`);
const MUSEUS = linhas(`
a Mona Lisa|Louvre, em Paris
a Vitória de Samotrácia|Louvre, em Paris
Guernica|Reina Sofía, em Madri
As Meninas|Prado, em Madri
O Jardim das Delícias|Prado, em Madri
A Noite Estrelada|MoMA, em Nova York
O Nascimento de Vênus|Uffizi, em Florença
A Ronda Noturna|Rijksmuseum, em Amsterdã
Moça com Brinco de Pérola|Mauritshuis, em Haia
o Abaporu|MALBA, em Buenos Aires
American Gothic|Art Institute, em Chicago
Nighthawks|Art Institute, em Chicago
A Escola de Atenas|Museus Vaticanos
O Beijo (Klimt)|Belvedere, em Viena
Independência ou Morte|Museu do Ipiranga, em São Paulo
A Primeira Missa no Brasil|Museu Nacional de Belas Artes, no Rio
a Pedra de Roseta|Museu Britânico, em Londres
o busto de Nefertiti|Neues Museum, em Berlim`);
const ESCULTURAS = linhas(`
O Pensador|Auguste Rodin
Davi, de mármore, em Florença|Michelangelo
a Pietà do Vaticano|Michelangelo
os Profetas de Congonhas|Aleijadinho
o Monumento às Bandeiras|Victor Brecheret
O Êxtase de Santa Teresa|Gian Lorenzo Bernini
a Maman, a aranha gigante|Louise Bourgeois
O Homem que Caminha|Alberto Giacometti
O Beijo, de mármore|Auguste Rodin
a Pequena Bailarina de Catorze Anos|Edgar Degas
o Cristo Redentor|Paul Landowski
o Cloud Gate, o “feijão” de Chicago|Anish Kapoor`);

const ASTRO2 = linhas(`
Quantos dias Mercúrio leva para dar a volta no Sol?|88|225|365|687
Quantos dias Vênus leva para dar a volta no Sol?|225|88|365|687
Quantos dias Marte leva para dar a volta no Sol?|687|365|225|88
Que planeta leva cerca de 12 anos para dar a volta no Sol?|Júpiter|Saturno|Urano|Netuno
Que planeta leva cerca de 29 anos para dar a volta no Sol?|Saturno|Júpiter|Urano|Netuno
Que planeta leva cerca de 84 anos para dar a volta no Sol?|Urano|Netuno|Saturno|Júpiter
Que planeta leva cerca de 165 anos para dar a volta no Sol?|Netuno|Urano|Saturno|Júpiter
Que planetas não têm luas?|Mercúrio e Vênus|Vênus e Marte|Mercúrio e Marte|Marte e Netuno
Qual é o menor planeta do Sistema Solar?|Mercúrio|Marte|Vênus|Netuno
Que planeta tem ventos de mais de 2 mil km/h?|Netuno|Terra|Marte|Mercúrio
Que missão levou os primeiros humanos à superfície da Lua?|Apollo 11|Apollo 8|Apollo 13|Gemini 4
Que missão teve o aviso “Houston, tivemos um problema”?|Apollo 13|Apollo 11|Apollo 17|Challenger
Qual foi a última missão tripulada do programa Apollo a pousar na Lua?|Apollo 17|Apollo 15|Apollo 20|Apollo 13
Qual foi a primeira cadela a orbitar a Terra?|Laika|Belka|Strelka|Félicette
Quem foi o primeiro humano no espaço?|Yuri Gagarin|Alan Shepard|John Glenn|Neil Armstrong
Quem fez a primeira caminhada no espaço?|Alexei Leonov|Ed White|Yuri Gagarin|Buzz Aldrin
Quem foi o segundo homem a pisar na Lua?|Buzz Aldrin|Michael Collins|Alan Shepard|Pete Conrad
Que nave pousou no cometa 67P, em 2014?|Philae|Huygens|Hayabusa|Deep Impact
Que sonda pousou em Titã, em 2005?|Huygens|Cassini|Philae|Viking 1
Que sonda foi a primeira a pousar com sucesso em Marte e fazer pesquisas?|Viking 1|Pathfinder|Spirit|Mariner 4
Que helicóptero voou em Marte?|Ingenuity|Curiosity|Perseverance|Zhurong
Que rover da China pousou em Marte em 2021?|Zhurong|Yutu|Tianwen|Shenzhou
Que centro de lançamento fica no Maranhão?|Alcântara|Barreira do Inferno|Kourou|São José dos Campos
De onde a Europa lança os foguetes Ariane?|Kourou, na Guiana Francesa|Cabo Canaveral|Baikonur|Alcântara
De que cosmódromo saiu o voo de Gagarin?|Baikonur|Plesetsk|Vostochny|Kourou
O que é uma supernova?|A explosão de uma estrela|O nascimento de um planeta|Uma galáxia jovem|Um tipo de cometa
O que sobra quando uma estrela muito maciça colapsa por completo?|Buraco negro|Anã branca|Nebulosa planetária|Cometa
Em que o Sol vai se transformar no fim da vida?|Anã branca|Buraco negro|Estrela de nêutrons|Supernova
Como se chama a borda sem volta de um buraco negro?|Horizonte de eventos|Limite de Roche|Heliopausa|Ergosfera
Que galáxia teve o primeiro buraco negro fotografado?|M87|Andrômeda|Triângulo|Sombrero
Como se chama o buraco negro no centro da Via Láctea?|Sagitário A*|Cygnus X-1|M87*|TON 618
Que teoria explica a origem do Universo em expansão?|Big Bang|Estado estacionário|Geocentrismo|Panspermia
Quantos anos tem o Universo, aproximadamente?|13,8 bilhões|4,6 bilhões|100 bilhões|1 bilhão
Quantos anos tem o Sistema Solar, aproximadamente?|4,6 bilhões|13,8 bilhões|1 bilhão|460 milhões
O que causa as marés?|A atração da Lua e do Sol|O vento solar|O núcleo da Terra|O eixo de Marte
O que acontece num eclipse solar?|A Lua cobre o Sol|A Terra cobre a Lua|O Sol cobre a Lua|Vênus cobre o Sol
O que marca o começo do verão?|Solstício|Equinócio|Periélio|Eclipse
Como se chama o ponto da órbita em que a Terra está mais perto do Sol?|Periélio|Afélio|Perigeu|Zênite
Como se chama o ponto em que a Lua está mais perto da Terra?|Perigeu|Apogeu|Periélio|Nadir
Que gás dá a cor azul a Netuno e Urano?|Metano|Oxigênio|Hélio|Amônia
De que é feita, em maior parte, a atmosfera de Marte?|Gás carbônico|Nitrogênio|Oxigênio|Metano
Que planeta anão fica no cinturão de asteroides?|Ceres|Éris|Plutão|Haumea
Quem propôs que a Terra gira em torno do Sol, no século XVI?|Nicolau Copérnico|Ptolomeu|Tycho Brahe|Isaac Newton
Que astrônomo mostrou que as galáxias se afastam umas das outras?|Edwin Hubble|Carl Sagan|Johannes Kepler|Edmond Halley
Quem apresentou a série “Cosmos” original?|Carl Sagan|Neil deGrasse Tyson|Stephen Hawking|Brian Cox
De que constelação é a chuva de meteoros Perseidas?|Perseu|Pégaso|Peixes|Pavão
De que constelação parecem sair as Gemínidas?|Gêmeos|Leão|Órion|Touro
Que país fez o pouso Chandrayaan-3 perto do polo sul da Lua?|Índia|China|Japão|Rússia
Que forma tem a Via Láctea?|Espiral barrada|Elíptica|Irregular|Anel`);

const GAMES_ANO = linhas(`
Space Invaders|1978
Pac-Man|1980
Donkey Kong|1981
Super Mario Bros.|1985
The Legend of Zelda|1986
Sonic the Hedgehog|1991
Street Fighter II|1991
Mortal Kombat|1992
Doom|1993
Quake|1996
Tomb Raider|1996
Gran Turismo|1997
Final Fantasy VII|1997
Half-Life|1998
The Legend of Zelda: Ocarina of Time|1998
Metal Gear Solid|1998
StarCraft|1998
The Sims|2000
Halo: Combat Evolved|2001
Grand Theft Auto III|2001
World of Warcraft|2004
GTA: San Andreas|2004
God of War|2005
Resident Evil 4|2005
Guitar Hero|2005
Portal|2007
Assassin's Creed|2007
League of Legends|2009
Angry Birds|2009
Red Dead Redemption|2010
Skyrim|2011
Dark Souls|2011
The Last of Us|2013
Grand Theft Auto V|2013
Overwatch|2016
Pokémon GO|2016
Zelda: Breath of the Wild|2017
Red Dead Redemption 2|2018
Among Us|2018
Elden Ring|2022
Baldur's Gate 3|2023`);
const CONSOLES_ANO = linhas(`
o Atari 2600|1977
o Game Boy|1989
o primeiro PlayStation|1994
o Nintendo 64|1996
o Dreamcast|1998
o PlayStation 2|2000
o primeiro Xbox|2001
o Nintendo DS|2004
o Xbox 360|2005
o Nintendo Wii|2006
o PlayStation 3|2006
o PlayStation 4|2013
o Nintendo Switch|2017
o PlayStation 5|2020`);
const PERSONAGENS2 = linhas(`
Princesa Zelda|The Legend of Zelda
Yoshi|Super Mario
Knuckles|Sonic
Sub-Zero|Mortal Kombat
Liu Kang|Mortal Kombat
Ken Masters|Street Fighter
Blanka, o brasileiro|Street Fighter
Eddy Gordo, o capoeirista|Tekken
Jill Valentine|Resident Evil
Albert Wesker|Resident Evil
Sephiroth|Final Fantasy
Tifa Lockhart|Final Fantasy
Revolver Ocelot|Metal Gear
Joel Miller|The Last of Us
John Marston|Red Dead Redemption
Trevor Philips|Grand Theft Auto
Altaïr|Assassin's Creed
Marcus Fenix|Gears of War
Cortana|Halo
Alyx Vance|Half-Life
Ciri|The Witcher
Fox McCloud|Star Fox
Captain Falcon|F-Zero
Phoenix Wright|Ace Attorney
Tracer|Overwatch
Jinx|League of Legends
Sans|Undertale
Big Daddy|BioShock
Pyramid Head|Silent Hill
Guybrush Threepwood|Monkey Island
Kyo Kusanagi|The King of Fighters
Simon Belmont|Castlevania
Isaac Clarke|Dead Space`);

const FRACOES = linhas(`
copeque|Rublo
paisa|Rupia
penny|Libra
öre|Coroa
grosz|Zloty
fen|Yuan
satang|Baht
kuruş|Lira
rappen|Franco suíço
kobo|Naira
pesewa|Cedi
filler|Forint
tetri|Lari
xu|Dong`);
const SIMBOLOS = linhas(`
€|Euro
£|Libra
¥|Iene
₩|Won
₹|Rupia indiana
₽|Rublo
₺|Lira turca
₴|Hryvnia
₫|Dong
₱|Peso filipino
₦|Naira
₲|Guarani
₡|Colón
฿|Baht
₸|Tenge
₮|Tugrik
₭|Kip
₵|Cedi
₼|Manat azerbaijano
₾|Lari
zł|Zloty
Ft|Forint
S/|Sol
Q|Quetzal
kr|Coroa`);
const MOEDAS_EXTRA = linhas(`
Como se chama o estudo e a coleção de moedas?|Numismática|Filatelia|Notafilia|Heráldica
Como se chama a coleção de cédulas?|Notafilia|Filatelia|Numismática|Sigilografia
Quem aparece na nota de 1 dólar?|George Washington|Abraham Lincoln|Benjamin Franklin|Thomas Jefferson
Quem aparece na nota de 5 dólares?|Abraham Lincoln|George Washington|Andrew Jackson|Ulysses Grant
Quem aparece na nota de 20 dólares?|Andrew Jackson|Alexander Hamilton|Abraham Lincoln|Benjamin Franklin
Quem aparece na nota de 100 dólares?|Benjamin Franklin|George Washington|Thomas Jefferson|Ulysses Grant
Quem aparece na nota de 10 dólares?|Alexander Hamilton|Andrew Jackson|Benjamin Franklin|John Adams
O que aparece nas notas de euro?|Pontes, janelas e portais|Reis e rainhas|Cientistas|Animais
Qual é a maior nota de euro ainda emitida?|200|500|100|1.000
Que moeda a Alemanha usava antes do euro?|Marco|Franco|Florim|Coroa
Que moeda a Itália usava antes do euro?|Lira|Franco|Ducado|Peseta
Que moeda a Espanha usava antes do euro?|Peseta|Escudo|Real|Lira
Que moeda Portugal usava antes do euro?|Escudo|Peseta|Real|Lira
Que moeda a França usava antes do euro?|Franco|Marco|Lira|Libra
Que moeda a Grécia usava antes do euro?|Dracma|Lira|Talento|Dinar
Que moeda a Holanda usava antes do euro?|Florim|Franco|Marco|Coroa
Que moeda a Áustria usava antes do euro?|Xelim|Marco|Florim|Coroa
Que moeda a Finlândia usava antes do euro?|Marco|Coroa|Rublo|Florim
Que moeda a Irlanda usava antes do euro?|Libra|Xelim|Coroa|Dólar
Que moeda a Croácia usava antes do euro?|Kuna|Dinar|Lev|Tolar
Que moeda a Bulgária usava antes do euro?|Lev|Leu|Dinar|Lek
Que moeda a Estônia usava antes do euro?|Coroa|Rublo|Lats|Litas
Em que cidade fica o Banco Central Europeu?|Frankfurt|Bruxelas|Paris|Luxemburgo
De que metal era o denário romano?|Prata|Ouro|Bronze|Ferro
De que metal era o áureo romano?|Ouro|Prata|Cobre|Chumbo
Que povo cunhou algumas das primeiras moedas, por volta de 600 a.C.?|Lídios|Egípcios|Vikings|Fenícios
Como se chama o lado da moeda com o valor?|Reverso|Anverso|Bordo|Orla
Como se chama o lado da moeda com a figura principal?|Anverso|Reverso|Bordo|Serrilha
Como se chamam os risquinhos na borda da moeda?|Serrilha|Orla|Efígie|Legenda
Que país usa notas de polímero desde 1988, de forma pioneira?|Austrália|Canadá|Japão|Suíça`);

const BANDEIRAS_FATOS = linhas(`
Que país tem a única bandeira nacional que não é retangular nem quadrada?|Nepal|Butão|Catar|Sri Lanka
Qual destes países tem a bandeira quadrada?|Suíça|Dinamarca|Áustria|Noruega
Que país tem um fuzil na bandeira?|Moçambique|Angola|Zimbábue|Quênia
Que animal aparece na bandeira do Sri Lanka?|Leão|Tigre|Elefante|Dragão
Que animal aparece na bandeira do Butão?|Dragão|Leão|Tigre|Serpente
Que ave aparece na bandeira do México?|Águia|Condor|Quetzal|Falcão
Que ave aparece na bandeira de Uganda?|Grou|Águia|Papagaio|Pavão
Que ave aparece na bandeira da Papua-Nova Guiné?|Ave-do-paraíso|Papagaio|Cacatua|Pelicano
Que ave aparece na bandeira da Guatemala?|Quetzal|Tucano|Arara|Condor
Que ave aparece na bandeira da Dominica?|Papagaio|Pelicano|Beija-flor|Gaivota
Que animal aparece na bandeira da Califórnia?|Urso|Puma|Águia|Bisão
Que animal aparece na bandeira do País de Gales?|Dragão|Leão|Cavalo|Unicórnio
Que árvore aparece na bandeira do Líbano?|Cedro|Oliveira|Palmeira|Carvalho
De que árvore é a folha da bandeira do Canadá?|Bordo|Carvalho|Plátano|Bétula
Que construção aparece na bandeira do Camboja?|Angkor Wat|Borobudur|Taj Mahal|Shwedagon
Quantas estrelas tem a bandeira do Brasil?|27|26|22|21
Quantas estrelas tem a bandeira dos Estados Unidos?|50|48|51|52
Quantas listras tem a bandeira dos Estados Unidos?|13|11|15|12
Quantas estrelas tem a bandeira da União Europeia?|12|15|27|10
Quantas estrelas tem a bandeira da China?|5|4|6|1
Quantas estrelas tem a bandeira da Austrália?|6|5|4|7
Quantas estrelas tem a bandeira da Nova Zelândia?|4|5|6|7
Quantas estrelas tem a bandeira da Venezuela?|8|7|6|3
Quantas estrelas tem a bandeira do Panamá?|2|1|3|4
Quantas listras tem a bandeira da Grécia?|9|7|11|13
Quantas listras tem a bandeira do Uruguai?|9|7|5|11
Quantas listras tem a bandeira da Malásia?|14|13|12|11
Quantos raios tem a roda da bandeira da Índia?|24|12|16|32
Que estado é a estrela sozinha acima da faixa na bandeira do Brasil?|Pará|Distrito Federal|São Paulo|Amazonas
Que constelação aparece na bandeira da Austrália?|Cruzeiro do Sul|Órion|Ursa Maior|Escorpião
Que país tem a bandeira nacional mais antiga ainda em uso?|Dinamarca|Portugal|Japão|França
Como se chama a bandeira da Dinamarca?|Dannebrog|Union Jack|Tricolore|Nordlys
Como é conhecida a bandeira do Reino Unido?|Union Jack|Dannebrog|Old Glory|Stars and Bars
Que bandeira tem o apelido de Old Glory?|Estados Unidos|Reino Unido|Canadá|Austrália
Como se chama o estudo das bandeiras?|Vexilologia|Heráldica|Numismática|Filatelia
O que indica uma bandeira a meio mastro?|Luto|Festa|Rendição|Quarentena
Que cor de bandeira pede trégua?|Branca|Azul|Amarela|Verde
O que quer dizer a bandeira azul para um piloto de Fórmula 1?|Dê passagem|Pare|Última volta|Pista molhada
O que quer dizer a bandeira vermelha na Fórmula 1?|Corrida interrompida|Perigo superado|Última volta|Dê passagem
O que quer dizer a bandeira amarela na Fórmula 1?|Perigo na pista|Pista livre|Dê passagem|Fim da corrida
Que país tem a bandeira quase idêntica à da Romênia?|Chade|Bélgica|Mali|Guiné
A bandeira de que principado é quase igual à da Indonésia?|Mônaco|Andorra|Liechtenstein|Astúrias
A bandeira da Polônia de cabeça para baixo lembra a de que país?|Indonésia|Áustria|Dinamarca|Peru
Que país teve, até 2011, uma bandeira toda verde?|Líbia|Arábia Saudita|Argélia|Paquistão
Que país tem a frente e o verso da bandeira diferentes?|Paraguai|Uruguai|Bolívia|Peru
Qual destas bandeiras não tem vermelho, nem branco, nem azul?|Jamaica|Gana|Brasil|África do Sul
Que país tem o próprio mapa na bandeira?|Chipre|Malta|Islândia|Madagascar
Que ferramenta aparece com meia engrenagem na bandeira de Angola?|Facão|Martelo|Foice|Enxada
De que santo é a cruz da bandeira da Inglaterra?|São Jorge|Santo André|São Patrício|São Davi
De que santo é a cruz da bandeira da Escócia?|Santo André|São Jorge|São Patrício|São Davi
De que santo é a cruz vermelha em X da bandeira do Reino Unido?|São Patrício|São Jorge|Santo André|São Davi
Que letra havia na bandeira de Ruanda até 2001?|R|K|A|G
Que estado brasileiro tem a palavra “Nego” na bandeira?|Paraíba|Pernambuco|Alagoas|Bahia
Qual destes países tem a bandeira com um sol de rosto?|Uruguai|Paraguai|Chile|Peru`);
const BANDEIRAS_ANO = linhas(`
o Canadá adotou a bandeira com a folha de bordo|1965
a África do Sul adotou a bandeira atual, de seis cores|1994
a bandeira dos Estados Unidos ganhou a 50ª estrela|1960
foi adotada a bandeira republicana do Brasil|1889`);

// ---------- montagem ----------
const BANCO2 = (() => {
  const partes = l => l.map(x => x.split('|')), chave = (s, n = 4) => s.normalize('NFD').replace(/[^A-Za-z]/g, '').toLowerCase().slice(0, n);
  const anos = (tab, q) => tab.map(([o, a]) => ({ q: q(o), c: a, u: o, ano: +a }));
  const tabela = (tab, q, u = l => l[0]) => { const pool = unicos(tab.map(l => l[1])); return tab.map(l => ({ q: q(l[0]), c: l[1], u: u(l), pool })); };

  // Países: os 142 da primeira leva e os que faltavam
  const P = [...PAISES, ...partes(PUB2.paises).map(([iso, de, cap, moeda, cod, reg]) => ({ iso, de, nome: de.replace(/^(dos|das|do|da|de) /, ''), cap, moeda, cod, reg }))];
  const reg = (p, f, ok) => ({ pool: P.filter(q => q !== p && q.reg === p.reg && ok(q)).map(f), resto: P.filter(q => q.reg !== p.reg && ok(q)).map(f) });
  const pr = s => s.split(' ')[0];
  const m = [
    ...P.map(p => ({ q: `Qual é a moeda ${p.de}?`, c: p.moeda, u: p.moeda, ...reg(p, q => q.moeda, q => pr(q.moeda) !== pr(p.moeda) && q.moeda !== p.junto) })),
    ...P.filter(p => !/Euro|Dólar|Franco CFA/.test(p.moeda) || p.reg === 'S').map(p => ({ q: `Em qual destes países a moeda é ${/^(Coroa|Rupia|Libra|Lira|Rufiyaa|Hryvnia|Naira|Pula|Kwacha|Taka|Lempira|Dobra|Kina|Tala|Uguia|Nakfa)/.test(p.moeda) ? 'a' : 'o'} ${p.moeda.toLowerCase().replace('cfa', 'CFA')}?`, c: p.nome, u: pr(p.moeda), ...reg(p, q => q.nome, q => pr(q.moeda) !== pr(p.moeda) && !(q.junto && pr(q.junto) === pr(p.moeda))) })),
    ...tabela(FRACOES, f => `De que moeda ${/^(paisa)$/.test(f) ? 'a' : 'o'} ${f} é fração?`), ...tabela(SIMBOLOS, s => `Que moeda usa o símbolo ${s}?`), ...fixas(MOEDAS_EXTRA)];
  const B3 = Object.fromEntries(Object.entries(BAND3).map(([g, l]) => [g, partes(l.split('\n'))])), comFig = new Set(PUB2.comFig.split(' '));
  const B = [...P.filter(p => PAISES.includes(p) ? !/^(bo|rs)$/.test(p.iso) : comFig.has(p.iso)), ...B3.pais.map(([iso, nome, reg]) => ({ iso, nome, reg }))];
  const deOnde = { uf: 'De que estado brasileiro é esta bandeira?', mun: 'De que cidade brasileira é esta bandeira?', eua: 'De que estado americano é esta bandeira?', canada: 'De que província ou território do Canadá é esta bandeira?', australia: 'De que estado ou território da Austrália é esta bandeira?',
    alemanha: 'De que estado alemão é esta bandeira?', suica: 'De que cantão suíço é esta bandeira?', espanha: 'De que comunidade da Espanha é esta bandeira?', italia: 'De que região da Itália é esta bandeira?', franca: 'De que região da França é esta bandeira?', japao: 'De que província do Japão é esta bandeira?',
    lugar: 'De que lugar é esta bandeira?', extinto: 'De que país ou império do passado é esta bandeira?' };
  const letras = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  const b = [...fixas(BANDEIRAS_FATOS), ...anos(BANDEIRAS_ANO, o => `Em que ano ${o}?`),
    ...Object.entries(deOnde).flatMap(([g, q]) => B3[g].map(([iso, c]) => ({ q, img: iso, c, u: iso, pool: B3[g].map(x => x[1]) }))),
    ...letras.map(c => ({ q: 'Que letra é esta no código internacional de sinais?', img: 'sinal-' + c, c, u: 'sinal-' + c, pool: letras })), ...B.map(p => ({ q: 'De que país é esta bandeira?', img: p.iso, c: p.nome, u: p.iso, pool: B.filter(q => q !== p && q.reg === p.reg).map(q => q.nome) }))];
  const C = P.filter(p => p.cap !== '-');
  const c = C.flatMap(p => [
    { q: `Qual é a capital ${p.de}?`, c: p.cap, u: p.iso, ...reg(p, q => q.cap, q => q.cap !== '-') },
    { q: `${p.cap} é a capital de que país?`, c: p.nome, u: p.iso, ...reg(p, q => q.nome, () => true) }]);
  const K = P.filter(p => p.cod !== '-');
  const k = K.flatMap(p => [
    { q: `${p.cod} é o código da moeda de que país?`, c: p.nome, u: p.iso, ...reg(p, q => q.nome, q => q.cod !== '-') },
    { q: `Qual é o código da moeda ${p.de}?`, c: p.cod, u: p.iso, pool: K.filter(q => q !== p && q.cod[0] === p.cod[0]).map(q => q.cod), resto: K.filter(q => q !== p).map(q => q.cod) }]);

  const r = [...fixas(BRASIL), ...fixas(BRASIL2), ...tabela(CEDULAS, n => `Quem aparecia na nota de ${n}?`)];

  const bin = n => n.toString(2), hex = n => n.toString(16).toUpperCase();
  const t = [...fixas(TECNO), ...fixas(TECNO2), ...tabela(HTTP, n => `O que significa o código HTTP ${n}?`), ...tabela(PORTAS, p => `Qual é a porta padrão do ${p}?`),
    ...SIGLAS.map(([s, c]) => ({ q: `O que significa a sigla ${s}?`, c, u: s, pool: SIGLAS.filter(x => x[1][0] === c[0] && x[1] !== c).map(x => x[1]), resto: SIGLAS.map(x => x[1]) })),
    ...anos(TECNO_ANOS, o => `Em que ano ${o}?`),
    ...[5, 6, 7, 9, 11, 12, 13, 14, 15, 17, 18, 20, 21, 24, 25, 31, 33, 64].map(n => ({ q: `Quanto é ${n} em binário?`, c: bin(n), u: 'bin', w: [bin(n + 1), bin(n - 1), bin(n + 2)] })),
    ...[10, 11, 12, 13, 14, 15, 16, 20, 26, 31, 32, 64, 100, 128, 160, 200].map(n => ({ q: `Quanto vale o hexadecimal ${hex(n)}?`, c: String(n), u: 'hex', w: [String(n + 1), String(n - 1), String(n + 6)] }))];

  const UF = Object.fromEntries(partes(PUB2.estados).map(([n, s, g]) => [s, { n, s, g }])), U = Object.values(UF), viz = Object.fromEntries(DIVISAS.map(([s, v]) => [s, v.split(' ')]));
  const doE = n => (/^(Alagoas|Goiás|Minas|Pernambuco|Rondônia|Roraima|Santa|São|Sergipe|Mato)/.test(n) ? 'de ' : /^(Bahia|Paraíba)/.test(n) ? 'da ' : 'do ') + n, oE = n => doE(n).replace(/^de /, '').replace(/^d([oa]) /, '$1 ');
  const u = [...BANCO.u, ...U.map(e => ({ q: `Qual é a sigla ${doE(e.n)}?`, c: e.s, u: e.n, pool: U.filter(x => x !== e && x.s[0] === e.s[0]).map(x => x.s), resto: U.map(x => x.s) })),
    ...U.flatMap(e => viz[e.s].map(v => ({ q: `Que estado faz divisa com ${oE(e.n)}?`.replace('Que estado', UF[v].s === 'DF' ? 'Que unidade da federação' : 'Que estado'), c: UF[v].n, u: 'div' + e.s, pool: U.filter(x => x !== e && x.g === e.g && !viz[e.s].includes(x.s)).map(x => x.n), resto: U.filter(x => x !== e && x.g !== e.g && !viz[e.s].includes(x.s)).map(x => x.n) }))),
    ...LUGARES.map(([l, e]) => ({ q: `Em que estado ${/^[oa]s /.test(l) ? 'ficam' : 'fica'} ${l}?`, c: e, u: l, pool: U.filter(x => x.g === U.find(y => y.n === e).g).map(x => x.n), resto: U.map(x => x.n) }))];

  const h = [...BANCO.h, ...anos(ANOS2, o => `Em que ano ${o}?`), ...fixas(HISTORIA), ...PRESIDENTES.map(([a, n], i) => ({ q: `Quem era o presidente do Brasil em ${a}?`, c: n, u: 'pres' + a, pool: PRESIDENTES.filter((_, j) => j !== i && Math.abs(i - j) < 6).map(x => x[1]) }))];

  const LV = partes(PUB2.livros), autores = unicos([...LV.map(l => l[1]), ...LIVROS.mundo.map(l => l[1])]), autoresBr = unicos([...LIVROS_BR, ...LIVROS.br].map(l => l[1]));
  const l = [...BANCO.l, ...LV.map(([o, a]) => ({ q: `Quem escreveu “${o}”?`, c: a, u: a, pool: autores })), ...LIVROS_BR.map(([o, a]) => ({ q: `Quem escreveu “${o}”?`, c: a, u: a, pool: autoresBr })),
    ...tabela(PERSONAGENS_LIVRO, p => `De que livro é ${p}?`), ...LV.filter(x => x[2]).map(([o, , a]) => ({ q: `Em que ano saiu “${o}”?`, c: a, u: o, ano: +a }))];

  const O = partes(PUB2.oscar), cat = n => O.filter(x => x[0] === n), nomes = n => unicos(cat(n).map(x => x[3]));
  const oscar = (n, q) => cat(n).map(x => ({ q: q(x[2]), c: x[3], u: x[3], pool: nomes(n) }));
  const f = [...BANCO.f, ...cat('filme').map((x, i, a) => ({ q: `Que filme ganhou o Oscar principal na cerimônia de ${x[1]}?`, c: x[2], u: 'of' + x[1], pool: a.filter((_, j) => j !== i && Math.abs(i - j) < 9).map(y => y[2]) })),
    ...oscar('direção', x => `Quem ganhou o Oscar de direção por “${x}”?`), ...oscar('ator', x => `Quem ganhou o Oscar de melhor ator por “${x}”?`), ...oscar('atriz', x => `Quem ganhou o Oscar de melhor atriz por “${x}”?`)];

  const D = partes(PUB2.discos), artistas = unicos(D.map(x => x[1]));
  const n = [...BANCO.n, ...D.map(([d, a]) => ({ q: `De quem é o disco “${d}”?`, c: a, u: a, pool: artistas })), ...D.slice(0, 70).map(([d, a, y]) => ({ q: `Em que ano saiu “${d}”, de ${a}?`, c: y, u: a, ano: +y })),
    ...tabela(MUSICAS, x => `Quem compôs “${x}”?`), ...VOCALISTAS.map(([x, v]) => ({ q: `Que vocalista marcou a banda ${x}?`, c: v, u: v, pool: VOCALISTAS.map(y => y[1]) }))].filter((x, i, a) => a.findIndex(y => y.q === x.q) === i);

  const PI = partes(PUB2.pintores), nac = unicos(PI.map(x => x[1])), pint = unicos([...QUADROS2, ...QUADROS.mundo].map(x => x[1]));
  const p = [...BANCO.p, ...QUADROS2.map(([o, a]) => ({ q: /^A Fonte/.test(o) ? 'Quem assinou “A Fonte”, o mictório de 1917?' : `Quem pintou “${o}”?`, c: a, u: a, pool: pint })),
    ...PI.map(([x, a]) => ({ q: `Qual era a nacionalidade de ${x}?`, c: a, u: x, pool: nac })), ...tabela(MOVIMENTOS, x => `Que movimento tem mais a ver com ${x}?`), ...tabela(MUSEUS, x => `Em que museu fica ${/^[A-Z]/.test(x) ? `“${x}”` : x}?`), ...tabela(ESCULTURAS, x => `Quem esculpiu ${x}?`)];

  const j = [...BANCO.j, ...tabela(PERSONAGENS2, x => `De que série de jogos é ${x}?`), ...partes(PUB2.estudios).map(([x, e], _, a) => ({ q: `Que estúdio criou ${x}?`, c: e, u: e, pool: unicos(a.map(y => y[1])) })), ...anos(GAMES_ANO, x => `Em que ano saiu ${x}?`), ...anos(CONSOLES_ANO, x => `Em que ano saiu ${x}?`)];

  const pre = (tipo, q) => { const e = Object.entries(PUB2.premios).filter(([k]) => k.startsWith(tipo)).map(([k, v]) => [k.split(' ')[1], v]); const todos = unicos(e.flatMap(x => x[1])); return e.flatMap(([a, v]) => v.map(c => ({ q: q(+a), c, u: tipo + a, pool: todos.filter(t => !v.includes(t)) }))); };
  const anoT = (tab, q, u) => { const pool = unicos(tab.map(x => x[1])); return tab.map(([a, c]) => ({ q: q(a), c, u: u + a, pool })); };
  const BR = partes(PUB2.brasileirao), topo = unicos(BR.flatMap(x => [x[1], x[2]])), times = unicos(partes(PUB2.goleadores).map(x => x[1]));
  const g = [...BANCO.g, ...partes(PUB2.goleadores).map(([x, s]) => ({ q: `Por que seleção ${x} fez gols em Copas?`, c: s, u: x, pool: times })),
    ...pre('artilheiro', a => a < 1982 ? `Quem foi artilheiro da Copa de ${a}?` : `Quem ganhou a Chuteira de Ouro da Copa de ${a}?`), ...pre('melhor', a => `Quem foi eleito o melhor jogador da Copa de ${a}?`), ...pre('goleiro', a => `Quem foi eleito o melhor goleiro da Copa de ${a}?`),
    ...anoT(partes(PUB2.vices), a => `Que seleção foi vice na Copa de ${a}?`, 'v'), ...anoT(partes(PUB2.tecnicos), a => `Quem era o técnico campeão da Copa de ${a}?`, 't'), ...anoT(partes(PUB2.finais), a => `Em que cidade foi a final da Copa de ${a}?`, 'f'),
    ...BR.flatMap(([a, x, y]) => [{ q: `Que time ganhou o Brasileirão de ${a}?`, c: x, u: 'br' + a, pool: topo }, { q: `Que time foi vice do Brasileirão de ${a}?`, c: y, u: 'br' + a, pool: topo }]),
    ...partes(PUB2.clubes).filter(([x, e]) => chave(x) !== chave(e) && !/ (Mineiro|Paranaense|Goianiense)$/.test(x)).map(([x, e]) => ({ q: `De que estado é o time ${x}?`, c: e, u: x, pool: U.map(z => z.n) }))];

  const planetas = ['Marte', 'Júpiter', 'Saturno', 'Urano', 'Netuno'], ES = partes(PUB2.estrelas), CN = partes(PUB2.constelacoes);
  const a = [...BANCO.a, ...fixas(ASTRO2), ...partes(PUB2.luas).map(([x, y]) => ({ q: `${x} é lua de que planeta?`.replace('planeta', y === 'Plutão' ? 'corpo' : 'planeta'), c: y, u: x, pool: planetas })),
    ...ES.map(([x, y]) => ({ q: `Em que constelação fica a estrela ${x}?`, c: y, u: x, pool: unicos(ES.map(z => z[1])) })), ...CN.map(([x, y]) => ({ q: `Que constelação tem o nome latino ${x}?`, c: y, u: x, pool: CN.map(z => z[1]) }))];

  const CM = partes(PUB2.cidades), DD = partes(PUB2.ddds), perto = (x, fn, ok) => ({ pool: CM.filter(z => z[3] === x[3] && ok(z)).map(fn), resto: CM.filter(z => z[3] !== x[3] && ok(z)).map(fn) });
  const d = [...BANCO.d, ...CM.flatMap(x => [{ q: `Em que estado fica ${x[0]}?`, c: x[1], u: x[0], ...perto(x, z => z[1], z => z[1] !== x[1]) }, { q: `Qual é o DDD de ${x[0]}?`, c: x[2], u: x[0], ...perto(x, z => z[2], z => z[2] !== x[2]) }]),
    ...DD.map(([n, e]) => ({ q: `De que estado é o DDD ${n}?`, c: e, u: 'ddd' + n, pool: DD.filter(z => z[0][0] === n[0]).map(z => z[1]), resto: DD.map(z => z[1]) }))];

  const PK = partes(PUB2.pokemon), tp = unicos(PK.map(x => x[1]));
  const s = [...BANCO.s, ...PK.flatMap(([x, y, ev], i) => [{ q: `Qual é o tipo de ${x}?`, c: y, u: x, pool: tp }, ...(ev ? [{ q: `Em que Pokémon ${x} evolui?`, c: ev, u: x, pool: PK.filter((z, w) => z[0] !== x && z[0] !== ev && Math.abs(w - i) < 16).map(z => z[0]) }] : [])])];
  const nomesDe = x => x.split(/ e |, /), meio = (x, y) => x.startsWith(y + ' ') || y.startsWith(x + ' ') || nomesDe(x).some(z => nomesDe(y).includes(z));
  for (const x of [...n, ...p]) if (x.pool && !x.ano) x.pool = x.pool.filter(y => y === x.c || !meio(x.c, y));
  const limpa = o => Object.fromEntries(Object.entries(o).map(([z, l]) => { const v = new Set; return [z, l.filter(x => { const y = x.q + (x.img || '') + x.c; return !v.has(y) && v.add(y); })]; }));
  return limpa({ ...BANCO, m, b, c, k, r, t, u, h, l, f, n, p, j, g, a, d, s });
})();
