# Platos de los recetarios: lote 1 (implementado, 2026-12-16)

Rama `datos/platos-recetarios`. Generado a partir de `src/data/RECETARIOS_COMBOS.js` (lo escribe `scripts/recetarios/generar.mjs`). Decisión: D-124.

## Recuento

| | Platos |
|---|---|
| Hoja (`platos-nuevos.json`) | 136 |
| Primeros y guarniciones (pendientes) | 16 |
| Pez espada (fuera hasta que Javi lo decida) | 1 |
| Lote 2 (alguna línea sin entrada en la tabla) | 40 |
| Lote 1 aprobado | 79 |
| … ocasionales, pendientes del capricho | 15 |
| … ingrediente ya cocinado o en conserva sin entrada en ese estado | 5 |
| **En el catálogo** | **59** |

### Ocasionales del lote 1 (pendientes; no rotativos)

- 10 Hojas de repollo rellenas de carne
- 13 Raxo con patatas y pimientos de Padrón
- 15 Lacón con grelos y cachelos (sin chorizo)
- 16 Filete de ternera empanado con ensalada
- 18 Pollo en pepitoria con arroz
- 42 Macarrones con chorizo y tomate
- 62 Rollo de carne relleno de espinacas
- 65 Ternera en leche
- 86 Tortilla de patatas guisada
- 89 Huevos fritos con patatas y pimientos
- 99 Bacalao cocido con patata, zanahoria y alcachofas
- 103 Calamares rellenos en su salsa
- 108 Garbanzos con chorizo
- 110 Lentejas con chorizo
- 119 Arroz a la cubana

### Pasan al lote 2: piden un ingrediente en un estado que la tabla no tiene

- 7 Redondo frío con ensalada de tomate: ternera ya guisada (de la pieza del día del redondo): la tabla solo tiene ternera cruda.
- 22 Tortilla de grelos: grelos cocidos y escurridos: la tabla solo tiene grelos crudos.
- 63 Ropa vieja con pimientos: ternera de un guiso o asado anterior: la tabla solo tiene ternera cruda.
- 69 Tomates rellenos de carne: arroz blanco cocido: la tabla solo tiene arroz seco (y arroz integral cocido).
- 102 Tomates rellenos de sardinas: sardinas en aceite, de lata: la tabla solo tiene sardinas frescas.

## Ficha de engine2

Reglas: energiaCocina por el tiempo (≤30 min bajo, ≤75 medio, más alto). leftoverQuality y shelfLifeDays: los más bajos de los platos del catálogo con el mismo plateType y la misma proteína. batchable: solo si la hoja dice que el plato deja comida para otro día y hay un precedente así batchable. Sin precedente: baja, 1 día, no batchable, provisional (marca «prov.»). claveP: la proteína que más aporta según la tabla.

