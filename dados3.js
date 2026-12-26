// Edição 3: as bandeiras de cidades saem de Bandeiras e ganham um tópico próprio, com mais cidades.
// A edição 2 continua em dados2.js, para os links e as partidas gravadas com ela.
const BANCO3 = (() => {
  const cidades = [...BAND3.mun.split('\n'), ...CIDADES.split('\n')].map(x => x.split('|')), pool = cidades.map(x => x[1]);
  return {
    ...BANCO2,
    b: BANCO2.b.filter(x => !x.img?.startsWith('mun-')),
    B: cidades.map(([iso, c]) => ({ q: 'De que cidade brasileira é esta bandeira?', img: iso, c, u: iso, pool })),
  };
})();
