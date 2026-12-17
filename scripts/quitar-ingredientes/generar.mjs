// Genera los datos de «quitar ingredientes en vez de quitar platos» (encargo de Javi, 2026-12-16, paso 2) a partir
// de los dos CSV preparados en Claude Web, que viven junto a este script:
//   - sustitutos.csv            → src/data/sustitutos.js
//   - ingredientes-por-plato.csv → src/data/protagonistas.js
// Solo datos: el motor decide con ellos (filtros y sustituciones en orden), no los puntúa.
//
// Casado de platos:
//   - Catálogo (plantilla): no entran en protagonistas.js; el protagonista es la proteína de la tupla.
//   - Catálogo (redactado): por id (dishes.json, PLATOS_DIETA con reservas).
//   - Hoja (libros): el id del CSV es el título original de la hoja. Se casa con su fila en platos-nuevos.json y,
//     por la fila, con el combo de RECETARIOS_COMBOS (recetarios.fila), que puede tener otro título (D-126).
//   Lo que no casa se lista en casado.md, igual que los platos del catálogo sin fila en el CSV.
//
// Uso: node --import ./scripts/banco/resolver.mjs scripts/quitar-ingredientes/generar.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '../..');
const R = new URL('../../', import.meta.url).href;
const { catalogoApp } = await import(R + 'src/plan/catalogo.js');
const { PLATOS_DIETA } = await import(R + 'src/data/PLATOS_DIETA.js');
const { RECETARIOS_COMBOS } = await import(R + 'src/data/RECETARIOS_COMBOS.js');
const HOJA = JSON.parse(fs.readFileSync(path.join(RAIZ, 'scripts/recetarios/platos-nuevos.json'), 'utf8'));

// ─── CSV con «;» y comillas ──────────────────────────────────────────────────────────────────────
function leerCsv(archivo) {
  const s = fs.readFileSync(path.join(AQUI, archivo), 'utf8').replace(/^﻿/, '').replace(/\r\n?/g, '\n');
  const filas = [];
  let fila = [], campo = '', comillas = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (comillas) {
      if (c === '"' && s[i + 1] === '"') { campo += '"'; i++; } else if (c === '"') comillas = false; else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === ';') { fila.push(campo); campo = ''; }
    else if (c === '\n') { fila.push(campo); filas.push(fila); fila = []; campo = ''; }
    else campo += c;
  }
  if (campo || fila.length) { fila.push(campo); filas.push(fila); }
  const cab = filas.shift();
  return filas.filter((f) => f.some((x) => x.trim())).map((f) => Object.fromEntries(cab.map((k, i) => [k, (f[i] || '').trim()])));
}

const VACIO = /^[—–-]?$/; // «—»: la hoja no pone nada
const lista = (s) => String(s || '').split('·').map((x) => x.trim()).filter((x) => !VACIO.test(x));
const cambios = (s) => String(s || '').split('|').map((x) => x.trim()).filter((x) => !VACIO.test(x)).map((x) => {
  const [de, a] = x.split('→').map((y) => y.trim());
  return [de, a || ''];
});

// ─── sustitutos.js ───────────────────────────────────────────────────────────────────────────────
const sust = leerCsv('sustitutos.csv');
const ACCION = { 'Se quita': 'quita', 'Se cambia': 'cambia' };
const sustitutos = sust.map((f, i) => {
  const accion = ACCION[f.si_no_es_protagonista];
  if (!accion) throw new Error(`sustitutos.csv, fila ${i + 2}: acción desconocida «${f.si_no_es_protagonista}»`);
  new RegExp(f.patron); // que sea una expresión válida
  return { patron: f.patron, ingrediente: f.ingrediente, grupo: f.grupo, accion, sustituto: f.sustituto || null, nota: f.nota || null };
});

// ─── protagonistas.js ────────────────────────────────────────────────────────────────────────────
const porPlato = leerCsv('ingredientes-por-plato.csv');
const catalogo = catalogoApp();
const idsCatalogo = new Map(catalogo.map((d) => [d.id, d]));
for (const p of PLATOS_DIETA) idsCatalogo.set(p.identity.id, { id: p.identity.id, nombre: p.identity.title, dieta: p.dieta, reserva: !!p.reserva });
const filaDeTitulo = new Map(HOJA.map((h) => [h.plato, h.fila_hoja]));
const comboDeFila = new Map(RECETARIOS_COMBOS.map((c) => [c.recetarios.fila, c]));

// Platos de la hoja a los que el catálogo añadió una proteína que el CSV no recoge (filas 38, 39, 114 y 115).
// Decisión de Javi (2026-12-16): esa proteína también es protagonista.
const PROTEINA_ANADIDA = Object.freeze({ 38: 'Huevo', 39: 'Huevo', 115: 'Huevo', 114: 'Lacón' });

