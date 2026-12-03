// Catálogo de demostración. Precios y descripciones son de ejemplo.
window.CAFECITY = {
  whatsapp: '51000000000', // número de demostración (no es real)
  // Datos de contacto de demostración: el dominio .example no existe y el número no es real.
  contacto: { correo: 'pedidos@cafecity.example', telefono: '+51000000000', telefonoTexto: '+51 000 000 000' },
  shipping: { flat: 10, freeFrom: 100 },
  grinds: [
    { id: 'grano', label: 'Grano entero' },
    { id: 'espresso', label: 'Molido para espresso' },
    { id: 'moka', label: 'Molido para moka' },
    { id: 'filtrado', label: 'Molido para filtrado (V60, Chemex)' },
    { id: 'prensa', label: 'Molido para prensa francesa' },
  ],
  products: [
    {
      id: 'villa-rica-lavado',
      name: 'Villa Rica Lavado',
      roast: 'Tueste medio',
      process: 'Lavado',
      notes: ['chocolate', 'caramelo', 'naranja'],
      description: 'Un café equilibrado y dulce, ideal para empezar el día. Funciona bien en cualquier método.',
      prices: { '250': 35, '1000': 120 },
      color: '#7a4a2a',
    },
    {
      id: 'villa-rica-honey',
      name: 'Villa Rica Honey',
      roast: 'Tueste medio-claro',
      process: 'Honey',
      notes: ['panela', 'durazno', 'miel'],
      description: 'Dulzor marcado y acidez suave. Brilla en métodos de filtrado.',
      prices: { '250': 38, '1000': 130 },
      color: '#a8692e',
    },
    {
      id: 'villa-rica-natural',
      name: 'Villa Rica Natural',
      roast: 'Tueste medio',
      process: 'Natural',
      notes: ['frutos rojos', 'cacao', 'vino'],
      description: 'Frutal e intenso, para quienes buscan algo distinto en la taza.',
      prices: { '250': 40, '1000': 138 },
      color: '#5b2a2a',
    },
    {
      id: 'blend-de-la-casa',
      name: 'Blend de la casa',
      roast: 'Tueste medio-oscuro',
      process: 'Mezcla de lotes',
      notes: ['chocolate amargo', 'nuez', 'panela'],
      description: 'Cuerpo alto y sabor clásico. Perfecto para espresso y café con leche.',
      prices: { '250': 30, '1000': 105 },
      color: '#3b2418',
    },
  ],
  districts: [
    'Ate', 'Barranco', 'Breña', 'Chorrillos', 'Jesús María', 'La Molina', 'La Victoria', 'Lince',
    'Lima (Cercado)', 'Magdalena del Mar', 'Miraflores', 'Pueblo Libre', 'San Borja', 'San Isidro',
    'San Juan de Lurigancho', 'San Luis', 'San Miguel', 'Santa Anita', 'Santiago de Surco', 'Surquillo',
  ],

  // Segmentos (equivalen a los «sectores» del sitio B2B): a quién le vende la tienda.
  // Cada uno recomienda cafés del catálogo; el número del menú se cuenta desde aquí.
  segmentos: [
    {
      id: 'hogar',
      archivo: 'hogar.html',
      nombre: 'Para tu casa',
      titulo: 'Café de especialidad para tu casa',
      eyebrow: 'Hogar',
      icono: 'filtrado',
      descripcion: 'Bolsas de 250 g y 1 kg, en grano o molidas para tu cafetera. Pides en minutos, sin registrarte, y pagas con Yape, Plin o contra entrega.',
      cifras: [
        { valor: '250 g', texto: 'la bolsa más pequeña, para probar sin gastar de más' },
        { valor: '5', texto: 'moliendas: grano, espresso, moka, filtrado y prensa' },
        { valor: 'S/ 100', texto: 'desde ese monto el envío a Lima es gratis' },
      ],
      alcance: [
        'Elige el café por su sabor: cada ficha dice el tueste, el proceso y las notas de cata.',
        'Lo molemos para tu método, o te lo enviamos en grano si tienes molino.',
        'Si no sabes cuál elegir, escríbenos por WhatsApp desde la ficha: el mensaje ya dice qué café estás mirando.',
      ],
      cafes: ['villa-rica-lavado', 'villa-rica-honey', 'villa-rica-natural', 'blend-de-la-casa'],
      camino: 'casa',
    },
    {
      id: 'cafeterias',
      archivo: 'cafeterias.html',
      nombre: 'Cafeterías y restaurantes',
      titulo: 'Café de Villa Rica para cafeterías y restaurantes',
      eyebrow: 'Cafeterías y restaurantes',
      icono: 'espresso',
      descripcion: 'Café por volumen para tu barra: bolsas de 1 kg, un blend pensado para espresso y bebidas con leche, y un pedido que se repite cada semana o cada mes.',
      cifras: [
        { valor: '1 kg', texto: 'la presentación para barra, en grano o molida' },
        { valor: '2', texto: 'cafés recomendados para espresso y para filtrados de barra' },
        { valor: '2 preguntas', texto: 'bastan en el formulario para cotizarte por volumen' },
      ],
      alcance: [
        'Blend de la casa para espresso y bebidas con leche, y Villa Rica Honey para la carta de filtrados.',
        'Pedido recurrente: indícanos tu consumo mensual y el plazo, y te cotizamos por volumen.',
        'Las consultas por volumen llegan marcadas como «[Pedido mayorista]», para responderlas primero.',
      ],
      cafes: ['blend-de-la-casa', 'villa-rica-honey'],
      camino: 'volumen',
    },
    {
      id: 'oficinas',
      archivo: 'oficinas.html',
      nombre: 'Oficinas y empresas',
      titulo: 'Café de especialidad para oficinas y regalos corporativos',
      eyebrow: 'Oficinas y empresas',
      icono: 'envio',
      descripcion: 'Café para la oficina y regalos para clientes o colaboradores: entregas en todo Lima, comprobante para tu empresa y cafés que funcionan en cafetera de filtro o de cápsula reutilizable.',
      cifras: [
        { valor: '3', texto: 'cafés recomendados para el día a día de la oficina' },
        { valor: 'Lima', texto: 'entregas en todos los distritos del catálogo' },
        { valor: 'Factura', texto: 'indícalo en la consulta y la emitimos a nombre de tu empresa' },
      ],
      alcance: [
        'Villa Rica Lavado para la cafetera de la oficina: equilibrado y fácil de tomar.',
        'Regalos corporativos con bolsas de 250 g, por cantidad.',
        'Cuéntanos cuántas personas toman café y cada cuánto: con eso basta para cotizar.',
      ],
      cafes: ['villa-rica-lavado', 'villa-rica-natural', 'blend-de-la-casa'],
      camino: 'volumen',
    },
  ],

  // Preguntas de calificación: UNA sola fuente para el formulario, el archivo
  // formulario-config.json (lo leería el servidor como lista blanca) y la hoja
  // registro-consultas.xlsx. Dos obligatorias; dos opcionales.
  calificacion: {
    tipo_cliente: { etiqueta: 'Tipo de cliente', requerido: true, opciones: [
      'Cafetería', 'Restaurante u hotel', 'Oficina o empresa', 'Tienda o distribuidor', 'Persona (regalo o evento)'] },
    volumen: { etiqueta: 'Consumo o cantidad aproximada', requerido: true, opciones: [
      'Menos de 2 kg al mes', 'De 2 a 5 kg al mes', 'De 5 a 15 kg al mes', 'Más de 15 kg al mes', 'Pedido único (regalos o evento)'] },
    uso: { etiqueta: 'Para qué lo usarán', requerido: false, opciones: [
      'Espresso y bebidas con leche', 'Filtrados (V60, Chemex)', 'Cafetera de filtro', 'Prensa o moka', 'Regalo'] },
    plazo: { etiqueta: 'Plazo', requerido: false, opciones: [
      'Esta semana', 'Este mes', 'En 1 a 3 meses', 'Solo estoy comparando'] },
  },
  // Volúmenes que ponen «[Pedido mayorista]» en el asunto (provisional: lo decide la tienda).
  prioritarios: ['De 5 a 15 kg al mes', 'Más de 15 kg al mes'],

  // Analítica sin cookies (Umami). Sin websiteId no se carga ningún script:
  // la demo solo guarda los eventos en tu navegador para el panel de métricas.
  analitica: { websiteId: '', script: 'https://cloud.umami.is/script.js', dominio: 'gadgle.github.io' },
};
