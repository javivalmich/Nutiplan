// Grupos de variantes (decisión de Javi, 2026-12-16): dos variantes del mismo
// plato (campo `grupo` de la ficha) no salen la misma semana. Es un filtro con
// vuelta atrás: si deja un hueco sin candidatos, se admite una variante antes
// que repetir el plato exacto, y el log lo dice.
import { describe, it, expect } from 'vitest';
import { materializePlan } from '../../materializePlan.js';
import { loadCatalog } from '../../dishes/loadCatalog.js';
import { elegirAlternativa } from '../alternativa.js';

const base = loadCatalog();
const plan = (seed, catalog) => materializePlan({ profile: { trainingDays: [] }, seed, strategy: 'mantenimiento_equilibrado', catalog });
const servidos = (p) => p.days.flatMap((d) => d.meals.filter((m) => !m.libre).flatMap((m) => [m.dish, m.segundo].filter(Boolean)));
const SEEDS = Array.from({ length: 16 }, (_, k) => `grupo-variantes-${k}`);

// Grupos sintéticos sobre el catálogo real: cada 3 platos rotativos seguidos, un grupo.
const rotativos = base.filter((d) => d.rol === 'rotativo').map((d) => d.id);
const grupoSint = new Map(rotativos.map((id, k) => [id, `grupo_test_${Math.floor(k / 3)}`]));
const conGrupos = base.map((d) => (grupoSint.has(d.id) ? { ...d, grupo: grupoSint.get(d.id) } : d));
const grupoDe = new Map(conGrupos.map((d) => [d.id, d.grupo]));

describe('grupos de variantes', { timeout: 30000 }, () => {
  it('ninguna semana lleva dos platos del mismo grupo, salvo con la causa de vuelta atrás', () => {
    let descartes = 0;
    for (const s of SEEDS) {
      const p = plan(s, conGrupos);
      const admitida = p.decisionLog.some((e) => e.causa === 'grupo_variante_admitida');
      const grupos = servidos(p).map((d) => grupoDe.get(d.id)).filter(Boolean);
      if (!admitida) expect([s, grupos.length]).toEqual([s, new Set(grupos).size]);
      descartes += p.decisionLog.filter((e) => /grupo de variantes: descarta/.test(e.evidencia || '')).length;
    }
    expect(descartes).toBeGreaterThan(0); // el filtro actúa y deja su causa en la evidencia
  });

  it('sin grupos en el catálogo, el plan no cambia', () => {
    for (const s of SEEDS.slice(0, 4)) expect(JSON.stringify(plan(s, base).days)).toBe(JSON.stringify(plan(s, base.map((d) => ({ ...d }))).days));
  });

  it('si todas las cenas son variantes de un mismo plato, se admiten antes que repetir', () => {
    const todasCena = base.map((d) => (d.rol === 'rotativo' && d.momento.includes('cena') ? { ...d, grupo: 'grupo_cenas' } : d));
    const p = plan(SEEDS[0], todasCena);
    expect(p.decisionLog.some((e) => e.causa === 'grupo_variante_admitida')).toBe(true);
    const ids = servidos(p).map((d) => d.id);
    expect(ids.length).toBe(new Set(ids).size); // ningún plato exacto repetido
  });

  it('misma semilla, mismo plan', () => {
    expect(JSON.stringify(plan(SEEDS[1], conGrupos))).toBe(JSON.stringify(plan(SEEDS[1], conGrupos)));
  });

  it('la alternativa no propone una variante de un plato de la semana ni del que se quita', () => {
    const cenas = conGrupos.filter((d) => d.rol === 'rotativo' && d.momento.includes('cena'));
    const [a, b] = cenas.filter((d) => d.grupo === cenas[0].grupo);
    const semana = [{ day: 'Lunes', momento: 'cena', dishId: a.id }, { day: 'Martes', momento: 'cena', dishId: cenas[10].id }];
    for (let k = 0; k < 12; k++) {
      const { dish, decisionLog } = elegirAlternativa({ catalog: conGrupos, semana, day: 'Martes', momento: 'cena', actualId: cenas[10].id, seed: `alt-${k}` });
      expect(dish.grupo === a.grupo).toBe(false);
      if (b) expect(dish.id).not.toBe(b.id);
      expect(decisionLog.some((e) => e.causa === 'alternativa_grupo_variante')).toBe(true);
    }
  });
});
