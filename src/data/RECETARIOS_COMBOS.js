/* ────────────────────────────────────────────────────────────────
 * RECETARIOS_COMBOS.js — platos de los recetarios, lote 1 (2026-12-16)
 * ────────────────────────────────────────────────────────────────
 * GENERADO por scripts/recetarios/generar.mjs a partir de
 * scripts/recetarios/platos-nuevos.json. No editar a mano: se cambia el
 * generador o la hoja y se vuelve a generar.
 *
 * Forma de FREEFORM_COMBOS.js v3.2 (lo que la app sabe componer) más:
 *   - engine2: la ficha de engine2 (schema.js), como en PLATOS_DIETA.js.
 *   - grupo: grupo de variantes (GRUPOS_VARIANTES.js), si tiene.
 *   - identity.verdura: ejes de verdura (verduraVocabulary.json).
 *   - recetarios: de dónde sale (fila de la hoja, fuente, relación) y qué
 *     campos son provisionales (sin precedente en el catálogo).
 * La compra es de una ración de unas 2000 kcal; engine2 la ajusta a cada
 * persona (D-100). Los nutrientes salen de la tabla (composicion.js).
 * satietyScore, digestiveLoad y energyDensity son provisionales: engine2 no
 * los lee para decidir.
 * ──────────────────────────────────────────────────────────────── */

const congelar = (o) => { if (o && typeof o === 'object') { Object.values(o).forEach(congelar); Object.freeze(o); } return o; };

