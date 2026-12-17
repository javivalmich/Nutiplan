// Platos que quedan por perfil del banco al quitar un alimento («alimentos eliminados»): MEDICIÓN, no cambia
// reglas. Encargo «quitar ingredientes en vez de quitar platos» (paso 0 = antes, paso 6 = después).
//
// Para cada perfil del banco y cada alimento, filtrarCatalogo con el perfil + ese alimento en eliminatedFoods.
// Cuenta los platos de comida o cena que quedan (con los platos de dieta, como el walk) y, de los quitados, cuántos
// por el alimento (no por el perfil). Además, cuántos de los que quedan llevan el alimento adaptado (si el motor
// devuelve la marca `adaptado`; antes del cambio, ninguno).
//
// Uso: node --import ./scripts/banco/resolver.mjs scripts/banco/medicion/quitarIngredientes.mjs <salida.json>
import fs from 'node:fs';

const R = new URL('../../../', import.meta.url).href;
const { catalogoApp } = await import(R + 'src/plan/catalogo.js');
const { filtrarCatalogo } = await import(R + 'src/plan/engine2App.js');
const { PERFILES, clonar } = await import(R + 'scripts/banco/perfiles.mjs');

export const ALIMENTOS = ['ajo', 'cebolla', 'tomate', 'huevo', 'guisantes', 'queso'];

const salida = process.argv[2];
const callado = (f) => { const l = console.log, e = console.error, w = console.warn; console.log = console.error = console.warn = () => {}; try { return f(); } finally { console.log = l; console.error = e; console.warn = w; } };

const base = catalogoApp();
const filas = [];
for (const p of PERFILES) {
  const perfil0 = clonar(p.perfil);
  const sin = callado(() => filtrarCatalogo(base, perfil0, p.kcal));
  const fila = { perfil: p.id, sinQuitar: sin.catalogo.length, alimentos: {} };
  for (const a of ALIMENTOS) {
    const perfil = clonar(p.perfil);
    perfil.eliminatedFoods = [...(perfil.eliminatedFoods || []), a];
    const r = callado(() => filtrarCatalogo(base, perfil, p.kcal));
    const porAlimento = r.quitados.filter((q) => String(q.motivo).includes(a)).length;
    const adaptados = (r.adaptados || []).length;
    fila.alimentos[a] = { quedan: r.catalogo.length, quitadosPorAlimento: porAlimento, adaptados };
  }
  filas.push(fila);
}

const cab = ['Perfil', 'Sin quitar', ...ALIMENTOS];
const md = [`| ${cab.join(' | ')} |`, `|${cab.map(() => '---').join('|')}|`,
  ...filas.map((f) => `| ${f.perfil} | ${f.sinQuitar} | ${ALIMENTOS.map((a) => `${f.alimentos[a].quedan}${f.alimentos[a].adaptados ? ` (${f.alimentos[a].adaptados} adaptados)` : ''}`).join(' | ')} |`)].join('\n');
console.log(md);
if (salida) fs.writeFileSync(salida, JSON.stringify({ alimentos: ALIMENTOS, filas }, null, 2) + '\n');
