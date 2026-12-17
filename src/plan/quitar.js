// quitar — alimentos quitados e intolerancias: se adapta el plato, salvo que lo quitado sea su protagonista (D-127;
// amplía D-103 y D-104).
//
// Alimento eliminado (la persona no come X) e intolerancia al huevo: lo quitado se quita o se cambia por otra cosa.
//   1. decidirQuitar: si toca un protagonista del plato, el plato no sale. Protagonistas: los de
//      src/data/protagonistas.js (redactados, de dieta y de los recetarios) o la proteína de la tupla (plantilla);
//      y siempre la proteína principal de la ficha (claveP). En plantilla, si es la verdura o el hidrato de la tupla
//      y la tupla con la pieza cambiada ya está en el catálogo, el plato no sale: ya sale el otro.
//   2. adaptarComidaQuitar: cada línea de la compra que lo lleva se quita o se cambia (primero lo que dice el plato
//      en protagonistas.js, si no la tabla general src/data/sustitutos.js; gana la primera que casa). El sustituto es
//      la primera opción que la persona come. Del texto se quita o se cambia solo el trozo afectado (como D-125), con
//      el artículo concordado. La compra conserva los gramos; el medidor recalcula.
// Intolerancia a la lactosa o al gluten: no se quita nada ni se cambia por otra cosa. Cada ingrediente pasa a su
// versión «sin» («queso rallado» → «queso rallado sin lactosa», «harina» → «harina sin gluten», «salsa de soja» →
// «salsa de soja sin gluten, tamari»). Bulgur y cuscús pasan a quinoa;
// las croquetas, a «croquetas … sin lactosa». Lo que no tiene versión ni sustituto (seitán) se queda.
//   3. Red de seguridad: si tras adaptar lo quitado sigue en algún texto, el plato no sale (`_fueraQuitar`). Para el
//      gluten, con la lista explícita de Javi y con alergenos.js, sin contar las versiones «sin gluten».
// Frutos secos, sésamo, pescado, marisco y soja siguen quitando el plato entero. SIBO sigue con fodmap.js, antes.
//
// Solo filtros y sustituciones en orden: no puntúa ni ordena platos.

import { SUSTITUTOS } from '../data/sustitutos.js';
import { PROTAGONISTAS } from '../data/protagonistas.js';
import { eliminadoEn, formas, norm } from './eliminados.js';
import { tieneAlergeno } from '../engine2/nutrientes/alergenos.js';
import { quitarAjoDeTexto, esSoloAjo } from '../engine2/nutrientes/fodmap.js';
import { leerComida } from './medidor/leerComida.js';

export const INTOLERANCIAS_ADAPTABLES = Object.freeze(['huevo', 'lactosa', 'gluten']);

