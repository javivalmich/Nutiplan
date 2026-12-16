# Los 77 platos de la hoja que no han entrado en el lote 1 (2026-12-17)

> **Al día tras el lote 2 (D-126, 2026-12-17):** de estos 77 han entrado 67. En el catálogo hay 126 de los 136. Siguen fuera 10, con su motivo en `FUERA` de `scripts/recetarios/generar.mjs`:
> - empanadillas de atún (60): con los ocasionales, sin hojaldre para las obleas;
> - guisantes con jamón (5): con los primeros pendientes, sin cambiar el motor;
> - calabacines (111) y berenjenas gratinados (112);
> - sopas de verduras (36) y de puerros (37);
> - coliflor (41) y alcachofas (113);
> - patatas con almejas (40);
> - pez espada (101).

Hoja `platos-nuevos.json`: 136 platos. En el catálogo, 59 (D-124). Faltan 77:

| Grupo | Platos | Motivo |
|---|---|---|
| Lote 2 | 40 | Alguna línea que la tabla de la app no reconoce |
| Ocasionales del lote 1 | 15 | El capricho, su hueco natural, está retirado |
| Primeros y guarniciones | 16 | Papel distinto de «Plato único» en la hoja (14 primeros o guarniciones y 2 segundos) |
| Ingrediente cocinado sin entrada | 5 | Piden un ingrediente en un estado (guisado, cocido, en lata) que la tabla no tiene |
| Pez espada | 1 | Fuera hasta que Javi lo decida |

Las entradas BEDCA de este documento son candidatas, vistas en `bedca.json` (OneDrive, solo lectura). No se ha añadido ninguna a la tabla: eso es el lote 2.

## 1. Lote 2 (40)

Qué falta, por tipo de arreglo. Entre paréntesis, la entrada candidata de BEDCA. 14 de los 40 son ocasionales; van con la propuesta del punto 2.

### a) Un ingrediente sin entrada en la tabla de la app, que BEDCA sí tiene (26 platos)

| Fila | Plato | Falta | Candidata BEDCA |
|---|---|---|---|
| 4 | Habas salteadas con jamón y huevo escalfado | «Habas tiernas»: solo el alias a `habitas`, que ya está en la tabla (aprobado) | — |
| 11 | Jarrete de ternera guisado (ossobuco) con puré · *ocasional* | Apio | 2366 Apio, crudo |
| 17 | Pollo guisado con cerveza y cebolla | Cerveza | 2437 Cerveza con alcohol |
| 66 | Ternera guisada con cerveza | Cerveza | 2437 |
| 19 | Pollo guisado con pimientos, tomate y piñones | Piñones | 2244 Piñón |
| 26 | Merluza en salsa verde | Almejas | 2640 Almeja |
| 49 | Espaguetis con almejas y guisantes | Almejas | 2640 |
| 105 | Arroz con almejas | Almejas | 2640 |
| 30 | Pulpo á feira con cachelos · *ocasional* | Pulpo cocido | 2374 Pulpo, hervido |
| 32 | Sepia guisada con patatas | Sepia (choco) limpia | 2635 Sepia |
| 54 | Ternera estofada al vino tinto con patatas | Vino tinto | 2465 Vino tinto |
| 79 | Pollo al vino tinto | Vino tinto | 2465 |
| 74 | Costillas de cerdo guisadas con patatas · *ocasional* | Costilla de cerdo | 2258 Cerdo, costilla, crudo |
| 77 | Cordero estofado con patatas · *ocasional* | Cordero para guisar | 2267 Cordero, parte sin especificar (o 2266 costilla): hay que elegir |
| 80 | Pollo guisado con vino dulce y pasas · *ocasional* | Vino moscatel, pasas | 2463 Vino dulce, tipo oporto; 2251 Uva pasa |
| 96 | Palometa al horno | Palometa | 830 Palometa, cruda |
| 97 | Caballa a la plancha con ensalada | Caballa | 2319 Caballa, cruda |
| 98 | Jurel al horno con patatas | Jurel | 818 Jurel, crudo |
| 106 | Brochetas de langostinos con verduras · *ocasional* | Langostinos | 2340 Langostino |
| 121 | Salmón con ensalada de rúcula y naranja | Naranja | 2235 Naranja |
| 128 | Espinacas a la crema con huevo | Maicena | 1012 Almidón de maíz |
| 131 | Polenta con boloñesa de ternera | Polenta | 2644 Harina de maíz |
| 132 | Espaguetis al pesto de avellanas con pavo · *ocasional* | Avellanas | 2219 Avellana |
| 135 | Hamburguesa de conejo con boniato y kale · *ocasional* | Kale | 852 Col rizada, cruda |
| 137 | Sardinas al horno con ensalada de arroz | Alcaparras, rabanitos, brotes verdes | 2364 Alcaparra; 2415 Rábano; brotes: no hay entrada clara (2379 Canónigos se parece, pero no es lo mismo) |
| 29 | Trucha a la plancha con jamón y almendras | Trucha (y una «Ensalada», ver c) | 2636 Trucha |

