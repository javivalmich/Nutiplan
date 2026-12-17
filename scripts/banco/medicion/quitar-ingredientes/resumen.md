# Quitar ingredientes en vez de quitar platos: antes y después (paso 6, con la corrección de intolerancias)

Mismo script y misma tabla que el paso 0 (`scripts/banco/medicion/quitarIngredientes.mjs`). Cada celda es el número de
platos de comida o cena que le quedan a ese perfil si además quita ese alimento. «Sin quitar» es el perfil tal cual.
Datos: `antes.json` (main `6b0e967`) y `despues.json` (esta rama). Detalle de aromáticos, celíaco, sin lactosa y menús:
`ejemplos.md`.

Corrección de Javi (2026-12-17): las intolerancias a la lactosa y al gluten no se tratan como alimentos quitados. Cada
ingrediente pasa a su versión «sin» del mismo ingrediente; no se quita nada ni se cambia por otra cosa.

## Antes (main) → después (esta rama)

| Perfil | Sin quitar | ajo | cebolla | tomate | huevo | guisantes | queso |
|---|---|---|---|---|---|---|---|
| omni ×4 y ancla | 367 → 367 | 155 → 365 | 241 → 366 | 243 → 321 | 289 → 312 | 361 → 367 | 338 → 348 |
| celiaco-2400 | 269 → 366 | 102 → 364 | 178 → 365 | 193 → 320 | 231 → 311 | 265 → 366 | 262 → 347 |
| sin-lactosa-2000 | 315 → 366 | 127 → 364 | 213 → 365 | 220 → 320 | 248 → 311 | 309 → 366 | 315 → 343 |
| sin-pescado-2000 | 238 → 238 | 101 → 236 | 142 → 237 | 163 → 214 | 180 → 190 | 236 → 238 | 215 → 225 |
| sibo-2000 | 305 → 305 | 129 → 306 | 218 → 304 | 199 → 261 | 236 → 254 | 303 → 306 | 278 → 286 |
| vegetariana-2000 | 101 → 101 | 59 → 101 | 53 → 101 | 60 → 91 | 67 → 67 | 101 → 101 | 89 → 91 |
| vegana-1400 | 54 → 54 | 34 → 54 | 19 → 54 | 31 → 52 | 54 → 54 | 54 → 54 | 54 → 54 |
| omni-2000-sin-atun | 342 → 344 | 134 → 342 | 221 → 343 | 238 → 308 | 275 → 293 | 338 → 344 | 315 → 327 |

Lectura:

- **Sin ajo**: se pierden 2 platos en vez de 212, la sopa castellana y el pollo al ajillo, que tienen el ajo de
  protagonista. Se adaptan 195: se quita el ajo de la compra y solo su trozo del texto.
- **Sin cebolla**: la cebolla pasa a puerro. Se quita si el plato ya lleva puerro o si el puerro también está quitado.
  Solo se pierde el conejo encebollado.
- **Sin tomate** se pierden más (46), porque el tomate es protagonista de muchos platos: gazpacho, salmorejo, pisto,
  pomodoro de la hoja…
  - El tomate en salsa pasa a pimiento rojo asado triturado.
  - El crudo pasa a pepino. Si el plato lo cocina o ya lleva pepino, pasa a pimiento.
- **Sin huevo** cambia menos (289 → 312). Casi siempre el huevo es la proteína principal, que es protagonista por
  decisión de Javi. También es protagonista en las filas 38, 39 y 115 de la hoja, donde el catálogo añadió huevo; en la
  114 lo es el lacón.
- **SIBO + sin ajo**: 129 → 306, uno más que con SIBO solo. El filtro mira el texto ya adaptado a SIBO, que ya quita el
  ajo. Hay un test de este caso.
- **SIBO + sin guisantes** se queda en 306, uno más que sin quitar nada. Es una paella cuyos guisantes SIBO no admite:
  al cambiarlos por judía verde, el plato vale para SIBO.
- **«Sin quitar» cambia en 3 perfiles:**
  - celíaco: 269 → 366, por la versión sin gluten;
  - sin lactosa: 315 → 366, por la versión sin lactosa;
  - sin atún: 342 → 344. Las ensaladas de garbanzos y de alubias llevaban un «Opcional: atún…», que ahora se quita.

## Celíaco: versión sin gluten

269 → 366 platos. Entran 97 y no sale ninguno de los que ya tenía. Se adaptan 96; el otro es el de los fideos sin
gluten, que ya venía escrito así. Cada ingrediente con gluten pasa a su versión sin gluten, nunca a otra cosa:

