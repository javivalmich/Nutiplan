# Propuesta de asiento para DECISIONS.md: D-127 (pendiente de aprobación de Javi)

> No está en DECISIONS.md. Se copia allí tal cual, o con los cambios que diga Javi, al aprobar el PR.

## D-127 — [2026-12-17] Quitar ingredientes en vez de quitar platos (amplía D-103 y D-104)

**Decisión.** Cuando una persona quita un alimento («alimentos eliminados») o tiene intolerancia al huevo, a la lactosa
o al gluten, el plato se adapta en vez de desaparecer, salvo que ese alimento sea su protagonista.

1. **Protagonistas.** Un plato no sale si lo quitado toca un protagonista:
   - en platos redactados, de dieta y de los recetarios: los de `src/data/protagonistas.js`, generado desde
     `ingredientes-por-plato.csv`. En las filas 38, 39 y 115 de la hoja también es protagonista el huevo, y en la 114
     el lacón (proteína que añadió el catálogo);
   - en plantilla: la proteína de la tupla;
   - siempre: la proteína principal de la ficha (`claveP`).

   Para gluten y lactosa, un protagonista que tiene versión «sin» (pasta sin gluten, leche sin lactosa) no echa el
   plato.
2. **Adaptación** (`src/plan/quitar.js`, dentro de `adaptarSiProcede`, después de la dieta y de SIBO):
   - cada línea de la compra con lo quitado se quita o se cambia. Manda primero lo que dice el plato en
     `protagonistas.js`; si no, la tabla general `src/data/sustitutos.js`, desde `sustitutos.csv` (gana la primera
     que casa). Los 7 sustitutos de la hoja escritos como frase se leen según la tabla de la propuesta;
   - el sustituto es la primera opción que la persona come, que no esté ya en el plato y que valga cocinada si el plato
     la cocina (el pepino, solo en crudo). Si no queda ninguna, se quita;
   - la compra conserva los gramos (las piezas pasan a gramos) y el medidor recalcula;
   - del texto se quita o se cambia solo el trozo afectado, como en D-125:
     - concordando el artículo, «medio/media» y el participio;
     - quitando las oraciones cuyo único objeto es lo quitado y los «Opcional: …» que lo nombran;
   - el título cambia con el resto («Pechuga… con limón, orégano y ajo» → «… con limón y orégano»);
   - si queda lo quitado en algún texto, el plato no sale (red de seguridad, `_fueraQuitar`).
3. **Plantilla.** Si lo quitado es la verdura o el hidrato de la tupla y la tupla con la pieza cambiada ya está en el
   catálogo, el plato no sale: ya sale el otro. Si no, se adapta el texto.
4. **Intolerancias** (criterio conservador):
   - **Huevo:** se adapta como un alimento quitado.
   - **Lactosa:** los lácteos pasan a su versión «sin lactosa» (las reglas de D-110). Lo que no tiene versión se
     quita o se cambia por la tabla.
   - **Gluten:** pan, pan rallado, pasta, espaguetis, fideos, macarrones y harina pasan a «X sin gluten»; la harina de
     trigo, a maicena; la salsa de soja, a limón; la cerveza, a caldo. Al final, si el texto lleva cualquiera de la
     lista de Javi (trigo, harina, pan, pan rallado, pasta, cuscús, bulgur, cebada, centeno, cerveza, salsa de soja,
     seitán, obleas, masas…) o `alergenosDeTexto` encuentra gluten, el plato no sale. No cuentan como gluten «X sin
     gluten», el trigo sarraceno ni los fideos, la pasta o la harina de arroz, maíz o legumbres.
   - **Frutos secos, sésamo, pescado, marisco y soja:** como hasta ahora, quitan el plato entero.
5. **SIBO + alimento quitado.** El filtro del catálogo mira el texto ya adaptado (dieta, SIBO y quitar). Con SIBO y
   «sin ajo» salen los mismos platos que con SIBO solo.
6. **Sugerencia de la comida libre.** Se adapta al perfil como cualquier plato, también su nombre.
7. **Fuera de este cambio:** desayunos y tentempiés (otro PR). Comidas sin datos del plato: el filtro de siempre.

**Medición** (`scripts/banco/medicion/quitar-ingredientes/resumen.md`). Perfil estándar, platos que quedan:
- sin ajo: 155 → 365;
- sin cebolla: 241 → 366;
- sin tomate: 243 → 321;
- sin huevo: 289 → 312;
- sin guisantes: 361 → 367;
- sin queso: 338 → 348.

Celíaco: 269 → 337. Sin lactosa: 315 → 342. Línea base del banco regenerada: cambian 5 perfiles (celíaco, sin lactosa,
sin atún; en SIBO y vegana solo el nombre de la sugerencia del sábado).

**Pendiente:**
- Platos que pierden la gracia al quitar sus aromáticos: hoy, con ajo y cebolla a la vez, 2 platos pierden 3 o más
  (contando la cebolla). Decidir si deben salir.
- «Opcional: atún al natural, 50 g (1 lata pequeña,.» ya está roto en `RECETARIOS_COMBOS.js` (ensalada de garbanzos
  aliñados); no lo causa este cambio.
- Días sin proteína del perfil sin lactosa: 8 → 13 en el banco. Sin investigar.
