// Lógica del carrito: se guarda en el navegador (localStorage).
(function () {
  const KEY = 'cafecity-cart';
  const MAX_QTY = 20;
  const D = window.CAFECITY;

  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      const items = raw ? JSON.parse(raw) : [];
      return Array.isArray(items) ? items : [];
    } catch (e) {
      return [];
    }
  }

  function write(items) {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch (e) {
      /* almacenamiento no disponible: el carrito vive solo en esta página */
    }
    document.dispatchEvent(new CustomEvent('cart:change'));
  }

  function product(id) {
    return D.products.find((p) => p.id === id);
  }

  function grindLabel(id) {
    const g = D.grinds.find((x) => x.id === id);
    return g ? g.label : id;
  }

  function lineKey(item) {
    return item.id + '|' + item.size + '|' + item.grind;
  }

  function clampQty(q) {
    const n = Math.floor(Number(q));
    if (!Number.isFinite(n) || n < 1) return 1;
    return Math.min(n, MAX_QTY);
  }

  function add(id, size, grind, qty) {
    const p = product(id);
    if (!p || !p.prices[size]) throw new Error('Producto o presentación no válida');
    const items = read();
    const key = lineKey({ id, size, grind });
    const existing = items.find((i) => lineKey(i) === key);
    if (existing) existing.qty = clampQty(existing.qty + clampQty(qty));
    else items.push({ id, size, grind, qty: clampQty(qty) });
    write(items);
  }

  function setQty(key, qty) {
    const items = read();
    const item = items.find((i) => lineKey(i) === key);
    if (item) item.qty = clampQty(qty);
    write(items);
  }

  function remove(key) {
    write(read().filter((i) => lineKey(i) !== key));
  }

  function clear() {
    write([]);
  }

  function lines() {
    return read()
      .map((i) => {
        const p = product(i.id);
        if (!p || !p.prices[i.size]) return null;
        const unit = p.prices[i.size];
        return {
          key: lineKey(i),
          id: i.id,
          name: p.name,
          size: i.size,
          sizeLabel: i.size === '1000' ? '1 kg' : '250 g',
          grind: i.grind,
          grindLabel: grindLabel(i.grind),
          qty: i.qty,
          unit,
          total: unit * i.qty,
        };
      })
      .filter(Boolean);
  }

  function totals() {
    const ls = lines();
    const subtotal = ls.reduce((s, l) => s + l.total, 0);
    const count = ls.reduce((s, l) => s + l.qty, 0);
    const shipping = subtotal === 0 || subtotal >= D.shipping.freeFrom ? 0 : D.shipping.flat;
    return { subtotal, shipping, total: subtotal + shipping, count };
  }

  function money(n) {
    return 'S/ ' + n.toFixed(2);
  }

  function whatsappText(ls, t, extra) {
    const rows = ls.map((l) => `- ${l.qty} x ${l.name} ${l.sizeLabel} (${l.grindLabel}): ${money(l.total)}`);
    return [
      'Hola Cafecity, quiero hacer este pedido:',
      ...rows,
      `Subtotal: ${money(t.subtotal)}`,
      `Envío: ${t.shipping === 0 ? 'gratis' : money(t.shipping)}`,
      `Total: ${money(t.total)}`,
      ...(extra || []),
    ].join('\n');
  }

  function whatsappUrl(text) {
    return 'https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent(text);
  }

  window.CafecityCart = { add, setQty, remove, clear, lines, totals, money, whatsappText, whatsappUrl, product, grindLabel, MAX_QTY };
})();
