# Medición de 100 semanas por perfil, antes y después del lote 2 (2026-12-17)

`scripts/recetarios/medir.mjs --semanas 100`: semanas 60 a 159, cada una con la anterior como platos recientes, como en la app.
- «Antes»: `main` `e0ea1d9` (lote 1 y D-125), medido con el mismo `medir.mjs` de esta rama (que añade las columnas de ocasionales).
- «Después»: la rama `datos/platos-recetarios-lote2` (D-126): 126 platos de los recetarios, 29 con la marca `ocasional`.

## Resumen

| Perfil | Catálogo | Platos de los recetarios que puede recibir | … que salen alguna vez | Semanas con ≥4 pescados | Variantes en semanas seguidas | Variantes en la misma semana |
|---|---|---|---|---|---|---|
| Estándar (omni-2174) | 300 → 367 | 59 → 126 | 91 | 0 → 0 | 14 → 19 | 0 |
| Sin gluten (celiaco-2400) | 219 → 269 | 40 → 90 | 71 | 5 → 1 | 13 → 16 | 0 |
| SIBO (sibo-2000) | 248 → 305 | 49 → 106 | 77 | 9 → 0 | 19 → 19 | 0 |
| Vegetariano | 92 → 101 | 9 → 18 | 16 | 0 → 0 | 18 → 6 | 0 |
| Sin pescado | 191 → 238 | 36 → 83 | 64 | 0 → 0 | 16 → 31 | 0 |

No cambian con el lote, en ningún perfil:
- ningún plato repetido en la semana ni de la semana anterior;
- ternera, 2 por semana como máximo; ternera en guiso, 2 como máximo;
- ningún perfil llega a 5 pescados en una semana.

La única semana con 4 pescados (sin gluten, semana 100) es como las del lote 1: el cuarto es la cena del domingo (palometa al horno, nueva) y cede el tope por D-099.3 (`tope_pescado_semana_cede_d099`).

## Ocasionales (D-126)

Filtro: como mucho 1 por semana entre comidas y cenas; cada ocasional, 1 de cada 4 semanas por semilla.

| Perfil | Ocasionales que puede recibir | Semanas con 0 / 1 / 2 o más | Distintos que salen alguna vez | Cesiones del filtro (`ocasional_admitido`) |
|---|---|---|---|---|
| Estándar | 29 | 83 / 17 / 0 | 8 | 0 |
| Sin gluten | 21 | 68 / 32 / 0 | 10 | 0 |
| SIBO | 24 | 78 / 22 / 0 | 9 | 0 |
| Vegetariano | 4 | 98 / 2 / 0 | 2 | 0 |
| Sin pescado | 24 | 71 / 29 / 0 | 10 | 0 |

Veces en 100 semanas de los que salen:
- **Estándar:** tortilla de patatas guisada 6, lentejas con chorizo 4, espaguetis sin gluten al pesto 2, bacalao cocido con alcachofas 1, cordero estofado 1, lacón con grelos 1, garbanzos con chorizo 1, jarrete 1.
- **Sin gluten:** tortilla de patatas guisada 6, lentejas con chorizo 6, lacón con grelos 5, bacalao cocido 4, espaguetis al pesto 4, garbanzos con chorizo 2, arroz a la cubana 2, raxo 1, jarrete 1, huevos fritos con patatas 1.
- **SIBO:** lacón con grelos 6, tortilla de patatas guisada 4, espaguetis al pesto 3, raxo 2, hojas de repollo rellenas 2, arroz a la cubana 2, cordero 1, pulpo á feira 1, filete empanado 1.
- **Vegetariano:** huevos fritos con patatas 1, tortilla de patatas guisada 1.
- **Sin pescado:** garbanzos con chorizo 6, lentejas con chorizo 5, filete empanado 4, lacón con grelos 4, raxo 3, tortilla guisada 2, espaguetis al pesto 2, croquetas de pollo 1, rollo de carne 1, arroz a la cubana 1.

**Salen menos de lo que buscaba la propuesta** («un ocasional cada una o dos semanas y cada plato unas pocas veces al año»): hay un ocasional en el 17–32 % de las semanas (uno cada 3 a 6 semanas), y en estándar 21 de los 29 no salen nunca en 100 semanas. El tope de 1 no llega a actuar: la semana que un ocasional es elegible, todavía compite con los ~150 platos rotativos del hueco y con los demás filtros. El «1 de cada 4» es el número que se puede ajustar (por ejemplo, 1 de cada 2), si Javi quiere que salgan más.

## Huevo secundario que sube a 2 (comidas en 100 semanas)

Estándar 34 → 47; sin gluten 15 → 26; SIBO 0 → 24; sin pescado 0 → 27. Casi todo es la «judías verdes con jamón y huevo escalfado» (fila 115): su proteína principal es el jamón (7,2 g frente a 6,6 g del huevo; menos del 10 %, y el nombre dice primero el jamón), así que es de familia carne y su huevo sube a 2 por D-111, como la sopa castellana. Las acelgas y las judías con tomate tienen el huevo como proteína principal y no cuentan aquí.