const protagonistas = {};
const sinCasar = [];
const casadosOtroTitulo = [];
const vistos = new Set();
for (const f of porPlato) {
  if (f.origen === 'Catálogo (plantilla)') { vistos.add(f.id); continue; }
  let id = null;
  let filaHoja = null;
  if (f.origen === 'Catálogo (redactado)') {
    if (idsCatalogo.has(f.id)) id = f.id;
  } else if (f.origen === 'Hoja (libros)') {
    const fila = filaDeTitulo.get(f.id) ?? filaDeTitulo.get(f.plato);
    const combo = fila != null ? comboDeFila.get(fila) : null;
    if (combo) {
      id = combo.identity.id;
      filaHoja = fila;
      if (combo.identity.title !== f.plato) casadosOtroTitulo.push({ fila, csv: f.plato, catalogo: combo.identity.title });
    } else sinCasar.push({ origen: f.origen, id: f.id, plato: f.plato, motivo: fila == null ? 'título sin fila en la hoja' : `fila ${fila} sin combo (no entró al catálogo)` });
  } else throw new Error(`origen desconocido «${f.origen}»`);
  if (!id) {
    if (f.origen === 'Catálogo (redactado)') sinCasar.push({ origen: f.origen, id: f.id, plato: f.plato, motivo: 'id que no está en el catálogo' });
    continue;
  }
  if (protagonistas[id]) throw new Error(`plato repetido en el CSV: ${id}`);
  vistos.add(id);
  const anadida = PROTEINA_ANADIDA[filaHoja];
  protagonistas[id] = { protagonistas: [...lista(f.protagonista), ...(anadida ? [anadida] : [])], seQuita: lista(f.se_quita), seCambia: cambios(f.se_cambia) };
}
const sinFila = [...idsCatalogo.values()].filter((d) => !vistos.has(d.id)).map((d) => ({ id: d.id, nombre: d.nombre, reserva: !!d.reserva, dieta: d.dieta || null }));

// ─── Escritura ───────────────────────────────────────────────────────────────────────────────────
const cabecera = (que, csv) => `/* ────────────────────────────────────────────────────────────────
 * ${que}
 * ────────────────────────────────────────────────────────────────
 * GENERADO por scripts/quitar-ingredientes/generar.mjs a partir de
 * scripts/quitar-ingredientes/${csv}. No editar a mano: se cambia el CSV
 * y se vuelve a generar.
 * Encargo «quitar ingredientes en vez de quitar platos» (2026-12-16).
 * ──────────────────────────────────────────────────────────────── */
`;
fs.writeFileSync(path.join(RAIZ, 'src/data/sustitutos.js'), `${cabecera('sustitutos.js — qué hacer con cada ingrediente que la persona no come', 'sustitutos.csv')}
// En orden: el primer patrón que casa con el ingrediente (sin acentos, en minúsculas) decide.
// accion: «quita» (sin sustituto) o «cambia» (por «sustituto», texto de la hoja).
export const SUSTITUTOS = Object.freeze(${JSON.stringify(sustitutos, null, 2)}.map(Object.freeze));
`);
fs.writeFileSync(path.join(RAIZ, 'src/data/protagonistas.js'), `${cabecera('protagonistas.js — protagonistas de cada plato redactado, de dieta o de los recetarios', 'ingredientes-por-plato.csv')}
// Por id de plato: protagonistas (si la persona no come uno, el plato no sale), lo que se quita sin más y lo que se
// cambia ([ingrediente, sustituto]). Los platos de plantilla no están: su protagonista es la proteína de la tupla.
export const PROTAGONISTAS = Object.freeze(${JSON.stringify(protagonistas, null, 2)});
`);
const md = [
  '# Casado de ingredientes-por-plato.csv con el catálogo',
  '',
  `Generado por \`generar.mjs\`. Filas del CSV: ${porPlato.length}. En \`protagonistas.js\`: ${Object.keys(protagonistas).length} platos (los de plantilla no entran).`,
  '',
  `## Filas del CSV que no casan (${sinCasar.length})`,
  '',
  ...(sinCasar.length ? ['| Origen | Id del CSV | Plato | Motivo |', '|---|---|---|---|', ...sinCasar.map((x) => `| ${x.origen} | ${x.id.length > 60 ? x.id.slice(0, 57) + '…' : x.id} | ${x.plato} | ${x.motivo} |`)] : ['Ninguna.']),
  '',
  `## Platos de los recetarios que casan con otro título (${casadosOtroTitulo.length})`,
  '',
  ...(casadosOtroTitulo.length ? ['| Fila | Título en el CSV | Título en el catálogo |', '|---|---|---|', ...casadosOtroTitulo.map((x) => `| ${x.fila} | ${x.csv} | ${x.catalogo} |`)] : ['Ninguno.']),
  '',
  `## Platos del catálogo sin fila en el CSV (${sinFila.length})`,
  '',
  'Sin datos de protagonistas: se tratan como hoy (el plato se quita entero si lleva el alimento).',
  '',
  ...(sinFila.length ? ['| Id | Plato | Dieta | Reserva |', '|---|---|---|---|', ...sinFila.map((x) => `| ${x.id.length > 60 ? x.id.slice(0, 57) + '…' : x.id} | ${x.nombre} | ${x.dieta || ''} | ${x.reserva ? 'sí' : ''} |`)] : ['Ninguno.']),
  '',
].join('\n');
fs.writeFileSync(path.join(AQUI, 'casado.md'), md);
console.log(`sustitutos: ${sustitutos.length}; protagonistas: ${Object.keys(protagonistas).length}; sin casar: ${sinCasar.length}; otro título: ${casadosOtroTitulo.length}; catálogo sin fila: ${sinFila.length}`);
