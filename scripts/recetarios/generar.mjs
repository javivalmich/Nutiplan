// generar — escribe src/data/RECETARIOS_COMBOS.js a partir de la hoja de los
// recetarios (scripts/recetarios/platos-nuevos.json): lote 1 (encargo y
// decisiones de Javi del 2026-12-16, D-124) y lote 2 (2026-12-17, D-126).
//
// Qué entra: platos únicos cuyas líneas reconoce la tabla de composición, con
// los alias aprobados (cinta de lomo → lomo de cerdo; macarrones y espaguetis →
// pasta; judía verde). Desde el lote 2 entran también los ocasionales, con la
// marca `ocasional` (filtro semanal en el walk, D-126), cuatro primeros como
// plato único, cuatro primeros con proteína añadida y los cinco que pedían un
// ingrediente cocinado.
// Qué sale, plato a plato:
//   - La compra de UNA ración, con una sola cantidad, en el mismo estado
//     (crudo, seco o cocido) que la entrada de la tabla. La otra forma de
//     comprarlo y lo opcional pasan a la receta.
//   - La ficha de engine2 (bloque engine2): rol rotativo; energiaCocina por el
//     tiempo (≤30 min bajo, ≤75 medio, más alto); leftoverQuality y
//     shelfLifeDays, los más bajos de los platos del catálogo con el mismo
//     plateType y la misma proteína; batchable solo si la hoja dice que el
//     plato deja comida para otro día y hay un precedente así de batchable. Sin
//     precedente: baja, 1 día y no batchable, marcados como provisionales.
//   - claveP: la proteína que más aporta según la tabla.
//   - Los nutrientes, calculados con la tabla sobre la compra.
//
// Uso: node --import ./scripts/banco/resolver.mjs scripts/recetarios/generar.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { leerComida, reconocer } from '../../src/plan/medidor/leerComida.js';
import { COMPOSICION } from '../../src/engine2/nutrientes/composicion.js';
import { INGREDIENTES } from '../../src/engine2/nutrientes/ingredientes.js';
import { alergenosDeTexto } from '../../src/engine2/nutrientes/alergenos.js';
import { resolveDishComposition } from '../../src/engine2/dishes/compositionResolver.js';
import { GRUPO_DE_FILA } from '../../src/data/GRUPOS_VARIANTES.js';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '../..');
const hoja = JSON.parse(fs.readFileSync(path.join(AQUI, 'platos-nuevos.json'), 'utf8'));
const dishes = JSON.parse(fs.readFileSync(path.join(RAIZ, 'scripts/phaseB2/output/dishes.json'), 'utf8'));

// ─── Qué filas entran ────────────────────────────────────────────────────
// Lote 1 aprobado (79 filas). Hasta el lote 2 quedaban fuera los 15 ocasionales
// y los 5 que pedían un ingrediente cocinado; desde el lote 2 entran todos.
const LOTE1 = [2, 3, 6, 7, 8, 9, 10, 12, 13, 15, 16, 18, 20, 21, 22, 24, 27, 28, 35, 42, 45, 46, 47, 48, 50, 51, 52, 53, 56, 57, 58, 59, 61, 62, 63, 64, 65, 67, 68, 69, 70, 72, 73, 76, 78, 82, 83, 84, 86, 88, 89, 90, 91, 93, 94, 95, 99, 100, 102, 103, 104, 107, 108, 109, 110, 117, 118, 119, 120, 122, 123, 125, 126, 127, 129, 130, 133, 134, 136];
// Lote 2 (decisiones de Javi del 2026-12-17): los 40 de scripts/recetarios/fuera-lote1.md, punto 1, menos las
// empanadillas (60: fuera con los ocasionales; sin hojaldre para las obleas).
const LOTE2 = [4, 11, 17, 66, 19, 26, 49, 105, 30, 32, 54, 79, 74, 77, 80, 96, 97, 98, 106, 121, 128, 131, 132, 135, 137, 29, 71, 124, 75, 31, 43, 23, 25, 34, 55, 81, 85, 87, 92];
// Primeros que entran como plato único (lote 2): tal cual o con más proteína (44, 14, 33, 116) y con proteína
// añadida (38, 115, 39, 114). Fuera: guisantes con jamón (5), los gratinados (111, 112), las sopas sin proteína
// (36, 37), la coliflor (41), las alcachofas (113) y las patatas con almejas (40).
const PRIMEROS = [44, 14, 33, 116, 38, 115, 39, 114];
export const FUERA = {
  5: 'guisantes con jamón: fuera, con los primeros pendientes (sin cambiar el motor)',
  60: 'empanadillas de atún: fuera, con los ocasionales (sin hojaldre para las obleas)',
  101: 'pez espada: fuera hasta que Javi lo decida',
  36: 'sopa de verduras: sin proteína', 37: 'sopa de puerros y patata: sin proteína', 40: 'patatas con almejas: pide un segundo',
  41: 'coliflor al horno: guarnición', 111: 'calabacines gratinados: pide un segundo', 112: 'berenjenas gratinadas: pide un segundo',
  113: 'alcachofas en salsa: guarnición',
};
const FILAS = [...LOTE1, ...LOTE2, ...PRIMEROS];
// Ocasionales: los que la hoja marca «Ocasional» (frecuencia). Llevan la marca `ocasional` en la ficha de engine2.
const esOcasional = (p) => /^Ocasional/.test(p.frecuencia);

