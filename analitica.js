// Analítica sin cookies, con el mismo diseño que un sitio en producción:
// - Cada enlace de WhatsApp, correo o teléfono lleva data-umami-event (el canal)
//   y data-umami-event-ubicacion (el botón). Si el script de Umami no carga, los
//   atributos no hacen nada y el enlace funciona igual.
// - El script de Umami solo se carga si hay websiteId en data.js.
// - Modo demostración: para que el panel de métricas tenga algo que mostrar, las
//   visitas y los clics se guardan SOLO en este navegador (localStorage), nunca
//   se envían a un servidor, y se borran desde /metricas.html.
(function () {
  const D = window.CAFECITY;
  const KEY = 'cafecity-metricas';
  const MAX = 500;
  const UBICACIONES = ['cabecera', 'pie', 'flotante', 'ficha', 'carrito', 'confirmacion', 'segmento', 'contacto', 'contacto-casa', 'contacto-volumen', 'formulario'];

  // Canal a partir del enlace. Cualquier otro enlace es un error de programación.
  function canalDe(href) {
    if (href.startsWith('https://wa.me/')) return 'whatsapp';
    if (href.startsWith('mailto:')) return 'correo';
    if (href.startsWith('tel:')) return 'telefono';
    throw new Error('Enlace de contacto no medible: ' + href);
  }

  // Atributos para un enlace de contacto (cadena HTML).
  function evento(href, ubicacion) {
    if (!UBICACIONES.includes(ubicacion)) throw new Error('Ubicación desconocida: ' + ubicacion);
    return `data-umami-event="${canalDe(href)}" data-umami-event-ubicacion="${ubicacion}"`;
  }

  // Nombre legible de la página, sacado del <title> sin « · Cafecity».
  function nombrePagina() {
    return document.title.split(' · ')[0].trim();
  }

  function leer() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  }
  function guardar(lista) {
    try { localStorage.setItem(KEY, JSON.stringify(lista.slice(-MAX))); } catch (e) { /* sin almacenamiento */ }
  }
  function registrar(tipo, datos) {
    const lista = leer();
    lista.push({ t: Date.now(), tipo, pagina: location.pathname.split('/').pop() || 'index.html', nombre: nombrePagina(), ...datos });
    guardar(lista);
  }
  function borrar() {
    try { localStorage.removeItem(KEY); } catch (e) { /* nada */ }
  }

  // Script real de Umami, solo con websiteId y solo en el dominio publicado.
  const cfg = D.analitica || {};
  if (cfg.websiteId) {
    const s = document.createElement('script');
    s.defer = true;
    s.src = cfg.script;
    s.dataset.websiteId = cfg.websiteId;
    s.dataset.domains = cfg.dominio;
    document.head.appendChild(s);
  }

  // Registro de la demo: una visita por carga y cada clic de contacto.
  // Se registra al terminar de cargar, cuando la página ya puso su título definitivo.
  document.addEventListener('DOMContentLoaded', () => registrar('visita', {}));
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-umami-event]');
    if (!a) return;
    registrar('evento', { evento: a.dataset.umamiEvent, ubicacion: a.dataset.umamiEventUbicacion || '' });
  }, true);

  window.CafecityAnalitica = { evento, canalDe, nombrePagina, leer, registrar, borrar, UBICACIONES };
})();
