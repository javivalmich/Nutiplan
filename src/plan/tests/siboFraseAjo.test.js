// D-125. La adaptación a SIBO quitaba la frase entera del ajo, hasta el punto,
// y perdía lo que iba detrás: el pimentón de la merluza a la gallega y de la
// caldeirada, las gambas del pad thai, el agua y la cocción de los guisos de
// plantilla… (13 platos, medido el 2026-12-17). Ahora se quita solo el trozo
// del ajo, sin sustituto (sin aceite aromatizado con ajo), y el resto de la
// frase se conserva. Estos son los 13 platos: cada paso afectado, tal como queda.
import { describe, it, expect } from 'vitest';
import { catalogoApp } from '../catalogo.js';
import { componerPlatos, filtrarCatalogo } from '../engine2App.js';
import { adaptarComidaFodmap } from '../../engine2/nutrientes/fodmap.js';

const SIBO = { intolerances: ['sibo'], eliminatedFoods: [] };
const CASOS = [
  {
    "id": "[\"caliente_clasico\",\"ternera\",\"arroz\",\"pimientos\",null,\"ajillo\",\"guisado\"]",
    "nombre": "Ternera magra guisado con ajo, perejil y guindilla con pimientos y arroz blanco",
    "sibo": true,
    "pasos": [
      {
        "original": "Trocea la ternera y dórala en una cazuela con un poco del aceite. Añade ajo, perejil y guindilla, media cebolla picada y un vaso de agua o caldo, y cuécela a fuego suave 40-45 min (15 min en olla exprés).",
        "adaptado": "Trocea la ternera y dórala en una cazuela con un poco del aceite. Añade perejil y guindilla, media cebolleta (parte verde) picada y un vaso de agua o caldo casero sin cebolla ni ajo, y cuécela a fuego suave 40-45 min (15 min en olla exprés)."
      }
    ]
  },
  {
    "id": "[\"caliente_clasico\",\"ternera\",\"patata\",\"zanahoria\",null,\"ajillo\",\"guisado\"]",
    "nombre": "Ternera con patata y zanahoria guisado",
    "sibo": true,
    "pasos": [
      {
        "original": "Trocea la ternera y dórala en una cazuela con un poco del aceite. Añade ajo, perejil y guindilla, media cebolla picada y un vaso de agua o caldo, y cuécela a fuego suave 40-45 min (15 min en olla exprés).",
        "adaptado": "Trocea la ternera y dórala en una cazuela con un poco del aceite. Añade perejil y guindilla, media cebolleta (parte verde) picada y un vaso de agua o caldo casero sin cebolla ni ajo, y cuécela a fuego suave 40-45 min (15 min en olla exprés)."
      }
    ]
  },
  {
    "id": "[\"sopa_crema\",\"bacalao\",null,\"zanahoria\",\"calabaza\",\"ajillo\",\"guisado\"]",
    "nombre": "Crema de zanahoria con bacalao fresco encima",
    "sibo": true,
    "pasos": [
      {
        "original": "Trocea el bacalao y dóralo en una cazuela con un poco del aceite. Añade ajo, perejil y guindilla, media cebolla picada y un vaso de agua o caldo, y cuécelo a fuego suave 8-10 min.",
        "adaptado": "Trocea el bacalao y dóralo en una cazuela con un poco del aceite. Añade perejil y guindilla, media cebolleta (parte verde) picada y un vaso de agua o caldo casero sin cebolla ni ajo, y cuécelo a fuego suave 8-10 min."
      }
    ]
  },
  {
    "id": "[\"caliente_clasico\",\"conejo\",\"arroz\",\"zanahoria\",null,\"ajillo\",\"guisado\"]",
    "nombre": "Conejo guisado con ajo, perejil y guindilla con zanahoria y arroz blanco",
    "sibo": true,
    "pasos": [
      {
        "original": "Trocea el conejo y dóralo en una cazuela con un poco del aceite. Añade ajo, perejil y guindilla, media cebolla picada y un vaso de agua o caldo, y cuécelo a fuego suave 35-40 min.",
        "adaptado": "Trocea el conejo y dóralo en una cazuela con un poco del aceite. Añade perejil y guindilla, media cebolleta (parte verde) picada y un vaso de agua o caldo casero sin cebolla ni ajo, y cuécelo a fuego suave 35-40 min."
      }
    ]
  },
  {
    "id": "[\"caliente_clasico\",\"cerdo\",\"arroz\",\"alcachofa\",null,\"ajillo\",\"guisado\"]",
    "nombre": "Lomo de cerdo guisado con ajo, perejil y guindilla con alcachofas y arroz blanco",
    "sibo": false,
    "pasos": [
      {
        "original": "Trocea el lomo y dóralo en una cazuela con un poco del aceite. Añade ajo, perejil y guindilla, media cebolla picada y un vaso de agua o caldo, y cuécelo a fuego suave 30 min.",
        "adaptado": "Trocea el lomo y dóralo en una cazuela con un poco del aceite. Añade perejil y guindilla, media cebolleta (parte verde) picada y un vaso de agua o caldo casero sin cebolla ni ajo, y cuécelo a fuego suave 30 min."
      }
    ]
  },
  {
    "id": "paella_gambas_verduras",
    "nombre": "Paella de gambas y verduras",
    "sibo": true,
    "pasos": [
      {
        "original": "Sofríe ajo y pimiento en AOVE 5 min.",
        "adaptado": "Sofríe pimiento en AOVE 5 min."
      }
    ]
  },
  {
    "id": "gnocchi_sorrentina",
    "nombre": "Gnocchi alla sorrentina",
    "sibo": true,
    "pasos": [
      {
        "original": "Sofríe ajo en AOVE, añade tomate y albahaca, cocina 15 min hasta espesar.",
        "adaptado": "Calienta el AOVE, añade tomate y albahaca, cocina 15 min hasta espesar."
      }
    ]
  },
  {
    "id": "pad_thai_gambas",
    "nombre": "Pad thai con gambas",
    "sibo": true,
    "pasos": [
      {
        "original": "Saltea ajo y gambas en wok 2 min. Reserva.",
        "adaptado": "Saltea gambas en wok 2 min. Reserva."
      }
    ]
  },
  {
    "id": "wok_verduras_pollo",
    "nombre": "Wok de verduras con pollo y arroz",
    "sibo": true,
    "pasos": [
      {
        "original": "Saltea ajo y jengibre 30 seg. Añade verduras y saltea 4 min a fuego fuerte.",
        "adaptado": "Saltea jengibre 30 seg. Añade verduras y saltea 4 min a fuego fuerte."
      }
    ]
  },
  {
    "id": "rec_merluza_a_la_gallega_con_cachelos",
    "nombre": "Merluza a la gallega con cachelos y judías verdes",
    "sibo": true,
    "pasos": [
      {
        "original": "Dora el ajo laminado en el aceite, aparta del fuego y añade el pimentón (la ajada).",
        "adaptado": "Calienta el aceite, aparta del fuego y añade el pimentón."
      }
    ]
  },
  {
    "id": "rec_alubias_blancas_estofadas_con_verduras",
    "nombre": "Alubias blancas estofadas con verduras",
    "sibo": false,
    "pasos": [
      {
        "original": "Dora el ajo en el aceite, aparta, añade el pimentón y échalo a la olla. Reposa 10 min.",
        "adaptado": "Calienta el aceite, aparta, añade el pimentón y échalo a la olla. Reposa 10 min."
      }
    ]
  },
  {
    "id": "rec_revuelto_de_espinacas_y_gambas",
    "nombre": "Revuelto de espinacas y gambas",
    "sibo": true,
    "pasos": [
      {
        "original": "Saltea el ajo y las gambas 1 min.",
        "adaptado": "Saltea las gambas 1 min."
      }
    ]
  },
  {
    "id": "rec_caldeirada_de_pescado",
    "nombre": "Caldeirada de pescado",
    "sibo": true,
    "pasos": [
      {
        "original": "Dora el ajo laminado en el aceite, aparta del fuego y añade el pimentón (la ajada).",
        "adaptado": "Calienta el aceite, aparta del fuego y añade el pimentón."
      }
    ]
  }
];

