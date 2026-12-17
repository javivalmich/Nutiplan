// leerComida — convierte una comida del plan (tal como la ve el usuario) en
// ingredientes canónicos con gramos, para poder medir lo que lleva de verdad.
//
// Lee la lista de la compra de la comida (meal.shopping), que es la parte con
// cantidades más estructurada: «Pechuga de pollo (230g)», «Huevos (3 ud)»,
// «Aguacate (1/2)», «AOVE (15ml)», «Mejillones (700g en concha / 280g limpio)».
// Si un ingrediente con aporte no trae cantidad (típico del aceite), la busca
// en el texto de la comida (p1/p2) y, si no la hay, lo deja anotado como
// «sinCantidad» en vez de inventarla.
//
// La comida con primero y segundo (D-116, textos/comidaDoble.js) lleva dos
// platos en una sola comida: la compra del primero y, detrás, la del segundo
// (`_doble.corte` dice cuántas líneas son del primero), con el primero en p1 y
// el segundo en p2. Cada plato tiene su aceite: una línea de aceite sin
// cantidad se busca en el texto de SU plato, y cada ingrediente dice de qué
// plato es (`plato`: 1 o 2). Así la comida doble se lee igual junta que plato
// a plato.
//
// Vive en src/plan (capa de la app), no en src/eval: eval no puede importar
// engine2 (tripwire inverso). Nada de engine2 lo importa.

import { INGREDIENTES } from '../../engine2/nutrientes/ingredientes.js';

