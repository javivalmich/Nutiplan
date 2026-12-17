# Quitar ingredientes en vez de quitar platos: antes y después (paso 6)

Mismo script y misma tabla que el paso 0 (`scripts/banco/medicion/quitarIngredientes.mjs`). Cada celda es el número de
platos de comida o cena que le quedan a ese perfil si además quita ese alimento. «Sin quitar» es el perfil tal cual.
Datos: `antes.json` (main `6b0e967`) y `despues.json` (esta rama). Detalle de aromáticos, celíaco y menús: `ejemplos.md`.

## Antes (main) → después (esta rama)

| Perfil | Sin quitar | ajo | cebolla | tomate | huevo | guisantes | queso |
|---|---|---|---|---|---|---|---|
| omni ×4 y ancla | 367 → 367 | 155 → 365 | 241 → 366 | 243 → 321 | 289 → 312 | 361 → 367 | 338 → 348 |
| celiaco-2400 | 269 → 337 | 102 → 335 | 178 → 336 | 193 → 297 | 231 → 288 | 265 → 337 | 262 → 319 |
| sin-lactosa-2000 | 315 → 342 | 127 → 340 | 213 → 341 | 220 → 303 | 248 → 291 | 309 → 342 | 315 → 331 |
| sin-pescado-2000 | 238 → 238 | 101 → 236 | 142 → 237 | 163 → 214 | 180 → 190 | 236 → 238 | 215 → 225 |
| sibo-2000 | 305 → 305 | 129 → 306 | 218 → 304 | 199 → 261 | 236 → 254 | 303 → 306 | 278 → 286 |
| vegetariana-2000 | 101 → 101 | 59 → 101 | 53 → 101 | 60 → 91 | 67 → 67 | 101 → 101 | 89 → 91 |
| vegana-1400 | 54 → 54 | 34 → 54 | 19 → 54 | 31 → 52 | 54 → 54 | 54 → 54 | 54 → 54 |
| omni-2000-sin-atun | 342 → 344 | 134 → 342 | 221 → 343 | 238 → 308 | 275 → 293 | 338 → 344 | 315 → 327 |

Lectura:

- **Sin ajo**, se pierden 2 platos en vez de 212: la sopa castellana y el pollo al ajillo, que tienen el ajo de
  protagonista. 195 se adaptan: se quita el ajo de la compra y solo su trozo del texto.
- **Sin cebolla**: la cebolla pasa a puerro, o se quita si el plato ya lleva puerro o si el puerro también está
  quitado. Solo se pierde el conejo encebollado.
- **Sin tomate** se pierden más (46), porque el tomate es protagonista de muchos platos (gazpacho, salmorejo, pisto,
  pomodoro de la hoja…). El tomate en salsa pasa a pimiento rojo asado triturado. El crudo pasa a pepino, y si el plato
  lo cocina o ya lleva pepino, a pimiento.
- **Sin huevo** cambia menos (289 → 312): casi siempre el huevo es la proteína principal, que es protagonista
  por decisión de Javi. También lo es en las filas 38, 39 y 115 de la hoja, donde el catálogo añadió huevo, y el lacón
  en la 114.
- **SIBO + sin ajo**: 129 → 306, uno más que con SIBO solo (igual que el caso de los guisantes, abajo). El filtro mira el texto ya adaptado a SIBO, que ya quita
  el ajo. Hay un test de este caso.
- **SIBO + sin guisantes** queda en 306, uno más que sin quitar nada. Es una paella cuyos guisantes SIBO no deja: al
  cambiarlos por judía verde, el plato vale para SIBO.
- **«Sin quitar» cambia en 3 perfiles:**
  - celíaco: 269 → 337, por el gluten adaptado;
  - sin lactosa: 315 → 342;
  - sin atún: 342 → 344. Las ensaladas de garbanzos y de alubias llevaban un «Opcional: atún…» que ahora se quita.

## Platos que pierden 3 o más aromáticos o especias (pendiente de Javi)