### b) Necesitan una decisión antes de la entrada (6 platos)

| Fila | Plato | Qué hay que decidir |
|---|---|---|
| 71 | Cerdo guisado con pimientos | «Magro de cerdo (aguja o lomo)». Ya se decidió que el magro no se asimila al lomo. BEDCA no tiene «magro»; lo más parecido es 2697 Carne de cerdo de capa blanca, chuleta, parte magra. |
| 124 | Fideos a la cazuela con magro de cerdo | Igual (magro). |
| 75 | Cerdo con castañas · *ocasional* | Igual (magro), y además las castañas: 2187 Castaña, cruda. |
| 31 | Calamares en su tinta con arroz blanco | «Tinta»: hoy el lector la lee como calamar (`Tinta de calamar` → calamar) y sumaría sus gramos como proteína. Propuesta: leerla como condimento. |
| 43 | Canelones de carne · *ocasional* | «Placas de canelón»: BEDCA no tiene placas; la candidata es 1117 Pasta alimenticia, cruda. Hay que decidir si vale. |
| 60 | Empanadillas de atún al horno con ensalada · *ocasional* | «Obleas de empanadilla»: no hay entrada clara. 1060 Masa de hojaldre no es lo mismo, y 2619 Empanadilla es el plato ya hecho. Sin entrada, no entra. (Lleva además una «Ensalada», ver c.) |

### c) Una línea «Ensalada — 150 g» sin ingredientes (10 platos)

Hay que redactarla en ingredientes concretos (lechuga, tomate…), que la tabla ya tiene. Filas:
- 23 Tortilla de setas
- 25 Huevos encapotados · *ocasional*
- 29 Trucha con jamón y almendras
- 34 Calamares a la romana · *ocasional*
- 55 Croquetas de pollo · *ocasional*
- 60 Empanadillas de atún · *ocasional*
- 81 Pechugas rellenas de jamón y queso
- 85 Tortilla de champiñones
- 87 Tortilla de mejillones
- 92 Pastel de pescado

La 23 dice «Ensalada verde».

Recuento: 26 en (a), 6 en (b) y 10 en (c). Son 42 asignaciones para 40 platos porque la 29 y la 60 aparecen dos veces.

Avisos del lote 2:
- La fila 11 lleva apio, que es alto en FODMAP desde el commit de filtros: con apio, SIBO no lo recibirá.
- La fila 80 lleva vino dulce y pasas, también altos en FODMAP.
- La 31 (tinta) y la 103 (calamares rellenos, ocasional del lote 1) son marisco por la tinta y el calamar.

## 2. Ocasionales del lote 1 (15)

