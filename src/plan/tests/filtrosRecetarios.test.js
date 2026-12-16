// Detecciones añadidas para los platos de los recetarios (encargo del
// 2026-12-16, decisión de Javi): pescados que la app no conocía, la tinta de
// calamar o sepia, las placas de canelón y lo alto en FODMAP que faltaba.
// Solo se añaden detecciones: no se relaja ninguna.

import { describe, it, expect } from 'vitest';
import { alergenosDeTexto } from '../../engine2/nutrientes/alergenos.js';
import { animalDeTexto } from '../../engine2/nutrientes/dietas.js';
import { fodmapRestante } from '../../engine2/nutrientes/fodmap.js';
import { TEXTO_INTOLERANCIA, intoleranciasDe } from '../engine2App.js';

const PESCADOS = ['Palometa', 'Palometa (castañola) en filetes', 'Castañola', 'Besugo', 'Raya', 'Chicharro'];

describe('pescados nuevos, también sueltos', () => {
  for (const p of PESCADOS) {
    it(`«${p}» es pescado para la intolerancia, el texto y la dieta`, () => {
      expect(alergenosDeTexto(p).has('pescado')).toBe(true);
      expect(TEXTO_INTOLERANCIA.pescado.test(p)).toBe(true);
      expect(animalDeTexto(p).has('pescado')).toBe(true);
    });
  }

  it('«castaña» no es pescado (castañola sí)', () => {
    for (const t of ['Castañas peladas', 'Castaña', 'Cerdo con castañas']) {
      expect(alergenosDeTexto(t).has('pescado')).toBe(false);
      expect(TEXTO_INTOLERANCIA.pescado.test(t)).toBe(false);
      expect(animalDeTexto(t).has('pescado')).toBe(false);
    }
  });

  it('un plato de palometa no llega a quien no toma pescado ni a vegetarianos', () => {
    const meal = { title: 'Palometa al horno', shopping: ['Palometa (castañola) en filetes (150g)', 'Patata (150g)'], recipe: ['Hornea la palometa 15 min.'] };
    expect(intoleranciasDe(meal, { intolerances: ['pescado'] })).toContain('pescado');
    expect(intoleranciasDe(meal, { intolerances: [], dieta: 'vegetariana' }).length).toBeGreaterThan(0);
  });
});

describe('tinta de calamar o sepia: marisco', () => {
  for (const t of ['Tinta de calamar (1 sobre)', 'Tinta de sepia', 'Arroz en su tinta']) {
    it(`«${t}»`, () => {
      expect(alergenosDeTexto(t).has('mariscos')).toBe(true);
      expect(TEXTO_INTOLERANCIA.mariscos.test(t)).toBe(true);
      expect(animalDeTexto(t).has('marisco')).toBe(true);
    });
  }
});

describe('placas de canelón: gluten', () => {
  for (const t of ['Placas de canelón', 'Canelones de carne', 'Placas de lasaña']) {
    it(`«${t}»`, () => expect(alergenosDeTexto(t).has('gluten')).toBe(true));
  }
  it('las placas sin gluten siguen sin marcarse', () => {
    expect(alergenosDeTexto('Placas de canelón sin gluten').has('gluten')).toBe(false);
  });
});

describe('FODMAP: pasas, vino dulce y apio', () => {
  for (const t of ['Pasas (20g)', 'Uvas pasas', 'Vino dulce (50ml)', 'Vino moscatel', 'Apio (1 rama)']) {
    it(`«${t}» queda alto en FODMAP`, () => expect(fodmapRestante(t)).not.toBeNull());
  }
  it('«pasa el filete» (verbo) no es una pasa', () => {
    expect(fodmapRestante('Pasa el filete por huevo batido y pan rallado.')).toBeNull();
  });
  it('el edamame sigue alto en FODMAP', () => expect(fodmapRestante('Edamame (50g)')).not.toBeNull());
});

describe('no se relaja ninguna detección anterior', () => {
  it('ejemplos que ya se detectaban', () => {
    expect(alergenosDeTexto('Merluza').has('pescado')).toBe(true);
    expect(alergenosDeTexto('Gambas').has('mariscos')).toBe(true);
    expect(alergenosDeTexto('Pasta').has('gluten')).toBe(true);
    expect(fodmapRestante('Garbanzos cocidos')).not.toBeNull();
    expect(animalDeTexto('Jurel').has('pescado')).toBe(true);
  });
});
