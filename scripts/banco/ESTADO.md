# Estado del proyecto (al día: 2026-12-21)

**Desde el 2026-11-25 este archivo vive en `main`.** La rama `motor/i0-banco-cantidades` queda solo como histórico: los hashes que citan `DECISIONS.md` y las secciones de abajo son de sus commits. Al empezar cada sesión se lee este archivo en `main` (CLAUDE.md, «Trabajo desde varios ordenadores»).

## `main` y producción (2026-11-25)

`main` en `1ff9a2b`. Producción de Vercel en `success` para cada uno de estos merges (deployments de GitHub, entorno Production):

| PR | Commit en `main` | Qué lleva |
|---|---|---|
| #28 | `d261df2` | Legumbre como guarnición, reglas de menú y raciones (todo lo de `motor/i0-banco-cantidades`) |
| #29 | `d182bff` | `.gitattributes`: LF para todos los archivos de texto. No renormaliza ningún archivo |
| #30 | `49c1dbd` | Cuestionario: pregunta del pescado (2, 3, 4 o «Tú decides»), solo con dieta omnívora. «Tú decides» = 3, sin guardar el campo (`pescadoMaxSemana` ausente; el motor usa su valor por defecto) |
| #31 | `e6d7220` | Tiempo límite explícito de 30 s en `runWalk.topePescado.test.js` |
| #32 | `1ff9a2b` | Vuelve «Regenerar plan», la semana entera con engine2 (D-123, revierte el punto 2 de D-102). Conserva los «Extras del día»; si engine2 falla, se queda el plan actual con aviso; nunca el motor viejo de reserva |

- **El PR #28 fue un merge normal, no «Squash and merge»:** `d261df2` tiene dos padres (`9522e92` y `899766d`). Los 9 `.json` de `db9a2fd` (26,6 MB) están en la historia de `main`, aunque no en el árbol. **Decidido (Javi, 2026-11-25): no se reescribe la historia**, porque solo son datos sintéticos del banco. `PLAN-limpieza-historia.md` queda sin efecto.
- Investigación del cuestionario → motor, esfuerzo de cocina, «Regenerar» y pescado: `medicion/investigacion-cuestionario.md` (con `medicion/pasosReceta.mjs`), traída a `main` desde `investigacion/cuestionario-motor` (`1c2f72b`).

## Platos de los recetarios, lote 1 (PR #38, en `main` desde el 2026-12-17)

59 platos en `src/data/RECETARIOS_COMBOS.js`, grupos de variantes, filtros y especies nuevas (D-124), fusionado con squash en `c1d7f94`. Los 77 platos que no entraron, con su motivo y lo decidido: `scripts/recetarios/fuera-lote1.md`. Siguen pendientes los falsos positivos de los filtros (champiñones, repollo, «lomo» en pescados, «cocido», «albóndigas de pescado»).

## SIBO sin ajo (PR #39, en `main` desde el 2026-12-17)

D-125, fusionado con squash en `e0ea1d9`.

## Platos de los recetarios, lote 2 (PR #40, en `main` desde el 2026-12-17)

Fusionado con squash en `6b0e967`. Lote 2 de los recetarios (D-126): 67 platos más, 126 en total, 29 ocasionales (como mucho 1 por semana, cada uno 1 de cada 2 semanas), entradas BEDCA nuevas (`bedca.json` de OneDrive en solo lectura, nunca en el repo). Medición: `scripts/recetarios/medicion-100-lote2.md`. Siguen fuera 10 platos (`fuera-lote1.md`).

## Quitar ingredientes (PR #41, en `main` desde el 2026-12-21)

Quitar ingredientes en vez de quitar platos (D-127), fusionado con squash en `befb9ee`. Datos desde los CSV de Javi (`scripts/quitar-ingredientes/generar.mjs` → `src/data/sustitutos.js` y `src/data/protagonistas.js`), adaptación en `src/plan/quitar.js`. Intolerancias: huevo se adapta quitándolo; lactosa y gluten pasan cada ingrediente a su versión «sin» (corrección de Javi del 2026-12-17); bulgur y cuscús pasan a quinoa y las croquetas, a «sin lactosa»; frutos secos, sésamo, pescado, marisco y soja siguen quitando el plato. Arreglo de SIBO + alimento quitado. Medición antes/después y rendimiento: `scripts/banco/medicion/quitar-ingredientes/resumen.md`. Línea base del banco regenerada. Pendientes: platos que pierden sus aromáticos, desayunos (otro PR).

## Rama `motor/sibo-guia-aeg` (2026-12-21, sin PR)

SIBO según la guía de la AEG (D-128): alimentos que no se ofrecen y cambios de salsas y básicos, hechos y medidos. Faltan dos respuestas de Javi: dónde guardar la fecha del aviso de 4 semanas y los límites por verdura (el archivo `sibo-guia-aeg.md` no llegó). Las dos propuestas: `scripts/banco/medicion/sibo-guia-aeg/resumen.md`.