// ─── Lo que se decide por fila (de la tabla revisada por Javi) ────────────
// plateType, tempFeel y emoji. La proteína se calcula (claveP).
const FICHA = {
  2: ['legumbre', 'muy_caliente', '🥘'], 3: ['legumbre', 'muy_caliente', '🫘'], 6: ['en_salsa', 'caliente', '🥩'],
  8: ['en_salsa', 'caliente', '🧆'], 9: ['relleno', 'caliente', '🫑'], 12: ['gratinado', 'caliente', '🥧'],
  20: ['huevo_plancha', 'caliente', '🍳'], 21: ['huevo_plancha', 'caliente', '🍳'], 24: ['tortilla', 'caliente', '🍳'],
  27: ['en_salsa', 'caliente', '🐟'], 28: ['pescado_horno', 'caliente', '🐟'], 35: ['ensalada', 'frio', '🥗'],
  45: ['guiso', 'muy_caliente', '🍲'], 46: ['asado', 'caliente', '🍗'], 47: ['arroz_plato', 'caliente', '🥘'],
  48: ['guiso', 'muy_caliente', '🐟'], 50: ['en_salsa', 'caliente', '🍄'], 51: ['legumbre', 'muy_caliente', '🥣'],
  52: ['legumbre', 'muy_caliente', '🫘'], 53: ['ensalada', 'frio', '🥗'], 56: ['huevo_plancha', 'caliente', '🍳'],
  57: ['huevo_plancha', 'caliente', '🍳'], 58: ['en_salsa', 'caliente', '🐟'], 59: ['pescado_horno', 'caliente', '🐟'],
  61: ['en_salsa', 'caliente', '🥩'], 64: ['asado', 'caliente', '🥩'], 67: ['guiso', 'muy_caliente', '🍲'],
  68: ['pasta', 'caliente', '🍝'], 70: ['relleno', 'caliente', '🥒'], 72: ['en_salsa', 'caliente', '🥩'],
  73: ['guiso', 'muy_caliente', '🥬'], 76: ['en_salsa', 'caliente', '🍲'], 78: ['guiso', 'muy_caliente', '🍲'],
  82: ['ensalada', 'frio', '🥗'], 83: ['huevo_plancha', 'caliente', '🥚'], 84: ['tortilla', 'caliente', '🍳'],
  88: ['huevo_plancha', 'caliente', '🍳'], 90: ['ensalada', 'frio', '🫑'], 91: ['en_salsa', 'caliente', '🐟'],
  93: ['guiso', 'muy_caliente', '🐟'], 94: ['guiso', 'muy_caliente', '🍲'], 95: ['pescado_horno', 'caliente', '🐟'],
  100: ['guiso', 'muy_caliente', '🐟'], 102: ['relleno', 'frio', '🍅'], 104: ['en_salsa', 'caliente', '🦪'],
  107: ['legumbre', 'muy_caliente', '🥬'], 109: ['ensalada', 'frio', '🥗'], 117: ['ensalada', 'frio', '🥗'],
  118: ['pasta', 'caliente', '🍝'], 120: ['salteado_wok', 'caliente', '🍚'], 122: ['ensalada', 'frio', '🥔'],
  123: ['plancha_verdura', 'caliente', '🥩'], 125: ['arroz_plato', 'caliente', '🥘'], 126: ['ensalada', 'frio', '🥗'],
  127: ['tortilla', 'caliente', '🍆'], 129: ['salteado_wok', 'caliente', '🍜'], 130: ['pescado_horno', 'caliente', '🐟'],
  133: ['bowl', 'frio', '🍣'], 134: ['guiso', 'muy_caliente', '🐟'], 136: ['ensalada', 'frio', '🥗'],
  // Lote 1, ocasionales y cocinados (entran en el lote 2).
  7: ['ensalada', 'frio', '🥩'], 10: ['relleno', 'caliente', '🥬'], 13: ['plancha_verdura', 'caliente', '🥩'],
  15: ['guiso', 'muy_caliente', '🍖'], 16: ['bocado_mano', 'caliente', '🥩'], 18: ['en_salsa', 'caliente', '🍗'],
  22: ['tortilla', 'caliente', '🍳'], 42: ['pasta', 'caliente', '🍝'], 62: ['asado', 'caliente', '🥩'],
  63: ['guiso', 'caliente', '🥩'], 65: ['en_salsa', 'caliente', '🥩'], 69: ['relleno', 'caliente', '🍅'],
  86: ['tortilla', 'caliente', '🍳'], 89: ['huevo_plancha', 'caliente', '🍳'], 99: ['guiso', 'caliente', '🐟'],
  103: ['relleno', 'caliente', '🦑'], 108: ['legumbre', 'muy_caliente', '🥘'], 110: ['legumbre', 'muy_caliente', '🍲'],
  119: ['arroz_plato', 'caliente', '🍚'],
  // Lote 2.
  4: ['legumbre', 'caliente', '🫛'], 11: ['guiso', 'muy_caliente', '🍖'], 17: ['guiso', 'muy_caliente', '🍗'],
  66: ['guiso', 'muy_caliente', '🍲'], 19: ['guiso', 'caliente', '🍗'], 26: ['en_salsa', 'caliente', '🐟'],
  49: ['pasta', 'caliente', '🍝'], 105: ['arroz_plato', 'caliente', '🥘'], 30: ['guiso', 'caliente', '🐙'],
  32: ['guiso', 'muy_caliente', '🦑'], 54: ['guiso', 'muy_caliente', '🍲'], 79: ['guiso', 'muy_caliente', '🍗'],
  74: ['guiso', 'muy_caliente', '🍖'], 77: ['guiso', 'muy_caliente', '🍖'], 80: ['guiso', 'muy_caliente', '🍗'],
  96: ['pescado_horno', 'caliente', '🐟'], 97: ['pescado_plancha', 'caliente', '🐟'], 98: ['pescado_horno', 'caliente', '🐟'],
  106: ['plancha_verdura', 'caliente', '🍤'], 121: ['ensalada', 'frio', '🥗'], 128: ['huevo_plancha', 'caliente', '🥬'],
  131: ['pasta', 'caliente', '🍲'], 132: ['pasta', 'caliente', '🍝'], 135: ['plancha_verdura', 'caliente', '🍔'],
  137: ['pescado_horno', 'caliente', '🐟'], 29: ['pescado_plancha', 'caliente', '🐟'], 71: ['guiso', 'muy_caliente', '🥩'],
  124: ['pasta', 'muy_caliente', '🍜'], 75: ['guiso', 'muy_caliente', '🌰'], 31: ['en_salsa', 'caliente', '🦑'],
  43: ['gratinado', 'caliente', '🥘'], 23: ['tortilla', 'caliente', '🍳'], 25: ['huevo_plancha', 'caliente', '🥚'],
  34: ['bocado_mano', 'caliente', '🦑'], 55: ['bocado_mano', 'caliente', '🍗'], 81: ['relleno', 'caliente', '🍗'],
  85: ['tortilla', 'caliente', '🍳'], 87: ['tortilla', 'caliente', '🍳'], 92: ['pescado_horno', 'caliente', '🐟'],
  // Primeros como plato único (lote 2).
  44: ['asado', 'caliente', '🍎'], 14: ['plancha_verdura', 'caliente', '🍖'], 33: ['sopa_crema', 'muy_caliente', '🍲'],
  116: ['sopa_crema', 'muy_caliente', '🍜'], 38: ['plancha_verdura', 'caliente', '🫛'], 115: ['plancha_verdura', 'caliente', '🫛'],
  39: ['plancha_verdura', 'caliente', '🥬'], 114: ['guiso', 'muy_caliente', '🥬'],
};

