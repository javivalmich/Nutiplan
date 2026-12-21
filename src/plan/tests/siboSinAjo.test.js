// D-125 (revierte D-113). Con SIBO el ajo se quita sin sustituto: no hay aceite
// aromatizado con ajo. El aceite de cocinar del plato (AOVE, girasol…) se queda
// como está, con su cantidad, en la compra y en el texto.
import { describe, it, expect } from 'vitest';
import { adaptarCompraFodmap, adaptarComidaFodmap, adaptarTextoFodmap } from '../../engine2/nutrientes/fodmap.js';
import { leerComida } from '../medidor/leerComida.js';
import { generarPlan } from '../generarPlan.js';
import { FREEFORM_POOL } from '../../data/freeformPool.js';
import { racionesCalculadas } from '../../../scripts/banco/metricas.mjs';

const SIBO = { intolerances: ['sibo'], eliminatedFoods: [], tiempoCocina: 'normal', experiencia: 'intermedio', simpleMode: false, hambre: 'media', kcalAdjust: 0, extras: {}, gender: 'female', age: 34, weight: 62, height: 165, activity: 'moderate', goal: 'maintain', mealsPerDay: 4, trainingDays: ['Martes'] };
const O = (w) => ({ month: 9, pastProteins: {}, freeFormPool: FREEFORM_POOL, weekNumber: w, userId: 'banco-sibo-2000', saveMealMemory: () => {}, platosRecientes: [] });
const ACEITES = new Set(['aove', 'aceite_semillas']);
const aceitesDe = (m) => leerComida(m).items.filter((i) => ACEITES.has(i.clave));
const textoDe = (m) => [m.title, m.p1, m.p2, ...((m.recipe || []).filter((x) => typeof x === 'string'))].join(' · ');
const compraDe = (m) => (m.shopping || []).join(' · ');

describe('SIBO: la compra sin ajo y sin aceite aromatizado', () => {
  it('el ajo se quita y el AOVE se queda con su cantidad', () => {
    expect(adaptarCompraFodmap(['Pechuga de pollo (150g)', 'Ajo (2 dientes)', 'Pimiento rojo (1)', 'AOVE (15ml)']))
      .toEqual(['Pechuga de pollo (150g)', 'Pimiento rojo (1)', 'AOVE (15ml)']);
  });

  it('el girasol y el sésamo se quedan como están', () => {
    expect(adaptarCompraFodmap(['Pollo (150g)', 'Ajo (1 diente)', 'Aceite de sésamo (5ml)', 'Aceite de girasol (10ml)']))
      .toEqual(['Pollo (150g)', 'Aceite de sésamo (5ml)', 'Aceite de girasol (10ml)']);
    expect(adaptarCompraFodmap(['Gambas peladas (225g)', 'Ajo (2 dientes)', 'Aceite de sésamo o girasol (15ml)']))
      .toEqual(['Gambas peladas (225g)', 'Aceite de sésamo o girasol (15ml)']);
  });

  it('de una línea con ajo y algo más se queda lo demás; el ajo en polvo se quita', () => {
    expect(adaptarCompraFodmap(['Ajo y perejil', 'Ajo en polvo', 'Ajo (8 dientes, sin pelar)', 'Sal'])).toEqual(['Perejil', 'Sal']);
  });

  it('un plan guardado con el aceite aromatizado de D-113 vuelve al AOVE', () => {
    expect(adaptarCompraFodmap(['Merluza (200g)', 'Aceite aromatizado con ajo (15ml)'])).toEqual(['Merluza (200g)', 'AOVE (15ml)']);
    expect(adaptarCompraFodmap(['Merluza (200g)', 'AOVE (10ml)', 'Aceite aromatizado con ajo (opcional)'])).toEqual(['Merluza (200g)', 'AOVE (10ml)']);
    expect(adaptarTextoFodmap('Calienta aceite aromatizado con ajo (sin trozos).')).toBe('Calienta AOVE.');
  });

  it('adaptar dos veces da lo mismo', () => {
    const una = adaptarCompraFodmap(['Ajo (2 dientes)', 'AOVE (10ml)', 'Cebolla (1)', 'Ajo y perejil']);
    expect(adaptarCompraFodmap(una)).toEqual(una);
  });

  it('se lee un solo aceite, el AOVE, con la cantidad escrita', () => {
    const m = adaptarComidaFodmap({ title: 'Pollo con ajo', p1: 'Pechuga de pollo (150g) a la plancha con ajo', p2: 'AOVE (15ml)', shopping: ['Pechuga de pollo (150g)', 'Ajo (2 dientes)', 'AOVE (15ml)'], recipe: [] });
    expect(aceitesDe(m)).toEqual([expect.objectContaining({ clave: 'aove', gramos: 13.8, como: 'ml' })]);
  });
});

