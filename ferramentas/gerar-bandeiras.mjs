// Gera bandeiras.json a partir do pacote flag-icons, para os países listados em dados.js.
// Uso: npm install && npm run bandeiras
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { optimize } from 'svgo';

const LIMITE = 90_000; // bytes; acima disso o desenho é pesado demais para o jogo
const raiz = new URL('../', import.meta.url);
const pacote = createRequire(import.meta.url).resolve('flag-icons/package.json').replace(/package\.json$/, '');

const lista = fs.readFileSync(new URL('dados.js', raiz), 'utf8').split('`')[1];
const isos = lista.trim().split('\n').map(l => l.split('|')[0]);
const prontas = [], fora = [];

for (const iso of isos) {
  const original = fs.readFileSync(`${pacote}flags/4x3/${iso}.svg`, 'utf8');
  const svg = optimize(original, { multipass: true, floatPrecision: 1 }).data;
  (svg.length > LIMITE ? fora : prontas).push({ iso, svg });
}

fs.writeFileSync(new URL('bandeiras.json', raiz), '[\n' + prontas.map(b => JSON.stringify(b)).join(',\n') + '\n]');
console.log(`${prontas.length} bandeiras gravadas.`);
if (fora.length) console.log(`Fora por tamanho: ${fora.map(b => b.iso).join(', ')} (devem estar em SEM_FIG, no index.html).`);
