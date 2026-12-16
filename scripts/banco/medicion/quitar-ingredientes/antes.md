# Platos que quedan al quitar un alimento: «antes» (paso 0)

Medido en `main` `6b0e967`, sin cambiar código, con `scripts/banco/medicion/quitarIngredientes.mjs`
(datos en `antes.json`). Cada celda es el número de platos de comida o cena que `filtrarCatalogo` deja para ese
perfil del banco, con ese alimento en «alimentos eliminados». Hoy el plato se quita entero si el alimento aparece,
como trozo de palabra, en su nombre, preparación, compra o receta.

| Perfil | Sin quitar | ajo | cebolla | tomate | huevo | guisantes | queso |
|---|---|---|---|---|---|---|---|
| omni-1434 | 367 | 155 | 241 | 243 | 289 | 361 | 338 |
| omni-2174 | 367 | 155 | 241 | 243 | 289 | 361 | 338 |
| omni-2600-3comidas | 367 | 155 | 241 | 243 | 289 | 361 | 338 |
| omni-3714 | 367 | 155 | 241 | 243 | 289 | 361 | 338 |
| celiaco-2400 | 269 | 102 | 178 | 193 | 231 | 265 | 262 |
| sin-lactosa-2000 | 315 | 127 | 213 | 220 | 248 | 309 | 315 |
| sin-pescado-2000 | 238 | 101 | 142 | 163 | 180 | 236 | 215 |
| sibo-2000 | 305 | 129 | 218 | 199 | 236 | 303 | 278 |
| vegetariana-2000 | 101 | 59 | 53 | 60 | 67 | 101 | 89 |
| vegana-1400 | 54 | 34 | 19 | 31 | 54 | 54 | 54 |
| omni-2174-ancla | 367 | 155 | 241 | 243 | 289 | 361 | 338 |
| omni-2000-sin-atun | 342 | 134 | 221 | 238 | 275 | 338 | 315 |

Notas:
- Sin ajo, el perfil estándar pierde 212 de 367 platos (58 %).
- SIBO sin ajo pierde platos aunque SIBO ya quite el ajo (D-125): el filtro de alimentos eliminados lee el texto
  sin adaptar.
- Solo con el paso 1 (palabra completa), sin ajo quedan 168 platos en el perfil estándar, 13 más: «patatas gajo» y
  «queso bajo en grasa» ya no cuentan como ajo. Los demás alimentos no cambian.