- harina → harina sin gluten, no maicena;
- pan, pan rallado, picatostes → «… sin gluten»;
- masa de empanada o de pizza, obleas y placas de canelón o de lasaña → «… sin gluten»;
- pasta, espaguetis, fideos, gnocchi → «… sin gluten»;
- salsa de soja → «Salsa de soja sin gluten, tamari»; teriyaki y ponzu → «… sin gluten»;
- cerveza → cerveza sin gluten.

Si el plato ya ofrece la opción («Pan de espelta de masa madre o sin gluten»), se queda la versión sin gluten
(«Pan sin gluten»).

Control final, con el texto completo del plato (título, platos, compra y receta):
- la lista explícita de Javi: trigo, harina, pan, pan rallado, pasta, cuscús, bulgur, cebada, centeno, cerveza, salsa de
  soja, seitán, obleas, masas…;
- después, `alergenosDeTexto`.

En los dos pasos no cuentan como gluten «X sin gluten», el tamari, el trigo sarraceno ni los fideos, la pasta o la harina
de arroz, maíz o legumbres.

**Sigue fuera para celíaco: 1 plato.** Es el falafel con tabulé de bulgur y yogur de menta: el bulgur no tiene versión
sin gluten. El cuscús y el seitán solo salen en platos de dieta vegetariana o vegana, que el perfil celíaco del banco no
ve. Con celíaco y una de esas dietas, se quedan fuera por la misma regla.

**Propuesta para cuscús y bulgur (sin implementar):**
- bulgur → quinoa: el tabulé de quinoa es una receta habitual, con la misma textura y el mismo papel en el plato;
- cuscús → quinoa también, o cuscús de maíz, que se vende como tal. Me inclino por la quinoa en los dos: es un solo
  ingrediente, está en la tabla de composición y el medidor ya la lee;
- seitán → sin sustituto: el plato sigue fuera, como pide Javi.

## Sin lactosa: versión sin lactosa

315 → 366 platos. Entran 51 y no sale ninguno. Ningún lácteo se quita: queso, mozzarella, parmesano, feta, leche, yogur,
nata, mantequilla, bechamel… pasan a «… sin lactosa». La proteína del plato no cambia y el medidor lee los mismos
ingredientes que antes, con los mismos gramos (comprobado línea a línea: 0 claves cambian).

**Sigue fuera: 1 plato**, «Croquetas caseras de jamón al airfryer con ensalada». Lo quita la ficha del plato (lleva
lactosa), pero el texto no nombra ningún lácteo que adaptar: dice solo «croquetas caseras de jamón congeladas». Se podría
escribir «Croquetas de jamón sin lactosa» en la compra, como con el gluten. No lo he hecho: no está en la lista de Javi.

## Días sin proteína (banco, 8 semanas)

| Perfil | main | versión anterior | ahora |
|---|---|---|---|
| sin-lactosa-2000 | 8 | 13 | 10 |
| celiaco-2400 | 16 | 13 | 16 |

En sin lactosa ya no se pierde la proteína de ningún plato: el medidor lee los mismos ingredientes. Los 2 días de más
vienen de que el catálogo tiene 51 platos más y el walk elige otros. Los 8 menús de sin lactosa son distintos de los de
main.

## Rendimiento: `generarPlan`, una semana, media de 10

Node 22, en este PC. Semanas 60-69, tras una semana de calentamiento. Dos ejecuciones de cada; se da la media de las
dos. Perfil omni-2174 (2174 kcal); celíaco: celiaco-2400.

| Perfil | main | esta rama | de ello, `filtrarCatalogo` (main → rama) | Platos del catálogo (main → rama) |
|---|---|---|---|---|
| Sin restricciones | 129 ms | 124 ms | 0 → 0 ms | 367 → 367 |
| Sin huevo | 98 ms | 130 ms | 12 → 24 ms | 289 → 312 |
| Sin ajo | 85 ms | 198 ms | 10 → 64 ms | 155 → 365 |
| Celíaco | 115 ms | 212 ms | 27 → 80 ms | 269 → 366 |

Dónde se va el tiempo (perfilado con `--cpu-prof`):
1. **`filtrarCatalogo` adapta todos los platos del catálogo** cada semana (unos 50 ms más con ajo o gluten): el texto
   entero de 195 o 96 platos pasa por las reglas de quitar o de la versión «sin».
