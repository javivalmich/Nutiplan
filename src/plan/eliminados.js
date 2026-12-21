// Alimentos eliminados: lo que el usuario escribe en texto libre (OriginalPlanApp.jsx) y lo que quita del plan.
//
// Hasta ahora era una búsqueda literal de la palabra en el texto del plato: quien escribía «frijoles» seguía
// recibiendo el burrito de alubias negras, y quien escribía «legumbres», todas las legumbres. Desde el paso 1 de la
// legumbre como guarnición (Javi, 2026-11-23; D-103), además de la búsqueda literal, sin acentos, algunas palabras
// tienen sinónimos. Criterio conservador, como alergenos.js: ante la duda, se quita.
//   - «alubias», «judías», «frijoles» y «habichuelas»: todas las alubias (blancas, rojas, pintas, negras), frijoles,
//     habichuelas y fabes. Quien escribe «judías» sigue perdiendo también las judías verdes, por la búsqueda
//     literal (decisión de Javi).
//   - «habas»: también las habitas.
//   - «soja»: también edamame, tofu, tempeh y miso.
// La búsqueda es por palabra completa (ver eliminadoEn).
//   - «legumbres»: lo mismo que la intolerancia a legumbres (alergenos.js), con sus excepciones (judías verdes,
//     brotes de soja).
import { alergenosDeTexto } from '../engine2/nutrientes/alergenos.js';

export const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

const ALUBIAS = /alubia|frijol|habichuela|judias? (blanca|pinta|roja|negra)|fabes|fabada/;
const SINONIMOS = Object.freeze([
  [/^legumbres?$/, (t, original) => alergenosDeTexto(original).has('legumbres')],
  [/^(alubias?|judias?|frijol(es)?|habichuelas?)$/, (t) => ALUBIAS.test(t)],
  [/^habas?$/, (t) => /\bhab(as?|itas?)\b/.test(t)],
  [/^soja$/, (t) => /soja|edamame|tofu|tempeh|\bmiso\b/.test(t)],
]);

// Palabra completa, no trozo (encargo «quitar ingredientes», paso 1): antes «ajo» quitaba también «queso bajo en
// grasa» y las «patatas gajo». Cuentan el singular y el plural («huevo», «huevos»; «guisantes», «guisante») y los
// diminutivos en -illo/-ito («ajillo», «tomatitos»), y algunos derivados que no salen de la regla.
const LETRA = 'a-z\u00f1';
const escapar = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function formas(w) {
  const sing = /es$/.test(w) && w.length > 4 ? [w.slice(0, -2), w.slice(0, -1)] : /s$/.test(w) && w.length > 3 ? [w.slice(0, -1)] : [];
  const out = new Set([w, ...sing]);
  for (const b of [w, ...sing]) {
    out.add(`${b}s`); out.add(`${b}es`);
    if (/[aeo]$/.test(b)) for (const d of ['illo', 'illa', 'ito', 'ita']) { out.add(b.slice(0, -1) + d); out.add(`${b.slice(0, -1)}${d}s`); }
  }
  return [...out];
}
const DERIVADOS = Object.freeze({ cebolla: /encebollad[oa]s?/ });
// La expresión de cada palabra se compila una vez (el filtro la usa con cada plato del catálogo).
const RE_PALABRA = new Map();
function palabraEn(t, p) {
  let re = RE_PALABRA.get(p);
  if (!re) {
    const cuerpo = p.split(/\s+/).map((w) => `(?:${formas(w).map(escapar).join('|')})`).join('\\s+');
    re = new RegExp(`(^|[^${LETRA}])${cuerpo}(?=[^${LETRA}]|$)`);
    RE_PALABRA.set(p, re);
  }
  return re.test(t);
}
const FORMAS = new Map();
const formasDe = (p) => { if (!FORMAS.has(p)) FORMAS.set(p, formas(p)); return FORMAS.get(p); };

/** ¿Quita la palabra que escribió el usuario un plato con este texto? */
export function eliminadoEn(texto, palabra) {
  const p = norm(palabra);
  if (!p) return false;
  // «Caldo casero sin cebolla ni ajo», «mayonesa sin ajo» (SIBO, D-128): no los llevan.
  const t = norm(texto).replace(/\bsin (cebolla ni )?ajo\b/g, ' ');
  if (palabraEn(t, p)) return true;
  const sing = formasDe(p);
  if (sing.some((x) => DERIVADOS[x] && DERIVADOS[x].test(t))) return true;
  return SINONIMOS.some(([re, quita]) => re.test(p) && quita(t, String(texto || '')));
}
