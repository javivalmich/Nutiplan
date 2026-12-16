// Especies de pescado y marisco de los platos de los recetarios (2026-12-16,
// decisión de Javi): la lubina como especie propia y las del lote 2, para que
// cuenten en el tope semanal de pescado (D-118) y en la separación por especie
// (D-099.3). El pez espada queda fuera hasta que Javi lo decida.

import { describe, it, expect } from 'vitest';
import { ESPECIES_PESCADO_MARISCO, TOPE_PROTEINA_SEMANA } from '../bases.js';

describe('especies nuevas en el tope de pescado y marisco', () => {
  for (const e of ['lubina', 'trucha', 'caballa', 'jurel', 'palometa', 'pulpo', 'sepia', 'almejas', 'langostinos']) {
    it(`«${e}» cuenta`, () => expect(ESPECIES_PESCADO_MARISCO.has(e)).toBe(true));
  }
  it('el pez espada no', () => {
    expect(ESPECIES_PESCADO_MARISCO.has('pez_espada')).toBe(false);
    expect(ESPECIES_PESCADO_MARISCO.has('emperador')).toBe(false);
  });
  it('las doce de antes siguen', () => {
    for (const e of ['atun', 'bacalao', 'berberechos', 'bonito', 'calamares', 'corvina', 'dorada', 'gambas', 'mejillones', 'merluza', 'salmon', 'sardinas']) expect(ESPECIES_PESCADO_MARISCO.has(e)).toBe(true);
  });
  it('el tope por proteína sigue en 2 por semana', () => expect(TOPE_PROTEINA_SEMANA).toBe(2));
});
