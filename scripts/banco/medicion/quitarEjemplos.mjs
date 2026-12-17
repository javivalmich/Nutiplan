// Quitar ingredientes (D-127, propuesta), paso 6: MEDICIÓN, no cambia reglas.
//   1. Platos que pierden 3 o más aromáticos o especias (grupos «Aromático» y «Especia» de sustitutos.csv), con
//      «sin ajo», «sin cebolla» y las dos a la vez (pendiente de Javi: ¿filtro para esos platos?).
//   2. Perfil celíaco: qué platos entran con la adaptación al gluten y cómo quedan.
//   3. Tres menús de ejemplo (semanas 60-62) del perfil estándar sin ajo, con lo que se ha cambiado.
//
// Uso: node --import ./scripts/banco/resolver.mjs scripts/banco/medicion/quitarEjemplos.mjs <salida.md> [antes.json]
//   antes.json: la salida de quitarIngredientes.mjs en main (para la lista de platos del celíaco de antes).
import fs from 'node:fs';

const R = new URL('../../../', import.meta.url).href;
const { catalogoApp } = await import(R + 'src/plan/catalogo.js');
const { filtrarCatalogo } = await import(R + 'src/plan/engine2App.js');
const { generarPlan, platosRecientesPara } = await import(R + 'src/plan/generarPlan.js');
const { SUSTITUTOS } = await import(R + 'src/data/sustitutos.js');
const { FREEFORM_POOL } = await import(R + 'src/data/freeformPool.js');
const { PERFILES, clonar, MES } = await import(R + 'scripts/banco/perfiles.mjs');

const [salida, antesIds] = process.argv.slice(2);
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

// 2. Celíaco
const CEL = PERFILES.find((p) => p.id === 'celiaco-2400');
const rc = callado(() => filtrarCatalogo(base, clonar(CEL.perfil), CEL.kcal));
const glutenAdaptados = rc.adaptados.filter((a) => a.cambios.some((c) => c.alimento === 'gluten'));
md.push('## 2. Perfil celíaco (celiaco-2400)', '');
let antes = null;
if (antesIds && fs.existsSync(antesIds)) antes = new Set(JSON.parse(fs.readFileSync(antesIds, 'utf8')));
md.push(`Platos de comida o cena: ${antes ? `${antes.size} → ` : ''}${rc.catalogo.length}. Adaptados al gluten: ${glutenAdaptados.length}.`, '');
if (antes) {
  const entran = rc.catalogo.filter((d) => !antes.has(d.id));
  const salen = [...antes].filter((id) => !rc.catalogo.some((d) => d.id === id));
  md.push(`Entran ${entran.length}; salen ${salen.length}${salen.length ? `: ${salen.join(', ')}` : ''}.`, '');
}
md.push('| Plato | Cambios |', '|---|---|');
for (const a of glutenAdaptados) md.push(`| ${a.nombre} | ${a.cambios.map((c) => (c.accion === 'quita' ? `sin ${c.de.toLowerCase()}` : `${c.de} → ${c.a}`)).join('; ')} |`);
md.push('');
const motivos = {};
for (const q of rc.quitados) { const k = String(q.motivo).replace(/\(.*$/, '').trim(); motivos[k] = (motivos[k] || 0) + 1; }
md.push('Siguen fuera, por motivo:', '', ...Object.entries(motivos).sort((a, b) => b[1] - a[1]).map(([k, n]) => `- ${k}: ${n}`), '');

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
