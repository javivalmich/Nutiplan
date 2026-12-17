// Quitar ingredientes (D-127), paso 6: MEDICIÓN, no cambia reglas.
//   1. Platos que pierden 3 o más aromáticos o especias (grupos «Aromático» y «Especia» de sustitutos.csv), con
//      «sin ajo», «sin cebolla» y las dos a la vez (pendiente de Javi: ¿filtro para esos platos?).
//   2. Celíaco y sin lactosa: qué platos entran con la versión «sin», cuáles siguen fuera y por qué.
//   3. Tres menús de ejemplo (semanas 60-62) del perfil estándar sin ajo, con lo que se ha cambiado.
//
// Uso: node --import ./scripts/banco/resolver.mjs scripts/banco/medicion/quitarEjemplos.mjs <salida.md>
//   Los platos de antes (main 6b0e967) de celíaco y sin lactosa: quitar-ingredientes/*-antes-ids.json.
import fs from 'node:fs';

const R = new URL('../../../', import.meta.url).href;
const { catalogoApp } = await import(R + 'src/plan/catalogo.js');
const { filtrarCatalogo } = await import(R + 'src/plan/engine2App.js');
const { generarPlan, platosRecientesPara } = await import(R + 'src/plan/generarPlan.js');
const { SUSTITUTOS } = await import(R + 'src/data/sustitutos.js');
const { FREEFORM_POOL } = await import(R + 'src/data/freeformPool.js');
const { PERFILES, clonar, MES } = await import(R + 'scripts/banco/perfiles.mjs');

const [salida] = process.argv.slice(2);
const callado = (f) => { const l = console.log, e = console.error, w = console.warn; console.log = console.error = console.warn = () => {}; try { return f(); } finally { console.log = l; console.error = e; console.warn = w; } };
const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const grupoDe = (nombre) => { const f = SUSTITUTOS.find((s) => new RegExp(s.patron).test(norm(nombre))); return f ? f.grupo : null; };
const base = catalogoApp();
const OMNI = PERFILES.find((p) => p.id === 'omni-2174');
const md = [];

// 1. Aromáticos y especias
md.push('## 1. Platos que pierden 3 o más aromáticos o especias', '');
md.push('Cuenta, en los platos adaptados del perfil estándar, las líneas de la compra quitadas o cambiadas cuyo ingrediente es de los grupos «Aromático» o «Especia» de `sustitutos.csv`. La cebolla es del grupo «Verdura de sofrito», así que se cuenta aparte.', '');
md.push('| Alimentos quitados | Platos adaptados | Con 3 o más aromáticos o especias | Con 3 o más contando la verdura de sofrito |', '|---|---|---|---|');
for (const quitados of [['ajo'], ['cebolla'], ['ajo', 'cebolla']]) {
  const r = callado(() => filtrarCatalogo(base, { ...clonar(OMNI.perfil), eliminatedFoods: quitados }, OMNI.kcal));
  const cuenta = (grupos) => r.adaptados.filter((a) => a.cambios.filter((c) => grupos.includes(grupoDe(c.de))).length >= 3);
  const a3 = cuenta(['Aromático', 'Especia']);
  const s3 = cuenta(['Aromático', 'Especia', 'Verdura de sofrito']);
  md.push(`| ${quitados.join(' + ')} | ${r.adaptados.length} | ${a3.length}${a3.length ? ` (${a3.slice(0, 5).map((x) => x.nombre).join('; ')})` : ''} | ${s3.length}${s3.length ? ` (${s3.slice(0, 5).map((x) => x.nombre).join('; ')}${s3.length > 5 ? '…' : ''})` : ''} |`);
}
md.push('');