// ─── Proteína (claveP) ────────────────────────────────────────────────────
// Clave de la tabla → proteína del catálogo. La lubina va como especie propia
// (2026-12-16), aunque su composición salga de la entrada «corvina».
const PROTEINA = {
  garbanzos_cocidos: 'garbanzos', garbanzos_seco: 'garbanzos', alubias_seco: 'alubias', alubias_blancas_cocidas: 'alubias',
  alubias_pintas_cocidas: 'alubias', lentejas_seco: 'lentejas', ternera_magra: 'ternera', ternera_picada: 'ternera',
  cerdo_lomo: 'cerdo', conejo: 'conejo', pollo_muslo: 'pollo', pollo_pechuga: 'pollo', pollo_cocido: 'pollo',
  pavo_pechuga: 'pavo', huevo: 'huevo', merluza: 'merluza', bacalao: 'bacalao', dorada: 'dorada', corvina: 'corvina',
  sardina: 'sardinas', bonito: 'bonito', atun_conserva: 'atun', salmon: 'salmon', gambas: 'gambas', mejillon: 'mejillones',
  // Lote 2 (D-126).
  lentejas_pardinas_cocidas: 'lentejas', lentejas_cocidas: 'lentejas', habitas: 'habas',
  ternera_asada: 'ternera', ternera_estofada: 'ternera', cerdo_magro: 'cerdo', cerdo_costilla: 'cerdo', chorizo: 'chorizo',
  jamon_serrano: 'jamon', jamon_cocido: 'jamon', lacon: 'lacon', cordero: 'cordero', cordero_chuleta: 'cordero',
  sardina_aceite: 'sardinas', trucha: 'trucha', caballa: 'caballa', jurel: 'jurel', palometa: 'palometa',
  calamar: 'calamares', almejas: 'almejas', pulpo_cocido: 'pulpo', sepia: 'sepia', langostinos: 'langostinos',
};
// Cómo nombra el plato a cada proteína (para la regla del 10 %).
const EN_NOMBRE = {
  garbanzos: /garbanzo/, alubias: /alubia|jud[ií]as (pintas|blancas)/, lentejas: /lenteja/, ternera: /ternera|carne/, cerdo: /cerdo|lomo/,
  conejo: /conejo/, pollo: /pollo/, pavo: /pavo/, huevo: /huevo|tortilla|revuelto/, merluza: /merluza|pescado/, bacalao: /bacalao/,
  dorada: /dorada/, corvina: /lubina|corvina/, sardinas: /sardina/, bonito: /bonito/, atun: /at[uú]n/, salmon: /salm[oó]n/,
  gambas: /gamba/, mejillones: /mejill[oó]n/,
  habas: /habas/, chorizo: /chorizo/, jamon: /jam[oó]n/, lacon: /lac[oó]n/, cordero: /cordero|chuletillas/, trucha: /trucha/, caballa: /caballa/,
  jurel: /jurel/, palometa: /palometa/, calamares: /calamar/, almejas: /almeja/, pulpo: /pulpo/, sepia: /sepia/, langostinos: /langostino/,
};
const TIPO = {
  garbanzos: 'legumbre', alubias: 'legumbre', lentejas: 'legumbre', ternera: 'carne', cerdo: 'carne', conejo: 'carne',
  pollo: 'ave', pavo: 'ave', huevo: 'huevo', merluza: 'pescado', bacalao: 'pescado', dorada: 'pescado', lubina: 'pescado',
  sardinas: 'pescado', bonito: 'pescado', atun: 'pescado', salmon: 'pescado', gambas: 'marisco', mejillones: 'marisco',
  habas: 'legumbre', chorizo: 'carne', jamon: 'carne', lacon: 'carne', cordero: 'carne', trucha: 'pescado', caballa: 'pescado', jurel: 'pescado',
  palometa: 'pescado', calamares: 'marisco', almejas: 'marisco', pulpo: 'marisco', sepia: 'marisco', langostinos: 'marisco',
};

