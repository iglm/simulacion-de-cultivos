🌐 [Español](README.md) · [English](README.en.md) · [中文简体](README.zh-CN.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [हिन्दी](README.hi.md)

# Kulturensimulation (Simulación de Cultivos)

Ein Spiel wie *Cities: Skylines*, aber über **Kaffee-Agronomie**: Sie sind der Agronom-Bürgermeister eines ländlichen Weilers (vereda) und bauen Wege, Häuser, Lager, Kaffeenassaufbereitung (beneficio), Baumschule, Wassertank, Zaun, Kaffeeparzellen, Kochbanane (plátano) und Kaffee+Plátano-Mischkultur, Schatten und Bewässerung; Sie bringen Huminsäuren und Düngung aus; Sie kontrollieren Kaffeekirschenkäfer und Kaffeerost; und Sie überleben Klima, Kaffeepreis und Kredit.

**Autor: Lucas Mateo Tabares Franco** · v0.7.1 spielbare Karte auf dem Handy (Inspektor und Legende außerhalb der Karte, Karte fest beim Scrollen zu den Werkzeugen, Berührung ohne die Seite zu bewegen; TV/Controller intakt), auf gamifizierten Conceptos Informáticos v0.7.0, dem Kategorienmenü v0.6.1 und den Text3D-Props v0.6.0 · 100 % autonom lokal (2026-12-14) · MIT-Lizenz

📄 **Vollständige Beschreibung v0.3.0 (PDF, 21 Seiten, mit Screenshots):** [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) — Dokument, um eine andere KI ohne vorherigen Kontext um Meinung zu bitten: Konzept, Mechaniken, 20 Werkzeuge, 46 Parameter mit Quelle/Etikett, Xbox-Architektur, Grenzen, Roadmap und Kritikfragen. v0.3.1 fügte Schritt 1 hinzu, v0.3.2 Schritt 2, v0.3.3 Schritt 3, v0.4.0 den Skalensprung, v0.4.1 Schritt 5, v0.4.2 Xbox/TV/MSIX, v0.4.3 Schritt 7 Qualität, v0.5.0 die kontinuierliche Karte, v0.5.1 kartografisches Rendering und v0.6.0 die unten beschriebenen Text3D-Props.

## Jetzt spielen (nichts installieren)

- **Eine einzige Datei:** Öffnen Sie `Simulacion-de-Cultivos-jugable.html` in jedem Browser (PC, Handy, TV).
- **PWA-Ordner:** Servieren Sie diesen Ordner über HTTPS oder lokal: `python3 -m http.server 8000` und öffnen Sie `http://localhost:8000/`. Als PWA kann es installiert werden und funktioniert offline (Service Worker + lokale Speicherung).

## Steuerung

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

Für TV gedachte Oberfläche: 5 % Sicherheitsbereich (TV safe area), gelber sichtbarer Fokus mit hohem Kontrast (Cursor mit Doppelrand und `.pad-focus`-Buttons), großer Text, kompaktes Layout mit immer sichtbarer Statusleiste (Werkzeug, Ebene, Abstand, Geschwindigkeit und Cursor) und verschmolzene Karten ohne wiederholte Blöcke.

**Kohärentes HUD v0.4.3 (Schritt 7):** eine einzige Quelle (`hudSummary`) für eigene Hektar, Kaffeeäquivalent, gepflanzte Pflanzen, Baumschulsetzlinge und Arbeiter: Start 0,08 ha ≈ 400 Bäume (0,08 × 5.000/ha), Baumschule 400 Kaffeesetzlinge + 120 Plátano, benötigte Arbeiter/Kapazität; ein Hektar Kauf führt zu 1,08 ha ≈ 5.400. Zellen ohne Parzelle, Wald und Bach zeigen keine Käfer-/Rost-/Sigatoka-/Rüsselkäfer-Drücke (Gesundheitsebene grau = nicht anwendbar), und jede Parzelle zeigt nur die Schädlinge ihrer Kultur.

**Lokale Speicherung v2 (v0.4.2):** speichert sich selbst mit Version und UI — gekauftes Land/Hektar, Abstand pro Parzelle, Alter/Stadium, El-Niño/La-Niña-Klima, Geschwindigkeit, Cursor/Kamera/Ebene/Werkzeug/Panel — und migriert alte flache Speicherstände und den früheren Schlüssel `vereda-viva`, ohne das Spiel zu brechen; ein korrupter Speicherstand startet ein neues Spiel.

**MSIX / Dev Mode:** Konfiguration in [`msix/partner-center.json`](msix/partner-center.json) (Platzhalter `REPLACE_WITH_*`: Identity/Publisher werden exakt aus Partner Center kopiert, nie erfunden) und vollständige Checkliste in [`docs/XBOX-DEV-MODE-MSIX.md`](docs/XBOX-DEV-MODE-MSIX.md), ohne etwas zu veröffentlichen.

**Schritt A (Härtung v0.5.0):** Service Worker löscht frühere Caches bei `activate`, MSIX auf `0.6.0.0` ausgerichtet, ohne Identity/Publisher/URL anzufassen, `localStorage`-Fehler mit sichtbarem `save-warning`-Hinweis ohne das Spiel zu mutieren, und Tests für Löschung, Speicherfehler, Versionskohärenz und Controller ohne verwaiste Aktionen. Checkliste in `docs/XBOX-DEV-MODE-MSIX.md`.

## v0.6.0 — Text3D-Props: echte Gebäude, keine Emojis

![Text3D-Props v0.6.0](captura-paso10.png)

Haus, Lager, Nassaufbereitung, Baumschule, Wassertank und Zaun sind kein Emoji auf einem Prisma mehr: Sie sind **echte parametrische Geometrie**, erzeugt mit [Text3D Engine](https://github.com/iglm/text3d-engine), der eigenen textbasierten 3D-Engine des Autors (MIT-Lizenz). Jedes Stück entsteht aus einer DSL-Zeile — `casa(ancho=6, fondo=5) | rotar(grados=180)`, `beneficiadero(ancho=6.4, fondo=4.6)`, `tanque(radio=1.0, alto=2.0)`, `cerca(largo=9, postes=5)`, `vivero(ancho=5.2, fondo=3.6, filas=2)` — mit semantischen Teilen (Dach, Trichter, Deckel, Querstangen, Schattentuch). Das Netz (1.228 Dreiecke) ist **in `props-text3d.js` eingebacken**: Das Spiel projiziert es isometrisch auf Canvas mit entfernten Rückseiten, Normalen-Schattierung und Malerreihenfolge, ohne von der Engine abzuhängen, ohne Netz und ohne GPL-Abhängigkeit. Props neu zu erzeugen ist ein Befehl mit einer lokalen Kopie der Engine: `python3 tools/generar-props-text3d.py --motor <ruta>`.

Zwei neue Gebäude mit Effekt (Etikett: Spielbalance): **Wassertank** ($1.600) gibt +10 Feuchtigkeit an Nachbarparzellen und dämpft die Strafe des trockenen Monats; **Zaun** ($500) senkt Käfer- und Rüsselkäferdruck auf Nachbarparzellen. Gesamt: 23 Werkzeuge.

## v0.5.1 — Kontinuierliches kartografisches Rendering

![Kartografisches Rendering v0.5.1](captura-paso9.png)

Kontinuierliche topografische Oberfläche durch bilineare Höheninterpolation (`elevationAt`), Hillshade-Schattierung nach Gradient/Aspekt und Höhenlinien durch Marching Squares (`contourSegments`), ohne harte Rauten. Bach und Wege werden als glatte Catmull-Rom-Polylinien gezeichnet; Kaffee, Plátano, Mischkultur, Schatten und Wald variieren Dichte/Höhe nach Alter, Gesundheit, Pflanzabstand und progressivem Detail beim Zoomen. Sechs thematische Ebenen (`normal`, `suelo`, `sanidad`, `humedad`, `aptitud`, `tierra`) mit Gradient und klarer Legende; keine wiederholten `$`-Symbole in der Normalansicht: Der exakte Preis lebt im schwebenden kontextuellen Inspektor oder in der Landebene. Minimales schwebendes HUD über der Karte (Inspektor + Legende), Xbox-/Tastatur-/Maussteuerung und lokale Speicherung intakt, 100 % autonom ohne Server.

## v0.5.0 — Kontinuierliche Karte eines echten Betriebs

Die Ansicht fühlt sich nicht mehr wie ein Raster mit Karten an: kontinuierliche kartografische Karte mit zentralem Tal, sanften und bergigen Hängen, Hochgebirge, Ufer/Bach, Schutzwald, Weilerweg, Höhenlinien, Zonenetiketten, Kompass, Maßstab und Inspektionsraster. Sanfte Kamera mit Schwenken, Zoom 0,65–2,6× und Neigung/Relief 28–78 % (Ziehen, Rad, `[ ]`, LT/RT und rechter Stick), sauberes HUD und horizontale Palette.

**Land ist je nach Geografie unterschiedlich viel wert:** Preis und Kaffee-/Plátano-Potenzial nach Zone, Hang, Höhe (Kaffee-Optimum 1.200–1.800 m ü. M.; Plátano 0–1.600), Nähe zu Wasser und Weg. Im Basissamen geht der Wert von $700 bis $2.800 pro 0,1 ha; eine flache Premium-Beispielparzelle ist $2.600 wert gegenüber $650 im steilen Hochgebirge. Bach und Wald sind geschützt, ohne Preis.

**100 % autonom lokal:** Karte, Simulation, Klima, Baumschule, Alter, Abstand, Wirtschaft und Speicherung funktionieren auf dem Gerät, ohne Verbindung oder externen Server. Es gibt keine Endpoints, Synchronisierung oder Deployment zu pflegen.

## Mechaniken (Monatssimulation, 6-Jahres-Mandat)

- **Kapital und Kredit v0.4.1:** bequemes Startkapital **$50.000** und Kreditlinie **$60.000** zu 1,5 %/Monat von Anfang an, mit sichtbarem Verfügbaren in Panel/HUD, um Hektar und Infrastruktur ohne Erstickung trotz des Anfangsgeländes von ~400 Bäumen zu kaufen. Kredit-Button +$10.000, Rückzahlung $5.000.
- **Bau:** Wege (Konnektivität +15 % Ertrag), Häuser (Arbeitskraft), Lager (weniger Verluste), Nassaufbereitung (Kaffee +35 %), Baumschule (billigere, gesündere Pflanzungen), Schatten, Bewässerung.
- **Parzellen:** Kaffee, Plátano (monatliches Einkommen) und Kaffee+Plátano-Mischkultur; Kaffee erste Ernte mit 18 Monaten und voll mit 36; Plátano ab 9–12 Monaten (Buchdaten).
- **Boden/Fruchtbarkeit:** erschöpft sich mit Kaffee allein; erholt sich mit Plátano, Mischkultur, Schatten und Huminsäuren. Düngung gibt einen vorübergehenden Schub.
- **Gesundheit v0.3.3 (Schritt 3):** integriertes Management ohne magische Lösungen. Kaffee: **Käfer** mit Aktionsschwelle **5 %** befallener Früchte und **Rost** mit Schwelle **10 %** Inzidenz, monatliche Entwicklung nach Klima/Feuchtigkeit, Schatten, Schnitt, Ernährung, Falle und Nachlese. Plátano/Mischkultur: **Sigatoka** mit selektivem Entblättern, das **8–9 Blätter zur Blüte und ≥5 zur Ernte** lässt (Über-Entblättern wird abgelehnt), **Rüsselkäfer** mit Sanitärfalle und gesundem Material, und **Moko** nur mit Ausrottung/Sanierung. Huminsäuren verbessern Boden/Wurzel bescheiden und **heilen nicht** Sigatoka, Rüsselkäfer oder Moko; Rostkontrolle heilt Sigatoka nicht und Entblättern heilt Rüsselkäfer/Moko nicht. Arbeiten nur, wo sie hingehören: Kaffee-Stockausschlag **60+ Monate** mit **18 Monaten** Rückkehr, Schnitt mit vorübergehendem 6-Monats-Effekt, Kalkung, die pH Richtung **5,5** bringt und abgelehnt wird, wenn er schon am Ziel ist. Panel 🩺 und Inspektion nennen das **dominante Problem**, sein Niveau gegenüber der Schwelle und die **Arbeit, die die Ursache angreift**; die Gesundheitsebene malt echten Druck pro Kultur und der rote Punkt markiert Alarm.
- **Skala und Land v0.4.0:** Sie starten mit **0,08 ha aktiviert ≈ 400 Bäumen** (0,08 × 5.000 Kaffee/ha) und Baumschule mit 400 Kaffeesetzlingen. Der Rest der Karte wird gekauft: Werkzeug **Land kaufen** (0,1-ha-Zelle nach Eignung und Hang), Button **Hektar kaufen** (10 Zellen mit Rabatt) oder Bauen auf fremdem Land, das es zuerst kauft. Bach/Schutzwald wird nicht zum Bauen gekauft. HUD und Panel zeigen Hektar und Baumkapazität.
- **ENSO-Klima v0.4.0:** Phasen neutral / **El Niño** (Regen ×0,55, +1,5 °C, Plátano empfindlich ohne Bewässerung) / **La Niña** (Regen ×1,45, mehr Rost und Sigatoka, Erosion an Hängen), mit Sonne/Wolke/Regen sichtbar auf der Karte.
- **Höhe v0.4.0:** Jede Parzelle hat m ü. M. mit echtem Effekt: Kaffee-Optimum **1200–1800** und Plátano **0–1600**; außerhalb des Bereichs sinken Entwicklung und Produktivität, zusätzlich zur Eignung nach Hang.
- **Baumschule und Alter v0.4.0:** Inventar von Kaffee-/Plátano-Setzlingen mit Qualität; das Baumschulgebäude produziert jeden Monat Material und Pflanzung verbraucht eigenen Bestand (bessere Anfangsgesundheit) oder externes Material. Jede Parzelle trägt eigenes Stadium **jung / Wachstum / Produktion / erwachsen**, Ernährung, Alter, Ernte und Gesundheit.
- **3D-Ansicht v0.4.0:** isometrische Karte mit Relief nach Höhe, Seitenflächen, Pflanzenvolumen/-höhe nach Alter und Kultur, Gebäuden mit Volumen, Land zum Verkauf gedämpft mit 🧭, animiertem Regen und Sonne nach Klima. Die reine Logik bleibt getrennt und in Node testbar; Canvas/Controller ist nur visuelle Ebene.
- **Basisklima:** saisonaler Monatsregen vom Kaffeezonen-Typ; trockene Monate strafen ohne Bewässerung, Regenüberschuss erhöht Rost.
- **Ernte:** Kaffee Apr–Mai und Okt–Nov (Ladungen trockenen Pergaments, Spieleinheit); Kaffeepreis als Random Walk.
- **Arbeitskraft:** Jede Kultur/jedes Gebäude verlangt Tagelöhner; ohne genug Häuser bringt alles weniger.
- **Gelände v0.3.0:** Jede Zelle hat Höhe, Hang, pH, Feuchtigkeit und Kaffee-/Plátano-Eignung; Bach und Schutzwald sind nicht bebaubar und schützen Nachbarwasser/-boden.
- **Arbeiten v0.3.0:** Stockausschlag erwachsenen Kaffees, Schnitt, selektives Entblättern, permanente Käferfalle und Kalkung nach pH.
- **Ebenen v0.3.0:** normal, Boden, Gesundheit, Feuchtigkeit und Eignung, mit Minimap und Zoom.
- **Tempo v0.4.1:** Pause zum Planen; **Normal** 1 Monat alle 1,6 s, **Schnell** alle 0,8 s und **Turbo** alle ~0,27 s (Monate wie Minuten), plus Monat für Monat mit X/Leertaste, wenn Sie Schritt für Schritt bevorzugen.
- **Geführte Missionen v0.3.1 (erste 10 Minuten):** 3 Parzellen mit Plátano/Mischkultur erreichen (früher Fluss), 3 mit Kaffee/Mischkultur (Zukunft), 2 Kulturmanagement-Arbeiten anwenden (Entblättern 8–9 Blätter, Schnitt, Falle oder Kalkung) und Schatten neben Bach/Wald oder am Hang pflanzen; jede zahlt einmaligen $300-Bonus und koexistiert mit dem 72-Monats-Mandat.
- **Bildungsnachrichten v0.3.1:** Beim Inspizieren einer Zelle und beim Anwenden oder Ablehnen einer Arbeit erklären 1–2 Zeilen warum (z. B. Huminsäuren heilen Sigatoka nicht; Stockausschlag ist für erwachsenen Kaffee).
- **Balance v0.3.2 (Schritt 2):** Kaffee allein = größtes mittel-/langfristiges Potenzial (Rampe 18–36 Monate, Ernten Apr–Mai und Okt–Nov, empfindlich für Alter/Stockausschlag, Käfer/Rost und pH/Boden; Nassaufbereitung **+35 %** echt im Code, Lager vermeidet 10 % Nachernteverlust und angrenzender Weg verstärkt). Plátano = Monatsfluss mit Rampe 9–12 Monate (6,6 t/ha Monokultur; 4,5–4,9 t/ha/Zyklus in Mischkultur), abhängig von Klima/Bewässerung, Entblättern 8–9 Blätter und Sigatoka/Rüsselkäfer/Moko (Moko wird ausgerottet, nicht entblättert). Mischkultur = Monatseinkommen + Schatten/organische Substanz mit Kaffee bei **0,75 gedüngt / 0,72 ungedüngt**, verlangt Ernährung (Kalium) und 2 Tagelöhner pro Parzelle. Ein Bildschirm-Panel vergleicht die 3 Optionen.
- **Cashflow v0.3.2:** Jeder Monat wird auf Bildschirm und im Tagebuch aufgeschlüsselt: Kaffee- + Plátano-Einkommen gegenüber Tagelöhnern, Pflücken (Akkord), Wartung und Kreditzins 1,5 %/Monat, plus bereits zwischen Monaten Gezahltes (Arbeiten, Zahlungen, Bau, Schuldenrückzahlung) und Akkumuliertes. Sinkt die Kasse, erklärt das Spiel den größten Posten und ob es ein Monat ohne Kaffeeernte ist.
- **Pflanzabstand v0.4.1:** Bei Wahl von Kaffee, Plátano oder Mischkultur wählt man **weit / Standard / dicht** (Buttons, Taste F oder rechter Stick). Kaffee: 2×2=2500, 2×1=5000 und 1,5×1=6667 Pflanzen/ha. Plátano: 3×3=1111, 3×2=1667 und 2×2=2500/ha. Mischkultur: Barrieren alle 14 m (357 Plátano/ha, Kaffee 0,92/0,90), Standard-Horste 278/ha (Kaffee 0,75/0,72 La Catalina) und dicht mit mehr Konkurrenz (0,68/0,64). Abstand ändert Pflanzen/Zelle, Anfangskosten, Baumschulverbrauch, Ertrag, Tagelöhner, Konkurrenz um Boden/Nährstoffe und Käfer-/Rost-/Sigatoka-/Rüsselkäferdruck: Dicht hebt die Decke, verlangt aber Inputs, Wasser, Management und Ernte; weit ist billiger und entlastet Gesundheit mit niedrigerer Decke pro Zelle.
- **Ziele:** 25 Ladungen, Kasse ≥ $90.000 und Durchschnittsboden ≥ 55 → Sieg. Bankrott oder Mandatsende ohne Ziele → Niederlage. Automatische lokale Speicherung.

## Daten aus Ihren Büchern (64 Parameter in v0.5.1)

Lucas' Auftrag (2026-12-13): Das Spiel nutzt die Kulturdaten seiner Bücher. Jeder Parameter lebt in `datos-libros.json` / `datos.js`, wird im Spiel mit dem Button **«📚 Datos de tus libros»** gezeigt und trägt ein Beweisetikett: **gemessen**, **Literatur**, **extrapoliert** oder **Spielbalance**. Nichts Erfundenes wird als echte Daten präsentiert; z. B. senken Huminsäuren Sigatoka nicht, weil in den Büchern des Autors null Versuche von Humaten gegen Sigatoka/Foc bei Plátano stehen.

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

## Auf Xbox testen (ohne etwas zu veröffentlichen)

Exakte Route, in Reihenfolge:

1. **Dev Mode (Test auf Ihrer Konsole):** Aktivieren Sie den Entwicklermodus auf der Xbox (App *Xbox Dev Mode*, Lucas' Entwicklerkonto bereits genehmigt), starten Sie in Dev Mode neu und öffnen Sie das Remote-Portal vom PC: `https://<IP-de-tu-Xbox>:11443`.
2. **PWA als MSIX paketieren:** Laden Sie diesen Ordner auf eigenes HTTPS-Hosting (z. B. eine lucasmateo.cloud-Subdomain) und erzeugen Sie das Paket mit [PWABuilder](https://www.pwabuilder.com/) → *Package for Stores → Windows*, mit exaktem `Package/Identity/Name` und `Publisher` aus Partner Center. Alternative: lokales HTML mit demselben Manifest paketieren.
3. **Auf der Konsole installieren:** Im Dev-Mode-Remote-Portal → *Add* → erzeugtes `.msix` (oder `.appx`) hochladen → *Launch*. Das Spiel öffnet im Vollbild und der Controller funktioniert sofort (Gamepad API).
4. **Partner Center (wenn Lucas entscheidet zu veröffentlichen):** Produkt *MSIX or PWA game* erstellen, Namen reservieren, mit Konto-Identität signiertes Paket hochladen, Eintrag vervollständigen (512×512-Icon bereits in `icons/` enthalten, Screenshots, Beschreibung, Altersfreigabe) und zur Zertifizierung senden. **Nichts davon wurde veröffentlicht.**

Ehrliche Notiz: Der Prototyp wurde noch nicht in der Konsole ausgeführt; er wurde auf dieser VM mit automatisierten Logik- und Rendering-Tests verifiziert (siehe unten). Der erste echte Test in Dev Mode ist Schritt 1–3 oben.

## Verifizierung

```bash
node --check game.js && node --check props-text3d.js   # sintaxis
node test_juego.js     # flujo construir → 24 meses → cosechar → crédito → fin de partida
```

Ergebnis v0.4.1: `node test_juego.js` fügt Schritt 5 hinzu — Startkapital $50.000, Kreditlinie $60.000 sichtbar und Ablehnung über der Linie; Kaffeeabstand 250/500/667 Pflanzen pro Zelle mit wachsenden Kosten/Baumschule/Tagelöhnern, Ertrag weit < Standard < dicht, Barrieren bestrafen weniger als Horste, dicht drückt Rost/Sigatoka; Tempo Pause/Normal/Schnell/Turbo (Turbo 6 Monate pro Normalintervall) mit 1x/2x-Aliasen und Schritt für Schritt; 64 etikettierte Parameter. Screenshot Schritt 5: `captura-paso5.png`.
Ergebnis v0.4.0: `node test_juego.js` fügt Skalensprung hinzu — Start 0,08 ha/400 Bäume, Kauf einer 0,1-ha-Zelle, Hektar mit Rabatt und Auto-Kauf beim Bauen; Niño/neutral/Niña-Klima mit differenziertem Regen, Rost-/Sigatoka-Druck und Hangerosion; optimale vs. schlechte Höhe bei Kaffee und Plátano; Baumschule, die produziert, und Pflanzung, die 400 Setzlinge verbraucht; Stadien jung/Wachstum/Produktion/erwachsen; 54 etikettierte Parameter. Screenshot Schritt 4: `captura-paso4.png` (PIL-Render des echten Zustands; diese VM hat keinen grafischen Browser, DOM/Canvas-Smoke mit Stub grün).
Ergebnis v0.3.3: `node test_juego.js` fügt Schritt 3 hinzu — dominante Diagnose mit Schwellen Käfer 5 % / Rost 10 % / Sigatoka-Blätter / Rüsselkäfer-Falle / Moko-ausrotten, Arbeiten ohne Berechnung außerhalb ihrer Kultur abgelehnt, ohne Kreuzheilungen (Humine/Rost/Entblättern heilen nicht, was ihnen nicht gehört), Sanitärfalle Käfer bei Kaffee und Rüsselkäfer bei Plátano mit Monatseffekt, Stockausschlag 60+ Monate mit Rückkehr 18, vorübergehender Schnitt, Kalkung pH→5,5, differenzierte Entwicklung nach Feuchtigkeit/Schatten/Management und Gesundheitsebene nach echtem Druck; 46 Parameter intakt. Screenshot Schritt 3: `captura-paso3.png`.
Ergebnis v0.3.2: `node test_juego.js` fügt Schritt 2 hinzu — automatisierte Strategien (6 Parzellen, 72 Monate: erstes Plátano-Einkommen Monat 9 vs. Kaffee Monat 22; Gesamteinkommen Kaffee allein > Plátano allein; Mischkultur mit Monatseinkommen + Kaffee), Mischkultur-Strafe 0,75/0,72 und Nassaufbereitung ×1,35 in kontrollierter Ernte, Lager/Weg verstärken, transparenter Fluss, der sich nach Posten mit Zins 1,5 %/Monat summiert, Arbeiten/Zahlungen/Bau/Schuldenrückzahlung registriert und Erklärung, wenn die Kasse sinkt; Entblättern senkt Sigatoka (Rüsselkäfer/Moko nicht, ab v0.3.3) und Moko wird als Ausrottung erklärt; 46 Parameter intakt. Screenshot Schritt 2: `captura-paso2.png`.
Ergebnis v0.3.1: `node test_juego.js` verifiziert vollständigen Fluss, 46 Parameter mit Quelle/Etikett, geschütztes Gelände, Effekt/Kosten von Arbeiten, Ebenen, Migration alter Speicherung und Schritt 1: Pause rückt 0 Monate vor, 1x rückt 1 und 2x rückt 2 pro Intervall vor; Missionen früher Plátano, Kulturmanagement und Wasser schützen mit einmaligem Bonus erfüllt; Humine-/Sigatoka-Nachrichten, Entblättern 8–9 Blätter, Stockausschlag und Bach vorhanden und kurz. Screenshots pro Ebene: `captura-mapa.png`, `captura-capa-suelo.png`, `captura-capa-sanidad.png`, `captura-capa-humedad.png`, `captura-capa-aptitud.png`; Screenshot Schritt 1: `captura-paso1.png`. Diese VM hat keinen grafischen Browser; der Screenshot ist ein PIL-Render des echten Spielzustands.

## Struktur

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

Keine persönlichen Daten, keine Schlüssel, kein Netz: Alles läuft lokal auf dem Gerät des Spielers.

## 🎓 Informatikkonzepte im Spiel (v0.7.0)

Die Konzepte des Podcasts **Conceptos Informáticos con Ejemplos de Finca** leben im Spiel als Entscheidungsherausforderungen, nicht als passives Quiz: Jede Herausforderung wird freigeschaltet, indem man etwas Echtes auf dem Betrieb tut (pflanzen, Monate vorrücken, Arbeiten anwenden, Tank bauen, Land kaufen…) und wird durch Wahl der richtigen Managemententscheidung gelöst, mit sofortigem Feedback, das das Konzept mit der Betriebsanalogie erklärt. Beim ersten Mal richtig gibt 100 XP (50 nach Fehlschlag, plus Serienbonus); es gibt 5 Niveaus (von 🌱 Weiler-Lehrling bis 🎓 Programmierer-Agronom) und Abzeichen bei 3/6/9/13 Konzepten. Es sind 13 Herausforderungen: etikettierte Daten und Ausrichtung nach Datum und Zeitzone (Episode 001 xarray), Variable, Bedingung, fehlende Daten (NaN), Schleife, Liste, Wörterbuch, Cache, Funktion, Sicherung und Debuggen. Man antwortet mit den Tasten **7/8/9** oder durch Berühren der Option; Fortschritt wird im lokalen Spiel gespeichert und alte Spiele migrieren ohne Verlust. Die Belohnung ist XP: Sie berührt die Simulationswirtschaft nicht.

Gamification-Ideen, geerntet von [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) (MIT-Lizenz; Fork `iglm/Game-Anything` unter Beobachtung): Lernen durch Entscheiden, sofortiges Feedback, Besserwerden durch Wiederspielen und in Regeln eingebettetes Wissen. Der Herausforderungscode ist eigen, ohne Abhängigkeit oder Netz: Das Spiel bleibt 100 % autonom offline.

## Status und Privatsphäre

- **Status:** v0.7.1 spielbar in Browser/PWA; nächster Schritt nach [`ROADMAP.md`](ROADMAP.md). Noch nicht in der Xbox ausgeführt oder in Partner Center veröffentlicht.
- **Privatsphäre:** keine Konten, keine Schlüssel, keine persönlichen Daten und kein Pflichtnetz; die Speicherung lebt nur auf dem Gerät des Spielers.
- **Lizenz:** MIT, Autor Lucas Mateo Tabares Franco.

> Geschichte: früherer interner Name «Vereda Viva» (Anfangsprototyp v0.1.0–v0.2.0); der sichtbare, offizielle Name seit 2026-12-13 ist **Simulación de Cultivos**.


---

<!-- m374-mapa-visual -->
## 🗺️ Visuelle Karte des Repositorys

[![Last commit](https://img.shields.io/github/last-commit/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos/commits) [![Repo size](https://img.shields.io/github/repo-size/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![Top language](https://img.shields.io/github/languages/top/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE) [![CI](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml/badge.svg)](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml)

Diese Karte fasst nur zusammen, was das Repository heute wirklich enthält: 59 Dateien im Baum, Hauptsprache JavaScript und Lizenz MIT. Die Badges oben sind dynamische GitHub-Badges (letzter Commit, Größe und Sprache), keine handgeschriebenen Zahlen; ändert sich das Repo, ändert sich das Badge von selbst.

### Architektur und Ablauf auf einen Blick

```mermaid
flowchart LR
  U["Benutzer"]
  G["Spiel im Browser (PWA)"]
  MA["Karte und Anbauebenen"]
  SI["Simulation mit Buchdaten"]
  B["Bücher mit DOI"]
  U --> G
  G --> MA
  MA --> SI
  B --> SI
```

| Was du suchst | Wo es ist | Wie man es nutzt / hineinkommt |
|---|---|---|
| `ROADMAP.md` | [`ROADMAP.md`](ROADMAP.md) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf` | [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-capa-aptitud.png` | [`captura-capa-aptitud.png`](captura-capa-aptitud.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-capa-humedad.png` | [`captura-capa-humedad.png`](captura-capa-humedad.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-capa-sanidad.png` | [`captura-capa-sanidad.png`](captura-capa-sanidad.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-capa-suelo.png` | [`captura-capa-suelo.png`](captura-capa-suelo.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-mapa.png` | [`captura-mapa.png`](captura-mapa.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-paso1.png` | [`captura-paso1.png`](captura-paso1.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-paso10.png` | [`captura-paso10.png`](captura-paso10.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-paso2.png` | [`captura-paso2.png`](captura-paso2.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-paso3.png` | [`captura-paso3.png`](captura-paso3.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-paso4.png` | [`captura-paso4.png`](captura-paso4.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-paso5.png` | [`captura-paso5.png`](captura-paso5.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-paso6.png` | [`captura-paso6.png`](captura-paso6.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-paso7.png` | [`captura-paso7.png`](captura-paso7.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-paso8.png` | [`captura-paso8.png`](captura-paso8.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `captura-paso9.png` | [`captura-paso9.png`](captura-paso9.png) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `datos-libros.json` | [`datos-libros.json`](datos-libros.json) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| `datos.js` | [`datos.js`](datos.js) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |
| Dokumentation (docs/) | [`docs/`](docs/) | Öffne den verlinkten Ordner oder die Datei und folge der eigenen README oder Anleitung. |

### Echte Formen, Plattformen und Versionen

| Form / Plattform | Wo es ist | Ehrliche Notiz |
|---|---|---|
| PWA / navegador | [index.html](index.html) | Schritt-für-Schritt-Details in den Abschnitten oben in dieser README. |
| MSIX / Xbox | [msix/](msix/) | Schritt-für-Schritt-Details in den Abschnitten oben in dieser README. |
| Capturas reales | [captura-mapa.png](captura-mapa.png) | Schritt-für-Schritt-Details in den Abschnitten oben in dieser README. |

Autor: **Lucas Mateo Tabares Franco** · Lizenz MIT · Repository: [`iglm/simulacion-de-cultivos`](https://github.com/iglm/simulacion-de-cultivos)

<!-- donaciones-lucas-mateo -->
## Dieses Projekt unterstützen

Dieses Projekt ist kostenlos und Open Source unter seiner Lizenz, und das wird es bleiben. Wenn es Ihnen nützlich ist und Sie die Arbeit von Lucas Mateo Tabares Franco unterstützen möchten, können Sie eine freiwillige Spende machen. Spenden ist keine Voraussetzung für die Nutzung, kauft weder Funktionen noch Support und ändert die Lizenz nicht.

- **Binance Pay ID (Binance-UID):** `73300140`

<details>
<summary>Spende mit Kryptowährungen</summary>

- **USDT (Netzwerk BEP20 / BNB Smart Chain):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (Bitcoin-Netzwerk):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (Tron / TRC20-Netzwerk; Mindesteinzahlung >0,99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

Verwenden Sie nur das für jeden Vermögenswert angegebene Netzwerk; Senden über ein anderes Netzwerk kann zum Verlust der Mittel führen.
</details>
