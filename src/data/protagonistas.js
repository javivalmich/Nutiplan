/* ────────────────────────────────────────────────────────────────
 * protagonistas.js — protagonistas de cada plato redactado, de dieta o de los recetarios
 * ────────────────────────────────────────────────────────────────
 * GENERADO por scripts/quitar-ingredientes/generar.mjs a partir de
 * scripts/quitar-ingredientes/ingredientes-por-plato.csv. No editar a mano: se cambia el CSV
 * y se vuelve a generar.
 * Encargo «quitar ingredientes en vez de quitar platos» (2026-12-16).
 * ──────────────────────────────────────────────────────────────── */

// Por id de plato: protagonistas (si la persona no come uno, el plato no sale), lo que se quita sin más y lo que se
// cambia ([ingrediente, sustituto]). Los platos de plantilla no están: su protagonista es la proteína de la tupla.
export const PROTAGONISTAS = Object.freeze({
  "gazpacho_huevo_atun": {
    "protagonistas": [
      "Tomate maduro"
    ],
    "seQuita": [
      "Pepino",
      "Ajo",
      "Huevo",
      "Atún al natural"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Pan duro + para tostar",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Vinagre de Jerez",
        "Limón"
      ]
    ]
  },
  "pisto_manchego_huevo": {
    "protagonistas": [
      "Calabacín",
      "Tomate triturado",
      "Huevos"
    ],
    "seQuita": [
      "Ajo",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pan integral",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "cocido_express": {
    "protagonistas": [
      "Garbanzos en remojo"
    ],
    "seQuita": [
      "Pollo",
      "Lacón",
      "Chorizo dulce",
      "Hueso de jamón"
    ],
    "seCambia": [
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Repollo",
        "Judía verde o brócoli"
      ],
      [
        "Fideos finos",
        "Pasta sin gluten o arroz"
      ]
    ]
  },
  "fabada_simplificada": {
    "protagonistas": [
      "Fabes asturianas en remojo",
      "Chorizo asturiano",
      "Morcilla asturiana"
    ],
    "seQuita": [
      "Panceta curada",
      "Ajo",
      "Azafrán",
      "Pimentón dulce",
      "Laurel"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "fideua_marisco": {
    "protagonistas": [
      "Fideos finos"
    ],
    "seQuita": [
      "Gambas peladas",
      "Calamares",
      "Mejillones",
      "Ajo",
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Tomate rallado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Fumet de pescado",
        "Caldo de verduras"
      ],
      [
        "Alioli",
        "Yogur natural con limón"
      ]
    ]
  },
  "papas_mojo_pollo": {
    "protagonistas": [
      "Patatas pequeñas",
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Ajo",
      "Comino",
      "Pimentón dulce",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Pimiento rojo seco",
        "Calabacín"
      ],
      [
        "Vinagre de vino",
        "Limón"
      ],
      [
        "Mezclum",
        "Otra hoja verde"
      ]
    ]
  },
  "caldo_gallego_grelos_completo": {
    "protagonistas": [
      "Grelos frescos"
    ],
    "seQuita": [
      "Lacón",
      "Chorizo gallego",
      "Unto"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Alubias blancas en remojo",
        "Patata o arroz (lo hace ya la guarnición de engine2)"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pan de pueblo",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "caldo_gallego_grelos_ligero": {
    "protagonistas": [
      "Grelos frescos",
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Ajo"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "caldo_gallego_repollo_completo": {
    "protagonistas": [
      "Repollo"
    ],
    "seQuita": [
      "Lacón",
      "Chorizo gallego",
      "Unto"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Alubias blancas en remojo",
        "Patata o arroz (lo hace ya la guarnición de engine2)"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pan de pueblo",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "paella_gambas_verduras": {
    "protagonistas": [
      "Arroz bomba",
      "Gambas peladas"
    ],
    "seQuita": [
      "Ajo",
      "Azafrán"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Tomate rallado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Guisantes",
        "Judía verde"
      ],
      [
        "Caldo de pescado",
        "Caldo de verduras"
      ]
    ]
  },
  "tortilla_patatas_completa": {
    "protagonistas": [
      "Patatas",
      "Huevos"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Cebolla dulce",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pan integral",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "ensaladilla_proteica": {
    "protagonistas": [
      "Patata"
    ],
    "seQuita": [
      "Atún en conserva al natural",
      "Huevos",
      "Pechuga de pollo cocida",
      "Aceitunas verdes",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Guisantes",
        "Judía verde"
      ],
      [
        "Mayonesa ligera",
        "Yogur natural con limón"
      ],
      [
        "Pimiento del piquillo",
        "Calabacín"
      ]
    ]
  },
  "ensalada_pasta": {
    "protagonistas": [
      "Pasta corta integral"
    ],
    "seQuita": [
      "Atún al natural",
      "Huevos",
      "Pepino",
      "Aceitunas negras",
      "Maíz",
      "Orégano"
    ],
    "seCambia": [
      [
        "Tomate cherry",
        "Pepino o pimiento"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vinagre",
        "Limón"
      ]
    ]
  },
  "empanada_gallega_atun": {
    "protagonistas": [
      "Masa para empanada",
      "Atún en conserva al natural"
    ],
    "seQuita": [
      "Huevo duro",
      "Pimentón dulce",
      "Huevo batido"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Tomate frito casero",
        "Tomate triturado casero"
      ],
      [
        "Mezclum",
        "Otra hoja verde"
      ]
    ]
  },
  "crema_calabacin_queso_huevo": {
    "protagonistas": [
      "Calabacín",
      "Huevos"
    ],
    "seQuita": [
      "Ajo",
      "Queso fresco batido",
      "Pimienta blanca"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Caldo de pollo",
        "Caldo de verduras o agua"
      ]
    ]
  },
  "moussaka_ligera": {
    "protagonistas": [
      "Berenjena",
      "Ternera picada magra"
    ],
    "seQuita": [
      "Ajo",
      "Queso rallado",
      "Canela",
      "Orégano",
      "Nuez moscada"
    ],
    "seCambia": [
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Leche desnatada",
        "Bebida vegetal sin azúcar"
      ],
      [
        "Harina",
        "Maicena o harina sin gluten"
      ]
    ]
  },
  "ensalada_griega_pollo": {
    "protagonistas": [
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Queso feta",
      "Pepino",
      "Aceitunas Kalamata",
      "Orégano",
      "Limón",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "shakshuka": {
    "protagonistas": [
      "Tomate triturado",
      "Huevos"
    ],
    "seQuita": [
      "Ajo",
      "Comino",
      "Pimentón ahumado",
      "Perejil fresco",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pan integral",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "hummus_pita_pollo": {
    "protagonistas": [
      "Garbanzos cocidos"
    ],
    "seQuita": [
      "Tahini",
      "Limón",
      "Ajo",
      "Pechuga de pollo",
      "Ras el hanout",
      "Pepino",
      "Perejil",
      "Comino"
    ],
    "seCambia": [
      [
        "Pita integral",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Tomate cherry",
        "Pepino o pimiento"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "pasta_carbonara": {
    "protagonistas": [
      "Pasta tipo spaghetti o rigatoni",
      "Guanciale o panceta curada",
      "Huevos"
    ],
    "seQuita": [
      "Pecorino romano",
      "Pimienta negra recién molida"
    ],
    "seCambia": []
  },
  "pasta_alla_norma": {
    "protagonistas": [
      "Pasta corta tipo rigatoni",
      "Berenjena",
      "Atún en conserva al natural"
    ],
    "seQuita": [
      "Ricotta salata",
      "Ajo",
      "Albahaca fresca"
    ],
    "seCambia": [
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ]
    ]
  },
  "risotto_setas_pollo": {
    "protagonistas": [
      "Arroz arborio o carnaroli",
      "Setas variadas",
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Ajo",
      "Parmesano",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Caldo de pollo",
        "Caldo de verduras o agua"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Mantequilla",
        "AOVE"
      ]
    ]
  },
  "pizza_proteica_casera": {
    "protagonistas": [
      "Harina integral",
      "Mozzarella light",
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Levadura química",
      "Orégano",
      "Albahaca fresca"
    ],
    "seCambia": [
      [
        "Yogur griego natural",
        "Yogur vegetal"
      ],
      [
        "Salsa de tomate triturado",
        "Tomate triturado casero"
      ]
    ]
  },
  "gnocchi_sorrentina": {
    "protagonistas": [
      "Gnocchi de patata",
      "Tomate triturado",
      "Mozzarella fresca"
    ],
    "seQuita": [
      "Ajo",
      "Parmesano",
      "Albahaca fresca",
      "Pimienta"
    ],
    "seCambia": []
  },
  "curry_garbanzos": {
    "protagonistas": [
      "Garbanzos cocidos"
    ],
    "seQuita": [
      "Ajo",
      "Jengibre fresco",
      "Cúrcuma",
      "Garam masala",
      "Comino"
    ],
    "seCambia": [
      [
        "Arroz basmati",
        "Quinoa o patata"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Leche de coco light",
        "Leche evaporada o bebida vegetal"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Cilantro fresco",
        "Perejil"
      ]
    ]
  },
  "pad_thai_gambas": {
    "protagonistas": [
      "Fideos de arroz",
      "Gambas peladas"
    ],
    "seQuita": [
      "Huevo",
      "Brotes de soja",
      "Ajo",
      "Cacahuetes tostados sin sal",
      "Azúcar moreno",
      "Lima",
      "Aceite de sésamo o girasol"
    ],
    "seCambia": [
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Salsa de pescado",
        "Sal y un chorrito de limón"
      ],
      [
        "Salsa de tamarindo",
        "Sal y un chorrito de limón"
      ],
      [
        "Cilantro",
        "Perejil"
      ]
    ]
  },
  "ramen_simplificado": {
    "protagonistas": [
      "Fideos ramen",
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Huevo",
      "Jengibre fresco",
      "Alga nori",
      "Aceite de sésamo"
    ],
    "seCambia": [
      [
        "Caldo de pollo",
        "Caldo de verduras o agua"
      ],
      [
        "Pak choi",
        "Judía verde o brócoli"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Miso blanco",
        "Sal y un chorrito de limón"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "wok_verduras_pollo": {
    "protagonistas": [
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Ajo",
      "Jengibre fresco",
      "Aceite de sésamo",
      "Semillas de sésamo"
    ],
    "seCambia": [
      [
        "Arroz jazmín o basmati",
        "Quinoa o patata"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Brócoli",
        "Judía verde o coliflor"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "gyozas_verduras": {
    "protagonistas": [
      "Obleas de gyoza",
      "Pollo picado"
    ],
    "seQuita": [
      "Ajo",
      "Jengibre fresco",
      "Pepino",
      "Semillas de sésamo",
      "Lima",
      "Aceite de sésamo"
    ],
    "seCambia": [
      [
        "Col china",
        "Judía verde o brócoli"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ],
      [
        "Mirin o vinagre",
        "Limón"
      ]
    ]
  },
  "tacos_pescado": {
    "protagonistas": [
      "Tortillas de maíz",
      "Merluza o pescado blanco"
    ],
    "seQuita": [
      "Lima",
      "Chile o tabasco",
      "Pimienta",
      "Comino"
    ],
    "seCambia": [
      [
        "Col morada",
        "Judía verde o brócoli"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ],
      [
        "Cilantro fresco",
        "Perejil"
      ],
      [
        "Yogur natural",
        "Yogur vegetal"
      ]
    ]
  },
  "tacos_carne": {
    "protagonistas": [
      "Tortillas de maíz",
      "Ternera tiras"
    ],
    "seQuita": [
      "Piña fresca",
      "Lima",
      "Salsa verde mexicana",
      "Achiote o pimentón ahumado",
      "Comino",
      "Orégano"
    ],
    "seCambia": [
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ],
      [
        "Cilantro fresco",
        "Perejil"
      ]
    ]
  },
  "quesadilla_fitness": {
    "protagonistas": [
      "Tortilla integral grande",
      "Pollo",
      "Queso bajo en grasa"
    ],
    "seQuita": [
      "Aguacate",
      "Lima",
      "Pimienta",
      "Comino"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Cilantro",
        "Perejil"
      ]
    ]
  },
  "burrito_legumbres": {
    "protagonistas": [
      "Tortilla integral grande",
      "Alubias negras cocidas"
    ],
    "seQuita": [
      "Maíz",
      "Aguacate",
      "Lima",
      "Comino",
      "Pimentón ahumado"
    ],
    "seCambia": [
      [
        "Arroz integral cocido",
        "Quinoa o patata"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Cilantro fresco",
        "Perejil"
      ]
    ]
  },
  "hamburguesa_ternera_completa": {
    "protagonistas": [
      "Carne picada de ternera magra"
    ],
    "seQuita": [
      "Pepinillos",
      "Queso light en lonchas",
      "Mostaza",
      "Ketchup",
      "Pimienta",
      "Pimentón"
    ],
    "seCambia": [
      [
        "Pan brioche para burger",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Patatas",
        "Boniato o arroz"
      ],
      [
        "Yogur natural",
        "Yogur vegetal"
      ]
    ]
  },
  "hamburguesa_pavo_completa": {
    "protagonistas": [
      "Pavo picado"
    ],
    "seQuita": [
      "Pepinillos",
      "Mostaza",
      "Eneldo",
      "Pimienta",
      "Ajo en polvo"
    ],
    "seCambia": [
      [
        "Pan integral para burger",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Patatas",
        "Boniato o arroz"
      ],
      [
        "Yogur natural",
        "Yogur vegetal"
      ]
    ]
  },
  "hamburguesa_pollo_completa": {
    "protagonistas": [
      "Pollo picado"
    ],
    "seQuita": [
      "Pepinillos",
      "Limón",
      "Ajo",
      "Pimienta",
      "Hierbas provenzales"
    ],
    "seCambia": [
      [
        "Pan integral para burger",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Patatas",
        "Boniato o arroz"
      ],
      [
        "Yogur natural",
        "Yogur vegetal"
      ]
    ]
  },
  "ceviche_pescado_blanco": {
    "protagonistas": [
      "Corvina o lubina",
      "Lima"
    ],
    "seQuita": [
      "Ají amarillo o chile suave",
      "Jengibre fresco",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Boniato",
        "Patata"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ],
      [
        "Cilantro fresco",
        "Perejil"
      ]
    ]
  },
  "carpaccio_ternera": {
    "protagonistas": [
      "Solomillo de ternera"
    ],
    "seQuita": [
      "Parmesano en lascas",
      "Limón",
      "Pimienta negra"
    ],
    "seCambia": [
      [
        "Rúcula fresca",
        "Otra hoja verde"
      ],
      [
        "Pan integral",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "pollo_crujiente_af_boniato": {
    "protagonistas": [
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Clara de huevo",
      "Pimentón ahumado",
      "Mostaza",
      "Pimienta",
      "Ajo en polvo"
    ],
    "seCambia": [
      [
        "Boniato",
        "Patata"
      ],
      [
        "Pan rallado integral",
        "Pan rallado sin gluten o copos de avena"
      ],
      [
        "Mezclum",
        "Otra hoja verde"
      ]
    ]
  },
  "salmon_af_verduras": {
    "protagonistas": [
      "Salmón fresco o congelado"
    ],
    "seQuita": [
      "Limón",
      "Ajo",
      "Eneldo fresco o seco",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Calabacín",
        "Berenjena o judía verde"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ]
    ]
  },
  "croquetas_jamon_af": {
    "protagonistas": [
      "Croquetas caseras de jamón congeladas"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Mezclum",
        "Otra hoja verde"
      ],
      [
        "Tomate cherry",
        "Pepino o pimiento"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vinagre de Jerez",
        "Limón"
      ]
    ]
  },
  "nuggets_caseros_pollo_af": {
    "protagonistas": [
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Clara de huevo",
      "Parmesano",
      "Ketchup ligero",
      "Mostaza dulce o yogur natural",
      "Pimienta",
      "Pimentón",
      "Ajo en polvo"
    ],
    "seCambia": [
      [
        "Pan rallado integral",
        "Pan rallado sin gluten o copos de avena"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "verduras_crujientes_af_proteina": {
    "protagonistas": [
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Curry suave en polvo",
      "Semillas de sésamo",
      "Pimienta",
      "Ajo en polvo"
    ],
    "seCambia": [
      [
        "Brócoli",
        "Judía verde o coliflor"
      ],
      [
        "Coliflor",
        "Brócoli"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Yogur natural",
        "Yogur vegetal"
      ]
    ]
  },
  "huevos_rellenos": {
    "protagonistas": [
      "Huevos",
      "Atún en conserva al natural"
    ],
    "seQuita": [
      "Pimentón dulce",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Mayonesa ligera",
        "Yogur natural con limón"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Cebolla dulce",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vinagre",
        "Limón"
      ]
    ]
  },
  "esparragos_mayo_atun_huevo": {
    "protagonistas": [
      "Espárragos blancos en conserva"
    ],
    "seQuita": [
      "Huevos",
      "Atún en conserva al natural",
      "Pimentón dulce",
      "Perejil fresco"
    ],
    "seCambia": [
      [
        "Mayonesa ligera",
        "Yogur natural con limón"
      ],
      [
        "Pan integral",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "wrap_mediterraneo": {
    "protagonistas": [
      "Tortilla integral grande",
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Hummus",
      "Pepino",
      "Limón",
      "Pimienta",
      "Orégano"
    ],
    "seCambia": [
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "buddha_bowl_completo": {
    "protagonistas": [
      "Quinoa",
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Aguacate",
      "Tahini",
      "Limón",
      "Pimentón",
      "Comino"
    ],
    "seCambia": [
      [
        "Garbanzos cocidos",
        "Patata o arroz (lo hace ya la guarnición de engine2)"
      ],
      [
        "Tomate cherry",
        "Pepino o pimiento"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Espinacas baby",
        "La otra de las dos, o judía verde"
      ],
      [
        "Semillas de sésamo y calabaza",
        "Zanahoria"
      ]
    ]
  },
  "pollo_teriyaki_arroz": {
    "protagonistas": [
      "Pechuga de pollo",
      "Salsa de soja"
    ],
    "seQuita": [
      "Miel o azúcar moreno",
      "Jengibre fresco",
      "Ajo",
      "Semillas de sésamo",
      "Aceite de sésamo"
    ],
    "seCambia": [
      [
        "Arroz jazmín",
        "Quinoa o patata"
      ],
      [
        "Brócoli",
        "Judía verde o coliflor"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Mirin o vinagre de arroz",
        "Limón"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "sopa_castellana_jamon": {
    "protagonistas": [
      "Pan de pueblo",
      "Ajo"
    ],
    "seQuita": [
      "Jamón serrano",
      "Huevo",
      "Pimentón dulce",
      "Pimentón ahumado",
      "Perejil fresco"
    ],
    "seCambia": [
      [
        "Caldo de pollo o agua",
        "Caldo de verduras o agua"
      ]
    ]
  },
  "pollo_ajillo_patatas": {
    "protagonistas": [
      "Pollo en trozos",
      "Ajo"
    ],
    "seQuita": [
      "Laurel",
      "Romero",
      "Pimienta negra"
    ],
    "seCambia": [
      [
        "Patatas nuevas pequeñas",
        "Boniato o arroz"
      ],
      [
        "Vino blanco seco",
        "Caldo"
      ]
    ]
  },
  "menestra_verduras_jamon": {
    "protagonistas": [
      "Ninguno: es una mezcla y cualquier ingrediente se puede cambiar"
    ],
    "seQuita": [
      "Jamón ibérico en virutas",
      "Ajo",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Alcachofas",
        "Judía verde"
      ],
      [
        "Guisantes frescos o congelados",
        "Judía verde"
      ],
      [
        "Espárragos verdes",
        "Judía verde"
      ],
      [
        "Judías verdes",
        "Brócoli o calabacín"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ]
    ]
  },
  "marmitako_bonito": {
    "protagonistas": [
      "Bonito del norte fresco",
      "Patata"
    ],
    "seQuita": [
      "Ajo",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Carne de pimiento choricero o pimiento seco rehidratado",
        "Calabacín"
      ]
    ]
  },
  "berberechos_vapor_pan": {
    "protagonistas": [
      "Berberechos frescos"
    ],
    "seQuita": [
      "Limón",
      "Ajo",
      "Perejil fresco",
      "Pimienta negra"
    ],
    "seCambia": [
      [
        "Pan de pueblo",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Mezclum",
        "Otra hoja verde"
      ]
    ]
  },
  "falafel_tabule_yogur": {
    "protagonistas": [
      "Garbanzos secos en remojo o cocidos"
    ],
    "seQuita": [
      "Perejil fresco",
      "Menta fresca",
      "Pepino",
      "Comino",
      "Ajo",
      "Limón",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Bulgur fino",
        "Arroz"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ],
      [
        "Yogur griego natural",
        "Yogur vegetal"
      ],
      [
        "Pita integral",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Cilantro molido",
        "Perejil"
      ]
    ]
  },
  "sardinas_plancha_escalivada": {
    "protagonistas": [
      "Sardinas frescas limpias"
    ],
    "seQuita": [
      "Ajo",
      "Perejil fresco",
      "Limón"
    ],
    "seCambia": [
      [
        "Berenjena",
        "Calabacín"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Pan de pueblo o integral",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Vinagre de Jerez",
        "Limón"
      ]
    ]
  },
  "mejillones_salsa_verde": {
    "protagonistas": [
      "Mejillones frescos",
      "Perejil fresco"
    ],
    "seQuita": [
      "Ajo",
      "Pimienta"
    ],
    "seCambia": [
      [
        "Vino blanco seco",
        "Caldo"
      ],
      [
        "Harina de trigo",
        "Maicena o harina sin gluten"
      ],
      [
        "Pan de pueblo",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "pita_pollo_harissa": {
    "protagonistas": [
      "Pita integral",
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Harissa o pasta de chile + comino + ajo",
      "Ajo",
      "Limón",
      "Pepino",
      "Perejil fresco",
      "Comino"
    ],
    "seCambia": [
      [
        "Yogur griego natural",
        "Yogur vegetal"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ],
      [
        "Lechuga",
        "Otra hoja verde"
      ]
    ]
  },
  "ensalada_lentejas_feta": {
    "protagonistas": [
      "Lentejas pardinas cocidas"
    ],
    "seQuita": [
      "Queso feta",
      "Pepino",
      "Menta fresca",
      "Perejil fresco",
      "Limón",
      "Orégano seco",
      "Pimienta negra"
    ],
    "seCambia": [
      [
        "Tomate cherry",
        "Pepino o pimiento"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "tom_kha_gai": {
    "protagonistas": [
      "Pechuga de pollo",
      "Leche de coco light"
    ],
    "seQuita": [
      "Galanga fresca",
      "Lemongrass",
      "Hojas de lima kaffir",
      "Lima",
      "Chile rojo"
    ],
    "seCambia": [
      [
        "Caldo de pollo",
        "Caldo de verduras o agua"
      ],
      [
        "Setas shiitake o de cultivo",
        "Calabacín"
      ],
      [
        "Salsa de pescado",
        "Sal y un chorrito de limón"
      ],
      [
        "Cilantro fresco",
        "Perejil"
      ]
    ]
  },
  "bowl_salmon_teriyaki": {
    "protagonistas": [
      "Salmón fresco o congelado",
      "Salsa de soja"
    ],
    "seQuita": [
      "Pepino",
      "Aguacate",
      "Miel",
      "Semillas de sésamo tostado",
      "Jengibre encurtido",
      "Aceite de sésamo"
    ],
    "seCambia": [
      [
        "Arroz jazmín o sushi",
        "Quinoa o patata"
      ],
      [
        "Edamame congelado",
        "Judía verde"
      ],
      [
        "Mirin",
        "Limón"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "bibimbap_ternera_huevo": {
    "protagonistas": [
      "Arroz de grano corto o jazmín",
      "Ternera picada magra"
    ],
    "seQuita": [
      "Brotes de soja",
      "Huevo",
      "Gochujang",
      "Ajo",
      "Jengibre fresco",
      "Aceite de sésamo",
      "Semillas de sésamo",
      "Azúcar"
    ],
    "seCambia": [
      [
        "Espinacas baby",
        "La otra de las dos, o judía verde"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "bao_pollo_hoisin": {
    "protagonistas": [
      "Bollos bao precocinados congelados",
      "Muslo de pollo deshuesado y sin piel"
    ],
    "seQuita": [
      "Ajo",
      "Jengibre fresco",
      "Pepino",
      "Semillas de sésamo tostado",
      "Sriracha al gusto",
      "Aceite de sésamo"
    ],
    "seCambia": [
      [
        "Salsa hoisin",
        "Sal y un chorrito de limón"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "sopa_miso_tofu": {
    "protagonistas": [
      "Tofu firme",
      "Pasta de miso blanco o rojo"
    ],
    "seQuita": [
      "Alga wakame seca",
      "Aceite de sésamo"
    ],
    "seCambia": [
      [
        "Caldo dashi",
        "Sal y un chorrito de limón"
      ],
      [
        "Setas shiitake secas o frescas",
        "Calabacín"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "dieta_tofu_salteado_brocoli_arroz": {
    "protagonistas": [
      "Tofu firme"
    ],
    "seQuita": [
      "Semillas de sésamo",
      "Jengibre fresco"
    ],
    "seCambia": [
      [
        "Arroz",
        "Quinoa o patata"
      ],
      [
        "Brócoli",
        "Judía verde o coliflor"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "dieta_tofu_plancha_pisto": {
    "protagonistas": [
      "Tofu firme"
    ],
    "seQuita": [
      "Orégano"
    ],
    "seCambia": [
      [
        "Calabacín",
        "Berenjena o judía verde"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Berenjena",
        "Calabacín"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "dieta_revuelto_tofu_espinacas": {
    "protagonistas": [
      "Tofu firme"
    ],
    "seQuita": [
      "Levadura nutricional",
      "Cúrcuma",
      "Pimienta negra"
    ],
    "seCambia": [
      [
        "Espinacas frescas",
        "La otra de las dos, o judía verde"
      ],
      [
        "Champiñones",
        "Calabacín"
      ],
      [
        "Pan integral",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "dieta_curry_tofu_calabaza": {
    "protagonistas": [
      "Tofu firme",
      "Curry en polvo"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Calabaza",
        "Zanahoria"
      ],
      [
        "Espinacas frescas",
        "La otra de las dos, o judía verde"
      ],
      [
        "Leche de coco light",
        "Leche evaporada o bebida vegetal"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Arroz basmati",
        "Quinoa o patata"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "dieta_crema_calabacin_tofu": {
    "protagonistas": [
      "Calabacín",
      "Tofu firme"
    ],
    "seQuita": [
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Puerro",
        "Cebolleta (o sin puerro)"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Caldo de verduras",
        "Agua"
      ],
      [
        "Semillas de calabaza",
        "Zanahoria"
      ]
    ]
  },
  "dieta_brochetas_tofu_quinoa": {
    "protagonistas": [
      "Tofu firme"
    ],
    "seQuita": [
      "Pimentón ahumado"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Calabacín",
        "Berenjena o judía verde"
      ],
      [
        "Tomate cherry",
        "Pepino o pimiento"
      ],
      [
        "Quinoa",
        "Arroz"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "dieta_tofu_horno_patatas": {
    "protagonistas": [
      "Tofu firme"
    ],
    "seQuita": [
      "Limón",
      "Romero",
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Judías verdes",
        "Brócoli o calabacín"
      ]
    ]
  },
  "dieta_arroz_verduras_tofu": {
    "protagonistas": [
      "Tofu firme"
    ],
    "seQuita": [
      "Azafrán",
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Arroz",
        "Quinoa o patata"
      ],
      [
        "Judías verdes",
        "Brócoli o calabacín"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Tomate rallado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Caldo de verduras",
        "Agua"
      ]
    ]
  },
  "dieta_poke_tofu": {
    "protagonistas": [
      "Tofu firme",
      "Arroz"
    ],
    "seQuita": [
      "Pepino",
      "Aguacate",
      "Semillas de sésamo",
      "Lima"
    ],
    "seCambia": [
      [
        "Edamame",
        "Judía verde"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "dieta_ramen_miso_tofu": {
    "protagonistas": [
      "Tofu firme",
      "Fideos para ramen",
      "Pasta de miso"
    ],
    "seQuita": [
      "Aceite de sésamo"
    ],
    "seCambia": [
      [
        "Caldo de verduras",
        "Agua"
      ],
      [
        "Pak choi",
        "Judía verde o brócoli"
      ],
      [
        "Champiñones",
        "Calabacín"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "dieta_tempeh_boniato": {
    "protagonistas": [
      "Tempeh"
    ],
    "seQuita": [
      "Limón",
      "Pimentón ahumado"
    ],
    "seCambia": [
      [
        "Boniato",
        "Patata"
      ],
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "dieta_wok_tempeh_fideos": {
    "protagonistas": [
      "Tempeh"
    ],
    "seQuita": [
      "Jengibre fresco"
    ],
    "seCambia": [
      [
        "Fideos de arroz",
        "Quinoa o patata"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Col china",
        "Judía verde o brócoli"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "dieta_tempeh_tomate_calabacin": {
    "protagonistas": [
      "Tempeh"
    ],
    "seQuita": [
      "Orégano"
    ],
    "seCambia": [
      [
        "Calabacín",
        "Berenjena o judía verde"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "dieta_ensalada_quinoa_tempeh": {
    "protagonistas": [
      "Tempeh"
    ],
    "seQuita": [
      "Limón",
      "Comino"
    ],
    "seCambia": [
      [
        "Quinoa",
        "Arroz"
      ],
      [
        "Berenjena",
        "Calabacín"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Rúcula",
        "Otra hoja verde"
      ]
    ]
  },
  "dieta_seitan_pimientos_patata": {
    "protagonistas": [
      "Seitán"
    ],
    "seQuita": [
      "Perejil"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "dieta_seitan_champinones_arroz": {
    "protagonistas": [
      "Seitán"
    ],
    "seQuita": [
      "Tomillo"
    ],
    "seCambia": [
      [
        "Champiñones",
        "Calabacín"
      ],
      [
        "Arroz",
        "Quinoa o patata"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Caldo de verduras",
        "Agua"
      ]
    ]
  },
  "dieta_fajitas_seitan": {
    "protagonistas": [
      "Seitán",
      "Tortilla integral"
    ],
    "seQuita": [
      "Aguacate",
      "Lima",
      "Comino",
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "dieta_bolonesa_soja": {
    "protagonistas": [
      "Pasta integral",
      "Soja texturizada"
    ],
    "seQuita": [
      "Levadura nutricional",
      "Orégano"
    ],
    "seCambia": [
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Caldo de verduras",
        "Agua"
      ]
    ]
  },
  "dieta_pimientos_rellenos_soja": {
    "protagonistas": [
      "Pimientos rojos",
      "Soja texturizada"
    ],
    "seQuita": [
      "Comino",
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Arroz",
        "Quinoa o patata"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Caldo de verduras",
        "Agua"
      ]
    ]
  },
  "dieta_tacos_soja": {
    "protagonistas": [
      "Soja texturizada",
      "Tortillas de maíz"
    ],
    "seQuita": [
      "Lima",
      "Comino",
      "Pimentón ahumado"
    ],
    "seCambia": [
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ],
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Caldo de verduras",
        "Agua"
      ]
    ]
  },
  "dieta_lasana_verduras_soja": {
    "protagonistas": [
      "Pasta para lasaña",
      "Soja texturizada"
    ],
    "seQuita": [
      "Bebida de soja sin azúcar",
      "Levadura nutricional",
      "Nuez moscada"
    ],
    "seCambia": [
      [
        "Calabacín",
        "Berenjena o judía verde"
      ],
      [
        "Espinacas frescas",
        "La otra de las dos, o judía verde"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Harina",
        "Maicena o harina sin gluten"
      ],
      [
        "Caldo de verduras",
        "Agua"
      ]
    ]
  },
  "dieta_seitan_brocoli_cacahuetes": {
    "protagonistas": [
      "Seitán"
    ],
    "seQuita": [
      "Cacahuetes",
      "Jengibre fresco"
    ],
    "seCambia": [
      [
        "Brócoli",
        "Judía verde o coliflor"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ],
      [
        "Vinagre de arroz o de manzana",
        "Limón"
      ]
    ]
  },
  "dieta_seitan_guisado_patatas": {
    "protagonistas": [
      "Seitán"
    ],
    "seQuita": [
      "Pimentón dulce",
      "Laurel"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Caldo de verduras",
        "Agua"
      ]
    ]
  },
  "dieta_tofu_crujiente_cacahuete": {
    "protagonistas": [
      "Tofu firme",
      "Crema de cacahuete"
    ],
    "seQuita": [
      "Lima"
    ],
    "seCambia": [
      [
        "Judías verdes",
        "Brócoli o calabacín"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ],
      [
        "Maicena",
        "Maicena o harina sin gluten"
      ]
    ]
  },
  "dieta_calabacin_relleno_tofu": {
    "protagonistas": [
      "Calabacín",
      "Tofu firme"
    ],
    "seQuita": [
      "Levadura nutricional",
      "Orégano"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ]
    ]
  },
  "dieta_ensalada_tofu_quinoa_aguacate": {
    "protagonistas": [
      "Tofu firme"
    ],
    "seQuita": [
      "Pepino",
      "Aguacate",
      "Mostaza",
      "Limón"
    ],
    "seCambia": [
      [
        "Quinoa",
        "Arroz"
      ],
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ]
    ]
  },
  "dieta_hamburguesa_tofu": {
    "protagonistas": [
      "Tofu firme"
    ],
    "seQuita": [
      "Pimentón ahumado"
    ],
    "seCambia": [
      [
        "Copos de avena",
        "Pan rallado"
      ],
      [
        "Pan integral",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "dieta_crema_calabaza_tempeh": {
    "protagonistas": [
      "Calabaza",
      "Tempeh",
      "Semillas de calabaza"
    ],
    "seQuita": [
      "Comino"
    ],
    "seCambia": [
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Caldo de verduras",
        "Agua"
      ]
    ]
  },
  "dieta_tempeh_teriyaki": {
    "protagonistas": [
      "Tempeh",
      "Salsa de soja"
    ],
    "seQuita": [
      "Sirope de arce",
      "Jengibre fresco"
    ],
    "seCambia": [
      [
        "Arroz",
        "Quinoa o patata"
      ],
      [
        "Judías verdes",
        "Brócoli o calabacín"
      ],
      [
        "Maicena",
        "Maicena o harina sin gluten"
      ]
    ]
  },
  "dieta_berenjenas_rellenas_soja": {
    "protagonistas": [
      "Berenjena",
      "Soja texturizada"
    ],
    "seQuita": [
      "Levadura nutricional",
      "Orégano"
    ],
    "seCambia": [
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Caldo de verduras",
        "Agua"
      ]
    ]
  },
  "dieta_soja_mexicana_arroz": {
    "protagonistas": [
      "Soja texturizada"
    ],
    "seQuita": [
      "Maíz dulce",
      "Comino",
      "Pimentón ahumado"
    ],
    "seCambia": [
      [
        "Arroz",
        "Quinoa o patata"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Caldo de verduras",
        "Agua"
      ]
    ]
  },
  "dieta_hamburguesa_lentejas": {
    "protagonistas": [
      "Lentejas cocidas"
    ],
    "seQuita": [
      "Comino",
      "Pimentón dulce",
      "Mostaza"
    ],
    "seCambia": [
      [
        "Copos de avena",
        "Pan rallado"
      ],
      [
        "Pan integral",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ]
    ]
  },
  "dieta_reserva_quinoa_calabacin": {
    "protagonistas": [
      "Quinoa"
    ],
    "seQuita": [
      "Levadura nutricional",
      "Limón",
      "Perejil fresco"
    ],
    "seCambia": [
      [
        "Calabacín",
        "Berenjena o judía verde"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Semillas de calabaza",
        "Zanahoria"
      ]
    ]
  },
  "dieta_reserva_crema_calabacin_quinoa": {
    "protagonistas": [
      "Calabacín"
    ],
    "seQuita": [
      "Levadura nutricional"
    ],
    "seCambia": [
      [
        "Espinacas frescas",
        "La otra de las dos, o judía verde"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Quinoa",
        "Arroz"
      ],
      [
        "Semillas de calabaza",
        "Zanahoria"
      ]
    ]
  },
  "dieta_reserva_patata_rellena": {
    "protagonistas": [
      "Patata"
    ],
    "seQuita": [
      "Levadura nutricional"
    ],
    "seCambia": [
      [
        "Espinacas frescas",
        "La otra de las dos, o judía verde"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Semillas de calabaza",
        "Zanahoria"
      ]
    ]
  },
  "dieta_reserva_bol_quinoa_berenjena": {
    "protagonistas": [
      "Quinoa",
      "Berenjena"
    ],
    "seQuita": [
      "Levadura nutricional",
      "Limón",
      "Comino"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Semillas de calabaza",
        "Zanahoria"
      ]
    ]
  },
  "dieta_berenjenas_rellenas_requeson": {
    "protagonistas": [
      "Berenjena",
      "Requesón"
    ],
    "seQuita": [
      "Queso rallado",
      "Orégano"
    ],
    "seCambia": [
      [
        "Espinacas frescas",
        "La otra de las dos, o judía verde"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ]
    ]
  },
  "dieta_ensalada_calabaza_queso_fresco": {
    "protagonistas": [
      "Calabaza",
      "Queso fresco tipo Burgos"
    ],
    "seQuita": [
      "Nueces"
    ],
    "seCambia": [
      [
        "Rúcula",
        "Otra hoja verde"
      ],
      [
        "Vinagre de Módena",
        "Limón"
      ]
    ]
  },
  "dieta_crema_brocoli_requeson": {
    "protagonistas": [
      "Brócoli",
      "Requesón"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Puerro",
        "Cebolleta (o sin puerro)"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Caldo de verduras",
        "Agua"
      ],
      [
        "Semillas de calabaza",
        "Zanahoria"
      ]
    ]
  },
  "dieta_calabacines_rellenos_quinoa_feta": {
    "protagonistas": [
      "Calabacín",
      "Quinoa"
    ],
    "seQuita": [
      "Requesón",
      "Queso feta",
      "Orégano"
    ],
    "seCambia": [
      [
        "Tomate cherry",
        "Pepino o pimiento"
      ]
    ]
  },
  "dieta_caprese_mozzarella": {
    "protagonistas": [
      "Mozzarella fresca",
      "Tomate"
    ],
    "seQuita": [
      "Albahaca fresca"
    ],
    "seCambia": [
      [
        "Rúcula",
        "Otra hoja verde"
      ],
      [
        "Pan integral",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Vinagre de Módena",
        "Limón"
      ]
    ]
  },
  "dieta_pizza_tortilla_verduras": {
    "protagonistas": [
      "Tortilla integral",
      "Mozzarella rallada"
    ],
    "seQuita": [
      "Orégano"
    ],
    "seCambia": [
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Champiñones",
        "Calabacín"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "dieta_lasana_espinacas_requeson": {
    "protagonistas": [
      "Pasta para lasaña",
      "Espinacas frescas",
      "Requesón"
    ],
    "seQuita": [
      "Mozzarella rallada",
      "Nuez moscada"
    ],
    "seCambia": [
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ]
    ]
  },
  "dieta_noquis_espinacas_requeson": {
    "protagonistas": [
      "Gnocchi",
      "Espinacas frescas",
      "Requesón"
    ],
    "seQuita": [
      "Parmesano rallado",
      "Nuez moscada"
    ],
    "seCambia": []
  },
  "dieta_tostas_requeson_aguacate": {
    "protagonistas": [
      "Pan integral",
      "Requesón"
    ],
    "seQuita": [
      "Aguacate",
      "Semillas",
      "Pimienta negra"
    ],
    "seCambia": [
      [
        "Tomate",
        "Pepino o pimiento"
      ]
    ]
  },
  "dieta_wrap_queso_fresco_pimientos": {
    "protagonistas": [
      "Tortilla integral",
      "Queso fresco tipo Burgos"
    ],
    "seQuita": [
      "Mostaza",
      "Orégano"
    ],
    "seCambia": [
      [
        "Pimientos asados",
        "Calabacín"
      ],
      [
        "Espinacas frescas",
        "La otra de las dos, o judía verde"
      ]
    ]
  },
  "dieta_ensalada_griega_garbanzos": {
    "protagonistas": [
      "Garbanzos cocidos"
    ],
    "seQuita": [
      "Pepino",
      "Queso feta",
      "Aceitunas negras",
      "Limón",
      "Orégano"
    ],
    "seCambia": [
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Cebolla morada",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "rec_lentejas_estofadas_con_verduras": {
    "protagonistas": [
      "Lentejas pardinas"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce",
      "Laurel"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Tomate maduro",
        "Pimiento rojo asado triturado"
      ]
    ]
  },
  "rec_potaje_de_garbanzos_con_espinacas_y_bacalao": {
    "protagonistas": [
      "Garbanzos cocidos"
    ],
    "seQuita": [
      "Bacalao desalado",
      "Ajo",
      "Pimentón dulce",
      "Huevo"
    ],
    "seCambia": [
      [
        "Espinacas frescas",
        "La otra de las dos, o judía verde"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ]
    ]
  },
  "rec_alubias_blancas_estofadas_con_verduras": {
    "protagonistas": [
      "Alubias blancas"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce",
      "Laurel"
    ],
    "seCambia": [
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Puerro",
        "Cebolleta (o sin puerro)"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "rec_judias_pintas_con_arroz": {
    "protagonistas": [
      "Alubias pintas",
      "Arroz"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce",
      "Laurel"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ]
    ]
  },
  "rec_ensalada_de_garbanzos_alinados": {
    "protagonistas": [
      "Garbanzos cocidos"
    ],
    "seQuita": [
      "Huevo",
      "Atún al natural",
      "Perejil"
    ],
    "seCambia": [
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vinagre de Jerez",
        "Limón"
      ]
    ]
  },
  "rec_habas_salteadas_con_jamon_y_huevo_escalfado": {
    "protagonistas": [
      "Habas tiernas"
    ],
    "seQuita": [
      "Jamón serrano en taquitos",
      "Ajo",
      "Huevo",
      "Hierbabuena"
    ],
    "seCambia": [
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "rec_ternera_estofada_al_vino_tinto_con_patatas": {
    "protagonistas": [
      "Ternera para guisar"
    ],
    "seQuita": [
      "Ajo",
      "Laurel"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Vino tinto",
        "Caldo"
      ]
    ]
  },
  "rec_redondo_de_ternera_en_su_salsa_con_arroz_blanco": {
    "protagonistas": [
      "Redondo de ternera"
    ],
    "seQuita": [
      "Ajo"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Caldo",
        "Caldo de verduras o agua"
      ],
      [
        "Arroz",
        "Quinoa o patata"
      ]
    ]
  },
  "rec_redondo_frio_con_ensalada_de_tomate": {
    "protagonistas": [
      "Redondo de ternera"
    ],
    "seQuita": [
      "Aceitunas"
    ],
    "seCambia": [
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pan",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Vinagre",
        "Limón"
      ]
    ]
  },
  "rec_albondigas_de_ternera_en_salsa_con_arroz": {
    "protagonistas": [
      "Carne picada de ternera magra"
    ],
    "seQuita": [
      "Huevo",
      "Ajo y perejil"
    ],
    "seCambia": [
      [
        "Pan rallado",
        "Pan rallado sin gluten o copos de avena"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Arroz",
        "Quinoa o patata"
      ]
    ]
  },
  "rec_pimientos_rellenos_de_carne_y_arroz": {
    "protagonistas": [
      "Pimientos rojos",
      "Carne picada de ternera"
    ],
    "seQuita": [
      "Ajo"
    ],
    "seCambia": [
      [
        "Arroz",
        "Quinoa o patata"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ]
    ]
  },
  "rec_hojas_de_repollo_rellenas_de_carne": {
    "protagonistas": [
      "Hojas grandes de repollo o berza",
      "Carne picada"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Arroz",
        "Quinoa o patata"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ]
    ]
  },
  "rec_jarrete_de_ternera_guisado_ossobuco_con_pure": {
    "protagonistas": [
      "Jarrete de ternera en rodajas"
    ],
    "seQuita": [
      "Apio",
      "Piel de limón"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Caldo",
        "Caldo de verduras o agua"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_pastel_de_carne_picada_y_pure_de_patata": {
    "protagonistas": [
      "Carne picada de ternera",
      "Patata"
    ],
    "seQuita": [
      "Huevo duro",
      "Queso rallado"
    ],
    "seCambia": [
      [
        "Leche semidesnatada",
        "Bebida vegetal sin azúcar"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ]
    ]
  },
  "rec_raxo_con_patatas_y_pimientos_de_padron": {
    "protagonistas": [
      "Cinta de lomo de cerdo"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce",
      "Orégano"
    ],
    "seCambia": [
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Pimientos de Padrón",
        "Calabacín"
      ]
    ]
  },
  "rec_lomo_de_cerdo_asado_con_manzanas": {
    "protagonistas": [
      "Cinta de lomo de cerdo"
    ],
    "seQuita": [
      "Manzana reineta",
      "Tomillo"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_conejo_guisado_con_almendras_y_patatas": {
    "protagonistas": [
      "Conejo troceado"
    ],
    "seQuita": [
      "Almendras tostadas",
      "Ajo",
      "Aceitunas verdes",
      "Laurel"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_chuletillas_de_cordero_con_ensalada": {
    "protagonistas": [
      "Chuletillas de cordero"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_lacon_con_grelos_y_cachelos_sin_chorizo": {
    "protagonistas": [
      "Lacón cocido",
      "Grelos"
    ],
    "seQuita": [
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_filete_de_ternera_empanado_con_ensalada": {
    "protagonistas": [
      "Filete fino de ternera"
    ],
    "seQuita": [
      "Huevo",
      "Limón"
    ],
    "seCambia": [
      [
        "Pan rallado",
        "Pan rallado sin gluten o copos de avena"
      ],
      [
        "Lechuga y tomate",
        "Pepino o pimiento"
      ]
    ]
  },
  "rec_pollo_guisado_con_cerveza_y_cebolla": {
    "protagonistas": [
      "Contramuslo de pollo sin piel"
    ],
    "seQuita": [
      "Laurel"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Cerveza",
        "Caldo"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_pollo_asado_al_limon_con_patatas": {
    "protagonistas": [
      "Muslo de pollo"
    ],
    "seQuita": [
      "Limón",
      "Romero o tomillo"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vino blanco",
        "Caldo"
      ]
    ]
  },
  "rec_pollo_en_pepitoria_con_arroz": {
    "protagonistas": [
      "Contramuslo de pollo"
    ],
    "seQuita": [
      "Ajo",
      "Almendras",
      "Yema de huevo duro",
      "Azafrán"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Caldo",
        "Caldo de verduras o agua"
      ],
      [
        "Arroz",
        "Quinoa o patata"
      ]
    ]
  },
  "rec_pollo_guisado_con_pimientos_tomate_y_pinones": {
    "protagonistas": [
      "Contramuslo de pollo"
    ],
    "seQuita": [
      "Ajo",
      "Piñones"
    ],
    "seCambia": [
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Arroz",
        "Quinoa o patata"
      ]
    ]
  },
  "rec_pollo_en_salsa_de_champinones_con_arroz": {
    "protagonistas": [
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Perejil"
    ],
    "seCambia": [
      [
        "Champiñones",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Caldo",
        "Caldo de verduras o agua"
      ],
      [
        "Leche evaporada",
        "Bebida vegetal sin azúcar"
      ],
      [
        "Arroz",
        "Quinoa o patata"
      ]
    ]
  },
  "rec_paella_de_pollo_y_verduras": {
    "protagonistas": [
      "Arroz bomba",
      "Muslo de pollo troceado"
    ],
    "seQuita": [
      "Pimentón dulce",
      "Azafrán"
    ],
    "seCambia": [
      [
        "Judía verde plana",
        "Brócoli o calabacín"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Tomate rallado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Caldo",
        "Caldo de verduras o agua"
      ]
    ]
  },
  "rec_croquetas_de_pollo_con_ensalada": {
    "protagonistas": [
      "Pollo cocido desmigado"
    ],
    "seQuita": [
      "Huevo"
    ],
    "seCambia": [
      [
        "Leche semidesnatada",
        "Bebida vegetal sin azúcar"
      ],
      [
        "Harina",
        "Maicena o harina sin gluten"
      ],
      [
        "AOVE o mantequilla",
        "AOVE"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Ensalada",
        "Otra hoja verde"
      ]
    ]
  },
  "rec_huevos_a_la_flamenca": {
    "protagonistas": [
      "Huevos",
      "Tomate triturado"
    ],
    "seQuita": [
      "Jamón serrano"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Espárragos",
        "Judía verde"
      ],
      [
        "Judía verde",
        "Brócoli o calabacín"
      ],
      [
        "Pan",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "rec_huevos_escalfados_con_esparragos_trigueros": {
    "protagonistas": [
      "Huevos"
    ],
    "seQuita": [
      "Jamón serrano"
    ],
    "seCambia": [
      [
        "Espárragos trigueros",
        "Judía verde"
      ],
      [
        "Pan integral",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Vinagre",
        "Limón"
      ]
    ]
  },
  "rec_revuelto_de_espinacas_y_gambas": {
    "protagonistas": [
      "Huevos"
    ],
    "seQuita": [
      "Gambas peladas",
      "Ajo"
    ],
    "seCambia": [
      [
        "Espinacas frescas",
        "La otra de las dos, o judía verde"
      ],
      [
        "Pan",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "rec_huevos_en_cazuelita_con_tomate_y_jamon": {
    "protagonistas": [
      "Huevos",
      "Tomate frito casero"
    ],
    "seQuita": [
      "Jamón serrano",
      "Queso rallado"
    ],
    "seCambia": [
      [
        "Pan",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "rec_tortilla_de_grelos": {
    "protagonistas": [
      "Huevos",
      "Grelos cocidos y escurridos"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pan",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "rec_tortilla_de_setas": {
    "protagonistas": [
      "Huevos",
      "Setas variadas"
    ],
    "seQuita": [
      "Ajo"
    ],
    "seCambia": [
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Ensalada verde",
        "Otra hoja verde"
      ]
    ]
  },
  "rec_tortilla_de_atun_en_escabeche_con_ensalada_de_tomate": {
    "protagonistas": [
      "Huevos",
      "Atún en escabeche escurrido"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ]
    ]
  },
  "rec_huevos_encapotados_con_salsa_de_tomate": {
    "protagonistas": [
      "Huevos"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Harina",
        "Maicena o harina sin gluten"
      ],
      [
        "Pan rallado",
        "Pan rallado sin gluten o copos de avena"
      ],
      [
        "Tomate frito",
        "Tomate triturado casero"
      ],
      [
        "Ensalada",
        "Otra hoja verde"
      ]
    ]
  },
  "rec_merluza_a_la_gallega_con_cachelos": {
    "protagonistas": [
      "Merluza"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce",
      "Laurel"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "rec_merluza_en_salsa_verde": {
    "protagonistas": [
      "Merluza",
      "Perejil"
    ],
    "seQuita": [
      "Almejas",
      "Ajo"
    ],
    "seCambia": [
      [
        "Harina",
        "Maicena o harina sin gluten"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Caldo de pescado",
        "Caldo de verduras"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_bacalao_con_pimientos_y_tomate": {
    "protagonistas": [
      "Bacalao desalado"
    ],
    "seQuita": [
      "Ajo"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_bonito_con_tomate_y_cebolla": {
    "protagonistas": [
      "Bonito fresco"
    ],
    "seQuita": [
      "Ajo"
    ],
    "seCambia": [
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Arroz",
        "Quinoa o patata"
      ]
    ]
  },
  "rec_sardinas_asadas_con_cachelos": {
    "protagonistas": [
      "Sardinas"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ]
    ]
  },
  "rec_lubina_al_horno_con_puerros": {
    "protagonistas": [
      "Lubina en lomos"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Puerro",
        "Cebolleta (o sin puerro)"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Vino blanco",
        "Caldo"
      ]
    ]
  },
  "rec_trucha_a_la_plancha_con_jamon_y_almendras": {
    "protagonistas": [
      "Trucha abierta"
    ],
    "seQuita": [
      "Jamón serrano",
      "Almendras laminadas"
    ],
    "seCambia": [
      [
        "Ensalada",
        "Otra hoja verde"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_pulpo_a_feira_con_cachelos": {
    "protagonistas": [
      "Pulpo cocido",
      "Pimentón dulce y picante"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_calamares_en_su_tinta_con_arroz_blanco": {
    "protagonistas": [
      "Calamar limpio",
      "Tinta"
    ],
    "seQuita": [
      "Ajo"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Arroz",
        "Quinoa o patata"
      ]
    ]
  },
  "rec_sepia_guisada_con_patatas": {
    "protagonistas": [
      "Sepia limpia"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce",
      "Laurel"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Vino blanco",
        "Caldo"
      ]
    ]
  },
  "rec_espaguetis_con_almejas_y_guisantes": {
    "protagonistas": [
      "Espaguetis",
      "Almejas"
    ],
    "seQuita": [
      "Ajo",
      "Perejil"
    ],
    "seCambia": [
      [
        "Guisantes",
        "Judía verde"
      ],
      [
        "Vino blanco",
        "Caldo"
      ]
    ]
  },
  "rec_sopa_de_pescado": {
    "protagonistas": [
      "Pescado blanco"
    ],
    "seQuita": [
      "Gambas",
      "Ajo"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Pan del día anterior",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Fumet de pescado",
        "Caldo de verduras"
      ]
    ]
  },
  "rec_calamares_a_la_romana_con_ensalada": {
    "protagonistas": [
      "Calamar en anillas"
    ],
    "seQuita": [
      "Huevo",
      "Limón"
    ],
    "seCambia": [
      [
        "Harina",
        "Maicena o harina sin gluten"
      ],
      [
        "Ensalada",
        "Otra hoja verde"
      ],
      [
        "Pan",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "rec_ensalada_de_patata_y_mejillones": {
    "protagonistas": [
      "Patata",
      "Mejillones cocidos sin concha"
    ],
    "seQuita": [
      "Perejil"
    ],
    "seCambia": [
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Vinagre",
        "Limón"
      ]
    ]
  },
  "rec_judias_verdes_con_tomate": {
    "protagonistas": [
      "Judía verde",
      "Tomate triturado",
      "Huevo"
    ],
    "seQuita": [
      "Ajo",
      "Jamón serrano"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "rec_acelgas_con_patata_y_pimenton": {
    "protagonistas": [
      "Acelgas",
      "Huevo"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_macarrones_con_chorizo_y_tomate": {
    "protagonistas": [
      "Macarrones"
    ],
    "seQuita": [
      "Chorizo",
      "Queso rallado"
    ],
    "seCambia": [
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "rec_canelones_de_carne": {
    "protagonistas": [
      "Placas de canelón",
      "Carne picada"
    ],
    "seQuita": [
      "Queso rallado"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate frito",
        "Tomate triturado casero"
      ],
      [
        "Leche semidesnatada",
        "Bebida vegetal sin azúcar"
      ],
      [
        "Harina",
        "Maicena o harina sin gluten"
      ]
    ]
  },
  "rec_rollo_de_carne_picada_en_salsa": {
    "protagonistas": [
      "Carne picada de ternera"
    ],
    "seQuita": [
      "Huevo"
    ],
    "seCambia": [
      [
        "Pan rallado",
        "Pan rallado sin gluten o copos de avena"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Pasta corta",
        "Pasta sin gluten o arroz"
      ]
    ]
  },
  "rec_rollo_de_carne_relleno_de_espinacas": {
    "protagonistas": [
      "Carne picada de ternera",
      "Espinacas"
    ],
    "seQuita": [
      "Huevo"
    ],
    "seCambia": [
      [
        "Pan rallado",
        "Pan rallado sin gluten o copos de avena"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_ropa_vieja_con_pimientos": {
    "protagonistas": [
      "Ternera de un guiso o asado anterior"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_asado_de_ternera_con_patatas": {
    "protagonistas": [
      "Pieza de ternera para asar"
    ],
    "seQuita": [
      "Ajo",
      "Romero"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vino blanco",
        "Caldo"
      ]
    ]
  },
  "rec_ternera_en_leche": {
    "protagonistas": [
      "Redondo de ternera",
      "Leche semidesnatada"
    ],
    "seQuita": [
      "Laurel"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_ternera_guisada_con_cerveza": {
    "protagonistas": [
      "Ternera para guisar"
    ],
    "seQuita": [
      "Laurel"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Cerveza",
        "Caldo"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_ragu_de_ternera_con_guisantes_y_zanahorias": {
    "protagonistas": [
      "Ternera para guisar"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Cebolletas pequeñas",
        "Puerro (o sin cebolla)"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Guisantes",
        "Judía verde"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_espaguetis_a_la_bolonesa": {
    "protagonistas": [
      "Espaguetis",
      "Carne picada de ternera"
    ],
    "seQuita": [
      "Queso rallado"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ]
    ]
  },
  "rec_tomates_rellenos_de_carne": {
    "protagonistas": [
      "Tomates grandes",
      "Carne picada"
    ],
    "seQuita": [
      "Queso rallado"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Arroz cocido",
        "Quinoa o patata"
      ]
    ]
  },
  "rec_calabacines_rellenos_de_carne": {
    "protagonistas": [
      "Calabacín",
      "Carne picada"
    ],
    "seQuita": [
      "Queso rallado"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ]
    ]
  },
  "rec_cerdo_guisado_con_pimientos": {
    "protagonistas": [
      "Magro de cerdo"
    ],
    "seQuita": [
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_lomo_de_cerdo_con_leche": {
    "protagonistas": [
      "Cinta de lomo",
      "Leche semidesnatada"
    ],
    "seQuita": [
      "Ajo"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Escarola o lechuga",
        "Otra hoja verde"
      ]
    ]
  },
  "rec_lomo_de_cerdo_con_repollo": {
    "protagonistas": [
      "Cinta de lomo"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Repollo",
        "Judía verde o brócoli"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_costillas_de_cerdo_guisadas_con_patatas": {
    "protagonistas": [
      "Costilla de cerdo troceada"
    ],
    "seQuita": [
      "Pimentón dulce",
      "Laurel"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ]
    ]
  },
  "rec_cerdo_con_castanas": {
    "protagonistas": [
      "Magro de cerdo",
      "Castañas peladas"
    ],
    "seQuita": [
      "Laurel"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vino blanco",
        "Caldo"
      ]
    ]
  },
  "rec_conejo_encebollado": {
    "protagonistas": [
      "Conejo troceado",
      "Cebolla"
    ],
    "seQuita": [
      "Laurel"
    ],
    "seCambia": [
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_cordero_estofado_con_patatas": {
    "protagonistas": [
      "Cordero para guisar"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Vino blanco",
        "Caldo"
      ]
    ]
  },
  "rec_pollo_estofado_con_patatas_y_zanahoria": {
    "protagonistas": [
      "Contramuslo de pollo"
    ],
    "seQuita": [
      "Laurel"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Vino blanco",
        "Caldo"
      ]
    ]
  },
  "rec_pollo_al_vino_tinto": {
    "protagonistas": [
      "Contramuslo de pollo",
      "Vino tinto"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Champiñones",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Arroz",
        "Quinoa o patata"
      ]
    ]
  },
  "rec_pollo_guisado_con_vino_dulce_y_pasas": {
    "protagonistas": [
      "Contramuslo de pollo"
    ],
    "seQuita": [
      "Pasas"
    ],
    "seCambia": [
      [
        "Vino moscatel",
        "Caldo"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_pechugas_de_pollo_rellenas_de_jamon_y_queso": {
    "protagonistas": [
      "Pechuga de pollo"
    ],
    "seQuita": [
      "Jamón cocido",
      "Queso en loncha"
    ],
    "seCambia": [
      [
        "Ensalada",
        "Otra hoja verde"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_pollo_asado_frio_con_ensalada": {
    "protagonistas": [
      "Pollo asado del día anterior"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Lechuga",
        "Otra hoja verde"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Patata cocida",
        "Boniato o arroz"
      ],
      [
        "Vinagre",
        "Limón"
      ]
    ]
  },
  "rec_huevos_pasados_por_agua_con_picatostes": {
    "protagonistas": [
      "Huevos"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Pan",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Ensalada de tomate",
        "Pepino o pimiento"
      ]
    ]
  },
  "rec_tortilla_de_esparragos_trigueros": {
    "protagonistas": [
      "Huevos",
      "Espárragos trigueros"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pan",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "rec_tortilla_de_champinones": {
    "protagonistas": [
      "Huevos",
      "Champiñones"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Ensalada",
        "Otra hoja verde"
      ]
    ]
  },
  "rec_tortilla_de_patatas_guisada": {
    "protagonistas": [
      "Huevos",
      "Patata"
    ],
    "seQuita": [
      "Ajo y perejil"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Caldo",
        "Caldo de verduras o agua"
      ]
    ]
  },
  "rec_tortilla_de_mejillones": {
    "protagonistas": [
      "Huevos",
      "Mejillones cocidos sin concha"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Ensalada",
        "Otra hoja verde"
      ]
    ]
  },
  "rec_huevos_revueltos_con_esparragos_trigueros": {
    "protagonistas": [
      "Huevos"
    ],
    "seQuita": [
      "Jamón serrano"
    ],
    "seCambia": [
      [
        "Espárragos trigueros",
        "Judía verde"
      ],
      [
        "Pan",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "rec_huevos_fritos_con_patatas_y_pimientos": {
    "protagonistas": [
      "Huevos"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ]
    ]
  },
  "rec_pimientos_asados_con_huevo_duro": {
    "protagonistas": [
      "Pimientos rojos",
      "Huevos"
    ],
    "seQuita": [
      "Ajo"
    ],
    "seCambia": [
      [
        "Pan",
        "Pan sin gluten, o sin pan"
      ],
      [
        "Vinagre",
        "Limón"
      ]
    ]
  },
  "rec_albondigas_de_pescado_en_salsa": {
    "protagonistas": [
      "Merluza o pescado blanco picado"
    ],
    "seQuita": [
      "Huevo",
      "Ajo y perejil"
    ],
    "seCambia": [
      [
        "Pan rallado",
        "Pan rallado sin gluten o copos de avena"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Arroz",
        "Quinoa o patata"
      ]
    ]
  },
  "rec_pastel_de_pescado": {
    "protagonistas": [
      "Pescado blanco cocido",
      "Huevos"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Tomate frito",
        "Tomate triturado casero"
      ],
      [
        "Leche semidesnatada",
        "Bebida vegetal sin azúcar"
      ],
      [
        "Ensalada",
        "Otra hoja verde"
      ]
    ]
  },
  "rec_bacalao_con_grelos_y_cachelos": {
    "protagonistas": [
      "Bacalao desalado",
      "Grelos"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_caldeirada_de_pescado": {
    "protagonistas": [
      "Pescado variado",
      "Patata"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce",
      "Laurel"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "rec_dorada_al_horno_con_patatas_panaderas": {
    "protagonistas": [
      "Dorada o besugo"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Vino blanco",
        "Caldo"
      ]
    ]
  },
  "rec_palometa_al_horno": {
    "protagonistas": [
      "Palometa en filetes"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Vino blanco",
        "Caldo"
      ]
    ]
  },
  "rec_caballa_a_la_plancha_con_ensalada": {
    "protagonistas": [
      "Caballa abierta"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Ensalada de tomate y cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Patata cocida",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_jurel_al_horno_con_patatas": {
    "protagonistas": [
      "Jurel"
    ],
    "seQuita": [
      "Ajo"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "rec_bacalao_cocido_con_patata_zanahoria_y_alcachofas": {
    "protagonistas": [
      "Bacalao desalado"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Alcachofas",
        "Judía verde"
      ],
      [
        "Alioli casero",
        "Yogur natural con limón"
      ]
    ]
  },
  "rec_salmon_guisado_con_patatas": {
    "protagonistas": [
      "Salmón en tacos"
    ],
    "seQuita": [
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ]
    ]
  },
  "rec_tomates_rellenos_de_sardinas": {
    "protagonistas": [
      "Tomates grandes",
      "Sardinas en aceite escurridas"
    ],
    "seQuita": [
      "Aceitunas",
      "Huevo duro"
    ],
    "seCambia": [
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Pan",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "rec_calamares_rellenos_en_su_salsa": {
    "protagonistas": [
      "Calamares medianos"
    ],
    "seQuita": [
      "Huevo duro"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pan rallado",
        "Pan rallado sin gluten o copos de avena"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Arroz",
        "Quinoa o patata"
      ]
    ]
  },
  "rec_mejillones_guisados_con_tomate": {
    "protagonistas": [
      "Mejillones",
      "Tomate triturado"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vino blanco",
        "Caldo"
      ],
      [
        "Pan",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "rec_arroz_con_almejas": {
    "protagonistas": [
      "Arroz",
      "Almejas"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Caldo de pescado",
        "Caldo de verduras"
      ]
    ]
  },
  "rec_brochetas_de_langostinos_con_verduras": {
    "protagonistas": [
      "Langostinos pelados"
    ],
    "seQuita": [
      "Limón"
    ],
    "seCambia": [
      [
        "Pimiento rojo y verde",
        "Calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Calabacín",
        "Berenjena o judía verde"
      ]
    ]
  },
  "rec_garbanzos_con_acelgas": {
    "protagonistas": [
      "Garbanzos cocidos"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Acelgas",
        "La otra de las dos, o judía verde"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "rec_garbanzos_con_chorizo": {
    "protagonistas": [
      "Garbanzos cocidos"
    ],
    "seQuita": [
      "Chorizo"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_ensalada_de_alubias_blancas": {
    "protagonistas": [
      "Alubias blancas cocidas"
    ],
    "seQuita": [
      "Huevo duro",
      "Atún"
    ],
    "seCambia": [
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Vinagre",
        "Limón"
      ]
    ]
  },
  "rec_lentejas_con_chorizo": {
    "protagonistas": [
      "Lentejas pardinas"
    ],
    "seQuita": [
      "Chorizo",
      "Pimentón dulce",
      "Laurel"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "rec_repollo_con_patatas": {
    "protagonistas": [
      "Repollo",
      "Patata",
      "Lacón"
    ],
    "seQuita": [
      "Ajo",
      "Pimentón dulce"
    ],
    "seCambia": []
  },
  "rec_judias_verdes_con_jamon": {
    "protagonistas": [
      "Judía verde",
      "Huevo"
    ],
    "seQuita": [
      "Jamón serrano en taquitos"
    ],
    "seCambia": [
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ],
      [
        "Patata",
        "Boniato o arroz"
      ]
    ]
  },
  "rec_caldo_de_gallina_con_fideos": {
    "protagonistas": [
      "Caldo de gallina o pollo casero",
      "Pollo desmigado del caldo"
    ],
    "seQuita": [
      "Huevo duro"
    ],
    "seCambia": [
      [
        "Fideos finos",
        "Pasta sin gluten o arroz"
      ]
    ]
  },
  "rec_ensalada_de_arroz_con_atun": {
    "protagonistas": [
      "Arroz",
      "Atún al natural"
    ],
    "seQuita": [
      "Huevo duro"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Maíz o guisantes",
        "El que la persona coma, o pimiento"
      ],
      [
        "Vinagre",
        "Limón"
      ]
    ]
  },
  "rec_macarrones_con_atun_y_tomate": {
    "protagonistas": [
      "Macarrones",
      "Atún al natural"
    ],
    "seQuita": [
      "Queso rallado"
    ],
    "seCambia": [
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Cebolla",
        "Puerro (o sin cebolla)"
      ]
    ]
  },
  "rec_arroz_a_la_cubana": {
    "protagonistas": [
      "Arroz",
      "Huevos"
    ],
    "seQuita": [
      "Plátano"
    ],
    "seCambia": [
      [
        "Tomate frito casero",
        "Tomate triturado casero"
      ]
    ]
  },
  "rec_arroz_salteado_con_verduras_y_pavo_a_la_plancha": {
    "protagonistas": [
      "Arroz",
      "Pechuga de pavo"
    ],
    "seQuita": [],
    "seCambia": [
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Pimiento verde",
        "Calabacín"
      ],
      [
        "Brócoli",
        "Judía verde o coliflor"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "rec_salmon_con_ensalada_de_rucula_y_naranja": {
    "protagonistas": [
      "Salmón"
    ],
    "seQuita": [
      "Aceitunas negras"
    ],
    "seCambia": [
      [
        "Rúcula",
        "Otra hoja verde"
      ],
      [
        "Patata cocida",
        "Boniato o arroz"
      ],
      [
        "Vinagre de vino",
        "Limón"
      ]
    ]
  },
  "rec_ensalada_de_patata_con_atun_huevo_y_aceitunas": {
    "protagonistas": [
      "Atún al natural"
    ],
    "seQuita": [
      "Huevo",
      "Aceitunas"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Tomate",
        "Pepino o pimiento"
      ],
      [
        "Vinagre de vino",
        "Limón"
      ]
    ]
  },
  "rec_bistec_de_ternera_con_arroz_y_acelgas_con_jamon": {
    "protagonistas": [
      "Bistec de ternera"
    ],
    "seQuita": [
      "Jamón serrano en taquitos"
    ],
    "seCambia": [
      [
        "Arroz",
        "Quinoa o patata"
      ],
      [
        "Acelgas",
        "La otra de las dos, o judía verde"
      ]
    ]
  },
  "rec_fideos_a_la_cazuela_con_magro_de_cerdo": {
    "protagonistas": [
      "Fideos gruesos sin gluten",
      "Magro de cerdo"
    ],
    "seQuita": [
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Tomate rallado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Caldo casero",
        "Caldo de verduras o agua"
      ]
    ]
  },
  "rec_arroz_con_conejo": {
    "protagonistas": [
      "Arroz bomba",
      "Conejo troceado"
    ],
    "seQuita": [
      "Azafrán"
    ],
    "seCambia": [
      [
        "Judía verde plana",
        "Brócoli o calabacín"
      ],
      [
        "Pimiento rojo",
        "Calabacín"
      ],
      [
        "Tomate rallado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Caldo casero",
        "Caldo de verduras o agua"
      ]
    ]
  },
  "rec_ensalada_cesar_con_pollo": {
    "protagonistas": [
      "Pechuga de pollo",
      "Lechuga romana"
    ],
    "seQuita": [
      "Parmesano en lascas",
      "Mayonesa sin ajo"
    ],
    "seCambia": [
      [
        "Pan sin gluten en dados",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "rec_berenjena_al_horno_con_tortilla_francesa": {
    "protagonistas": [
      "Berenjena",
      "Huevos"
    ],
    "seQuita": [
      "Orégano"
    ],
    "seCambia": [
      [
        "Pan de espelta de masa madre o sin gluten",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "rec_espinacas_a_la_crema_con_huevo": {
    "protagonistas": [
      "Espinacas",
      "Huevos"
    ],
    "seQuita": [
      "Parmesano rallado"
    ],
    "seCambia": [
      [
        "Acelgas",
        "La otra de las dos, o judía verde"
      ],
      [
        "Leche sin lactosa",
        "Bebida vegetal sin azúcar"
      ],
      [
        "Maicena",
        "Maicena o harina sin gluten"
      ]
    ]
  },
  "rec_wok_de_fideos_de_arroz_con_pollo_y_verduras": {
    "protagonistas": [
      "Fideos de arroz",
      "Pechuga de pollo en tiras"
    ],
    "seQuita": [
      "Brotes de soja",
      "Jengibre"
    ],
    "seCambia": [
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Calabacín",
        "Berenjena o judía verde"
      ],
      [
        "Cebolleta",
        "Puerro (o sin cebolla)"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "rec_bacalao_en_papillote_con_calabacin_zanahoria_y_boniato": {
    "protagonistas": [
      "Bacalao fresco"
    ],
    "seQuita": [
      "Limón"
    ],
    "seCambia": [
      [
        "Calabacín",
        "Berenjena o judía verde"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Boniato",
        "Patata"
      ]
    ]
  },
  "rec_polenta_con_bolonesa_de_ternera": {
    "protagonistas": [
      "Polenta",
      "Carne picada de ternera"
    ],
    "seQuita": [
      "Parmesano rallado"
    ],
    "seCambia": [
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Tomate triturado",
        "Pimiento rojo asado triturado"
      ]
    ]
  },
  "rec_espaguetis_al_pesto_de_avellanas_con_pavo": {
    "protagonistas": [
      "Espaguetis sin gluten o de trigo sarraceno",
      "Albahaca fresca",
      "Avellanas",
      "Pechuga de pavo"
    ],
    "seQuita": [
      "Parmesano"
    ],
    "seCambia": []
  },
  "rec_poke_de_arroz_con_atun_y_edamame": {
    "protagonistas": [
      "Arroz basmati",
      "Atún al natural"
    ],
    "seQuita": [
      "Brotes de soja"
    ],
    "seCambia": [
      [
        "Edamame",
        "Judía verde"
      ],
      [
        "Tomates cherry",
        "Pepino o pimiento"
      ],
      [
        "Salsa de soja",
        "Sal y un chorrito de limón"
      ]
    ]
  },
  "rec_estofado_de_pescado_blanco_con_patata_y_judias_verdes": {
    "protagonistas": [
      "Rape o merluza"
    ],
    "seQuita": [
      "Pimentón dulce"
    ],
    "seCambia": [
      [
        "Patata",
        "Boniato o arroz"
      ],
      [
        "Zanahoria",
        "Calabaza o calabacín"
      ],
      [
        "Judía verde",
        "Brócoli o calabacín"
      ],
      [
        "Tomate rallado",
        "Pimiento rojo asado triturado"
      ],
      [
        "Caldo casero",
        "Caldo de verduras o agua"
      ]
    ]
  },
  "rec_hamburguesa_de_conejo_con_boniato_y_kale": {
    "protagonistas": [
      "Conejo picado"
    ],
    "seQuita": [
      "Huevo"
    ],
    "seCambia": [
      [
        "Boniato",
        "Patata"
      ],
      [
        "Pan rallado sin gluten",
        "Pan rallado sin gluten o copos de avena"
      ]
    ]
  },
  "rec_ensalada_de_espinacas_con_huevo_duro_y_parmesano": {
    "protagonistas": [
      "Espinacas baby",
      "Huevos"
    ],
    "seQuita": [
      "Parmesano en lascas",
      "Nueces"
    ],
    "seCambia": [
      [
        "Pan de espelta de masa madre o sin gluten",
        "Pan sin gluten, o sin pan"
      ]
    ]
  },
  "rec_sardinas_al_horno_con_ensalada_de_arroz": {
    "protagonistas": [
      "Sardinas",
      "Arroz"
    ],
    "seQuita": [
      "Aceitunas",
      "Alcaparras"
    ],
    "seCambia": []
  }
});