// ─── Redacción de la compra ───────────────────────────────────────────────
// Alias aprobados y nombres que el lector de la compra no partiría bien (un
// paréntesis en el nombre se leería como la cantidad).
const NOMBRE = [
  [/^Cinta de lomo$/, 'Lomo de cerdo, cinta'],
  [/^Macarrones$/, 'Pasta: macarrones'],
  [/^Espaguetis$/, 'Pasta: espaguetis'],
  [/^Judía verde plana$/, 'Judías verdes planas'],
  [/^Judía verde$/, 'Judías verdes'],
  [/^Mayonesa sin ajo$/, 'Mayonesa'], // decisión de Javi: fuera las frases «sin ajo»
  [/^(.+?) \((.+)\)$/, '$1, $2'],
];
const nombreDe = (n) => NOMBRE.reduce((s, [re, r]) => s.replace(re, r), n.trim());

// Líneas que no siguen la forma general (fila → línea de la hoja → compra y nota para la receta).
const LINEA = {
  2: { 'Garbanzos cocidos': { compra: 'Garbanzos cocidos (200g)', nota: 'Los garbanzos pueden ser de bote (un bote pequeño escurrido) o 80 g en seco, remojados y cocidos.' } },
  3: { 'Alubias pintas': { compra: 'Alubias pintas (70g)', nota: 'En vez de alubias secas pueden usarse 190 g de alubias pintas cocidas de bote.' } },
  6: { 'Redondo de ternera': { compra: 'Redondo de ternera (140g)', nota: 'El redondo se guisa en pieza entera (unos 700 g) y se sirve en filetes, 140 g por ración.' } },
  27: { Arroz: { compra: 'Arroz (50g)', nota: 'En vez de arroz puede acompañarse con 40 g de pan sin gluten.' } },
  35: { 'Mejillones cocidos sin concha': { compra: 'Mejillones (500g con concha, unos 100g limpios)' } },
  52: { 'Alubias blancas': { compra: 'Alubias blancas (80g)', nota: 'En vez de alubias secas pueden usarse 220 g de alubias blancas cocidas de bote.' } },
  58: { Patata: { compra: 'Patata (120g)', nota: 'En vez de la patata puede acompañarse con 40 g de pan sin gluten.' } },
  72: { 'Cinta de lomo': { compra: 'Lomo de cerdo, cinta (130g)', nota: 'La cinta de lomo se hace en pieza y se sirve en filetes, 130 g por ración.' } },
  95: { 'Dorada o besugo': { compra: 'Dorada o besugo (1 pieza de 300g, unos 160g limpios)' } },
  104: { Mejillones: { compra: 'Mejillones (500g con concha, unos 100g limpios)' } },
  48: { 'Merluza (rodajas o lomo)': { compra: 'Merluza, rodajas (160g)' } },
  64: { 'Pieza de ternera para asar (babilla o redondo)': { compra: 'Ternera para asar, babilla o redondo (140g)', nota: 'La ternera se asa en pieza y se sirve en filetes, 140 g por ración.' } },
  82: { 'Pollo asado del día anterior': { compra: 'Pechuga de pollo cocida o asada (130g)', nota: 'Puede ser pollo asado del día anterior.' } },
  83: { 'Ensalada de tomate': { compra: 'Tomate (150g)', nota: 'Acompaña con el tomate en ensalada.' } },
  127: { Berenjena: { compra: 'Berenjena (150g)' } },
  // Lote 2 (D-126).
  7: { 'Redondo de ternera': { compra: 'Redondo de ternera, asado (120g)', nota: 'El redondo es una pieza asada o guisada otro día, que se sirve fría.' } },
  63: {
    'Ternera de un guiso o asado anterior': { compra: 'Ternera estofada (120g)', nota: 'La ternera es la de un guiso o un asado de otro día.' },
    Patata: { compra: 'Patata (120g)', nota: 'En vez de la patata pueden usarse 50 g de arroz.' },
  },
  33: { 'Pan del día anterior': { compra: 'Pan (20g)', nota: 'El pan puede ser del día anterior; en vez del pan pueden usarse 20 g de fideos.' } },
  116: { 'Pollo desmigado del caldo': { compra: 'Pechuga de pollo cocida (100g)', nota: 'El pollo puede ser el desmigado del caldo.' } },
  16: { 'AOVE para freír': { compra: 'AOVE (10ml)', nota: 'El aceite es el que absorbe la fritura; en la freidora de aire, menos.' } },
  18: { 'Yema de huevo duro': { compra: 'Yema de huevo duro (17g)' } },
  65: { 'Redondo de ternera': { compra: 'Redondo de ternera (140g)', nota: 'El redondo se guisa en pieza entera y se sirve en filetes, 140 g por ración.' } },
  11: {
    'Jarrete de ternera en rodajas': { compra: 'Jarrete de ternera en rodajas (200g con hueso, unos 130g de carne)' },
    'Piel de limón': { compra: 'Piel de limón (una tira)' },
  },
  17: { Patata: { compra: 'Patata (150g)', nota: 'En vez de la patata pueden usarse 50 g de arroz.' } },
  19: { Arroz: { compra: 'Arroz (50g)', nota: 'En vez del arroz pueden usarse 150 g de patata.' } },
  79: { Arroz: { compra: 'Arroz (50g)', nota: 'En vez del arroz pueden usarse 150 g de patata.' } },
  // Almejas: un 25 % de la concha es carne (la tabla da la parte comestible), como los mejillones.
  49: { Almejas: { compra: 'Almejas (120g con concha, unos 30g limpias)' } },
  105: { Almejas: { compra: 'Almejas (150g con concha, unos 40g limpias)' } },
  32: { 'Sepia (choco) limpia': { compra: 'Sepia o choco, limpia (150g)' } },
  74: { 'Costilla de cerdo troceada': { compra: 'Costilla de cerdo troceada (180g con hueso, unos 125g de carne)' } },
  96: { 'Palometa (castañola) en filetes': { compra: 'Palometa o castañola, en filetes (160g)' } },
  98: { 'Jurel (chicharro)': { compra: 'Jurel o chicharro (1 pieza de 300g, unos 160g limpios)' } },
  // Platos «Sí» sin gluten (D-126): lo que la hoja pide sin gluten se escribe «X sin gluten», que es lo que lee el
  // filtro de gluten (alergenos.js), en la compra, la receta y el título.
  132: { 'Espaguetis sin gluten o de trigo sarraceno': { compra: 'Pasta sin gluten (70g)', nota: 'Sirve cualquier pasta sin gluten; en la receta original, unos espaguetis sin gluten.' } },
  124: { 'Fideos gruesos sin gluten': { compra: 'Fideos sin gluten, gruesos (70g)' }, 'Caldo casero (sin cebolla ni ajo)': { compra: 'Caldo casero (300ml)' } },
  135: {
    'Pan rallado sin gluten': { compra: 'Pan sin gluten, rallado (10g)' },
    'Conejo picado (o pavo picado)': { compra: 'Conejo picado (130g)', nota: 'En vez del conejo puede usarse pavo picado.' },
  },
  31: { Tinta: { compra: 'Tinta de calamar (1 sobre)' } },
  43: { 'Placas de canelón': { compra: 'Placas de canelón (4, 30g)' } },
  25: { Huevos: { compra: 'Huevos (2½)', nota: 'El medio huevo de más es para rebozar.' }, 'AOVE para freír': { compra: 'AOVE (15ml)', nota: 'El aceite es el que absorbe la fritura.' } },
  34: { 'AOVE para freír': { compra: 'AOVE (15ml)', nota: 'El aceite es el que absorbe la fritura.' } },
  55: { 'Pollo cocido desmigado': { compra: 'Pechuga de pollo cocida (60g)', nota: 'El pollo puede ser cocido o asado de otro día, desmigado.' } },
  // Hierbas de adorno, sin peso: se leen como condimento (forma que ya usa la app para los aliños).
  129: { 'Cebolleta (solo la parte verde)': { compra: 'Cebolleta, solo la parte verde (condimento)' }, Jengibre: { compra: 'Jengibre (condimento)' } },
};

