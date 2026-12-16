/* ────────────────────────────────────────────────────────────────
 * sustitutos.js — qué hacer con cada ingrediente que la persona no come
 * ────────────────────────────────────────────────────────────────
 * GENERADO por scripts/quitar-ingredientes/generar.mjs a partir de
 * scripts/quitar-ingredientes/sustitutos.csv. No editar a mano: se cambia el CSV
 * y se vuelve a generar.
 * Encargo «quitar ingredientes en vez de quitar platos» (2026-12-16).
 * ──────────────────────────────────────────────────────────────── */

// En orden: el primer patrón que casa con el ingrediente (sin acentos, en minúsculas) decide.
// accion: «quita» (sin sustituto) o «cambia» (por «sustituto», texto de la hoja).
export const SUSTITUTOS = Object.freeze([
  {
    "patron": "\\bajo\\b|ajo en polvo",
    "ingrediente": "Ajo",
    "grupo": "Aromático",
    "accion": "quita",
    "sustituto": null,
    "nota": "Si el plato lleva ajo en el aceite, se cocina con AOVE solo. Si el ajo es el plato (sopa de ajo, ajoblanco), el plato no sale."
  },
  {
    "patron": "perejil",
    "ingrediente": "Perejil",
    "grupo": "Aromático",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "cilantro",
    "ingrediente": "Cilantro",
    "grupo": "Aromático",
    "accion": "cambia",
    "sustituto": "Perejil",
    "nota": "Se cambia por perejil si la persona lo come."
  },
  {
    "patron": "guindilla|cayena|chile|aji |sriracha|tabasco|harissa|gochujang",
    "ingrediente": "Guindilla / picante",
    "grupo": "Aromático",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "oregano|tomillo|romero|laurel|hierbas provenzales|albahaca|eneldo|menta|hierbabuena|lemongrass|galanga|lima kaffir",
    "ingrediente": "Hierbas",
    "grupo": "Aromático",
    "accion": "quita",
    "sustituto": null,
    "nota": "Se quita la hierba que la persona no come; las demás se quedan."
  },
  {
    "patron": "pimenton",
    "ingrediente": "Pimentón",
    "grupo": "Especia",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "comino|curcuma|curry|garam masala|ras el hanout|canela|nuez moscada|azafran|cilantro molido|achiote",
    "ingrediente": "Especias",
    "grupo": "Especia",
    "accion": "quita",
    "sustituto": null,
    "nota": "Si la especia da nombre al plato (curry), el plato no sale."
  },
  {
    "patron": "pimienta",
    "ingrediente": "Pimienta",
    "grupo": "Especia",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "jengibre",
    "ingrediente": "Jengibre",
    "grupo": "Aromático",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "^lim(o|a)n?$|^lima$|piel de limon|^limon",
    "ingrediente": "Limón / lima",
    "grupo": "Aromático",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "vinagre|mirin",
    "ingrediente": "Vinagre",
    "grupo": "Condimento",
    "accion": "cambia",
    "sustituto": "Limón",
    "nota": "En aliños se cambia por limón si la persona lo come."
  },
  {
    "patron": "mostaza",
    "ingrediente": "Mostaza",
    "grupo": "Condimento",
    "accion": "quita",
    "sustituto": null,
    "nota": "Si la mostaza da nombre al plato (lomo a la mostaza), se rehace el aliño con hierbas."
  },
  {
    "patron": "miel|azucar|sirope",
    "ingrediente": "Miel / azúcar",
    "grupo": "Condimento",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "salsa de soja|salsa de pescado|salsa hoisin|tamarindo|miso|dashi",
    "ingrediente": "Salsa de soja y salsas asiáticas",
    "grupo": "Condimento",
    "accion": "cambia",
    "sustituto": "Sal y un chorrito de limón",
    "nota": "Si es la base del plato (sopa de miso, teriyaki), el plato no sale."
  },
  {
    "patron": "salsa verde mexicana|ketchup|tahini|crema de cacahuete|hummus",
    "ingrediente": "Salsas para untar",
    "grupo": "Condimento",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "levadura nutricional",
    "ingrediente": "Levadura nutricional",
    "grupo": "Condimento",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "vino|cerveza|moscatel",
    "ingrediente": "Vino / cerveza de cocinar",
    "grupo": "Alcohol de cocina",
    "accion": "cambia",
    "sustituto": "Caldo",
    "nota": null
  },
  {
    "patron": "alioli|mayonesa",
    "ingrediente": "Mayonesa / alioli",
    "grupo": "Salsa",
    "accion": "cambia",
    "sustituto": "Yogur natural con limón",
    "nota": null
  },
  {
    "patron": "tomate frito|salsa de tomate",
    "ingrediente": "Tomate frito",
    "grupo": "Salsa",
    "accion": "cambia",
    "sustituto": "Tomate triturado casero",
    "nota": "Quien no come ajo o cebolla sabrá elegir un tomate que no los lleve."
  },
  {
    "patron": "caldo de pescado|fumet",
    "ingrediente": "Caldo de pescado",
    "grupo": "Caldo",
    "accion": "cambia",
    "sustituto": "Caldo de verduras",
    "nota": null
  },
  {
    "patron": "caldo de verduras",
    "ingrediente": "Caldo de verduras",
    "grupo": "Caldo",
    "accion": "cambia",
    "sustituto": "Agua",
    "nota": null
  },
  {
    "patron": "caldo",
    "ingrediente": "Caldo",
    "grupo": "Caldo",
    "accion": "cambia",
    "sustituto": "Caldo de verduras o agua",
    "nota": null
  },
  {
    "patron": "tinta",
    "ingrediente": "Tinta de calamar",
    "grupo": "Salsa",
    "accion": "quita",
    "sustituto": null,
    "nota": "Si da nombre al plato (en su tinta), el plato no sale."
  },
  {
    "patron": "cebolla|cebolleta|cebolletas",
    "ingrediente": "Cebolla / cebolleta",
    "grupo": "Verdura de sofrito",
    "accion": "cambia",
    "sustituto": "Puerro (o sin cebolla)",
    "nota": "Si la cebolla es el plato (encebollado, sopa de cebolla), el plato no sale."
  },
  {
    "patron": "puerro",
    "ingrediente": "Puerro",
    "grupo": "Verdura de sofrito",
    "accion": "cambia",
    "sustituto": "Cebolleta (o sin puerro)",
    "nota": null
  },
  {
    "patron": "apio",
    "ingrediente": "Apio",
    "grupo": "Verdura de sofrito",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "tomate (triturado|rallado)|tomates? maduros?$",
    "ingrediente": "Tomate (en salsa)",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Pimiento rojo asado triturado",
    "nota": null
  },
  {
    "patron": "tomate|tomates",
    "ingrediente": "Tomate (crudo o en trozos)",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Pepino o pimiento",
    "nota": null
  },
  {
    "patron": "pimiento",
    "ingrediente": "Pimiento",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Calabacín",
    "nota": null
  },
  {
    "patron": "zanahoria",
    "ingrediente": "Zanahoria",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Calabaza o calabacín",
    "nota": null
  },
  {
    "patron": "calabacin",
    "ingrediente": "Calabacín",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Berenjena o judía verde",
    "nota": null
  },
  {
    "patron": "berenjena",
    "ingrediente": "Berenjena",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Calabacín",
    "nota": null
  },
  {
    "patron": "brocoli",
    "ingrediente": "Brócoli",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Judía verde o coliflor",
    "nota": null
  },
  {
    "patron": "coliflor",
    "ingrediente": "Coliflor",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Brócoli",
    "nota": null
  },
  {
    "patron": "judias? verdes?|judia verde plana",
    "ingrediente": "Judía verde",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Brócoli o calabacín",
    "nota": null
  },
  {
    "patron": "espinacas|acelgas",
    "ingrediente": "Espinacas / acelgas",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "La otra de las dos, o judía verde",
    "nota": null
  },
  {
    "patron": "esparragos",
    "ingrediente": "Espárragos",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Judía verde",
    "nota": null
  },
  {
    "patron": "alcachofa",
    "ingrediente": "Alcachofa",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Judía verde",
    "nota": null
  },
  {
    "patron": "champinon|setas|shiitake",
    "ingrediente": "Champiñones / setas",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Calabacín",
    "nota": null
  },
  {
    "patron": "calabaza",
    "ingrediente": "Calabaza",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Zanahoria",
    "nota": null
  },
  {
    "patron": "repollo|berza|col |^col|coles de bruselas|pak choi|col china|col morada",
    "ingrediente": "Repollo / coles",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Judía verde o brócoli",
    "nota": null
  },
  {
    "patron": "grelos",
    "ingrediente": "Grelos",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "Espinacas o acelgas",
    "nota": null
  },
  {
    "patron": "pepino|pepinillos",
    "ingrediente": "Pepino",
    "grupo": "Verdura cruda",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "lechuga|escarola|rucula|mezclum|ensalada",
    "ingrediente": "Lechuga / ensalada",
    "grupo": "Verdura cruda",
    "accion": "cambia",
    "sustituto": "Otra hoja verde",
    "nota": null
  },
  {
    "patron": "aguacate",
    "ingrediente": "Aguacate",
    "grupo": "Verdura cruda",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "brotes de soja",
    "ingrediente": "Brotes de soja",
    "grupo": "Verdura cruda",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "aceitunas|alcaparras",
    "ingrediente": "Aceitunas",
    "grupo": "Otros",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "maiz o guisantes",
    "ingrediente": "Maíz o guisantes",
    "grupo": "Verdura",
    "accion": "cambia",
    "sustituto": "El que la persona coma, o pimiento",
    "nota": null
  },
  {
    "patron": "^maiz",
    "ingrediente": "Maíz",
    "grupo": "Verdura",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "guisantes",
    "ingrediente": "Guisantes",
    "grupo": "Legumbre secundaria",
    "accion": "cambia",
    "sustituto": "Judía verde",
    "nota": null
  },
  {
    "patron": "habas",
    "ingrediente": "Habas",
    "grupo": "Legumbre",
    "accion": "cambia",
    "sustituto": "Judía verde",
    "nota": null
  },
  {
    "patron": "edamame",
    "ingrediente": "Edamame",
    "grupo": "Legumbre secundaria",
    "accion": "cambia",
    "sustituto": "Judía verde",
    "nota": null
  },
  {
    "patron": "garbanzos|lentejas|alubias|fabes",
    "ingrediente": "Legumbre",
    "grupo": "Legumbre",
    "accion": "cambia",
    "sustituto": "Patata o arroz (lo hace ya la guarnición de engine2)",
    "nota": "Casi siempre es el protagonista: entonces el plato no sale."
  },
  {
    "patron": "patata|patatas|gnocchi",
    "ingrediente": "Patata",
    "grupo": "Hidrato",
    "accion": "cambia",
    "sustituto": "Boniato o arroz",
    "nota": null
  },
  {
    "patron": "boniato",
    "ingrediente": "Boniato",
    "grupo": "Hidrato",
    "accion": "cambia",
    "sustituto": "Patata",
    "nota": null
  },
  {
    "patron": "arroz",
    "ingrediente": "Arroz",
    "grupo": "Hidrato",
    "accion": "cambia",
    "sustituto": "Quinoa o patata",
    "nota": null
  },
  {
    "patron": "quinoa|bulgur",
    "ingrediente": "Quinoa / bulgur",
    "grupo": "Hidrato",
    "accion": "cambia",
    "sustituto": "Arroz",
    "nota": null
  },
  {
    "patron": "pasta|espaguetis|macarrones|fideos|placas de|lasana",
    "ingrediente": "Pasta",
    "grupo": "Hidrato",
    "accion": "cambia",
    "sustituto": "Pasta sin gluten o arroz",
    "nota": null
  },
  {
    "patron": "pan rallado",
    "ingrediente": "Pan rallado",
    "grupo": "Rebozado / ligazón",
    "accion": "cambia",
    "sustituto": "Pan rallado sin gluten o copos de avena",
    "nota": null
  },
  {
    "patron": "\\bpan\\b|pita|tortilla integral|tortillas de maiz|bao|brioche|obleas|masa para",
    "ingrediente": "Pan / masas",
    "grupo": "Hidrato",
    "accion": "cambia",
    "sustituto": "Pan sin gluten, o sin pan",
    "nota": "Si la masa es el plato (empanada, empanadillas, gyozas), el plato no sale."
  },
  {
    "patron": "harina|maicena",
    "ingrediente": "Harina",
    "grupo": "Rebozado / ligazón",
    "accion": "cambia",
    "sustituto": "Maicena o harina sin gluten",
    "nota": null
  },
  {
    "patron": "copos de avena",
    "ingrediente": "Avena",
    "grupo": "Hidrato",
    "accion": "cambia",
    "sustituto": "Pan rallado",
    "nota": null
  },
  {
    "patron": "castanas",
    "ingrediente": "Castañas",
    "grupo": "Hidrato",
    "accion": "cambia",
    "sustituto": "Patata",
    "nota": null
  },
  {
    "patron": "leche de coco",
    "ingrediente": "Leche de coco",
    "grupo": "Lácteo / sustituto",
    "accion": "cambia",
    "sustituto": "Leche evaporada o bebida vegetal",
    "nota": null
  },
  {
    "patron": "leche|bebida de soja",
    "ingrediente": "Leche",
    "grupo": "Lácteo",
    "accion": "cambia",
    "sustituto": "Bebida vegetal sin azúcar",
    "nota": null
  },
  {
    "patron": "mantequilla",
    "ingrediente": "Mantequilla",
    "grupo": "Lácteo",
    "accion": "cambia",
    "sustituto": "AOVE",
    "nota": null
  },
  {
    "patron": "queso|parmesano|mozzarella|pecorino|ricotta|feta|requeson",
    "ingrediente": "Queso",
    "grupo": "Lácteo",
    "accion": "quita",
    "sustituto": null,
    "nota": "Si el queso es el plato (quesadilla, caprese), el plato no sale."
  },
  {
    "patron": "yogur",
    "ingrediente": "Yogur",
    "grupo": "Lácteo",
    "accion": "cambia",
    "sustituto": "Yogur vegetal",
    "nota": null
  },
  {
    "patron": "nata",
    "ingrediente": "Nata",
    "grupo": "Lácteo",
    "accion": "cambia",
    "sustituto": "Leche evaporada o bebida vegetal para cocinar",
    "nota": null
  },
  {
    "patron": "pollo|pavo|ternera|cerdo|lomo|conejo|cordero|carne picada|merluza|bacalao|dorada|besugo|salmon|lubina|corvina|trucha|pescado|palometa|caballa|jurel|pez espada|calamar|sepia|pulpo|tofu|tempeh|seitan|soja texturizada|redondo|jarrete|costilla|chuletillas|solomillo|filete",
    "ingrediente": "Proteína principal",
    "grupo": "Proteína principal",
    "accion": "quita",
    "sustituto": null,
    "nota": "Casi siempre es el protagonista: entonces el plato no sale."
  },
  {
    "patron": "levadura quimica|alga",
    "ingrediente": "Otros",
    "grupo": "Otros",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "huevo|huevos|clara|yema",
    "ingrediente": "Huevo",
    "grupo": "Proteína",
    "accion": "quita",
    "sustituto": null,
    "nota": "Como topping se quita; si liga una masa (albóndigas), se usa pan remojado en leche."
  },
  {
    "patron": "jamon|chorizo|panceta|guanciale|morcilla|lacon|unto|hueso de jamon",
    "ingrediente": "Jamón y embutidos",
    "grupo": "Proteína",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "atun|bonito|sardinas",
    "ingrediente": "Atún / pescado en conserva",
    "grupo": "Proteína",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "gambas|langostinos|almejas|chirlas|mejillones|berberechos",
    "ingrediente": "Marisco",
    "grupo": "Proteína",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "almendra|nueces|pinones|cacahuete|semillas|sesamo",
    "ingrediente": "Frutos secos y semillas",
    "grupo": "Otros",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "pasas|platano|pina|manzana",
    "ingrediente": "Fruta",
    "grupo": "Otros",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  },
  {
    "patron": "aove|aceite de oliva",
    "ingrediente": "AOVE",
    "grupo": "Grasa",
    "accion": "cambia",
    "sustituto": "Aceite de girasol",
    "nota": null
  },
  {
    "patron": "aceite",
    "ingrediente": "Aceite",
    "grupo": "Grasa",
    "accion": "cambia",
    "sustituto": "AOVE",
    "nota": null
  },
  {
    "patron": "^sal( |$)|sal gruesa|sal gorda|sal en escamas",
    "ingrediente": "Sal",
    "grupo": "Condimento",
    "accion": "quita",
    "sustituto": null,
    "nota": null
  }
].map(Object.freeze));