| Fila | Plato | Momento | Frecuencia en la hoja |
|---|---|---|---|
| 10 | Hojas de repollo rellenas de carne | comida | Ocasional (invierno) |
| 13 | Raxo con patatas y pimientos de Padrón | comida | Ocasional |
| 15 | Lacón con grelos y cachelos (sin chorizo) | comida | Ocasional (invierno) |
| 16 | Filete de ternera empanado con ensalada | comida o cena | Ocasional (rebozado) |
| 18 | Pollo en pepitoria con arroz | comida | Ocasional |
| 42 | Macarrones con chorizo y tomate | comida | Ocasional |
| 62 | Rollo de carne relleno de espinacas | comida | Ocasional |
| 65 | Ternera en leche | comida | Ocasional |
| 86 | Tortilla de patatas guisada | cena | Ocasional |
| 89 | Huevos fritos con patatas y pimientos | cena | Ocasional (frito) |
| 99 | Bacalao cocido con patata, zanahoria y alcachofas | comida | Ocasional |
| 103 | Calamares rellenos en su salsa | comida | Ocasional |
| 108 | Garbanzos con chorizo | comida | Ocasional |
| 110 | Lentejas con chorizo | comida | Ocasional |
| 119 | Arroz a la cubana | comida | Ocasional |

**Por qué se excluyeron.** El hueco pensado para lo ocasional es el capricho (un plato de `rol: capricho` a la semana). Está retirado desde el 2026-10-10: «el capricho de la semana es la comida libre del sábado» (`buildWeekArc.js`, causa `capricho_retirado`). Como rotativos, saldrían tanto como cualquier otro plato nuevo: en la medición, entre 1 y 12 veces en 100 semanas. Por eso quedaron fuera (decisión del 2026-12-16).

**Propuesta para que salgan poco, pero no nunca (sin implementar).** Solo filtros y semilla, sin pesos:
1. Entran como rotativos con una marca `ocasional: true` (los 15 y los 14 ocasionales del lote 2, cuando entren).
2. **Como mucho 1 ocasional por semana**, entre comidas y cenas. Es un filtro semanal, como el grupo de variantes: cuando ya ha salido uno, los demás salen del pool.
3. **Cada ocasional solo puede salir en 1 de cada 4 semanas.** Su semana se decide con la semilla: el plato es elegible si `hash(usuario + semana + id) % 4 === 0`. Así rota sin necesitar memoria de semanas anteriores (hoy solo se guarda la semana anterior). Es determinista y no puntúa nada: es un filtro.
4. Si un hueco se queda sin candidatos, el filtro ocasional se quita antes que repetir un plato, con su causa en el log (`ocasional_admitido`).
5. Los de temporada («invierno», «otoño») quedan como están: el motor hoy no filtra por temporada. Sería otra decisión.

Habría que medir el resultado en 100 semanas. La idea es que salga un ocasional cada una o dos semanas y que cada plato salga unas pocas veces al año. El «1 de cada 4» se puede ajustar.

La alternativa es reactivar el capricho solo para los ocasionales. Choca con la decisión del 2026-10-10 y con la comida libre del sábado, así que no la recomiendo.

## 3. Primeros y guarniciones (16)

**¿Tiene el motor hueco para un primer plato?** Solo uno: el de la legumbre en la comida doble (D-116). Es un compuesto de legumbre con verdura de primero, y de segundo un plato de ave o carne con verdura, en los días de legumbre sorteados (D-117). No hay hueco de primero para una sopa ni para una verdura, ni en la comida ni en la cena.