// Verdura añadida por Javi (2026-12-17) a cuatro platos que no llevaban: sin verdura y solo de comida, el paso 4
// (verdura del día) los descartaba siempre. Las líneas se añaden tras la patata, en la forma de la hoja; la receta
// cambia en el paso que lo dice; el nombre, solo donde se indicó. El id sigue siendo el del nombre de la hoja.
const VERDURA_ANADIDA = {
  46: {
    titulo: 'Pollo asado al limón con patatas y verduras',
    lineas: ['Pimiento rojo — 60 g', 'Calabacín — 80 g'],
    paso: ['Pon en la bandeja la patata y la cebolla en rodajas, y el pollo encima.', 'Pon en la bandeja la patata y la cebolla en rodajas, el pimiento rojo en tiras y el calabacín en rodajas, y el pollo encima.'],
  },
  64: {
    lineas: ['Zanahoria — 60 g', 'Pimiento rojo — 60 g'],
    paso: ['Ponla en una bandeja sobre la patata y la cebolla en rodajas, riega con el vino.', 'Ponla en una bandeja sobre la patata, la cebolla y la zanahoria en rodajas y el pimiento rojo en tiras, y riega con el vino.'],
  },
  48: {
    titulo: 'Merluza a la gallega con cachelos y judías verdes',
    lineas: ['Judía verde — 100 g'],
    paso: ['Cuece la patata en rodajas gruesas con la cebolla y el laurel, 15 min.', 'Cuece la patata en rodajas gruesas con la cebolla y el laurel, 15 min; a los 5 min, añade las judías verdes troceadas.'],
  },
  // La hoja sirve la caldeirada «con la ajada por encima» sin decir cómo se hace: el pimiento se sofríe en el aceite y
  // la ajada se escribe como en la merluza a la gallega (fila 48), en frase aparte, para que la adaptación a SIBO
  // cambie el ajo igual que allí y deje el pimiento.
  94: {
    lineas: ['Pimiento verde — 50 g'],
    paso: ['Sirve con la ajada por encima.', ['Sofríe el pimiento verde picado en el aceite.', 'Dora el ajo laminado en el aceite, aparta del fuego y añade el pimentón (la ajada).', 'Sirve el pescado y las patatas con la ajada por encima.']],
  },
};

