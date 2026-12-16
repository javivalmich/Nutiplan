// grupos — calcula los grupos de variantes de los platos de los recetarios y
// escribe src/data/GRUPOS_VARIANTES.js (decisión de Javi, 2026-12-16).
//
// Una variante es el mismo plato hecho de otra forma: el motor no pone dos del
// mismo grupo en la misma semana. El grupo se calcula sobre los 136 platos de
// platos-nuevos.json, siguiendo «Variante de «X»» hasta la raíz (X puede estar
// en el catálogo o en la misma hoja, y una variante puede serlo de otra). El id
// del grupo sale del nombre de la raíz: no depende de que la raíz ni ningún
// eslabón entren en el catálogo. Los platos del catálogo que son raíz reciben
// el mismo grupo sin tocar dishes.json.
//
// Uso: node --import ./scripts/banco/resolver.mjs scripts/recetarios/grupos.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PLATOS_DIETA } from '../../src/data/PLATOS_DIETA.js';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '../..');
const items = JSON.parse(fs.readFileSync(path.join(AQUI, 'platos-nuevos.json'), 'utf8'));
const dishes = JSON.parse(fs.readFileSync(path.join(RAIZ, 'scripts/phaseB2/output/dishes.json'), 'utf8'));

const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

// Catálogo actual por nombre: varios ids pueden compartir nombre (dos fichas de la misma receta).
const catalogo = new Map();
for (const d of dishes) (catalogo.get(norm(d.nombre)) || catalogo.set(norm(d.nombre), []).get(norm(d.nombre))).push(d.id);
for (const p of PLATOS_DIETA) (catalogo.get(norm(p.identity.title)) || catalogo.set(norm(p.identity.title), []).get(norm(p.identity.title))).push(p.identity.id);
const hoja = new Map(items.map((i) => [norm(i.plato), i]));

function raiz(item, vistos = []) {
  const m = item.relacion.match(/Variante de «(.+?)»/);
  if (!m) return { nombre: item.plato, catalogo: null };
  const x = norm(m[1]);
  if (catalogo.has(x)) return { nombre: m[1], catalogo: catalogo.get(x) };
  if (!hoja.has(x)) throw new Error(`fila ${item.fila_hoja}: «${m[1]}» no está ni en el catálogo ni en la hoja`);
  if (vistos.includes(x)) throw new Error(`fila ${item.fila_hoja}: cadena de variantes circular`);
  return raiz(hoja.get(x), [...vistos, x]);
}

const porGrupo = new Map();
for (const i of items) {
  const r = raiz(i);
  const g = `grupo_${slug(r.nombre)}`;
  if (!porGrupo.has(g)) porGrupo.set(g, { raiz: r, filas: [] });
  porGrupo.get(g).filas.push(i.fila_hoja);
}
// Solo hay grupo si hay variantes: más de un plato de la hoja, o una raíz del catálogo.
const conVariantes = [...porGrupo].filter(([, v]) => v.filas.length > 1 || v.raiz.catalogo);
const grupoDeFila = {};
const grupoDePlatoExistente = {};
for (const [g, v] of conVariantes) {
  for (const f of v.filas) grupoDeFila[f] = g;
  for (const id of v.raiz.catalogo || []) grupoDePlatoExistente[id] = g;
}

const lineas = [
  '/* ────────────────────────────────────────────────────────────────',
  ' * GRUPOS_VARIANTES.js — grupos de variantes (encargo de los recetarios, 2026-12-16)',
  ' * ────────────────────────────────────────────────────────────────',
  ' * GENERADO por scripts/recetarios/grupos.mjs a partir de',
  ' * scripts/recetarios/platos-nuevos.json. No editar a mano.',
  ' *',
  ' * Una variante es el mismo plato hecho de otra forma (ternera estofada con y',
  ' * sin vino). Decisión de Javi: las variantes rotan entre semanas y nunca salen',
  ' * dos del mismo grupo en la misma semana; si el filtro deja un hueco sin',
  ' * candidatos, se admite una variante antes que repetir el plato exacto.',
  ' *',
  ' * El id de grupo sale del nombre de la raíz y es estable: no depende de que la',
  ' * raíz o algún eslabón entren en el catálogo.',
  ' * ──────────────────────────────────────────────────────────────── */',
  '',
  '/** Fila de la hoja «Platos» → grupo. Solo las filas que tienen variantes. */',
  `export const GRUPO_DE_FILA = Object.freeze(${JSON.stringify(grupoDeFila, null, 2)});`,
  '',
  '/** Platos que ya estaban en el catálogo (dishes.json o PLATOS_DIETA) y son raíz de un grupo. */',
  `export const GRUPO_DE_PLATO_EXISTENTE = Object.freeze(${JSON.stringify(grupoDePlatoExistente, null, 2)});`,
  '',
];
fs.writeFileSync(path.join(RAIZ, 'src/data/GRUPOS_VARIANTES.js'), lineas.join('\n'));
console.log(`${conVariantes.length} grupos; ${Object.keys(grupoDeFila).length} filas de la hoja; ${Object.keys(grupoDePlatoExistente).length} platos existentes.`);
