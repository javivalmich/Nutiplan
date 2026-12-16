// filtroPorPerfil — qué platos del catálogo quita filtrarCatalogo para cada
// intolerancia y dieta de la app, uno a uno. Sirve para comparar el antes y el
// después de un cambio en los filtros (alergenos.js, dietas.js, fodmap.js,
// TEXTO_INTOLERANCIA). Mide, no decide.
//
// Uso: node --import ./scripts/banco/resolver.mjs scripts/recetarios/filtroPorPerfil.mjs --salida <a.json> [--comparar <antes.json>]

import fs from 'node:fs';
import { catalogoApp } from '../../src/plan/catalogo.js';
import { conPlatosDieta } from '../../src/plan/platosDieta.js';
import { filtrarCatalogo } from '../../src/plan/engine2App.js';

const args = process.argv.slice(2);
const arg = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const INTOL = ['lactosa', 'gluten', 'huevo', 'frutos_secos', 'mariscos', 'pescado', 'soja', 'cerdo', 'legumbres', 'picante', 'sibo'];
const BASE = { intolerances: [], eliminatedFoods: [] };
const perfiles = [
  ...INTOL.map((i) => [i, { ...BASE, intolerances: [i] }]),
  ['vegetariana', { ...BASE, dieta: 'vegetariana' }],
  ['vegana', { ...BASE, dieta: 'vegana' }],
];

const silenciar = (fn) => { const { log, warn, error } = console; console.log = console.warn = console.error = () => {}; try { return fn(); } finally { Object.assign(console, { log, warn, error }); } };

const out = {};
for (const [nombre, perfil] of perfiles) {
  // Todos los platos que existen, también los de dieta y reserva, para ver cada uno.
  const base = conPlatosDieta(conPlatosDieta(catalogoApp(), { dieta: 'vegana' }, { reserva: true }), { dieta: 'vegetariana' }, { reserva: true });
  const { quitados } = silenciar(() => filtrarCatalogo(base, perfil, 2000, {}));
  out[nombre] = Object.fromEntries(quitados.map((q) => [q.id, { nombre: q.nombre, motivo: q.motivo }]));
}
if (arg('--salida')) fs.writeFileSync(arg('--salida'), JSON.stringify(out, null, 1));
if (arg('--comparar')) {
  const antes = JSON.parse(fs.readFileSync(arg('--comparar'), 'utf8'));
  let n = 0;
  for (const p of Object.keys(out)) {
    const nuevos = Object.keys(out[p]).filter((id) => !antes[p][id]);
    const fuera = Object.keys(antes[p]).filter((id) => !out[p][id]);
    for (const id of nuevos) { n++; console.log(`${p}: ahora QUITA «${out[p][id].nombre}» (${out[p][id].motivo})`); }
    for (const id of fuera) { n++; console.log(`${p}: ya NO quita «${antes[p][id].nombre}»`); }
  }
  console.log(n ? `${n} cambios` : 'Sin cambios en ningún perfil.');
}