describe('SIBO: el texto sin ajo cocina con el aceite del plato', () => {
  it('dorar el ajo en el aceite pasa a calentar el aceite, y sigue el resto de la frase', () => {
    expect(adaptarTextoFodmap('Dora el ajo laminado en el aceite, aparta del fuego y añade el pimentón (la ajada).'))
      .toBe('Calienta el aceite, aparta del fuego y añade el pimentón.');
    expect(adaptarTextoFodmap('Dora el ajo picado en el aceite. Reserva.')).toBe('Calienta el aceite. Reserva.');
    expect(adaptarTextoFodmap('Dora el ajo laminado en el wok.')).toBe('Calienta el aceite en el wok.');
    expect(adaptarTextoFodmap('Sofríe ajo, añade tomate y cocina 12 min.')).toBe('Calienta el aceite, añade tomate y cocina 12 min.');
  });

  it('el pad thai conserva las gambas y su aceite', () => {
    const m = adaptarComidaFodmap({ title: 'Pad thai con gambas', p1: 'Fideos de arroz · gambas', p2: 'Lima', shopping: ['Gambas peladas (225g)', 'Ajo (2 dientes)', 'Aceite de sésamo o girasol (15ml)'], recipe: ['Saltea ajo y gambas en wok 2 min. Reserva.'] });
    expect(m.recipe).toEqual(['Saltea gambas en wok 2 min. Reserva.']);
    expect(m.shopping).toEqual(['Gambas peladas (225g)', 'Aceite de sésamo o girasol (15ml)']);
  });
});

describe('SIBO: un plan sin ajo', () => {
  it('ninguna comida nombra el ajo ni el aceite aromatizado; cada aceite del texto está en la compra', { timeout: 120000 }, () => {
    let vistas = 0;
    for (const w of [60, 61, 62]) {
      const plan = generarPlan(SIBO, 2000, O(w));
      for (const d of plan.days) for (const m of d.meals) {
        if (!m || !m.adaptadoFodmap) continue;
        vistas++;
        const donde = `${w} ${d.name} ${m.time}: ${m.title}`;
        expect((textoDe(m) + ' · ' + compraDe(m)).replace(/sin (cebolla ni )?ajo\b/gi, ' '), donde).not.toMatch(/\bajos?\b|ajillo|aromatizado|aceite de ajo/i);
        if (/\baove\b|aceite de oliva/i.test(textoDe(m))) expect(compraDe(m), donde).toMatch(/\baove\b|aceite de oliva/i);
        if (/aceite de girasol/i.test(textoDe(m))) expect(compraDe(m), donde).toMatch(/aceite de girasol/i);
      }
    }
    expect(vistas).toBeGreaterThan(20);
  });

  // El aceite de sésamo, si lo hay, es un aliño aparte y no cuenta como aceite de cocinar.
  it('cada comida lleva un solo aceite de cocinar, con cantidad, y lo decidido es lo que se muestra', { timeout: 120000 }, () => {
    let conAove = 0;
    for (const w of [60, 61]) {
      const plan = generarPlan(SIBO, 2000, O(w));
      for (const d of plan.days) {
        const calc = racionesCalculadas(d, SIBO, 2000);
        d.meals.forEach((m, i) => {
          if (!m || !m.adaptadoFodmap || m._doble) return;
          const cocinar = aceitesDe(m).filter((x) => !/s[eé]samo/i.test(x.texto));
          if (!cocinar.some((x) => x.clave === 'aove')) return;
          conAove++;
          const donde = `${w} ${d.name} ${m.time}: ${m.title}`;
          expect(cocinar.length, donde).toBe(1);
          expect(cocinar[0].como, donde).toBe('ml');
          const decidido = calc.comidas[String(i)].items.filter((x) => x.clave === 'aove').reduce((a, x) => a + x.gramos, 0);
          // El aceite se decide en gramos y se escribe en ml redondeados a 5: hasta 1,6 g (README del banco).
          expect(Math.abs(decidido - cocinar[0].gramos), donde).toBeLessThanOrEqual(1.6 + 1e-9);
        });
      }
    }
    expect(conAove).toBeGreaterThan(5);
  });
});
