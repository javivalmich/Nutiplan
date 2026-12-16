// Platos de los recetarios, lotes 1 y 2 (RECETARIOS_COMBOS.js, encargo y
// decisiones de Javi del 2026-12-16 y del 2026-12-17, D-124 y D-126). Reglas de datos y de redacción, y que el motor los
// usa con las mismas reglas que al resto.
import { describe, it, expect } from 'vitest';
import { RECETARIOS_COMBOS } from '../../data/RECETARIOS_COMBOS.js';
import { GRUPO_DE_FILA } from '../../data/GRUPOS_VARIANTES.js';
import { checkDuplicates } from '../../data/FREEFORM_COMBOS.js';
import { validateDish, PLATE_TYPES } from '../../engine2/dishes/schema.js';
import { resolveDishComposition } from '../../engine2/dishes/compositionResolver.js';
import { leerComida, reconocer } from '../medidor/leerComida.js';
import { INGREDIENTES } from '../../engine2/nutrientes/ingredientes.js';
import { intoleranciasDe, filtrarCatalogo } from '../engine2App.js';
import { catalogoApp } from '../catalogo.js';
import { componerPlato } from '../textos/componer.js';
import { ajustarDia } from '../racionesApp.js';
import { generarPlan, platosRecientesPara } from '../generarPlan.js';
import { FREEFORM_POOL } from '../../data/freeformPool.js';

const R = RECETARIOS_COMBOS;
const fila = (n) => R.find((c) => c.recetarios.fila === n);
const meal = (c) => ({ title: c.identity.title, p1: c.content.p1, p2: c.content.p2, shopping: [...c.content.shopping], recipe: [...c.content.recipe] });
const LEGUMBRE = /^(garbanzos|lentejas|alubias|guisantes|habitas|edamame|hummus)/;
const SAZON = /^(ajo( y perejil)?|piment[oó]n.*|laurel|vinagre.*|perejil|azafr[aá]n|or[eé]gano|sal gruesa|hierbabuena|tomillo|romero( o tomillo)?|albahaca fresca|cebollino|jengibre|vino blanco|caldo.*|lim[oó]n|zumo de lim[oó]n|cebolleta, solo la parte verde|tinta de calamar|fumet de pescado)$/i;