| Fila | Plato | Momento | plateType | claveP | tempFeel | batchable | leftoverQuality | shelfLifeDays | energiaCocina | Grupo |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | Potaje de garbanzos con espinacas y bacalao | comida | legumbre | garbanzos | muy_caliente | false (prov.) | baja (prov.) | 1 (prov.) | bajo | — |
| 3 | Judías pintas con arroz | comida | legumbre | alubias | muy_caliente | false | alta | 3 | alto | — |
| 6 | Redondo de ternera en su salsa con arroz blanco | comida | en_salsa | ternera | caliente | false (prov.) | baja (prov.) | 1 (prov.) | alto | redondo_de_ternera_en_su_salsa_con_arroz_blanco |
| 8 | Albóndigas de ternera en salsa con arroz | comida | en_salsa | ternera | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | — |
| 9 | Pimientos rellenos de carne y arroz | comida | relleno | ternera | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | pimientos_rellenos_de_carne_y_arroz |
| 12 | Pastel de carne picada y puré de patata | comida | gratinado | ternera | caliente | false | media | 3 | medio | — |
| 20 | Huevos a la flamenca | cena | huevo_plancha | huevo | caliente | false | baja | 1 | bajo | — |
| 21 | Huevos en cazuelita con tomate y jamón | cena | huevo_plancha | huevo | caliente | false | baja | 1 | bajo | — |
| 24 | Tortilla de atún en escabeche con ensalada de tomate | cena | tortilla | huevo | caliente | false | baja | 1 | bajo | tortilla_de_atun_en_escabeche_con_ensalada_de_tomate |
| 27 | Bonito con tomate y cebolla | comida, cena | en_salsa | bonito | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | — |
| 28 | Lubina al horno con puerros | cena | pescado_horno | lubina | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | — |
| 35 | Ensalada de patata y mejillones | comida | ensalada | mejillones | frio | false (prov.) | baja (prov.) | 1 (prov.) | bajo | — |
| 45 | Conejo guisado con almendras y patatas | comida | guiso | conejo | muy_caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | conejo_guisado_con_almendras_y_patatas |
| 46 | Pollo asado al limón con patatas y verduras | comida | asado | pollo | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | — |
| 47 | Paella de pollo y verduras | comida | arroz_plato | pollo | caliente | false | media | 3 | medio | paella_de_pollo_y_verduras |
| 48 | Merluza a la gallega con cachelos y judías verdes | comida | guiso | merluza | muy_caliente | false (prov.) | baja (prov.) | 1 (prov.) | bajo | merluza_a_la_gallega_con_cachelos |
| 50 | Pollo en salsa de champiñones con arroz | comida, cena | en_salsa | pollo | caliente | false | alta | 3 | bajo | — |
| 51 | Lentejas estofadas con verduras | comida | legumbre | lentejas | muy_caliente | false | alta | 3 | medio | lentejas_con_pimenton_con_zanahoria |
| 52 | Alubias blancas estofadas con verduras | comida | legumbre | alubias | muy_caliente | true | alta | 3 | alto | alubias_blancas_al_ajillo_con_pimientos |
| 53 | Ensalada de garbanzos aliñados | comida | ensalada | garbanzos | frio | false (prov.) | baja (prov.) | 1 (prov.) | bajo | ensalada_griega_con_garbanzos_y_queso_feta |
| 56 | Huevos escalfados con espárragos trigueros | cena | huevo_plancha | huevo | caliente | false | baja | 1 | bajo | huevos_a_la_plancha_con_ajo_perejil_y_guindilla_con_esparragos |
| 57 | Revuelto de espinacas y gambas | cena | huevo_plancha | huevo | caliente | false | baja | 1 | bajo | huevos_revuelto_con_ajo_perejil_y_guindilla_con_espinacas |
| 58 | Bacalao con pimientos y tomate | comida, cena | en_salsa | bacalao | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | bacalao_fresco_al_horno_con_ajo_perejil_y_guindilla_con_pimientos |
| 59 | Sardinas asadas con cachelos | comida | pescado_horno | sardinas | caliente | false (prov.) | baja (prov.) | 1 (prov.) | bajo | sardinas_a_la_plancha_con_vinagre_de_modena_y_mostaza_con_pimientos_y_patata |
| 61 | Rollo de carne picada en salsa | comida | en_salsa | ternera | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | rollo_de_carne_picada_en_salsa |
| 64 | Asado de ternera con patatas | comida | asado | ternera | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | — |
| 67 | Ragú de ternera con guisantes y zanahorias | comida | guiso | ternera | muy_caliente | false (prov.) | baja (prov.) | 1 (prov.) | alto | ternera_con_patata_y_zanahoria_guisado |
| 68 | Espaguetis a la boloñesa | comida | pasta | ternera | caliente | false | media | 3 | medio | pasta_integral_al_pomodoro_con_ternera_magra |
| 70 | Calabacines rellenos de carne | comida, cena | relleno | ternera | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | pimientos_rellenos_de_carne_y_arroz |
| 72 | Lomo de cerdo con leche | comida | en_salsa | cerdo | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | lomo_de_cerdo_asado_con_manzanas |
| 73 | Lomo de cerdo con repollo | comida | guiso | cerdo | muy_caliente | false (prov.) | baja (prov.) | 1 (prov.) | bajo | lomo_de_cerdo_asado_con_manzanas |
| 76 | Conejo encebollado | comida | en_salsa | conejo | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | conejo_guisado_con_almendras_y_patatas |
| 78 | Pollo estofado con patatas y zanahoria | comida | guiso | pollo | muy_caliente | false | alta | 3 | medio | pollo_guisado_con_cerveza_y_cebolla |
| 82 | Pollo asado frío con ensalada | comida, cena | ensalada | pollo | frio | false | baja | 2 | bajo | pechuga_de_pollo_en_ensalada |
| 83 | Huevos pasados por agua con picatostes | cena | huevo_plancha | huevo | caliente | false | baja | 1 | bajo | — |
| 84 | Tortilla de espárragos trigueros | cena | tortilla | huevo | caliente | false | baja | 1 | bajo | huevos_en_tortilla_con_pimenton_ahumado_y_ajo_con_calabacin |
| 88 | Huevos revueltos con espárragos trigueros | cena | huevo_plancha | huevo | caliente | false | baja | 1 | bajo | huevos_a_la_plancha_con_ajo_perejil_y_guindilla_con_esparragos |
| 90 | Pimientos asados con huevo duro | cena | ensalada | huevo | frio | false (prov.) | baja (prov.) | 1 (prov.) | medio | — |
| 91 | Albóndigas de pescado en salsa | comida, cena | en_salsa | merluza | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | — |
| 93 | Bacalao con grelos y cachelos | comida | guiso | bacalao | muy_caliente | false | baja | 2 | medio | merluza_a_la_gallega_con_cachelos |
| 94 | Caldeirada de pescado | comida | guiso | merluza | muy_caliente | false (prov.) | baja (prov.) | 1 (prov.) | bajo | merluza_a_la_gallega_con_cachelos |
| 95 | Dorada al horno con patatas panaderas | comida | pescado_horno | dorada | caliente | false | baja | 2 | medio | dorada_al_horno_con_limon_oregano_y_ajo_con_calabacin_y_patata |
| 100 | Salmón guisado con patatas | comida | guiso | salmon | muy_caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | salmon_al_horno_con_limon_oregano_y_ajo_con_espinacas_y_patata |
| 104 | Mejillones guisados con tomate | cena | en_salsa | mejillones | caliente | false | baja | 2 | bajo | mejillones_en_salsa_verde_con_pan_de_pueblo |
| 107 | Garbanzos con acelgas | comida | legumbre | garbanzos | muy_caliente | false | alta | 3 | bajo | garbanzos_con_pimenton_con_espinacas |
| 109 | Ensalada de alubias blancas | comida | ensalada | alubias | frio | false (prov.) | baja (prov.) | 1 (prov.) | bajo | ensalada_griega_con_garbanzos_y_queso_feta |
| 117 | Ensalada de arroz con atún | comida | ensalada | atun | frio | false | baja | 1 | bajo | ensalada_de_pasta_con_atun_huevo_y_tomate |
| 118 | Macarrones con atún y tomate | comida | pasta | atun | caliente | false | baja | 2 | bajo | macarrones_con_chorizo_y_tomate |
| 120 | Arroz salteado con verduras y pavo a la plancha | comida | salteado_wok | pavo | caliente | false (prov.) | baja (prov.) | 1 (prov.) | bajo | wok_de_verduras_con_pollo_y_arroz |
| 122 | Ensalada de patata con atún, huevo y aceitunas | comida | ensalada | atun | frio | false | baja | 1 | bajo | ensaladilla_proteica_atun_huevo_y_pollo |
| 123 | Bistec de ternera con arroz y acelgas con jamón | comida | plancha_verdura | ternera | caliente | false | media | 3 | bajo | ternera_magra_a_la_plancha_con_ajo_perejil_y_guindilla_con_champinones_y_arroz_blanco |
| 125 | Arroz con conejo | comida | arroz_plato | conejo | caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | paella_de_pollo_y_verduras |
| 126 | Ensalada César con pollo | comida, cena | ensalada | pollo | frio | false | baja | 2 | bajo | — |
| 127 | Berenjena al horno con tortilla francesa | cena | tortilla | huevo | caliente | false | baja | 1 | bajo | — |
| 129 | Wok de fideos de arroz con pollo y verduras | comida | salteado_wok | pollo | caliente | false | media | 3 | bajo | wok_de_verduras_con_pollo_y_arroz |
| 130 | Bacalao en papillote con calabacín, zanahoria y boniato | comida | pescado_horno | bacalao | caliente | false | baja | 2 | medio | — |
| 133 | Poke de arroz con atún y edamame | comida | bowl | atun | frio | false | baja | 1 | bajo | bowl_proteico_de_atun_en_conserva_con_arroz_blanco |
| 134 | Estofado de pescado blanco con patata y judías verdes | comida | guiso | merluza | muy_caliente | false (prov.) | baja (prov.) | 1 (prov.) | medio | merluza_a_la_gallega_con_cachelos |
| 136 | Ensalada de espinacas con huevo duro y parmesano | cena | ensalada | huevo | frio | false (prov.) | baja (prov.) | 1 (prov.) | bajo | — |
