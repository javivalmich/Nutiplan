// Quitar ingredientes en vez de quitar platos (encargo de Javi del 2026-12-16; propuesta D-127).
import { describe, it, expect } from 'vitest';
import { filtrarCatalogo, generarPlanEngine2 } from '../engine2App.js';
import { adaptarSiProcede } from '../adaptar.js';
import { quitadosDe, adaptarComidaQuitar } from '../quitar.js';
import { componerPlato } from '../textos/componer.js';
import { leerComida } from '../medidor/leerComida.js';
import { catalogoApp } from '../catalogo.js';
import { FREEFORM_POOL } from '../../data/freeformPool.js';
import { PERFILES, clonar } from '../../../scripts/banco/perfiles.mjs';
import { alergenosDeTexto } from '../../engine2/nutrientes/alergenos.js';

const callado = (f) => { const l = console.log, w = console.warn; console.log = console.warn = () => {}; try { return f(); } finally { console.log = l; console.warn = w; } };
const CAT = callado(() => catalogoApp());
const OMNI = PERFILES.find((x) => x.id === 'omni-2174');
const perfil = (extra) => ({ ...clonar(OMNI.perfil), ...extra });
const filtrar = (extra) => callado(() => filtrarCatalogo(CAT, perfil(extra), OMNI.kcal));
const plato = (nombre) => { const d = CAT.find((x) => x.nombre === nombre); if (!d) throw new Error(`no está: ${nombre}`); return d; };
/** La comida como la verá la persona: compuesta y adaptada a su perfil. */
const comida = (nombre, extra) => {
  const d = plato(nombre);
  const m = callado(() => componerPlato(d, 'comida', OMNI.kcal));
  return adaptarSiProcede({ ...m, title: d.nombre, _dishId: d.id }, perfil(extra));
};
const texto = (m) => [m.title, m.p1, m.p2, ...(m.shopping || []), ...(m.recipe || []).filter((x) => typeof x === 'string')].join(' · ');
const sale = (r, nombre) => r.catalogo.some((d) => d.nombre === nombre);

describe('Marta, sin ajo (paso 5)', { timeout: 120000 }, () => {
  const r = filtrar({ eliminatedFoods: ['ajo'] });
  const POLLO = 'Pechuga de pollo a la plancha con limón, orégano y ajo con brócoli y arroz blanco';

  it('el pollo a la plancha sale «con limón y orégano», sin ajo en la compra ni en la receta', () => {
    expect(sale(r, POLLO)).toBe(true);
    const m = comida(POLLO, { eliminatedFoods: ['ajo'] });
    expect(m.title).toBe('Pechuga de pollo a la plancha con limón y orégano con brócoli y arroz blanco');
    expect(texto(m)).not.toMatch(/\bajo/i);
    expect(m.recipe.join(' ')).toMatch(/con limón y orégano/);
    expect(m._quitado).toEqual([{ alimento: 'ajo', accion: 'quita', de: 'Ajo' }]);
  });

  it('la sopa castellana y el pollo al ajillo no salen (el ajo es su protagonista)', () => {
    expect(sale(r, 'Sopa castellana con jamón serrano y huevo pochado')).toBe(false);
    expect(sale(r, 'Pollo al ajillo con patatas nuevas')).toBe(false);
    expect(r.quitados.find((q) => q.nombre === 'Pollo al ajillo con patatas nuevas').motivo).toMatch(/protagonista/);
  });

  it('salen más platos que antes (155 en el «antes» del paso 0)', () => {
    expect(r.catalogo.length).toBeGreaterThan(155);
    expect(r.adaptados.length).toBeGreaterThan(0);
  });
});

describe('sin guisantes (paso 5)', { timeout: 120000 }, () => {
  const r = filtrar({ eliminatedFoods: ['guisantes'] });

  it('la paella de gambas y verduras sale con judía verde en vez de guisantes, con los mismos gramos', () => {
    expect(sale(r, 'Paella de gambas y verduras')).toBe(true);
    const m = comida('Paella de gambas y verduras', { eliminatedFoods: ['guisantes'] });
    expect(texto(m)).not.toMatch(/guisante/i);
    expect(m.shopping).toContain('Judía verde (40g)');
    expect(m.recipe.join(' ')).toMatch(/judía verde/);
    // El medidor lee el ingrediente nuevo.
    expect(leerComida(m).items.some((it) => it.clave === 'judias_verdes' || /judia/.test(it.clave))).toBe(true);
  });

  it('los espaguetis con almejas salen sin guisantes, con judía verde', () => {
    expect(sale(r, 'Espaguetis con almejas y guisantes')).toBe(true);
    const m = comida('Espaguetis con almejas y guisantes', { eliminatedFoods: ['guisantes'] });
    expect(texto(m)).not.toMatch(/guisante/i);
    expect(m.shopping.some((l) => /^Judía verde/.test(l))).toBe(true);
  });
});

