// Confere o banco de perguntas e o sorteio, sem navegador. Uso: npm run teste
import fs from 'node:fs';

const ler = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const html = ler('index.html');
const trecho = (de, ate) => {
  const a = html.indexOf(de), z = html.indexOf(ate, a);
  if (a < 0 || z < 0) throw new Error(`Não achei o trecho "${de}" no index.html`);
  return html.slice(a, z);
};
// O motor fica dentro do index.html; aqui se usa só a parte que não depende da tela.
const { partida, semente, SEM_FIG, PAISES, T, GRUPOS, BANCO } = new Function(`
  ${ler('publicos.js')}
  ${ler('dados.js')}
  const achaTop = () => null;
  ${trecho('const VB=', 'const ARTE=')}
  ${trecho('// ---------- sorteio', '// ---------- pontuação')}
  return { partida, semente, SEM_FIG, PAISES, T, GRUPOS, BANCO };`)();

const falhas = new Set(), vistas = {};
// Perguntas com várias respostas possíveis (como "Que cidade usa o DDD 11?"): nenhuma delas pode aparecer como errada.
const certas = {};
for (const k in BANCO) for (const x of BANCO[k]) (certas[x.q] ??= new Set()).add(x.c);
const relativa = /^Qual destes países (é o|tem mais)/; // depende das outras alternativas
if (GRUPOS.map(g => g[1]).join('').split('').sort().join() !== Object.keys(T).sort().join()) falhas.add('GRUPOS e T não têm os mesmos tópicos');
for (const topico in T) {
  vistas[topico] = new Set();
  for (let i = 0; i < 4000; i++) {
    const s = semente(), p = partida(topico, s);
    if (JSON.stringify(p) !== JSON.stringify(partida(topico, s))) falhas.add(`${topico}: a mesma semente deu partidas diferentes`);
    if (p.length !== 7 || new Set(p.map(q => q.q + (q.img ?? ''))).size !== 7) falhas.add(`${topico}: partida sem 7 perguntas distintas`);
    for (const q of p) {
      vistas[topico].add(q.q + (q.img ?? ''));
      if (!relativa.test(q.q) && q.ops.some(o => o !== q.c && certas[q.q]?.has(o))) falhas.add(`Duas alternativas certas: ${q.q} ${q.ops}`);
      if (q.ops.length !== 4 || new Set(q.ops).size !== 4 || q.ops[q.ci] !== q.c || q.ops.includes('-')) falhas.add(`Alternativas inválidas: ${q.q}`);
    }
  }
}
const desenhos = new Set(JSON.parse(ler('bandeiras.json')).map(b => b.iso));
for (const p of PAISES) if (desenhos.has(p.iso) === SEM_FIG.has(p.iso)) falhas.add(`${p.nome}: bandeiras.json e SEM_FIG não combinam`);

console.log('Perguntas por tópico:', Object.fromEntries(Object.entries(vistas).map(([k, v]) => [k, v.size])));
if (falhas.size) { console.error([...falhas].join('\n')); process.exit(1); }
console.log('Tudo certo.');
