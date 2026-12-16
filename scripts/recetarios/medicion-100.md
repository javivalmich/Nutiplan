# Medición de 100 semanas por perfil, antes y después del lote 1 (2026-12-17)

`scripts/recetarios/medir.mjs --semanas 100` (semanas 60 a 159, cada una con la anterior como platos recientes, como en la app). «Antes» = `main` `ee3e213`; «después» = la rama `datos/platos-recetarios` con la regla del 10 % en claveP. Ningún perfil llega a 5 pescados en una semana.

| Perfil | Semanas con ≥4 pescados (antes → después) | Máximo de pescados por semana | Variantes del mismo grupo en semanas seguidas | Variantes en la misma semana | Platos nuevos que puede recibir | … que no salen nunca |
|---|---|---|---|---|---|---|
| Estándar (omni-2174) | 0 % → 0 % | 3 → 3 | 0 → 8 | 0 | 59 | 11 |
| Sin gluten (celiaco-2400) | 8 % → 1 % | 4 → 4 | 0 → 11 | 0 | 40 | 5 |
| SIBO (sibo-2000) | 8 % → 13 % | 4 → 4 | 0 → 13 | 0 | 47 | 8 |
| Vegetariano | 0 % → 0 % | 0 → 0 | 0 → 18 | 0 | 9 | 0 |
| Sin pescado | 0 % → 0 % | 0 → 0 | 0 → 13 | 0 | 36 | 3 |

En todos los perfiles, antes y después: ningún plato repetido en la semana ni de la semana anterior; ternera 2 por semana como máximo. Las semanas con 4 pescados son todas la vuelta atrás que ya existía (`tope_pescado_semana_cede_d099`).

## Variantes en semanas seguidas

Están permitidas: el grupo es un filtro dentro de la semana, y entre semanas las variantes rotan. Las más frecuentes:
- Vegetariano: «Garbanzos con acelgas» y «Garbanzos con pimentón con espinacas» se alternan semana a semana (16 de las 18 veces); tiene pocas legumbres donde elegir.
- Lomo de cerdo con repollo ↔ con leche y conejo encebollado ↔ guisado con almendras, en los perfiles que comen carne.

## Platos que no salen nunca en ningún perfil (5)

- **«Pollo asado al limón con patatas», «Asado de ternera con patatas», «Merluza a la gallega con cachelos» y «Caldeirada de pescado»:** no llevan verdura según la tabla (la patata no cuenta, y la cebolla solo cuenta desde 100 g). Son solo de comida, la comida es el primer hueco del día y el día siempre está «sin verdura aún», así que el paso 4 (D-024) los deja siempre en el nivel descartado.
- **«Huevos a la flamenca»** (cena): llega al pool, pero lleva cuatro verduras (tomate, pimiento, espárragos, judías) y el paso 5 (identidad de verdura, D-044) siempre encuentra otro candidato que repite menos verdura de la semana.

Por perfil, además de esos 5: estándar no recibe nunca «Albóndigas de ternera en salsa con arroz», «Pastel de carne picada y puré de patata», «Tortilla de atún en escabeche con ensalada de tomate», «Huevos pasados por agua con picatostes», «Dorada al horno con patatas panaderas» y «Salmón guisado con patatas»; sin gluten, «Pimientos rellenos de carne y arroz»; SIBO, «Rollo de carne picada en salsa», «Huevos pasados por agua con picatostes» y «Dorada al horno con patatas panaderas». Estos sí salen en otros perfiles: es el sorteo en 100 semanas.

## Huevo secundario que sube a 2 (comidas en 100 semanas)

Estándar 29 → 43; sin gluten 0 → 17; SIBO 0 → 1. Antes era la sopa castellana; ahora se suman las ensaladas de patata con atún, de arroz con atún y de garbanzos aliñados (D-111 sin cambios).