describe('RECETARIOS_COMBOS: forma', () => {
  it('126 platos (59 del lote 1 y 67 del lote 2), ids únicos con prefijo rec_, ficha de engine2 válida y rotativa', () => {
    expect(R.length).toBe(126);
    expect(new Set(R.map((c) => c.identity.id)).size).toBe(R.length);
    for (const c of R) {
      expect(c.identity.id).toMatch(/^rec_[a-z0-9_]+$/);
      expect(c.engine2.rol).toBe('rotativo');
      expect(PLATE_TYPES).toContain(c.engine2.plateType);
      expect(c.engine2.plateType).toBe(c.identity.plateType);
      expect(() => validateDish({ id: c.identity.id, nombre: c.identity.title, ...c.engine2 })).not.toThrow();
      expect(c.engine2.energiaCocina).toBe(c.behavior.tiempo <= 30 ? 'bajo' : c.behavior.tiempo <= 75 ? 'medio' : 'alto');
      expect(c.behavior.slot).toEqual(c.engine2.momento.map((m) => (m === 'cena' ? 'Ce' : 'C')));
    }
  });

  it('lote 2: fuera los que Javi dejó fuera', () => {
    for (const n of [5, 60, 101, 36, 37, 40, 41, 111, 112, 113]) expect([n, fila(n)]).toEqual([n, undefined]);
  });

  it('ocasionales (D-126): la marca, en los que la hoja dice «Ocasional», y solo en esos', () => {
    const oc = R.filter((c) => c.engine2.ocasional);
    expect(oc.length).toBe(29);
    for (const c of R) expect([c.recetarios.fila, !!c.engine2.ocasional]).toEqual([c.recetarios.fila, /^Ocasional/.test(c.recetarios.frecuencia)]);
    for (const n of [10, 13, 15, 16, 18, 42, 62, 65, 86, 89, 99, 103, 108, 110, 119, 14]) expect([n, fila(n).engine2.ocasional]).toEqual([n, true]);
    const porId = new Map(catalogoApp().map((d) => [d.id, d]));
    for (const c of oc) expect(porId.get(c.identity.id).ocasional).toBe(true);
  });

  it('el motor los resuelve (composición) y están en el catálogo de la app con su grupo', () => {
    const porId = new Map(catalogoApp().map((d) => [d.id, d]));
    for (const c of R) {
      const d = porId.get(c.identity.id);
      expect(d).toBeTruthy();
      expect(resolveDishComposition(d).claveP).toBe(c.identity.protein);
      expect(d.grupo).toBe(GRUPO_DE_FILA[c.recetarios.fila]);
    }
  });

  it('sin precedente en el catálogo: baja, 1 día, no batchable y marcado provisional', () => {
    for (const c of R.filter((x) => x.recetarios.provisional)) {
      expect([c.engine2.leftoverQuality, c.engine2.shelfLifeDays, c.engine2.batchable]).toEqual(['baja', 1, false]);
    }
  });

  it('claveP: la proteína que más aporta según la tabla, en los platos mixtos', () => {
    // Potaje: bacalao 14,6 g y garbanzos 14,4 g. A menos del 10 %, manda la que define el plato (Javi, 2026-12-17).
    expect(fila(2).identity.protein).toBe('garbanzos');
    expect(fila(2).identity.proteinType).toBe('legumbre');
    expect(fila(24).identity.protein).toBe('huevo');
    expect(fila(57).identity.protein).toBe('huevo');
    expect(fila(28).identity.protein).toBe('lubina'); // especie propia; su composición, la de la corvina
  });

  it('el potaje con bacalao sigue fuera para quien no toma pescado y para vegetarianos, y no va a la cena', () => {
    const c = fila(2);
    expect(intoleranciasDe(meal(c), { intolerances: ['pescado'] })).toContain('pescado');
    expect(intoleranciasDe(meal(c), { intolerances: [], dieta: 'vegetariana' }).length).toBeGreaterThan(0);
    expect(c.engine2.momento).toEqual(['comida']);
    const quitado = (perfil) => filtrarCatalogo(catalogoApp(), perfil, 2000, {}).quitados.some((q) => q.id === c.identity.id);
    expect(quitado({ intolerances: ['pescado'], eliminatedFoods: [] })).toBe(true);
    expect(quitado({ intolerances: [], eliminatedFoods: [], dieta: 'vegetariana' })).toBe(true);
    expect(quitado({ intolerances: [], eliminatedFoods: [], dieta: 'vegana' })).toBe(true);
  });

  it('checkDuplicates: las variantes declaradas no son duplicado', () => {
    const { hardDuplicates, softDuplicates } = checkDuplicates(R);
    expect(hardDuplicates).toEqual([]);
    const porId = new Map(R.map((c) => [c.identity.id, c]));
    for (const s of softDuplicates) {
      const [a, b] = s.ids.map((id) => porId.get(id));
      expect(a.grupo && a.grupo === b.grupo).toBeFalsy();
    }
  });
});

