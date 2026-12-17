// adaptar — una comida tal como la verá el usuario: adaptada a su dieta
// (D-107: caldo de verduras, bebida de soja…), con SIBO a bajo en FODMAP
// (D-104) y sin los alimentos que quita o no tolera (quitar.js). Lo usan engine2App (al componer y al filtrar) y racionesApp (al
// volver a escribir un plato con sus cantidades).
//
// La comida con primero y segundo (D-116, textos/comidaDoble.js) no se adapta
// entera: se adapta cada plato por separado, antes de unirlos (al componerla y
// al volver a escribirla con sus cantidades), para que cada plato conserve su
// texto y su compra.

import { adaptarComidaFodmap } from '../engine2/nutrientes/fodmap.js';
import { adaptarComidaDieta, dietaDe } from '../engine2/nutrientes/dietas.js';
import { adaptarComidaQuitar, adaptarTituloQuitar, quitadosDe, conQuitar } from './quitar.js';

export { conQuitar };

export const conSibo = (profile) => ((profile && profile.intolerances) || []).includes('sibo');
export const conDieta = (profile) => dietaDe(profile) !== 'omnivora';

export function adaptarSiProcede(meal, profile) {
  if (!meal) return meal;
  if (meal._dishId2 && meal._doble) {
    // Comida doble: cada plato ya se adaptó por separado; su título une los dos nombres del catálogo.
    if (!conQuitar(profile) || meal.adaptadoQuitar) return meal;
    return { ...meal, title: adaptarTituloQuitar(meal.title, quitadosDe(profile)), adaptadoQuitar: true };
  }
  let m = meal;
  if (conDieta(profile) && m.adaptadoDieta !== dietaDe(profile)) m = adaptarComidaDieta(m, dietaDe(profile));
  if (conSibo(profile) && !m.adaptadoFodmap) m = adaptarComidaFodmap(m);
  // Alimentos quitados e intolerancias adaptables (D-127, propuesta): después de la dieta y de SIBO.
  if (conQuitar(profile) && !m.adaptadoQuitar) m = adaptarComidaQuitar(m, quitadosDe(profile));
  return m;
}