// Palabras que pueden desaparecer de un paso: el ajo y lo que solo describe el ajo.
// «Caldo casero sin cebolla ni ajo» y «mayonesa sin ajo» (D-128) no llevan ajo.
const sinDecirSin = (t) => t.replace(/sin (cebolla ni )?ajo\b/gi, ' ');
const DEL_AJO = new Set(['ajo', 'ajos', 'laminado', 'picado', 'machacado', 'ajada', 'dora', 'sofríe', 'saltea', 'pocha', 'añade', 'echa', 'que', 'sin', 'hasta', 'dorado', 'dore', 'la', 'el', 'los', 'las', 'en', 'y', 'cebolla']);
const palabras = (s) => s.toLowerCase().match(/[a-záéíóúñü]+/g) || [];

describe('SIBO: de la frase del ajo solo se quita el ajo (13 platos)', () => {
  const cat = catalogoApp();
  const porId = new Map(cat.map((d) => [d.id, d]));
  const compuestos = componerPlatos(cat, {}, 2000);
  const ofrecidos = new Set(filtrarCatalogo(cat, SIBO, 2000, {}).catalogo.map((d) => d.id));

  it('son 13 y 11 se ofrecen con SIBO', () => {
    expect(CASOS).toHaveLength(13);
    expect(CASOS.filter((c) => ofrecidos.has(c.id)).map((c) => c.nombre)).toEqual(CASOS.filter((c) => c.sibo).map((c) => c.nombre));
    expect(CASOS.filter((c) => c.sibo)).toHaveLength(11);
  });

  describe.each(CASOS)('$nombre', (caso) => {
    const m = compuestos.get(caso.id);
    const a = adaptarComidaFodmap(m);

    it('el paso queda como se espera', () => {
      expect(porId.has(caso.id)).toBe(true);
      for (const p of caso.pasos) {
        const i = m.recipe.indexOf(p.original);
        expect(i, p.original).toBeGreaterThanOrEqual(0);
        expect(a.recipe[i]).toBe(p.adaptado);
      }
    });

    it('conserva todas las palabras menos las del ajo, y no nombra el ajo ni el aceite aromatizado', () => {
      for (const p of caso.pasos) {
        const quedan = new Set(palabras(p.adaptado));
        const perdidas = palabras(p.original).filter((w) => !DEL_AJO.has(w) && !quedan.has(w));
        expect(perdidas, p.original).toEqual([]);
      }
      const todo = [a.title, a.p1, a.p2, ...a.shopping, ...a.recipe.filter((x) => typeof x === 'string')].join(' · ');
      expect(sinDecirSin(todo)).not.toMatch(/\bajos?\b|ajillo|aromatizado|aceite de ajo/i);
    });
  });
});