// ─── Expresiones sin acentos ─────────────────────────────────────────────────────────────────────
const VARIANTES = { a: '[aá]', e: '[eé]', i: '[ií]', o: '[oó]', u: '[uúü]', n: '[nñ]' };
const reLibre = (palabra) => norm(palabra).split('').map((c) => VARIANTES[c] || c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('').replace(/ /g, '\\s+');
const L = 'A-Za-zÁÉÍÓÚáéíóúÑñÜü';
const ART = '(?:(?:el|la|los|las|un|una|unos|unas)\\s+)';
// Adjetivos que van con el ingrediente y se van con él.
const ADJ = '(?:\\s+(?:cherry|morad[ao]s?|dulces?|roj[ao]s?|verdes?|maduros?|frescas?|frescos?|tiern[ao]s?|pequeñ[ao]s?|nuev[ao]s?|ralladas?|rallados?|triturad[ao]s?|picad[ao]s?|en\\s+polvo|en\\s+juliana|al\\s+natural|negras?|blancas?|seco|secas?|para\\s+cocinar|dur[oa]s?|cocid[oa]s?|escalfad[oa]s?|pochad[oa]s?|batid[oa]s?|enter[oa]s?|encima))*';
const NUM = '(?:(?:\\d+(?:[.,]\\d+)?|½|medio|media)\\s+)';

// ─── Lo que la persona no come ───────────────────────────────────────────────────────────────────
// ─── Intolerancias con versión «sin» (decisión de Javi del 2026-12-17) ─────────────────────────────
// Con intolerancia a la lactosa o al gluten no se quita ni se cambia por otra cosa: cada ingrediente pasa a su
// versión sin lactosa o sin gluten («queso rallado» → «queso rallado sin lactosa», «harina» → «harina sin
// gluten»). Lo que no tiene versión sin gluten (seitán, cuscús, bulgur) se queda y el plato no sale.
// Las croquetas (de jamón, de pollo…) llevan bechamel: pasan a «Croquetas de jamón sin lactosa», como con el gluten.
const CROQUETAS = 'croquetas?(?: caseras?)?(?: de (?:jam[oó]n|pollo|bacalao|cocido|setas|espinacas|at[uú]n))?';
const RE_CROQUETAS = new RegExp(`(?<![${L}])${CROQUETAS}(?![${L}])`, 'i');
const LACTEOS = `${CROQUETAS}|leche|yogur(?:es)?|quesos?|mozzarella|parmesano|feta|reques[oó]n|ricotta|burrata|mantequilla|nata|bechamel|k[eé]fir|skyr|cuajada|crema de leche`;
const ADJ_LACTEO = 'congelad[ao]s?|fresco|frescos|batido|rallado|griego|natural|desnatad[oa]|semidesnatad[oa]|entera|light|0 ?%|curado|semicurado|tierno|de cabra|de oveja|manchego|en lonchas|tipo burgos|bajo en grasa|ligera|reducida|en dados|para cocinar|para montar|azul|cottage|de burgos|light rallado';
// Ingredientes con gluten que tienen versión sin gluten, y platos cuyo nombre ya dice el gluten («croquetas»).
const CON_GLUTEN = `harinas?(?: de trigo)?|pan rallado|panko|pan|pita|picatostes|masas?(?: de (?:empanada|pizza|hojaldre|empanadillas|quebrada))?|hojaldre|obleas(?: de gyoza)?|placas de (?:canel[oó]n|canelones|lasa[ñn]a)|lasa[ñn]as?|canel[oó]n(?:es)?|pastas?|espaguetis|macarrones|fideos|fideu[aá]|tallarines|gnocchi|[ñn]oquis|tortillas? (?:integral(?:es)?|de trigo)|wraps?|salsa de soja(?: baja en sal)?|soja baja en sal|salsa teriyaki|teriyaki|ponzu|salsa hoisin|cerveza|${CROQUETAS}|empanad[ao]s?|empanadillas?|rebozad[ao]s?|gyozas?|ramen|udon|tempura|bechamel|galletas?`;
const ADJ_GLUTEN = 'congelad[ao]s?|integral|integrales|dur[oa]|finos|corta|larga|de pueblo|de molde|blanco|blanca|brioche|tostad[oa]s?|para burger|de hamburguesa|grande|pequeñ[oa]|del d[ií]a anterior|caser[oa]s?|gallega|fresca|seca|rubia|negra|baja en sal|espesa|fina';
// Lo que no lleva gluten aunque lo nombre: «X sin gluten», trigo sarraceno, fideos de arroz, harina de maíz, tamari…
const NO_GLUTEN_DETRAS = /^\s+(sin gluten|de (arroz|ma[ií]z|garbanzos?|lentejas?|trigo sarraceno|miso|s[eé]samo|curry|tomate|gochujang|aceitunas|chile))/i;
const NO_LACTOSA_DETRAS = /^\s+(sin lactosa|de (coco|tigre|almendras?|arroz|avena|soja|cacahuete)|vegetal|vegan[oa])/i;

function versionSinDe(palabras, adjetivos, sufijo, noDetras) {
  const re = new RegExp(`(?<![${L}])(${palabras})((?:\\s+(?:${adjetivos}))*)(?![${L}])`, 'gi');
  // «Masa sin gluten para empanada sin gluten» → «Masa para empanada sin gluten»: una vez por trozo.
  // Solo dentro de un mismo ingrediente: a 1 o 2 palabras y sin saltar «y», «e», «o» ni «con» («la bechamel sin lactosa
  // y el queso…», «del pan sin gluten pueden usarse 20 g de fideos sin gluten»).
  const doble = new RegExp(` ${sufijo}((?:\\s(?!(?:y|e|o|con)\\s)[^\\s,.;:·()]+){1,2}) ${sufijo}`, 'gi');
  return (texto) => {
    if (texto == null) return texto;
    const t = String(texto).replace(re, (m, w, adj, off, str) => {
      if (noDetras.test(str.slice(off + m.length))) return m;
      if (/^(harina|harinas) de trigo$/i.test(w)) return `${w.replace(/ de trigo$/i, '')}${adj} ${sufijo}`;
      return `${m} ${sufijo}`;
    });
    return t.replace(doble, (m, entre) => `${entre} ${sufijo}`);
  };
}
const sinLactosaEnTexto = versionSinDe(LACTEOS, ADJ_LACTEO, 'sin lactosa', NO_LACTOSA_DETRAS);
// «Pan de espelta de masa madre o sin gluten»: el plato ya da la opción; se queda la versión sin gluten.
const O_SIN_GLUTEN = /\b(pan|pasta|harina)\b[^,·()]*?\s+o\s+sin gluten/gi;
const soloVersionSinGluten = versionSinDe(CON_GLUTEN, ADJ_GLUTEN, 'sin gluten', NO_GLUTEN_DETRAS);
// Bulgur y cuscús no tienen versión sin gluten: pasan a quinoa (Javi, revisión del PR #41), también en el nombre
// («tabulé de quinoa»). La quinoa se cuece; no basta con hidratarla.
const CEREAL = '(?:bulgur|cusc[uú]s)(?:\\s+(?:fino|integral|grueso))?';
const A_QUINOA = [
  [new RegExp(`\\bhidrata(?:\\s+el)?\\s+${CEREAL}\\b`, 'gi'), 'cuece la quinoa'],
  [new RegExp(`\\b(del|al|el)\\s+${CEREAL}\\b`, 'gi'), (m, a) => `${{ del: 'de la', al: 'a la', el: 'la' }[a.toLowerCase()]} quinoa`],
  [new RegExp(`\\b${CEREAL}\\b`, 'gi'), 'quinoa'],
];
const aQuinoa = (t) => {
  let r = t;
  for (const [re, por] of A_QUINOA) r = r.replace(re, (...a) => { const x = typeof por === 'function' ? por(...a) : por; return /^[A-ZÁÉÍÓÚ]/.test(a[0]) ? x[0].toUpperCase() + x.slice(1) : x; });
  return r;
};
/** Versión sin gluten de un texto: «… sin gluten», la opción sin gluten si el plato ya la da, y bulgur o cuscús → quinoa. */
const sinGlutenEnTexto = (t) => (t == null ? t : soloVersionSinGluten(aQuinoa(String(t).replace(O_SIN_GLUTEN, '$1 sin gluten'))));
// Para detectar: se borran las versiones «sin» (el ingrediente, sus adjetivos y el «sin X») y las excepciones.
// Hasta 5 palabras entre el ingrediente y el «sin X», sin saltar «y», «e», «o», «con» ni signos («pan integral para
// burger sin gluten», «queso bajo en grasa sin lactosa»).
const reBorrar = (palabras, adjetivos, sufijo) => new RegExp(`(?<![${L}])(?:${palabras})(?:\\s+(?!(?:y|e|o|con)\\s)[${L}0-9%]+){0,5}\\s+${sufijo}`, 'gi');
const BORRA_SIN_GLUTEN = reBorrar(CON_GLUTEN, ADJ_GLUTEN, 'sin gluten');
const BORRA_SIN_LACTOSA = reBorrar(LACTEOS, ADJ_LACTEO, 'sin lactosa');
const NO_GLUTEN = /(\S+ )?sin gluten|trigo sarraceno|tamari|\b(fideos|pasta|espaguetis|harina|pan|tortillas?)\s+de\s+(arroz|ma[ií]z|garbanzos?|lentejas?|trigo sarraceno)\b|pasta de (miso|s[eé]samo|curry|tomate|gochujang|aceitunas|chile)/gi;
const sinExcepcionesGluten = (t) => String(t || '').replace(BORRA_SIN_GLUTEN, ' ').replace(NO_GLUTEN, ' ');
const sinExcepcionesLactosa = (t) => String(t || '').replace(BORRA_SIN_LACTOSA, ' ');
// Lista explícita de Javi: si tras adaptar queda cualquiera, el plato no sale.
const GLUTEN_LISTA = /\b(trigo|harinas?|pan|pan rallado|pastas?|espaguetis|macarrones|fideos|tallarines|lasa[ñn]as?|canel[oó]n(es)?|cusc[uú]s|bulgur|cebada|centeno|cerveza|salsa de soja|seit[aá]n|obleas?|masas?)\b/i;

/** Lo que el perfil no come y se puede adaptar: alimentos eliminados e intolerancias adaptables. */
// Se guarda por lista de eliminados e intolerancias: el filtro lo pide con cada plato del catálogo.
const QUITADOS = new Map();
export function quitadosDe(profile) {
  const k = JSON.stringify([(profile && profile.eliminatedFoods) || [], (profile && profile.intolerances) || []]);
  if (!QUITADOS.has(k)) QUITADOS.set(k, Object.freeze(calcularQuitados(profile)));
  return QUITADOS.get(k);
}
function calcularQuitados(profile) {
  const out = [];
  for (const e of (profile && profile.eliminatedFoods) || []) {
    const w = String(e).trim();
    if (!w) continue;
    const ws = norm(w).split(/\s+/);
    const palabras = ws.length === 1 ? formas(ws[0]).map(reLibre).join('|') : reLibre(w);
    out.push({ clave: norm(w), etiqueta: `alimento eliminado: «${w}»`, afecta: (t) => eliminadoEn(t, w), palabras, ajo: ws.length === 1 && ['ajo', 'ajos'].includes(ws[0]) });
  }
  const intol = new Set((profile && profile.intolerances) || []);
  if (intol.has('huevo')) out.push({ clave: 'huevo', intolerancia: 'huevo', etiqueta: 'intolerancia: huevo', afecta: (t) => tieneAlergeno(t, 'huevo'), palabras: 'huevos?|claras?|yemas?' });
  if (intol.has('lactosa')) out.push({ clave: 'lactosa', intolerancia: 'lactosa', etiqueta: 'intolerancia: lactosa', afecta: (t) => { const x = sinExcepcionesLactosa(t); return tieneAlergeno(x, 'lactosa') || RE_CROQUETAS.test(x); }, palabras: LACTEOS });
  if (intol.has('gluten')) out.push({ clave: 'gluten', intolerancia: 'gluten', etiqueta: 'intolerancia: gluten', afecta: (t) => { const x = sinExcepcionesGluten(t); return tieneAlergeno(x, 'gluten') || GLUTEN_LISTA.test(x); }, palabras: CON_GLUTEN });
  return out;
}

export const conQuitar = (profile) => quitadosDe(profile).length > 0;

// Gluten y lactosa tienen versión «sin» (pasta sin gluten, yogur sin lactosa): un protagonista que la tiene no
// echa el plato.
const versionSin = (texto, q) => (q.intolerancia === 'gluten' ? sinGlutenEnTexto(texto) : q.intolerancia === 'lactosa' ? sinLactosaEnTexto(texto) : texto);

// ─── Protagonistas (decidirQuitar) ───────────────────────────────────────────────────────────────
const tuplaDeId = (id) => { if (!String(id).startsWith('[')) return null; try { return JSON.parse(id); } catch { return null; } };
const NOMBRE_PIEZA = Object.freeze({
  brocoli: 'brócoli', espinacas: 'espinacas', judias: 'judías verdes', calabacin: 'calabacín', pimientos: 'pimientos', zanahoria: 'zanahoria',
  tomate: 'tomate', pepino: 'pepino', lechuga: 'lechuga', berenjena: 'berenjena', coles: 'coles', puerro: 'puerro', 'champiñones': 'champiñones',
  esparragos: 'espárragos', alcachofa: 'alcachofa', calabaza: 'calabaza', acelgas: 'acelgas',
  arroz: 'arroz', patata: 'patata', boniato: 'boniato', quinoa: 'quinoa', pasta: 'pasta',
});
const PIEZA_DE_NOMBRE = Object.freeze({
  'judia verde': 'judias', 'judias verdes': 'judias', brocoli: 'brocoli', calabacin: 'calabacin', berenjena: 'berenjena', espinacas: 'espinacas',
  acelgas: 'acelgas', zanahoria: 'zanahoria', calabaza: 'calabaza', pimiento: 'pimientos', pepino: 'pepino', tomate: 'tomate',
  patata: 'patata', boniato: 'boniato', arroz: 'arroz', quinoa: 'quinoa', lechuga: 'lechuga',
});
const textoProteina = (clave) => String(clave || '').replace(/_/g, ' ').replace(/\b(conserva|seco|cocid[oa]s?|fresco)\b/g, '').trim();

/**
 * ¿Sale el plato? null si sale (adaptado o tal cual); si no, el motivo.
 * @param {{id:string, nombre:string, claveP?:string}} dish ficha del catálogo
 * @param {Array} quitados de quitadosDe
 * @param {Set<string>} idsCatalogo ids del catálogo, para no duplicar un plato de plantilla
 */
export function decidirQuitar(dish, quitados, idsCatalogo) {
  if (!quitados.length) return null;
  const tupla = tuplaDeId(dish.id);
  const datos = PROTAGONISTAS[dish.id];
  const protagonistas = [...(datos ? datos.protagonistas : []), ...(tupla ? [textoProteina(tupla[1])] : []), ...(dish.claveP ? [textoProteina(dish.claveP)] : [])];
  for (const q of quitados) {
    const p = protagonistas.find((x) => x && q.afecta(versionSin(x, q)));
    if (p) return `${q.etiqueta} (protagonista: ${p})`;
  }
  if (!tupla && !datos) return null; // sin datos: lo decide el filtro de siempre por el texto
  if (tupla) {
    for (const k of [2, 3, 4]) {
      const pieza = tupla[k];
      if (!pieza || !NOMBRE_PIEZA[pieza]) continue;
      const q = quitados.find((x) => x.afecta(NOMBRE_PIEZA[pieza]));
      if (!q) continue;
      for (const op of opcionesDe(NOMBRE_PIEZA[pieza], null, quitados)) {
        const nueva = PIEZA_DE_NOMBRE[norm(op)];
        if (!nueva) continue;
        const id = JSON.stringify(tupla.map((v, i) => (i === k ? nueva : v)));
        if (idsCatalogo && idsCatalogo.has(id)) return `${q.etiqueta} (${NOMBRE_PIEZA[pieza]}: ya sale el mismo plato con ${op.toLowerCase()})`;
      }
    }
  }
  return null;
}

// ─── Sustitutos ──────────────────────────────────────────────────────────────────────────────────
// Sustitutos de la hoja escritos como frase (propuesta, punto 3, aprobada por Javi).
const LIBRES = Object.freeze({
  'otra hoja verde': () => ['Canónigos', 'Rúcula', 'Espinacas frescas'],
  'el que la persona coma, o pimiento': () => ['Maíz', 'Guisantes', 'Pimiento'],
  'patata o arroz (lo hace ya la guarnicion de engine2)': () => null,
  'sal y un chorrito de limon': () => ['Limón'],
  'caldo de verduras o agua': () => ['Caldo de verduras', 'Agua'],
  'yogur natural con limon': () => ['Yogur natural'],
  'la otra de las dos, o judia verde': (nombre) => (/acelga/.test(norm(nombre)) ? ['Espinacas', 'Judía verde'] : ['Acelgas', 'Judía verde']),
});
const SIN = Symbol('sin');

function parsear(sustituto, nombre) {
  if (!sustituto) return [SIN];
  const libre = LIBRES[norm(sustituto)];
  if (libre) { const r = libre(nombre); return r ? [...r, SIN] : null; }
  // «(o sin cebolla)», «, o sin pan»: quitarlo, que es lo que se hace siempre cuando no queda opción.
  const s = sustituto.replace(/\s*\(o sin [^)]*\)\s*$/i, '').replace(/,\s*o sin .*$/i, '');
  const ops = s.split(/,?\s+o\s+/).map((x) => x.trim()).filter(Boolean).map((x) => x.charAt(0).toUpperCase() + x.slice(1));
  return [...ops, SIN];
}

