# ROADMAP — Simulación de Cultivos, paso a paso

Desarrollo por versiones **jugables**: cada versión se prueba jugando el flujo
completo (construir → avanzar meses → cosechar → fin de partida) y pasa
`node test_juego.js` en CI antes de cerrarse. Ninguna versión se declara lista
sin evidencia: salida de pruebas, captura y, cuando aplique, prueba en consola.

Autor: **Lucas Mateo Tabares Franco**. Datos de cultivo siempre desde los libros
del autor, con fuente y etiqueta de evidencia (medido / literatura /
extrapolado / balance de juego) en `datos-libros.json`.

## v0.2.0 — Data-driven (hecha, 2026-12-13)

- Mapa 14×10, 15 herramientas, simulación mensual, crédito, clima, broca/roya,
  cosecha en cargas, objetivos, guardado local, mando/teclado/ratón/táctil.
- 34 parámetros de los libros del autor con fuente y etiqueta.
- Aceptación verificada: `node test_juego.js` OK (flujo completo + datos +
  húmicos sin bajar sigatoka); captura del mapa; PWA instalable sin conexión.

## v0.3.0 — Mapa, terreno y herramientas (hecha, 2026-12-13)

- Terreno con pendiente, altitud y aptitud por casilla (café/plátano según piso
  térmico); quebrada y bosque protector no construibles.
- Herramientas nuevas: zoqueo/renovación de cafetal, poda, deshoje de plátano,
  trampa de broca (re-recolección), encalado según pH.
- Minimapa, zoom y capas (suelo, sanidad, humedad) con mando.
- **Aceptación verificada:** terreno variado con semilla, quebrada/bosque no
  construibles, 20 herramientas, prueba de efecto/costo de zoqueo, poda,
  deshoje, trampa y encalado, capas normal/suelo/sanidad/humedad/aptitud con
  minimapa y zoom, captura de cada capa y CI verde.

## v0.3.1 — Paso 1: primeros 10 minutos (hecha, 2026-12-13)

- Ritmo temporal: pausa (arranque), 1x, 2x y avanzar mes a mes, con mando
  (Menu alterna, View pausa), teclado (P/1/2) y botones táctiles.
- Misiones guiadas integradas al mandato de 72 meses: plátano para flujo
  temprano, café a futuro, manejo cultural (deshoje 8–9 hojas, poda, trampa,
  encalado) y proteger quebrada/bosque/pendiente con sombra; bono único $300.
- Mensajes educativos breves (1–2 líneas) al inspeccionar, aplicar o rechazar
  labores: húmicos no curan sigatoka, zoqueo solo en cafetal adulto, etc.
- PDF de descripción completa v0.3.0 subido al repo y enlazado en README.
- **Aceptación verificada:** `node test_juego.js` en verde con pruebas nuevas
  de ritmo (pausa=0, 1x=1, 2x=2 meses por intervalo), misiones cumplidas con
  bono único y mensajes presentes/breves; 46 parámetros intactos; CI verde.

## v0.3.2 — Paso 2: balance y flujo de caja (hecha, 2026-12-13)

- Balance claro café solo (rampa 18–36, cosechas abr–may/oct–nov, beneficio
  +35 %, bodega/camino, broca/roya/pH/edad-zoqueo) vs plátano (flujo mensual
  rampa 9–12 meses, 6,6 t/ha mono y 4,5–4,9 asocio, clima/riego, deshoje
  8–9 hojas, sigatoka/picudo/moko) vs asocio (ingreso mensual + sombra/materia
  orgánica, café 0,75 fertilizado / 0,72 sin fertilizar, más nutrición y mano
  de obra). Panel comparativo en pantalla.
- Flujo de caja mensual transparente: ingresos café/plátano vs jornales,
  recolección, mantenimiento, interés 1,5 %/mes y lo pagado entre meses
  (labores, abonos, construcción, abono a deuda), con acumulado y explicación
  breve cuando la caja baja. Victoria/derrota 72 meses sin cambios.
- **Aceptación verificada:** `node test_juego.js` en verde con estrategias
  automatizadas 72 meses, penalización/beneficio en cosecha controlada y
  desglose que suma por rubros; 46 parámetros intactos; captura Paso 2; CI verde.

## v0.3.3 — Paso 3: manejo integrado sanitario (hecha, 2026-12-13)