- **Gusto por cocinar y tiempo disponible:** hoy no influyen en comidas ni cenas de engine2. Falta etiquetar los platos como cotidianos o de fin de semana (propuesta sin pesos en `medicion/investigacion-cuestionario.md`, punto 2).
- **`cocinarEnCantidad` y `trainingDays`:** ninguna pantalla los fija; el motor los lee, pero el usuario no puede elegirlos.
- **Deuda:** `buildPlan` sigue en la ruta de engine2 para la estrategia y la base del plan (D-099.6), también al regenerar.
- **Deuda:** el test de la vista de «Regenerar» (`src/plan/tests/regenerarSemanaVista.test.js`) lee `handleRegenerate` de `OriginalPlanApp.jsx` como texto. Sacarlo a un módulo cuando se toque la vista.
- **Panel del nutricionista:** no muestra `pescadoMaxSemana`.
- **Medir:** perfil omnívoro que elimina carne y ave, con tope de pescado 3.
- **Preparar el Mac** (CLAUDE.md, «Trabajo desde varios ordenadores»).
- **Migración de seguridad en Supabase de producción** (rama `fix/autorizacion-rpc`, solo en local; ver abajo).
- **Seguridad: los filtros de alérgenos e intolerancias leen palabras del texto de la receta, no los ingredientes.** El texto que miran (`src/plan/engine2App.js`, la función de la línea 105 y su uso en las líneas 147 y 193) junta el título, p1, p2, la compra **y los pasos de la receta**, y lo pasa por expresiones regulares (`TEXTO_INTOLERANCIA`; `alergenosDeTexto` en `src/engine2/nutrientes/alergenos.js`; `src/engine2/nutrientes/dietas.js`). Caso real (PR #36): un paso que decía «cuando la superficie esté casi cuajada» se leyó como el lácteo «cuajada», y las tres tortillas de plantilla desaparecían para quien no toma lactosa. El texto del PR #36 lo evita, pero el problema sigue: una frase puede quitar un plato que no lleva el alérgeno, y un ingrediente escrito con otra palabra (o solo en un paso) puede no quitar uno que sí lo lleva. Revisar que filtren por los ingredientes (la compra, o `leerComida`), no por frases sueltas, con tests de los dos sentidos.

---

# Histórico: traspaso de la rama `motor/i0-banco-cantidades` (2026-11-25)

Worktree `C:\Users\javiv\app-comida-motor`, rama `motor/i0-banco-cantidades`, creada desde `main`
`19a300c`. Lleva mergeado `main` `9522e92` (PR #27, seguridad de las legumbres) en `ce21c11`. **Mergeada en `main` el 2026-11-25 (PR #28, `d261df2`) y en producción desde ese día.** La rama se conserva en GitHub: los hashes que citan `DECISIONS.md` y este archivo son de sus commits. La sesión de auditoría de seguridad trabaja aparte, en
`C:\Users\javiv\app-comida` (rama `fix/autorizacion-rpc`): no se toca.

## Commits (de más antiguo a más nuevo)

| Commit | Qué hace |
|---|---|
| `c2622e1`, `f6806da` | I-0: banco reproducible (`scripts/banco/`), línea base congelada y tolerancia de 5 g declarada |
| `666d4c1` | El lector entiende «½» y «N½» en cantidades por piezas |
| `1130e4d`, `aeb1639` | La patata por piezas se escribe solo en gramos («Patata (350 g)») |
| `eb3f91b` | El pan del gazpacho suma lo decidido entre sus dos partes |
| `42f6851`, `9ae4a5e` | SIBO: test y corrección de la pasta sin gluten (se escribe con los gramos decididos) |
| `cafc506`, `3238e0c`, `3948650`, `8e9f293` | README del banco: pendientes, notas de medición, test intermitente y deuda del lector compartido |
| `08c05f3` | Scripts de medición versionados en `medicion/` (variantes de mínimos, diagnóstico SIBO) |
| `33abeae`, `1ca217c`, `5c2e1a9` | SIBO: el aceite aromatizado con ajo sustituye al aceite de cocinar; el texto nombra el mismo aceite; pad thai |
| `4a0f8db` | Variante B: lo que la ficha pide por debajo del mínimo queda fijo en la ficha, salvo las masas |
| `dd0c6d4` | Auditoría B: scripts de medición del pescado (sin cambiar reglas) |
| `2bc9c61` | `DECISIONS.md`: D-112 (mínimos de la ficha) y D-113 (SIBO, aceite aromatizado) |
| `8af6b7d` | `ESTADO.md` al día y scripts del diseño medido de pescado y legumbres |
| `47705c1` | S: la sugerencia de la comida libre no es consumo (`runWalk.js`, test `runWalk.sugerencia.test.js`, línea base regenerada) |
| `fe1367e` | Ñoquis con espinacas y requesón: el texto nombra cada ingrediente con su cantidad (test `noquisTexto.test.js`) |
| `2b40664` | `DECISIONS.md`: D-114 (la sugerencia de la comida libre no es consumo) |
| `e2eaf89` | Bm: no repetir familia proteica en días seguidos (`runWalk.js`, `bases.js`, test `runWalk.familia.test.js`, línea base regenerada) |
| `c22367a` | Bm, red de seguridad: el walk se repite sin el filtro de familia antes de fallar |
| `12c3aff` | Bm en las alternativas (`alternativa.js`) |
| el siguiente a `12c3aff` | `DECISIONS.md`: D-115; barrido de fichas con una cifra para dos ingredientes |
| `db9a2fd`, `ed19d4f` | Medición de la comida con primero y segundo: datos, scripts e informe (`medicion/estructura-comida.md`), sin cambiar reglas |
| `b5a5723` | La preferencia B no mira la sugerencia de la comida libre (test `runWalk.preferenciaB.test.js`, línea base regenerada) |
| el siguiente a `b5a5723` | `DECISIONS.md`: ampliación de D-114; `medicion/compararPreferenciaB.mjs` |
| `873f227` | Medición: opciones (a), (b) y (c) del hook de primero y segundo |
| el siguiente a `873f227` | Medición con la red de seguridad; `DECISIONS.md`: D-116 y D-117 (sin implementar) |
| `4378c3a` | Etapa 1 de D-117: sorteo de los 3 días de legumbre con la semilla (`walk/legumbre.js`); SIBO no sortea (`dias_legumbre_sin_sorteo`) |
| `f10f600` | D-117: en la comida de un día sorteado, el nivel de legumbre va antes que A, B y la verdura; fuera de esos días no hay suelo de legumbre; el día de al lado no lleva legumbre |
| `db4ded5` | D-116: segundo plato de ave o carne tras un primero de legumbre, con (b); `runWalk` devuelve `segundos` y `materializePlan` pone `segundo` en la comida |
| `006f3a0` | D-116.5: red de seguridad, la semana se repite sin segundos (`segundos_retirados_d099`) |
| `de0041a` | D-116.5: una infracción de D-099.3 sin segundos que retirar tiene causa propia (`infraccion_d099_sin_segundos`) |
| `d6b44de` | Orden de las dos redes (familia y D-099) visible en el log; como mucho 4 walks por semana |
| `a7d81ef` | Test: perfil con 1 o 2 compuestos de legumbre (3 días sorteados, sin suelo de D-024) |
| `3a819ba` | Comparación motor real frente al prototipo (`medicion/compararMotorHook.mjs`); el hook lee el walk de `ba52d21` |
| `8d6807d` | `DECISIONS.md`: líneas de implementación en D-116.5, D-117.2 y D-117.7 |
| `2b49d3e` | D-116.5: si con los segundos el walk se queda sin platos, se repite sin segundos (`segundos_retirados_pool_vacio`) |
| `a79249f` | `DECISIONS.md`: la red del pool vacío en D-116.5 |
| `9141bab` | Plan de la etapa 2 (`src/plan`) en la sección 12 de `medicion/estructura-comida.md`; `repeticionSegundos.mjs` y `perfilesSinteticosApp.mjs` |
| `09bf751` | Medición de dos variantes de la red de D-116.5 (`variantesRed.mjs`, `resumenVariantesRed.mjs`), sin cambiar la red |
| `11b3de4` | Etapa 2, paso 1: el segundo entra en `platosSemana` (`src/plan/engine2App.js`); línea base regenerada |
| `3622d54` | Etapa 2, paso 2: las métricas del banco cuentan los segundos en familias, especies y D-099.3; línea base regenerada |
| `aac7851` | `ESTADO.md`: pasos 1 y 2 de la etapa 2 y variantes de la red |
| `ff2fa23` | D-116.5 (decisión de Javi): la red repite con la regla de legumbre apagada (`regla_legumbre_retirada_d099`, `regla_legumbre_retirada_pool_vacio`, `infraccion_d099_regla_retirada`); línea base regenerada |
| `ea39547` | `variantes-red.md` medido con el motor real: 600 de 600 semanas iguales a la variante en memoria |
| `f4002a7` | `DECISIONS.md`: D-116.5 con la red nueva, sus cifras y el pendiente de los perfiles con gluten |
| `3191a32` | Etapa 2, paso 3: la comida doble como función pura (`src/plan/textos/comidaDoble.js`) |
| `46319c9` | Etapa 2, paso 4: el lector lee cada aceite de la comida doble en su plato (`leerComida.js`) |
| `c729407` | Etapa 2, paso 5: raciones de la comida doble, con el tope de la legumbre (`racionesApp.js`) |
| `f84a70d` | Control de `src/plan` frente al prototipo (`controlComidaDoble.mjs`, `control-src-plan.md`) |
| `c94c1f4` | Etapa 2, paso 6: la app monta la comida doble (`engine2App.js`); línea base regenerada |
| `bf7cde7` | Etapa 2, paso 7: alternativas de una comida doble (`regenerarComidaEngine2`) |
| `aaba881` | `ESTADO.md`: etapa 2, pasos 3 a 7 |
| `6b07fb9` | Alternativas: una comida doble no se cambia por un compuesto de legumbre (decisión de Javi del 2026-11-16) |
| `fe7bed9` | Auditoría de los caminos que leen o cambian una comida doble (`auditoriaComidaDoble.test.js`) |
| `cc453c5` | Mediciones del aceite, de los primeros repetidos y de la comida doble en día de ancla; `ESTADO.md` |
| `c5b1b4c` | Medición de variantes del aceite y de la elección del primero (`variantesComidaDoble.mjs`, `variantes-comida-doble.md`), sin cambiar reglas |
| `b9f4de9` | Comida doble: aceite 10 + 10 y el segundo crece antes que el pan (`racionesApp.js`, `raciones.js`); línea base regenerada |
| `54afa6e` | `DECISIONS.md`: D-116.6 modificado (aceite 10 + 10) |
| `cc35352` | Medición: primeros sin legumbre ni aliño repetidos en los perfiles sin pescado; no se implementa |
| `85854cc` | Alternativas: una comida doble sin alternativa de engine2 se queda como está, con aviso |
| `2fb2af1` | Textos: el arroz de «Lentejas guisadas con arroz y zanahoria» |
| `cb753a4` | `ESTADO.md` |
| `3f3eba2` | El primero prefiere legumbre no usada en la semana y aliño no usado por otro primero (`runWalk.js`); línea base regenerada |
| `3d6ba6e` | `DECISIONS.md`: D-117.2 modificado (orden dentro del nivel de legumbre) |
| `9c443d8` | «En seco» en la compra del hidrato en todas las plantillas; línea base regenerada |
| `eda85d1` | Paso 8: documentación de la etapa 2 (`medicion/estructura-comida.md`, secciones 9 y 12) y `ESTADO.md` |
| `d2a3976` | Medición: comidas dobles fuera de ±5 % de kcal (`fueraComidaDoble.mjs`, `estructura-comida-final/fuera-comida-doble.md`); `ESTADO.md` |
| `0820950` | Raciones: el segundo de la comida doble crece también desde su mínimo; límite nuevo en `racionesDoble.test.js`; línea base regenerada |
| `0655bc3` | Medición: días de omni-1434 por encima del 105 % de su objetivo, frente a `ba52d21` (`diasEncima.mjs`, `dias-encima-1434.md`) |
| `3dcd939` | Revisión, arreglo 1: ningún compuesto de legumbre como plato único en las alternativas, en perfiles con sorteo (`alternativasComida.mjs`, `alternativas-comida.md`) |
| `13c1a70` | Revisión, arreglo 2: la red del pool vacío repite con la regla apagada aunque no haya segundos |
| `b97a0da` | Revisión, arreglo 3: la evidencia del sorteo dice los días realmente sorteados |
| `e3a3653` | Revisión, arreglo 4: una comida con segundo sin los datos de sus platos se trata como texto libre |
| `65a0359` | Revisión, arreglo 5: test de los momentos de los primeros y los segundos |
| `15b0c5c` | Revisión, arreglo 6: `DECISIONS.md`, D-116 y D-117 implementados; causas, red, sorteo parcial y alternativas |
| `dcb0c85` | `ESTADO.md`, con la estimación del arreglo 7 |
| `ebb60c7` | `DECISIONS.md`: D-116.6, el segundo crece desde su mínimo; pendiente de los días de crepes |
| `bb9b2e1` | La versión del motor va en la meta de la semana (`days[0]._engine2.version`, `VERSION_MOTOR`); nada la lee todavía |
| `771699a` | `ESTADO.md`: lista de lo que queda antes de `main` |
| `578fc49` | `ESTADO.md`: antes de `main`, limpiar los datos en bruto de `db9a2fd` y coordinar el merge |
| `bcd8086` | Medición: reparto de proteínas y topes semanales de pescado y marisco (`variantesPescado.mjs`, `resumenPescado.mjs`, `pescado-topes.md`) |
| `b87ccc3` | Motor: tope semanal de pescado y marisco (perfil `pescadoMaxSemana`, 3 por defecto); línea base regenerada |
| `c48054d` | `ESTADO.md`: borrador de D-118 |
| `10adbb7` | Documentación: el peso del catálogo en pescado es 4,11 y las reglas añaden +0,80 (`ESTADO.md`, `auditoria-pescado.md`) |
| `0878f81` | Motor: el tope de pescado cede si aplicarlo obligaría a una infracción de D-099.3; línea base regenerada |
| `197108f` | Medición: tope que cede, SIBO con valor por defecto 4 y perfiles sin segundo posible (`cortasProteina.mjs`, `tope-pescado-cede.md`); `ESTADO.md` |
| `1c23a97` | Segunda revisión, A1: sin ningún segundo posible no se sortean días de legumbre (`dias_legumbre_sin_sorteo`, motivo `sin_segundo_posible`); línea base regenerada |
| `9f708e5` | Segunda revisión, M1: el segundo solo crece con la legumbre en su tope; si está en su mínimo, crece antes ella; el log dice qué crece (`legumbre_crece_por_energia`); línea base regenerada |
| `55f78c0` | Medición: control de 200 semanas de M1 (`resumenControlM1.mjs`, `control-m1.md`) |
| `10a823d` | Segunda revisión, M2 y B5: alternativa de una comida doble incompleta (`alternativa_retira_comida_doble_incompleta`; sin alternativa, no va al motor viejo) |
| `b4b92bb` | Segunda revisión, M3 y B3: ninguna comida doble por encima del 105 % en los 12 perfiles del banco, salvo el caso de omni-1434; `REPARTO` importado |
| `ed5196b` | Segunda revisión, B1: la evidencia de `primero_legumbre_no_usada` lista solo legumbres |
| `3883a3a` | Segunda revisión, B2: tiempo límite explícito en los tests lentos de alternativa, diasLegumbre y redSegundos |
| `1308046` | Segunda revisión, B4 y M4: fechas (todo lo anterior es del 2026-11-16), `VERSION_MOTOR` 2026-11-22 y la edición de la compra en el panel |
| `43a07d6` | `DECISIONS.md`: D-117.7 (sin segundo posible no hay sorteo) y D-116.6 (el orden corregido) |
| `6a3864c` | `ESTADO.md` al día |
| `9b3da71` | `DECISIONS.md`: causas nuevas en D-116.10 y fechas de D-116 y D-117 |
| `4ead8bb` | Medición: perfil sin carne ni ave, `main` frente a HEAD (`cortasProteina.mjs`, `sin-carne-ave-main-head.md`) |
| `b4c90a6` | `DECISIONS.md`: D-118 cerrado |
| `0e2d6d8` | `ESTADO.md` al día |
| `b91e6f1` | Medición: sin D-115 en el perfil sin carne ni ave, y perfiles con un solo segundo (`cortasProteina.mjs`, `sin-d115-y-un-segundo.md`); no se implementa |
| `8c8d9b1` | `ESTADO.md` al día |
| `8ad62d4` | Medición: el nivel de legumbre del día sorteado solo con segundo posible (`variantesNivelSegundo.mjs`, `nivel-con-segundo.md`); no se implementa |
| `fd17943` | `DECISIONS.md`: D-118, pendiente del perfil sin carne ni ave |
| `7fe9bc2` | `ESTADO.md` al día |
| `fc1b85b` | Medición: perfiles con un solo segundo, reparto de `main` → HEAD entre el tope de pescado y lo demás (`un-segundo-reparto.md`) |
| `7e8b095` | `DECISIONS.md`: SIBO mantiene el tope de 3 (D-118); perfiles con un solo segundo en los pendientes de D-116 |
| `62dae22` | `ESTADO.md` al día |
| `9c0a7a1`, `03278db` | Inventario de hidrato o legumbre de guarnición (`medicion/inventario/hidratos-legumbre.csv` y `.md`), revisado |
| `6f334f8` | Medición: rama sin comida doble (D-116 y D-117 apagadas), frente a `main` y HEAD |
| `c6e2156`, `5bd8c9b`, `a22edee` | Medición: prototipos 1 y 2 de la legumbre como guarnición y subvariantes (a) y (b) |
| `b92773f` | Medición: ronda final del prototipo 2 (red de D-099.3, sin hidrato ni guarnición en días seguidos) y comidas fuera de ±5 % |
| `105cad5`, `878d1e7`, `7a7f518` | Medición: ración de guarnición 100–160 g, topes de plato, crecimiento por proteína, perfiles con batido y volumen, tope escalado |
| `71c1925` | Diseño: `medicion/guarnicion/plan-implementacion.md` (aprobado por Javi el 2026-11-23) |
| `ce21c11` | Merge de `main` (PR #27: paso 1, seguridad de las legumbres). Sin conflictos; banco sin diferencias |
| `6297fec` | Paso 2: legumbres nuevas (alubias blancas, rojas y pintas, lentejas pardina y beluga, habitas) y `alubias_cocidas` → `alubias_negras_cocidas`; `composicion.js` regenerado (test `legumbresNuevas.test.js`) |
| `aeea294` | `DECISIONS.md`: ampliación de D-100 (paso 2) |
| `f3a94ec` | Paso 3: legumbres válidas por plato (`src/engine2/dishes/guarnicionLegumbre.js`, generado desde el `.csv` con `medicion/inventario/guarnicionLegumbre.mjs`; test `guarnicionLegumbre.test.js`) |
| `224f8cd` | `ESTADO.md` al día |
| `bb1f9c8` | Paso 8: D-116 y D-117 apagadas con el interruptor `reglaLegumbre` (apagado por defecto); los 17 tests de D-116 y D-117 la encienden; `VERSION_MOTOR` 2026-11-24; línea base regenerada (test `interruptorLegumbre.test.js`) |
| `a2578bf` | `DECISIONS.md`: D-116 y D-117, apagadas por interruptor |
| `e74e471` | Pasos 6 y 9, sin actuar: raciones de la guarnición (`raciones.js`, `racionesApp.js`), texto, compra y receta (`textos/guarnicion.js`, `compuestos.js`, `componer.js`) y alternativas que no van al motor viejo (test `guarnicionPlato.test.js`) |
| `ded044d` | `DECISIONS.md`: D-120 (raciones de la guarnición) |
| `e36c24d` | `ESTADO.md` al día |
| `e80d3dd` | Pasos 4, 5 y 7: la guarnición en el walk (`walk/guarnicion.js`), la (b), las reglas de la semana, la red de D-099.3; edamame congelado; `VERSION_MOTOR` 2026-11-25; línea base regenerada (tests `guarnicionSemana.test.js`, `guarnicion.red.test.js`) |
| `dd38c1f` | `DECISIONS.md`: D-120, el edamame |
| `5c68bbc` | `DECISIONS.md`: D-119 (la guarnición, con el control) |
| `49b505d` | `DECISIONS.md`: D-024, la guarnición cuenta como legumbre |
| `349e53e` | `DECISIONS.md`: D-099.3, la red de la (b) |
| `d755029` | `DECISIONS.md`: D-121, sin el mismo hidrato en días seguidos |
| `21fbaed` | Control de 200 semanas (`medicion/controlGuarnicion.mjs`, `resumenControlGuarnicion.mjs`, `guarnicion/control-motor.md`), semanas de ejemplo (`guarnicion/motor-ejemplos.md`) y `ESTADO.md` al día |
| `e3ca022` | El tope de 3 legumbres solo en omnívoras; al horno, la legumbre después de la proteína; línea base regenerada (vegana-1400 y el texto de la receta) |
| `faf2b74`, `048bef7` | `DECISIONS.md`: D-119 (el tope solo en omnívoras) y D-120 (el orden de la receta) |
| `8aa4843` | Semanas de ejemplo con la receta nueva, `PLAN-limpieza-historia.md` y `ESTADO.md` al día; PR borrador a `main` (#28) |
| `b43ba0c` | Medición de la crema repetida y su ventana (`medicion/variantesCremaRepetida.mjs`, `resumenCremaRepetida.mjs`, `guarnicion/crema-repetida.md`), sin cambiar `src/` |
| `7bef6a2` | D-122: la crema repetida 2 o 3 días después y escrita como la crema guardada (`walk/cremas.js`, `compuestos.js`, `leerComida.js`, alternativas); línea base regenerada (6 semanas de sibo-2000) (test `cremaVentana.test.js`) |
| `2385b77` | `DECISIONS.md`: D-122 |
| `ab0a058` | `ESTADO.md` al día: D-122 |
| `03d1740`, `dc659d1` | Fuera los 9 `.json` en bruto de `medicion/estructura-comida/` y a `.gitignore`; `resumenEstructura.mjs` avisa si faltan |
| `12ecb88` | `ESTADO.md` al día; `PLAN-limpieza-historia.md`, sustituido por «Squash and merge» |
| `f2c3bc2`, `899766d` | `ESTADO.md` al día: copia de las ramas de seguridad, `main` local al día, `.gitattributes` a la espera del merge del #28 |
| `d261df2` (en `main`) | Merge del PR #28 |
| el siguiente a `899766d` | `ESTADO.md` al día: en producción |

## Legumbre como guarnición: dónde se para (2026-11-23)

Plan: `medicion/guarnicion/plan-implementacion.md`, aprobado por Javi el 2026-11-23 con el orden 1–3, después 8, después 6 y 9, y después 4, 5 y 7.

- **Paso 1 (seguridad): en `main`** por el PR #27 (`9522e92`), traído a esta rama en `ce21c11`.
- **Paso 2 (ingredientes): hecho** (`6297fec`, D-100 en `aeea294`).
  - Siete claves: `alubias_blancas_cocidas` (BEDCA 898), `alubias_rojas_cocidas` y `alubias_pintas_cocidas` (900, aproximación con la alubia negra), `alubias_negras_cocidas` (el renombre de `alubias_cocidas`, 900), `lentejas_pardinas_cocidas` y `lentejas_beluga_cocidas` (1126, como `lentejas_cocidas`) y `habitas` (2194).
  - `composicion.js` regenerado desde la misma descarga de BEDCA (mismo sha256): de 136 a 142 ingredientes. Redondea las kcal: blancas 93 y habitas 57, donde el prototipo usaba 93,1 y 57,2.
  - El único texto del catálogo que cambia de clave es «Lentejas pardinas cocidas» de un plato libre (`FREEFORM_COMBOS.js:3679`), con la misma composición y el mismo rango.
- **Paso 3 (lista por plato): hecho** (`f3a94ec`). 61 platos, en el orden del `.csv`, como claves del medidor. Va en un módulo de `src/engine2/dishes/` y no colgado del plato en `catalogoApp()`: el paso 4 lo leerá desde el walk (engine2), que no importa `src/plan`, y así el objeto del plato no cambia.
- **En cada paso:** test previo que fallaba, batería completa (1520 tests; solo no carga `src/data/__tests__/pdb.characterization.test.js`, sin `.env.local`) y banco sin diferencias con la línea base. Ningún menú cambia.
- **Los prototipos `medicion/variantesGuarnicion.mjs` y `variantesGuarnicion2.mjs` ya no corren sobre HEAD:** sus anclas nombran `alubias_cocidas` y añaden en memoria ingredientes que ahora existen. Se reproducen en sus commits (`7a7f518` el último).
- **Paso 8 (interruptor): hecho** (`bb1f9c8`, D-116 y D-117 en `a2578bf`).
  - `reglaLegumbre` en `runWalk`, `materializePlan` y las opciones de `generarPlan` y `regenerarComida`; apagado por defecto. Apagado: sin sorteo, sin segundos, sin la red de D-116.5, D-024 como antes y `regla_legumbre_apagada` en el log al empezar el walk.
  - Las alternativas leen el mismo interruptor. Una comida doble guardada (`_dishId2`) se sigue leyendo, racionando y regenerando igual.
  - Los 17 archivos de test de D-116 y D-117 encienden la regla con un envoltorio de una línea sobre la función que importan; ningún test se ha borrado ni cambiado de expectativa.
  - Banco: cambian 72 de 96 semanas (las 8 de los 9 perfiles omnívoros sin SIBO); SIBO, vegetariana y vegana, iguales. D-099.3: ninguna infracción nueva; sin-pescado-2000 pasa de 1 a 0 y vegana-1400 mantiene las suyas (15 especies más de 2 veces y 2 en días seguidos, sin la regla).
- **Pasos 6 y 9 (raciones y texto): en el código, sin actuar** (`e74e471`, D-120 en `ded044d`). Ningún plato lleva guarnición hasta el paso 4; el banco no cambia. Los tests fuerzan la guarnición en platos reales del catálogo.
  - Abierto: el edamame se escribe «de bote», como en el prototipo (en España se vende sobre todo congelado).
- **Pasos 4, 5 y 7: hechos** (`e80d3dd`; D-119, D-024, D-099.3 y D-121 en commits aparte). La guarnición ya actúa en la app.
  - Línea base regenerada: cambian 88 de 96 semanas (todas salvo vegetariana-2000). En el banco, D-099.3 solo cambia en vegana-1400 (17 → 20), por el tope de 3 legumbres.
  - Dos tests de D-024 (`runWalk.frequencies.test.js`, f3 y f12) usaban compuestos de legumbre, que la (b) saca del pool; pasan a platos redactados de legumbre, con las mismas expectativas.
  - Control (`guarnicion/control-motor.md`): los mismos menús que el prototipo con el RNG de engine2 en las 3600 semanas. Frente a prototipo7 tal cual cambian por el hash del RNG (FNV-1a en el prototipo).
  - 9 omnívoros: cortas 2,87 (`main`) → 2,40; proteína del día 101,2 → 103,3 %; legumbres 1,16 → 2,02 por semana; pescado 4,28 → 2,67; fuera de ±5 % 10,7 → 12,1 %; D-099.3 6 → 0; la red actúa 7 veces.
- **Decidido por Javi el 2026-11-25** (`e3ca022`):
  - el tope de 3 legumbres solo en omnívoras. vegana-1400, en 200 semanas: legumbres 3,04 por semana (3,01 en `main`) y D-099.3 397 (420 en `main`). Los menús omnívoros no cambian;
  - al horno, la legumbre después de la proteína («Cuando falten 15 min, añade a la bandeja…»).
- **Despliegue:** Vercel, por integración con GitHub. Un push a `main` despliega Production; un push a cualquier otra rama, solo un Preview. Producción tiene `9522e92` (PR #27). El Preview de `048bef7` es https://nutiplan-ld5ikvkl4-nuti-s-projects.vercel.app.
- **`fix/autorizacion-rpc`** (solo en local, `a398173`) cambia 2 archivos de `supabase/`, ninguno de los que cambia esta rama. Su worktree tiene además 4 `.md` sin seguimiento en `docs/`.
- **En producción desde el 2026-11-25.** El PR #28 se mergeó en `main` (`d261df2`, 16:31 UTC) y el despliegue de producción de Vercel de ese commit está en `success` (https://nutiplan-hm6qbcncm-nuti-s-projects.vercel.app). Llega a la app todo lo de esta rama: la guarnición de legumbre (D-119 a D-121), la crema guardada (D-122), D-116 y D-117 apagadas y el resto de reglas.
  - **El merge no fue «Squash and merge»:** `d261df2` es un merge normal, con dos padres (`9522e92` y `899766d`). `main` lleva los 164 commits de la rama, también `db9a2fd`, con los 9 `.json` (26,6 MB) en la historia, aunque no en el árbol de la punta. Sacarlos ahora exigiría reescribir `main`. No se ha hecho nada; decide Javi.
  - **`main` local** al día con `origin/main` (`d261df2`).
- **`.gitattributes`:** rama `chore/gitattributes-lf` desde `main` `d261df2` y PR #29, sin merge. Comprobado otra vez: no renormaliza ningún archivo.
- **Ramas subidas a `origin` el 2026-11-25:** las 18 que solo estaban en local (16 ya estaban enteras en `main` o en otra rama remota; `feat/weekly-veg-count` y `util/hoja-anotacion` tenían su propio commit).
- **No se suben (Javi, 2026-11-25):** `fix/autorizacion-rpc` y `docs/auditoria-integral`. Copia en `C:/Users/javiv/OneDrive/Nutiplan/backup-ramas-seguridad-2026-11-25.bundle` (rehecho el 2026-11-25 con `docs/auditoria-integral` en `1913db7`, que añade los 4 `.md` que estaban sin seguimiento en `docs/` del worktree de seguridad; historia completa, comprobado con `git bundle verify`; el anterior, borrado). Las dos ramas siguen solo en local. Motivo: El repositorio es público, y las dos describen debilidades de seguridad (la migración de autorización de las RPC y su test; la auditoría de la app) que aún no están corregidas en producción.
- **`.gitattributes`:** ver arriba (PR #29). Con `* text=auto eol=lf` no se renormaliza ningún archivo: los 47 con CRLF o mezcla son evidencia de `docs/evidence/fase7-*`, con su propio `.gitattributes` `-text`.
- **Crema repetida (2026-11-25, `guarnicion/crema-repetida.md`):** dos platos distintos con la misma crema (calabacín, casi siempre) coinciden por azar en alrededor del 1 % de las semanas, a cualquier distancia. La única ventana de conservación es la del ancla (`buildWeekArc.js:250`, D-099.3.b–c), que no cubre las cremas.
  - Propuesta medida en el hook: una crema repetida, solo 2 o 3 días después, y mejor solo entre cremas de plantilla. Mismas comidas cortas, legumbres, pescado y D-099.3.
  - **Implementado (D-122, `7bef6a2`), variante «solo plantillas».** El motor real da los mismos menús que el hook en las 1800 semanas. Quedan 3 repeticiones, todas a 3 días, escritas como «Haz el doble de crema y guarda la mitad…» / «Calienta la crema de … que hiciste el …».
  - Pendiente: las alternativas (`elegirAlternativa`) no aplican la regla; la compra semanal agregada debe sumar el doble del primer día.
- **Siguiente, cuando lo pida Javi:** lo de «Antes de llevar la rama a `main`».

## Dónde se para la sesión anterior (2026-11-22)

- **Hechos:**
  - 2026-11-16: los puntos 0 y 1 (el peso del catálogo, `10adbb7`; el tope que cede, `0878f81`, medido en `197108f`).
  - 2026-11-22, la segunda revisión entera:
    - A1 (`1c23a97`);
    - M1 (`9f708e5`, con su control en `55f78c0`);
    - M2 y B5 (`10a823d`);
    - M3 y B3 (`b4b92bb`);
    - B1 (`ed5196b`);
    - B2 (`3883a3a`);
    - B4 y M4 (`1308046`);
    - `DECISIONS.md` (`43a07d6` y `9b3da71`).
  - **D-118 cerrado** en `DECISIONS.md` (`b4c90a6`). Javi decidió el 2026-11-22 que el tope se aplica también al perfil sin carne ni ave, y que su diferencia con no tener tope (4,21 frente a 4,17 comidas cortas por semana) es ruido.
- **Perfil sin carne ni ave frente a `main`** (`medicion/estructura-comida-final/sin-carne-ave-main-head.md`, 200 semanas, mismo medidor):
  - **A1 no le devuelve lo de `main`:**

    | | Comidas y cenas cortas/sem | Proteína del día | Legumbre como plato único/sem | Pescado/sem |
    |---|---|---|---|---|
    | `main` | 2,94 | 101,1 % | 1,78 | 8,77 |
    | HEAD | 4,21 | 98,2 % | 3,35 | 6,74 |

  - Las comidas cortas de más son legumbre como plato único (cortas 1,56 → 2,67), que entra donde sale el pescado.
  - La distancia la hacen juntos el tope de D-118 y el filtro de familia de D-115: sin uno solo de los dos, 4,17 o 4,29 cortas; sin los dos, 3,04.
  - Queda como pendiente de D-118; no se ha decidido nada sobre él.
- **Control de M1** (`medicion/estructura-comida-final/control-m1.md`):
  - Antes y después de M1, solo cambia la mediana del segundo en omni-1434 (100 → 95 g).
  - Frente al control de `0820950`, por cambios anteriores a M1 (tope de pescado, primeros, A1):
    - por encima del 105 %, 33 → 41 (todas de omni-1434);
    - por debajo del 95 %, 0 → 1 (omni-3714, semana 85: la legumbre en su tope, el segundo en su máximo y pan, 1404 de 1486 kcal);
    - proteína del día, 108,0 → 106,7 %.
- **SIBO (Javi, 2026-11-22):** sibo-2000 mantiene el tope por defecto en 3. Anotado en D-118 (`7e8b095`): el 4 queda descartado por ahora.
- **D-115 en perfiles sin ningún segundo posible: no se implementa** (`medicion/estructura-comida-final/sin-d115-y-un-segundo.md`, 200 semanas, perfil sin carne ni ave). La condición de Javi era llegar a 3,3 comidas cortas por semana o menos:

  | | Comidas cortas/sem | Proteína del día | Legumbre como plato único/sem | Pescado/sem | Infracciones de D-099.3 |
  |---|---|---|---|---|---|
  | `main` | 2,94 | 101,1 % | 1,78 | 8,77 | 0 |
  | HEAD | 4,21 | 98,2 % | 3,35 | 6,74 | 0 |
  | (a) sin D-115, tope 3 | 4,29 | 98,3 % | 3,42 | 6,91 | 0 |
  | (b) sin D-115, tope 4 | 3,96 | 99,0 % | 3,09 | 7,26 | 0 |

  Ninguna llega. Solo se acerca a `main` sin tope y sin D-115 a la vez: 3,04.
- **Perfiles con un solo segundo posible, `main` → HEAD:**
  - solo-pollo-2000: 8 segundos, todos de pollo. Comidas cortas 2,50 → 3,46 por semana; proteína del día 102,6 → 102,2 %.
  - un-segundo-2000: un solo plato de segundo. Comidas cortas 3,00 → 4,36 por semana; proteína del día 100,8 → 99,0 %.
  - Hay sorteo de días de legumbre, pero pocos segundos colocados (1,17 y 0,46 comidas dobles por semana): la legumbre va como plato único los demás días sorteados.
  - D-099.3: 0 en los dos.
- **Perfil sin carne ni ave (Javi, 2026-11-22): no se toca.** Con tope 3 queda en 4,21 comidas cortas por semana, frente a 2,94 en `main`. Con tope 4 (y sin D-115) baja a 3,96. Se resolverá con la pregunta del cuestionario. Anotado en los pendientes de D-118 (`fd17943`).
- **Nivel de legumbre solo con segundo posible: medido y no implementado** (`medicion/estructura-comida-final/nivel-con-segundo.md`, 200 semanas, 11 perfiles). No cumple el criterio de Javi:

  | Perfil | Comidas cortas/sem, `main` → HEAD → variante | Criterio |
  |---|---|---|
  | solo-pollo-2000 | 2,50 → 3,46 → 3,46 | a 0,3 o menos de `main` |
  | un-segundo-2000 | 3,00 → 4,36 → 4,08 | a 0,3 o menos de `main` |
  | sin-lactosa-2000 | HEAD 1,58 → variante 1,71 (+0,13) | no empeorar más de 0,05 frente a HEAD |
  | omni-2174-ancla | HEAD 1,98 → variante 2,08 (+0,10) | no empeorar más de 0,05 frente a HEAD |

  Los días sin segundo posible, la cascada normal sigue eligiendo legumbre, que va como plato único. Infracciones de D-099.3, las mismas que en HEAD.
- **Perfiles con un solo segundo posible, reparto de `main` → HEAD** (`medicion/estructura-comida-final/un-segundo-reparto.md`, 200 semanas). Comidas cortas por semana:

  | | `main` | HEAD | HEAD sin tope | HEAD sin tope ni D-115 |
  |---|---|---|---|---|
  | solo-pollo-2000 | 2,50 | 3,46 | 3,42 | 2,60 |
  | un-segundo-2000 | 3,00 | 4,36 | 4,18 | 3,73 |

  - El tope de pescado pone +0,04 y +0,18; D-115, +0,82 y +0,45; la regla de la legumbre con lo demás de la rama, +0,10 y +0,73.
  - El reparto depende del orden en que se quitan las reglas.
  - Anotado en los pendientes de D-116 (`7e8b095`).
- **Abierto, decide Javi:**
  - los perfiles con un solo segundo posible, que quedan peor que en `main` (pendiente de D-116);
  - la lista «Antes de llevar la rama a `main`».

## Antes de llevar la rama a `main` (en orden)

1. **Planes guardados anteriores a esta rama (decide Javi).** Hoy el check-in y «Generar» rehacen la semana con las reglas nuevas: un usuario con un plan de antes vería cambiar los platos a media semana (comidas dobles, primeros nuevos), no solo las cantidades. Elegir entre aceptarlo o volver a racionar los menús guardados. La versión ya se escribe (`bb9b2e1`); la estimación, sus archivos y sus riesgos están en «Revisión independiente, arreglo 7». Va primero porque cambia código de la app.
2. **Propuestas de vista (decide Javi).** (a) En el resumen del paciente del panel del nutricionista se ve solo `p1`: de la comida doble, solo el primero. (b) Editar a mano la compra de una comida doble en el panel: hoy la edición se pierde al recalcular (las raciones vuelven a escribir los dos platos desde sus datos). Si la comida llega sin los datos de sus dos platos, se trata como texto libre (`e3a3653`). (c) En la receta, «De primero, …:» y «De segundo, …:» salen numerados como pasos.
3. **Implementar lo decidido en 1 y 2**, con su test previo y la línea base del banco si cambia.
4. **Prueba a mano, en el móvil y en el panel del nutricionista:** el título largo de la comida doble, las dos partes en `p1` y `p2`, la receta con los dos platos, la compra con dos aceites, el aviso de la comida doble sin alternativa y una alternativa de una comida doble. Nadie lo ha visto todavía en pantalla.
5. **Revisión del diff de la rama frente a `main`** (motor, app, tests y scripts de medición). Los errores de lint de `OriginalPlanApp.jsx` ya estaban en `main`; la rama solo cambia una línea de ese archivo.
6. **Hecho (2026-11-25):** con el `.env.local` del worktree principal pasan los 1618 tests, también `pdb.characterization`, sin tocar Supabase. Era: **Batería completa en un entorno con `.env.local`**, para que cargue la suite `src/data/__tests__/pdb.characterization.test.js` (aquí no carga) y ver el test intermitente de `scripts/fase7` (tiempo límite de 5 s). Sin tocar Supabase ni producción.
7. **Hecho de otra forma (2026-11-25):** los 9 `.json` se borran en `03d1740`. El PR #28 se mergeó con un merge normal, no con «Squash and merge» (corregido el 2026-11-25): los `.json` siguen en la historia de `main` y Javi decide no reescribirla (ver «`main` y producción», arriba). Era: **Sacar de la historia los datos en bruto de `db9a2fd`** (plan: `PLAN-limpieza-historia.md`): 9 archivos `.json` de `scripts/banco/medicion/` que suman 26,4 MB. Antes, una copia de seguridad de la rama (un `git bundle` o un clon aparte). Hay que reescribir la historia de esta rama y volver a subirla con `--force-with-lease`, solo esta rama: sin tocar la rama de seguridad (`fix/autorizacion-rpc`, worktree `C:\Users\javiv\app-comida`) ni `main`.
8. **PR a `main` con el visto bueno de Javi.** Sin merge sin su autorización.
9. **Coordinar el merge con la rama de seguridad y desplegar en el cambio de semana** (domingo por la noche): así los planes nuevos empiezan con la semana y nadie ve cambiar sus platos a media semana (punto 1).

Pendiente, pero no bloquea `main` (decide Javi cuándo): la masa como unidad (crepes; con ella, los días de crepes a 1434 kcal que la comida doble lleva a +14 %); el domingo como día de legumbre y la legumbre a 4 (AESAN); un perfil con gluten y sin pescado en el banco; la preferencia A (suelos antes que la verdura en la comida); la alternativa solo del segundo; la sugerencia del sábado con segundo; el reparto de los primeros (lentejas con pimentón en el 35 %, por el catálogo y el tope de 2 ajillos por semana); la comprobación independiente del lector; la auditoría B del pescado.

## Decisiones de Javi (2026-11-12 y 2026-11-13)

- **Patata:** solo en gramos, sin piezas ni «aprox.» (las piezas quedan desfasadas en el plan compartido).
- **Queso en lonchas:** el cambio de escritura se descartó. Con la variante B queda en «1 loncha».
- **Aceite:** se decide en gramos y se escribe en ml redondeados a 5; es un redondeo dentro de tolerancia.
- **SIBO:**
  - El aceite aromatizado con ajo sustituye al aceite de cocinar: el AOVE o, si no hay, el girasol, incluido «Aceite de sésamo o girasol».
  - Nunca sustituye al aceite de sésamo solo.
  - El texto del plato nombra el mismo aceite que la compra.
- **Mínimos:** variante B (lo que la ficha pide por debajo del mínimo queda fijo en la ficha). Las masas marcadas en la ficha (`masa: true`: crepes de avena y batido de soja) conservan el comportamiento anterior.
  - Consecuencia aceptada: los ingredientes fijados por la ficha, incluidos los que dan nombre al plato, no crecen con el objetivo.
- **D-112 y D-113:** escritas en `DECISIONS.md` (`2bc9c61`). En D-112, la variante con las masas incluidas cambia 139 comidas (el borrador decía 142).
- **Pescado y legumbres (2026-11-13):**
  - **S, aprobada e implementada:** la sugerencia de la comida libre del sábado no sube los contadores de los suelos ni marca la verdura del día. Sigue contando para no repetir plato.
    - Además, el paso 4 no la dirige (así se midió); sigue contando para el tope y la separación por especie.
    - El motor con S da los mismos menús que la variante medida en memoria (2400 semanas idénticas). `--cf=sinS` reproduce la línea anterior.
    - Asiento: D-114.
  - **Bm, aprobada e implementada:** una familia proteica que sale el día anterior o el siguiente no se repite; pescado y marisco son una sola familia. Solo omnívoros. Si dejaría el hueco sin candidatos no se aplica, y queda en la evidencia del hueco.
    - No mira la comida y la cena del mismo día. La sugerencia del sábado ni se filtra ni cuenta como vecina. El ancla no pasa por el filtro (la coloca `expandWeekArc.js` antes del walk).
    - El motor con Bm da los mismos menús que la variante medida en memoria (2400 semanas idénticas). `--cf=sinBm` la deshace.
    - Red de seguridad (`c22367a`): si el walk se queda sin platos en un hueco posterior, se repite entero sin el filtro y lo dice en el log (`familia_dias_seguidos_retirada`). No se activa en las 2400 semanas del banco.
    - También en las alternativas (`12c3aff`), salvo cuando el plato que se quita era del ancla.
    - Asiento: D-115 (extiende D-099.3.e).
    - Ampliarla al mismo día está medido y sin implementar (pescado 3,87 por semana, el 82 % de las semanas en 4).
  - **A** (en la comida, los suelos antes que la verdura): sin implementar.

## Pendientes y de qué dependen

- **Masa como unidad:** depende de una decisión de Javi. Diseño propuesto: un solo factor para toda la masa, en pasos del ingrediente más grueso (medio factor en las crepes, que llevan 2 huevos; uno entero en el batido, por su plátano). Grupo proteico si lleva algo proteico, y sin mínimos sueltos por ingrediente. Hay que medirlo antes de implementarlo.
- **Huevo de las crepes:** su proporción ya se desvía hoy (huevo/avena 1,77 frente a 2,65 de la ficha). Va ligado a la masa como unidad.
- **Batido:** en el banco solo sale a 1400 kcal (perfil vegano); el caso de 3714 kcal no se ha visto en un plan real.
- **Comprobación independiente del lector:** propuesta, sin implementar (README, «Límites del instrumento»). Necesita la aprobación de Javi.
  - Deuda: el medidor no se ejecuta en la app; el ±5 % solo está garantizado en tests.
- **Auditoría B (pescado):** informe completo en [`medicion/auditoria-pescado.md`](medicion/auditoria-pescado.md). Javi no ha decidido nada todavía. No proponer techos semanales.
  - Peso del catálogo: el azar puro sobre el catálogo da 4,11 platos de pescado por semana (medición del diseño, más abajo). Con el suelo, la verdura y la legumbre desactivados salen 4,40, pero con el tope y la separación por especie todavía activos: no es el peso del catálogo.
  - El 3,54 aparece cuando, sin la verdura, el suelo de legumbre ocupa comidas.
  - Las reglas juntas añaden unos 0,80 sobre el peso del catálogo (4,91 de la línea actual del diseño frente a 4,11; con la línea de la auditoría, 4,85, serían 0,74).
  - El suelo de pescado solo actúa en la cena.
  - La regla de verdura diaria enriquece de pescado la comida y bloquea el suelo de legumbre (la legumbre se queda en 0,8 por semana).
  - La sugerencia del sábado cuenta para el suelo sin servirse.
  - Muchos platos de ave tienen la verdura como «desconocida».
  - Las alternativas «ligero» devuelven pescado el 54 % de las veces.
- **Diseño medido de pescado y legumbres** (200 semanas por perfil, en memoria; scripts `contrafactualesDiseno.mjs`, `medirDiseno.mjs`, `resumenDiseno.mjs`, `analisisDiseno.mjs` y `verduraDesconocida.mjs`). Cifras de los 9 perfiles con pescado:
  - Línea actual: 4,91 pescados y 0,97 legumbres por semana. En bloques de 72 semanas va de 4,74 a 5,13: con ese tamaño, menos de 0,3 de diferencia es ruido.
  - Azar puro sobre el catálogo: 4,11. Con el tope y la separación por especie, 4,84: el ave baja de 3,82 a 2,75 platos por semana.
  - El 4,40 de la auditoría se reproduce (4,41): es la semana con el suelo, la verdura y la legumbre desactivados, no el peso del catálogo (4,11).
  - A: legumbre 2,72, pescado 4,33, ningún día sin verdura fuera del sábado. Con el suelo de legumbre en 2: legumbre 2,02 y pescado 4,70 (A+S).
  - B con la definición del README deja rachas (pescado y marisco se alternan). Con Bm la racha máxima es de 2 días y el pescado baja a 4,42.
  - S: los días sin verdura (0,64 por semana, todos sábados) pasan a 0.
  - Verdura «desconocida»: 63 de 235 platos (16 de ave, los 9 de cereal).
  - Pendiente de decidir: A y el suelo de legumbre (A, sin implementar por decisión de Javi). No proponer techos semanales.
- **Estructura de la comida y legumbre (D-116 y D-117):** etapa 1 implementada en el MOTOR (`src/engine2`, commits `4378c3a` a `ff2fa23`), sin la opción (c). Plan de la etapa 2 (`src/plan`), por pasos y con su test previo, en la sección 12 del informe. Informe y scripts en [`medicion/estructura-comida.md`](medicion/estructura-comida.md).
  - **La app ya enseña el segundo** (etapa 2, pasos 3 a 7, hechos el 2026-11-16). La comida de legumbre con segundo es una sola comida: el primero en `p1`, el segundo en `p2`, la compra y la receta seguidas, y las raciones de la comida entera. Detalle más abajo, en «Etapa 2, pasos 3 a 7 hechos».
  - Comparación (`medicion/compararMotorHook.mjs`, 200 semanas por perfil, 10 perfiles): el motor da los mismos menús que el prototipo de medición en las 2000 semanas. El prototipo se validó antes contra el hook de `ba52d21` (2000 semanas idénticas). Infracciones de D-099.3: 0. Red de seguridad: 71 de 2000 semanas, todas del perfil sin pescado ni marisco. Legumbre 3,02 y pescado 3,90 por semana (8 perfiles).
  - Diferencias con el hook, aprobadas por Javi: la red solo se repite si había segundos, y una infracción sin segundos tiene causa propia; la repetición vuelve a empezar con el filtro de familia (máximo 4 walks); un perfil sin compuestos de legumbre (SIBO) no sortea días ni apaga el suelo de D-024 (sus 200 semanas, idénticas a `ba52d21`); causa nueva `dias_legumbre_sin_sorteo`. Desde `ff2fa23` la repetición va con la regla apagada, no solo sin segundos.
  - El banco (`metricas.mjs`) cuenta los segundos en familias, especies y D-099.3 desde `3622d54` (del decision log, mientras la app no los escriba en la comida).
  - Pendiente: el domingo como día de legumbre y la legumbre a 4 (AESAN).
  - Pool vacío por el segundo (el riesgo que también tenía el hook): cubierto en `2b49d3e`. Como la red de D-099, desde `ff2fa23` repite con la regla apagada; como mucho 4 walks por semana. No sale en el banco.
  - **Etapa 2, pasos 1 y 2 hechos** (`11b3de4`, `3622d54`). El segundo entra en `platosSemana`: `repeticionSegundos.mjs` da 0 de 2210 segundos repetidos de la semana anterior (antes, 435 de 2216). El banco cuenta los segundos en familias, especies y D-099.3, y da 0 infracciones en los perfiles omnívoros.
  - **Etapa 2 hecha, pasos 1 a 8** (el 8, documentación, en `medicion/estructura-comida.md`, secciones 9 y 12). Pasos 3 a 7 (`3191a32` a `bf7cde7`), cada uno con su test previo:
    - Paso 3, `textos/comidaDoble.js`: `componerComidaDoble`, `recomponerDoble`, `combinarDoble` y `compraPorPlato`. Los datos de cada plato van en `_doble` (`primero`, `segundo` y `corte`, que dice cuántas líneas de la compra son del primero). Mismo texto que `construirPS` en 5796 combinaciones.
    - Paso 4, `leerComida.js`: en la comida doble, un aceite sin cantidad se busca en el texto de su plato, y cada ingrediente dice de qué plato es (`plato`).
    - Paso 5, `racionesApp.js`: `topeLegumbre` y `extraDoble`. El tope se calcula con el plato solo en la comida de un día de 2174 kcal de cuatro comidas; da los mismos 14 valores que el prototipo, sin plan de referencia. La comida doble no pasa por `reescribirComida`.
    - Paso 6, `engine2App.js`: monta la comida doble. La comida doble no lleva `_spec`. `adaptar.js` no la adapta entera: cada plato se adapta por separado.
    - Paso 7, `regenerarComidaEngine2`: cambiar una comida doble la deja en plato único y quita el segundo de `platosSemana` (causa `alternativa_retira_segundo`); al cambiar otra comida, el segundo cuenta como un plato más de la semana.
    - Control (`medicion/estructura-comida-final/control-src-plan.md`, 200 semanas por perfil, 10 perfiles): la app escribe el mismo texto que el prototipo en 2000 de 2000 semanas. Comidas dobles fuera de ±5 % de kcal: 134 de 5214 (127 de 4783 en los 8 omnívoros); cortas de proteína: 13; lectura junta distinta de plato a plato: 0. Sin pescado ni marisco: 3,15 comidas y cenas cortas por semana y 102,3 % de la proteína del día, como en `variantes-red.md`.
    - Línea base del banco regenerada en `c94c1f4`: 528 diferencias, 70 semanas con el texto cambiado; ningún menú ni restricción cambia.
    - Tres semanas en texto: `medicion/estructura-comida-final/semanas-app.md`.
    - Medición: `medirEstructura.mjs --ec=off` mide lo que escribe la app; `--ec=motor` sigue siendo el prototipo (aplica sus raciones sobre `racionesApp.js` de `96a2143`).
  - **Decisiones de Javi (2026-11-16):**
    - La alternativa de una comida doble no puede ser un compuesto de legumbre (implementado en `6b07fb9`: `elegirAlternativa` con `sinLegumbreCompuesta`, causa `alternativa_sin_legumbre_compuesta`; es un veto, no se relaja). En las mismas 169 comidas dobles (20 semanas de 3 perfiles), compuestos de legumbre por deseo antes/después: reconfortante 43/0, ligero 0/0, rápido 1/0, sorpréndeme 21/0. Platos únicos cortos de proteína: 77/45, 32/32, 45/43, 50/31. Siguen saliendo platos redactados de legumbre (D-116.8): 77, 52, 38 y 20 de 169 (fabada, cocido, curry, hummus, falafel, ensalada de lentejas, burrito).
    - Se acepta el redondeo de los dos aceites de la comida doble: cada aceite se escribe en ml redondeados a 5, así que las kcal declaradas se apartaban de las releídas más de 15 kcal (o un 3 %) en 6 a 17 comidas por perfil en 8 semanas, con un máximo de 25 kcal. Con el aceite 10 + 10 (`b9f4de9`) esas comidas pasan a 0: 10 g se escriben como 10 ml justos.
  - **Segundo que crece también desde su mínimo** (`0820950`, decisión de Javi del 2026-11-16). Control de 200 semanas por perfil: comidas dobles por debajo del 95 % de su objetivo 14 → 0; por encima del 105 % 33 (todas en omni-1434, en días en que el reparto del resto les bajó el objetivo; frente a su objetivo sin el reparto, +2,8 % como mucho); cortas de proteína 0; proteína del día 106,6 → 108,0 %; aceite 19,7 ml por comida doble y 37,9 por día; lectura junta distinta de plato a plato 0 de 5240. Con pan o fruta, 32 → 20 % (a 2174 kcal, 29 → 0 %): ahora crece el segundo antes que el pan, y la legumbre se queda en su tope (mediana a 2174 kcal, 95 → 115 g). El máximo de aceite del día es 65 ml, no 60: un día de omni-3714 sin comida doble (crema de brócoli con merluza y pollo teriyaki), que ya salía tras el cambio de los primeros y que `ba52d21` también tenía. `racionesDoble.test.js` exige: ninguna comida doble por debajo del 95 %; por encima del 105 %, solo si el reparto del resto le bajó el objetivo, y nunca por encima del 105 % de su objetivo sin el reparto (caso conocido: omni-1434, domingos con crepes, semanas 84, 88 y 118).
  - **Días de omni-1434 por encima del 105 %** (`medicion/estructura-comida-final/dias-encima-1434.md`, 200 semanas, frente a `ba52d21`): 15 → 8 de 1200 días, pero hasta +14,0 % frente a +8,5 %. Con crepes en el desayuno y comida doble se pasan 4 de 61 días (media +9,0 %); hoy, con crepes y plato único, 6 de 63 (+8,5 % como mucho). La comida doble no empeora la frecuencia, pero sí los peores días de crepes: su suelo es más alto que el de un plato único. Es el pendiente de la masa como unidad.
  - **Revisión independiente, arreglos 1 a 6 hechos** (`3dcd939` a `15b0c5c`), cada uno con su test previo:
    - 1. En un perfil con sorteo de días (omnívoro con compuestos de legumbre), ninguna alternativa es un compuesto de legumbre como plato único, sea doble o no la comida. En 20 semanas de 3 perfiles (`alternativas-comida.md`): compuestos de legumbre al cambiar un plato único 32 → 0 de 752; sin candidato 0 → 0; deseo relajado 34 → 45 de 752.
    - 2. Si el walk con la regla activa se queda sin platos, se repite con la regla apagada aunque no hubiera segundos. Como mucho 4 walks; el fallo lleva la lista (`err.walks`). Los tres perfiles sin pescado: mismos menús en 600 de 600 semanas.
    - 3. La evidencia de `dias_legumbre_sorteados` dice cuántos días se piden, cuántos caben y cuántos se sortean (2, 1 o ninguno), y el log lleva `sorteados`.
    - 4. Una comida con `_dishId2` y `_doble` incompleto o ausente se trata como texto libre: no se vuelve a racionar y deja `comida_doble_incompleta_texto_libre`. `esComidaDoble` exige los dos platos con su `_componer` y el corte.
    - 5. Test de guarda: los 14 primeros son solo de comida y los 23 segundos solo de cena, en el catálogo y en 20 semanas reales.
    - 6. `DECISIONS.md`: D-116 y D-117 implementados con sus commits; D-116.5 (red del pool vacío sin segundos), D-116.10 (causas actuales), D-116.11 nuevo (alternativas) y D-117.1 (2 o 1 días). La subida del segundo desde su mínimo (`0820950`) no está en D-116.6: no estaba en lo autorizado.
  - **Revisión independiente, arreglo 7 (estimación, sin implementar):** volver a racionar, en vez de regenerar, un plan guardado anterior a esta rama al hacer el check-in o «Generar».
    - Por qué: hoy los dos llaman a `generarPlan` (`OriginalPlanApp.jsx`: `handleGenerate` y el check-in) y hacen una semana nueva con las reglas de hoy. Un usuario con un plan anterior vería cambiar los platos a media semana (comidas dobles, primeros nuevos), no solo las cantidades.
    - Cómo reconocer un plan anterior: el plan que vuelve de la base de datos solo trae los días, sin `decisionLog` ni versión. Propuesta: escribir desde ahora una versión en la meta de `days[0]._engine2` (`guardarMeta`, `engine2App.js`). Un plan de engine2 con meta y sin esa versión es anterior; uno sin meta es del motor viejo y se regenera como hoy. La alternativa, mirar si hay legumbre compuesta como plato único en un omnívoro, falla en las semanas en que la red apaga la regla y no reconoce los demás cambios (aceite, textos).
    - Qué toca: `src/plan/generarPlan.js` (una función nueva, `racionarDeNuevo(plan, perfil, kcal)`, con `ajustarPlan` y las cantidades del ancla, que hoy son internas de `engine2App.js`, unas 40 líneas); `engine2App.js` (la versión en la meta y exportar `cantidadesDelAncla`); `OriginalPlanApp.jsx` (en `handleGenerate` y en el check-in, decidir entre volver a racionar y regenerar, unas 20 líneas); quizá `NutritionistDashboard.jsx`, que también genera con `generarPlan`. Tests con un plan anterior de verdad: hace falta una semana guardada de `ba52d21` como dato de test (un `.json` de unas decenas de kB) o generarla en el test con el código de ese commit, que no se puede importar. Aproximadamente medio día o un día, con medición.
    - Riesgos: (1) Seguridad: si el perfil cambió algo que no son las kcal (intolerancias, alimentos eliminados, dieta, comidas al día, cocinar en cantidad), volver a racionar dejaría platos que ya no puede comer. En esos casos hay que regenerar siempre, y la lista de campos tiene que ser cerrada y probada. (2) El check-in cambia también la estrategia (`strategyOverride`) y el modo simple, que cambian la estructura de la semana del motor viejo: volver a racionar no los aplicaría hasta la semana siguiente. (3) Las comidas guardadas se reescriben con el código de hoy (`recomponer` sobre su `_componer`): el texto cambia (por ejemplo «en seco» o el arroz de las lentejas) aunque el plato no; los `_componer` de antes tienen las mismas claves, pero hay que probarlo. (4) La legumbre compuesta como plato único y el aceite de antes se quedan hasta la semana siguiente, en contra de D-116.1. (5) El plan compartido y el panel del nutricionista no pasan por ahí y seguirían como hoy.
 47 de 5240 en 200 semanas por perfil, desviación máxima 32,3 % (más del 10 %: por la regla de Javi se para antes de los arreglos). Detalle en `medicion/estructura-comida-final/fuera-comida-doble.md`:
    - 33 por encima, todas en omni-1434: el reparto del resto baja el objetivo de la comida porque el desayuno (crepes de avena, con sus ingredientes en el mínimo) y el tentempié no bajan; la comida doble ya está en su suelo (legumbre 50 g, aceites 5 + 5). Frente a su objetivo sin el reparto, como mucho +2,8 %. Se pasa el día (hasta 1635 de 1434 kcal), no la comida: es el pendiente de la masa como unidad.
    - 14 por debajo (2000 a 2400 kcal): legumbre en su tope, aceites en su máximo y el proteico del segundo en su mínimo, que no crece porque `ajustarComida` solo hace crecer un proteico sin ningún límite. Fallo de `b9f4de9`. Con el proteico creciendo también desde su mínimo (medido en memoria, `--crecer=desdeMinimo`), las 14 desaparecen y fuera de omni-1434 ninguna se aparta más de un 5 %.
    - Resuelto el mismo día: el proteico crece desde su mínimo (`0820950`) y `racionesDoble.test.js` lleva el límite propuesto.
  - **Decisiones de Javi (2026-11-16), implementadas:**
    - **Aceite 10 + 10** (`b9f4de9`, D-116.6 modificado en `54afa6e`): la comida doble lleva como mucho 10 g de aceite en cada plato (20 g entre los dos, el máximo de un plato único). Lo que falta de kcal lo cubre la legumbre hasta su tope, después el segundo dentro de su rango (`ajustarComida`: el proteico marcado con `crecerSiFalta` crece si no queda ningún energético libre; causa `proteico_crece_por_energia`) y después el pan o la fruta. Control de 200 semanas por perfil (`medicion/estructura-comida-final/control-aceite-10-10.md`): mismo texto que la variante medida en 2000 de 2000 semanas; comidas dobles fuera de ±5 % de kcal 134 → 32, cortas de proteína 13 → 0, lectura junta distinta de plato a plato 0 de 5214. Aceite de la comida doble 32,7 → 19,7 ml; aceite del día 43,4 → 37,8 ml (máximo 80 → 60). Línea base regenerada: 266 diferencias, solo cantidades y nutrición.
    - **Primeros sin legumbre ni aliño repetidos:** medida el 2026-11-16 (`cc35352`, `medicion/primeros-sin-pescado.md`); con la regla de la tarea no se implementó, porque empeoraba por poco las comidas cortas de proteína en sin-pescado-2000 (3,14 → 3,17 por semana) y las semanas con la red (63 → 64 y 195 → 197). Después Javi la aprobó, aceptando esas diferencias como ruido: implementada en `3f3eba2` (`runWalk.js`, dentro del nivel de legumbre y antes de A y B; causas `primero_legumbre_no_usada`, `primero_alino_no_usado` y sus `_sin_aplicar`), D-117.2 modificado en `3d6ba6e`. El motor da los mismos menús que la variante medida en 2000 de 2000 semanas, y el mismo texto en las 600 de los tres perfiles sin pescado. Consecuencia que no salía en la medición del primero: las comidas dobles fuera de ±5 % de kcal pasan de 32 a 47 de 5240 (33 a 1434 kcal, antes 25); las cortas de proteína siguen en 0. Línea base regenerada (62 semanas con el menú o el texto cambiado).
    - **«En seco» en la compra del hidrato** (`9c443d8`): en bowl, pasta, plato clásico y ensalada la compra del arroz, la pasta y la quinoa dice «en seco», como el texto (con el ancla, «70 g en seco, del domingo»; con SIBO, «Pasta sin gluten (80 g en seco)»). La patata y el boniato no cambian. Línea base regenerada: 78 semanas con el texto cambiado, ninguna métrica.
    - **Comida doble sin alternativa** (`85854cc`): si engine2 no encuentra alternativa, `regenerarComida` la deja como está, con `alternativaSinCambio`, un aviso propio (`alternativaAviso`, que la vista enseña) y la causa `alternativa_sin_candidato_comida_doble`; no va al motor viejo. Un plato único sin alternativa sigue como antes.
    - **Arroz de «Lentejas guisadas con arroz y zanahoria»** (`2fb2af1`): el texto lo nombra con «en seco», la compra pone «en seco» y la receta lo cuece (el día de aprovechar dice cómo usar el ya cocido; el de cocinar de más, cuánto cocer y guardar). Solo en la plantilla de legumbre: en las demás plantillas la compra del hidrato sigue sin «en seco».
  - **Abierto tras la etapa 2:**
    - Al cambiar una comida que NO es doble, la alternativa todavía puede ser un compuesto de legumbre como plato único (la decisión de Javi es solo para la comida doble). No se ha medido cuántas veces.
    - Aceite (`medicion/estructura-comida-final/aceite-primeros.md`, 200 semanas por perfil frente a `ba52d21`): la comida doble lleva 33 ml de media a 2174 kcal (19,8 la legumbre como plato único hoy), y el día con comida doble 51,8 ml. El día medio sube de 37,6 a 44,5 ml a 2174 kcal y de 25,7 a 27,5 a 1434; el día con más aceite pasa de 60 a 75 u 80 ml en los perfiles de 2000 kcal o más. Cada plato lleva su aceite; el primero a la mitad, con un mínimo de 5 ml.
    - Los primeros de la semana se parecen: en 1447 de 1736 semanas con 2 o más primeros se repite la legumbre, en 1106 el aliño y en 489 la legumbre y el aliño (el mismo guiso con otra verdura). Nunca 3 de la misma legumbre. El más frecuente, lentejas con pimentón y ajo (1816 de 5214).
    - El arroz de «Lentejas guisadas con arroz y zanahoria» ya se nombra y se cocina (`2fb2af1`). El ejemplo de `medicion/estructura-comida-final/ancla-doble.md` es anterior al arreglo.
    - En el perfil del banco con ancla (cocina el domingo anterior) solo hay comidas dobles de aprovechar (55 en 200 semanas); el día de cocinar de más se ha visto con el mismo perfil cocinando el miércoles (`anclaDoble.mjs`).
    - A mano, sin hacer: el título largo y las dos partes en `p1` y `p2` en la pantalla del móvil; el panel del nutricionista con una comida doble.
  - **Variantes medidas e implementadas (2026-11-16).** Tablas, diagnóstico y recomendaciones en `medicion/variantes-comida-doble.md` (200 semanas por perfil, en memoria con `variantesComidaDoble.mjs` sobre `medirEstructura.mjs --ec=off`).
    - Aceite. Variante pedida: la comida doble lleva como mucho el aceite máximo de un plato único (20 g); lo que falta lo cubre la legumbre hasta su tope, luego el segundo dentro de su rango y luego el pan o la fruta. En los 9 perfiles con comida doble: aceite de la comida doble 32,7 → 19,7 ml; aceite del día 43,4 → 37,8 ml (máximo 80 → 60); fuera de ±5 % de kcal 134 → 22 (32 con el aceite 10 y 10); cortas de proteína 13 → 0; proteína del día 103,8 → 105,9 %; legumbre 80 → 105 g; con pan o fruta 20 → 32 %. Sin crecer el segundo, 138 de 608 fuera a 3714 kcal. Recomendación: la pedida, con 10 y 10. Implementarla toca `racionesApp.js` (`extraDoble`) y `raciones.js` (`ajustarComida`: el segundo crece si no queda energético libre), y cambia D-116.6.
    - Primeros. Lentejas con pimentón es el 35 % por composición (3 de los 11 primeros rotativos, más uno del ancla), por el tope de 2 ajillos por semana (quita los 4 primeros al ajillo 6773 veces en 4648 comidas de día sorteado) y por el paso 5, que quita los de espinacas en el 37 al 38 % de las comidas (la causa de esto último es una hipótesis). Variante recomendada: dentro del nivel de legumbre, legumbre no usada en la semana y aliño no usado por otro primero, con vuelta atrás y causa en el log. Repite legumbre 83 → 63 %, aliño 63 → 52 %, guiso 27 → 16 %, días sorteados sin legumbre 2,7 → 0,9 por cada 100 semanas, D-099.3 y la red igual. No cambia el reparto de los 14. Implementarla toca `runWalk.js` (línea 648) y cambia D-117.2.
  - **Auditoría de los caminos que leen o cambian una comida doble** (`src/plan/tests/auditoriaComidaDoble.test.js`, `fe7bed9`). Ningún arreglo claro en `src/plan`: lo que falla está en la vista o en el motor viejo.
    - Plan compartido (canjear un código, `cloneAndScalePlan` en `OriginalPlanApp.jsx`): la comida doble se clona bien (mismo título, misma partición de la compra) y escala los gramos de los dos platos, no los ml del aceite. Como en un plato único, no mira rangos ni topes (50 g de legumbre a 2174 kcal pasan a 41 g a 1800) y la nutrición mostrada es la del dueño. Si el amigo activa el batido, el día se vuelve a racionar desde la comida de partida, a sus calorías.
    - Cambio de calorías o de perfil (check-in, editar el perfil y generar, nueva semana): el plan se genera entero; mismos menús y la comida doble racionada a las calorías nuevas.
    - Recalcular el día (batido): en planes de engine2 se vuelve a racionar y ON y OFF la dejan igual. En el recálculo del motor viejo (`dayPortionsRegen`), una comida sin `_spec` se conserva intacta.
    - Lista de la compra (pestaña de la comida; no hay lista semanal): los dos platos seguidos, con líneas repetidas (ajo, cebolla) y dos de aceite.
    - Panel del nutricionista: el resumen del paciente pinta solo `p1`, así que de la comida doble solo se ve el primero. Si el nutricionista edita la compra de una comida doble, `_doble.corte` deja de cuadrar (la lectura plato a plato se desplaza); volver a racionar parte de `_base` y descarta la edición, igual que en un plato único.
    - Plan guardado (la base de datos solo guarda los días): la comida doble llega entera; `platosRecientesPara`, recalcular el día y las alternativas funcionan igual.
    - Regeneración parcial del motor viejo (cuando engine2 no encuentra alternativa y la vista llama a `buildPlan` con `_regenContext`): con una comida doble ya no se llega (`85854cc`); el test documenta lo que haría el motor viejo si se llegara.
  - **Propuestas (sin implementar, decide Javi):**
    - Vista: en el resumen del nutricionista, el título de la comida en lugar de `p1` (o `p1` y `p2`).
    - Vista: al editar en el panel del nutricionista una comida doble, quitarle `_doble`, `_dishId2` y `_base` (pasa a ser texto libre), o no dejar editar la compra.
    - Vista: en la receta, las líneas «De primero, …:» y «De segundo, …:» como encabezados, no como pasos numerados.
    - Motor viejo (congelado, no se toca): el `platosSemana` de la semana no se actualiza cuando el motor viejo cambia un plato de engine2. Ya pasaba con los platos únicos.
  - **Red de D-116.5 con la regla apagada** (decisión de Javi, implementada en `ff2fa23`): si con los segundos la semana incumple D-099.3 o se queda sin platos, se repite sin días sorteados, sin segundos y con D-024 como antes. El motivo es que la regla no deje la proteína peor que hoy. Cifras en `medicion/estructura-comida-final/variantes-red.md` (200 semanas por perfil; el motor real coincide con la variante medida en memoria en 600 de 600 semanas):
    - Comidas y cenas cortas de proteína por semana, hoy / red anterior / red nueva: sin pescado ni marisco 4,29 / 3,64 / 3,15; gluten y sin pescado 4,03 / 4,71 / 3,92; lactosa, gluten y sin pescado 4,22 / 5,01 / 4,18.
    - Infracciones de D-099.3: 0 / 0 / 2 en el perfil del banco (conejo en las cenas de sábado y domingo en 2 semanas, porque el tope de 2 ya agotó las demás especies); en los dos sintéticos con gluten ya hay 28 hoy y la red nueva deja 25 y 28. Quedan anotadas con `infraccion_d099_regla_retirada`.
    - Pendiente: el banco no tiene ningún perfil con gluten y sin pescado ni marisco.
  - Por la entrada de la app, ningún perfil sintético con lactosa y gluten (con o sin pescado, con huevo) cae al motor viejo en 200 semanas. Con gluten y sin pescado ni marisco, la red de D-099 actuaba en 186 a 194 de 200 semanas (con la red nueva, 192 a 195, y la regla se apaga esas semanas) (`medicion/perfilesSinteticosApp.mjs`).
- **Fichas con una cifra para dos ingredientes** (`medicion/barridoCifraCompartida.mjs`, 183 fichas, solo `p1` y `p2`): queda 1 como los ñoquis, sin corregir: «Crema de calabacín y espinacas con quinoa y semillas» («espinacas y patata (100g)»). Otros 34 tramos nombran dos ingredientes pero la cifra es de uno solo y se reescribe bien.
- **Perfiles de 2600 y 3714 kcal:** quedan un 2,4 % por debajo de su objetivo de media, con las raciones en el techo. De ahí salen casi todas las semanas fuera de ±5 % (12 de 1800 con Bm). Es anterior a S y a Bm.
- **Test intermitente** `scripts/fase7/entrega.test.js:639` (tiempo límite de 5 s): ya fallaba en `main` y no se toca.
- **Suite que no carga en este worktree:** `src/data/__tests__/pdb.characterization.test.js` falla con «supabaseUrl is required» porque aquí no hay `.env.local`. No depende de esta rama.
- **Lint:** 154 problemas que ya estaban en `main`. Ninguno en los archivos tocados por esta rama.

## Prohibiciones

- No tocar Supabase, producción, funciones SQL o RPC, RLS, permisos ni el flujo de plan compartido. No desplegar.
- No editar `DECISIONS.md` sin autorización. No hacer merge a `main`.
- Push solo a esta rama; nunca a `main` ni a otras ramas.
- No modificar el worktree de la auditoría de seguridad ni sus documentos. No tocar `scripts/fase7`.
- No usar datos personales ni planes de producción. El banco funciona sin red, sin Supabase y sin variables de entorno (no hay `.env.local` en este worktree).
- No introducir cambios gastronómicos arbitrarios ni relajar restricciones nutricionales para ganar variedad.
- No cambiar objetivos energéticos ni reglas generales de raciones para resolver un problema de presentación.
- Si una corrección requiere una decisión funcional abierta, no implementarla: dejar la propuesta documentada.

## Forma de trabajo

- **Paradas:** se para donde Javi dice («PARA tras el punto N») y se informa. Medir o verificar no autoriza a implementar.
- **Commits:** un commit por cambio. Si es una corrección, primero el test de reproducción, que debe fallar antes del cambio.
- **Línea base:** si un cambio altera los menús, se regenera en el mismo commit (`--guardar`).
  - Medir: `node --import ./scripts/banco/resolver.mjs scripts/banco/banco.mjs`
  - Guardar: añadir `--guardar` al mismo comando.
- **Mediciones:** antes y después en el banco, con los scripts de `scripts/banco/medicion/`. Las variantes y los contrafactuales se aplican en memoria, sin tocar `src/`.
- **Respuestas:** a cada propuesta de Javi se responde por separado, con los desacuerdos explícitos. Las cifras salen de lo medido, no de lo inferido.
- **Idioma:** español.
