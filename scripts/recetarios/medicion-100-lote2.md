# Medición de 100 semanas por perfil, antes y después del lote 2 (2026-12-17)

`scripts/recetarios/medir.mjs --semanas 100`: semanas 60 a 159, cada una con la anterior como platos recientes, como en la app.
- «Antes»: `main` `e0ea1d9` (lote 1 y D-125), medido con el mismo `medir.mjs` de esta rama (que añade las columnas de ocasionales).
- «Después»: la rama `datos/platos-recetarios-lote2` (D-126): 126 platos de los recetarios, 29 con la marca `ocasional`, cada uno elegible 1 de cada 2 semanas (Javi, tras la revisión del PR #40; la primera medición, con 1 de cada 4, va al final).

## Resumen

| Perfil | Catálogo | Platos de los recetarios que puede recibir | … que salen alguna vez | Semanas con ≥4 pescados | Variantes en semanas seguidas | Variantes en la misma semana |
|---|---|---|---|---|---|---|
| Estándar (omni-2174) | 300 → 367 | 59 → 126 | 95 | 0 → 0 | 14 → 15 | 0 |
| Sin gluten (celiaco-2400) | 219 → 269 | 40 → 90 | 69 | 5 → 0 | 13 → 20 | 0 |
| SIBO (sibo-2000) | 248 → 305 | 49 → 106 | 78 | 9 → 3 | 19 → 19 | 0 |
| Vegetariano | 92 → 101 | 9 → 18 | 18 | 0 → 0 | 18 → 14 | 0 |
| Sin pescado | 191 → 238 | 36 → 83 | 65 | 0 → 0 | 16 → 20 | 0 |

No cambian con el lote, en ningún perfil:
- ningún plato repetido en la semana ni de la semana anterior;
- ternera, 2 por semana como máximo; ternera en guiso, 2 como máximo;
- ningún perfil llega a 5 pescados en una semana.

Las semanas con 4 pescados (SIBO: 84, 124 y 133) son como las del lote 1: el cuarto es la cena del domingo (atún en conserva) y el tope cede por D-099.3 (`tope_pescado_semana_cede_d099`), porque sin el pescado todos los candidatos repetirían cerdo, pavo o conejo del día o del de al lado. Ninguna de las tres lleva un ocasional: el cambio del filtro mueve el camino del walk, y con él las semanas en que se da el caso.

## Ocasionales (D-126)

Filtro: como mucho 1 por semana entre comidas y cenas; cada ocasional, 1 de cada 2 semanas por semilla.

| Perfil | Ocasionales que puede recibir | Semanas con uno (1 de cada 4 → 1 de cada 2) | Semanas con 2 o más | No salen nunca en 100 semanas | Cesiones (`ocasional_admitido`) |
|---|---|---|---|---|---|
| Estándar | 29 | 17 % → 37 % | 0 | 21 → 13 | 0 |
| Sin gluten | 21 | 32 % → 36 % | 0 | 11 → 11 | 0 |
| SIBO | 24 | 22 % → 32 % | 0 | 15 → 12 | 0 |
| Vegetariano | 4 | 2 % → 5 % | 0 | 2 → 0 | 0 |
| Sin pescado | 24 | 29 % → 52 % | 0 | 14 → 13 | 0 |

Veces en 100 semanas de los que salen (1 de cada 2):
- **Estándar:** lentejas con chorizo 8, lacón con grelos 7, tortilla de patatas guisada 4, filete empanado 3, espaguetis sin gluten al pesto 3, bacalao cocido 2; una vez: calamares rellenos, canelones, croquetas de pollo, cordero estofado, arroz a la cubana, hojas de repollo rellenas, jarrete, calamares a la romana, huevos fritos con patatas, chuletillas.
- **Sin gluten:** lacón con grelos 7, lentejas con chorizo 6, tortilla guisada 6, espaguetis al pesto 6, huevos fritos con patatas 2, arroz a la cubana 2, garbanzos con chorizo 2, bacalao cocido 2, raxo 2, chuletillas 1.
- **SIBO:** lacón con grelos 8, espaguetis al pesto 6, tortilla guisada 4, raxo 3, arroz a la cubana 2, pulpo á feira 2, hojas de repollo rellenas 2; una vez: filete empanado, chuletillas, macarrones con chorizo, costillas guisadas, huevos fritos con patatas.
- **Vegetariano:** tortilla guisada 2; una vez: huevos fritos con patatas, arroz a la cubana, huevos encapotados.
- **Sin pescado:** lentejas con chorizo 13, espaguetis al pesto 10, garbanzos con chorizo 10, lacón con grelos 8, arroz a la cubana 2, huevos fritos con patatas 2, rollo de carne 2, cordero estofado 2; una vez: raxo, huevos encapotados, canelones.

Con 1 de cada 2 el tope de 1 por semana sigue sin dejar pasar dos, y el filtro no cede nunca. Siguen saliendo poco y repartidos de forma desigual: unos pocos (lentejas y garbanzos con chorizo, lacón con grelos, espaguetis al pesto) se llevan casi todas las salidas. El resto compite con los ~150 platos rotativos del hueco.

## Huevo secundario que sube a 2 (comidas en 100 semanas)

Estándar 34 → 43; sin gluten 15 → 31; SIBO 0 → 16; sin pescado 0 → 21. Casi todo es la «judías verdes con jamón y huevo escalfado» (fila 115): su proteína principal es el jamón (7,2 g frente a 6,6 g del huevo; menos del 10 %, y el nombre dice primero el jamón), así que es de familia carne y su huevo sube a 2 por D-111, como la sopa castellana. Las acelgas y las judías con tomate tienen el huevo como proteína principal y no cuentan aquí.

## Primera medición, con 1 de cada 4 (para comparar)

Semanas con un ocasional: estándar 17 %, sin gluten 32 %, SIBO 22 %, vegetariano 2 %, sin pescado 29 %. No salían nunca: 21, 11, 15, 2 y 14. Semanas con 4 pescados: sin gluten 1 (semana 100, la palometa de la cena del domingo, cesión por D-099.3), SIBO 0.