/** Acción para un ingrediente: [opciones en orden] (la última, SIN = quitarlo) o null si no hay regla. */
function accionDe(nombre, datos) {
  const n = norm(nombre);
  // Una fila de la hoja que junta varios ingredientes («Ensalada de tomate y cebolla») no casa por trozo: la
  // regla es de uno de ellos y no se sabe de cuál.
  const casa = (de) => { const d = norm(de); return d && (n === d || n.split(' ')[0] === d.split(' ')[0] || (!/\sy\s/.test(d) && (n.includes(d) || d.includes(n)))); };
  if (datos) {
    const c = datos.seCambia.find(([de]) => casa(de));
    if (c) return parsear(c[1], nombre);
    if (datos.seQuita.some(casa)) return [SIN];
  }
  const fila = SUSTITUTOS.find((s) => new RegExp(s.patron).test(n));
  if (!fila) return null;
  return fila.accion === 'quita' ? [SIN] : parsear(fila.sustituto, nombre);
}

/** Opciones que la persona come para un ingrediente (sin SIN). */
function opcionesDe(nombre, datos, quitados) {
  const ops = accionDe(nombre, datos) || [];
  return ops.filter((o) => o !== SIN && !quitados.some((q) => q.afecta(o)));
}

// ─── Género y número del sustituto, para el artículo ─────────────────────────────────────────────
function generoNumero(nombre) {
  const w = norm(nombre).split(/\s+/)[0];
  const plural = /s$/.test(w) && !['arroz', 'maiz'].includes(w);
  const fem = /as?$/.test(w) || ['leche', 'coliflor', 'sal', 'judia', 'judias'].includes(w);
  return { plural, fem };
}
const ARTICULO = { def: { mf: ['el', 'la'], pl: ['los', 'las'] }, ind: { mf: ['un', 'una'], pl: ['unos', 'unas'] } };
function articulo(original, nombre) {
  const a = norm(original);
  const tipo = /^(un|una|unos|unas)$/.test(a) ? 'ind' : 'def';
  const { plural, fem } = generoNumero(nombre);
  const r = ARTICULO[tipo][plural ? 'pl' : 'mf'][fem ? 1 : 0];
  return /^[A-ZÁÉÍÓÚ]/.test(original) ? r.charAt(0).toUpperCase() + r.slice(1) : r;
}
const enTexto = (nombre) => (/^AOVE$/.test(nombre) ? nombre : nombre.charAt(0).toLowerCase() + nombre.slice(1));