- Café: broca (umbral 5 % frutos brocados) y roya (umbral 10 % incidencia)
  con evolución mensual por clima/humedad, sombra, poda, nutrición, trampa
  sanitaria y re-recolección/repase; bajar presión no la elimina.
- Plátano/asocio: sigatoka con deshoje selectivo 8–9 hojas a floración y
  ≥5 a cosecha (sobre-deshoje rechazado), picudo con trampa/material sano y
  moko solo erradicación/sanidad. Sin curas mágicas cruzadas: húmicos no
  curan sigatoka/picudo/moko, control roya no cura sigatoka, deshoje no
  cura picudo/moko.
- Labores coherentes: zoqueo 60+ meses con retorno 18, poda temporal 6 meses,
  encalado pH hacia 5,5 rechazado en objetivo, rechazos sin cobro.
- Panel 🩺, inspección y capa sanidad: problema dominante, nivel frente al
  umbral, labor que ataca la causa y alertas de la finca.
- **Aceptación verificada:** `node test_juego.js` en verde con pruebas Paso 3
  de diagnóstico, restricciones, evolución diferenciada y capa sanidad;
  46 parámetros intactos; captura Paso 3; CI verde.

## v0.4.0 — Salto de escala y simulación (hecha, 2026-12-13)

- Arranque acotado **0,08 ha ≈ 400 árboles**; compra de casillas 0,1 ha,
  hectárea con descuento y auto-compra al construir en tierra no propia.
- Clima sol/lluvia con fases **El Niño** seco/cálido (plátano sensible sin
  riego) y **La Niña** lluviosa (roya/sigatoka y erosión en laderas).
- Altitud m s. n. m. por lote con efecto real: café óptimo 1200–1800,
  plátano 0–1600, parámetros etiquetados en `datos-libros.json` (54 total).
- Vivero con inventario/calidad de colinos y lotes por edades
  joven/levante/producción/adulto con nutrición y sanidad propias.
- Vista isométrica más 3D: relieve por altitud, volumen de plantas por
  edad/cultivo, edificios con volumen, lluvia/sol; lógica pura separada.
- **Aceptación verificada:** `node test_juego.js` en verde con pruebas de
  tierra/hectárea, ENSO, altitud, vivero/edades y presencia de vista 3D;
  captura Paso 4; CI verde.

## v0.4.1 — Paso 5: distancia, capital y turbo (hecha, 2026-12-13)

- Selección de distancia al sembrar café/plátano/asocio: amplia, estándar o
  densa (botones, tecla F, stick derecho), vinculada a plantas/casilla, costo
  inicial, consumo de vivero, rendimiento, jornales, competencia y presión
  sanitaria. Café 2500/5000/6667 por ha; plátano 1111/1667/2500; asocio
  barreras 14 m vs mateado La Catalina vs denso.
- Capital inicial cómodo $50.000 y cupo de crédito $60.000 al 1,5 %/mes desde
  el inicio, visible en panel, pese al terreno inicial de ~400 árboles.
- Ritmo pausa / normal / rápido / turbo (meses como minutos), con paso a paso
  opcional y alias 1x/2x para guardados viejos.
- **Aceptación verificada:** `node test_juego.js` en verde con pruebas de
  distancia/costo/rendimiento/sanidad, capital/cupo y turbo; 60 parámetros
  etiquetados; captura Paso 5; CI verde.

## v0.5.1 — Render cartográfico continuo (hecha, 2026-12-13)

- Superficie interpolada bilineal + hillshade + curvas marching squares;
  quebrada/caminos Catmull-Rom; coberturas por edad/salud/zoom.
- Seis capas con gradiente/leyenda (`normal`…`tierra`), sin `$` por casilla,
  precio en inspector flotante; HUD flotante mínimo sobre el mapa.
- Aceptación: `node test_juego.js` 23 bloques OK (interpolación, proyección
  continua, ausencia de `$`, simulación intacta), captura Paso 9, CI verde.

## v0.5.0 — Mapa continuo de finca real (hecha, 2026-12-13)

- Relieve valle/laderas/alta montaña/ribera/bosque, cauce y camino continuos,
  curvas de nivel, etiquetas, brújula/escala y retícula.
