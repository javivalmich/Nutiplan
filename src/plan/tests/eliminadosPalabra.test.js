// Alimentos eliminados por palabra completa (encargo «quitar ingredientes», paso 1). Antes, «ajo» buscaba el
// trozo y quitaba también la «Quesadilla fitness de pollo y queso bajo en grasa» y las «patatas gajo».
import { describe, it, expect } from 'vitest';
import { eliminadoEn } from '../eliminados.js';
import { filtrarCatalogo } from '../engine2App.js';
import { catalogoApp } from '../catalogo.js';
import { PERFILES, clonar } from '../../../scripts/banco/perfiles.mjs';

describe('eliminadoEn: palabra completa, sin acentos', () => {
  it.each([
    ['Quesadilla fitness de pollo y queso bajo en grasa', 'ajo', false],
    ['Hamburguesa de ternera con patatas gajo', 'ajo', false],
    ['Pollo al ajillo con patatas nuevas', 'ajo', true],
    ['Ajo (2 dientes)', 'ajo', true],
    ['Dora los ajos laminados', 'ajo', true],
    ['Huevos fritos', 'huevo', true],
    ['Un huevo duro', 'huevos', true],
    ['Guisante', 'guisantes', true],
    ['Tomatitos cherry', 'tomate', true],
    ['Conejo encebollado', 'cebolla', true],
    ['Cebolleta picada', 'cebolla', false],
    ['Atún en conserva', 'atun', true],
    ['Atun en conserva', 'atún', true],
    ['Pimientos rojos asados', 'pimiento rojo', true],
    ['Pimiento verde', 'pimiento rojo', false],
  ])('«%s» con «%s» → %s', (texto, palabra, esperado) => {
    expect(eliminadoEn(texto, palabra)).toBe(esperado);
  });

  it('los sinónimos siguen (D-103): «frijoles» quita las alubias negras; «legumbres», las lentejas', () => {
    expect(eliminadoEn('Burrito de alubias negras', 'frijoles')).toBe(true);
    expect(eliminadoEn('Lentejas estofadas', 'legumbres')).toBe(true);
  });
});

describe('filtrarCatalogo sin ajo', { timeout: 120000 }, () => {
  const p = PERFILES.find((x) => x.id === 'omni-2174');
  const perfil = { ...clonar(p.perfil), eliminatedFoods: ['ajo'] };
  const l = console.log;
  console.log = () => {};
  const { catalogo, quitados } = filtrarCatalogo(catalogoApp(), perfil, p.kcal);
  console.log = l;
  it('la quesadilla de «queso bajo en grasa» sigue saliendo', () => {
    expect(catalogo.some((d) => d.nombre === 'Quesadilla fitness de pollo y queso bajo en grasa')).toBe(true);
  });
  it('«Pollo al ajillo con patatas nuevas» no sale', () => {
    expect(quitados.some((q) => q.nombre === 'Pollo al ajillo con patatas nuevas')).toBe(true);
  });
});
