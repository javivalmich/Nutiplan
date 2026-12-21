// Platos que se ofrecen con SIBO y su texto adaptado (D-128): MEDICIÓN, no cambia reglas.
// Para el perfil sibo-2000 del banco: comidas y cenas que quedan y las quitadas con su motivo, el texto adaptado de
// cada una, y 3 semanas de menú. Se ejecuta con el código de antes y el de después y se comparan las dos salidas.
//
// Uso: node --import ./scripts/banco/resolver.mjs scripts/banco/medicion/siboGuia.mjs <salida.json>
import fs from 'node:fs';

const R = new URL('../../../', import.meta.url).href;
const { catalogoApp } = await import(R + 'src/plan/catalogo.js');
const { filtrarCatalogo, componerPlatos } = await import(R + 'src/plan/engine2App.js');
const { generarPlan, platosRecientesPara } = await import(R + 'src/plan/generarPlan.js');
const { FREEFORM_POOL } = await import(R + 'src/data/freeformPool.js');
const { catalogoDesayunos } = await import(R + 'src/plan/desayunosApp.js');
const { adaptarSiProcede } = await import(R + 'src/plan/adaptar.js');
const { PERFILES, clonar } = await import(R + 'scripts/banco/perfiles.mjs');

const l = console.log; const callado = (f) => { const o = [console.log, console.error, console.warn]; console.log = console.error = console.warn = () => {}; try { return f(); } finally { [console.log, console.error, console.warn] = o; } };
const texto = (m) => m && ({ titulo: m.title, p1: m.p1, p2: m.p2, compra: m.shopping, pasos: (m.recipe || []).filter((x) => typeof x === 'string') });
const BASE = PERFILES.find((p) => p.id === 'sibo-2000');
const VARIANTES = { sibo: {}, 'sibo + vegetariana': { dieta: 'vegetariana' }, 'sibo + vegana': { dieta: 'vegana' }, 'sibo + sin lactosa': { intolerances: ['sibo', 'lactosa'] }, 'sibo + celíaco': { intolerances: ['sibo', 'gluten'] }, 'sibo + sin ajo': { eliminatedFoods: ['ajo'] }, 'sibo + sin cebolla': { eliminatedFoods: ['cebolla'] } };
const opciones = (weekNumber, platosRecientes) => ({ month: 9, pastProteins: {}, freeFormPool: FREEFORM_POOL, weekNumber, userId: 'banco-sibo-2000', saveMealMemory: () => {}, platosRecientes });
const salida = { variantes: {}, semanas: [] };
for (const [nombre, extra] of Object.entries(VARIANTES)) {
  const perfil = { ...clonar(BASE.perfil), ...extra };
  const r = callado(() => filtrarCatalogo(catalogoApp(), perfil, BASE.kcal, {}));
  const comp = callado(() => componerPlatos(r.catalogo, perfil, BASE.kcal, {}));
  const quedan = {};
  for (const d of r.catalogo) quedan[d.id] = texto(callado(() => adaptarSiProcede(comp.get(d.id), perfil)));
  const des = callado(() => catalogoDesayunos(perfil));
  const semana = callado(() => generarPlan(clonar(perfil), BASE.kcal, opciones(60, [])));
  salida.variantes[nombre] = {
    quedan, quitados: r.quitados,
    desayunos: des.filter((d) => d.tipo === 'desayuno').map((d) => d.meal.title), tentempies: des.filter((d) => d.tipo !== 'desayuno').map((d) => d.meal.title),
    motor: semana.motor, comidasSemana: semana.days.reduce((n, d) => n + d.meals.filter(Boolean).length, 0),
  };
}
let recientes = [];
for (const w of [60, 61, 62]) {
  const plan = callado(() => generarPlan(clonar(BASE.perfil), BASE.kcal, opciones(w, recientes)));
  recientes = platosRecientesPara(plan, w, w + 1);
  salida.semanas.push({ semana: w, motor: plan.motor, dias: plan.days.map((d) => ({ dia: d.name, comidas: d.meals.filter(Boolean).map((m) => ({ hora: m.time, ...texto(m) })) })) });
}
for (const [n, v] of Object.entries(salida.variantes)) l(`${n}: ${Object.keys(v.quedan).length} platos, ${v.quitados.length} fuera · desayunos ${v.desayunos.length} · tentempiés ${v.tentempies.length} · semana ${v.motor}, ${v.comidasSemana} comidas`);
if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(salida, null, 1) + '\n');
