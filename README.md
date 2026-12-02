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
- **Accesibilidad**: navegación con teclado, foco visible, etiquetas en todos los campos y mensajes de error asociados a cada campo.

## Stack y decisiones
- HTML, CSS y JavaScript sin frameworks ni dependencias: carga rápida y se publica gratis en GitHub Pages.
- El carrito vive en el navegador (`localStorage`). En la propuesta original, los pedidos y la conciliación de pagos irían a un backend (WooCommerce headless con Astro como frontend).
- Los elementos tienen atributos `data-testid` para las pruebas automatizadas.

## Pruebas
Las pruebas de extremo a extremo con Playwright, el plan de pruebas y los casos están en [qa-cafecity-demo](https://github.com/GADGLE/qa-cafecity-demo).

## Cómo correrlo en local
No necesita instalación: abre `index.html` o sirve la carpeta con cualquier servidor estático, por ejemplo `npx serve .`.

## Próximos pasos
- Conciliador de pagos Yape/Plin: subir el comprobante, leerlo con OCR y cruzarlo con el código de pedido y el extracto del banco.
- Migrar a Astro y conectar un backend de pedidos.

---
Hecho por [Josué Llancari](https://gadgle.github.io/) · [LinkedIn](https://www.linkedin.com/in/josue-llancari-8a0451210)