export const RECETARIOS_COMBOS = congelar([
  {
    "freeForm": true,
    "recetarios": {
      "fila": 2,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_potaje_de_garbanzos_con_espinacas_y_bacalao",
      "title": "Potaje de garbanzos con espinacas y bacalao",
      "emoji": "🥘",
      "protein": "garbanzos",
      "proteinType": "legumbre",
      "plateType": "legumbre",
      "tags": [
        "recetarios",
        "legumbre"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "espinacas",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 458,
      "baseP": 33,
      "baseF": 17,
      "baseC": 34,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "garbanzos",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Garbanzos cocidos (200g) · Bacalao desalado (80g) · Espinacas frescas (100g)",
      "p2": "Cebolla (50g) · Tomate (50g) · AOVE (10ml)",
      "shopping": [
        "Garbanzos cocidos (200g)",
        "Bacalao desalado (80g)",
        "Espinacas frescas (100g)",
        "Cebolla (50g)",
        "Tomate (50g)",
        "Ajo (1 diente)",
        "Pimentón dulce (1 cdita)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Sofríe la cebolla y el ajo; añade el tomate y el pimentón.",
        "Echa los garbanzos y 400 ml de agua o caldo; 10 min. (En seco: remojo de 12 h y cocción de 90 min, o 20 min en olla rápida).",
        "Añade las espinacas y el bacalao en trozos; 8 min más.",
        "Sirve con el huevo duro picado por encima.",
        "Los garbanzos pueden ser de bote (un bote pequeño escurrido) o 80 g en seco, remojados y cocidos.",
        "Opcional: huevo, 1."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": true,
      "leftoverQuality": "alta",
      "shelfLifeDays": 3,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "legumbre"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 3,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_judias_pintas_con_arroz",
      "title": "Judías pintas con arroz",
      "emoji": "🫘",
      "protein": "alubias",
      "proteinType": "legumbre",
      "plateType": "legumbre",
      "tags": [
        "recetarios",
        "legumbre"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 416,
      "baseP": 19,
      "baseF": 11,
      "baseC": 60,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "alubias",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 100,
      "familiar": true
    },
    "content": {
      "p1": "Alubias pintas (70g) · Arroz (30g) · Cebolla (50g)",
      "p2": "Pimiento verde (30g) · Tomate (40g) · AOVE (10ml)",
      "shopping": [
        "Alubias pintas (70g)",
        "Arroz (30g)",
        "Cebolla (50g)",
        "Pimiento verde (30g)",
        "Tomate (40g)",
        "Ajo (1 diente)",
        "Pimentón dulce (½ cdita)",
        "Laurel (1 hoja)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Cuece las alubias remojadas con laurel y media cebolla, 60–80 min (20 en olla rápida).",
        "Haz un sofrito con el resto de la cebolla, el pimiento, el ajo, el tomate y el pimentón.",
        "Junta el sofrito con las alubias y su caldo, añade el arroz y cuece 18 min.",
        "Reposa 5 min antes de servir: debe quedar caldoso.",
        "En vez de alubias secas pueden usarse 190 g de alubias pintas cocidas de bote."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "alta",
      "shelfLifeDays": 3,
      "energiaCocina": "alto",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "legumbre"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 6,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_redondo_de_ternera_en_su_salsa_con_arroz_blanco",
    "identity": {
      "id": "rec_redondo_de_ternera_en_su_salsa_con_arroz_blanco",
      "title": "Redondo de ternera en su salsa con arroz blanco",
      "emoji": "🥩",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "en_salsa",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "zanahoria"
      ]
    },
    "nutrition": {
      "baseKcal": 463,
      "baseP": 33,
      "baseF": 14,
      "baseC": 50,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "ternera",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 80,
      "familiar": true
    },
    "content": {
      "p1": "Redondo de ternera (140g) · Cebolla (50g) · Zanahoria (60g)",
      "p2": "Arroz (50g) · AOVE (10ml)",
      "shopping": [
        "Redondo de ternera (140g)",
        "Cebolla (50g)",
        "Zanahoria (60g)",
        "Ajo (1 diente)",
        "Vino blanco (30ml)",
        "Caldo (100ml)",
        "Arroz (50g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Ata la pieza y dórala entera por todos lados.",
        "Añade la cebolla, la zanahoria y el ajo en trozos y rehoga 5 min.",
        "Echa el vino, el caldo y cuece tapado 60 min a fuego suave, dándole la vuelta.",
        "Tritura la salsa, filetea la carne fría y sírvela con la salsa caliente y arroz blanco.",
        "El redondo se guisa en pieza entera (unos 700 g) y se sirve en filetes, 140 g por ración."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "alto",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "en_salsa"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 8,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (pan rallado sin gluten)",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_albondigas_de_ternera_en_salsa_con_arroz",
      "title": "Albóndigas de ternera en salsa con arroz",
      "emoji": "🧆",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "en_salsa",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "zanahoria",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 535,
      "baseP": 35,
      "baseF": 17,
      "baseC": 59,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "ternera",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 40,
      "familiar": true
    },
    "content": {
      "p1": "Carne picada de ternera magra (120g) · Huevo (½) · Pan rallado (10g)",
      "p2": "Cebolla (50g) · Zanahoria (40g) · Tomate triturado (100g) · Arroz (50g) · AOVE (10ml)",
      "shopping": [
        "Carne picada de ternera magra (120g)",
        "Huevo (½)",
        "Pan rallado (10g)",
        "Ajo y perejil",
        "Cebolla (50g)",
        "Zanahoria (40g)",
        "Tomate triturado (100g)",
        "Vino blanco (20ml)",
        "Arroz (50g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Amasa la carne con el huevo, el pan rallado, el ajo y el perejil; forma bolitas.",
        "Dóralas poco en la sartén (o 10 min en horno a 200 °C).",
        "Haz la salsa: cebolla y zanahoria pochadas, vino, tomate; 10 min.",
        "Cuece las albóndigas en la salsa 15 min y sírvelas con arroz blanco."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "en_salsa"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 9,
      "fuente": [
        "Menús",
        "Rosiña",
        "Cunqueiro (187, 188)"
      ],
      "relacion": "Nuevo (la versión de soja del catálogo solo sale a vegetarianos y veganos)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_pimientos_rellenos_de_carne_y_arroz",
    "identity": {
      "id": "rec_pimientos_rellenos_de_carne_y_arroz",
      "title": "Pimientos rellenos de carne y arroz",
      "emoji": "🫑",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "relleno",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "pimientos",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 434,
      "baseP": 28,
      "baseF": 15,
      "baseC": 46,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "ternera",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 60,
      "familiar": true
    },
    "content": {
      "p1": "Pimientos rojos (2 medianos, 300g) · Carne picada de ternera (100g) · Arroz (30g)",
      "p2": "Cebolla (40g) · Tomate triturado (80g) · AOVE (10ml)",
      "shopping": [
        "Pimientos rojos (2 medianos, 300g)",
        "Carne picada de ternera (100g)",
        "Arroz (30g)",
        "Cebolla (40g)",
        "Tomate triturado (80g)",
        "Ajo (1 diente)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Corta la tapa de los pimientos y vacíalos.",
        "Sofríe la cebolla y el ajo, añade la carne y el tomate; mezcla con el arroz crudo.",
        "Rellena los pimientos hasta ¾ y tápalos con su tapa.",
        "Hornea a 180 °C 45–50 min, regando con su jugo."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "relleno"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 12,
      "fuente": [
        "Menús",
        "Cunqueiro (434, picadillo de ternera)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_pastel_de_carne_picada_y_pure_de_patata",
      "title": "Pastel de carne picada y puré de patata",
      "emoji": "🥧",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "gratinado",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": true,
      "verdura": [
        "zanahoria",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 488,
      "baseP": 37,
      "baseF": 20,
      "baseC": 41,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "ternera",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 45,
      "familiar": true
    },
    "content": {
      "p1": "Carne picada de ternera (110g) · Patata (200g) · Leche semidesnatada (40ml)",
      "p2": "Cebolla (40g) · Zanahoria (40g) · Tomate triturado (60g) · Huevo duro (½) · Queso rallado (10g) · AOVE (10ml)",
      "shopping": [
        "Carne picada de ternera (110g)",
        "Patata (200g)",
        "Leche semidesnatada (40ml)",
        "Cebolla (40g)",
        "Zanahoria (40g)",
        "Tomate triturado (60g)",
        "Huevo duro (½)",
        "Queso rallado (10g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Cuece la patata y haz un puré con la leche.",
        "Sofríe la cebolla y la zanahoria, añade la carne y el tomate; 10 min.",
        "En una fuente, pon la carne, el huevo duro picado, el puré encima y el queso.",
        "Gratina 10 min."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "media",
      "shelfLifeDays": 3,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "gratinado"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 20,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (sin pan)",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_huevos_a_la_flamenca",
      "title": "Huevos a la flamenca",
      "emoji": "🍳",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "huevo_plancha",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "tomate",
        "pimientos",
        "esparragos",
        "judias"
      ]
    },
    "nutrition": {
      "baseKcal": 472,
      "baseP": 28,
      "baseF": 27,
      "baseC": 29,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "huevo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 25,
      "familiar": true
    },
    "content": {
      "p1": "Huevos (2) · Tomate triturado (150g) · Pimiento rojo (40g)",
      "p2": "Cebolla (40g) · Jamón serrano (20g) · Espárragos (2) · Judías verdes (40g) · Pan (30g) · AOVE (10ml)",
      "shopping": [
        "Huevos (2)",
        "Tomate triturado (150g)",
        "Pimiento rojo (40g)",
        "Cebolla (40g)",
        "Jamón serrano (20g)",
        "Espárragos (2)",
        "Judías verdes (40g)",
        "Pan (30g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Haz un sofrito de cebolla y pimiento; añade el tomate y la judía; 10 min.",
        "Ponlo en una cazuelita, casca los huevos encima y reparte el jamón y los espárragos.",
        "Hornea a 200 °C 8–10 min, hasta que cuaje la clara."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "huevo_plancha"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 21,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (sin pan)",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_huevos_en_cazuelita_con_tomate_y_jamon",
      "title": "Huevos en cazuelita con tomate y jamón",
      "emoji": "🍳",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "huevo_plancha",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": true,
      "verdura": [
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 373,
      "baseP": 27,
      "baseF": 20,
      "baseC": 21,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "huevo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 15,
      "familiar": true
    },
    "content": {
      "p1": "Huevos (2) · Tomate frito casero (120g) · Jamón serrano (20g)",
      "p2": "Queso rallado (10g) · Pan (30g)",
      "shopping": [
        "Huevos (2)",
        "Tomate frito casero (120g)",
        "Jamón serrano (20g)",
        "Queso rallado (10g)",
        "Pan (30g)"
      ],
      "recipe": [
        "Pon el tomate en una cazuelita de barro y casca los huevos encima.",
        "Reparte el jamón y el queso.",
        "Hornea a 200 °C 8–10 min."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "huevo_plancha"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 24,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_tortilla_de_atun_en_escabeche_con_ensalada_de_tomate",
    "identity": {
      "id": "rec_tortilla_de_atun_en_escabeche_con_ensalada_de_tomate",
      "title": "Tortilla de atún en escabeche con ensalada de tomate",
      "emoji": "🍳",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "tortilla",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 285,
      "baseP": 27,
      "baseF": 17,
      "baseC": 7,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "huevo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 15,
      "familiar": true
    },
    "content": {
      "p1": "Huevos (2) · Atún en escabeche escurrido (50g) · Cebolla (30g)",
      "p2": "Tomate (150g) · AOVE (5ml)",
      "shopping": [
        "Huevos (2)",
        "Atún en escabeche escurrido (50g)",
        "Cebolla (30g)",
        "Tomate (150g)",
        "AOVE (5ml)"
      ],
      "recipe": [
        "Pocha la cebolla.",
        "Mézclala con los huevos batidos y el atún desmigado.",
        "Cuaja la tortilla y sírvela con el tomate aliñado."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "tortilla"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 27,
      "fuente": [
        "Menús",
        "Rosiña (bonito con pimientos)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (verano)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_bonito_con_tomate_y_cebolla",
      "title": "Bonito con tomate y cebolla",
      "emoji": "🐟",
      "protein": "bonito",
      "proteinType": "pescado",
      "plateType": "en_salsa",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "tomate",
        "pimientos"
      ]
    },
    "nutrition": {
      "baseKcal": 539,
      "baseP": 41,
      "baseF": 16,
      "baseC": 57,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "bonito",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C",
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Bonito fresco (150g) · Tomate triturado (150g) · Cebolla (80g)",
      "p2": "Pimiento verde (40g) · Arroz (50g) · AOVE (10ml)",
      "shopping": [
        "Bonito fresco (150g)",
        "Tomate triturado (150g)",
        "Cebolla (80g)",
        "Pimiento verde (40g)",
        "Ajo (1 diente)",
        "Arroz (50g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Pocha la cebolla, el pimiento y el ajo, 12 min.",
        "Añade el tomate y cuece 15 min.",
        "Echa el bonito en tacos y apaga a los 3 min: que no se seque.",
        "En vez de arroz puede acompañarse con 40 g de pan sin gluten."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "en_salsa"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 28,
      "fuente": [
        "Rosiña"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_lubina_al_horno_con_puerros",
      "title": "Lubina al horno con puerros",
      "emoji": "🐟",
      "protein": "lubina",
      "proteinType": "pescado",
      "plateType": "pescado_horno",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "cebolla"
      ]
    },
    "nutrition": {
      "baseKcal": 320,
      "baseP": 31,
      "baseF": 11,
      "baseC": 23,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "lubina",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Lubina en lomos (150g) · Puerro (150g) · Patata (100g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Lubina en lomos (150g)",
        "Puerro (150g)",
        "Patata (100g)",
        "Vino blanco (30ml)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Pocha el puerro en rodajas 10 min.",
        "Hornea la patata en láminas a 200 °C 15 min.",
        "Pon el puerro y la lubina encima, riega con el vino y hornea 10 min más."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "pescado_horno"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 35,
      "fuente": [
        "Cunqueiro (19)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (verano)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_ensalada_de_patata_y_mejillones",
      "title": "Ensalada de patata y mejillones",
      "emoji": "🥗",
      "protein": "mejillones",
      "proteinType": "marisco",
      "plateType": "ensalada",
      "tags": [
        "recetarios",
        "marisco"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "pimientos"
      ]
    },
    "nutrition": {
      "baseKcal": 306,
      "baseP": 16,
      "baseF": 12,
      "baseC": 34,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "mejillones",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Patata (200g) · Mejillones (500g con concha, unos 100g limpios) · Cebolleta (30g)",
      "p2": "Pimiento rojo (40g) · AOVE (10ml)",
      "shopping": [
        "Patata (200g)",
        "Mejillones (500g con concha, unos 100g limpios)",
        "Cebolleta (30g)",
        "Pimiento rojo (40g)",
        "Perejil",
        "AOVE (10ml)",
        "Vinagre (1 cdita)"
      ],
      "recipe": [
        "Abre los mejillones al vapor y quítales la concha.",
        "Cuece las patatas, pélalas y córtalas en dados.",
        "Mezcla con la cebolleta y el pimiento picados y aliña."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "frio",
      "plateType": "ensalada"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 45,
      "fuente": [
        "Menús",
        "Rosiña (conejo en vino tinto)",
        "Cunqueiro (356–358)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_conejo_guisado_con_almendras_y_patatas",
    "identity": {
      "id": "rec_conejo_guisado_con_almendras_y_patatas",
      "title": "Conejo guisado con almendras y patatas",
      "emoji": "🍲",
      "protein": "conejo",
      "proteinType": "carne",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 550,
      "baseP": 48,
      "baseF": 27,
      "baseC": 28,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "conejo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 55,
      "familiar": true
    },
    "content": {
      "p1": "Conejo troceado (200g con hueso) · Almendras tostadas (10g) · Cebolla (50g)",
      "p2": "Tomate (50g) · Aceitunas verdes (15g) · Patata (150g) · AOVE (10ml)",
      "shopping": [
        "Conejo troceado (200g con hueso)",
        "Almendras tostadas (10g)",
        "Ajo (1 diente)",
        "Cebolla (50g)",
        "Tomate (50g)",
        "Vino blanco (40ml)",
        "Aceitunas verdes (15g)",
        "Patata (150g)",
        "Laurel (1 hoja)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el conejo salpimentado y apártalo.",
        "Sofríe la cebolla y el tomate; vuelve el conejo y añade el vino.",
        "Maja las almendras con el ajo y un poco de agua; échalo con agua que cubra y el laurel.",
        "Cuece 35 min; añade la patata y las aceitunas los últimos 20 min."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "guiso"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 46,
      "fuente": [
        "Menús",
        "Cunqueiro (445, 447)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_pollo_asado_al_limon_con_patatas",
      "title": "Pollo asado al limón con patatas y verduras",
      "emoji": "🍗",
      "protein": "pollo",
      "proteinType": "ave",
      "plateType": "asado",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "pimientos",
        "calabacin"
      ]
    },
    "nutrition": {
      "baseKcal": 451,
      "baseP": 45,
      "baseF": 17,
      "baseC": 30,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "pollo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 55,
      "familiar": true
    },
    "content": {
      "p1": "Muslo de pollo (200g con hueso) · Patata (150g) · Pimiento rojo (60g)",
      "p2": "Calabacín (80g) · Cebolla (50g) · AOVE (10ml)",
      "shopping": [
        "Muslo de pollo (200g con hueso)",
        "Limón (½)",
        "Patata (150g)",
        "Pimiento rojo (60g)",
        "Calabacín (80g)",
        "Cebolla (50g)",
        "Romero o tomillo (1 pizca)",
        "Vino blanco (30ml)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Marina el pollo con el zumo de limón, las hierbas y sal 15 min.",
        "Pon en la bandeja la patata y la cebolla en rodajas, el pimiento rojo en tiras y el calabacín en rodajas, y el pollo encima.",
        "Riega con el vino y hornea a 200 °C 45 min, regando a mitad."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "asado"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 47,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (fin de semana)"
    },
    "grupo": "grupo_paella_de_pollo_y_verduras",
    "identity": {
      "id": "rec_paella_de_pollo_y_verduras",
      "title": "Paella de pollo y verduras",
      "emoji": "🥘",
      "protein": "pollo",
      "proteinType": "ave",
      "plateType": "arroz_plato",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "judias",
        "pimientos",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 565,
      "baseP": 32,
      "baseF": 15,
      "baseC": 75,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "pollo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 45,
      "familiar": true
    },
    "content": {
      "p1": "Arroz bomba (80g) · Muslo de pollo troceado (120g) · Judías verdes planas (50g)",
      "p2": "Pimiento rojo (40g) · Tomate rallado (50g) · AOVE (10ml)",
      "shopping": [
        "Arroz bomba (80g)",
        "Muslo de pollo troceado (120g)",
        "Judías verdes planas (50g)",
        "Pimiento rojo (40g)",
        "Tomate rallado (50g)",
        "Pimentón dulce (½ cdita)",
        "Azafrán (unas hebras)",
        "Caldo (250ml)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el pollo en la paellera; añade la judía y el pimiento.",
        "Sofríe el tomate y el pimentón.",
        "Echa el caldo caliente con el azafrán; cuando hierva, reparte el arroz.",
        "10 min a fuego fuerte y 8 a fuego suave, sin remover. Reposa 5 min."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "media",
      "shelfLifeDays": 3,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "arroz_plato"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 48,
      "fuente": [
        "Rosiña",
        "Cunqueiro (252, 260–262; ajada 487)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_merluza_a_la_gallega_con_cachelos",
    "identity": {
      "id": "rec_merluza_a_la_gallega_con_cachelos",
      "title": "Merluza a la gallega con cachelos y judías verdes",
      "emoji": "🐟",
      "protein": "merluza",
      "proteinType": "pescado",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "judias"
      ]
    },
    "nutrition": {
      "baseKcal": 414,
      "baseP": 34,
      "baseF": 15,
      "baseC": 36,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "merluza",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Merluza, rodajas (160g) · Patata (200g) · Judías verdes (100g)",
      "p2": "Cebolla (40g) · AOVE (12ml)",
      "shopping": [
        "Merluza, rodajas (160g)",
        "Patata (200g)",
        "Judías verdes (100g)",
        "Cebolla (40g)",
        "Ajo (1 diente)",
        "Pimentón dulce (1 cdita)",
        "Laurel (1 hoja)",
        "AOVE (12ml)"
      ],
      "recipe": [
        "Cuece la patata en rodajas gruesas con la cebolla y el laurel, 15 min; a los 5 min, añade las judías verdes troceadas.",
        "Añade la merluza y cuece 5–6 min más; escurre.",
        "Dora el ajo laminado en el aceite, aparta del fuego y añade el pimentón (la ajada).",
        "Riega el pescado y las patatas con la ajada."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "guiso"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 50,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo (la pechuga salteada con champiñones del catálogo es en seco, sin salsa)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_pollo_en_salsa_de_champinones_con_arroz",
      "title": "Pollo en salsa de champiñones con arroz",
      "emoji": "🍄",
      "protein": "pollo",
      "proteinType": "ave",
      "plateType": "en_salsa",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": true,
      "verdura": [
        "champiñones"
      ]
    },
    "nutrition": {
      "baseKcal": 469,
      "baseP": 39,
      "baseF": 12,
      "baseC": 51,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "pollo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C",
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Pechuga de pollo (140g) · Champiñones (150g) · Cebolla (40g)",
      "p2": "Arroz (50g) · AOVE (10ml)",
      "shopping": [
        "Pechuga de pollo (140g)",
        "Champiñones (150g)",
        "Cebolla (40g)",
        "Vino blanco (30ml)",
        "Caldo (60ml)",
        "Arroz (50g)",
        "Perejil",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora la pechuga en tacos y apártala.",
        "Saltea la cebolla y los champiñones laminados 8 min.",
        "Echa el vino, el caldo y la leche; vuelve el pollo y cuece 8 min.",
        "Sirve con arroz y perejil.",
        "Opcional: leche evaporada, 20 ml."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "alta",
      "shelfLifeDays": 3,
      "energiaCocina": "bajo",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "en_salsa"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 51,
      "fuente": [
        "Menús",
        "Rosiña",
        "Cunqueiro (165, 166)"
      ],
      "relacion": "Variante de «Lentejas con pimentón con zanahoria»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_lentejas_con_pimenton_con_zanahoria",
    "identity": {
      "id": "rec_lentejas_estofadas_con_verduras",
      "title": "Lentejas estofadas con verduras",
      "emoji": "🥣",
      "protein": "lentejas",
      "proteinType": "legumbre",
      "plateType": "legumbre",
      "tags": [
        "recetarios",
        "legumbre"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "zanahoria",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 452,
      "baseP": 24,
      "baseF": 11,
      "baseC": 64,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "lentejas",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 50,
      "familiar": true
    },
    "content": {
      "p1": "Lentejas pardinas (80g) · Patata (100g) · Zanahoria (60g)",
      "p2": "Cebolla (50g) · Pimiento verde (30g) · Tomate maduro (50g) · AOVE (10ml)",
      "shopping": [
        "Lentejas pardinas (80g)",
        "Patata (100g)",
        "Zanahoria (60g)",
        "Cebolla (50g)",
        "Pimiento verde (30g)",
        "Tomate maduro (50g)",
        "Ajo (1 diente)",
        "Pimentón dulce (1 cdita)",
        "Laurel (1 hoja)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Sofríe la cebolla, el pimiento y el ajo picados en el aceite, 8 min.",
        "Añade el tomate rallado y el pimentón; 2 min.",
        "Echa las lentejas lavadas, la zanahoria en rodajas, el laurel y agua fría que las cubra el doble; 25 min a fuego suave.",
        "Añade la patata chascada y cuece 15 min más, hasta que espese el caldo."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "alta",
      "shelfLifeDays": 3,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "legumbre"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 52,
      "fuente": [
        "Menús",
        "Rosiña (pucheiro de judías)",
        "Cunqueiro (160)"
      ],
      "relacion": "Variante de «Alubias blancas al ajillo con pimientos»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_alubias_blancas_al_ajillo_con_pimientos",
    "identity": {
      "id": "rec_alubias_blancas_estofadas_con_verduras",
      "title": "Alubias blancas estofadas con verduras",
      "emoji": "🫘",
      "protein": "alubias",
      "proteinType": "legumbre",
      "plateType": "legumbre",
      "tags": [
        "recetarios",
        "legumbre"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "zanahoria",
        "pimientos"
      ]
    },
    "nutrition": {
      "baseKcal": 350,
      "baseP": 20,
      "baseF": 11,
      "baseC": 43,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "alubias",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 90,
      "familiar": true
    },
    "content": {
      "p1": "Alubias blancas (80g) · Zanahoria (50g) · Puerro (50g)",
      "p2": "Pimiento rojo (40g) · Cebolla (40g) · AOVE (10ml)",
      "shopping": [
        "Alubias blancas (80g)",
        "Zanahoria (50g)",
        "Puerro (50g)",
        "Pimiento rojo (40g)",
        "Cebolla (40g)",
        "Ajo (1 diente)",
        "Pimentón dulce (½ cdita)",
        "Laurel (1 hoja)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Deja las alubias en remojo 12 h.",
        "Ponlas en agua fría con las verduras en trozos grandes y el laurel; cuece 60–90 min a fuego suave (20 min en olla rápida), cortando el hervor con un chorrito de agua fría dos veces.",
        "Saca las verduras, tritúralas y devuélvelas para espesar.",
        "Dora el ajo en el aceite, aparta, añade el pimentón y échalo a la olla. Reposa 10 min.",
        "En vez de alubias secas pueden usarse 220 g de alubias blancas cocidas de bote."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": true,
      "leftoverQuality": "alta",
      "shelfLifeDays": 3,
      "energiaCocina": "alto",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "legumbre"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 53,
      "fuente": [
        "Menús"
      ],
      "relacion": "Variante de «Ensalada griega con garbanzos y queso feta»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (verano)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_ensalada_griega_con_garbanzos_y_queso_feta",
    "identity": {
      "id": "rec_ensalada_de_garbanzos_alinados",
      "title": "Ensalada de garbanzos aliñados",
      "emoji": "🥗",
      "protein": "garbanzos",
      "proteinType": "legumbre",
      "plateType": "ensalada",
      "tags": [
        "recetarios",
        "legumbre"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "tomate",
        "pimientos"
      ]
    },
    "nutrition": {
      "baseKcal": 465,
      "baseP": 23,
      "baseF": 21,
      "baseC": 35,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "garbanzos",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 20,
      "familiar": true
    },
    "content": {
      "p1": "Garbanzos cocidos (200g) · Huevo (1) · Tomate (100g)",
      "p2": "Pimiento verde (40g) · Cebolleta (30g) · AOVE (10ml)",
      "shopping": [
        "Garbanzos cocidos (200g)",
        "Huevo (1)",
        "Tomate (100g)",
        "Pimiento verde (40g)",
        "Cebolleta (30g)",
        "Perejil",
        "AOVE (10ml)",
        "Vinagre de Jerez (1 cdita)"
      ],
      "recipe": [
        "Escurre y enjuaga los garbanzos.",
        "Cuece el huevo 10 min y pícalo.",
        "Pica el tomate, el pimiento y la cebolleta en dados pequeños.",
        "Mezcla todo, aliña y deja 15 min en la nevera antes de comer.",
        "Opcional: atún al natural, 50 g (1 lata pequeña,."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "frio",
      "plateType": "ensalada"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 56,
      "fuente": [
        "Menús"
      ],
      "relacion": "Variante de «Huevos a la plancha con ajo, perejil y guindilla con espárragos»",
      "sinGluten": "Adaptable (sin pan)",
      "frecuencia": "Semanal (primavera)"
    },
    "grupo": "grupo_huevos_a_la_plancha_con_ajo_perejil_y_guindilla_con_esparragos",
    "identity": {
      "id": "rec_huevos_escalfados_con_esparragos_trigueros",
      "title": "Huevos escalfados con espárragos trigueros",
      "emoji": "🍳",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "huevo_plancha",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "esparragos"
      ]
    },
    "nutrition": {
      "baseKcal": 336,
      "baseP": 22,
      "baseF": 18,
      "baseC": 21,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "huevo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 15,
      "familiar": true
    },
    "content": {
      "p1": "Huevos (2) · Espárragos trigueros (150g) · Pan integral (40g)",
      "p2": "AOVE (5ml)",
      "shopping": [
        "Huevos (2)",
        "Espárragos trigueros (150g)",
        "Pan integral (40g)",
        "AOVE (5ml)",
        "Vinagre (1 chorrito)"
      ],
      "recipe": [
        "Haz los espárragos a la plancha con sal.",
        "Escalfa los huevos 3 min en agua con vinagre, sin que llegue a hervir fuerte.",
        "Sirve los huevos sobre los espárragos con el jamón y el pan tostado.",
        "Opcional: jamón serrano, 15 g."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "huevo_plancha"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 57,
      "fuente": [
        "Menús"
      ],
      "relacion": "Variante de «Huevos revuelto con ajo, perejil y guindilla con espinacas»",
      "sinGluten": "Adaptable (sin pan)",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_huevos_revuelto_con_ajo_perejil_y_guindilla_con_espinacas",
    "identity": {
      "id": "rec_revuelto_de_espinacas_y_gambas",
      "title": "Revuelto de espinacas y gambas",
      "emoji": "🍳",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "huevo_plancha",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "espinacas"
      ]
    },
    "nutrition": {
      "baseKcal": 397,
      "baseP": 31,
      "baseF": 24,
      "baseC": 16,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "huevo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 15,
      "familiar": true
    },
    "content": {
      "p1": "Huevos (2) · Gambas peladas (60g) · Espinacas frescas (150g)",
      "p2": "Pan (30g) · AOVE (10ml)",
      "shopping": [
        "Huevos (2)",
        "Gambas peladas (60g)",
        "Espinacas frescas (150g)",
        "Ajo (1 diente)",
        "Pan (30g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Saltea el ajo y las gambas 1 min.",
        "Añade las espinacas y deja que reduzcan.",
        "Echa los huevos batidos y cuaja a fuego suave removiendo."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "huevo_plancha"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 58,
      "fuente": [
        "Menús",
        "Cunqueiro (244)"
      ],
      "relacion": "Variante de «Bacalao fresco al horno con ajo, perejil y guindilla con pimientos»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_bacalao_fresco_al_horno_con_ajo_perejil_y_guindilla_con_pimientos",
    "identity": {
      "id": "rec_bacalao_con_pimientos_y_tomate",
      "title": "Bacalao con pimientos y tomate",
      "emoji": "🐟",
      "protein": "bacalao",
      "proteinType": "pescado",
      "plateType": "en_salsa",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "pimientos",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 415,
      "baseP": 36,
      "baseF": 14,
      "baseC": 36,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "bacalao",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C",
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Bacalao desalado (150g) · Pimiento rojo (80g) · Pimiento verde (50g)",
      "p2": "Cebolla (60g) · Tomate triturado (150g) · Patata (120g) · AOVE (12ml)",
      "shopping": [
        "Bacalao desalado (150g)",
        "Pimiento rojo (80g)",
        "Pimiento verde (50g)",
        "Cebolla (60g)",
        "Tomate triturado (150g)",
        "Ajo (1 diente)",
        "Patata (120g)",
        "AOVE (12ml)"
      ],
      "recipe": [
        "Pocha la cebolla, el ajo y los pimientos en tiras, 15 min.",
        "Añade el tomate y cuece 10 min.",
        "Pon el bacalao con la piel hacia arriba y cuece tapado 8 min.",
        "En vez de la patata puede acompañarse con 40 g de pan sin gluten."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "en_salsa"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 59,
      "fuente": [
        "Cunqueiro (322, 323)"
      ],
      "relacion": "Variante de «Sardinas a la plancha con vinagre de Módena y mostaza con pimientos y patata»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (verano)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_sardinas_a_la_plancha_con_vinagre_de_modena_y_mostaza_con_pimientos_y_patata",
    "identity": {
      "id": "rec_sardinas_asadas_con_cachelos",
      "title": "Sardinas asadas con cachelos",
      "emoji": "🐟",
      "protein": "sardinas",
      "proteinType": "pescado",
      "plateType": "pescado_horno",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "pimientos"
      ]
    },
    "nutrition": {
      "baseKcal": 468,
      "baseP": 41,
      "baseF": 20,
      "baseC": 30,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "sardinas",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Sardinas (200g) · Patata (180g) · Pimiento verde (60g)",
      "p2": "AOVE (5ml)",
      "shopping": [
        "Sardinas (200g)",
        "Patata (180g)",
        "Pimiento verde (60g)",
        "AOVE (5ml)",
        "Sal gruesa"
      ],
      "recipe": [
        "Cuece las patatas con piel 20 min.",
        "Asa las sardinas con sal gruesa en plancha o parrilla, 3 min por lado.",
        "Asa el pimiento y sirve todo junto."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "pescado_horno"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 61,
      "fuente": [
        "Menús (rollo de carne picada en salsa, rollo asado)",
        "Cunqueiro (464)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (pan rallado y pasta sin gluten)",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_rollo_de_carne_picada_en_salsa",
    "identity": {
      "id": "rec_rollo_de_carne_picada_en_salsa",
      "title": "Rollo de carne picada en salsa",
      "emoji": "🥩",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "en_salsa",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "zanahoria",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 518,
      "baseP": 38,
      "baseF": 18,
      "baseC": 52,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "ternera",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 50,
      "familiar": true
    },
    "content": {
      "p1": "Carne picada de ternera (120g) · Huevo (½) · Pan rallado (10g)",
      "p2": "Cebolla (50g) · Zanahoria (40g) · Tomate triturado (100g) · Pasta corta, coditos (50g) · AOVE (10ml)",
      "shopping": [
        "Carne picada de ternera (120g)",
        "Huevo (½)",
        "Pan rallado (10g)",
        "Cebolla (50g)",
        "Zanahoria (40g)",
        "Tomate triturado (100g)",
        "Vino blanco (30ml)",
        "Pasta corta, coditos (50g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Amasa la carne con el huevo, el pan rallado y sal y dale forma de rollo.",
        "Dóralo entero y apártalo.",
        "Pocha la cebolla y la zanahoria, añade el vino y el tomate y cuece el rollo en la salsa 30 min, tapado.",
        "Córtalo en rodajas y sírvelo con la salsa y la pasta cocida."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "en_salsa"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 64,
      "fuente": [
        "Menús (asado de vaca, asado de ternera, lomo de vaca asado)",
        "Cunqueiro (351, 470)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_asado_de_ternera_con_patatas",
      "title": "Asado de ternera con patatas",
      "emoji": "🥩",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "asado",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "zanahoria",
        "pimientos"
      ]
    },
    "nutrition": {
      "baseKcal": 396,
      "baseP": 33,
      "baseF": 15,
      "baseC": 32,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "ternera",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 60,
      "familiar": true
    },
    "content": {
      "p1": "Ternera para asar, babilla o redondo (140g) · Patata (150g) · Zanahoria (60g)",
      "p2": "Pimiento rojo (60g) · Cebolla (50g) · AOVE (10ml)",
      "shopping": [
        "Ternera para asar, babilla o redondo (140g)",
        "Patata (150g)",
        "Zanahoria (60g)",
        "Pimiento rojo (60g)",
        "Cebolla (50g)",
        "Ajo (1 diente)",
        "Vino blanco (30ml)",
        "Romero (1 ramita)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Unta la pieza con aceite, sal y romero y dórala entera.",
        "Ponla en una bandeja sobre la patata, la cebolla y la zanahoria en rodajas y el pimiento rojo en tiras, y riega con el vino.",
        "Hornea a 180 °C 40–50 min y deja reposar 10 min antes de cortar.",
        "La ternera se asa en pieza y se sirve en filetes, 140 g por ración."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "asado"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 67,
      "fuente": [
        "Menús (carne en ragoût con cebollitas, guisantes y zanahorias)"
      ],
      "relacion": "Variante de «Ternera con patata y zanahoria guisado»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_ternera_con_patata_y_zanahoria_guisado",
    "identity": {
      "id": "rec_ragu_de_ternera_con_guisantes_y_zanahorias",
      "title": "Ragú de ternera con guisantes y zanahorias",
      "emoji": "🍲",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "zanahoria",
        "guisantes",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 387,
      "baseP": 33,
      "baseF": 14,
      "baseC": 31,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "ternera",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 95,
      "familiar": true
    },
    "content": {
      "p1": "Ternera para guisar (130g) · Cebolletas pequeñas (60g) · Zanahoria (60g)",
      "p2": "Guisantes (50g) · Tomate (40g) · Patata (120g) · AOVE (10ml)",
      "shopping": [
        "Ternera para guisar (130g)",
        "Cebolletas pequeñas (60g)",
        "Zanahoria (60g)",
        "Guisantes (50g)",
        "Tomate (40g)",
        "Vino blanco (30ml)",
        "Patata (120g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora la carne.",
        "Añade las cebolletas enteras y la zanahoria en rodajas; vino y tomate.",
        "Cubre de agua y cuece 70 min; los guisantes y la patata, los últimos 15 min."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "alto",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "guiso"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 68,
      "fuente": [
        "Menús (spaghettis a la italiana)"
      ],
      "relacion": "Variante de «Pasta integral al pomodoro con ternera magra»",
      "sinGluten": "Adaptable (pasta sin gluten)",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_pasta_integral_al_pomodoro_con_ternera_magra",
    "identity": {
      "id": "rec_espaguetis_a_la_bolonesa",
      "title": "Espaguetis a la boloñesa",
      "emoji": "🍝",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "pasta",
      "tags": [
        "recetarios",
        "cereal"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": true,
      "verdura": [
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 544,
      "baseP": 38,
      "baseF": 13,
      "baseC": 69,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "ternera",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Pasta: espaguetis (80g) · Carne picada de ternera (100g) · Cebolla (40g)",
      "p2": "Zanahoria (30g) · Tomate triturado (150g) · Queso rallado (10g) · AOVE (5ml)",
      "shopping": [
        "Pasta: espaguetis (80g)",
        "Carne picada de ternera (100g)",
        "Cebolla (40g)",
        "Zanahoria (30g)",
        "Tomate triturado (150g)",
        "Queso rallado (10g)",
        "AOVE (5ml)"
      ],
      "recipe": [
        "Pocha la cebolla y la zanahoria picadas.",
        "Añade la carne y dórala; luego el tomate y cuece 20 min.",
        "Mezcla con la pasta cocida y pon el queso."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "media",
      "shelfLifeDays": 3,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "pasta"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 70,
      "fuente": [
        "Cunqueiro (149)"
      ],
      "relacion": "Variante de «Pimientos rellenos de carne y arroz» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_pimientos_rellenos_de_carne_y_arroz",
    "identity": {
      "id": "rec_calabacines_rellenos_de_carne",
      "title": "Calabacines rellenos de carne",
      "emoji": "🥒",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "relleno",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": true,
      "verdura": [
        "calabacin",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 271,
      "baseP": 31,
      "baseF": 11,
      "baseC": 11,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "ternera",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C",
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 40,
      "familiar": true
    },
    "content": {
      "p1": "Calabacín (1 grande, 300g) · Carne picada (100g) · Cebolla (40g)",
      "p2": "Tomate triturado (60g) · Queso rallado (10g) · AOVE (5ml)",
      "shopping": [
        "Calabacín (1 grande, 300g)",
        "Carne picada (100g)",
        "Cebolla (40g)",
        "Tomate triturado (60g)",
        "Queso rallado (10g)",
        "AOVE (5ml)"
      ],
      "recipe": [
        "Parte el calabacín a lo largo y vacíalo.",
        "Sofríe la cebolla, la pulpa picada, la carne y el tomate 10 min.",
        "Rellena, pon el queso y hornea a 190 °C 25 min."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "relleno"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 72,
      "fuente": [
        "Cunqueiro (454)",
        "Menús (cinta de cerdo con leche y escarola)"
      ],
      "relacion": "Variante de «Lomo de cerdo asado con manzanas» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_lomo_de_cerdo_asado_con_manzanas",
    "identity": {
      "id": "rec_lomo_de_cerdo_con_leche",
      "title": "Lomo de cerdo con leche",
      "emoji": "🥩",
      "protein": "cerdo",
      "proteinType": "carne",
      "plateType": "en_salsa",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": true,
      "verdura": [
        "lechuga"
      ]
    },
    "nutrition": {
      "baseKcal": 467,
      "baseP": 32,
      "baseF": 24,
      "baseC": 32,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "cerdo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 50,
      "familiar": true
    },
    "content": {
      "p1": "Lomo de cerdo, cinta (130g) · Leche semidesnatada (120ml) · Cebolla (40g)",
      "p2": "Patata (150g) · Escarola o lechuga (80g) · AOVE (10ml)",
      "shopping": [
        "Lomo de cerdo, cinta (130g)",
        "Leche semidesnatada (120ml)",
        "Cebolla (40g)",
        "Ajo (1 diente)",
        "Patata (150g)",
        "Escarola o lechuga (80g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora la pieza.",
        "Cúbrela con la leche, la cebolla y el ajo y cuece tapado 35 min a fuego suave.",
        "Tritura la salsa, filetea y sirve con patata y escarola.",
        "La cinta de lomo se hace en pieza y se sirve en filetes, 130 g por ración."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "en_salsa"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 73,
      "fuente": [
        "Cunqueiro (456)"
      ],
      "relacion": "Variante de «Lomo de cerdo asado con manzanas» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (invierno)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_lomo_de_cerdo_asado_con_manzanas",
    "identity": {
      "id": "rec_lomo_de_cerdo_con_repollo",
      "title": "Lomo de cerdo con repollo",
      "emoji": "🥬",
      "protein": "cerdo",
      "proteinType": "carne",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "repollo"
      ]
    },
    "nutrition": {
      "baseKcal": 417,
      "baseP": 30,
      "baseF": 22,
      "baseC": 26,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "cerdo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Lomo de cerdo, cinta (130g) · Repollo (200g) · Patata (120g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Lomo de cerdo, cinta (130g)",
        "Repollo (200g)",
        "Patata (120g)",
        "Ajo (1 diente)",
        "Pimentón dulce (½ cdita)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Cuece el repollo en tiras y la patata 15 min; escurre.",
        "Haz el lomo en filetes a la plancha.",
        "Rehoga el repollo con el ajo y el pimentón y sírvelo con el lomo."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "guiso"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 76,
      "fuente": [
        "Cunqueiro (357)"
      ],
      "relacion": "Variante de «Conejo guisado con almendras y patatas» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_conejo_guisado_con_almendras_y_patatas",
    "identity": {
      "id": "rec_conejo_encebollado",
      "title": "Conejo encebollado",
      "emoji": "🍲",
      "protein": "conejo",
      "proteinType": "carne",
      "plateType": "en_salsa",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "cebolla"
      ]
    },
    "nutrition": {
      "baseKcal": 490,
      "baseP": 46,
      "baseF": 20,
      "baseC": 31,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "conejo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 50,
      "familiar": true
    },
    "content": {
      "p1": "Conejo troceado (200g con hueso) · Cebolla (150g) · Patata (150g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Conejo troceado (200g con hueso)",
        "Cebolla (150g)",
        "Vino blanco (40ml)",
        "Laurel (1 hoja)",
        "Patata (150g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el conejo.",
        "Añade la cebolla en juliana y póchala 15 min.",
        "Echa el vino y un poco de agua y cuece 30 min con la patata."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "en_salsa"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 78,
      "fuente": [
        "Cunqueiro (448, 449)"
      ],
      "relacion": "Variante de «Pollo guisado con cerveza y cebolla» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_pollo_guisado_con_cerveza_y_cebolla",
    "identity": {
      "id": "rec_pollo_estofado_con_patatas_y_zanahoria",
      "title": "Pollo estofado con patatas y zanahoria",
      "emoji": "🍲",
      "protein": "pollo",
      "proteinType": "ave",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "zanahoria",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 394,
      "baseP": 34,
      "baseF": 15,
      "baseC": 31,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "pollo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 45,
      "familiar": true
    },
    "content": {
      "p1": "Contramuslo de pollo (150g) · Patata (150g) · Zanahoria (60g)",
      "p2": "Cebolla (50g) · Tomate (40g) · AOVE (10ml)",
      "shopping": [
        "Contramuslo de pollo (150g)",
        "Patata (150g)",
        "Zanahoria (60g)",
        "Cebolla (50g)",
        "Tomate (40g)",
        "Vino blanco (30ml)",
        "Laurel (1 hoja)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el pollo.",
        "Sofríe la cebolla, la zanahoria y el tomate; añade el vino.",
        "Cubre de agua y cuece 25 min con la patata."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "alta",
      "shelfLifeDays": 3,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "guiso"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 82,
      "fuente": [
        "Menús (pollo asado frío con ensalada)"
      ],
      "relacion": "Variante de «Pechuga de pollo en ensalada»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_pechuga_de_pollo_en_ensalada",
    "identity": {
      "id": "rec_pollo_asado_frio_con_ensalada",
      "title": "Pollo asado frío con ensalada",
      "emoji": "🥗",
      "protein": "pollo",
      "proteinType": "ave",
      "plateType": "ensalada",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "lechuga",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 307,
      "baseP": 31,
      "baseF": 18,
      "baseC": 6,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "pollo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C",
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 10,
      "familiar": true
    },
    "content": {
      "p1": "Pechuga de pollo cocida o asada (130g) · Lechuga (80g) · Tomate (100g)",
      "p2": "Cebolleta (20g) · AOVE (10ml)",
      "shopping": [
        "Pechuga de pollo cocida o asada (130g)",
        "Lechuga (80g)",
        "Tomate (100g)",
        "Cebolleta (20g)",
        "AOVE (10ml)",
        "Vinagre (1 cdita)"
      ],
      "recipe": [
        "Desmiga el pollo frío.",
        "Monta la ensalada con la lechuga, el tomate y la cebolleta.",
        "Pon el pollo encima y aliña.",
        "Puede ser pollo asado del día anterior.",
        "Opcional: patata cocida, 100 g."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 2,
      "energiaCocina": "bajo",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "frio",
      "plateType": "ensalada"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 83,
      "fuente": [
        "Menús (huevos pasados por agua con picatostes)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (pan sin gluten)",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_huevos_pasados_por_agua_con_picatostes",
      "title": "Huevos pasados por agua con picatostes",
      "emoji": "🥚",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "huevo_plancha",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 323,
      "baseP": 18,
      "baseF": 17,
      "baseC": 24,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "huevo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 10,
      "familiar": true
    },
    "content": {
      "p1": "Huevos (2) · Pan (40g) · Tomate (150g)",
      "p2": "AOVE (5ml)",
      "shopping": [
        "Huevos (2)",
        "Pan (40g)",
        "Tomate (150g)",
        "AOVE (5ml)"
      ],
      "recipe": [
        "Cuece los huevos 4 min desde que hierva el agua.",
        "Tuesta el pan en dados en la sartén con unas gotas de aceite.",
        "Sirve los huevos con los picatostes para mojar y la ensalada.",
        "Acompaña con el tomate en ensalada."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "huevo_plancha"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 84,
      "fuente": [
        "Menús (tortilla de espárragos trigueros)"
      ],
      "relacion": "Variante de «Huevos en tortilla con pimentón ahumado y ajo con calabacín»",
      "sinGluten": "Adaptable (sin pan)",
      "frecuencia": "Semanal (primavera)"
    },
    "grupo": "grupo_huevos_en_tortilla_con_pimenton_ahumado_y_ajo_con_calabacin",
    "identity": {
      "id": "rec_tortilla_de_esparragos_trigueros",
      "title": "Tortilla de espárragos trigueros",
      "emoji": "🍳",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "tortilla",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "esparragos"
      ]
    },
    "nutrition": {
      "baseKcal": 330,
      "baseP": 19,
      "baseF": 20,
      "baseC": 18,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "huevo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 15,
      "familiar": true
    },
    "content": {
      "p1": "Huevos (2) · Espárragos trigueros (120g) · Cebolleta (20g)",
      "p2": "Pan (30g) · AOVE (8ml)",
      "shopping": [
        "Huevos (2)",
        "Espárragos trigueros (120g)",
        "Cebolleta (20g)",
        "Pan (30g)",
        "AOVE (8ml)"
      ],
      "recipe": [
        "Trocea los espárragos y saltéalos con la cebolleta 6 min.",
        "Mézclalos con los huevos batidos.",
        "Cuaja la tortilla por los dos lados."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "tortilla"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 88,
      "fuente": [
        "Menús (huevos revueltos con espárragos trigueros)"
      ],
      "relacion": "Variante de «Huevos a la plancha con ajo, perejil y guindilla con espárragos»",
      "sinGluten": "Adaptable (sin pan)",
      "frecuencia": "Semanal (primavera)"
    },
    "grupo": "grupo_huevos_a_la_plancha_con_ajo_perejil_y_guindilla_con_esparragos",
    "identity": {
      "id": "rec_huevos_revueltos_con_esparragos_trigueros",
      "title": "Huevos revueltos con espárragos trigueros",
      "emoji": "🍳",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "huevo_plancha",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "esparragos"
      ]
    },
    "nutrition": {
      "baseKcal": 333,
      "baseP": 20,
      "baseF": 21,
      "baseC": 17,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "huevo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 15,
      "familiar": true
    },
    "content": {
      "p1": "Huevos (2) · Espárragos trigueros (150g) · Pan (30g)",
      "p2": "AOVE (8ml)",
      "shopping": [
        "Huevos (2)",
        "Espárragos trigueros (150g)",
        "Pan (30g)",
        "AOVE (8ml)"
      ],
      "recipe": [
        "Saltea los espárragos troceados 6 min.",
        "Añade el jamón y los huevos batidos y remueve a fuego suave hasta que cuajen.",
        "Opcional: jamón serrano, 15 g."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "huevo_plancha"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 90,
      "fuente": [
        "Menús (pimientos rojos con huevos duros)",
        "Cunqueiro (183)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (sin pan)",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_pimientos_asados_con_huevo_duro",
      "title": "Pimientos asados con huevo duro",
      "emoji": "🫑",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "ensalada",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "pimientos"
      ]
    },
    "nutrition": {
      "baseKcal": 398,
      "baseP": 20,
      "baseF": 23,
      "baseC": 28,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "huevo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 50,
      "familiar": true
    },
    "content": {
      "p1": "Pimientos rojos (2, 300g) · Huevos (2) · Pan (30g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Pimientos rojos (2, 300g)",
        "Huevos (2)",
        "Ajo (1 diente)",
        "Pan (30g)",
        "AOVE (10ml)",
        "Vinagre (1 cdita)"
      ],
      "recipe": [
        "Asa los pimientos a 200 °C 40 min, tápalos 10 min y pélalos.",
        "Cuece los huevos 10 min.",
        "Sirve los pimientos en tiras aliñados con aceite, ajo y vinagre, con el huevo duro en cuartos."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "cena"
      ],
      "tempFeel": "frio",
      "plateType": "ensalada"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 91,
      "fuente": [
        "Menús (albóndigas de pescado)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (pan sin gluten)",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_albondigas_de_pescado_en_salsa",
      "title": "Albóndigas de pescado en salsa",
      "emoji": "🐟",
      "protein": "merluza",
      "proteinType": "pescado",
      "plateType": "en_salsa",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 517,
      "baseP": 34,
      "baseF": 16,
      "baseC": 58,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "merluza",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C",
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Merluza o pescado blanco picado (140g) · Huevo (½) · Pan rallado (15g)",
      "p2": "Cebolla (40g) · Tomate triturado (100g) · Arroz (50g) · AOVE (10ml)",
      "shopping": [
        "Merluza o pescado blanco picado (140g)",
        "Huevo (½)",
        "Pan rallado (15g)",
        "Ajo y perejil",
        "Cebolla (40g)",
        "Tomate triturado (100g)",
        "Arroz (50g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Mezcla el pescado picado con el huevo, el pan, el ajo y el perejil; forma bolitas.",
        "Dóralas poco.",
        "Haz una salsa de cebolla y tomate y cuécelas en ella 10 min. Sirve con arroz."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "en_salsa"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 93,
      "fuente": [
        "Rosiña",
        "Cunqueiro (252)"
      ],
      "relacion": "Variante de «Merluza a la gallega con cachelos» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (invierno)"
    },
    "grupo": "grupo_merluza_a_la_gallega_con_cachelos",
    "identity": {
      "id": "rec_bacalao_con_grelos_y_cachelos",
      "title": "Bacalao con grelos y cachelos",
      "emoji": "🐟",
      "protein": "bacalao",
      "proteinType": "pescado",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "grelos"
      ]
    },
    "nutrition": {
      "baseKcal": 368,
      "baseP": 35,
      "baseF": 13,
      "baseC": 28,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "bacalao",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Bacalao desalado (150g) · Grelos (150g) · Patata (180g)",
      "p2": "AOVE (12ml)",
      "shopping": [
        "Bacalao desalado (150g)",
        "Grelos (150g)",
        "Patata (180g)",
        "Ajo (1 diente)",
        "Pimentón dulce (1 cdita)",
        "AOVE (12ml)"
      ],
      "recipe": [
        "Cuece las patatas 15 min y añade los grelos 8 min.",
        "Echa el bacalao los últimos 6 min.",
        "Riega con una ajada (ajo dorado y pimentón fuera del fuego)."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 2,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "guiso"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 94,
      "fuente": [
        "Rosiña (caldeirada, caldeirada a la gallega)",
        "Cunqueiro (260–262)"
      ],
      "relacion": "Variante de «Merluza a la gallega con cachelos» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_merluza_a_la_gallega_con_cachelos",
    "identity": {
      "id": "rec_caldeirada_de_pescado",
      "title": "Caldeirada de pescado",
      "emoji": "🍲",
      "protein": "merluza",
      "proteinType": "pescado",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "pimientos"
      ]
    },
    "nutrition": {
      "baseKcal": 401,
      "baseP": 32,
      "baseF": 15,
      "baseC": 35,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "merluza",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Pescado variado, merluza, rape o raya (160g) · Patata (200g) · Pimiento verde (50g)",
      "p2": "Cebolla (40g) · AOVE (12ml)",
      "shopping": [
        "Pescado variado, merluza, rape o raya (160g)",
        "Patata (200g)",
        "Pimiento verde (50g)",
        "Cebolla (40g)",
        "Ajo (1 diente)",
        "Pimentón dulce (1 cdita)",
        "Laurel (1 hoja)",
        "AOVE (12ml)"
      ],
      "recipe": [
        "Cuece las patatas con la cebolla y el laurel 15 min.",
        "Añade el pescado en trozos 6 min.",
        "Sofríe el pimiento verde picado en el aceite.",
        "Dora el ajo laminado en el aceite, aparta del fuego y añade el pimentón (la ajada).",
        "Sirve el pescado y las patatas con la ajada por encima."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "guiso"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 95,
      "fuente": [
        "Menús (besugo al horno)",
        "Rosiña (besugo al horno)",
        "Cunqueiro (255)"
      ],
      "relacion": "Variante de «Dorada al horno con limón, orégano y ajo con calabacín y patata»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_dorada_al_horno_con_limon_oregano_y_ajo_con_calabacin_y_patata",
    "identity": {
      "id": "rec_dorada_al_horno_con_patatas_panaderas",
      "title": "Dorada al horno con patatas panaderas",
      "emoji": "🐟",
      "protein": "dorada",
      "proteinType": "pescado",
      "plateType": "pescado_horno",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 388,
      "baseP": 32,
      "baseF": 14,
      "baseC": 33,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "dorada",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 45,
      "familiar": true
    },
    "content": {
      "p1": "Dorada o besugo (1 pieza de 300g, unos 160g limpios) · Patata (180g) · Cebolla (50g)",
      "p2": "Tomate (80g) · AOVE (10ml)",
      "shopping": [
        "Dorada o besugo (1 pieza de 300g, unos 160g limpios)",
        "Patata (180g)",
        "Cebolla (50g)",
        "Tomate (80g)",
        "Vino blanco (40ml)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Hornea la patata, la cebolla y el tomate en rodajas a 200 °C 20 min.",
        "Pon el pescado encima, riega con el vino y hornea 18 min más."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 2,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "pescado_horno"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 100,
      "fuente": [
        "Rosiña (pucheiro de salmón)"
      ],
      "relacion": "Variante de «Salmón al horno con limón, orégano y ajo con espinacas y patata»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_salmon_al_horno_con_limon_oregano_y_ajo_con_espinacas_y_patata",
    "identity": {
      "id": "rec_salmon_guisado_con_patatas",
      "title": "Salmón guisado con patatas",
      "emoji": "🐟",
      "protein": "salmon",
      "proteinType": "pescado",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "pimientos",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 496,
      "baseP": 31,
      "baseF": 27,
      "baseC": 33,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "salmon",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Salmón en tacos (140g) · Patata (180g) · Cebolla (40g)",
      "p2": "Pimiento rojo (40g) · Tomate (50g) · AOVE (10ml)",
      "shopping": [
        "Salmón en tacos (140g)",
        "Patata (180g)",
        "Cebolla (40g)",
        "Pimiento rojo (40g)",
        "Tomate (50g)",
        "Pimentón dulce (½ cdita)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Sofríe la cebolla, el pimiento y el tomate con el pimentón.",
        "Añade la patata chascada y agua que cubra; 20 min.",
        "Echa el salmón los últimos 4 min."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "guiso"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 104,
      "fuente": [
        "Cunqueiro (20, 36)"
      ],
      "relacion": "Variante de «Mejillones en salsa verde con pan de pueblo»",
      "sinGluten": "Adaptable (sin pan)",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_mejillones_en_salsa_verde_con_pan_de_pueblo",
    "identity": {
      "id": "rec_mejillones_guisados_con_tomate",
      "title": "Mejillones guisados con tomate",
      "emoji": "🦪",
      "protein": "mejillones",
      "proteinType": "marisco",
      "plateType": "en_salsa",
      "tags": [
        "recetarios",
        "marisco"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 276,
      "baseP": 17,
      "baseF": 11,
      "baseC": 28,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "mejillones",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 25,
      "familiar": true
    },
    "content": {
      "p1": "Mejillones (500g con concha, unos 100g limpios) · Cebolla (40g) · Tomate triturado (120g)",
      "p2": "Pan (40g) · AOVE (8ml)",
      "shopping": [
        "Mejillones (500g con concha, unos 100g limpios)",
        "Cebolla (40g)",
        "Tomate triturado (120g)",
        "Vino blanco (30ml)",
        "Pan (40g)",
        "AOVE (8ml)"
      ],
      "recipe": [
        "Abre los mejillones al vapor con el vino.",
        "Haz un sofrito de cebolla y tomate con un poco del caldo de abrirlos.",
        "Echa los mejillones en la salsa 3 min y sirve con pan."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 2,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "en_salsa"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 107,
      "fuente": [
        "Menús (potaje con acelgas)"
      ],
      "relacion": "Variante de «Garbanzos con pimentón con espinacas»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_garbanzos_con_pimenton_con_espinacas",
    "identity": {
      "id": "rec_garbanzos_con_acelgas",
      "title": "Garbanzos con acelgas",
      "emoji": "🥬",
      "protein": "garbanzos",
      "proteinType": "legumbre",
      "plateType": "legumbre",
      "tags": [
        "recetarios",
        "legumbre"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "acelgas"
      ]
    },
    "nutrition": {
      "baseKcal": 457,
      "baseP": 21,
      "baseF": 16,
      "baseC": 48,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "garbanzos",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Garbanzos cocidos (200g) · Acelgas (200g) · Patata (80g)",
      "p2": "Cebolla (40g) · AOVE (10ml)",
      "shopping": [
        "Garbanzos cocidos (200g)",
        "Acelgas (200g)",
        "Patata (80g)",
        "Cebolla (40g)",
        "Ajo (1 diente)",
        "Pimentón dulce (1 cdita)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Sofríe la cebolla y el ajo con el pimentón.",
        "Añade la patata chascada, las acelgas en tiras y agua que cubra; 15 min.",
        "Echa los garbanzos y cuece 5 min más."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "alta",
      "shelfLifeDays": 3,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "legumbre"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 109,
      "fuente": [
        "Menús (judías blancas en ensalada)"
      ],
      "relacion": "Variante de «Ensalada de garbanzos aliñados» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (verano)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_ensalada_griega_con_garbanzos_y_queso_feta",
    "identity": {
      "id": "rec_ensalada_de_alubias_blancas",
      "title": "Ensalada de alubias blancas",
      "emoji": "🥗",
      "protein": "alubias",
      "proteinType": "legumbre",
      "plateType": "ensalada",
      "tags": [
        "recetarios",
        "legumbre"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "tomate",
        "pimientos"
      ]
    },
    "nutrition": {
      "baseKcal": 385,
      "baseP": 22,
      "baseF": 16,
      "baseC": 38,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "alubias",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 15,
      "familiar": true
    },
    "content": {
      "p1": "Alubias blancas cocidas (200g) · Tomate (100g) · Pimiento rojo (40g)",
      "p2": "Cebolleta (30g) · Huevo duro (1) · AOVE (10ml)",
      "shopping": [
        "Alubias blancas cocidas (200g)",
        "Tomate (100g)",
        "Pimiento rojo (40g)",
        "Cebolleta (30g)",
        "Huevo duro (1)",
        "AOVE (10ml)",
        "Vinagre (1 cdita)"
      ],
      "recipe": [
        "Enjuaga las alubias.",
        "Pica las verduras y el huevo.",
        "Mezcla, aliña y deja en la nevera 15 min.",
        "Opcional: atún, 50 g."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "frio",
      "plateType": "ensalada"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 117,
      "fuente": [
        "Menús (arroz blanco frío con verduras y vinagreta, arroz blanco con mayonesa y atún, ensalada fría de arroz)"
      ],
      "relacion": "Variante de «Ensalada de pasta con atún, huevo y tomate»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (verano)"
    },
    "grupo": "grupo_ensalada_de_pasta_con_atun_huevo_y_tomate",
    "identity": {
      "id": "rec_ensalada_de_arroz_con_atun",
      "title": "Ensalada de arroz con atún",
      "emoji": "🥗",
      "protein": "atun",
      "proteinType": "pescado",
      "plateType": "ensalada",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "pimientos",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 498,
      "baseP": 28,
      "baseF": 16,
      "baseC": 59,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "atun",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 25,
      "familiar": true
    },
    "content": {
      "p1": "Arroz (60g) · Atún al natural (60g) · Pimiento rojo (40g)",
      "p2": "Tomate (80g) · Maíz o guisantes (30g) · Huevo duro (1) · AOVE (10ml)",
      "shopping": [
        "Arroz (60g)",
        "Atún al natural (60g)",
        "Pimiento rojo (40g)",
        "Tomate (80g)",
        "Maíz o guisantes (30g)",
        "Huevo duro (1)",
        "AOVE (10ml)",
        "Vinagre (1 cdita)"
      ],
      "recipe": [
        "Cuece el arroz y enfríalo.",
        "Pica las verduras y el huevo.",
        "Mezcla todo con el atún y aliña."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "frio",
      "plateType": "ensalada"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 118,
      "fuente": [
        "Menús (macarrones con atún de lata)"
      ],
      "relacion": "Variante de «Macarrones con chorizo y tomate» (de esta hoja)",
      "sinGluten": "Adaptable (pasta sin gluten)",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_macarrones_con_chorizo_y_tomate",
    "identity": {
      "id": "rec_macarrones_con_atun_y_tomate",
      "title": "Macarrones con atún y tomate",
      "emoji": "🍝",
      "protein": "atun",
      "proteinType": "pescado",
      "plateType": "pasta",
      "tags": [
        "recetarios",
        "cereal"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": true,
      "verdura": [
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 494,
      "baseP": 34,
      "baseF": 10,
      "baseC": 67,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "atun",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 25,
      "familiar": true
    },
    "content": {
      "p1": "Pasta: macarrones (80g) · Atún al natural (70g) · Tomate triturado (150g)",
      "p2": "Cebolla (40g) · Queso rallado (10g) · AOVE (5ml)",
      "shopping": [
        "Pasta: macarrones (80g)",
        "Atún al natural (70g)",
        "Tomate triturado (150g)",
        "Cebolla (40g)",
        "Queso rallado (10g)",
        "AOVE (5ml)"
      ],
      "recipe": [
        "Cuece la pasta.",
        "Pocha la cebolla, añade el tomate y cuece 10 min; luego el atún.",
        "Mezcla con la pasta y pon el queso."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 2,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "pasta"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 120,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Variante de «Wok de verduras con pollo y arroz»",
      "sinGluten": "Adaptable (salsa de soja sin gluten)",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_wok_de_verduras_con_pollo_y_arroz",
    "identity": {
      "id": "rec_arroz_salteado_con_verduras_y_pavo_a_la_plancha",
      "title": "Arroz salteado con verduras y pavo a la plancha",
      "emoji": "🍚",
      "protein": "pavo",
      "proteinType": "ave",
      "plateType": "salteado_wok",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "zanahoria",
        "pimientos",
        "brocoli"
      ]
    },
    "nutrition": {
      "baseKcal": 567,
      "baseP": 43,
      "baseF": 12,
      "baseC": 70,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "pavo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 25,
      "familiar": true
    },
    "content": {
      "p1": "Arroz (70g) · Pechuga de pavo (140g) · Zanahoria (60g)",
      "p2": "Pimiento verde (60g) · Brócoli, solo los ramilletes (70g) · Salsa de soja (1 cda) · AOVE (10ml)",
      "shopping": [
        "Arroz (70g)",
        "Pechuga de pavo (140g)",
        "Zanahoria (60g)",
        "Pimiento verde (60g)",
        "Brócoli, solo los ramilletes (70g)",
        "Salsa de soja (1 cda)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Cuece el arroz y déjalo enfriar.",
        "Saltea la zanahoria, el pimiento y el brócoli a fuego fuerte 5 min.",
        "Añade el arroz y la salsa de soja y saltea 3 min.",
        "Sirve con el pavo a la plancha."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "salteado_wok"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 122,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Variante de «Ensaladilla proteica (atún, huevo y pollo)»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (verano)"
    },
    "grupo": "grupo_ensaladilla_proteica_atun_huevo_y_pollo",
    "identity": {
      "id": "rec_ensalada_de_patata_con_atun_huevo_y_aceitunas",
      "title": "Ensalada de patata con atún, huevo y aceitunas",
      "emoji": "🥔",
      "protein": "atun",
      "proteinType": "pescado",
      "plateType": "ensalada",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "zanahoria",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 419,
      "baseP": 29,
      "baseF": 18,
      "baseC": 36,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "atun",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Patata (200g) · Atún al natural (70g) · Huevo (1)",
      "p2": "Zanahoria (50g) · Tomate (50g) · Aceitunas (15g) · AOVE (10ml)",
      "shopping": [
        "Patata (200g)",
        "Atún al natural (70g)",
        "Huevo (1)",
        "Zanahoria (50g)",
        "Tomate (50g)",
        "Aceitunas (15g)",
        "AOVE (10ml)",
        "Vinagre de vino (1 cdita)"
      ],
      "recipe": [
        "Cuece la patata y el huevo; enfría.",
        "Ralla la zanahoria y trocea la patata, el tomate y el huevo.",
        "Mezcla con el atún y las aceitunas y aliña."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "frio",
      "plateType": "ensalada"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 123,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Variante de «Ternera magra a la plancha con ajo, perejil y guindilla con champiñones y arroz blanco»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_ternera_magra_a_la_plancha_con_ajo_perejil_y_guindilla_con_champinones_y_arroz_blanco",
    "identity": {
      "id": "rec_bistec_de_ternera_con_arroz_y_acelgas_con_jamon",
      "title": "Bistec de ternera con arroz y acelgas con jamón",
      "emoji": "🥩",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "plancha_verdura",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "acelgas"
      ]
    },
    "nutrition": {
      "baseKcal": 563,
      "baseP": 41,
      "baseF": 19,
      "baseC": 56,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "ternera",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 25,
      "familiar": true
    },
    "content": {
      "p1": "Bistec de ternera (140g) · Arroz (60g) · Acelgas (150g)",
      "p2": "Jamón serrano en taquitos (20g) · AOVE (10ml)",
      "shopping": [
        "Bistec de ternera (140g)",
        "Arroz (60g)",
        "Acelgas (150g)",
        "Jamón serrano en taquitos (20g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Cuece el arroz.",
        "Cuece las acelgas 6 min, escúrrelas y saltéalas con el jamón.",
        "Haz el bistec a la plancha y sirve todo junto."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "media",
      "shelfLifeDays": 3,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "plancha_verdura"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 125,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Variante de «Paella de pollo y verduras» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (fin de semana)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_paella_de_pollo_y_verduras",
    "identity": {
      "id": "rec_arroz_con_conejo",
      "title": "Arroz con conejo",
      "emoji": "🥘",
      "protein": "conejo",
      "proteinType": "carne",
      "plateType": "arroz_plato",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "judias",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 669,
      "baseP": 46,
      "baseF": 20,
      "baseC": 75,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "conejo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 45,
      "familiar": true
    },
    "content": {
      "p1": "Arroz bomba (80g) · Conejo troceado (180g con hueso) · Judías verdes planas (60g)",
      "p2": "Pimiento rojo (30g) · Tomate rallado (50g) · AOVE (10ml)",
      "shopping": [
        "Arroz bomba (80g)",
        "Conejo troceado (180g con hueso)",
        "Judías verdes planas (60g)",
        "Pimiento rojo (30g)",
        "Tomate rallado (50g)",
        "Azafrán (unas hebras)",
        "Caldo casero (250ml)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el conejo y añade la judía y el pimiento.",
        "Sofríe el tomate.",
        "Echa el caldo con el azafrán y, al hervir, el arroz: 18 min sin remover. Reposa 5 min."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "arroz_plato"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 126,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí (con pan sin gluten)",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_ensalada_cesar_con_pollo",
      "title": "Ensalada César con pollo",
      "emoji": "🥗",
      "protein": "pollo",
      "proteinType": "ave",
      "plateType": "ensalada",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": true,
      "verdura": [
        "lechuga"
      ]
    },
    "nutrition": {
      "baseKcal": 363,
      "baseP": 37,
      "baseF": 16,
      "baseC": 16,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "pollo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C",
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 20,
      "familiar": true
    },
    "content": {
      "p1": "Pechuga de pollo (130g) · Lechuga romana (80g) · Pan sin gluten en dados (30g)",
      "p2": "Parmesano en lascas (15g) · Mayonesa (1 cda) · AOVE (5ml)",
      "shopping": [
        "Pechuga de pollo (130g)",
        "Lechuga romana (80g)",
        "Pan sin gluten en dados (30g)",
        "Parmesano en lascas (15g)",
        "Mayonesa (1 cda)",
        "Zumo de limón (1 cdita)",
        "AOVE (5ml)"
      ],
      "recipe": [
        "Haz el pollo a la plancha y córtalo en tiras.",
        "Tuesta los dados de pan sin gluten en la sartén.",
        "Mezcla la mayonesa con el limón, aliña la lechuga y pon el pollo, el pan sin gluten y el parmesano."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 2,
      "energiaCocina": "bajo",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "frio",
      "plateType": "ensalada"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 127,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí (con pan sin gluten)",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_berenjena_al_horno_con_tortilla_francesa",
      "title": "Berenjena al horno con tortilla francesa",
      "emoji": "🍆",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "tortilla",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "berenjena"
      ]
    },
    "nutrition": {
      "baseKcal": 365,
      "baseP": 18,
      "baseF": 22,
      "baseC": 25,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "huevo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 25,
      "familiar": true
    },
    "content": {
      "p1": "Berenjena (150g) · Huevos (2) · Pan de espelta de masa madre o sin gluten (40g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Berenjena (150g)",
        "Huevos (2)",
        "Pan de espelta de masa madre o sin gluten (40g)",
        "Orégano (1 pizca)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Corta la berenjena en rodajas, píntalas con aceite y hornéalas a 200 °C 20 min con orégano.",
        "Haz la tortilla francesa.",
        "Sirve con el pan."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "tortilla"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 129,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Variante de «Wok de verduras con pollo y arroz»",
      "sinGluten": "Adaptable (salsa de soja sin gluten)",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_wok_de_verduras_con_pollo_y_arroz",
    "identity": {
      "id": "rec_wok_de_fideos_de_arroz_con_pollo_y_verduras",
      "title": "Wok de fideos de arroz con pollo y verduras",
      "emoji": "🍜",
      "protein": "pollo",
      "proteinType": "ave",
      "plateType": "salteado_wok",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "zanahoria",
        "calabacin",
        "brotes_soja"
      ]
    },
    "nutrition": {
      "baseKcal": 535,
      "baseP": 39,
      "baseF": 12,
      "baseC": 67,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "pollo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 20,
      "familiar": true
    },
    "content": {
      "p1": "Fideos de arroz (70g) · Pechuga de pollo en tiras (130g) · Zanahoria (60g)",
      "p2": "Calabacín (75g) · Brotes de soja (40g) · Salsa de soja (1 cda) · AOVE (10ml)",
      "shopping": [
        "Fideos de arroz (70g)",
        "Pechuga de pollo en tiras (130g)",
        "Zanahoria (60g)",
        "Calabacín (75g)",
        "Brotes de soja (40g)",
        "Cebolleta, solo la parte verde (condimento)",
        "Salsa de soja (1 cda)",
        "Jengibre (condimento)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Hidrata los fideos según el paquete.",
        "Saltea el pollo, luego las verduras y el jengibre 4 min.",
        "Añade los fideos y la soja y saltea 2 min; termina con la parte verde de la cebolleta."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "media",
      "shelfLifeDays": 3,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "salteado_wok"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 130,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_bacalao_en_papillote_con_calabacin_zanahoria_y_boniato",
      "title": "Bacalao en papillote con calabacín, zanahoria y boniato",
      "emoji": "🐟",
      "protein": "bacalao",
      "proteinType": "pescado",
      "plateType": "pescado_horno",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "calabacin",
        "zanahoria"
      ]
    },
    "nutrition": {
      "baseKcal": 315,
      "baseP": 30,
      "baseF": 11,
      "baseC": 23,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "bacalao",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Bacalao fresco (150g) · Calabacín (75g) · Zanahoria (60g)",
      "p2": "Boniato (75g) · AOVE (10ml)",
      "shopping": [
        "Bacalao fresco (150g)",
        "Calabacín (75g)",
        "Zanahoria (60g)",
        "Boniato (75g)",
        "Limón (¼)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Asa el boniato en dados a 200 °C 20 min.",
        "Pon el bacalao sobre el calabacín y la zanahoria en tiras en papel de horno, con limón y aceite, y ciérralo.",
        "Hornea 12 min y sirve con el boniato."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 2,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "caliente",
      "plateType": "pescado_horno"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 133,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Variante de «Bowl proteico de atún en conserva con arroz blanco»",
      "sinGluten": "Adaptable (salsa de soja sin gluten)",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_bowl_proteico_de_atun_en_conserva_con_arroz_blanco",
    "identity": {
      "id": "rec_poke_de_arroz_con_atun_y_edamame",
      "title": "Poke de arroz con atún y edamame",
      "emoji": "🍣",
      "protein": "atun",
      "proteinType": "pescado",
      "plateType": "bowl",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "edamame",
        "tomate",
        "brotes_soja"
      ]
    },
    "nutrition": {
      "baseKcal": 497,
      "baseP": 33,
      "baseF": 9,
      "baseC": 69,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "atun",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": true
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 20,
      "familiar": true
    },
    "content": {
      "p1": "Arroz basmati (70g) · Atún al natural (80g) · Edamame (50g)",
      "p2": "Tomates cherry (5) · Brotes de soja (40g) · Salsa de soja (1 cda) · AOVE (5ml)",
      "shopping": [
        "Arroz basmati (70g)",
        "Atún al natural (80g)",
        "Edamame (50g)",
        "Tomates cherry (5)",
        "Brotes de soja (40g)",
        "Cebollino",
        "Salsa de soja (1 cda)",
        "AOVE (5ml)"
      ],
      "recipe": [
        "Cuece el arroz y enfríalo.",
        "Monta el cuenco con el arroz, el atún, el edamame, los tomates y los brotes.",
        "Aliña con soja y aceite y pon el cebollino."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida"
      ],
      "tempFeel": "frio",
      "plateType": "bowl"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 134,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Variante de «Caldeirada de pescado» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_merluza_a_la_gallega_con_cachelos",
    "identity": {
      "id": "rec_estofado_de_pescado_blanco_con_patata_y_judias_verdes",
      "title": "Estofado de pescado blanco con patata y judías verdes",
      "emoji": "🐟",
      "protein": "merluza",
      "proteinType": "pescado",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "zanahoria",
        "judias",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 405,
      "baseP": 34,
      "baseF": 13,
      "baseC": 37,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "merluza",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "C"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Rape o merluza (160g) · Patata (180g) · Zanahoria (60g)",
      "p2": "Judías verdes (75g) · Tomate rallado (50g) · AOVE (10ml)",
      "shopping": [
        "Rape o merluza (160g)",
        "Patata (180g)",
        "Zanahoria (60g)",
        "Judías verdes (75g)",
        "Tomate rallado (50g)",
        "Pimentón dulce (½ cdita)",
        "Caldo casero (300ml)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Sofríe el tomate con el pimentón.",
        "Añade la patata chascada, la zanahoria, la judía y el caldo; 18 min.",
        "Echa el pescado en trozos los últimos 5 min."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "medio",
      "momento": [
        "comida"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "guiso"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 136,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí (con pan sin gluten)",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_ensalada_de_espinacas_con_huevo_duro_y_parmesano",
      "title": "Ensalada de espinacas con huevo duro y parmesano",
      "emoji": "🥗",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "ensalada",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": false,
      "containsLactosa": true,
      "verdura": [
        "espinacas"
      ]
    },
    "nutrition": {
      "baseKcal": 465,
      "baseP": 25,
      "baseF": 33,
      "baseC": 20,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "huevo",
      "secundario": null,
      "noEscalar": [],
      "minScaleFactor": 0.6,
      "maxScaleFactor": 1.5
    },
    "behavior": {
      "slot": [
        "Ce"
      ],
      "frecuencia": "semanal",
      "satietyScore": 4,
      "digestiveLoad": "medium",
      "trainingProfile": {
        "pre": true,
        "post": true,
        "highCarb": false
      },
      "lightMealCompatible": true,
      "avoidInAggressiveCut": false,
      "tiempo": 15,
      "familiar": true
    },
    "content": {
      "p1": "Espinacas baby (75g) · Huevos (2) · Parmesano en lascas (15g)",
      "p2": "Nueces (10g) · Pan de espelta de masa madre o sin gluten (40g) · AOVE (10ml)",
      "shopping": [
        "Espinacas baby (75g)",
        "Huevos (2)",
        "Parmesano en lascas (15g)",
        "Nueces (10g)",
        "Pan de espelta de masa madre o sin gluten (40g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Cuece los huevos 10 min y córtalos en cuartos.",
        "Monta las espinacas con el huevo, el parmesano y las nueces.",
        "Aliña y acompaña con el pan."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "frio",
      "plateType": "ensalada"
    }
  }
]);
