// GRUPOS_VARIANTES.js (2026-12-16): los platos ya existentes que son raíz de un
// grupo lo llevan en su ficha, sin tocar dishes.json.
import { describe, it, expect } from 'vitest';
import { GRUPO_DE_PLATO_EXISTENTE, GRUPO_DE_FILA } from '../../data/GRUPOS_VARIANTES.js';
import { catalogoApp } from '../catalogo.js';
import { conPlatosDieta } from '../platosDieta.js';

describe('grupos de variantes en el catálogo', () => {
  const cat = conPlatosDieta(catalogoApp(), { dieta: 'vegetariana' }, { reserva: true });
  const porId = new Map(cat.map((d) => [d.id, d]));
  it('cada plato existente con grupo está en el catálogo y lleva su grupo', () => {
    for (const [id, g] of Object.entries(GRUPO_DE_PLATO_EXISTENTE)) {
      expect([id, porId.has(id)]).toEqual([id, true]);
      expect(porId.get(id).grupo).toBe(g);
    }
  });
  it('los ids de grupo son estables (grupo_<slug>) y cada grupo tiene más de un plato', () => {
    const cuenta = {};
    for (const g of [...Object.values(GRUPO_DE_FILA), ...Object.values(GRUPO_DE_PLATO_EXISTENTE)]) {
      expect(g).toMatch(/^grupo_[a-z0-9_]+$/);
      cuenta[g] = (cuenta[g] || 0) + 1;
    }
    for (const [g, n] of Object.entries(cuenta)) expect([g, n > 1]).toEqual([g, true]);
  });
  it('los demás platos de antes no llevan grupo', () => {
    for (const d of cat) if (!GRUPO_DE_PLATO_EXISTENTE[d.id] && !d.id.startsWith('rec_')) expect(d.grupo).toBeUndefined();
  });
});