// 2. Celíaco y sin lactosa: versión «sin» de cada ingrediente (D-127)
const { adaptarSiProcede } = await import(R + 'src/plan/adaptar.js');
const { componerPlato } = await import(R + 'src/plan/textos/componer.js');
const { quitadosDe } = await import(R + 'src/plan/quitar.js');
const DIR = new URL('quitar-ingredientes/', import.meta.url);
for (const [pid, intol, antesArchivo] of [['celiaco-2400', 'gluten', 'celiaco-antes-ids.json'], ['sin-lactosa-2000', 'lactosa', 'sin-lactosa-antes-ids.json']]) {
  const P = PERFILES.find((p) => p.id === pid);
  const r = callado(() => filtrarCatalogo(base, clonar(P.perfil), P.kcal));
  const adaptadosI = r.adaptados.filter((a) => a.cambios.some((c) => c.alimento === intol));
  const antes = new Set(JSON.parse(fs.readFileSync(new URL(antesArchivo, DIR), 'utf8')));
  const entran = r.catalogo.filter((d) => !antes.has(d.id));
  const salen = [...antes].filter((id) => !r.catalogo.some((d) => d.id === id));
  md.push(`## 2. ${pid}: versión sin ${intol}`, '');
  md.push(`Platos de comida o cena: ${antes.size} → ${r.catalogo.length}. Adaptados: ${adaptadosI.length}. Entran ${entran.length}; salen ${salen.length}${salen.length ? `: ${salen.join(', ')}` : ''}.`, '');
  const q = quitadosDe(clonar(P.perfil)).find((x) => x.intolerancia === intol);
  md.push('Siguen fuera:', '');
  for (const x of r.quitados) {
    const d = base.find((y) => y.id === x.id);
    const m = callado(() => adaptarSiProcede({ ...componerPlato(d, 'comida', P.kcal), title: d.nombre, _dishId: d.id }, clonar(P.perfil)));
    const textos = [m.title, m.p1, m.p2, ...(m.shopping || []), ...(m.recipe || []).filter((z) => typeof z === 'string')];
    const culpa = q ? textos.filter((z) => q.afecta(z)).slice(0, 1) : [];
    md.push(`- ${x.nombre}: ${x.motivo}${culpa.length ? ` («${culpa[0].slice(0, 100)}»)` : ' (lo dice la ficha del plato; el texto no nombra ningún ingrediente que adaptar)'}`);
  }
  md.push('', '| Plato | Cambios |', '|---|---|');
  for (const a of adaptadosI) md.push(`| ${a.nombre} | ${a.cambios.filter((c) => c.alimento === intol).map((c) => `${c.de} → ${c.a}`).join('; ')} |`);
  md.push('');
}

// 3. Menús sin ajo
md.push('## 3. Tres menús de ejemplo: perfil estándar sin ajo (semanas 60-62)', '');
let ant = null;
for (let w = 60; w <= 62; w++) {
  const perfil = { ...clonar(OMNI.perfil), eliminatedFoods: ['ajo'] };
  const plan = callado(() => generarPlan(perfil, OMNI.kcal, { month: MES, pastProteins: {}, freeFormPool: FREEFORM_POOL, weekNumber: w, userId: 'marta-sin-ajo', saveMealMemory: () => {}, platosRecientes: platosRecientesPara(ant, w - 1, w) }));
  ant = plan;
  md.push(`### Semana ${w}`, '', '| Día | Comida | Cena |', '|---|---|---|');
  const celda = (m) => {
    if (!m) return '—';
    const c = (m._quitado || []).map((x) => (x.accion === 'quita' ? `sin ${x.de.toLowerCase()}` : `${x.de.toLowerCase()} → ${x.a.toLowerCase()}`));
    return `${m.title}${c.length ? ` *(${c.join('; ')})*` : ''}`;
  };
  for (const d of plan.days) {
    const comida = d.meals.find((m) => m && m.time === 'Comida');
    const cena = d.meals.find((m) => m && m.time === 'Cena');
    md.push(`| ${d.name} | ${celda(comida)} | ${celda(cena)} |`);
  }
  const conAjo = plan.days.flatMap((d) => d.meals.filter((m) => m && m._motor === 'engine2' && /\bajos?\b|ajillo/i.test([m.title, m.p1, m.p2, ...(m.shopping || []), ...(m.recipe || []).filter((x) => typeof x === 'string')].join(' '))));
  md.push('', `Comidas de engine2 con ajo en algún texto: ${conAjo.length}.`, '');
}

fs.writeFileSync(salida, md.join('\n') + '\n');
console.log(`escrito ${salida}`);
