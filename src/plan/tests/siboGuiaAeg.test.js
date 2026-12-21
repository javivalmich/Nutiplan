// D-128 (extiende D-104 con la guía de la AEG): alimentos que no se ofrecen con SIBO y cambios de salsas y básicos.
import { describe, it, expect } from 'vitest';
import { adaptarTextoFodmap as A, adaptarCompraFodmap, adaptarComidaFodmap, fodmapRestante, protagonistaFodmap } from '../../engine2/nutrientes/fodmap.js';
import { filtrarCatalogo, componerPlatos } from '../engine2App.js';
import { catalogoDesayunos } from '../desayunosApp.js';
import { catalogoApp } from '../catalogo.js';
import { eliminadoEn } from '../eliminados.js';
import { leerComida } from '../medidor/leerComida.js';
import { alergenosDeTexto } from '../../engine2/nutrientes/alergenos.js';
import { adaptarSiProcede } from '../adaptar.js';

const P = { intolerances: ['sibo'], eliminatedFoods: [], tiempoCocina: 'normal', experiencia: 'intermedio', simpleMode: false, hambre: 'media', kcalAdjust: 0, extras: {}, gender: 'female', age: 34, weight: 62, height: 165, activity: 'moderate', goal: 'maintain', mealsPerDay: 4, trainingDays: ['Martes'] };
const textoDe = (m) => [m.title, m.p1, m.p2, ...(m.shopping || []), ...((m.recipe || []).filter((x) => typeof x === 'string'))].filter(Boolean).join(' · ');

describe('SIBO: lo que no se ofrece', () => {
  it.each([
    'Soja texturizada (50g)', 'Bebida de soja (250ml)', 'Leche de soja', 'Tofu sedoso (150g)', 'Requesón (180g)', 'Ricotta salata (20g)',
    'Cuajada con nueces', 'Kéfir (200g)', 'Almendras (15g)', 'Almendra molida', 'Pasas (20g)', 'Dátiles (3)', 'Dátil', 'Orejones (30g)', 'Orejón', 'Higos secos (3)',
  ])('%s', (t) => {
    expect(fodmapRestante(A(t))).toBeTruthy();
  });

  it('no se lleva lo parecido: tofu firme, salsa y brotes de soja, higos frescos, tortilla casi cuajada', () => {
    for (const t of ['Tofu firme (200g)', 'Salsa de soja (15ml)', 'Brotes de soja (40g)', 'Higos frescos (2)', 'Cuando la tortilla esté casi cuajada, dale la vuelta', 'Yogur de soja natural']) {
      expect(fodmapRestante(A(t)), t).toBeNull();
    }
  });

  it('ninguna comida, cena, desayuno ni tentempié con SIBO los lleva', { timeout: 120000 }, () => {
    const malo = /soja texturizada|(bebida|leche) de soja|tofu sedoso|requesón|ricotta|kéfir|almendra|\bpasas\b|dátil|orejón|orejones|higos? secos?/i;
    for (const dieta of ['omnivora', 'vegetariana', 'vegana']) {
      const perfil = { ...P, dieta };
      const { catalogo } = filtrarCatalogo(catalogoApp(), perfil, 2000, {});
      const comp = componerPlatos(catalogo, perfil, 2000);
      for (const m of comp.values()) expect(textoDe(adaptarSiProcede(m, perfil))).not.toMatch(malo);
      const des = catalogoDesayunos(perfil);
      expect(des.length).toBeGreaterThan(0);
      for (const d of des) expect(textoDe(d.meal)).not.toMatch(malo);
    }
  });
});

