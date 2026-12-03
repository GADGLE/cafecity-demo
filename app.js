// Renderizado de páginas (HTML, CSS y JavaScript sin frameworks).
(function () {
  const D = window.CAFECITY;
  const C = window.CafecityCart;
  const page = document.body.dataset.page;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const A = window.CafecityArt;
  const ROASTS = [
    { id: 'medio-claro', label: 'Tueste medio-claro' },
    { id: 'medio', label: 'Tueste medio' },
    { id: 'medio-oscuro', label: 'Tueste medio-oscuro' },
  ];
  const ICON_SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  const ICON_CART = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4h2.2l2.3 10.2a1.6 1.6 0 0 0 1.6 1.3h8.1a1.6 1.6 0 0 0 1.6-1.2L21 8H6.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="19.5" r="1.6" fill="currentColor"/><circle cx="17" cy="19.5" r="1.6" fill="currentColor"/></svg>';
  const ICON_WA = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7a.6.6 0 0 0 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.3Z"/></svg>';

  // ---------- Canales de contacto: medidos y con la página de origen ----------
  const AN = window.CafecityAnalitica;
  const pagina = () => AN.nombrePagina();
  const waInicio = () => `Hola Cafecity, les escribo desde la página «${pagina()}» de su web.`;
  const lineaOrigen = () => `(Escribo desde la página «${pagina()}».)`;
  const mailtoDesde = (asunto, cuerpo) => `mailto:${D.contacto.correo}?subject=${encodeURIComponent(asunto || `Consulta desde la web: ${pagina()}`)}${cuerpo ? `&body=${encodeURIComponent(cuerpo)}` : ''}`;
  const telHref = () => `tel:${D.contacto.telefono}`;
  // Enlace de contacto con su evento de analítica: no se puede crear uno sin medir.
  const contactLink = (href, ubicacion, inner, attrs = '') =>
    `<a href="${esc(href)}" ${AN.evento(href, ubicacion)} ${href.startsWith('https://') ? 'target="_blank" rel="noopener"' : ''} ${attrs}>${inner}</a>`;
  const segUrl = (sg) => sg.archivo;
  const breadcrumbs = (items) => `<nav class="crumbs" aria-label="Migas de pan"><ol>${items.map(([t, h], i) => `<li>${h && i < items.length - 1 ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}</li>`).join('')}</ol></nav>`;

  // ---------- Encabezado y pie ----------
  function renderChrome() {
    const header = document.getElementById('site-header');
    const params = new URLSearchParams(location.search);
    if (header) {
      header.innerHTML = `
        <a class="skip" href="#main">Saltar al contenido</a>
        <div class="topbar"><div class="wrap topbar-in">
          <p role="note">Demo de portafolio: reconstrucción en 2026 del proyecto web de Cafecity (2025). No se procesan pedidos ni pagos reales.</p>
          <p class="topbar-contact">${contactLink(telHref(), 'cabecera', esc(D.contacto.telefonoTexto))} · ${contactLink(mailtoDesde(), 'cabecera', esc(D.contacto.correo))}</p>
        </div></div>
        <div class="header-main wrap">
          <a class="logo" href="index.html">
            ${A.logo()}
            <span class="logo-text"><span class="logo-name">Cafecity</span><span class="logo-sub">Café de especialidad</span></span>
          </a>
          <form class="search" role="search" action="index.html" data-testid="search-form">
            <label class="sr-only" for="q">Buscar cafés</label>
            <input id="q" name="q" type="search" placeholder="¿Qué café buscas? Ej.: honey, chocolate" value="${esc(params.get('q') || '')}" data-testid="search">
            <button type="submit" aria-label="Buscar">${ICON_SEARCH}</button>
          </form>
          <a class="cart-link" href="carrito.html" data-testid="nav-cart">${ICON_CART}<span class="cart-label">Carrito</span> <span class="badge" data-testid="cart-count" aria-live="polite">0</span></a>
        </div>
        <nav class="catnav" aria-label="Principal">
          <ul class="wrap">
            <li><a href="index.html#cafes">Todos los cafés</a></li>
            ${ROASTS.map((r) => `<li><a href="index.html?tueste=${r.id}#cafes" data-roast="${r.id}">${r.label}</a></li>`).join('')}
            <li class="has-sub"><details class="sub" data-testid="menu-segmentos"><summary>Para quién</summary>
              <ul>
                ${D.segmentos.map((sg) => `<li><a href="${segUrl(sg)}" ${location.pathname.endsWith(sg.archivo) ? 'aria-current="page"' : ''}><span>${esc(sg.nombre)}</span><small data-testid="seg-count">${sg.cafes.length} ${sg.cafes.length === 1 ? 'café' : 'cafés'}</small></a></li>`).join('')}
              </ul>
            </details></li>
            <li><a href="index.html#metodos">Métodos</a></li>
            <li><a href="index.html#como-pedir">Cómo pedir</a></li>
            <li><a href="contacto.html" ${page === 'contact' ? 'aria-current="page"' : ''}>Contacto</a></li>
          </ul>
        </nav>`;
      // Cierra el submenú al hacer clic fuera (sin JS sigue funcionando con <details>).
      document.addEventListener('click', (e) => {
        const d = header.querySelector('details.sub');
        if (d && d.open && !d.contains(e.target)) d.open = false;
      });
    }
    const footer = document.getElementById('site-footer');
    if (footer) {
      footer.innerHTML = `
        <div class="footer-cols wrap">
          <div class="footer-brand">
            <span class="footer-logo">${A.logo()}<strong>Cafecity</strong></span>
            <p>Café de especialidad de Villa Rica (Pasco), seleccionado con los parámetros de la SCA y tostado en pequeños lotes por su fundador.</p>
          </div>
          <div><h2>Nuestros cafés</h2><ul>
            <li><a href="index.html#cafes">Todos los cafés</a></li>
            ${ROASTS.map((r) => `<li><a href="index.html?tueste=${r.id}#cafes">${r.label}</a></li>`).join('')}
          </ul></div>
          <div><h2>Para quién</h2><ul>
            ${D.segmentos.map((sg) => `<li><a href="${segUrl(sg)}">${esc(sg.nombre)}</a></li>`).join('')}
            <li><a href="contacto.html#volumen">Pedidos por volumen</a></li>
          </ul></div>
          <div><h2>Contacto</h2><ul class="footer-contact">
            <li>${contactLink(C.whatsappUrl(waInicio()), 'pie', 'WhatsApp')}</li>
            <li>${contactLink(mailtoDesde(), 'pie', esc(D.contacto.correo))}</li>
            <li>${contactLink(telHref(), 'pie', esc(D.contacto.telefonoTexto))}</li>
            <li><a href="index.html#como-pedir">Cómo pedir y envíos</a></li>
            <li><a href="privacidad.html">Privacidad</a></li>
          </ul></div>
          <div><h2>Sobre esta demo</h2><ul>
            <li><a href="https://github.com/GADGLE/cafecity-demo">Código fuente</a></li>
            <li><a href="https://github.com/GADGLE/qa-cafecity-demo">Proyecto de QA</a></li>
            <li><a href="metricas.html">Panel de métricas</a></li>
            <li><a href="https://gadgle.github.io/">Portafolio de Josué Llancari</a></li>
          </ul></div>
        </div>
        <p class="footer-bottom">© 2026 Cafecity (demo) · Diseño y desarrollo: <a href="https://gadgle.github.io/">Josué Llancari</a></p>
        ${contactLink(C.whatsappUrl(waInicio()), 'flotante', ICON_WA, 'class="wa-float" aria-label="Escríbenos por WhatsApp"')}`;
    }
    updateCount();
  }

  function updateCount() {
    const el = document.querySelector('[data-testid="cart-count"]');
    if (el) el.textContent = C.totals().count;
  }
  document.addEventListener('cart:change', updateCount);

  // ---------- Inicio y catálogo ----------
  const BADGES = { 'villa-rica-honey': ['Nuevo', 'tag-new'], 'villa-rica-natural': ['Edición limitada', 'tag-new'], 'blend-de-la-casa': ['Top ventas', 'tag-gold'] };

  function productCard(p) {
    const b = BADGES[p.id];
    return `<article class="card" data-testid="product-card" data-id="${p.id}">
      ${b ? `<span class="tag ${b[1]}">${b[0]}</span>` : ''}
      <a class="card-img" href="producto.html?id=${p.id}" tabindex="-1" aria-hidden="true">${A.bag(p)}</a>
      <p class="card-cat">${esc(p.roast)} · ${esc(p.process)}</p>
      <h3 id="t-${p.id}"><a href="producto.html?id=${p.id}">${esc(p.name)}</a></h3>
      <p class="notes">${p.notes.map(esc).join(' · ')}</p>
      <p class="price"><strong>${C.money(p.prices['250'])}</strong> <span>250 g</span> · ${C.money(p.prices['1000'])} <span>1 kg</span></p>
      <a class="btn-outline" href="producto.html?id=${p.id}" aria-describedby="t-${p.id}">Comprar aquí</a>
    </article>`;
  }

  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  function renderHome() {
    const grid = document.getElementById('catalog');
    const filter = document.getElementById('roast-filter');
    const search = document.getElementById('q');
    const count = document.getElementById('catalog-count');
    const params = new URLSearchParams(location.search);
    if (filter && ROASTS.some((r) => r.id === params.get('tueste'))) filter.value = params.get('tueste');

    const art = document.getElementById('hero-art');
    if (art) art.innerHTML = A.hero(D.products);
    const hero = document.querySelector('.hero');
    if (hero) hero.style.setProperty('--beans', A.beanPattern('rgba(246,211,139,.10)'));

    const cats = document.getElementById('cats');
    if (cats) {
      const items = [{ id: 'todos', label: 'Todos los cafés' }, ...ROASTS, { id: 'espresso', label: 'Métodos', href: '#metodos' }, { id: 'envio', label: 'Envíos y pagos', href: '#como-pedir' }];
      cats.innerHTML = items.map((c) => `<li><a class="cat" href="${c.href || (c.id === 'todos' ? '#cafes' : `?tueste=${c.id}#cafes`)}" data-roast="${c.href ? '' : c.id}">
        <span class="cat-img">${A.icon(c.id, ['medio-claro', 'medio', 'medio-oscuro'].includes(c.id) ? '#5e1715' : '#4a240b')}</span><span class="cat-label">${esc(c.label)}</span></a></li>`).join('');
    }
    const segs = document.getElementById('segments');
    if (segs) {
      segs.innerHTML = D.segmentos.map((sg) => `<li><a class="seg-card" href="${segUrl(sg)}">
        <span class="seg-card-img">${A.icon(sg.icono, '#5e1715')}</span>
        <span class="seg-card-txt"><span class="seg-card-eyebrow">${sg.cafes.length} ${sg.cafes.length === 1 ? 'café recomendado' : 'cafés recomendados'}</span>
        <strong>${esc(sg.nombre)}</strong><span>${esc(sg.descripcion)}</span><span class="seg-card-go">${sg.camino === 'volumen' ? 'Ver opciones y cotizar' : 'Ver cafés para casa'} →</span></span></a></li>`).join('');
    }
    const methods = document.getElementById('methods');
    if (methods) {
      methods.innerHTML = [
        ['espresso', 'Espresso', 'Blend de la casa', 'Molido para espresso', 'Cuerpo alto y crema densa; también para café con leche.'],
        ['filtrado', 'V60 y Chemex', 'Villa Rica Honey', 'Molido para filtrado', 'Taza limpia y dulce, con la acidez suave del proceso honey.'],
        ['prensa', 'Prensa francesa', 'Villa Rica Natural', 'Molido para prensa', 'Molienda gruesa y 4 minutos de infusión para resaltar lo frutal.'],
        ['moka', 'Moka italiana', 'Villa Rica Lavado', 'Molido para moka', 'Equilibrado y achocolatado; el clásico de casa.'],
      ].map(([k, t, coffee, grind, txt]) => `<article class="method">
        <span class="method-img">${A.icon(k, '#5e1715')}</span>
        <h3>${t}</h3><p>${txt}</p>
        <p class="method-tip"><strong>Recomendado:</strong> ${coffee}, ${grind.toLowerCase()}.</p>
      </article>`).join('');
    }

    const draw = () => {
      const v = filter ? filter.value : 'todos';
      const q = search ? norm(search.value.trim()) : '';
      const list = D.products.filter((p) => (v === 'todos' || p.roast.toLowerCase() === 'tueste ' + v)
        && (!q || norm([p.name, p.process, p.roast, ...p.notes].join(' ')).includes(q)));
      grid.innerHTML = list.length ? list.map(productCard).join('') : '<p class="empty" data-testid="empty-filter">No hay cafés con ese filtro. Prueba con otro tueste o búsqueda.</p>';
      if (count) count.textContent = `${list.length} ${list.length === 1 ? 'café' : 'cafés'}`;
      document.querySelectorAll('[data-roast]').forEach((a) => a.classList.toggle('active', a.dataset.roast === v || (v === 'todos' && a.dataset.roast === 'todos')));
    };
    if (filter) filter.addEventListener('change', draw);
    if (search) {
      search.addEventListener('input', draw);
      search.form.addEventListener('submit', (e) => { e.preventDefault(); draw(); document.getElementById('cafes').scrollIntoView({ behavior: 'smooth' }); });
    }
    // Las categorías y el menú filtran sin recargar la página.
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-roast]');
      if (!a || !a.dataset.roast || !filter) return;
      e.preventDefault();
      filter.value = a.dataset.roast === 'todos' ? 'todos' : a.dataset.roast;
      draw();
      history.replaceState(null, '', a.dataset.roast === 'todos' ? 'index.html#cafes' : `index.html?tueste=${a.dataset.roast}#cafes`);
      document.getElementById('cafes').scrollIntoView({ behavior: 'smooth' });
    });
    draw();
  }

  // ---------- Ficha de producto ----------
  function renderProduct() {
    const id = new URLSearchParams(location.search).get('id');
    const p = C.product(id);
    const main = document.getElementById('product');
    if (!p) {
      main.innerHTML = breadcrumbs([['Inicio', 'index.html'], ['Cafés', 'index.html#cafes'], ['No encontrado']]) + '<h1>Café no encontrado</h1><p data-testid="not-found">Este café no existe. <a href="index.html#cafes">Ver todos los cafés</a>.</p>';
      document.title = 'Café no encontrado · Cafecity';
      return;
    }
    document.title = p.name + ' · Cafecity';
    main.innerHTML = `
      ${breadcrumbs([['Inicio', 'index.html'], ['Cafés', 'index.html#cafes'], [p.name]])}
      <div class="product">
        <div class="product-img">${BADGES[p.id] ? `<span class="tag ${BADGES[p.id][1]}">${BADGES[p.id][0]}</span>` : ''}${A.bag(p)}</div>
        <div class="product-info">
          <p class="card-cat">${esc(p.roast)} · Proceso ${esc(p.process)}</p>
          <h1 data-testid="product-name">${esc(p.name)}</h1>
          <p class="meta">Origen: Villa Rica, Pasco · 1,500 m s. n. m.</p>
          <p>${esc(p.description)}</p>
          <p class="notes">Notas de cata: ${p.notes.map(esc).join(', ')}</p>
          <form id="add-form" novalidate>
            <fieldset>
              <legend>Presentación</legend>
              <label><input type="radio" name="size" value="250" checked data-testid="size-250"> 250 g — ${C.money(p.prices['250'])}</label>
              <label><input type="radio" name="size" value="1000" data-testid="size-1000"> 1 kg — ${C.money(p.prices['1000'])}</label>
            </fieldset>
            <label for="grind">Molienda</label>
            <select id="grind" name="grind" data-testid="grind">
              ${D.grinds.map((g) => `<option value="${g.id}">${esc(g.label)}</option>`).join('')}
            </select>
            <label for="qty">Cantidad</label>
            <input id="qty" name="qty" type="number" min="1" max="${C.MAX_QTY}" value="1" inputmode="numeric" data-testid="qty">
            <p class="price">Precio: <strong data-testid="line-price">${C.money(p.prices['250'])}</strong></p>
            <div class="actions">
              <button type="submit" class="btn" data-testid="add-to-cart">Añadir al carrito</button>
              <a class="btn btn-wa" data-testid="whatsapp-product" target="_blank" rel="noopener" data-umami-event="whatsapp" data-umami-event-ubicacion="ficha">Pedir por WhatsApp</a>
            </div>
            <p class="status" role="status" aria-live="polite" data-testid="add-status"></p>
          </form>
        </div>
      </div>`;

    const form = document.getElementById('add-form');
    const wa = form.querySelector('[data-testid="whatsapp-product"]');
    const priceEl = form.querySelector('[data-testid="line-price"]');
    // Cantidad válida: entero entre 1 y MAX_QTY (corrige BUG-01 y BUG-02 del proyecto de QA).
    const readQty = () => {
      const raw = String(form.qty.value).trim();
      const n = Number(raw);
      return raw !== '' && Number.isInteger(n) && n >= 1 && n <= C.MAX_QTY ? n : null;
    };
    const sync = () => {
      const size = form.size.value;
      const grind = form.grind.value;
      const qty = readQty();
      if (qty === null) {
        priceEl.textContent = '—';
        wa.removeAttribute('href');
        wa.setAttribute('aria-disabled', 'true');
        return;
      }
      const total = p.prices[size] * qty;
      priceEl.textContent = C.money(total);
      const sizeLabel = size === '1000' ? '1 kg' : '250 g';
      const text = `Hola Cafecity, quiero ${qty} x ${p.name} ${sizeLabel} (${C.grindLabel(grind)}). Total: ${C.money(total)} + envío.\n${lineaOrigen()}`;
      wa.href = C.whatsappUrl(text);
      wa.removeAttribute('aria-disabled');
    };
    form.addEventListener('input', sync);
    form.addEventListener('change', sync);
    sync();
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const qty = readQty();
      const status = form.querySelector('[data-testid="add-status"]');
      if (qty === null) {
        status.textContent = `Ingresa una cantidad entre 1 y ${C.MAX_QTY}.`;
        status.classList.add('error');
        form.qty.focus();
        return;
      }
      C.add(p.id, form.size.value, form.grind.value, qty);
      status.classList.remove('error');
      status.textContent = 'Añadido al carrito.';
    });
  }

  // ---------- Carrito ----------
  function renderCart() {
    const box = document.getElementById('cart');
    const draw = () => {
      const ls = C.lines();
      const t = C.totals();
      if (!ls.length) {
        box.innerHTML = '<p data-testid="cart-empty">Tu carrito está vacío. <a href="index.html#cafes">Ver cafés</a></p>';
        return;
      }
      box.innerHTML = `
        <table class="cart-table">
          <caption class="sr-only">Productos en tu carrito</caption>
          <thead><tr><th scope="col">Café</th><th scope="col">Cantidad</th><th scope="col">Subtotal</th><th scope="col"><span class="sr-only">Quitar</span></th></tr></thead>
          <tbody>
          ${ls.map((l) => `<tr data-testid="cart-line" data-key="${esc(l.key)}">
              <td class="cart-prod"><span class="thumb">${A.bag(C.product(l.id) || D.products[0], { beans: false })}</span><span><strong>${esc(l.name)}</strong><br><span class="meta">${l.sizeLabel} · ${esc(l.grindLabel)} · ${C.money(l.unit)} c/u</span></span></td>
              <td><label class="sr-only" for="q-${esc(l.key)}">Cantidad de ${esc(l.name)}</label>
                <input id="q-${esc(l.key)}" type="number" min="1" max="${C.MAX_QTY}" value="${l.qty}" data-testid="line-qty" data-key="${esc(l.key)}"></td>
              <td data-testid="line-total">${C.money(l.total)}</td>
              <td><button type="button" class="link" data-testid="line-remove" data-key="${esc(l.key)}">Quitar</button></td>
            </tr>`).join('')}
          </tbody>
        </table>
        <dl class="totals">
          <dt>Subtotal</dt><dd data-testid="subtotal">${C.money(t.subtotal)}</dd>
          <dt>Envío (Lima)</dt><dd data-testid="shipping">${t.shipping === 0 ? 'Gratis' : C.money(t.shipping)}</dd>
          <dt>Total</dt><dd data-testid="total"><strong>${C.money(t.total)}</strong></dd>
        </dl>
        <p class="meta">Envío gratis en compras desde ${C.money(D.shipping.freeFrom)}. Solo despachamos dentro de Lima.</p>
        <div class="actions">
          <a class="btn" href="checkout.html" data-testid="go-checkout">Comprar sin registrarme</a>
          ${contactLink(C.whatsappUrl(C.whatsappText(ls, t, [lineaOrigen()])), 'carrito', 'Pedir por WhatsApp', 'class="btn btn-wa" data-testid="whatsapp-cart"')}
        </div>`;
    };
    box.addEventListener('change', (e) => {
      if (e.target.matches('[data-testid="line-qty"]')) C.setQty(e.target.dataset.key, e.target.value);
    });
    box.addEventListener('click', (e) => {
      if (e.target.matches('[data-testid="line-remove"]')) C.remove(e.target.dataset.key);
    });
    document.addEventListener('cart:change', draw);
    draw();
  }

  // ---------- Checkout como invitado ----------
  const RULES = {
    name: (v) => (v.trim().length >= 3 ? '' : 'Escribe tu nombre completo.'),
    phone: (v) => (/^9\d{8}$/.test(v.replace(/\s/g, '')) ? '' : 'Ingresa un celular peruano de 9 dígitos que empiece con 9.'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Ingresa un correo válido para enviarte la boleta.'),
    district: (v) => (D.districts.includes(v) ? '' : 'Elige tu distrito (solo Lima).'),
    address: (v) => (v.trim().length >= 6 ? '' : 'Escribe la dirección de entrega.'),
    payment: (v) => (['yape', 'plin', 'transferencia', 'contraentrega'].includes(v) ? '' : 'Elige un método de pago.'),
  };

  function renderCheckout() {
    const box = document.getElementById('checkout');
    const ls = C.lines();
    if (!ls.length) {
      box.innerHTML = '<p data-testid="checkout-empty">No hay productos para pagar. <a href="index.html#cafes">Ver cafés</a></p>';
      return;
    }
    const t = C.totals();
    box.innerHTML = `
      <form id="checkout-form" novalidate data-testid="checkout-form">
        <p>Sin crear cuenta: solo necesitamos estos datos para entregarte tu pedido.</p>
        <div class="field"><label for="name">Nombre completo</label>
          <input id="name" name="name" autocomplete="name" data-testid="f-name" aria-describedby="e-name"><p id="e-name" class="error" data-testid="e-name"></p></div>
        <div class="field"><label for="phone">Celular (WhatsApp)</label>
          <input id="phone" name="phone" inputmode="tel" autocomplete="tel" placeholder="9XXXXXXXX" data-testid="f-phone" aria-describedby="e-phone"><p id="e-phone" class="error" data-testid="e-phone"></p></div>
        <div class="field"><label for="email">Correo (para tu boleta)</label>
          <input id="email" name="email" type="email" autocomplete="email" data-testid="f-email" aria-describedby="e-email"><p id="e-email" class="error" data-testid="e-email"></p></div>
        <div class="field"><label for="district">Distrito</label>
          <select id="district" name="district" data-testid="f-district" aria-describedby="e-district">
            <option value="">Elige tu distrito</option>
            ${D.districts.map((d) => `<option>${esc(d)}</option>`).join('')}
          </select><p id="e-district" class="error" data-testid="e-district"></p></div>
        <div class="field"><label for="address">Dirección de entrega</label>
          <input id="address" name="address" autocomplete="street-address" data-testid="f-address" aria-describedby="e-address"><p id="e-address" class="error" data-testid="e-address"></p></div>
        <fieldset class="field" aria-describedby="e-payment"><legend>Método de pago</legend>
          <label><input type="radio" name="payment" value="yape" data-testid="pay-yape"> Yape</label>
          <label><input type="radio" name="payment" value="plin" data-testid="pay-plin"> Plin</label>
          <label><input type="radio" name="payment" value="transferencia" data-testid="pay-transfer"> Transferencia bancaria</label>
          <label><input type="radio" name="payment" value="contraentrega" data-testid="pay-cod"> Pago contra entrega</label>
          <p id="e-payment" class="error" data-testid="e-payment"></p>
        </fieldset>
        <dl class="totals">
          <dt>Subtotal</dt><dd>${C.money(t.subtotal)}</dd>
          <dt>Envío</dt><dd>${t.shipping === 0 ? 'Gratis' : C.money(t.shipping)}</dd>
          <dt>Total a pagar</dt><dd data-testid="checkout-total"><strong>${C.money(t.total)}</strong></dd>
        </dl>
        <button type="submit" class="btn" data-testid="place-order">Confirmar pedido</button>
      </form>`;

    const form = document.getElementById('checkout-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      let firstBad = null;
      for (const [field, rule] of Object.entries(RULES)) {
        const msg = rule(data[field] || '');
        const el = form.querySelector('#e-' + field);
        el.textContent = msg;
        const input = form.querySelector(`[name="${field}"]`);
        if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
        if (msg && !firstBad) firstBad = input;
      }
      if (firstBad) {
        firstBad.focus();
        return;
      }
      const code = 'CAF-' + Date.now().toString(36).toUpperCase().slice(-6);
      const order = { code, customer: data, lines: C.lines(), totals: C.totals() };
      try {
        sessionStorage.setItem('cafecity-last-order', JSON.stringify(order));
      } catch (err) { /* sin almacenamiento */ }
      C.clear();
      location.href = 'confirmacion.html';
    });
  }

  // ---------- Confirmación ----------
  const PAY_HELP = {
    yape: 'Yapea el total al número de la tienda e incluye tu código de pedido en el mensaje. Envíanos la captura por WhatsApp.',
    plin: 'Paga con Plin al número de la tienda e incluye tu código de pedido. Envíanos la captura por WhatsApp.',
    transferencia: 'Transfiere el total a la cuenta de la tienda (CCI de demostración) con tu código de pedido como concepto.',
    contraentrega: 'Pagas al recibir tu pedido, en efectivo, Yape o Plin.',
  };

  function renderConfirmation() {
    const box = document.getElementById('confirmation');
    let order = null;
    try {
      order = JSON.parse(sessionStorage.getItem('cafecity-last-order'));
    } catch (e) { order = null; }
    if (!order) {
      box.innerHTML = '<p data-testid="no-order">No encontramos un pedido reciente. <a href="index.html#cafes">Ver cafés</a></p>';
      return;
    }
    const text = C.whatsappText(order.lines, order.totals, [
      `Código: ${order.code}`,
      `Nombre: ${order.customer.name}`,
      `Entrega: ${order.customer.address}, ${order.customer.district}`,
      `Pago: ${order.customer.payment}`,
      lineaOrigen(),
    ]);
    box.innerHTML = `
      <h1>¡Pedido registrado!</h1>
      <p>Tu código de pedido es <strong data-testid="order-code">${esc(order.code)}</strong>.</p>
      <p data-testid="order-total">Total: <strong>${C.money(order.totals.total)}</strong></p>
      <p data-testid="payment-help">${esc(PAY_HELP[order.customer.payment] || '')}</p>
      ${contactLink(C.whatsappUrl(text), 'confirmacion', 'Enviar pedido por WhatsApp', 'class="btn btn-wa" data-testid="whatsapp-order"')}
      <p class="meta">Esta es una demo: no se cobra ni se envía nada.</p>`;
  }

  // ---------- Dos caminos de contacto (reutilizado en segmentos y contacto) ----------
  function dosCaminos(desde) {
    return `<div class="paths">
      <article class="path" data-testid="path-casa">
        <span class="path-img">${A.icon('filtrado', '#4a240b')}</span>
        <h3>Para tu casa</h3>
        <p>Elige tu café, compra sin registrarte y paga con Yape, Plin o contra entrega. Si tienes dudas, escríbenos: el mensaje ya dice desde qué página nos escribes.</p>
        <div class="actions"><a class="btn" href="index.html#cafes">Ver los cafés</a>
        ${contactLink(C.whatsappUrl(waInicio()), page === 'contact' ? 'contacto-casa' : 'segmento', 'Escribir por WhatsApp', 'class="btn btn-wa"')}</div>
      </article>
      <article class="path path-volumen" data-testid="path-volumen">
        <span class="path-img">${A.icon('espresso', '#5e1715')}</span>
        <h3>Por volumen: cafetería, restaurante u oficina</h3>
        <p>Cuéntanos tu consumo aproximado y para qué lo usarás. Con dos respuestas te cotizamos; los pedidos grandes se atienden primero.</p>
        <div class="actions"><a class="btn btn-gold" href="contacto.html?desde=${encodeURIComponent(desde)}#volumen" data-umami-event="ir-formulario">Pedir una cotización</a></div>
      </article>
    </div>`;
  }

  // ---------- Página de segmento (equivale a la página de sector) ----------
  function renderSegment() {
    const sg = D.segmentos.find((x) => x.id === document.body.dataset.segment);
    const main = document.getElementById('segment');
    if (!sg || !main) return;
    const cafes = sg.cafes.map((id) => C.product(id)).filter(Boolean);
    main.innerHTML = `
      <section class="seg-hero">
        <div class="wrap seg-hero-in">
          <div>
            ${breadcrumbs([['Inicio', 'index.html'], ['Para quién', null], [sg.nombre]])}
            <p class="hero-kicker">${esc(sg.eyebrow)}</p>
            <h1>${esc(sg.titulo)}</h1>
            <p class="hero-text">${esc(sg.descripcion)}</p>
            <div class="hero-actions">
              ${sg.camino === 'volumen'
                ? `<a class="btn btn-gold" href="contacto.html?desde=${encodeURIComponent(sg.nombre)}#volumen" data-umami-event="ir-formulario">Pedir una cotización</a>`
                : '<a class="btn btn-gold" href="#cafes-segmento">Ver los cafés</a>'}
              ${contactLink(C.whatsappUrl(waInicio()), 'segmento', 'Escribir por WhatsApp', 'class="btn btn-ghost"')}
            </div>
          </div>
          <div class="seg-hero-art" aria-hidden="true">${A.icon(sg.icono, '#5e1715')}</div>
        </div>
      </section>
      <nav class="seg-selector wrap" aria-label="Otros segmentos" data-testid="seg-selector">
        ${D.segmentos.map((o) => `<a href="${segUrl(o)}" ${o.id === sg.id ? 'aria-current="page"' : ''}>${A.icon(o.icono, o.id === sg.id ? '#5e1715' : '#4a240b')}<span>${esc(o.nombre)}</span></a>`).join('')}
      </nav>
      <section class="wrap seg-figures" aria-label="En cifras">
        <ul class="figures">${sg.cifras.map((c) => `<li><strong>${esc(c.valor)}</strong><span>${esc(c.texto)}</span></li>`).join('')}</ul>
        <p class="src">Fuente: catálogo y condiciones de esta demo (data.js). Sin clientes reales ni testimonios inventados.</p>
      </section>
      <section class="wrap seg-scope" aria-labelledby="que-ofrecemos">
        <div>
          <h2 id="que-ofrecemos" class="section-title">Qué ofrecemos</h2>
          <ul class="checklist">${sg.alcance.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>
        <aside class="related" aria-label="Relacionado">
          <h2>Relacionado</h2>
          <ul>
            <li><a href="index.html#metodos">Qué café para cada método</a></li>
            <li><a href="index.html#como-pedir">Envíos, pagos y cómo pedir</a></li>
            <li><a href="contacto.html?desde=${encodeURIComponent(sg.nombre)}#volumen">Pedidos por volumen</a></li>
          </ul>
        </aside>
      </section>
      <section id="cafes-segmento" aria-labelledby="cafes-seg-t">
        <h2 class="band" id="cafes-seg-t">Cafés recomendados</h2>
        <div class="wrap"><div class="grid">${cafes.map(productCard).join('')}</div></div>
      </section>
      <section aria-labelledby="caminos-t">
        <h2 class="band" id="caminos-t">¿Cómo quieres pedir?</h2>
        <div class="wrap">${dosCaminos(sg.nombre)}</div>
      </section>`;
  }

  // ---------- Contacto con dos caminos y formulario calificado ----------
  const LEAD_RULES = {
    nombre: (v) => (v.trim().length >= 3 ? '' : 'Escribe tu nombre.'),
    correo: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Ingresa un correo válido para responderte.'),
    celular: (v) => (/^9\d{8}$/.test(v.replace(/\s/g, '')) ? '' : 'Ingresa un celular peruano de 9 dígitos que empiece con 9.'),
  };
  Object.entries(D.calificacion).forEach(([k, q]) => {
    LEAD_RULES[k] = (v) => (v === '' ? (q.requerido ? `Elige una opción en «${q.etiqueta}».` : '') : (q.opciones.includes(v) ? '' : 'Opción no válida.'));
  });

  function renderContact() {
    const main = document.getElementById('contact');
    if (!main) return;
    const params = new URLSearchParams(location.search);
    const desde = (params.get('desde') || '').slice(0, 80) || 'Contacto';
    const field = (k, q) => `<div class="field"><label for="f-${k}">${esc(q.etiqueta)}${q.requerido ? ' <span class="req">(obligatorio)</span>' : ' <span class="opt">(opcional)</span>'}</label>
      <select id="f-${k}" name="${k}" data-testid="lead-${k}" aria-describedby="e-${k}" ${q.requerido ? 'aria-required="true"' : ''}>
        <option value="">Elige una opción</option>${q.opciones.map((o) => `<option>${esc(o)}</option>`).join('')}
      </select><p id="e-${k}" class="error" data-testid="e-lead-${k}"></p></div>`;
    main.innerHTML = `
      ${breadcrumbs([['Inicio', 'index.html'], ['Contacto']])}
      <h1>Contacto</h1>
      <p class="lead">Dos caminos, según lo que necesites. Ningún pedido es demasiado pequeño: solo lo atendemos por el canal más rápido para cada caso.</p>
      ${dosCaminos(desde)}
      <section class="lead-box" id="volumen" aria-labelledby="volumen-t">
        <div class="lead-intro">
          <h2 id="volumen-t" class="section-title">Cotización por volumen</h2>
          <p>Solo dos preguntas son obligatorias: el tipo de cliente y el consumo. Con eso sabemos si es un pedido para barra, para oficina o un regalo.</p>
          <ul class="contact-list">
            <li><strong>WhatsApp:</strong> ${contactLink(C.whatsappUrl(waInicio()), 'contacto', 'escríbenos')}</li>
            <li><strong>Correo:</strong> ${contactLink(mailtoDesde(), 'contacto', esc(D.contacto.correo))}</li>
            <li><strong>Teléfono:</strong> ${contactLink(telHref(), 'contacto', esc(D.contacto.telefonoTexto))}</li>
          </ul>
          <p class="meta">Escribes desde: <strong data-testid="lead-origen">${esc(desde)}</strong></p>
        </div>
        <form id="lead-form" novalidate data-testid="lead-form">
          <div class="field"><label for="f-nombre">Nombre</label><input id="f-nombre" name="nombre" autocomplete="name" data-testid="lead-nombre" aria-describedby="e-nombre"><p id="e-nombre" class="error" data-testid="e-lead-nombre"></p></div>
          <div class="field"><label for="f-empresa">Empresa o negocio <span class="opt">(opcional)</span></label><input id="f-empresa" name="empresa" autocomplete="organization" data-testid="lead-empresa"></div>
          <div class="field-row">
            <div class="field"><label for="f-correo">Correo</label><input id="f-correo" name="correo" type="email" autocomplete="email" data-testid="lead-correo" aria-describedby="e-correo"><p id="e-correo" class="error" data-testid="e-lead-correo"></p></div>
            <div class="field"><label for="f-celular">Celular</label><input id="f-celular" name="celular" inputmode="tel" autocomplete="tel" placeholder="9XXXXXXXX" data-testid="lead-celular" aria-describedby="e-celular"><p id="e-celular" class="error" data-testid="e-lead-celular"></p></div>
          </div>
          <div class="field-row">${Object.entries(D.calificacion).map(([k, q]) => field(k, q)).join('')}</div>
          <div class="field"><label for="f-mensaje">Mensaje <span class="opt">(opcional)</span></label><textarea id="f-mensaje" name="mensaje" rows="3" data-testid="lead-mensaje"></textarea></div>
          <input type="hidden" name="origen" value="${esc(desde)}">
          <button type="submit" class="btn" data-testid="lead-submit">Preparar mi consulta</button>
          <p class="meta">Al enviar aceptas el <a href="privacidad.html">aviso de privacidad</a>. Esta demo no guarda tu nombre, correo ni celular.</p>
        </form>
        <div id="lead-result" class="lead-result" data-testid="lead-result" hidden tabindex="-1"></div>
      </section>`;

    const form = document.getElementById('lead-form');
    const result = document.getElementById('lead-result');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      let firstBad = null;
      for (const [k, rule] of Object.entries(LEAD_RULES)) {
        const msg = rule(data[k] || '');
        const el = form.querySelector('#e-' + k);
        if (el) el.textContent = msg;
        const input = form.querySelector(`[name="${k}"]`);
        if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
        if (msg && !firstBad) firstBad = input;
      }
      if (firstBad) { firstBad.focus(); return; }
      const mayorista = D.prioritarios.includes(data.volumen);
      const asunto = `${mayorista ? '[Pedido mayorista] ' : ''}Consulta desde la web: ${data.origen}`;
      const cuerpo = [
        `Nombre: ${data.nombre}`, data.empresa ? `Empresa: ${data.empresa}` : null,
        `Correo: ${data.correo}`, `Celular: ${data.celular}`,
        ...Object.entries(D.calificacion).map(([k, q]) => `${q.etiqueta}: ${data[k] || 'no indicado'}`),
        data.mensaje ? `Mensaje: ${data.mensaje}` : null, `Página de origen: ${data.origen}`,
      ].filter(Boolean).join('\n');
      // Solo se guardan las respuestas de calificación (sin datos personales) para el panel.
      try {
        const k = 'cafecity-solicitudes';
        const lista = JSON.parse(localStorage.getItem(k) || '[]');
        lista.push({ fecha: new Date().toISOString().slice(0, 10), ...Object.fromEntries(Object.keys(D.calificacion).map((c) => [c, data[c] || ''])), origen: data.origen, mayorista });
        localStorage.setItem(k, JSON.stringify(lista.slice(-200)));
      } catch (err) { /* sin almacenamiento */ }
      AN.registrar('solicitud', { mayorista });
      result.hidden = false;
      result.innerHTML = `
        <h3>Tu consulta está lista</h3>
        <p>${mayorista ? 'Por el volumen que indicaste, llegará marcada como <strong>pedido mayorista</strong> para responderla primero.' : 'La responderemos por el canal que prefieras.'}</p>
        <dl class="mail-preview"><dt>Asunto</dt><dd data-testid="lead-subject">${esc(asunto)}</dd><dt>Mensaje</dt><dd><pre>${esc(cuerpo)}</pre></dd></dl>
        <div class="actions">
          ${contactLink(mailtoDesde(asunto, cuerpo), 'formulario', 'Enviar por correo', 'class="btn" data-testid="lead-mailto"')}
          ${contactLink(C.whatsappUrl(`${asunto}\n${cuerpo}`), 'formulario', 'Enviar por WhatsApp', 'class="btn btn-wa" data-testid="lead-whatsapp"')}
        </div>
        <p class="meta">En producción, el formulario se envía al servidor: valida cada opción contra <a href="formulario-config.json">formulario-config.json</a> (la misma lista de este formulario) y guarda una fila en un CSV fuera de la carpeta pública.</p>`;
      result.focus();
    });
  }

  // ---------- Panel de métricas de la demo ----------
  function renderMetrics() {
    const main = document.getElementById('metrics');
    if (!main) return;
    const ev = AN.leer();
    let sol = [];
    try { sol = JSON.parse(localStorage.getItem('cafecity-solicitudes') || '[]'); } catch (e) { sol = []; }
    const visitas = ev.filter((x) => x.tipo === 'visita');
    const clics = ev.filter((x) => x.tipo === 'evento');
    const contar = (lista, f) => lista.reduce((m, x) => { const k = f(x) || 'sin dato'; m[k] = (m[k] || 0) + 1; return m; }, {});
    const tabla = (titulo, obj, testid) => {
      const filas = Object.entries(obj).sort((a, b) => b[1] - a[1]);
      const max = Math.max(1, ...filas.map((f) => f[1]));
      return `<section class="panel" data-testid="${testid}"><h2>${titulo}</h2>${filas.length ? `<table class="m-table"><tbody>${filas.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td><span class="m-bar"><i style="width:${(v / max) * 100}%"></i></span></td><td class="num">${v}</td></tr>`).join('')}</tbody></table>` : '<p class="meta">Sin datos todavía.</p>'}</section>`;
    };
    const mayoristas = sol.filter((x) => x.mayorista).length;
    main.innerHTML = `
      ${breadcrumbs([['Inicio', 'index.html'], ['Panel de métricas']])}
      <h1>Panel de métricas</h1>
      <p class="lead">Así se mide el embudo de punta a punta: visitas, clics en cada canal de contacto, consultas calificadas y, en producción, su resultado (cotizada, ganada o perdida).</p>
      <p class="note-box"><strong>Solo tu navegador.</strong> En esta demo los datos se guardan en tu propio navegador, no se envían a ningún servidor y se borran con el botón de abajo. En producción vendrían de Umami (sin cookies), del CSV del formulario y del registro de consultas, cruzados en un informe mensual.</p>
      <ul class="kpis">
        <li><strong data-testid="m-visitas">${visitas.length}</strong><span>visitas</span></li>
        <li><strong data-testid="m-clics">${clics.length}</strong><span>clics de contacto</span></li>
        <li><strong data-testid="m-solicitudes">${sol.length}</strong><span>consultas por volumen</span></li>
        <li><strong data-testid="m-mayoristas">${mayoristas}</strong><span>marcadas «[Pedido mayorista]»</span></li>
      </ul>
      <div class="panels">
        ${tabla('Clics por canal', contar(clics, (x) => x.evento), 'm-canal')}
        ${tabla('Clics por ubicación del botón', contar(clics, (x) => x.ubicacion), 'm-ubicacion')}
        ${tabla('Clics por página', contar(clics, (x) => x.nombre), 'm-pagina')}
        ${tabla('Visitas por página', contar(visitas, (x) => x.nombre), 'm-visitas-pagina')}
      </div>
      <section class="panel"><h2>Consultas por volumen (sin datos personales)</h2>
        ${sol.length ? `<div class="table-scroll"><table class="m-table full"><thead><tr><th scope="col">Fecha</th>${Object.values(D.calificacion).map((q) => `<th scope="col">${esc(q.etiqueta)}</th>`).join('')}<th scope="col">Página de origen</th><th scope="col">Prioridad</th></tr></thead>
        <tbody>${sol.map((x) => `<tr><td>${esc(x.fecha)}</td>${Object.keys(D.calificacion).map((k) => `<td>${esc(x[k] || '—')}</td>`).join('')}<td>${esc(x.origen)}</td><td>${x.mayorista ? 'Mayorista' : 'Normal'}</td></tr>`).join('')}</tbody></table></div>` : '<p class="meta">Todavía no hay consultas. Prueba el <a href="contacto.html#volumen">formulario de cotización</a>.</p>'}
      </section>
      <section class="panel downloads"><h2>Descargas</h2>
        <ul>
          <li><a href="registro-consultas.xlsx" download>Plantilla del registro de consultas (Excel)</a>: la llena la tienda, con las mismas listas del formulario, y calcula cuántas consultas se cotizaron y se ganaron.</li>
          <li><a href="formulario-config.json">formulario-config.json</a>: las listas del formulario exportadas desde data.js; el servidor las usaría como lista blanca.</li>
          <li><button type="button" class="link" data-testid="m-csv" ${sol.length ? '' : 'disabled'}>Descargar las consultas en CSV</button></li>
        </ul>
        <button type="button" class="btn btn-ghost-dark" data-testid="metrics-clear">Borrar mis datos de la demo</button>
      </section>`;
    main.querySelector('[data-testid="metrics-clear"]').addEventListener('click', () => {
      AN.borrar();
      try { localStorage.removeItem('cafecity-solicitudes'); } catch (e) { /* nada */ }
      renderMetrics();
    });
    const csv = main.querySelector('[data-testid="m-csv"]');
    csv.addEventListener('click', () => {
      const cols = ['fecha', ...Object.keys(D.calificacion), 'origen', 'mayorista'];
      const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const txt = [cols.join(','), ...sol.map((x) => cols.map((c) => q(x[c])).join(','))].join('\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['﻿' + txt], { type: 'text/csv' }));
      a.download = 'consultas-cafecity.csv';
      a.click();
    });
  }

  // ---------- Privacidad: el texto refleja la configuración real ----------
  function renderPrivacy() {
    const el = document.getElementById('estado-analitica');
    if (el) el.textContent = D.analitica.websiteId
      ? `Este sitio carga el script de Umami Cloud solo en ${D.analitica.dominio}.`
      : 'Hoy esta demo no carga ningún script de analítica de terceros: no hay websiteId configurado.';
  }

  renderChrome();
  if (page === 'home') renderHome();
  if (page === 'product') renderProduct();
  if (page === 'cart') renderCart();
  if (page === 'checkout') renderCheckout();
  if (page === 'confirmation') renderConfirmation();
  if (page === 'segment') renderSegment();
  if (page === 'contact') renderContact();
  if (page === 'metrics') renderMetrics();
  if (page === 'privacy') renderPrivacy();
})();