// ─── Cirugía de texto ────────────────────────────────────────────────────────────────────────────
function patron(palabras) {
  return `${ART}?(?:${palabras})${ADJ}`;
}
function borde(re) { return `(?<![${L}])${re}(?![${L}])`; }

const VERBOS_SOLO = '(?:a[ñn]ade|echa|incorpora|agrega|espolvorea|termina con|decora con|sirve con|acompa[ñn]a con)';
// Frases cuyo único objeto es el ingrediente («Hierve los huevos 10 min, pélalos y córtalos en cuartos.»): si
// detrás del verbo y el ingrediente no se nombra ningún otro de la compra, la frase se va entera.
// Las expresiones de cada alimento quitado se compilan una vez.
const REGLAS = new Map();
function reglasDe(palabras) {
  if (REGLAS.has(palabras)) return REGLAS.get(palabras);
  // Con su cantidad entre paréntesis detrás, si la lleva («Cebolla (40g)»).
  const X = borde(`${NUM}?${patron(palabras)}(?:\\s*\\([^)]*\\))?`);
  const r = {
    frase: new RegExp(`^[${L}]+\\s+${borde(`${NUM}?${patron(palabras)}`)}`, 'i'),
    trozos: [
      // Frase que solo añade el ingrediente: fuera entera.
      [new RegExp(`(^|(?<=[.!?]\\s))${VERBOS_SOLO}\\s+${X}(\\s+\\d+\\s*min)?(\\s+(por encima|al final|al servir))?\\s*\\.(?=\\s|$)`, 'gi'), ''],
      // «limón, orégano y ajo» → «limón y orégano».
      [new RegExp(`,\\s*([^,.;·()]+?)\\s+y\\s+${X}(?!\\s*,)`, 'gi'), (m, x) => ` y ${x}`],
      [new RegExp(`\\bcon\\s+${X}\\s+y\\s+`, 'gi'), 'con '],
      [new RegExp(`\\s+y\\s+${X}\\s*,`, 'gi'), ','],
      [new RegExp(`,\\s*${X}`, 'gi'), ''],
      [new RegExp(`(^|(?<=[\\s·(]))${X},\\s*`, 'gi'), ''],
      [new RegExp(`\\s+y\\s+${X}`, 'gi'), ''],
      [new RegExp(`(^|(?<=[\\s·(]))${X}\\s+y\\s+`, 'gi'), ''],
      [new RegExp(`\\s+con\\s+${X}`, 'gi'), ''],
      [new RegExp(`\\s*·\\s*${X}(?=\\s*(·|$))`, 'gi'), ''],
    ],
  };
  REGLAS.set(palabras, r);
  return r;
}