- Cámara suave pan/zoom/inclinación; valor de tierra por geografía, altitud,
  agua y camino; 64 parámetros etiquetados.
- Autonomía total local: sin conexión, endpoints ni servidor externo.

## v0.6.1 — Menú por categorías y claridad (hecha, 2026-12-14)

- [x] 23 herramientas agrupadas en Sembrar, Construir, Manejo de parcela, Sanidad y Tierra; solo se despliega una categoría.
- [x] Descripción y costo visibles en cada botón (sin depender de tooltip), ayuda por categoría y «Empieza aquí» en 3 pasos.
- [x] Al cambiar de herramienta con LB/RB o Q/E se abre sola su categoría.

## v0.6.0 — Props Text3D (hecha, 2026-12-14)

- Casa, bodega, beneficiadero, vivero, tanque y cerca como geometría
  paramétrica de Text3D Engine (motor propio MIT), horneada en
  `props-text3d.js` (1.228 triángulos, partes semánticas) y proyectada
  isométrico en canvas: caras traseras fuera, sombreado por normal,
  orden del pintor. Sin dependencia en tiempo de ejecución, sin red,
  sin GPL. Generador reproducible en `tools/generar-props-text3d.py`.
- Herramientas nuevas: tanque de agua (+10 humedad vecina y menos
  castigo en mes seco) y cerca (menos presión broca/picudo vecina),
  etiqueta balance de juego. Total 23 herramientas.
- Aceptación: `node test_juego.js` 24 bloques OK (geometría/DSL/partes,
  proyección acotada y ordenada, construir/demoler, efectos tanque/cerca
  con clima igualado, offline sin red), captura Paso 10, CI verde.

## v0.7.1 — Mapa jugable en celular (hecha, 2026-12-14)

- En pantalla pequeña (≤900 px) inspector y leyenda ya no flotan sobre el
  mapa: el inspector va como barra compacta debajo y la leyenda se oculta
  (vive en el panel Minimapa y capa). El mapa queda fijo arriba mientras se
  baja a las herramientas, tocarlo no mueve la página, HUD/estado compactos,
  acciones en fila deslizable, Avanzar mes grande y guía/conceptos cerrados
  al arranque. TV/mando (>900 px) sin cambios; simulación intacta.
- Aceptación: bloque de pruebas v0.7.1 (CSS móvil sin overlay sobre el mapa,
  mapa sticky, touch-action, orden mapa→herramientas→mes, versión coherente).

## v0.7.0 — Conceptos Informáticos gamificados (hecha, 2026-12-14)

- [x] 13 retos del podcast Conceptos Informáticos con Ejemplos de Finca
  dentro del juego: se desbloquean con acciones reales (sembrar, meses,
  labores, tanque, comprar tierra) y se resuelven decidiendo, con feedback
  inmediato y analogía de finca. XP, 5 niveles e insignias; teclas 7/8/9.
- [x] Ideas cosechadas de HKUDS/Game-Anything (MIT, fork en observación) con
  código propio; sin dependencia ni red, autónomo offline; guardado migra.
- Aceptación: bloque de pruebas v0.7.0 (desbloqueos, XP sin doble cobro,
  niveles/insignias, migración de partida vieja), CI verde.

## v0.8.0 — Economía y mercado

- Precio de carga con serie histórica y eventos de mercado (helada en Brasil,
  dólar, prima de calidad); venta en pergamino o cereza con factor real.
- Costos por labor con jornales de los libros; transporte según distancia y
  estado del camino; cooperativa que paga mejor con beneficio y calidad.
- Crédito con plazos y refinanciación (flujo de caja mensual visible ya en v0.3.2; sanidad integrada ya en v0.3.3).
- **Aceptación:** balance probado con 3 estrategias automatizadas (café solo,
  asocio, plátano primero) que terminan en victoria o derrota explicable;
  ningún precio/costo sin fuente o etiqueta de balance; CI verde.

## v0.8.0 — Clima y plagas vivas

- Clima por meses con sequía/lluvia extrema y pronóstico de 3 meses.
- Broca, roya, sigatoka, moko y picudo con dinámica poblacional, umbrales de
  acción de los libros y manejo integrado (cultural primero, químico último).
- Eventos: granizada, deslizamiento, escasez de recolectores en cosecha.
- **Aceptación:** cada plaga/enfermedad tiene prueba de dinámica (sube sin
  manejo, baja con manejo correcto, húmicos no curan sigatoka); eventos con
  semilla reproducible; CI verde.

