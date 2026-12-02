// Renderizado de páginas (HTML, CSS y JavaScript sin frameworks).
(function () {
  const D = window.CAFECITY;
  const C = window.CafecityCart;
  const page = document.body.dataset.page;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Encabezado y pie ----------
  function renderChrome() {
    const header = document.getElementById('site-header');
    if (header) {
      header.innerHTML = `
        <a class="skip" href="#main">Saltar al contenido</a>
        <div class="demo-banner" role="note">Demo de portafolio: reconstrucción en 2026 del proyecto web de Cafecity (2025). No se procesan pedidos ni pagos reales.</div>
        <nav class="nav" aria-label="Principal">
          <a class="brand" href="index.html">Cafecity</a>
          <ul>
            <li><a href="index.html#cafes">Cafés</a></li>
            <li><a href="index.html#como-pedir">Cómo pedir</a></li>
            <li><a href="carrito.html" data-testid="nav-cart">Carrito <span class="badge" data-testid="cart-count" aria-live="polite">0</span></a></li>
          </ul>
        </nav>`;
    }
    const footer = document.getElementById('site-footer');
    if (footer) {
      footer.innerHTML = `<p>Café de especialidad de Villa Rica, seleccionado con parámetros SCA y tostado por su fundador.</p>
        <p>Demo desarrollada por <a href="https://gadgle.github.io/">Josué Llancari</a> · <a href="https://github.com/GADGLE/cafecity-demo">Código fuente</a></p>`;
    }
    updateCount();
  }

  function updateCount() {
    const el = document.querySelector('[data-testid="cart-count"]');
    if (el) el.textContent = C.totals().count;
  }
  document.addEventListener('cart:change', updateCount);

  // ---------- Inicio y catálogo ----------
  function productCard(p) {
    return `<article class="card" data-testid="product-card" data-id="${p.id}">
      <div class="swatch" style="background:${p.color}" aria-hidden="true"></div>
      <h3><a href="producto.html?id=${p.id}">${esc(p.name)}</a></h3>
      <p class="meta">${esc(p.roast)} · ${esc(p.process)}</p>
      <p class="notes">Notas: ${p.notes.map(esc).join(', ')}</p>
      <p class="price">Desde <strong>${C.money(p.prices['250'])}</strong> (250 g)</p>
      <a class="btn" href="producto.html?id=${p.id}">Ver café</a>
    </article>`;
  }

  function renderHome() {
    const grid = document.getElementById('catalog');
    const filter = document.getElementById('roast-filter');
    const draw = () => {
      const v = filter ? filter.value : 'todos';
      const list = D.products.filter((p) => v === 'todos' || p.roast.toLowerCase() === 'tueste ' + v);
      grid.innerHTML = list.length ? list.map(productCard).join('') : '<p data-testid="empty-filter">No hay cafés con ese tueste.</p>';
    };
    if (filter) filter.addEventListener('change', draw);
    draw();
  }

  // ---------- Ficha de producto ----------
  function renderProduct() {
    const id = new URLSearchParams(location.search).get('id');
    const p = C.product(id);
    const main = document.getElementById('product');
    if (!p) {
      main.innerHTML = '<h1>Café no encontrado</h1><p data-testid="not-found">Este café no existe. <a href="index.html#cafes">Ver todos los cafés</a>.</p>';
      document.title = 'Café no encontrado · Cafecity';
      return;
    }
    document.title = p.name + ' · Cafecity';
    main.innerHTML = `
      <div class="product">
        <div class="swatch big" style="background:${p.color}" aria-hidden="true"></div>
        <div>
          <h1 data-testid="product-name">${esc(p.name)}</h1>
          <p class="meta">${esc(p.roast)} · Proceso ${esc(p.process)} · Villa Rica, Pasco</p>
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
              <a class="btn btn-wa" data-testid="whatsapp-product" target="_blank" rel="noopener">Pedir por WhatsApp</a>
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
      const text = `Hola Cafecity, quiero ${qty} x ${p.name} ${sizeLabel} (${C.grindLabel(grind)}). Total: ${C.money(total)} + envío.`;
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
              <td><strong>${esc(l.name)}</strong><br><span class="meta">${l.sizeLabel} · ${esc(l.grindLabel)} · ${C.money(l.unit)} c/u</span></td>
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
          <a class="btn btn-wa" target="_blank" rel="noopener" data-testid="whatsapp-cart" href="${C.whatsappUrl(C.whatsappText(ls, t))}">Pedir por WhatsApp</a>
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
    ]);
    box.innerHTML = `
      <h1>¡Pedido registrado!</h1>
      <p>Tu código de pedido es <strong data-testid="order-code">${esc(order.code)}</strong>.</p>
      <p data-testid="order-total">Total: <strong>${C.money(order.totals.total)}</strong></p>
      <p data-testid="payment-help">${esc(PAY_HELP[order.customer.payment] || '')}</p>
      <a class="btn btn-wa" target="_blank" rel="noopener" data-testid="whatsapp-order" href="${C.whatsappUrl(text)}">Enviar pedido por WhatsApp</a>
      <p class="meta">Esta es una demo: no se cobra ni se envía nada.</p>`;
  }

  renderChrome();
  if (page === 'home') renderHome();
  if (page === 'product') renderProduct();
  if (page === 'cart') renderCart();
  if (page === 'checkout') renderCheckout();
  if (page === 'confirmation') renderConfirmation();
})();