function quitarFrases(texto, q, otros) {
  const X = reglasDe(q.palabras).frase;
  const sobra = (f) => {
    const m = f.match(X);
    if (!m) return false;
    const resto = norm(f.slice(m[0].length));
    return !otros.some((o) => resto.includes(o));
  };
  const frases = String(texto).split(/(?<=[.!?])\s+/);
  const quedan = frases.map((f) => {
    // «Opcional: 50 g de atún.»: lo opcional que se quita se va entero.
    if (/^opcional\b/i.test(f) && q.afecta(f)) return '';
    // Por oraciones separadas por «;» («Dora el ajo picado sin que se queme; añade la harina…»).
    const partes = f.split(/;\s*/);
    const siguen = partes.filter((p) => !sobra(p));
    if (siguen.length === partes.length) return f;
    if (!siguen.length) return '';
    const r = siguen.join('; ').replace(/^[a-záéíóúñ]/, (c) => c.toUpperCase());
    return /[.!?]$/.test(r) ? r : `${r}.`;
  }).filter(Boolean);
  const nuevo = quedan.join(' ');
  return nuevo === String(texto) ? texto : nuevo;
}

function quitarDeTexto(texto, q, otros = []) {
  if (texto == null) return texto;
  let t = String(texto);
  if (q.ajo) t = quitarAjoDeTexto(t);
  t = quitarFrases(t, q, otros);
  const reglas = reglasDe(q.palabras).trozos;
  for (const [re, por] of reglas) t = t.replace(re, por);
  return limpiar(t, texto);
}

