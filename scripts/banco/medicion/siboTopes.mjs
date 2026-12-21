// Gramos de verdura, fruta y frutos secos por plato con SIBO: MEDICIÓN para los topes por ración (propuesta de D-128),
// no cambia reglas. Dos vistas: el catálogo que se ofrece (la cantidad base de cada plato) y los menús de 8 semanas
// del perfil sibo-2000 (lo que se sirve, con sus raciones). Si se da un archivo de límites
// ({ "calabacin": 65, … }, en gramos por comida), dice qué platos los superan y por cuánto.
//
// Uso: node --import ./scripts/banco/resolver.mjs scripts/banco/medicion/siboTopes.mjs <salida.md> [limites.json]
import fs from 'node:fs';

const R = new URL('../../../', import.meta.url).href;
const { catalogoApp } = await import(R + 'src/plan/catalogo.js');
const { filtrarCatalogo, componerPlatos } = await import(R + 'src/plan/engine2App.js');
const { generarPlan, platosRecientesPara } = await import(R + 'src/plan/generarPlan.js');
const { FREEFORM_POOL } = await import(R + 'src/data/freeformPool.js');
const { adaptarSiProcede } = await import(R + 'src/plan/adaptar.js');
const { leerComida } = await import(R + 'src/plan/medidor/leerComida.js');
const { INGREDIENTES } = await import(R + 'src/engine2/nutrientes/ingredientes.js');
const { PERFILES, clonar } = await import(R + 'scripts/banco/perfiles.mjs');

const callado = (f) => { const o = [console.log, console.error, console.warn]; console.log = console.error = console.warn = () => {}; try { return f(); } finally { [console.log, console.error, console.warn] = o; } };
const LIMITES = process.argv[3] ? JSON.parse(fs.readFileSync(process.argv[3], 'utf8')) : null;
const OTROS = new Set(['boniato', 'maiz']);
const cuenta = (clave) => ['verdura', 'fruta', 'frutos_secos', 'fruto_seco'].includes((INGREDIENTES[clave] || {}).grupo) || OTROS.has(clave);
const gramosPorClave = (m) => {
  const g = {};
  for (const i of leerComida(m).items) if (cuenta(i.clave)) g[i.clave] = (g[i.clave] || 0) + i.gramos;
  return g;
};
const P = PERFILES.find((p) => p.id === 'sibo-2000');
const filas = []; // { vista, titulo, clave, gramos }
callado(() => {
  const { catalogo } = filtrarCatalogo(catalogoApp(), P.perfil, P.kcal, {});
  for (const m of componerPlatos(catalogo, P.perfil, P.kcal).values()) {
    const a = adaptarSiProcede(m, P.perfil);
    for (const [clave, gramos] of Object.entries(gramosPorClave(a))) filas.push({ vista: 'catalogo', titulo: a.title, clave, gramos });
  }
  let plan = null;
  for (let w = 60; w < 68; w++) {
    plan = generarPlan(clonar(P.perfil), P.kcal, { month: 9, pastProteins: {}, freeFormPool: FREEFORM_POOL, weekNumber: w, userId: 'banco-sibo-2000', saveMealMemory: () => {}, platosRecientes: platosRecientesPara(plan, w - 1, w) });
    for (const d of plan.days) for (const m of d.meals) if (m) for (const [clave, gramos] of Object.entries(gramosPorClave(m))) filas.push({ vista: 'menus', titulo: m.title, clave, gramos, donde: `${w} ${d.name} ${m.time}` });
  }
});

const mediana = (a) => a.slice().sort((x, y) => x - y)[Math.floor((a.length - 1) / 2)];
const claves = [...new Set(filas.map((f) => f.clave))];
const de = (vista, clave) => filas.filter((f) => f.vista === vista && f.clave === clave);
const n = (x) => String(Math.round(x));
const rango = (fs_) => (fs_.length ? `${fs_.length} | ${n(Math.min(...fs_.map((f) => f.gramos)))} | ${n(mediana(fs_.map((f) => f.gramos)))} | ${n(Math.max(...fs_.map((f) => f.gramos)))}` : '0 | – | – | –');
const orden = claves.sort((a, b) => de('catalogo', b).length - de('catalogo', a).length || a.localeCompare(b));
const lineas = [
  '| Alimento | Platos | Mín. (g) | Mediana (g) | Máx. (g) | Comidas en 8 semanas | Mín. (g) | Mediana (g) | Máx. (g) |',
  '|---|---|---|---|---|---|---|---|---|',
  ...orden.map((c) => `| ${INGREDIENTES[c].nombre || c} (\`${c}\`) | ${rango(de('catalogo', c))} | ${rango(de('menus', c))} |`),
];
if (LIMITES) {
  lineas.push('', '| Alimento | Límite (g) | Platos que lo superan | Exceso mediano (g) | Comidas en 8 semanas que lo superan | Exceso mediano (g) |', '|---|---|---|---|---|---|');
  for (const [c, lim] of Object.entries(LIMITES)) {
    const [a, b] = ['catalogo', 'menus'].map((v) => de(v, c).filter((f) => f.gramos > lim));
    const ex = (x) => (x.length ? n(mediana(x.map((f) => f.gramos - lim))) : '–');
    lineas.push(`| ${c} | ${lim} | ${a.length} de ${de('catalogo', c).length} | ${ex(a)} | ${b.length} de ${de('menus', c).length} | ${ex(b)} |`);
  }
}
console.log(lineas.join('\n'));
if (process.argv[2]) fs.writeFileSync(process.argv[2], lineas.join('\n') + '\n');
