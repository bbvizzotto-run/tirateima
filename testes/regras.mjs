// Confere o banco de perguntas e o sorteio, sem navegador. Uso: npm run teste
import fs from 'node:fs';
import { createHash } from 'node:crypto';

const ler = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const html = ler('index.html');
const trecho = (de, ate) => {
  const a = html.indexOf(de), z = html.indexOf(ate, a);
  if (a < 0 || z < 0) throw new Error(`Não achei o trecho "${de}" no index.html`);
  return html.slice(a, z);
};
// O motor fica dentro do index.html; aqui se usa só a parte que não depende da tela.
const { partida, semente, SEM_FIG, PAISES, T, GRUPOS, BANCO, BANCO2, BANCO3, juntaK, marca } = new Function(`
  ${ler('publicos.js')}
  ${ler('dados.js')}
  ${ler('publicos2.js')}
  ${ler('bandeiras3.js')}
  ${ler('dados2.js')}
  ${ler('cidades.js')}
  ${ler('dados3.js')}
  const achaTop = () => null;
  ${trecho('const VB=', 'const ARTE=')}
  ${trecho('// ---------- sorteio', '// ---------- pontuação')}
  return { partida, semente, SEM_FIG, PAISES, T, GRUPOS, BANCO, BANCO2, BANCO3, juntaK, marca };`)();

const falhas = new Set(), vistas = {};
const relativa = /^Qual destes países (é o|tem mais)/; // depende das outras alternativas
const idDe = q => q.q + (q.img ?? '');
if (GRUPOS.map(g => g[1]).join('').split('').sort().join() !== Object.keys(T).sort().join()) falhas.add('GRUPOS e T não têm os mesmos tópicos');
const todos = Object.keys(T);

// As edições 1 e 2 são congeladas: links de desafio e partidas gravadas dependem delas. Se um resumo mudar, links antigos quebram.
const antes = todos.filter(t => t !== 'B'); // Bandeiras de cidades só existe a partir da edição 3
const RESUMOS = { 1: '7c40dec1d2a543a1', 2: 'd6626e663e16dbff' };
for (const e of [1, 2]) {
  const h = createHash('sha256');
  for (const k of [...antes, '*b.c.m', '*g.n.p.u', '*' + [...antes].sort().join('.')]) for (let i = 0; i < 300; i++) {
    h.update(JSON.stringify(partida(k, (1e9 + i * 7919).toString(36).slice(-6), e).map(q => [q.q, q.img, q.ops, q.ci])));
  }
  const resumo = h.digest('hex').slice(0, 16);
  if (resumo !== RESUMOS[e]) falhas.add(`edição ${e}: as partidas antigas mudaram (${resumo})`);
}

for (const e of [1, 2, 3]) {
  const B = [, BANCO, BANCO2, BANCO3][e], total = {}, seus = e > 2 ? todos : antes;
  // Perguntas com várias respostas possíveis (como "Que cidade usa o DDD 11?"): nenhuma delas pode aparecer como errada.
  const certas = {};
  for (const k in B) for (const x of B[k]) (certas[idDe(x)] ??= new Set()).add(x.c);
  for (const topico of seus) {
    total[topico] = new Set();
    for (let i = 0; i < 4000; i++) {
      const s = semente(), p = partida(topico, s, e);
      if (JSON.stringify(p) !== JSON.stringify(partida(topico, s, e))) falhas.add(`${topico}: a mesma semente deu partidas diferentes`);
      if (p.length !== 7 || new Set(p.map(q => idDe(q) + q.c)).size !== 7) falhas.add(`${topico}: partida sem 7 perguntas distintas`);
      for (const q of p) {
        total[topico].add(idDe(q));
        if (!relativa.test(q.q) && q.ops.some(o => o !== q.c && certas[idDe(q)]?.has(o))) falhas.add(`Duas alternativas certas: ${q.q} ${q.ops}`);
        if (q.ops.length !== 4 || new Set(q.ops).size !== 4 || q.ops[q.ci] !== q.c || q.ops.includes('-') || q.ops.includes(undefined)) falhas.add(`Alternativas inválidas: ${q.q}`);
      }
    }
  }
  // Partidas mistas: determinísticas, sem repetir pergunta e divididas por igual entre os tópicos.
  for (let i = 0; i < 4000; i++) {
    const n = 2 + i % (seus.length - 1), ks = [...seus].sort(() => Math.random() - .5).slice(0, n), k = juntaK(ks), s = semente(), p = partida(k, s, e);
    const porTopico = Object.values(p.reduce((m, q) => ({ ...m, [q.t]: (m[q.t] || 0) + 1 }), {}));
    if (k !== juntaK([...ks].reverse()) || JSON.stringify(p) !== JSON.stringify(partida(k, s, e))) falhas.add('mista: a mesma escolha deu partidas diferentes');
    if (p.length !== 7 || new Set(p.map(q => idDe(q) + q.c)).size !== 7) falhas.add(`mista ${k}: partida sem 7 perguntas distintas`);
    if (porTopico.length !== Math.min(7, n) || Math.max(...porTopico) - Math.min(...porTopico) > 1) falhas.add(`mista ${k}: divisão desigual`);
  }
  vistas[e] = Object.fromEntries(Object.entries(total).map(([k, v]) => [k, v.size]));
}
// Nada da edição 1 se perde nas seguintes, nenhuma repete pergunta com a mesma resposta, e as cidades ficam só no tópico delas.
for (const B of [BANCO2, BANCO3]) for (const k in B) {
  const ids = B[k].map(x => idDe(x) + x.c), t = new Set(ids);
  if (t.size !== ids.length) falhas.add(`${k}: pergunta repetida`);
  for (const x of BANCO[k] ?? []) if (!t.has(idDe(x) + x.c)) falhas.add(`${k}: "${x.q}" sumiu`);
}
if (BANCO3.b.some(x => /cidade brasileira/.test(x.q))) falhas.add('Bandeiras ainda tem cidades');
const desenhos = new Set(JSON.parse(ler('bandeiras.json')).map(b => b.iso)), todas = new Set([...desenhos, ...['bandeiras2.json', 'bandeiras3.json', 'bandeiras4.json'].flatMap(f => JSON.parse(ler(f)).map(b => b.iso))]);
for (const x of [...BANCO2.b, ...BANCO3.b, ...BANCO3.B]) if (x.img && !todas.has(x.img)) falhas.add(`${x.c}: falta o desenho da bandeira`);
for (const p of PAISES) if (desenhos.has(p.iso) === SEM_FIG.has(p.iso)) falhas.add(`${p.nome}: bandeiras.json e SEM_FIG não combinam`);

const soma = o => Object.values(o).reduce((a, b) => a + b, 0);
console.log('Perguntas sorteadas por tópico:', vistas[3]);
console.log(`Total: ${soma(vistas[1])} na edição 1, ${soma(vistas[2])} na 2, ${soma(vistas[3])} na 3`);
if (falhas.size) { console.error([...falhas].join('\n')); process.exit(1); }
console.log('Tudo certo.');