function cambiarEnTexto(texto, q, nombre, opcion) {
  if (texto == null) return texto;
  const nom = reLibre(nombre.replace(/\s*\(.*$/, ''));
  // El nombre de la compra («Tomate rallado») o, si no está, las palabras del alimento quitado.
  // Con el artículo, «medio/media» delante y el participio de detrás («media cebolla picada» → «medio puerro picado»).
  // Con intolerancias, solo el nombre de la línea: las palabras del alérgeno nombran también otras cosas.
  const alt = q.intolerancia ? nom : `${nom}|(?:${q.palabras})${ADJ}`;
  const re = new RegExp(borde(`(${ART})?(medi[oa]s?\\s+)?(?:${alt})(\\s+[a-záéíóúñ]+(?:ad|id)[oa]s?(?![${L}]))?`), 'gi');
  const { plural, fem } = generoNumero(opcion);
  const concuerda = (w) => w.replace(/[oa]s?$/i, (fem ? 'a' : 'o') + (plural ? 's' : ''));
  const t = String(texto).replace(re, (m, art, medio, part) => {
    let nuevo = enTexto(opcion);
    if (medio) nuevo = `${concuerda(medio.trim())} ${nuevo}`;
    if (part) nuevo += ` ${concuerda(part.trim())}`;
    if (!art) return /^[A-ZÁÉÍÓÚÑ]/.test(m) ? nuevo.charAt(0).toUpperCase() + nuevo.slice(1) : nuevo;
    return `${articulo(art.trim(), opcion)} ${nuevo}`;
  });
  return limpiar(t, texto);
}

const LIMPIEZA = [
  [/\s{2,}/g, ' '],
  [/\s+([,.)])/g, '$1'],
  [/\(\s+/g, '('],
  [/,\s*,/g, ','],
  [/·\s*·/g, '·'],
  [/\bcon\s+y\b/gi, 'con'],
  [/\b(con|y)\s*(?=[·,.]|$)/gi, ''],
  [/^\s*[·,]\s*/g, ''],
  [/\s*[·,]\s*$/g, ''],
  [/\s+([,.)])/g, '$1'],
  [/\.\s*\./g, '.'],
];
function limpiar(t, original) {
  let s = t;
  for (const [re, por] of LIMPIEZA) s = s.replace(re, por);
  s = s.trim();
  if (/^[A-ZÁÉÍÓÚÑ]/.test(String(original).trim())) s = s.replace(/^[a-záéíóúñ]/, (c) => c.toUpperCase());
  return s;
}

