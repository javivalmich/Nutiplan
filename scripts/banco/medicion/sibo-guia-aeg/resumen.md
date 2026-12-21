# SIBO, guía de la AEG: medición y propuestas (D-128)

«Antes» es `main` en `befb9ee`. Scripts: `siboGuia.mjs` (platos y semanas) y `siboTopes.mjs` (gramos), en `scripts/banco/medicion/`. Ejemplos de 3 semanas: `ejemplos.md`.

## Platos que se ofrecen

| Perfil | Comidas y cenas | Desayunos | Tentempiés |
|---|---|---|---|
| SIBO | 305 → 301 | 25 → 22 | 12 → 9 |
| SIBO + vegetariana | 67 → 56 | 32 → 22 | 12 → 9 |
| SIBO + vegana | 24 → 18 | 20 → 9 | 8 → 5 |
| SIBO + sin lactosa | 297 → 293 | 24 → 22 | 12 → 9 |
| SIBO + celíaco | 272 → 269 | 13 → 12 | 11 → 8 |
| SIBO + sin ajo | 306 → 302 | 25 → 22 | 12 → 9 |
| SIBO + sin cebolla | 304 → 300 | 25 → 22 | 12 → 9 |

No entra ningún plato nuevo. En todos los perfiles la semana 60 sale entera con engine2.

**Salen con SIBO**
- Comidas y cenas: pasta alla norma con atún (ricotta salata, 20 g), pollo en pepitoria (almendras, 10 g), conejo guisado con almendras (10 g) y trucha con jamón y almendras (8 g).
- Desayunos: copos de avena con yogur y almendras; kéfir con avena y frutos rojos; requesón con sirope de arce, nueces y tostada.
- Tentempiés: fruta con frutos secos («nueces o almendras»), yogur con frutos rojos y almendras, kéfir con fruta.
- Con dieta vegetariana salen además 5 platos con requesón y 6 con soja texturizada; con vegana, los 6 de soja texturizada y casi todos los desayunos con bebida de soja.

## Menús (perfil `sibo-2000`)

- 8 semanas: 0 comidas con vetados. Días sin proteína suficiente, 24 → 23. Desvío de la semana, de −2,5…−0,5 % a −2,7…+0,2 %. Familia de proteína en días seguidos, 6 → 8.
- 3 semanas de ejemplo: cambian de plato 69 de 84 comidas. Al salir 4 platos y 6 desayunos o tentempiés cambia el sorteo de toda la semana. De las 84 comidas de antes, 11 llevaban algo de la lista nueva; ahora, ninguna.
- Los otros 11 perfiles del banco no cambian.

## Aviso a las 4 semanas: propuesta, sin implementar

Hoy no se guarda en ningún sitio cuándo se activa SIBO: `intolerances` es una lista de claves sin fecha, y `updatedAt` del perfil cambia con cualquier edición.

**Dónde guardarlo:** dos campos opcionales en el perfil, junto a `intolerances`.

| Campo | Qué guarda | Cuándo se escribe |
|---|---|---|
| `siboDesde` | Fecha (`2026-12-21`) | Al marcar SIBO. Al desmarcarlo se borra; si se vuelve a marcar, empieza de cero |
| `siboAvisoCerrado` | `true` | Al cerrar el aviso. Se borra junto con `siboDesde` |

- **No hace falta migración de base de datos.** El perfil ya se guarda entero como JSON en el navegador y en `user_data`, así que los dos campos viajan solos entre dispositivos. La tabla `preferences` tiene una lista cerrada de campos (`upsertPreferences`, `src/data/sdb.js`) y no haría falta tocarla.
- **Quien ya tiene SIBO marcado** no tiene fecha. Propuesta: empezar a contar el día en que abra la app con esta versión. El aviso le llegaría tarde, pero nunca con una fecha inventada.
- **El motor no lee estos campos:** el menú es el mismo con o sin aviso. El cálculo iría en una función pura en `src/plan/` y el aviso, en `OriginalPlanApp.jsx`, encima de las pestañas.
- **Tests:** 27 días, sin aviso; 29 días, con aviso y el mismo plan byte a byte; aviso cerrado, no vuelve; sin SIBO, sin aviso.

## Topes por verdura: gramos medidos, faltan los límites