// Orden importante: lo más específico primero.
const RECONOCER = [
  [/lo que t[uú] elijas/, null],
  [/hueso de jam[oó]n|caldo|fumet|dashi/, 'caldo'],
  [/vino blanco/, 'vino'],
  [/^cerveza/, 'cerveza'],
  [/vino tinto/, 'vino_tinto'],
  [/vino (dulce|moscatel)|moscatel/, 'vino_dulce'],
  [/^1 huevo batido/, 'huevo'],
  [/claras? de huevo/, 'clara'],
  [/huevo/, 'huevo'],
  [/pechuga de pollo cocida/, 'pollo_cocido'],
  [/pollo picado/, 'pollo_picado'],
  [/pollo en trozos|muslo/, 'pollo_muslo'],
  [/pechuga de pollo|^pollo/, 'pollo_pechuga'],
  [/pavo picado/, 'pavo_picado'],
  [/jam[oó]n serrano o pavo/, 'jamon_cocido'],
  [/jam[oó]n cocido|pavo en lonchas|fiambre de pavo/, 'jamon_cocido'],
  [/pechuga de pavo|^pavo/, 'pavo_pechuga'],
  [/(carne picada de )?ternera picada|carne picada/, 'ternera_picada'],
  // Recetarios, lote 2 (D-126): carne ya cocinada de otro día.
  [/ternera asada|redondo de ternera, asado|ternera (de un|del) asado/, 'ternera_asada'],
  [/ternera (estofada|guisada|de un guiso)|redondo de ternera, guisado/, 'ternera_estofada'],
  [/ternera|solomillo/, 'ternera_magra'],
  [/lomo de cerdo/, 'cerdo_lomo'],
  [/magro de cerdo/, 'cerdo_magro'],
  [/costillas? de cerdo/, 'cerdo_costilla'],
  [/chuletillas de cordero/, 'cordero_chuleta'],
  [/cordero/, 'cordero'],
  [/conejo/, 'conejo'],
  [/jam[oó]n (serrano|ib[eé]rico)/, 'jamon_serrano'],
  [/lac[oó]n/, 'lacon'],
  [/chorizo/, 'chorizo'],
  [/morcilla/, 'morcilla'],
  [/panceta/, 'panceta'],
  [/salm[oó]n ahumado/, 'salmon_ahumado'],
  [/salm[oó]n/, 'salmon'],
  [/merluza|pescado blanco/, 'merluza'],
  [/bacalao/, 'bacalao'],
  [/dorada/, 'dorada'],
  [/corvina|lubina/, 'corvina'],
  [/sardinas? en (aceite|lata)/, 'sardina_aceite'],
  [/sardina/, 'sardina'],
  [/trucha/, 'trucha'],
  [/caballa/, 'caballa'],
  [/jurel|chicharro/, 'jurel'],
  [/palometa|casta[ñn]ola/, 'palometa'],
  [/almeja/, 'almejas'],
  [/pulpo/, 'pulpo_cocido'],
  [/sepia|^choco( |$)/, 'sepia'],
  [/langostino/, 'langostinos'],
  [/bonito/, 'bonito'],
  [/at[uú]n/, 'atun_conserva'],
  [/gamba/, 'gambas'],
  [/tinta de (calamar|sepia)|^tinta/, 'condimento'], // condimento, sin gramos de proteína (Javi, lote 2)
  [/calamar/, 'calamar'],
  [/mejill[oó]n/, 'mejillon'],
  [/berberecho/, 'berberecho'],
  [/tofu sedoso/, 'tofu_sedoso'],
  [/tofu/, 'tofu'],
  [/tempeh/, 'tempeh'],
  [/seit[aá]n/, 'seitan'],
  [/soja texturizada/, 'soja_texturizada'],
  [/salsa de pescado/, 'condimento'],
  [/lentejas pardinas cocidas/, 'lentejas_pardinas_cocidas'],
  [/lentejas beluga cocidas/, 'lentejas_beluga_cocidas'],
  [/lentejas.*cocidas/, 'lentejas_cocidas'],
  [/lenteja/, 'lentejas_seco'],
  [/garbanzos cocidos/, 'garbanzos_cocidos'],
  [/garbanzo/, 'garbanzos_seco'],
  [/alubias negras cocidas/, 'alubias_negras_cocidas'],
  [/alubias blancas cocidas/, 'alubias_blancas_cocidas'],
  [/alubias rojas cocidas/, 'alubias_rojas_cocidas'],
  [/alubias pintas cocidas/, 'alubias_pintas_cocidas'],
  [/habitas|habas tiernas/, 'habitas'],
  [/alubia|fabes/, 'alubias_seco'],
  [/edamame/, 'edamame'],
  [/guisante/, 'guisantes'],
  [/hummus/, 'hummus'],
  [/tortitas? de arroz/, 'tortitas_arroz'],
  [/arroz integral cocido/, 'arroz_integral_cocido'],
  [/fideos de arroz/, 'fideos_arroz_seco'],
  [/^arroz (blanco )?(cocido|hervido)/, 'arroz_cocido'],
  [/^arroz/, 'arroz_seco'],
  [/pasta (corta )?integral/, 'pasta_integral_seco'],
  [/fideos|pasta(?! de miso)|placas de canel[oó]n/, 'pasta_seco'],
  [/gnocchi/, 'gnocchi'],
  [/quinoa/, 'quinoa_seco'],
  [/boniato/, 'boniato'],
  [/patata/, 'patata'],
  [/pan rallado/, 'pan_rallado'],
  [/pan sin gluten|^pan\b(?!.*rallado).* sin gluten/, 'pan_sin_gluten'], // «Pan de pueblo sin gluten», «Pan integral sin gluten» (D-127)
  [/pan de centeno/, 'pan_centeno'],
  [/pan integral|pan brioche/, 'pan_integral'],
  [/^pan/, 'pan_blanco'],
  [/pita|tortilla integral|obleas de gyoza/, 'tortilla_trigo'],
  [/tortillas? de ma[ií]z|cancha/, 'tortilla_maiz'],
  [/avena/, 'avena'],
  [/muesli|granola/, 'muesli'],
  [/harina/, 'harina'],
  [/masa para empanada/, 'masa_empanada'],
  [/^maicena|almid[oó]n de ma[ií]z/, 'maicena'],
  [/^polenta|harina de ma[ií]z/, 'polenta'],
  [/^casta[ñn]as?\b/, 'castana'],
  [/^ma[ií]z/, 'maiz'],
  [/croqueta/, 'croquetas'],
  [/acelga/, 'acelga'],
  [/alcachofa/, 'alcachofa'],
  [/berenjena/, 'berenjena'],
  [/br[oó]coli/, 'brocoli'],
  [/calabac[ií]n/, 'calabacin'],
  [/^semillas/, 'semillas'],
  [/calabaza/, 'calabaza'],
  [/cebolla|cebolleta|puerro/, 'cebolla'],
  [/champi[ñn]|setas/, 'champinon'],
  [/coliflor/, 'coliflor'],
  [/coles? de bruselas/, 'coles_bruselas'],
  [/^col |repollo|pak choi|col china|col morada/, 'col'],
  [/esp[aá]rrago/, 'esparrago'],
  [/espinaca/, 'espinaca'],
  [/grelos/, 'grelos'],
  [/^apio/, 'apio'],
  [/^kale|col rizada/, 'kale'],
  [/r[aá]banos?|rabanitos?/, 'rabanito'],
  [/alcaparra/, 'alcaparra'],
  [/^brotes verdes|can[oó]nigos/, 'brotes_verdes'],
  [/jud[ií]as? verdes?/, 'judia_verde'], // «Judía verde» en singular: sustituto de la tabla (D-127)
  [/lechuga|mezclum|r[uú]cula/, 'lechuga'],
  [/pepinillo/, 'pepinillo'],
  [/pepino/, 'pepino'],
  [/pimiento (rojo seco|chorice)|carne de pimiento/, 'condimento'],
  [/pimiento(?!.*molido)/, 'pimiento'],
  [/tomate (triturado|frito|casero|rallado)|salsa de tomate/, 'tomate_triturado'],
  [/tomates? cherry/, 'tomate_cherry'],
  [/tomate/, 'tomate'],
  [/zanahoria/, 'zanahoria'],
  [/brotes de soja/, 'brotes_soja'],
  [/alga/, 'algas'],
  [/aceituna/, 'aceituna'],
  [/pl[aá]tano/, 'platano'],
  [/^manzana/, 'manzana'],
  [/^naranja/, 'naranja'],
  [/^(uvas? )?pasas\b/, 'pasas'],
  [/fresas|frutos? rojos|frutas del bosque|frutas congeladas/, 'frutos_rojos'],
  [/pi[ñn]a/, 'pina'],
  [/^fruta/, 'fruta'],
  [/lim[oó]n|lima(?! kaffir)|^lima/, 'limon'],
  [/aguacate/, 'aguacate'],
  [/coco rallado/, 'coco_rallado'],
  [/leche de coco/, 'leche_coco'],
  [/leche desnatada/, 'leche_desnatada'],
  [/bebida de arroz/, 'bebida_arroz'],
  [/bebida vegetal|bebida de (soja|avena|almendras?)/, 'bebida_vegetal'],
  [/k[eé]fir/, 'kefir'],
  [/leche/, 'leche_semi'],
  [/yogur de soja|yogur vegetal/, 'yogur_soja'],
  [/yogur griego (0|natural|sin lactosa)/, 'yogur_griego_0'],
  [/yogur/, 'yogur_natural'],
  [/skyr|queso fresco batido/, 'skyr'],
  [/reques[oó]n/, 'requeson'],
  [/burgos 0|queso fresco (tipo burgos )?0|queso de burgos 0/, 'queso_burgos_0'],
  [/queso crema/, 'queso_crema'],
  [/mozzarella/, 'mozzarella'],
  [/feta/, 'feta'],
  [/parmesano|queso rallado/, 'queso_curado'],
  [/queso/, 'queso_fresco'],
  [/mantequilla de cacahuete/, 'crema_cacahuete'],
  [/mantequilla/, 'mantequilla'],
  [/aove|aceite de oliva/, 'aove'],
  // SIBO antes de D-125 (planes guardados): sustituía al AOVE del plato.
  [/aceite aromatizado con ajo/, 'aove'],
  [/aceite/, 'aceite_semillas'],
  [/almendra/, 'almendra'],
  [/avellana/, 'avellana'],
  [/pi[ñn]ones?/, 'pinones'],
  [/nueces o almendras|nuez(?! moscada)|nueces/, 'nuez'],
  [/pistacho/, 'pistacho'],
  [/cacahuete/, 'cacahuete'],
  [/semillas/, 'semillas'],
  [/tahini/, 'tahini'],
  [/alioli/, 'alioli'],
  [/mayonesa/, 'mayonesa_ligera'],
  [/miel|az[uú]car|sirope/, 'miel'],
  [/levadura nutricional/, 'levadura_nutricional'],
  [/salsa de soja|soja baja/, 'salsa_soja'],
  [/miso/, 'miso'],
  [/ketchup/, 'ketchup'],
  [/.*/, 'condimento'],
];

