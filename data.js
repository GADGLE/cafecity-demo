// Catálogo de demostración. Precios y descripciones son de ejemplo.
window.CAFECITY = {
  whatsapp: '51000000000', // número de demostración (no es real)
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
};
