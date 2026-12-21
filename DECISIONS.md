# DECISIONS.md — Registro append-only de decisiones de arquitectura

Invariante de Fase 0. Append-only real: las entradas nuevas van al final; las previas NO se
reescriben ni se borran. Cada entrada registra la causa verdadera con evidencia verificada en
runtime (SHA, archivo:línea o salida de comando). Una decisión vieja no registrada en su día se
añade hoy etiquetada como registro tardío, sin fingir que es de antes.

Formato:
## <ID> — [YYYY-MM-DD] <título>
- Decisión/Hallazgo:
- Evidencia:
- Decide:

## D-001 — [2026-06-26] Instanciación de este registro (deuda de F0)
- Decisión/Hallazgo: el decision log append-only, invariante de F0, nunca se instanció como
  archivo. Se crea ahora en la raíz, junto a CLAUDE.md.
- Evidencia: barrido del repo sin resultado (git grep / git log --all / find / filesystem). Lo
  único llamado decisionLog era el objeto runtime por-semana en buildWeekArc.js (no es esto).
- Decide: Javi.

## D-002 — [2026-06-26] Cierre de la Deuda #5 (carrera entre tripwires)
- Decisión/Hallazgo: la Deuda #5 figuraba abierta; estaba resuelta. Causalidad confirmada por
  estrés en esta corrida (A1.4/A1.5).
- Evidencia: SHA de reubicación = `d764de566c3e01f4b6898aebf5827e51a6c9cda6`
  ("fix(tests): aislar fixtures de tripwire self-test fuera de ENGINE2_ROOT"), A1.3.
  Estrés con fix = 32/32 corridas paralelas, 0 fallos (A1.4).
  Estrés revertido (worktree desechable `../_efimero_a1`, fixtures de vuelta bajo
  `src/engine2/`) = 2/32 corridas fallaron, error `ENOENT ... __selftest_eval_isolation__/violation.js`
  en `tripwire-no-score.test.js:128` (A1.5).
  Causa: fixtures dentro de ENGINE2_ROOT → colisión del escaneo recursivo de un archivo de
  tripwire con el mkdir/rmSync del self-test del otro, corriendo en workers paralelos de
  vitest → ENOENT; el remedio por-subdirectorio de F0 (`bcf8e3a`) era insuficiente porque
  arreglaba el nombre, no el scope.
- Decide: Javi.

## D-003 — [2026-06-26] Corrección D10 al roadmap (Fase 2, tarea 1)
- Decisión/Hallazgo: de los tres helpers que el roadmap daba por reutilizables, dos hechos se
  confirman y uno NO se sostiene bajo grep fresco en esta corrida.
- Evidencia:
  - `computeApetencia`: declarada dentro de `buildPlan()` en `src/engine/buildPlan.js:1171`
    (`function computeApetencia(combo) {`), bajo `export function buildPlan(...)` en línea 26.
    Grep `export.*computeApetencia` en todo `src/`: vacío → no se exporta (A3.1, confirmado).
  - `cuisineExperience`: <PENDING_VERIFICATION — el hecho NO se sostiene>. Grep fresco
    (`grep -rn "cuisineExperience" src/`) en esta corrida muestra que SÍ existe, como campo de
    datos en `src/engine/buildPlan.js` (líneas 1239, 1296, 1557, 1879, 2406, 2449), no como
    helper exportado. La premisa "cuisineExperience inexistente" del roadmap actual es
    incorrecta tal cual está formulada y requiere revisión por Javi antes de reconciliar el
    roadmap (A3.2, NO confirmado).
  - `deriveTempFeelEngine2`: existe en `src/engine2/dishes/derive.js:18`
    (`export function deriveTempFeelEngine2(combo) {`) (A3.3, confirmado).
- Decide: Javi.

## D-004 — [2026-06-26] Tercer tripwire documentado en la constitución
- Decisión/Hallazgo: reflejar en CLAUDE.md el tripwire engine2→engine como invariante.
- Evidencia: existencia confirmada en `src/engine/tests/tripwire-engine2-engine-isolation.test.js`
  (A2.1). Excepción por patrón de nombre en líneas 38-41 (`isExemptFromEngineLegacyIsolation`):
  `*.test.jsx?` o segmento `__selftest_*__`, nunca carpeta `tests/` genérica (A2.2). Control ya
  en repo: líneas 119-129, sobre `src/engine2/dishes/tests/parity.deriveTempFeel.test.js:18`.
  Discriminación producción-vs-test verificada en worktree desechable `../_efimero_a2`: mismo
  import, mismo directorio `src/engine2/dishes/__discrim_check__/` — `violation.js` reportado
  como violación, `violation.test.js` no aparece en la lista (A2.3).
- Decide: Javi.

## D-005 — [2026-06-26] Resolución de D-003 (D10 re-verificado en main)

- **Decisión/Hallazgo:**
  D-003 queda RESUELTA tras verificación fresca en main. La reconciliación del roadmap en
  consecuencia es decisión de Javi (el log solo registra los hechos verificados).

- **Evidencia A1 (cuisineExperience existe en runtime):**
  - definición del campo en el objeto comida: `src/engine/buildPlan.js:1239` →
    `cuisineExperience:cxp,`
  - asignación desde el helper: `src/engine/buildPlan.js:1226` →
    `var cxp = deriveCuisineExperience(combo);`

- **Evidencia A2 (deriveCuisineExperience):**
  - declaración: `src/engine/buildPlan.js:189` → `function deriveCuisineExperience(combo) {`
  - anidamiento en buildPlan(): `export function buildPlan(...)` en línea 26; único
    `function`/`export function` de nivel superior del archivo desde esa línea
    (`grep -n "^function \|^export function " src/engine/buildPlan.js` solo devuelve
    líneas 18 y 26 en todo el fichero); cierre de `buildPlan()` es la última línea del
    archivo, línea 2806 (`}` final, archivo de 2806 líneas). 26 < 189 < 2806.
  - export: `grep -rn "export.*deriveCuisineExperience" src/` → vacío (no exportada)

- **Evidencia A3 (consistencia de helpers):**
  - computeApetencia: declaración `src/engine/buildPlan.js:1171`; export
    `grep -rn "export.*computeApetencia" src/` → vacío (no exportada)
  - deriveTempFeelEngine2: declaración `src/engine2/dishes/derive.js:18` →
    `export function deriveTempFeelEngine2(combo) {`

- **Hechos verificados (sin inferencia añadida):**
  - cuisineExperience existe en runtime.
  - deriveCuisineExperience existe como helper local, no exportado.
  - computeApetencia es local, no exportada.
  - deriveTempFeelEngine2 es implementación propia de engine2.

- **Decide:** Javi.

## D-006 — [2026-06-30] Cajón sopa_crema: plateType corregido, tempFeel pendiente
- Hallazgo: 15 entradas legacy con plateType:"sopa_crema" cuyo cookM real es plancha/crudo/guisado
  (oracle en A.5). Daño colateral: derive.js:22 deriva tempFeel "muy_caliente" por tmpl==='sopa_crema',
  afectando incluso a los crudo.
- Resuelto en este checkpoint: plateType corregido vía legacyCombos.plateTypeCorrections.js (seam nuevo,
  NO legacyCombos.normalizations.js — ese archivo solo cubre colisiones de identidad, ver B.0 de este
  checkpoint), 14 entradas corregidas + enum cerrado (schema.js) + tripwire.
- Pendiente (deuda): la tempFeel "muy_caliente" en los crudo/plancha NO se corrige aquí — su raíz es
  tmpl:"sopa_crema", y arreglarla diverge la paridad de deriveTempFeel o arrastra la derivación de
  estructura (blast radius mayor). Se aborda en checkpoint aparte.
- Decide: Javi.

## D-007 — [2026-06-30] Enum plateType a 24 + re-derivación 242 + freeform en anotación
- Decisión: enum a 24 (rename pescado_salsa→en_salsa; add pescado_plancha, airfryer, crudo). Re-derivación de los
  178 (pescado+plancha→pescado_plancha con precedencia sobre la genérica de PR1; "X en crudo"→crudo) y fusión
  editorial de los 64 freeform en el xlsx.
- Regla de precedencia: la regla específica (pescado+plancha, crudo) gana a la genérica (sopa_crema→
  plancha_verdura/ensalada de PR1) — implementada en legacyCombos.plateTypeCorrections.js evaluando
  PESCADO_PLANCHA_CORRECTIONS/CRUDO_CORRECTIONS por identityKey antes del fallback genérico por cookM+P.
- Casos a revisión humana: línea 121 (atún, tmpl caliente_clasico, cookM crudo, base arroz — contradictorio,
  sin regla fija) y, en el lote freeform, bibimbap_ternera_huevo (dudoso pese a sugerir salteado_wok),
  gyozas_verduras y papas_mojo_pollo (plateType libre sin ninguna regla de mapeo) → reviewPlateType:true.
- Nota: freeform entra como filas EDITORIALES (scripts/phaseB2/output/freeform.editorial.json, 64 filas,
  discriminador propio identity.id); su integración estructural (slug↔tupla) sigue diferida a Paso C.
- Decide: Javi.

## D-008 — [2026-07-01] Bug del generador de nombres (cookM "crudo" ignorado) + 3 combos re-nombrados
- Hallazgo: `suggestNameFromTuple()` (scripts/phaseB2/exportCocinero.js), rama `caliente_clasico`, construye
  `methodChar` con un ternario que solo cubre horno/guisado/salteado/vapor/revuelto/tortilla; cualquier otro
  cookM (incluido "crudo") caía en el `else` final ("a la plancha") por defecto silencioso — no una decisión.
  El diccionario COOK_LABEL ya tenía una entrada para "crudo" ("en conserva"), pero se calculaba en la variable
  `cookDesc` y nunca se usaba (código muerto).
- Blast radius verificado (A.1): de los 115 combos `caliente_clasico`, solo los 3 con cookM:"crudo" caían mal
  (el resto de valores no cubiertos por el ternario, "plancha", coincide por casualidad con el texto correcto).
  Ningún otro cookM afectado en todo el universo legacy (184 combos comparados).
- Decisión (Javi): cookM:"crudo" se lee "en crudo" en el nombre (no "en conserva": engaña, crudo es general,
  no solo lata). Fix: se añadió el caso explícito al ternario de `methodChar`.
- 3 combos re-nombrados (identityKey): atún/arroz/tomate/crudo (Nº38, caso 121 de D-007 — plateType ratificado
  como "bowl" vía RESOLVED_CORRECTIONS en legacyCombos.plateTypeCorrections.js, promovido por primera vez),
  atún/tomate/vinagreta y atún/lechuga/pepino (ambos plateType "ensalada", YA estaban en dishes.json en main
  con el nombre erróneo — corregidos in place, solo el campo nombre, sin tocar sus otros campos).
- Control de discriminación: exactamente esos 3 nombres cambian (verificado comparando el nombre promovido
  contra el "Nombre sugerido" congelado del v4.xlsx para los 178 scaffold); los 175 restantes son idénticos
  byte a byte al xlsx.
- dishes.json pasa de 177 a 178. antiTodo.test.js pasa a VERDE (0 pendientes) sin necesidad de editar su
  semántica — la aserción siempre fue `expect(pendientes).toEqual([])`.
- Decide: Javi.

## D-009 — [2026-07-02] Paso C: promoción de 63 combos freeform a dishes.json (178→241)
- Decisión/Hallazgo: se integran estructuralmente los 64 combos de `src/data/FREEFORM_COMBOS.js`
  (diferido desde D-007) mediante un JOIN por título normalizado (minúsculas + NFD sin diacríticos +
  sin puntuación + espacios colapsados) contra las filas `fuente=freeform` de
  `scripts/phaseB2/input/Anotacion_cocinero_242_v4.xlsx`, hoja `Platos`. Se promueven únicamente
  `rol`, `batchable`, `leftoverQuality`, `shelfLifeDays`, `energiaCocina` desde el xlsx;
  `dish.id = identity.id` y `dish.nombre = identity.title` vienen directos de FREEFORM_COMBOS (no del
  xlsx). `bol_fruta_yogur` queda excluido: `behavior.slot=["Al"]` no tiene equivalente en el
  vocabulario legacy de `momento` ({comida,cena}).
- Evidencia:
  - Auditoría de join (`scripts/diag/check_title_join.mjs`, descartable): 64 filas xlsx freeform, 64
    combos, 0 ambiguos, 0 sin-match, cobertura 1:1 exacta.
  - Implementación: `scripts/phaseB2/freeformPromote.js` (`normalizeTitle`, `joinFreeformXlsx`,
    `buildFreeformDishes`), runner `scripts/phaseB2/runFreeformPromote.js`.
  - `deriveMomentoFreeform` (`src/engine2/dishes/deriveFreeform.js`): slot `"C"/"Ce"` → `comida/cena`;
    slot `"Al"` lanza (sin mapeo) — por eso `bol_fruta_yogur` se excluye ANTES de llamarla, no dentro.
  - Ejecución real: `node scripts/phaseB2/runFreeformPromote.js` → "PROMOCION OK: 178 + 63 = 241
    platos escritos". `dishes.json`: 241 entradas, 241 ids únicos (verificado en
    `tripwire-platetype-enum.test.js`, describe "dishes.json real (241)").
  - Idempotencia (v4): dos ejecuciones independientes desde el mismo `dishes.json` de 178 producen
    salida byte-idéntica (`diff` vacío, 3399 líneas ambas). Una segunda ejecución sobre el `dishes.json`
    ya de 241 aborta por el guard de colisión de ids sin escribir nada (archivo sin cambios).
  - `npm test`: 51 archivos / 522 tests, VERDE. `antiTodo.test.js` (lee `dishes.scaffold.json`, ajeno a
    esta promoción) sigue VERDE sin tocar su semántica.
- Decide: Javi.

## D-010 — [2026-07-02] FREEFORM_TEMPFEEL_OVERRIDES + corrección del gap bibimbap post-gate
- Decisión/Hallazgo: se crea `deriveTempFeelFreeform` (`src/engine2/dishes/deriveFreeform.js`), función
  de derivación específica para freeform (F, CLAUDE.md), paritaria en contrato pero NO en
  implementación con `deriveTempFeelEngine2` del scaffold (que queda intacta). Regla: consulta PRIMERO
  `FREEFORM_TEMPFEEL_OVERRIDES` (por `identity.id`, para cualquier plateType — F.3); si no hay entrada
  y el plateType final (post-remapeo D-011) pertenece a `{sopa_crema, bowl, tortilla}`, LANZA (F.2, sin
  valor por defecto); en cualquier otro caso aplica la derivación general F.1 por plateType, o lanza si
  tampoco hay regla ahí.
- Corrección registrada como parte de esta misma causa: la tabla de overrides ratificada en sesión
  (17 obligatorias + 1 excepción F.3 = 18) se definió sobre el plateType LIBRE del xlsx, mientras que
  F.2 exige aplicarla sobre el plateType FINAL, post-remapeo D-011. `bibimbap_ternera_huevo` remapea a
  `bowl` (D-011) pero el ANEXO original no traía fila para "Bibimbap..." — el tripwire de este mismo
  checkpoint lo detectó (`deriveTempFeelFreeform` habría lanzado al promoverlo, sin valor por defecto
  posible). Javi confirmó el gap como error de la sesión (no del repo) y ratificó
  `bibimbap_ternera_huevo → caliente, pendienteCocinero:false`. La tabla queda en 18 entradas: 9
  `sopa_crema` + 5 `bowl` + 3 `tortilla` (las 17 obligatorias) + 1 excepción F.3
  (`ensalada_lentejas_feta`, plateType `ensalada`, ensalada TIBIA — la derivación general daría "frio",
  incorrecto).
- Evidencia:
  - Auditoría de cobertura (`scripts/diag/audit_overrides_coverage.mjs`, descartable): exactamente 17
    combos (excluyendo `bol_fruta_yogur`) tienen plateType final en `{sopa_crema, bowl, tortilla}`;
    antes de la corrección el ANEXO cubría 16 (faltaba `bibimbap_ternera_huevo`, mapeado a `bowl` por
    D-011).
  - Resolución de los 17 nombres del ANEXO a `identity.id` real por título normalizado
    (`scripts/diag/resolve_overrides.mjs` + `resolve_overrides2.mjs`, descartables): 17/17 resuelven a
    exactamente 1 combo (algunos por igualdad normalizada exacta, otros porque el ANEXO usa el título
    abreviado del xlsx en vez del título literal de FREEFORM_COMBOS — resueltos por coincidencia de
    subsecuencia/conjunto de palabras, sin ambigüedad en ningún caso).
  - `deriveFreeform.test.js`: 6 pendienteCocinero:true confirmados
    (`crema_calabacin_queso_huevo`, `sopa_miso_tofu`, `hummus_pita_pollo`, `buddha_bowl_completo`,
    `tortilla_patatas_completa`, `ensalada_lentejas_feta`).
  - r2 (falsable, CLAUDE.md): eliminar temporalmente `gazpacho_huevo_atun` de
    `FREEFORM_TEMPFEEL_OVERRIDES` → `deriveTempFeelFreeform` lanza
    ("exige entrada en FREEFORM_TEMPFEEL_OVERRIDES (F.2) y no la tiene"), cascada roja en
    `freeformPromote.test.js` y `tripwire-platetype-enum.test.js` (6 tests). Revertido: `npm test`
    verde (51/51 archivos, 522/522 tests) antes de continuar.
- Decide: Javi.

## D-011 — [2026-07-02] Remapeos de plateType por identity.id (papas_mojo_pollo, bibimbap_ternera_huevo, gyozas_verduras)
- Decisión: `FREEFORM_PLATE_TYPE_ID_OVERRIDES` (`scripts/phaseB2/freeformEditorial.js`), tabla por
  `identity.id` (no por plateType libre, para que una futura entrada freeform con el mismo libre no
  herede la resolución sin ratificación propia). Gana sobre `FREEFORM_PLATE_TYPE_MAP` genérica y sobre
  `REVISION_EXPLICITA`: `papas_mojo_pollo` (libre `patatas_canarias`) → `caliente_patata`;
  `bibimbap_ternera_huevo` (libre `bibimbap`) → `bowl`; `gyozas_verduras` (libre `gyozas`) → `masa`.
  `REVISION_EXPLICITA` queda vacía (antes contenía `'bibimbap'`, bloqueo ya innecesario: la resolución
  por id tiene precedencia).
- Evidencia:
  - `resolveFreeformPlateType()` implementa la precedencia (0. override por id, 1. tabla genérica salvo
    bloqueo, 2. sin regla → plateType libre intacto + `reviewPlateType:true`).
  - `buildFreeformEditorialRows()` refactorizada para usar `resolveFreeformPlateType()` (fuente única,
    sin lógica duplicada); `freeformEditorial.test.js` actualizado: las 64 filas resuelven sin
    `reviewPlateType` (antes 61 mapeadas + 3 pendientes), con tests de discriminación que verifican que
    el override por id gana sobre la tabla genérica y sobre `REVISION_EXPLICITA`.
  - `scripts/diag/verify_full_derivation.mjs` (descartable): las 63 entradas promovibles (excluyendo
    `bol_fruta_yogur`) resuelven `plateType` + `tempFeel` + `momento` sin lanzar, con
    `reviewPlateType` siempre `false`.
- Decide: Javi.

## D-012 — [2026-07-02] Deuda: warning de proteína matemáticamente inerte (motor viejo)
- Decisión/Hallazgo: el warning "[AJUSTE] Proteína estimada insuficiente" en `validateWeek` compara
  `estProtein = 100×proteinMult` (con `proteinMult` acotado por reglas de estrategia, tope observado
  115) contra un umbral fijo `<130`. Con `estProtein` máximo 115 < 130 en todas las estrategias, el
  warning dispara SIEMPRE, para toda estrategia — no es señal, es ruido constante. El objetivo real
  (`targetProtein`, vía `calcMacros`) ya está calculado en `buildPlan()` (línea 57) y por tanto en
  scope de clausura de `validateWeek` (línea 2508), pero el chequeo de proteína no lo usa.
- Evidencia:
  - `src/engine/buildPlan.js:2739-2748`: bloque completo, con comentario propio ya fechando el
    placeholder ("PLACEHOLDER conocido (Fase 1) ... Macros reales → Fase 5 (reconcile)").
  - `src/engine/buildPlan.js:57`: `const targetProtein = calcMacros(targetKcal,profile.weight,
    profile.goal,profile.activity,strategy).protein;` — calculado, sin conexión con el warning de
    la línea 2746.
  - `validateWeek` declarada en `src/engine/buildPlan.js:2508`, dentro de `buildPlan()` (abre en
    línea 26, cierra en línea 2806) → `targetProtein` está en su scope de clausura.
- Decide: no se toca el motor viejo (congelado, CLAUDE.md invariante 5). Explica el 100% de
  `weekWarnings≥1` observado en `gate4_closure`. Resolución diferida a Fase 5 (reconcile), ya
  fechada en el propio comentario del código.

## D-013 — [2026-07-02] Deuda: chequeo de kcal ciego a targetKcal/baseScale (motor viejo)
- Decisión/Hallazgo: el chequeo de calorías diarias en `validateWeek` sale de `PLATE_KCAL`, tabla
  estática por `plateType` (`src/engine/buildPlan.js:2611-2699`), mientras que las raciones reales de
  cada plato escalan por `baseScale` (rango observado 0.88-1.58) en función de `targetKcal` del
  perfil. Consecuencia: falsos negativos en superávit (un plato con `baseScale` alto se contabiliza
  con el kcal estático de tabla, más bajo que el real) y falsos positivos en déficit (mismo mecanismo
  a la inversa).
- Evidencia: `src/engine/buildPlan.js:2611` (`var PLATE_KCAL = {`) hasta `2699` (cierre de la tabla,
  última entrada `bol_fruta: 470,`); el chequeo de patrón de kcal diaria/consecutiva que consume esta
  tabla es el mismo bloque de `validateWeek` que produce los warnings de las líneas 2725-2737.
- Decide: no se toca el motor viejo (congelado). Misma resolución que D-012 — Fase 5 (reconcile), que
  ya tiene como mandato calcular macros/raciones reales en vez de heurísticas estáticas.

## D-014 — [2026-07-02] Deuda: asimetría estructural de scoring contra freeform (motor viejo)
- Decisión/Hallazgo: `inflateFreeFormForPool` (`src/engine/buildPlan.js:1262-1310`, bloque de retorno
  en `1277-1309`) anula explícitamente (`null`) los campos `facil`, `saciante`, `sauce`, `cookM`,
  `veggie`, `culinaryStyle`, `cuisineExperience`, `tempFeel`, `apetencia` para todo combo freeform que
  entra al pool de `smartPick` — el propio comentario del bloque lo declara intencional ("NO
  introducir inferencias nuevas aquí", líneas 1246-1261). En cambio `comboToPoolEntry`
  (`src/engine/buildPlan.js:1211-1244`), el camino legacy, calcula y puebla esos mismos campos vía
  `computeApetencia`, `deriveCuisineExperience`, `deriveTempFeel` (líneas 1225-1227). Como esos campos
  alimentan bonus favorables en el scoring de `smartPick`, solo el legacy puede cobrarlos — asimetría
  estructural, no accidental.
- Evidencia: causa trazada de los 30/64 combos muertos observados en `gate2b` (T10b). Confirmado por
  lectura directa de ambas funciones en `src/engine/buildPlan.js` (líneas citadas arriba), sin
  necesidad de instrumentación adicional.
- Decide: NO es una feature a preservar en la migración. `engine2` resuelve esta asimetría
  arquitectónicamente (sin scoring numérico, CLAUDE.md invariante 1); el diseño de selección de
  Fase 4 en adelante debe conocer esta causa para no reproducirla por descuido al portar heurísticas
  del motor viejo como referencia.

## D-015 — [2026-07-02] Deuda: drift de la suite de medición (`analysis/gate2_measure.test.js`, `analysis/gate4_protein_guard.test.js`)
- Decisión/Hallazgo: dos problemas independientes en la suite de medición (no en el motor de
  producción):
  1. `gate2_measure.test.js:78` y `gate4_protein_guard.test.js:33` mantienen copias locales
     hardcodeadas de `WEEKLY_CAP` con los valores previos al commit `ae6b9e3` (pescado 2→3,
     legumbre 2→4, ave 4→3) — ambas copias siguen en pescado:2, legumbre:2, ave:4. La comparación
     T4 de `gate2_measure` (choque con `WEEKLY_CAP`) es inválida para pescado/legumbre/ave: mide
     contra un cap que ya no rige en producción.
  2. `gate2_measure.test.js:434,462` construye un flag `__noSlotHint` que se pasa a `buildPlan` para
     intentar desactivar `slotBonus` en un stage de comparación A/B (Stage 3). `buildPlan.js` nunca
     lee `__noSlotHint` — el `slotBonus` real (`src/engine/buildPlan.js:1778-1781,1904`) depende solo
     de `slotHint`, sin gate por ese flag. La conclusión A/B de ese stage es artefacto: ambas ramas
     ejecutan la misma lógica de producción dos veces.
- Evidencia:
  - `WEEKLY_CAP` de producción vigente: `pescado:3, legumbre:4, ave:3` (commit `ae6b9e3`, "fix(engine):
    BUG 5 — nuevos valores de WEEKLY_CAP").
  - `analysis/gate2_measure.test.js:78`: `const WEEKLY_CAP = { pescado: 2, marisco: 1, legumbre: 2,
    ternera: 2, cerdo: 2, ave: 4 };` — valores pre-`ae6b9e3`.
  - `analysis/gate4_protein_guard.test.js:33`: `const WEEKLY_CAP = {pescado:2, marisco:1, legumbre:2,
    pasta:2, ternera:2, cerdo:2, ave:4};` — mismo drift.
  - `grep -rn "__noSlotHint" src/` → vacío: el flag no existe en ningún archivo de producción bajo
    `src/`, solo en `analysis/gate2_measure.test.js` (líneas 434, 462).
- Decide: no se toca la suite de medición en este PR (fuera de scope — solo documental). Resolución:
  PR de sincronización de gates, próximo, con fork pendiente de ratificar sobre la sonda
  `__noSlotHint` (si se implementa de verdad en el motor o se retira del gate).

## D-016 — [2026-07-03] Ratificación de la sonda __noSlotHint: opción (a), flag permanente default-off
- Decisión/Hallazgo: de las dos resoluciones abiertas por D-015 para `__noSlotHint`, se ratifica la
  opción (a) — flag permanente `opts.__noSlotHint` en `buildPlan.js`, default ausente/false, que
  condiciona los dos canales reales del hint de slot: el bonus suave (`src/engine/buildPlan.js:1786-1789`)
  y la inyección forzosa al top-N (`injectedHint`, `src/engine/buildPlan.js:2075-2083`). Se descarta la
  opción (b) — sonda temporal a revertir tras la medición — por ser exactamente el protocolo que ya
  produjo la medición inválida sin detección que D-015 documentó (el comentario de
  `gate2_measure.test.js` prometía una sonda "temporal" que nunca se insertó, y Stage 3 corrió dos
  veces la misma lógica de producción sin que nadie lo notara).
- Evidencia:
  - Con el flag ausente/false, `opts.__noSlotHint !== true` evalúa igual que la condición previa
    (`if(slotHint)` / `if(slotHint && slotHint.protein)`) — cambio de comportamiento nulo por
    construcción, no solo verificado empíricamente.
  - Paridad confirmada sin regenerar snapshots: `buildPlan.baseline.test.js` + `buildPlan.snapshot.test.js`
    + `humanScore.baseline.test.js` → 3 archivos, 59 tests, verde, `.snap` intactos.
  - Con el flag activo (`gate2_measure.test.js` Stage 3, escenario B), el efecto causal del slotHint
    ahora es real y medible: Δ(B−A) por día = Lunes −73.6%, Martes −51.2%, Miércoles −29.2%,
    Jueves −8.2%, Viernes −0.4%, Domingo −0.4% (Sábado = libre, sin categoría de slot). Antes de esta
    sesión el flag no existía en producción, así que Stage 3 medía dos veces el mismo escenario A sin
    saberlo.
  - `npm test`: 51 archivos / 522 tests, VERDE (incluye `analysis/gate2_measure.test.js` y
    `analysis/gate4_protein_guard.test.js`, ambos parte del run por defecto).
- Decide: Javi (ratificación de sesión 2026-07-02, ejecutada en fix/sync-gates-medicion 2026-07-03).

## D-017 — [2026-07-03] Fase 4, Componente P0 (infraestructura del walk): decisiones ratificadas
- Decisión/Hallazgo: sesión de implementación de F4-P0 en rama `feature/f4-p0-infra` (desde
  `main` en `eb213df`). Cuatro componentes: `loadCatalog`, `MemoryStore` en memoria, `WeeklyTargets`,
  `validateProfile`. Se ratifican seis decisiones de esta sesión, causas literales del prompt
  2026-07-03:
  1. **Frontera informacional P1/P2**: `validateProfile` (`src/engine2/contracts/profile.js`)
     reconoce ÚNICAMENTE `trainingDays` — el campo consumido hoy por P1. `WeeklyTargets`
     (`src/engine2/contracts/weeklyTargets.js`) es un contrato/shape declarado en P0 SIN consumidor:
     su ratificación de valores de negocio queda para P2. Ningún placeholder de campo sin consumidor
     en ninguno de los dos.
  2. **Catálogo congelado**: `loadCatalog` (`src/engine2/dishes/loadCatalog.js`) lee
     `scripts/phaseB2/output/dishes.json` (ruta actual, ratificada como canónica para este
     checkpoint — la mudanza a ruta de producto es asiento futuro), valida cada plato con
     `validateDish` (`schema.js`, reutilizado sin duplicar) y devuelve el catálogo congelado en
     profundidad (`Object.freeze` recursivo sobre array, platos y campos anidados, p. ej. `momento`).
  3. **`getWeek` de semana no guardada → `null`**: la ausencia es valor del dominio, no error.
  4. **`saveWeek` sobre semana existente → sobreescribe**: último gana, sin merge ni versión previa
     retenida.
  5. **Desdoble `WeeklyTargets`**: nivel 1 = contrato/shape (`pescado`, `legumbre`, `verduraDiaria`,
     semántica de SUELO/CUOTA — nunca techo, explícitamente no es `WEEKLY_CAP`). Nivel 2 =
     `DEFAULT_WEEKLY_TARGETS` congelado con valores provisionales (`pescado:2, legumbre:2,
     verduraDiaria:1`) — ratificación de negocio pendiente para P2. Recordatorio F5: revisar
     legumbre a 4 (AESAN).
  6. **`profile` solo-consumidores-P1**: ver punto 1 — `validateProfile` no valida ningún campo que
     P1 no consuma todavía.
- Evidencia:
  - D0 verificado antes de tocar código: `main` = `eb213dfe2ab356f4f3f2143229be40ecf5159f0c`, marcador
    "Fase actual: 4" en `CLAUDE.md:58`, catálogo 241 platos (`node -e` sobre
    `scripts/phaseB2/output/dishes.json`), suite 51 archivos / 522 tests VERDE, `contract.js`
    solo-firmas (4 funciones, cada una `throw new Error(... 'sin implementación')`).
  - Falsables demostrados ROJO→revert→VERDE con mutación deliberada sobre copia efímera o sobre el
    módulo en construcción (nunca sobre artefactos reales): `loadCatalog` r1 (campo ausente), r2 (id
    duplicado), r3 (freeze superficial vs recursivo); `inMemoryStore` v2 (aislamiento entre usuarios),
    v3 (aislamiento entre semanas); `validateProfile` r1+r2 (vocabulario fuera de rango, no-array).
  - Suite final: 55 archivos / 546 tests VERDE (522 base + 24 nuevos: 8 `loadCatalog` + 6
    `inMemoryStore` + 4 `weeklyTargets` + 6 `profile`).
  - Tripwires verdes sobre los 4 módulos nuevos (escaneo recursivo automático de `src/engine2/`, sin
    tocar su configuración): `tripwire-no-score.test.js`, `tripwire-eval-isolation.test.js`,
    `tripwire-engine2-engine-isolation.test.js`, `tripwire-reverse-isolation.test.js` → 4 archivos,
    32 tests, VERDE.
  - `git diff --stat` entre `main` y `feature/f4-p0-infra` sobre `src/engine/**`,
    `src/engine2/skeleton/**`, `src/engine2/dishes/{schema,derive,deriveFreeform,assemble,identity,
    legacyCombos*}.js`, `scripts/**`, `dishes.json` → vacío (intactos).
- Decide: Javi (ratificación de sesión 2026-07-03, ejecutada en `feature/f4-p0-infra`).

## D-018 — [2026-07-03] Fase 4, Componente P1 (walk): paquete completo de decisiones ratificadas
- Decisión/Hallazgo: sesión de planificación 2026-07-03 ratifica el paquete completo de decisiones
  P1 antes de implementar, causas literales del encargo de sesión (no reconstruidas):
  1. **Partición P1a/P1b**: P1a (esta rama, `feature/f4-p1a-expansion`) implementa
     `expandWeekArc` — expansión de `weekArc.beats[]` (7, uno por día) a 14 huecos
     (comida+cena) y la colocación de ancla+sobras vía cascada de momento. P1b (PR siguiente,
     contra este mismo asiento) selecciona los platos libres de los huecos que P1a deja abiertos
     (rotativo/capricho) — fuera de alcance de P1a.
  2. **Cadena activa 1-3-6 con posiciones 2/4/5 reservadas**: de la cadena de pasos declarada para
     P1, los eslabones 2, 4 y 5 quedan reservados (composición, composición, modelo-de-usuario) —
     no se implementan en ningún PR de esta sesión, ni P1a ni P1b.
  3. **Cascada de momento con eslabón 0**: ver cabecera de `src/engine2/walk/expandWeekArc.js` —
     eslabón 0 (ancla en cookDay: momento único → directo, momento ambos → desempate RNG
     `::walk`), eslabón 1 (sobra momento único → directo), eslabón 2 (sobra momento ambos → hereda
     el momento YA resuelto del ancla, sin nuevo sorteo), eslabón 3 (colisión: la segunda
     colocación toma el momento restante si su propio set lo admite; si no, se descarta para ese
     día — nunca se fuerza contra el set real del plato).
  4. **Preferencias A≻B contractuales con "satisfecha por imposibilidad"**: fuera de alcance de
     P1a (no hay preferencias A≻B en la cascada de momento de esta rama); se deja registrado aquí
     para que P1b no lo relitigue.
  5. **INVARIANTE RNG**: "el RNG nunca reintroduce candidatos descartados; solo desempata entre
     equivalentes tras los pasos activos". En P1a esto se cumple por construcción: el desempate
     `::walk` solo interviene cuando el momento del plato-ancla es genuinamente ambiguo (ambos
     valores admitidos), nunca para forzar un momento que el plato no admite.
  6. **`energiaCocina` preservada sin consumir**: campo del esquema de Plato (CP1) que P1a no lee
     ni descarta — sigue viajando en el catálogo para consumidores futuros.
  7. **`humanScore` reportado no gate**: fuera de alcance de P1a (constitución de `engine2`: `eval/`
     jamás se importa desde `engine2/` — `expandWeekArc.js` no lo importa).
  8. **`MemoryStore` inyectado no leído**: P1a es stateless, como `buildWeekArc` (R4) — no importa
     `src/engine2/memory/`.
- Evidencia:
  - Pre-check p1 (read-only, catálogo real `scripts/phaseB2/output/dishes.json`, 241 platos, 32
    `batchable`): 3 platos `batchable` con `momento` ambos (`curry_garbanzos`,
    `pollo_teriyaki_arroz`, `ensalada_lentejas_feta`), ninguno `rol:"ancla"`. De los 6 platos
    `rol:"ancla"` (los que resuelve `chooseAnchor` en `buildWeekArc`), los 6 tienen `momento` de un
    solo valor — cero ambigüedad real alcanzable hoy; el eslabón 0 de desempate RNG se verifica con
    fixture construido (v3, v5).
  - p2: `src/engine/buildPlan.js:2434-2443` confirma que `TRAINING_DINNERS` sustituye la CENA
    (objetos con `slot:"Cena"` en `buildPlan.js:1157-1165`), nunca la comida.
  - p3: `src/engine2/skeleton/buildWeekArc.js:285-336` — `beats[]` es un array de 7 (uno por día,
    sin distinguir comida/cena, deuda explícita para F4 en el comentario de
    `computeLeftoverDays`), shape `{day, fixedRole?, slotRole, anchorRef?, density}`; `anchors[]`
    es `[{anchorId, cookDay, leftoverDays}]`. Sin desajuste con lo asumido.
  - Falsables v1-v7 demostrados verdes: `src/engine2/walk/tests/expandWeekArc.test.js`, 17 tests.
  - r1 (rompe herencia de momento en sobra) y r2 (rompe namespace RNG `::walk`→`::skeleton`)
    demostrados ROJO con mutación deliberada sobre `expandWeekArc.js`, revertidos, checksum MD5
    idéntico pre/post-mutación (`870859ab79e22aa2de06fc2ccbeff648`) y suite verde tras cada revert.
  - `npm test`: 56 archivos / 563 tests VERDE (546 base F4-P0 + 17 nuevos de `expandWeekArc`).
  - Tripwires (`tripwire-no-score`, `tripwire-eval-isolation`, `tripwire-engine2-engine-isolation`,
    `tripwire-reverse-isolation`) verdes sobre `src/engine2/walk/` sin tocar su configuración: 4
    archivos, 32 tests, VERDE.
  - `git diff --stat main` sobre `src/engine/**`, `src/engine2/skeleton/**`,
    `src/engine2/dishes/**` (incluido `loadCatalog.js`, consumido no modificado),
    `src/engine2/memory/**`, `src/engine2/contracts/**`, `scripts/**`, `dishes.json` → vacío
    (intactos).
- Decide: Javi (ratificación de sesión 2026-07-03, ejecutada en `feature/f4-p1a-expansion`; los
  elementos de P1b quedan marcados explícitamente para el PR siguiente contra este mismo asiento).

## D-019 — [2026-07-03] Fase 4, Componente P1b (selección libre del walk): paquete de decisiones
- Decisión/Hallazgo: sesión de implementación de F4-P1b en rama `feature/f4-p1b-seleccion`
  (desde `main` en `48509ac`, P1a ya mergeado). Un solo módulo nuevo: `src/engine2/walk/runWalk.js`
  (rellena los huecos abiertos que `expandWeekArc.js` deja tras colocar ancla+sobras — ese
  archivo NO se toca, se consume tal cual). Se ratifican cinco decisiones de esta sesión, causas
  literales del prompt 2026-07-03:
  1. **Pool de capricho vacío → degradación explícita a rotativo, con causa en el log.** El
     catálogo real (`scripts/phaseB2/output/dishes.json`, 241 platos) tiene 0 platos con
     `rol:"capricho"` (235 `rotativo` + 6 `ancla` = 241 — verificado, ver Evidencia). v1 (falsable
     central de semana real) corre sobre ese catálogo real, con la degradación visible como
     entrada de evento (`capricho_degradado_a_rotativo`) en el decisionLog: ambos huecos del día
     capricho se procesan como rotativo normal (con preferencias A/B incluidas, ya no son "el
     hueco capricho"). No es una nota de deuda aparte: es el estado honesto del catálogo hoy. El
     camino capricho verdadero (pool no vacío, set único y set ambiguo) se cubre con fixture
     propio en v2. Hueco NORMAL (rotativo) con pool vacío → lanza, sin fallback (deja medido que
     hoy es inalcanzable en el catálogo real, en vez de encubrirlo).
  2. **Preferencias A/B NO aplican al hueco capricho** (exención ratificada: A/B tejen variedad
     en lo ordinario; el capricho es la excepción consciente de la semana, no otro rotativo más).
     Solo reglas duras (rol="capricho" + no-repetición). Desempate entre ≥2 candidatos capricho
     válidos: paso 6 puro, causa literal `"capricho de la semana"`. 1 candidato → directo, sin
     RNG, causa `capricho_candidato_unico`. El hueco hermano (momento no elegido) pasa a rotativo
     normal, con A/B incluidas — la exención es solo del propio hueco capricho.
  3. **Sub-namespace RNG `::walk::select`, distinto de `::walk`.** `expandWeekArc.js` (P1a) usa
     `mulberry32(seedFromString(`${seed}::walk`))` para su propio desempate de momento del ancla;
     ese generador es interno, no se expone y `runWalk.js` no puede compartirlo sin tocar P1a
     (prohibido). Reutilizar literalmente `${seed}::walk` reiniciaría la secuencia desde el índice
     0 y correlacionaría por coincidencia numérica el primer desempate de selección con el de
     ancla de P1a — no rompe el determinismo (la seed sigue fijando el resultado) pero es una
     dependencia accidental innecesaria. `runWalk.js` usa su propio stream,
     `${seed}::walk::select` (mismo namespace lógico "walk", stream independiente), documentado en
     el JSDoc de cabecera del módulo.
  4. **Preferencia A vacuamente satisfecha sin "ayer"** (Lunes, o cualquier hueco sin día anterior
     en la semana): no es "imposibilidad" (no hay restricción real que evaluar), es "no aplica" —
     causa distinta en el log (`preferencia A no aplica: no hay dia anterior...`) de la
     imposibilidad genuina (`preferencia A satisfecha por imposibilidad: ...`). Mismo criterio
     para B con menos de 2 días previos en la semana.
  5. **decisionLog conserva `colision_sin_hueco` como entrada de evento, no la descarta.** El log
     final de `runWalk` = 14 entradas de relleno (una por hueco, shape uniforme
     `{day, momento, plato, causa, evidencia, alternativasDescartadas[, energiaCocina]}` — las que
     v11 cuenta y valida) + entradas de evento preservadas sin pérdida de causa
     (`evento:true`, shape `{day, causa, evidencia, alternativasDescartadas:[]}`, sin `plato`):
     reformar el shape de las entradas heredadas de P1a a este envoltorio uniforme sí; perder
     causas (incluida `colision_sin_hueco`, el único evento que P1a puede producir) no.
     `energiaCocina` solo aparece en las entradas de relleno que `runWalk` selecciona (P1a no la
     lee ni la registra, sigue intacta desde el catálogo — D-018).
- Evidencia:
  - Catálogo real: `node -e "..."` sobre `scripts/phaseB2/output/dishes.json` → 241 platos, conteo
    por rol `{ rotativo: 235, ancla: 6 }` — 0 `capricho`. Confirmado además por
    `src/engine2/dishes/tests/schema.rolEnum.test.js` / `annotate.test.js` (ninguno anota
    `rol:"capricho"` en el universo actual): el hueco editorial capricho está pendiente de sesión
    con el cocinero, no es un bug de esta implementación.
  - Falsables v1-v13 demostrados verdes: `src/engine2/walk/tests/runWalk.test.js`, 24 tests.
  - Ciclos de mutación r1-r5 (CLAUDE.md: TDD, cada falsable "sucio" mutación→rojo→revert→checksum
    idéntico→verde), checksum de `runWalk.js` constante en las 5 vueltas:
    `cf02f0e49549856aa1533b5eda591732`.
    - r1 (guarda de no-repetición deshabilitada en el pool rotativo) → v4 ROJO (`expected 2 to be
      1`) → revert → checksum idéntico → verde.
    - r2 (rol="ancla" colado en el pool rotativo) → v5 no detectó el mutante por azar (el ancla
      libre del catálogo real es 1 de ~200 candidatos, baja probabilidad); se construyó un
      escenario dedicado (única candidata de cena = un plato `rol:"ancla"` no usado, con 7
      rotativos legítimos para el resto de días) → mutante coloca la ancla en Martes/cena
      (verificado directamente sobre `slots`) → revert → checksum idéntico → verde (la misma
      ancla deja de aparecer en cualquier hueco).
    - r3 (preferencia A neutralizada a "no aplica" siempre) → v6 ROJO (2/2, evidencia deja de
      contener "preferencia A aplicada"/"satisfecha por imposibilidad") → revert → checksum
      idéntico → verde.
    - r4 (preferencia B neutralizada a "no aplica" siempre) → v7 ROJO (2/2, mismo patrón) →
      revert → checksum idéntico → verde.
    - r5 (EL CENTRAL: RNG desempatando sobre `pool` pre-filtros en vez de `candidatesB`
      post-filtros) → v10 ROJO (`Miercoles` deja de ser consistente entre semillas: el candidato
      que preferencia A debía excluir por construcción vuelve a ganar cuando gana la tirada) →
      revert → checksum idéntico → verde.
  - `npm test` (`npx vitest run`): 57 archivos / 587 tests VERDE (563 base P1a + 24 nuevos de
    `runWalk`).
  - Lint: `npx eslint src/engine2/walk/runWalk.js src/engine2/walk/tests/runWalk.test.js` → 0
    problemas. (El lint global del repo reporta 123 errores preexistentes en archivos ajenos a
    esta sesión — p. ej. `App.jsx` — no tocados aquí.)
  - Tripwires (`tripwire-no-score`, `tripwire-eval-isolation`, `tripwire-engine2-engine-isolation`,
    `tripwire-reverse-isolation`) verdes sobre `src/engine2/walk/` sin tocar su configuración: 4
    archivos, 32 tests, VERDE.
  - `git diff --stat main` sobre `src/engine/**`, `src/engine2/skeleton/**`,
    `src/engine2/dishes/**`, `src/engine2/memory/**`, `src/engine2/contracts/**`, `scripts/**`,
    `dishes.json` → vacío (intactos). Único archivo nuevo de producción:
    `src/engine2/walk/runWalk.js`; único archivo de test nuevo:
    `src/engine2/walk/tests/runWalk.test.js`.
- Decide: Javi (ratificación de sesión 2026-07-03, ejecutada en `feature/f4-p1b-seleccion`; dos
  correcciones sobre el plan original de la sesión — v1 sobre catálogo real en vez de fixture, y
  preservación de `colision_sin_hueco` como evento — incorporadas antes de empezar el TDD, no
  relitigadas después).

## D-020 — [2026-07-03] MEDICIÓN humanScore de P1b: BLOQUEADA por incompatibilidad de shape
- Decisión/Hallazgo: la MEDICIÓN prevista en el encargo de P1b ("humanScore de N semanas engine2
  vs baseline, en repetición y continuidad") no se ejecuta esta sesión: `humanScore` y sus
  sub-métricas no saben leer la salida de `runWalk` (`{slots, decisionLog}`).
  `collectLegibleMainMeals`/`isLegibleMeal` (`src/eval/planReader.js:12`) exigen
  `meal._spec.tmpl` de tipo string para considerar un meal legible; `computeRepeticionSalsa` y
  `computeRepeticionTecnica` (`src/eval/metrics/repetition.js:17`) leen `meal._spec.S` y
  `meal._spec.cookM` respectivamente — vocabulario del combo legacy. El esquema de Dish de
  engine2 (`src/engine2/dishes/schema.js:1-18`) excluye ese vocabulario por diseño ("10 campos,
  cero macros / equivalencias / densidades energeticas"; los 5 campos editoriales de Fase 3 son
  `rol, batchable, leftoverQuality, shelfLifeDays, energiaCocina`, ninguno mapea 1:1 a
  `tmpl/S/cookM`). No existe adaptador `runWalk → plan.days[].meals[]._spec` en ningún punto del
  árbol (`grep -rniE "reconcile|toLegacyPlan|adaptPlan" src/engine2/` → vacío).
- Se descarta explícitamente construir un adaptador ad-hoc esta sesión: un traductor parcial (p.
  ej. solo para los 178 platos por tupla legacy, sin cobertura de los 63 promovidos desde
  `FREEFORM_COMBOS`, D-009) reproduciría la asimetría estructural ya diagnosticada en D-014
  (`inflateFreeFormForPool` anulando campos derivados solo para el pool freeform) — el mismo
  patrón de daño, en la herramienta de medición en vez de en el motor. Y correr `humanScore` sin
  adaptador reportaría "0 meals legibles" en las sub-métricas de repetición/continuidad, un
  resultado que PARECE dato (evidencias vacías) pero es artefacto de shape, no ausencia real de
  repetición — viola la regla de honestidad de métricas que el propio `humanScore.js` declara en
  su cabecera para los casos `needs_engine2`.
- El criterio de aceptación de Fase 4 tenía por tanto un prerrequisito no declarado (adaptador
  engine2→humanScore) que no se identificó hasta esta sesión. La medición se difiere a P2: el
  resolver de composición de esa fase (tupla para los 178 + `FREEFORM_COMBOS` para los 63) es el
  punto natural donde los 241 platos del catálogo se pueden leer de forma simétrica hacia un
  `_spec`-equivalente, sin la asimetría de D-014.
- Evidencia: citas de línea arriba (`planReader.js:12`, `repetition.js:17`, `schema.js:1-18`);
  grep de adaptador → vacío; único consumidor real de `humanScore` en el árbol es
  `src/engine/tests/humanScore.baseline.test.js` (motor viejo), confirmado por
  `grep -rln "humanScore"` fuera de `src/eval/`.
- Decide: Javi (ratificación de sesión 2026-07-03, causa literal: "NO se mide. No construyas
  adaptador ad-hoc ni parcial — un adaptador que lee los 178 por tupla pero no los 63 freeform
  reproduce la asimetría de medición de D-014 [...], y '0 meals legibles' produciría métricas
  vacías que parecen dato").

## D-021 — [2026-07-06] Fase 4, Componente P2a ("infraestructura composicional"): resolver de
  composición sin crecer el schema de Dish
- Decisión/Hallazgo: el schema de Plato (`src/engine2/dishes/schema.js`, 10 campos) NO crece para
  dar cabida a proteinType/density/gluten/lactosa/verdura. La composición es una VISTA DERIVADA
  calculada en carga sobre la salida de `loadCatalog()`, nunca escrita de vuelta a `dishes.json`:
  `loadCatalog() → CompositionResolver → consumidores (P2b/P2c)`. Renombre del checkpoint, de
  "resolver de composición" a **"infraestructura composicional"** (más preciso: no es un resolver
  aislado, es la capa que hace legible el catálogo para P2b/P2c sin tocar su contrato).
  - Implementación: `src/engine2/dishes/compositionResolver.js` (único módulo nuevo).
    `resolveDishComposition(dish)` / `resolveCatalogComposition(dishes)` como orquestadores;
    `resolveScaffoldComposition(tupla, dishId)` / `resolveFreeformComposition(combo, dishId)`
    exportadas como funciones puras independientes (mismo patrón que `derive.js`/`assemble.js`:
    piezas puras, testeables sin I/O, compuestas por un orquestador delgado).
  - Fuentes de datos declaradas (data-only, ninguna importa `buildPlan.js`): `dish.id` (es
    literalmente el JSON de `comboIdentityKey` para los 178 scaffold — el "join" es una lectura de
    mapa, no una búsqueda difusa); `src/data/FREEFORM_COMBOS.js` (join por `identity.id`, los 63
    freeform); `legacyCombos.data.js` vía `groupCombosByIdentity` (density de los 178, mismo
    mecanismo que `anchors.js` en CP2).
  - Contrato de vista, idéntico shape base para los 241 independientemente del origen:
    `{origen, claveP, proteinType, containsGluten, containsLactosa, density, verdura}` +
    `tupla` (solo scaffold, ausente en freeform — verificado estructuralmente, no por valor
    `undefined`). **Justificación contractual de paridad de intención** (aplica también de cara a
    P2b): "engine2 implementa el contrato declarado de los vetos de forma uniforme; las asimetrías
    accidentales del legacy no forman parte del contrato observable que se desea preservar."
  - **`proteinType`** (vocabulario cerrado de 8: pescado, marisco, legumbre, ave, carne, huevo,
    cereal, vegetal): freeform lee `identity.proteinType` directo; scaffold usa la tabla NUEVA
    `P_TO_PROTEINTYPE` (17 claves, no es copia paritaria del legacy — el legacy usa otra taxonomía,
    `CULINARY_FAMILY` — "carne" agrupa vacuno+cerdo deliberadamente). El veto de cerdo NO opera
    sobre esta capa: opera sobre `claveP` (la clave `P` cruda / `identity.protein`), que el resolver
    expone por separado para que P2b elija la capa correcta.
  - **`density`**: scaffold hereda `baja/media/alta` de `legacyCombos.data.js` sin traducir; freeform
    normaliza LÉXICAMENTE `low/medium/high → baja/media/alta` (cambia vocabulario, no significado).
  - **`containsGluten`/`containsLactosa`**: freeform los declara (`identity.containsGluten/
    containsLactosa`, boolean); scaffold no tiene fuente estructural hoy (`legacyCombos.data.js` no
    tiene esos campos, verificado por grep, 0 ocurrencias) → estado DESCONOCIDO explícito, mismo
    patrón de unión etiquetada que verdura. No se deriva por `tmpl==="pasta"` ni heurística similar
    — esa derivación (si se ratifica) es decisión de P2b, fuera de alcance aquí.
  - **`verdura`**: unión etiquetada por origen — scaffold `{estado:"conocida", ejes:[V,V2 no-nulos]}`
    (`ejes:[]` es "sin verdura" DEMOSTRADO, p. ej. `pasta+huevo` con `V:null`); freeform
    `{estado:"desconocida"}` SIN campo `ejes` (ausencia estructural, no `ejes:[]`). Frase ratificada
    para el JSDoc: *"La ausencia de contribución refleja ausencia de información, no ausencia de
    verdura."* Helper de lectura `ejesVerdura(vista)` lanza sobre estado desconocido.
  - La vista completa va `Object.freeze` en profundidad (campos planos y anidados: `tupla`,
    `verdura`, `verdura.ejes`).
  - **Nota para P2b (ratificada ahora como POLÍTICA, no como contrato de P2a)**: los valores
    `pescado:3, legumbre:3, verduraDiaria:1` para `DEFAULT_WEEKLY_TARGETS`
    (`src/engine2/contracts/weeklyTargets.js:32-35`, hoy `{pescado:2, legumbre:2, verduraDiaria:1}`,
    marcados en el propio código como "provisionales — ratificación de negocio pendiente para P2").
    Razones ratificadas: pescado 3 alineado con AESAN (coincide con el cap legacy vigente por razón
    propia, no por herencia); legumbre 3 con el recordatorio ya existente en el código ("F5: revisar
    a 4, AESAN"); `verduraDiaria` 1 = presencia diaria. Es POLÍTICA, no contrato: el contrato
    `WeeklyTargets` (shape + semántica SUELO/CUOTA, nunca techo) no cambia, solo los defaults —
    pueden cambiar sin re-ratificar el contrato. **Alcance de P2a: solo se asienta la ratificación
    aquí. `weeklyTargets.js` NO se toca en esta sesión** — la actualización del default aterriza en
    P2b junto a su consumidor (un concern por PR).
  - Causas literales de sesión 2026-07-03/04 (prompt de P2a) y aclaración de sesión 2026-07-06
    (valores 3/3/1, elíptica en el prompt original — aclarada por Javi a petición explícita en vez
    de asumida).
- Evidencia:
  - D2 (diagnóstico previo) confirmado en runtime: 241 platos, 178 resuelven como tupla de 7
    elementos vía `JSON.parse(dish.id)`, 63 hacen join limpio contra `FREEFORM_COMBOS` por
    `identity.id`, 0 platos sin origen determinable (`neither: 0`); `bol_fruta_yogur` confirmado
    fuera de los 241 (`dishes.find(d => d.id === 'bol_fruta_yogur')` → `undefined`).
  - `P_TO_PROTEINTYPE` (17 claves) verificado 1:1 contra el universo real de valores `P` en
    `legacyCombos.data.js` (`grep -oE 'P:"[a-z_]+"' | sort -u` → exactamente 17, sin huecos).
  - `FREEFORM_COMBOS.js`: 64 combos, 0 sin `containsGluten`, 0 sin `containsLactosa`, 0 sin
    `nutrition.energyDensity`; valores de `energyDensity` = `{low, medium, high}` (los 3 del mapeo
    léxico, sin huecos).
  - Falsables demostrados ROJO→revert→checksum→VERDE con mutación deliberada sobre el módulo en
    construcción (nunca sobre `dishes.json`/`FREEFORM_COMBOS.js`/`legacyCombos.data.js` reales):
    r1 (freeform sin entrada en `FREEFORM_COMBOS` → silenciar el throw hace fallar el test de r1),
    r2 (clave P ausente de `P_TO_PROTEINTYPE` → default silencioso hace fallar r2 nombrando la
    clave), r3 (energyDensity fuera del mapeo léxico → default silencioso hace fallar r3), r4
    (control negativo: inyectar `ejes:[]` en la vista freeform hace fallar 3 tests — v5 estructural
    + 2 de r4 — confirmando que la unión etiquetada, no un valor centinela, es lo que sostiene la
    distinción "desconocida ≠ sin verdura"), r5 (quitar `deepFreeze` hace fallar las 4 mutaciones:
    campo plano, `verdura` anidado, array `ejes`, `tupla` anidada), v6 (invertir el orden en
    `resolveCatalogComposition` hace fallar el test de estabilidad de orden). Cada mutación
    verificada con `sha256sum` idéntico antes/después del revert.
  - Suite final: 58 archivos / 613 tests VERDE (587 base de P1b + 26 nuevos de
    `compositionResolver.test.js`).
  - Tripwires verdes sin modificar su configuración: `-t "tripwire"` → 5 archivos / 34 tests VERDE
    (incluye `tripwire-no-score`, `tripwire-eval-isolation`, `tripwire-engine2-engine-isolation`,
    `tripwire-reverse-isolation`); grep manual de `score|rank(ing)?|top-?N` y de imports
    `.../eval/` o `.../engine/` sobre `compositionResolver.js` → limpio.
  - `git diff --stat origin/main -- src/engine src/engine2/skeleton src/engine2/walk
    src/engine2/memory src/engine2/contracts scripts src/engine2/dishes/loadCatalog.js
    src/engine2/dishes/schema.js dishes.json` → vacío (todas las rutas protegidas intactas).
  - `sha256sum scripts/phaseB2/output/dishes.json` idéntico antes/después de toda la sesión
    (`a8fe0abb...`) — el resolver es vista, nunca escritura.
- Decide: Javi (ratificación de sesión 2026-07-03/04, ejecutada en `feature/f4-p2a-composicion`;
  aclaración de valores 3/3/1 ratificada en sesión 2026-07-06).

## D-022 — [2026-07-06] Fase 4, Componente P2b-i (paso 2 del walk): vetos duros
- Decisión/Hallazgo: Fase 1 de esta sesión (mini-D0 read-only) confirmó dos STOPs antes de
  implementar — (d) el camino del ancla (`chooseAnchor`, `src/engine2/skeleton/buildWeekArc.js:111-126`,
  docstring literal "Ancla elegida ÚNICAMENTE por seed... Sin filtros de ningún tipo"; colocación en
  `expandWeekArc.js:154`, lookup directo por id) no pasa por ningún punto de veto hoy — su aplicación
  queda fuera de alcance, asiento propio futuro; (b) D-021 delega expresamente a P2b la derivación de
  `containsGluten`/`containsLactosa` para scaffold (178/241, hoy `estado:"desconocida"` en ambos
  campos). Javi resuelve ambos STOPs por ratificación explícita, cuatro asientos:
  1. **Principio** (cita literal del prompt de sesión, gobierna el mecanismo): *"Los vetos actúan
     antes de cualquier mecanismo de selección; un plato vetado no forma parte del espacio de
     decisión."*
  2. **Fuente canónica de `containsGluten`/`containsLactosa` para scaffold**: anotación editorial del
     cocinero (XLSX, ingesta en PR propio, siguiente en cola — NO entra en este PR). Prohibida
     cualquier derivación heurística (cita literal): *"un veto declarado no puede resolverse mediante
     una inferencia no verificada cuando existe una fuente editorial prevista para ese dato."* Cierra
     la delegación que D-021 hizo a P2b — no se deriva por `tmpl==="pasta"` ni heurística análoga en
     `vetoes.js`.
  3. **Política ante estado `"desconocida"` en campo vetado**: FAIL-CLOSED con causa
     (`"desconocida" != "libre de"`). Transitoria sobre el catálogo real: la ingesta del cocinero
     (asiento 2) la reduce al residuo sin anotar. Nota de secuencia: el PR de ingesta mergea
     inmediatamente después de este.
  4. **Frontera de `validateProfile` crece con su primer consumidor P2**: `intolerances` opcional,
     enum cerrado `{gluten, lactosa}` (`INTOLERANCE_VALUES`, `src/engine2/contracts/profile.js`),
     rechazo explícito de cualquier otro valor. Sin anticipación de vocabulario (mismo principio que
     D-017 punto 1/6: no se valida nada que ningún consumidor use todavía).
  - **Implementación**: `src/engine2/walk/vetoes.js` (módulo nuevo, único concern de esta sesión).
    `evaluateVeto(dish, intolerancias)` — pura, invoca `resolveDishComposition` (D-021) UNA vez por
    plato, devuelve TODAS las razones de veto que aplican (no solo la primera, necesario para el
    conteo por campo); atajo estructural: con `intolerancias` vacío/ausente, NUNCA invoca el resolver
    (preserva compatibilidad retro con fixtures de tests preexistentes que usan ids sintéticos no
    resolubles). `computeVetoUniverse(catalog, intolerancias)` — construye el universo vetado UNA VEZ
    por semana (no por hueco), restringido al espacio de decisión del walk (`rol="rotativo"` o
    `"capricho"` — el ancla, `rol="ancla"`, queda fuera por construcción, coherente con el STOP (d) de
    Fase 1); devuelve `{vetoedIds, conteo, activo}`.
  - `runWalk.js` (`src/engine2/walk/runWalk.js`): recibe `profile` en su input (nuevo, opcional — sin
    call-sites de producción que romper, único consumidor era su propio test); calcula el universo de
    vetos una vez al principio (Paso 2 de la cascada, entre Paso 1 "respetar lo colocado" y Paso 3
    "preferencia A" — hueco que ya existía en la numeración de D-019); añade `!vetoedIds.has(d.id)` a
    los DOS únicos puntos de construcción de pool (capricho: línea `caprichoPool`; genérico: línea
    `pool`) — mismo mecanismo para ambos, sin asimetría. Decision log: UNA entrada `causa:
    "veto_universo_reducido"` por semana (no por hueco) cuando `intolerancias.length > 0`, con conteo
    por campo y por motivo (`valor` vs `desconocida`) en la evidencia — los vetados existieron cero
    veces en el espacio de decisión, la ausencia del log por-hueco es consecuencia del principio, no
    cláusula del contrato.
  - `validateProfile` (`src/engine2/contracts/profile.js`): exporta `INTOLERANCE_VALUES = ['gluten',
    'lactosa']`; `intolerances` opcional (`'intolerances' in profile`), rechaza no-array y cualquier
    valor fuera del enum, nombrando campo y valor ofensivo (mismo patrón que `trainingDays`).
- Evidencia:
  - Falsables demostrados ROJO→revert→VERDE con mutación deliberada sobre el módulo en construcción:
    f13 (veto desactivado: se quita `!vetoedIds.has(d.id)` de ambos filtros de pool en `runWalk.js`
    → `f13+f15` en `runWalk.test.js` falla, `gazpacho_huevo_atun` ocupa el hueco en vez del candidato
    libre), f14 (asimetría: `evaluateVeto` devuelve `[]` temprano si `vista.origen === 'scaffold'`
    → 4 tests caen en `vetoes.test.js`/`runWalk.test.js`), f15 (fail-open: rama `estado ===
    "desconocida"` deja de empujar razón de veto → mismos 4 tests caen), f16 (enum abierto: chequeo
    `!INTOLERANCE_VALUES.includes(valor)` sustituido por `typeof valor !== 'string'` → el test de
    rechazo de `"marisco"` cae en `profile.test.js`). Las 4 mutaciones revertidas; `sha256sum` de
    `runWalk.js` idéntico antes/después del ciclo f13 (restaurado desde backup exacto).
  - Suite dirigida tras cada revert: `npx vitest run src/engine2` → 31 archivos / 401 tests VERDE.
  - Fixtures de test sobre catálogo REAL (`loadCatalog()`, 241 platos: 235 `rol="rotativo"`, 6
    `rol="ancla"`, 0 `rol="capricho"`) localizadas dinámicamente (nunca ids hardcodeados) vía
    `resolveDishComposition`: freeform con `containsGluten=true` (`gazpacho_huevo_atun`), freeform con
    `containsGluten=false` (`fabada_simplificada`), scaffold (`catalog[0]`, mismo plato "primer plato
    del catálogo" de D-021, `estado:"desconocida"` en ambos campos).
  - Tripwires verdes sin modificar su configuración: `-t "tripwire"` → 5 archivos / 34 tests VERDE.
    Grep manual de `score|rank(ing)?|top-?N` sobre `vetoes.js` → limpio; grep de imports
    `.../engine/` o `.../eval/` sobre `vetoes.js`/`runWalk.js`/`profile.js` → limpio.
  - `git diff --stat origin/main -- src/engine src/engine2/skeleton src/engine2/walk/expandWeekArc.js
    src/engine2/dishes/compositionResolver.js scripts src/engine2/memory dishes.json` → vacío (F3,
    resolver, motor viejo y catálogo intactos — ninguno de los caminos prohibidos se tocó).
  - `sha256sum scripts/phaseB2/output/dishes.json` idéntico (`a8fe0abb...`) — sin ingesta en este PR.
  - Suite completa (`npx vitest run`): 640 VERDE / 2 timeout preexistentes en `analysis/
    gate2_measure.test.js` y `analysis/gate4_protein_guard.test.js` — deuda ya registrada en D-015,
    no tocados por esta sesión, no relacionados con `engine2`.
  - **Addendum (mismo PR, commit pequeño posterior)**: verificación pedida por Javi — ningún fixture
    de `vetoes.test.js` cubría `origen="scaffold"` + `estado="conocida"` (vetado POR VALOR, no por
    desconocida); los únicos fixtures scaffold eran datos reales, y `CompositionResolver` resuelve
    scaffold a `"desconocida"` incondicionalmente (D-021, no depende de datos) — ese estado es hoy
    estructuralmente inalcanzable con el catálogo real. Se separó `evaluateVeto` en un núcleo puro
    `evaluateVetoFromVista(vista, intolerancias)` (recibe la vista ya resuelta) + un envoltorio
    delgado `evaluateVeto(dish, intolerancias)` que la invoca sobre `resolveDishComposition(dish)` —
    mismo patrón pureza/orquestador que `compositionResolver.js`. Con `evaluateVetoFromVista` se
    añadieron 2 fixtures SINTÉTICOS (`vetoes.test.js`, describe "f14 (refuerzo)"): caso positivo
    (`origen:"scaffold"`, `containsGluten:{estado:"conocida",valor:true}` → vetado motivo `"valor"`)
    y caso negativo (`valor:false` → no vetado). Falsable demostrado ROJO→revert→VERDE: mutación
    `estadoCampo.valor === true && vista.origen !== 'scaffold'` (scaffold escapa SOLO de la rama
    "valor") → exactamente 1 test cae (el caso positivo nuevo); los 11 tests restantes de
    `vetoes.test.js` (incluidos los de f15/desconocida) y los 28 de `runWalk.test.js` permanecen
    VERDE — aislamiento f14/f15 confirmado. Revertido; `npx vitest run src/engine2` → 31 archivos /
    403 tests VERDE (401 + 2 nuevos); `-t "tripwire"` → 5/34 VERDE. `evaluateVeto` (contrato público,
    consumido por `runWalk.js`/`computeVetoUniverse`) sin cambio de comportamiento.
- Decide: Javi (ratificación de sesión 2026-07-06, ejecutada en
  `feature/f4-p2b-i-vetos-duros` sobre `test/f4-p2a-gluten-lactosa-cobertura`).

## D-023 — [2026-07-06] Fase 4, Componente P2b-i-bis: veto sobre el camino del ancla
- Decisión/Hallazgo: D-022 (STOP (d) de su Fase 1) dejó fuera de alcance, como asiento propio
  futuro, el hecho de que `chooseAnchor` (`src/engine2/skeleton/buildWeekArc.js`) y su colocación
  en `expandWeekArc.js` no pasan por ningún punto de veto. Ritual v2 de esta sesión (repetido:
  actividad de repo desde D-022, PR #17 mergeado) confirmó que el repo sigue en silencio sobre el
  ancla como invariante de validez: `git grep` sobre `weekArc.anchors` fuera de `tests/` no arroja
  ninguna declaración de invariante ni lenguaje de truncamiento (`buildWeekArc.js` usa `flatMap`/
  `for...of` sobre `weekArc.anchors`, ambos ya tolerantes a array vacío por construcción;
  `expandWeekArc.js:153` itera `for (const anchor of weekArc.anchors)`, vacío también sin lanzar);
  cero tests de presencia obligatoria (`weekArc.anchors).toHaveLength(1)` solo aparece atado a
  fixtures/seeds concretas, nunca como aserción general del contrato). Javi ratifica cuatro asientos:
  1. **Contrato del ancla** (decisión nueva, el silencio de arriba es la evidencia): *"La presencia
     de un ancla en una semana no forma parte del contrato de validez del plan. Cuando no existe
     ninguna ancla elegible, el motor genera igualmente un plan válido y registra explícitamente la
     ausencia y sus consecuencias."* El ancla conserva su papel en el modelo; deja de ser requisito
     de validez.
  2. **Principio transversal**: *"Dato confirmado puede entrar al motor; propuesta editorial puede
     ayudar al editor humano, nunca al motor."* Origen: hallazgo del cuaderno del cocinero
     (`anotado_por="reglas cocinero v3 (revisar)"` en 242/242 filas, `ya-anotado="sí"` en solo 6/242,
     y esas 6 por metadata de batchability ajena a alérgenos, no por confirmación editorial de
     gluten/lactosa).
  3. **Micro-ingesta de las 6 anclas: descartada.** Procedencia demostrada: `gluten`/`lactosa` de las
     6 filas del cuaderno salen de `proposeGluten`/`proposeLactosa` (heurística), no de confirmación
     humana; la marca `"(revisar)"` es evidencia textual de no-confirmación. Consecuencia: las 6
     filas de ancla quedan como ítem de máxima prioridad del contrato de salida de la próxima sesión
     editorial (no de este PR).
  4. **Terminología**: el contrato semántico de exclusión por desconocida se formula como contrato de
     dominio (*"un plato cuyo estado respecto al campo vetado es desconocido no puede demostrarse
     compatible con un requisito de exclusión"*), no como mecanismo de seguridad. Los asientos
     históricos que dicen "fail-closed" (D-022, este mismo archivo) NO se reescriben; la terminología
     nueva rige desde aquí en adelante (comentarios/nombres de test, ver Implementación).
  - **Implementación**: `src/engine2/walk/vetoes.js` gana `filterSurvivors(candidates, intolerancias,
    getVista)` — filtro genérico que reutiliza `evaluateVetoFromVista` (cero duplicación de criterio
    de veto); con intolerancias vacío/ausente devuelve `candidates` sin resolver ninguna vista (mismo
    atajo estructural que `evaluateVeto`/`computeVetoUniverse`, preserva paridad byte a byte del
    camino feliz). `getVista` es punto de inyección: producción resuelve por
    `resolveDishComposition({id: anchor.identityKey})` (el `identityKey` de un ancla ES su `dish.id`
    real, mismo mecanismo de join que CP2/D-021); los tests inyectan vistas sintéticas para ejercer
    `estado="conocida"+valor=true`, hoy inalcanzable con el catálogo real (D-021: scaffold resuelve
    siempre `"desconocida"` en gluten/lactosa).
  - `src/engine2/skeleton/buildWeekArc.js`: `chooseAnchor` (ahora exportado) recibe
    `(anchors, seed, intolerancias, decisionLog, getVista?)` — filtra ANTES del sorteo
    (`filterSurvivors`), el RNG solo ve supervivientes, nunca el catálogo completo (invariante
    preservado por construcción, no por descarte posterior). Cero supervivientes → registra causa
    `"ancla_ausente"` (una entrada, ausencia + consecuencias) y devuelve `null`. `buildWeekArc()`:
    `batchDay`/`leftoverDays` solo se calculan si hay ancla (`anchor ? ... : undefined/[]`); el resto
    de la cascada (`chooseCapricho`, el `beats.map`) NO necesitó ninguna rama nueva — ya toleraba
    `batchDay=undefined`/`leftoverDays=[]` por construcción (`día === undefined` nunca es cierto para
    un día real; `Set` vacío nunca tiene coincidencias), confirmando "transición del modelo, no
    colección de casos especiales". `weekArc.batchDay` pasa a ser ausencia ESTRUCTURAL (spread
    condicional) cuando no hay ancla, no un valor centinela — mismo principio que "ausencia de
    verdura" en D-021.
  - `profile.intolerances` ya estaba en el contrato (D-022); ningún campo nuevo en `profile.js`.
    `chooseAnchor` recibe `intolerancias` porque `profile` ya estaba en scope en `buildWeekArc()`
    (cita del prompt de sesión: `buildWeekArc.js:257→267` en el estado pre-PR).
  - Tests existentes actualizados (no re-escritos): `buildWeekArc.test.js` — el fixture
    `"...+ intolerancias (lactosa+gluten)"` de `baselineFixtures.js` activa el veto sobre las 6 anclas
    reales (todas `"desconocida"`), así que la aserción previa ("intolerancias NO cambia la
    estructura") quedó reemplazada por una que afirma el NUEVO contrato (semana sin ancla, ver
    D-023); dos barridos mecánicos de `batchDay`/sobras que iteraban las 9 fixtures excluyen
    explícitamente esa fixture (comentario cita D-023) porque su premisa ("toda fixture tiene ancla
    para alguna seed") deja de sostenerse bajo veto activo.
- Evidencia:
  - Falsables demostrados ROJO→revert→VERDE con mutación deliberada sobre el módulo real en
    construcción (`sha256sum` de `buildWeekArc.js`/`vetoes.js` idéntico antes/después de cada ciclo,
    `628627ef...`/`054de828...`):
    f17+f20 (RNG sobre el catálogo completo, `anchors.length`/`anchors[index]` en vez de
    `supervivientes` → 3 tests caen: la propiedad "el vetado nunca es elegido" y "la variación ocurre
    solo entre supervivientes"); f18 (cascada incompleta: `batchDay` calculado y expuesto en
    `weekArc` SIEMPRE, ignorando ausencia de ancla → 5 tests caen, incluido un `TypeError` al
    intentar leer `anchor.identityKey` con `anchor=null` — la propia cascada revienta antes de que la
    aserción llegue a evaluarse); f19 (log `"veto_ancla_universo_reducido"` emitido incondicionalmente,
    también sin veto activo → cae la aserción de "cero regresión del camino feliz"). Las 3 mutaciones
    revertidas una por una, checksum verificado idéntico tras cada reversión.
  - f17/f20 usan catálogos SINTÉTICOS de ancla (mismo patrón que `vetoes.test.js` "f14 (refuerzo)"):
    el catálogo real no puede ejercer `estado="conocida"+valor=true` (D-021, scaffold es
    incondicionalmente `"desconocida"`), así que el mecanismo se prueba con vistas inyectadas vía
    `getVista`, no con datos reales.
  - f18/f19 usan el catálogo REAL (`ANCHORS`, 6 anclas) — es precisamente el caso donde las 6 son
    `"desconocida"` el que dispara el contrato de ausencia (cualquier intolerancia activa → 0
    supervivientes) o, sin veto, lo confirma intacto (ancla siempre presente, log sin nuevas
    entradas, evidencia literal `"...(sin filtros)"` byte-idéntica a la de D-022/CP3A).
  - Suite dirigida: `npx vitest run src/engine2` → 32 archivos / 417 tests VERDE (403 base + 1 test
    nuevo de contrato en `buildWeekArc.test.js` + 13 de `buildWeekArc.vetoAncla.test.js`). Suite
    completa del repo: `npx vitest run` → 60 archivos / 658 tests VERDE. Tripwires sin modificar su
    configuración: `-t "tripwire"` → 5 archivos / 34 tests VERDE.
  - `eslint` sobre los 6 archivos tocados/creados → 0 problemas.
  - `git diff --stat origin/main` → exactamente 5 archivos modificados
    (`buildWeekArc.js`, `buildWeekArc.test.js`, `runWalk.test.js`, `vetoes.test.js`, `vetoes.js`) + 1
    archivo nuevo (`buildWeekArc.vetoAncla.test.js`); `expandWeekArc.js`, `runWalk.js`,
    `compositionResolver.js`, `templateA/B/C.js`, `dishes/`, `memory/`, `contracts/`, `scripts/`,
    motor viejo (`src/engine`) intactos. `sha256sum scripts/phaseB2/output/dishes.json` idéntico
    (`a8fe0abb...`) — sin ingesta en este PR (asiento 3 la descarta explícitamente).
  - Grep manual de `score|rank(ing)?|top-?N` sobre los archivos tocados → limpio; grep de imports
    `.../engine/` o `.../eval/` → limpio (el único import nuevo entre carpetas de `engine2/` es
    `buildWeekArc.js` → `../walk/vetoes.js` y `../dishes/compositionResolver.js`, ambos dentro de
    `engine2/`, ninguno es `engine/` ni `eval/`).
  - Renombradas las 3 ocurrencias de "fail-closed" en tests (`runWalk.test.js:479`,
    `vetoes.test.js:4,44`) al vocabulario de contrato de dominio (asiento 4). El comentario de
    producción en `vetoes.js:17` y el asiento histórico D-022 de este archivo NO se tocan (cita
    literal del propio D-022 se conserva).
- Decide: Javi (ratificación de sesión 2026-07-06, ejecutada en `feature/f4-p2b-i-bis-veto-ancla`
  sobre `main` post-D-022).
- **Addendum (mismo PR, previo al push) — ratificación del before/after de los 3 tests preexistentes
  modificados, y corrección de una afirmación de esta misma entrada**:
  1. Ratificados con diff literal los 3 cambios sobre tests preexistentes: (i)
     `buildWeekArc.test.js` — "intolerancias NO cambia la estructura" reemplazada (no ajustada) por
     una aserción que verifica el contrato de ausencia (D-023 asiento 1) sobre el mismo fixture; (ii)
     y (iii) los dos barridos mecánicos de `batchDay`/sobras excluyen la fixture con intolerancias
     activas vía `FIXTURES_CON_ANCLA = FIXTURES.filter((f) => !(f.profile.intolerances?.length))`.
     Javi cita textualmente: *"3 tests preexistentes actualizados por derogación de premisa,
     ratificados con diff literal; la exclusión de la fixture con intolerancias en los barridos es
     válida mientras D-021 mantenga 'desconocida' incondicional en scaffold — el PR de ingesta del
     catálogo confirmado debe revisitarla."* Registrado como deuda de seguimiento: cuando la ingesta
     del cuaderno del cocinero aterrice (asiento 3 de esta misma entrada) y alguna de las 6 anclas
     deje de resolver `"desconocida"`, `FIXTURES_CON_ANCLA` puede volver a ser `FIXTURES` completo
     para esa fixture — no antes.
  2. **Verificación pedida — `FIXTURES_CON_ANCLA` es filtro intensional, no lista extensional**:
     confirmado por lectura directa del código
     (`src/engine2/skeleton/tests/buildWeekArc.test.js:421`): `FIXTURES.filter((f) =>
     !(f.profile.intolerances?.length))` excluye por la CONDICIÓN "veto activo" (longitud de
     `intolerances` > 0), no por nombre de fixture hardcodeado. Sin cambio necesario.
  3. **Verificación pedida — `vetoes.js:17` ("política FAIL-CLOSED")**: `git blame` confirma que la
     línea (y todo el banner de cabecera del módulo, líneas 1-20) pertenece íntegramente al commit
     `b542c279` (D-022, 2026-07-06 18:41:59), anterior a `filterSurvivors` de esta sesión — es
     terminología vieja en producción, no nueva. **Corrección de esta misma entrada D-023**: el
     bullet de Evidencia que afirma *"El comentario de producción en `vetoes.js:17`... NO se
     toca"* queda SUPERADO por este addendum — sí se tocó, en este mismo PR. Cambio aplicado:
     "política FAIL-CLOSED (D-022)" → "contrato de dominio (D-022, terminología renombrada por
     D-023)"; la cita literal entrecomillada de D-022 (*"un veto declarado no puede resolverse
     mediante..."*) se conserva intacta, solo se renombra la ETIQUETA descriptiva alrededor de la
     cita, no la cita en sí ni el asiento histórico D-022 de este archivo (append-only respetado).
     Corrección adicional en el mismo banner (líneas 5-8, mismo commit `b542c279`, misma
     obsolescencia): el texto afirmaba *"el ancla... no pasa por ningún punto de veto hoy... su
     aplicación es asiento propio, fuera de alcance aquí"* — literalmente cierto bajo D-022, FALSO
     desde esta misma entrada D-023. Corregido para reflejar que el ancla SÍ pasa por veto desde
     D-023, por un mecanismo propio (`chooseAnchor`/`filterSurvivors`, no `computeVetoUniverse`).
  - Suite tras el addendum: `npx vitest run src/engine2` → 32 archivos / 417 tests VERDE (sin
    cambio de conteo: solo prosa de comentarios, ningún comportamiento tocado). `eslint` sobre
    `vetoes.js` → 0 problemas.
  - Autorización: con las 2 verificaciones resueltas, Javi autoriza push de la rama
    `feature/f4-p2b-i-bis-veto-ancla` y apertura de PR. Sin merge — revisión de diff y merge quedan
    en manos de Javi.

## D-024 — [2026-07-07] Fase 4, Componente P2b-ii (paso 4 del walk): frecuencias, prioriza sin sumar
- Decisión/Hallazgo: Fase 0 de esta sesión (verificación de superficie, read-only) confirmó sin
  contradicción: (a) la cascada de `runWalk.js` es pool base → preferencia A → preferencia B →
  desempate RNG (`runWalk.js:274-333` en el estado pre-PR), punto de inserción del paso 4 entre B y
  el RNG; (b) `ejesVerdura`/`verdura.estado` (`compositionResolver.js:158,181,225-233`) — scaffold
  `{estado:'conocida',ejes:[...]}`, freeform `{estado:'desconocida'}`, `ejesVerdura` lanza si
  `estado!=='conocida'`; (c) `DEFAULT_WEEKLY_TARGETS` = `{pescado:2,legumbre:2,verduraDiaria:1}`
  (`weeklyTargets.js:32-36`), archivo declarado *"sin consumidor en P0 por diseño"*. Javi ratifica
  seis asientos:
  1. **Mecanismo**: partición en niveles con fallback. Nivel preferente = supervivientes de A/B que
     cubren la frecuencia atendida; si no-vacío, la selección ocurre solo dentro de él; si vacío,
     conjunto completo con causa `frecuencia_corta_sin_candidato`. El RNG desempata solo dentro del
     nivel ganador (invariante constitucional intacto: partición booleana, nunca suma).
  2. **Concurrencia**: el paso atiende UNA frecuencia por hueco — la primera corta de la lista
     declarada con candidatos disponibles. Cita literal: *"Orden de precedencia vigente para el
     catálogo y objetivos actuales: legumbre ≻ pescado."* (Evidencia: barrido F1 de 1.200
     combinaciones, legumbre nunca supera 2 de forma natural.) Contar cobertura de múltiples cortas
     por plato = sumar = prohibido.
  3. **Verdura**: sub-regla diaria PREVIA a los contadores semanales — si el día no tiene verdura y
     hay candidatos que la cubren (`estado:'conocida'`, ejes no vacíos), ese es el nivel preferente.
     Infraconteo declarado: freeform (`'desconocida'`) NUNCA satisface el predicado — sesgo
     conservador, se prioriza de más, nunca de menos; el paso ramifica sobre `estado` y JAMÁS invoca
     `ejesVerdura` sobre `'desconocida'` (el throw del resolver es contrato, no obstáculo).
     Corrección futura: anotación editorial (sesión de ingesta ya en cola desde D-022/D-023).
  4. **Activación y veda**: una frecuencia semanal "va corta" si su contador < target, evaluado en
     cada hueco. Veda de un día por EVENTO de contador: el estado registra los días en que cada
     contador se incrementó (por CUALQUIER vía: ancla, sobra, capricho o selección libre); la veda
     está activa si ese día es hoy o el día anterior, y el paso 4 no atiende esa frecuencia mientras
     dure. Verdura queda EXENTA de la veda (predicado diario: atenderla a diario es su trabajo).
  5. **Contador**: consumo, no cocinado — incrementa una vez por colocación consumida, venga de
     ancla, sobra, capricho o selección libre. Estado local del walk, recomputable desde las
     colocaciones del propio paseo, sin persistencia (R4 intacto). Un plato incrementa como máximo
     un contador semanal (`proteinType` mutuamente excluyente).
  6. **Targets ratificados**: `DEFAULT_WEEKLY_TARGETS = {pescado:3, legumbre:3, verduraDiaria:1}`.
     Semántica: SUELOS, no cuotas ni techos. Pescado 3 por AESAN (coincide con el cap legacy por
     razón propia, no por herencia). Legumbre→4 (AESAN) queda como pregunta ABIERTA de F5, NO como
     target actual (el universo real no la produce hoy: verificado, ninguna legumbre real supera 3).
  - **STOP y resolución previa a implementar (contradicción encontrada, no en Fase 0 sino al mapear
    el punto de inserción contra el catálogo de tests existente)**: `resolveDishComposition` es la
    ÚNICA fuente de `proteinType`/`verdura` (no hay atajo, no es campo crudo del schema) y lanza
    "origen indeterminado" sobre cualquier `id` no resoluble; `runWalk.test.js` v6-v13 usan ids
    sintéticos (`rot()`/`genRotativos()`/`anchorEverythingExcept()` → `anchorFillN`) que NO resuelven
    — con contadores en 0 al arrancar, el paso 4 habría lanzado antes de llegar a la aserción en la
    mayoría del archivo (confirmado empíricamente: `resolveDishComposition({id:'rot0'})` y
    `({id:'anchorFillN'})` lanzan). Javi pidió verificación en tres puntos antes de decidir:
    1. **Inercia de selección**: tupla neutral diseñada — `{tmpl,P:'pollo',C,V:null,V2:null,S,cookM}`
       → `P_TO_PROTEINTYPE.pollo==='ave'` (`compositionResolver.js:39`, fuera de
       `{legumbre,pescado}`) y `ejes=[V,V2].filter(v=>v!==null)===[]` (`compositionResolver.js:158`,
       no satisface verdura) → confirmado por citas: bajo los asientos 1-3, un pool 100%-neutral cae
       SIEMPRE a fallback honesto (f2) en todo hueco de v6-v13 — cero efecto sobre qué plato gana.
    2. **Sensibilidad de log**: enumeración exhaustiva de `toHaveLength`/igualdad estricta sobre
       decisionLog en `runWalk.test.js` (líneas 75/99/130/139/362/430/492 en el estado pre-PR) —
       ninguna se rompe si el paso 4 se pliega dentro de la MISMA entrada de relleno existente (no
       entradas nuevas); cero uso de `.evidencia).toBe(...)` o `.causa).toBe(...)` sobre las causas
       propias del bucle genérico. Cero igualdades estrictas en riesgo.
    3. **Colisiones**: `comboIdentityKey` de la tupla neutral (`["caliente_clasico","pollo","arroz",
       null,null,null,"guisado"]`) verificado contra los 241 platos reales (`dishes.json`) — sin
       colisión.
    - Resolución (ratificada, cero igualdades estrictas encontradas → nada que subir): la resolución
      de composición se envuelve en captura DENTRO de `frequencies.js` únicamente (el resolver no se
      toca); un `id` no resoluble ("origen indeterminado", único mensaje capturado — cualquier OTRO
      error del resolver se re-lanza sin capturar, un bug real de catálogo no se enmascara) se trata
      como la vista neutral verificada arriba. Confirmado en runtime: los 417 tests pre-existentes de
      `src/engine2` siguieron VERDES sin modificar ni un test tras integrar el paso 4.
  - **Implementación**: `src/engine2/walk/frequencies.js` (módulo nuevo). `resolveFrequencyVista`
    (captura tolerante, ver arriba), `satisfaceVerdura` (lee `estado` directo, nunca invoca
    `ejesVerdura`), `createFrequencyState`/`registerConsumption`/`initFrequencyState` (estado
    recomputable: contadores, días de incremento por campo, días con verdura), `chooseFrequencyLevel`
    (núcleo puro de la cascada, `getVista` inyectable para tests — mismo patrón que
    `filterSurvivors`/D-023). `runWalk.js`: `initFrequencyState(p1aSlots)` tras calcular `usedIds`;
    `registerConsumption` tras la colocación del capricho Y tras cada selección genérica;
    `chooseFrequencyLevel` entre `candidatesB` (fin de B) y la selección final — el RNG solo ve
    `candidatesFinal` (el nivel). `weeklyTargets.js`: valores actualizados a `{pescado:3,legumbre:3,
    verduraDiaria:1}`, docstring corregido (ya no "sin consumidor": paso 4 es su primer consumidor).
- Evidencia:
  - Falsables demostrados ROJO→revert→VERDE con mutación deliberada sobre el módulo real en
    construcción (`sha256sum` de `frequencies.js`/`runWalk.js`/`weeklyTargets.js` idéntico
    antes/después de CADA ciclo — `1c50003f...`/`a9b05466...`/`744d43e1...`):
    f1+f3 (ignorar `nivel`, RNG sobre `candidatesB` completo en `runWalk.js` → el neutro sin target
    ni verdura gana en el fixture real de `runWalk.frequencies.test.js`); f2 (fallback devuelve
    `nivel:[]` en vez de `candidatesB` → cae la aserción de conjunto completo); f4 (orden
    `['pescado','legumbre']` invertido → legumbre deja de atenderse primero, 2 tests caen); f5
    (`vedado=false` siempre → ambas vías de incremento, sobra/ancla Y selección propia, dejan de
    vedar el día siguiente); f7 (sub-regla de verdura desactivada → legumbre gana en vez de verdura
    pese a evaluarse primero por asiento); f8 (`ejesVerdura(vista)` en vez de leer `estado` → lanza
    literalmente sobre `'desconocida'`, 2 tests caen con el mismo mensaje que el resolver real); f9
    (`initFrequencyState` deduplica por `dishId`, "cocinado" en vez de "consumo" → 3 incrementos
    esperados bajan a 1); f10 (`weeklyTargets.js` revertido a `{pescado:2,legumbre:2}` → tripwire
    literal cae). Las 8 mutaciones revertidas una por una; checksums idénticos tras cada reversión.
  - Suite dirigida: `npx vitest run src/engine2` → 34 archivos / 447 tests VERDE (417 base + 24 en
    `frequencies.test.js` + 5 en `runWalk.frequencies.test.js` + 1 tripwire en `weeklyTargets.test.js`).
    Suite completa: `npx vitest run` → 62 archivos / 688 tests VERDE. Tripwires (`-t "tripwire"`) → 6
    archivos / 35 tests VERDE. `eslint` sobre los 6 archivos tocados/creados → 0 problemas.
  - `git diff --stat origin/main -- src/engine src/engine2/dishes src/engine2/memory
    src/engine2/skeleton src/engine2/walk/expandWeekArc.js src/engine2/walk/vetoes.js scripts` →
    vacío (resolver, F3, ancla/veto del walk, motor viejo, scripts intactos — ninguna ruta prohibida
    tocada). `sha256sum scripts/phaseB2/output/dishes.json` idéntico (`a8fe0abb...`).
  - Grep manual de `score|rank(ing)?|top-?N` sobre `frequencies.js` → limpio (confirmado también por
    el tripwire automático `tripwire-no-score.test.js`, que escanea `src/engine2/` recursivo sin lista
    manual); grep de imports `.../engine/` o `.../eval/` sobre `frequencies.js`/`runWalk.js` → limpio.
  - Fixtures reales localizadas dinámicamente (nunca ids hardcodeados) vía `loadCatalog()` +
    `resolveDishComposition`: 18 platos `proteinType==='legumbre'` con `momento` incluye `'comida'`;
    plato neutro sin verdura (`["pasta","huevo","pasta",null,null,"ajillo","revuelto"]`) — único
    hallado en el catálogo real sin ejes de verdura. Verificado por barrido: NINGÚN plato real de
    legumbre/pescado carece de verdura — los tests de la veda a nivel de mecanismo puro (f5) usan
    vistas sintéticas para aislar el layer semanal de la sub-regla de verdura; el nivel de
    integración (f3/f12) usa el catálogo real aceptando que la narración puede ser
    `frecuencia_verdura_diaria` en vez de `frecuencia_semanal_atendida` cuando ambas coinciden — la
    propiedad probada (RNG restringido al nivel, narrabilidad) es válida en cualquiera de los dos
    casos.
  - Cero aserciones preexistentes tocadas (v1-v14 de `runWalk.test.js`, todo `expandWeekArc.test.js`,
    todo `buildWeekArc.test.js`/`buildWeekArc.vetoAncla.test.js`, `vetoes.test.js`) — confirmado por
    la suite verde sin modificar ni un `expect` de sesiones anteriores.
- Decide: Javi (ratificación de sesión 2026-07-07, ejecutada en `feature/f4-p2b-ii-frecuencias`
  sobre `main` post-D-023).
- **Addendum (mismo PR, previo a autorización de push) — ratificación POST-HOC CON ENMIENDAS de la
  tolerancia a ids irresolubles (asiento previo: captura por regex de mensaje)**:
  1. **Discriminación por tipo, no por mensaje**: `compositionResolver.js` gana
     `export class UnresolvableOriginError extends Error {}` — AÑADIDO DE SUPERFICIE, sin cambio de
     semántica: el único punto de lanzamiento del caso "origen indeterminado"
     (`resolveDishComposition`, antes `new Error(...)`) pasa a `new UnresolvableOriginError(...)`,
     mismo mensaje, misma condición. Verificado que ningún test de `compositionResolver.test.js`
     dependía del tipo genérico (`r1` solo hace `.toThrow(/id_inventado_sin_mapeo_alguno/)`, regex
     de mensaje). `frequencies.js` (`resolveFrequencyVista`) discrimina ahora por
     `instanceof UnresolvableOriginError`, no por `/origen indeterminado/.test(err.message)`.
  2. **Narración de la neutralización**: `createFrequencyState` gana `idsIrresolubles: new Set()`;
     `resolveFrequencyVista(dish, onIrresoluble)` invoca el callback una vez por sustitución;
     `registerConsumption`/`chooseFrequencyLevel` sin `getVista` explícito construyen su propio
     resolver por defecto atado a `state.idsIrresolubles`. `runWalk.js`, al final del walk (una vez,
     no por hueco): si `freqState.idsIrresolubles.size > 0`, una entrada `evento:true`,
     `causa:'paso4_ids_irresolubles'`, evidencia con conteo + ids ordenados. Verificado (`runWalk.
     frequencies.test.js`, describe "v16"): catálogo 100% sintético (patrón v6-v13) produce
     EXACTAMENTE 1 entrada de este tipo citando los ids sintéticos; catálogo real produce 0. Cero
     test preexistente afectado — confirmado con la suite completa VERDE (690 tests) y
     específicamente: la entrada es `evento:true` (fuera de `rellenos`, no toca `toHaveLength(14)` de
     v1/v11), causa distinta de toda causa preexistente (sin colisión con `.find` por causa), sin
     `day`/`momento` (no colisiona con búsquedas por día). El punto 2 de la verificación de Fase 0
     (`.toContain` tolerante a texto añadido) sigue cubriendo esto: la nueva entrada es aditiva, no
     reescribe ninguna evidencia existente.
  3. **Riesgo nombrado + invariante compensatorio**: la tolerancia (capturar `UnresolvableOriginError`
     y sustituir vista neutral) tiene un riesgo real: un `id` CORRUPTO en el catálogo real (typo,
     entrada mal generada) atravesaría el paso 4 como neutral — sin cobertura de target ni verdura —
     EN SILENCIO si no fuera por el punto 2. Invariante compensatorio citado: D-021 verificó en
     runtime *"241 platos, 178 resuelven como tupla... 63 hacen join limpio... 0 platos sin origen
     determinable (`neither: 0`)"* — el catálogo real de HOY no tiene ids corruptos, por eso los 417
     tests base + todos los de esta sesión sobre catálogo real (`loadCatalog()`) producen CERO
     entradas `paso4_ids_irresolubles` (verificado, punto 2 de este addendum). Si el catálogo
     cambiara y se colara un id corrupto, la entrada narrada del punto 2 ES la alarma — deja de ser
     silencio. La tolerancia es, por tanto, aceptable HOY (protege tests, no oculta nada del catálogo
     real) pero condicionada a que D-021 siga siendo cierto; si `neither` dejara de ser 0, este
     addendum deja de sostenerse y requiere revisión.
  4. **Falsables faltantes en el reporte anterior — f6 y f12, mutación dirty→red real sobre el módulo
     (ausentes en la primera pasada; corregido aquí)**:
     f6 (`frequencies.js`: condición de verdura mutada a
     `!diasConVerdura.has(day) && !diasConVerdura.has(diaAnterior(day))` — veda errónea aplicada a
     verdura — el test "Lunes y Martes... se atiende en AMBOS días" cae: Martes pasa de
     `frecuencia_verdura_diaria` a `frecuencia_corta_sin_candidato`); f12 (`frequencies.js`: ambas
     plantillas de evidencia mutadas para omitir `"descartados a nivel inferior: [...]"` — el test de
     `runWalk.frequencies.test.js` que verifica `.toMatch(/descartados a nivel inferior/)` cae,
     evidencia recibida sin esa cláusula). Ambas revertidas; `sha256sum` de `frequencies.js`
     idéntico tras cada reversión (verificado junto con las 8 mutaciones previas + esta ronda: 3
     mutaciones nuevas — narración, f6, f12 — 11 en total para esta componente).
  5. **Delta de tripwires 5/34 → 6/35, explicado**: NO es un tripwire constitucional nuevo. Causa:
     el describe de `weeklyTargets.test.js` para f10 se nombró *"...tripwire de política..."* — la
     palabra "tripwire" en el NOMBRE del test coincidió con el filtro `-t "tripwire"` que el ritual
     usa para correr los 4 guardianes de CI (`tripwire-no-score`, `tripwire-eval-isolation`,
     `tripwire-engine2-engine-isolation`, `tripwire-platetype-enum`) — vitest filtra por substring de
     nombre de test/describe, no por archivo. Ningún guardián nuevo se añadió. Corregido: renombrado
     a *"guardarrail de política"* (comentario explícito en el archivo citando por qué se evita la
     palabra) — el conteo vuelve a 5 archivos / 34 tests tras el rename, verificado.
  - Suite tras el addendum completo: `npx vitest run` → 62 archivos / 690 tests VERDE (688 + 2 de
    "v16: narración de neutralización"). `-t "tripwire"` → 5 archivos / 34 tests VERDE (delta
    explicado y corregido, punto 5). `eslint` sobre los 6 archivos tocados → 0 problemas.
  - Regla de proceso ratificada por Javi, efectiva desde ahora (no solo para esta sesión):
    **"Verificación limpia no autoriza implementación."** Un análisis que confirma "cero efecto" es
    INPUT para que Javi autorice, nunca sustituto de esa autorización explícita. Guardado como
    memoria de feedback para sesiones futuras.

Ampliación — [2026-11-25] La guarnición de legumbre cuenta como legumbre (pasos 4 y 5 de la legumbre como guarnición; D-119)
Decide: Javi (plan aprobado el 2026-11-23). Commit: `e80d3dd`, rama `motor/i0-banco-cantidades`.
Decisión:
- Una comida con guarnición de legumbre es consumo de legumbre para el paso 4: sube el contador semanal de legumbre y marca el día, igual que `registerConsumption` con un plato de legumbre (`decidirGuarnicion`, `src/engine2/walk/guarnicion.js`). Así, los huecos siguientes ven la semana menos corta de legumbre y el suelo de D-024 no pide además un plato de legumbre.
- Además del suelo de D-024, la semana tiene un tope de 3 legumbres (guarniciones y platos de legumbre juntos) y un suelo de 2 que solo pone la guarnición, desde el jueves (D-119.5). El tope saca los platos de legumbre del pool cuando ya hay 3; si no queda otro candidato, no se aplica y se dice en el log.
- Con D-116 y D-117 apagadas (D-116.12) el paso 4 vuelve a ser el de este asiento, sin el sorteo de días de D-117.
- El recordatorio de subir la legumbre a 4 (AESAN) sigue abierto.

## D-025 — [2026-07-07] Contrato del adaptador humanScore (F4-P2c): criterio de
  satisfacción de D-020 vía medición parcial tipificada
- Decisión. D-020 queda satisfecho midiendo lo medible hoy, sin esperar
  desbloqueos que el diagnóstico D0 demostró inexistentes: la asimetría
  de tupla es permanente por diseño (D-021, freeform sin tupla), y
  ninguna anotación pendiente de la sesión editorial alimenta
  submétricas actuales.
- Contrato de reporte. El adaptador produce, por cada submétrica, la
  terna obligatoria valor / cobertura / estado, con motivo cuando el
  estado no es `completa`. `estado` clasifica la observabilidad de la
  métrica en engine2, no el resultado de la ejecución: un
  `no_observable` nunca es interpretable como error. La cobertura sola
  no discrimina — un 0/14 por limitación estructural y un 0/14 por
  fallo de ejecución serían indistinguibles sin el estado. El estado
  hace auditable la ausencia, no solo visible.
- Enum de estado: {completa, parcial, no_observable, needs_history,
  needs_engine2}. Los dos últimos reutilizan el vocabulario
  preexistente de humanScore.js para las categorías que ya describía,
  evitando sinónimos nuevos para estados ya nombrados.
- Vocabulario de ausencia (dos categorías, con nombre propio):
  - derivable_parcial: existe información relacionada pero incompleta.
    Hoy: vocabulario de tupla (tmpl/S/cookM/C), recuperable solo para
    origen scaffold vía resolveDishComposition → repeticionSalsa,
    repeticionTecnica, platoCuchara, lado-plato de
    continuidadEntrenoHidrato.
  - no_observable: engine2 no contiene ningún dato equivalente, ni
    derivable → effectiveMood (domingoReconfortante),
    metadata.facilidad (diaFacilTrasElaborado).
- Racional del vocabulario: evita que en el futuro se intente "subir
  la cobertura" de una métrica de la segunda categoría — no hay dato
  del que derivar. Análogo al escopado de precedencias: la limitación
  queda declarada, no implícita.
- Ubicación: scripts/ (subdirectorio de fase). El adaptador es
  instrumento de evaluación, no pieza del motor: pertenece al tooling,
  no al runtime. Precedente: F2 (scripts/phaseB1/). No importa
  src/eval/**: el instrumento evalúa el contrato de engine2 sin
  depender de las asunciones estructurales del instrumento legacy.
- Deuda registrada (baja prioridad, fuera de este PR): no existe
  actualmente un control automático que impida importar el adaptador
  desde el motor.
- Alcance de comparación: el baseline legacy (post-Fase-1, commit
  3799dc1) nunca midió meals freeform (fixtures con freeFormPool: [],
  isLegibleMeal excluye freeform). Toda comparación engine2↔baseline
  debe reportar cobertura junto al valor; los denominadores diferirán
  estructuralmente (engine2: 14 huecos fijos, sin
  desayuno/almuerzo/merienda).
- Decide: Javi (ratificación POST-HOC CON ENMIENDAS de sesión 2026-07-07, mismo PR/rama).

## D-026 — [2026-07-07] D-020 queda satisfecho: medición comparativa ejecutada (F4-P2c-D2)
- Decisión/Hallazgo: D-020 queda satisfecho. La medición comparativa
  engine2 vs baseline legacy, bajo el contrato de terna de D-025, se
  ejecutó sobre las 9 fixtures del baseline aprobado
  (`src/engine/tests/baselineFixtures.js`) mediante la estrategia de
  comparación E1 (ratificada por Javi, sesión 2026-07-07): por cada
  fixture legacy se construyó la entrada engine2 análoga donde el
  concepto existe (`trainingDays`, `intolerances`); el resto del
  profile legacy (`goal`, `weight`, `activity`, `hambre`,
  `experiencia`) se declaró SIN_TRADUCCION, sin aproximaciones
  forzadas.
- Artefacto: `scripts/phaseP2c/output/comparacion-D2.{json,md}`,
  introducido en el commit `02c30c77e8dc082e4f9d11c7226e5344dd9a3ef9`
  (junto con `scripts/phaseP2c/compareD2.js` y
  `scripts/phaseP2c/compareD2.test.js`).
- Contrato de reporte: el de D-025 (terna valor/cobertura/estado por
  submétrica). No se re-narra aquí; este asiento cita, no repite.
- Controles falsables verificados en `compareD2.test.js`:
  reproducibilidad por seed (misma seed → mismo artefacto; seed
  mutada → artefacto distinto), honestidad de presentación
  (no_observable/needs_history/needs_engine2 nunca lleva valor
  numérico engine2, ni siquiera 0), y sha256 de
  `humanScoreAdapter.js` sin cambios respecto a D1.
- Fuera de alcance de este PR (por instrucción explícita, sin roadmap
  vigente en el repo — ver Fork F1, sesión P2c-D2): la deuda de
  control automático que impida importar el adaptador desde el motor
  ya quedó registrada en D-025 y no se duplica aquí.
- Decide: Javi.

## D-027 — [2026-07-07] Cierre del gate F4: comparabilidad de métricas parciales en D2
- Decisión/Hallazgo: Las submetricas con estado `parcial` solo son
  comparables entre engine2 y la fixture legacy correspondiente
  (comparación vertical). No son comparables transversalmente entre
  fixtures: la cobertura depende de la combinación seed × legibilidad del
  plan generado. Adicionalmente, toda fixture cuyo único diferenciador
  legacy sea un campo SIN_TRADUCCION (goal, hambre, experiencia, weight,
  activity) es, del lado engine2, otra realización del mismo espacio de
  generación que su fixture base — cualquier comparación entre ambas
  mediría varianza de seed, no el efecto del campo. Alcance: catálogo y
  fixtures actuales de D2.
- Evidencia: comparacion-D2.{md,json} (HEAD a62c935); lectura
  interpretativa en scripts/phaseP2c/output/insumo-cierre-F4.md.
- Decide: Javi.

## D-028 — [2026-07-08] Contrato de consumo de composición confirmada + secuencia de la cadena editorial (enmienda a D-021)
- Decisión/Hallazgo: se fija el contrato que gobierna cómo el motor consume gluten/lactosa/verdura
  cuando existe confirmación humana del cocinero, y se corrige el orden de trabajo de la cadena
  editorial. Nace de un D0 read-only (EDITORIAL-D0) que demostró que el material de anotación
  existente (Anotacion_cocinero_242_v4.xlsx) no tiene consumidor en el motor: aunque el cocinero
  anote alérgenos, ninguna ruta de código los persiste, y compositionResolver fija "desconocida"
  incondicional para scaffold. Recoger confirmaciones sin consumidor es coste humano al vacío.

  PRINCIPIO DE SECUENCIA (registro como invariante de la fase editorial):
  la cadena correcta es contrato de consumo -> generador reproducible -> sesión editorial ->
  ingesta -> motor. El trabajo humano de anotación NO se solicita hasta que existe un contrato
  que define qué campos se consumen, cómo se representan y qué garantías exige. Unifica dos
  principios previos: "dato confirmado entra al motor solo con consumidor definido" +
  "verificar, nunca deducir procedencia". Corolario: un XLSX no es una fuente; una fuente es
  reproducible desde un generador conocido; una discrepancia de procedencia no se resuelve
  adoptando el artefacto.

  CONTRATO DE COMPOSICIÓN (gluten, lactosa, verdura):

  1. Tres estados con precedencia estricta: confirmada > derivada > desconocida. La confirmación
     es una capa que cubre la derivación donde existe; la derivación de D-021 NO se deroga, sigue
     siendo el defecto. Esto es una ENMIENDA a D-021: se admite un tercer origen (confirmado) con
     precedencia sobre el derivado. La composición sigue sin almacenarse como campo del dish; lo
     que se almacena es la confirmación, aparte.

  2. Valor efectivo vs. traza: el resolver expone valorEfectivo + origen (confirmada|derivada|
     desconocida) + valorDerivado (presente solo si hubo derivación sobreescrita por confirmación).
     Propósito: hacer detectable por barrido el caso confirmado != derivado — la señal de
     divergencia que habría cazado la discrepancia D-1 de las 6 anclas antes de producción.

  3. Asimetría scaffold/freeform declarada como parte del contrato, no detalle de implementación:
     - gluten:  scaffold=desconocida (SE ANOTA) | freeform=derivada (conocida)
     - lactosa: scaffold=desconocida (SE ANOTA) | freeform=derivada (conocida)
     - verdura: scaffold=derivada (slot V)      | freeform=desconocida (SE ANOTA)
     El cuaderno NO pide el lado ya derivado (sería trabajo redundante). Excepción por iniciativa
     del cocinero: el contrato admite una confirmación que corrija un derivado que el cocinero
     considere erróneo, pero el cuaderno no lo solicita. El lado derivado se MUESTRA en modo
     lectura (bloqueado) junto a la celda activa, para que el cocinero vea el punto de partida sin
     abrir otro fichero.

  4. Almacén lateral, no campo del esquema: las confirmaciones viven en
     dishCompositionConfirmations.json (nombre que describe el dato — colección de confirmaciones
     sobre composición — no su efecto). Estructura: { "version": 1, "confirmed": { "<dishId>":
     { "gluten": {valor, por, fecha}, ... } } }. Solo aparecen campos efectivamente confirmados;
     ausencia = cae a derivada/desconocida. Razón: la confirmación editorial no describe el plato,
     describe nuestro conocimiento del plato — es metadato, no dato estructural. dishes.json
     conserva sus 10 REQUIRED_FIELDS intactos; validateDish, schema.js y el tripwire de esquema no
     se tocan; snapshots antiguos no se rompen. La regla "el esquema crece por demanda" se respeta
     sin hacer crecer el esquema: el consumidor demandado se satisface con tabla lateral.

  5. Comportamiento del resolver (sin fijar firma — eso es implementación): el resolver consulta
     opcionalmente el almacén de confirmaciones antes de aplicar la derivación estructural. Sin
     almacén, se comporta byte a byte como hoy (garantía de no-regresión, testeable dirty->red).

  INVARIANTE DE CUSTODIA EDITORIAL: al almacén de confirmaciones solo entra dato con confirmación
  humana explícita (ya anotado=sí AND por no vacío). Ninguna propuesta heurística, ningún
  pre-relleno, ninguna derivación cruza a la capa confirmada. La derivación vive en el resolver;
  la confirmación vive en el lateral; nunca se copia una en la otra. Testeable: control que
  intenta ingerir una fila "ya anotado=no" y verifica rechazo.

  FRONTERAS (lo que este contrato NO decide): no fija la representación interna de un eje de
  verdura (sub-contrato posterior); no rescata congelable/proteinType/glutenFreeAdaptable ni los
  demás tags huérfanos del scaffold (D-4 del D0) — siguen sin consumidor y fuera; es contrato de
  composición-para-consumo, no un rescate general de tags.

- Evidencia: EDITORIAL-D0 read-only, ritual verificado (HEAD==origin/main==bace88a, 0 archivos
  tocados). Hallazgos citados en vivo: la sesión editorial no tiene consumidor
  (importAnotacion.js:23-26 descarta gluten/lactosa "fuera de contrato — no se promueven";
  compositionResolver.js:168-169/194 fija desconocida incondicional para scaffold/freeform);
  esquema hoy = 10 REQUIRED_FIELDS (schema.js:33-44), composición nunca almacenada
  (compositionResolver.js:1-5, ratificado en D-021); asimetría verificada en vivo sobre el
  catálogo real (hash a8fe0abb…): gluten/lactosa desconocida=178 scaffold, verdura desconocida=63
  freeform; el v4 no tiene columna verdura (D-2 del D0); procedencia del v4 no reproducible desde
  el exportCocinero.js del árbol (D-1/D-5 del D0: nombre sin _v4, 18 vs 17 columnas, anotado_por
  y "reglas cocinero v3" ausentes en todo el repo, PREVIOUS_ANNOTATIONS divergente de xlsx y de
  dishes.json). Contrato ratificado punto por punto: §1 coexistencia, §2 asimetría, §3 lateral,
  §4 sin firma, §5 invariante, más cuatro ajustes (valorEfectivo/traza; derivados en lectura;
  renombre a dishCompositionConfirmations.json; campo version).
- Decide: Javi.
## D-029 — [2026-07-08] Vocabulario cerrado de verdura y criterio de clasificación de dominio
- Decisión/Hallazgo: se asienta el vocabulario canónico de ejes de verdura
  definido en verduraVocabulary.json (versión 1) y el criterio de dominio que lo
  gobierna, ratificado por consulta al cocinero (experto de dominio) e
  implementado en el eslabón 4 de D-028 (PR fase-editorial-d3-ingesta). Este
  asiento registra decisiones YA consolidadas por implementación y validación;
  no introduce interpretación nueva.

  CRITERIO DE DOMINIO (regirá casos futuros de clasificación):
  - Función culinaria en el plato por encima de la naturaleza botánica.
  - Coherencia entre ingredientes análogos por encima de la precisión individual:
    ingredientes con la misma función culinaria se clasifican igual.
  - Los ejes del vocabulario son CONVENCIONES LÉXICAS de este proyecto, NO
    afirmaciones botánicas. Que un token pertenezca al vocabulario de verdura
    significa "en este proyecto este token se clasifica como eje de verdura",
    no una aseveración sobre su naturaleza botánica.
  - Cuando un mismo token puede desempeñar más de un papel culinario y el
    vocabulario no distingue esos roles, se clasifica según el papel culinario
    que se adopta como convención para este proyecto.

  VOCABULARIO: el conjunto vigente es el contenido de verduraVocabulary.json
  (versión 1). El fichero es la fuente canónica; este asiento fija el criterio y
  las causas, no la enumeración.

  CASOS FRONTERA QUE MOTIVARON EL CRITERIO (los nombres son ejemplos
  ilustrativos del tipo de caso, no parte de la norma; el conjunto vigente vive
  en verduraVocabulary.json):
  - Función culinaria por encima de la botánica — un token cuya naturaleza
    botánica difiere de su uso culinario dominante (ej.: maíz cuando se emplea
    como grano dulce en ensalada/salteado, botánicamente cereal): se clasifica
    por función, y la Leyenda instruye sobre la forma que NO cuenta (ej.: el
    mismo token como harina o tortilla).
  - Coherencia entre análogos — un ingrediente análogo a otro ya presente en el
    vocabulario (ej.: edamame respecto a los guisantes, ambos legumbre fresca de
    vaina con la misma función): entra por coherencia entre análogos.
  - Eje propio — un ingrediente con perfil y papel en plato propios, distinto de
    cualquier hortaliza (ej.: setas, hongo con perfil umami, a menudo sustituto
    de proteína): eje propio, separado del eje hortícola más cercano (ej.:
    champiñones queda como eje distinto).
  - Exclusión por dominio — ingredientes que aportan sabor/acidez en dosis
    pequeñas y no son componente hortícola del plato (ejs.: aceitunas
    —condimento—, pepinillos —encurtido—, chile/guindilla —picante—): fuera del
    vocabulario v1 por criterio de dominio. Un plato cuya única "verdura" sea uno
    de estos se confirma como [] (sin verdura).
  - Colapso a un eje existente — una mezcla comercial de hojas (ej.: mezclum):
    no es eje propio en v1; colapsa por instrucción de Leyenda hacia el eje de
    hoja más cercano (ej.: lechuga), documentando que representa el concepto
    "hojas de ensalada".

  VERSIONADO Y CRECIMIENTO: verduraVocabulary.json lleva { "version": 1, ... };
  version !== 1 -> throw al cargar (misma regla C3 que el lateral de D-028). El
  vocabulario crece por PR de datos ratificado, nunca por anticipación. La
  asimetría de coste es intencional: ampliar es barato (el código nuevo rechaza
  -> se añade el eje -> re-ingesta sobre lateral aún vacío), encoger o re-mapear
  es caro (tocaría confirmaciones ya custodiadas). Por eso las decisiones "fuera
  del v1" son revisables por evidencia futura, no inmutables.

  DEUDAS REGISTRADAS (no resueltas aquí):
  - Mezcla de hojas: posible separación futura en un eje de "hojas de ensalada"
    distinto del eje de lechuga (v2 del vocabulario).
  - Token de doble rol: el vocabulario léxico plano no expresa el papel
    culinario; la clasificación por papel-convención basta mientras un uso
    predomine. Si un token pasa a tener dos usos co-dominantes, la aproximación
    deja de bastar y requeriría decisión arquitectónica (ejes con rol, o canon
    por-plato). Trigger de revisión: alta de platos que introduzcan un token en
    un papel culinario no contemplado por su clasificación actual.

- Evidencia:
  DOMINIO — consulta al cocinero (experto de dominio) sobre los casos frontera;
  criterio adoptado: función culinaria sobre botánica, coherencia entre análogos,
  ejes como convención léxica del proyecto. Las decisiones de inclusión,
  exclusión y colapso recogidas arriba son las respuestas del experto ratificadas
  por Javi.
  IMPLEMENTACIÓN — verduraVocabulary.json y verduraVocabulary.js creados en el
  commit 6c68d5c (PR #22, merge 3e76b16); criterio de dominio documentado en la
  cabecera de verduraVocabulary.js; version !== 1 -> throw. Consumido por la
  ingesta con validación estricta (importCuadernoV5.js: código fuera del canon ->
  VerduraVocabularyError; [] aceptado como "sin verdura confirmado" distinguible
  de ausencia).
- Decide: Javi.

## D-030 — [2026-07-13] Reconstrucción documental de la cadena editorial (EDITORIAL-D0..D6)

RECONSTRUCCIÓN, fecha 2026-07-09. Este asiento se escribe hoy sobre hechos
verificados en git; NO preserva el rationale del momento de cada decisión.
Fuente del diagnóstico: docs/auditoria-registro-2026-07-09.md.

  Mapa de los siete eslabones de la cadena editorial, cada uno con lo que
  produjo y su merge:
  - EDITORIAL-D0: diagnóstico read-only. Sin PR ni commit propio — es
    diagnóstico, no cambio. Su prosa quedó recogida en D-028
    (DECISIONS.md:1163-1225 de este mismo archivo).
  - EDITORIAL-D1: contrato de consumo de composición confirmada. PR #20,
    merge a9c0c06364a2c48d1e5fdf82bc0f391c9436f6b3 — produjo la entrada D-028.
  - EDITORIAL-D2: generador reproducible del cuaderno de anotación v5. PR #21,
    merge 35169c7d4c66da451a9c8e6705e76e0cd137e1a3 — creó
    scripts/phaseB2/exportCuadernoV5.js (D-028 lo describía sin nombrarlo;
    nombrarlo explícitamente es un hallazgo del informe de PR-1,
    docs/auditoria-registro-2026-07-09.md).
  - EDITORIAL-D3: ingesta del cuaderno hacia el almacén lateral, más el
    vocabulario cerrado de verdura. PR #22, merge
    3e76b162919b55fb39b51c76508f6ca87762cf27 — creó
    scripts/phaseB2/importCuadernoV5.js y verduraVocabulary.{js,json}.
  - EDITORIAL-D4: vocabulario cerrado de verdura y criterio de clasificación
    de dominio. PR #23, merge 70cd8ceb9992f7f4dfb0d726962559c126c86c6a —
    produjo la entrada D-029.
  - EDITORIAL-D5: sesión editorial humana con el cocinero. Sin commit por
    naturaleza — es sesión humana, no cambio de código. Confirmada
    factualmente por el propietario. Sin huella directa propia: la huella de
    D5 es la misma que la de D6, las 419 confirmaciones que D6 ingirió.
  - EDITORIAL-D6: ingesta real de las confirmaciones producidas en D5. PR #24,
    merge 2bb31c4a7a325e40855ab92bb14aa406e0806e03 — ingesta real de 419
    campos confirmados (241 platos) hacia
    scripts/phaseB2/output/dishCompositionConfirmations.json.

  Este asiento no clasifica ni deroga nada. Es un mapa, no un juicio.

- Evidencia: hashes de merge re-verificados en vivo (`git show <hash> --stat`)
  contra el estado real del repositorio en el momento de escribir este
  asiento; docs/auditoria-registro-2026-07-09.md (informe de PR-1, fuente del
  diagnóstico y del hallazgo de D2).
- Decide: Javi.

## D-031 — [2026-07-13] La ingesta real materializa "confirmado entra al motor"

RECONSTRUCCIÓN, fecha 2026-07-09. Este asiento se escribe hoy sobre hechos
verificados en git; NO preserva el rationale del momento de cada decisión.
Fuente del diagnóstico: docs/auditoria-registro-2026-07-09.md.

  Entrada separada de D-030 porque su objeto no es un eslabón más de la
  cadena, sino el principio que la cadena existía para hacer verdadero: los
  datos confirmados por el cocinero entran al motor; las propuestas
  editoriales nunca.

  Hito: PR #24, merge 2bb31c4a7a325e40855ab92bb14aa406e0806e03 — 419 campos
  confirmados (241 platos) ingeridos vía scripts/phaseB2/importCuadernoV5.js
  hacia el almacén lateral (scripts/phaseB2/output/dishCompositionConfirmations.json).

  PUNTO DE MATERIALIZACIÓN EN CÓDIGO (lo que hace de esto un principio y no
  un fichero): src/engine2/dishes/compositionResolver.js:247 lee el
  confirmado por dishId (`fuenteEditorial?.confirmed?.[dishId]`);
  :253-256 construyen cada campo de composición (containsGluten,
  containsLactosa, verdura) pasando el valor confirmado a
  buildCampoComposicion junto al valor derivado. buildCampoComposicion
  (líneas 185-194) da precedencia al confirmado sobre el derivado: si hay
  confirmado, origen='confirmada' y ese es el valorEfectivo, exista o no
  derivación; solo cuando no hay confirmado se usa el derivado. El hito no es
  "existe un JSON con datos" sino "el confirmado gana al derivado en la
  construcción de cada campo de composición".

  CONSECUENCIA REGISTRADA, NO DECIDIDA: la condición temporal que sostenía la
  congelación de exportCocinero.js — "coexiste con este generador sin
  tocarse" hasta que la cadena legacy muriera "en el PR de ingesta, eslabón 4
  de D-028" (comentario en scripts/phaseB2/exportCuadernoV5.js:9-19) — venció
  con este hito. La decisión sobre el futuro de la cadena legacy
  (exportCocinero.js + importAnotacion.js + runImportAnotacion.js + el
  v4.xlsx) queda para roadmap. No se decide aquí.

- Evidencia: PR #24, merge 2bb31c4a7a325e40855ab92bb14aa406e0806e03, re-
  verificado en vivo (`git show 2bb31c4 --stat`; conteos en
  scripts/phaseB2/output/ingestaReport.json: gluten 178 + lactosa 178 +
  verdura 63 = 419); src/engine2/dishes/compositionResolver.js:185-194,247,253-256
  leído en vivo; scripts/phaseB2/exportCuadernoV5.js:9-19 leído en vivo.
- Decide: Javi.

## D-032 — [2026-07-13] evaluateVetoFromVista como consumidor puro de valorEfectivo (F-V1→A1)

Decisión (fork F-V1, opción A1, ratificada 2026-07-13):
`evaluateVetoFromVista` (src/engine2/walk/vetoes.js) pasa a ser un
consumidor puro de `valorEfectivo`. No ramifica por `origen`. El throw
sobre `origen="confirmada"` (vetoes.js:65-68 al HEAD a0d95c0) se retira
porque la decisión que custodiaba ya no está pendiente: la precedencia
entre confirmada, derivada y desconocida es responsabilidad exclusiva de
`buildCampoComposicion` (compositionResolver.js:185-194 al mismo HEAD),
aguas arriba del veto, conforme al contrato D-028 §2.

Consecuencia de dominio: un plato con `gluten=false` confirmado por el
cocinero sobrevive al veto de un intolerante al gluten; con `gluten=true`
confirmado, es vetado con motivo "valor". El eje lactosa se comporta de
forma simétrica. La ausencia de valor mantiene el comportamiento vigente
(veto con motivo "desconocida") — no se decide aquí, ya estaba en código.

Causa en el momento de la decisión: el reconocimiento R-0 (2026-07-13,
sobre HEAD a0d95c0) verificó que el veto ya consume la vista con
precedencia resuelta (evaluateVetoFromVista recibe el resultado de
resolveDishComposition, vetoes.js:93) y que el camino confirmada es
estructuralmente inalcanzable en producción sin el cableado de
fuenteEditorial (tripwire de aridad en
src/engine2/dishes/tests/s2-fuenteEditorial-callsites.test.js:156-169).
Mantener una rama por origen en el consumidor reintroduciría lógica de
precedencia fuera de su función de custodia.

Fuera de alcance de esta decisión: (1) el cableado de
dishCompositionConfirmations.json a call-sites de producción — concern
separado, PR posterior; (2) el eje verdura, que no participa del veto
(FIELD_TO_COMPOSITION_KEY, vetoes.js:35-38) y pertenece al throw
`satisfaceVerdura`; (3) cualquier cambio al tratamiento de vistas
derivadas, que es comportamiento vigente.

Precondición registrada para el PR de código (PR-3): verificar y citar
cómo `buildCampoComposicion` puebla `valorEfectivo` para cada origen
(confirmada y derivada) antes de fijar criterios de aceptación, de modo
que estos descansen sobre comportamiento observado y no sobre suposición
implícita.

Referencias: D-028 §2 (contrato {origen, valorEfectivo?, valorDerivado?}),
D-023 (anclas), informe R-0 de 2026-07-13.

## D-033 — satisfaceVerdura: confirmada cuenta como conocida (F-SV1→A, F-SV2→A2) [2026-07-13]

**Contexto.** Segundo throw de S3 (frontera arquitectónica declarada
en EDITORIAL-S2, Fork D.2). `satisfaceVerdura` (src/engine2/walk/
frequencies.js) lanzaba ante `origen === 'confirmada'` porque el
predicado se escribió en el mundo de dos estados, donde
`origen === 'derivada'` significaba "conocida". Tras D-028 §2,
"conocida" tiene dos formas: derivada y confirmada.

**Hechos verificados en R-0 (HEAD 64bdc6e, 801/801):**
- El predicado actual es `origen === 'derivada' &&
  valorEfectivo.length > 0`. `origen` es portante, no accesorio:
  `desconocida` no trae `valorEfectivo` (compositionResolver.js:193),
  por lo que alguna guarda sobre origen debe sobrevivir (disciplina
  f8: nunca leer el valor sobre desconocida).
- Territorios disjuntos por construcción: en scaffold, verdura nunca
  es `desconocida` (derivación siempre presente,
  compositionResolver.js:218,228); en freeform, nunca es `derivada`
  (valorDerivado siempre undefined, compositionResolver.js:256).
  No existe conflicto derivada-vs-confirmada que arbitrar en este eje.
- El lateral contiene 63/63 confirmaciones de verdura sobre freeform;
  cero sobre scaffold. Una creencia previa de que cubrían dos
  poblaciones quedó falsificada por el reconocimiento.
- Únicos call-sites: registerConsumption y chooseFrequencyLevel
  (walk runtime). Sin consumidores de tooling.

**Decisión F-SV1 → A.** Una verdura confirmada satisface el predicado
del día en pie de igualdad con una derivada. Causa verdadera: la
confirmación es la palabra del cocinero sobre la composición real del
plato, con autoridad igual o mayor que una derivación de tupla; el
principio rector de la cadena EDITORIAL es que el dato confirmado
entra al motor. Consecuencia observable (solo tras el futuro PR de
cableado de fuenteEditorial, no antes): los platos freeform con
verdura confirmada dejan de ser invisibles para el cómputo semanal
(diasConVerdura) y para la preferencia de candidatos con verdura.

**Decisión F-SV2 → A2.** Formulación por enumeración positiva con
frontera: `derivada` y `confirmada` se enumeran como orígenes que
conocen la verdura; un origen no contemplado lanza. Causa verdadera:
misma doctrina que instaló el throw de S2 — las fronteras se declaran,
no se heredan por omisión. Si D-028 §2 creciera, este punto volvería
a preguntar en vez de suponer. Se descarta A1
(`origen !== 'desconocida'`) porque dejaría pasar en silencio
cualquier origen futuro como "conocido". Precedente: los helpers de
verdura ya lanzan ante estado no contemplado.

**Salvaguardas registradas para el PR de implementación (PR-4):**
1. Retirada segura por construcción: sin cableado de fuenteEditorial
   a call-sites de producción, `origen='confirmada'` es inalcanzable
   en runtime (corroborado: runWalk.frequencies.test.js sin
   ocurrencias). El wiring es PR posterior e independiente.
2. Precondición verificada: comprobar en el lateral si existe alguna
   confirmación de verdura con `valor: []` (cocinero afirmando
   "sin verdura"). El predicado la maneja (`length > 0` → false),
   pero los criterios de aceptación deben citar el caso observado,
   no supuesto.
3. VISTA_NEUTRAL (frequencies.js:78-81) queda fuera de alcance:
   política de fallback para irresolubles, shape `derivada`, no toca
   `confirmada`. NO TOCAR.
4. Test discriminante ratificado: vista sintética
   `{origen:'confirmada', valorEfectivo:['tomate']}` → true bajo A
   (false bajo la alternativa B descartada); control por mutación
   `valorEfectivo: []` → false.

Ratificado por Javi el 2026-07-13 sobre reporte R-0 en vivo.

## D-034 — buildPlatosRows: render de la fila confirmada (BP-1→A, BP-2a, BP-2b) [2026-07-13]

**Contexto.** Tercer y último throw de S3 (frontera arquitectónica
declarada en EDITORIAL-S2, Fork D.2). `buildPlatosRows`
(scripts/phaseB2/exportCuadernoV5.js) lanza vía `assertNoConfirmada`
ante `origen === 'confirmada'` en cada campo de cada fila. La pregunta
—qué muestra el cuaderno en una fila ya confirmada— es editorial: la
respondió el cocinero desde el oficio; la cara de custodia la ratificó
el arquitecto.

**Hechos verificados en R-0 (HEAD e434faf, 805/805):**
- El throw sigue vivo (exportCuadernoV5.js:76-83, llamado :125-127) y
  es inalcanzable en producción: el runner llama buildPlatosRows() sin
  fuenteEditorial (runExportCuadernoV5.js:39), luego ningún campo
  resuelve 'confirmada'. El propio código lo documenta (:71-72).
- El render de origen='confirmada' NO existe hoy: el throw corta antes
  de ensamblar la fila (:128). No es una modificación de comportamiento
  sino la definición primera de un estado nunca renderizado.
- confirmar_valor nace en blanco por literal incondicional '' (:134,
  137,140), vigilado por el test de custodia (:143-160). El lateral
  real (419 confirmaciones, 178 gluten + 178 lactosa + 63 verdura,
  15 de ellas verdura con valor:[], commit 2c5d4bb) NUNCA se lee de
  vuelta hacia el generador: lo escribe runImportCuadernoV5.js, no el
  export. No existe ruta import→export, ni para prellenar ni para
  vaciar.
- El bit de activación de la celda de confirmación es hoy
  origen_actual === 'desconocida' (:296-315): solo desconocida se
  desbloquea.
- valorActualVerdura usa hoy '(ninguna)' para el vacío derivado (:100).
- Hueco de cobertura: assertNoConfirmada se prueba para gluten y
  verdura, no para lactosa (:277-320).

**Decisión BP-1 → A (display por inyección) — arquitecto.** El valor
confirmado llega a valor_actual porque el runner inyecta el lateral
como fuenteEditorial y el resolver ejecuta la precedencia que ya sabe
hacer (buildCampoComposicion, compositionResolver.js:185-193). El
lateral NO se reescribe; 'confirmada' permanece distinguible en la
fuente; confirmar_valor sigue siendo el literal ''. Causa verdadera:
es la única lectura compatible con la guarda de idempotencia del runner
y con la doctrina de custodia de los dos throws previos. Se descarta B
(promoción: escribir el confirmado de vuelta en dishes.json y consumir
la entrada del lateral) porque colapsaría 'confirmada' en 'derivada',
destruiría el rastro de origen que PR-3/PR-4 protegen, y contradiría
el hash-gate del catálogo canónico.

**Decisión BP-2a → valor "sin verdura" — cocinero.** valor_actual de
una verdura confirmada muestra el valor confirmado. Para el vacío
confirmado (los 15 con valor:[]), la celda dice "sin verdura" como
afirmación culinaria sobre el plato — NO '(ninguna)', NO
"sin verdura — confirmado por ti". Causa verdadera (palabra del
cocinero): (1) '(ninguna)', con su paréntesis-comodín, colisiona
tipográficamente con 'desconocida', el estado del que precisamente hay
que distinguirlo en un repaso en diagonal; (2) añadir la procedencia a
la celda de valor viola la separación que el cuaderno ya sostiene —una
verdura confirmada con contenido dice "brócoli, zanahoria", no
"brócoli, zanahoria — confirmado por ti"; la procedencia se lee en las
columnas por/fecha. El vacío confirmado no es excepción a esa regla.
Corolario de coherencia: "sin verdura" reemplaza a '(ninguna)' para
AMBOS orígenes (derivada y confirmada), porque la afirmación es sobre
el plato, no sobre quién la hizo; derivada-vacía y confirmada-vacía
dicen lo mismo en valor_actual y se separan por origen_actual. Si el
diseño necesita marcar el vacío como valor especial frente a una lista
de códigos, se distingue por estilo (cursiva, otro tono de gris), no
por más palabras.

**Decisión BP-2b → celda editable siempre — cocinero.** La celda de
confirmación de una fila confirmada nace en blanco Y editable. El
predicado de activación pasa de `origen === 'desconocida'` a
`origen !== 'derivada'`: se desbloquean desconocida y confirmada; solo
la derivada firme queda gris-bloqueada. Causa verdadera (palabra del
cocinero): la protección contra el error accidental no es el candado
sino el ritual de firma ya existente —una escritura sin `por` no se
importa; un blanco no hace nada porque blanco significa "no tocado"—.
El candado solo añadiría fricción a la corrección, y la fricción en las
correcciones produce el peor resultado: datos que se saben mal y se
quedan mal por pereza. Analogía del oficio: corregir un escandallo es
tachar y escribir encima con firma y fecha, no pedir la llave. Cláusula
de reapertura: el candado tendría sentido el día que haya varios
anotadores y se quiera impedir que uno pise la firma de otro sin
ceremonia. Ese día no es hoy; cuando llegue, esta decisión se revisa.

**Límite de custodia para el lado ingesta (fuera de este PR;
gobierna el futuro PR de re-ingesta).** En el mundo de segunda pasada,
una celda de confirmación en blanco sobre una fila ya confirmada
significa "no tocado en esta ronda", NUNCA revocación de la
confirmación existente. El importador no debe interpretar blanco como
borrado. Es la regla que el propio cocinero estableció ("blanco
significa no tocado"), no una restricción impuesta. Hoy es inobservable
porque el ciclo de re-ingesta no existe; se asienta ahora para cerrar
la puerta antes de que se abra.

**Salvaguardas para el PR de implementación (PR-5):**
1. Retirada segura por construcción: sin fuenteEditorial en el runner,
   'confirmada' es inalcanzable en producción. El cableado del runner
   (inyectar el lateral) es PR posterior e independiente; el render se
   define y testea con vistas sintéticas.
2. El sucesor del test del throw cubre los TRES campos (gluten,
   lactosa, verdura), cerrando el hueco de lactosa observado en R-0.
3. El test de custodia (confirmar_valor nace '') debe permanecer verde
   sin cambios: BP-1→A no toca esa celda.
4. Casos de render a fijar por test: verdura confirmada con contenido
   → join de ejes; verdura confirmada vacía → "sin verdura"; derivada
   vacía → "sin verdura" (unificación BP-2a); activación desbloqueada
   para confirmada (BP-2b).

Ratificado por Javi (BP-1) y el cocinero (BP-2a, BP-2b) el 2026-07-13
sobre reporte R-0 en vivo.

## D-035 — Plan de wiring de fuenteEditorial: dos PRs, costura por opts, resolución de unidad del lateral [2026-07-14]

**Contexto.** Tras D-034 el motor y el cuaderno saben tratar el mundo
confirmado, pero ningún camino de producción inyecta el lateral
(verificado en R-0 sobre HEAD 8dac5f8: `runExportCuadernoV5.js:39`
llama `buildPlatosRows()` sin argumentos; el test
`s2-fuenteEditorial-callsites.test.js:156` afirma que ningún
call-site de producción pasa `fuenteEditorial` al resolver).

**F-W1 → A (ratificado): dos PRs separados.**
- PR-1a — wiring del cuaderno: inyección del lateral en la cadena
  del export V5. Superficie de test: cuaderno. Rojo esperado:
  recaptura de `BASELINE_SHA256_HEAD` (`exportCuadernoV5.test.js:596`,
  valor pre-wiring `5fc6c30c8ca26050704a8405811e2a6de7453f9f9e693f18849cf95fbcff1a55`)
  y el tripwire de aridad S2. La recaptura es la razón de ser
  declarada del PR, no colateral.
- PR-1b — wiring del motor: inyección del lateral en el runtime del
  walk. Superficie de test: planes. Arrastra derogaciones de registro
  (las 6 anclas cuya justificación era la ausencia de confirmación,
  y D-023), que tendrán su propia ronda de forks antes de código.
Causa real: superficies observables distintas con rojos distintos;
evidencia R-0 de que el walk no tiene hoy ningún camino receptor;
precedente de un concern por PR (D-032).
Rechazada la opción B (PR único): mezclaba cableado mecánico con
derogaciones de decisiones y acoplaba el revert de ambas superficies.

**F-W2 → A (ratificado): costura por `opts.fuenteEditorial` en
`buildPlatosRows`.**
El runner carga el lateral y llama
`buildPlatosRows({ fuenteEditorial })`; internamente
`exportCuadernoV5.js` pasa la fuente a `resolveCatalogComposition`.
Esto extiende de forma aditiva el módulo asentado en D-034 — se
declara aquí explícitamente.
Rechazada la opción B (runner construye vistas por `opts.vistas`):
duplicaba la lógica de defaults de `exportCuadernoV5.js:112-113` en
un segundo lugar (riesgo de drift) y resignificaba una costura de
test como vía de inyección de producción sin declararlo.

**Tripwire de aridad: reescritura declarada.**
`s2-fuenteEditorial-callsites.test.js` pasa de "ningún call-site de
producción pasa fuenteEditorial" a allowlist explícita con un único
call-site ratificado (la cadena del export V5). Conserva su función
de tripwire para el resto del árbol: en particular, el walk no puede
cablearse silenciosamente antes de PR-1b. La retirada total fue
rechazada. La reescritura viaja en PR-1a.

**Resolución de unidad del lateral (cierra la discrepancia B5 del
R-0 de 2026-07-14).**
El lateral `dishCompositionConfirmations.json` contiene
**241 registros-plato** que suman **419 confirmaciones-eje**
(gluten 178, lactosa 178, verdura 63). Verificado en vivo sobre
`d.confirmed`. Vocabulario vinculante a partir de este asiento:
"registros-plato" y "confirmaciones-eje" son unidades distintas y
todo conteo debe declarar la suya. Corrección de una derivación
errónea en notas de sesión previas: las 178 anotaciones scaffold de
verdura NO son confirmaciones (no llevan `por`); solo las 63
freeform de verdura lo son.

**Adenda: los 15 `valor:[]` de verdura.**
De las 63 confirmaciones-eje de verdura, 15 tienen
`valor: []`. Semántica asentada: `valor:[]` confirmado significa
"sin verdura" **confirmado por el cocinero** — es información
positiva, distinta de `desconocida` (`desconocida ≠ sin-verdura`,
criterio ya vigente del vocabulario v1). En el cuaderno de segunda
pasada estos 15 deben renderizar "sin verdura" como valor confirmado,
no como ausencia.

**Criterios de aceptación anticipados para PR-1a (falsables,
rojo→verde observado):**
1. `BASELINE_SHA256_HEAD` recapturado tras verificación del dump.
2. Filas con confirmación desbloqueadas por eje: gluten 178,
   lactosa 178, verdura 63.
3. Exactamente 15 renders de "sin verdura" confirmado.
4. Tripwire de aridad en verde con allowlist de un solo call-site.

## D-036 — Topología de inyección de fuenteEditorial en el walk (F-1b-1 → A) [2026-07-14]

**Decisión.** fuenteEditorial entra al motor exclusivamente por su frontera
pública: como campo opcional del input de runWalk y de buildWeekArc, cargado
por el caller. engine2 no importa directamente el soporte físico de la fuente
editorial ni conoce su ubicación; la recibe exclusivamente como dato de
entrada.

La construcción de vistas se concentra en los productores: computeVetoUniverse
(veto), anchorVista (ancla) y vistaPorDefecto (frecuencias). Los predicados de
dominio —hoy evaluateVetoFromVista y satisfaceVerdura— permanecen
completamente ajenos a fuenteEditorial: consumen vistas ya resueltas, conforme
al límite construido en D-032/D-033 (los consumidores reciben vistas; los
productores las construyen).

**Invariante canónico.** Toda resolución de composición durante una ejecución
del walk utiliza exactamente la misma instancia de fuenteEditorial,
suministrada desde la frontera del motor. La propiedad protegida es observable
(unicidad lógica de la instancia por ejecución), no el mecanismo por el que el
caller la obtenga.

**Consecuencia sobre evaluateVeto.** La resolución de composición deja de
formar parte de sus responsabilidades. Cualquier supervivencia de evaluateVeto
deberá respetar esa separación de responsabilidades y quedar fuera del camino
de producción cuando actúe únicamente como adaptador o helper de pruebas. La
forma concreta se decidirá en el PR de código.

**Causa.** El R-0 de 1b identificó tres productores independientes de vistas
que cierran hoy sobre resolveDishComposition(dish) sin opts (vetoes.js:87,
buildWeekArc.js:126, frequencies.js:100) y verificó que ningún módulo de src/
importa el lateral (dishCompositionConfirmations.json). La topología adoptada
preserva esa separación: el lateral es un dato de entrada del motor, no
conocimiento interno del motor. Las alternativas —inyección local por costura
y singleton interno del motor— fueron descartadas por romper esa propiedad o
por impedir que el tripwire pudiera seguir observando la apertura de la
frontera.

## D-037 — Contrato dual del tripwire de fuenteEditorial (F-1b-2 → C) [2026-07-14]

**Decisión.** El tripwire de aridad (s2-fuenteEditorial-callsites.test.js) se
reescribe en dos bloques independientes, cada uno demostrando una propiedad
distinta:

1. **Tripwire positivo (enumerativo).** Únicamente los call-sites expresamente
ratificados pueden suministrar fuenteEditorial. Allowlist tras PR-1b:
computeVetoUniverse, anchorVista, vistaPorDefecto (los tres productores de
D-036) más el call-site ya ratificado del export (exportCuadernoV5.js →
resolveCatalogComposition). Toda apertura futura de la frontera exige
modificación visible del test: la fricción es deliberada y es parte del
mecanismo de gobernanza.

2. **Tripwire negativo (estructural).** La propiedad se define por rol, no por
nombre: los predicados del dominio no reciben dependencias editoriales. Hoy la
materializan evaluateVetoFromVista y satisfaceVerdura; si un predicado se
divide o se renombra, el asiento sigue describiendo la propiedad correcta y el
test actualiza qué funciones implementan el rol. Este bloque no depende de la
allowlist.

**Exclusión de alcance.** La rama de medición
(scripts/phaseP2c/humanScoreAdapter.js) queda deliberadamente fuera del
dominio de fuenteEditorial en PR-1b. Es una decisión de alcance de este PR, no
una prohibición arquitectónica permanente: cualquier incorporación futura
requerirá su propia decisión y la actualización correspondiente del tripwire
positivo.

**Causa.** D-036 fija dos propiedades independientes —quién puede suministrar
la fuente y quién jamás la toca— y ambas deben ser falsables por separado. Un
contrato solo enumerativo dejaría la segunda protegida por convención; un
contrato solo estructural (por capas) perdería la granularidad del gate de
ratificación. La separación en dos bloques hace además que el motivo de un
fallo sea inmediatamente evidente.

## D-038 — Actualización del asiento 3 de D-023 a la luz de la ingesta D6 [2026-07-14]

**Decisión.** Se actualiza el alcance del asiento 3 de D-023 ("micro-ingesta
de las 6 anclas: descartada"). Su justificación —procedencia heurística de
gluten/lactosa vía proposeGluten/proposeLactosa, marca "(revisar)" como
evidencia de no-confirmación— dejó de ser una descripción correcta del estado
del sistema tras la ingesta real (D6): las 6 anclas tienen hoy entrada
confirmada limpia en el lateral (gluten:false, lactosa:false, fecha
2026-07-08, sin marcas). La decisión de D-023 fue correcta con los datos
disponibles en su momento; lo que se asienta es el cambio del mundo, no un
error de la decisión.

**Consecuencia observable.** Con el wiring de D-036, las 6 anclas dejan de
vetarse por "desconocida" para perfiles con intolerancia a gluten o lactosa y
pasan a sobrevivir conforme a la composición confirmada disponible en el
lateral (mecanismo introducido por D-032). La fixture del test f18 ("las 6
anclas son desconocida, cero supervivientes") deja de sostenerse sobre el
catálogo real; su reescritura corresponde al diseño de PR-1b.

**Lo que permanece vigente.** Permanecen vigentes sin modificación los
siguientes apartados de D-023: (1) El contrato del ancla: la ausencia de ancla
elegible sigue sin invalidar el plan — cae la fixture, no el contrato. (2) El
principio transversal "dato confirmado puede entrar al motor; propuesta
editorial puede ayudar al editor humano, nunca al motor": PR-1b no lo deroga,
lo cumple por primera vez. (4) La terminología de D-022: intacta.

**Campo por del lateral.** Contrato verificado en exportCuadernoV5.js ("quién
confirmó y cuándo, para la fila entera") y reforzado por el invariante de
custodia del importador (rechaza confirmaciones sin firma): el campo por
identifica al autor del acto de confirmación registrado en el cuaderno. No
identifica al ejecutor de la ingesta ni expresa, por sí mismo, la procedencia
del criterio o conocimiento que motivó dicha confirmación.

**Causa.** Tabla U5 del micro-R-0 de cruce anclas↔lateral (sesión 2026-07-14):
las 6 identityKey de ANCHORS presentes en dishCompositionConfirmations.json
con confirmación en ambos ejes de veto, sin eje verdura (consistente con el
particionado del lateral: verdura solo existe en el subconjunto freeform).

## D-039 — [2026-07-15] Excepción de negación para el lateral en .gitignore; reubicación registrada como deuda

- **Decisión/Hallazgo.** El R-0 de buildPlatosRows detectó que
  `scripts/phaseB2/output/` está ignorado mientras el lateral
  `dishCompositionConfirmations.json` sigue tracked solo porque git no
  re-ignora archivos ya trackeados — trampa latente sobre el activo bajo
  invariante de custodia. Se ratifica la opción A: reescribir la regla a
  contenidos (`output/*`) y negar explícitamente el lateral. El directorio
  conserva su semántica de artefactos generados; el lateral es excepción
  deliberada mientras resida ahí. La opción B (reubicar el lateral fuera de
  `output/`) queda como deuda arquitectónica futura; al ejecutarse, la
  excepción desaparece con el traslado.
- **Evidencia (roja, antes del cambio — `.gitignore:48` = `scripts/phaseB2/output/`).**
  ```
  $ git check-ignore --no-index -v scripts/phaseB2/output/dishCompositionConfirmations.json
  .gitignore:48:scripts/phaseB2/output/	scripts/phaseB2/output/dishCompositionConfirmations.json
  (exit 0)
  $ git check-ignore --no-index -v scripts/phaseB2/output/dummy_prueba.xlsx
  .gitignore:48:scripts/phaseB2/output/	scripts/phaseB2/output/dummy_prueba.xlsx
  (exit 0)
  ```
- **Evidencia (verde, tras el cambio — `.gitignore:51-52` = `scripts/phaseB2/output/*` + negación del lateral).**
  ```
  $ git check-ignore --no-index -v scripts/phaseB2/output/dishCompositionConfirmations.json
  .gitignore:52:!scripts/phaseB2/output/dishCompositionConfirmations.json	scripts/phaseB2/output/dishCompositionConfirmations.json
  (exit 0 -- ver nota)
  $ git check-ignore --no-index -v scripts/phaseB2/output/dummy_prueba.xlsx
  .gitignore:51:scripts/phaseB2/output/*	scripts/phaseB2/output/dummy_prueba.xlsx
  (exit 0)
  ```
  **Nota sobre el exit code de `-v`:** `git check-ignore -v` (git 2.54.0)
  devuelve exit 0 en ambos casos (antes y después) porque imprime *cualquier*
  patrón que coincida, incluida una negación — el exit code de `-v` no
  distingue "ignorado" de "excluido por negación". Sin `-v`, el exit code SÍ
  es el correcto y falsable: `git check-ignore --no-index -q
  dishCompositionConfirmations.json` → exit 1 (no ignorado) tras el cambio;
  `dummy_prueba.xlsx` → exit 0 (sigue ignorado) en ambos momentos.
  Corroborado funcionalmente con el mecanismo real que importa (`git add` /
  `git status --ignored`): un archivo nuevo en `output/` sigue marcado `!!`
  (ignorado) y `git add -n` lo rechaza ("ignored by one of your .gitignore
  files", exit 1); `git add -n
  scripts/phaseB2/output/dishCompositionConfirmations.json` tiene éxito
  (exit 0) -- el lateral deja de estar atrapado por la regla de directorio.
- **Decide.** Javi.

## D-040 — [2026-07-15] La anotación original del cocinero es activo canónico y vive bajo control de versiones

- **Decisión/Hallazgo.** La anotación original del cocinero
  (`Anotacion_cocinero_242_v4.xlsx`) constituye un activo canónico del
  proyecto: es insustituible (no hay generador que la reproduzca; es
  captura única de la sesión editorial del cocinero) y forma parte de los
  datos necesarios para reproducir el catálogo (los 63 platos freeform de
  `dishes.json`, D-009) y la suite de pruebas (leída en vivo por
  `freeformPromote.test.js` y `tripwire-platetype-enum.test.js`). Por tanto
  debe permanecer bajo control de versiones en su ubicación canónica,
  `scripts/phaseB2/input/`. Hasta ahora vivía solo en disco, sin rastrear:
  un `git clean` o un clon limpio la habría perdido y roto la suite. Se
  versiona. Consecuencia adicional: existía una copia byte-idéntica (sha256
  `655f0a55567b48ff9f557c917467094a7382634e2c59b824346d0ec113d6e417`) en
  `scripts/phaseB2/output/`, sin lector ni escritor conocido en el árbol de
  código (verificado por recon read-only, R-0b), ignorada por `output/*`
  (D-039). Se elimina para no mantener el activo duplicado con dos estatus
  distintos (uno versionado, otro ignorado) sin procedencia. La fuente
  única y versionada queda en `input/`.
- **Evidencia.**
  - sha256 idéntico confirmado en vivo (P3, `certutil -hashfile`, ambas
    rutas): `655f0a55567b48ff9f557c917467094a7382634e2c59b824346d0ec113d6e417`.
  - `.gitattributes` — línea añadida `*.xlsx binary` (no existía cobertura
    previa para `.xlsx`; el archivo ya cubría `*.snap`/`*.js`/`*.jsx`).
  - `git add -f scripts/phaseB2/input/Anotacion_cocinero_242_v4.xlsx` →
    `git status --porcelain` sobre esa ruta: `A  scripts/phaseB2/input/Anotacion_cocinero_242_v4.xlsx`.
  - Borrado de la copia huérfana (`del`/`rm` sobre
    `scripts/phaseB2/output/Anotacion_cocinero_242_v4.xlsx`, no
    `git rm`: no estaba tracked): `dir`/`ls` posterior de `output/` ya no la
    lista (siguen `Anotacion_cocinero_v5.xlsx` y
    `dishCompositionConfirmations.json`); `git status --porcelain` no
    reportó ninguna línea sobre esa ruta (era untracked + ignorada; su
    borrado es invisible a git, tal como predicho).
- **Decide.** Javi.

## D-041 — [2026-07-15] Reformulación del criterio C de la Fase 4 y cierre formal de la fase

- Decisión/Hallazgo: el criterio de aceptación C de la Fase 4
  ("humanScore(engine2) > baseline en repetición y continuidad")
  presuponía un universo de datos homogéneo que el proyecto nunca
  adoptó, y quedó doblemente obsoleto por decisiones posteriores ya
  asentadas: (1) la infraestructura de medición ratificada en
  D-025/D-026 produce ternas tipificadas valor/cobertura/estado, no
  veredictos comparativos "mejor/peor" — ningún formato del artefacto
  puede expresar "engine2 > baseline" literalmente; (2) las cuatro
  submétricas de repetición/continuidad (repeticionSalsa,
  repeticionTecnica, platoCuchara, continuidadEntrenoHidrato) leen
  ejes de la tupla combinatoria {tmpl,S,cookM,C} que por contrato
  (D-021) solo existen para los 178 platos scaffold: los 63 freeform
  no carecen de esos ejes por deuda de implementación sino porque
  fueron modelados de otra forma (combos curados sin descomposición
  combinatoria; D-025 declaró la asimetría "permanente por diseño").
  Un reconocimiento read-only sobre la fuente freeform
  (src/data/FREEFORM_COMBOS.js) confirmó que la carencia no es
  levantable sin modelado nuevo: S no tiene campo estructurado (solo
  texto de receta); cookM no tiene campo dedicado (tags[] abierto y
  esporádico); C tiene como candidato más próximo scaling.primario,
  que es texto libre cuya semántica ("ingrediente primario de
  escalado") mezcla carbohidratos con legumbres y exige juicio de
  dominio caso por caso. Para tmpl existe un dato relacionado: el
  instrumento consume tupla.tmpl; el dato disponible en freeform es
  identity.plateType (remapeado sin heurística por tabla curada,
  freeformEditorial.js); existe al menos una transformación
  documentada en la que ambos difieren
  (legacyCombos.plateTypeCorrections.js:38: tmpl='sopa_crema' ->
  plateType final 'plancha_verdura'), por lo que no pueden
  considerarse equivalentes por contrato — sustituir uno por otro
  redefiniría la métrica, y aun redefinida, el valor 'legumbre' de
  CUCHARA_TMPLS es inalcanzable desde el mapa freeform existente
  (cero vías de salida hacia 'legumbre'). Diseñar un vocabulario de
  ejes para freeform (análogo a lo hecho con gluten/lactosa/verdura
  en D-028) sería una decisión de modelado nueva, no el completado de
  un campo definido, y queda explícitamente fuera del cierre de F4.
  SE DECIDE: (a) el criterio C se reformula así — "las submétricas de
  repetición y continuidad producen lecturas tipificadas honestas
  (terna valor/cobertura/estado, contrato D-025) sobre el subconjunto
  del catálogo para el que el instrumento fue diseñado y cuyos datos
  existen conforme al contrato vigente (origen scaffold), con la
  cobertura declarada explícitamente en el artefacto; el origen
  freeform queda fuera de estas métricas por contrato de datos, no
  por deuda"; (b) con el criterio así reformulado, la Fase 4 queda
  CERRADA: A (semana completa con causa por comida) y B (determinismo)
  verdes por test; C satisfecho por el artefacto
  scripts/phaseP2c/output/comparacion-D2.{md,json} (generado en
  02c30c77, verificado VÁLIDO a HEAD b11cb0b por reconocimiento
  read-only: los cambios posteriores en la cadena productora son
  ortogonales a la tipificación, y humanScoreAdapter.js — único
  módulo que tipifica — no tiene commits en el rango), que reporta
  las cuatro submétricas en estado parcial|computed con valores
  extraídos y cobertura scaffold declarada, más densidadDiaria en
  completa|computed sobre los 241; D (tripwires) verde en suite
  836/836. Fronteras que F4 cierra SIN incluir, por diseño y no por
  olvido: el walk es stateless — no lee MemoryStore (D-019, blindado
  por test con store envenenado); la variación inter-semana y las
  submétricas needs_history (repeticionProteinaMismoDia,
  sorpresaEditorial) quedan para la fase que conecte el histórico; la
  energía de cocina no participa en la selección (banner y test de
  control en runWalk); la gramática de variación (T4, condicional) no
  fue necesitada por la cascada.
- Evidencia: enum de estados y clasificación estática:
  humanScoreAdapter.js:22-28,13-17. Asimetría de tupla por contrato:
  D-021 (tupla ausente en freeform, verificado estructuralmente),
  D-025 ("permanente por diseño"; contrato de terna sin veredicto).
  No-derivabilidad freeform: reconocimiento read-only sobre
  FREEFORM_COMBOS.js a HEAD b11cb0b (S/cookM sin campo; C:
  scaling.primario con contraejemplos garbanzos/fabes; tmpl:
  divergencia documentada legacyCombos.plateTypeCorrections.js:38 y
  'legumbre' sin vía de salida en FREEFORM_PLATE_TYPE_MAP,
  freeformEditorial.js:18-55). Validez del artefacto a HEAD:
  reconocimiento read-only 02c30c77..b11cb0b (productores ortogonales,
  humanScoreAdapter.js sin commits). Mecanismo F4: runWalk.js:168
  (entrada), 14/14 slots con causa (runWalk.test.js), determinismo por
  JSON idéntico, tripwires en suite 836/836.
- Decide: Javi.

## D-042 — [2026-07-16] Retiro del ~49,8% como referencia de variedad de verdura; sustitución por artefacto reproducible

- Contexto: existía una cifra conversacional (~49,8% de semanas con alguna
  verdura repetida >=3 días) usada informalmente como referencia de variedad
  de verdura. Se verificó que esa cifra NO está versionada en el repo y NO es
  reproducible con el estado actual: el gate legacy (`analysis/gate4_veg_baseline.test.js`,
  N=500) produce 69,6% para "alguna verdura >=3 días" y 38,0% para
  "calabacín específico >=3 días" — ninguna de las dos coincide con 49,8%.
- Decisión/Hallazgo: se retira el ~49,8% como referencia de variedad de
  verdura. NO se afirma que fuera "incorrecto" — no se sabe y no hace falta —
  se retira porque no es reproducible ni está sustentado por artefacto
  versionado. La nueva referencia oficial de variedad de verdura pasa a ser
  la campaña reproducible anclada en
  `docs/evidence/variedad-verdura/baseline-variedad-verdura.md` (commit
  9b8d489), con sus dos ejecutables regenerables
  (`veg_variety_engine2.mjs`, `veg_variety_legacy.mjs`). Este asiento
  referencia esa ruta; no duplica sus cifras (evidencia y norma viven
  separadas).
- Causa/Principio: una cifra usada como ancla de decisión debe existir como
  artefacto reproducible versionado antes de construir sobre ella. El
  ~49,8% violaba ese principio; el artefacto de
  `docs/evidence/variedad-verdura/` lo satisface (dos ejecutables `.mjs`
  regenerables con `node`, fuera del test runner, con contrato de
  reproducción explícito en la sección 5 del artefacto).
- Evidencia: `analysis/gate4_veg_baseline.test.js` (N=500) → "% semanas con
  calabacín >=3 días: 38.0%", "% semanas con ALGUNA verdura >=3 días: 69.6%".
  Artefacto de referencia: `docs/evidence/variedad-verdura/baseline-variedad-verdura.md`.
- Decide: Javi.

## D-043 — [2026-07-16] Diagnóstico F-E2: el eje V2 no condiciona el headline de variedad de verdura

- Contexto: tras anclar la baseline de variedad de verdura (D-042), quedaba
  abierta la pregunta pre-registrada de si la métrica headline (semanas con
  `maxVegDays>=3`) dependía del eje secundario V2, dado que el extractor
  cuenta ambos ejes de verdura (V y V2) fusionados en una sola observación
  por hueco, lo cual solo puede inflar la métrica, nunca desinflarla. El
  gatillo pre-registrado ("si la primera medición deja pregunta abierta")
  se cumplió y motivó este diagnóstico.
- Método: campaña doble apareada por semana/semilla — brazo control (V+V2)
  frente a brazo V-solo, ambos extraídos de la MISMA secuencia de planes
  generados — con gate interno que exige que el brazo control reproduzca
  la baseline anclada en D-042 como condición de validez del diagnóstico.
- Decisión/Hallazgo: la incertidumbre sobre la contribución de V2 queda
  resuelta. El fenómeno de repetición de identidad que mide la baseline
  existe prácticamente íntegro en el eje primario V, con o sin V2. El
  diagnóstico elimina V2 como incertidumbre principal para el diseño del
  mecanismo de variedad: el mecanismo podrá diseñarse tomando el eje
  primario como objeto de control, sin necesidad de modelar V2 como factor
  determinante del headline. Esto NO declara V2 irrelevante — declara que
  deja de condicionar la arquitectura del mecanismo.
- Evidencia: `docs/evidence/variedad-verdura/veg_variety_engine2_v2diag.mjs`
  (commit d076ce7), autoverificante (gate de brazo control + determinismo
  por doble corrida, exit code). Este asiento referencia esa ruta; no
  duplica sus cifras (evidencia y norma viven separadas).
- Alcance: decisión documental; ningún cambio de código. El diseño del
  mecanismo de identidad de variedad queda habilitado y se abrirá como
  frente propio con su propio reconocimiento previo.
- Decide: Javi.

## D-044 — [2026-07-16] Contrato del mecanismo de identidad de variedad (Fase 4, Componente P2b-iii): memoria global, política local

- Contexto: D-042/D-043 cerraron la caracterización del fenómeno (la
  referencia de variedad de verdura pasó a ser el artefacto reproducible de
  `docs/evidence/variedad-verdura/`, y el eje V2 quedó descartado como
  condicionante del diseño). Un reconocimiento read-only posterior (R-0,
  sesión 2026-07-16) auditó el terreno arquitectónico que recibiría un
  mecanismo de identidad — estado de `FrequencyState`, contrato de vetos,
  puntos de contacto con P1a/P1b — sin encontrar contradicciones ni
  bloqueos. Este asiento ratifica el contrato del mecanismo sobre ese
  terreno, previo a su implementación (que se abre como frente propio).
- Decisión/Hallazgo: Javi ratifica el contrato en diez asientos:
  1. **Principio rector**: la memoria de identidad es global; la política
     de decisión es local. La memoria observa todo compromiso de identidad
     de verdura — las colocaciones de ancla y sobras de P1a y las
     selecciones libres de P1b, sin distinción de origen. La política
     interviene únicamente donde la arquitectura aún permite elegir: la
     fase de candidatos de la ruta rotativa. Todo lo demás en este asiento
     es consecuencia de este principio.
  2. **Naturaleza**: el mecanismo es una política de priorización, no de
     exclusión — responde "¿cuáles preferimos primero?", nunca "¿está
     permitido?". El precedente arquitectónico es la partición por niveles
     del paso de frecuencias (D-024), no el sistema de vetos: los vetos
     existentes eliminan candidatos antes del sorteo sin consultar ningún
     estado semanal; el mecanismo de identidad, como el de frecuencias, sí
     consulta memoria acumulada durante el paseo.
  3. **Estado**: memoria intra-semana, misma vida que el estado de
     frecuencias — nace y muere dentro de una única ejecución del walk,
     recomputable desde las colocaciones del propio paseo, sin persistencia
     entre semanas (MemoryStore queda intacto). Unidad de observación: cada
     identidad de verdura presente en `valorEfectivo` de un plato
     comprometido, con independencia del eje del que provenga (V, V2 o ejes
     futuros) — norma ya ratificada en
     `docs/evidence/variedad-verdura/baseline-variedad-verdura.md`: "la
     unidad estadística es la identidad de verdura, no la posición del eje
     en el plato". Unidad temporal: el día — días distintos con la
     identidad comprometida, no la aparición. El día es la unidad
     narrativa del motor (decision log, veda de frecuencias, ejes de la
     campaña de evidencia); un contrato expresado en días sobrevive a
     cualquier cambio futuro en cómo el batch-cooking reparte una misma
     identidad entre momentos o raciones del mismo día.
  4. **Lectura**: la política consulta exclusivamente el resumen de días
     distintos con la identidad comprometida; no conoce ni depende de cómo
     la memoria representa ese resumen internamente.
  5. **Política**: entre los candidatos del nivel vigente (el que entrega
     el paso de frecuencias), se prefieren aquellos cuya incorporación
     aumente menos la repetición de identidades ya comprometidas. Partición
     binaria preferentes/resto — sin ranking total, sin umbrales absolutos,
     sin acumulación numérica entre candidatos (mismo invariante
     constitucional que gobierna frecuencias: priorizar sin sumar). Se
     inserta como paso posterior y separado del paso de frecuencias: son
     ejes independientes — frecuencia/cobertura de un lado,
     identidad/variedad del otro — y el mecanismo debe poder apagarse sin
     afectar el comportamiento de frecuencias.
  6. **INV-1 (degradación)**: la política nunca reduce el pool a cero. Si
     la partición preferente queda vacía, revierte al conjunto completo del
     nivel vigente con la MISMA semántica de reversión que el fallback ya
     existente del paso de frecuencias (D-024, asiento 1: nivel preferente
     vacío → conjunto completo, causa declarada) — la misma, no una análoga
     nueva. La reversión opera exclusivamente sobre el subconjunto ya
     entregado por los pasos anteriores (veto, no-repetición, preferencias
     A/B, frecuencias); nunca reabre candidatos que un paso previo ya
     descartó. Consecuencia contractual: un plan generado con el mecanismo
     activo existe si y solo si existía sin él — el mecanismo no puede ser
     la causa de que un hueco quede sin candidato.
  7. **INV-2 (monotonía)**: la función de coste de repetición queda abierta
     a la implementación — el contrato exige la propiedad, no el
     algoritmo. La propiedad exigida: una identidad con más días
     comprometidos nunca produce un coste menor que la misma identidad con
     menos días comprometidos.
  8. **Observabilidad**: el mecanismo registra en el log de decisiones
     existente únicamente dos causas — preferencia aplicada (con los
     tamaños de pool antes/después de la partición) y degradación por
     reversión (INV-1). La ausencia de entrada del mecanismo en un hueco
     significa ausencia de intervención; "se evaluó y no tuvo efecto" no
     genera entrada (mismo principio ya vigente en frecuencias: huecos sin
     intervención no llevan entrada del paso).
  9. **Fundamento en evidencia**: los cuatro artefactos anclados en
     `docs/evidence/variedad-verdura/` (`baseline-variedad-verdura.md`,
     `veg_variety_engine2_v2diag.mjs`/D-043, `veg_variety_engine2_freq.md`,
     `veg_variety_engine2_intensity.md`) sostienen el trazado causal del
     fenómeno gobernado: la repetición de identidad producida por anclas
     (`shelfLifeDays` culinarios, CP2b) es diseño ya ratificado y queda
     fuera del alcance de esta política — no es un defecto a corregir, es
     aprovechamiento de sobras funcionando como se diseñó. El fenómeno que
     esta política gobierna es la acumulación de identidades en la ruta
     ROTATIVA, la única donde la arquitectura deja margen de elección.
  10. **Criterios de aceptación** (falsables, a nivel de contrato): (i) el
     mecanismo nunca vacía un pool no vacío (INV-1, verificable por
     construcción); (ii) el coste de repetición es monótono en días
     comprometidos (INV-2, verificable con vistas sintéticas); (iii) el
     mecanismo es apagable sin alterar ningún resultado del paso de
     frecuencias; (iv) toda intervención queda narrada con tamaños
     antes/después, toda no-intervención queda muda; (v) observación
     cruzada P1a→rotativo: una identidad presente ÚNICAMENTE en
     colocaciones de ancla/sobra debe influir en la priorización de las
     selecciones rotativas posteriores de la misma semana (la memoria es
     global, no se reinicia al entrar en P1b); (vi) impacto: una
     re-ejecución de la campaña anclada (D-042) con el mecanismo activo
     debe mostrar la dirección de cambio esperada (menos concentración de
     identidad en la ruta rotativa) — artefacto futuro, no exigible en este
     asiento; (vii) discriminación básica: ante dos candidatos del mismo
     nivel donde uno incorpora una identidad ya comprometida en la semana y
     el otro no, la política prefiere al que no la repite (rojo sin
     mecanismo, verde con él) — el caso mínimo de la semántica de
     preferencia; (viii) mutación de control de INV-1: una variante del
     mecanismo que, ante partición preferente vacía, lanzara en lugar de
     revertir, debe fallar los tests de INV-1 — demostrando que la suite
     discrimina la reversión contractual de su alternativa rechazada.
- Evidencia: `docs/evidence/variedad-verdura/baseline-variedad-verdura.md`
  (norma de unidad de identidad, independiente de V/V2); D-042 (artefacto
  reproducible como única referencia válida); D-043 (V2 descartado como
  condicionante de diseño); D-024 (precedente arquitectónico de partición
  por niveles y su fallback ante nivel vacío); D-023 (contrato de ausencia
  del ancla; CP2b como origen ratificado de la repetición por sobras).
  Reconocimiento read-only previo de esta sesión (R-0, 2026-07-16) sobre
  `src/engine2/walk/frequencies.js`, `vetoes.js`, `runWalk.js`,
  `expandWeekArc.js`, `buildWeekArc.js` y `compositionResolver.js`:
  confirmó que ningún veto existente consulta estado mutable (el
  precedente de estado es frecuencias, no vetos); que la información que
  llega a P1a no trae composición resuelta — solo `dishId` crudo — y que
  la identidad de verdura se obtiene recién en `registerConsumption`,
  mediante la vista ya resuelta allí (`vistaPorDefecto`), tanto para las
  colocaciones de P1a (vía `initFrequencyState`) como para las selecciones
  de P1b, por lo que el mecanismo no requiere ninguna nueva resolución ni
  nueva entrada en la allowlist D-036/D-037: reutiliza el productor de
  vista ya autorizado; y que ningún gate de la suite exige estabilidad
  byte-a-byte del plan de engine2 — el mecanismo no colisiona con ningún
  tripwire existente por esa vía. Ningún cambio de código en este asiento.
- Decide: Javi (ratificación de sesión 2026-07-16, PR documental en rama
  `docs/asiento-contrato-identidad-variedad` sobre `main` post-D-043).

## D-045 — [2026-07-17] Cierre F-M: impacto del paso 5 sobre la baseline de variedad de verdura (criterio vi de D-044)

- Contexto: D-044 dejó el criterio de aceptación (vi) — impacto de la
  política de identidad de variedad sobre la campaña anclada de D-042 —
  como "artefacto futuro, no exigible en ese asiento". F-M cierra ese
  criterio: re-ejecuta la campaña anclada (mismas semillas, mismo
  PROFILE, mismo catálogo) con el paso 5 activo, mediante un runner
  hermano que no modifica `engine2/**` ni ninguno de los cuatro
  artefactos anclados en `docs/evidence/variedad-verdura/`. Un
  reconocimiento read-only previo de F-M auditó accesibilidad y
  completitud del `decisionLog` para esta medición antes de construir el
  runner.
- Decisión/Hallazgo (dirección, sin veredicto de valor): el paso 5
  desplaza engine2 hacia un régimen de menor concentración de identidades
  y mayor variedad, interviniendo en la mayoría de los huecos rotativos,
  sin reproducir el perfil estadístico de legacy. Las cifras no se
  transcriben a este asiento — viven en el artefacto (misma disciplina de
  no duplicar cifras entre artefacto y asiento ya aplicada en D-042/D-043).
- Causa/Lección (retirada del ~55,7% conversacional): durante el R-0 se
  constató que la cifra utilizada como referencia conversacional carecía
  de definición y artefacto versionados. Se retiró antes de convertirse
  en insumo de diseño. Tercer caso de la serie, tras el ~49,8% (retirado
  en D-042) y el "23/241 platos con V2" (referencia conversacional
  retirada en F-E2, sellada en D-043; la medición real fue sustancialmente
  menor): la
  no-versión de una DEFINICIÓN de métrica es tan
  fantasma como la no-versión de una cifra — ninguna referencia
  conversacional entra al diseño sin artefacto reproducible que la
  sostenga, ni siquiera cuando trae consigo su propia definición
  operativa.
- Deuda registrada (observabilidad, no requisito de este cierre): exponer
  la causa de paso 5 (el `causa` que devuelve `chooseIdentityLevel`, hoy
  consumido internamente sin concatenarse nunca en `evidencia` — solo su
  texto narrativo lo hace) como campo estructurado propio del
  `decisionLog`, en vez de depender del casado de prosa que usa el runner
  de F-M. Condicionada a que estas campañas de evidencia se consoliden
  como parte del proceso habitual de validación; mientras tanto, el gate
  de exhaustividad de prosa del runner mitiga la deriva silenciosa de esa
  dependencia.
- Evidencia: `docs/evidence/variedad-verdura/veg_variety_engine2_paso5.mjs`
  y `veg_variety_engine2_paso5.md`, ancladas en el commit de merge de F-M
  (`5b0d503`, mergea `cb6bc36`). D-044 (contrato del mecanismo, criterio
  vi). D-042 (baseline comparada, artefacto de referencia).
- Decide / consecuencia para Fase 7: la no-convergencia con legacy que
  muestra la campaña queda como input explícito del encuadre de Fase 7
  (engine2 vs. legacy) — el paso 5 acerca los perfiles estadísticos sin
  igualarlos, lo que obliga a Fase 7 a resolver si la tesis de
  humanización de engine2 busca distinción deliberada de legacy o solo
  una repetición más realista del mismo fenómeno. Javi (ratificación de
  sesión 2026-07-17, PR documental en rama `docs/asiento-cierre-fm` sobre
  `main` post-F-M).

## D-046 — [2026-07-17] Gobierno por frentes reemplaza al roadmap numerado como fuente normativa
- Decisión/Hallazgo:
  Hallazgo: incoherencia entre el estado declarado en CLAUDE.md y el estado real del
  proyecto. CLAUDE.md fija "Fase actual: 4. No trabajes fases futuras en esta sesión",
  pero D-041 cerró formalmente la Fase 4 y D-042…D-045 documentan trabajo posterior que ya
  no siguió la secuencia del roadmap numerado y se organizó mediante frentes autocontenidos
  (F-M, etc.). Los ficheros de roadmap del snapshot de trabajo nunca fueron versionados en
  el repo vivo.
  Resolución: a partir de D-046, el modelo de frentes documentado mediante DECISIONS.md y
  CLAUDE.md se declara como mecanismo normativo para organizar el trabajo futuro. El roadmap
  numerado conservado en CLAUDE.md pasa a considerarse referencia histórica y deja de imponer
  un orden vinculante de ejecución. NO se afirma que el roadmap fuera incorrecto ni que las
  fases 5/6 desaparezcan; se constata que dejó de mantenerse como fuente normativa durante la
  evolución D-042…D-045.
  Consecuencia: las decisiones nuevas —incluida Fase 7— se abren y cierran como frentes
  independientes, respetando los contratos existentes, sin quedar condicionadas por la
  numeración histórica del roadmap. En CLAUDE.md se sustituye el concepto de "Fase actual"
  por el de "Frente activo".
- Evidencia:
  - HEAD de main en el reconocimiento: 72b2fba913a7ceb0c5664551d3247c201705820e (D-045, merge).
  - Incoherencia: CLAUDE.md:58 ("Fase actual: 4. No trabajes fases futuras en esta sesión")
    vs. D-041 (cierre formal de Fase 4, 2026-07-15) y D-042…D-045 (2026-07-13…2026-07-17),
    posteriores, sin número de fase del roadmap en su identificación de frente.
  - Ausencia de roadmap versionado: `git log --all --diff-filter=A` sobre *roadmap* sin
    resultados; no existe fichero de roadmap ni de "estado post-F2" en el repo vivo. Ya
    constatado en D-026 ("sin roadmap vigente en el repo"). Único uso de "roadmap" en el
    repo: la sección CLAUDE.md:56 ("Orden de fases (roadmap v2)").
  - Fuente: informe R-0.1 (reconocimiento documental Fase 7), esta sesión.
- Decide: Javi.

## D-047 — Frente A / Fase 7: Congelación de la representación canónica de evaluación (C v1)

Fecha: 2026-07-17 · HEAD de reconocimiento: 3c18f77 · Tipo: docs-only

### Por qué (pregunta del frente)
El Frente A no perseguía producir una C "útil" para el protocolo. Perseguía responder una pregunta de reconocimiento, anterior a todo diseño de evaluación: ¿qué terreno común observable existe realmente entre el motor legacy (`src/engine/`) y engine2 (`src/engine2/`) sin introducir interpretación? El protocolo de evaluación (Frente B) y su implementación (Frente C) quedan fuera de este asiento por construcción.

### Principios de C (causas, pre-registradas antes de generar material comparativo)
1. C es representación canónica de EVALUACIÓN, no formato de plan. Su reutilización como formato interno queda fuera de alcance.
2. C es lenguaje intermedio, no adaptador: ambos motores expresan C; C no deriva del vocabulario nativo de ninguno. Las dos flechas entran a C.
3. Cierre semántico: C contiene hechos, no criterios de juicio. Ninguna propiedad se añade para satisfacer una necesidad del protocolo.
4. Minimalidad e independencia: C es la intersección mínima de hechos compartidos; cada propiedad se justifica; quitar una no afecta la expresabilidad de otra.
5. Simetría de transformaciones: la transformación motor→C es idéntica en estructura para ambos motores y se especifica antes de todo material comparativo.
6. C maximiza simetría, no información: ante conflicto entre conservar información de un motor y mantener simetría, gana la simetría.
7. Contrato vs. documentación: C es un conjunto de identificadores verificables estructuralmente; el significado humano vive en documentación separada y revisable, no en el contrato.
8. Estabilidad de identidad: un identificador F nunca se reutiliza para otro significado. Su documentación evoluciona y puede excluirse de una versión futura de C; su identidad contractual no cambia.
9. Separación de instrumentos: ningún instrumento amplía su contrato durante su ejecución. Si el reconocimiento estático resulta insuficiente, la necesidad de un instrumento dinámico se registra como hallazgo; no se satisface mutando el instrumento actual.

### Contrato v1
Ninguna categoría inventada. Cada candidata debe citar productor explícito (`archivo:línea`) o regla ya versionada que la derive. "Derivable" sin cita no es respuesta válida. El contenido de C v1 es el conjunto de hechos que el reconocimiento ha demostrado compartidos entre ambos motores — no un objetivo de diseño.

### C v1 — contenido
- Unidad base (dentro): la semana como 14 posiciones (7 días × {comida, cena}).
  - Legacy: `dayNames`, `buildPlan.js:2215`; cena condicionada por `n=profile.mealsPerDay`, `buildPlan.js:2216`, `:2435`.
  - Engine2: `huecosBase`, `expandWeekArc.js:69-88`, sobre `MOMENTOS` (`schema.js:19`) y `DAYS_ORDER` (`days.js:10`).

Hoy, el único conjunto de hechos que el reconocimiento ha podido demostrar como compartido es la unidad base.

### Hallazgo (límite del reconocimiento)
El reconocimiento estático, bajo el contrato de C v1, no ha podido demostrar un conjunto compartido de hechos de composición entre legacy y engine2 sin introducir interpretación. Esto NO afirma que tal terreno común no exista; afirma que este instrumento, con estas reglas, no puede certificarlo. El único conjunto de hechos que el reconocimiento ha podido demostrar como compartido es la estructura temporal de la semana. Ninguna candidata inicial de composición sobrevivió al reconocimiento sin introducir interpretación.

### Consecuencia (gobernanza)
C v1 queda congelada con ese alcance. La suficiencia de C v1 para soportar el protocolo de evaluación NO forma parte de este frente y queda heredada explícitamente al Frente B.

### Candidatas excluidas de v1 (consecuencias del contrato, no decisiones del frente)
Ninguna se descarta por criterio de diseño; todas por aplicación estricta del contrato previamente congelado. Cada exclusión separa lo que observó la sonda de lo que el contrato hizo con esa observación.

F1 (verdura):
- Hallazgo del reconocimiento: el productor engine2 introduce lógica adicional respecto al productor localizado en legacy — rama por origen y umbral (`frequencies.js:168-170`), fusión con filtrado (`compositionResolver.js:218`) — ausentes en el campo legacy `combo.V` (`buildPlan.js:1244`).
- Aplicación del contrato: el reconocimiento ya no puede demostrar que ambos productores representen el mismo hecho observable sin interpretación.
- Consecuencia: F1 no entra en C v1.

F2 (proteína):
- Hallazgo del reconocimiento: el productor legacy aplica fallback condicional por `tmpl` (`buildPlan.js:1219`) inexistente en el productor engine2, que en su lugar lanza (`compositionResolver.js:209-213`).
- Aplicación del contrato: el reconocimiento ya no puede demostrar que ambos productores representen el mismo hecho observable sin interpretación.
- Consecuencia: F2 no entra en C v1.

F3 (hidrato):
- Hallazgo del reconocimiento: engine2 no produce el hecho en producción; el único acceso a `tupla.C` es una aserción de test (`compositionResolver.test.js:92`) sin consumidor en `walk/` ni `contracts/`. Legacy sí lo produce (`!!cena._spec.C`, `continuidad.js:37`).
- Aplicación del contrato: al faltar el productor en un lado, no hay hecho compartido; el principio de simetría (6) lo excluye.
- Consecuencia: F3 no entra en C v1.

Identidad de plato:
- Hallazgo del reconocimiento: no existe identificador estable común; legacy no tiene implementación de identidad de combo en el objeto retornado (`identity.js:18` la declara engine2-only); engine2 sí (`comboIdentityKey`, `identity.js:32` → `dish.id`, `assemble.js:22`).
- Aplicación del contrato: regla pre-registrada — si no existe identificador estable común, no hay rescate por traducción.
- Consecuencia: identidad de plato no entra en C v1.

### Identidades preservadas (principio 8)
F1, F2 y F3 conservan su identidad contractual como candidatas a versiones futuras de C, si un reconocimiento posterior demuestra que el terreno común se ha ampliado (p. ej. si un frente de construcción produce en engine2 un productor simétrico del hecho hoy ausente o divergente).

### Evidencia versionada (ancla reproducible)
Reconocimiento por lectura estática estricta sobre el repo vivo en HEAD 3c18f77. Dos instrumentos, ambos SOLO LECTURA, sin ejecución de motores.

Sonda de localización de productores:

| ID | Legacy | Engine2 |
|----|--------|---------|
| F1 | `combo.V`, buildPlan.js:1244 | regla `satisfaceVerdura`, frequencies.js:166 (D-024/D-033) sobre `verdura`, compositionResolver.js:228,256 |
| F2 | `protKey`, buildPlan.js:1219-1223 | `proteinType`, compositionResolver.js:209,252 |
| F3 | `!!cena._spec.C`, continuidad.js:37 (sobre `_spec`, buildPlan.js:701-702) | no existe (solo aserción de test, compositionResolver.test.js:92) |
| Unidad base | dayNames, buildPlan.js:2215; buildPlan.js:2216,:2435 | huecosBase, expandWeekArc.js:69-88 |
| Identidad de plato | no existe (identity.js:18: engine2-only) | comboIdentityKey, identity.js:32 → dish.id, assemble.js:22 |

Sonda de proyección (F1/F2):

| ID | Resultado | Evidencia |
|----|-----------|-----------|
| F1 | introduce lógica | frequencies.js:168-170; compositionResolver.js:218 |
| F2 | introduce lógica | buildPlan.js:1219; compositionResolver.js:209-213 |

### Herencia a Frente B
Dado que el único hecho compartido es el andamiaje temporal, el Frente B hereda la pregunta: ¿sobre qué evalúa el juez la tesis de humanización? B no puede "añadir F1"; solo puede "construir un terreno común nuevo que justifique F1". Esa distinción de gobernanza es consecuencia directa de congelar C v1 ahora.

### Aprendizaje metodológico
F2 es la evidencia central del valor del contrato: la intuición inicial la señalaba como el caso más sólido y el reconocimiento la excluyó al encontrar lógica adicional donde no se esperaba. El contrato obligó a verificar una intuición antes de admitirla como hecho — no impidió la intuición, que es inevitable, sino su promoción sin evidencia. Este es el resultado de más alcance del frente.

## D-048 — Frente B: Tesis, objeto de evaluación y separación de niveles

Fecha: 2026-07-17 · HEAD de referencia: `c315d2e` · Tipo: decisión fundacional

### Contexto
D-045 dejó explícitamente abierta la interpretación de la tesis de humanización ("distinción deliberada de legacy o repetición más realista del mismo fenómeno", DECISIONS.md:2200-2207). D-047 heredó al Frente B la pregunta "¿sobre qué evalúa el juez la tesis de humanización?" (DECISIONS.md:2320). Una micro-verificación documental de solo lectura, anclada a `c315d2e`, constató que no existe formulación operacional de la tesis en el corpus normativo: CLAUDE.md:6 describe el proceso del motor y el mecanismo de migración ("evaluación ciega") sin definir qué se mide; ninguna entrada previa de DECISIONS.md la fija. La presente entrada es por tanto una decisión fundacional, no un hallazgo de reconocimiento.

### Decide
1. Tesis. Engine2 pretende aproximar el proceso de decisión de un nutricionista humano experto mejor de lo que lo aproxima el motor legacy. Es una afirmación sobre el motor, independiente de cualquier diseño experimental.
2. Regla de evidencia. La evaluación del proceso de decisión se realizará a partir de evidencia observable en el plan generado, ya que el proceso interno del motor no constituye un objeto directamente evaluable.
3. Objeto de evaluación. El plan generado por el motor. La definición formal de ese objeto en cada motor no forma parte de esta decisión y queda encomendada al reconocimiento R-1 del Frente B. Toda representación que se construya para hacer el plan observable por un juez humano es un vehículo de observación, no el objeto evaluado; deberá ser proyección fiel del plan, y el protocolo deberá minimizar la influencia de la representación sobre el juicio.
4. Diseño experimental: abierto. Las dos lecturas de D-045 ("distinción deliberada", "repetición más realista") se reclasifican: no son tesis alternativas, sino familias de diseño experimental para contrastar la tesis del punto 1. Su elección pertenece al diseño del protocolo, posterior a esta entrada, junto con la forma del experimento (comparación A/B, evaluación ciega tipo Turing, ranking, preferencia u otras).

### Causa
Separar tres niveles hasta ahora entremezclados — qué afirma el proyecto (tesis), qué entidad se evalúa (objeto), cómo se diseña el experimento (protocolo) — evita dos fallos: que la tesis deba reescribirse si cambia el protocolo experimental, y que la representación, un artefacto propio, se convierta en lo evaluado. La disyuntiva de D-045 se difiere al nivel al que pertenece.

### Consecuencias provisionales para el trabajo del Frente B
Las siguientes consecuencias se derivan del estado actual del repositorio y del alcance de esta decisión. No forman parte de la tesis y podrán revisarse únicamente mediante una decisión posterior que las sustituya explícitamente.

- Descartada la observación asimétrica (juez ve UI legacy y un artefacto ad hoc para engine2): la asimetría de presentación contamina el juicio, incompatible con el punto 3.
- Descartada la observación de estructuras crudas (juez lee objetos serializados): traslada al juez interpretación técnica de estructuras no diseñadas para consumo humano.
- El reconocimiento previo (R-0 del Frente B) constató que no existe hoy ningún artefacto observable por un juez humano que represente un plan de engine2; la construcción de un vehículo de observación es, en consecuencia, trabajo previsible del frente, subordinado a lo que R-1 establezca sobre el objeto.

### Herencia
R-1 (Frente B): documentar formalmente qué constituye "el plan generado" en cada motor — qué produce cada uno, con qué campos y qué semántica puede demostrarse mediante reconocimiento — como base para el diseño de la proyección fiel y, después, del protocolo experimental.

## D-049 — R-1 Frente B: Reconocimiento de productores de plan

Fecha: 2026-07-17 · HEAD de reconocimiento: `6523de9` · Tipo: reconocimiento (lectura estática estricta)

### Qué preguntó R-1
Encomendado por D-048: documentar qué garantiza cada productor que constituye "el plan generado" en cada motor — qué produce, con qué campos, con qué semántica demostrable por lectura estática. Instrumento: solo lectura, sin ejecución. Sin comparar los dos motores.

### Qué encontró
El reconocimiento distingue deliberadamente entre productor identificado y contrato normativo. Las conclusiones se basan exclusivamente en productores localizados mediante lectura estática. Legacy tiene un productor de plan identificado: `buildPlan()` retorna `{days, strategy, weekWarnings, weekProblems, weekScore, qaTrace?}` (`buildPlan.js:2807-2815`), ensamblado en tres niveles (return final; objeto `day`, `:2268-2508`; objeto `meal` vía `composeMeal()` y tres productores adicionales). Detalle y citas por nivel en el informe. Engine2: en el estado actual del repositorio (HEAD `6523de9`), no se ha identificado mediante este reconocimiento un productor del objeto de plan definido por el contrato de shape. Se ha localizado únicamente un productor de `{slots, decisionLog}` (`runWalk.js:412-414`), array plano de 14 huecos, no llamado fuera de sus propios tests. Verificado por triple vía: sin archivo en la raíz de `src/engine2/`, sin clave `days:` construida fuera de tests, sin importadores de engine2 fuera de engine2.

### Dependencia arquitectónica que aparece
El objeto de evaluación fijado por D-048 (el plan generado) está materializado en un solo motor según este reconocimiento. El contrato de shape (`CLAUDE.md:17-25`) es normativo respecto a engine2, y este reconocimiento no ha localizado código que lo cumpla en este HEAD. `reconcile` (Fase 5) no está implementado (`grep` sin resultados). Esto es una ausencia constatada por lectura estática en este estado del código, no una imposibilidad conceptual del motor.

### Hallazgos secundarios (registrados, no resueltos)
- `strategy` en engine2 (`buildWeekArc.js:422`) marcado "metadato pasivo" por el propio código; ninguna función posterior lo consume — se produce y no se propaga.
- `decisionLog` en engine2: dos shapes incompatibles conviven (`buildWeekArc` vs. `runWalk`), sin productor que los fusione. No se ha localizado un `decisionLog` único del plan.
- `meal.metadata.saciedad` en legacy no garantizado en todos los meals (solo en los de `composeMeal()`); `validateWeek` compensa con default (`buildPlan.js:2597`). Hueco en el productor, no en el consumidor.

### Qué quedó fuera
- Comparación entre los dos objetos: fuera del alcance de R-1 por diseño.
- Contenido concreto de `days`/`slots` (qué plato cae en qué hueco): depende de RNG sembrado + estado acumulado; registrado como "requiere ejecución", no ejecutado. Reconocimiento dinámico (R-2) queda nombrado como posibilidad futura, no abierto.
- Qué debe hacer Frente B ante la dependencia arquitectónica: decisión posterior, no la responde R-1.

### Evidencia
Véase Informe R-1 (`docs/evidence/R-1-productores-plan.md`, HEAD `6523de9`), generado exclusivamente mediante lectura estática, sin ejecución de motores.

### Herencia
La decisión siguiente hereda la pregunta: ¿puede Frente B completar el diseño del protocolo antes de que exista el productor de plan de engine2, o debe detenerse en una especificación de requisitos? Es decisión de arquitectura, fuera del alcance de este reconocimiento.

## D-050 — B-A1 Frente B: Arquitectura del frente ante la dependencia del productor de plan

Fecha: 2026-07-17 · HEAD de referencia: `53fc0a7` · Tipo: decisión de arquitectura

### Contexto
D-049 heredó la pregunta: ¿puede Frente B completar el diseño del protocolo antes de que exista el productor de plan de engine2, o debe detenerse en una especificación de requisitos? El reconocimiento constató que el objeto de evaluación fijado por D-048 está materializado en un solo motor: legacy tiene productor identificado (`buildPlan.js:2807-2815`, según R-1); en engine2 el contrato de shape (`CLAUDE.md:17-25`) es normativo y este reconocimiento no localizó código que lo cumpla en ese HEAD.

### Decide
1. Descarte de B-A1-A (diseñar el protocolo completo contra el contrato de shape). No por prudencia general: contradice dos decisiones asentadas. D-047 prohibió construir terreno común a partir de contratos no demostrados; D-049 demostró que en este HEAD el contrato de shape es norma respecto a engine2, no productor existente. Diseñar "como si" el objeto existiera volvería a mezclar especificación con estado observado.
2. Ratificación de B-A1-C con criterio de frontera. Frente B puede decidir únicamente aquello cuya validez no dependa de la implementación concreta del productor de plan de engine2. Todo lo demás solo puede especificarse como requisito. La frontera viene determinada por la dependencia demostrada en D-049, no por conveniencia metodológica.
3. Partición resultante.

    Decisiones posibles en el estado actual del repositorio (normativa del protocolo): qué constituye evidencia admisible; reglas de cegado; reglas de comparación; criterios de aceptación/rechazo; requisitos que deberá cumplir cualquier representación para ser considerada proyección válida. Nada de esto presupone que engine2 produzca hoy un plan. (La tesis que contrasta el experimento está ya fijada en D-048 y no se redecide aquí.)

    Especificaciones posibles en el estado actual del repositorio: las propiedades que deberá satisfacer el productor de plan; las que deberá satisfacer la proyección; las condiciones de fidelidad que deberán demostrarse cuando el productor exista. Regla de lenguaje: siempre obligación ("deberá"), nunca descripción ("es").

    Decisiones diferidas por dependencia demostrada: la implementación concreta del vehículo de observación; la verificación de fidelidad de ese vehículo; la validación experimental del protocolo completo. Las tres dependen del productor ausente.
4. Inversión de la dependencia. El productor de plan de engine2 deja de ser solo una deuda del motor con su contrato de shape; pasa a ser una dependencia contractual del protocolo de evaluación. El protocolo pasa a fijar parte del contrato observable que deberá satisfacer el productor de plan. La implementación del productor continúa siendo responsabilidad del motor; los criterios para considerarlo evaluable pasan a venir definidos parcialmente por Frente B. Esto evita que el futuro frente de construcción implemente un objeto correcto para el motor pero insuficiente para el protocolo.
5. Resolución. Frente B no se suspende. Su siguiente trabajo no es diseñar el vehículo, sino redactar la especificación normativa del objeto de plan observable que el productor deberá materializar: qué propiedades mínimas deberá exponer para que una proyección fiel y un protocolo ciego sean posibles. Conforme a B-A2-B, esa especificación vivirá como documento versionado propio, separado de este registro (DECISIONS.md registra por qué se decidió y qué gobernanza introduce; la especificación es un artefacto normativo que evolucionará antes de estabilizarse). Su ubicación se determinará tras inspección de las convenciones documentales existentes del repositorio; solo si no existe lugar claramente adecuado se creará uno. La especificación se ratificará con asiento posterior.

### Alcance
Decisión documental; ningún cambio de código. Ninguna afirmación de este asiento describe estado de engine2; toda referencia a su plan es normativa.

### Herencia
Frente B: redacción de la especificación normativa del objeto de plan observable. Futuro frente de construcción del productor: recibirá esa especificación como criterio de aceptación parcial.

## D-051 — Corrección del contrato de shape: cita muerta y formulación de garantía mínima

Fecha: 2026-07-18 · HEAD de referencia: `68433b8` · Tipo: corrección normativa

### Contexto
Una micro-verificación documental (sesión 2026-07-17, solo lectura sobre `main @ 68433b8`), previa a la redacción de la especificación normativa encomendada por D-050, constató una doble contradicción entre el contrato de shape (`CLAUDE.md:17-25`) y el productor de plan de legacy identificado por R-1 (D-049): (1) el contrato afirma "verificado en buildPlan.js:2780", pero esa línea contiene el cierre de un bucle ajeno al return; el return real está en `buildPlan.js:2808-2815`; (2) el contrato afirma que ambos motores devuelven "EXACTAMENTE" un conjunto de claves que excluye `qaTrace`, mientras el productor real emite `qaTrace?` condicionalmente bajo el flag `QA_TRACE` (spread en `buildPlan.js:2814`). `qaTrace` no aparece mencionado en ninguna línea de `CLAUDE.md`.

### Decide
1. Corrección de la cita. La referencia de verificación pasa de `buildPlan.js:2780` a `buildPlan.js:2808-2815`, acotada al productor legacy (único con productor identificado en este estado, según D-049).
2. Reformulación del contrato como garantía mínima. "Ambos motores devuelven EXACTAMENTE estas claves" se sustituye por "Todo productor de plan deberá garantizar la presencia de estas claves". La intención del contrato siempre fue fijar qué pueden asumir los consumidores, no inventariar el return. La enumeración exhaustiva era una afirmación más fuerte que esa intención, y el código la falsifica bajo `QA_TRACE` activo.
3. Estatus de los campos instrumentales. Los campos instrumentales o condicionados por mecanismos de depuración (p.ej. `qaTrace` bajo `QA_TRACE`) no forman parte del contrato y no podrán ser utilizados por consumidores como requisitos funcionales. Esta regla es genérica por diseño: futuros campos instrumentales quedan cubiertos sin necesidad de nueva corrección normativa.

### Alcance
Corrección documental de `CLAUDE.md` exclusivamente; ningún cambio de código. Quedan expresamente fuera: el hueco de `meal.metadata.saciedad` (registrado en D-049), los productores parciales de `decisionLog` en engine2 (ídem), `reconcile`, y todo contenido de la especificación normativa de Frente B, que se redactará sobre el contrato ya corregido.

### Herencia
La especificación normativa del objeto de plan observable (D-050) se redacta sobre esta versión del contrato, sin necesidad de cargar excepciones a la norma superior.

## D-052 — Ratificación de la especificación normativa del objeto de plan observable v1.0

Fecha: 2026-07-18 · HEAD de referencia: `9adbd87` · Tipo: ratificación de documento normativo

### Contexto
D-050 encomendó a Frente B, ante la dependencia demostrada del productor de plan de engine2 (D-049), redactar la especificación normativa del objeto de plan observable en vez de diseñar el vehículo de evaluación completo. B-A1-C invirtió la dependencia: el productor de plan de engine2 dejó de ser solo deuda del motor con su contrato de shape y pasó a ser dependencia contractual del protocolo de evaluación. Esa inversión exigía un criterio de aceptación externo al motor. B-E1→B fijó además que ese criterio debía ser agnóstico de motor: la simetría del protocolo requiere que ambos planes respondan a la misma norma. Agnóstica no significa mínimo común denominador: si la evaluación requiere una propiedad que un motor no expone, la norma la exige igual y la no conformidad queda registrada como deuda de ese motor.

`docs/spec/plan-observable.md` v1.0 satisface ese encargo. Es, además, el primer documento del género `docs/spec/` (D-050/B-A3-A), por lo que este asiento inaugura el género y crea el directorio.

### Decide
1. Ratificación de `docs/spec/plan-observable.md` v1.0 como especificación normativa del objeto de plan observable, con la fuerza normativa que le asigna su propio §8.4 desde esta ratificación.
2. Inauguración del género `docs/spec/`. El directorio se crea con este documento como primer ocupante; futuros documentos normativos de alcance equivalente deberán seguir su convención de identidad estable y versionado (§8).
3. Principio emergente: verificabilidad sobre el objeto terminado (§0.4). No precedió a la redacción de la especificación; emergió de ella. Retrospectivamente explica la cadena D-048 (se evalúa el plan, no el proceso) → D-049 (se reconoce el productor, no el motor) → D-050 (se puede normar el objeto sin que exista implementación). El documento define condiciones de existencia —cuándo hay un plan conforme, una proyección fiel, conformidad, elegibilidad para evaluación— y no descripciones del sistema.
4. Resolución de forks abiertos en la sesión de redacción:
   - F-S1→A: el documento se nombra `plan-observable.md`, sin prefijo de ID. La identidad del documento es estable y los asientos que la ratifican pertenecen a su historia, no a su nombre (§8.3). La convención con prefijo de ID es propia del género evidencia, ligado a hechos fechados, y no se traslada al género especificación.
   - F-S2→B: el contrato (§4) desarrolla estructura interna de `days` bajo la regla de contención (§4.0), que eleva el criterio de corte del redactor a norma permanente: ninguna obligación estructural futura podrá introducirse sin justificar su necesidad para la evaluación.
   - F-S3→A: la verificabilidad se eleva a principio rector (§0.4), con la autosuficiencia del objeto (§4.7) como su aplicación concreta al contrato.

### Alcance
Decisión documental; ningún cambio de código. Se crean dos archivos: `docs/spec/plan-observable.md` (contenido normativo) y este asiento (ratificación). Ninguna afirmación de la especificación ni de este asiento describe estado actual de legacy ni de engine2; toda referencia a los motores es normativa o de posición de conformidad (§7.2).

### Herencia
Legacy queda en posición verificable con verificación de conformidad pendiente (§7.2.1, §7.3). engine2 queda en posición pendiente de productor, con esta especificación como criterio de aceptación de ese productor futuro (§7.2.2). §7.5 convierte la conformidad verificada en precondición de entrada a la evaluación comparativa: ningún plan podrá evaluarse sin que su motor haya sido verificado contra esta norma.

## D-053 — Procedimiento de artefactos de verificación de conformidad: ubicación/forma y doble ancla de hash

Fecha: 2026-07-18 · HEAD de referencia: `0ffc686` · Tipo: decisión de procedimiento

### Contexto
D-052 ratificó `docs/spec/plan-observable.md` v1.0 y dejó a legacy en posición verificable con verificación pendiente (§7.2.1). La primera ejecución real de esa verificación (legacy contra §4, sobre un plan generado por la ruta de producción) expuso dos huecos de procedimiento no resueltos por la especificación: dónde y en qué forma vive el artefacto de verificación que exige §7.3, y cómo ancla ese artefacto un hash cuando el objeto verificado no resulta reproducible byte a byte entre corridas. Los resultados de esa verificación (veredictos cláusula a cláusula) viven en su propio artefacto de evidencia; este asiento registra únicamente las dos decisiones de procedimiento reutilizables para toda verificación futura contra cualquier especificación de `docs/spec/`.

### Decide
1. **F-V1 — Ubicación y forma de artefactos de verificación de conformidad.** Los artefactos que registran una verificación de conformidad (§7.3) viven en `docs/evidence/<nombre-spec>/` — una subcarpeta por especificación, un linaje de evidencia por norma. La forma sigue la convención de facto establecida por `docs/evidence/R-1-productores-plan.md` (encabezado HEAD/instrumento/fecha, secciones numeradas, tabla de veredictos), declarada explícitamente en cada artefacto como convención heredada, no como exigencia de la especificación verificada, mientras ninguna especificación la normalice por sí misma. Causa: §7.3 exige que la verificación quede "registrada como evidencia versionada" sin prescribir, por sí misma, ubicación ni forma; la ruta `docs/evidence/` solo aparece entre paréntesis en §7.0, cláusula de ámbito distinto (estado de conformidad de un motor, no artefacto de verificación individual). La ubicación se infiere por cercanía terminológica entre ambas cláusulas, no por prescripción literal de §7.3 — ambigüedad registrada como candidata a ciclo §8.2 de la propia especificación.
2. **F-V2 — Doble ancla de hash.** Toda verificación de conformidad registra dos hashes SHA-256 del objeto de plan observado: (i) el del objeto completo, tal como lo emite el productor, aunque no resulte reproducible entre corridas — documentando en ese caso la causa observada de la no reproducibilidad; y (ii) el de una proyección estable, cuyo criterio de proyección sea citable y esté versionado en el repositorio, como ancla reproducible por terceros. Causa: el primer uso de la norma reveló que el objeto que el productor emite puede no ser reproducible byte a byte pese a seed determinista documentada; el ancla de verificación debe sobrevivir a ese hecho sin ocultar lo que el productor realmente emite ni renunciar a la reproducibilidad que la evidencia versionada requiere.

### Alcance
Decisión de procedimiento; ningún cambio de código, de la especificación `plan-observable.md`, ni de `buildPlan.js`. Este asiento no registra resultado de conformidad alguno — los veredictos de la primera verificación (legacy contra §4) viven en su propio artefacto de evidencia, ratificado por separado.

### Herencia
F-V1 y F-V2 rigen la forma de todo artefacto de verificación futuro bajo `docs/evidence/`, contra cualquier especificación de `docs/spec/` — no solo `plan-observable.md`. Las dos ambigüedades de redacción identificadas por F-V1 y por la nota de alcance sobre estabilidad de identificadores (§4.2) quedan como candidatas al ciclo §8.2 de `plan-observable.md`, registradas en el artefacto de evidencia correspondiente, no en este asiento.

Referencias: D-048, D-049 (con `docs/evidence/R-1-productores-plan.md`), D-050, D-051, `CLAUDE.md:17-28`.

## D-054 — Ratificación de la especificación del protocolo de evaluación v1.0

Fecha: 2026-07-18 · HEAD de referencia: `b5684be` · Tipo: ratificación de especificación

### Contexto
`docs/spec/plan-observable.md` v1.0 (D-052) anuncia y delega en un documento propio el diseño del protocolo ciego de evaluación (`docs/spec/plan-observable.md:13`, §1.2.b) y la definición de las unidades temporales de `days` (§4.2.1, `docs/spec/plan-observable.md:49`). Antes de redactar esa segunda especificación se ejecutaron dos reconocimientos de solo lectura sobre HEAD `b5684be` — uno sobre las cláusulas madre y los invariantes de facto del protocolo de medición ya practicado en `analysis/` y `docs/evidence/`, otro sobre las unidades temporales que ese mismo protocolo practica — sellados como evidencia versionada en `docs/evidence/protocolo-evaluacion/2026-07-18-R-protocolo-de-facto.md`. El reconocimiento precedió a la redacción porque existía práctica evaluativa consolidada cuya observación debía fundar la norma — evidencia antes que norma nueva, precedente ya establecido por `plan-observable.md` respecto de legacy.

### Decide
1. **Ratificación.** Se ratifica `docs/spec/protocolo-evaluacion.md` v1.0 como segunda especificación del género `docs/spec/`, en cumplimiento de la delegación de `docs/spec/plan-observable.md:13` y §1.2.b (`docs/spec/plan-observable.md:21`).
2. **Procedencia.** La especificación se funda en los dos reconocimientos de solo lectura sobre HEAD `b5684be` sellados en `docs/evidence/protocolo-evaluacion/2026-07-18-R-protocolo-de-facto.md`.
3. **Invariantes de facto clasificadas por necesidad.** Se elevan a obligación (§5) solo las invariantes necesarias para reproducibilidad y auditabilidad del proceso de medición; las invariantes de mera uniformidad documental (forma del artefacto, fecha ISO, nomenclatura de archivo) permanecen como convención de facto, no como obligación normativa (F-P1-B).
4. **Semillas como propiedad, no como convención única.** §5 norma el rango de semillas como propiedad (secuencial, contiguo, de orden conocido, con punto inicial declarado) sin fijar una convención única de punto inicial, porque el reconocimiento demostró dos convenciones vivas (0 y 1 como origen) y la evidencia no obliga a unificarlas (F-P2-B).
5. **Cegado normado como propiedades, sin procedimiento.** §6 norma el cegado como un conjunto de propiedades verificables (no inferencia de productor, transformación común, reproducibilidad y auditabilidad), sin prescribir procedimiento, porque no existe todavía práctica de cegado que observar y la norma no debe reconstruir prácticas inexistentes (F-P3 reformulado).
6. **PRNG normado como capacidad.** §5 exige un PRNG determinista, identificado de forma inequívoca e idéntico entre los objetos comparados, sin prescribir una implementación concreta, pese a que el reconocimiento observó `mulberry32` como implementación unánime de facto (I-1) — la unanimidad observada no se eleva a exigencia de implementación (F-P4-A).
7. **Principio transversal.** Se adopta como principio rector de esta especificación (§0) que norma propiedades e invariantes del proceso de evaluación, nunca implementaciones concretas — mismo principio que gobierna `docs/spec/plan-observable.md` respecto del objeto evaluado.
8. **Definiciones de §2 fundadas en la micro-R.** La semana como unidad de muestreo y el día como unidad de observación se fijan porque son la práctica unánime observada en el reconocimiento (Sección 2, Objetivo 1 del artefacto de evidencia). El nivel de agregación de la métrica se introduce como definición propia porque el reconocimiento demostró métricas operando a niveles distintos (comida y día) dentro de una misma unidad de muestreo (`analysis/gate2b_measure.test.js:401-403`, citado en el artefacto de evidencia).
9. **Precondición del cegado para Fase 7.** La nota normativa de §6 —registro como evidencia versionada de la primera instanciación del cegado antes de toda evaluación de Fase 7— se ratifica como precondición normativa de entrada a esa evaluación, análoga en lógica a §7.5 de `docs/spec/plan-observable.md` (`docs/spec/plan-observable.md:110`).

### Alcance
Decisión de ratificación de una especificación normativa; docs-only. No registra conformidad ni resultado de campaña de ningún motor. No modifica `docs/spec/plan-observable.md` ni el procedimiento de D-053.

### Herencia
`docs/spec/protocolo-evaluacion.md` v1.0 rige, desde esta ratificación, el proceso de evaluación comparativa de motores, en los términos de §1-§8 del propio documento. Toda modificación futura deberá ratificarse por nuevo asiento e incrementar la versión, conforme a su propio §8.2.

Referencias: D-048, D-050, D-052, D-053, `docs/spec/plan-observable.md`, `docs/evidence/protocolo-evaluacion/2026-07-18-R-protocolo-de-facto.md`.

## D-055 — [2026-07-18] Reconciliación de frentes heredados (F-E3, F-E1/F-B2) e inventario de conformidad §5 del baseline de variedad de verdura

- Contexto: la sesión abrió con una secuencia heredada de frentes
  (F-E3 → F-E1/F-B2 → F-E2 diferido → mecanismo de identidad) formulada
  antes de D-044/D-045/D-046. El reconocimiento del repositorio (git grep
  del literal 49,8/49.8 y de las perífrasis "fantasma"/"conversacional";
  git diff 7024bda..8889232 sobre src/ y catálogo; git log de los ficheros
  tocados; títulos D-044..D-047) falsificó la premisa de pendencia de los
  dos primeros frentes y del mecanismo.
- Decisión/Hallazgo:
  1. F-E3 (retirada del fantasma ~49,8% de docs) se declara satisfecho
     con anterioridad por D-042. El censo no halló ninguna ocurrencia en
     docs vivos: todas las apariciones restantes son asientos históricos
     (append-only, intocables), evidencia sellada, o la definición
     normativa de "cifra fantasma" en la propia spec. Sin PR.
  2. F-E1/F-B2 (ancla permanente de baselines) se declara satisfecho por
     la tríada: `docs/evidence/variedad-verdura/baseline-variedad-verdura.md`
     (baseline pre-mecanismo, sellada a 7024bda), evidencia
     `veg_variety_engine2_paso5.*` (medición post-mecanismo), y D-045
     (cierre F-M con impacto registrado, criterio vi de D-044). Sin
     re-medición: el artefacto pre-norma queda como evidencia sellada
     válida a su commit; su contrato de reproducción declara el commit
     como invariante, por lo que no describe el motor vigente a HEAD y
     no debe hacerlo.
- Inventario de conformidad del baseline frente a §5 de
  `docs/spec/protocolo-evaluacion.md` v1.0 (primer uso operacional de la
  norma, en modo auditoría retrospectiva sobre artefacto anterior a ella):
  - Cumple: §5.2 (doble ancla), §5.3 (HEAD declarado), §5.4
    (admisibilidad; su §7 es el acto de retirada que la norma luego
    generalizó), §5.5 (semillas 1..500 con punto inicial explícito),
    §5.6 (N=500 declarado).
  - Carencia 1 (§5.1): self-check de determinismo declarado solo para el
    runner de engine2 ("run1 === run2 debe imprimir true"); el runner de
    legacy no declara self-check. Carencia documentada, no subsanada: el
    artefacto es evidencia sellada y anterior a la norma.
  - Carencia 2 (§5.8): los niveles de agregación de las 4 métricas son
    inferibles desde su §3 pero no están declarados explícitamente por
    métrica. Misma condición: documentada, no subsanada.
- Candidata a revisión del protocolo (para futura §8.3.2, no incorporada
  a la spec por este asiento): §5.7 exige PRNG "idéntico entre todos los
  objetos sometidos a una misma comparación", pero la norma no define
  qué constituye "una misma comparación". El baseline publica dos líneas
  base en tablas paralelas declarando en su §6 que NO son un delta
  atribuible al algoritmo; si eso es o no "una misma comparación" a
  efectos de §5.7 es indecidible con el texto vigente. Laguna descubierta
  por el primer intento de aplicar la norma a un artefacto real.
- Causa/Lección: los traspasos entre sesiones pueden describir frentes
  extintos; el reconocimiento del repositorio prevalece sobre el estado
  heredado. El primer uso de §5 no requirió excepciones ni
  interpretaciones ad hoc: detectó dos carencias reales y una laguna
  real, que es el comportamiento esperado de la norma.
- Sin cambios de código. Sin cambios en la spec. Evidencia sellada
  intacta.

## D-056 — Frente A / Fase 7: Orquestador de materialización del plan observable (`materializePlan.js`)

Fecha: 2026-07-18. Decide: Javi. HEAD de reconocimiento: `5e7eb5c` (R-A y R-A2 ejecutadas sobre ese estado).

Contexto
§7.5 de `docs/spec/plan-observable.md` bloquea toda evaluación comparativa para motores sin verificación de conformidad registrada. R-A constató: engine2 en posición "Pendiente de productor" (per §7.2), sin artefacto de conformidad, sin instanciación de cegado (nota §6). R-A2 midió la distancia cláusula a cláusula y falsificó el encuadre implícito de "completar funcionalidades": las estructuras existen (arco, walk, identidad, strategy, dos decision logs con causa), pero no existía el componente cuya responsabilidad fuera materializar el objeto observable de §4. El frente es de materialización, no de invención: el orquestador no decide nada; ensambla lo ya decidido.

Forks ratificados
F-A2a — orden de ataque de las precondiciones de Fase 7. Productor primero; conformidad §7.5 después; cegado (§6) al final. Causa: el productor es obligatorio bajo cualquier resolución futura del Frente B (§4 no depende del contenido de C), es el camino crítico, y el cegado carece de objeto sin dos planes que cegar. La herencia de D-047 al Frente B (suficiencia de C para el juez) condiciona qué se compara, no si los motores están en posición de comparar; no bloquea esta secuencia.

F-A3a — `weekScore: null`. El productor materializa siempre la clave (cumple §4.5); el valor expresa explícitamente "no disponible", no "valor perfecto" ni semántica aparente. Causa: §4.5 exige presencia sin obligación semántica; el gate de tipo ejecutado sobre `CLAUDE.md:17-28` confirmó que el contrato de shape exige presencia de claves, no tipo, y que el valor de `weekScore` en engine2 estaba explícitamente reservado a decisión de Fase 7 ("placeholder o derivado"). `null` no es una omisión ni una deuda: es la ejecución de esa reserva. Queda prohibido "corregirlo" a número sin asiento que derogue este. Alternativa descartada: constante numérica (p. ej. 100), rechazada por introducir semántica aparente donde no la hay.

F-A4b — `decisionLog` único por concatenación, sin normalización de shape. El orquestador concatena los dos logs existentes (arco primero, walk después), entradas intactas. Causa: §4.6 exige una única colección con entradas autosuficientes; no exige homogeneidad estructural. Normalizar ahora sería diseño por anticipación; se convertirá en frente propio solo si aparece necesidad real. Control de mutación observado: retornar un solo log hace caer en rojo los tests de cardinalidad §4.6 (esperado 32, recibido 15).

F-A5a — `weekWarnings: []`, `weekProblems: []`. Causa: §4.4.1 admite colección vacía como conforme. Un validador de engine2 es otro sujeto con su propio problema de diseño (qué validar, con qué criterios, sin scoring) y no es precondición de §7.5. Separar productor y validador preserva la arquitectura que ambas specs imponen.

F-A6 — nombre y ubicación: `src/engine2/materializePlan.js`. Causa: el nombre expresa la responsabilidad exacta (materializa; no genera, no decide, no valida, no puntúa) y no queda ligado a engine2-como-algoritmo, dejando abierta la existencia futura de otros materializadores.

Hallazgo — identidad §4.2.5 verificada por observación, no por recomputación
Durante la fase de tests se constató que los campos crudos de combo (`tmpl/P/C/V/V2/S/cookM`) no sobreviven a `loadCatalog()`: el catálogo materializado solo garantiza los `REQUIRED_FIELDS` de `schema.js:33-44`. La aserción de identidad se corrigió para verificar §4.2.5 por igualdad de contenido de dos ocurrencias observadas en el objeto — el mismo instrumento con que se verificó legacy en su artefacto de conformidad. Consecuencia metodológica deliberada: ambos motores quedan sometidos al mismo criterio observacional de identidad, lo que fortalece la simetría del protocolo de Fase 7. Se deja constancia además de la distinción viva (heredada a Frente B): identidad dentro de engine2 (resuelta, `identity.js`) e identidad compartida entre motores (excluida de C v1 por D-047) son preguntas distintas.

Candidata registrada (sin urgencia, no materia de este frente)
Tercera copia privada e idéntica de `findDish` (en `expandWeekArc.js:38-44`, `runWalk.js:116-122` y ahora `materializePlan.js`). Deuda técnica localizada; extraerla ahora violaría un-concern-por-PR. Espera acumulación.

Evidencia
Rojo inicial observado (módulo inexistente) → verde 16/16 → suite completa 880/880 incluidos los 4 tripwires (32/32) → mutación discriminante observada y revertida. Sin cambios en `buildWeekArc.js`, `runWalk.js`, `expandWeekArc.js` ni catálogo. Determinismo asertado por byte-igualdad de doble invocación.

Secuencia sellada (pasos restantes del frente)
(2.5) Gate de existencia del productor sobre `main` post-merge → (3) R de conformidad §7.5 por el instrumento de legacy: generación real + observación del objeto → (4) artefacto gemelo versionado en `docs/evidence/plan-observable/` → (5) engine2 a posición "Verificable con verificación de conformidad registrada" → (6) instanciación del cegado per nota normativa §6, registrada como evidencia versionada antes de evaluación alguna.

## D-057 — Frente A / Fase 7: engine2 alcanza posición "Verificable con verificación de conformidad registrada" (§7.5)

Fecha: 2026-07-18. Decide: Javi. HEAD: `57676ff`. Artefacto de evidencia: `docs/evidence/plan-observable/2026-07-18-engine2-conformidad-v1.0.md` (mergeado en `57676ff`, generado sobre `569fc1c`).

Contexto
D-056 selló el orquestador `materializePlan` y fijó la secuencia restante del frente: gate de existencia → R de conformidad §7.5 → cambio de posición → cegado (§6). El gate de existencia se superó sobre `main` (punto de entrada único, test verde 16/28, suite 880/880). La R de conformidad §7.5 se ejecutó por el instrumento simétrico al de legacy —generación real + observación del objeto retornado, no lectura estática— y produjo el artefacto de evidencia versionado que §7.5 exige.

Decisión
engine2 pasa de "Pendiente de productor" (§7.2) a "Verificable con verificación de conformidad registrada" (§7.5). El bloqueo que §7.5 imponía sobre la entrada de engine2 en evaluación comparativa queda levantado. Causa: existe productor identificado por evidencia versionada (`materializePlan`, artefacto de conformidad `57676ff`) cuyo objeto de plan satisface el contrato §4 de `plan-observable.md` — 12/13 cláusulas conformes, 1 no aplicable (§4.0), 0 no conformidades.

Propiedades conocidas del objeto (no son no-conformidades)
Se asientan como propiedades observadas y versionadas, para que ninguna se relea en el futuro como defecto o deuda:

1. §4.4.2 conforme vacuamente. `weekWarnings`/`weekProblems` son `[]` siempre por diseño (F-A5a): la autosuficiencia por elemento se satisface por ausencia de elementos, no sustantivamente. Es propiedad del productor tal como está hoy, no carencia de la generación. La construcción de un validador de engine2 —que poblaría estas colecciones con contenido real— es sujeto distinto, fuera de este frente. Divergencia sustantiva con legacy (que generó `weekWarnings` con contenido): ambos motores son conformes a §4.4.1, pero difieren en si el objeto exhibe avisos observables. Esta divergencia es materia del Frente B (interpretación del juez), no de conformidad.
2. §4.2.5 verificada bajo seed con repetición. La identidad entre dos ocurrencias del mismo plato se verificó por observación (igualdad de contenido, sin ejecutar motor), pero requirió `seed=1` porque la seed primaria del fixture (`seed=0`) no produce `leftoverDays` y por tanto no exhibe repetición de plato. Ambas seeds quedan versionadas en el artefacto. La propiedad se cumple; su verificación necesitó una segunda generación, documentada.

Simetría metodológica (consecuencia para Fase 7)
Ambos motores quedan verificados por el mismo instrumento observacional: generación real + observación del objeto, identidad por igualdad de contenido. El artefacto de engine2 es comparable línea a línea con el de legacy. Punto de divergencia legítima explícito: §4.6 (`decisionLog`) es verificación sustantiva en engine2 (colección presente, cardinalidad 32 = 17 arco + 15 walk, heterogeneidad de shape por F-A4b sin normalizar) frente a condicional no disparada en legacy (ausente). La reproducibilidad del artefacto de engine2 es, de hecho, más estricta que la de legacy: byte-identidad en 3 procesos separados sobre el objeto completo, sin campos volátiles que proyectar.

Estado de la secuencia D-056
Cubierto: productor (D-056), gate de existencia, conformidad §7.5 (este asiento). Pendiente único: instanciación del cegado per nota normativa §6, que debe registrarse como evidencia versionada antes de cualquier evaluación de Fase 7. Ninguna evaluación comparativa puede ejecutarse hasta que el cegado esté instanciado y versionado.

## D-058 — Frente A / Fase 7: cierre del Frente A y transferencia de la instanciación del cegado al Frente B

Fecha: 2026-07-18. Decide: Javi. HEAD: `0e21a8e`. R de referencia: R-A9 (reconocimiento del cegado §6 y su contexto procedimental, ejecutada sobre `0e21a8e`).

Contexto
D-056 fijó la secuencia del Frente A y situó "instanciación del cegado (§6)" como su último paso pendiente. R-A9 se ejecutó para reconocer qué exige §6 y qué queda por diseñar antes de instanciarlo. Su resultado reencuadra ese paso: no es un eslabón acotado del Frente A, sino trabajo subordinado al diseño del protocolo de evaluación.

1. Hechos observados (resultado de R-A9)
Afirmaciones fundadas en la R, con la evidencia que las sostiene:

* No existe implementación previa del cegado. Grep exhaustivo de código y scripts (`cegad|cegar|blind|ciego|anonimiz`) por `src/`, `analysis/`, `scripts/`: cero resultados fuera de documentación. El único artefacto candidato a práctica de-facto (`docs/evidence/protocolo-evaluacion/2026-07-18-R-protocolo-de-facto.md`) trata otra materia (invariantes de medición y unidades temporales) y no discute el cegado. La norma vigente (D-054 pt.5) ya declaraba por escrito que no existe práctica de cegado que observar.
* Las dependencias identificadas pertenecen al diseño del protocolo, no al productor. La instanciación del cegado depende de cuatro decisiones abiertas que son propiedades del experimento, no del motor: (a) el diseño experimental / forma de la comparación, declarado abierto en D-048 pt.4; (b) el vehículo de observación para el juez humano, declarado inexistente y "trabajo previsible" en D-048 (`DECISIONS.md:2346`); (c) la relación entre "C v1" (D-047) y "proyección" (`plan-observable.md` §2), nunca identificadas ni derivadas entre sí; (d) la frontera entre "contenido" legítimo y "rasgo ajeno al contenido" que §6.1 obliga a neutralizar, no trazada por ninguna norma —con la tabla de candidatos de fuga observados (presencia de `decisionLog`, `weekScore` número vs `null`, `weekWarnings` con contenido vs `[]`) sin clasificar.
* Encuadre: el cegado es frente constituyente sobre vacío observado, no formalización de práctica existente —a diferencia de §5 (reproducibilidad), que sí tuvo práctica de-facto extensa que formalizar.

2. Decisión de gobierno

* El objetivo del Frente A se considera alcanzado con la existencia del productor (`materializePlan`, D-056) y la conformidad §7.5 registrada de engine2, que lo situó en estado "Verificable con verificación de conformidad registrada" (D-057). Ese era el objetivo declarado del frente: dejar engine2 en condiciones de ser sometido a verificación estructural para Fase 7.
* R-A9 observa que la instanciación del cegado requiere decisiones cuyo sujeto es el protocolo de evaluación y no el productor; por ello, ese trabajo se transfiere al Frente B. Las tres dependencias (b), (c) y (d) del punto 1 estaban ya explícitamente heredadas a Frente B por D-047/D-048; esta transferencia las reúne con la instanciación del cegado bajo el mismo gobierno, sin duplicar frentes.
* El Frente A se declara cerrado. El siguiente ciclo comienza como apertura del Frente B (diseño del protocolo de evaluación), no como continuación del Frente A.

3. Corrección de la secuencia de D-056
El punto (6) de la secuencia sellada en D-056 ("instanciación del cegado per nota §6") no era, como allí se supuso, el último paso del Frente A: es el primer sujeto del Frente B. D-056 no se deroga; se anota aquí que su secuencia identificó correctamente la dependencia (cegado antes de evaluación) pero la atribuyó al frente equivocado. La lección es la ya versionada en D-055: los traspasos y las secuencias envejecen; la R sobre el repo prevalece.

Estado resultante
Frente A: cerrado, objetivo cumplido. Cegado (§6): transferido a Frente B, no instanciado, bloqueante de toda evaluación de Fase 7 hasta que se instancie y versione. Frente B: por abrir, con sujeto = diseño del protocolo de evaluación (representación que consume el juez, vehículo de observación, identificación C⇿proyección, frontera contenido/origen, diseño experimental, e instanciación del cegado sobre lo anterior).

## D-059 — Frente B: apertura formal sobre su R-0 de reconocimiento
Fecha: 2026-07-19. Decide: Javi. HEAD: `922d4f6`. Evidencia: R-0 de reconocimiento del Frente B (`docs/evidence/protocolo-evaluacion/R-0-reconocimiento-frente-B.md`, versionado en `922d4f6c9e889a3bddc444d7fce105ec95851bb5`, ejecutado sobre `c41558e`).

1. Hecho nuevo
El Frente B (diseño del protocolo de evaluación, sujeto declarado en D-058) queda formalmente abierto. Su acto fundacional es el R-0 referido: una re-derivación completa desde fuentes primarias versionadas (raíces `DECISIONS.md` D-047/D-048 y `docs/spec/protocolo-evaluacion.md` §6/§6.1), con criterio de inclusión declarado dentro del propio artefacto (`R-0-reconocimiento-frente-B.md:117-120`).

2. Decisión de gobierno
El R-0 pasa a ser el fundamento operativo del Frente B. Toda estructuración posterior del frente parte de las afirmaciones que ese artefacto sostiene desde fuentes primarias, no de síntesis heredadas de reconocimientos anteriores.

3. Efecto sobre el fundamento
Las afirmaciones heredadas de R-A9 que no superaron el criterio de inclusión del R-0 dejan de formar parte del fundamento del Frente B. No se borran ni se deroga D-058, que las recogió de buena fe como resultado de R-A9: conservan su valor histórico como antecedente, pero carecen de portancia normativa sobre el frente. El fundamento vigente es únicamente lo que el R-0 sostiene.

4. Justificación
La justificación metodológica de qué sobrevivió y qué no reside en el propio R-0 y en su criterio de inclusión (`R-0-reconocimiento-frente-B.md:117-120`); este asiento no la reproduce. El fundamento del Frente B queda limitado a afirmaciones re-derivables desde fuentes primarias versionadas, conforme al criterio de inclusión declarado en el R-0.
Estado resultante
Frente B: abierto, fundamento = R-0 versionado. Cegado (§6): sin cambios — transferido, no instanciado, bloqueante de Fase 7 (D-058). Próximo sujeto del frente: estructuración a partir del R-0.

## D-060 — Frente B: La identificación del objeto de evaluación pertenece al plano contractual, no al de las implementaciones

Fecha: 2026-07-21 · HEAD de referencia: `2d0c194` · Tipo: resolución normativa (interpretación de corpus vigente)

**Contexto.** D-048 p.3 fijó como objeto de evaluación "el plan generado por el motor" y encomendó a reconocimiento posterior su definición formal. La cadena de reconocimientos subsiguiente mantuvo abierta la cuestión de cuál era ese objeto, formulándola como una elección entre implementaciones candidatas. Esta entrada resuelve que esa formulación situaba la pregunta en el nivel equivocado. No introduce norma nueva: interpreta el corpus ya ratificado.

**Resolución.**

1. Se planteó si el corpus debía identificar el objeto de evaluación mediante la elección de una implementación concreta.

2. De la interpretación conjunta de `docs/spec/plan-observable.md` §0, §1, §2 y §4 se sigue que el término "plan observable" está definido **constitutivamente** por el contrato:
   - §2 introduce "plan observable" bajo el encabezado "Definiciones", en la forma canónica *definiendum : definiens* ("objeto que satisface el contrato de §4, con independencia de su origen"), sin modo obligación.
   - §0.1 reserva el modo "deberá" para los enunciados normativos; la definición de §2 no lo usa, luego es definición, no obligación adicional sobre una entidad previamente identificada.
   - §0.4 exige que toda obligación sobre el objeto se verifique por observación del objeto terminado, sin conocer el proceso de generación; §1.1 define el objeto como lo que un productor materializa para evaluación, no como el materializador.
   - Las obligaciones relativas a productores/motores pertenecen a un nivel normativo distinto, expresamente acotado (§1.2.c, §1.3): regulan condiciones de los motores, no la identidad del objeto.

3. En consecuencia, la identificación del objeto de evaluación pertenece al **plano contractual** (satisfacción de la definición constitutiva) y no al plano de las implementaciones. El corpus no identifica el objeto mediante una implementación privilegiada; lo define por una propiedad verificable sobre el propio objeto.

4. Las cuestiones relativas a implementaciones concretas pertenecen al plano de **evidencia y conformidad**, no al plano de definición normativa del objeto, y se resuelven por su propia cadena (verificación de conformidad a un HEAD, registrada como evidencia versionada), separada de esta resolución.

**Consecuencia (gobierno).** Esta resolución fija el plano normativo en el que debe interpretarse el mandato de D-048 p.3: la identidad del objeto de evaluación se gobierna por la definición contractual de "plan observable" (`plan-observable.md` §2, desarrollada por §4), no por la elección de implementaciones concretas.

**Alcance / no-alcance.** Esta entrada no afirma nada sobre el estado de conformidad de ningún motor, no cita ninguna implementación, y no depende de ningún estado del código. Es estable mientras `plan-observable.md` no se modifique por su propio ciclo (§8.2).

**Decide:** Javi.

## D-061 — [2026-07-21] Frente B: inventario de cuestiones cerradas/abiertas y orden de resolución

Fecha: 2026-07-21 · HEAD: 73a55bc50b610d113e28ea6737eaa31a4130beb5 · Tipo: docs-only · Frente: B

### Naturaleza del asiento
Acto de gobierno que fija el estado del Frente B tras una relectura read-only de fuentes primarias versionadas y ratifica el orden del trabajo siguiente. La relectura no se sella como evidencia independiente: no aporta hecho empírico nuevo, reestablece el estado del corpus mediante lectura de fuentes primarias. Su valor es habilitar esta decisión de gobierno, no constituir evidencia reutilizable.

### 1. Cuestiones cerradas por el corpus
- Tesis, regla de evidencia y objeto de evaluación: fijados en D-048 p.1-3 (`DECISIONS.md:2333-2335`).
- Identidad del objeto de evaluación en plano contractual (satisfacción de la definición constitutiva de `plan-observable.md` §2/§4), no por implementación privilegiada: D-060 (`DECISIONS.md:2658`), sobre `plan-observable.md:30` (§2) y `:46` (§4.1).
- Admisibilidad: solo motores en posición verificable de conformidad (`protocolo-evaluacion.md:38`, §4).
- Reproducibilidad: determinismo, doble ancla, ancla a commit, cifras citables, semillas contiguas, N explícito, PRNG determinista idéntico entre objetos de una misma comparación, nivel de agregación declarado (`protocolo-evaluacion.md:40-49`, §5.1-§5.8).
- Propiedades del cegado —no información ajena al contenido, transformación común a todos los motores, procedimiento reproducible y auditable— (`protocolo-evaluacion.md:51-57`, §6).
- Separación medición/decisión: el instrumento mide, no compara motores ni prescribe acción (`protocolo-evaluacion.md:59-61`, §7).
- Terreno común demostrado entre legacy y engine2 bajo C v1: únicamente el andamiaje temporal (la semana como 14 posiciones); ninguna candidata de composición sobrevivió al reconocimiento sin introducir interpretación (D-047, `DECISIONS.md:2265`, `:2268`).

### 2. Cuestiones abiertas
a. Sustrato de evaluación: sobre qué observable evalúa el juez la tesis, cuestión heredada explícitamente al Frente B (D-047, `DECISIONS.md:2320`), incluyendo la suficiencia de C v1 para soportar el protocolo (`DECISIONS.md:2271`) y la relación —nunca derivada— entre C v1 y la definición contractual del objeto (`plan-observable.md` §2/§4).
b. Familia de diseño experimental: comparación A/B, evaluación ciega tipo Turing, ranking, preferencia u otras, declarada abierta y sin restringir por el corpus (D-048 p.4, `DECISIONS.md:2336`).
c. Instanciación concreta del cegado §6, declarada expresamente fuera del alcance normativo de la sección y bloqueante de Fase 7 hasta versionarse como evidencia (`protocolo-evaluacion.md:57`). Cuestión distinta de la forma del experimento.
d. Frontera contenido / rasgo ajeno al contenido que §6.1 obliga a neutralizar, no trazada por ninguna norma (`protocolo-evaluacion.md:53`).

### 3. Decisión de gobierno — orden de resolución
El trabajo siguiente del Frente B comienza por la subpregunta del sustrato (2.a): determinar sobre qué observable evalúa el juez, resolviendo la suficiencia de C v1 y su relación con la definición contractual del objeto. La elección de familia de diseño experimental (2.b) queda diferida hasta que ese sustrato esté resuelto: no se especifica una familia sin haber fijado el observable sobre el que operaría.

### 4. Alcance / no-alcance
Esta entrada no anticipa ninguna respuesta sobre el sustrato: no afirma que C v1 sea o no suficiente, ni predetermina si el observable deberá ampliarse. Fija únicamente el orden de resolución. No decide entre familias experimentales. No instancia el cegado ni traza la frontera de §6.1. No altera ninguna deuda de higiene registrada. Sobrevive sin cambios cualquiera que sea la conclusión del reconocimiento del sustrato.

- Decide: Javi.

## D-062 — [2026-07-21] Frente B (A1): marco de admisibilidad del observable de evaluación

Fecha: 2026-07-21 · HEAD: 48358d6652fa93e08ef2f59d80a9eb1fd6c458ac · Tipo: docs-only · Frente: B

### Naturaleza del asiento
Acto de gobierno constitutivo. Primer acto normativo del sustrato de evaluación
(subfrente α, ratificado en D-061 punto 2.a). Define el espacio de admisibilidad
de cualquier observable sobre el que se contraste el predicado de la tesis. Cada
propiedad se deriva de fuente primaria anclada @ 48358d6. El asiento NO selecciona
observable, NO decide la suficiencia de ningún sustrato, NO elige familia de diseño
experimental. Es estable frente a cuál sea el observable que resulte seleccionado
en el acto posterior de evaluación de candidatos.

### Propiedades del espacio de admisibilidad
Cada propiedad sobrevive a cuatro pruebas: Fuente, Necesidad, No redundancia,
Neutralidad frente a candidatos.

**A1-P1 — Finalidad respecto al predicado.**
El observable deberá definirse con la finalidad de contrastar el predicado fijado
en `DECISIONS.md:2333`, y no un predicado distinto.
- Fuente: `DECISIONS.md:2333`.
- Necesidad: sin ella, un observable medible en el plan pero ajeno al predicado no
  contrastaría la tesis, sino otra propiedad cualquiera.
- No redundancia: no la implican P2–P5; puede haber observables bien ubicados,
  obtenibles y cegables, dirigidos a un predicado distinto.
- Neutralidad: enunciada como finalidad respecto al predicado; no nombra rasgo ni
  candidato. No prejuzga qué constituye evidencia del predicado (ver hojas abiertas).

**A1-P2 — Ubicación en el plan generado.**
El observable deberá ser una propiedad del plan generado, no del proceso interno
del motor.
- Fuente: `DECISIONS.md:2334`.
- Necesidad: el corpus excluye el proceso interno como objeto directamente
  evaluable; un observable situado ahí viola la regla de evidencia.
- No redundancia: distinta de P1 y de P4; restringe el lugar de residencia.
- Neutralidad: "el plan generado" es el objeto ya definido por el corpus; no
  nombra candidato.

**A1-P3 — Obtención equivalente para ambos motores.**
El observable deberá poder obtenerse de forma equivalente para los planes de ambos
motores.
- Fuente: `DECISIONS.md:2333` (forma comparativa del predicado) y `DECISIONS.md:2339`
  (la tesis como afirmación sobre el motor, relativa a legacy).
- Necesidad: el predicado es comparativo; un observable obtenible para un solo motor
  no puede sostener la comparación que el predicado exige.
- No redundancia: distinta de P2; un observable en el plan podría no ser obtenible
  de forma equivalente para ambos motores.
- Neutralidad: exige equivalencia de obtención, no un contenido concreto; no rinde
  aún veredicto comparativo — el veredicto pertenece al diseño experimental.

**A1-P4 — Independencia del proceso interno.**
La definición del observable no podrá requerir información procedente del proceso
de generación del motor.
- Fuente: `DECISIONS.md:2334`.
- Necesidad: si la definición depende de información que solo existe durante la
  generación, el observable evalúa el proceso interno —excluido por el corpus—
  aunque su valor resida en el plan.
- No redundancia: distinta de P2 (ver glosa).
- Neutralidad: restringe la información admisible para definir el observable; no
  nombra candidato.

Glosa P2/P4: P2 restringe el lugar donde reside el observable; P4 restringe la
información admisible para definirlo. Ninguna implica la otra.

**A1-P5 — Compatibilidad con el protocolo de cegado.**
El observable deberá admitir una presentación compatible con el protocolo de cegado
(`protocolo-evaluacion.md` §6, `:51`).
- Fuente: `protocolo-evaluacion.md:51` (§6 — Propiedades del cegado).
- Necesidad: §6 es precondición de la evaluación de Fase 7; un observable no
  presentable bajo cegado no es evaluable bajo el protocolo.
- No redundancia: distinta de las anteriores; restringe la presentabilidad, no el
  contenido ni la ubicación.
- Neutralidad: remite a §6 sin reenumerar sus propiedades ni fijar candidato.

### Cláusula de cierre
A1 define únicamente el espacio de admisibilidad. El cumplimiento de sus propiedades
es condición necesaria de admisibilidad, pero no criterio suficiente para seleccionar
un observable.

### Candidatas rechazadas (registro; no forman parte del espacio)
- "Preservar la estructura semanal / andamiaje temporal": rechazada por Neutralidad
  — nombra un candidato. Qué terreno esté hoy demostrado pertenece a la evaluación
  de candidatos, no al espacio de admisibilidad.
- "Reflejar variedad / repetición": rechazada por Fuente — `DECISIONS.md:2336`
  reclasifica las lecturas "distinción / repetición" como familias de diseño
  experimental, no como contenido del predicado.
- "Ser cuantitativo / métrico": rechazada por Necesidad — su eliminación no impide
  contrastar el predicado; un diseño no cuantitativo lo contrasta igual. Depende de
  la familia de diseño experimental.
- "Ser operacionalizable": no constituye restricción independiente del corpus, sino
  consecuencia práctica de implementar cualquier observable seleccionado.

### Demarcación (qué NO hace este asiento)
- No nombra ni selecciona ningún observable.
- No menciona ni evalúa sustrato candidato alguno; el marco existiría con
  independencia de cualquier caracterización de sustrato.
- No decide la suficiencia de ningún sustrato.
- No elige familia de diseño experimental.
- No traza la frontera contenido / rasgo-ajeno al contenido ni resuelve referencia
  alguna bajo §6.

### Hojas abiertas (registradas, no resueltas)
- Verificación de finalidad (P1): el corpus fija el predicado pero no fija qué
  constituye evidencia de él (`DECISIONS.md:2330` certifica que el corpus normativo
  no define qué se mide). El criterio para juzgar si un candidato concreto contrasta
  el predicado se resuelve en la evaluación de candidatos.
- Equivalencia entre observables: queda abierta la cuestión de cuándo dos observables
  formalmente obtenibles en ambos motores pueden considerarse equivalentes a efectos
  de comparación. No pertenece al espacio de admisibilidad y deberá resolverse durante
  la evaluación de candidatos.
- Frontera de §6: no existe encabezado "§6.1" en `protocolo-evaluacion.md` @ 48358d6;
  §6 fija tres propiedades del cegado (`:53`, `:54`, `:55`) sin subsección numerada.
  La frontera contenido / rasgo-ajeno permanece como deuda registrada, aguas abajo
  de P5.

### Nota interpretativa (no normativa)
La expresión "tesis de humanización" (D-045, D-047) correfiere el predicado aquí
gobernado por anáfora vía el Contexto de D-048 (`DECISIONS.md:2330`), sin enunciado
de igualdad literal en el corpus. Este asiento se apoya en el predicado literal
(`DECISIONS.md:2333`), no en la etiqueta. Aclaración filológica; no gobierna ninguna
obligación del marco.

- Decide: Javi.

## D-063 — [2026-07-22] Frente B (A2, 1b-P1): criterio de verificación de finalidad respecto al predicado

Fecha: 2026-07-22 · HEAD: 9406e9732f9dc9aabd8525a59afc9ced0f63422c · Tipo: docs-only · Frente: B

### Objeto del criterio
Fija el criterio por el cual se juzga si un observable satisface A1-P1 (`DECISIONS.md:2715-2717`). No selecciona observable alguno, no crea una sexta propiedad del espacio de admisibilidad, no modifica P2–P5.

### Fundamento
D-062 registró como hoja abierta que el corpus fija el predicado pero no fija qué constituye evidencia de él, y delegó expresamente ese criterio a la evaluación de candidatos (`DECISIONS.md:2800-2803`); la certificación de la ausencia es anterior (`DECISIONS.md:2330`). Este asiento cumple esa delegación. El modo de razonar que adopta no es nuevo en el corpus: la cláusula de no redundancia de P1 (`DECISIONS.md:2721-2722`) sostiene la independencia de la propiedad exhibiendo un caso discriminante —observables que satisfacen las demás propiedades y están dirigidos a un predicado distinto—. El criterio formaliza ese razonamiento como condición normativa.

### Criterio normativo
Un observable **no** satisface A1-P1 si puede exhibirse un predicado distinto del gobernado (`DECISIONS.md:2333`) para el cual ese mismo observable, sin alteración alguna de su definición, resulte apto como contraste. La exhibición de un solo predicado en esas condiciones basta para el rechazo.

### Alcance
- Es criterio de rechazo: establece condición suficiente de no satisfacción de P1, no condición suficiente de satisfacción. Un observable que no sea rechazado por este criterio no queda por ello aceptado.
- El criterio no define qué constituye aptitud como contraste. Emplea esa noción en el mismo sentido en que ya la emplea `DECISIONS.md:2721-2722` al hablar de observables dirigidos a un predicado distinto. Su aplicación exige juzgar la aptitud del observable respecto al predicado exhibido; no exige medir grados de aptitud ni compararlos entre predicados.
- No fija el espacio de predicados alternativos sobre el que se practica la exhibición. Esa indeterminación es la que `DECISIONS.md:2722` ya emplea al hablar de "un predicado distinto"; este asiento no la reduce ni la amplía.
- No enumera observables, familias de observables ni técnicas de medición.
- No resuelve la segunda hoja abierta de D-062 (equivalencia entre observables a efectos de comparación, `DECISIONS.md:2804-2807`), que permanece abierta.

### Relación con D-062
Desarrolla A1-P1 sin modificarla. No altera P2 (ubicación), P3 (obtención equivalente), P4 (independencia del proceso interno) ni P5 (compatibilidad con cegado); un observable que supere este criterio sigue debiendo satisfacerlas. Preserva la neutralidad exigida en `DECISIONS.md:2723-2724`: no nombra rasgo ni candidato y es aplicable a cualquier observable.

### Evidencia
El estado del corpus previo sobre P1 está demostrado en `docs/evidence/R-1a-corpus-hojas-A2.md`, citado como reconocimiento del espacio normativo previo, no como fuente de la norma.

## D-064 — [2026-07-22] Frente B (A2, 1b-EQ): criterio de equivalencia entre observables a efectos de comparación

Fecha: 2026-07-22 · HEAD: 1164c8fde61cdee0dd62d608958c2b5900edb1d6 · Tipo: docs-only · Frente: B

### Objeto del criterio
Fija el criterio por el cual se juzga cuándo el observable obtenido para el plan de un motor y el obtenido para el plan del otro pueden tratarse como el mismo objeto de comparación a efectos de la evaluación. No selecciona observable alguno, no crea una sexta propiedad del espacio de admisibilidad, no modifica P1–P5 ni rinde veredicto comparativo.

### Fundamento
D-062 registró como hoja abierta, distinta de A1-P3, la cuestión de cuándo dos observables formalmente obtenibles en ambos motores pueden considerarse equivalentes a efectos de comparación, y la remitió a la evaluación de candidatos (`DECISIONS.md:2804-2807`). Este asiento cumple esa remisión.

La hoja no es redundante con P3. P3 exige obtención equivalente para ambos motores y su neutralidad acota expresamente esa exigencia a la obtención, no al contenido (`DECISIONS.md:2736-2738`, `:2745-2746`). El contrato de shape entre motores (`CLAUDE.md:17-28`) garantiza la presencia de un conjunto de claves en el return de todo productor de plan, es decir, disponibilidad estructural; no establece que lo nombrado por una clave denote la misma propiedad en ambos motores. El corpus exhibe un caso donde ambas cosas divergen: `weekScore` está garantizado en ambos motores y el propio contrato declara que engine2 no puntúa y que su valor será placeholder o derivado (`CLAUDE.md:22-23`). Un observable definido sobre esa clave resultaría obtenible en ambos motores sin denotar por ello la misma propiedad. El caso se cita como demostración de que existe residuo normativo entre P3 y esta hoja; no como elemento definitorio del criterio.

### Criterio normativo
El observable obtenido para el plan de un motor y el obtenido para el plan del otro podrán tratarse como el mismo objeto de comparación únicamente cuando la definición del observable denote la misma propiedad del plan en ambos motores.

### Alcance
- Es condición necesaria, no suficiente: que la definición denote la misma propiedad del plan en ambos motores es requisito para poder tratar ambos resultados como el mismo objeto de comparación, pero no basta por sí solo para establecer ese tratamiento.
- El criterio versa sobre la correspondencia intermotor de un mismo observable. No gobierna la relación entre observables distintos entre sí; esa cuestión no está abierta por el corpus y este asiento no la abre.
- El criterio no define qué constituye la misma propiedad del plan, ni reduce la noción de propiedad del plan que el corpus ya emplea.
- No versa sobre la obtención, gobernada por A1-P3, ni la modifica. Un observable que satisfaga este criterio sigue debiendo satisfacer P3, y a la inversa.
- No rinde veredicto comparativo alguno: qué ocurre al comparar los valores obtenidos pertenece al diseño experimental, conforme a `DECISIONS.md:2745-2746`.
- No enumera observables, familias de observables ni técnicas de medición.

### Relación con D-062
Desarrolla la segunda hoja abierta de D-062 (`DECISIONS.md:2804-2807`) sin modificar ninguna de las cinco propiedades del marco de admisibilidad. Con este asiento y D-063, ambas hojas registradas en D-062 quedan resueltas.

### Evidencia
El estado del corpus previo sobre esta hoja está demostrado en `docs/evidence/R-1a-corpus-hojas-A2.md`, citado como reconocimiento del espacio normativo previo, no como fuente de la norma.

## D-065 — [2026-07-24] Frente B: constatación del estado de la cuestión 2.a tras D-062, D-063 y D-064

Fecha: 2026-07-24 · HEAD: a14e16add63b6e0bab2a49c66822618533b5de27 · Tipo: docs-only · Frente: B

### Naturaleza del asiento
Acto de constatación. Registra el estado del corpus respecto de la cuestión abierta
D-061 punto 2.a (`DECISIONS.md:2685`) tras los asientos D-062, D-063 y D-064. No
responde ninguno de sus componentes, no constituye ni nombra acto alguno, y no
adjudica la tensión que registra en el punto 5. Se apoya en relectura read-only de
fuentes primarias versionadas, no sellada como evidencia independiente, conforme al
precedente de D-061 (`DECISIONS.md:2672-2673`).

### 1. La cuestión 2.a permanece registrada con tres componentes
D-061 (`DECISIONS.md:2685`) registra como cuestión abierta el sustrato de evaluación,
con tres componentes: sobre qué observable evalúa el juez la tesis; la suficiencia de
C v1 para soportar el protocolo (`DECISIONS.md:2271`); y la relación —que la propia
entrada califica de "nunca derivada"— entre C v1 y la definición contractual del
objeto (`plan-observable.md` §2/§4).

D-061 punto 3 (`DECISIONS.md:2690-2691`) fija que el trabajo siguiente del Frente B
comienza por esa subpregunta, y difiere 2.b hasta que el sustrato esté resuelto.

Las dos citas internas de 2.a resuelven en D-047 (`DECISIONS.md:2239-2324`) y
concuerdan con la caracterización que 2.a hace de ellas: `:2320` ("el Frente B hereda
la pregunta") y `:2271` ("La suficiencia de C v1 para soportar el protocolo de
evaluación NO forma parte de este frente y queda heredada explícitamente al Frente B").

### 2. No ejercicio de esos componentes por D-062, D-063 y D-064
- Sobre fijar el observable: D-062 declara "No nombra ni selecciona ningún observable"
  (`:2790`); D-063 declara "No selecciona observable alguno" (`:2827`); D-064 declara
  "No selecciona observable alguno" (`:2853`).
- Sobre la suficiencia de C v1: D-062 declara "No decide la suficiencia de ningún
  sustrato" (`:2794`). No se localiza en D-063 (`:2822-2847`) ni en D-064
  (`:2848-2875`) enunciado que la decida.
- Sobre la relación C v1 ↔ `plan-observable.md` §2/§4: no se localiza enunciado que la
  derive en D-062 (`:2698-2821`), D-063 (`:2822-2847`) ni D-064 (`:2848-2875`).

D-061 punto 4 (`DECISIONS.md:2694`) ya declaraba, respecto de sí mismo, que no afirma
que C v1 sea o no suficiente.

### 3. Estado documental de la relación C v1 ↔ definición contractual
No se localiza mención de `plan-observable.md` en D-047 (`DECISIONS.md:2239-2324`), ni
mención de "C v1" en `plan-observable.md` §2 (`:24-33`) ni §4 (`:42-69`).

D-061 cita D-060 (`DECISIONS.md:2677`, sobre `:2658`) entre las cuestiones cerradas y,
en la misma entrada, califica esa relación de "nunca derivada" (`:2685`).

### 4. Estado documental de "A2" y de "la evaluación de candidatos"
- No se localiza en `DECISIONS.md` oración alguna que declare qué designa el rótulo
  "A2". No aparece en el cuerpo de D-062 (`:2698-2821`); aparece en los títulos de
  D-063 (`:2822`) y D-064 (`:2848`), y como subcadena del nombre de fichero citado
  como evidencia en `:2846` y `:2875`.
- La expresión "la evaluación de candidatos" aparece en `DECISIONS.md` en `:2709`,
  `:2803`, `:2807` y `:2856`. No se localiza asiento que declare qué designa.
- Lo que sí consta constituido mediante cita de línea: D-063 cita `:2800-2803` y
  declara "Este asiento cumple esa delegación" (`:2830`); D-064 cita `:2804-2807` y
  declara "Este asiento cumple esa remisión" (`:2856`); D-064 declara "Con este asiento
  y D-063, ambas hojas registradas en D-062 quedan resueltas" (`:2872`).

### 5. Tensión registrada, no adjudicada
Coexisten en el corpus estos dos enunciados:
- D-061 (`:2682`): "Terreno común demostrado entre legacy y engine2 bajo C v1:
  únicamente el andamiaje temporal (la semana como 14 posiciones)".
- D-062 (`:2778-2780`): "'Preservar la estructura semanal / andamiaje temporal':
  rechazada por Neutralidad — nombra un candidato. Qué terreno esté hoy demostrado
  pertenece a la evaluación de candidatos, no al espacio de admisibilidad."

No se localiza en el corpus enunciado que iguale ni que distinga expresamente ambas
designaciones. Este asiento registra la coexistencia sin preferir ninguno de los dos
enunciados y sin decidir si designan el mismo objeto.

### 6. Deuda de higiene registrada
D-062 (`:2703-2704`) se declara "Primer acto normativo del sustrato de evaluación
(subfrente α, ratificado en D-061 punto 2.a)". D-061 punto 2.a (`:2685`) registra la
cuestión y su punto 3 (`:2690-2691`) fija el orden de su resolución; no se localiza en
D-061 (`:2668-2696`) la expresión "subfrente" ni el rótulo "A1". Se registra como deuda
de higiene, sin efecto sobre la vigencia de D-062.

### 7. Alcance / no-alcance
No responde ningún componente de 2.a. No fija observable. No decide la suficiencia de
C v1. No deriva la relación entre C v1 y `plan-observable.md` §2/§4. No constituye,
nombra ni atribuye competencia a acto alguno. No adjudica la tensión del punto 5. No
retira, sustituye ni modifica rótulo alguno. No modifica A1-P1–P5
(`DECISIONS.md:2711-2775`) ni los criterios normativos de D-063 (`:2832-2833`) y D-064
(`:2860-2861`). No altera ninguna otra deuda de higiene registrada.

### Nota interpretativa (no normativa)
El estado que registran los puntos 1-5 puede describirse como un vacío de constitución:
el corpus remite reiteradamente a cuestiones posteriores sin que se localice asiento
que constituya el acto que las recibe. La expresión "vacío de constitución" no procede
del corpus y se emplea aquí como glosa. Siguiendo la forma de `DECISIONS.md:2813-2818`:
aclaración descriptiva; no gobierna ninguna obligación ni constituye término del corpus.

- Decide: Javi.

## D-066 — [2026-07-24] Frente B: constitución del acto de selección del observable de evaluación

Fecha: 2026-07-24 · HEAD: 4eb28f1d458bc7d16ce3d499ba0e965cc0aaef1c · Tipo: docs-only · Frente: B

### Naturaleza del asiento
Acto de gobierno constitutivo. Dota por primera vez de existencia normativa al acto
en que resulta seleccionado el observable de evaluación. Su efecto constitutivo es
nuevo: la caracterización funcional de ese acto no nace aquí —`DECISIONS.md:2709`
la enuncia de forma incidental, dentro de una oración cuyo objeto es afirmar la
estabilidad de D-062—, pero su constitución sí. Este asiento no es explicitación de
algo ya dicho ni declara que el acto existiera antes en sentido normativo.

Se sitúa dentro de la cuestión abierta 2.a (`DECISIONS.md:2685`), cuyo tratamiento
prioritario ordena `DECISIONS.md:2691`. No responde ninguno de sus tres componentes.

### Denominación del acto
El acto queda identificado por su función: aquel en que resulta seleccionado el
observable de evaluación.

Este asiento no adopta como denominación el sintagma "la evaluación de candidatos".
Adoptarlo produciría por vía nominal la correferencia que este asiento declina
expresamente adjudicar (ver más abajo). Tampoco adopta el rótulo "A2": no consta
asiento que declare qué designa, conforme a la constatación de D-065
(`DECISIONS.md:2924-2928`).

La denominación funcional no prejuzga ninguna correferencia y no retira, sustituye
ni impugna rótulo ni sintagma alguno del corpus.

### Competencia del acto
La competencia del acto constituido es únicamente la enunciada en
`DECISIONS.md:2709`: la selección del observable de evaluación.

Este asiento no le atribuye ninguna competencia adicional. En particular, no le
atribuye decidir la suficiencia de C v1, ni derivar la relación entre C v1 y la
definición contractual del objeto, ni determinar qué terreno esté hoy demostrado,
ni elegir familia de diseño experimental. Cualquier competencia distinta de la
selección del observable requerirá enunciado constitutivo expreso en asiento
posterior; no se adquiere por acumulación de inferencias.

### Correferencia: declinación expresa
No se localiza en el corpus enunciado que establezca que los sintagmas definidos
"la evaluación de candidatos" de `DECISIONS.md:2779-2780`, `:2803`, `:2807`,
`:2830` y `:2856` refieran al acto caracterizado en `:2709`. `:2709` clasifica un
acto mediante complemento sin artículo; las cinco restantes emplean sintagma
definido sin clasificador.

Este asiento declina expresamente pronunciarse sobre esa correferencia. La
declinación es expresa y no silencio: no debe leerse como negación de la
correferencia ni como afirmación de ella.

### Lecturas de `DECISIONS.md:2779-2780` (registro; no se adjudica)
La oración "Qué terreno esté hoy demostrado pertenece a la evaluación de
candidatos, no al espacio de admisibilidad" admite dos lecturas compatibles con el
literal. Este asiento registra ambas sin preferir ninguna.

- Lectura A — atribución de competencia. "Pertenece a" asigna una cuestión a un
  destinatario portador de competencia. Requiere que el sintagma correfiera con el
  acto clasificado en `:2709`.
- Lectura B — demarcación de contenido. El término de contraste es "el espacio de
  admisibilidad", que no es acto sino contenido normativo; y la oración vive bajo
  el encabezado "Candidatas rechazadas (registro; no forman parte del espacio)"
  (`DECISIONS.md:2777`), cuya función es demarcar qué no es contenido de A1.

La elección entre ambas es constitutiva, no descriptiva. Queda abierta.

### Estatuto de D-063 y D-064
Este asiento no se pronuncia sobre si D-063 y D-064 ejercieron o no competencias
del acto aquí constituido.

Declara, como fundamento positivo de esa no pronunciación, que los criterios
normativos constituidos por D-063 (`DECISIONS.md:2833`) y D-064 (`:2861`) están
enunciados sobre las propiedades del observable y no sobre un destinatario, y
conservan íntegramente su fuerza normativa con independencia de aquella cuestión.

### Alcance / no-alcance
- No selecciona observable alguno ni enumera candidatos.
- No decide la suficiencia de C v1 (`DECISIONS.md:2271`).
- No deriva la relación entre C v1 y la definición contractual del objeto
  (`plan-observable.md` §2/§4).
- No modifica A1-P1–P5 (`DECISIONS.md:2711-2770`) ni los criterios normativos de
  D-063 (`:2833`) y D-064 (`:2861`).
- No elige familia de diseño experimental; 2.b permanece diferida conforme a
  `DECISIONS.md:2691`.
- No instancia el protocolo de cegado ni traza la frontera de §6.
- No adjudica la tensión registrada en D-065 punto 5.
- No altera ninguna deuda de higiene registrada ni registra ninguna nueva.

### Hojas abiertas (registradas, no resueltas)
- Correferencia entre el acto constituido y los cinco sintagmas definidos citados
  arriba.
- Elección entre las lecturas A y B de `DECISIONS.md:2779-2780`.
- Los tres componentes de 2.a (`DECISIONS.md:2685`), que este asiento no responde.

- Decide: Javi.

## D-067 — [2026-07-24] Frente B: constatación del estado documental del vehículo de observación

Fecha: 2026-07-24 · HEAD: 139c918c19227dc841aeab28a286cb4def05d0b3 · Tipo: docs-only · Frente: B

### Naturaleza del asiento
Acto de constatación. Registra el estado documental del vehículo de observación
(`DECISIONS.md:2335`) en el fundamento del Frente B y en el inventario de D-061. No
califica ese estado, no le atribuye causa, no deriva de él consecuencia normativa alguna,
y no constituye ni nombra acto alguno. Se apoya en relectura read-only de fuentes
primarias versionadas, no sellada como evidencia independiente, conforme al precedente de
D-061 (`DECISIONS.md:2672-2673`).

### 1. El término y su definición
D-048 punto 3 (`DECISIONS.md:2335`) establece que toda representación que se construya
para hacer el plan observable por un juez humano es un vehículo de observación, no el
objeto evaluado.

### 2. Presencia en el fundamento del Frente B
D-059 (`DECISIONS.md:2632`) constituye
`docs/evidence/protocolo-evaluacion/R-0-reconocimiento-frente-B.md` en fundamento
operativo del Frente B, y establece que toda estructuración posterior del frente parte de
las afirmaciones que ese artefacto sostiene.

Ese artefacto (versionado en `922d4f6`, ejecutado sobre `c41558e`; SHA-256
`76e734888e84fd1c74b8c58f010c2c1ccde63785929d7e8399cf9f08b2842730` @ `139c918`) trata el
vehículo de observación en su cuerpo fundacional, sección (b)
(`R-0-reconocimiento-frente-B.md:35-50`), con cita literal de `DECISIONS.md:2346`.

El criterio de inclusión del artefacto (`R-0-reconocimiento-frente-B.md:117-120`) admite
únicamente afirmaciones re-derivables mediante lectura directa de fuentes primarias
versionadas. La sección (b) figura en el cuerpo fundacional, no en el perímetro negativo
(`R-0-reconocimiento-frente-B.md:104-115`).

### 3. Antecedencia necesaria declarada
El artefacto declara (`R-0-reconocimiento-frente-B.md:48-50`): "sin vehículo de
observación no existe superficie sobre la que aplicar cegado. La construcción del vehículo
es antecedente necesario de cualquier instanciación del cegado."

De las cuatro secciones del cuerpo fundacional, es la única cuya consecuencia sobre la
instanciación del cegado se enuncia como antecedencia necesaria: (a) declara
indeterminación (`R-0-reconocimiento-frente-B.md:31-33`); la tercera sección declara que
el texto fuente no vincula su materia con esa instanciación (`:74-75`); (d) declara
consecuencia directa con la clasificación operativa pendiente (`:97-100`).

### 4. Presencia en D-058
D-058 enumera el vehículo de observación entre las dependencias transferidas al Frente B
(`DECISIONS.md:2610`, dependencia (b)) y entre los sujetos del frente por abrir
(`DECISIONS.md:2623`).

### 5. Ausencia de localización en el inventario de D-061
D-061 se titula "inventario de cuestiones cerradas/abiertas y orden de resolución"
(`DECISIONS.md:2668`). No se localiza el vehículo de observación entre sus cuestiones
cerradas (`DECISIONS.md:2675-2682`) ni entre sus cuestiones abiertas
(`DECISIONS.md:2684-2688`). No se localiza en D-061 (`DECISIONS.md:2668-2696`) enunciado
que declare la exhaustividad del inventario, ni enunciado que retire, difiera o resuelva
esa cuestión.

### 6. Alcance / no-alcance
- No califica la ausencia registrada en el punto 5 como omisión, error, exclusión
  deliberada ni ninguna otra categoría.
- No propone ni registra explicación alguna de esa ausencia.
- No deriva consecuencia normativa: no reabre la cuestión, no la declara abierta ni
  cerrada, no la incorpora a ningún inventario, y no altera el orden de resolución fijado
  en `DECISIONS.md:2691`.
- No responde ningún componente de la cuestión 2.a (`DECISIONS.md:2685`) ni fija
  observable alguno.
- No se pronuncia sobre la relación entre C v1 y ninguna de las designaciones que el
  corpus emplea para su segundo término.
- No adjudica correferencia alguna. No adjudica la tensión registrada en D-065 punto 5
  (`DECISIONS.md:2936-2946`).
- No modifica A1-P1–P5 (`DECISIONS.md:2711-2770`) ni los criterios normativos de D-063
  (`DECISIONS.md:2833`) y D-064 (`DECISIONS.md:2861`). No modifica D-066.
- No altera ninguna deuda de higiene registrada ni registra ninguna nueva.

- Decide: Javi.

## D-068 — [2026-07-24] Frente B: constitución de la cuestión documental sobre la relación entre dos designaciones del corpus

Fecha: 2026-07-24 · HEAD: 3b1d6e4 · Tipo: docs-only · Frente: B

### Naturaleza del asiento
Acto de gobierno constitutivo de alcance limitado. Constituye únicamente el objeto de una cuestión documental y difiere expresamente cualquier constitución de su solución. No adjudica correferencia, no identifica ni distingue designaciones, y no atribuye causa ni califica el estado que registra.

Se apoya en relectura read-only de fuentes primarias versionadas, no sellada como evidencia independiente, conforme al precedente de D-061 (`DECISIONS.md:2672-2673`).

Su elección frente a las alternativas disponibles —no emitir acto alguno, o incorporar la materia directamente como cuestión del frente— es decisión de gobierno del frente, no consecuencia impuesta por las fuentes. El corpus no la exige.

### 1. Las dos designaciones
D-048 p.3 (`DECISIONS.md:2335`) establece que toda representación que se construya para hacer el plan observable por un juez humano es un vehículo de observación, no el objeto evaluado; que deberá ser proyección fiel del plan; y que el protocolo deberá minimizar la influencia de la representación sobre el juicio.

D-061 (`DECISIONS.md:2685`) enuncia la cuestión abierta 2.a como sustrato de evaluación: sobre qué observable evalúa el juez la tesis.

Se registra que ambas designaciones comparten raíz léxica: `:2335` emplea «observable» como adjetivo predicado del plan; `:2685` lo emplea como sustantivo. Este asiento registra esa proximidad y declara expresamente que no la trata como acto de identificación. Adoptar la correferencia por vía nominal produciría por esa vía lo que este asiento declina adjudicar, conforme al criterio de D-066 (`DECISIONS.md:2991-2992`).

### 2. Asimetría documental demostrada
a. La línea definicional `:2335` está comprendida en el rango `DECISIONS.md:2333-2335`, que D-061 (`:2676`) declara fijado entre sus cuestiones cerradas, bajo un rótulo —«tesis, regla de evidencia y objeto de evaluación»— que no nombra el vehículo.
b. Esa misma línea `:2335` difiere expresamente parte de su materia: la definición formal del objeto en cada motor «queda encomendada al reconocimiento R-1 del Frente B». El cierre de `:2676` recae sobre el acto de fijación, no sobre la resolución de lo que la línea delega.
c. D-048 `:2346` declara que no existe artefacto observable que represente un plan de engine2 y que la construcción de un vehículo de observación es trabajo previsible del frente. `:2346` queda fuera del rango cerrado por `:2676`, y bajo el régimen de revisión propio que `:2342` fija para `:2344-2346`: revisables únicamente mediante decisión posterior que las sustituya explícitamente.
d. D-058 enumera el vehículo entre las dependencias transferidas al Frente B (`:2610`, sub-ítem (b), que cita `:2346`), entre las heredadas por D-047/D-048 (`:2616`) y entre los sujetos del frente por abrir (`:2623`). D-067 (`:3116-3122`) registra que el término no se localiza en las listas de D-061.
e. La cuestión formulada en `:2685` es, en cambio, objeto de tratamiento constitutivo propio: D-066 (`:2977-2978`) dota de existencia normativa al acto en que resulta seleccionado el observable de evaluación, y sitúa ese acto dentro de 2.a (`:2984-2985`), cuestión que `:2691` ordena tratar en primer lugar. D-066 no constituye ni define la designación misma.

### 3. Ausencia de acto declarativo dentro del perímetro
Dentro del perímetro leído para sostener las premisas de este asiento —D-048 (`:2325-2350`), D-058 (`:2599-2624`), D-061 (`:2668-2697`), D-066 (`:2972-3066`), D-067 (`:3067-3141`)— no consta enunciado que establezca que la designación «vehículo de observación» (`:2335`) y la designación «observable» de la cuestión 2.a (`:2685`) refieran al mismo objeto, ni enunciado que las distinga. Este asiento no se pronuncia sobre lo que exista fuera de ese perímetro.

D-066 (`:3018-3020`) declinó expresamente pronunciarse sobre la correferencia entre el acto que constituye y cinco sintagmas definidos distintos de los aquí tratados (`:3060-3061`). D-067 (`:3135`) declinó adjudicar correferencia alguna. Este asiento no reabre ni resuelve ninguna de esas declinaciones.

### 4. Lo que queda constituido
Queda constituido como cuestión documental con estatuto propio: que la relación entre ambas designaciones permanece sin acto declarativo localizado dentro del perímetro documental citado en §3. Nada más.

En particular, no queda constituida ninguna de las explicaciones posibles de ese estado —omisión, exclusión deliberada, sustitución, correferencia tácita u otra—, que permanecen todas indeterminadas y no ordenadas entre sí.

### 5. Alcance / no-alcance
- No adjudica la correferencia. No afirma ni niega que ambas designaciones refieran al mismo objeto.
- No califica el estado registrado como omisión, error ni exclusión, y no le atribuye causa.
- No extiende su alcance al resto de dependencias transferidas por D-058 (`:2610`, `:2623`), y no extrae conclusión de clase sobre la relación entre D-058 y D-061.
- La constitución de esta cuestión no modifica, no incorpora ni reordena el orden de resolución establecido en `DECISIONS.md:2691`. El objeto queda constituido sin adquirir por ello estatuto de cuestión del Frente B.
- No responde ningún componente de 2.a (`:2685`) ni fija observable alguno.
- No se pronuncia sobre la exigencia de «proyección fiel del plan» que `:2335` impone al vehículo, ni sobre la mención de `:2349`, ni sobre relación alguna entre esas menciones y las demás apariciones de «proyección» en el corpus.
- No decide la suficiencia de C v1, mencionada en `:2685`, ni deriva su relación con la definición contractual del objeto.
- No modifica D-066 (`:2972-3066`) ni D-067 (`:3067-3141`).
- No altera ninguna deuda de higiene registrada ni registra ninguna nueva.

### 6. Hoja abierta (registrada, no resuelta)
- La relación entre ambas designaciones, cuyo estatuto documental este asiento constituye sin resolver.

- Decide: Javi.

## D-069 — [2026-07-26] Deuda de higiene: doble uso de «R-1» y no registro de (i)–(v) en la sección de deuda de D-065

Fecha: 2026-07-26 · HEAD: `72ceae7` · Tipo: docs-only · Frente: B

### Naturaleza del asiento
Acto de constatación de alcance limitado. Registra únicamente hechos documentales verificados contra fuente primaria durable (ficheros versionados en el árbol `@72ceae7`). No constituye cuestiones nuevas, no adjudica correferencias, no interpreta silencios y no reabre materia distinta de la aquí expresamente citada. No se apoya en reflog ni en ninguna traza local no replicada.

### 1. Doble uso de la designación «R-1»
El corpus versionado contiene dos artefactos de evidencia distintos que llevan la designación «R-1» en su identidad, referidos a objetos distintos:

- `docs/evidence/R-1-productores-plan.md` — corresponde a la R-1 encomendada por D-048 y reconocida en D-049, cuyo título es «R-1 Frente B: Reconocimiento de productores de plan» (`DECISIONS.md:2351`): reconocimiento de qué produce cada motor como «el plan generado».
- `docs/evidence/protocolo-evaluacion/R-1-objeto-producido-por-motor.md` — artefacto distinto, bajo el subárbol `protocolo-evaluacion/`, cuyo rótulo de identidad refiere al objeto producido por el motor.

Ambos paths existen en el árbol versionado `@72ceae7`. La coexistencia de la misma designación «R-1» sobre dos artefactos distintos se registra aquí como deuda de higiene de nomenclatura. Este asiento no decide cuál conserva la designación, no la retira de ninguno, no declara que designen el mismo objeto ni objetos distintos, y no ordena su resolución.

### 2. La sección de deuda de D-065 no registra los objetos (i)–(v) del traspaso
La sección «6. Deuda de higiene registrada» de D-065 (`DECISIONS.md:2948-2953`) registra una única deuda: que D-062 se autodenomina «subfrente α» y que el rótulo «subfrente» / «A1» no se localiza en D-061 (`:2668-2696`).

Se constata que en esa sección (`:2948-2953`) no aparecen registrados los objetos de higiene arrastrados en traspaso de sesión —(i) referencia irresoluble a «§6.1» en `protocolo-evaluacion.md`; (ii) alias «juez de Fase 7»; (iii) «R-0 histórico» en `:2346`; (iv) roturas `archivo:línea` heredadas de D-054/D-056/D-057; (v) duplicación `findDish` ×3—.

### 3. Alcance / no-alcance
- Sí registra el doble uso de «R-1» como deuda de nomenclatura entre artefactos versionados.
- Sí constata que la sección `:2948-2953` no contiene registrados los objetos (i)–(v).
- No afirma que (i)–(v) no existan, no estén descritos en otra parte del corpus, ni que estén resueltos: sólo que no constan registrados en `:2948-2953`. No se ha ejecutado en primario durable, en este acto, un barrido del corpus completo de secciones de deuda; esa constatación queda expresamente abierta.
- No incorpora la cuestión de nomenclatura de ramas (`fase-N-descripcion`): su única evidencia disponible es reflog, no durable, y queda fuera de este asiento.
- No convierte la constatación del punto 2 en juicio sobre la corrección o incorrección de los objetos (i)–(v).
- No modifica ninguna otra deuda de higiene registrada ni ningún rótulo del corpus.

### 4. Queda abierto
Todo lo no constatado aquí en primario durable, en particular: el estado de (i)–(v) como deudas (pendiente de barrido de corpus exhibido); la resolución del doble uso de «R-1»; y la cuestión de nomenclatura de ramas.

- Decide: Javi.

## D-070 — [2026-07-26] Higiene documental: alcance implícito de la afirmación reconcile (DECISIONS.md:2362) y ausencia de respaldo versionado del mapeo F6 = narrador

Tipo: docs-only · higiene · append-only. HEAD de reconocimiento: 0a13d67. No pertenece al Frente B; no toca la precondición de cegado (§6), único gate versionado de Fase 7. Decide: Javi.

Contexto: reconocimiento read-only sobre el árbol trackeado (`git grep`, salida exhibida esta sesión). Se registran dos deudas ya caracterizadas; ninguna se resuelve en este asiento.

Deuda 1 — alcance implícito de la afirmación sobre `reconcile`.
La afirmación en `DECISIONS.md:2362` («`reconcile` (Fase 5) no está implementado (grep sin resultados)») es verdadera bajo su alcance implícito `src/`: no existe función `reconcile` implementada en `src/engine2/` ni en el resto de `src/`, donde solo hay dos comentarios (`src/engine/buildPlan.js:2752`, `src/ui/views/NutritionistDashboard.jsx:121`). Leída literalmente contra todo el árbol, hoy es imprecisa: existen helpers ejecutables homónimos en `docs/evidence/variedad-verdura/veg_variety_engine2_freq.mjs:270,404` (`function reconcile`) y `docs/evidence/variedad-verdura/veg_variety_engine2_intensity.mjs:322` (`function reconcileUnit`), ajenos al contrato de reconcile de Fase 5 (utilidades locales de una campaña de variedad de verdura). El asiento no era falso; su alcance quedó tácito. Se registra la imprecisión de alcance; no se corrige el texto de `:2362` aquí.

Deuda 2 — el mapeo «F6 = narrador» carece de respaldo versionado.
`git grep -niE "narrador|narrator"` sobre el árbol trackeado no produce resultados. La identidad de F6 como «narrador» no aparece en ningún artefacto versionado (ni `DECISIONS.md`, ni specs, ni código); vive únicamente en un roadmap de trabajo no versionado en el repo. Se registra como deuda de constitución/denominación: el concepto «narrador» no existe en el corpus gobernado.

Alcance: ambas deudas son de higiene documental, no urgentes, fuera del camino crítico. La única precondición versionada de Fase 7 es el cegado (§6), sin relación con ninguna de las dos.

Evidencia: reconocimiento read-only, HEAD `0a13d67`. Citas `archivo:línea` verificadas contra el árbol trackeado por `git grep`.

Decide: Javi.

## D-071 — [2026-07-27] Higiene documental: uso material de la etiqueta «Frente B» previo a su apertura formal

Tipo: docs-only · higiene · append-only. HEAD de reconocimiento: 6500b4a. Registra, no resuelve; fuera de camino crítico. Decide: Javi.

Hallazgo: la etiqueta «Frente B» opera con uso material en D-048 (`DECISIONS.md:2325,2335,2341,2346,2349`), D-049 (`:2351,2372,2378`) y D-050 (`:2380,2385,2389,2397,2398,2404`), y es referenciada por D-051 (`:2419`) como especificación pendiente («todo contenido de la especificación normativa de Frente B, que se redactará sobre el contrato ya corregido»). Los cuatro asientos son anteriores a la apertura formal de Frente B registrada en D-059 (`:2625`, «Frente B: apertura formal sobre su R-0 de reconocimiento»; cuerpo en `:2629`: «El Frente B... queda formalmente abierto»).

Cuestión: no consta si «Frente B» fue etiqueta material previa a la apertura de gobernanza o si hay ambigüedad real sobre cuándo abrió el frente. Este asiento no lo dirime.

Estado: registrada como posible ambigüedad nominal; abierta; sin efecto sobre camino crítico.

Decide: Javi.

## D-072 — [2026-07-27] Apertura del frente sobre la cuestión 2.a (sustrato de evaluación)

Tipo: docs-only · apertura de frente · append-only. HEAD de apertura: e8418c4. Asiento normativo: constituye el frente y fija su alcance; no resuelve ningún componente. Decide: Javi.

Pregunta del frente: sobre qué observable evalúa el juez la tesis (`DECISIONS.md:2685`).

Alcance (dentro): los tres componentes de 2.a según `DECISIONS.md:2889-2894` — (i) el observable; (ii) la suficiencia de C v1 para soportar el protocolo (`:2271`); (iii) la relación —«nunca derivada»— entre C v1 y la definición contractual del objeto (`plan-observable.md` §2/§4). Los tres se abordan como facetas internas de un mismo trabajo, conforme a la ligadura declarada en `DECISIONS.md:2691` (verbo principal «determinar» el observable, gerundios «resolviendo la suficiencia... y su relación...»); no se serializan ni se separan en preguntas independientes.

Perímetro negativo (fuera): las cuatro hojas periféricas caracterizadas en `docs/evidence/protocolo-evaluacion/R-0-estructura-cuestion-2a.md` §2 —correferencia D-066; lecturas A/B de `DECISIONS.md:2779-2780`; relación «vehículo de observación» ⇿ «observable»; artefacto R-1 que aporta el conjunto de candidatos— quedan fuera del frente. Solo podrían incorporarse si un acto posterior declara su relación con los tres componentes anteriores. La cuestión 2.b (familia de diseño experimental) queda diferida por `DECISIONS.md:2691` hasta que ese sustrato esté resuelto.

Base estructural: la cardinalidad interna de 2.a (tres componentes) y la no-fijación del racimo periférico están demostradas en `docs/evidence/protocolo-evaluacion/R-0-estructura-cuestion-2a.md` (sellado en la historia hasta `e8418c4`).

Nomenclatura: este asiento no asigna etiqueta de subfrente (p. ej. «α»/«A1»); esa correspondencia no está fijada en el corpus y su no-localización queda registrada como deuda. La designación de este frente es neutra: «frente 2.a».

Estado: abierto. Ningún componente resuelto.

Decide: Javi.

## D-073 — Resolución de 2.a(i): el observable es el plan observable

**Contexto.** Frente 2.a, componente (i) de los tres registrados en D-061 (`DECISIONS.md:2685`): «sobre qué observable evalúa el juez la tesis». Este asiento resuelve el sustrato observable, sobre corpus vivo del núcleo normativo (`plan-observable.md`, `protocolo-evaluacion.md`), ancla `601fff1`.

**Decisión.** Queda resuelto (i): el observable sobre el que opera la evaluación es el plan observable, objeto normado por `plan-observable.md` §4, según declara `protocolo-evaluacion.md:32` («el objeto evaluado — el plan observable»). La proyección (§5) y la unidad de observación / día (`protocolo-evaluacion.md:24`) no son co-componentes de igual rango, sino subordinados a ese objeto: la proyección se computa exclusivamente desde él (§5.1); el día es un elemento de `days`, campo del contrato de §4. No se registra ninguna «composición de sustrato»: el corpus no la sostiene.

**Límite de alcance.** Este asiento resuelve el sustrato observable de (i). No resuelve la relación entre ese observable y «la tesis» que se evalúa sobre él (`plan-observable.md:38` → D-048), ni la figura «juez» (no literal en el núcleo). Ambas quedan fuera de este asiento; se abrirán como acto propio si un trabajo posterior demuestra que las exige.

**Estado de 2.a.** (i) queda resuelto; (ii) y (iii) permanecen abiertos, sin orden interno fijado entre ellos.

## D-074 — [2026-07-27] Corrección de apoyo documental: :3263 sobre-atribuye a :2691 el enunciado de no-serialización

Tipo: docs-only · corrección de apoyo documental · append-only. HEAD de verificación: af66978. Decide: Javi.

**Contexto.** En el arranque del trabajo sobre 2.a(ii) —suficiencia de C v1 para soportar el protocolo (origen: `DECISIONS.md:2271`, D-047)— se identificó que D-072 `DECISIONS.md:3263` presenta como «ligadura declarada en `DECISIONS.md:2691`» un enunciado de no-serialización de los componentes de 2.a. Por ser la única pieza que amenazaba con volverse load-bearing para el razonamiento sobre (ii), se cotejó verbatim contra el repo vivo (`af66978`) el texto de origen `:2691` frente a la caracterización de `:3263`.

**Evidencia (verbatim, `af66978`).**

D-061, `DECISIONS.md:2691` (punto 3):
> «El trabajo siguiente del Frente B comienza por la subpregunta del sustrato (2.a): determinar sobre qué observable evalúa el juez, resolviendo la suficiencia de C v1 y su relación con la definición contractual del objeto. La elección de familia de diseño experimental (2.b) queda diferida hasta que ese sustrato esté resuelto: no se especifica una familia sin haber fijado el observable sobre el que operaría.»

D-072, `DECISIONS.md:3263`:
> «Alcance (dentro): los tres componentes de 2.a según `DECISIONS.md:2889-2894` — (i) el observable; (ii) la suficiencia de C v1 para soportar el protocolo (`:2271`); (iii) la relación —«nunca derivada»— entre C v1 y la definición contractual del objeto (`plan-observable.md` §2/§4). Los tres se abordan como facetas internas de un mismo trabajo, conforme a la ligadura declarada en `DECISIONS.md:2691` (verbo principal «determinar» el observable, gerundios «resolviendo la suficiencia... y su relación...»); no se serializan ni se separan en preguntas independientes.»

**Decisión (fija qué declara y qué no declara `:2691`).**
1. `:2691` declara una estructura todo/parte: verbo principal «determinar» (el observable), con dos gerundios subordinados —«resolviendo la suficiencia de C v1 y su relación con la definición contractual del objeto»—. Esto es: resolver (ii) y (iii) es parte de determinar (i).
2. `:2691` no declara que (ii) y (iii) no puedan serializarse entre sí, ni que constituyan una única pregunta indivisible. Sobre la serializabilidad de (ii)/(iii) entre sí, `:2691` guarda silencio.
3. `:3263` sobre-atribuye a `:2691` el enunciado «no se serializan ni se separan en preguntas independientes»: esa formulación relacional no figura en el texto de `:2691`. En `:2691` figura solo la estructura gramatical (un verbo principal y dos gerundios) que `:3263` cita como base; la conclusión de no-serialización es añadida por D-072.

**Límite de alcance.**
- No corrige ni deroga D-072 (`DECISIONS.md` es append-only): solo deja constancia de que su lectura de `:2691` excede lo que el texto de origen declara. La decisión de gobierno de D-072 de abordar (i)(ii)(iii) «dentro» del frente permanece en pie.
- No decide si (ii) y (iii) son serializables: `:2691` no lo resuelve y este asiento tampoco. Solo fija qué declara y qué no declara `:2691`.
- No abre (iii): constatar que `:2691` menciona «su relación con la definición contractual del objeto» no es abrir ni caracterizar (iii).
- No abre D-048. No incorpora los `.xlsx`.
- No mueve el estado de apertura de (ii): «(ii) abierta» cuelga de D-072 `DECISIONS.md:3271`, no de `:3263`, y este asiento no lo toca.

Decide: Javi.

## D-075 — Asiento: partición normativa de (ii) en ii-auto / ii-med

**Naturaleza:** Decisión normativa. Adopta una partición sobre terreno ya demostrado; no reconoce, no demuestra.

**Fuente de la demostración:** `docs/evidence/protocolo-evaluacion/R-0-observacion-vs-muestreo-ii.md` (sellado en `abb468f`). El R-0 demuestra la partición del terreno; este asiento la adopta como normativa. Actos separados.

**Pregunta resuelta (F-δ-Q):** ¿Se asienta (ii) —la suficiencia de C v1 para soportar el protocolo de evaluación— como partición normativa en ii-auto / ii-med, con ii-auto autónomo e ii-med mediado por la relación C v1↔objeto, o permanece (ii) como requisito único, dejando esa partición solo como hecho demostrado sin adopción normativa?

**Decisión:** Se adopta la partición normativa. (ii) deja de tratarse como requisito único y se escinde en dos sub-cuestiones con estatus distinto:

- **ii-auto** — eje de muestreo/reproducibilidad. Su evaluación no enruta por el contrato del objeto (`plan-observable.md` §4.2) y, por tanto, no requiere la relación C v1↔objeto. El tamaño de muestra N (§5.6 del protocolo) es el caso limpio: cuenta iteraciones semanales sin invocar la colección `days`. Sub-cuestión autónoma.

- **ii-med** — eje de cegado (§6.1 del protocolo, no-filtración del productor). Su evaluación enruta por el contrato del objeto —el contenido evaluado es el objeto— y queda **mediada** por la relación C v1↔objeto: juzgar si C v1 basta para blindar la identidad del productor exige saber qué campos del objeto exceden a C v1. Mediación, no herencia ni prerrequisito. La caracterización precisa de esa relación permanece en **divergencia registrada y no resuelta** (dos caracterizaciones incompatibles en corpus: C v1↔proyección vs. C v1↔definición contractual del objeto); este asiento no la resuelve y la deja viva como deuda aguas abajo.

**Alcance / lo que este asiento NO hace:**
- No resuelve la relación C v1↔objeto ni elige entre sus dos caracterizaciones divergentes.
- No fija orden de trabajo entre ii-auto e ii-med.
- No cierra (ii): ii-auto queda listo para trabajarse de forma autónoma; ii-med queda bloqueado por la divergencia de caracterización, que es su propio acto.

**Consecuencia:** ii-auto es descargable sin resolver la relación C v1↔objeto. ii-med no, hasta que la divergencia de caracterización se asiente por separado.

## D-076 — Constitución de ii-auto: pregunta propia y extensión normativa

**Contexto / dependencia.** D-075 (`DECISIONS.md:3313-3332`) escinde (ii) en dos sub-cuestiones autónomas y caracteriza ii-auto como «eje de muestreo/reproducibilidad» cuya evaluación no enruta por el contrato del objeto (`plan-observable.md §4.2`) y no requiere la relación C v1↔objeto (`DECISIONS.md:3323`). D-075 no fija una pregunta propia dedicada a ii-auto ni delimita su extensión normativa. El R-0 de reconocimiento (`docs/evidence/protocolo-evaluacion/R-0-reconocimiento-ii-auto.md`, sellado en `4c886f5`, vigente en `7edb6dc`) demuestra ambos huecos: el corpus no fija oración interrogativa dedicada a ii-auto (`R-0-reconocimiento-ii-auto.md:69`, `:112`), y no distingue de forma expresa si ii-auto adopta el mapeo completo de muestreo o solo el caso de §5.6 (`R-0-reconocimiento-ii-auto.md:63`, `:115`). El R-0 demuestra; este asiento decide. Actos separados.

**Decisión 1 — Pregunta propia (constitutiva).** Se fija como pregunta propia de ii-auto:

> «¿Se fija ii-auto como el eje de muestreo/reproducibilidad, sin dependencia de la relación C v1↔objeto?»

Redactada de novo sobre la caracterización literal de `DECISIONS.md:3323`. No se consume la formulación candidata del R-0 (`R-0-reconocimiento-ii-auto.md:73`), que el propio R-0 sella como NO FIJADA POR EL CORPUS y no consumible. El acto de asentar responde afirmativamente esta pregunta al fijar ii-auto como tal eje sobre la base de `:3323`.

**Decisión 2 — Extensión normativa.** La extensión normativa de ii-auto se fija en §5.6 del protocolo de evaluación (tamaño de muestra N, «el caso limpio» que D-075 cita literal en `DECISIONS.md:3323`). El mapeo completo de las demás cláusulas de muestreo/reproducibilidad (§5.5 semillas, §5.8 agregación, etc.) permanece demostrado en el R-0 previo (`docs/evidence/protocolo-evaluacion/R-0-observacion-vs-muestreo-ii.md`, sellado en `abb468f`) pero NO se adopta como normativo en este asiento. Su adopción, si procede, será acto propio futuro.

**Alcance.** Este asiento constituye la pregunta propia y fija la extensión mínima (§5.6). No resuelve el contenido sustantivo de evaluación de ii-auto (acto resolutivo, futuro) ni el estatus de ii-auto como frente operativo vs. sub-cuestión (acto de estatus, futuro).

## D-077 — Estatus de ii-auto: no decidible como está formulado; subordinación a acto de criterio

**Contexto / dependencia.** D-076 (`DECISIONS.md:3346`) difirió de propia mano el estatus de ii-auto —frente operativo propio vs. sub-cuestión— a un «acto de estatus, futuro»; este es ese acto. Al abrirlo, el reconocimiento previo estableció que la distinción sobre la que descansaría la clasificación no está fijada por el corpus sellado: `DECISIONS.md:3346` (D-076) deja el estatus frente-vs-sub-cuestión diferido de propia mano como acto futuro, sin resolverlo; el R-0 de reconocimiento (`docs/evidence/protocolo-evaluacion/R-0-reconocimiento-ii-auto.md:106`, sellado en `4c886f5`, vigente en `7edb6dc`) sella la promovibilidad de ii-auto —si su naturaleza puede tratarse operativamente como frente propio— como NO LOCALIZADA, sin que el corpus lo declare en un sentido ni en otro; y D-046 (`DECISIONS.md:2209-2237`) define «frente» únicamente como mecanismo organizativo que reemplaza al roadmap numerado, sin contrastarlo con «sub-cuestión» ni fijar criterio de promoción entre ambos.

**Decisión 1 — No decidibilidad.** La cuestión de estatus de ii-auto —«frente operativo propio vs. sub-cuestión»—, tal como está formulada, NO ES DECIDIBLE sobre el corpus vigente: presupone un contraste frente/sub-cuestión cuyo criterio no está fijado (D-046 define «frente» solo organizativamente; la promovibilidad quedó NO LOCALIZADO en el R-0).

**Decisión 2 — Subordinación.** La cuestión se RETIRA como está planteada y queda SUBORDINADA a un acto futuro de criterio que fije, con carácter general, la distinción «frente operativo» vs. «sub-cuestión». Hasta que ese acto exista, no procede clasificar ii-auto en ninguno de los dos sentidos.

**Alcance.** Este asiento no clasifica ii-auto (ni promueve a frente ni ratifica sub-cuestión) ni define el criterio frente/sub-cuestión: solo constata su ausencia en el corpus sellado y difiere la definición a acto futuro. No afirma exhaustividad —no sostiene que el criterio no exista en ninguna parte, sino que los hechos sellados citados no lo fijan—; el barrido de perímetro amplio del reconocimiento de sesión no se adopta como normativo.

## D-078 — [2026-07-29] Asiento de Rama 1: adjudicación de la co-referencia proyección ↔ definición contractual del objeto

Tipo. Decisión normativa (asiento). Decide sobre terreno exhibido por `docs/evidence/protocolo-evaluacion/R-0-caracterizacion-cv1-objeto.md`, sellado en el árbol de `f43db50`. El R-0 demuestra; este asiento decide. Actos separados.

Ancla. `origin/main @ f43db50`.

Objeto. Adjudicar si «proyección» (`plan-observable.md §2`, D-058 `DECISIONS.md:2610`) y «definición contractual del objeto» (`plan-observable.md §2/§4`, D-061 `DECISIONS.md:2685`, D-072 `DECISIONS.md:3263`) co-refieren, y verificar la incompatibilidad consignada en D-075 `DECISIONS.md:3325`. Precondición de ii-med.

Perímetro leído. `docs/spec/plan-observable.md §2 (:24-32) + §4 (:42-68) + §5 (:70-82)`, literal contra `f43db50`. El perímetro incorpora §5 («Requisitos de proyección») por ratificación previa al acto, para que toda conclusión negativa quede acotada a un perímetro que contiene la sección nominalmente más relevante al término en disputa.

Exhibición decisiva.

* `plan-observable.md:30`: «Plan observable» = objeto que satisface el contrato de §4.
* `plan-observable.md:31`: «Proyección» = transformación de un plan observable a la representación que consumirá la evaluación, sujeta a §5.
* `plan-observable.md:74` (§5.1): toda proyección deberá computarse exclusivamente a partir del plan observable.

Decisión 1 — Co-referencia: negativa. «Proyección» y «definición contractual del objeto» no co-refieren. §2 los fija como entidades distintas ligadas por una relación funcional: la proyección es una transformación del objeto (`:31`), computada exclusivamente a partir del plan observable (`:74`). El objeto es lo que satisface el contrato de §4 (`:30`); la proyección es aguas abajo de él.

Decisión 2 — Verificación de D-075. La incompatibilidad consignada en D-075 `DECISIONS.md:3325` no queda confirmada tras la lectura literal de `plan-observable.md` §2 y §5. La lectura de esas secciones muestra que «proyección» y «definición contractual del objeto» designan entidades distintas, por lo que las dos relaciones comparadas —[C v1↔proyección] (D-058 `:2610`) y [C v1↔definición contractual del objeto] (D-061 `:2685`, D-072 `:3263`)— dejan de constituir caracterizaciones rivales de un mismo término.

Alcance append-only. Este asiento no deroga D-075 ni ningún asiento previo. La partición ii-auto/ii-med de D-075 permanece vigente; únicamente su calificación de la relación C v1↔objeto como «divergencia incompatible» deja de estar sostenida por el literal de §2/§5, conforme a la Decisión 2.

Residual acotado — no decidido en este asiento. En qué lado de la distinción objeto/proyección cae C v1 exige el literal de D-047 (`DECISIONS.md`), fuera del perímetro leído. Este asiento no lo pronuncia. Pasa a ser el siguiente reconocimiento de la cadena de Rama 1.

Efecto sobre ii-med. ii-med (D-075 `:3325`) permanece bloqueado únicamente por el reconocimiento del residual C v1↔lado (lectura de D-047). Resuelto ese reconocimiento, ii-med queda desbloqueado: su formulación —qué campos del objeto §4 exceden a C v1— dispone ya de la relación objeto/proyección fijada por este asiento.

Estado. Rama 1: co-referencia adjudicada (negativa); incompatibilidad de D-075 no confirmada por el literal de §2/§5; relación objeto↔proyección fijada (`:30`, `:31`, `:74`). Residual C v1↔lado diferido al reconocimiento de D-047, que es ahora el único bloqueo de ii-med.

## D-079 — [2026-07-30] Cierre de Rama 1: disposición del residual C v1↔lado y desbloqueo de ii-med

**Contexto / dependencia.** D-078 (`DECISIONS.md:3358`) dejó dos remisiones encadenadas. Primera: el residual «en qué lado de la distinción objeto/proyección cae C v1» se difirió como «el siguiente reconocimiento de la cadena de Rama 1» (`DECISIONS.md:3380`) —reconocimiento, no asiento—. Segunda: fijó el régimen de dependencia de ii-med — ii-med «permanece bloqueado únicamente por el reconocimiento del residual C v1↔lado (lectura de D-047); resuelto ese reconocimiento, ii-med queda desbloqueado» porque su formulación dispone ya de la relación objeto/proyección fijada por D-078 (`DECISIONS.md:3382`).

Ese reconocimiento se ejecutó y quedó sellado como evidencia versionada en `docs/evidence/R-0-reconocimiento-D-047.md` (vigente en `e701705`). Su conclusión terminal es negativa respecto de D-047: «D-047 no ubica C v1 en la dicotomía objeto/proyección. Desarrolla un marco conceptual propio» (`R-0-reconocimiento-D-047.md:76`), y «entre ese marco y la distinción objeto/proyección permanece fuera del perímetro de D-047» (`:79`), sostenido por el literal en `:59`.

El R-0 demuestra; este asiento decide. El reconocimiento respondió a la pregunta que tenía encomendada —¿fija D-047 el lado?— con un no. Este asiento no la reabre ni intenta obtener de D-047 lo que el R-0 demostró ausente: dispone el residual ya reconocido y declara su efecto sobre ii-med conforme a `DECISIONS.md:3382`.

**Decisión 1 — Disposición del residual C v1↔lado.** El reconocimiento del residual C v1↔lado queda concluido con resultado negativo respecto de D-047: el corpus, por vía de D-047, no adjudica en qué lado de la distinción objeto/proyección cae C v1, y la reconciliación entre el marco propio de D-047 y esa distinción permanece fuera de su perímetro (`R-0-reconocimiento-D-047.md:76`, `:79`). El residual no se transforma en una decisión positiva sobre la ubicación de C v1 ni queda resuelto con carácter general; lo que este asiento dispone es la conclusión del reconocimiento, no la del contenido sustantivo de la cuestión.

**Decisión 2 — Efecto sobre la dependencia de ii-med.** Conforme al régimen fijado en D-078 (`DECISIONS.md:3382`), el reconocimiento del residual C v1↔lado ha quedado resuelto en los términos que documenta `docs/evidence/R-0-reconocimiento-D-047.md`. Con ello queda satisfecha la única precondición documental que D-078 imponía sobre ii-med. En consecuencia, ii-med deja de estar bloqueado. El desbloqueo no deriva de una adjudicación positiva del lado de C v1 —que este asiento no realiza—, sino de que la dependencia establecida por D-078 exigía la resolución del reconocimiento y no una determinada respuesta sustantiva a ese reconocimiento.

**Distinción preservada.** Este asiento mantiene separadas dos cosas: resolver un reconocimiento (cumplido: el R-0 respondió a su pregunta) y resolver el contenido sustantivo de la cuestión reconocida (no cumplido: dónde cae C v1 sigue sin adjudicarse). El desbloqueo de ii-med se apoya en la primera, no en la segunda. Se evita por tanto toda formulación que infiera que «el lado deja de importar»: el lado no se decide aquí, y su no-decisión no es obstáculo para ii-med bajo el régimen de D-078.

**Alcance append-only.** No deroga D-047, D-075 ni D-078 ni ningún asiento previo. No desarrolla el marco conceptual de D-047 ni cita literalmente la Decisión 1 de D-078. No decide ii-med: únicamente lo desbloquea, dejándolo listo para su propio asiento —qué campos del objeto §4 exceden a C v1—, que queda fuera del presente. No toca la disposición de (ii) post-D-077 (Fork B), en cola. No incorpora los `.xlsx`.

**Estado.** El residual C v1↔lado queda dispuesto en los términos de este asiento. El bloqueo documental identificado por D-078 (`DECISIONS.md:3382`) queda levantado. ii-med queda desbloqueado y pendiente únicamente de su asiento propio.

**Referencias.** D-047 (`DECISIONS.md:2239-2324`), D-075 (`DECISIONS.md:3313-3332`), D-078 (`DECISIONS.md:3358-3384`, en particular `:3380`, `:3382`), `docs/evidence/R-0-reconocimiento-D-047.md` (`:59`, `:76`, `:79`).

## D-080 — [2026-07-31] Asiento de ii-med: disposición estructural de los campos del objeto §4 que exceden a C v1

**Naturaleza.** Decisión normativa (asiento). Dispone sobre terreno demostrado; no reconoce, no demuestra. Único acto normativo de ii-med en el plano estructural. El R-0 demuestra; este asiento decide. Actos separados.

**Ancla.** `origin/main @ 0b60969`.

**Fuente de la demostración.** `docs/evidence/protocolo-evaluacion/R-0-reconocimiento-ii-med.md` (sellado en el árbol de `0b60969`, leído sobre HEAD `61b8e3c`). El R-0 exhibe la diferencia de conjuntos entre el contrato del objeto y C v1 (Exhibit D, `:48-55`; diferencia, `:80-81`) sin calificarla (`:83`). Este asiento la dispone normativamente.

**Contexto / dependencia.** D-075 (`DECISIONS.md:3313-3332`) escindió (ii) en ii-auto / ii-med y caracterizó ii-med como eje mediado por la relación C v1↔objeto (`:3325`). D-078 (`DECISIONS.md:3358`) adjudicó negativamente la co-referencia proyección↔definición contractual del objeto y fijó la relación objeto↔proyección (`:3384`). D-079 (`DECISIONS.md:3386`) dispuso el residual C v1↔lado y desbloqueó ii-med, dejándolo «listo para su propio asiento —qué campos del objeto §4 exceden a C v1—» (`:3400`). Este es ese asiento. Su pregunta es, literal, la que D-078/D-079 formulan: qué campos del objeto §4 exceden a C v1 — plano estructural, no informativo.

**Objeto de la comparación (los dos lados, corpus vivo @ 0b60969).**
- C v1: «la semana como 14 posiciones (7 días × {comida, cena})» (`DECISIONS.md:2261`), congelada con ese alcance y solo ese, con la suficiencia heredada a este frente (`:2271`) y la composición excluida por D-047 (`:2294`). Acarrea el andamiaje temporal de `plan-observable.md:49-52` (§4.2.1–§4.2.4).
- Contrato del objeto: `plan-observable.md` §4 (`:42-68`).

**Decisión 1 — Criterio estructural de exceso.** Un elemento constituye exceso respecto de C v1 si, y solo si, forma parte de las obligaciones estructurales del contrato del objeto en `plan-observable.md` §4 —sea clave obligatoria (§4.1) u obligación anidada— y su satisfacción no queda garantizada por el andamiaje temporal que C v1 congela. El criterio es de presencia de obligación contractual, no de contenido informativo del campo. Un campo cuenta como exceso con independencia del valor concreto que su instanciación pueda portar.

**Decisión 2 — Disposición del conjunto de exceso.** Bajo el criterio de la Decisión 1, exceden a C v1:
- composición / identidad de plato — obligación anidada §4.2.5 (`plan-observable.md:53`), excluida de C v1 por D-047 (`DECISIONS.md:2294`);
- `strategy` — §4.3 (`plan-observable.md:55`);
- `weekWarnings` — §4.4 (`plan-observable.md:57-59`);
- `weekProblems` — §4.4 (`plan-observable.md:57-59`);
- `weekScore` — §4.5 (`plan-observable.md:61`), con independencia del valor concreto que contenga;
- `decisionLog` — §4.6 (`plan-observable.md:63-66`), campo opcional del contrato; entra al conjunto de exceso dejando constancia expresa de su carácter opcional.

Este conjunto coincide con el exhibido por el R-0 (Exhibit D). El asiento lo cita como demostrado y lo dispone; no lo recomputa.

**No entran (consecuencia del criterio, no decisión adicional).** Las normas del contrato que no son campos del objeto: la regla de contención estructural (§4.0, `plan-observable.md:44`) y la autosuficiencia del objeto (§4.7, `plan-observable.md:68`). El asiento dispone sobre campos del objeto, no sobre normas de interpretación del contrato. El andamiaje temporal §4.2.1–§4.2.4 (`plan-observable.md:49-52`) no excede: es precisamente lo que C v1 congela (R-0, Exhibit C).

**Fuera de alcance — β preservado.** Este asiento NO valora si la ausencia en C v1 de los campos anteriores satisface la obligación de no-inferencia del productor de `protocolo-evaluacion.md:53` (§6, ítem 1). Esa valoración —el eje de cegado— cambia de pregunta: deja de ser comparación estructural contrato↔C v1 y pasa a ser evaluación frente al requisito del protocolo. Es puente argumental no fijado por la cadena D-078 → D-079 y merece acto normativo propio. ii-med, tal como D-079 lo desbloqueó, se cierra en el plano estructural; el plano de cegado queda expresamente fuera.

**Cierre de ii-med.** Con la Decisión 1 y la Decisión 2, ii-med queda resuelto en su plano estructural: el conjunto de campos del objeto §4 que exceden a C v1 queda dispuesto normativamente. (ii) NO queda cerrada: la disposición de (ii) post-D-077 (Fork B — si (ii) cierra sobre ii-med en solitario o exige disposición propia de la no-decidibilidad de ii-auto sellada en D-077) permanece en cola, aguas abajo de este asiento.

**Consecuencias de higiene (registradas, no resueltas aquí).**
- El fantasma «§6.1 del protocolo» vuelve al saco de higiene sin destino asignado. El R-0 ii-med (`R-0-reconocimiento-ii-med.md:98-101`) atribuyó su retirada «al asiento de ii-med, primer acto que cita el cegado de forma normativa»; esa atribución presuponía que ii-med citaría el cegado. Bajo el alcance estructural aquí adoptado, ii-med NO cita el cegado de forma normativa, por lo que no es el hogar de esa retirada. La regla de citación (`protocolo-evaluacion.md:53` o «§6, ítem 1», no «§6.1 del protocolo») se retirará en el acto propio que toque el plano de cegado. No se retira aquí por vía indirecta.
- Colisión de líneas `:53` entre specs, registrada: `plan-observable.md:53` designa §4.2.5 (composición); `protocolo-evaluacion.md:53` designa §6 ítem 1 (cegado). Toda cita de este asiento al primero va calificada.

**Alcance append-only.** No deroga D-047, D-075, D-078 ni D-079 ni ningún asiento previo. No resuelve en qué lado de la distinción objeto/proyección cae C v1 (no reabierto; dispuesto negativamente por D-078/D-079). No valora suficiencia de cegado (β, fuera). No toca Fork B (en cola). No incorpora los `.xlsx`.

**Estado.** ii-med: resuelto en el plano estructural. Conjunto de exceso dispuesto. Plano de cegado: fuera de alcance, acto propio pendiente. (ii): abierta, pendiente de Fork B.

**Referencias.** D-047 (`DECISIONS.md:2239-2324`), D-075 (`DECISIONS.md:3313-3332`), D-078 (`DECISIONS.md:3358-3384`), D-079 (`DECISIONS.md:3386-3404`), `plan-observable.md` §4 (`:42-68`), `docs/evidence/protocolo-evaluacion/R-0-reconocimiento-ii-med.md`.

**Decide:** Javi.

## D-081 — [2026-08-05] Asiento de Fork B: cierre de (ii) sobre la disposicion estructural de ii-med

**Naturaleza.** Acto de disposicion (asiento), constitutivo y singular. Resuelve el fork que
D-080 (`DECISIONS.md:3436`) dejo abierto. Consume la demostracion sellada en el R-0 de
reconocimiento de Fork B; no la reproduce. Su objeto se limita a esta configuracion.

**Fuente de la demostracion.** `docs/evidence/protocolo-evaluacion/R-0-reconocimiento-fork-B.md`,
alcanzable en `ec7b5cb`; demostracion ejecutada por el R-0 @ `aedf8cf` (su HEAD declarado).
`DECISIONS.md` identico entre `aedf8cf` y `ec7b5cb` (verificado: `git diff aedf8cf ec7b5cb -- DECISIONS.md` vacio), por lo que el asiento @ `ec7b5cb` consume sin repetir el reconocimiento.

**Perimetro consumido.** El declarado por el R-0 en sus secciones «Perimetro inspeccionado» y «Conjunto de terminos de barrido»: `DECISIONS.md` integro @ `aedf8cf` bajo el term-set literal alli fijado. Se remite a ese literal; no se resume ni se estrecha.

**Objeto.** El planteado por D-080 (`DECISIONS.md:3436`): si (ii) cierra sobre ii-med en solitario, o exige disposicion propia de la no-decidibilidad de ii-auto sellada en D-077.

**Hecho consumido (descriptivo).** El R-0 concluye, dentro de su perimetro y term-set declarados, desenlace C: no localiza A (disposicion sustantiva de ii-auto) ni B (regla adoptada de cierre de (ii)); su Veredicto sella «Localizada: NO» para ambas. Se remite a esa conclusion literal. Este hecho queda ligado al perimetro del R-0; no se amplia a «el corpus».

**Disposicion (constitutiva, singular).** Sobre el fork asi planteado y el hecho C, este asiento dispone —no deriva— que, para la configuracion en que Fork B se situa (D-075 `:3313-3332`, D-077 `:3348-3357`, D-080 `:3406-3448`), la disposicion estructural de ii-med alcanzada en D-080 basta para tener (ii) por cerrada. En consecuencia, (ii) queda cerrada sobre ii-med en solitario.

Como parte de esta disposicion, y no como lectura obligada del material previo, D-081 dispone ademas que la no-decidibilidad de ii-auto sellada en D-077 (`:3352`, `:3354`) no es condicion del cierre de (ii): queda desacoplada de ese cierre.

Esta disposicion consume unicamente el fork abierto por D-080 (`:3436`) y no incorpora determinacion adicional distinta de la necesaria para resolver ese objeto.

**Sobre ii-auto.** Este asiento no resuelve ii-auto ni altera su estatus, que permanece el dispuesto por D-077. Lo dispuesto aqui es el desacoplamiento de ese estatus respecto del cierre de (ii), no su resolucion.

**Sobre β.** El plano β de cegado / no-inferencia de ii-med (`protocolo-evaluacion.md:53`, §6 item 1) permanece fuera del objeto de este asiento, donde D-080 lo dejo (`:3434`). D-081 dispone que β no es condicion del cierre de (ii) aqui alcanzado; no lo consume, no lo interpreta y no lo altera.

**Alcance append-only.** No deroga D-047, D-075, D-077, D-078, D-079 ni D-080 ni ningun asiento previo. Consume el fork que D-080 (`:3436`) dejo en cola; no lo reabre. No incorpora los `.xlsx`.

**Alcance de la negativa.** El hecho C se refiere a lo no hallado dentro del perimetro declarado por el R-0 (`DECISIONS.md` integro @ `aedf8cf`, term-set literal). No afirma ausencia global ni prejuzga actos futuros.

**Estado.** (ii): cerrada, sobre la disposicion estructural de ii-med, en solitario. ii-auto: estatus segun D-077, desacoplado del cierre de (ii). β: fuera, donde D-080 lo dejo.

**Decide:** Javi.

## D-082 — [2026-08-07] Asiento de 2.a(iii): cierre del componente (iii) sobre la fundamentacion exhibida

**Naturaleza.** Acto de disposicion (asiento), singular y constitutivo. Toma el componente
2.a(iii) por objeto y dispone sobre el. No constituye regla metodologica alguna; su alcance
se agota en (iii). Consume la demostracion sellada en el R-0 de reconocimiento de 2.a(iii);
no la reproduce.

**Ancla.** `origin/main @ d8e31ba`.

**Fuente de la demostracion.** `docs/evidence/protocolo-evaluacion/R-0-reconocimiento-2a-iii.md`
(HEAD declarado del R-0: `3c20f31`; sellado en el merge `d8e31ba`). El unico cambio de
`DECISIONS.md` entre `aedf8cf` y `d8e31ba` es la incorporacion integra de D-081 (verificado en
terminal: `git diff aedf8cf..HEAD -- DECISIONS.md`, un unico bloque de adicion, cero lineas
eliminadas). D-081 esta dentro del perimetro inspeccionado por el R-0, que lo enumera. No
consta modificacion del tramo inspeccionado por el R-0; por tanto este asiento consume dicho
reconocimiento sin repetirlo.

**Objeto.** El componente 2.a(iii) identificado en D-061 (`DECISIONS.md:2685`): la relacion
«nunca derivada» entre C v1 y la definicion contractual del objeto (`plan-observable.md §2/§4`)
— el par {C v1, definicion contractual del objeto}. El objeto del acto es (iii); no lo es la
suficiencia de ningun asiento previo, que interviene solo como fundamentacion.

**Fundamentacion.** El R-0-2a-iii y los asientos D-078 (`DECISIONS.md:3358-3384`), D-079
(`DECISIONS.md:3386-3404`) y D-080 (`DECISIONS.md:3406-3448`). El R-0 concluye, en su seccion
Veredicto y dentro del perimetro y term-set alli declarados: no se localiza acto cuya
disposicion tome (iii) por objeto; si se localizan actos dispositivos sobre objetos relacionados
con (iii) sin que el objeto del acto sea (iii) — D-078, D-079 y D-080 —, exhibidos sin categoria
reutilizable. El R-0 reservo expresamente la suficiencia de esa evidencia para tener (iii) por
resuelta a un asiento propio; este es ese asiento.

**Disposicion (constitutiva).** Sobre la fundamentacion exhibida, este asiento dispone —no
deriva— el cierre de (iii). En consecuencia, (iii) queda cerrada sobre la fundamentacion
exhibida.

**Motivacion de la disposicion.** El R-0 identifico un vacio de objeto, no un vacio de
evidencia: lo no hallado fue un acto que tomara (iii) por objeto, no evidencia suficiente sobre
la relacion. Este asiento dispone que ese vacio de objeto no constituye, por si mismo, razon
impeditiva del cierre una vez que existe un acto que toma (iii) por objeto — pues D-082 es ese
acto. El peso de la disposicion recae, por tanto, sobre si la fundamentacion disponible permite
que ese acto nuevo disponga el cierre; y la evidencia exhibida no fue reconocida por el R-0 como
insuficiente, sino como no tomada por objeto. El cierre no se sigue por derivacion del R-0 —la
fundamentacion delimita el espacio de disposiciones defendibles, no selecciona una—; se dispone.
Lo que D-082 aporta al corpus no es evidencia nueva, sino la primera disposicion sobre un objeto
cuya evidencia ya estaba delimitada.

**Fuera de alcance (sin determinacion).** Este asiento no dispone sobre 2.a como conjunto: su
objeto es (iii), no el estado global de 2.a. El cierre de (iii) podra tener consecuencias
logicas para la lectura posterior del corpus; D-082 no las constituye. Tampoco toca el plano β
de cegado / no-inferencia (`protocolo-evaluacion.md:53`, §6 item 1) ni el estatus de ii-auto
(D-077): ninguno es objeto de (iii); se nombran para que su no-mencion dispositiva no se lea
como disposicion tacita. Cualquier acto sobre 2.a como conjunto, sobre β o sobre ii-auto sera
objeto propio de asiento propio.

**Alcance append-only.** No deroga D-047, D-061, D-073, D-075, D-077, D-078, D-079, D-080 ni
D-081 ni ningun asiento previo. No constituye regla metodologica transversal. No incorpora los
`.xlsx`.

**Alcance de la negativa.** El vacio de objeto que el R-0 sella se refiere a lo no hallado
dentro del perimetro y term-set declarados por el R-0. No afirma ausencia global ni prejuzga
actos futuros.

**Estado.** (iii): cerrada, sobre la fundamentacion exhibida (R-0-2a-iii + D-078/D-079/D-080).

**Referencias.** D-061 (`DECISIONS.md:2685`), D-078 (`DECISIONS.md:3358-3384`), D-079
(`DECISIONS.md:3386-3404`), D-080 (`DECISIONS.md:3406-3448`), D-081 (`DECISIONS.md:3450-3480`),
`docs/evidence/protocolo-evaluacion/R-0-reconocimiento-2a-iii.md`, `plan-observable.md` §2/§4.

**Decide:** Javi.

## D-083 — [2026-08-11] Disposición de la frontera contenido/ajeno del cegado (§6.1)

Fecha: 2026-08-11 · HEAD de referencia: `81c3f31` · Decide: Javi · Tipo: disposición normativa

### Contexto

§6.1 de `protocolo-evaluacion.md` obliga a que el protocolo no introduzca información ajena al contenido evaluado que permita inferir el productor de un plan, pero no traza la frontera entre contenido evaluado e información ajena. D-058 (`DECISIONS.md:2610`, dependencia (d)) registró esa frontera como no trazada por ninguna norma. El objeto material sobre el que la frontera opera es el plan observable normado por `plan-observable.md §4`. §5.5 de `plan-observable.md` regula la proyección y, conforme a §1.2.b del mismo documento, el diseño del protocolo ciego queda fuera de su ámbito y es materia de norma propia. El protocolo, por su parte, regula el proceso de evaluación y el cegado, sin remitir a §5.5. En consecuencia, este asiento no adopta §5.5 por remisión ni lo trata como norma del cegado. Este asiento dispone la frontera exigida por §6.1. No evalúa la conformidad de ninguna instanciación concreta del cegado, no resuelve la relación entre C v1 y proyección (dependencia (c), distinta y no reabierta) y no ejecuta la evaluación de suficiencia propia de ii-med.

### Decide

1. **Disposición de la frontera.** A los efectos de la obligación de §6.1 de `protocolo-evaluacion.md`, se dispone la siguiente frontera sobre todo rasgo observable de un objeto de plan conforme a `plan-observable.md §4`:

   **(1.a) Contenido evaluado.** Un rasgo pertenece al *contenido evaluado* si su presencia y estructura están normativamente definidas por `plan-observable.md §4` como parte del plan observable. La determinación se hace por la relación del rasgo con lo que §4 norma positivamente, no por su valor concreto ni por su variación entre productores.

   **(1.b) Información ajena.** Un rasgo pertenece a la *información ajena al contenido evaluado* —y es por tanto materia de la obligación de neutralización de §6.1— si es observable en el artefacto y no pertenece al contenido evaluado según (1.a). Quedan comprendidos en esta categoría, sin que la enumeración la agote: (i) los rasgos que §4 no norma; (ii) los rasgos que §4 declara expresamente fuera de su contrato (§4.7); (iii) los rasgos de presentación, serialización o transporte del artefacto no normados como estructura por §4.

   **(1.c) Regla de determinación.** La pertenencia de un rasgo a (1.a) o (1.b) se determina exclusivamente por su relación con la normación positiva de §4, con anterioridad e independencia de toda consideración sobre si el rasgo permite o no inferir el productor. Esta última consideración —la suficiencia de la neutralización frente a §6.1— es acto posterior y separado, no regulado por esta disposición.

   **(1.d) Semántica remitida.** Cuando §4 norma la presencia de un rasgo como clave obligatoria pero remite expresamente su interpretación o semántica a otra norma (p. ej. §4.5 respecto de `weekScore`), el rasgo pertenece al contenido evaluado en cuanto a su presencia y estructura; la información semántica remitida fuera de §4 no queda por ello incorporada al contenido evaluado por esta disposición.

2. **Completitud.** El criterio dispuesto en (1) es determinante sobre todo rasgo observable de un objeto conforme a §4: aplicado a cualquier plan observable así conforme, decide la pertenencia de cada rasgo a contenido evaluado o a información ajena, sin remanente pendiente de interpretación en una aplicación posterior. La disposición es intensional: no enumera campos, sino que fija la regla que determina la pertenencia de cualquiera de ellos.

3. **Alcance dispositivo.** Este asiento dispone la frontera; no constituye ni un procedimiento de cegado ni su implementación, no evalúa si un cegado que respete esta frontera satisface §6.1, no resuelve la dependencia (c), no ejecuta ii-med y no traza ninguna de las demás dependencias (a) y (b) de D-058. La evaluación de suficiencia y la instanciación concreta del cegado son actos posteriores y separados.

4. **§5.5 como precedente contextual.** La frontera aquí dispuesta no se funda en, ni adopta por remisión, §5.5 de `plan-observable.md`. Toda coincidencia entre la categoría (1.b) y la enumeración de §5.5 es contingente y no normativa: (1.b.iii) se dispone como regla propia de este asiento, no como incorporación de §5.5.

### Alcance

Disposición normativa; docs-only. No modifica `docs/spec/plan-observable.md` ni `docs/spec/protocolo-evaluacion.md`. No registra conformidad ni resultado de campaña de ningún motor. No toca las dependencias (a), (b) ni (c) de D-058. No incorpora los `.xlsx` pendientes.

### Herencia

La frontera dispuesta rige la instanciación futura del procedimiento de cegado exigida por la Nota de §6 de `protocolo-evaluacion.md`. La evaluación de conformidad de esa instanciación frente a §6.1-§6.3, y la evaluación de suficiencia propia de ii-med, son actos separados que este asiento no realiza ni prejuzga.

### Referencias

D-054, D-058, `docs/spec/protocolo-evaluacion.md` (§6.1), `docs/spec/plan-observable.md` (§4, §4.7, §5.5).

## D-084 — [2026-10-05] Cierre de la cadena procedimental sobre Vía 1 y la forma de registro

Decide: Javi. HEAD: `b2c600d`.

Contexto
Desde `fc1fec8`, el Frente B se ha dedicado a actos encadenados para habilitar la determinación de «común» (`docs/spec/protocolo-evaluacion.md:54`): el R-0 de procedencia de la dependencia hacia `plan-observable.md` (no versionado), el Nuevo Acto A (suspendido en HS-4; `docs/evidence/protocolo-evaluacion/2026-09-16-R-pertinencia-plan-observable-item2.md`), la reconstitución del freeze de Vía 1 (`docs/evidence/protocolo-evaluacion/2026-09-16-reconstitucion-freeze-via-1.md`, con la ratificación pendiente en el propio artefacto) y una disposición sobre la forma de registrar esa ratificación, ratificada en conversación el 2026-10-05 y nunca versionada. Ninguno de esos actos tiene efecto sobre el motor ni sobre el resultado de la evaluación de Fase 7, y la cadena no ha acercado la instanciación del cegado.

Decisión
1. Se cierra la cadena. Quedan cerrados, sin resultado y sin efecto normativo: el Nuevo Acto A, s2, s3, F-S.2, R-3, el ítem 5 de la base de Vía 1, la disposición del 2026-10-05 sobre la forma de registro y el acto previsto para versionarla.
2. El freeze de Vía 1 no se ratifica. El artefacto `2026-09-16-reconstitucion-freeze-via-1.md` (blob `a30a7326c8cbef2d81d9c0a2808dfa72be378b57`) se conserva sin modificar, como antecedente sin efecto normativo.
3. Los artefactos versionados de la cadena no se modifican ni se derogan. Conservan su valor como evidencia de lo realizado.
4. «Común» se determinará mediante un acto constitutivo del titular, en un asiento propio y sin reconocimiento previo del corpus. Su única base admisible es la finalidad del cegado: que quien evalúa no pueda identificar el motor que produjo cada plan. La viabilidad del resultado y la conveniencia técnica no son base.
5. Proporcionalidad, en adelante: los actos documentales del titular se registran como asiento directo en este archivo, sin freeze previo. Se exige freeze únicamente cuando el acto afecta al motor, a la ejecución de la evaluación o al cegado.

Estado resultante
Frente B: cadena procedimental cerrada. Cegado (§6): no instanciado; sigue bloqueando Fase 7 (D-058). Siguiente: D-085, determinación de «común»; después, instanciación del cegado.

## D-085 — [2026-10-05] Determinación de «común» en el cegado (§6 ítem 2)

Decide: Javi. HEAD: `98509ec`.

Contexto
`docs/spec/protocolo-evaluacion.md:54` exige que toda transformación destinada al cegado sea común a todos los motores comparados. D-084 fijó que su sentido se determina por acto constitutivo, con la finalidad del cegado como única base. D-083 clasifica como contenido evaluado los rasgos cuya presencia y estructura norma `plan-observable.md §4`, con independencia de su valor. Entre ellos hay rasgos que los motores emiten de forma distinta (D-057: `decisionLog` presente solo en engine2; `weekScore` numérico frente a `null`; `weekWarnings` con contenido frente a vacío), de modo que presentarlos al evaluador permitiría identificar el origen.

Decisión
1. Común. Una transformación de cegado es común cuando: (a) es la misma función, del mismo código y con los mismos parámetros, para las salidas de todos los motores; (b) no recibe ni consulta el motor de procedencia, ni contiene ramas que dependan de él; (c) trata cada rasgo por una regla general, nunca por una regla nombrada para un motor.
2. Vista del evaluador. La transformación proyecta cada plan sobre una misma vista, idéntica en estructura y serialización para todos los motores. La vista contiene solo el menú propuesto: los rasgos de contenido evaluado que describen los días, las comidas y los platos.
3. Exclusión. Queda fuera de la vista, para todos los motores, todo rasgo que refleje el razonamiento, la puntuación o los avisos del propio motor. Su evaluación, si procede, es acto separado y no forma parte de la evaluación ciega.
4. La lista de rasgos de la vista se fija en la instanciación del cegado, aplicando los puntos 2 y 3 sobre `plan-observable.md §4`, y se versiona con ella.
5. Relación con D-083. Este asiento no reclasifica ningún rasgo. La información ajena según D-083 se elimina siempre. La vista restringe además qué parte del contenido evaluado se presenta al evaluador.

Base: la finalidad del cegado (D-084, punto 4). Que la transformación resulte más fácil o más difícil de construir no es base.

Estado resultante
§6 ítem 2: determinado. Siguiente: instanciación del cegado (vista del evaluador y transformación común).

## D-086 — [2026-10-05] Alcance de Fase 7, contrato de la vista evaluable y evaluador externo

Decide: Javi. HEAD: `fb82145`.

Contexto
Las salidas del R-0 (`docs/evidence/protocolo-evaluacion/out/r0-buildPlan-run1.raw.json`, `out/r0-materializePlan.raw.json`) muestran que los motores no producen el mismo menú: legacy emite desayuno, comida y cena con cantidades, receta, compra, emoji y metadatos; engine2 emite comida y cena con un plato y atributos internos, sin cantidades, receta ni compra. Las claves de día, momento y plato difieren entre ambos.

Decisión
1. Alcance. La Fase 7 compara la selección de platos de comida y cena durante los siete días: el subconjunto observable que ambos motores producen en común. Quedan fuera el desayuno, las cantidades, las recetas, la lista de la compra, los emojis, los metadatos no comunes y las claves internas de cada motor.
2. Diferencia funcional. Lo excluido no se declara equivalente. La ausencia en engine2 de desayuno, cantidades y recetas queda registrada como diferencia de capacidad independiente. Un resultado de Fase 7 no acredita la sustitución de legacy en producción sobre el plan completo; la paridad funcional del plan completo es cuestión distinta y no resuelta.
3. Contrato común. Cada productor entrega la misma forma observable antes del cegado (día → momento → nombre del plato). La transformación ciega recibe solo ese contrato y no contiene reglas que lean claves propias de un motor. La adaptación se hace en los productores. D-085 no se enmienda.
4. Vista evaluable. 7 días × 2 momentos (comida, cena) × nombre original del plato, con posición del día 1–7 y etiqueta aleatoria por plan. La tabla etiqueta → motor se guarda fuera de la vista del evaluador.
5. Nombres. El nombre del plato es contenido y no se altera (`plan-observable.md` §6.3). La aleatorización oculta la correspondencia formal, no los estilos culinarios. Si un evaluador reconoce el origen por el nombre, se registra como condición de la prueba y no se corrige.
6. Evaluador. La Fase 7 la evalúa una persona externa que no conoce la correspondencia etiqueta → motor y que no ha trabajado con ninguno de los dos motores. Recibe únicamente la vista cegada. El titular no evalúa.

Estado resultante
Contrato de entrada del cegado determinado. Siguiente: implementación (adaptadores de productor y transformación común) y registro de la primera instanciación como evidencia versionada antes de Fase 7.

## D-087 — [2026-10-05] Diseño experimental de la primera Fase 7

Decide: Javi. HEAD: `737d062`.

Contexto
El cegado quedó instanciado y registrado como evidencia (`docs/evidence/protocolo-evaluacion/2026-10-05-instanciacion-cegado.md`, `737d062`). Sobre las salidas del R-0, la vista evaluable de un plan contiene en la comida del día 6 una salida de día libre («Comida libre 🎉») mientras el otro plan contiene un plato: una diferencia estructural que identifica el origen y dominaría la comparación. Este asiento fija el diseño de la primera evaluación de Fase 7. No fija el criterio de superación ni contiene resultados.

Decisión
1. Forma. Comparación por pares. Cada par contiene dos planes del mismo caso (mismo perfil, estrategia y semilla), uno de cada motor, en orden A/B aleatorizado por el cegado.
2. Instrumento. Para cada par, en este orden:
   a. Pregunta principal: «¿Qué semana recomendarías a esta persona?», con cinco opciones: claramente A, algo A, igual, algo B, claramente B.
   b. Tres dimensiones con la misma escala: variedad; coherencia y realismo («parece una semana real»); equilibrio aparente. El equilibrio aparente se juzga solo por la selección de platos visible, sin cantidades ni información nutricional, que están excluidas de la vista (D-086).
   c. Comentario libre opcional.
   La pregunta de reconocimiento («¿vienen A y B de sistemas distintos? ¿cuál es cuál?») se formula una vez completadas todas las valoraciones de todos los pares, y su respuesta se registra.
3. Día libre. Se excluye de la vista evaluable la comida del día 6 en todos los planes, por regla posicional general que no depende del motor de origen. Ningún nombre se altera. La vista evaluable pasa de 14 a 13 posiciones por plan. La premisa de la regla (que el día libre de ambos motores es el día 6) se verifica en cada caso generado; si no se cumple, la generación se aborta. La diferencia en cómo cada motor materializa el día libre queda registrada como diferencia funcional y no se declara equivalente.
4. Tamaño. 20 pares en esta primera instanciación.
5. Casos. 2 perfiles × 10 semillas, con la misma estrategia y el mismo caso para ambos motores. Semillas contiguas 1001–1010, con punto inicial declarado (protocolo §5.5), condicionadas a que se acredite que no se han usado antes; la acreditación se registra con el generador de casos. Los perfiles y su traducción a la entrada nativa de cada motor se fijan en el generador y se versionan con él.
6. Evaluador. Un dietista o nutricionista ajeno al proyecto, sin acceso al repositorio ni a la clave, y que no haya trabajado con ninguno de los motores.
7. Fuera de este asiento. El criterio de superación y su interpretación serán objeto de un asiento propio, constituido con su justificación antes de que exista ningún resultado (protocolo §7). Este asiento no autoriza ejecutar la evaluación.

Consecuencias
- El cegado debe actualizarse a una versión 2 con la regla del punto 3, con su PR y su evidencia propia.
- Se construye el generador de casos (perfiles, traducción a entrada nativa, verificación de la premisa del punto 3, acreditación de semillas). No se ejecuta la evaluación.

Estado resultante
Diseño de la primera Fase 7 determinado. Pendientes: cegado v2, generador de casos, asiento del criterio de superación, designación del evaluador.

## D-088 — [2026-10-06] Ventana de semillas de la primera Fase 7 (enmienda de D-087, punto 5)

Decide: Javi. HEAD: `2aa1157`.

Contexto
D-087 (punto 5) condicionó las semillas 1001–1010 a acreditar que no se habían usado antes. La revisión del registro de semillas sobre el borrador del escáner en `2aa1157` (829 grupos; borrador sha256 `dd01bbee…8c9d`) encontró dos bucles de test con corte temprano en `src/engine2/skeleton/tests/buildWeekArc.test.js`, `for (let seed = 0; seed < 2000 …)`, cuyo rango literal 0–1999 contiene 1001–1010. Por la regla de revisión F-RV.5(a), los bucles con corte se registran por su rango literal, sin reconstruir la ejecución histórica.

Decisión
1. Se descarta 1001–1010: para ese intervalo no se obtiene la acreditación que exige D-087 (punto 5).
2. Regla de ventana, fijada antes de aplicarla: se elige el primer intervalo [k·1000+1, k·1000+10], con k ≥ 1, cuya intersección con el conjunto consolidado de usos U sea vacía.
3. Aplicada sobre U (consolidación reproducida por el titular; resultado sha256 `485ceda6…3ec9`), 1001–1010 interseca U y 2001–2010 no. Las semillas de evaluación pasan a ser 2001–2010: contiguas, con punto inicial declarado (protocolo §5.5).
4. La ventana es libre respecto de U bajo las reglas de revisión del registro, no en términos absolutos. Su acreditación definitiva queda condicionada al re-escaneo en la ancla que produzca este cambio, a la revisión incremental, a las comprobaciones F-RV.11 y F-RV.11b sobre 2001–2010 y al registro final.
5. El resto de D-087 sigue vigente sin cambios.

Consecuencias
- `SEMILLAS_EVALUACION` pasa a 2001–2010. Se actualizan el título y la aserción del test de definición, la aserción que usa un miembro de la ventana y los comentarios que documentan la ventana. Los datos de prueba del validador que usan 1001 no se modifican.
- Antes de autorizar la generación: re-escaneo, revisión incremental, F-RV.11/11b sobre 2001–2010 y registro final. Este asiento no autoriza la generación.

Estado resultante
Ventana de evaluación: 2001–2010, pendiente de acreditación en la nueva ancla.

## D-089 — [2026-10-06] Autorización de la generación de los casos de la primera Fase 7

Decide: Javi. HEAD: `c24541a`.

Contexto
D-087 (punto 5) condicionó las semillas de evaluación a acreditar que no se habían usado antes, y D-088 sustituyó la ventana por 2001–2010, condicionada al re-escaneo en su ancla (`289d90d`), a la revisión incremental, a las comprobaciones F-RV.11 y F-RV.11b sobre 2001–2010 y al registro final. Esos pasos están hechos y versionados en `docs/evidence/fase7-semillas/` (merge `c24541a`): registro final `registro-semillas.json` (sha256 `cee27373…002b`; ancla `289d90d`; `completo: true`; 127 entradas en `usos`; 10 limitaciones), revisión definitiva, borradores de `2aa1157` y `289d90d`, y los guiones de comprobación con sus salidas. El titular reprodujo en su equipo cada comprobación con hash idéntico. `verificarSemillas` del código de `289d90d` acepta 2001–2010 con ese registro y rechaza 1001–1010. `git diff --name-only 289d90d..c24541a` contiene únicamente la carpeta `docs/evidence/fase7-semillas/`.

Decisión
1. La ventana 2001–2010 queda acreditada respecto del registro: libre bajo su perímetro, su fuente y sus reglas de revisión, con las limitaciones que el registro declara; no en términos absolutos.
2. Se autoriza la generación de los casos de la primera Fase 7 con `scripts/fase7/generarCasos.mjs`, usando `--registro docs/evidence/fase7-semillas/registro-semillas.json`, con la salida fuera del repositorio.
3. Condiciones de la ejecución, verificadas en el momento de lanzarla: árbol limpio; `git diff --name-only 289d90d..HEAD` contiene únicamente archivos de `docs/evidence/fase7-semillas/` y `DECISIONS.md`; en `DECISIONS.md`, el cambio respecto de `289d90d` es únicamente este asiento; el manifiesto de la generación registra para el registro el sha256 `cee27373…002b`.
4. Este asiento no autoriza la evaluación ni fija el criterio de superación (D-087, punto 7).

Consecuencias
- La generación produce su propia evidencia (manifiesto y planes crudos), que se versionará en un acto posterior.
- Pendientes antes de evaluar: emparejamiento A/B en el runner, asiento del criterio de superación y designación del evaluador.

Estado resultante
Generación de los casos de la primera Fase 7 autorizada sobre la ventana 2001–2010.

## D-090 — [2026-10-09] Reproducibilidad y custodia de la generación de la primera Fase 7

Decide: Javi. HEAD: `84eac38`.

Contexto
D-089 autorizó la generación de los casos de la primera Fase 7. La generación se ejecutó el 2026-10-06 en `765b90a` (manifiesto `manifiesto-generacion.json`, sha256 `51e6cbf7…0a98`; registro `cee27373…002b`). Su evidencia está versionada en `docs/evidence/fase7-generacion/` (merge `84eac38`), cuyo `README.md` es el acta de los hechos que este asiento toma como base. El titular fijó y ratificó, antes de lanzar la regeneración, el criterio de reproducibilidad F-EG.2 (acta, §4): los `sha256Plan` de los 40 planes regenerados en un clon limpio de `765b90a` coinciden con los del manifiesto original. Resultado: 20/40; coinciden los 20 planes de engine2 y difieren los 20 de legacy. El diagnóstico halla una única ruta distinta, `$.days[*].id` (140 ocurrencias), cuyo sufijo procede de `const planSeed = Date.now();` (`src/engine/buildPlan.js:2267`), usado en `:2319` y `:2508`. Los `sha256Vista` coinciden 40/40. Los 40 planes originales tienen una copia en soporte externo verificada contra el manifiesto. El repositorio es público.

Decisión
1. F-EG.2 queda como no satisfecho en su criterio de igualdad byte a byte. No se reformula ni se tiene por superado.
2. Se adopta, con posterioridad al resultado y a la vista del diagnóstico, un criterio de reproducibilidad de contenido que admite como excepción las diferencias en `$.days[*].id` de los planes legacy, cuyo contenido variable procede de `Date.now()` (`buildPlan.js:2267`). La evidencia del acta satisface este criterio: los 40 planes coinciden en el resto de su contenido y los `sha256Vista` coinciden 40/40. Este criterio posterior no altera el resultado negativo de F-EG.2.
3. Los 40 planes de la generación del 2026-10-06, ligados al manifiesto `51e6cbf7…0a98`, son el material de la evaluación; ninguna regeneración los sustituye. Se custodian en la ubicación original y en una copia en disco externo, verificada el 2026-10-09 (manifiesto idéntico; 40/40 `sha256Plan`).
4. Los planes no se versionan. Esto modifica la consecuencia de D-089 que preveía versionar los planes crudos; el resto de D-089 queda intacto. Se versionan el manifiesto, los guiones de cotejo, diagnóstico y verificación, y sus salidas.
5. Se descartan acreditar la reproducibilidad solo en la vista, porque el punto 2 ya la incluye, y hacer determinista `day.id` en legacy, porque modificaría un motor comparado después de la generación autorizada.
6. Condición de cegado: como el repositorio es público y permite reconstruir los planes, el evaluador, antes de terminar la evaluación, no accede al repositorio, a los planes ni a su custodia, ni ejecuta el generador. La condición se comprueba al designar al evaluador y antes de iniciar la evaluación; su enunciado aquí no la da por satisfecha.
7. Este asiento no autoriza la evaluación ni fija el criterio de superación (D-087, punto 7).

Consecuencias
- El material de evaluación es reproducible salvo `day.id`, que queda fuera de la vista común (D-085).
- El no determinismo de `planSeed` permanece en legacy; no se corrige en Fase 7.
- Pendientes antes de evaluar: emparejamiento A/B en el runner (una semilla de orden versionada sería igualmente reconstruible desde el repositorio), asiento del criterio de superación y designación del evaluador con la comprobación del punto 6.

Estado resultante
Generación de la primera Fase 7 documentada; material de evaluación identificado y custodiado; evaluación no autorizada.

## D-091 — [2026-10-09] Emparejamiento A/B y presentación de la primera Fase 7 (enmienda de D-086, punto 6)

Decide: Javi. HEAD: `c82ab01`.

Contexto
D-087 (punto 1) fija la comparación por pares, en orden A/B aleatorizado por el cegado, y D-090 deja pendiente el emparejamiento A/B en el runner. En `3ccd122`, el runner del cegado hace una única llamada a `blind()` con todos los planes del manifiesto y produce una permutación plana, sin pares (`scripts/fase7/blind-run.mjs:57–67`). `blind()` siembra `mulberry32` con la semilla recibida y de ese único flujo obtiene el orden de presentación y las etiquetas, que son únicas dentro de la llamada (`src/eval/blind/blind.js:152–185`). En el manifiesto de la generación (`docs/evidence/fase7-generacion/manifiesto-generacion.json`, sha256 `51e6cbf7…240a98`), `casos[]` contiene 20 casos, 10 del perfil P1 y 10 del P2, cada uno con un plan legacy y un plan engine2. Del perfil base, engine2 solo recibe los días de entreno y la estrategia; el resto de campos se declara no representable (`scripts/fase7/casos.js:46–60`, `:103–109`). Una comprobación de solo lectura sobre los 40 planes originales establece que la posición 1–7 corresponde a lunes–domingo en ambos motores (`docs/evidence/fase7-emparejamiento/`, merge `c82ab01`). Como el repositorio es público y permite reconstruir los planes (D-090, punto 6), ninguna semilla protege el orden frente a quien acceda a él.

Decisión
1. Aleatorización. Se hace una sola llamada a `blind()` con los 40 planes de la generación del 2026-10-06 (D-090, punto 3), en el orden de `planes[]` del manifiesto y con una sola semilla. La orientación A/B y el orden de los pares se leen del orden de `evaluador.planes[]` que devuelve `blind()`, que es el mismo de `clave.entradas[]` y se cruza por etiqueta. En cada par, A es el plan que ocupa antes posición en ese orden, y los pares se presentan por orden de primera aparición de cualquiera de sus planes en él. El orden de `planes[]` del manifiesto es solo el orden de entrada y no se usa para orientar ni para ordenar. Las etiquetas son las de esa llamada, únicas en todo el lote. `blind.js` no se modifica.
2. Reagrupación. La función que forma los pares recibe solo la salida de `blind()` y la correspondencia id → caso tomada de `casos[]`; no recibe ni consulta el motor. El motor se añade después, solo a la clave. Así, el orden A/B lo aleatoriza el cegado (D-087, punto 1) y la transformación sigue siendo común en el sentido de D-085 (punto 1).
3. Reparto. La orientación es una aleatorización simple. No se garantiza equilibrio entre motores, ni global ni por perfil.
4. Semilla. `seed = parseInt(sha.slice(0, 8), 16)`, donde `sha` es el hash completo del commit de fusión con el que este asiento entra en `main` (o del commit directo, si no hay fusión). El commit se hace una sola vez, y la semilla definitiva es la del sha que queda en `origin/main` tras el push. La regla es auditable, pero no impide técnicamente rehacer commits antes del push ni protege el orden frente a la reconstrucción desde el repositorio público. La protección frente al evaluador es la condición de D-090 (punto 6).
5. Contexto del instrumento. Junto a la vista cegada, el evaluador recibe:
   a. Para cada par, solo la descripción del perfil del caso, con los datos que recibieron ambos motores y sin el identificador del perfil. La correspondencia entre identificador y descripción consta solo en este asiento y en la clave:
      - Casos del perfil P1: «Objetivo: mantener el peso. Entrena lunes, miércoles y viernes. Sin intolerancias.»
      - Casos del perfil P2: «Objetivo: mantener el peso. No entrena. Sin intolerancias.»
   b. Una sola vez, para todos los planes: «Los días van del 1 (lunes) al 7 (domingo). En todos los planes se omite la comida del día 6.»
   El perfil y la frase forman parte del instrumento (D-087, punto 2), no de la vista. Son iguales para los dos planes de cada par y no contienen información del motor. D-086 (punto 6) se enmienda en este único extremo, sin reescribirlo: el evaluador recibe la vista cegada y, además, el instrumento de D-087 (punto 2) con el contexto de este punto. El resto de D-086 (punto 6) sigue vigente. El evaluador no recibe el identificador del perfil, del caso ni del plan, ni la semilla.
6. Salidas. El archivo del evaluador contiene el contexto común y, por cada par, el número de par, el perfil, y A y B con su etiqueta y sus días tal como los proyecta `blind()`. La clave va en un archivo distinto, que no se entrega al evaluador, y contiene el sha, la semilla, el sha256 del manifiesto y, por cada par, el caso y el id y el motor de A y de B.
7. Modo plano. `blind-run.mjs` permanece sin cambios. El modo pares es un comando independiente.

Freeze del modo pares
F-1. Archivos: `scripts/fase7/pares.js` (lógica pura: reagrupación y construcción de las dos salidas; sin I/O y sin importar de los motores), `scripts/fase7/pares-run.mjs` (CLI) y `scripts/fase7/pares.test.js`. No se modifican `src/eval/blind/**`, `src/engine/**`, `src/engine2/**` ni los demás archivos de `scripts/fase7/`.
F-2. Entrada: el manifiesto de la generación y el directorio de sus planes; `--sha <40 hex>`; `--confirmo-ejecucion`. Antes de cegar, se aborta si el sha256 del manifiesto no es `51e6cbf7c5305447f1ed6e46ca094cbe442740965b3abd8882894bdefe240a98`, si falta un plan o su sha256 difiere de su `sha256Plan`, si no hay exactamente 20 casos con dos planes cada uno, uno de cada motor, o si los perfiles no son P1 y P2 con 10 casos cada uno.
F-3. Semilla: la calcula el comando a partir de `--sha` con la regla del punto 4. No admite una semilla directa. El comando solo valida la forma del argumento (40 caracteres hexadecimales en minúscula). No acredita que corresponda al commit de `origin/main` que incorpora este asiento: esa correspondencia se acredita documentalmente, con la salida de `git` del titular, en el asiento que autorice la ejecución.
F-4. Determinismo: dos ejecuciones completas en memoria, cuyas salidas se comparan después de serializar la vista y la clave conforme a F-5. Si no coinciden byte a byte, se aborta sin escribir, como en `blind-run.mjs:66–71`. Las salidas no contienen fecha, hora, rutas ni ningún otro valor que no derive del manifiesto, de los planes y del sha.
F-5. Escritura: vista y clave en archivos distintos, fuera del repositorio y sin sobrescribir; UTF-8 sin BOM, LF y la serialización de `blind.js`.
F-6. Tests: con planes sintéticos (20 casos de dos planes) y semillas de test en 0–999. Ningún test usa el material de evaluación. Comprueban la reagrupación, que la función de pares no recibe el motor, la unicidad de etiquetas en todo el lote y las paradas de F-2 y F-3. Además, recorren las 1000 semillas y miden, con las tolerancias siguientes, fijadas aquí antes de la primera ejecución (unos 5 σ con p = ½ o p = 1/20):
   a. Por caso k, n_k = número de semillas en que el primer plan del caso en el orden de entrada sale como A: |n_k − 500| ≤ 79 para cada k.
   b. Global, N = Σ n_k: |N − 10000| ≤ 353.
   c. Por caso k, m_k = número de semillas en que el caso se presenta como par 1: |m_k − 50| ≤ 34 para cada k.
   Solo el test conoce el orden de entrada; la función de pares no lo recibe como dato de orientación. El test aporta evidencia sobre esas 1000 semillas; no demuestra la uniformidad para cualquier semilla.
F-7. Paradas: cualquier anomalía aborta sin escribir; nada se corrige ni se omite en silencio. Si el código no puede cumplir este freeze sin tocar archivos fuera de F-1, se para y se informa.

Autorización y límites
- Una vez versionado este asiento, se autoriza implementar el modo pares conforme al freeze, en la rama `fase-7-modo-pares`. El commit en la rama lo hace Code; el merge y el push, el titular.
- Este asiento no autoriza modificar `blind.js`, ejecutar el modo pares sobre el material, generar vistas ni iniciar la evaluación. La ejecución requiere un asiento posterior, una vez versionado el código.
- Pendientes antes de evaluar: asiento del criterio de superación (D-087, punto 7) y designación del evaluador con la comprobación de D-090 (punto 6).

Estado resultante
Emparejamiento A/B y presentación determinados. Semilla fijada por regla, determinable al versionar este asiento. Implementación pendiente; vistas no generadas; evaluación no autorizada.

## D-092 — [2026-10-09] Motivo y condición de la sustitución de legacy; enmienda de CLAUDE.md:6

Decide: Javi. HEAD: `ff07799`.

Contexto
D-087 (punto 7) encomienda a un asiento propio el criterio de superación, constituido con su justificación antes de que exista ningún resultado. Al constituirlo, el titular exigió que el motivo de la migración constara respaldado y no inferido. Un R-0 de solo lectura en `ff07799` (perímetro `DECISIONS.md`, `CLAUDE.md` y `docs/spec/**`; términos y reglas congelados antes de ejecutar; 53 coincidencias) no localizó ningún motivo enunciado: L1 = 0; L2 = `CLAUDE.md:6` y `DECISIONS.md:276`; 51 L3. La evidencia está en `docs/evidence/fase7-criterio/`. El resultado vale solo dentro de ese perímetro, esos términos y una regla de coincidencia por línea; no afirma que el motivo no exista.
`CLAUDE.md:6` condiciona la migración a que «el nuevo gana una evaluación ciega», y `CLAUDE.md:3` da prevalencia a ese archivo sobre las instrucciones de sesión. La tesis de D-048 (`DECISIONS.md:2333`) es comparativa; su regla de evidencia (`:2334`) remite a la evidencia observable en el plan generado, y `:2336` destina el diseño experimental a contrastar la tesis. D-046 (`:2225`) es precedente de modificación de `CLAUDE.md` por asiento.

Decisión
1. Declaración del titular. Se asienta en los términos ratificados el 2026-10-09:

   Declaración del titular sobre el motivo de la migración — 2026-10-09

   Naturaleza. Declaración constitutiva del titular, no hallazgo documental. El R-0 del motivo (perímetro `DECISIONS.md`, `CLAUDE.md` y `docs/spec/**` en `ff07799`) no localizó ningún motivo enunciado. Solo encontró candidatas L2 (`CLAUDE.md:6`, `DECISIONS.md:276`), y ninguna se elevó.

   1. Motivo. A fecha de 2026-10-09, la sustitución de `legacy` por `engine2` se plantea porque `engine2` se ha diseñado para aproximar el proceso de decisión de un nutricionista humano experto. La sustitución es un cambio de implementación del motor, cuya conveniencia debe evaluarse antes de decidir si procede completarla.
   2. Condición de la sustitución. La sustitución puede completarse aunque `engine2` no resulte mejor que `legacy`, siempre que no resulte peor conforme al criterio fijado antes de ver resultados, y que la decisión siga justificada por el motivo del punto 1. Cumplir el criterio es condición necesaria, no suficiente: no obliga a sustituir.
   3. Relación con la tesis de D-048. `DECISIONS.md:2333`: «Engine2 pretende aproximar el proceso de decisión de un nutricionista humano experto mejor de lo que lo aproxima el motor legacy». La tesis expresa una pretensión comparativa, no un resultado demostrado. El motivo del punto 1 no presupone que esté demostrada, y un resultado de no inferioridad no la acredita. El alcance probatorio de Fase 7 respecto de la tesis se decide en un acto propio.
   4. Alcance temporal. Esta declaración expresa la posición del titular a fecha de 2026-10-09. No afirma cuál fue la intención original al iniciar el desarrollo de `engine2`, ni atribuye retroactivamente esta formulación a decisiones anteriores.

2. Condición de sustitución. La condición sustantiva queda determinada por el punto 2 de la declaración: que engine2 no resulte peor que legacy conforme a un criterio fijado antes de ver resultados, y que la decisión siga justificada por el motivo del punto 1. La superioridad no forma parte de ella. D-087 (punto 7) ya establece que el criterio se fija en un asiento propio antes de que exista ningún resultado. Cómo se operacionaliza la condición de no resultar peor sigue abierto y se resuelve en ese asiento.
3. Enmienda de `CLAUDE.md:6`. En esa línea, «hasta que el nuevo gana una evaluación ciega.» se sustituye por «hasta que el nuevo cumple la condición de sustitución que fija `DECISIONS.md` para la evaluación ciega.». El resto de la línea y del archivo no cambia. «Gana» no se interpreta: se reemplaza.
4. Transitorio. Desde que se versiona este asiento, la condición de sustitución está determinada en su contenido sustantivo (punto 2). Hasta que se versione el asiento del criterio, no está operacionalizada: no existe regla con la que comprobar que se cumple, y la remisión de `CLAUDE.md:6` no puede tenerse por satisfecha. Esta enmienda no autoriza por sí misma ninguna sustitución, no fija el criterio y no altera la regla de prevalencia de `CLAUDE.md:3`.
5. Fuera de este asiento. El criterio de superación y sus dos niveles, el alcance probatorio de Fase 7 respecto de la tesis de D-048, la autorización del modo pares y la designación del evaluador.

Consecuencias
- El PR de este asiento contiene solo esta entrada de `DECISIONS.md`, la línea 6 de `CLAUDE.md` y la carpeta `docs/evidence/fase7-criterio/` con la evidencia del R-0.
- El asiento del criterio cita este asiento.

Estado resultante
Motivo y condición sustantiva de sustitución determinados; `CLAUDE.md:6` remite a `DECISIONS.md`. Pendientes: el asiento del criterio, que operacionaliza la condición; la autorización del modo pares; la designación del evaluador.

## D-093 — [2026-10-09] Criterio de superación de la primera Fase 7 (D-087, punto 7); enmienda de D-087, punto 2

Decide: Javi. HEAD: `aa63f90`.

Contexto
D-087 (punto 7) encomienda a un asiento propio el criterio de superación y su interpretación, constituido con su justificación antes de que exista ningún resultado. D-092 (punto 2) determina la condición sustantiva de la sustitución: que engine2 no resulte peor que legacy conforme a un criterio fijado antes de ver resultados, y que la decisión siga justificada por el motivo declarado; la superioridad no forma parte de ella, y su operacionalización se remite a este asiento. A la fecha no existe ningún resultado: la ejecución del modo pares sobre el material requiere un asiento posterior (D-091) y el evaluador no está designado. La pregunta principal del instrumento tiene cinco opciones: claramente A, algo A, igual, algo B, claramente B (D-087, punto 2.a). En el manifiesto de la generación (`docs/evidence/fase7-generacion/manifiesto-generacion.json`), cada semilla de 2001 a 2010 aparece en dos casos, uno del perfil P1 y otro del P2. Una búsqueda en `scripts/` y `src/` en `aa63f90`, con los términos `reconoc` y `sistemas distintos`, no localizó la pregunta de reconocimiento; solo dos comentarios ajenos del validador de perfil de engine2. Las decisiones de este asiento son constitutivas del titular: ninguna se deriva de D-087 ni de datos previos.

Decisión
1. Denominación. Este asiento cumple D-087 (punto 7). «Superación» significa aquí cumplir la condición de D-092 (punto 2), operacionalizada como no inferioridad; no significa superioridad.
2. Secuencia. Primero se miden y registran las respuestas A/B tal como se emiten, sin la clave; después se comprueba su completitud y, si procede, se realiza y se cierra la ronda de reanudación (punto 11); solo cuando esa ronda está cerrada se decodifican las respuestas con la clave; y solo entonces se interpretan con este criterio.
3. Alcance. El criterio se aplica exclusivamente a la pregunta principal (D-087, punto 2.a). Las tres dimensiones (D-087, punto 2.b) y la pregunta de reconocimiento quedan fuera de la decisión.
4. Codificación. Tras decodificar, cada par recibe una puntuación desde engine2: claramente engine2 = +2; algo engine2 = +1; igual = 0; algo legacy = −1; claramente legacy = −2. Tratar la escala como equidistante es una convención de análisis, no una propiedad demostrada de la escala.
5. Nivel 1: no inferioridad. Es la puerta de la sustitución.
   a. Estimación puntual: la media de las 20 puntuaciones, incluidas las imputaciones que correspondan conforme al punto 11.f. La media coincide con la media de las diez medias por semilla d_s.
   b. Unidad de análisis: la semilla. Para cada semilla s (2001–2010), d_s es la media de las dos puntuaciones de sus pares, uno de P1 y otro de P2. Si una respuesta principal sigue ausente tras la ronda de reanudación, se utiliza para ese par la puntuación imputada de −2 conforme al punto 11.f. Cada bloque contiene, por tanto, dos puntuaciones, observadas o imputadas según corresponda.
   c. Límite: L = m − t(0,95; 9) · s_d / √10, donde m y s_d son la media y la desviación típica muestral de las diez medias por semilla d_s, calculadas tras aplicar las imputaciones que correspondan conforme al punto 11.f. t(0,95; 9) ≈ 1,833. L es el límite inferior de confianza unilateral al 95 % y coincide con el límite inferior del intervalo bilateral al 90 % calculado con el mismo método.
   d. Margen: δ = 0,5. Se declara que una desventaja media inferior a medio escalón «algo» es irrelevante para el motivo declarado en D-092.
   e. Veto descriptivo: si 3 o más de los 20 pares tienen una puntuación observada de −2 tras la decodificación, no se declara la no inferioridad, con independencia de L. El recuento es absoluto: las puntuaciones +2 no compensan las puntuaciones −2, y las imputaciones del punto 11.f no cuentan. El veto es una salvaguarda descriptiva, no un contraste.
   f. Regla: se declara la no inferioridad si L > −δ y el veto no se activa. En cualquier otro caso se informa «no se acredita la no inferioridad», no «engine2 es inferior».
   g. Supuestos y límites: se supone que las semillas son intercambiables, que las d_s son independientes condicionadas al diseño y al evaluador, y que la distribución t es una aproximación adecuada. Los bloques por semilla evitan tratar los 20 pares como independientes, pero no garantizan por sí solos que esos supuestos se cumplan. No se modelan la variación entre evaluadores, los efectos de orden o fatiga, ni perfiles distintos de P1 y P2. La conclusión vale para P1 y P2, para semillas del mismo mecanismo de generación y para este evaluador.
   h. Cumplir el nivel 1 es condición necesaria y no suficiente de la sustitución (D-092). No autoriza por sí mismo ninguna sustitución.
6. Nivel 2: superioridad.
   a. Hay superioridad observada si L > 0, con el mismo L del punto 5.c.
   b. Secuencia fija: el nivel 2 solo se examina si el nivel 1 se cumple, veto incluido. Si no se cumple, el nivel 2 se informa como «no examinado», no como «fallido».
   c. El resultado del nivel 2 no abre ni cierra la sustitución.
   d. Alcance probatorio: cualquier resultado de Fase 7 sobre la tesis será evidencia limitada a lo observable conforme a D-048, al subconjunto de comidas y cenas de D-086.1 y al diseño de un evaluador y 20 pares. No se presentará como acreditación completa de la tesis.
   e. Tener dos niveles no presupone que la evidencia parcial baste para sostener una conclusión de superioridad. Un L > 0 permite declarar superioridad respecto de cero bajo el modelo del punto 5; no demuestra superioridad general.
7. Informe. Los resultados se informan con estas fórmulas cerradas, completando solo los valores entre corchetes; cuando un corchete ofrece alternativas separadas por «|», se escribe solo la que corresponde. El recuento y el estado del veto se completan con las puntuaciones observadas, sin las imputaciones. Las dos fórmulas de nivel 2 examinado solo se usan si el nivel 1 se cumple; si no se cumple, se usa exclusivamente la fórmula de nivel 2 no examinado:
   - Nivel 1, se cumple: «Se acredita la no inferioridad de engine2 frente a legacy conforme a D-093: L = [L] > −0,5; pares con −2 observado: [n] (veto a partir de 3; veto no activado).»
   - Nivel 1, no se cumple: «No se acredita la no inferioridad de engine2 frente a legacy conforme a D-093: L = [L] [> | ≤] −0,5; pares con −2 observado: [n] (veto a partir de 3; veto [activado | no activado]).»
   - Nivel 2 examinado, superioridad observada: «En los 20 pares de la primera Fase 7, valorados por un único evaluador sobre la vista común de comidas y cenas (D-086.1), se observa preferencia por engine2 respecto de cero: L = [L] > 0. Es evidencia limitada en los términos de D-093 (punto 6.d) y no acredita la tesis de D-048.»
   - Nivel 2 examinado, superioridad no observada: «En los 20 pares de la primera Fase 7, valorados por un único evaluador sobre la vista común de comidas y cenas (D-086.1), no se observa preferencia por engine2 respecto de cero: L = [L] ≤ 0. Es evidencia limitada en los términos de D-093 (punto 6.d) y no acredita la tesis de D-048.»
   - Nivel 2, no examinado: «Nivel 2 no examinado: no se cumplió el nivel 1 (D-093, punto 6.b).»
8. Dimensiones. Las tres dimensiones de D-087 (punto 2.b) se informan con frecuencias y media por dimensión, sin intervalos ni valores p, y con la indicación expresa de que no forman parte del criterio.
9. Perfiles. La decisión se toma sobre los 20 pares agregados. El detalle de P1 y P2 se informa solo de forma descriptiva; si la media de algún perfil queda por debajo de −δ, el informe lo señala expresamente, sin efecto sobre la decisión.
10. Reconocimiento. Se enmienda D-087 (punto 2) solo en lo relativo a la pregunta de reconocimiento, sin reescribirlo. Esa pregunta se formula para cada par, una vez completadas todas las valoraciones de todos los pares, como «¿Vienen A y B de sistemas distintos?», y se suprime «¿cuál es cuál?». La respuesta se registra y se describe. Mide si el evaluador percibe una diferencia, no si identifica el origen, y no prueba que el cegado se haya mantenido. No invalida la evaluación ni actúa como veto. El resto de D-087 (punto 2) sigue vigente.
11. Pares sin respuesta.
    a. Antes de decodificar se comprueba que la pregunta principal tiene respuesta en todos los pares.
    b. Al evaluador se le presentan únicamente los pares incompletos, con la misma vista cegada y el mismo instrumento.
    c. El evaluador no ve ni puede modificar las respuestas que ya había emitido.
    d. La ronda de reanudación se registra como tal, vinculada a los pares incompletos originales, identificando qué se volvió a presentar y qué respuestas se obtuvieron, sin revelar la identidad de los motores.
    e. Solo se permite una ronda de reanudación.
    f. Si después de esa ronda sigue faltando la respuesta principal de algún par, se asigna a ese par una puntuación imputada de −2. Esta puntuación se incorpora al cálculo de su media por semilla d_s y, a través de ella, al cálculo de m, s_d y L. Las respuestas emitidas y las imputadas se registran por separado. El −2 imputado es una regla conservadora para datos ausentes, deliberadamente desfavorable a engine2; no es una puntuación observada y no cuenta en el veto del punto 5.e.
12. Si no se cumple. La primera Fase 7 no se repite cambiando de evaluador ni de semillas hasta obtener un resultado favorable. Una nueva Fase 7 exige un asiento propio, semillas nuevas acreditadas y un criterio fijado antes de conocer sus resultados. Se informa de todos los intentos, incluidos los que no se cumplen. Mientras tanto, legacy se mantiene conforme a `CLAUDE.md:6`.
13. Fuera de este asiento: la autorización de ejecutar el modo pares sobre el material, la forma de entregar el instrumento al evaluador y la designación del evaluador con la comprobación de D-090 (punto 6).

Consecuencias
- El PR de este asiento contiene esta entrada de `DECISIONS.md` y, en `docs/evidence/fase7-criterio/`, la comprobación posterior de D-092 (`verificar-d092.mjs`, `d092-entrada.txt`, `verificar-rama.txt`, `verificar-main.txt`) con el registro de sus incidencias.
- La autorización del modo pares se constituye con freeze en un asiento posterior y cita este asiento.

Estado resultante
Criterio de superación de la primera Fase 7 fijado antes de cualquier resultado. Pendientes antes de evaluar: autorización de la ejecución del modo pares y designación del evaluador.

## D-094 — [2026-10-09] Autorización de una única ejecución del modo pares de la primera Fase 7 (D-091)

Decide: Javi. HEAD: `38cd9ee`.

Contexto
D-091 (Autorización y límites) autoriza implementar el modo pares y reserva su ejecución sobre el material a un asiento posterior, una vez versionado el código. D-093 (Consecuencias) dispone que esa autorización se constituya con freeze en un asiento posterior que lo cite. Este es ese asiento; lleva freeze conforme a D-084, porque la ejecución afecta a la evaluación y al cegado. El criterio de superación está fijado en D-093 antes de cualquier resultado; a la fecha no existe ninguna vista ni ninguna respuesta. En `38cd9ee`, el blob de `docs/evidence/fase7-generacion/manifiesto-generacion.json` tiene sha256 `51e6cbf7c5305447f1ed6e46ca094cbe442740965b3abd8882894bdefe240a98`, que es el valor fijado en `scripts/fase7/pares.js:15`, y el `README.md:12` de esa carpeta lo identifica como manifiesto de la generación original. Correspondencia de la semilla (D-091, F-3), acreditada con la salida de `git` del titular sobre `38cd9ee`, donde `origin/main` = `38cd9ee`: `git merge-base --is-ancestor 9277e6f1e0c1ff539125c334462f8dff051a6807 origin/main` termina con código 0; `git log --first-parent --format="%H %s" origin/main` contiene la línea `9277e6f1e0c1ff539125c334462f8dff051a6807 Merge D-091: emparejamiento A/B y presentacion de Fase 7`; la cabecera `## D-091 ` aparece en `DECISIONS.md:3737` de ese commit y no aparece en el de su primer padre. `9277e6f1e0c1ff539125c334462f8dff051a6807` es, por tanto, el commit de fusión con el que D-091 entró en `origin/main`. `parseInt('9277e6f1', 16)` = 2457331441. Los rótulos F-092.x del freeze, ratificados en la sesión del 2026-10-09 por la mañana, se renumeran en F-094.0. Las decisiones de este asiento son constitutivas del titular.

Decisión
**Objeto.** Autorizar una única ejecución de `scripts/fase7/pares-run.mjs` sobre el material de evaluación de la primera Fase 7.

**Régimen.** Freeze, conforme a D-084, porque afecta a la ejecución de la evaluación y al cegado.

**F-094.0 Rótulos.** Los rótulos F-092.x de la sesión del 2026-10-09 por la mañana pasan a F-094.x:

| F-092 | F-094 | Estado |
|---|---|---|
| F-092.1 | — | Agotado: D-093 quedó versionado antes de este freeze (`38cd9ee`) |
| — | F-094.1 | Nuevo |
| F-092.2 | F-094.2 | Con su enmienda |
| F-092.3 | F-094.3 | Con condición de directorios |
| F-092.4 | F-094.4 | Con su enmienda y protección de destinos |
| F-092.5 | F-094.5 | Con alcance de la evidencia |
| F-092.6 | F-094.6 | Con su enmienda |
| F-092.7 | F-094.7 | Opción (i) |
| — | F-094.8 | Nuevo |

**F-094.1 Ancla y código.** La ejecución se hace sobre A11, el commit de merge de D-094 en `main`. A11 cumple:
- (a) La rama activa es `main`.
- (b) A11 es un commit de merge con dos padres:
  - el primero es `38cd9eea1ef50cacc57aa176b8fc3fe53b7a3b9d`;
  - el segundo es el commit de la rama `docs/d-094-autorizacion-pares`, con el sha registrado durante el procedimiento de versionado de D-094.
- (c) Su asunto es literalmente `Merge D-094 autorizacion modo pares`.
- (d) `git --no-pager diff --name-only 38cd9ee..HEAD` lista solo `DECISIONS.md` y rutas bajo `docs/evidence/fase7-criterio/comprobacion-d093/`.
- (e) Árbol limpio.
- (f) `HEAD:scripts/fase7/pares-run.mjs` = `df12fa7e98287510612034019dca4f08024469d2`.
- (g) `HEAD:scripts/fase7/pares.js` = `85f636c37e671d3d6af8e4da66ce1058c340593d`.

**F-094.2 Entrada.**
- Manifiesto: `C:\Users\javiv\fase7-materiales\generacion-2001-2010\manifiesto-generacion.json`, el material de la generación autorizada por D-089.
- `--sha`: `9277e6f1e0c1ff539125c334462f8dff051a6807`.
- La identificación fichero a fichero de los 40 planes por su `sha256Plan` la hace el propio script, sin comprobación externa previa. El script comprueba:
  - el hash del manifiesto (`pares-run.mjs:75`) contra `pares.js:15`, que es el sha256 del manifiesto original versionado (`docs/evidence/fase7-generacion/manifiesto-generacion.json`, `README.md:12`);
  - la estructura de 20 casos × 2 planes con identificadores únicos (`pares.js:29`, `:55`, `:64–67`, `:84–87`);
  - el hash de cada plan (`pares-run.mjs:103`).

**F-094.3 Ubicación y salida parcial.**
- Vista: `C:\Users\javiv\fase7-materiales\pares-evaluador\vista-pares.json`.
- Clave: `C:\Users\javiv\fase7-materiales\pares-clave\clave-pares.json`.
- Salida de consola: `C:\Users\javiv\fase7-materiales\pares-ejecucion\`.
- Antes de ejecutar, los tres directorios existen, están vacíos y son accesibles.
- «Accesible» significa que `dir /a` los lista sin error. No acredita permiso de escritura. Un fallo de escritura durante la ejecución es una parada de F-094.6(b).
- Si la ejecución deja solo uno de los dos ficheros, por cualquier causa, ninguno de los dos es material de evaluación válido. No se intenta completar la pareja. Los ficheros se conservan donde están, no se entregan y se registran en el acta.

**F-094.4 Custodia.**
- (a) **Destinos.** `E:\fase7-custodia\pares-evaluador\` y `E:\fase7-custodia\pares-clave\`. Antes de copiar, `dir /a` comprueba que existen y no contienen ficheros. Si no se cumple, no se copia hasta corregirlo. Esto no agota la autorización de ejecución.
- (b) **Hashes de referencia.** Tras el paso 11 de F-094.8, se calcula `certutil -hashfile … SHA256` de la vista y de la clave originales. Es H0.
- (c) **Copia.** `copy /b /-y`, origen a destino, un comando por fichero. `/-y` impide sobrescribir sin confirmación. Ante cualquier pregunta de confirmación se responde que no y se registra.
- (d) **Verificación.** Se calcula el sha256 de las copias (H1) y de nuevo el de los originales (H2). La custodia es válida solo si H1 = H0 y H2 = H0, para la vista y para la clave.
- (e) **Repetición.** Si H1 no coincide con H0, pero H2 sí coincide con H0 para ambos originales, la copia no válida se mueve a `E:\fase7-custodia\pares-descartes\intento-N\`, sin borrarla ni sobrescribirla. El número `N` identifica un intento de copia y no se reutiliza. Antes de mover una copia no válida, se comprueba que el destino `intento-N` no existe; si existe, se elige otro número libre. No se sobrescribe ni se elimina ninguna prueba previa. Se repiten la comprobación del destino, la copia y el cálculo de H1 únicamente para el fichero cuya copia no sea válida, manteniendo los H0 originales como referencia. La copia ya verificada del otro fichero se conserva sin moverla ni sobrescribirla. Tras el nuevo intento, se calcula H2 para ambos originales y se comprueba que cada H2 coincide con su H0 correspondiente. Si algún H2 calculado antes de repetir la copia no coincide con su H0, se aplica inmediatamente la parada por discrepancia de F-094.4(f), sin realizar otro intento de copia. Si algún H2 no coincide con su H0, se aplica la parada por discrepancia descrita a continuación.
- (f) **Parada por discrepancia.** Si algún H2 no coincide con su H0, se detiene el procedimiento de custodia: no se recalcula H0 ni se repite la copia bajo esta autorización. En ese caso, ni la vista ni la clave se consideran material de evaluación válido y no se entregan. La discrepancia se registra en el acta y se conservan las pruebas disponibles sin sobrescribirlas.
- (g) Los originales no se modifican en ningún momento. Toda discrepancia se registra en el acta.
- (h) Repetir la copia no es ejecutar y no agota la autorización.

**F-094.5 Evidencia.**
- Va en `docs/evidence/fase7-pares/`, en un PR posterior a la ejecución, con `.gitattributes` `* -text`.
- Contenido:
  - las salidas literales de F-094.8;
  - `stdout.txt`, `stderr.txt` y el código de salida;
  - A11 y los dos blobs de F-094.1;
  - H0, H1 y H2;
  - un README como acta factual.
- No entran ni la vista ni la clave.
- El acta distingue tres categorías y no las mezcla:
  - (i) **Observado y registrado.** Las salidas literales de los comandos de F-094.8 y F-094.4, con su código de salida.
  - (ii) **Limitación conocida por inspección del código** en la sesión del freeze: las escrituras de `pares-run.mjs:132–133` no están protegidas frente a una salida parcial.
  - (iii) **Declarado y no verificado de forma independiente:**
    - que la parada por hash de plan distinto no tiene test;
    - que `309fdf3` lleva un `Co-Authored-By`;
    - que Code citó mal las líneas en su primer informe.
- El acta deja escrito, además:
  - Que no haya test de la parada por hash de plan no acredita que el control funcione ni que falle.
  - La condición de D-090.6 es procedimental y no constituye una demostración técnica del cegado.

**F-094.6 Paradas.** Hay tres casos de agotamiento:
- (a) **Parada previa.** Si falla cualquiera de las comprobaciones de F-094.8, pasos 1 a 7, el script no se ejecuta y la autorización queda agotada. El paso 8 (`node -v`) es informativo: debe ejecutarse correctamente y su salida se registra, pero la versión devuelta no constituye por sí misma una condición de autorización. Si el paso 8 no se ejecuta correctamente, se aplica esta misma parada.
- (b) **Fallo durante la ejecución.** Si el paso 10 devuelve un código distinto de 0, sea cual sea la causa y aunque sea un argumento mal escrito, la autorización queda agotada y el procedimiento se detiene. El paso 11 no se ejecuta.
- (c) **Parada posterior.** Con código 0, si el paso 11 no muestra los dos ficheros de salida, se aplica F-094.3 y la autorización queda agotada.

En ninguno de los tres casos se puede corregir y repetir bajo esta autorización. Repetir exige un asiento nuevo. Los fallos de F-094.4 no son paradas de ejecución y se rigen por F-094.4.

**F-094.7 Límite del cegado.**
- El repositorio `javivalmich/Nutiplan` es público. El cegado frente al evaluador descansa en la condición de D-090.6, que es una condición del procedimiento y no una barrera técnica.
- Este asiento no afirma ni niega que la asignación A/B pueda reconstruirse a partir del repositorio, y no subordina la ejecución a comprobarlo.

**F-094.8 Secuencia literal.**
- Los comandos se ejecutan en CMD, desde `C:\Users\javiv\app-comida`, uno por línea y en este orden.
- Cada uno se copia del texto de D-094, sin editarlo.
- Cada salida se pega literal.

1. `git branch --show-current`: `main`.
2. `git --no-pager log -1 --format="%H %P %s"`: conforme a F-094.1(b) y (c).
3. `git status --short`: sin salida.
4. `git --no-pager diff --name-only 38cd9ee..HEAD`: conforme a F-094.1(d).
5. `git rev-parse HEAD:scripts/fase7/pares-run.mjs`: conforme a F-094.1(f).
6. `git rev-parse HEAD:scripts/fase7/pares.js`: conforme a F-094.1(g).
7. Tres comandos, uno por directorio:
   - `dir /a C:\Users\javiv\fase7-materiales\pares-evaluador`
   - `dir /a C:\Users\javiv\fase7-materiales\pares-clave`
   - `dir /a C:\Users\javiv\fase7-materiales\pares-ejecucion`

   Cada uno existe y no contiene ficheros.
8. `node -v`: informativo. Se ejecuta y su salida se registra, conforme a F-094.6(a).
9. Ejecución, una sola vez, en una línea:
   `node C:\Users\javiv\app-comida\scripts\fase7\pares-run.mjs --manifiesto C:\Users\javiv\fase7-materiales\generacion-2001-2010\manifiesto-generacion.json --sha 9277e6f1e0c1ff539125c334462f8dff051a6807 --salida-evaluador C:\Users\javiv\fase7-materiales\pares-evaluador\vista-pares.json --salida-clave C:\Users\javiv\fase7-materiales\pares-clave\clave-pares.json --confirmo-ejecucion > C:\Users\javiv\fase7-materiales\pares-ejecucion\stdout.txt 2> C:\Users\javiv\fase7-materiales\pares-ejecucion\stderr.txt`
10. `echo %errorlevel%`, inmediatamente después del paso 9 y sin ningún comando entre ambos.
    - Si devuelve un valor distinto de `0`: F-094.6(b). El procedimiento se detiene aquí.
    - Solo si devuelve `0` se pasa al paso 11.
11. Dos comandos:
    - `dir /a C:\Users\javiv\fase7-materiales\pares-evaluador`
    - `dir /a C:\Users\javiv\fase7-materiales\pares-clave`

    Cada uno contiene exactamente su fichero. Si no es así: F-094.6(c).

**Orden general.**
1. PR documental de D-094: `DECISIONS.md`, más la comprobación posterior de D-093 desde `fase7-materiales\d093\`, con la incidencia 6. Rama `docs/d-094-autorizacion-pares`.
2. Merge con el asunto de F-094.1(c): A11.
3. F-094.8, pasos 1 a 11.
4. Custodia (F-094.4).
5. PR de evidencia (F-094.5).

**Alcance de la ratificación.** Ratificar este freeze fija el contenido de la autorización, pero no autoriza ejecutar. La autorización nace solo con D-094 versionado en `main`, y es para una única ejecución.

Consecuencias
- El PR de este asiento contiene esta entrada de `DECISIONS.md` y, en `docs/evidence/fase7-criterio/comprobacion-d093/`, la comprobación posterior de D-093 (`verificar-d093.mjs`, `d093-entrada.txt` y las doce salidas de `salidas/`, incluidos `1-puerta.txttype` y `2-check-attr.txttype`) con el registro de sus incidencias.
- La ejecución autorizada y su custodia se rigen por F-094.1 a F-094.8; su evidencia se versiona en un PR posterior (F-094.5).
- Quedan fuera de este asiento la forma de entregar el instrumento al evaluador, incluida la pregunta de reconocimiento por par (D-093, punto 10), y la designación del evaluador con la comprobación de D-090 (punto 6).

Estado resultante
Autorizada una única ejecución del modo pares sobre el material de la primera Fase 7. Vista y clave no generadas. Pendientes antes de evaluar: la ejecución y su custodia conforme a este asiento, la forma de entrega del instrumento y la designación del evaluador.

## D-095 — [2026-10-09] Forma de entrega del instrumento de la primera Fase 7 (D-093, punto 13)

Decide: Javi. HEAD: `94e6115`.

Contexto
D-093 (punto 13) deja fuera de ese asiento la forma de entregar el instrumento al evaluador. El corpus fija lo siguiente. El evaluador recibe la vista cegada y el instrumento de D-087 (punto 2) con el contexto de D-091 (punto 5); no recibe el identificador del perfil, del caso ni del plan, ni la semilla (D-086, punto 6, enmendado por D-091, punto 5). La vista evaluable contiene, por plan, la posición del día 1–7, el momento, el nombre original del plato y una etiqueta aleatoria (D-086, punto 4), sin la comida del día 6 (D-087, punto 3); los nombres no se alteran (D-086, punto 5). El instrumento es el de D-087 (punto 2), enmendado por D-093 (punto 10) en la pregunta de reconocimiento. El evaluador no accede al repositorio, a los planes ni a su custodia antes de terminar (D-090, punto 6). Las respuestas se miden sin la clave, se comprueba su completitud, se realiza como máximo una ronda de reanudación y solo después se decodifican (D-093, puntos 2 y 11). La vista producida por la ejecución autorizada en D-094 es el objeto que construye `construirSalidas` (`scripts/fase7/pares.js:142–150`) y que `pares-run.mjs` serializa y escribe (`:115–118`, `:132`): un contexto común y, por par, el número de par, el perfil, y A y B con su etiqueta y sus días. La forma interna de `dias` y el formato de las etiquetas se definen en `src/eval/blind/blind.js`, que no se ha leído para este asiento. El corpus no regula el soporte de la entrega, las respuestas posibles al reconocimiento, el enunciado de las dimensiones, las instrucciones al evaluador, el orden entre reanudación y reconocimiento, los plazos, la presentación ni el registro de las respuestas. Las decisiones de este asiento son constitutivas del titular.

Decisión
1. Soporte.
   a. Presentación. La vista se entrega en un único fichero HTML estático, sin scripts ni recursos externos y legible sin conexión. Lo construye una función común que lee solo la vista y nunca la clave; el proceso usa además el manifiesto, y nunca la clave, para las comprobaciones de F-095.2 y F-095.7. Los nombres se muestran con su valor original; el escape HTML es la codificación necesaria para mostrarlos y no modifica esos valores.
   b. Fases. La recogida se hace en tres fases, en este orden: valoraciones de los 20 pares; reanudación, si procede, conforme a D-093 (punto 11); reconocimiento de los 20 pares, incluidos los que sigan sin respuesta principal. Cada fase se entrega solo después de sellar la anterior. Los materiales de una fase no contienen las preguntas de las fases posteriores.
   c. Hoja de respuestas. Cada fase usa un fichero `.xlsx` con celdas fijas por par. Cada fila identifica el par por su número y por las etiquetas de A y de B, sin la clave ni la asignación real. Las respuestas se eligen de listas de validación con los valores permitidos; esas listas no se toman como garantía. El comentario es opcional.
   d. Canal. La entrega y la devolución usan una dirección o un intermediario que no lleve a `javivalmich` ni al repositorio. Antes de cada entrega se revisan el contenido y los metadatos de todos los ficheros que recibe el evaluador, incluidas las plantillas que devuelve. Un nombre de fichero neutro no se considera suficiente.
   e. Límite. El control de la reanudación (D-093, punto 11.b–c) es procedimental, no técnico: el evaluador puede conservar copias de sus respuestas anteriores y conserva el HTML con todos los pares.
2. Instrumento. Los literales del Anexo son los únicos textos de la pregunta principal, de las dimensiones, de la pregunta de reconocimiento y de sus opciones.
   a. La pregunta principal y las tres dimensiones usan la escala del Anexo, A.2.
   b. Las tres dimensiones de D-087 (punto 2.b) se presentan después de la pregunta principal, en el orden y con los enunciados del Anexo, A.3; la aclaración del equilibrio aparente se muestra literalmente. Regla de interpretación, que no se muestra al evaluador: en las tres dimensiones, «Claramente A» y «Algo A» indican que A presenta en mayor medida la característica preguntada; «Claramente B» y «Algo B», que la presenta B; «Igual», que no se aprecia diferencia.
   c. La pregunta de reconocimiento de D-093 (punto 10) se responde por par con una de las tres opciones del Anexo, A.4, en orden fijo e igual para todos los pares. No se pregunta cuál es cuál ni se añade ninguna otra pregunta. Las respuestas se registran y se describen conforme a D-093 (punto 10).
3. Instrucciones.
   a. El evaluador recibe solo instrucciones operativas, en una hoja «Instrucciones» de cada `.xlsx`, con los literales del Anexo, A.6 a A.8; un mensaje de envío con el literal del Anexo, A.9; y, si procede conforme al punto 4.b, el aviso del Anexo, A.10.
   b. Contenido permitido, y ningún otro: la tarea; los ficheros y cómo abrirlos; cómo rellenar la hoja; cómo devolverla y que una vez enviada no se puede modificar; que conserve los ficheros hasta que se le indique que la evaluación ha terminado. Las indicaciones necesarias para abrir y devolver los ficheros no contienen rutas internas ni referencias identificativas.
   c. Contenido excluido: el propósito del estudio o que sus resultados sirvan para una decisión; cualquier referencia a cómo se produjeron los menús, incluidos sistemas, motores, algoritmos o generación automática; cualquier afirmación o sugerencia, en un sentido o en otro, sobre si A y B proceden de sistemas distintos; «Nutiplan», `javivalmich`, el repositorio y los nombres de ficheros o rutas internas; el criterio de D-093 y la existencia de una clave; los identificadores de perfil, caso o plan y la semilla.
   d. No se anuncian fases posteriores. La reanudación se comunica solo si procede.
   e. Se tutea al evaluador. El plazo y la dirección de devolución son parámetros de los literales; sus valores los fija el asiento de designación: el asiento posterior que designe al evaluador y autorice, por separado, la generación de la entrega real y el inicio de la evaluación.
4. Revisión, sellado, plazos y abandono.
   a. Dentro de una fase, el evaluador puede revisar sus respuestas hasta enviar la hoja. La referencia válida es la hoja recibida y sellada.
   b. Una fase se cierra con la primera recepción válida dentro de plazo, que se sella. Es recepción válida un fichero `.xlsx` recibido por el canal del punto 1.d que se puede abrir y contiene la hoja «Respuestas». Que falten respuestas o que la estructura esté alterada no la invalida; esos casos se rigen por el punto 6 y por D-093 (punto 11). Una recepción no válida se registra como incidencia y no cierra la fase; dentro de plazo, se avisa al evaluador con el literal del Anexo, A.10. El aviso solo procede si el fichero no se puede abrir o no contiene la hoja «Respuestas»; no se envía para que el evaluador corrija una estructura alterada, complete respuestas o cambie valores. Si después llega dentro de plazo una recepción válida, esta cierra la fase. Cualquier envío o cambio posterior al cierre se registra como incidencia y no sustituye las respuestas selladas.
   c. Una entrega recibida fuera de plazo se registra con el momento de su recepción, pero no se sella como válida ni se incorpora a las respuestas de su fase.
   d. Si al vencer el plazo de la fase de valoraciones no hay recepción válida, la evaluación se declara no realizada y no se decodifica nada. Declararla no realizada no es un resultado negativo ni autoriza a repetirla; una nueva designación requiere un asiento propio.
   e. Si al vencer el plazo de la reanudación no hay recepción válida, las respuestas principales pendientes se tratan como ausentes conforme a D-093 (punto 11.f), sin otra ronda.
   f. Si al vencer el plazo del reconocimiento no hay recepción válida, el reconocimiento se registra como ausente. No afecta al criterio.
   g. El plazo concreto de cada fase lo fija el asiento de designación (punto 3.e).
5. Presentación.
   a. La etiqueta de cada plan se muestra en el HTML y en la hoja, en celdas de solo lectura junto a cada par.
   b. Cada par se muestra en una tabla con filas del día 1 al 7, A a la izquierda y B a la derecha, cada uno con una columna de comida y otra de cena; la disposición es la misma en todos los pares. Los días se identifican solo por su número.
   c. La celda de la comida del día 6 muestra «—» en todos los planes.
   d. Los nombres se muestran con `white-space: pre-wrap`. Una comprobación automatizada extrae los nombres del HTML, deshace el escape y los compara byte a byte con la vista: 13 por plan, 26 por par. La correcta visualización de los emojis forma parte de la revisión previa a la entrega.
   e. La frase de contexto aparece una sola vez, al principio del HTML; el perfil, encima de la tabla de cada par. Ambos se muestran literalmente.
   f. Las preguntas van solo en la hoja, como encabezados de columna y en el orden de este asiento; la aclaración del equilibrio va en el encabezado de su columna. El HTML contiene únicamente la vista, el contexto, el perfil y los rótulos del Anexo, A.5, que son los únicos rótulos permitidos; no se añade ningún otro texto.
6. Registro y comprobación.
   a. El registro primario de cada fase es la hoja `.xlsx` de su recepción válida, tal cual. De ella se extraen las respuestas brutas por par, con los valores de la lista y sin la clave. Se conservan ambas.
   b. Al recibir un fichero se calcula su sha256, se copia en la subcarpeta de su fase (`valoraciones`, `reanudacion` o `reconocimiento`) y de su clase (`valida`, `no-valida`, `fuera-de-plazo` o `posterior`) dentro de `fase7-materiales\entrega\` y de `E:\fase7-custodia\entrega\`, y se anota en `registro-recepcion.txt` la fase, la clase, el fichero, el sha256, la fecha y hora de recepción y el canal. La clase se asigna con esta prioridad: `posterior`, a cualquier fichero recibido después del cierre de la fase, haya vencido o no el plazo; si no, `fuera-de-plazo`, a cualquier fichero recibido después del vencimiento del plazo; si no, `valida` o `no-valida`, según el punto 4.b. Lo que se entrega al evaluador se guarda en la subcarpeta `enviado` de su fase, con su sha256, y los avisos A.10 se anotan en el registro. Cada carpeta `valida` contiene como máximo un fichero, y la comprobación y la extracción solo leen de ella. Ningún fichero de estas carpetas se sobrescribe ni se borra, y el registro solo admite líneas añadidas.
   c. Una comprobación automatizada verifica la estructura, la correspondencia de las etiquetas con la vista, la validez de los valores y la completitud. Su salida se conserva con el sellado. La comprobación registra; no devuelve la hoja al evaluador.
   d. Validez. Antes de comparar con la lista cerrada de valores del Anexo, se eliminan los espacios al principio y al final y se ignoran las diferencias entre mayúsculas y minúsculas. No se hace ninguna otra transformación. Un valor que no coincide se registra literalmente y se trata como ausente. No se consulta al evaluador.
   e. Solo se asigna una respuesta cuando su correspondencia con un par y una pregunta es inequívoca. Si la estructura de la hoja se ha alterado, no se reconstruyen respuestas a mano; las no asignables se tratan como ausentes y la alteración se registra.
   f. Reanudación. La hoja contiene solo los pares sin respuesta principal válida, identificados por número y etiquetas. En ellos, las preguntas sin respuesta válida quedan abiertas y las ya respondidas aparecen bloqueadas con «—», sin mostrar la respuesta. Lo obtenido se registra vinculado al par original por número y etiquetas. La falta de una dimensión no abre la reanudación. En la hoja de reanudación solo se leen las celdas abiertas; cualquier valor en una celda marcada con «—» se ignora y se registra como incidencia.
7. Sellado público previo a la decodificación. Una vez sellada la última fase: se prepara un PR de evidencia con las hojas recibidas, las respuestas brutas, sus hashes y el registro de recepción, sin la clave ni información que revele la correspondencia entre A/B y los motores; se verifica y se fusiona; solo después se abre la clave y se decodifica. Esto deja en el historial público un orden verificable de los actos versionados; no demuestra por sí solo que no existieran copias fuera del repositorio.

Freeze de la función de entrega
F-095.1. Archivos: `scripts/fase7/entrega.js` (lógica: HTML, hojas, normalización, comprobación y extracción; sin acceso a ficheros ni a la red; solo importa `exceljs` y `jszip`), `scripts/fase7/entrega-run.mjs` (CLI) y `scripts/fase7/entrega.test.js`. `package.json` y `package-lock.json` cambian solo para añadir `exceljs` `4.4.0` y `jszip` `3.10.2` como `devDependencies` en versión exacta; `package-lock.json` debe resolver una única versión de `jszip`. No se modifican `src/**`, los demás archivos de `scripts/fase7/` ni ningún otro.
F-095.2. Entrada: la vista, su sha256 esperado (`--vista-sha256`) y el manifiesto de la generación. Se aborta si el sha256 de la vista no coincide, si el del manifiesto no es `MANIFIESTO_SHA256` (`pares.js:15`) o si la vista no tiene exactamente la forma de `pares.js:142–150`: claves `contexto` y `pares`; 20 pares numerados del 1 al 20; cada uno con `par`, `perfil`, `A` y `B`, y estos con `etiqueta` y `dias`, sin otras claves. Esta comprobación rechaza un archivo con forma de clave. El comando no admite la clave como argumento.
F-095.3. Se amplía expresamente el perímetro de lectura a `src/eval/blind/blind.js`, exclusivamente para conocer la estructura de `dias` y el fragmento que genera las etiquetas, sin modificar el archivo. Si la estructura no permite asignar cada nombre a un día y un momento sin ambigüedad, se para y se informa. La lectura de la generación de etiquetas se documenta mediante citas `archivo:línea` en el asiento de designación (punto 3.e), antes de generar la entrega real.
F-095.4. Subcomandos: `fase1` (HTML y `.xlsx` de valoraciones), `reanudacion` (`.xlsx` a partir de la extracción de la recepción válida de las valoraciones), `reconocimiento` (`.xlsx` de los 20 pares) y `comprobar`. `comprobar` determina si el fichero se puede abrir y contiene la hoja «Respuestas», e informa de ese resultado técnico. La clasificación de la recepción conforme al punto 4.b —canal, plazo y cierre de fase— queda registrada por separado. Si el fichero no supera la comprobación técnica, no se extrae nada. Solo produce el informe completo y la extracción si el fichero está en una carpeta `valida`; en otro caso, termina después de informar del resultado técnico. Los subcomandos que producen material para el evaluador exigen `--plazo`, `--direccion` y `--confirmo-ejecucion`.
F-095.5. Salidas: fuera del repositorio y sin sobrescribir. El HTML, los informes y las extracciones, en UTF-8 sin BOM y con LF. El HTML no contiene comentarios, metadatos de generador ni más texto que el de los puntos 5.e y 5.f.
F-095.6. `.xlsx`: hoja «Instrucciones», con un párrafo por fila y el literal de su fase, y hoja «Respuestas». Columnas de valoraciones y de reanudación: «Par», «Etiqueta A», «Etiqueta B», la pregunta principal, las tres dimensiones y «Comentario (opcional)». Columnas de reconocimiento: «Par», «Etiqueta A», «Etiqueta B» y la pregunta de reconocimiento. Las celdas de identificación se bloquean; las celdas de respuesta que deban cumplimentarse y la de comentario opcional quedan desbloqueadas. En la hoja de reanudación, las celdas de respuesta marcadas con «—» quedan bloqueadas y las preguntas abiertas, desbloqueadas. Se aplica protección de hoja sin contraseña, declarada como ayuda y no como garantía. Listas de validación con los literales del Anexo. Metadatos: autor, último autor, empresa, título, asunto, palabras clave y descripción vacíos; fechas de creación y de modificación fijadas en `2000-01-01T00:00:00Z`.
F-095.7. Comprobación de identificadores: se examinan, sin distinguir mayúsculas, el HTML y todas las entradas del ZIP de cada `.xlsx`, leídas con `jszip` sobre los mismos bytes que se escriben, con una lista cerrada: los `id` y los nombres de archivo del manifiesto; «legacy», «engine2», «nutiplan», «javivalmich», «clave», «semilla», «seed»; y rutas absolutas (`C:\`, `/Users/`, `/home/`). Cualquier coincidencia detiene la entrega. Tras escribir, se relee cada fichero y se comprueba que su sha256 coincide con el de los bytes examinados. La comprobación usa el manifiesto, nunca la clave. La lista cerrada no sustituye la lectura de la generación de etiquetas (F-095.3).
F-095.8. Determinismo: dos ejecuciones completas en memoria. El HTML debe coincidir byte a byte. En cada `.xlsx`, al releerlo, deben coincidir los valores, las validaciones, la protección y los metadatos. Si no coinciden, se aborta sin escribir.
F-095.9. Tests con una vista sintética de 20 pares; ningún test usa el material de evaluación. Comprueban, como mínimo: el rechazo de una entrada con forma de clave; la ida y vuelta del escape con nombres que contienen emojis, `<`, `&`, espacios repetidos y espacios exteriores; la celda «—» del día 6; el determinismo de F-095.8; las validaciones, la protección, el estado de bloqueo de cada celda (identificación, respuestas, comentario y celdas «—» de la reanudación) y los metadatos tras releer; la normalización del punto 6.d («  claramente a » vale; «si» no vale; «Sí» vale); la recepción no válida del punto 4.b (fichero que no se abre y fichero sin hoja «Respuestas»); la hoja alterada del punto 6.e; la hoja de reanudación del punto 6.f, incluido un valor escrito en una celda «—»; y la comprobación de F-095.7 con un caso positivo y uno negativo.
F-095.10. Paradas. Cualquier anomalía que impida generar de forma íntegra y conforme al freeze los materiales de entrega aborta sin escribirlos. En la comprobación de hojas recibidas, los valores no válidos y las respuestas no asignables se tratan conforme a los puntos 6.d y 6.e: se registran, se consideran ausentes cuando corresponda y no se corrigen ni se omiten en silencio. Si la comprobación falla por una causa propia del proceso (la vista o el manifiesto no superan F-095.2, o se produce un error interno), se detiene y se informa, sin convertir respuestas en ausentes. Un fichero que no se puede abrir es una recepción no válida (punto 4.b). Si el código no puede cumplir este freeze sin tocar archivos fuera de F-095.1, se para y se informa.

Autorización y límites
- Una vez versionado este asiento, se autoriza implementar la función de entrega conforme al freeze, en la rama `fase-7-entrega`. El commit en la rama lo hace Code; el merge y el push, el titular.
- Este asiento no autoriza ejecutar la función sobre la vista real, generar la entrega real, contactar con ningún evaluador, iniciar la evaluación ni abrir la clave.
- La generación de la entrega real y el inicio de la evaluación se autorizan en el asiento de designación (punto 3.e), como dos autorizaciones distintas. Ese asiento fija, como mínimo: la designación del evaluador y la comprobación de D-090 (punto 6); los plazos de cada fase; la dirección de devolución; el sha256 de la vista; y, con citas `archivo:línea`, cómo genera `blind.js` las etiquetas, antes de generar la entrega real.

Estado resultante
Forma de entrega del instrumento determinada. Implementación autorizada; entrega real no generada; evaluación no iniciada; clave sin abrir.

Anexo. Literales
A.1. Pregunta principal: «¿Qué semana recomendarías a esta persona?»
A.2. Opciones de la pregunta principal y de las dimensiones, en este orden: «Claramente A», «Algo A», «Igual», «Algo B», «Claramente B».
A.3. Dimensiones, en este orden:
   - Variedad: «¿Qué semana tiene más variedad?»
   - Coherencia y realismo: «¿Qué semana parece más una semana real?»
   - Equilibrio aparente: «¿Qué semana parece más equilibrada?», con la aclaración: «Juzga solo por los platos que ves; no se muestran cantidades ni información nutricional.»
A.4. Reconocimiento: «¿Vienen A y B de sistemas distintos?», con las opciones, en este orden: «Sí», «No», «No lo sé».
A.5. Rótulos. HTML: título «Pares»; «Par 1» a «Par 20»; «Día»; «Comida»; «Cena»; «A» y «B», cada uno seguido de su etiqueta entre paréntesis. Hojas: «Instrucciones»; «Respuestas»; columnas «Par», «Etiqueta A», «Etiqueta B» y «Comentario (opcional)».
A.6. Instrucciones de la fase de valoraciones:
   «Vas a ver 20 pares de semanas de comidas y cenas. En cada par hay dos semanas, A y B, para la persona que se describe encima del par.
   Abre el archivo .html con cualquier navegador para ver los pares. Responde en la hoja “Respuestas” de este archivo.
   En cada fila, elige una opción de la lista para cada pregunta. El comentario es opcional.
   Cuando termines, envía este archivo a {DIRECCIÓN} antes del {PLAZO}. Una vez enviado, no se puede modificar.
   Conserva los archivos hasta que se te indique que la evaluación ha terminado.»
A.7. Instrucciones de la reanudación:
   «En algunos pares faltan respuestas. La hoja “Respuestas” contiene solo esos pares. Las preguntas ya respondidas aparecen con “—”. No las modifiques.
   Puedes volver a consultar el archivo .html que recibiste. En cada pregunta abierta, elige una opción de la lista.
   Cuando termines, envía este archivo a {DIRECCIÓN} antes del {PLAZO}. Una vez enviado, no se puede modificar.
   Conserva los archivos hasta que se te indique que la evaluación ha terminado.»
A.8. Instrucciones del reconocimiento:
   «Para cada uno de los 20 pares, responde a la pregunta de la hoja “Respuestas” eligiendo una opción de la lista.
   Puedes volver a consultar el archivo .html que recibiste.
   Cuando termines, envía este archivo a {DIRECCIÓN} antes del {PLAZO}. Una vez enviado, no se puede modificar.
   Conserva los archivos hasta que se te indique que la evaluación ha terminado.»
A.9. Mensaje de envío, igual en todas las fases: «Te adjunto el material. Las instrucciones están en la hoja “Instrucciones” del archivo .xlsx.»
A.10. Aviso de recepción no válida: «El archivo recibido no se puede abrir o no contiene la hoja “Respuestas”. Envíalo de nuevo antes del {PLAZO}.»

## D-096 — [2026-10-09] Precomprobación de F-095.7 sobre la vista real (alcance de D-095, Autorización y límites)

Decide: Javi. HEAD: `39e60b0`.

Contexto
F-095.7 (D-095) somete el HTML y todas las entradas del ZIP de cada `.xlsx` a una lista cerrada de identificadores; cualquier coincidencia detiene la entrega. En `39e60b0`, la función de entrega aplica esa lista con los términos fijos de `scripts/fase7/entrega.js:690–693` y con los términos del manifiesto de `:696–712`, que son el `id` y el `archivo` de cada plan (`:704–706`) y, además, el nombre base de cada `archivo` (`:707–708`). Compara en minúsculas y como subcadena (`:715–717`), examina el HTML y todas las entradas del ZIP (`:722–739`) y, si encuentra alguna coincidencia, lanza `EntregaError` antes de devolver ningún fichero (`:777–778`). El HTML contiene literalmente el contexto, el perfil de cada par, las etiquetas y los nombres de los platos (D-095, puntos 5.a y 5.e; `entrega.js:222`, `:225`, `:198`, `:192`), y los nombres no se alteran (D-086, punto 5; D-095, punto 1.a). Las etiquetas son `P-` seguido de cuatro caracteres del alfabeto de `src/eval/blind/blind.js:37–38` (`:136–142`); entre las etiquetas posibles está `P-SEED`, que contiene un término de la lista. La vista ya está generada y custodiada conforme a D-094, de modo que su contexto, sus perfiles, sus etiquetas y sus nombres están fijados: una coincidencia en ellos detendría la generación de la entrega real y no podría resolverse sin un acto sobre D-095. D-095 (Autorización y límites) no autoriza «ejecutar la función sobre la vista real». En las líneas de D-094 (`DECISIONS.md:3864–4003`) que contienen «vista» no consta ninguna restricción a su lectura; esta constatación se limita a esas líneas. En `39e60b0`, el blob de `docs/evidence/fase7-generacion/manifiesto-generacion.json` tiene sha256 `51e6cbf7c5305447f1ed6e46ca094cbe442740965b3abd8882894bdefe240a98`, igual a `MANIFIESTO_SHA256` (`scripts/fase7/pares.js:15`). En `39e60b0`, `docs/evidence/fase7-pares/README.md:77` registra para `vista-pares.json` el sha256 `4242f89de6a44a4c20584b3166b0a2eeae57da5e7a0341d43281a0cc0500ed59`, seguido de «igual a H0» en las dos columnas siguientes. Las decisiones de este asiento son constitutivas del titular.

Decisión
1. Alcance. Una precomprobación limitada a lectura y diagnóstico, en los términos de este asiento, no constituye «ejecutar la función sobre la vista real» en el sentido de D-095 (Autorización y límites). Esta disposición no autoriza generar la entrega real ni modifica ninguna otra restricción de D-095.
2. Objeto. La precomprobación determina si algún valor de la vista contiene algún término de la lista de F-095.7, con la regla del punto 5. No examina los textos fijos del HTML ni de las hojas, ni las instrucciones con su plazo y su dirección, que siguen sometidos a F-095.7 en la generación de la entrega real.
3. Instrumento. Script `C:\Users\javiv\fase7-materiales\d096\precomprobacion.mjs`, fuera del repositorio, con sha256 `c653a650547587079600df1c73d35b7d2d0c41bb08d41a7fcdbf28d910a0b21f`. No importa código del repositorio; solo usa los módulos `node:fs` y `node:crypto`. No escribe ficheros. No admite la clave ni ningún argumento distinto de `--vista` y `--manifiesto`.
4. Entradas. La vista `C:\Users\javiv\fase7-materiales\pares-evaluador\vista-pares.json`, con sha256 `4242f89de6a44a4c20584b3166b0a2eeae57da5e7a0341d43281a0cc0500ed59`, que es su H0 de custodia (`docs/evidence/fase7-pares/README.md:77`); y el manifiesto `C:\Users\javiv\fase7-materiales\generacion-2001-2010\manifiesto-generacion.json`, con sha256 `51e6cbf7c5305447f1ed6e46ca094cbe442740965b3abd8882894bdefe240a98`. Ambos valores están fijados en el script, que calcula el sha256 de cada entrada y aborta, antes de interpretar ninguna, si alguno no coincide con el fijado. Un sha256 calculado por el propio script no sustituye a los fijados en este asiento.
5. Campos, términos y regla.
   a. Campos: el contexto (1 valor), el perfil de cada par (20), la etiqueta de A y de B de cada par (40) y los nombres de comida y cena, sin la comida del día 6 (520). Se exige la forma de la vista de `entrega.js:122–148`; si no la tiene, el script aborta. Los valores que no son texto se cuentan y no se examinan.
   b. Términos, en tres clases: fijos (`entrega.js:690–693`); del manifiesto, el `id` y el `archivo` de cada plan (`:696–706`); y nombres base de cada `archivo` (`:707–708`). Cada término se cuenta en una sola clase, con esta prioridad: fijos, del manifiesto, nombres base. La clase de los nombres base es diagnóstica: refleja una diferencia del código respecto del literal de F-095.7, no la aprueba, no modifica F-095.7 y no amplía la lista.
   c. Regla: el valor y el término se pasan a minúsculas, y hay coincidencia si el valor contiene el término como subcadena (`entrega.js:715–717`). No se aplica ninguna otra transformación.
6. Salida. El script imprime el sha256 de cada entrada; el número de términos de cada clase; por campo, el número de valores examinados y el de valores que no son texto; y el número de valores con coincidencia, por clase y campo y por término y campo. No imprime valores de la vista, números de par ni posiciones. Termina con código 0 si no hay coincidencias, 1 si las hay y 2 ante un error o una entrada no válida.
7. Procedimiento, en este orden y con un comando por línea:
   a. `certutil -hashfile C:\Users\javiv\fase7-materiales\d096\precomprobacion.mjs SHA256`, que debe dar el sha256 del punto 3.
   b. `certutil -hashfile C:\Users\javiv\fase7-materiales\pares-evaluador\vista-pares.json SHA256`, que debe dar H0.
   c. `node C:\Users\javiv\fase7-materiales\d096\precomprobacion.mjs --vista C:\Users\javiv\fase7-materiales\pares-evaluador\vista-pares.json --manifiesto C:\Users\javiv\fase7-materiales\generacion-2001-2010\manifiesto-generacion.json > C:\Users\javiv\fase7-materiales\d096\stdout.txt 2> C:\Users\javiv\fase7-materiales\d096\stderr.txt`
   d. `echo CODIGO=%ERRORLEVEL% > C:\Users\javiv\fase7-materiales\d096\codigo.txt`, inmediatamente después de c.
   e. `certutil -hashfile C:\Users\javiv\fase7-materiales\pares-evaluador\vista-pares.json SHA256`, que debe dar H0.
   La salida de a, b y e se guarda en `C:\Users\javiv\fase7-materiales\d096\`.
8. Resultado y consecuencias.
   a. Código 0, con a, b y e conformes: la precomprobación se cierra como «sin coincidencias en los valores de la vista para la lista y la regla de este asiento». No acredita la conformidad de la entrega real con F-095.7 (punto 2).
   b. Código 1: parada. No se genera la entrega real, no se designa evaluador y no se inicia la evaluación. Resolverla requiere un acto posterior sobre D-095. La coincidencia no se localiza ni se revela con este script.
   c. Si a o b no son conformes, no se ejecuta c. Si el código es 2, o si e no es conforme, la precomprobación se detiene sin resultado. En todos estos casos se registra la causa, y una nueva ejecución requiere una disposición del titular. Si e no es conforme, la vista no se usa hasta un acto del titular.
9. Evidencia. El script, los ficheros de `C:\Users\javiv\fase7-materiales\d096\` y el registro de los comandos se versionan en un PR documental posterior, sin la vista ni la clave.

Autorización y límites
- Una vez versionado este asiento, se autoriza una única ejecución de la precomprobación conforme al punto 7.
- Este asiento no autoriza ejecutar sobre la vista real ninguna función de `scripts/fase7/entrega.js` ni de `scripts/fase7/entrega-run.mjs`, generar la entrega real, designar ni contactar con ningún evaluador, iniciar la evaluación ni abrir la clave.
- El asiento de designación de D-095 (punto 3.e) es posterior a este.

Estado resultante
Precomprobación autorizada, no ejecutada. Entrega real no generada; evaluador no designado; evaluación no iniciada; clave sin abrir.

## D-097 — [2026-10-10] Designación del evaluador y autorizaciones de generación de la entrega real y de inicio de la primera Fase 7 (D-095, punto 3.e)

Decide: Javi. HEAD: `93f9d82`.

Contexto
D-095 (punto 3.e; Autorización y límites, `DECISIONS.md:4067`) reserva al asiento de designación la designación del evaluador con la comprobación de D-090 (punto 6), los plazos de cada fase, la dirección de devolución, el sha256 de la vista y, con citas `archivo:línea`, la generación de las etiquetas en `blind.js`, además de dos autorizaciones distintas: generar la entrega real e iniciar la evaluación. D-090 (punto 6, `DECISIONS.md:3726`) exige que el evaluador, antes de terminar, no acceda al repositorio, a los planes ni a su custodia, ni ejecute el generador, y que la condición se compruebe al designarlo y antes de iniciar. D-094 (F-094.7, `DECISIONS.md:3954–3956`) declara que esa condición es del procedimiento y no una barrera técnica. Generación de las etiquetas, en `src/eval/blind/blind.js` de `39e60b0` (el archivo no cambia hasta `93f9d82`): alfabeto `ABCDEFGHJKMNPQRSTUVWXYZ23456789` y longitud 4 (`:37–38`); cada etiqueta es `P-` seguido de cuatro caracteres elegidos con `Math.floor(rng() * 31)` (`:136–142`); `rng` es la copia local de `mulberry32` (`:49`) sembrada con la semilla de la llamada (`:159`); el mismo `rng` baraja primero el orden de presentación con Fisher-Yates (`:162–166`) y después genera las etiquetas en ese orden, repitiendo hasta obtener una no usada, de modo que son únicas dentro de la llamada (`:168–180`). La semilla la fija D-091 y es pública. La vista generada conforme a D-094 tiene sha256 `4242f89de6a44a4c20584b3166b0a2eeae57da5e7a0341d43281a0cc0500ed59`, registrado como H0 en `docs/evidence/fase7-pares/README.md:75–77`. La precomprobación de D-096 se ejecutó una vez el 2026-10-09 conforme a su punto 7, con Node v24.14.1: código 0, ninguna coincidencia en 1 contexto, 20 perfiles, 40 etiquetas y 520 nombres, y H0 antes y después; su evidencia está en `C:\Users\javiv\fase7-materiales\d096\`, pendiente del PR documental de D-096 (punto 9). El 2026-10-10 se hizo, sobre una vista sintética, una prueba de ida y vuelta con Excel 16.0.20430.20146 (x86) en Windows 10 y Chrome 154.0.8037.97: `fase1` terminó con código 0 y un HTML determinista; una hoja abierta y guardada sin cambios, una completa, una con tres respuestas borradas y una con un valor pegado fuera de la lista dieron en `comprobar` los recuentos esperados, con la estructura íntegra; LibreOffice y otras aplicaciones no se probaron. La evidencia está en `C:\Users\javiv\fase7-materiales\comprobacion-2\`, con cuatro incidencias registradas en sus notas. D-084 (punto 5, `DECISIONS.md:3603`) exige freeze cuando el acto afecta a la ejecución de la evaluación o al cegado. Las decisiones de este asiento son constitutivas del titular.

Decisión
1. Forma. Este asiento afecta a la ejecución de la evaluación y al cegado y se registra, por decisión del titular, como asiento directo, sin freeze. Es una excepción expresa a D-084 (punto 5) para este asiento; la regla no se modifica.
2. Designación. Se designa evaluador a E-1, dietista-nutricionista, persona concreta elegida por el titular. El titular conserva su identidad fuera del repositorio y no se registra; no es verificable públicamente.
3. Comprobación de D-090 (punto 6) al designar. Declaración del titular: «No he dado ni daré a E-1 acceso al repositorio, a los planes ni a su custodia, ni le he facilitado ni le facilitaré referencias a ellos antes de que termine la evaluación.» Límite, por decisión del titular: no se excluye que E-1 tenga relación con Nutiplan o lo conozca. El control sigue siendo del procedimiento, no técnico (D-094, F-094.7).
4. Plazo. El mismo para las tres fases. El valor de {PLAZO} es «7 de noviembre de 2026». El plazo vence el 7 de noviembre de 2026 a las 00:00, hora de Madrid. Una fase puede cerrarse antes, con su primera recepción válida (D-095, punto 4.b). Al vencer se aplica D-095 (puntos 4.c a 4.f).
5. Dirección. El valor de {DIRECCIÓN} es `soporte@puntostudio.es`, que es también el canal de entrega y de devolución (D-095, punto 1.d). Antes del primer envío, el titular comprueba que el nombre visible del remitente es neutro y que la dirección no lleva a `javivalmich` ni al repositorio.
6. Vista. La entrega se genera solo a partir de la vista con sha256 `4242f89de6a44a4c20584b3166b0a2eeae57da5e7a0341d43281a0cc0500ed59`.
7. Generación de la entrega real. Una única ejecución, en este orden y con un comando por línea:
   a. `certutil -hashfile C:\Users\javiv\fase7-materiales\pares-evaluador\vista-pares.json SHA256`, que debe dar el sha256 del punto 6.
   b. `mkdir C:\Users\javiv\fase7-materiales\entrega\valoraciones\enviado` y `mkdir C:\Users\javiv\fase7-materiales\d097`.
   c. `node C:\Users\javiv\app-comida\scripts\fase7\entrega-run.mjs fase1 --vista C:\Users\javiv\fase7-materiales\pares-evaluador\vista-pares.json --vista-sha256 4242f89de6a44a4c20584b3166b0a2eeae57da5e7a0341d43281a0cc0500ed59 --manifiesto C:\Users\javiv\fase7-materiales\generacion-2001-2010\manifiesto-generacion.json --salida-dir C:\Users\javiv\fase7-materiales\entrega\valoraciones\enviado --plazo "7 de noviembre de 2026" --direccion "soporte@puntostudio.es" --confirmo-ejecucion > C:\Users\javiv\fase7-materiales\d097\stdout.txt 2> C:\Users\javiv\fase7-materiales\d097\stderr.txt`
   d. `echo CODIGO=%ERRORLEVEL% > C:\Users\javiv\fase7-materiales\d097\codigo.txt`, inmediatamente después de c.
   e. `certutil -hashfile` de la vista, que debe dar el sha256 del punto 6, y de `pares.html` y `respuestas-valoraciones.xlsx` de la carpeta `enviado`, que deben coincidir con los de `stdout.txt`.
   f. Custodia: `mkdir E:\fase7-custodia\entrega\valoraciones\enviado`, `copy /b` de los dos ficheros a esa carpeta y `certutil -hashfile` de las copias, que deben coincidir con los originales.
   g. Revisión previa al envío (D-095, puntos 1.d y 5.d), sobre copias en `C:\Users\javiv\fase7-materiales\d097\revision\` y sin guardar cambios: el HTML en Chrome (20 pares, emojis visibles, «—» en la comida del día 6) y el `.xlsx` en Excel (instrucciones con el plazo y la dirección de los puntos 4 y 5, y propiedades del documento vacías). Lo observado se anota en `C:\Users\javiv\fase7-materiales\d097\revision-notas.txt`.
   La consola se guarda en `C:\Users\javiv\fase7-materiales\d097\consola.txt`. Si a o e no dan el sha256 esperado, si el código no es 0, si las copias de f no coinciden o si g revela una anomalía, la entrega no se envía y una nueva ejecución requiere una disposición del titular.
8. Inicio de la evaluación. Solo después de completar el punto 7 sin paradas:
   a. El titular repite la declaración del punto 3 y la anota, con su fecha, en `C:\Users\javiv\fase7-materiales\d097\declaracion-inicio.txt`.
   b. Desde `soporte@puntostudio.es` se envía a E-1 un único mensaje con el asunto «Material», con el literal de D-095 (Anexo, A.9) como cuerpo y con los dos ficheros de la carpeta `enviado` como adjuntos, sin modificar.
   c. El envío se anota en `C:\Users\javiv\fase7-materiales\entrega\registro-recepcion.txt` con la fase, la fecha y hora, los ficheros, sus sha256 y el canal.
   d. Las recepciones, la comprobación de las hojas recibidas y las fases de reanudación y de reconocimiento se rigen por D-095 (puntos 4 y 6). Se autoriza ejecutar `comprobar` sobre las hojas recibidas y, cuando proceda, una única ejecución de `reanudacion` y una de `reconocimiento`, con el plazo y la dirección de los puntos 4 y 5 y con la misma custodia del punto 7.f en su fase.
9. Evidencia. Las carpetas `d096`, `comprobacion-2` y `d097` de `C:\Users\javiv\fase7-materiales\`, sin la vista ni la clave, se versionan en el PR documental posterior o en el PR de evidencia de D-095 (punto 7).

Autorización y límites
- Una vez versionado este asiento, se autorizan, como autorizaciones distintas, la generación de la entrega real conforme al punto 7 y el inicio de la evaluación conforme al punto 8, este solo después de aquella.
- Este asiento no autoriza abrir la clave, decodificar ni aplicar el criterio de D-093, que requieren el sellado público de D-095 (punto 7), ni sustituir el motor.

Estado resultante
Evaluador designado. Generación de la entrega real e inicio de la evaluación autorizados. Entrega real no generada; evaluación no iniciada; clave sin abrir.

## D-098 — [2026-10-10] Cierre de la recogida, sellado público sin las hojas recibidas y autorización de la decodificación de la primera Fase 7

Decide: Javi. HEAD: `ec637b5`.

Contexto
La evaluación se inició conforme a D-097 (punto 8) el 2026-10-10. Fase de valoraciones: recepción válida con sha256 `2f99fa20f57e523c73ecf7f2998961d22ea5c9d8ae9c43e638edd7357b9e65f9`, custodiada en `C:\Users\javiv\fase7-materiales\entrega\valoraciones\valida\` y en `E:\fase7-custodia\entrega\valoraciones\valida\`; `comprobar` terminó con código 0: estructura íntegra, 20 pares asignados, 80 preguntas válidas, 0 ausentes, 20 de 20 pares completos y 0 incidencias (informe `3b7b88068c155811d1972f3fb37e270e20cc732aea0f34476b0912881bbf44e3`, extracción `b82a30f3b63887c8ab2595453ed31511e9c8d43b72dc48e261a00bcd8804e46b`). El titular declara que esa hoja es la recepción válida de E-1; la hora anotada en el registro de recepción (12:43) es anterior a la fecha de modificación interna del fichero (12:47:48, hora de Madrid), y el titular la mantiene. Antes de esa recepción, el titular mostró en la conversación una captura de un visor con la hoja rellenada y una copia del fichero enviado sin modificar; ninguna se registró como recepción. Ningún par quedó sin respuesta principal, por lo que no procede la reanudación (D-093, punto 11). Fase de reconocimiento: enviada a las 13:02 y recibida a las 13:20, con sha256 `1717a61f6443b1cb7fa58d0166064a0c22a943d6ee9a15e8a75f2bfea422aa17`, custodiada de igual forma; `comprobar` terminó con código 0: estructura íntegra, 20 válidas, 0 ausentes y 0 incidencias (informe `da898ce0554b7201583275c4293998e58dbcdf9f12416e67e3cf145df4327676`, extracción `ea50ab3678bea8ab2a9ec3965175ad6d0fc63e699444c1d50543f9764e47315b`). D-095 (punto 7) exige que el PR de evidencia previo a la decodificación contenga las hojas recibidas. D-097 (punto 2) dispone que la identidad de E-1 no se registre, y una hoja guardada con Excel puede contener datos de quien la guarda; en las dos hojas recibidas, los campos de autor, último autor y empresa están vacíos y no consta ninguna ruta de carpeta. La clave tiene sha256 `97cf01877e8d6587f17e2a5375095f6652a18b16de0b193a9bb54ce0631336b6`, registrado como H0 en `docs/evidence/fase7-pares/README.md:75` y `:78`, y no se ha abierto. Las decisiones de este asiento son constitutivas del titular.

Decisión
1. Forma. Este asiento afecta a la ejecución de la evaluación y se registra, por decisión del titular, como asiento directo, sin freeze. Es una excepción expresa a D-084 (punto 5) para este asiento; la regla no se modifica.
2. Recogida cerrada. Quedan selladas las dos fases con las recepciones válidas del contexto. No hay ronda de reanudación.
3. Enmienda de D-095 (punto 7), solo en cuanto al contenido del PR de evidencia: las hojas recibidas no se versionan. En su lugar se versionan su sha256, el informe y la extracción de cada fase. Las hojas se conservan en las carpetas `valida` y en su custodia. Límite: el contenido de las hojas no es verificable públicamente; solo su sha256. El resto de D-095 (punto 7) sigue vigente.
4. Comprobación previa al PR. Antes de versionar las extracciones, el titular comprueba que los comentarios de la extracción de valoraciones no contienen datos que identifiquen a E-1. Si los contienen, no se versiona y una nueva disposición del titular decide cómo seguir.
5. Contenido del PR. En `docs/evidence/fase7-evaluacion/`: `.gitattributes` con `* -text`; `registro-recepcion.txt`; `valoraciones/informe-valoraciones.txt` y `valoraciones/extraccion-valoraciones.json`; `reconocimiento/informe-reconocimiento.txt` y `reconocimiento/extraccion-reconocimiento.json`; `hashes.txt`, con el sha256 de los ficheros enviados y recibidos que no se versionan; y `decodificar.mjs`, con sha256 `dc6623ab3dd87d8ff86786b5285f417692ed8c2b450f46a0571fa3fad33189ad`. No entran la vista, la clave, el HTML enviado, las hojas enviadas o recibidas ni las copias de revisión. Las demás carpetas de evidencia pendientes van a un PR documental posterior y no condicionan la decodificación.
6. Decodificación. Una vez fusionado el PR en `origin/main`, se autoriza una única ejecución, en este orden y con un comando por línea:
   a. `certutil -hashfile C:\Users\javiv\fase7-materiales\pares-clave\clave-pares.json SHA256`, que debe dar el sha256 de la clave del contexto.
   b. `mkdir C:\Users\javiv\fase7-materiales\d098`.
   c. `node C:\Users\javiv\app-comida\docs\evidence\fase7-evaluacion\decodificar.mjs --clave C:\Users\javiv\fase7-materiales\pares-clave\clave-pares.json --ext-valoraciones C:\Users\javiv\fase7-materiales\entrega\valoraciones\comprobacion\extraccion-valoraciones.json --ext-reconocimiento C:\Users\javiv\fase7-materiales\entrega\reconocimiento\comprobacion\extraccion-reconocimiento.json --manifiesto C:\Users\javiv\fase7-materiales\generacion-2001-2010\manifiesto-generacion.json > C:\Users\javiv\fase7-materiales\d098\resultado.txt 2> C:\Users\javiv\fase7-materiales\d098\stderr.txt`
   d. `echo CODIGO=%ERRORLEVEL% > C:\Users\javiv\fase7-materiales\d098\codigo.txt`, inmediatamente después de c.
   El script comprueba el sha256 de sus cuatro entradas y aplica D-093 (puntos 4 a 10) con t(0,95; 9) = 1,8331129. Si a no coincide o el código no es 0, no hay resultado y una nueva ejecución requiere una disposición del titular.
7. Resultado. El texto de `resultado.txt` en la sección «Resultado (D-093, punto 7)» es el resultado de la primera Fase 7. Se registra en un asiento posterior con su evidencia. Ese asiento decide, en su caso, sobre la sustitución conforme a D-092 (punto 2): cumplir el nivel 1 es condición necesaria y no suficiente.

Autorización y límites
- Una vez versionado este asiento, se autorizan el PR del punto 5, que es a la vez el de este asiento, y, tras su fusión, la decodificación del punto 6.
- Este asiento no autoriza sustituir el motor ni modificar ningún motor.

Estado resultante
Recogida cerrada. Sellado público autorizado sin las hojas recibidas. Decodificación autorizada tras la fusión. Clave sin abrir.

## D-099 — [2026-10-10] Primera Fase 7 superada por orden del titular, reglas de menú de engine2 y sustitución de legacy

Decide: Javi. HEAD: `486eb38`.

Contexto
La decodificación autorizada por D-098 (punto 6) se ejecutó. Según la comunicación del titular, el resultado de la evaluación ciega de la primera Fase 7 es que no se acredita la no inferioridad (nivel 1 de D-093): L = −1,57 y el veto descriptivo se activó (E-1 prefirió claramente legacy en al menos 3 pares). El nivel 2 no se examina. El sha256 de `C:\Users\javiv\fase7-materiales\d098\resultado.txt` es `ff538d6989cfed82db31792e9f590947eccb3e325ad2e6da1e43a331bfa8effe` (certutil, ejecutado por el titular el 2026-10-11). Conforme a D-092 (punto 2) y D-093, ese resultado no permite la sustitución.
Después, el titular revisó los menús de engine2 en un visor (`scripts/visor/`), sin cegado y fuera de cualquier evaluación: 10 semanas seguidas por motor (perfiles P1 y P2 de Fase 7, semillas 90001–90010), con las repeticiones dentro de la semana y entre semanas marcadas. Sobre lo que vio fijó las reglas del punto 3, que se probaron en el mismo visor ciclo a ciclo. Con ellas, los menús le convencen.

Decisión
1. Forma. Asiento directo sin freeze, por decisión del titular. Es una excepción expresa a D-084 (punto 5) para este asiento, porque afecta al motor; la regla no se modifica.
2. Resultado de la evaluación ciega. Se registra como está en el contexto: no acredita la no inferioridad. No se repite (D-093, punto 9) y no se modifica.
3. Reglas de menú de engine2.
   a. Cocinar en cantidad es una elección del usuario cada semana (`cocinarEnCantidad: {activo, dia}`). Sin respuesta o con «no», la semana no tiene ancla.
   b. El ancla es un ingrediente, no un plato: garbanzos, alubias, pollo, pavo, ternera, cerdo, arroz o quinoa (`src/engine2/dishes/bases.js`). Las lentejas no son ancla. Se cocina un día en un plato que lo lleva y otro día se aprovecha en un plato distinto que también lo lleva; para la carne, el segundo plato es uno donde entra ya cocinada. Como mucho 2 platos por semana, en los 3 días que aguanta lo cocinado.
   c. El usuario elige el día de cocinar. «Domingo» es el domingo anterior a la semana: los dos platos caen entre lunes y miércoles. El aprovechamiento puede caer en un día de entreno (a la comida), nunca en sábado ni domingo.
   d. Ningún plato sale dos veces en la misma semana, ni la semana siguiente a haber salido (si sale en la semana 1, puede volver en la 3). Se compara por el nombre que ve el usuario.
   e. Una misma proteína principal sale como mucho 2 veces por semana, contando el ancla, y nunca el mismo día ni en días seguidos, salvo los dos platos del ancla.
   f. Ninguna legumbre a la cena: hummus con pita y pollo, curry de garbanzos y ensalada tibia de lentejas pasan a ser solo de comida.
   g. El huevo con tomate en crudo deja de ser ancla y pasa a plato normal, solo de cena (como mucho una vez por semana, por d).
   h. Sin día de capricho: el capricho de la semana es la comida libre del sábado.
   i. La comida del sábado es libre (`libre: true`); el plato elegido queda como sugerencia por si el usuario quiere cocinar.
   Las reglas d y e se aplican como filtros con vuelta atrás: si dejaran un hueco sin candidatos, no se aplican y la evidencia lo dice. Los ajustes f y g se aplican sobre el catálogo al materializar el plan (`src/engine2/dishes/ajustesD099.js`): `scripts/phaseB2/output/dishes.json` no se modifica y su sha256 ratificado en D-028 se mantiene. Las reglas quedan fijadas por `src/engine2/tests/reglasD099.test.js`.
4. Fase 7 y sustitución. Por orden del titular, la primera Fase 7 se da por superada. La base es su revisión de los menús en el visor con las reglas del punto 3, no la evaluación ciega de D-087 y D-093, cuyo resultado (punto 2) queda como está. Quedan sin efecto, para esta sustitución, la condición de D-092 (punto 2) y la de D-093. engine2 pasa a ser el motor por defecto de la app para todos los usuarios.
5. Legacy se conserva. `src/engine/buildPlan.js` no se modifica ni se borra. Vuelta atrás: `VITE_MOTOR_PLAN=legacy` en el despliegue (para todos) o `profile.motorPlan = 'legacy'` (para un usuario). Si engine2 falla al generar, la app usa legacy y lo anota en el plan (`motor`, `motorFallo`). Las regeneraciones parciales (cambiar una comida, recalcular un día con o sin batido) siguen en legacy. Los planes guardados no se migran: se sustituyen en su próximo cambio de semana.
6. Composición. engine2 elige los platos; las cantidades, la receta, la compra por comida, los desayunos y los tentempiés salen de legacy por la vía que ya usa la app para el batido (`profile._regenContext.dayPortionsRegen`), sin copiar ni tocar su código (`src/plan/engine2App.js`). engine2 sigue sin importar `src/engine` (CLAUDE.md, reglas 2 y 7).
7. Seguridad alimentaria. engine2 solo veta gluten y lactosa. El resto de intolerancias y los alimentos eliminados del perfil se quitan del catálogo antes de que engine2 elija, por la proteína del plato y por el texto del plato compuesto (título, preparación y compra). Límite: es un filtro por texto, no por ficha estructurada de alérgenos.
8. Enmienda de CLAUDE.md:6: «el motor viejo sigue sirviendo usuarios hasta que el nuevo cumple la condición de sustitución que fija `DECISIONS.md` para la evaluación ciega.» pasa a «desde D-099, engine2 es el motor por defecto y el motor viejo se conserva como reserva y para las regeneraciones parciales.» El resto de la línea no cambia.
9. Semillas. 90001–90010 quedan usadas por el visor; una futura ventana de evaluación debe excluirlas.

Pendiente (no se decide aquí)
- Receta del aprovechamiento: el segundo plato del ancla todavía dice cómo cocinar el ingrediente; la nota del día lo aclara.
- Lista de la compra semanal agregada, con avisos de congelar o de comprar una vez para dos comidas.
- Ciclo semanal de la app (cambio de semana el domingo a las 24:00, semana siguiente visible desde el principio, pregunta de cocinar en cantidad y día): trabajo de producto. Revisar `src/data/runtime.js:313–317`, donde el número de semana cambia el sábado de madrugada.
- Regenerar una comida con engine2 en lugar de legacy.

Autorización y límites
- Se autoriza fusionar en `main` el PR que contiene este asiento y el código del punto 3 a 8, y desplegarlo.
- La Fase 7 se da por superada por orden del titular (punto 4); el resultado de la evaluación ciega (punto 2) no se modifica.

Estado resultante
Primera Fase 7 superada por orden del titular; la evaluación ciega no acreditó no inferioridad. engine2 es el motor por defecto; legacy se conserva como reserva.

Ampliación — [2026-11-25] Red de D-099.3 de la (b) (paso 7 de la legumbre como guarnición; D-119)
Decide: Javi (plan aprobado el 2026-11-23; paso 7 pedido el 2026-11-25). Commit: `e80d3dd`, rama `motor/i0-banco-cantidades`.
Contexto: la (b) de D-119.4 saca los compuestos de legumbre del pool de las omnívoras. En un catálogo con pocas especies (sin-pescado-2000) eso puede dejar la semana con una infracción de D-099.3 (punto 3, d y e) que las reglas, hueco a hueco, no evitan.
Decisión:
- Si la semana termina con alguna infracción de D-099.3 y la (b) había sacado algún compuesto de legumbre del pool, el walk se repite entero, con la misma semilla, sin esa exclusión. La guarnición, el suelo y los topes siguen. Causa: `guarnicion_red_d099_sin_b`, con las infracciones de la semana descartada.
- Como mucho una repetición. Si la semana sigue con infracción, se queda así, con su propia causa (`infraccion_d099_guarnicion_red_sin_b`).
- Si la (b) no había sacado nada (vegetariana, vegana, o un perfil sin compuestos de legumbre), no hay nada que retirar: no se repite y la infracción queda anotada (`infraccion_d099_guarnicion_sin_exclusion`).
- Sustituye a la red de D-116.5 mientras D-116 esté apagada (D-116.12); la red de D-116.5 sigue en el código para `reglaLegumbre: true`.
Efecto (control de 200 semanas, D-119): la red actúa 7 veces, todas en sin-pescado-2000, y las 7 semanas quedan sin infracción. Los 9 omnívoros del banco tienen 0 infracciones de D-099.3, frente a 6 en `main`. Test: `src/engine2/walk/tests/guarnicion.red.test.js`.

## D-100 — [2026-10-11] Medidor nutricional con BEDCA y raciones calculadas por engine2

Decide: Javi. HEAD: `c790c4a`.

Contexto
Javi pidió que las cantidades las calcule el motor nuevo, con una forma de medir que sea óptima, y que el batido de proteína se note de verdad en el plato. Se construyó un medidor (`src/plan/medidor/`) que lee cada comida del plan y suma su composición con datos oficiales de BEDCA (AESAN): 957 alimentos descargados por Javi el 2026-10-11 (`scripts/medidor/bajarBedca.mjs`), de los que salen 124 ingredientes (`src/engine2/nutrientes/composicion.js`, generado con `scripts/medidor/composicion.mjs`; fuentes y elecciones anotadas en `fuentesBedca.js`: 118 de BEDCA, 2 recetas, 4 de etiqueta típica). Medidos 5 perfiles tipo × 8 semanas: con objetivos por encima de unas 2000 kcal, los dos motores daban entre un 26 % y un 39 % menos de lo prometido (topes de ración, desayunos y platos libres con cantidades fijas). Se comprobó a mano un día completo.

Decisión
1. Criterios, como prioridades ordenadas (acordados con Javi el 2026-10-11): seguridad; proteína mínima de 0,3 g/kg en desayuno, comida y cena; calorías de la semana a ±5 % (cada día ±10 %); raciones humanas en medidas de casa. Reparto del día por rangos: desayuno 20–25 %, comida 35–40 %, cena 25–30 %, tentempiés 10–15 %.
2. engine2 decide los gramos (`src/engine2/nutrientes/raciones.js`): proteína primero, energía después, verdura fija; rango humano por ingrediente; el máximo de los energéticos crece con el objetivo hasta un 40 % (nunca proteína ni aceite); si un plato se queda más de un 5 % corto, se añade pan, fruta de postre o frutos secos, según el perfil lo permita. Toda decisión deja causa en el decision log. Sin puntuaciones.
3. Batido: se descuenta entero de la comida a la que acompaña (mañana → desayuno; post-entreno y noche → cena), sin bajar de la proteína mínima de esa comida. Activar o quitar el batido en un día, y regenerar una comida, recalculan ese día.
4. La capa de la app (`src/plan/racionesApp.js`, `cantidades.js`) aplica las raciones a los planes de engine2 y reescribe las cantidades en el texto y la lista de la compra. Los planes del motor viejo no cambian.
5. El medidor vive en `src/plan/`, no en `src/eval/`: eval no puede importar engine2 (tripwire inverso).

Resultado medido
Con raciones de engine2, los 5 perfiles quedan a ±5 % de su objetivo semanal (media de −0,8 % a −3,1 %); en 90 semanas de muestra, ninguna fuera de ±5 %. Proteína al 95–107 % del objetivo; menos del 1 % de las comidas principales bajo el mínimo.

Pendiente
Hora del entreno en el perfil (producto) para colocar bien el batido post-entreno; si el batido debe aparecer solo los días de entreno (producto); regenerar comida con engine2; recetas y textos propios de engine2; quitar el texto heredado «200g yogur (125g)» de algunos desayunos del motor viejo.

Estado resultante
engine2 decide qué se come y cuánto. El motor viejo sigue componiendo el texto de cada plato y queda como reserva.

Ampliación — [2026-11-23] Legumbres nuevas (paso 2 de la legumbre como guarnición)
Decide: Javi (plan aprobado el 2026-11-23; aproximaciones decididas en el diseño de la guarnición). Commit: `6297fec`, rama `motor/i0-banco-cantidades`.
Contexto: la guarnición de legumbre de bote necesita legumbres que el medidor no tenía. `composicion.js` se regenera con `scripts/medidor/composicion.mjs` desde la misma descarga de BEDCA del 2026-10-11 (mismo sha256), no a mano; pasa de 136 a 142 ingredientes (seis nuevos y uno renombrado).
Decisión:
6. Ingredientes nuevos, todos cocidos o de bote salvo las habitas, con el rango de las legumbres cocidas de hoy (120–400 g; las habitas, 50–200 g, como guisantes y edamame) y su texto de compra en `leerComida.js`:
   - `alubias_blancas_cocidas`: BEDCA 898, alubia blanca en conserva.
   - `alubias_rojas_cocidas` y `alubias_pintas_cocidas`: BEDCA 900, alubia negra hervida. Aproximación decidida por Javi: BEDCA no tiene alubia roja, y la pinta solo en seco.
   - `lentejas_pardinas_cocidas` y `lentejas_beluga_cocidas`: BEDCA 1126, la misma lenteja en conserva que `lentejas_cocidas`. Aproximación: BEDCA no las distingue.
   - `habitas`: BEDCA 2194, haba fresca.
7. `alubias_cocidas` pasa a llamarse `alubias_negras_cocidas`: su fuente ya era la alubia negra (BEDCA 900). No cambia ningún texto: el plan dice «Alubias negras cocidas» y se lee igual.
8. El aviso de la alubia negra (92 kcal frente a 108 por sus macros) lo heredan las rojas y las pintas. Se deja, como el resto de avisos: no se corrige.
Efecto: ninguno en los menús. Nadie usa aún estos ingredientes; el único texto del catálogo que cambia de clave es «Lentejas pardinas cocidas» de un plato libre, que pasa de `lentejas_cocidas` a `lentejas_pardinas_cocidas` con la misma composición y el mismo rango. El banco no tiene diferencias con la línea base. Test: `src/plan/medidor/tests/legumbresNuevas.test.js`.

## D-101 — [2026-10-11] Alternativas de comida elegidas por engine2

Decide: Javi. HEAD: `64e63e8`.

Contexto
En los planes de engine2, el botón «🔄 Alternativas» seguía pidiendo el plato nuevo al motor viejo, que podía saltarse las reglas del menú de D-099 (legumbre a la cena, repetir un plato de la semana o de la anterior, pasarse del tope de proteína). Era lo único que aún podía romperlas en producción.

Decisión
1. En un plan de engine2, la alternativa de una comida o cena la elige engine2 (`src/engine2/walk/alternativa.js`) con, por este orden: el universo del menú (momento, intolerancias, sin repetir la semana ni la anterior, distinto del plato que se quita); el tope de proteína y la proteína separada; si el plato era del ancla, uno con el mismo ingrediente base; el deseo del usuario; que no sea el mismo plato con otra guarnición; desempate con RNG sembrado. Si un filtro dejaría sin candidatos se relaja con causa, y el deseo se relaja antes que las reglas del menú.
2. Deseos: «Algo más reconfortante» = plato caliente de cuchara, guiso, crema o arroz (nunca frío); «Algo más ligero» = ensalada, plancha con verdura, pescado, bowl o crema; «Algo más rápido» = poca elaboración (energiaCocina bajo); «Sorpréndeme» = otra proteína principal. Aprobados por Javi el 2026-10-11.
3. El plato nuevo se compone como el resto de la semana y las raciones del día se recalculan (D-100). Desayunos, tentempiés, la comida libre y los planes del motor viejo siguen como estaban; si engine2 falla, la app usa el motor viejo.

Pendiente
Si se cambia el plato de un ancla por uno que no lleva su ingrediente, la nota del otro día del ancla queda como estaba.

Estado resultante
En los planes de engine2, comidas, cenas, raciones y alternativas los decide engine2. El motor viejo compone los textos y sigue con desayunos y tentempiés.

## D-102 — [2026-10-12] Plan recargado desde la base de datos y fuera el botón «Regenerar plan»

Decide: Javi. HEAD: `d190a0b`.

Contexto
La base de datos solo guarda los días del plan. Los datos de engine2 que iban fuera de los días (motor, raciones, ancla, platos de la semana y de la anterior) se perdían al recargar, y la app recarga el plan justo después de generarlo: el botón del batido y las alternativas volvían al motor viejo sin avisar. Además, «Regenerar plan» da siempre el mismo menú en la misma semana (regla 6 de `CLAUDE.md`), así que parecía no hacer nada.

Decisión
1. Los datos de engine2 viajan dentro de los días (`days[0]._engine2`, `day.raciones`, `meal._motor`, `meal._causa`, `meal._base`), y la app reconoce un plan de engine2 por sus días y comidas.
2. Se quita el botón «Regenerar plan semanal» (menú y Acciones). Las comidas y cenas se cambian una a una con «🔄 Alternativas»; el plan se rehace al cambiar el perfil, en el check-in y al empezar semana. La regla 6 de `CLAUDE.md` no cambia.

Estado resultante
Botón del batido y alternativas funcionan también con el plan recargado.

## D-103 — [2026-10-12] Intolerancias por ingrediente

Decide: Javi. HEAD: `a499f68`.

Contexto
La app ofrece 10 intolerancias (`src/ui/constants.js`): lactosa, gluten, huevo, frutos secos, mariscos, pescado, soja, cerdo, legumbres y picante. Auditoría sobre los 241 platos y los desayunos y tentempiés de 20 semanas por intolerancia:
- Soja y picante no las filtraba nadie (ni engine2 ni el motor viejo): 13 platos con soja y 64 con guindilla u otro picante podían salir.
- Se colaban además: salsa de soja y teriyaki con gluten; alioli, pan brioche y croquetas con huevo; caldo dashi con pescado.
- Desayunos y tentempiés del motor viejo: con lactosa dejaban yogur o queso en la compra o el título (15 casos); con cerdo, tostadas con jamón; con frutos secos, cacahuete y crema de cacahuete.
- En sentido contrario, engine2 vetaba gluten y lactosa en todo plato cuya ficha no lo aclarase: un celíaco tenía 29 platos posibles y con gluten y lactosa juntos la semana a veces no salía.

Decisión
1. `src/engine2/nutrientes/alergenos.js`: para cada intolerancia, qué ingredientes y palabras la llevan, con excepciones («sin gluten», «bebida vegetal», «fideos de arroz», «judías verdes», «pimentón dulce»…). Criterio conservador.
2. El catálogo se filtra antes de engine2 por los ingredientes y todo el texto de cada plato compuesto (título, preparación, compra y receta), además de las reglas anteriores. Gluten y lactosa: se vetan si la ficha dice que lo lleva o si sus ingredientes lo llevan; una ficha sin dato ya no basta para vetar. Platos posibles: gluten 179, lactosa 208, picante 177, soja 228.
3. Desayunos y tentempiés que lleven algo que el perfil no puede comer se cambian por otro del mismo momento que sí pueda (sacado de otras semanas del motor viejo, en orden fijo); si no hay ninguno, se quita. Queda anotado en el decision log.
4. Test de seguridad: con cada intolerancia, ningún plato de tres semanas ni las alternativas lo llevan.

Pendiente
Cambiar un desayuno desde «Alternativas» sigue yendo al motor viejo sin este control. Gluten: el control es por ingredientes y texto, no por trazas.

Estado resultante
Las 10 intolerancias de la app se respetan en comidas, cenas, desayunos, tentempiés, acompañamientos y alternativas de engine2.

Ampliación — [2026-11-23] Legumbres y alimentos eliminados (paso 1 de la legumbre como guarnición)
Decide: Javi (plan aprobado el 2026-11-23). Commits: `6263e76`, `8e3eb23` y `8ff0bc4`, rama `motor/guarnicion-1-seguridad` desde `main` `19a300c`.
Contexto: la legumbre de bote como guarnición traerá habitas, alubias rojas, pintas y negras y otras legumbres que hoy casi no salen en el catálogo. Una comprobación de los filtros (`scripts/banco/medicion/guarnicion/seguridad-legumbres.md`, rama `motor/i0-banco-cantidades`) encontró estos huecos:
- con intolerancia a legumbres, nada quitaba las habitas («habas?» no las cubre), ni las judías rojas o negras;
- los alimentos eliminados eran una búsqueda literal: quien escribía «frijoles», «judías» o «legumbres» seguía recibiendo alubias, garbanzos o lentejas.
Decisión:
5. Intolerancia a legumbres: `alergenos.js` añade habitas, habichuelas y judías rojas y negras (ya tenía blancas y pintas). La regla «por si acaso» por texto del catálogo (`TEXTO_INTOLERANCIA` en `engine2App.js`) añade frijoles, habichuelas, habas, habitas y judías de color. Edamame, soja y tofu ya estaban en las dos.
6. Alimentos eliminados (`src/plan/eliminados.js`, en el catálogo de engine2 y en los desayunos y tentempiés): la búsqueda literal se hace sin acentos, y algunas palabras tienen sinónimos. Criterio conservador, como el punto 1.
   - «alubias», «judías», «frijoles» y «habichuelas»: todas las alubias (blancas, rojas, pintas y negras), frijoles, habichuelas, fabes y fabada. Quien escribe «judías» sigue perdiendo también las judías verdes, por la búsqueda literal; Javi lo decide así.
   - «habas»: también las habitas.
   - «soja»: también edamame, tofu, tempeh y miso.
   - «legumbres»: lo mismo que la intolerancia a legumbres, con sus excepciones (judías verdes, brotes de soja).
7. Test de seguridad: `src/plan/tests/seguridadLegumbres.test.js`, con un caso por legumbre y por sinónimo. Usa los platos de main que los llevan (el burrito de alubias negras, el bowl de salmón con edamame, la sopa de miso con tofu, los de garbanzos, lentejas y alubias blancas). Para lo que ningún plato de main lleva aún (habas, habitas, guisantes, frijoles), usa comidas sintéticas.
Efecto: con los 12 perfiles del banco y con intolerancia a legumbres o SIBO, los menús de 8 semanas son idénticos a los de `19a300c`. Solo cambian para quien escribe «frijoles», «judías» o «legumbres» en sus alimentos eliminados: se le quitan esos platos.
8. Cambiar una comida por el motor viejo (cuando `regenerarComida` devuelve null y la app usa `buildPlan`, `OriginalPlanApp.jsx`): el motor viejo está congelado y solo compara su proteína y su hidrato con los alimentos eliminados (`buildPlan.js:843-845`), así que con «frijoles» eliminado dejaría pasar el burrito de alubias negras. Antes de aceptar la comida que trae, `src/plan/regeneracionSegura.js` la comprueba con las mismas reglas que engine2: intolerancias, SIBO y dieta (`intoleranciasDe`) y alimentos eliminados con sus sinónimos. Si lleva algo que el perfil no puede comer, la comida se queda como estaba y la app avisa, como cuando engine2 no tiene alternativa. La comprobación devuelve el plan de antes con la causa `alternativa_motor_viejo_rechazada` y la vista la escribe en la consola; no se guarda en el plan, porque al rechazar no se guarda nada (Javi, 2026-11-23). El motor viejo no se toca. La vista (`OriginalPlanApp.jsx`, `regenerateMeal`) solo añade la llamada antes de guardar: es la única forma de comprobarlo, porque esa regeneración la hace la vista con `buildPlan`, sin pasar por `src/plan`. Con esto queda cerrado el hueco del cambio de una comida. Test: `src/plan/tests/regeneracionSegura.test.js`.
Pendiente: los planes que genera entero el motor viejo (reserva si engine2 falla, `VITE_MOTOR_PLAN=legacy`) siguen con su búsqueda literal; esto solo cubre el cambio de una comida.

## D-104 — [2026-10-12] SIBO: platos adaptados a bajo en FODMAP

Decide: Javi. HEAD: `3128b52` (rama `intolerancias`, D-103).

Contexto
Javi pide la opción SIBO y que el motor adapte los platos en vez de quitarlos: «un plato que sea ternera con ajo y perejil que sea solo ternera con perejil». Si SIBO se tratara como una intolerancia más, saldrían fuera casi todos los platos (el ajo y la cebolla están en la mayoría).

Decisión
1. Nueva opción en el perfil: «SIBO (bajo en FODMAP)», con un aviso: es una guía orientativa, la dieta va por fases y conviene que la paute un médico o dietista.
2. `src/engine2/nutrientes/fodmap.js` adapta el texto de cada comida (título, preparación, compra y receta):
   - el ajo se quita; donde da el sabor del plato («al ajillo», «dora el ajo») se usa aceite aromatizado con ajo, que no tiene los fructanos del ajo;
   - cebolla, cebolleta y puerro pasan a su parte verde;
   - trigo → sin gluten (pan, pasta, harina de arroz, pita, tortilla de maíz, copos de avena sin gluten); leche, yogur, queso fresco y nata → sin lactosa; miel → sirope de arce. Los quesos curados se dejan;
   - champiñones → champiñones en conserva (escurridos son bajos en FODMAP); espárragos de acompañamiento → judías verdes; los guisantes de adorno se quitan;
   - la fruta de temporada se concreta en naranja, kiwi, fresas o uva.
   Adaptar dos veces da lo mismo.
3. No se ofrecen los platos en los que queda algo alto en FODMAP sin sustituto razonable (legumbres, coliflor, setas, alcachofa, aguacate, manzana, pera…) ni los que tienen como protagonista el ajo, la cebolla, el puerro o el espárrago (sopa de ajo, ajoblanco, sopa de cebolla, crema de puerro). De 241 platos quedan 200 adaptados y fuera 41, sobre todo de legumbre.
4. La adaptación se aplica en el plan (comidas, cenas, desayunos y tentempiés), en los acompañamientos de las raciones y en las alternativas. Las raciones se calculan sobre el texto ya adaptado.

Límites
La adaptación es por ingrediente, no por cantidad: no aplica los umbrales por ración de Monash (p. ej. calabacín o judías verdes son bajos en FODMAP solo hasta cierta cantidad). Salsas preparadas como la harissa pueden llevar ajo y no se cambian. No hay fases (eliminación, reintroducción).

Estado resultante
Con SIBO la semana sale entera con engine2 y ninguna comida conserva ajo, cebolla, trigo, lactosa ni otros alimentos altos en FODMAP sin adaptar.

Ampliación — [2026-11-23] Habitas y judías de color (paso 1 de la legumbre como guarnición)
Decide: Javi (plan aprobado el 2026-11-23). Commit: `6263e76`, rama `motor/guarnicion-1-seguridad` desde `main` `19a300c`.
5. Lo que queda alto en FODMAP sin sustituto (`RESTANTE` en `fodmap.js`, punto 3) añade las habitas y las judías rojas y negras. Antes cubría «habas» y las judías blancas y pintas, pero no «habitas», que traerá la legumbre como guarnición. Test: `src/plan/tests/seguridadLegumbres.test.js`, sección «SIBO».
Efecto: ningún plato de main lleva habitas ni judías rojas o negras. Con SIBO, los menús de 8 semanas del banco son idénticos a los de `19a300c`.

## D-105 — [2026-10-12] Aliños: nombres sin ajo y reglas de aliño del menú

Decide: Javi. HEAD: `aded1ae`.

Contexto
Javi vio demasiados platos con ajo, perejil y guindilla. El catálogo heredado del motor viejo usa 10 aliños y 4 llevan ajo (`ajillo` = «ajo, perejil y guindilla», `limon_hierbas`, `pimenton_ajo`, `romero_limon`); 98 de los 241 platos llevaban ajo en el nombre. engine2 enseña el aliño completo en el nombre (el motor viejo lo escondía en el título) y no tenía ninguna regla de aliño. Medido en `aded1ae` (2 perfiles × 100 semillas, con y sin cocinar en cantidad, 400 semanas): el ajillo salía 3,15 veces por semana de media (más de 2 en 272 semanas, hasta 7), 245 días tenían el mismo aliño en la comida y en la cena, y el 39,6 % de las comidas llevaba ajo en el nombre.

Decisión
1. Nombre visible (`src/engine2/dishes/alinosD105.js`). Se quitan del nombre los 4 aliños con ajo. En gambas y conejo, «<método> con ajo, perejil y guindilla» pasa a «al ajillo». Los otros 6 aliños siguen en el nombre, y las formas cortas que ya existían («Pasta integral al ajillo…», «Lentejas con pimentón…») no cambian. Cambian 87 nombres; los platos con ajo en el nombre pasan de 98 a 18. Dos cenas que solo se distinguían por el aliño quedan con el mismo nombre y cuentan como el mismo plato (D-099, 3.d).
2. Se aplica sobre el catálogo al materializar el plan y al pedir una alternativa, como los ajustes de D-099: `scripts/phaseB2/output/dishes.json` no se modifica y su sha256 de D-028 se mantiene. Los nombres guardados de la semana anterior pasan por la misma función, para que ningún plato se repita justo la semana del cambio. Los planes ya guardados conservan sus nombres hasta su próximo cambio de semana.
3. Las intolerancias (D-103) y SIBO (D-104) no cambian: el filtro del catálogo (`filtrarCatalogo`) lee el nombre original y el plato compuesto antes de aplicar los nombres visibles, y la preparación, la receta y la compra siguen diciendo cómo se aliña cada plato. Con intolerancia al picante no sale ningún ajillo (`src/plan/tests/alinosApp.test.js`).
4. Reglas de aliño, en el menú de la semana (`runWalk.js`) y en las alternativas (`alternativa.js`), después de la proteína separada: el mismo aliño no sale en la comida y la cena del mismo día, y el ajillo sale como mucho 2 veces por semana (`TOPE_AJILLO_SEMANA`), contando el ancla. Filtro con vuelta atrás: si dejara el hueco sin candidatos, no se aplica y la evidencia lo dice. El aliño es el campo S de la tupla; los platos libres no tienen, salvo el pollo al ajillo.
5. Test de D-100 «las cantidades del texto coinciden con las de la compra». Solo miraba la semana 41 y pasaba por la selección de esa semana: en `aded1ae`, en las semanas 40 a 49, da un 95,4 %, por debajo de su 97 %. Los descuadres son ingredientes que el texto nombra sin gramos (hamburguesas, huevos rellenos, sopa de miso), no cantidades distintas. Pasa a medir las semanas 40 a 49 y solo donde el texto da la cantidad, con el mismo 97 % (100 % sin este cambio, 99,9 % con él).

Resultado medido
En las mismas 400 semanas: ajillo 1,82 veces por semana de media y nunca más de 2; ningún día con el mismo aliño en comida y cena; el 4,4 % de las comidas con ajo en el nombre; la regla no tuvo que relajarse en ningún hueco. Fijado por `src/engine2/tests/reglasD105.test.js`.

Pendiente
- Textos de platos libres que nombran ingredientes sin gramos (punto 5).
- Si se quiere, cambiar el aliño de los platos donde el ajillo no pega (sardinas, huevos, pavo…): toca la tupla de identidad (`comboIdentityKey`) y las anotaciones del cuaderno, y necesita su propio asiento.

Estado resultante
Menos ajo en los nombres y en la semana; el aliño no se repite en el mismo día.

## D-106 — [2026-10-12] Días con la cena repetida y sin comida

Decide: Javi. HEAD: `1e7b8cc`.

Contexto
Algunos días del plan salían con la misma cena dos veces y sin comida: 5 de 210 días en un perfil omnívoro y 27 de 210 con un catálogo vegetariano. Pasaba ya en main (`a499f68`). Causa: el motor viejo etiqueta a veces «Cena» la comida del día (platos de ficha libre) y engine2App buscaba la comida por esa etiqueta, así que ponía la cena de engine2 en los dos huecos.

Decisión
1. engine2App coloca la comida y la cena por su posición en el día (la primera y la última comida principal), no por la etiqueta, y les pone la etiqueta correcta. Con una sola comida principal (2 comidas al día), esa es la comida.
2. Las alternativas también llevan la etiqueta del momento que sustituyen.
3. Test: cada día lleva una comida y una cena, distintas, con 2, 3, 4 y 5 comidas al día.

Estado resultante
0 días con la cena repetida en 210 (omnívoro y vegetariano). Los planes ya guardados con el fallo se corrigen al generar la semana siguiente.

## D-107 — [2026-10-12] Dieta vegetariana y vegana

Decide: Javi. HEAD: `65ef49a`.

Contexto
Con el catálogo de 241 platos, un vegetariano tenía 38 posibles y cenaba huevo las siete noches; un vegano tenía 15, todos legumbre de comida, y ninguna cena (la regla es no cenar legumbre). Javi decidió: platos nuevos solo para vegetarianos y veganos por ahora; tofu, tempeh y seitán no cuentan como legumbre; huevo como mucho una vez al día y en tres cenas por semana para vegetarianos; y hacerlo todo de una vez (cenas, comidas, desayunos y tentempiés).

Decisión
1. Perfil: «Tipo de dieta» (omnívora, vegetariana o vegana), guardado con las preferencias. Con dieta vegana, aviso de vitamina B12 y de batido de proteína vegetal; con vegana y sin soja o sin legumbres, aviso de que habrá platos repetidos.
2. `src/engine2/nutrientes/dietas.js`: qué es de origen animal (carne, pescado, marisco, huevo, lácteo, miel) y qué se adapta, solo lo secundario: caldo de pollo → caldo de verduras, dashi → caldo de kombu, salsa de pescado → salsa de soja; en vegana, además, leche → bebida de soja, yogur → yogur de soja, miel → sirope de arce, mayonesa y alioli veganos, nata y bechamel vegetales, «queso rallado al gusto» → levadura nutricional. La proteína principal no se cambia nunca. Lo que sigue llevando algo que la dieta no come no se ofrece, en comidas, cenas, desayunos, tentempiés y alternativas.
3. 43 platos nuevos redactados por Claude (`src/data/PLATOS_DIETA.js`, con la forma de los freeform; `dishes.json` no se toca): 32 veganos (tofu, tempeh, seitán, soja texturizada y una hamburguesa de lentejas solo de comida), de ellos 26 de cena; y 11 vegetarianos con requesón, queso fresco, mozzarella o feta. Más 8 desayunos y 4 tentempiés veganos. Solo entran en el catálogo de perfiles vegetarianos o veganos: los menús de los omnívoros no cambian. Cada plato declara su verdura (para las reglas de variedad de engine2).
4. Desayunos: con dieta vegana se usan siempre los propios (los del motor viejo, aunque se adapten, se quedan cortos de proteína); con vegetariana, primero los del motor viejo y los propios si faltan.
5. Huevo en vegetariana: como mucho una vez al día (comida, cena y desayuno o tentempié) y en tres cenas por semana, en el menú (`runWalk`), en las alternativas y en los desayunos.
6. Medidor y raciones: tofu sedoso, tempeh, seitán, soja texturizada, requesón, queso fresco tipo Burgos 0 %, yogur de soja y levadura nutricional, de BEDCA cuando lo tiene y de etiqueta típica cuando no (marcado).
7. Si engine2 se queda sin platos con dieta, no se usa el motor viejo (no conoce las dietas y serviría carne): se reintenta dejando que vuelva algún plato de la semana anterior; después, repitiendo platos en la semana (hasta 2 veces, nunca el mismo día); y, como último recurso (vegana, celíaca y sin soja), dejando platos de comida en la cena, legumbre incluida. El plan lo anota en `motorAviso`. Si una alternativa no encuentra plato seguro, el plato no cambia y la app lo dice.
8. Alternativas de desayuno y tentempié con dieta o intolerancias: las elige la app con el mismo control (era lo pendiente de D-103).
9. La comprobación de intolerancias se hace sobre la comida ya adaptada (como la ve el usuario); con SIBO y gluten o lactosa ya no se quitan platos cuya versión adaptada es sin gluten o sin lactosa.
10. Visor: `scripts/visor/visorDietas.mjs` genera diez semanas de cada dieta y la hoja de platos nuevos.

Resultado medido (20 semanas seguidas, 3 perfiles por dieta)
Siempre engine2; ninguna comida con algo que la dieta no come; ningún plato repetido en la semana; calorías de la semana a ±4,3 % como mucho; comidas y cenas siempre por encima de la proteína mínima (0,3 g/kg); huevo nunca dos veces el mismo día y como mucho 2 cenas de huevo por semana.

Pendiente
- Con muy pocas calorías (unas 1.400 kcal), 4 de los 8 desayunos veganos quedan en 11–17 g de proteína frente a 18 g; los de tofu sí llegan. Tomar el batido por la mañana lo cubre.
- Revisión de Javi de los platos nuevos en el visor.

Estado resultante
Un vegetariano o un vegano reciben una semana completa de engine2, variada y ajustada a sus calorías, sin nada de origen animal que su dieta no come.

## D-108 — [2026-10-12] Textos propios de engine2, verdura decidida por engine2 y recetas del ancla

Decide: Javi. HEAD: `96f286b`.

Contexto
Los platos compuestos (los 178 de proteína + hidrato + verdura + aliño) los escribía el motor viejo con plantillas y la app reescribía después sus números. Revisadas tres semanas: «Patata (260g g)» y «Quinoa (130g g seco)» en 16 platos, concordancias rotas («Ternera magra salteado», «Garbanzos estofadas», «Huevos revuelto», «el patata»), cenas sin hidrato que empezaban con «  · », textos sin sentido («Huevos en conserva encima», «Salmón: escurre y reserva»). En los días del ancla, la nota decía «Usa el pavo que cocinaste el domingo» y la receta lo horneaba otra vez en crudo, y no se decía cuánto cocinar. En los desayunos del motor viejo, cantidades dobles («200g yogur griego 0% (125g)») y acompañamientos repetidos («Nueces o almendras (15g) | Nueces (15g)», pan integral añadido a una tostada de centeno).
La verdura era «fija» en las raciones (D-100) y su gramaje venía de la tabla del motor viejo: base × escala de la estrategia, con tope por verdura. Medido en 10 semanas por perfil: con un hombre de 74 kg que mantiene, el 83 % de las verduras salían en el tope (calabacín 300 g, brócoli 250 g); cada verdura salía siempre con el mismo gramaje; y nada se decía en medidas de casa.

Decisión
1. engine2 escribe los platos compuestos (`src/plan/textos/compuestos.js`): título (el nombre visible), preparación, compra y receta, con sus propias tablas de proteínas, hidratos, verduras y aliños, concordancia de género y número, y las cantidades que deciden las raciones (sin reescribir un texto viejo). Los platos libres y los de dietas conservan su texto redactado. Las comidas y cenas ya no pasan por el motor viejo; de él quedan la estructura de la semana, los desayunos, los tentempiés y el día libre.
2. La verdura la decide engine2: cada una tiene un rango de ración en crudo (brócoli, judías y espinacas con poco margen, unos 150–200 g; calabacín y berenjena 150–300 g), se ajusta a la persona con la raíz de sus calorías frente a 2200 (crece despacio, sin ir siempre al tope) y se escribe en medidas de casa («1 calabacín mediano (220 g)», «4 puñados de espinacas (155 g)»). En una crema la verdura es el plato (×1,5); la segunda verdura, el 60 %. Medido: el tope pasa del 83 % al 14 % (hombre de 74 kg) y al 30 % en un hombre de 90 kg que gana masa; las mujeres de 60 y 68 kg nunca llegan al tope.
3. Ancla: el día de cocinar de más, la receta dice cuánto hacer en total y cuánto guardar para cada día («Cocina de una vez 255 g de pavo: 130 g para hoy y 125 g para el jueves»), con los gramos de esos días. El día de aprovechar, la receta dice usar lo cocinado y calentarlo, sin cocinarlo en crudo, y la compra lo marca «del miércoles». Peso en crudo, como se compra. En los platos libres, un paso al principio de la receta dice lo mismo. Las notas del ancla conciertan («Aprovecha la quinoa que cociste…»).
4. Nombres visibles: el participio concierta con la proteína («Ternera magra salteada», «Huevos revueltos», «Garbanzos guisados con pimientos»), en la misma capa que D-105; `dishes.json` no se toca.
5. Desayunos y tentempiés del motor viejo: fuera las cantidades dobles. Un acompañamiento que la comida ya tiene (pan, fruta, frutos secos) no se repite: se amplía el que había.
6. Tests: los 178 platos sin defectos y medibles; verdura dentro de su rango y creciendo con la persona; mismas cantidades en texto y compra; misma semilla, mismo texto; ancla con cuánto hacer y sin cocinar en crudo lo ya cocinado; desayunos sin dobles ni repetidos; nombres concordados e idempotentes. Siguen pasando intolerancias, SIBO, dietas, alternativas y raciones (±5 %).

Pendiente
Cuando se cocina el domingo de la semana anterior, el plan de esa semana no dice cuánto cocinar para la siguiente: lo resolverá el ciclo semanal (ver el plan de la semana siguiente desde el sábado). Los desayunos y tentempiés siguen siendo del motor viejo (punto 2 del mapa).

Estado resultante
Comidas y cenas con textos propios de engine2, verdura a la medida de cada persona y recetas coherentes con cocinar en cantidad.

## D-109 — [2026-10-12] Vegana sin gluten y sin soja o legumbres: cenas sencillas antes que platos de comida a la cena

Decide: Javi. HEAD: `14a3d89`.

Contexto
Con dieta vegana y algunas intolerancias juntas no queda ninguna cena con proteína. Medido: vegana + gluten + soja deja 12 comidas y 1 cena (un curry de garbanzos, que no puede ir a la cena); el último intento de D-107 dejaba entonces cenar platos de comida, y salían siete cenas de garbanzos, lentejas y alubias. Vegana + gluten + legumbres no deja ningún plato (el tofu y el tempeh cuentan como soja y como legumbre para la intolerancia), engine2 fallaba y el motor viejo servía pollo, ternera, atún, gambas y huevo.

Decisión
1. Javi: «Cenas más cortas aunque se repita, yo creo que es más real». El último intento ya no lleva platos de comida a la cena.
2. Cuatro platos veganos de reserva (`reserva: true` en `PLATOS_DIETA.js`): quinoa salteada con calabacín y zanahoria; crema de calabacín y espinacas con quinoa; patata asada rellena de espinacas y tomate; bol de quinoa con berenjena y pimiento. Llevan semillas de calabaza y levadura nutricional. No llevan gluten, soja, legumbres, frutos secos, ajo ni cebolla, así que sirven con cualquier intolerancia de la app, SIBO incluido. Son de comida y de cena.
3. Solo entran en el último intento de `generarPlan`, después de repetir platos de la semana anterior y dentro de la semana. Con platos de sobra no aparecen nunca. El plan lo dice en `motorAviso` («cenas más cortas y repetidas»).
4. Tests: siete combinaciones de dieta e intolerancias, tres semanas cada una, siempre con engine2. Ninguna comida lleva algo que la persona no come y ninguna cena es un plato que solo es de comida. Los platos de reserva no salen cuando hay platos de sobra, y valen para las once intolerancias a la vez.

Medido
Vegana + gluten + soja, vegana + gluten + legumbres y vegana con gluten, soja, legumbres, frutos secos y SIBO: siempre engine2, sin nada que no come. Comidas y cenas de 22 a 46 g de proteína.

Pendiente
- Estas personas se quedan sin desayuno, y a veces sin tentempié: ningún desayuno vegano es a la vez sin gluten, sin soja y sin legumbres. Por eso la semana queda entre un 6 % y un 11 % por debajo de sus calorías. Se resuelve con el punto 2 del mapa (desayunos y tentempiés de engine2).
- Las alternativas de esa semana no usan los platos de reserva: si no hay otro plato seguro, el plato no cambia y la app lo dice.

Estado resultante
A una persona vegana ya no le llega carne del motor viejo por tener muchas intolerancias. Cuando no le quedan cenas, cena platos sencillos de verdura y quinoa, que se repiten.

## D-110 — [2026-10-12] Desayunos y tentempiés hechos por engine2, para todos

Decide: Javi. HEAD: `3d4a450` (D-109).

Contexto
Desayunos y tentempiés los ponía el motor viejo: 20 desayunos elegidos con su puntuación y 4 tentempiés que se alternaban siempre igual. Medido en 10 semanas (hombre de 74 kg, 5 comidas): «Fruta con frutos secos» y «Merienda proteica» 40 veces cada uno, «Yogur con fruta» y «Fruta con proteína» 30. La tostada de salmón salía en 11 o 12 de 70 desayunos, y entre 28 y 35 desayunos por perfil se repetían de una semana a la siguiente. Con intolerancia a la lactosa, el yogur pasaba a ser un vaso de bebida vegetal y 80 huecos de 10 semanas se quedaban vacíos. Con dieta vegana a 1400 kcal, 30 de 70 desayunos no llegaban a la proteína mínima.

Decisión
1. Javi: rutina, no variedad diaria. Entre semana hay dos desayunos de diario que se alternan (lunes, miércoles y viernes el primero; martes y jueves el segundo) y uno distinto el fin de semana. Hay dos tentempiés de media mañana y dos de merienda, que se alternan todos los días. Todo cambia de una semana a la siguiente.
2. Catálogo propio (`src/data/DESAYUNOS.js`):
   - 19 de los 20 desayunos del motor viejo, con texto fijo. Queda fuera «Yogur con semillas y fruta», casi igual que la macedonia y el bol de chía.
   - 15 desayunos nuevos: 9 para todos y 6 solo para vegetarianos y veganos, entre ellos 3 sin gluten, soja ni legumbres para D-109 y 3 de tofu.
   - Los 8 desayunos veganos de D-107.
   - Los 4 tentempiés del motor viejo, 10 nuevos y los 4 veganos de D-107.
   - Cada uno lleva una ficha: si es rápido (10 minutos o menos), si es de fin de semana, si se puede llevar fuera de casa y su base (yogur, tostada, huevo…).
   - Lo redactó Claude y queda pendiente de la revisión de Javi en el visor.
3. engine2 elige (`src/engine2/desayunos/elegirDesayunos.js`) sin puntuar, con una escalera de filtros por hueco. Gana el primer escalón con candidatos y, dentro de él, desempata el RNG sembrado (`::desayunos`). Cada elección anota su causa y su escalón. Los filtros son:
   - Entre semana, solo desayunos rápidos.
   - El fin de semana, un desayuno de fin de semana; con «poco tiempo para cocinar», también rápido.
   - Primero los desayunos con proteína que las raciones pueden subir: huevo, tofu, embutido, pescado, yogur griego, queso fresco.
   - Bases distintas entre los dos desayunos de diario, y entre los tentempiés y el desayuno.
   - A media mañana, algo que se pueda llevar.
   - Nada de la semana anterior. Es lo primero que se relaja: antes que la proteína.
4. La app prepara el catálogo para cada perfil (`src/plan/desayunosApp.js`): lo adapta a su dieta, a SIBO y a la lactosa, y quita lo que no puede comer (intolerancias, dieta, alimentos eliminados). Las alternativas de desayuno y tentempié salen del mismo catálogo para todos los perfiles; ya no se usa el motor viejo.
5. Lactosa: la leche, el yogur, el kéfir y el queso fresco pasan a su versión sin lactosa (`src/engine2/nutrientes/lactosa.js`). Solo afecta a desayunos y tentempiés.
6. Huevo (Javi): sin regla para omnívoros. Para vegetarianos sigue el tope de una vez entre comida y cena (y 3 cenas de huevo a la semana). El desayuno o el tentempié pueden llevar huevo además, así que hay días con huevo dos veces, pero ninguna regla obliga a ello.
7. Pan sin gluten: con celiaquía o SIBO, cuando a una comida le falta energía y el pan integral está vetado, las raciones añaden pan sin gluten. Antes no se añadía nada y la semana de un celíaco quedaba hasta un 6–10 % por debajo de sus calorías.
8. Medidor: kéfir (BEDCA), bebida de arroz, tortitas de arroz y pan sin gluten (etiqueta típica). El pavo en lonchas y el jamón cocido se leen como fiambre. «Yogur griego sin lactosa» se mide como yogur griego.
9. La semana guarda sus desayunos (`desayunosSemana`) y `platosRecientesPara` los devuelve con los platos, para que la semana siguiente los cambie.
10. Visor: `scripts/visor/visorDesayunos.mjs` (seis perfiles, cuatro semanas y el catálogo con su ficha).

Medido (10 semanas por perfil; antes → después)

| Perfil | Desayunos bajos de proteína | Desayunos distintos | Repetidos de la semana anterior | Calorías de la semana |
|---|---|---|---|---|
| Mujer 1600 kcal | 0 → 0 | 14 → 17 | 29 → 0 | −2,7…+0,9 → −2,4…+3,6 % |
| Hombre 2400 kcal | 0 → 0 | 14 → 19 | 29 → 0 | −2,9…−0,2 → −2,6…−0,4 % |
| Hombre 3400 kcal | 0 → 0 | 12 → 18 | 35 → 0 | −2,2…−1,1 → −3,0…−0,8 % |
| Vegana 1400 kcal | 30 → 0 | 7 → 6 | 63 → 0 | +1,7…+6,9 → +1,4…+8,2 % |
| Vegetariana 2000 kcal | 0 → 0 | 12 → 17 | 28 → 0 | −1,7…+0,8 → −2,5…+0,9 % |
| Sin lactosa 2000 kcal | 0 → 0 (80 huecos vacíos → 0) | 2 → 20 | 18 → 0 | −3,2…−1,2 → −2,3…+0,1 % |
| Celíaco 2400 kcal | 0 → 0 | 9 → 10 | 28 → 0 | −6,4…−2,5 → −2,8…−0,6 % |

Tests: `src/plan/tests/desayunos.test.js` (catálogo medible; lactosa idempotente; rutina; cambio semanal; poco tiempo; misma semilla y causas; once intolerancias y alimentos eliminados sin huecos vacíos; proteína del desayuno en seis perfiles; pan sin gluten; huevo en vegetarianos; alternativas para todos). Se actualizaron los tests que esperaban lo anterior: los desayunos no tenían alternativa de engine2 sin dieta, los platos recientes no incluían desayunos y el huevo en vegetarianos era una vez al día contando el desayuno.

Pendiente
- Revisión de Javi del catálogo en el visor.
- Vegana a 1400 kcal: la semana sale hasta un 8 % por encima. Los desayunos de tofu no bajan de unas 360 kcal porque las raciones suben la proteína primero. Antes ya llegaba al 6,9 %.
- Con la rutina, un vegetariano puede tener el mismo día un desayuno de huevo y una comida de huevo (3 + 5 huevos). Lo permite la decisión de Javi; si se quiere, se puede limitar el total de huevos del día.
- Vegana: con la proteína por delante de la variedad salen 6 desayunos distintos en 10 semanas (los de tofu).

Estado resultante
Todos los perfiles tienen desayunos y tentempiés de engine2 con rutina semanal, que cambian cada semana, respetan intolerancias y dietas y llegan a la proteína del desayuno. El motor viejo queda solo para la estructura de la semana, el día libre y la estrategia.

## D-111 — [2026-10-13] Como mucho 3 huevos por comida y 4 al día

Decide: Javi («ninguna persona en el mundo va a tomarse 5 huevos en un día»). HEAD: `94ad3ef`.

Contexto
Las raciones subían el huevo hasta 5 unidades por comida para llegar a la proteína (rango de 1 a 5). Medido en 10 semanas, con huevos de cualquier comida: un hombre de 90 kg que gana masa tenía 33 comidas con 4 o 5 huevos y 10 días con 7 u 8 huevos. Un hombre de 74 kg que mantiene tenía 2 días con 8. A un vegetariano podían tocarle 3 huevos en el desayuno y 5 en la comida.

Decisión
1. Raciones (`racionesDia`): como mucho 3 huevos en una comida y 4 en el día. Si varias comidas del día llevan huevo, el tope se reparte: 2 y 2, o 1, 1 y 1. Las claras no cuentan como huevos.
2. Los desayunos de huevo sin otra proteína vuelven a llevar un yogur griego al lado, como en el motor viejo, para llegar a la proteína del desayuno con 2 huevos. Son seis: huevos revueltos con tostada, revuelto de espinacas, tostada con huevo poché, huevos con aguacate, tostada con tortilla francesa y huevos al plato.
3. Sigue la regla de D-110: el huevo puede salir dos veces el mismo día, pero sin pasar de 4 huevos.

Medido
- Ninguna comida pasa de 3 huevos ni ningún día de 4 en los perfiles de mujer de 1600 kcal, hombre de 2400, hombre de 3400 y vegetariana de 2000.
- Los desayunos siguen llegando a la proteína mínima en los siete perfiles de D-110.
- Las calorías de la semana siguen a ±5 %, salvo la vegana de 1400 kcal, que ya estaba en +8,2 %.
- Test nuevo en `desayunos.test.js`.

Estado resultante
El huevo sale en cantidades de casa: 1 a 3 por comida y nunca más de 4 al día.

## D-112 — [2026-11-13] Raciones: lo que la ficha pide por debajo del mínimo se respeta

Decide: Javi (variante B, elegida el 2026-11-12). Implementado en `4a0f8db` (rama `motor/i0-banco-cantidades`).

Contexto
D-100 fija un «rango humano por ingrediente» (`DECISIONS.md:4254`) sin valores; los valores están en `raciones.js` (`RANGO`, `RANGO_UD`, `RANGO_GRUPO`). `ajustarComida` subía al mínimo todo lo que quedaba por debajo. En 21 fichas hay 12 ingredientes por debajo de su mínimo (más los dos aceites, cuyo «por debajo» es la conversión de 5 ml a 4,6 g). Así, el yogur que va de salsa (20 g) se servía a 125 g, ¼ de aguacate a ½, una clara de rebozar a 2, y a 3714 kcal la cancha del ceviche llegaba a 145 g. Se midió también la variante A (el mínimo pasa a ser lo que pide la ficha) y se descartó: el yogur de salsa llegaba a 420 g.

Decisión
1. Si la ficha pide de un ingrediente ajustable menos que el mínimo de su rango, ese ingrediente queda fijo en la cantidad de la ficha: no sube al mínimo ni crece con el objetivo. Su energía cuenta, y el resto del plato se ajusta alrededor.
2. Quedan fuera el aceite, lo que añade engine2 (pan, fruta y frutos secos) y las masas de receta marcadas en la ficha (`masa: true`: crepes de avena y batido de soja), que conservan el comportamiento anterior.
3. Cada ingrediente fijado así deja en el decision log la causa `cantidad_de_la_ficha`, con la cantidad de la ficha y el mínimo.
4. Tests en `minimosFicha.test.js`: 19 fichas a 1434, 2174 y 3714 kcal conservan su cantidad, las dos masas mantienen el comportamiento anterior y la causa queda en el log. Las 19 fichas probadas son las 21 que piden algo por debajo del mínimo menos las 2 masas.

Consecuencia aceptada (Javi)
Los ingredientes fijados por la ficha, incluidos los que dan nombre al plato, no crecen con el objetivo. A más calorías, el plato crece por sus otros ingredientes.

Medido
Banco, 12 perfiles × 8 semanas, `1ca217c` → `4a0f8db`; repetido el 2026-11-13 contra `139b3c1`, con el mismo resultado.
- Cambian 62 de 2688 comidas, todas con el mismo plato.
- Ningún perfil sale de ±5 %. La vegana de 1400 kcal pasa de 3 a 2 semanas fuera.
- La proteína media del día cambia como mucho 0,4 g.
- La energía va a la patata (+900 g) y al pan integral (+240 g).
- Con las masas incluidas habría cambiado como mucho 0,6 g de proteína, en 139 comidas (variante en memoria sobre `1ca217c`; el borrador decía 142, medido sobre una base anterior).

Pendiente
- La masa como unidad. Para conservar la proporción de la receta dentro de ±10 %, la masa tendría que escalar con un solo factor, en pasos del ingrediente más grueso: medio factor en las crepes (1 de sus 2 huevos) y uno entero en el batido (1 plátano). Iría en el grupo proteico si lleva algo proteico, y sin mínimos sueltos por ingrediente. Escalar cada ingrediente con su propio grupo no basta: el huevo/avena de las crepes sale entre 1,12 y 2,27, frente a 2,65 en la ficha.
- El huevo de las crepes. Ya hoy se desvía de la proporción (huevo/avena 1,77 a 1434 kcal, frente a 2,65 en la ficha).
- El batido solo se ha visto a 1400 kcal. En el banco solo aparece en el perfil vegano de 1400 kcal; el caso de 3714 kcal se midió poniéndolo a mano en un día.

Estado resultante
Lo que la ficha pide en poca cantidad (una salsa, un rebozado, un aderezo) se sirve en esa cantidad a cualquier objetivo de calorías. Las dos masas siguen como antes, a la espera de decidir la masa como unidad.

## D-113 — [2026-11-13] SIBO: el aceite aromatizado con ajo sustituye al aceite de cocinar

**Revertida por D-125 (2026-12-17):** con SIBO ya no hay aceite aromatizado con ajo.

Decide: Javi (2026-11-12 y 2026-11-13). Implementado en `33abeae`, `1ca217c` y `5c2e1a9` (rama `motor/i0-banco-cantidades`).

Contexto
Con SIBO, la adaptación quitaba el ajo y añadía al final de la compra «Aceite aromatizado con ajo (opcional)», sin cantidad. El lector, que es el mismo para las raciones y para el medidor, le ponía la cantidad de aceite del texto. En el perfil SIBO del banco, 66 de 224 comidas llevaban así dos aceites, y de ahí venían 21 de las 23 comidas con kcal declaradas distintas de las releídas. La semana salía dentro de ±5 % igualmente, porque el error entraba igual en lo decidido y en lo medido.

Decisión
1. Con SIBO, el aceite aromatizado con ajo sustituye al aceite de cocinar, con su misma cantidad: el AOVE o, si no hay, el de girasol, incluido «Aceite de sésamo o girasol» (pad thai). La compra lleva una sola línea de aceite de cocinar, que se lee como AOVE.
2. Nunca sustituye al aceite de sésamo solo, que es un aliño de sabor propio.
3. El texto del plato nombra el mismo aceite que la compra. Si no hay aceite de cocinar que sustituir, no se añade aceite y el texto dice «aceite» donde la adaptación del ajo escribía el aromatizado (en el catálogo, la fabada).
4. Tests en `src/plan/tests/siboAceite.test.js` (`src/engine2/nutrientes/fodmap.js`).

Medido
Perfil `sibo-2000` del banco, 8 semanas, 224 comidas, `08c05f3` → `1ca217c`; repetido el 2026-11-13.
- Comidas con dos aceites: 66 → 0.
- Aceite releído: 2406 → 1799 g.
- Cambian 74 de 224 comidas, ninguna de plato.
- La energía va al pan sin gluten (+1300 g), la patata (+580 g), el boniato (+330 g), el arroz (+250 g) y la quinoa (+205 g).
- Comidas con kcal declaradas distintas de las releídas: 23 → 2. Las 2 eran el queso en lonchas, que resuelve D-112: en `139b3c1` son 0.
- Semanas fuera de ±5 %: 0 antes y después (desvío de −2,2…−0,3 % a −2,5…0,0 %). Proteína media del día: 103,9 → 105,6 g.
- El pad thai no sale en ninguna de las 2688 comidas del banco: su cambio (`5c2e1a9`) solo está cubierto por el test.

Estado resultante
Una persona con SIBO ve un solo aceite de cocinar por plato, con su cantidad, y el mismo nombre en la receta y en la compra.

## D-114 — [2026-11-13] La sugerencia de la comida libre del sábado no es consumo

Decide: Javi. Implementado en `47705c1` (rama `motor/i0-banco-cantidades`).

Contexto
La comida del sábado es libre y el plato que elige el walk queda solo como sugerencia (D-099.3.i). Aun así, el walk la registraba como consumo, igual que un plato servido (`runWalk.js`, `registerConsumption`): subía el contador del suelo semanal de su familia, vedaba ese suelo el domingo y marcaba el sábado como día con verdura. Medido en 200 semanas por perfil, con los 9 perfiles del banco que comen pescado:
- Los 0,64 días sin verdura por semana eran todos sábados: con la sugerencia cubriendo la verdura, la cena ya no se dirigía a un plato con verdura.
- Cuando la sugerencia era de pescado (578 de 1800 semanas) se servían 4,57 pescados, frente a 5,06 en el resto, y en 2 semanas el suelo de 3 se cumplió con 2 servidos.

Decisión
1. La sugerencia de la comida libre no es consumo: no sube los contadores de los suelos semanales (ni activa su veda) y no marca la verdura del día ni su identidad (paso 5).
2. El paso 4 no la dirige: se elige entre los candidatos que dejan los filtros y las preferencias, sin nivel de verdura ni de suelo.
3. Sigue contando para no repetir plato en la semana ni en la siguiente, y para el tope y la separación por proteína principal (D-099.3.d y e).
4. El hueco es la comida del día con `fixedRole: "libre"`, el mismo criterio con el que `materializePlan.js` la marca `libre`. La evidencia del hueco lo dice en el decision log.
5. Test en `src/engine2/walk/tests/runWalk.sugerencia.test.js`: 3 de sus 6 casos fallaban antes del cambio.

Medido
200 semanas por perfil, antes → después. El motor con el cambio da los mismos menús que la variante medida en memoria antes de implementarla (2400 semanas idénticas).
- Días sin verdura por semana: 0,64 → 0,00 en los 9 perfiles con pescado; 0,64 → 0,13 sin pescado ni marisco; 0,04 → 0,00 en la vegetariana; 0,17 → 0,00 en la vegana.
- Pescado servido por semana: 4,91 → 4,94 (dentro del ruido). Semanas con menos de 3 servidos: 2 de 1800 → 0.
- Con la sugerencia de pescado se sirven 4,83, frente a 4,99 en el resto.
- Calorías y proteína: sin cambios (132,6 g de proteína al día; semanas fuera de ±5 %, 10 → 4 de 1800).
- Reglas de D-099.3 y restricciones: 0 infracciones antes y después.
- Línea base del banco regenerada en el mismo commit.

Pendiente
- En el perfil sin pescado ni marisco quedan 0,13 días sin verdura por semana.
- El cambio hizo que un test de dietas sacara un plato cuyo texto ya no cuadraba con la compra (ñoquis con espinacas y requesón). Se corrigió aparte, en la ficha del plato (`fe1367e`).

Estado resultante
Lo que el usuario no come no cuenta: los suelos de pescado y legumbre y la verdura diaria se cumplen con platos servidos.

Ampliación — [2026-11-14] La preferencia B no mira la sugerencia
Decide: Javi. Implementado en `b5a5723` (rama `motor/i0-banco-cantidades`).
1. La sugerencia tampoco cuenta como comida anterior para la preferencia B (no tres comidas seguidas con el mismo `tempFeel`, `runWalk.js:512-534`). Si la comida de ayer o de anteayer es la sugerencia, no hay racha de dos comidas servidas: B no se aplica y la evidencia del hueco lo dice.
2. Solo afecta a la comida del domingo. La cena del sábado se sirve y B la sigue mirando.
3. Test en `src/engine2/walk/tests/runWalk.preferenciaB.test.js`: el caso del domingo fallaba antes del cambio. Línea base del banco regenerada en el mismo commit.
Medido: 200 semanas por perfil, antes → después, en los 9 perfiles con pescado (`scripts/banco/medicion/compararPreferenciaB.mjs` sobre dos salidas de `medirDiseno.mjs`). Cambian los menús de 1698 de 1800 semanas: al cambiar el domingo cambia el azar de los huecos siguientes y la semana siguiente.
- Comida del domingo: «caliente» 995 → 1156, «frío» 299 → 189 y «muy caliente» 443 → 345, de 1800 (el resto son platos cuya sensación térmica el script no lee: 63 → 110). Antes B le quitaba sobre todo lo «caliente», que es lo más frecuente en la comida; ahora el domingo queda como los demás días.
- Pescado servido por semana: 4,38 → 4,40. Legumbre: 1,15 → 1,13. Proteína media del día: 131,9 → 132,0 g.
- Reglas de D-099.3, familia en días seguidos y restricciones: 0 infracciones antes y después.
Pendiente: la preferencia A (no repetir el tipo de plato de ayer, `runWalk.js:497-510`) sigue mirando la sugerencia como comida anterior.

## D-115 — [2026-11-13] No repetir familia proteica en días seguidos

Decide: Javi. Implementado en `e2eaf89` (regla), `c22367a` (red de seguridad) y `12c3aff` (alternativas), rama `motor/i0-banco-cantidades`.

Contexto
D-099.3.e separa por proteína principal, que es la especie: la misma no sale el mismo día ni en días seguidos. No impide encadenar especies de una misma familia (merluza, atún, gambas). Medido en 200 semanas por perfil, con los 9 perfiles del banco que comen pescado: 4,94 pescados por semana, rachas de hasta 7 días seguidos con pescado y 2,33 repeticiones de familia en días seguidos por semana. El azar puro sobre el catálogo da 4,11 pescados; el tope y la separación por especie lo suben a 4,84, porque el pescado tiene muchas especies y el ave solo dos.

Decisión
Se extiende D-099.3.e, que queda como está.
1. Una familia proteica que ya sale el día anterior o el siguiente no se repite. Familia es el `proteinType` del plato; pescado y marisco cuentan como una sola (`familiaProteica`, `src/engine2/dishes/bases.js`).
2. Solo dietas omnívoras. En vegetariana y vegana casi todo es «vegetal» y la regla no es aplicable.
3. Es un filtro con vuelta atrás, después de la separación por proteína: si dejaría el hueco sin candidatos, no se aplica y la evidencia del hueco lo dice.
4. No mira la comida y la cena del mismo día.
5. La sugerencia de la comida libre ni se filtra ni cuenta como vecina (D-114).
6. Los dos platos del ancla no pasan por el filtro: los coloca `expandWeekArc.js` antes del walk. Pueden ser de la misma familia en días seguidos, como en D-099.3.e, y cuentan como vecinos para los demás huecos.
7. Red de seguridad. El filtro mira un hueco cada vez y, en un catálogo muy corto, puede gastar antes los platos que valían para un hueco posterior y dejarlo sin ninguno. Si el walk falla por eso y el filtro había descartado algún candidato, se repite la semana entera sin el filtro (misma semilla) antes de dar el fallo por bueno, y queda en el decision log con la causa `familia_dias_seguidos_retirada`. Es un envoltorio de `runWalk`; si tampoco así hay platos, el fallo sigue como antes.
8. Alternativas. `elegirAlternativa` aplica la misma regla, con las causas `alternativa_familia_dias_seguidos` y `alternativa_familia_dias_seguidos_sin_aplicar`. No se aplica cuando el plato que se quita era del ancla: manda el aprovechamiento.
9. Tests: `src/engine2/walk/tests/runWalk.familia.test.js` (regla y red de seguridad) y `src/engine2/walk/tests/alternativa.test.js`.

Medido
200 semanas por perfil, antes → después, en los 9 perfiles con pescado. El motor con la regla da los mismos menús que la variante medida en memoria antes de implementarla (2400 semanas idénticas).
- Pescado servido por semana: 4,94 → 4,38. Semanas con 5 o más: 66 % → 42 %.
- Racha máxima de días seguidos con pescado: 7 → 2.
- Repeticiones de familia en días seguidos: 2,33 → 0,08 por semana; las que quedan son pares del ancla.
- Huecos donde no se aplica por falta de candidatos: 3 de 23.010. En el perfil sin pescado ni marisco, 248 de 2.600 (9,5 %).
- Misma familia en la comida y la cena de un día: 0,51 → 0,76 por semana (la regla no lo mira).
- Proteína media del día: 132,6 → 131,9 g. Reglas de D-099.3 y restricciones: 0 infracciones.
- Red de seguridad: no se activa en ninguna de las 2400 semanas del banco, ni en 540 semanas de 9 perfiles omnívoros con varias intolerancias (el más corto, 38 comidas y 53 cenas). Se activa en el caso «lactosa + gluten» de `scripts/phaseP2c`, que deja 18 platos para 14 huecos por una vía que la app no usa.
- Semanas fuera de ±5 % de calorías: 4 → 12 de 1800. Son `omni-2600-3comidas` (1 → 7), `omni-3714` (1 → 4) y el perfil con ancla (0 → 1); `omni-1434` baja de 2 a 0. No es un desplazamiento: el desvío medio de los dos primeros no cambia (−2,35 → −2,31 % y −2,50 → −2,56 %) y las semanas por debajo de −4 % son las mismas (14 → 14 y 14 → 15). Esos dos perfiles ya están un 2,4 % por debajo de su objetivo, con las raciones en el techo, y el −5 % cae en la cola de su reparto. La línea anterior a D-114 tenía 6 y 3 semanas fuera en esos mismos perfiles.
- Línea base del banco regenerada en `e2eaf89`; la red de seguridad y las alternativas no la cambian.

Pendiente
- Ampliar la regla al mismo día (comida y cena de distinta familia): medido, sin implementar. Deja el pescado en 3,87 por semana, con el 82 % de las semanas en 4, y sube los huecos sin candidato (41 de 2.600 con SIBO, 478 sin pescado ni marisco).
- Los perfiles de 2600 y 3714 kcal quedan un 2,4 % por debajo de su objetivo de media: es anterior a esta regla.

Estado resultante
Un omnívoro no come la misma familia de proteína dos días seguidos, salvo los dos platos del ancla, ni en el menú ni al pedir una alternativa.

## D-116 — [2026-11-15] La legumbre compuesta no va como plato único: primero y segundo

Decide: Javi. Implementado entre el 2026-11-15 y el 2026-11-22. Motor (`src/engine2`): `db4ded5`, `006f3a0`, `de0041a`, `d6b44de`, `2b49d3e`, `ff2fa23` y `13c1a70`. App (`src/plan`): `11b3de4` y `3191a32` a `bf7cde7`. Después: `6b07fb9`, `b9f4de9`, `85854cc`, `0820950`, `3dcd939`, `e3a3653`, `9f708e5` y `10a823d`. Medido en memoria antes de implementar (`scripts/banco/medicion/estructura-comida.md`), sobre `b5a5723`.

Contexto
Javi lo dijo en octubre y no quedó escrito: las lentejas o una sopa pueden ir de primero con pollo de segundo, pero no como plato único. Hoy la legumbre sale 1,27 veces por semana, siempre como plato único, con el 78 % de la proteína de su comida de mediana; 1921 de 2027 comidas de legumbre quedan por debajo del 95 %. La legumbre es un ingrediente «energético» en las raciones (`raciones.js:115`) y el plato no tiene nada proteico que subir. El plato único completo (legumbre con cereal o con proteína dentro) se descartó: el cereal baja la proteína y solo 5 de los 18 platos de legumbre llevan proteína. (Cifras de 200 semanas por perfil en los 8 perfiles omnívoros sin SIBO.)

Decisión
1. Un plato compuesto de legumbre (legumbre con verdura) no se sirve solo: va de primero, con un segundo de proteína con verdura en la misma comida. Vale para todas las legumbres compuestas, no solo para las lentejas.
2. El segundo es un plato compuesto de proteína con verdura, sin cereal, de ave o de carne: ni pescado ni marisco, ni huevo. Sale de los platos que el catálogo marca como de cena (hoy, 23 sin pescado ni huevo).
3. El segundo se come: cuenta para no repetir plato (D-099.3.d), para el tope y la separación por especie (D-099.3.e), para la familia en días seguidos (D-115) y para la verdura del día y el suelo de pescado (D-024). Pasa por esos filtros con la misma vuelta atrás. El paso 4 no lo dirige.
4. Si ningún segundo disponible cumple el tope de 2 por especie, ese día la legumbre va como plato único, y el decision log lo dice (`segundo_sin_tope_plato_unico`).
5. Red de seguridad. Si la semana termina con alguna infracción de D-099.3 (plato repetido en la semana o de la anterior, una especie más de 2 veces, el mismo día o en días seguidos salvo los platos del ancla, legumbre en la cena), se repite el walk entero sin segundos, con la misma semilla. Los días de legumbre de D-117 se mantienen y la legumbre va como plato único. Queda en el log con la causa `segundos_retirados_d099` y la lista de infracciones. Se mira sobre los platos servidos, con los segundos dentro y sin la sugerencia del sábado.
   Implementación (Javi, 2026-11-15): la semana solo se repite si tenía algún segundo; si termina con una infracción sin segundos que retirar (no los tenía, o ya se retiraron), no se repite y queda en el log con la causa `infraccion_d099_sin_segundos`. Cada intento pasa antes por la red de D-115.7: la repetición sin segundos vuelve a empezar con el filtro de familia, y como mucho hay 4 walks por semana.
   Red del pool vacío (Javi, 2026-11-15): si el intento con segundos deja el walk sin platos para un hueco y llegó a colocar algún segundo, la semana se repite entera sin segundos, con la misma semilla, antes de dar el fallo por bueno (y de que la app caiga al motor viejo); queda en el log con la causa `segundos_retirados_pool_vacio`. Si tampoco sin segundos hay platos, falla como antes. No se suma a la repetición por D-099.3: el máximo sigue en 4 walks por semana.
   Modificado (Javi, 2026-11-15; implementado en `ff2fa23`): en los dos casos (infracción de D-099.3 y pool vacío) la semana se repite con la regla de D-116 y D-117 apagada del todo: sin días de legumbre sorteados, sin segundos y con el paso 4 de D-024 como antes. Sustituye a «sin segundos, con los días sorteados», que dejaba la legumbre como plato único los días sorteados. Motivo: la regla nueva no debe dejar la proteína peor que hoy. Medido en 200 semanas por perfil, por la entrada de la app (`scripts/banco/medicion/estructura-comida-final/variantes-red.md`), comidas y cenas cortas de proteína por semana, hoy / sin segundos con días sorteados / regla apagada: sin pescado ni marisco (banco) 4,29 / 3,64 / 3,15; gluten y sin pescado ni marisco (sintético) 4,03 / 4,71 / 3,92; lactosa, gluten y sin pescado ni marisco (sintético) 4,22 / 5,01 / 4,18. Infracciones de D-099.3 en esos perfiles: 0 / 0 / 2, 28 / 2 / 25 y 28 / 2 / 28. Causas: `regla_legumbre_retirada_d099` y `regla_legumbre_retirada_pool_vacio` (sustituyen a `segundos_retirados_d099` y `segundos_retirados_pool_vacio`); si la semana repetida sigue incumpliendo, `infraccion_d099_regla_retirada`. Como mucho 4 walks por semana.
   Red del pool vacío sin segundos (Javi, 2026-11-16; implementado en `13c1a70`): si el walk con la regla activa se queda sin platos, la semana se repite con la regla apagada aunque no se hubiera colocado ningún segundo (antes solo si los había, y si no la app caía al motor viejo). Misma causa, `regla_legumbre_retirada_pool_vacio`, con su motivo. Como mucho 4 walks por semana: con la regla, con y sin el filtro de familia; sin ella, con y sin él. El fallo que sale de `runWalk` lleva la lista de los walks intentados.
6. Raciones: los dos platos son una sola comida, con el objetivo de siempre. El primero parte de media ración (legumbre 50 g en seco, que es el mínimo de su rango; verdura y aceite a la mitad), y la legumbre se ajusta con tope en lo que el mismo plato recibe como plato único a 2174 kcal. La proteína se reparte como en cualquier comida: los proteicos se dimensionan con la legumbre a su cantidad de partida. Javi descartó resolver proteína y energía a la vez. Medido, dejaba la proteína de la comida en su objetivo exacto (100 % de mediana frente a 112 %), con 30 comidas por debajo del 95 % en lugar de 7 y 190 fuera de ±5 % de calorías en lugar de 121.
   Modificado (Javi, 2026-11-16; implementado en `b9f4de9`): la comida doble no lleva más aceite que el máximo de un plato único en esa comida (20 g del rango de `raciones.js`), 10 g en cada plato (el primero es un guiso que pocha la cebolla en el aceite; el segundo, una plancha o un horno). Lo que falta de kcal lo cubre primero la legumbre hasta su tope, después el segundo dentro de su rango (el proteico marcado crece si no queda ningún energético libre; causa `proteico_crece_por_energia`) y después el pan o la fruta, como antes. Medido en 200 semanas por perfil, en los 9 perfiles con comida doble (`scripts/banco/medicion/variantes-comida-doble.md` y `estructura-comida-final/control-aceite-10-10.md`), antes → después: aceite de la comida doble 32,7 → 19,7 ml de media (máximo 40 → 20); aceite del día 43,4 → 37,8 ml (máximo 80 → 60, el de antes de esta decisión); comidas dobles fuera de ±5 % de kcal 134 → 32; cortas de proteína 13 → 0; proteína del día 103,8 → 105,9 %; legumbre en seco 80 → 105 g y segundo 145 → 140 g (medianas); con pan o fruta 20 → 32 %. A 3714 kcal el segundo llega a su máximo (300 g), la legumbre a 120 g en seco, hay pan siempre y la proteína de esa comida queda en el 135 % de su objetivo.
   Modificado (Javi, 2026-11-16; implementado en `0820950`): el segundo crece también desde su mínimo, antes que el pan (antes solo crecía si no estaba en ningún límite, y cuando la proteína pedía menos que su mínimo se quedaba ahí y entraba el pan). Por eso, a partir de 2174 kcal la legumbre del primero llega a su tope y ya no es media ración: 115 g en seco de mediana a 2174 kcal y 120 g a 3714 (50 g a 1434). Control final, 200 semanas por perfil en los 9 perfiles con comida doble (5240 comidas dobles): 0 por debajo del 95 % del objetivo de su comida (antes, 14); 33 por encima del 105 %, todas en omni-1434 y en días en que el reparto del resto les bajó el objetivo (frente a su objetivo sin el reparto, +2,8 % como mucho); 0 cortas de proteína; proteína del día 108,0 %; aceite 19,7 ml por comida doble (máximo 20) y 37,9 ml por día (máximo 65, en un día sin comida doble); lectura junta distinta de plato a plato 0; con pan o fruta, 20 % (antes, 32 %).
   Orden corregido (segunda revisión, M1; implementado el 2026-11-22 en `9f708e5`): el segundo solo crece cuando la legumbre del primero ya no puede crecer más (está en su tope). Si la legumbre se quedó en su mínimo, crece antes ella, hasta su tope, y después el segundo; después, el pan o la fruta, como antes. Antes el segundo crecía en cuanto no quedaba ningún energético libre, también con la legumbre en su mínimo (caso de omni-1434, semanas 60 a 67, en `racionesDoble.test.js`), y el log decía «legumbre y aceite en su máximo» sin serlo. El log dice ahora qué crece (la legumbre, el segundo o los dos, con antes y después en medidas de casa, y solo si crece de verdad) y si la legumbre está en su tope y el aceite en su máximo. Causas: `proteico_crece_por_energia` si crece el segundo y `legumbre_crece_por_energia` si solo crece la legumbre. Control de 200 semanas por perfil en los 9 perfiles con comida doble (`scripts/banco/medicion/estructura-comida-final/control-m1.md`, antes → después): solo cambia la mediana del segundo en omni-1434, 100 → 95 g. Igual: 5244 comidas dobles; 1 por debajo del 95 % (omni-3714, semana 85, con la legumbre en su tope, el segundo en su máximo y pan; ya estaba antes del cambio); 41 por encima del 105 %, todas en omni-1434; 0 cortas de proteína; proteína del día 106,7 %; aceite 19,7 ml por comida doble y 37,6 por día (máximo 60); con pan o fruta, 1057 (20 %).
7. Texto: una sola comida, con el primero en `p1` y el segundo en `p2`, la compra y la receta de los dos seguidas. La forma del plan no cambia.
8. Los platos redactados de legumbre (cocido, fabada, hummus con pollo, curry con arroz, burrito, falafel, ensalada de lentejas) no cambian: siguen como plato único.
9. Solo dietas omnívoras. En vegetariana y vegana no hay segundos (los 8 de la vegetariana son de huevo; la vegana no tiene ninguno) y la regla no se aplica. La sugerencia de la comida libre no lleva segundo (D-114).
10. Toda elección deja su causa en el decision log. Causas actuales (2026-11-22): en el walk, `segundo_de_legumbre` (con los filtros que actuaron), `segundo_sin_candidato` y `segundo_sin_tope_plato_unico`; en la red, `regla_legumbre_retirada_d099`, `regla_legumbre_retirada_pool_vacio`, `infraccion_d099_sin_segundos` e `infraccion_d099_regla_retirada` (`segundos_retirados_d099` y `segundos_retirados_pool_vacio` no se escriben desde `ff2fa23`); en las raciones, `proteico_crece_por_energia` (crece el segundo) y `legumbre_crece_por_energia` (solo crece la legumbre; `9f708e5`); en la app, `alternativa_sin_legumbre_compuesta`, `alternativa_retira_segundo`, `alternativa_retira_comida_doble_incompleta` (se cambia una comida doble que llegaba sin los datos de sus dos platos: salen el primero y el segundo de los platos de la semana; `10a823d`), `alternativa_sin_candidato_comida_doble` y `comida_doble_incompleta_texto_libre`.
11. Alternativas (Javi, 2026-11-16). Al cambiar una comida doble sale un plato único, y el segundo se retira de la comida, de la compra y de los platos de la semana (`alternativa_retira_segundo`; `bf7cde7`). En un perfil con sorteo de días de legumbre (omnívoro, con compuestos de legumbre en su catálogo), ninguna alternativa puede ser un compuesto de legumbre como plato único, sea doble o no la comida que se cambia: es un veto, no se relaja (`alternativa_sin_legumbre_compuesta`; `6b07fb9` para la comida doble y `3dcd939` para cualquiera). Si engine2 no encuentra alternativa para una comida doble, la comida se queda como está, con un aviso propio y sin ir al motor viejo (`alternativa_sin_candidato_comida_doble`; `85854cc`). Medido en 20 semanas de 3 perfiles (`scripts/banco/medicion/estructura-comida-final/alternativas-comida.md`): compuestos de legumbre al cambiar un plato único 32 → 0 de 752; alternativas sin candidato 0 → 0; con el deseo relajado 34 → 45 de 752.

Medido
200 semanas por perfil, reglas actuales → esta decisión con D-117, en memoria (`medirEstructura.mjs` con `--ec=suelo3,sinPescado,todas,antesAB,topePlatoUnico,red`, tablas de `resumenEstructura.mjs`). Salvo que se diga otra cosa, en los 8 perfiles omnívoros sin SIBO (1600 semanas).
- Reglas de D-099.3: 0 infracciones en los 10 perfiles medidos, igual que hoy. D-114: la sugerencia nunca lleva segundo. Restricciones: 0 comidas con un alimento vetado o eliminado.
- Red de seguridad: actúa en 71 de 2000 semanas, todas del perfil sin pescado ni marisco (71 de sus 200). En los otros 9 perfiles, nunca. Sin ella, ese perfil tenía 21 semanas con una especie más de 2 veces, 11 especies repetidas el mismo día y 34 en días seguidos.
- Segundo sin tope, plato único (punto 4): 3 veces en 200 semanas, en el perfil sin pescado ni marisco; nunca en los demás.
- Comida con segundo: 112 % de su objetivo de proteína de mediana; 13 de 4783 por debajo del 95 %.
- Comidas y cenas cortas de proteína: 3,04 → 1,85 por semana. Proteína del día: 100,8 % → 104,5 % del objetivo.
- Comida de legumbre a 1434 kcal: unos 451 g (329 como plato único), con 50 g de legumbre en seco y 95 g de carne o ave. A 3714 kcal: unos 927 g (933 como plato único), con 105 g de legumbre en seco y 260 g de carne o ave, 100 g de proteína para un objetivo de 83 y pan o fruta en el 90 % de los casos.
- Pescado servido: 4,33 → 3,90 por semana. Semanas con menos de 3: 1 → 5 de 1600.
- Familia en días seguidos (D-115), sin ancla: 2 → 238 en las 1600 semanas (0,15 por semana); en el perfil sin pescado ni marisco, 269 → 367 en 200. El filtro no se puede aplicar al segundo 14,6 veces por cada 100 semanas: el segundo solo puede ser ave o carne, y a veces las dos ya salen el día de al lado.
- Perfil sin pescado ni marisco: comidas y cenas cortas 4,29 → 3,64 por semana (5,00 en las semanas en que actúa la red, 2,89 en el resto).

Pendiente
- Implementación por etapas: `scripts/banco/medicion/estructura-comida.md`, sección 9. La etapa 1 no cambia la forma del plan ni toca el plan compartido.
- Días de crepes a 1434 kcal: con la comida doble, 4 de los 1200 días de 200 semanas de omni-1434 pasan del 105 % de su objetivo diario, hasta +14,0 % (antes, con un plato único, +8,5 % como mucho; `scripts/banco/medicion/estructura-comida-final/dias-encima-1434.md`). Las crepes de avena del desayuno y el tentempié no bajan de sus mínimos, el reparto del resto baja el objetivo de la comida y la comida doble tiene un suelo más alto que un plato único (unas 520 kcal). Va con el pendiente de la masa como unidad.
- Alternativas de una comida con dos platos: resuelto en el punto 11 (sale un plato único).
- La preferencia A sigue mirando la sugerencia del sábado (D-114).
- La sopa de primero: no hay en el catálogo sopas ni cremas sin proteína.
- Perfiles con un solo segundo posible (2026-11-22, `scripts/banco/medicion/estructura-comida-final/un-segundo-reparto.md`, 200 semanas, perfiles sintéticos). `solo-pollo-2000` tiene el pollo como única carne: 8 segundos, todos de pollo. `un-segundo-2000` tiene un solo plato que vale de segundo. Hay sorteo de días de legumbre, pero se colocan pocos segundos (1,17 y 0,46 comidas dobles por semana): los demás días sorteados la legumbre va como plato único. D-117.7 no los cubre, porque tienen un segundo posible. Comidas y cenas cortas de proteína por semana; entre paréntesis, la proteína del día:

  | | `main` | HEAD | HEAD sin tope de pescado | HEAD sin tope ni D-115 |
  |---|---|---|---|---|
  | solo-pollo-2000 | 2,50 (102,6 %) | 3,46 (102,2 %) | 3,42 (102,5 %) | 2,60 (104,8 %) |
  | un-segundo-2000 | 3,00 (100,8 %) | 4,36 (99,0 %) | 4,18 (99,5 %) | 3,73 (100,5 %) |

  - Legumbre como plato único por semana, de `main` a HEAD: 1,43 → 2,08 y 1,40 → 2,69.
  - De la diferencia de `main` a HEAD (+0,96 y +1,36), el tope de pescado de D-118 pone +0,04 y +0,18, y el filtro de familia de D-115, +0,82 y +0,45. La regla de la legumbre, con lo demás de la rama, pone +0,10 y +0,73. El reparto depende del orden en que se quitan las reglas.
  - Medido y descartado: que un día sorteado solo fije el nivel de legumbre si hay un segundo posible (`nivel-con-segundo.md`). Esos días la cascada normal sigue eligiendo legumbre, y deja 3,46 y 4,08 comidas cortas por semana.
  - Sin decidir.
- El banco no tiene ningún perfil con gluten y sin pescado ni marisco. Esos perfiles ya incumplen D-099.3 hoy, sin la regla (28 casos en 200 semanas en los dos sintéticos medidos: especie en días seguidos, el mismo día o más de 2 veces), porque el catálogo les deja pocas especies; con la red, la regla se apaga en 192 a 195 de cada 200 semanas.

Estado resultante
Implementado en el motor y en la app (commits en «Decide»).

Ampliación — [2026-11-24] Apagada por interruptor (paso 8 de la legumbre como guarnición)
Decide: Javi (plan de la legumbre como guarnición aprobado el 2026-11-23; paso 8 pedido el 2026-11-24). Commit: `bb1f9c8`, rama `motor/i0-banco-cantidades`.
Contexto: la legumbre como guarnición se midió siempre con D-116 y D-117 apagadas (`scripts/banco/medicion/guarnicion/plan-implementacion.md`). Guarnición y comida doble a la vez no se ha medido nunca, así que la regla se apaga antes de encender la guarnición.
Decisión:
12. La regla de D-116 y D-117 tiene un interruptor, `reglaLegumbre`, apagado por defecto: en `runWalk` y `materializePlan`, y en las opciones de `generarPlan` y `regenerarComida`. El código no se borra: con `reglaLegumbre: true` actúa como antes.
13. Apagada: sin segundos, sin la red de D-116.5 (solo existía para retirar la regla) y con la causa `regla_legumbre_apagada` en el log al empezar el walk.
14. Las alternativas leen el mismo interruptor. Apagado, el plato nuevo de una comida de plato único puede ser un compuesto de legumbre, como antes de D-116. Una comida doble guardada (`_dishId2`) sigue sin poder cambiarse por un compuesto de legumbre, y se sigue leyendo, racionando y regenerando igual (test `src/plan/tests/interruptorLegumbre.test.js`).
15. Los 17 archivos de test de D-116 y D-117 encienden la regla (`reglaLegumbre: true`) y siguen probando su código.
Efecto: `VERSION_MOTOR` 2026-11-24. En el banco cambian 72 de 96 semanas: las 8 de cada uno de los 9 perfiles omnívoros sin SIBO; SIBO, vegetariana y vegana no cambian. No hay infracciones nuevas de D-099.3: sin-pescado-2000 pasa de 1 a 0 (especie en días seguidos), y vegana-1400 mantiene las que ya tenía, sin la regla.
Estado resultante: apagada en la app. El código queda en el motor.

## D-117 — [2026-11-15] Días de legumbre sorteados con la semilla (modifica D-024)

Decide: Javi. Implementado entre el 2026-11-15 y el 2026-11-22: `4378c3a`, `f10f600`, `a7d81ef` (test), `3f3eba2`, `b97a0da`, `1c23a97` y `ed5196b`. Medido en memoria antes de implementar, con D-116 (`scripts/banco/medicion/estructura-comida.md`), sobre `b5a5723`.

Contexto
D-024 atiende los suelos semanales en el primer hueco donde se puede, después de las preferencias A y B y después de la verdura del día (asiento 3), con una veda de un día (asiento 4). En la comida la verdura gana casi siempre y el suelo de legumbre apenas actúa: hoy la legumbre sale 1,27 veces por semana con un suelo de 3. Poner los suelos antes que la verdura en la comida (contrafactual A) la sube a 2,74, pero la fija en lunes, miércoles y viernes en 1281 de 1600 semanas, porque el walk recorre la semana en orden y la veda hace el resto.

Decisión
1. Antes del walk se sortean con la semilla 3 días de legumbre, con un RNG propio (`::walk::estructura`). El sorteo es entre todos los conjuntos válidos de días: sin el día de la comida libre, sin dos días seguidos y sin los días en que el ancla ya colocó un plato. Las legumbres del ancla cuentan para los 3. El domingo puede salir.
   Implementación (2026-11-15, `4378c3a`; evidencia corregida en `b97a0da`): si no caben 3 días (el ancla ocupa días, sin dos seguidos), se sortean 2 o 1 entre los conjuntos válidos de ese tamaño, y si no cabe ninguno, ninguno. La evidencia de `dias_legumbre_sorteados` dice cuántos días se piden, cuántos caben y cuántos se sortean, y el log lleva `sorteados`.
2. En la comida de un día sorteado, el nivel de legumbre va antes que las preferencias A y B y antes que la verdura del día. Dentro del nivel, A y B siguen actuando con su vuelta atrás. Si no hay candidato de legumbre, el hueco sigue como siempre y el log lo dice (`dia_legumbre_sin_candidato`).
   Decisión de Javi (2026-11-15): con 1 o 2 platos compuestos de legumbre se sortean igualmente 3 días; los que no se llenan siguen la cascada normal con `dia_legumbre_sin_candidato`, sin el suelo semanal de D-024. Es lo que hacía el prototipo de medición.
   Modificado (Javi, 2026-11-16; implementado en `3f3eba2`): orden dentro del nivel. Antes de las preferencias A y B se prefiere un primero cuya legumbre no salga ya en la semana (en ningún plato servido, los del ancla incluidos) y, después, uno cuyo aliño no lleve ya otro primero de la semana. Cada preferencia es un filtro con vuelta atrás: si dejaría el hueco sin candidatos no se aplica. Sin pesos. Causas: `primero_legumbre_no_usada`, `primero_alino_no_usado` y sus `_sin_aplicar`. Medido en 200 semanas por perfil, en memoria (`scripts/banco/medicion/variantes-comida-doble.md` y `primeros-sin-pescado.md`; el motor da los mismos menús que la variante medida en 2000 de 2000 semanas). En los 8 perfiles omnívoros sin SIBO, antes → después: semanas que repiten legumbre en sus primeros 83 → 63 %, aliño 63 → 52 %, el mismo guiso 27 → 16 %; días sorteados sin legumbre 2,7 → 0,9 por cada 100 semanas; infracciones de D-099.3 0 → 0; semanas con la red 0 → 0; comidas y cenas cortas de proteína 1,85 → 1,85 por semana. En los tres perfiles sin pescado ni marisco (sin-pescado-2000 y los sintéticos con gluten y con lactosa y gluten), con el aceite 10 + 10: infracciones de D-099.3 2 → 2, 25 → 24 y 28 → 27; comidas y cenas cortas de proteína 3,14 → 3,17, 3,92 → 3,83 y 4,18 → 4,17 por semana; semanas con la red 63 → 64, 192 → 183 y 195 → 197; repiten legumbre 88 → 76 %, 88 → 88 % y 60 → 33 %. Las diferencias en contra (0,03 comidas cortas por semana y 1 a 2 semanas más con la red de cada 200) se aceptan como ruido. No cambia el reparto de los 14 primeros: lentejas con pimentón sigue en el 35 %, por la composición del catálogo y el tope del ajillo. Consecuencia en las raciones: las comidas dobles fuera de ±5 % de kcal pasan de 32 a 47 de 5240 en los 9 perfiles con comida doble (33 de ellas a 1434 kcal); las cortas de proteína siguen en 0.
3. Esto modifica D-024 en esos huecos: el paso 4 iba después de las preferencias A y B (cascada pool → A → B → paso 4), y el asiento 3 ponía la verdura del día antes que los contadores semanales.
4. Fuera de los días sorteados el suelo semanal de legumbre no actúa. La precedencia «legumbre antes que pescado» del asiento 2 de D-024 deja de tener objeto; el suelo de pescado sigue igual.
5. El día anterior y el siguiente a uno sorteado no llevan legumbre a la comida, si quedan otros candidatos (`vecino_de_dia_legumbre`). Para la legumbre, sustituye a la veda del asiento 4 de D-024.
6. El suelo de legumbre de `weeklyTargets.js` (3) es el número de días sorteados.
7. Sin pesos: filtros, un orden de prioridades y azar sembrado. Causas en el log: `dias_legumbre_sorteados` (con los días y el número de conjuntos válidos), `dia_legumbre_sorteado`, `dia_legumbre_sin_candidato` y `vecino_de_dia_legumbre`.
   Implementación (Javi, 2026-11-15): un perfil sin ningún plato compuesto de legumbre (SIBO) no sortea días y D-024 sigue para él tal cual; queda en el log con la causa `dias_legumbre_sin_sorteo`.
   Sin segundo posible (segunda revisión, A1; implementado el 2026-11-22 en `1c23a97`): un perfil sin ningún plato que valga de segundo (rotativo, no vetado, de ave o carne con verdura y de cena, D-116.2) tampoco sortea días, y D-024 sigue para él como hoy. Misma causa, `dias_legumbre_sin_sorteo`, con `motivo: 'sin_segundo_posible'`. Se mira el catálogo del perfil, no los platos de la semana anterior: un perfil con un solo segundo posible sí sortea. Medido en 200 semanas por la entrada de la app (`scripts/banco/medicion/cortasProteina.mjs`), perfil sintético sin carne ni ave: comidas y cenas cortas de proteína 4,64 → 4,21 por semana (en `main`, 2,94; la distancia la hacen juntos el tope de pescado de D-118 y el filtro de familia de D-115: sin los dos, 3,04). Perfil sintético con un solo segundo posible: no lo cubre (3,00 en `main`, 4,36 aquí, 0,46 comidas dobles por semana).
8. Solo dietas omnívoras. En vegetariana y vegana D-024 sigue como está.

Medido
Las mismas 200 semanas por perfil de D-116 (8 perfiles omnívoros sin SIBO, 1600 semanas).
- Legumbre: 1,27 → 3,02 por semana; 2,99 con segundo y 0,03 como plato único (platos redactados). Semanas con menos de 3: 1510 → 37 de 1600.
- Reparto por día (comidas de legumbre por semana): L 0,54 · M 0,29 · X 0,47 · J 0,28 · V 0,61 · S 0 · D 0,83. El patrón más frecuente (miércoles, viernes y domingo) sale el 19 % de las semanas. El domingo entra en 6 de los 7 conjuntos válidos de 3 días.
- Día sorteado sin legumbre: 2,7 por cada 100 semanas. Con el nivel del día después de A y B eran 5,6; los que quedan los dejan sin candidatos los filtros que van antes de A (no repetir plato, tope y separación por especie, aliño). No se ha medido cuál.
- Días sin verdura: 0,03 por semana, igual que hoy.
- Reglas de D-099.3: 0 infracciones en los 10 perfiles medidos (con la red de seguridad de D-116).

Pendiente
- Un perfil sin ningún plato de legumbre (SIBO) sortea días igual y los anota todos sin candidato (600 en 200 semanas). La implementación no debe sortear días para ese perfil. Resuelto en la implementación (`dias_legumbre_sin_sorteo`, punto 7).
- El recordatorio de D-024 sobre subir la legumbre a 4 (AESAN) sigue abierto.

Estado resultante
Implementado en el motor con D-116 (commits en «Decide»).

Ampliación — [2026-11-24] Apagada por interruptor (paso 8 de la legumbre como guarnición)
Decide: Javi (plan de la legumbre como guarnición aprobado el 2026-11-23; paso 8 pedido el 2026-11-24). Commit: `bb1f9c8`, rama `motor/i0-banco-cantidades`.
Contexto: la legumbre como guarnición se midió siempre con D-116 y D-117 apagadas (`scripts/banco/medicion/guarnicion/plan-implementacion.md`). Guarnición y comida doble a la vez no se ha medido nunca, así que la regla se apaga antes de encender la guarnición.
Decisión:
9. Con el interruptor `reglaLegumbre` apagado (por defecto; D-116.12) no se sortean días de legumbre: el paso 4 de D-024 vuelve a actuar como antes de D-117, con su suelo semanal de legumbre y su veda de un día (asiento 4), en lugar del día de al lado de D-117.5. Con `reglaLegumbre: true` el sorteo actúa como antes.
Efecto: el de D-116.12 (los dos van juntos).
Estado resultante: apagada en la app. El código queda en el motor.

## D-118 — [2026-11-16] Tope semanal de pescado y marisco, parámetro del perfil

Decide: Javi (2026-11-16; el tope que cede, el 2026-11-16; el perfil sin carne ni ave, el 2026-11-22). Implementado en `b87ccc3` y, el tope que cede, en `0878f81`. Medido antes en memoria (`scripts/banco/medicion/variantesPescado.mjs`, `estructura-comida-final/pescado-topes.md`); después, `estructura-comida-final/tope-pescado-cede.md` y `sin-carne-ave-main-head.md`.

Contexto
Con D-116 y D-117 el pescado y el marisco salían 3,91 veces por semana en los 8 perfiles omnívoros sin SIBO, con 4 o más en el 72 % de las semanas (282 de 1600 con más de 4), y 5,03 con SIBO. Solo había un tope por especie (2 por semana, `TOPE_PROTEINA_SEMANA`) y un suelo de pescado de 3 (D-024), pero ningún techo para la familia.

Decisión
1. Pescado y marisco tienen un tope semanal común, `pescadoMaxSemana`, un campo del perfil: un entero de 2 a 4. Si el perfil no lo trae, vale 3. Lo valida `contracts/profile.js`; un valor fuera de rango no se acepta (el motor lanza y la app cae al motor viejo, como con cualquier perfil inválido).
2. Se cuenta por especie (`ESPECIES_PESCADO_MARISCO` en `bases.js`), así que también cuentan los platos de familia «cereal» con atún o gambas. Los segundos de la comida doble nunca son pescado (D-116.2): no aplica.
3. En cada hueco del walk, si la semana ya llega al tope con los platos servidos, el pescado y el marisco salen del pool justo después del tope por especie, y el hueco sigue por la cascada normal. Es un filtro con vuelta atrás: si dejaría el hueco sin candidatos, no se aplica.
4. El suelo de pescado del paso 4 (D-024) es el menor entre 3 y el tope. Con tope de 2, el suelo es 2.
5. El tope cede si aplicarlo obligaría a una infracción de D-099.3, con el valor por defecto y con el elegido por el usuario: si sin el pescado no quedara ningún candidato con una especie que no salga ya ese día o el de al lado, y con el pescado sí, el tope no se aplica en ese hueco. Más de 2 por especie ya lo filtra el tope por especie, que va antes.
6. La sugerencia de la comida libre no cuenta para el tope (no se sirve), pero pasa por el filtro: si la semana ya llega al tope, no se sugiere pescado. Se acepta así.
7. Las alternativas respetan el tope: si el resto de la semana ya llega, el plato nuevo no es pescado ni marisco, con la misma vuelta atrás.
8. El tope se aplica a todos los perfiles, también a los que casi no tienen otra proteína animal que el pescado (sin carne ni ave). En el perfil sintético sin carne ni ave, la diferencia con no tener tope (4,21 frente a 4,17 comidas y cenas cortas de proteína por semana) se acepta como ruido (Javi, 2026-11-22). SIBO mantiene el valor por defecto de 3 (Javi, 2026-11-22): el 4 queda descartado por ahora.
9. La app pasa el campo al perfil reducido del motor solo si el perfil lo trae. Sin cambios en el cuestionario, la vista ni Supabase.
10. Causas en el log, sin pesos:
    - al empezar el walk, `tope_pescado_semana_fijado` (con el tope, de dónde sale y el suelo);
    - en los huecos, `tope_pescado_semana`, `tope_pescado_semana_sin_aplicar` y `tope_pescado_semana_cede_d099`;
    - en las alternativas, `alternativa_tope_pescado` y `alternativa_tope_pescado_sin_aplicar`.

Medido
200 semanas por perfil, por la entrada de la app. El motor real da el mismo menú y el mismo texto que la variante medida en memoria en 1800 de 1800 semanas (tope de 3, 9 perfiles, antes del tope que cede).
- 8 perfiles omnívoros sin SIBO:

  | | Pescado y marisco/sem | Semanas con 4 o más | Comidas y cenas cortas/sem | Proteína del día | Infracciones de D-099.3 |
  |---|---|---|---|---|---|
  | Sin tope | 3,91 | 1158 | 1,84 | 108,4 % | 0 |
  | Tope de 3 que cede (`0878f81`) | 3,01 | — | 2,03 | 108,1 % | 0 |

  - El tope cede 20 veces en 1600 semanas.
  - Qué ocupa los huecos, por semana: cerdo +0,30, comidas sin proteína animal +0,17, ave +0,13, carne roja +0,12, conejo +0,11 y huevo +0,08. La legumbre no cambia (3,04 → 3,03).
- sibo-2000:

  | | Pescado/sem | Veces que cede (en 200 semanas) | Infracciones de D-099.3 | Comidas y cenas cortas/sem | Proteína del día |
  |---|---|---|---|---|---|
  | Sin tope | 5,03 | — | 0 | 1,85 | 99,5 % |
  | Tope de 3, sin ceder | 3,00 | — | 7 | 2,30 | 98,2 % |
  | Tope de 3 que cede | 3,05 | 10 | 0 | 2,29 | 98,1 % |
  | Valor por defecto 4 (en memoria, sin implementar) | 4,00 | 2 | 0 | 2,10 | 98,6 % |

  - Las 7 infracciones sin ceder: 5 de especie dos veces el mismo día y 2 en días seguidos, sobre todo conejo en la comida y la cena del domingo. SIBO no tiene legumbre ni la red de D-116.5, y sin pescado su catálogo se queda corto.
  - Ningún walk falla ni cae al motor viejo.
- Tope de 2 (medido con el suelo en 3, antes de bajarlo): pescado 2,00 y 2,15 cortas por semana. Infracciones de D-099.3: 0 en los 8 omnívoros y 17 en sibo-2000.
- Perfil sintético sin carne ni ave (sin ningún segundo posible; con D-117.7 no sortea días):
  - Con el tope de 3: 4,21 cortas por semana, proteína del día 98,2 % y pescado 6,74 por semana (3,74 platos por encima del tope: cede o no se puede aplicar).
  - Sin tope: 4,17 cortas y 98,6 %.
  - En `main` (`19a300c`): 2,94 cortas, 101,1 % y pescado 8,77.
  - Las cortas de más son legumbre como plato único: se sirven 1,78 → 3,35 por semana y quedan cortas 1,56 → 2,67. Entran donde sale el pescado.
  - Hacen falta juntos este tope y el filtro de familia de D-115 para esa distancia. Sin uno solo de los dos, 4,17 o 4,29 cortas; sin los dos, 3,04.

Pendiente
- sibo-2000: mantiene el tope por defecto de 3, decidido el 2026-11-22. Sus comidas cortas siguen en 2,29 por semana (1,85 sin tope). Con el 4 bajarían a 2,10; queda descartado por ahora.
- Perfil sin carne ni ave (Javi, 2026-11-22: no se toca). Con el tope de 3 queda en 4,21 comidas y cenas cortas de proteína por semana, frente a 2,94 en `main`. Con tope de 4 (y sin D-115) baja a 3,96 (`scripts/banco/medicion/estructura-comida-final/sin-d115-y-un-segundo.md`). Se resolverá con la pregunta del cuestionario.
- El cuestionario, la vista y dónde se guarda el campo en el perfil.
- El tope de 2 con el suelo en 2 no se ha medido en 200 semanas (la medición del tope de 2 fue con el suelo en 3).
- La legumbre a 4 está medida (con el tope de 3: 3,74 por semana; días fijos en L, X, V y D en 1397 de 1600 semanas) y no decidida.

Estado resultante
Implementado en el motor y en la app: el tope de 3 se aplica a todos los perfiles desde `b87ccc3`, y cede ante D-099.3 desde `0878f81`.

## D-119 — [2026-11-25] Legumbre de bote como guarnición, en lugar del hidrato del plato

Decide: Javi (diseño cerrado y plan aprobado el 2026-11-23; pasos 4, 5 y 7 pedidos el 2026-11-25). Implementado: `e80d3dd`, rama `motor/i0-banco-cantidades`. Se relaciona con D-024 (la guarnición cuenta como legumbre), D-099.3 (su red), D-116 y D-117 (apagadas, D-116.12), D-120 (raciones) y D-121 (hidrato en días seguidos).

Contexto
Con D-116 y D-117 la legumbre iba de primero con un segundo de ave o carne. Medido en memoria (`scripts/banco/medicion/guarnicion/`, `prototipo4.md` a `prototipo7.md`), una legumbre de bote en el hueco del hidrato de un plato de plantilla da semanas con menos comidas cortas de proteína que `main` y sin infracciones de D-099.3 en los omnívoros. La lista de legumbres válidas de cada plato es la del inventario (`src/engine2/dishes/guarnicionLegumbre.js`, paso 3).

Decisión
1. Dónde: en la comida, nunca en la cena, después de elegir el plato del hueco (`src/engine2/walk/guarnicion.js`, `decidirGuarnicion`). Solo si el plato tiene lista y al perfil le vale alguna legumbre de ella. Solo en dietas omnívoras.
2. Qué legumbres le valen al perfil: las de la lista sin las que quitan sus intolerancias (legumbres, SIBO, soja y el resto de alérgenos por el texto de la compra) y sus alimentos eliminados con los sinónimos de D-103 (`legumbresGuarnicionDelPerfil`, `src/plan/engine2App.js`).
3. Cómo, en dos pasos, con la semilla (RNG propio «::guarnicion», que no consume el de la selección):
   - primero, «hidrato original» o «legumbre», uniforme entre las dos;
   - si sale legumbre, cuál de las que quedan tras las reglas de la semana (D-024, D-121 y los límites de abajo), uniforme entre ellas.
   No es una puntuación ni un ranking (constitución 1): las dos opciones del primer paso son igual de válidas para el plato (el hidrato que trae la plantilla o una legumbre que el inventario da por buena con él), y las legumbres del segundo también, porque los filtros ya han quitado las que no valen. Elegir entre opciones igual de válidas es un desempate, y los desempates se hacen con el RNG sembrado. Las dos tiradas quedan en el log con su evidencia (`guarnicion_hidrato_original`, `guarnicion_legumbre_elegida`).
4. La (b): en omnívoras, un compuesto de legumbre (plantilla «legumbre») solo entra en el pool de un hueco si no queda otro candidato (`legumbre_compuesta_fuera_hay_otro`, `legumbre_compuesta_sin_otro_candidato`). Los platos redactados de legumbre (fabada, cocido, hummus…) no cambian. Vegetariana y vegana, sin la (b).
5. Límites de la semana, con vuelta atrás y causa:
   - tope de 3 legumbres por semana, guarniciones y platos de legumbre juntos (`legumbre_tope_semana`, `guarnicion_legumbre_tope`), solo en dietas omnívoras. En vegetariana y vegana, donde la legumbre es la proteína principal, sin tope (Javi, 2026-11-25; `e3ca022`). El prototipo lo aplicaba a todas las dietas;
   - suelo de 2 por la guarnición desde el jueves: si la semana va corta, el siguiente hueco que admite guarnición la lleva sin el primer paso (`guarnicion_suelo_semana`); nunca fuerza un plato de legumbre;
   - guisantes y habitas, juntos, como mucho 1 vez (`guarnicion_guisantes_habitas`);
   - sin guarnición en días seguidos, aunque sea de otra legumbre; con el suelo pendiente, cede solo si no queda otra comida servida en la semana (`guarnicion_dias_seguidos_evitada` / `_sin_aplicar`);
   - no repetir legumbre en la semana, tampoco la de un plato de legumbre ya servido (`guarnicion_legumbre_no_repetida` / `_sin_aplicar`);
   - en la cena, ninguna (`guarnicion_legumbre_cena`).
6. El plato: el walk devuelve las guarniciones aparte (`guarniciones`, como `segundos`) y `materializePlan` las pone en su comida. La app escribe el plato con la legumbre (D-120: nombre, compra, receta y raciones). En `platosSemana` va el nombre del plato sin la guarnición: D-099.3 compara el plato.
7. Solo con la regla de D-116 y D-117 apagada (D-116.12). Con `reglaLegumbre: true` no hay guarnición.

Control (2026-11-25, 200 semanas en los 18 perfiles del prototipo)
- Motor real frente al prototipo con el tope escalado (`variantesGuarnicion2.mjs` sobre `7a7f518`) con el RNG de engine2: los mismos menús en las 3600 semanas.
  - El prototipo usaba una copia del RNG con otro hash (FNV-1a); con ella los menús no se pueden comparar día a día. El motor usa el de engine2 (`mulberry32(seedFromString(…))`), como el resto del walk.
  - Las cifras de las comidas cambian solo en comidas con alubias blancas o habitas: `composicion.js` redondea sus kcal (93 y 57, frente a 93,1 y 57,2 del prototipo; D-100.6). Casi siempre es 1 kcal. En 6 comidas el redondeo cruza el 5 % que hace añadir pan (D-100.2) y la diferencia llega a 38 kcal.
- Agregado de los 9 omnívoros del banco:

  | | Cortas/sem | Proteína del día | Legumbres/sem (guarnición) | Pescado/sem | Fuera de ±5 % | D-099.3 | Red |
  |---|---|---|---|---|---|---|---|
  | `main` | 2,87 | 101,2 % | 1,16 (0,00) | 4,28 | 10,7 % | 6 | — |
  | prototipo7 | 2,42 | 103,3 % | 2,00 (1,75) | 2,67 | 11,9 % | 0 | 11 |
  | motor real | 2,40 | 103,3 % | 2,02 (1,78) | 2,67 | 12,1 % | 0 | 7 |

- Con los 18 perfiles, D-099.3 pasaba de 426 en `main` a 508, como en el prototipo. Todas eran de vegana-1400 (420 → 508): el tope de 3 legumbres le quitaba platos de legumbre (3,01 → 2,75 por semana) a una dieta cuyo catálogo ya incumplía D-099.3 todas las semanas.
- Sin el tope en vegetariana y vegana (`e3ca022`, 200 semanas):

  | | Cortas/sem | Proteína del día | Legumbres/sem | Semanas con más de 3 | Fuera de ±5 % | D-099.3 |
  |---|---|---|---|---|---|---|
  | vegana-1400, `main` | 4,87 | 90,5 % | 3,01 | 36 | 50,0 % | 420 |
  | vegana-1400, con tope | 4,54 | 91,6 % | 2,75 | 0 | 51,3 % | 508 |
  | vegana-1400, sin tope | 4,79 | 90,9 % | 3,04 | 39 | 50,9 % | 397 |
  | vegetariana-2000, `main` | 4,33 | 98,4 % | 2,22 | 8 | 7,9 % | 0 |
  | vegetariana-2000, con tope | 4,42 | 98,3 % | 2,41 | 0 | 7,5 % | 0 |
  | vegetariana-2000, sin tope | 4,50 | 98,4 % | 2,42 | 5 | 8,2 % | 0 |

  Las dos dietas siguen sin guarnición; los menús omnívoros no cambian.

Pendiente
- omni-3714 sigue con 3,34 comidas cortas por semana (4,37 en `main`).

Estado resultante
Implementado en el motor y en la app. `VERSION_MOTOR` 2026-11-25.

## D-120 — [2026-11-24] Raciones de la comida con guarnición de legumbre

Decide: Javi (diseño cerrado el 2026-11-23 con `prototipo6.md` y `prototipo7.md`; plan aprobado el mismo día). Implementado el 2026-11-24, sin actuar todavía: `e74e471`, rama `motor/i0-banco-cantidades`. D-119 queda para el paso 4 (la elección del hidrato en dos pasos).

Contexto
La legumbre de bote puede ir de guarnición en lugar del hidrato de un plato de plantilla (`src/engine2/dishes/guarnicionLegumbre.js`, paso 3). Con el rango general de la legumbre cocida (120–400 g, que además crece con la amplitud) la guarnición salía como un plato de legumbre, y el proteico crecía sin tope para cubrir las calorías de quien come mucho. Medido en memoria (`scripts/banco/medicion/variantesGuarnicion2.mjs`, opciones `--racionGuarnicion3 --topeEscalado`, y `scripts/banco/medicion/guarnicion/prototipo6.md` y `prototipo7.md`): en omni-3714, 3,44 comidas cortas por semana, frente a 4,37 en `main`; la diferencia con el criterio de 3,42 se acepta como ruido (Javi, 2026-11-23).

Decisión
1. La legumbre de la guarnición la marca la app (`guarnicionLeg`, en `src/plan/racionesApp.js`, por la clave de `_guarnicion`). Sin ninguna marca no cambia nada.
2. Va de 100 a 220 g escurridos, en pasos de 10, y no crece con la amplitud del objetivo. En el reparto de la comida sale como mucho con 130 g (`SALIDA_GUARNICION`).
3. Tope de plato del proteico en una comida con guarnición: 200 g de ave o carne y 220 g de pescado o marisco (`topePlato`). Por encima de 2200 kcal escala con la amplitud, como el máximo de los energéticos (D-100.2), en pasos del rango del proteico.
4. El pan que la comida ya lleva se queda en su mínimo en el reparto.
5. Orden de prioridades, sin pesos: primero la proteína (el proteico se dimensiona por la proteína de la comida, hasta su tope de plato; no crece por calorías). Si después faltan kcal, crece la legumbre hasta 220 g y, solo después, el pan, dentro de su rango. Si aún falta más de un 5 %, se añade el acompañamiento de siempre (D-100.2).
6. La causa es `guarnicion_crece_por_energia`: cuánto lleva el proteico y si está en su tope, y qué ha crecido y cuánto.
7. Relación con D-116.6: `crecerSiFalta` (el segundo de la comida doble) no se toca; las dos reglas no coinciden en una comida, porque la guarnición no va en la comida doble (D-116 y D-117 apagadas, D-116.12).
8. Alternativas (decisión de Javi del 2026-11-23): cambiar una comida con guarnición nunca va al motor viejo, que perdería la guarnición. Si engine2 no tiene alternativa, la comida se queda como está, con aviso y la causa `alternativa_sin_candidato_guarnicion`, como la comida doble (`src/plan/generarPlan.js`).

Texto del plato (paso 9, en el mismo commit; sin asiento propio)
- `src/plan/textos/guarnicion.js` pone la legumbre en el hueco del hidrato y cambia el nombre («Conejo al horno con espinacas y patata» → «Conejo al horno con espinacas y garbanzos»). Solo vale una legumbre de la lista del plato.
- La compra dice la legumbre de bote escurrida («Garbanzos cocidos de bote (130 g escurridos)»). La receta tiene el paso de calentarla en la sartén, asarla en la bandeja (al horno) o solo escurrirla (en frío). Al horno, el paso de la legumbre va después de meter la proteína: «Cuando falten 15 min, añade a la bandeja…» (Javi, 2026-11-25; `e3ca022`).
- El edamame no es de bote: se compra congelado y desgranado («Edamame congelado (desgranado, 130 g)») y se hierve 3-4 min o se saltea; en frío, hervido y frío (Javi, 2026-11-25; `e80d3dd`).

Efecto
Ninguno todavía: ningún plato lleva guarnición hasta el paso 4. Test: `src/plan/tests/guarnicionPlato.test.js` (16 casos, con la guarnición forzada en platos reales del catálogo). El banco no tiene diferencias con la línea base.

Pendiente
- Lo que decida el paso 4 (D-119).

Estado resultante
En el código, sin actuar.

## D-121 — [2026-11-25] Sin el mismo hidrato en días seguidos

Decide: Javi (decidido el 2026-11-23 con el plan de la legumbre como guarnición: «no repetir hidrato en días seguidos en todas las dietas»). Implementado: `e80d3dd`, rama `motor/i0-banco-cantidades`.

Contexto
Con la guarnición (D-119) cambian los hidratos de la semana y el mismo hidrato salía en días seguidos más a menudo: en el prototipo sin esta regla, 773 semanas de 1800 en los 9 omnívoros, frente a 619 en `main` (`scripts/banco/medicion/guarnicion/prototipo4-resumen.md`). Es una regla del menú general, como las de D-099.3.

Decisión
1. En cada hueco, antes de las preferencias A y B, se prefieren los candidatos cuyo hidrato de plantilla (arroz, patata, boniato, quinoa, pasta) no está en el día anterior ni en el siguiente, si ya está decidido (`hidratoPoolGuarnicion`, `src/engine2/walk/guarnicion.js`). Una comida con guarnición cuenta como «legumbre», así que dos guarniciones seguidas tampoco valen (D-119.5).
2. Es un filtro con vuelta atrás: si dejaría el hueco sin candidatos, no se aplica. Causas: `hidrato_dias_seguidos_evitado` y `hidrato_dias_seguidos_sin_aplicar`.
3. Para todos los perfiles y dietas. Los platos sin hueco de hidrato (los redactados, los de la dieta vegetariana y vegana) no tienen nada que comparar: la regla no les afecta.
4. Solo con la regla de D-116 y D-117 apagada (D-116.12), como D-119.

Efecto
En el prototipo con esta regla, 39 semanas de 1800 con el mismo hidrato en días seguidos en los 9 omnívoros (`prototipo4-resumen.md`); el motor real da los mismos menús que el prototipo (control de D-119). Test: `src/plan/tests/guarnicionSemana.test.js`.

Estado resultante
Implementado en el motor.

## D-122 — [2026-11-25] Una crema repetida va 2 o 3 días después: la crema guardada

Decide: Javi (2026-11-25, variante «solo plantillas»). Implementado: `7bef6a2`, rama `motor/i0-banco-cantidades`. Medido antes en memoria: `scripts/banco/medicion/guarnicion/crema-repetida.md` (`b43ba0c`).

Contexto
En un plan del Preview salía la crema de calabacín el lunes y el sábado. No era un ancla ni un plato batchable: dos platos distintos del catálogo llevaban la misma crema («Crema de calabacín con gambas encima», «Crema de calabacín con huevos encima», la ficha libre «Crema de calabacín con queso fresco y huevo») y coincidían por azar.
- D-099.3.d compara por el nombre visible y no lo ve.
- La única ventana de conservación del motor es la de las sobras del ancla (`computeLeftoverDays`, `src/engine2/skeleton/buildWeekArc.js:250`; D-099.3.b–c), y las cremas no son bases de ancla.
- En 200 semanas de los 9 omnívoros pasaba en 17 semanas, a cualquier distancia, del mismo día a 5 días después.

Decisión
1. Una crema de plantilla cuyo vegetal ya salió en la semana solo entra en el pool 2 o 3 días después de la primera, y una sola vez (`filtrarCremas`, `src/engine2/walk/cremas.js`).
   - El vegetal es el primero del nombre visible («Crema de calabacín…» → calabacín).
   - Filtro con vuelta atrás: si dejaría el hueco sin candidatos, no se aplica.
   - Causas: `crema_repetida_fuera_de_ventana`, `crema_repetida_sin_aplicar`.
   - La crema aguanta 3 días en la nevera, como las bases del ancla (`bases.js:31`).
2. Con una ficha libre de crema («Crema de calabacín con queso fresco y huevo») no se repite: su compra y su receta están cerradas.
3. La pareja (dos cremas de plantilla del mismo vegetal a 2 o 3 días) queda en el log (`crema_guardada`) y en la salida del walk (`cremas`). `materializePlan` marca las dos comidas.
4. Texto (`escribirCompuesto`, plantilla `sopa_crema`):
   - Primer día: la compra lleva el doble de verdura, de cebolla y de caldo, con «…, la mitad para el jueves». La receta empieza con «Haz el doble de crema y guarda la mitad en un táper para el jueves.».
   - Segundo día: la crema no está en la compra. Los pasos de pochar, cocer y triturar son «Calienta la crema de calabacín que hiciste el lunes.». En frío: «Saca de la nevera la crema fría de … que hiciste el …».
   - El segundo día, la crema es la del primero (su verdura y sus gramos), aunque la ficha de ese plato lleve otra segunda verdura: «Crema de calabacín con huevos encima» lleva calabacín y zanahoria, pero se come la crema de calabacín del lunes.
5. Medidor (`leerComida`): el primer día, una línea «…, la mitad para el …» cuenta la mitad. El segundo, la crema guardada (`_cremaGuardada`) cuenta aunque no esté en la compra. Los gramos de la crema los fija `gramosVerdura` por las kcal del perfil, así que los dos días son iguales.
6. Alternativas: cambiar una comida de la pareja vuelve a escribir la otra como una crema normal, con su compra y su receta completas, y vuelve a racionar su día (`alternativa_deshace_crema_guardada`).

Efecto (control de 200 semanas, 9 omnívoros del banco)
- El motor real da los mismos menús que el hook medido (`variantesCremaRepetida.mjs --soloPlantilla`) en las 1800 semanas.
- Cremas del mismo vegetal repetidas: 17 semanas antes (a 0, 1, 2, 3, 4 y 5 días), 3 ahora, todas a 3 días y entre plantillas.
- Comidas cortas 2,40 → 2,39 por semana; legumbres 2,02 → 2,01; pescado 2,67; D-099.3, 0.
- Cambia el menú de 854 de 1800 semanas: el filtro también saca del pool cremas que el azar no habría elegido.
- En la línea base del banco (8 semanas por perfil) solo cambian 6 semanas de sibo-2000.
- Test: `src/plan/tests/cremaVentana.test.js`.

Pendiente
- Las alternativas (`elegirAlternativa`) no aplican la regla del punto 1: cambiar una comida puede traer una crema repetida fuera de la ventana.
- La lista de la compra semanal agregada, cuando exista, debe sumar el doble del primer día y nada del segundo.

Estado resultante
Implementado en el motor y en la app.

## D-123 — [2026-11-25] Vuelve «Regenerar plan»: la semana entera, con engine2 (revierte D-102, punto 2)

Decide: Javi. Rama `feat/regenerar-semana` desde `main` `e6d7220`.

Contexto
D-102 quitó «Regenerar plan» porque, con la misma semana, la semilla es la misma (CLAUDE.md, regla 6) y el menú salía igual: el botón parecía no hacer nada. El problema (b) de D-102, los datos de engine2 perdidos al recargar, ya está resuelto (`days[0]._engine2`). Investigación: `scripts/banco/medicion/investigacion-cuestionario.md`, punto 3, opción A (rama `investigacion/cuestionario-motor`).

Decisión
1. Vuelve el botón en los dos sitios donde estaba antes de D-102 (`677dd7f^`, `OriginalPlanApp.jsx:1405` y `:1719`): «🔄 Regenerar plan» en el menú lateral, bajo «Estado del plan», y «🔄 Regenerar plan semanal» en «Acciones», entre el check-in y «Cambiar mi perfil». Solo la semana entera; no hay «días restantes». Oculto en los planes del nutricionista.
2. Antes de regenerar, confirmación: «Esto cambia todo el menú de esta semana. ¿Seguir?».
3. Semilla: usuario + semana (regla 6) + número de regeneración de esa semana (`:regen<n>`). El número se guarda en el plan (`days[0]._engine2.regeneraciones`), empieza en 0 y no existe en la primera generación ni en la semana siguiente, que vuelve a contar desde 0. Así cada pulsación da otro menú y la misma semana con el mismo número da el mismo plan.
4. Platos recientes (filtro, no peso): los de la semana anterior más los del plan actual (comidas, cenas, desayunos y tentempiés). La semana anterior que se guarda en el plan sigue siendo la de verdad, para que la próxima regeneración y la semana siguiente no se contaminen.
5. Si con ese filtro algún hueco se queda sin platos, la red de D-107 (vaciar los recientes y, si no basta, permitir repeticiones hasta los platos de reserva), con cualquier dieta y solo en esta ruta. Causa en el decision log: `regenerar_semana` o `regenerar_semana_red_d107`. Nunca se deja un hueco vacío.
6. Si engine2 tampoco así llega, se queda el plan actual, no se guarda nada y la app avisa: «No se ha podido regenerar el menú. Sigues con el plan que tenías.». Nunca se usa el motor viejo de reserva (`regenerarSemana` no pasa por `generarPlan` ni por `_regenContext`).
7. La compra va dentro de cada comida: sale ya con el plan nuevo. No hay lista semanal ni marcas de comprado. Los «Extras del día» se conservan (Javi, 2026-11-25; antes de D-102 se vaciaban); se vuelve al lunes. El check-in y el cambio de perfil los siguen vaciando.
8. La primera generación no cambia: sin número de regeneración la semilla, los recientes y lo que se guarda son los de antes, y la red de D-107 sigue solo para vegetariana y vegana en `generarPlan`.

Código: `src/plan/generarPlan.js` (`regenerarSemana`, `AVISO_REGENERAR_FALLO`; la cadena de D-107 pasa a la constante `RED_D107`, sin cambios), `src/plan/engine2App.js` (semilla, `platosSemanaAnterior`, `regeneraciones`), `src/ui/views/OriginalPlanApp.jsx` (`handleRegenerate` y los dos botones). Tests: `src/plan/tests/regenerarSemana.test.js` y `regenerarSemanaFallo.test.js`.

Límites
- `generarPlanEngine2` sigue pidiendo al motor viejo la base del plan (estrategia, D-099.6), como en la primera generación. Lo que no se hace nunca es usar el plan del motor viejo como reserva.
- `day.id` lleva `Date.now()` del motor viejo: el determinismo se comprueba sin él, como en el banco.
- Cambiar el perfil o hacer el check-in rehace la semana con `generarPlan` y el número vuelve a 0.

Efecto
Banco sin diferencias con la línea base.

Estado resultante
Implementado en `src/plan` y en la app.

## D-124 — [2026-12-16] Platos de los recetarios, lote 1: 59 platos, grupos de variantes y filtros

Decide: Javi. Rama `datos/platos-recetarios` desde `main` `ee3e213`. Sin merge hasta su OK.

Contexto
La hoja de los recetarios (`scripts/recetarios/platos-nuevos.json`, 136 platos) se mete en el catálogo de engine2 en dos lotes. El lote 1 son los platos únicos cuyas líneas reconoce la tabla de composición, con los alias aprobados: cinta de lomo → lomo de cerdo; macarrones y espaguetis → pasta; judía verde. El magro y la costilla de cerdo no se asimilan al lomo y van al lote 2. Revisión y tabla: `scripts/recetarios/revision-lote1.md`.

Decisión
1. **Filtros, antes de los platos (solo se añaden detecciones).** Palometa o castañola, besugo, raya y chicharro son pescado, también sueltos; «castaña» no. La tinta de calamar o sepia y «en su tinta» son marisco. Las placas de canelón y los canelones llevan gluten. Pasas, vino dulce (moscatel, oporto, Pedro Ximénez) y apio son altos en FODMAP. Ningún plato que ya estaba cambia de resultado en las 11 intolerancias ni en las dos dietas (`scripts/recetarios/filtroPorPerfil.mjs`).
2. **Especies.** Lubina, trucha, caballa, jurel, palometa, pulpo, sepia, almejas y langostinos entran en `ESPECIES_PESCADO_MARISCO`, en `PROTEINA_INTOLERANCIA` y en los conjuntos de memoria. La lubina es especie propia y su composición sigue saliendo de la entrada «corvina». El pez espada queda fuera.
3. **Grupos de variantes.** Una variante es el mismo plato hecho de otra forma. El grupo se calcula sobre los 136 platos siguiendo «Variante de» hasta la raíz y se guarda como id estable (`grupo_<raíz>`) en `src/data/GRUPOS_VARIANTES.js` (38 grupos). Los 27 platos que ya estaban y son raíz lo reciben al cargarse, sin tocar `dishes.json`. Es un filtro semanal en los huecos de comida y cena, el capricho, el segundo de la comida doble y la alternativa. Si deja un hueco sin candidatos, se admite una variante antes que repetir el plato exacto (`grupo_variante_admitida`). Entre semanas las variantes rotan.
4. **Platos.** `src/data/RECETARIOS_COMBOS.js` (59), generado por `scripts/recetarios/generar.mjs`, con la forma de `FREEFORM_COMBOS` v3.2 más el bloque `engine2`, como `PLATOS_DIETA`. Entran en `catalogoApp`, en el resolvedor de composición y en los textos.
   - Compra de una ración, con una sola cantidad, en el mismo estado (crudo, seco o cocido) que la entrada de la tabla. La otra forma de comprarlo y lo opcional pasan a la receta.
   - «Pan sin gluten» solo en platos marcados «Sí» en los que todos los ingredientes lo cumplen. Fuera las frases «sin ajo». «Merluza, rodajas» (sin «o lomo», que el filtro leía como cerdo).
   - Verdura añadida (Javi, 2026-12-17) a cuatro platos que no llevaban y, como solo van a la comida, el paso 4 descartaba siempre. La nutrición está recalculada con la tabla.
     - «Pollo asado al limón con patatas y verduras»: pimiento rojo 60 g y calabacín 80 g en la bandeja.
     - «Asado de ternera con patatas»: zanahoria 60 g y pimiento rojo 60 g con las patatas.
     - «Merluza a la gallega con cachelos y judías verdes»: judías verdes 100 g cocidas con los cachelos.
     - «Caldeirada de pescado»: pimiento verde 50 g sofrito en el aceite. La ajada va en frase aparte, como en la merluza, para que la adaptación a SIBO cambie el ajo y deje el pimiento.
     - El pimiento verde se calcula con la entrada del pimiento rojo, la única que hay en la tabla, como el resto de la app.
     - Los ids siguen siendo los del nombre de la hoja.
     - Los huevos a la flamenca, sin tocar.
   - Ficha: rol rotativo. energiaCocina por el tiempo (≤30 min bajo, ≤75 medio, más alto). leftoverQuality y shelfLifeDays, los más bajos de los platos con el mismo plateType y la misma proteína. batchable, solo si la hoja dice que deja comida para otro día y hay un precedente así batchable. Sin precedente: baja, 1 día y no batchable, marcados como provisionales en la ficha.
   - claveP: la proteína que más aporta según la tabla. Si otra se queda a menos del 10 %, manda el ingrediente que define el plato, el que el nombre dice primero (Javi, 2026-12-17). Solo pasa en el potaje de garbanzos con espinacas y bacalao (bacalao 14,6 g, garbanzos 14,4 g): claveP garbanzos, legumbre. Sigue fuera para quien no toma pescado y para vegetarianos, porque el filtro lee el bacalao del texto, y no va a la cena. La tortilla de atún (11 %) y el revuelto de gambas (18 %) quedan por encima del 10 % y salen huevo.
   - tempFeel explícito.
   - satietyScore, digestiveLoad y energyDensity son provisionales: engine2 no los lee para decidir.
5. **No entran ahora.** Los 15 ocasionales del lote 1: el capricho no se activa, y quedan pendientes, no como rotativos. También quedan fuera cinco platos que piden un ingrediente en un estado que la tabla no tiene:
   - redondo frío y ropa vieja: ternera ya guisada;
   - tortilla de grelos: grelos cocidos;
   - tomates rellenos de carne: arroz blanco cocido;
   - tomates rellenos de sardinas: sardinas en lata.

   Pasan al lote 2.
6. **Sin cambios:** D-111 (huevos), el tope de ternera (2 por semana por proteína) y el motor viejo.

Código: `src/engine2/nutrientes/{alergenos,dietas,fodmap}.js`, `src/plan/engine2App.js`, `src/engine2/dishes/bases.js`, `src/engine2/walk/{runWalk,legumbre,alternativa}.js`, `src/plan/{catalogo,platosDieta}.js`, `src/engine2/dishes/compositionResolver.js`, `src/plan/textos/componer.js`, `src/data/{GRUPOS_VARIANTES,RECETARIOS_COMBOS}.js`. `checkDuplicates` (`FREEFORM_COMBOS.js`) ya no cuenta como duplicado dos variantes del mismo grupo.

De paso, un arreglo en la adaptación a SIBO (`fodmap.js`, limpieza final): con «el azafrán y, al hervir» quedaba «azafrán , al hervir», y adaptar dos veces no daba lo mismo.

Tests: `filtrosRecetarios.test.js`, `especiesRecetarios.test.js`, `runWalk.grupoVariantes.test.js`, `gruposVariantes.test.js`, `recetariosCombos.test.js`. Las reglas generales se prueban con el catálogo actual; el de antes se conserva solo para semanas concretas:
- `cremaVentana.test.js`: la regla de D-122 en semanas reales, con los dos catálogos. Con el actual, en esas 120 semanas ninguna crema se repite, así que se añade un caso que fuerza la pareja (todas las cenas que no son crema, como recientes) y comprueba la pareja y el cambio de una de sus comidas.
- `textosEngine2.test.js`: los tres tests del plan, con los dos catálogos.
- `racionesDoble.test.js`: el caso con nombre de omni-1434 cambia de semana con el catálogo (118 en `main`, 103 ahora). El test pide que haya algún domingo y la regla general no cambia.
- `guarnicionSemana.test.js`: la muestra de sin-pescado pasa de 12 a 15 semanas, para que el tope de 3 legumbres actúe (en la 74).
- `gruposVariantes.test.js`: los grupos de los platos que ya estaban, sin los `rec_`.

Efecto (banco, línea base regenerada; medición de 100 semanas por perfil en `scripts/recetarios/medicion-100.md`)
- Los menús cambian en todos los perfiles que pueden comer algún plato nuevo.
- Platos nuevos que puede recibir cada perfil: estándar 59, sin gluten 40, SIBO 47, sin pescado 36, vegetariano 9 y vegano 4.
- Ninguna repetición dentro de la semana ni de la anterior. Ninguna pareja de variantes en la misma semana. Ternera: 2 por semana como máximo, con 1 guiso como máximo.
- Pescado, semanas con 4: estándar 0 %; sin gluten 8 % → 5 %; SIBO 8 % → 10 %. Nunca 5.
  - En todas, el cuarto es la cena del domingo y actúa la vuelta atrás que ya existía (`tope_pescado_semana_cede_d099`).
  - El cuarto nunca es un plato nuevo; los nuevos solo están entre los tres primeros (en 4 de 5 semanas de sin gluten y 4 de 10 de SIBO).
  - **Aceptado (Javi, 2026-12-17):** la cuarta ración de pescado, ocasional, en la cena del domingo. D-099.3 sigue por delante del tope (decisión del 2026-11-16); no se implementa la propuesta de mantener el tope y relajar la separación por proteína.
- Solo el poke no sale nunca en ningún perfil. Los cuatro platos con verdura añadida ya salen.
- Huevo secundario que sube de 1 a 2 (en 100 semanas): estándar 29 → 34, sin gluten 0 → 15, SIBO 0 → 1. Antes era la sopa castellana; ahora también las ensaladas de patata con atún, de arroz con atún y de garbanzos aliñados.
- Usuarios actuales: la semana en curso está guardada y no se recalcula al abrir la app; el catálogo nuevo entra en la semana siguiente o cuando el usuario cambia una comida, regenera, hace el check-in o cambia el perfil.

Pendiente (PR aparte; este PR, el del lote 1, se fusiona tal cual cuando Javi pase `pdb.characterization`)
- Los 77 platos que no han entrado, con su motivo y la propuesta para cada grupo: `scripts/recetarios/fuera-lote1.md`. Incluye la frecuencia ocasional con filtros y semilla, sin implementar, y qué hacer con los primeros.
- **Adaptación a SIBO que borra más que el ajo** (resuelto en D-125) (ya estaba antes de este lote; `fodmap.js`, las reglas de «dora / sofríe / saltea el ajo…» y «añade el ajo…»). Cambian la frase entera hasta el punto por «Calienta aceite aromatizado con ajo» o «añade 1 cda de aceite aromatizado con ajo», y se pierde lo demás.
  - Pasa en 13 platos, 11 de ellos disponibles para SIBO.
  - El pimentón, que la guía AEG permite, se pierde en 3: merluza a la gallega, caldeirada y alubias blancas estofadas (esta, fuera para SIBO por la legumbre).
  - En 4 guisos de plantilla se pierden también el perejil, la guindilla, la cebolla, el agua y el tiempo de cocción: ternera (2), conejo y crema de zanahoria con bacalao.
  - Otros: las gambas del pad thai y del revuelto de gambas, el tomate y la albahaca de los gnocchi, el pimiento de la paella y el jengibre del wok.
- Lote 2, con `bedca.json` en solo lectura: tabla de entradas propuestas por ingrediente y redacción de los diez «Ensalada — 150 g».
- Los 16 primeros y guarniciones, el pez espada, los 29 ocasionales (15 del lote 1 y 14 del lote 2) y los cinco platos del punto 5.
- Activar el capricho. Ese hueco tendrá que respetar el tope de pescado y la separación por proteína.
- La alternativa que cambia una comida de una pareja de cremas puede traer otra crema del mismo vegetal fuera de la ventana (ya estaba pendiente en D-122).
- `pdb.characterization` pasa con valores ficticios de localhost en la línea de comandos (37/37, igual que en `main`); falta pasarlo en un entorno con `.env.local` o en CI (el repo no tiene CI).
- Falsos positivos de los filtros:
  - champiñones → frutos secos; repollo → carne; «lomo» en los pescados → cerdo; «cocido» → cerdo y legumbres. Ya estaban.
  - Con los platos nuevos: «Albóndigas de pescado» sale como carne.
- Lo opcional que pasa a la receta sigue contando para los filtros: el jamón de los huevos escalfados y de los revueltos con espárragos deja esos platos fuera para vegetarianos.

Estado resultante
Implementado en la rama, sin merge.

## D-125 — [2026-12-17] SIBO: el ajo se quita sin sustituto y solo el trozo del ajo (revierte D-113)

Decide: Javi (2026-12-17). Rama `motor/fix-fodmap-frase`.

Contexto
- La adaptación a SIBO (`src/engine2/nutrientes/fodmap.js`) cambiaba la frase entera del ajo, hasta el punto, por «Calienta aceite aromatizado con ajo (sin trozos)» o «añade 1 cda de aceite aromatizado con ajo». Se perdía lo que iba después del ajo en 13 platos, 11 de ellos disponibles para SIBO (lista en D-124, Pendiente): el pimentón de la merluza a la gallega y de la caldeirada, las gambas del pad thai y del revuelto, y el agua, la cebolla y la cocción de los guisos de plantilla.
- D-113 hacía que, con SIBO, el aceite aromatizado con ajo sustituyera al aceite de cocinar del plato, para que no hubiera dos aceites.

Por qué revierte D-113
La guía de la AEG (Asociación Española de Gastroenterología) de dieta baja en FODMAP dice que con SIBO no se debe ingerir ni cocinar con ajo. Por eso Javi decide que, para SIBO, el ajo se quite sin sustituto y se cocine con el AOVE normal del plato, en vez de usar aceite aromatizado con ajo: no se usa ni como sustituto ni en el texto. Sin aceite aromatizado no queda nada que sustituir. El problema que resolvía D-113 (una segunda ración de aceite sin cantidad) no vuelve, porque la adaptación ya no añade ni cambia ningún aceite: el del plato se queda con su nombre y su cantidad. Se retira el código de D-113 (sustitución en la compra y texto coherente con ella).

Decisión
1. Con SIBO, el ajo se quita sin sustituto. En la compra se quitan las líneas que solo son ajo («Ajo (2 dientes)», «Ajo en polvo»); de «Ajo y perejil» queda «Perejil» (antes se perdía la línea entera). El aceite de cocinar no se toca: el AOVE sigue siendo AOVE, el girasol sigue siendo girasol.
2. De cada frase se quita solo el trozo del ajo y se conserva el resto:
   - «Dora el ajo laminado en el aceite, aparta del fuego y añade el pimentón» → «Calienta el aceite, aparta del fuego y añade el pimentón». Lo que solo describe el ajo («hasta dorado», «sin que dore») se va con él.
   - «… y añade el ajo picado» → fuera ese trozo; «Saltea ajo y gambas» → «Saltea gambas».
   - «limón, orégano y ajo» → «limón y orégano»; «sal y ajo, perejil y guindilla» → «sal, perejil y guindilla».
   - La ajada (ajo dorado y pimentón) pasa a «el aceite con pimentón».
3. Platos con el ajo en el nombre:
   - **Excluido de SIBO:** «Pollo al ajillo con patatas nuevas». Lleva 8 dientes de ajo enteros: sin ellos el plato pierde el sentido. Se excluye por nombre («pollo / champiñones / setas al ajillo», `protagonistaFodmap`).
   - **Pasta al ajillo** (con atún, huevos, pollo, gambas y merluza): el aliño es ajo, perejil y guindilla, y la receta y la compra ya llevan el perejil y la guindilla. «Pasta integral al ajillo con gambas» → «Pasta sin gluten con gambas, perejil y guindilla».
   - **Conejo y gambas «al ajillo»** (nombre que les da D-105 a los guisos y salteados de plantilla con ajo, perejil y guindilla): son un guiso o un salteado con perejil, guindilla y cebolla. «Conejo al ajillo con zanahoria y arroz blanco» → «Conejo con perejil y guindilla con zanahoria y arroz blanco».
   - **Legumbres al ajillo:** el mismo cambio de nombre, aunque no se ofrecen con SIBO (legumbre).
   - **Aliños con ajo en el nombre** («con limón, orégano y ajo», «con ajo, perejil y guindilla», «con pimentón ahumado y ajo», «salsa de ajo, perejil y guindilla»): el nombre queda sin el ajo y coincide con la receta.
   - **Merluza a la gallega, caldeirada y bacalao con grelos:** conservan el pimentón; la ajada pasa a aceite con pimentón.
4. Planes guardados con el aceite aromatizado de D-113: si se vuelven a adaptar, «aceite aromatizado con ajo» pasa a AOVE con su cantidad y la línea antigua «(opcional)» se quita. El medidor sigue leyendo el aceite aromatizado como AOVE.
5. Si tras adaptar queda la palabra «ajo» en un texto, el plato no se ofrece (`fodmapRestante` ya no descuenta el aceite aromatizado). En el catálogo actual no queda en ninguno.
6. El aviso de la app con SIBO dice «sin ajo», sin «(aceite aromatizado con ajo)».
7. Tests:
   - `src/plan/tests/siboFraseAjo.test.js`: los 13 platos, con el paso afectado tal como queda; cada paso conserva todas sus palabras menos las del ajo. Con el código anterior fallan 26 de sus 27 casos.
   - `src/plan/tests/siboSinAjo.test.js` sustituye a `siboAceite.test.js` (D-113).

Medido
- **Catálogo**, 347 platos con las reservas de dieta: fuera de las frases con ajo solo cambian 8 textos. En 5 platos (pad thai, wok, gyozas, teriyaki y bibimbap) el aceite de girasol vuelve a ser girasol; en 2, la línea «Ajo y perejil» conserva el perejil (albóndigas de ternera y de pescado).
- **Platos que se ofrecen con SIBO:** 284 → 285.
  - Sale «Pollo al ajillo con patatas nuevas».
  - Entran «Redondo de ternera en su salsa con arroz blanco» y «Bacalao con grelos y cachelos». Antes la adaptación les dejaba «el ajo en trozos» y «ajada (ajo dorado…)», y ese ajo los excluía.
- **Banco, perfil `sibo-2000`**, 8 semanas, 224 comidas:
  - Comidas con aceite aromatizado: 51 → 0.
  - Cambian de plato 93 comidas. El cambio viene solo de los 3 platos que entran o salen. Control: con el código nuevo y el conjunto de platos de antes, no cambia de plato ninguna comida y solo cambia el texto de esas 51. Ninguno de los 3 platos sale en los menús de estas 8 semanas.
  - Desvío de la semana: de −1,8…−0,4 % a −2,5…−0,9 %, dentro de ±5 %.
  - Platos vetados: 0.
  - Los demás perfiles del banco no cambian.
  - Línea base regenerada en el mismo commit.

Estado resultante
Una persona con SIBO ve las recetas enteras sin el ajo, cocinadas con el aceite del plato y con la cantidad de la compra.

## D-126 — [2026-12-17] Platos de los recetarios, lote 2: 67 platos, ocasionales y entradas BEDCA nuevas

Decide: Javi (2026-12-17). Rama `datos/platos-recetarios-lote2`. Sigue a D-124; la lista de partida es `scripts/recetarios/fuera-lote1.md`.

Decisión
1. **Entradas de la tabla** (BEDCA de OneDrive, en solo lectura y sin subirlo; `src/engine2/nutrientes/fuentesBedca.js` e `ingredientes.js`; `composicion.js` regenerada con el mismo `bedca.json`, sha256 `402956be…`):
   - Las 26 del punto 1a de `fuera-lote1.md`: apio, cerveza, piñones, almejas, pulpo cocido, sepia, vino tinto, costilla de cerdo, cordero (y la costilla de cordero para las chuletillas), vino dulce, pasas, palometa, caballa, jurel, langostinos, naranja, maicena, polenta (harina de maíz), avellanas, kale, rabanitos, brotes verdes (canónigos), trucha, castañas, manzana y alcaparras.
   - Magro de cerdo → «chuleta, parte magra» (2697). Lacón: la entrada 2274, que ya estaba.
   - Cocinados: ternera asada (989, el redondo frío), ternera estofada (997, la ropa vieja) y sardinas en aceite (2632).
   - **Arroz cocido:** «Arroz, hervido» (2661) de BEDCA trae valores de arroz seco (392 kcal con un 4 % de agua). Se calcula como receta: arroz seco (2660) cocido, 100 g dan 275 g, es decir, ×2,75 (140 kcal por 100 g). Aprobado por Javi en la revisión del PR #40.
   - Alcaparras: despreciables (1 cdita, 4 g), como el vino blanco y el eneldo.
   - Cerveza y vinos cuentan su energía pero son fijos en las raciones (grupo condimento). La maicena es fija como la harina (`SIEMPRE_FIJO` de `raciones.js`).
2. **Lector** (`leerComida.js`): tinta de calamar como condimento, sin gramos de proteína; habas tiernas → habitas; placas de canelón → pasta seca; las especies y entradas nuevas.
3. **Platos (67, `generar.mjs`).** 126 en total.
   - Los 39 del lote 2. Las empanadillas de atún (60) se quedan fuera, con los ocasionales, sin hojaldre para las obleas.
   - Los 15 ocasionales del lote 1.
   - Los 5 que pedían un ingrediente cocinado. La tortilla de grelos se escribe con grelos crudos, cocidos en el paso 1.
   - Primeros como plato único:
     - Tal cual o con más proteína: lomo con manzanas (44) y chuletillas (14), con la patata fija; sopa de pescado con 150 g de pescado (33); caldo de gallina con 100 g de pollo y el ½ huevo duro fijo (116).
     - Con proteína añadida: judías verdes con tomate y 2 huevos duros (38), judías verdes con jamón y huevo escalfado (115), acelgas con patata, pimentón y huevo escalfado (39), repollo con patatas y 80 g de lacón (114). El título dice lo añadido; el id es el de la hoja.
   - Fuera: guisantes con jamón (5, con los primeros pendientes y sin cambiar el motor); calabacines (111) y berenjenas gratinados (112); sopas de verduras (36) y de puerros (37); coliflor (41); alcachofas (113); patatas con almejas (40); pez espada (101).
   - «Ensalada — 150 g» → lechuga 100 g y tomate 50 g, sin cebolla. «Ensalada — 100 g» → 65 + 35 g, en la misma proporción. «Ensalada verde» → solo lechuga. «Ensalada de tomate y cebolla — 200 g» → tomate 150 g y cebolla 50 g.
   - Almejas: un 25 % de la concha es carne, como los mejillones. Costilla de cerdo y jarrete, con su carne sin hueso.
   - Platos «Sí» sin gluten con pasta, fideos o pan rallado: se escriben «X sin gluten» en la compra, la receta y el título («Espaguetis sin gluten al pesto…», «Fideos sin gluten a la cazuela…»), que es lo que lee el filtro de gluten.
   - Aprobados por Javi en la revisión del PR #40: la ensalada de 100 g en 65/35, el chorizo como proteína propia y el arreglo de «pollo»/«repollo».
   - Proteína principal (claveP): chorizo, jamón, lacón, cordero, habas y las especies nuevas, cada una con su nombre. El chorizo deja de contar como cerdo: así el cerdo cocinado de un ancla no se aprovecha en unos macarrones con chorizo.
4. **Ocasionales** (`src/engine2/walk/ocasional.js`). Los 29 platos que la hoja marca «Ocasional» llevan `ocasional: true`. Solo filtros y semilla:
   - Como mucho 1 por semana entre comidas y cenas.
   - Cada uno solo en 1 de cada 2 semanas: elegible si `hash(seed + id) % 2 === 0`, y la seed ya es `hash(usuario + semana)`. La propuesta era 1 de cada 4. Javi lo sube a 2 tras ver la primera medición (revisión del PR #40), en la que salían demasiado poco. Regenerar la semana (sufijo `:regenN`) no cambia qué ocasionales son de esa semana.
   - Si un hueco se queda sin candidatos, el filtro cede antes que repetir un plato (`ocasional_admitido`).
   - Actúa en los huecos de comida y cena del walk, en el ancla de ingrediente base (`expandWeekArc`) y en la alternativa de la app. La causa queda en la evidencia (`ocasionales: descarta N candidatos…`) o en el log.
5. **Arreglos que salieron al medir:**
   - El ancla de pollo tomaba «repollo» como pollo (`llevaBase`: `\bpollo`). Lo destapó el caldo gallego con el catálogo nuevo: un día de aprovechar sin pollo. Afectaba también a dos platos nuevos con repollo.
   - La cantidad que se guarda del ancla cuenta el magro, la costilla de cerdo y la ternera ya cocinada (`CLAVES_BASE` de `componer.js`).
6. **Tests:**
   - `runWalk.ocasional.test.js`: elegibilidad, tope, cesión, determinismo, el catálogo de la app y la alternativa.
   - `recetariosCombos.test.js`, al día con el lote 2.
   - Casos que dependen de la semana o del catálogo:
     - `cremaVentana`: el caso forzado pasa de las semanas 60-63 a las 63-66. Con el catálogo nuevo, las semanas 60 y 62 dejan la regla sin aplicar (`crema_repetida_sin_aplicar`). La regeneración del test usa ahora la semana de cada plan; antes, por error, usaba `60 + k`.
     - `topePescadoCede`: que el tope cede se prueba con el catálogo sin recetarios; las reglas, con los dos.
     - `racionesDoble`: a 3714 kcal, una comida doble con todo en su máximo (legumbre en su tope y segundo en 300 g) puede quedar por debajo del 95 %, nunca del 90 %. El caso es la semana 63, miércoles: 1400 de 1486 kcal. La excepción vale solo para ese caso (Javi, revisión del PR #40).

Medido
- **Banco:** línea base regenerada. Control con el código nuevo y los 59 platos de antes: ninguna de las 96 semanas cambia de plato. Solo cambian tres contadores: textos sin cantidad en los perfiles vegetariano y vegano (+4 cada uno) y el desvío máximo vegano (6,5 → 6,6 %). Lo más probable es que venga de la maicena de los platos veganos, que antes se leía como condimento; no está comprobado plato a plato. Ida y vuelta de cantidades: 17 pruebas fuera (antes 10). Las 10 de siempre son de la hamburguesa con queso en lonchas. Las 7 nuevas, de «Huevos encapotados» (fila 25), cuya ficha pide «Huevos (2½)» con el medio huevo para rebozar: al ajustar, el lector relee los 2½ huevos. Partir el huevo en dos líneas rompe el ½ huevo fijo de D-112. **Pendiente** (Javi, revisión del PR #40).
- **100 semanas por perfil:** `scripts/recetarios/medicion-100-lote2.md`.
  - Ningún plato repetido; ninguna variante del mismo grupo en la misma semana.
  - Semanas con 4 pescados: sin gluten 5 → 0, SIBO 9 → 3. Las 3 de SIBO son la cesión de D-099.3 en la cena del domingo, como en el lote 1.
  - Ocasionales, con 1 de cada 2: nunca más de 1 por semana y el filtro no cede nunca.
    - Semanas con uno: estándar 37 %, sin gluten 36 %, SIBO 32 %, vegetariano 5 %, sin pescado 52 %.
    - No salen nunca en 100 semanas: 13 de 29, 11 de 21, 12 de 24, 0 de 4 y 13 de 24.
    - Con 1 de cada 4 eran 17–32 % de las semanas y, en estándar, 21 de 29 que no salían nunca.

Estado resultante
El catálogo tiene 126 platos de los recetarios, 29 de ellos ocasionales, que salen como mucho uno por semana.

## D-127 — [2026-12-17] Quitar ingredientes en vez de quitar platos; intolerancias a lactosa y gluten con la versión «sin» (amplía D-103, D-104 y D-110)

Decide: Javi (2026-12-16 y 2026-12-17; quinoa y croquetas, en la revisión del PR #41). Rama `motor/quitar-ingredientes`, PR #41. Datos: `sustitutos.csv` e `ingredientes-por-plato.csv` de Javi (`scripts/quitar-ingredientes/generar.mjs` → `src/data/sustitutos.js` y `src/data/protagonistas.js`).

Decisión
1. **Alimento eliminado** (la persona no come X): el plato se adapta en vez de desaparecer, salvo que X sea su protagonista.
   - **Protagonistas.** El plato no sale si X toca un protagonista:
     - platos redactados, de dieta y de los recetarios: los de `protagonistas.js`;
     - proteína añadida por el catálogo, también protagonista: el huevo en las filas 38, 39 y 115 de la hoja y el lacón en la 114;
     - plantilla: la proteína de la tupla;
     - siempre: la proteína principal de la ficha (`claveP`).
   - **Adaptación** (`src/plan/quitar.js`, dentro de `adaptarSiProcede`, después de la dieta y de SIBO):
     - cada línea de la compra con X se quita o se cambia;
     - manda primero lo que dice el plato en `protagonistas.js` y, si no, la tabla general `sustitutos.js`; gana la primera fila que casa;
     - los 7 sustitutos de la hoja escritos como frase siguen la tabla de la propuesta;
     - el sustituto es la primera opción que la persona come, que no esté ya en el plato y que valga cocinada si el plato la cocina (el pepino, solo en crudo). Si no queda ninguna, se quita;
     - la compra conserva los gramos y el medidor recalcula;
     - del texto se quita o se cambia solo el trozo afectado, como en D-125: con el artículo, «medio/media» y el participio concordados, y sin las oraciones cuyo único objeto es X ni los «Opcional: …» que lo nombran;
     - el título cambia con el resto.
   - **Plantilla.** Si X es la verdura o el hidrato de la tupla y la tupla con la pieza cambiada ya está en el catálogo, el plato no sale: ya sale el otro.
   - **Red de seguridad.** Si tras adaptar X sigue en algún texto, el plato no sale (`_fueraQuitar`).
2. **Intolerancias** (corrección de Javi del 2026-12-17: no se tratan como alimentos eliminados):
   - **Huevo:** se adapta quitándolo, como un alimento eliminado.
   - **Lactosa:** no se quita ningún lácteo. Cada uno pasa a su versión sin lactosa: queso → «queso … sin lactosa» (mozzarella, parmesano, feta…), leche, yogur, nata, mantequilla y bechamel → «… sin lactosa». Las croquetas de jamón (y las demás croquetas) → «Croquetas de jamón sin lactosa», en la compra, el nombre y el resto del texto, igual que con el gluten. La proteína del plato no cambia.
   - **Gluten (celíaco):** cada ingrediente con gluten pasa a su versión sin gluten, no a otra cosa:
     - harina → harina sin gluten (no maicena);
     - pan, pan rallado y picatostes → «… sin gluten»;
     - masa de empanada o de pizza, obleas y placas de canelón o de lasaña → «… sin gluten»;
     - pasta, fideos y gnocchi → «… sin gluten»;
     - salsa de soja → «Salsa de soja sin gluten, tamari»;
     - cerveza → cerveza sin gluten;
     - bulgur y cuscús, que no tienen versión sin gluten → quinoa, también en el nombre visible («Falafel con tabulé de quinoa…»); «hidrata el bulgur» pasa a «cuece la quinoa».

     Solo se queda fuera lo que no tiene versión sin gluten ni sustituto: el seitán.
     El control final sigue: la lista explícita de Javi y después `alergenosDeTexto`, con el texto completo del plato adaptado. Ninguno de los dos cuenta como gluten «X sin gluten», el tamari, el trigo sarraceno ni la pasta, los fideos o la harina de arroz, maíz o legumbres (excepciones en `alergenos.js` y `quitar.js`).
   - **Frutos secos, sésamo, pescado, marisco y soja:** siguen quitando el plato entero.
3. **SIBO + alimento eliminado.** El filtro del catálogo mira el texto ya adaptado (dieta, SIBO y quitar). Con SIBO y «sin ajo» salen los mismos platos que con SIBO solo.
4. **Sugerencia de la comida libre.** Se adapta al perfil como cualquier plato, también su nombre.
5. **Fuera de este cambio:**
   - desayunos y tentempiés (otro PR);
   - comidas sin datos del plato: el filtro de siempre;
   - platos que pierden la gracia al quitar sus aromáticos: pendientes.
6. **Arreglos de paso:**
   - la frase rota de la ensalada de garbanzos aliñados: ahora «Opcional: atún al natural, 50 g (1 lata pequeña).», en `scripts/recetarios/generar.mjs`;
   - el lector lee «pan … sin gluten» como pan sin gluten.
7. **Rendimiento.** Las expresiones de cada alimento quitado, la lista de quitados del perfil y la comprobación de un alérgeno (`tieneAlergeno`) se compilan o calculan una vez, no con cada plato del catálogo.

Medido (`scripts/banco/medicion/quitar-ingredientes/resumen.md`)
- **Perfil estándar**, platos de comida o cena que quedan:
  - sin ajo 155 → 365;
  - sin cebolla 241 → 366;
  - sin tomate 243 → 321;
  - sin huevo 289 → 312;
  - sin guisantes 361 → 367;
  - sin queso 338 → 348.
- **Celíaco:** 269 → 367, el catálogo entero; no queda fuera ningún plato. El seitán solo sale en platos veganos: con celíaco y dieta vegana, los 5 de seitán quedan fuera. Hoy no hay ningún plato con cuscús.
- **Sin lactosa:** 315 → 367, el catálogo entero; no queda fuera ningún plato.
- **Días sin proteína en el banco:**
  - sin lactosa: 8 en main, 13 en la primera versión, 10 con la versión «sin» y 11 con las croquetas. El medidor lee los mismos ingredientes con los mismos gramos; los días de más vienen de que el walk elige entre 52 platos más;
  - celíaco: 16 en main, 18 ahora;
  - las croquetas de jamón tienen poca proteína (15-19 g en la comida): están en 1 de esos 11 días y en 2 de los 18.
- **`generarPlan`, una semana, media de 10** (main → rama):
  - sin restricciones: 129 → 127 ms;
  - sin huevo: 98 → 122 ms;
  - sin ajo: 85 → 193 ms;
  - celíaco: 115 → 220 ms.

  Lo que sube es unos 50 ms de adaptar el catálogo entero en `filtrarCatalogo`. El resto viene de que hay más platos: con todos los platos, el walk tarda lo mismo que en el perfil sin restricciones.
- **Línea base del banco**, regenerada:
  - celíaco, sin lactosa y sin atún cambian de menú;
  - en SIBO y la vegana cambia solo la sugerencia del sábado, ahora adaptada;
  - en los omnívoros y el ancla, solo la frase arreglada.

Pendiente
- Platos que pierden sus aromáticos (con ajo y cebolla a la vez, 2 pierden 3 o más contando la cebolla).
- Desayunos y tentempiés.

Estado resultante
Quitar un alimento ya no vacía el catálogo: el plato se adapta salvo que lo quitado sea su protagonista. Con intolerancia a la lactosa o al gluten, el plato es el mismo, con cada ingrediente en su versión «sin».

## D-128 — [2026-12-21] SIBO: más alimentos que no se ofrecen y cambios de salsas y básicos, según la guía de la AEG (extiende D-104)

Decide: Javi (2026-12-21). Rama `motor/sibo-guia-aeg`. D-104 y D-125 siguen vigentes.

Contexto
La guía de la AEG de dieta baja en FODMAP nombra alimentos que la adaptación a SIBO dejaba pasar. El archivo con el resumen de la guía no estaba disponible al implementar: la lista es la del encargo de Javi.

Decisión
1. **No se ofrecen** (`RESTANTE` en `fodmap.js`): soja texturizada, bebida de soja (también «leche de soja»), tofu sedoso, requesón, ricotta, cuajada, kéfir, almendra, pasas (ya estaban), dátiles, orejones e higos secos. No afecta al tofu firme, la salsa ni los brotes de soja, los higos frescos, ni a «casi cuajada» en las tortillas.
2. **Cambian** (`CAMBIOS`), solo el trozo afectado de cada frase, como en D-125:
   - vinagre balsámico o de Módena → vinagre de vino («vinagreta de Módena» → «vinagreta de vinagre de vino»);
   - leche evaporada → leche sin lactosa. Antes quedaba «leche sin lactosa evaporada»;
   - tomate frito → tomate triturado casero;
   - caldo → «caldo casero sin cebolla ni ajo»; mayonesa → «mayonesa sin ajo».
3. **El caldo conserva de qué es:** «Caldo casero de pescado sin cebolla ni ajo». Así el control de alérgenos sigue viendo el pescado en quien tiene SIBO y alergia. El fumet se trata igual. El caldo que ya está en la olla («cubre con el caldo») y los platos que se llaman caldo («caldo gallego») no se tocan.
4. **«Sin ajo» y «sin cebolla ni ajo» no cuentan como ajo ni cebolla,** ni para SIBO ni en los alimentos eliminados (`eliminadoEn`). Sin esto, SIBO con «sin ajo» perdía 8 platos más.
5. No queda «aromatizado» en ningún texto adaptado.

Medido (`scripts/banco/medicion/sibo-guia-aeg/resumen.md`)
- SIBO: 305 → 301 comidas y cenas, 25 → 22 desayunos, 12 → 9 tentempiés. No entra ninguno.
- SIBO + vegetariana, 67 → 56; SIBO + vegana, 24 → 18. La semana sigue saliendo entera con engine2.
- Banco: solo cambia `sibo-2000`; línea base regenerada. 0 comidas con vetados.

Tests: `src/plan/tests/siboGuiaAeg.test.js`.

Pendiente
- **Aviso a las 4 semanas:** no hay dónde guardar la fecha de activación. Propuesta en el resumen, a la espera de Javi.
- **Topes de cantidad por verdura:** gramos medidos en el resumen; faltan los límites de la guía.
- **Alioli:** lleva ajo y se sigue ofreciendo con SIBO en la fideuá.
