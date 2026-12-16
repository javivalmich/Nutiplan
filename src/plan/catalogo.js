// catalogo — el catálogo de platos de engine2 para la app (navegador).
//
// engine2/dishes/loadCatalog.js lee el JSON con node:fs y no funciona en el
// navegador. Aquí se importa el mismo archivo como módulo JSON (Vite) y se
// valida plato a plato con el mismo esquema (engine2/dishes/schema.js).

import platos from '../../scripts/phaseB2/output/dishes.json';
import { validateDish } from '../engine2/dishes/schema.js';
import { GRUPO_DE_PLATO_EXISTENTE } from '../data/GRUPOS_VARIANTES.js';
import { RECETARIOS_COMBOS } from '../data/RECETARIOS_COMBOS.js';

// Grupo de variantes (2026-12-16): los platos del catálogo que son raíz de un
// grupo lo llevan en su ficha, sin tocar dishes.json.
const conGrupo = (d) => (GRUPO_DE_PLATO_EXISTENTE[d.id] ? { ...d, grupo: GRUPO_DE_PLATO_EXISTENTE[d.id] } : d);

let cache = null;

export function catalogoApp() {
  if (cache) return cache;
  const ids = new Set();
  for (const d of platos) {
    validateDish(d);
    if (ids.has(d.id)) throw new Error(`catalogo: id duplicado ${d.id}`);
    ids.add(d.id);
  }
  // Platos de los recetarios (2026-12-16): su ficha va en el bloque engine2, como PLATOS_DIETA.
  const recetarios = RECETARIOS_COMBOS.map((c) => ({ id: c.identity.id, nombre: c.identity.title, ...c.engine2, ...(c.grupo ? { grupo: c.grupo } : {}) }));
  for (const d of recetarios) {
    validateDish(d);
    if (ids.has(d.id)) throw new Error(`catalogo: id duplicado ${d.id}`);
    ids.add(d.id);
  }
  cache = Object.freeze([...platos.map(conGrupo), ...recetarios].map((d) => Object.freeze({ ...d, momento: Object.freeze([...d.momento]) })));
  return cache;
}
