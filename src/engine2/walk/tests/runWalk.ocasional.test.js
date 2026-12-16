// Platos ocasionales (D-126, decisión de Javi del 2026-12-17): como mucho 1
// ocasional por semana entre comidas y cenas, y cada ocasional solo en 1 de
// cada 4 semanas, por semilla (hash(usuario + semana + id) % 4 === 0). Es un
// filtro con vuelta atrás: si deja un hueco sin candidatos, se admite un
// ocasional antes que repetir un plato, y el log lo dice (ocasional_admitido).
import { describe, it, expect } from 'vitest';
import { materializePlan } from '../../materializePlan.js';
import { loadCatalog } from '../../dishes/loadCatalog.js';
import { elegirAlternativa } from '../alternativa.js';
import { ocasionalElegible, filtrarOcasional, OCASIONAL_CADA_SEMANAS } from '../ocasional.js';
import { catalogoApp } from '../../../plan/catalogo.js';

const base = loadCatalog();
const plan = (seed, catalog) => materializePlan({ profile: { trainingDays: [] }, seed, strategy: 'mantenimiento_equilibrado', catalog });
const servidos = (p) => p.days.flatMap((d) => d.meals.filter((m) => !m.libre).flatMap((m) => [m.dish, m.segundo].filter(Boolean)));
const SEEDS = Array.from({ length: 16 }, (_, k) => `ocasional-${k}`);

// Ocasionales sintéticos sobre el catálogo real: uno de cada tres platos rotativos.
const rotativos = base.filter((d) => d.rol === 'rotativo').map((d) => d.id);
const marcados = new Set(rotativos.filter((_, k) => k % 3 === 0));
const conOcasionales = base.map((d) => (marcados.has(d.id) ? { ...d, ocasional: true } : d));
const porId = new Map(conOcasionales.map((d) => [d.id, d]));

describe('ocasionalElegible', () => {
  it('un plato que no es ocasional siempre puede salir', () => {
    expect(ocasionalElegible({ id: 'x' }, 'u:1')).toBe(true);
  });

  it('cada ocasional sale en una de cada cuatro semanas, más o menos, y por semilla', () => {
    const d = { id: 'rec_prueba', ocasional: true };
    const semanas = Array.from({ length: 400 }, (_, w) => ocasionalElegible(d, `usuario:${w}`));
    const n = semanas.filter(Boolean).length;
    expect(n / 400).toBeGreaterThan(1 / OCASIONAL_CADA_SEMANAS - 0.07);
    expect(n / 400).toBeLessThan(1 / OCASIONAL_CADA_SEMANAS + 0.07);
    expect(Array.from({ length: 400 }, (_, w) => ocasionalElegible(d, `usuario:${w}`))).toEqual(semanas);
  });

  it('regenerar la semana no cambia qué ocasionales son de esa semana', () => {
    for (let w = 0; w < 40; w++) {
      const d = { id: `rec_${w}`, ocasional: true };
      expect(ocasionalElegible(d, `u:${w}:regen2`)).toBe(ocasionalElegible(d, `u:${w}`));
    }
  });

  it('filtrarOcasional: con uno ya servido quita todos; sin candidatos, cede', () => {
    const pool = [{ id: 'a', ocasional: true }, { id: 'b' }];
    expect(filtrarOcasional(pool, { seed: 's', servidos: 1 }).pool.map((d) => d.id)).toEqual(['b']);
    const solo = filtrarOcasional([{ id: 'a', ocasional: true }], { seed: 's', servidos: 1 });
    expect(solo.admitido).toBe(true);
    expect(solo.pool.map((d) => d.id)).toEqual(['a']);
  });
});

describe('ocasionales en el walk', { timeout: 60000 }, () => {
  it('ninguna semana lleva más de un ocasional ni uno que no sea de su semana, salvo con la causa de vuelta atrás', () => {
    let descartes = 0;
    let conUno = 0;
    for (const s of SEEDS) {
      const p = plan(s, conOcasionales);
      const admitido = p.decisionLog.some((e) => e.causa === 'ocasional_admitido' || e.cause === 'ocasional_admitido');
      const oc = servidos(p).filter((d) => porId.get(d.id) && porId.get(d.id).ocasional);
      if (!admitido) {
        expect([s, oc.length <= 1]).toEqual([s, true]);
        for (const d of oc) expect([s, d.id, ocasionalElegible(porId.get(d.id), s)]).toEqual([s, d.id, true]);
      }
      if (oc.length) conUno += 1;
      descartes += p.decisionLog.filter((e) => /ocasionales: descarta/.test(e.evidencia || e.evidence || '')).length;
    }
    expect(descartes).toBeGreaterThan(0); // el filtro actúa y deja su causa
    expect(conUno).toBeGreaterThan(0); // y los ocasionales salen, no nunca
  });

  it('sin ocasionales en el catálogo, el plan no cambia', () => {
    for (const s of SEEDS.slice(0, 4)) expect(JSON.stringify(plan(s, base).days)).toBe(JSON.stringify(plan(s, base.map((d) => ({ ...d }))).days));
  });

  it('si todas las cenas son ocasionales, se admiten antes que repetir un plato', () => {
    const todasCena = base.map((d) => (d.rol === 'rotativo' && d.momento.includes('cena') ? { ...d, ocasional: true } : d));
    const p = plan(SEEDS[0], todasCena);
    expect(p.decisionLog.some((e) => e.causa === 'ocasional_admitido')).toBe(true);
    const ids = servidos(p).map((d) => d.id);
    expect(ids.length).toBe(new Set(ids).size); // ningún plato repetido
  });

  it('misma semilla, mismo plan', () => {
    expect(JSON.stringify(plan(SEEDS[1], conOcasionales))).toBe(JSON.stringify(plan(SEEDS[1], conOcasionales)));
  });

  it('con el catálogo de la app (recetarios con la marca), como mucho un ocasional por semana', () => {
    const cat = catalogoApp();
    const marcadosApp = new Set(cat.filter((d) => d.ocasional).map((d) => d.id));
    expect(marcadosApp.size).toBe(29); // 15 del lote 1, 13 del lote 2 y las chuletillas
    for (let w = 0; w < 12; w++) {
      const s = `usuario-app:${w}`;
      const p = plan(s, cat);
      if (p.decisionLog.some((e) => e.causa === 'ocasional_admitido' || e.cause === 'ocasional_admitido')) continue;
      const oc = servidos(p).filter((d) => marcadosApp.has(d.id));
      expect([s, oc.length <= 1]).toEqual([s, true]);
    }
  });

  it('la alternativa no propone un ocasional si ya sale otro en la semana', () => {
    const cenas = conOcasionales.filter((d) => d.rol === 'rotativo' && d.momento.includes('cena'));
    const oc = cenas.find((d) => d.ocasional);
    const otra = cenas.find((d) => !d.ocasional && d.id !== oc.id);
    const semana = [{ day: 'Lunes', momento: 'cena', dishId: oc.id }, { day: 'Martes', momento: 'cena', dishId: otra.id }];
    for (let k = 0; k < 12; k++) {
      const { dish, decisionLog } = elegirAlternativa({ catalog: conOcasionales, semana, day: 'Martes', momento: 'cena', actualId: otra.id, seed: `alt-${k}` });
      expect(!!dish.ocasional).toBe(false);
      expect(decisionLog.some((e) => e.causa === 'alternativa_ocasional')).toBe(true);
    }
  });
});
