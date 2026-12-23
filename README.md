🌐 [Español](README.md) · [English](README.en.md) · [中文简体](README.zh-CN.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [हिन्दी](README.hi.md)

# Simulación de Cultivos

Un juego tipo *Cities: Skylines* pero de **agronomía cafetera**: eres el alcalde agrónomo
de una vereda y construyes caminos, casas, bodega, beneficio, vivero, tanque de agua, cerca, parcelas de café,
plátano y asocio café+plátano, sombra y riego; aplicas ácidos húmicos y fertilización;
controlas broca y roya; y sobrevives al clima, al precio del café y al crédito.

**Autor: Lucas Mateo Tabares Franco** · v0.7.1 mapa jugable en celular (inspector y leyenda fuera del mapa, mapa fijo al bajar a las herramientas, toque sin mover la página; TV/mando intactos), sobre Conceptos Informáticos gamificados v0.7.0 y el menú por categorías v0.6.1 y los props Text3D v0.6.0 · 100 % autónomo local (2026-12-14) · Licencia MIT

📄 **Descripción completa v0.3.0 (PDF, 21 páginas, con capturas):**
[`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf)
— documento para pedir opinión a otra IA sin contexto previo: concepto, mecánicas,
20 herramientas, 46 parámetros con fuente/etiqueta, arquitectura Xbox, límites,
roadmap y preguntas de crítica. La v0.3.1 añadió el Paso 1, la v0.3.2 el Paso 2, la v0.3.3 el Paso 3, la v0.4.0 el salto de escala la v0.4.1 el Paso 5, la v0.4.2 Xbox/TV/MSIX, la v0.4.3 el Paso 7 de calidad la v0.5.0 el mapa continuo, la v0.5.1 el render cartográfico y la v0.6.0 los props Text3D descritos abajo.

## Cómo jugar ya (sin instalar nada)

- **Un solo archivo:** abre `Simulacion-de-Cultivos-jugable.html` en cualquier navegador (PC, celular, TV).
- **Carpeta PWA:** sirve esta carpeta por HTTPS o en local:
  `python3 -m http.server 8000` y abre `http://localhost:8000/`.
  Como PWA se puede instalar y funciona sin conexión (service worker + guardado local).

## Controles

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

Interfaz pensada para TV: área segura del 5 % (TV safe area), foco visible amarillo
de alto contraste (cursor con doble borde y botones `.pad-focus`), texto grande,
layout compacto con barra de estado siempre visible (herramienta, capa, distancia,
velocidad y cursor) y tarjetas fusionadas sin bloques repetidos.

**HUD coherente v0.4.3 (Paso 7):** una sola fuente (`hudSummary`) para hectáreas
propias, equivalente en café, plantas sembradas, colinos de vivero y trabajadores:
arranque 0,08 ha ≈ 400 árboles (0,08 × 5.000/ha), vivero 400 colinos café + 120
plátano, trabajadores necesarios/capacidad; al comprar una hectárea pasa a
1,08 ha ≈ 5.400. Casillas sin lote, bosque y quebrada no muestran presiones de
broca/roya/sigatoka/picudo (capa sanidad en gris = no aplica) y cada lote solo
muestra las plagas de su cultivo.

**Guardado local v2 (v0.4.2):** se guarda solo con versión y UI —tierra comprada/
hectáreas, distancia por lote, edad/etapa, clima El Niño/La Niña, velocidad,
cursor/cámara/capa/herramienta/panel— y migra partidas viejas planas y la clave
anterior `vereda-viva` sin romper la partida; guardado corrupto arranca partida nueva.

**MSIX / Dev Mode:** configuración en [`msix/partner-center.json`](msix/partner-center.json)
(placeholders `REPLACE_WITH_*`: Identity/Publisher se copian exactos de Partner
Center, nunca se inventan) y checklist completo en
[`docs/XBOX-DEV-MODE-MSIX.md`](docs/XBOX-DEV-MODE-MSIX.md), sin publicar nada.


**Paso A (endurecimiento v0.5.0):** service worker purga cachés anteriores
en `activate`, MSIX alineado a `0.6.0.0` sin tocar Identity/Publisher/URL,
fallo de `localStorage` con aviso visible `save-warning` sin mutar la partida,
y pruebas de purga, error de guardado, coherencia de versión y mando sin
acciones huérfanas. Checklist en `docs/XBOX-DEV-MODE-MSIX.md`.

## v0.6.0 — Props Text3D: edificios de verdad, no emoji

![Props Text3D v0.6.0](captura-paso10.png)

Casa, bodega, beneficiadero, vivero, tanque de agua y cerca ya no son un
emoji sobre un prisma: son **geometría paramétrica real** generada con
[Text3D Engine](https://github.com/iglm/text3d-engine), el motor 3D por
texto propio del autor (licencia MIT). Cada pieza nace de una línea DSL
—`casa(ancho=6, fondo=5) | rotar(grados=180)`,
`beneficiadero(ancho=6.4, fondo=4.6)`, `tanque(radio=1.0, alto=2.0)`,
`cerca(largo=9, postes=5)`, `vivero(ancho=5.2, fondo=3.6, filas=2)`— con
partes semánticas (techo, tolva, tapa, largueros, polisombra). La malla
(1.228 triángulos) quedó **horneada en `props-text3d.js`**: el juego la
proyecta isométrico en canvas con caras traseras fuera, sombreado por
normal y orden del pintor, sin depender del motor, sin red y sin ninguna
dependencia GPL. Regenerar los props es un comando con una copia local
del motor: `python3 tools/generar-props-text3d.py --motor <ruta>`.

Dos construcciones nuevas con efecto (etiqueta: balance de juego):
**tanque de agua** ($1.600) da +10 de humedad a las parcelas vecinas y
amortigua el castigo del mes seco; **cerca** ($500) baja la presión de
broca y picudo en las parcelas vecinas. Total: 23 herramientas.

## v0.5.1 — Render cartográfico continuo

![Render cartográfico v0.5.1](captura-paso9.png)

Superficie topográfica continua por interpolación bilineal de elevación
(`elevationAt`), sombreado hillshade según gradiente/aspecto y curvas de nivel
por marching squares (`contourSegments`), sin rombos con bordes duros.
Quebrada y caminos se dibujan como polilíneas suaves Catmull-Rom; café,
plátano, asocio, sombra y bosque varían densidad/altura según edad, salud,
distancia de siembra y detalle progresivo al hacer zoom. Seis capas temáticas
(`normal`, `suelo`, `sanidad`, `humedad`, `aptitud`, `tierra`) con gradiente y
leyenda clara; sin símbolos `$` repetidos en la vista normal: el precio exacto
vive en el inspector contextual flotante o en la capa tierra. HUD flotante
mínimo sobre el mapa (inspector + leyenda), controles Xbox/teclado/ratón y
guardado local intactos, 100 % autónomo sin servidor.

## v0.5.0 — Mapa continuo de finca real

La vista deja de sentirse como cuadrícula con tarjetas: mapa cartográfico continuo
con valle central, laderas suaves y montañosas, alta montaña, ribera/quebrada,
bosque protector, camino veredal, curvas de nivel, etiquetas de zona, brújula,
escala y retícula de inspección. Cámara suave con desplazamiento, zoom
0,65–2,6× e inclinación/relieve 28–78 % (arrastrar, rueda, `[ ]`, LT/RT y stick
derecho), HUD limpio y paleta horizontal.

**La tierra vale distinto según geografía:** precio y potencial café/plátano por
zona, pendiente, altitud (café óptimo 1.200–1.800 m s. n. m.; plátano
0–1.600), cercanía a agua y a camino. En la semilla base el valor va de
$700 a $2.800 por 0,1 ha; una parcela plana premium de ejemplo vale $2.600
frente a $650 en alta montaña empinada. Quebrada y bosque se protegen, sin precio.

**100 % autónomo local:** mapa, simulación, clima, vivero, edades, distancia,
economía y guardado funcionan en el equipo, sin conexión ni servidor externo.
No hay endpoints, sincronización ni despliegue que mantener.

## Mecánicas (simulación por meses, mandato de 6 años)

- **Capital y crédito v0.4.1:** capital inicial cómodo **$50.000** y cupo de
  crédito **$60.000** al 1,5 %/mes desde el principio, con disponible visible
  en panel/HUD, para comprar hectáreas e infraestructura sin asfixia pese al
  terreno inicial de ~400 árboles. Botón crédito +$10.000, abono $5.000.
- **Construcción:** caminos (conectividad +15 % rendimiento), casas (mano de obra),
  bodega (menos pérdidas), beneficio (café +35 %), vivero (siembras más baratas y sanas),
  sombra, riego.
- **Parcelas:** café, plátano (ingreso mensual) y asocio café+plátano; café primera cosecha a los 18 meses y plena a los 36; plátano desde 9-12 meses (datos de libros).
- **Suelo/fertilidad:** se agota con café solo; se recupera con plátano, asocio, sombra y
  ácidos húmicos. Fertilización da impulso temporal.
- **Sanidad v0.3.3 (Paso 3):** manejo integrado sin soluciones mágicas.
  Café: **broca** con umbral de acción **5 %** de frutos brocados y **roya**
  con umbral **10 %** de incidencia, evolución mensual según clima/humedad,
  sombra, poda, nutrición, trampa y re-recolección/repase. Plátano/asocio:
  **sigatoka** con deshoje selectivo dejando **8–9 hojas a floración y ≥5 a
  cosecha** (sobre-deshojar se rechaza), **picudo** con trampa sanitaria y
  material sano, y **moko** solo con erradicación/sanidad. Ácidos húmicos
  mejoran suelo/raíz de forma modesta y **no curan** sigatoka, picudo ni moko;
  control roya no cura sigatoka y deshoje no cura picudo/moko. Labores solo
  donde corresponde: zoqueo cafetal **60+ meses** con retorno de **18 meses**,
  poda con efecto temporal de 6 meses, encalado acercando pH hacia **5,5** y
  rechazado si ya está en objetivo. Panel 🩺 e inspección dicen el **problema
  dominante**, su nivel frente al umbral y la **labor que ataca la causa**;
  la capa sanidad pinta presión real por cultivo y el punto rojo marca alerta.
- **Escala y tierra v0.4.0:** arrancas con **0,08 ha habilitadas ≈ 400 árboles**
  (0,08 × 5.000 café/ha) y vivero con 400 colinos de café. El resto del mapa
  se compra: herramienta **Comprar tierra** (casilla 0,1 ha según aptitud y
  pendiente), botón **Comprar hectárea** (10 casillas con descuento) o
  construyendo en tierra no propia, que primero la compra. Quebrada/bosque
  protector no se compra para construir. HUD y panel muestran hectáreas y
  capacidad de árboles.
- **Clima ENSO v0.4.0:** fases neutro / **El Niño** (lluvia ×0,55, +1,5 °C,
  plátano sensible sin riego) / **La Niña** (lluvia ×1,45, más roya y
  sigatoka, erosión en laderas), con sol/nublado/lluvia visible en el mapa.
- **Altitud v0.4.0:** cada lote tiene m s. n. m. con efecto real: café óptimo
  **1200–1800** y plátano **0–1600**; fuera del rango bajan desarrollo y
  productividad, además de la aptitud por pendiente.
- **Vivero y edades v0.4.0:** inventario de colinos café/plátano con calidad;
  el edificio vivero produce material cada mes y sembrar consume stock propio
  (mejor salud inicial) o material externo. Cada lote lleva etapa **joven /
  levante / producción / adulto**, nutrición, edad, cosecha y sanidad propias.
- **Vista 3D v0.4.0:** mapa isométrico con relieve por altitud, caras laterales,
  volumen/altura de plantas según edad y cultivo, edificios con volumen, tierra
  en venta atenuada con 🧭, lluvia animada y sol según clima. La lógica pura
  sigue separada y testeable en Node; canvas/mando es solo capa visual.
- **Clima base:** lluvia mensual estacional tipo zona cafetera; meses secos castigan sin riego,
  exceso de lluvia sube la roya.
- **Cosecha:** café en abr–may y oct–nov (cargas de pergamino seco, unidad del juego);
  precio del café con caminata aleatoria.
- **Mano de obra:** cada cultivo/edificio pide jornales; sin casas suficientes, todo rinde menos.
- **Terreno v0.3.0:** cada casilla tiene altitud, pendiente, pH, humedad y aptitud café/plátano; quebrada y bosque protector no son construibles y protegen agua/suelo vecino.
- **Labores v0.3.0:** zoqueo de cafetal adulto, poda, deshoje selectivo, trampa de broca permanente y encalado según pH.
- **Capas v0.3.0:** normal, suelo, sanidad, humedad y aptitud, con minimapa y zoom.
- **Ritmo v0.4.1:** pausa para planear; **Normal** 1 mes cada 1,6 s,
  **Rápido** cada 0,8 s y **Turbo** cada ~0,27 s (meses como minutos),
  además de avanzar mes a mes con X/Espacio si prefieres paso a paso.
- **Misiones guiadas v0.3.1 (primeros 10 minutos):** llegar a 3 parcelas con
  plátano/asocio (flujo temprano), 3 con café/asocio (futuro), aplicar 2 labores
  de manejo cultural (deshoje 8–9 hojas, poda, trampa o encalado) y sembrar
  sombra junto a quebrada/bosque o en ladera; cada una paga bono único de $300
  y convive con el mandato de 72 meses.
- **Mensajes educativos v0.3.1:** al inspeccionar una casilla y al aplicar o
  rechazar una labor, 1–2 líneas explican el porqué (p. ej. los ácidos húmicos
  no curan sigatoka; el zoqueo es para cafetal adulto).
- **Balance v0.3.2 (Paso 2):** café solo = mayor potencial a mediano/largo
  plazo (rampa 18–36 meses, cosechas abr–may y oct–nov, sensible a edad/zoqueo,
  broca/roya y pH/suelo; beneficio **+35 %** real en código, bodega evita 10 %
  de pérdida poscosecha y camino adyacente potencia). Plátano = flujo mensual
  con rampa 9–12 meses (6,6 t/ha monocultivo; 4,5–4,9 t/ha/ciclo en asocio),
  sujeto a clima/riego, deshoje 8–9 hojas y sigatoka/picudo/moko (moko se
  erradica, no se deshoja). Asocio = ingreso mensual + sombra/materia orgánica
  con café al **0,75 fertilizado / 0,72 sin fertilizar**, exigiendo nutrición
  (potasio) y 2 jornales por parcela. Panel en pantalla compara las 3 opciones.
- **Flujo de caja v0.3.2:** cada mes se desglosa en pantalla y en el diario:
  ingresos café + plátano frente a jornales, recolección (destajo), mantenimiento
  e interés del crédito 1,5 %/mes, más lo ya pagado entre meses (labores, abonos,
  construcción, abono a deuda) y acumulado. Si la caja baja, el juego explica
  el rubro mayor y si es mes sin cosecha de café.
- **Distancia de siembra v0.4.1:** al elegir café, plátano o asocio se
  selecciona **amplia / estándar / densa** (botones, tecla F o stick derecho).
  Café: 2×2=2500, 2×1=5000 y 1,5×1=6667 plantas/ha. Plátano: 3×3=1111,
  3×2=1667 y 2×2=2500/ha. Asocio: barreras cada 14 m (357 plátano/ha,
  café 0,92/0,90), mateado estándar 278/ha (café 0,75/0,72 La Catalina) y
  denso con más competencia (0,68/0,64). La distancia cambia plantas/casilla,
  costo inicial, consumo de vivero, rendimiento, jornales, competencia por
  suelo/nutrientes y presión de broca/roya/sigatoka/picudo: denso sube el
  techo pero exige insumos, agua, manejo y cosecha; amplio abarata y alivia
  sanidad con menor techo por casilla.
- **Objetivos:** 25 cargas, caja ≥ $90.000 y suelo promedio ≥ 55 → victoria.
  Quiebra o fin del mandato sin metas → derrota. Guardado automático local.


## Datos de tus libros (64 parámetros en v0.5.1)

Orden de Lucas (2026-12-13): el juego usa los datos de cultivos de sus libros.
Cada parámetro vive en `datos-libros.json` / `datos.js`, se muestra dentro del juego
con el botón **«📚 Datos de tus libros»** y lleva etiqueta de evidencia:
**medido**, **literatura**, **extrapolado** o **balance de juego**. Nada inventado
se presenta como dato real; p. ej. los ácidos húmicos no bajan sigatoka porque en
los libros del autor constan cero ensayos de humatos contra sigatoka/Foc en plátano.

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

## Probarlo en Xbox (sin publicar nada)

Ruta exacta, en orden:

1. **Dev Mode (prueba en tu consola):** activa el modo desarrollador en la Xbox
   (app *Xbox Dev Mode*, cuenta de desarrollador de Lucas ya aprobada), reinicia en Dev Mode
   y abre el portal remoto desde el PC: `https://<IP-de-tu-Xbox>:11443`.
2. **Empaquetar la PWA como MSIX:** sube esta carpeta a un hosting HTTPS propio
   (p. ej. un subdominio de lucasmateo.cloud) y genera el paquete con
   [PWABuilder](https://www.pwabuilder.com/) → *Package for Stores → Windows*,
   usando el `Package/Identity/Name` y `Publisher` exactos de Partner Center.
   Alternativa: empaquetar el HTML local con el mismo manifest.
3. **Instalar en la consola:** en el portal remoto de Dev Mode → *Add* → sube el `.msix`
   (o `.appx`) generado → *Launch*. El juego abre a pantalla completa y el mando
   funciona de una vez (Gamepad API).
4. **Partner Center (cuando Lucas decida publicar):** crear producto
   *MSIX or PWA game*, reservar nombre, subir el paquete firmado con la identidad de la
   cuenta, completar ficha (icono 512×512 ya incluido en `icons/`, capturas, descripción,
   clasificación por edades) y enviar a certificación. **Nada de esto se ha publicado.**

Nota honesta: el prototipo no se ha ejecutado todavía dentro de la consola; se verificó
en esta VM con pruebas automatizadas de lógica y render (ver abajo). La primera prueba
real en Dev Mode es el paso 1–3 de arriba.

## Verificación

```bash
node --check game.js && node --check props-text3d.js   # sintaxis
node test_juego.js     # flujo construir → 24 meses → cosechar → crédito → fin de partida
```

Resultado v0.4.1: `node test_juego.js` añade Paso 5 — capital inicial
$50.000, cupo crédito $60.000 visible y rechazo sobre cupo; distancia
café 250/500/667 plantas por casilla con costo/vivero/jornales crecientes,
rendimiento amplia < estándar < densa, barreras penalizan menos que mateado,
denso presiona roya/sigatoka; ritmo pausa/normal/rápido/turbo (turbo 6 meses
por intervalo normal) con alias 1x/2x y paso a paso; 64 parámetros
etiquetados. Captura Paso 5: `captura-paso5.png`.
Resultado v0.4.0: `node test_juego.js` añade salto de escala — arranque
0,08 ha/400 árboles, compra de casilla 0,1 ha, hectárea con descuento y
auto-compra al construir; clima Niño/neutro/Niña con lluvia diferenciada,
presión roya/sigatoka y erosión de ladera; altitud óptima vs mala en café y
plátano; vivero que produce y siembra que consume 400 colinos; etapas
joven/levante/producción/adulto; 54 parámetros etiquetados. Captura Paso 4:
`captura-paso4.png` (render PIL del estado real; esta VM no tiene navegador
gráfico, smoke DOM/canvas con stub en verde).
Resultado v0.3.3: `node test_juego.js` añade Paso 3 — diagnóstico dominante
con umbrales broca 5 % / roya 10 % / sigatoka-hojas / picudo-trampa /
moko-erradicar, labores rechazadas sin cobro fuera de cultivo, sin curas
cruzadas (húmicos/roya/deshoje no curan lo que no les toca), trampa sanitaria
broca en café y picudo en plátano con efecto mensual, zoqueo 60+ meses con
retorno 18, poda temporal, encalado pH→5,5, evolución diferenciada por
humedad/sombra/manejo y capa sanidad por presión real; 46 parámetros intactos.
Captura Paso 3: `captura-paso3.png`.
Resultado v0.3.2: `node test_juego.js` añade Paso 2 — estrategias automatizadas
(6 parcelas, 72 meses: primer ingreso plátano mes 9 vs café mes 22; ingreso total
café solo > plátano solo; asocio con ingreso mensual + café), penalización asocio
0,75/0,72 y beneficio ×1,35 en cosecha controlada, bodega/camino potencian,
flujo transparente que suma por rubros con interés 1,5 %/mes, labores/abonos/
construcción/abono a deuda registrados y explicación cuando la caja baja;
deshoje baja sigatoka (picudo/moko no, desde v0.3.3) y moko se explica como erradicación; 46 parámetros
intactos. Captura Paso 2: `captura-paso2.png`.
Resultado v0.3.1: `node test_juego.js` verifica flujo completo, 46 parámetros con fuente/etiqueta, terreno protegido, efecto/costo de labores, capas, migración de guardado viejo y el Paso 1: pausa avanza 0 meses, 1x avanza 1 y 2x avanza 2 por intervalo; misiones de plátano temprano, manejo cultural y proteger agua se cumplen con bono único; mensajes de húmicos/sigatoka, deshoje 8–9 hojas, zoqueo y quebrada presentes y breves. Capturas por capa: `captura-mapa.png`, `captura-capa-suelo.png`, `captura-capa-sanidad.png`, `captura-capa-humedad.png`, `captura-capa-aptitud.png`; captura Paso 1: `captura-paso1.png`.
Esta VM no tiene navegador gráfico; la captura es render PIL del estado real del juego.

## Estructura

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

Sin datos personales, sin claves, sin red: todo corre local en el equipo del jugador.

## 🎓 Conceptos Informáticos en el juego (v0.7.0)

Los conceptos del podcast **Conceptos Informáticos con Ejemplos de Finca**
viven dentro del juego como retos de decisión, no como quiz pasivo: cada reto
se desbloquea haciendo algo real en la finca (sembrar, avanzar meses, aplicar
labores, construir el tanque, comprar tierra…) y se resuelve eligiendo la
decisión correcta de manejo, con retroalimentación inmediata que explica el
concepto con la analogía de finca. Acertar a la primera da 100 XP (50 tras
fallar, más bono por racha); hay 5 niveles (de 🌱 Aprendiz de la vereda a
🎓 Agrónomo programador) e insignias a los 3/6/9/13 conceptos. Son 13 retos:
datos con etiquetas y alineación por fecha y zona horaria (episodio 001
xarray), variable, condicional, dato faltante (NaN), bucle, lista,
diccionario, caché, función, respaldo y depurar. Se responde con las teclas
**7/8/9** o tocando la opción; el avance se guarda en la partida local y las
partidas viejas migran sin perder nada. La recompensa es XP: no toca la
economía de la simulación.

Ideas de gamificación cosechadas de
[HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) (licencia MIT;
fork `iglm/Game-Anything` en observación): aprender decidiendo, feedback
inmediato, mejorar rejugando y conocimiento incrustado en las reglas. El
código de los retos es propio, sin dependencia ni red: el juego sigue
100 % autónomo offline.

## Estado y privacidad

- **Estado:** v0.7.1 jugable en navegador/PWA; siguiente paso según
  [`ROADMAP.md`](ROADMAP.md). Aún no ejecutado dentro de la Xbox ni publicado
  en Partner Center.
- **Privacidad:** sin cuentas, sin claves, sin datos personales y sin red
  obligatoria; el guardado vive solo en el equipo del jugador.
- **Licencia:** MIT, autor Lucas Mateo Tabares Franco.

> Historial: nombre interno anterior «Vereda Viva» (prototipo inicial v0.1.0–v0.2.0);
> el nombre visible y oficial desde 2026-12-13 es **Simulación de Cultivos**.


---

<!-- m374-mapa-visual -->
## 🗺️ Mapa visual del repositorio

[![Last commit](https://img.shields.io/github/last-commit/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos/commits) [![Repo size](https://img.shields.io/github/repo-size/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![Top language](https://img.shields.io/github/languages/top/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE) [![CI](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml/badge.svg)](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml)

Este mapa resume solo lo que el repositorio contiene de verdad hoy: 59 archivos en el árbol, lenguaje principal JavaScript y licencia MIT. Los distintivos de arriba son dinámicos de GitHub (último commit, tamaño y lenguaje), no cifras escritas a mano; si algo cambia en el repo, el distintivo cambia solo.

### Arquitectura y flujo, de un vistazo

```mermaid
flowchart LR
  U["Usuario"]
  G["Juego en el navegador (PWA)"]
  MA["Mapa y capas del cultivo"]
  SI["Simulación con datos de los libros"]
  B["Libros con DOI"]
  U --> G
  G --> MA
  MA --> SI
  B --> SI
```

| Qué quieres | Dónde está | Cómo se usa / cómo entrar |
|---|---|---|
| `ROADMAP.md` | [`ROADMAP.md`](ROADMAP.md) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf` | [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-capa-aptitud.png` | [`captura-capa-aptitud.png`](captura-capa-aptitud.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-capa-humedad.png` | [`captura-capa-humedad.png`](captura-capa-humedad.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-capa-sanidad.png` | [`captura-capa-sanidad.png`](captura-capa-sanidad.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-capa-suelo.png` | [`captura-capa-suelo.png`](captura-capa-suelo.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-mapa.png` | [`captura-mapa.png`](captura-mapa.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-paso1.png` | [`captura-paso1.png`](captura-paso1.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-paso10.png` | [`captura-paso10.png`](captura-paso10.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-paso2.png` | [`captura-paso2.png`](captura-paso2.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-paso3.png` | [`captura-paso3.png`](captura-paso3.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-paso4.png` | [`captura-paso4.png`](captura-paso4.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-paso5.png` | [`captura-paso5.png`](captura-paso5.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-paso6.png` | [`captura-paso6.png`](captura-paso6.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-paso7.png` | [`captura-paso7.png`](captura-paso7.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-paso8.png` | [`captura-paso8.png`](captura-paso8.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `captura-paso9.png` | [`captura-paso9.png`](captura-paso9.png) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `datos-libros.json` | [`datos-libros.json`](datos-libros.json) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| `datos.js` | [`datos.js`](datos.js) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |
| Documentación (docs/) | [`docs/`](docs/) | Abrir la carpeta o archivo enlazado y seguir su propio README o guía. |

### Formas, plataformas y versiones reales

| Forma / plataforma | Dónde está | Nota honesta |
|---|---|---|
| PWA / navegador | [index.html](index.html) | Detalle paso a paso en las secciones de arriba de este README. |
| MSIX / Xbox | [msix/](msix/) | Detalle paso a paso en las secciones de arriba de este README. |
| Capturas reales | [captura-mapa.png](captura-mapa.png) | Detalle paso a paso en las secciones de arriba de este README. |

Autor: **Lucas Mateo Tabares Franco** · Licencia MIT · Repositorio: [`iglm/simulacion-de-cultivos`](https://github.com/iglm/simulacion-de-cultivos)

<!-- donaciones-lucas-mateo -->
## Apoya este proyecto

Este proyecto es gratuito y de código abierto bajo su licencia, y seguirá siéndolo. Si te resulta útil y quieres apoyar el trabajo de Lucas Mateo Tabares Franco, puedes hacer una donación voluntaria. Donar no es requisito para usarlo, no compra funciones ni soporte, y no cambia la licencia.

- **Binance Pay ID (UID de Binance):** `73300140`

<details>
<summary>Donación con criptomonedas</summary>

- **USDT (red BEP20 / BNB Smart Chain):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (red Bitcoin):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (red Tron / TRC20; depósito mínimo >0,99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

Usa únicamente la red indicada para cada activo; enviar por otra red puede causar la pérdida de los fondos.
</details>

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
