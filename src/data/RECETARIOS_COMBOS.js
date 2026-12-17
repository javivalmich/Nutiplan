/* ────────────────────────────────────────────────────────────────
 * RECETARIOS_COMBOS.js — platos de los recetarios, lotes 1 y 2 (D-124, D-126)
 * ────────────────────────────────────────────────────────────────
 * GENERADO por scripts/recetarios/generar.mjs a partir de
 * scripts/recetarios/platos-nuevos.json. No editar a mano: se cambia el
 * generador o la hoja y se vuelve a generar.
 *
 * Forma de FREEFORM_COMBOS.js v3.2 (lo que la app sabe componer) más:
 *   - engine2: la ficha de engine2 (schema.js), como en PLATOS_DIETA.js;
 *     «ocasional: true» en los que la hoja marca «Ocasional» (D-126).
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
      "fila": 7,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (sin pan)",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_redondo_frio_con_ensalada_de_tomate",
      "title": "Redondo frío con ensalada de tomate",
      "emoji": "🥩",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "ensalada",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "tomate",
        "lechuga"
      ]
    },
    "nutrition": {
      "baseKcal": 504,
      "baseP": 41,
      "baseF": 26,
      "baseC": 26,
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
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 10,
      "familiar": true
    },
    "content": {
      "p1": "Redondo de ternera, asado (120g) · Tomate (150g) · Lechuga (50g)",
      "p2": "Cebolleta (30g) · Aceitunas (15g) · Pan (40g) · AOVE (10ml)",
      "shopping": [
        "Redondo de ternera, asado (120g)",
        "Tomate (150g)",
        "Lechuga (50g)",
        "Cebolleta (30g)",
        "Aceitunas (15g)",
        "Pan (40g)",
        "AOVE (10ml)",
        "Vinagre (1 cdita)"
      ],
      "recipe": [
        "Filetea fino el redondo frío.",
        "Haz la ensalada con el tomate, la lechuga, la cebolleta y las aceitunas.",
        "Sirve la carne con un poco de su salsa templada o con un hilo de aceite.",
        "El redondo es una pieza asada o guisada otro día, que se sirve fría."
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
      "fila": 10,
      "fuente": [
        "Menús",
        "Cunqueiro (144, corazones de berza rellenos)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional (invierno)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_hojas_de_repollo_rellenas_de_carne",
      "title": "Hojas de repollo rellenas de carne",
      "emoji": "🥬",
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
        "repollo",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 374,
      "baseP": 27,
      "baseF": 14,
      "baseC": 35,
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
      "tiempo": 50,
      "familiar": true
    },
    "content": {
      "p1": "Hojas grandes de repollo o berza (4, 150g) · Carne picada (100g) · Arroz (25g)",
      "p2": "Cebolla (40g) · Tomate triturado (100g) · AOVE (10ml)",
      "shopping": [
        "Hojas grandes de repollo o berza (4, 150g)",
        "Carne picada (100g)",
        "Arroz (25g)",
        "Cebolla (40g)",
        "Tomate triturado (100g)",
        "Ajo (1 diente)",
        "Pimentón dulce (½ cdita)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Escalda las hojas 3 min y quítales el nervio grueso.",
        "Mezcla la carne con el arroz medio cocido y la cebolla pochada.",
        "Envuelve el relleno en las hojas como paquetitos.",
        "Cuécelos en una salsa de tomate con pimentón, tapados, 25 min."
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
      "plateType": "relleno",
      "ocasional": true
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
      "fila": 13,
      "fuente": [
        "Cunqueiro (452, 457; pimientos de Herbón 184)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional"
    },
    "identity": {
      "id": "rec_raxo_con_patatas_y_pimientos_de_padron",
      "title": "Raxo con patatas y pimientos de Padrón",
      "emoji": "🥩",
      "protein": "cerdo",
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
        "pimientos"
      ]
    },
    "nutrition": {
      "baseKcal": 445,
      "baseP": 27,
      "baseF": 26,
      "baseC": 25,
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
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Cinta de lomo de cerdo (130g) · Patata (150g) · Pimientos de Padrón (60g)",
      "p2": "AOVE (15ml)",
      "shopping": [
        "Cinta de lomo de cerdo (130g)",
        "Ajo (2 dientes)",
        "Pimentón dulce (1 cdita)",
        "Orégano (1 pizca)",
        "Vino blanco (20ml)",
        "Patata (150g)",
        "Pimientos de Padrón (60g)",
        "AOVE (15ml)"
      ],
      "recipe": [
        "Corta el lomo en tacos y adóbalo con el ajo picado, el pimentón, el orégano, el vino y sal; mínimo 2 h o desde la noche anterior.",
        "Asa la patata en dados en el horno o la freidora de aire, 25 min.",
        "Saltea el raxo a fuego fuerte 6–8 min.",
        "Haz los pimientos a la plancha con sal gruesa."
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
      "plateType": "plancha_verdura",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 15,
      "fuente": [
        "Rosiña",
        "Cunqueiro (102, 103)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional (invierno)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_lacon_con_grelos_y_cachelos_sin_chorizo",
      "title": "Lacón con grelos y cachelos (sin chorizo)",
      "emoji": "🍖",
      "protein": "lacon",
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
        "grelos"
      ]
    },
    "nutrition": {
      "baseKcal": 503,
      "baseP": 33,
      "baseF": 23,
      "baseC": 42,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "lacon",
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
      "tiempo": 90,
      "familiar": true
    },
    "content": {
      "p1": "Lacón cocido (120g) · Grelos (200g) · Patata (200g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Lacón cocido (120g)",
        "Grelos (200g)",
        "Patata (200g)",
        "Pimentón dulce (1 pizca)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Si el lacón es curado, desálalo 24–36 h y cuécelo 60 min; si lo compras cocido, solo caliéntalo en agua.",
        "En ese caldo cuece las patatas enteras 20 min y los grelos 10 min.",
        "Sirve el lacón en lonchas con los cachelos y los grelos, con aceite y pimentón."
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
      "plateType": "guiso",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 16,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (pan rallado sin gluten)",
      "frecuencia": "Ocasional (rebozado)"
    },
    "identity": {
      "id": "rec_filete_de_ternera_empanado_con_ensalada",
      "title": "Filete de ternera empanado con ensalada",
      "emoji": "🥩",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "bocado_mano",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "lechuga",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 342,
      "baseP": 33,
      "baseF": 17,
      "baseC": 13,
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
      "tiempo": 20,
      "familiar": true
    },
    "content": {
      "p1": "Filete fino de ternera (130g) · Huevo (½) · Pan rallado (20g)",
      "p2": "Lechuga (100g) · Tomate (50g) · AOVE (10ml)",
      "shopping": [
        "Filete fino de ternera (130g)",
        "Huevo (½)",
        "Pan rallado (20g)",
        "AOVE (10ml)",
        "Lechuga (100g)",
        "Tomate (50g)",
        "Limón (¼)"
      ],
      "recipe": [
        "Pasa el filete por huevo batido y pan rallado.",
        "Fríelo vuelta y vuelta en aceite caliente, o 8 min en la freidora de aire a 200 °C.",
        "Escúrrelo y sírvelo con la ensalada y el limón.",
        "El aceite es el que absorbe la fritura; en la freidora de aire, menos."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "media",
      "shelfLifeDays": 3,
      "energiaCocina": "bajo",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "bocado_mano",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 18,
      "fuente": [
        "Menús",
        "Cunqueiro (384)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional"
    },
    "identity": {
      "id": "rec_pollo_en_pepitoria_con_arroz",
      "title": "Pollo en pepitoria con arroz",
      "emoji": "🍗",
      "protein": "pollo",
      "proteinType": "ave",
      "plateType": "en_salsa",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 537,
      "baseP": 37,
      "baseF": 21,
      "baseC": 47,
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
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 50,
      "familiar": true
    },
    "content": {
      "p1": "Contramuslo de pollo (150g) · Cebolla (60g) · Almendras (10g)",
      "p2": "Yema de huevo duro (17g) · Arroz (50g) · AOVE (10ml)",
      "shopping": [
        "Contramuslo de pollo (150g)",
        "Cebolla (60g)",
        "Ajo (1 diente)",
        "Almendras (10g)",
        "Yema de huevo duro (17g)",
        "Vino blanco (40ml)",
        "Caldo (150ml)",
        "Azafrán (unas hebras)",
        "Arroz (50g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el pollo; pocha la cebolla y el ajo.",
        "Echa el vino, deja reducir y añade el caldo; 30 min.",
        "Maja las almendras con la yema y el azafrán; incorpóralo para espesar la salsa, 5 min.",
        "Sirve con arroz blanco."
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
      "tempFeel": "caliente",
      "plateType": "en_salsa",
      "ocasional": true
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
      "fila": 22,
      "fuente": [
        "Cunqueiro (134)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (sin pan)",
      "frecuencia": "Semanal (invierno)"
    },
    "identity": {
      "id": "rec_tortilla_de_grelos",
      "title": "Tortilla de grelos",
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
        "grelos"
      ]
    },
    "nutrition": {
      "baseKcal": 335,
      "baseP": 20,
      "baseF": 22,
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
      "tiempo": 25,
      "familiar": true
    },
    "content": {
      "p1": "Huevos (2) · Grelos (150g) · Cebolla (30g)",
      "p2": "Pan (30g) · AOVE (10ml)",
      "shopping": [
        "Huevos (2)",
        "Grelos (150g)",
        "Cebolla (30g)",
        "Pan (30g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Cuece los grelos 10 min en agua con sal, escúrrelos bien y pícalos.",
        "Pocha la cebolla (y la patata en láminas finas, si la pones).",
        "Mézclalo con los huevos batidos y cuaja la tortilla por los dos lados.",
        "Opcional: patata, 80 g."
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
      "fila": 42,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (pasta sin gluten)",
      "frecuencia": "Ocasional",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_macarrones_con_chorizo_y_tomate",
    "identity": {
      "id": "rec_macarrones_con_chorizo_y_tomate",
      "title": "Macarrones con chorizo y tomate",
      "emoji": "🍝",
      "protein": "chorizo",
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
      "baseKcal": 504,
      "baseP": 24,
      "baseF": 15,
      "baseC": 68,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "chorizo",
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
      "p1": "Pasta: macarrones (80g) · Chorizo (25g) · Tomate triturado (150g)",
      "p2": "Cebolla (40g) · Queso rallado (10g) · AOVE (5ml)",
      "shopping": [
        "Pasta: macarrones (80g)",
        "Chorizo (25g)",
        "Tomate triturado (150g)",
        "Cebolla (40g)",
        "Queso rallado (10g)",
        "AOVE (5ml)"
      ],
      "recipe": [
        "Cuece la pasta.",
        "Sofríe la cebolla y el chorizo en rodajas finas; añade el tomate y cuece 10 min.",
        "Mezcla con la pasta, pon el queso y gratina si quieres."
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
      "plateType": "pasta",
      "ocasional": true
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
        "Opcional: atún al natural, 50 g (1 lata pequeña)."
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
      "fila": 62,
      "fuente": [
        "Rosiña (rollo con espinacas, rollo de carne con espinacas)"
      ],
      "relacion": "Variante de «Rollo de carne picada en salsa» (de esta hoja)",
      "sinGluten": "Adaptable (pan rallado sin gluten)",
      "frecuencia": "Ocasional",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_rollo_de_carne_picada_en_salsa",
    "identity": {
      "id": "rec_rollo_de_carne_relleno_de_espinacas",
      "title": "Rollo de carne relleno de espinacas",
      "emoji": "🥩",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "asado",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "espinacas",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 459,
      "baseP": 37,
      "baseF": 18,
      "baseC": 37,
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
      "tiempo": 55,
      "familiar": true
    },
    "content": {
      "p1": "Carne picada de ternera (120g) · Espinacas (100g) · Huevo (½)",
      "p2": "Pan rallado (10g) · Cebolla (50g) · Tomate triturado (100g) · Patata (150g) · AOVE (10ml)",
      "shopping": [
        "Carne picada de ternera (120g)",
        "Espinacas (100g)",
        "Huevo (½)",
        "Pan rallado (10g)",
        "Cebolla (50g)",
        "Tomate triturado (100g)",
        "Patata (150g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Rehoga las espinacas y escúrrelas bien.",
        "Extiende la carne amasada con el huevo y el pan sobre papel de horno, cubre con las espinacas y enróllala.",
        "Hornea a 190 °C 35 min con la cebolla y el tomate alrededor.",
        "Sirve en rodajas con patata asada o cocida."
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
      "plateType": "asado",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 63,
      "fuente": [
        "Menús (resto de redondo en ropa vieja, carne en ropa vieja con pimientos)"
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
      "id": "rec_ropa_vieja_con_pimientos",
      "title": "Ropa vieja con pimientos",
      "emoji": "🥩",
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
        "pimientos",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 492,
      "baseP": 43,
      "baseF": 21,
      "baseC": 33,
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
      "tiempo": 25,
      "familiar": true
    },
    "content": {
      "p1": "Ternera estofada (120g) · Pimiento rojo (80g) · Pimiento verde (50g)",
      "p2": "Cebolla (60g) · Tomate triturado (100g) · Patata (120g) · AOVE (10ml)",
      "shopping": [
        "Ternera estofada (120g)",
        "Pimiento rojo (80g)",
        "Pimiento verde (50g)",
        "Cebolla (60g)",
        "Tomate triturado (100g)",
        "Patata (120g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Desmiga la carne con dos tenedores.",
        "Pocha la cebolla y los pimientos en tiras 12 min; añade el tomate 5 min.",
        "Incorpora la carne y calienta 5 min. Sirve con patata cocida o arroz.",
        "La ternera es la de un guiso o un asado de otro día.",
        "En vez de la patata pueden usarse 50 g de arroz."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "guiso"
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
      "fila": 65,
      "fuente": [
        "Cunqueiro (474)"
      ],
      "relacion": "Variante de «Redondo de ternera en su salsa con arroz blanco» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_redondo_de_ternera_en_su_salsa_con_arroz_blanco",
    "identity": {
      "id": "rec_ternera_en_leche",
      "title": "Ternera en leche",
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
      "containsLactosa": true,
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 426,
      "baseP": 37,
      "baseF": 17,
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
      "tiempo": 75,
      "familiar": true
    },
    "content": {
      "p1": "Redondo de ternera (140g) · Leche semidesnatada (150ml) · Cebolla (40g)",
      "p2": "Patata (150g) · AOVE (10ml)",
      "shopping": [
        "Redondo de ternera (140g)",
        "Leche semidesnatada (150ml)",
        "Cebolla (40g)",
        "Laurel (1 hoja)",
        "Patata (150g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora la pieza entera.",
        "Cúbrela con la leche, la cebolla y el laurel y cuece tapado 60 min a fuego muy suave.",
        "Tritura la salsa, filetea la carne y sírvela con puré.",
        "El redondo se guisa en pieza entera y se sirve en filetes, 140 g por ración."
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
      "plateType": "en_salsa",
      "ocasional": true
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
      "fila": 69,
      "fuente": [
        "Menús (tomates rellenos de carne)"
      ],
      "relacion": "Variante de «Pimientos rellenos de carne y arroz» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (verano)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_pimientos_rellenos_de_carne_y_arroz",
    "identity": {
      "id": "rec_tomates_rellenos_de_carne",
      "title": "Tomates rellenos de carne",
      "emoji": "🍅",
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
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 328,
      "baseP": 28,
      "baseF": 11,
      "baseC": 28,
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
      "p1": "Tomates grandes (2, 400g) · Carne picada (100g) · Cebolla (30g)",
      "p2": "Arroz cocido (40g) · Queso rallado (10g) · AOVE (5ml)",
      "shopping": [
        "Tomates grandes (2, 400g)",
        "Carne picada (100g)",
        "Cebolla (30g)",
        "Arroz cocido (40g)",
        "Queso rallado (10g)",
        "AOVE (5ml)"
      ],
      "recipe": [
        "Vacía los tomates y pica la pulpa.",
        "Sofríe la cebolla, la carne y la pulpa; mezcla con el arroz.",
        "Rellena, pon el queso y hornea a 180 °C 25 min."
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
      "fila": 86,
      "fuente": [
        "Menús",
        "Cunqueiro (138)"
      ],
      "relacion": "Variante de «Tortilla de patatas completa con ensalada»",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional"
    },
    "grupo": "grupo_tortilla_de_patatas_completa_con_ensalada",
    "identity": {
      "id": "rec_tortilla_de_patatas_guisada",
      "title": "Tortilla de patatas guisada",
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
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 398,
      "baseP": 17,
      "baseF": 26,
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
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Huevos (2) · Patata (150g) · Cebolla (40g)",
      "p2": "AOVE (15ml)",
      "shopping": [
        "Huevos (2)",
        "Patata (150g)",
        "Cebolla (40g)",
        "Caldo (150ml)",
        "Ajo y perejil",
        "AOVE (15ml)"
      ],
      "recipe": [
        "Haz una tortilla de patatas pequeña y jugosa.",
        "En una cazuela, dora el ajo, añade el perejil y el caldo.",
        "Mete la tortilla en el caldo y cuece 5 min por cada lado."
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
      "plateType": "tortilla",
      "ocasional": true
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
      "fila": 89,
      "fuente": [
        "Cunqueiro (174)",
        "Menús (huevos fritos con patatas fritas)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional (frito)"
    },
    "identity": {
      "id": "rec_huevos_fritos_con_patatas_y_pimientos",
      "title": "Huevos fritos con patatas y pimientos",
      "emoji": "🍳",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "huevo_plancha",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "pimientos"
      ]
    },
    "nutrition": {
      "baseKcal": 405,
      "baseP": 17,
      "baseF": 26,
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
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Huevos (2) · Patata (150g) · Pimiento verde (60g)",
      "p2": "AOVE (15ml)",
      "shopping": [
        "Huevos (2)",
        "Patata (150g)",
        "Pimiento verde (60g)",
        "AOVE (15ml)"
      ],
      "recipe": [
        "Haz la patata en dados en la freidora de aire o al horno 25 min.",
        "Fríe los pimientos en tiras en poco aceite.",
        "Fríe los huevos y sírvelos sobre la patata y los pimientos."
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
      "plateType": "huevo_plancha",
      "ocasional": true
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
      "fila": 99,
      "fuente": [
        "Menús (alioli: patatas, zanahorias, alcachofas y bacalao cocido)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional"
    },
    "identity": {
      "id": "rec_bacalao_cocido_con_patata_zanahoria_y_alcachofas",
      "title": "Bacalao cocido con patata, zanahoria y alcachofas",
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
        "zanahoria"
      ]
    },
    "nutrition": {
      "baseKcal": 389,
      "baseP": 33,
      "baseF": 15,
      "baseC": 29,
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
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Bacalao desalado (150g) · Patata (150g) · Zanahoria (60g)",
      "p2": "Alcachofas (2) · Alioli casero (15g)",
      "shopping": [
        "Bacalao desalado (150g)",
        "Patata (150g)",
        "Zanahoria (60g)",
        "Alcachofas (2)",
        "Alioli casero (15g)"
      ],
      "recipe": [
        "Cuece la patata, la zanahoria y las alcachofas 15 min.",
        "Añade el bacalao los últimos 6 min.",
        "Sirve todo con una cucharada de alioli."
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
      "plateType": "guiso",
      "ocasional": true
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
      "fila": 102,
      "fuente": [
        "Menús (tomates rellenos de sardinas, pimientos verdes y aceitunas)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (sin pan)",
      "frecuencia": "Semanal (verano)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_tomates_rellenos_de_sardinas",
      "title": "Tomates rellenos de sardinas",
      "emoji": "🍅",
      "protein": "sardinas",
      "proteinType": "pescado",
      "plateType": "relleno",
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
      "baseKcal": 443,
      "baseP": 32,
      "baseF": 21,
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
      "p1": "Tomates grandes (2, 400g) · Sardinas en aceite escurridas (80g) · Pimiento verde (30g)",
      "p2": "Aceitunas (15g) · Huevo duro (1) · Pan (30g)",
      "shopping": [
        "Tomates grandes (2, 400g)",
        "Sardinas en aceite escurridas (80g)",
        "Pimiento verde (30g)",
        "Aceitunas (15g)",
        "Huevo duro (1)",
        "Pan (30g)"
      ],
      "recipe": [
        "Vacía los tomates.",
        "Mezcla las sardinas desmigadas con el pimiento, las aceitunas, el huevo picado y un poco de la pulpa.",
        "Rellena y sirve frío."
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
      "plateType": "relleno"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 103,
      "fuente": [
        "Menús (calamares rellenos)",
        "Cunqueiro (9)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (pan sin gluten)",
      "frecuencia": "Ocasional",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_calamares_rellenos_en_su_salsa",
      "title": "Calamares rellenos en su salsa",
      "emoji": "🦑",
      "protein": "calamares",
      "proteinType": "marisco",
      "plateType": "relleno",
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
      "baseKcal": 519,
      "baseP": 36,
      "baseF": 16,
      "baseC": 59,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "calamares",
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
      "p1": "Calamares medianos (180g) · Cebolla (60g) · Huevo duro (½)",
      "p2": "Pan rallado (10g) · Tomate triturado (100g) · Arroz (50g) · AOVE (10ml)",
      "shopping": [
        "Calamares medianos (180g)",
        "Cebolla (60g)",
        "Huevo duro (½)",
        "Pan rallado (10g)",
        "Tomate triturado (100g)",
        "Vino blanco (30ml)",
        "Arroz (50g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Pica las aletas y patas y sofríelas con la mitad de la cebolla; mezcla con el huevo y el pan.",
        "Rellena los calamares y ciérralos con un palillo.",
        "Dóralos y cuécelos 30 min en una salsa de cebolla, tomate y vino. Sirve con arroz."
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
      "plateType": "relleno",
      "ocasional": true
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
      "fila": 108,
      "fuente": [
        "Rosiña (garbanzos con chorizo)"
      ],
      "relacion": "Variante de «Garbanzos con pimientos guisado»",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional"
    },
    "grupo": "grupo_garbanzos_con_pimientos_guisado",
    "identity": {
      "id": "rec_garbanzos_con_chorizo",
      "title": "Garbanzos con chorizo",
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
        "pimientos",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 476,
      "baseP": 24,
      "baseF": 17,
      "baseC": 47,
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
      "p1": "Garbanzos cocidos (200g) · Chorizo (25g) · Cebolla (40g)",
      "p2": "Pimiento rojo (40g) · Tomate (50g) · Patata (80g) · AOVE (5ml)",
      "shopping": [
        "Garbanzos cocidos (200g)",
        "Chorizo (25g)",
        "Cebolla (40g)",
        "Pimiento rojo (40g)",
        "Tomate (50g)",
        "Patata (80g)",
        "AOVE (5ml)"
      ],
      "recipe": [
        "Sofríe la cebolla, el pimiento y el chorizo en rodajas.",
        "Añade el tomate, la patata y agua; 15 min.",
        "Echa los garbanzos 5 min más."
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
      "plateType": "legumbre",
      "ocasional": true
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
      "fila": 110,
      "fuente": [
        "Menús (lentejas simples con tocino y salchichas)",
        "Rosiña (lentejas guisadas)"
      ],
      "relacion": "Variante de «Lentejas estofadas con verduras» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional"
    },
    "grupo": "grupo_lentejas_con_pimenton_con_zanahoria",
    "identity": {
      "id": "rec_lentejas_con_chorizo",
      "title": "Lentejas con chorizo",
      "emoji": "🍲",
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
        "zanahoria"
      ]
    },
    "nutrition": {
      "baseKcal": 427,
      "baseP": 30,
      "baseF": 7,
      "baseC": 60,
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
      "tiempo": 45,
      "familiar": true
    },
    "content": {
      "p1": "Lentejas pardinas (80g) · Chorizo (25g) · Patata (100g)",
      "p2": "Zanahoria (50g) · Cebolla (40g)",
      "shopping": [
        "Lentejas pardinas (80g)",
        "Chorizo (25g)",
        "Patata (100g)",
        "Zanahoria (50g)",
        "Cebolla (40g)",
        "Pimentón dulce (½ cdita)",
        "Laurel (1 hoja)"
      ],
      "recipe": [
        "Pon las lentejas en agua fría con todo troceado y el laurel.",
        "Cuece 40 min a fuego suave hasta que espese."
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
      "plateType": "legumbre",
      "ocasional": true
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
      "fila": 119,
      "fuente": [
        "Menús (arroz blanco con huevos fritos; arroz blanco con salsa de tomate, judías verdes y tortilla)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_arroz_a_la_cubana",
      "title": "Arroz a la cubana",
      "emoji": "🍚",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "arroz_plato",
      "tags": [
        "recetarios",
        "cereal"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 545,
      "baseP": 20,
      "baseF": 22,
      "baseC": 66,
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
      "p1": "Arroz (70g) · Huevos (2) · Tomate frito casero (100g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Arroz (70g)",
        "Huevos (2)",
        "Tomate frito casero (100g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Cuece el arroz y moldéalo.",
        "Fríe los huevos en poco aceite.",
        "Sirve el arroz con el tomate caliente y los huevos (y el plátano a la plancha).",
        "Opcional: plátano, ½."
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
      "plateType": "arroz_plato",
      "ocasional": true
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
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 4,
      "fuente": [
        "Menús",
        "Cunqueiro (157–159)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (primavera)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_habas_salteadas_con_jamon_y_huevo_escalfado",
      "title": "Habas salteadas con jamón y huevo escalfado",
      "emoji": "🫛",
      "protein": "habas",
      "proteinType": "legumbre",
      "plateType": "legumbre",
      "tags": [
        "recetarios",
        "legumbre"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 380,
      "baseP": 25,
      "baseF": 23,
      "baseC": 19,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "habas",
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
      "p1": "Habas tiernas, frescas o congeladas (200g) · Jamón serrano en taquitos (30g) · Cebolleta (40g)",
      "p2": "Huevo (1) · AOVE (10ml)",
      "shopping": [
        "Habas tiernas, frescas o congeladas (200g)",
        "Jamón serrano en taquitos (30g)",
        "Cebolleta (40g)",
        "Ajo (1 diente)",
        "Huevo (1)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Si son frescas, hierve las habas 5 min; las congeladas van directas.",
        "Sofríe la cebolleta y el ajo; añade el jamón 1 min.",
        "Echa las habas y rehoga 8 min tapado, con un chorrito de agua si se pegan.",
        "Escalfa el huevo y ponlo encima.",
        "Opcional: hierbabuena, unas hojas."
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
      "plateType": "legumbre"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 11,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_jarrete_de_ternera_guisado_ossobuco_con_pure",
      "title": "Jarrete de ternera guisado (ossobuco) con puré",
      "emoji": "🍖",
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
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 378,
      "baseP": 31,
      "baseF": 14,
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
      "tiempo": 110,
      "familiar": true
    },
    "content": {
      "p1": "Jarrete de ternera en rodajas (200g con hueso, unos 130g de carne) · Cebolla (50g) · Zanahoria (50g)",
      "p2": "Apio (30g) · Tomate (60g) · Patata (150g) · AOVE (10ml)",
      "shopping": [
        "Jarrete de ternera en rodajas (200g con hueso, unos 130g de carne)",
        "Cebolla (50g)",
        "Zanahoria (50g)",
        "Apio (30g)",
        "Tomate (60g)",
        "Vino blanco (40ml)",
        "Caldo (200ml)",
        "Patata (150g)",
        "Piel de limón (una tira)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora las rodajas de jarrete y apártalas.",
        "Pocha la cebolla, la zanahoria y el apio picados; añade el vino y el tomate.",
        "Vuelve la carne, cubre con caldo, añade la piel de limón y cuece tapado 90 min (35 en olla rápida).",
        "Sírvelo con puré de patata."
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
      "plateType": "guiso",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 17,
      "fuente": [
        "Menús",
        "Rosiña (pollo con cerveza)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (cerveza sin gluten)",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_pollo_guisado_con_cerveza_y_cebolla",
    "identity": {
      "id": "rec_pollo_guisado_con_cerveza_y_cebolla",
      "title": "Pollo guisado con cerveza y cebolla",
      "emoji": "🍗",
      "protein": "pollo",
      "proteinType": "ave",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "cebolla",
        "zanahoria"
      ]
    },
    "nutrition": {
      "baseKcal": 429,
      "baseP": 34,
      "baseF": 15,
      "baseC": 34,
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
      "tiempo": 50,
      "familiar": true
    },
    "content": {
      "p1": "Contramuslo de pollo sin piel (150g) · Cebolla (100g) · Zanahoria (50g)",
      "p2": "Cerveza (80ml) · Patata (150g) · AOVE (10ml)",
      "shopping": [
        "Contramuslo de pollo sin piel (150g)",
        "Cebolla (100g)",
        "Zanahoria (50g)",
        "Cerveza (80ml)",
        "Laurel (1 hoja)",
        "Patata (150g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el pollo y apártalo.",
        "Pocha la cebolla en juliana y la zanahoria 10 min.",
        "Vuelve el pollo, echa la cerveza y deja reducir; añade agua hasta casi cubrir y el laurel.",
        "Cuece 30 min; la patata en trozos va los últimos 20 min.",
        "En vez de la patata pueden usarse 50 g de arroz."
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
      "fila": 66,
      "fuente": [
        "Menús (filetes guisados con cerveza, filetes en cerveza)"
      ],
      "relacion": "Variante de «Ternera con patata y zanahoria guisado»",
      "sinGluten": "Adaptable (cerveza sin gluten)",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_ternera_con_patata_y_zanahoria_guisado",
    "identity": {
      "id": "rec_ternera_guisada_con_cerveza",
      "title": "Ternera guisada con cerveza",
      "emoji": "🍲",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "cebolla",
        "zanahoria"
      ]
    },
    "nutrition": {
      "baseKcal": 419,
      "baseP": 32,
      "baseF": 14,
      "baseC": 35,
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
      "tiempo": 100,
      "familiar": true
    },
    "content": {
      "p1": "Ternera para guisar (130g) · Cebolla (100g) · Zanahoria (50g)",
      "p2": "Cerveza (100ml) · Patata (150g) · AOVE (10ml)",
      "shopping": [
        "Ternera para guisar (130g)",
        "Cebolla (100g)",
        "Zanahoria (50g)",
        "Cerveza (100ml)",
        "Laurel (1 hoja)",
        "Patata (150g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora la carne en tacos.",
        "Pocha la cebolla en juliana y la zanahoria 10 min.",
        "Echa la cerveza, deja reducir y cubre con agua; 75 min (25 en olla rápida).",
        "Añade la patata los últimos 20 min."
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
      "fila": 19,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (verano)"
    },
    "identity": {
      "id": "rec_pollo_guisado_con_pimientos_tomate_y_pinones",
      "title": "Pollo guisado con pimientos, tomate y piñones",
      "emoji": "🍗",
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
        "pimientos",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 551,
      "baseP": 37,
      "baseF": 20,
      "baseC": 54,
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
      "tiempo": 40,
      "familiar": true
    },
    "content": {
      "p1": "Contramuslo de pollo (150g) · Pimiento verde (80g) · Tomate (120g)",
      "p2": "Cebolla (50g) · Piñones (8g) · Arroz (50g) · AOVE (10ml)",
      "shopping": [
        "Contramuslo de pollo (150g)",
        "Pimiento verde (80g)",
        "Tomate (120g)",
        "Cebolla (50g)",
        "Ajo (1 diente)",
        "Piñones (8g)",
        "Arroz (50g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el pollo en trozos.",
        "Añade la cebolla, el ajo y el pimiento; 8 min.",
        "Echa el tomate pelado y troceado y cuece 20 min tapado.",
        "Tuesta los piñones en seco y añádelos al final. Sirve con arroz o patata.",
        "En vez del arroz pueden usarse 150 g de patata."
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
      "tempFeel": "caliente",
      "plateType": "guiso"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 26,
      "fuente": [
        "Menús",
        "Cunqueiro (303)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (sin harina o maicena)",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_merluza_en_salsa_verde",
      "title": "Merluza en salsa verde",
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
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 224,
      "baseP": 26,
      "baseF": 12,
      "baseC": 4,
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
      "p1": "Merluza (150g) · Harina (5g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Merluza (150g)",
        "Ajo (1 diente)",
        "Perejil (1 puñado)",
        "Harina (5g)",
        "Vino blanco (30ml)",
        "Caldo de pescado (100ml)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el ajo picado sin que se queme; añade la harina y remueve.",
        "Echa el vino y el caldo poco a poco, moviendo la cazuela.",
        "Pon la merluza y las almejas; 5–6 min moviendo para que ligue la salsa.",
        "Termina con el perejil picado.",
        "Opcional: almejas, 60 g con concha.",
        "Opcional: patata, 100 g."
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
      "plateType": "en_salsa"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 49,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (pasta sin gluten)",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_espaguetis_con_almejas_y_guisantes",
      "title": "Espaguetis con almejas y guisantes",
      "emoji": "🍝",
      "protein": "almejas",
      "proteinType": "marisco",
      "plateType": "pasta",
      "tags": [
        "recetarios",
        "cereal"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "guisantes"
      ]
    },
    "nutrition": {
      "baseKcal": 402,
      "baseP": 15,
      "baseF": 11,
      "baseC": 60,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "almejas",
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
      "p1": "Pasta: espaguetis (80g) · Almejas (120g con concha, unos 30g limpias) · Guisantes (40g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Pasta: espaguetis (80g)",
        "Almejas (120g con concha, unos 30g limpias)",
        "Guisantes (40g)",
        "Ajo (1 diente)",
        "Vino blanco (30ml)",
        "Perejil",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Cuece la pasta.",
        "Dora el ajo, echa las almejas y el vino y tapa hasta que se abran.",
        "Añade los guisantes 3 min y luego la pasta escurrida con un poco de su agua; saltea 1 min con el perejil."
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
      "plateType": "pasta"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 105,
      "fuente": [
        "Cunqueiro (3)",
        "Rosiña (arroz con mariscos)"
      ],
      "relacion": "Variante de «Paella de gambas y verduras»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "grupo": "grupo_paella_de_gambas_y_verduras",
    "identity": {
      "id": "rec_arroz_con_almejas",
      "title": "Arroz con almejas",
      "emoji": "🥘",
      "protein": "almejas",
      "proteinType": "marisco",
      "plateType": "arroz_plato",
      "tags": [
        "recetarios",
        "marisco"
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
      "baseKcal": 441,
      "baseP": 11,
      "baseF": 11,
      "baseC": 74,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "almejas",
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
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Arroz (80g) · Almejas (150g con concha, unos 40g limpias) · Pimiento verde (40g)",
      "p2": "Cebolla (40g) · Tomate (50g) · AOVE (10ml)",
      "shopping": [
        "Arroz (80g)",
        "Almejas (150g con concha, unos 40g limpias)",
        "Pimiento verde (40g)",
        "Cebolla (40g)",
        "Tomate (50g)",
        "Caldo de pescado (250ml)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Sofríe la cebolla, el pimiento y el tomate.",
        "Añade el arroz y el caldo caliente; 15 min.",
        "Pon las almejas encima los últimos 4 min, tapado."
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
      "fila": 30,
      "fuente": [
        "Rosiña",
        "Cunqueiro (45)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_pulpo_a_feira_con_cachelos",
      "title": "Pulpo á feira con cachelos",
      "emoji": "🐙",
      "protein": "pulpo",
      "proteinType": "marisco",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "marisco"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 345,
      "baseP": 25,
      "baseF": 13,
      "baseC": 33,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "pulpo",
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
      "p1": "Pulpo cocido (150g) · Patata (200g)",
      "p2": "AOVE (12ml)",
      "shopping": [
        "Pulpo cocido (150g)",
        "Patata (200g)",
        "Pimentón dulce y picante",
        "AOVE (12ml)",
        "Sal gruesa"
      ],
      "recipe": [
        "Si el pulpo es crudo: congélalo antes, «asústalo» 3 veces en agua hirviendo y cuécelo 20–25 min por kg.",
        "Cuece las patatas en el agua del pulpo.",
        "Corta el pulpo con tijera sobre las patatas y aliña con sal gruesa, pimentón y aceite."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "guiso",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 32,
      "fuente": [
        "Rosiña (chocos guisados)",
        "Cunqueiro (55)"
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
      "id": "rec_sepia_guisada_con_patatas",
      "title": "Sepia guisada con patatas",
      "emoji": "🦑",
      "protein": "sepia",
      "proteinType": "marisco",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "marisco"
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
      "baseKcal": 382,
      "baseP": 32,
      "baseF": 11,
      "baseC": 37,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "sepia",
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
      "p1": "Sepia o choco, limpia (150g) · Patata (200g) · Cebolla (60g)",
      "p2": "Pimiento verde (40g) · Tomate (50g) · AOVE (10ml)",
      "shopping": [
        "Sepia o choco, limpia (150g)",
        "Patata (200g)",
        "Cebolla (60g)",
        "Pimiento verde (40g)",
        "Tomate (50g)",
        "Ajo (1 diente)",
        "Pimentón dulce (½ cdita)",
        "Vino blanco (30ml)",
        "Laurel (1 hoja)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Sofríe la cebolla, el pimiento y el ajo; añade el tomate y el pimentón.",
        "Echa la sepia en trozos y el vino; 5 min.",
        "Cubre de agua con el laurel y cuece 25 min.",
        "Añade la patata chascada y cuece 20 min más."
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
      "fila": 54,
      "fuente": [
        "Menús",
        "Rosiña (ternera a la aldeana)",
        "Cunqueiro (378, 473)"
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
      "id": "rec_ternera_estofada_al_vino_tinto_con_patatas",
      "title": "Ternera estofada al vino tinto con patatas",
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
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 412,
      "baseP": 31,
      "baseF": 14,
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
      "tiempo": 100,
      "familiar": true
    },
    "content": {
      "p1": "Ternera para guisar, aguja o morcillo (130g) · Patata (150g) · Zanahoria (60g)",
      "p2": "Cebolla (60g) · Tomate (40g) · Vino tinto (50ml) · AOVE (10ml)",
      "shopping": [
        "Ternera para guisar, aguja o morcillo (130g)",
        "Patata (150g)",
        "Zanahoria (60g)",
        "Cebolla (60g)",
        "Tomate (40g)",
        "Ajo (1 diente)",
        "Vino tinto (50ml)",
        "Laurel (1 hoja)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora la carne en tacos y apártala.",
        "En el mismo aceite pocha la cebolla, el ajo y la zanahoria, 8 min.",
        "Vuelve la carne, añade el vino y deja reducir; luego el tomate, el laurel y agua que cubra.",
        "Cuece tapado 75 min (25 en olla rápida); añade la patata en trozos los últimos 20 min."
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
      "fila": 79,
      "fuente": [
        "Cunqueiro (385, gallo al vino tinto)"
      ],
      "relacion": "Variante de «Pollo guisado con cerveza y cebolla» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_pollo_guisado_con_cerveza_y_cebolla",
    "identity": {
      "id": "rec_pollo_al_vino_tinto",
      "title": "Pollo al vino tinto",
      "emoji": "🍗",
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
        "champiñones",
        "zanahoria"
      ]
    },
    "nutrition": {
      "baseKcal": 541,
      "baseP": 35,
      "baseF": 15,
      "baseC": 52,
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
      "p1": "Contramuslo de pollo (150g) · Vino tinto (80ml) · Champiñones (80g)",
      "p2": "Cebolla (50g) · Zanahoria (40g) · Arroz (50g) · AOVE (10ml)",
      "shopping": [
        "Contramuslo de pollo (150g)",
        "Vino tinto (80ml)",
        "Champiñones (80g)",
        "Cebolla (50g)",
        "Zanahoria (40g)",
        "Arroz (50g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el pollo.",
        "Añade la cebolla, la zanahoria y los champiñones.",
        "Echa el vino, deja reducir y cuece tapado 30 min. Sirve con arroz.",
        "En vez del arroz pueden usarse 150 g de patata."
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
      "fila": 74,
      "fuente": [
        "Cunqueiro (363, 388)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_costillas_de_cerdo_guisadas_con_patatas",
      "title": "Costillas de cerdo guisadas con patatas",
      "emoji": "🍖",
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
        "pimientos",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 593,
      "baseP": 27,
      "baseF": 39,
      "baseC": 34,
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
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 60,
      "familiar": true
    },
    "content": {
      "p1": "Costilla de cerdo troceada (180g con hueso, unos 125g de carne) · Patata (180g) · Cebolla (50g)",
      "p2": "Pimiento verde (40g) · Tomate (50g) · AOVE (10ml)",
      "shopping": [
        "Costilla de cerdo troceada (180g con hueso, unos 125g de carne)",
        "Patata (180g)",
        "Cebolla (50g)",
        "Pimiento verde (40g)",
        "Tomate (50g)",
        "Pimentón dulce (½ cdita)",
        "Laurel (1 hoja)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora la costilla.",
        "Sofríe la cebolla, el pimiento y el tomate con el pimentón.",
        "Cubre de agua con el laurel y cuece 40 min; la patata, los últimos 20 min."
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
      "plateType": "guiso",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 77,
      "fuente": [
        "Menús (carne de cordero estofada)",
        "Cunqueiro (441)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_cordero_estofado_con_patatas",
      "title": "Cordero estofado con patatas",
      "emoji": "🍖",
      "protein": "cordero",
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
        "pimientos",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 753,
      "baseP": 28,
      "baseF": 59,
      "baseC": 29,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "cordero",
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
      "tiempo": 70,
      "familiar": true
    },
    "content": {
      "p1": "Cordero para guisar (150g) · Patata (150g) · Cebolla (50g)",
      "p2": "Pimiento rojo (40g) · Tomate (50g) · AOVE (10ml)",
      "shopping": [
        "Cordero para guisar (150g)",
        "Patata (150g)",
        "Cebolla (50g)",
        "Pimiento rojo (40g)",
        "Tomate (50g)",
        "Vino blanco (40ml)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el cordero.",
        "Sofríe la cebolla, el pimiento y el tomate; añade el vino.",
        "Cubre de agua y cuece 50 min; la patata los últimos 20."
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
      "plateType": "guiso",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 80,
      "fuente": [
        "Menús (pollo guisado con vino moscatel y pasas)"
      ],
      "relacion": "Variante de «Pollo guisado con cerveza y cebolla» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional"
    },
    "grupo": "grupo_pollo_guisado_con_cerveza_y_cebolla",
    "identity": {
      "id": "rec_pollo_guisado_con_vino_dulce_y_pasas",
      "title": "Pollo guisado con vino dulce y pasas",
      "emoji": "🍗",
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
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 478,
      "baseP": 34,
      "baseF": 15,
      "baseC": 43,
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
      "p1": "Contramuslo de pollo (150g) · Vino moscatel (50ml) · Pasas (15g)",
      "p2": "Cebolla (60g) · Patata (150g) · AOVE (10ml)",
      "shopping": [
        "Contramuslo de pollo (150g)",
        "Vino moscatel (50ml)",
        "Pasas (15g)",
        "Cebolla (60g)",
        "Patata (150g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el pollo y pocha la cebolla.",
        "Echa el vino y las pasas y cuece tapado 30 min con la patata."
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
      "plateType": "guiso",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 96,
      "fuente": [
        "Menús (filetes de castañola al horno)",
        "Cunqueiro (296)"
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
      "id": "rec_palometa_al_horno",
      "title": "Palometa al horno",
      "emoji": "🐟",
      "protein": "palometa",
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
      "baseKcal": 382,
      "baseP": 35,
      "baseF": 13,
      "baseC": 20,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "palometa",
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
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Palometa o castañola, en filetes (160g) · Patata (120g) · Pimiento verde (50g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Palometa o castañola, en filetes (160g)",
        "Patata (120g)",
        "Pimiento verde (50g)",
        "Vino blanco (30ml)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Hornea la patata en láminas con el pimiento a 200 °C 15 min.",
        "Pon los filetes encima, riega con el vino y hornea 10 min."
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
      "plateType": "pescado_horno"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 97,
      "fuente": [
        "Cunqueiro (337, xardas lañadas)"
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
      "id": "rec_caballa_a_la_plancha_con_ensalada",
      "title": "Caballa a la plancha con ensalada",
      "emoji": "🐟",
      "protein": "caballa",
      "proteinType": "pescado",
      "plateType": "pescado_plancha",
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
      "baseKcal": 397,
      "baseP": 32,
      "baseF": 27,
      "baseC": 8,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "caballa",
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
      "p1": "Caballa abierta (160g) · Tomate (150g) · Cebolla (50g)",
      "p2": "AOVE (8ml)",
      "shopping": [
        "Caballa abierta (160g)",
        "Tomate (150g)",
        "Cebolla (50g)",
        "AOVE (8ml)"
      ],
      "recipe": [
        "Haz la caballa abierta a la plancha, primero por la piel, 3 + 2 min.",
        "Sírvela con la ensalada aliñada.",
        "Opcional: patata cocida, 100 g."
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
      "plateType": "pescado_plancha"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 98,
      "fuente": [
        "Cunqueiro (296)"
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
      "id": "rec_jurel_al_horno_con_patatas",
      "title": "Jurel al horno con patatas",
      "emoji": "🐟",
      "protein": "jurel",
      "proteinType": "pescado",
      "plateType": "pescado_horno",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 403,
      "baseP": 29,
      "baseF": 13,
      "baseC": 31,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "jurel",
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
      "tiempo": 40,
      "familiar": true
    },
    "content": {
      "p1": "Jurel o chicharro (1 pieza de 300g, unos 160g limpios) · Patata (180g) · Cebolla (50g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Jurel o chicharro (1 pieza de 300g, unos 160g limpios)",
        "Patata (180g)",
        "Cebolla (50g)",
        "Ajo (1 diente)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Hornea la patata y la cebolla en rodajas a 200 °C 20 min.",
        "Pon el jurel encima con el ajo laminado y hornea 15 min."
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
      "plateType": "pescado_horno"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 106,
      "fuente": [
        "Rosiña (brochetas de langostinos)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_brochetas_de_langostinos_con_verduras",
      "title": "Brochetas de langostinos con verduras",
      "emoji": "🍤",
      "protein": "langostinos",
      "proteinType": "marisco",
      "plateType": "plancha_verdura",
      "tags": [
        "recetarios",
        "marisco"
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
      "baseKcal": 281,
      "baseP": 39,
      "baseF": 9,
      "baseC": 10,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "langostinos",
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
      "tiempo": 20,
      "familiar": true
    },
    "content": {
      "p1": "Langostinos pelados (150g) · Pimiento rojo y verde (80g) · Cebolla (40g)",
      "p2": "Calabacín (80g) · AOVE (8ml)",
      "shopping": [
        "Langostinos pelados (150g)",
        "Pimiento rojo y verde (80g)",
        "Cebolla (40g)",
        "Calabacín (80g)",
        "Limón (¼)",
        "AOVE (8ml)"
      ],
      "recipe": [
        "Ensarta los langostinos alternando con las verduras en trozos.",
        "Hazlas a la plancha 4–5 min dándoles la vuelta.",
        "Sirve con limón."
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
      "plateType": "plancha_verdura",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 121,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Variante de «Salmón en ensalada»",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_salmon_en_ensalada",
    "identity": {
      "id": "rec_salmon_con_ensalada_de_rucula_y_naranja",
      "title": "Salmón con ensalada de rúcula y naranja",
      "emoji": "🥗",
      "protein": "salmon",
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
        "lechuga"
      ]
    },
    "nutrition": {
      "baseKcal": 412,
      "baseP": 28,
      "baseF": 28,
      "baseC": 12,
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
      "tiempo": 15,
      "familiar": true
    },
    "content": {
      "p1": "Salmón (140g) · Rúcula (60g) · Naranja (1, 130g)",
      "p2": "Aceitunas negras (15g) · AOVE (10ml)",
      "shopping": [
        "Salmón (140g)",
        "Rúcula (60g)",
        "Naranja (1, 130g)",
        "Aceitunas negras (15g)",
        "AOVE (10ml)",
        "Vinagre de vino (1 cdita)"
      ],
      "recipe": [
        "Haz el salmón a la plancha 3 min por lado.",
        "Pela la naranja a lo vivo y córtala en gajos.",
        "Monta la rúcula con la naranja y las aceitunas, aliña y pon el salmón encima.",
        "Opcional: patata cocida, 120 g."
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
      "fila": 128,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_espinacas_a_la_crema_con_huevo",
      "title": "Espinacas a la crema con huevo",
      "emoji": "🥬",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "huevo_plancha",
      "tags": [
        "recetarios",
        "huevo"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": true,
      "verdura": [
        "espinacas",
        "acelgas"
      ]
    },
    "nutrition": {
      "baseKcal": 329,
      "baseP": 23,
      "baseF": 21,
      "baseC": 12,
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
      "tiempo": 20,
      "familiar": true
    },
    "content": {
      "p1": "Espinacas (75g) · Acelgas (100g) · Leche sin lactosa (80ml)",
      "p2": "Maicena (5g) · Huevos (2) · Parmesano rallado (10g) · AOVE (5ml)",
      "shopping": [
        "Espinacas (75g)",
        "Acelgas (100g)",
        "Leche sin lactosa (80ml)",
        "Maicena (5g)",
        "Huevos (2)",
        "Parmesano rallado (10g)",
        "AOVE (5ml)"
      ],
      "recipe": [
        "Cuece las espinacas y las acelgas 5 min y escúrrelas.",
        "Haz una crema rápida con la leche y la maicena, añade la verdura picada y el parmesano.",
        "Sirve con los huevos escalfados, fritos en poco aceite o en tortilla."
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
      "fila": 131,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Variante de «Espaguetis a la boloñesa» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_pasta_integral_al_pomodoro_con_ternera_magra",
    "identity": {
      "id": "rec_polenta_con_bolonesa_de_ternera",
      "title": "Polenta con boloñesa de ternera",
      "emoji": "🍲",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "pasta",
      "tags": [
        "recetarios",
        "cereal"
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
      "baseKcal": 486,
      "baseP": 33,
      "baseF": 18,
      "baseC": 48,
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
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Polenta, sémola de maíz (60g) · Carne picada de ternera (110g) · Zanahoria (40g)",
      "p2": "Tomate triturado (100g) · Parmesano rallado (10g) · AOVE (10ml)",
      "shopping": [
        "Polenta, sémola de maíz (60g)",
        "Carne picada de ternera (110g)",
        "Zanahoria (40g)",
        "Tomate triturado (100g)",
        "Parmesano rallado (10g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Haz una boloñesa con la zanahoria picada, la carne y el tomate; 20 min.",
        "Cuece la polenta en agua con sal, removiendo, 5–8 min.",
        "Sirve la polenta con la boloñesa y el parmesano."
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
      "fila": 132,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí (con pasta sin gluten)",
      "frecuencia": "Ocasional"
    },
    "identity": {
      "id": "rec_espaguetis_al_pesto_de_avellanas_con_pavo",
      "title": "Espaguetis sin gluten al pesto de avellanas con pavo",
      "emoji": "🍝",
      "protein": "pavo",
      "proteinType": "ave",
      "plateType": "pasta",
      "tags": [
        "recetarios",
        "cereal"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": true,
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 650,
      "baseP": 44,
      "baseF": 28,
      "baseC": 51,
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
      "tiempo": 20,
      "familiar": true
    },
    "content": {
      "p1": "Pasta sin gluten (70g) · Avellanas (15g) · Parmesano (15g)",
      "p2": "Pechuga de pavo (120g) · AOVE (15ml)",
      "shopping": [
        "Pasta sin gluten (70g)",
        "Albahaca fresca (1 puñado)",
        "Avellanas (15g)",
        "Parmesano (15g)",
        "AOVE (15ml)",
        "Pechuga de pavo (120g)"
      ],
      "recipe": [
        "Tritura la albahaca, las avellanas, el parmesano y el aceite.",
        "Cuece la pasta sin gluten y mézclala con el pesto.",
        "Sirve con el pavo a la plancha.",
        "Sirve cualquier pasta sin gluten; en la receta original, unos espaguetis sin gluten."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "media",
      "shelfLifeDays": 3,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "pasta",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 135,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional"
    },
    "identity": {
      "id": "rec_hamburguesa_de_conejo_con_boniato_y_kale",
      "title": "Hamburguesa de conejo con boniato y kale",
      "emoji": "🍔",
      "protein": "conejo",
      "proteinType": "carne",
      "plateType": "plancha_verdura",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 412,
      "baseP": 34,
      "baseF": 21,
      "baseC": 23,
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
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Conejo picado (130g) · Boniato (75g) · Kale (60g)",
      "p2": "Huevo (½) · Pan sin gluten, rallado (10g) · AOVE (10ml)",
      "shopping": [
        "Conejo picado (130g)",
        "Boniato (75g)",
        "Kale (60g)",
        "Huevo (½)",
        "Pan sin gluten, rallado (10g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Amasa la carne con el huevo, el pan sin gluten rallado y sal y forma la hamburguesa.",
        "Asa el boniato en gajos a 200 °C 25 min.",
        "Haz la hamburguesa a la plancha y saltea la kale 3 min.",
        "En vez del conejo puede usarse pavo picado."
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
      "plateType": "plancha_verdura",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 137,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Variante de «Sardinas asadas con cachelos» (de esta hoja)",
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
      "id": "rec_sardinas_al_horno_con_ensalada_de_arroz",
      "title": "Sardinas al horno con ensalada de arroz",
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
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 620,
      "baseP": 41,
      "baseF": 27,
      "baseC": 53,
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
        "highCarb": true
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Sardinas (200g) · Arroz (60g) · Aceitunas (15g)",
      "p2": "Rabanitos (3) · Brotes verdes (30g) · AOVE (10ml)",
      "shopping": [
        "Sardinas (200g)",
        "Arroz (60g)",
        "Aceitunas (15g)",
        "Alcaparras (1 cdita)",
        "Rabanitos (3)",
        "Brotes verdes (30g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Hornea las sardinas a 200 °C 10–12 min.",
        "Cuece el arroz, enfríalo y mézclalo con las aceitunas, las alcaparras, los rabanitos en láminas y los brotes.",
        "Aliña y sirve con las sardinas."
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
      "fila": 29,
      "fuente": [
        "Rosiña",
        "Menús (truchas a la molinera)",
        "Cunqueiro (341)"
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
      "id": "rec_trucha_a_la_plancha_con_jamon_y_almendras",
      "title": "Trucha a la plancha con jamón y almendras",
      "emoji": "🐟",
      "protein": "trucha",
      "proteinType": "pescado",
      "plateType": "pescado_plancha",
      "tags": [
        "recetarios",
        "pescado"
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
      "baseKcal": 363,
      "baseP": 37,
      "baseF": 22,
      "baseC": 4,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "trucha",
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
      "tiempo": 20,
      "familiar": true
    },
    "content": {
      "p1": "Trucha abierta (180g) · Jamón serrano (20g) · Almendras laminadas (8g)",
      "p2": "Lechuga (100g) · Tomate (50g) · AOVE (8ml)",
      "shopping": [
        "Trucha abierta (180g)",
        "Jamón serrano (20g)",
        "Almendras laminadas (8g)",
        "Lechuga (100g)",
        "Tomate (50g)",
        "AOVE (8ml)"
      ],
      "recipe": [
        "Pon el jamón dentro de la trucha.",
        "Hazla a la plancha 4 min por lado.",
        "Tuesta las almendras en la misma sartén y échalas por encima.",
        "Opcional: patata, 100 g."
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
      "plateType": "pescado_plancha"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 71,
      "fuente": [
        "Cunqueiro (352)"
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
      "id": "rec_cerdo_guisado_con_pimientos",
      "title": "Cerdo guisado con pimientos",
      "emoji": "🥩",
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
        "pimientos",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 431,
      "baseP": 36,
      "baseF": 17,
      "baseC": 34,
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
      "p1": "Magro de cerdo, aguja o lomo (130g) · Pimiento rojo (80g) · Pimiento verde (60g)",
      "p2": "Cebolla (50g) · Tomate (50g) · Patata (150g) · AOVE (10ml)",
      "shopping": [
        "Magro de cerdo, aguja o lomo (130g)",
        "Pimiento rojo (80g)",
        "Pimiento verde (60g)",
        "Cebolla (50g)",
        "Tomate (50g)",
        "Pimentón dulce (½ cdita)",
        "Patata (150g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el cerdo en tacos.",
        "Añade la cebolla y los pimientos en tiras, 10 min; luego el tomate y el pimentón.",
        "Cubre a medias de agua y cuece 30 min con la patata."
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
      "fila": 124,
      "fuente": [
        "Guía AEG baja en FODMAP"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí (con fideos sin gluten)",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_fideos_a_la_cazuela_con_magro_de_cerdo",
      "title": "Fideos sin gluten a la cazuela con magro de cerdo",
      "emoji": "🍜",
      "protein": "cerdo",
      "proteinType": "carne",
      "plateType": "pasta",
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
      "baseKcal": 519,
      "baseP": 38,
      "baseF": 17,
      "baseC": 54,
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
        "highCarb": true
      },
      "lightMealCompatible": false,
      "avoidInAggressiveCut": false,
      "tiempo": 35,
      "familiar": true
    },
    "content": {
      "p1": "Fideos sin gluten, gruesos (70g) · Magro de cerdo (120g) · Pimiento rojo (30g)",
      "p2": "Tomate rallado (50g) · AOVE (10ml)",
      "shopping": [
        "Fideos sin gluten, gruesos (70g)",
        "Magro de cerdo (120g)",
        "Pimiento rojo (30g)",
        "Tomate rallado (50g)",
        "Pimentón dulce (½ cdita)",
        "Caldo casero (300ml)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el cerdo en tacos.",
        "Añade el pimiento y el tomate con el pimentón; 5 min.",
        "Echa el caldo caliente y, al hervir, los fideos sin gluten; 10–12 min hasta que estén tiernos y caldosos."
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
      "tempFeel": "muy_caliente",
      "plateType": "pasta"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 75,
      "fuente": [
        "Rosiña",
        "Cunqueiro (362)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional (otoño)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_cerdo_con_castanas",
      "title": "Cerdo con castañas",
      "emoji": "🌰",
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
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 416,
      "baseP": 32,
      "baseF": 18,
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
      "p1": "Magro de cerdo (130g) · Castañas peladas (80g) · Cebolla (50g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Magro de cerdo (130g)",
        "Castañas peladas (80g)",
        "Cebolla (50g)",
        "Vino blanco (40ml)",
        "Laurel (1 hoja)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora el cerdo en tacos.",
        "Añade la cebolla, luego el vino y las castañas.",
        "Cubre a medias de agua y cuece 35 min hasta que las castañas estén tiernas."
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
      "plateType": "guiso",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 31,
      "fuente": [
        "Menús",
        "Cunqueiro (7)"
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
      "id": "rec_calamares_en_su_tinta_con_arroz_blanco",
      "title": "Calamares en su tinta con arroz blanco",
      "emoji": "🦑",
      "protein": "calamares",
      "proteinType": "marisco",
      "plateType": "en_salsa",
      "tags": [
        "recetarios",
        "marisco"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 450,
      "baseP": 27,
      "baseF": 12,
      "baseC": 59,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "calamares",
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
      "tiempo": 45,
      "familiar": true
    },
    "content": {
      "p1": "Calamar limpio (150g) · Cebolla (80g) · Tomate (50g)",
      "p2": "Arroz (60g) · AOVE (10ml)",
      "shopping": [
        "Calamar limpio (150g)",
        "Cebolla (80g)",
        "Tomate (50g)",
        "Ajo (1 diente)",
        "Vino blanco (30ml)",
        "Tinta de calamar (1 sobre)",
        "Arroz (60g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Pocha la cebolla y el ajo 12 min; añade el tomate.",
        "Echa el calamar en anillas y el vino; 5 min.",
        "Disuelve la tinta en un poco de agua, añádela y cuece tapado 25 min.",
        "Sirve con arroz blanco."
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
      "fila": 43,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (placas y harina sin gluten)",
      "frecuencia": "Ocasional (bechamel)"
    },
    "identity": {
      "id": "rec_canelones_de_carne",
      "title": "Canelones de carne",
      "emoji": "🥘",
      "protein": "ternera",
      "proteinType": "carne",
      "plateType": "gratinado",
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
      "baseKcal": 409,
      "baseP": 33,
      "baseF": 13,
      "baseC": 38,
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
      "tiempo": 50,
      "familiar": true
    },
    "content": {
      "p1": "Placas de canelón (4, 30g) · Carne picada (100g) · Cebolla (40g)",
      "p2": "Tomate frito (40g) · Leche semidesnatada (120ml) · Harina (10g) · Queso rallado (10g) · AOVE (5ml)",
      "shopping": [
        "Placas de canelón (4, 30g)",
        "Carne picada (100g)",
        "Cebolla (40g)",
        "Tomate frito (40g)",
        "Leche semidesnatada (120ml)",
        "Harina (10g)",
        "AOVE (5ml)",
        "Queso rallado (10g)"
      ],
      "recipe": [
        "Cuece las placas según el paquete.",
        "Haz el relleno: cebolla pochada, carne y tomate, 10 min.",
        "Haz una bechamel ligera con el aceite, la harina y la leche.",
        "Rellena, cubre con la bechamel y el queso y gratina 15 min."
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
      "plateType": "gratinado",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 23,
      "fuente": [
        "Rosiña (tortilla de liscos)",
        "Cunqueiro (136)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (otoño)"
    },
    "grupo": "grupo_tortilla_de_setas",
    "identity": {
      "id": "rec_tortilla_de_setas",
      "title": "Tortilla de setas",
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
        "champiñones",
        "lechuga"
      ]
    },
    "nutrition": {
      "baseKcal": 302,
      "baseP": 17,
      "baseF": 22,
      "baseC": 9,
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
      "tiempo": 20,
      "familiar": true
    },
    "content": {
      "p1": "Huevos (2) · Setas variadas (150g) · Cebolleta (30g)",
      "p2": "Lechuga (100g) · AOVE (10ml)",
      "shopping": [
        "Huevos (2)",
        "Setas variadas (150g)",
        "Cebolleta (30g)",
        "Ajo (1 diente)",
        "Lechuga (100g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Saltea la cebolleta, el ajo y las setas troceadas a fuego fuerte 6 min.",
        "Mézclalas con los huevos batidos.",
        "Cuaja la tortilla y sírvela con la ensalada."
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
      "fila": 25,
      "fuente": [
        "Menús",
        "Rosiña",
        "Cunqueiro (99)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (harina y pan sin gluten)",
      "frecuencia": "Ocasional (frito)"
    },
    "identity": {
      "id": "rec_huevos_encapotados_con_salsa_de_tomate",
      "title": "Huevos encapotados con salsa de tomate",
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
        "tomate",
        "lechuga"
      ]
    },
    "nutrition": {
      "baseKcal": 444,
      "baseP": 22,
      "baseF": 30,
      "baseC": 23,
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
      "p1": "Huevos (2½) · Harina (10g) · Pan rallado (15g)",
      "p2": "Tomate frito (100g) · Lechuga (65g) · Tomate (35g) · AOVE (15ml)",
      "shopping": [
        "Huevos (2½)",
        "Harina (10g)",
        "Pan rallado (15g)",
        "AOVE (15ml)",
        "Tomate frito (100g)",
        "Lechuga (65g)",
        "Tomate (35g)"
      ],
      "recipe": [
        "Fríe los huevos poco hechos, escúrrelos y deja que se enfríen.",
        "Recórtalos y pásalos por harina, huevo batido y pan rallado.",
        "Fríelos rápido en aceite muy caliente.",
        "Sírvelos sobre la salsa de tomate, con ensalada.",
        "El medio huevo de más es para rebozar.",
        "El aceite es el que absorbe la fritura."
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
      "plateType": "huevo_plancha",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 34,
      "fuente": [
        "Menús"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (harina sin gluten)",
      "frecuencia": "Ocasional (frito)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_calamares_a_la_romana_con_ensalada",
      "title": "Calamares a la romana con ensalada",
      "emoji": "🦑",
      "protein": "calamares",
      "proteinType": "marisco",
      "plateType": "bocado_mano",
      "tags": [
        "recetarios",
        "marisco"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": [
        "lechuga",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 431,
      "baseP": 30,
      "baseF": 20,
      "baseC": 33,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "calamares",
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
      "p1": "Calamar en anillas (150g) · Harina (20g) · Huevo (½)",
      "p2": "Lechuga (100g) · Tomate (50g) · Pan (30g) · AOVE (15ml)",
      "shopping": [
        "Calamar en anillas (150g)",
        "Harina (20g)",
        "Huevo (½)",
        "AOVE (15ml)",
        "Limón (¼)",
        "Lechuga (100g)",
        "Tomate (50g)",
        "Pan (30g)"
      ],
      "recipe": [
        "Seca bien las anillas.",
        "Pásalas por harina y huevo batido.",
        "Fríelas en aceite muy caliente 1–2 min y escúrrelas.",
        "Sirve con limón y ensalada.",
        "El aceite es el que absorbe la fritura."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "bocado_mano",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 55,
      "fuente": [
        "Menús"
      ],
      "relacion": "Variante de «Croquetas caseras de jamón al airfryer con ensalada»",
      "sinGluten": "Adaptable (harina y pan sin gluten)",
      "frecuencia": "Ocasional (frito)"
    },
    "grupo": "grupo_croquetas_caseras_de_jamon_al_airfryer_con_ensalada",
    "identity": {
      "id": "rec_croquetas_de_pollo_con_ensalada",
      "title": "Croquetas de pollo con ensalada",
      "emoji": "🍗",
      "protein": "pollo",
      "proteinType": "ave",
      "plateType": "bocado_mano",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": true,
      "verdura": [
        "lechuga",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 375,
      "baseP": 25,
      "baseF": 18,
      "baseC": 28,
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
      "p1": "Pechuga de pollo cocida (60g) · Leche semidesnatada (120ml) · Harina (15g)",
      "p2": "Cebolla (20g) · Huevo (½) · Pan rallado (15g) · Lechuga (100g) · Tomate (50g) · AOVE o mantequilla (10g)",
      "shopping": [
        "Pechuga de pollo cocida (60g)",
        "Leche semidesnatada (120ml)",
        "Harina (15g)",
        "AOVE o mantequilla (10g)",
        "Cebolla (20g)",
        "Huevo (½)",
        "Pan rallado (15g)",
        "Lechuga (100g)",
        "Tomate (50g)"
      ],
      "recipe": [
        "Pocha la cebolla, añade la harina y tuéstala 2 min.",
        "Echa la leche poco a poco hasta tener una masa espesa; añade el pollo.",
        "Enfría la masa en la nevera al menos 2 h.",
        "Forma las croquetas, pásalas por huevo y pan rallado y fríelas o hazlas en freidora de aire a 200 °C 10 min.",
        "El pollo puede ser cocido o asado de otro día, desmigado."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 2,
      "energiaCocina": "medio",
      "momento": [
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "bocado_mano",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 81,
      "fuente": [
        "Cunqueiro (421)",
        "Menús (pechugas de pollo rellenas)"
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
      "id": "rec_pechugas_de_pollo_rellenas_de_jamon_y_queso",
      "title": "Pechugas de pollo rellenas de jamón y queso",
      "emoji": "🍗",
      "protein": "pollo",
      "proteinType": "ave",
      "plateType": "relleno",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": true,
      "verdura": [
        "lechuga",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 261,
      "baseP": 40,
      "baseF": 9,
      "baseC": 4,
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
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Pechuga de pollo (140g) · Jamón cocido (20g) · Queso en loncha (15g)",
      "p2": "Lechuga (100g) · Tomate (50g) · AOVE (5ml)",
      "shopping": [
        "Pechuga de pollo (140g)",
        "Jamón cocido (20g)",
        "Queso en loncha (15g)",
        "Lechuga (100g)",
        "Tomate (50g)",
        "AOVE (5ml)"
      ],
      "recipe": [
        "Rellena la pechuga con el jamón y el queso y ciérrala con un palillo.",
        "Hazla en la sartén o al horno a 200 °C 20 min.",
        "Sirve con ensalada (y patata asada si hace falta hidrato).",
        "Opcional: patata, 120 g."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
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
      "fila": 85,
      "fuente": [
        "Menús (tortillas con champiñones)"
      ],
      "relacion": "Variante de «Tortilla de setas» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_tortilla_de_setas",
    "identity": {
      "id": "rec_tortilla_de_champinones",
      "title": "Tortilla de champiñones",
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
        "champiñones",
        "lechuga"
      ]
    },
    "nutrition": {
      "baseKcal": 287,
      "baseP": 17,
      "baseF": 20,
      "baseC": 10,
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
      "p1": "Huevos (2) · Champiñones (150g) · Cebolla (30g)",
      "p2": "Lechuga (65g) · Tomate (35g) · AOVE (8ml)",
      "shopping": [
        "Huevos (2)",
        "Champiñones (150g)",
        "Cebolla (30g)",
        "Lechuga (65g)",
        "Tomate (35g)",
        "AOVE (8ml)"
      ],
      "recipe": [
        "Saltea la cebolla y los champiñones laminados 6 min.",
        "Mézclalos con los huevos.",
        "Cuaja la tortilla y sírvela con la ensalada."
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
      "fila": 87,
      "fuente": [
        "Cunqueiro (137)"
      ],
      "relacion": "Variante de «Tortilla de atún en escabeche con ensalada de tomate» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_tortilla_de_atun_en_escabeche_con_ensalada_de_tomate",
    "identity": {
      "id": "rec_tortilla_de_mejillones",
      "title": "Tortilla de mejillones",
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
        "lechuga"
      ]
    },
    "nutrition": {
      "baseKcal": 285,
      "baseP": 21,
      "baseF": 21,
      "baseC": 4,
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
      "p1": "Huevos (2) · Mejillones cocidos sin concha (60g) · Cebolla (30g)",
      "p2": "Lechuga (65g) · Tomate (35g) · AOVE (8ml)",
      "shopping": [
        "Huevos (2)",
        "Mejillones cocidos sin concha (60g)",
        "Cebolla (30g)",
        "Lechuga (65g)",
        "Tomate (35g)",
        "AOVE (8ml)"
      ],
      "recipe": [
        "Pocha la cebolla.",
        "Añade los mejillones picados y mézclalo con los huevos.",
        "Cuaja la tortilla y sírvela con la ensalada."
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
      "fila": 92,
      "fuente": [
        "Menús (budín de pescado, pastel de bonito frío, budín fino de pescado)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_pastel_de_pescado",
      "title": "Pastel de pescado",
      "emoji": "🐟",
      "protein": "merluza",
      "proteinType": "pescado",
      "plateType": "pescado_horno",
      "tags": [
        "recetarios",
        "pescado"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": true,
      "verdura": [
        "tomate",
        "lechuga"
      ]
    },
    "nutrition": {
      "baseKcal": 239,
      "baseP": 30,
      "baseF": 10,
      "baseC": 7,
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
      "p1": "Pescado blanco cocido (120g) · Huevos (1) · Tomate frito (40g)",
      "p2": "Leche semidesnatada (40ml) · Lechuga (100g) · Tomate (50g)",
      "shopping": [
        "Pescado blanco cocido (120g)",
        "Huevos (1)",
        "Tomate frito (40g)",
        "Leche semidesnatada (40ml)",
        "Lechuga (100g)",
        "Tomate (50g)"
      ],
      "recipe": [
        "Desmiga el pescado y mézclalo con el huevo batido, la leche y el tomate.",
        "Hornea en un molde al baño maría a 180 °C 30 min.",
        "Sírvelo frío o templado con ensalada."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 2,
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
      "fila": 44,
      "fuente": [
        "Cunqueiro (455)",
        "Menús (cinta de cerdo asada)"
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
    "grupo": "grupo_lomo_de_cerdo_asado_con_manzanas",
    "identity": {
      "id": "rec_lomo_de_cerdo_asado_con_manzanas",
      "title": "Lomo de cerdo asado con manzanas",
      "emoji": "🍎",
      "protein": "cerdo",
      "proteinType": "carne",
      "plateType": "asado",
      "tags": [
        "recetarios",
        "carne"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 453,
      "baseP": 27,
      "baseF": 21,
      "baseC": 39,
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
      "tiempo": 50,
      "familiar": true
    },
    "content": {
      "p1": "Cinta de lomo de cerdo (130g) · Manzana reineta (1, 150g) · Cebolla (50g)",
      "p2": "Patata (120g) · AOVE (10ml)",
      "shopping": [
        "Cinta de lomo de cerdo (130g)",
        "Manzana reineta (1, 150g)",
        "Cebolla (50g)",
        "Vino blanco (30ml)",
        "Patata (120g)",
        "Tomillo (1 pizca)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Dora la pieza entera en una sartén.",
        "En una bandeja pon la cebolla en juliana, la manzana en gajos y la patata en rodajas finas.",
        "Coloca el lomo encima, riega con el vino y hornea a 180 °C 35–40 min.",
        "Deja reposar 5 min y filetea."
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
      "plateType": "asado"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 14,
      "fuente": [
        "Menús",
        "Cunqueiro (369)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Ocasional",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_chuletillas_de_cordero_con_ensalada",
      "title": "Chuletillas de cordero con ensalada",
      "emoji": "🍖",
      "protein": "cordero",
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
        "lechuga",
        "tomate"
      ]
    },
    "nutrition": {
      "baseKcal": 566,
      "baseP": 28,
      "baseF": 40,
      "baseC": 24,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "cordero",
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
      "tiempo": 15,
      "familiar": true
    },
    "content": {
      "p1": "Chuletillas de cordero (150g) · Lechuga (80g) · Tomate (100g)",
      "p2": "Cebolleta (20g) · Patata (120g) · AOVE (10ml)",
      "shopping": [
        "Chuletillas de cordero (150g)",
        "Lechuga (80g)",
        "Tomate (100g)",
        "Cebolleta (20g)",
        "Patata (120g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Sala las chuletillas y hazlas en la plancha muy caliente, 2 min por lado.",
        "Prepara la ensalada.",
        "Acompaña con la patata asada."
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
      "plateType": "plancha_verdura",
      "ocasional": true
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 33,
      "fuente": [
        "Menús",
        "Rosiña",
        "Cunqueiro (130)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (sin pan ni fideos)",
      "frecuencia": "Semanal",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_sopa_de_pescado",
      "title": "Sopa de pescado",
      "emoji": "🍲",
      "protein": "merluza",
      "proteinType": "pescado",
      "plateType": "sopa_crema",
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
      "baseKcal": 303,
      "baseP": 35,
      "baseF": 12,
      "baseC": 15,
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
      "tiempo": 30,
      "familiar": true
    },
    "content": {
      "p1": "Pescado blanco, merluza o rape (150g) · Gambas (40g) · Cebolla (40g)",
      "p2": "Tomate (50g) · Pimiento verde (30g) · Pan (20g) · AOVE (8ml)",
      "shopping": [
        "Pescado blanco, merluza o rape (150g)",
        "Gambas (40g)",
        "Cebolla (40g)",
        "Tomate (50g)",
        "Pimiento verde (30g)",
        "Ajo (1 diente)",
        "Pan (20g)",
        "Fumet de pescado (350ml)",
        "AOVE (8ml)"
      ],
      "recipe": [
        "Sofríe la cebolla, el pimiento y el ajo; añade el tomate.",
        "Echa el fumet y el pan (o los fideos); 10 min.",
        "Añade el pescado en tacos y las gambas; 4 min más.",
        "El pan puede ser del día anterior; en vez del pan pueden usarse 20 g de fideos."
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
      "tempFeel": "muy_caliente",
      "plateType": "sopa_crema"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 116,
      "fuente": [
        "Rosiña (caldo de gallina)",
        "Cunqueiro (72)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Adaptable (fideos sin gluten)",
      "frecuencia": "Semanal (invierno)"
    },
    "identity": {
      "id": "rec_caldo_de_gallina_con_fideos",
      "title": "Caldo de gallina con fideos",
      "emoji": "🍜",
      "protein": "pollo",
      "proteinType": "ave",
      "plateType": "sopa_crema",
      "tags": [
        "recetarios",
        "ave"
      ],
      "containsGluten": true,
      "glutenFreeAdaptable": true,
      "containsLactosa": false,
      "verdura": []
    },
    "nutrition": {
      "baseKcal": 255,
      "baseP": 28,
      "baseF": 9,
      "baseC": 14,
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
      "p1": "Fideos finos (20g) · Pechuga de pollo cocida (100g) · Huevo duro (½)",
      "p2": "",
      "shopping": [
        "Caldo de gallina o pollo casero (350ml)",
        "Fideos finos (20g)",
        "Pechuga de pollo cocida (100g)",
        "Huevo duro (½)"
      ],
      "recipe": [
        "Cuece el caldo con huesos de pollo, puerro y zanahoria 1 h (o usa caldo hecho).",
        "Cuece los fideos en el caldo 4 min.",
        "Sirve con el pollo desmigado y el huevo picado.",
        "El pollo puede ser el desmigado del caldo."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "media",
      "shelfLifeDays": 2,
      "energiaCocina": "bajo",
      "momento": [
        "cena"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "sopa_crema"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 38,
      "fuente": [
        "Cunqueiro (161–163)",
        "Menús",
        "Rosiña (judías verdes con jamón)"
      ],
      "relacion": "Nuevo (en el catálogo, la judía verde solo sale de guarnición)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_judias_verdes_con_tomate",
    "identity": {
      "id": "rec_judias_verdes_con_tomate",
      "title": "Judías verdes con tomate y huevo duro",
      "emoji": "🫛",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "plancha_verdura",
      "tags": [
        "recetarios",
        "vegetal"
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
      "baseKcal": 326,
      "baseP": 20,
      "baseF": 20,
      "baseC": 15,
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
      "tiempo": 25,
      "familiar": true
    },
    "content": {
      "p1": "Judías verdes (200g) · Tomate triturado (100g) · Cebolla (40g)",
      "p2": "Huevo duro (2) · AOVE (8ml)",
      "shopping": [
        "Judías verdes (200g)",
        "Tomate triturado (100g)",
        "Cebolla (40g)",
        "Ajo (1 diente)",
        "Huevo duro (2)",
        "AOVE (8ml)"
      ],
      "recipe": [
        "Cuece los huevos 10 min, enfríalos y pélalos.",
        "Cuece las judías troceadas 10–12 min.",
        "Sofríe la cebolla y el ajo, añade el tomate y cuece 10 min.",
        "Junta las judías con la salsa (y el jamón) 3 min.",
        "Sirve con los huevos duros en cuartos.",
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
        "comida",
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "plancha_verdura"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 115,
      "fuente": [
        "Rosiña (judías verdes con jamón)",
        "Cunqueiro (162)"
      ],
      "relacion": "Variante de «Judías verdes con tomate» (de esta hoja)",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "grupo": "grupo_judias_verdes_con_tomate",
    "identity": {
      "id": "rec_judias_verdes_con_jamon",
      "title": "Judías verdes con jamón y huevo escalfado",
      "emoji": "🫛",
      "protein": "jamon",
      "proteinType": "carne",
      "plateType": "plancha_verdura",
      "tags": [
        "recetarios",
        "vegetal"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "judias"
      ]
    },
    "nutrition": {
      "baseKcal": 288,
      "baseP": 19,
      "baseF": 20,
      "baseC": 9,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "jamon",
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
      "p1": "Judías verdes (200g) · Jamón serrano en taquitos (25g) · Cebolla (30g)",
      "p2": "Huevo (1) · AOVE (8ml)",
      "shopping": [
        "Judías verdes (200g)",
        "Jamón serrano en taquitos (25g)",
        "Cebolla (30g)",
        "Huevo (1)",
        "AOVE (8ml)"
      ],
      "recipe": [
        "Cuece las judías (y la patata) 12 min.",
        "Sofríe la cebolla y el jamón.",
        "Saltea las judías en el sofrito 2 min.",
        "Escalfa el huevo 3 min en agua a punto de hervir con un chorrito de vinagre y sírvelo encima.",
        "Opcional: patata, 80 g."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "media",
      "shelfLifeDays": 3,
      "energiaCocina": "bajo",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "plancha_verdura"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 39,
      "fuente": [
        "Cunqueiro (141)",
        "Menús (acelgas rehogadas)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal"
    },
    "identity": {
      "id": "rec_acelgas_con_patata_y_pimenton",
      "title": "Acelgas con patata, pimentón y huevo escalfado",
      "emoji": "🥬",
      "protein": "huevo",
      "proteinType": "huevo",
      "plateType": "plancha_verdura",
      "tags": [
        "recetarios",
        "vegetal"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "acelgas"
      ]
    },
    "nutrition": {
      "baseKcal": 285,
      "baseP": 14,
      "baseF": 16,
      "baseC": 22,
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
      "p1": "Acelgas (250g) · Patata (100g) · Huevo (1)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Acelgas (250g)",
        "Patata (100g)",
        "Ajo (1 diente)",
        "Pimentón dulce (½ cdita)",
        "Huevo (1)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Cuece la patata en trozos 10 min; añade las acelgas troceadas 6 min más; escurre.",
        "Dora el ajo laminado, aparta y añade el pimentón.",
        "Riega la verdura con la ajada.",
        "Escalfa el huevo 3 min en agua a punto de hervir con un chorrito de vinagre y sírvelo encima."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "caliente",
      "plateType": "plancha_verdura"
    }
  },
  {
    "freeForm": true,
    "recetarios": {
      "fila": 114,
      "fuente": [
        "Menús (repollo con patatas)"
      ],
      "relacion": "Nuevo",
      "sinGluten": "Sí",
      "frecuencia": "Semanal (invierno)",
      "provisional": [
        "leftoverQuality",
        "shelfLifeDays",
        "batchable"
      ]
    },
    "identity": {
      "id": "rec_repollo_con_patatas",
      "title": "Repollo con patatas y lacón",
      "emoji": "🥬",
      "protein": "lacon",
      "proteinType": "carne",
      "plateType": "guiso",
      "tags": [
        "recetarios",
        "vegetal"
      ],
      "containsGluten": false,
      "glutenFreeAdaptable": false,
      "containsLactosa": false,
      "verdura": [
        "repollo"
      ]
    },
    "nutrition": {
      "baseKcal": 425,
      "baseP": 23,
      "baseF": 19,
      "baseC": 40,
      "energyDensity": "medium"
    },
    "scaling": {
      "primario": "lacon",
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
      "tiempo": 25,
      "familiar": true
    },
    "content": {
      "p1": "Repollo (250g) · Patata (150g) · Lacón cocido (80g)",
      "p2": "AOVE (10ml)",
      "shopping": [
        "Repollo (250g)",
        "Patata (150g)",
        "Ajo (1 diente)",
        "Pimentón dulce (½ cdita)",
        "Lacón cocido (80g)",
        "AOVE (10ml)"
      ],
      "recipe": [
        "Cuece el repollo en tiras y la patata en trozos 20 min; escurre.",
        "Rehoga con el ajo y el pimentón.",
        "Calienta el lacón en lonchas en el agua de la verdura los últimos 5 min y sírvelo con ella."
      ]
    },
    "engine2": {
      "rol": "rotativo",
      "batchable": false,
      "leftoverQuality": "baja",
      "shelfLifeDays": 1,
      "energiaCocina": "bajo",
      "momento": [
        "comida",
        "cena"
      ],
      "tempFeel": "muy_caliente",
      "plateType": "guiso"
    }
  }
]);
