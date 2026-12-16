// medir — medición del encargo «platos de los recetarios» (antes y después).
//
// Mide, no decide: nada de src/ importa este archivo. Reutiliza el banco
// (scripts/banco): mismos perfiles sintéticos, mismas semillas y el mismo punto
// de entrada que la app (generarPlan). Cinco perfiles: estándar (omni-2174),
// sin gluten (celiaco-2400), SIBO (sibo-2000), vegetariano (vegetariana-2000)
// y sin pescado (sin-pescado-2000), 8 semanas seguidas cada uno.
//
// Uso (desde la raíz del repo):
//   node --import ./scripts/banco/resolver.mjs scripts/recetarios/medir.mjs --salida <archivo.json>

import fs from 'node:fs';
import { generarPlan, platosRecientesPara } from '../../src/plan/generarPlan.js';
import { catalogoApp } from '../../src/plan/catalogo.js';
import { conPlatosDieta } from '../../src/plan/platosDieta.js';
import { filtrarCatalogo } from '../../src/plan/engine2App.js';
import { leerComida } from '../../src/plan/medidor/leerComida.js';
import { INGREDIENTES } from '../../src/engine2/nutrientes/ingredientes.js';
import { proteinaPrincipal, ESPECIES_PESCADO_MARISCO } from '../../src/engine2/dishes/bases.js';
import { FREEFORM_POOL } from '../../src/data/freeformPool.js';
import { PERFILES, SEMANA_INICIAL, MES, clonar } from '../banco/perfiles.mjs';
import { huecosSemana, familiaDe } from '../banco/metricas.mjs';

const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf(n); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const SALIDA = arg('--salida', null);
const SEMANAS = Number(arg('--semanas', 8));
const IDS = ['omni-2174', 'celiaco-2400', 'sibo-2000', 'vegetariana-2000', 'sin-pescado-2000'];

// Ficha de cada plato redactado (para saber cuántos huevos pide la ficha).
let RECETARIOS = [];
try { ({ RECETARIOS_COMBOS: RECETARIOS } = await import('../../src/data/RECETARIOS_COMBOS.js')); } catch { RECETARIOS = []; }
const { FREEFORM_COMBOS } = await import('../../src/data/FREEFORM_COMBOS.js');
const { PLATOS_DIETA } = await import('../../src/data/PLATOS_DIETA.js');
const fichaPorId = new Map([...FREEFORM_COMBOS, ...PLATOS_DIETA, ...RECETARIOS].map((c) => [c.identity.id, c]));
const idsNuevos = new Set(RECETARIOS.map((c) => c.identity.id));

const huevosDe = (meal) => leerComida(meal).items.filter((it) => it.clave === 'huevo').reduce((a, it) => a + it.gramos / INGREDIENTES.huevo.gUd, 0);
const r1 = (x) => Math.round(x * 10) / 10;
const inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
// Ternera en guiso: platos de ternera cuyo nombre o plateType es de guiso.
const esGuiso = (d) => /guis|estof|rag[uú]|en su salsa|en leche|caldeirada/i.test(d.nombre || '') || d.plateType === 'guiso';
// Causas del decision log que dicen que un filtro no se pudo aplicar o que una red actuó.
const CAUSA_HUECO = /sin_candidato|sin_aplicar|retirad|degradado|repeticion_por_catalogo_corto|reversion|relajad|pool_vacio|ocasional_admitido/;

function silenciar(fn) {
  const { log, error, warn } = console;
  console.log = console.error = console.warn = () => {};
  try { return fn(); } finally { Object.assign(console, { log, error, warn }); }
}

