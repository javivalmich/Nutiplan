// fodmap — adapta un plato a una dieta baja en FODMAP (SIBO) en vez de
// quitarlo: «ternera con ajo y perejil» pasa a «ternera con perejil».
//
// Dos pasos (D-104):
//   1. adaptarTextoFodmap: cambia lo que tiene sustituto de uso habitual en
//      dietas bajas en FODMAP: el ajo se quita sin sustituto (D-125), la cebolla y el puerro pasan a su parte verde,
//      el trigo a sin gluten, los lácteos a sin lactosa y la miel a sirope de
//      arce. Desde D-128 (guía de la AEG), también el vinagre balsámico, la
//      leche evaporada, el tomate frito, el caldo y la mayonesa.
//   2. fodmapRestante: lo que queda alto en FODMAP y no tiene sustituto
//      razonable porque es parte central del plato (legumbres, coliflor,
//      setas, espárragos, alcachofa, aguacate, manzana, pera…, o un plato
//      cuyo protagonista es el ajo o la cebolla). Ese plato no se ofrece.
//
// Es una adaptación orientativa: la dieta baja en FODMAP se hace por fases y
// la debe guiar un profesional (la app lo avisa).

// Ajo (D-125, revierte D-113): se quita sin sustituto y se cocina con el aceite
// del plato. Solo se quita el trozo del ajo; el resto de la frase se conserva
// («Dora el ajo laminado en el aceite, aparta del fuego y añade el pimentón» →
// «Calienta el aceite, aparta del fuego y añade el pimentón»).
// Las reglas del ajo (D-125) también las usa la adaptación de alimentos quitados (src/plan/quitar.js), para
// quien escribe «ajo» en «alimentos eliminados».
const CAMBIOS_AJO = [
  // Textos adaptados con el aceite aromatizado de D-113 (planes ya guardados):
  // el aceite aromatizado vuelve a ser el AOVE del plato.
  [/aceite aromatizado con ajo(\s*\(sin trozos( de ajo)?\))?/gi, 'AOVE'],
  [/\bal aceite de ajo\b/gi, 'al ajillo'],
  // «Al ajillo» de aliño (pasta, legumbres): el aliño queda en perejil y
  // guindilla, que ya van en la receta y en la compra. Los platos en que el
  // ajo es el plato («pollo al ajillo», con ajos enteros) no se adaptan: PROTAGONISTA.
  // Conejo y gambas «al ajillo» de plantilla (D-105): guiso o salteado con perejil y guindilla.
  [/\b(gambas|conejo) al ajillo\b/gi, '$1 con perejil y guindilla'],
  [/\bal ajillo con ([^·.]+)/gi, (m, resto) => `con ${resto}, perejil y guindilla`],
  [/\bal ajillo\b/gi, 'con perejil y guindilla'],
  [/\bsalsa de ajo, perejil y guindilla\b/gi, 'salsa de perejil y guindilla'],
  // La ajada (ajo dorado y pimentón) queda en aceite con pimentón.
  [/\buna ajada \(ajo dorado y piment[oó]n fuera del fuego\)/gi, 'el aceite templado con pimentón (fuera del fuego)'],
  [/\s*\(la ajada\)/gi, ''],
  [/\b(la|una) ajada\b/gi, 'el aceite con pimentón'],
  // Dorar el ajo en el aceite → calentar el aceite (sin el «hasta dorado»).
  [/\b(dora|sofr[ií]e|saltea|pocha)\s+(el\s+)?ajos?(\s+(laminados?|picados?|machacados?))?\s+en\s+(el\s+|la\s+)?(aceite|aove|wok|sart[eé]n|cazuela)\b(\s+a fuego (bajo|suave|lento))?(\s+\d+\s*min)?(\s+(hasta (que est[eé] )?dorado|sin que (se )?dore))?/gi,
    (m, ...g) => (/^(aceite|aove)$/i.test(g[5]) ? `calienta el ${g[5]}` : `calienta el aceite en ${g[4] || ''}${g[5]}`) + (g[6] || '')],
  [/\b(dora|sofr[ií]e|saltea|pocha)\s+(el\s+)?ajos?(\s+(laminados?|picados?|machacados?))?(?=\s*[,.;])/gi, 'calienta el aceite'],
  // «… y añade el ajo picado» / «añade los ajos enteros y …»: fuera ese trozo.
  [/\s+y\s+(a[ñn]ade|echa)\s+(el\s+|los\s+)?ajos?(\s+(laminados?|picados?|machacados?|enteros?))?(\s+sin pelar)?\b/gi, ''],
  [/\b(a[ñn]ade|echa)\s+(el\s+|los\s+)ajos?(\s+(laminados?|picados?|machacados?|enteros?))?(\s+sin pelar)?(\s+y\s+|\s*,\s*)?/gi, ''],
  [/\b(incorpora(?:r)?)\s+(el\s+)?(sofrito (suave )?de\s+)?ajo(,\s*|\s+y\s+)/gi, (m, v) => `${v} `],
  [/\bsofrito (suave )?de ajo( y aove)?/gi, 'aceite'],
  [/,\s*ajo y jengibre\b/gi, ' y jengibre'],
  [/\bajo y jengibre\b/gi, 'jengibre'],
  [/\bajos?\s+(enteros?|laminados?|picados?|machacados?|en polvo|rallados?)(\s+(sin pelar|y laminados?|y picados?))*/gi, 'ajo'],
  [/\s*\+\s*ajo\b/gi, ''],
  // «limón, orégano y ajo» → «limón y orégano»; «la cebolla, el pimiento y el ajo» → «la cebolla y el pimiento».
  [/,\s*([^,.;·()]+?)\s+y\s+(el\s+|los\s+)?ajos?\b(?!\s*,)/gi, (m, x) => ` y ${x}`],
  [/\bcon\s+(el\s+)?ajo\s+y\s+/gi, 'con '],
  // «sal y ajo, perejil…» → «sal, perejil…»; «cebolla y ajo, añade…» → «cebolla, añade…».
  [/\s+y\s+(el\s+|los\s+)?ajos?\s*,/gi, ','],
  [/,\s*(el\s+|los\s+)?ajos?\b/gi, ''],
  [/\bajo,\s*/gi, ''],
  [/\s+y\s+(el\s+|los\s+)?ajos?\b/gi, ''],
  [/\b(el\s+|los\s+)?ajos?\s+y\s+/gi, ''],
  [/\s+con\s+(el\s+)?ajo\b/gi, ''],
  [/\s+de\s+ajo\b/gi, ''],
  [/\s*·\s*ajo\b/gi, ''],
  [/^\s*ajo\b\s*(·\s*)?/gi, ''],
];
const CAMBIOS = [
  ...CAMBIOS_AJO,
  // Cebolla, cebolleta y puerro: su parte verde.
  [/\bcebollas?\s+(morada|dulce|blanca|roja|tierna)s?\b/gi, 'cebolleta (parte verde)'],
  [/\bcebolleta\b(?! \(parte verde)/gi, 'cebolleta (parte verde)'],
  [/\bcebollas?\b/gi, 'cebolleta (parte verde)'],
  [/\bpuerros?\b(?! \(parte verde)/gi, 'puerro (parte verde)'],
  // Verduras de acompañamiento con sustituto: el champiñón en conserva y
  // escurrido es bajo en FODMAP (el manitol pasa al líquido); el espárrago
  // se cambia por judías verdes. Los guisantes de adorno se quitan.
  [/\bchampi[ñn]ones\b(?! en conserva)/gi, 'champiñones en conserva'],
  [/\besp[aá]rragos?( verdes| trigueros)?\b/gi, 'judías verdes'],
  [/\s*[·,]\s*guisantes\b/gi, ''],
  [/\s+y\s+guisantes\b/gi, ''],
  // Salsas y básicos de despensa (D-128, guía de la AEG).
  [/\bvinagreta de m[oó]dena\b/gi, 'vinagreta de vinagre de vino'],
  [/\bvinagre\s+(bals[aá]mico|de m[oó]dena)(\s+de m[oó]dena)?(?![a-záéíóúñ])/gi, 'vinagre de vino'],
  [/\b((crema|reducci[oó]n|glaseado)\s+(de\s+)?)?bals[aá]mic[oa](\s+de m[oó]dena)?(?![a-záéíóúñ])/gi, 'vinagre de vino'],
  [/\btomate frito(\s+casero)?\b/gi, 'tomate triturado casero'],
  // El caldo que se compra o se echa. El que ya está en la olla («cubre con el caldo», «añade caldo caliente») es ese
  // mismo y no se toca; tampoco el caldo gallego ni el de kombu. Conserva de qué es: lo necesitan las alergias (pescado).
  [/\b(caldo|fumet)(\s+casero)?\s+de\s+(gallina o pollo|pollo|verduras?|pescado|marisco|carne|ave|gallina)\b(\s+(casero|umami)\b)?(?! con fideos| o pollo|\s*\uE000)/gi,
    (m, que, c, tipo) => `${que.toLowerCase()} casero de ${tipo} sin cebolla ni ajo`],
  [/\bcaldo hecho\b/gi, 'caldo ya hecho sin cebolla ni ajo'],
  [/(?<!\b(el|del|al|ese|este|poco de)\s)\bcaldo(\s+casero)?(?=\s*(\(|[,.;·)]|$)|\s+(y|o)\s)/gi, 'caldo casero sin cebolla ni ajo'],
  [/\bmayonesa\b(\s+(ligera|vegana|casera)\b)?(?!\s+(ligera|vegana|casera)\b)(?!\s*\uE001)/gi, (m) => `${m.toLowerCase()} sin ajo`],
  // Trigo, lácteos y miel.
  [/\bleche(\s+sin lactosa)?\s+evaporada(\s+sin lactosa)?(\s+o bebida vegetal)?\b/gi, 'leche sin lactosa'],
  [/\bpan rallado( integral)?\b(?! sin gluten)/gi, 'pan rallado sin gluten'],
  [/\bpan\s+(integral|de pueblo|de centeno|blanco|de molde|brioche)(\s+para burger)?\b/gi, 'pan sin gluten'],
  [/\bpan\b(?! sin gluten| rallado)/gi, 'pan sin gluten'],
  [/\bpasta\s+(corta\s+)?integral\b/gi, 'pasta sin gluten'],
  [/\bpasta\b(?! sin gluten| de (?!trigo))/gi, 'pasta sin gluten'],
  [/\bfideos\s+(finos|integrales)\b/gi, 'fideos sin gluten'],
  [/\bharina\s+(de trigo|integral)\b/gi, 'harina de arroz'],
  [/\bharina\b(?! de (arroz|ma[ií]z))/gi, 'harina de arroz'],
  [/\btortilla integral( grande)?\b/gi, 'tortilla de maíz'],
  [/\bpitas?( integral)?\b(?! sin gluten)/gi, 'pita sin gluten'],
  [/\b(muesli|granola)( sin azúcar)?( añadido)?\b/gi, 'copos de avena sin gluten'],
  [/\bleche (semidesnatada|desnatada|entera)\b/gi, 'leche sin lactosa'],
  [/\bleche o bebida vegetal\b/gi, 'leche sin lactosa'],
  [/\bleche\b(?! sin lactosa| de (coco|tigre|almendras?|arroz|avena|soja))/gi, 'leche sin lactosa'],
  [/\byogur(?! sin lactosa| de soja| vegetal| de coco)( griego)?( natural)?( 0\s?%)?/gi, 'yogur sin lactosa'],
  [/\bqueso (fresco|crema)( light)?( batido)?\b/gi, 'queso sin lactosa'],
  [/(?<!sin )\bnata\b(?! sin lactosa| vegetal)/gi, 'nata sin lactosa'],
  [/\bmiel\b/gi, 'sirope de arce'],
  // Fruta genérica: las que convienen.
  [/\bfruta de temporada\b(?! \()/gi, 'fruta de temporada (naranja, kiwi, fresas o uva)'],
  [/\(manzana, pera, naranja o kiwi\)/gi, '(naranja o kiwi)'],
];

const LIMPIEZA = [
  [/\s{2,}/g, ' '],
  [/\s+([,.)])/g, '$1'],
  [/\s*·\s*/g, ' · '],
  [/\(\s+/g, '('],
  [/,\s*,/g, ','],
  [/·\s*·/g, '·'],
  [/\bcon\s+y\b/gi, 'con'],
  [/\bcon\s*(·|,|$)/gi, '$1'],
  [/\by\s*(·|,|$)/gi, '$1'],
  [/^\s*[·,]\s*/g, ''],
  [/\s*[·,]\s*$/g, ''],
  // Otra vez tras quitar la «y» suelta («el azafrán y, al hervir» → «el azafrán, al hervir»):
  // sin esto quedaba «azafrán , al hervir» y adaptar dos veces no daba lo mismo.
  [/\s+([,.)])/g, '$1'],
];

// Conserva la mayúscula inicial de lo sustituido («Pasta integral» → «Pasta sin gluten»).
const conMayuscula = (original, nuevo) => (/^[A-ZÁÉÍÓÚÑ]/.test(original) ? nuevo.charAt(0).toUpperCase() + nuevo.slice(1) : nuevo);

// Lo que pone una regla en lugar de lo encontrado: una función o un texto con $1…$9.
const sustituir = (por, args) => {
  if (typeof por === 'function') return por(...args);
  const grupos = args.slice(1).filter((x) => typeof x === 'string' || x === undefined);
  return por.replace(/\$(\d)/g, (x, n) => grupos[n - 1] || '');
};

/** El texto sin el ajo (las reglas de D-125), sin tocar nada más. */
export function quitarAjoDeTexto(texto) {
  if (texto == null) return texto;
  let t = String(texto);
  for (const [re, por] of CAMBIOS_AJO) t = t.replace(re, (...args) => conMayuscula(args[0], sustituir(por, args)));
  for (const [re, por] of LIMPIEZA) t = t.replace(re, por);
  return t.trim().replace(/^[a-záéíóúñ]/, (c) => (/^[A-ZÁÉÍÓÚÑ]/.test(String(texto).trim()) ? c.toUpperCase() : c));
}

/** ¿La línea de la compra es solo ajo («Ajo (2 dientes)», «Ajo en polvo»)? */
export const esSoloAjo = (linea) => SOLO_AJO.test(linea);

// «Sin cebolla ni ajo» y «sin ajo» ya dicen lo que hay que decir: se apartan mientras se aplican los cambios para que
// las reglas de la cebolla y del ajo no los toquen (tampoco al adaptar dos veces).
const SIN_CEBOLLA_NI_AJO = '\uE000';
const SIN_AJO = '\uE001';
const guardarSin = (t) => t.replace(/\bsin cebolla ni ajo\b/gi, SIN_CEBOLLA_NI_AJO).replace(/\bsin ajo\b/gi, SIN_AJO);
const devolverSin = (t) => t.replaceAll(SIN_CEBOLLA_NI_AJO, 'sin cebolla ni ajo').replaceAll(SIN_AJO, 'sin ajo');

export function adaptarTextoFodmap(texto) {
  if (texto == null) return texto;
  let t = guardarSin(String(texto));
  for (const [re, por] of CAMBIOS) t = guardarSin(t.replace(re, (...args) => conMayuscula(args[0], sustituir(por, args))));
  for (const [re, por] of LIMPIEZA) t = t.replace(re, por);
  t = devolverSin(t).replace(/\(parte verde\) \(/g, '(parte verde, ');
  return t.trim().replace(/^[a-záéíóúñ]/, (c) => (/^[A-ZÁÉÍÓÚÑ]/.test(String(texto).trim()) ? c.toUpperCase() : c));
}

// Platos cuyo protagonista es el ajo, la cebolla, el puerro o el espárrago:
// no se adaptan, no se ofrecen.
const PROTAGONISTA = /sopa de ajo|(pollo|champi[ñn]ones|setas) al ajillo|caldo de ajo|sopa castellana|ajo ?blanco|sopa de cebolla|cebolla caramelizada|crema de puerro|^\s*esp[aá]rragos/i;
export function protagonistaFodmap(texto) {
  const m = String(texto || '').match(PROTAGONISTA);
  return m ? m[0].toLowerCase() : null;
}

// Ajo en la compra: «Ajo (2 dientes)», «Ajo en polvo»… se quitan; si la línea
// lleva algo más («Ajo y perejil»), se queda lo demás. El aceite de cocinar no
// se toca (D-125: sin aceite aromatizado con ajo).
const SOLO_AJO = /^\s*ajos?(\s+en polvo)?\s*(\(.*\))?\s*$/i;
// Línea de D-113 sin cantidad, que se añadía al final: se quita.
const AROMATIZADO_OPCIONAL = /^\s*aceite aromatizado con ajo\s*\(opcional\)\s*$/i;

function adaptarCompra(lineas) {
  const out = [];
  for (const l of lineas || []) {
    if (SOLO_AJO.test(l) || AROMATIZADO_OPCIONAL.test(l)) continue;
    if (/^\s*guisantes\b/i.test(l)) continue;
    const a = adaptarTextoFodmap(l);
    if (a) out.push(a);
  }
  return out;
}

/** Líneas de la compra: el ajo desaparece; el resto se adapta. */
export function adaptarCompraFodmap(lineas) {
  return adaptarCompra(lineas);
}

const RESTANTE = /lenteja|garbanzo|alubia|jud[ií]as? (blanca|pinta|roja|negra)|fabes|frijol|habichuela|guisante|hummus|falafel|\bhab(as?|itas?)\b|edamame|cusc[uú]s|bulgur|seit[aá]n|centeno|cebada|coliflor|champi[ñn]ones(?! en conserva)|champi[ñn][oó]n\b|\bsetas?\b|shiitake|esp[aá]rrago|alcachofa|aguacate|guacamole|anacardo|pistacho|manzana|\bperas?\b|mango|sand[ií]a|melocot[oó]n|ciruela|cereza|\bajo\b|ajillo|\bcebolla\b|sopa de cebolla|crema de puerro|inulina|agave|\bpasas\b|\buvas? pasas?\b|vino dulce|moscatel|oporto|pedro xim[eé]nez|\bapio\b|soja texturizada|(bebida|leche) de soja|tofu sedoso|reques[oó]n|ricotta|(?<!\b(casi|bien|est[eé]|quede|medio|poco|apenas|ya)\s)\bcuajada\b|\bk[eé]fir\b|\balmendras?\b|\bd[aá]til(es)?\b|\borej[oó]n(es)?\b|\bhigos? secos?\b/i;

/** Lo alto en FODMAP que queda tras adaptar (null si nada). */
export function fodmapRestante(texto) {
  const t = String(texto || '').replace(/sin gluten|sin lactosa|sin cebolla ni ajo|sin ajo/gi, ' ');
  const m = t.match(RESTANTE);
  return m ? m[0].toLowerCase() : null;
}

/** Adapta una comida completa (título, preparación, compra y receta). */
export function adaptarComidaFodmap(meal) {
  if (!meal) return meal;
  const texto = adaptarTextoFodmap;
  return {
    ...meal,
    title: texto(meal.title),
    p1: texto(meal.p1),
    p2: texto(meal.p2),
    shopping: adaptarCompra(meal.shopping),
    recipe: Array.isArray(meal.recipe) ? meal.recipe.map((p) => (typeof p === 'string' ? texto(p) : p)) : meal.recipe,
    adaptadoFodmap: true,
  };
}