describe('RECETARIOS_COMBOS: reglas de datos', () => {
  it('ninguna legumbre (guisantes, habas y edamame incluidos) a la cena', () => {
    for (const c of R) {
      const lleva = c.identity.proteinType === 'legumbre' || leerComida(meal(c)).items.some((it) => LEGUMBRE.test(it.clave));
      if (lleva) expect([c.identity.title, c.engine2.momento.includes('cena')]).toEqual([c.identity.title, false]);
    }
  });

  it('ningún nombre con ajo, salvo «al ajillo» con gambas o conejo', () => {
    for (const c of R) {
      const t = c.identity.title.toLowerCase();
      if (/\bajo\b|ajillo/.test(t)) expect(/al ajillo/.test(t) && /gamba|conejo/.test(t)).toBe(true);
    }
  });

  it('todas las líneas de la compra se leen, con cantidad, y sin frases «sin ajo»', () => {
    for (const c of R) {
      const lectura = leerComida(meal(c));
      expect([c.identity.title, lectura.sinCantidad]).toEqual([c.identity.title, []]);
      for (const l of c.content.shopping) {
        const nombre = l.replace(/\s*\(.*$/, '');
        const clave = reconocer(nombre);
        if (clave === 'condimento') expect([l, SAZON.test(nombre)]).toEqual([l, true]);
        else if (!INGREDIENTES[clave].despreciable) expect([l, /\(/.test(l)]).toEqual([l, true]);
        // Una sola cantidad: nada de «o 80 g en seco» en la compra.
        expect(l).not.toMatch(/\d+\s*g[^,)]* o \d/);
      }
      expect([c.identity.title, ...c.content.shopping, ...c.content.recipe].join(' ')).not.toMatch(/sin ajo/i);
    }
  });

  it('los platos de la guía AEG baja en FODMAP pasan el filtro de SIBO, salvo el poke (edamame)', () => {
    const aeg = R.filter((c) => c.recetarios.fuente.some((f) => /AEG/.test(f)));
    expect(aeg.length).toBe(18);
    const fuera = aeg.filter((c) => intoleranciasDe(meal(c), { intolerances: ['sibo'] }).length).map((c) => c.recetarios.fila);
    expect(fuera).toEqual([133]);
  });

  it('los «Sí» sin gluten pasan el filtro de gluten, salvo los que ofrecen pan de espelta', () => {
    const si = R.filter((c) => /^Sí/.test(c.recetarios.sinGluten));
    const fuera = si.filter((c) => intoleranciasDe(meal(c), { intolerances: ['gluten'] }).includes('gluten')).map((c) => c.recetarios.fila);
    // 127 y 136: «Pan de espelta de masa madre o sin gluten»; la espelta lleva gluten.
    expect(fuera).toEqual([127, 136]);
    for (const n of fuera) expect(fila(n).content.shopping.join(' ')).toMatch(/espelta/);
  });

  it('«pan sin gluten» solo en platos «Sí»', () => {
    for (const c of R) if (/pan sin gluten/i.test([...c.content.shopping, ...c.content.recipe].join(' '))) expect(c.recetarios.sinGluten).toMatch(/^Sí/);
  });
});

describe('RECETARIOS_COMBOS: lote 2 (D-126)', () => {
  const claves = (n) => leerComida(meal(fila(n))).items.map((it) => [it.clave, it.gramos]);
  const gramos = (n, clave) => claves(n).filter(([k]) => k === clave).reduce((a, [, g]) => a + g, 0);

  it('«Ensalada — 150 g» se compra como lechuga 100 g y tomate 50 g, sin cebolla', () => {
    for (const n of [29, 34, 55, 81, 92]) {
      expect([n, gramos(n, 'lechuga'), gramos(n, 'tomate')]).toEqual([n, 100, 50]);
      expect(fila(n).content.shopping.some((l) => /^Ensalada/.test(l))).toBe(false);
    }
    expect(gramos(29, 'cebolla')).toBe(0);
  });

  it('primeros como plato único: la patata fija, más pescado y más pollo', () => {
    expect(gramos(44, 'patata')).toBe(120);
    expect(gramos(14, 'patata')).toBe(120);
    expect(gramos(33, 'merluza')).toBe(150);
    expect(gramos(116, 'pollo_cocido')).toBe(100);
    expect(gramos(116, 'huevo')).toBeGreaterThan(0);
  });

  it('primeros con proteína añadida', () => {
    expect(gramos(38, 'huevo')).toBe(2 * INGREDIENTES.huevo.gUd);
    expect(gramos(115, 'huevo')).toBe(INGREDIENTES.huevo.gUd);
    expect(gramos(39, 'huevo')).toBe(INGREDIENTES.huevo.gUd);
    expect(gramos(114, 'lacon')).toBe(80);
    for (const n of [115, 39]) expect(fila(n).content.recipe.join(' ')).toMatch(/[Ee]scalfa el huevo/);
  });

  it('entradas nuevas: tinta (condimento), habas tiernas, magro, placas de canelón y los cocinados', () => {
    expect(reconocer('Tinta de calamar')).toBe('condimento');
    expect(claves(31).some(([k]) => k === 'calamar')).toBe(true);
    expect(gramos(31, 'calamar')).toBe(150); // la tinta no suma gramos de calamar
    expect(reconocer('Habas tiernas, frescas o congeladas')).toBe('habitas');
    expect(gramos(71, 'cerdo_magro')).toBe(130);
    expect(gramos(124, 'cerdo_magro')).toBe(120);
    expect(gramos(43, 'pasta_seco')).toBe(30);
    expect(gramos(7, 'ternera_asada')).toBe(120);
    expect(gramos(63, 'ternera_estofada')).toBe(120);
    expect(gramos(69, 'arroz_cocido')).toBe(40);
    expect(gramos(102, 'sardina_aceite')).toBe(80);
  });

  it('tortilla de grelos: grelos crudos, cocidos en el paso 1', () => {
    expect(gramos(22, 'grelos')).toBe(150);
    expect(fila(22).content.recipe[0]).toMatch(/^Cuece los grelos/);
  });

  it('las especies nuevas van con su proteína', () => {
    const esperado = { 29: 'trucha', 97: 'caballa', 98: 'jurel', 96: 'palometa', 32: 'sepia', 30: 'pulpo', 106: 'langostinos', 105: 'almejas', 77: 'cordero', 14: 'cordero', 15: 'lacon', 4: 'habas' };
    for (const [n, p] of Object.entries(esperado)) expect([n, fila(Number(n)).identity.protein]).toEqual([n, p]);
  });
});

describe('RECETARIOS_COMBOS: cantidades', { timeout: 120000 }, () => {
  const perfil = { intolerances: [], eliminatedFoods: [], trainingDays: [], weight: 75, mealsPerDay: 4 };
  const porId = new Map(catalogoApp().map((d) => [d.id, d]));
  it('el ½ huevo de la ficha queda fijo al ajustar las raciones (D-112)', () => {
    const conMedio = R.filter((c) => c.content.shopping.some((l) => /^Huevo.*\(½\)/.test(l)));
    expect(conMedio.length).toBeGreaterThan(0);
    for (const c of conMedio) for (const kcal of [1400, 2174, 3700]) {
      const m = { ...componerPlato(porId.get(c.identity.id), 'comida', kcal), time: 'Comida', _dishId: c.identity.id, _motor: 'engine2' };
      const { day } = ajustarDia({ name: 'Lunes', meals: [m] }, perfil, kcal);
      const linea = day.meals[0].shopping.find((l) => /^Huevo/.test(l));
      expect([c.identity.title, kcal, linea]).toEqual([c.identity.title, kcal, expect.stringMatching(/\(½\)/)]);
    }
  });
});

describe('RECETARIOS_COMBOS: en el plan', { timeout: 300000 }, () => {
  it('dos variantes del mismo grupo no salen la misma semana (salvo vuelta atrás con causa)', () => {
    const porId = new Map(catalogoApp().map((d) => [d.id, d]));
    const perfil = { intolerances: [], eliminatedFoods: [], trainingDays: [], weight: 75, mealsPerDay: 4, sex: 'male', age: 35, height: 178 };
    let ant = null;
    let nuevos = 0;
    for (let w = 60; w < 68; w++) {
      const plan = generarPlan(perfil, 2174, { month: 9, pastProteins: {}, freeFormPool: FREEFORM_POOL, weekNumber: w, userId: 'recetarios', saveMealMemory: () => {}, platosRecientes: platosRecientesPara(ant, w - 1, w) });
      ant = plan;
      const ids = plan.days.flatMap((d) => d.meals.filter((m) => m && !m.sugerencia && m._dishId).flatMap((m) => [m._dishId, m._dishId2].filter(Boolean)));
      nuevos += ids.filter((id) => id.startsWith('rec_')).length;
      const grupos = ids.map((id) => (porId.get(id) || {}).grupo).filter(Boolean);
      const admitida = (plan.decisionLog || []).some((e) => e.causa === 'grupo_variante_admitida');
      if (!admitida) expect([w, grupos.length]).toEqual([w, new Set(grupos).size]);
    }
    expect(nuevos).toBeGreaterThan(0);
  });
});