// ─── Crudo o cocinado ─────────────────────────────────────────────────────────────────────────────
const SOLO_CRUDO = /^(pepino|lechuga|canonigos|rucula)\b/;
const VERBO_COCINA = /\b(sofrito|cuece|cuec|sofr[ií]e|guisa|hornea|rehoga|pocha|cocina|saltea|asa|hierve|echa|a[ñn]ade|incorpora|dora|fr[ií]e|estofa|cubre|haz (la|una) (salsa|bolo))/i;
/** ¿La receta cocina el ingrediente? (alguna frase lo nombra junto a un verbo de cocinar). Ante la duda, cocinado:
 * el pimiento vale crudo y cocinado; el pepino, solo crudo. */
function cocinaEn(meal, nombre) {
  const w = reLibre(norm(nombre).split(/\s+/)[0]);
  const re = new RegExp(`(?<![${L}])${w}`, 'i');
  return (meal.recipe || []).filter((p) => typeof p === 'string').flatMap((p) => p.split(/(?<=\.)\s+/))
    .some((f) => re.test(f) && VERBO_COCINA.test(f));
}

// ─── Compra ──────────────────────────────────────────────────────────────────────────────────────
function cantidadDe(linea) {
  const paren = (linea.match(/\(([^)]*)\)/) || [])[1];
  if (paren && /\d\s*(g|ml)\b/i.test(paren)) return `(${paren})`;
  const it = leerComida({ shopping: [linea] }).items[0];
  if (it && it.gramos) return `(${Math.round(it.gramos)} g)`;
  return paren ? `(${paren})` : '';
}

// ─── Comida completa ─────────────────────────────────────────────────────────────────────────────
const campos = (m) => [m.title, m.p1, m.p2, ...(m.shopping || []), ...((m.recipe || []).filter((x) => typeof x === 'string'))];
const textoDe = (m) => campos(m).filter(Boolean).join(' · ');

/**
 * La comida sin lo que la persona no come. Idempotente (adaptadoQuitar). Si queda algo, `_fueraQuitar` con el motivo.
 * Sin datos del plato (desayunos, comidas libres) no toca nada.
 */
