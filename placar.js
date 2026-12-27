// Desenha o placar final como imagem (1080 x 1350) para compartilhar. Os desenhos vêm em SVG; os textos são escritos direto
// no canvas, porque um SVG usado como imagem não enxerga as fontes da página.
async function desenhaPlacar({ sob, cor, titulo, topico, arte, site, lados }) {
  const L = 1080, A = 1350, tinta = '#0b2a2b', claro = '#f3f5f4', fam = sob ? '"Libre Franklin"' : 'Lexend', peso = sob ? 700 : 800;
  const espera = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
  await espera(Promise.all([peso, 600].map(w => document.fonts.load(`${w} 40px ${fam}`, 'Ação 0123'))).catch(() => {}), 2500);
  const tela = document.createElement('canvas'), c = tela.getContext('2d');
  tela.width = L; tela.height = A;
  const svg = (dentro, x, y, w, h, caixa) => new Promise((ok, erro) => {
    const i = new Image;
    i.onload = () => { c.drawImage(i, x, y, w, h); ok(); }; i.onerror = () => erro(new Error('desenho'));
    i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${caixa}">${dentro}</svg>`);
  });
  // Texto numa linha: diminui a letra até caber na largura.
  const texto = (t, x, y, tam, larg, { alinha = 'left', w = peso, corT = sob ? claro : tinta } = {}) => {
    do c.font = `${w} ${tam}px ${fam}, system-ui, sans-serif`; while (c.measureText(t).width > larg && (tam -= 2) > 20);
    c.textAlign = alinha; c.fillStyle = corT; c.fillText(t, x, y);
  };
  const semTexto = s => s.replace(/<text[\s\S]*?<\/text>/g, '');
  const quadros = (acertos, cx, y) => acertos.forEach((ok, i) => {
    const x = cx - 154 + i * 44;
    c.beginPath(); c.roundRect ? c.roundRect(x + 2, y, 36, 36, sob ? 5 : 10) : c.rect(x + 2, y, 36, 36);
    c.lineWidth = sob ? 3 : 4; c.strokeStyle = sob ? claro : tinta; c.fillStyle = sob ? claro : tinta;
    if (ok) c.fill(); c.stroke();
  });

  c.fillStyle = cor; c.fillRect(0, 0, L, A);
  if (sob) {
    // O raio corta a tela: um lado para cada jogador.
    const topo = 372, base = 1226;
    c.fillStyle = 'rgba(0,0,0,.34)'; c.beginPath(); c.moveTo(600, topo); c.lineTo(L, topo); c.lineTo(L, base); c.lineTo(478, base); c.fill();
    await svg('<path d="M57 0h53L78 94h46L60 236H14l30-102H0z" fill="#e2603f"/>', 390, topo - 20, 300, 894, '0 0 124 236');
    await svg('<clipPath id="m"><path d="M144 0H240V240H93z"/></clipPath><circle cx="120" cy="120" r="108" fill="#f3f5f4"/><circle cx="120" cy="120" r="108" fill="#86aaa8" clip-path="url(#m)"/><path d="M120 0h50l-32 94h46L116 240H70l32-102H58z" fill="#e2603f" stroke="' + cor + '" stroke-width="12"/>', 64, 56, 116, 116, '0 0 240 240');
    texto('Tira-teima', 206, 108, 52, 780); texto(topico, 206, 160, 36, 810, { w: 600 });
    texto(titulo, 64, 306, 104, 952);
    for (const [i, l] of lados.entries()) {
      const cx = i ? 875 : 205;
      await svg(semTexto(l.cara), cx - 100, 446, 200, 200, '0 0 104 104');
      texto(l.letra, cx, 574, 80, 180, { alinha: 'center', w: 600 });
      texto(l.nome, cx, 728, 44, 316, { alinha: 'center', w: 600 });
      texto(String(l.pontos), cx, 934, 196, 326, { alinha: 'center' });
      texto(`${l.acertos.filter(Boolean).length} de 7 certas`, cx, 1008, 36, 316, { alinha: 'center', w: 600 });
      quadros(l.acertos, cx, 1052);
    }
    c.fillStyle = cor; c.fillRect(0, base, L, A - base); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(0, base, L, 2);
    texto(`Jogue em ${site}`, 540, 1302, 38, 952, { alinha: 'center', w: 600 });
  } else {
    texto('Tira-teima', 64, 122, 64, 700); texto(topico, 64, 176, 36, 740, { w: 600 });
    await svg(arte, 846, 44, 176, 150, '0 0 160 136');
    texto(titulo, 64, 318, 104, 952);
    // Pilhas de moedas: quanto mais pontos, mais alta. A maior das duas serve de medida.
    const chao = 930, maior = Math.max(60, ...lados.map(l => l.pontos));
    c.fillStyle = 'rgba(11,42,43,.16)'; c.beginPath(); c.ellipse(540, chao + 14, 460, 34, 0, 0, 7); c.fill();
    for (const [i, l] of lados.entries()) {
      const cx = i ? 780 : 300, n = 1 + Math.round(l.pontos / maior * 9), alto = chao - n * 32;
      let pilha = '';
      for (let j = 0; j < n; j++) { const x = 130 + (j % 3 - 1) * 6, y = 400 - j * 32; pilha += `<ellipse cx="${x}" cy="${y + 14}" rx="112" ry="29" fill="${tinta}"/><ellipse cx="${x}" cy="${y}" rx="112" ry="29" fill="${l.metal}" stroke="${tinta}" stroke-width="6"/>`; }
      await svg(pilha, cx - 130, chao - 416, 260, 450, '0 0 260 450');
      await svg(semTexto(l.cara), cx - 116, alto - 192, 232, 232, '0 0 104 104');
      if (/<text/.test(l.cara)) texto(l.letra, cx - 2, alto - 44, 98, 180, { alinha: 'center', corT: '#fff' });
      texto(String(l.pontos), cx, 1090, 150, 440, { alinha: 'center' });
      texto(l.nome, cx, 1148, 44, 440, { alinha: 'center', w: 600 });
      quadros(l.acertos, cx, 1178);
    }
    c.fillStyle = tinta; c.fillRect(0, 1256, L, A - 1256);
    texto(`Jogue em ${site}`, 540, 1316, 38, 952, { alinha: 'center', w: 600, corT: '#fff' });
  }
  return new Promise((ok, erro) => tela.toBlob(b => b ? ok(b) : erro(new Error('imagem')), 'image/png'));
}
