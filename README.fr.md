🌐 [Español](README.md) · [English](README.en.md) · [中文简体](README.zh-CN.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [हिन्दी](README.hi.md)

# Simulation de Cultures (Simulación de Cultivos)

Un jeu de type *Cities: Skylines* mais d'**agronomie caféière** : vous êtes le maire agronome d'un hameau rural (vereda) et construisez chemins, maisons, entrepôt, station de lavage du café (beneficio), pépinière, réservoir d'eau, clôture, parcelles de café, de plantain et d'association café+plantain, ombre et irrigation ; vous appliquez acides humiques et fertilisation ; vous contrôlez le scolyte et la rouille ; et vous survivez au climat, au prix du café et au crédit.

**Auteur : Lucas Mateo Tabares Franco** · v0.7.1 carte jouable sur mobile (inspecteur et légende hors de la carte, carte fixe en descendant vers les outils, toucher sans déplacer la page ; TV/manette intacts), sur Conceptos Informáticos gamifiés v0.7.0, le menu par catégories v0.6.1 et les props Text3D v0.6.0 · 100 % autonome local (2026-12-14) · Licence MIT

📄 **Description complète v0.3.0 (PDF, 21 pages, avec captures) :** [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) — document pour demander l'avis d'une autre IA sans contexte préalable : concept, mécaniques, 20 outils, 46 paramètres avec source/étiquette, architecture Xbox, limites, roadmap et questions de critique. La v0.3.1 a ajouté l'Étape 1, la v0.3.2 l'Étape 2, la v0.3.3 l'Étape 3, la v0.4.0 le saut d'échelle, la v0.4.1 l'Étape 5, la v0.4.2 Xbox/TV/MSIX, la v0.4.3 l'Étape 7 qualité, la v0.5.0 la carte continue, la v0.5.1 le rendu cartographique et la v0.6.0 les props Text3D décrits ci-dessous.

## Jouer maintenant (sans rien installer)

- **Un seul fichier :** ouvrez `Simulacion-de-Cultivos-jugable.html` dans n'importe quel navigateur (PC, mobile, TV).
- **Dossier PWA :** servez ce dossier en HTTPS ou en local : `python3 -m http.server 8000` et ouvrez `http://localhost:8000/`. En PWA, il peut s'installer et fonctionne hors ligne (service worker + sauvegarde locale).

## Contrôles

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

Interface pensée pour la TV : zone sûre de 5 % (TV safe area), focus visible jaune à haut contraste (curseur à double bordure et boutons `.pad-focus`), grand texte, disposition compacte avec barre d'état toujours visible (outil, couche, distance, vitesse et curseur) et cartes fusionnées sans blocs répétés.

**HUD cohérent v0.4.3 (Étape 7) :** une seule source (`hudSummary`) pour hectares propres, équivalent café, plantes semées, plants de pépinière et travailleurs : départ 0,08 ha ≈ 400 arbres (0,08 × 5 000/ha), pépinière 400 plants de café + 120 de plantain, travailleurs nécessaires/capacité ; acheter un hectare mène à 1,08 ha ≈ 5 400. Les cellules sans lot, forêt et ruisseau n'affichent pas les pressions scolyte/rouille/sigatoka/charançon (couche santé en gris = non applicable) et chaque lot n'affiche que les ravageurs de sa culture.

**Sauvegarde locale v2 (v0.4.2) :** se sauvegarde seule avec version et UI — terre achetée/hectares, distance par lot, âge/étape, climat El Niño/La Niña, vitesse, curseur/caméra/couche/outil/panneau — et migre les anciennes parties plates et l'ancienne clé `vereda-viva` sans casser la partie ; une sauvegarde corrompue démarre une nouvelle partie.

**MSIX / Dev Mode :** configuration dans [`msix/partner-center.json`](msix/partner-center.json) (placeholders `REPLACE_WITH_*` : Identity/Publisher se copient exactement depuis Partner Center, jamais inventés) et checklist complète dans [`docs/XBOX-DEV-MODE-MSIX.md`](docs/XBOX-DEV-MODE-MSIX.md), sans rien publier.

**Étape A (durcissement v0.5.0) :** le service worker purge les anciens caches à `activate`, MSIX aligné sur `0.6.0.0` sans toucher Identity/Publisher/URL, échec de `localStorage` avec avis visible `save-warning` sans muter la partie, et tests de purge, d'erreur de sauvegarde, de cohérence de version et de manette sans actions orphelines. Checklist dans `docs/XBOX-DEV-MODE-MSIX.md`.

## v0.6.0 — Props Text3D : de vrais bâtiments, pas d'emoji

![Props Text3D v0.6.0](captura-paso10.png)

Maison, entrepôt, station de lavage, pépinière, réservoir d'eau et clôture ne sont plus un emoji sur un prisme : ce sont une **géométrie paramétrique réelle** générée avec [Text3D Engine](https://github.com/iglm/text3d-engine), le moteur 3D par texte propre à l'auteur (licence MIT). Chaque pièce naît d'une ligne DSL — `casa(ancho=6, fondo=5) | rotar(grados=180)`, `beneficiadero(ancho=6.4, fondo=4.6)`, `tanque(radio=1.0, alto=2.0)`, `cerca(largo=9, postes=5)`, `vivero(ancho=5.2, fondo=3.6, filas=2)` — avec des parties sémantiques (toit, trémie, couvercle, traverses, toile d'ombrage). Le maillage (1 228 triangles) est **cuit dans `props-text3d.js`** : le jeu le projette en isométrique sur canvas avec faces arrière retirées, ombrage par normale et ordre du peintre, sans dépendre du moteur, sans réseau et sans aucune dépendance GPL. Régénérer les props est une commande avec une copie locale du moteur : `python3 tools/generar-props-text3d.py --motor <ruta>`.