export function adaptarComidaQuitar(meal, quitados) {
  if (!meal || !quitados.length || meal.adaptadoQuitar) return meal;
  const id = meal._dishId;
  const datos = id ? PROTAGONISTAS[id] : null;
  const plantilla = !!(meal._componer || (id && String(id).startsWith('[')));
  if (!datos && !plantilla) return meal;
  let m = { ...meal, shopping: [...(meal.shopping || [])], recipe: Array.isArray(meal.recipe) ? [...meal.recipe] : meal.recipe };
  const hechos = [];
  // Otros ingredientes de la compra (primera palabra), para saber si una frase habla de algo más.
  // Se calcula una vez por cambio de la compra, no en cada campo de texto.
  const otrosCache = new Map();
  const otrosDe = (q) => {
    const k = `${q.clave}|${m.shopping.join('|')}`;
    if (!otrosCache.has(k)) otrosCache.set(k, m.shopping.filter((l) => !q.afecta(l)).map((l) => norm(l.replace(/\s*\(.*$/, '')).split(/[\s:]+/).find((w) => w.length >= 4)).filter(Boolean));
    return otrosCache.get(k);
  };
  const mapTextos = (f) => {
    m.title = f(m.title); m.p1 = f(m.p1); m.p2 = f(m.p2);
    if (Array.isArray(m.recipe)) m.recipe = m.recipe.map((p) => (typeof p === 'string' ? f(p) : p)).filter((p) => p !== '');
  };
  for (const q of quitados) {
    if (!q.afecta(textoDe(m))) continue;
    // Lactosa y gluten: cada ingrediente pasa a su versión «sin»; lo que no la tiene se queda y lo ve la red de
    // seguridad. Nunca se quita ni se cambia por otra cosa.
    if (q.intolerancia === 'lactosa' || q.intolerancia === 'gluten') {
      const sinX = q.intolerancia === 'lactosa' ? sinLactosaEnTexto : sinGlutenEnTexto;
      const antesTexto = textoDe(m);
      const n0 = hechos.length;
      mapTextos(sinX);
      m.shopping = m.shopping.map((l) => {
        const nueva = sinX(l).replace(/^(salsa de soja|soja)( baja en sal)? sin gluten/i, 'Salsa de soja sin gluten, tamari');
        if (nueva !== l) hechos.push({ alimento: q.clave, accion: 'cambia', de: l.replace(/\s*\(.*$/, '').trim(), a: nueva.replace(/\s*\(.*$/, '').trim() });
        return nueva;
      });
      if (hechos.length === n0 && textoDe(m) !== antesTexto) hechos.push({ alimento: q.clave, accion: 'cambia', de: q.clave, a: `sin ${q.clave}` });
      continue;
    }
    const compra = [];
    for (const linea of m.shopping) {
      if (!q.afecta(linea)) { compra.push(linea); continue; }
      const nombre = linea.replace(/\s*\(.*$/, '').trim();
      if (q.ajo && esSoloAjo(linea)) { hechos.push({ alimento: q.clave, accion: 'quita', de: nombre }); mapTextos((t) => quitarDeTexto(t, q, otrosDe(q))); continue; }
      const ops = accionDe(nombre, datos);
      if (!ops) { compra.push(linea); continue; } // sin regla: lo verá la red de seguridad
      // La primera opción que la persona come, que no esté ya en el plato («pepino, pepino») y que valga
      // cocinada si el plato la cocina (el pepino, solo en crudo).
      const yaEsta = (o) => m.shopping.some((l) => l !== linea && norm(l).split(/[\s(]/)[0] === norm(o).split(' ')[0]);
      const cocinado = cocinaEn(m, nombre);
      const op = ops.find((o) => o === SIN || (!quitados.some((x) => x.afecta(o)) && !yaEsta(o) && !(cocinado && SOLO_CRUDO.test(norm(o)))));
      if (op === SIN || op === undefined) {
        // Quitar: si la línea lleva algo más («Ajo y perejil»), se queda lo demás.
        const resto = quitarDeTexto(nombre, q);
        if (resto && !q.afecta(resto) && /[a-záéíóúñ]{3}/i.test(resto) && norm(resto) !== norm(nombre)) compra.push(`${resto}${linea.slice(nombre.length)}`);
        hechos.push({ alimento: q.clave, accion: 'quita', de: nombre });
        mapTextos((t) => quitarDeTexto(t, q, otrosDe(q)));
      } else {
        const cant = cantidadDe(linea);
        compra.push(`${op}${cant ? ` ${cant}` : ''}`);
        hechos.push({ alimento: q.clave, accion: 'cambia', de: nombre, a: op });
        mapTextos((t) => cambiarEnTexto(t, q, nombre, op));
      }
    }
    m.shopping = compra;
    // Lo que el texto nombra y la compra no (aliños, salsas): se quita del texto.
    if (q.afecta([m.title, m.p1, m.p2, ...(m.recipe || [])].filter((x) => typeof x === 'string').join(' · '))) mapTextos((t) => quitarDeTexto(t, q, otrosDe(q)));
  }
  const resto = quitados.find((q) => q.afecta(textoDe(m)));
  return { ...m, adaptadoQuitar: true, ...(hechos.length ? { _quitado: hechos } : {}), ...(resto ? { _fueraQuitar: `${resto.etiqueta} (queda en el texto tras adaptar)` } : {}) };
}

/** Solo el título (comida doble: cada plato ya se adaptó por separado). */
export function adaptarTituloQuitar(titulo, quitados) {
  let t = titulo;
  for (const q of quitados) if (q.afecta(t)) t = q.intolerancia === 'lactosa' || q.intolerancia === 'gluten' ? versionSin(t, q) : quitarDeTexto(t, q);
  return t;
}