| Fila | Plato | Papel en la hoja | Propuesta |
|---|---|---|---|
| 44 | Lomo de cerdo asado con manzanas | Segundo (con guarnición) | **Plato único tal cual**, con la patata (120 g) fija en vez de opcional. Falta la entrada de manzana (BEDCA 2231 Manzana): va al lote 2. |
| 14 | Chuletillas de cordero con ensalada | Segundo (con guarnición) | **Plato único tal cual** (ya lleva ensalada y patata), con la patata fija. Falta cordero (lote 2) y es ocasional. |
| 33 | Sopa de pescado | Primero (o plato único con más pescado) | **Plato único con más pescado**, como dice la hoja: por ejemplo 150 g de pescado blanco y las gambas. Cena. |
| 116 | Caldo de gallina con fideos | Primero (pide segundo) | **Plato único** subiendo el pollo desmigado (40 → 100 g) y con el huevo duro fijo. Es el esquema del «Ramen simplificado con pollo y huevo» que ya está. Cena. |
| 5 | Guisantes con jamón | Primero o guarnición | Los guisantes cuentan como legumbre. Puede encajar en el hueco de primero de D-116, si un plato de la hoja (no de plantilla) puede ser ese primero; hay que comprobarlo en `legumbre.js`. Si no, fuera: la guarnición de guisantes ya existe (D-119). |
| 115 | Judías verdes con jamón | Primero o guarnición | Plato único si se le añade proteína: con la patata fija y un huevo (cocido o escalfado), por ejemplo. La receta la tiene que fijar Javi. |
| 38 | Judías verdes con tomate | Primero o guarnición | Igual: necesita proteína (huevo o atún) y la decide Javi. Si no, fuera. |
| 39 | Acelgas con patata y pimentón | Primero o guarnición | Igual: con huevo escalfado sería un plato de cena. Si no, fuera. |
| 114 | Repollo con patatas | Primero (pide segundo) | Igual: necesita proteína. Si no, fuera. |
| 111 | Calabacines gratinados con queso | Primero (pide segundo) | La hoja pide de segundo tortilla o pescado. Como plato único habría que añadir proteína (atún o carne picada). Si no, fuera. |
| 112 | Berenjenas gratinadas con tomate | Primero (pide segundo) | Igual que la 111. |
| 40 | Patatas guisadas con almejas | Primero (pide segundo) | Poca proteína («pide un segundo», dice la hoja). Subir las almejas no basta sin cambiar el plato. **Fuera**, salvo un hueco de primero. |
| 113 | Alcachofas en salsa | Primero o guarnición | **Fuera**: guarnición. Además, la alcachofa es alta en FODMAP. |
| 41 | Coliflor al horno con pimentón | Primero o guarnición | **Fuera**: guarnición. Además, la coliflor es alta en FODMAP. |
| 36 | Sopa de verduras | Primero (pide segundo) | **Fuera**: sin proteína, y es un primero de cena. |
| 37 | Sopa de puerros y patata | Primero (pide segundo) | **Fuera**, por lo mismo. |

Resumen:
- **4 pueden entrar como plato único con un cambio pequeño:** las filas 44, 14, 33 y 116. La 44 y la 14 necesitan entradas del lote 2.
- **1 puede encajar en el hueco de D-116:** la fila 5, por comprobar.
- **6 solo entran si Javi les pone proteína:** las filas 115, 38, 39, 114, 111 y 112.
- **5 se quedan fuera:** las filas 40, 113, 41, 36 y 37.

Otra opción sería abrir un hueco de primero de verdura o sopa, una comida doble de verdura más segundo. Es un cambio del motor de la importancia de D-116, y hoy no lo recomiendo.

## 4. Ingrediente cocinado sin entrada en la tabla (5)

| Fila | Plato | Falta en la tabla | Candidata BEDCA |
|---|---|---|---|
| 7 | Redondo de ternera frío con ensalada | Ternera ya guisada o asada | 989 Ternera, parte s/e, asada |
| 63 | Ropa vieja | Ternera de un guiso o asado anterior | 997 Vaca/buey, parte s/e, estofado, o 989 Ternera asada: hay que elegir |
| 22 | Tortilla de grelos | Grelos cocidos y escurridos | Ninguna: BEDCA solo tiene 2396 Grelo, crudo. O se reescribe con grelos crudos o se queda fuera. |
| 69 | Tomates rellenos de carne | Arroz blanco cocido | 2661 Arroz, hervido |
| 102 | Tomates rellenos de sardinas | Sardinas en aceite, de lata, escurridas | 2632 Sardina, enlatada, en aceite, escurrida |

Entradas nuevas que habría que añadir a la tabla:
- `ternera_asada` (989) y, si se elige para la ropa vieja, `ternera_estofada` (997);
- `arroz_cocido` (2661);
- `sardina_lata_aceite` (2632).

Para los grelos cocidos no hay entrada.
