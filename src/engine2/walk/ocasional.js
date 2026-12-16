// Platos ocasionales (D-126, decisión de Javi del 2026-12-17). Un plato con la
// marca `ocasional` en su ficha (los que la hoja de los recetarios marca
// «Ocasional») sale poco, pero no nunca. Solo filtros y semilla, sin pesos:
//   1. Como mucho OCASIONAL_MAX_SEMANA (1) ocasional por semana, entre comidas
//      y cenas: cuando ya sale uno, los demás salen del pool.
//   2. Cada ocasional solo puede salir 1 de cada OCASIONAL_CADA_SEMANAS (2)
//      semanas. Su semana la decide la semilla: es elegible si
//      hash(seed + id) % 2 === 0. La seed ya es hash(usuario + semana), así que
//      es hash(usuario + semana + id). Rota sin memoria de semanas anteriores.
//      Regenerar la semana no cambia qué ocasionales son de esa semana: el
//      sufijo «:regenN» de la seed (engine2App, semillaDe) no cuenta.
//   3. Si un hueco se queda sin candidatos, el filtro cede antes que repetir un
//      plato, y se dice en el log (ocasional_admitido).
// Es un filtro, como el grupo de variantes: no puntúa ni ordena.

import { seedFromString } from '../skeleton/rng.js';

export const OCASIONAL_MAX_SEMANA = 1;
export const OCASIONAL_CADA_SEMANAS = 2; // D-126: Javi lo sube de 4 a 2 tras medir

/** ¿Puede salir esta semana? Un plato que no es ocasional, siempre. */
export function ocasionalElegible(dish, seed) {
  if (!dish || !dish.ocasional) return true;
  const semana = String(seed).replace(/:regen\d+$/, '');
  return seedFromString(`${semana}::ocasional::${dish.id}`) % OCASIONAL_CADA_SEMANAS === 0;
}

/**
 * Filtro ocasional sobre un pool.
 * @param {ReadonlyArray<object>} pool candidatos
 * @param {{seed: (number|string), servidos: number}} ctx servidos: ocasionales que ya salen esta semana
 * @returns {{ pool: object[], nota: string, admitido: boolean }} nota: causa para la evidencia ('' si no quita nada);
 *   admitido: el filtro dejaba el hueco sin candidatos y se ha quitado.
 */
export function filtrarOcasional(pool, { seed, servidos }) {
  const tope = servidos >= OCASIONAL_MAX_SEMANA;
  const fuera = pool.filter((d) => d.ocasional && (tope || !ocasionalElegible(d, seed)));
  if (!fuera.length) return { pool: [...pool], nota: '', admitido: false };
  if (fuera.length === pool.length) return { pool: [...pool], nota: '', admitido: true };
  const motivo = tope
    ? `ya sale ${servidos} ocasional esta semana (tope ${OCASIONAL_MAX_SEMANA})`
    : `no es su semana (1 de cada ${OCASIONAL_CADA_SEMANAS}, por semilla)`;
  return {
    pool: pool.filter((d) => !fuera.includes(d)),
    nota: `ocasionales: descarta ${fuera.length} candidatos, ${motivo}; `,
    admitido: false,
  };
}
