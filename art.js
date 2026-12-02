// Ilustraciones SVG propias de Cafecity (bolsas de café, granos, íconos y logo).
// Se generan en el navegador: no dependen de fotos de terceros.
(function () {
  let uid = 0;
  const nextId = () => 'a' + (++uid);

  // Divide el nombre del café en dos líneas para la etiqueta de la bolsa.
  function labelLines(name) {
    const n = name.toUpperCase();
    if (n.startsWith('VILLA RICA ')) return ['VILLA RICA', n.slice(11)];
    const parts = n.split(' ');
    return [parts[0], parts.slice(1).join(' ')];
  }

  // Grano de café (elipse con surco).
  function bean(x, y, r, rot, fill) {
    return `<g transform="translate(${x} ${y}) rotate(${rot})">
      <ellipse rx="${r}" ry="${r * 0.68}" fill="${fill}"/>
      <path d="M${-r * 0.8} 0 C ${-r * 0.3} ${-r * 0.35}, ${r * 0.3} ${r * 0.35}, ${r * 0.8} 0" stroke="rgba(0,0,0,.45)" stroke-width="${r * 0.14}" fill="none" stroke-linecap="round"/>
    </g>`;
  }

  // Bolsa de café kraft con válvula y etiqueta del color del producto.
  function bag(p, opts = {}) {
    const id = nextId();
    const [l1, l2] = labelLines(p.name);
    const beans = opts.beans === false ? '' : [
      bean(24, 214, 9, -20, '#4a2a17'), bean(44, 226, 8, 30, '#5a3420'), bean(178, 218, 9, 60, '#4a2a17'), bean(160, 230, 7, -10, '#3b2214'),
    ].join('');
    const dims = opts.nested ? 'width="200" height="240" ' : '';
    return `<svg ${dims}viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" class="bag-svg">
      <defs>
        <linearGradient id="k${id}" x1="0" x2="1"><stop offset="0" stop-color="#d9b48b"/><stop offset=".55" stop-color="#c79c6d"/><stop offset="1" stop-color="#a87b4f"/></linearGradient>
        <linearGradient id="s${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
      </defs>
      <ellipse cx="100" cy="228" rx="78" ry="8" fill="rgba(0,0,0,.18)"/>
      <path d="M44 46 L156 46 L166 214 Q166 224 156 224 L44 224 Q34 224 34 214 Z" fill="url(#k${id})"/>
      <path d="M44 46 L156 46 L166 214 Q166 224 156 224 L44 224 Q34 224 34 214 Z" fill="url(#s${id})"/>
      <path d="M44 46 L34 214" stroke="rgba(255,255,255,.25)" stroke-width="3"/>
      <rect x="42" y="22" width="116" height="28" rx="3" fill="#b58a5d"/>
      <g stroke="rgba(0,0,0,.18)" stroke-width="2">${Array.from({ length: 13 }, (_, i) => `<line x1="${48 + i * 8.5}" y1="24" x2="${48 + i * 8.5}" y2="34"/>`).join('')}</g>
      <circle cx="100" cy="74" r="9" fill="#8c6845"/><circle cx="100" cy="74" r="4" fill="#5e4430"/>
      <rect x="50" y="96" width="100" height="100" rx="8" fill="${p.color}"/>
      <rect x="55" y="101" width="90" height="90" rx="6" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.5"/>
      <text x="100" y="122" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-weight="800" font-size="13" letter-spacing="2.5" fill="#f6d38b">CAFECITY</text>
      <line x1="72" y1="130" x2="128" y2="130" stroke="#f6d38b" stroke-width="1"/>
      <text x="100" y="149" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-weight="800" font-size="12" fill="#fff">${l1}</text>
      <text x="100" y="164" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-weight="600" font-size="11" fill="#fff">${l2}</text>
      <text x="100" y="183" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-size="7.5" letter-spacing=".4" fill="#f6d38b">${(opts.size || '250 g').toUpperCase()} · ${(p.roast || '').replace('Tueste ', '').toUpperCase()}</text>
      ${beans}
    </svg>`;
  }

  // Composición del banner: tres bolsas, una taza humeante y granos.
  function hero(products) {
    const [a, b, c] = products;
    const scatter = [
      [40, 330, 14, 20], [90, 360, 12, -30], [520, 340, 15, 45], [560, 300, 11, -15], [470, 372, 12, 70],
      [20, 60, 10, 10], [580, 70, 12, 120], [300, 380, 10, -60], [360, 365, 13, 15],
    ].map(([x, y, r, rot], i) => bean(x, y, r, rot, ['#3b2214', '#5a3420', '#4a2a17'][i % 3])).join('');
    return `<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <ellipse cx="300" cy="372" rx="250" ry="20" fill="rgba(0,0,0,.25)"/>
      <g transform="translate(60 120) scale(1.05) rotate(-6 100 120)">${bag(c, { beans: false, nested: true })}</g>
      <g transform="translate(350 120) scale(1.05) rotate(6 100 120)">${bag(b, { beans: false, nested: true })}</g>
      <g transform="translate(185 60) scale(1.35)">${bag(a, { beans: false, size: '1 kg', nested: true })}</g>
      <g transform="translate(470 262)">
        <path d="M10 20 C 8 -2, 22 -6, 18 -20 M30 18 C 28 -4, 42 -8, 38 -22" stroke="rgba(255,255,255,.55)" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M0 30 H70 V78 Q70 110 35 110 Q0 110 0 78 Z" fill="#fff"/>
        <path d="M70 44 Q96 44 92 66 Q88 84 68 84" stroke="#fff" stroke-width="8" fill="none"/>
        <ellipse cx="35" cy="32" rx="33" ry="7" fill="#4a2614"/>
        <ellipse cx="35" cy="114" rx="52" ry="8" fill="#e9ddd0"/>
      </g>
      ${scatter}
    </svg>`;
  }

  // Íconos circulares de categorías y métodos.
  const ICONS = {
    todos: () => [bean(42, 50, 14, 20, '#a8692e'), bean(68, 44, 14, -30, '#7a4a2a'), bean(56, 70, 14, 60, '#3b2214'), bean(82, 72, 13, 10, '#5b2a2a'), bean(38, 78, 12, -50, '#7a4a2a')].join(''),
    'medio-claro': () => [bean(45, 52, 15, 20, '#b0773a'), bean(75, 50, 15, -25, '#a8692e'), bean(60, 78, 15, 70, '#b9834a')].join(''),
    medio: () => [bean(45, 52, 15, 20, '#7a4a2a'), bean(75, 50, 15, -25, '#6e4124'), bean(60, 78, 15, 70, '#7f4f2e')].join(''),
    'medio-oscuro': () => [bean(45, 52, 15, 20, '#3b2214'), bean(75, 50, 15, -25, '#2e1a10'), bean(60, 78, 15, 70, '#43271a')].join(''),
    espresso: () => `<path d="M34 50 H78 V74 Q78 92 56 92 Q34 92 34 74 Z" fill="#fff"/><path d="M78 56 Q92 56 90 68 Q88 78 76 78" stroke="#fff" stroke-width="5" fill="none"/><ellipse cx="56" cy="52" rx="21" ry="5" fill="#3b2214"/><ellipse cx="56" cy="96" rx="32" ry="5" fill="#e9ddd0"/><path d="M48 40 Q45 32 50 26 M60 40 Q57 32 62 26" stroke="#f6d38b" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    filtrado: () => `<path d="M30 40 H90 L68 74 H52 Z" fill="#fff"/><path d="M38 46 L60 70 M60 46 L60 70 M82 46 L60 70" stroke="#e0c9ae" stroke-width="2"/><rect x="50" y="74" width="20" height="6" fill="#fff"/><path d="M42 84 H78 V96 Q78 100 74 100 H46 Q42 100 42 96 Z" fill="#f6d38b"/><rect x="44" y="88" width="32" height="8" fill="#5a3420"/>`,
    prensa: () => `<rect x="40" y="38" width="40" height="58" rx="4" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="3"/><rect x="42" y="60" width="36" height="34" fill="#5a3420"/><rect x="36" y="32" width="48" height="8" rx="2" fill="#fff"/><rect x="58" y="20" width="4" height="14" fill="#fff"/><circle cx="60" cy="18" r="5" fill="#f6d38b"/><path d="M80 48 Q94 48 92 64 Q90 78 80 78" stroke="#fff" stroke-width="4" fill="none"/>`,
    moka: () => `<path d="M42 60 L48 96 H72 L78 60 Z" fill="#fff"/><path d="M46 60 L50 32 H70 L74 60 Z" fill="#e9ddd0"/><rect x="40" y="56" width="40" height="7" rx="2" fill="#5a3420"/><path d="M70 36 L82 30" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M44 40 Q34 46 38 58" stroke="#3b2214" stroke-width="5" fill="none"/>`,
    envio: () => `<rect x="24" y="46" width="48" height="34" rx="3" fill="#fff"/><path d="M72 54 H88 L98 66 V80 H72 Z" fill="#f6d38b"/><circle cx="40" cy="84" r="8" fill="#3b2214"/><circle cx="84" cy="84" r="8" fill="#3b2214"/><path d="M32 56 H62 M32 64 H56" stroke="#c79c6d" stroke-width="3"/>`,
    pago: () => `<rect x="28" y="40" width="64" height="44" rx="6" fill="#fff"/><rect x="28" y="50" width="64" height="8" fill="#3b2214"/><rect x="36" y="66" width="22" height="6" rx="2" fill="#f6d38b"/><circle cx="80" cy="72" r="9" fill="#7a4a2a"/><text x="80" y="76" text-anchor="middle" font-family="Arial" font-weight="700" font-size="10" fill="#fff">S/</text>`,
    whatsapp: () => `<path d="M60 26 a32 32 0 0 0 -27 49 l-5 17 18 -5 a32 32 0 1 0 14 -61 z" fill="#fff"/><path d="M47 47 q2 -4 5 -2 l4 6 q1 3 -2 5 q3 7 10 10 q2 -3 5 -2 l6 4 q2 3 -2 5 q-8 6 -20 -4 q-10 -9 -6 -22z" fill="#25a35a"/>`,
  };

  function icon(kind, bg) {
    const fill = bg || '#5a2e0e';
    return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="58" fill="${fill}"/>
      <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(246,211,139,.55)" stroke-width="2" stroke-dasharray="4 5"/>
      ${(ICONS[kind] || ICONS.todos)()}
    </svg>`;
  }

  // Logo circular.
  function logo() {
    return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="57" fill="#fff" stroke="#5a2e0e" stroke-width="4"/>
      <circle cx="60" cy="60" r="49" fill="none" stroke="#c79c6d" stroke-width="1.5"/>
      <path d="M36 52 H78 V70 Q78 88 57 88 Q36 88 36 70 Z" fill="#6b1a17"/>
      <path d="M78 58 Q90 58 88 68 Q86 78 76 78" stroke="#6b1a17" stroke-width="5" fill="none"/>
      <ellipse cx="57" cy="53" rx="21" ry="4.5" fill="#3b2214"/>
      <path d="M48 44 Q45 36 50 30 M60 44 Q57 36 62 30" stroke="#c79c6d" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${bean(57, 71, 7, -30, '#f6d38b')}
    </svg>`;
  }

  // Patrón de granos para fondos (data URI).
  function beanPattern(color) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">${bean(30, 30, 10, 20, color)}${bean(110, 50, 9, -40, color)}${bean(70, 110, 11, 70, color)}${bean(140, 140, 8, 10, color)}${bean(20, 130, 7, -70, color)}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  window.CafecityArt = { bag, hero, icon, logo, beanPattern };
})();
