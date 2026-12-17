# Quitar ingredientes en vez de quitar platos: antes y después (paso 6, con la corrección de intolerancias)

Mismo script y misma tabla que el paso 0 (`scripts/banco/medicion/quitarIngredientes.mjs`). Cada celda es el número de
platos de comida o cena que le quedan a ese perfil si además quita ese alimento. «Sin quitar» es el perfil tal cual.
Datos: `antes.json` (main `6b0e967`) y `despues.json` (esta rama). Detalle de aromáticos, celíaco, sin lactosa y menús:
`ejemplos.md`.

Corrección de Javi (2026-12-17): las intolerancias a la lactosa y al gluten no se tratan como alimentos quitados. Cada
ingrediente pasa a su versión «sin» del mismo ingrediente; no se quita nada ni se cambia por otra cosa. Después, en la
revisión del PR: bulgur y cuscús pasan a quinoa, y las croquetas de jamón, a «croquetas de jamón sin lactosa».

## Antes (main) → después (esta rama)

| Perfil | Sin quitar | ajo | cebolla | tomate | huevo | guisantes | queso |
|---|---|---|---|---|---|---|---|
| omni ×4 y ancla | 367 → 367 | 155 → 365 | 241 → 366 | 243 → 321 | 289 → 312 | 361 → 367 | 338 → 348 |
| celiaco-2400 | 269 → 367 | 102 → 365 | 178 → 366 | 193 → 321 | 231 → 312 | 265 → 367 | 262 → 348 |
| sin-lactosa-2000 | 315 → 367 | 127 → 365 | 213 → 366 | 220 → 321 | 248 → 312 | 309 → 367 | 315 → 344 |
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
  - celíaco: 269 → 367, por la versión sin gluten;
  - sin lactosa: 315 → 367, por la versión sin lactosa;
  - sin atún: 342 → 344. Las ensaladas de garbanzos y de alubias llevaban un «Opcional: atún…», que ahora se quita.

## Celíaco: versión sin gluten

269 → 367 platos: el catálogo entero. Entran 98 y no sale ninguno de los que ya tenía. Se adaptan 97; el otro es el de
los fideos sin gluten, que ya venía escrito así. Cada ingrediente con gluten pasa a su versión sin gluten, nunca a otra cosa:

- harina → harina sin gluten, no maicena;
- pan, pan rallado, picatostes → «… sin gluten»;
- masa de empanada o de pizza, obleas y placas de canelón o de lasaña → «… sin gluten»;
- pasta, espaguetis, fideos, gnocchi → «… sin gluten»;
- salsa de soja → «Salsa de soja sin gluten, tamari»; teriyaki y ponzu → «… sin gluten»;
- cerveza → cerveza sin gluten;
- bulgur y cuscús, que no tienen versión sin gluten, → quinoa, también en el nombre («Falafel con tabulé de quinoa…»).
  «Hidrata el bulgur» pasa a «Cuece la quinoa», porque la quinoa se cuece.

Si el plato ya ofrece la opción («Pan de espelta de masa madre o sin gluten»), se queda la versión sin gluten
(«Pan sin gluten»).

Control final, con el texto completo del plato (título, platos, compra y receta):
- la lista explícita de Javi: trigo, harina, pan, pan rallado, pasta, cuscús, bulgur, cebada, centeno, cerveza, salsa de
  soja, seitán, obleas, masas…;
- después, `alergenosDeTexto`.

En los dos pasos no cuentan como gluten «X sin gluten», el tamari, el trigo sarraceno ni los fideos, la pasta o la harina
de arroz, maíz o legumbres.

**Sigue fuera para celíaco: ningún plato** del perfil del banco. El seitán no tiene versión sin gluten y sigue quitando
el plato. Solo sale en platos veganos: con celíaco y dieta vegana, los 5 de seitán quedan fuera (hay un test). No hay
ningún plato con cuscús en el catálogo de hoy; si lo hubiera, pasaría a quinoa como el bulgur.