export function reconocer(nombre) {
  const n = String(nombre).toLowerCase().trim();
  for (const [re, clave] of RECONOCER) if (re.test(n)) return clave;
  return 'condimento';
}

const num = (s) => {
  if (s === '½') return 0.5;
  // «1½», «14½»: así escribe cantidades.js las medias piezas.
  if (/^\d+½$/.test(s)) return Number(s.slice(0, -1)) + 0.5;
  if (/^\d+\/\d+$/.test(s)) { const [a, b] = s.split('/').map(Number); return a / b; }
  return Number(String(s).replace(',', '.'));
};

/**
 * Gramos de un ingrediente a partir del texto entre paréntesis.
 * Devuelve { gramos, como } o null si no se puede saber.
 */
export function gramosDe(clave, cantidad) {
  const ing = INGREDIENTES[clave];
  const q = String(cantidad).toLowerCase();
  let m;
  // «700g en concha / 280g limpio», «1 unidad / 70g», «2, o en conserva 80g»: manda el último peso en gramos.
  const pesos = [...q.matchAll(/(\d+(?:[.,]\d+)?)\s*g\b/g)].map((x) => num(x[1]));
  if (pesos.length) return { gramos: pesos[pesos.length - 1], como: 'g' };
  if ((m = q.match(/(\d+(?:[.,]\d+)?)\s*ml/))) return { gramos: num(m[1]) * (ing.gMl || 1), como: 'ml' };
  if ((m = q.match(/(\d+\/\d+|½|\d+(?:[.,]\d+)?)\s*cdas?\b/))) return { gramos: num(m[1]) * (ing.gCda || 15), como: 'cda' };
  if ((m = q.match(/(\d+\/\d+|½|\d+(?:[.,]\d+)?)\s*cditas?\b/))) return { gramos: num(m[1]) * (ing.gCdita || 5), como: 'cdita' };
  if ((m = q.match(/(\d+)\s*hojas?\b/)) && ing.gHoja) return { gramos: num(m[1]) * ing.gHoja, como: 'hoja' };
  if ((m = q.match(/(\d+)\s*lonchas?\b/)) && ing.gLoncha) return { gramos: num(m[1]) * ing.gLoncha, como: 'loncha' };
  if ((m = q.match(/^(\d+)\s*-\s*(\d+)/)) && ing.gUd) return { gramos: ((num(m[1]) + num(m[2])) / 2) * ing.gUd, como: 'ud' };
  // El final se comprueba con (?![\w½]) y no con \b: «½» no es letra, y con \b
  // «1½» se leía como 1 y «½» a solas no se leía.
  if ((m = q.match(/^(\d+\/\d+|\d*½|\d+(?:[.,]\d+)?)\s*(ud|unidad|unidades|grandes?|medianas?|pieza)?(?![\w½])/)) && ing.gUd) {
    return { gramos: num(m[1]) * ing.gUd, como: 'ud' };
  }
  return null;
}