Deux nouvelles constructions avec effet (étiquette : équilibre de jeu) : **réservoir d'eau** ($1 600) donne +10 d'humidité aux parcelles voisines et amortit la punition du mois sec ; **clôture** ($500) baisse la pression du scolyte et du charançon sur les parcelles voisines. Total : 23 outils.

## v0.5.1 — Rendu cartographique continu

![Rendu cartographique v0.5.1](captura-paso9.png)

Surface topographique continue par interpolation bilinéaire d'élévation (`elevationAt`), ombrage hillshade selon gradient/aspect et courbes de niveau par marching squares (`contourSegments`), sans losanges à bords durs. Ruisseau et chemins se dessinent en polylignes douces Catmull-Rom ; café, plantain, association, ombre et forêt varient densité/hauteur selon âge, santé, distance de plantation et détail progressif au zoom. Six couches thématiques (`normal`, `suelo`, `sanidad`, `humedad`, `aptitud`, `tierra`) avec gradient et légende claire ; pas de symboles `$` répétés dans la vue normale : le prix exact vit dans l'inspecteur contextuel flottant ou dans la couche terre. HUD flottant minimal sur la carte (inspecteur + légende), contrôles Xbox/clavier/souris et sauvegarde locale intacts, 100 % autonome sans serveur.

## v0.5.0 — Carte continue de vraie ferme

La vue cesse de ressembler à une grille avec cartes : carte cartographique continue avec vallée centrale, pentes douces et montagneuses, haute montagne, berge/ruisseau, forêt protectrice, chemin de hameau, courbes de niveau, étiquettes de zone, boussole, échelle et grille d'inspection. Caméra douce avec déplacement, zoom 0,65–2,6× et inclinaison/relief 28–78 % (glisser, molette, `[ ]`, LT/RT et stick droit), HUD propre et palette horizontale.

**La terre vaut différemment selon la géographie :** prix et potentiel café/plantain par zone, pente, altitude (café optimum 1 200–1 800 m s. n. m. ; plantain 0–1 600), proximité de l'eau et d'un chemin. Dans la graine de base, la valeur va de $700 à $2 800 par 0,1 ha ; une parcelle plate premium d'exemple vaut $2 600 contre $650 en haute montagne raide. Ruisseau et forêt sont protégés, sans prix.

**100 % autonome local :** carte, simulation, climat, pépinière, âges, distance, économie et sauvegarde fonctionnent sur l'appareil, sans connexion ni serveur externe. Il n'y a ni endpoints, ni synchronisation, ni déploiement à maintenir.