// Lote 2 (D-126). La línea «Ensalada — 150 g» de la hoja, sin ingredientes, se compra como lechuga y tomate (Javi:
// «Lechuga — 100 g» + «Tomate — 50 g», sin cebolla). La de 100 g, en la misma proporción. «Ensalada verde», solo
// lechuga. «Ensalada de tomate y cebolla», lo que dice.
const ENSALADA = [
  [/^(Ensalada|Lechuga y tomate) — 150 g$/, ['Lechuga — 100 g', 'Tomate — 50 g']],
  [/^Ensalada — 100 g$/, ['Lechuga — 65 g', 'Tomate — 35 g']],
  [/^Ensalada verde — 100 g$/, ['Lechuga — 100 g']],
  [/^Ensalada de tomate y cebolla — 200 g$/, ['Tomate — 150 g', 'Cebolla — 50 g']],
];
const ESCALFADO = 'Escalfa el huevo 3 min en agua a punto de hervir con un chorrito de vinagre y sírvelo encima.';
// Lote 2 (D-126): líneas de la hoja que cambian (nombre de la línea → nuevas líneas), líneas y pasos que se añaden, y
// título. El id sigue siendo el del nombre de la hoja.
const REESCRITO = {
  // Primeros como plato único: la patata, fija; más pescado; más pollo y el huevo, fijo.
  44: { cambiar: { Patata: ['Patata — 120 g'] } },
  14: { cambiar: { Patata: ['Patata — 120 g'] }, paso: [['Si quieres hidrato, acompaña con la patata asada.', 'Acompaña con la patata asada.']] },
  33: { cambiar: { 'Pescado blanco (merluza o rape)': ['Pescado blanco (merluza o rape) — 150 g'] } },
  116: { cambiar: { 'Pollo desmigado del caldo': ['Pollo desmigado del caldo — 100 g'], 'Huevo duro': ['Huevo duro — ½'] } },
  // Primeros con proteína añadida.
  38: { titulo: 'Judías verdes con tomate y huevo duro', anadir: ['Huevo duro — 2'], antes: ['Cuece los huevos 10 min, enfríalos y pélalos.'], despues: ['Sirve con los huevos duros en cuartos.'] },
  115: { titulo: 'Judías verdes con jamón y huevo escalfado', anadir: ['Huevo — 1'], despues: [ESCALFADO] },
  39: { titulo: 'Acelgas con patata, pimentón y huevo escalfado', anadir: ['Huevo — 1'], despues: [ESCALFADO] },
  114: { titulo: 'Repollo con patatas y lacón', anadir: ['Lacón cocido — 80 g'], despues: ['Calienta el lacón en lonchas en el agua de la verdura los últimos 5 min y sírvelo con ella.'] },
  // Tortilla de grelos: grelos crudos, cocidos en el paso 1 (la tabla solo tiene grelos crudos).
  55: { cambiar: { Huevo: ['Huevo — ½', 'Pan rallado — 15 g'] } },
  132: { titulo: 'Espaguetis sin gluten al pesto de avellanas con pavo', sustituir: [[/\bla pasta\b/g, 'la pasta sin gluten']] },
  124: { titulo: 'Fideos sin gluten a la cazuela con magro de cerdo', sustituir: [[/\blos fideos\b/g, 'los fideos sin gluten']] },
  135: { sustituir: [[/\bel pan rallado\b/g, 'el pan sin gluten rallado']] },
  22: { cambiar: { 'Grelos cocidos y escurridos': ['Grelos — 150 g'] }, paso: [['Pica los grelos cocidos y escúrrelos bien.', 'Cuece los grelos 10 min en agua con sal, escúrrelos bien y pícalos.']] },
};

