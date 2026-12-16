/* ────────────────────────────────────────────────────────────────
 * GRUPOS_VARIANTES.js — grupos de variantes (encargo de los recetarios, 2026-12-16)
 * ────────────────────────────────────────────────────────────────
 * GENERADO por scripts/recetarios/grupos.mjs a partir de
 * scripts/recetarios/platos-nuevos.json. No editar a mano.
 *
 * Una variante es el mismo plato hecho de otra forma (ternera estofada con y
 * sin vino). Decisión de Javi: las variantes rotan entre semanas y nunca salen
 * dos del mismo grupo en la misma semana; si el filtro deja un hueco sin
 * candidatos, se admite una variante antes que repetir el plato exacto.
 *
 * El id de grupo sale del nombre de la raíz y es estable: no depende de que la
 * raíz o algún eslabón entren en el catálogo.
 * ──────────────────────────────────────────────────────────────── */

/** Fila de la hoja «Platos» → grupo. Solo las filas que tienen variantes. */
export const GRUPO_DE_FILA = Object.freeze({
  "6": "grupo_redondo_de_ternera_en_su_salsa_con_arroz_blanco",
  "9": "grupo_pimientos_rellenos_de_carne_y_arroz",
  "17": "grupo_pollo_guisado_con_cerveza_y_cebolla",
  "23": "grupo_tortilla_de_setas",
  "24": "grupo_tortilla_de_atun_en_escabeche_con_ensalada_de_tomate",
  "38": "grupo_judias_verdes_con_tomate",
  "42": "grupo_macarrones_con_chorizo_y_tomate",
  "44": "grupo_lomo_de_cerdo_asado_con_manzanas",
  "45": "grupo_conejo_guisado_con_almendras_y_patatas",
  "47": "grupo_paella_de_pollo_y_verduras",
  "48": "grupo_merluza_a_la_gallega_con_cachelos",
  "51": "grupo_lentejas_con_pimenton_con_zanahoria",
  "52": "grupo_alubias_blancas_al_ajillo_con_pimientos",
  "53": "grupo_ensalada_griega_con_garbanzos_y_queso_feta",
  "54": "grupo_ternera_con_patata_y_zanahoria_guisado",
  "55": "grupo_croquetas_caseras_de_jamon_al_airfryer_con_ensalada",
  "56": "grupo_huevos_a_la_plancha_con_ajo_perejil_y_guindilla_con_esparragos",
  "57": "grupo_huevos_revuelto_con_ajo_perejil_y_guindilla_con_espinacas",
  "58": "grupo_bacalao_fresco_al_horno_con_ajo_perejil_y_guindilla_con_pimientos",
  "59": "grupo_sardinas_a_la_plancha_con_vinagre_de_modena_y_mostaza_con_pimientos_y_patata",
  "60": "grupo_empanada_gallega_de_atun_con_ensalada",
  "61": "grupo_rollo_de_carne_picada_en_salsa",
  "62": "grupo_rollo_de_carne_picada_en_salsa",
  "65": "grupo_redondo_de_ternera_en_su_salsa_con_arroz_blanco",
  "66": "grupo_ternera_con_patata_y_zanahoria_guisado",
  "67": "grupo_ternera_con_patata_y_zanahoria_guisado",
  "68": "grupo_pasta_integral_al_pomodoro_con_ternera_magra",
  "69": "grupo_pimientos_rellenos_de_carne_y_arroz",
  "70": "grupo_pimientos_rellenos_de_carne_y_arroz",
  "72": "grupo_lomo_de_cerdo_asado_con_manzanas",
  "73": "grupo_lomo_de_cerdo_asado_con_manzanas",
  "76": "grupo_conejo_guisado_con_almendras_y_patatas",
  "78": "grupo_pollo_guisado_con_cerveza_y_cebolla",
  "79": "grupo_pollo_guisado_con_cerveza_y_cebolla",
  "80": "grupo_pollo_guisado_con_cerveza_y_cebolla",
  "82": "grupo_pechuga_de_pollo_en_ensalada",
  "84": "grupo_huevos_en_tortilla_con_pimenton_ahumado_y_ajo_con_calabacin",
  "85": "grupo_tortilla_de_setas",
  "86": "grupo_tortilla_de_patatas_completa_con_ensalada",
  "87": "grupo_tortilla_de_atun_en_escabeche_con_ensalada_de_tomate",
  "88": "grupo_huevos_a_la_plancha_con_ajo_perejil_y_guindilla_con_esparragos",
  "93": "grupo_merluza_a_la_gallega_con_cachelos",
  "94": "grupo_merluza_a_la_gallega_con_cachelos",
  "95": "grupo_dorada_al_horno_con_limon_oregano_y_ajo_con_calabacin_y_patata",
  "100": "grupo_salmon_al_horno_con_limon_oregano_y_ajo_con_espinacas_y_patata",
  "104": "grupo_mejillones_en_salsa_verde_con_pan_de_pueblo",
  "105": "grupo_paella_de_gambas_y_verduras",
  "107": "grupo_garbanzos_con_pimenton_con_espinacas",
  "108": "grupo_garbanzos_con_pimientos_guisado",
  "109": "grupo_ensalada_griega_con_garbanzos_y_queso_feta",
  "110": "grupo_lentejas_con_pimenton_con_zanahoria",
  "115": "grupo_judias_verdes_con_tomate",
  "117": "grupo_ensalada_de_pasta_con_atun_huevo_y_tomate",
  "118": "grupo_macarrones_con_chorizo_y_tomate",
  "120": "grupo_wok_de_verduras_con_pollo_y_arroz",
  "121": "grupo_salmon_en_ensalada",
  "122": "grupo_ensaladilla_proteica_atun_huevo_y_pollo",
  "123": "grupo_ternera_magra_a_la_plancha_con_ajo_perejil_y_guindilla_con_champinones_y_arroz_blanco",
  "125": "grupo_paella_de_pollo_y_verduras",
  "129": "grupo_wok_de_verduras_con_pollo_y_arroz",
  "131": "grupo_pasta_integral_al_pomodoro_con_ternera_magra",
  "133": "grupo_bowl_proteico_de_atun_en_conserva_con_arroz_blanco",
  "134": "grupo_merluza_a_la_gallega_con_cachelos",
  "137": "grupo_sardinas_a_la_plancha_con_vinagre_de_modena_y_mostaza_con_pimientos_y_patata"
});

