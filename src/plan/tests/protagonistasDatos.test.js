// Datos de «quitar ingredientes» (paso 2): generados por scripts/quitar-ingredientes/generar.mjs desde los CSV.
import { describe, it, expect } from 'vitest';
import { SUSTITUTOS } from '../../data/sustitutos.js';
import { PROTAGONISTAS } from '../../data/protagonistas.js';
import { catalogoApp } from '../catalogo.js';
import { PLATOS_DIETA } from '../../data/PLATOS_DIETA.js';

describe('sustitutos.js', () => {
  it('80 filas, cada patrón es una expresión válida y cada acción es «quita» o «cambia» (con sustituto)', () => {
    expect(SUSTITUTOS).toHaveLength(80);
    for (const s of SUSTITUTOS) {
      expect(() => new RegExp(s.patron)).not.toThrow();
      expect(['quita', 'cambia']).toContain(s.accion);
      if (s.accion === 'cambia') expect(s.sustituto).toBeTruthy();
    }
  });
});

describe('protagonistas.js', () => {
  const l = console.log;
  console.log = () => {};
  const cat = catalogoApp();
  console.log = l;
  const redactados = [...cat.filter((d) => !d.id.startsWith('[')).map((d) => d.id), ...PLATOS_DIETA.map((p) => p.identity.id)];

  it('todo plato redactado, de dieta o de los recetarios tiene al menos un protagonista', () => {
    for (const id of redactados) {
      expect(PROTAGONISTAS[id], id).toBeTruthy();
      expect(PROTAGONISTAS[id].protagonistas.length, id).toBeGreaterThan(0);
    }
  });

  it('los de plantilla no están (su protagonista es la proteína de la tupla) y no hay ids de fuera del catálogo', () => {
    const ids = new Set(redactados);
    for (const id of Object.keys(PROTAGONISTAS)) expect(ids.has(id), id).toBe(true);
  });

  it('los platos de los recetarios que cambiaron de título casan por la fila: «Merluza a la gallega con cachelos y judías verdes»', () => {
    const merluza = cat.find((d) => d.nombre === 'Merluza a la gallega con cachelos y judías verdes');
    expect(PROTAGONISTAS[merluza.id]).toBeTruthy();
  });
});