describe('SIBO: cambios de salsas y básicos, solo el trozo afectado', () => {
  it('vinagre balsámico o de Módena → vinagre de vino', () => {
    expect(A('Vinagre de Módena')).toBe('Vinagre de vino');
    expect(A('Aliñada con vinagre balsámico de Módena y AOVE')).toBe('Aliñada con vinagre de vino y AOVE');
    expect(A('Un hilo de reducción de balsámico.')).toBe('Un hilo de vinagre de vino.');
    expect(A('Escurre el atún y alíñalo con vinagreta de Módena y mostaza.')).toBe('Escurre el atún y alíñalo con vinagreta de vinagre de vino y mostaza.');
    expect(A('Vinagre de Jerez')).toBe('Vinagre de Jerez');
  });

  it('leche evaporada → leche sin lactosa', () => {
    expect(A('Opcional: leche evaporada, 20 ml.')).toBe('Opcional: leche sin lactosa, 20 ml.');
    expect(A('Leche evaporada o bebida vegetal (50ml)')).toBe('Leche sin lactosa (50ml)');
    // Un plan guardado con el texto anterior.
    expect(A('leche sin lactosa evaporada, 20 ml')).toBe('leche sin lactosa, 20 ml');
  });

  it('tomate frito → tomate triturado casero', () => {
    expect(A('Añade tomate frito, pimentón y atún escurrido.')).toBe('Añade tomate triturado casero, pimentón y atún escurrido.');
    expect(A('Tomate frito casero (80g)')).toBe('Tomate triturado casero (80g)');
  });

  it('caldo → caldo casero sin cebolla ni ajo, y conserva de qué es', () => {
    expect(A('Caldo (100ml)')).toBe('Caldo casero sin cebolla ni ajo (100ml)');
    expect(A('Caldo casero (300ml)')).toBe('Caldo casero sin cebolla ni ajo (300ml)');
    expect(A('Caldo de pollo (300ml)')).toBe('Caldo casero de pollo sin cebolla ni ajo (300ml)');
    expect(A('Caldo de verduras (400 ml)')).toBe('Caldo casero de verduras sin cebolla ni ajo (400 ml)');
    expect(A('Cubre con agua o caldo de pescado y cuece 20 min.')).toBe('Cubre con agua o caldo casero de pescado sin cebolla ni ajo y cuece 20 min.');
    expect(A(A('Caldo de gallina o pollo casero (350ml)'))).toBe('Caldo casero de gallina o pollo sin cebolla ni ajo (350ml)');
    expect(A('Fumet de pescado (400ml)')).toBe('Fumet casero de pescado sin cebolla ni ajo (400ml)');
    expect(A('media cebolla picada y un vaso de agua o caldo, y cuécela')).toBe('media cebolleta (parte verde) picada y un vaso de agua o caldo casero sin cebolla ni ajo, y cuécela');
    // Una persona con alergia al pescado y SIBO sigue viendo el pescado del caldo.
    expect(alergenosDeTexto(A('Caldo de pescado (250ml)')).has('pescado')).toBe(alergenosDeTexto('Caldo de pescado (250ml)').has('pescado'));
  });

  it('el caldo que ya está en la olla y los platos que se llaman caldo no se tocan', () => {
    for (const t of ['Añade el arroz y el caldo caliente.', 'Devuelve el pollo desmenuzado al caldo.', 'Caldo gallego de grelos (ligero)', 'Caldo de gallina con fideos sin gluten', 'Caldo de kombu (500ml)']) expect(A(t)).toBe(t);
  });

  it('mayonesa → mayonesa sin ajo', () => {
    expect(A('Mayonesa ligera (40g)')).toBe('Mayonesa ligera sin ajo (40g)');
    expect(A('Mezclar yemas con atún escurrido y mayonesa.')).toBe('Mezclar yemas con atún escurrido y mayonesa sin ajo.');
    expect(A('Mayonesa sin ajo (1 cda)')).toBe('Mayonesa sin ajo (1 cda)');
    expect(A('Mayonesa vegana')).toBe('Mayonesa vegana sin ajo');
    expect(protagonistaFodmap('Espárragos con mayonesa y atún')).toBeTruthy();
  });

  it('adaptar dos veces da lo mismo, y «sin ajo» o «sin cebolla ni ajo» no quita el plato', () => {
    const m = { title: 'Fideuá con caldo de pescado', p1: 'Caldo de pescado · ajo', p2: 'Mayonesa ligera · tomate frito', shopping: ['Caldo de pescado (400ml)', 'Ajo (2 dientes)', 'Mayonesa', 'Vinagre de Módena', 'Leche evaporada (50ml)'], recipe: ['Dora el ajo picado en el aceite y cubre con caldo de pescado.'] };
    const a = adaptarComidaFodmap(m);
    expect(adaptarComidaFodmap(a)).toEqual(a);
    expect(a.recipe[0]).toBe('Calienta el aceite y cubre con caldo casero de pescado sin cebolla ni ajo.');
    expect(a.shopping).toEqual(['Caldo casero de pescado sin cebolla ni ajo (400ml)', 'Mayonesa sin ajo', 'Vinagre de vino', 'Leche sin lactosa (50ml)']);
    expect(fodmapRestante(textoDe(a))).toBeNull();
  });

  it('las cantidades se leen igual con el nombre nuevo', () => {
    for (const l of ['Caldo de pollo (300ml)', 'Mayonesa ligera (40g)', 'Tomate frito (100g)', 'Tomate frito casero (80g)']) {
      const leer = (x) => leerComida({ title: 'X', p1: x, p2: '', shopping: [x], recipe: [] }).items.map((i) => [i.clave, i.gramos]);
      expect(leer(adaptarCompraFodmap([l])[0]), l).toEqual(leer(l));
    }
  });
});

describe('SIBO en todo el catálogo', () => {
  it('no queda aceite aromatizado, balsámico, Módena, evaporada, tomate frito, ni caldo o mayonesa de la compra sin adaptar', { timeout: 120000 }, () => {
    const { catalogo } = filtrarCatalogo(catalogoApp(), P, 2000, {});
    for (const m of componerPlatos(catalogo, P, 2000).values()) {
      const a = adaptarSiProcede(m, P);
      expect(textoDe(a), a.title).not.toMatch(/aromatizado|balsámico|módena|evaporada|tomate frito/i);
      for (const l of a.shopping.filter((x) => /^(caldo|fumet)/i.test(x))) expect(l).toMatch(/sin cebolla ni ajo/);
      for (const l of a.shopping.filter((x) => /mayonesa/i.test(x))) expect(l).toMatch(/sin ajo/);
    }
  });

  it('SIBO y «sin ajo» o «sin cebolla» a la vez: el caldo y la mayonesa «sin ajo» no quitan el plato', { timeout: 120000 }, () => {
    expect(eliminadoEn('Caldo casero sin cebolla ni ajo (300ml)', 'ajo')).toBe(false);
    expect(eliminadoEn('Caldo casero sin cebolla ni ajo (300ml)', 'cebolla')).toBe(false);
    expect(eliminadoEn('Mayonesa sin ajo · ajo picado', 'ajo')).toBe(true);
    const n = (perfil) => filtrarCatalogo(catalogoApp(), perfil, 2000, {}).catalogo.length;
    expect(n({ ...P, eliminatedFoods: ['ajo'] })).toBeGreaterThanOrEqual(n(P));
  });
});
