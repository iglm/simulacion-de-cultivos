# Simulación de Cultivos — Xbox Dev Mode y MSIX (checklist)

Autor: **Lucas Mateo Tabares Franco** · v0.6.1 · Licencia MIT.
Objetivo: probar el juego en la Xbox de Lucas en **Dev Mode**, sin publicar
nada en Partner Center. La publicación es decisión posterior de Lucas.

## 0. Antes de empezar (valores exactos, sin inventar)

- [ ] Hosting HTTPS propio con esta carpeta servida (la PWA exige HTTPS para
      service worker e instalación). Anota la URL real.
- [ ] En Partner Center → tu producto → **Product identity**, copia exactos:
      `Package/Identity/Name` y `Publisher`. Si el producto aún no existe,
      créalo como *MSIX or PWA game* solo para reservar identidad; **no**
      completes la publicación.
- [ ] Pega esos tres valores en `msix/partner-center.json`
      (`packageIdentityName`, `publisher`, `pwaUrl`). Si un valor no consta,
      deja el `REPLACE_WITH_*`: PWABuilder lo pedirá y no se inventa.
- [ ] Verifica local: `node test_juego.js` en verde y la PWA abre sin errores
      de consola; manifest con iconos 192/512 y captura ancha.

## 1. Empaquetar PWA → MSIX con PWABuilder

1. Entra a <https://www.pwabuilder.com/> y pega la URL HTTPS de la PWA.
2. *Package for Stores → Windows* (MSIX).
3. En opciones del paquete escribe **exactos** el `Package/Identity/Name` y
   el `Publisher` de Partner Center (los de `msix/partner-center.json`), nombre
   visible «Simulación de Cultivos» y versión `0.6.1.0` (coherente con v0.6.1; `msix/partner-center.json`).
4. Genera y descarga el paquete (`.msix` / `.msixbundle` y certificado de
   prueba si PWABuilder lo incluye para sideload).

## 2. Instalar en Xbox Dev Mode

1. En la consola: app **Xbox Dev Mode** → activa modo desarrollador y reinicia
   en Dev Mode (cuenta de desarrollador de Lucas ya aprobada).
2. En Dev Home anota la IP de la consola y abre desde el PC el portal remoto
   `https://<IP-Xbox>:11443` (acepta el aviso de certificado local).
3. Portal → **Add** → sube el `.msix` generado. Si pide dependencias o el
   certificado de prueba, instálalos desde el mismo paquete de PWABuilder.
4. En Dev Home → *Games & apps* → **Simulación de Cultivos** → **Launch**.

## 3. Checklist de prueba con mando (TV)

- [ ] Arranca en pausa, área segura 5 % sin recortes, texto legible en TV.
- [ ] Barra de estado visible: herramienta, capa, distancia, velocidad, cursor.
- [ ] HUD coherente: 0,08 ha ≈ 400 árboles; sin lote/bosque/quebrada sin plagas.
- [ ] Cruceta / stick izquierdo mueve el cursor (foco amarillo de alto contraste).
- [ ] Stick derecho ↔ alterna distancia de siembra; ↕ mueve la cámara; LT/RT zoom.
- [ ] LB/RB cambia herramienta; R3 también alterna distancia amplia/estándar/densa en
      café, plátano y asocio; A construye/aplica; B demuele.
- [ ] L3 compra hectárea (y construir en tierra no propia la auto-compra).
- [ ] X avanza un mes; Menu alterna pausa/normal/rápido/turbo; View pausa.
- [ ] Y cambia capas normal/suelo/sanidad/humedad/aptitud.
- [ ] Guide/Share o LB+RB abre el panel «Datos de tus libros»; B lo cierra.
- [ ] Juega 12 meses solo con mando: plátano da flujo, clima El Niño/La Niña se anuncia,
      flujo de caja y sanidad se entienden sin teclado ni ratón.
- [ ] Cerrar y reabrir: cierra el juego, vuelve a abrirlo y la partida sigue
      igual (guardado local v2: tierra comprada, distancia por lote, edades,
      clima, velocidad, cursor/cámara/capa/herramienta). Si el almacenamiento
      falla, debe verse el aviso rojo `save-warning`, nunca fallar en silencio.
- [ ] Modo offline: sin conexión (desconecta red tras la primera carga) abre
      y juega (service worker + guardado local). Al actualizar de versión, el
      service worker purga en `activate` las cachés anteriores: no debe
      servir una build vieja.
- [ ] TV safe area: con el 5 % de margen no se recorta HUD, barra de estado,
      paleta ni avisos en los bordes de la TV.

## 4. Si algo falla

- No instala: revisa que Identity/Publisher del paquete coincidan carácter
  por carácter con Partner Center y que la versión sea mayor que la instalada.
- Pantalla en blanco: la URL HTTPS debe servir `index.html`, `game.js`,
  `datos.js`, `manifest.webmanifest` y `sw.js` sin redirecciones raras.
- Mando no responde: pulsa A una vez para dar foco a la app; el juego escucha
  el primer mando conectado (`navigator.getGamepads`).
- Anota versión, paso exacto y foto de la pantalla: con eso se corrige en el
  repo y se repite el paquete. Nada se publica en Partner Center en esta fase.