/** Cantidad de aceite escrita en el texto de la comida («15ml AOVE», «AOVE (15ml)», «20ml AOVE»). */
function aceiteEnTexto(texto) {
  const t = String(texto || '');
  const m = t.match(/(\d+)\s*ml\s*(?:de\s*)?(?:aove|aceite)/i) || t.match(/(?:aove|aceite)[^·(]*\((\d+)\s*ml\)/i);
  return m ? Number(m[1]) : null;
}

/**
 * Ingredientes con gramos de una comida.
 * @returns {{ items: {clave, gramos, como, texto, nombre}[], sinCantidad: string[], libre: boolean }}
 */
export function leerComida(meal) {
  const items = [];
  const sinCantidad = [];
  let libre = false;
  const texto = `${meal.p1 || ''} · ${meal.p2 || ''}`;
  // Comida doble: líneas de la compra que son del primero (las demás, del segundo).
  const corte = meal._dishId2 && meal._doble && Number.isInteger(meal._doble.corte) ? meal._doble.corte : null;
  const compra = meal.shopping || [];
  for (let k = 0; k < compra.length; k++) {
    const linea = String(compra[k]);
    const plato = corte == null ? null : (k < corte ? 1 : 2);
    const nombre = linea.replace(/\s*\(.*$/, '').trim();
    const clave = reconocer(nombre);
    if (clave === null) { libre = true; continue; }
    const ing = INGREDIENTES[clave];
    if (ing.despreciable) continue;
    const paren = (linea.match(/\(([^)]*)\)/) || [])[1];
    if (paren === 'condimento') continue; // aliño de la salsa: cantidad mínima, sin dato
    const delante = nombre.match(/^(\d+)\s/);
    let g = paren != null ? gramosDe(clave, paren) : null;
    if (!g && delante && ing.gUd) g = { gramos: Number(delante[1]) * ing.gUd, como: 'ud' };
    // «Pan duro (40g) + 30g para tostar»: lo que se añade fuera del paréntesis también cuenta.
    const extra = linea.match(/\)\s*\+\s*(\d+)\s*g\b/);
    if (g && extra) g = { gramos: g.gramos + Number(extra[1]), como: g.como };
    if (!g && (clave === 'aove' || clave === 'aceite_semillas')) {
      const ml = aceiteEnTexto(plato === 1 ? meal.p1 : plato === 2 ? meal.p2 : texto);
      if (ml != null) g = { gramos: ml * ing.gMl, como: 'ml (texto)' };
      // «· AOVE» sin cantidad (tostadas, desayunos): un chorrito, 10 ml. Estimado y marcado.
      else g = { gramos: 10 * ing.gMl, como: 'estimado 10 ml' };
    }
    if (!g) { sinCantidad.push(linea); continue; }
    // D-122: el primer día de una crema guardada se compra el doble («…, la mitad para el jueves»): hoy se come la mitad.
    if (/, la mitad para el /.test(paren || '')) g = { gramos: g.gramos / 2, como: `${g.como} (la mitad)` };
    items.push({ clave, gramos: Math.round(g.gramos * 10) / 10, como: g.como, texto: linea, nombre, ...(plato ? { plato } : {}) });
  }
  // D-122: el segundo día, la crema guardada no está en la compra, pero se come.
  for (const it of (meal._cremaGuardada && meal._cremaGuardada.items) || []) {
    items.push({ clave: it.clave, gramos: it.gramos, como: 'crema guardada', texto: `crema guardada del ${meal._cremaGuardada.de}`, nombre: it.clave });
  }
  return { items, sinCantidad, libre };
}
