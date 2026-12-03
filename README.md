# Cafecity · tienda online de café de especialidad (demo)

**Demo en vivo:** https://gadgle.github.io/cafecity-demo/

Reconstrucción, en 2026, del proyecto web que diseñé en 2025 para **Cafecity**, una marca limeña de café de especialidad de Villa Rica. El proyecto original no se lanzó porque el dueño cambió de planes, y su código se perdió; esta versión recrea las decisiones que se tomaron entonces. Los productos y precios son de demostración y no se procesan pedidos ni pagos reales.

## El problema
La marca vendía por WhatsApp a clientes frecuentes y quería llegar a gente nueva sin perder lo que funcionaba: pedir rápido, sin crear cuenta y pagando con Yape o Plin, sin las comisiones de una pasarela.

## Qué resuelve
- **Catálogo** de cafés en grano o molidos para cada método (espresso, moka, filtrado, prensa francesa), en 250 g y 1 kg, con filtro por tueste.
- **Pedido por WhatsApp con un clic**: el mensaje llega prellenado con el café, la presentación, la molienda y el total.
- **Compra sin registrarse** (checkout como invitado) con validación de celular peruano, correo para la boleta y distrito de Lima.
- **Pagos sin pasarela**: Yape, Plin, transferencia o contra entrega, con instrucciones y un código de pedido para conciliar el pago.
- **Envío** a Lima con tarifa plana de S/ 10 y gratis desde S/ 100.
- **Páginas por tipo de cliente** ([hogar](https://gadgle.github.io/cafecity-demo/hogar.html), [cafeterías y restaurantes](https://gadgle.github.io/cafecity-demo/cafeterias.html), [oficinas y empresas](https://gadgle.github.io/cafecity-demo/oficinas.html)), con su propia propuesta, cafés recomendados, un selector entre segmentos y un submenú «Para quién» que muestra cuántos cafés tiene cada uno.
- **Dos caminos de contacto**: compra directa para la casa, o cotización por volumen para negocios.
- **Formulario de cotización calificado** ([contacto](https://gadgle.github.io/cafecity-demo/contacto.html)): solo dos preguntas obligatorias (tipo de cliente y consumo aproximado). Si el consumo es de 5 kg al mes o más, el asunto llega como «[Pedido mayorista] …» para responder primero.
- **Página de origen en cada mensaje**: los mensajes de WhatsApp y los asuntos de correo dicen desde qué página escribe el cliente, así se sabe qué página trae consultas.
- **Medición sin cookies**: cada enlace de WhatsApp, correo y teléfono lleva un evento de [Umami](https://umami.is/) con el canal y la ubicación del botón (cabecera, ficha, carrito, pie…). El script solo se carga si se configura un `websiteId`; mientras tanto, la demo guarda los eventos en tu navegador y los muestra en el [panel de métricas](https://gadgle.github.io/cafecity-demo/metricas.html).
- **Aviso de privacidad** que describe lo que la web hace de verdad y cambia si la analítica está activa o no.
- **Accesibilidad**: navegación con teclado, foco visible, etiquetas en todos los campos y mensajes de error asociados a cada campo.

## Stack y decisiones
- HTML, CSS y JavaScript sin frameworks ni dependencias: carga rápida y se publica gratis en GitHub Pages.
- El carrito vive en el navegador (`localStorage`). En la propuesta original, los pedidos y la conciliación de pagos irían a un backend (WooCommerce headless con Astro como frontend).
- Los elementos tienen atributos `data-testid` para las pruebas automatizadas.
- **Una sola fuente para las listas**: las opciones del formulario, la prioridad y los segmentos viven en `data.js`. `node scripts/exportar-config.mjs` las exporta a [`formulario-config.json`](formulario-config.json) (la lista blanca que validaría el servidor), y `--check` falla si quedó desactualizado.
- **Registro de consultas** ([`registro-consultas.xlsx`](registro-consultas.xlsx)), generado con `python3 scripts/generar-registro.py` desde ese mismo JSON: la tienda anota cada consulta de cualquier canal con las mismas opciones del formulario, y la hoja «Resumen» calcula cuántas llegaron a cotización y la tasa de cierre (ganadas ÷ cotizadas) por canal, consumo, tipo de cliente y segmento. No lleva nombres, teléfonos ni correos.
- **Sin datos personales en el navegador**: de cada consulta solo se guardan las respuestas de calificación, nunca el nombre, el correo ni el celular.
- **Sin cifras inventadas**: las páginas de segmento no muestran clientes ni testimonios; sus cifras salen del catálogo de la demo y lo dicen.

## Pruebas
Las pruebas de extremo a extremo con Playwright (37 casos, 106 ejecuciones en escritorio y celular, incluidas las de medición: que ningún enlace de contacto quede sin evento, que la etiqueta de prioridad se aplique bien y que el formulario use las listas del JSON), el plan de pruebas y los casos están en [qa-cafecity-demo](https://github.com/GADGLE/qa-cafecity-demo).

## Cómo correrlo en local
No necesita instalación: abre `index.html` o sirve la carpeta con cualquier servidor estático, por ejemplo `npx serve .`.

## Próximos pasos
- Conciliador de pagos Yape/Plin: subir el comprobante, leerlo con OCR y cruzarlo con el código de pedido y el extracto del banco.
- Migrar a Astro y conectar un backend de pedidos.

---
Hecho por [Josué Llancari](https://gadgle.github.io/) · [LinkedIn](https://www.linkedin.com/in/josue-llancari-8a0451210)