const UNIDAD = /^(\d+(?:[.,]\d+)?|½|¼)\s*(g|ml)\b/;
function lineaCompra(fila, linea, notas) {
  const [crudoNombre, q0 = ''] = linea.split(' — ');
  const esp = LINEA[fila] && LINEA[fila][crudoNombre.trim()];
  if (esp) { if (esp.nota) notas.push(esp.nota); return esp.compra; }
  const nombre = nombreDe(crudoNombre);
  const q = q0.trim();
  if (/opcional/i.test(q)) { notas.push(`Opcional: ${crudoNombre.trim().toLowerCase()}, ${q.replace(/,\s*opcional\s*\)/i, ')').replace(/\s*\(?opcional[^)]*\)?/i, '').trim()}.`.replace(', .', '.')); return null; }
  if (/\bo\b.*\d/.test(q) && !/ o /.test(crudoNombre)) throw new Error(`fila ${fila}: «${linea}» tiene otra cantidad: va en LINEA`);
  if (!q || /^al gusto$/i.test(q)) return nombre;
  let m;
  if ((m = q.match(UNIDAD))) return `${nombre} (${m[1]}${m[2]}${/con hueso/.test(q) ? ' con hueso' : ''})`;
  // «2 medianos (300 g)», «1 grande (300 g)», «2 (400 g)»: la pieza y su peso, que es lo que se lee.
  if ((m = q.match(/^(\d+(?:\s+\w+)?)\s*\((\d+)\s*g\)$/))) return `${nombre} (${m[1]}, ${m[2]}g)`;
  if ((m = q.match(/^(\d+|½|¼)$/))) return `${nombre} (${m[1]})`;
  if ((m = q.match(/^(\d+|½|¼)\s*\(/))) return `${nombre} (${m[1]})`;
  if ((m = q.match(/^(½|\d+)\s*cdta\b/))) return `${nombre} (${m[1]} cdita)`;
  if ((m = q.match(/^(½|\d+)\s*cdas?\b/))) return `${nombre} (${m[1]} cda)`;
  if ((m = q.match(/^(\d+ (?:diente|hoja|pizca|ramita|rodaja|chorrito|puñado)s?|unas hebras|unas hojas)/))) return `${nombre} (${m[1]})`;
  throw new Error(`fila ${fila}: no sé redactar «${linea}»`);
}

// ─── Precedentes del catálogo (mismo plateType y misma proteína) ─────────
const catalogo = dishes.map((d) => { const v = resolveDishComposition(d); return { ...d, claveP: (v.tupla && v.tupla.P) || v.claveP }; });
const ORDEN = { baja: 0, media: 1, alta: 2 };

const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
const VERDURA = {
  tomate: 'tomate', tomate_triturado: 'tomate', tomate_cherry: 'tomate', pimiento: 'pimientos', espinaca: 'espinacas',
  calabacin: 'calabacin', zanahoria: 'zanahoria', lechuga: 'lechuga', berenjena: 'berenjena', judia_verde: 'judias',
  champinon: 'champiñones', brocoli: 'brocoli', acelga: 'acelgas', col: 'repollo', esparrago: 'esparragos', grelos: 'grelos',
  guisantes: 'guisantes', maiz: 'maiz', brotes_soja: 'brotes_soja', edamame: 'edamame', cebolla: 'cebolla',
};

const r1 = (x) => Math.round(x);
const avisos = [];
const platos = [];
for (const fila of FILAS) {
  if (FUERA[fila]) throw new Error(`fila ${fila}: está fuera (${FUERA[fila]})`);
  const p = hoja.find((x) => x.fila_hoja === fila);
  const [plateType, tempFeel, emoji] = FICHA[fila];
  const notas = [];
  const anadida = VERDURA_ANADIDA[fila];
  const re = REESCRITO[fila] || {};
  const lineasHoja = p.ingredientes_por_racion_crudo.flatMap((l) => {
    const nom = l.split(' — ')[0].trim();
    if (re.cambiar && re.cambiar[nom]) return re.cambiar[nom];
    const ens = ENSALADA.find(([rx]) => rx.test(l));
    return ens ? ens[1] : [l];
  });
  for (const nom of Object.keys(re.cambiar || {})) if (!p.ingredientes_por_racion_crudo.some((l) => l.split(' — ')[0].trim() === nom)) throw new Error(`fila ${fila}: no encuentro la línea «${nom}»`);
  if (re.anadir) lineasHoja.splice(lineasHoja.findIndex((l) => /^(AOVE|Aceite)/.test(l)) >>> 0, 0, ...re.anadir);
  if (anadida) {
    const i = lineasHoja.findIndex((l) => /^Patata —/.test(l));
    if (i < 0) throw new Error(`fila ${fila}: sin patata donde añadir la verdura`);
    lineasHoja.splice(i + 1, 0, ...anadida.lineas);
    if (!p.elaboracion.includes(anadida.paso[0])) throw new Error(`fila ${fila}: no encuentro el paso «${anadida.paso[0]}»`);
  }
  let elaboracion = anadida ? p.elaboracion.flatMap((x) => (x === anadida.paso[0] ? [].concat(anadida.paso[1]) : [x])) : p.elaboracion;
  for (const [viejo, nuevo] of re.paso || []) {
    if (!elaboracion.includes(viejo)) throw new Error(`fila ${fila}: no encuentro el paso «${viejo}»`);
    elaboracion = elaboracion.map((x) => (x === viejo ? nuevo : x));
  }
  elaboracion = [...(re.antes || []), ...elaboracion, ...(re.despues || [])];
  for (const [rx, por] of re.sustituir || []) {
    if (!elaboracion.some((x) => rx.test(x))) throw new Error(`fila ${fila}: no encuentro ${rx} en la receta`);
    elaboracion = elaboracion.map((x) => x.replace(rx, por));
  }
  const titulo = (anadida && anadida.titulo) || re.titulo || p.plato;
  const compra = lineasHoja.map((l) => lineaCompra(fila, l, notas)).filter(Boolean);
  const lectura = leerComida({ shopping: compra, p1: '', p2: '' });
  if (lectura.sinCantidad.length) throw new Error(`fila ${fila}: sin cantidad ${lectura.sinCantidad}`);
  // Nutrientes y proteína principal, con la tabla.
  const tot = { kcal: 0, P: 0, F: 0, C: 0 };
  const protPorClave = {};
  for (const it of lectura.items) {
    const c = COMPOSICION[it.clave];
    if (!c) continue;
    const f = it.gramos / 100;
    tot.kcal += c.kcal * f; tot.P += c.proteina * f; tot.F += c.grasa * f; tot.C += c.hidratos * f;
    if (PROTEINA[it.clave]) protPorClave[it.clave] = (protPorClave[it.clave] || 0) + c.proteina * f;
  }
  // La que más aporta; si otra se queda a menos del 10 % (decisión de Javi del
  // 2026-12-17), manda la que define el plato: la que el nombre dice primero.
  const porProteina = {};
  for (const [k, v] of Object.entries(protPorClave)) porProteina[PROTEINA[k]] = (porProteina[PROTEINA[k]] || 0) + v;
  const orden = Object.entries(porProteina).sort((x, y) => y[1] - x[1]);
  const cerca = orden.filter(([, v]) => v >= 0.9 * orden[0][1]).map(([k]) => k);
  const enNombre = (k) => { const m = p.plato.toLowerCase().match(EN_NOMBRE[k] || /$^/); return m ? m.index : Infinity; };
  let claveP = cerca.length > 1 ? [...cerca].sort((x, y) => enNombre(x) - enNombre(y))[0] : orden[0][0];
  if (cerca.length > 1) avisos.push(`fila ${fila} ${p.plato}: diferencia de proteína menor del 10 % (${cerca.join(', ')}): manda ${claveP}, que el nombre dice primero`);
  if (claveP === 'corvina' && /lubina/i.test(p.plato)) claveP = 'lubina';
  const proteinType = TIPO[claveP];
  // Verdura del plato (ejes de verduraVocabulary.json): la que lleva 40 g o más; la cebolla, solo si pasa de 100 g.
  const verdura = [...new Set(lectura.items.filter((it) => VERDURA[it.clave] && it.gramos >= (it.clave === 'cebolla' ? 100 : 40)).map((it) => VERDURA[it.clave]))];
  // Ficha de engine2.
  const momento = p.momento === 'Comida' ? ['comida'] : p.momento === 'Cena' ? ['cena'] : ['comida', 'cena'];
  const energiaCocina = p.tiempo_min <= 30 ? 'bajo' : p.tiempo_min <= 75 ? 'medio' : 'alto';
  const precedentes = catalogo.filter((d) => d.plateType === plateType && d.claveP === claveP);
  const provisional = [];
  let leftoverQuality = 'baja'; let shelfLifeDays = 1; let batchable = false;
  if (precedentes.length) {
    leftoverQuality = precedentes.reduce((a, d) => (ORDEN[d.leftoverQuality] < ORDEN[a] ? d.leftoverQuality : a), 'alta');
    shelfLifeDays = Math.min(...precedentes.map((d) => d.shelfLifeDays));
    batchable = /genera|en cantidad|el doble|más piezas/i.test(p.ancla || '') && precedentes.some((d) => d.batchable);
  } else provisional.push('leftoverQuality', 'shelfLifeDays', 'batchable');
  // Receta: la de la hoja, sin las frases «sin ajo», más las notas. En un plato
  // sin gluten («Sí») cuya compra lleva pan sin gluten, el pan de la receta es ese.
  const panSG = /^Sí/.test(p.sin_gluten) && compra.some((l) => /^Pan sin gluten/.test(l));
  const receta = [...elaboracion, ...notas].map((s) => s.replace(/\s*\(sin ajo\)|,? sin ajo\b/gi, '').replace(/\s{2,}/g, ' '))
    .map((s) => (panSG ? s.replace(/\bpan\b(?! sin gluten)/g, 'pan sin gluten') : s));
  // p1: los tres primeros ingredientes con peso; p2: el resto, también con su cantidad (las raciones la reescriben).
  const conPeso = compra.filter((l) => !INGREDIENTES[reconocer(l.replace(/\s*\(.*$/, ''))].despreciable && /\(/.test(l) && !/\(condimento\)/.test(l));
  const principales = conPeso.filter((l) => !/^(AOVE|Aceite)/i.test(l));
  const aceite = conPeso.filter((l) => /^(AOVE|Aceite)/i.test(l));
  const p1 = principales.slice(0, 3).join(' · ');
  const p2 = [...principales.slice(3), ...aceite].join(' · ');
  const texto = [titulo, p1, p2, ...compra, ...receta].join(' · ');
  const al = alergenosDeTexto(texto);
  const id = `rec_${slug(p.plato)}`.slice(0, 60).replace(/_$/, '');
  platos.push({
    freeForm: true,
    recetarios: { fila, fuente: p.fuente, relacion: p.relacion, sinGluten: p.sin_gluten, frecuencia: p.frecuencia, ...(provisional.length ? { provisional } : {}) },
    ...(GRUPO_DE_FILA[fila] ? { grupo: GRUPO_DE_FILA[fila] } : {}),
    identity: {
      id, title: titulo, emoji, protein: claveP, proteinType, plateType,
      tags: ['recetarios', p.familia],
      containsGluten: al.has('gluten'),
      glutenFreeAdaptable: /^Adaptable/.test(p.sin_gluten),
      containsLactosa: al.has('lactosa'),
      verdura,
    },
    nutrition: { baseKcal: r1(tot.kcal), baseP: r1(tot.P), baseF: r1(tot.F), baseC: r1(tot.C), energyDensity: 'medium' },
    scaling: { primario: claveP, secundario: null, noEscalar: [], minScaleFactor: 0.6, maxScaleFactor: 1.5 },
    behavior: {
      slot: momento.map((m) => (m === 'cena' ? 'Ce' : 'C')),
      frecuencia: 'semanal',
      satietyScore: 4,
      digestiveLoad: 'medium',
      trainingProfile: { pre: true, post: true, highCarb: tot.C >= 50 },
      lightMealCompatible: tot.kcal <= 500,
      avoidInAggressiveCut: false,
      tiempo: p.tiempo_min,
      familiar: true,
    },
    content: { p1, p2, shopping: compra, recipe: receta },
    engine2: { rol: 'rotativo', batchable, leftoverQuality, shelfLifeDays, energiaCocina, momento, tempFeel, plateType, ...(esOcasional(p) ? { ocasional: true } : {}) },
  });
  if (orden.length > 1) avisos.push(`fila ${fila} ${p.plato}: claveP ${claveP} (${orden.map(([k, v]) => `${k} ${v.toFixed(1)} g`).join(', ')}; la segunda, a un ${Math.round(100 * (1 - orden[1][1] / orden[0][1]))} % de la primera)`);
}

const ids = new Set();
for (const c of platos) { if (ids.has(c.identity.id)) throw new Error(`id repetido ${c.identity.id}`); ids.add(c.identity.id); }

const cabecera = `/* ────────────────────────────────────────────────────────────────
 * RECETARIOS_COMBOS.js — platos de los recetarios, lotes 1 y 2 (D-124, D-126)
 * ────────────────────────────────────────────────────────────────
 * GENERADO por scripts/recetarios/generar.mjs a partir de
 * scripts/recetarios/platos-nuevos.json. No editar a mano: se cambia el
 * generador o la hoja y se vuelve a generar.
 *
 * Forma de FREEFORM_COMBOS.js v3.2 (lo que la app sabe componer) más:
 *   - engine2: la ficha de engine2 (schema.js), como en PLATOS_DIETA.js;
 *     «ocasional: true» en los que la hoja marca «Ocasional» (D-126).
 *   - grupo: grupo de variantes (GRUPOS_VARIANTES.js), si tiene.
 *   - identity.verdura: ejes de verdura (verduraVocabulary.json).
 *   - recetarios: de dónde sale (fila de la hoja, fuente, relación) y qué
 *     campos son provisionales (sin precedente en el catálogo).
 * La compra es de una ración de unas 2000 kcal; engine2 la ajusta a cada
 * persona (D-100). Los nutrientes salen de la tabla (composicion.js).
 * satietyScore, digestiveLoad y energyDensity son provisionales: engine2 no
 * los lee para decidir.
 * ──────────────────────────────────────────────────────────────── */

const congelar = (o) => { if (o && typeof o === 'object') { Object.values(o).forEach(congelar); Object.freeze(o); } return o; };

export const RECETARIOS_COMBOS = congelar(${JSON.stringify(platos, null, 2)});
`;
fs.writeFileSync(path.join(RAIZ, 'src/data/RECETARIOS_COMBOS.js'), cabecera);
console.log(`${platos.length} platos.`);
for (const a of avisos) console.log(a);