2. **El resto es que hay más platos.** Con sin ajo, el catálogo pasa de 155 a 365 platos, y el walk y materialize tardan
   lo mismo que con el perfil sin restricciones (unos 125-135 ms). En main, sin ajo era más rápido que sin
   restricciones solo porque tenía menos de la mitad de los platos.

Lo que ya he arreglado: la primera versión tardaba 450-500 ms sin ajo y 320 ms en celíaco. Tres cosas compilaban o
calculaban lo mismo con cada plato:
- las expresiones regulares de cada alimento quitado (`eliminados.js` y `quitar.js`);
- la lista de quitados del perfil;
- los 10 alérgenos, cuando solo hacía falta mirar uno (`tieneAlergeno` en `alergenos.js`).

Ahora se compilan una vez, y `intoleranciasDe` reutiliza la comida ya adaptada.

Lo que queda (unos 50 ms por semana en `filtrarCatalogo`) se podría quitar guardando el catálogo filtrado por perfil
entre semanas. No lo he hecho: ese caché habría que invalidarlo cuando cambia el perfil o el catálogo, y en la app se
genera una semana cada vez.

## Platos que pierden 3 o más aromáticos o especias (pendiente de Javi)

Platos adaptados: 195 sin ajo, 125 sin cebolla, 259 con las dos. Con «sin ajo» o «sin cebolla» por separado, ningún
plato pierde 3 o más líneas de la compra de aromáticos o especias: cada uno pierde solo una, el ajo o la cebolla. Con las
dos a la vez, tampoco. Contando también la cebolla (grupo «Verdura de sofrito»), pierden 3 o más estos 2:

- la crema de zanahoria con bacalao;
- la pita de pollo a la harissa.

Queda pendiente decidir si un plato que se queda sin sus aromáticos debe salir (fuera de este PR).

## Línea base del banco: qué cambia y por qué

Comparado con main `6b0e967`:

- **Omnívoros ×4 y ancla** (1 o 2 semanas de 8): solo la frase arreglada de la ensalada de garbanzos aliñados.
  Antes era «Opcional: atún al natural, 50 g (1 lata pequeña,.»; ahora acaba en «(1 lata pequeña).». Ningún plato cambia.
- **sin-pescado y vegetariana**: idénticos.
- **sibo-2000 (6 de 8) y vegana-1400 (1 de 8)**: la sugerencia de la comida libre del sábado, que ahora sale adaptada
  como el plato que se cocinaría, también su nombre (SIBO: «mostaza y miel» → «mostaza y sirope de arce»; vegana:
  «yogur de menta» → «yogur de soja natural de menta»), y su marca interna de adaptación. Ningún plato cambia.
- **celiaco-2400 y sin-lactosa-2000** (8 de 8): más platos, así que los menús cambian.
  - `restricciones` sigue en 0 comidas con algo vetado; el banco vuelve a comprobar el texto de cada comida con las
    intolerancias.
  - Celíaco: desvío semanal de −2,2 / −0,1 % a −1,7 / −0,2 %; días sin proteína 16 → 16; `texto≠compra` 9 → 15. Lo
    he revisado: son platos que antes no entraban y ya traían esa diferencia, o el falso positivo que ya existía («la
    hamburguesa (145 g) en pan sin gluten», donde la métrica atribuye al pan los gramos de la hamburguesa).
  - Sin lactosa: desvío de −1,5 / +0,4 % a −1,4 / −0,5 %; días sin proteína 8 → 10; `texto≠compra` 20 → 20.
  - Sin lactosa, decidido≠compra ≥ 5 g pasa de 0 a 4 líneas, en 2 comidas. Ninguna viene de esta rama:
    - «Huevos encapotados» (½ huevo): el pendiente de D-126;
    - «Pechuga de pollo a la plancha con brócoli y alubias negras»: es el caso de la legumbre de guarnición que main ya
      tiene en omni-2174 (pollo con alubias negras) y en sin pescado (conejo con garbanzos). Aquí sale porque cambia el
      menú. El plato no lleva nada que adaptar.
- **omni-2000-sin-atun**: 2 platos más (las ensaladas de legumbre con «Opcional: atún»). `fueraDeTolerancia` pasa de 1
  a 0 porque sale otro menú.
- **Catálogo filtrado:** celíaco 269 → 366 (quitados 98 → 1), sin lactosa 315 → 366 (52 → 1), sin atún 342 → 344.