## Mécaniques (simulation par mois, mandat de 6 ans)

- **Capital et crédit v0.4.1 :** capital initial confortable **$50 000** et ligne de crédit **$60 000** à 1,5 %/mois dès le début, avec disponible visible en panneau/HUD, pour acheter hectares et infrastructure sans asphyxie malgré le terrain initial de ~400 arbres. Bouton crédit +$10 000, remboursement $5 000.
- **Construction :** chemins (connectivité +15 % de rendement), maisons (main-d'œuvre), entrepôt (moins de pertes), station de lavage (café +35 %), pépinière (plantations moins chères et plus saines), ombre, irrigation.
- **Parcelles :** café, plantain (revenu mensuel) et association café+plantain ; café première récolte à 18 mois et pleine à 36 ; plantain dès 9–12 mois (données des livres).
- **Sol/fertilité :** s'épuise avec le café seul ; se récupère avec plantain, association, ombre et acides humiques. La fertilisation donne un coup de pouce temporaire.
- **Santé v0.3.3 (Étape 3) :** gestion intégrée sans solutions magiques. Café : **scolyte** avec seuil d'action **5 %** de fruits attaqués et **rouille** avec seuil **10 %** d'incidence, évolution mensuelle selon climat/humidité, ombre, taille, nutrition, piège et re-cueillette/glanage. Plantain/association : **sigatoka** avec effeuillage sélectif laissant **8–9 feuilles à la floraison et ≥5 à la récolte** (le sur-effeuillage est rejeté), **charançon** avec piège sanitaire et matériel sain, et **moko** seulement par éradication/assainissement. Les acides humiques améliorent sol/racine modestement et **ne guérissent pas** sigatoka, charançon ni moko ; le contrôle de la rouille ne guérit pas la sigatoka et l'effeuillage ne guérit pas charançon/moko. Travaux seulement où il faut : recépage du café **60+ mois** avec retour de **18 mois**, taille à effet temporaire de 6 mois, chaulage approchant le pH de **5,5** et rejeté s'il est déjà à la cible. Le panneau 🩺 et l'inspection disent le **problème dominant**, son niveau face au seuil et le **travail qui attaque la cause** ; la couche santé peint la pression réelle par culture et le point rouge marque l'alerte.
- **Échelle et terre v0.4.0 :** vous commencez avec **0,08 ha activés ≈ 400 arbres** (0,08 × 5 000 café/ha) et une pépinière de 400 plants de café. Le reste de la carte s'achète : outil **Acheter de la terre** (cellule 0,1 ha selon aptitude et pente), bouton **Acheter un hectare** (10 cellules avec remise) ou en construisant sur une terre qui n'est pas à vous, ce qui l'achète d'abord. Ruisseau/forêt protectrice ne s'achète pas pour construire. HUD et panneau montrent hectares et capacité d'arbres.
- **Climat ENSO v0.4.0 :** phases neutre / **El Niño** (pluie ×0,55, +1,5 °C, plantain sensible sans irrigation) / **La Niña** (pluie ×1,45, plus de rouille et sigatoka, érosion sur pentes), avec soleil/nuage/pluie visible sur la carte.
- **Altitude v0.4.0 :** chaque lot a des m s. n. m. avec effet réel : café optimum **1200–1800** et plantain **0–1600** ; hors intervalle, développement et productivité baissent, en plus de l'aptitude par pente.
- **Pépinière et âges v0.4.0 :** inventaire de plants café/plantain avec qualité ; le bâtiment pépinière produit du matériel chaque mois et planter consomme votre propre stock (meilleure santé initiale) ou du matériel externe. Chaque lot porte sa propre étape **jeune / croissance / production / adulte**, nutrition, âge, récolte et santé.
- **Vue 3D v0.4.0 :** carte isométrique avec relief par altitude, faces latérales, volume/hauteur des plantes selon âge et culture, bâtiments avec volume, terre à vendre atténuée avec 🧭, pluie animée et soleil selon climat. La logique pure reste séparée et testable en Node ; canvas/manette n'est qu'une couche visuelle.
- **Climat de base :** pluie mensuelle saisonnière de type zone caféière ; les mois secs punissent sans irrigation, l'excès de pluie augmente la rouille.
- **Récolte :** café en avr–mai et oct–nov (charges de parchemin sec, unité du jeu) ; prix du café en marche aléatoire.
- **Main-d'œuvre :** chaque culture/bâtiment demande des journaliers ; sans assez de maisons, tout rend moins.
- **Terrain v0.3.0 :** chaque cellule a altitude, pente, pH, humidité et aptitude café/plantain ; ruisseau et forêt protectrice ne sont pas constructibles et protègent l'eau/le sol voisins.
- **Travaux v0.3.0 :** recépage du café adulte, taille, effeuillage sélectif, piège à scolyte permanent et chaulage selon pH.
- **Couches v0.3.0 :** normale, sol, santé, humidité et aptitude, avec minimap et zoom.
- **Rythme v0.4.1 :** pause pour planifier ; **Normal** 1 mois toutes les 1,6 s, **Rapide** toutes les 0,8 s et **Turbo** toutes les ~0,27 s (les mois comme des minutes), plus avancer mois par mois avec X/Espace si vous préférez pas à pas.
- **Missions guidées v0.3.1 (10 premières minutes) :** atteindre 3 parcelles en plantain/association (flux précoce), 3 en café/association (futur), appliquer 2 travaux de gestion culturelle (effeuillage 8–9 feuilles, taille, piège ou chaulage) et planter de l'ombre près du ruisseau/de la forêt ou en pente ; chacune paie un bonus unique de $300 et coexiste avec le mandat de 72 mois.
- **Messages éducatifs v0.3.1 :** en inspectant une cellule et en appliquant ou rejetant un travail, 1–2 lignes expliquent pourquoi (p. ex. les acides humiques ne guérissent pas la sigatoka ; le recépage est pour le café adulte).
- **Équilibre v0.3.2 (Étape 2) :** café seul = plus grand potentiel à moyen/long terme (rampe 18–36 mois, récoltes avr–mai et oct–nov, sensible à âge/recépage, scolyte/rouille et pH/sol ; station de lavage **+35 %** réel en code, entrepôt évite 10 % de perte post-récolte et chemin adjacent renforce). Plantain = flux mensuel avec rampe 9–12 mois (6,6 t/ha en monoculture ; 4,5–4,9 t/ha/cycle en association), soumis au climat/irrigation, effeuillage 8–9 feuilles et sigatoka/charançon/moko (le moko s'éradique, ne s'effeuille pas). Association = revenu mensuel + ombre/matière organique avec café à **0,75 fertilisé / 0,72 non fertilisé**, exigeant nutrition (potassium) et 2 journaliers par parcelle. Un panneau à l'écran compare les 3 options.
- **Flux de trésorerie v0.3.2 :** chaque mois se détaille à l'écran et dans le journal : revenus café + plantain contre journaliers, cueillette (à la tâche), entretien et intérêt du crédit 1,5 %/mois, plus ce qui a déjà été payé entre les mois (travaux, paiements, construction, remboursement de dette) et accumulé. Si la trésorerie baisse, le jeu explique le poste le plus grand et si c'est un mois sans récolte de café.
- **Distance de plantation v0.4.1 :** en choisissant café, plantain ou association, on sélectionne **large / standard / dense** (boutons, touche F ou stick droit). Café : 2×2=2500, 2×1=5000 et 1,5×1=6667 plantes/ha. Plantain : 3×3=1111, 3×2=1667 et 2×2=2500/ha. Association : barrières tous les 14 m (357 plantain/ha, café 0,92/0,90), touffes standard 278/ha (café 0,75/0,72 La Catalina) et dense avec plus de concurrence (0,68/0,64). La distance change plantes/cellule, coût initial, consommation de pépinière, rendement, journaliers, concurrence pour sol/nutriments et pression scolyte/rouille/sigatoka/charançon : dense relève le plafond mais exige intrants, eau, gestion et récolte ; large coûte moins et soulage la santé avec un plafond plus bas par cellule.
- **Objectifs :** 25 charges, trésorerie ≥ $90 000 et sol moyen ≥ 55 → victoire. Faillite ou fin du mandat sans buts → défaite. Sauvegarde automatique locale.

## Données de vos livres (64 paramètres en v0.5.1)

Ordre de Lucas (2026-12-13) : le jeu utilise les données de cultures de ses livres. Chaque paramètre vit dans `datos-libros.json` / `datos.js`, s'affiche dans le jeu avec le bouton **«📚 Datos de tus libros»** et porte une étiquette de preuve : **mesuré**, **littérature**, **extrapolé** ou **équilibre de jeu**. Rien d'inventé ne se présente comme donnée réelle ; p. ex. les acides humiques ne baissent pas la sigatoka car dans les livres de l'auteur il y a zéro essais d'humates contre sigatoka/Foc chez le plantain.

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

## L'essayer sur Xbox (sans rien publier)

Route exacte, dans l'ordre :

1. **Dev Mode (test sur votre console) :** activez le mode développeur sur la Xbox (app *Xbox Dev Mode*, compte développeur de Lucas déjà approuvé), redémarrez en Dev Mode et ouvrez le portail distant depuis le PC : `https://<IP-de-tu-Xbox>:11443`.
2. **Empaqueter la PWA en MSIX :** montez ce dossier sur un hébergement HTTPS propre (p. ex. un sous-domaine de lucasmateo.cloud) et générez le paquet avec [PWABuilder](https://www.pwabuilder.com/) → *Package for Stores → Windows*, en utilisant le `Package/Identity/Name` et le `Publisher` exacts de Partner Center. Alternative : empaqueter le HTML local avec le même manifest.
3. **Installer sur la console :** dans le portail distant de Dev Mode → *Add* → montez le `.msix` (ou `.appx`) généré → *Launch*. Le jeu s'ouvre en plein écran et la manette fonctionne tout de suite (Gamepad API).
4. **Partner Center (quand Lucas décidera de publier) :** créer un produit *MSIX or PWA game*, réserver un nom, monter le paquet signé avec l'identité du compte, compléter la fiche (icône 512×512 déjà incluse dans `icons/`, captures, description, classification par âge) et envoyer en certification. **Rien de tout cela n'a été publié.**

Note honnête : le prototype n'a pas encore été exécuté dans la console ; il a été vérifié sur cette VM avec des tests automatisés de logique et de rendu (voir ci-dessous). Le premier vrai test en Dev Mode est l'étape 1–3 ci-dessus.

## Vérification

```bash
node --check game.js && node --check props-text3d.js   # sintaxis
node test_juego.js     # flujo construir → 24 meses → cosechar → crédito → fin de partida
```

Résultat v0.4.1 : `node test_juego.js` ajoute l'Étape 5 — capital initial $50 000, ligne de crédit $60 000 visible et rejet au-dessus de la ligne ; distance café 250/500/667 plantes par cellule avec coût/pépinière/journaliers croissants, rendement large < standard < dense, les barrières pénalisent moins que les touffes, dense met la pression sur rouille/sigatoka ; rythme pause/normal/rapide/turbo (turbo 6 mois par intervalle normal) avec alias 1x/2x et pas à pas ; 64 paramètres étiquetés. Capture Étape 5 : `captura-paso5.png`.
Résultat v0.4.0 : `node test_juego.js` ajoute le saut d'échelle — départ 0,08 ha/400 arbres, achat de cellule 0,1 ha, hectare avec remise et auto-achat en construisant ; climat Niño/neutre/Niña avec pluie différenciée, pression rouille/sigatoka et érosion de pente ; altitude optimale vs mauvaise en café et plantain ; pépinière qui produit et plantation qui consomme 400 plants ; étapes jeune/croissance/production/adulte ; 54 paramètres étiquetés. Capture Étape 4 : `captura-paso4.png` (rendu PIL de l'état réel ; cette VM n'a pas de navigateur graphique, smoke DOM/canvas avec stub au vert).
Résultat v0.3.3 : `node test_juego.js` ajoute l'Étape 3 — diagnostic dominant avec seuils scolyte 5 % / rouille 10 % / sigatoka-feuilles / charançon-piège / moko-éradiquer, travaux rejetés sans facturation hors culture, sans guérisons croisées (humiques/rouille/effeuillage ne guérissent pas ce qui n'est pas à eux), piège sanitaire scolyte en café et charançon en plantain à effet mensuel, recépage 60+ mois avec retour 18, taille temporaire, chaulage pH→5,5, évolution différenciée par humidité/ombre/gestion et couche santé par pression réelle ; 46 paramètres intacts. Capture Étape 3 : `captura-paso3.png`.
Résultat v0.3.2 : `node test_juego.js` ajoute l'Étape 2 — stratégies automatisées (6 parcelles, 72 mois : premier revenu plantain mois 9 vs café mois 22 ; revenu total café seul > plantain seul ; association avec revenu mensuel + café), pénalité d'association 0,75/0,72 et station de lavage ×1,35 en récolte contrôlée, entrepôt/chemin renforcent, flux transparent qui s'additionne par postes avec intérêt 1,5 %/mois, travaux/paiements/construction/remboursement de dette enregistrés et explication quand la trésorerie baisse ; l'effeuillage baisse la sigatoka (charançon/moko non, dès la v0.3.3) et le moko s'explique comme éradication ; 46 paramètres intacts. Capture Étape 2 : `captura-paso2.png`.
Résultat v0.3.1 : `node test_juego.js` vérifie le flux complet, 46 paramètres avec source/étiquette, terrain protégé, effet/coût des travaux, couches, migration d'ancienne sauvegarde et l'Étape 1 : pause avance 0 mois, 1x avance 1 et 2x avance 2 par intervalle ; missions de plantain précoce, gestion culturelle et protéger l'eau accomplies avec bonus unique ; messages humiques/sigatoka, effeuillage 8–9 feuilles, recépage et ruisseau présents et brefs. Captures par couche : `captura-mapa.png`, `captura-capa-suelo.png`, `captura-capa-sanidad.png`, `captura-capa-humedad.png`, `captura-capa-aptitud.png` ; capture Étape 1 : `captura-paso1.png`. Cette VM n'a pas de navigateur graphique ; la capture est un rendu PIL de l'état réel du jeu.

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

Sans données personnelles, sans clés, sans réseau : tout tourne en local sur l'appareil du joueur.

## 🎓 Concepts Informatiques dans le jeu (v0.7.0)

Les concepts du podcast **Conceptos Informáticos con Ejemplos de Finca** vivent dans le jeu comme défis de décision, pas comme quiz passif : chaque défi se débloque en faisant quelque chose de réel à la ferme (planter, avancer les mois, appliquer des travaux, construire le réservoir, acheter de la terre…) et se résout en choisissant la bonne décision de gestion, avec un retour immédiat qui explique le concept par l'analogie de la ferme. Réussir du premier coup donne 100 XP (50 après un échec, plus bonus de série) ; il y a 5 niveaux (de 🌱 Apprenti du hameau à 🎓 Agronome programmeur) et des insignes à 3/6/9/13 concepts. Il y a 13 défis : données étiquetées et alignement par date et fuseau horaire (épisode 001 xarray), variable, conditionnel, donnée manquante (NaN), boucle, liste, dictionnaire, cache, fonction, sauvegarde et débogage. On répond avec les touches **7/8/9** ou en touchant l'option ; la progression se sauvegarde dans la partie locale et les anciennes parties migrent sans rien perdre. La récompense est l'XP : elle ne touche pas l'économie de la simulation.

Idées de gamification récoltées de [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) (licence MIT ; fork `iglm/Game-Anything` en observation) : apprendre en décidant, feedback immédiat, s'améliorer en rejouant et connaissance incrustée dans les règles. Le code des défis est propre, sans dépendance ni réseau : le jeu reste 100 % autonome hors ligne.

## État et confidentialité

- **État :** v0.7.1 jouable en navigateur/PWA ; étape suivante selon [`ROADMAP.md`](ROADMAP.md). Pas encore exécuté dans la Xbox ni publié sur Partner Center.
- **Confidentialité :** sans comptes, sans clés, sans données personnelles et sans réseau obligatoire ; la sauvegarde vit seulement sur l'appareil du joueur.
- **Licence :** MIT, auteur Lucas Mateo Tabares Franco.

> Historique : ancien nom interne «Vereda Viva» (prototype initial v0.1.0–v0.2.0) ; le nom visible et officiel depuis le 2026-12-13 est **Simulación de Cultivos**.


---

<!-- m374-mapa-visual -->
## 🗺️ Carte visuelle du dépôt

[![Last commit](https://img.shields.io/github/last-commit/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos/commits) [![Repo size](https://img.shields.io/github/repo-size/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![Top language](https://img.shields.io/github/languages/top/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE) [![CI](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml/badge.svg)](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml)

Cette carte résume seulement ce que le dépôt contient vraiment aujourd'hui : 59 fichiers dans l'arbre, langage principal JavaScript et licence MIT. Les badges ci-dessus sont dynamiques (dernier commit, taille et langage), pas des chiffres écrits à la main ; si le dépôt change, le badge change tout seul.

### Architecture et flux, en un coup d'œil

```mermaid
flowchart LR
  U["Utilisateur"]
  G["Jeu dans le navigateur (PWA)"]
  MA["Carte et couches de culture"]
  SI["Simulation avec les données des livres"]
  B["Livres avec DOI"]
  U --> G
  G --> MA
  MA --> SI
  B --> SI
```

| Ce que vous cherchez | Où c'est | Comment l'utiliser / y entrer |
|---|---|---|
| `ROADMAP.md` | [`ROADMAP.md`](ROADMAP.md) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf` | [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-capa-aptitud.png` | [`captura-capa-aptitud.png`](captura-capa-aptitud.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-capa-humedad.png` | [`captura-capa-humedad.png`](captura-capa-humedad.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-capa-sanidad.png` | [`captura-capa-sanidad.png`](captura-capa-sanidad.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-capa-suelo.png` | [`captura-capa-suelo.png`](captura-capa-suelo.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-mapa.png` | [`captura-mapa.png`](captura-mapa.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-paso1.png` | [`captura-paso1.png`](captura-paso1.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-paso10.png` | [`captura-paso10.png`](captura-paso10.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-paso2.png` | [`captura-paso2.png`](captura-paso2.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-paso3.png` | [`captura-paso3.png`](captura-paso3.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-paso4.png` | [`captura-paso4.png`](captura-paso4.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-paso5.png` | [`captura-paso5.png`](captura-paso5.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-paso6.png` | [`captura-paso6.png`](captura-paso6.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-paso7.png` | [`captura-paso7.png`](captura-paso7.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-paso8.png` | [`captura-paso8.png`](captura-paso8.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `captura-paso9.png` | [`captura-paso9.png`](captura-paso9.png) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `datos-libros.json` | [`datos-libros.json`](datos-libros.json) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| `datos.js` | [`datos.js`](datos.js) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |
| Documentation (docs/) | [`docs/`](docs/) | Ouvrez le dossier ou fichier lié et suivez son README ou guide. |

### Formes, plateformes et versions réelles

| Forme / plateforme | Où c'est | Note honnête |
|---|---|---|
| PWA / navegador | [index.html](index.html) | Détail pas à pas dans les sections ci-dessus de ce README. |
| MSIX / Xbox | [msix/](msix/) | Détail pas à pas dans les sections ci-dessus de ce README. |
| Capturas reales | [captura-mapa.png](captura-mapa.png) | Détail pas à pas dans les sections ci-dessus de ce README. |

Auteur : **Lucas Mateo Tabares Franco** · Licence MIT · Dépôt : [`iglm/simulacion-de-cultivos`](https://github.com/iglm/simulacion-de-cultivos)

<!-- donaciones-lucas-mateo -->
## Soutenir ce projet

Ce projet est gratuit et open source sous sa licence, et il le restera. S'il vous est utile et que vous voulez soutenir le travail de Lucas Mateo Tabares Franco, vous pouvez faire un don volontaire. Donner n'est pas requis pour l'utiliser, n'achète ni fonctions ni support, et ne change pas la licence.

- **Binance Pay ID (UID Binance) :** `73300140`

<details>
<summary>Don en cryptomonnaies</summary>

- **USDT (réseau BEP20 / BNB Smart Chain) :** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (réseau Bitcoin) :** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (réseau Tron / TRC20 ; dépôt minimum >0,99 TRX) :** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

Utilisez uniquement le réseau indiqué pour chaque actif ; envoyer par un autre réseau peut causer la perte des fonds.
</details>