## Sin lactosa: versión sin lactosa

315 → 367 platos: el catálogo entero. Entran 52 y no sale ninguno. Ningún lácteo se quita: queso, mozzarella, parmesano,
feta, leche, yogur, nata, mantequilla, bechamel… pasan a «… sin lactosa». La proteína del plato no cambia, y el medidor
lee los mismos ingredientes que antes con los mismos gramos (comprobado línea a línea: no cambia ninguna clave).

Las croquetas pasan a «… sin lactosa» como con el gluten: «Croquetas caseras de jamón sin lactosa al airfryer con
ensalada» y, en la compra, «Croquetas caseras de jamón congeladas sin lactosa». Ya no sigue fuera ningún plato.

## Días sin proteína (banco, 8 semanas)

| Perfil | main | 1.ª versión | versión «sin» | con quinoa y croquetas |
|---|---|---|---|---|
| sin-lactosa-2000 | 8 | 13 | 10 | 11 |
| celiaco-2400 | 16 | 13 | 16 | 18 |

En sin lactosa ya no se pierde la proteína de ningún plato: el medidor lee los mismos ingredientes. Los días de más
vienen de que el walk elige entre más platos, y los 8 menús son distintos de los de main. Uno de los platos nuevos
tiene poca proteína: las croquetas caseras de jamón (15-19 g en la comida). Salen en 1 de los 11 días de sin lactosa
(s62 domingo, 105 de 112 g) y en 2 de los 18 de celíaco (s62 miércoles y s66 martes). Los demás días se quedan cortos
por poco y con otros platos: «Espaguetis sin gluten con almejas» (26 g) o «Huevos revueltos con…» (24-33 g).

## Rendimiento: `generarPlan`, una semana, media de 10

Medido otra vez con la quinoa y las croquetas; no cambia de forma apreciable. Node 22, en este PC. Semanas 60-69, tras una semana de calentamiento. Dos ejecuciones de cada; se da la media de las
dos. Perfil omni-2174 (2174 kcal); celíaco: celiaco-2400.

| Perfil | main | esta rama | de ello, `filtrarCatalogo` (main → rama) | Platos del catálogo (main → rama) |
|---|---|---|---|---|
| Sin restricciones | 129 ms | 127 ms | 0 → 0 ms | 367 → 367 |
| Sin huevo | 98 ms | 122 ms | 12 → 25 ms | 289 → 312 |
| Sin ajo | 85 ms | 193 ms | 10 → 61 ms | 155 → 365 |
| Celíaco | 115 ms | 220 ms | 27 → 81 ms | 269 → 367 |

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
  - Celíaco: desvío semanal de −2,2 / −0,1 % a −2,5 / +0,2 %; días sin proteína 16 → 18; `texto≠compra` 9 → 10
    (miel, cebolla, huevo y pan sin gluten, en platos que antes no entraban; el pan sin gluten es el falso positivo de «la
    hamburguesa (145 g) en pan sin gluten»). decidido≠compra ≥ 5 g: 0.
  - Sin lactosa: desvío de −1,5 / +0,4 % a −2,3 / +0,4 %; días sin proteína 8 → 11; `texto≠compra` 20 → 25. Las
    claves que suben (miel +3, huevo +1, pan integral +1) no son lácteos: vienen de los platos que elige el walk.
  - Sin lactosa, decidido≠compra ≥ 5 g: 1 línea, «Huevos encapotados» (½ huevo), el pendiente de D-126.
- **omni-2000-sin-atun**: 2 platos más (las ensaladas de legumbre con «Opcional: atún»). `fueraDeTolerancia` pasa de 1
  a 0 porque sale otro menú.
- **Catálogo filtrado:** celíaco 269 → 367 (quitados 98 → 0), sin lactosa 315 → 367 (52 → 0), sin atún 342 → 344.