El archivo `sibo-guia-aeg.md` no llegó, así que falta la columna con los límites de la guía y no se puede decir aún qué platos los superan. Con ellos en un JSON, `siboTopes.mjs <salida.md> <limites.json>` da los platos que los superan y por cuánto.

Gramos por comida. «Platos» es la cantidad base de los 301 platos que se ofrecen; «8 semanas», lo servido al perfil `sibo-2000`, también en desayunos y tentempiés. La cebolla cuenta la parte verde.

| Alimento | Platos | Mín. (g) | Mediana (g) | Máx. (g) | Comidas en 8 semanas | Mín. (g) | Mediana (g) | Máx. (g) |
|---|---|---|---|---|---|---|---|---|
| Cebolla (`cebolla`) | 65 | 20 | 40 | 150 | 18 | 20 | 50 | 150 |
| Pimiento (`pimiento`) | 57 | 30 | 140 | 300 | 14 | 40 | 150 | 300 |
| Tomate triturado / frito (`tomate_triturado`) | 43 | 40 | 100 | 300 | 8 | 150 | 150 | 200 |
| Tomate (`tomate`) | 37 | 35 | 50 | 500 | 61 | 50 | 80 | 240 |
| Lechuga / mezclum / rúcula (`lechuga`) | 35 | 20 | 80 | 100 | 18 | 30 | 60 | 85 |
| Calabacín (`calabacin`) | 33 | 75 | 210 | 350 | 8 | 210 | 210 | 250 |
| Espinacas (`espinaca`) | 31 | 75 | 155 | 230 | 17 | 60 | 155 | 230 |
| Zanahoria (`zanahoria`) | 30 | 30 | 60 | 170 | 7 | 30 | 60 | 115 |
| Tomate cherry (`tomate_cherry`) | 27 | 85 | 145 | 215 | 7 | 85 | 120 | 145 |
| Judías verdes (`judia_verde`) | 26 | 40 | 155 | 200 | 7 | 150 | 165 | 200 |
| Pepino (`pepino`) | 18 | 85 | 125 | 250 | 7 | 85 | 85 | 250 |
| Boniato (`boniato`) | 15 | 75 | 175 | 250 | 6 | 200 | 230 | 350 |
| Brócoli (`brocoli`) | 14 | 70 | 165 | 250 | 7 | 70 | 165 | 250 |
| Champiñones / setas (`champinon`) | 11 | 80 | 155 | 155 | 6 | 150 | 155 | 155 |
| Berenjena (`berenjena`) | 10 | 150 | 210 | 500 | 4 | 210 | 210 | 250 |
| Col / repollo / col china / pak choi (`col`) | 5 | 60 | 200 | 250 | 4 | 250 | 250 | 250 |
| Acelgas (`acelga`) | 4 | 100 | 150 | 250 | 2 | 190 | 190 | 250 |
| Calabaza (`calabaza`) | 4 | 315 | 315 | 315 | 3 | 315 | 315 | 315 |
| Grelos (`grelos`) | 4 | 150 | 150 | 200 | 3 | 150 | 200 | 200 |
| Brotes de soja (`brotes_soja`) | 3 | 40 | 60 | 60 | 0 | – | – | – |
| Coles de Bruselas (`coles_bruselas`) | 3 | 155 | 155 | 155 | 2 | 155 | 155 | 155 |
| Pepinillos (`pepinillo`) | 3 | 30 | 30 | 30 | 4 | 30 | 30 | 30 |
| Algas (`algas`) | 1 | 3 | 3 | 3 | 0 | – | – | – |
| Brotes verdes (`brotes_verdes`) | 1 | 30 | 30 | 30 | 0 | – | – | – |
| Kale (col rizada) (`kale`) | 1 | 60 | 60 | 60 | 0 | – | – | – |
| Maíz dulce (`maiz`) | 1 | 40 | 40 | 40 | 0 | – | – | – |
| Naranja (`naranja`) | 1 | 130 | 130 | 130 | 2 | 150 | 150 | 220 |
| Piña (`pina`) | 1 | 80 | 80 | 80 | 0 | – | – | – |
| Rabanitos (`rabanito`) | 1 | 30 | 30 | 30 | 0 | – | – | – |
| Fruta de temporada (`fruta`) | 0 | – | – | – | 50 | 150 | 150 | 300 |
| Plátano (`platano`) | 0 | – | – | – | 27 | 120 | 120 | 120 |