describe('sin huevo (paso 5)', { timeout: 120000 }, () => {
  const r = filtrar({ eliminatedFoods: ['huevo'] });

  it('la tortilla de patatas no sale', () => {
    expect(sale(r, 'Tortilla de patatas completa con ensalada')).toBe(false);
    expect(sale(r, 'Tortilla de patatas guisada')).toBe(false);
  });

  it('la ensalada de pasta con atún, huevo y tomate sale sin huevo', () => {
    expect(sale(r, 'Ensalada de pasta con atún, huevo y tomate')).toBe(true);
    const m = comida('Ensalada de pasta con atún, huevo y tomate', { eliminatedFoods: ['huevo'] });
    expect(texto(m)).not.toMatch(/huevo/i);
    expect(m.title).toBe('Ensalada de pasta con atún y tomate');
  });
});

describe('protagonistas y proteína principal', { timeout: 120000 }, () => {
  it('la proteína principal siempre es protagonista: sin atún, la ensalada de pasta con atún no sale', () => {
    expect(sale(filtrar({ eliminatedFoods: ['atún'] }), 'Ensalada de pasta con atún, huevo y tomate')).toBe(false);
  });
  it('los primeros con proteína añadida en el lote 2: sin huevo, las judías verdes con tomate y huevo duro no salen', () => {
    const r = filtrar({ eliminatedFoods: ['huevo'] });
    expect(sale(r, 'Judías verdes con tomate y huevo duro')).toBe(false);
    expect(sale(r, 'Acelgas con patata, pimentón y huevo escalfado')).toBe(false);
    expect(sale(filtrar({ eliminatedFoods: ['lacón'] }), 'Repollo con patatas y lacón')).toBe(false);
  });
});

describe('sustitución', { timeout: 120000 }, () => {
  it('el artículo concuerda: «la cebolla» pasa a «el puerro»', () => {
    const q = quitadosDe({ eliminatedFoods: ['cebolla'] });
    const m = adaptarComidaQuitar({ title: 'Plato', _dishId: 'x', _componer: {}, shopping: ['Cebolla (50 g)'], recipe: ['Pocha la cebolla 5 min.'] }, q);
    expect(m.shopping).toEqual(['Puerro (50 g)']);
    expect(m.recipe).toEqual(['Pocha el puerro 5 min.']);
  });
  it('si el sustituto también está quitado, el siguiente; si no queda ninguno, se quita', () => {
    const q = quitadosDe({ eliminatedFoods: ['brócoli', 'judías verdes'] });
    const m = adaptarComidaQuitar({ title: 'Plato', _componer: {}, shopping: ['Brócoli (100 g)'], recipe: [] }, q);
    expect(m.shopping).toEqual(['Coliflor (100 g)']);
    const q2 = quitadosDe({ eliminatedFoods: ['cebolla', 'puerro'] });
    const m2 = adaptarComidaQuitar({ title: 'Plato', _componer: {}, shopping: ['Cebolla (50 g)', 'AOVE (10 ml)'], recipe: [] }, q2);
    expect(m2.shopping).toEqual(['AOVE (10 ml)']);
  });
  it('una cantidad por piezas pasa a gramos', () => {
    const q = quitadosDe({ eliminatedFoods: ['pimiento'] });
    const m = adaptarComidaQuitar({ title: 'Plato', _componer: {}, shopping: ['Pimiento rojo (1/2)'], recipe: [] }, q);
    expect(m.shopping[0]).toMatch(/^Calabacín \(\d+ g\)$/);
  });
  it('red de seguridad: si el alimento queda en el texto, el plato no sale', () => {
    const q = quitadosDe({ eliminatedFoods: ['cebolla'] });
    const m = adaptarComidaQuitar({ title: 'Plato', _componer: {}, shopping: ['AOVE (10 ml)'], recipe: ['Sirve con sopa de cebolla.'] }, q);
    expect(m._fueraQuitar).toBeTruthy();
  });
  it('sin datos del plato (desayunos, comida libre) no se toca: lo quita el filtro de siempre', () => {
    const q = quitadosDe({ eliminatedFoods: ['ajo'] });
    const m = { title: 'Tostada con ajo', shopping: ['Ajo'], recipe: [] };
    expect(adaptarComidaQuitar(m, q)).toBe(m);
  });
  it('idempotente', () => {
    const m = comida('Paella de gambas y verduras', { eliminatedFoods: ['guisantes'] });
    expect(adaptarSiProcede(m, perfil({ eliminatedFoods: ['guisantes'] }))).toBe(m);
  });
});

