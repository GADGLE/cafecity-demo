// Exporta las listas del formulario desde data.js (la única fuente) a
// formulario-config.json. Ese archivo es el que leería el servidor como lista
// blanca y el que usa scripts/generar-registro.py para la hoja de cálculo.
// Uso: node scripts/exportar-config.mjs          (escribe el archivo)
//      node scripts/exportar-config.mjs --check  (falla si está desactualizado)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const ctx = { window: {} };
vm.runInNewContext(readFileSync(raiz + 'data.js', 'utf8'), ctx);
const D = ctx.window.CAFECITY;

const config = {
  generado_desde: 'data.js',
  calificacion: D.calificacion,
  prioritarios: D.prioritarios,
  etiqueta_prioridad: '[Pedido mayorista]',
  segmentos: D.segmentos.map((s) => ({ id: s.id, nombre: s.nombre, cafes: s.cafes.length })),
  limites: { nombre_min: 3, mensaje_max: 2000 },
};
const texto = JSON.stringify(config, null, 2) + '\n';
const destino = raiz + 'formulario-config.json';

if (process.argv.includes('--check')) {
  let actual = '';
  try { actual = readFileSync(destino, 'utf8'); } catch { /* no existe */ }
  if (actual !== texto) {
    console.error('formulario-config.json no coincide con data.js. Ejecuta: node scripts/exportar-config.mjs');
    process.exit(1);
  }
  console.log('formulario-config.json está al día.');
} else {
  writeFileSync(destino, texto);
  console.log('Escrito formulario-config.json');
}
