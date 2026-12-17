# Quitar ingredientes: propuesta para los pasos 3 a 5 (para revisar antes de implementar)

Rama `motor/quitar-ingredientes`. Pasos 0 a 2 hechos:
- medición del «antes»: `scripts/banco/medicion/quitar-ingredientes/antes.md`;
- `eliminadoEn` por palabra completa;
- datos generados desde los CSV, con `casado.md`.

## Cómo funcionaría

**Dónde.** Un módulo nuevo, `src/engine2/nutrientes/quitar.js`, junto a `fodmap.js`. Lee `src/data/sustitutos.js` y `src/data/protagonistas.js`. Se usa en dos sitios:
- `filtrarCatalogo` decide si el plato sale o no.
- `adaptarSiProcede` (`src/plan/adaptar.js`) reescribe la comida tal como la verá la persona. Es el mismo sitio donde hoy se adaptan SIBO y la dieta, así que cubre la composición, la comida doble plato a plato, la alternativa, «Regenerar» y la reescritura con cantidades.
- SIBO sigue igual, con `fodmap.js`. La adaptación nueva se aplica después.

**Decisión por plato y alimento.** Se aplican en orden y gana la primera que encaja. Solo hay filtros y orden, sin puntuar.
1. Si el alimento toca un protagonista, el plato no sale.
   - En los platos de plantilla, el protagonista es la proteína de la tupla.
   - En los demás, cuenta la lista de `protagonistas.js`.
   - Se comprueba con `eliminadoEn`, así que vale la palabra completa y los sinónimos de D-103.
2. Si no, cada línea de la compra que lleva el alimento se quita o se cambia:
   - Primero manda lo que el CSV dice de ese plato (`seQuita` / `seCambia`).
   - Si el plato no dice nada, manda la tabla general (`sustitutos.js`): gana el primer patrón que casa.
3. **El sustituto** es la primera opción que la persona come: ni eliminada ni con una intolerancia suya.
   - Con «X o Y», X y luego Y.
   - Si no come ninguna, el ingrediente se quita.
   - «(o sin cebolla)» y «, o sin pan» significan quitarlo.
4. **La compra conserva los gramos.**
   - «Guisantes (40g)» pasa a «Judía verde (40 g)».
   - Si la cantidad va por piezas («Pimiento rojo (1/2)»), se pasa a gramos con el peso por pieza del original: «Calabacín (75 g)».
   - El medidor recalcula después, como siempre.
5. **El texto** (título, p1, p2, receta) se cambia solo en el trozo afectado, como D-125:
   - Al sustituir, se cambia la palabra con su artículo: «la cebolla» pasa a «el puerro».
   - Al quitar, se aplican las reglas genéricas de D-125, con el alimento como parámetro: «limón, orégano y ajo» pasa a «limón y orégano»; «Añade gambas y guisantes» pasa a «Añade gambas».
6. **Red de seguridad:** si después de adaptar el alimento sigue apareciendo en algún texto, el plato no sale. Es la regla 5 de D-125, que ya protege SIBO.
7. **Plantilla, paso (c).** Si el alimento es la verdura o el hidrato de la tupla, esa pieza se cambia por la primera del sustituto que exista en el vocabulario de la plantilla (brócoli → judías verdes o coliflor). Si esa tupla ya está en el catálogo, el original simplemente no sale, para no duplicar el plato. Si no hay ninguna pieza válida, el plato no sale.
8. **Log:** la comida lleva lo que se quitó o cambió y por qué (`_quitado: [{alimento, accion, de, a}]`). `filtrarCatalogo` devuelve además `adaptados`, igual que ya devuelve `quitados`.

## Decisiones que necesito