## v0.4.2 — Xbox/TV, guardado y MSIX listo para Dev Mode (hecha, 2026-12-13)

- Mando Xbox en todos los flujos: cursor/cámara, herramienta/distancia,
  comprar hectáreas (L3), velocidad, capas y panel de datos (Guide/Share o
  LB+RB, B cierra), foco alto contraste y TV safe area 5 %.
- Guardado local v2 con migración: tierra/hectáreas, distancia por lote,
  edad, clima ENSO, velocidad y UI (cursor/cámara/capa/herramienta/panel).
- Preparación MSIX: `msix/partner-center.json` con placeholders exactos
  (Identity/Publisher no inventados), manifest fullscreen/landscape y
  checklist `docs/XBOX-DEV-MODE-MSIX.md` sin publicar en Partner Center.
- **Aceptación verificada:** `node test_juego.js` en verde con mapa de mando
  18 acciones, roundtrip/migración de guardado y placeholders MSIX; captura
  Paso 6; CI verde. Prueba dentro de la consola sigue pendiente de Lucas.

## v0.4.3 — Paso 7 calidad/Xbox: HUD coherente y TV compacta (hecha, 2026-12-13)

- HUD con fuente única `hudSummary`: 0,08 ha ≈ 400 árboles al arranque y
  1,08 ha ≈ 5.400 tras comprar hectárea; colinos y trabajadores sin cifras
  contradictorias entre paneles; panel clima/tierra/vivero se actualiza en
  cada render (antes quedaba estático).
- Sin lote/bosque/quebrada sin presiones de plagas engañosas: diagnóstico
  `aplica:false`, capa sanidad `null` en gris y `tileInfoText` solo con las
  plagas del cultivo del lote.
- Layout TV compacto: barra de estado (herramienta/capa/distancia/velocidad/
  cursor), mapa con altura acotada, tarjetas fusionadas y detalles plegables;
  stick derecho ↔ distancia, ↕ cámara, R3 también distancia.
- Guardado v2/migración y MSIX/checklist Dev Mode reverificados sin publicar.
- **Aceptación verificada:** `node test_juego.js` en verde con bloque Paso 7;
  captura Paso 7; CI verde. Prueba en consola sigue pendiente de Lucas.

## v0.8.0 — Xbox / MSIX de verdad

- PWA empaquetada a MSIX con identidad exacta de Partner Center; iconos,
  capturas y ficha en español; foco de mando auditado pantalla por pantalla.
- Prueba en Xbox Dev Mode: instalar, lanzar, jugar 12 meses con mando,
  guardar y reabrir.
- **Aceptación:** evidencia en consola (foto/video de Lucas o captura del
  portal), paquete `.msix` con hash registrado, preflight de paquete en verde,
  sin publicar todavía en la tienda.

## v1.0.0 — Partner Center

- Ficha completa: descripción, capturas 1920×1080, clasificación por edades,
  precio decidido por Lucas, política de privacidad (sin datos personales).
- Envío a certificación solo con palabra expresa de Lucas.
- **Aceptación:** certificación aprobada por Microsoft, enlace de tienda vivo,
  versión instalada desde la tienda jugada en consola.

## Reglas permanentes

- Paso a paso: una versión jugable a la vez; idea nueva va a este roadmap,
  no abre frente paralelo.
- Datos nuevos solo desde libros/fuentes reales, con etiqueta de evidencia.
- Sin secretos, sin datos privados, sin red obligatoria: el juego corre local.
- Cada cierre actualiza README, este roadmap y la memoria del proyecto.


## Paso A — Endurecimiento plataforma/guardado/Xbox (hecho, 2026-12-13)

- [x] SW `activate` purga cachés de versiones anteriores.
- [x] MSIX `0.6.1.0`, Identity/Publisher/URL intactos como placeholders.
- [x] Fallo de `localStorage` visible (`save-warning`), estado/migración intactos.
- [x] Pruebas purga, error guardado, coherencia versión y mando sin huérfanas.
- [ ] Prueba real en Xbox Dev Mode por Lucas (12 meses mando, cerrar/reabrir,
      offline, TV safe area), sin publicar en Partner Center.
