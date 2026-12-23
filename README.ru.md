🌐 [Español](README.md) · [English](README.en.md) · [中文简体](README.zh-CN.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [हिन्दी](README.hi.md)

# Симуляция культур (Simulación de Cultivos)

Игра типа *Cities: Skylines*, но об **агрономии кофе**: вы мэр-агроном сельского посёлка (vereda) и строите дороги, дома, склад, станцию влажной обработки кофе (beneficio), питомник, бак воды, забор, участки кофе, платана (plátano) и смешанной культуры кофе+платан, тень и орошение; вносите гуминовые кислоты и удобрения; контролируете кофейного жука-короеда и кофейную ржавчину; и выживаете при климате, цене кофе и кредите.

**Автор: Lucas Mateo Tabares Franco** · v0.7.1 играемая карта на телефоне (инспектор и легенда вне карты, карта неподвижна при прокрутке к инструментам, касание без перемещения страницы; ТВ/контроллер целы), поверх геймифицированных Conceptos Informáticos v0.7.0, меню по категориям v0.6.1 и props Text3D v0.6.0 · 100 % автономно локально (2026-12-14) · Лицензия MIT

📄 **Полное описание v0.3.0 (PDF, 21 страница, со снимками экрана):** [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) — документ, чтобы попросить мнение другого ИИ без предварительного контекста: концепция, механики, 20 инструментов, 46 параметров с источником/меткой, архитектура Xbox, ограничения, дорожная карта и вопросы критики. v0.3.1 добавила Шаг 1, v0.3.2 Шаг 2, v0.3.3 Шаг 3, v0.4.0 скачок масштаба, v0.4.1 Шаг 5, v0.4.2 Xbox/TV/MSIX, v0.4.3 Шаг 7 качества, v0.5.0 непрерывную карту, v0.5.1 картографический рендер и v0.6.0 описанные ниже props Text3D.

## Играть сейчас (ничего не устанавливать)

- **Один файл:** откройте `Simulacion-de-Cultivos-jugable.html` в любом браузере (ПК, телефон, ТВ).
- **Папка PWA:** подавайте эту папку по HTTPS или локально: `python3 -m http.server 8000` и откройте `http://localhost:8000/`. Как PWA она может устанавливаться и работает офлайн (service worker + локальное сохранение).

## Управление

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

Интерфейс для ТВ: безопасная зона 5 % (TV safe area), жёлтый видимый фокус высокого контраста (курсор с двойной рамкой и кнопки `.pad-focus`), крупный текст, компактная компоновка с всегда видимой строкой состояния (инструмент, слой, расстояние, скорость и курсор) и объединённые карточки без повторяющихся блоков.

**Согласованный HUD v0.4.3 (Шаг 7):** единый источник (`hudSummary`) для собственных гектаров, кофейного эквивалента, посаженных растений, саженцев питомника и работников: старт 0,08 га ≈ 400 деревьев (0,08 × 5 000/га), питомник 400 саженцев кофе + 120 платана, нужные работники/ёмкость; покупка гектара ведёт к 1,08 га ≈ 5 400. Ячейки без участка, лес и ручей не показывают давления жука/ржавчины/сигатоки/долгоносика (слой здоровья серый = не применимо), и каждый участок показывает только вредителей своей культуры.

**Локальное сохранение v2 (v0.4.2):** сохраняется само с версией и UI — купленная земля/гектары, расстояние по участку, возраст/стадия, климат Эль-Ниньо/Ла-Нинья, скорость, курсор/камера/слой/инструмент/панель — и мигрирует старые плоские сохранения и прежний ключ `vereda-viva`, не ломая игру; повреждённое сохранение начинает новую игру.

**MSIX / Dev Mode:** конфигурация в [`msix/partner-center.json`](msix/partner-center.json) (заполнители `REPLACE_WITH_*`: Identity/Publisher копируются точно из Partner Center, никогда не выдумываются) и полный чек-лист в [`docs/XBOX-DEV-MODE-MSIX.md`](docs/XBOX-DEV-MODE-MSIX.md), ничего не публикуя.

**Шаг A (усиление v0.5.0):** service worker очищает прежние кэши при `activate`, MSIX выровнен к `0.6.0.0` без касания Identity/Publisher/URL, сбой `localStorage` с видимым предупреждением `save-warning` без мутации игры, и тесты очистки, ошибки сохранения, согласованности версий и контроллера без осиротевших действий. Чек-лист в `docs/XBOX-DEV-MODE-MSIX.md`.

## v0.6.0 — Props Text3D: настоящие здания, не эмодзи

![Props Text3D v0.6.0](captura-paso10.png)

Дом, склад, станция влажной обработки, питомник, бак воды и забор больше не эмодзи на призме: это **настоящая параметрическая геометрия**, созданная [Text3D Engine](https://github.com/iglm/text3d-engine), собственным текстовым 3D-движком автора (лицензия MIT). Каждая деталь рождается из одной строки DSL — `casa(ancho=6, fondo=5) | rotar(grados=180)`, `beneficiadero(ancho=6.4, fondo=4.6)`, `tanque(radio=1.0, alto=2.0)`, `cerca(largo=9, postes=5)`, `vivero(ancho=5.2, fondo=3.6, filas=2)` — со смысловыми частями (крыша, бункер, крышка, перекладины, затеняющая ткань). Сетка (1 228 треугольников) **запечена в `props-text3d.js`**: игра проецирует её изометрически на canvas с удалёнными задними гранями, затенением по нормали и порядком художника, не завися от движка, без сети и без зависимости GPL. Пересоздать props — одна команда с локальной копией движка: `python3 tools/generar-props-text3d.py --motor <ruta>`.

Два новых здания с эффектом (метка: игровой баланс): **бак воды** ($1 600) даёт +10 влажности соседним участкам и смягчает наказание сухого месяца; **забор** ($500) снижает давление жука и долгоносика на соседних участках. Итого: 23 инструмента.

## v0.5.1 — Непрерывный картографический рендер

![Картографический рендер v0.5.1](captura-paso9.png)

Непрерывная топографическая поверхность билинейной интерполяцией высоты (`elevationAt`), затенение hillshade по градиенту/аспекту и горизонтали marching squares (`contourSegments`), без ромбов с жёсткими краями. Ручей и дороги рисуются гладкими полилиниями Catmull-Rom; кофе, платан, смешанная культура, тень и лес меняют плотность/высоту по возрасту, здоровью, расстоянию посадки и прогрессивной детализации при зуме. Шесть тематических слоёв (`normal`, `suelo`, `sanidad`, `humedad`, `aptitud`, `tierra`) с градиентом и ясной легендой; без повторяющихся символов `$` в обычном виде: точная цена живёт в плавающем контекстном инспекторе или в слое земли. Минимальный плавающий HUD над картой (инспектор + легенда), управление Xbox/клавиатура/мышь и локальное сохранение целы, 100 % автономно без сервера.

## v0.5.0 — Непрерывная карта настоящего хозяйства

Вид перестаёт ощущаться сеткой с карточками: непрерывная картографическая карта с центральной долиной, пологими и горными склонами, высокой горой, берегом/ручьём, защитным лесом, посёлочной дорогой, горизонталями, метками зон, компасом, масштабом и сеткой инспекции. Плавная камера с панорамой, зумом 0,65–2,6× и наклоном/рельефом 28–78 % (перетаскивание, колесо, `[ ]`, LT/RT и правый стик), чистый HUD и горизонтальная палитра.

**Земля стоит по-разному по географии:** цена и потенциал кофе/платана по зоне, склону, высоте (оптимум кофе 1 200–1 800 м; платан 0–1 600), близости к воде и дороге. В базовом семени стоимость от $700 до $2 800 за 0,1 га; примерный плоский премиальный участок стоит $2 600 против $650 в крутой высокой горе. Ручей и лес защищены, без цены.

**100 % автономно локально:** карта, симуляция, климат, питомник, возрасты, расстояние, экономика и сохранение работают на устройстве, без соединения и внешнего сервера. Нет конечных точек, синхронизации или развёртывания для обслуживания.

## Механики (помесячная симуляция, мандат 6 лет)

- **Капитал и кредит v0.4.1:** удобный стартовый капитал **$50 000** и кредитная линия **$60 000** под 1,5 %/месяц с самого начала, с видимым доступным в панели/HUD, чтобы покупать гектары и инфраструктуру без удушья при начальной земле ~400 деревьев. Кнопка кредита +$10 000, погашение $5 000.
- **Строительство:** дороги (связность +15 % урожая), дома (рабочая сила), склад (меньше потерь), влажная обработка (кофе +35 %), питомник (дешевле и здоровее посадки), тень, орошение.
- **Участки:** кофе, платан (месячный доход) и смешанная культура кофе+платан; кофе первый урожай в 18 месяцев и полный в 36; платан с 9–12 месяцев (данные книг).
- **Почва/плодородие:** истощается одним кофе; восстанавливается платаном, смешанной культурой, тенью и гуминовыми кислотами. Удобрение даёт временный подъём.
- **Здоровье v0.3.3 (Шаг 3):** интегрированное управление без магических решений. Кофе: **жук** с порогом действия **5 %** поражённых плодов и **ржавчина** с порогом **10 %** заболеваемости, помесячная эволюция по климату/влажности, тени, обрезке, питанию, ловушке и повторному сбору. Платан/смешанная культура: **сигатока** с выборочным удалением листьев, оставляя **8–9 листьев при цветении и ≥5 при урожае** (чрезмерное удаление отклоняется), **долгоносик** с санитарной ловушкой и здоровым материалом, и **моко** только искоренением/санитарией. Гуминовые кислоты скромно улучшают почву/корень и **не лечат** сигатоку, долгоносика или моко; контроль ржавчины не лечит сигатоку, а удаление листьев не лечит долгоносика/моко. Работы только где положено: срезка кофе на пень **60+ месяцев** с возвратом **18 месяцев**, обрезка с временным эффектом 6 месяцев, известкование приближает pH к **5,5** и отклоняется, если уже на цели. Панель 🩺 и инспекция называют **главную проблему**, её уровень против порога и **работу, атакующую причину**; слой здоровья рисует реальное давление по культуре, а красная точка отмечает тревогу.
- **Масштаб и земля v0.4.0:** вы начинаете с **0,08 га включено ≈ 400 деревьев** (0,08 × 5 000 кофе/га) и питомником с 400 саженцами кофе. Остальная карта покупается: инструмент **Купить землю** (ячейка 0,1 га по пригодности и склону), кнопка **Купить гектар** (10 ячеек со скидкой) или строительством на чужой земле, которое сначала её покупает. Ручей/защитный лес не покупается для строительства. HUD и панель показывают гектары и ёмкость деревьев.
- **Климат ENSO v0.4.0:** фазы нейтральная / **Эль-Ниньо** (дождь ×0,55, +1,5 °C, платан чувствителен без орошения) / **Ла-Нинья** (дождь ×1,45, больше ржавчины и сигатоки, эрозия на склонах), с видимыми на карте солнцем/облаком/дождём.
- **Высота v0.4.0:** у каждого участка высота с реальным эффектом: оптимум кофе **1200–1800** и платан **0–1600**; вне диапазона развитие и продуктивность падают, помимо пригодности по склону.
- **Питомник и возрасты v0.4.0:** запас саженцев кофе/платана с качеством; здание питомника производит материал каждый месяц, а посадка потребляет собственный запас (лучшее начальное здоровье) или внешний материал. Каждый участок несёт собственную стадию **молодой / рост / производство / взрослый**, питание, возраст, урожай и здоровье.
- **3D-вид v0.4.0:** изометрическая карта с рельефом по высоте, боковыми гранями, объёмом/высотой растений по возрасту и культуре, зданиями с объёмом, приглушённой с 🧭 землёй на продажу, анимированным дождём и солнцем по климату. Чистая логика остаётся отделённой и тестируемой в Node; canvas/контроллер — только визуальный слой.
- **Базовый климат:** сезонный месячный дождь типа кофейной зоны; сухие месяцы наказывают без орошения, избыток дождя повышает ржавчину.
- **Урожай:** кофе в апр–май и окт–ноя (грузы сухого пергамента, единица игры); цена кофе случайным блужданием.
- **Рабочая сила:** каждая культура/здание требует подёнщиков; без достаточных домов всё даёт меньше.
- **Местность v0.3.0:** у каждой ячейки высота, склон, pH, влажность и пригодность кофе/платана; ручей и защитный лес не застраиваются и защищают соседние воду/почву.
- **Работы v0.3.0:** срезка взрослого кофе на пень, обрезка, выборочное удаление листьев, постоянная ловушка жука и известкование по pH.
- **Слои v0.3.0:** обычный, почва, здоровье, влажность и пригодность, с миникартой и зумом.
- **Темп v0.4.1:** пауза для планирования; **Обычный** 1 месяц каждые 1,6 с, **Быстрый** каждые 0,8 с и **Turbo** каждые ~0,27 с (месяцы как минуты), плюс продвижение по месяцам клавишей X/Пробел, если предпочитаете пошагово.
- **Ведомые миссии v0.3.1 (первые 10 минут):** достичь 3 участков с платаном/смешанной культурой (ранний поток), 3 с кофе/смешанной культурой (будущее), применить 2 работы культурного управления (удаление листьев 8–9, обрезка, ловушка или известкование) и посадить тень рядом с ручьём/лесом или на склоне; каждая платит разовый бонус $300 и сосуществует с мандатом 72 месяцев.
- **Образовательные сообщения v0.3.1:** при инспекции ячейки и применении или отклонении работы 1–2 строки объясняют почему (напр. гуминовые кислоты не лечат сигатоку; срезка на пень для взрослого кофе).
- **Баланс v0.3.2 (Шаг 2):** один кофе = наибольший средне-/долгосрочный потенциал (подъём 18–36 месяцев, урожаи апр–май и окт–ноя, чувствителен к возрасту/срезке, жуку/ржавчине и pH/почве; влажная обработка **+35 %** реально в коде, склад избегает 10 % послеуборочной потери, соседняя дорога усиливает). Платан = месячный поток с подъёмом 9–12 месяцев (6,6 т/га монокультура; 4,5–4,9 т/га/цикл в смешанной культуре), зависит от климата/орошения, удаления листьев 8–9 и сигатоки/долгоносика/моко (моко искореняется, не удаляются листья). Смешанная культура = месячный доход + тень/органическое вещество с кофе **0,75 удобренный / 0,72 неудобренный**, требует питания (калий) и 2 подёнщиков на участок. Экранная панель сравнивает 3 варианта.
- **Денежный поток v0.3.2:** каждый месяц разбирается на экране и в журнале: доход кофе + платан против подёнщиков, сбора (сдельно), обслуживания и процента кредита 1,5 %/месяц, плюс уже уплаченное между месяцами (работы, платежи, строительство, погашение долга) и накопленное. Если наличные падают, игра объясняет крупнейшую статью и месяц ли без урожая кофе.
- **Расстояние посадки v0.4.1:** при выборе кофе, платана или смешанной культуры выбирается **широкое / стандартное / плотное** (кнопки, клавиша F или правый стик). Кофе: 2×2=2500, 2×1=5000 и 1,5×1=6667 растений/га. Платан: 3×3=1111, 3×2=1667 и 2×2=2500/га. Смешанная культура: барьеры каждые 14 м (357 платана/га, кофе 0,92/0,90), стандартные кусты 278/га (кофе 0,75/0,72 La Catalina) и плотная с большей конкуренцией (0,68/0,64). Расстояние меняет растения/ячейку, начальную стоимость, потребление питомника, урожай, подёнщиков, конкуренцию за почву/питательные вещества и давление жука/ржавчины/сигатоки/долгоносика: плотное поднимает потолок, но требует вкладов, воды, управления и урожая; широкое дешевле и облегчает здоровье при меньшем потолке на ячейку.
- **Цели:** 25 грузов, наличные ≥ $90 000 и средняя почва ≥ 55 → победа. Банкротство или конец мандата без целей → поражение. Автоматическое локальное сохранение.

## Данные из ваших книг (64 параметра в v0.5.1)

Приказ Lucas (2026-12-13): игра использует данные культур из его книг. Каждый параметр живёт в `datos-libros.json` / `datos.js`, показывается в игре кнопкой **«📚 Datos de tus libros»** и несёт метку доказательства: **измерено**, **литература**, **экстраполировано** или **игровой баланс**. Ничего выдуманного не представляется как реальные данные; напр. гуминовые кислоты не снижают сигатоку, потому что в книгах автора ноль испытаний гуматов против сигатоки/Foc у платана.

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

## Попробовать на Xbox (ничего не публикуя)

Точный маршрут, по порядку:

1. **Dev Mode (тест на вашей консоли):** включите режим разработчика на Xbox (приложение *Xbox Dev Mode*, аккаунт разработчика Lucas уже одобрен), перезапустите в Dev Mode и откройте удалённый портал с ПК: `https://<IP-de-tu-Xbox>:11443`.
2. **Упаковать PWA как MSIX:** загрузите эту папку на собственный HTTPS-хостинг (напр. поддомен lucasmateo.cloud) и создайте пакет [PWABuilder](https://www.pwabuilder.com/) → *Package for Stores → Windows*, используя точные `Package/Identity/Name` и `Publisher` из Partner Center. Альтернатива: упаковать локальный HTML с тем же manifest.
3. **Установить на консоль:** в удалённом портале Dev Mode → *Add* → загрузите созданный `.msix` (или `.appx`) → *Launch*. Игра открывается на весь экран, и контроллер работает сразу (Gamepad API).
4. **Partner Center (когда Lucas решит публиковать):** создать продукт *MSIX or PWA game*, зарезервировать имя, загрузить пакет, подписанный идентичностью аккаунта, завершить карточку (значок 512×512 уже включён в `icons/`, снимки экрана, описание, возрастная классификация) и отправить на сертификацию. **Ничего из этого не опубликовано.**

Честная заметка: прототип ещё не запускался внутри консоли; он проверен на этой VM автоматическими тестами логики и рендера (см. ниже). Первый реальный тест в Dev Mode — шаги 1–3 выше.

## Проверка

```bash
node --check game.js && node --check props-text3d.js   # sintaxis
node test_juego.js     # flujo construir → 24 meses → cosechar → crédito → fin de partida
```

Результат v0.4.1: `node test_juego.js` добавляет Шаг 5 — стартовый капитал $50 000, кредитная линия $60 000 видима и отклонение выше линии; расстояние кофе 250/500/667 растений на ячейку с растущими стоимостью/питомником/подёнщиками, урожай широкое < стандартное < плотное, барьеры наказывают меньше кустов, плотное давит ржавчину/сигатоку; темп пауза/обычный/быстрый/turbo (turbo 6 месяцев на обычный интервал) с псевдонимами 1x/2x и пошагово; 64 параметра с метками. Снимок Шага 5: `captura-paso5.png`.
Результат v0.4.0: `node test_juego.js` добавляет скачок масштаба — старт 0,08 га/400 деревьев, покупка ячейки 0,1 га, гектар со скидкой и автопокупка при строительстве; климат Ниньо/нейтральный/Нинья с дифференцированным дождём, давлением ржавчины/сигатоки и эрозией склона; оптимальная против плохой высоты у кофе и платана; питомник производит, а посадка потребляет 400 саженцев; стадии молодой/рост/производство/взрослый; 54 параметра с метками. Снимок Шага 4: `captura-paso4.png` (рендер PIL реального состояния; у этой VM нет графического браузера, smoke DOM/canvas со stub зелёный).
Результат v0.3.3: `node test_juego.js` добавляет Шаг 3 — главный диагноз с порогами жук 5 % / ржавчина 10 % / сигатока-листья / долгоносик-ловушка / моко-искоренить, работы отклоняются без оплаты вне культуры, без перекрёстных лечений (гуминовые/ржавчина/удаление листьев не лечат не своё), санитарная ловушка жука у кофе и долгоносика у платана с месячным эффектом, срезка 60+ месяцев с возвратом 18, временная обрезка, известкование pH→5,5, дифференцированная эволюция по влажности/тени/управлению и слой здоровья по реальному давлению; 46 параметров целы. Снимок Шага 3: `captura-paso3.png`.
Результат v0.3.2: `node test_juego.js` добавляет Шаг 2 — автоматические стратегии (6 участков, 72 месяца: первый доход платана месяц 9 против кофе месяц 22; общий доход один кофе > один платан; смешанная культура с месячным доходом + кофе), наказание смешанной культуры 0,75/0,72 и влажная обработка ×1,35 в контролируемом урожае, склад/дорога усиливают, прозрачный поток суммируется по статьям с процентом 1,5 %/месяц, работы/платежи/строительство/погашение долга записаны и объяснение при падении наличных; удаление листьев снижает сигатоку (долгоносик/моко нет, с v0.3.3), а моко объясняется как искоренение; 46 параметров целы. Снимок Шага 2: `captura-paso2.png`.
Результат v0.3.1: `node test_juego.js` проверяет полный поток, 46 параметров с источником/меткой, защищённую местность, эффект/стоимость работ, слои, миграцию старого сохранения и Шаг 1: пауза продвигает 0 месяцев, 1x продвигает 1 и 2x продвигает 2 на интервал; миссии раннего платана, культурного управления и защиты воды выполнены с разовым бонусом; сообщения гуминовые/сигатока, удаление листьев 8–9, срезка и ручей присутствуют и кратки. Снимки по слоям: `captura-mapa.png`, `captura-capa-suelo.png`, `captura-capa-sanidad.png`, `captura-capa-humedad.png`, `captura-capa-aptitud.png`; снимок Шага 1: `captura-paso1.png`. У этой VM нет графического браузера; снимок — рендер PIL реального состояния игры.

## Структура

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

Без личных данных, без ключей, без сети: всё работает локально на устройстве игрока.

## 🎓 Компьютерные понятия в игре (v0.7.0)

Понятия подкаста **Conceptos Informáticos con Ejemplos de Finca** живут в игре как вызовы решений, а не пассивный тест: каждый вызов открывается деланием чего-то реального в хозяйстве (сажать, продвигать месяцы, применять работы, строить бак, покупать землю…) и решается выбором правильного управленческого решения, с немедленной обратной связью, объясняющей понятие аналогией хозяйства. Правильно с первого раза даёт 100 XP (50 после неудачи, плюс бонус серии); есть 5 уровней (от 🌱 Ученика посёлка до 🎓 Программиста-агронома) и значки при 3/6/9/13 понятиях. Есть 13 вызовов: данные с метками и выравнивание по дате и часовому поясу (эпизод 001 xarray), переменная, условие, отсутствующие данные (NaN), цикл, список, словарь, кэш, функция, резервная копия и отладка. Отвечают клавишами **7/8/9** или касанием варианта; прогресс сохраняется в локальной игре, а старые игры мигрируют без потерь. Награда — XP: она не трогает экономику симуляции.

Идеи геймификации, собранные из [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) (лицензия MIT; fork `iglm/Game-Anything` под наблюдением): учиться, решая, немедленная обратная связь, улучшаться переигрыванием и знание, встроенное в правила. Код вызовов собственный, без зависимости и сети: игра остаётся 100 % автономной офлайн.

## Статус и приватность

- **Статус:** v0.7.1 играема в браузере/PWA; следующий шаг по [`ROADMAP.md`](ROADMAP.md). Ещё не запускалась внутри Xbox и не опубликована в Partner Center.
- **Приватность:** без аккаунтов, без ключей, без личных данных и без обязательной сети; сохранение живёт только на устройстве игрока.
- **Лицензия:** MIT, автор Lucas Mateo Tabares Franco.

> История: прежнее внутреннее имя «Vereda Viva» (начальный прототип v0.1.0–v0.2.0); видимое официальное имя с 2026-12-13 — **Simulación de Cultivos**.


---

<!-- m374-mapa-visual -->
## 🗺️ Визуальная карта репозитория

[![Last commit](https://img.shields.io/github/last-commit/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos/commits) [![Repo size](https://img.shields.io/github/repo-size/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![Top language](https://img.shields.io/github/languages/top/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE) [![CI](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml/badge.svg)](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml)

Эта карта суммирует только то, что репозиторий действительно содержит сегодня: 59 файлов в дереве, основной язык JavaScript и лицензию MIT. Значки выше — динамические значки GitHub (последний коммит, размер и язык), а не цифры, написанные вручную; если репозиторий изменится, значок изменится сам.

### Архитектура и поток одним взглядом

```mermaid
flowchart LR
  U["Пользователь"]
  G["Игра в браузере (PWA)"]
  MA["Карта и слои культуры"]
  SI["Симуляция на данных книг"]
  B["Книги с DOI"]
  U --> G
  G --> MA
  MA --> SI
  B --> SI
```

| Что вы ищете | Где это | Как пользоваться / войти |
|---|---|---|
| `ROADMAP.md` | [`ROADMAP.md`](ROADMAP.md) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf` | [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-capa-aptitud.png` | [`captura-capa-aptitud.png`](captura-capa-aptitud.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-capa-humedad.png` | [`captura-capa-humedad.png`](captura-capa-humedad.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-capa-sanidad.png` | [`captura-capa-sanidad.png`](captura-capa-sanidad.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-capa-suelo.png` | [`captura-capa-suelo.png`](captura-capa-suelo.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-mapa.png` | [`captura-mapa.png`](captura-mapa.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-paso1.png` | [`captura-paso1.png`](captura-paso1.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-paso10.png` | [`captura-paso10.png`](captura-paso10.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-paso2.png` | [`captura-paso2.png`](captura-paso2.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-paso3.png` | [`captura-paso3.png`](captura-paso3.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-paso4.png` | [`captura-paso4.png`](captura-paso4.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-paso5.png` | [`captura-paso5.png`](captura-paso5.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-paso6.png` | [`captura-paso6.png`](captura-paso6.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-paso7.png` | [`captura-paso7.png`](captura-paso7.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-paso8.png` | [`captura-paso8.png`](captura-paso8.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `captura-paso9.png` | [`captura-paso9.png`](captura-paso9.png) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `datos-libros.json` | [`datos-libros.json`](datos-libros.json) | Откройте связанную папку или файл и следуйте его README или руководству. |
| `datos.js` | [`datos.js`](datos.js) | Откройте связанную папку или файл и следуйте его README или руководству. |
| Документация (docs/) | [`docs/`](docs/) | Откройте связанную папку или файл и следуйте его README или руководству. |

### Реальные формы, платформы и версии

| Форма / платформа | Где это | Честная заметка |
|---|---|---|
| PWA / navegador | [index.html](index.html) | Пошаговые подробности — в разделах выше этого README. |
| MSIX / Xbox | [msix/](msix/) | Пошаговые подробности — в разделах выше этого README. |
| Capturas reales | [captura-mapa.png](captura-mapa.png) | Пошаговые подробности — в разделах выше этого README. |

Автор: **Lucas Mateo Tabares Franco** · Лицензия MIT · Репозиторий: [`iglm/simulacion-de-cultivos`](https://github.com/iglm/simulacion-de-cultivos)

<!-- donaciones-lucas-mateo -->
## Поддержать этот проект

Этот проект бесплатен и с открытым исходным кодом под своей лицензией и останется таким. Если он полезен и вы хотите поддержать работу Lucas Mateo Tabares Franco, вы можете сделать добровольное пожертвование. Пожертвование не требуется для использования, не покупает функции или поддержку и не меняет лицензию.

- **Binance Pay ID (UID Binance):** `73300140`

<details>
<summary>Пожертвование криптовалютами</summary>

- **USDT (сеть BEP20 / BNB Smart Chain):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (сеть Bitcoin):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (сеть Tron / TRC20; минимальный депозит >0,99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

Используйте только сеть, указанную для каждого актива; отправка по другой сети может привести к потере средств.
</details>