1. **La proteína principal siempre es protagonista.** El CSV pone como «se quita» proteínas que sostienen el plato: el atún del gazpacho, el atún y los huevos de la ensalada de pasta, el jamón de las judías verdes con jamón. Propongo que la proteína principal de la ficha (`claveP`) cuente siempre como protagonista. Si la persona no come atún, el gazpacho con huevo y atún no sale; si no come huevo, sí sale, sin huevo. La alternativa es seguir al CSV al pie de la letra y que el medidor compense.
2. **Los primeros con proteína añadida en el lote 2** (filas 38, 39, 114 y 115) llevan en el CSV solo la verdura como protagonista, porque el CSV es anterior. Sin huevo, las «Judías verdes con tomate y huevo duro» volverían a ser el primero sin proteína que decidiste no dar como plato único. Propongo que el generador añada como protagonista la proteína añadida: huevo en las 38, 39 y 115, lacón en la 114.
3. **Sustitutos de texto libre.** Siete no son una lista de ingredientes. Propongo:

   | Texto | Propuesta |
   |---|---|
   | «La otra de las dos, o judía verde» (espinacas, acelgas) | espinacas ↔ acelgas, luego judía verde |
   | «Otra hoja verde» (lechuga) | lechuga → canónigos → rúcula → espinacas frescas |
   | «El que la persona coma, o pimiento» (maíz o guisantes) | maíz, guisantes, pimiento |
   | «Patata o arroz (lo hace ya la guarnición de engine2)» (legumbre) | no se adapta; la legumbre casi siempre es protagonista |
   | «Sal y un chorrito de limón» (soja y salsas asiáticas) | limón (la sal ya está) |
   | «Caldo de verduras o agua» | caldo de verduras, luego agua |
   | «Yogur natural con limón» (mayonesa) | yogur natural |

4. **Platos que pierden la gracia.** El documento dice «si se quitan 3 o más ingredientes de sabor, preferir otro plato». «Preferir» sería ordenar candidatos, y la constitución no lo permite en engine2. Lo que sí puedo hacer es un filtro: si una misma persona pierde 3 o más aromáticos o especias del mismo plato, el plato no sale. ¿Lo pongo así o lo dejo fuera de este PR?
5. **Intolerancias que se adaptan (paso 4).** Propongo:
   - **Se adaptan:** huevo, lactosa, gluten, frutos secos, soja y sésamo, más pescado y marisco cuando no son la proteína principal.
   - **Siguen como hoy:** legumbres (ya tienen la guarnición de D-119) y SIBO (`fodmap.js`).
   - **Criterio:** se acepta solo si, después de adaptar, `alergenosDeTexto` del nombre, la compra y la receta ya no encuentra el alérgeno. Si no, el plato no sale.
   - **Aviso:** con gluten esto cambia mucho el perfil celíaco: «pasta» pasa a «pasta sin gluten», «pan» a «pan sin gluten», «harina» a «maicena»…, y entran muchos platos que hoy no salen. Con lactosa, la leche pasa a bebida vegetal y la nata a leche evaporada. ¿De acuerdo con que la leche evaporada sustituya a la nata para quien no toma lactosa? La leche evaporada lleva lactosa, así que el filtro la rechazaría y pasaría a la bebida vegetal para cocinar.
6. **Desayunos.** No tienen datos de protagonistas. Propongo dejarlos como hoy (el plato se quita entero) y tratarlos en otro PR.
7. **Línea base del banco.** Los perfiles que no quitan nada ni tienen intolerancias que se adapten no deben cambiar ni un byte. Sí cambiarán `celiaco-2400`, `sin-lactosa-2000`, `sin-pescado-2000` y `omni-2000-sin-atun`. Regeneraría la línea base en el mismo PR y explicaría las diferencias.

## Tests

- **Paso 5, tal cual:**
  - el pollo con limón, orégano y ajo;
  - la sopa castellana y el pollo al ajillo fuera;
  - la paella con judía verde;
  - los espaguetis sin guisantes, o con judía verde (con el CSV salen con judía verde);
  - la tortilla de patatas fuera;
  - la ensalada de pasta sin huevo.
- **Sustitución:** los gramos se conservan y el medidor lee el ingrediente nuevo; el artículo concuerda («la cebolla» pasa a «el puerro»; «los guisantes» a «las judías verdes»).
- **Sustituto también quitado:** se usa el siguiente; si no hay siguiente, el ingrediente se quita.
- **Red de seguridad:** si el alimento queda en el texto, el plato no sale.
- **Plantilla:** el brócoli se cambia por judías verdes. Si esa tupla ya está en el catálogo, no se duplica.
- **Intolerancias:** sin huevo, la ensalada de pasta sale sin huevo y sin «huevo» en ningún texto. Un plato con huevo en una masa no sale.
- **Lo que no cambia:**
  - SIBO, con los tests de D-125 sin tocar;
  - determinismo;
  - perfiles sin alimentos quitados, que deben ser byte a byte iguales en el banco.
- **Paso 6:** la tabla del paso 0 otra vez («después») y 3 menús de una semana del perfil sin ajo.