(Adaptados: 195 sin ajo, 125 sin cebolla, 259 con las dos.) Con «sin ajo» o con «sin cebolla», ningún plato pierde 3 o más líneas de la compra de aromáticos o especias: cada plato
pierde una sola, el ajo o la cebolla. Con las dos a la vez, 0 pierden 3 aromáticos o especias. Contando también la cebolla
(grupo «Verdura de sofrito»), pierden 3 o más estos 2:

- la crema de zanahoria con bacalao;
- la pita de pollo a la harissa.

Queda como pendiente decidir si un plato que se queda sin sus aromáticos debe salir (fuera de este PR).

## Perfil celíaco

269 → 337 platos. Entran 68 adaptados al gluten y no sale ninguno de los que ya tenía. Los cambios son:
- pasta, espaguetis, fideos, pan y pan rallado pasan a su versión «sin gluten»;
- la harina de trigo pasa a maicena;
- la salsa de soja pasa a limón;
- la cerveza pasa a caldo.

Cada plato admitido se comprueba con el texto final completo, en dos pasos:
- la lista explícita de Javi (trigo, harina, pan, pan rallado, pasta, cuscús, bulgur, cebada, centeno, cerveza, salsa de
  soja, seitán, obleas, masas…);
- después, `alergenosDeTexto`.

Si queda cualquiera, el plato no sale. Siguen fuera 30, por ejemplo la fideuá, la empanada, la pizza, los
canelones, el falafel con bulgur o los empanados, cuyo gluten no tiene versión en la tabla. La lista de los que entran
está en `ejemplos.md`.

## Línea base del banco: qué cambia y por qué

Cambian 5 de los 12 perfiles. Los demás (omnívoros ×4, ancla, sin pescado, vegetariana) quedan idénticos byte a byte.

- **celiaco-2400 y sin-lactosa-2000:** tienen más platos (los adaptados), así que cambian los menús.
  - `restricciones` sigue en 0 comidas con un vetado. El texto de cada comida se vuelve a comprobar con las
    intolerancias en el banco.
  - Celíaco:
    - el desvío semanal mejora (de −2,2 / −0,1 % a −1,7 / +0,1 %);
    - días sin proteína: 16 → 13;
    - comidas principales cortas: 2 → 0.
  - Sin lactosa:
    - desvío de −1,5 / +0,4 % a −1,9 / +0,4 %;
    - días sin proteína: 8 → 13. Sigue por debajo de otros perfiles del banco (vegetariana 24, vegana 45), pero lo
      señalo: no lo he investigado.
  - `texto≠compra` sube: celíaco 9 → 15, sin lactosa 20 → 25. Lo he revisado plato a plato. Son platos que antes no
    entraban y ya traían esa diferencia, o el mismo falso positivo de la métrica que ya existía. En «Hamburguesa
    (145g) en pan sin gluten», la métrica atribuye al pan los gramos de la hamburguesa, como ya pasaba con «tomate
    casero» y «miel». Ninguno viene de una cantidad cambiada por la adaptación.
- **omni-2000-sin-atun:** 2 platos más (las ensaladas de legumbre con «Opcional: atún»). `fueraDeTolerancia` pasa de 1
  a 0 porque sale otro menú.
- **sibo-2000 y vegana-1400:** solo cambia el nombre de la sugerencia de la comida libre del sábado. Ahora sale adaptada,
  como el plato que se cocinaría:
  - «Carpaccio… y pan» → «… y pan sin gluten»;
  - «mostaza y miel» → «mostaza y sirope de arce»;
  - en la vegana, «yogur de menta» → «yogur de soja natural de menta».

  Antes la sugerencia se servía sin adaptar. Hasta ahora no se notaba, porque el filtro quitaba esos platos enteros.
- **Catálogo filtrado:** celíaco 269 → 337 (quitados 98 → 30), sin lactosa 315 → 342 (52 → 25), sin atún 342 → 344.