function medirPerfil(p) {
  const base = conPlatosDieta(catalogoApp(), p.perfil, { reserva: true });
  const porId = new Map(base.map((d) => [d.id, d]));
  const { catalogo, quitados } = filtrarCatalogo(catalogoApp(), p.perfil, p.kcal, {});
  const cat = { total: catalogo.length, porFamiliaMomento: {} };
  for (const d of catalogo) {
    const { familia } = familiaDe(d);
    for (const m of d.momento) inc(cat.porFamiliaMomento, `${familia}/${m}`);
  }
  const nuevosQuitados = quitados.filter((q) => idsNuevos.has(q.id)).map((q) => ({ id: q.id, nombre: q.nombre, motivo: q.motivo }));
  const nuevosDisponibles = catalogo.filter((d) => idsNuevos.has(d.id)).length;

  const semanas = [];
  const huevoSecundario = [];
  const huecos = {};
  const servidosNuevos = {};
  const vecesOcasional = {}; // D-126: veces que sale cada ocasional
  let anterior = null;
  let prev = null;
  for (let s = 0; s < SEMANAS; s++) {
    const semana = SEMANA_INICIAL + s;
    const opts = {
      month: MES, pastProteins: {}, freeFormPool: FREEFORM_POOL, weekNumber: semana, userId: `banco-${p.id}`,
      saveMealMemory: () => {}, platosRecientes: platosRecientesPara(anterior, semana - 1, semana),
    };
    const plan = silenciar(() => generarPlan(clonar(p.perfil), p.kcal, opts));
    const servidos = huecosSemana(plan, porId).filter((h) => !h.libre && h.id);
    const ids = servidos.map((h) => h.id);
    const dishes = ids.map((id) => porId.get(id)).filter(Boolean);
    const porIdCuenta = {};
    for (const id of ids) inc(porIdCuenta, id);
    const grupos = {};
    for (const d of dishes) if (d.grupo) (grupos[d.grupo] = grupos[d.grupo] || new Set()).add(d.id);
    const variantesMismaSemana = Object.entries(grupos).filter(([, v]) => v.size > 1).map(([g, v]) => `${g}: ${[...v].map((id) => porId.get(id).nombre).join(' / ')}`);
    const repetidosEnSemana = Object.entries(porIdCuenta).filter(([, n]) => n > 1).map(([id, n]) => `${porId.get(id)?.nombre || id} ×${n}`);
    const nombres = new Set(dishes.map((d) => d.nombre));
    const repetidosDeLaAnterior = prev ? [...nombres].filter((n) => prev.nombres.has(n)) : [];
    const variantesSemanaSeguida = [];
    if (prev) {
      for (const d of dishes) {
        if (!d.grupo) continue;
        for (const o of prev.dishes) if (o.grupo === d.grupo && o.id !== d.id) variantesSemanaSeguida.push(`${d.grupo}: ${o.nombre} → ${d.nombre}`);
      }
    }
    const pescado = dishes.filter((d) => ESPECIES_PESCADO_MARISCO.has(proteinaPrincipal(d))).length;
    const ternera = dishes.filter((d) => proteinaPrincipal(d) === 'ternera');
    for (const e of plan.decisionLog || []) {
      const c = e && (e.causa || e.cause);
      if (typeof c === 'string' && CAUSA_HUECO.test(c)) inc(huecos, c);
    }
    for (const d of dishes) if (idsNuevos.has(d.id)) inc(servidosNuevos, d.nombre);
    const ocasionales = dishes.filter((d) => d.ocasional).map((d) => d.nombre);
    for (const n of ocasionales) inc(vecesOcasional, n);
    // Huevo secundario: platos que no son de la familia huevo cuya ficha pide como mucho 1 huevo y salen con 2 o más.
    plan.days.forEach((day, i) => {
      for (const m of day.meals || []) {
        if (!m || m.sugerencia || !(m.time === 'Comida' || m.time === 'Cena') || !m._dishId) continue;
        const d = porId.get(m._dishId);
        if (!d || familiaDe(d).familia === 'huevo') continue;
        const ficha = fichaPorId.get(m._dishId);
        const enFicha = ficha ? huevosDe({ shopping: ficha.content.shopping, p1: '', p2: '' }) : null;
        if (enFicha == null || enFicha === 0 || enFicha > 1) continue;
        const servidos2 = huevosDe(m);
        if (servidos2 >= 2 - 0.05) huevoSecundario.push({ semana, dia: day.name || i, plato: d.nombre, ficha: r1(enFicha), servidos: r1(servidos2) });
      }
    });
    // Semanas con 4 o más pescados: qué platos y dónde cedió el tope.
    const detallePescado = pescado >= 4 ? {
      pescados: servidos.filter((h) => ESPECIES_PESCADO_MARISCO.has(proteinaPrincipal(porId.get(h.id)))).map((h) => `${h.nombreDia} ${h.momento}: ${porId.get(h.id).nombre}${idsNuevos.has(h.id) ? ' [nuevo]' : ''}`),
      cede: (plan.decisionLog || []).filter((e) => e && e.causa === 'tope_pescado_semana_cede_d099').map((e) => `${e.day}: ${e.evidencia || e.detalle || ''}`),
    } : {};
    semanas.push({
      semana, motor: plan.motor || 'legacy', aviso: plan.motorAviso || null,
      pescado, ...detallePescado, ternera: ternera.length, terneraGuiso: ternera.filter(esGuiso).length,
      repetidosEnSemana, repetidosDeLaAnterior, variantesMismaSemana, variantesSemanaSeguida, ocasionales,
    });
    prev = { nombres, dishes };
    anterior = plan;
  }
  const max = (k) => Math.max(...semanas.map((s) => s[k]));
  return {
    id: p.id, kcal: p.kcal,
    catalogo: cat, nuevosDisponibles, nuevosQuitados, servidosNuevos, vecesOcasional,
    ocasionalesDisponibles: catalogo.filter((d) => d.ocasional).map((d) => d.nombre),
    resumen: {
      pescadoMax: max('pescado'), pescadoMedio: r1(semanas.reduce((a, s) => a + s.pescado, 0) / semanas.length),
      terneraMax: max('ternera'), terneraGuisoMax: max('terneraGuiso'),
      repetidosEnSemana: semanas.reduce((a, s) => a + s.repetidosEnSemana.length, 0),
      repetidosDeLaAnterior: semanas.reduce((a, s) => a + s.repetidosDeLaAnterior.length, 0),
      variantesMismaSemana: semanas.reduce((a, s) => a + s.variantesMismaSemana.length, 0),
      variantesSemanaSeguida: semanas.reduce((a, s) => a + s.variantesSemanaSeguida.length, 0),
      motores: semanas.reduce((o, s) => (inc(o, s.motor), o), {}),
      semanasPorOcasionales: semanas.reduce((o, s) => (inc(o, String(s.ocasionales.length)), o), {}),
    },
    huecos, huevoSecundario, semanas,
  };
}

const salida = { semanas: SEMANAS, perfiles: IDS.map((id) => medirPerfil(PERFILES.find((p) => p.id === id))) };
if (SALIDA) fs.writeFileSync(SALIDA, JSON.stringify(salida, null, 2));
for (const p of salida.perfiles) {
  console.log(`\n${p.id}: catálogo ${p.catalogo.total} (nuevos disponibles ${p.nuevosDisponibles}, nuevos quitados ${p.nuevosQuitados.length})`);
  console.log('  ', JSON.stringify(p.resumen));
  console.log('   huecos:', JSON.stringify(p.huecos));
  console.log('   huevo secundario ≥2:', p.huevoSecundario.length);
}