/** Platos que ya estaban en el catálogo (dishes.json o PLATOS_DIETA) y son raíz de un grupo. */
export const GRUPO_DE_PLATO_EXISTENTE = Object.freeze({
  "[\"legumbre\",\"lentejas\",null,\"zanahoria\",null,\"pimenton_ajo\",\"guisado\"]": "grupo_lentejas_con_pimenton_con_zanahoria",
  "[\"legumbre\",\"alubias\",null,\"pimientos\",null,\"ajillo\",\"guisado\"]": "grupo_alubias_blancas_al_ajillo_con_pimientos",
  "dieta_ensalada_griega_garbanzos": "grupo_ensalada_griega_con_garbanzos_y_queso_feta",
  "[\"caliente_clasico\",\"ternera\",\"patata\",\"zanahoria\",null,\"ajillo\",\"guisado\"]": "grupo_ternera_con_patata_y_zanahoria_guisado",
  "croquetas_jamon_af": "grupo_croquetas_caseras_de_jamon_al_airfryer_con_ensalada",
  "[\"caliente_clasico\",\"huevo\",null,\"esparragos\",null,\"ajillo\",\"plancha\"]": "grupo_huevos_a_la_plancha_con_ajo_perejil_y_guindilla_con_esparragos",
  "[\"caliente_clasico\",\"huevo\",null,\"espinacas\",null,\"ajillo\",\"revuelto\"]": "grupo_huevos_revuelto_con_ajo_perejil_y_guindilla_con_espinacas",
  "[\"caliente_clasico\",\"bacalao\",null,\"pimientos\",null,\"ajillo\",\"horno\"]": "grupo_bacalao_fresco_al_horno_con_ajo_perejil_y_guindilla_con_pimientos",
  "[\"caliente_clasico\",\"sardinas\",\"patata\",\"pimientos\",null,\"vinagreta\",\"plancha\"]": "grupo_sardinas_a_la_plancha_con_vinagre_de_modena_y_mostaza_con_pimientos_y_patata",
  "empanada_gallega_atun": "grupo_empanada_gallega_de_atun_con_ensalada",
  "[\"pasta\",\"ternera\",\"pasta\",\"calabacin\",null,\"tomate_casero\",\"salteado\"]": "grupo_pasta_integral_al_pomodoro_con_ternera_magra",
  "[\"pasta\",\"ternera\",\"pasta\",\"berenjena\",null,\"tomate_casero\",\"salteado\"]": "grupo_pasta_integral_al_pomodoro_con_ternera_magra",
  "[\"ensalada\",\"pollo\",null,\"lechuga\",\"tomate\",\"vinagreta\",\"plancha\"]": "grupo_pechuga_de_pollo_en_ensalada",
  "[\"caliente_clasico\",\"huevo\",null,\"calabacin\",null,\"pimenton_ajo\",\"tortilla\"]": "grupo_huevos_en_tortilla_con_pimenton_ahumado_y_ajo_con_calabacin",
  "tortilla_patatas_completa": "grupo_tortilla_de_patatas_completa_con_ensalada",
  "[\"caliente_clasico\",\"dorada\",\"patata\",\"calabacin\",null,\"limon_hierbas\",\"horno\"]": "grupo_dorada_al_horno_con_limon_oregano_y_ajo_con_calabacin_y_patata",
  "[\"caliente_clasico\",\"salmon\",\"patata\",\"espinacas\",null,\"limon_hierbas\",\"horno\"]": "grupo_salmon_al_horno_con_limon_oregano_y_ajo_con_espinacas_y_patata",
  "mejillones_salsa_verde": "grupo_mejillones_en_salsa_verde_con_pan_de_pueblo",
  "paella_gambas_verduras": "grupo_paella_de_gambas_y_verduras",
  "[\"legumbre\",\"garbanzos\",null,\"espinacas\",null,\"pimenton_ajo\",\"guisado\"]": "grupo_garbanzos_con_pimenton_con_espinacas",
  "[\"legumbre\",\"garbanzos\",null,\"pimientos\",null,\"pimenton_ajo\",\"guisado\"]": "grupo_garbanzos_con_pimientos_guisado",
  "ensalada_pasta": "grupo_ensalada_de_pasta_con_atun_huevo_y_tomate",
  "wok_verduras_pollo": "grupo_wok_de_verduras_con_pollo_y_arroz",
  "[\"ensalada\",\"salmon\",null,\"lechuga\",\"pepino\",\"limon_hierbas\",\"plancha\"]": "grupo_salmon_en_ensalada",
  "ensaladilla_proteica": "grupo_ensaladilla_proteica_atun_huevo_y_pollo",
  "[\"caliente_clasico\",\"ternera\",\"arroz\",\"champiñones\",null,\"ajillo\",\"plancha\"]": "grupo_ternera_magra_a_la_plancha_con_ajo_perejil_y_guindilla_con_champinones_y_arroz_blanco",
  "[\"bowl\",\"atun\",\"arroz\",\"pepino\",\"tomate\",\"vinagreta\",\"crudo\"]": "grupo_bowl_proteico_de_atun_en_conserva_con_arroz_blanco"
});
