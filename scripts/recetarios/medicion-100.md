# Medición de 100 semanas por perfil, antes y después del lote 1 (2026-12-17)

`scripts/recetarios/medir.mjs --semanas 100`: semanas 60 a 159, cada una con la anterior como platos recientes, como en la app.
- «Antes»: `main` `ee3e213`.
- «Después»: la rama `datos/platos-recetarios`, con la regla del 10 % en claveP y con la verdura añadida a cuatro platos (pollo asado, asado de ternera, merluza a la gallega y caldeirada).

Ningún perfil llega a 5 pescados en una semana.

| Perfil | Semanas con ≥4 pescados (antes → después) | Máximo de pescados por semana | Variantes del mismo grupo en semanas seguidas | Variantes en la misma semana | Platos nuevos que puede recibir | … que no salen nunca |
|---|---|---|---|---|---|---|
| Estándar (omni-2174) | 0 % → 0 % | 3 → 3 | 0 → 14 | 0 | 59 | 9 |
| Sin gluten (celiaco-2400) | 8 % → 5 % | 4 → 4 | 0 → 13 | 0 | 40 | 3 |
| SIBO (sibo-2000) | 8 % → 10 % | 4 → 4 | 0 → 20 | 0 | 47 | 2 |
| Vegetariano | 0 % → 0 % | 0 → 0 | 0 → 18 | 0 | 9 | 0 |
| Sin pescado | 0 % → 0 % | 0 → 0 | 0 → 16 | 0 | 36 | 3 |

Estas columnas no cambian con el lote, en ningún perfil:
- ningún plato repetido en la semana ni de la semana anterior;
- ternera, 2 por semana como máximo;
- ternera en guiso, 2 como máximo (en estándar pasa de 1 a 2).

En los perfiles que comen pescado, las semanas que no llegan a 4 tienen exactamente 3.

## «Platos nuevos que puede recibir» y «que no salen nunca»

La hoja tiene 136 platos, pero al catálogo solo han entrado 59 (los del lote 1, sin ocasionales ni los 5 que piden un ingrediente cocinado). «Puede recibir» son los de esos 59 que pasan los filtros del perfil: estándar, los 59; sin gluten, 40; SIBO, 47; vegetariano, 9; sin pescado, 36. «No salen nunca» son los que, pudiendo salir, no aparecen en ninguna de las 100 semanas.

- **En ningún perfil:** «Poke de arroz con atún y edamame». Estándar y sin gluten pueden recibirlo; SIBO no (edamame).
- **Estándar (9):** pimientos rellenos de carne y arroz, pastel de carne picada, paella de pollo y verduras, calabacines rellenos de carne, huevos pasados por agua con picatostes, dorada al horno con patatas panaderas, salmón guisado con patatas, mejillones guisados con tomate, poke.
- **Sin gluten (3):** tortilla de atún en escabeche, bonito con tomate y cebolla, salmón guisado con patatas.
- **SIBO (2):** tortilla de atún en escabeche, arroz con conejo.
- **Sin pescado (3):** rollo de carne picada, ragú de ternera con guisantes, huevos pasados por agua.

Salvo el poke, todos salen en algún otro perfil: es el sorteo en 100 semanas.

**Los cuatro platos a los que se añadió verdura ya salen.** Veces en 100 semanas:
- Pollo asado: estándar 6, sin gluten 3, SIBO 6, sin pescado 3.
- Asado de ternera: 3, 1, 2 y 2.
- Merluza a la gallega: 11, 6 y 12.
- Caldeirada: 3, 2 y 4.

Los huevos a la flamenca (sin tocar) salen ahora en estándar. Antes perdían siempre en el paso 5: el sorteo es otro.

## Semanas con 4 pescados

En todas, el cuarto pescado es la **cena del domingo**, el último hueco de la semana. En todas actúa la vuelta atrás que ya existía (`tope_pescado_semana_cede_d099`, decisión del 2026-11-16): sin el pescado, todos los candidatos de esa cena repetirían una proteína que ya sale el sábado o el domingo (por ejemplo cerdo, conejo o pavo), y la separación por proteína (D-099.3) pasa por delante del tope.

| Perfil | Semanas | Con algún plato nuevo entre los 4 pescados | El cuarto, ¿es un plato nuevo? |
|---|---|---|---|
| Sin gluten | 66, 120, 122, 139, 153 | 4 de 5 (merluza a la gallega; lubina con puerros; ensalada de patata con atún; bacalao en papillote y caldeirada) | Nunca |
| SIBO | 61, 63, 99, 103, 113, 115, 116, 125, 126, 141 | 4 de 10 (ensalada de patata con atún; caldeirada; salmón guisado; merluza a la gallega y lubina con puerros) | Nunca |

Antes del lote ya pasaba en el 8 % de las semanas de los dos perfiles. Que cambien las semanas y el porcentaje es sobre todo efecto del sorteo: con otro catálogo, el azar cae distinto. Los platos nuevos solo ocupan alguno de los tres primeros pescados. La medición de la primera versión del lote, sin la verdura añadida, daba 13 % en SIBO y 1 % en sin gluten.

## Huevo secundario que sube a 2 (comidas en 100 semanas)

Estándar 29 → 34; sin gluten 0 → 15; SIBO 0 → 1. Antes solo era la sopa castellana. Ahora también la ensalada de patata con atún, la de arroz con atún y la de garbanzos aliñados (D-111 sin cambios).