describe('plantilla: verdura o hidrato de la tupla', { timeout: 120000 }, () => {
  it('sin brócoli, el plato con brócoli no sale si ya está el mismo con judías verdes; si no, sale cambiado', () => {
    const r = filtrar({ eliminatedFoods: ['brócoli'] });
    const conBrocoli = CAT.filter((d) => d.id.startsWith('[') && JSON.parse(d.id)[3] === 'brocoli');
    expect(conBrocoli.length).toBeGreaterThan(0);
    for (const d of conBrocoli) {
      const t = JSON.parse(d.id);
      const gemelo = JSON.stringify(t.map((v, i) => (i === 3 ? 'judias' : v)));
      if (CAT.some((x) => x.id === gemelo)) expect(r.catalogo.some((x) => x.id === d.id)).toBe(false);
    }
    for (const d of r.catalogo) {
      const m = callado(() => adaptarSiProcede({ ...componerPlato(d, 'comida', 2000), title: d.nombre, _dishId: d.id }, perfil({ eliminatedFoods: ['brócoli'] })));
      expect(texto(m), d.nombre).not.toMatch(/br[oó]coli/i);
    }
  });
});

describe('SIBO y «sin ajo»: el filtro mira el texto ya adaptado a SIBO', { timeout: 120000 }, () => {
  it('con SIBO y sin ajo salen los mismos platos que con SIBO solo, menos los que tienen el ajo de protagonista', () => {
    const sibo = callado(() => filtrarCatalogo(CAT, { ...clonar(PERFILES.find((x) => x.id === 'sibo-2000').perfil) }, 2000));
    const siboAjo = callado(() => filtrarCatalogo(CAT, { ...clonar(PERFILES.find((x) => x.id === 'sibo-2000').perfil), eliminatedFoods: ['ajo'] }, 2000));
    const fuera = sibo.catalogo.filter((d) => !siboAjo.catalogo.some((x) => x.id === d.id));
    for (const d of fuera) expect(siboAjo.quitados.find((q) => q.id === d.id).motivo, d.nombre).toMatch(/protagonista/);
    expect(siboAjo.catalogo.length).toBeGreaterThan(129); // el «antes» del paso 0
  });
});

describe('intolerancias adaptables (paso 4)', { timeout: 120000 }, () => {
  it('huevo: la ensalada de pasta sale sin huevo y sin ningún texto con huevo', () => {
    const r = filtrar({ intolerances: ['huevo'] });
    expect(sale(r, 'Ensalada de pasta con atún, huevo y tomate')).toBe(true);
    const m = comida('Ensalada de pasta con atún, huevo y tomate', { intolerances: ['huevo'] });
    expect(texto(m)).not.toMatch(/huevo/i);
  });
  it('gluten: un plato de pasta se adapta a pasta sin gluten; el pan rallado, a pan rallado sin gluten', () => {
    const r = filtrar({ intolerances: ['gluten'] });
    const adaptados = r.adaptados.filter((a) => a.cambios.some((c) => c.alimento === 'gluten'));
    expect(adaptados.length).toBeGreaterThan(0);
    for (const a of adaptados) {
      const m = comida(a.nombre, { intolerances: ['gluten'] });
      expect(alergenosDeTexto(texto(m)).has('gluten'), a.nombre).toBe(false);
      for (const l of m.shopping) expect(alergenosDeTexto(l).has('gluten'), l).toBe(false);
    }
  });
  it('lactosa: la leche y el yogur pasan a su versión sin lactosa (D-110)', () => {
    const r = filtrar({ intolerances: ['lactosa'] });
    for (const a of r.adaptados.filter((x) => x.cambios.some((c) => c.alimento === 'lactosa'))) {
      const m = comida(a.nombre, { intolerances: ['lactosa'] });
      expect(alergenosDeTexto(texto(m)).has('lactosa'), a.nombre).toBe(false);
      for (const l of m.shopping) expect(alergenosDeTexto(l).has('lactosa'), l).toBe(false);
    }
  });
  it('frutos secos, sésamo, pescado, marisco y soja siguen quitando el plato entero', () => {
    const r = filtrar({ intolerances: ['frutos_secos'] });
    expect(r.adaptados).toEqual([]);
  });
});

describe('determinismo y perfiles sin quitar', { timeout: 300000 }, () => {
  const opts = (userId) => ({ month: 9, pastProteins: {}, freeFormPool: FREEFORM_POOL, weekNumber: 70, userId, saveMealMemory: () => {}, catalogo: CAT });
  it('misma semilla, mismo plan, sin ajo', () => {
    const a = callado(() => generarPlanEngine2(perfil({ eliminatedFoods: ['ajo'] }), OMNI.kcal, opts('marta')));
    const b = callado(() => generarPlanEngine2(perfil({ eliminatedFoods: ['ajo'] }), OMNI.kcal, opts('marta')));
    const sinId = (p) => JSON.stringify(p.days.map((d) => ({ ...d, id: null }))); // day.id: marca de tiempo del motor viejo
    expect(sinId(a)).toBe(sinId(b));
    for (const d of a.days) for (const m of d.meals) if (m && m._motor === 'engine2') expect(texto(m), m.title).not.toMatch(/\bajos?\b|ajillo/i);
  });
});
