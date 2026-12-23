🌐 [Español](README.md) · [English](README.en.md) · [中文简体](README.zh-CN.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [हिन्दी](README.hi.md)

# Crop Simulation (Simulación de Cultivos)

A *Cities: Skylines*-style game about **coffee agronomy**: you are the agronomist mayor of a rural village (vereda) and build roads, houses, a warehouse, a coffee wet mill (beneficio), a nursery, a water tank, fences, coffee plots, plantain and coffee+plantain intercropping, shade and irrigation; you apply humic acids and fertilization; you control coffee berry borer and coffee leaf rust; and you survive the climate, the coffee price and credit.

**Author: Lucas Mateo Tabares Franco** · v0.7.1 playable map on mobile (inspector and legend outside the map, map fixed when scrolling down to the tools, touch without moving the page; TV/controller intact), on top of gamified Conceptos Informáticos v0.7.0, the category menu v0.6.1 and the Text3D props v0.6.0 · 100 % autonomous local (2026-12-14) · MIT license

📄 **Complete description v0.3.0 (PDF, 21 pages, with screenshots):** [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) — a document to ask another AI for an opinion without prior context: concept, mechanics, 20 tools, 46 parameters with source/label, Xbox architecture, limits, roadmap and critique questions. v0.3.1 added Step 1, v0.3.2 Step 2, v0.3.3 Step 3, v0.4.0 the scale jump, v0.4.1 Step 5, v0.4.2 Xbox/TV/MSIX, v0.4.3 Step 7 quality, v0.5.0 the continuous map, v0.5.1 cartographic rendering and v0.6.0 the Text3D props described below.

## Play now (install nothing)

- **Single file:** open `Simulacion-de-Cultivos-jugable.html` in any browser (PC, mobile, TV).
- **PWA folder:** serve this folder over HTTPS or locally: `python3 -m http.server 8000` and open `http://localhost:8000/`. As a PWA it can be installed and works offline (service worker + local save).

## Controls

| Acción | Mando Xbox | Teclado | Ratón/táctil |
|---|---|---|---|
| Mover cursor | Cruceta / stick izquierdo | Flechas / WASD | — |
| Construir / aplicar | **A** | Enter | Tocar la casilla |
| Demoler | **B** | Herramienta Demoler + Enter | Herramienta Demoler + tocar |
| Avanzar mes | **X** | Espacio | Botón «Avanzar mes» |
| Pausa / Normal / Rápido / Turbo | **Menu** alterna, **View** pausa | P / 1 / 2 / 3 | Botones ⏸ · ▶ Normal · ⏩ Rápido · 🚀 Turbo |
| Distancia de siembra | **Stick derecho ↔ / R3** alterna amplia/estándar/densa | F | Botones 📐 Amplia · Estándar · Densa |
| Cámara | **Stick derecho ↕**, LT/RT zoom | **[ ]** inclinación, - / + zoom | Arrastrar desplaza, rueda zoom |
| Comprar hectárea | **L3** | H | Botón «Comprar hectárea» |
| Panel datos de libros | **Guide/Share o LB+RB** abre, **B** cierra | I abre, Esc cierra | Botón «Datos de tus libros» |
| Cambiar herramienta | **LB / RB** | Q / E | Tocar la paleta |
| Cambiar capa | **Y** | C | Botón «Capa» |
| Zoom | **LT / RT** | - / + | Botones zoom |

Interface designed for TV: 5 % safe area (TV safe area), high-contrast yellow visible focus (cursor with double border and `.pad-focus` buttons), large text, compact layout with an always-visible status bar (tool, layer, distance, speed and cursor) and merged cards without repeated blocks.

**Coherent HUD v0.4.3 (Step 7):** a single source (`hudSummary`) for own hectares, coffee equivalent, planted plants, nursery seedlings and workers: start 0.08 ha ≈ 400 trees (0.08 × 5,000/ha), nursery 400 coffee seedlings + 120 plantain, workers needed/capacity; buying one hectare takes it to 1.08 ha ≈ 5,400. Cells without a lot, forest and stream do not show borer/rust/sigatoka/weevil pressures (health layer in gray = not applicable) and each lot only shows its crop's pests.

**Local save v2 (v0.4.2):** saves itself with version and UI — purchased land/hectares, distance per lot, age/stage, El Niño/La Niña climate, speed, cursor/camera/layer/tool/panel — and migrates old flat saves and the previous `vereda-viva` key without breaking the game; a corrupted save starts a new game.

**MSIX / Dev Mode:** configuration in [`msix/partner-center.json`](msix/partner-center.json) (placeholders `REPLACE_WITH_*`: Identity/Publisher are copied exactly from Partner Center, never invented) and full checklist in [`docs/XBOX-DEV-MODE-MSIX.md`](docs/XBOX-DEV-MODE-MSIX.md), without publishing anything.

**Step A (hardening v0.5.0):** service worker purges previous caches on `activate`, MSIX aligned to `0.6.0.0` without touching Identity/Publisher/URL, `localStorage` failure with visible `save-warning` notice without mutating the game, and tests for purge, save error, version coherence and controller without orphan actions. Checklist in `docs/XBOX-DEV-MODE-MSIX.md`.

## v0.6.0 — Text3D props: real buildings, not emoji

![Text3D props v0.6.0](captura-paso10.png)

House, warehouse, wet mill, nursery, water tank and fence are no longer an emoji on a prism: they are **real parametric geometry** generated with [Text3D Engine](https://github.com/iglm/text3d-engine), the author's own text-based 3D engine (MIT license). Each piece is born from a DSL line — `casa(ancho=6, fondo=5) | rotar(grados=180)`, `beneficiadero(ancho=6.4, fondo=4.6)`, `tanque(radio=1.0, alto=2.0)`, `cerca(largo=9, postes=5)`, `vivero(ancho=5.2, fondo=3.6, filas=2)` — with semantic parts (roof, hopper, lid, rails, shade cloth). The mesh (1,228 triangles) is **baked into `props-text3d.js`**: the game projects it isometrically on canvas with back faces removed, normal shading and painter's order, without depending on the engine, without network and without any GPL dependency. Regenerating the props is one command with a local copy of the engine: `python3 tools/generar-props-text3d.py --motor <ruta>`.

Two new buildings with an effect (label: game balance): **water tank** ($1,600) gives +10 moisture to neighboring plots and cushions the dry month's punishment; **fence** ($500) lowers borer and weevil pressure on neighboring plots. Total: 23 tools.

## v0.5.1 — Continuous cartographic rendering

![Cartographic rendering v0.5.1](captura-paso9.png)

Continuous topographic surface by bilinear elevation interpolation (`elevationAt`), hillshade shading by gradient/aspect and contour lines by marching squares (`contourSegments`), without hard-edged diamonds. Stream and roads are drawn as smooth Catmull-Rom polylines; coffee, plantain, intercropping, shade and forest vary density/height by age, health, planting distance and progressive detail when zooming. Six thematic layers (`normal`, `suelo`, `sanidad`, `humedad`, `aptitud`, `tierra`) with gradient and clear legend; no repeated `$` symbols in the normal view: the exact price lives in the floating contextual inspector or in the land layer. Minimal floating HUD over the map (inspector + legend), Xbox/keyboard/mouse controls and local save intact, 100 % autonomous without a server.

## v0.5.0 — Continuous real-farm map

The view stops feeling like a grid with cards: a continuous cartographic map with central valley, gentle and mountainous slopes, high mountain, bank/stream, protective forest, village road, contour lines, zone labels, compass, scale and inspection grid. Smooth camera with panning, zoom 0.65–2.6× and tilt/relief 28–78 % (drag, wheel, `[ ]`, LT/RT and right stick), clean HUD and horizontal palette.

**Land is worth different amounts by geography:** price and coffee/plantain potential by zone, slope, altitude (coffee optimum 1,200–1,800 m a.s.l.; plantain 0–1,600), closeness to water and to a road. In the base seed the value goes from $700 to $2,800 per 0.1 ha; an example premium flat plot is worth $2,600 versus $650 in steep high mountain. Stream and forest are protected, without a price.

**100 % autonomous local:** map, simulation, climate, nursery, ages, distance, economy and save work on the device, without connection or external server. There are no endpoints, synchronization or deployment to maintain.

## Mechanics (monthly simulation, 6-year term)

- **Capital and credit v0.4.1:** comfortable starting capital **$50,000** and credit line **$60,000** at 1.5 %/month from the start, with available balance visible in panel/HUD, to buy hectares and infrastructure without suffocation despite the initial terrain of ~400 trees. Credit button +$10,000, payment $5,000.
- **Construction:** roads (connectivity +15 % yield), houses (labor), warehouse (fewer losses), wet mill (coffee +35 %), nursery (cheaper, healthier plantings), shade, irrigation.
- **Plots:** coffee, plantain (monthly income) and coffee+plantain intercropping; coffee first harvest at 18 months and full at 36; plantain from 9–12 months (book data).
- **Soil/fertility:** it is depleted with coffee alone; it recovers with plantain, intercropping, shade and humic acids. Fertilization gives a temporary boost.
- **Plant health v0.3.3 (Step 3):** integrated management without magic solutions. Coffee: **borer** with action threshold **5 %** of bored fruits and **rust** with threshold **10 %** incidence, monthly evolution by climate/humidity, shade, pruning, nutrition, trap and re-picking/gleaning. Plantain/intercropping: **sigatoka** with selective deleafing leaving **8–9 leaves at flowering and ≥5 at harvest** (over-deleafing is rejected), **weevil** with sanitary trap and healthy material, and **moko** only with eradication/sanitation. Humic acids improve soil/root modestly and **do not cure** sigatoka, weevil or moko; rust control does not cure sigatoka and deleafing does not cure weevil/moko. Tasks only where they belong: coffee stumping **60+ months** with **18-month** return, pruning with a temporary 6-month effect, liming bringing pH toward **5.5** and rejected if already on target. The 🩺 panel and inspection state the **dominant problem**, its level against the threshold and the **task that attacks the cause**; the health layer paints real pressure by crop and the red dot marks an alert.
- **Scale and land v0.4.0:** you start with **0.08 ha enabled ≈ 400 trees** (0.08 × 5,000 coffee/ha) and a nursery with 400 coffee seedlings. The rest of the map is bought: **Buy land** tool (0.1 ha cell by suitability and slope), **Buy hectare** button (10 cells with discount) or building on land you do not own, which buys it first. Stream/protective forest cannot be bought to build on. HUD and panel show hectares and tree capacity.
- **ENSO climate v0.4.0:** neutral / **El Niño** (rain ×0.55, +1.5 °C, plantain sensitive without irrigation) / **La Niña** (rain ×1.45, more rust and sigatoka, erosion on slopes) phases, with sun/cloud/rain visible on the map.
- **Altitude v0.4.0:** each lot has m a.s.l. with a real effect: coffee optimum **1200–1800** and plantain **0–1600**; outside the range development and productivity drop, in addition to suitability by slope.
- **Nursery and ages v0.4.0:** inventory of coffee/plantain seedlings with quality; the nursery building produces material every month and planting consumes your own stock (better initial health) or external material. Each lot carries its own **young / growing / production / adult** stage, nutrition, age, harvest and health.
- **3D view v0.4.0:** isometric map with relief by altitude, side faces, plant volume/height by age and crop, buildings with volume, land for sale dimmed with 🧭, animated rain and sun by climate. The pure logic remains separate and testable in Node; canvas/controller is only a visual layer.
- **Base climate:** seasonal monthly rain of coffee-zone type; dry months punish without irrigation, excess rain raises rust.
- **Harvest:** coffee in Apr–May and Oct–Nov (loads of dry parchment, the game's unit); coffee price with a random walk.
- **Labor:** each crop/building asks for day-laborers; without enough houses, everything yields less.
- **Terrain v0.3.0:** each cell has altitude, slope, pH, humidity and coffee/plantain suitability; stream and protective forest are not buildable and protect neighboring water/soil.
- **Tasks v0.3.0:** stumping of adult coffee, pruning, selective deleafing, permanent borer trap and liming by pH.
- **Layers v0.3.0:** normal, soil, health, humidity and suitability, with minimap and zoom.
- **Pace v0.4.1:** pause to plan; **Normal** 1 month every 1.6 s, **Fast** every 0.8 s and **Turbo** every ~0.27 s (months as minutes), plus advancing month by month with X/Space if you prefer step by step.
- **Guided missions v0.3.1 (first 10 minutes):** reach 3 plots with plantain/intercropping (early flow), 3 with coffee/intercropping (future), apply 2 cultural management tasks (deleafing 8–9 leaves, pruning, trap or liming) and plant shade next to stream/forest or on a slope; each pays a one-time $300 bonus and coexists with the 72-month term.
- **Educational messages v0.3.1:** when inspecting a cell and when applying or rejecting a task, 1–2 lines explain why (e.g. humic acids do not cure sigatoka; stumping is for adult coffee).
- **Balance v0.3.2 (Step 2):** coffee alone = greatest medium/long-term potential (18–36 month ramp, Apr–May and Oct–Nov harvests, sensitive to age/stumping, borer/rust and pH/soil; wet mill **+35 %** real in code, warehouse avoids 10 % post-harvest loss and adjacent road boosts). Plantain = monthly flow with 9–12 month ramp (6.6 t/ha monoculture; 4.5–4.9 t/ha/cycle intercropped), subject to climate/irrigation, 8–9 leaf deleafing and sigatoka/weevil/moko (moko is eradicated, not deleafed). Intercropping = monthly income + shade/organic matter with coffee at **0.75 fertilized / 0.72 unfertilized**, demanding nutrition (potassium) and 2 day-laborers per plot. An on-screen panel compares the 3 options.
- **Cash flow v0.3.2:** each month is broken down on screen and in the journal: coffee + plantain income against day-laborers, picking (piecework), maintenance and credit interest 1.5 %/month, plus what was already paid between months (tasks, payments, construction, debt payment) and accumulated. If cash drops, the game explains the largest item and whether it is a month without coffee harvest.
- **Planting distance v0.4.1:** when choosing coffee, plantain or intercropping you select **wide / standard / dense** (buttons, F key or right stick). Coffee: 2×2=2500, 2×1=5000 and 1.5×1=6667 plants/ha. Plantain: 3×3=1111, 3×2=1667 and 2×2=2500/ha. Intercropping: barriers every 14 m (357 plantain/ha, coffee 0.92/0.90), standard clumps 278/ha (coffee 0.75/0.72 La Catalina) and dense with more competition (0.68/0.64). Distance changes plants/cell, initial cost, nursery consumption, yield, day-laborers, competition for soil/nutrients and borer/rust/sigatoka/weevil pressure: dense raises the ceiling but demands inputs, water, management and harvest; wide is cheaper and relieves health with a lower ceiling per cell.
- **Objectives:** 25 loads, cash ≥ $90,000 and average soil ≥ 55 → victory. Bankruptcy or end of term without goals → defeat. Automatic local save.

## Data from your books (64 parameters in v0.5.1)

Lucas's order (2026-12-13): the game uses the crop data from his books. Each parameter lives in `datos-libros.json` / `datos.js`, is shown inside the game with the **«📚 Datos de tus libros»** button and carries an evidence label: **measured**, **literature**, **extrapolated** or **game balance**. Nothing invented is presented as real data; e.g. humic acids do not lower sigatoka because in the author's books there are zero trials of humates against sigatoka/Foc in plantain.

| Parámetro | Valor | Etiqueta | Fuente | Uso en el juego |
|---|---|---|---|---|
| parcela_ha | 0.1 ha/casilla | balance de juego | Escala del mapa 14x10 | cada casilla productiva = 0,1 ha |
| cafe_densidad | 5000 plantas/ha | literatura | Ficha 2 plátano-café, ensayo La Catalina (Farfán Valencia 2005), cafe-platano-jornales/drive/ | 500 plantas por casilla de café |
| cafe_densidad_rango | 2500-10000 plantas/ha | literatura | Ficha 2, ensayos barreras Líbano | rango mostrado en datos |
| cafe_edad_primera_cosecha | 18 meses | extrapolado | Ciclo cafetero colombiano en libros de café del autor; cosecha comercial 18-24 meses | café no produce antes de 18 meses |
| cafe_edad_plena | 36 meses | extrapolado | Ciclo cafetero en libros del autor | rampa 18-36 meses hasta plena producción |
| cafe_cargas_ha_ano | 18 cargas pergamino seco/ha/año | extrapolado | El Agrado: 952,4 arrobas/ha en ciclo 69 meses (COSCAFE-A04, DOI 10.5281/zenodo.24722402) ≈16,6 cargas/ha/año; redondeo jugable | rendimiento base café |
| cafe_variedades_brasil | Catiguá MG2 36,1-39,2; Arara 32,4-35,2; Paraíso 2 secano 24,9-27,1 cargas/ha | literatura | Fichas Zenodo del autor: 10.5281/zenodo.25133311, .25133322, .25133324; sin registro ICA verificado, no extrapolar a Colombia | techo potencial mostrado, no rendimiento local |
| factor_cereza_pergamino | 5.0 kg cereza/kg pergamino seco | medido | COSCAFE-A04, estudio El Agrado | 1 carga=125 kg pergamino=625 kg cereza |
| carga_kg | 125 kg pergamino seco | medido | COSCAFE-A04 | unidad de venta |
| precio_carga_nov2025 | 2889633 COP/carga | medido | COSCAFE-A04, finca modelo nov-2025 | precio inicial escalado /1000 en dinero del juego |
| jornal_modelo | 75000 COP/día | extrapolado | COSCAFE-A04: supuesto declarado finca modelo, no medición | costo mano de obra escalado |
| rendimiento_recolector | 82.6 kg cereza/jornal | literatura | COSCAFE-A04: supuesto modelo Gallego Orrego 2017, no medición moderna | jornales de cosecha por carga |
| destajo_cereza | 822 COP/kg cereza | medido | COSCAFE-A04, El Agrado pesos constantes base 2018 | costo recolección por carga |
| recoleccion_peso_costo | 36,8-49 % costo | medido | COSCAFE-A04: ICAFE 36,8%, El Agrado 43,7% variable, suroeste Antioquia 49% | la cosecha es el gasto que manda |
| broca_umbral_accion | 5 % frutos brocados | extrapolado | Manejo integrado en libros del autor; sondeo distrito 2026-11-12: 0,57% en una finca | alerta y control desde 5% |
| roya_umbral_accion | 10 % incidencia | extrapolado | Manejo integrado en libros del autor; sondeo distrito 2026-11-12: roya 7,72% en una finca | alerta y control desde 10% |
| fertilizacion_asocio | N 100-200, K ~300 kg/ha | literatura | Ficha 2 plátano-café, competencia por K | fertilizar rinde más en asocio si se cubre K |
| sombra_luz_cafe | 29-49 % luz que llega al café | literatura | Ficha 2, estudio en finca 6 zonas CR/HN/NI/PE | sombra baja roya pero exceso castiga |
| platano_densidad_asocio | 278 plantas/ha | literatura | Ficha 2, La Catalina Dominico Hartón | 28 plantas por casilla asocio |
| platano_barreras | 12-16 m entre barreras, matas a 2 m m | literatura | Ficha 2, ensayo Líbano Moreno et al. 2005 | diseño mostrado en datos |
| platano_rendimiento_asocio | 4,5-4,9 t/ha/ciclo | literatura | Ficha 2, La Catalina | ingreso plátano en asocio |
| platano_rendimiento_mono | 6.6 t/ha | literatura | Ficha 2, promedio nacional monocultivo citado | ingreso plátano solo |
| platano_racimo | 15.7 kg con 9 hojas a floración | literatura | Ficha 2, Cayón y Morales 2014 | mantener 8-9 hojas; deshoje en manejo |
| platano_ciclo | 12 meses a primer racimo | extrapolado | Libro de plátano del autor (borrador) y ciclo Dominico Hartón | plátano produce desde mes 9-12 |
| asocio_penalizacion_cafe | 25 fertilizado / 28 sin fertilizar % menos café | literatura | Ficha 2, La Catalina | café+plátano rinde 0,72-0,75 del café solo |
| sigatoka_manejo | deshoje selectivo, 8-9 hojas floración, >=5 cosecha práctica | literatura | Ficha 2 y libro de plátano del autor | presión sigatoka con lluvia; control cultural |
| moko_picudo | moko: erradicación/sanidad; picudo: trampas y material sano práctica | literatura | Libro de plátano del autor, fichas protocolo moko/sigatoka | eventos sanitarios plátano, sin cura mágica |
| humicos_receta | 250 g leonardita + 41 g KOH en 1 L agua receta | medido | Receta real de Lucas, libro Ácidos húmicos v7/v9 DOI 10.5281/zenodo.25103078 / .25118805 | herramienta ácidos húmicos |
| humicos_composicion | extracto húmico total 44,28%; húmicos 35,26%; fúlvicos 9,02%; C orgánico oxidable 32,1% % | medido | Leonardita FertiRaiz, libro Ácidos húmicos del autor | ficha del insumo |
| humicos_dosis_vivero | 3-25 mL/L, 50 mL/planta, cada 15 días, >=4 aplicaciones drench vivero | literatura | Libro húmicos: Agrosavia musáceas y café vivero; confianza moderada, fase vivero no rendimiento campo | efecto suelo/raíz modesto, no cura plagas |
| humicos_suelo_campo | sólidos 20-40 kg/ha/ciclo; líquidos 5-20 L/ha/ciclo dosis campo | literatura | Libro húmicos del autor, etiquetas/ensayos | costo y efecto acotados |
| humicos_sin_evidencia | cero ensayos humatos contra sigatoka/Foc en plátano evidencia | literatura | Libro de plátano/húmicos del autor | húmicos NO bajan sigatoka en el juego |
| lluvia_zona | estacional, picos abr-may y oct-nov mm/mes | extrapolado | Zona cafetera Sevilla, Valle; libros del autor | clima y cosechas |
| interes_credito | 1.5 %/mes | balance de juego | Balance, no dato bancario | crédito |
| cafe_altitud_optima | 1200-1800 m s. n. m. | literatura | El cultivo científico del café, libros del autor; piso térmico cafetero colombiano | aptitud café por altitud |
| platano_altitud_optima | 0-1600 m s. n. m. | literatura | El cultivo del plátano, libros del autor; Dominico Hartón en zona cafetera | aptitud plátano por altitud |
| pendiente_maxima_siembra | 55 % | balance de juego | Balance jugable inspirado en ladera cafetera; no recomendación de campo | sobre 55% no se construye salvo sombra/camino |
| quebrada_bosque_proteccion | ronda hídrica y bosque protector no construibles práctica | literatura | Libros de suelos, materia orgánica y café del autor; protección de agua y suelo | quebrada/bosque bloqueados, dan humedad y suelo vecino |
| zoqueo_edad_renovacion | 60 meses | extrapolado | Ciclo de renovación por zoqueo en caficultura colombiana tratado en libros de café del autor | zoqueo disponible en cafetal adulto; reinicia edad |
| zoqueo_retorno_cosecha | 18 meses | extrapolado | Retorno productivo tras renovación, coherente con primera cosecha cafetera de los libros del autor | sin cosecha de café hasta recuperar edad |
| poda_cafe_efecto | sanidad y estructura, efecto temporal práctica | literatura | Manejo de cafetal en libros de café del autor | poda sube salud y baja roya temporalmente |
| deshoje_hojas_objetivo | 8-9 hojas a floración, >=5 a cosecha hojas | literatura | Ficha 2 plátano-café y libro de plátano del autor | deshoje baja sigatoka sin dejar la planta pelada |
| trampa_broca_manejo | trampa + re-recolección, manejo integrado cultural primero práctica | literatura | Manejo integrado de broca en libros de café del autor | trampa instalada baja broca cada mes |
| ph_objetivo_cafe | 5.5 pH | extrapolado | Regulación del pH y encalado, libro del autor; objetivo jugable para suelos ácidos cafeteros | penalización si pH se aleja del objetivo |
| encalado_efecto_ph | 0.4 unidades pH/aplicación | balance de juego | Balance jugable; dosis real depende de análisis de suelo y libro de pH del autor | encalar acerca pH al objetivo |
| capas_mapa | suelo, sanidad, humedad, aptitud capas | balance de juego | Interfaz de decisión agronómica del juego | capas visuales con mando/teclado |
| area_inicial_ha | 0.08 ha | balance de juego | Arranque acotado pedido por Lucas; 0,08 ha x 5000 café/ha = 400 árboles | zona inicial habilitada y capacidad de 400 árboles |
| precio_tierra_ha | 12000 $/ha juego | balance de juego | Balance jugable de expansión; no es precio real de tierra | comprar casilla de 0,1 ha cuesta según aptitud/pendiente |
| clima_nino | lluvia x0,55, +1,5 °C fase ENSO | extrapolado | El Niño tiende a seco/cálido en zona andina cafetera; magnitud jugable | más estrés hídrico, plátano sensible sin riego |
| clima_nina | lluvia x1,45, humedad alta fase ENSO | extrapolado | La Niña tiende a lluviosa/húmeda en zona andina; magnitud jugable | más roya/sigatoka y riesgo en laderas |
| altitud_efecto_cafe | óptimo 1200-1800 m s. n. m. m s. n. m. | literatura | El cultivo científico del café, libros del autor | fuera del rango baja desarrollo/productividad del café |
| altitud_efecto_platano | óptimo 0-1600 m s. n. m. m s. n. m. | literatura | El cultivo del plátano, libros del autor | sobre 1600 m el plátano se frena por frío |
| vivero_material | colinos café/plátano con calidad plantas/mes | balance de juego | Vivero y dosis húmicos de libros del autor; producción mensual jugable | inventario de siembra, calidad inicial del lote |
| lotes_edades | joven, levante, producción, adulto etapa | extrapolado | Curvas de edad café 18-36 y plátano 9-12 meses de los libros del autor | cada lote con etapa, cosecha y sanidad propias |
| distancia_cafe | amplia 2x2=2500/ha, estándar 2x1=5000/ha, densa 1,5x1=6667/ha plantas/ha | literatura | Densidad estándar La Catalina 5000/ha en libros del autor; amplia/densa rangos cafeteros coherentes | plantas/casilla, costo, rendimiento, jornales y presión sanitaria por distancia |
| distancia_platano | amplia 3x3=1111/ha, estándar 3x2=1667/ha, densa 2x2=2500/ha plantas/ha | extrapolado | El cultivo del plátano, libros del autor; esquemas jugables de densidad | flujo mensual, costo, deshoje/jornales y sigatoka/picudo por distancia |
| distancia_asocio | barreras 14 m 357 plátano/ha, mateado 278/ha, denso café 6667/ha esquema | literatura | Barreras Cenicafé 12-16 m y mateado La Catalina 278/ha en libros del autor | competencia y penalización café: barreras 0,92/0,90, estándar 0,75/0,72, denso 0,68/0,64 |
| capital_inicial | 50000 $ juego | balance de juego | Balance pedido por Lucas: experimentar sin asfixia pese a terreno inicial 0,08 ha | caja inicial cómoda para tierra e infraestructura |
| cupo_credito_inicial | 60000 $ juego | balance de juego | Balance jugable con interés 1,5%/mes ya etiquetado | crédito claro desde el inicio, disponible visible en HUD/panel |
| ritmo_turbo | pausa, normal 1 mes/1,6 s, rápido 0,8 s, turbo ~0,27 s velocidad | balance de juego | Ritmo Xbox pedido por Lucas: meses como minutos, paso a paso opcional | Menu/teclas P-1-2-3/botones; X/Espacio avanza un mes |

## Try it on Xbox (without publishing anything)

Exact route, in order:

1. **Dev Mode (test on your console):** enable developer mode on the Xbox (*Xbox Dev Mode* app, Lucas's developer account already approved), restart into Dev Mode and open the remote portal from the PC: `https://<IP-de-tu-Xbox>:11443`.
2. **Package the PWA as MSIX:** upload this folder to your own HTTPS hosting (e.g. a lucasmateo.cloud subdomain) and generate the package with [PWABuilder](https://www.pwabuilder.com/) → *Package for Stores → Windows*, using the exact `Package/Identity/Name` and `Publisher` from Partner Center. Alternative: package the local HTML with the same manifest.
3. **Install on the console:** in the Dev Mode remote portal → *Add* → upload the generated `.msix` (or `.appx`) → *Launch*. The game opens full screen and the controller works right away (Gamepad API).
4. **Partner Center (when Lucas decides to publish):** create an *MSIX or PWA game* product, reserve a name, upload the package signed with the account identity, complete the listing (512×512 icon already included in `icons/`, screenshots, description, age rating) and submit for certification. **None of this has been published.**

Honest note: the prototype has not yet been run inside the console; it was verified on this VM with automated logic and rendering tests (see below). The first real test in Dev Mode is steps 1–3 above.

## Verification

```bash
node --check game.js && node --check props-text3d.js   # sintaxis
node test_juego.js     # flujo construir → 24 meses → cosechar → crédito → fin de partida
```

Result v0.4.1: `node test_juego.js` adds Step 5 — starting capital $50,000, $60,000 credit line visible and rejection over the line; coffee distance 250/500/667 plants per cell with increasing cost/nursery/day-laborers, yield wide < standard < dense, barriers penalize less than clumps, dense pressures rust/sigatoka; pause/normal/fast/turbo pace (turbo 6 months per normal interval) with 1x/2x aliases and step by step; 64 labeled parameters. Step 5 screenshot: `captura-paso5.png`.
Result v0.4.0: `node test_juego.js` adds the scale jump — start 0.08 ha/400 trees, purchase of a 0.1 ha cell, hectare with discount and auto-purchase when building; Niño/neutral/Niña climate with differentiated rain, rust/sigatoka pressure and slope erosion; optimal vs. bad altitude in coffee and plantain; nursery that produces and planting that consumes 400 seedlings; young/growing/production/adult stages; 54 labeled parameters. Step 4 screenshot: `captura-paso4.png` (PIL render of the real state; this VM has no graphical browser, DOM/canvas smoke with stub in green).
Result v0.3.3: `node test_juego.js` adds Step 3 — dominant diagnosis with thresholds borer 5 % / rust 10 % / sigatoka-leaves / weevil-trap / moko-eradicate, tasks rejected without charge outside their crop, without cross-cures (humics/rust/deleafing do not cure what is not theirs), sanitary trap for borer in coffee and weevil in plantain with monthly effect, stumping 60+ months with 18 return, temporary pruning, liming pH→5.5, differentiated evolution by humidity/shade/management and health layer by real pressure; 46 parameters intact. Step 3 screenshot: `captura-paso3.png`.
Result v0.3.2: `node test_juego.js` adds Step 2 — automated strategies (6 plots, 72 months: first plantain income month 9 vs. coffee month 22; total income coffee alone > plantain alone; intercropping with monthly income + coffee), intercropping penalty 0.75/0.72 and wet mill ×1.35 in controlled harvest, warehouse/road boost, transparent flow that adds up by item with 1.5 %/month interest, tasks/payments/construction/debt payment recorded and explanation when cash drops; deleafing lowers sigatoka (weevil/moko not, from v0.3.3) and moko is explained as eradication; 46 parameters intact. Step 2 screenshot: `captura-paso2.png`.
Result v0.3.1: `node test_juego.js` verifies the full flow, 46 parameters with source/label, protected terrain, task effect/cost, layers, old save migration and Step 1: pause advances 0 months, 1x advances 1 and 2x advances 2 per interval; early plantain, cultural management and protect-water missions are completed with a one-time bonus; humics/sigatoka messages, 8–9 leaf deleafing, stumping and stream present and brief. Screenshots by layer: `captura-mapa.png`, `captura-capa-suelo.png`, `captura-capa-sanidad.png`, `captura-capa-humedad.png`, `captura-capa-aptitud.png`; Step 1 screenshot: `captura-paso1.png`. This VM has no graphical browser; the screenshot is a PIL render of the game's real state.

## Structure

```
index.html            interfaz (TV safe area, foco visible)
datos-libros.json     parámetros de libros con fuente y etiqueta
datos.js              mismos datos para navegador/PWA
props-text3d.js       geometría Text3D horneada (6 props, 1.228 triángulos, MIT)
tools/generar-props-text3d.py  regenera los props desde Text3D Engine local
ROADMAP.md            desarrollo paso a paso por versiones jugables
.github/workflows/    CI: sintaxis + datos + pruebas del juego
game.js               simulación pura (testeable en Node) + canvas + mando/teclado/táctil
manifest.webmanifest  PWA instalable (fullscreen, iconos 192/512)
sw.js                 service worker (jugar sin conexión)
icons/                icono SVG + PNG 192/512
test_juego.js         prueba automatizada del flujo completo
captura-mapa.png      captura normal tras 14 meses simulados
captura-capa-*.png    captura de cada capa visual v0.3.0
captura-paso1.png     captura v0.3.1: ritmo, misiones y mensaje educativo
captura-paso2.png     captura v0.3.2: balance café/plátano/asocio y flujo de caja
captura-paso3.png     captura v0.3.3: diagnóstico sanitario, umbrales y capa sanidad
captura-paso4.png     captura v0.4.0: tierra en venta, ENSO, relieve 3D y lluvia
captura-paso5.png     captura v0.4.1: distancia de siembra, capital/crédito y turbo
captura-paso9.png     captura v0.5.1: render cartográfico continuo hillshade/curvas/leyenda
captura-paso10.png    render v0.6.0: props Text3D en la escena (PIL, no Xbox)
Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf  descripción completa v0.3.0 (21 págs.)
```

No personal data, no keys, no network: everything runs locally on the player's device.

## 🎓 Computer Concepts in the game (v0.7.0)

The concepts from the podcast **Conceptos Informáticos con Ejemplos de Finca** live inside the game as decision challenges, not as a passive quiz: each challenge is unlocked by doing something real on the farm (planting, advancing months, applying tasks, building the tank, buying land…) and is solved by choosing the correct management decision, with immediate feedback that explains the concept with the farm analogy. Getting it right the first time gives 100 XP (50 after failing, plus a streak bonus); there are 5 levels (from 🌱 Village apprentice to 🎓 Programmer agronomist) and badges at 3/6/9/13 concepts. There are 13 challenges: labeled data and alignment by date and time zone (episode 001 xarray), variable, conditional, missing data (NaN), loop, list, dictionary, cache, function, backup and debugging. You answer with the **7/8/9** keys or by tapping the option; progress is saved in the local game and old games migrate without losing anything. The reward is XP: it does not touch the simulation economy.

Gamification ideas harvested from [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) (MIT license; fork `iglm/Game-Anything` under observation): learning by deciding, immediate feedback, improving by replaying and knowledge embedded in the rules. The challenge code is our own, without dependency or network: the game remains 100 % autonomous offline.

## Status and privacy

- **Status:** v0.7.1 playable in browser/PWA; next step per [`ROADMAP.md`](ROADMAP.md). Not yet run inside the Xbox or published in Partner Center.
- **Privacy:** no accounts, no keys, no personal data and no mandatory network; the save lives only on the player's device.
- **License:** MIT, author Lucas Mateo Tabares Franco.

> History: previous internal name «Vereda Viva» (initial prototype v0.1.0–v0.2.0); the visible, official name since 2026-12-13 is **Simulación de Cultivos**.


---

<!-- m374-mapa-visual -->
## 🗺️ Visual map of the repository

[![Last commit](https://img.shields.io/github/last-commit/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos/commits) [![Repo size](https://img.shields.io/github/repo-size/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![Top language](https://img.shields.io/github/languages/top/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE) [![CI](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml/badge.svg)](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml)

This map summarises only what the repository really contains today: 59 files in the tree, main language JavaScript and MIT licence. The badges above are dynamic GitHub badges (last commit, size and language), not hand-written figures; if the repo changes, the badge changes by itself.

### Architecture and flow at a glance

```mermaid
flowchart LR
  U["User"]
  G["Game in the browser (PWA)"]
  MA["Map and crop layers"]
  SI["Simulation with book data"]
  B["Books with DOI"]
  U --> G
  G --> MA
  MA --> SI
  B --> SI
```

| What you want | Where it is | How to use it / get in |
|---|---|---|
| `ROADMAP.md` | [`ROADMAP.md`](ROADMAP.md) | Open the linked folder or file and follow its own README or guide. |
| `Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf` | [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) | Open the linked folder or file and follow its own README or guide. |
| `captura-capa-aptitud.png` | [`captura-capa-aptitud.png`](captura-capa-aptitud.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-capa-humedad.png` | [`captura-capa-humedad.png`](captura-capa-humedad.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-capa-sanidad.png` | [`captura-capa-sanidad.png`](captura-capa-sanidad.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-capa-suelo.png` | [`captura-capa-suelo.png`](captura-capa-suelo.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-mapa.png` | [`captura-mapa.png`](captura-mapa.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-paso1.png` | [`captura-paso1.png`](captura-paso1.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-paso10.png` | [`captura-paso10.png`](captura-paso10.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-paso2.png` | [`captura-paso2.png`](captura-paso2.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-paso3.png` | [`captura-paso3.png`](captura-paso3.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-paso4.png` | [`captura-paso4.png`](captura-paso4.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-paso5.png` | [`captura-paso5.png`](captura-paso5.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-paso6.png` | [`captura-paso6.png`](captura-paso6.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-paso7.png` | [`captura-paso7.png`](captura-paso7.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-paso8.png` | [`captura-paso8.png`](captura-paso8.png) | Open the linked folder or file and follow its own README or guide. |
| `captura-paso9.png` | [`captura-paso9.png`](captura-paso9.png) | Open the linked folder or file and follow its own README or guide. |
| `datos-libros.json` | [`datos-libros.json`](datos-libros.json) | Open the linked folder or file and follow its own README or guide. |
| `datos.js` | [`datos.js`](datos.js) | Open the linked folder or file and follow its own README or guide. |
| Documentation (docs/) | [`docs/`](docs/) | Open the linked folder or file and follow its own README or guide. |

### Real forms, platforms and versions

| Form / platform | Where it is | Honest note |
|---|---|---|
| PWA / navegador | [index.html](index.html) | Step-by-step detail in the sections above in this README. |
| MSIX / Xbox | [msix/](msix/) | Step-by-step detail in the sections above in this README. |
| Capturas reales | [captura-mapa.png](captura-mapa.png) | Step-by-step detail in the sections above in this README. |

Author: **Lucas Mateo Tabares Franco** · MIT licence · Repository: [`iglm/simulacion-de-cultivos`](https://github.com/iglm/simulacion-de-cultivos)

<!-- donaciones-lucas-mateo -->
## Support this project

This project is free and open source under its license, and it will stay that way. If you find it useful and want to support the work of Lucas Mateo Tabares Franco, you may make a voluntary donation. Donating is not required to use it, does not buy features or support, and does not change the license.

- **Binance Pay ID (Binance UID):** `73300140`

<details>
<summary>Cryptocurrency donation</summary>

- **USDT (BEP20 / BNB Smart Chain network):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (Bitcoin network):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (Tron / TRC20 network; minimum deposit >0.99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

Use only the network shown for each asset; sending on another network may cause loss of funds.
</details>
